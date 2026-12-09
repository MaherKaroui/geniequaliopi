/**
 * Grille 1 jury GOTRM (DTE TP-01329, « Grilles d'évaluation de l'épreuve ») remplie À LA MAIN pour chaque
 * candidat, comme la Grille 2 : page 1 identité ; pages 3-7 observations + questions pour chacun des
 * 10 dossiers de l'étude de cas ; pages 8-10 observations sur la production ; pages 12-15 « oui » entouré
 * pour chaque compétence et chaque activité. Formulations décalées par rang (aucune grille identique dans
 * la session) et exactement une faute d'orthographe volontaire, comme une grille réelle.
 */
import { PDFDocument } from "pdf-lib";
import { ECRITURE_PV, ecriture, Plume } from "./manuscrit";
import { rng } from "./rs7650Reponses";
import { fauter } from "./gotrmGrille";

export const FICHIER_GRILLE1_GOTRM = "05_Grille_1_jury.pdf";

/** Par dossier : [observations, questions]. */
const DOSSIERS: [string[], string[]][] = [
  [["Bonne analyse des commandes, contraintes repérées", "Demandes bien identifiées, faisabilité vérifiée", "Traitement des commandes rigoureux et complet", "Commandes analysées avec méthode"],
   ["Comment calculez-vous le coût de revient ?", "Que faites-vous si la commande n'est pas faisable ?", "Comment vérifiez-vous la faisabilité d'une demande ?", "Quels documents demandez-vous au client ?"]],
  [["Bonne organisation des prestations", "Moyens humains et matériels bien affectés", "Mise en œuvre cohérente avec la commande", "Choix des moyens justifiés"],
   ["Comment choisissez-vous un véhicule adapté ?", "Comment transmettez-vous les instructions au conducteur ?", "Quelles règles de sécurité rappelez-vous ?", "Que faites-vous en cas d'aléa au départ ?"]],
  [["Planning réaliste et bien construit", "Bonne affectation des moyens humains et matériels", "Planification cohérente, délais respectés", "Opérations bien enchaînées"],
   ["Comment gérez-vous un retard sur le planning ?", "Comment optimisez-vous le taux de remplissage ?", "Quels outils utilisez-vous pour planifier ?", "Comment limitez-vous les kilomètres à vide ?"]],
  [["Calculs des temps de service corrects", "Bonne connaissance de la RSE", "Temps de conduite et de repos bien analysés", "Infractions bien repérées"],
   ["Quelle est la différence entre temps de conduite et temps de service ?", "Que faites-vous en cas d'infraction constatée ?", "Comment exploitez-vous les données du chronotachygraphe ?", "Quel repos hebdomadaire appliquez-vous ?"]],
  [["Choix du sous-traitant pertinent et argumenté", "Contrat de sous-traitance bien rédigé", "Tarif négocié cohérent avec la rentabilité", "Bonne lecture du contrat-type"],
   ["Quels contrôles faites-vous avant de sous-traiter ?", "Comment négociez-vous le tarif ?", "Quelles clauses vérifiez-vous dans le contrat ?", "Que faites-vous si le sous-traitant est défaillant ?"]],
  [["Tournées bien organisées, contraintes respectées", "Bonne prise en compte de la température dirigée", "Organisation adaptée aux produits pharmaceutiques", "Traçabilité bien prise en compte"],
   ["Quelles contraintes spécifiques aux produits de santé ?", "Comment assurez-vous la traçabilité ?", "Comment optimisez-vous les tournées ?", "Quels contrôles faites-vous au chargement ?"]],
  [["Solutions adaptées à la gestion des litiges", "Réponse au client bien argumentée", "Analyse du litige claire et structurée", "Responsabilités bien identifiées"],
   ["Comment déterminez-vous la responsabilité ?", "Quels délais pour émettre des réserves ?", "Comment répondez-vous à un client mécontent ?", "Comment évitez-vous que le litige se reproduise ?"]],
  [["Répartition cohérente des tâches", "Supervision de l'activité bien menée", "Bon suivi des indicateurs d'exploitation", "Animation de l'équipe bien décrite"],
   ["Comment suivez-vous l'activité de vos conducteurs ?", "Comment motivez-vous votre équipe ?", "Quels indicateurs suivez-vous chaque jour ?", "Comment gérez-vous un conflit dans l'équipe ?"]],
  [["Calculs des heures et des indemnités corrects", "Annexe au bulletin de salaire bien renseignée", "Bonne prise en compte des frais de déplacement", "Éléments variables bien calculés"],
   ["Comment calculez-vous les frais de déplacement ?", "Quelles indemnités appliquez-vous pour un découcher ?", "Comment contrôlez-vous les heures déclarées ?", "Où trouvez-vous les barèmes à jour ?"]],
  [["Analyse pertinente des résultats économiques", "Indicateurs de performance bien exploités", "Actions correctives proposées réalistes", "Bonne lecture du tableau de bord"],
   ["Comment améliorez-vous la rentabilité d'une activité ?", "Quels indicateurs privilégiez-vous ?", "Comment présentez-vous les résultats à la direction ?", "Quelle action corrective prioritaire proposez-vous ?"]],
];
/** Observations sur la production écrite (pages 8-10, une par cellule « Observations »). */
const PRODUCTION: string[][] = [
  ["Document soigné, structuré et conforme aux exigences", "Production claire, bien présentée", "Document complet et lisible", "Forme correcte, plan respecté"],
  ["Présentation claire de l'entreprise et de son activité", "Contexte de l'entreprise bien décrit", "Bonne description du service d'exploitation", "Entreprise et organisation bien situées"],
  ["Conditions de rechargement bien analysées et choix justifiés", "Rechargement détaillé, bourse de fret citée", "Bonne analyse de l'opération de rechargement", "Choix du rechargement argumenté"],
  ["Bonne analyse des impacts et prise en compte du contrat", "Conditions de réalisation bien analysées", "Opération décrite de façon précise", "Contraintes de l'opération bien identifiées"],
  ["Situation de litige bien identifiée, réponses pertinentes", "Litige clairement décrit, solutions adaptées", "Bonne analyse des conséquences du litige", "Responsabilités du litige bien expliquées"],
];
const COMPLEMENTS = ["", ", exemples concrets", ", bien argumenté", ", avec son vécu en entreprise", ", de façon claire"];

