import { describe, it, expect } from "vitest";
import {
  FORMATION_CDUI68, REFERENTIEL_CDUI68, ALLYS_ORG, CDUI68_COMPETENCES, CDUI68_EXERCICES, CDUI68_QCM_COMPETENCES,
  CDUI68_EXERCICES_COMPLETS, CDUI68_QCM_DEBUT, CDUI68_QCM_FIN, CDUI68_QCM_DEBUT_EXPLICATIONS, CDUI68_VIDEOS,
  CDUI68_CONTENT_PACK, CDUI68_EVAL_PACK, CDUI68_VEILLE_PACK, seedCDUI68AICaches,
} from "@/lib/cdui68Preset";
import {
  isCDUI68Formation, getCDUI68AutoAnswers, getCDUI68EvalBesoins, getCDUI68Besoin, pickCDUI68ExerciceAnswer,
  cdui68NoteDebutSur20, cdui68BonnesQcmDebut, cdui68ReponsesQcmDebut, cdui68NoteExercice, cdui68Seed, CDUI68_QUESTIONS_OUVERTES,
} from "@/lib/cdui68Humanized";
import { FORMATION_LIS13 } from "@/lib/lissage13hPreset";
import { isLIS13Formation } from "@/lib/lissage13hHumanized";
import { isRPMSFormation } from "@/lib/rpmsHumanized";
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
  /pictogramme|photo|WebP|licence|calques|Inkscape|contraste|source/i, /parcours|wireframe|design system|prototype|boutons|contraste|commande|erreur/i,
  /storyboard|export|texte|musique|panier|animation|flash|version/i, /flyer|InDesign|CMJN|contrôle|bon à tirer|PDF|typograph|carte/i,
  /objectifs|€|adresses|e-mail|conversion|calendrier|référencement|mesure d'audience/i, /veille|source|synthèse|atelier|design system|rétrospective/i,
  /h1|colonne|fieldset|WebP|W3C|clavier|SFTP|lecteurs d'écran/i, /thème enfant|compte|sauvegard|mis à jour|champ|formulaire|extensions|SFTP/i,
  /LCP|titre|textes alternatifs|test A\/B|priorités|scripts|Core Web Vitals|accessibilité/i, /plan|CCP|Dossier Professionnel|accessibilité|thème enfant|présentation|compétence|limite/i,
];

const estQcm = (titre: string) => /^QCM\b/.test(titre);

