import type { CourseChapter } from "./courseContent";
import { NTCB2_CHAPITRE_1 } from "./ntcBloc2/chapitre1";
import { NTCB2_CHAPITRE_2 } from "./ntcBloc2/chapitre2";
import { NTCB2_CHAPITRE_3 } from "./ntcBloc2/chapitre3";
import { NTCB2_CHAPITRE_4 } from "./ntcBloc2/chapitre4";
import { NTCB2_CHAPITRE_5 } from "./ntcBloc2/chapitre5";
import { NTCB2_CHAPITRE_6 } from "./ntcBloc2/chapitre6";
import { NTCB2_CHAPITRE_7 } from "./ntcBloc2/chapitre7";
import { NTCB2_CHAPITRE_8 } from "./ntcBloc2/chapitre8";

/**
 * Support de cours « Négocier une solution technique et commerciale et consolider l'expérience
 * client – Bloc 2 du titre professionnel Négociateur technico-commercial (RNCP39063) » — 35 h à
 * distance. Chapitres par module du programme : module 1 (chapitres 1 à 3 : représenter l'entreprise,
 * analyser le besoin, proposition technique et commerciale), module 2 (chapitres 4 et 5 : préparer,
 * conduire et conclure la négociation), module 3 (chapitres 6 à 8 : bilan et SWOT, relation client,
 * évaluation finale et boîte à outils). Chaque chapitre se termine par un quiz et un cas pratique
 * corrigés. Fil rouge : Hydralis Équipements et Plastiques de l'Oise, entreprises fictives.
 * Distinct du support du TP NTC complet (courseContentNTC.ts), qui reste inchangé.
 */
export function getNTCBloc2Chapters(): CourseChapter[] {
  return [
    NTCB2_CHAPITRE_1,
    NTCB2_CHAPITRE_2,
    NTCB2_CHAPITRE_3,
    NTCB2_CHAPITRE_4,
    NTCB2_CHAPITRE_5,
    NTCB2_CHAPITRE_6,
    NTCB2_CHAPITRE_7,
    NTCB2_CHAPITRE_8,
  ];
}
