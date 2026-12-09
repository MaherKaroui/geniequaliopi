/**
 * Remplissage des modèles Word GOTRM (public/edof-auto/gotrm/*.docx) : chaque pointillé est
 * remplacé, dans l'ordre du document, par la même valeur que dans le PDF (texte simple).
 * En-têtes (adresse, tél., courriel) et pieds (SIRET, NDA) sont remplis à chaque page.
 * Une valeur vide efface les pointillés du modèle.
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
  jetons.forEach((j, k) => { const v0 = fixes ? fixes[k] ?? "" : valeur(); if (v0 !== undefined) { let v = v0; // valeur vide : pointillés effacés, comme dans les PDF
      // parenthèses déjà imprimées autour des pointillés dans le modèle Word : ne pas les doubler
      if (v.startsWith("(") && plein[j.index! - 1] === "(") v = v.slice(1);
      if (plein[j.index! + j[0].length] === ")") v = v.replace(/\)[,.]?$/, "");
      // Le convertisseur a fondu le point final dans les pointillés (« ........... Le dossier », date à 11 points
      // en fin de phrase) : on le remet pour que la phrase se lise normalement.
      const suite = plein.slice(j.index! + j[0].length);
      if (v && !/[.!?]$/.test(v) && (/^\s+[A-ZÀ-Ý]/.test(suite) || /^\s+\.{4,}/.test(suite) || (!suite.trim() && /(\/\.{11,}|h\.{6,})$/.test(j[0])))) v = `${v.replace(/,$/, "")}.`;
      if (v && plein[j.index! - 1] === ":") v = ` ${v}`;
      // « M. / Mme » déjà imprimé : pas de deuxième civilité
      if (/M\. \/ Mme\s*$/.test(plein.slice(0, j.index!))) v = v.replace(/^(M\.|Mme|Mlle|Monsieur|Madame)\s+/, ""); // « Lieu :valeur » → « Lieu : valeur »
      const f = j.index! + j[0].length; rep.push({ d: j.index!, f, v: v && /[,.]$/.test(v) && /^\s*[,.:;]/.test(plein.slice(f)) ? v.slice(0, -1) : v }); } });
  const nouv = morceaux.map((x) => x.texte.split(""));
  // « .....h..... à .....h..... » sans horaire : le « à » isolé est effacé aussi
  for (let q = 0; q + 1 < rep.length; q++) {
    const [r1, r2] = [rep[q], rep[q + 1]];
    if (!r1.v && !r2.v && plein.slice(r1.f, r2.d) === " à ") for (let c = r1.f; c < r2.d; c++) nouv[owner[c]][c - morceaux[owner[c]].debut] = "";
  }
  // Espaces perdus dans le texte du modèle (« a étéouvert », « aété », « chaqueétape »)
  let espaces = 0;
  for (const t of plein.matchAll(/étéouvert|(?<![a-zà-ÿ])aété(?![a-zà-ÿ])|chaqueétape/g)) {
    const pos = t.index! + (t[0] === "aété" ? 1 : t[0] === "chaqueétape" ? 6 : 3);
    const o = owner[pos]; nouv[o][pos - morceaux[o].debut] = ` ${nouv[o][pos - morceaux[o].debut]}`; espaces++;
  }
  if (!rep.length && !espaces) return p;
  for (const r of rep.reverse()) {
    const i0 = owner[r.d];
    for (let c = r.d; c < r.f; c++) nouv[owner[c]][c - morceaux[owner[c]].debut] = "";
    nouv[i0][r.d - morceaux[i0].debut] = r.v;
  }
  void txt;
  const modifies = new Set(rep.map((r) => owner[r.d]));
  let i = 0;
  const q = p.replace(re, (_a, av: string, _t, ap: string) => {
    const t = nouv[i++].join("");
    return `${av.includes("xml:space") ? av : av.replace("<w:t", '<w:t xml:space="preserve"')}${esc(t)}${ap}`;
  });
  return harmoniser(q, modifies);
}

/**
 * Les pointillés du modèle sont en gris (333333), parfois en gras : la valeur écrite à leur place prend
 * l'apparence du texte imprimé (noir, même police, taille et gras que prévus par le modèle), pour se lire
 * comme si elle avait été tapée dans le document.
 */
function harmoniser(p: string, modifies: Set<number>): string {
  let k = -1;
  return p.replace(/<w:r>(?:<w:rPr>([\s\S]*?)<\/w:rPr>)?([\s\S]*?)<\/w:r>/g, (run, rpr: string | undefined, corps: string) => {
    if (!/<w:t[ >]/.test(corps)) return run;
    k++;
    const pr = rpr || "";
    if (!modifies.has(k)) return run;
    let n = pr.replace(/<w:color w:val="[^"]*"\/>/, '<w:color w:val="000000"/>');
    if (!/<w:color /.test(n)) n += '<w:color w:val="000000"/>';
    return `<w:r><w:rPr>${n}</w:rPr>${corps}</w:r>`;
  });
}

