/**
 * Plan des pièces de l'espace IZILearn, par catégorie et par apprenant.
 * Pièces « à remettre » (programme, convocation, convention / contrat, CGV, RI,
 * livret d'accueil, support de cours) : générateurs existants du dossier Qualiopi.
 * Remplissage Qualiopi par défaut ; les réponses et preuves IZILearn priment.
 */
import type { FormationInfo, OrganismeInfo, StagiaireInfo } from "@/types/qualiopi";
import { getFicheFC, ficheToReferentiel } from "@/lib/franceCompetences";
import { generateDocumentById } from "@/lib/documentGenerator";
import { adaptHtmlToTypeAction } from "@/lib/adaptTypeAction";
import type { IzPayload } from "./types";
import { estDistanciel, versFormation, versOrganisme, versStagiaires } from "./mapping";
import * as T from "./trames";
import { hasRecordedQuiz, hasRecordedResponses } from "./responses";
import { mailHtml, mailsModeles, type MailModele } from "./mails";
import { genCerfaApprentissagePdf } from "@/lib/cerfaApprentissage";
import { appliquerRevision, developperLivret } from "./presentation";
import { definirPlateforme, marque } from "./plateforme";
import { documentsGenerateur, generateurDedie } from "./generateurs";
import { agendaEnLigne } from "@/lib/agendaFormation";
import { pbncBlocsParcours, pbncDateEvaluation } from "@/lib/pbncEvaluations";
import { pbncDateRemise } from "@/lib/pbncLivrables";
import { genGrilleBesoinsBarberRS7121, isBarberRS7121 } from "./besoinsRS7121";

export type CategorieKey =
  | "programme" | "besoins" | "positionnement" | "convocation" | "convention" | "cgv" | "ri"
  | "cerfa" | "livret" | "support" | "exercices" | "examen_final" | "examen_certif" | "evaluation_bloc" | "emargement" | "connexion" | "bilan_chaud" | "bilan_froid" | "certificat" | "mails" | "vae" | "bdc" | "agenda";

export interface Categorie { key: CategorieKey; label: string; dossier: string; aide: string }

export const CATEGORIES: Categorie[] = [
  { key: "agenda", label: "IND 17 — Agenda en ligne", dossier: "Critere_4/Indicateur_17", aide: "Planning prévisionnel de la formation en ligne." },
  { key: "programme", label: "Programme", dossier: "01_Programme", aide: "Programme de formation (indicateur 1)." },
  { key: "besoins", label: "Évaluation des besoins", dossier: "02_Evaluation_des_besoins", aide: "Évaluation personnalisée ; réponses IZILearn conservées lorsqu'elles existent." },
  { key: "positionnement", label: "Test de positionnement (début)", dossier: "03_Test_de_positionnement", aide: "Test rempli par Génie Qualiopi, comme dans le dossier Qualiopi." },
  { key: "convocation", label: "Convocation", dossier: "04_Convocation", aide: "Convocation de l'apprenant à la session." },
  { key: "convention", label: "Convention ou contrat", dossier: "05_Convention_Contrat", aide: "Convention si l'apprenant est rattaché à une entreprise, contrat de formation sinon (CFA : convention de formation par apprentissage)." },
  { key: "cerfa", label: "CERFA apprentissage", dossier: "05_CERFA_Apprentissage", aide: "CERFA 10103*14 rempli et signé (CFA : formation en apprentissage ou organisme avec code UAI)." },
  { key: "cgv", label: "CGV", dossier: "06_CGV", aide: "Conditions générales de vente." },
  { key: "ri", label: "Règlement intérieur", dossier: "07_Reglement_interieur", aide: "Règlement intérieur applicable aux apprenants." },
  { key: "livret", label: "Livret d'accueil", dossier: "08_Livret_d_accueil", aide: "Livret d'accueil de l'apprenant." },
  { key: "support", label: "Support de cours", dossier: "09_Support_de_cours", aide: "Support de cours de la formation." },
  { key: "exercices", label: "Exercices pratiques", dossier: "10_Exercices_pratiques", aide: "CFA : un exercice par semaine. Formation courte (≤ 12 jours) : un par jour. Formation longue : un par semaine." },
  { key: "examen_final", label: "Examen final", dossier: "10_Examen_final", aide: "Évaluation de fin de formation ; résultats IZILearn enregistrés, sinon examen à compléter." },
  { key: "examen_certif", label: "Session d'examen (certificateur)", dossier: "10_Session_d_examen", aide: "Comme dans l'Automatisation EDOF : RS7650 EYES PERFECT / RS7121 TOUPIE MakeUp, documents officiels du certificateur ; RS7302 / RS6861, documents construits sur la fiche France Compétences. Rendus de chaque stagiaire, PV de la session signé par le jury." },
  { key: "evaluation_bloc", label: "Évaluations par bloc (RNCP)", dossier: "10_Evaluations_par_bloc", aide: "Product Builder No-Code RNCP41480 : mise en situation professionnelle de chaque bloc selon le référentiel (dossier, soutenance, grille des critères), synthèse des 4 blocs pour le titre complet. Copie propre à chaque apprenant ; grille vierge tant que la soutenance n'a pas eu lieu." },
  { key: "emargement", label: "Feuille d'émargement", dossier: "11_Emargement", aide: "Demi-journées réelles de la session, signatures IZILearn horodatées." },
  { key: "connexion", label: "Temps de connexion", dossier: "11_Temps_de_connexion", aide: "Connexions Meet et e-learning relevées par IZILearn (formation à distance)." },
  { key: "bilan_chaud", label: "Bilan à chaud", dossier: "12_Bilan_a_chaud", aide: "Questionnaire de fin de formation." },
  { key: "bilan_froid", label: "Bilan à froid", dossier: "13_Bilan_a_froid", aide: "Enquête à 3 mois." },
  { key: "certificat", label: "Certificat de réalisation", dossier: "13_Certificat_de_realisation", aide: "Certificat de réalisation de l'action, comme dans Qualiopi." },
  { key: "mails", label: "Mails", dossier: "14_Mails", aide: "Mêmes scénarios que la partie Qualiopi, en modèles à envoyer avec leur date prévue." },
  { key: "vae", label: "Dossier VAE", dossier: "Dossier_VAE", aide: "Pièces du générateur VAE, une série par candidat." },
  { key: "bdc", label: "Dossier bilan de compétences", dossier: "Dossier_Bilan_de_competences", aide: "Pièces du générateur bilan de compétences, une série par bénéficiaire." },
];

