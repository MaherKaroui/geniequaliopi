import type { CourseChapter } from "./courseContent";
import { NTCB1_CHAPITRE1 } from "./ntcBloc1/chapitre1";
import { NTCB1_CHAPITRE2 } from "./ntcBloc1/chapitre2";
import { NTCB1_CHAPITRE3 } from "./ntcBloc1/chapitre3";
import { NTCB1_CHAPITRE4 } from "./ntcBloc1/chapitre4";
import { NTCB1_CHAPITRE5 } from "./ntcBloc1/chapitre5";
import { NTCB1_CHAPITRE6 } from "./ntcBloc1/chapitre6";
import { NTCB1_CHAPITRE7 } from "./ntcBloc1/chapitre7";

/**
 * Support de cours « Élaborer une stratégie de prospection et la mettre en œuvre – Bloc 1 du titre
 * professionnel Négociateur technico-commercial (RNCP39063) » — 35 h à distance :
 *  Module 1 (veille commerciale et plan d'actions commerciales) : chapitres 1 à 3 ;
 *  Module 2 (prospecter un secteur et analyser ses performances) : chapitres 4 à 6 ;
 *  Préparation aux épreuves du bloc 1 : chapitre 7.
 * Chaque chapitre se termine par un quiz corrigé et un cas pratique corrigé.
 * Fil rouge commun : Valvéo Industrie (Saint-Priest), entreprise fictive, données inventées.
 * Distinct du support du TP NTC complet (`courseContentNTC.ts`), qui reste celui des dossiers CFA.
 */
export function getNTCBloc1Chapters(): CourseChapter[] {
  return [NTCB1_CHAPITRE1, NTCB1_CHAPITRE2, NTCB1_CHAPITRE3, NTCB1_CHAPITRE4, NTCB1_CHAPITRE5, NTCB1_CHAPITRE6, NTCB1_CHAPITRE7];
}
