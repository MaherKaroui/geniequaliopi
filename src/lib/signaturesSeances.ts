/**
 * Signatures recueillies séance par séance (date + demi-journée) pour les feuilles d'émargement.
 * Une séance sans signature enregistrée reste vierge : aucune image n'est recopiée d'une séance à l'autre.
 */
export type SignaturesSeances = Record<string, string>;

export const cleSeance = (iso: string, bloc: number) => `${iso}|${bloc === 0 ? "matin" : bloc === 1 ? "apres-midi" : `bloc-${bloc + 1}`}`;

export const isoJour = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Signature propre à la séance, ou chaîne vide si rien n'a été recueilli pour elle. */
export function signatureSeance(map: SignaturesSeances | undefined, iso: string | undefined, bloc: number): string {
  if (!map || !iso) return "";
  return map[cleSeance(iso, bloc)] || "";
}

export function definirSignatureSeance(map: SignaturesSeances | undefined, iso: string, bloc: number, image?: string): SignaturesSeances {
  const suite = { ...(map || {}) };
  if (image) suite[cleSeance(iso, bloc)] = image; else delete suite[cleSeance(iso, bloc)];
  return suite;
}

export const nombreSignaturesSeances = (map?: SignaturesSeances) => Object.values(map || {}).filter(Boolean).length;

const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
/** « lundi 3 mars 2025 » ou « 03/03/2025 » → « 2025-03-03 » ; chaîne vide si la date n'est pas lisible. */
export function isoDepuisLibelle(libelle: string): string {
  const v = (libelle || "").toLowerCase();
  const fr = v.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (fr) return `${fr[3]}-${fr[2].padStart(2, "0")}-${fr[1].padStart(2, "0")}`;
  const m = v.match(/(\d{1,2})(?:er)?\s+([a-zéûô]+)\s+(\d{4})/);
  const mois = m ? MOIS.indexOf(m[2].replace("fevrier", "février").replace("aout", "août").replace("decembre", "décembre")) : -1;
  return m && mois >= 0 ? `${m[3]}-${String(mois + 1).padStart(2, "0")}-${m[1].padStart(2, "0")}` : "";
}
