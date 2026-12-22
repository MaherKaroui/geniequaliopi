import { describe, it, expect } from "vitest";
import {
  FORMATION_CAPDEM37895, CAPDEM37895_EXERCICES, CAPDEM37895_QCM_COMPETENCES, CAPDEM37895_QCM_DEBUT, CAPDEM37895_QCM_FIN,
  CAPDEM37895_CONTENT_PACK, CAPDEM37895_EVAL_PACK, CAPDEM37895_VEILLE_PACK, CAPDEM37895_EXERCICES_COMPLETS,
  getCAPDEM37895ExerciceCFA,
} from "@/lib/capDem37895Preset";
import {
  isCAPDEM37895Formation, getCAPDEM37895AutoAnswers, getCAPDEM37895EvalBesoins, getCAPDEM37895Besoin, pickCAPDEM37895ExerciceAnswer,
  capdem37895NoteDebutSur20, capdem37895BonnesQcmDebut, capdem37895ReponsesQcmDebut, capdem37895NoteExercice, capdem37895Seed,
  capdem37895MissionEntreprise, CAPDEM37895_QUESTIONS_OUVERTES,
} from "@/lib/capDem37895Humanized";
import { isARH41366Formation } from "@/lib/arh41366Humanized";
import { isMDL40687Formation } from "@/lib/mdl40687Humanized";
import { RNCP_FICHES } from "@/lib/rncpData";
import { SAMPLE_FORMATIONS } from "@/lib/sampleData";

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
  nom: `NOM${i}`, prenom: i % 2 ? "Laura" : "Karim", civilite: i % 2 ? "Mme" : "M.", entreprise: "",
}));

const BC = ["BC01", "BC02", "BC03", "BC04", "BC05", "BC06", "BC07"];

