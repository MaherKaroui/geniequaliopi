import { it, expect } from "vitest";
import { generateDocumentById } from "@/lib/documentGenerator";
import { stagiairesCPF } from "@/lib/izilearn/pieces";
it("évaluation des besoins IZILearn : question et réponse CPF accordées, même avec une réponse enregistrée différente", () => {
  const o: any = { nom: "OF TEST", typesActions: ["actions-formation"], ville: "Paris", dirigeant: "A B" };
  const f: any = { intitule: "Anglais professionnel", codeRNCP: "RS7314", dateDebut: "2026-10-01", dateFin: "2026-10-20", duree: "20h", modalite: "distanciel" };
  const s: any[] = [{ civilite: "M.", prenom: "Serge", nom: "QUIEZ", email: "s@x.fr", entreprise: "ACME SAS", financeur: "OPCO" }];
  const html = generateDocumentById("b", "trame_eval_besoins_combine", { stagiaireIdx: 0, reponsesApprenant: [{ question: "Quel dispositif de financement est envisagé pour cette formation ?", reponse: "OPCO de mon employeur" }] }, o, f, stagiairesCPF(s, "actions-formation"));
  expect(html).toContain("avec votre Compte Personnel de Formation (CPF)");
  expect(html).toContain("Formation financée par mon Compte Personnel de Formation");
  expect(html).not.toContain("OPCO de mon employeur");
});
