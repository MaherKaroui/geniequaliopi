import type { CourseChapter } from "./courseContent";
import { HSP7_CHAPITRE_1 } from "./hygieneSante7h/chapitre1";
import { HSP7_CHAPITRE_2 } from "./hygieneSante7h/chapitre2";
import { HSP7_CHAPITRE_3 } from "./hygieneSante7h/chapitre3";
import { HSP7_CHAPITRE_4 } from "./hygieneSante7h/chapitre4";
import { HSP7_CHAPITRE_5 } from "./hygieneSante7h/chapitre5";
import { HSP7_CHAPITRE_6 } from "./hygieneSante7h/chapitre6";

/**
 * Support de cours « Hygiène et santé professionnelle – 7 h » (6 chapitres, un par compétence) :
 * module 1 — 1 cadre de la santé et de la sécurité au travail, 2 risques professionnels, 3 hygiène personnelle
 * et collective ; module 2 — 4 prévention des TMS, 5 santé au travail, 6 réagir face à un accident et prévenir.
 * Fil rouge : Cardinal Services, PME multiservice fictive.
 */
export function getHygieneSante7hChapters(): CourseChapter[] {
  return [HSP7_CHAPITRE_1, HSP7_CHAPITRE_2, HSP7_CHAPITRE_3, HSP7_CHAPITRE_4, HSP7_CHAPITRE_5, HSP7_CHAPITRE_6];
}
