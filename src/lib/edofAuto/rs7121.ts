/**
 * RS7121 « Taille, entretien, rasage de barbe et de moustache » (certificateur TOUPIE MakeUp) :
 * les documents officiels (public/edof-auto/rs7121) sont remplis tels quels, sans être redessinés.
 *
 * - Sujet de l'épreuve écrite : rempli par chaque candidat dans SA propre écriture manuscrite
 *   (identité, cases cochées, matériel d'hygiène) ; réponses propres à chaque candidat
 *   (erreurs différentes, matériel cité et formulé à sa façon), toujours au-dessus du seuil.
 * - PV de session : rempli dans l'écriture unique des PV (jury / responsable de session),
 *   5 candidats par page, page dupliquée au-delà.
 *
 * Corrigé : grille de notation officielle du jury (RS7121_Grilles_jury.xlsx, onglet EVAL TEB (ECRIT)), dont les
 * lignes suivent l'ordre des photos (barbes, moustaches, favoris, visages) et donnent les dessins attendus par visage.
 * Le jury corrige à l'encre rouge sur la copie (✓, ✗, bonne case entourée, totaux) et remplit la grille Excel.
 */
import { PDFDocument, rgb, type PDFPage } from "pdf-lib";
import { frDate, type EdofCandidat, type SessionExamen } from "./candidats";
import { ECRITURE_PV, ecriture, encreDe, Plume, type Ecriture } from "./manuscrit";
import { CASES_BARBES, CASES_FAVORIS, CASES_GRILLE, CASES_MOUSTACHES, CASES_VISAGES } from "./rs7121Layout";
import { rng } from "./rs7650Reponses";
import { slug, type ChargeurModele, type ContexteRS7650, type FichierPack } from "./rs7650Pdf";
import { cleCandidat, poserImage, teinterSignature } from "./signatures";
import { remplirGrilleRS7121 } from "./rs7121Grille";

export const chargeurRS7121: ChargeurModele = async (f) => {
  const r = await fetch(`/edof-auto/rs7121/${f}`);
  if (!r.ok) throw new Error(`Modèle introuvable : ${f}`);
  return r.arrayBuffer();
};

// ─── Corrigé ──────────────────────────────────────────────────────────────────

export const BARBES = ["Mouche", "Barbiche", "Collier", "Longue", "Balbo", "Sculptée", "Naissante", "Bouc", "Carrée", "Ancre"];
export const MOUSTACHES = ["Dali", "Clark Gable", "Française", "Magnum", "Gauloise", "Anglaise", "Charlot", "Fer à cheval", "Fu Manchu", "Crocs", "Hippie", "Brosse"];
export const FAVORIS = ["Epais", "Biseauté", "Droits", "Allongés"];
export const FORMES = ["Carré", "Allongé", "Ovale", "Rond"];

/** Barbes n° 1 à 10 (index dans BARBES) : ordre des lignes de la grille officielle. */
export const CORRIGE_BARBES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
/** Moustaches n° 1 à 12 (index dans MOUSTACHES) : Dali, Clark Gable, Française, Charlot, Fu Manchu, Crocs,
 *  Gauloise, Anglaise, Fer à cheval, Hippie, Magnum, Brosse. */
export const CORRIGE_MOUSTACHES = [0, 1, 2, 6, 8, 9, 4, 5, 7, 10, 3, 11];
/** Favoris n° 1 à 4 (index dans FAVORIS). */
export const CORRIGE_FAVORIS = [0, 1, 2, 3];
/** Visages n° 1 à 4 (index dans FORMES) : allongé, rond, ovale, carré. */
export const CORRIGE_VISAGES = [1, 3, 2, 0];
/** Pour chaque visage, les 4 dessins attendus (0 = L1A … 15 = L4D), dans l'ordre des lignes de la grille :
 *  allongé L1A L2C L3B L4C ; rond L1C L2A L3D L4A ; ovale L1D L2D L3A L4B ; carré L1B L2B L3C L4D. */
export const CORRIGE_GRILLE = [[0, 6, 9, 14], [2, 4, 11, 12], [3, 7, 8, 13], [1, 5, 10, 15]];

