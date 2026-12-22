/** Repérage des formations CFA à exercices alternés (sans charger les banques de QCM). */
import { isMDL40687Formation } from "../mdl40687Humanized";
import { isCAPDEM37895Formation } from "../capDem37895Humanized";

/** BAC PRO Métiers de la logistique (RNCP40687) et CAP Déménageur sur VUL (RNCP37895). */
export function isCFAQcmMixFormation(intitule?: string, codeRNCP?: string): boolean {
  return isMDL40687Formation(intitule, codeRNCP) || isCAPDEM37895Formation(intitule, codeRNCP);
}

/** Exercices 1, 3, 5 de chaque matière : mise en situation ; exercices 2 et 4 : QCM de 10 questions. */
export function cfaMixTypeExercice(exInMatiere: number): "qcm" | "pratique" {
  return exInMatiere % 2 === 1 ? "qcm" : "pratique";
}
