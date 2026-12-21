import { describe, expect, it } from "vitest";
import { generateDocumentById, joursEmargementStagiaire } from "@/lib/documentGenerator";
import { cleSeance, definirSignatureSeance, isoDepuisLibelle, unirJours } from "@/lib/signaturesSeances";
import { ORG_TEST, FORMATIONS_TEST, STAGIAIRES_TEST } from "./dossierAudit.harness";

const UNIQUE = "data:image/png;base64,UNIQUE";
const MATIN = "data:image/png;base64,MATIN1";
const FORM = "data:image/png;base64,FORMATEUR1";
const f0 = { ...Object.values(FORMATIONS_TEST)[0], dateDebut: "2025-03-03", dateFin: "2025-03-04", formateurSignatureUrl: UNIQUE };
const s0 = { ...STAGIAIRES_TEST[0], dateDebutFormation: "", dateFinFormation: "", signatureUrl: UNIQUE };
const feuille = (f: typeof f0, s: typeof s0) => generateDocumentById("t", "emargement_stagiaire", { stagiaireIdx: 0 }, ORG_TEST, f, [s]);
const compter = (html: string, motif: string) => html.split(motif).length - 1;

describe("Émargement — une signature par demi-journée", () => {
  it("désactivée : la signature unique est reprise sur toutes les séances", () => {
    expect(joursEmargementStagiaire(s0, f0).map(j => j.iso)).toEqual(["2025-03-03", "2025-03-04"]);
    expect(compter(feuille(f0, s0), UNIQUE)).toBe(8);
  });

  it("activée : seule la séance signée porte sa signature, les autres restent vides", () => {
    const f = { ...f0, signaturesParDemiJournee: true, formateurSignaturesSeances: { [cleSeance("2025-03-04", 1)]: FORM } };
    const s = { ...s0, signaturesSeances: definirSignatureSeance(undefined, "2025-03-03", 0, MATIN) };
    const html = feuille(f, s);
    expect(compter(html, MATIN)).toBe(1);
    expect(compter(html, FORM)).toBe(1);
    expect(html).not.toContain(UNIQUE);
    expect(html).not.toContain("Signé ");
  });

  it("feuille collective : même règle, la signature unique n'est plus recopiée", () => {
    const groupe = (f: typeof f0, s: typeof s0) => generateDocumentById("t", "emargement_jour", {}, ORG_TEST, { ...f, modalites: "Présentiel" }, [s]);
    expect(groupe(f0, s0)).toContain(UNIQUE);
    const html = groupe({ ...f0, signaturesParDemiJournee: true }, { ...s0, signaturesSeances: { [cleSeance("2025-03-04", 0)]: MATIN } });
    expect(compter(html, MATIN)).toBe(1);
    // le formateur n'a aucune signature par séance : sa signature habituelle reste posée
    expect(compter(html, UNIQUE)).toBe(4);
    expect(isoDepuisLibelle("mardi 4 mars 2025")).toBe("2025-03-04");
  });

  it("formateur sans signature par séance : sa signature habituelle est reprise, celle du stagiaire reste par séance", () => {
    const html = feuille({ ...f0, signaturesParDemiJournee: true }, { ...s0, signaturesSeances: definirSignatureSeance(undefined, "2025-03-03", 0, MATIN) });
    expect(compter(html, MATIN)).toBe(1);
    expect(compter(html, UNIQUE)).toBe(4);
  });

  it("le formateur peut signer les séances d'un stagiaire aux dates individuelles", () => {
    const s = { ...s0, dateDebutFormation: "2025-04-07", dateFinFormation: "2025-04-08" };
    const jours = unirJours(joursEmargementStagiaire(undefined, f0), joursEmargementStagiaire(s, f0)).map(j => j.iso);
    expect(jours).toEqual(["2025-03-03", "2025-03-04", "2025-04-07", "2025-04-08"]);
    const html = feuille({ ...f0, signaturesParDemiJournee: true, formateurSignaturesSeances: { [cleSeance("2025-04-07", 0)]: FORM } }, s);
    expect(compter(html, FORM)).toBe(1);
  });
});
