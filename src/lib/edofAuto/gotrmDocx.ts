/**
 * Remplissage des modèles Word GOTRM (public/edof-auto/gotrm/*.docx) : chaque pointillé est
 * remplacé, dans l'ordre du document, par la même valeur que dans le PDF (texte simple).
 * En-têtes (adresse, tél., courriel) et pieds (SIRET, NDA) sont remplis à chaque page.
 * Une valeur vide laisse les pointillés du modèle.
 */
import JSZip from "jszip";

export const JETON = /\.{4,}\/\.{4,}\/\.{4,}|\.{4,}\/\.{4,}|\.{3,}h\.{3,}|\.{4,}/g;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const unesc = (s: string) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");

export interface EnteteDocx { adresse?: string; telephone?: string; email?: string; siret?: string; nda?: string }

function paragraphe(p: string, valeur: () => string | undefined, entete: EnteteDocx): string {
  const re = /(<w:t(?: [^>]*)?>)([^<]*)(<\/w:t>)/g;
  const morceaux: { avant: string; texte: string; apres: string; debut: number }[] = [];
  let m: RegExpExecArray | null, plein = "";
  while ((m = re.exec(p))) { morceaux.push({ avant: m[1], texte: unesc(m[2]), apres: m[3], debut: plein.length }); plein += unesc(m[2]); }
  const jetons = [...plein.matchAll(JETON)];
  if (!jetons.length) return p;
  const fixes = /Adresse :/.test(plein) ? [entete.adresse] : /Tél\. :/.test(plein) ? [entete.telephone, entete.email] : /SIRET/.test(plein) && /déclaration d'activité/.test(plein) ? [entete.siret, entete.nda] : null;
  // Remplacements de la fin vers le début pour garder les positions
  let txt = plein.split("");
  const owner = morceaux.flatMap((x, i) => x.texte.split("").map(() => i));
  const rep: { d: number; f: number; v: string }[] = [];
  jetons.forEach((j, k) => { const v = fixes ? fixes[k] : valeur(); if (v) { const f = j.index! + j[0].length; rep.push({ d: j.index!, f, v: /[,.]$/.test(v) && /[,.]/.test(plein[f] || "") ? v.slice(0, -1) : v }); } });
  if (!rep.length) return p;
  const nouv = morceaux.map((x) => x.texte.split(""));
  for (const r of rep.reverse()) {
    const i0 = owner[r.d];
    for (let c = r.d; c < r.f; c++) nouv[owner[c]][c - morceaux[owner[c]].debut] = "";
    nouv[i0][r.d - morceaux[i0].debut] = r.v;
  }
  void txt;
  let i = 0;
  return p.replace(re, (_a, av: string, _t, ap: string) => {
    const t = nouv[i++].join("");
    return `${av.includes("xml:space") ? av : av.replace("<w:t", '<w:t xml:space="preserve"')}${esc(t)}${ap}`;
  });
}

/** Nombre de pointillés hors en-tête/pied (pour vérifier la correspondance avec les valeurs). */
export interface TableauDocx { apres: string; entetes: string[]; lignes: string[][] }

const cellule = (t: string, w: number, gras = false) => `<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/></w:tcPr><w:p><w:pPr><w:spacing w:before="60" w:after="60"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/>${gras ? "<w:b/>" : ""}<w:sz w:val="21"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p></w:tc>`;

function tableau(t: TableauDocx) {
  const w = Math.floor(9600 / t.entetes.length);
  const bord = ["top", "left", "bottom", "right", "insideH", "insideV"].map((b) => `<w:${b} w:val="single" w:sz="4" w:space="0" w:color="000000"/>`).join("");
  const ligne = (l: string[], g = false) => `<w:tr><w:trPr><w:trHeight w:val="560"/></w:trPr>${l.map((c) => cellule(c, w, g)).join("")}</w:tr>`;
  return `<w:tbl><w:tblPr><w:tblW w:w="${w * t.entetes.length}" w:type="dxa"/><w:tblBorders>${bord}</w:tblBorders></w:tblPr><w:tblGrid>${t.entetes.map(() => `<w:gridCol w:w="${w}"/>`).join("")}</w:tblGrid>${ligne(t.entetes, true)}${t.lignes.map((l) => ligne(l)).join("")}</w:tbl>`;
}

export async function remplirDocx(modele: ArrayBuffer | Uint8Array, valeurs: string[], entete: EnteteDocx, tab?: TableauDocx): Promise<{ donnees: Uint8Array; restants: number; utilises: number }> {
  const zip = await JSZip.loadAsync(modele);
  const xml = await zip.file("word/document.xml")!.async("string");
  let n = 0;
  const out = xml.replace(/<w:p[ >][\s\S]*?<\/w:p>/g, (p) => paragraphe(p, () => valeurs[n++], entete));
  let fin = out;
  if (tab) { const i = fin.indexOf(tab.apres); const j = i < 0 ? -1 : fin.indexOf("</w:p>", i); if (j >= 0) fin = fin.slice(0, j + 6) + tableau(tab) + fin.slice(j + 6); }
  zip.file("word/document.xml", fin);
  return { donnees: await zip.generateAsync({ type: "uint8array" }), restants: valeurs.length - n, utilises: n };
}
