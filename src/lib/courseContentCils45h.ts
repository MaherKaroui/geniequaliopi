import type { CourseChapter } from "./courseContent";
import { CIL45_CHAPITRE_1 } from "./cils45h/chapitre1";
import { CIL45_CHAPITRE_2 } from "./cils45h/chapitre2";
import { CIL45_CHAPITRE_3 } from "./cils45h/chapitre3";
import { CIL45_CHAPITRE_4 } from "./cils45h/chapitre4";
import { CIL45_CHAPITRE_5 } from "./cils45h/chapitre5";
import { CIL45_CHAPITRE_6 } from "./cils45h/chapitre6";
import { CIL45_CHAPITRE_7 } from "./cils45h/chapitre7";

/**
 * Support de cours « Réaliser une extension de cils, un rehaussement de cils et de sourcils » – 45 h :
 * support d'environ 60 pages (7 chapitres de 8 sections, un par compétence, quiz et cas pratique corrigés) : 1 accompagner la cliente et diagnostic du regard (C1), 2 présenter la
 * solution technique (C2), 3 préparer le plateau technique (C3), 4 extension de cils cil à cil et volume russe
 * (C4), 5 dépose d'extensions (C5), 6 rehaussement de cils et de sourcils (C6), 7 conseils après la prestation
 * et préparation des trois épreuves (C7).
 * Fil rouge : Samia, esthéticienne indépendante, et son espace regard « Studio Iris » à Saint-Denis,
 * personnage et lieu fictifs.
 */
export function getCils45hChapters(): CourseChapter[] {
  return [CIL45_CHAPITRE_1, CIL45_CHAPITRE_2, CIL45_CHAPITRE_3, CIL45_CHAPITRE_4, CIL45_CHAPITRE_5, CIL45_CHAPITRE_6, CIL45_CHAPITRE_7];
}
