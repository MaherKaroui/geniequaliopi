import { describe, it, expect } from "vitest";
import {
  FORMATION_MDL40687, MDL40687_EXERCICES, MDL40687_QCM_COMPETENCES, MDL40687_QCM_DEBUT, MDL40687_QCM_FIN,
  MDL40687_CONTENT_PACK, MDL40687_EVAL_PACK, MDL40687_VEILLE_PACK, MDL40687_EXERCICES_COMPLETS,
  getMDL40687ExerciceCFA,
} from "@/lib/mdl40687Preset";
import {
  isMDL40687Formation, getMDL40687AutoAnswers, getMDL40687EvalBesoins, getMDL40687Besoin, pickMDL40687ExerciceAnswer,
  mdl40687NoteDebutSur20, mdl40687BonnesQcmDebut, mdl40687ReponsesQcmDebut, mdl40687NoteExercice, mdl40687Seed,
  mdl40687MissionEntreprise, MDL40687_QUESTIONS_OUVERTES,
} from "@/lib/mdl40687Humanized";
import { isARH41366Formation } from "@/lib/arh41366Humanized";
import { RNCP_FICHES } from "@/lib/rncpData";
import { SAMPLE_FORMATIONS } from "@/lib/sampleData";
import { getMDL40687Chapters } from "@/lib/courseContentMDL40687";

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

const OLD_BAC_PRO = SAMPLE_FORMATIONS.find(f => f.codeRNCP === "RNCP38302")!;

