/**
 * Titre professionnel GOTRM (TP-01329, RNCP40990) : les modèles d'organisation d'examen fournis
 * (public/edof-auto/gotrm, SPACE CONSEILS) sont remplis tels quels, sans être redessinés.
 * Chaque pointillé est recouvert puis écrit dans l'écriture unique du responsable de session.
 * Dates/horaires : jour 3 = dernier jour de formation EDOF, jours 1 et 2 = les deux jours ouvrés
 * précédents ; passages de 2 h 20 dans l'ordre de l'export (planSessionExamen).
 * Jury = deux premiers jurés saisis, surveillant = troisième juré. Le n° d'habilitation n'est pas inventé.
 */
import { PDFDocument, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import type { EdofCandidat, SessionExamen } from "./candidats";
import { ECRITURE_PV, ecriture, policeImprimee, type Ecriture } from "./manuscrit";
import { slug, type ChargeurModele, type ContexteRS7650, type FichierPack, type Jure } from "./rs7650Pdf";
import { cleCandidat, poserImage } from "./signatures";
import * as L from "./gotrmLayout";
import { listeCases, remplirDocx, regrouperEmargementsDocx, tableauLibelles, type BlocDocx, type CelluleDocx, type ImageDocx } from "./gotrmDocx";
import type { Champ } from "./gotrmLayout";
import { planningGotrmDocx, rapportGotrmDocx } from "./gotrmCorrige";
import { FICHIER_GRILLE_GOTRM, remplirGrilleGotrm } from "./gotrmGrille";
import { FICHIER_GRILLE1_GOTRM, remplirGrille1Gotrm } from "./gotrmGrille1";
import { ajoutOuvres, hm, jourOuvre, planSessionExamen, type PlanSession } from "@/lib/gotrm/sessionExamen";
import type { GotrmSession } from "@/lib/gotrm/gotrmTypes";

export type InfosGotrm = NonNullable<ContexteRS7650["gotrm"]>;

export const CODES_GOTRM = ["RNCP40990", "TP-01329"];
export const estGotrm = (code: string, intitule = "") =>
  CODES_GOTRM.includes(code.toUpperCase()) || /op[ée]rations de transport routier de marchandises/i.test(intitule);

export const chargeurGotrm: ChargeurModele = async (f) => {
  const r = await fetch(`/edof-auto/gotrm/${f}`);
  if (!r.ok) throw new Error(`Modèle introuvable : ${f}`);
  return r.arrayBuffer();
};

const dmy = (iso: string) => (iso ? `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}` : "");
const dm = (iso: string) => (iso ? `${iso.slice(8, 10)}/${iso.slice(5, 7)}` : "");
const nomJure = (j?: Jure) => (j?.nom ? `${j.civilite} ${j.nom}`.trim() : "");
const nomCand = (c: EdofCandidat) => `${c.civilite} ${c.prenom} ${c.nom}`.replace(/\s+/g, " ").trim();

/** Session au format du planning GOTRM : jour 3 = premier jour des oraux (saisi ou calculé), dernier jour = fin de formation. */
export function planGotrm(s: SessionExamen, ctx: ContexteRS7650): PlanSession {
  // Planning corrigé SPACE CONSEILS (10/12/2026) : écrits J1/J2 8h–13h, corrections J2 14h–18h et J2+1 8h–12h/13h–18h,
  // oraux à partir de J2+2, 4 candidats par jour (8h, 10h, 13h, 15h ; 1 h + 30 min + 30 min), dernier jour d'oraux = dernier jour de formation.
  // Le 1er jour des oraux saisi dans le formulaire (gotrm.dateOraux) épingle la fenêtre : les candidats se répartissent
  // sur les jours du 1er jour au dernier jour, et la fenêtre n'est jamais allongée vers l'arrière.
  const fin = jourOuvre(s.dateExamen, -1);
  const n = s.candidats.length;
  // total de candidats de la session (planning à 12) : les candidats saisis prennent les premiers créneaux de ce planning
  const N = Math.max(n, Math.floor(ctx.gotrm?.totalCandidats || 0));
  const saisi = ctx.gotrm?.dateOraux ? jourOuvre(ctx.gotrm.dateOraux) : "";
  const fenetre = saisi ? joursOuvresOraux(saisi, fin) : 0;
  const nJours = fenetre >= 1
    ? Math.max(fenetre, Math.ceil(N / MAX_PAR_JOUR_GOTRM))
    : Math.max(1, Math.ceil(N / PAR_JOUR_GOTRM));
  // 1er jour des écrits saisi (gotrm.dateEcrits) : J1 = ce jour, J2 = jour ouvré suivant ; il prime sur le recul depuis les oraux
  // une date d'écrits postérieure aux oraux (faute de saisie, ex. 30/11 au lieu de 28/10) est ignorée : les écrits précèdent toujours les oraux
  const ecritsSaisi = ctx.gotrm?.dateEcrits ? jourOuvre(ctx.gotrm.dateEcrits) : "";
  const ecrits = ecritsSaisi && (!saisi || ajoutOuvres(ecritsSaisi, 1) < saisi) ? ecritsSaisi : "";
  const j3 = saisi || (ecrits ? ajoutOuvres(ecrits, 3) : ajoutOuvres(fin, -(nJours - 1)));
  const j1 = ecrits || ajoutOuvres(j3, -3), j2 = ajoutOuvres(j1, 1);
  const gs: GotrmSession = {
    intitule: "", dateDebut: j1, dateFin: fin, lieu: ctx.epreuve?.adresse || ctx.centre.adresse,
    jury: ctx.jury.slice(0, 2).map((j) => ({ nom: nomJure(j), qualite: j.qualite })),
    surveillants: ctx.jury[2] ? [nomJure(ctx.jury[2])] : [],
    organisme: { nom: ctx.centre.nom, ville: ctx.centre.ville } as never,
    candidats: s.candidats.map((c, i) => ({ id: cleCandidat(c), civilite: c.civilite, nom: c.nom, prenom: c.prenom, dateNaissance: c.dateNaissance, identifiant: c.numeroDossier, dossierComplet: true, motifIncomplet: "", parcours: "Formation continue", ccpVises: [], ordrePassage: i + 1, msp1Date: "", msp1Horaire: "", msp2Date: "", msp2Horaire: "", ccpObtenus: [] })),
  };
  const b = planSessionExamen(gs);
  // répartition sur les jours de la fenêtre : 4 par jour au plus, sauf si la fenêtre est plus courte que le besoin
  // fenêtre saisie : chaque jour de la fenêtre reçoit des candidats (7 sur 3 jours → 3, 2, 2), sinon 4 par jour les plus tôt d'abord
  const repart = repartitionGotrm(N, nJours, fenetre >= 1 && N === n);
  const debutJour: number[] = [];
  let vus = 0;
  for (const c of repart) { debutJour.push(vus); vus += c; }
  const jourDe = (i: number) => Math.max(0, debutJour.filter((d0) => i >= d0).length - 1);
  const passages = b.passages.map((x, i) => {
    const j = jourDe(i), k = i - debutJour[j];
    return { ...x, debut: creneauGotrm(k), fin: creneauGotrm(k) + 120, date: ajoutOuvres(j3, j) };
  });
  const dernierJour = ajoutOuvres(j3, nJours - 1);
  // délibération juste après le dernier passage du dernier jour (après la pause déjeuner 12h–13h si ce passage finit à 12h00)
  const finsDernier = passages.filter((x) => x.date === dernierJour).map((x) => x.fin);
  const finDernier = finsDernier.length ? Math.max(...finsDernier) : 1020;
  const delibDebut = finDernier === 720 ? 780 : finDernier;
  return {
    ...b, accueil: 450, j1, j2, j3, jFin: dernierJour > fin ? dernierJour : fin, msp: { debut: 480, fin: 780 },
    correction: { date: j2, debut: 840, fin: 1080, duree: 240 },
    accueilJ3: { debut: 460, fin: 480 }, passages, deliberation: { debut: delibDebut, fin: delibDebut + 60 },
    ouvertureScellee: 480,
    // dates du rapport corrigé : convocations toujours plus d'un mois avant J1 (un mois et une semaine), pli reçu J1 − 9 j
    convocCandidats: avantUnMois(j1), convocJury: avantUnMois(j1),
    convocSurveillant: avantUnMois(j1), pliRecu: jourOuvre(moinsJours(j1, 9), -1),
  };
}
const moinsJours = (iso: string, n: number) => { const d = new Date(`${iso}T12:00:00`); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); };
/** Date de convocation : toujours plus d'un mois avant le 1er jour (un mois et une semaine, ramenée au jour ouvré précédent). */
const avantUnMois = (iso: string) => jourOuvre(moinsJours(iso, 37), -1);
export const PAR_JOUR_GOTRM = 4;
/** Au-delà de 6 candidats dans une même journée, on ajoute un jour d'oraux plutôt que de saturer la journée. */
export const MAX_PAR_JOUR_GOTRM = 6;
export const CRENEAUX_GOTRM = [480, 600, 780, 900];
/** Créneau du k-e passage d'une journée : 8h, 10h, 13h, 15h (reprise 20 min avant), puis 17h et 19h au-delà de 4 candidats. */
export const creneauGotrm = (k: number) => CRENEAUX_GOTRM[k] ?? 1020 + 120 * (k - 4);
/** Jours ouvrés du 1er (inclus) au dernier (inclus) ; 0 si le dernier précède le 1er. */
export function joursOuvresOraux(debut: string, fin: string): number {
  if (!debut || !fin) return 0;
  let k = 0, d = jourOuvre(debut);
  const f = jourOuvre(fin);
  while (d <= f && k < 40) { k++; d = ajoutOuvres(d, 1); }
  return k;
}
/** Répartition des candidats sur les jours d'oraux : 4 par jour au plus, les jours les plus tôt d'abord ;
 *  etaler (fenêtre saisie) : équilibrée sur tous les jours, les premiers jours prenant le reste ;
 *  si la fenêtre est plus courte que le besoin, on équilibre (13 candidats sur 3 jours → 5, 4, 4). */
