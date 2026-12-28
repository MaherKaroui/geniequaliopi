import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";
import {
  FORMATION_MCR21, MCR21_EXERCICES, MCR21_QCM_COMPETENCES, MCR21_EXERCICES_COMPLETS, MCR21_QCM_DEBUT, MCR21_QCM_FIN,
  MCR21_QCM_DEBUT_EXPLICATIONS, MCR21_VIDEOS, MCR21_CONTENT_PACK, MCR21_EVAL_PACK, MCR21_VEILLE_PACK, seedMCR21AICaches,
} from "@/lib/marketingContenus21hPreset";
import {
  isMCR21Formation, getMCR21AutoAnswers, pickMCR21ExerciceAnswer, mcr21NoteDebutSur20, mcr21BonnesQcmDebut,
  mcr21ReponsesQcmDebut, mcr21NoteExercice, mcr21Seed, MCR21_QUESTIONS_OUVERTES,
} from "@/lib/marketingContenus21hHumanized";
import { isWM14Formation } from "@/lib/webmarketing14hHumanized";
import { isECO21Formation } from "@/lib/ecommerce21hHumanized";
import { FORMATION_WM14 } from "@/lib/webmarketing14hPreset";
import { FORMATION_ECO21 } from "@/lib/ecommerce21hPreset";
import { SAMPLE_FORMATIONS } from "@/lib/sampleData";
import { parcoursKassiopee, genBesoinsKassiopee } from "@/lib/kassiopeeBesoins";
import type { OrganismeInfo, StagiaireInfo } from "@/types/qualiopi";

const lire = (p: string) => readFileSync(resolve(process.cwd(), p), "utf-8");

/** Intitulé enregistré dans les dossiers KASSIOPEE (espace final compris) et code saisi. */
const TITRE_KASSIOPEE = "Développer son activité professionnelle grâce au marketing de contenus et aux réseaux sociaux ";
const CODE_KASSIOPEE = "RS6702";
const ANCIEN_WM = SAMPLE_FORMATIONS.find(f => f.intitule === "Développer son activité avec le webmarketing")!;

/** Aucun numéro de certification dans le contenu (données du dossier incohérentes). */
const INTERDITS = /RNCP\s?\d|\bRS\s?\d{3,4}|TOEIC/i;

/** Copie du parseur QCM de genExercicesStagiaire (format « 1) … A) …   B) … »). */
function parseQCM(consigne: string, reponseAttendue: string) {
  const blocks = consigne.split(/\n\s*\n/).map(b => b.trim()).filter(b => /^\d+\)/.test(b));
  const questions = blocks.map(b => {
    const m = b.match(/^(\d+)\)\s*([\s\S]*)/)!;
    const rest = m[2];
    const opts = [...rest.matchAll(/([A-D])\)\s*([^\n]*?)(?=\s{2,}[A-D]\)|$)/g)].map(x => x[2].trim());
    const enonce = rest.slice(0, rest.search(/[A-D]\)/)).trim();
    return { num: parseInt(m[1]), enonce, opts };
  });
  const correct: Record<number, string> = {};
  [...reponseAttendue.matchAll(/(\d+)\s*[-–]\s*([A-D])/g)].forEach(x => { correct[parseInt(x[1])] = x[2]; });
  return { questions, correct };
}

const noms = Array.from({ length: 12 }, (_, i) => ({
  nom: `NOM${i}`, prenom: i % 2 ? "Julie" : "Karim", civilite: i % 2 ? "Mme" : "M.", entreprise: "",
}));

/** Mot attendu dans chacune des 8 copies de chaque mise en situation (ordre des 10 mises en situation). */
const MOTS_EXERCICES = [
  /concurren|march/, /marque|éditoriale|charte|piliers/, /accessib|texte alternatif|sous-titres/, /profil|algorithme|référencement|communauté/,
  /RGPD|consentement|appels? à l'action|formulaire|données/, /positionnement|proposition de valeur|personas?/, /calendrier|avis|e-réputation/,
  /responsable|inclusi|IA|autorisation|accord écrit|sobriété/, /taux d'engagement|KPI|tableau de bord|taux de clic|conversion/, /collaboration commerciale|publicité|influence/,
];
const LETTRE_INDEX: Record<string, number> = { A: 0, B: 1, C: 2, D: 3 };
const COMPETENCES = ["C1", "C2", "C3", "C4", "C5"];

