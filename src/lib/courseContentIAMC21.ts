import type { CourseChapter } from "./courseContent";
import { IAMC21_CHAPITRE_1 } from "./iaMarketing21h/chapitre1";
import { IAMC21_CHAPITRE_2 } from "./iaMarketing21h/chapitre2";
import { IAMC21_CHAPITRE_3 } from "./iaMarketing21h/chapitre3";
import { IAMC21_CHAPITRE_4 } from "./iaMarketing21h/chapitre4";
import { IAMC21_CHAPITRE_5 } from "./iaMarketing21h/chapitre5";
import { IAMC21_CHAPITRE_6 } from "./iaMarketing21h/chapitre6";

/**
 * Support de cours « Développer son activité professionnelle avec l'intelligence artificielle dans son marketing de
 * contenus » (RS7439) — 21 h 100 % à distance (ACADEMIA, 3 jours de 7 h en classes virtuelles) : un chapitre par
 * module du programme, chacun terminé par un quiz corrigé, un cas pratique corrigé et une grille d'auto-évaluation :
 * 1 diagnostic digital et concurrentiel, positionnement (C1), 2 contenus engageants et inclusifs (C2),
 * 3 données personnelles, éthique et conformité (C3), 4 animation de communauté (C4), 5 acquisition de prospects
 * (C5), 6 pilotage, veille et préparation à la certification (C6). Environ 60 pages. Fil rouge : Karim BENALI et
 * « Vélos Brindille » à Montreuil, personnage et entreprise fictifs.
 */
export function getIAMC21Chapters(): CourseChapter[] {
  return [IAMC21_CHAPITRE_1, IAMC21_CHAPITRE_2, IAMC21_CHAPITRE_3, IAMC21_CHAPITRE_4, IAMC21_CHAPITRE_5, IAMC21_CHAPITRE_6];
}
