import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { existsSync, readFileSync } from "fs";
import { join } from "path";
import { PDFDocument } from "pdf-lib";
import type { Contexte } from "@/lib/izilearn/pieces";
import type { IzPayload } from "@/lib/izilearn/types";
import { candidatsSession, codeExamen, genererExamen, juresManquants, reglagesParDefaut } from "@/lib/izilearn/examenCertificateur";

// Modèles du certificateur et polices manuscrites lus dans public/ (le navigateur les charge par fetch).
beforeAll(() => {
  vi.stubGlobal("fetch", async (url: string) => {
    const f = join(process.cwd(), "public", decodeURIComponent(String(url)).replace(/^\//, ""));
    if (!existsSync(f)) return new Response(null, { status: 404 });
    return new Response(readFileSync(f));
  });
});
afterAll(() => vi.unstubAllGlobals());

// Session et apprenants fictifs (aucune personne réelle).
function cxDe(code: string, intitule: string): Contexte {
  const apprenants = [["ESSAI", "Lina"], ["EXEMPLE", "Sofia"]].map(([nom, prenom], i) => ({
    inscriptionId: `i${i}`, contactId: `c${i}`, civilite: "Mme", prenom, nom, email: `${prenom.toLowerCase()}@exemple.fr`, statut: "termine",
    dateNaissance: `1995-0${i + 1}-10`, signatures: [], connexions: [],
  }));
  const p = {
    version: 1, source: { app: "izilearn", url: "", orgId: "org", sessionId: "ses" },
    organisme: { id: "org", nom: "CENTRE D'ESSAI", ville: "Paris" },
    formation: { id: "f", intitule, codeCertification: code, typeAction: "actions-formation", modules: [], blocs: [], dureeHeures: 21 },
    session: { id: "ses", dateDebut: "2026-11-02", dateFin: "2026-11-06", modalite: "presentiel", formateur: "Formatrice Test" },
    creneaux: [], apprenants,
  } as unknown as IzPayload;
  return {
    p,
    o: { nom: "CENTRE D'ESSAI", adresse: "1 rue de l'Essai", codePostal: "75004", ville: "Paris" },
    f: { intitule, codeRNCP: code },
    stagiaires: apprenants.map((a) => ({ civilite: "Mme", nom: a.nom, prenom: a.prenom, email: a.email, telephone: "", entreprise: "", poste: "", dateNaissance: a.dateNaissance })),
  } as unknown as Contexte;
}

const pages = async (b: Uint8Array) => (await PDFDocument.load(b)).getPageCount();

describe("Espace IZILearn — session d'examen du certificateur", () => {
  it("ne concerne que RS7650 et RS7121", () => {
    expect(codeExamen(cxDe("RS7650", "Cils"))).toBe("RS7650");
    expect(codeExamen(cxDe("RS7121", "Barbe"))).toBe("RS7121");
    expect(codeExamen(cxDe("RS7302", "Ongles"))).toBe("RS7302");
    expect(codeExamen(cxDe("RS6861", "Formation"))).toBe("RS6861");
    expect(codeExamen(cxDe("RS7814", "Cils"))).toBeNull();
    expect(codeExamen(cxDe("", "Formation Word"))).toBeNull();
  });

  it("reprend les apprenants de la session comme candidats", () => {
    const c = candidatsSession(cxDe("RS7650", "Cils"), "RS7650");
    expect(c.map((x) => `${x.prenom} ${x.nom}`)).toEqual(["Lina ESSAI", "Sofia EXEMPLE"]);
    expect(c[0]).toMatchObject({ codeCertif: "RS7650", dateDebut: "2026-11-02", dateFin: "2026-11-06", dureeHeures: 21 });
  });

  it("RS7650 : 4 rendus par stagiaire, le PV et les documents communs, sans feuille d'émargement EDOF", async () => {
    const cx = cxDe("RS7650", "Cils");
    const r = reglagesParDefaut("RS7650", cx);
    expect(juresManquants(r)).toBe(0);
    const f = await genererExamen(cx, "RS7650", r);
    const noms = f.map((x) => x.chemin.split("/").pop());
    expect(noms.filter((n) => n === "3_Evaluation_theorique_FS063.pdf")).toHaveLength(2);
    expect(noms).toContain("PV_session_2026-11-06.pdf");
    expect(noms).toEqual(expect.arrayContaining(["Reglement_d_evaluation.pdf", "Referentiel_RS7650.pdf"]));
    expect(noms.some((n) => /emargement/i.test(n || ""))).toBe(false);
    expect(f.filter((x) => x.apprenantIdx === 0)).toHaveLength(4);
    expect(f.filter((x) => x.apprenantIdx === 1)).toHaveLength(4);
    expect(f.find((x) => x.chemin.includes("PV_session"))?.apprenantIdx).toBeNull();
    for (const x of f) expect(await pages(x.donnees)).toBeGreaterThan(0);
  }, 60000);

  it("RS7121 : sujet écrit et grille Excel du jury par stagiaire, PV de session", async () => {
    const cx = cxDe("RS7121", "Barbe");
    const r = reglagesParDefaut("RS7121", cx);
    expect(juresManquants(r)).toBe(3);
    r.jury = r.jury.map((j, k) => ({ ...j, nom: k < 3 ? `Juré ${k + 1}` : "" }));
    const f = await genererExamen(cx, "RS7121", r);
    const noms = f.map((x) => x.chemin.split("/").pop());
    expect(noms.filter((n) => n === "1_Epreuve_ecrite_RS7121.pdf")).toHaveLength(2);
    expect(noms.filter((n) => n === "2_Grille_jury_RS7121.xlsx")).toHaveLength(2);
    expect(noms).toContain("PV_session_2026-11-06.pdf");
    expect(f.filter((x) => x.apprenantIdx === 1).length).toBeGreaterThanOrEqual(2);
  }, 60000);
});

describe("Espace IZILearn — session d'examen sur la fiche France Compétences", () => {
  for (const code of ["RS7302", "RS6861"] as const) {
    it(`${code} : 4 rendus par stagiaire et le PV, construits sur la fiche`, async () => {
      const cx = cxDe(code, "Formation");
      const r = reglagesParDefaut(code, cx);
      r.jury = r.jury.map((j, k) => ({ ...j, nom: `Juré ${k + 1}` }));
      const f = await genererExamen(cx, code, r);
      const noms = f.map((x) => x.chemin.split("/").pop());
      expect(noms.filter((n) => n === "3_Evaluation_des_connaissances.pdf")).toHaveLength(2);
      expect(noms.filter((n) => n === "4_Grille_evaluation_des_competences.pdf")).toHaveLength(2);
      expect(noms).toContain("PV_session_2026-11-06.pdf");
      expect(noms.some((n) => /emargement/i.test(n || ""))).toBe(false);
      expect(f.filter((x) => x.apprenantIdx === 0)).toHaveLength(4);
      const texte = new TextDecoder("latin1").decode(f.find((x) => x.chemin.includes("PV_session"))!.donnees);
      expect(texte.length).toBeGreaterThan(1000);
      if (process.env.EXAMEN_OUT) {
        const { mkdirSync, writeFileSync } = await import("fs");
        const { dirname } = await import("path");
        for (const x of f) { const p = join(process.env.EXAMEN_OUT, x.chemin); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, x.donnees); }
      }
    }, 60000);
  }
});

describe("Jury mémorisé par certification", () => {
  const store = new Map<string, string>();
  beforeAll(() => vi.stubGlobal("localStorage", { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) }));

  it("propose le dernier jury saisi et reprend la signature de chaque juré par son nom", async () => {
    const { enregistrerReglages, chargerReglages, avecSignaturesMemorisees } = await import("@/lib/izilearn/examenCertificateur");
    const cx = cxDe("RS7121", "Barbe");
    const r = reglagesParDefaut("RS7121", cx);
    r.jury = r.jury.map((j, k) => ({ ...j, nom: k < 3 ? `Juré ${k + 1}` : "" }));
    r.signaturesJury = ["data:image/png;base64,AAA", "data:image/png;base64,BBB"];
    enregistrerReglages(cx, "RS7121", r);

    // Autre organisme : même jury et mêmes signatures, remplis automatiquement.
    const autre = { ...cx, p: { ...cx.p, source: { ...cx.p.source, orgId: "autre" } } } as Contexte;
    const repris = chargerReglages(autre, "RS7121");
    expect(repris.jury.map((j) => j.nom)).toEqual(["Juré 1", "Juré 2", "Juré 3", ""]);
    expect(repris.signaturesJury.slice(0, 2)).toEqual(["data:image/png;base64,AAA", "data:image/png;base64,BBB"]);

    // Juré déplacé : sa signature le suit ; signature retirée à la main : elle ne revient pas.
    const inverse = { ...repris, jury: [repris.jury[1], repris.jury[0], ...repris.jury.slice(2)], signaturesJury: [] };
    expect(avecSignaturesMemorisees("RS7121", inverse, repris).signaturesJury.slice(0, 2)).toEqual(["data:image/png;base64,BBB", "data:image/png;base64,AAA"]);
    const retiree = { ...repris, signaturesJury: [undefined, repris.signaturesJury[1]] };
    expect(avecSignaturesMemorisees("RS7121", retiree, repris).signaturesJury[0]).toBeUndefined();
  });
});

