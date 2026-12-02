import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "fs";
import { resolve } from "path";
import {
  FORMATION_SST14, SST14_EXERCICES, SST14_QCM_COMPETENCES, SST14_QCM_DEBUT, SST14_QCM_FIN,
  SST14_QCM_DEBUT_EXPLICATIONS, SST14_VIDEOS,
  SST14_CONTENT_PACK, SST14_EVAL_PACK, SST14_VEILLE_PACK, seedSST14AICaches,
} from "@/lib/sst14hPreset";
import {
  isSST14Formation, getSST14AutoAnswers, getSST14EvalBesoins, getSST14Besoin, pickSST14ExerciceAnswer,
  sst14NoteDebutSur20, sst14BonnesQcmDebut, sst14ReponsesQcmDebut, sst14NoteExercice, sst14Seed,
  SST14_QUESTIONS_OUVERTES,
} from "@/lib/sst14hHumanized";
import { FORMATION_HSP7 } from "@/lib/hygieneSante7hPreset";
import { isHSP7Formation } from "@/lib/hygieneSante7hHumanized";
import { isHYG14Formation } from "@/lib/hygieneAlimentaire14hHumanized";
import { isIAE67Formation } from "@/lib/iaEntreprise67hHumanized";
import { isREC30Formation } from "@/lib/recrutement30hHumanized";
import { isECO21Formation } from "@/lib/ecommerce21hHumanized";
import { isVTC48Formation } from "@/lib/vtc48hHumanized";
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
import { getFormationPreset } from "@/lib/formationPresets/registry";
import { FIPU_FORMATIONS } from "@/lib/fipuFormations";
import { SAMPLE_FORMATIONS } from "@/lib/sampleData";
import { RNCP_FICHES } from "@/lib/rncpData";
import type { OrganismeInfo, StagiaireInfo } from "@/types/qualiopi";

const lire = (p: string) => readFileSync(resolve(process.cwd(), p), "utf-8");

/**
 * Formation SST initiale : certificat délivré par l'INRS, jamais de code de répertoire, de CPF,
 * de France Compétences, de jury ni de titre professionnel.
 */
const INTERDITS = /RNCP|\bRS\s?\d{3,4}|\bCPF\b|France Compétences|\bjury|titre professionnel|TOEIC/i;
/** Formation en présentiel obligatoire : aucune trace d'une classe virtuelle. */
const DISTANCIEL = /classe virtuelle|salles? virtuelles?|Google Meet|Zoom/i;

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
  nom: `NOM${i}`, prenom: i % 2 ? "Julie" : "Thomas", civilite: i % 2 ? "Mme" : "M.", entreprise: "",
}));

/** Mot attendu dans chacune des 8 copies de chaque mise en situation (diagnostic puis C1 à C8). */
const MOTS_EXERCICES = [
  /Thomas|saign|secours|plaie/i, /R4224|employeur|SST|secours/i, /danger|coup|balis|arr[êe]t/i, /saign|respir|r[ée]pond|signe/i,
  /15|112|alert|message/i, /compress|claque|saign|garrot/i, /PLS|position lat[ée]rale|DAE|compression|br[ûu]lure|malaise|r[ée]animation/i,
  /pr[ée]vention|document unique|CARSAT|CSE|employeur/i, /danger|situation dangereuse|risque/i, /signal|inform|fiche/i,
];

/** Autres détecteurs de formations exemples : aucun ne doit capter cet intitulé. */
const AUTRES = [isHSP7Formation, isHYG14Formation, isIAE67Formation, isREC30Formation, isECO21Formation, isVTC48Formation, isCOH21Formation, isGSC35Formation, isIAP21Formation, isMSP21Formation, isANG40Formation, isARH41366Formation, isLRBFormation, isTVTEFormation, isWM14Formation, isRPMSFormation];

const LETTRE_INDEX: Record<string, number> = { A: 0, B: 1, C: 2, D: 3 };

