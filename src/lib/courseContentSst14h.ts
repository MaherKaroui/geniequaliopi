import type { CourseChapter } from "./courseContent";
import { SST14_CHAPITRE_1 } from "./sst14h/chapitre1";
import { SST14_CHAPITRE_2 } from "./sst14h/chapitre2";
import { SST14_CHAPITRE_3 } from "./sst14h/chapitre3";
import { SST14_CHAPITRE_4 } from "./sst14h/chapitre4";
import { SST14_CHAPITRE_5 } from "./sst14h/chapitre5";
import { SST14_CHAPITRE_6 } from "./sst14h/chapitre6";
import { SST14_CHAPITRE_7 } from "./sst14h/chapitre7";
import { SST14_CHAPITRE_8 } from "./sst14h/chapitre8";

/**
 * Support de cours « Sauveteur secouriste du travail (SST) – formation initiale – 14 h » (8 chapitres, un par
 * compétence du référentiel de l'INRS) : jour 1 — domaine 1 : 1 rôle du SST dans l'organisation des secours,
 * 2 protéger, 3 examiner, 4 alerter, 5 secourir ; jour 2 — domaine 2 : 6 rôle du SST dans l'organisation de la
 * prévention, 7 contribuer à des actions de prévention, 8 informer les personnes désignées (et préparation des
 * épreuves certificatives). Fil rouge : Atelier Verdier, entreprise fictive de menuiserie et d'agencement.
 */
export function getSst14hChapters(): CourseChapter[] {
  return [
    SST14_CHAPITRE_1, SST14_CHAPITRE_2, SST14_CHAPITRE_3, SST14_CHAPITRE_4,
    SST14_CHAPITRE_5, SST14_CHAPITRE_6, SST14_CHAPITRE_7, SST14_CHAPITRE_8,
  ];
}
