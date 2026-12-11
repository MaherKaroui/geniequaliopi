/**
 * GOTRM — planning et rapport circonstancié en Word, sur les modèles corrigés fournis par SPACE CONSEILS
 * (public/edof-auto/gotrm/03_Planning_session.docx, 07_Rapport_circonstancie.docx, 10/12/2026).
 * Les styles du modèle sont gardés ; le texte est réécrit depuis la session (dates, candidats, jury, salle).
 * Rien n'est inventé : un champ vide (salle, n° de session, responsable) retire la mention correspondante.
 */
import JSZip from "jszip";
import type { SessionExamen } from "./candidats";
import type { ContexteRS7650, Jure } from "./rs7650Pdf";
import { Medias } from "./gotrmDocx";
import { creneauGotrm, joursOuvresOraux, lieuEpreuve, nomSalle, repartitionGotrm, villeEpreuve } from "./gotrm";
import { ajoutOuvres, type PlanSession } from "@/lib/gotrm/sessionExamen";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const parts = (iso: string) => ({ j: Number(iso.slice(8, 10)), m: Number(iso.slice(5, 7)), a: Number(iso.slice(0, 4)) });
export const longue = (iso: string) => { if (!iso) return ""; const { j, m, a } = parts(iso); return `${j === 1 ? "1er" : j} ${MOIS[m - 1]} ${a}`; };
const sansAn = (iso: string) => longue(iso).replace(/ \d{4}$/, "");
const jjmm = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;
const dmy = (iso: string) => `${jjmm(iso)}/${iso.slice(0, 4)}`;
/** « 28 et 29 octobre 2026 », « 30 octobre au 2 novembre 2026 » */
function intervalle(a: string, b: string, lien = "au") {
  if (a === b) return longue(a);
  const A = parts(a), B = parts(b);
  if (A.a === B.a && A.m === B.m) return `${A.j === 1 ? "1er" : A.j} ${lien} ${longue(b)}`;
  if (A.a === B.a) return `${sansAn(a)} ${lien} ${longue(b)}`;
  return `${longue(a)} ${lien} ${longue(b)}`;
}
const hm2 = (m: number) => `${Math.floor(m / 60)}h${String(m % 60).padStart(2, "0")}`;
const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const jourSemaine = (iso: string) => JOURS[new Date(`${iso}T12:00:00`).getDay()];
// même écriture des heures que le planning et les convocations : 8h00
const hs = (m: number) => hm2(m);
const NB = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf", "vingt"];
const lettres = (n: number) => NB[n] ?? String(n);
const Maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const nomFamille = (n: string) => n.toUpperCase();
const femme = (j?: Jure) => /^(mme|madame|mlle)/i.test(j?.civilite || "");
/** « de deux », mais « d’un » / « d’une » */
const deN = (k: number, fem = false) => (k === 1 ? (fem ? "d’une" : "d’un") : `de ${lettres(k)}`);
const personne = (j?: Jure, civ = false) => (j?.nom ? `${civ && j.civilite ? `${j.civilite} ` : ""}${j.nom}`.trim() : "");

// même écriture que les autres pièces Word : Calibri noir, corps 10,5 pt
const RPR = (b?: boolean, sz = 21) => `<w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Calibri" w:cs="Calibri"/>${b ? "<w:b/>" : '<w:b w:val="0"/>'}<w:color w:val="000000"/><w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr>`;
const run = (t: string, o: { b?: boolean; sz?: number } = {}) => `<w:r>${RPR(o.b, o.sz)}<w:t xml:space="preserve">${esc(t)}</w:t></w:r>`;
const br = "<w:r><w:br/></w:r>";
const para = (contenu: string, ppr = "") => `<w:p>${ppr ? `<w:pPr>${ppr}</w:pPr>` : ""}${contenu}</w:p>`;
const titre2 = (t: string) => para(run(t, { b: true, sz: 22 }), '<w:keepNext/><w:spacing w:before="200" w:after="80"/>');
const lignes = (ls: string[], o: { b?: boolean; sz?: number } = {}) => ls.filter(Boolean).map((l, i) => (i ? br : "") + run(l, o)).join("");

