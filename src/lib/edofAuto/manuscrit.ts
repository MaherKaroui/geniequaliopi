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
  /** police ouverte par fontkit : contours des lettres retracés un par un (grilles GOTRM) */
  trace?: TraceLettres;
  /** police « stylo bille » fournie par l'utilisateur (lettres A-Z a-z seulement) et son facteur de taille */
  stylo?: TraceLettres;
  echelleStylo: number;
}

/** Police stylo bille des grilles GOTRM (Biro Script reduced, fournie par l'utilisateur le 15/12/2026). */
const POLICE_STYLO = "biroscript.ttf";
const LETTRE = /^[A-Za-z]$/;

interface TraceLettres {
  unitsPerEm: number;
  layout(s: string): { glyphs: { path: { commands: { command: string; args: number[] }[] }; bbox?: { minX: number; maxX: number; maxY: number } }[]; positions: { xAdvance: number; xOffset: number; yOffset: number }[] };
}

/** Polices déjà ouvertes pour le tracé (une ouverture par fichier, pas par document). */
const policesOuvertes = new WeakMap<Uint8Array, TraceLettres>();
const REFERENCE = "Taille entretien rasage de barbe 12";

/** Écriture d'un scripteur intégrée au PDF (police complète). */
export async function ecriture(pdf: PDFDocument, cle: string, options: { naturel?: boolean } = {}): Promise<Ecriture> {
  pdf.registerFontkit(fontkit);
  // Police complète : le sous-ensemble de pdf-lib perd les accents (glyphes composés é = e + ´).
  const octets = await octetsPolice(policeDe(cle));
  const police = await pdf.embedFont(octets);
  let trace: TraceLettres | undefined;
  let stylo: TraceLettres | undefined;
  let echelleStylo = 1;
  if (options.naturel) {
    const ouvrir = (b: Uint8Array) => {
      let t = policesOuvertes.get(b);
      if (!t) policesOuvertes.set(b, t = (fontkit as unknown as { create(b: Uint8Array): TraceLettres }).create(b));
      return t;
    };
    try { trace = ouvrir(octets); } catch { trace = undefined; }
    if (trace) { try { stylo = ouvrir(await octetsPolice(POLICE_STYLO)); } catch { stylo = undefined; } }
  }
  const ref = (await pdf.embedFont(StandardFonts.HelveticaOblique)).widthOfTextAtSize(REFERENCE, 10);
  const echelle = Math.min(1.45, Math.max(0.72, ref / police.widthOfTextAtSize(REFERENCE, 10)));
  if (stylo) {
    // les lettres de la police stylo occupent la même largeur que celles de la police mesurée
    const lettres = REFERENCE.replace(/[^A-Za-z]/g, "");
    const w = [...lettres].reduce((t, ch) => t + stylo!.layout(ch).positions[0].xAdvance, 0) * 10 / stylo.unitsPerEm;
    echelleStylo = Math.min(1.7, Math.max(0.7, police.widthOfTextAtSize(lettres, 10) / w));
  }
  const r = rng(`encre|${cle}`);
  r(); // premier tirage : l'encre (encreDe)
  return {
    police, echelle,
    encre: encreDe(cle),
    graine: Math.floor(r() * 1e6),
    jeu: new Set(police.getCharacterSet()),
    ratures: faitDesRatures(cle),
    naturel: options.naturel === true,
    trace, stylo, echelleStylo,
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
      // Grilles au stylo : le mot barré est lui aussi retracé lettre par lettre, pas posé en police.
      const fin = e.naturel && e.trace ? tracerAuStylo(page, e, e.trace, faux, cx, y, sz, r, false) : 0;
      if (!fin) page.drawText(faux, { x: cx, y, size: sz, font: e.police, color: e.encre });
      const w = fin ? fin - cx : e.police.widthOfTextAtSize(faux, sz);
      barrer(page, e, r, cx, y, w, sz);
      cx += w + espace * 1.4;
    }
  }
  if (e.naturel && e.trace) { tracerAuStylo(page, e, e.trace, t, cx, y, sz, r); return; }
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

/**
 * Tracé au stylo, lettre par lettre : le contour de chaque lettre est redessiné avec sa propre
 * déformation (penchée, hauteur, largeur, tremblé de la main), de sorte que deux « e » ne sont
 * jamais identiques ; la ligne monte ou descend doucement, l'encre de la bille est plus ou moins
 * appuyée et les mots ne sont pas espacés au cordeau. Tout est tiré de la graine : régénérer
 * donne le même tracé.
 */
