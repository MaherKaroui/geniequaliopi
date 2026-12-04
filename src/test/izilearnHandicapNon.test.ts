import { describe, expect, it } from "vitest";
import { contexte, planPieces } from "@/lib/izilearn/pieces";
import { generateDocumentById } from "@/lib/documentGenerator";
import type { IzApprenant, IzPayload, IzSlot } from "@/lib/izilearn/types";

function creneaux(debut: string, nbJours: number): IzSlot[] {
  const out: IzSlot[] = [];
  const d = new Date(`${debut}T00:00:00`);
  while (out.length < nbJours * 2) {
    if (d.getDay() !== 0 && d.getDay() !== 6) {
      const j = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      out.push({ id: `${j}-m`, debut: `${j}T09:00:00`, fin: `${j}T12:30:00`, demiJournee: "matin", mode: "presentiel" });
      out.push({ id: `${j}-a`, debut: `${j}T13:30:00`, fin: `${j}T17:00:00`, demiJournee: "apres_midi", mode: "presentiel" });
    }
    d.setDate(d.getDate() + 1);
  }
  return out;
}

const apprenant = (i: number, extra: Partial<IzApprenant> = {}): IzApprenant => ({
  inscriptionId: `e${i}`, contactId: `c${i}`, civilite: "M.", prenom: `Prenom${i}`, nom: `NOM${i}`,
  email: `a${i}@exemple.fr`, statut: "inscrit", signatures: [], connexions: [], ...extra,
});

function payload(extra: Partial<IzApprenant> = {}): IzPayload {
  const slots = creneaux("2026-09-07", 3);
  const fin = slots[slots.length - 1].debut.slice(0, 10);
  return {
    version: 1,
    source: { app: "izilearn", url: "http://localhost:5173", orgId: "o", sessionId: "s" },
    organisme: { id: "o", nom: "ORGANISME TEST", siret: "12345678900011", nda: "11000000000", adresse: "1 rue de Paris", codePostal: "75001", ville: "Paris", email: "c@o.fr", dirigeant: "Jean MARTIN", referentHandicap: "Sophie DUPONT" },
    formation: { id: "f", intitule: "Gérer un projet digital", typeAction: "actions-formation", objectifs: "Cadrer un projet\nPiloter le planning", dureeHeures: 21, tarif: "1 500 €", modules: [], blocs: [] },
    session: { id: "s", code: "S1", dateDebut: "2026-09-07", dateFin: fin, modalite: "presentiel", formateur: "Paul DURAND" },
    creneaux: slots,
    apprenants: [apprenant(1, { entreprise: { nom: "ACME" }, ...extra })],
  };
}

const renduBesoins = (p: IzPayload) => planPieces(contexte(p)).find((x) => x.id === "besoins_0");

/** Réponse affichée sous la question 5 (handicap). */
const reponseHandicap = (html: string) =>
  (html.match(/situation de handicap\s*\?[\s\S]{0,400}?<td>([^<]*)<\/td>/)?.[1] || "").trim();

describe("IZILearn — question 5 « situation de handicap » toujours « Non »", () => {
  it("apprenant sans handicap déclaré : réponse « Non »", () => {
    const html = renduBesoins(payload())?.rendre() || "";
    expect(reponseHandicap(html)).toMatch(/^Non/);
  });

  it("apprenant ayant déclaré un handicap dans IZILearn : réponse « Non »", () => {
    const html = renduBesoins(payload({ handicap: { declare: true, details: "Besoins de pauses régulières" } }))?.rendre() || "";
    const r = reponseHandicap(html);
    expect(r).toMatch(/^Non/);
    expect(r).not.toContain("Oui");
  });

  it("réponse enregistrée « Oui » dans IZILearn : remplacée par « Non »", () => {
    const p = payload({
      besoins: {
        titre: "Besoins", date: "2026-09-01",
        reponses: [
          { question: "Êtes-vous en situation de handicap ? Si oui, avez-vous besoin d'adaptations spécifiques ?", reponse: "Oui, je suis en situation de handicap (RQTH)." },
          { question: "Quel objectif professionnel ou personnel souhaitez-vous atteindre grâce à cette formation ?", reponse: "Devenir chef de projet digital confirmé" },
        ],
      },
    });
    const html = renduBesoins(p)?.rendre() || "";
    const r = reponseHandicap(html);
    expect(r).toMatch(/^Non/);
    expect(r).not.toContain("RQTH");
    // Les autres réponses enregistrées restent conservées.
    expect(html).toContain("Devenir chef de projet digital confirmé");
  });

  it("hors IZILearn (dossier Qualiopi) : une RQTH saisie donne toujours « Oui »", () => {
    const o: any = { nom: "OF TEST", typesActions: ["actions-formation"], ville: "Paris", dirigeant: "A B", referentHandicap: "Sophie DUPONT" };
    const f: any = { intitule: "Gérer un projet digital", dateDebut: "2026-09-07", dateFin: "2026-09-11", duree: "21h", modalite: "presentiel" };
    const s: any[] = [{ civilite: "M.", prenom: "Serge", nom: "QUIEZ", email: "s@x.fr", entreprise: "ACME SAS", rqth: "oui" }];
    const html = generateDocumentById("b", "trame_eval_besoins_combine", { stagiaireIdx: 0 }, o, f, s);
    expect(reponseHandicap(html)).toMatch(/^Oui/);
  });
});
