import { describe, it, expect, afterEach } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";
import {
  FORMATION_NTCB1, NTCB1_EXERCICES, NTCB1_QCM_COMPETENCES, NTCB1_QCM_DEBUT, NTCB1_QCM_FIN,
  NTCB1_CONTENT_PACK, NTCB1_EVAL_PACK, NTCB1_VEILLE_PACK, NTCB1_EXERCICES_COMPLETS,
} from "@/lib/ntcBloc1Preset";
import {
  isNTCB1Formation, getNTCB1AutoAnswers, getNTCB1EvalBesoins, getNTCB1Besoin, pickNTCB1ExerciceAnswer,
  ntcb1NoteDebutSur20, ntcb1BonnesQcmDebut, ntcb1ReponsesQcmDebut, ntcb1NoteExercice, ntcb1Seed,
  NTCB1_QUESTIONS_OUVERTES,
} from "@/lib/ntcBloc1Humanized";
import { SAMPLE_FORMATIONS } from "@/lib/sampleData";
import { clearFormationPresets, getFormationPreset, normaliseTitle, registerFormationPreset, type FormationPreset } from "@/lib/formationPresets/registry";

/** Preset enregistré minimal (comme un preset venu de la base). */
const fixture = {
  id: "fixture", intitule: "x", intitule_normalise: "x", code_rncp: null, duree_heures: 35, type_action: "actions-formation",
  statut: "valide", created_by: "test",
  data: { plan: { formation: {}, competences: [], besoins: { besoinsList: [], syntheseHtml: "", adaptationsHtml: "" }, chapters: [], reference: null }, evaluations: { exercices: [], qcmCompetences: [], qcmDebut: [], qcmFin: [], questionsOuvertesDebut: [], questionsOuvertesFin: [] } },
  progression: { completed: [], leases: {}, paused: false },
} as unknown as FormationPreset;

const lire = (p: string) => readFileSync(resolve(process.cwd(), p), "utf-8");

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

