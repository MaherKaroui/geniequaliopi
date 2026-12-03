import { describe, expect, it } from "vitest";
import { agendaAccesMeet, agendaEnLigne, agendaEvenements, agendaSemaines, entreesAgenda, lienAgendaMeet } from "@/lib/agendaFormation";
import { SAMPLE_FORMATIONS, SAMPLE_ORGANISME, SAMPLE_STAGIAIRES } from "@/lib/sampleData";
import { mailsStagiaire } from "@/lib/mails/mailsAutomatiques";
import { mailsModeles } from "@/lib/izilearn/mails";
import { getFullCatalog } from "@/lib/documentGenerator";
import { LIENS_MEET_FOURNIS, lienMeetMail } from "@/lib/mails/meetLinks";
import { calendrierVAE } from "@/lib/vae/vaeProfil";
import { buildBdcContext, seancesFor } from "@/lib/bdc/bdcModel";

const o = { ...SAMPLE_ORGANISME, nom: "Centre Test Agenda", typesActions: ["actions-formation" as const] };
const f = { ...SAMPLE_FORMATIONS[0], intitule: "Formation en ligne", modalites: "en ligne", dateDebut: "2026-11-30", dateFin: "2026-12-04", duree: "10 heures", horairesSession: { blocs: [{ label: "Matin", horaire: "10h00 – 12h00" }], heuresParJour: 2 } };
const s = { ...SAMPLE_STAGIAIRES[0], dateDebutFormation: "", dateFinFormation: "" };

