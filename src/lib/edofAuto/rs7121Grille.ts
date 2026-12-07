/**
 * RS7121 — grille de notation officielle du jury (public/edof-auto/rs7121/grilles-jury.xlsx), remplie pour chaque
 * candidat. On écrit directement dans le XML des feuilles : mise en forme, logos et formules du certificateur restent
 * intacts. Les résultats des formules (notes, totaux, onglet SCORE) sont calculés ici et enregistrés dans le fichier :
 * ils s'affichent même sans recalcul (Excel en mode protégé, aperçu, pièce jointe) ; Excel les recalcule à l'ouverture.
 */
import JSZip from "jszip";
import { frDate, type EdofCandidat } from "./candidats";
import { BARBES, CORRIGE_BARBES, CORRIGE_GRILLE, CORRIGE_MOUSTACHES, CORRIGE_VISAGES, FAVORIS, FORMES, HYGIENE_ATTENDUE, LIGNES_PRATIQUE, MOUSTACHES, pointsEcrit, type ReponsesRS7121 } from "./rs7121";
import { rng } from "./rs7650Reponses";
import { cleCandidat, teinterSignature } from "./signatures";
import { ECRITURE_PV, encreDe } from "./manuscrit";
import type { ChargeurModele, ContexteRS7650, Jure } from "./rs7650Pdf";

const NS = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
type Valeur = string | number | { f: string };

const colonne = (ref: string) => ref.replace(/\d+$/, "");
const indexColonne = (col: string) => [...col].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0);

const ligneDe = (ref: string) => +ref.replace(/^[A-Z]+/, "");
const nomColonne = (n: number): string => (n > 26 ? nomColonne(Math.floor((n - 1) / 26)) : "") + String.fromCharCode(65 + ((n - 1) % 26));
const cellules = (doc: Document) => Array.from(doc.getElementsByTagNameNS(NS, "c"));

/** Écrit des valeurs dans une feuille en gardant le style de chaque cellule. */
function ecrireCellules(doc: Document, valeurs: Record<string, Valeur>) {
  const data = doc.getElementsByTagNameNS(NS, "sheetData")[0];
  const lignes = new Map<number, Element>();
  for (const row of Array.from(data.getElementsByTagNameNS(NS, "row"))) lignes.set(+row.getAttribute("r")!, row);
  for (const [ref, v] of Object.entries(valeurs)) {
    const r = ligneDe(ref);
    let row = lignes.get(r);
    if (!row) {
      row = doc.createElementNS(NS, "row");
      row.setAttribute("r", String(r));
      const suivante = [...lignes.keys()].sort((x, y) => x - y).find((k) => k > r);
      data.insertBefore(row, suivante ? lignes.get(suivante)! : null);
      lignes.set(r, row);
    }
    let c = Array.from(row.getElementsByTagNameNS(NS, "c")).find((x) => x.getAttribute("r") === ref);
    if (!c) {
      c = doc.createElementNS(NS, "c");
      c.setAttribute("r", ref);
      const apres = Array.from(row.getElementsByTagNameNS(NS, "c")).find((x) => indexColonne(colonne(x.getAttribute("r")!)) > indexColonne(colonne(ref)));
      row.insertBefore(c, apres || null);
    }
    while (c.firstChild) c.removeChild(c.firstChild);
    c.removeAttribute("t");
    if (typeof v === "number") {
      const e = doc.createElementNS(NS, "v"); e.textContent = String(v); c.appendChild(e);
    } else if (typeof v === "object") {
      const e = doc.createElementNS(NS, "f"); e.textContent = v.f; c.appendChild(e);
    } else {
      c.setAttribute("t", "inlineStr");
      const is = doc.createElementNS(NS, "is"), t = doc.createElementNS(NS, "t");
      t.setAttribute("xml:space", "preserve");
      t.textContent = v;
      is.appendChild(t); c.appendChild(is);
    }
  }
}

// ─── Calcul des formules du modèle ────────────────────────────────────────────

type Val = number | string | boolean;