export function repartitionGotrm(n: number, nJours: number, etaler = false): number[] {
  if (n <= 0 || nJours <= 0) return [];
  if (etaler) return [...Array(nJours)].map((_, k) => Math.floor(n / nJours) + (k < n % nJours ? 1 : 0));
  const parJour = Math.max(PAR_JOUR_GOTRM, Math.ceil(n / nJours));
  const socle = Math.floor(n / nJours);
  const r: number[] = [];
  let reste = n;
  for (let k = 0; k < nJours; k++) {
    const q = parJour > PAR_JOUR_GOTRM ? Math.min(parJour, reste - (nJours - 1 - k) * socle) : Math.min(parJour, reste);
    r.push(Math.max(0, q));
    reste -= q;
  }
  return r;
}
/** Corrections par les deux jurés : J2 14h–18h, puis le jour ouvré suivant 8h–12h et 13h–18h (13 h). */
export const correctionsGotrm = (p: PlanSession) => [
  { date: p.j2, debut: 840, fin: 1080 }, { date: ajoutOuvres(p.j2, 1), debut: 480, fin: 720 }, { date: ajoutOuvres(p.j2, 1), debut: 780, fin: 1080 },
];

class Remplisseur {
  constructor(private page: PDFPage, private e: Ecriture, private f?: PDFFont) {}
  /** Lettre par lettre : évite les ligatures « ti »/« fi » mal placées par pdf-lib avec Carlito. */
  private tracer(t: string, x: number, y: number, size: number) {
    if (!this.f) return 0;
    let cx = x;
    for (const ch of t) { if (ch !== " ") this.page.drawText(ch, { x: cx, y, size, font: this.f, color: rgb(0, 0, 0) }); cx += this.f.widthOfTextAtSize(ch, size); }
    return cx - x;
  }
  ecrire([x0, x1, b]: Champ, v: string, size = 10.5, place?: number) {
    // valeur absente : les pointillés sont effacés (champ vide plutôt que des points)
    this.page.drawRectangle({ x: x0 - 0.5, y: this.page.getHeight() - b - 2, width: x1 - x0 + 1, height: 13.5, color: rgb(1, 1, 1) });
    if (!v) return;
    this.droit(v, x0, b, size, place ?? x1 - x0 + 2);
  }
  /** Texte imprimé simple (Helvetica), réduit pour tenir dans la place disponible. */
  private droit(v: string, x: number, b: number, size: number, place: number) {
    if (!this.f) return;
    const t = Math.max(6, Math.min(size, size * place / Math.max(1, this.f.widthOfTextAtSize(v, size))));
    this.tracer(v, x, this.page.getHeight() - b + 1.5, t);
  }
  /** Réécrit une ligne imprimée trop serrée (libellés + valeurs manuscrites), à partir de x, sur la ligne de base b. */
  ligne(x: number, xFin: number, b: number, morceaux: [string, string][], taille: number) {
    if (!this.f || !morceaux.some(([, v]) => v)) return;
    const H = this.page.getHeight();
    this.page.drawRectangle({ x: x - 1, y: H - b - 3, width: xFin - x + 2, height: taille + 6, color: rgb(1, 1, 1) });
    let cx = x;
    for (const [lib, v] of morceaux) {
      if (lib) cx += this.tracer(lib, cx, H - b, taille) + 2;
      const val = v || "..........";
      if (v) cx += this.tracer(v, cx, H - b, taille) + 3;
      else cx += this.tracer(val, cx, H - b, taille) + 3;
    }
  }
  cocher([x, y, w]: [number, number, number]) { if (this.f) this.page.drawText("X", { x: x + w / 2 - 3.3, y: this.page.getHeight() - y - w / 2 - 3.5, size: 10, font: this.f, color: rgb(0, 0, 0) }); }
}

