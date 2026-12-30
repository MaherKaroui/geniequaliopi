import type { CourseChapter } from "../courseContent";
import { SECTIONS_6_A } from "./chapitre6_a";
import { SECTIONS_6_B } from "./chapitre6_b";
import { SECTIONS_6_C } from "./chapitre6_c";

/** Support de cours RS7439 « IA & marketing de contenus » – 21 h (ACADEMIA) — chapitre 6 (Module 6). */
export const IAMC21_CHAPITRE_6: CourseChapter = {
  title: "Chapitre 6 – Piloter et améliorer, préparation à la certification (Module 6 – C6)",
  description:
    "Module 6 – Piloter et améliorer, préparation à la certification (3 h 30, jour 3 de 13h30 à 17h00, en classe virtuelle). Indicateurs de performance (KPI) et tableau de bord ; analyse assistée par l'IA et interprétation humaine ; tests A/B ; plan d'amélioration continue ; veille active (réglementaire, algorithmes, outils d'IA) ; préparation de l'étude de cas et de la soutenance orale de la certification RS7439.",
  sections: [...SECTIONS_6_A, ...SECTIONS_6_B, ...SECTIONS_6_C],
};
