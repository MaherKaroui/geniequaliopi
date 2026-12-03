import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";
import {
  FORMATION_EXC21, EXC21_EXERCICES, EXC21_QCM_COMPETENCES, EXC21_QCM_DEBUT, EXC21_QCM_FIN,
  EXC21_CONTENT_PACK, EXC21_EVAL_PACK, EXC21_VEILLE_PACK, EXC21_EXERCICES_COMPLETS,
} from "@/lib/excelPerf21hPreset";
import {
  isEXC21Formation, getEXC21AutoAnswers, getEXC21EvalBesoins, getEXC21Besoin, pickEXC21ExerciceAnswer,
  exc21NoteDebutSur20, exc21BonnesQcmDebut, exc21ReponsesQcmDebut, exc21NoteExercice, exc21Seed,
  EXC21_QUESTIONS_OUVERTES,
} from "@/lib/excelPerf21hHumanized";
import { isIAP21Formation } from "@/lib/iaPro21hHumanized";
import { SAMPLE_FORMATIONS } from "@/lib/sampleData";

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

/** Mot attendu dans chacune des 8 copies de chaque mise en situation (diagnostic puis C1 à C5). */
const MOTS_EXERCICES = [/riorités/, /RECHERCHEX/, /SOMME\.SI\.ENS/, /validation/i, /Power Query/, /croisé/i, /segment/i, /indicateur/i, /protég/i, /macro/i];

const INTERDITS_NON_CERTIFIANT = /certification|RNCP\d|\bRS\d{3,}|jury|\bCPF\b|France Compétences/i;

const ANCIEN_EXCEL = "Excel Professionnel – Niveau Avancé";
const INTITULE_IAP21 = "Intelligence artificielle : intégrer les outils d'IA dans son activité professionnelle – 21 h";