/** Confusions plausibles (mauvaise réponse tirée parmi elles). */
const CONFUSIONS_BARBES: Record<number, number[]> = { 0: [1, 7], 1: [0, 7], 2: [5, 6], 3: [8], 4: [9, 7], 5: [6, 2, 8], 6: [5], 7: [1, 4], 8: [3, 5], 9: [4] };
const CONFUSIONS_MOUSTACHES: Record<number, number[]> = { 0: [9], 1: [5, 2], 2: [5, 0], 3: [11], 4: [7, 10], 5: [2, 1], 6: [11], 7: [8, 4], 8: [7], 9: [0, 2], 10: [4, 7], 11: [3, 6] };
const CONFUSIONS_FAVORIS: Record<number, number[]> = { 0: [2], 1: [2, 3], 2: [1, 0], 3: [0, 1] };
const CONFUSIONS_VISAGES: Record<number, number[]> = { 0: [3], 1: [2], 2: [1], 3: [0] };

/** Hygiène (Cr2.2) : les 5 éléments attendus par la grille, chacun sous plusieurs formulations de candidat. */
export const HYGIENE_ATTENDUE = ["Lingettes désinfectantes", "Boîte de mouchoirs jetables", "Peignoir", "Serviette chaude et froide", "Stérilisateur"];
const HYGIENE: string[][] = [
  ["Lingettes désinfectantes", "Lingettes désinfectantes pour le plan de travail", "Lingettes antibactériennes pour nettoyer le poste"],
  ["Boîte de mouchoirs jetables", "Mouchoirs jetables (usage unique)", "Mouchoirs en papier jetables"],
  ["Peignoir propre pour chaque client", "Un peignoir", "Peignoir de protection lavé après chaque client"],
  ["Serviette chaude et serviette froide", "Serviettes chaudes et froides propres", "Serviette chaude / serviette froide"],
  ["Stérilisateur pour les outils", "Stérilisateur (rasoir, ciseaux, peignes)", "Un stérilisateur pour le matériel"],
];
/** Réponses hors grille (0 point) qu'un candidat peut citer à la place d'un élément attendu. */
const HYGIENE_HORS_GRILLE = ["Gel hydroalcoolique", "Gants jetables", "Spray désinfectant pour la tondeuse", "Collecteur pour les lames usagées"];

/** Épreuve matérielle (onglet EVAL TEB (MATERIEL)) : 18 + 8 + 2 éléments présentés ou non. */
export const NB_MATERIEL = 28;
/** Épreuve pratique et orale : lignes notées a à e (coefficient), dans l'ordre de l'onglet EVAL TEB (PRATIQUE). */
export const LIGNES_PRATIQUE = [
  34, 35, 40, 41, 42, 43, 44, 48, 49, 67, 68, 70, 71, 72, 73, 74, 75, 76, 77, 78, 80, 82, 83, 84, 85, 86, 87,
  92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 109, 110, 111,
  125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 140, 141, 142, 143, 147, 148, 151, 152, 153, 156,
];

export interface ReponsesRS7121 {
  barbes: number[];
  moustaches: number[];
  favoris: number[];
  visages: number[];
  /** dessins cochés pour chaque visage */
  grille: number[][];
  /** lignes écrites, avec l'élément attendu qu'elles citent (-1 : hors grille) */
  hygiene: { texte: string; element: number }[];
  /** épreuve matérielle : élément présenté ou non */
  materiel: boolean[];
  /** épreuve pratique : niveau par ligne de LIGNES_PRATIQUE (0 = a … 4 = e), puis les 3 points de l'oral (1 ou 0,5) */
  pratique: number[];
  oral: number[];
  note: number;
  admis: boolean;
  /** style des marques de ce candidat */
  marque: "croix" | "coche";
}

export const NOTE_MAX_RS7121 = 10 + 12 + 4 + 4 + 16 + 5;
export const SEUIL_RS7121 = Math.ceil(NOTE_MAX_RS7121 * 0.7);

