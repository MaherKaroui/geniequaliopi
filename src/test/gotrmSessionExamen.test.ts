import { describe, it, expect } from "vitest";
import { planSessionExamen, hm } from "@/lib/gotrm/sessionExamen";
import type { GotrmSession, GotrmCandidat } from "@/lib/gotrm/gotrmTypes";

const cand = (i: number, ok = true): GotrmCandidat => ({ id: String(i), civilite: "M.", nom: "N" + i, prenom: "P", dateNaissance: "", identifiant: "", dossierComplet: ok, motifIncomplet: "", parcours: "Formation continue", ccpVises: [], ordrePassage: i, msp1Date: "", msp1Horaire: "", msp2Date: "", msp2Horaire: "", ccpObtenus: [] });
const session = (n: number): GotrmSession => ({ intitule: "", dateDebut: "2026-12-11", dateFin: "", lieu: "", jury: [], surveillants: [], organisme: {} as never, candidats: [...Array(n)].map((_, i) => cand(i + 1, i < 3)) });

describe("planning session GOTRM", () => {
  it("place les 3 jours sur des jours ouvrés consécutifs", () => {
    const p = planSessionExamen(session(3));
    expect([p.j1, p.j2, p.j3]).toEqual(["2026-12-11", "2026-12-14", "2026-12-15"]);
  });
  it("enchaîne les passages de 2 h 20 avec pause déjeuner", () => {
    const p = planSessionExamen(session(3));
    expect(p.passages.map((x) => `${hm(x.debut)}-${hm(x.fin)}`)).toEqual(["9h00-11h20", "13h30-15h50", "15h50-18h10"]);
  });
  it("convoque les candidats au moins un mois avant et compte inscrits/présents", () => {
    const p = planSessionExamen(session(4));
    expect(p.convocCandidats <= "2026-11-10").toBe(true);
    expect([p.inscrits, p.presents]).toEqual([4, 3]);
  });
});
