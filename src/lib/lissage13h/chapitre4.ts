import type { CourseChapter } from "../courseContent";
import { SECTIONS_4_A } from "./chapitre4_a";
import { SECTIONS_4_B } from "./chapitre4_b";
import { SECTIONS_4_C } from "./chapitre4_c";

/** Support de cours « Réaliser un lissage brésilien » – 13 h (SYA HAIR) — chapitre 4 (Module 4). */
export const LIS13_CHAPITRE_4: CourseChapter = {
  title: "Chapitre 4 – Finitions, conseils d'entretien, suivi, traçabilité et gestion des incidents (Module 4 – C4)",
  description:
    "Module 4 – Finitions, conseils d'entretien, suivi, traçabilité, gestion des incidents et évaluation finale (3 h, jour 2 de 13h30 à 16h30). Finitions et mise en forme, conseils d'entretien à domicile selon le produit, suivi et prochain rendez-vous, fiche cliente et traçabilité, conduite à tenir en cas d'irritation, de gêne respiratoire ou de brûlure, cosmétovigilance, préparation à l'évaluation finale pratique sur modèle.",
  sections: [...SECTIONS_4_A, ...SECTIONS_4_B, ...SECTIONS_4_C],
};
