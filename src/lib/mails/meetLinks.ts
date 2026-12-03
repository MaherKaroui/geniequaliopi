import type { FormationInfo, OrganismeInfo, StagiaireInfo } from "@/types/qualiopi";

export const LIENS_MEET_FOURNIS = [
  "https://meet.google.com/qfv-gjxn-qke",
  "https://meet.google.com/dyu-dxfg-xsk",
  "https://meet.google.com/cki-pyxa-sks",
  "https://meet.google.com/rmp-eqjn-bej",
  "https://meet.google.com/aia-tmsv-urn",
  "https://meet.google.com/dbz-yxuq-ksu",
] as const;

/** Stable distribution keeps previews and re-exports on the same user-supplied URL. */
export function lienMeetMail(o: OrganismeInfo, f: FormationInfo, s?: StagiaireInfo): string {
  const explicit = `${f.lienVisio || ""} ${f.lieu || ""}`.match(/(?:https:\/\/)?meet\.google\.com\/[a-z]{3}-[a-z]{4}-[a-z]{3}/i)?.[0];
  if (explicit) return explicit.startsWith("https://") ? explicit : `https://${explicit}`;
  const key = [o.nom, f.intitule, s?.dateDebutFormation || f.dateDebut, s?.dateFinFormation || f.dateFin, s?.email, s?.prenom, s?.nom].join("|");
  let hash = 2166136261;
  for (const char of key) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619) >>> 0;
  return LIENS_MEET_FOURNIS[hash % LIENS_MEET_FOURNIS.length];
}