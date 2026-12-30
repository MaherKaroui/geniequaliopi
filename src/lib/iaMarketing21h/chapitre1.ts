import type { CourseChapter } from "../courseContent";
import { SECTIONS_1_A } from "./chapitre1_a";
import { SECTIONS_1_B } from "./chapitre1_b";
import { SECTIONS_1_C } from "./chapitre1_c";

/** Support de cours RS7439 « IA & marketing de contenus » – 21 h (ACADEMIA) — chapitre 1 (Module 1). */
export const IAMC21_CHAPITRE_1: CourseChapter = {
  title: "Chapitre 1 – Diagnostic digital et concurrentiel assisté par l'IA, positionnement et stratégie de contenu (Module 1 – C1)",
  description:
    "Module 1 – Diagnostic digital et concurrentiel assisté par l'IA, positionnement et stratégie de contenu (3 h 30, jour 1 de 9h00 à 12h30, en classe virtuelle). Présentation de la formation et de la certification RS7439, fil rouge de « Vélos Brindille » ; usages et limites de l'IA générative (hallucinations, biais, vérification humaine) ; prompt structuré ; audit de la présence digitale ; veille concurrentielle assistée par l'IA et vérification des sources ; SWOT et PESTEL ; persona, proposition de valeur et positionnement ; objectifs SMART et choix des réseaux sociaux.",
  sections: [...SECTIONS_1_A, ...SECTIONS_1_B, ...SECTIONS_1_C],
};
