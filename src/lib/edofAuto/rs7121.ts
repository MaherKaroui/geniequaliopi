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
 * Corrigé établi sur les photos et dessins du sujet (pas de corrigé fourni par le certificateur).
 */
import { PDFDocument } from "pdf-lib";
import { frDate, type EdofCandidat, type SessionExamen } from "./candidats";
import { ECRITURE_PV, ecriture, Plume, type Ecriture } from "./manuscrit";
import { CASES_BARBES, CASES_FAVORIS, CASES_GRILLE, CASES_MOUSTACHES, CASES_VISAGES } from "./rs7121Layout";
import { rng } from "./rs7650Reponses";
import { slug, type ChargeurModele, type ContexteRS7650, type FichierPack } from "./rs7650Pdf";
import { cleCandidat, poserImage } from "./signatures";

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

/** Barbes n° 1 à 10 (index dans BARBES). */
export const CORRIGE_BARBES = [0, 1, 2, 3, 8, 5, 6, 7, 5, 4];
/** Moustaches n° 1 à 12 (index dans MOUSTACHES). */
export const CORRIGE_MOUSTACHES = [9, 1, 2, 6, 8, 0, 4, 5, 7, 10, 11, 3];
/** Favoris n° 1 à 4 (index dans FAVORIS). */
export const CORRIGE_FAVORIS = [3, 2, 0, 1];
/** Visages n° 1 à 4 (index dans FORMES). */
export const CORRIGE_VISAGES = [0, 3, 1, 2];
/** Pour chaque visage, les 4 dessins (0 = L1A … 15 = L4D) qui conviennent à sa forme :
 *  carré → barbes pleines qui arrondissent la mâchoire ; rond → barbiches et boucs qui allongent ;
 *  allongé → moustaches larges et favoris qui élargissent ; ovale → formes légères, tout lui va. */
export const CORRIGE_GRILLE = [[3, 7, 8, 9], [2, 5, 11, 15], [0, 6, 10, 14], [1, 4, 12, 13]];

/** Confusions plausibles (mauvaise réponse tirée parmi elles). */
const CONFUSIONS_BARBES: Record<number, number[]> = { 0: [1, 7], 1: [0, 7], 2: [5, 6], 3: [8], 4: [9, 7], 5: [6, 2, 8], 6: [5], 7: [1, 4], 8: [3, 5], 9: [4] };
const CONFUSIONS_MOUSTACHES: Record<number, number[]> = { 0: [9], 1: [5, 2], 2: [5, 0], 3: [11], 4: [7, 10], 5: [2, 1], 6: [11], 7: [8, 4], 8: [7], 9: [0, 2], 10: [4, 7], 11: [3, 6] };
const CONFUSIONS_FAVORIS: Record<number, number[]> = { 0: [2], 1: [2, 3], 2: [1, 0], 3: [0, 1] };
const CONFUSIONS_VISAGES: Record<number, number[]> = { 0: [3], 1: [2], 2: [1], 3: [0] };

/** Matériel d'hygiène : chaque élément a plusieurs formulations, comme sous la plume de candidats différents. */
const HYGIENE: string[][] = [
  ["Stérilisateur ou bac de désinfection pour les outils (ciseaux, peignes)", "Bac à désinfection type Barbicide pour peignes et ciseaux", "Désinfectant pour les outils entre chaque client"],
  ["Rasoir à lame jetable : une lame neuve pour chaque client", "Lames de rasoir neuves changées à chaque client", "Shavette avec lames à usage unique"],
  ["Serviettes propres pour chaque client, lavées à 60 °C", "Serviettes chaudes et propres, une par client", "Linge propre (serviettes) changé à chaque client"],
  ["Gants jetables et gel hydroalcoolique", "Gel hydroalcoolique pour les mains + gants", "Se laver les mains, gants à usage unique"],
  ["Spray désinfectant pour la tondeuse et les sabots", "Spray nettoyant désinfectant pour les tondeuses", "Huile et spray désinfectant pour tondeuse"],
  ["Blaireau et bol nettoyés et désinfectés après usage", "Blaireau propre, rincé et séché entre chaque client", "Bol de rasage et blaireau désinfectés"],
  ["Collerette ou papier de cou jetable", "Bande de cou à usage unique", "Papier de cou jetable pour protéger le client"],
  ["Collecteur pour les lames usagées", "Boîte à aiguilles / collecteur pour jeter les lames", "Récipient de sécurité pour lames usagées"],
  ["Pierre d'alun ou crayon hémostatique en cas de coupure", "Pierre d'alun pour les petites coupures", "Crayon hémostatique (petites coupures)"],
  ["Lotion antiseptique après rasage", "Lotion après-rasage antiseptique", "Antiseptique pour la peau après le rasage"],
  ["Brosse et peignes nettoyés et désinfectés", "Peignes désinfectés entre chaque client", "Brosse à barbe propre et désinfectée"],
  ["Poubelle à pédale avec couvercle", "Poubelle fermée à pédale", "Poubelle à pédale pour les déchets"],
];

