/** Repérage du TP ECSR et type des exercices CFA (sans charger le contenu ni les illustrations). */
const CODES_ECSR = new Set(["RNCP35329", "RNCP41862"]);

export function isTPECSR(intitule?: string, codeRNCP?: string): boolean {
  if (CODES_ECSR.has((codeRNCP || "").toUpperCase().replace(/\s/g, ""))) return true;
  return /enseignant de la conduite/i.test(intitule || "");
}

/** Exercices 1, 3, 5 de chaque matière : mise en situation ; exercices 2 et 4 : QCM. */
export function ecsrTypeExercice(exInMatiere: number): "qcm" | "pratique" {
  return exInMatiere % 2 === 1 ? "qcm" : "pratique";
}
