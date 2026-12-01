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
