import type { CourseChapter } from "../courseContent";
import { SECTIONS_3_A } from "./chapitre3_a";
import { SECTIONS_3_B } from "./chapitre3_b";
import { SECTIONS_3_C } from "./chapitre3_c";

/** Support de cours RS7439 « IA & marketing de contenus » – 21 h (ACADEMIA) — chapitre 3 (Module 3). */
export const IAMC21_CHAPITRE_3: CourseChapter = {
  title: "Chapitre 3 – Données personnelles, éthique et conformité (Module 3 – C3)",
  description:
    "Module 3 – Données personnelles, éthique et conformité (3 h 30, jour 2 de 9h00 à 12h30, en classe virtuelle). RGPD (règlement (UE) 2016/679) et loi Informatique et Libertés, recommandations de la CNIL, données dans les prompts ; règlement européen sur l'IA (AI Act, règlement (UE) 2024/1689) et son calendrier, transparence de l'article 50 ; droit d'auteur et droit à l'image ; DSA (règlement (UE) 2022/2065) et LCEN ; avis en ligne et influence commerciale (loi du 9 juin 2023) ; cadre international ; check-list de conformité.",
  sections: [...SECTIONS_3_A, ...SECTIONS_3_B, ...SECTIONS_3_C],
};