export interface ReponsesRS7121 {
  barbes: number[];
  moustaches: number[];
  favoris: number[];
  visages: number[];
  /** dessins cochés pour chaque visage */
  grille: number[][];
  hygiene: string[];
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
  const nbErreurs = 1 + Math.floor(r() * 5);
  for (const [tab, conf, i] of shuffle(r, items).slice(0, nbErreurs)) tab[i] = pick(r, conf[tab[i]]);
  // Grille : 0 à 3 dessins mal choisis (un bon dessin remplacé par un autre).
  const nbGrille = Math.floor(r() * 4);
  for (let k = 0; k < nbGrille; k++) {
    const v = Math.floor(r() * 4);
    const libres = Array.from({ length: 16 }, (_, i) => i).filter((i) => !grille[v].includes(i));
    grille[v][Math.floor(r() * 4)] = pick(r, libres);
  }
  // Matériel d'hygiène : 5 éléments différents, formulés à la façon du candidat.
  const hygiene = shuffle(r, HYGIENE).slice(0, 5).map((v) => pick(r, v));
  const justes = (rep: number[], corr: number[]) => rep.filter((x, i) => x === corr[i]).length;
  const note = justes(barbes, CORRIGE_BARBES) + justes(moustaches, CORRIGE_MOUSTACHES) + justes(favoris, CORRIGE_FAVORIS)
    + justes(visages, CORRIGE_VISAGES) + grille.reduce((n, g, v) => n + g.filter((x) => CORRIGE_GRILLE[v].includes(x)).length, 0) + hygiene.length;
  return { barbes, moustaches, favoris, visages, grille, hygiene, note, admis: note >= SEUIL_RS7121, marque: r() < 0.5 ? "croix" : "coche" };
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
  await poserImage(pdf, pages[1], ctx.signatures?.candidats?.[cleCandidat(c)], COLS_P2.signature + 4, LIGNES_P2.candidat - 15, COLS_P2.fin - COLS_P2.signature - 8, 30);
  // Jury de délivrance : 4e membre s'il est saisi, sinon le responsable de session (président du jury).
  const delivrance = ctx.jury[3]?.nom ? 3 : 2;
  for (const [k, y] of [[0, LIGNES_P2.jury], [2, LIGNES_P2.responsable], [delivrance, LIGNES_P2.delivrance]] as const) {
    const j = ctx.jury[k];
    if (!j?.nom) continue;
    const [nom, prenom] = decouperNom(j.nom);
    cellule(pj, nom, COLS_P2.nom, COLS_P2.prenom, y);
    cellule(pj, prenom, COLS_P2.prenom, COLS_P2.tel, y);
    await poserImage(pdf, pages[1], ctx.signatures?.jurys?.[k], COLS_P2.signature + 4, y - 15, COLS_P2.fin - COLS_P2.signature - 8, 30);
  }
  p.texte(frDate(c.dateFin), 200, 401, 11);
  p.texte(heure(ctx.epreuve?.debut || "14:00"), 402, 401, 11);
  p.texte(heure(ctx.epreuve?.fin || "17:46"), 597, 401, 11);

  // Cases cochées : la case de l'option choisie pour chaque dessin.
  const cocher = (i: number, cases: number[][][], choix: number[]) =>
    choix.forEach((o, n) => { const [x, y] = cases[n][o]; plume(i).coche(x, y, 3.4, rep.marque); });
  cocher(4, CASES_BARBES, rep.barbes);
  cocher(6, CASES_MOUSTACHES, rep.moustaches);
  cocher(7, CASES_FAVORIS, rep.favoris);
  cocher(8, CASES_VISAGES, rep.visages);
  rep.grille.forEach((dessins, v) => dessins.forEach((d) => { const [x, y] = CASES_GRILLE[v][d]; plume(9 + v).coche(x, y, 3.4, rep.marque); }));

  // Page 14 : matériel d'hygiène, un élément par numéro (deux lignes au plus).
  // Écrit SUR la ligne pointillée (les points sont à ~3 pt au-dessus du bas de leur ligne de texte).
  // Le candidat désigné barre un mot mal parti sur l'une de ses réponses.
  const p13 = plume(13);
  const ligneRaturee = rature ? Math.floor(rng(`rature-hygiene|${cleCandidat(c)}`)() * rep.hygiene.length) : -1;
  rep.hygiene.forEach((t, k) =>
    p13.lignes(t, 560, 11).slice(0, 2).forEach((l, n) => p13.texte(l, 84 + n * 6, HYGIENE_Y[k] + n * 14 - 3.4, 11, undefined, k === ligneRaturee && n === 0)));
  return pdf.save();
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
      await poserImage(pdf, page, ctx.signatures?.candidats?.[cleCandidat(c)], PV_COLS[5][0] + 2, y - 10.5, PV_COLS[5][1] - PV_COLS[5][0] - 4, 21, k);
    }
    w.texte("Néant", 42, 404, 11);
    for (let k = 0; k < 3; k++) {
      const j = ctx.jury[k];
      const [x0, x1] = PV_SIGNATAIRES[k];
      if (j?.nom) w.texte(j.nom, x0 + 2, 507, 10, x1 - x0 - 4);
      await poserImage(pdf, page, ctx.signatures?.jurys?.[k], x0, 514, x1 - x0, 32);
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
    progression?.();
  }
  fichiers.push({ chemin: `${dossier}/PV_session_${s.dateExamen}.pdf`, donnees: await remplirPVRS7121(charger, ctx, s) });
  return fichiers;
}