type Commande = { command: string; args: number[] };
interface LettreTracee { commandes: Commande[]; k: number; xAdvance: number; xOffset: number; yOffset: number }

/** Trait fin fermé (accent tracé à la main), en unités de la police. */
const trait = (x1: number, y1: number, x2: number, y2: number, ep = 22): Commande[] => {
  const l = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / l * ep, ny = (x2 - x1) / l * ep;
  return [
    { command: "moveTo", args: [x1 + nx, y1 + ny] }, { command: "lineTo", args: [x2 + nx, y2 + ny] },
    { command: "lineTo", args: [x2 - nx, y2 - ny] }, { command: "lineTo", args: [x1 - nx, y1 - ny] }, { command: "closePath", args: [] },
  ];
};
/** Accents de la police stylo (elle n'a que les lettres) : petits traits posés au-dessus de la lettre. */
function accent(marque: string, b: { minX: number; maxX: number; maxY: number }): Commande[] {
  const c = (b.minX + b.maxX) / 2 + 25, h = b.maxY + 45;
  switch (marque) {
    case "\u0301": return trait(c - 35, h, c + 70, h + 135);
    case "\u0300": return trait(c - 75, h + 135, c + 25, h);
    case "\u0302": return [...trait(c - 80, h, c, h + 115), ...trait(c, h + 115, c + 85, h + 5)];
    case "\u0308": return [...trait(c - 75, h + 30, c - 50, h + 70, 20), ...trait(c + 45, h + 30, c + 70, h + 70, 20)];
    case "\u0327": return [...trait(c - 20, 5, c - 5, -75, 18), ...trait(c - 5, -75, c - 75, -130, 18)];
    default: return [];
  }
}
/** Lettres du mot : police stylo pour A-Z a-z (accents tracés à part), police d'origine pour chiffres et ponctuation. */
const glyphesCache = new WeakMap<TraceLettres, Map<string, ReturnType<TraceLettres["layout"]>>>();
/** Mise en forme d'un caractère seul, gardée en mémoire (une police = quelques dizaines de lettres). */
function unCaractere(f: TraceLettres, ch: string) {
  let m = glyphesCache.get(f);
  if (!m) glyphesCache.set(f, m = new Map());
  let l = m.get(ch);
  if (!l) m.set(ch, l = f.layout(ch));
  return l;
}
function lettresDuMot(e: Ecriture, f: TraceLettres, mot: string, k: number): LettreTracee[] {
  const s = e.stylo;
  if (!s) {
    const { glyphs, positions } = f.layout(mot);
    return glyphs.map((g, i) => ({ commandes: g.path.commands, k, ...positions[i] }));
  }
  const ks = k * f.unitsPerEm / s.unitsPerEm * e.echelleStylo;
  const out: LettreTracee[] = [];
  for (const ch of mot.replace(/œ/g, "oe").replace(/Œ/g, "OE")) {
    const nfd = ch.normalize("NFD"), base = nfd[0];
    if (ch === "/") {
      out.push({ commandes: trait(10, -70, 350, 640, 20), k: ks, xAdvance: 380, xOffset: 0, yOffset: 0 });
    } else if (LETTRE.test(base)) {
      const { glyphs, positions } = unCaractere(s, base);
      const g = glyphs[0], b = g.bbox ?? { minX: 0, maxX: positions[0].xAdvance, maxY: 400 };
      const commandes = [...g.path.commands];
      for (const m of nfd.slice(1)) commandes.push(...accent(m, b));
      out.push({ commandes, k: ks, ...positions[0] });
    } else {
      const { glyphs, positions } = unCaractere(f, ch);
      glyphs.forEach((g, i) => out.push({ commandes: g.path.commands, k, ...positions[i] }));
    }
  }
  return out;
}

