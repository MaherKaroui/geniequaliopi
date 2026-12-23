// ---------------------------------------------------------------------------
// « Communiquer en français dans les secteurs du social et du médico-social (niveau B1) (RS6674) »
// — moteur de réponses HUMANISÉES. Action de formation de 21 h (3 jours de 7 h) à distance, préparation
// à la certification RS6674 (MYCENES CONSEIL). Stagiaires : professionnels ou futurs professionnels du
// social et du médico-social dont le français n'est pas la langue maternelle (niveau A2 à B1).
// 100 % statique (aucun appel IA / réseau).
// Chaque stagiaire reçoit des réponses DIFFÉRENTES et cohérentes :
//   • évaluation des besoins : un profil par stagiaire (métier, besoin, objectif, projet…), puis diplôme,
//     handicap, financement et disponibilités tirés à part
//   • test de positionnement de DÉBUT (10 questions ouvertes, dans l'ordre des 10 mises en situation,
//     12 variantes de niveau A2 : phrases courtes, erreurs fréquentes)
//   • test de positionnement de FIN (mêmes thèmes, niveau B1, 12 variantes)
//   • productions des 10 mises en situation (8 variantes par mise en situation) écrites comme par un
//     apprenant de niveau B1 : quelques erreurs plausibles, puis 1 ou 2 erreurs supplémentaires tirées
//     du nom du stagiaire dans une banque d'erreurs typiques (accents, négation, participe passé,
//     pronoms, prépositions, homophones) : deux copies ne sont jamais identiques
//   • notes des QCM (le générateur coche les réponses propres au stagiaire ; aucun corrigé recopié)
// Le choix suit le rang du stagiaire dans la session par une permutation : deux stagiaires d'un même
// groupe (jusqu'à la taille de la banque) n'ont jamais la même réponse à la même question.
// Amina, Joseph, Mme Lefèvre, M. Benali et sa fille, la Résidence « Les Glycines » et « Domicile
// Services Est », cités dans les copies, sont FICTIFS (fil rouge du support de cours).
// ---------------------------------------------------------------------------

