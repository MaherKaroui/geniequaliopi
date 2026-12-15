/**
 * Écriture manuscrite des documents EDOF : polices d'écriture à la main (Google Fonts, licences
 * OFL / Apache, public/edof-auto/polices) posées comme au stylo — mots légèrement décalés et
 * inclinés ; stagiaires toujours au stylo bille bleu, jury en bleu nuit.
 *
 * - les PV et tout ce que remplit le jury / le responsable de session : UNE seule écriture ;
 * - les rendus de chaque stagiaire : une écriture différente par stagiaire (tirée de sa clé),
 *   jamais celle des PV ; la même clé donne toujours la même écriture et la même encre.
 */
import fontkit from "@pdf-lib/fontkit";
import { PDFDocument, PDFFont, PDFPage, StandardFonts, degrees, rgb, type RGB } from "pdf-lib";
import { rng } from "./rs7650Reponses";

/** Écriture des PV et du jury. */
export const POLICE_PV = "nothingyoucoulddo.ttf";
/** Écritures des stagiaires (une par stagiaire). */
export const POLICES_STAGIAIRES = [
  "annieuseyourtelescope.ttf", "calligraffitti.ttf", "coveredbyyourgrace.ttf", "indieflower.ttf",
  "justmeagaindownhere.ttf", "labelleaurore.ttf", "lovedbytheking.ttf", "overtherainbow.ttf",
  "reeniebeanie.ttf", "shadowsintolight.ttf", "sueellenfrancisco.ttf", "waitingforthesunrise.ttf", "zeyada.ttf",
];
/** Encre d'un scripteur : bleu nuit pour le jury, stylo bille bleu propre à chaque stagiaire (signatures comprises). */
export const encreDe = (cle: string): RGB =>
  cle === ECRITURE_PV ? ENCRE_JURY : ENCRES_STAGIAIRES[Math.floor(rng(`encre|${cle}`)() * ENCRES_STAGIAIRES.length)];

/** Clé réservée à l'écriture des PV / du jury. */
export const ECRITURE_PV = "__PV__";

/** Encres des stagiaires : toujours un stylo bille bleu, en nuances proches d'un stylo à l'autre. */
const ENCRES_STAGIAIRES: RGB[] = [rgb(0.08, 0.2, 0.62), rgb(0.1, 0.24, 0.72), rgb(0.06, 0.17, 0.56), rgb(0.12, 0.2, 0.66)];
/** Encre du jury et des PV : bleu nuit. */
const ENCRE_JURY = rgb(0.07, 0.2, 0.68);

export type ChargeurPolice = (fichier: string) => Promise<ArrayBuffer | Uint8Array>;
let chargeur: ChargeurPolice = async (f) => {
  const r = await fetch(`/edof-auto/polices/${f}`);
  if (!r.ok) throw new Error(`Police introuvable : ${f}`);
  return r.arrayBuffer();
};
/** Tests (Node) : lecture des polices sur disque. */
export const definirChargeurPolices = (c: ChargeurPolice) => { chargeur = c; octetsCache.clear(); };

const octetsCache = new Map<string, Promise<Uint8Array>>();
const octetsPolice = (f: string) => {
  if (!octetsCache.has(f)) octetsCache.set(f, chargeur(f).then((b) => new Uint8Array(b)));
  return octetsCache.get(f)!;
};

/** Police tirée de la clé du stagiaire (ECRITURE_PV = écriture des PV). */
export const policeDe = (cle: string) =>
  cle === ECRITURE_PV ? POLICE_PV : POLICES_STAGIAIRES[Math.floor(rng(`ecriture|${cle}`)() * POLICES_STAGIAIRES.length)];

export interface Ecriture {
  police: PDFFont;
  /** facteur de taille : la police manuscrite occupe la largeur d'une Helvetica oblique de même corps */
  echelle: number;
  encre: RGB;
  /** graine du tremblé (décalages et inclinaisons d'un mot à l'autre) */
  graine: number;
  jeu: Set<number>;
  /** ce scripteur barre parfois un mot mal parti (un stagiaire sur trois environ) */
  ratures: boolean;
  /** tracé renforcé pour les grilles GOTRM : ligne, espace et pression du stylo moins réguliers */
  naturel: boolean;
}

const REFERENCE = "Taille entretien rasage de barbe 12";

