// ---------------------------------------------------------------------------
// « Hygiène et santé professionnelle – 7 h » — moteur de réponses HUMANISÉES
// Formation professionnelle non certifiante : évaluation interne, attestation de fin de formation et
// certificat de réalisation. 7 h sur 1 jour, à distance en classe virtuelle, 1 à 12 salariés
// d'entreprises privées de tous secteurs.
// 100 % statique (aucun appel IA / réseau).
// Chaque stagiaire reçoit des réponses DIFFÉRENTES et cohérentes :
//   • évaluation des besoins : un profil par stagiaire (besoin, objectif, projet, attentes de
//     l'employeur…), puis parcours / diplôme, handicap et disponibilités tirés à part
//   • test de positionnement de DÉBUT (10 questions ouvertes, dans l'ordre des 10 mises en situation, 12 variantes)
//   • test de positionnement de FIN (mêmes thèmes, réponses maîtrisées, 12 variantes)
//   • mises en situation (copie du stagiaire, 8 productions par mise en situation + bilan personnel)
// Le choix suit le rang du stagiaire dans la session par une permutation : deux stagiaires
// d'un même groupe (jusqu'à la taille de la banque) n'ont jamais la même réponse à la même question.
// La civilité du formulaire stagiaire pilote les accords (M. / Mme).
// Cardinal Services, cité dans les copies, est la PME multiservice FICTIVE du support de cours.
// ---------------------------------------------------------------------------

