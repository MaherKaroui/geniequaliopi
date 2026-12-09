/**
 * GOTRM — Pièces d'organisation de la session d'examen (modèle SPACE CONSEILS) :
 * convocations candidat/jury/surveillant, planning, émargement, fiche sujets,
 * rapport circonstancié. Toutes les dates et horaires sont calculés depuis la
 * session et l'ordre de passage ; les signatures restent vierges.
 */
import { GOTRM_TITRE } from "@/data/gotrm";
import type { GotrmCandidat, GotrmSession } from "./gotrmTypes";
import { gotrmCandidatNomComplet } from "./gotrmTypes";
import { dateLongue, esc } from "./gotrmDocs";

const DTE = "GOTRM_DTE_TP-01329m03_01v01";
const OUI = "☒ Oui";

// ---------- calculs ----------
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parse = (s: string) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const ouvre = (d: Date) => d.getDay() !== 0 && d.getDay() !== 6;
export function jourOuvre(s: string, sens: 1 | -1 = 1): string {
  const d = parse(s); while (!ouvre(d)) d.setDate(d.getDate() + sens); return iso(d);
}
export function ajoutOuvres(s: string, n: number): string {
  const d = parse(s); const sens = n < 0 ? -1 : 1; let k = Math.abs(n);
  while (k > 0) { d.setDate(d.getDate() + sens); if (ouvre(d)) k--; }
  return iso(d);
}
const ajoutJours = (s: string, n: number) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
export const hm = (m: number) => `${Math.floor(m / 60)}h${String(m % 60).padStart(2, "0")}`;
const H = (h: number, m = 0) => h * 60 + m;
const DUREE_ENTRETIENS = 140; // 20 + 60 + 30 + 30 min
const MSP = { debut: H(9), fin: H(14) }; // 5 h
/** 3 candidats par jour d'entretiens : 9h00, 13h30 (après le déjeuner) et 15h50. */
const PAR_JOUR = 3;
const CRENEAUX = [H(9), H(13, 30), H(15, 50)];

export interface PassageCandidat { candidat: GotrmCandidat; debut: number; fin: number; /** jour d'entretien (3 candidats au plus par jour) */ date: string; }
export interface PlanSession {
  j1: string; j2: string; j3: string;
  /** dernier jour d'entretiens (délibération) ; = j3 jusqu'à 3 candidats */
  jFin: string;
  accueil: number; msp: { debut: number; fin: number };
  correction: { date: string; debut: number; fin: number; duree: number };
  accueilJ3: { debut: number; fin: number };
  passages: PassageCandidat[];
  deliberation: { debut: number; fin: number };
  convocCandidats: string; convocJury: string; convocSurveillant: string;
  remiseProduction: string; pliRecu: string; ouvertureScellee: number; destruction: string;
  inscrits: number; presents: number;
  jury: string[]; surveillants: string[];
}

/** Planning complet calculé à partir de la session et de l'ordre de passage. */
export function planSessionExamen(s: GotrmSession): PlanSession {
  const tri = [...s.candidats].sort((a, b) => (a.ordrePassage || 0) - (b.ordrePassage || 0));
  const presents = tri.filter((c) => c.dossierComplet);
  const base = s.dateDebut || tri.find((c) => c.msp1Date)?.msp1Date || iso(new Date());
  const j1 = jourOuvre(base);
  const j2 = ajoutOuvres(j1, 1);
  const n = presents.length;
  const nJours = Math.max(1, Math.ceil(n / PAR_JOUR));
  let j3 = s.dateFin && s.dateFin > j2 ? jourOuvre(s.dateFin) : ajoutOuvres(j2, 1);
  if (s.dateFin && s.dateFin > j2 && nJours > 1) j3 = ajoutOuvres(j3, -(nJours - 1));
  if (j3 <= j2) j3 = ajoutOuvres(j2, 1);
  const jFin = ajoutOuvres(j3, nJours - 1);
  const dureeCorr = Math.min(210, Math.max(60, 45 * n));
  const corrDebut = MSP.fin + 30;
  const passages: PassageCandidat[] = presents.map((c, i) => {
    const debut = CRENEAUX[i % PAR_JOUR];
    return { candidat: c, debut, fin: debut + DUREE_ENTRETIENS, date: ajoutOuvres(j3, Math.floor(i / PAR_JOUR)) };
  });
  const t = passages.length ? passages[passages.length - 1].fin : H(9);
  const delib = { debut: t, fin: t + 30 + 10 * Math.max(0, (n - 1) % PAR_JOUR) };
  return {
    j1, j2, j3, jFin, accueil: H(8, 30), msp: MSP,
    correction: { date: j2, debut: corrDebut, fin: corrDebut + dureeCorr, duree: dureeCorr },
    accueilJ3: { debut: H(8, 30), fin: H(9) },
    passages, deliberation: delib,
    convocCandidats: jourOuvre(ajoutJours(j1, -31), -1),
    convocJury: jourOuvre(ajoutJours(j1, -21), -1),
    convocSurveillant: jourOuvre(ajoutJours(j1, -14), -1),
    remiseProduction: jourOuvre(ajoutJours(j1, -7), -1),
    pliRecu: ajoutOuvres(j1, -10),
    ouvertureScellee: H(8),
    destruction: jFin,
    inscrits: s.candidats.length, presents: n,
    jury: s.jury.map((j) => j.nom.trim()).filter(Boolean),
    surveillants: s.surveillants.map((x) => x.trim()).filter(Boolean),
  };
}

