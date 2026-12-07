import { describe, expect, it } from "vitest";
import { contexte, planPieces } from "@/lib/izilearn/pieces";
import { isBarberRS7121 } from "@/lib/izilearn/besoinsRS7121";
import type { IzApprenant, IzPayload } from "@/lib/izilearn/types";

const apprenant = (i: number, civilite: "M." | "Mme" = "M."): IzApprenant => ({
  inscriptionId: `e${i}`, contactId: `c${i}`, civilite, prenom: `Prenom${i}`, nom: `NOM${i}`,
  email: `a${i}@exemple.fr`, statut: "inscrit", signatures: [], connexions: [],
});

function payload(intitule: string, code?: string): IzPayload {
  return {
    version: 1,
    source: { app: "izilearn", url: "http://localhost:5173", orgId: "o", sessionId: "s" },
    organisme: { id: "o", nom: "ORGANISME TEST", siret: "12345678900011", nda: "93000000000", adresse: "1 rue du Port", codePostal: "13008", ville: "Marseille", email: "c@o.fr", dirigeant: "Jean MARTIN" },
    formation: { id: "f", intitule, codeCertification: code, typeAction: "actions-formation", objectifs: "Tailler\nRaser", dureeHeures: 21, tarif: "1 650 €", modules: [], blocs: [] },
    session: { id: "s", code: "S1", dateDebut: "2026-12-14", dateFin: "2026-12-16", modalite: "presentiel", formateur: "Jean MARTIN", lieu: "24 rue Albert 1er, 17000 La Rochelle" },
    creneaux: [],
    apprenants: [apprenant(1), apprenant(2, "Mme"), apprenant(3)],
  } as unknown as IzPayload;
}

describe("IZILearn — grille d'analyse des besoins Barber RS7121", () => {
  it("reconnaît le RS7121 par le code ou l'intitulé, jamais une autre formation", () => {
    expect(isBarberRS7121({ codeRNCP: "RS7121", intitule: "Barber" })).toBe(true);
    expect(isBarberRS7121({ intitule: "Formation Barber RS 7121" })).toBe(true);
    expect(isBarberRS7121({ codeRNCP: "RS7650", intitule: "Cils" })).toBe(false);
  });

  it("chaque stagiaire reçoit la grille complète, avec un profil propre", () => {
    const pieces = planPieces(contexte(payload("Formation Barber : taille, entretien, rasage de barbe et de moustache (RS7121)", "RS7121")))
      .filter((x) => x.categorie === "besoins");
    expect(pieces).toHaveLength(3);
    const html = pieces.map((p) => p.rendre());
    for (const h of html) {
      expect(h).toContain("Grille d'analyse des besoins du stagiaire");
      for (const t of ["Identification", "Situation professionnelle et prérequis", "Projet et objectifs", "Positionnement des acquis", "Mini-quiz", "Contraintes pratiques", "Handicap et besoins spécifiques", "Synthèse et décision"]) expect(h).toContain(t);
      expect(h).toContain("/ 21");
      expect(h).toContain("☒ Admis");
      expect(h).not.toContain("FORMAIKA");
    }
    expect(new Set(html.map((h) => /Décrivez votre projet[\s\S]*?<\/tr>/.exec(h)?.[0])).size).toBe(3);
  });

  it("les autres formations gardent l'évaluation des besoins habituelle", () => {
    const piece = planPieces(contexte(payload("Gérer un projet digital"))).find((x) => x.id === "besoins_0");
    expect(piece?.rendre()).toContain("PARTIE APPRENANT");
  });
});