describe("Excel perfectionnement – 21 h — formation exemple non certifiante", () => {
  it("intitulé, durée, modalités, lieu, tarif et dates conformes à la fiche", () => {
    expect(FORMATION_EXC21.intitule).toBe("Excel perfectionnement : fonctions avancées, tableaux croisés dynamiques et tableaux de bord – 21 h");
    expect(FORMATION_EXC21.duree).toBe("21 heures (3 jours de 7 h)");
    expect(FORMATION_EXC21.modalites).toBe("distanciel");
    expect(FORMATION_EXC21.lieu).toBe("Google Meet / Zoom");
    expect(FORMATION_EXC21.codeRNCP || "").toBe("");
    expect(FORMATION_EXC21.tarif).toBe("1 050,00 €");
    expect(FORMATION_EXC21.formateur).toBe("");
    expect(FORMATION_EXC21.publicVise).toMatch(/demandeurs d'emploi/);
    expect(FORMATION_EXC21.methodesEvaluation).toMatch(/attestation de fin de formation/);
    expect(FORMATION_EXC21.moyensPedagogiques).toMatch(/Google Meet ou Zoom/);
    expect(FORMATION_EXC21.moyensPedagogiques).toMatch(/margement électronique par demi-journée/);
    expect(FORMATION_EXC21.prerequis).toMatch(/Excel 2016-2019/);
    expect(FORMATION_EXC21.dateDebut).toBe("2026-09-14");
    expect(FORMATION_EXC21.dateFin).toBe("2026-09-16");
    const jours = (new Date(FORMATION_EXC21.dateFin).getTime() - new Date(FORMATION_EXC21.dateDebut).getTime()) / 86400000 + 1;
    expect(jours).toBe(3);
    for (const j of ["JOUR 1", "JOUR 2", "JOUR 3"]) expect(FORMATION_EXC21.programme).toContain(j);
    for (const c of ["C1", "C2", "C3", "C4", "C5"]) expect(FORMATION_EXC21.objectifs).toContain(c);
    expect(SAMPLE_FORMATIONS.filter(f => f.intitule === FORMATION_EXC21.intitule)).toHaveLength(1);
    expect(SAMPLE_FORMATIONS.filter(f => f.intitule === ANCIEN_EXCEL)).toHaveLength(1);
  });

  it("isEXC21Formation : vrai pour l'intitulé, faux pour l'ancien exemple Excel et les autres formations", () => {
    expect(isEXC21Formation(FORMATION_EXC21.intitule, FORMATION_EXC21.codeRNCP)).toBe(true);
    expect(isEXC21Formation("EXCEL PERFECTIONNEMENT")).toBe(true);
    expect(isEXC21Formation("Excel – tableaux croisés dynamiques et tableaux de bord")).toBe(true);
    expect(isEXC21Formation(ANCIEN_EXCEL)).toBe(false);
    expect(isEXC21Formation("Excel avancé")).toBe(false);
    expect(isEXC21Formation("Bureautique : Word, Excel, PowerPoint")).toBe(false);
    expect(isEXC21Formation("Perfectionnement en anglais professionnel")).toBe(false);
    expect(isEXC21Formation(undefined)).toBe(false);
    expect(isIAP21Formation(FORMATION_EXC21.intitule)).toBe(false);
    expect(isEXC21Formation(INTITULE_IAP21)).toBe(false);
    const autres = SAMPLE_FORMATIONS.filter(f => f.intitule !== FORMATION_EXC21.intitule && isEXC21Formation(f.intitule, f.codeRNCP));
    expect(autres.map(f => f.intitule)).toEqual([]);
  });

  it("5 QCM de 10 questions au format du générateur, sans « A) » dans les énoncés", () => {
    expect(EXC21_QCM_COMPETENCES.map(q => q.titre.match(/C\d/)![0])).toEqual(["C1", "C2", "C3", "C4", "C5"]);
    for (const ex of EXC21_QCM_COMPETENCES) {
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
    expect(EXC21_EXERCICES).toHaveLength(10);
    expect(EXC21_EXERCICES_COMPLETS).toHaveLength(15);
    EXC21_EXERCICES.forEach((ex, i) => {
      expect(ex.titre).toMatch(new RegExp(`^Exercice ${i + 1} — `));
      expect(ex.points).toBe(20);
      expect(ex.reponseAttendue).toMatch(/Barème/);
      expect(ex.consigne + ex.reponseAttendue).not.toMatch(/[A-D]\)/);
    });
    expect(EXC21_EXERCICES.slice(1).map(e => e.titre.match(/C\d/)![0])).toEqual(["C1", "C1", "C2", "C2", "C3", "C3", "C4", "C4", "C5"]);
    // Fil rouge Distrilux et syntaxe française (séparateur « ; »)
    const corriges = EXC21_EXERCICES.map(e => e.consigne + " " + e.reponseAttendue).join(" ");
    expect(corriges).toMatch(/Distrilux/);
    expect(corriges).toMatch(/RECHERCHEX\([^)]*;/);
    expect(corriges).toMatch(/SOMME\.SI\.ENS\([^)]*;/);
    for (const qcm of [EXC21_QCM_DEBUT, EXC21_QCM_FIN]) {
      expect(qcm).toHaveLength(10);
      qcm.forEach(q => {
        expect(q.options).toHaveLength(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(4);
      });
    }
    expect(EXC21_EVAL_PACK.exerciceIntermediaire.questions).toHaveLength(4);
    expect(EXC21_EVAL_PACK.evaluationFinale.exercices).toHaveLength(5);
    expect(EXC21_CONTENT_PACK.ressources.videos.length).toBeGreaterThanOrEqual(8);
    EXC21_CONTENT_PACK.ressources.videos.forEach(v =>
      expect(v.url).toMatch(/^https:\/\/(www\.youtube\.com\/results\?search_query=|support\.microsoft\.com\/|learn\.microsoft\.com\/|www\.cnil\.fr\/)/));
  });

  it("veille : sources officielles vérifiables (Microsoft, CNIL, RGPD), exploitation datée", () => {
    const regl = JSON.stringify(EXC21_VEILLE_PACK.reglementaire);
    expect(regl).toMatch(/CNIL/);
    expect(regl).toMatch(/2016\/679/);
    expect(regl).toMatch(/minimisation/);
    expect(regl).toMatch(/D6313-3-1/);
    const techno = JSON.stringify(EXC21_VEILLE_PACK.technologique);
    expect(techno).toMatch(/learn\.microsoft\.com|support\.microsoft\.com/);
    expect(techno).toMatch(/macros/i);
    for (const k of ["reglementaire", "metier", "technologique"] as const) {
      expect(EXC21_VEILLE_PACK[k].length).toBeGreaterThanOrEqual(4);
      EXC21_VEILLE_PACK[k].forEach(r => {
        expect(r.lien).toMatch(/^https:\/\//);
        expect(r.exploitation).toMatch(/^Preuve : .+ Action : /);
        expect(r.date).toMatch(/^[A-ZÉ][a-zéû]+ 2026$/);
      });
    }
  });

  it("questions ouvertes : 10 au début et 10 à la fin, dans l'ordre des mises en situation", () => {
    for (const k of ["debut", "fin"] as const) {
      const qs = EXC21_QUESTIONS_OUVERTES[k];
      expect(qs).toHaveLength(10);
      expect(new Set(qs.map(q => q.question)).size).toBe(10);
      qs.forEach(q => {
        expect(q.question.length).toBeGreaterThan(20);
        expect(q.reponseAttendue.length).toBeGreaterThan(40);
      });
    }
    const fin = EXC21_QUESTIONS_OUVERTES.fin.map(q => q.question);
    expect(fin[0]).toMatch(/diagnostic/i);
    expect(fin[1]).toMatch(/RECHERCHEX/);
    expect(fin[2]).toMatch(/SOMME\.SI\.ENS/);
    expect(fin[3]).toMatch(/validation/);
    expect(fin[4]).toMatch(/Power Query/);
    expect(fin[5]).toMatch(/tableau croisé/);
    expect(fin[6]).toMatch(/segments/);
    expect(fin[7]).toMatch(/tableau de bord/);
    expect(fin[8]).toMatch(/protégé/);
    expect(fin[9]).toMatch(/macro/);
  });

  it("groupe de 12 stagiaires : aucune réponse identique à la même question", () => {
    for (const debut of [true, false]) {
      const copies = noms.map((s, i) => getEXC21AutoAnswers(s.nom, s.prenom, s.civilite, debut, 10, i));
      for (let q = 0; q < 10; q++) {
        expect(new Set(copies.map(c => c.reponses[q])).size, `${debut ? "début" : "fin"} Q${q + 1}`).toBe(12);
      }
      expect(copies.every(c => c.reponses.every(r => !/\{|\}/.test(r)))).toBe(true);
      if (debut) expect(copies.every(c => c.scores.some(sc => sc < 1))).toBe(true);
      else expect(copies.every(c => c.scores.every(sc => sc >= 0.5))).toBe(true);
    }
    const a = getEXC21AutoAnswers("MARTIN", "Sophie", "Mme", true);
    expect(getEXC21AutoAnswers("Martin", "sophie", "Mme", true)).toEqual(a);
    expect(exc21Seed("MARTIN", "Sophie")).toBe(exc21Seed("martin", "SOPHIE"));
  });

  it("mises en situation : 8 copies différentes par exercice, tirées de la bonne banque", () => {
    EXC21_EXERCICES.forEach((ex, ei) => {
      const prods = noms.slice(0, 8).map((s, i) => pickEXC21ExerciceAnswer(FORMATION_EXC21.intitule, "", ei, i, s, ex.titre));
      expect(new Set(prods).size, ex.titre).toBe(8);
      prods.forEach((p, i) => {
        expect(p, `${ex.titre} copie ${i}`).toMatch(MOTS_EXERCICES[ei]);
        expect(p!, `${ex.titre} copie ${i}`).not.toMatch(/\{|\}/);
      });
      expect(pickEXC21ExerciceAnswer(FORMATION_EXC21.intitule, "", ei + 3, 0, noms[0], ex.titre)).toBe(prods[0]);
    });
    const avecEnt = pickEXC21ExerciceAnswer(FORMATION_EXC21.intitule, "", 0, 0, { ...noms[0], entreprise: "SARL TEST" }, EXC21_EXERCICES[0].titre);
    expect(avecEnt).toMatch(/^J'ai rattaché l'exercice aux fichiers de SARL TEST\./);
    expect(pickEXC21ExerciceAnswer(ANCIEN_EXCEL, "", 0, 0, noms[0], "C1")).toBeNull();
    expect(pickEXC21ExerciceAnswer(INTITULE_IAP21, "", 0, 0, noms[0], "C1")).toBeNull();
    // Accords : une stagiaire n'est jamais « commercial », « contrôleur », « indépendant »…
    const fem = Array.from({ length: 8 }, (_, i) => pickEXC21ExerciceAnswer(FORMATION_EXC21.intitule, "", 0, i, { nom: "X" + i, prenom: "Julie", civilite: "Mme" }, EXC21_EXERCICES[0].titre)).join(" ");
    expect(fem).not.toMatch(/\bcommercial\b|\bassistant\b|\bcontrôleur\b|\bindépendant\b|\bconsultant\b|\bdemandeur\b|\bancien\b|\bitinérant\b/i);
    const masc = Array.from({ length: 8 }, (_, i) => pickEXC21ExerciceAnswer(FORMATION_EXC21.intitule, "", 0, i, { nom: "Y" + i, prenom: "Karim", civilite: "M." }, EXC21_EXERCICES[0].titre)).join(" ");
    expect(masc).not.toMatch(/\bcommerciale\b|\bassistante\b|\bcontrôleuse\b|\bindépendante\b|\bconsultante\b|\bdemandeuse\b|\bancienne\b|\bitinérante\b/i);
  });

  it("évaluation des besoins : réponses propres à chaque stagiaire, classe virtuelle sur trois jours", () => {
    const besoins = noms.map((s, i) => getEXC21EvalBesoins(s, true, i));
    expect(new Set(besoins.map(b => b.objectif)).size).toBe(12);
    expect(new Set(besoins.map(b => b.attentes)).size).toBe(12);
    expect(new Set(besoins.map(b => b.diplome)).size).toBe(12);
    expect(besoins.every(b => !/\{|\}/.test(Object.values(b).join(" ")))).toBe(true);
    expect(besoins.every(b => /trois jours|trois journées/.test(b.disponibilites))).toBe(true);
    expect(besoins.every(b => /plan de développement des compétences/.test(b.budget))).toBe(true);
    const besoinsPrincipaux = noms.map((s, i) => getEXC21Besoin(s.nom, s.prenom, s.civilite, i));
    expect(new Set(besoinsPrincipaux).size).toBe(12);
    expect(besoinsPrincipaux.every(b => b.length > 20 && !/\{|\}/.test(b))).toBe(true);
    // 16 profils : 16 stagiaires consécutifs ont 16 besoins différents
    const seize = Array.from({ length: 16 }, (_, i) => getEXC21Besoin("N" + i, "P", "M.", i));
    expect(new Set(seize).size).toBe(16);
    const sansEnt = getEXC21EvalBesoins(noms[0], false, 0);
    expect(sansEnt.raisonSociale).toBe("/");
    expect(sansEnt.budget).toMatch(/France Travail/);
  });

  it("positionnement de début : notes différentes, jamais au-dessus de 12/20", () => {
    const notes = Array.from({ length: 8 }, (_, i) => exc21NoteDebutSur20(i));
    expect(new Set(notes).size).toBe(8);
    expect(Math.max(...notes)).toBeLessThanOrEqual(12);
    const ouv = Array.from({ length: 8 }, (_, i) =>
      getEXC21AutoAnswers("NOM" + i, "Prenom", "Mme", true, 10, i).scores.reduce((a, b) => a + b, 0));
    expect(new Set(ouv).size).toBe(8);
    for (let i = 0; i < 100; i++) {
      const tot = getEXC21AutoAnswers("NOM" + i, "Prenom", "Mme", true, 10, i).scores.reduce((a, b) => a + b, 0);
      expect(tot, `stagiaire ${i}`).toBeLessThanOrEqual(6);
      expect(exc21NoteDebutSur20(i)).toBeLessThanOrEqual(12);
      expect(exc21BonnesQcmDebut(10, i) * 2).toBeLessThanOrEqual(12);
      const rep = exc21ReponsesQcmDebut(EXC21_QCM_DEBUT, i, "NOM" + i, "Prenom");
      const bonnes = rep.filter((r, qi) => r === EXC21_QCM_DEBUT[qi].correctIndex).length;
      expect(bonnes).toBe(exc21BonnesQcmDebut(EXC21_QCM_DEBUT.length, i));
      expect(bonnes * 2).toBeLessThanOrEqual(12);
    }
  });

  it("exercices : notes différentes d'un stagiaire à l'autre", () => {
    for (let ex = 0; ex < 15; ex++) {
      expect(new Set(Array.from({ length: 6 }, (_, i) => exc21NoteExercice(i, ex, true))).size).toBe(6);
      expect(new Set(Array.from({ length: 6 }, (_, i) => exc21NoteExercice(i, ex, false))).size).toBe(6);
    }
  });

  it("formation non certifiante : aucune mention de certification, RNCP, RS, jury, CPF ou France Compétences", () => {
    const preset = lire("src/lib/excelPerf21hPreset.ts");
    const moteur = lire("src/lib/excelPerf21hHumanized.ts");
    for (const src of [preset, moteur]) expect(src).not.toMatch(INTERDITS_NON_CERTIFIANT);
    expect(moteur).not.toMatch(/[A-D]\)/);
    const textes = [
      ...EXC21_QUESTIONS_OUVERTES.debut, ...EXC21_QUESTIONS_OUVERTES.fin,
    ].map(q => q.question + " " + q.reponseAttendue).join(" ");
    expect(textes).not.toMatch(/[A-D]\)/);
  });

  it("aucun texte du preset ni des copies ne parle de RNCP, CPF, jury ou formation certifiante", () => {
    const { codeRNCP: _code, ...champs } = FORMATION_EXC21;
    void _code;
    const copies = EXC21_EXERCICES.flatMap((ex, ei) =>
      noms.slice(0, 8).map((s, i) => pickEXC21ExerciceAnswer(FORMATION_EXC21.intitule, "", ei, i, s, ex.titre) || ""));
    const reponses = noms.flatMap((s, i) => [
      ...getEXC21AutoAnswers(s.nom, s.prenom, s.civilite, true, 10, i).reponses,
      ...getEXC21AutoAnswers(s.nom, s.prenom, s.civilite, false, 10, i).reponses,
      ...Object.values(getEXC21EvalBesoins(s, true, i)),
      ...Object.values(getEXC21EvalBesoins(s, false, i)),
    ]);
    const tout = [
      ...Object.values(champs).map(String),
      JSON.stringify(EXC21_CONTENT_PACK), JSON.stringify(EXC21_EVAL_PACK), JSON.stringify(EXC21_VEILLE_PACK),
      JSON.stringify(EXC21_QUESTIONS_OUVERTES), ...copies, ...reponses,
    ].join(" ");
    const sansNegation = tout.replace(/non certifiante/gi, "");
    expect(sansNegation).not.toMatch(/RNCP|\bCPF\b|jury|certifiant|certification|France Compétences|TOSA|\bMOS\b/i);
    expect(tout).toMatch(/non certifiante/);
    expect(tout).not.toMatch(/EMI EVOLUTION|Thermia/i);
  });
});

describe("Excel perfectionnement – 21 h — câblage", () => {
  it("l'évaluation utilise les exercices et QCM du preset", async () => {
    const { getEvalContent, getQuestionsOuvertes } = await import("@/lib/evalContent");
    const ev = getEvalContent(FORMATION_EXC21.intitule);
    expect(ev.exercices[0].titre).toBe(EXC21_EXERCICES[0].titre);
    expect(ev.qcmPositionnement).toEqual(EXC21_QCM_DEBUT);
    expect(ev.qcmFinal).toEqual(EXC21_QCM_FIN);
    expect(getQuestionsOuvertes(FORMATION_EXC21.intitule).debut.map(q => q.question))
      .toEqual(EXC21_QUESTIONS_OUVERTES.debut.map(q => q.question));
  }, 60_000);

  it("l'ancien exemple « Excel Professionnel – Niveau Avancé » garde son contenu", async () => {
    const { getEvalContent } = await import("@/lib/evalContent");
    const { getCourseChapters } = await import("@/lib/courseContent");
    const { getExcelPerf21hChapters } = await import("@/lib/courseContentExcelPerf21h");
    const ancienEval = getEvalContent(ANCIEN_EXCEL);
    expect(ancienEval.qcmPositionnement).not.toEqual(EXC21_QCM_DEBUT);
    expect(ancienEval.exercices[0].titre).not.toBe(EXC21_EXERCICES[0].titre);
    const ancienSupport = getCourseChapters(ANCIEN_EXCEL);
    expect(ancienSupport.length).toBeGreaterThan(0);
    expect(ancienSupport).not.toEqual(getExcelPerf21hChapters());
    expect(ancienSupport[0].title).toBe("Découverte de l'interface Excel");
  }, 60_000);

  it("le support de cours couvre C1 à C5 en 9 chapitres, fil rouge Distrilux, 60 pages au plus", async () => {
    const { getCourseChapters } = await import("@/lib/courseContent");
    const { getExcelPerf21hChapters } = await import("@/lib/courseContentExcelPerf21h");
    const chapitres = getCourseChapters(FORMATION_EXC21.intitule);
    expect(chapitres).toEqual(getExcelPerf21hChapters());
    expect(chapitres.length).toBe(9);
    const html = chapitres.flatMap(c => c.sections.map(s => s.content)).join(" ");
    const texte = html.replace(/<[^>]+>/g, " ");
    for (const c of ["C1", "C2", "C3", "C4", "C5"]) expect(texte).toContain(c);
    expect(texte.length).toBeGreaterThan(200_000);
    expect(html.length).toBeLessThanOrEqual(440_000);
    expect(texte).not.toMatch(/France Compétences|\bjury\b|\bCPF\b|RNCP\d/);
    expect(texte).not.toMatch(/EMI EVOLUTION|Thermia/i);
    expect(texte).toMatch(/Distrilux/);
  }, 60_000);
});
