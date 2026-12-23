import { describe, it, expect, afterEach } from "vitest";
import {
  FORMATION_NTCB2, NTCB2_EXERCICES, NTCB2_QCM_COMPETENCES, NTCB2_QCM_DEBUT, NTCB2_QCM_FIN,
  NTCB2_CONTENT_PACK, NTCB2_EVAL_PACK, NTCB2_VEILLE_PACK, NTCB2_EXERCICES_COMPLETS, NTCB2_COMPETENCES,
} from "@/lib/ntcBloc2Preset";
import {
  isNTCB2Formation, getNTCB2AutoAnswers, getNTCB2EvalBesoins, getNTCB2Besoin, pickNTCB2ExerciceAnswer,
  ntcb2NoteDebutSur20, ntcb2BonnesQcmDebut, ntcb2ReponsesQcmDebut, ntcb2NoteExercice, ntcb2Seed,
  NTCB2_QUESTIONS_OUVERTES,
} from "@/lib/ntcBloc2Humanized";
import { getNTCBloc2Chapters } from "@/lib/courseContentNTCBloc2";
import { getNTCChapters } from "@/lib/courseContentNTC";
import { getCourseChapters } from "@/lib/courseContent";
import { getEvalContent, getQuestionsOuvertes, hasEvalContentDedie } from "@/lib/evalContent";
import { SAMPLE_FORMATIONS } from "@/lib/sampleData";
import { clearFormationPresets, registerFormationPreset, getFormationPreset, type FormationPreset } from "@/lib/formationPresets/registry";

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

/** Empreinte FNV-1a d'un contenu (preuve que le TP NTC complet n'a pas bougé). */
function empreinte(v: unknown): string {
  const src = JSON.stringify(v);
  let h = 2166136261;
  for (let i = 0; i < src.length; i++) { h ^= src.charCodeAt(i); h = Math.imul(h, 16777619); }
  return `${src.length}:${(h >>> 0).toString(16)}`;
}

const noms = Array.from({ length: 12 }, (_, i) => ({
  nom: `NOM${i}`, prenom: i % 2 ? "Julie" : "Karim", civilite: i % 2 ? "Mme" : "M.", entreprise: "",
}));

const TITRE_BLOC2 = "Négocier une solution technique et commerciale et consolider l'expérience client – Bloc 2 du titre professionnel Négociateur technico-commercial (RNCP39063)";
const TITRE_BLOC1 = "Élaborer une stratégie de prospection et la mettre en œuvre – Bloc 1 du titre professionnel Négociateur technico-commercial (RNCP39063)";
const TITRES_TP_COMPLET = [
  "Titre Professionnel Négociateur Technico-Commercial (TP NTC)",
  "TP Négociateur technico-commercial",
  "Négociateur technico-commercial – RNCP39063",
];

/** Empreintes du TP NTC complet relevées AVANT l'ajout du bloc 2 (origin/main 70afee26). */
const EMPREINTE_NTC_CHAPITRES = "55477:323c0091";
const EMPREINTES_NTC_EVAL: Record<string, string> = {
  [TITRES_TP_COMPLET[0]]: "12014:d04a938",
  [TITRES_TP_COMPLET[1]]: "6994:b1f73b78",
  [TITRES_TP_COMPLET[2]]: "6994:b1f73b78",
};
const EMPREINTES_NTC_QO: Record<string, string> = {
  [TITRES_TP_COMPLET[0]]: "5794:bba7c3ae",
  [TITRES_TP_COMPLET[1]]: "5794:bba7c3ae",
  [TITRES_TP_COMPLET[2]]: "5794:bba7c3ae",
};

