import { describe, it, expect } from "vitest";
import {
  FORMATION_CIL21, CIL21_EXERCICES, CIL21_QCM_COMPETENCES, CIL21_EXERCICES_COMPLETS, CIL21_QCM_DEBUT, CIL21_QCM_FIN,
  CIL21_QCM_DEBUT_EXPLICATIONS, CIL21_VIDEOS, CIL21_CONTENT_PACK, CIL21_EVAL_PACK, CIL21_VEILLE_PACK, seedCIL21AICaches,
} from "@/lib/cils21hPreset";
import {
  isCIL21Formation, getCIL21AutoAnswers, getCIL21EvalBesoins, getCIL21Besoin, pickCIL21ExerciceAnswer,
  cil21NoteDebutSur20, cil21BonnesQcmDebut, cil21ReponsesQcmDebut, cil21NoteExercice, cil21Seed, CIL21_QUESTIONS_OUVERTES,
} from "@/lib/cils21hHumanized";
import { FORMATION_CIL30 } from "@/lib/cils30hPreset";
import { FORMATION_CIL45 } from "@/lib/cils45hPreset";
import { isCIL30Formation } from "@/lib/cils30hHumanized";
import { isCIL45Formation } from "@/lib/cils45hHumanized";
import { isOngulaireFormation } from "@/lib/ongulaireHumanized";
import { SAMPLE_FORMATIONS } from "@/lib/sampleData";
import type { OrganismeInfo, StagiaireInfo } from "@/types/qualiopi";

/** Formation en présentiel : jamais de classe virtuelle ni d'outil de visioconférence. */
const DISTANCIEL = /classe virtuelle|Google Meet|\bZoom\b|visioconf|connexion internet/i;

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
  /Léa|Nora|contre-indication|entretien/, /pinces|désinf|poste|hygromètre|hygiène|surfaces/, /mapping|Nora|longueur/, /Camille|pad|protocole/,
  /pad|lotion|Camille|teinture|œil/, /Mme Duval|écrit|face|doux|traitements|gros caractères|message|rendez-vous|pause/, /isol|colle|pose|cil|patchs|hygromètre|Nora|mapping/,
  /Sophie|cils|extension|contrôle|densité|adhérence/, /Sophie|lot|incident|fiche|registre|données/, /conseil|retouche|fiche|rendez-vous|contact|Camille|pratiques/,
];

const estQcm = (titre: string) => /^QCM\b/.test(titre);