function tracerAuStylo(page: PDFPage, e: Ecriture, f: TraceLettres, t: string, x0: number, y0: number, sz: number, r: () => number, espaceFinal = true): number {
  const k = sz / f.unitsPerEm;
  const pente = (r() - 0.5) * 0.022;                 // la ligne monte ou descend
  const phase = r() * Math.PI * 2, phase2 = r() * Math.PI * 2;
  const pencheLigne = (r() - 0.5) * 0.09;            // penchée propre à la ligne
  let cx = x0, pression = 0.9, penche = pencheLigne, haut = 1, base = 0;
  let fin = x0;
  const espace = e.police.widthOfTextAtSize(" ", sz);
  for (const mot of t.split(" ")) {
    if (!mot) { cx += espace; continue; }
    // d'un mot à l'autre : la main se repose, la taille et l'appui changent un peu
    const tailleMot = 0.965 + r() * 0.07;
    base = base * 0.5 + (r() - 0.5) * sz * 0.07;
    const debutMot = cx;
    const lettres = lettresDuMot(e, f, mot, k);
    // largeur réelle proche de la largeur mesurée : le mot est resserré plutôt que de manger l'espace suivant
    const prevu = e.police.widthOfTextAtSize(mot, sz) * 1.03;
    const brut = lettres.reduce((t, g) => t + g.xAdvance * g.k, 0) * tailleMot * 1.03;
    const serre = Math.min(1, prevu / (brut || 1));
    lettres.forEach((g) => {
      const pos = g;
      const k = g.k;
      // d'une lettre à l'autre : variations liées (la main ne saute pas), jamais deux fois pareil
      penche = penche * 0.6 + (pencheLigne + (r() - 0.5) * 0.16) * 0.4;
      haut = haut * 0.5 + (0.95 + r() * 0.1) * 0.5;
      pression = pression * 0.6 + (0.8 + r() * 0.2) * 0.4;
      const large = (0.95 + r() * 0.1) * serre;
      const rot = (r() - 0.5) * 0.07;
      const a1 = (0.012 + r() * 0.016) * sz, a2 = (0.01 + r() * 0.014) * sz;
      const f1 = 5.5 + r() * 4, f2 = 4.5 + r() * 4, p1 = r() * 6.28, p2 = r() * 6.28;
      const dy = base + (cx - x0) * pente + Math.sin((cx - x0) / 55 + phase) * sz * 0.05
        + Math.sin((cx - x0) / 17 + phase2) * sz * 0.018 + (r() - 0.5) * sz * 0.035;
      const cos = Math.cos(rot), sin = Math.sin(rot);
      const pt = (px: number, py: number) => {
        let X = (px + pos.xOffset) * k * tailleMot * large, Y = (py + pos.yOffset) * k * tailleMot * haut;
        // tremblé doux de la main sur le contour
        const u = X / sz, v = Y / sz;
        X += a1 * Math.sin(f1 * v + p1) + a2 * 0.5 * Math.sin(f2 * u + p2);
        Y += a2 * Math.sin(f2 * u + p2) + a1 * 0.4 * Math.sin(f1 * v + p1 + 1.3);
        X += Y * penche;                                 // penchée
        const xr = X * cos - Y * sin, yr = X * sin + Y * cos;
        return `${xr.toFixed(2)} ${(-yr).toFixed(2)}`;  // SVG : y vers le bas
      };
      const d: string[] = [];
      for (const c of g.commandes) {
        const a = c.args;
        if (c.command === "moveTo") d.push(`M${pt(a[0], a[1])}`);
        else if (c.command === "lineTo") d.push(`L${pt(a[0], a[1])}`);
        else if (c.command === "quadraticCurveTo") d.push(`Q${pt(a[0], a[1])} ${pt(a[2], a[3])}`);
        else if (c.command === "bezierCurveTo") d.push(`C${pt(a[0], a[1])} ${pt(a[2], a[3])} ${pt(a[4], a[5])}`);
        else if (c.command === "closePath") d.push("Z");
      }
      if (d.length) {
        // bille plus ou moins appuyée : trait un peu plus gras et plus dense, ou plus maigre et plus pâle
        const appui = (pression - 0.8) / 0.2;
        page.drawSvgPath(d.join(" "), {
          x: cx, y: y0 + dy, color: e.encre, opacity: 0.8 + appui * 0.2,
          borderColor: e.encre, borderWidth: sz * (0.006 + appui * 0.022), borderOpacity: 0.75 + appui * 0.2,
        });
      }
      cx += pos.xAdvance * k * tailleMot * large + (r() - 0.5) * sz * 0.03;
    });
    if (cx - debutMot > prevu) cx = debutMot + prevu;
    fin = cx;
    cx += espace * (0.85 + r() * 0.3);
  }
  return espaceFinal ? cx : fin;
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
