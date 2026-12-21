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
