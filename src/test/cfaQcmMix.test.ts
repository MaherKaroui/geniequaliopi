import { describe, it, expect } from "vitest";
import { buildFullCatalog } from "@/lib/docCatalog";
import { generateDocumentById } from "@/lib/documentGenerator";
import { CAPDEM37895_QCM_MATIERES, MDL40687_QCM_MATIERES, getCFAQcmMixExercice } from "@/lib/cfaQcm/cfaQcmMix";
import { cfaMixTypeExercice, isCFAQcmMixFormation } from "@/lib/cfaQcm/cfaQcmMixType";
import { FORMATION_MDL40687 } from "@/lib/mdl40687Preset";
import { FORMATION_CAPDEM37895 } from "@/lib/capDem37895Preset";
import { RNCP_FICHES } from "@/lib/rncpData";
import { SAMPLE_ORGANISME } from "@/lib/sampleData";
import type { FormationInfo, StagiaireInfo } from "@/types/qualiopi";

// Parcours terminé : toutes les copies sont remplies.
const passe = (f: FormationInfo) => ({ ...f, dateDebut: "2024-09-02", dateFin: "2026-06-30" }) as FormationInfo;
const apprenti = (prenom: string, nom: string, civilite: "M." | "Mme", entreprise: string) =>
  ({ prenom, nom, civilite, entreprise, email: "", telephone: "", poste: "", dateDebutFormation: "2024-09-02", dateFinFormation: "2026-06-30" }) as StagiaireInfo;
const apprentis = [apprenti("Hugo", "GIRARD", "M.", "ALPHA SERVICES"), apprenti("Nadia", "BENALI", "Mme", "BETA TRANSPORTS")];
const sansNom = (h: string) => h.replace(/Hugo|GIRARD|Nadia|BENALI|ALPHA SERVICES|BETA TRANSPORTS/g, "");

const cas = [
  { nom: "BAC PRO Métiers de la logistique", code: "RNCP40687", formation: passe(FORMATION_MDL40687), banque: MDL40687_QCM_MATIERES },
  { nom: "CAP Déménageur sur VUL", code: "RNCP37895", formation: passe(FORMATION_CAPDEM37895), banque: CAPDEM37895_QCM_MATIERES },
];

