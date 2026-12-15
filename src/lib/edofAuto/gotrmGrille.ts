/**
 * Grille 2 jury GOTRM (DTE TP-01329, « Guide et grille d'évaluation de l'entretien final ») remplie
 * À LA MAIN pour chaque candidat : seul document GOTRM en écriture manuscrite (demande du 09/12/2026).
 * Page 1 : nom, prénom, n° d'identification ; page 3 : cases oui/non, observations du jury, signatures.
 * Réponses saisies dans le formulaire prioritaires ; sinon « oui » et observations tirées du candidat.
 * Chaque grille porte une petite faute d'orthographe dans une observation, comme une grille réelle.
 */
import { PDFDocument } from "pdf-lib";
import { ECRITURE_PV, ecriture, Plume } from "./manuscrit";
import { rng } from "./rs7650Reponses";
import { poserImage } from "./signatures";

export const FICHIER_GRILLE_GOTRM = "08_Grille_entretien_final.pdf";

/** Critères de la grille (page 3), dans l'ordre du modèle. */
export const CRITERES_GRILLE_GOTRM = [
  "Décrit le métier et ses activités", "Connaît les contraintes du métier", "Situe les secteurs d'emploi",
  "Connaît les interlocuteurs", "Idée précise de sa position et de son rôle", "Intègre la dimension qualité",
  "Prend en compte les impératifs de production", "Tient compte de l'environnement",
  "Comportement en cohérence avec le métier", "Langage technique adapté",
];
/** Haut / bas de chaque ligne de critère (pt, origine en haut), puis conclusion. */
const LIGNES: [number, number][] = [[165, 204], [204, 242], [242, 268], [268, 306], [306, 350], [350, 377], [377, 415], [415, 472], [472, 510], [510, 548]];
const CONCLUSION: [number, number] = [575, 610];
/** Milieu des cases ☐ de chaque ligne. */
const CASES = [185, 223, 255, 287, 328, 364, 396, 444, 492, 530];
const X_OUI = 363, X_NON = 391, X_OBS = 409, L_OBS = 106;

const BANQUE: string[][] = [
  ["Bonne description du métier et des activités", "Décrit clairement l'exploitation et l'affrètement", "Présentation précise du métier, bien structurée"],
  ["Cite la RSE, les temps de conduite et les aléas", "Contraintes réglementaires bien connues", "Connaît les temps de conduite et de repos"],
  ["Différencie bien commissionnaire et transporteur", "Situe correctement les secteurs", "Bonne connaissance des secteurs d'emploi"],
  ["Cite clients, conducteurs, sous-traitants", "Interlocuteurs internes et externes bien identifiés", "Connaît bien ses interlocuteurs"],
  ["Se situe comme interface entre clients et conducteurs", "Rôle bien compris dans l'entreprise", "Position claire, rôle de coordination"],
  ["Mesure les impacts de la non-qualité", "Dimension qualité bien intégrée", "Évoque litiges et satisfaction client"],
  ["Tient compte des délais et des marges", "Impératifs de production pris en compte", "Priorise bien les urgences"],
  ["Évoque l'optimisation des tournées et le carburant", "Sensible aux considérations environnementales", "Cite la réduction des kilomètres à vide"],
  ["Posture professionnelle, à l'écoute", "Comportement adapté au métier", "Attitude sérieuse et professionnelle"],
  ["Vocabulaire technique pertinent", "Langage clair et adapté", "Utilise un vocabulaire métier précis"],
];
/** Compléments courts : combinés aux formulations, ils rendent chaque grille différente d'un candidat à l'autre. */
const COMPLEMENTS = ["", ", exemples concrets", ", réponse spontanée", ", bien argumenté", ", avec son vécu en stage", ", sans hésitation", ", de façon claire", ", exemple vécu cité"];
const BANQUE_NON = ["Réponses encore imprécises", "À approfondir", "Peu développé lors de l'échange", "Connaissances insuffisantes",
  "Réponse incomplète, manque d'exemples", "Hésitant, peu argumenté", "Notions confuses", "Maîtrise insuffisante sur ce point",
  "N'a pas su répondre précisément", "Vision partielle, à retravailler", "Réponse vague", "Manque de recul"];
const CONCLUSION_OUI = ["Maîtrise globale suffisante", "Candidat prêt pour l'emploi", "Bon entretien dans l'ensemble"];
const CONCLUSION_NON = ["Maîtrise insuffisante à ce jour", "Niveau insuffisant pour l'emploi visé", "Compétences encore à consolider"];

/** Fautes « humaines » : accent oublié, consonne simple/doublée, accord. */
const FAUTES: [RegExp, string][] = [
  [/environnementales/, "environementales"], [/interlocuteurs/, "interlocuteur"], [/pertinent/, "pertinant"],
  [/réglementaires/, "règlementaires"], [/précise/, "precise"], [/kilomètres/, "kilometres"], [/délais/, "délai"],
  [/carburant/, "carburent"], [/structurée/, "structuré"], [/différencie/i, "Différentie"], [/adapté/, "adaptée"],
  [/professionnelle/, "profesionnelle"], [/coordination/, "coordinnation"], [/approfondir/, "approfondire"], [/insuffisante/, "insufisante"], [/imprécises/, "imprecises"], [/argumenté/, "argumanté"],
];
/**
 * Erreurs « humaines » limitées : au plus 2 pour 3 candidats, à des endroits différents (demande du 09/12/2026).
 * rang % 3 = 0 → une faute d'orthographe dans la grille d'entretien final ; 1 → un mot barré dans la Grille 1 ; 2 → aucune.
 * `position` décale l'endroit d'un groupe de 3 candidats à l'autre.
 */
