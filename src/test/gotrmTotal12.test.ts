import { describe, it, expect } from "vitest";
import { planGotrm } from "@/lib/edofAuto/gotrm";
const cand = (k: number) => ({ civilite: "M.", nom: `N${k}`, prenom: "P", numeroDossier: `D${k}` }) as never;
describe("GOTRM total 12", () => {
  it("3 saisis sur un planning de 12 : premiers créneaux du 02/11, délibération le 04/11 17h", () => {
    const s = { dateExamen: "2026-11-04", candidats: [0, 1, 2].map(cand) } as never;
    const p = planGotrm(s, { centre: { nom: "S", adresse: "", ville: "Alfortville" }, jury: [], gotrm: { dateOraux: "2026-11-02", dateEcrits: "2026-10-28", totalCandidats: 12 } } as never);
    expect(p.passages.map((x) => [x.date, x.debut])).toEqual([["2026-11-02", 480], ["2026-11-02", 600], ["2026-11-02", 780]]);
    expect(p.deliberation.debut).toBe(1020);
    expect(p.jFin).toBe("2026-11-04");
  });
});