describe.each(cas)("Exercices CFA $nom : mises en situation et QCM alternés (IND 11)", ({ code, formation, banque }) => {
  const fiche = RNCP_FICHES.find((r) => r.code === code)!;
  const matieres = fiche.blocsCompetences.flatMap((b) => b.matieres.map((m) => m.competence));
  const docs = buildFullCatalog([formation], apprentis, [], ["apprentissage"] as never).filter((d) => d.template === "exercices_cfa_stagiaire");
  const gen = (d: (typeof docs)[number]) => generateDocumentById(d.id, d.template, d.params, SAMPLE_ORGANISME, formation, apprentis);

  it("a 2 QCM de 10 questions par matière du référentiel, une seule bonne réponse et une explication", () => {
    expect(banque.map((m) => m.matiere).sort()).toEqual([...matieres].sort());
    for (const m of banque) {
      expect(m.qcm).toHaveLength(2);
      const enonces = m.qcm.flat().map((q) => q.q);
      expect(new Set(enonces).size, m.matiere).toBe(20);
      m.qcm.flat().forEach((q) => {
        expect(q.o).toHaveLength(4);
        expect(new Set(q.o).size, q.q).toBe(4);
        expect([0, 1, 2, 3]).toContain(q.r);
        expect(q.e.length).toBeGreaterThan(10);
        expect(q.o.join(" ")).not.toMatch(/toutes les r[ée]ponses|aucune des r[ée]ponses/i);
      });
      m.qcm.forEach((serie) => expect(serie).toHaveLength(10));
    }
  });

  it("alterne mise en situation (exercices 1, 3, 5) et QCM (exercices 2 et 4) dans chaque matière", () => {
    expect(isCFAQcmMixFormation(formation.intitule, formation.codeRNCP)).toBe(true);
    const duPremier = docs.filter((d) => d.params?.stagiaireIdx === 0);
    expect(duPremier).toHaveLength(matieres.length * 5);
    for (const d of duPremier) {
      const qcm = cfaMixTypeExercice(d.params!.exInMatiere) === "qcm";
      expect(d.nom).toContain(qcm ? "IND 11 QCM" : "IND 11 EXERCICE PRATIQUE");
      const html = gen(d);
      if (qcm) {
        expect(html).toContain("QCM de 10 questions");
        expect(html).toMatch(/Score :<\/strong> \d+ \/ 10/);
        expect((html.match(/&#9745;/g) || []).length).toBe(10);
        expect(html).toContain("Corrigé (réservé au formateur)");
      } else {
        expect(html).toMatch(/Réponse de l.apprenti/);
        expect(html).toContain("Corrigé type et barème (réservé au formateur)");
        expect(html).not.toContain("QCM de 10 questions");
      }
    }
  });

  it("les trois mises en situation d'une matière professionnelle ne répètent pas la même situation quand il y en a plusieurs", () => {
    const pratiques = (mi: number, bi: number) =>
      docs.filter((d) => d.params?.stagiaireIdx === 0 && d.params?.blocIdx === bi && d.params?.matiereIdx === mi && d.params?.exInMatiere % 2 === 0).map(gen);
    const bc01 = fiche.blocsCompetences.findIndex((b) => b.matieres.some((m) => /^BC01/.test(m.competence)));
    const mi = fiche.blocsCompetences[bc01].matieres.findIndex((m) => /^BC01/.test(m.competence));
    const titres = pratiques(mi, bc01).map((h) => (h.match(/Séance \d\/5 — [^<]*?\. ([^<]{0,60})/) || [])[1]);
    expect(new Set(titres).size).toBeGreaterThan(1);
  });

  it("donne à chaque apprenti sa propre copie, stable d'une génération à l'autre", () => {
    const de = (si: number) => docs.filter((d) => d.params?.stagiaireIdx === si);
    const [a, b] = [de(0).map((d) => sansNom(gen(d))), de(1).map((d) => sansNom(gen(d)))];
    const identiques = a.filter((h, i) => h === b[i]).length;
    expect(identiques).toBe(0);
    // Déterministe : même apprenti, même copie.
    expect(gen(de(0)[1])).toBe(gen(de(0)[1]));
    // 0 à 2 erreurs par QCM.
    for (const d of de(0).filter((x) => x.params!.exInMatiere % 2 === 1)) {
      const score = Number(gen(d).match(/Score :<\/strong> (\d+) \/ 10/)![1]);
      expect(score).toBeGreaterThanOrEqual(8);
    }
  });

  it("laisse le QCM vierge tant que l'exercice n'est pas réalisé", () => {
    const ex = getCFAQcmMixExercice(formation.intitule, formation.codeRNCP, matieres[1], 1, apprentis[0], false)!;
    expect(ex.type).toBe("qcm");
    expect(ex.note).toBeNull();
    expect(ex.html).not.toContain("&#9745;");
    expect(getCFAQcmMixExercice(formation.intitule, formation.codeRNCP, matieres[1], 0, apprentis[0], true)).toBeNull();
  });
});

describe("Autres formations CFA inchangées", () => {
  it("le TP ECSR garde son propre moteur et les autres CFA n'ont pas de QCM alternés", () => {
    expect(isCFAQcmMixFormation("Enseignant de la conduite et de la sécurité routière (ECSR)", "RNCP35329")).toBe(false);
    expect(isCFAQcmMixFormation("Assistant ressources humaines", "RNCP41366")).toBe(false);
    expect(getCFAQcmMixExercice("Assistant ressources humaines", "RNCP41366", "Bloc", 1, apprentis[0], true)).toBeNull();
    const arh = { ...passe(FORMATION_MDL40687), intitule: "Titre professionnel Assistant ressources humaines", codeRNCP: "RNCP41366" } as FormationInfo;
    const docs = buildFullCatalog([arh], apprentis, [], ["apprentissage"] as never).filter((d) => d.template === "exercices_cfa_stagiaire");
    expect(docs.length).toBeGreaterThan(0);
    expect(docs.some((d) => d.nom.includes("IND 11 QCM"))).toBe(false);
  });
});
