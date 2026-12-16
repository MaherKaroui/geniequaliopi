import { describe, expect, it } from "vitest";
import { getFullCatalog, generateDocumentById } from "@/lib/documentGenerator";
import { personnelDeclareCFA } from "@/lib/templatesCFAGapsAudit";
import { calculETPCFA, synthesePersonnelCFA } from "@/lib/cfaPersonnel";
import { ORG_TEST, FORMATIONS_TEST, STAGIAIRES_TEST } from "./dossierAudit.harness";

const org = { ...ORG_TEST, typesActions: ["apprentissage" as const] };
const formations = [FORMATIONS_TEST.apprentissage];

describe("CFA — effectifs et ETP IND 17", () => {
  it("calcule les ETP depuis les heures déclarées et la part CFA, sans valeur par défaut", () => {
    expect(calculETPCFA({ nom: "Paul", heuresHebdo: "17,5", referenceHebdo: "35", partCFA: "60" })).toEqual({ total: 0.5, cfa: 0.3 });
    expect(calculETPCFA({ nom: "Paul" })).toEqual({ total: undefined, cfa: undefined });
    expect(calculETPCFA({ nom: "Paul", heuresHebdo: "0", referenceHebdo: "35", partCFA: "0" })).toEqual({ total: 0, cfa: 0 });
  });

  it("ne publie pas de quotité incohérente", () => {
    expect(calculETPCFA({ nom: "Paul", heuresHebdo: "40", referenceHebdo: "35", partCFA: "100" }).total).toBeUndefined();
    expect(calculETPCFA({ nom: "Paul", heuresHebdo: "35", referenceHebdo: "0", partCFA: "100" }).total).toBeUndefined();
    expect(calculETPCFA({ nom: "Paul", heuresHebdo: "35", referenceHebdo: "35", partCFA: "120" })).toEqual({ total: 1, cfa: undefined });
  });

  it("dédoublonne les déclarations et calcule la synthèse sans masquer une quotité manquante", () => {
    const personnes = personnelDeclareCFA({ ...org, personnelCFA: [
      { nom: "Paul TESTARD", statut: "Salariés CDI", heuresHebdo: "17.5", referenceHebdo: "35", partCFA: "60" },
      { nom: " paul   TESTARD ", statut: "Salariés CDI", heuresHebdo: "35", referenceHebdo: "35", partCFA: "100" },
      { nom: "Autre intervenant", statut: "Salariés CDI" },
    ] }, formations, STAGIAIRES_TEST);
    const paul = personnes.find(p => p.nom === "Paul TESTARD")!;
    expect(paul).toMatchObject({ statut: "Salariés CDI", total: 0.5, cfa: 0.3 });
    expect(synthesePersonnelCFA(personnes).find(p => p.statut === "Salariés CDI")).toEqual({ statut: "Salariés CDI", effectif: 2, total: undefined, cfa: undefined });
    expect(synthesePersonnelCFA([paul]).find(p => p.statut === "Salariés CDI")).toEqual({ statut: "Salariés CDI", effectif: 1, total: 0.5, cfa: 0.3 });
  });

  it("reprend les dates de formation et les quotités déclarées dans le document", () => {
    const o = { ...org, personnelCFA: [{ nom: "Paul TESTARD", statut: "Salariés CDI", heuresHebdo: "17.5", referenceHebdo: "35", partCFA: "60" }] };
    const f = { ...formations[0], dateDebut: "2026-10-28", dateFin: "2026-11-04" };
    const p = getFullCatalog(o, f, STAGIAIRES_TEST).find(p => p.template === "effectifs_etp_cfa")!;
    const html = generateDocumentById(p.id, p.template, p.params, o, f, STAGIAIRES_TEST);
    expect(html).toContain("28 octobre 2026");
    expect(html).toContain("4 novembre 2026");
    const doc = new DOMParser().parseFromString(html, "text/html");
    const table = Array.from(doc.querySelectorAll("table")).find(t => t.textContent?.includes("Personne / intervenant"))!;
    const row = Array.from(table.querySelectorAll("tbody tr")).find(r => r.querySelector("td")?.textContent === "Paul TESTARD")!;
    expect(Array.from(row.querySelectorAll("td")).map(c => c.textContent)).toEqual(["Paul TESTARD", "Salariés CDI", expect.any(String), "0,50", "0,30"]);
  });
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