const normalize = (s?: string) =>
  (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toUpperCase();

/**
 * Vrai pour la formation « Communiquer en français dans les secteurs du social et du médico-social
 * (niveau B1) », avec ou sans « (RS6674) » dans l'intitulé, ou pour le code RS6674.
 * Accents, casse et tirets indifférents. Jamais quand un AUTRE code RNCP / RS est saisi ou cité
 * (dont RS6916 LILATE FLE et RS7013 Le Robert).
 * À tester AVANT les règles génériques « français », « médico-social », « social ».
 */
export function isFLE6674Formation(intitule?: string, code?: string): boolean {
  const c = (code || "").toUpperCase().replace(/\s/g, "");
  if (c === "RS6674") return true;
  if (/^R[N]CP\d|^R[S]\d/.test(c)) return false;
  const t = normalize(intitule).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[^a-z0-9']+/g, " ").trim();
  if (!t) return false;
  if (/\brs ?6674\b/.test(t)) return true;
  if (/\b(rs ?\d{3,4}|r[n]cp ?\d+)\b/.test(t)) return false;
  return /\bcommuniquer en francais dans les secteurs du social et du medico ?social\b/.test(t);
}

/** Empreinte déterministe et bien répartie à partir du nom + prénom. */
export function fle6674Seed(nom?: string, prenom?: string): number {
  const src = normalize(nom) + "|" + normalize(prenom);
  let h = 2166136261;
  for (let i = 0; i < src.length; i++) {
    h ^= src.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function isFeminin(civilite?: string, prenom?: string): boolean {
  const c = (civilite || "").toLowerCase();
  if (c.startsWith("mme") || c.startsWith("madame") || c.startsWith("mlle")) return true;
  if (c.startsWith("m.") || c === "m" || c.startsWith("monsieur")) return false;
  const p = (prenom || "").trim().toLowerCase();
  return p.endsWith("a") || p.endsWith("e");
}

/** {e} → e au féminin ; {ne} → ne ; {/se} → se (sinon r) ; {/rice} → rice (sinon eur) ; {/ère} → ère (sinon er) */
function accorder(txt: string, fem: boolean): string {
  return txt
    .replace(/\{\/rice\}/g, fem ? "rice" : "eur")
    .replace(/\{\/se\}/g, fem ? "se" : "r")
    .replace(/\{\/ère\}/g, fem ? "ère" : "er")
    .replace(/\{ne\}/g, fem ? "ne" : "")
    .replace(/\{e\}/g, fem ? "e" : "");
}

const PAS = [1, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59];
const pgcd = (a: number, b: number): number => (b === 0 ? a : pgcd(b, a % b));

/**
 * Rang dans une banque de n réponses : permutation de l'indice du stagiaire.
 * Pour n stagiaires consécutifs, les n rangs sont tous différents ; `sel` change le pas
 * et le décalage, ce qui décorrèle les questions (et les champs) entre eux.
 */
function rang(idx: number, sel: number, n: number): number {
  if (n <= 1) return 0;
  let pas = PAS[sel % PAS.length] % n || 1;
  while (pgcd(pas, n) !== 1) pas++;
  const r = (idx * pas + sel * 7 + Math.floor(sel / 3)) % n;
  return (r + n) % n;
}

/** Indice de travail : le rang dans la session s'il est connu, sinon l'empreinte nom + prénom. */
const baseIndex = (idx: number | undefined, nom?: string, prenom?: string) =>
  typeof idx === "number" && idx >= 0 ? idx : fle6674Seed(nom, prenom) % 9973;

// ---------------------------------------------------------------------------
// Erreurs typiques d'un apprenant A2 / B1 — appliquées à la première occurrence seulement.
// Chaque copie en reçoit 1 ou 2, choisies d'après le nom du stagiaire et l'exercice.
// ---------------------------------------------------------------------------
// Bornes de mot compatibles avec les lettres accentuées (« \b » les ignore).
const L = "(?<!\\p{L})";
const R = "(?!\\p{L})";
const mot = (src: string) => new RegExp(L + src + R, "u");
const ERREURS: [RegExp, string][] = [
  [/ à /u, " a "],
  [mot("n'(a|ai|est|était|avait) pas"), "$1 pas"],
  [mot("(arrivé|fatigué|téléphoné|mangé|noté|appelé|expliqué|demandé|proposé|transmis)"), "$1§"],
  [mot("(tombée|arrivée|sortie|levée|installée|inquiète)"), "$1¤"],
  [mot("beaucoup de"), "beaucoup des"],
  [mot("parce que"), "par ce que"],
  [mot("chez le médecin"), "au médecin"],
  [mot("verre d'eau"), "verre de l'eau"],
  [mot("s'il vous plaît"), "si il vous plaît"],
  [mot("dans la chambre"), "à la chambre"],
  [mot("les (résidents|intervenants|médicaments|informations)"), "les $1¤"],
  [mot("je l'ai aidée?"), "je lui ai aidé"],
  [mot("il faut que je"), "il faut je"],
  [mot("j'ai dit à"), "j'ai dit pour"],
  [mot("c'est"), "s'est"],
  [mot("maintenant"), "maintenent"],
  [mot("l'infirmière"), "la infirmière"],
  [mot("qu'il"), "que il"],
  // Dernier recours : un accent oublié à l'intérieur d'un mot (« prévention » → « prevention »)
  [/(?<=\p{L})é(?=\p{L})/u, "e"],
];

/**
 * Applique la k-ième erreur de la banque ; si elle ne trouve rien à modifier dans la copie, la suivante,
 * et ainsi de suite : la copie reçoit toujours une erreur (sauf si aucune ne s'applique).
 */
function appliquerErreur(txt: string, k: number): string {
  for (let essai = 0; essai < ERREURS.length; essai++) {
    const [re, rep] = ERREURS[(k + essai) % ERREURS.length];
    if (re.test(txt)) return remplacerErreur(txt, re, rep);
  }
  return txt;
}

function remplacerErreur(txt: string, re: RegExp, rep: string): string {
  return txt
    .replace(re, rep)
    // « arrivé§ » → « arriver » ; « transmis§ » → « transmit »
    .replace(/transmis§/, "transmit")
    .replace(/é§/, "er")
    // « tombée¤ » → « tombé » ; « les résidents¤ » → « les résident »
    .replace(/(\w)¤/, (_m, l: string) => (l === "e" || l === "s" ? "" : l));
}

// ---------------------------------------------------------------------------
// Questions ouvertes de positionnement — ordre des 10 mises en situation : planning et fiche de liaison,
// protocole, transmission ciblée, cahier de liaison et rendez-vous, grammaire d'une transmission,
// relève orale, appel d'une famille, appel à une famille, signalement, entretien et argumentation
// ---------------------------------------------------------------------------
export const FLE6674_QUESTIONS_OUVERTES: {
  debut: { question: string; reponseAttendue: string }[];
  fin: { question: string; reponseAttendue: string }[];
} = {
  debut: [
    { question: "Au travail, quels documents écrits lisez-vous (planning, consignes…) ? Qu'est-ce qui est difficile pour vous ?", reponseAttendue: "Citer quelques documents (planning, fiche de liaison, cahier de transmissions, consignes, protocoles) et une difficulté (abréviations, phrases courtes, écriture manuscrite, vocabulaire technique)." },
    { question: "Qu'est-ce qu'un protocole ? Pouvez-vous donner un exemple ?", reponseAttendue: "Un document qui décrit les étapes à suivre dans une situation, pour tous les professionnels ; exemples : hygiène des mains, chute, fausse route, incendie." },
    { question: "Racontez par écrit, en deux ou trois phrases, un événement de votre dernière journée de travail.", reponseAttendue: "Phrases au passé composé et à l'imparfait, faits datés, sans jugement ; vocabulaire du métier." },
    { question: "Vous devez changer un rendez-vous d'un usager. Que écrivez-vous dans le message ?", reponseAttendue: "Salutation, présentation, ancien rendez-vous, nouvelle proposition (jour, heure, lieu), demande de confirmation, formule de politesse." },
    { question: "Quelles erreurs de français faites-vous souvent à l'écrit ?", reponseAttendue: "Exemples : accents, accords, passé composé avec être ou avoir, pronoms le / lui, prépositions, homophones a / à, et / est." },
    { question: "Pendant la relève orale, comprenez-vous tout ? Que faites-vous si vous ne comprenez pas ?", reponseAttendue: "Prendre des notes, faire répéter poliment, reformuler pour vérifier, demander à un collègue, relire les transmissions écrites." },
    { question: "Au téléphone, qu'est-ce qui est difficile pour vous ?", reponseAttendue: "La vitesse, les accents, les nombres et les noms propres ; stratégies : faire répéter, faire épeler, reformuler, noter." },
    { question: "Comment vous présentez-vous à la famille d'un usager au téléphone ?", reponseAttendue: "Bonjour, prénom, fonction, structure, objet de l'appel, vérification de la disponibilité de la personne." },
    { question: "Si vous voyez quelque chose d'inquiétant chez un usager, que faites-vous ?", reponseAttendue: "Observer les faits, ne pas juger, informer son responsable ou l'infirmière rapidement, écrire les faits, connaître le 3977." },
    { question: "Un usager refuse la toilette ou le repas. Que lui dites-vous ?", reponseAttendue: "Écouter, chercher la raison, respecter son choix, proposer une autre solution ou un autre moment, le noter et informer l'équipe." },
  ],
  fin: [
    { question: "Comment lisez-vous maintenant un planning ou une fiche de liaison pour trouver l'information utile ?", reponseAttendue: "Survol, repérage (heures, noms, tâches, abréviations), lecture détaillée de la consigne ; vérification et alerte en cas de doute." },
    { question: "Expliquez les étapes du protocole « chute » de votre structure ou de la Résidence Les Glycines.", reponseAttendue: "Sécuriser, rassurer, ne pas relever seul, appeler l'infirmière, remplir la fiche de chute avant la fin du service ; la famille est informée par le cadre ou l'infirmière." },
    { question: "Qu'est-ce qu'une transmission ciblée ? Donnez un exemple.", reponseAttendue: "Cible, données, actions, résultats ; exemple daté, factuel, signé." },
    { question: "Écrivez un court message pour déplacer un rendez-vous (au moins 40 mots).", reponseAttendue: "Message poli et complet : ancien rendez-vous, nouvelle date et heure, demande de confirmation, signature." },
    { question: "Quelles règles de grammaire avez-vous retravaillées pendant la formation ?", reponseAttendue: "Passé composé avec être ou avoir et accords, imparfait, pronoms COD / COI, prépositions, négation, homophones." },
    { question: "Comment prenez-vous des notes pendant une relève orale ?", reponseAttendue: "Grille résident / information / action / heure, abréviations connues, reformulation pour vérifier." },
    { question: "Une famille vous appelle et parle vite. Que faites-vous ?", reponseAttendue: "Demander de parler plus lentement, faire répéter, faire épeler, reformuler, noter nom, numéro et horaire, transmettre au bon interlocuteur." },
    { question: "Une famille vous demande des informations médicales. Que répondez-vous ?", reponseAttendue: "Respect du secret et de son rôle : l'infirmière ou le cadre répond ; on transmet la demande et on rassure." },
    { question: "Comment signalez-vous une situation préoccupante ?", reponseAttendue: "Faits observés et paroles entre guillemets, sans hypothèse ni accusation ; responsable informé le jour même, oralement puis par écrit ; 3977." },
    { question: "Comment argumentez-vous pour convaincre un usager, en respectant son choix ?", reponseAttendue: "Écouter, reformuler, donner des raisons, proposer des solutions, rechercher l'accord, respecter le refus et le noter." },
  ],
};

// ---------------------------------------------------------------------------
// Positionnement de DÉBUT — 10 questions × 12 variantes [réponse, score], niveau A2 (erreurs fréquentes)
// Aucune réponse à 1 au début : au plus 5 / 10.
// ---------------------------------------------------------------------------
type Rep = [string, number];

const DEBUT: Rep[][] = [
  [
    ["Je lis le planning. Les abréviations c'est difficile.", 0.5],
    ["Le planning et le cahier. Je comprend pas toujours l'écriture des collègues.", 0.5],
    ["Je demande à ma collègue, je lis pas beaucoup.", 0],
    ["Les consignes de l'infirmière, il y a des mots techniques que je connais pas.", 0.5],
    ["Je regarde seulement les heures sur le planning.", 0],
    ["Le cahier de liaison chez les personnes. Les phrases sont très courtes, c'est dur.", 0.5],
    ["Je sais pas ce que c'est un document écrit au travail.", 0],
    ["Planning, fiche de tâches. Les sigles comme IDE ou RAS j'ai appris seule.", 0.5],
    ["Je lis rien, on me dit à l'oral.", 0],
    ["Les protocoles sont longs, je lis le début.", 0.5],
    ["Je traduis avec mon téléphone.", 0],
    ["Je lis les transmissions sur l'ordinateur mais je comprends pas tout.", 0.5],
  ],
  [
    ["C'est les règles pour faire le travail.", 0.5],
    ["Je sais pas.", 0],
    ["Un papier de la direction.", 0],
    ["Les étapes pour laver les mains, je crois.", 0.5],
    ["C'est quand la personne tombe, on appelle quelqu'un.", 0.5],
    ["C'est le planning de la semaine.", 0],
    ["Un document pour tout le monde, pour faire pareil.", 0.5],
    ["Je connais pas ce mot.", 0],
    ["Le protocole incendie, il y a une affiche.", 0.5],
    ["C'est le contrat de travail.", 0],
    ["Pour les médicaments, l'infirmière elle a un protocole.", 0.5],
    ["C'est une réunion.", 0],
  ],
  [
    ["Hier madame elle a pas mangé, elle était triste.", 0.5],
    ["Je suis aller chez monsieur, j'ai fait le ménage et les courses.", 0.5],
    ["Tout va bien.", 0],
    ["Le matin j'ai fait la toilette de 3 résident, une dame elle a refusé.", 0.5],
    ["Je peux pas écrire en français.", 0],
    ["Hier il y a eu une chute à la chambre, j'ai appelé l'infirmière.", 0.5],
    ["Monsieur est méchant avec moi.", 0],
    ["J'ai aidé la dame pour manger, elle a mangé un peu.", 0.5],
    ["Normal, comme toujours.", 0],
    ["Le monsieur il était fatiguer, il a dormi beaucoup.", 0.5],
    ["Je sais pas quoi écrire.", 0],
    ["Je suis arrivé a 8h, j'ai préparé le petit déjeuner pour monsieur.", 0.5],
  ],
  [
    ["Bonjour, le rendez-vous change, merci.", 0.5],
    ["Je téléphone, j'écris pas.", 0],
    ["Le rendez-vous de lundi c'est vendredi, d'accord ?", 0.5],
    ["Je sais pas faire un message.", 0],
    ["Bonjour madame, le docteur peut pas jeudi, on propose vendredi 10h.", 0.5],
    ["Rendez-vous annulé.", 0],
    ["J'écris la date et l'heure nouvelle.", 0.5],
    ["C'est la secrétaire qui fait.", 0],
    ["Bonjour, je suis l'aide à domicile, le rendez-vous est déplacé à mardi. Cordialement.", 0.5],
    ["Je dis à la famille de appeler.", 0],
    ["Je mets un papier sur le frigo avec la date.", 0.5],
    ["Venez vendredi.", 0],
  ],
  [
    ["Les accents et les accords.", 0.5],
    ["Je fais beaucoup des fautes, je sais pas lesquelles.", 0],
    ["Le passé, avec être ou avoir.", 0.5],
    ["L'orthographe des mots.", 0.5],
    ["Pas d'erreurs je pense.", 0],
    ["Le masculin et le féminin.", 0.5],
    ["Je écris comme je parle.", 0],
    ["« a » et « à », je mélange.", 0.5],
    ["Tout est difficile.", 0],
    ["Les verbes, la conjugaison.", 0.5],
    ["Je sais pas, personne me corrige.", 0],
    ["Les mots comme « lui » et « le ».", 0.5],
  ],
  [
    ["Non, ils parlent trop vite. Je demande après à ma collègue.", 0.5],
    ["Je comprends rien, je fais comme les autres.", 0],
    ["Je comprends un peu, j'écris les numéros de chambre.", 0.5],
    ["Oui je comprends tout.", 0],
    ["Je demande de répéter mais j'ai honte.", 0.5],
    ["Je lis le cahier après.", 0.5],
    ["Je dis oui même si je comprends pas.", 0],
    ["Je note les mots importants sur un papier.", 0.5],
    ["Je fais pas la relève.", 0],
    ["Quand c'est l'infirmière qui parle c'est plus facile.", 0.5],
    ["Je attends la fin.", 0],
    ["Je demande « vous pouvez répéter ? ».", 0.5],
  ],
  [
    ["Les gens parlent vite et je vois pas la bouche.", 0.5],
    ["Je réponds pas au téléphone.", 0],
    ["Les numéros, je me trompe.", 0.5],
    ["Tout est facile.", 0],
    ["Les noms de famille, je sais pas écrire.", 0.5],
    ["Je passe le téléphone à quelqu'un.", 0],
    ["Je demande de parler doucement.", 0.5],
    ["Le bruit, je entends mal.", 0.5],
    ["Je raccroche quand je comprends pas.", 0],
    ["Les accents différents, c'est dur.", 0.5],
    ["Je dis « d'accord » et c'est tout.", 0],
    ["J'écris le numéro et je répète.", 0.5],
  ],
  [
    ["Bonjour, c'est moi l'aide de votre papa.", 0.5],
    ["Je téléphone pas aux familles.", 0],
    ["Bonjour madame, je suis Amina, je travaille à la résidence.", 0.5],
    ["Allô, ça va ?", 0],
    ["Je dis mon nom et pourquoi j'appelle.", 0.5],
    ["Je sais pas comment dire.", 0],
    ["Bonjour, je suis l'auxiliaire de vie de votre mère, je vous appelle pour le rendez-vous.", 0.5],
    ["C'est la cheffe qui appelle.", 0],
    ["Bonjour, je suis de la part du service.", 0.5],
    ["Je dis le problème directement.", 0],
    ["Je dis bonjour et le nom de la structure.", 0.5],
    ["Salut, c'est pour votre père.", 0],
  ],
  [
    ["Je dis à l'infirmière.", 0.5],
    ["Je fais rien, c'est pas mon travail.", 0],
    ["Je appelle la famille.", 0],
    ["Je dis à ma responsable et j'écris.", 0.5],
    ["Je parle avec les collègues pendant la pause.", 0],
    ["Je préviens ma cheffe tout de suite.", 0.5],
    ["Je demande à la personne ce qui s'est passé et je cherche qui.", 0],
    ["Je note sur le cahier.", 0.5],
    ["J'attends de voir si ça continue.", 0],
    ["Il y a un numéro de téléphone, je sais plus lequel.", 0.5],
    ["Je sais pas.", 0],
    ["Je dis à l'infirmière ce que j'ai vu.", 0.5],
  ],
  [
    ["Je dis « c'est obligatoire ».", 0],
    ["Je demande pourquoi.", 0.5],
    ["Je fais la toilette quand même, c'est mon travail.", 0],
    ["Je reviens plus tard.", 0.5],
    ["Je dis à l'infirmière.", 0.5],
    ["Je laisse, tant pis.", 0],
    ["Je propose un autre moment.", 0.5],
    ["Je appelle la famille pour forcer.", 0],
    ["Je explique que c'est bien pour la santé.", 0.5],
    ["Je sais pas quoi dire.", 0],
    ["Je dis « d'accord madame » et je note.", 0.5],
    ["Je me fâche un peu.", 0],
  ],
];

// ---------------------------------------------------------------------------
// Positionnement de FIN — 10 questions × 12 variantes [réponse, score], niveau B1
// ---------------------------------------------------------------------------
const FIN: Rep[][] = [
  [
    ["D'abord je regarde vite le document, puis je cherche les heures, les noms et les tâches. Je lis la consigne en détail.", 1],
    ["Je repère les abréviations comme IDE, ttt ou RAS ; si je ne comprends pas, je demande avant d'agir.", 1],
    ["Je lis la fiche de liaison avant de commencer : je cherche ce qui a changé depuis la veille.", 1],
    ["Je souligne les informations importantes : qui, quoi, quand.", 0.5],
    ["Je lis le planning en entier et je vérifie les horaires de chaque intervention.", 0.5],
    ["Je fais un survol, puis une lecture de repérage, puis je lis la consigne lentement.", 1],
    ["Je lis les consignes de l'infirmière sans les interpréter ; en cas de doute, j'alerte.", 1],
    ["Je cherche d'abord les dates et les heures.", 0.5],
    ["Je connais maintenant beaucoup de sigles du secteur, ça m'aide.", 0.5],
    ["Je lis le titre et je cherche l'action demandée.", 0.5],
    ["Je compare le planning et la fiche de liaison pour ne rien oublier.", 1],
    ["Je relis deux fois les consignes sur les médicaments, je ne touche pas au pilulier.", 1],
  ],
  [
    ["On sécurise, on rassure, on ne relève pas seul et on appelle l'infirmière. Après, on remplit la fiche de chute.", 1],
    ["Ne jamais relever seule la personne ; appeler l'infirmière ; remplir la fiche avant la fin du service.", 1],
    ["Je reste avec la résidente, je la couvre et j'appelle l'infirmière d'astreinte.", 1],
    ["J'appelle l'infirmière et je note la chute.", 0.5],
    ["La famille, c'est le cadre ou l'infirmière qui l'appelle, pas moi.", 0.5],
    ["Le soir, je mets la sonnette, les lunettes et le déambulateur à côté du lit.", 0.5],
    ["Sécuriser, rassurer, appeler, déclarer : ce sont les quatre étapes.", 1],
    ["Je ne relève pas la personne seule, c'est dangereux pour elle et pour moi.", 0.5],
    ["Je remplis la fiche de déclaration de chute dans le logiciel.", 0.5],
    ["Je préviens l'infirmière et je donne l'heure et ce que la personne a dit.", 1],
    ["Je laisse une veilleuse si la résidente veut, pour prévenir les chutes.", 0.5],
    ["Après la chute, on surveille la douleur et on note dans les transmissions.", 1],
  ],
  [
    ["C'est une transmission avec cible, données, actions et résultats. Exemple : « 6h10, chute : trouvée assise par terre, infirmière appelée, relevée à 6h25. »", 1],
    ["Données, actions, résultats : j'écris les faits, ce que j'ai fait et le résultat, avec l'heure et ma signature.", 1],
    ["Cible : refus du repas. Données : elle a dit qu'elle n'avait pas faim. Action : proposé un yaourt. Résultat : mangé la moitié.", 1],
    ["C'est une transmission courte et claire, sans jugement.", 0.5],
    ["On écrit les faits, pas son avis.", 0.5],
    ["Exemple : « 12h30, M. Benali a bu un verre d'eau, il a refusé le deuxième. Joseph. »", 1],
    ["Il faut la date, l'heure, les faits, l'action et la signature.", 1],
    ["Je mets une cible comme « douleur » ou « chute ».", 0.5],
    ["Avant j'écrivais « tout va bien », maintenant j'écris ce que j'ai vu.", 0.5],
    ["DAR : données, actions, résultats ; c'est plus clair pour l'équipe.", 1],
    ["Je relis ma transmission pour corriger les fautes.", 0.5],
    ["J'évite les mots comme « encore » ou « toujours » qui sont des jugements.", 0.5],
  ],
  [
    ["Bonjour Madame, le rendez-vous chez le kinésithérapeute du lundi 15 à 10h est annulé. Le cabinet propose le mercredi 17 à 14h. Pouvez-vous me confirmer ? Merci, cordialement.", 1],
    ["Bonjour Monsieur, je suis l'aide à domicile de votre mère. Le pédicure ne peut pas venir jeudi ; il propose vendredi à 14h30. Est-ce que cet horaire vous convient ? Bien cordialement.", 1],
    ["Bonjour, le rendez-vous de mardi à 9h est déplacé à jeudi à 11h, au même endroit. Merci de me répondre. Cordialement.", 0.5],
    ["Bonjour Madame Benali, je vous propose un nouveau rendez-vous le vendredi 12 février à 14h30 parce que jeudi n'est pas possible. Merci de confirmer.", 1],
    ["Je mets l'ancien rendez-vous, le nouveau et je demande une confirmation.", 0.5],
    ["Bonjour, suite à un empêchement, le rendez-vous est reporté au lundi 22 à 15h. Pourriez-vous confirmer, s'il vous plaît ? Cordialement, Amina.", 1],
    ["Madame, le rendez-vous est maintenant vendredi. Merci.", 0.5],
    ["Bonjour, je vous écris pour déplacer le rendez-vous de votre père chez le dentiste, du mardi 10h au jeudi 16h. Êtes-vous disponible ? Merci beaucoup.", 1],
    ["J'écris la nouvelle date, l'heure, le lieu et je signe avec ma fonction.", 0.5],
    ["Bonjour, le médecin propose deux dates : mardi 9h ou mercredi 14h. Laquelle préférez-vous ? Cordialement.", 1],
    ["Bonjour, je confirme le nouveau rendez-vous de vendredi à 14h30. Bonne journée.", 0.5],
    ["Bonjour Madame, nous devons changer le rendez-vous : je vous propose jeudi 18 à 10h. Merci de me rappeler si ce n'est pas possible.", 1],
  ],
  [
    ["Le passé composé avec être, par exemple « elle est tombée », et les accords.", 1],
    ["Les pronoms : « je l'ai aidé » mais « je lui ai dit ».", 1],
    ["La différence entre « a » et « à », « et » et « est ».", 0.5],
    ["L'imparfait pour décrire : « il était fatigué ».", 0.5],
    ["La négation complète à l'écrit : « il n'a pas mangé ».", 1],
    ["Les prépositions : « mal au genou », « chez le médecin ».", 1],
    ["Les participes passés en -é et pas -er après avoir.", 1],
    ["Le conditionnel de politesse, « pourriez-vous ».", 0.5],
    ["Les mots de liaison : parce que, donc, ensuite.", 0.5],
    ["L'accord des adjectifs, par exemple « elle est inquiète ».", 0.5],
    ["« Verre d'eau » et pas « verre de l'eau ».", 0.5],
    ["Le gérondif, « en marchant ».", 0.5],
  ],
  [
    ["J'utilise une grille : résident, information, action, heure. Je reformule à la fin pour vérifier.", 1],
    ["J'écris les numéros de chambre, les heures et les verbes d'action, avec des abréviations.", 1],
    ["Je note seulement les mots-clés et je demande de répéter les chiffres.", 1],
    ["Je prends des notes et je relis les transmissions écrites après.", 0.5],
    ["Je dis « si j'ai bien compris… » pour vérifier.", 1],
    ["Je prépare ma feuille avant la relève avec les noms des résidents.", 0.5],
    ["J'utilise des flèches et des symboles pour aller vite.", 0.5],
    ["Je note ce qu'il faut faire cet après-midi en premier.", 0.5],
    ["Je compare mes notes avec une collègue.", 0.5],
    ["Je souligne ce qui est urgent.", 0.5],
    ["Je demande l'orthographe des noms que je ne connais pas.", 0.5],
    ["Je note qui je dois prévenir et à quelle heure.", 1],
  ],
  [
    ["Je dis : « Excusez-moi, pouvez-vous parler plus lentement, s'il vous plaît ? » et je fais épeler le nom.", 1],
    ["Je note le nom, le numéro et l'heure pour rappeler, puis je relis à la personne.", 1],
    ["Je reformule : « Si j'ai bien compris, vous êtes absente du 15 au 19 ? »", 1],
    ["Je demande de répéter les chiffres un par un.", 0.5],
    ["Je reste calme et je prends des notes.", 0.5],
    ["Je transmets le message à mon responsable ou à l'infirmière tout de suite.", 1],
    ["Je fais épeler : « B comme Bernard, E comme Émile… ».", 0.5],
    ["Je demande si je peux rappeler plus tard si c'est trop difficile.", 0.5],
    ["Je répète le numéro de téléphone pour vérifier.", 0.5],
    ["Je dis : « Je n'ai pas bien compris, vous pouvez répéter ? »", 0.5],
    ["Je note la demande et je dis à qui je vais la transmettre.", 1],
    ["J'utilise le haut-parleur pour mieux entendre, si c'est possible.", 0.5],
  ],
  [
    ["Je comprends votre inquiétude ; pour les informations médicales, l'infirmière va vous rappeler.", 1],
    ["Je réponds que ce n'est pas mon rôle et que je transmets la demande au cadre de santé.", 1],
    ["Je ne donne pas de diagnostic, je respecte le secret professionnel.", 1],
    ["Je dis que je vais demander à l'infirmière.", 0.5],
    ["Je rassure la famille et je note son numéro.", 0.5],
    ["Je dis ce que j'ai fait, mais pas les informations médicales.", 0.5],
    ["« Je ne peux pas vous répondre, mais Mme Royer, l'infirmière, va vous rappeler aujourd'hui. »", 1],
    ["Je transmets tout de suite la demande et je préviens la famille du délai.", 1],
    ["Je reste poli et je ne donne pas mon avis.", 0.5],
    ["Je parle seulement de ce qui concerne mon travail, comme le repas ou la toilette.", 0.5],
    ["Je dis que le médecin ou l'infirmière est la bonne personne.", 0.5],
    ["Je vérifie l'identité de la personne avant de parler.", 0.5],
  ],
  [
    ["J'écris les faits, les paroles entre guillemets, et je préviens mon responsable le jour même.", 1],
    ["Je n'accuse personne : je dis ce que j'ai vu et entendu, à mon responsable, puis par écrit.", 1],
    ["Je connais le 3977 pour la maltraitance des personnes âgées.", 0.5],
    ["Je sépare les faits et ce que je pense.", 1],
    ["Je préviens l'infirmière ou le cadre tout de suite.", 0.5],
    ["Je ne fais pas d'enquête moi-même.", 0.5],
    ["J'écris la date, l'heure, ce que j'ai vu et à qui j'ai parlé.", 1],
    ["Je téléphone à ma responsable pendant l'intervention si c'est urgent.", 1],
    ["Je garde le secret, je n'en parle pas aux voisins.", 0.5],
    ["J'utilise des phrases neutres, sans jugement.", 0.5],
    ["Je dis : « Je suis inquiet, voilà ce que j'ai constaté… »", 0.5],
    ["Je note ses mots exacts, par exemple « je ne veux pas en parler ».", 1],
  ],
  [
    ["J'écoute, je reformule, je propose une solution et je respecte son refus, puis je le note.", 1],
    ["Je dis « Je comprends » et je propose un autre moment ou une autre façon.", 1],
    ["Je donne des raisons simples : « Vous serez plus à l'aise après. »", 0.5],
    ["Je demande ce qui la gêne : le froid, la pudeur ou la fatigue.", 1],
    ["Je propose : « Est-ce que vous seriez d'accord si on chauffait la salle de bains ? »", 1],
    ["Je ne force jamais, c'est son droit de refuser.", 0.5],
    ["J'informe l'infirmière si le refus continue.", 0.5],
    ["Je cherche un accord avec la personne, pas une victoire.", 0.5],
    ["Je laisse la personne faire seule une partie de la toilette.", 0.5],
    ["Je reste calme et souriante, je vouvoie.", 0.5],
    ["Je propose deux choix pour qu'elle décide.", 1],
    ["Je dis : « Qu'est-ce que vous en pensez ? » pour avoir son avis.", 0.5],
  ],
];

/** Décalages de permutation des 10 questions ouvertes de début (choisis pour étaler les notes). */
const SEL_DEBUT = [54, 51, 45, 46, 4, 8, 57, 36, 47, 13];

export function getFLE6674AutoAnswers(
  nom: string | undefined,
  prenom: string | undefined,
  civilite: string | undefined,
  isDebut: boolean,
  nbQuestions = 10,
  idx?: number,
): { reponses: string[]; scores: number[] } {
  const base = baseIndex(idx, nom, prenom);
  const fem = isFeminin(civilite, prenom);
  const bank = isDebut ? DEBUT : FIN;
  const reponses: string[] = [];
  const scores: number[] = [];
  for (let q = 0; q < nbQuestions; q++) {
    const pool = bank[q % bank.length];
    const sel = isDebut ? SEL_DEBUT[q % SEL_DEBUT.length] : q + 5;
    const [txt, score] = pool[rang(base, sel, pool.length)];
    reponses.push(accorder(txt, fem));
    scores.push(score);
  }
  return { reponses, scores };
}

/**
 * Note du QCM de positionnement de DÉBUT, sur 20 : jamais au-dessus de 13 (entrée A2 / B1),
 * différente pour 8 stagiaires consécutifs (rang dans la session, sinon empreinte du nom).
 */
const NOTES_DEBUT_SUR_20 = [10, 8, 12, 6, 13, 9, 7, 11];
export function fle6674NoteDebutSur20(idx?: number, nom?: string, prenom?: string): number {
  return NOTES_DEBUT_SUR_20[rang(baseIndex(idx, nom, prenom), 23, NOTES_DEBUT_SUR_20.length)];
}

/** Bonnes réponses au QCM de positionnement de début (10 questions → 3 à 6). */
export function fle6674BonnesQcmDebut(nbQuestions: number, idx?: number, nom?: string, prenom?: string): number {
  return Math.floor((fle6674NoteDebutSur20(idx, nom, prenom) / 20) * nbQuestions);
}

/**
 * Réponses au QCM de positionnement de début : exactement le nombre de bonnes réponses de
 * `fle6674BonnesQcmDebut`, de préférence sur les premières questions (niveau A2), les autres
 * sur une option fausse (déterministe).
 */
export function fle6674ReponsesQcmDebut(
  questions: { options: string[]; correctIndex: number }[],
  idx: number,
  nom?: string,
  prenom?: string,
): number[] {
  const n = questions.length;
  const bonnes = fle6674BonnesQcmDebut(n, idx, nom, prenom);
  const base = baseIndex(idx, nom, prenom);
  // Les questions A2 (début du test) sont plus souvent justes que les questions B1.
  const ordre = Array.from({ length: n }, (_, i) => i).sort(
    (a, b) => a + rang(base + a, 47, 4) - (b + rang(base + b, 47, 4)),
  );
  const justes = new Set(ordre.slice(0, bonnes));
  return questions.map((q, qi) => {
    if (justes.has(qi)) return q.correctIndex;
    const fausses = q.options.map((_, i) => i).filter(i => i !== q.correctIndex);
    return fausses[rang(base, qi + 3, fausses.length)];
  });
}

/**
 * Notes des QCM par module (10 questions : 6 à 10 bonnes réponses) et des mises en situation (sur 5),
 * différentes d'un stagiaire à l'autre pour une même évaluation.
 */
const NOTES_QCM_SUR_10 = [8, 7, 9, 6, 10, 7];
const NOTES_EXERCICE_SUR_5 = [4, 3, 3.5, 4.5, 2.5, 5, 3.5];
export function fle6674NoteExercice(stagiaireIdx: number, exerciceIdx: number, estQcm: boolean): number {
  const notes = estQcm ? NOTES_QCM_SUR_10 : NOTES_EXERCICE_SUR_5;
  return notes[rang(stagiaireIdx, exerciceIdx + 31, notes.length)];
}

// ---------------------------------------------------------------------------
// Profils de besoins — une situation cohérente par stagiaire : métier, besoin principal, objectif,
// projet, attentes, missions et contribution.
// ---------------------------------------------------------------------------
interface ProfilBesoin {
  besoin: string;
  objectif: string;
  projet: string;
  attentes: string;
  missions: string;
  contribution: string;
}

const PROFILS: ProfilBesoin[] = [
  {
    besoin: "Écrire des transmissions claires et comprendre les consignes de l'infirmière dans son poste d'aide-soignant{e} en EHPAD.",
    objectif: "Je veux écrire les transmissions sans faute et comprendre la relève orale.",
    projet: "Elle me permettra d'être plus autonome avec l'équipe et de passer la certification RS6674.",
    attentes: "Il est attendu que {sal} rédige des transmissions factuelles et comprenne les consignes orales.",
    missions: "Soins d'hygiène et de confort, aide aux repas, transmissions écrites et orales en EHPAD.",
    contribution: "Elle doit améliorer la qualité des transmissions et la sécurité des résidents.",
  },
  {
    besoin: "Communiquer avec les personnes aidées et leur famille, à l'oral et dans le cahier de liaison, dans son emploi d'aide à domicile.",
    objectif: "Mon objectif est de téléphoner aux familles sans stress et d'écrire correctement dans le cahier de liaison.",
    projet: "Elle m'aidera à garder mes bénéficiaires et à avoir plus d'heures d'intervention.",
    attentes: "Il est attendu que {sal} transmette par écrit et par téléphone des informations exactes et polies.",
    missions: "Aide au lever, toilette, repas, courses, entretien du logement, cahier de liaison.",
    contribution: "Elle doit améliorer le lien avec les familles et la continuité des interventions.",
  },
  {
    besoin: "Participer aux réunions d'équipe et aux projets personnalisés dans son poste d'accompagnant{e} éducatif et social.",
    objectif: "Je souhaite prendre la parole en réunion et argumenter avec les résidents.",
    projet: "Elle me permettra de m'investir dans les projets personnalisés des résidents.",
    attentes: "Il est attendu que {sal} exprime ses observations à l'oral de façon claire et structurée.",
    missions: "Accompagnement dans les actes de la vie quotidienne, animations, participation aux projets personnalisés.",
    contribution: "Elle doit faciliter le travail d'équipe et le suivi des projets personnalisés.",
  },
  {
    besoin: "Trouver un emploi d'auxiliaire de vie après une première expérience à l'étranger, avec un français professionnel suffisant.",
    objectif: "Mon objectif est d'atteindre le niveau B1 et d'obtenir la certification pour mes candidatures.",
    projet: "Elle m'aidera à trouver un emploi dans un service d'aide à domicile.",
    attentes: "Il est attendu que {sal} comprenne les documents et les échanges d'un service d'aide à domicile.",
    missions: "Recherche d'emploi ; expérience d'aide aux personnes âgées dans mon pays d'origine.",
    contribution: "Elle doit faciliter mon insertion professionnelle dans le secteur.",
  },
  {
    besoin: "Comprendre les protocoles et les notes de service dans son poste d'agent de service hospitalier.",
    objectif: "Je veux lire les protocoles d'hygiène et parler davantage avec les résidents.",
    projet: "Elle me permettra ensuite de préparer une formation d'aide-soignant{e}.",
    attentes: "Il est attendu que {sal} applique les protocoles écrits et transmette les informations observées.",
    missions: "Entretien des locaux et des chambres, service des repas, aide à l'installation des résidents.",
    contribution: "Elle doit sécuriser l'application des protocoles d'hygiène.",
  },
  {
    besoin: "Gérer l'accueil téléphonique et les rendez-vous des usagers dans son poste de secrétaire médico-social{e}.",
    objectif: "Mon objectif est de comprendre tous les appels et d'écrire des messages de rendez-vous sans erreur.",
    projet: "Elle m'aidera à gagner en assurance à l'accueil et au téléphone.",
    attentes: "Il est attendu que {sal} planifie les rendez-vous et rédige des messages professionnels corrects.",
    missions: "Accueil physique et téléphonique, prise de rendez-vous, courriers, tenue des dossiers.",
    contribution: "Elle doit améliorer la qualité de l'accueil des usagers.",
  },
  {
    besoin: "Échanger avec les parents et l'équipe dans son emploi de garde d'enfants à domicile.",
    objectif: "Je souhaite rendre compte aux parents à l'oral et par écrit, avec le bon vocabulaire.",
    projet: "Elle me permettra de travailler ensuite en crèche ou en micro-crèche.",
    attentes: "Il est attendu que {sal} rende compte de la journée de l'enfant de façon claire et précise.",
    missions: "Garde d'enfants à domicile, repas, sorties, cahier de transmission avec les parents.",
    contribution: "Elle doit renforcer la confiance des familles.",
  },
  {
    besoin: "Signaler correctement les situations à risque et rendre compte à sa responsable dans son emploi d'auxiliaire de vie.",
    objectif: "Mon objectif est de savoir alerter et rendre compte à l'oral avec des phrases claires.",
    projet: "Elle m'aidera à évoluer vers un poste de référent{e} d'équipe.",
    attentes: "Il est attendu que {sal} alerte rapidement et rende compte des situations avec des faits précis.",
    missions: "Accompagnement de personnes âgées et handicapées à domicile, aide aux repas et aux sorties.",
    contribution: "Elle doit améliorer la sécurité des personnes accompagnées.",
  },
];

/** Profil du stagiaire : même résultat dans l'analyse des besoins et dans l'évaluation des besoins. */
function profilFLE6674(idx: number | undefined, nom?: string, prenom?: string): ProfilBesoin {
  return PROFILS[rang(baseIndex(idx, nom, prenom), 2, PROFILS.length)];
}

function entAccords(txt: string, fem: boolean): string {
  return accorder(txt.replace(/\{sal\}/g, fem ? "la stagiaire" : "le stagiaire"), fem);
}

export function getFLE6674Besoin(nom?: string, prenom?: string, civilite?: string, idx?: number): string {
  return entAccords(profilFLE6674(idx, nom, prenom).besoin, isFeminin(civilite, prenom));
}

// ---------------------------------------------------------------------------
// Mises en situation — productions de niveau B1 (quelques erreurs plausibles), 8 par banque.
// Indices : 0 planning et fiche de liaison, 1 protocole chute, 2 transmission ciblée, 3 cahier de liaison
//           et rendez-vous, 4 correction d'une transmission, 5 relève orale, 6 appel de la famille,
//           7 appel à une famille, 8 signalement, 9 entretien et argumentation.
// La k-ième production de chaque banque suit le même profil d'apprenant :
//   0 aide à domicile · 1 AES en EHPAD · 2 aide-soignant·e · 3 agent·e de service · 4 auxiliaire de vie
//   5 secrétaire médico-social·e · 6 garde d'enfants · 7 personne en recherche d'emploi dans le secteur
// ---------------------------------------------------------------------------
/** Productions de référence (avant les erreurs propres au stagiaire), exportées pour les tests. */
export const FLE6674_PRODUCTIONS_BASE: readonly (readonly string[])[] = [
  // 0 — Planning et fiche de liaison
  [
    "Joseph va deux fois chez M. Benali : de 8h à 9h pour le lever, la toilette et le petit déjeuner, et de 10h30 à 11h30 pour aider a préparer le repas sans sucre. PDJ c'est petit déjeuner, ttt traitement, IDE l'infirmière, RAS rien à signaler, logt logement. Le pilulier c'est l'infirmière qui prépare, Joseph il vérifie seulement. La fille vient vers 11h. Pour le taxi, il appelle son responsable.",
    "Il y a deux interventions chez M. Benali, à 8h et à 10h30. J'ai compris que le pilulier est préparé par l'IDE, donc Joseph ne touche pas les médicaments, il regarde si monsieur a pris. Dans la fiche de liaison, monsieur a refusé le dîner : il faut surveiller ce qu'il mange et noter combien il boit. Si le taxi est en retard, j'appelle la compagnie et je préviens le kiné.",
    "Mardi Joseph intervient deux fois chez M. Benali. Le matin c'est aide au lever + toilette et vérifier le traitement, à 10h30 c'est le repas pour diabétique. Les abréviations : petit déjeuner, traitement, infirmier diplômé d'État, rien à signaler, logement. La fille passe à 11h pendant le repas. Pour Mme Diallo, je téléphone au responsable de secteur car c'est pas à moi de changer le rendez-vous.",
    "Dans le planning je vois M. Benali à 8h-9h et 10h30-11h30. Les tâches sont la toilette, le petit déjeuner et le repas sans sucre ajouté. RAS veut dire rien à signaler. L'infirmière prépare le pilulier, l'aide à domicile vérifie et elle alerte si il y a un oubli. Je dois noter la quantité d'eau. Pour le taxi je préviens mon responsable.",
    "Joseph fait deux passages chez monsieur Benali. Il doit vérifier la prise du traitement mais pas préparer les médicaments, c'est l'IDE. Hier soir monsieur n'a pas mangé, alors je fais attention au repas et je note l'eau. Sa fille vient à 11h. Quand le taxi est pas là à 13h45, je téléphone à la compagnie de taxi et à mon responsable.",
    "Réponses : 1) 2 fois, 8h-9h et 10h30-11h30. 2) PDJ = petit déjeuner, ttt = traitement, IDE = infirmière, RAS = rien à signaler, logt = logement. 3) L'IDE prépare le pilulier ; Joseph vérifie et note. 4) Refus du dîner, visite de la fille vers 11h, noter les boissons. 5) Il appelle le taxi et prévient le cabinet de kiné et son responsable.",
    "Chez M. Benali, Joseph vient le matin pour le lever et la toilette et après pour le repas. Le régime est diabétique, donc pas de sucre ajouter. Je connaissais RAS mais pas ttt et logt. Joseph il ne donne pas les médicaments, il vérifie le pilulier de l'infirmière. Si le taxi ne vient pas, il ne doit pas conduire madame lui-même, il appelle son bureau.",
    "Deux interventions : 8h00-9h00 et 10h30-11h30. Les mots abrégés : petit déjeuner, traitement, infirmier(ère) diplômé(e) d'État, rien à signaler, logement. Le pilulier est préparé par l'IDE. La fiche dit que monsieur a refusé le dîner et que sa fille passera à 11h. Pour le retard du taxi, je contacte mon responsable et le kiné pour dire que madame sera en retard.",
  ],
  // 1 — Protocole chute
  [
    "Le protocole est pour prévenir les chutes des résidents, pour les AS, AES, ASH et IDE. Le soir on met la sonnette, les lunettes et le déambulateur près du lit, et la veilleuse si la personne veut. Amina doit sécuriser, rassurer et appeler l'infirmière ; elle ne doit pas relever madame toute seule. C'est le cadre ou l'IDE qui appelle la famille. Amina remplit la fiche de chute dans le logiciel avant la fin du service.",
    "Objectif : éviter les chutes. Le soir : sonnette à côté, lunettes, canne ou déambulateur, veilleuse. Pour Mme Lefèvre : d'abord je reste avec elle et je la couvre, je la rassure, j'appelle l'infirmière d'astreinte. Je ne la relève pas seule. La famille c'est pas moi qui appelle. Je remplis la déclaration de chute avant de partir.",
    "Le personnel concerné c'est les aides-soignants, les AES, les ASH et les infirmières. Les trois actions du soir : sonnette, lunettes et aide technique à portée de main. Amina doit appeler l'IDE et rassurer la résidente, jamais relever seule. Ensuite elle doit remplir la fiche dans le logiciel de soins avant la fin de son service.",
    "Ce protocole sert pour que les résidents tombent moins. Je dois laisser la sonnette proche et la veilleuse allumée si madame veut. Quand je trouve madame par terre, je la laisse pas seule, je parle doucement et j'appelle l'infirmière. Je relève pas seule parce que c'est dangereux. Le cadre informe la famille. J'écris la fiche de chute.",
    "Le protocole explique quoi faire pour prévenir les chutes et après une chute. Le soir il faut la sonnette, les lunettes, le déambulateur et une veilleuse. Ordre : sécuriser, rassurer, appeler l'IDE. Interdit : relever seule. Famille : cadre de santé ou IDE. Écrit : fiche de déclaration de chute, logiciel de soins, avant la fin du service.",
    "Je comprends que tout le personnel soignant est concerné. Pour prévenir : les objets importants à portée de main et la lumière. Amina sécurise madame, elle la rassure et elle appelle Mme Royer, l'infirmière. Elle doit pas la relever seule. L'infirmière ou le cadre téléphone à la famille. Amina doit remplir la fiche de chute aujourd'hui dans l'ordinateur.",
    "Objectif du protocole : la prévention des chutes. Le soir : vérifier sonnette, lunettes, canne. Après la chute : ne pas relever seul, appeler l'infirmière, rassurer la dame. Je pense qu'il faut aussi regarder si elle a mal. Le cadre ou l'IDE appelle la famille. Fiche de chute dans le logiciel avant la fin du service.",
    "Le protocole est pour les soignants de la résidence. Il dit de mettre la sonnette et les lunettes près du lit et la veilleuse. Si une personne est tombée, on sécurise, on rassure et on appelle l'IDE ou l'IDE d'astreinte, on ne relève jamais seul. La famille est informée par le cadre. Il faut remplir la fiche de déclaration de chute dans le logiciel avant la fin du service.",
  ],
  // 2 — Transmission ciblée
  [
    "Cette transmission n'est pas bonne : « elle est toujours comme ça » c'est un jugement, « elle veut pas » c'est familier, il manque l'heure et ce qu'on a fait. Ma transmission : 08/02 – 6h10 – Cible : chute. Données : Mme Lefèvre trouvée assise par terre près de son lit, elle voulait aller aux toilettes sans sonner, douleur au poignet droit 4/10. Actions : sécurisée, rassurée, infirmière appelée, relevée à 6h25 avec Mme Royer, glace, fiche de chute remplie. Résultat : calme au lit. À surveiller : poignet. Amina, AES.",
    "Problèmes : pas d'heure, des jugements, « je pense » c'est pas un fait. Ma transmission : 6h10, chute. Madame Lefèvre était assise par terre à côté du lit. Elle a dit qu'elle voulait aller aux toilettes. Elle a mal au poignet droit (4/10). J'ai appelé l'infirmière, elle a examiné et on a relevé madame a 6h25. Glace sur le poignet. Fiche remplie. À surveiller : douleur et gonflement du poignet, rappeler la sonnette.",
    "Le collègue écrit son avis et pas les faits. Cible : chute de Mme Lefèvre. D : 6h10, assise au sol près du lit, voulait aller aux toilettes sans sonner, douleur poignet droit 4/10. A : sécurisation, réassurance, appel IDE Mme Royer, examen, relevée à 6h25 par l'IDE et moi, glace. R : installée au lit, calme. À surveiller : poignet droit. Amina.",
    "Erreurs : jugement, langage familier, pas d'heure, pas de signature. Ma version : Le 08/02 à 6h10, j'ai trouvé Mme Lefèvre assise par terre dans la chambre. Elle m'a dit : « je voulais aller aux toilettes ». Douleur au poignet droit à 4 sur 10. J'ai appelé l'infirmière qui a examiné madame, nous l'avons relevée à 6h25. J'ai mis de la glace. La fiche de chute est faite. Résultat : madame est calme. À surveiller : poignet.",
    "La transmission du collègue est trop courte et pas professionnelle. Je propose : Cible chute. Données : 6h10, résidente au sol, assise, près du lit, pas de sonnette, douleur poignet droit 4/10. Actions : je reste avec elle, je la rassure, j'appelle Mme Royer, relevée à 6h25 à deux, glace, fiche de chute. Résultats : au lit, calme. À surveiller pour l'équipe de jour : douleur, gonflement du poignet, radio si demandé par l'infirmière.",
    "Il y a un jugement (« elle veut pas écouter ») et une interprétation (« elle va bien je pense »). 08/02, 6h10, cible : chute. Mme Lefèvre est tombée, elle était assise au sol près de son lit, elle voulait aller seule aux toilettes. Elle dit qu'elle a mal au poignet droit, 4/10. Actions : sécurisation, appel de l'infirmière, examen, relevée à 6h25. Résultats : installée et calme. Surveiller le poignet et proposer la sonnette. Amina AES.",
    "Pas de date, pas d'heure, des mots familier et un avis personnel. Transmission ciblée : 6h10 – chute. Données : trouvée assise par terre, voulait aller aux toilettes, douleur poignet droit 4 sur 10. Actions : rassurée, infirmière prévenue, relevée à 6h25 avec l'infirmière, glace, fiche faite. Résultats : au lit, plus calme. À surveiller : poignet.",
    "Dans la première transmission on ne sait pas quand et comment. Ma transmission : Cible : chute. Données : le 8 février à 6h10, Mme Lefèvre assise par terre près de son lit ; dit qu'elle voulait aller aux toilettes sans sonner ; douleur au poignet droit évaluée à 4/10. Actions : sécurisée et rassurée, appel de l'infirmière, relevée à 6h25 par l'infirmière et l'AES, glace. Résultats : installée au lit. À surveiller : poignet, sonnette. Signé Amina.",
  ],
  // 3 — Cahier de liaison et rendez-vous
  [
    "Cahier de liaison : mardi 09/02, 8h-9h, Joseph. M. Benali a mangé tout le petit déjeuner et il a bu deux verres d'eau. Il a refusé la douche, toilette au lavabo acceptée. Il dit qu'il a mal aux pieds : j'ai prévenu mon responsable pour l'infirmière. Message : Bonjour Madame Benali, je suis Joseph, l'aide à domicile de votre père. Le rendez-vous chez le pédicure de jeudi 11 février à 10h n'est pas possible. Le cabinet propose vendredi 12 février à 14h30. Pouvez-vous me confirmer si c'est d'accord pour vous ? Merci beaucoup. Cordialement, Joseph. Je n'écris pas de jugement ni de diagnostic.",
    "09/02 – Joseph – M. Benali a pris son petit déjeuner en entier, 2 verres d'eau. Douche refusée, toilette au lavabo. Douleur aux pieds signalée à mon responsable. Message à Mme Benali : Bonjour Madame, je vous écris pour le rendez-vous de votre père chez le podologue. Jeudi 11 à 10h ce n'est plus possible, le cabinet propose le vendredi 12 février à 14h30. Votre père est d'accord. Pourriez-vous confirmer, s'il vous plaît ? Bonne journée, Joseph. Dans le cahier je n'écris pas les informations médicales secrètes.",
    "Cahier : aujourd'hui monsieur a bien mangé au petit déjeuner et il a bu 2 verres. Pas de douche, il a voulu une toilette au lavabo. Il a mal aux pieds, j'ai informé le bureau. Joseph. Message : Bonjour Madame Benali, le rendez-vous chez le pédicure-podologue du jeudi 11 février 10h est déplacé. Nouvelle proposition : vendredi 12 février 14h30. Merci de me dire si cet horaire est bon pour vous, sinon vous pouvez appeler le cabinet. Cordialement. Je ne mets pas mon avis sur la famille.",
    "Mardi 9 février, intervention 8h-9h : petit déjeuner pris complètement, deux verres d'eau. Refus de la douche, toilette au lavabo. Monsieur dit « j'ai mal aux pieds » : transmis au responsable. Joseph. Bonjour Madame, je suis Joseph de Domicile Services Est. Je dois changer le rendez-vous de votre père chez le pédicure parce que jeudi je suis en formation. Le cabinet propose vendredi 12 février à 14h30. Est-ce que vous pouvez confirmer ? Merci et bonne journée. Je n'écris pas « il est difficile » ou un diagnostic.",
    "Cahier de liaison 09/02 : M. Benali a mangé tout son petit déjeuner, il a bu 2 verres d'eau, il a refusé la douche mais il a accepté la toilette au lavabo. Il a dit qu'il avait mal aux pieds, j'ai prévenu mon responsable. Message : Bonjour Madame Benali. Le rendez-vous du jeudi 11 février à 10 heures chez le pédicure est annulé. On vous propose le vendredi 12 février à 14 heures 30. Votre père est d'accord. Merci de me confirmer. Cordialement, Joseph, aide à domicile. Pas d'informations confidentielles dans le cahier.",
    "Joseph 9/02 : petit déjeuner complet, eau 2 verres, toilette lavabo (douche refusée), douleur pieds → responsable informé. Message pour la fille : Bonjour Madame, le rendez-vous de votre papa chez le pédicure-podologue jeudi à 10h ne peut pas être maintenu. Le cabinet a proposé vendredi 12 février à 14h30. Pouvez-vous me dire si ça vous va ou appeler directement le cabinet ? Merci. Cordialement. Je ne mets pas d'abréviations difficiles pour la famille.",
    "Dans le cahier : Le mardi 9 février, M. Benali a pris tout son petit déjeuner. Il a bu deux verres d'eau. Il n'a pas voulu la douche, il a fait une toilette au lavabo. Il a mal aux pieds, j'ai informé mon responsable. Message : Bonjour Madame Benali, je me permets de vous écrire car le rendez-vous chez le pédicure du jeudi 11 février à 10h est impossible. Le cabinet propose le vendredi 12 février à 14h30. Merci de bien vouloir me confirmer. Cordialement, Joseph. Je n'écris pas de diagnostic, je ne suis pas infirmier.",
    "Cahier de liaison : 9 février, 8h-9h. Petit déjeuner pris entièrement, deux verres d'eau. Refus de douche, toilette au lavabo faite. Douleur aux pieds dite par monsieur : information donnée au responsable. Joseph. Message : Bonjour Madame, je suis l'aide à domicile de M. Benali. Le rendez-vous du jeudi 11 à 10h chez le podologue est changé au vendredi 12 février à 14h30, si vous êtes d'accord. Votre père a accepté. Je vous remercie de me répondre. Bien cordialement. Je n'écris pas de critique sur la famille.",
  ],
  // 4 — Correction d'une transmission
  [
    "Erreurs : « a 8h » → « à 8h », « fatiguer » → « fatigué », « il a pas voulu » → « il n'a pas voulu », « je lui ai aidé » → « je l'ai aidé », « a téléphoner » → « a téléphoné », « mangé que » → « n'a mangé que », « moitier » → « moitié », « un verre de l'eau » → « un verre d'eau ». Réécriture : Je suis arrivé chez M. Benali à 8h. Il était fatigué et il n'a pas voulu se lever. Je l'ai aidé pour la toilette. Sa fille a téléphoné, je lui ai dit que son père était fatigué. Il n'a mangé que la moitié du repas et il a bu un verre d'eau. On dit « je l'ai aidé » parce que aider quelqu'un, sans « à ».",
    "J'ai corrigé : à 8h, fatigué, il n'a pas voulu, je l'ai aidé, a téléphoné, il n'a mangé que, moitié, un verre d'eau, parti à 9h. Ma transmission : 08/02 – Arrivée à 8h chez M. Benali. Il était fatigué, il n'a pas voulu se lever tout de suite. Je l'ai aidé pour sa toilette. Sa fille a appelé : je lui ai dit que son père était fatigué. Il a mangé seulement la moitié du petit déjeuner, un verre d'eau bu. Départ à 9h, clés dans la boîte à clés. « Lui » c'est pour les verbes avec « à » comme dire à.",
    "Les fautes : a/à, fatiguer/fatigué, la négation sans « ne », lui/l', téléphoner/téléphoné, moitier, verre de l'eau. Version correcte : Hier je suis arrivé à 8h chez M. Benali. Il était fatigué et il n'a pas voulu se lever. Je l'ai aidé à faire sa toilette. Sa fille a téléphoné et je lui ai dit qu'il était fatigué. Il n'a mangé que la moitié de son repas et il a bu un verre d'eau. Je suis parti à 9h. Explication : « aider » a un COD, donc « le » ; « lui » c'est un COI.",
    "1) Corrections : à 8h ; fatigué ; n'a pas voulu ; je l'ai aidé ; a téléphoné ; il n'a mangé que ; moitié ; un verre d'eau ; à 9h. 2) Le 08/02, je suis arrivé à 8h. M. Benali était fatigué, il n'a pas voulu se lever. Je l'ai aidé pour la toilette. Sa fille a téléphoné, je lui ai expliqué que son père était fatigué. Il n'a mangé que la moitié du repas et il a bu un verre d'eau. J'ai fermé la porte et j'ai mis les clés dans la boîte. 3) On aide quelqu'un : COD, donc « l' ».",
    "Je trouve 9 erreurs : a → à (2 fois), fatiguer, il a pas, je lui ai aidé, a téléphoner, il a mangé que, moitier, de l'eau. Réécriture : Je suis arrivé chez M. Benali à 8h. Il était fatigué, il n'a pas voulu se lever. Je l'ai aidé pour la toilette. Sa fille a téléphoné : je lui ai dit que son père était fatigué. Il n'a mangé que la moitié du repas, il a bu un verre d'eau. Je suis parti à 9h. « Je lui ai aidé » c'est faux parce que le verbe aider est direct.",
    "Erreurs corrigées : à, fatigué, n'a pas voulu, l'ai aidé, téléphoné, n'a mangé que, moitié, verre d'eau. J'ai aussi enlevé « il va bien », ce n'est pas un fait. Transmission : 8h – M. Benali fatigué, il n'a pas voulu se lever. Aide à la toilette. Appel de sa fille, informée de la fatigue. A mangé la moitié du repas, bu un verre d'eau. Départ 9h, clés remises dans la boîte à clés. Joseph. « Je l'ai aidé » : aider + COD ; « je lui ai dit » : dire à + COI.",
    "Ma correction : « je suis arrivé à 8h », « il était fatigué », « il n'a pas voulu », « je l'ai aidé », « sa fille a téléphoné », « il n'a mangé que la moitié », « un verre d'eau », « je suis parti à 9h ». Nouvelle transmission : Je suis arrivé à 8h. M. Benali était fatigué et il n'a pas voulu se lever. Je l'ai aidé pour la toilette. Sa fille a téléphoné, je lui ai dit qu'il était fatigué. Il n'a mangé que la moitié du repas et a bu un verre d'eau. On met « l' » car on dit aider quelqu'un.",
    "Corrections : à 8h, fatigué, il n'a pas voulu, je l'ai aidé, elle a téléphoné, il n'a mangé que, la moitié, un verre d'eau, à 9h, et « avec les clés dans la boîte » pas clair. Ma version : M. Benali était fatigué à mon arrivée à 8h et il n'a pas voulu se lever tout de suite. Je l'ai aidé pour sa toilette. Sa fille a téléphoné ; je lui ai dit que son père était fatigué. Il n'a mangé que la moitié du repas et il a bu un verre d'eau. Je suis parti à 9h, clés remises dans la boîte à clés. Aider = verbe direct.",
  ],
  // 5 — Relève orale
  [
    "Mes notes : ch. 12 Mme Lefèvre – chute 6h10, poignet droit douloureux, radio demain 9h30, ambulance 9h, boire toutes les heures + noter, nièce vers 17h. Ch. 8 M. Durand – sorti de l'hôpital hier, fauteuil, pas marcher seul. Réunion projet personnalisé jeudi 14h en visio avec la psychologue. Pour faire répéter : « Pardon, vous pouvez répéter l'heure de l'ambulance ? »",
    "Chambre 12 : chute ce matin, mal au poignet, radio demain 9h30 et ambulance à 9h. Proposer à boire chaque heure et noter. La nièce vient à 17h. Chambre 8 : il reste au fauteuil, il ne marche pas seul. Jeudi 14h réunion en visio avec Mme Colin. Je dis : « Si j'ai bien compris, l'ambulance passe à 9h, c'est bien ça ? »",
    "J'ai noté dans ma grille : Lefèvre / chute 6h10 + poignet / radio demain 9h30, ambulance 9h / boire toutes les heures, noter / nièce 17h. Durand / retour hôpital hier / fauteuil, pas de marche seul. Réunion PP jeudi 14h visio. J'ai pas compris le nom de la psychologue, je demande : « Excusez-moi, quel est le nom de la psychologue ? »",
    "L'ambulance part à 9h pour la radio du poignet à 9h30. Pour Mme Lefèvre cet après-midi : proposer à boire toutes les heures, noter, surveiller le poignet, accueillir la nièce à 17h. M. Durand ne doit pas marcher seul. La réunion est jeudi à 14h en visio. Pour vérifier je dis : « Vous pouvez répéter, s'il vous plaît, la radio c'est à quelle heure ? »",
    "Notes : 12 – Mme L. – chute 6h10, poignet D, radio dem. 9h30 (ambulance 9h), hydratation 1/heure + noter, visite nièce ~17h. 8 – M. D. – sorti hôpital hier, au fauteuil, pas de marche seul. Jeudi 14h réunion projet personnalisé en visio avec psy. Question : « Excusez-moi, je n'ai pas bien entendu, la réunion est jeudi ou vendredi ? »",
    "Pour la chambre 12 il faut donner à boire toutes les heures et écrire combien. Demain l'ambulance vient à 9h, la radio est à 9h30. Sa nièce passe vers 17h. Pour la chambre 8, monsieur reste au fauteuil cet après-midi, interdit de marcher seul. Réunion jeudi 14h en visioconférence. Je demande : « Pouvez-vous parler plus lentement s'il vous plaît ? »",
    "Grille : Mme Lefèvre – chute + poignet – boire chaque heure, noter – 17h nièce – demain 9h ambulance, 9h30 radio. M. Durand – sortie hôpital – fauteuil, pas de marche seul – cet après-midi. Réunion – jeudi 14h – visio – Mme Colin. Phrase : « Si j'ai bien compris, M. Durand reste au fauteuil tout l'après-midi ? »",
    "J'ai compris que Mme Lefèvre a chuté à 6h10 et qu'elle a une radio demain à 9h30, l'ambulance passe a 9h. L'équipe doit proposer à boire toutes les heures et noter, et accueillir la nièce. M. Durand est rentré hier de l'hôpital, il doit rester au fauteuil. La réunion de projet personnalisé de Mme Lefèvre est jeudi à 14h en visio. Je demande : « Excusez-moi, vous pouvez répéter le numéro de chambre ? »",
  ],
  // 6 — Appel de la famille
  [
    "C'est Mme Nadia Benali, la fille de M. Rachid Benali. Elle appelle pour deux choses : son père a mal aux pieds depuis 3 jours avec une petite plaie au talon gauche, et elle demande une intervention le mercredi pour les courses car elle part du 15 au 19. La plaie c'est urgent car il est diabétique, je transmets au responsable pour l'infirmière. Rappeler au 06 12 34 56 78 après 18h. Message : appel de Mme Benali, plaie talon gauche à signaler à l'IDE, absence du 15 au 19, demande courses mercredi 17, rappeler après 18h.",
    "La fille de M. Benali a appelé. 1) Douleur aux pieds et une plaie au talon gauche. 2) Elle n'est pas là du lundi 15 au vendredi 19 et veut une intervention en plus mercredi pour les courses. La santé : je dis au responsable de secteur tout de suite pour que l'infirmière soit informée. Numéro : 06 12 34 56 78, après 18 heures. Mon message : « Urgent : M. Benali, plaie au talon gauche (dit sa fille). Demande d'intervention courses le 17/02. Rappeler Mme Benali au 06 12 34 56 78 après 18h. »",
    "Appel de Nadia Benali pour son père. Elle signale une plaie au talon et des douleurs aux pieds depuis trois jours, elle ne sait pas si l'infirmière sait. Elle part la semaine prochaine du 15 au 19 février, elle demande une intervention le mercredi. Je dois transmettre en priorité la plaie, parce que monsieur est diabétique. Rappel : 06 12 34 56 78 après 18h. Message laissé au responsable avec l'heure de l'appel.",
    "Qui : Mme Benali, la fille. Pour qui : M. Benali. Raisons : santé (plaie talon gauche) et organisation (courses le mercredi 17 pendant son absence du 15 au 19). Priorité : la plaie, transmise au responsable pour l'infirmière, je ne soigne pas moi-même. Téléphone : 06.12.34.56.78, rappeler plutôt après 18h. J'ai écrit : « Appel 10h20, Mme Benali. Plaie au talon gauche de son père depuis ce matin, douleurs depuis 3 jours. Demande intervention courses mercredi 17. »",
    "La personne qui appelle est la fille de monsieur Benali. Elle dit que son père a mal aux pieds et il a une petite plaie au talon. Elle part du 15 au 19 et demande d'ajouter les courses le mercredi. J'ai noté le numéro : 06 12 34 56 78, rappeler après 18h. J'ai dit : « Si j'ai bien compris, vous êtes absente du 15 au 19 février ? » Je laisse le message au responsable et je signale la plaie en premier.",
    "Notes de l'appel : Nadia Benali (fille) – père : mal aux pieds 3 jours + plaie talon G – infirmière au courant ? – absente lun 15 → ven 19 – ajouter intervention mercredi (courses) – tel 06 12 34 56 78 après 18h. Je transmets la plaie à mon responsable tout de suite pour l'IDE, parce que pour un diabétique une plaie au pied c'est important.",
    "Mme Benali a téléphoné. Son père a une plaie au talon gauche et il a mal aux pieds. Elle demande aussi une aide pour les courses le mercredi de la semaine prochaine, elle est en vacances du 15 au 19. Je dois prévenir le responsable pour l'infirmière. Je dois rappeler au 06 12 34 56 78 après 18 heures. Message : Bonjour, appel de la fille de M. Benali à propos d'une plaie au pied et d'une demande de courses, merci de la rappeler.",
    "C'est un appel de Mme Nadia Benali. Deux demandes : informer l'infirmière de la plaie au talon gauche de son père, et ajouter une intervention mercredi 17 pour les courses parce qu'elle est absente du 15 au 19 février. La plaie c'est le plus important, je transmets maintenant au responsable de secteur. Numéro de rappel : 06 12 34 56 78, après 18h. J'ai relu le numéro à la dame pour vérifier.",
  ],
  // 7 — Appel à une famille
  [
    "Préparation : « Bonjour Madame, je suis Amina, accompagnante éducative et sociale à la Résidence Les Glycines. Je vous appelle de la part de M. Garnier pour le projet personnalisé de votre tante. » Questions : « Vous préférez jeudi 14h en visio ou vendredi 10h à la résidence ? » « Votre tante aimerait des photos ou des objets dans sa chambre ? » Si elle demande des détails médicaux : « Je comprends, c'est l'infirmière ou M. Garnier qui va vous répondre, je transmets. » Répondeur : mon nom, la résidence, la raison, le numéro pour rappeler.",
    "Je dis bonjour, mon prénom et ma fonction, et pourquoi j'appelle. Je propose les deux dates et je répète la date choisie : « Donc vendredi 10h à la résidence, c'est bien ça ? » Je demande pour les photos et les objets personnels. Pour les questions médicales, je dis que je ne peux pas répondre et que le cadre va la rappeler aujourd'hui. Message répondeur : « Bonjour Madame, Amina de la Résidence Les Glycines, merci de nous rappeler au sujet du projet personnalisé de Mme Lefèvre. »",
    "Bonjour Madame, ici Amina, je suis AES aux Glycines. Est-ce que vous avez cinq minutes ? Je vous appelle pour fixer le rendez-vous du projet personnalisé de Mme Lefèvre : jeudi à 14h en visio ou vendredi à 10h sur place ? Aussi, votre tante aime avoir des photos de famille ? Si la nièce demande comment va le poignet, je réponds : « Je vais demander à l'infirmière de vous rappeler. » Je laisse un message court si elle ne répond pas.",
    "Mon appel : je me présente, j'explique l'objet, je donne les 2 choix, je reformule la réponse, je demande les objets et les photos, je remercie. Pour les détails médicaux je dis poliment que ce n'est pas mon rôle, je transmets à M. Garnier. Répondeur : « Bonjour, je suis Amina, de la Résidence Les Glycines, je vous appelle pour le projet personnalisé de votre tante, vous pouvez rappeler la résidence entre 9h et 17h. Merci, au revoir. »",
    "« Bonjour Madame, Amina, de la Résidence Les Glycines. Je vous appelle de la part du cadre de santé. Nous voulons faire la réunion du projet personnalisé de Mme Lefèvre. Quelle date vous préférez ? » Je confirme la date et j'écris dans les transmissions. Je demande si sa tante voudrait des objets personnels. Pour la chute je dis que M. Garnier a déjà informé la famille et l'infirmière peut lui donner les détails.",
    "Avant l'appel je prépare une fiche : présentation, objet, deux dates, question sur les photos. Pendant l'appel je parle lentement et je vérifie : « Si j'ai bien compris, vous venez vendredi à 10 heures ? » Si la nièce veut savoir pour la radio, je réponds : « Je comprends votre inquiétude, l'infirmière vous rappelle aujourd'hui. » Sur le répondeur je dis mon nom, la structure et le numéro de la résidence.",
    "Bonjour Madame, je suis Amina, je travaille à la résidence de votre tante. Je vous appelle pour un rendez-vous. Le projet personnalisé c'est jeudi 14h en visio ou vendredi 10h ici. Et elle aime quoi dans sa chambre, des photos ? Pour la santé, c'est l'infirmière qui vous explique, je ne peux pas dire. Message si pas de réponse : « Bonjour, Résidence Les Glycines, merci de rappeler M. Garnier ou moi-même. »",
    "Je me présente avec ma fonction et la résidence, je dis que j'appelle de la part de M. Garnier. Je propose jeudi 14h en visio ou vendredi 10h sur place. Je reformule la réponse et je remercie. Je demande les photos et les objets qui font plaisir à Mme Lefèvre. Pour les informations médicales, je respecte le secret : je transmets la demande au cadre qui rappelle. Message sur répondeur avec mon nom, l'objet et le numéro, sans parler de la chute.",
  ],
  // 8 — Signalement
  [
    "Faits : le frigo est presque vide, il a les mêmes vêtements qu'hier, il a un bleu sur l'avant-bras. Paroles : « je ne veux pas en parler ». Il semble avoir peur quand on parle du voisin. Hypothèses : négligence ou maltraitance, mais je n'écris pas ça comme un fait. Je préviens mon responsable de secteur le jour même, au téléphone et après par écrit. Le numéro national c'est le 3977.",
    "Ce que j'ai vu : réfrigérateur presque vide, vêtements de la veille, bleu à l'avant-bras. Ce qu'il a dit : « je ne veux pas en parler ». Ce que je pense : peut-être un problème avec le voisin, c'est une hypothèse. J'appelle mon responsable tout de suite : « Bonjour, c'est Joseph, je suis inquiet pour M. Benali, j'ai constaté… ». Ensuite j'écris un signalement avec la date et l'heure, sans accuser le voisin. 3977.",
    "Je fais trois colonnes : faits, paroles, hypothèses. Faits : frigo vide, mêmes habits, bleu. Paroles : « je ne veux pas en parler ». Hypothèses : il a peur du voisin ? Je ne fais pas l'enquête moi-même. Je téléphone à ma responsable aujourd'hui et je fais un écrit : 09/02, 8h, chez M. Benali, j'ai constaté… responsable informée à 8h30. Le numéro pour la maltraitance est le 3977.",
    "Compte rendu oral : « Bonjour, c'est Joseph. Je suis chez M. Benali. Ce matin, j'ai vu que le réfrigérateur était presque vide, qu'il portait les mêmes vêtements que hier et qu'il avait un bleu sur l'avant-bras. Il m'a dit : « je ne veux pas en parler ». Je suis inquiet. Qu'est-ce que je dois faire ? » Écrit : date, heure, faits, paroles entre guillemets, responsable informé, signature. Pas de nom accusé. 3977.",
    "Les faits observés sont le frigo, les vêtements et le bleu. La parole de monsieur est « je ne veux pas en parler ». Le reste ce sont des suppositions. Je dois parler à mon responsable le jour même, pas attendre la fin de la tournée. J'écris un signalement interne neutre : je ne dis pas « le voisin le frappe ». Le numéro national contre la maltraitance des personnes âgées est le 3977.",
    "Faits : 8h, frigo presque vide ; même tenue que la veille ; hématome à l'avant-bras. Paroles : « je ne veux pas en parler ». Comportement : il paraît avoir peur quand on parle du voisin. J'appelle ma responsable pendant l'intervention, puis j'envoie l'écrit. Signalement : « Le 09/02 à 8h, au domicile de M. Benali, j'ai constaté… Il a dit : « … ». J'ai informé ma responsable à 8h20. Joseph. » 3977.",
    "Je distingue : ce que je vois (frigo, vêtements, bleu), ce qu'il dit (« je ne veux pas en parler ») et ce que j'imagine (maltraitance ?). C'est à mon responsable que je parle, aujourd'hui, par téléphone. Je ne pose pas beaucoup des questions à monsieur et je n'accuse personne. Mon écrit est factuel avec la date et l'heure. Il existe le 3977 pour la maltraitance des personnes âgées et des adultes handicapés.",
    "Faits observés, paroles et hypothèses sont différents : faits = frigo presque vide, mêmes vêtements, bleu sur l'avant-bras ; paroles = « je ne veux pas en parler » ; hypothèses = négligence, peur du voisin. Je préviens le responsable de secteur immédiatement par téléphone, puis j'écris le signalement interne. Je reste neutre et je garde le secret. Numéro national : 3977.",
  ],
  // 9 — Entretien et argumentation
  [
    "Questions : « À quelle heure vous préférez la toilette ? », « Qu'est-ce qui vous gêne le plus, le froid ou d'être vue ? », « Avant, chez vous, vous preniez un bain ou une douche ? », « Vous préférez une femme pour vous aider ? », « Vous voulez laver une partie seule ? ». Arguments : vous serez plus à l'aise, c'est bon pour la peau, votre nièce vient. Propositions : chauffer la salle de bains, garder une serviette sur les épaules. Si elle refuse encore, je respecte, je propose plus tard ou au lavabo, je note et j'informe l'infirmière.",
    "Je commence par écouter : « Je comprends, vous avez froid et c'est gênant. » Je demande : « Vous préférez le matin ou l'après-midi ? », « Est-ce que je peux chauffer la salle de bains avant ? ». Mes arguments : être fraîche, protéger la peau, se sentir bien pour la visite. Je propose aussi une toilette au lavabo. Si elle dit non, c'est son droit, je le note dans les transmissions et l'équipe cherche une autre solution.",
    "Section A : je pose des questions ouvertes et fermées sur ses habitudes, l'heure, la température, si elle veut une femme. Section B : je reformule (« si je comprends bien, c'est le froid qui vous dérange ») et je propose deux choix pour qu'elle décide. Je dis « Est-ce que vous seriez d'accord si… ». Je ne force jamais. Si elle refuse, je respecte son choix, je note et j'en parle à l'infirmière.",
    "« Madame Lefèvre, qu'est-ce qui vous dérange dans la douche ? » « Vous aviez quelles habitudes chez vous ? » « Vous voulez qu'on attende cet après-midi quand il fait plus chaud ? » Je propose de fermer la porte, de mettre une serviette, de la laisser faire seule le visage et le haut du corps. J'explique que la douche aide à se sentir bien. À la fin, si elle refuse, je dis d'accord, je propose une toilette au lavabo et je fais une transmission.",
    "J'ai préparé cinq questions : heure préférée, ce qui gêne, bain ou douche avant, aide d'une femme, gestes qu'elle veut faire seule. Trois arguments : confort, peau, visite de la nièce. Deux propositions : salle de bains chauffée et serviette, ou toilette au lavabo. Je vouvoie et je parle calmement. Si elle refuse encore, c'est son droit selon la loi, je le respecte et je préviens l'équipe.",
    "Je dis : « Je comprends que vous ayez froid, et je respecte votre pudeur. » Ensuite je demande ce qu'elle préfère et je propose : « Qu'est-ce que vous pensez si on chauffe la salle de bains et vous gardez une serviette ? » Je donne une raison : « Vous serez plus à l'aise pour la visite de votre nièce. » Si elle refuse, je ne fais pas la douche, je propose demain ou au lavabo et je note dans les transmissions.",
    "Questions : « Vous dormez bien ? Vous avez froid le matin ? », « Vous voulez la douche à quelle heure ? », « Une femme pour vous aider, ça vous va ? ». Arguments et propositions : chauffer avant, serviette, faire doucement, la laisser décider. Je ne dis pas « c'est obligatoire ». Si elle refuse encore, je respecte, je note et je demande l'avis de l'infirmière pour trouver une solution avec l'équipe.",
    "Pour l'entretien, je m'assois à côté d'elle et je pose des questions : « Qu'est-ce qui est le plus difficile pour vous ? », « Vous préférez être aidée par une femme ? », « À quelle heure vous êtes le plus à l'aise ? ». Je propose de chauffer la pièce, de garder une serviette et de faire une partie seule. Mon argument : se sentir propre et bien. Si elle refuse, je respecte son consentement, je propose un autre moment et j'informe l'infirmière.",
  ],
];

const BILANS_PERSONNELS = [
  "Cette mise en situation m'a montré que je dois relire mon texte avant de le donner.",
  "Le plus difficile pour moi c'est le temps : j'écris lentement en français.",
  "Avec la correction de la formatrice j'ai compris une erreur que je fais souvent.",
  "Je vais utiliser cette méthode dès demain dans mon travail.",
  "J'ai appris des mots nouveaux que je vais mettre dans mon glossaire.",
  "Avant j'avais peur de cette situation, maintenant je connais les phrases à dire.",
  "J'ai travaillé avec une autre stagiaire en sous-groupe, ça m'a aidé{e}.",
  "Je dois encore travailler les accords et les accents.",
  "J'ai demandé à la formatrice de répéter une consigne, c'était utile.",
  "Je vais refaire cet exercice sur la plateforme avant la certification.",
  "Je comprends mieux mon rôle et ce que je ne dois pas faire.",
  "Je me sens plus à l'aise pour parler, même si je fais encore des fautes.",
];

/** Banque de la mise en situation à partir de son titre (ou de sa consigne), sinon de son rang. */
function blocExercice(contexte: string, exerciceIdx: number): number {
  const t = contexte || "";
  const num = t.match(/\bExercice\s+(\d{1,2})\b/i);
  if (num) {
    const n = parseInt(num[1], 10);
    if (n >= 1 && n <= FLE6674_PRODUCTIONS_BASE.length) return n - 1;
  }
  if (/entretien|argument|douche/i.test(t)) return 9;
  if (/signal/i.test(t)) return 8;
  if (/appeler la famille|jeu de r[ôo]le/i.test(t)) return 7;
  if (/appel/i.test(t)) return 6;
  if (/rel[èe]ve/i.test(t)) return 5;
  if (/corriger|r[ée][ée]crire/i.test(t)) return 4;
  if (/cahier de liaison|rendez-vous/i.test(t)) return 3;
  if (/transmission/i.test(t)) return 2;
  if (/protocole/i.test(t)) return 1;
  if (/planning/i.test(t)) return 0;
  return ((exerciceIdx % FLE6674_PRODUCTIONS_BASE.length) + FLE6674_PRODUCTIONS_BASE.length) % FLE6674_PRODUCTIONS_BASE.length;
}

export function pickFLE6674ExerciceAnswer(
  intitule: string,
  code: string | undefined,
  exerciceIdx: number,
  stagiaireIdx: number,
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  contexte?: string,
): string | null {
  if (!isFLE6674Formation(intitule, code)) return null;
  // Les QCM sont cochés par le générateur : aucune production rédigée.
  if (/^\s*QCM\b/i.test(contexte || "")) return null;
  const fem = isFeminin(s.civilite, s.prenom);
  const bloc = blocExercice(contexte || "", exerciceIdx);

  // Production tirée par permutation du rang du stagiaire, avec le même décalage pour toutes les
  // banques : un stagiaire garde le même profil d'un exercice à l'autre, et sur un groupe de
  // 8 stagiaires les 8 productions d'un même exercice sont toutes différentes. Une ou deux erreurs
  // typiques tirées du nom s'y ajoutent, puis un bilan personnel qui change d'un exercice à l'autre.
  const pool = FLE6674_PRODUCTIONS_BASE[bloc];
  let production = pool[rang(stagiaireIdx, 3, pool.length)];
  const seed = fle6674Seed(s.nom, s.prenom);
  const nbErreurs = 1 + ((seed + bloc) % 2);
  for (let k = 0; k < nbErreurs; k++) {
    production = appliquerErreur(production, rang(stagiaireIdx + (seed % 97), bloc * 3 + k + 5, ERREURS.length) + k);
  }
  const bilan = BILANS_PERSONNELS[rang(stagiaireIdx, bloc + 11, BILANS_PERSONNELS.length)];
  const entreprise = (s.entreprise || "").trim();
  const contexteEnt = entreprise && entreprise.toLowerCase() !== "entreprise"
    ? `J'ai pensé à des situations de mon travail chez ${entreprise}. `
    : "";
  return accorder(`${contexteEnt}${production} ${bilan}`, fem);
}

// ============================================================
// ÉVALUATION DES BESOINS — réponses humanisées, une par stagiaire
// ============================================================

const BESOINS_DIPLOMES = [
  "Baccalauréat obtenu à l'étranger",
  "Diplôme d'aide-soignant{e} obtenu à l'étranger, non reconnu en France",
  "Aucun diplôme ; expérience d'aide aux personnes âgées dans mon pays d'origine",
  "Titre professionnel Assistant de vie aux familles (en cours)",
  "Diplôme d'État d'accompagnant éducatif et social (DEAES)",
  "Licence obtenue à l'étranger (domaine social)",
  "CAP Accompagnant éducatif petite enfance",
  "Diplôme d'infirmi{/ère} obtenu à l'étranger, en démarche de reconnaissance",
  "Fin d'études secondaires à l'étranger, sans diplôme",
  "Diplôme de secrétariat obtenu à l'étranger",
  "Aucun diplôme ; plusieurs années comme aide à domicile en France",
  "Baccalauréat professionnel obtenu à l'étranger, puis expérience d'agent de service",
];

const BESOINS_HANDICAP = [
  "Non, je n'ai pas de situation de handicap et pas besoin d'adaptation.",
  "Non. Je voudrais recevoir les documents avant la séance pour les lire tranquillement.",
  "Non, aucun handicap. J'ai besoin de pauses régulières devant l'écran.",
  "Non. Je porte des lunettes, je préfère agrandir les documents à l'écran.",
  "Non, pas de handicap déclaré. J'aimerais les sous-titres pendant la visio si c'est possible.",
  "Non. Aucun aménagement nécessaire.",
  "Non, je ne suis pas en situation de handicap. Je sais que je peux contacter le référent handicap.",
  "Non. Je lis lentement en français : j'apprécie d'avoir plus de temps pour les exercices écrits.",
  "Non, aucune situation de handicap. Je préfère parler en petit groupe.",
  "Non. Je voudrais les documents en version imprimable pour écrire dessus.",
];

const BESOINS_DISPOS = [
  "Je suis disponible pour les 3 journées de 7 h à distance ; j'ai un ordinateur, une caméra et un casque.",
  "J'ai posé 3 jours de congé pour suivre la formation en visio, de 9h à 17h.",
  "Je suis disponible pour les 3 journées ; je suivrai la formation depuis chez moi sur ma tablette.",
  "Mon employeur a adapté mon planning pour les 3 journées de formation à distance.",
  "Je suis disponible les 3 jours ; j'ai testé la connexion à la visioconférence avant la formation.",
  "Disponibilité complète pour les 3 journées. J'ai organisé la garde de mes enfants.",
  "Je suis disponible pour les 3 journées en classe virtuelle et je travaillerai sur la plateforme le soir.",
  "Je peux suivre les 3 journées en visio ; je préviendrai la formatrice en cas de problème de connexion.",
  "Je suis disponible : je suis en recherche d'emploi et je suis la formation depuis mon domicile.",
  "Pour les 3 journées de 7 h, je suis disponible ; j'ai un endroit calme pour la visio.",
];

const BESOINS_BUDGET = [
  "Financement par mon compte personnel de formation (CPF) : 2 000 €.",
  "CPF : la formation de 2 000 € est financée par mon compte personnel de formation.",
  "Je mobilise mon CPF pour les 2 000 € de la formation.",
  "Financement CPF (2 000 €), complété si besoin par mes fonds personnels.",
  "Prise en charge par mon compte personnel de formation, 2 000 €.",
  "Financement par France Travail dans le cadre de mon projet de retour à l'emploi (2 000 €).",
];

/** Réponses d'évaluation des besoins propres à la formation RS6674, différentes pour chaque stagiaire. */
export function getFLE6674EvalBesoins(
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  hasEntreprise: boolean,
  idx?: number,
) {
  const seed = fle6674Seed(s.nom, s.prenom);
  const fem = isFeminin(s.civilite, s.prenom);
  const base = baseIndex(idx, s.nom, s.prenom);
  const profil = profilFLE6674(idx, s.nom, s.prenom);
  const pick = (arr: string[], sel: number) => accorder(arr[rang(base, sel, arr.length)], fem);
  const civilite = s.civilite === "Mme" ? "Madame" : s.civilite === "M." ? "Monsieur" : (s.civilite || "Madame");

  return {
    civilite,
    raisonSociale: hasEntreprise ? (s.entreprise as string) : "/",
    attentes: entAccords(profil.attentes, fem),
    missions: entAccords(profil.missions, fem),
    contribution: entAccords(profil.contribution, fem),
    diplome: pick(BESOINS_DIPLOMES, 4),
    objectif: entAccords(profil.objectif, fem),
    budget: hasEntreprise
      ? "Prise en charge par mon employeur (plan de développement des compétences, avec l'OPCO) : 2 000 €."
      : pick(BESOINS_BUDGET, 8),
    projetPro: entAccords(profil.projet, fem),
    handicap: pick(BESOINS_HANDICAP, 6),
    // Les disponibilités suivent le nom du stagiaire : elles sont aussi lues hors de la session
    // (getDisponibilitesAnswer), sans rang, et doivent rester identiques partout.
    disponibilites: accorder(BESOINS_DISPOS[seed % BESOINS_DISPOS.length], fem),
  };
}
