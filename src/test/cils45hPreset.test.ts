import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";
import {
  FORMATION_CIL45, CIL45_EXERCICES, CIL45_QCM_COMPETENCES, CIL45_EXERCICES_COMPLETS, CIL45_QCM_DEBUT, CIL45_QCM_FIN,
  CIL45_QCM_DEBUT_EXPLICATIONS, CIL45_VIDEOS,
  CIL45_CONTENT_PACK, CIL45_EVAL_PACK, CIL45_VEILLE_PACK, seedCIL45AICaches,
} from "@/lib/cils45hPreset";
import {
  isCIL45Formation, getCIL45AutoAnswers, getCIL45EvalBesoins, getCIL45Besoin, pickCIL45ExerciceAnswer,
  cil45NoteDebutSur20, cil45BonnesQcmDebut, cil45ReponsesQcmDebut, cil45NoteExercice, cil45Seed,
  CIL45_QUESTIONS_OUVERTES,
} from "@/lib/cils45hHumanized";
import { isREC30Formation } from "@/lib/recrutement30hHumanized";
import { isECO21Formation } from "@/lib/ecommerce21hHumanized";
import { isVTC48Formation } from "@/lib/vtc48hHumanized";
import { isHYG14Formation } from "@/lib/hygieneAlimentaire14hHumanized";
import { isCOH21Formation } from "@/lib/cohesionEquipe21hHumanized";
import { isGSC35Formation } from "@/lib/gererCentre35hHumanized";
import { isIAP21Formation } from "@/lib/iaPro21hHumanized";
import { isMSP21Formation } from "@/lib/msp21Humanized";
import { isANG40Formation } from "@/lib/anglaisPro40hHumanized";
import { isARH41366Formation } from "@/lib/arh41366Humanized";
import { isLRBFormation } from "@/lib/robertRS7013Humanized";
import { isTVTEFormation } from "@/lib/ventesEnergie35hHumanized";
import { isWM14Formation } from "@/lib/webmarketing14hHumanized";
import { isRPMSFormation } from "@/lib/rpmsHumanized";
import { isOngulaireFormation } from "@/lib/ongulaireHumanized";
import { SAMPLE_FORMATIONS } from "@/lib/sampleData";
import { RNCP_FICHES } from "@/lib/rncpData";
import type { OrganismeInfo, StagiaireInfo } from "@/types/qualiopi";

const lire = (p: string) => readFileSync(resolve(process.cwd(), p), "utf-8");

/**
 * Formation certifiante au Répertoire spécifique : seul le code RS7814 est autorisé dans le dossier. Aucun code
 * RNCP, aucun autre code RS, aucun TOEIC. Seule exception : la veille et le support de cours citent la fiche
 * RS6861 que RS7814 remplace.
 */
const INTERDITS = /RNCP\s?\d|\bRS\s?(?!7814\b)\d{3,4}|TOEIC/i;
const INTERDITS_HORS_VEILLE = /RNCP\s?\d|\bRS\s?(?!7814\b|6861\b)\d{3,4}|TOEIC/i;
const INTERDITS_SOURCES = new RegExp(`${INTERDITS_HORS_VEILLE.source}|\\bRNCP\\b|titre professionnel`, "i");
/** Formation en présentiel : jamais de classe virtuelle ni d'outil de visioconférence. */
const DISTANCIEL = /classe virtuelle|Google Meet|\bZoom\b|visioconf|connexion internet/i;

/** Procédures générales de l'organisme : elles décrivent toute l'activité de l'organisme. */
const DOCS_ORGANISME = /^af_c(1i2|5i21|5i22|6i23|7i32)_/;
const HORS_FORMATION = /TOEIC|VTest/i;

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

/** Mot attendu dans chacune des 8 copies de chaque mise en situation. */
const MOTS_EXERCICES = [
  /diagnostic|Claire/, /Mélanie|fiche|consentement|contre-indication|données/, /mapping|Claire|présent/, /plateau|colle|pinces/,
  /pos[eé]|isol|cil/, /bouquet|volume/, /dépose|dissolvant/, /pad|rehaussement|Julie/, /sourcil|browlift|Aïcha/, /conseil/,
];

/** Autres détecteurs de formations exemples : aucun ne doit capter cet intitulé. */
const AUTRES = [isREC30Formation, isECO21Formation, isVTC48Formation, isHYG14Formation, isCOH21Formation, isGSC35Formation, isIAP21Formation, isMSP21Formation, isANG40Formation, isARH41366Formation, isLRBFormation, isTVTEFormation, isWM14Formation, isRPMSFormation, isOngulaireFormation];

const LETTRE_INDEX: Record<string, number> = { A: 0, B: 1, C: 2, D: 3 };
const COMPETENCES = ["C1", "C2", "C3", "C4", "C5", "C6", "C7"];
/** Heures de la fiche, par compétence (C1 à C7). */
const HEURES = [6, 4, 5, 14, 3, 9, 4];