describe("Sauveteur secouriste du travail (SST) – formation initiale – 14 h — formation exemple", () => {
  it("données de la formation : 14 h sur 2 jours, présentiel, 290 € par participant, 4 à 10 participants", () => {
    const f = FORMATION_SST14;
    expect(f.intitule).toBe("Sauveteur secouriste du travail (SST) – formation initiale – 14 h");
    expect(f.codeRNCP).toBe("");
    expect(f.duree).toBe("14 heures sur 2 jours (9h00 – 12h30 et 13h30 – 17h00)");
    expect(f.dureeSaisiePrioritaire).toBe(true);
    expect(f.modalites).toBe("presentiel");
    expect(f.tarif).toBe("290 € net de taxes par participant");
    expect(f.nombreParticipants).toBe("10");
    expect(f.dateDebut < f.dateFin).toBe(true);
    expect(f.lieu).toMatch(/Clichy/);
    expect(f.lieu).toMatch(/locaux de l'entreprise cliente/);
    expect(f.formateur).toBe("");
    expect(f.prerequis).toMatch(/Aucun prérequis/);
    expect(f.publicVise).toMatch(/4 à 10 participants/);
    expect(f.moyensPedagogiques).toMatch(/mannequins/);
    expect(f.moyensPedagogiques).toMatch(/DAE/);
    expect(f.moyensPedagogiques).toMatch(/Atelier Verdier/);
    expect(f.objectifs).toMatch(/INRS/);
    expect(f.objectifs).toMatch(/L4121-1/);
    expect(f.objectifs).toMatch(/R4224-15/);
    expect(f.objectifs).toMatch(/223-6/);
    for (const k of ["C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8"]) expect(f.objectifs).toContain(k);
    expect(f.programme).toMatch(/^JOUR 1 — /);
    expect(f.programme).toMatch(/\nJOUR 2 — /);
    expect(f.programme).not.toMatch(/JOUR 3/);
    expect(f.methodesEvaluation).toMatch(/épreuve 1/);
    expect(f.methodesEvaluation).toMatch(/épreuve 2/);
    expect(f.methodesEvaluation).toMatch(/24 mois/);
    expect(f.methodesEvaluation).toMatch(/MAC SST/);
    expect(f.methodesEvaluation).toMatch(/certificat de réalisation/);
    expect(f.methodesEvaluation).toMatch(/attestation de fin de formation/);
    expect(f.methodesEvaluation).not.toMatch(/satisfaction/i);
    expect(f.tauxSatisfaction).toBeUndefined();
    expect(f.nombreAvisSatisfaction).toBeUndefined();
    expect(f.anneeIndicateurs).toBeUndefined();
    expect(JSON.stringify(f)).not.toMatch(DISTANCIEL);
  });

  it("sélection par l'intitulé : variantes reconnues, ni le MAC SST ni les autres formations santé captés", () => {
    expect(isSST14Formation(FORMATION_SST14.intitule, FORMATION_SST14.codeRNCP)).toBe(true);
    for (const v of [
      "Sauveteur secouriste du travail", "SAUVETEUR SECOURISTE DU TRAVAIL (SST)", "Sauveteurs secouristes du travail – 14 h",
      "Formation initiale SST", "SST – formation initiale", "SST", "Formation SST",
    ]) expect(isSST14Formation(v), v).toBe(true);
    for (const v of [
      "MAC SST", "Maintien et actualisation des compétences SST", "MAC Sauveteur secouriste du travail – 7 h", "Recyclage SST",
      "Formateur SST", FORMATION_HSP7.intitule, "Hygiène et santé au travail – SST", "PRAP IBC — industrie, BTP, commerce et activités de bureau",
      "Gestes et postures", "Premiers secours en santé mentale", "Santé et sécurité au travail", "Secourisme", "",
    ]) expect(isSST14Formation(v), v).toBe(false);
    for (const f of FIPU_FORMATIONS) expect(isSST14Formation(f.intitule), f.intitule).toBe(false);
    expect(isSST14Formation(undefined)).toBe(false);
    expect(isSST14Formation("Sauveteur secouriste du travail", "RNCP12345")).toBe(false);
    for (const is of AUTRES) expect(is(FORMATION_SST14.intitule, ""), is.name).toBe(false);
    expect(isSST14Formation(FORMATION_HSP7.intitule, FORMATION_HSP7.codeRNCP)).toBe(false);
    expect(getFormationPreset({ intitule: FORMATION_SST14.intitule })).toBeFalsy();
    const autresExemples = SAMPLE_FORMATIONS.filter(f => f.intitule !== FORMATION_SST14.intitule);
    expect(autresExemples.filter(f => isSST14Formation(f.intitule, f.codeRNCP)).map(f => f.intitule)).toEqual([]);
    expect(SAMPLE_FORMATIONS.filter(f => f.intitule === FORMATION_SST14.intitule)).toHaveLength(1);
    expect(RNCP_FICHES.filter(f => isSST14Formation(f.intitule, "")).map(f => f.intitule)).toEqual([]);
  });

  it("8 QCM de 10 questions (un par compétence), au format du générateur, sans « A) » dans les énoncés", () => {
    expect(SST14_QCM_COMPETENCES.map(q => q.titre.match(/C\d/)![0])).toEqual(["C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8"]);
    for (const ex of SST14_QCM_COMPETENCES) {
      const { questions, correct } = parseQCM(ex.consigne, ex.reponseAttendue);
      expect(questions, ex.titre).toHaveLength(10);
      expect(ex.points).toBe(10);
      questions.forEach(q => {
        expect(q.opts.length, `${ex.titre} Q${q.num}`).toBeGreaterThanOrEqual(2);
        expect(q.opts.length, `${ex.titre} Q${q.num}`).toBeLessThanOrEqual(4);
        expect(q.enonce.length, `${ex.titre} Q${q.num}`).toBeGreaterThan(10);
        expect(q.enonce, `${ex.titre} Q${q.num}`).not.toMatch(/[A-D]\)/);
        expect(correct[q.num], `${ex.titre} Q${q.num}`).toMatch(/^[A-D]$/);
        expect(LETTRE_INDEX[correct[q.num]], `${ex.titre} Q${q.num}`).toBeLessThan(q.opts.length);
      });
      expect(new Set(Object.values(correct)).size, ex.titre).toBeGreaterThanOrEqual(3);
    }
    expect(SST14_EXERCICES).toHaveLength(10);
    SST14_EXERCICES.forEach((e, i) => expect(e.titre).toMatch(new RegExp(`^Exercice ${i + 1} — C[1-8]`)));
    expect(SST14_EXERCICES[0].titre).toMatch(/diagnostic/);
    expect(SST14_EXERCICES.map(e => e.titre.match(/C(\d)/)![1])).toEqual(["1", "1", "2", "3", "4", "5", "5", "6", "7", "8"]);
    expect(SST14_QCM_DEBUT).toHaveLength(10);
    expect(SST14_QCM_DEBUT_EXPLICATIONS).toHaveLength(10);
    expect(SST14_QCM_FIN).toHaveLength(10);
    for (const q of [...SST14_QCM_DEBUT, ...SST14_QCM_FIN]) {
      expect(q.options).toHaveLength(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
    }
    expect(new Set(SST14_QCM_DEBUT.map(q => q.correctIndex)).size).toBe(4);
    expect(new Set(SST14_QCM_FIN.map(q => q.correctIndex)).size).toBeGreaterThanOrEqual(3);
  });

  it("contenu secourisme conforme au référentiel : ordre de l'examen, alerte, gestes, prévention", () => {
    const tout = JSON.stringify([SST14_EXERCICES, SST14_QCM_COMPETENCES, SST14_EVAL_PACK]);
    expect(tout).toMatch(/saigne-t-elle abondamment \? s'étouffe-t-elle \? répond-elle \? respire-t-elle \?/i);
    expect(tout).toMatch(/jusqu'à 5 claques/);
    expect(tout).toMatch(/jusqu'à 5 compressions abdominales/);
    expect(tout).toMatch(/100 à 120 par minute/);
    expect(tout).toMatch(/5 à 6 cm/);
    expect(tout).toMatch(/30 compressions et 2 insufflations/);
    expect(tout).toMatch(/noter l'heure|heure de pose/);
    expect(tout).toMatch(/réel, vital et imminent/);
    for (const n of ["15", "18", "112", "114"]) expect(tout).toContain(`${n} (`);
    expect(tout).toMatch(/L4121-2/);
    expect(JSON.stringify(SST14_EVAL_PACK.evaluationFinale)).toMatch(/Épreuve 1/);
    expect(JSON.stringify(SST14_EVAL_PACK.evaluationFinale)).toMatch(/Épreuve 2/);
  });

  it("questions ouvertes : 10 au début et 10 à la fin, dans l'ordre des mises en situation", () => {
    for (const k of ["debut", "fin"] as const) {
      const qs = SST14_QUESTIONS_OUVERTES[k];
      expect(qs).toHaveLength(10);
      expect(new Set(qs.map(q => q.question)).size).toBe(10);
      qs.forEach(q => {
        expect(q.question.length).toBeGreaterThan(20);
        expect(q.reponseAttendue.length).toBeGreaterThan(40);
      });
    }
    const fin = SST14_QUESTIONS_OUVERTES.fin.map(q => q.question);
    expect(fin[0]).toMatch(/interviendriez/);
    expect(fin[1]).toMatch(/cadre juridique/);
    expect(fin[2]).toMatch(/protégez/);
    expect(fin[3]).toMatch(/examinez/);
    expect(fin[4]).toMatch(/alerte/);
    expect(fin[5]).toMatch(/saignement abondant/);
    expect(fin[6]).toMatch(/arrêt cardiaque/);
    expect(fin[7]).toMatch(/prévention/);
    expect(fin[8]).toMatch(/situation dangereuse/);
    expect(fin[9]).toMatch(/informez/);
  });

  it("groupe de 12 stagiaires : aucune réponse identique à la même question", () => {
    for (const debut of [true, false]) {
      const copies = noms.map((s, i) => getSST14AutoAnswers(s.nom, s.prenom, s.civilite, debut, 10, i));
      for (let q = 0; q < 10; q++) {
        expect(new Set(copies.map(c => c.reponses[q])).size, `${debut ? "début" : "fin"} Q${q + 1}`).toBe(12);
      }
      expect(copies.every(c => c.reponses.every(r => !/\{|\}/.test(r)))).toBe(true);
      if (debut) expect(copies.every(c => c.scores.some(sc => sc < 1))).toBe(true);
      else expect(copies.every(c => c.scores.every(sc => sc >= 0.5))).toBe(true);
    }
    const a = getSST14AutoAnswers("MARTIN", "Nadia", "Mme", true);
    expect(getSST14AutoAnswers("Martin", "nadia", "Mme", true)).toEqual(a);
    expect(sst14Seed("MARTIN", "Nadia")).toBe(sst14Seed("martin", "NADIA"));
  });

  it("mises en situation : 8 copies différentes par exercice, tirées de la bonne banque", () => {
    SST14_EXERCICES.forEach((ex, ei) => {
      const prods = noms.slice(0, 8).map((s, i) => pickSST14ExerciceAnswer(FORMATION_SST14.intitule, "", ei, i, s, ex.titre));
      expect(new Set(prods).size, ex.titre).toBe(8);
      prods.forEach((p, i) => {
        expect(p, `${ex.titre} copie ${i}`).toMatch(MOTS_EXERCICES[ei]);
        expect(p!, `${ex.titre} copie ${i}`).not.toMatch(/\{|\}/);
        expect(p!, `${ex.titre} copie ${i}`).not.toMatch(DISTANCIEL);
      });
      expect(pickSST14ExerciceAnswer(FORMATION_SST14.intitule, "", ei + 3, 0, noms[0], ex.titre)).toBe(prods[0]);
    });
    const avecEnt = pickSST14ExerciceAnswer(FORMATION_SST14.intitule, "", 0, 0, { ...noms[0], entreprise: "MENUISERIE TEST" }, SST14_EXERCICES[0].titre);
    expect(avecEnt).toMatch(/MENUISERIE TEST/);
    expect(pickSST14ExerciceAnswer(FORMATION_HSP7.intitule, "", 0, 0, noms[0], "C1")).toBeNull();
  });

  it("évaluation des besoins : réponses propres à chaque stagiaire, deux jours en présentiel de 9h00 à 17h00", () => {
    const besoins = noms.map((s, i) => getSST14EvalBesoins(s, true, i));
    expect(new Set(besoins.map(b => b.objectif)).size).toBe(12);
    expect(new Set(besoins.map(b => b.attentes)).size).toBe(12);
    expect(new Set(besoins.map(b => b.diplome)).size).toBe(12);
    expect(besoins.every(b => !/\{|\}/.test(Object.values(b).join(" ")))).toBe(true);
    expect(besoins.every(b => /deux jours/.test(b.disponibilites))).toBe(true);
    expect(besoins.every(b => !DISTANCIEL.test(Object.values(b).join(" ")))).toBe(true);
    const besoinsPrincipaux = noms.map((s, i) => getSST14Besoin(s.nom, s.prenom, s.civilite, i));
    expect(new Set(besoinsPrincipaux).size).toBe(12);
    expect(besoinsPrincipaux.every(b => b.length > 20 && !/\{|\}/.test(b))).toBe(true);
    expect(getSST14EvalBesoins(noms[0], false, 0).raisonSociale).toBe("/");
  });

  it("positionnement de début : notes différentes, jamais au-dessus de 12/20", () => {
    const notes = Array.from({ length: 8 }, (_, i) => sst14NoteDebutSur20(i));
    expect(new Set(notes).size).toBe(8);
    expect(Math.max(...notes)).toBeLessThanOrEqual(12);
    for (let i = 0; i < 100; i++) {
      const tot = getSST14AutoAnswers("NOM" + i, "Prenom", "Mme", true, 10, i).scores.reduce((a, b) => a + b, 0);
      expect(tot, `stagiaire ${i}`).toBeLessThanOrEqual(6);
      const rep = sst14ReponsesQcmDebut(SST14_QCM_DEBUT, i, "NOM" + i, "Prenom");
      const bonnes = rep.filter((r, qi) => r === SST14_QCM_DEBUT[qi].correctIndex).length;
      expect(bonnes).toBe(sst14BonnesQcmDebut(SST14_QCM_DEBUT.length, i));
      expect(rep).toHaveLength(10);
      rep.forEach((r, qi) => { expect(r).toBeGreaterThanOrEqual(0); expect(r).toBeLessThan(SST14_QCM_DEBUT[qi].options.length); });
      expect(bonnes).toBeGreaterThanOrEqual(2);
      expect(bonnes).toBeLessThanOrEqual(6);
    }
  });

  it("exercices : notes différentes d'un stagiaire à l'autre", () => {
    for (let ex = 0; ex < 18; ex++) {
      expect(new Set(Array.from({ length: 5 }, (_, i) => sst14NoteExercice(i, ex, true))).size).toBe(5);
      expect(new Set(Array.from({ length: 6 }, (_, i) => sst14NoteExercice(i, ex, false))).size).toBe(6);
      expect(Math.max(...Array.from({ length: 12 }, (_, i) => sst14NoteExercice(i, ex, true)))).toBeLessThanOrEqual(10);
    }
  });

  it("aucun code de répertoire, CPF, jury ni classe virtuelle dans les sources et les packs", () => {
    const sources = [
      "src/lib/sst14hPreset.ts", "src/lib/sst14hHumanized.ts", "src/lib/courseContentSst14h.ts",
      ...readdirSync(resolve(process.cwd(), "src/lib/sst14h")).filter(f => f.endsWith(".ts")).map(f => `src/lib/sst14h/${f}`),
    ];
    for (const p of sources) {
      const src = lire(p).replace(/codeRNCP/g, "");
      expect(src, p).not.toMatch(INTERDITS);
      expect(src, p).not.toMatch(DISTANCIEL);
    }
    expect(lire("src/lib/sst14hHumanized.ts")).not.toMatch(/[A-D]\)/);
    const packs = JSON.stringify([SST14_CONTENT_PACK, SST14_EVAL_PACK, SST14_VEILLE_PACK, SST14_QUESTIONS_OUVERTES, FORMATION_SST14])
      .replace(/codeRNCP/g, "").replace(/https?:\/\/[^"]+/g, "");
    expect(packs).not.toMatch(INTERDITS);
    expect(packs).not.toMatch(DISTANCIEL);
    // Aucune statistique ni taux de satisfaction inventés
    expect(packs).not.toMatch(/\d+\s?%/);
    expect(packs).not.toMatch(/taux de satisfaction/i);
    // Fil rouge fictif, organisme jamais nommé
    expect(packs).toMatch(/Atelier Verdier/);
    // Veille réglementaire : premiers secours du code du travail et code pénal
    expect(JSON.stringify(SST14_VEILLE_PACK.reglementaire)).toMatch(/R4224-14/);
    expect(JSON.stringify(SST14_VEILLE_PACK.reglementaire)).toMatch(/223-6/);
    // Vidéos : recherches YouTube uniquement, jamais d'identifiant inventé
    for (const v of SST14_VIDEOS) expect(v.url).toMatch(/^https:\/\/www\.youtube\.com\/results\?search_query=/);
  });
});

describe("Sauveteur secouriste du travail (SST) – formation initiale – 14 h — câblage", () => {
  it("chaque chapitre du support est importable et exporte un CourseChapter", async () => {
    for (let n = 1; n <= 8; n++) {
      const mod = await import(`../lib/sst14h/chapitre${n}.ts`);
      const ch = mod[`SST14_CHAPITRE_${n}`];
      expect(ch, `chapitre ${n}`).toBeTruthy();
      expect(ch.title, `chapitre ${n}`).toMatch(new RegExp(`^Chapitre ${n} – Jour [12] : `));
      expect(Array.isArray(ch.sections), `chapitre ${n}`).toBe(true);
    }
  }, 60_000);

  it("le support de cours compte 8 chapitres (un par compétence), entre 380 000 et 460 000 caractères", async () => {
    const { getCourseChapters, getYoutubeVideos } = await import("@/lib/courseContent");
    for (const titre of [FORMATION_SST14.intitule, "Formation initiale SST"]) {
      expect(getCourseChapters(titre, "presentiel"), titre).toHaveLength(8);
    }
    const chapitres = getCourseChapters(FORMATION_SST14.intitule, "presentiel");
    expect(chapitres.map(c => c.title.match(/^Chapitre (\d)/)![1])).toEqual(["1", "2", "3", "4", "5", "6", "7", "8"]);
    for (const c of chapitres) {
      expect(c.sections.length, c.title).toBeGreaterThanOrEqual(8);
      expect(c.sections.some(s => /quiz/i.test(s.title)), c.title).toBe(true);
      expect(c.sections.some(s => /cas pratique/i.test(s.title)), c.title).toBe(true);
      expect(c.sections.every(s => !s.content.includes("${")), c.title).toBe(true);
    }
    const html = chapitres.flatMap(c => c.sections.map(s => s.content)).join("");
    expect(html.length).toBeGreaterThan(380_000);
    expect(html.length).toBeLessThan(460_000);
    expect(html).toMatch(/Atelier Verdier/);
    expect(JSON.stringify(chapitres)).not.toMatch(INTERDITS);
    expect(JSON.stringify(chapitres)).not.toMatch(DISTANCIEL);
    expect(getYoutubeVideos(FORMATION_SST14.intitule)).toBe(SST14_CONTENT_PACK.ressources.videos);
    // L'hygiène et santé professionnelle garde son support et ses vidéos, et inversement
    expect(getCourseChapters(FORMATION_HSP7.intitule)[0]?.title).not.toBe(chapitres[0].title);
    expect(getYoutubeVideos(FORMATION_HSP7.intitule)).not.toBe(SST14_VIDEOS);
  }, 60_000);

  it("l'évaluation utilise les mises en situation et QCM du preset ; HSP7 garde son contenu", { timeout: 60_000 }, async () => {
    const { getEvalContent } = await import("@/lib/evalContent");
    const ev = getEvalContent(FORMATION_SST14.intitule);
    expect(ev.exercices[0].titre).toBe(SST14_EXERCICES[0].titre);
    expect(ev.qcmPositionnement).toEqual(SST14_QCM_DEBUT);
    expect(ev.competences).toHaveLength(8);
    expect(JSON.stringify(ev)).not.toMatch(INTERDITS);
    expect(getEvalContent("Formation initiale SST").exercices[0].titre).toBe(SST14_EXERCICES[0].titre);
    expect(getEvalContent(FORMATION_HSP7.intitule).exercices[0].titre).not.toBe(SST14_EXERCICES[0].titre);
  });

  it("dossier AF complet généré pour cet intitulé : aucune mention RNCP, RS, CPF, France Compétences, jury ni classe virtuelle", async () => {
    const { getFullCatalog, generateDocumentById } = await import("@/lib/documentGenerator");
    const org: OrganismeInfo = {
      nom: "ORGANISME TEST SECOURISME", siret: "912 345 678 00019", adresse: "1 rue de l'Essai", codePostal: "49000", ville: "Angers",
      telephone: "02 00 00 00 00", email: "contact@organisme-test.fr", siteWeb: "", nda: "52 49 99999 49",
      dirigeant: "Paul TESTARD", responsablePedagogique: "Paul TESTARD", referentHandicap: "Paul TESTARD",
      referentQualite: "Paul TESTARD", poleAdministratif: "Paul TESTARD", relationEntreprises: "Paul TESTARD",
      referentMobilite: "Paul TESTARD", domainesFormation: "Prévention des risques professionnels, secourisme", typesActions: ["actions-formation"],
      certifications: "", outilsUtilises: "Mannequins de secourisme, défibrillateur de formation, vidéoprojecteur", version: "1", dateMaj: "2026-11-27",
    };
    const f = { ...FORMATION_SST14, formateur: "Paul TESTARD" };
    const stagiaires: StagiaireInfo[] = [
      { civilite: "Mme", nom: "ALPHA", prenom: "Claire", email: "claire.alpha@exemple.fr", telephone: "06 10 20 30 40", entreprise: "Menuiserie Alpha", poste: "Assistante administrative", dateNaissance: "1980-04-12", financeur: "Entreprise" },
      { civilite: "M.", nom: "BRAVO", prenom: "Julien", email: "julien.bravo@exemple.fr", telephone: "06 11 21 31 41", entreprise: "Menuiserie Alpha", poste: "Menuisier", dateNaissance: "1988-09-03", financeur: "Entreprise" },
      { civilite: "Mme", nom: "CHARLIE", prenom: "Inès", email: "ines.charlie@exemple.fr", telephone: "06 12 22 32 42", entreprise: "Logistique Charlie", poste: "Cariste", dateNaissance: "1995-01-27", financeur: "Entreprise" },
      { civilite: "M.", nom: "DELTA", prenom: "Marc", email: "marc.delta@exemple.fr", telephone: "06 13 23 33 43", entreprise: "Logistique Charlie", poste: "Chef d'équipe", dateNaissance: "1979-06-15", financeur: "Entreprise" },
    ];
    seedSST14AICaches(f);
    const fuites: string[] = [];
    const distanciel: string[] = [];
    const catalogue = getFullCatalog(org, f, stagiaires);
    expect(catalogue.length).toBeGreaterThan(50);
    let generes = 0;
    for (const d of catalogue) {
      let html = "";
      try { html = generateDocumentById(d.id, d.template, d.params, org, f, stagiaires) || ""; } catch { continue; }
      if (html) generes++;
      const texte = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ")
        .replace(/certification\s+(qualit[ée]\s+)?(«\s*)?Qualiopi/gi, "")
        .replace(/marque de certification/gi, "");
      const re = DOCS_ORGANISME.test(d.id) ? HORS_FORMATION : INTERDITS;
      const m = texte.match(new RegExp(`.{0,60}(${re.source}).{0,60}`, "i"));
      if (m) fuites.push(`${d.id} — ${d.nom} : …${m[0]}…`);
      if (/Cardinal Services|HACCP/i.test(texte)) fuites.push(`${d.id} — ${d.nom} : contenu d'une autre formation`);
      const v = texte.match(new RegExp(`.{0,60}(${DISTANCIEL.source}).{0,60}`, "i"));
      if (v) distanciel.push(`${d.id} — ${d.nom} : …${v[0]}…`);
    }
    expect(generes).toBeGreaterThan(50);
    expect(fuites).toEqual([]);
    expect(distanciel).toEqual([]);
  }, 600_000);
});
