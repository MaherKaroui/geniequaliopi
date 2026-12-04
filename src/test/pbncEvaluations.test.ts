import { describe, expect, it } from "vitest";
import { genPbncEvaluationBloc, genPbncSyntheseTitre, pbncBlocsParcours, pbncDateEvaluation, pbncParcours } from "@/lib/pbncEvaluations";
import { PBNC_BLOCS } from "@/lib/pbncReferentiel";
import { PBNC_FORMATIONS } from "@/lib/orientaFormations";
import { buildFullCatalog } from "@/lib/docCatalog";
import { contexte, planPieces } from "@/lib/izilearn/pieces";
import type { IzPayload } from "@/lib/izilearn/types";
import type { OrganismeInfo, StagiaireInfo } from "@/types/qualiopi";

const org = { nom: "ORGANISME TEST", siret: "12345678900011", nda: "11000000000", adresse: "1 rue de Paris", codePostal: "75001", ville: "Paris" } as OrganismeInfo;
const stagiaire = (prenom: string, nom: string): StagiaireInfo => ({ prenom, nom, civilite: "Mme", email: "", telephone: "", adresse: "", entreprise: "", dateNaissance: "" } as StagiaireInfo);
const passe = (titre: number) => ({ ...PBNC_FORMATIONS[titre], dateDebut: "2025-09-01", dateFin: "2026-03-27", formateur: "Paul DURAND" });
const people = [stagiaire("Ana", "LOPEZ"), stagiaire("Léa", "MARTIN"), stagiaire("Hugo", "PETIT")];

describe("Product Builder No-Code : évaluations par bloc", () => {
  it("reconnaît le titre complet et chaque bloc", () => {
    expect(PBNC_FORMATIONS.map(pbncParcours)).toEqual([0, 1, 2, 3, 4]);
    expect(pbncBlocsParcours(PBNC_FORMATIONS[0])).toEqual([1, 2, 3, 4]);
    expect(pbncParcours({ intitule: "RNCP41480BC03 – Développer un produit numérique avec des outils no-code", codeRNCP: "" })).toBe(3);
    expect(pbncParcours({ intitule: "Anglais", codeRNCP: "RS6905" })).toBeNull();
    expect(PBNC_BLOCS.flatMap((b) => b.competences).map((c) => c.code)).toEqual(Array.from({ length: 32 }, (_, k) => `C${k + 1}`));
  });

  it("rend une copie différente pour chaque stagiaire, stable à la ré-exportation", () => {
    const f = passe(2);
    const copies = people.map((_, i) => genPbncEvaluationBloc(org, f, people, i, 2));
    expect(new Set(copies).size).toBe(3);
    expect(genPbncEvaluationBloc(org, f, people, 1, 2)).toBe(copies[1]);
    const projets = copies.map((h) => h.match(/pour ([^<(]+) \(/)?.[1]);
    expect(new Set(projets).size).toBe(3);
    for (const h of copies) {
      expect(h).toContain("RNCP41480BC02");
      expect(h).toContain("14.5 – Un tableau de suivi");
      expect(h).toMatch(/Note du bloc :<\/strong> \d+(,5)? \/ 20/);
      expect(h).not.toContain("______ / 20");
    }
  });

  it("titre complet : 4 blocs datés dans le parcours et synthèse", () => {
    const f = passe(0);
    const dates = [1, 2, 3, 4].map((b) => pbncDateEvaluation(people[0], f, b)!.getTime());
    expect([...dates].sort((a, b) => a - b)).toEqual(dates);
    const h = genPbncSyntheseTitre(org, f, people, 0);
    expect(h).toContain("32 / 32");
    expect(h).toContain("RNCP41480BC04");
  });

  it("soutenance à venir : grille vierge, sans note", () => {
    const f = { ...PBNC_FORMATIONS[1], dateDebut: "2099-01-05", dateFin: "2099-03-27" };
    const h = genPbncEvaluationBloc(org, f, people, 0, 1);
    expect(h).toContain("______ / 20");
    expect(h).not.toContain("Note du bloc :</strong> 1");
  });

  it("dossier Qualiopi : une évaluation par bloc et la synthèse pour le titre", () => {
    const titre = buildFullCatalog([passe(0)], people, [], ["actions-formation"] as never).filter((d) => /pbnc/.test(d.template));
    expect(titre.length).toBe(3 * (5 + 4));
    const bloc = buildFullCatalog([passe(4)], people, [], ["actions-formation"] as never).filter((d) => /pbnc/.test(d.template));
    expect(bloc.map((d) => d.params?.bloc)).toEqual([4, 4, 4, 4, 4, 4]);
  });

  it("espace Orienta / IZILearn : pièces « Évaluations par bloc » par apprenant", () => {
    const p: IzPayload = {
      version: 1,
      source: { app: "orienta", url: "https://orienta-campus.lovable.app", orgId: "o", sessionId: "s" },
      organisme: { id: "o", nom: "ORGANISME TEST", siret: "12345678900011", nda: "11000000000", adresse: "1 rue de Paris", codePostal: "75001", ville: "Paris", email: "contact@organisme-test.fr", dirigeant: "Jean MARTIN" },
      formation: { id: "f", intitule: "Product Builder No-Code — titre complet (420 h)", code: "PBNC-420H", codeCertification: "RNCP41480", typeAction: "actions-formation", dureeHeures: 420, modules: [{ titre: "Module 1" }], blocs: [] },
      session: { id: "s", code: "S1", dateDebut: "2025-09-01", dateFin: "2026-03-27", modalite: "distanciel", formateur: "Paul DURAND" },
      creneaux: [],
      apprenants: [
        { inscriptionId: "e1", contactId: "c1", prenom: "Ana", nom: "LOPEZ", statut: "inscrit", signatures: [], connexions: [] },
        { inscriptionId: "e2", contactId: "c2", prenom: "Léa", nom: "MARTIN", statut: "inscrit", signatures: [], connexions: [] },
      ],
    };
    const pieces = planPieces(contexte(p)).filter((x) => x.categorie === "evaluation_bloc");
    expect(pieces.length).toBe(18);
    expect(pieces.every((x) => x.source === "document")).toBe(true);
    const [a, b] = [pieces.find((x) => x.id === "evaluation_bloc_0_b3")!, pieces.find((x) => x.id === "evaluation_bloc_1_b3")!].map((x) => x.rendre());
    expect(a).toContain("Ana LOPEZ");
    expect(b).toContain("Léa MARTIN");
    expect(a.replace(/Ana LOPEZ|LOPEZ|Ana/g, "")).not.toBe(b.replace(/Léa MARTIN|MARTIN|Léa/g, ""));
  });
});