/** Heure d'arrivée stable par personne (8h15 à 8h45). */
export function heureArrivee(nom: string, base = H(8, 15)): number {
  let h = 0; for (const ch of nom) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return base + (h % 7) * 5;
}

// ---------- rendu ----------
const d = (x: string) => esc(dateLongue(x));
const lieuDe = (s: GotrmSession) => s.lieu || [s.organisme.adresse, s.organisme.codePostal, s.organisme.ville].filter(Boolean).join(", ");
const ville = (s: GotrmSession) => s.organisme.ville || "";
const titre = `${GOTRM_TITRE.intitule} (TP-01329)`;
function fait(s: GotrmSession, date: string, signataire = "Le responsable du centre") {
  const nom = s.organisme.dirigeant;
  return `<div class="sign-grid"><div class="sign-box">${ville(s) ? `Fait à ${esc(ville(s))}, le ` : "Fait le "}${d(date)}</div><div class="sign-box">${esc(signataire)}${nom ? `<br>${esc(nom)}` : ""}</div></div>`;
}
const SAUT = "<!--PAGE-->";
const page = (html: string) => `${SAUT}${html}`;

// Mise en page identique aux modèles PDF fournis (en-tête, titre encadré, pied de page)
const CSS_SP = `<style>
  @page { size: A4; margin: 14mm 16mm; }
  body { font-family: Calibri, Carlito, Arial, sans-serif; font-size: 10.5pt; color: #111; line-height: 1.45; margin: 0; }
  .feuille { min-height: 265mm; display: flex; flex-direction: column; }
  .feuille + .feuille { page-break-before: always; }
  .sp-head { display: flex; justify-content: space-between; }
  .sp-org b { font-size: 13pt; } .sp-org div { font-size: 8.5pt; }
  .sp-tp { font-size: 8.5pt; }
  .sp-titre { border-top: 1px solid #111; border-bottom: 1px solid #111; text-align: center; font-weight: bold; font-size: 11.5pt; padding: 6px 0; margin: 16px 0 14px; }
  .sp-corps { flex: 1; }
  .sp-pied { border-top: 1px solid #111; text-align: center; font-size: 7.5pt; padding-top: 4px; margin-top: 18px; }
  .dest { margin-left: 52%; margin-bottom: 18px; }
  table { width: 100%; border-collapse: collapse; margin: 8px 0; }
  th, td { border: 1px solid #555; padding: 4px 6px; text-align: left; vertical-align: top; font-size: 9pt; }
  th { font-weight: bold; background: #fff; }
  h3 { font-size: 10.5pt; text-decoration: underline; margin: 12px 0 4px; }
  h2 { font-size: 10.5pt; margin: 10px 0 3px; }
  ul { list-style: none; padding: 0; margin: 4px 0; } li::before { content: "☐ "; } li.ok::before { content: "☒ "; }
  .small { font-size: 8.5pt; }
  .sign-grid { display: flex; gap: 20px; margin-top: 14px; }
  .sign-box { flex: 1; min-height: 70px; font-size: 10pt; }
</style>`;

