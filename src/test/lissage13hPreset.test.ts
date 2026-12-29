import { describe, it, expect } from "vitest";
import {
  FORMATION_LIS13, LIS13_EXERCICES, LIS13_QCM_COMPETENCES, LIS13_EXERCICES_COMPLETS, LIS13_QCM_DEBUT, LIS13_QCM_FIN,
  LIS13_QCM_DEBUT_EXPLICATIONS, LIS13_VIDEOS, LIS13_CONTENT_PACK, LIS13_EVAL_PACK, LIS13_VEILLE_PACK, seedLIS13AICaches,
} from "@/lib/lissage13hPreset";
import {
  isLIS13Formation, getLIS13AutoAnswers, getLIS13EvalBesoins, getLIS13Besoin, pickLIS13ExerciceAnswer,
  lis13NoteDebutSur20, lis13BonnesQcmDebut, lis13ReponsesQcmDebut, lis13NoteExercice, lis13Seed, LIS13_QUESTIONS_OUVERTES,
} from "@/lib/lissage13hHumanized";
import { FORMATION_CIL21 } from "@/lib/cils21hPreset";
import { FORMATION_CIL30 } from "@/lib/cils30hPreset";
import { isCIL21Formation } from "@/lib/cils21hHumanized";
import { isCIL30Formation } from "@/lib/cils30hHumanized";
import { isCIL45Formation } from "@/lib/cils45hHumanized";
import { isOngulaireFormation } from "@/lib/ongulaireHumanized";
import { SAMPLE_FORMATIONS } from "@/lib/sampleData";
import type { OrganismeInfo, StagiaireInfo } from "@/types/qualiopi";

/** Formation en présentiel : jamais de classe virtuelle ni d'outil de visioconférence. */
const DISTANCIEL = /classe virtuelle|Google Meet|\bZoom\b|visioconf|connexion internet/i;
/** Formation non certifiante : aucune mention d'un répertoire, d'un jury, du CPF ou d'une certification. */
const CERTIFIANT = /\bRNCP\b|\bRS ?\d{3,4}\b|\bCPF\b|certification|\bjury\b|France Comp[ée]tences|compte personnel de formation/i;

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
  /Awa|porosit|élasticit|diagnostic|cuir chevelu/, /Clémence|Yasmine|médecin|décoloration|asthm|fiche|diagnostic/, /produit|étiquette|formald|fiche de données|composition|flacon|fournisseur/,
  /poste|gants|ventilation|aspiration|fer|matériel|document unique/, /shampoing|section|mèche|sépar|notice/, /produit|minuteur|temps|mèche|pinceau|gants/,
  /Lina|fer|mèches|séch|ventilation|vapeurs/, /Sarah|notice|contrôle|rinçage|mèche|durée|mise en forme|protocoles|résultat/, /Sarah|conseils|lot|fiche|rendez-vous|gestes|coordonnées|consignes|appel|lissage/,
  /Awa|Lina|incident|ANSM|15|médecin|ventilation|responsable|diagnostic/,
];

const estQcm = (titre: string) => /^QCM\b/.test(titre);