async function ouvrir(modele: ArrayBuffer | Uint8Array) {
  const zip = await JSZip.loadAsync(modele);
  const xml = await zip.file("word/document.xml")!.async("string");
  const i = xml.indexOf("<w:body>") + 8, s = xml.lastIndexOf("<w:sectPr");
  return { zip, debut: xml.slice(0, i), fin: xml.slice(s) };
}

interface Donnees { p: PlanSession; s: SessionExamen; ctx: ContexteRS7650 }
const infos = ({ ctx }: Donnees) => {
  const jury = ctx.jury.slice(0, 2).filter((j) => j.nom);
  return { jury, surv: ctx.jury[2]?.nom ? ctx.jury[2] : undefined, salle: nomSalle(ctx.gotrm?.salle), session: ctx.epreuve?.reference?.trim() || "",
    lieu: lieuEpreuve(ctx),
    // ville de l'épreuve : celle de l'adresse d'examen quand elle est saisie, sinon celle du centre
    ville: villeEpreuve(ctx), resp: ctx.gotrm?.responsable?.trim() || "" };
};
const adresseVille = (a = "", v = "") => (a && v && a.toLowerCase().includes(v.toLowerCase()) ? a : [a, v].filter(Boolean).join(", "));
const joursOraux = (p: PlanSession) => [...new Set(p.passages.map((x) => x.date))];

