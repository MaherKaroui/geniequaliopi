import { describe, it, expect } from "vitest";
import {
  FORMATION_IAMC21, IAMC21_EXERCICES, IAMC21_QCM_COMPETENCES, IAMC21_EXERCICES_COMPLETS, IAMC21_QCM_DEBUT, IAMC21_QCM_FIN,
  IAMC21_QCM_DEBUT_EXPLICATIONS, IAMC21_VIDEOS, IAMC21_CONTENT_PACK, IAMC21_EVAL_PACK, IAMC21_VEILLE_PACK, seedIAMC21AICaches,
} from "@/lib/iaMarketing21hPreset";
import {
  isIAMC21Formation, getIAMC21AutoAnswers, getIAMC21EvalBesoins, getIAMC21Besoin, pickIAMC21ExerciceAnswer,
  iamc21NoteDebutSur20, iamc21BonnesQcmDebut, iamc21ReponsesQcmDebut, iamc21NoteExercice, iamc21Seed, IAMC21_QUESTIONS_OUVERTES,
} from "@/lib/iaMarketing21hHumanized";
import { FORMATION_MCR21 } from "@/lib/marketingContenus21hPreset";
import { isMCR21Formation } from "@/lib/marketingContenus21hHumanized";
import { FORMATION_WM14 } from "@/lib/webmarketing14hPreset";
import { isWM14Formation } from "@/lib/webmarketing14hHumanized";
import { isIAP21Formation } from "@/lib/iaPro21hHumanized";
import { isIAE67Formation } from "@/lib/iaEntreprise67hHumanized";
import { isECO21Formation } from "@/lib/ecommerce21hHumanized";
import { SAMPLE_FORMATIONS } from "@/lib/sampleData";
import type { OrganismeInfo, StagiaireInfo } from "@/types/qualiopi";

/** Aucun prix : le tarif n'est pas connu (il figure sur le devis et la convention). */
const PRIX = /\d[\d\s ]*(?:,\d+)?\s*€|\beuros?\b|\bHT\b|\bTTC\b|net de taxe/i;
/** Formation 100 % à distance : jamais de salle de formation ni de présentiel. */
const PRESENTIEL = /en présentiel|salle de formation/i;

/** Copie du parseur QCM de genExercicesStagiaire (format « 1) … A) …   B) … »). */
function parseQCM(consigne: string, reponseAttendue: string) {
  const blocks = consigne.split(/\n\s*\n/).map(b => b.trim()).filter(b => /^\d+\)/.test(b));
  const questions = blocks.map(b => {
    const m = b.match(/^(\d+)\)\s*([\s\S]*)/)!;
    const rest = m[2];
    const opts = [...rest.matchAll(/([A-D])\)\s*([^\n]*?)(?=\s{2,}[A-D]\)|$)/g)].map(x => x[2].trim());
    return { num: parseInt(m[1]), opts };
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
  /prompt|SWOT|concurrent|audit|IA|veille/i, /persona|positionnement|SMART|LinkedIn|objectif|freins/i, /carrousel|LinkedIn|texte alternatif|accroche|ton|illustrations|post/i,
  /script|vidéo|sous-titres|visuel|musique|accroche|photo|commentaires|révision/i, /formulaire|conservation|données|contrat|base légale|registre|IA|confidentialité/i, /autorisation|check-list|avis|article 50|contrat|œuvre|Image|campagne/i,
  /piliers|prompt|calendrier|lots|témoignage|rythme|journées|mois/i, /carrousel|avis|IA|charte|critiques|recycler|article/i, /guide|landing|CTA|LinkedIn|formulaire|téléphone|lead magnet/i,
  /séquence|consentement|LinkedIn|IA|personnaliser|tableau|messages|séquence/i, /Instagram|tableau de bord|calcul|LinkedIn|données|abonnements|indicateur|tableau/i, /test|veille|fiche|IA|plan|visites|alertes/i,
];

