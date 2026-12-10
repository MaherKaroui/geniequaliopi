import { describe, it, expect } from "vitest";
import { lieuEpreuve, villeEpreuve } from "@/lib/edofAuto/gotrm";
const ctx = (adresse?: string) => ({ centre: { adresse: "29 rue Étienne Dolet, 94140 Alfortville", ville: "Alfortville" }, epreuve: { adresse } }) as never;
describe("lieu de l'examen GOTRM", () => {
  it("n'ajoute jamais la ville du centre à l'adresse d'examen", () => {
    expect(lieuEpreuve(ctx("183 avenue Georges Clemenceau, 92000 Nanterre"))).toBe("183 avenue Georges Clemenceau, 92000 Nanterre");
    expect(villeEpreuve(ctx("183 avenue Georges Clemenceau, 92000 Nanterre"))).toBe("Nanterre");
  });
  it("sans adresse d'examen, reprend le centre", () => {
    expect(lieuEpreuve(ctx())).toBe("29 rue Étienne Dolet, 94140 Alfortville");
    expect(villeEpreuve(ctx())).toBe("Alfortville");
  });
});
