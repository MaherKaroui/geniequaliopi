/**
 * Signatures et tampon fournis par l'utilisateur (dessinés dans la page ou importés en image),
 * posés automatiquement dans les PDF. Aucune signature n'est inventée : sans image, le cadre reste vide.
 * Règle des dossiers : le centre est représenté par son tampon seul s'il existe, sinon par la signature
 * de son représentant (jamais les deux).
 */
import { PDFDocument, PDFImage, PDFPage, degrees, type RGB } from "pdf-lib";
import UPNG from "@pdf-lib/upng";
import type { EdofCandidat } from "./candidats";

export interface SignaturesEval {
  tamponCentre?: Uint8Array;
  signatureCentre?: Uint8Array;
  /** une signature par juré, dans l'ordre du jury (le premier préside) */
  jurys?: (Uint8Array | undefined)[];
  /** signatures des stagiaires, clé = cleCandidat */
  candidats?: Record<string, Uint8Array>;
  /** signature du formateur (feuille d'émargement) */
  formateur?: Uint8Array;
}

export const cleCandidat = (c: EdofCandidat) => c.numeroDossier || `${c.nom}|${c.prenom}`;

/** Tampon du centre s'il existe, sinon signature de son représentant. */
export const marqueCentre = (s?: SignaturesEval) => s?.tamponCentre || s?.signatureCentre;

export function dataUrlEnOctets(dataUrl: string): Uint8Array {
  const b64 = dataUrl.split(",")[1] || "";
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

const teintes = new WeakMap<Uint8Array, Map<string, Uint8Array>>();

/**
 * Signature repassée à l'encre de son auteur (PNG) : le trait prend la couleur donnée, son opacité suit
 * l'intensité du tracé d'origine et le fond clair devient transparent. Une image JPEG est laissée telle quelle.
 */
export function teinterSignature(octets: Uint8Array | undefined, encre: RGB): Uint8Array | undefined {
  if (!octets || octets[0] !== 0x89 || octets[1] !== 0x50) return octets;
  const cle = `${encre.red}|${encre.green}|${encre.blue}`;
  let m = teintes.get(octets);
  if (!m) { m = new Map(); teintes.set(octets, m); }
  if (m.has(cle)) return m.get(cle);
  let out = octets;
  try {
    const img = UPNG.decode(octets.buffer.slice(octets.byteOffset, octets.byteOffset + octets.byteLength) as ArrayBuffer);
    const px = new Uint8Array(UPNG.toRGBA8(img)[0]);
    const [r, g, b] = [encre.red, encre.green, encre.blue].map((v) => Math.round(v * 255));
    for (let i = 0; i < px.length; i += 4) {
      const fonce = 1 - (0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]) / 255;
      px[i] = r; px[i + 1] = g; px[i + 2] = b;
      px[i + 3] = Math.round(px[i + 3] * Math.min(1, fonce * 1.6));
    }
    out = new Uint8Array(UPNG.encode([px.buffer], img.width, img.height, 0));
  } catch { out = octets; }
  m.set(cle, out);
  return out;
}

const cache = new WeakMap<PDFDocument, Map<Uint8Array, Promise<PDFImage | null>>>();

async function integrer(pdf: PDFDocument, octets: Uint8Array): Promise<PDFImage | null> {
  let m = cache.get(pdf);
  if (!m) { m = new Map(); cache.set(pdf, m); }
  if (!m.has(octets)) {
    m.set(octets, (async () => {
      try {
        const png = octets[0] === 0x89 && octets[1] === 0x50;
        return png ? await pdf.embedPng(octets) : await pdf.embedJpg(octets);
      } catch { return null; }
    })());
  }
  return m.get(octets)!;
}

/** Pose l'image dans le cadre (coordonnées haut-gauche), proportions conservées, centrée.
 *  Avec `variation` (un numéro de ligne, par exemple), l'image change de taille, de place et
 *  d'inclinaison d'une case à l'autre, comme une signature refaite à la main ; même numéro = même tracé. */
export async function poserImage(pdf: PDFDocument, page: PDFPage, octets: Uint8Array | undefined, x: number, yHaut: number, largeur: number, hauteur: number, variation?: number) {
  if (!octets) return;
  const img = await integrer(pdf, octets);
  if (!img) return;
  let k = Math.min(largeur / img.width, hauteur / img.height);
  let dx = 0.5, dy = 0.5, angle = 0;
  if (variation !== undefined) {
    const r = (n: number) => { const v = Math.sin((variation + 1) * 12.9898 + n * 78.233) * 43758.5453; return v - Math.floor(v); };
    k *= 0.6 + r(1) * 0.32; // 60 à 92 % de la case
    dx = r(2); // de collée à gauche à collée à droite
    dy = 0.2 + r(3) * 0.6;
    angle = (r(4) - 0.5) * 10; // ±5°
  }
  const w = img.width * k, h = img.height * k;
  const px = x + (largeur - w) * dx;
  const py = page.getHeight() - yHaut - hauteur + (hauteur - h) * dy;
  page.drawImage(img, { x: px, y: py, width: w, height: h, rotate: degrees(angle) });
}

/** Signature repassée à l'encre bleue de stylo bille (même bleu que l'écriture du jury) : le tracé foncé devient bleu,
 *  le fond clair devient transparent ; l'intensité du trait est gardée. Le tampon n'est jamais recoloré. */
export async function encreBleue(dataUrl: string): Promise<string> {
  try {
    const img = new Image();
    await new Promise<void>((ok, ko) => { img.onload = () => ok(); img.onerror = () => ko(); img.src = dataUrl; });
    const c = document.createElement("canvas");
    c.width = img.naturalWidth; c.height = img.naturalHeight;
    const g = c.getContext("2d");
    if (!g || !c.width) return dataUrl;
    g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height), p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      const encre = (255 - (p[i] * 0.3 + p[i + 1] * 0.59 + p[i + 2] * 0.11)) / 255; // 1 = noir, 0 = blanc
      const a = Math.round(Math.min(1, encre * 1.4) * p[i + 3]);
      p[i] = 18; p[i + 1] = 51; p[i + 2] = 173; p[i + 3] = a < 20 ? 0 : a;
    }
    g.putImageData(d, 0, 0);
    return c.toDataURL("image/png");
  } catch { return dataUrl; }
}