/** Cellules [haut, bas] des dossiers (pages 3 à 7, deux par page). */
const LIGNES_DOSSIERS: [number, number, number][] = [
  [2, 193, 341], [2, 341, 503], [3, 129, 304], [3, 304, 493], [4, 120, 308],
  [4, 308, 483], [5, 129, 331], [5, 331, 475], [6, 120, 322], [6, 322, 456],
];
const COL_OBS: [number, number] = [110, 418], COL_Q: [number, number] = [430, 742];
/** Cellules « Observations » de la production : page, x, haut, bas. */
const CELLULES_PROD: [number, number, number, number][] = [
  [7, 188, 262, 320], [7, 188, 412, 482], [8, 266, 195, 303], [8, 266, 434, 512], [9, 266, 234, 366],
];
/** « oui » à entourer : page, x du mot, haut du mot. */
const OUI: [number, number, number, number][] = [
  [11, 722, 277, 768], [11, 722, 419, 768], [12, 722, 197, 768], [12, 721, 347, 767], [12, 721, 457, 766],
  [13, 719, 196, 754], [13, 719, 325, 754], [13, 719, 414, 754], [13, 716, 492, 751], [14, 719, 208, 754], [14, 719, 359, 754], [14, 716, 423, 751],
];

/** Observations d'un candidat non reçu : préfixes négatifs combinés au thème de chaque dossier. */
const DOSSIERS_NON = ["Analyse insuffisante", "Traitement incomplet", "Maîtrise insuffisante", "Réponse peu justifiée", "Erreurs dans le raisonnement", "Notions confuses"];
const THEMES = ["des commandes", "des moyens affectés", "du planning", "des temps de service", "de la sous-traitance", "des tournées", "des coûts", "des indicateurs", "des litiges", "des besoins en personnel"];
const PRODUCTION_NON = ["Document peu structuré, manque de rigueur", "Présentation de l'entreprise trop succincte", "Rechargement peu analysé, choix non justifiés", "Analyse des impacts insuffisante", "Litige mal identifié, solutions peu pertinentes"];