/** Position (page, haut du libellé) de « Le responsable du centre » dans chaque modèle PDF. */
const RESPONSABLE: Record<string, [number, number][]> = {
  "01_Convocation_candidat.pdf": [[0, 626]], "02_Convocation_jury.pdf": [[0, 476]], "03_Planning_session.pdf": [[0, 560]],
  "04_Surveillants_emargement.pdf": [[0, 471], [1, 291]], "06_Sujet_epreuve.pdf": [[0, 504]], "07_Rapport_circonstancie.pdf": [[1, 613]],
};

const LIBRES = new Map<Champ[][], number[][]>([
  [L.CONVOC_CANDIDAT, L.CONVOC_CANDIDAT_LIBRE], [L.CONVOC_JURY, L.CONVOC_JURY_LIBRE], [L.PLANNING, L.PLANNING_LIBRE],
  [L.SURVEILLANCE, L.SURVEILLANCE_LIBRE], [L.SUJETS, L.SUJETS_LIBRE], [L.RAPPORT, L.RAPPORT_LIBRE],
]);

async function remplirPdf(charger: ChargeurModele, fichier: string, ctx: ContexteRS7650, champs: Champ[][], valeurs: string[][], cases: number[][] = [], casesLayout: [number, number, number][][] = [], signer = true, opt: { stagiaire?: string; pagesStagiaire?: number[]; images?: [number, Uint8Array | undefined, number, number, number, number][]; word?: { cases?: number[]; images?: ImageDocx[]; blocs?: BlocDocx[]; supprimerLignes?: RegExp; remplacer?: [string, string][] } } = {}) {
  const libres = LIBRES.get(champs) || [];
  const pdf = await PDFDocument.load(await charger(fichier));
  const e = await ecriture(pdf, ECRITURE_PV);
  const es = opt.stagiaire ? await ecriture(pdf, opt.stagiaire) : e;
  const police = await policeImprimee(pdf);
  const pages = pdf.getPages();
  for (let p = 0; p < pages.length; p++) {
    const r = new Remplisseur(pages[p], opt.pagesStagiaire?.includes(p) ? es : e, police);
    const g = ctx.gotrm || {};
    r.ecrire(L.ENTETE.adresse, ctx.centre.adresse, 9, L.ENTETE_LIBRE.adresse);
    r.ligne(56.7, 172, 98.2, [["Tél. :", g.telephone || ""], ["- Courriel :", g.email || ""]], 9);
    r.ligne(234.3, 420, 812, [["- SIRET", ctx.siret || ""], ["- N° de déclaration d'activité", g.nda || ""]], 8);
    (valeurs[p] || []).forEach((v, i) => champs[p][i] && r.ecrire(champs[p][i], v, 10.5, libres[p]?.[i]));
    (cases[p] || []).forEach((i) => casesLayout[p]?.[i] && r.cocher(casesLayout[p][i]));
  }
  // Rapport : le modèle imprime « M. Thobois, » ; remplacé par le responsable saisi
  if (fichier === "07_Rapport_circonstancie.pdf" && ctx.gotrm?.responsable && pages[1]) {
    new Remplisseur(pages[1], e, police).ecrire([317, 520, 622.5], `${ctx.gotrm.responsable}, responsable du centre`, 10.5, 200);
  }
  // Signature + tampon du responsable sous chaque « Le responsable du centre » (et « M. Thobois » du rapport)
  void signer;
  const sg = ctx.signatures;
  for (const [pg, top] of RESPONSABLE[fichier] || []) {
    if (!pages[pg]) continue;
    // responsable du centre : tampon seul, sans signature du dirigeant (demande du 09/12/2026)
    if (sg?.tamponCentre) await poserImage(pdf, pages[pg], sg.tamponCentre, 312, top + 14, 110, 52);
  }
  for (const [pg, img, x, y, w, h] of opt.images || []) if (img && pages[pg]) await poserImage(pdf, pages[pg], img, x, y, w, h);
  return pdf.save();
}

