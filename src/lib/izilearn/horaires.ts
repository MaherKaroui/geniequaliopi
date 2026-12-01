/**
 * Planning réel d'une session IZILearn (créneaux) : durée totale, nombre de jours et
 * horaires types. Les pièces reprennent ces valeurs au lieu du 09h00–12h30 / 13h30–17h00
 * par défaut, pour que convocation, programme, émargement et connexions disent la même chose.
 */
import type { HorairesSession } from "@/types/qualiopi";
import type { IzSlot } from "./types";

const hhmm = (x: Date) => `${String(x.getHours()).padStart(2, "0")}h${String(x.getMinutes()).padStart(2, "0")}`;
const cleJour = (x: Date) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
const arrondi = (h: number) => Math.round(h * 100) / 100;

export interface PlanningSession { totalHeures: number; jours: number; horaires?: HorairesSession }

export function planningCreneaux(creneaux: IzSlot[]): PlanningSession {
  const parJour = new Map<string, { debut: Date; fin: Date; matin: boolean }[]>();
  let secondes = 0;
  for (const sl of creneaux) {
    const debut = new Date(sl.debut), fin = new Date(sl.fin);
    if (Number.isNaN(debut.getTime()) || Number.isNaN(fin.getTime()) || fin <= debut) continue;
    secondes += (fin.getTime() - debut.getTime()) / 1000;
    const k = cleJour(debut);
    parJour.set(k, [...(parJour.get(k) || []), { debut, fin, matin: sl.demiJournee === "matin" }]);
  }
  if (!parJour.size) return { totalHeures: 0, jours: 0 };
  // Journée type = la combinaison d'horaires la plus fréquente.
  const types = new Map<string, { n: number; blocs: HorairesSession["blocs"]; heures: number }>();
  for (const blocs of parJour.values()) {
    const tries = blocs.sort((a, b) => a.debut.getTime() - b.debut.getTime());
    const b = tries.map((x) => ({ label: x.matin ? "Matin" : "Après-midi", horaire: `${hhmm(x.debut)} – ${hhmm(x.fin)}` }));
    const k = b.map((x) => x.horaire).join("|");
    const heures = tries.reduce((n, x) => n + (x.fin.getTime() - x.debut.getTime()) / 3_600_000, 0);
    const cur = types.get(k);
    types.set(k, { n: (cur?.n || 0) + 1, blocs: b, heures });
  }
  const type = [...types.values()].sort((a, b) => b.n - a.n)[0];
  return {
    totalHeures: arrondi(secondes / 3600),
    jours: parJour.size,
    horaires: { blocs: type.blocs, heuresParJour: arrondi(type.heures), variable: types.size > 1 },
  };
}