/** Planning de session (modèle corrigé) : écrits, corrections, un tableau de passages par jour d'oraux, bilan. */
export async function planningGotrmDocx(modele: ArrayBuffer | Uint8Array, d: Donnees, ref?: Uint8Array): Promise<Uint8Array> {
  const { p, s, ctx } = d; const I = infos(d);
  const { zip, debut, fin } = await ouvrir(modele);
  // Les places non nominatives restent uniquement dans le planning : aucune preuve ni convocation créée.
  const n = Math.max(p.passages.length, Math.floor(ctx.gotrm?.totalCandidats || 0));
  const repart = repartitionGotrm(n, joursOuvresOraux(p.j3, p.jFin), !!ctx.gotrm?.dateOraux && n === p.passages.length);
  let rang = 0;
  const passages = repart.flatMap((nombre, jour) => Array.from({ length: nombre }, (_, k) => {
    const candidat = p.passages[rang]?.candidat;
    const numero = ++rang;
    return { date: ajoutOuvres(p.j3, jour), debut: creneauGotrm(k),
      nom: candidat ? `${nomFamille(candidat.nom)} ${candidat.prenom}`.trim() : `Candidat ${numero}` };
  }));
  const corr2 = ajoutOuvres(p.j2, 1);
  const jours = [...new Set(passages.map((x) => x.date))];
  const g = ctx.gotrm || {};
  // lisibilité : tableaux pour les écrits et les passages, une information par ligne, espace après chaque tableau
  const cell = (t: string, w: number, entete = false) => `<w:tc><w:tcPr><w:tcW w:type="dxa" w:w="${w}"/>${entete ? '<w:shd w:val="clear" w:color="auto" w:fill="F2F2F2"/>' : ""}<w:vAlign w:val="center"/></w:tcPr><w:p><w:pPr><w:spacing w:before="60" w:after="60" w:line="240" w:lineRule="auto"/></w:pPr>${run(t, { b: entete, sz: 20 })}</w:p></w:tc>`;
  const tableauDe = (W: number[], tete: string[], rangs: string[][]) => `<w:tbl><w:tblPr><w:tblStyle w:val="TableGrid"/><w:tblW w:type="dxa" w:w="${W.reduce((x, y) => x + y, 0)}"/><w:tblLayout w:type="fixed"/><w:tblLook w:val="04A0" w:firstRow="1" w:lastRow="0" w:firstColumn="1" w:lastColumn="0" w:noHBand="0" w:noVBand="1"/></w:tblPr><w:tblGrid>${W.map((w) => `<w:gridCol w:w="${w}"/>`).join("")}</w:tblGrid>${[tete, ...rangs].map((cs, k) => `<w:tr>${k === 0 ? "<w:trPr><w:tblHeader/></w:trPr>" : ""}${cs.map((c, i) => cell(c, W[i], k === 0)).join("")}</w:tr>`).join("")}</w:tbl>${para("", '<w:spacing w:after="120"/>')}`;
  const plage = (a: number, b: number) => `${hm2(a)}–${hm2(b)}`;
  const info = (libelle: string, v: string) => (v ? para(`${run(`${libelle} : `, { b: true })}${run(v)}`, '<w:spacing w:after="40"/>') : "");
  const ecrits = tableauDe([1900, 1800, 5950], ["Date", "Horaire", "Activité"], [
    [dmy(p.j1), plage(p.accueil, p.msp.debut), "Accueil des candidats et du surveillant, contrôle des identités et émargement"],
    [dmy(p.j1), plage(p.msp.debut, p.msp.fin), "Mise en situation professionnelle – étude de cas, partie 1 (5 h), sous surveillance"],
    [dmy(p.j2), plage(p.accueil, p.msp.debut), "Accueil des candidats et du surveillant, contrôle des identités et émargement"],
    [dmy(p.j2), plage(p.msp.debut, p.msp.fin), "Mise en situation professionnelle – étude de cas, partie 2 (5 h), sous surveillance"],
    [dmy(p.j2), plage(840, 1080), "Correction des copies par les deux jurés (4 h)"],
    [dmy(corr2), `${plage(480, 720)} et ${plage(780, 1080)}`, "Correction des copies par les deux jurés (9 h)"],
  ]);
  const passagesDu = (date: string) => tableauDe([2150, 1750, 1850, 2000, 1900], ["Candidat", "Reprise des travaux", "Entretien technique", "Questionnement", "Entretien final"],
    passages.filter((x) => x.date === date).map((x) => [x.nom, plage(x.debut - 20, x.debut), plage(x.debut, x.debut + 60), plage(x.debut + 60, x.debut + 90), plage(x.debut + 90, x.debut + 120)]));
  const corps = [
    para(run("PLANNING DE SESSION D’EXAMEN", { b: true, sz: 28 }), '<w:spacing w:after="80"/><w:jc w:val="center"/>'),
    para(run("Titre professionnel Gestionnaire des opérations de transport routier de marchandises (TP-01329, référentiel d’évaluation millésime 03)"), '<w:spacing w:after="200"/><w:jc w:val="center"/>'),
    info("Session", I.session ? `n° ${I.session}` : ""),
    info("Candidats", `${n} candidat${n > 1 ? "s" : ""}`),
    info("Écrits", intervalle(p.j1, p.j2, "et")),
    info("Oraux", jours.length ? (jours.length > 1 ? `du ${intervalle(jours[0], jours.at(-1)!)}` : longue(jours[0])) : ""),
    info("Lieu", I.lieu), info("Salle", I.salle),
    titre2("1. Épreuves écrites et correction"),
    ecrits,
    titre2("2. Passages devant le jury"),
    para(run("Chaque candidat reprend ses travaux 20 minutes en salle dédiée, sous surveillance, avant son entretien technique ; ce temps n’est pas décompté du passage devant le jury (2 h : entretien technique 1 h, questionnement à partir de production(s) 30 min, entretien final 30 min).")),
    ...jours.flatMap((j) => [para(run(Maj(`${jourSemaine(j)} ${longue(j)}`), { b: true }), '<w:keepNext/><w:spacing w:before="120" w:after="60"/>'), passagesDu(j)]),
    titre2("3. Délibération et clôture"),
    para(run(`${Maj(`${jourSemaine(p.jFin)} ${longue(p.jFin)}`)}, de ${hm2(p.deliberation.debut)} à ${hm2(p.deliberation.fin)}, en présence des membres du jury.`)),
    titre2("4. Jury et encadrement"),
    info("Jury", I.jury.map((j) => personne(j, true)).join(" et ")),
    info("Surveillant", personne(I.surv, true)),
    info("Responsable de session", I.resp),
    titre2("5. Récapitulatif"),
    para(lignes([
      "Mise en situation professionnelle : 10 h par candidat, sous surveillance, hors présence du jury.",
      `Mobilisation du jury : 13 h de correction, ${2 * n} h d’oraux et 1 h de délibération, soit ${14 + 2 * n} h hors préparation.`,
      "Pause déjeuner du jury les jours d’oraux : 12h00–13h00.",
    ])),
  ];
  void s; void g;
  zip.file("word/document.xml", debut + corps.join("") + fin);
  await habiller(zip, ref);
  return zip.generateAsync({ type: "uint8array" });
}

