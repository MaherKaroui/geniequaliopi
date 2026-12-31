import type { CourseChapter } from "../courseContent";
import { SECTIONS_1_A } from "./chapitre1_a";
import { SECTIONS_1_B } from "./chapitre1_b";
import { SECTIONS_1_C } from "./chapitre1_c";
import { SECTIONS_1_D } from "./chapitre1_d";

/** Support « TP Concepteur designer UI – RNCP42140 – 68 h » (ALLYS) — chapitre 1 (CCP1 / RNCP42140BC01). */
export const CDUI68_CHAPITRE_1: CourseChapter = {
  title: "Chapitre 1 – Concevoir les éléments graphiques d'une interface et de supports de communication (CCP1 – C1 à C4)",
  description:
    "CCP1 / bloc RNCP42140BC01 – Concevoir les éléments graphiques d'une interface et de supports de communication (30 h, jours 1 à 5). Présentation de la formation, du titre professionnel, de l'examen et du fil rouge ; C1 Réaliser des illustrations, des graphismes et des visuels (8 h) ; C2 Concevoir des interfaces graphiques et des prototypes (9 h) ; C3 Réaliser une animation pour différents supports de diffusion (6 h) ; C4 Créer des supports de communication (7 h) ; quiz du chapitre corrigé, cas pratique corrigé avec barème et grille d'auto-évaluation du CCP1.",
  sections: [...SECTIONS_1_A, ...SECTIONS_1_B, ...SECTIONS_1_C, ...SECTIONS_1_D],
};
