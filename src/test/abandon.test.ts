import { describe, it, expect } from "vitest";
import { getFullCatalog, generateDocumentById } from "@/lib/documentGenerator";
import { mailsStagiaire } from "@/lib/mails/mailsAutomatiques";
import { SAMPLE_ORGANISME } from "@/lib/sampleData";
import type { FormationInfo, OrganismeInfo, StagiaireInfo } from "@/types/qualiopi";

const org = { ...SAMPLE_ORGANISME, typesActions: ["apprentissage"], email: "cfa@exemple.fr", responsablePedagogique: "Paul RESP" } as OrganismeInfo;
const f = {
  intitule: "Enseignant de la conduite et de la sécurité routière (ECSR)", codeRNCP: "RNCP35329",
  duree: "1190 heures (910 h en CFA + 280 h en entreprise)", rythmeAlternance: "910 h en CFA / 280 h en entreprise",
  dateDebut: "2025-09-25", dateFin: "2026-09-24", modalites: "presentiel", formateur: "Formateur TEST",
} as FormationInfo;
const base = { civilite: "M.", email: "a@b.fr", telephone: "", poste: "", dateNaissance: "", entreprise: "AUTO ECOLE TEST", dateDebutFormation: "2025-09-25", dateFinFormation: "2026-09-24" };
const apprentis = [
  { ...base, nom: "SORTI", prenom: "Kevin", abandon: { date: "2026-01-16", motif: "initiative_apprenti" } },
  { ...base, nom: "REORIENTE", prenom: "Lhocin", abandon: { date: "2026-02-13", motif: "reorientation", precision: "vers le commerce" } },
  { ...base, nom: "PRESENT", prenom: "Ali" },
] as StagiaireInfo[];

describe("Abandon saisi dans le formulaire stagiaire", () => {
  const cat = getFullCatalog(org, f, apprentis);
  const de = (si: number, t: string) => cat.filter((d) => d.template === t && d.params?.stagiaireIdx === si);

  it("génère les pièces d'abandon et retire examen blanc et test de fin pour les sortants", () => {
    for (const t of ["abandon_fiche", "abandon_cr_entretien", "abandon_suite"]) {
      expect(de(0, t)).toHaveLength(1);
      expect(de(1, t)).toHaveLength(1);
      expect(de(2, t)).toHaveLength(0);
    }
    expect(de(0, "examen_blanc_cfa_stagiaire")).toHaveLength(0);
    expect(de(2, "examen_blanc_cfa_stagiaire")).toHaveLength(1);
    const suite0 = generateDocumentById("x", "abandon_suite", { stagiaireIdx: 0 }, org, f, apprentis);
    expect(suite0).toContain("L.6222-18-2");
    const suite1 = generateDocumentById("x", "abandon_suite", { stagiaireIdx: 1 }, org, f, apprentis);
    expect(suite1).toContain("RÉORIENTATION");
    expect(generateDocumentById("x", "abandon_fiche", { stagiaireIdx: 0 }, org, f, apprentis)).toContain("16/01/2026");
  });

  it("borne les mails à la date de sortie et ajoute les mails d'abandon", () => {
    const m = mailsStagiaire(org, f, apprentis[0], "apprentissage", new Date(2026, 11, 11));
    const cles = m.map((x) => x.key);
    expect(cles).toEqual(expect.arrayContaining(["abandon_entreprise", "abandon_entretien", "abandon_documents"]));
    expect(cles).not.toContain("cfa_examen");
    expect(cles).not.toContain("cfa_fin");
    const limite = new Date(2026, 0, 16 + 7).getTime();
    for (const x of m) for (const msg of x.messages) expect(msg.date.getTime()).toBeLessThanOrEqual(limite);
  });

  it("ne remplit pas un exercice prévu après la sortie", () => {
    const ex = de(0, "exercices_cfa_stagiaire").map((d) => generateDocumentById(d.id, d.template, d.params, org, f, apprentis));
    expect(ex.some((h) => h.includes("Exercice non réalisé"))).toBe(true);
  });
});