/** Écriture d'un scripteur intégrée au PDF (police complète). */
export async function ecriture(pdf: PDFDocument, cle: string, options: { naturel?: boolean } = {}): Promise<Ecriture> {
  pdf.registerFontkit(fontkit);
  // Police complète : le sous-ensemble de pdf-lib perd les accents (glyphes composés é = e + ´).
  const police = await pdf.embedFont(await octetsPolice(policeDe(cle)));
  const ref = (await pdf.embedFont(StandardFonts.HelveticaOblique)).widthOfTextAtSize(REFERENCE, 10);
  const echelle = Math.min(1.45, Math.max(0.72, ref / police.widthOfTextAtSize(REFERENCE, 10)));
  const r = rng(`encre|${cle}`);
  r(); // premier tirage : l'encre (encreDe)
  return {
    police, echelle,
    encre: encreDe(cle),
    graine: Math.floor(r() * 1e6),
    jeu: new Set(police.getCharacterSet()),
    ratures: faitDesRatures(cle),
    naturel: options.naturel === true,
  };
}

/** Remplace les caractères absents de la police (lettre sans accent, sinon supprimé). */
export function propreManuscrit(e: Ecriture, s: string): string {
  return [...(s || "")].map((ch) => {
    if (ch === "\n" || e.jeu.has(ch.codePointAt(0)!)) return ch;
    const base = ch.normalize("NFD").replace(/\p{M}/gu, "");
    if (base && [...base].every((b) => e.jeu.has(b.codePointAt(0)!))) return base;
    return { "’": "'", "–": "-", "—": "-", "…": "...", "≥": ">=", "≤": "<=", "œ": "oe", "Œ": "OE" }[ch] ?? (ch === " " ? " " : "");
  }).join("");
}

/** Largeur du texte au corps donné (échelle comprise). */
export const largeurManuscrit = (e: Ecriture, s: string, taille: number) =>
  e.police.widthOfTextAtSize(propreManuscrit(e, s), taille * e.echelle) * (e.naturel ? 1.045 : 1);

/** Corps ramené pour tenir dans `max` points de large. */
export function tailleQuiTient(e: Ecriture, s: string, taille: number, max?: number) {
  let sz = taille;
  if (max) while (sz > 5 && largeurManuscrit(e, s, sz) > max) sz -= 0.5;
  return sz;
}

let compteur = 0;
/**
 * Écrit une ligne au stylo, ligne de base en coordonnées pdf-lib (origine en bas à gauche) :
 * chaque mot a son petit décalage vertical et son inclinaison, comme une écriture réelle.
 */
export function ecrireManuscrit(page: PDFPage, e: Ecriture, s: string, x: number, y: number, taille: number, rature = false) {
  const t = propreManuscrit(e, s).replace(/\n/g, " ");
  const sz = taille * e.echelle;
  const r = rng(`${e.graine}|${t}|${Math.round(x)}|${Math.round(y)}|${e.naturel ? "ligne" : compteur++ % 7}`);
  const espace = e.police.widthOfTextAtSize(" ", sz);
  let cx = x;
  if (rature) {
    // Faute barrée : le premier mot est mal parti, barré, puis réécrit juste à côté.
    const faux = motFautif(r, t.split(" ")[0] || "");
    if (faux) {
      page.drawText(faux, { x: cx, y, size: sz, font: e.police, color: e.encre });
      const w = e.police.widthOfTextAtSize(faux, sz);
      barrer(page, e, r, cx, y, w, sz);
      cx += w + espace * 1.4;
    }
  }
  // Une vraie ligne n'est pas posée sur un rail : le poignet dérive très légèrement,
  // les espaces respirent et la bille laisse une encre un peu plus ou moins dense.
  // Ces variations restent réservées aux grilles GOTRM et déterministes à la régénération.
  const pente = e.naturel ? (r() - 0.5) * 0.016 : 0;
  const inclinaison = e.naturel ? (r() - 0.5) * 1.8 : 0;
  const phase = e.naturel ? r() * Math.PI * 2 : 0;
  // Même police ; une amplitude discrète propre à la ligne, sans étirer les glyphes.
  const amplitude = e.naturel ? 0.985 + r() * 0.03 : 1;
  let pression = 0.94;
  for (const mot of t.split(" ")) {
    if (mot) {
      const tailleMot = sz * amplitude * (e.naturel ? 0.98 + r() * 0.04 : 0.97 + r() * 0.06);
      const ondulation = e.naturel ? Math.sin((cx - x) / 48 + phase) * sz * 0.045 : 0;
      const decalage = (r() - 0.5) * sz * (e.naturel ? 0.045 : 0.09) + (cx - x) * pente + ondulation;
      if (e.naturel) pression = pression * 0.65 + (0.88 + r() * 0.12) * 0.35;
      page.drawText(mot, {
        x: cx, y: y + decalage, size: tailleMot,
        font: e.police, color: e.encre, rotate: degrees(inclinaison + (r() - 0.5) * (e.naturel ? 0.9 : 2.2)),
        opacity: e.naturel ? pression : 1,
      });
      cx += e.police.widthOfTextAtSize(mot, e.naturel ? tailleMot : sz);
      if (e.naturel) cx += (r() - 0.5) * sz * 0.022;
    }
    cx += espace * (e.naturel ? 0.92 + r() * 0.18 : 1);
  }
}

