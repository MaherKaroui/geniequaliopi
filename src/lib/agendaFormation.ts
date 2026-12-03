import type { FormationInfo, OrganismeInfo, StagiaireInfo, DocEntry } from "@/types/qualiopi";
import { buildDocument } from "./docBuilder";
import { estJourFormation, estFormationHebdo } from "./joursFeries";
import { formationIncludesSaturday, parseDuree } from "./sampleData";
import { mailsStagiaire, typeDossier } from "./mails/mailsAutomatiques";

const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] || c));
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
function date(v: string): Date | null {
  const fr = v.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  const x = fr ? `${fr[3]}-${fr[2].padStart(2, "0")}-${fr[1].padStart(2, "0")}` : v.slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(x)) return null;
  const d = new Date(`${x}T12:00:00`);
  return Number.isNaN(d.getTime()) || iso(d) !== x ? null : d;
}
const formatDate = (v: string) => date(v)?.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) || "";

/** Strictly online: mixed and in-person sessions never receive an agenda capture. */
export function agendaEnLigne(f: Pick<FormationInfo, "modalites">): boolean {
  const m = f.modalites || "";
  return /distanciel|distance|en ligne|e-?learning|foad|visio|classe virtuelle|meet|zoom|teams|webex/i.test(m)
    && !/mixte|hybride|pr[ée]sentiel/i.test(m);
}

export interface AgendaEvent { id: string; title: string; date: string; start: string; end: string; cal: string; meet: string; location: string; desc: string }
export interface AgendaState {
  v: number; labels: { brand: string }; today: null; view: string; cursor: string; showNow: boolean; collapsed: boolean;
  user: { initial: string; color: string }; calendars: { id: string; name: string; color: string; on: boolean; group: string }[];
  events: AgendaEvent[];
}

/** Google creates the actual room in the organizer's account; this is not a meeting code. */
export function agendaAccesMeet(state: AgendaState): { url: string; label: string }[] {
  const links = [...new Set(state.events.map(e => e.meet).filter(Boolean))];
  return links.length
    ? links.map(url => ({ url, label: `Google Meet : ${url}` }))
    : [{ url: "https://meet.google.com/new", label: "Créer une réunion Google Meet" }];
}

/** Reuse a supplied Meet URL or the exact URL in the existing mail scenario; never create another code. */
export function lienAgendaMeet(o: OrganismeInfo, f: FormationInfo, s?: StagiaireInfo): string {
  const supplied = `${f.lienVisio || ""} ${f.lieu || ""}`.match(/https:\/\/meet\.google\.com\/[a-z]{3}-[a-z]{4}-[a-z]{3}/i)?.[0];
  if (supplied) return supplied;
  if (!s || f.creneauxAgenda !== undefined) return ""; // LMS: no synthetic access link.
  const mails = mailsStagiaire(o, f, s, typeDossier(o), new Date(2100, 0, 1), { allowMissingRecipientEmail: true });
  for (const mail of mails) for (const message of mail.messages) {
    const link = message.body.match(/https:\/\/meet\.google\.com\/[a-z]{3}-[a-z]{4}-[a-z]{3}/i)?.[0];
    if (link) return link;
  }
  return "";
}

