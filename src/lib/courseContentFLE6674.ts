import type { CourseChapter } from "./courseContent";
import { FLE6674_CHAPITRE_1 } from "./fle6674/chapitre1";
import { FLE6674_CHAPITRE_2 } from "./fle6674/chapitre2";
import { FLE6674_CHAPITRE_3 } from "./fle6674/chapitre3";
import { FLE6674_CHAPITRE_4 } from "./fle6674/chapitre4";
import { FLE6674_CHAPITRE_5 } from "./fle6674/chapitre5";

/**
 * Support de cours « Communiquer en français dans les secteurs du social et du médico-social (niveau B1) (RS6674) »
 * — action de formation de 21 h à distance (3 jours de 7 h) ; support d'environ 60 pages (≈ 440 000 caractères,
 * plafond des supports), un chapitre par module, chacun avec vocabulaire,
 * grammaire en contexte, quiz corrigé et cas pratique corrigé :
 * 1 lire les documents du secteur (C1, E1), 2 écrire au travail (C2, E2), 3 grammaire et lexique du quotidien
 * professionnel (C2, E3), 4 comprendre à l'oral (C3, E4), 5 parler au travail et entraînement aux 5 épreuves (C4, E5).
 * Fil rouge : la Résidence « Les Glycines » (EHPAD de Montreuil) et le service d'aide à domicile
 * « Domicile Services Est », avec Amina, Joseph, Mme Lefèvre, M. Benali et sa fille — personnages et lieux fictifs.
 */
export function getFLE6674Chapters(): CourseChapter[] {
  return [FLE6674_CHAPITRE_1, FLE6674_CHAPITRE_2, FLE6674_CHAPITRE_3, FLE6674_CHAPITRE_4, FLE6674_CHAPITRE_5];
}
