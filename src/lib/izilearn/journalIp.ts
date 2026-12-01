/**
 * Journal « Connexions (IP) » d'IZILearn collé dans l'espace Génie : lignes réelles
 * (date, nom, e-mail, rôle, IP, navigateur) conservées dans le navigateur (izilearn-connexions-ip).
 * Rien n'est inventé : seules les lignes contenant une IP et une date sont gardées.
 */
export interface EntreeJournalIp { date: string; nom: string; email: string; ip: string }

const CLE = "izilearn-connexions-ip";
const DATE_RE = /(\d{2})\/(\d{2})\/(\d{4})[ T]+(\d{1,2}):(\d{2})(?::(\d{2}))?/g;
const IP_RE = /\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/;
const EMAIL_RE = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/;

/** Découpe le texte copié depuis IZILearn en entrées, une par date relevée. */
export function analyserJournalIp(texte: string): EntreeJournalIp[] {
  const out: EntreeJournalIp[] = [];
  const marques = [...texte.matchAll(DATE_RE)];
  marques.forEach((m, i) => {
    const bloc = texte.slice(m.index! + m[0].length, i + 1 < marques.length ? marques[i + 1].index : texte.length);
    const ip = bloc.match(IP_RE)?.[0];
    if (!ip) return;
    const email = bloc.match(EMAIL_RE)?.[0] || "";
    const avant = (email ? bloc.slice(0, bloc.indexOf(email)) : bloc.split(/\t|\n/).find((x) => x.trim()) || "").replace(/\s+/g, " ").trim();
    const [, jj, mm, aaaa, h, mi, s] = m;
    const date = `${aaaa}-${mm}-${jj}T${h.padStart(2, "0")}:${mi}:${s || "00"}`;
    out.push({ date, nom: avant, email: email.toLowerCase(), ip });
  });
  return out;
}

const cleEntree = (e: EntreeJournalIp) => `${e.date}|${e.email || e.nom.toLowerCase()}|${e.ip}`;

export function fusionnerJournal(a: EntreeJournalIp[], b: EntreeJournalIp[]): EntreeJournalIp[] {
  const m = new Map<string, EntreeJournalIp>();
  for (const e of [...a, ...b]) m.set(cleEntree(e), e);
  return [...m.values()].sort((x, y) => x.date.localeCompare(y.date));
}

export function chargerJournalIp(): EntreeJournalIp[] {
  try {
    const v = JSON.parse(localStorage.getItem(CLE) || "[]");
    return Array.isArray(v) ? v.filter((e) => e && typeof e.ip === "string" && typeof e.date === "string") : [];
  } catch { return []; }
}

export function enregistrerJournalIp(j: EntreeJournalIp[]): boolean {
  try { localStorage.setItem(CLE, JSON.stringify(j)); return true; } catch { return false; }
}
