import { describe, it, expect } from "vitest";
import { stagiairesCPF } from "@/lib/izilearn/pieces";
describe("IZILearn évaluation des besoins", () => {
  it("financement CPF automatique hors CFA", () => {
    expect(stagiairesCPF([{ financeur: "OPCO" }], "actions-formation")[0].financeur).toBe("CPF");
    expect(stagiairesCPF([{ financeur: "OPCO" }], "cfa")[0].financeur).toBe("OPCO");
  });
});