/** Décale les références relatives d'une formule partagée (A1 → B3…), comme le fait Excel. */
function decaler(f: string, dl: number, dc: number) {
  return f.replace(/('[^']*'!)?(\$?)([A-Z]{1,3})(\$?)(\d+)(?![\d(])/g, (_m, feuille = "", absC, col, absL, lig) =>
    `${feuille}${absC}${absC ? col : nomColonne(indexColonne(col) + dc)}${absL}${absL ? lig : +lig + dl}`);
}

/** Petit évaluateur des formules utilisées par la grille : références, plages, SUM, IF, + - * / et =. */
function evaluer(f: string, feuille: string, lire: (feuille: string, ref: string) => Val): Val {
  const jetons = f.match(/'[^']*'!\$?[A-Z]+\$?\d+(?::\$?[A-Z]+\$?\d+)?|\$?[A-Z]+\$?\d+(?::\$?[A-Z]+\$?\d+)?|[A-Z]+(?=\()|\d+(?:\.\d+)?|"[^"]*"|[-+*/=(),<>]/g) || [];
  let i = 0;
  const num = (v: Val) => (typeof v === "number" ? v : typeof v === "boolean" ? +v : v === "" ? 0 : Number(v) || 0);
  const plage = (t: string): Val[] => {
    const [, fe = feuille, de, a] = t.replace(/\$/g, "").match(/^(?:'([^']*)'!)?([A-Z]+\d+)(?::([A-Z]+\d+))?$/)!;
    if (!a) return [lire(fe, de)];
    const out: Val[] = [];
    for (let l = ligneDe(de); l <= ligneDe(a); l++)
      for (let c = indexColonne(colonne(de)); c <= indexColonne(colonne(a)); c++) out.push(lire(fe, `${nomColonne(c)}${l}`));
    return out;
  };
  const primaire = (): Val => {
    const t = jetons[i++];
    if (t === "(") { const v = comparaison(); i++; return v; }
    if (t === "-") return -num(primaire());
    if (/^"/.test(t)) return t.slice(1, -1);
    if (/^\d/.test(t)) return +t;
    if (jetons[i] === "(") {
      i++;
      const args: Val[][] = [];
      if (jetons[i] !== ")") for (;;) {
        args.push(/[A-Z]+\$?\d+:/.test(jetons[i]) && jetons[i + 1] !== "(" ? plage(jetons[i++]) : [comparaison()]);
        if (jetons[i] === ",") { i++; continue; }
        break;
      }
      i++;
      if (t === "SUM") return args.flat().reduce<number>((n, v) => n + (typeof v === "number" ? v : 0), 0);
      if (t === "IF") return args[0][0] === true || (typeof args[0][0] === "number" && args[0][0] !== 0) ? args[1]?.[0] ?? 0 : args[2]?.[0] ?? false;
      return 0;
    }
    return plage(t)[0];
  };
  const produit = (): Val => { let v = primaire(); while (jetons[i] === "*" || jetons[i] === "/") { const op = jetons[i++]; const d = num(primaire()); v = op === "*" ? num(v) * d : d ? num(v) / d : 0; } return v; };
  const somme = (): Val => { let v = produit(); while (jetons[i] === "+" || jetons[i] === "-") { const op = jetons[i++]; const d = num(produit()); v = op === "+" ? num(v) + d : num(v) - d; } return v; };
  const comparaison = (): Val => { const v = somme(); if (jetons[i] === "=") { i++; const d = somme(); return String(v) === String(d); } return v; };
  return comparaison();
}

/** Calcule toutes les formules des feuilles et enregistre leur résultat dans chaque cellule (<v>). */
function calculerFormules(feuilles: Record<string, Document>, partages: string[]) {
  const formules = new Map<string, { c: Element; f: string }>();
  const valeurs = new Map<string, Val>();
  for (const [nom, doc] of Object.entries(feuilles)) {
    const maitres = new Map<string, { ref: string; f: string }>();
    for (const c of cellules(doc)) {
      const fe = c.getElementsByTagNameNS(NS, "f")[0];
      if (fe?.getAttribute("t") === "shared" && fe.textContent) maitres.set(fe.getAttribute("si")!, { ref: c.getAttribute("r")!, f: fe.textContent });
    }
    for (const c of cellules(doc)) {
      const ref = c.getAttribute("r")!, cle = `${nom}!${ref}`;
      const fe = c.getElementsByTagNameNS(NS, "f")[0];
      if (fe) {
        let f = fe.textContent || "";
        if (!f && fe.getAttribute("t") === "shared") {
          const m = maitres.get(fe.getAttribute("si")!);
          if (m) f = decaler(m.f, ligneDe(ref) - ligneDe(m.ref), indexColonne(colonne(ref)) - indexColonne(colonne(m.ref)));
        }
        if (f) { formules.set(cle, { c, f }); continue; }
      }
      const t = c.getAttribute("t"), v = c.getElementsByTagNameNS(NS, "v")[0]?.textContent ?? "";
      if (t === "inlineStr") valeurs.set(cle, c.getElementsByTagNameNS(NS, "t")[0]?.textContent ?? "");
      else if (t === "s") valeurs.set(cle, partages[+v] ?? "");
      else if (t === "str" || t === "b") valeurs.set(cle, v);
      else valeurs.set(cle, v === "" ? "" : +v);
    }
  }
  const enCours = new Set<string>();
  const lire = (feuille: string, ref: string): Val => {
    const cle = `${feuille}!${ref}`;
    if (valeurs.has(cle)) return valeurs.get(cle)!;
    const fo = formules.get(cle);
    if (!fo || enCours.has(cle)) return "";
    enCours.add(cle);
    const v = evaluer(fo.f, feuille, lire);
    enCours.delete(cle);
    valeurs.set(cle, v);
    return v;
  };
  for (const [cle, { c }] of formules) {
    const [feuille, ref] = [cle.slice(0, cle.lastIndexOf("!")), cle.slice(cle.lastIndexOf("!") + 1)];
    let v = lire(feuille, ref);
    if (typeof v === "boolean") v = v ? 1 : 0;
    const doc = c.ownerDocument!;
    for (const ancien of Array.from(c.getElementsByTagNameNS(NS, "v"))) c.removeChild(ancien);
    const e = doc.createElementNS(NS, "v");
    if (typeof v === "number") { c.removeAttribute("t"); e.textContent = String(Math.round(v * 1e6) / 1e6); }
    else { c.setAttribute("t", "str"); e.textContent = v; }
    c.appendChild(e);
  }
}

/** « 14:00 » + minutes → « 15 h 01 ». */
function heurePlus(hhmm: string, minutes: number) {
  const [h, m] = hhmm.split(":").map(Number);
  const t = (h || 0) * 60 + (m || 0) + minutes;
  return `${Math.floor(t / 60)} h ${String(t % 60).padStart(2, "0")}`;
}

/** « Prénom Nom » → « NOM Prénom », comme dans le modèle (« ALTAMURA Angela »). */
const nomGrille = (j?: Jure) => {
  if (!j?.nom) return "";
  const [prenom, ...reste] = j.nom.trim().split(/\s+/);
  return reste.length ? `${reste.join(" ").toUpperCase()} ${prenom}` : j.nom;
};

const NIVEAUX = ["C", "D", "E", "F", "G"]; // a … e
const COMMENTAIRES_PRATIQUE = [
  "Gestes sûrs et précis, hygiène respectée tout au long de la prestation.",
  "Bonne maîtrise du rasoir ; contours à affiner sur la nuque.",
  "Prestation soignée, bonne écoute du modèle et résultat harmonieux.",
  "Technique maîtrisée, temps respecté ; vigilance sur l'étirement de la peau.",
];

// ─── Commentaires du jury ─────────────────────────────────────────────────────

/** Formulations du jury : tirées pour chaque candidat et chaque bloc, elles ne se répètent pas d'une copie à l'autre. */
const PHRASES = {
  parfait: [
    "Sans faute, réponses sûres.", "Parfaitement maîtrisé.", "Très bonne maîtrise, aucune erreur.", "RAS, connaissances solides.",
    "Excellent, réponses justes et rapides.", "Tout est juste, bonne assurance.", "Maîtrise complète du sujet.",
  ],
  bon: [
    "Bonne base ; à revoir : {d}.", "Quelques hésitations : {d}.", "Globalement juste ; erreur : {d}.",
    "Bien dans l'ensemble ; attention : {d}.", "Acquis, petite erreur : {d}.", "Satisfaisant ; à revoir : {d}.",
  ],
  moyen: ["À consolider : {d}.", "Plusieurs erreurs : {d}.", "Connaissances partielles : {d}.", "Fragile, à retravailler : {d}."],
  geste_parfait: [
    "Gestes précis et sûrs.", "Technique maîtrisée, très propre.", "Exécution fluide et soignée.", "Très bon travail, hygiène respectée.",
    "Gestes professionnels, bonne aisance.", "Excellente maîtrise, rien à signaler.",
  ],
  geste_bon: [
    "Bonne exécution ; à affiner : {d}.", "Gestes corrects ; manque de précision : {d}.", "Bien ; à travailler : {d}.",
    "Acquis ; vigilance : {d}.", "Bon niveau ; encore hésitant : {d}.", "Travail propre ; perfectible : {d}.",
  ],
  geste_moyen: ["À reprendre : {d}.", "Manque d'aisance : {d}.", "À consolider : {d}.", "Plusieurs reprises nécessaires : {d}."],
};

function commentaire(graine: string, ratio: number, details: string[], gestes = false): string {
  const r = rng(graine);
  const niveau = ratio >= 0.999 ? "parfait" : ratio >= 0.75 ? "bon" : "moyen";
  const banque = PHRASES[(gestes ? `geste_${niveau}` : niveau) as keyof typeof PHRASES];
  const d = details.slice(0, 2).join(", ") || "quelques points";
  return banque[Math.floor(r() * banque.length)].replace("{d}", d);
}

/** Texte d'une cellule (chaîne partagée ou en ligne). */
function texteCellule(doc: Document, ref: string, partages: string[]): string {
  const c = cellules(doc).find((x) => x.getAttribute("r") === ref);
  if (!c) return "";
  if (c.getAttribute("t") === "s") return partages[+(c.getElementsByTagNameNS(NS, "v")[0]?.textContent || -1)] || "";
  return c.getElementsByTagNameNS(NS, "t")[0]?.textContent || c.getElementsByTagNameNS(NS, "v")[0]?.textContent || "";
}

// ─── Signatures dans les grilles ──────────────────────────────────────────────

const XDR = "http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing";

function dimensionsImage(o: Uint8Array): [number, number] {
  if (o[0] === 0x89 && o[1] === 0x50) return [(o[16] << 24) | (o[17] << 16) | (o[18] << 8) | o[19], (o[20] << 24) | (o[21] << 16) | (o[22] << 8) | o[23]];
  for (let i = 2; i + 9 < o.length;) {
    if (o[i] !== 0xff) { i++; continue; }
    const m = o[i + 1], l = (o[i + 2] << 8) | o[i + 3];
    if (m >= 0xc0 && m <= 0xc3) return [(o[i + 7] << 8) | o[i + 8], (o[i + 5] << 8) | o[i + 6]];
    i += 2 + l;
  }
  return [300, 100];
}

/** Pose des images de signature dans la colonne « Signature » (F à I) des lignes indiquées. */
async function poserSignatures(zip: JSZip, cheminFeuille: string, signatures: [number, Uint8Array | undefined][], graine: string) {
  const aPoser = signatures.filter((x): x is [number, Uint8Array] => !!x[1]);
  if (!aPoser.length) return;
  const relsFeuille = await zip.file(cheminFeuille.replace("worksheets/", "worksheets/_rels/") + ".rels")?.async("string");
  const cible = relsFeuille?.match(/Target="\.\.\/drawings\/([^"]+)"/)?.[1];
  if (!cible) return;
  const cheminDessin = `xl/drawings/${cible}`, cheminRels = `xl/drawings/_rels/${cible}.rels`;
  let dessin = await zip.file(cheminDessin)!.async("string");
  let rels = await zip.file(cheminRels)!.async("string");
  const r = rng(graine);
  let ancres = "";
  for (const [k, [ligne, octets]] of aPoser.entries()) {
    const png = octets[0] === 0x89;
    const media = `sig_${cible.replace(/\W/g, "")}_${k}.${png ? "png" : "jpeg"}`;
    zip.file(`xl/media/${media}`, octets);
    const rid = `rIdSig${k}`;
    rels = rels.replace("</Relationships>", `<Relationship Id="${rid}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/${media}"/></Relationships>`);
    const [w, h] = dimensionsImage(octets);
    const hauteur = 21 * (0.85 + r() * 0.15), largeur = Math.min(140, (hauteur * w) / Math.max(1, h));
    const cy = Math.round(hauteur * 9525), cx = Math.round(largeur * 9525);
    ancres += `<xdr:oneCellAnchor><xdr:from><xdr:col>5</xdr:col><xdr:colOff>${Math.round((4 + r() * 22) * 9525)}</xdr:colOff><xdr:row>${ligne - 1}</xdr:row><xdr:rowOff>${Math.round((1 + r() * 2) * 9525)}</xdr:rowOff></xdr:from>`
      + `<xdr:ext cx="${cx}" cy="${cy}"/><xdr:pic><xdr:nvPicPr><xdr:cNvPr id="${900 + k}" name="Signature ${k + 1}"/><xdr:cNvPicPr><a:picLocks noChangeAspect="1"/></xdr:cNvPicPr></xdr:nvPicPr>`
      + `<xdr:blipFill><a:blip xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:embed="${rid}"/><a:stretch><a:fillRect/></a:stretch></xdr:blipFill>`
      + `<xdr:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></xdr:spPr></xdr:pic><xdr:clientData/></xdr:oneCellAnchor>`;
  }
  dessin = dessin.replace(/<\/xdr:wsDr>\s*$/, `${ancres}</xdr:wsDr>`);
  if (!dessin.includes(XDR)) return;
  zip.file(cheminDessin, dessin);
  zip.file(cheminRels, rels);
  const ct = await zip.file("[Content_Types].xml")!.async("string");
  if (!/Extension="jpeg"/i.test(ct)) zip.file("[Content_Types].xml", ct.replace("</Types>", '<Default Extension="jpeg" ContentType="image/jpeg"/></Types>'));
}

