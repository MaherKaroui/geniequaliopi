import { describe, it, expect } from "vitest";
import {
  FORMATION_FLE6674, FLE6674_EXERCICES, FLE6674_QCM_COMPETENCES, FLE6674_EXERCICES_COMPLETS, FLE6674_QCM_DEBUT,
  FLE6674_QCM_DEBUT_EXPLICATIONS, FLE6674_QCM_FIN, FLE6674_EVAL_PACK, FLE6674_VEILLE_PACK, FLE6674_CONTENT_PACK,
  FLE6674_VIDEOS, seedFLE6674AICaches,
} from "@/lib/fle6674Preset";
import {
  isFLE6674Formation, getFLE6674AutoAnswers, FLE6674_QUESTIONS_OUVERTES, pickFLE6674ExerciceAnswer,
  fle6674ReponsesQcmDebut, fle6674BonnesQcmDebut, fle6674NoteDebutSur20, fle6674NoteExercice,
  getFLE6674EvalBesoins, getFLE6674Besoin, FLE6674_PRODUCTIONS_BASE,
} from "@/lib/fle6674Humanized";
import { isLRBFormation } from "@/lib/robertRS7013Humanized";
import { isLilateFormation } from "@/lib/lilateHumanized";
import { isCIL30Formation } from "@/lib/cils30hHumanized";
import { isWM14Formation } from "@/lib/webmarketing14hHumanized";
import { isRPMSFormation } from "@/lib/rpmsHumanized";
import { SAMPLE_FORMATIONS } from "@/lib/sampleData";
import type { OrganismeInfo, StagiaireInfo } from "@/types/qualiopi";

const INTITULE = "Communiquer en français dans les secteurs du social et du médico-social (niveau B1) (RS6674)";
const INTITULE_SANS_CODE = "Communiquer en français dans les secteurs du social et du médico-social (niveau B1)";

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

const estQcm = (titre: string) => /^QCM\b/.test(titre);

const noms = Array.from({ length: 12 }, (_, i) => ({
  nom: `NOM${i}`, prenom: i % 2 ? "Fatou" : "Ivan", civilite: i % 2 ? "Mme" : "M.", entreprise: "",
}));