describe("RS7650 – Mettre en valeur le regard (21 h, FORMA-SOUM) — preset", () => {
  it("données de la formation : RS7650, 21 h en 3 jours de 7 h, présentiel Paris 15e, 1 300 €, 5 modules", () => {
    const f = FORMATION_CIL21;
    expect(f.intitule).toBe("Mettre en valeur le regard par la pose d'extensions et le rehaussement de cils (RS7650)");
    expect(f.codeRNCP).toBe("RS7650");
    expect(f.duree).toMatch(/^21 heures/);
    expect(f.modalites).toBe("presentiel");
    expect(f.tarif).toMatch(/1 300 €/);
    expect(f.lieu).toMatch(/Croix Nivert, 75015 Paris/);
    expect(f.objectifs).toMatch(/EYES PERFECT PARIS/);
    for (const c of ["C1", "C2", "C3", "C4", "C5", "C6"]) expect(f.objectifs).toContain(`- ${c} —`);
    expect(f.prerequis).toMatch(/CAP.*BP.*BM.*BTS/);
    expect(f.prerequis).toMatch(/une année d'expérience/);
    expect(f.methodesEvaluation).toMatch(/2 h 30/);
    expect(f.methodesEvaluation).toMatch(/1 h 30/);
    expect(f.methodesEvaluation).toMatch(/au moins trois personnes/);
    expect(f.programme.match(/^JOUR \d \(7 h\)$/gm)).toHaveLength(3);
    const modules = [...f.programme.matchAll(/^Module (\d) — (.+?) \((C[\d, C]+), ([^)]+)\) :/gm)];
    expect(modules.map(m => m[1])).toEqual(["1", "2", "3", "4", "5"]);
    expect(modules.map(m => m[2])).toEqual([
      "Accueil, sécurité de la prestation et hygiène du poste",
      "Morphologie du regard et protocole personnalisé : le mapping",
      "Rehaussement et teinture de cils",
      "Pose d'extensions de cils : technique cil à cil",
      "Suivi, traçabilité et évaluation finale",
    ]);
    const h = (t: string) => { const m = t.match(/(\d+) h(?: (\d+))?/)!; return parseInt(m[1]) + (m[2] ? parseInt(m[2]) / 60 : 0); };
    expect(modules.reduce((t, m) => t + h(m[4]), 0)).toBe(21);
    const tout = JSON.stringify([f, CIL21_CONTENT_PACK, CIL21_EVAL_PACK]);
    expect(tout).not.toMatch(/Google Meet|\bZoom\b|visioconf/i);
    expect(tout).not.toMatch(/undefined/);
  });

  it("sélection : code RS7650 ou intitulé exact ; cils 30 h / 45 h, RS7814 et autres formations beauté jamais captés", () => {
    expect(isCIL21Formation(FORMATION_CIL21.intitule, "RS7650")).toBe(true);
    expect(isCIL21Formation(FORMATION_CIL21.intitule)).toBe(true);
    expect(isCIL21Formation("Extensions de cils", "RS7650")).toBe(true);
    expect(isCIL21Formation("mettre en valeur le regard par la pose d'extensions et le rehaussement de cils")).toBe(true);
    expect(isCIL21Formation(FORMATION_CIL21.intitule, "RS7814")).toBe(false);
    for (const t of [FORMATION_CIL30.intitule, FORMATION_CIL45.intitule, "Techniques de prothésie ongulaire", "CAP Esthétique", "Extension ou rehaussement de cils", "Préparation RS7814"]) {
      expect(isCIL21Formation(t), t).toBe(false);
    }
    for (const det of [isCIL30Formation, isCIL45Formation, isOngulaireFormation]) {
      expect(det(FORMATION_CIL21.intitule, "RS7650")).toBe(false);
      expect(det(FORMATION_CIL21.intitule, "")).toBe(false);
    }
    expect(SAMPLE_FORMATIONS.filter(f => isCIL21Formation(f.intitule, f.codeRNCP)).map(f => f.intitule)).toEqual([FORMATION_CIL21.intitule]);
  });

  it("10 mises en situation corrigées (grille + 20 points) et 6 QCM de 10 questions par compétence au format lettré", () => {
    expect(CIL21_EXERCICES).toHaveLength(10);
    CIL21_EXERCICES.forEach((e, i) => {
      expect(e.titre).toMatch(new RegExp(`^Exercice ${i + 1} — C[1-6]`));
      expect(e.points).toBe(20);
      expect(e.reponseAttendue).toMatch(/Grille d'évaluation \(sur 20\)/);
      const pts = [...e.reponseAttendue.matchAll(/— (\d+) pts/g)].reduce((t, m) => t + parseInt(m[1]), 0);
      expect(pts, e.titre).toBe(20);
    });
    expect(CIL21_QCM_COMPETENCES).toHaveLength(6);
    CIL21_QCM_COMPETENCES.forEach((q, i) => {
      expect(q.titre).toMatch(new RegExp(`^QCM C${i + 1} — `));
      const { questions, correct } = parseQCM(q.consigne, q.reponseAttendue);
      expect(questions, q.titre).toHaveLength(10);
      questions.forEach(x => {
        expect(x.opts.length, `${q.titre} Q${x.num}`).toBeGreaterThanOrEqual(2);
        expect(correct[x.num], `${q.titre} Q${x.num}`).toBeTruthy();
        expect("ABCD".indexOf(correct[x.num])).toBeLessThan(x.opts.length);
      });
      // Bonnes réponses réparties sur plusieurs lettres
      expect(new Set(Object.values(correct)).size).toBeGreaterThanOrEqual(3);
    });
  });

  it("évaluations alternées : mises en situation et QCM mêlés, jamais deux QCM à la suite, ouverture mise en situation / QCM / mise en situation", () => {
    const titres = CIL21_EXERCICES_COMPLETS.map(e => e.titre);
    expect(titres).toHaveLength(16);
    expect(new Set(titres).size).toBe(16);
    const types = titres.map(t => (estQcm(t) ? "Q" : "E"));
    expect(types.slice(0, 3)).toEqual(["E", "Q", "E"]);
    for (let i = 1; i < types.length; i++) expect(types[i] === "Q" && types[i - 1] === "Q", `positions ${i - 1}-${i}`).toBe(false);
    expect(types.join("")).not.toMatch(/EEE/);
    // Toute fenêtre de 3 évaluations consécutives (3 jours) contient au moins un QCM et une mise en situation
    for (let i = 0; i + 3 <= types.length; i++) {
      const w = types.slice(i, i + 3);
      expect(w.includes("E") && w.includes("Q"), `fenêtre ${i}`).toBe(true);
    }
    // Les mises en situation gardent leur ordre 1 à 10
    expect(titres.filter(t => !estQcm(t))).toEqual(CIL21_EXERCICES.map(e => e.titre));
  });

  it("positionnement, cas intermédiaire, évaluation finale avec grille, veilles et ressources", () => {
    expect(CIL21_QCM_DEBUT).toHaveLength(10);
    expect(CIL21_QCM_FIN).toHaveLength(10);
    expect(CIL21_QCM_DEBUT_EXPLICATIONS).toHaveLength(10);
    for (const q of [...CIL21_QCM_DEBUT, ...CIL21_QCM_FIN]) {
      expect(q.options).toHaveLength(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
    }
    expect(new Set(CIL21_QCM_DEBUT.map(q => q.correctIndex)).size).toBe(4);
    expect(CIL21_EVAL_PACK.exerciceIntermediaire.questions).toHaveLength(4);
    expect(CIL21_EVAL_PACK.exerciceIntermediaire.titre).toMatch(/module 3/);
    const fin = CIL21_EVAL_PACK.evaluationFinale as typeof CIL21_EVAL_PACK.evaluationFinale & { grille: { critere: string; points: number }[] };
    expect(fin.exercices).toHaveLength(5);
    expect(fin.grille.map(g => g.critere.slice(0, 2))).toEqual(["C1", "C2", "C3", "C4", "C5", "C6"]);
    expect(fin.grille.reduce((t, g) => t + g.points, 0)).toBe(100);
    expect(CIL21_VEILLE_PACK.reglementaire.length).toBeGreaterThanOrEqual(3);
    expect(CIL21_VEILLE_PACK.metier.length).toBeGreaterThanOrEqual(2);
    expect(CIL21_VEILLE_PACK.technologique.length).toBeGreaterThanOrEqual(2);
    expect(JSON.stringify(CIL21_VEILLE_PACK)).toMatch(/francecompetences\.fr\/recherche\/rs\/7650/);
    expect(CIL21_CONTENT_PACK.besoins.besoinsList).toHaveLength(10);
    expect(CIL21_VIDEOS.every(v => /youtube\.com\/results\?search_query=/.test(v.url))).toBe(true);
  });

  it("questions ouvertes : 10 au début et 10 à la fin ; groupe de 12 : aucune réponse identique, aucun corrigé recopié", () => {
    expect(CIL21_QUESTIONS_OUVERTES.debut).toHaveLength(10);
    expect(CIL21_QUESTIONS_OUVERTES.fin).toHaveLength(10);
    const corriges = [...CIL21_QUESTIONS_OUVERTES.debut, ...CIL21_QUESTIONS_OUVERTES.fin].map(q => q.reponseAttendue);
    for (const debut of [true, false]) {
      const copies = noms.map((s, i) => getCIL21AutoAnswers(s.nom, s.prenom, s.civilite, debut, 10, i));
      for (let q = 0; q < 10; q++) expect(new Set(copies.map(c => c.reponses[q])).size, `${debut ? "début" : "fin"} Q${q + 1}`).toBe(12);
      expect(copies.every(c => c.reponses.every(r => !/\{|\}/.test(r) && !corriges.includes(r)))).toBe(true);
      if (debut) expect(copies.every(c => c.scores.every(sc => sc < 1))).toBe(true);
      else expect(copies.every(c => c.scores.every(sc => sc >= 0.5))).toBe(true);
    }
    expect(getCIL21AutoAnswers("Martin", "sophie", "Mme", true)).toEqual(getCIL21AutoAnswers("MARTIN", "Sophie", "Mme", true));
    expect(cil21Seed("MARTIN", "Sophie")).toBe(cil21Seed("martin", "SOPHIE"));
  });

  it("mises en situation : 8 copies différentes par exercice, tirées de la bonne banque ; aucune copie pour un QCM", () => {
    CIL21_EXERCICES.forEach((ex, ei) => {
      const prods = noms.slice(0, 8).map((s, i) => pickCIL21ExerciceAnswer(FORMATION_CIL21.intitule, "RS7650", ei, i, s, ex.titre));
      expect(new Set(prods).size, ex.titre).toBe(8);
      prods.forEach((p, i) => {
        expect(p, `${ex.titre} copie ${i}`).toMatch(MOTS_EXERCICES[ei]);
        expect(p!).not.toMatch(/\{|\}/);
        expect(ex.reponseAttendue).not.toContain(p!);
      });
      // La banque suit le numéro de l'exercice, quelle que soit sa position dans la liste alternée
      const pos = CIL21_EXERCICES_COMPLETS.indexOf(ex);
      expect(pickCIL21ExerciceAnswer(FORMATION_CIL21.intitule, "RS7650", pos, 0, noms[0], ex.titre)).toBe(prods[0]);
    });
    expect(pickCIL21ExerciceAnswer(FORMATION_CIL21.intitule, "RS7650", 1, 0, noms[0], CIL21_QCM_COMPETENCES[0].titre)).toBeNull();
    expect(pickCIL21ExerciceAnswer(FORMATION_CIL30.intitule, "", 0, 0, noms[0], "Exercice 1")).toBeNull();
    expect(pickCIL21ExerciceAnswer(FORMATION_CIL21.intitule, "RS7814", 0, 0, noms[0], "Exercice 1")).toBeNull();
    const avecEnt = pickCIL21ExerciceAnswer(FORMATION_CIL21.intitule, "RS7650", 0, 0, { ...noms[0], entreprise: "INSTITUT TEST" }, CIL21_EXERCICES[0].titre);
    expect(avecEnt).toMatch(/INSTITUT TEST/);
  });

  it("évaluation des besoins : réponses propres à chaque stagiaire, 3 journées en présentiel, prérequis RS7650 respectés", () => {
    const besoins = noms.map((s, i) => getCIL21EvalBesoins(s, false, i));
    expect(new Set(besoins.map(b => b.objectif)).size).toBe(12);
    expect(new Set(besoins.map(b => b.attentes)).size).toBe(12);
    expect(new Set(besoins.map(b => b.diplome)).size).toBe(12);
    expect(besoins.every(b => !/\{|\}|undefined/.test(Object.values(b).join(" ")))).toBe(true);
    expect(besoins.every(b => /3 journées/.test(b.disponibilites))).toBe(true);
    expect(besoins.every(b => /1 300 €|CPF/.test(b.budget))).toBe(true);
    expect(besoins.every(b => /esthéti|coiff|bien-être|regard|maquill/i.test(b.diplome))).toBe(true);
    const principaux = noms.map((s, i) => getCIL21Besoin(s.nom, s.prenom, s.civilite, i));
    expect(new Set(principaux).size).toBe(12);
  });

  it("notes : positionnement ≤ 12/20 et propre à chaque stagiaire, QCM 6 à 10, mises en situation ≤ 5", () => {
    expect(new Set(Array.from({ length: 8 }, (_, i) => cil21NoteDebutSur20(i))).size).toBe(8);
    for (let i = 0; i < 60; i++) {
      const rep = cil21ReponsesQcmDebut(CIL21_QCM_DEBUT, i, "NOM" + i, "Prenom");
      const bonnes = rep.filter((r, qi) => r === CIL21_QCM_DEBUT[qi].correctIndex).length;
      expect(bonnes).toBe(cil21BonnesQcmDebut(10, i));
      expect(bonnes).toBeLessThanOrEqual(6);
    }
    for (let ex = 0; ex < CIL21_EXERCICES_COMPLETS.length; ex++) {
      const q = Array.from({ length: 12 }, (_, i) => cil21NoteExercice(i, ex, true));
      expect(new Set(q.slice(0, 5)).size).toBe(5);
      expect(Math.min(...q)).toBeGreaterThanOrEqual(6);
      expect(Math.max(...q)).toBeLessThanOrEqual(10);
      expect(Math.max(...Array.from({ length: 12 }, (_, i) => cil21NoteExercice(i, ex, false)))).toBeLessThanOrEqual(5);
    }
  });
});

describe("RS7650 – Mettre en valeur le regard (21 h) — câblage", () => {
  it("support de cours : 5 chapitres (un par module), quiz et cas pratique corrigés en fin de chapitre, environ 60 pages", async () => {
    const { getCourseChapters, getYoutubeVideos } = await import("@/lib/courseContent");
    const { getCils21hChapters } = await import("@/lib/courseContentCils21h");
    const { getCils30hChapters } = await import("@/lib/courseContentCils30h");
    const chapitres = getCils21hChapters();
    expect(chapitres).toHaveLength(5);
    chapitres.forEach((c, i) => {
      expect(c.title).toMatch(new RegExp(`^Chapitre ${i + 1} – .+\\(Module ${i + 1} – C[\\d, C]+\\)$`));
      expect(c.sections.length, c.title).toBeGreaterThanOrEqual(10);
      expect(c.sections.every(s => s.title && s.content && !s.content.includes("${") && !/undefined/.test(s.content)), c.title).toBe(true);
      const n = c.sections.length;
      expect(c.sections[n - 2].title, c.title).toMatch(new RegExp(`^${i + 1}\\.${n - 1}\\b.*quiz`, "i"));
      expect(c.sections[n - 1].title, c.title).toMatch(new RegExp(`^${i + 1}\\.${n}\\b.*cas pratique`, "i"));
      expect(c.sections[n - 2].content).toMatch(/Correction/);
      expect(c.sections[n - 1].content).toMatch(/corrigé/i);
    });
    const html = chapitres.reduce((t, c) => t + c.sections.reduce((u, s) => u + s.content.length, 0), 0);
    expect(html).toBeGreaterThanOrEqual(420_000);
    expect(html).toBeLessThanOrEqual(460_000);
    const texte = JSON.stringify(chapitres);
    expect(texte).toMatch(/fictif/);
    expect(texte).not.toMatch(/Google Meet|\bZoom\b|connexion internet/i);
    expect(getCourseChapters(FORMATION_CIL21.intitule)).toEqual(chapitres);
    expect(getCourseChapters(FORMATION_CIL21.intitule, "presentiel")).toEqual(chapitres);
    expect(getCourseChapters(FORMATION_CIL30.intitule)).toEqual(getCils30hChapters());
    expect(getCourseChapters("Techniques de prothésie ongulaire")).not.toEqual(chapitres);
    expect(getYoutubeVideos(FORMATION_CIL21.intitule)).toBe(CIL21_VIDEOS);
  }, 60_000);

  it("évaluation : contenu du preset (exercices alternés, C1 à C6) ; les autres formations gardent le leur", { timeout: 60_000 }, async () => {
    const { getEvalContent, hasEvalContentDedie } = await import("@/lib/evalContent");
    const ev = getEvalContent(FORMATION_CIL21.intitule);
    expect(ev.exercices.map(e => e.titre)).toEqual(CIL21_EXERCICES_COMPLETS.map(e => e.titre));
    expect(ev.qcmPositionnement).toEqual(CIL21_QCM_DEBUT);
    expect(ev.qcmFinal).toEqual(CIL21_QCM_FIN);
    expect(ev.competences).toHaveLength(6);
    expect(hasEvalContentDedie(FORMATION_CIL21.intitule)).toBe(true);
    for (const f of SAMPLE_FORMATIONS.filter(x => !isCIL21Formation(x.intitule, x.codeRNCP))) {
      expect(getEvalContent(f.intitule).qcmPositionnement, f.intitule).not.toEqual(CIL21_QCM_DEBUT);
    }
  });

  const org: OrganismeInfo = {
    nom: "ORGANISME TEST REGARD", siret: "912 345 678 00019", adresse: "1 rue de l'Essai", codePostal: "75015", ville: "Paris",
    telephone: "01 00 00 00 00", email: "contact@organisme-test.fr", siteWeb: "", nda: "11 75 99999 75",
    dirigeant: "Paule TESTARD", responsablePedagogique: "Paule TESTARD", referentHandicap: "Paule TESTARD",
    referentQualite: "Paule TESTARD", poleAdministratif: "Paule TESTARD", relationEntreprises: "Paule TESTARD",
    referentMobilite: "Paule TESTARD", domainesFormation: "Esthétique", typesActions: ["actions-formation"],
    certifications: "", outilsUtilises: "", version: "1", dateMaj: "2026-12-01",
  };
  // Session passée : les exercices ne sont remplis qu'une fois la journée réalisée.
  const formationDossier = { ...FORMATION_CIL21, formateur: "Formatrice TEST", dateDebut: "2026-06-01", dateFin: "2026-06-03" };
  const stagiaires: StagiaireInfo[] = [
    { civilite: "Mme", nom: "ALPHA", prenom: "Claire", email: "claire.alpha@exemple.fr", telephone: "06 10 20 30 40", entreprise: "", poste: "Esthéticienne", dateNaissance: "1985-04-12", financeur: "CPF" } as StagiaireInfo,
    { civilite: "Mme", nom: "BRAVO", prenom: "Nadia", email: "nadia.bravo@exemple.fr", telephone: "06 11 21 31 41", entreprise: "", poste: "Coiffeuse", dateNaissance: "1990-09-03", financeur: "CPF" } as StagiaireInfo,
    { civilite: "M.", nom: "CHARLIE", prenom: "Yanis", email: "yanis.charlie@exemple.fr", telephone: "06 12 22 32 42", entreprise: "", poste: "Maquilleur", dateNaissance: "1995-01-27", financeur: "CPF" } as StagiaireInfo,
  ];

  it("documents d'exercices (un par journée) : jour 1 mise en situation, jour 2 QCM, jour 3 mise en situation, copies propres à chaque stagiaire", async () => {
    const { generateDocumentById } = await import("@/lib/documentGenerator");
    seedCIL21AICaches(formationDossier);
    for (const exerciceIdx of [0, 1, 2]) {
      const ex = CIL21_EXERCICES_COMPLETS[exerciceIdx];
      const textes = stagiaires.map((s, si) => {
        const txt = generateDocumentById(`ex_${si}`, "exercices_stagiaire", { fi: 0, stagiaireIdx: si, exerciceIdx }, org, formationDossier, stagiaires).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
        expect(txt).not.toMatch(/undefined/);
        expect(txt).not.toMatch(DISTANCIEL);
        expect(txt, `exercice ${exerciceIdx}`).toContain(ex.titre);
        if (!estQcm(ex.titre)) {
          const prod = pickCIL21ExerciceAnswer(formationDossier.intitule, formationDossier.codeRNCP, exerciceIdx, si, s, ex.titre)!;
          expect(txt, `exercice ${exerciceIdx} stagiaire ${si}`).toContain(prod.slice(0, 60));
        }
        return txt;
      });
      expect(new Set(textes).size, `exercice ${exerciceIdx}`).toBe(stagiaires.length);
    }
  }, 120_000);

  it("dossier AF complet généré : aucun « undefined », aucun outil de classe virtuelle dans les pièces de la formation", async () => {
    const { getFullCatalog, generateDocumentById } = await import("@/lib/documentGenerator");
    const f = { ...formationDossier };
    seedCIL21AICaches(f);
    const undef: string[] = [];
    const distanciel: string[] = [];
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
      if (/programme|test_(debut|fin)|exercices|ressources_pedagogiques|besoins|convocation/.test(d.id)) {
        const v = texte.match(new RegExp(`.{0,60}(${DISTANCIEL.source}).{0,60}`, "i"));
        if (v) distanciel.push(`${d.id} — ${d.nom} : …${v[0]}…`);
      }
    }
    expect(generes).toBeGreaterThan(50);
    expect(undef).toEqual([]);
    expect(distanciel).toEqual([]);
  }, 600_000);
});
