import type { FormationInfo, OrganismeInfo, StagiaireInfo, DocEntry } from "@/types/qualiopi";
import { estJourFormation, estFormationHebdo } from "./joursFeries";
import { formationIncludesSaturday, parseDuree } from "./sampleData";
import { lienMeetMail } from "./mails/meetLinks";
import { semainesEcole } from "./calendrierMissionsCFA";
import { calendrierVAE } from "./vae/vaeProfil";
import { buildBdcContext, seancesFor } from "./bdc/bdcModel";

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
const heureAgenda = (value: string): string | null => {
  const m = value.trim().match(/^(\d{1,2})(?::|h)(\d{2})$/i);
  if (!m) return null;
  const minutes = +m[1] * 60 + +m[2];
  return +m[2] < 60 && minutes < 1440 ? hhmm(minutes) : null;
};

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

/** Share the mail's explicit URL or stable user-supplied fallback, including LMS agendas. */
export function lienAgendaMeet(o: OrganismeInfo, f: FormationInfo, s?: StagiaireInfo): string {
  return lienMeetMail(o, f, s);
}

interface AgendaPlanning {
  stagiaires?: StagiaireInfo[];
  stagiaireIdx?: number;
}

export function agendaEvenements(o: OrganismeInfo, f: FormationInfo, s?: StagiaireInfo, planning: AgendaPlanning = {}): AgendaEvent[] {
  if (!agendaEnLigne(f)) return [];
  const debut = date(s?.dateDebutFormation || f.dateDebut || ""), fin = date(s?.dateFinFormation || f.dateFin || "");
  if (!debut || !fin || fin < debut) return [];
  const meet = lienAgendaMeet(o, f, s);
  const types = o.typesActions || [];
  const estVAE = f.typeAction === "vae" || (!f.typeAction && (types.includes("vae") || /validation des acquis|\bVAE\b/i.test(f.intitule)));
  const estBDC = f.typeAction === "bilans-competences" || (!f.typeAction && ((types.length === 1 && types[0] === "bilans-competences") || /bilan de comp[ée]tences/i.test(f.intitule)));
  const enAlternance = f.typeAction === "apprentissage" || (!f.typeAction && types.includes("apprentissage")) || Boolean(f.rythmeAlternance?.trim());
  const semainesCfa = enAlternance ? new Set(semainesEcole(f, s).map(iso)) : null;
  const estSemaineCfa = (jour: Date) => {
    if (!semainesCfa) return true;
    const lundi = new Date(jour);
    lundi.setDate(lundi.getDate() - (lundi.getDay() + 6) % 7);
    return semainesCfa.has(iso(lundi));
  };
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
      if (start.day < iso(debut) || start.day > iso(fin) || start.day !== end.day || !estSemaineCfa(date(start.day)!)) continue;
      const link = slot.lienVisio?.match(/https:\/\/meet\.google\.com\/[a-z]{3}-[a-z]{4}-[a-z]{3}/i)?.[0] || meet;
      add(start.day, start.time, end.time, link);
    }
    return result;
  }
  // VAE et bilan de compétences : reprendre les séances du dossier, jamais des journées de 7 h.
  if (estVAE) {
    for (const seance of calendrierVAE(s || ({} as StagiaireInfo), f)) {
      const start = heureAgenda(seance.debut), end = heureAgenda(seance.fin), jour = iso(seance.date);
      if (start && end && jour >= iso(debut) && jour <= iso(fin)) add(jour, start, end);
    }
    return result;
  }
  if (estBDC) {
    const beneficiaires = planning.stagiaires?.length ? planning.stagiaires : s ? [s] : [];
    const rang = s ? Math.max(0, planning.stagiaireIdx ?? beneficiaires.findIndex(x => x === s || (x.email && x.email === s.email) || (x.nom === s.nom && x.prenom === s.prenom))) : 0;
    const ctx = buildBdcContext(o, f, beneficiaires);
    for (const seance of seancesFor(ctx, ctx.beneficiaires[rang] || ctx.beneficiaires[0])) {
      const start = heureAgenda(seance.heureDebut), end = heureAgenda(seance.heureFin), jour = iso(seance.date);
      if (start && end && jour >= iso(debut) && jour <= iso(fin)) add(jour, start, end);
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
    if (estSemaineCfa(jour) && estJourFormation(jour, debut, fin, { includeSat: formationIncludesSaturday(f), hebdo: estFormationHebdo(f) })) {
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

export function agendaSemaines(o: OrganismeInfo, f: FormationInfo, s?: StagiaireInfo, planning: AgendaPlanning = {}): AgendaState[] {
  const events = agendaEvenements(o, f, s, planning);
  const semaines = new Map<string, AgendaEvent[]>();
  for (const event of events) {
    const d = date(event.date);
    if (!d) continue;
    d.setDate(d.getDate() - (d.getDay() + 6) % 7);
    const key = iso(d);
    semaines.set(key, [...(semaines.get(key) || []), event]);
  }
  return [...semaines].map(([cursor, events]) => ({
    v: 1, labels: { brand: "Agenda" }, today: null, view: "week", cursor, showNow: false, collapsed: false,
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

export function genAgendaFormation(o: OrganismeInfo, f: FormationInfo, s?: StagiaireInfo, planning: AgendaPlanning = {}): string {
  const semaines = agendaSemaines(o, f, s, planning);
  if (!agendaEnLigne(f)) return "";
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>${esc(o.nom)} — ${esc(f.intitule)}</title><style>body{margin:0}img{display:block;width:100%;height:auto}</style></head><body>${semaines.length ? semaines.map(state => `<div data-agenda-state="${esc(JSON.stringify(state))}">Préparation de la capture de l’agenda…</div>`).join("") : "<p>Aucun créneau ne peut être établi sans dates, durée et horaires valides.</p>"}</body></html>`;
}