/** Le mot tel qu'un stagiaire le commence avant de se reprendre : lettres inversées, lettre doublée ou mot laissé en plan. */
function motFautif(r: () => number, mot: string): string {
  if (mot.length < 3) return "";
  const i = 1 + Math.floor(r() * (mot.length - 2));
  const choix = r();
  if (choix < 0.4) return mot.slice(0, i) + mot[i + 1] + mot[i] + mot.slice(i + 2);
  if (choix < 0.7) return mot.slice(0, i + 1) + mot[i] + mot.slice(i + 1);
  return mot.slice(0, Math.max(2, Math.ceil(mot.length * (0.45 + r() * 0.3))));
}

/** Rature au stylo : un trait, deux traits ou un gribouillis serré sur le mot. */
function barrer(page: PDFPage, e: Ecriture, r: () => number, x: number, y: number, w: number, sz: number) {
  const ep = 0.9 + r() * 0.4;
  const style = r();
  const h = sz * 0.32;
  if (style < 0.4) {
    page.drawLine({ start: { x: x - 1.5, y: y + h + (r() - 0.5) }, end: { x: x + w + 1.5, y: y + h + (r() - 0.5) * 2 }, thickness: ep, color: e.encre });
  } else if (style < 0.7) {
    for (const k of [0.22, 0.42]) page.drawLine({ start: { x: x - 1, y: y + sz * k + (r() - 0.5) }, end: { x: x + w + 1, y: y + sz * k + (r() - 0.5) * 1.5 }, thickness: ep * 0.85, color: e.encre });
  } else {
    // gribouillis : zigzag serré qui recouvre le mot
    const pas = Math.max(2.2, sz * 0.22);
    let px = x - 1, haut = false;
    while (px < x + w + 1) {
      const nx = Math.min(px + pas * (0.7 + r() * 0.6), x + w + 1.5);
      page.drawLine({ start: { x: px, y: y + (haut ? sz * 0.62 : sz * 0.02) }, end: { x: nx, y: y + (haut ? sz * 0.02 : sz * 0.62) + (r() - 0.5) }, thickness: ep * 0.8, color: e.encre });
      px = nx; haut = !haut;
    }
  }
}

/** Ce stagiaire fait-il des ratures ? Un sur trois environ, jamais le jury. */
export const faitDesRatures = (cle: string) => cle !== ECRITURE_PV && rng(`rature|${cle}`)() < 0.34;

/** Découpe en lignes de largeur donnée. */
export function lignesManuscrit(e: Ecriture, s: string, largeur: number, taille: number): string[] {
  const out: string[] = [];
  for (const para of propreManuscrit(e, s).split("\n")) {
    let cur = "";
    for (const m of para.split(/\s+/).filter(Boolean)) {
      const essai = cur ? `${cur} ${m}` : m;
      if (largeurManuscrit(e, essai, taille) > largeur && cur) { out.push(cur); cur = m; } else cur = essai;
    }
    out.push(cur);
  }
  return out;
}

