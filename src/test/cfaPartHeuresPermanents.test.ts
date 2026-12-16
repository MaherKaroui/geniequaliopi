import { describe, expect, it } from "vitest";
import { genPartHeuresPermanentsCFA, partHeuresPermanentsCFA } from "@/lib/templatesCFA2026";
import { ORG_TEST, FORMATIONS_TEST, STAGIAIRES_TEST } from "./dossierAudit.harness";

const f = FORMATIONS_TEST.apprentissage;

describe("IND 20 CFA — part des heures des permanents", () => {
  it("affiche 100 % pour le formateur unique déclaré permanent et 0 % pour les externes", () => {
    const formation = { ...f, formateur: "Formateur unique", statutFormateurCFA: "permanent" as const };
    expect(partHeuresPermanentsCFA(ORG_TEST, formation, STAGIAIRES_TEST).part).toBe(100);
    const doc = new DOMParser().parseFromString(genPartHeuresPermanentsCFA(ORG_TEST, formation, STAGIAIRES_TEST), "text/html");
    const table = Array.from(doc.querySelectorAll("table")).find(t => t.textContent?.includes("Part des heures"))!;
    expect(Array.from(table.querySelectorAll("tbody tr")).map(r => Array.from(r.querySelectorAll("td")).map(c => c.textContent))).toEqual([["Intervenants permanents", "100 %"], ["Intervenants externes", "0 %"], ["Total", "100 %"]]);
  });

  it("affiche 0 % pour le formateur unique déclaré externe, même s’il est aussi responsable", () => {
    expect(partHeuresPermanentsCFA(ORG_TEST, { ...f, formateur: ORG_TEST.responsablePedagogique, statutFormateurCFA: "externe" }, []).part).toBe(0);
  });

  it("ne transforme pas un formateur inconnu ou une absence de formateur en permanent", () => {
    expect(partHeuresPermanentsCFA(ORG_TEST, { ...f, formateur: "Formateur inconnu" }, []).part).toBeUndefined();
    expect(partHeuresPermanentsCFA(ORG_TEST, { ...f, formateur: "" }, []).intervenants).toHaveLength(0);
    expect(partHeuresPermanentsCFA(ORG_TEST, { ...f, formateur: "" }, []).part).toBeUndefined();
  });

  it("reprend le formateur saisi sans ajouter les formateurs cachés des fiches apprentis", () => {
    const resultat = partHeuresPermanentsCFA(ORG_TEST, { ...f, formateur: "  Paul   TESTARD  " }, [{ ...STAGIAIRES_TEST[0], formateur: "Autre formateur" }]);
    expect(resultat.intervenants).toEqual([{ nom: "Paul TESTARD", statut: "permanent" }]);
    expect(resultat.part).toBe(100);
  });

  it("reprend une part déclarée sans la déduire du nombre d’intervenants", () => {
    const formation = { ...f, formateur: "", partHeuresPermanentsCFA: "75,5" };
    const stagiaires = [{ ...STAGIAIRES_TEST[0], formateur: "Paul TESTARD" }, { ...STAGIAIRES_TEST[0], formateur: "Autre formateur" }];
    expect(partHeuresPermanentsCFA(ORG_TEST, formation, stagiaires).part).toBe(75.5);
    expect(genPartHeuresPermanentsCFA(ORG_TEST, formation, stagiaires)).toContain("24,5 %");
    expect(partHeuresPermanentsCFA(ORG_TEST, { ...formation, partHeuresPermanentsCFA: "" }, stagiaires).part).toBeUndefined();
  });

  it("ne remplace pas une saisie invalide par 100 %", () => {
    expect(partHeuresPermanentsCFA(ORG_TEST, { ...f, partHeuresPermanentsCFA: "101" }, []).part).toBeUndefined();
    expect(partHeuresPermanentsCFA(ORG_TEST, { ...f, partHeuresPermanentsCFA: "-1" }, []).invalide).toBe(true);
  });
});