async function fusionner(docs: Uint8Array[]) {
  const out = await PDFDocument.create();
  for (const d of docs) {
    const src = await PDFDocument.load(d);
    (await out.copyPages(src, src.getPageIndices())).forEach((p) => out.addPage(p));
  }
  return out.save();
}

const faitA = (ctx: ContexteRS7650, date: string, resp = ctx.gotrm?.responsable || "") => [`${ctx.centre.ville},`, dmy(date), resp];
const avecVille = (a = "", v = "") => (a && v && a.toLowerCase().includes(v.toLowerCase()) ? a : [a, v].filter(Boolean).join(", "));
/** Lieu de l'épreuve : l'adresse d'examen saisie telle quelle (jamais complétée par la ville du centre), sinon l'adresse du centre. */
export const lieuEpreuve = (ctx: ContexteRS7650) => ctx.epreuve?.adresse?.trim() || avecVille(ctx.centre.adresse, ctx.centre.ville);
/** Ville de l'épreuve : celle de l'adresse d'examen (code postal + ville), sinon celle du centre. */
export const villeEpreuve = (ctx: ContexteRS7650) => (ctx.epreuve?.adresse?.match(/\b\d{5}\s*[-–]?\s*([^,\d]+)/)?.[1] || ctx.centre.ville || "").replace(/^[\s\-–]+/, "").trim();
const lieuComplet = lieuEpreuve;

/** « Salle 2 » saisi → « 2 », pour ne pas écrire « salle Salle 2 » après le mot « salle » des modèles. */
export const nomSalle = (x?: string) => (x || "").trim().replace(/^salle\s+/i, "");

