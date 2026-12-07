/**
 * Jurys par défaut des sessions d'examen (Automatisation EDOF et espace IZILearn).
 */
import type { Jure } from "./rs7650Pdf";
import { juryPropose } from "./juryMemorise";

// Jury du PV exemple fourni par le certificateur EYES PERFECT — à confirmer pour chaque session.
export const JURY_RS7650: Jure[] = [
  { civilite: "Mme", nom: "Shanon Le Trouher", statut: "Jury", qualite: "Co-gérante (certificateur)" },
  { civilite: "Mme", nom: "Jade Cambon", statut: "Jury", qualite: "Membre externe" },
  { civilite: "Mme", nom: "Inès Sedjai", statut: "Jury", qualite: "Membre externe" },
];
export const juryVide = (): Jure[] => [
  { civilite: "Mme", nom: "", statut: "Jury", qualite: "Représentant du certificateur" },
  { civilite: "Mme", nom: "", statut: "Jury", qualite: "Professionnel externe" },
  { civilite: "M.", nom: "", statut: "Jury", qualite: "Professionnel externe" },
];

// RS7121 TOUPIE MakeUp : deux membres du jury d'évaluation, le responsable de session (PV), puis le jury de
// délivrance (page 2 du sujet ; vide = le responsable de session, président du jury).
export const DELIVRANCE_RS7121: Jure = { civilite: "M.", nom: "", statut: "Jury de délivrance", qualite: "Jury de délivrance (président du jury)" };
export const juryRS7121 = (): Jure[] => [
  { civilite: "Mme", nom: "", statut: "Jury", qualite: "Membre du jury d'évaluation 1" },
  { civilite: "M.", nom: "", statut: "Jury", qualite: "Membre du jury d'évaluation 2" },
  { civilite: "Mme", nom: "", statut: "Responsable de session", qualite: "Responsable de session" },
  { ...DELIVRANCE_RS7121 },
];
export const juryParDefaut = (code: string) => (code === "RS7650" ? JURY_RS7650 : code === "RS7121" ? juryRS7121() : juryVide());
/** Un jury repris (profil du centre, historique) reçoit la ligne « jury de délivrance » qui lui manque en RS7121. */
export const completerJury = (code: string, jury: Jure[]): Jure[] =>
  code === "RS7121" && jury.length === 3 ? [...jury, { ...DELIVRANCE_RS7121 }] : jury;

/** Jury d'une nouvelle session : le dernier saisi pour cette certification, sinon celui par défaut. */
export const juryInitial = (code: string) => juryPropose(code, juryParDefaut(code));
