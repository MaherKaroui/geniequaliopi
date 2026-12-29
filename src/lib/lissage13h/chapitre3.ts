import type { CourseChapter } from "../courseContent";
import { SECTIONS_3_A } from "./chapitre3_a";
import { SECTIONS_3_B } from "./chapitre3_b";
import { SECTIONS_3_C } from "./chapitre3_c";

/** Support de cours « Réaliser un lissage brésilien » – 13 h (SYA HAIR) — chapitre 3 (Module 3). */
export const LIS13_CHAPITRE_3: CourseChapter = {
  title: "Chapitre 3 – Protocole complet du lissage brésilien sur modèle (Module 3 – C3)",
  description:
    "Module 3 – Protocole complet du lissage brésilien sur modèle (3 h 30, jour 2 de 9h00 à 12h30). Shampoing clarifiant, séchage, séparation en sections, application mèche par mèche sans toucher le cuir chevelu, temps de pose selon la notice, séchage, passage du fer par fines mèches à la température adaptée au cheveu, rinçage ou masque selon le produit, gestion du temps et contrôle du résultat.",
  sections: [...SECTIONS_3_A, ...SECTIONS_3_B, ...SECTIONS_3_C],
};