export function valeursConvocationCandidat(p: PlanSession, ctx: ContexteRS7650, c: EdofCandidat): string[][] {
  const pass = p.passages.find((x) => x.candidat.id === cleCandidat(c));
  return [
    [nomCand(c), c.adresse, [c.codePostal, c.ville].filter(Boolean).join(" "), c.email,
      `${lieuEpreuve(ctx)},`, `${nomSalle(ctx.epreuve?.lieu) || "d'examen"},`,
      dmy(p.j1), hm(p.accueil), dmy(p.j2), hm(p.accueil), dmy(pass?.date || p.j3), hm(pass ? pass.debut - 20 : p.accueil),
      dmy(p.remiseProduction), ctx.gotrm?.telephone || "", ...faitA(ctx, p.convocCandidats)],
    [`${nomCand(c)},`, `${dm(p.j1)},`, dm(p.j2), dmy(pass?.date || p.j3), villeEpreuve(ctx), dmy(p.convocCandidats)],
  ];
}

export async function genererSessionGotrm(dossier: string, s: SessionExamen, ctx: ContexteRS7650, charger: ChargeurModele = chargeurGotrm, progression?: () => void, format: "pdf" | "docx" = "pdf"): Promise<FichierPack[]> {
  const p = planGotrm(s, ctx);
  const fichiers: FichierPack[] = [];
  const word = format === "docx";
  const ext = (c: string) => (word ? c.replace(/\.pdf$/, ".docx") : c);
  const remplir: typeof remplirPdf = word
    ? async (ch, fichier, cx, _champs, valeurs, _c, _cl, _s, opt = {}) => (await verifierDocx(fichier, await remplirDocx(await ch(ext(fichier)), (fichier.startsWith("04_") ? valeurs.slice(0, 2) : valeurs).flat(), { adresse: cx.centre.adresse, telephone: cx.gotrm?.telephone, email: cx.gotrm?.email, siret: cx.siret, nda: cx.gotrm?.nda }, fichier.startsWith("04_") ? emargementWord(valeurs[2] || [], opt.word?.images?.filter((x) => !x.apres).map((x) => x.octets), /^(mme|madame|mlle)/i.test(cx.jury[2]?.civilite || "") ? "Surveillante" : "Surveillant") : undefined, {
      cases: opt.word?.cases,
      blocs: opt.word?.blocs, supprimerLignes: opt.word?.supprimerLignes,
      // nom du responsable imprimé dans le modèle du rapport remplacé par celui saisi (sinon sa fonction seule),
      // accords au singulier quand un seul candidat / un seul juré
      remplacer: [
        cx.gotrm?.responsable ? ["M. Thobois", cx.gotrm.responsable] : ["M. Thobois, responsable du centre", "Le responsable du centre"],
        ...(s.candidats.length === 1 ? [["1 candidats étaient inscrits", "1 candidat était inscrit"], ["1 étaient présents", "1 était présent"], ["1 candidats, liste jointe", "1 candidat, liste jointe"]] as [string, string][] : []),
        ...(!cx.gotrm?.habilitation ? [["N°  délivrée le", "Habilitation délivrée le"]] as [string, string][] : []),
        ...(cx.jury.slice(0, 2).filter((j) => j.nom).length === 1 ? [[", habilités pour ce titre", ", habilité(e) pour ce titre"]] as [string, string][] : []),
        // espaces avalées par la conversion PDF → Word du modèle des sujets
        ["mettre enœuvre", "mettre en œuvre"], ["l'activitéde", "l'activité de"],
        ...(opt.word?.remplacer || []),
      ],
      images: [
        { apres: "Le responsable du centre", octets: cx.signatures?.tamponCentre, largeur: 110, hauteur: 55 },
        { apres: "M. Thobois", octets: cx.signatures?.tamponCentre, largeur: 110, hauteur: 55 },
        ...(opt.word?.images || []).filter((x) => x.apres),
      ],
    }))).donnees
    : remplirPdf;
  // Word : pas de fusion, un fichier par page/personne
  const pousser = async (chemin: string, docs: Uint8Array[], noms?: string[]) => {
    if (!word) return void fichiers.push({ chemin, donnees: await fusionner(docs) });
    docs.forEach((d, i) => fichiers.push({ chemin: docs.length > 1 ? ext(chemin).replace(/\.docx$/, `_${slug(noms?.[i] || String(i + 1))}.docx`) : ext(chemin), donnees: d }));
  };
  const jury = ctx.jury.slice(0, 2).filter((j) => j.nom);
  const surv = ctx.jury[2];
  // 01 — convocation + récépissé de chaque candidat
  for (let i = 0; i < s.candidats.length; i++) {
    const c = s.candidats[i];
    const base = `${dossier}/${String(i + 1).padStart(2, "0")}_${slug(`${c.nom}_${c.prenom}`)}`;
    fichiers.push({ candidat: cleCandidat(c), chemin: ext(`${base}/01_Convocation_candidat.pdf`), donnees: await remplir(charger, "01_Convocation_candidat.pdf", ctx, L.CONVOC_CANDIDAT, valeursConvocationCandidat(p, ctx, c), [[0, 1, 2, 3], [2]], L.CONVOC_CANDIDAT_CASES, true, {
      word: { cases: [0, 1, 2, 3, 6], blocs: [
        // cases « À apporter » et « Mode de remise » : la grille issue de la conversion PDF est remplacée par une liste lisible
        { de: "À apporter", a: "Règles de l'épreuve", xml: listeCases([
          "Pièce d'identité en cours de validité", "Dossier Professionnel (DP) complété et signé",
          "Livret de suivi des évaluations en cours de formation (ECF)",
          `Production écrite réalisée en entreprise pour le questionnement, à remettre au plus tard le ${dmy(p.remiseProduction)}`,
        ].map((texte) => ({ texte, coche: true }))) },
        { de: "Mode de remise", inclus: true, a: "Signature du candidat", xml: tableauLibelles([
          ["Mode de remise", [{ texte: "En main propre", coche: false }, { texte: "Courrier recommandé", coche: false }, { texte: "Courriel", coche: true }]],
          ["Date de remise", dmy(p.convocCandidats)],
        ]) },
      ], images: [
        { apres: "Signature du candidat", octets: ctx.signatures?.candidats?.[cleCandidat(c)], largeur: 110, hauteur: 40 },
        { apres: "Pour SPACE CONSEILS", octets: ctx.signatures?.tamponCentre, largeur: 110, hauteur: 55 },
      ] },
      // récépissé rempli par le candidat : son écriture propre, sa signature ; cachet du centre dans « Pour … »
      stagiaire: cleCandidat(c), pagesStagiaire: [1],
      images: [[1, ctx.signatures?.candidats?.[cleCandidat(c)], 57, 292, 120, 45], [1, ctx.signatures?.tamponCentre, 317, 292, 120, 55]],
    }) });
    // grille 1 jury (GJ1) : écrite à la main comme la GJ2, toujours en PDF
    fichiers.push({ candidat: cleCandidat(c), chemin: `${base}/05_Grille_1_jury.pdf`, donnees: await remplirGrille1Gotrm(await charger(FICHIER_GRILLE1_GOTRM), {
      nom: c.nom, prenom: c.prenom, cle: cleCandidat(c), rang: i, identifiant: /^GOTRM-\d+$/.test(c.numeroDossier) ? "" : c.numeroDossier,
      reussi: ctx.gotrm?.grilles?.[cleCandidat(c)]?.reussi,
    }) });
    // grille d'entretien final (GJ2) : seul document écrit à la main, toujours en PDF
    fichiers.push({ candidat: cleCandidat(c), chemin: `${base}/08_Grille_entretien_final.pdf`, donnees: await remplirGrilleGotrm(await charger(FICHIER_GRILLE_GOTRM), {
      nom: c.nom, prenom: c.prenom, cle: cleCandidat(c), rang: i, identifiant: /^GOTRM-\d+$/.test(c.numeroDossier) ? "" : c.numeroDossier,
    }, ctx.gotrm?.grilles?.[cleCandidat(c)], ctx.signatures?.jurys?.slice(0, 2)) });
    progression?.();
  }
  const com = `${dossier}/_Session`;
  // 02 — une convocation + attestation d'indépendance par juré
  const convJury = [];
  for (const j of jury) {
    convJury.push(await remplir(charger, "02_Convocation_jury.pdf", ctx, L.CONVOC_JURY, [
      [`${j.civilite} ${j.nom}`.trim(), j.qualite || j.statut, j.email || "", lieuEpreuve(ctx),
        // corrections sur deux jours (planning corrigé) ; le jury arrive au 1er entretien, pas à la reprise des travaux
        `${dm(p.correction.date)} et ${dmy(ajoutOuvres(p.correction.date, 1))}`, `${hm(p.correction.debut)} à ${hm(p.correction.fin)}, puis ${hm(480)}`, hm(1080), p.jFin !== p.j3 ? `${dm(p.j3)} au ${dmy(p.jFin)}` : dmy(p.j3), hm(Math.min(...p.passages.map((x) => x.debut))),
        // fin de journée du jury : dernier passage de la fenêtre ou délibération
        hm(Math.max(p.deliberation.fin, ...p.passages.map((x) => x.fin))),
        String(p.presents), ctx.gotrm?.habilitation || "", dmy(ctx.gotrm?.dateHabilitation || ""), ...faitA(ctx, p.convocJury)],
      [`${j.civilite} ${j.nom},`.trim(), `${j.qualite || j.statut},`, dm(p.j1), `${dmy(p.jFin)},`, `${ctx.centre.ville},`, dmy(p.convocJury)],
    ], [[], [0, 1, 2]], L.CONVOC_JURY_CASES, true, {
      images: [[1, ctx.signatures?.jurys?.[ctx.jury.indexOf(j)], 317, 340, 110, 40]],
      word: { cases: [0, 1, 2], images: [{ apres: "Signature du juré", octets: ctx.signatures?.jurys?.[ctx.jury.indexOf(j)], largeur: 110, hauteur: 40 }] },
    }));
  }
  if (convJury.length) await pousser(`${com}/02_Convocation_jury.pdf`, convJury, jury.map((j) => j.nom));
  // 03 — planning (3 candidats par page, page reprise au-delà)
  // Word : modèle de planning corrigé fourni par le centre (10/12/2026), un seul fichier pour toute la session
  if (word) fichiers.push({ chemin: `${com}/03_Planning_session.docx`, donnees: await planningGotrmDocx(await charger("03_Planning_session.docx"), { p, s, ctx }, fichiers.find((f) => f.chemin.endsWith(".docx"))?.donnees as Uint8Array | undefined) });
  else {
  const plannings = [];
  for (let k = 0; k < Math.max(1, p.passages.length); k += 3) {
    const grp = p.passages.slice(k, k + 3);
    const cand = [0, 1, 2].flatMap((n) => grp[n] ? [hm(grp[n].debut), hm(grp[n].fin), `${grp[n].candidat.prenom} ${grp[n].candidat.nom}`] : ["", "", ""]);
    const dernier = k + 3 >= p.passages.length;
    plannings.push(await remplir(charger, "03_Planning_session.pdf", ctx, L.PLANNING, [[
      lieuComplet(ctx), nomJure(ctx.jury[0]), nomJure(ctx.jury[1]), nomJure(surv),
      dmy(p.j1), hm(p.msp.debut), hm(p.msp.fin), dmy(p.j2), hm(p.msp.debut), hm(p.msp.fin),
      dmy(p.correction.date), hm(p.correction.debut), hm(p.correction.fin), hm(p.correction.duree),
      dmy(grp[0]?.date || p.j3), hm(p.accueilJ3.debut), hm(p.accueilJ3.fin), ...cand,
      dernier ? hm(p.deliberation.debut) : "", dernier ? hm(p.deliberation.fin) : "", dernier ? hm(p.deliberation.fin - p.deliberation.debut) : "",
      ...faitA(ctx, p.convocCandidats)]], [], [], true, {
      // lignes de passage sans candidat (et délibération hors dernière page) retirées du tableau Word
      word: { supprimerLignes: /Candidat \d+ :\s*Reprise|^\s*(?:à)?\s*Délibération du jury\s*$/ },
    }));
  }
  await pousser(`${com}/03_Planning_session.pdf`, plannings);
  }
  // 04 — surveillant, liste, émargement (3 candidats par feuille)
  const emarg = [];
  // une feuille par jour d'oraux (3 candidats par feuille au plus), datée ; arrivée du candidat = début de sa reprise des travaux
  const feuilles: { date: string; grp: typeof p.passages }[] = [];
  for (const d of [...new Set(p.passages.map((x) => x.date))]) {
    const duJour = p.passages.filter((x) => x.date === d);
    for (let k = 0; k < duJour.length; k += 3) feuilles.push({ date: d, grp: duJour.slice(k, k + 3) });
  }
  if (!feuilles.length) feuilles.push({ date: p.j3, grp: [] });
  for (const { date: jourFeuille, grp } of feuilles) {
    const lignes = [0, 1, 2].flatMap((n) => grp[n] ? [`${grp[n].candidat.prenom} ${grp[n].candidat.nom}`, hm(grp[n].debut - 20)] : ["", ""]);
    emarg.push(await remplir(charger, "04_Surveillants_emargement.pdf", ctx, L.SURVEILLANCE, [
      [nomJure(surv), surv?.qualite || "Surveillant", surv?.email || "", lieuComplet(ctx).length > 22 ? `${villeEpreuve(ctx)}.` : lieuComplet(ctx),
        // écrits : surveillant à 7h30 avec les candidats ; oraux : 7h40
        dmy(p.j1), hm(p.accueil), hm(p.msp.fin), dmy(p.j2), hm(p.accueil), hm(p.msp.fin),
        // reprises des travaux sur toute la fenêtre d'oraux : 20 min avant le 1er passage jusqu'au début du dernier
        p.jFin !== p.j3 ? `${dm(p.j3)} au ${dmy(p.jFin)}` : dmy(p.j3), hm(p.accueilJ3.debut), hm(Math.max(...p.passages.map((x) => x.debut), 540)), ...faitA(ctx, p.convocSurveillant)],
      [nomJure(surv), surv?.qualite || "Surveillant", surv?.telephone || "", surv?.email || "", "MSP parties 1 et 2", "", "", "", "", "", "", "", "", "", "", ...faitA(ctx, p.convocSurveillant)],
      [...lignes, nomJure(ctx.jury[0]), hm(grp[0]?.debut ?? p.accueil), nomJure(ctx.jury[1]), hm(grp[0]?.debut ?? p.accueil), nomJure(surv), hm(p.accueilJ3.debut)],
    ], [[], [], grp.map((_, n) => n)], L.SURVEILLANCE_CASES, true, (() => {
      const sg = ctx.signatures;
      // lignes : 3 candidats, juré 1, juré 2, surveillant
      const parLigne = [0, 1, 2].map((n) => (grp[n] ? sg?.candidats?.[grp[n].candidat.id] : undefined)).concat([sg?.jurys?.[0], sg?.jurys?.[1], sg?.jurys?.[2]]);
      return {
        images: [
          ...parLigne.map((im, n) => [2, im, 406, 182 + 31 * n, 128, 28] as [number, Uint8Array | undefined, number, number, number, number]),
          [2, sg?.jurys?.[2], 69, 408, 110, 40], [2, sg?.jurys?.[0], 329, 408, 110, 40],
        ],
        word: { images: [
          ...parLigne.map((octets) => ({ apres: "", octets, largeur: 0, hauteur: 0 })),
          { apres: "Le surveillant", octets: sg?.jurys?.[2], largeur: 110, hauteur: 40 },
          { apres: "Le président du jury", octets: sg?.jurys?.[0], largeur: 110, hauteur: 40 },
        ], remplacer: [["FEUILLE D'ÉMARGEMENT - JOUR DE L'EXAMEN", `FEUILLE D'ÉMARGEMENT - ENTRETIENS DU ${dmy(jourFeuille)}`]] },
      };
    })()));
  }
  if (word) fichiers.push({ chemin: `${com}/04_Surveillants_emargement.docx`, donnees: await regrouperEmargementsDocx(emarg) });
  else await pousser(`${com}/04_Surveillants_emargement.pdf`, emarg);
  // 06 — fiche des sujets
  fichiers.push({ chemin: ext(`${com}/06_Sujet_epreuve.pdf`), donnees: await remplir(charger, "06_Sujet_epreuve.pdf", ctx, L.SUJETS, [[
    dm(p.j1), dmy(p.jFin), dmy(p.pliRecu), dmy(p.j1), dmy(p.j2), dmy(p.j1), dmy(p.j1), ...faitA(ctx, p.j1)]]) });
  // 07 — rapport circonstancié
  const juryTxt = jury.map((j) => `${j.civilite} ${j.nom}`.trim()).join(" et ");
  if (word) fichiers.push({ chemin: `${com}/07_Rapport_circonstancie.docx`, donnees: await rapportGotrmDocx(await charger("07_Rapport_circonstancie.docx"), { p, s, ctx }, fichiers.find((f) => f.chemin.endsWith(".docx"))?.donnees as Uint8Array | undefined) });
  else   fichiers.push({ chemin: ext(`${com}/07_Rapport_circonstancie.pdf`), donnees: await remplir(charger, "07_Rapport_circonstancie.pdf", ctx, L.RAPPORT, [
    [dmy(p.j1), dmy(p.jFin), villeEpreuve(ctx), String(p.inscrits), String(p.presents), dmy(p.pliRecu),
      dmy(p.j1), hm(p.ouvertureScellee), nomJure(surv), "une armoire fermée à clé du centre.", dmy(p.convocCandidats),
      "courriel avec récépissé,", dmy(p.convocJury), `${dmy(p.convocSurveillant)},`, "courriel", `${juryTxt},`, `${nomJure(surv)},`, ctx.epreuve?.lieu || "d'examen"],
    [`(${dmy(p.j1)}),`, `${hm(p.accueil)},`, hm(p.msp.debut), hm(p.msp.fin), `(${dmy(p.j2)}),`, hm(p.msp.debut), hm(p.msp.fin),
      dmy(p.correction.date), `${p.jFin !== p.j3 ? `${dm(p.j3)} au ${dmy(p.jFin)}` : dmy(p.j3)},`, "(30 min)", dmy(p.jFin), hm(p.deliberation.debut), dmy(p.destruction),
      "Aucun incident constaté.", "Néant.", `${ctx.centre.ville},`, dmy(p.jFin), "responsable du centre"],
  ], [], [], false) });
  return fichiers;
}

async function verifierDocx(fichier: string, r: Promise<{ donnees: Uint8Array; restants: number; utilises: number }> | { donnees: Uint8Array; restants: number; utilises: number }) {
  const x = await r;
  if (x.restants !== 0 && typeof console !== "undefined") console.warn(`GOTRM Word ${fichier} : ${x.utilises} pointillés, ${x.utilises + x.restants} valeurs`);
  return x;
}

/** Feuille d'émargement Word : le modèle n'a pas de tableau, il est ajouté (candidats, jurés, surveillant). */
function emargementWord(v: string[], sig: (Uint8Array | undefined)[] = [], surveillant = "Surveillant") {
  const qual = ["Candidat", "Candidat", "Candidat", "Jury", "Jury", surveillant];
  const lignes: CelluleDocx[][] = [];
  for (let i = 0; i < v.length; i += 2) if (v[i]) lignes.push([v[i], qual[i / 2] || "", i < 6 ? "X" : "", v[i + 1] || "", { image: sig[i / 2] }]);
  return { apres: "FEUILLE D'ÉMARGEMENT", entetes: ["Nom Prénom", "Qualité", "Identité vérifiée", "Arrivée", "Signature"], lignes };
}
