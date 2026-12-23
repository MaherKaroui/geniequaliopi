import type { CourseChapter } from "./courseContent";
import { CIL21_CHAPITRE_1 } from "./cils21h/chapitre1";
import { CIL21_CHAPITRE_2 } from "./cils21h/chapitre2";
import { CIL21_CHAPITRE_3 } from "./cils21h/chapitre3";
import { CIL21_CHAPITRE_4 } from "./cils21h/chapitre4";
import { CIL21_CHAPITRE_5 } from "./cils21h/chapitre5";

/**
 * Support de cours « Mettre en valeur le regard par la pose d'extensions et le rehaussement de cils (RS7650) » —
 * 21 h en présentiel (FORMA-SOUM, 3 jours de 7 h) : un chapitre par module du programme, chacun terminé par un
 * quiz corrigé et un cas pratique corrigé : 1 accueil, sécurité de la prestation et hygiène du poste (C1, C3),
 * 2 morphologie du regard et protocole personnalisé (C1, C2), 3 rehaussement et teinture de cils (C5),
 * 4 pose d'extensions cil à cil (C4), 5 suivi, traçabilité et évaluation finale (C6).
 * Environ 60 pages. Fil rouge : Inès et « L'Atelier Prunelle » à Issy-les-Moulineaux, personnages et lieu fictifs.
 */
export function getCils21hChapters(): CourseChapter[] {
  return [CIL21_CHAPITRE_1, CIL21_CHAPITRE_2, CIL21_CHAPITRE_3, CIL21_CHAPITRE_4, CIL21_CHAPITRE_5];
}