describe("Réaliser un lissage brésilien (13 h, SYA HAIR) — preset", () => {
  it("données de la formation : 13 h en 2 jours, présentiel Ris-Orangis, 1 229 €, aucun prérequis, 14 jours, 4 modules", () => {
    const f = FORMATION_LIS13;
    expect(f.intitule).toBe("Réaliser un lissage brésilien");
    expect(f.codeRNCP).toBe("");
    expect(f.duree).toMatch(/^13 heures \(2 jours/);
    expect(f.modalites).toBe("presentiel");
    expect(f.tarif).toMatch(/1 229 €/);
    expect(f.lieu).toBe("Salle de formation SYA HAIR – 3 rue Jules Guesde, 91130 Ris-Orangis");
    expect(f.prerequis).toMatch(/^Aucun prérequis/);
    expect(f.delaiAcces).toMatch(/14 jours après l'entretien téléphonique/);
    expect(f.publicVise).toMatch(/Djegui DEMBELE/);
    expect(f.formateur).toBe("DEMBELE Djegui");
    for (const c of ["C1", "C2", "C3", "C4"]) expect(f.objectifs).toContain(`- ${c} —`);
    expect(f.methodesEvaluation).toMatch(/attestation de fin de formation/);
    expect(f.horairesSession?.heuresParJour).toBe(6.5);
    expect(f.programme.match(/^JOUR \d \(6 h 30\)$/gm)).toHaveLength(2);
    const modules = [...f.programme.matchAll(/^Module (\d) — (.+?) \((C[\d, C]+), ([^)]+)\) : (\d+h\d\d) – (\d+h\d\d)/gm)];
    expect(modules.map(m => m[1])).toEqual(["1", "2", "3", "4"]);
    expect(modules.map(m => m[3])).toEqual(["C1, C2", "C2", "C3", "C4"]);
    expect(modules.map(m => `${m[5]}-${m[6]}`)).toEqual(["9h00-12h30", "13h30-16h30", "9h00-12h30", "13h30-16h30"]);
    const h = (t: string) => { const m = t.match(/(\d+) h(?: (\d+))?/)!; return parseInt(m[1]) + (m[2] ? parseInt(m[2]) / 60 : 0); };
    expect(modules.reduce((t, m) => t + h(m[4]), 0)).toBe(13);
    const tout = JSON.stringify([f, LIS13_CONTENT_PACK, LIS13_EVAL_PACK, LIS13_VEILLE_PACK]);
    expect(tout).not.toMatch(DISTANCIEL);
    expect(tout).not.toMatch(/undefined/);
    expect(tout).not.toMatch(CERTIFIANT);
  });

  it("sélection : intitulé contenant « lissage brésilien » (casse et accents indifférents) ; autres formations beauté jamais captées", () => {
    expect(isLIS13Formation(FORMATION_LIS13.intitule)).toBe(true);
    expect(isLIS13Formation(FORMATION_LIS13.intitule, "")).toBe(true);
    expect(isLIS13Formation("RÉALISER UN LISSAGE BRÉSILIEN – 13 h")).toBe(true);
    expect(isLIS13Formation("Formation lissage bresilien")).toBe(true);
    expect(isLIS13Formation(FORMATION_LIS13.intitule, "RS7650")).toBe(false);
    expect(isLIS13Formation("Lissage brésilien (RS1234)")).toBe(false);
    for (const t of [FORMATION_CIL21.intitule, FORMATION_CIL30.intitule, "Techniques de prothésie ongulaire", "CAP Métiers de la coiffure", "Lissage de la charge de travail", ""]) {
      expect(isLIS13Formation(t), t).toBe(false);
    }
    for (const det of [isCIL21Formation, isCIL30Formation, isCIL45Formation, isOngulaireFormation]) {
      expect(det(FORMATION_LIS13.intitule, "")).toBe(false);
    }
    expect(SAMPLE_FORMATIONS.filter(f => isLIS13Formation(f.intitule, f.codeRNCP)).map(f => f.intitule)).toEqual([FORMATION_LIS13.intitule]);
  });

  it("10 mises en situation corrigées (grille + 20 points) et 4 QCM de 10 questions par compétence au format lettré", () => {
    expect(LIS13_EXERCICES).toHaveLength(10);
    LIS13_EXERCICES.forEach((e, i) => {
      expect(e.titre).toMatch(new RegExp(`^Exercice ${i + 1} — C[1-4]`));
      expect(e.points).toBe(20);
      expect(e.reponseAttendue).toMatch(/Grille d'évaluation \(sur 20\)/);
      const pts = [...e.reponseAttendue.matchAll(/— (\d+) pts/g)].reduce((t, m) => t + parseInt(m[1]), 0);
      expect(pts, e.titre).toBe(20);
    });
    // Chaque compétence est travaillée en mise en situation
    for (const c of ["C1", "C2", "C3", "C4"]) expect(LIS13_EXERCICES.some(e => e.titre.includes(`— ${c} :`)), c).toBe(true);
    expect(LIS13_QCM_COMPETENCES).toHaveLength(4);
    LIS13_QCM_COMPETENCES.forEach((q, i) => {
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

  it("évaluations mêlées : mises en situation et QCM, jamais deux QCM à la suite, jour 1 mise en situation / jour 2 QCM", () => {
    const titres = LIS13_EXERCICES_COMPLETS.map(e => e.titre);
    expect(titres).toHaveLength(14);
    expect(new Set(titres).size).toBe(14);
    const types = titres.map(t => (estQcm(t) ? "Q" : "E"));
    expect(types.slice(0, 2)).toEqual(["E", "Q"]);
    for (let i = 1; i < types.length; i++) expect(types[i] === "Q" && types[i - 1] === "Q", `positions ${i - 1}-${i}`).toBe(false);
    expect(types.join("")).not.toMatch(/EEEE/);
    expect(titres.filter(t => !estQcm(t))).toEqual(LIS13_EXERCICES.map(e => e.titre));
    expect(titres.filter(estQcm)).toEqual(LIS13_QCM_COMPETENCES.map(e => e.titre));
  });

  it("positionnement, cas intermédiaire, évaluation finale pratique avec grille, veilles et ressources", () => {
    expect(LIS13_QCM_DEBUT).toHaveLength(10);
    expect(LIS13_QCM_FIN).toHaveLength(10);
    expect(LIS13_QCM_DEBUT_EXPLICATIONS).toHaveLength(10);
    for (const q of [...LIS13_QCM_DEBUT, ...LIS13_QCM_FIN]) {
      expect(q.options).toHaveLength(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
    }
    expect(new Set(LIS13_QCM_DEBUT.map(q => q.correctIndex)).size).toBe(4);
    expect(new Set(LIS13_QCM_FIN.map(q => q.correctIndex)).size).toBe(4);
    expect(LIS13_EVAL_PACK.exerciceIntermediaire.questions).toHaveLength(4);
    expect(LIS13_EVAL_PACK.exerciceIntermediaire.titre).toMatch(/module 2/);
    const fin = LIS13_EVAL_PACK.evaluationFinale as typeof LIS13_EVAL_PACK.evaluationFinale & { grille: { critere: string; points: number }[] };
    expect(fin.titre).toMatch(/pratique/);
    expect(fin.titre).toMatch(/modèle/);
    expect(fin.exercices).toHaveLength(4);
    expect(fin.grille.map(g => g.critere.slice(0, 2))).toEqual(["C1", "C2", "C3", "C4"]);
    expect(fin.grille.reduce((t, g) => t + g.points, 0)).toBe(100);
    expect(LIS13_VEILLE_PACK.reglementaire.length).toBeGreaterThanOrEqual(3);
    expect(LIS13_VEILLE_PACK.metier.length).toBeGreaterThanOrEqual(2);
    expect(LIS13_VEILLE_PACK.technologique.length).toBeGreaterThanOrEqual(2);
    const veille = JSON.stringify(LIS13_VEILLE_PACK);
    expect(veille).toMatch(/1223\/2009/);
    expect(veille).toMatch(/acide glyoxylique/);
    expect(veille).toMatch(/document unique/);
    expect(LIS13_CONTENT_PACK.besoins.besoinsList).toHaveLength(10);
    expect(LIS13_VIDEOS.every(v => /youtube\.com\/results\?search_query=/.test(v.url))).toBe(true);
  });

  it("questions ouvertes : 10 au début et 10 à la fin ; groupe de 12 : aucune réponse identique, aucun corrigé recopié", () => {
    expect(LIS13_QUESTIONS_OUVERTES.debut).toHaveLength(10);
    expect(LIS13_QUESTIONS_OUVERTES.fin).toHaveLength(10);
    const corriges = [...LIS13_QUESTIONS_OUVERTES.debut, ...LIS13_QUESTIONS_OUVERTES.fin].map(q => q.reponseAttendue);
    for (const debut of [true, false]) {
      const copies = noms.map((s, i) => getLIS13AutoAnswers(s.nom, s.prenom, s.civilite, debut, 10, i));
      for (let q = 0; q < 10; q++) expect(new Set(copies.map(c => c.reponses[q])).size, `${debut ? "début" : "fin"} Q${q + 1}`).toBe(12);
      expect(copies.every(c => c.reponses.every(r => !/\{|\}/.test(r) && !corriges.includes(r)))).toBe(true);
      if (debut) expect(copies.every(c => c.scores.every(sc => sc < 1))).toBe(true);
      else expect(copies.every(c => c.scores.every(sc => sc >= 0.5))).toBe(true);
    }
    expect(getLIS13AutoAnswers("Martin", "sophie", "Mme", true)).toEqual(getLIS13AutoAnswers("MARTIN", "Sophie", "Mme", true));
    expect(lis13Seed("MARTIN", "Sophie")).toBe(lis13Seed("martin", "SOPHIE"));
  });

  it("mises en situation : 8 copies différentes par exercice, tirées de la bonne banque ; aucune copie pour un QCM", () => {
    LIS13_EXERCICES.forEach((ex, ei) => {
      const prods = noms.slice(0, 8).map((s, i) => pickLIS13ExerciceAnswer(FORMATION_LIS13.intitule, "", ei, i, s, ex.titre));
      expect(new Set(prods).size, ex.titre).toBe(8);
      prods.forEach((p, i) => {
        expect(p, `${ex.titre} copie ${i}`).toMatch(MOTS_EXERCICES[ei]);
        expect(p!).not.toMatch(/\{|\}/);
        expect(p!).not.toMatch(CERTIFIANT);
        expect(ex.reponseAttendue).not.toContain(p!);
      });
      const pos = LIS13_EXERCICES_COMPLETS.indexOf(ex);
      expect(pickLIS13ExerciceAnswer(FORMATION_LIS13.intitule, "", pos, 0, noms[0], ex.titre)).toBe(prods[0]);
    });
    expect(pickLIS13ExerciceAnswer(FORMATION_LIS13.intitule, "", 1, 0, noms[0], LIS13_QCM_COMPETENCES[0].titre)).toBeNull();
    expect(pickLIS13ExerciceAnswer(FORMATION_CIL30.intitule, "", 0, 0, noms[0], "Exercice 1")).toBeNull();
    const avecEnt = pickLIS13ExerciceAnswer(FORMATION_LIS13.intitule, "", 0, 0, { ...noms[0], entreprise: "SALON TEST" }, LIS13_EXERCICES[0].titre);
    expect(avecEnt).toMatch(/SALON TEST/);
  });

  it("évaluation des besoins : réponses propres à chaque stagiaire, 2 journées en présentiel, 1 229 €, sans financement certifiant", () => {
    const besoins = noms.map((s, i) => getLIS13EvalBesoins(s, false, i));
    expect(new Set(besoins.map(b => b.objectif)).size).toBe(12);
    expect(new Set(besoins.map(b => b.attentes)).size).toBe(12);
    expect(new Set(besoins.map(b => b.diplome)).size).toBe(12);
    expect(besoins.every(b => !/\{|\}|undefined/.test(Object.values(b).join(" ")))).toBe(true);
    expect(besoins.every(b => /2 journées/.test(b.disponibilites))).toBe(true);
    expect(besoins.every(b => /1 229 €/.test(b.budget))).toBe(true);
    expect(besoins.every(b => !CERTIFIANT.test(Object.values(b).join(" ")))).toBe(true);
    const principaux = noms.map((s, i) => getLIS13Besoin(s.nom, s.prenom, s.civilite, i));
    expect(new Set(principaux).size).toBe(12);
  });

  it("notes : positionnement ≤ 12/20 et propre à chaque stagiaire, QCM 6 à 10, mises en situation ≤ 5", () => {
    expect(new Set(Array.from({ length: 8 }, (_, i) => lis13NoteDebutSur20(i))).size).toBe(8);
    for (let i = 0; i < 60; i++) {
      const rep = lis13ReponsesQcmDebut(LIS13_QCM_DEBUT, i, "NOM" + i, "Prenom");
      const bonnes = rep.filter((r, qi) => r === LIS13_QCM_DEBUT[qi].correctIndex).length;
      expect(bonnes).toBe(lis13BonnesQcmDebut(10, i));
      expect(bonnes).toBeLessThanOrEqual(6);
    }
    for (let ex = 0; ex < LIS13_EXERCICES_COMPLETS.length; ex++) {
      const q = Array.from({ length: 12 }, (_, i) => lis13NoteExercice(i, ex, true));
      expect(new Set(q.slice(0, 5)).size).toBe(5);
      expect(Math.min(...q)).toBeGreaterThanOrEqual(6);
      expect(Math.max(...q)).toBeLessThanOrEqual(10);
      expect(Math.max(...Array.from({ length: 12 }, (_, i) => lis13NoteExercice(i, ex, false)))).toBeLessThanOrEqual(5);
    }
  });
});

describe("Réaliser un lissage brésilien (13 h) — câblage", () => {
  it("support de cours : 4 chapitres (un par module), quiz et cas pratique corrigés en fin de chapitre, 420 000 à 460 000 caractères", async () => {
    const { getCourseChapters, getYoutubeVideos } = await import("@/lib/courseContent");
    const { getLissage13hChapters } = await import("@/lib/courseContentLissage13h");
    const { getCils21hChapters } = await import("@/lib/courseContentCils21h");
    const chapitres = getLissage13hChapters();
    expect(chapitres).toHaveLength(4);
    chapitres.forEach((c, i) => {
      expect(c.title).toMatch(new RegExp(`^Chapitre ${i + 1} – .+\\(Module ${i + 1} – C[\\d, C]+\\)$`));
      expect(c.sections.length, c.title).toBeGreaterThanOrEqual(8);
      expect(c.sections.every(s => s.title && s.content && !s.content.includes("${") && !/undefined/.test(s.content)), c.title).toBe(true);
      const n = c.sections.length;
      expect(c.sections[n - 2].title, c.title).toMatch(/quiz/i);
      expect(c.sections[n - 1].title, c.title).toMatch(/cas pratique/i);
      expect(c.sections[n - 1].content).toMatch(/corrig/i);
    });
    const html = chapitres.reduce((t, c) => t + c.sections.reduce((u, s) => u + s.content.length, 0), 0);
    expect(html).toBeGreaterThanOrEqual(420_000);
    expect(html).toBeLessThanOrEqual(460_000);
    const texte = JSON.stringify(chapitres);
    expect(texte).toMatch(/fictif/);
    expect(texte).not.toMatch(/Google Meet|\bZoom\b|connexion internet/i);
    const m = texte.match(new RegExp(`.{0,60}(${CERTIFIANT.source}).{0,60}`, "i"));
    expect(m?.[0] ?? null).toBeNull();
    expect(getCourseChapters(FORMATION_LIS13.intitule)).toEqual(chapitres);
    expect(getCourseChapters(FORMATION_LIS13.intitule, "presentiel")).toEqual(chapitres);
    expect(getCourseChapters(FORMATION_CIL21.intitule)).toEqual(getCils21hChapters());
    expect(getCourseChapters("CAP Métiers de la coiffure")).not.toEqual(chapitres);
    expect(getYoutubeVideos(FORMATION_LIS13.intitule)).toBe(LIS13_VIDEOS);
  }, 60_000);

  it("évaluation : contenu du preset (exercices mêlés, C1 à C4) ; les autres formations gardent le leur", { timeout: 60_000 }, async () => {
    const { getEvalContent, hasEvalContentDedie } = await import("@/lib/evalContent");
    const ev = getEvalContent(FORMATION_LIS13.intitule);
    expect(ev.exercices.map(e => e.titre)).toEqual(LIS13_EXERCICES_COMPLETS.map(e => e.titre));
    expect(ev.qcmPositionnement).toEqual(LIS13_QCM_DEBUT);
    expect(ev.qcmFinal).toEqual(LIS13_QCM_FIN);
    expect(ev.competences).toHaveLength(4);
    expect(hasEvalContentDedie(FORMATION_LIS13.intitule)).toBe(true);
    for (const f of SAMPLE_FORMATIONS.filter(x => !isLIS13Formation(x.intitule, x.codeRNCP))) {
      expect(getEvalContent(f.intitule).qcmPositionnement, f.intitule).not.toEqual(LIS13_QCM_DEBUT);
    }
  });

  const org: OrganismeInfo = {
    nom: "ORGANISME TEST COIFFURE", siret: "912 345 678 00019", adresse: "1 rue de l'Essai", codePostal: "91130", ville: "Ris-Orangis",
    telephone: "01 00 00 00 00", email: "contact@organisme-test.fr", siteWeb: "", nda: "11 91 99999 91",
    dirigeant: "Paule TESTARD", responsablePedagogique: "Paule TESTARD", referentHandicap: "Paule TESTARD",
    referentQualite: "Paule TESTARD", poleAdministratif: "Paule TESTARD", relationEntreprises: "Paule TESTARD",
    referentMobilite: "Paule TESTARD", domainesFormation: "Coiffure", typesActions: ["actions-formation"],
    certifications: "", outilsUtilises: "", version: "1", dateMaj: "2026-12-01",
  };
  // Session passée : les exercices ne sont remplis qu'une fois la journée réalisée.
  const formationDossier = { ...FORMATION_LIS13, formateur: "Formatrice TEST", dateDebut: "2026-06-01", dateFin: "2026-06-02" };
  const stagiaires: StagiaireInfo[] = [
    { civilite: "Mme", nom: "ALPHA", prenom: "Claire", email: "claire.alpha@exemple.fr", telephone: "06 10 20 30 40", entreprise: "", poste: "Coiffeuse", dateNaissance: "1985-04-12", financeur: "Personnel" } as StagiaireInfo,
    { civilite: "Mme", nom: "BRAVO", prenom: "Nadia", email: "nadia.bravo@exemple.fr", telephone: "06 11 21 31 41", entreprise: "", poste: "Coiffeuse", dateNaissance: "1990-09-03", financeur: "Personnel" } as StagiaireInfo,
    { civilite: "M.", nom: "CHARLIE", prenom: "Yanis", email: "yanis.charlie@exemple.fr", telephone: "06 12 22 32 42", entreprise: "", poste: "Coiffeur", dateNaissance: "1995-01-27", financeur: "Personnel" } as StagiaireInfo,
  ];

  it("documents d'exercices (un par journée) : jour 1 mise en situation, jour 2 QCM, copies propres à chaque stagiaire", async () => {
    const { generateDocumentById } = await import("@/lib/documentGenerator");
    seedLIS13AICaches(formationDossier);
    for (const exerciceIdx of [0, 1]) {
      const ex = LIS13_EXERCICES_COMPLETS[exerciceIdx];
      const textes = stagiaires.map((s, si) => {
        const txt = generateDocumentById(`ex_${si}`, "exercices_stagiaire", { fi: 0, stagiaireIdx: si, exerciceIdx }, org, formationDossier, stagiaires).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
        expect(txt).not.toMatch(/undefined/);
        expect(txt).not.toMatch(DISTANCIEL);
        expect(txt, `exercice ${exerciceIdx}`).toContain(ex.titre);
        if (!estQcm(ex.titre)) {
          const prod = pickLIS13ExerciceAnswer(formationDossier.intitule, formationDossier.codeRNCP, exerciceIdx, si, s, ex.titre)!;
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
    seedLIS13AICaches(f);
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
