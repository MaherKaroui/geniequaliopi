import { describe, it, expect } from "vitest";
import { generateDocumentById } from "./documentGenerator";
import type { OrganismeInfo, FormationInfo, StagiaireInfo } from "@/types/qualiopi";

const org = { nom: "SANTORO BAT", ville: "Paris", dirigeant: "Dirigeant", responsablePedagogique: "Dirigeant" } as unknown as OrganismeInfo;
const formation = {
  intitule: "Communiquer en français dans les secteurs du social et du médico-social niveau B1 (RS6674)",
  codeRNCP: "RS6674",
  prerequis: "- Niveau A2 acquis en langue française (CECRL) validé par un test de positionnement linguistique préalable.",
  dateDebut: "2026-06-08", dateFin: "2026-06-12", modalites: "presentiel",
} as unknown as FormationInfo;
const base = { nom: "HOSEN", prenom: "Walid", civilite: "M.", email: "", telephone: "" } as unknown as StagiaireInfo;
const gen = (s: StagiaireInfo) => generateDocumentById("af_c2i4_compte_rendu_telephone_0", "compte_rendu_echange_telephonique", { stagiaireIdx: 0 }, org, formation, [s]);

describe("SANTORO BAT – compte rendu téléphonique RS6674", () => {
  it("n'affiche pas de bloc vide quand rien n'est saisi", () => {
    expect(gen(base)).not.toContain("Public allophone et niveau de départ");
  });
  it("reprend la pièce d'identité et n'invente aucun niveau CECRL", () => {
    const html = gen({ ...base, pieceIdentite: "Titre de séjour", nationalite: "Bangladaise", communeNaissance: "Shariatpur (Bangladesh)" } as StagiaireInfo);
    expect(html).toContain("Public allophone et niveau de départ");
    expect(html).toContain("Titre de séjour");
    expect(html).toContain("Shariatpur (Bangladesh)");
    expect(html).toContain("non consigné au dossier");
    expect(html).not.toContain("à compléter");
    expect(html).not.toMatch(/Niveau A2 (déclaré|atteint)/);
    expect(html).toContain("Non consigné");
  });
  it("affiche le niveau saisi et valide le prérequis", () => {
    const html = gen({ ...base, niveauCECRL: "A2", sourceNiveauCECRL: "Test du 01/06/2026", langueMaternelle: "Bengali" } as StagiaireInfo);
    expect(html).toContain("Niveau CECRL de départ : A2 (Test du 01/06/2026)");
    expect(html).toContain("Bengali");
    expect(html).not.toContain("Non consigné");
  });
});