export function agendaEvenements(o: OrganismeInfo, f: FormationInfo, s?: StagiaireInfo): AgendaEvent[] {
  if (!agendaEnLigne(f)) return [];
  const debut = date(s?.dateDebutFormation || f.dateDebut || ""), fin = date(s?.dateFinFormation || f.dateFin || "");
  if (!debut || !fin || fin < debut) return [];
  const meet = lienAgendaMeet(o, f, s);
  const result: AgendaEvent[] = [];
  const add = (jour: string, start: string, end: string, link = meet) => result.push({
    id: `formation_${result.length}`, title: f.intitule, date: jour, start, end, cal: "formation", meet: link,
    location: o.nom, desc: `Planning prévisionnel — ${f.intitule} — ${o.nom}`,
  });
  if (f.creneauxAgenda?.length) {
    const paris = (d: Date) => {
      const p = new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(d);
      const get = (k: string) => p.find(x => x.type === k)?.value || "";
      return { day: `${get("year")}-${get("month")}-${get("day")}`, time: `${get("hour")}:${get("minute")}` };
    };
    for (const slot of [...f.creneauxAgenda].sort((a, b) => a.debut.localeCompare(b.debut))) {
      const a = new Date(slot.debut), b = new Date(slot.fin);
      if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime()) || b <= a) continue;
      const start = paris(a), end = paris(b);
      if (start.day < iso(debut) || start.day > iso(fin) || start.day !== end.day) continue;
      const link = slot.lienVisio?.match(/https:\/\/meet\.google\.com\/[a-z]{3}-[a-z]{4}-[a-z]{3}/i)?.[0] || meet;
      add(start.day, start.time, end.time, link);
    }
    return result;
  }
  const blocs = (f.horairesSession?.blocs.length ? f.horairesSession.blocs : [{ horaire: "09h00 – 12h30" }, { horaire: "13h30 – 17h00" }])
    .flatMap(b => {
      const m = b.horaire.match(/(\d{1,2})[h:](\d{2})\s*[–—-]\s*(\d{1,2})[h:](\d{2})/);
      if (!m) return [];
      const a = +m[1] * 60 + +m[2], z = +m[3] * 60 + +m[4];
      return a >= 0 && z <= 1440 && z > a ? [{ a, z }] : [];
    });
  const duree = f.duree.replace(/(\d)\s*h\b/i, "$1 heures");
  if (!/\d+(?:[.,]\d+)?\s*heures?/i.test(duree)) return [];
  let restant = Math.round(parseDuree(duree).totalHours * 60);
  if (!(restant > 0)) return [];
  const jour = new Date(debut);
  let garde = 0;
  while (jour <= fin && restant > 0 && garde++ < 3660) {
    if (estJourFormation(jour, debut, fin, { includeSat: formationIncludesSaturday(f), hebdo: estFormationHebdo(f) })) {
      for (const { a, z } of blocs) {
        if (restant <= 0) break;
        const minutes = Math.min(restant, z - a);
        add(iso(jour), hhmm(a), hhmm(a + minutes));
        restant -= minutes;
      }
    }
    jour.setDate(jour.getDate() + 1);
  }
  return result;
}

export function agendaSemaines(o: OrganismeInfo, f: FormationInfo, s?: StagiaireInfo): AgendaState[] {
  const events = agendaEvenements(o, f, s);
  const semaines = new Map<string, AgendaEvent[]>();
  for (const event of events) {
    const d = date(event.date);
    if (!d) continue;
    d.setDate(d.getDate() - (d.getDay() + 6) % 7);
    const key = iso(d);
    semaines.set(key, [...(semaines.get(key) || []), event]);
  }
  return [...semaines].map(([cursor, events]) => ({
    v: 1, labels: { brand: o.nom }, today: null, view: "week", cursor, showNow: false, collapsed: false,
    user: { initial: o.nom.slice(0, 1).toUpperCase(), color: "#0b8043" },
    calendars: [{ id: "formation", name: f.intitule, color: "#039be5", on: true, group: "mine" }], events,
  }));
}

export function entreesAgenda(formations: FormationInfo[], stagiaires: StagiaireInfo[]): DocEntry[] {
  return formations.flatMap((f, fi) => !agendaEnLigne(f) ? [] : (stagiaires.length ? stagiaires.map((s, stagiaireIdx) => ({
    id: `c4i17_agenda_${fi}_${stagiaireIdx}`, nom: `CT4 - IND 17 AGENDA DE FORMATION EN LIGNE – ${s.prenom} ${s.nom}`,
    critere: 4, indicateur: 17, template: "agenda_formation", params: { fi, stagiaireIdx },
  })) : [{ id: `c4i17_agenda_${fi}`, nom: "CT4 - IND 17 AGENDA DE FORMATION EN LIGNE", critere: 4, indicateur: 17, template: "agenda_formation", params: { fi } }]));
}

export function genAgendaFormation(o: OrganismeInfo, f: FormationInfo, s?: StagiaireInfo): string {
  const semaines = agendaSemaines(o, f, s);
  if (!agendaEnLigne(f)) return "";
  return buildDocument({ org: o, title: "AGENDA DE FORMATION EN LIGNE", subtitle: `Indicateur 17 — ${f.intitule}${s ? ` — ${s.prenom} ${s.nom}` : ""}`, sections: [
    { heading: "Période de formation", content: `<p>Du ${esc(formatDate(s?.dateDebutFormation || f.dateDebut))} au ${esc(formatDate(s?.dateFinFormation || f.dateFin))} — ${esc(f.duree)}.</p><p>Agenda prévisionnel établi depuis les données du dossier ; il ne constitue pas un relevé de présence ni une preuve de réunion réalisée.</p>` },
  ], extraHtml: semaines.length ? semaines.map(state => `<div style="page-break-inside:avoid;margin:16px 0"><p><strong>Semaine du ${esc(formatDate(state.cursor))}</strong></p><div data-agenda-state="${esc(JSON.stringify(state))}"><p>Préparation de la capture de l’agenda…</p></div>${agendaAccesMeet(state).map(link => `<p><a href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">${esc(link.label)}</a></p>`).join("")}</div>`).join("") : "<p>Aucun créneau ne peut être établi sans dates, durée et horaires valides.</p>" });
}