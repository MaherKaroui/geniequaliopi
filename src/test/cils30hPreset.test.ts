import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";
import {
  FORMATION_CIL30, CIL30_EXERCICES, CIL30_QCM_COMPETENCES, CIL30_EXERCICES_COMPLETS, CIL30_QCM_DEBUT, CIL30_QCM_FIN,
  CIL30_QCM_DEBUT_EXPLICATIONS, CIL30_VIDEOS,
  CIL30_CONTENT_PACK, CIL30_EVAL_PACK, CIL30_VEILLE_PACK, seedCIL30AICaches,
} from "@/lib/cils30hPreset";
import {
  isCIL30Formation, getCIL30AutoAnswers, getCIL30EvalBesoins, getCIL30Besoin, pickCIL30ExerciceAnswer,
  cil30NoteDebutSur20, cil30BonnesQcmDebut, cil30ReponsesQcmDebut, cil30NoteExercice, cil30Seed,
  CIL30_QUESTIONS_OUVERTES,
} from "@/lib/cils30hHumanized";
import { FORMATION_CIL45 } from "@/lib/cils45hPreset";
import { isCIL45Formation } from "@/lib/cils45hHumanized";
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
 * Formation NON certifiante : aucun code RNCP ni RS (pas même RS7814, la formation certifiante de 45 h), aucun TOEIC,
 * aucun jury, aucun certificateur, aucun CPF ni France Compétences.
 */
const INTERDITS = /RNCP\s?\d|\bRS\s?\d{3,4}|TOEIC/i;
const HORS_CERTIFICATION = /\bjury\b|certificateur|\bCPF\b|France Compétences|Mon Compte Formation|Répertoire spécifique/i;
/** « certif… » n'est admis que dans « non certifiante » et « certificat de réalisation ». */
const CERTIF = /certif/i;
const sansCertifAdmis = (t: string) => t.replace(/non certifiante/gi, "").replace(/certificats? de réalisation/gi, "");
/**
 * Dossier complet : mentions génériques admises en plus, qui ne présentent jamais la formation comme certifiante —
 * le certificat de réalisation désigné autrement (« le présent certificat », pièce jointe « Certificat_de_realisation_X »),
 * la formule « Nous certifions » d'une attestation, la certification Qualiopi de l'organisme, ses audits et son certificateur (IND 17, IND 27)
 * les diplômes et certifications de la formatrice (pièces du contrat IND 27) et l'information sur les suites de parcours
 * de la check-list formateur.
 */
const sansCertifAdmisDossier = (t: string) => sansCertifAdmis(t)
  .replace(/présent certificat/gi, "").replace(/Certificat_de_realisation/g, "").replace(/Nous certifions/g, "")
  .replace(/organismes? certificateurs?/gi, "").replace(/certification Qualiopi/gi, "").replace(/audits? de certification/gi, "").replace(/diplômes et certifications des formateurs/g, "").replace(/certificateur…/g, "")
  .replace(/suites de parcours \/ certifications possibles/g, "");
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

/** Autres détecteurs de formations exemples (dont la formation certifiante de 45 h) : aucun ne doit capter cet intitulé. */
const AUTRES = [isCIL45Formation, isREC30Formation, isECO21Formation, isVTC48Formation, isHYG14Formation, isCOH21Formation, isGSC35Formation, isIAP21Formation, isMSP21Formation, isANG40Formation, isARH41366Formation, isLRBFormation, isTVTEFormation, isWM14Formation, isRPMSFormation, isOngulaireFormation];

const LETTRE_INDEX: Record<string, number> = { A: 0, B: 1, C: 2, D: 3 };
const COMPETENCES = ["C1", "C2", "C3", "C4", "C5", "C6", "C7"];
/** Heures du programme, par compétence (C1 à C7). */
const HEURES = [4, 3.5, 3, 9, 3, 5, 2.5];

/** « 3 h 30 » → 3,5 ; « 2 h » → 2 */
const heures = (h: string, min?: string) => parseInt(h) + (min ? parseInt(min) / 60 : 0);