/** Nombre de pointillés hors en-tête/pied (pour vérifier la correspondance avec les valeurs). */
export type CelluleDocx = string | { image?: Uint8Array };
export interface TableauDocx { apres: string; entetes: string[]; lignes: CelluleDocx[][] }
export interface ImageDocx { apres: string; octets?: Uint8Array; largeur: number; hauteur: number }

/** Dimensions PNG/JPEG (px) pour garder les proportions. */
function dims(b: Uint8Array): [number, number, "png" | "jpeg"] | null {
  if (b[0] === 0x89 && b[1] === 0x50) return [(b[16] << 24) | (b[17] << 16) | (b[18] << 8) | b[19], (b[20] << 24) | (b[21] << 16) | (b[22] << 8) | b[23], "png"];
  if (b[0] === 0xff && b[1] === 0xd8) {
    for (let i = 2; i < b.length - 9;) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1], len = (b[i + 2] << 8) | b[i + 3];
      if (m >= 0xc0 && m <= 0xc3) return [(b[i + 7] << 8) | b[i + 8], (b[i + 5] << 8) | b[i + 6], "jpeg"];
      i += 2 + len;
    }
  }
  return null;
}

class Medias {
  n = 0; rels: string[] = [];
  constructor(private zip: JSZip) {}
  /** Run Word contenant l'image, dans un cadre largeur × hauteur (pt), proportions conservées. */
  run(octets: Uint8Array | undefined, largeur: number, hauteur: number) {
    const d = octets && dims(octets);
    if (!octets || !d) return "";
    const k = Math.min(largeur / d[0], hauteur / d[1]);
    const cx = Math.round(d[0] * k * 12700), cy = Math.round(d[1] * k * 12700);
    const id = ++this.n, rid = `rIdGotrm${id}`, nom = `gotrm${id}.${d[2] === "png" ? "png" : "jpg"}`;
    this.zip.file(`word/media/${nom}`, octets);
    this.rels.push(`<Relationship Id="${rid}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${nom}"/>`);
    return `<w:r><w:drawing><wp:inline xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${9000 + id}" name="Signature ${id}"/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="${9000 + id}" name="${nom}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:embed="${rid}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
  }
  async finir() {
    if (!this.n) return;
    const rp = "word/_rels/document.xml.rels";
    const rels = await this.zip.file(rp)?.async("string") || '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"></Relationships>';
    this.zip.file(rp, rels.replace("</Relationships>", this.rels.join("") + "</Relationships>"));
    let ct = await this.zip.file("[Content_Types].xml")!.async("string");
    if (!/Extension="png"/i.test(ct)) ct = ct.replace("<Types ", '<Types ').replace(/(<Types[^>]*>)/, '$1<Default Extension="png" ContentType="image/png"/>');
    if (!/Extension="jpg"/i.test(ct)) ct = ct.replace(/(<Types[^>]*>)/, '$1<Default Extension="jpg" ContentType="image/jpeg"/>');
    this.zip.file("[Content_Types].xml", ct);
  }
}

const cellule = (t: string, w: number, gras = false, img = "") => `<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/></w:tcPr><w:p><w:pPr><w:spacing w:before="60" w:after="60"/></w:pPr>${img || `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/>${gras ? "<w:b/>" : ""}<w:sz w:val="21"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r>`}</w:p></w:tc>`;

function tableau(t: TableauDocx, m: Medias) {
  const w = Math.floor(9600 / t.entetes.length);
  const bord = ["top", "left", "bottom", "right", "insideH", "insideV"].map((b) => `<w:${b} w:val="single" w:sz="4" w:space="0" w:color="000000"/>`).join("");
  const ligne = (l: CelluleDocx[], g = false) => `<w:tr><w:trPr><w:trHeight w:val="560"/></w:trPr>${l.map((c) => (typeof c === "string" ? cellule(c, w, g) : cellule("", w, false, m.run(c.image, 90, 26)))).join("")}</w:tr>`;
  return `<w:tbl><w:tblPr><w:tblW w:w="${w * t.entetes.length}" w:type="dxa"/><w:tblBorders>${bord}</w:tblBorders></w:tblPr><w:tblGrid>${t.entetes.map(() => `<w:gridCol w:w="${w}"/>`).join("")}</w:tblGrid>${ligne(t.entetes, true)}${t.lignes.map((l) => ligne(l)).join("")}</w:tbl>`;
}

/**
 * Les modèles Word viennent d'une conversion PDF : sections en colonnes et sauts de section qui créent
 * des pages blanches et dispersent les blocs (signature sur une page à part). On remet un flux simple
 * sur une colonne, en gardant uniquement les vrais changements de page (saut de page après la page remplie).
 */
export function aplatirSections(xml: string): string {
  let res = "", last = 0, texte = false;
  const re = /<w:sectPr\b[\s\S]*?<\/w:sectPr>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(xml))) {
    const avant = xml.slice(last, m.index);
    if (/<w:t(?: [^>]*)?>[^<]*\S/.test(avant)) texte = true;
    const apres = m.index + m[0].length;
    if (xml.slice(apres).trimStart().startsWith("</w:body>")) {
      res += avant + m[0].replace(/<w:cols\b[^>]*\/>|<w:cols\b[\s\S]*?<\/w:cols>/, '<w:cols w:space="720"/>');
      last = apres; continue;
    }
    const type = /<w:type w:val="(\w+)"/.exec(m[0])?.[1] || "nextPage";
    res += avant + "<!--sect-->";
    const finP = xml.indexOf("</w:p>", apres);
    if (/Page$/.test(type) && texte && finP >= 0) { res += xml.slice(apres, finP + 6) + '<w:p><w:r><w:br w:type="page"/></w:r></w:p>'; last = finP + 6; texte = false; }
    else last = apres;
  }
  // Les grands espacements du convertisseur compensaient les colonnes : on les réduit pour tenir sur la page.
  return (res + xml.slice(last))
    // paragraphes vides qui ne portaient que le saut de section : supprimés (sinon grands blancs dans l'en-tête)
    .replace(/<w:p(?: [^>]*)?>(?:(?!<\/w:p>)[\s\S])*?<!--sect-->(?:(?!<\/w:p>)[\s\S])*?<\/w:p>/g, (p) => (/<w:t[ >]|<w:drawing|<w:br/.test(p) ? p.replace("<!--sect-->", "") : ""))
    .replace(/<!--sect-->/g, "")
    .replace(/w:(before|after)="(\d+)"/g, (t, k: string, v: string) => (+v > 240 ? `w:${k}="120"` : t))
    // lignes vides de calage (hauteur exacte) et ligne de tableau géante qui repoussait le pied en bas de page
    .replace(/w:line="(\d+)" w:lineRule="exact"/g, (t, v: string) => (+v > 300 ? 'w:line="200" w:lineRule="exact"' : t))
    .replace(/<w:trHeight w:hRule="exact" w:val="(\d+)"\/>/g, (_t, v: string) => `<w:trHeight w:hRule="atLeast" w:val="${Math.min(+v, 1400)}"/>`); // hauteur minimale : le texte des cellules n'est plus coupé
}

export async function remplirDocx(modele: ArrayBuffer | Uint8Array, valeurs: string[], entete: EnteteDocx, tab?: TableauDocx, extra: { cases?: number[]; images?: ImageDocx[]; remplacer?: [string, string][] } = {}): Promise<{ donnees: Uint8Array; restants: number; utilises: number }> {
  const zip = await JSZip.loadAsync(modele);
  const xml = aplatirSections(await zip.file("word/document.xml")!.async("string"));
  let n = 0;
  const out = xml.replace(/<w:p[ >][\s\S]*?<\/w:p>/g, (p) => paragraphe(p, () => valeurs[n++], entete));
  const m = new Medias(zip);
  let fin = out;
  if (tab) { const i = fin.indexOf(tab.apres); const j = i < 0 ? -1 : fin.indexOf("</w:p>", i); if (j >= 0) fin = fin.slice(0, j + 6) + tableau(tab, m) + fin.slice(j + 6); }
  // Cases à cocher du modèle = petites cellules encadrées vides (dans l'ordre du document)
  let k = -1;
  fin = fin.replace(/<w:tc><w:tcPr><w:tcW w:type="dxa" w:w="(\d+)"\/>((?:(?!<\/w:tcPr>).)*)<\/w:tcPr><w:p\/><\/w:tc>/g, (a, w: string, pr: string) => {
    if (+w >= 300 || !pr.includes("w:tcBorders")) return a;
    k++;
    return extra.cases?.includes(k) ? `<w:tc><w:tcPr><w:tcW w:type="dxa" w:w="${w}"/>${pr}</w:tcPr><w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="150" w:lineRule="exact"/><w:jc w:val="center"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:sz w:val="16"/></w:rPr><w:t>X</w:t></w:r></w:p></w:tc>` : a;
  });
  // Signatures / tampon : paragraphe ajouté juste après chaque libellé
  // (images d'un même libellé côte à côte, ex. signature + tampon, pour ne pas allonger la page)
  const groupes = new Map<string, ImageDocx[]>();
  for (const im of extra.images || []) if (im.octets) groupes.set(im.apres, [...(groupes.get(im.apres) || []), im]);
  for (const [apres, ims] of groupes) {
    let pos = 0;
    for (;;) {
      const i = fin.indexOf(apres, pos); if (i < 0) break;
      const j = fin.indexOf("</w:p>", i); if (j < 0) break;
      const r = ims.map((im) => m.run(im.octets!, im.largeur, im.hauteur)).join('<w:r><w:t xml:space="preserve">   </w:t></w:r>');
      const para = `<w:p><w:pPr><w:spacing w:before="0" w:after="0"/></w:pPr>${r}</w:p>`;
      fin = fin.slice(0, j + 6) + para + fin.slice(j + 6);
      pos = j + 6 + para.length;
    }
  }
  for (const [de, par] of extra.remplacer || []) if (par) fin = fin.split(esc(de)).join(esc(par));
  await m.finir();
  zip.file("word/document.xml", fin);
  return { donnees: await zip.generateAsync({ type: "uint8array" }), restants: valeurs.length - n, utilises: n };
}