/** Mot attendu dans chacune des 8 copies de chaque mise en situation (diagnostic puis C1 à C4). */
const MOTS_EXERCICES = [/riorités/, /[Vv]eille/, /SWOT/, /objectif|SMART/i, /[Pp]lan d'actions/, /3 ans|opposition|minimisation/i, /[Aa]ccroche|[Ss]tandard/, /[Ss]équence|E-mail|e-mail/, /%/, /[Aa]ctions?|[Cc]auses/];

/** Intitulés du TP NTC complet (gabarit CFA) et du bloc 2 : jamais le contenu du bloc 1. */
const TP_COMPLET = "Titre Professionnel Négociateur Technico-Commercial (TP NTC)";
const TP_COMPLET_2 = "TP Négociateur technico-commercial";
const BLOC_2 = "Négocier une solution technique et commerciale et consolider l'expérience client – Bloc 2 du titre professionnel Négociateur technico-commercial (RNCP39063)";
const VAE_NTC = "Accompagnement VAE – Négociateur Technico-Commercial (RNCP39063)";

describe("Bloc 1 NTC (RNCP39063BC01) — formation exemple", () => {
  it("intitulé, durée, modalités, lieu, tarif et dates conformes au dossier", () => {
    expect(FORMATION_NTCB1.intitule).toBe("Élaborer une stratégie de prospection et la mettre en œuvre – Bloc 1 du titre professionnel Négociateur technico-commercial (RNCP39063)");
    expect(FORMATION_NTCB1.codeRNCP).toBe("RNCP39063");
    expect(FORMATION_NTCB1.duree).toBe("35 heures réparties sur 3 semaines");
    expect(FORMATION_NTCB1.modalites).toBe("distanciel");
    expect(FORMATION_NTCB1.lieu).toBe("Google Meet / Zoom");
    expect(FORMATION_NTCB1.tarif).toBe("2 000,00 €");
    expect(FORMATION_NTCB1.formateur).toBe("");
    expect(FORMATION_NTCB1.nombreParticipants).toBe("8");
    expect(FORMATION_NTCB1.dateDebut).toBe("2027-03-01");
    expect(FORMATION_NTCB1.dateFin).toBe("2027-03-19");
    for (const c of ["BC01-1", "BC01-2", "BC01-3", "BC01-4"]) expect(FORMATION_NTCB1.objectifs).toContain(c);
    expect(FORMATION_NTCB1.programme).toMatch(/Module 1 – Veille commerciale et plan d'actions commerciales \(17 h\)/);
    expect(FORMATION_NTCB1.programme).toMatch(/Module 2 – Prospecter un secteur et analyser ses performances \(18 h\)/);
    expect(FORMATION_NTCB1.methodesEvaluation).toMatch(/matrice SWOT/);
    expect(FORMATION_NTCB1.moyensPedagogiques).toMatch(/margement électronique par demi-journée/);
    expect(SAMPLE_FORMATIONS.filter(f => f.intitule === FORMATION_NTCB1.intitule)).toHaveLength(1);
    expect(SAMPLE_FORMATIONS.filter(f => f.intitule === TP_COMPLET)).toHaveLength(1);
  });

  it("aiguillage par intitulé : bloc 1 seulement, jamais le TP complet, le bloc 2 ni la VAE", () => {
    expect(isNTCB1Formation(FORMATION_NTCB1.intitule, FORMATION_NTCB1.codeRNCP)).toBe(true);
    expect(isNTCB1Formation(FORMATION_NTCB1.intitule)).toBe(true);
    expect(isNTCB1Formation("ELABORER UNE STRATEGIE DE PROSPECTION ET LA METTRE EN OEUVRE")).toBe(true);
    expect(isNTCB1Formation("TP NTC – Bloc 1", "RNCP39063")).toBe(true);
    expect(isNTCB1Formation("Négociateur technico-commercial – BC01")).toBe(true);
    for (const t of [TP_COMPLET, TP_COMPLET_2, BLOC_2, VAE_NTC, "Négociateur technico-commercial – Bloc 10", "Prospection commerciale", ""]) {
      expect(isNTCB1Formation(t, "RNCP39063"), t).toBe(false);
    }
    expect(isNTCB1Formation(undefined, "RNCP39063")).toBe(false);
    expect(isNTCB1Formation("Stratégie de prospection", "RNCP39063BC01")).toBe(true);
    expect(isNTCB1Formation(BLOC_2, "RNCP39063BC02")).toBe(false);
    expect(isNTCB1Formation("Bloc 1 – Product Builder No-Code", "RNCP41480")).toBe(false);
    const autres = SAMPLE_FORMATIONS.filter(f => f.intitule !== FORMATION_NTCB1.intitule && isNTCB1Formation(f.intitule, f.codeRNCP));
    expect(autres.map(f => f.intitule)).toEqual([]);
  });

  it("4 QCM de 10 questions (un par compétence) au format du générateur", () => {
    expect(NTCB1_QCM_COMPETENCES.map(q => q.titre.match(/C\d/)![0])).toEqual(["C1", "C2", "C3", "C4"]);
    for (const ex of NTCB1_QCM_COMPETENCES) {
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
  });

  it("10 mises en situation corrigées avec grille et points (diagnostic puis C1 à C4)", () => {
    expect(NTCB1_EXERCICES).toHaveLength(10);
    NTCB1_EXERCICES.forEach((ex, i) => {
      expect(ex.titre).toMatch(new RegExp(`^Exercice ${i + 1} — `));
      expect(ex.points).toBe(20);
      expect(ex.reponseAttendue).toMatch(/Grille et points : .*\(total 20\)/);
      const pts = [...ex.reponseAttendue.split("Grille et points :")[1].matchAll(/ (\d+)(?=,| \(total)/g)].map(m => parseInt(m[1]));
      expect(pts.reduce((a, b) => a + b, 0), ex.titre).toBe(20);
      expect(ex.consigne + ex.reponseAttendue).not.toMatch(/[A-D]\)/);
    });
    expect(NTCB1_EXERCICES.slice(1).map(e => e.titre.match(/C\d/)![0])).toEqual(["C1", "C1", "C2", "C2", "C3", "C3", "C3", "C4", "C4"]);
    const corriges = NTCB1_EXERCICES.map(e => e.consigne + " " + e.reponseAttendue).join(" ");
    expect(corriges).toMatch(/Valvéo/);
    expect(corriges).toMatch(/533 appels/);
    expect(corriges).toMatch(/L34-5/);
  });

  it("règle impérative : exercices pratiques et QCM alternés, jamais que des QCM ni que des exercices", () => {
    const estQcm = NTCB1_EXERCICES_COMPLETS.map(e => /^QCM\b/.test(e.titre));
    expect(NTCB1_EXERCICES_COMPLETS).toHaveLength(14);
    expect(estQcm.filter(Boolean)).toHaveLength(4);
    // Les dossiers prennent les N premières évaluations (une par jour ou par semaine) : dès N = 2, les deux formes.
    for (let n = 2; n <= estQcm.length; n++) {
      const debut = estQcm.slice(0, n);
      expect(debut.some(Boolean), `N = ${n}`).toBe(true);
      expect(debut.some(q => !q), `N = ${n}`).toBe(true);
    }
    // Jamais deux QCM de suite, jamais plus de trois exercices de suite.
    let suiteEx = 0;
    estQcm.forEach((q, i) => {
      if (q) { expect(estQcm[i + 1], `position ${i}`).not.toBe(true); suiteEx = 0; }
      else { suiteEx++; expect(suiteEx, `position ${i}`).toBeLessThanOrEqual(3); }
    });
    // Chaque compétence : un QCM et au moins deux mises en situation.
    for (const c of ["C1", "C2", "C3", "C4"]) {
      const liste = NTCB1_EXERCICES_COMPLETS.filter(e => new RegExp(`\\b${c}\\b`).test(e.titre));
      expect(liste.filter(e => /^QCM/.test(e.titre)), c).toHaveLength(1);
      expect(liste.filter(e => /^Exercice/.test(e.titre)).length, c).toBeGreaterThanOrEqual(2);
    }
    // Les mises en situation gardent l'ordre 1 à 10.
    expect(NTCB1_EXERCICES_COMPLETS.filter(e => /^Exercice/.test(e.titre)).map(e => e.titre)).toEqual(NTCB1_EXERCICES.map(e => e.titre));
    expect(NTCB1_CONTENT_PACK.exercises).toBe(NTCB1_EXERCICES_COMPLETS);
  });

  it("positionnement, cas intermédiaire et évaluation finale avec grille proche de l'épreuve", () => {
    for (const qcm of [NTCB1_QCM_DEBUT, NTCB1_QCM_FIN]) {
      expect(qcm).toHaveLength(10);
      qcm.forEach(q => {
        expect(q.options).toHaveLength(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(4);
      });
    }
    expect(NTCB1_EVAL_PACK.exerciceIntermediaire.questions).toHaveLength(4);
    const finale = NTCB1_EVAL_PACK.evaluationFinale.exercices;
    expect(finale).toHaveLength(5);
    finale.forEach(e => expect(e.reponseAttendue).toMatch(/Grille : /));
    const tout = JSON.stringify(finale);
    for (const m of [/SWOT/, /diaporama de 10 à 12 diapositives/, /prospection téléphonique/, /[Tt]ableau de bord/]) expect(tout).toMatch(m);
    expect(NTCB1_CONTENT_PACK.ressources.videos.length).toBeGreaterThanOrEqual(8);
  });

  it("veilles : textes réels (RGPD, Informatique et libertés, L34-5, démarchage), exploitation datée", () => {
    const regl = JSON.stringify(NTCB1_VEILLE_PACK.reglementaire);
    for (const m of [/2016\/679/, /78-17/, /L34-5/, /2025-594/, /11 août 2026/, /2021-131/, /D6313-3-1/]) expect(regl + JSON.stringify(NTCB1_VEILLE_PACK), String(m)).toMatch(m);
    expect(JSON.stringify(NTCB1_VEILLE_PACK.technologique)).toMatch(/2024\/1689/);
    expect(JSON.stringify(NTCB1_VEILLE_PACK.metier)).toMatch(/francecompetences\.fr\/recherche\/rncp\/39063/);
    for (const k of ["reglementaire", "metier", "technologique"] as const) {
      expect(NTCB1_VEILLE_PACK[k].length).toBeGreaterThanOrEqual(4);
      NTCB1_VEILLE_PACK[k].forEach(r => {
        expect(r.lien).toMatch(/^https:\/\//);
        expect(r.exploitation).toMatch(/^Preuve : .+ Action : /);
        expect(r.date).toMatch(/^[A-ZÉ][a-zéû]+ 2026$/);
      });
    }
  });

  it("questions ouvertes : 10 au début et 10 à la fin, dans l'ordre des mises en situation", () => {
    for (const k of ["debut", "fin"] as const) {
      const qs = NTCB1_QUESTIONS_OUVERTES[k];
      expect(qs).toHaveLength(10);
      expect(new Set(qs.map(q => q.question)).size).toBe(10);
    }
    const fin = NTCB1_QUESTIONS_OUVERTES.fin.map(q => q.question);
    expect(fin[0]).toMatch(/diagnostic/i);
    expect(fin[1]).toMatch(/veille/);
    expect(fin[2]).toMatch(/SWOT/);
    expect(fin[3]).toMatch(/entonnoir/);
    expect(fin[4]).toMatch(/plan d'actions/);
    expect(fin[5]).toMatch(/fichier/);
    expect(fin[6]).toMatch(/script d'appel/);
    expect(fin[7]).toMatch(/multicanale/);
    expect(fin[8]).toMatch(/tableau de bord/);
    expect(fin[9]).toMatch(/actions correctives/);
  });

  it("groupe de 12 stagiaires : réponses toutes différentes, déterministes", () => {
    for (const debut of [true, false]) {
      const copies = noms.map((s, i) => getNTCB1AutoAnswers(s.nom, s.prenom, s.civilite, debut, 10, i));
      for (let q = 0; q < 10; q++) {
        expect(new Set(copies.map(c => c.reponses[q])).size, `${debut ? "début" : "fin"} Q${q + 1}`).toBe(12);
      }
      expect(copies.every(c => c.reponses.every(r => !/\{|\}/.test(r)))).toBe(true);
      if (debut) expect(copies.every(c => c.scores.some(sc => sc < 1))).toBe(true);
      else expect(copies.every(c => c.scores.every(sc => sc >= 0.5))).toBe(true);
    }
    const a = getNTCB1AutoAnswers("MARTIN", "Sophie", "Mme", true);
    expect(getNTCB1AutoAnswers("Martin", "sophie", "Mme", true)).toEqual(a);
    expect(ntcb1Seed("MARTIN", "Sophie")).toBe(ntcb1Seed("martin", "SOPHIE"));
  });

  it("mises en situation : 8 copies différentes par exercice, tirées de la bonne banque, accords justes", () => {
    NTCB1_EXERCICES.forEach((ex, ei) => {
      const prods = noms.slice(0, 8).map((s, i) => pickNTCB1ExerciceAnswer(FORMATION_NTCB1.intitule, "RNCP39063", ei, i, s, ex.titre));
      expect(new Set(prods).size, ex.titre).toBe(8);
      prods.forEach((p, i) => {
        expect(p, `${ex.titre} copie ${i}`).toMatch(MOTS_EXERCICES[ei]);
        expect(p!, `${ex.titre} copie ${i}`).not.toMatch(/\{|\}/);
      });
      // La position dans la liste alternée ne change pas la copie : la banque suit le numéro de l'exercice.
      expect(pickNTCB1ExerciceAnswer(FORMATION_NTCB1.intitule, "RNCP39063", ei + 3, 0, noms[0], ex.titre)).toBe(prods[0]);
    });
    const avecEnt = pickNTCB1ExerciceAnswer(FORMATION_NTCB1.intitule, "", 0, 0, { ...noms[0], entreprise: "SARL TEST" }, NTCB1_EXERCICES[0].titre);
    expect(avecEnt).toMatch(/^J'ai rattaché l'exercice à la situation de SARL TEST\./);
    for (const t of [TP_COMPLET, BLOC_2]) expect(pickNTCB1ExerciceAnswer(t, "RNCP39063", 0, 0, noms[0], "C1")).toBeNull();
    const fem = Array.from({ length: 8 }, (_, i) => pickNTCB1ExerciceAnswer(FORMATION_NTCB1.intitule, "", 0, i, { nom: "X" + i, prenom: "Julie", civilite: "Mme" }, NTCB1_EXERCICES[0].titre)).join(" ");
    expect(fem).not.toMatch(/\bcommercial\b|\bassistant\b|\btechnicien\b|\bvendeur\b|\bdemandeur\b|\bitinérant\b|\bchargé(?!e)|\bconducteur\b/i);
    const masc = Array.from({ length: 8 }, (_, i) => pickNTCB1ExerciceAnswer(FORMATION_NTCB1.intitule, "", 0, i, { nom: "Y" + i, prenom: "Karim", civilite: "M." }, NTCB1_EXERCICES[0].titre)).join(" ");
    expect(masc).not.toMatch(/\bcommerciale\b|\bassistante\b|\btechnicienne\b|\bvendeuse\b|\bdemandeuse\b|\bitinérante\b|\bchargée\b|\bconductrice\b/i);
  });

  it("évaluation des besoins : réponses propres à chaque stagiaire", () => {
    const besoins = noms.map((s, i) => getNTCB1EvalBesoins(s, true, i));
    expect(new Set(besoins.map(b => b.objectif)).size).toBe(12);
    expect(new Set(besoins.map(b => b.attentes)).size).toBe(12);
    expect(new Set(besoins.map(b => b.diplome)).size).toBe(12);
    expect(besoins.every(b => !/\{|\}/.test(Object.values(b).join(" ")))).toBe(true);
    expect(besoins.every(b => /trois semaines/.test(b.disponibilites))).toBe(true);
    const seize = Array.from({ length: 16 }, (_, i) => getNTCB1Besoin("N" + i, "P", "M.", i));
    expect(new Set(seize).size).toBe(16);
    const sansEnt = getNTCB1EvalBesoins(noms[0], false, 0);
    expect(sansEnt.raisonSociale).toBe("/");
    expect(sansEnt.budget).toMatch(/France Travail/);
  });

  it("positionnement de début : jamais au-dessus de 12/20 ni de 6/10 aux questions ouvertes, notes variées", () => {
    const notes = Array.from({ length: 8 }, (_, i) => ntcb1NoteDebutSur20(i));
    expect(new Set(notes).size).toBe(8);
    const ouv = Array.from({ length: 8 }, (_, i) => getNTCB1AutoAnswers("NOM" + i, "Prenom", "Mme", true, 10, i).scores.reduce((a, b) => a + b, 0));
    expect(new Set(ouv).size).toBeGreaterThanOrEqual(3);
    for (let i = 0; i < 100; i++) {
      const tot = getNTCB1AutoAnswers("NOM" + i, "Prenom", "Mme", true, 10, i).scores.reduce((a, b) => a + b, 0);
      expect(tot, `stagiaire ${i}`).toBeLessThanOrEqual(6);
      const rep = ntcb1ReponsesQcmDebut(NTCB1_QCM_DEBUT, i, "NOM" + i, "Prenom");
      const bonnes = rep.filter((r, qi) => r === NTCB1_QCM_DEBUT[qi].correctIndex).length;
      expect(bonnes).toBe(ntcb1BonnesQcmDebut(NTCB1_QCM_DEBUT.length, i));
      expect(bonnes * 2).toBeLessThanOrEqual(12);
    }
    for (let ex = 0; ex < 14; ex++) {
      expect(new Set(Array.from({ length: 6 }, (_, i) => ntcb1NoteExercice(i, ex, true))).size).toBe(6);
      expect(new Set(Array.from({ length: 6 }, (_, i) => ntcb1NoteExercice(i, ex, false))).size).toBe(6);
    }
  });

  it("aucune personne réelle : formateur vide, le nom du dossier source n'apparaît nulle part", () => {
    const sources = [
      lire("src/lib/ntcBloc1Preset.ts"), lire("src/lib/ntcBloc1Humanized.ts"),
      ...[1, 2, 3, 4, 5, 6, 7].map(n => lire(`src/lib/ntcBloc1/chapitre${n}.ts`)),
    ].join(" ");
    expect(sources).not.toMatch(/BRINET|HARID|KASSIOPEE/i);
    expect(lire("src/lib/ntcBloc1Humanized.ts")).not.toMatch(/[A-D]\)/);
  });
});

describe("Bloc 1 NTC — câblage et isolation du TP complet et du bloc 2", () => {
  afterEach(clearFormationPresets);

  it("l'évaluation du bloc 1 utilise ses exercices, QCM et questions ouvertes", async () => {
    const { getEvalContent, getQuestionsOuvertes } = await import("@/lib/evalContent");
    const ev = getEvalContent(FORMATION_NTCB1.intitule);
    expect(ev.exercices.map(e => e.titre)).toEqual(NTCB1_EXERCICES_COMPLETS.map(e => e.titre));
    expect(ev.qcmPositionnement).toEqual(NTCB1_QCM_DEBUT);
    expect(ev.qcmFinal).toEqual(NTCB1_QCM_FIN);
    expect(getQuestionsOuvertes(FORMATION_NTCB1.intitule).debut.map(q => q.question)).toEqual(NTCB1_QUESTIONS_OUVERTES.debut.map(q => q.question));
  }, 60_000);

  it("le TP NTC complet garde son contenu (évaluations, questions, support), le bloc 2 ne reçoit pas le bloc 1", async () => {
    const { getEvalContent, getQuestionsOuvertes } = await import("@/lib/evalContent");
    const { getCourseChapters } = await import("@/lib/courseContent");
    const { getNTCChapters } = await import("@/lib/courseContentNTC");
    const { getNTCBloc1Chapters } = await import("@/lib/courseContentNTCBloc1");
    // Gabarit CFA « Titre Professionnel Négociateur Technico-Commercial (TP NTC) » : contenu NTC d'origine.
    const evTp = getEvalContent(TP_COMPLET);
    expect(evTp.exercices[0].titre).toBe("Veille concurrentielle et analyse de marché");
    expect(getQuestionsOuvertes(TP_COMPLET).debut[0].question).toBe("Avez-vous déjà exercé une activité commerciale ou de prospection ?");
    for (const t of [TP_COMPLET, TP_COMPLET_2, VAE_NTC]) {
      const ev = getEvalContent(t);
      expect(ev.qcmPositionnement, t).not.toEqual(NTCB1_QCM_DEBUT);
      expect(ev.exercices.map(e => e.titre), t).not.toContain(NTCB1_EXERCICES[0].titre);
      expect(getQuestionsOuvertes(t).debut.map(q => q.question), t).not.toEqual(NTCB1_QUESTIONS_OUVERTES.debut.map(q => q.question));
      expect(getCourseChapters(t), t).not.toEqual(getNTCBloc1Chapters());
    }
    for (const t of [TP_COMPLET, TP_COMPLET_2]) expect(getCourseChapters(t), t).toEqual(getNTCChapters());
    const bloc2Eval = getEvalContent(BLOC_2);
    expect(bloc2Eval.qcmPositionnement).not.toEqual(NTCB1_QCM_DEBUT);
    expect(bloc2Eval.exercices.map(e => e.titre)).not.toContain(NTCB1_EXERCICES[0].titre);
    expect(getCourseChapters(BLOC_2)).not.toEqual(getNTCBloc1Chapters());
    expect(getCourseChapters(FORMATION_NTCB1.intitule)).toEqual(getNTCBloc1Chapters());
  }, 60_000);

  it("un preset enregistré pour le code RNCP39063 (TP complet) ne remplace jamais le bloc 1", () => {
    const tp = { ...fixture, id: "tp-ntc", code_rncp: "RNCP39063", intitule: TP_COMPLET_2, intitule_normalise: "tp negociateur technico commercial" };
    registerFormationPreset(tp);
    expect(getFormationPreset({ intitule: TP_COMPLET_2, codeRNCP: "RNCP39063" })?.id).toBe("tp-ntc");
    expect(getFormationPreset({ intitule: FORMATION_NTCB1.intitule, codeRNCP: "RNCP39063" })).toBeNull();
    expect(getFormationPreset({ intitule: BLOC_2, codeRNCP: "RNCP39063" })).toBeNull();
    const bloc1 = { ...fixture, id: "bloc1", code_rncp: "RNCP39063", intitule: FORMATION_NTCB1.intitule, intitule_normalise: normaliseTitle(FORMATION_NTCB1.intitule) };
    registerFormationPreset(bloc1);
    expect(getFormationPreset({ intitule: FORMATION_NTCB1.intitule, codeRNCP: "RNCP39063" })?.id).toBe("bloc1");
    expect(getFormationPreset({ intitule: BLOC_2, codeRNCP: "RNCP39063" })).toBeNull();
    expect(getFormationPreset({ intitule: TP_COMPLET_2, codeRNCP: "RNCP39063" })?.id).toBe("tp-ntc");
  });

  it("support de cours : 7 chapitres (modules 1, 2 et préparation), quiz et cas corrigés, environ 60 pages", async () => {
    const { getCourseChapters } = await import("@/lib/courseContent");
    const chapitres = getCourseChapters(FORMATION_NTCB1.intitule);
    expect(chapitres).toHaveLength(7);
    chapitres.forEach(ch => {
      const titres = ch.sections.map(s => s.title).join(" | ");
      expect(titres, ch.title).toMatch(/Quiz corrigé/);
      expect(titres, ch.title).toMatch(/Cas pratique corrigé/);
    });
    expect(chapitres.slice(0, 3).every(c => /Module 1/.test(c.title))).toBe(true);
    expect(chapitres.slice(3, 6).every(c => /Module 2/.test(c.title))).toBe(true);
    expect(chapitres[6].title).toMatch(/Préparation aux épreuves/);
    const html = chapitres.flatMap(c => c.sections.map(s => s.content)).join(" ");
    const texte = html.replace(/<[^>]+>/g, " ");
    for (const c of ["BC01-1", "BC01-2", "BC01-3", "BC01-4", "RNCP39063BC01"]) expect(texte).toContain(c);
    // Support plafonné à environ 60 pages : 420 000 à 460 000 caractères HTML.
    expect(html.length).toBeGreaterThanOrEqual(420_000);
    expect(html.length).toBeLessThanOrEqual(460_000);
    expect(texte).toMatch(/Valvéo/);
    expect(texte).toMatch(/entreprise (entièrement )?fictive/);
    expect(html).not.toMatch(/\$\{/);
  }, 60_000);

  it("le programme du dossier n'ajoute pas le détail REAC de tous les blocs au bloc 1", async () => {
    const src = lire("src/lib/documentGenerator.ts");
    expect(src).toMatch(/const isNTCProg = [^;\n]*!isNTCB1Formation\(f\.intitule, f\.codeRNCP\) && \(/);
  });
});