export type Source = "izilearn" | "trame" | "document" | "modele";

export interface Piece {
  id: string;
  categorie: CategorieKey;
  titre: string;
  apprenantIdx: number | null;
  source: Source;
  fichier: string;          // nom sans extension
  mail?: MailModele;
  /** Pièce PDF native (CERFA officiel, documents du certificateur) : générée depuis le contexte signé. */
  pdf?: (cx: Contexte) => Promise<Blob>;
  /** Extension du fichier natif quand ce n'est pas un PDF (grille Excel du jury RS7121). */
  extension?: "xlsx";
  /** Longs tableaux autorisés à se couper entre deux pages (générateurs VAE / BC). */
  tablesFluides?: boolean;
  rendre: () => string;     // HTML complet
}

export interface Contexte {
  p: IzPayload;
  o: OrganismeInfo;
  f: FormationInfo;
  stagiaires: StagiaireInfo[];
}

export function contexte(p: IzPayload, dateMaj?: string): Contexte {
  definirPlateforme(p.source?.app);
  const o = versOrganisme(p);
  if (dateMaj && /^\d{4}-\d{2}-\d{2}$/.test(dateMaj) && !Number.isNaN(new Date(`${dateMaj}T12:00:00`).getTime())) o.dateMaj = dateMaj;
  const f = versFormation(p);
  const fiche = getFicheFC(f.codeRNCP);
  if (fiche && !f.referentiel?.code) f.referentiel = ficheToReferentiel(fiche);
  return { p, o, f, stagiaires: versStagiaires(p) };
}

const slug = (v: string) => v.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\w]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 80);
export const dossierApprenant = (s: StagiaireInfo) => slug(`${s.nom}_${s.prenom}`.toUpperCase());

/** Gabarits du générateur par type d'action. */
function gabarits(type: IzPayload["formation"]["typeAction"]) {
  const cfa = type === "apprentissage";
  const vae = type === "vae";
  const bc = type === "bilans-competences";
  return {
    programme: vae ? { t: "vae_programme_accompagnement" } : bc ? { t: "bdc_nt_programme_phases" } : { t: "programme_formation", params: { fi: 0, ...(cfa ? { isCFA: true } : {}) } },
    convocation: cfa ? "convocation_cfa" : "convocation_stagiaire",
    convention: (entreprise: boolean) => cfa ? "convention_formation_cfa" : entreprise ? "convention_formation_tripartite" : "contrat_formation_pro_stagiaire",
    cgv: vae ? "vae_cgv" : cfa ? "cgv_cfa" : "cgv_stagiaire",
    ri: vae ? "vae_reglement_interieur" : cfa ? "reglement_interieur_cfa_v2" : "reglement_interieur_stagiaire",
    livret: vae ? { t: "vae_livret_accueil", parApprenant: false } : cfa ? { t: "livret_accueil_cfa_v2", parApprenant: true } : { t: "livret_accueil", parApprenant: false },
    support: cfa ? "support_cours_cfa" : "support_cours_ref",
    positionnement: cfa ? "test_cfa_stagiaire" : "test_positionnement_debut_stagiaire",
  };
}

