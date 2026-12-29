import type { CourseChapter } from "../courseContent";
import { SECTIONS_1_A } from "./chapitre1_a";
import { SECTIONS_1_B } from "./chapitre1_b";
import { SECTIONS_1_C } from "./chapitre1_c";

/** Support de cours « Réaliser un lissage brésilien » – 13 h (SYA HAIR) — chapitre 1 (Module 1). */
export const LIS13_CHAPITRE_1: CourseChapter = {
  title: "Chapitre 1 – Accueil, diagnostic du cheveu et du cuir chevelu, contre-indications et sécurité (Module 1 – C1, C2)",
  description:
    "Module 1 – Accueil, diagnostic du cheveu et du cuir chevelu, contre-indications et sécurité (3 h 30, jour 1 de 9h00 à 12h30). Ce que fait et ne fait pas un lissage brésilien, accueil et analyse de la demande, structure du cheveu et du cuir chevelu, diagnostic (nature, porosité, élasticité, densité, historique technique), cheveux frisés, bouclés et crépus, contre-indications et orientation vers un médecin, fiche cliente et données de santé, premiers repères de sécurité.",
  sections: [...SECTIONS_1_A, ...SECTIONS_1_B, ...SECTIONS_1_C],
};