export function contenuGrille1(cle: string, rang = 0, reussi = true) {
  const r = rng(`gj1|${cle}`);
  const pick = (b: string[], i: number, k: number) => b[(rang + i * k) % b.length];
  const comp = (i: number) => COMPLEMENTS[(Math.floor(rang / 4) + i * 2) % COMPLEMENTS.length];
  const dossiers = DOSSIERS.map(([o, q], i) => ({ obs: pick(o, i, 1) + comp(i), question: pick(q, i, 3) }));
  const production = PRODUCTION.map((b, i) => pick(b, i, 1));
  if (!reussi) {
    dossiers.forEach((d, i) => { d.obs = `${DOSSIERS_NON[(rang + i) % DOSSIERS_NON.length]} ${THEMES[i]}`; });
    PRODUCTION_NON.forEach((t, i) => { production[i] = t; });
  }
  // exactement une faute, dans une observation (jamais dans une question)
  const cibles: (() => boolean)[] = [
    ...dossiers.map((d) => () => { const f = fauter(d.obs); if (f) d.obs = f; return !!f; }),
    ...production.map((_, i) => () => { const f = fauter(production[i]); if (f) production[i] = f; return !!f; }),
  ];
  const depart = Math.floor(r() * cibles.length);
  for (let k = 0; k < cibles.length; k++) if (cibles[(depart + k) % cibles.length]()) break;
  return { dossiers, production };
}

export async function remplirGrille1Gotrm(modele: Uint8Array | ArrayBuffer, c: { nom: string; prenom: string; identifiant?: string; cle: string; rang?: number; reussi?: boolean }): Promise<Uint8Array> {
  const pdf = await PDFDocument.load(modele);
  const e = await ecriture(pdf, ECRITURE_PV);
  const pages = pdf.getPages();
  const a = new Plume(pages[0], e);
  a.texte(c.nom.toUpperCase(), 100, 617, 16, 220);
  a.texte(c.prenom.toUpperCase(), 115, 629, 16, 210);
  if (c.identifiant) a.texte(c.identifiant, 210, 652, 13, 130);
  const g = contenuGrille1(c.cle, c.rang ?? 0, c.reussi !== false);
  const plumes = new Map<number, Plume>();
  const plume = (n: number) => { if (!plumes.has(n)) plumes.set(n, new Plume(pages[n], e)); return plumes.get(n)!; };
  let nb = 0;
  const bloc = (n: number, s: string, [x0, x1]: [number, number], haut: number, bas: number, size = 15) => {
    const rature = ((c.rang ?? 0) * 3 + nb++) % 7 === 2; // 2 à 3 mots barrés par grille, comme un jury qui se reprend
    const b = plume(n);
    let sz = size, l = b.lignes(s, x1 - x0 - (rature ? 60 : 0), sz);
    while (l.length * sz * 1.5 > bas - haut - 8 && sz > 8) { sz -= 0.5; l = b.lignes(s, x1 - x0 - (rature ? 60 : 0), sz); }
    l.forEach((t, k) => b.texte(t, x0, haut + 22 + k * sz * 1.6, sz, undefined, rature && k === 0));
  };
  LIGNES_DOSSIERS.forEach(([n, h, bas], i) => {
    bloc(n, g.dossiers[i].obs, COL_OBS, h, bas);
    bloc(n, g.dossiers[i].question, COL_Q, h, bas);
  });
  CELLULES_PROD.forEach(([n, x, h, bas], i) => bloc(n, g.production[i], [x, 458], h - 12, bas, 13));
  for (const [n, x, top, xNon] of OUI) plume(n).cercle((c.reussi === false ? xNon + 2 : x) + 9.5, top + 4.5, 12.5, 7.5);
  return pdf.save();
}
