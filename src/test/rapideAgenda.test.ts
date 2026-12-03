import { describe, expect, it } from "vitest";
import { packDocsPour } from "@/pages/GenerationRapide";
import { SAMPLE_FORMATIONS, SAMPLE_ORGANISME } from "@/lib/sampleData";

describe("Agenda dans le pack rapide", () => {
  it("inclut l’agenda IND 17 pour une formation en ligne", () => {
    const agenda = packDocsPour(SAMPLE_ORGANISME, { ...SAMPLE_FORMATIONS[0], modalites: "en ligne" }).find(d => d.key === "agenda");
    expect(agenda).toMatchObject({ template: "agenda_formation", folder: "Critere_4/Indicateur_17", perStagiaire: true });
  });
  it("exclut l’agenda pour une formation en présentiel ou mixte", () => {
    for (const modalites of ["Présentiel", "Mixte", "Hybride"]) {
      expect(packDocsPour(SAMPLE_ORGANISME, { ...SAMPLE_FORMATIONS[0], modalites }).some(d => d.key === "agenda")).toBe(false);
    }
  });
});