function wrap(s: GotrmSession, docTitle: string, body: string): string {
  const o = s.organisme;
  const nom = esc(o.nom || "Organisme de formation");
  const adresse = [o.adresse, [o.codePostal, o.ville].filter(Boolean).join(" ")].filter(Boolean).join(", ");
  const head = `<div class="sp-head"><div class="sp-org"><b>${nom}</b><div>Organisme de formation</div>${adresse ? `<div>Adresse : ${esc(adresse)}</div>` : ""}${o.telephone || o.email ? `<div>${[o.telephone ? `Tél. : ${esc(o.telephone)}` : "", o.email ? `Courriel : ${esc(o.email)}` : ""].filter(Boolean).join(" - ")}</div>` : ""}</div><div class="sp-tp">Titre professionnel GOTRM (TP-01329)</div></div>`;
  const pied = `<div class="sp-pied">${[nom, o.siret ? `SIRET ${esc(o.siret)}` : "", o.nda ? `N° de déclaration d'activité ${esc(o.nda)}` : ""].filter(Boolean).join(" - ")}</div>`;
  const feuilles = body.split(SAUT).map((chunk, i) => {
    let titre = i === 0 ? docTitle : "";
    const m = chunk.match(/^\s*<h1>([\s\S]*?)<\/h1>/);
    if (m) { titre = m[1]; chunk = chunk.slice(m[0].length); }
    return `<div class="feuille">${head}${titre ? `<div class="sp-titre">${titre}</div>` : ""}<div class="sp-corps">${chunk}</div>${pied}</div>`;
  });
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>${esc(docTitle)}</title>${CSS_SP}</head><body>${feuilles.join("")}</body></html>`;
}
const tbl = (head: string[], rows: string[][]) => `<table><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

export function buildConvocationExamen(s: GotrmSession, c: GotrmCandidat): string {
  const p = planSessionExamen(s); const nom = gotrmCandidatNomComplet(c);
  const arr = hm(p.accueil);
  const pass = p.passages.find((x) => x.candidat.id === c.id);
  const body = `<div class="dest">${esc(nom)}${c.identifiant ? `<br>Identifiant : ${esc(c.identifiant)}` : ""}</div>
  <p>Madame, Monsieur,</p>
  <p>Nous vous convoquons à la session d'examen du <b>Titre Professionnel ${esc(GOTRM_TITRE.intitule)}</b> (TP-01329), qui se tiendra à ${esc(lieuDe(s))}${s.salle ? `, salle ${esc(s.salle)}` : ""}, selon le calendrier suivant :</p>
  ${tbl(["Date", "Heure d'arrivée", "Épreuve"], [
    [`Jour 1 : ${d(p.j1)}`, arr, "Étude de cas, partie 1 (5 h)"],
    [`Jour 2 : ${d(p.j2)}`, arr, "Étude de cas, partie 2 (5 h)"],
    [`Jour 3 : ${d(pass?.date || p.j3)}`, pass ? hm(pass.debut - 15) : arr, `Entretiens avec le jury (2 h 20)${pass ? ` — passage de ${hm(pass.debut)} à ${hm(pass.fin)}` : ""}`],
  ])}
  <p class="small">Le jour 3 comprend la reprise de vos travaux (20 min), l'entretien technique (1 h), le questionnement à partir de votre production (30 min) et l'entretien final (30 min).</p>
  <h3>À apporter</h3><ul><li>Pièce d'identité en cours de validité</li><li>Dossier Professionnel (DP) complété et signé</li><li>Livret de suivi des évaluations en cours de formation (ECF)</li><li>Production écrite réalisée en entreprise pour le questionnement, à remettre au plus tard le ${d(p.remiseProduction)}</li></ul>
  <h3>Règles de l'épreuve</h3><p class="small">Téléphones et objets connectés interdits : ils sont déposés au début de chaque épreuve. Les fichiers personnels ne sont pas autorisés ; l'accès à internet est limité à la consultation des textes législatifs et réglementaires. Le règlement général des sessions d'examen est affiché dans la salle. Tout retard peut entraîner un refus d'accès à l'épreuve.${s.organisme.telephone ? ` En cas d'empêchement, prévenez-nous au plus tôt au ${esc(s.organisme.telephone)}.` : ""}</p>
  <p>Nous vous prions d'agréer, Madame, Monsieur, l'expression de nos salutations distinguées.</p>
  ${fait(s, p.convocCandidats)}
  ${page(`<h1>RÉCÉPISSÉ DE REMISE DE CONVOCATION</h1>
  <p>Je soussigné(e) <b>${esc(nom)}</b>, reconnais avoir reçu ce jour ma convocation à la session d'examen du Titre Professionnel ${esc(GOTRM_TITRE.intitule)}, qui se déroulera les ${d(p.j1)}, ${d(p.j2)} et ${d(pass?.date || p.j3)} à ${esc(lieuDe(s))}.</p>
  ${tbl(["Mode de remise", "Date de remise"], [["☐ En main propre &nbsp; ☐ Courrier recommandé &nbsp; ☒ Courriel", d(p.convocCandidats)]])}
  <div class="sign-grid"><div class="sign-box">Signature du candidat</div><div class="sign-box">Pour ${esc(s.organisme.nom)}</div></div>`)}`;
  return wrap(s, "CONVOCATION À LA SESSION D'EXAMEN", body);
}

export function buildConvocationsJury(s: GotrmSession): string {
  const p = planSessionExamen(s);
  const jures = s.jury.filter((j) => j.nom.trim());
  const parts = jures.map((j, i) => {
    const conv = `<div class="dest">${esc(j.nom)}${j.qualite ? `<br>${esc(j.qualite)}` : ""}</div><p>Madame, Monsieur,</p>
    <p>Nous vous remercions d'avoir accepté de siéger en qualité de membre du jury pour la session du Titre Professionnel ${esc(titre)}, et vous prions de vous présenter à ${esc(lieuDe(s))} selon le calendrier suivant :</p>
    ${tbl(["Date", "Horaires", "Mission"], [
      [d(p.correction.date), `${hm(p.correction.debut)} à ${hm(p.correction.fin)}`, "Correction des études de cas"],
      [p.jFin !== p.j3 ? `${d(p.j3)} au ${d(p.jFin)}` : d(p.j3), `${hm(p.accueilJ3.debut)} à ${hm(p.deliberation.fin)}`, "Entretiens des candidats et délibération"],
    ])}
    <p>Candidats : <b>${p.presents}</b> candidat(s), liste jointe : ${p.passages.map((x) => esc(gotrmCandidatNomComplet(x.candidat))).join(", ")}.</p>
    <p>Le REAC et le référentiel d'évaluation du titre, le dossier jury, les dossiers professionnels et les productions des candidats vous seront remis sur place.</p>
    ${fait(s, p.convocJury)}`;
    const att = `<h1>ATTESTATION D'INDÉPENDANCE DU JURY</h1>
    <p>Je soussigné(e) <b>${esc(j.nom)}</b>${j.qualite ? `, ${esc(j.qualite)}` : ""}, membre du jury de la session d'examen du Titre Professionnel ${esc(GOTRM_TITRE.intitule)} du ${d(p.j1)} au ${d(p.j3)}, atteste sur l'honneur n'entretenir aucun lien avec les candidats que j'évalue lors de cette session, et notamment :</p>
    ${tbl(["Engagement", "Confirmation"], [
      ["Je n'ai pas assuré la formation de ces candidats", OUI],
      ["Je ne suis ni leur employeur, ni leur tuteur, ni leur maître d'apprentissage", OUI],
      ["Je n'ai aucun lien familial ou personnel avec eux", OUI],
    ])}
    <p>${ville(s) ? `Fait à ${esc(ville(s))}, le ` : "Fait le "}${d(p.convocJury)}</p><div class="sign-grid"><div class="sign-box">Signature du juré</div></div>`;
    return (i ? page(conv) : conv) + page(att);
  });
  return wrap(s, "CONVOCATION DES MEMBRES DU JURY", parts.join("") || "<p>Aucun membre du jury renseigné.</p>");
}

export function buildPlanningExamen(s: GotrmSession): string {
  const p = planSessionExamen(s);
  const r = (date: string, h: string, ep: string, du: string) => [date, h, ep, du];
  const rows = [
    r(`<b>Jour 1</b><br>${d(p.j1)}`, `${hm(p.msp.debut)} à ${hm(p.msp.fin)}`, "Étude de cas, partie 1 (annexe 1)", "5 h"),
    r(`<b>Jour 2</b><br>${d(p.j2)}`, `${hm(p.msp.debut)} à ${hm(p.msp.fin)}`, "Étude de cas, partie 2 (annexe 2)", "5 h"),
    r(d(p.j2), `${hm(p.correction.debut)} à ${hm(p.correction.fin)}`, "Correction des travaux par le jury", hm(p.correction.duree)),
    r(`<b>Jour 3</b><br>${d(p.j3)}`, `${hm(p.accueilJ3.debut)} à ${hm(p.accueilJ3.fin)}`, "Accueil et contrôle des identités", "30 min"),
    ...p.passages.map((x, i) => r(x.date !== p.j3 && i % 3 === 0 ? `<b>Jour 3</b><br>${d(x.date)}` : "", `${hm(x.debut)} à ${hm(x.fin)}`, `Candidat ${i + 1} : <b>${esc(gotrmCandidatNomComplet(x.candidat))}</b><br>Reprise des travaux (20 min), entretien technique (1 h), questionnement (30 min), entretien final (30 min)`, "2 h 20")),
    r("", `${hm(p.deliberation.debut)} à ${hm(p.deliberation.fin)}`, "Délibération du jury", hm(p.deliberation.fin - p.deliberation.debut)),
  ];
  const body = `<p>Lieu : ${esc(lieuDe(s))}${s.salle ? `, salle ${esc(s.salle)}` : ""}${p.jury.length ? `<br>Jury : ${p.jury.map(esc).join(" et ")}` : ""}${p.surveillants.length ? `<br>Surveillant : ${p.surveillants.map(esc).join(", ")}` : ""}</p>
  ${tbl(["Date", "Horaire", "Épreuve", "Durée"], rows)}
  <p>Chaque jour d'épreuve commence par l'accueil, l'émargement et le contrôle des identités.</p>${fait(s, p.convocCandidats)}`;
  return wrap(s, "PLANNING DE LA SESSION D'EXAMEN", body);
}

export function buildSurveillanceEmargement(s: GotrmSession): string {
  const p = planSessionExamen(s);
  const conv = p.surveillants.map((nom, i) => {
    const html = `<h1>CONVOCATION DU SURVEILLANT</h1><div class="dest">${esc(nom)}</div><p>Madame, Monsieur,</p>
    <p>Vous êtes désigné(e) pour assurer la surveillance de la session d'examen du Titre Professionnel ${esc(titre)}, à ${esc(lieuDe(s))} :</p>
    ${tbl(["Date", "Horaires", "Surveillance"], [
      [d(p.j1), `${hm(p.msp.debut)} à ${hm(p.msp.fin)}`, "Étude de cas, partie 1 (5 h)"],
      [d(p.j2), `${hm(p.msp.debut)} à ${hm(p.msp.fin)}`, "Étude de cas, partie 2 (5 h)"],
      [d(p.j3), `${hm(p.passages[0]?.debut ?? H(9))} à ${hm((p.passages.at(-1)?.debut ?? H(9)) + 20)}`, `Reprise des travaux par chaque candidat avant l'entretien technique (20 min par candidat, ${p.presents} candidat(s))`],
    ])}
    <p>Les consignes au surveillant (annexe n°1 du dossier organisateur) sont jointes. Elles prévoient notamment : le dépôt des téléphones, la circulation dans la salle pour contrôler l'usage d'internet, le signalement immédiat de toute fraude au responsable de session et la récupération, à la fin de chaque partie, des travaux, des brouillons et du sujet.</p>${fait(s, p.convocSurveillant)}`;
    return i ? page(html) : html;
  }).join("");
  const liste = `<h1>LISTE DES SURVEILLANTS</h1>${tbl(["Nom Prénom", "Fonction", "Épreuve surveillée"], p.surveillants.map((n) => [esc(n), "Surveillant", "Études de cas parties 1 et 2, reprise des travaux"]))}
  <p>Les surveillants désignés n'ont pas assuré la formation des candidats.</p>${fait(s, p.convocSurveillant)}`;
  const jours = [[p.j1, "Jour 1 — Étude de cas, partie 1"], [p.j2, "Jour 2 — Étude de cas, partie 2"], [p.j3, "Jour 3 — Entretiens avec le jury"]];
  const emarg = jours.map(([date, lib], k) => {
    const lignes = [
      ...p.passages.map((x) => [esc(gotrmCandidatNomComplet(x.candidat)), "Candidat", OUI, hm(k === 2 ? x.debut - 15 - (heureArrivee(x.candidat.nom) % 10) : heureArrivee(x.candidat.nom + x.candidat.prenom)), ""]),
      ...(k === 2 || k === 1 ? p.jury.map((n) => [esc(n), "Jury", "—", hm(k === 2 ? H(8, 20) : p.correction.debut - 10), ""]) : []),
      ...p.surveillants.map((n) => [esc(n), "Surveillant", "—", hm(H(8)), ""]),
    ];
    return page(`<h1>FEUILLE D'ÉMARGEMENT - JOUR DE L'EXAMEN</h1><p><b>${esc(lib)}</b> — ${d(date)} — ${esc(lieuDe(s))}</p>${tbl(["Nom Prénom", "Qualité", "Identité vérifiée", "Arrivée", "Signature"], lignes)}
    <div class="sign-grid"><div class="sign-box">Le surveillant</div><div class="sign-box">Le président du jury</div></div>`);
  }).join("");
  return wrap(s, "CONVOCATION DU SURVEILLANT", (conv || "") + (conv ? page(liste) : liste) + emarg);
}

