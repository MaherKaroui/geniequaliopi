import { describe, it, expect } from "vitest";
import { ipsJournal } from "@/lib/izilearn/trames";

describe("ipsJournal", () => {
  const a = { email: "sandrine.quiez13@gmail.com", prenom: "Serge", nom: "QUIEZ", contactId: "c1" };
  it("reprend l'IP du journal de connexions de la plateforme pour l'apprenant", () => {
    const p = { apprenants: [], journalConnexions: [
      { date: "01/12/2026 13:30:13", nom: "Serge QUIEZ", email: "sandrine.quiez13@gmail.com", role: "LCA Digital : apprenant", ip: "86.229.78.18", userAgent: "Mozilla/5.0" },
      { nom: "Autre PERSONNE", email: "x@y.fr", ip: "1.2.3.4" },
    ] };
    expect(ipsJournal(p, a)).toEqual(["86.229.78.18"]);
  });
  it("n'invente rien sans entrée pour l'apprenant", () => {
    expect(ipsJournal({ apprenants: [], logs: [{ email: "x@y.fr", ip: "1.2.3.4" }] }, a)).toEqual([]);
  });
});

import { analyserJournalIp } from "@/lib/izilearn/journalIp";
import { ipsJournalParJour } from "@/lib/izilearn/trames";

describe("analyserJournalIp", () => {
  const a = { email: "sandrine.quiez13@gmail.com", prenom: "Serge", nom: "QUIEZ" };
  it("lit la ligne copiée depuis « Connexions (IP) », même coupée après la date", () => {
    const t = "01/12/2026 13:30:13\t\nSerge QUIEZ\nsandrine.quiez13@gmail.com\nLCA Digital : apprenant\t86.229.78.18\tMozilla/5.0 (Linux; Android 10; K) Chrome/158.0.0.0 Mobile Safari/537.36\n02/12/2026 09:01:00\tAutre PERSONNE\tx@y.fr\tapprenant\t1.2.3.4\tMozilla";
    const e = analyserJournalIp(t);
    expect(e).toEqual([
      { date: "2026-12-01T13:30:13", nom: "Serge QUIEZ", email: "sandrine.quiez13@gmail.com", ip: "86.229.78.18" },
      { date: "2026-12-02T09:01:00", nom: "Autre PERSONNE", email: "x@y.fr", ip: "1.2.3.4" },
    ]);
    const p = { apprenants: [], journalConnexions: e };
    expect(ipsJournal(p, a)).toEqual(["86.229.78.18"]);
    expect([...ipsJournalParJour(p, a).entries()]).toEqual([["2026-12-01", ["86.229.78.18"]]]);
  });
  it("ignore les lignes sans adresse IP", () => {
    expect(analyserJournalIp("01/12/2026 13:30:13 Serge QUIEZ sans ip")).toEqual([]);
  });
});