/** CFA : formation en apprentissage, ou organisme déclaré CFA (code UAI renseigné). */
export function estCFA(p: IzPayload): boolean {
  return p.formation.typeAction === "apprentissage" || !!(p.organisme.uai || "").trim();
}

export function planPieces(cx: Contexte): Piece[] {
  const dedie = generateurDedie(cx.p);
  return finaliser(dedie ? piecesGenerateur(cx, dedie) : piecesActionFormation(cx), cx);
}

/** VAE / bilan de compétences : pièces des générateurs dédiés, par apprenant. En VAE, la feuille d'émargement
 *  de l'action de formation (créneaux et signatures IZILearn) s'ajoute pour chaque candidat. */
function piecesGenerateur(cx: Contexte, g: "vae" | "bdc"): Piece[] {
  return cx.stagiaires.flatMap((s, i) => {
    const out: Piece[] = documentsGenerateur(cx, i, g).map((d) => ({
      id: `${g}_${i}_${d.id}`, categorie: g, titre: `${d.titre} — ${`${s.prenom} ${s.nom}`.trim()}`, apprenantIdx: i,
      source: "document" as const, fichier: d.fichier, rendre: d.rendre, tablesFluides: d.tablesFluides,
    }));
    if (g === "vae") out.push(pieceEmargement(cx, i));
    return out;
  });
}

/** Feuille d'émargement d'un apprenant : même document que pour les actions de formation. */
export function pieceEmargement(cx: Contexte, i: number): Piece {
  const { p, o, f, stagiaires } = cx;
  const s = stagiaires[i], a = p.apprenants[i];
  return {
    id: `emargement_${i}`, categorie: "emargement", titre: `Feuille d'émargement — ${`${s.prenom} ${s.nom}`.trim()}`, apprenantIdx: i,
    source: a.signatures.length ? "izilearn" : "document", fichier: `EMARGEMENT_${dossierApprenant(s)}`,
    rendre: () => T.emargement({ p, o, f, s, a }).html,
  };
}

/** Évaluation des besoins IZILearn (EDOF) : financement CPF automatique, hors CFA (OPCO de l'apprentissage). */
export function stagiairesCPF<T extends { financeur?: string }>(stagiaires: T[], typeAction?: string): T[] {
  if (/cfa|apprentissage/i.test(typeAction || "")) return stagiaires;
  return stagiaires.map((s) => ({ ...s, financeur: "CPF" }));
}

