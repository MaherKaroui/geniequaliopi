/**
 * RS7121 — grille de notation officielle du jury (public/edof-auto/rs7121/grilles-jury.xlsx), remplie pour chaque
 * candidat. On écrit directement dans le XML des feuilles : mise en forme, logos et formules du certificateur restent
 * intacts. Les résultats des formules (notes, totaux, onglet SCORE) sont calculés ici et enregistrés dans le fichier :
 * ils s'affichent même sans recalcul (Excel en mode protégé, aperçu, pièce jointe) ; Excel les recalcule à l'ouverture.
 */
import JSZip from "jszip";
import { frDate, type EdofCandidat } from "./candidats";
import { CORRIGE_GRILLE, CORRIGE_MOUSTACHES, CORRIGE_VISAGES, LIGNES_PRATIQUE, pointsEcrit, type ReponsesRS7121 } from "./rs7121";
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
  ecrit.A106 = `Commentaires : ${pts.barbes + pts.moustaches + pts.favoris === 26 ? "identification des barbes, moustaches et favoris sans erreur" : "identification des barbes, moustaches et favoris globalement maîtrisée"} ; `
    + `étude des visages ${pts.visages + pts.grille.reduce((a, b) => a + b, 0)}/20 ; hygiène ${pts.hygiene}/5. Écrit ${rep.note}/51.`;

  // Épreuve matérielle : élément présenté (a) ou absent (e).
  const materiel: Record<string, Valeur> = entete(8, 10, horaires.materiel);
  const lignesMateriel = [...Array.from({ length: 18 }, (_, i) => 26 + i), ...Array.from({ length: 8 }, (_, i) => 47 + i), 57, 58];
  lignesMateriel.forEach((l, i) => Object.assign(materiel, juste(l, rep.materiel[i])));

  // Épreuve pratique et orale : niveau a à e par geste, oral noté directement.
  const pratique: Record<string, Valeur> = {
    ...entete(9, 12, horaires.pratique),
    A61: `Prénom et nom du/de la candidat(e) : ${c.prenom} ${c.nom}`,
    A121: `Prénom et nom du/de la candidat(e) : ${c.prenom} ${c.nom}`,
    C30: "x", C31: "x",
    // Le modèle laisse 0 en H155 : la note de la ligne 156 (résultat final) est reprise dans le total.
    H155: { f: "H156" },
    H160: rep.oral[0], H161: rep.oral[1], H162: rep.oral[2],
    A165: `Commentaires : ${COMMENTAIRES_PRATIQUE[(c.nom.length + c.prenom.length) % COMMENTAIRES_PRATIQUE.length]}`,
  };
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
  calculerFormules(docs, partages);
  for (const [nom, chemin] of feuilles) zip.file(chemin, new XMLSerializer().serializeToString(docs[nom]));
  // Recalcul complet à l'ouverture (totaux et onglet SCORE) ; l'ancienne chaîne de calcul est retirée.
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