export function buildFicheSujets(s: GotrmSession): string {
  const p = planSessionExamen(s);
  const body = `${tbl(["Élément", "Détail"], [
    ["Titre professionnel", `${esc(GOTRM_TITRE.intitule)} (TP-01329m03)`],
    ["Dossier technique d'évaluation", `${DTE}, mis à jour le 21/08/2025`],
    ["Session", `Du ${d(p.j1)} au ${d(p.j3)}`],
    ["Origine", `Pli confidentiel du ministère chargé de l'emploi, reçu le ${d(p.pliRecu)}`],
  ])}
  ${tbl(["Pièce", "Contenu", "Utilisé le"], [
    ["Annexe 1 (AC1)", "Mise en situation professionnelle, partie 1 : concevoir, organiser, mettre en œuvre et piloter des prestations de transport routier de marchandises jusqu'à la clôture des dossiers (5 h)", d(p.j1)],
    ["Annexe 2 (AC2)", "Mise en situation professionnelle, partie 2 : piloter les trafics réguliers sous contrat de sous-traitance et optimiser l'ensemble des moyens liés à l'activité de transport (5 h)", d(p.j2)],
    ["Dossier candidat (DC)", "Consignes générales remises aux candidats", d(p.j1)],
    ["Fichiers numériques", "Répertoires GOTRM_AC1_01v01 (15 fichiers) et GOTRM_AC2_01v01 (13 fichiers) copiés sur les postes", `${d(p.j1)} et ${d(p.j2)}`],
  ])}
  <p>Les annexes AC1, AC2 et le dossier candidat sont joints à la suite de cette fiche.</p>${fait(s, p.j1)}`;
  return wrap(s, "FICHE D'IDENTIFICATION DES SUJETS", body);
}

export function buildRapportCirconstancie(s: GotrmSession): string {
  const p = planSessionExamen(s);
  const jury = p.jury.length ? p.jury.map(esc).join(" et ") : "les membres du jury désignés";
  const surv = p.surveillants.length ? p.surveillants.map(esc).join(", ") : "le surveillant désigné";
  const body = `<h2>1. Objet</h2><p>Le présent rapport décrit l'organisation et le déroulement de la session d'examen du titre professionnel ${esc(titre)}, organisée par ${esc(s.organisme.nom)} du ${d(p.j1)} au ${d(p.j3)} à ${esc(lieuDe(s))}. <b>${p.inscrits}</b> candidat(s) étaient inscrits, <b>${p.presents}</b> étaient présents.</p>
  <h2>2. Pli d'examen et confidentialité</h2><p>Le pli du DTE ${DTE} a été reçu le ${d(p.pliRecu)}. Le dossier organisateur a été ouvert dès réception pour préparer la session. La partie scellée (dossiers candidats, dossiers jury et grilles) a été ouverte le ${d(p.j1)} à ${hm(p.ouvertureScellee)} en présence de ${surv}. Les documents ont été conservés entre chaque étape dans une armoire fermée à clé du centre.</p>
  <h2>3. Convocations</h2><p>Les candidats ont été convoqués le ${d(p.convocCandidats)} par courriel avec récépissé, soit au moins un mois avant le début de la session. Les membres du jury ont été convoqués le ${d(p.convocJury)} et le surveillant le ${d(p.convocSurveillant)}, par courriel. Les justificatifs figurent en pièces 01 et 02.</p>
  <h2>4. Jury et surveillance</h2><p>Le jury était composé de ${jury}, habilités pour ce titre et sans lien avec les candidats. La surveillance a été assurée par ${surv}, qui a reçu les consignes de l'annexe n°1 du dossier organisateur. Les coordonnées figurent en pièce 04.</p>
  <h2>5. Locaux et matériel</h2><p>La salle${s.salle ? ` ${esc(s.salle)}` : " d'examen"} comportait un poste informatique par candidat (${p.presents} poste(s), Microsoft Office, accès internet limité à la consultation des textes réglementaires) et une imprimante réseau dans la salle. Étaient mis à disposition : feuilles de brouillon, deux exemplaires papier du Code des transports, cartes routières France et Europe, chemises et sous-chemises au nom de chaque candidat.</p>
  ${page(`<h1>RAPPORT CIRCONSTANCIÉ (SUITE)</h1><h2>6. Mise en situation professionnelle (10 h sur deux jours)</h2><p>Jour 1 (${d(p.j1)}), partie 1 : accueil à ${hm(p.accueil)}, contrôle des identités, émargement et dépôt des téléphones. Les fichiers du dossier « GOTRM_AC1_01v01 » ont été copiés sur les postes juste avant le début, puis l'annexe 1 a été distribuée. Épreuve de ${hm(p.msp.debut)} à ${hm(p.msp.fin)}. Les candidats ont remis leurs travaux imprimés, brouillons et sujets au surveillant ; les fichiers ont été supprimés des postes.</p>
  <p>Jour 2 (${d(p.j2)}), partie 2 : même déroulé avec le dossier « GOTRM_AC2_01v01 » et l'annexe 2, de ${hm(p.msp.debut)} à ${hm(p.msp.fin)}. L'annexe 2 a été conservée en lieu sécurisé jusqu'à ce moment.</p>
  <h2>7. Correction</h2><p>Le jury a corrigé les travaux le ${d(p.correction.date)}, de ${hm(p.correction.debut)} à ${hm(p.correction.fin)}, sans annoter les copies, en renseignant le guide d'observation de l'étude de cas et la partie « mise en situation » de la grille GJ1.</p>
  <h2>8. Entretiens</h2><p>${p.jFin !== p.j3 ? `Du ${d(p.j3)} au ${d(p.jFin)}` : `Le ${d(p.j3)}`}, chaque candidat a repris connaissance de ses travaux pendant 20 minutes en présence du surveillant, puis a passé l'entretien technique (1 h), le questionnement à partir de sa production (30 min) et l'entretien final (30 min), conformément au planning (pièce 03), de ${hm(p.passages[0]?.debut ?? H(9))} à ${hm(p.passages.at(-1)?.fin ?? H(9))}. Le jury disposait des dossiers professionnels et des résultats des évaluations en cours de formation.</p>
  <h2>9. Délibération et clôture</h2><p>Le jury a délibéré le ${d(p.jFin)} à ${hm(p.deliberation.debut)} et a signé les grilles GJ1 et GJ2. Les sujets ont été restitués par les candidats et les dossiers restants détruits le ${d(p.destruction)}.</p>
  <h2>10. Incidents</h2><p>Aucun incident n'a été constaté au cours de la session.</p>
  <h2>11. Observations</h2><p>${p.inscrits > p.presents ? `${p.inscrits - p.presents} candidat(s) inscrit(s) n'ont pas composé (dossier incomplet).` : "Néant."}</p>
  ${fait(s, p.j3)}`)}`;
  return wrap(s, "RAPPORT CIRCONSTANCIÉ DE LA SESSION", body);
}
