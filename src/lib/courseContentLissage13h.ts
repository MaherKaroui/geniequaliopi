import type { CourseChapter } from "./courseContent";
import { LIS13_CHAPITRE_1 } from "./lissage13h/chapitre1";
import { LIS13_CHAPITRE_2 } from "./lissage13h/chapitre2";
import { LIS13_CHAPITRE_3 } from "./lissage13h/chapitre3";
import { LIS13_CHAPITRE_4 } from "./lissage13h/chapitre4";

/**
 * Support de cours « Réaliser un lissage brésilien » — 13 h en présentiel (SYA HAIR, Ris-Orangis, 2 jours de
 * 6 h 30) : un chapitre par module du programme, chacun terminé par un quiz corrigé et un cas pratique corrigé :
 * 1 accueil, diagnostic du cheveu et du cuir chevelu, contre-indications et sécurité (C1, C2), 2 produits de
 * lissage et poste sûr (C2), 3 protocole complet sur modèle (C3), 4 finitions, conseils, suivi, traçabilité
 * et incidents (C4). Environ 60 pages. Fil rouge : Nadia et le salon « Maison Kalia » à Évry-Courcouronnes,
 * personnages et lieu fictifs.
 */
export function getLissage13hChapters(): CourseChapter[] {
  return [LIS13_CHAPITRE_1, LIS13_CHAPITRE_2, LIS13_CHAPITRE_3, LIS13_CHAPITRE_4];
}
