import { describe, it, expect } from "vitest";
import { buildFullCatalog } from "@/lib/docCatalog";
import { generateDocumentById, heuresEnCFA } from "@/lib/documentGenerator";
import { ECSR_MATIERES } from "@/lib/ecsr/ecsrCfaExercices";
import { ECSR_VISUELS } from "@/lib/ecsr/visuels";
import { RNCP_FICHES } from "@/lib/rncpData";
import { SAMPLE_ORGANISME } from "@/lib/sampleData";
import type { FormationInfo, StagiaireInfo } from "@/types/qualiopi";

const formation = {
  intitule: "Enseignant de la conduite et de la sécurité routière (ECSR)",
  codeRNCP: "RNCP35329",
  duree: "1190 heures (910 h en CFA + 280 h en entreprise), contrat d'apprentissage de 12 mois",
  rythmeAlternance: "910 h en CFA / 280 h en entreprise",
  dateDebut: "2025-11-03",
  dateFin: "2026-11-02",
  modalites: "presentiel",
  formateur: "Edouard MOTA GASPAR",
  typeAction: "apprentissage",
} as FormationInfo;

const apprenti = (prenom: string, nom: string, entreprise: string) =>
  ({ prenom, nom, entreprise, civilite: "M.", email: "", telephone: "", poste: "", dateDebutFormation: "2025-11-03", dateFinFormation: "2026-11-02" }) as StagiaireInfo;
const apprentis = [apprenti("Hugo", "GIRARD", "AUTO-ECOLE PARIS OUEST"), apprenti("Nadia", "BENALI", "AUTO-ECOLE DU CENTRE")];

const exercices = () => buildFullCatalog([formation], apprentis, [], ["apprentissage"] as never).filter((d) => d.template === "exercices_cfa_stagiaire");
const gen = (d: ReturnType<typeof exercices>[number]) => generateDocumentById(d.id, d.template, d.params, SAMPLE_ORGANISME, formation, apprentis);

describe("Exercices CFA du TP ECSR (IND 11)", { timeout: 60000 }, () => {
  it("couvre chaque matière du référentiel avec 3 mises en situation et 2 QCM de 10 questions", () => {
    const fiche = RNCP_FICHES.find((r) => r.code === "RNCP35329")!;
    const matieres = fiche.blocsCompetences.flatMap((b) => b.matieres.map((m) => m.competence));
    expect(ECSR_MATIERES.map((m) => m.matiere).sort()).toEqual([...matieres].sort());
    for (const m of ECSR_MATIERES) {
      expect(m.pratiques).toHaveLength(3);
      m.pratiques.forEach((p) => {
        expect(p.copie).toHaveLength(p.consignes.length);
        if (p.visuel) expect(ECSR_VISUELS[p.visuel]).toBeDefined();
      });
      m.qcm.forEach((q) => {
        expect(q).toHaveLength(10);
        q.forEach((x) => {
          expect(x.bonne).toBeGreaterThanOrEqual(0);
          expect(x.bonne).toBeLessThan(4);
          if (x.visuel) expect(ECSR_VISUELS[x.visuel]).toBeDefined();
        });
      });
    }
  });

  it("répartit les exercices sur les 910 h en CFA et alterne QCM et exercices pratiques", () => {
    expect(heuresEnCFA(formation)).toBe(910);
    const docs = exercices().filter((d) => d.params?.stagiaireIdx === 0);
    expect(docs).toHaveLength(55);
    expect(docs.filter((d) => d.nom.includes("IND 11 QCM"))).toHaveLength(22);
    for (const d of docs) {
      const html = gen(d);
      expect(html).not.toContain("___/___/______");
      expect(html.replace(/data:image\/jpeg;base64,[^"]*/g, "")).not.toMatch(/CRM|négociation commerciale/);
    }
  });

  it("donne des copies et des réponses différentes à chaque apprenti, avec des illustrations", () => {
    const docs = exercices();
    const de = (si: number, ex: number) => docs.find((d) => d.params?.stagiaireIdx === si && d.params?.blocIdx === 0 && d.params?.matiereIdx === 0 && d.params?.exInMatiere === ex)!;
    const qcmHugo = gen(de(0, 1));
    expect(qcmHugo).toContain("&#9745;");
    expect(qcmHugo).toMatch(/Score :<\/strong> \d+ \/ 10/);
    const pratiqueHugo = gen(de(0, 0));
    const pratiqueNadia = gen(de(1, 0));
    expect(pratiqueHugo).toMatch(/Réponse de l.apprenti/);
    expect(pratiqueHugo).not.toBe(pratiqueNadia.replace(/Nadia|BENALI|AUTO-ECOLE DU CENTRE/g, ""));

    const toutes = docs.map(gen).join("");
    expect(toutes).toContain("data:image/jpeg;base64,");

    // Sur l'ensemble des 55 exercices, les deux copies diffèrent une fois les noms retirés.
    const sansNom = (h: string) => h.replace(/Hugo|GIRARD|Nadia|BENALI|AUTO-ECOLE PARIS OUEST|AUTO-ECOLE DU CENTRE/g, "");
    const parApprenti = (si: number) => docs.filter((d) => d.params?.stagiaireIdx === si).map((d) => sansNom(gen(d)));
    const [a, b] = [parApprenti(0), parApprenti(1)];
    const identiques = a.filter((h, i) => h === b[i]).length;
    expect(identiques).toBeLessThan(5);
  });
});

describe("Veilles du TP ECSR (IND 23 à 25)", () => {
  const org = { ...SAMPLE_ORGANISME, dateMaj: "2023-03-10", typesActions: ["apprentissage"], responsablePedagogique: "Paul DIRIGEANT", dirigeant: "Paul DIRIGEANT" } as never;
  const texte = (template: string, params: Record<string, unknown>) =>
    generateDocumentById("v", template, params, org, formation, apprentis).replace(/<[^>]+>/g, " ");

  it("cite les textes de l'enseignement de la conduite et la fiche qui remplace RNCP35329", () => {
    const reg = texte("tableau_veille", { type: "réglementaire" });
    expect(reg).toContain("Arrêté du 9 février 2026 relatif à l'enseignement de la conduite");
    expect(reg).toContain("Décret n° 2023-1214");
    expect(texte("tableau_veille", { type: "métier" })).toContain("Enregistrement échu le 28/04/2026 ; fiche remplacée par RNCP41862");
    expect(texte("tableau_veille", { type: "technologique" })).toContain("simulateur");
  });

  it("ne date jamais une consultation avant la parution du texte", () => {
    const html = generateDocumentById("v", "veille_sourcee_cfa", {}, org, formation, apprentis);
    const lignes = [...html.matchAll(/<tr>\s*<td[^>]*>(\d{2})\/(\d{2})\/(\d{4})<\/td>[\s\S]*?(\d{2})\/(\d{2})\/(\d{4})<\/td>\s*<\/tr>/g)];
    expect(lignes.length).toBeGreaterThan(5);
    for (const m of lignes) expect(`${m[6]}${m[5]}${m[4]}` >= `${m[3]}${m[2]}${m[1]}`).toBe(true);
  });
});
