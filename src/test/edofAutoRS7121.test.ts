import { describe, expect, it } from "vitest";
import { readFileSync, mkdirSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { PDFDocument } from "pdf-lib";
import { grouperSessions, type EdofCandidat } from "@/lib/edofAuto/candidats";
import { genererPack } from "@/lib/edofAuto/pack";
import type { ContexteRS7650 } from "@/lib/edofAuto/rs7650Pdf";
import { reponsesRS7121, SEUIL_RS7121 } from "@/lib/edofAuto/rs7121";
import { ECRITURE_PV, POLICE_PV, POLICES_STAGIAIRES, policeDe } from "@/lib/edofAuto/manuscrit";
import { cleCandidat } from "@/lib/edofAuto/signatures";

// Stagiaires fictifs saisis à la main (aucune personne réelle).
const stagiaire = (nom: string, prenom: string, i: number): EdofCandidat => ({
  numeroDossier: "", civilite: "M.", nom, prenom, dateNaissance: "1990-01-0" + (i + 1), adresse: "1 rue de l'Essai",
  codePostal: "75004", ville: "Paris", email: `${prenom.toLowerCase()}@exemple.fr`, telephone: `06 12 34 56 0${i}`,
  codeCertif: "RS7121", intitule: "Taille, entretien, rasage de barbe et de moustache", numeroSession: "",
  dateDebut: "2026-11-30", dateFin: "2026-12-04", lieuVille: "Paris", statut: "Terminé (saisie manuelle)", dateInscription: "",
});
const CANDIDATS = ["TESTEUR Adam", "EXEMPLE Bilal", "FICTIF Camille", "MODELE Dylan", "ESSAI Elias", "PROTO Farid"].map((n, i) => {
  const [nom, prenom] = n.split(" ");
  return stagiaire(nom, prenom, i);
});

const ctx: ContexteRS7650 = {
  centre: { nom: "CENTRE D'ESSAI", adresse: "1 rue de l'Essai 75004 Paris", ville: "Paris" },
  jury: [
    { civilite: "Mme", nom: "Juliette Essai", statut: "Jury", qualite: "Membre du jury d'évaluation 1" },
    { civilite: "M.", nom: "Paul Exemple", statut: "Jury", qualite: "Membre du jury d'évaluation 2" },
    { civilite: "Mme", nom: "Sarah Fictive", statut: "Responsable de session", qualite: "Responsable de session" },
  ],
};
const charger = async (f: string) => new Uint8Array(readFileSync(join(__dirname, "../../public/edof-auto/rs7121", f)));

describe("RS7121 TOUPIE MakeUp", () => {
  it("donne à chaque stagiaire des réponses différentes, toutes au-dessus du seuil", () => {
    const reps = CANDIDATS.map(reponsesRS7121);
    const empreintes = new Set(reps.map((r) => JSON.stringify([r.barbes, r.moustaches, r.favoris, r.visages, r.grille, r.hygiene])));
    expect(empreintes.size).toBe(CANDIDATS.length);
    for (const r of reps) {
      expect(r.note).toBeGreaterThanOrEqual(SEUIL_RS7121);
      expect(r.admis).toBe(true);
      expect(r.hygiene).toHaveLength(5);
      expect(r.hygiene.filter((h) => h.element >= 0).length).toBeGreaterThanOrEqual(4);
      r.grille.forEach((g) => expect(g).toHaveLength(4));
    }
  });

  it("écrit les PV dans une seule écriture et chaque stagiaire dans une autre", () => {
    expect(policeDe(ECRITURE_PV)).toBe(POLICE_PV);
    for (const c of CANDIDATS) {
      expect(POLICES_STAGIAIRES).toContain(policeDe(cleCandidat(c)));
      expect(policeDe(cleCandidat(c))).toBe(policeDe(cleCandidat({ ...c })));
    }
  });

  it("remplit le sujet officiel par stagiaire et le PV de session (2 pages au-delà de 5)", async () => {
    const sessions = grouperSessions(CANDIDATS);
    const fichiers = await genererPack(sessions, { RS7121: ctx }, { RS7121: { officiel: true, origine: "test" } }, undefined, undefined, charger);
    const sujets = fichiers.filter((f) => f.chemin.endsWith("1_Epreuve_ecrite_RS7121.pdf"));
    expect(sujets).toHaveLength(6);
    expect(fichiers.filter((f) => f.chemin.endsWith("5_Feuille_d_emargement.pdf"))).toHaveLength(6);
    expect(fichiers.filter((f) => f.chemin.endsWith("2_Grille_jury_RS7121.xlsx"))).toHaveLength(6);
    const pv = fichiers.find((f) => f.chemin.includes("PV_session_2026-12-04"))!;
    expect((await PDFDocument.load(pv.donnees)).getPageCount()).toBe(2);
    expect((await PDFDocument.load(sujets[0].donnees)).getPageCount()).toBe(15);
    const out = process.env.EDOF_OUT;
    if (out) for (const f of fichiers) { const p = join(out, f.chemin); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, f.donnees); }
  }, 60000);
});
