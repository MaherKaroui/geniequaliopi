import type { CourseChapter } from "../courseContent";
import { SECTIONS_3_A } from "./chapitre3_a";
import { SECTIONS_3_B } from "./chapitre3_b";
import { SECTIONS_3_C } from "./chapitre3_c";

/** Support « TP Concepteur designer UI – RNCP42140 – 68 h » (ALLYS) — chapitre 3 (CCP3 / RNCP42140BC03). */
export const CDUI68_CHAPITRE_3: CourseChapter = {
  title: "Chapitre 3 – Réaliser, améliorer et animer des sites web (CCP3 – C7 à C9)",
  description:
    "CCP3 / bloc RNCP42140BC03 – Réaliser, améliorer et animer des sites web (24 h, jours 7 à 10). C7 Intégrer des pages web (10 h) ; C8 Adapter des systèmes de gestion de contenus (7 h) ; C9 Optimiser en continu un site web ou une interface (7 h) ; quiz du chapitre corrigé, cas pratique corrigé avec barème, grille d'auto-évaluation du CCP3 et préparation de l'examen (Dossier Professionnel, présentation du projet, entretien technique).",
  sections: [...SECTIONS_3_A, ...SECTIONS_3_B, ...SECTIONS_3_C],
};
