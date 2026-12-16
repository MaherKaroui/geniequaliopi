import { describe, expect, it } from "vitest";
import { buildFullCatalog } from "@/lib/docCatalog";
import { generateDocumentById } from "@/lib/documentGenerator";
import { SAMPLE_ORGANISME, SAMPLE_FORMATIONS, SAMPLE_STAGIAIRES } from "@/lib/sampleData";

describe("Mission 2 — plan de prospection des employeurs", () => {
  it("remplace le relevé d'appels vierge, uniquement dans le dossier Mission 2 CFA", () => {
    const cfa = buildFullCatalog(SAMPLE_FORMATIONS, [], [], ["apprentissage"]);
    expect(cfa.some((d) => d.template === "releve_appels_employeurs_cfa")).toBe(false);
    const entries = cfa.filter((d) => d.template === "plan_prospection_employeurs_cfa");
    expect(entries).toHaveLength(1);
    expect(entries[0].params?.folder).toBe("14_MISSIONS_CFA/Mission_2_Recherche_Employeur");
    expect(buildFullCatalog(SAMPLE_FORMATIONS, [], [], ["actions-formation"]).some((d) => d.template === "plan_prospection_employeurs_cfa")).toBe(false);
  });

  it("date les actions d'après la session, sans appel, numéro ni durée inventés", () => {
    const f = { ...SAMPLE_FORMATIONS[0], dateDebut: "2025-09-01", dateFin: "2026-06-30" };
    const html = generateDocumentById("cfa_mission2_plan_prospection_employeurs", "plan_prospection_employeurs_cfa", {}, SAMPLE_ORGANISME, f, SAMPLE_STAGIAIRES);
    const texte = new DOMParser().parseFromString(html, "text/html").body.textContent || "";
    expect(texte).toContain("PLAN DE PROSPECTION DES EMPLOYEURS");
    expect(texte).toContain("03/06/2025"); // première campagne : 90 jours avant la rentrée
    expect(texte).toContain("30/11/2025"); // fin du délai de trois mois sans contrat
    expect(texte).toContain(f.intitule);
    expect(texte).toContain("Échue");
    expect(texte).not.toMatch(/Ringover|N° appelé|Durée de l'appel/);
  });
});
