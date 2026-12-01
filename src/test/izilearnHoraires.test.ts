import { describe, expect, it } from "vitest";
import { contexte, planPieces } from "@/lib/izilearn/pieces";
import { planningCreneaux } from "@/lib/izilearn/horaires";
import { horairesSessionTexte } from "@/lib/sessionTextes";
import { parseDuree } from "@/lib/sampleData";
import type { IzPayload, IzSlot } from "@/lib/izilearn/types";

/** Jours à 5 h : 09h00–12h30 puis 13h30–15h00. */
const jour5h = (j: string, mode = "distanciel"): IzSlot[] => [
  { id: `${j}m`, debut: `${j}T09:00:00`, fin: `${j}T12:30:00`, demiJournee: "matin", mode },
  { id: `${j}a`, debut: `${j}T13:30:00`, fin: `${j}T15:00:00`, demiJournee: "apres_midi", mode },
];

const payload = (creneaux: IzSlot[]): IzPayload => ({
  version: 1, source: { app: "izilearn", url: "http://localhost:8080", orgId: "t", sessionId: "t" },
  organisme: { id: "t", nom: "Centre TEST" },
  formation: { id: "t", intitule: "Projet", typeAction: "actions-formation", dureeHeures: 35, modules: [], blocs: [] },
  session: { id: "t", dateDebut: "2020-01-06", dateFin: "2020-01-08", modalite: "distanciel" },
  creneaux,
  apprenants: [{ inscriptionId: "e", contactId: "c", prenom: "Camille", nom: "TEST", statut: "termine", heuresPrevues: 15, connexions: [], signatures: [] }],
});

describe("Heures par jour modifiées dans la session IZILearn", () => {
  const creneaux = ["2020-01-06", "2020-01-07", "2020-01-08"].flatMap((j) => jour5h(j));

  it("calcule durée, jours et journée type depuis les créneaux", () => {
    expect(planningCreneaux(creneaux)).toEqual({
      totalHeures: 15, jours: 3,
      horaires: { blocs: [{ label: "Matin", horaire: "09h00 – 12h30" }, { label: "Après-midi", horaire: "13h30 – 15h00" }], heuresParJour: 5, variable: false },
    });
  });

  it("la durée et les horaires des pièces suivent la session, pas la fiche formation", () => {
    const { f } = contexte(payload(creneaux));
    expect(f.duree).toBe("15 heures (3 jours)");
    expect(horairesSessionTexte(f)).toContain("09h00 – 12h30 et 13h30 – 15h00 (5 h/jour)");
  });

  it("le relevé de connexion reprend chaque jour ses créneaux et totalise environ 5 h", () => {
    const cx = contexte(payload(creneaux));
    const piece = planPieces(cx).find((x) => x.categorie === "connexion");
    if (!piece) throw new Error("Relevé de connexion absent");
    const doc = new DOMParser().parseFromString(piece.rendre(), "text/html");
    const txt = doc.body.textContent || "";
    expect(txt).not.toMatch(/1[67]h\d\d/); // plus d'après-midi jusqu'à 17 h
    const durees = [...doc.querySelectorAll("td")].map((td) => (td.textContent || "").trim().match(/^(\d+)h(\d\d)min$/)).filter(Boolean)
      .map((m) => +m![1] * 60 + +m![2]);
    expect(durees).toHaveLength(3);
    for (const d of durees) expect(Math.abs(d - 300)).toBeLessThanOrEqual(16);
  });

  it("journées inégales : journée la plus fréquente, signalée comme variable", () => {
    const mixte = [...jour5h("2020-01-06"), ...jour5h("2020-01-07"),
      { id: "x", debut: "2020-01-08T09:00:00", fin: "2020-01-08T12:30:00", demiJournee: "matin", mode: "distanciel" } as IzSlot];
    const { f } = contexte(payload(mixte));
    expect(f.duree).toBe("13,5 heures (3 jours)");
    expect(parseDuree(f.duree).totalHours).toBe(13.5);
    expect(horairesSessionTexte(f)).toContain("(5 h/jour en général, selon le planning de la session)");
  });
});