describe("Jury gardé par IZILearn", () => {
  it("reprend le jury et les signatures envoyés par la plateforme, et les renvoie rangés par nom", async () => {
    const { chargerReglages, versJuryPlateforme } = await import("@/lib/izilearn/examenCertificateur");
    const cx = cxDe("RS7650", "Cils");
    cx.p.jurysExamen = [{
      code: "RS7650",
      jury: [
        { civilite: "Mme", nom: "Juré Alpha", statut: "Jury", qualite: "Co-gérante" },
        { civilite: "Mme", nom: "Juré Beta", statut: "Jury", qualite: "Membre externe" },
        { civilite: "Mme", nom: "Juré Gamma", statut: "Jury", qualite: "Membre externe" },
      ],
      signatures: { "alpha jure": "data:image/png;base64,AAA", "beta jure": "data:image/png;base64,BBB" },
      ville: "Saint-Denis",
    }];
    const r = chargerReglages(cx, "RS7650");
    expect(r.jury.map((j) => j.nom)).toEqual(["Juré Alpha", "Juré Beta", "Juré Gamma"]);
    expect(r.signaturesJury).toEqual(["data:image/png;base64,AAA", "data:image/png;base64,BBB", undefined]);
    expect(r.ville).toBe("Saint-Denis");
    const retour = versJuryPlateforme("RS7650", r);
    expect(retour.code).toBe("RS7650");
    expect(retour.signatures).toEqual({ "alpha jure": "data:image/png;base64,AAA", "beta jure": "data:image/png;base64,BBB" });
  });
});