/** Rapport circonstancié (modèle corrigé). */
export async function rapportGotrmDocx(modele: ArrayBuffer | Uint8Array, d: Donnees, ref?: Uint8Array): Promise<Uint8Array> {
  const { p, ctx } = d; const I = infos(d);
  const { zip, debut, fin } = await ouvrir(modele);
  const g = ctx.gotrm || {};
  const n = p.passages.length, nl = lettres(n), pl = n > 1;
  const nj = I.jury.length;
  const jours = joursOraux(p);
  // un jour d'oraux peut recevoir plus de 4 candidats quand la fenêtre saisie est plus courte que le besoin
  const parJour = Math.max(1, ...jours.map((j) => p.passages.filter((x) => x.date === j).length));
  const inegal = new Set(jours.map((j) => p.passages.filter((x) => x.date === j).length)).size > 1;
  const corr2 = ajoutOuvres(p.j2, 1);
  const salle = I.salle ? `La salle ${I.salle}` : "La salle d’examen";
  const corps = [
    para(run("RAPPORT CIRCONSTANCIÉ DE LA SESSION", { b: true, sz: 28 }), '<w:spacing w:after="200"/><w:jc w:val="center"/>'),
    titre2("1. Objet"),
    para(run(`Session du titre professionnel Gestionnaire des opérations de transport routier de marchandises, organisée par ${ctx.centre.nom}${I.ville ? ` à ${I.ville}` : ""} du ${intervalle(p.j1, p.jFin)}. ${Maj(nl)} candidat${pl ? "s inscrits et présents" : " inscrit et présent"} ; ${lettres(nj)} membre${nj > 1 ? "s" : ""} du jury.`)),
    titre2("2. Pli d’examen et confidentialité"),
    para(run(`Le DTE GOTRM_DTE_TP-01329m03_01v01 a été reçu le ${longue(p.pliRecu)} (référentiel d’évaluation GOTRM TP-01329, millésime 03, applicable depuis le 24 août 2025). Le pli a été ouvert le ${sansAn(p.j1)} à ${hs(p.ouvertureScellee)}, après vérification par le responsable de session et un candidat inscrit que les enveloppes étaient restées scellées. Les documents ont été conservés sous clé et mis à disposition aux différentes étapes.`)),
    titre2("3. Convocations"),
    para(run(`${pl ? `Les ${nl} candidats ont été convoqués` : "Le candidat a été convoqué"} par courriel, avec récépissé de remise de convocation, le ${longue(p.convocCandidats)}, soit plus d'un mois avant le début de la session, comme l’exige le règlement général des sessions d’examen, ${nj > 1 ? "les membres du jury" : "le membre du jury"} le ${longue(p.convocJury)}${I.surv ? ` et ${femme(I.surv) ? "la surveillante" : "le surveillant"} le ${longue(p.convocSurveillant)}` : ""}. Les convocations originales sont conservées sans modification.`)),
    titre2("4. Jury et surveillance"),
    para(lignes([
      nj ? `Jury : ${I.jury.map((j) => personne(j, true)).join(" et ")}, soit ${nj > 1 ? `${lettres(nj)} membres habilités, minimum réglementaire` : "un membre habilité"}.` : "",
      I.resp ? `Responsable : ${I.resp}, responsable du centre.` : "",
      I.surv ? `${femme(I.surv) ? "Surveillante" : "Surveillant"} : ${personne(I.surv, true)}, ${femme(I.surv) ? "présente" : "présent"} pendant les deux parties de la mise en situation professionnelle et lors de la reprise des travaux avant chaque entretien technique.` : "",
    ])),
    titre2("5. Locaux et matériel"),
    para(run(`${salle} disposait de ${n} poste${pl ? "s" : ""} informatique${pl ? "s" : ""} (un poste par candidat) équipé${pl ? "s" : ""} de Microsoft Office (Word et Excel), avec accès Internet limité aux textes réglementaires, d’une imprimante réseau, de feuilles de brouillon, ${deN(Math.ceil(n / 8))} exemplaire${n > 8 ? "s" : ""} papier du Code des transports (un exemplaire pour 8 candidats au maximum), de ${n} carte${pl ? "s" : ""} routière${pl ? "s" : ""} de France et de ${n} carte${pl ? "s" : ""} routière${pl ? "s" : ""} d’Europe au 1/1 000 000 (une de chaque par candidat), ${deN(Math.ceil(n / 4), true)} agrafeuse${n > 4 ? "s" : ""} (une pour 4 candidats au maximum) et de chemises et sous-chemises nominatives. Les téléphones portables et objets connectés ont été remis en début d’épreuve.`)),
    titre2("6. Mise en situation professionnelle"),
    para(run(`Le ${longue(p.j1)} de ${hs(p.msp.debut)} à ${hs(p.msp.fin)} : première partie. Le ${sansAn(p.j2)} de ${hs(p.msp.debut)} à ${hs(p.msp.fin)} : deuxième partie. ${pl ? `Les ${n} candidats ont composé simultanément` : "Le candidat a composé"}, soit 10 heures par candidat. Les deux parties, indépendantes, se sont déroulées sur deux jours distincts, hors présence du jury et sous surveillance. À la fin de chaque partie, chaque candidat a remis au surveillant ses travaux, les sujets et ses brouillons.`)),
    titre2("7. Correction"),
    para(run(`Les corrections ont débuté le ${sansAn(p.j2)} de 14h00 à 18h00 et se sont poursuivies le ${sansAn(corr2)} de 8h00 à 12h00 puis de 13h00 à 18h00, par ${nj > 1 ? "les membres" : "le membre"} du jury (13 heures).`)),
    titre2("8. Entretiens et reprise des travaux"),
    para(run(`Les entretiens se sont déroulés ${jours.length > 1 ? `du ${intervalle(jours[0], jours.at(-1)!)}` : `le ${longue(jours[0] || p.jFin)}`}, à raison de ${lettres(parJour)} candidat${n > 1 ? "s" : ""} par jour${inegal ? " au plus" : ""}. ${pl ? `Les ${nl} candidats se sont présentés` : "Le candidat s’est présenté"} 20 minutes avant le début de ${pl ? "leur" : "son"} entretien technique et ${pl ? "ont repris connaissance de leurs" : "a repris connaissance de ses"} productions écrites pendant 20 minutes, seul${pl ? "s" : ""}, dans une salle dédiée${I.salle ? ` (salle ${I.salle})` : ""}, en présence du surveillant, conformément au référentiel d’évaluation ; ce temps n’est pas décompté de la durée de l’entretien technique.`)),
    para(run(`Chaque passage devant le jury a comporté un entretien technique d’une heure, puis un questionnement à partir de production(s) de 30 minutes, puis un entretien final de 30 minutes, soit 2 h de présence du jury par candidat et une durée totale d’épreuve de 12 h par candidat (10 h de mise en situation + 2 h).`)),
    para(run(`Les documents de production rédigés par ${pl ? "les candidats" : "le candidat"} (8 à 12 pages) ont été remis au jury le ${longue(p.correction.date)}, qui en a pris connaissance avant le questionnement. L’entretien final a inclus l’échange sur le dossier professionnel. La pause déjeuner ${nj > 1 ? "des membres" : "du membre"} du jury était fixée de 12h00 à 13h00 les jours d’entretiens.`)),
    titre2("9. Délibération et clôture"),
    para(run(`La délibération et la clôture ont eu lieu le ${longue(p.jFin)} de ${hs(p.deliberation.debut)} à ${hs(p.deliberation.fin)}, en présence ${nj > 1 ? `des ${lettres(nj)} membres` : "du membre"} du jury et hors de la présence de toute autre personne. Les résultats et signatures figurent dans les pièces de session, notamment le procès-verbal de la session${I.session ? ` n° ${I.session}` : ""}.`)),
    titre2("10. Incidents"),
    para(run("Aucun incident signalé.")),
  ];
  const m = new Medias(zip);
  const tampon = m.run(ctx.signatures?.tamponCentre, 110, 55);
  corps.push(para(lignes([`Date effective de signature : ${longue(p.jFin)}`, I.resp ? `${I.resp} – Responsable du centre` : "Le responsable du centre"]) + (tampon ? br + tampon : "")));
  zip.file("word/document.xml", debut + corps.join("") + fin);
  await m.finir();
  // en-tête et pied du modèle repris avec les coordonnées saisies
  for (const f of Object.keys(zip.files).filter((k) => /^word\/header\d*\.xml$/.test(k))) {
    const x = await zip.file(f)!.async("string");
    zip.file(f, x.replace(/(<w:p[ >][\s\S]*?<w:r>(?:<w:rPr>[\s\S]*?<\/w:rPr>)?)[\s\S]*?(<\/w:r><\/w:p>)/, `$1${[`<w:t xml:space="preserve">${esc(`${ctx.centre.nom} | Organisme de formation`)}</w:t>`, adresseVille(ctx.centre.adresse, ctx.centre.ville) && `<w:t xml:space="preserve">${esc(adresseVille(ctx.centre.adresse, ctx.centre.ville))}</w:t>`, [g.telephone, g.email].filter(Boolean).length ? `<w:t xml:space="preserve">${esc([g.telephone, g.email].filter(Boolean).join(" – "))}</w:t>` : ""].filter(Boolean).join("<w:br/>")}$2`));
  }
  for (const f of Object.keys(zip.files).filter((k) => /^word\/footer\d*\.xml$/.test(k))) {
    const x = await zip.file(f)!.async("string");
    zip.file(f, x.replace(/<w:t([^>]*)>SPACE CONSEILS – SIRET[^<]*<\/w:t>/, `<w:t xml:space="preserve">${esc([ctx.centre.nom, ctx.siret ? `SIRET ${ctx.siret}` : "", g.nda ? `NDA ${g.nda}` : ""].filter(Boolean).join(" – "))}</w:t>`));
  }
  await habiller(zip, ref);
  return zip.generateAsync({ type: "uint8array" });
}