describe("Marketing de contenus et réseaux sociaux (KASSIOPEE, 21 h) — preset MCR21", () => {
  it("détection par l'intitulé seul : KASSIOPEE oui, ancien exemple webmarketing, WM14 et ECO21 non", () => {
    expect(isMCR21Formation(TITRE_KASSIOPEE, CODE_KASSIOPEE)).toBe(true);
    expect(isMCR21Formation(TITRE_KASSIOPEE, "RS7692")).toBe(true);
    expect(isMCR21Formation(TITRE_KASSIOPEE)).toBe(true);
    expect(isMCR21Formation("DÉVELOPPER SON ACTIVITÉ PROFESSIONNELLE GRÂCE AU MARKETING DE CONTENUS ET AUX RÉSEAUX SOCIAUX")).toBe(true);
    expect(isMCR21Formation("Developper son activite professionnelle grace au marketing de contenus")).toBe(true);
    expect(isMCR21Formation(FORMATION_MCR21.intitule, FORMATION_MCR21.codeRNCP)).toBe(true);
    expect(ANCIEN_WM).toBeTruthy();
    expect(ANCIEN_WM.codeRNCP).toBe("RS6702");
    expect(isMCR21Formation(ANCIEN_WM.intitule, ANCIEN_WM.codeRNCP)).toBe(false);
    expect(isMCR21Formation("Formation", "RS6702")).toBe(false);
    expect(isMCR21Formation(FORMATION_WM14.intitule, FORMATION_WM14.codeRNCP)).toBe(false);
    expect(isMCR21Formation(FORMATION_ECO21.intitule, FORMATION_ECO21.codeRNCP)).toBe(false);
    expect(isMCR21Formation("Marketing de contenus – 21 h")).toBe(false);
    expect(isMCR21Formation(undefined)).toBe(false);
    // Les autres presets ne captent pas l'intitulé KASSIOPEE
    expect(isWM14Formation(TITRE_KASSIOPEE, CODE_KASSIOPEE)).toBe(false);
    expect(isECO21Formation(TITRE_KASSIOPEE, CODE_KASSIOPEE)).toBe(false);
    // Aucune formation exemple n'est captée
    expect(SAMPLE_FORMATIONS.filter(f => isMCR21Formation(f.intitule, f.codeRNCP))).toEqual([]);
  });

  it("10 mises en situation (2 par compétence, ordre alterné des modules) et 5 QCM de 10 questions à 4 options", () => {
    expect(MCR21_EXERCICES).toHaveLength(10);
    MCR21_EXERCICES.forEach((e, i) => {
      expect(e.titre).toMatch(new RegExp(`^Mise en situation ${i + 1} — C${(i % 5) + 1} : `));
      expect(e.points).toBe(20);
      expect(e.reponseAttendue).toMatch(/Grille de correction \(20 points\)/);
      // Barème : les points de la grille font 20
      const grille = e.reponseAttendue.slice(e.reponseAttendue.indexOf("Grille de correction"));
      const total = [...grille.matchAll(/\((\d+)\)/g)].reduce((t, m) => t + parseInt(m[1]), 0);
      expect(total, e.titre).toBe(20);
    });
    expect(MCR21_QCM_COMPETENCES.map(q => q.titre.match(/C\d/)![0])).toEqual(COMPETENCES);
    for (const ex of MCR21_QCM_COMPETENCES) {
      const { questions, correct } = parseQCM(ex.consigne, ex.reponseAttendue);
      expect(questions, ex.titre).toHaveLength(10);
      expect(ex.points).toBe(10);
      questions.forEach(q => {
        expect(q.opts, `${ex.titre} Q${q.num}`).toHaveLength(4);
        expect(q.enonce.length, `${ex.titre} Q${q.num}`).toBeGreaterThan(10);
        expect(q.enonce, `${ex.titre} Q${q.num}`).not.toMatch(/[A-D]\)/);
        expect(correct[q.num], `${ex.titre} Q${q.num}`).toMatch(/^[A-D]$/);
        expect(LETTRE_INDEX[correct[q.num]]).toBeLessThan(4);
      });
      expect(new Set(Object.values(correct)).size, ex.titre).toBe(4);
    }
    for (const q of [...MCR21_QCM_DEBUT, ...MCR21_QCM_FIN]) {
      expect(q.options).toHaveLength(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
    }
    expect(MCR21_QCM_DEBUT).toHaveLength(10);
    expect(MCR21_QCM_DEBUT_EXPLICATIONS).toHaveLength(10);
    expect(MCR21_QCM_FIN).toHaveLength(10);
    expect(new Set(MCR21_QCM_DEBUT.map(q => q.correctIndex)).size).toBe(4);
  });

  it("mélange : deux mises en situation puis un QCM, cinq fois", () => {
    expect(MCR21_EXERCICES_COMPLETS).toHaveLength(15);
    const ordre = MCR21_EXERCICES_COMPLETS.map(e => /^QCM C(\d)/.exec(e.titre)?.[0] ?? `MS${/^Mise en situation (\d+)/.exec(e.titre)![1]}`);
    expect(ordre).toEqual(["MS1", "MS2", "QCM C1", "MS3", "MS4", "QCM C2", "MS5", "MS6", "QCM C3", "MS7", "MS8", "QCM C4", "MS9", "MS10", "QCM C5"]);
    expect(MCR21_CONTENT_PACK.exercises).toBe(MCR21_EXERCICES_COMPLETS);
  });

  it("questions ouvertes et réponses : 12 stagiaires, aucune réponse identique, accords selon la civilité", () => {
    for (const k of ["debut", "fin"] as const) {
      expect(MCR21_QUESTIONS_OUVERTES[k]).toHaveLength(10);
      expect(new Set(MCR21_QUESTIONS_OUVERTES[k].map(q => q.question)).size).toBe(10);
      expect(MCR21_QUESTIONS_OUVERTES[k].every(q => !/\{|\}/.test(q.question + q.reponseAttendue))).toBe(true);
    }
    for (const debut of [true, false]) {
      const copies = noms.map((s, i) => getMCR21AutoAnswers(s.nom, s.prenom, s.civilite, debut, 10, i));
      for (let q = 0; q < 10; q++) {
        expect(new Set(copies.map(c => c.reponses[q])).size, `${debut ? "début" : "fin"} Q${q + 1}`).toBe(12);
      }
      expect(copies.every(c => c.reponses.every(r => !/\{|\}/.test(r)))).toBe(true);
      if (debut) expect(copies.every(c => c.scores.reduce((a, b) => a + b, 0) <= 5)).toBe(true);
      else expect(copies.every(c => c.scores.every(sc => sc >= 0.5))).toBe(true);
    }
    expect(getMCR21AutoAnswers("Martin", "sophie", "Mme", true)).toEqual(getMCR21AutoAnswers("MARTIN", "Sophie", "Mme", true));
    expect(mcr21Seed("MARTIN", "Sophie")).toBe(mcr21Seed("martin", "SOPHIE"));
  });

  it("mises en situation : 8 copies différentes par exercice, aucune production pour les QCM", () => {
    MCR21_EXERCICES.forEach((ex, ei) => {
      const prods = noms.slice(0, 8).map((s, i) => pickMCR21ExerciceAnswer(TITRE_KASSIOPEE, CODE_KASSIOPEE, ei, i, s, ex.titre));
      expect(new Set(prods).size, ex.titre).toBe(8);
      prods.forEach((p, i) => {
        expect(p, `${ex.titre} copie ${i}`).toMatch(MOTS_EXERCICES[ei]);
        expect(p!, `${ex.titre} copie ${i}`).not.toMatch(/\{|\}/);
      });
    });
    for (const q of MCR21_QCM_COMPETENCES) expect(pickMCR21ExerciceAnswer(TITRE_KASSIOPEE, CODE_KASSIOPEE, 2, 0, noms[0], q.titre)).toBeNull();
    expect(pickMCR21ExerciceAnswer(ANCIEN_WM.intitule, "RS6702", 0, 0, noms[0], MCR21_EXERCICES[0].titre)).toBeNull();
    const copies = (civilite: string) => MCR21_EXERCICES.flatMap((ex, ei) => Array.from({ length: 8 }, (_, i) =>
      pickMCR21ExerciceAnswer(TITRE_KASSIOPEE, "", ei, i, { ...noms[i], civilite }, ex.titre))).join(" ");
    expect(copies("Mme")).toMatch(/appuyée|factuelle/);
    expect(copies("M.")).not.toMatch(/appuyée|factuelle/);
  });

  it("QCM de début et notes : propres à chaque stagiaire", () => {
    const notes = Array.from({ length: 8 }, (_, i) => mcr21NoteDebutSur20(i));
    expect(new Set(notes).size).toBe(8);
    expect(Math.max(...notes)).toBeLessThanOrEqual(12);
    for (let i = 0; i < 50; i++) {
      const rep = mcr21ReponsesQcmDebut(MCR21_QCM_DEBUT, i, "NOM" + i, "Prenom");
      const bonnes = rep.filter((r, qi) => r === MCR21_QCM_DEBUT[qi].correctIndex).length;
      expect(bonnes).toBe(mcr21BonnesQcmDebut(MCR21_QCM_DEBUT.length, i));
    }
    for (let ex = 0; ex < 15; ex++) {
      expect(new Set(Array.from({ length: 5 }, (_, i) => mcr21NoteExercice(i, ex, true))).size).toBe(5);
      expect(new Set(Array.from({ length: 6 }, (_, i) => mcr21NoteExercice(i, ex, false))).size).toBe(6);
    }
  });

  it("contenu neutre : aucun numéro de certification, fil rouge fictif, veille complète", () => {
    const packs = JSON.stringify([MCR21_CONTENT_PACK, MCR21_EVAL_PACK, MCR21_VEILLE_PACK, MCR21_QUESTIONS_OUVERTES, FORMATION_MCR21])
      .replace(/https?:\/\/[^"]+/g, "");
    expect(packs).not.toMatch(INTERDITS);
    expect(packs).not.toMatch(/\d+\s?%/);
    expect(packs).not.toMatch(/taux de (satisfaction|réussite)/i);
    expect(packs).toMatch(/Léa Lumière Photo/);
    expect(packs).toMatch(/fictif/);
    expect(lire("src/lib/marketingContenus21hHumanized.ts")).not.toMatch(/[A-D]\)/);
    const regl = JSON.stringify(MCR21_VEILLE_PACK.reglementaire);
    expect(regl).toMatch(/2023-451/);
    expect(regl).toMatch(/RGPD/);
    expect(regl).toMatch(/28 juin 2025/);
    expect(regl).toMatch(/2024\/1689/);
    expect(MCR21_VEILLE_PACK.metier.length).toBeGreaterThan(0);
    expect(MCR21_VEILLE_PACK.technologique.length).toBeGreaterThan(0);
    const depot = lire("src/lib/webmarketing14hPreset.ts");
    for (const v of MCR21_VIDEOS) expect(depot, v.url).toContain(v.url);
  });
});

describe("Marketing de contenus et réseaux sociaux (KASSIOPEE, 21 h) — câblage", () => {
  const org: OrganismeInfo = {
    nom: "KASSIOPEE FORMATION", siret: "912 345 678 00019", adresse: "1 rue de l'Essai", codePostal: "95100", ville: "Argenteuil",
    telephone: "01 00 00 00 00", email: "contact@organisme-test.fr", siteWeb: "", nda: "11 95 99999 95",
    dirigeant: "Paul TESTARD", responsablePedagogique: "Paul TESTARD", referentHandicap: "Paul TESTARD",
    referentQualite: "Paul TESTARD", poleAdministratif: "Paul TESTARD", relationEntreprises: "Paul TESTARD",
    referentMobilite: "Paul TESTARD", domainesFormation: "Marketing digital", typesActions: ["actions-formation"],
    certifications: "", outilsUtilises: "Google Meet, Zoom", version: "1", dateMaj: "2026-09-01",
  };
  const f = { ...FORMATION_MCR21, intitule: TITRE_KASSIOPEE, codeRNCP: CODE_KASSIOPEE };
  const stagiaires: StagiaireInfo[] = [
    { civilite: "Mme", nom: "ALPHA", prenom: "Claire", email: "claire.alpha@exemple.fr", telephone: "06 10 20 30 40", entreprise: "", poste: "Auto-entrepreneuse", dateNaissance: "1985-04-12", financeur: "CPF" },
    { civilite: "M.", nom: "BRAVO", prenom: "Julien", email: "julien.bravo@exemple.fr", telephone: "06 11 21 31 41", entreprise: "", poste: "Artisan", dateNaissance: "1990-09-03", financeur: "CPF" },
    { civilite: "Mme", nom: "CHARLIE", prenom: "Nadia", email: "nadia.charlie@exemple.fr", telephone: "06 12 22 32 42", entreprise: "", poste: "Commerçante", dateNaissance: "1995-01-27", financeur: "CPF" },
  ];

  it("getEvalContent renvoie le contenu MCR21 (et non le contenu générique), mises en situation et QCM alternés", { timeout: 60_000 }, async () => {
    const { getEvalContent, hasEvalContentDedie, getQuestionsOuvertes, generateStagiaireOpenAnswers } = await import("@/lib/evalContent");
    const ev = getEvalContent(TITRE_KASSIOPEE);
    expect(hasEvalContentDedie(TITRE_KASSIOPEE)).toBe(true);
    expect(ev.exercices.map(e => e.titre)).toEqual(MCR21_EXERCICES_COMPLETS.map(e => e.titre));
    expect(ev.exercices[0].titre).not.toMatch(/Exercice 1 : Mise en situation professionnelle/);
    expect(ev.qcmPositionnement).toEqual(MCR21_QCM_DEBUT);
    expect(ev.qcmFinal).toEqual(MCR21_QCM_FIN);
    expect(ev.competences).toHaveLength(5);
    expect(ev.competences.join(" ")).not.toMatch(/Compétence technique 1/);
    expect(ev.appreciations).toHaveLength(5);
    // L'ancien exemple webmarketing (même code) et WM14 gardent leur contenu
    expect(getEvalContent(ANCIEN_WM.intitule).qcmPositionnement).not.toEqual(MCR21_QCM_DEBUT);
    expect(getEvalContent(FORMATION_WM14.intitule).qcmPositionnement).not.toEqual(MCR21_QCM_DEBUT);
    // Questions ouvertes et réponses humanisées
    const qo = getQuestionsOuvertes(TITRE_KASSIOPEE);
    expect(qo.debut.map(q => q.question)).toEqual(MCR21_QUESTIONS_OUVERTES.debut.map(q => q.question));
    const rep = generateStagiaireOpenAnswers(qo.debut, 0, true, stagiaires[0], { intitule: TITRE_KASSIOPEE, codeRNCP: CODE_KASSIOPEE });
    expect(rep.map(r => r.reponse)).toEqual(getMCR21AutoAnswers("ALPHA", "Claire", "Mme", true, 10).reponses);
  });

  it("documents d'exercices V2 : copies différentes pour 3 stagiaires, QCM coché le jour 3", { timeout: 120_000 }, async () => {
    const { genExercicesStagiaire } = await import("@/lib/generatorsV2");
    seedMCR21AICaches(f);
    const texte = (h: string) => h.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    for (let exIdx = 0; exIdx < 3; exIdx++) {
      const docs = stagiaires.map((_, si) => texte(genExercicesStagiaire(org, f, stagiaires, si, exIdx)));
      const sansNoms = docs.map((d, si) => d.split(stagiaires[si].nom).join("").split(stagiaires[si].prenom).join(""));
      expect(new Set(sansNoms).size, `exercice ${exIdx}`).toBe(3);
      for (const d of docs) expect(d).not.toMatch(/Compétence technique 1|Exercice 1 : Mise en situation professionnelle/);
      if (exIdx < 2) {
        docs.forEach((d, si) => {
          const prod = pickMCR21ExerciceAnswer(f.intitule, f.codeRNCP, exIdx, si, stagiaires[si], MCR21_EXERCICES_COMPLETS[exIdx].titre)!;
          expect(d, `exercice ${exIdx} stagiaire ${si}`).toContain(prod.slice(0, 50).replace(/\s+/g, " "));
        });
      } else {
        docs.forEach(d => expect(d).toMatch(/QCM/));
        docs.forEach(d => expect(d.toUpperCase()).toMatch(/MARCHÉ, CONCURRENCE ET POSITIONNEMENT/));
      }
    }
  });

  it("l'évaluation des besoins KASSIOPEE reste celle de kassiopeeBesoins", async () => {
    const { generateDocumentById } = await import("@/lib/documentGenerator");
    expect(parcoursKassiopee(org, f)).toBe("marketing");
    expect(genBesoinsKassiopee(org, f, stagiaires[0], 0)).toContain("Votre niveau en marketing digital");
    for (const template of ["trame_eval_besoins_stagiaire", "trame_eval_besoins_combine"]) {
      const html = generateDocumentById("test", template, { stagiaireIdx: 0 }, org, f, stagiaires);
      expect(html, template).toContain("Votre niveau en marketing digital");
    }
  });
});
