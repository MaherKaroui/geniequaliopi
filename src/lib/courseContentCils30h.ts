import type { CourseChapter } from "./courseContent";
import { CIL30_CHAPITRE_1 } from "./cils30h/chapitre1";
import { CIL30_CHAPITRE_2 } from "./cils30h/chapitre2";
import { CIL30_CHAPITRE_3 } from "./cils30h/chapitre3";
import { CIL30_CHAPITRE_4 } from "./cils30h/chapitre4";
import { CIL30_CHAPITRE_5 } from "./cils30h/chapitre5";
import { CIL30_CHAPITRE_6 } from "./cils30h/chapitre6";
import { CIL30_CHAPITRE_7 } from "./cils30h/chapitre7";

/**
 * Support de cours « Extension de cils et rehaussement de cils et de sourcils – 30 h » (formation non certifiante, SM BEAUTY,
 * 4 journées de 7 h 30 en présentiel) :
 * support d'environ 60 pages (7 chapitres de 8 sections, un par compétence, quiz et cas pratique corrigés) : 1 accompagner la cliente et diagnostic du regard (C1), 2 présenter la
 * solution technique (C2), 3 préparer le plateau technique (C3), 4 extension de cils cil à cil et volume russe
 * (C4), 5 dépose d'extensions (C5), 6 rehaussement de cils et de sourcils (C6), 7 conseils après la prestation
 * et évaluation finale interne (C7).
 * Fil rouge : Samia, esthéticienne indépendante, et son espace regard « Studio Iris » à Saint-Denis,
 * personnage et lieu fictifs.
 */
export function getCils30hChapters(): CourseChapter[] {
  return [CIL30_CHAPITRE_1, CIL30_CHAPITRE_2, CIL30_CHAPITRE_3, CIL30_CHAPITRE_4, CIL30_CHAPITRE_5, CIL30_CHAPITRE_6, CIL30_CHAPITRE_7];
}
