import { describe, expect, it } from "vitest";
import { contexte, planPieces } from "@/lib/izilearn/pieces";
import type { IzPayload } from "@/lib/izilearn/types";

const apprenant = (prenom: string, nom: string) => ({ prenom, nom, inscriptionId: nom, contactId: nom, signatures: [], connexions: [] });
const payload = {
  source: { orgId: "o", sessionId: "s" },
  organisme: { nom: "Centre" },
  formation: { intitule: "Préparation à la certification TOEIC 4 compétences - Écouter, parler, lire et écrire", codeRNCP: "RS7229", typeAction: "actions-formation", modules: [], blocs: [] },
  session: { dateDebut: "2026-01-05", dateFin: "2026-01-09", modalite: "presentiel" },
  creneaux: [],
  apprenants: [apprenant("Camille", "DUPONT"), apprenant("Hugo", "MARTIN"), apprenant("Inès", "BERNARD")],
} as unknown as IzPayload;

const qcms = () => planPieces(contexte(payload)).filter((p) => p.categorie === "exercices");
const cochees = (html: string) => [...html.matchAll(/☒ <strong>([^<]*)<\/strong>/g)].map((m) => m[1]);

describe("QCM d'évaluation IZILearn", () => {
  it("contient 10 questions par QCM", () => {
    const html = qcms()[0].rendre();
    expect(html).toContain("<strong>10. ");
    expect(html).not.toContain("<strong>11. ");
    expect(cochees(html)).toHaveLength(10);
  });

  it("coche des réponses différentes pour chaque stagiaire et chaque QCM", () => {
    const pieces = qcms();
    const parStagiaire = [0, 1, 2].map((i) => cochees(pieces.find((p) => p.apprenantIdx === i)!.rendre()).join("|"));
    expect(new Set(parStagiaire).size).toBe(3);
    const camille = pieces.filter((p) => p.apprenantIdx === 0).map((p) => p.rendre());
    expect(camille.length).toBeGreaterThan(1);
    expect(cochees(camille[0]).join("|")).not.toBe(cochees(camille[1]).join("|"));
  });

  it("donne le même QCM à chaque génération pour un même stagiaire", () => {
    expect(qcms()[0].rendre().replace(/\d{2}\/\d{2}\/\d{4}/g, "")).toBe(qcms()[0].rendre().replace(/\d{2}\/\d{2}\/\d{4}/g, ""));
  });
});