describe("Bloc 2 du TP NTC (RNCP39063BC02) — formation exemple 35 h à distance", () => {
  it("formation conforme au dossier : 35 h sur 2 semaines, distanciel, 2 000 €, objectifs BC02-1 à BC02-5", () => {
    expect(FORMATION_NTCB2.intitule).toBe(TITRE_BLOC2);
    expect(FORMATION_NTCB2.codeRNCP).toBe("RNCP39063");
    expect(FORMATION_NTCB2.duree).toBe("35 heures réparties sur 2 semaines");
    expect(FORMATION_NTCB2.modalites).toBe("distanciel");
    expect(FORMATION_NTCB2.lieu).toBe("Google Meet / Zoom");
    expect(FORMATION_NTCB2.tarif).toBe("2 000,00 €");
    expect(FORMATION_NTCB2.formateur).toBe("");
    expect(FORMATION_NTCB2.dateDebut).toBe("2027-03-22");
    expect(FORMATION_NTCB2.dateFin).toBe("2027-04-02");
    for (const c of ["BC02-1", "BC02-2", "BC02-3", "BC02-4", "BC02-5"]) expect(FORMATION_NTCB2.objectifs).toContain(c);
    for (const m of ["MODULE 1", "MODULE 2", "MODULE 3", "(14 h)", "(12 h)", "(9 h)"]) expect(FORMATION_NTCB2.programme).toContain(m);
    expect(FORMATION_NTCB2.methodesEvaluation).toMatch(/SWOT/);
    expect(FORMATION_NTCB2.methodesEvaluation).toMatch(/alternent/);
    expect(NTCB2_COMPETENCES).toHaveLength(5);
    expect(SAMPLE_FORMATIONS.filter(f => f.intitule === TITRE_BLOC2)).toHaveLength(1);
  });

  it("isNTCB2Formation : vrai pour le bloc 2 seulement, jamais pour le TP complet ni le bloc 1", () => {
    expect(isNTCB2Formation(TITRE_BLOC2, "RNCP39063")).toBe(true);
    expect(isNTCB2Formation("Bloc 2 du titre professionnel Négociateur technico-commercial")).toBe(true);
    expect(isNTCB2Formation("NTC – bloc n° 2 – RNCP39063")).toBe(true);
    expect(isNTCB2Formation("Négocier une solution", "RNCP39063BC02")).toBe(true);
    expect(isNTCB2Formation(TITRE_BLOC1, "RNCP39063")).toBe(false);
    for (const t of TITRES_TP_COMPLET) expect(isNTCB2Formation(t, "RNCP39063"), t).toBe(false);
    expect(isNTCB2Formation("", "RNCP39063")).toBe(false);
    expect(isNTCB2Formation("Bloc 2 du titre professionnel Assistant ressources humaines")).toBe(false);
    expect(isNTCB2Formation("Négociateur technico-commercial – bloc 20")).toBe(false);
    expect(isNTCB2Formation(undefined)).toBe(false);
    const autres = SAMPLE_FORMATIONS.filter(f => f.intitule !== TITRE_BLOC2 && isNTCB2Formation(f.intitule, f.codeRNCP));
    expect(autres.map(f => f.intitule)).toEqual([]);
  });

  it("collision de code : le TP NTC complet garde exactement son contenu, bloc 1 et bloc 2 ne se mélangent pas", () => {
    const ntc = getNTCChapters();
    for (const t of TITRES_TP_COMPLET) {
      expect(getCourseChapters(t)).toEqual(ntc);
      expect(empreinte(getEvalContent(t)), t).toBe(EMPREINTES_NTC_EVAL[t]);
      expect(empreinte(getQuestionsOuvertes(t)), t).toBe(EMPREINTES_NTC_QO[t]);
      expect(getEvalContent(t).exercices.some(e => /Hydralis|BC02-/.test(e.titre + e.consigne))).toBe(false);
    }
    expect(empreinte(ntc)).toBe(EMPREINTE_NTC_CHAPITRES);

    const b2 = getNTCBloc2Chapters();
    expect(getCourseChapters(TITRE_BLOC2)).toEqual(b2);
    expect(getEvalContent(TITRE_BLOC2).exercices.map(e => e.titre)).toEqual(NTCB2_EXERCICES_COMPLETS.map(e => e.titre));
    expect(getEvalContent(TITRE_BLOC2).competences).toEqual(NTCB2_COMPETENCES);
    expect(getQuestionsOuvertes(TITRE_BLOC2)).toEqual(NTCB2_QUESTIONS_OUVERTES);
    expect(hasEvalContentDedie(TITRE_BLOC2)).toBe(true);
    // Le bloc 1 ne reçoit jamais le contenu du bloc 2 (et réciproquement, le bloc 2 n'est pas le TP).
    expect(getCourseChapters(TITRE_BLOC1)).not.toEqual(b2);
    expect(getEvalContent(TITRE_BLOC1)).not.toBe(getEvalContent(TITRE_BLOC2));
    expect(getCourseChapters(TITRE_BLOC2)).not.toEqual(ntc);
    expect(pickNTCB2ExerciceAnswer(TITRE_BLOC1, "RNCP39063", 0, 0, noms[0], NTCB2_EXERCICES[0].titre)).toBeNull();
    expect(pickNTCB2ExerciceAnswer(TITRES_TP_COMPLET[0], "RNCP39063", 0, 0, noms[0], NTCB2_EXERCICES[0].titre)).toBeNull();
  });

  describe("registre des presets : le code RNCP39063 seul ne donne jamais le preset du titre à un bloc", () => {
    afterEach(clearFormationPresets);
    it("un preset enregistré pour le TP complet n'est pas servi au bloc 2", () => {
      const tp = TITRES_TP_COMPLET[0];
      const p: FormationPreset = {
        id: "00000000-0000-0000-0000-0000000ntc01", intitule: tp, intitule_normalise: tp.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(),
        code_rncp: "RNCP39063", duree_heures: 595, type_action: "apprentissage", statut: "valide", created_by: "test",
        progression: { completed: ["plan", "evaluations"], leases: {}, paused: false },
        data: {
          plan: { formation: {}, competences: [], besoins: { besoinsList: [], syntheseHtml: "", adaptationsHtml: "" }, chapters: [], reference: null },
          evaluations: { exercices: [], qcmCompetences: [], qcmDebut: [], qcmFin: [], questionsOuvertesDebut: [], questionsOuvertesFin: [], exerciceIntermediaire: { titre: "", contexte: "", questions: [] }, evaluationFinale: { titre: "", exercices: [], grille: [] } },
        },
      };
      registerFormationPreset(p);
      expect(getFormationPreset({ intitule: tp, codeRNCP: "RNCP39063" })?.id).toBe(p.id);
      expect(getFormationPreset({ intitule: "Autre intitulé du titre NTC", codeRNCP: "RNCP39063" })?.id).toBe(p.id);
      expect(getFormationPreset({ intitule: TITRE_BLOC2, codeRNCP: "RNCP39063" })).toBeNull();
      expect(getFormationPreset({ intitule: TITRE_BLOC1, codeRNCP: "RNCP39063" })).toBeNull();
    });
  });

  it("10 mises en situation corrigées (grille + points) et 5 QCM de 10 questions, un par compétence", () => {
    expect(NTCB2_EXERCICES).toHaveLength(10);
    NTCB2_EXERCICES.forEach((ex, i) => {
      expect(ex.titre).toMatch(new RegExp(`^Exercice ${i + 1} — BC02-[1-5] : `));
      expect(ex.points).toBe(20);
      expect(ex.reponseAttendue).toMatch(/Grille : /);
      // Somme des points de la grille = 20
      const grille = ex.reponseAttendue.split("Grille : ")[1];
      const total = [...grille.matchAll(/(\d+)(?=[,.]|$)/g)].reduce((a, m) => a + parseInt(m[1], 10), 0);
      expect(total, ex.titre).toBe(20);
      expect(ex.consigne + ex.reponseAttendue).not.toMatch(/[A-D]\)/);
    });
    expect(NTCB2_EXERCICES.map(e => e.titre.match(/BC02-\d/)![0])).toEqual(["BC02-1", "BC02-2", "BC02-3", "BC02-4", "BC02-5", "BC02-2", "BC02-3", "BC02-3", "BC02-4", "BC02-5"]);
    expect(NTCB2_QCM_COMPETENCES.map(q => q.titre.match(/BC02-\d/)![0])).toEqual(["BC02-1", "BC02-2", "BC02-3", "BC02-4", "BC02-5"]);
    for (const ex of NTCB2_QCM_COMPETENCES) {
      const { questions, correct } = parseQCM(ex.consigne, ex.reponseAttendue);
      expect(questions, ex.titre).toHaveLength(10);
      questions.forEach(q => {
        expect(q.opts, `${ex.titre} Q${q.num}`).toHaveLength(4);
        expect(q.enonce.length).toBeGreaterThan(10);
        expect(q.enonce).not.toMatch(/[A-D]\)/);
        expect(correct[q.num], `${ex.titre} Q${q.num}`).toMatch(/^[A-D]$/);
      });
      expect(new Set(Object.values(correct)).size, ex.titre).toBeGreaterThanOrEqual(3);
    }
    for (const qcm of [NTCB2_QCM_DEBUT, NTCB2_QCM_FIN]) {
      expect(qcm).toHaveLength(10);
      qcm.forEach(q => { expect(q.options).toHaveLength(4); expect(q.correctIndex).toBeGreaterThanOrEqual(0); expect(q.correctIndex).toBeLessThan(4); });
    }
    expect(NTCB2_EVAL_PACK.exerciceIntermediaire.questions).toHaveLength(4);
    expect(NTCB2_EVAL_PACK.evaluationFinale.exercices).toHaveLength(5);
    expect(NTCB2_EVAL_PACK.evaluationFinale.exercices.map(e => e.reponseAttendue).join(" ")).toMatch(/Grille/);
    expect(NTCB2_EVAL_PACK.evaluationFinale.titre).toMatch(/négociation|SWOT|relation client/i);
    expect(NTCB2_CONTENT_PACK.besoins.besoinsList.length).toBeGreaterThanOrEqual(8);
    expect(NTCB2_CONTENT_PACK.ressources.videos.length).toBeGreaterThanOrEqual(8);
  });

  it("règle impérative : les évaluations alternent exercices pratiques et QCM", () => {
    const estQcm = (t: string) => /^QCM\b/.test(t);
    const types = NTCB2_EXERCICES_COMPLETS.map(e => estQcm(e.titre));
    expect(NTCB2_EXERCICES_COMPLETS).toHaveLength(15);
    // Les 10 premières évaluations (une par jour, jusqu'à 10 jours) alternent strictement.
    expect(types.slice(0, 10)).toEqual([false, true, false, true, false, true, false, true, false, true]);
    // Sur 9 jours (session de référence, lundi de Pâques férié) : 5 mises en situation et 4 QCM.
    expect(types.slice(0, 9).filter(Boolean)).toHaveLength(4);
    // Jamais deux QCM d'affilée ; chaque QCM suit la mise en situation de la même compétence.
    for (let i = 1; i < types.length; i++) expect(types[i] && types[i - 1]).toBe(false);
    for (let i = 0; i < 5; i++) {
      const c = NTCB2_EXERCICES_COMPLETS[2 * i].titre.match(/BC02-\d/)![0];
      expect(NTCB2_EXERCICES_COMPLETS[2 * i + 1].titre).toContain(c);
    }
    // Le contenu d'évaluation lu par le catalogue suit le même ordre.
    expect(getEvalContent(TITRE_BLOC2).exercices.slice(0, 10).map(e => estQcm(e.titre))).toEqual(types.slice(0, 10));
  });

  it("veille : textes réels (Code de commerce L441-1 / L441-10, Code civil, RGPD, eIDAS), exploitation datée", () => {
    const regl = JSON.stringify(NTCB2_VEILLE_PACK.reglementaire);
    for (const m of [/L441-10/, /L441-1\b/, /D441-5/, /1119/, /2016\/679/, /1er septembre 2027/]) expect(regl).toMatch(m);
    expect(JSON.stringify(NTCB2_VEILLE_PACK.technologique)).toMatch(/910\/2014/);
    expect(JSON.stringify(NTCB2_VEILLE_PACK.metier)).toMatch(/RNCP39063/);
    for (const k of ["reglementaire", "metier", "technologique"] as const) {
      expect(NTCB2_VEILLE_PACK[k].length).toBeGreaterThanOrEqual(4);
      NTCB2_VEILLE_PACK[k].forEach(r => {
        expect(r.lien).toMatch(/^https:\/\//);
        expect(r.exploitation).toMatch(/^Preuve : .+ Action : /);
        expect(r.date).toMatch(/^[A-ZÉ][a-zéû]+ 2026$/);
      });
    }
  });

  it("calculs des corrigés justes (marge, taux de marque, prix plancher, NPS, indicateurs)", () => {
    const ex3 = NTCB2_EXERCICES[2].reponseAttendue;
    expect(46400 - 32480).toBe(13920);
    expect(ex3).toContain("13 920");
    expect(Math.round((13920 / 46400) * 100)).toBe(30);
    expect((32480 / 0.75).toFixed(2)).toBe("43306.67");
    expect(ex3).toContain("43 306,67");
    const ex6 = NTCB2_EXERCICES[5].reponseAttendue;
    expect(ex6).toContain("55 680");
    expect(((24500 - 17900) / 24500 * 100).toFixed(1)).toBe("26.9");
    expect(((11800 - 7800) / 11800 * 100).toFixed(1)).toBe("33.9");
    expect((13920 / 32480 * 100).toFixed(1)).toBe("42.9");
    expect((46400 / 9400).toFixed(1)).toBe("4.9");
    expect(((54 - 26) / 120 * 100).toFixed(1)).toBe("23.3");
    expect(NTCB2_EXERCICES[9].reponseAttendue).toContain("23,3");
    expect((152300 / 180000 * 100).toFixed(1)).toBe("84.6");
    expect(Math.round(152300 / 6)).toBe(25383);
  });

  it("support de cours : 8 chapitres par module, environ 60 pages (420 000 à 460 000 caractères), quiz et cas pratique corrigés par chapitre", () => {
    const chapitres = getNTCBloc2Chapters();
    expect(chapitres).toHaveLength(8);
    const taille = chapitres.reduce((a, c) => a + c.title.length + c.description.length + c.sections.reduce((b, s) => b + s.title.length + s.content.length, 0), 0);
    // Consigne permanente : support de cours plafonné à 60 pages, soit ≈ 440 000 caractères HTML.
    expect(taille, `taille ${taille}`).toBeGreaterThanOrEqual(420_000);
    expect(taille, `taille ${taille}`).toBeLessThanOrEqual(460_000);
    chapitres.forEach((c, i) => {
      expect(c.title).toMatch(new RegExp(`^Chapitre ${i + 1} – Module [123] : `));
      expect(c.sections.length).toBeGreaterThanOrEqual(7);
      expect(c.sections.some(s => /Quiz de fin de chapitre/i.test(s.title)), c.title).toBe(true);
      expect(c.sections.some(s => /Cas pratique corrigé/i.test(s.title)), c.title).toBe(true);
      const quiz = c.sections.find(s => /Quiz/i.test(s.title))!;
      expect(quiz.content, c.title).toMatch(/Corrigé/);
      c.sections.forEach(s => expect(s.content, `${c.title} / ${s.title}`).not.toMatch(/\$\{|`/));
    });
    const modules = chapitres.map(c => c.title.match(/Module (\d)/)![1]);
    expect(new Set(modules)).toEqual(new Set(["1", "2", "3"]));
    const tout = JSON.stringify(chapitres);
    expect(tout).toMatch(/Hydralis/);
    expect(tout).toMatch(/fictif|fictive/);
  });

  it("questions ouvertes : 10 au début et 10 à la fin, dans l'ordre des exercices 1 à 10", () => {
    for (const k of ["debut", "fin"] as const) {
      const qs = NTCB2_QUESTIONS_OUVERTES[k];
      expect(qs).toHaveLength(10);
      expect(new Set(qs.map(q => q.question)).size).toBe(10);
      qs.forEach(q => { expect(q.question.length).toBeGreaterThan(20); expect(q.reponseAttendue.length).toBeGreaterThan(40); });
    }
    const fin = NTCB2_QUESTIONS_OUVERTES.fin.map(q => q.question);
    expect(fin[0]).toMatch(/Présentez Hydralis/);
    expect(fin[1]).toMatch(/besoin/);
    expect(fin[2]).toMatch(/préparé la négociation/);
    expect(fin[3]).toMatch(/bilan/);
    expect(fin[4]).toMatch(/réclamation/);
    expect(fin[5]).toMatch(/chiffrage/);
    expect(fin[6]).toMatch(/objections/);
    expect(fin[7]).toMatch(/conclu/);
    expect(fin[8]).toMatch(/SWOT/);
    expect(fin[9]).toMatch(/relation client/);
  });

  it("groupe de 12 stagiaires : aucune réponse identique à la même question, réponses déterministes", () => {
    for (const debut of [true, false]) {
      const copies = noms.map((s, i) => getNTCB2AutoAnswers(s.nom, s.prenom, s.civilite, debut, 10, i));
      for (let q = 0; q < 10; q++) {
        expect(new Set(copies.map(c => c.reponses[q])).size, `${debut ? "début" : "fin"} Q${q + 1}`).toBe(12);
      }
      expect(copies.every(c => c.reponses.every(r => !/\{|\}/.test(r)))).toBe(true);
      if (debut) expect(copies.every(c => c.scores.some(sc => sc < 1))).toBe(true);
      else expect(copies.every(c => c.scores.every(sc => sc >= 0.5))).toBe(true);
    }
    const a = getNTCB2AutoAnswers("MARTIN", "Sophie", "Mme", true);
    expect(getNTCB2AutoAnswers("Martin", "sophie", "Mme", true)).toEqual(a);
    expect(ntcb2Seed("MARTIN", "Sophie")).toBe(ntcb2Seed("martin", "SOPHIE"));
    expect(getNTCB2AutoAnswers("DURAND", "Paul", "M.", true)).not.toEqual(getNTCB2AutoAnswers("LEROY", "Marc", "M.", true));
  });

  it("mises en situation : 8 copies différentes par exercice, jamais pour un QCM", () => {
    NTCB2_EXERCICES.forEach((ex, ei) => {
      const prods = noms.slice(0, 8).map((s, i) => pickNTCB2ExerciceAnswer(TITRE_BLOC2, "RNCP39063", ei, i, s, ex.titre));
      expect(new Set(prods).size, ex.titre).toBe(8);
      prods.forEach(p => expect(p!).not.toMatch(/\{|\}/));
      // Banque choisie par le titre « Exercice N », pas par le rang dans la liste alternée.
      expect(pickNTCB2ExerciceAnswer(TITRE_BLOC2, "RNCP39063", ei + 7, 0, noms[0], ex.titre)).toBe(prods[0]);
    });
    for (const q of NTCB2_QCM_COMPETENCES) expect(pickNTCB2ExerciceAnswer(TITRE_BLOC2, "RNCP39063", 1, 0, noms[0], q.titre)).toBeNull();
    const avecEnt = pickNTCB2ExerciceAnswer(TITRE_BLOC2, "", 0, 0, { ...noms[0], entreprise: "SARL TEST" }, NTCB2_EXERCICES[0].titre);
    expect(avecEnt).toMatch(/^J'ai rattaché l'exercice à la situation commerciale de SARL TEST\./);
    const fem = Array.from({ length: 8 }, (_, i) => pickNTCB2ExerciceAnswer(TITRE_BLOC2, "", 0, i, { nom: "X" + i, prenom: "Julie", civilite: "Mme" }, NTCB2_EXERCICES[0].titre)).join(" ");
    expect(fem).not.toMatch(/\{|\}/);
    expect(fem).toMatch(/commerciale|vendeuse|itinérante/);
  });

  it("notes : QCM de début au plus 12/20, réponses du QCM cohérentes avec la note, notes d'exercices variées", () => {
    const notes = noms.slice(0, 8).map((s, i) => ntcb2NoteDebutSur20(i, s.nom, s.prenom));
    expect(new Set(notes).size).toBe(8);
    expect(Math.max(...notes)).toBeLessThanOrEqual(12);
    noms.forEach((s, i) => {
      const bonnes = ntcb2BonnesQcmDebut(10, i, s.nom, s.prenom);
      const rep = ntcb2ReponsesQcmDebut(NTCB2_QCM_DEBUT, i, s.nom, s.prenom);
      expect(rep.filter((r, qi) => r === NTCB2_QCM_DEBUT[qi].correctIndex)).toHaveLength(bonnes);
    });
    const qcm = Array.from({ length: 6 }, (_, i) => ntcb2NoteExercice(i, 1, true));
    expect(new Set(qcm).size).toBe(6);
    qcm.forEach(n => expect(n).toBeLessThanOrEqual(10));
  });

  it("besoins : profils, diplômes et disponibilités propres à chaque stagiaire, créneaux de la session", () => {
    const evals = noms.map((s, i) => getNTCB2EvalBesoins(s, false, i));
    expect(new Set(evals.map(e => e.objectif)).size).toBe(12);
    expect(new Set(noms.map((s, i) => getNTCB2Besoin(s.nom, s.prenom, s.civilite, i))).size).toBe(12);
    evals.forEach(e => {
      expect(e.disponibilites).toMatch(/09h00/);
      expect(Object.values(e).join(" ")).not.toMatch(/\{|\}/);
    });
    expect(getNTCB2EvalBesoins({ ...noms[0], entreprise: "SARL TEST" }, true, 0).raisonSociale).toBe("SARL TEST");
  });
});
