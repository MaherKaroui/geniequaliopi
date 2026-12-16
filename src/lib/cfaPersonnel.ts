import type { FormationInfo, OrganismeInfo, PersonnelCFAInfo, StagiaireInfo } from "@/types/qualiopi";

export const STATUTS_CFA = ["Salariés CDI", "Salariés CDD", "Agents titulaires / contractuels", "Dirigeants non salariés", "Indépendants / prestataires", "Autres statuts"];
export const clePersonnelCFA = (nom: string) => nom.trim().replace(/\s+/g, " ").toLocaleLowerCase("fr-FR");

const nombre = (valeur?: string) => {
  if (!valeur?.trim()) return undefined;
  const n = Number(valeur.trim().replace(",", "."));
  return Number.isFinite(n) ? n : undefined;
};

/** Weekly values share a reference period; never infer an FTE from training hours. */
export function calculETPCFA(p: PersonnelCFAInfo) {
  const heures = nombre(p.heuresHebdo), reference = nombre(p.referenceHebdo), part = nombre(p.partCFA);
  const total = heures !== undefined && reference !== undefined && heures >= 0 && reference > 0 && heures <= reference ? heures / reference : undefined;
  const cfa = total !== undefined && part !== undefined && part >= 0 && part <= 100 ? total * part / 100 : undefined;
  return { total, cfa };
}

export const formatETPCFA = (n?: number) => n === undefined ? "" : n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** One declared identity per row, even when the same person holds several roles. */
export function personnelDeclareCFA(o: OrganismeInfo, formations: FormationInfo[] = [], stagiaires: StagiaireInfo[] = []) {
  const personnes = new Map<string, { nom: string; affectations: Set<string>; declaration?: PersonnelCFAInfo }>();
  const ajouter = (nom: string | undefined, affectation: string, declaration?: PersonnelCFAInfo) => {
    const propre = (nom || "").trim().replace(/\s+/g, " ");
    if (!propre) return;
    const cle = clePersonnelCFA(propre);
    const personne = personnes.get(cle) || { nom: propre, affectations: new Set<string>() };
    if (affectation.trim()) personne.affectations.add(affectation.trim());
    // A duplicate declaration never adds another FTE or overwrites the first declaration.
    if (declaration && !personne.declaration) personne.declaration = declaration;
    personnes.set(cle, personne);
  };
  const roles: [string | undefined, string][] = [
    [o.dirigeant, "Direction"], [o.responsablePedagogique, "Responsabilité pédagogique"],
    [o.coordinateurPedagogique, "Coordination pédagogique"], [o.poleAdministratif, "Administration"],
    [o.relationEntreprises, "Relations entreprises"], [o.referentQualite, "Qualité"],
    [o.referentHandicap, "Handicap"], [o.referentMobilite, "Mobilité"],
    [o.referentDecrochage, "Prévention du décrochage"], [o.conseillerFormation, "Conseil formation"],
    [o.referentNumerique, "Accompagnement numérique"],
  ];
  roles.forEach(([nom, role]) => ajouter(nom, role));
  formations.forEach(f => ajouter(f.formateur, `Formation : ${f.intitule}`));
  stagiaires.forEach(s => ajouter(s.formateur, "Formation (intervenant déclaré dans une fiche apprenti)"));
  (o.personnelCFA || []).forEach(p => ajouter(p.nom, p.affectation || "", p));
  return Array.from(personnes.values()).map(p => ({ nom: p.nom, affectations: Array.from(p.affectations), statut: STATUTS_CFA.includes(p.declaration?.statut || "") ? p.declaration!.statut! : "", ...calculETPCFA(p.declaration || { nom: p.nom }) }));
}

export function synthesePersonnelCFA(personnes: ReturnType<typeof personnelDeclareCFA>) {
  return STATUTS_CFA.map(statut => {
    const groupe = personnes.filter(p => p.statut === statut);
    return {
      statut, effectif: groupe.length,
      total: groupe.every(p => p.total !== undefined) ? groupe.reduce((sum, p) => sum + p.total!, 0) : undefined,
      cfa: groupe.every(p => p.cfa !== undefined) ? groupe.reduce((sum, p) => sum + p.cfa!, 0) : undefined,
    };
  });
}