describe("Agenda IND 17", () => {
  it("utilise un des six liens fournis pour l’agenda Qualiopi même avec des créneaux LMS", () => {
    const [state] = agendaSemaines(o, { ...f, lienVisio: "", lieu: "", creneauxAgenda: [] }, s);
    const expected = lienMeetMail(o, { ...f, lienVisio: "", lieu: "" }, s);
    expect(LIENS_MEET_FOURNIS).toContain(expected);
    expect(state.events.map(e => e.meet)).toEqual(Array(5).fill(expected));
    expect(agendaAccesMeet(state).map(link => link.url)).toEqual([expected]);
  });
  it("utilise aussi la banque de liens pour les agendas sans stagiaire", () => {
    const formation = { ...f, lienVisio: "", lieu: "" };
    expect(LIENS_MEET_FOURNIS).toContain(lienAgendaMeet(o, formation));
    expect(lienAgendaMeet(o, { ...formation })).toBe(lienAgendaMeet(o, formation));
  });
  it("conserve chaque lien Meet existant sans proposer une autre réunion", () => {
    const [state] = agendaSemaines(o, { ...f, lienVisio: "https://meet.google.com/abc-defg-hij", creneauxAgenda: [] }, s);
    expect(agendaAccesMeet(state).map(link => link.url)).toEqual(["https://meet.google.com/abc-defg-hij"]);
  });
  it("est proposé uniquement en ligne, jamais en présentiel ou mixte", () => {
    for (const modalites of ["en ligne", "Distanciel", "FOAD", "e-learning", "Visioconférence"]) expect(agendaEnLigne({ modalites })).toBe(true);
    for (const modalites of ["Présentiel", "Mixte", "hybride", "distanciel et présentiel", ""]) expect(entreesAgenda([{ ...f, modalites }], [s])).toEqual([]);
  });
  it("est classé dans le critère 4 indicateur 17", () => {
    const [entry] = entreesAgenda([f], [s]);
    expect([entry.critere, entry.indicateur, entry.template]).toEqual([4, 17, "agenda_formation"]);
    expect(getFullCatalog(o, f, [s]).some(e => e.template === "agenda_formation")).toBe(true);
  });
  it("respecte les dates, les horaires et les 10 heures saisies", () => {
    const events = agendaEvenements(o, f, s);
    expect(events.map(e => [e.date, e.start, e.end])).toEqual(["2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04"].map(d => [d, "10:00", "12:00"]));
  });
  it("respecte le rythme CFA d’une semaine école puis trois semaines entreprise", () => {
    const formation = {
      ...f,
      dateDebut: "2026-11-30",
      dateFin: "2027-01-29",
      duree: "28 heures",
      rythmeAlternance: "1 semaine CFA / 3 semaines entreprise",
    };
    expect(agendaSemaines(o, formation, s).map(w => w.cursor)).toEqual(["2026-11-30", "2026-12-28", "2027-01-25"]);
    expect(agendaEvenements(o, formation, s).map(e => e.date)).toEqual([
      "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04",
      "2026-12-28", "2026-12-29", "2026-12-30", "2026-12-31",
      "2027-01-25", "2027-01-26", "2027-01-27", "2027-01-28", "2027-01-29",
    ]);
  });
  it("applique le rythme CFA par défaut dans la génération rapide", () => {
    const formation = {
      ...f,
      typeAction: "apprentissage" as const,
      rythmeAlternance: "",
      dateDebut: "2026-11-30",
      dateFin: "2026-12-28",
      duree: "12 heures",
    };
    expect(agendaSemaines(o, formation, s).map(w => w.cursor)).toEqual(["2026-11-30", "2026-12-28"]);
  });
  it("retire aussi les créneaux IZILearn placés pendant les semaines entreprise", () => {
    const formation = {
      ...f,
      dateDebut: "2026-11-30",
      dateFin: "2026-12-28",
      rythmeAlternance: "1 semaine CFA / 3 semaines entreprise",
      creneauxAgenda: [
        { debut: "2026-12-01T09:00:00Z", fin: "2026-12-01T11:00:00Z" },
        { debut: "2026-12-08T09:00:00Z", fin: "2026-12-08T11:00:00Z" },
        { debut: "2026-12-28T09:00:00Z", fin: "2026-12-28T11:00:00Z" },
      ],
    };
    expect(agendaEvenements(o, formation, s).map(e => e.date)).toEqual(["2026-12-01", "2026-12-28"]);
  });
  it("limite le dernier créneau à la durée restante", () => {
    const events = agendaEvenements(o, { ...f, duree: "3 heures" }, s);
    expect(events.map(e => [e.start, e.end])).toEqual([["10:00", "12:00"], ["10:00", "11:00"]]);
  });
  it("privilégie les dates individuelles", () => {
    expect(agendaEvenements(o, f, { ...s, dateDebutFormation: "2026-12-02", dateFinFormation: "2026-12-03" }).map(e => e.date)).toEqual(["2026-12-02", "2026-12-03"]);
  });
  it("reprend exactement le lien déjà utilisé dans le mail Meet", () => {
    const formation = { ...f, modalites: "en ligne" };
    const mail = mailsStagiaire(o, formation, s, "actions-formation", new Date(2100, 0, 1)).find(m => m.key === "af_connexion");
    const link = mail?.messages[0].body.match(/https:\/\/meet\.google\.com\/[a-z]{3}-[a-z]{4}-[a-z]{3}/)?.[0];
    expect(link).toBeTruthy();
    expect(lienAgendaMeet(o, formation, s)).toBe(link);
  });
  it("reprend le lien réel LMS et partage le repli fourni avec le mail", () => {
    const formation = { ...f, modalites: "distanciel", lienVisio: "https://meet.google.com/abc-defg-hij", creneauxAgenda: [] };
    expect(agendaEvenements(o, formation, s).map(e => e.meet)).toEqual(Array(5).fill("https://meet.google.com/abc-defg-hij"));
    expect(mailsModeles(o, formation, s).find(m => m.key === "af_connexion")?.corpsHtml).toContain(formation.lienVisio);
    expect(lienAgendaMeet(o, { ...formation, lienVisio: "", lieu: "" }, s)).toBe(lienMeetMail(o, { ...formation, lienVisio: "", lieu: "" }, s));
  });
  it("conserve les créneaux explicites, même irréguliers ou le samedi", () => {
    const formation = { ...f, dateFin: "2026-12-07", creneauxAgenda: [{ debut: "2026-12-01T17:00:00Z", fin: "2026-12-01T19:30:00Z" }, { debut: "2026-12-05T08:00:00Z", fin: "2026-12-05T10:00:00Z" }] };
    expect(agendaEvenements(o, formation, s).map(e => [e.date, e.start, e.end])).toEqual([["2026-12-01", "18:00", "20:30"], ["2026-12-05", "09:00", "11:00"]]);
  });
  it("affiche le nom de formation et de l’OF et couvre chaque semaine active", () => {
    const weeks = agendaSemaines(o, { ...f, dateFin: "2026-12-07", duree: "12 heures" }, s);
    expect(weeks.map(w => w.cursor)).toEqual(["2026-11-30", "2026-12-07"]);
    expect(weeks[0].events[0].title).toBe("Formation en ligne");
    expect(weeks[0].events[0].location).toBe("Centre Test Agenda");
  });
  it("reprend les séances VAE de deux heures au lieu de journées de sept heures", () => {
    const organisme = { ...o, typesActions: ["vae" as const] };
    const formation = { ...f, dateDebut: "2026-11-02", dateFin: "2026-11-27", duree: "6 heures" };
    const events = agendaEvenements(organisme, formation, s);
    expect(events.map(e => [e.date, e.start, e.end])).toEqual([
      ["2026-11-02", "09:30", "11:30"],
      ["2026-11-16", "09:30", "11:30"],
      ["2026-11-27", "09:30", "11:30"],
    ]);
    expect(events.map(e => [e.date, e.start, e.end])).toEqual(calendrierVAE(s, formation).map(x => [
      `${x.date.getFullYear()}-${String(x.date.getMonth() + 1).padStart(2, "0")}-${String(x.date.getDate()).padStart(2, "0")}`,
      x.debut.replace("h", ":"), x.fin.replace("h", ":"),
    ]));
  });
  it("reprend les dates et horaires variables du planning BC, sans journée de sept heures", () => {
    const organisme = { ...o, typesActions: ["bilans-competences" as const] };
    const formation = { ...f, dateDebut: "2026-11-02", dateFin: "2026-11-27", duree: "7 heures" };
    const events = agendaEvenements(organisme, formation, s);
    const ctx = buildBdcContext(organisme, formation, [s]);
    const seances = seancesFor(ctx, ctx.beneficiaires[0]);
    expect(events.map(e => [e.date, e.start, e.end])).toEqual(seances.map(x => [
      `${x.date.getFullYear()}-${String(x.date.getMonth() + 1).padStart(2, "0")}-${String(x.date.getDate()).padStart(2, "0")}`,
      x.heureDebut, x.heureFin,
    ]));
    expect(events).toHaveLength(4);
    expect(events.reduce((sum, e) => sum + (+e.end.slice(0, 2) * 60 + +e.end.slice(3)) - (+e.start.slice(0, 2) * 60 + +e.start.slice(3)), 0)).toBe(420);
    expect(events.every(e => (+e.end.slice(0, 2) * 60 + +e.end.slice(3)) - (+e.start.slice(0, 2) * 60 + +e.start.slice(3)) <= 180)).toBe(true);
  });
  it("conserve le planning BC exact de chaque bénéficiaire dans un dossier groupé", () => {
    const organisme = { ...o, typesActions: ["bilans-competences" as const] };
    const formation = { ...f, dateDebut: "2026-11-02", dateFin: "2026-11-27", duree: "7 heures" };
    const autre = { ...s, prenom: "Nora", nom: "DELTA", email: "nora.delta@example.fr" };
    const stagiaires = [s, autre];
    const ctx = buildBdcContext(organisme, formation, stagiaires);
    for (const [stagiaireIdx, stagiaire] of stagiaires.entries()) {
      const events = agendaEvenements(organisme, formation, stagiaire, { stagiaires, stagiaireIdx });
      const seances = seancesFor(ctx, ctx.beneficiaires[stagiaireIdx]);
      expect(events.map(e => [e.date, e.start, e.end])).toEqual(seances.map(x => [
        `${x.date.getFullYear()}-${String(x.date.getMonth() + 1).padStart(2, "0")}-${String(x.date.getDate()).padStart(2, "0")}`,
        x.heureDebut, x.heureFin,
      ]));
    }
  });
  it("ne génère aucun événement sans dates ou durée", () => {
    expect(agendaEvenements(o, { ...f, dateDebut: "" }, s)).toEqual([]);
    expect(agendaEvenements(o, { ...f, duree: "" }, s)).toEqual([]);
  });
});