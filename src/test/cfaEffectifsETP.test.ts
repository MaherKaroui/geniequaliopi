import { describe, expect, it } from "vitest";
import { getFullCatalog, generateDocumentById } from "@/lib/documentGenerator";
import { personnelDeclareCFA } from "@/lib/templatesCFAGapsAudit";
import { ORG_TEST, FORMATIONS_TEST, STAGIAIRES_TEST } from "./dossierAudit.harness";

const org = { ...ORG_TEST, typesActions: ["apprentissage" as const] };
const formations = [FORMATIONS_TEST.apprentissage];

describe("CFA — effectifs et ETP IND 17", () => {
  it("classe une seule pièce en CFA IND 17 et la génère par son identifiant", () => {
    const pieces = getFullCatalog(org, formations[0], STAGIAIRES_TEST).filter(p => p.template === "effectifs_etp_cfa");
    expect(pieces).toHaveLength(1);
    expect(pieces[0]).toMatchObject({ critere: 4, indicateur: 17 });
    const p = pieces[0];
    const html = generateDocumentById(p.id, p.template, p.params, org, formations[0], STAGIAIRES_TEST);
    expect(html).toContain("ETP affecté au CFA");
    expect(html).toContain("Paul TESTARD");
    expect(html).toContain("Situation au");
    expect(getFullCatalog(ORG_TEST, FORMATIONS_TEST["actions-formation"], STAGIAIRES_TEST).some(p => p.template === "effectifs_etp_cfa")).toBe(false);
  });

  it("ne compte pas plusieurs fois une personne qui cumule les affectations", () => {
    const personnes = personnelDeclareCFA(org, [...formations, formations[0]], [{ ...STAGIAIRES_TEST[0], formateur: " paul   TESTARD " }]);
    const paul = personnes.filter(p => p.nom.toLowerCase() === "paul testard");
    expect(paul).toHaveLength(1);
    expect(paul[0].affectations).toContain("Direction");
    expect(paul[0].affectations).toContain("Handicap");
    expect(paul[0].affectations.filter(a => a === `Formation : ${formations[0].intitule}`)).toHaveLength(1);
  });

  it("ne déduit ni statut ni ETP des rôles et des heures de formation", () => {
    const p = getFullCatalog(org, formations[0], STAGIAIRES_TEST).find(p => p.template === "effectifs_etp_cfa")!;
    const html = generateDocumentById(p.id, p.template, p.params, org, formations[0], STAGIAIRES_TEST);
    const doc = new DOMParser().parseFromString(html, "text/html");
    const table = Array.from(doc.querySelectorAll("table")).find(t => t.textContent?.includes("Personne / intervenant"))!;
    expect(table).toBeTruthy();
    const rows = Array.from(table.querySelectorAll("tbody tr"));
    expect(rows.length).toBeGreaterThan(0);
    for (const row of rows) {
      const cells = row.querySelectorAll("td");
      expect(cells[1].textContent).toBe("");
      expect(cells[3].textContent).toBe("");
      expect(cells[4].textContent).toBe("");
    }
  });
});