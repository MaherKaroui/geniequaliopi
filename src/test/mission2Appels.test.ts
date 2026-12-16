import { describe, expect, it } from "vitest";
import { buildFullCatalog } from "@/lib/docCatalog";
import { generateDocumentById } from "@/lib/documentGenerator";
import { SAMPLE_ORGANISME, SAMPLE_FORMATIONS, SAMPLE_STAGIAIRES } from "@/lib/sampleData";

describe("Mission 2 — relevé d'appels aux employeurs", () => {
  it("classe le relevé uniquement dans le dossier Mission 2 CFA", () => {
    const cfa = buildFullCatalog(SAMPLE_FORMATIONS, [], [], ["apprentissage"]);
    const entries = cfa.filter((d) => d.template === "releve_appels_employeurs_cfa");
    expect(entries).toHaveLength(1);
    expect(entries[0].params?.folder).toBe("14_MISSIONS_CFA/Mission_2_Recherche_Employeur");
    expect(buildFullCatalog(SAMPLE_FORMATIONS, [], [], ["actions-formation"]).some((d) => d.template === "releve_appels_employeurs_cfa")).toBe(false);
  });

  it("ne transforme pas les données des stagiaires en appels ou résultats", () => {
    const html = generateDocumentById("cfa_mission2_releve_appels_employeurs", "releve_appels_employeurs_cfa", {}, SAMPLE_ORGANISME, SAMPLE_FORMATIONS[0], SAMPLE_STAGIAIRES);
    const doc = new DOMParser().parseFromString(html, "text/html");
    const rows = Array.from(doc.querySelectorAll("table tr")).filter((r) => r.querySelectorAll("td").length === 8);
    expect(rows).toHaveLength(8);
    for (const row of rows) {
      for (const cell of row.querySelectorAll("td")) expect(cell.textContent?.trim()).toBe("");
    }
  });
});