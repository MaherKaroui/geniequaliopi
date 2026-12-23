import type { CourseChapter } from "../courseContent";
import { SECTIONS_4_A } from "./chapitre4_a";
import { SECTIONS_4_B } from "./chapitre4_b";
import { SECTIONS_4_C } from "./chapitre4_c";

/** Support de cours RS7650 – 21 h (FORMA-SOUM) — chapitre 4 (Module 4). */
export const CIL21_CHAPITRE_4: CourseChapter = {
  title: "Chapitre 4 – Pose d'extensions de cils : technique cil à cil (Module 4 – C4)",
  description:
    "Module 4 – Pose d'extensions de cils : technique cil à cil (7 h, jour 2 de 13h30 à 17h00 et jour 3 de 9h00 à 12h30). Matériel et colles cyanoacrylates, installation et préparation, isolation, adhérence et direction, chronologie de pose, contrôle qualité, effets indésirables et cosmétovigilance, retouche et dépose, préparation à l'épreuve de pose de 2 h 30 sur modèle.",
  sections: [...SECTIONS_4_A, ...SECTIONS_4_B, ...SECTIONS_4_C],
};
