import { describe, expect, it } from "vitest";
import { genBesoinsKassiopee, objectifsProposesKassiopee, parcoursKassiopee, questionsFicheKassiopee } from "@/lib/kassiopeeBesoins";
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
    expect(genBesoinsKassiopee(o, f, s, 0)).toContain("Objectifs proposés.");
  });
  it("ne déduit pas les expériences, le handicap ni une validation de prérequis", () => {
    const html = genBesoinsKassiopee(o, f, { ...s, rqth: "", diplome: "", financeur: "" }, 0)!;
    expect(bloc(html, "Votre dernier diplôme")).not.toContain("☒");
    expect(bloc(html, "Votre situation actuelle")).not.toContain("☒");
    expect(bloc(html, "Êtes-vous en situation de handicap")).not.toContain("☒");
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
    expect(html).not.toContain("Objectifs proposés.");
  });
  it("coche le niveau A2 déclaré pour chaque stagiaire FLE sans remplir la durée de résidence", () => {
    const fle = { ...f, codeRNCP: "RS6674" };
    for (let rang = 0; rang < 3; rang++) {
      for (const template of ["trame_eval_besoins_stagiaire", "trame_eval_besoins_combine"]) {
        const html = generateDocumentById("test", template, { stagiaireIdx: rang }, o, fle, [s, s, s]);
        const niveau = bloc(html, "Votre niveau de français estimé");
        expect(niveau).toContain("☒ A2");
        expect(niveau).not.toContain("☒ A1");
        expect(bloc(html, "Depuis combien de temps vivez-vous en France")).not.toContain("☒");
      }
    }
  });
  it("conserve une réponse individuelle de niveau de français plutôt que le niveau A2 déclaré", () => {
    const html = genBesoinsKassiopee(o, { ...f, codeRNCP: "RS6674" }, s, 0, [
      { question: "5. Votre niveau de français estimé (le test de positionnement le confirmera)", reponse: "B1" },
    ])!;
    const niveau = bloc(html, "Votre niveau de français estimé");
    expect(niveau).toContain("☒ B1");
    expect(niveau).not.toContain("☒ A2");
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
  it("reprend le métier et la durée en France de la fiche, sans rien cocher si la fiche est vide", () => {
    const fle = { ...f, intitule: "Communiquer en français", codeRNCP: "RS6674" };
    const html = genBesoinsKassiopee(o, fle, { ...s, poste: "Garde d'enfants", dureeEnFrance: "3 à 5 ans" }, 0)!;
    expect(html).toContain("☒ Garde d'enfants");
    expect(html).toContain("☒ 3 à 5 ans");
    const autre = genBesoinsKassiopee(o, fle, { ...s, poste: "Aide-soignante" }, 0)!;
    expect(bloc(autre, "Votre métier actuel ou visé")).toContain("☒ Autre");
    expect(autre).toContain("Aide-soignante");
    const vide = genBesoinsKassiopee(o, fle, { ...s, poste: "" }, 0)!;
    expect(bloc(vide, "Votre métier actuel ou visé")).not.toContain("☒");
    expect(bloc(vide, "Depuis combien de temps")).not.toContain("☒");
  });
  it("coche les disponibilités de la session en semaine et l'équipement vérifié à distance, pas les réponses personnelles", () => {
    const html = genBesoinsKassiopee(o, { ...f, modalites: "distanciel" }, { ...s, diplome: "" }, 0)!;
    expect(html).toContain("☒ En journée en semaine");
    expect(html).toContain("☒ Ordinateur");
    expect(html).toContain("☒ Connexion Internet stable");
    expect(bloc(html, "Votre aisance avec les outils")).not.toContain("☒");
    expect(bloc(html, "Votre niveau en marketing digital")).not.toContain("☒");
    const weekend = genBesoinsKassiopee(o, f, { ...s, dateDebutFormation: "2026-10-10", dateFinFormation: "2026-10-11" }, 0)!;
    expect(weekend).not.toContain("☒ En journée en semaine");
  });
  it("reprend les cases cochées dans la fiche et les objectifs proposés enregistrés, sans rien cocher d'autre", () => {
    const q = questionsFicheKassiopee(o, f);
    const situation = q.find(x => x.titre === "Votre situation actuelle")!;
    expect(situation.multi).toBe(false);
    expect(q.some(x => /objectifs/i.test(x.titre))).toBe(false);
    const html = genBesoinsKassiopee(o, f, { ...s, besoinsReponses: { [situation.cle]: ["Demandeur(se) d'emploi"] }, objectifsProposes: ["Mesurer mes résultats (KPI)"] }, 0)!;
    expect(bloc(html, "Votre situation actuelle")).toContain("☒ Demandeur(se) d'emploi");
    expect(bloc(html, "Votre situation actuelle")).toContain("☐ Salarié(e)");
    expect(bloc(html, "Vos objectifs prioritaires")).toContain("☒ Mesurer mes résultats (KPI)");
    expect(bloc(html, "Vos objectifs prioritaires")).toContain("☐ Construire mon image de marque");
    expect(bloc(html, "Vos objectifs prioritaires")).toContain("Objectifs proposés.");
    expect(bloc(genBesoinsKassiopee(o, f, s, 0)!, "Votre niveau en marketing digital")).not.toContain("☒");
  });
  it("FLE : le métier actuel ou visé se coche dans la fiche du stagiaire", () => {
    const fle = { ...f, intitule: "Communiquer en français dans les secteurs du social et du médico-social (niveau B1)", codeRNCP: "RS6674" };
    const metier = questionsFicheKassiopee(o, fle).find(x => x.titre === "Votre métier actuel ou visé")!;
    expect(metier.multi).toBe(false);
    const html = genBesoinsKassiopee(o, fle, { ...s, poste: "", besoinsReponses: { [metier.cle]: ["Auxiliaire / assistant(e) de vie"] } }, 0)!;
    expect(bloc(html, "Votre métier actuel ou visé")).toContain("☒ Auxiliaire / assistant(e) de vie");
    expect(bloc(html, "Votre métier actuel ou visé")).not.toContain("☒ Autre");
  });
  it("RS6702 et le Bloc 2 NTC ont leur évaluation des besoins à cocher", () => {
    const rs6702 = { ...f, codeRNCP: "RS6702" };
    expect(parcoursKassiopee(o, rs6702)).toBe("marketing");
    const html6702 = genBesoinsKassiopee(o, rs6702, s, 0)!;
    expect(html6702).toContain("Préparer la certification RS6702");
    expect(html6702).not.toContain("RS7692");
    const bloc2 = { ...f, intitule: "KASSIOPEE FORMATION – Négocier une solution technique et commerciale et consolider l'expérience client – Bloc 2 du TP Négociateur technico-commercial (RNCP39063)", codeRNCP: "RNCP39063" };
    expect(parcoursKassiopee(o, bloc2)).toBe("ntc2");
    for (const template of ["trame_eval_besoins_stagiaire", "trame_eval_besoins_combine"]) {
      const html = generateDocumentById("test", template, { stagiaireIdx: 0 }, o, bloc2, [s]);
      expect(html).toContain("Avez-vous déjà mené une négociation commerciale");
      expect(html).toContain("☒ CPF (Mon Compte Formation)");
    }
  });
  it("analyse de la référente : deux cases cochées, cachet, sans signature du stagiaire", () => {
    const html = genBesoinsKassiopee({ ...o, tamponUrl: "https://x/tampon.png" }, f, s, 0, [{ question: "Analyse de la référente pédagogique", reponse: "Réorientation proposée vers" }])!;
    expect(html).toContain("☒ Prérequis vérifiés, entrée en formation validée");
    expect(html).toContain("☒ Entrée validée avec adaptations");
    expect(html).toContain("☐ Réorientation proposée vers");
    expect(html).toContain("tampon.png");
    expect(html).not.toContain("Signature du / de la stagiaire");
  });
});
