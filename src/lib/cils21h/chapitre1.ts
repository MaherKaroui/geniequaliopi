import type { CourseChapter } from "../courseContent";
import { SECTIONS_1_A } from "./chapitre1_a";
import { SECTIONS_1_B } from "./chapitre1_b";
import { SECTIONS_1_C } from "./chapitre1_c";
import { SECTIONS_1_D } from "./chapitre1_d";

/** Support de cours RS7650 – 21 h (FORMA-SOUM) — chapitre 1 (Module 1). */
export const CIL21_CHAPITRE_1: CourseChapter = {
  title: "Chapitre 1 – Accueil, sécurité de la prestation et hygiène du poste (Module 1 – C1, C3)",
  description:
    "Module 1 – Accueil, sécurité de la prestation et hygiène du poste (3 h 30, jour 1 de 9h00 à 12h30). Présentation de la formation RS7650 et des épreuves, cadre d'exercice, entretien de découverte, anatomie de l'œil et cycle du cil, contre-indications, questionnaire de santé et RGPD, risque allergique et cosmétovigilance, conformité des produits, préparation et hygiène du poste, traitement des instruments et des déchets.",
  sections: [...SECTIONS_1_A, ...SECTIONS_1_B, ...SECTIONS_1_C, ...SECTIONS_1_D],
};
