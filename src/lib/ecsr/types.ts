/**
 * Exercices CFA du TP Enseignant de la conduite et de la sécurité routière (IND 11).
 * Chaque matière du référentiel a 5 exercices : mise en situation pratique (1, 3, 5) et QCM de
 * 10 questions (2, 4). Les copies et les cases cochées varient d'un apprenti à l'autre.
 *
 * Variables autorisées dans les textes de copie : {eleve} (élève fictif suivi par l'apprenti),
 * {ae} (auto-école d'accueil de l'apprenti), {prenom} (prénom de l'apprenti).
 */

/** Clé d'une illustration de `visuels.ts`. */
export type ECSRVisuelKey =
  | "intersection"
  | "panneaux"
  | "doubleCommande"
  | "scenarioSeance"
  | "salleCollective"
  | "grilleEvaluation"
  | "livretREMC"
  | "rendezVousPedagogique"
  | "stressApprenant"
  | "carrefourGiratoire"
  | "cahierDesCharges"
  | "atelierScolaire"
  | "autoEvaluation";

export interface ECSRPratique {
  /** Titre court de la mise en situation. */
  titre: string;
  /** Contexte remis à l'apprenti (2 à 4 phrases, situation d'auto-école réaliste). */
  contexte: string;
  /** Travail demandé : liste numérotée de 3 à 5 consignes. */
  consignes: string[];
  /** Illustration du document de travail (facultative). */
  visuel?: ECSRVisuelKey;
  /** Légende du document illustré, propre à cette mise en situation. */
  legendeVisuel?: string;
  /**
   * Copie de l'apprenti, à la première personne : une entrée par consigne, 3 variantes rédigées
   * différemment (contenu juste, détails et formulations différents). L'apprenti en reçoit une.
   */
  copie: [string, string, string][];
  /** Corrigé type : éléments attendus (4 à 7 puces). */
  corrige: string[];
}

export interface ECSRQuestion {
  question: string;
  /** 4 propositions, une seule juste. */
  options: [string, string, string, string];
  /** Index (0 à 3) de la bonne réponse. */
  bonne: 0 | 1 | 2 | 3;
  /** Explication courte du corrigé. */
  explication: string;
  /** La question porte sur l'illustration indiquée (affichée au-dessus du QCM). */
  visuel?: ECSRVisuelKey;
}

export interface ECSRMatiereExercices {
  /** Doit être exactement le libellé `competence` de la matière dans rncpData.ts (RNCP35329). */
  matiere: string;
  /** Exercices 1, 3 et 5. */
  pratiques: [ECSRPratique, ECSRPratique, ECSRPratique];
  /** Exercices 2 et 4 : 10 questions chacun. */
  qcm: [ECSRQuestion[], ECSRQuestion[]];
}