/** Même habillage que les autres pièces Word : en-tête, pied, format et marges repris d'une pièce déjà générée. */
async function habiller(zip: JSZip, ref?: Uint8Array) {
  if (!ref) return;
  const r = await JSZip.loadAsync(ref);
  const hdr = await r.file("word/header1.xml")?.async("string"), ftr = await r.file("word/footer1.xml")?.async("string");
  const rdoc = await r.file("word/document.xml")!.async("string");
  const rs = rdoc.slice(rdoc.lastIndexOf("<w:sectPr"));
  if (!hdr || !ftr) return;
  zip.file("word/header1.xml", hdr); zip.file("word/footer1.xml", ftr);
  const rp = "word/_rels/document.xml.rels";
  let rels = await zip.file(rp)!.async("string");
  const id = (type: string) => rels.match(new RegExp(`Id="([^"]+)"[^>]*relationships/${type}"[^>]*Target="${type}1\\.xml"`))?.[1];
  let ih = id("header"), iF = id("footer");
  if (!ih) { ih = "rIdGotrmHdr"; rels = rels.replace("</Relationships>", `<Relationship Id="${ih}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header1.xml"/></Relationships>`); }
  if (!iF) { iF = "rIdGotrmFtr"; rels = rels.replace("</Relationships>", `<Relationship Id="${iF}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/></Relationships>`); }
  zip.file(rp, rels);
  const ctp = "[Content_Types].xml"; let ct = await zip.file(ctp)!.async("string");
  if (!ct.includes("/word/header1.xml")) ct = ct.replace("</Types>", '<Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/></Types>');
  if (!ct.includes("/word/footer1.xml")) ct = ct.replace("</Types>", '<Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/></Types>');
  zip.file(ctp, ct);
  let doc = await zip.file("word/document.xml")!.async("string");
  const s = doc.lastIndexOf("<w:sectPr");
  const pg = (t: string) => rs.match(new RegExp(`<w:${t} [^>]*/>`))?.[0] || "";
  const sect = doc.slice(s).replace(/<w:(header|footer)Reference[^>]*\/>/g, "").replace(/^<w:sectPr[^>]*>/, (o) => `${o}<w:headerReference w:type="default" r:id="${ih}"/><w:footerReference w:type="default" r:id="${iF}"/>`)
    .replace(/<w:pgSz [^>]*\/>/, pg("pgSz")).replace(/<w:pgMar [^>]*\/>/, pg("pgMar"));
  doc = doc.slice(0, s) + sect;
  if (!/xmlns:r=/.test(doc.slice(0, 2000))) doc = doc.replace("<w:document ", '<w:document xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" ');
  zip.file("word/document.xml", doc);
}
