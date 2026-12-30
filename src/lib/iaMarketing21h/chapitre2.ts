import type { CourseChapter } from "../courseContent";
import { SECTIONS_2_A } from "./chapitre2_a";
import { SECTIONS_2_B } from "./chapitre2_b";
import { SECTIONS_2_C } from "./chapitre2_c";

/** Support de cours RS7439 « IA & marketing de contenus » – 21 h (ACADEMIA) — chapitre 2 (Module 2). */
export const IAMC21_CHAPITRE_2: CourseChapter = {
  title: "Chapitre 2 – Produire des contenus engageants et inclusifs avec l'IA (Module 2 – C2)",
  description:
    "Module 2 – Produire des contenus engageants et inclusifs avec l'IA (3 h 30, jour 1 de 13h30 à 17h00, en classe virtuelle). Ligne éditoriale et piliers de contenu ; rédaction assistée par l'IA (posts, carrousels, articles, scripts) et relecture humaine ; visuels et vidéos courtes générés ou retouchés avec l'IA ; prompts de création ; formats et signaux appréciés par les algorithmes des plateformes ; accessibilité et représentations inclusives ; règles éthiques et transparence sur les contenus générés.",
  sections: [...SECTIONS_2_A, ...SECTIONS_2_B, ...SECTIONS_2_C],
};
