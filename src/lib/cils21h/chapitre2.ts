import type { CourseChapter } from "../courseContent";
import { SECTIONS_2_A } from "./chapitre2_a";
import { SECTIONS_2_B } from "./chapitre2_b";
import { SECTIONS_2_C } from "./chapitre2_c";

/** Support de cours RS7650 – 21 h (FORMA-SOUM) — chapitre 2 (Module 2). */
export const CIL21_CHAPITRE_2: CourseChapter = {
  title: "Chapitre 2 – Morphologie du regard et protocole personnalisé : le mapping (Module 2 – C1, C2)",
  description:
    "Module 2 – Morphologie du regard et protocole personnalisé (3 h 30, jour 1, 13h30 – 17h00). Diagnostic visuel méthodique, formes des yeux et du visage, analyse du cil naturel, caractéristiques des extensions, effets et mapping par zones, choix de la technique (extension cil à cil, rehaussement, teinture ou abstention), protocole de rehaussement personnalisé, présentation du protocole, consentement et prix. Compétences RS7650 visées : C1 et C2.",
  sections: [...SECTIONS_2_A, ...SECTIONS_2_B, ...SECTIONS_2_C],
};
