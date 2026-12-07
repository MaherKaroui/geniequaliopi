/**
 * Jury mémorisé par certification (RS7650, RS7121…) dans ce navigateur : dernier jury saisi et
 * signature de chaque juré (par nom). Partagé par l'Automatisation EDOF et l'espace IZILearn :
 * un jury saisi une fois est proposé à toutes les sessions suivantes, quel que soit le centre,
 * et la signature d'un juré revient dès que son nom est saisi. Seules des images déjà fournies
 * par l'utilisateur sont reprises.
 */
import type { Jure } from "./rs7650Pdf";
import { clePersonne } from "./profilsCentre";

export interface JuryMemorise {
  jury: Jure[];
  /** signature de chaque juré (data URL), par clePersonne(nom) */
  signatures: Record<string, string>;
}

const cle = (code: string) => `gq-jury-memorise-${code.toUpperCase()}`;

export function chargerJuryMemorise(code: string): JuryMemorise | null {
  try {
    const v = JSON.parse(localStorage.getItem(cle(code)) || "null");
    return v && Array.isArray(v.jury) ? { jury: v.jury, signatures: v.signatures || {} } : null;
  } catch { return null; }
}

/** Enregistre le jury (s'il a au moins un nom) ; une signature absente ne supprime pas celle déjà gardée. */
export function memoriserJury(code: string, jury: Jure[], signatures: (string | undefined)[] = []) {
  if (!jury.some((j) => j.nom.trim())) return;
  const avant = chargerJuryMemorise(code);
  const sigs = { ...avant?.signatures };
  jury.forEach((j, i) => { if (j.nom.trim() && signatures[i]) sigs[clePersonne(j.nom)] = signatures[i]!; });
  try { localStorage.setItem(cle(code), JSON.stringify({ jury, signatures: sigs })); } catch { /* stockage plein : rien de gardé */ }
}

/** Jury proposé pour une nouvelle session : le dernier mémorisé, sinon celui par défaut (même nombre de lignes). */
export function juryPropose(code: string, defaut: Jure[]): Jure[] {
  const m = chargerJuryMemorise(code);
  return m && m.jury.length === defaut.length && m.jury.some((j) => j.nom.trim()) ? m.jury.map((j) => ({ ...j })) : defaut;
}

/** Complète les signatures manquantes du jury affiché avec celles mémorisées (par nom). Renvoie null si rien ne change. */
export function signaturesMemorisees(code: string, jury: Jure[], actuelles: (string | undefined)[] = []): (string | undefined)[] | null {
  const m = chargerJuryMemorise(code);
  if (!m) return null;
  let change = false;
  const out = jury.map((j, i) => {
    if (actuelles[i] || !j.nom.trim()) return actuelles[i];
    const s = m.signatures[clePersonne(j.nom)];
    if (s) change = true;
    return s;
  });
  return change ? out : null;
}