/** Croix ou coche tracée à la main dans une case (centre en coordonnées pdf-lib). */
export function cocherManuscrit(page: PDFPage, e: Ecriture, cx: number, cy: number, d = 3.6, style: "croix" | "coche" = "croix") {
  const r = rng(`${e.graine}|case|${Math.round(cx)}|${Math.round(cy)}`);
  const j = () => (r() - 0.5) * d * 0.35;
  const ep = 1.05 + r() * 0.35;
  if (style === "coche") {
    const a = { x: cx - d + j(), y: cy + j() * 0.5 }, b = { x: cx - d * 0.25 + j(), y: cy - d + j() }, c = { x: cx + d * 1.25 + j(), y: cy + d * 1.3 + j() };
    page.drawLine({ start: a, end: b, thickness: ep, color: e.encre });
    page.drawLine({ start: b, end: c, thickness: ep, color: e.encre });
  } else {
    page.drawLine({ start: { x: cx - d + j(), y: cy - d + j() }, end: { x: cx + d + j(), y: cy + d + j() }, thickness: ep, color: e.encre });
    page.drawLine({ start: { x: cx - d + j(), y: cy + d + j() }, end: { x: cx + d + j(), y: cy - d + j() }, thickness: ep, color: e.encre });
  }
}

/** Stylo posé sur une page d'un PDF officiel, coordonnées PyMuPDF (origine en haut à gauche). */
export class Plume {
  constructor(private page: PDFPage, readonly e: Ecriture) {}
  private get H() { return this.page.getHeight(); }
  propre(s: string) { return propreManuscrit(this.e, s); }
  largeur(s: string, size: number) { return largeurManuscrit(this.e, s, size); }
  texte(s: string, x: number, baseline: number, size = 10, maxWidth?: number, rature = false) {
    if (!s) return;
    ecrireManuscrit(this.page, this.e, s, x, this.H - baseline, tailleQuiTient(this.e, s, size, maxWidth), rature);
  }
  /** Texte aligné à droite sur x. */
  texteDroite(s: string, xDroite: number, baseline: number, size = 11) {
    this.texte(s, xDroite - this.largeur(s, size), baseline, size);
  }
  /** Texte centré sur cx, cy = milieu de la ligne. */
  texteCentre(s: string, cx: number, cy: number, size = 9, maxWidth?: number) {
    const sz = tailleQuiTient(this.e, s, size, maxWidth);
    this.texte(s, cx - this.largeur(s, sz) / 2, cy + sz * 0.35, sz);
  }
  lignes(s: string, largeur: number, size: number) { return lignesManuscrit(this.e, s, largeur, size); }
  cercle(cx: number, cyTop: number, rx = 7, ry = 6.5) {
    // Cercle tracé à la main : ellipse un peu penchée, qui ne se referme pas sur elle-même
    // et déborde en fin de trait (comme un stylo qui repasse), légèrement spiralée.
    const r = rng(`${this.e.graine}|o|${Math.round(cx)}|${Math.round(cyTop)}`);
    const a = rx * (1.05 + r() * 0.15), b = ry * (0.95 + r() * 0.15);
    const rot = (r() - 0.5) * 0.25, depart = Math.PI * (0.85 + r() * 0.3);
    const tour = Math.PI * 2 * (1.08 + r() * 0.12), n = 48;
    const pts: string[] = [];
    for (let k = 0; k <= n; k++) {
      const t = k / n, th = depart - tour * t;
      const f = 1 + (t - 0.5) * (0.14 + r() * 0.02) + (r() - 0.5) * 0.02;
      const ex = Math.cos(th) * a * f, ey = Math.sin(th) * b * f * (1 - 0.08 * t);
      const x = ex * Math.cos(rot) - ey * Math.sin(rot), y = ex * Math.sin(rot) + ey * Math.cos(rot);
      pts.push(`${k ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`);
    }
    this.page.drawSvgPath(pts.join(" "), { x: cx + (r() - 0.5), y: this.H - cyTop + (r() - 0.5), borderColor: this.e.encre, borderWidth: 0.9 + r() * 0.3, borderLineCap: 1 as never });
  }
  croix(cx: number, cyTop: number, d = 3.2) { cocherManuscrit(this.page, this.e, cx, this.H - cyTop, d); }
  coche(cx: number, cyTop: number, d = 3.2, style: "croix" | "coche" = "croix") { cocherManuscrit(this.page, this.e, cx, this.H - cyTop, d, style); }
}

/** Police imprimée des modèles (Carlito, métriques identiques à Calibri), embarquée entière pour les accents. */
export async function policeImprimee(pdf: PDFDocument) {
  pdf.registerFontkit(fontkit);
  return pdf.embedFont(await octetsPolice("carlito.ttf"), { subset: false });
}
