import type { CourseChapter } from "../courseContent";
import { SECTIONS_2_A } from "./chapitre2_a";
import { SECTIONS_2_B } from "./chapitre2_b";
import { SECTIONS_2_C } from "./chapitre2_c";

/** Support de cours « Réaliser un lissage brésilien » – 13 h (SYA HAIR) — chapitre 2 (Module 2). */
export const LIS13_CHAPITRE_2: CourseChapter = {
  title: "Chapitre 2 – Comprendre les produits de lissage, choisir le produit et préparer le poste en sécurité (Module 2 – C2)",
  description:
    "Module 2 – Produits de lissage et poste de travail sûr (3 h, jour 1 de 13h30 à 16h30). Kératine, actifs, pH et action de la chaleur ; formaldéhyde, libérateurs de formaldéhyde et acide glyoxylique ; produit conforme (règlement (CE) n° 1223/2009, étiquetage, personne responsable, numéro de lot) et fiche de données de sécurité ; évaluation des risques chimiques ; ventilation, équipements de protection, hygiène, matériel et température du fer.",
  sections: [...SECTIONS_2_A, ...SECTIONS_2_B, ...SECTIONS_2_C],
};