export const erreurCandidat = (rang?: number) => {
  const n = rang ?? 0;
  return { faute: n % 3 === 0, rature: n % 3 === 1, position: Math.floor(n / 3) * 7 + 3 };
};
export const fauter = (s: string) => { for (const [re, f] of FAUTES) if (re.test(s)) return s.replace(re, f); return null; };

export interface ReponsesGrille {
  /** true = oui, false = non, par critère (10) ; absent = oui */
  criteres?: (boolean | undefined)[];
  /** observations saisies par critère ; vide = rédigée automatiquement */
  observations?: (string | undefined)[];
  conclusion?: boolean;
  /** false = candidat non reçu : « non » par défaut et observations négatives */
  reussi?: boolean;
  observationConclusion?: string;
}

/** Observations et réponses finales d'un candidat (déterministes par clé), une faute exactement si possible. */
export function contenuGrille(cle: string, rep: ReponsesGrille = {}, rang?: number) {
  const r = rng(`gj2|${cle}`);
  const criteres = CRITERES_GRILLE_GOTRM.map((_, i) => rep.criteres?.[i] ?? rep.reussi !== false);
  const auto: boolean[] = [];
  const obs = criteres.map((ok, i) => {
    const saisi = rep.observations?.[i]?.trim();
    auto.push(!saisi);
    if (saisi) return saisi;
    const b = ok ? BANQUE[i] : BANQUE_NON;
    // rang connu : formulation + complément décalés par candidat → jamais deux fois la même observation dans la session
    if (rang !== undefined) {
      const n = rang + i;
      const base = ok ? b[n % b.length] : b[(rang * 5 + i) % b.length];
      const comp = ok ? COMPLEMENTS[(Math.floor(rang / b.length) + i * 3) % COMPLEMENTS.length] : "";
      return base + comp;
    }
    return b[Math.floor(r() * b.length)];
  });
  const conclusion = rep.conclusion ?? (rep.reussi === false ? false : undefined) ?? criteres.filter(Boolean).length >= 7;
  const obsConc = rep.observationConclusion?.trim() || (conclusion ? CONCLUSION_OUI : CONCLUSION_NON)[Math.floor(r() * 3)];
  // une faute dans une observation rédigée automatiquement (jamais dans un texte saisi)
  const candidats = obs.map((o, i) => (auto[i] && fauter(o) ? i : -1)).filter((i) => i >= 0);
  let faute = -1;
  if (candidats.length && erreurCandidat(rang).faute) { faute = candidats[rang === undefined ? Math.floor(r() * candidats.length) : erreurCandidat(rang).position % candidats.length]; obs[faute] = fauter(obs[faute])!; }
  return { criteres, obs, conclusion, obsConc, faute };
}

export async function remplirGrilleGotrm(modele: Uint8Array | ArrayBuffer, c: { nom: string; prenom: string; identifiant?: string; cle: string; rang?: number },
  rep: ReponsesGrille = {}, signaturesJury: (Uint8Array | undefined)[] = []): Promise<Uint8Array> {
  const pdf = await PDFDocument.load(modele);
  const e = await ecriture(pdf, ECRITURE_PV, { naturel: true });
  const [p1, , p3] = pdf.getPages();
  const a = new Plume(p1, e);
  a.texte(c.nom.toUpperCase(), 130, 618, 14, 220);
  a.texte(c.prenom.toUpperCase(), 140, 630, 14, 210);
  if (c.identifiant) a.texte(c.identifiant, 230, 653, 13, 130);
  const g = contenuGrille(c.cle, rep, c.rang);
  const b = new Plume(p3, e);
  const ecrireObs = (s: string, [h, bas]: [number, number], rature = false) => {
    let sz = 8.5, l = b.lignes(s, L_OBS - (rature ? 28 : 0), sz);
    while (l.length * sz * 1.15 > bas - h - 4 && sz > 6) { sz -= 0.5; l = b.lignes(s, L_OBS - (rature ? 28 : 0), sz); }
    const y0 = h + (bas - h - l.length * sz * 1.15) / 2 + sz * 0.95;
    l.forEach((t, k) => b.texte(t, X_OBS, y0 + k * sz * 1.15, sz, undefined, rature && k === 0));
  };
  LIGNES.forEach((ln, i) => {
    b.croix(g.criteres[i] ? X_OUI : X_NON, CASES[i]);
    ecrireObs(g.obs[i], ln);
  });
  b.croix(g.conclusion ? X_OUI : X_NON, 593);
  ecrireObs(g.obsConc, CONCLUSION);
  for (let k = 0; k < 2; k++) await poserImage(pdf, p3, signaturesJury[k], 70 + k * 140, 630, 120, 60, k);
  return pdf.save();
}
