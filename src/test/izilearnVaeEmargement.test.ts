import { describe, expect, it } from "vitest";
import { contexte, planPieces } from "@/lib/izilearn/pieces";
import type { IzPayload } from "@/lib/izilearn/types";

describe("VAE × IZILearn : feuille d'émargement", () => {
  it("ajoute la même feuille d'émargement que les actions de formation, avec les signatures IZILearn", () => {
    const p: IzPayload = {
      version: 1, source: { app: "izilearn", url: "http://localhost:8080", orgId: "test", sessionId: "test" },
      organisme: { id: "test", nom: "Centre TEST" },
      formation: { id: "test", intitule: "Accompagnement VAE – Titre pro (RNCP37123)", codeRNCP: "RNCP37123", typeAction: "vae", modules: [], blocs: [] },
      session: { id: "test", dateDebut: "2020-01-06", dateFin: "2020-01-06", modalite: "presentiel" },
      creneaux: [
        { id: "m", debut: "2020-01-06T09:00:00", fin: "2020-01-06T12:30:00", demiJournee: "matin", mode: "presentiel" },
        { id: "a", debut: "2020-01-06T13:30:00", fin: "2020-01-06T17:00:00", demiJournee: "apres_midi", mode: "presentiel" },
      ],
      apprenants: [{ inscriptionId: "test", contactId: "test", prenom: "Camille", nom: "TEST", statut: "inscrit", connexions: [], signatures: [{ slotId: "m", statut: "present", signeLe: "2020-01-06T09:02:00", svg: "<svg xmlns='http://www.w3.org/2000/svg'/>" }] }],
    } as IzPayload;
    const pieces = planPieces(contexte(p));
    expect(pieces.some((x) => x.categorie === "vae")).toBe(true);
    const em = pieces.find((x) => x.id === "emargement_0");
    if (!em) throw new Error("Émargement absent en VAE");
    expect(em.source).toBe("izilearn");
    const doc = new DOMParser().parseFromString(em.rendre(), "text/html");
    expect(doc.body.textContent).toContain("FEUILLE D'ÉMARGEMENT");
    expect(doc.body.textContent).toContain("signé le 06/01/2020 à 09:02");
    expect(doc.querySelectorAll("table tr")).toHaveLength(3);
  });
});
