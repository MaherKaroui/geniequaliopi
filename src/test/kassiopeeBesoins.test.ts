import { describe, expect, it } from "vitest";
import { genBesoinsKassiopee, objectifsProposesKassiopee, parcoursKassiopee } from "@/lib/kassiopeeBesoins";
import { generateDocumentById } from "@/lib/documentGenerator";
import { ORG_TEST, FORMATIONS_TEST, STAGIAIRES_TEST } from "./dossierAudit.harness";

const o = { ...ORG_TEST, nom: "KASSIOPEE FORMATION" };
const f = { ...FORMATIONS_TEST["actions-formation"], intitule: "Développer son activité professionnelle grâce au marketing de contenus et aux réseaux sociaux", codeRNCP: "RS7692" };
const s = { ...STAGIAIRES_TEST[0], diplome: "BTS Commerce", rqth: "non" as const, financeur: "CPF", dateDebutFormation: "2026-10-05", dateFinFormation: "2026-10-07" };
const bloc = (html: string, titre: string) => html.slice(html.indexOf(titre), html.indexOf("</div>", html.indexOf(titre)));

describe("Besoins KASSIOPEE — questionnaires réservés à l'organisme", () => {
  it("limite les trois modèles à KASSIOPEE et au parcours concerné", () => {
    expect(parcoursKassiopee(o, f)).toBe("marketing");
    expect(parcoursKassiopee(ORG_TEST, f)).toBeNull();
    expect(parcoursKassiopee({ ...o, nom: "KASSIOPEE FORMATION AUTRE" }, f)).toBeNull();
    expect(parcoursKassiopee(o, { ...f, intitule: "Titre complet NTC", codeRNCP: "RNCP39063" })).toBeNull();
    expect(parcoursKassiopee(o, { ...f, intitule: "NTC – Bloc 1", codeRNCP: "RNCP39063" })).toBe("ntc");
    expect(parcoursKassiopee(o, { ...f, codeRNCP: "RS6674" })).toBe("fle");
  });
  it("remplit les cases avec les données personnelles et les dates individuelles", () => {
    const html = genBesoinsKassiopee(o, f, s, 0)!;
    expect(html).toContain("☒ Bac +2");
    expect(html).toContain("BTS Commerce");
    expect(html).toContain("☒ CPF (Mon Compte Formation)");
    expect(html).toContain("☒ Non");
    expect(html).toContain("5 octobre 2026");
    expect(html).toContain("7 octobre 2026");
  });
  it.each(["marketing", "ntc", "fle"] as const)("varie les objectifs proposés (%s), sans les présenter comme recueillis", p => {
    const variantes = Array.from({ length: p === "fle" ? 15 : 20 }, (_, i) => objectifsProposesKassiopee(p, i).join("|"));
    expect(new Set(variantes).size).toBe(p === "fle" ? 15 : 20);
    expect(objectifsProposesKassiopee(p, 2)).toEqual(objectifsProposesKassiopee(p, 2));
    expect(genBesoinsKassiopee(o, f, s, 0)).toContain("Objectifs proposés — à confirmer");
  });
  it("ne déduit pas les expériences, le handicap ni une validation de prérequis", () => {
    const html = genBesoinsKassiopee(o, f, { ...s, rqth: "", diplome: "", financeur: "" }, 0)!;
    expect(bloc(html, "Votre dernier diplôme")).not.toContain("☒");
    expect(bloc(html, "Votre situation actuelle")).not.toContain("☒");
    expect(bloc(html, "Êtes-vous en situation de handicap")).not.toContain("☒");
    expect(html).not.toContain("☒ Prérequis vérifiés");
    expect(genBesoinsKassiopee(o, f, { ...s, rqth: "oui" }, 0)).not.toContain("☒ Non");
  });
  it("les réponses enregistrées priment sur les objectifs proposés et le diplôme", () => {
    const html = genBesoinsKassiopee(o, f, s, 0, [
      { question: "Vos objectifs prioritaires (plusieurs choix possibles)", reponse: "Mesurer mes résultats (KPI)" },
      { question: "Votre dernier diplôme ou titre obtenu", reponse: "Baccalauréat" },
    ])!;
    expect(html).toContain("☒ Mesurer mes résultats (KPI)");
    expect(html).toContain("☒ Baccalauréat");
    expect(html).not.toContain("☒ Bac +2");
    expect(html).not.toContain("Objectifs proposés — à confirmer");
  });
  it("les deux chemins individuels utilisent le modèle, les autres documents restent inchangés", () => {
    for (const template of ["trame_eval_besoins_stagiaire", "trame_eval_besoins_combine"]) {
      const html = generateDocumentById("test", template, { stagiaireIdx: 0 }, o, f, [s]);
      expect(html).toContain("Votre niveau en marketing digital");
      expect(html).toContain("☒ CPF (Mon Compte Formation)");
      const autre = generateDocumentById("test", template, { stagiaireIdx: 0 }, ORG_TEST, f, [s]);
      expect(autre).not.toContain("Votre niveau en marketing digital");
    }
    const entreprise = generateDocumentById("test", "trame_eval_besoins_entreprise", { stagiaireIdx: 0 }, o, f, [s]);
    expect(entreprise).not.toContain("Votre niveau en marketing digital");
  });
});