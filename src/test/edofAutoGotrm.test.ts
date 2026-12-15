import { describe, expect, it } from "vitest";
import { readFileSync, mkdirSync, writeFileSync } from "fs";
import { join } from "path";
import { PDFDocument } from "pdf-lib";
import { grouperSessions, type EdofCandidat } from "@/lib/edofAuto/candidats";
import { vi } from "vitest";
// les grilles retracent chaque lettre au stylo : génération plus longue que le délai par défaut
vi.setConfig({ testTimeout: 30000 });
import type { ContexteRS7650 } from "@/lib/edofAuto/rs7650Pdf";
import { definirChargeurPolices } from "@/lib/edofAuto/manuscrit";
import { estGotrm, genererSessionGotrm, planGotrm, valeursConvocationCandidat } from "@/lib/edofAuto/gotrm";

definirChargeurPolices(async (f) => new Uint8Array(readFileSync(join(__dirname, "../../public/edof-auto/polices", f))));
const cand = (nom: string, i: number): EdofCandidat => ({
  numeroDossier: "D" + i, civilite: "M.", nom, prenom: "Test", dateNaissance: "1990-01-01", adresse: "1 rue de l'Essai",
  codePostal: "69003", ville: "Lyon", email: `t${i}@exemple.fr`, telephone: "", codeCertif: "RNCP40990",
  intitule: "Gestionnaire des opérations de transport routier de marchandises", numeroSession: "",
  dateDebut: "2026-09-01", dateFin: "2026-12-16", lieuVille: "Lyon", statut: "Terminé", dateInscription: "",
});
const ctx: ContexteRS7650 = {
  centre: { nom: "SPACE CONSEILS", adresse: "12 rue de Lyon 69003 Lyon", ville: "Lyon" }, siret: "12345678900011", gotrm: { responsable: "M. Karim Durand", telephone: "0472000000", email: "contact@space.fr", nda: "84691234569", habilitation: "H-2026-118", dateHabilitation: "2026-03-02" },
  jury: [{ civilite: "M.", nom: "Paul Essai", statut: "Jury", qualite: "Président du jury" }, { civilite: "Mme", nom: "Lina Fictive", statut: "Jury", qualite: "Membre du jury" }, { civilite: "Mme", nom: "Sarah Exemple", statut: "Surveillant", qualite: "Surveillante" }],
};
const charger = async (f: string) => new Uint8Array(readFileSync(join(__dirname, "../../public/edof-auto/gotrm", f)));