describe("Communiquer en français dans les secteurs du social et du médico-social (niveau B1) (RS6674) — preset", () => {
  it("formation : RS6674, 21 h en 3 jours de 7 h, distanciel Google Meet / Zoom, 2 000 €, 5 modules", () => {
    const f = FORMATION_FLE6674;
    expect(f.intitule).toBe(INTITULE);
    expect(f.codeRNCP).toBe("RS6674");
    expect(f.duree).toBe("21 heures (3 jours de 7 h)");
    expect(f.modalites).toBe("distanciel");
    expect(f.lieu).toBe("Google Meet / Zoom");
    expect(f.tarif).toMatch(/^2 000/);
    expect(f.programme.split(/^JOUR \d \(7 h\)$/m)).toHaveLength(4);
    for (let m = 1; m <= 5; m++) expect(f.programme).toMatch(new RegExp(`^Module ${m} — `, "m"));
    // Heures des modules : 4 + 4 + 4 + 4 + 5 = 21
    const heures = [...f.programme.matchAll(/^Module (\d) — .+?\(C\d(?:, [^,]+)?, (\d+) h\)/gm)].reduce((a, m) => a + parseInt(m[2]), 0);
    expect(heures).toBe(21);
    expect(f.methodesEvaluation).toMatch(/27\/12\/2027/);
    expect(f.methodesEvaluation).toMatch(/MYCENES CONSEIL/);
    expect(f.objectifs).toMatch(/B1/);
    expect(`${f.programme} ${f.moyensPedagogiques}`).not.toMatch(/présentiel|salle de formation équipée/i);
  });

  it("détection : intitulé avec ou sans « (RS6674) » et code RS6674 ; jamais RS6916, RS7013 ni les autres formations", () => {
    expect(isFLE6674Formation(INTITULE)).toBe(true);
    expect(isFLE6674Formation(INTITULE_SANS_CODE)).toBe(true);
    expect(isFLE6674Formation(INTITULE.toUpperCase())).toBe(true);
    expect(isFLE6674Formation("Français professionnel", "RS6674")).toBe(true);
    expect(isFLE6674Formation(INTITULE_SANS_CODE, "RS6916")).toBe(false);
    expect(isFLE6674Formation("Préparation à la Certification Le Robert (RS7013)")).toBe(false);
    expect(isFLE6674Formation("Français langue étrangère – LILATE")).toBe(false);
    expect(isFLE6674Formation("Titre Professionnel Secrétaire Assistant(e) Médico-Social(e)")).toBe(false);
    for (const autre of [isLRBFormation, isLilateFormation, isCIL30Formation, isWM14Formation, isRPMSFormation]) {
      expect(autre(INTITULE, "RS6674"), autre.name).toBe(false);
    }
    for (const f of SAMPLE_FORMATIONS.filter(x => x !== FORMATION_FLE6674)) {
      expect(isFLE6674Formation(f.intitule, f.codeRNCP), f.intitule).toBe(false);
    }
  });

  it("10 mises en situation corrigées avec grille et barème sur 20, sur le fil rouge fictif", () => {
    expect(FLE6674_EXERCICES).toHaveLength(10);
    FLE6674_EXERCICES.forEach((e, i) => {
      expect(e.titre).toMatch(new RegExp(`^Exercice ${i + 1} — C[1-4] : `));
      expect(e.points).toBe(20);
      expect(e.reponseAttendue).toMatch(/Corrigé/);
      expect(e.reponseAttendue).toMatch(/Grille \(20 points\)/);
      const pts = [...e.reponseAttendue.split("Grille (20 points)")[1].matchAll(/(\d+(?:,\d+)?) pts?\b/g)].reduce((a, m) => a + parseFloat(m[1].replace(",", ".")), 0);
      expect(pts, e.titre).toBe(20);
      // Le parseur de QCM du générateur ne doit pas prendre une mise en situation pour un QCM
      expect(/\b1\)/.test(e.consigne) && /\bA\)/.test(e.consigne), e.titre).toBe(false);
    });
    const themes = FLE6674_EXERCICES.map(e => e.titre).join(" ");
    for (const t of [/transmission/i, /cahier de liaison/i, /appel/i, /famille/i, /signaler/i, /entretien/i, /protocole/i, /relève/i]) expect(themes).toMatch(t);
  });

  it("un QCM de 10 questions par compétence (C1, C2 écrit, C2 lexique et grammaire, C3, C4), au format lettré du générateur", () => {
    expect(FLE6674_QCM_COMPETENCES).toHaveLength(5);
    expect(FLE6674_QCM_COMPETENCES.map(q => q.titre.match(/^QCM (C\d)/)![1])).toEqual(["C1", "C2", "C2", "C3", "C4"]);
    for (const q of FLE6674_QCM_COMPETENCES) {
      const { questions, correct } = parseQCM(q.consigne, q.reponseAttendue);
      expect(questions, q.titre).toHaveLength(10);
      questions.forEach(x => {
        expect(x.opts.length, `${q.titre} ${x.num}`).toBeGreaterThanOrEqual(2);
        expect(x.enonce.length).toBeGreaterThan(5);
        expect(correct[x.num], `${q.titre} ${x.num}`).toBeDefined();
        expect("ABCD".indexOf(correct[x.num])).toBeLessThan(x.opts.length);
      });
      // Réponses correctes réparties sur plusieurs lettres
      expect(new Set(Object.values(correct)).size).toBeGreaterThanOrEqual(3);
    }
  });

  it("alternance obligatoire : mise en situation, QCM, mise en situation… jamais uniquement des QCM ni uniquement des exercices", () => {
    const types = FLE6674_EXERCICES_COMPLETS.map(e => (estQcm(e.titre) ? "Q" : "E"));
    expect(types.join("")).toBe("EQEQEQEQEQEEEEE");
    // Toute suite d'au moins 2 évaluations à partir du début (1 par journée) mêle les deux types
    for (let n = 2; n <= types.length; n++) {
      const t = new Set(types.slice(0, n));
      expect(t.has("E") && t.has("Q"), `${n} évaluations`).toBe(true);
    }
    expect(FLE6674_CONTENT_PACK.exercises).toBe(FLE6674_EXERCICES_COMPLETS);
  });

  it("positionnement A2 / B1 (corrigé expliqué), QCM de fin, cas intermédiaire et évaluation finale sur 4 activités avec grille", () => {
    expect(FLE6674_QCM_DEBUT).toHaveLength(10);
    expect(FLE6674_QCM_DEBUT_EXPLICATIONS).toHaveLength(10);
    expect(FLE6674_QCM_DEBUT.filter(q => /^A2/.test(q.question)).length).toBeGreaterThanOrEqual(4);
    expect(FLE6674_QCM_DEBUT.filter(q => /B1/.test(q.question)).length).toBeGreaterThanOrEqual(4);
    expect(FLE6674_QCM_FIN).toHaveLength(10);
    for (const q of [...FLE6674_QCM_DEBUT, ...FLE6674_QCM_FIN]) {
      expect(q.options).toHaveLength(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
    }
    expect(new Set(FLE6674_QCM_DEBUT.map(q => q.correctIndex)).size).toBe(4);
    const inter = FLE6674_EVAL_PACK.exerciceIntermediaire;
    expect(inter.titre).toMatch(/fin du jour 2/);
    expect(inter.questions).toHaveLength(4);
    expect(inter.questions.map(q => q.question.split(" :")[0])).toEqual(["Compréhension écrite", "Expression écrite", "Compréhension orale", "Expression orale"]);
    const fin = FLE6674_EVAL_PACK.evaluationFinale;
    expect(fin.exercices).toHaveLength(4);
    expect(fin.exercices.reduce((a, e) => a + e.points, 0)).toBe(100);
    expect(fin.exercices.map(e => e.titre.match(/— ([^:]+) :/)![1])).toEqual(["Compréhension écrite", "Expression écrite", "Compréhension orale", "Expression orale"]);
    fin.exercices.forEach(e => expect(e.reponseAttendue).toMatch(/^Grille/));
  });

  it("questions ouvertes : 10 au début et 10 à la fin ; copies propres à chaque stagiaire, A2 au début, B1 à la fin", () => {
    expect(FLE6674_QUESTIONS_OUVERTES.debut).toHaveLength(10);
    expect(FLE6674_QUESTIONS_OUVERTES.fin).toHaveLength(10);
    for (const isDebut of [true, false]) {
      const copies = noms.map((s, i) => getFLE6674AutoAnswers(s.nom, s.prenom, s.civilite, isDebut, 10, i));
      for (let q = 0; q < 10; q++) {
        const reps = copies.map(c => c.reponses[q]);
        expect(new Set(reps).size, `${isDebut ? "début" : "fin"} Q${q + 1}`).toBe(12);
        const corrige = (isDebut ? FLE6674_QUESTIONS_OUVERTES.debut : FLE6674_QUESTIONS_OUVERTES.fin)[q].reponseAttendue;
        reps.forEach(r => expect(r).not.toBe(corrige));
      }
      copies.forEach(c => {
        const total = c.scores.reduce((a, b) => a + b, 0);
        if (isDebut) expect(total).toBeLessThanOrEqual(5);
        else expect(total).toBeGreaterThanOrEqual(5);
      });
    }
    // Copies complètes toutes différentes d'un stagiaire à l'autre
    const debut = noms.map((s, i) => getFLE6674AutoAnswers(s.nom, s.prenom, s.civilite, true, 10, i).reponses.join("|"));
    expect(new Set(debut).size).toBe(12);
  });

  it("mises en situation : une copie de niveau B1 propre à chaque stagiaire (12 copies différentes), jamais le corrigé, avec des erreurs plausibles", () => {
    FLE6674_EXERCICES.forEach((ex, b) => {
      expect(FLE6674_PRODUCTIONS_BASE[b]).toHaveLength(8);
      const copies = noms.map((s, i) => pickFLE6674ExerciceAnswer(INTITULE, "RS6674", b, i, s, ex.titre)!);
      expect(new Set(copies).size, ex.titre).toBe(12);
      copies.forEach(c => {
        expect(c).not.toContain(ex.reponseAttendue.slice(0, 80));
        expect(c).not.toMatch(/\{e\}|\{ne\}|§|¤/);
        // Chaque copie porte au moins une erreur propre au stagiaire : aucune production de référence n'y figure telle quelle
        for (const base of FLE6674_PRODUCTIONS_BASE[b]) expect(c, ex.titre).not.toContain(base);
      });
    });
    // Hors formation ou QCM : aucune production
    expect(pickFLE6674ExerciceAnswer("Anglais professionnel", undefined, 0, 0, noms[0], "Exercice 1")).toBeNull();
    expect(pickFLE6674ExerciceAnswer(INTITULE, "RS6674", 1, 0, noms[0], FLE6674_QCM_COMPETENCES[0].titre)).toBeNull();
  });

  it("positionnement de début : notes différentes, au plus 13/20, réponses cochées conformes à la note", () => {
    const notes = noms.slice(0, 8).map((s, i) => fle6674NoteDebutSur20(i, s.nom, s.prenom));
    expect(new Set(notes).size).toBe(8);
    expect(Math.max(...notes)).toBeLessThanOrEqual(13);
    noms.forEach((s, i) => {
      const rep = fle6674ReponsesQcmDebut(FLE6674_QCM_DEBUT, i, s.nom, s.prenom);
      const justes = rep.filter((r, qi) => r === FLE6674_QCM_DEBUT[qi].correctIndex).length;
      expect(justes).toBe(fle6674BonnesQcmDebut(10, i, s.nom, s.prenom));
    });
    for (let i = 0; i < 8; i++) {
      expect(fle6674NoteExercice(i, 1, true)).toBeLessThanOrEqual(10);
      expect(fle6674NoteExercice(i, 0, false)).toBeLessThanOrEqual(5);
    }
    expect(new Set(Array.from({ length: 6 }, (_, i) => fle6674NoteExercice(i, 1, true))).size).toBeGreaterThan(3);
  });

  it("évaluation des besoins : réponses propres à chaque stagiaire, 3 journées à distance, 2 000 €", () => {
    const besoins = noms.slice(0, 8).map((s, i) => getFLE6674EvalBesoins(s, false, i));
    expect(new Set(besoins.map(b => b.objectif)).size).toBe(8);
    expect(new Set(besoins.map(b => b.diplome)).size).toBe(8);
    besoins.forEach(b => {
      expect(b.disponibilites).toMatch(/3 jo/);
      expect(b.budget).toMatch(/2 000 €/);
      for (const val of Object.values(b)) expect(val).not.toMatch(/\{|\}|undefined/);
    });
    expect(getFLE6674EvalBesoins({ ...noms[0], entreprise: "EHPAD TEST" }, true, 0).budget).toMatch(/employeur/);
    expect(new Set(noms.slice(0, 8).map((s, i) => getFLE6674Besoin(s.nom, s.prenom, s.civilite, i))).size).toBe(8);
  });

  it("veilles : réglementaire (loi 2002-2, secret professionnel, maltraitance), métier, pédagogique et technologique ; liens https", () => {
    const v = FLE6674_VEILLE_PACK;
    expect(v.reglementaire.length).toBeGreaterThanOrEqual(4);
    expect(v.metier.length).toBeGreaterThanOrEqual(3);
    expect(v.technologique.length).toBeGreaterThanOrEqual(3);
    const reg = JSON.stringify(v.reglementaire);
    for (const t of ["2002-2", "L311-3", "L1110-4", "226-13", "L119-1", "2022-140", "3977", "8 septembre 2003", "27/12/2027"]) expect(reg).toContain(t);
    for (const r of [...v.reglementaire, ...v.metier, ...v.technologique]) {
      expect(r.lien).toMatch(/^https:\/\//);
      expect(r.exploitation).toMatch(/^Preuve : .+ Action : /);
    }
    const ress = FLE6674_CONTENT_PACK.ressources.ressourcesComplHtml;
    for (const site of ["apprendre.tv5monde.com", "savoirs.rfi.fr", "cnsa.fr", "legifrance.gouv.fr"]) expect(ress).toContain(site);
    FLE6674_VIDEOS.forEach(vid => expect(vid.url).toMatch(/^https:\/\/www\.youtube\.com\/results\?search_query=/));
  });
});

