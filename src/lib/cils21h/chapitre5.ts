import type { CourseChapter } from "../courseContent";
import { SECTIONS_5_A } from "./chapitre5_a";
import { SECTIONS_5_B } from "./chapitre5_b";
import { SECTIONS_5_C } from "./chapitre5_c";

/** Support de cours RS7650 – 21 h (FORMA-SOUM) — chapitre 5 (Module 5). */
export const CIL21_CHAPITRE_5: CourseChapter = {
  title: "Chapitre 5 – Suivi, traçabilité et évaluation finale (Module 5 – C6)",
  description:
    "Module 5 – Suivi, traçabilité et évaluation finale (3 h 30, jour 3, 13h30 – 17h00). Fiche cliente et consentements, traçabilité des produits et cosmétovigilance, RGPD, conseils d'entretien personnalisés et accessibles, conduite à tenir en cas de réaction, retouches et réclamations, préparation aux épreuves de certification RS7650 et évaluation finale par compétence (C1 à C6).",
  sections: [...SECTIONS_5_A, ...SECTIONS_5_B, ...SECTIONS_5_C],
};
