import type { CourseChapter } from "../courseContent";
import { SECTIONS_4_A } from "./chapitre4_a";
import { SECTIONS_4_B } from "./chapitre4_b";
import { SECTIONS_4_C } from "./chapitre4_c";

/** Support de cours RS7439 « IA & marketing de contenus » – 21 h (ACADEMIA) — chapitre 4 (Module 4). */
export const IAMC21_CHAPITRE_4: CourseChapter = {
  title: "Chapitre 4 – Animer sa communauté avec l'IA (Module 4 – C4)",
  description:
    "Module 4 – Animer sa communauté avec l'IA (3 h 30, jour 2 de 13h30 à 17h00, en classe virtuelle). Calendrier éditorial et rythme de publication ; recyclage et déclinaison des contenus ; stimuler l'interaction ; réponses aux commentaires et aux avis assistées par l'IA et validées ; modération et charte de communauté ; cas pratique intermédiaire.",
  sections: [...SECTIONS_4_A, ...SECTIONS_4_B, ...SECTIONS_4_C],
};
