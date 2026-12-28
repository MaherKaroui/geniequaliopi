import { describe, expect, it } from "vitest";
import { estJourFormation } from "@/lib/joursFeries";
import { generateDocumentById, getFullCatalog } from "@/lib/documentGenerator";
import { partHeuresPermanentsCFA } from "@/lib/templatesCFA2026";
import { genCRCoconstructionBrancheCFA } from "@/lib/templatesCFAGapsAudit";
import { genContratSousTraitanceV2 } from "@/lib/templatesCritere6";
import { ORG_TEST, FORMATIONS_TEST, STAGIAIRES_TEST } from "./dossierAudit.harness";

const d = (s: string) => { const [y, m, j] = s.split("-").map(Number); return new Date(y, m - 1, j); };
const texte = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ");

describe("cohérence des dossiers (cas SECQFORMATION)", () => {
  it("un jour férié choisi comme premier ou dernier jour de session reste un jour de formation", () => {
    expect(estJourFormation(d("2026-11-11"), d("2026-11-11"), d("2026-11-12"))).toBe(true);
    expect(estJourFormation(d("2026-11-11"), d("2026-11-10"), d("2026-11-12"))).toBe(false);
  });
  it("le relevé de connexion d'une session de 14 h commençant un 11 novembre compte 2 jours", () => {
    const f = { ...FORMATIONS_TEST["actions-formation"], duree: "14 heures (2 jours)", dateDebut: "2026-11-11", dateFin: "2026-11-12", modalites: "distanciel" };
    const s = [{ ...STAGIAIRES_TEST[0], dateDebutFormation: "2026-11-11", dateFinFormation: "2026-11-12" }];
    const html = texte(generateDocumentById("t", "temps_connexion_reel", { stagiaireIdx: 0 }, ORG_TEST, f, s));
    expect(html).toContain("mercredi 11 novembre 2026");
    expect(html).toContain("jeudi 12 novembre 2026");
    expect(html).toMatch(/Total connecté : 14h/);
  });
  it("CFA en cours : environ 7 h par jour de CFA, horaires différents d'une semaine à l'autre, certificat des seules heures réalisées", () => {
    const f = { ...FORMATIONS_TEST.apprentissage, duree: "420 heures en CFA, contrat d'apprentissage de 12 mois", dateDebut: "2026-11-16", dateFin: "2099-11-16", rythmeAlternance: "1 semaine CFA / 3 semaines en entreprise", modalites: "distanciel" };
    const s = [{ ...STAGIAIRES_TEST[0], dateDebutFormation: "2026-11-16", dateFinFormation: "2099-11-16" }];
    const html = texte(generateDocumentById("t", "temps_connexion_reel", { stagiaireIdx: 0 }, ORG_TEST, f, s));
    const durees = [...html.matchAll(/(\d+)h(\d{2})min Présent/g)].map(m => +m[1] * 60 + +m[2]);
    expect(durees.length).toBeGreaterThanOrEqual(10);
    expect(Math.min(...durees)).toBeGreaterThan(5 * 60);
    expect(durees.slice(0, 5)).not.toEqual(durees.slice(5, 10));
    const cert = texte(generateDocumentById("t", "certificat_realisation_cfa", { stagiaireIdx: 0 }, ORG_TEST, f, s));
    expect(cert).toMatch(/\d+ heures ont été réalisées au/);
    expect(cert).not.toContain("16/11/2099, le");
  });
  it("ind. 20 : une part de 100 % « permanents » est ignorée si le formateur est externe", () => {
    const f = { ...FORMATIONS_TEST.apprentissage, formateur: "GACEM KARIMA", statutFormateurCFA: "externe" as const, partHeuresPermanentsCFA: "100" };
    expect(partHeuresPermanentsCFA(ORG_TEST, f, []).part).toBe(0);
  });
  it("ind. 28 : le compte rendu avec la branche n'a ni trou « [ ] » ni signature pré-remplie", () => {
    const html = genCRCoconstructionBrancheCFA(ORG_TEST, FORMATIONS_TEST.apprentissage);
    expect(html).not.toMatch(/\[(X|Y|Représentant branche|Branche pro)/);
    expect(html).not.toMatch(/<img/);
  });
  it("ind. 27 : les modules du contrat viennent du programme, jamais d'une autre formation", () => {
    const f = { ...FORMATIONS_TEST["actions-formation"], formateur: "GACEM KARIMA", programme: "Jour 1 – Découverte et bases (7h) :\n09h00 : Accueil\nJour 2 – Mise en forme (7h) :\n09h00 : Images" };
    const html = genContratSousTraitanceV2(ORG_TEST, f, []);
    expect(html).toContain("<li>Découverte et bases</li>");
    expect(html).not.toMatch(/FLE|du français/);
  });
  it("ind. 27 : pas de mandat de référent qualité externe quand le référent est le dirigeant", () => {
    for (const type of ["actions-formation", "apprentissage"] as const) {
      const org = { ...ORG_TEST, typesActions: [type], referentQualite: ORG_TEST.dirigeant };
      expect(getFullCatalog(org, FORMATIONS_TEST[type], STAGIAIRES_TEST).some(x => x.template === "mandat_qualiopi")).toBe(false);
    }
  });
});