describe("Communiquer en français… (RS6674) — câblage", () => {
  it("exemple unique dans SAMPLE_FORMATIONS (remplace l'ancien exemple 70 h)", () => {
    const fle = SAMPLE_FORMATIONS.filter(f => f.codeRNCP === "RS6674");
    expect(fle).toEqual([FORMATION_FLE6674]);
  });

  it("support de cours : 5 chapitres (un par module), environ 60 pages (420 000 à 460 000 caractères), vocabulaire, grammaire, quiz et cas pratique dans chaque chapitre", async () => {
    const { getCourseChapters, getYoutubeVideos } = await import("@/lib/courseContent");
    const { getFLE6674Chapters } = await import("@/lib/courseContentFLE6674");
    const chapitres = getFLE6674Chapters();
    expect(getCourseChapters(INTITULE)).toEqual(chapitres);
    expect(getCourseChapters(INTITULE_SANS_CODE)).toEqual(chapitres);
    expect(chapitres).toHaveLength(5);
    const html = chapitres.flatMap(c => c.sections.map(s => s.content)).join("");
    // Plafond du support : environ 60 pages (≈ 440 000 caractères HTML)
    expect(html.length).toBeGreaterThanOrEqual(420000);
    expect(html.length).toBeLessThanOrEqual(460000);
    chapitres.forEach((c, i) => {
      expect(c.title).toMatch(new RegExp(`^Chapitre ${i + 1} `));
      const titres = c.sections.map(s => s.title).join(" | ");
      for (const t of [/Vocabulaire/i, /Grammaire/i, /Quiz/i, /Cas pratique/i]) expect(titres, c.title).toMatch(t);
      expect(c.sections.map(s => s.content).join("").length, c.title).toBeGreaterThan(75000);
    });
    expect(html).not.toMatch(/\$\{|undefined/);
    expect(getYoutubeVideos(INTITULE)).toEqual(FLE6674_VIDEOS);
  }, 60_000);

  it("l'évaluation utilise les mises en situation, QCM et questions ouvertes du preset ; les autres formations gardent leur contenu", { timeout: 60_000 }, async () => {
    const { getEvalContent, hasEvalContentDedie, getQuestionsOuvertes, generateStagiaireOpenAnswers } = await import("@/lib/evalContent");
    const ev = getEvalContent(INTITULE);
    expect(ev.exercices.map(e => e.titre)).toEqual(FLE6674_EXERCICES_COMPLETS.map(e => e.titre));
    expect(ev.qcmPositionnement).toEqual(FLE6674_QCM_DEBUT);
    expect(ev.qcmFinal).toEqual(FLE6674_QCM_FIN);
    expect(ev.competences).toHaveLength(5);
    expect(hasEvalContentDedie(INTITULE)).toBe(true);
    expect(getEvalContent(INTITULE_SANS_CODE).qcmPositionnement).toEqual(FLE6674_QCM_DEBUT);
    const qo = getQuestionsOuvertes(INTITULE);
    expect(qo.debut.map(q => q.question)).toEqual(FLE6674_QUESTIONS_OUVERTES.debut.map(q => q.question));
    const a = generateStagiaireOpenAnswers(qo.debut, 0, true, noms[0], { intitule: INTITULE, codeRNCP: "RS6674" });
    const b = generateStagiaireOpenAnswers(qo.debut, 1, true, noms[1], { intitule: INTITULE, codeRNCP: "RS6674" });
    expect(a.map(x => x.reponse)).not.toEqual(b.map(x => x.reponse));
    for (const f of SAMPLE_FORMATIONS.filter(x => x !== FORMATION_FLE6674)) {
      expect(getEvalContent(f.intitule).qcmPositionnement, f.intitule).not.toEqual(FLE6674_QCM_DEBUT);
    }
  });

  const org: OrganismeInfo = {
    nom: "ORGANISME TEST FLE", siret: "912 345 678 00019", adresse: "1 rue de l'Exemple", codePostal: "93100", ville: "Montreuil",
    telephone: "01 00 00 00 00", email: "contact@organisme-test.fr", siteWeb: "", nda: "11 93 99999 93",
    dirigeant: "Paule TESTARD", responsablePedagogique: "Paule TESTARD", referentHandicap: "Paule TESTARD",
    referentQualite: "Paule TESTARD", poleAdministratif: "Paule TESTARD", relationEntreprises: "Paule TESTARD",
    referentMobilite: "Paule TESTARD", domainesFormation: "Langues", typesActions: ["actions-formation"],
    certifications: "", outilsUtilises: "", version: "1", dateMaj: "2027-01-04",
  };
  /** Session déjà réalisée (février 2026) : les documents d'exercices sont remplis. */
  const formationDossier = { ...FORMATION_FLE6674, dateDebut: "2026-02-09", dateFin: "2026-02-11" };
  const stagiaires: StagiaireInfo[] = [
    { civilite: "Mme", nom: "ALPHA", prenom: "Fatou", email: "fatou.alpha@exemple.fr", telephone: "06 10 20 30 40", entreprise: "", poste: "Aide à domicile", dateNaissance: "1985-04-12", financeur: "CPF" } as StagiaireInfo,
    { civilite: "M.", nom: "BRAVO", prenom: "Ivan", email: "ivan.bravo@exemple.fr", telephone: "06 11 21 31 41", entreprise: "", poste: "Agent de service", dateNaissance: "1990-09-03", financeur: "CPF" } as StagiaireInfo,
    { civilite: "Mme", nom: "CHARLIE", prenom: "Ana", email: "ana.charlie@exemple.fr", telephone: "06 12 22 32 42", entreprise: "", poste: "Aide-soignante", dateNaissance: "1995-01-27", financeur: "CPF" } as StagiaireInfo,
  ];

  it("documents d'exercices de chaque stagiaire (un par journée) : mise en situation, QCM, mise en situation", async () => {
    const { generateDocumentById } = await import("@/lib/documentGenerator");
    seedFLE6674AICaches(formationDossier);
    for (const exerciceIdx of [0, 1, 2]) {
      const attendu = FLE6674_EXERCICES_COMPLETS[exerciceIdx];
      const textes = stagiaires.map((s, si) => {
        const txt = generateDocumentById(`ex_${si}`, "exercices_stagiaire", { fi: 0, stagiaireIdx: si, exerciceIdx }, org, formationDossier, stagiaires).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
        expect(txt).not.toMatch(/undefined/);
        if (estQcm(attendu.titre)) {
          expect(txt, `jour ${exerciceIdx + 1}`).toMatch(/QCM/);
        } else {
          expect(txt, `jour ${exerciceIdx + 1}`).toContain(attendu.titre);
          const prod = pickFLE6674ExerciceAnswer(formationDossier.intitule, formationDossier.codeRNCP, exerciceIdx, si, s, attendu.titre)!;
          expect(txt, `jour ${exerciceIdx + 1} stagiaire ${si}`).toContain(prod.slice(0, 50));
        }
        return txt;
      });
      expect(new Set(textes).size, `jour ${exerciceIdx + 1}`).toBe(stagiaires.length);
    }
  }, 120_000);

  it("dossier AF complet généré : aucun autre code RS / RNCP, aucun « undefined »", async () => {
    const { getFullCatalog, generateDocumentById } = await import("@/lib/documentGenerator");
    const f = { ...formationDossier };
    seedFLE6674AICaches(f);
    const AUTRES_CODES = /\bRS\s?(?!6674\b)\d{4}\b|RNCP\s?\d{4,6}|TOEIC|VTest/;
    const DOCS_ORGANISME = /^af_c(1i2|5i21|5i22|6i23|7i32)_/;
    const fuites: string[] = [];
    const undef: string[] = [];
    const catalogue = getFullCatalog(org, f, stagiaires);
    expect(catalogue.length).toBeGreaterThan(50);
    let generes = 0;
    for (const d of catalogue) {
      let html = "";
      try { html = generateDocumentById(d.id, d.template, d.params, org, f, stagiaires) || ""; } catch { continue; }
      if (html) generes++;
      const texte = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
      if (!DOCS_ORGANISME.test(d.id)) {
        const m = texte.match(new RegExp(`.{0,60}(${AUTRES_CODES.source}).{0,60}`));
        if (m) fuites.push(`${d.id} — ${d.nom} : …${m[0]}…`);
      }
      const u = texte.match(/.{0,60}\bundefined\b.{0,60}/);
      if (u) undef.push(`${d.id} — ${d.nom} : …${u[0]}…`);
    }
    expect(generes).toBeGreaterThan(50);
    expect(fuites).toEqual([]);
    expect(undef).toEqual([]);
  }, 600_000);
});