describe("TP Concepteur designer UI – RNCP42140 – 68 h (ALLYS) — preset", () => {
  it("organisme ALLYS et référentiel RNCP42140 : 3 blocs, niveau 6, codes ROME, modalités du jury", () => {
    expect(ALLYS_ORG.nom).toBe("ALLYS");
    expect(ALLYS_ORG.siret).toBe("931 140 222 00015");
    expect(ALLYS_ORG.nda.replace(/\s/g, "")).toBe("11911058491");
    expect(ALLYS_ORG.ville).toBe("Évry-Courcouronnes");
    expect(ALLYS_ORG.dirigeant).toBe("Adama MEITE");
    expect(ALLYS_ORG.numeroCertificatQualiopi).toBe("CAP1814");
    expect(REFERENTIEL_CDUI68.code).toBe("RNCP42140");
    expect(REFERENTIEL_CDUI68.niveau).toBe(6);
    expect(REFERENTIEL_CDUI68.codesRome).toEqual(["E1205", "E1104"]);
    expect(REFERENTIEL_CDUI68.blocs.map(b => b.code)).toEqual(["RNCP42140BC01", "RNCP42140BC02", "RNCP42140BC03"]);
    expect(REFERENTIEL_CDUI68.blocs.map(b => b.intitule)).toEqual([
      "Concevoir les éléments graphiques d'une interface et de supports de communication",
      "Contribuer à la gestion et au suivi d'un projet de communication numérique",
      "Réaliser, améliorer et animer des sites web",
    ]);
    expect(REFERENTIEL_CDUI68.modalitesEvaluation).toMatch(/DREETS/);
    expect(REFERENTIEL_CDUI68.modalitesEvaluation).toMatch(/Dossier Professionnel/);
    expect(REFERENTIEL_CDUI68.modalitesEvaluation).toMatch(/entretien technique/);
    expect(REFERENTIEL_CDUI68.modalitesEvaluation).toMatch(/questionnaire professionnel/);
    expect(CDUI68_COMPETENCES.map(c => c.heures)).toEqual([8, 9, 6, 7, 8, 6, 10, 7, 7]);
    expect(CDUI68_COMPETENCES.reduce((t, c) => t + c.heures, 0)).toBe(68);
  });

  it("données de la formation : 68 h en 10 jours, présentiel Viry-Châtillon, 1 050 €, formateur MEITE Adama, programme par CCP et compétence", () => {
    const f = FORMATION_CDUI68;
    expect(f.intitule).toBe("TP Concepteur designer UI – RNCP42140 – 68 h");
    expect(f.codeRNCP).toBe("RNCP42140");
    expect(f.referentiel).toBe(REFERENTIEL_CDUI68);
    expect(f.duree).toMatch(/^68 heures \(10 jours/);
    expect(f.modalites).toBe("presentiel");
    expect(f.tarif).toMatch(/1 050 €/);
    expect(f.lieu).toBe("Salle « Allys B » – 3 rue de Ris, 91170 Viry-Châtillon");
    expect(f.formateur).toBe("MEITE Adama");
    expect(f.horairesSession?.blocs.map(b => b.horaire)).toEqual(["10h00 – 13h00", "14h00 – 18h00"]);
    expect(f.horairesSession?.heuresParJour).toBe(7);
    expect(f.prerequis).toMatch(/français écrit et oral/);
    expect(f.publicVise).toMatch(/Étudiants, demandeurs d'emploi, jeunes et personnes en reconversion/);
    for (const c of ["C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8", "C9"]) expect(f.objectifs).toContain(`- ${c} —`);
    expect(f.objectifs).toMatch(/RNCP35634/);
    expect(f.methodesEvaluation).toMatch(/attestation de fin de formation/);
    expect(f.methodesEvaluation).toMatch(/jury/);
    // Programme : CCP et compétences avec leurs volumes horaires
    const ccps = [...f.programme.matchAll(/^CCP(\d) — (.+) \((RNCP42140BC0\d), (\d+) h\)$/gm)];
    expect(ccps.map(m => m[3])).toEqual(["RNCP42140BC01", "RNCP42140BC02", "RNCP42140BC03"]);
    expect(ccps.map(m => parseInt(m[4]))).toEqual([30, 14, 24]);
    const comps = [...f.programme.matchAll(/^C(\d) — (.+?) \((\d+) h\) : /gm)];
    expect(comps.map(m => m[1])).toEqual(["1", "2", "3", "4", "5", "6", "7", "8", "9"]);
    expect(comps.map(m => parseInt(m[3]))).toEqual(CDUI68_COMPETENCES.map(c => c.heures));
    comps.forEach((m, i) => expect(m[2]).toBe(CDUI68_COMPETENCES[i].intitule));
    // Créneaux de chaque compétence : somme = volume horaire ; jours 1 à 9 de 7 h, jour 10 de 5 h
    const parJour: Record<number, number> = {};
    for (const m of comps) {
      const ligne = f.programme.split("\n").find(l => l.startsWith(`C${m[1]} — `))!;
      const entete = ligne.slice(0, ligne.indexOf(" ; "));
      let total = 0;
      for (const j of entete.matchAll(/jour (\d+), ((?:\d+h\d\d – \d+h\d\d(?: et )?)+)/g)) {
        for (const p of j[2].matchAll(/(\d+)h(\d\d) – (\d+)h(\d\d)/g)) {
          const h = parseInt(p[3]) + parseInt(p[4]) / 60 - parseInt(p[1]) - parseInt(p[2]) / 60;
          total += h;
          parJour[parseInt(j[1])] = (parJour[parseInt(j[1])] || 0) + h;
        }
      }
      expect(total, `C${m[1]}`).toBe(parseInt(m[3]));
    }
    expect(Object.keys(parJour).map(Number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    for (let j = 1; j <= 9; j++) expect(parJour[j], `jour ${j}`).toBe(7);
    expect(parJour[10]).toBe(5);
    const tout = JSON.stringify([f, CDUI68_CONTENT_PACK, CDUI68_EVAL_PACK, CDUI68_VEILLE_PACK]);
    expect(tout).not.toMatch(DISTANCIEL);
    expect(tout).not.toMatch(/undefined/);
    expect(tout).toMatch(/fictif/);
  });

  it("sélection : RNCP42140, RNCP35634 seulement avec « designer UI » / « User Interface », intitulé seul ; autres formations jamais captées", () => {
    expect(isCDUI68Formation(FORMATION_CDUI68.intitule)).toBe(true);
    expect(isCDUI68Formation(FORMATION_CDUI68.intitule, FORMATION_CDUI68.codeRNCP)).toBe(true);
    expect(isCDUI68Formation("Titre professionnel", "RNCP42140")).toBe(true);
    expect(isCDUI68Formation("TP - Concepteur designer User Interface", "")).toBe(true);
    expect(isCDUI68Formation("TP CONCEPTEUR DESIGNER UI")).toBe(true);
    expect(isCDUI68Formation("Concepteur designer UI", "RNCP35634")).toBe(true);
    expect(isCDUI68Formation("TP Concepteur designer User Interface – RNCP35634")).toBe(true);
    for (const [t, c] of [
      ["TP - Employé commercial", "RNCP35634"], ["TP Employé commercial – RNCP35634", ""], ["Infographiste metteur en page", ""],
      ["Designer web", "RNCP37805"], ["Concepteur designer UI", "RS1234"], [FORMATION_LIS13.intitule, ""], ["", ""],
    ] as [string, string][]) {
      expect(isCDUI68Formation(t, c), `${t} / ${c}`).toBe(false);
    }
    expect(isLIS13Formation(FORMATION_CDUI68.intitule, FORMATION_CDUI68.codeRNCP)).toBe(false);
    expect(isRPMSFormation(FORMATION_CDUI68.intitule, FORMATION_CDUI68.codeRNCP)).toBe(false);
    expect(SAMPLE_FORMATIONS.filter(f => isCDUI68Formation(f.intitule, f.codeRNCP)).map(f => f.intitule)).toEqual([FORMATION_CDUI68.intitule]);
  });

  it("10 mises en situation corrigées (C1 à C9 + transverse, grille sur 20) et 9 QCM de 10 questions par compétence au format lettré", () => {
    expect(CDUI68_EXERCICES).toHaveLength(10);
    CDUI68_EXERCICES.forEach((e, i) => {
      expect(e.titre).toMatch(new RegExp(i < 9 ? `^Exercice ${i + 1} — C${i + 1} : ` : "^Exercice 10 — Transverse \\(C1 à C9\\) : "));
      expect(e.points).toBe(20);
      expect(e.reponseAttendue).toMatch(/Grille d'évaluation \(sur 20\)/);
      const pts = [...e.reponseAttendue.matchAll(/— (\d+) pts/g)].reduce((t, m) => t + parseInt(m[1]), 0);
      expect(pts, e.titre).toBe(20);
    });
    expect(CDUI68_QCM_COMPETENCES).toHaveLength(9);
    CDUI68_QCM_COMPETENCES.forEach((q, i) => {
      expect(q.titre).toMatch(new RegExp(`^QCM C${i + 1} — `));
      const { questions, correct } = parseQCM(q.consigne, q.reponseAttendue);
      expect(questions, q.titre).toHaveLength(10);
      questions.forEach(x => {
        expect(x.opts.length, `${q.titre} Q${x.num}`).toBeGreaterThanOrEqual(2);
        expect(correct[x.num], `${q.titre} Q${x.num}`).toBeTruthy();
        expect("ABCD".indexOf(correct[x.num])).toBeLessThan(x.opts.length);
      });
      // Aucune parenthèse dans les énoncés et options (le parseur lit « A) » … « D) »)
      expect(q.consigne.replace(/^\d+\) /gm, "").replace(/\b[A-D]\) /g, "")).not.toMatch(/[()]/);
      expect(new Set(Object.values(correct)).size).toBeGreaterThanOrEqual(3);
    });
  });

  it("évaluations alternées : mise en situation puis QCM, jamais deux QCM à la suite, transverse en dernier", () => {
    const titres = CDUI68_EXERCICES_COMPLETS.map(e => e.titre);
    expect(titres).toHaveLength(19);
    expect(new Set(titres).size).toBe(19);
    const types = titres.map(t => (estQcm(t) ? "Q" : "E"));
    expect(types.join("")).toBe("EQEQEQEQEQEQEQEQEQE");
    expect(titres.filter(t => !estQcm(t))).toEqual(CDUI68_EXERCICES.map(e => e.titre));
    expect(titres.filter(estQcm)).toEqual(CDUI68_QCM_COMPETENCES.map(e => e.titre));
  });

  it("positionnement, cas intermédiaire, évaluation finale blanche conforme à la fiche, veilles et ressources", () => {
    expect(CDUI68_QCM_DEBUT).toHaveLength(10);
    expect(CDUI68_QCM_FIN).toHaveLength(10);
    expect(CDUI68_QCM_DEBUT_EXPLICATIONS).toHaveLength(10);
    for (const q of [...CDUI68_QCM_DEBUT, ...CDUI68_QCM_FIN]) {
      expect(q.options).toHaveLength(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
    }
    expect(new Set(CDUI68_QCM_DEBUT.map(q => q.correctIndex)).size).toBe(4);
    expect(new Set(CDUI68_QCM_FIN.map(q => q.correctIndex)).size).toBe(4);
    expect(CDUI68_EVAL_PACK.exerciceIntermediaire.questions).toHaveLength(4);
    expect(CDUI68_EVAL_PACK.exerciceIntermediaire.titre).toMatch(/CCP1/);
    const fin = CDUI68_EVAL_PACK.evaluationFinale as typeof CDUI68_EVAL_PACK.evaluationFinale & { grille: { critere: string; points: number }[] };
    expect(fin.titre).toMatch(/RNCP42140/);
    expect(fin.exercices).toHaveLength(5);
    expect(fin.exercices.map(e => e.titre).join(" ")).toMatch(/Entretien technique et questionnaire professionnel/);
    expect(fin.exercices.map(e => e.titre).join(" ")).toMatch(/Dossier Professionnel/);
    expect(fin.grille.map(g => g.critere.slice(0, 4))).toEqual(["CCP1", "CCP2", "CCP3", "Entr"]);
    expect(fin.grille.reduce((t, g) => t + g.points, 0)).toBe(100);
    expect(CDUI68_VEILLE_PACK.reglementaire.length).toBeGreaterThanOrEqual(3);
    expect(CDUI68_VEILLE_PACK.metier.length).toBeGreaterThanOrEqual(2);
    expect(CDUI68_VEILLE_PACK.technologique.length).toBeGreaterThanOrEqual(2);
    const veille = JSON.stringify(CDUI68_VEILLE_PACK);
    for (const mot of [/RGAA 4\.1/, /28 juin 2025/, /CNIL/, /RGESN/, /WCAG 2\.2/, /RNCP42140/]) expect(veille).toMatch(mot);
    expect([...CDUI68_VEILLE_PACK.reglementaire, ...CDUI68_VEILLE_PACK.metier, ...CDUI68_VEILLE_PACK.technologique].every(r => /^https:\/\//.test(r.lien) && /^Preuve : .+ Action : /.test(r.exploitation))).toBe(true);
    expect(CDUI68_CONTENT_PACK.besoins.besoinsList).toHaveLength(10);
    expect(CDUI68_VIDEOS.every(v => /youtube\.com\/results\?search_query=/.test(v.url))).toBe(true);
  });

  it("questions ouvertes : 10 au début et 10 à la fin ; groupe de 12 : aucune réponse identique, aucun corrigé recopié", () => {
    expect(CDUI68_QUESTIONS_OUVERTES.debut).toHaveLength(10);
    expect(CDUI68_QUESTIONS_OUVERTES.fin).toHaveLength(10);
    const corriges = [...CDUI68_QUESTIONS_OUVERTES.debut, ...CDUI68_QUESTIONS_OUVERTES.fin].map(q => q.reponseAttendue);
    for (const debut of [true, false]) {
      const copies = noms.map((s, i) => getCDUI68AutoAnswers(s.nom, s.prenom, s.civilite, debut, 10, i));
      for (let q = 0; q < 10; q++) expect(new Set(copies.map(c => c.reponses[q])).size, `${debut ? "début" : "fin"} Q${q + 1}`).toBe(12);
      expect(copies.every(c => c.reponses.every(r => !/\{|\}/.test(r) && !corriges.includes(r)))).toBe(true);
      if (debut) expect(copies.every(c => c.scores.every(sc => sc < 1))).toBe(true);
      else expect(copies.every(c => c.scores.every(sc => sc >= 0.5))).toBe(true);
    }
    expect(getCDUI68AutoAnswers("Martin", "sophie", "Mme", true)).toEqual(getCDUI68AutoAnswers("MARTIN", "Sophie", "Mme", true));
    expect(cdui68Seed("MARTIN", "Sophie")).toBe(cdui68Seed("martin", "SOPHIE"));
  });

  it("mises en situation : 8 copies différentes par exercice, tirées de la bonne banque ; aucune copie pour un QCM", () => {
    CDUI68_EXERCICES.forEach((ex, ei) => {
      const prods = noms.slice(0, 8).map((s, i) => pickCDUI68ExerciceAnswer(FORMATION_CDUI68.intitule, FORMATION_CDUI68.codeRNCP, ei, i, s, ex.titre));
      expect(new Set(prods).size, ex.titre).toBe(8);
      prods.forEach((p, i) => {
        expect(p, `${ex.titre} copie ${i}`).toMatch(MOTS_EXERCICES[ei]);
        expect(p!).not.toMatch(/\{|\}/);
        expect(p!).not.toMatch(DISTANCIEL);
        expect(ex.reponseAttendue).not.toContain(p!);
      });
      const pos = CDUI68_EXERCICES_COMPLETS.indexOf(ex);
      expect(pickCDUI68ExerciceAnswer(FORMATION_CDUI68.intitule, "RNCP42140", pos, 0, noms[0], ex.titre)).toBe(prods[0]);
    });
    expect(pickCDUI68ExerciceAnswer(FORMATION_CDUI68.intitule, "RNCP42140", 1, 0, noms[0], CDUI68_QCM_COMPETENCES[0].titre)).toBeNull();
    expect(pickCDUI68ExerciceAnswer(FORMATION_LIS13.intitule, "", 0, 0, noms[0], "Exercice 1")).toBeNull();
    const avecEnt = pickCDUI68ExerciceAnswer(FORMATION_CDUI68.intitule, "RNCP42140", 0, 0, { ...noms[0], entreprise: "STUDIO TEST" }, CDUI68_EXERCICES[0].titre);
    expect(avecEnt).toMatch(/STUDIO TEST/);
  });

  it("évaluation des besoins : réponses propres à chaque stagiaire, 10 journées en présentiel, 1 050 €", () => {
    const besoins = noms.map((s, i) => getCDUI68EvalBesoins(s, false, i));
    expect(new Set(besoins.map(b => b.objectif)).size).toBe(12);
    expect(new Set(besoins.map(b => b.attentes)).size).toBe(12);
    expect(new Set(besoins.map(b => b.diplome)).size).toBe(12);
    expect(besoins.every(b => !/\{|\}|undefined/.test(Object.values(b).join(" ")))).toBe(true);
    expect(besoins.every(b => /10 journées/.test(b.disponibilites))).toBe(true);
    expect(besoins.every(b => /1 050 €/.test(b.budget))).toBe(true);
    const principaux = noms.map((s, i) => getCDUI68Besoin(s.nom, s.prenom, s.civilite, i));
    expect(new Set(principaux).size).toBe(12);
  });

  it("notes : positionnement ≤ 12/20 et propre à chaque stagiaire, QCM 6 à 10, mises en situation ≤ 5", () => {
    expect(new Set(Array.from({ length: 8 }, (_, i) => cdui68NoteDebutSur20(i))).size).toBe(8);
    for (let i = 0; i < 60; i++) {
      const rep = cdui68ReponsesQcmDebut(CDUI68_QCM_DEBUT, i, "NOM" + i, "Prenom");
      const bonnes = rep.filter((r, qi) => r === CDUI68_QCM_DEBUT[qi].correctIndex).length;
      expect(bonnes).toBe(cdui68BonnesQcmDebut(10, i));
      expect(bonnes).toBeLessThanOrEqual(6);
    }
    for (let ex = 0; ex < CDUI68_EXERCICES_COMPLETS.length; ex++) {
      const q = Array.from({ length: 12 }, (_, i) => cdui68NoteExercice(i, ex, true));
      expect(new Set(q.slice(0, 5)).size).toBe(5);
      expect(Math.min(...q)).toBeGreaterThanOrEqual(6);
      expect(Math.max(...q)).toBeLessThanOrEqual(10);
      expect(Math.max(...Array.from({ length: 12 }, (_, i) => cdui68NoteExercice(i, ex, false)))).toBeLessThanOrEqual(5);
    }
  });
});

describe("TP Concepteur designer UI – RNCP42140 – 68 h — câblage", () => {
  it("support de cours : 3 chapitres (un par CCP), quiz, cas pratique et grille d'auto-évaluation, préparation de l'examen", async () => {
    const { getCourseChapters, getYoutubeVideos } = await import("@/lib/courseContent");
    const { getCdui68Chapters } = await import("@/lib/courseContentCdui68");
    const { getLissage13hChapters } = await import("@/lib/courseContentLissage13h");
    const chapitres = getCdui68Chapters();
    expect(chapitres).toHaveLength(3);
    chapitres.forEach((c, i) => {
      expect(c.title).toMatch(new RegExp(`^Chapitre ${i + 1} – .+\\(CCP${i + 1} – C\\d.*\\)$`));
      expect(c.sections.length, c.title).toBeGreaterThanOrEqual(8);
      expect(c.sections.every(s => s.title && s.content && !s.content.includes("${") && !/undefined/.test(s.content)), c.title).toBe(true);
      expect(c.sections.every(s => s.title.startsWith(`${i + 1}.`)), c.title).toBe(true);
      expect(c.sections.some(s => /quiz/i.test(s.title)), c.title).toBe(true);
      expect(c.sections.some(s => /cas pratique/i.test(s.title)), c.title).toBe(true);
      expect(c.sections.some(s => /auto-évaluation/i.test(s.title)), c.title).toBe(true);
    });
    expect(chapitres[2].sections.some(s => /examen/i.test(s.title))).toBe(true);
    const html = chapitres.reduce((t, c) => t + c.sections.reduce((u, s) => u + s.content.length, 0), 0);
    expect(html).toBeGreaterThanOrEqual(400_000);
    expect(html).toBeLessThanOrEqual(470_000);
    const texte = JSON.stringify(chapitres);
    expect(texte).toMatch(/fictif/);
    expect(texte).toMatch(/Fromagerie Belcourt/);
    expect(texte).not.toMatch(/Google Meet|connexion internet/i);
    expect(getCourseChapters(FORMATION_CDUI68.intitule)).toEqual(chapitres);
    expect(getCourseChapters(FORMATION_CDUI68.intitule, "presentiel")).toEqual(chapitres);
    expect(getCourseChapters(FORMATION_LIS13.intitule)).toEqual(getLissage13hChapters());
    expect(getCourseChapters("Infographiste metteur en page")).not.toEqual(chapitres);
    expect(getYoutubeVideos(FORMATION_CDUI68.intitule)).toBe(CDUI68_VIDEOS);
  }, 60_000);

  it("évaluation : contenu du preset (exercices alternés, C1 à C9) ; les autres formations gardent le leur", { timeout: 60_000 }, async () => {
    const { getEvalContent, hasEvalContentDedie } = await import("@/lib/evalContent");
    const ev = getEvalContent(FORMATION_CDUI68.intitule);
    expect(ev.exercices.map(e => e.titre)).toEqual(CDUI68_EXERCICES_COMPLETS.map(e => e.titre));
    expect(ev.qcmPositionnement).toEqual(CDUI68_QCM_DEBUT);
    expect(ev.qcmFinal).toEqual(CDUI68_QCM_FIN);
    expect(ev.competences).toHaveLength(9);
    expect(hasEvalContentDedie(FORMATION_CDUI68.intitule)).toBe(true);
    for (const f of SAMPLE_FORMATIONS.filter(x => !isCDUI68Formation(x.intitule, x.codeRNCP))) {
      expect(getEvalContent(f.intitule).qcmPositionnement, f.intitule).not.toEqual(CDUI68_QCM_DEBUT);
    }
  });

  const org: OrganismeInfo = { ...ALLYS_ORG, telephone: "01 00 00 00 00", email: "contact@organisme-test.fr" };
  // Session passée : les exercices ne sont remplis qu'une fois la journée réalisée.
  const formationDossier = { ...FORMATION_CDUI68, formateur: "Formateur TEST", dateDebut: "2026-06-01", dateFin: "2026-06-12" };
  const stagiaires: StagiaireInfo[] = [
    { civilite: "Mme", nom: "ALPHA", prenom: "Claire", email: "claire.alpha@exemple.fr", telephone: "06 10 20 30 40", entreprise: "", poste: "Demandeuse d'emploi", dateNaissance: "1995-04-12", financeur: "Personnel" } as StagiaireInfo,
    { civilite: "M.", nom: "BRAVO", prenom: "Yanis", email: "yanis.bravo@exemple.fr", telephone: "06 11 21 31 41", entreprise: "", poste: "Étudiant", dateNaissance: "2001-09-03", financeur: "Personnel" } as StagiaireInfo,
    { civilite: "Mme", nom: "CHARLIE", prenom: "Nora", email: "nora.charlie@exemple.fr", telephone: "06 12 22 32 42", entreprise: "", poste: "Reconversion", dateNaissance: "1988-01-27", financeur: "Personnel" } as StagiaireInfo,
  ];

  it("documents d'exercices : jour 1 mise en situation, jour 2 QCM, copies propres à chaque stagiaire", async () => {
    const { generateDocumentById } = await import("@/lib/documentGenerator");
    seedCDUI68AICaches(formationDossier);
    for (const exerciceIdx of [0, 1]) {
      const ex = CDUI68_EXERCICES_COMPLETS[exerciceIdx];
      const textes = stagiaires.map((s, si) => {
        const txt = generateDocumentById(`ex_${si}`, "exercices_stagiaire", { fi: 0, stagiaireIdx: si, exerciceIdx }, org, formationDossier, stagiaires).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
        expect(txt).not.toMatch(/undefined/);
        expect(txt).not.toMatch(DISTANCIEL);
        expect(txt, `exercice ${exerciceIdx}`).toContain(ex.titre);
        if (!estQcm(ex.titre)) {
          const prod = pickCDUI68ExerciceAnswer(formationDossier.intitule, formationDossier.codeRNCP, exerciceIdx, si, s, ex.titre)!;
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
    seedCDUI68AICaches(f);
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
