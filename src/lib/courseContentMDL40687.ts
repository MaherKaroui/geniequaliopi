import type { CourseChapter } from "./courseContent";
import { MDL40687_PARTIE1 } from "./mdl40687/partie1";
import { MDL40687_PARTIE2 } from "./mdl40687/partie2";
import { MDL40687_PARTIE3 } from "./mdl40687/partie3";
import { MDL40687_PARTIE4 } from "./mdl40687/partie4";
import { MDL40687_PARTIE5 } from "./mdl40687/partie5";
import { MDL40687_PARTIE6 } from "./mdl40687/partie6";

/**
 * Support de cours « BAC PRO Métiers de la logistique (RNCP40687) – apprentissage 1350 h » (baccalauréat
 * professionnel de niveau 4, arrêté du 8 janvier 2025, première session 2028) : formation et diplôme,
 * BC01 supply chain, prévention, réception et stocks, BC02 préparation de commandes, logistique industrielle,
 * tournées et expéditions, BC03 produits, traçabilité, RSE et coordination d'équipe, BC04 conduite des
 * engins (R489 1B, 3, 5), enseignements généraux appliqués, préparation des épreuves (sujet blanc d'E22
 * corrigé) et glossaire. Plafond du support : 60 pages (≈ 440 000 caractères).
 * Fil rouge commun : ALPIDIS LOGISTIQUE (Saint-Quentin-Fallavier), entreprise fictive.
 */
export function getMDL40687Chapters(): CourseChapter[] {
  return [...MDL40687_PARTIE1, ...MDL40687_PARTIE2, ...MDL40687_PARTIE3, ...MDL40687_PARTIE4, ...MDL40687_PARTIE5, ...MDL40687_PARTIE6];
}
