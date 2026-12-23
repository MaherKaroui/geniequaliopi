import type { CourseChapter } from "../courseContent";
import { SECTIONS_3_A } from "./chapitre3_a";
import { SECTIONS_3_B } from "./chapitre3_b";
import { SECTIONS_3_C } from "./chapitre3_c";

/** Support de cours RS7650 – 21 h (FORMA-SOUM) — chapitre 3 (Module 3). */
export const CIL21_CHAPITRE_3: CourseChapter = {
  title: "Chapitre 3 – Rehaussement et teinture de cils (Module 3 – C5)",
  description:
    "Module 3 – Rehaussement et teinture de cils (3 h 30, jour 2, 9h00–12h30). Compétence C5 du RS7650 : principe chimique du rehaussement, choix du pad et du temps de pose selon la notice, contre-indications et test préalable, protocole pas à pas, erreurs et incidents, teinture de cils, combinaison des deux prestations, traçabilité ; cas pratique intermédiaire écrit en fin de module.",
  sections: [...SECTIONS_3_A, ...SECTIONS_3_B, ...SECTIONS_3_C],
};
