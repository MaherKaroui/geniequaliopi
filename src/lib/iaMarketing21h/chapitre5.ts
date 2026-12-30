import type { CourseChapter } from "../courseContent";
import { SECTIONS_5_A } from "./chapitre5_a";
import { SECTIONS_5_B } from "./chapitre5_b";
import { SECTIONS_5_C } from "./chapitre5_c";

/** Support de cours RS7439 « IA & marketing de contenus » – 21 h (ACADEMIA) — chapitre 5 (Module 5). */
export const IAMC21_CHAPITRE_5: CourseChapter = {
  title: "Chapitre 5 – Acquisition de prospects via sa communauté (Module 5 – C5)",
  description:
    "Module 5 – Acquisition de prospects via sa communauté (3 h 30, jour 3 de 9h00 à 12h30, en classe virtuelle). Parcours du prospect et entonnoir de conversion ; lead magnet et landing page ; formulaire de collecte conforme ; séquences de messages et de courriels ; social selling sur LinkedIn ; appels à l'action ; règles de prospection ; spécificités algorithmiques des réseaux sociaux.",
  sections: [...SECTIONS_5_A, ...SECTIONS_5_B, ...SECTIONS_5_C],
};