/** « 3 h 30 » → 3,5 ; « 2 h » → 2 */
const heures = (h: string, min?: string) => parseInt(h) + (min ? parseInt(min) / 60 : 0);

describe("Réaliser une extension de cils, un rehaussement de cils et de sourcils – RS7814, 45 h — formation certifiante", () => {
  it("données de la formation : RS7814, 45 h en 6 journées de 7 h 30, présentiel à Pierrefitte-sur-Seine, 2 870 €, INSTITUT LAUGIER", () => {
    const f = FORMATION_CIL45;
    expect(f.intitule).toBe("Réaliser une extension de cils, un rehaussement de cils et de sourcils");
    expect(f.codeRNCP).toBe("RS7814");
    expect(f.duree).toBe("45 heures (6 journées de 7 h 30)");
    expect(f.dureeSaisiePrioritaire).toBe(true);
    expect(f.modalites).toBe("presentiel");
    expect(f.tarif).toMatch(/^2 870 € net de taxe/);
    expect(f.lieu).toBe("3 place du Général Leclerc, 93380 Pierrefitte-sur-Seine");
    expect(f.nombreParticipants).toBe("4");
    expect(f.formateur).toBe("EL MAHDALI Moustafa");
    expect(f.dateDebut).toBe("2025-06-02");
    expect(f.dateFin).toBe("2025-06-10");
    expect(f.objectifs).toMatch(/Répertoire spécifique sous le code RS7814/);
    expect(f.objectifs).toMatch(/INSTITUT LAUGIER/);
    for (const k of COMPETENCES) expect(f.objectifs).toContain(`- ${k} — `);
    expect(f.objectifs).not.toContain("C8");
    expect(f.prerequis).toMatch(/CAP esthétique ou coiffure/);
    expect(f.publicVise).toMatch(/situation de handicap/);
    expect(f.publicVise).toMatch(/référent handicap de l'organisme \(le dirigeant\)/);
    expect(f.delaiAcces).toMatch(/11 jours ouvrés/);
    expect(f.moyensPedagogiques).toMatch(/lampes loupes/);
    expect(f.moyensPedagogiques).toMatch(/modèles/);
    // Programme : 6 journées de 7 h 30, modules « (Cx…, N h) » qui totalisent les heures de la fiche
    const jours = [...f.programme.matchAll(/^JOUR (\d) — [^\n]+\(7 h 30\)$/gm)].map(m => m[1]);
    expect(jours).toEqual(["1", "2", "3", "4", "5", "6"]);
    const parComp: Record<string, number> = {};
    for (const m of f.programme.matchAll(/^Module \d — [^\n]+?\((C\d)(?:, [^,)]+)?, (\d+) h(?: (\d+))?\) : /gm)) {
      parComp[m[1]] = (parComp[m[1]] || 0) + heures(m[2], m[3]);
    }
    expect(COMPETENCES.map(c => parComp[c])).toEqual(HEURES);
    expect(HEURES.reduce((a, b) => a + b, 0)).toBe(45);
    // Chaque journée compte 7 h 30
    const blocs = f.programme.split(/^JOUR \d — /m).slice(1);
    expect(blocs).toHaveLength(6);
    for (const b of blocs) {
      const total = [...b.matchAll(/^Module \d — [^\n]+?\(C\d(?:, [^,)]+)?, (\d+) h(?: (\d+))?\) : /gm)].reduce((t, m) => t + heures(m[1], m[2]), 0);
      expect(total, b.slice(0, 40)).toBe(7.5);
    }
    // Les trois épreuves et le jury de la fiche
    expect(f.methodesEvaluation).toMatch(/présentation professionnelle à l'oral devant le jury, suivie d'un entretien/);
    expect(f.methodesEvaluation).toMatch(/épreuve pratique devant le jury de réalisation d'une prestation d'extension de cils, de dépose d'extension de cils et de rehaussement de cils et de sourcils/);
    expect(f.methodesEvaluation).toMatch(/apport de conseils au client à la suite de la prestation/);
    expect(f.methodesEvaluation).toMatch(/au moins 2 ans d'expérience/);
    expect(f.methodesEvaluation).toMatch(/certificat de réalisation/);
    // Indicateurs et satisfaction vides
    expect(f.tauxSatisfaction).toBeUndefined();
    expect(f.nombreAvisSatisfaction).toBeUndefined();
    expect(f.tauxAssiduite).toBeUndefined();
    expect(f.nombreStagiairesFormes).toBeUndefined();
  });

  it("présentiel : aucune classe virtuelle, ni Google Meet, ni Zoom dans la formation et les packs", () => {
    const tout = JSON.stringify([FORMATION_CIL45, CIL45_CONTENT_PACK, CIL45_EVAL_PACK, CIL45_VEILLE_PACK, CIL45_QUESTIONS_OUVERTES]);
    expect(tout).not.toMatch(DISTANCIEL);
    expect(tout).not.toMatch(/formation à distance|100 % à distance|e-learning|replay/i);
    const copies = noms.flatMap((s, i) => [
      ...getCIL45AutoAnswers(s.nom, s.prenom, s.civilite, true, 10, i).reponses,
      ...getCIL45AutoAnswers(s.nom, s.prenom, s.civilite, false, 10, i).reponses,
      ...Object.values(getCIL45EvalBesoins(s, false, i)),
      ...CIL45_EXERCICES.map((ex, ei) => pickCIL45ExerciceAnswer(FORMATION_CIL45.intitule, "RS7814", ei, i, s, ex.titre) || ""),
    ]).join(" ");
    expect(copies).not.toMatch(DISTANCIEL);
    expect(copies).not.toMatch(/formation à distance|100 % à distance|e-learning|replay/i);
  });

  it("sélection : RS7814 ou « extension de cils » + « rehaussement » ; RS7650, RS6861 et autres formations beauté jamais captées", () => {
    expect(isCIL45Formation(FORMATION_CIL45.intitule, FORMATION_CIL45.codeRNCP)).toBe(true);
    for (const v of [
      "Réaliser une extension de cils, un rehaussement de cils et de sourcils", "REALISER UNE EXTENSION DE CILS, UN REHAUSSEMENT DE CILS ET DE SOURCILS",
      "Extensions de cils et rehaussement de cils – 45 h", "Préparation RS7814", "Certification RS 7814",
    ]) expect(isCIL45Formation(v), v).toBe(true);
    expect(isCIL45Formation("Formation regard", "RS7814")).toBe(true);
    expect(isCIL45Formation("Formation", "RS 7814")).toBe(true);
    for (const v of [
      "Extension ou rehaussement de cils", "Extension ou rehaussement de cils (RS6861)", "Réaliser une extension de cils, un rehaussement de cils et de sourcils – RS6861",
      "Pose d'extensions de cils", "Extension de cils – RS7650", "Réaliser des extensions de cils (RS7650)", "Rehaussement de cils",
      "Techniques de maquillage semi-permanent", "Techniques de prothésie ongulaire", "CAP Esthétique, cosmétique, parfumerie",
      "Maquilleur professionnel", "Socio-esthétique", "",
    ]) expect(isCIL45Formation(v), v).toBe(false);
    expect(isCIL45Formation(undefined)).toBe(false);
    // Un autre code de répertoire saisi l'emporte sur l'intitulé (dont RS7650 et RS6861)
    expect(isCIL45Formation(FORMATION_CIL45.intitule, "RS7650")).toBe(false);
    expect(isCIL45Formation(FORMATION_CIL45.intitule, "RS6861")).toBe(false);
    expect(isCIL45Formation(FORMATION_CIL45.intitule, "RNCP39030")).toBe(false);
    // Aucun autre preset ne capte l'intitulé
    for (const is of AUTRES) expect(is(FORMATION_CIL45.intitule, FORMATION_CIL45.codeRNCP), is.name).toBe(false);
    // Seule la formation exemple est captée dans la liste d'exemples, et aucune fiche du référentiel hors RS7814
    const captees = SAMPLE_FORMATIONS.filter(f => isCIL45Formation(f.intitule, f.codeRNCP));
    expect(captees.map(f => f.intitule)).toEqual([FORMATION_CIL45.intitule]);
    expect(RNCP_FICHES.filter(f => isCIL45Formation(f.intitule, f.code) && f.code !== "RS7814").map(f => f.code)).toEqual([]);
  });

  it("10 mises en situation pratiques corrigées + 7 QCM de 10 questions par compétence, au format lettré du générateur", () => {
    expect(CIL45_EXERCICES).toHaveLength(10);
    CIL45_EXERCICES.forEach((e, i) => {
      expect(e.titre).toMatch(new RegExp(`^Exercice ${i + 1} — C[1-7] : `));
      expect(e.consigne.length, e.titre).toBeGreaterThan(300);
      expect(e.reponseAttendue.length, e.titre).toBeGreaterThan(500);
      // Vraies mises en situation : jamais au format QCM lettré
      expect(e.consigne, e.titre).not.toMatch(/(^|\n)\s*\d+\)/);
      expect(e.reponseAttendue, e.titre).not.toMatch(/^(\s*\d+\s*-\s*[A-D])+\s*$/);
      expect(e.points).toBe(20);
    });
    expect(new Set(CIL45_EXERCICES.map(e => e.titre.match(/C\d/)![0]))).toEqual(new Set(COMPETENCES));
    expect(CIL45_QCM_COMPETENCES.map(q => q.titre.match(/^QCM (C\d) — /)![1])).toEqual(COMPETENCES);
    expect(CIL45_EXERCICES_COMPLETS).toEqual([...CIL45_EXERCICES, ...CIL45_QCM_COMPETENCES]);
    const enonces = new Set<string>();
    for (const ex of CIL45_QCM_COMPETENCES) {
      expect(ex.reponseAttendue, ex.titre).toMatch(/^(\s*\d+\s*-\s*[A-D])+\s*$/);
      expect(ex.consigne.startsWith("Cochez la bonne réponse pour chacune des 10 questions :\n\n1) ")).toBe(true);
      const { questions, correct } = parseQCM(ex.consigne, ex.reponseAttendue);
      expect(questions, ex.titre).toHaveLength(10);
      expect(ex.points).toBe(10);
      questions.forEach((q, qi) => {
        expect(q.num).toBe(qi + 1);
        expect([2, 4], `${ex.titre} Q${q.num}`).toContain(q.opts.length);
        expect(q.enonce.length, `${ex.titre} Q${q.num}`).toBeGreaterThan(10);
        expect(q.enonce, `${ex.titre} Q${q.num}`).not.toMatch(/[A-D]\)/);
        q.opts.forEach(o => expect(o.length, `${ex.titre} Q${q.num}`).toBeGreaterThan(0));
        expect(correct[q.num], `${ex.titre} Q${q.num}`).toMatch(/^[A-D]$/);
        expect(LETTRE_INDEX[correct[q.num]], `${ex.titre} Q${q.num}`).toBeLessThan(q.opts.length);
        expect(enonces.has(q.enonce), `${ex.titre} Q${q.num} en double`).toBe(false);
        enonces.add(q.enonce);
      });
      expect((ex.consigne.match(/[A-D]\)/g) || []).length, ex.titre).toBe(questions.reduce((t, q) => t + q.opts.length, 0));
      expect(new Set(Object.values(correct)).size, ex.titre).toBeGreaterThanOrEqual(3);
    }
    expect(CIL45_QCM_DEBUT).toHaveLength(10);
    expect(CIL45_QCM_DEBUT_EXPLICATIONS).toHaveLength(10);
    expect(CIL45_QCM_FIN).toHaveLength(10);
    for (const q of [...CIL45_QCM_DEBUT, ...CIL45_QCM_FIN]) {
      expect(q.options).toHaveLength(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
    }
    expect(new Set(CIL45_QCM_DEBUT.map(q => q.correctIndex)).size).toBe(4);
    expect(new Set(CIL45_QCM_FIN.map(q => q.correctIndex)).size).toBe(4);
  });

  it("évaluations : cas intermédiaire en 4 questions et évaluation finale calquée sur les 3 épreuves avec grille", () => {
    const ei = CIL45_EVAL_PACK.exerciceIntermediaire;
    expect(ei.questions).toHaveLength(4);
    expect(ei.contexte).toMatch(/fictifs/);
    const fin = CIL45_EVAL_PACK.evaluationFinale;
    expect(fin.exercices).toHaveLength(5);
    expect(fin.exercices.map(e => e.titre.match(/Épreuve (\d)/)![1])).toEqual(["1", "2", "2", "2", "3"]);
    expect(fin.exercices.flatMap(e => e.titre.match(/C\d/g)!)).toEqual(COMPETENCES);
    fin.exercices.forEach(e => expect(e.reponseAttendue, e.titre).toMatch(/Grille : /));
  });

  it("questions ouvertes : 10 au début et 10 à la fin, dans l'ordre des mises en situation", () => {
    for (const k of ["debut", "fin"] as const) {
      const qs = CIL45_QUESTIONS_OUVERTES[k];
      expect(qs).toHaveLength(10);
      expect(new Set(qs.map(q => q.question)).size).toBe(10);
      qs.forEach(q => {
        expect(q.question.length).toBeGreaterThan(20);
        expect(q.reponseAttendue.length).toBeGreaterThan(40);
      });
    }
    const fin = CIL45_QUESTIONS_OUVERTES.fin.map(q => q.question);
    expect(fin[0]).toMatch(/diagnostic/);
    expect(fin[1]).toMatch(/contre-indications/);
    expect(fin[2]).toMatch(/solution/);
    expect(fin[3]).toMatch(/plateau/);
    expect(fin[4]).toMatch(/cil à cil/);
    expect(fin[5]).toMatch(/volume russe/);
    expect(fin[6]).toMatch(/dépose/);
    expect(fin[7]).toMatch(/rehaussement de cils/);
    expect(fin[8]).toMatch(/sourcils/);
    expect(fin[9]).toMatch(/conseils/);
  });

  it("groupe de 12 stagiaires : aucune réponse identique à la même question, aucun corrigé recopié", () => {
    const corriges = [...CIL45_QUESTIONS_OUVERTES.debut, ...CIL45_QUESTIONS_OUVERTES.fin].map(q => q.reponseAttendue);
    for (const debut of [true, false]) {
      const copies = noms.map((s, i) => getCIL45AutoAnswers(s.nom, s.prenom, s.civilite, debut, 10, i));
      for (let q = 0; q < 10; q++) {
        expect(new Set(copies.map(c => c.reponses[q])).size, `${debut ? "début" : "fin"} Q${q + 1}`).toBe(12);
      }
      expect(copies.every(c => c.reponses.every(r => !/\{|\}/.test(r) && !corriges.includes(r)))).toBe(true);
      if (debut) expect(copies.every(c => c.scores.some(sc => sc < 1))).toBe(true);
      else expect(copies.every(c => c.scores.every(sc => sc >= 0.5))).toBe(true);
    }
    const a = getCIL45AutoAnswers("MARTIN", "Sophie", "Mme", true);
    expect(getCIL45AutoAnswers("Martin", "sophie", "Mme", true)).toEqual(a);
    expect(cil45Seed("MARTIN", "Sophie")).toBe(cil45Seed("martin", "SOPHIE"));
  });

  it("mises en situation : 8 copies différentes par exercice, tirées de la bonne banque, accords respectés", () => {
    CIL45_EXERCICES.forEach((ex, ei) => {
      const prods = noms.slice(0, 8).map((s, i) => pickCIL45ExerciceAnswer(FORMATION_CIL45.intitule, "RS7814", ei, i, s, ex.titre));
      expect(new Set(prods).size, ex.titre).toBe(8);
      prods.forEach((p, i) => {
        expect(p, `${ex.titre} copie ${i}`).toMatch(MOTS_EXERCICES[ei]);
        expect(p!, `${ex.titre} copie ${i}`).not.toMatch(/\{|\}/);
        expect(ex.reponseAttendue).not.toContain(p!);
      });
      expect(pickCIL45ExerciceAnswer(FORMATION_CIL45.intitule, "RS7814", ei + 3, 0, noms[0], ex.titre)).toBe(prods[0]);
    });
    const avecEnt = pickCIL45ExerciceAnswer(FORMATION_CIL45.intitule, "", 0, 0, { ...noms[0], entreprise: "INSTITUT TEST" }, CIL45_EXERCICES[0].titre);
    expect(avecEnt).toMatch(/INSTITUT TEST/);
    expect(pickCIL45ExerciceAnswer("Techniques de prothésie ongulaire", "", 0, 0, noms[0], "C1")).toBeNull();
    expect(pickCIL45ExerciceAnswer(FORMATION_CIL45.intitule, "RS7650", 0, 0, noms[0], "C1")).toBeNull();
    const copies = (civilite: string) => CIL45_EXERCICES.flatMap((ex, ei) => Array.from({ length: 8 }, (_, i) =>
      pickCIL45ExerciceAnswer(FORMATION_CIL45.intitule, "", ei, i, { ...noms[i], civilite }, ex.titre))).join(" ");
    expect(copies("M.")).toMatch(/maquilleur/);
    expect(copies("Mme")).toMatch(/maquilleuse/);
    expect(copies("M.")).not.toMatch(/maquilleuse|appuyée|aidée/);
  });

  it("évaluation des besoins : réponses propres à chaque stagiaire, 6 journées en présentiel, profils beauté", () => {
    const besoins = noms.map((s, i) => getCIL45EvalBesoins(s, true, i));
    expect(new Set(besoins.map(b => b.objectif)).size).toBe(12);
    expect(new Set(besoins.map(b => b.attentes)).size).toBe(12);
    expect(new Set(besoins.map(b => b.diplome)).size).toBe(12);
    expect(besoins.every(b => !/\{|\}|undefined/.test(Object.values(b).join(" ")))).toBe(true);
    expect(besoins.every(b => /6 journées/.test(b.disponibilites))).toBe(true);
    expect(besoins.every(b => /esthéti|coiff|maquill|beauté|visagiste/i.test(b.diplome))).toBe(true);
    const besoinsPrincipaux = noms.map((s, i) => getCIL45Besoin(s.nom, s.prenom, s.civilite, i));
    expect(new Set(besoinsPrincipaux).size).toBe(12);
    expect(besoinsPrincipaux.every(b => b.length > 20 && !/\{|\}/.test(b))).toBe(true);
    expect(getCIL45EvalBesoins(noms[0], false, 0).raisonSociale).toBe("/");
    const diplomes = (civilite: string) => Array.from({ length: 16 }, (_, i) => getCIL45EvalBesoins({ ...noms[i % 12], nom: `N${i}`, civilite }, false, i).diplome).join(" ");
    expect(diplomes("Mme")).toMatch(/conseillère beauté/);
    expect(diplomes("M.")).toMatch(/conseiller beauté/);
    expect(diplomes("M.")).not.toMatch(/conseillère|maquilleuse/);
  });

  it("positionnement de début : notes différentes, jamais au-dessus de 12/20", () => {
    const notes = Array.from({ length: 8 }, (_, i) => cil45NoteDebutSur20(i));
    expect(new Set(notes).size).toBe(8);
    expect(Math.max(...notes)).toBeLessThanOrEqual(12);
    for (let i = 0; i < 100; i++) {
      const tot = getCIL45AutoAnswers("NOM" + i, "Prenom", "Mme", true, 10, i).scores.reduce((a, b) => a + b, 0);
      expect(tot, `stagiaire ${i}`).toBeLessThanOrEqual(6);
      const rep = cil45ReponsesQcmDebut(CIL45_QCM_DEBUT, i, "NOM" + i, "Prenom");
      const bonnes = rep.filter((r, qi) => r === CIL45_QCM_DEBUT[qi].correctIndex).length;
      expect(bonnes).toBe(cil45BonnesQcmDebut(CIL45_QCM_DEBUT.length, i));
      expect(rep).toHaveLength(10);
      expect(bonnes).toBeGreaterThanOrEqual(2);
      expect(bonnes).toBeLessThanOrEqual(6);
    }
  });

  it("exercices et QCM : notes différentes d'un stagiaire à l'autre, jamais plus que le maximum", () => {
    for (let ex = 0; ex < CIL45_EXERCICES_COMPLETS.length; ex++) {
      expect(new Set(Array.from({ length: 5 }, (_, i) => cil45NoteExercice(i, ex, true))).size).toBe(5);
      expect(Math.max(...Array.from({ length: 12 }, (_, i) => cil45NoteExercice(i, ex, true)))).toBeLessThanOrEqual(10);
      expect(Math.min(...Array.from({ length: 12 }, (_, i) => cil45NoteExercice(i, ex, true)))).toBeGreaterThanOrEqual(6);
      expect(Math.max(...Array.from({ length: 12 }, (_, i) => cil45NoteExercice(i, ex, false)))).toBeLessThanOrEqual(5);
    }
  });

  it("certifiante RS7814 : aucun code RNCP ni autre code RS hors RS6861 en veille, aucun barème ni statistique inventés, veille complète", () => {
    const sources = ["src/lib/cils45hPreset.ts", "src/lib/cils45hHumanized.ts", "src/lib/courseContentCils45h.ts"];
    for (const p of sources) expect(lire(p).replace(/codeRNCP/g, ""), p).not.toMatch(INTERDITS_SOURCES);
    expect(lire("src/lib/cils45hHumanized.ts")).not.toMatch(/[A-D]\)/);
    const packs = JSON.stringify([CIL45_CONTENT_PACK, CIL45_EVAL_PACK, CIL45_QUESTIONS_OUVERTES, FORMATION_CIL45])
      .replace(/codeRNCP/g, "").replace(/https?:\/\/[^"]+/g, "");
    expect(packs).not.toMatch(INTERDITS);
    expect(JSON.stringify(CIL45_VEILLE_PACK).replace(/https?:\/\/[^"]+/g, "")).not.toMatch(INTERDITS_HORS_VEILLE);
    const tout = packs + JSON.stringify(CIL45_VEILLE_PACK);
    // Aucun barème, aucun seuil de réussite, aucune durée d'épreuve : renvoi au certificateur
    expect(tout).not.toMatch(/coefficient \d|\bcoef\.? ?\d|note éliminatoire|seuil de réussite|(?<!\d)\d{1,2} ?\/ ?20(?!\d)/i);
    expect(tout).not.toMatch(/épreuve (de|d'une durée de) \d+ ?(min|h)/i);
    // Aucune statistique ni taux de satisfaction ou de réussite ; seul pourcentage : « 100 % pré-remplis »
    expect(tout.replace(/100 % pré-remplis/g, "")).not.toMatch(/\d+\s?%/);
    expect(tout).not.toMatch(/taux de (satisfaction|réussite)/i);
    // Point de vue 2025 : aucun événement daté après 2025
    expect(tout).not.toMatch(/\b20(2[6-9]|[3-9]\d)\b/);
    // Veille réglementaire : RS7814 du 31/10/2024 remplaçant RS6861, règlement cosmétique, cosmétovigilance, RGPD, loi 96-603
    const regl = JSON.stringify(CIL45_VEILLE_PACK.reglementaire);
    expect(regl).toContain("https://www.francecompetences.fr/recherche/rs/7814/");
    expect(regl).toMatch(/31\/10\/2024/);
    expect(regl).toMatch(/remplace la fiche RS6861/);
    expect(regl).toMatch(/1223\/2009/);
    expect(regl).toMatch(/cosmétovigilance/);
    expect(regl).toMatch(/ANSM/);
    expect(regl).toMatch(/données de santé/);
    expect(regl).toMatch(/96-603/);
    const metier = JSON.stringify(CIL45_VEILLE_PACK.metier);
    expect(metier).toMatch(/cyanoacrylate/);
    expect(metier).toMatch(/fiche de données de sécurité/);
    expect(JSON.stringify(CIL45_VEILLE_PACK.technologique)).toMatch(/simulation/);
    for (const r of [...CIL45_VEILLE_PACK.reglementaire, ...CIL45_VEILLE_PACK.metier, ...CIL45_VEILLE_PACK.technologique]) {
      expect(r.lien).toMatch(/^https:\/\//);
      expect(r.date).toMatch(/^(Janvier|Février|Mars|Avril|Mai) 2025$/);
      expect(r.exploitation).toMatch(/^Preuve : .+ Action : /);
    }
    // Vidéos : uniquement des recherches YouTube, jamais d'identifiant de vidéo inventé
    expect(CIL45_VIDEOS.length).toBeGreaterThan(0);
    for (const v of CIL45_VIDEOS) expect(v.url).toMatch(/^https:\/\/www\.youtube\.com\/results\?search_query=[^&]+$/);
    // Fil rouge fictif
    expect(packs).toMatch(/Studio Iris/);
    expect(packs).toMatch(/fictifs/);
  });
});

describe("Réaliser une extension de cils, un rehaussement de cils et de sourcils – RS7814, 45 h — câblage", () => {
  it("le support de cours compte 7 chapitres de 8 sections (environ 60 pages), quiz et cas pratique en fin de chapitre", async () => {
    const { getCourseChapters, getYoutubeVideos } = await import("@/lib/courseContent");
    const { getCils45hChapters } = await import("@/lib/courseContentCils45h");
    const chapitres = getCils45hChapters();
    expect(chapitres).toHaveLength(7);
    chapitres.forEach((c, i) => {
      expect(c.title, c.title).toMatch(new RegExp(`^Chapitre ${i + 1} – .+\\(C${i + 1}\\)$`));
      expect(c.sections, c.title).toHaveLength(8);
      expect(c.sections.every(s => s.title && s.content && !s.content.includes("${") && !/undefined/.test(s.content)), c.title).toBe(true);
      expect(c.sections[6].title, c.title).toMatch(new RegExp(`^${i + 1}\\.7\\b.*(quiz|QCM)`, "i"));
      expect(c.sections[7].title, c.title).toMatch(new RegExp(`^${i + 1}\\.8\\b.*cas pratique`, "i"));
    });
    const total = chapitres.reduce((t, c) => t + c.title.length + c.description.length + c.sections.reduce((u, s) => u + s.title.length + s.content.length, 0), 0);
    expect(total).toBeGreaterThanOrEqual(100_000);
    expect(total).toBeLessThanOrEqual(140_000);
    for (const titre of [FORMATION_CIL45.intitule, "Préparation RS7814"]) {
      expect(getCourseChapters(titre), titre).toEqual(chapitres);
      expect(getCourseChapters(titre, "presentiel"), titre).toEqual(chapitres);
    }
    for (const titre of ["CAP Esthétique, cosmétique, parfumerie", "Maquilleur professionnel", "Techniques de prothésie ongulaire", "Extension ou rehaussement de cils"]) {
      expect(getCourseChapters(titre)[0]?.title, titre).not.toBe(chapitres[0].title);
    }
    const texte = JSON.stringify(chapitres);
    expect(texte).not.toMatch(INTERDITS_HORS_VEILLE);
    // Présentiel : aucun outil de visioconférence (un quiz peut citer « une classe virtuelle » comme réponse fausse)
    expect(texte).not.toMatch(/Google Meet|\bZoom\b|connexion internet/i);
    expect(getYoutubeVideos(FORMATION_CIL45.intitule)).toBe(CIL45_CONTENT_PACK.ressources.videos);
    expect(getYoutubeVideos("CAP Esthétique, cosmétique, parfumerie")).not.toBe(CIL45_VIDEOS);
  }, 60_000);

  it("l'évaluation utilise les mises en situation et QCM du preset ; les autres formations gardent leur contenu", { timeout: 60_000 }, async () => {
    const { getEvalContent, hasEvalContentDedie } = await import("@/lib/evalContent");
    const ev = getEvalContent(FORMATION_CIL45.intitule);
    expect(ev.exercices.map(e => e.titre)).toEqual(CIL45_EXERCICES_COMPLETS.map(e => e.titre));
    expect(ev.qcmPositionnement).toEqual(CIL45_QCM_DEBUT);
    expect(ev.qcmFinal).toEqual(CIL45_QCM_FIN);
    expect(ev.competences).toHaveLength(7);
    expect(ev.appreciations).toHaveLength(7);
    expect(JSON.stringify(ev)).not.toMatch(INTERDITS);
    expect(hasEvalContentDedie("Préparation RS7814")).toBe(true);
    for (const t of ["CAP Esthétique, cosmétique, parfumerie", "Maquilleur professionnel", "Techniques de prothésie ongulaire", "Extension ou rehaussement de cils"]) {
      expect(getEvalContent(t).qcmPositionnement, t).not.toEqual(CIL45_QCM_DEBUT);
    }
    for (const f of SAMPLE_FORMATIONS.filter(x => !isCIL45Formation(x.intitule, x.codeRNCP))) {
      expect(getEvalContent(f.intitule).qcmPositionnement, f.intitule).not.toEqual(CIL45_QCM_DEBUT);
    }
  });

  const org: OrganismeInfo = {
    nom: "ORGANISME TEST REGARD", siret: "912 345 678 00019", adresse: "3 place du Général Leclerc", codePostal: "93380", ville: "Pierrefitte-sur-Seine",
    telephone: "01 00 00 00 00", email: "contact@organisme-test.fr", siteWeb: "", nda: "11 93 99999 93",
    dirigeant: "Paul TESTARD", responsablePedagogique: "Paul TESTARD", referentHandicap: "Paul TESTARD",
    referentQualite: "Paul TESTARD", poleAdministratif: "Paul TESTARD", relationEntreprises: "Paul TESTARD",
    referentMobilite: "Paul TESTARD", domainesFormation: "Esthétique", typesActions: ["actions-formation"],
    certifications: "", outilsUtilises: "", version: "1", dateMaj: "2025-05-15",
  };
  const formationDossier = { ...FORMATION_CIL45 };
  const stagiaires: StagiaireInfo[] = [
    { civilite: "Mme", nom: "ALPHA", prenom: "Claire", email: "claire.alpha@exemple.fr", telephone: "06 10 20 30 40", entreprise: "", poste: "Esthéticienne", dateNaissance: "1985-04-12", financeur: "CPF" } as StagiaireInfo,
    { civilite: "Mme", nom: "BRAVO", prenom: "Nadia", email: "nadia.bravo@exemple.fr", telephone: "06 11 21 31 41", entreprise: "", poste: "Coiffeuse", dateNaissance: "1990-09-03", financeur: "CPF" } as StagiaireInfo,
    { civilite: "M.", nom: "CHARLIE", prenom: "Yanis", email: "yanis.charlie@exemple.fr", telephone: "06 12 22 32 42", entreprise: "", poste: "Maquilleur", dateNaissance: "1995-01-27", financeur: "CPF" } as StagiaireInfo,
  ];

  it("documents d'exercices de chaque stagiaire (un par journée) : mises en situation remplies par une production propre au stagiaire", async () => {
    const { generateDocumentById } = await import("@/lib/documentGenerator");
    seedCIL45AICaches(formationDossier);
    for (const exerciceIdx of [0, 2, 4]) {
      const productions = stagiaires.map((s, si) => {
        const txt = generateDocumentById(`ex_${si}`, "exercices_stagiaire", { fi: 0, stagiaireIdx: si, exerciceIdx }, org, formationDossier, stagiaires).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
        expect(txt).not.toMatch(/undefined/);
        expect(txt).not.toMatch(DISTANCIEL);
        expect(txt, `exercice ${exerciceIdx}`).toContain(CIL45_EXERCICES[exerciceIdx].titre);
        const prod = pickCIL45ExerciceAnswer(formationDossier.intitule, formationDossier.codeRNCP, exerciceIdx, si, s, CIL45_EXERCICES[exerciceIdx].titre)!;
        expect(txt, `exercice ${exerciceIdx} stagiaire ${si}`).toContain(prod.slice(0, 60));
        return prod;
      });
      expect(new Set(productions).size, `exercice ${exerciceIdx}`).toBe(stagiaires.length);
    }
  }, 120_000);

  it("dossier AF complet généré pour cet intitulé : aucun code RNCP, aucun autre code RS (RS6861 seulement en veille et support), aucun « undefined »", async () => {
    const { getFullCatalog, generateDocumentById } = await import("@/lib/documentGenerator");
    const f = { ...formationDossier };
    seedCIL45AICaches(f);
    const fuites: string[] = [];
    const undef: string[] = [];
    const avecRS6861: string[] = [];
    const distanciel: string[] = [];
    const catalogue = getFullCatalog(org, f, stagiaires);
    expect(catalogue.length).toBeGreaterThan(50);
    let generes = 0;
    for (const d of catalogue) {
      let html = "";
      try { html = generateDocumentById(d.id, d.template, d.params, org, f, stagiaires) || ""; } catch { continue; }
      if (html) generes++;
      const texte = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
      const re = DOCS_ORGANISME.test(d.id) ? HORS_FORMATION : INTERDITS_HORS_VEILLE;
      const m = texte.match(new RegExp(`.{0,60}(${re.source}).{0,60}`, "i"));
      if (m) fuites.push(`${d.id} — ${d.nom} : …${m[0]}…`);
      if (/\bRS\s?6861\b/.test(texte)) avecRS6861.push(`${d.id} — ${d.nom}`);
      const u = texte.match(/.{0,60}\bundefined\b.{0,60}/);
      if (u) undef.push(`${d.id} — ${d.nom} : …${u[0]}…`);
      // Pièces propres à la formation (programme, positionnement, exercices, ressources) : aucun outil de classe virtuelle
      if (/programme|test_(debut|fin)|exercices|ressources_pedagogiques|besoins|convocation/.test(d.id)) {
        const v = texte.match(new RegExp(`.{0,60}(${DISTANCIEL.source}).{0,60}`, "i"));
        if (v) distanciel.push(`${d.id} — ${d.nom} : …${v[0]}…`);
      }
    }
    expect(generes).toBeGreaterThan(50);
    expect(fuites).toEqual([]);
    expect(undef).toEqual([]);
    expect(distanciel).toEqual([]);
    // RS6861 n'apparaît que là où le remplacement par RS7814 est expliqué : veille réglementaire (IND 23) et support de cours (IND 19)
    expect(avecRS6861.every(x => /veille|i23|support_cours/i.test(x)), avecRS6861.join("\n")).toBe(true);
  }, 600_000);
});
