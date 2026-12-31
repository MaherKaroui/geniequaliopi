import type { CourseChapter } from "../courseContent";
import { SECTIONS_2_A } from "./chapitre2_a";
import { SECTIONS_2_B } from "./chapitre2_b";

/** Support « TP Concepteur designer UI – RNCP42140 – 68 h » (ALLYS) — chapitre 2 (CCP2 / RNCP42140BC02). */
export const CDUI68_CHAPITRE_2: CourseChapter = {
  title: "Chapitre 2 – Contribuer à la gestion et au suivi d'un projet de communication numérique (CCP2 – C5 et C6)",
  description:
    "CCP2 / bloc RNCP42140BC02 – Contribuer à la gestion et au suivi d'un projet de communication numérique (14 h, jours 5 à 7). C5 Mettre en œuvre une stratégie webmarketing (8 h) ; C6 Assurer une veille professionnelle et développer les compétences collectives de son équipe (6 h) ; quiz du chapitre corrigé, cas pratique corrigé avec barème et grille d'auto-évaluation du CCP2.",
  sections: [...SECTIONS_2_A, ...SECTIONS_2_B],
};