describe("GOTRM modèles SPACE CONSEILS", () => {
  it("reconnaît le titre par code ou intitulé", () => {
    expect(estGotrm("RNCP40990")).toBe(true);
    expect(estGotrm("CPF200", "TP Gestionnaire des opérations de transport routier de marchandises")).toBe(true);
    expect(estGotrm("RS7121", "Barbe")).toBe(false);
  });
  it("planning corrigé : écrits J1/J2, corrections J2 et J2+1, oraux ensuite, dernier jour = fin de formation", () => {
    const p = planGotrm(grouperSessions([cand("A", 1)])[0], ctx);
    expect([p.j1, p.j2, p.j3, p.jFin]).toEqual(["2026-12-11", "2026-12-14", "2026-12-16", "2026-12-16"]);
  });
  it("4 candidats par jour d'oraux à 8h, 10h, 13h et 15h, délibération juste après le dernier passage", () => {
    const p = planGotrm(grouperSessions(["A", "B", "C", "D", "E"].map(cand))[0], ctx);
    expect(p.passages.map((x) => x.date)).toEqual(["2026-12-15", "2026-12-15", "2026-12-15", "2026-12-15", "2026-12-16"]);
    expect(p.passages.map((x) => x.debut)).toEqual([480, 600, 780, 900, 480]);
    expect([p.j1, p.j2]).toEqual(["2026-12-10", "2026-12-11"]);
    expect([p.deliberation.debut, p.deliberation.fin]).toEqual([600, 660]); // juste après le dernier passage (8h–10h)
  });
  it("1er jour des oraux saisi : la fenêtre 1er jour → dernier jour est gardée, les candidats se répartissent dessus", () => {
    const s = grouperSessions(["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M"].map(cand))[0];
    const p = planGotrm(s, { ...ctx, gotrm: { ...ctx.gotrm!, dateOraux: "2026-12-14" } });
    expect([...new Set(p.passages.map((x) => x.date))]).toEqual(["2026-12-14", "2026-12-15", "2026-12-16"]);
    expect(["2026-12-14", "2026-12-15", "2026-12-16"].map((d) => p.passages.filter((x) => x.date === d).length)).toEqual([5, 4, 4]);
    expect(p.passages.map((x) => x.debut).slice(0, 5)).toEqual([480, 600, 780, 900, 1020]);
    expect(p.jFin).toBe("2026-12-16");
  });
  it("écrits 28–29/10 et oraux du 02/11 au 04/11 saisis : chaque jour de la fenêtre reçoit des candidats", () => {
    const s = grouperSessions(["A", "B", "C", "D", "E", "F", "G"].map((x, i) => ({ ...cand(x, i), dateFin: "2026-11-04" })))[0];
    const p = planGotrm(s, { ...ctx, gotrm: { ...ctx.gotrm!, dateEcrits: "2026-10-28", dateOraux: "2026-11-02" } });
    expect([p.j1, p.j2, p.j3, p.jFin]).toEqual(["2026-10-28", "2026-10-29", "2026-11-02", "2026-11-04"]);
    expect(["2026-11-02", "2026-11-03", "2026-11-04"].map((d) => p.passages.filter((x) => x.date === d).length)).toEqual([3, 2, 2]);
  });
  it("sans 1er jour des oraux saisi, la fenêtre se calcule à 4 candidats par jour", () => {
    const p = planGotrm(grouperSessions(["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M"].map(cand))[0], ctx);
    expect([...new Set(p.passages.map((x) => x.date))]).toEqual(["2026-12-11", "2026-12-14", "2026-12-15", "2026-12-16"]);
  });
  it("planning joint : 12 candidats sur 2–4 novembre, chacun 20 minutes avant, clôture 17h–18h", () => {
    const s = grouperSessions(Array.from({ length: 12 }, (_, i) => ({ ...cand(`Personne ${i}`, i), dateFin: "2026-11-04" })))[0];
    const contexte = { ...ctx, gotrm: { ...ctx.gotrm!, dateEcrits: "2026-10-28", dateOraux: "2026-11-02" } };
    const p = planGotrm(s, contexte);
    for (const date of ["2026-11-02", "2026-11-03", "2026-11-04"]) {
      expect(p.passages.filter((x) => x.date === date).map((x) => [x.debut - 20, x.debut, x.fin])).toEqual([
        [460, 480, 600], [580, 600, 720], [760, 780, 900], [880, 900, 1020],
      ]);
    }
    for (const c of s.candidats) {
      const passage = p.passages.find((x) => x.candidat.nom === c.nom)!;
      const minutes = passage.debut - 20;
      expect(valeursConvocationCandidat(p, contexte, c)[0][11]).toBe(`${Math.floor(minutes / 60)}h${String(minutes % 60).padStart(2, "0")}`);
    }
    expect([p.deliberation.debut, p.deliberation.fin]).toEqual([1020, 1080]);
  });
  it("exemple 3 candidats : reprises 7h40/9h40/12h40, jury 8h–10h/10h–12h/13h–15h, délibération 15h–16h", () => {
    const p = planGotrm(grouperSessions(["A", "B", "C"].map(cand))[0], ctx);
    expect(p.passages.map((x) => [x.debut - 20, x.debut, x.fin])).toEqual([[460, 480, 600], [580, 600, 720], [760, 780, 900]]);
    expect([p.deliberation.debut, p.deliberation.fin]).toEqual([900, 960]);
  });
  it("surveillant : accueil des oraux à 7h40, écrits à 8h00", () => {
    const p = planGotrm(grouperSessions(["A", "B", "C"].map(cand))[0], ctx);
    expect([p.accueilJ3.debut, p.accueilJ3.fin]).toEqual([460, 480]);
    expect(p.msp.debut).toBe(480);
  });
  it("convocation candidat : écrits à 8h00 et reprise 20 minutes avant son oral", () => {
    const s = grouperSessions(["A", "B", "C", "D"].map(cand))[0];
    const p = planGotrm(s, ctx);
    expect(p.accueil).toBe(7 * 60 + 30);
    const v = valeursConvocationCandidat(p, ctx, s.candidats[0])[0];
    expect([v[7], v[9], v[11]]).toEqual(["7h30", "7h30", "7h40"]);
  });
  it("convocations toujours plus d'un mois avant le 1er jour : écrits 28/10 → convocation 21/09", () => {
    const s = grouperSessions(["A", "B", "C", "D", "E", "F", "G"].map((x, i) => ({ ...cand(x, i), dateFin: "2026-11-04" })))[0];
    const p = planGotrm(s, { ...ctx, gotrm: { ...ctx.gotrm!, dateEcrits: "2026-10-28", dateOraux: "2026-11-02" } });
    expect([p.convocCandidats, p.convocJury, p.convocSurveillant]).toEqual(["2026-09-21", "2026-09-21", "2026-09-21"]);
    const jours = (new Date(`${p.j1}T12:00:00`).getTime() - new Date(`${p.convocCandidats}T12:00:00`).getTime()) / 86400000;
    expect(jours).toBeGreaterThan(30);
  });
  it("remplit les modèles en gardant leurs pages, une convocation par candidat", async () => {
    const s = grouperSessions(["A", "B", "C", "D"].map(cand))[0];
    const f = await genererSessionGotrm("X", s, ctx, charger);
    expect(f.filter((x) => x.chemin.endsWith("01_Convocation_candidat.pdf"))).toHaveLength(4);
    const pages = async (n: string) => (await PDFDocument.load(f.find((x) => x.chemin.endsWith(n))!.donnees)).getPageCount();
    expect(await pages("02_Convocation_jury.pdf")).toBe(4); // 2 jurés × 2 pages
    expect(await pages("03_Planning_session.pdf")).toBe(2); // 4 candidats → 2 pages
    expect(await pages("07_Rapport_circonstancie.pdf")).toBe(2);
    if (process.env.GOTRM_OUT) { mkdirSync(process.env.GOTRM_OUT, { recursive: true }); for (const x of f) writeFileSync(join(process.env.GOTRM_OUT, x.chemin.replace(/\//g, "_")), x.donnees); }
  });
});

describe("GOTRM modèles Word", () => {
  it("remplit les .docx : une valeur par pointillé, texte simple", async () => {
    const JSZip = (await import("jszip")).default;
    const s = grouperSessions(["A", "B", "C", "D"].map(cand))[0];
    const sig = process.env.GOTRM_SIG ? new Uint8Array(readFileSync(process.env.GOTRM_SIG)) : new Uint8Array();
    const ctxS = process.env.GOTRM_SIG ? { ...ctx, signatures: { signatureCentre: sig, tamponCentre: sig, jurys: [sig, sig, sig], candidats: Object.fromEntries(s.candidats.map((c) => [c.numeroDossier, sig])) } } : ctx;
    const f = await genererSessionGotrm("X", s, ctxS, charger, undefined, "docx"); if (process.env.GOTRM_W) { mkdirSync("/tmp/go", { recursive: true }); for (const x of f) writeFileSync(join("/tmp/go", x.chemin.replace(/\//g, "_")), x.donnees); }
    if (process.env.GOTRM_SIG) { const g = await genererSessionGotrm("X", s, ctxS, charger); mkdirSync("/tmp/gw", { recursive: true }); for (const x of g) writeFileSync(join("/tmp/gw", "P_" + x.chemin.replace(/\//g, "_")), x.donnees); }
    expect(f.every((x) => x.chemin.endsWith(".docx") || /(05_Grille_1_jury|08_Grille_entretien_final)\.pdf$/.test(x.chemin))).toBe(true);
    expect(f.filter((x) => x.chemin.includes("02_Convocation_jury"))).toHaveLength(2);
    const emargements = f.filter((x) => x.chemin.includes("04_Surveillants_emargement"));
    expect(emargements.map((x) => x.chemin.split("/").pop())).toEqual(["04_Surveillants_emargement.docx"]);
    const emargXml = await (await JSZip.loadAsync(emargements[0].donnees)).file("word/document.xml")!.async("string");
    const emargTexte = emargXml.replace(/<[^>]+>/g, "");
    expect(emargTexte.match(/FEUILLE D'ÉMARGEMENT - ENTRETIENS DU/g)).toHaveLength(2);
    for (const c of s.candidats) expect(emargTexte).toContain(`${c.prenom} ${c.nom}`);
    expect(emargTexte).toContain("7h40");
    const { mailsConvocationsGotrm } = await import("@/lib/edofAuto/gotrmMails");
    const mailSurveillant = mailsConvocationsGotrm(planGotrm(s, ctx), ctx, s.candidats).find((x) => x.mail.key === "gotrm_surveillant")!;
    expect(mailSurveillant.mail.messages[0].body).toContain("avec une arrivée à 7h40");
    expect(mailSurveillant.mail.messages[0].body).toContain("avec une arrivée à 7h30");
    const txt = async (n: string) => (await (await JSZip.loadAsync(f.find((x) => x.chemin.includes(n))!.donnees)).file("word/document.xml")!.async("string")).replace(/<[^>]+>/g, "");
    const c = await txt("01_Convocation_candidat");
    expect(c).toContain("Test A");
    expect(c).toContain("7h30");
    // SIRET / NDA dans le vrai pied de page Word, plus dans le corps
    const z = await JSZip.loadAsync(f.find((x) => x.chemin.includes("01_Convocation_candidat"))!.donnees);
    const pied = (await z.file("word/footer1.xml")!.async("string")).replace(/<[^>]+>/g, "");
    expect(pied).toContain("84691234569");
    expect(c).not.toContain("84691234569");
    expect((await z.file("word/header1.xml")!.async("string")).replace(/<[^>]+>/g, "")).toContain("contact@space.fr");
    if (process.env.GOTRM_OUT) { mkdirSync(process.env.GOTRM_OUT, { recursive: true }); for (const x of f) writeFileSync(join(process.env.GOTRM_OUT, x.chemin.replace(/\//g, "_")), x.donnees); }
  });
});

describe("GOTRM grille d'entretien final manuscrite", async () => {
  const { contenuGrille } = await import("@/lib/edofAuto/gotrmGrille");
  it("réponses saisies prioritaires, une seule faute dans le texte automatique", () => {
    const g = contenuGrille("k1", { criteres: [true, false], observations: ["Très bien"] });
    expect(g.criteres.slice(0, 3)).toEqual([true, false, true]);
    expect(g.obs[0]).toBe("Très bien");
    expect(g.faute).not.toBe(0);
  });
  it("une grille PDF par candidat", async () => {
    const s = grouperSessions(["A", "B"].map(cand))[0];
    const f = await genererSessionGotrm("X", s, ctx, charger, undefined, "docx");
    expect(f.filter((x) => x.chemin.endsWith("08_Grille_entretien_final.pdf"))).toHaveLength(2);
  });
});

it("GOTRM grille : observations rédigées différentes pour chaque candidat", async () => {
  const { contenuGrille } = await import("@/lib/edofAuto/gotrmGrille");
  const vues = new Set<string>();
  for (let rang = 0; rang < 12; rang++) vues.add(contenuGrille(`c${rang}`, {}, rang).obs.join("|"));
  expect(vues.size).toBe(12);
  for (let i = 0; i < 10; i++) {
    const parCritere = new Set(Array.from({ length: 12 }, (_, rang) => contenuGrille("x", {}, rang).obs[i].replace(/[^a-z]/gi, "")));
    expect(parCritere.size).toBeGreaterThan(6);
  }
});

it("GOTRM grille 1 jury : manuscrite, différente par candidat, une seule faute", async () => {
  const { contenuGrille1, remplirGrille1Gotrm, FICHIER_GRILLE1_GOTRM } = await import("@/lib/edofAuto/gotrmGrille1");
  const a = contenuGrille1("a", 0), b = contenuGrille1("b", 1);
  for (let i = 0; i < 10; i++) expect(a.dossiers[i].obs).not.toBe(b.dossiers[i].obs);
  const pdf = await remplirGrille1Gotrm(await charger(FICHIER_GRILLE1_GOTRM), { nom: "Vernier", prenom: "Charlotte", cle: "a", rang: 0, identifiant: "2402223" });
  expect((await PDFDocument.load(pdf)).getPageCount()).toBe(16);
  if (process.env.GOTRM_GJ1) writeFileSync("/tmp/gj1_out.pdf", pdf);
});

it("GOTRM : au plus 2 erreurs pour 3 candidats, à des endroits différents", async () => {
  const { contenuGrille, erreurCandidat } = await import("@/lib/edofAuto/gotrmGrille");
  for (let groupe = 0; groupe < 4; groupe++) {
    const rangs = [0, 1, 2].map((k) => groupe * 3 + k);
    const n = rangs.filter((r) => contenuGrille(`c${r}`, {}, r).faute >= 0 || erreurCandidat(r).rature).length;
    expect(n).toBeLessThanOrEqual(2);
  }
  expect(contenuGrille("a", {}, 0).faute).not.toBe(contenuGrille("b", {}, 3).faute);
});
