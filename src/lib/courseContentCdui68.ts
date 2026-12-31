import type { CourseChapter } from "./courseContent";
import { CDUI68_CHAPITRE_1 } from "./cdui68/chapitre1";
import { CDUI68_CHAPITRE_2 } from "./cdui68/chapitre2";
import { CDUI68_CHAPITRE_3 } from "./cdui68/chapitre3";

/**
 * Support de cours « TP Concepteur designer UI – RNCP42140 – 68 h » — 68 h en présentiel (ALLYS, salle « Allys B »,
 * Viry-Châtillon, 10 jours) : un chapitre par certificat de compétences professionnelles (CCP) du titre, une
 * partie par compétence, chacun terminé par un quiz corrigé, un cas pratique corrigé avec barème et une grille
 * d'auto-évaluation : 1 CCP1 éléments graphiques d'une interface et supports de communication (C1 à C4),
 * 2 CCP2 projet de communication numérique (C5, C6), 3 CCP3 réaliser, améliorer et animer des sites web
 * (C7 à C9) et préparation de l'examen. Fil rouge : Inès, UI designer junior au studio « Atelier Pixelune »,
 * et son client la « Fromagerie Belcourt » — personnages et entreprises fictifs.
 */
export function getCdui68Chapters(): CourseChapter[] {
  return [CDUI68_CHAPITRE_1, CDUI68_CHAPITRE_2, CDUI68_CHAPITRE_3];
}
