/**
 * Écriture manuscrite des documents EDOF : polices d'écriture à la main (Google Fonts, licences
 * OFL / Apache, public/edof-auto/polices) posées comme au stylo — mots légèrement décalés et
 * inclinés, encre propre à chaque scripteur.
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
/** Clé réservée à l'écriture des PV / du jury. */
export const ECRITURE_PV = "__PV__";

/** Encres de stylo : bleu bille, bleu nuit, bleu roi, noir. */
const ENCRES: RGB[] = [rgb(0.08, 0.17, 0.55), rgb(0.05, 0.1, 0.35), rgb(0.12, 0.22, 0.68), rgb(0.1, 0.1, 0.14)];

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
}

const REFERENCE = "Taille entretien rasage de barbe 12";

/** Écriture d'un scripteur intégrée au PDF (police complète). */
export async function ecriture(pdf: PDFDocument, cle: string): Promise<Ecriture> {
  pdf.registerFontkit(fontkit);
  // Police complète : le sous-ensemble de pdf-lib perd les accents (glyphes composés é = e + ´).
  const police = await pdf.embedFont(await octetsPolice(policeDe(cle)));
  const ref = (await pdf.embedFont(StandardFonts.HelveticaOblique)).widthOfTextAtSize(REFERENCE, 10);
  const echelle = Math.min(1.45, Math.max(0.72, ref / police.widthOfTextAtSize(REFERENCE, 10)));
  const r = rng(`encre|${cle}`);
  return {
    police, echelle,
    encre: cle === ECRITURE_PV ? ENCRES[1] : ENCRES[Math.floor(r() * ENCRES.length)],
    graine: Math.floor(r() * 1e6),
    jeu: new Set(police.getCharacterSet()),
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
  e.police.widthOfTextAtSize(propreManuscrit(e, s), taille * e.echelle);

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
export function ecrireManuscrit(page: PDFPage, e: Ecriture, s: string, x: number, y: number, taille: number) {
  const t = propreManuscrit(e, s).replace(/\n/g, " ");
  const sz = taille * e.echelle;
  const r = rng(`${e.graine}|${t}|${Math.round(x)}|${Math.round(y)}|${compteur++ % 7}`);
  const espace = e.police.widthOfTextAtSize(" ", sz);
  let cx = x;
  for (const mot of t.split(" ")) {
    if (mot) {
      page.drawText(mot, {
        x: cx, y: y + (r() - 0.5) * sz * 0.09, size: sz * (0.97 + r() * 0.06),
        font: e.police, color: e.encre, rotate: degrees((r() - 0.5) * 2.2),
      });
      cx += e.police.widthOfTextAtSize(mot, sz);
    }
    cx += espace;
  }
}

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
  texte(s: string, x: number, baseline: number, size = 10, maxWidth?: number) {
    if (!s) return;
    ecrireManuscrit(this.page, this.e, s, x, this.H - baseline, tailleQuiTient(this.e, s, size, maxWidth));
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
    const r = rng(`${this.e.graine}|o|${Math.round(cx)}|${Math.round(cyTop)}`);
    this.page.drawEllipse({ x: cx + (r() - 0.5), y: this.H - cyTop + (r() - 0.5), xScale: rx * (0.95 + r() * 0.12), yScale: ry * (0.93 + r() * 0.12), rotate: degrees((r() - 0.5) * 14), borderColor: this.e.encre, borderWidth: 1 + r() * 0.3 });
  }
  croix(cx: number, cyTop: number, d = 3.2) { cocherManuscrit(this.page, this.e, cx, this.H - cyTop, d); }
  coche(cx: number, cyTop: number, d = 3.2, style: "croix" | "coche" = "croix") { cocherManuscrit(this.page, this.e, cx, this.H - cyTop, d, style); }
}