describe("CAP Déménageur sur VUL RNCP37895 — formation exemple par apprentissage", () => {
  it("intitulé, code, durée, dates, modalités, lieu, formateur et tarif conformes aux contrats du CFA", () => {
    expect(FORMATION_CAPDEM37895.intitule).toBe("CAP Déménageur sur véhicule utilitaire léger (RNCP37895) – apprentissage 800 h");
    expect(FORMATION_CAPDEM37895.codeRNCP).toBe("RNCP37895");
    expect(FORMATION_CAPDEM37895.duree).toBe("800 heures");
    expect(FORMATION_CAPDEM37895.dateDebut).toBe("2026-11-20");
    expect(FORMATION_CAPDEM37895.dateFin).toBe("2028-10-16");
    expect(FORMATION_CAPDEM37895.modalites).toBe("mixte");
    expect(FORMATION_CAPDEM37895.lieu).toMatch(/23 rue des Hêtres, 69960 Corbas/);
    expect(FORMATION_CAPDEM37895.formateur).toBe("Adam BOUZAIANE");
    expect(FORMATION_CAPDEM37895.typeAction).toBe("apprentissage");
    expect(FORMATION_CAPDEM37895.rythmeAlternance).toMatch(/1 semaine en formation \/ 3 semaines en entreprise/);
    expect(FORMATION_CAPDEM37895.tarif).toMatch(/25 000 €/);
    expect(FORMATION_CAPDEM37895.tarif).toMatch(/OPCO/);
    expect(FORMATION_CAPDEM37895.tarif).toMatch(/500 €/);
    for (const b of BC) expect(FORMATION_CAPDEM37895.objectifs).toContain(b);
    // Volumes du programme : 800 h dont 300 h à distance (500 h au CFA en présentiel)
    const lignes = [...FORMATION_CAPDEM37895.programme.matchAll(/^[^\n]*\((\d+) h(?:, dont (\d+) h à distance|, en présentiel)?\)$/gm)];
    const total = lignes.reduce((a, m) => a + +m[1], 0);
    const distance = lignes.reduce((a, m) => a + (m[2] ? +m[2] : 0), 0);
    expect(total).toBe(800);
    expect(distance).toBe(300);
    expect(SAMPLE_FORMATIONS.filter(f => f.intitule === FORMATION_CAPDEM37895.intitule)).toHaveLength(1);
    const tout = JSON.stringify([FORMATION_CAPDEM37895, CAPDEM37895_CONTENT_PACK, CAPDEM37895_EVAL_PACK, CAPDEM37895_VEILLE_PACK]);
    expect(tout).not.toMatch(/45 kg|RNCP41366|ALTÉA/);
  });

  it("détection par « 37895 », sans capter d'autre formation exemple (BAC PRO logistique, GOTRM, VTC, ARH)", () => {
    expect(isCAPDEM37895Formation(FORMATION_CAPDEM37895.intitule, FORMATION_CAPDEM37895.codeRNCP)).toBe(true);
    expect(isCAPDEM37895Formation("Autre intitulé", "RNCP37895")).toBe(true);
    expect(isCAPDEM37895Formation("CAP Déménageur sur véhicule utilitaire léger")).toBe(true);
    expect(isCAPDEM37895Formation("Bac Professionnel Logistique")).toBe(false);
    expect(isCAPDEM37895Formation("Déménagement et transport de marchandises")).toBe(false);
    expect(isCAPDEM37895Formation(undefined)).toBe(false);
    expect(isARH41366Formation(FORMATION_CAPDEM37895.intitule, FORMATION_CAPDEM37895.codeRNCP)).toBe(false);
    expect(isMDL40687Formation(FORMATION_CAPDEM37895.intitule, FORMATION_CAPDEM37895.codeRNCP)).toBe(false);
    const autres = SAMPLE_FORMATIONS.filter(f => f.intitule !== FORMATION_CAPDEM37895.intitule && isCAPDEM37895Formation(f.intitule, f.codeRNCP));
    expect(autres).toEqual([]);
  });

  it("7 QCM de 10 questions au format du générateur (BC01 à BC07), 10 mises en situation sur 20", () => {
    expect(CAPDEM37895_QCM_COMPETENCES.map(q => q.titre.match(/BC0\d/)![0])).toEqual(BC);
    for (const ex of CAPDEM37895_QCM_COMPETENCES) {
      const { questions, correct } = parseQCM(ex.consigne, ex.reponseAttendue);
      expect(questions, ex.titre).toHaveLength(10);
      questions.forEach(q => {
        expect(q.opts, `${ex.titre} Q${q.num}`).toHaveLength(4);
        expect(q.enonce.length, `${ex.titre} Q${q.num}`).toBeGreaterThan(10);
        expect(q.enonce, `${ex.titre} Q${q.num}`).not.toMatch(/[A-D]\)/);
        expect(correct[q.num], `${ex.titre} Q${q.num}`).toMatch(/^[A-D]$/);
      });
      expect(new Set(Object.values(correct)).size, ex.titre).toBeGreaterThanOrEqual(3);
    }
    expect(CAPDEM37895_EXERCICES).toHaveLength(10);
    expect(CAPDEM37895_EXERCICES_COMPLETS).toHaveLength(17);
    CAPDEM37895_EXERCICES.forEach((ex, i) => {
      expect(ex.titre).toMatch(new RegExp(`^Exercice ${i + 1} — `));
      expect(ex.points).toBe(20);
      expect(ex.reponseAttendue).toMatch(/Barème/);
    });
    for (const qcm of [CAPDEM37895_QCM_DEBUT, CAPDEM37895_QCM_FIN]) {
      expect(qcm).toHaveLength(10);
      qcm.forEach(q => {
        expect(q.options).toHaveLength(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(4);
        expect(q.question).not.toMatch(/[A-D]\)/);
      });
    }
    expect(CAPDEM37895_EVAL_PACK.exerciceIntermediaire.questions).toHaveLength(4);
    expect(CAPDEM37895_EVAL_PACK.evaluationFinale.exercices).toHaveLength(6);
    for (const k of ["reglementaire", "metier", "technologique"] as const) {
      CAPDEM37895_VEILLE_PACK[k].forEach(r => expect(r.lien).toMatch(/^https:\/\//));
    }
    expect(JSON.stringify(CAPDEM37895_CONTENT_PACK.ressources)).toContain("https://www.francecompetences.fr/recherche/rncp/37895/");
  });

  it("fiche RNCP37895 : 7 blocs obligatoires, matières totalisant 800 h, missions et exercices CFA pour chaque matière", () => {
    const fiche = RNCP_FICHES.find(f => f.code === "RNCP37895")!;
    expect(fiche).toBeTruthy();
    expect(RNCP_FICHES.filter(f => f.code === "RNCP37895")).toHaveLength(1);
    expect(fiche.blocsCompetences.map(b => b.titre.match(/BC0\d/)![0])).toEqual(BC);
    const total = fiche.blocsCompetences.flatMap(b => b.matieres).reduce((a, m) => a + parseInt(m.volume), 0);
    expect(total).toBe(800);
    for (const m of fiche.blocsCompetences.flatMap(b => b.matieres)) {
      const ex = getCAPDEM37895ExerciceCFA(m.competence, 0, 0, noms[0]);
      expect(ex, m.competence).not.toBeNull();
      expect(ex!.note).toBeGreaterThanOrEqual(2.5);
    }
    for (const c of fiche.blocsCompetences.flatMap(b => b.competences)) {
      const mission = capdem37895MissionEntreprise(c);
      expect(mission, c).not.toBeNull();
      expect(mission!, c).not.toMatch(/\{|\}/);
    }
  });

  it("moteur humanisé : 12 apprentis, 12 réponses différentes à chaque question", () => {
    for (const k of ["debut", "fin"] as const) expect(CAPDEM37895_QUESTIONS_OUVERTES[k]).toHaveLength(10);
    for (const debut of [true, false]) {
      const copies = noms.map((s, i) => getCAPDEM37895AutoAnswers(s.nom, s.prenom, s.civilite, debut, 10, i));
      for (let q = 0; q < 10; q++) {
        expect(new Set(copies.map(c => c.reponses[q])).size, `${debut ? "début" : "fin"} Q${q + 1}`).toBe(12);
      }
      expect(copies.every(c => c.reponses.every(r => !/\{|\}/.test(r)))).toBe(true);
      if (!debut) expect(copies.every(c => c.scores.every(sc => sc >= 0.5))).toBe(true);
    }
    const tot = (i: number) => getCAPDEM37895AutoAnswers("NOM" + i, "Prenom", "Mme", true, 10, i).scores.reduce((a, b) => a + b, 0);
    expect(new Set(Array.from({ length: 8 }, (_, i) => tot(i))).size).toBe(8);
    for (let i = 0; i < 24; i++) expect(tot(i)).toBeLessThanOrEqual(6);
    expect(capdem37895Seed("DURAND", "Léa")).toBe(capdem37895Seed("durand", "LEA"));
  });

  it("mises en situation : 8 copies différentes par exercice, sans marqueur d'accord", () => {
    CAPDEM37895_EXERCICES.forEach((ex, ei) => {
      const prods = noms.slice(0, 8).map((s, i) => pickCAPDEM37895ExerciceAnswer(FORMATION_CAPDEM37895.intitule, "RNCP37895", ei, i, s, ex.titre));
      expect(new Set(prods).size, ex.titre).toBe(8);
      prods.forEach(p => expect(p!).not.toMatch(/\{|\}/));
    });
    expect(pickCAPDEM37895ExerciceAnswer("Bac Professionnel Logistique", undefined, 0, 0, noms[0], "BC01")).toBeNull();
  });

  it("besoins, positionnement et notes propres à chaque apprenti", () => {
    const besoins = noms.map((s, i) => getCAPDEM37895EvalBesoins(s, true, i));
    expect(new Set(besoins.map(b => b.objectif)).size).toBe(12);
    expect(new Set(besoins.map(b => b.attentes)).size).toBe(12);
    expect(besoins.every(b => !/\{|\}/.test(Object.values(b).join(" ")))).toBe(true);
    expect(besoins.every(b => /OPCO/.test(b.budget))).toBe(true);
    const principaux = noms.map((s, i) => getCAPDEM37895Besoin(s.nom, s.prenom, s.civilite, i));
    expect(new Set(principaux).size).toBe(12);
    const notes = Array.from({ length: 8 }, (_, i) => capdem37895NoteDebutSur20(i));
    expect(new Set(notes).size).toBe(8);
    for (let i = 0; i < 50; i++) {
      expect(capdem37895NoteDebutSur20(i)).toBeLessThanOrEqual(12);
      const rep = capdem37895ReponsesQcmDebut(CAPDEM37895_QCM_DEBUT, i, "NOM" + i, "Prenom");
      const bonnes = rep.filter((r, qi) => r === CAPDEM37895_QCM_DEBUT[qi].correctIndex).length;
      expect(bonnes).toBe(capdem37895BonnesQcmDebut(CAPDEM37895_QCM_DEBUT.length, i));
    }
    for (let ex = 0; ex < 17; ex++) {
      expect(new Set(Array.from({ length: 6 }, (_, i) => capdem37895NoteExercice(i, ex, true))).size).toBe(6);
      expect(new Set(Array.from({ length: 6 }, (_, i) => capdem37895NoteExercice(i, ex, false))).size).toBe(6);
    }
  });
});

describe("CAP Déménageur sur VUL RNCP37895 — câblage et support de cours", () => {
  it("getContentKey route vers CAPDEM37895", { timeout: 60000 }, async () => {
    const { getEvalContent, getQuestionsOuvertes, generateStagiaireOpenAnswers } = await import("@/lib/evalContent");
    const ev = getEvalContent(FORMATION_CAPDEM37895.intitule);
    expect(ev.exercices[0].titre).toBe(CAPDEM37895_EXERCICES[0].titre);
    expect(ev.exercices).toHaveLength(17);
    expect(ev.qcmPositionnement).toEqual(CAPDEM37895_QCM_DEBUT);
    expect(ev.qcmFinal).toEqual(CAPDEM37895_QCM_FIN);
    expect(getEvalContent("Bac Professionnel Logistique").qcmPositionnement).not.toEqual(CAPDEM37895_QCM_DEBUT);
    const qo = getQuestionsOuvertes(FORMATION_CAPDEM37895.intitule);
    expect(qo.debut).toEqual(CAPDEM37895_QUESTIONS_OUVERTES.debut);
    const copies = noms.slice(0, 4).map((s, i) =>
      generateStagiaireOpenAnswers(qo.debut, i, true, s, FORMATION_CAPDEM37895).map(a => a.reponse).join("|"));
    expect(new Set(copies).size).toBe(4);
  });

  it("support de cours propre au CAP, plafonné à 60 pages (≤ 440 000 caractères), quiz et cas pratique par chapitre", async () => {
    const { getCourseChapters, getYoutubeVideos } = await import("@/lib/courseContent");
    const { getCAPDEM37895Chapters } = await import("@/lib/courseContentCAPDEM37895");
    const chapitres = getCAPDEM37895Chapters();
    expect(getCourseChapters(FORMATION_CAPDEM37895.intitule)).toEqual(chapitres);
    expect(getYoutubeVideos(FORMATION_CAPDEM37895.intitule)[0].title).toMatch(/déménageur/i);
    expect(chapitres).toHaveLength(10);
    const taille = chapitres.reduce((a, c) => a + c.sections.reduce((b, s) => b + s.content.length, 0), 0);
    expect(taille).toBeGreaterThanOrEqual(380000);
    expect(taille).toBeLessThanOrEqual(440000);
    chapitres.slice(0, 9).forEach(c => {
      expect(c.sections.some(s => /Quiz du chapitre/.test(s.title)), c.title).toBe(true);
      expect(c.sections.some(s => /Cas pratique corrigé/.test(s.title)), c.title).toBe(true);
    });
    const dernier = chapitres[9].sections.map(s => s.title).join(" | ");
    expect(dernier).toMatch(/sujet blanc/i);
    expect(dernier).toMatch(/glossaire/i);
    const html = chapitres.flatMap(c => c.sections.map(s => s.content)).join("\n");
    expect(html).not.toMatch(/45 kg avec brouette|\$\{/);
  }, 60000);
});