const estQcm = (titre: string) => /^QCM\b/.test(titre);

describe("Développer son activité professionnelle avec l'IA dans son marketing de contenus (RS7439, 21 h) — preset", () => {
  it("données de la formation : certifiante RS7439, 21 h en 3 jours, 100 % à distance, sans prix, 6 modules C1 à C6", () => {
    const f = FORMATION_IAMC21;
    expect(f.intitule).toBe("Développer son activité professionnelle avec l'intelligence artificielle dans son marketing de contenus");
    expect(f.codeRNCP).toBe("RS7439");
    expect(f.duree).toBe("21 heures (3 jours de 7 h)");
    expect(f.modalites).toBe("distanciel");
    expect(f.lieu).toBe("Google Meet / Zoom");
    expect(f.tarif).toBe("");
    expect(f.formateur).toBe("Diakaryaou THIAM");
    expect(f.prerequis).toMatch(/10\/20/);
    expect(f.prerequis).toMatch(/entretien avec un conseiller formation/);
    expect(f.delaiAcces).toMatch(/11 jours ouvrés/);
    expect(f.methodesEvaluation).toMatch(/ONLINE SALES SUCCESS/);
    expect(f.methodesEvaluation).toMatch(/étude de cas en distanciel et soutenance orale en distanciel/);
    expect(f.methodesEvaluation).toMatch(/jury/);
    expect(f.methodesEvaluation).toMatch(/grille d'évaluation officielle est communiquée par le certificateur/);
    expect(f.publicVise).toMatch(/Indépendants, dirigeants de TPE/);
    for (const c of ["C1", "C2", "C3", "C4", "C5", "C6"]) expect(f.objectifs).toContain(`- ${c} —`);
    expect(f.programme.match(/^JOUR \d \(7 h\)$/gm)).toHaveLength(3);
    const modules = [...f.programme.matchAll(/^Module (\d) — (.+?) \((C\d), ([^)]+)\) : (\d+h\d\d) – (\d+h\d\d)/gm)];
    expect(modules.map(m => m[1])).toEqual(["1", "2", "3", "4", "5", "6"]);
    expect(modules.map(m => m[3])).toEqual(["C1", "C2", "C3", "C4", "C5", "C6"]);
    expect(modules.map(m => m[4])).toEqual(Array(6).fill("3 h 30"));
    expect(modules.map(m => `${m[5]}-${m[6]}`)).toEqual(["9h00-12h30", "13h30-17h00", "9h00-12h30", "13h30-17h00", "9h00-12h30", "13h30-17h00"]);
    expect(f.programme).toMatch(/Vélos Brindille/);
    expect(f.programme).toMatch(/fictifs/);
    const tout = JSON.stringify([f, IAMC21_CONTENT_PACK, IAMC21_EVAL_PACK, IAMC21_VEILLE_PACK]);
    expect(tout).not.toMatch(PRIX);
    expect(tout).not.toMatch(PRESENTIEL);
    expect(tout).not.toMatch(/undefined/);
  });

  it("sélection : intitulé de la fiche RS7439 ou code RS7439 ; MCR21, webmarketing et autres formations IA jamais captés", () => {
    expect(isIAMC21Formation(FORMATION_IAMC21.intitule)).toBe(true);
    expect(isIAMC21Formation(FORMATION_IAMC21.intitule, "RS7439")).toBe(true);
    expect(isIAMC21Formation(FORMATION_IAMC21.intitule, "")).toBe(true);
    expect(isIAMC21Formation("DÉVELOPPER SON ACTIVITÉ PROFESSIONNELLE AVEC L’INTELLIGENCE ARTIFICIELLE DANS SON MARKETING DE CONTENUS – 21 h")).toBe(true);
    expect(isIAMC21Formation("Formation RS7439")).toBe(true);
    expect(isIAMC21Formation("", "RS 7439")).toBe(true);
    expect(isIAMC21Formation(FORMATION_IAMC21.intitule, "RS6776")).toBe(false);
    for (const t of [FORMATION_MCR21.intitule, FORMATION_WM14.intitule, "Développer son activité avec le webmarketing", "Intelligence artificielle en entreprise – 67 h", "Intégrer les outils d'IA – 21 h", "Marketing de contenus", ""]) {
      expect(isIAMC21Formation(t), t).toBe(false);
    }
    for (const det of [isMCR21Formation, isWM14Formation, isIAP21Formation, isIAE67Formation, isECO21Formation]) {
      expect(det(FORMATION_IAMC21.intitule, FORMATION_IAMC21.codeRNCP), det.name).toBe(false);
    }
    expect(SAMPLE_FORMATIONS.filter(f => isIAMC21Formation(f.intitule, f.codeRNCP)).map(f => f.intitule)).toEqual([FORMATION_IAMC21.intitule]);
  });

  it("12 mises en situation corrigées (2 par compétence, grille + 20 points) et 6 QCM de 10 questions au format lettré", () => {
    expect(IAMC21_EXERCICES).toHaveLength(12);
    IAMC21_EXERCICES.forEach((e, i) => {
      expect(e.titre).toMatch(new RegExp(`^Exercice ${i + 1} — C${Math.floor(i / 2) + 1} :`));
      expect(e.points).toBe(20);
      expect(e.reponseAttendue).toMatch(/Grille d'évaluation \(sur 20\)/);
      const pts = [...e.reponseAttendue.matchAll(/— (\d+) pts/g)].reduce((t, m) => t + parseInt(m[1]), 0);
      expect(pts, e.titre).toBe(20);
      expect(e.consigne).toMatch(/Karim|Vélos Brindille/);
    });
    expect(IAMC21_QCM_COMPETENCES).toHaveLength(6);
    IAMC21_QCM_COMPETENCES.forEach((q, i) => {
      expect(q.titre).toMatch(new RegExp(`^QCM C${i + 1} — `));
      const { questions, correct } = parseQCM(q.consigne, q.reponseAttendue);
      expect(questions, q.titre).toHaveLength(10);
      questions.forEach(x => {
        expect(x.opts.length, `${q.titre} Q${x.num}`).toBeGreaterThanOrEqual(2);
        expect(correct[x.num], `${q.titre} Q${x.num}`).toBeTruthy();
        expect("ABCD".indexOf(correct[x.num])).toBeLessThan(x.opts.length);
      });
      expect(new Set(Object.values(correct)).size).toBeGreaterThanOrEqual(3);
    });
  });

  it("évaluations alternées : deux mises en situation puis un QCM, jamais deux QCM à la suite, jamais un seul type", () => {
    const titres = IAMC21_EXERCICES_COMPLETS.map(e => e.titre);
    expect(titres).toHaveLength(18);
    expect(new Set(titres).size).toBe(18);
    const types = titres.map(t => (estQcm(t) ? "Q" : "E")).join("");
    expect(types).toBe("EEQ".repeat(6));
    expect(types.slice(0, 3)).toBe("EEQ");
    expect(titres.filter(t => !estQcm(t))).toEqual(IAMC21_EXERCICES.map(e => e.titre));
    expect(titres.filter(estQcm)).toEqual(IAMC21_QCM_COMPETENCES.map(e => e.titre));
  });

  it("positionnement, cas intermédiaire, évaluation finale (étude de cas + soutenance orale) avec grille, veilles et ressources", () => {
    expect(IAMC21_QCM_DEBUT).toHaveLength(10);
    expect(IAMC21_QCM_FIN).toHaveLength(10);
    expect(IAMC21_QCM_DEBUT_EXPLICATIONS).toHaveLength(10);
    for (const q of [...IAMC21_QCM_DEBUT, ...IAMC21_QCM_FIN]) {
      expect(q.options).toHaveLength(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
    }
    expect(new Set(IAMC21_QCM_DEBUT.map(q => q.correctIndex)).size).toBe(4);
    expect(new Set(IAMC21_QCM_FIN.map(q => q.correctIndex)).size).toBe(4);
    expect(IAMC21_EVAL_PACK.exerciceIntermediaire.questions).toHaveLength(4);
    expect(IAMC21_EVAL_PACK.exerciceIntermediaire.titre).toMatch(/module 4/);
    const fin = IAMC21_EVAL_PACK.evaluationFinale as typeof IAMC21_EVAL_PACK.evaluationFinale & { grille: { critere: string; points: number }[] };
    expect(fin.titre).toMatch(/étude de cas/);
    expect(fin.titre).toMatch(/soutenance orale/);
    expect(fin.exercices).toHaveLength(4);
    expect(fin.grille.map(g => g.critere.slice(0, 2))).toEqual(["C1", "C2", "C3", "C4", "C5", "C6"]);
    expect(fin.grille.reduce((t, g) => t + g.points, 0)).toBe(100);
    expect(IAMC21_VEILLE_PACK.reglementaire.length).toBeGreaterThanOrEqual(3);
    expect(IAMC21_VEILLE_PACK.metier.length).toBeGreaterThanOrEqual(2);
    expect(IAMC21_VEILLE_PACK.technologique.length).toBeGreaterThanOrEqual(2);
    const veille = JSON.stringify(IAMC21_VEILLE_PACK);
    expect(veille).toMatch(/2024\/1689/);
    expect(veille).toMatch(/2016\/679/);
    expect(veille).toMatch(/9 juin 2023/);
    expect(veille).toMatch(/RS7439/);
    expect(IAMC21_CONTENT_PACK.besoins.besoinsList).toHaveLength(10);
    expect(IAMC21_VIDEOS.every(v => /youtube\.com\/results\?search_query=/.test(v.url))).toBe(true);
  });

  it("questions ouvertes : 12 au début et 12 à la fin ; groupe de 12 : aucune réponse identique, aucun corrigé recopié", () => {
    expect(IAMC21_QUESTIONS_OUVERTES.debut).toHaveLength(12);
    expect(IAMC21_QUESTIONS_OUVERTES.fin).toHaveLength(12);
    const corriges = [...IAMC21_QUESTIONS_OUVERTES.debut, ...IAMC21_QUESTIONS_OUVERTES.fin].map(q => q.reponseAttendue);
    expect([...IAMC21_QUESTIONS_OUVERTES.debut, ...IAMC21_QUESTIONS_OUVERTES.fin].every(q => !/\{|\}/.test(q.question + q.reponseAttendue))).toBe(true);
    for (const debut of [true, false]) {
      const copies = noms.map((s, i) => getIAMC21AutoAnswers(s.nom, s.prenom, s.civilite, debut, 12, i));
      for (let q = 0; q < 12; q++) expect(new Set(copies.map(c => c.reponses[q])).size, `${debut ? "début" : "fin"} Q${q + 1}`).toBe(12);
      expect(copies.every(c => c.reponses.every(r => !/\{|\}/.test(r) && !corriges.includes(r)))).toBe(true);
      if (debut) expect(copies.every(c => c.scores.every(sc => sc < 1))).toBe(true);
      else expect(copies.every(c => c.scores.every(sc => sc >= 0.5))).toBe(true);
    }
    expect(getIAMC21AutoAnswers("Martin", "sophie", "Mme", true)).toEqual(getIAMC21AutoAnswers("MARTIN", "Sophie", "Mme", true));
    expect(iamc21Seed("MARTIN", "Sophie")).toBe(iamc21Seed("martin", "SOPHIE"));
  });

  it("mises en situation : 8 copies différentes par exercice, tirées de la bonne banque ; aucune copie pour un QCM", () => {
    IAMC21_EXERCICES.forEach((ex, ei) => {
      const prods = noms.slice(0, 8).map((s, i) => pickIAMC21ExerciceAnswer(FORMATION_IAMC21.intitule, "RS7439", ei, i, s, ex.titre));
      expect(new Set(prods).size, ex.titre).toBe(8);
      prods.forEach((p, i) => {
        expect(p, `${ex.titre} copie ${i}`).toMatch(MOTS_EXERCICES[ei]);
        expect(p!).not.toMatch(/\{|\}/);
        expect(p!).not.toMatch(PRIX);
        expect(ex.reponseAttendue).not.toContain(p!);
      });
      const pos = IAMC21_EXERCICES_COMPLETS.indexOf(ex);
      expect(pickIAMC21ExerciceAnswer(FORMATION_IAMC21.intitule, "RS7439", pos, 0, noms[0], ex.titre)).toBe(prods[0]);
    });
    expect(pickIAMC21ExerciceAnswer(FORMATION_IAMC21.intitule, "RS7439", 2, 0, noms[0], IAMC21_QCM_COMPETENCES[0].titre)).toBeNull();
    expect(pickIAMC21ExerciceAnswer(FORMATION_MCR21.intitule, "", 0, 0, noms[0], "Exercice 1")).toBeNull();
    const avecEnt = pickIAMC21ExerciceAnswer(FORMATION_IAMC21.intitule, "RS7439", 0, 0, { ...noms[0], entreprise: "ATELIER TEST" }, IAMC21_EXERCICES[0].titre);
    expect(avecEnt).toMatch(/ATELIER TEST/);
  });

  it("évaluation des besoins : réponses propres à chaque stagiaire, 3 journées à distance, aucun prix", () => {
    const besoins = noms.map((s, i) => getIAMC21EvalBesoins(s, false, i));
    expect(new Set(besoins.map(b => b.objectif)).size).toBe(12);
    expect(new Set(besoins.map(b => b.attentes)).size).toBe(12);
    expect(new Set(besoins.map(b => b.diplome)).size).toBe(12);
    expect(besoins.every(b => !/\{|\}|undefined/.test(Object.values(b).join(" ")))).toBe(true);
    expect(besoins.every(b => /3 journées/.test(b.disponibilites))).toBe(true);
    expect(besoins.every(b => !PRIX.test(Object.values(b).join(" ")))).toBe(true);
    expect(besoins.every(b => !PRESENTIEL.test(Object.values(b).join(" ")))).toBe(true);
    const principaux = noms.map((s, i) => getIAMC21Besoin(s.nom, s.prenom, s.civilite, i));
    expect(new Set(principaux).size).toBe(12);
  });

  it("notes : positionnement 10 à 13/20 (seuil d'entrée 10/20) et propre à chaque stagiaire, QCM 6 à 10, mises en situation ≤ 5", () => {
    for (let i = 0; i < 60; i++) {
      const note = iamc21NoteDebutSur20(i);
      expect(note).toBeGreaterThanOrEqual(10);
      expect(note).toBeLessThanOrEqual(13);
      const rep = iamc21ReponsesQcmDebut(IAMC21_QCM_DEBUT, i, "NOM" + i, "Prenom");
      const bonnes = rep.filter((r, qi) => r === IAMC21_QCM_DEBUT[qi].correctIndex).length;
      expect(bonnes).toBe(iamc21BonnesQcmDebut(10, i));
      expect(bonnes).toBeLessThanOrEqual(6);
    }
    for (let ex = 0; ex < IAMC21_EXERCICES_COMPLETS.length; ex++) {
      const q = Array.from({ length: 12 }, (_, i) => iamc21NoteExercice(i, ex, true));
      expect(new Set(q.slice(0, 5)).size).toBe(5);
      expect(Math.min(...q)).toBeGreaterThanOrEqual(6);
      expect(Math.max(...q)).toBeLessThanOrEqual(10);
      expect(Math.max(...Array.from({ length: 12 }, (_, i) => iamc21NoteExercice(i, ex, false)))).toBeLessThanOrEqual(5);
    }
  });
});

describe("Développer son activité professionnelle avec l'IA dans son marketing de contenus (RS7439) — câblage", () => {
  it("support de cours : 6 chapitres (un par module), quiz et cas pratique corrigés en fin de chapitre, 420 000 à 460 000 caractères", async () => {
    const { getCourseChapters, getYoutubeVideos } = await import("@/lib/courseContent");
    const { getIAMC21Chapters } = await import("@/lib/courseContentIAMC21");
    const chapitres = getIAMC21Chapters();
    expect(chapitres).toHaveLength(6);
    chapitres.forEach((c, i) => {
      expect(c.title).toMatch(new RegExp(`^Chapitre ${i + 1} – .+\\(Module ${i + 1} – C${i + 1}\\)$`));
      expect(c.sections.length, c.title).toBeGreaterThanOrEqual(6);
      expect(c.sections.every(s => s.title && s.content && !s.content.includes("${") && !/undefined/.test(s.content)), c.title).toBe(true);
      const fin = c.sections.slice(-3).map(s => s.title).join(" | ");
      expect(fin, c.title).toMatch(/quiz/i);
      expect(fin, c.title).toMatch(/cas pratique/i);
    });
    const html = chapitres.reduce((t, c) => t + c.sections.reduce((u, s) => u + s.content.length, 0), 0);
    expect(html).toBeGreaterThanOrEqual(420_000);
    expect(html).toBeLessThanOrEqual(460_000);
    const texte = JSON.stringify(chapitres);
    expect(texte).toMatch(/Vélos Brindille/);
    expect(texte).toMatch(/fictif/);
    // Le support cite des montants d'amendes (RGPD, AI Act) : seul le tarif de la formation est absent.
    expect(texte).not.toMatch(/tarif de la formation\s*:?\s*\d/i);
    expect(getCourseChapters(FORMATION_IAMC21.intitule)).toEqual(chapitres);
    expect(getCourseChapters(FORMATION_IAMC21.intitule, "distanciel")).toEqual(chapitres);
    expect(getCourseChapters(FORMATION_MCR21.intitule)).not.toEqual(chapitres);
    expect(getYoutubeVideos(FORMATION_IAMC21.intitule)).toBe(IAMC21_VIDEOS);
  }, 60_000);

  it("évaluation : contenu du preset (exercices alternés, C1 à C6) ; les autres formations gardent le leur", { timeout: 60_000 }, async () => {
    const { getEvalContent, hasEvalContentDedie } = await import("@/lib/evalContent");
    const ev = getEvalContent(FORMATION_IAMC21.intitule);
    expect(ev.exercices.map(e => e.titre)).toEqual(IAMC21_EXERCICES_COMPLETS.map(e => e.titre));
    expect(ev.qcmPositionnement).toEqual(IAMC21_QCM_DEBUT);
    expect(ev.qcmFinal).toEqual(IAMC21_QCM_FIN);
    expect(ev.competences).toHaveLength(6);
    expect(hasEvalContentDedie(FORMATION_IAMC21.intitule)).toBe(true);
    for (const f of SAMPLE_FORMATIONS.filter(x => !isIAMC21Formation(x.intitule, x.codeRNCP))) {
      expect(getEvalContent(f.intitule).qcmPositionnement, f.intitule).not.toEqual(IAMC21_QCM_DEBUT);
    }
    expect(getEvalContent(FORMATION_MCR21.intitule).qcmPositionnement).not.toEqual(IAMC21_QCM_DEBUT);
  });

  const org: OrganismeInfo = {
    nom: "ORGANISME TEST NUMÉRIQUE", siret: "912 345 678 00019", adresse: "1 rue de l'Essai", codePostal: "92220", ville: "Bagneux",
    telephone: "01 00 00 00 00", email: "contact@organisme-test.fr", siteWeb: "", nda: "11 92 99999 92",
    dirigeant: "Paul TESTARD", responsablePedagogique: "Paul TESTARD", referentHandicap: "Paul TESTARD",
    referentQualite: "Paul TESTARD", poleAdministratif: "Paul TESTARD", relationEntreprises: "Paul TESTARD",
    referentMobilite: "Paul TESTARD", domainesFormation: "Marketing digital", typesActions: ["actions-formation"],
    certifications: "", outilsUtilises: "", version: "1", dateMaj: "2026-12-01",
  };
  // Session passée : les exercices ne sont remplis qu'une fois la journée réalisée.
  const formationDossier = { ...FORMATION_IAMC21, formateur: "Formateur TEST", dateDebut: "2026-06-01", dateFin: "2026-06-03" };
  const stagiaires: StagiaireInfo[] = [
    { civilite: "Mme", nom: "ALPHA", prenom: "Claire", email: "claire.alpha@exemple.fr", telephone: "06 10 20 30 40", entreprise: "", poste: "Gérante", dateNaissance: "1985-04-12", financeur: "CPF" } as StagiaireInfo,
    { civilite: "Mme", nom: "BRAVO", prenom: "Nadia", email: "nadia.bravo@exemple.fr", telephone: "06 11 21 31 41", entreprise: "", poste: "Consultante", dateNaissance: "1990-09-03", financeur: "CPF" } as StagiaireInfo,
    { civilite: "M.", nom: "CHARLIE", prenom: "Yanis", email: "yanis.charlie@exemple.fr", telephone: "06 12 22 32 42", entreprise: "", poste: "Artisan", dateNaissance: "1995-01-27", financeur: "CPF" } as StagiaireInfo,
  ];

  it("documents d'exercices (un par journée) : jours 1 et 2 mises en situation, jour 3 QCM, copies propres à chaque stagiaire", async () => {
    const { generateDocumentById } = await import("@/lib/documentGenerator");
    seedIAMC21AICaches(formationDossier);
    for (const exerciceIdx of [0, 1, 2]) {
      const ex = IAMC21_EXERCICES_COMPLETS[exerciceIdx];
      expect(estQcm(ex.titre)).toBe(exerciceIdx === 2);
      const textes = stagiaires.map((s, si) => {
        const txt = generateDocumentById(`ex_${si}`, "exercices_stagiaire", { fi: 0, stagiaireIdx: si, exerciceIdx }, org, formationDossier, stagiaires).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
        expect(txt).not.toMatch(/undefined/);
        expect(txt, `exercice ${exerciceIdx}`).toContain(ex.titre);
        if (!estQcm(ex.titre)) {
          const prod = pickIAMC21ExerciceAnswer(formationDossier.intitule, formationDossier.codeRNCP, exerciceIdx, si, s, ex.titre)!;
          expect(txt, `exercice ${exerciceIdx} stagiaire ${si}`).toContain(prod.slice(0, 60));
        }
        return txt;
      });
      expect(new Set(textes).size, `exercice ${exerciceIdx}`).toBe(stagiaires.length);
    }
  }, 120_000);

  it("dossier AF complet généré : aucun « undefined » dans les pièces", async () => {
    const { getFullCatalog, generateDocumentById } = await import("@/lib/documentGenerator");
    const f = { ...formationDossier };
    seedIAMC21AICaches(f);
    const undef: string[] = [];
    const catalogue = getFullCatalog(org, f, stagiaires);
    expect(catalogue.length).toBeGreaterThan(50);
    let generes = 0;
    for (const d of catalogue) {
      let html = "";
      try { html = generateDocumentById(d.id, d.template, d.params, org, f, stagiaires) || ""; } catch { continue; }
      if (html) generes++;
      const texte = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
      const u = texte.match(/.{0,60}\bundefined\b.{0,60}/);
      if (u) undef.push(`${d.id} — ${d.nom} : …${u[0]}…`);
    }
    expect(generes).toBeGreaterThan(50);
    expect(undef).toEqual([]);
  }, 600_000);
});