const normalize = (s?: string) =>
  (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toUpperCase();

/**
 * Vrai pour la formation exemple « Hygiène et santé professionnelle – 7 h ».
 * Reconnue par son INTITULÉ seulement : « hygiène et santé professionnelle(s) », « hygiène et santé au travail »,
 * « santé et hygiène professionnelles », « santé et hygiène au travail » (accents et casse indifférents).
 * Jamais pour l'hygiène alimentaire (HACCP), ni pour les formations SST, PRAP, TMS, secourisme ou
 * « santé et sécurité au travail », ni pour un diplôme, ni quand un code de répertoire est saisi.
 * À tester AVANT les règles génériques qui pourraient capter « hygiène » ou « santé ».
 */
export function isHSP7Formation(intitule?: string, code?: string): boolean {
  const c = (code || "").toUpperCase().replace(/\s/g, "");
  if (/^R[N]CP\d|^R[S]\d/.test(c)) return false;
  const t = normalize(intitule).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[^a-z0-9']+/g, " ").trim();
  if (!t) return false;
  if (/\b(cap|bac|bts|cqp|tp|r[n]cp|r[s] ?\d{3,4}|titre pro|diplome|bilan de competences|vae)\b/.test(t)) return false;
  if (/\b(alimentaires?|haccp|sst|prap|tms|secouris\w*|sauveteur)\b/.test(t)) return false;
  return /\bhygiene et sante (professionnelles?|au travail)\b/.test(t) || /\bsante et hygiene (professionnelles?|au travail)\b/.test(t);
}

/** Empreinte déterministe et bien répartie à partir du nom + prénom. */
export function hsp7Seed(nom?: string, prenom?: string): number {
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

/** {e} → e au féminin ; {le} → le ; {ne} → ne ; {/rice} → rice (sinon eur) */
function accorder(txt: string, fem: boolean): string {
  return txt
    .replace(/\{\/rice\}/g, fem ? "rice" : "eur")
    .replace(/\{le\}/g, fem ? "le" : "")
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
  typeof idx === "number" && idx >= 0 ? idx : hsp7Seed(nom, prenom) % 9973;

// ---------------------------------------------------------------------------
// Questions ouvertes de positionnement — ordre des 10 mises en situation :
// diagnostic, obligations et document unique, risques du poste, risque chimique, hygiène des mains et EPI,
// locaux d'hygiène et infections, TMS, santé au travail, accident, droit de retrait et plan d'action
// ---------------------------------------------------------------------------
export const HSP7_QUESTIONS_OUVERTES: {
  debut: { question: string; reponseAttendue: string }[];
  fin: { question: string; reponseAttendue: string }[];
} = {
  debut: [
    { question: "Selon vous, quelles situations de votre travail peuvent nuire à votre santé ou à votre sécurité ?", reponseAttendue: "Repérage de situations concrètes du poste (chutes, manutention, produits, écran, contact avec le public, déplacements) ; idée que certaines situations peuvent être évitées ou réduites." },
    { question: "Qui est responsable de la santé et de la sécurité des salariés dans une entreprise, à votre connaissance ?", reponseAttendue: "Obligation générale de sécurité de l'employeur ; obligations du salarié de prendre soin de sa santé et de sa sécurité et de celles des autres ; existence du document unique et d'acteurs de la prévention (CSE, médecin du travail, inspection du travail)." },
    { question: "Pouvez-vous citer des risques liés à votre poste de travail ?", reponseAttendue: "Risques classés (physiques, chimiques, biologiques, électriques, routiers, écran, psychosociaux) ; distinction entre danger, risque et dommage." },
    { question: "Que regardez-vous avant d'utiliser un produit d'entretien ou un produit chimique ?", reponseAttendue: "Lecture de l'étiquette (pictogrammes, mentions de danger, conseils de prudence), fiche de données de sécurité, dosage, interdiction des mélanges et des transvasements, équipements de protection." },
    { question: "À quels moments vous lavez-vous les mains au travail, et quels équipements de protection portez-vous ?", reponseAttendue: "Moments clés du lavage des mains ; technique ; usage de la solution hydroalcoolique ; équipements de protection individuelle adaptés, fournis par l'employeur, portés et entretenus." },
    { question: "Où prenez-vous vos repas et vos pauses au travail, et que faites-vous quand vous êtes malade et contagieux ?", reponseAttendue: "Locaux d'hygiène et emplacement de restauration ; pas de repas aux postes de travail ; aération ; information du responsable, avis médical, gestes qui limitent la transmission." },
    { question: "Ressentez-vous des douleurs liées à votre travail (dos, épaules, poignets, yeux) ? Comment portez-vous une charge ?", reponseAttendue: "Notion de TMS et de leurs facteurs ; priorité aux aides à la manutention ; principes de sécurité physique et d'économie d'effort ; réglage du poste sur écran ; signalement précoce." },
    { question: "Qu'est-ce qui, dans votre travail, peut peser sur votre santé (stress, horaires, chaleur, fatigue) ?", reponseAttendue: "Risques psychosociaux, horaires décalés et récupération, hydratation, fortes chaleurs, conduites addictives, suivi par le service de prévention et de santé au travail." },
    { question: "Que feriez-vous si un collègue se blessait devant vous ?", reponseAttendue: "Protéger, examiner, alerter (15, 18, 112, 114), secourir ; sauveteur secouriste du travail ; information de l'employeur et déclaration de l'accident." },
    { question: "Que faites-vous si vous constatez une situation dangereuse à votre poste ?", reponseAttendue: "Signalement au responsable ; droit d'alerte et de retrait en cas de danger grave et imminent ; signalement des presque-accidents ; contribution au document unique ; idée d'un plan d'action personnel." },
  ],
  fin: [
    { question: "Quelles situations à risque savez-vous maintenant repérer à votre poste, et qui doit agir ?", reponseAttendue: "Situations repérées et classées ; rôle de l'employeur (obligation générale de sécurité) et du salarié (L4122-1) ; signalement au responsable et suites attendues." },
    { question: "Quelles sont les obligations de l'employeur et du salarié, et à quoi sert le document unique ?", reponseAttendue: "L4121-1, les 9 principes généraux de prévention (L4121-2), L4122-1 ; document unique mis à jour au moins chaque année dans les entreprises d'au moins 11 salariés et lors de tout aménagement important ; acteurs de la prévention ; définitions de l'accident du travail et de la maladie professionnelle." },
    { question: "Comment distinguez-vous danger, risque et dommage, et quels risques de votre poste avez-vous identifiés ?", reponseAttendue: "Définitions exactes ; risques du poste classés par famille ; mesures proposées dans l'ordre des principes généraux de prévention." },
    { question: "Comment lisez-vous l'étiquette et la fiche de données de sécurité d'un produit ?", reponseAttendue: "Pictogrammes CLP (losange à bordure rouge), mention d'avertissement, mentions de danger, conseils de prudence ; fiche de données de sécurité fournie par le fournisseur ; pas de mélange ni de transvasement ; protections adaptées." },
    { question: "Quelles règles d'hygiène des mains et de port des équipements de protection appliquez-vous désormais ?", reponseAttendue: "Moments et technique du lavage ; solution hydroalcoolique sur mains propres et sèches ; équipements fournis par l'employeur, portés, entretenus, remplacés ; priorité aux protections collectives." },
    { question: "Comment les locaux d'hygiène et l'aération protègent-ils la santé, et comment limitez-vous la transmission des infections ?", reponseAttendue: "Vestiaires, lavabos, sanitaires, emplacement de restauration (R4228-1 et suivants) ; pas de repas aux postes de travail ; aération (R4222-1 et suivants) ; conduite à tenir en cas de maladie contagieuse et gestes qui limitent la transmission." },
    { question: "Comment prévenez-vous les TMS à votre poste ?", reponseAttendue: "Facteurs de risque ; suppression ou réduction des manutentions et aides mécaniques (R4541-1 et suivants) ; principes de sécurité physique et d'économie d'effort ; réglage du poste sur écran ; pauses ; signalement précoce des douleurs." },
    { question: "Que faites-vous pour préserver votre santé au travail ?", reponseAttendue: "Prévention des risques psychosociaux ; sommeil, pauses, repas, hydratation ; fortes chaleurs et décret n° 2025-482 ; alcool et règlement intérieur (R4228-20) ; visites du suivi individuel de l'état de santé." },
    { question: "Comment réagissez-vous face à un accident, et comment se déclare un accident du travail ?", reponseAttendue: "Protéger, examiner, alerter, secourir ; numéros 15, 18, 112, 114 et message d'alerte ; sauveteur secouriste du travail ; information de l'employeur dans la journée ou au plus tard dans les 24 heures ; déclaration de l'employeur dans les 48 heures ; registre des accidents bénins." },
    { question: "Comment signalez-vous une situation dangereuse, et quel est votre plan d'action personnel ?", reponseAttendue: "Droit d'alerte et de retrait (L4131-1 et suivants) ; fiche de signalement ; presque-accidents ; contribution au document unique ; plan d'action de trois actions avec échéance et interlocuteur." },
  ],
};

// ---------------------------------------------------------------------------
// Positionnement de DÉBUT — 10 questions × 12 variantes [réponse, score]
// Le score suit le contenu : 0 = ne sait pas ou se trompe, 0,5 = notion partielle.
// Aucune réponse à 1 au début : au plus 5 / 10.
// ---------------------------------------------------------------------------
type Rep = [string, number];

const DEBUT: Rep[][] = [
  // Q1 — situations à risque (diagnostic)
  [
    ["Je ne vois pas de danger particulier dans mon travail.", 0],
    ["Porter des charges lourdes, ça me fait mal au dos le soir.", 0.5],
    ["Les produits ménagers, parfois ils piquent les yeux.", 0.5],
    ["Je ne sais pas, je fais ce qu'on me demande.", 0],
    ["Les sols mouillés et les escaliers, on peut glisser.", 0.5],
    ["Il n'y a de risque que sur les chantiers, pas dans mon métier.", 0],
    ["Rester assis{e} toute la journée devant l'écran, j'ai mal aux yeux.", 0.5],
    ["Le stress avec certains clients qui s'énervent.", 0.5],
    ["Si on fait attention, il n'y a jamais d'accident.", 0],
    ["Les chariots dans l'entrepôt qui passent près de nous.", 0.5],
    ["Je n'y ai jamais vraiment réfléchi.", 0],
    ["La route, je fais beaucoup de trajets entre les sites.", 0.5],
  ],
  // Q2 — obligations et document unique
  [
    ["Chacun est responsable de soi, c'est tout.", 0],
    ["Le patron doit protéger les salariés, je crois que c'est la loi.", 0.5],
    ["C'est le médecin du travail qui est responsable.", 0],
    ["L'employeur, mais je ne connais pas les textes.", 0.5],
    ["Je ne sais pas.", 0],
    ["Il y a un document sur les risques dans l'entreprise, mais je ne l'ai jamais vu.", 0.5],
    ["C'est l'assurance qui s'occupe de ça.", 0],
    ["L'employeur et aussi les salariés, qui doivent respecter les consignes.", 0.5],
    ["Personne, si on se blesse c'est de notre faute.", 0],
    ["Il y a le CSE qui peut s'occuper de la sécurité, je pense.", 0.5],
    ["C'est l'inspection du travail qui doit tout vérifier à la place de l'entreprise.", 0],
    ["Je sais que l'employeur doit former les salariés à la sécurité.", 0.5],
  ],
  // Q3 — risques du poste
  [
    ["Aucun risque, mon poste est tranquille.", 0],
    ["Les chutes et le dos, surtout.", 0.5],
    ["Je ne saurais pas les citer.", 0],
    ["Le bruit des machines et les cartons qui tombent.", 0.5],
    ["Les risques, c'est pour les ouvriers du bâtiment.", 0],
    ["L'écran, la position assise et les appels difficiles.", 0.5],
    ["Je ne fais pas la différence entre un danger et un risque.", 0],
    ["Les produits chimiques et les coupures avec les cutters.", 0.5],
    ["Il n'y a de risque que si on ne fait pas attention.", 0],
    ["Les agressions de clients, parfois.", 0.5],
    ["Je pense que c'est pareil partout.", 0],
    ["Le froid dans l'entrepôt l'hiver et la chaleur l'été.", 0.5],
  ],
  // Q4 — produits chimiques
  [
    ["Rien, je verse le produit et je nettoie.", 0],
    ["Je regarde s'il y a un dessin de danger sur la bouteille.", 0.5],
    ["Je mélange deux produits pour que ça nettoie mieux.", 0],
    ["Je mets des gants quand le produit sent fort.", 0.5],
    ["Je mets le produit dans une petite bouteille d'eau, c'est plus pratique.", 0],
    ["Je lis le dosage indiqué sur l'étiquette.", 0.5],
    ["Je ne sais pas ce qu'est une fiche de données de sécurité.", 0],
    ["Je sais qu'il ne faut pas mélanger l'eau de Javel avec d'autres produits.", 0.5],
    ["Je fais au jugé, j'ai l'habitude.", 0],
    ["Je regarde les pictogrammes, sans bien les comprendre.", 0.5],
    ["Les produits vendus en magasin ne sont pas dangereux.", 0],
    ["Je garde le produit dans sa bouteille d'origine.", 0.5],
  ],
  // Q5 — hygiène des mains et EPI
  [
    ["Quand elles sont sales.", 0],
    ["En arrivant et après les toilettes.", 0.5],
    ["Les gants suffisent, pas besoin de se laver les mains.", 0],
    ["Après avoir nettoyé et avant de manger, avec du savon.", 0.5],
    ["Je n'ai pas d'équipement de protection.", 0],
    ["Je porte des chaussures de sécurité dans l'entrepôt.", 0.5],
    ["Je m'achète moi-même mes gants quand je n'en ai plus.", 0],
    ["J'utilise du gel hydroalcoolique plusieurs fois par jour.", 0.5],
    ["Je ne sais pas.", 0],
    ["Je mets des gants pour les produits, mais je les garde toute la journée.", 0.5],
    ["Le gel remplace le lavage dans tous les cas.", 0],
    ["Je mets un gilet jaune dans les allées de l'entrepôt.", 0.5],
  ],
  // Q6 — locaux d'hygiène et infections
  [
    ["Je mange à mon poste, c'est plus rapide.", 0],
    ["Il y a une salle de pause, j'y mange quand j'ai le temps.", 0.5],
    ["Je viens travailler même avec de la fièvre, sinon l'équipe est en difficulté.", 0],
    ["Quand je suis malade, je préviens mon responsable.", 0.5],
    ["Je ne sais pas s'il y a un vestiaire.", 0],
    ["Je tousse dans mon coude, on nous l'a appris pendant le covid.", 0.5],
    ["Les microbes ne se transmettent pas au travail.", 0],
    ["J'ouvre la fenêtre pour aérer le bureau.", 0.5],
    ["Je mange dans le camion entre deux chantiers.", 0],
    ["Je reste chez moi quand je suis vraiment malade, sur avis du médecin.", 0.5],
    ["Le vestiaire nous sert aussi à ranger les cartons.", 0],
    ["On a un vestiaire et des lavabos, mais il manque souvent du savon.", 0.5],
  ],
  // Q7 — TMS et port de charges
  [
    ["Je porte comme je peux, il faut que ça avance.", 0],
    ["J'ai mal au dos, je plie les genoux quand j'y pense.", 0.5],
    ["Je n'ai jamais mal, donc il n'y a pas de risque.", 0],
    ["J'utilise le transpalette quand il est disponible.", 0.5],
    ["Je soulève avec le dos, c'est plus rapide.", 0],
    ["J'ai mal au poignet à force d'utiliser la souris.", 0.5],
    ["Une douleur, ça passe tout seul, je n'en parle pas.", 0],
    ["Je demande de l'aide quand le carton est trop lourd.", 0.5],
    ["Je ne sais pas ce que veut dire TMS.", 0],
    ["J'ai remonté mon écran avec des livres, j'avais mal au cou.", 0.5],
    ["Je porte plusieurs cartons à la fois pour aller plus vite.", 0],
    ["Je garde la charge près du corps, on me l'a montré une fois.", 0.5],
  ],
  // Q8 — santé au travail
  [
    ["Rien, je suis en bonne santé.", 0],
    ["Je commence très tôt et je dors mal.", 0.5],
    ["Le stress fait partie du travail, il faut faire avec.", 0],
    ["La chaleur l'été dans l'entrepôt, on boit beaucoup.", 0.5],
    ["Je ne vois pas le médecin du travail, ça ne sert à rien.", 0],
    ["Les clients agressifs, ça m'épuise.", 0.5],
    ["Je prends des cafés pour tenir toute la journée.", 0],
    ["J'ai vu le médecin du travail à l'embauche, je crois.", 0.5],
    ["Je saute souvent le repas de midi pour finir plus tôt.", 0],
    ["La charge de travail et les interruptions permanentes.", 0.5],
    ["Je ne sais pas.", 0],
    ["Les horaires décalés, je sens la fatigue en fin de semaine.", 0.5],
  ],
  // Q9 — réagir face à un accident
  [
    ["Je le relève tout de suite et je continue.", 0],
    ["J'appelle les secours, le 15 je crois.", 0.5],
    ["Je ne sais pas, je panique.", 0],
    ["Je préviens le responsable et je reste avec lui.", 0.5],
    ["Je l'emmène à l'hôpital avec ma voiture.", 0],
    ["J'appelle le sauveteur secouriste de l'équipe.", 0.5],
    ["J'attends que quelqu'un d'autre s'en occupe.", 0],
    ["Je fais attention à ne pas me blesser moi aussi.", 0.5],
    ["Je lui donne un médicament que j'ai sur moi.", 0],
    ["J'appelle le 18 ou le 112.", 0.5],
    ["Si ce n'est pas grave, on n'en parle pas.", 0],
    ["Il faut déclarer l'accident, mais je ne sais pas comment.", 0.5],
  ],
  // Q10 — situation dangereuse et signalement
  [
    ["Je continue à travailler, ce n'est pas mon problème.", 0],
    ["Je le dis à mon chef d'équipe.", 0.5],
    ["Je ne sais pas.", 0],
    ["Je crois qu'on a le droit d'arrêter de travailler si c'est dangereux.", 0.5],
    ["Je règle le problème moi-même, même si je ne sais pas faire.", 0],
    ["Je mets un panneau ou je balise la zone, puis je préviens.", 0.5],
    ["Je préfère ne rien dire pour ne pas avoir d'ennuis.", 0],
    ["J'en parle aux représentants du personnel.", 0.5],
    ["Il ne se passe jamais rien de dangereux chez nous.", 0],
    ["J'écris un mail au responsable pour garder une trace.", 0.5],
    ["J'attends qu'il y ait un accident pour en parler.", 0],
    ["Je signale aussi les fois où on a eu de la chance que personne ne soit blessé.", 0.5],
  ],
];

// ---------------------------------------------------------------------------
// Positionnement de FIN — 10 questions × 12 variantes [réponse, score]
// ---------------------------------------------------------------------------
const FIN: Rep[][] = [
  [
    ["Je repère les chutes, la manutention, les produits et l'écran à mon poste ; l'employeur doit évaluer et prévenir les risques, et je dois signaler et respecter les consignes.", 1],
    ["Chez Cardinal Services, j'ai repéré le produit transvasé, les cartons au sol, l'écran face à la fenêtre et le transpalette défectueux.", 1],
    ["Le chef d'équipe fait remonter les défauts du matériel ; l'employeur décide des mesures.", 1],
    ["Je sais que le salarié prend soin de sa santé et de celle de ses collègues, selon sa formation.", 1],
    ["Une situation dangereuse se signale tout de suite, même si personne n'a été blessé.", 1],
    ["À mon poste, le risque principal est la manutention ; j'en ai parlé avec mon responsable.", 0.5],
    ["Je fais la différence entre ce qui dépend de moi et ce qui dépend de l'employeur.", 1],
    ["J'ai appris à observer mon poste avec un regard de prévention.", 0.5],
    ["Le document unique doit être mis à jour quand un nouveau local ouvre, comme l'entrepôt.", 1],
    ["Les risques psychosociaux comptent aussi : un visiteur agressif est une situation à risque.", 1],
    ["Je sais qui prévenir : chef d'équipe, CSE, médecin du travail.", 0.5],
    ["Je relève désormais les situations à risque de ma journée sur une fiche.", 0.5],
  ],
  [
    ["L'article L4121-1 oblige l'employeur à assurer la sécurité et protéger la santé physique et mentale des salariés.", 1],
    ["Les 9 principes généraux de prévention commencent par éviter les risques et finissent par donner les instructions appropriées.", 1],
    ["La protection collective passe avant la protection individuelle.", 1],
    ["Le document unique est mis à jour au moins chaque année dans les entreprises d'au moins 11 salariés.", 1],
    ["Le salarié a aussi des obligations, selon l'article L4122-1.", 1],
    ["Les acteurs : CSE, médecin du travail, inspection du travail, CARSAT, INRS.", 1],
    ["Un accident du travail survient par le fait ou à l'occasion du travail.", 1],
    ["Les versions du document unique sont conservées, c'est prévu par la loi de 2021.", 0.5],
    ["Le service de prévention et de santé au travail conseille l'employeur et les salariés.", 0.5],
    ["Une maladie professionnelle peut être reconnue quand elle figure dans un tableau.", 1],
    ["L'employeur peut désigner un salarié compétent pour s'occuper de la prévention.", 1],
    ["Je sais maintenant où trouver le document unique de mon entreprise.", 0.5],
  ],
  [
    ["Le danger, c'est le sol mouillé ; le risque, c'est de le traverser ; le dommage, c'est la chute.", 1],
    ["Risques physiques, chimiques, biologiques, électriques, routiers, écran et psychosociaux.", 1],
    ["Pour Karim, je propose de stocker les cartons lourds à hauteur de prise avant de parler de gestes.", 1],
    ["On lave le hall en dehors des heures de passage et on balise : on supprime le risque avant de se protéger.", 1],
    ["À mon poste, j'ai identifié trois risques et une mesure pour chacun.", 1],
    ["Le risque routier existe aussi pour les trajets entre les sites.", 1],
    ["Les violences externes à l'accueil sont un risque psychosocial.", 0.5],
    ["L'écran se règle perpendiculaire à la fenêtre pour éviter les reflets.", 0.5],
    ["Le bruit et les vibrations font partie des risques physiques.", 0.5],
    ["Je classe un risque selon sa probabilité et sa gravité.", 1],
    ["Les risques biologiques concernent les déchets et les sanitaires que je nettoie.", 1],
    ["Je n'oublie pas d'informer les collègues des risques que j'ai repérés.", 0.5],
  ],
  [
    ["L'étiquette CLP a des pictogrammes en losange à bordure rouge, une mention d'avertissement, des mentions de danger et des conseils de prudence.", 1],
    ["La fiche de données de sécurité est fournie par le fournisseur, en 16 rubriques.", 1],
    ["On ne mélange jamais un acide et un produit chloré : ça peut dégager un gaz toxique.", 1],
    ["Je garde le produit dans son emballage d'origine, jamais dans une bouteille d'eau.", 1],
    ["Je respecte le dosage et je porte les gants et lunettes prévus.", 1],
    ["J'aère pendant l'utilisation des produits.", 0.5],
    ["En cas de projection, je rince abondamment et je préviens.", 1],
    ["« Danger » est plus grave que « Attention » sur l'étiquette.", 1],
    ["Je range les produits fermés, hors de portée du public.", 0.5],
    ["Je sais où est rangée la fiche de données de sécurité de nos produits.", 0.5],
    ["Le choix d'un produit moins dangereux fait partie des principes de prévention.", 1],
    ["Je reconnais maintenant le pictogramme de corrosion.", 0.5],
  ],
  [
    ["Je me lave les mains à la prise de poste, après les toilettes, après avoir retiré mes gants, avant de manger et après les déchets.", 1],
    ["Lavage : savon, paumes, dos, entre les doigts, ongles, poignets, rinçage et essuie-mains à usage unique.", 1],
    ["La solution hydroalcoolique s'utilise sur des mains propres et sèches, jusqu'à séchage complet.", 1],
    ["Les équipements de protection sont fournis gratuitement par l'employeur et remplacés s'ils sont abîmés.", 1],
    ["Les gants ne remplacent pas le lavage des mains.", 1],
    ["Je choisis mes gants selon le produit, d'après la fiche de données de sécurité.", 1],
    ["Un équipement individuel ne protège que celui qui le porte.", 1],
    ["Je porte mes chaussures de sécurité pendant tout le temps passé dans l'entrepôt.", 0.5],
    ["Je retire mes bijoux pour les tâches de nettoyage.", 0.5],
    ["Je nettoie le matériel partagé à l'accueil, comme le téléphone.", 0.5],
    ["Je signale tout de suite quand la boîte de gants est vide.", 0.5],
    ["La protection collective passe avant les équipements individuels.", 1],
  ],
  [
    ["L'employeur met à disposition vestiaires, lavabos, sanitaires et un lieu pour les repas, selon les articles R4228-1 et suivants.", 1],
    ["On ne mange pas aux postes de travail, sauf cas prévus par les textes.", 1],
    ["L'aération des locaux est prévue par les articles R4222-1 et suivants.", 1],
    ["Quand je suis malade et contagieux, je préviens mon responsable et je consulte.", 1],
    ["Je tousse dans mon coude ou dans un mouchoir à usage unique, que je jette aussitôt.", 1],
    ["Le vestiaire ne doit pas servir de réserve.", 1],
    ["Une ventilation en panne dans le local des produits se signale tout de suite.", 1],
    ["J'aère régulièrement le bureau et je nettoie les surfaces partagées.", 0.5],
    ["La vaccination recommandée dépend du poste, c'est le médecin du travail qui conseille.", 0.5],
    ["Je mange dans la salle de pause et non plus sur la table de préparation.", 0.5],
    ["Les locaux d'hygiène doivent rester propres et approvisionnés en savon.", 0.5],
    ["Le retour au poste après une maladie se fait selon l'avis médical.", 0.5],
  ],
  [
    ["Les TMS touchent les muscles, les tendons et les nerfs ; ils viennent des efforts, des gestes répétitifs, des postures et du manque de récupération.", 1],
    ["D'abord supprimer ou réduire le port de charges : transpalette, diable, table élévatrice.", 1],
    ["Charge près du corps, jambes fléchies, dos droit, je me relève avec les jambes.", 1],
    ["Je ne tourne pas le tronc en portant, je déplace les pieds.", 1],
    ["Écran perpendiculaire à la fenêtre, haut de l'écran à hauteur des yeux, avant-bras posés.", 1],
    ["Je signale tôt une douleur qui revient, avant qu'elle s'aggrave.", 1],
    ["Les cartons lourds se stockent entre la hauteur des cuisses et celle des épaules.", 1],
    ["J'alterne les tâches et je fais des pauses régulières sur écran.", 0.5],
    ["Je demande de l'aide pour une charge trop lourde ou encombrante.", 0.5],
    ["La manutention manuelle est encadrée par les articles R4541-1 et suivants.", 1],
    ["Je m'échauffe avant les tâches physiques du matin.", 0.5],
    ["J'ai demandé un support pour remonter mon écran.", 0.5],
  ],
  [
    ["Les risques psychosociaux : stress, violences internes et externes, épuisement ; j'en parle à mon responsable ou au médecin du travail.", 1],
    ["Je garde des horaires de sommeil réguliers et des repas à heures fixes malgré les horaires décalés.", 1],
    ["J'ai droit à une pause d'au moins 20 minutes dès six heures de travail dans la journée.", 1],
    ["Par fortes chaleurs : eau fraîche, pauses, horaires adaptés ; le décret du 27 mai 2025 a renforcé les obligations.", 1],
    ["Un collègue sous l'emprise de l'alcool ne reste pas à un poste dangereux : je préviens le responsable.", 1],
    ["Le règlement intérieur peut limiter ou interdire l'alcool, selon l'article R4228-20.", 1],
    ["Visite d'information et de prévention, visite de reprise, visite de mi-carrière.", 1],
    ["Je bois de l'eau régulièrement, même sans avoir soif.", 0.5],
    ["Certains médicaments diminuent la vigilance : j'en parle au médecin du travail.", 0.5],
    ["Le harcèlement est interdit par le code du travail.", 0.5],
    ["Je surveille les signes de coup de chaleur chez mes collègues.", 0.5],
    ["Je peux demander moi-même une visite au médecin du travail.", 1],
  ],
  [
    ["Protéger, examiner, alerter, secourir : dans cet ordre, sans me mettre en danger.", 1],
    ["15 pour le SAMU, 18 pour les pompiers, 112 en Europe, 114 par SMS.", 1],
    ["Message d'alerte : qui j'appelle et d'où, ce qui s'est passé, les victimes, les gestes faits ; je ne raccroche pas le premier.", 1],
    ["Je préviens le sauveteur secouriste du travail de l'équipe.", 1],
    ["Le salarié informe l'employeur dans la journée ou au plus tard dans les 24 heures.", 1],
    ["L'employeur déclare l'accident à la caisse primaire d'assurance maladie dans les 48 heures.", 1],
    ["Un petit accident sans arrêt ni soins médicaux peut être inscrit au registre des accidents bénins.", 1],
    ["Je ne déplace pas la victime, sauf danger.", 0.5],
    ["Je sais où est la trousse de secours de mon site.", 0.5],
    ["Après l'accident, on cherche la cause pour qu'il ne se reproduise pas.", 0.5],
    ["Pour Karim, il fallait d'abord baliser la zone et ramasser le film plastique.", 0.5],
    ["L'accident est l'occasion de mettre à jour le document unique.", 1],
  ],
  [
    ["Droit d'alerte et de retrait : danger grave et imminent, j'alerte et je peux me retirer, sans sanction ni retenue de salaire.", 1],
    ["Un presque-accident se signale : on corrige la cause avant un accident grave.", 1],
    ["Ma fiche de signalement : date, lieu, faits, personnes exposées, mesures immédiates, personne prévenue.", 1],
    ["Mon plan d'action : trois actions avec une échéance et un interlocuteur.", 1],
    ["Je contribue au document unique en faisant remonter les risques que j'observe.", 1],
    ["Le retrait ne doit pas créer un nouveau danger pour les autres.", 1],
    ["Le CSE a aussi un droit d'alerte.", 0.5],
    ["J'ai prévu de demander le réglage de mon poste d'ici la fin du mois.", 0.5],
    ["Je balise la zone dangereuse avant de prévenir, comme Marc avec le rayonnage.", 1],
    ["Je garde une trace écrite de mes signalements.", 0.5],
    ["Mon plan d'action est affiché dans mon casier pour ne pas l'oublier.", 0.5],
    ["Je reverrai mon plan d'action avec mon chef d'équipe dans un mois.", 0.5],
  ],
];

/** Décalages de permutation des 10 questions ouvertes de début (choisis pour étaler les notes). */
const SEL_DEBUT = [54, 51, 45, 45, 4, 8, 57, 36, 47, 13];

export function getHSP7AutoAnswers(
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
 * Note du QCM de positionnement de DÉBUT, sur 20 : jamais au-dessus de 12, et différente pour
 * 8 stagiaires consécutifs (rang dans la session, sinon empreinte du nom).
 */
const NOTES_DEBUT_SUR_20 = [10, 7, 12, 8, 5, 11, 6, 9];
export function hsp7NoteDebutSur20(idx?: number, nom?: string, prenom?: string): number {
  return NOTES_DEBUT_SUR_20[rang(baseIndex(idx, nom, prenom), 23, NOTES_DEBUT_SUR_20.length)];
}

/** Bonnes réponses au QCM de positionnement de début (10 questions → 2 à 6). */
export function hsp7BonnesQcmDebut(nbQuestions: number, idx?: number, nom?: string, prenom?: string): number {
  return Math.floor((hsp7NoteDebutSur20(idx, nom, prenom) / 20) * nbQuestions);
}

/**
 * Réponses au QCM de positionnement de début : exactement le nombre de bonnes réponses de
 * `hsp7BonnesQcmDebut`, les autres sur une option fausse (déterministe).
 */
export function hsp7ReponsesQcmDebut(
  questions: { options: string[]; correctIndex: number }[],
  idx: number,
  nom?: string,
  prenom?: string,
): number[] {
  const n = questions.length;
  const bonnes = hsp7BonnesQcmDebut(n, idx, nom, prenom);
  const base = baseIndex(idx, nom, prenom);
  const justes = new Set<number>();
  for (let k = 0; justes.size < bonnes && k < n * 4; k++) justes.add(rang(base + k, 47, n));
  return questions.map((q, qi) => {
    if (justes.has(qi)) return q.correctIndex;
    const fausses = q.options.map((_, i) => i).filter(i => i !== q.correctIndex);
    return fausses[rang(base, qi + 3, fausses.length)];
  });
}

/**
 * Notes des exercices, différentes d'un stagiaire à l'autre pour un même exercice :
 * QCM de compétence (10 questions : 6 à 10 bonnes réponses), mise en situation sur 5 (2,5 à 5).
 */
const NOTES_QCM_SUR_10 = [8, 7, 9, 6, 10];
const NOTES_EXERCICE_SUR_5 = [4, 3, 4.5, 3.5, 5, 2.5];
export function hsp7NoteExercice(stagiaireIdx: number, exerciceIdx: number, estQcm: boolean): number {
  const notes = estQcm ? NOTES_QCM_SUR_10 : NOTES_EXERCICE_SUR_5;
  return notes[rang(stagiaireIdx, exerciceIdx + 31, notes.length)];
}

// ---------------------------------------------------------------------------
// Profils de besoins — un projet cohérent par stagiaire : besoin principal (analyse des besoins),
// objectif et projet (partie stagiaire), attentes, missions et contribution (partie employeur).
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
    besoin: "Utiliser les produits d'entretien sans risque et protéger ses mains au quotidien.",
    objectif: "Je veux savoir lire une étiquette de produit, choisir les bons gants et ne plus avoir les mains irritées en fin de journée.",
    projet: "Elle me permettra de devenir référent{e} des produits et du matériel dans mon équipe de propreté.",
    attentes: "L'entreprise attend que {le_sal} applique les consignes d'utilisation des produits et porte les équipements prévus.",
    missions: "Nettoyage de bureaux et de sanitaires, vidage des corbeilles, entretien des sols, gestion du chariot de ménage.",
    contribution: "Elle doit réduire les irritations et les accidents liés aux produits d'entretien dans l'équipe.",
  },
  {
    besoin: "Limiter les douleurs de dos liées à la préparation de commandes et à la manutention de cartons.",
    objectif: "Mon objectif est d'apprendre à organiser mes manutentions, à utiliser les aides disponibles et à porter sans me faire mal.",
    projet: "Elle m'aidera à durer dans mon métier de préparat{/rice} de commandes sans abîmer ma santé.",
    attentes: "Nous attendons que {le_sal} utilise les aides à la manutention et signale les postes de stockage à améliorer.",
    missions: "Préparation de commandes, réception et rangement des marchandises, chargement des colis.",
    contribution: "Elle doit diminuer les arrêts de travail liés au dos dans l'entrepôt.",
  },
  {
    besoin: "Prévenir la fatigue visuelle et les douleurs liées au travail sur écran à l'accueil.",
    objectif: "Je souhaite régler correctement mon poste de travail et mieux gérer les visiteurs difficiles.",
    projet: "Elle me permettra d'être plus à l'aise à l'accueil et de proposer des améliorations du poste.",
    attentes: "L'entreprise attend que {le_sal} règle son poste et applique la procédure d'accueil des visiteurs agressifs.",
    missions: "Accueil physique et téléphonique, gestion des badges, réception des colis, tâches administratives sur écran.",
    contribution: "Elle doit améliorer les conditions de travail à l'accueil et la qualité du service rendu.",
  },
  {
    besoin: "Connaître le rôle du chef d'équipe dans la prévention et la remontée des situations dangereuses.",
    objectif: "Mon objectif est de savoir accueillir un nouveau salarié sur les risques du poste et faire remonter les problèmes à la direction.",
    projet: "Elle m'aidera à contribuer à la mise à jour du document unique de l'entreprise.",
    attentes: "Nous attendons que {le_sal} fasse appliquer les consignes de sécurité et signale les situations dangereuses de son équipe.",
    missions: "Encadrement d'une équipe, organisation des plannings, contrôle du matériel, accueil des nouveaux salariés.",
    contribution: "Elle doit renforcer la prévention dans les équipes de terrain et fiabiliser les signalements.",
  },
  {
    besoin: "Savoir réagir correctement si un collègue se blesse ou fait un malaise.",
    objectif: "Je veux connaître les numéros d'urgence, le message d'alerte et la démarche de déclaration d'un accident.",
    projet: "Elle me donnera envie de suivre ensuite une formation de sauveteur secouriste du travail.",
    attentes: "L'entreprise attend que {le_sal} sache alerter les secours et informer l'employeur en cas d'accident.",
    missions: "Travail en équipe sur des sites clients, souvent avec peu de collègues présents.",
    contribution: "Elle doit améliorer la réaction des équipes en cas d'accident sur les sites isolés.",
  },
  {
    besoin: "Appliquer les règles d'hygiène des mains et limiter la transmission des infections auprès des personnes aidées.",
    objectif: "Mon objectif est de maîtriser l'hygiène des mains et la conduite à tenir quand je suis malade ou quand la personne aidée l'est.",
    projet: "Elle m'aidera à travailler en confiance auprès de personnes fragiles.",
    attentes: "Nous attendons que {le_sal} applique les règles d'hygiène au domicile des personnes aidées.",
    missions: "Aide au ménage, aux courses et aux repas au domicile de personnes âgées, déplacements entre les domiciles.",
    contribution: "Elle doit limiter les infections et rassurer les familles des personnes aidées.",
  },
  {
    besoin: "Mieux gérer le stress et la fatigue liés aux horaires décalés.",
    objectif: "Je souhaite trouver des repères pour mieux récupérer quand je commence très tôt le matin.",
    projet: "Elle me permettra de mieux concilier mes horaires et ma vie personnelle.",
    attentes: "L'entreprise attend que {le_sal} connaisse les repères de récupération et signale une fatigue excessive.",
    missions: "Nettoyage de locaux tôt le matin ou en soirée, travail en autonomie sur plusieurs sites.",
    contribution: "Elle doit réduire la fatigue et les risques d'accident liés aux horaires décalés.",
  },
  {
    besoin: "Prévenir les risques liés aux fortes chaleurs dans un entrepôt peu ventilé.",
    objectif: "Mon objectif est de connaître les signes du coup de chaleur et les mesures à demander l'été.",
    projet: "Elle m'aidera à proposer des aménagements pour l'été prochain.",
    attentes: "Nous attendons que {le_sal} applique les consignes en cas de chaleur et alerte en cas de malaise d'un collègue.",
    missions: "Manutention, préparation et expédition de colis dans un entrepôt.",
    contribution: "Elle doit prévenir les malaises et maintenir l'activité pendant les épisodes de chaleur.",
  },
  {
    besoin: "Comprendre ses droits et ses obligations en matière de santé et de sécurité au travail.",
    objectif: "Je veux savoir ce que l'employeur doit faire, ce que je dois faire, et quand je peux exercer mon droit de retrait.",
    projet: "Elle me permettra de m'impliquer comme élu{e} du CSE sur les questions de santé et de sécurité.",
    attentes: "L'entreprise attend que {le_sal} relaie l'information sur la prévention auprès de ses collègues.",
    missions: "Activité de vente en magasin, mise en rayon, encaissement.",
    contribution: "Elle doit faciliter le dialogue sur la prévention entre la direction et les salariés.",
  },
  {
    besoin: "Identifier les risques de son poste après un changement d'activité.",
    objectif: "Mon objectif est de repérer les risques de mon nouveau poste et de savoir quelles protections demander.",
    projet: "Elle m'aidera à prendre mes marques en toute sécurité dans ma nouvelle fonction.",
    attentes: "Nous attendons que {le_sal} repère les risques de son nouveau poste et applique les consignes.",
    missions: "Entretien de locaux et petite maintenance, déplacements entre les bâtiments.",
    contribution: "Elle doit sécuriser la prise de poste et éviter les accidents des premiers mois.",
  },
  {
    besoin: "Appliquer les règles d'hygiène personnelle et collective en restauration collective.",
    objectif: "Je souhaite revoir les règles d'hygiène des mains, de tenue et de propreté du poste, et prévenir les douleurs liées à la plonge.",
    projet: "Elle me permettra de transmettre de bonnes habitudes aux nouveaux arrivants.",
    attentes: "L'entreprise attend que {le_sal} respecte les règles d'hygiène et de tenue en cuisine collective.",
    missions: "Plonge, service au self, nettoyage de la salle et des équipements.",
    contribution: "Elle doit harmoniser les pratiques d'hygiène et limiter les TMS de l'équipe.",
  },
  {
    besoin: "Réduire les risques liés au travail de bureau prolongé : posture, écran et charge de travail.",
    objectif: "Mon objectif est d'aménager mon poste de bureau et de mieux organiser mes pauses.",
    projet: "Elle m'aidera à garder une bonne santé tout en tenant mes objectifs.",
    attentes: "Nous attendons que {le_sal} applique les règles de réglage du poste et signale une surcharge de travail.",
    missions: "Gestion administrative, saisie, relation avec les clients par téléphone et par courriel.",
    contribution: "Elle doit prévenir les douleurs et la fatigue liées au travail sur écran.",
  },
];

/** Profil du stagiaire : même résultat dans l'analyse des besoins et dans l'évaluation des besoins. */
function profilHSP7(idx: number | undefined, nom?: string, prenom?: string): ProfilBesoin {
  return PROFILS[rang(baseIndex(idx, nom, prenom), 2, PROFILS.length)];
}

function entAccords(txt: string, fem: boolean): string {
  return accorder(txt.replace(/\{le_sal\}/g, fem ? "la salariée" : "le salarié"), fem);
}

export function getHSP7Besoin(nom?: string, prenom?: string, civilite?: string, idx?: number): string {
  return entAccords(profilHSP7(idx, nom, prenom).besoin, isFeminin(civilite, prenom));
}

// ---------------------------------------------------------------------------
// Mises en situation — production du stagiaire sur Cardinal Services puis son propre poste
// Indices : 0 diagnostic, 1 obligations et document unique, 2 risques du poste, 3 risque chimique,
//           4 hygiène des mains et EPI, 5 locaux d'hygiène et infections, 6 TMS, 7 santé au travail,
//           8 accident, 9 droit de retrait et plan d'action ; 8 productions par banque.
// La k-ième production de chaque banque suit le même participant fictif : un stagiaire garde le même
// poste d'un exercice à l'autre.
//   0 agent·e de propreté · 1 préparat·eur·rice de commandes · 2 chargé·e d'accueil · 3 chef·fe d'équipe
//   4 employé·e de commerce · 5 aide à domicile · 6 employé·e de restauration collective · 7 employé·e de bureau
// ---------------------------------------------------------------------------
const EXERCICES_PRODUCTIONS: string[][] = [
  // 0 — Diagnostic
  [
    "Je suis agent{e} de propreté. Chez Cardinal Services, j'ai relevé le produit transvasé dans une bouteille d'eau, les cartons lourds portés depuis le sol, l'écran face à la fenêtre, le visiteur agressif, le transpalette au frein défectueux et le document unique jamais mis à jour. L'employeur doit agir, mais chacun doit signaler. Avant la formation, je pensais que la sécurité concernait surtout les chantiers.",
    "Je prépare des commandes dans un entrepôt. Le danger que je connais le mieux dans le cas de Cardinal Services, ce sont les cartons posés au sol et le transpalette défectueux : chez nous aussi, on attend souvent pour signaler. Je savais que l'employeur doit protéger les salariés, sans connaître les textes.",
    "Je travaille à l'accueil. Dans la journée de Cardinal Services, je me suis reconnu{e} dans la situation de Sophie : écran face à la fenêtre et visiteur agressif. Je ne savais pas que ce sont des risques que l'employeur doit évaluer. J'ai aussi relevé le produit sans étiquette, qui peut être confondu avec une boisson.",
    "Je suis chef d'équipe. Sur le cas de Cardinal Services, la situation qui me concerne le plus est celle de Marc : un défaut de matériel non signalé faute de temps. Mon rôle est de faire remonter les défauts et de vérifier que les consignes sont appliquées. Le document unique est de la responsabilité de l'employeur, mais je peux y contribuer.",
    "Je travaille en magasin. J'ai repéré les situations dangereuses de Cardinal Services et je les ai comparées à mon poste : mise en rayon de cartons, produits d'entretien, clients parfois agressifs. Je pensais que seul l'employeur avait des obligations ; j'ai appris que le salarié doit aussi prendre soin de sa sécurité et de celle des autres.",
    "Je suis aide à domicile. Dans la journée de Cardinal Services, j'ai repéré le transvasement du détergent : je le fais parfois chez les personnes aidées avec leurs produits. Mes risques à moi : les produits, la manutention de la personne, les trajets en voiture. Je ne savais pas qu'il existe un document unique pour mon poste.",
    "Je travaille en restauration collective. Dans le cas de Cardinal Services, j'ai relevé les cartons portés depuis le sol et le produit sans étiquette ; à la plonge, j'ai les mêmes problèmes de dos et de produits. Je sais que l'employeur doit nous protéger, mais je ne connaissais pas mes propres obligations.",
    "Je travaille dans un bureau. J'ai relevé l'écran face à la fenêtre et la charge de travail de Sophie ; mes risques sont surtout la posture, l'écran et le stress. Avant la formation, je pensais qu'un poste de bureau était sans danger.",
  ],
  // 1 — Obligations et document unique
  [
    "L'article L4121-1 impose à l'employeur d'assurer la sécurité et de protéger la santé physique et mentale des salariés. J'ai cité les 9 principes généraux de prévention, du premier, éviter les risques, au dernier, donner les instructions appropriées. Cardinal Services a 48 salariés : le document unique doit être mis à jour au moins chaque année et à l'ouverture de l'entrepôt.",
    "Pour moi, l'obligation la plus importante est de combattre les risques à la source et de donner la priorité aux protections collectives. Le document unique recense les risques par unité de travail : l'entrepôt doit y figurer. Acteurs : CSE, médecin du travail, CARSAT, INRS.",
    "J'ai retenu les obligations du salarié, selon l'article L4122-1 : prendre soin de ma santé et de ma sécurité et de celles de mes collègues. L'employeur reste responsable des mesures de prévention et du document unique.",
    "Comme chef d'équipe, je contribue au document unique en faisant remonter les risques du terrain. Les versions successives sont conservées, comme le prévoit la loi du 2 août 2021. Un accident du travail survient par le fait ou à l'occasion du travail.",
    "En magasin, le document unique doit prendre en compte la mise en rayon et le contact avec les clients. J'ai appris que le CSE peut être consulté et que l'inspection du travail contrôle l'application des règles.",
    "Pour l'aide à domicile, l'employeur doit évaluer les risques de chaque intervention, y compris les trajets. Le service de prévention et de santé au travail conseille l'employeur et assure notre suivi de santé.",
    "En restauration collective, les obligations de l'employeur portent aussi sur les produits de plonge et la chaleur des cuisines. Une maladie professionnelle peut être reconnue quand elle figure dans un tableau, comme les TMS.",
    "Au bureau, le document unique doit aussi traiter le travail sur écran et les risques psychosociaux. Je sais maintenant que l'employeur peut désigner un salarié compétent pour s'occuper de la prévention.",
  ],
  // 2 — Risques du poste
  [
    "Danger : le sol mouillé du hall ; risque : un salarié le traverse ; dommage : la chute. Pour Inès, j'ai noté les chutes, les produits, les gestes répétitifs et le travail isolé. À mon poste d'agent{e} de propreté, la première mesure est de laver en dehors des heures de passage et de baliser.",
    "Mes risques de préparat{/rice} de commandes : manutention, chutes d'objets, circulation des chariots, froid l'hiver. Ma mesure prioritaire : stocker les cartons lourds à hauteur de prise, avant de parler de gestes et postures.",
    "Pour Sophie et pour moi à l'accueil : travail sur écran, postures prolongées, violences externes, interruptions. Mesures : écran perpendiculaire à la fenêtre et procédure d'alerte en cas de visiteur agressif. Le danger est le visiteur agressif, le risque l'agression, le dommage le choc psychologique.",
    "Comme chef d'équipe, j'ai fait le tableau des risques des trois postes et proposé les mesures dans l'ordre des principes généraux de prévention : supprimer, réduire à la source, protéger collectivement, puis individuellement, informer.",
    "En magasin, mes risques sont la manutention de cartons, les coupures au cutter, les chutes dans la réserve et les clients agressifs. Mesure : cutter à lame rétractable et réserve dégagée.",
    "Chez les personnes aidées, mes risques sont les chutes dans les escaliers, les produits d'entretien, la manutention et la route. Mesure : planifier les trajets et vérifier l'état des escaliers avant d'intervenir.",
    "À la plonge, mes risques : sol glissant, eau chaude, produits, gestes répétitifs, bruit. Mesure prioritaire : tapis antidérapants et évacuation des eaux, avant les chaussures adaptées.",
    "Au bureau, mes risques : écran, posture assise prolongée, charge de travail, câbles dans le passage. J'ai classé chaque risque par famille et proposé une mesure réaliste.",
  ],
  // 3 — Risque chimique
  [
    "Sur l'étiquette CLP : pictogrammes en losange à bordure rouge, mention « Danger » ou « Attention », mentions de danger et conseils de prudence. La fiche de données de sécurité, fournie par le fournisseur, indique les protections. Je ne mélange plus jamais le détartrant acide et le produit chloré, et je ne transvase plus dans une bouteille d'eau.",
    "Dans l'entrepôt, nous utilisons un dégraissant pour les sols : j'ai lu son étiquette et repéré le pictogramme de corrosion. Consigne pour l'équipe : garder le produit dans son emballage d'origine et porter les gants prévus.",
    "À l'accueil, j'utilise peu de produits, mais j'ai appris à reconnaître les pictogrammes du règlement CLP. Le mélange d'un acide et d'un produit chloré peut dégager un gaz toxique : je l'expliquerai à l'équipe de propreté.",
    "Comme chef d'équipe, je vais vérifier que les fiches de données de sécurité sont disponibles et que les flacons sont tous étiquetés. Mes trois consignes : pas de mélange, dosage respecté, gants et lunettes portés.",
    "En magasin, les produits d'entretien de la réserve sont rangés à côté des boissons : je propose un rangement séparé, fermé, et je garde les produits dans leur emballage d'origine.",
    "Chez les personnes aidées, j'utilise leurs produits : je lis l'étiquette avant usage, je refuse de mélanger les produits et j'aère pendant le ménage.",
    "À la plonge, le produit lave-vaisselle est corrosif : je porte gants et lunettes, et en cas de projection je rince abondamment et je préviens. La fiche de données de sécurité est affichée près de la plonge.",
    "Au bureau, les produits sont rares, mais j'ai compris l'étiquette CLP et la fiche de données de sécurité. Les nettoyants d'écran se rangent fermés et hors de portée.",
  ],
  // 4 — Hygiène des mains et EPI
  [
    "Pour Inès et pour moi : lavage des mains après les sanitaires, après avoir retiré les gants, après les déchets, avant de manger. Technique : savon, paumes, dos, entre les doigts, ongles, poignets, rinçage, essuie-mains à usage unique. Mes équipements : gants adaptés au produit, lunettes, chaussures antidérapantes.",
    "Pour Karim et pour moi dans l'entrepôt : chaussures de sécurité, gants de manutention, gilet haute visibilité. Je me lave les mains avant la pause et après avoir manipulé les palettes. Un équipement abîmé se signale et se remplace.",
    "À l'accueil, je me lave les mains après les contacts avec le public et je nettoie le téléphone partagé. La solution hydroalcoolique s'utilise sur des mains propres et sèches.",
    "Comme chef d'équipe, je vérifie que les équipements sont fournis gratuitement, adaptés et portés, et que les lavabos des sites ont toujours du savon pour le lavage des mains. J'ai rappelé à l'équipe qu'un équipement individuel ne protège que celui qui le porte : la protection collective passe avant.",
    "En magasin, je me lave les mains après la mise en rayon des cartons et avant de manger. Je porte des gants de manutention pour les palettes.",
    "Chez les personnes aidées, l'hygiène des mains est essentielle : avant et après chaque intervention, après le ménage, avant de préparer le repas. J'ai toujours sur moi de la solution hydroalcoolique pour les mains propres.",
    "À la plonge et au self, je me lave les mains à la prise de poste, après les déchets et à chaque changement de tâche. Mes équipements : gants, tablier imperméable, chaussures antidérapantes.",
    "Au bureau, je me lave les mains avant de manger et après les transports ; je nettoie mon clavier régulièrement. Je n'ai pas d'équipement individuel, mais je sais qu'ils sont fournis par l'employeur quand le poste l'exige.",
  ],
  // 5 — Locaux d'hygiène et infections
  [
    "L'employeur doit fournir vestiaires, lavabos, sanitaires et un lieu pour les repas, selon les articles R4228-1 et suivants. Chez Cardinal Services, les salariés ne doivent pas manger sur les tables de préparation, le vestiaire ne doit pas servir de réserve et la ventilation du local des produits doit être réparée. Karim prévient son responsable et consulte.",
    "Dans mon entrepôt, on mangeait aussi sur les tables : j'ai demandé un emplacement de restauration. L'aération des locaux est prévue par les articles R4222-1 et suivants. Quand je suis malade et contagieux, je préviens et je suis l'avis du médecin.",
    "À l'accueil, je reçois beaucoup de public : je tousse dans mon coude, j'aère et je nettoie les surfaces partagées. Je ne savais pas que les repas ne doivent pas être pris aux postes de travail.",
    "Comme chef d'équipe, je vais vérifier l'état des vestiaires et des lavabos de nos sites et signaler le manque de savon. Je conseillerai à un salarié malade de prévenir et de consulter plutôt que de venir travailler.",
    "En magasin, la salle de pause sert parfois de réserve : je l'ai signalé. Les gestes qui limitent la transmission : se couvrir la bouche, se laver les mains, aérer.",
    "Chez les personnes aidées, je fais attention à la transmission des infections : lavage des mains, mouchoirs à usage unique, aération. Si je suis malade, je préviens mon responsable pour qu'il organise mon remplacement.",
    "En restauration collective, les vestiaires et la tenue de travail sont essentiels : je me change sur place et je ne mange pas en cuisine. La vaccination recommandée dépend du poste : j'en parlerai au médecin du travail.",
    "Au bureau, je mange en salle de pause et non plus devant mon écran. J'aère régulièrement et je reste chez moi sur avis médical quand je risque de transmettre une maladie à mes collègues.",
  ],
  // 6 — TMS
  [
    "Les TMS touchent muscles, tendons et nerfs ; facteurs : efforts, gestes répétitifs, postures, manque de récupération. Pour Karim : cartons lourds stockés à hauteur de prise, transpalette, diable, pauses. Port inévitable : charge près du corps, jambes fléchies, dos droit. Pour moi, agent{e} de propreté, j'ai demandé un balai à manche réglable.",
    "Préparat{/rice} de commandes, j'utilise maintenant le transpalette pour les charges lourdes, je ne tourne plus le tronc en portant et je déplace les pieds. Je signalerai tôt la douleur d'épaule qui revient.",
    "Comme Sophie, j'ai réglé mon écran : perpendiculaire à la fenêtre, haut de l'écran à hauteur des yeux, avant-bras posés, pieds à plat. J'alterne les tâches et je fais des pauses régulières.",
    "Comme chef d'équipe, je cherche d'abord à supprimer ou réduire les manutentions, selon les articles R4541-1 et suivants, avant de former aux gestes. J'encourage l'équipe à signaler les douleurs tôt.",
    "En magasin, je mets en rayon depuis un chariot à bonne hauteur et je demande de l'aide pour les cartons encombrants. Les TMS sont des maladies professionnelles fréquentes.",
    "Chez les personnes aidées, j'utilise les aides techniques disponibles pour prévenir les TMS et je ne soulève jamais seul{e} une personne. Je garde le dos droit et les jambes fléchies.",
    "À la plonge, les gestes répétitifs fatiguent les poignets et les épaules : je propose d'alterner plonge et service, et de régler la hauteur des bacs.",
    "Au bureau, j'ai rapproché le clavier et la souris et remonté mon écran ; je me lève régulièrement. Je ne laisse plus traîner une douleur au poignet.",
  ],
  // 7 — Santé au travail
  [
    "Comme Inès, je commence tôt : je garde des horaires de sommeil réguliers et des repas à heures fixes. Les risques psychosociaux comprennent le stress et les violences internes et externes. Par fortes chaleurs, l'employeur adapte l'organisation, le décret du 27 mai 2025 a renforcé ses obligations. Le règlement intérieur peut limiter l'alcool, selon l'article R4228-20.",
    "Dans l'entrepôt l'été, je bois de l'eau régulièrement et je surveille les signes de coup de chaleur. Un collègue sous l'emprise de l'alcool ne doit pas conduire de chariot : je préviens le responsable.",
    "Comme Sophie, je subis parfois des remarques agressives : j'en parle à mon responsable et j'applique la procédure d'accueil. Le harcèlement et les violences sont des risques psychosociaux que l'employeur doit prévenir.",
    "Comme chef d'équipe, je prévois des pauses supplémentaires et de l'eau fraîche en période de chaleur. Je sais orienter un salarié vers le médecin du travail.",
    "En magasin, la charge de travail et les clients pressés me stressent : je prends ma pause d'au moins 20 minutes dès six heures de travail.",
    "Avec mes déplacements entre les domiciles, je fais attention à la fatigue au volant et à l'hydratation l'été. J'ai eu une visite d'information et de prévention à l'embauche.",
    "En restauration collective, la chaleur de la cuisine est un risque : je bois régulièrement et je signale tout malaise. Je connais les visites de reprise et de mi-carrière.",
    "Au bureau, la surcharge de travail et les interruptions sont mes principaux risques : j'organise mes tâches et j'en parle à mon responsable.",
  ],
  // 8 — Accident
  [
    "Pour l'accident de Karim : protéger en balisant la zone et en ramassant le film plastique, examiner, alerter le 15, secourir sans le déplacer, prévenir le sauveteur secouriste du travail. Le salarié informe l'employeur dans la journée ou au plus tard dans les 24 heures ; l'employeur déclare dans les 48 heures à la caisse primaire d'assurance maladie.",
    "Message d'alerte : qui j'appelle et d'où, ce qui s'est passé, nombre de victimes et leur état, gestes réalisés ; je ne raccroche pas le premier. Numéros : 15, 18, 112, et 114 par SMS. Mesure : un bac dédié pour les films plastiques.",
    "À l'accueil, je serais souvent la première personne à alerter les secours : je garde la fiche réflexe près du téléphone. Je sais où se trouve la trousse de secours.",
    "Comme chef d'équipe, je vérifie la trousse de secours et je connais les sauveteurs secouristes du travail de l'équipe. Après l'accident, j'analyse la cause et je fais mettre à jour le document unique.",
    "En magasin, une chute dans la réserve se traite comme Karim : protéger, alerter, secourir. Un petit accident sans arrêt peut être inscrit au registre des accidents bénins, quand l'entreprise en tient un.",
    "Chez une personne aidée, si je me blesse, j'informe mon employeur dans la journée. Si la personne aidée tombe, j'alerte le 15 et je ne la relève pas seul{e}.",
    "En cuisine collective, en cas de brûlure ou de coupure, je protège, j'alerte et je préviens le sauveteur secouriste. J'ai appris le contenu du message d'alerte.",
    "Au bureau, je sais maintenant qui appeler et quoi dire ; je connais le 114 pour les personnes qui ne peuvent pas parler. Je déclarerais un accident de trajet à mon employeur.",
  ],
  // 9 — Droit de retrait et plan d'action
  [
    "Droit d'alerte et de retrait, articles L4131-1 et suivants : danger grave et imminent, j'alerte et je peux me retirer, sans sanction ni retenue de salaire. Le rayonnage de Marc est balisé et déchargé ; le carton tombé était un presque-accident à signaler. Mon plan d'action : trois actions avec échéance et interlocuteur.",
    "Ma fiche de signalement : date, lieu, faits, personnes exposées, mesures immédiates, personne prévenue. Mon plan d'action : utiliser le diable pour les charges lourdes dès lundi, signaler chaque presque-accident, demander l'étiquetage des flacons.",
    "Mon plan d'action à l'accueil : demander le réglage de mon écran avant la fin du mois, connaître la procédure en cas de visiteur agressif, signaler les incidents au responsable.",
    "Comme chef d'équipe, je transmets les signalements de l'équipe pour la mise à jour du document unique. Le retrait ne doit pas créer de nouveau danger pour les autres. Mon plan d'action prévoit un point sécurité chaque mois.",
    "Mon plan d'action en magasin : ranger la réserve, demander un cutter à lame rétractable, signaler les incidents avec les clients. Interlocuteurs : mon responsable et le CSE.",
    "Mon plan d'action d'aide à domicile : vérifier les produits avant usage, signaler les domiciles dangereux à mon employeur, planifier mes trajets.",
    "Mon plan d'action en restauration collective : demander un tapis antidérapant à la plonge, alterner les tâches, signaler les presque-accidents.",
    "Mon plan d'action de bureau : régler mon poste, faire des pauses régulières, signaler la surcharge de travail ; échéance dans un mois, interlocuteur mon responsable.",
  ],
];

const BILANS_PERSONNELS = [
  "Cette mise en situation m'a surtout appris à comprendre pourquoi les règles existent.",
  "Le plus difficile a été de tout faire dans le temps imparti ; je reprendrai la fiche à mon poste.",
  "J'ai comparé ma réponse avec celle d'un autre participant en sous-groupe, ce qui m'a fait corriger un oubli.",
  "Je vais appliquer cette méthode dès mon retour au travail.",
  "Le corrigé du formateur m'a permis de repérer une mauvaise habitude que j'avais sans le savoir.",
  "J'avais des doutes sur ce sujet en arrivant, je me sens maintenant capable de l'expliquer à un collègue.",
  "Je me suis appuyé{e} sur le modèle de document fourni dans l'espace e-learning, que je vais adapter.",
  "Je n'ai pas eu le temps de tout détailler, mais l'essentiel est là.",
  "J'ai posé une question au formateur pendant la classe virtuelle, ce qui m'a évité une erreur.",
  "Je vais ajouter ce point à mon plan d'action.",
  "Je dois encore revoir quelques notions, mais je sais où trouver les réponses.",
  "J'ai pris des notes que je vais garder dans mon casier.",
];

/** Banque de la mise en situation à partir de son titre (ou de sa consigne), sinon de son rang. */
function blocExercice(contexte: string, exerciceIdx: number): number {
  const t = contexte || "";
  const num = t.match(/\bExercice\s+(\d{1,2})\b/i);
  if (num) {
    const n = parseInt(num[1], 10);
    if (n >= 1 && n <= EXERCICES_PRODUCTIONS.length) return n - 1;
  }
  if (/diagnostic/i.test(t)) return 0;
  if (/document unique|principes g[ée]n[ée]raux/i.test(t)) return 1;
  if (/chimique|[ée]tiquette|fiche de donn[ée]es/i.test(t)) return 3;
  if (/mains|[ée]quipements de protection/i.test(t)) return 4;
  if (/locaux|a[ée]ration|infection/i.test(t)) return 5;
  if (/TMS|manutention|[ée]cran/i.test(t)) return 6;
  if (/stress|chaleur|addiction|sant[ée] au travail/i.test(t)) return 7;
  if (/accident|alerter/i.test(t)) return 8;
  if (/retrait|plan d'action|signalement/i.test(t)) return 9;
  if (/risque|danger/i.test(t)) return 2;
  return ((exerciceIdx % EXERCICES_PRODUCTIONS.length) + EXERCICES_PRODUCTIONS.length) % EXERCICES_PRODUCTIONS.length;
}

export function pickHSP7ExerciceAnswer(
  intitule: string,
  code: string | undefined,
  exerciceIdx: number,
  stagiaireIdx: number,
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  contexte?: string,
): string | null {
  if (!isHSP7Formation(intitule, code)) return null;
  const fem = isFeminin(s.civilite, s.prenom);
  const bloc = blocExercice(contexte || "", exerciceIdx);

  // Production tirée par permutation du rang du stagiaire, avec le même décalage pour toutes les
  // banques : un stagiaire garde le même poste d'un exercice à l'autre, et sur un groupe de
  // 8 stagiaires les 8 productions d'un même exercice sont toutes différentes. Le bilan personnel
  // change d'un exercice à l'autre. L'entreprise du stagiaire est citée quand elle est renseignée.
  const pool = EXERCICES_PRODUCTIONS[bloc];
  const production = pool[rang(stagiaireIdx, 3, pool.length)];
  const bilan = BILANS_PERSONNELS[rang(stagiaireIdx, bloc + 11, BILANS_PERSONNELS.length)];
  const entreprise = (s.entreprise || "").trim();
  const contexteEnt = entreprise && entreprise.toLowerCase() !== "entreprise"
    ? `J'ai transposé la mise en situation à mon poste chez ${entreprise}. `
    : "";
  return accorder(`${contexteEnt}${production} ${bilan}`, fem);
}

// ============================================================
// ÉVALUATION DES BESOINS — réponses humanisées, une par stagiaire
// ============================================================

const BESOINS_DIPLOMES = [
  "Baccalauréat général",
  "CAP Agent de propreté et d'hygiène",
  "CAP Équipier polyvalent du commerce",
  "Baccalauréat professionnel Logistique",
  "Brevet des collèges, puis expérience dans la propreté",
  "BTS Gestion de la PME",
  "Diplôme obtenu à l'étranger, puis expérience dans les services",
  "Baccalauréat professionnel Accompagnement, soins et services à la personne",
  "Licence de lettres modernes",
  "Baccalauréat STMG",
  "Aucun diplôme : plusieurs années d'expérience comme employé{e} de libre-service",
  "CAP Cuisine, puis expérience en restauration collective",
  "BTS Support à l'action managériale",
  "Baccalauréat professionnel Métiers de l'accueil",
  "DEAES, diplôme d'État d'accompagnant éducatif et social",
  "Licence d'économie et gestion",
];

const BESOINS_HANDICAP = [
  "Non, je n'ai aucune situation de handicap et je n'ai pas besoin d'adaptation particulière.",
  "Non. Je souhaite simplement recevoir le support à l'avance pour le lire avant la journée.",
  "Non, aucune situation de handicap déclarée. Des pauses régulières devant l'écran me conviennent.",
  "Non. Je porte des lunettes et j'apprécie des supports en police suffisamment grande.",
  "Non, pas de handicap. J'entends moins bien avec certains casques : j'aimerais pouvoir activer les sous-titres.",
  "Non. Aucun aménagement nécessaire.",
  "Non, je ne suis pas en situation de handicap. Je sais que je peux solliciter le référent handicap à tout moment.",
  "Non. Je lis plus lentement en français : j'apprécie que les consignes soient aussi lues à voix haute.",
  "Non, aucune situation de handicap. Je préfère répondre à l'oral pendant les mises en situation.",
  "Non. Je préfère avoir les fiches en PDF pour les annoter.",
  "Non, pas de besoin particulier. Le référent handicap m'a été présenté avant la formation.",
  "Non. Aucune situation de handicap ; je signalerai au formateur toute difficulté éventuelle.",
];

const BESOINS_DISPOS = [
  "Je suis disponible toute la journée de formation, en classe virtuelle, sur les plages <strong>09h00 – 12h30</strong> et <strong>13h30 – 17h00</strong>.",
  "Je bloque la journée de formation dans mon planning (<strong>09h00 – 12h30</strong> / <strong>13h30 – 17h00</strong>) ; un collègue me remplace sur mon site.",
  "Je suis disponible toute la journée de <strong>09h00 à 12h30</strong> et de <strong>13h30 à 17h00</strong>, depuis un endroit calme avec une bonne connexion.",
  "Je peux suivre l'intégralité de la journée de formation à distance, sur les créneaux <strong>09h00 – 12h30</strong> et <strong>13h30 – 17h00</strong>, sans contrainte particulière.",
  "Je suis disponible toute la journée (<strong>09h00 – 12h30</strong> et <strong>13h30 – 17h00</strong>) et je suivrai la formation depuis la salle mise à disposition par mon employeur.",
  "Disponibilité complète sur la journée de formation (<strong>09h00 – 12h30</strong> / <strong>13h30 – 17h00</strong>). J'ai fait le test de connexion proposé.",
  "La journée de formation, je suis disponible de <strong>09h00 à 12h30</strong> et de <strong>13h30 à 17h00</strong> ; mes horaires habituels du matin ont été décalés.",
  "Je suis disponible sur les plages <strong>09h00 – 12h30</strong> et <strong>13h30 – 17h00</strong> de la journée, et je consulterai l'espace e-learning le soir.",
  "Je suivrai la journée de formation en classe virtuelle (<strong>09h00 – 12h30</strong> / <strong>13h30 – 17h00</strong>) et je prévois de relire les fiches à retenir la semaine suivante.",
  "Aucune contrainte sur les créneaux <strong>09h00 – 12h30</strong> et <strong>13h30 – 17h00</strong> de la journée. Mon employeur a validé mon absence de poste.",
];

/** Réponses d'évaluation des besoins propres à la formation Hygiène et santé professionnelle 7 h, différentes pour chaque stagiaire. */
export function getHSP7EvalBesoins(
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  hasEntreprise: boolean,
  idx?: number,
) {
  const seed = hsp7Seed(s.nom, s.prenom);
  const fem = isFeminin(s.civilite, s.prenom);
  const base = baseIndex(idx, s.nom, s.prenom);
  const profil = profilHSP7(idx, s.nom, s.prenom);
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
      ? "Formation financée par l'entreprise dans le cadre de son plan de développement des compétences."
      : "Financement personnel",
    projetPro: entAccords(profil.projet, fem),
    handicap: pick(BESOINS_HANDICAP, 6),
    // Les disponibilités suivent le nom du stagiaire : elles sont aussi lues hors de la session
    // (getDisponibilitesAnswer), sans rang, et doivent rester identiques partout.
    disponibilites: accorder(BESOINS_DISPOS[seed % BESOINS_DISPOS.length], fem),
  };
}
