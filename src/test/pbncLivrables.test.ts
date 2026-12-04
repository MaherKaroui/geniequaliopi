import { describe, it, expect } from "vitest";
import { genPbncLivrables } from "@/lib/pbncLivrables";

const o: any = { nom: "OF TEST", siret: "1", nda: "1" };
const f: any = { intitule: "Product Builder No-Code", codeRNCP: "RNCP41480", dateDebut: "2025-01-06", dateFin: "2025-06-27", formateur: "Jean Dupont" };
const st: any[] = [{ nom: "MARTIN", prenom: "Paul" }, { nom: "DURAND", prenom: "Lina" }];

describe("livrables PBNC", () => {
  it("chaque stagiaire a un projet différent", () => {
    const a = genPbncLivrables(o, f, st, 0, 1), b = genPbncLivrables(o, f, st, 1, 1);
    expect(a).toContain("Livrable 6");
    expect(a).not.toEqual(b);
  });
  it("blocs 1 à 4 : tous les livrables rédigés et différents entre 13 stagiaires", () => {
    const many: any[] = Array.from({ length: 13 }, (_, i) => ({ nom: `NOM${i}`, prenom: `P${i}` }));
    for (const b of [1, 2, 3, 4]) {
      const hs = many.map((_, i) => genPbncLivrables(o, f, many, i, b).replace(/NOM\d+|P\d+/g, ""));
      expect(new Set(hs).size).toBe(13);
      expect(hs[0].match(/Objet du document/g)?.length).toBe([6, 4, 3, 5][b - 1]);
    }
  });
  it("chaque livrable est un document rédigé complet", () => {
    const h = genPbncLivrables(o, f, st, 0, 2);
    expect(h.match(/Objet du document/g)?.length).toBe(4);
    expect(h).toContain("En tant que");
  });
  it("trame vierge avant la remise", () => {
    const h = genPbncLivrables(o, { ...f, dateDebut: "2099-01-05", dateFin: "2099-06-26" }, st, 0, 1);
    expect(h).toContain("Livrables à produire");
  });
});
