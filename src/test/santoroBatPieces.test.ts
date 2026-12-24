import { describe, it, expect } from "vitest";
import { generateDocumentById, getFullCatalog } from "@/lib/documentGenerator";

const org = (nom: string): any => ({
  nom, typesActions: ["actions-formation"], ville: "PARIS", adresse: "1 rue Test", codePostal: "75014",
  dirigeant: "Alex TEST", responsablePedagogique: "Alex TEST", referentHandicap: "Alex TEST", referentQualite: "Alex TEST",
  siret: "00000000000000", nda: "11000000000", dateMaj: "2026-02-03",
});
const formation: any = {
  intitule: "Communiquer en français dans les secteurs du social et du médico-social (niveau B1) (RS6674)",
  codeRNCP: "RS6674", duree: "30 heures (5 jours)", modalites: "presentiel", dateDebut: "2026-05-04", dateFin: "2026-06-12", formateur: "Sam FORMATEUR",
  prerequis: "- Niveau A2 acquis en langue française (CECRL) validé par un test de positionnement linguistique préalable.\n- Exercer ou viser un métier dans les secteurs social ou médico-social.\n- Maîtrise des savoirs de base en lecture et écriture de l'alphabet latin.",
};
const stagiaires: any[] = [
  { civilite: "Mme", prenom: "Lina", nom: "ESSAI", email: "lina@test.fr", diplome: "CAP, BEP (niveau 3)", dateDebutFormation: "2026-05-04", dateFinFormation: "2026-05-08" },
  { civilite: "M.", prenom: "Omar", nom: "PROBE", email: "omar@test.fr", diplome: "BAC (niveau 4)", dateDebutFormation: "2026-05-11", dateFinFormation: "2026-05-15" },
];
const dateLe = (html: string) => html.match(/LE : (\d{2}\/\d{2}\/\d{4})/)?.[1];

describe("SANTORO BAT : compte rendu d'échange téléphonique et attestation d'assiduité", () => {
  it("n'existent que pour SANTORO BAT", () => {
    const ids = (nom: string) => getFullCatalog(org(nom), formation, stagiaires).map((d) => d.template);
    expect(ids("SANTORO BAT").filter((t) => t === "compte_rendu_echange_telephonique")).toHaveLength(2);
    expect(ids("SANTORO BAT").filter((t) => t === "attestation_assiduite_stagiaire")).toHaveLength(2);
    expect(ids("AUTRE OF")).not.toContain("compte_rendu_echange_telephonique");
    expect(ids("AUTRE OF")).not.toContain("attestation_assiduite_stagiaire");
  });

  it("compte rendu : même date et mêmes réponses que l'évaluation des besoins, chaque prérequis validé, propre à chaque stagiaire", () => {
    const o = org("SANTORO BAT");
    const cr = stagiaires.map((_, si) => generateDocumentById("cr", "compte_rendu_echange_telephonique", { stagiaireIdx: si }, o, formation, stagiaires));
    stagiaires.forEach((s, si) => {
      const trame = generateDocumentById("t", "trame_eval_besoins_combine", { stagiaireIdx: si }, o, formation, stagiaires);
      const d = dateLe(trame);
      expect(d).toBeTruthy();
      expect(cr[si]).toContain(`Date de l'échange :</strong> ${d}`);
      expect(cr[si]).toContain(s.diplome);
      expect(cr[si]).toContain("Exercer ou viser un métier dans les secteurs social ou médico-social");
      expect(cr[si]).toContain("Maîtrise des savoirs de base en lecture et écriture de l'alphabet latin");
      expect(cr[si].match(/☒ Validé/g)).toHaveLength(3);
    });
    expect(cr[0]).not.toEqual(cr[1].replace(/Omar|PROBE/g, (m) => (m === "Omar" ? "Lina" : "ESSAI")));
  });

  it("attestation d'assiduité : jours du stagiaire, 100 %", () => {
    const html = generateDocumentById("a", "attestation_assiduite_stagiaire", { stagiaireIdx: 0 }, org("SANTORO BAT"), formation, stagiaires);
    expect(html).toContain("ATTESTATION D'ASSIDUITÉ");
    expect(html).toContain("100 %");
    expect(html).toContain("Lina ESSAI");
  });

  it("une seule signature : le cachet de l'organisme", () => {
    const o = org("SANTORO BAT");
    for (const id of ["compte_rendu_echange_telephonique", "attestation_assiduite_stagiaire"]) {
      const html = generateDocumentById("x", id, { stagiaireIdx: 0 }, o, formation, stagiaires);
      expect(html.match(/class="sig-label"/g)).toHaveLength(1);
      expect(html).toContain(`<p class="sig-label">Cachet de l'organisme</p>`);
      expect(html).not.toMatch(/représentant légal|Je soussigné/);
    }
  });
});
