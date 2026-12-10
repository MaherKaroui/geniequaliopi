import { describe, it, expect } from "vitest";
import { planGotrm } from "@/lib/edofAuto/gotrm";
import { planningGotrmDocx } from "@/lib/edofAuto/gotrmCorrige";
import JSZip from "jszip";
import { readFileSync } from "node:fs";
const cand = (k: number) => ({ civilite: "M.", nom: `N${k}`, prenom: "P", numeroDossier: `D${k}` }) as never;
describe("GOTRM total 12", () => {
  it("affiche les 12 places dans le Word, avec les 3 noms saisis et 4 passages par jour", async () => {
    const s = { dateExamen: "2026-11-04", candidats: [0, 1, 2].map(cand) } as never;
    const ctx = { centre: { nom: "S", adresse: "", ville: "Alfortville" }, jury: [], gotrm: { dateOraux: "2026-11-02", dateEcrits: "2026-10-28", totalCandidats: 12 } } as never;
    const p = planGotrm(s, ctx);
    const doc = await planningGotrmDocx(readFileSync("public/edof-auto/gotrm/03_Planning_session.docx"), { p, s, ctx });
    const zip = await JSZip.loadAsync(doc);
    const xml = await zip.file("word/document.xml")!.async("string");
    const tables = [...xml.matchAll(/<w:tbl>.*?<\/w:tbl>/gs)].slice(1);
    expect(tables).toHaveLength(3);
    for (const table of tables) {
      expect(table[0].match(/<w:tr>/g)).toHaveLength(5);
      for (const time of ["7h40–8h00", "9h40–10h00", "12h40–13h00", "14h40–15h00"]) expect(table[0]).toContain(time);
    }
    for (const nom of ["N0 P", "N1 P", "N2 P"]) expect(tables[0][0]).toContain(nom);
    for (let k = 4; k <= 12; k++) expect(xml).toContain(`>Candidat ${k}<`);
    expect(xml).toContain("12 candidats");
    expect(xml).toContain("24 h d’oraux");
    expect(xml).toContain("17h00 à 18h00");
    expect(p.passages).toHaveLength(3);
  });
  it("3 saisis sur un planning de 12 : premiers créneaux du 02/11, délibération le 04/11 17h", () => {
    const s = { dateExamen: "2026-11-04", candidats: [0, 1, 2].map(cand) } as never;
    const p = planGotrm(s, { centre: { nom: "S", adresse: "", ville: "Alfortville" }, jury: [], gotrm: { dateOraux: "2026-11-02", dateEcrits: "2026-10-28", totalCandidats: 12 } } as never);
    expect(p.passages.map((x) => [x.date, x.debut])).toEqual([["2026-11-02", 480], ["2026-11-02", 600], ["2026-11-02", 780]]);
    expect(p.deliberation.debut).toBe(1020);
    expect(p.jFin).toBe("2026-11-04");
  });
});