export async function remplirGrilleRS7121(charger: ChargeurModele, ctx: ContexteRS7650, c: EdofCandidat, rep: ReponsesRS7121): Promise<Uint8Array> {
  const zip = await JSZip.loadAsync(await charger("grilles-jury.xlsx"));
  const debut = ctx.epreuve?.debut || "14:00";
  const date = frDate(c.dateFin);
  const candidat = `${c.nom} ${c.prenom}`.trim();
  const evaluateur = ctx.jury[0], responsable = ctx.jury[2], delivrance = ctx.jury[3]?.nom ? ctx.jury[3] : ctx.jury[2];
  // Écrit 1 h 01, puis matériel 15 min, puis pratique et oral 2 h 30 : 3 h 46 de passage.
  const horaires = { ecrit: [0, 61], materiel: [61, 76], pratique: [76, 226] } as const;

  const entete = (ligneDate: number, ligneCandidat: number, [d, f]: readonly [number, number]): Record<string, Valeur> => {
    const out: Record<string, Valeur> = {
      [`B${ligneDate}`]: date,
      [`G${ligneDate}`]: heurePlus(debut, d),
      [`K${ligneDate}`]: `Horaires fin: ${heurePlus(debut, f)}`,
    };
    ([[0, c.telephone, c.email, candidat], [1, evaluateur?.telephone, evaluateur?.email, nomGrille(evaluateur)],
      [2, responsable?.telephone, responsable?.email, nomGrille(responsable)], [3, delivrance?.telephone, delivrance?.email, nomGrille(delivrance)]] as const)
      .forEach(([k, tel, mail, nom]) => {
        if (nom) out[`B${ligneCandidat + k}`] = nom;
        if (tel) out[`J${ligneCandidat + k}`] = tel;
        if (mail) out[`K${ligneCandidat + k}`] = mail;
      });
    return out;
  };
  const juste = (ligne: number, ok: boolean): Record<string, Valeur> => ({ [`${ok ? "C" : "G"}${ligne}`]: "x" });

  // Épreuve écrite : une ligne par dessin, dans l'ordre des photos.
  const ecrit: Record<string, Valeur> = { ...entete(10, 14, horaires.ecrit), A64: `Prénom et nom du/de la candidat(e) : ${c.prenom} ${c.nom}` };
  const pts = pointsEcrit(rep);
  rep.barbes.forEach((x, n) => Object.assign(ecrit, juste(32 + n, x === n)));
  rep.moustaches.forEach((x, n) => Object.assign(ecrit, juste(44 + n, x === CORRIGE_MOUSTACHES[n])));
  rep.favoris.forEach((x, n) => Object.assign(ecrit, juste(58 + n, x === n)));
  rep.visages.forEach((x, n) => Object.assign(ecrit, juste(68 + n, x === CORRIGE_VISAGES[n])));
  [76, 82, 88, 94].forEach((l0, v) => CORRIGE_GRILLE[v].forEach((d, k) => Object.assign(ecrit, juste(l0 + k, rep.grille[v].includes(d)))));
  [0, 1, 2, 3, 4].forEach((e) => Object.assign(ecrit, juste(100 + e, rep.hygiene.some((h) => h.element === e))));
  const cle = cleCandidat(c);
  const erreurs = (choix: number[], corr: number[], noms: string[]) =>
    choix.map((x, n) => (x === corr[n] ? "" : `${noms[corr[n]]} / ${noms[x]} (n° ${n + 1})`)).filter(Boolean);
  const visagesNoms = ["allongé", "rond", "ovale", "carré"];
  Object.assign(ecrit, {
    J31: commentaire(`${cle}|barbes`, pts.barbes / 10, erreurs(rep.barbes, CORRIGE_BARBES, BARBES)),
    J43: commentaire(`${cle}|moustaches`, pts.moustaches / 12, erreurs(rep.moustaches, CORRIGE_MOUSTACHES, MOUSTACHES)),
    J57: commentaire(`${cle}|favoris`, pts.favoris / 4, erreurs(rep.favoris, [0, 1, 2, 3], FAVORIS)),
    J67: commentaire(`${cle}|formes`, pts.visages / 4, erreurs(rep.visages, CORRIGE_VISAGES, FORMES).map((t) => t.replace("(n°", "(visage"))),
    J99: commentaire(`${cle}|hygiene`, pts.hygiene / 5, HYGIENE_ATTENDUE.filter((_, e) => !rep.hygiene.some((h) => h.element === e)).map((t) => `${t.toLowerCase()} non cité`)),
  });
  [75, 81, 87, 93].forEach((l, v) => {
    const manques = CORRIGE_GRILLE[v].filter((d) => !rep.grille[v].includes(d)).map((d) => `L${Math.floor(d / 4) + 1}${"ABCD"[d % 4]}`);
    ecrit[`J${l}`] = commentaire(`${cle}|grille${v}`, pts.grille[v] / 4, manques.map((m) => `dessin ${m} non coché (visage ${visagesNoms[v]})`));
  });
  ecrit.A106 = `Commentaires : ${commentaire(`${cle}|ecrit`, rep.note / 51, ["l'étude des visages"])} Écrit ${rep.note}/51.`;

  // Épreuve matérielle : élément présenté (a) ou absent (e).
  const materiel: Record<string, Valeur> = entete(8, 10, horaires.materiel);
  const lignesMateriel = [...Array.from({ length: 18 }, (_, i) => 26 + i), ...Array.from({ length: 8 }, (_, i) => 47 + i), 57, 58];
  lignesMateriel.forEach((l, i) => Object.assign(materiel, juste(l, rep.materiel[i])));
  const blocsMateriel: [string, number, number][] = [["J25", 0, 18], ["J46", 18, 26], ["J56", 26, 28]];

  // Épreuve pratique et orale : niveau a à e par geste, oral noté directement.
  const pratique: Record<string, Valeur> = {
    ...entete(9, 12, horaires.pratique),
    A61: `Prénom et nom du/de la candidat(e) : ${c.prenom} ${c.nom}`,
    A121: `Prénom et nom du/de la candidat(e) : ${c.prenom} ${c.nom}`,
    C30: "x", C31: "x",
    // Le modèle laisse 0 en H155 : la note de la ligne 156 (résultat final) est reprise dans le total.
    H155: { f: "H156" },
    H160: rep.oral[0], H161: rep.oral[1], H162: rep.oral[2],
    A165: `Commentaires : ${COMMENTAIRES_PRATIQUE[Math.floor(rng(`${cleCandidat(c)}|pratique`)() * COMMENTAIRES_PRATIQUE.length)]}`,
    J29: commentaire(`${cleCandidat(c)}|protection`, 1, [], true),
    J160: rep.oral.every((v) => v === 1) ? commentaire(`${cleCandidat(c)}|oral`, 1, [], true) : commentaire(`${cleCandidat(c)}|oral`, 0.8, ["la réglementation à l'oral"], true),
  };
  /** Blocs notés a à e : [cellule du commentaire, première et dernière ligne]. */
  const blocsPratique: [string, number, number][] = [
    ["J33", 34, 35], ["J39", 40, 44], ["J47", 48, 49], ["J65", 67, 87], ["J91", 92, 105], ["J108", 109, 111],
    ["J124", 125, 135], ["J139", 140, 143], ["J146", 147, 148], ["J151", 151, 153], ["J156", 156, 156],
  ];
  LIGNES_PRATIQUE.forEach((l, i) => { pratique[`${NIVEAUX[rep.pratique[i]]}${l}`] = "x"; });

  // Synthèse : identité, date, jury.
  const score: Record<string, Valeur> = {
    A3: candidat, B3: date,
    C3: [nomGrille(ctx.jury[0]), nomGrille(ctx.jury[1])].filter(Boolean).join(" / "),
    H3: nomGrille(responsable),
  };

  // Modèle des noms : le jury de la session remplace celui du certificateur (+ le second membre du jury d'évaluation).
  const noms: Record<string, Valeur> = {};
  ([[2, "Jury éval.", evaluateur], [3, "R. session", responsable], [4, "Jury dél.", delivrance], [5, "Jury éval. 2", ctx.jury[1]]] as const)
    .forEach(([l, role, j]) => {
      noms[`A${l}`] = role;
      noms[`B${l}`] = nomGrille(j);
      noms[`J${l}`] = j?.telephone || "";
      noms[`K${l}`] = j?.email || "";
    });

  const feuilles: [string, string, Record<string, Valeur>][] = [
    ["SCORE", "xl/worksheets/sheet1.xml", score], ["EVAL TEB (ECRIT)", "xl/worksheets/sheet2.xml", ecrit],
    ["EVAL TEB (MATERIEL)", "xl/worksheets/sheet3.xml", materiel], ["EVAL TEB (PRATIQUE)", "xl/worksheets/sheet4.xml", pratique],
    ["Template des noms", "xl/worksheets/sheet5.xml", noms],
  ];
  const docs: Record<string, Document> = {};
  for (const [nom, chemin, valeurs] of feuilles) {
    docs[nom] = new DOMParser().parseFromString(await zip.file(chemin)!.async("string"), "application/xml");
    ecrireCellules(docs[nom], valeurs);
  }
  const sst = new DOMParser().parseFromString(await zip.file("xl/sharedStrings.xml")!.async("string"), "application/xml");
  const partages = Array.from(sst.getElementsByTagNameNS(NS, "si")).map((si) => Array.from(si.getElementsByTagNameNS(NS, "t")).map((t) => t.textContent).join(""));
  // Commentaires des blocs notés : ils citent les éléments oubliés ou les gestes à travailler (libellés du modèle).
  const libelle = (nom: string, l: number) => texteCellule(docs[nom], `A${l}`, partages).replace(/^\s*\d+\s*[.:]\s*/, "").split("//")[0].replace(/\s+/g, " ").trim().toLowerCase();
  const materielLignes = [...Array.from({ length: 18 }, (_, i) => 26 + i), ...Array.from({ length: 8 }, (_, i) => 47 + i), 57, 58];
  const commMateriel: Record<string, Valeur> = {};
  for (const [cell, a, b] of blocsMateriel) {
    const manque = materielLignes.slice(a, b).filter((_, i) => !rep.materiel[a + i]).map((l) => `${libelle("EVAL TEB (MATERIEL)", l).replace(/,$/, "")} manquant`);
    commMateriel[cell] = commentaire(`${cleCandidat(c)}|${cell}`, 1 - manque.length / (b - a), manque);
  }
  ecrireCellules(docs["EVAL TEB (MATERIEL)"], commMateriel);
  const commPratique: Record<string, Valeur> = {};
  for (const [cell, l0, l1] of blocsPratique) {
    const idx = LIGNES_PRATIQUE.map((l, i) => [l, i] as const).filter(([l]) => l >= l0 && l <= l1);
    if (!idx.length) continue;
    const moyenne = idx.reduce((n, [, i]) => n + (1 - rep.pratique[i] * 0.25), 0) / idx.length;
    const faibles = idx.filter(([, i]) => rep.pratique[i] >= 1).sort((x, y) => rep.pratique[y[1]] - rep.pratique[x[1]]).map(([l]) => libelle("EVAL TEB (PRATIQUE)", l));
    commPratique[cell] = commentaire(`${cleCandidat(c)}|${cell}`, faibles.length ? Math.min(moyenne, 0.95) : 1, faibles, true);
  }
  ecrireCellules(docs["EVAL TEB (PRATIQUE)"], commPratique);
  calculerFormules(docs, partages);
  for (const [nom, chemin] of feuilles) zip.file(chemin, new XMLSerializer().serializeToString(docs[nom]));
  // Recalcul complet à l'ouverture (totaux et onglet SCORE) ; l'ancienne chaîne de calcul est retirée.
  // Signatures du jury seulement (grille du jury : le candidat n'y signe pas), à l'encre du jury :
  // juré d'évaluation, responsable de session, jury de délivrance.
  const sig = ctx.signatures;
  const indexDelivrance = ctx.jury[3]?.nom ? 3 : 2;
  const encreJury = encreDe(ECRITURE_PV);
  const jures = (l0: number): [number, Uint8Array | undefined][] =>
    ([[l0 + 1, 0], [l0 + 2, 2], [l0 + 3, indexDelivrance]] as const).map(([l, k]) => [l, teinterSignature(sig?.jurys?.[k], encreJury)]);
  await poserSignatures(zip, "xl/worksheets/sheet2.xml", jures(14), `${cleCandidat(c)}|sig-ecrit`);
  await poserSignatures(zip, "xl/worksheets/sheet3.xml", jures(10), `${cleCandidat(c)}|sig-materiel`);
  await poserSignatures(zip, "xl/worksheets/sheet4.xml", jures(12), `${cleCandidat(c)}|sig-pratique`);
  const wb = (await zip.file("xl/workbook.xml")!.async("string")).replace(/<calcPr([^>]*?)\/>/, (_, a) => `<calcPr${a.replace(/\s*fullCalcOnLoad="[^"]*"/, "")} fullCalcOnLoad="1"/>`);
  zip.file("xl/workbook.xml", wb);
  if (zip.file("xl/calcChain.xml")) {
    zip.remove("xl/calcChain.xml");
    const ct = await zip.file("[Content_Types].xml")!.async("string");
    zip.file("[Content_Types].xml", ct.replace(/<Override[^>]*calcChain[^>]*\/>/, ""));
    const rels = await zip.file("xl/_rels/workbook.xml.rels")!.async("string");
    zip.file("xl/_rels/workbook.xml.rels", rels.replace(/<Relationship[^>]*calcChain[^>]*\/>/, ""));
  }
  return zip.generateAsync({ type: "uint8array", compression: "DEFLATE" });
}
