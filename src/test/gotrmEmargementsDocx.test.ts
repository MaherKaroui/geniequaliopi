import { describe, expect, it } from "vitest";
import JSZip from "jszip";
import { regrouperEmargementsDocx } from "@/lib/edofAuto/gotrmDocx";

async function feuille(n: number) {
  const zip = new JSZip();
  zip.file("word/document.xml", `<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:body><w:p><w:r><w:t>Convocation commune</w:t></w:r></w:p><w:p><w:r><w:t>FEUILLE D'ÉMARGEMENT ${n}</w:t></w:r></w:p><w:p><w:r><w:t>Candidat ${n}</w:t><a:blip xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" r:embed="rIdGotrm1"/></w:r></w:p><w:sectPr/></w:body></w:document>`);
  zip.file("word/_rels/document.xml.rels", '<Relationships><Relationship Id="rIdGotrm1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/signature.png"/></Relationships>');
  zip.file("word/media/signature.png", new Uint8Array([n]));
  zip.file("[Content_Types].xml", '<Types><Default Extension="png" ContentType="image/png"/></Types>');
  zip.file("word/header1.xml", "En-tête du centre");
  return zip.generateAsync({ type: "uint8array" });
}

describe("émargements GOTRM regroupés", () => {
  it("conserve chaque candidat et sa propre signature sans répéter la convocation", async () => {
    const zip = await JSZip.loadAsync(await regrouperEmargementsDocx(await Promise.all([1, 2, 3].map(feuille))));
    const xml = await zip.file("word/document.xml")!.async("string");
    expect(xml.match(/Convocation commune/g)).toHaveLength(1);
    const rels = await zip.file("word/_rels/document.xml.rels")!.async("string");
    for (const n of [1, 2, 3]) {
      expect(xml).toContain(`Candidat ${n}`);
      const embeds = [...xml.matchAll(/r:embed="([^"]+)"/g)];
      const id = embeds[n - 1][1];
      const target = [...rels.matchAll(/<Relationship\b[^>]*\/>/g)].find((r) => r[0].includes(`Id="${id}"`))![0].match(/Target="([^"]+)"/)![1];
      expect(Array.from(await zip.file(`word/${target}`)!.async("uint8array"))).toEqual([n]);
    }
    expect(await zip.file("word/header1.xml")!.async("string")).toBe("En-tête du centre");
  });
  it("garde un document unique inchangé", async () => {
    const doc = await feuille(1);
    expect(await regrouperEmargementsDocx([doc])).toBe(doc);
  });
});