/** Actions de formation et CFA. */
function piecesActionFormation(cx: Contexte): Piece[] {
  const { p, o, f, stagiaires } = cx;
  const g = gabarits(p.formation.typeAction);
  const out: Piece[] = [];
  const gen = (key: string, template: string, params: Record<string, unknown> = {}) => () =>
    adaptHtmlToTypeAction(generateDocumentById(key, template, params, o, f, /besoins/.test(template) ? stagiairesCPF(stagiaires, f.typeAction) : stagiaires), f.typeAction);
  const nomF = slug(f.intitule).toUpperCase();

  // Pièces de session
  out.push({ id: "programme", categorie: "programme", titre: `Programme — ${f.intitule}`, apprenantIdx: null, source: "document", fichier: `PROGRAMME_${nomF}`, rendre: gen("programme", g.programme.t, g.programme.params) });
  if (!g.livret.parApprenant) out.push({ id: "livret", categorie: "livret", titre: "Livret d'accueil", apprenantIdx: null, source: "document", fichier: "LIVRET_D_ACCUEIL", rendre: gen("livret", g.livret.t) });
  out.push({ id: "support", categorie: "support", titre: `Support de cours — ${f.intitule}`, apprenantIdx: null, source: "document", fichier: `SUPPORT_DE_COURS_${nomF}`, rendre: gen("support", g.support, { fi: 0 }) });

  const distanciel = estDistanciel(p);
  const mixte = /hybride|mixte/i.test(p.session.modalite || "");

  p.apprenants.forEach((a, i) => {
    const s = stagiaires[i];
    const nom = `${s.prenom} ${s.nom}`.trim();
    const suffixe = dossierApprenant(s);
    const c: T.Ctx = { p, o, f, s, a };
    const par = (categorie: CategorieKey, titre: string, fichier: string, source: Source, rendre: () => string, extra: { id?: string; mail?: MailModele } = {}) =>
      out.push({ id: `${categorie}_${i}${extra.id ? `_${extra.id}` : ""}`, categorie, titre: `${titre} — ${nom}`, apprenantIdx: i, source, fichier: `${fichier}_${suffixe}`, rendre, mail: extra.mail });
    if (agendaEnLigne(f)) par("agenda", "CT4 - IND 17 AGENDA DE FORMATION EN LIGNE", "CT4_IND17_AGENDA", "document", gen(`agenda_${i}`, "agenda_formation", { stagiaireIdx: i }));

    // Toujours le document Qualiopi complet ; les réponses réellement enregistrées
    // dans IZILearn remplacent les réponses générées question par question.
    const besoins = hasRecordedResponses(a.besoins) || hasRecordedResponses(a.besoinsEntreprise);
    // Barber RS7121 : grille d'analyse des besoins de l'organisme (parties 1 à 7), propre à chaque stagiaire.
    if (isBarberRS7121(f)) par("besoins", "Grille d'analyse des besoins", "EVALUATION_DES_BESOINS", "document",
      () => genGrilleBesoinsBarberRS7121(o, f, stagiairesCPF(stagiaires, f.typeAction), i));
    else par("besoins", "Évaluation des besoins", "EVALUATION_DES_BESOINS", besoins ? "izilearn" : "document",
      gen(`besoins_${i}`, "trame_eval_besoins_combine", {
        stagiaireIdx: i,
        reponsesApprenant: a.besoins?.reponses,
        reponsesEntreprise: a.besoinsEntreprise?.reponses,
        // Question 5 (handicap) : toujours « Non » dans l'espace IZILearn.
        handicapNon: true,
      }));
    // Test de positionnement : toujours celui de Génie Qualiopi (questions, réponses,
    // note et appréciation), les résultats IZILearn ne le remplacent pas.
    par("positionnement", "Test de positionnement", "TEST_DE_POSITIONNEMENT_DEBUT", "document",
      gen(`positionnement_${i}`, g.positionnement, { fi: 0, stagiaireIdx: i, phase: "debut" }));
    par("convocation", "Convocation", "CONVOCATION", "document", gen(`convocation_${i}`, g.convocation, { stagiaireIdx: i }));
    const entreprise = !!s.entreprise;
    par("convention", p.formation.typeAction === "apprentissage" ? "Convention de formation par apprentissage" : entreprise ? "Convention de formation" : "Contrat de formation",
      entreprise || p.formation.typeAction === "apprentissage" ? "CONVENTION" : "CONTRAT", "document", gen(`convention_${i}`, g.convention(entreprise), { stagiaireIdx: i }));
    if (estCFA(p)) out.push({
      id: `cerfa_${i}`, categorie: "cerfa", titre: `CERFA 10103*14 Contrat d'apprentissage — ${nom}`, apprenantIdx: i, source: "document",
      fichier: `CERFA_APPRENTISSAGE_${suffixe}`, rendre: () => "",
      pdf: (signe) => genCerfaApprentissagePdf(signe.o, signe.f, signe.stagiaires[i], { uai: signe.p.organisme.uai }),
    });
    par("cgv", "CGV", "CGV", "document", gen(`cgv_${i}`, g.cgv, { stagiaireIdx: i }));
    par("ri", "Règlement intérieur", "REGLEMENT_INTERIEUR", "document", gen(`ri_${i}`, g.ri, { stagiaireIdx: i }));
    if (g.livret.parApprenant) par("livret", "Livret d'accueil", "LIVRET_D_ACCUEIL", "document", gen(`livret_${i}`, g.livret.t, { stagiaireIdx: i }));

    const unites = T.unitesExercices(p, s, f);
    unites.forEach((u, k) => {
      const passe = u.fin.getTime() < new Date().setHours(0, 0, 0, 0);
      par("exercices", `QCM ${k + 1} (${u.type === "jour" ? "jour" : "semaine"} ${k + 1})`, `QCM_${String(k + 1).padStart(2, "0")}`, passe ? "document" : "trame",
        () => T.qcmPeriodique(c, u, k, unites.length, passe), { id: `ex${k}` });
    });

    const finSession = new Date(`${p.session.dateFin}T00:00:00`);
    const termine = finSession.getTime() < new Date().setHours(0, 0, 0, 0);
    const examen = (a.examenFinal || []).some(hasRecordedQuiz);
    par("examen_final", "Examen final", "EXAMEN_FINAL", examen ? "izilearn" : termine ? "document" : "trame", () => T.examenFinal(c).html);
    // Product Builder No-Code (RNCP41480) : évaluation de chaque bloc du parcours, synthèse pour le titre complet.
    const blocsPbnc = pbncBlocsParcours(f);
    const aujourdhui = new Date().setHours(0, 0, 0, 0);
    blocsPbnc.forEach((b) => {
      const date = pbncDateEvaluation(s, f, b);
      const remise = pbncDateRemise(s, f, b);
      par("evaluation_bloc", `Livrables attendus du bloc ${b} (RNCP41480BC0${b})`, `LIVRABLES_BLOC_${b}`, remise && remise.getTime() < aujourdhui ? "document" : "trame",
        gen(`pbnc_livrables${b}_${i}`, "pbnc_livrables", { stagiaireIdx: i, bloc: b }), { id: `l${b}` });
      par("evaluation_bloc", `Évaluation du bloc ${b} (RNCP41480BC0${b})`, `EVALUATION_BLOC_${b}`, date && date.getTime() < aujourdhui ? "document" : "trame",
        gen(`pbnc_bloc${b}_${i}`, "pbnc_evaluation_bloc", { stagiaireIdx: i, bloc: b }), { id: `b${b}` });
    });
    if (blocsPbnc.length === 4) {
      const date = pbncDateEvaluation(s, f, 4);
      par("evaluation_bloc", "Synthèse des évaluations du titre RNCP41480", "SYNTHESE_TITRE_RNCP41480", date && date.getTime() < aujourdhui ? "document" : "trame",
        gen(`pbnc_synthese_${i}`, "pbnc_synthese_titre", { stagiaireIdx: i }), { id: "titre" });
    }
    if (!distanciel || mixte) par("emargement", "Feuille d'émargement", "EMARGEMENT", a.signatures.length ? "izilearn" : "document", () => T.emargement(c).html);
    if (distanciel || mixte) par("connexion", "Temps de connexion", "TEMPS_DE_CONNEXION", a.connexions.length ? "izilearn" : "document", () => T.tempsConnexion(c).html);
    const suivi = new Date(finSession);
    suivi.setMonth(suivi.getMonth() + 3);
    const suiviEchu = suivi.getTime() < new Date().setHours(0, 0, 0, 0);
    const chaud = hasRecordedResponses(a.bilanChaud);
    const froid = hasRecordedResponses(a.bilanFroid);
    par("bilan_chaud", "Bilan à chaud", "BILAN_A_CHAUD", chaud ? "izilearn" : termine ? "document" : "trame",
      chaud || !termine ? () => T.bilanChaud(c).html : gen(`bilan_chaud_${i}`, "bilan_chaud_stagiaire", { stagiaireIdx: i }));
    par("bilan_froid", "Bilan à froid", "BILAN_A_FROID", froid ? "izilearn" : suiviEchu ? "document" : "trame",
      froid || !suiviEchu ? () => T.bilanFroid(c).html : gen(`bilan_froid_${i}`, "bilan_froid_stagiaire", { stagiaireIdx: i }));
    const tc = p.formation.typeAction === "apprentissage" ? "certificat_realisation_cfa" : p.formation.typeAction === "vae" ? "vae_certificat_realisation" : "certificat_realisation_stagiaire";
    // Format A4 portrait standard (le gabarit Qualiopi impose un grand format 280x430).
    const certif = gen(`certificat_${i}`, tc, { stagiaireIdx: i, fi: 0 });
    par("certificat", "Certificat de réalisation", "CERTIFICAT_DE_REALISATION", "document", () => certif().replace(/<meta\s+name=["']pdf-page-size["'][^>]*>/gi, ""));

    mailsModeles(o, f, s).forEach((m, k) => {
      const stamp = `${m.dateEnvoi.getFullYear()}-${String(m.dateEnvoi.getMonth() + 1).padStart(2, "0")}-${String(m.dateEnvoi.getDate()).padStart(2, "0")}`;
      par("mails", m.titre, `${stamp}_${slug(m.titre).toUpperCase()}`, "modele", () => mailHtml(m, o), { id: `m${k}`, mail: m });
    });
  });
  return out;
}

function finaliser(out: Piece[], cx: Contexte): Piece[] {
  const { o } = cx;
  return out.map((piece) => {
    const rendre = piece.rendre;
    // Textes écrits pour IZILearn : nom de la plateforme reliée (CRM LMS…).
    const mail = piece.mail && { ...piece.mail, corpsHtml: marque(piece.mail.corpsHtml) };
    return piece.pdf ? piece : { ...piece, mail, rendre: () => marque(appliquerRevision(piece.categorie === "livret" ? developperLivret(rendre(), cx) : rendre(), o)) };
  });
}
