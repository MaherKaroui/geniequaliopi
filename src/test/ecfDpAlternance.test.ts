import { it, expect } from "vitest";
import { genECFOfficiel, genDPOfficiel } from "@/lib/templatesCFAOfficiels";
import type { OrganismeInfo, FormationInfo, StagiaireInfo } from "@/types/qualiopi";

const txt = (h: string) => h.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
const o = { nom: "START FORMATION", dirigeant: "A. OUACHEK" } as OrganismeInfo;
const f = { intitule: "Enseignant de la conduite et de la sécurité routière (ECSR)", codeRNCP: "RNCP35329", dateDebut: "2025-02-02", dateFin: "2099-12-14", typeAction: "apprentissage" } as FormationInfo;
const fini = { nom: "ABDALLAOUI", prenom: "Hind", civilite: "Mme", entreprise: "POWER CONDUITE SURESNES", dateDebutFormation: "2025-02-02", dateFinFormation: "2026-02-01" } as StagiaireInfo;
const enCours = { ...fini, nom: "DURAND", prenom: "Léa", dateFinFormation: "2099-12-14" } as StagiaireInfo;

it("apprenti ECSR terminé : livret ECF et DP remplis automatiquement", () => {
  const ecf = txt(genECFOfficiel(o, f, [fini, enCours], 0));
  const dp = txt(genDPOfficiel(o, f, [fini, enCours], 0));
  expect(ecf).not.toMatch(/En attente du profil/);
  expect(ecf).not.toMatch(/contrat de transport/);
  expect(ecf).toContain("01/02/2026");
  expect(dp).toContain("du 2 février 2025 au 1er février 2026".replace("du", "Du"));
  expect(dp).toMatch(/Décrivez[^?]*: (?!\[à renseigner)/);
});

it("apprenti ECSR en cours : livret ECF et DP restent à compléter", () => {
  expect(txt(genECFOfficiel(o, f, [fini, enCours], 1))).toMatch(/En attente du profil/);
});