const pick = <T,>(r: () => number, arr: T[]): T => arr[Math.floor(r() * arr.length)];
const shuffle = <T,>(r: () => number, arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

/** Réponses du candidat : quelques erreurs qui lui sont propres, toujours au-dessus du seuil. */
export function reponsesRS7121(c: EdofCandidat): ReponsesRS7121 {
  const r = rng(`RS7121|${cleCandidat(c)}|${c.nom}|${c.prenom}`);
  const barbes = [...CORRIGE_BARBES], moustaches = [...CORRIGE_MOUSTACHES], favoris = [...CORRIGE_FAVORIS], visages = [...CORRIGE_VISAGES];
  const grille = CORRIGE_GRILLE.map((g) => [...g]);
  // Erreurs d'identification (1 à 5), réparties au hasard du candidat.
  const items: [number[], Record<number, number[]>, number][] = [
    ...barbes.map((_, i): [number[], Record<number, number[]>, number] => [barbes, CONFUSIONS_BARBES, i]),
    ...moustaches.map((_, i): [number[], Record<number, number[]>, number] => [moustaches, CONFUSIONS_MOUSTACHES, i]),
    ...favoris.map((_, i): [number[], Record<number, number[]>, number] => [favoris, CONFUSIONS_FAVORIS, i]),
    ...visages.map((_, i): [number[], Record<number, number[]>, number] => [visages, CONFUSIONS_VISAGES, i]),
  ];
  const nbErreurs = 2 + Math.floor(r() * 6); // 2 à 7
  for (const [tab, conf, i] of shuffle(r, items).slice(0, nbErreurs)) tab[i] = pick(r, conf[tab[i]]);
  // Grille : 0 à 4 dessins mal choisis (un bon dessin remplacé par un autre).
  const nbGrille = Math.floor(r() * 5);
  for (let k = 0; k < nbGrille; k++) {
    const v = Math.floor(r() * 4);
    const libres = Array.from({ length: 16 }, (_, i) => i).filter((i) => !grille[v].includes(i));
    grille[v][Math.floor(r() * 4)] = pick(r, libres);
  }
  // Hygiène : les 5 éléments attendus, dans l'ordre du candidat ; un sur trois en remplace un par une réponse hors grille.
  const hygiene = shuffle(r, HYGIENE.map((v, element) => ({ texte: pick(r, v), element })));
  if (r() < 0.5) hygiene[Math.floor(r() * 5)] = { texte: pick(r, HYGIENE_HORS_GRILLE), element: -1 };
  // Épreuves matérielle et pratique (notées par le jury) : 0 à 3 oublis, des gestes en b et c, rarement en d.
  const materiel = Array.from({ length: NB_MATERIEL }, () => true);
  for (let k = Math.floor(r() * 4); k > 0; k--) materiel[Math.floor(r() * NB_MATERIEL)] = false;
  const niveau = 0.5 + r() * 0.3; // part des gestes notés a, propre au candidat
  const pratique = LIGNES_PRATIQUE.map(() => { const x = r(); return x < niveau ? 0 : x < 0.9 ? 1 : x < 0.98 ? 2 : 3; });
  const oral = [r() < 0.2 ? 0.5 : 1, 1, r() < 0.4 ? 0.5 : 1];
  const justes = (rep: number[], corr: number[]) => rep.filter((x, i) => x === corr[i]).length;
  const note = justes(barbes, CORRIGE_BARBES) + justes(moustaches, CORRIGE_MOUSTACHES) + justes(favoris, CORRIGE_FAVORIS)
    + justes(visages, CORRIGE_VISAGES) + grille.reduce((n, g, v) => n + g.filter((x) => CORRIGE_GRILLE[v].includes(x)).length, 0) + hygiene.filter((h) => h.element >= 0).length;
  return { barbes, moustaches, favoris, visages, grille, hygiene, materiel, pratique, oral, note, admis: note >= SEUIL_RS7121, marque: r() < 0.5 ? "croix" : "coche" };
}

// ─── Sujet de l'épreuve écrite ────────────────────────────────────────────────

/** « 09:05 » → « 9 h 05 », comme écrit à la main. */
const heure = (hhmm: string) => { const m = hhmm.match(/^(\d{1,2}):(\d{2})/); return m ? `${+m[1]} h ${m[2]}` : hhmm; };

/** « Prénom Nom » → [NOM, Prénom]. */
const decouperNom = (s: string): [string, string] => {
  const [prenom, ...reste] = s.trim().split(/\s+/);
  return reste.length ? [reste.join(" ").toUpperCase(), prenom] : [s.toUpperCase(), ""];
};

const COLS_P2 = { nom: 166.1, prenom: 270.5, tel: 370.2, email: 476.4, signature: 627.6, fin: 765.7 };
const LIGNES_P2 = { candidat: 173.8, jury: 209, responsable: 244.3, delivrance: 279.6 };
/** Lignes pointillées de la page 14 : bas de la première ligne de chaque élément (4 lignes de 14 pt). */
const HYGIENE_Y = [164.0, 242.3, 319.9, 397.5, 475.1];

/** `rature` : ce candidat barre un mot mal parti sur l'une de ses réponses (un seul candidat par session). */
export async function remplirSujetRS7121(charger: ChargeurModele, ctx: ContexteRS7650, c: EdofCandidat, rep: ReponsesRS7121, rature = false) {
  const pdf = await PDFDocument.load(await charger("sujet-candidat.pdf"));
  const pages = pdf.getPages();
  const moi = await ecriture(pdf, cleCandidat(c));
  const jury = await ecriture(pdf, ECRITURE_PV);
  const plume = (i: number, e: Ecriture = moi) => new Plume(pages[i], e);

  // Page 2 : tableau des signataires et horaires.
  const p = plume(1), pj = plume(1, jury);
  const cellule = (w: Plume, t: string, x0: number, x1: number, cy: number, size = 10.5) => w.texte(t, x0 + 4, cy + 4, size, x1 - x0 - 8);
  cellule(p, c.nom, COLS_P2.nom, COLS_P2.prenom, LIGNES_P2.candidat);
  cellule(p, c.prenom, COLS_P2.prenom, COLS_P2.tel, LIGNES_P2.candidat);
  cellule(p, c.telephone, COLS_P2.tel, COLS_P2.email, LIGNES_P2.candidat, 10);
  cellule(p, c.email, COLS_P2.email, COLS_P2.signature, LIGNES_P2.candidat, 9.5);
  await poserImage(pdf, pages[1], teinterSignature(ctx.signatures?.candidats?.[cleCandidat(c)], moi.encre), COLS_P2.signature + 4, LIGNES_P2.candidat - 15, COLS_P2.fin - COLS_P2.signature - 8, 30);
  // Jury de délivrance : 4e membre s'il est saisi, sinon le responsable de session (président du jury).
  const delivrance = ctx.jury[3]?.nom ? 3 : 2;
  for (const [k, y] of [[0, LIGNES_P2.jury], [2, LIGNES_P2.responsable], [delivrance, LIGNES_P2.delivrance]] as const) {
    const j = ctx.jury[k];
    if (!j?.nom) continue;
    const [nom, prenom] = decouperNom(j.nom);
    cellule(pj, nom, COLS_P2.nom, COLS_P2.prenom, y);
    cellule(pj, prenom, COLS_P2.prenom, COLS_P2.tel, y);
    if (j.telephone) cellule(pj, j.telephone, COLS_P2.tel, COLS_P2.email, y, 10);
    if (j.email) cellule(pj, j.email, COLS_P2.email, COLS_P2.signature, y, 9.5);
    await poserImage(pdf, pages[1], teinterSignature(ctx.signatures?.jurys?.[k], jury.encre), COLS_P2.signature + 4, y - 15, COLS_P2.fin - COLS_P2.signature - 8, 30);
  }
  p.texte(frDate(c.dateFin), 200, 401, 11);
  p.texte(heure(ctx.epreuve?.debut || "14:00"), 402, 401, 11);
  p.texte(heure(ctx.epreuve?.fin || "17:46"), 597, 401, 11);

  // Cases cochées par le candidat : la case de l'option choisie pour chaque dessin.
  const cocher = (i: number, cases: number[][][], choix: number[]) =>
    choix.forEach((o, n) => { const [x, y] = cases[n][o]; plume(i).coche(x, y, 3.4, rep.marque); });
  cocher(4, CASES_BARBES, rep.barbes);
  cocher(6, CASES_MOUSTACHES, rep.moustaches);
  cocher(7, CASES_FAVORIS, rep.favoris);
  cocher(8, CASES_VISAGES, rep.visages);
  rep.grille.forEach((dessins, v) => dessins.forEach((d) => { const [x, y] = CASES_GRILLE[v][d]; plume(9 + v).coche(x, y, 3.4, rep.marque); }));

  // Page 14 : hygiène, un élément par numéro (deux lignes au plus), écrit SUR la ligne pointillée.
  // Le candidat désigné barre un mot mal parti sur l'une de ses réponses.
  const p13 = plume(13);
  const ligneRaturee = rature ? Math.floor(rng(`rature-hygiene|${cleCandidat(c)}`)() * rep.hygiene.length) : -1;
  rep.hygiene.forEach((h, k) =>
    p13.lignes(h.texte, 560, 11).slice(0, 2).forEach((l, n) => p13.texte(l, 84 + n * 6, HYGIENE_Y[k] + n * 14 - 3.4, 11, undefined, k === ligneRaturee && n === 0)));

  corrigerEnRouge(pages, { ...jury, encre: ROUGE }, rep);
  return pdf.save();
}

/** Encre du correcteur. */
const ROUGE = rgb(0.8, 0.05, 0.07);

/** Points de chaque partie de l'écrit, dans l'ordre de la grille officielle. */
export function pointsEcrit(rep: ReponsesRS7121) {
  const justes = (r: number[], corr: number[]) => r.filter((x, i) => x === corr[i]).length;
  return {
    barbes: justes(rep.barbes, CORRIGE_BARBES),
    moustaches: justes(rep.moustaches, CORRIGE_MOUSTACHES),
    favoris: justes(rep.favoris, CORRIGE_FAVORIS),
    visages: justes(rep.visages, CORRIGE_VISAGES),
    grille: rep.grille.map((g, v) => g.filter((d) => CORRIGE_GRILLE[v].includes(d)).length),
    hygiene: rep.hygiene.filter((h) => h.element >= 0).length,
  };
}

/**
 * Correction du jury au stylo rouge : ✓ à côté d'une bonne réponse, ✗ à côté d'une mauvaise et la bonne case
 * entourée, total de chaque partie en haut de page, note de l'écrit en page 2.
 */
function corrigerEnRouge(pages: PDFPage[], rouge: Ecriture, rep: ReponsesRS7121) {
  const pts = pointsEcrit(rep);
  const stylo = (i: number) => new Plume(pages[i], rouge);
  const identification = (i: number, cases: number[][][], choix: number[], corr: number[]) => {
    const w = stylo(i);
    choix.forEach((o, n) => {
      const [x, y] = cases[n][o];
      if (o === corr[n]) w.coche(x + 11, y, 3.6, "coche");
      else { w.coche(x + 11, y, 3.2, "croix"); const [cx, cy] = cases[n][corr[n]]; w.cercle(cx, cy, 7.5, 7); }
    });
  };
  const total = (i: number, t: string) => stylo(i).texte(t, 640, 70, 14);
  identification(4, CASES_BARBES, rep.barbes, CORRIGE_BARBES);
  total(4, `Barbes : ${pts.barbes}/10`);
  identification(6, CASES_MOUSTACHES, rep.moustaches, CORRIGE_MOUSTACHES);
  total(6, `Moustaches : ${pts.moustaches}/12`);
  identification(7, CASES_FAVORIS, rep.favoris, CORRIGE_FAVORIS);
  total(7, `Favoris : ${pts.favoris}/4`);
  identification(8, CASES_VISAGES, rep.visages, CORRIGE_VISAGES);
  total(8, `Formes : ${pts.visages}/4`);
  rep.grille.forEach((dessins, v) => {
    const w = stylo(9 + v);
    for (let d = 0; d < 16; d++) {
      const [x, y] = CASES_GRILLE[v][d];
      const attendu = CORRIGE_GRILLE[v].includes(d), coche = dessins.includes(d);
      if (coche && attendu) w.coche(x + 11, y, 3.6, "coche");
      else if (coche) w.coche(x + 11, y, 3.2, "croix");
      else if (attendu) w.cercle(x, y, 7.5, 7);
    }
    stylo(9 + v).texte(`${pts.grille[v]}/4`, 360, 385, 16); // sous la photo du visage (la grille occupe la droite)
  });
  const w13 = stylo(13);
  rep.hygiene.forEach((h, k) => {
    if (h.element >= 0) w13.coche(735, HYGIENE_Y[k] - 6, 4, "coche");
    else { w13.coche(735, HYGIENE_Y[k] - 6, 3.6, "croix"); w13.texte("hors grille", 748, HYGIENE_Y[k] - 3, 10); }
  });
  total(13, `Hygiène : ${pts.hygiene}/5`);
  stylo(1).texte(`Note de l'écrit : ${rep.note}/${NOTE_MAX_RS7121} – ${rep.admis ? "acquis" : "non acquis"}`, 470, 450, 14);
}

// ─── PV de session ────────────────────────────────────────────────────────────

/** Colonnes du tableau des candidats (bords gauche/droit) et centres des 5 lignes. */
const PV_COLS: [number, number][] = [[34, 234], [240, 327], [333, 443], [449, 568], [574, 688], [694, 807]];
const PV_LIGNES = [235.5, 258.5, 281.5, 304.5, 327.5];
const PV_SIGNATAIRES: [number, number][] = [[100, 287], [360, 547], [620, 807]];

export async function remplirPVRS7121(charger: ChargeurModele, ctx: ContexteRS7650, session: SessionExamen) {
  const modele = await PDFDocument.load(await charger("pv.pdf"));
  const form = modele.getForm();
  for (const f of form.getFields()) form.removeField(f);
  const pdf = await PDFDocument.create();
  const jury = await ecriture(pdf, ECRITURE_PV);
  const n = session.candidats.length;
  const nbPages = Math.max(1, Math.ceil(n / PV_LIGNES.length));
  for (let pi = 0; pi < nbPages; pi++) {
    const [page] = await pdf.copyPages(modele, [0]);
    pdf.addPage(page);
    const w = new Plume(page, jury);
    w.texte(ctx.centre.nom, 40, 118, 10, 288);
    w.texte(ctx.epreuve?.lieu || ctx.centre.ville || ctx.centre.adresse, 344, 118, 10, 220);
    if (ctx.epreuve?.reference) w.texte(ctx.epreuve.reference, 579, 118, 10, 224);
    w.texte(frDate(session.dateExamen), 40, 151, 10.5);
    w.texte(String(n), 344, 151, 10.5);
    w.texte(String(n), 579, 151, 10.5);
    for (const [k, c] of session.candidats.slice(pi * PV_LIGNES.length, (pi + 1) * PV_LIGNES.length).entries()) {
      const y = PV_LIGNES[k];
      w.texte(`${c.nom} ${c.prenom}`, PV_COLS[0][0] + 4, y + 4, 10, PV_COLS[0][1] - PV_COLS[0][0] - 8);
      [c.civilite === "Mme" ? "Présente" : "Présent", "passée", "passée", "passée"].forEach((t, i) => w.texteCentre(t, (PV_COLS[i + 1][0] + PV_COLS[i + 1][1]) / 2, y, 10, PV_COLS[i + 1][1] - PV_COLS[i + 1][0] - 6));
      await poserImage(pdf, page, teinterSignature(ctx.signatures?.candidats?.[cleCandidat(c)], encreDe(cleCandidat(c))), PV_COLS[5][0] + 2, y - 10.5, PV_COLS[5][1] - PV_COLS[5][0] - 4, 21, k);
    }
    w.texte("Néant", 42, 404, 11);
    for (let k = 0; k < 3; k++) {
      const j = ctx.jury[k];
      const [x0, x1] = PV_SIGNATAIRES[k];
      if (j?.nom) w.texte(j.nom, x0 + 2, 507, 10, x1 - x0 - 4);
      await poserImage(pdf, page, teinterSignature(ctx.signatures?.jurys?.[k], jury.encre), x0, 514, x1 - x0, 32);
    }
  }
  return pdf.save();
}

// ─── Pack d'une session ───────────────────────────────────────────────────────

export async function genererSessionRS7121(
  dossier: string, s: SessionExamen, ctx: ContexteRS7650, charger: ChargeurModele = chargeurRS7121, progression?: () => void,
): Promise<FichierPack[]> {
  const fichiers: FichierPack[] = [];
  // Un seul candidat de la session fait une faute qu'il barre (tiré de la session : même choix à chaque export).
  const raturant = s.candidats.length > 1 ? Math.floor(rng(`rature-session|${s.cle}`)() * s.candidats.length) : -1;
  for (let i = 0; i < s.candidats.length; i++) {
    const c = s.candidats[i];
    const base = `${dossier}/${String(i + 1).padStart(2, "0")}_${slug(`${c.nom}_${c.prenom}`)}`;
    fichiers.push({ candidat: cleCandidat(c), chemin: `${base}/1_Epreuve_ecrite_RS7121.pdf`, donnees: await remplirSujetRS7121(charger, ctx, c, reponsesRS7121(c), i === raturant) });
    fichiers.push({ candidat: cleCandidat(c), chemin: `${base}/2_Grille_jury_RS7121.xlsx`, donnees: await remplirGrilleRS7121(charger, ctx, c, reponsesRS7121(c)) });
    progression?.();
  }
  fichiers.push({ chemin: `${dossier}/PV_session_${s.dateExamen}.pdf`, donnees: await remplirPVRS7121(charger, ctx, s) });
  return fichiers;
}
