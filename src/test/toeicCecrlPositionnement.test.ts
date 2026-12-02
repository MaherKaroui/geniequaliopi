import { describe, expect, it } from "vitest";
import { generateDocumentById } from "@/lib/documentGenerator";
import { SAMPLE_ORGANISME, SAMPLE_FORMATIONS } from "@/lib/sampleData";
import { isTOEICFormation, toeicNotePositionnement } from "@/lib/toeicCecrlPositionnement";

const f = { ...SAMPLE_FORMATIONS[0], intitule: "Préparation à la certification TOEIC 4 compétences - Écouter, parler, lire et écrire", codeRNCP: "RS7229" };
const stagiaires = [
  { nom: "DUPONT", prenom: "Camille", civilite: "Mme", poste: "Assistante commerciale" },
  { nom: "MARTIN", prenom: "Hugo", civilite: "M." },
] as any[];

describe("Test de positionnement CECRL TOEIC (RS7229)", () => {
  it("reconnaît la formation par son intitulé ou son code RS", () => {
    expect(isTOEICFormation(f.intitule)).toBe(true);
    expect(isTOEICFormation("Anglais", "RS7229")).toBe(true);
    expect(isTOEICFormation("Anglais Professionnel – VTest", "RS6905")).toBe(false);
  });

  it("rend un test 4 compétences A1→C1 avec la table ETS", () => {
    const html = generateDocumentById("t", "test_positionnement_debut_stagiaire", { stagiaireIdx: 0 }, SAMPLE_ORGANISME, f, stagiaires);
    for (const s of ["Listening", "Reading", "Writing", "Speaking", "[A1]", "[C1]", "etsglobal.org", "Niveau CECRL", "Mapping the TOEIC tests on the CEFR"]) expect(html).toContain(s);
    const note = toeicNotePositionnement(stagiaires[0], 0);
    expect(html).toContain(`Total : ${Number.isInteger(note) ? note : String(note).replace(".", ",")} /10`);
  });

  it("reprend la même note dans la grille de niveaux", () => {
    const html = generateDocumentById("g", "grille_niveaux_positionnement", {}, SAMPLE_ORGANISME, f, stagiaires);
    const note = toeicNotePositionnement(stagiaires[1], 1);
    expect(html).toContain(`${Number.isInteger(note) ? note : String(note).replace(".", ",")} /10`);
  });
});
