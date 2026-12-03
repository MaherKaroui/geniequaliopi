import type { CourseChapter } from "./courseContent";
import { EXC21_PARTIE1 } from "./excelPerf21h/partie1";
import { EXC21_PARTIE2 } from "./excelPerf21h/partie2";
import { EXC21_PARTIE3 } from "./excelPerf21h/partie3";
import { EXC21_PARTIE4 } from "./excelPerf21h/partie4";

/**
 * Support de cours « Excel perfectionnement : fonctions avancées, tableaux croisés dynamiques et
 * tableaux de bord – 21 h » (non certifiante, à distance) : organisation et rappels, fonctions de
 * recherche et logiques (C1), fonctions conditionnelles, texte et dates (C1), fiabiliser et préparer
 * les données (C2), tableaux croisés dynamiques (C3), tableau de bord (C4), macros (C5), évaluation
 * finale, boîte à outils.
 * Fil rouge commun : Distrilux (Colombes), entreprise fictive, données inventées.
 */
export function getExcelPerf21hChapters(): CourseChapter[] {
  return [...EXC21_PARTIE1, ...EXC21_PARTIE2, ...EXC21_PARTIE3, ...EXC21_PARTIE4];
}