describe("Extension de cils et rehaussement de cils et de sourcils – 30 h — formation non certifiante", () => {
  it("données de la formation : sans code, 30 h en 4 journées de 7 h 30, présentiel Paris 8e, 1 444 €, SHAIEK Myriam", () => {
    const f = FORMATION_CIL30;
    expect(f.intitule).toBe("Extension de cils et rehaussement de cils et de sourcils – 30 h");
    expect(f.codeRNCP).toBe("");
    expect(f.duree).toBe("30 heures (4 journées de 7 h 30)");
    expect(f.dureeSaisiePrioritaire).toBe(true);
    expect(f.modalites).toBe("presentiel");
    expect(f.tarif).toMatch(/^1 444 € net de taxe/);
    expect(f.lieu).toBe("76 avenue des Champs-Élysées, 75008 Paris");
    expect(f.nombreParticipants).toBe("4");
    expect(f.formateur).toBe("SHAIEK Myriam");
    expect(f.dateDebut).toBe("2025-06-02");
    expect(f.dateFin).toBe("2025-06-05");
    expect(f.objectifs).toMatch(/non certifiante de 30 heures/);
    for (const k of COMPETENCES) expect(f.objectifs).toContain(`- ${k} — `);
    expect(f.objectifs).not.toContain("C8");
    expect(f.prerequis).toMatch(/Aucun diplôme n'est exigé/);
    expect(f.publicVise).toMatch(/situation de handicap/);
    expect(f.publicVise).toMatch(/référent handicap de l'organisme \(la dirigeante\)/);
    expect(f.delaiAcces).toMatch(/rétractation de 10 jours/);
    expect(f.moyensPedagogiques).toMatch(/lampes loupes/);
    expect(f.moyensPedagogiques).toMatch(/modèles/);
    // Programme : 4 journées de 7 h 30, modules « (Cx…, N h) » qui totalisent 30 h
    const jours = [...f.programme.matchAll(/^JOUR (\d) — [^\n]+\(7 h 30\)$/gm)].map(m => m[1]);
    expect(jours).toEqual(["1", "2", "3", "4"]);
    const parComp: Record<string, number> = {};
    for (const m of f.programme.matchAll(/^Module \d — [^\n]+?\((C\d)(?:, [^,)]+)?, (\d+) h(?: (\d+))?\) : /gm)) {
      parComp[m[1]] = (parComp[m[1]] || 0) + heures(m[2], m[3]);
    }
    expect(COMPETENCES.map(c => parComp[c])).toEqual(HEURES);
    expect(HEURES.reduce((a, b) => a + b, 0)).toBe(30);
    // Chaque journée compte 7 h 30
    const blocs = f.programme.split(/^JOUR \d — /m).slice(1);
    expect(blocs).toHaveLength(4);
    for (const b of blocs) {
      const total = [...b.matchAll(/^Module \d — [^\n]+?\(C\d(?:, [^,)]+)?, (\d+) h(?: (\d+))?\) : /gm)].reduce((t, m) => t + heures(m[1], m[2]), 0);
      expect(total, b.slice(0, 40)).toBe(7.5);
    }
    // Cas intermédiaire en fin de jour 3, évaluation finale interne au jour 4
    expect(blocs[2]).toMatch(/cas pratique intermédiaire/);
    expect(blocs[3]).toMatch(/évaluation finale interne/);
    // Évaluation entièrement interne : grille d'observation, attestation et certificat de réalisation
    expect(f.methodesEvaluation).toMatch(/entièrement interne/);
    expect(f.methodesEvaluation).toMatch(/cas pratique intermédiaire en fin de jour 3/);
    expect(f.methodesEvaluation).toMatch(/évaluation finale interne au jour 4/);
    expect(f.methodesEvaluation).toMatch(/grille d'observation/);
    expect(f.methodesEvaluation).toMatch(/Formation non certifiante/);
    expect(f.methodesEvaluation).toMatch(/attestation de fin de formation/);
    expect(f.methodesEvaluation).toMatch(/certificat de réalisation/);
    const tout = JSON.stringify(f);
    expect(tout).not.toMatch(INTERDITS);
    expect(tout).not.toMatch(HORS_CERTIFICATION);
    expect(sansCertifAdmis(tout)).not.toMatch(CERTIF);
    // Indicateurs et satisfaction vides
    expect(f.tauxSatisfaction).toBeUndefined();
    expect(f.nombreAvisSatisfaction).toBeUndefined();
    expect(f.tauxAssiduite).toBeUndefined();
    expect(f.nombreStagiairesFormes).toBeUndefined();
  });

  it("présentiel : aucune classe virtuelle, ni Google Meet, ni Zoom dans la formation et les packs", () => {
    const tout = JSON.stringify([FORMATION_CIL30, CIL30_CONTENT_PACK, CIL30_EVAL_PACK, CIL30_VEILLE_PACK, CIL30_QUESTIONS_OUVERTES]);
    expect(tout).not.toMatch(DISTANCIEL);
    expect(tout).not.toMatch(/formation à distance|100 % à distance|e-learning|replay/i);
    const copies = noms.flatMap((s, i) => [
      ...getCIL30AutoAnswers(s.nom, s.prenom, s.civilite, true, 10, i).reponses,
      ...getCIL30AutoAnswers(s.nom, s.prenom, s.civilite, false, 10, i).reponses,
      ...Object.values(getCIL30EvalBesoins(s, false, i)),
      ...CIL30_EXERCICES.map((ex, ei) => pickCIL30ExerciceAnswer(FORMATION_CIL30.intitule, "", ei, i, s, ex.titre) || ""),
    ]).join(" ");
    expect(copies).not.toMatch(DISTANCIEL);
    expect(copies).not.toMatch(/formation à distance|100 % à distance|e-learning|replay/i);
  });

  it("sélection : intitulé 30 h exact (« extension de cils » + « rehaussement » + « 30 h ») ; RS7814, intitulé 45 h et autres formations beauté jamais captés", () => {
    expect(isCIL30Formation(FORMATION_CIL30.intitule, FORMATION_CIL30.codeRNCP)).toBe(true);
    expect(isCIL30Formation(FORMATION_CIL30.intitule)).toBe(true);
    for (const v of [
      "Extension de cils et rehaussement de cils et de sourcils – 30 h", "EXTENSION DE CILS ET REHAUSSEMENT DE CILS ET DE SOURCILS - 30H",
      "Extensions de cils et rehaussement de cils – 30 h", "Extension de cils, rehaussement de cils et de sourcils (30 h)",
    ]) expect(isCIL30Formation(v), v).toBe(true);
    for (const v of [
      FORMATION_CIL45.intitule, "Réaliser une extension de cils, un rehaussement de cils et de sourcils",
      "Extensions de cils et rehaussement de cils – 45 h", "Préparation RS7814", "Certification RS 7814",
      "Extension de cils et rehaussement de cils et de sourcils – 30 h (RS7814)",
      "Extension ou rehaussement de cils", "Extension ou rehaussement de cils (RS6861)", "Pose d'extensions de cils",
      "Extension de cils – RS7650", "Réaliser des extensions de cils (RS7650)", "Rehaussement de cils", "Extension de cils – 30 h",
      "Techniques de maquillage semi-permanent", "Techniques de prothésie ongulaire", "CAP Esthétique, cosmétique, parfumerie",
      "Maquilleur professionnel", "Socio-esthétique", "",
    ]) expect(isCIL30Formation(v), v).toBe(false);
    expect(isCIL30Formation(undefined)).toBe(false);
    // Un code de répertoire saisi l'emporte toujours sur l'intitulé : jamais capté (dont RS7814)
    for (const code of ["RS7814", "RS 7814", "RS7650", "RS6861", "RNCP39030"]) {
      expect(isCIL30Formation(FORMATION_CIL30.intitule, code), code).toBe(false);
    }
    expect(isCIL30Formation("Formation regard", "RS7814")).toBe(false);
    // La formation certifiante de 45 h ne capte pas l'intitulé 30 h, et réciproquement
    expect(isCIL45Formation(FORMATION_CIL30.intitule)).toBe(false);
    expect(isCIL45Formation(FORMATION_CIL30.intitule, FORMATION_CIL30.codeRNCP)).toBe(false);
    expect(isCIL30Formation(FORMATION_CIL45.intitule, FORMATION_CIL45.codeRNCP)).toBe(false);
    // Aucun autre preset ne capte l'intitulé
    for (const is of AUTRES) expect(is(FORMATION_CIL30.intitule, FORMATION_CIL30.codeRNCP), is.name).toBe(false);
    // Seule la formation exemple est captée dans la liste d'exemples, et aucune fiche du référentiel
    const captees = SAMPLE_FORMATIONS.filter(f => isCIL30Formation(f.intitule, f.codeRNCP));
    expect(captees.map(f => f.intitule)).toEqual([FORMATION_CIL30.intitule]);
    expect(RNCP_FICHES.filter(f => isCIL30Formation(f.intitule, f.code)).map(f => f.code)).toEqual([]);
  });

  it("10 mises en situation pratiques corrigées + 7 QCM de 10 questions par compétence, au format lettré du générateur", () => {
    expect(CIL30_EXERCICES).toHaveLength(10);
    CIL30_EXERCICES.forEach((e, i) => {
      expect(e.titre).toMatch(new RegExp(`^Exercice ${i + 1} — C[1-7] : `));
      expect(e.consigne.length, e.titre).toBeGreaterThan(300);
      expect(e.reponseAttendue.length, e.titre).toBeGreaterThan(500);
      // Vraies mises en situation : jamais au format QCM lettré
      expect(e.consigne, e.titre).not.toMatch(/(^|\n)\s*\d+\)/);
      expect(e.reponseAttendue, e.titre).not.toMatch(/^(\s*\d+\s*-\s*[A-D])+\s*$/);
      expect(e.points).toBe(20);
    });
    expect(new Set(CIL30_EXERCICES.map(e => e.titre.match(/C\d/)![0]))).toEqual(new Set(COMPETENCES));
    expect(CIL30_QCM_COMPETENCES.map(q => q.titre.match(/^QCM (C\d) — /)![1])).toEqual(COMPETENCES);
    expect(CIL30_EXERCICES_COMPLETS).toEqual([...CIL30_EXERCICES, ...CIL30_QCM_COMPETENCES]);
    const enonces = new Set<string>();
    for (const ex of CIL30_QCM_COMPETENCES) {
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
    expect(CIL30_QCM_DEBUT).toHaveLength(10);
    expect(CIL30_QCM_DEBUT_EXPLICATIONS).toHaveLength(10);
    expect(CIL30_QCM_FIN).toHaveLength(10);
    for (const q of [...CIL30_QCM_DEBUT, ...CIL30_QCM_FIN]) {
      expect(q.options).toHaveLength(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
    }
    expect(new Set(CIL30_QCM_DEBUT.map(q => q.correctIndex)).size).toBe(4);
    expect(new Set(CIL30_QCM_FIN.map(q => q.correctIndex)).size).toBe(4);
  });

  it("évaluations : cas intermédiaire (fin du jour 3) en 4 questions et évaluation finale interne (jour 4) sur modèle avec grille", () => {
    const ei = CIL30_EVAL_PACK.exerciceIntermediaire;
    expect(ei.titre).toMatch(/fin du jour 3/);
    expect(ei.questions).toHaveLength(4);
    expect(ei.contexte).toMatch(/fictifs/);
    const fin = CIL30_EVAL_PACK.evaluationFinale;
    expect(fin.titre).toMatch(/Évaluation finale interne \(jour 4\)/);
    expect(fin.titre).toMatch(/grille d'observation/);
    expect(fin.exercices).toHaveLength(5);
    expect(fin.exercices.map(e => e.titre.match(/^Partie (\d) — /)![1])).toEqual(["1", "2", "3", "4", "5"]);
    expect(fin.exercices.flatMap(e => e.titre.match(/C\d/g)!)).toEqual(COMPETENCES);
    fin.exercices.forEach(e => expect(e.reponseAttendue, e.titre).toMatch(/Grille : /));
    // Évaluation interne : jamais d'épreuve devant un jury ni de certificateur
    const tout = JSON.stringify(CIL30_EVAL_PACK);
    expect(tout).not.toMatch(/Épreuve|épreuve/);
    expect(tout).not.toMatch(HORS_CERTIFICATION);
  });

  it("questions ouvertes : 10 au début et 10 à la fin, dans l'ordre des mises en situation", () => {
    for (const k of ["debut", "fin"] as const) {
      const qs = CIL30_QUESTIONS_OUVERTES[k];
      expect(qs).toHaveLength(10);
      expect(new Set(qs.map(q => q.question)).size).toBe(10);
      qs.forEach(q => {
        expect(q.question.length).toBeGreaterThan(20);
        expect(q.reponseAttendue.length).toBeGreaterThan(40);
      });
    }
    const fin = CIL30_QUESTIONS_OUVERTES.fin.map(q => q.question);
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
    const corriges = [...CIL30_QUESTIONS_OUVERTES.debut, ...CIL30_QUESTIONS_OUVERTES.fin].map(q => q.reponseAttendue);
    for (const debut of [true, false]) {
      const copies = noms.map((s, i) => getCIL30AutoAnswers(s.nom, s.prenom, s.civilite, debut, 10, i));
      for (let q = 0; q < 10; q++) {
        expect(new Set(copies.map(c => c.reponses[q])).size, `${debut ? "début" : "fin"} Q${q + 1}`).toBe(12);
      }
      expect(copies.every(c => c.reponses.every(r => !/\{|\}/.test(r) && !corriges.includes(r)))).toBe(true);
      if (debut) expect(copies.every(c => c.scores.some(sc => sc < 1))).toBe(true);
      else expect(copies.every(c => c.scores.every(sc => sc >= 0.5))).toBe(true);
    }
    const a = getCIL30AutoAnswers("MARTIN", "Sophie", "Mme", true);
    expect(getCIL30AutoAnswers("Martin", "sophie", "Mme", true)).toEqual(a);
    expect(cil30Seed("MARTIN", "Sophie")).toBe(cil30Seed("martin", "SOPHIE"));
  });

  it("mises en situation : 8 copies différentes par exercice, tirées de la bonne banque, accords respectés", () => {
    CIL30_EXERCICES.forEach((ex, ei) => {
      const prods = noms.slice(0, 8).map((s, i) => pickCIL30ExerciceAnswer(FORMATION_CIL30.intitule, "", ei, i, s, ex.titre));
      expect(new Set(prods).size, ex.titre).toBe(8);
      prods.forEach((p, i) => {
        expect(p, `${ex.titre} copie ${i}`).toMatch(MOTS_EXERCICES[ei]);
        expect(p!, `${ex.titre} copie ${i}`).not.toMatch(/\{|\}/);
        expect(ex.reponseAttendue).not.toContain(p!);
      });
      expect(pickCIL30ExerciceAnswer(FORMATION_CIL30.intitule, "", ei + 3, 0, noms[0], ex.titre)).toBe(prods[0]);
    });
    const avecEnt = pickCIL30ExerciceAnswer(FORMATION_CIL30.intitule, "", 0, 0, { ...noms[0], entreprise: "INSTITUT TEST" }, CIL30_EXERCICES[0].titre);
    expect(avecEnt).toMatch(/INSTITUT TEST/);
    expect(pickCIL30ExerciceAnswer("Techniques de prothésie ongulaire", "", 0, 0, noms[0], "C1")).toBeNull();
    expect(pickCIL30ExerciceAnswer(FORMATION_CIL30.intitule, "RS7814", 0, 0, noms[0], "C1")).toBeNull();
    expect(pickCIL30ExerciceAnswer(FORMATION_CIL45.intitule, "", 0, 0, noms[0], "C1")).toBeNull();
    const copies = (civilite: string) => CIL30_EXERCICES.flatMap((ex, ei) => Array.from({ length: 8 }, (_, i) =>
      pickCIL30ExerciceAnswer(FORMATION_CIL30.intitule, "", ei, i, { ...noms[i], civilite }, ex.titre))).join(" ");
    expect(copies("M.")).toMatch(/maquilleur/);
    expect(copies("Mme")).toMatch(/maquilleuse/);
    expect(copies("M.")).not.toMatch(/maquilleuse|appuyée|aidée/);
  });

  it("évaluation des besoins : réponses propres à chaque stagiaire, 4 journées en présentiel, profils beauté ou reconversion", () => {
    const besoins = noms.map((s, i) => getCIL30EvalBesoins(s, true, i));
    expect(new Set(besoins.map(b => b.objectif)).size).toBe(12);
    expect(new Set(besoins.map(b => b.attentes)).size).toBe(12);
    expect(new Set(besoins.map(b => b.diplome)).size).toBe(12);
    expect(besoins.every(b => !/\{|\}|undefined/.test(Object.values(b).join(" ")))).toBe(true);
    expect(besoins.every(b => /4 journées/.test(b.disponibilites))).toBe(true);
    expect(besoins.every(b => !/6 journées/.test(Object.values(b).join(" ")))).toBe(true);
    expect(besoins.every(b => /esthéti|coiff|maquill|beauté|visagiste|reconversion/i.test(b.diplome))).toBe(true);
    const tout = JSON.stringify(besoins);
    expect(tout).not.toMatch(INTERDITS);
    expect(tout).not.toMatch(HORS_CERTIFICATION);
    expect(sansCertifAdmis(tout)).not.toMatch(CERTIF);
    const besoinsPrincipaux = noms.map((s, i) => getCIL30Besoin(s.nom, s.prenom, s.civilite, i));
    expect(new Set(besoinsPrincipaux).size).toBe(12);
    expect(besoinsPrincipaux.every(b => b.length > 20 && !/\{|\}/.test(b))).toBe(true);
    expect(getCIL30EvalBesoins(noms[0], false, 0).raisonSociale).toBe("/");
    const diplomes = (civilite: string) => Array.from({ length: 16 }, (_, i) => getCIL30EvalBesoins({ ...noms[i % 12], nom: `N${i}`, civilite }, false, i).diplome).join(" ");
    expect(diplomes("Mme")).toMatch(/conseillère beauté/);
    expect(diplomes("M.")).toMatch(/conseiller beauté/);
    expect(diplomes("M.")).not.toMatch(/conseillère|maquilleuse/);
  });

  it("positionnement de début : notes différentes, jamais au-dessus de 12/20", () => {
    const notes = Array.from({ length: 8 }, (_, i) => cil30NoteDebutSur20(i));
    expect(new Set(notes).size).toBe(8);
    expect(Math.max(...notes)).toBeLessThanOrEqual(12);
    for (let i = 0; i < 100; i++) {
      const tot = getCIL30AutoAnswers("NOM" + i, "Prenom", "Mme", true, 10, i).scores.reduce((a, b) => a + b, 0);
      expect(tot, `stagiaire ${i}`).toBeLessThanOrEqual(6);
      const rep = cil30ReponsesQcmDebut(CIL30_QCM_DEBUT, i, "NOM" + i, "Prenom");
      const bonnes = rep.filter((r, qi) => r === CIL30_QCM_DEBUT[qi].correctIndex).length;
      expect(bonnes).toBe(cil30BonnesQcmDebut(CIL30_QCM_DEBUT.length, i));
      expect(rep).toHaveLength(10);
      expect(bonnes).toBeGreaterThanOrEqual(2);
      expect(bonnes).toBeLessThanOrEqual(6);
    }
  });

  it("exercices et QCM : notes différentes d'un stagiaire à l'autre, jamais plus que le maximum", () => {
    for (let ex = 0; ex < CIL30_EXERCICES_COMPLETS.length; ex++) {
      expect(new Set(Array.from({ length: 5 }, (_, i) => cil30NoteExercice(i, ex, true))).size).toBe(5);
      expect(Math.max(...Array.from({ length: 12 }, (_, i) => cil30NoteExercice(i, ex, true)))).toBeLessThanOrEqual(10);
      expect(Math.min(...Array.from({ length: 12 }, (_, i) => cil30NoteExercice(i, ex, true)))).toBeGreaterThanOrEqual(6);
      expect(Math.max(...Array.from({ length: 12 }, (_, i) => cil30NoteExercice(i, ex, false)))).toBeLessThanOrEqual(5);
    }
  });

  it("non certifiante : aucun code RNCP/RS, ni jury, ni certificateur, ni CPF, aucun barème ni statistique inventés, veille complète", () => {
    const sources = ["src/lib/cils30hPreset.ts", "src/lib/cils30hHumanized.ts", "src/lib/courseContentCils30h.ts"];
    // Les commentaires des sources peuvent expliquer qu'il n'y a « aucun code RNCP ni RS » : seul le code exécuté est contrôlé
    const code = (p: string) => lire(p).replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "").replace(/codeRNCP/g, "");
    for (const p of sources) {
      expect(code(p), p).not.toMatch(/\bRS\s?\d{3,4}|TOEIC|titre professionnel/i);
      expect(code(p), p).not.toMatch(HORS_CERTIFICATION);
    }
    expect(lire("src/lib/cils30hHumanized.ts")).not.toMatch(/[A-D]\)/);
    const packs = JSON.stringify([CIL30_CONTENT_PACK, CIL30_EVAL_PACK, CIL30_QUESTIONS_OUVERTES, FORMATION_CIL30])
      .replace(/codeRNCP/g, "").replace(/https?:\/\/[^"]+/g, "");
    const veille = JSON.stringify(CIL30_VEILLE_PACK).replace(/https?:\/\/[^"]+/g, "");
    for (const t of [packs, veille]) {
      expect(t).not.toMatch(INTERDITS);
      expect(t).not.toMatch(HORS_CERTIFICATION);
      expect(sansCertifAdmis(t)).not.toMatch(CERTIF);
    }
    const tout = packs + JSON.stringify(CIL30_VEILLE_PACK);
    // Aucun barème, aucun seuil de réussite, aucune durée d'épreuve
    expect(tout).not.toMatch(/coefficient \d|\bcoef\.? ?\d|note éliminatoire|seuil de réussite|(?<!\d)\d{1,2} ?\/ ?20(?!\d)/i);
    expect(tout).not.toMatch(/épreuve (de|d'une durée de) \d+ ?(min|h)/i);
    // Aucune statistique ni taux de satisfaction ou de réussite ; seul pourcentage : « 100 % pré-remplis »
    expect(tout.replace(/100 % pré-remplis/g, "")).not.toMatch(/\d+\s?%/);
    expect(tout).not.toMatch(/taux de (satisfaction|réussite)/i);
    // Point de vue 2025 : aucun événement daté après 2025
    expect(tout).not.toMatch(/\b20(2[6-9]|[3-9]\d)\b/);
    // Veille réglementaire : contrat de formation avec un particulier, règlement cosmétique, cosmétovigilance, RGPD, loi 96-603
    const regl = JSON.stringify(CIL30_VEILLE_PACK.reglementaire);
    expect(regl).not.toContain("francecompetences.fr");
    expect(regl).toMatch(/L6353-5/);
    expect(regl).toMatch(/rétractation de 10 jours/);
    expect(regl).toMatch(/1223\/2009/);
    expect(regl).toMatch(/cosmétovigilance/);
    expect(regl).toMatch(/ANSM/);
    expect(regl).toMatch(/données de santé/);
    expect(regl).toMatch(/96-603/);
    const metier = JSON.stringify(CIL30_VEILLE_PACK.metier);
    expect(metier).toMatch(/cyanoacrylate/);
    expect(metier).toMatch(/fiche de données de sécurité/);
    expect(JSON.stringify(CIL30_VEILLE_PACK.technologique)).toMatch(/simulation/);
    for (const r of [...CIL30_VEILLE_PACK.reglementaire, ...CIL30_VEILLE_PACK.metier, ...CIL30_VEILLE_PACK.technologique]) {
      expect(r.lien).toMatch(/^https:\/\//);
      expect(r.date).toMatch(/^(Janvier|Février|Mars|Avril|Mai) 2025$/);
      expect(r.exploitation).toMatch(/^Preuve : .+ Action : /);
    }
    // Vidéos : uniquement des recherches YouTube, jamais d'identifiant de vidéo inventé
    expect(CIL30_VIDEOS.length).toBeGreaterThan(0);
    for (const v of CIL30_VIDEOS) expect(v.url).toMatch(/^https:\/\/www\.youtube\.com\/results\?search_query=[^&]+$/);
    // Fil rouge fictif
    expect(packs).toMatch(/Studio Iris/);
    expect(packs).toMatch(/fictifs/);
  });
});

describe("Extension de cils et rehaussement de cils et de sourcils – 30 h — câblage", () => {
  it("le support de cours compte 7 chapitres de 8 sections (environ 60 pages), quiz et cas pratique en fin de chapitre", async () => {
    const { getCourseChapters, getYoutubeVideos } = await import("@/lib/courseContent");
    const { getCils30hChapters } = await import("@/lib/courseContentCils30h");
    const { getCils45hChapters } = await import("@/lib/courseContentCils45h");
    const chapitres = getCils30hChapters();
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
    expect(getCourseChapters(FORMATION_CIL30.intitule)).toEqual(chapitres);
    expect(getCourseChapters(FORMATION_CIL30.intitule, "presentiel")).toEqual(chapitres);
    // L'intitulé 45 h garde son propre support
    expect(getCourseChapters(FORMATION_CIL45.intitule)).toEqual(getCils45hChapters());
    for (const titre of ["CAP Esthétique, cosmétique, parfumerie", "Maquilleur professionnel", "Techniques de prothésie ongulaire", "Extension ou rehaussement de cils", FORMATION_CIL45.intitule, "Préparation RS7814"]) {
      expect(getCourseChapters(titre), titre).not.toEqual(chapitres);
    }
    const texte = JSON.stringify(chapitres);
    expect(texte).not.toMatch(INTERDITS);
    expect(texte).not.toMatch(HORS_CERTIFICATION);
    expect(sansCertifAdmis(texte)).not.toMatch(CERTIF);
    // Présentiel : aucun outil de visioconférence (un quiz peut citer « une classe virtuelle » comme réponse fausse)
    expect(texte).not.toMatch(/Google Meet|\bZoom\b|connexion internet/i);
    expect(getYoutubeVideos(FORMATION_CIL30.intitule)).toBe(CIL30_CONTENT_PACK.ressources.videos);
    expect(getYoutubeVideos("CAP Esthétique, cosmétique, parfumerie")).not.toBe(CIL30_VIDEOS);
    expect(getYoutubeVideos(FORMATION_CIL45.intitule)).not.toBe(CIL30_VIDEOS);
  }, 60_000);

  it("l'évaluation utilise les mises en situation et QCM du preset ; les autres formations gardent leur contenu", { timeout: 60_000 }, async () => {
    const { getEvalContent, hasEvalContentDedie } = await import("@/lib/evalContent");
    const ev = getEvalContent(FORMATION_CIL30.intitule);
    expect(ev.exercices.map(e => e.titre)).toEqual(CIL30_EXERCICES_COMPLETS.map(e => e.titre));
    expect(ev.qcmPositionnement).toEqual(CIL30_QCM_DEBUT);
    expect(ev.qcmFinal).toEqual(CIL30_QCM_FIN);
    expect(ev.competences).toHaveLength(7);
    expect(ev.appreciations).toHaveLength(7);
    expect(JSON.stringify(ev)).not.toMatch(INTERDITS);
    expect(hasEvalContentDedie(FORMATION_CIL30.intitule)).toBe(true);
    for (const t of ["CAP Esthétique, cosmétique, parfumerie", "Maquilleur professionnel", "Techniques de prothésie ongulaire", "Extension ou rehaussement de cils", FORMATION_CIL45.intitule, "Préparation RS7814"]) {
      expect(getEvalContent(t).qcmPositionnement, t).not.toEqual(CIL30_QCM_DEBUT);
    }
    for (const f of SAMPLE_FORMATIONS.filter(x => !isCIL30Formation(x.intitule, x.codeRNCP))) {
      expect(getEvalContent(f.intitule).qcmPositionnement, f.intitule).not.toEqual(CIL30_QCM_DEBUT);
    }
  });

  const org: OrganismeInfo = {
    nom: "ORGANISME TEST REGARD", siret: "912 345 678 00019", adresse: "76 avenue des Champs-Élysées", codePostal: "75008", ville: "Paris",
    telephone: "01 00 00 00 00", email: "contact@organisme-test.fr", siteWeb: "", nda: "11 75 99999 75",
    dirigeant: "Paule TESTARD", responsablePedagogique: "Paule TESTARD", referentHandicap: "Paule TESTARD",
    referentQualite: "Paule TESTARD", poleAdministratif: "Paule TESTARD", relationEntreprises: "Paule TESTARD",
    referentMobilite: "Paule TESTARD", domainesFormation: "Esthétique", typesActions: ["actions-formation"],
    certifications: "", outilsUtilises: "", version: "1", dateMaj: "2025-05-15",
  };
  const formationDossier = { ...FORMATION_CIL30 };
  /** Particuliers qui financent eux-mêmes leur formation (BPF 2025 de l'organisme). */
  const stagiaires: StagiaireInfo[] = [
    { civilite: "Mme", nom: "ALPHA", prenom: "Claire", email: "claire.alpha@exemple.fr", telephone: "06 10 20 30 40", entreprise: "", poste: "Esthéticienne", dateNaissance: "1985-04-12", financeur: "Particulier" } as StagiaireInfo,
    { civilite: "Mme", nom: "BRAVO", prenom: "Nadia", email: "nadia.bravo@exemple.fr", telephone: "06 11 21 31 41", entreprise: "", poste: "Coiffeuse", dateNaissance: "1990-09-03", financeur: "Particulier" } as StagiaireInfo,
    { civilite: "M.", nom: "CHARLIE", prenom: "Yanis", email: "yanis.charlie@exemple.fr", telephone: "06 12 22 32 42", entreprise: "", poste: "Maquilleur", dateNaissance: "1995-01-27", financeur: "Particulier" } as StagiaireInfo,
  ];

  it("documents d'exercices de chaque stagiaire (un par journée) : mises en situation remplies par une production propre au stagiaire", async () => {
    const { generateDocumentById } = await import("@/lib/documentGenerator");
    seedCIL30AICaches(formationDossier);
    for (const exerciceIdx of [0, 1, 2, 3]) {
      const productions = stagiaires.map((s, si) => {
        const txt = generateDocumentById(`ex_${si}`, "exercices_stagiaire", { fi: 0, stagiaireIdx: si, exerciceIdx }, org, formationDossier, stagiaires).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
        expect(txt).not.toMatch(/undefined/);
        expect(txt).not.toMatch(DISTANCIEL);
        expect(txt, `exercice ${exerciceIdx}`).toContain(CIL30_EXERCICES[exerciceIdx].titre);
        const prod = pickCIL30ExerciceAnswer(formationDossier.intitule, formationDossier.codeRNCP, exerciceIdx, si, s, CIL30_EXERCICES[exerciceIdx].titre)!;
        expect(txt, `exercice ${exerciceIdx} stagiaire ${si}`).toContain(prod.slice(0, 60));
        return prod;
      });
      expect(new Set(productions).size, `exercice ${exerciceIdx}`).toBe(stagiaires.length);
    }
  }, 120_000);

  it("dossier AF complet généré pour cet intitulé : aucun code RNCP/RS, aucun « certif » hors « non certifiante » et « certificat de réalisation », aucun « undefined »", async () => {
    const { getFullCatalog, generateDocumentById } = await import("@/lib/documentGenerator");
    const f = { ...formationDossier };
    seedCIL30AICaches(f);
    const fuites: string[] = [];
    const certif: string[] = [];
    const undef: string[] = [];
    const distanciel: string[] = [];
    const contrats: string[] = [];
    const catalogue = getFullCatalog(org, f, stagiaires);
    expect(catalogue.length).toBeGreaterThan(50);
    let generes = 0;
    for (const d of catalogue) {
      let html = "";
      try { html = generateDocumentById(d.id, d.template, d.params, org, f, stagiaires) || ""; } catch { continue; }
      if (html) generes++;
      const texte = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
      const re = DOCS_ORGANISME.test(d.id) ? HORS_FORMATION : INTERDITS;
      const m = texte.match(new RegExp(`.{0,60}(${re.source}).{0,60}`, "i"));
      if (m) fuites.push(`${d.id} — ${d.nom} : …${m[0]}…`);
      if (!DOCS_ORGANISME.test(d.id)) {
        for (const c of sansCertifAdmisDossier(texte).matchAll(/.{0,60}certif.{0,60}/gi)) certif.push(`${d.id} — ${d.nom} : …${c[0]}…`);
      }
      if (/contrat_soustraitance/.test(d.id)) contrats.push(texte);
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
    expect(certif).toEqual([]);
    expect(undef).toEqual([]);
    expect(distanciel).toEqual([]);
    // Le contrat de sous-traitance de la formatrice (IND 27) reprend les modules du programme, pas ceux d'une autre formation
    expect(contrats.length).toBeGreaterThan(0);
    for (const c of contrats) {
      expect(c).toMatch(/Préparer le plateau technique/);
      expect(c).toMatch(/Effectuer la dépose d'extensions de cils/);
      expect(c).not.toMatch(/conjugaison|Compréhension orale et écrite du français/);
    }
  }, 600_000);
});
