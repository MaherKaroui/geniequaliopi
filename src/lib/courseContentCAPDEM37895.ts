import type { CourseChapter } from "./courseContent";
import { CAPDEM37895_PARTIE1 } from "./capDem37895/partie1";
import { CAPDEM37895_PARTIE2 } from "./capDem37895/partie2";
import { CAPDEM37895_PARTIE3 } from "./capDem37895/partie3";
import { CAPDEM37895_PARTIE4 } from "./capDem37895/partie4";
import { CAPDEM37895_PARTIE5 } from "./capDem37895/partie5";

/**
 * Support de cours « CAP Déménageur sur véhicule utilitaire léger (RNCP37895) – apprentissage 800 h »
 * (CAP de niveau 3, code diplôme 50031119) : organisation de l'apprentissage et du CAP, BC01 préparation
 * de la mission et itinéraire, BC02 relation client et conditionnement, portage, chargement et fin de
 * mission, BC03 conduite du VUL et chariot de catégorie 3, PSE / SST / RSE, enseignements généraux
 * appliqués, préparation à l'examen (sujet blanc EP1 corrigé, glossaire). Plafonné à 60 pages.
 * Fil rouge commun : MÉRIDIA DÉMÉNAGEMENTS (Vénissieux), entreprise fictive, clients fictifs.
 */
export function getCAPDEM37895Chapters(): CourseChapter[] {
  return [...CAPDEM37895_PARTIE1, ...CAPDEM37895_PARTIE2, ...CAPDEM37895_PARTIE3, ...CAPDEM37895_PARTIE4, ...CAPDEM37895_PARTIE5];
}