describe("BAC PRO Métiers de la logistique RNCP40687 — formation exemple par apprentissage", () => {
  it("intitulé, code, durée, dates, modalités, lieu, formateur et tarif conformes aux contrats", () => {
    expect(FORMATION_MDL40687.intitule).toBe("BAC PRO Métiers de la logistique (RNCP40687) – apprentissage 1350 h");
    expect(FORMATION_MDL40687.codeRNCP).toBe("RNCP40687");
    expect(FORMATION_MDL40687.duree).toBe("1350 heures");
    expect(FORMATION_MDL40687.dateDebut).toBe("2026-11-20");
    expect(FORMATION_MDL40687.dateFin).toBe("2028-10-13");
    expect(FORMATION_MDL40687.modalites).toBe("mixte");
    expect(FORMATION_MDL40687.lieu).toMatch(/23 rue des Hêtres, 69960 Corbas/);
    expect(FORMATION_MDL40687.formateur).toBe("Adam BOUZAIANE");
    expect(FORMATION_MDL40687.typeAction).toBe("apprentissage");
    expect(FORMATION_MDL40687.rythmeAlternance).toMatch(/2 semaines en formation \/ 3 semaines en entreprise/);
    expect(FORMATION_MDL40687.tarif).toMatch(/23 000 €/);
    expect(FORMATION_MDL40687.tarif).toMatch(/OPCO/);
    expect(FORMATION_MDL40687.tarif).toMatch(/500 €/);
    for (const b of ["BC01", "BC02", "BC03", "BC04"]) expect(FORMATION_MDL40687.objectifs).toContain(b);
    // Volumes du programme : 35 + 210 + 190 + 170 + 35 + 70 + 640 = 1 350 h
    const volumes = [...FORMATION_MDL40687.programme.matchAll(/^(?:MODULE 0|BC0\d|PROJET|ENSEIGNEMENTS GÉNÉRAUX)[^\n]*\((\d+) h\)$/gm)].map(m => +m[1]);
    expect(volumes).toEqual([35, 210, 190, 170, 35, 70, 640]);
    expect(volumes.reduce((a, b) => a + b, 0)).toBe(1350);
    expect(SAMPLE_FORMATIONS.filter(f => f.intitule === FORMATION_MDL40687.intitule)).toHaveLength(1);
    // Preset générique : aucun apprenti réel
    const tout = JSON.stringify([FORMATION_MDL40687, MDL40687_CONTENT_PACK, MDL40687_EVAL_PACK, MDL40687_VEILLE_PACK]);
    expect(tout).not.toMatch(/ALTÉA|ILBS|INTERNATIONAL LEARNING/);
  });

  it("détection par « 40687 », sans capter l'ancien Bac pro Logistique RNCP38302 ni d'autres formations", () => {
    expect(isMDL40687Formation(FORMATION_MDL40687.intitule, FORMATION_MDL40687.codeRNCP)).toBe(true);
    expect(isMDL40687Formation("Autre intitulé", "RNCP40687")).toBe(true);
    expect(isMDL40687Formation(FORMATION_MDL40687.intitule.toLowerCase())).toBe(true);
    expect(isMDL40687Formation("BAC PRO Métiers de la logistique")).toBe(true);
    expect(isMDL40687Formation("Bac Professionnel Logistique – RNCP 38302", "RNCP38302")).toBe(false);
    expect(isMDL40687Formation(OLD_BAC_PRO.intitule, OLD_BAC_PRO.codeRNCP)).toBe(false);
    expect(isMDL40687Formation("CAP Opérateur/opératrice logistique")).toBe(false);
    expect(isMDL40687Formation("Titre professionnel Préparateur de commandes en entrepôt")).toBe(false);
    expect(isMDL40687Formation(undefined)).toBe(false);
    expect(isARH41366Formation(FORMATION_MDL40687.intitule, FORMATION_MDL40687.codeRNCP)).toBe(false);
    const autres = SAMPLE_FORMATIONS.filter(f => f.intitule !== FORMATION_MDL40687.intitule && isMDL40687Formation(f.intitule, f.codeRNCP));
    expect(autres).toEqual([]);
  });

  it("6 QCM de 10 questions au format du générateur, 10 mises en situation sur 20", () => {
    expect(MDL40687_QCM_COMPETENCES.map(q => q.titre.match(/BC0\d/)![0])).toEqual(["BC01", "BC02", "BC03", "BC04", "BC05", "BC07"]);
    for (const ex of MDL40687_QCM_COMPETENCES) {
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
    expect(MDL40687_EXERCICES).toHaveLength(10);
    expect(MDL40687_EXERCICES_COMPLETS).toHaveLength(16);
    MDL40687_EXERCICES.forEach((ex, i) => {
      expect(ex.titre).toMatch(new RegExp(`^Exercice ${i + 1} — `));
      expect(ex.points).toBe(20);
      expect(ex.reponseAttendue).toMatch(/Barème/);
    });
    for (const qcm of [MDL40687_QCM_DEBUT, MDL40687_QCM_FIN]) {
      expect(qcm).toHaveLength(10);
      qcm.forEach(q => {
        expect(q.options).toHaveLength(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(4);
        expect(q.question).not.toMatch(/[A-D]\)/);
      });
    }
    expect(MDL40687_EVAL_PACK.exerciceIntermediaire.questions).toHaveLength(4);
    expect(MDL40687_EVAL_PACK.evaluationFinale.exercices).toHaveLength(6);
    for (const k of ["reglementaire", "metier", "technologique"] as const) {
      expect(MDL40687_VEILLE_PACK[k].length).toBeGreaterThanOrEqual(3);
      MDL40687_VEILLE_PACK[k].forEach(r => expect(r.lien).toMatch(/^https:\/\//));
    }
    expect(JSON.stringify(MDL40687_CONTENT_PACK.ressources)).toContain("https://www.francecompetences.fr/recherche/rncp/40687/");
  });

  it("fiche RNCP40687 : 13 blocs officiels, matières totalisant 1 350 h, exercices CFA et missions", () => {
    const fiche = RNCP_FICHES.find(f => f.code === "RNCP40687")!;
    expect(fiche).toBeTruthy();
    expect(RNCP_FICHES.filter(f => f.code === "RNCP40687")).toHaveLength(1);
    expect(fiche.blocsCompetences).toHaveLength(13);
    expect(fiche.blocsCompetences[0].competences).toHaveLength(6);
    expect(fiche.blocsCompetences[1].competences).toHaveLength(6);
    expect(fiche.blocsCompetences[2].competences).toHaveLength(4);
    expect(fiche.blocsCompetences[3].competences).toHaveLength(4);
    const total = fiche.blocsCompetences.flatMap(b => b.matieres).reduce((a, m) => a + parseInt(m.volume), 0);
    expect(total).toBe(1350);
    // Chaque matière alimente des exercices CFA propres au diplôme, différents d'un apprenti à l'autre
    for (const m of fiche.blocsCompetences.flatMap(b => b.matieres)) {
      for (let k = 0; k < 5; k++) {
        const ex = getMDL40687ExerciceCFA(m.competence, k, 0, noms[0]);
        expect(ex, `${m.competence} #${k}`).not.toBeNull();
        expect(ex!.note).toBeGreaterThanOrEqual(2.5);
        expect(ex!.reponse).not.toMatch(/\{|\}/);
      }
      const copies = noms.slice(0, 4).map((s, i) => getMDL40687ExerciceCFA(m.competence, 0, i, s)!.reponse);
      expect(new Set(copies).size, m.competence).toBe(4);
    }
    // Missions entreprise : toutes les compétences professionnelles (BC01 à BC04) ont une mission concrète
    for (const c of fiche.blocsCompetences.slice(0, 4).flatMap(b => b.competences)) {
      expect(mdl40687MissionEntreprise(c), c).not.toBeNull();
    }
  });

  it("moteur humanisé : 12 apprentis, 12 réponses différentes à chaque question", () => {
    for (const k of ["debut", "fin"] as const) expect(MDL40687_QUESTIONS_OUVERTES[k]).toHaveLength(10);
    for (const debut of [true, false]) {
      const copies = noms.map((s, i) => getMDL40687AutoAnswers(s.nom, s.prenom, s.civilite, debut, 10, i));
      for (let q = 0; q < 10; q++) {
        expect(new Set(copies.map(c => c.reponses[q])).size, `${debut ? "début" : "fin"} Q${q + 1}`).toBe(12);
      }
      expect(copies.every(c => c.reponses.every(r => !/\{|\}/.test(r)))).toBe(true);
      if (!debut) expect(copies.every(c => c.scores.every(sc => sc >= 0.5))).toBe(true);
    }
    // Début : notes variées, toujours au plus 6 / 10
    const tot = (i: number) => getMDL40687AutoAnswers("NOM" + i, "Prenom", "Mme", true, 10, i).scores.reduce((a, b) => a + b, 0);
    expect(new Set(Array.from({ length: 8 }, (_, i) => tot(i))).size).toBeGreaterThanOrEqual(4);
    for (let i = 0; i < 24; i++) expect(tot(i)).toBeLessThanOrEqual(6);
    expect(mdl40687Seed("VIDAL", "Marc")).toBe(mdl40687Seed("vidal", "MARC"));
  });

  it("mises en situation : 8 copies différentes par exercice, sans marqueur d'accord", () => {
    MDL40687_EXERCICES.forEach((ex, ei) => {
      const prods = noms.slice(0, 8).map((s, i) => pickMDL40687ExerciceAnswer(FORMATION_MDL40687.intitule, "RNCP40687", ei, i, s, ex.titre));
      expect(new Set(prods).size, ex.titre).toBe(8);
      prods.forEach(p => expect(p!).not.toMatch(/\{|\}/));
    });
    expect(pickMDL40687ExerciceAnswer(OLD_BAC_PRO.intitule, OLD_BAC_PRO.codeRNCP, 0, 0, noms[0], "BC01")).toBeNull();
  });

  it("besoins, positionnement et notes propres à chaque apprenti", () => {
    const besoins = noms.map((s, i) => getMDL40687EvalBesoins(s, true, i));
    expect(new Set(besoins.map(b => b.objectif)).size).toBe(12);
    expect(new Set(besoins.map(b => b.attentes)).size).toBe(12);
    expect(besoins.every(b => !/\{|\}/.test(Object.values(b).join(" ")))).toBe(true);
    expect(besoins.every(b => !/€/.test(b.budget) && /OPCO/.test(b.budget))).toBe(true);
    const principaux = noms.map((s, i) => getMDL40687Besoin(s.nom, s.prenom, s.civilite, i));
    expect(new Set(principaux).size).toBe(12);
    const notes = Array.from({ length: 8 }, (_, i) => mdl40687NoteDebutSur20(i));
    expect(new Set(notes).size).toBe(8);
    for (let i = 0; i < 50; i++) {
      expect(mdl40687NoteDebutSur20(i)).toBeLessThanOrEqual(12);
      const rep = mdl40687ReponsesQcmDebut(MDL40687_QCM_DEBUT, i, "NOM" + i, "Prenom");
      const bonnes = rep.filter((r, qi) => r === MDL40687_QCM_DEBUT[qi].correctIndex).length;
      expect(bonnes).toBe(mdl40687BonnesQcmDebut(MDL40687_QCM_DEBUT.length, i));
    }
    for (let ex = 0; ex < 16; ex++) {
      expect(new Set(Array.from({ length: 6 }, (_, i) => mdl40687NoteExercice(i, ex, true))).size).toBe(6);
      expect(new Set(Array.from({ length: 6 }, (_, i) => mdl40687NoteExercice(i, ex, false))).size).toBe(6);
    }
  });

  it("support de cours : chapitres avec quiz et cas pratique corrigé, plafond de 60 pages (≤ 440 000 caractères)", () => {
    const chapitres = getMDL40687Chapters();
    expect(chapitres.length).toBeGreaterThanOrEqual(12);
    const taille = chapitres.flatMap(c => c.sections).reduce((a, s) => a + s.content.length, 0);
    expect(taille).toBeGreaterThanOrEqual(380_000);
    expect(taille).toBeLessThanOrEqual(440_000);
    for (const c of chapitres) {
      expect(c.sections.some(s => /Quiz du chapitre/.test(s.title)), c.title).toBe(true);
      expect(c.sections.some(s => /Cas pratique corrigé/.test(s.title)), c.title).toBe(true);
    }
    const tout = chapitres.flatMap(c => c.sections).map(s => s.content).join(" ");
    expect(tout).toContain("ALPIDIS LOGISTIQUE");
    expect(tout).toMatch(/Sujet blanc|sujet blanc/);
    expect(tout).toMatch(/Glossaire|glossaire/);
    expect(tout).not.toMatch(/\$\{/);
  });
});

describe("BAC PRO Métiers de la logistique RNCP40687 — câblage", () => {
  it("getContentKey route vers MDL40687", async () => {
    const { getEvalContent, getQuestionsOuvertes, generateStagiaireOpenAnswers } = await import("@/lib/evalContent");
    const ev = getEvalContent(FORMATION_MDL40687.intitule);
    expect(ev.exercices[0].titre).toBe(MDL40687_EXERCICES[0].titre);
    expect(ev.exercices).toHaveLength(16);
    expect(ev.qcmPositionnement).toEqual(MDL40687_QCM_DEBUT);
    expect(ev.qcmFinal).toEqual(MDL40687_QCM_FIN);
    expect(getEvalContent(OLD_BAC_PRO.intitule).qcmPositionnement).not.toEqual(MDL40687_QCM_DEBUT);
    const qo = getQuestionsOuvertes(FORMATION_MDL40687.intitule);
    expect(qo.debut).toEqual(MDL40687_QUESTIONS_OUVERTES.debut);
    const copies = noms.slice(0, 4).map((s, i) =>
      generateStagiaireOpenAnswers(qo.debut, i, true, s, FORMATION_MDL40687).map(a => a.reponse).join("|"));
    expect(new Set(copies).size).toBe(4);
  }, 60_000);

  it("support de cours et vidéos propres au diplôme ; l'ancien Bac pro Logistique garde les siens", async () => {
    const { getCourseChapters, getYoutubeVideos } = await import("@/lib/courseContent");
    expect(getCourseChapters(FORMATION_MDL40687.intitule)).toEqual(getMDL40687Chapters());
    expect(getCourseChapters(OLD_BAC_PRO.intitule)).not.toEqual(getMDL40687Chapters());
    expect(getYoutubeVideos(FORMATION_MDL40687.intitule)[0].title).toMatch(/logistique/i);
  }, 60_000);
});
