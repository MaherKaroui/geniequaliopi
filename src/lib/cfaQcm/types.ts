/**
 * QCM des exercices CFA (IND 11) alternant mises en situation et QCM : exercices 1, 3, 5 de chaque
 * matière = mise en situation (contenu du preset), exercices 2 et 4 = QCM de 10 questions.
 */
export interface CFAQuestion {
  /** Énoncé. */
  q: string;
  /** 4 propositions, une seule juste (pas de « toutes les réponses » : l'ordre est mélangé par apprenti). */
  o: [string, string, string, string];
  /** Index (0 à 3) de la bonne réponse dans `o`. */
  r: 0 | 1 | 2 | 3;
  /** Explication courte du corrigé (une phrase). */
  e: string;
}

export interface CFAQcmMatiere {
  /** Exactement le libellé `competence` de la matière dans rncpData.ts. */
  matiere: string;
  /** Exercice 2 puis exercice 4 : 10 questions chacun, sans doublon entre les deux. */
  qcm: [CFAQuestion[], CFAQuestion[]];
}
