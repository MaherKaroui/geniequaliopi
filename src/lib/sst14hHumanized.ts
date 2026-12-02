// ---------------------------------------------------------------------------
// « Sauveteur secouriste du travail (SST) – formation initiale – 14 h » — moteur de réponses HUMANISÉES
// Formation initiale SST selon le référentiel de l'INRS : 14 h sur 2 jours, en présentiel (gestes pratiqués
// sur mannequins), 4 à 10 participants ; certificat de Sauveteur Secouriste du Travail délivré par l'INRS
// au candidat qui valide toutes les compétences, valable 24 mois.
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
// L'Atelier Verdier, cité dans les copies, est l'entreprise FICTIVE du support de cours.
// ---------------------------------------------------------------------------

const normalize = (s?: string) =>
  (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toUpperCase();

/**
 * Vrai pour la formation exemple « Sauveteur secouriste du travail (SST) – formation initiale – 14 h ».
 * Reconnue par son INTITULÉ seulement : « sauveteur(s) secouriste(s) du travail », « SST formation initiale »,
 * « formation initiale SST », « SST » seul (accents et casse indifférents).
 * Jamais pour le maintien et l'actualisation des compétences (MAC SST, recyclage), ni pour les formations
 * de formateur SST, ni pour un diplôme, ni quand un code de répertoire est saisi.
 */
export function isSST14Formation(intitule?: string, code?: string): boolean {
  const c = (code || "").toUpperCase().replace(/\s/g, "");
  if (/^R[N]CP\d|^R[S]\d/.test(c)) return false;
  const t = normalize(intitule).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[^a-z0-9']+/g, " ").trim();
  if (!t) return false;
  if (/\b(cap|bac|bts|cqp|tp|r[n]cp|r[s] ?\d{3,4}|titre pro|diplome|bilan de competences|vae)\b/.test(t)) return false;
  if (/\b(mac|recyclage|maintien|actualisation|formateurs?)\b/.test(t)) return false;
  if (/\bsauveteurs? secouristes? du travail\b/.test(t)) return true;
  if (/\bsst\b/.test(t) && /\bformation initiale\b/.test(t)) return true;
  return /^(formation )?sst( 14 ?h(eures)?)?$/.test(t);
}

/** Empreinte déterministe et bien répartie à partir du nom + prénom. */
export function sst14Seed(nom?: string, prenom?: string): number {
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
  typeof idx === "number" && idx >= 0 ? idx : sst14Seed(nom, prenom) % 9973;

// ---------------------------------------------------------------------------
// Questions ouvertes de positionnement — ordre des 10 mises en situation :
// diagnostic, cadre et rôle du SST, protéger, examiner, alerter, saignement et étouffement,
// malaise / brûlure / inconscience / arrêt cardiaque, organisation de la prévention, repérer les dangers, informer
// ---------------------------------------------------------------------------
export const SST14_QUESTIONS_OUVERTES: {
  debut: { question: string; reponseAttendue: string }[];
  fin: { question: string; reponseAttendue: string }[];
} = {
  debut: [
    { question: "Que feriez-vous spontanément si un collègue se blessait gravement devant vous au travail ?", reponseAttendue: "Réaction décrite honnêtement ; idée qu'il faut protéger, alerter et agir sans aggraver l'état de la victime ; repérage des erreurs fréquentes (transport en voiture, geste non maîtrisé)." },
    { question: "À votre avis, quel est le rôle d'un sauveteur secouriste du travail dans l'entreprise ?", reponseAttendue: "Salarié formé aux premiers secours qui intervient dans la limite de ses compétences en attendant les secours ; obligation de porter secours ; organisation des secours par l'employeur ; rôle en prévention." },
    { question: "Avant de vous approcher d'une victime, à quoi faites-vous attention ?", reponseAttendue: "Dangers persistants pour soi, la victime et les autres ; supprimer ou isoler le danger ; ne pas s'exposer ; dégagement d'urgence seulement en cas de danger réel, vital et imminent." },
    { question: "Comment savez-vous si la vie d'une victime est en danger ?", reponseAttendue: "Recherche dans l'ordre : saignement abondant, étouffement, réponse, respiration ; puis autres signes ; résultat à atteindre." },
    { question: "Quels numéros d'urgence connaissez-vous, et que dites-vous aux secours ?", reponseAttendue: "15, 18, 112, 114 ; message d'alerte complet (numéro de rappel, lieu, nature de l'accident, victimes, état, gestes réalisés) ; ne pas raccrocher le premier ; faire alerter par un témoin." },
    { question: "Que faites-vous face à une personne qui saigne beaucoup ou qui s'étouffe ?", reponseAttendue: "Compression directe, pansement compressif, garrot si nécessaire ; claques dans le dos puis compressions abdominales en cas d'obstruction totale ; variantes selon la victime." },
    { question: "Que faites-vous face à une personne qui fait un malaise, qui s'est brûlée ou qui ne répond plus ?", reponseAttendue: "Malaise : repos, questions, alerte ; brûlure : refroidir à l'eau tempérée ; victime qui ne répond pas et respire : position latérale de sécurité ; ne respire pas : réanimation cardio-pulmonaire et défibrillateur." },
    { question: "Qui s'occupe de la prévention des risques professionnels dans votre entreprise ?", reponseAttendue: "Employeur, salarié désigné compétent, CSE, service de prévention et de santé au travail, CARSAT ou CRAMIF, INRS, inspection du travail ; document unique ; principes généraux de prévention." },
    { question: "Quelles situations dangereuses repérez-vous à votre poste de travail ?", reponseAttendue: "Situations concrètes repérées ; distinction danger, situation dangereuse, dommage ; idée de mesures de prévention à proposer." },
    { question: "À qui signalez-vous un danger que vous avez remarqué au travail, et comment ?", reponseAttendue: "Responsable hiérarchique et personnes désignées dans l'organisation de la prévention ; oral et écrit (fiche, registre) ; contenu factuel du signalement ; suivi." },
  ],
  fin: [
    { question: "Si un collègue se blessait devant vous, comment interviendriez-vous désormais ?", reponseAttendue: "Plan d'intervention SST : protéger, examiner, faire alerter ou alerter, secourir, surveiller ; erreurs à éviter (transport en voiture, geste non appris)." },
    { question: "Quel est votre rôle de SST dans l'organisation des secours, et quel est son cadre juridique ?", reponseAttendue: "L4121-1, R4224-14, R4224-15, R4224-16 du code du travail ; article 223-6 du code pénal ; intervention dans la limite de ses compétences ; chaîne des secours ; certificat valable 24 mois et MAC SST." },
    { question: "Comment protégez-vous de façon adaptée avant d'intervenir ?", reponseAttendue: "Dangers persistants repérés pour soi, la victime et les autres ; suppression ou isolement du danger (arrêt de machine, coupure du courant, balisage) ; dégagement d'urgence seulement si danger réel, vital, imminent et impossible à supprimer." },
    { question: "Comment examinez-vous la victime et définissez-vous le résultat à atteindre ?", reponseAttendue: "Saigne-t-elle abondamment ? s'étouffe-t-elle ? répond-elle ? respire-t-elle ? (10 secondes au plus après libération des voies aériennes) ; autres signes ; résultat à atteindre selon les signes." },
    { question: "Comment garantissez-vous une alerte qui fait arriver les bons secours ?", reponseAttendue: "15, 18, 112, 114 et organisation interne ; message complet ; faire alerter par un témoin qui revient rendre compte ; accueil et guidage des secours." },
    { question: "Quelle est votre conduite à tenir face à un saignement abondant et à un étouffement ?", reponseAttendue: "Compression directe, allonger, pansement compressif, garrot si compression impossible ou inefficace avec heure notée ; obstruction totale : jusqu'à 5 claques dans le dos puis jusqu'à 5 compressions abdominales, compressions thoraciques chez la femme enceinte, la personne obèse et le nourrisson ; obstruction partielle : encourager à tousser et alerter." },
    { question: "Quelle est votre conduite à tenir face à un malaise, une brûlure, une victime inconsciente qui respire et un arrêt cardiaque ?", reponseAttendue: "Malaise : repos, questions, alerte au 15, consignes ; brûlure : refroidir à l'eau tempérée, particularités chimique et électrique ; position latérale de sécurité ; réanimation cardio-pulmonaire (100 à 120 compressions par minute, 5 à 6 cm chez l'adulte, 30 compressions et 2 insufflations) et DAE dès que possible." },
    { question: "Comment situez-vous votre rôle de SST dans l'organisation de la prévention de l'entreprise ?", reponseAttendue: "Acteurs internes et externes ; document unique ; accidents du travail et maladies professionnelles ; 9 principes généraux de prévention (L4121-2)." },
    { question: "Comment repérez-vous une situation dangereuse et quelles actions de prévention proposez-vous ?", reponseAttendue: "Mécanisme danger, situation dangereuse, événement déclencheur, dommage ; suppression ou réduction du risque dans la limite de son champ de compétences ; pistes d'amélioration réalistes." },
    { question: "Comment informez-vous les personnes désignées d'une situation dangereuse repérée ?", reponseAttendue: "À qui (responsable, personnes désignées), comment (oral, fiche de signalement, registre), quoi (faits, danger, personnes exposées, mesures immédiates, pistes) ; suivi des suites données." },
  ],
};

// ---------------------------------------------------------------------------
// Positionnement de DÉBUT — 10 questions × 12 variantes [réponse, score]
// Le score suit le contenu : 0 = ne sait pas ou se trompe, 0,5 = notion partielle.
// Aucune réponse à 1 au début : au plus 5 / 10.
// ---------------------------------------------------------------------------
type Rep = [string, number];

const DEBUT: Rep[][] = [
  // Q1 — réaction spontanée (diagnostic)
  [
    ["Je l'emmènerais tout de suite aux urgences avec ma voiture.", 0],
    ["J'appellerais les secours et je resterais avec lui.", 0.5],
    ["Je ne sais pas, je crois que je paniquerais.", 0],
    ["J'appuierais sur la plaie pour arrêter le sang.", 0.5],
    ["J'irais chercher quelqu'un d'autre, je ne veux pas faire de bêtise.", 0],
    ["Je préviendrais mon chef et j'appellerais le 15.", 0.5],
    ["Je lui donnerais un verre d'eau et un sucre.", 0],
    ["Je ferais attention à la machine avant de m'approcher.", 0.5],
    ["Je le relèverais pour voir s'il peut marcher.", 0],
    ["Je chercherais la trousse de secours et j'appellerais à l'aide.", 0.5],
    ["J'attendrais que le sauveteur de l'entreprise arrive.", 0],
    ["Je le rassurerais et je ferais appeler les pompiers.", 0.5],
  ],
  // Q2 — rôle du SST
  [
    ["C'est quelqu'un qui remplace le médecin dans l'entreprise.", 0],
    ["C'est un salarié formé pour faire les premiers gestes en attendant les secours.", 0.5],
    ["Je ne sais pas ce que veut dire SST.", 0],
    ["Il s'occupe des blessés, je crois que c'est obligatoire dans certaines entreprises.", 0.5],
    ["C'est le responsable de la sécurité qui décide de tout.", 0],
    ["Il porte secours et il connaît les numéros d'urgence.", 0.5],
    ["Il transporte les blessés à l'hôpital.", 0],
    ["Il intervient en cas d'accident, mais seulement avec ce qu'il a appris.", 0.5],
    ["C'est surtout pour les gros chantiers, pas pour nous.", 0],
    ["Il aide aussi à éviter les accidents, je pense.", 0.5],
    ["Je pense que c'est le rôle des pompiers, pas des salariés.", 0],
    ["On doit tous aider une personne en danger, c'est la loi.", 0.5],
  ],
  // Q3 — protéger
  [
    ["Je cours vers la victime sans regarder autour.", 0],
    ["Je regarde s'il y a encore un danger, comme une machine qui tourne.", 0.5],
    ["Je ne sais pas.", 0],
    ["Je coupe le courant si quelqu'un s'est électrocuté.", 0.5],
    ["Je déplace toujours la victime pour la mettre à l'abri.", 0],
    ["Je fais attention à ne pas me blesser moi aussi.", 0.5],
    ["Je touche la victime pour voir si elle bouge, même si elle est contre un câble.", 0],
    ["J'éloigne les gens qui regardent.", 0.5],
    ["Je n'ai pas le temps de réfléchir, il faut aller vite.", 0],
    ["Je mets un panneau ou je balise la zone.", 0.5],
    ["Je laisse la machine en marche pour ne pas la dérégler.", 0],
    ["J'arrête le chariot ou la machine avant d'approcher.", 0.5],
  ],
  // Q4 — examiner
  [
    ["Je ne saurais pas le voir.", 0],
    ["Si elle ne respire plus, c'est grave.", 0.5],
    ["Je prends son pouls au poignet pendant une minute.", 0],
    ["Je lui parle pour voir si elle répond.", 0.5],
    ["Si elle a mal, c'est que tout va bien.", 0],
    ["Si elle saigne beaucoup, c'est urgent.", 0.5],
    ["Je la secoue fort pour la réveiller.", 0],
    ["Je regarde si sa poitrine se soulève.", 0.5],
    ["J'attends les secours, ce sont eux qui examinent.", 0],
    ["Si elle ne peut plus parler et se tient la gorge, elle s'étouffe.", 0.5],
    ["Je regarde surtout si elle a des bleus.", 0],
    ["Je lui demande où elle a mal et si elle peut bouger.", 0.5],
  ],
  // Q5 — alerter
  [
    ["Le 17, je crois, pour tout.", 0],
    ["Le 15 pour le SAMU et le 18 pour les pompiers.", 0.5],
    ["Je ne connais aucun numéro par cœur.", 0],
    ["Le 112, qui marche partout en Europe.", 0.5],
    ["Je dis juste qu'il y a un blessé et je raccroche vite.", 0],
    ["Je donne l'adresse et je dis ce qui s'est passé.", 0.5],
    ["J'appelle d'abord la famille de la victime.", 0],
    ["Je reste au téléphone tant qu'on me pose des questions.", 0.5],
    ["J'envoie un mail au responsable.", 0],
    ["Je demande à un collègue d'appeler pendant que je reste avec la victime.", 0.5],
    ["J'appelle le standard et j'attends qu'il s'en occupe.", 0],
    ["J'explique combien il y a de blessés et dans quel état ils sont.", 0.5],
  ],
  // Q6 — saignement et étouffement
  [
    ["Je mets un garrot à chaque fois que ça saigne.", 0],
    ["J'appuie fort sur la plaie avec un tissu propre.", 0.5],
    ["Je fais boire de l'eau à la personne qui s'étouffe.", 0],
    ["Je tape dans le dos de quelqu'un qui s'étouffe.", 0.5],
    ["Je lave la plaie et j'attends que ça s'arrête.", 0],
    ["J'ai déjà entendu parler de la méthode de Heimlich, sans savoir la faire.", 0.5],
    ["Je mets les doigts dans la bouche pour retirer ce qui bloque.", 0],
    ["J'allonge la personne qui saigne et j'appelle les secours.", 0.5],
    ["Je ne sais pas du tout.", 0],
    ["Je mets des gants avant de toucher le sang.", 0.5],
    ["Je fais lever les bras de la personne qui s'étouffe.", 0],
    ["Si elle tousse, je la laisse tousser.", 0.5],
  ],
  // Q7 — malaise, brûlure, inconscience, arrêt cardiaque
  [
    ["Je lui donne un médicament que j'ai sur moi.", 0],
    ["Je mets la brûlure sous l'eau.", 0.5],
    ["Je mets du beurre ou de la crème sur la brûlure.", 0],
    ["Je mets la personne qui ne répond plus sur le côté.", 0.5],
    ["Je fais marcher la personne qui fait un malaise.", 0],
    ["Je fais un massage cardiaque si elle ne respire plus, mais je ne sais pas bien comment.", 0.5],
    ["Je ne touche pas au défibrillateur, c'est pour les médecins.", 0],
    ["Je fais asseoir la personne qui se sent mal.", 0.5],
    ["Je perce les cloques de la brûlure.", 0],
    ["Il y a un défibrillateur à l'accueil, il parle tout seul je crois.", 0.5],
    ["J'attends que la personne se réveille seule.", 0],
    ["J'appelle le 15 si quelqu'un a mal à la poitrine.", 0.5],
  ],
  // Q8 — organisation de la prévention
  [
    ["Personne, chacun fait attention à soi.", 0],
    ["Le patron, c'est lui qui est responsable.", 0.5],
    ["Je ne sais pas.", 0],
    ["Il y a un document sur les risques, mais je ne l'ai jamais lu.", 0.5],
    ["C'est l'assurance qui s'en occupe.", 0],
    ["Les représentants du personnel parlent parfois de sécurité.", 0.5],
    ["C'est uniquement le travail de l'inspection du travail.", 0],
    ["Le médecin du travail donne des conseils.", 0.5],
    ["La prévention, ce sont juste les affiches.", 0],
    ["Le chef d'atelier fait respecter les consignes.", 0.5],
    ["Il n'y a pas de prévention dans une petite entreprise.", 0],
    ["Il y a un collègue chargé de la sécurité chez nous.", 0.5],
  ],
  // Q9 — repérer les dangers
  [
    ["Il n'y a pas de danger à mon poste.", 0],
    ["Les machines qui coupent, à l'atelier.", 0.5],
    ["Je ne vois pas.", 0],
    ["Le chariot qui passe près des piétons.", 0.5],
    ["Les accidents, c'est la faute à pas de chance.", 0],
    ["Les câbles électriques qui traînent par terre.", 0.5],
    ["Le danger, c'est seulement quand on se blesse.", 0],
    ["Les escabeaux et le travail en hauteur sur chantier.", 0.5],
    ["Il suffit de faire attention.", 0],
    ["La poussière de bois et le bruit.", 0.5],
    ["Je n'y pense jamais.", 0],
    ["Les cartons lourds et les palettes mal rangées.", 0.5],
  ],
  // Q10 — informer
  [
    ["Je ne dis rien, ce n'est pas mon rôle.", 0],
    ["Je le dis à mon responsable.", 0.5],
    ["Je ne sais pas à qui le dire.", 0],
    ["Je le note dans le cahier de l'atelier.", 0.5],
    ["J'attends qu'il y ait un accident pour en parler.", 0],
    ["J'en parle aux représentants du personnel.", 0.5],
    ["Je le dis aux collègues à la pause, ça suffit.", 0],
    ["J'envoie un mail pour garder une trace.", 0.5],
    ["Je règle moi-même le problème, même si je ne sais pas faire.", 0],
    ["Je préviens tout de suite si c'est vraiment dangereux.", 0.5],
    ["Je ne veux pas passer pour quelqu'un qui se plaint.", 0],
    ["Je décris ce que j'ai vu à mon chef d'équipe.", 0.5],
  ],
];

// ---------------------------------------------------------------------------
// Positionnement de FIN — 10 questions × 12 variantes [réponse, score]
// ---------------------------------------------------------------------------
const FIN: Rep[][] = [
  [
    ["Je suis le plan d'intervention : protéger, examiner, faire alerter, secourir, puis surveiller jusqu'aux secours.", 1],
    ["Je ne transporte plus jamais un blessé dans ma voiture : je fais venir les secours.", 1],
    ["Pour Thomas à l'atelier, j'aurais d'abord arrêté la scie, puis comprimé la plaie et fait alerter.", 1],
    ["Je reste calme, je prends la situation en main et je donne des consignes claires aux témoins.", 1],
    ["Je ne fais que les gestes que j'ai appris et pratiqués sur mannequin.", 1],
    ["Je fais apporter la trousse de secours et je sais où elle se trouve.", 0.5],
    ["Je protège d'abord, même quand j'ai envie de me précipiter vers la victime.", 1],
    ["Je surveille la victime et je lui parle jusqu'à l'arrivée des secours.", 0.5],
    ["J'organise : un collègue alerte, un autre va accueillir les secours.", 1],
    ["J'examine la victime avant de choisir le geste à faire.", 1],
    ["Je me sens capable d'intervenir, même si j'aurai sûrement le trac.", 0.5],
    ["Je relis ma fiche réflexe de temps en temps pour garder les bons gestes.", 0.5],
  ],
  [
    ["L'employeur doit assurer la sécurité (L4121-1) et organiser les premiers secours (R4224-16).", 1],
    ["Le code pénal, article 223-6, oblige à porter secours si on peut le faire sans risque.", 1],
    ["Un membre du personnel est formé aux premiers secours dans chaque atelier où sont accomplis des travaux dangereux (R4224-15).", 1],
    ["J'agis dans la limite de mes compétences, je ne remplace pas les secours spécialisés.", 1],
    ["Le matériel de premiers secours doit être adapté aux risques et facilement accessible (R4224-14).", 1],
    ["Mon certificat est valable 24 mois ; je devrai suivre un MAC SST de 7 heures.", 1],
    ["Je suis un maillon de la chaîne des secours, entre le témoin et les secours spécialisés.", 1],
    ["Les consignes de secours de l'entreprise disent qui alerter et où est le matériel.", 0.5],
    ["Le plan d'intervention SST est le même pour tous les sauveteurs.", 0.5],
    ["Je sais maintenant qu'il faut un document sur l'organisation des secours.", 0.5],
    ["Si je fais les gestes appris, de bonne foi, je fais ce qu'on attend de moi.", 0.5],
    ["Je connais les SST de mon site et je sais comment les joindre.", 0.5],
  ],
  [
    ["Je cherche les dangers persistants pour moi, pour la victime et pour les autres.", 1],
    ["Si je peux, je supprime le danger : arrêt d'urgence de la machine, coupure du courant.", 1],
    ["Si je ne peux pas le supprimer, je l'isole : balisage, interdiction d'accès.", 1],
    ["Je ne touche une victime électrisée qu'après coupure du courant.", 1],
    ["Le dégagement d'urgence, c'est seulement si le danger est réel, vital et imminent et impossible à supprimer.", 1],
    ["Sur la route, je balise de chaque côté avec un gilet haute visibilité.", 1],
    ["En cas d'odeur de gaz, je n'actionne aucun interrupteur et je fais évacuer.", 1],
    ["Je fais éloigner les curieux pour qu'ils ne se mettent pas en danger.", 0.5],
    ["Pour Mehdi, j'aurais coupé le moteur du chariot et balisé les palettes instables.", 0.5],
    ["Je ne me mets jamais en danger, sinon il y a deux victimes.", 1],
    ["Je repère où sont les arrêts d'urgence de l'atelier.", 0.5],
    ["Je demande de l'aide si le danger est trop important pour moi.", 0.5],
  ],
  [
    ["J'examine dans l'ordre : saigne-t-elle abondamment ? s'étouffe-t-elle ? répond-elle ? respire-t-elle ?", 1],
    ["Pour la respiration, je bascule la tête en arrière et je regarde, j'écoute, je sens pendant 10 secondes au plus.", 1],
    ["Je lui demande de serrer ma main et d'ouvrir les yeux pour voir si elle répond.", 1],
    ["Un saignement abondant imbibe un mouchoir en quelques secondes.", 1],
    ["Ensuite je cherche les autres signes : plaie, brûlure, douleur qui empêche de bouger, malaise.", 1],
    ["Je définis le résultat à atteindre selon ce que j'ai trouvé.", 1],
    ["Je traite tout de suite une détresse vitale avant de continuer l'examen.", 1],
    ["Je note ce que j'ai observé pour le dire aux secours.", 0.5],
    ["Je demande à la victime ce qu'elle ressent.", 0.5],
    ["Si elle ne répond pas et ne respire pas, c'est un arrêt cardiaque.", 1],
    ["Je ne bouge pas une victime qui a mal au dos ou au cou.", 0.5],
    ["L'examen m'aide à donner un message d'alerte précis.", 0.5],
  ],
  [
    ["15 pour le SAMU, 18 pour les pompiers, 112 partout en Europe, 114 par SMS.", 1],
    ["Message : numéro de rappel, adresse précise, nature de l'accident, nombre de victimes, état, gestes faits.", 1],
    ["Je ne raccroche que lorsque mon interlocuteur me le dit.", 1],
    ["Je fais alerter par un témoin et je lui demande de revenir me rendre compte.", 1],
    ["J'envoie quelqu'un à l'entrée pour guider les secours jusqu'à la victime.", 1],
    ["Je suis aussi les consignes internes : prévenir le responsable et le standard.", 1],
    ["Je précise l'accès exact : bâtiment, porte, étage, atelier.", 1],
    ["Le 114 sert aux personnes sourdes ou malentendantes.", 0.5],
    ["Je reste près de la victime pendant que le témoin appelle.", 0.5],
    ["Je réponds aux questions du médecin régulateur et j'applique ses consignes.", 1],
    ["J'ai noté les numéros d'urgence dans mon téléphone.", 0.5],
    ["Je fais dégager le passage pour les secours.", 0.5],
  ],
  [
    ["Saignement abondant : compression directe avec la main protégée, j'allonge la victime et je fais alerter.", 1],
    ["Si je dois me libérer, je mets un pansement compressif.", 1],
    ["Le garrot, seulement si la compression est impossible ou inefficace, et je note l'heure de pose.", 1],
    ["Obstruction totale : jusqu'à 5 claques dans le dos, puis jusqu'à 5 compressions abdominales.", 1],
    ["Chez la femme enceinte ou la personne obèse, je fais des compressions thoraciques.", 1],
    ["Si la personne tousse encore, je l'encourage à tousser et j'alerte, sans taper.", 1],
    ["Chez le nourrisson, claques dans le dos sur l'avant-bras puis compressions thoraciques.", 1],
    ["Je ne desserre jamais un garrot posé.", 0.5],
    ["Je me lave les mains après avoir été en contact avec du sang.", 0.5],
    ["Si la victime perd connaissance, je commence la réanimation.", 1],
    ["Je couvre la victime et je la rassure.", 0.5],
    ["J'ai pratiqué les claques et les compressions sur le mannequin.", 0.5],
  ],
  [
    ["Malaise : repos, questions sur ce qu'elle ressent et ses traitements, alerte au 15, consignes du médecin.", 1],
    ["Brûlure : je refroidis le plus tôt possible à l'eau tempérée.", 1],
    ["Victime qui ne répond pas et respire : position latérale de sécurité et surveillance.", 1],
    ["Arrêt cardiaque : 30 compressions et 2 insufflations, et le DAE dès qu'il arrive.", 1],
    ["Les compressions se font à 100 à 120 par minute, sur 5 à 6 cm chez l'adulte.", 1],
    ["Brûlure électrique : je coupe le courant avant de toucher et j'alerte toujours.", 1],
    ["Brûlure chimique : j'arrose abondamment et je retire les vêtements imbibés en me protégeant.", 1],
    ["Je ne donne pas à boire sans avis médical.", 0.5],
    ["Le défibrillateur me guide avec sa voix, je suis ses instructions.", 1],
    ["Je ne bouge pas une victime qui a un traumatisme, je lui demande de rester immobile.", 0.5],
    ["Je surveille la respiration de la victime en PLS.", 0.5],
    ["J'ai pratiqué la réanimation sur les mannequins adulte, enfant et nourrisson.", 0.5],
  ],
  [
    ["L'employeur est responsable ; il s'appuie sur le salarié désigné compétent, le CSE et le service de prévention et de santé au travail.", 1],
    ["La CARSAT, ou la CRAMIF en Île-de-France, accompagne l'entreprise en prévention.", 1],
    ["L'INRS produit les ressources de référence et pilote le dispositif SST.", 1],
    ["Le document unique recense les risques et les mesures de prévention.", 1],
    ["Les 9 principes généraux de prévention commencent par éviter les risques.", 1],
    ["La protection collective passe avant la protection individuelle.", 1],
    ["Un accident du travail survient par le fait ou à l'occasion du travail.", 1],
    ["Une maladie professionnelle peut être reconnue lorsqu'elle figure dans un tableau.", 0.5],
    ["L'inspection du travail contrôle l'application de la réglementation.", 0.5],
    ["En tant que SST, je contribue au document unique en faisant remonter ce que je vois.", 1],
    ["Je sais maintenant qui est le salarié chargé de la prévention chez nous.", 0.5],
    ["Le médecin du travail conseille l'employeur et les salariés.", 0.5],
  ],
  [
    ["Danger, situation dangereuse, événement déclencheur, dommage : c'est le mécanisme que j'utilise.", 1],
    ["Le chariot est le danger ; le piéton dans l'allée, c'est la situation dangereuse.", 1],
    ["La meilleure mesure est de supprimer le danger, puis de protéger collectivement.", 1],
    ["Séparer les piétons et le chariot est plus efficace qu'un simple gilet.", 1],
    ["J'agis dans la limite de mon champ de compétences, sans modifier une installation.", 1],
    ["Un presque-accident révèle une situation dangereuse à traiter.", 1],
    ["J'ai repéré à mon poste une situation dangereuse et proposé une piste d'amélioration.", 1],
    ["Je dégage une allée encombrée quand je peux le faire sans risque.", 0.5],
    ["Le carter d'une machine est une protection collective.", 0.5],
    ["Mes propositions doivent être concrètes et réalistes.", 1],
    ["Je regarde mon poste avec un œil de prévention.", 0.5],
    ["Je pense aux personnes exposées, pas seulement à moi.", 0.5],
  ],
  [
    ["J'informe mon responsable et les personnes désignées dans l'organisation de la prévention.", 1],
    ["À l'oral pour aller vite, puis par écrit sur la fiche de signalement ou le registre.", 1],
    ["Je décris les faits, le danger, les personnes exposées, les mesures prises et mes propositions.", 1],
    ["Je ne juge personne : je décris ce que j'ai observé.", 1],
    ["Je m'informe des suites données et je relance si rien ne bouge.", 1],
    ["En cas de danger grave et imminent, j'alerte immédiatement l'employeur.", 1],
    ["La trace écrite sert à suivre le traitement et à compléter le document unique.", 1],
    ["Je signale aussi une trousse de secours incomplète.", 0.5],
    ["Je n'attends pas l'accident pour signaler.", 0.5],
    ["Les représentants du personnel au CSE peuvent aussi être informés.", 0.5],
    ["J'ai rédigé un signalement sur la rallonge abîmée du chantier.", 1],
    ["Je garde une copie de mes signalements.", 0.5],
  ],
];

/** Décalages de permutation des 10 questions ouvertes de début (choisis pour étaler les notes). */
const SEL_DEBUT = [54, 51, 45, 45, 4, 8, 57, 36, 47, 13];

export function getSST14AutoAnswers(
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
export function sst14NoteDebutSur20(idx?: number, nom?: string, prenom?: string): number {
  return NOTES_DEBUT_SUR_20[rang(baseIndex(idx, nom, prenom), 23, NOTES_DEBUT_SUR_20.length)];
}

/** Bonnes réponses au QCM de positionnement de début (10 questions → 2 à 6). */
export function sst14BonnesQcmDebut(nbQuestions: number, idx?: number, nom?: string, prenom?: string): number {
  return Math.floor((sst14NoteDebutSur20(idx, nom, prenom) / 20) * nbQuestions);
}

/**
 * Réponses au QCM de positionnement de début : exactement le nombre de bonnes réponses de
 * `sst14BonnesQcmDebut`, les autres sur une option fausse (déterministe).
 */
export function sst14ReponsesQcmDebut(
  questions: { options: string[]; correctIndex: number }[],
  idx: number,
  nom?: string,
  prenom?: string,
): number[] {
  const n = questions.length;
  const bonnes = sst14BonnesQcmDebut(n, idx, nom, prenom);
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
export function sst14NoteExercice(stagiaireIdx: number, exerciceIdx: number, estQcm: boolean): number {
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
    besoin: "Devenir sauveteur secouriste du travail pour l'atelier, où sont utilisées des machines dangereuses.",
    objectif: "Je veux savoir réagir tout de suite si un collègue se blesse sur une machine : arrêter le danger, arrêter un saignement, alerter.",
    projet: "Elle me permettra d'être l'un des SST de l'atelier et de rassurer mes collègues.",
    attentes: "L'entreprise attend que {le_sal} puisse intervenir sur un accident à l'atelier en attendant les secours.",
    missions: "Travail du bois sur machines (scie, toupie, raboteuse), assemblage et finition de mobilier.",
    contribution: "Elle doit assurer la présence d'un SST formé dans l'atelier pendant toutes les heures de production.",
  },
  {
    besoin: "Savoir alerter et organiser les secours depuis l'accueil et le standard de l'entreprise.",
    objectif: "Mon objectif est de connaître les numéros d'urgence, le message d'alerte et la façon de guider les secours jusqu'à la victime.",
    projet: "Elle m'aidera à devenir la personne de référence pour l'alerte et l'accueil des secours sur le site.",
    attentes: "Nous attendons que {le_sal} sache déclencher l'alerte, accueillir les secours et intervenir sur une victime.",
    missions: "Accueil, standard téléphonique, gestion administrative, suivi des fournisseurs.",
    contribution: "Elle doit fiabiliser l'alerte et raccourcir le délai d'arrivée des secours auprès de la victime.",
  },
  {
    besoin: "Porter secours en cas d'accident lié à la circulation des chariots dans l'entrepôt.",
    objectif: "Je souhaite savoir protéger la zone, examiner un collègue heurté et pratiquer les bons gestes en attendant les secours.",
    projet: "Elle me permettra de proposer des améliorations de la circulation dans l'entrepôt.",
    attentes: "L'entreprise attend que {le_sal} intervienne en cas d'accident dans l'entrepôt et signale les situations dangereuses.",
    missions: "Conduite de chariot élévateur, réception et rangement des marchandises, préparation des livraisons.",
    contribution: "Elle doit renforcer la sécurité de l'entrepôt, zone où circulent piétons et chariots.",
  },
  {
    besoin: "Être capable d'intervenir seul{e} sur un chantier de pose, loin des secours de l'entreprise.",
    objectif: "Mon objectif est de savoir alerter avec une adresse de chantier précise et porter secours à un collègue en attendant les secours.",
    projet: "Elle m'aidera à sécuriser les chantiers où nous sommes souvent deux ou trois.",
    attentes: "Nous attendons que {le_sal} puisse porter secours sur les chantiers extérieurs et connaisse la conduite à tenir face à une chute.",
    missions: "Pose d'agencements et de menuiseries chez les clients, travail sur escabeau et échafaudage roulant.",
    contribution: "Elle doit garantir la présence d'un sauveteur formé dans chaque équipe de pose.",
  },
  {
    besoin: "Remplacer le dernier SST de l'équipe, parti à la retraite, pour respecter l'organisation des secours.",
    objectif: "Je veux obtenir le certificat de SST et connaître mon rôle dans l'organisation des secours de l'entreprise.",
    projet: "Elle me permettra d'encadrer mon équipe en sachant comment réagir en cas d'accident.",
    attentes: "L'entreprise attend que {le_sal} reprenne le rôle de SST de l'équipe et participe à la mise à jour des consignes de secours.",
    missions: "Encadrement de l'équipe de l'atelier, organisation de la production, contrôle des machines.",
    contribution: "Elle doit maintenir le nombre de SST prévu par l'organisation des secours de l'entreprise.",
  },
  {
    besoin: "Savoir réagir face à un malaise ou un arrêt cardiaque, y compris avec le défibrillateur de l'entreprise.",
    objectif: "Mon objectif est de maîtriser la réanimation cardio-pulmonaire et l'utilisation du DAE installé dans le hall.",
    projet: "Elle m'aidera à ne plus avoir peur d'utiliser le défibrillateur.",
    attentes: "Nous attendons que {le_sal} sache utiliser le défibrillateur et pratiquer la réanimation en attendant les secours.",
    missions: "Entretien des locaux et des abords du site, petites interventions dans les bureaux et les ateliers.",
    contribution: "Elle doit rendre le défibrillateur réellement utile en formant des salariés capables de l'utiliser.",
  },
  {
    besoin: "Connaître les gestes face aux coupures, brûlures et projections lors des opérations de maintenance.",
    objectif: "Je souhaite savoir traiter un saignement abondant, une brûlure ou une électrisation pendant une intervention.",
    projet: "Elle me permettra d'intervenir en sécurité et de mieux prévenir les accidents de maintenance.",
    attentes: "L'entreprise attend que {le_sal} sache porter secours et repérer les dangers liés aux interventions de maintenance.",
    missions: "Maintenance des machines à bois, réglage des outils, interventions électriques simples.",
    contribution: "Elle doit réduire la gravité des accidents lors des interventions sur les machines.",
  },
  {
    besoin: "Savoir porter secours aux clients et aux collègues dans un espace accueillant du public.",
    objectif: "Mon objectif est de savoir réagir à un malaise ou à une chute dans le hall d'exposition, en présence de clients.",
    projet: "Elle m'aidera à rassurer les clients et l'équipe en cas d'incident.",
    attentes: "Nous attendons que {le_sal} intervienne en cas de malaise ou de chute dans l'espace d'exposition.",
    missions: "Vente et conseil aux clients dans le hall d'exposition, prise de commandes, suivi des livraisons.",
    contribution: "Elle doit améliorer la prise en charge d'un malaise ou d'une chute en présence de public.",
  },
  {
    besoin: "Contribuer à la prévention en repérant les situations dangereuses de l'entreprise.",
    objectif: "Je veux apprendre à analyser une situation de travail et à proposer des améliorations concrètes à mon responsable.",
    projet: "Elle me permettra de m'impliquer comme élu{e} du CSE sur les questions de santé et de sécurité.",
    attentes: "L'entreprise attend que {le_sal} fasse remonter les situations dangereuses et participe aux actions de prévention.",
    missions: "Fabrication et assemblage de mobilier, participation aux réunions du CSE.",
    contribution: "Elle doit faciliter le dialogue sur la prévention entre la direction et les salariés.",
  },
  {
    besoin: "Savoir réagir face à l'étouffement et aux accidents de la vie courante pendant les pauses.",
    objectif: "Mon objectif est de maîtriser les gestes face à une personne qui s'étouffe, qui saigne ou qui fait un malaise.",
    projet: "Elle m'aidera aussi dans ma vie personnelle, avec mes enfants.",
    attentes: "Nous attendons que {le_sal} sache porter secours à tout salarié en cas d'accident ou de malaise sur le site.",
    missions: "Comptabilité, facturation, relations avec les clients et les fournisseurs.",
    contribution: "Elle doit augmenter le nombre de salariés capables de porter secours dans les bureaux.",
  },
  {
    besoin: "Intervenir en cas d'accident lors des livraisons et des déplacements entre les chantiers.",
    objectif: "Je souhaite savoir protéger une zone d'accident sur la route et porter secours en attendant les secours.",
    projet: "Elle me permettra de me sentir plus serein{e} lors des tournées de livraison.",
    attentes: "L'entreprise attend que {le_sal} sache protéger, alerter et secourir lors des livraisons et des déplacements.",
    missions: "Livraison de mobilier chez les clients, chargement et déchargement du camion, montage sur place.",
    contribution: "Elle doit sécuriser les déplacements et les livraisons de l'entreprise.",
  },
  {
    besoin: "Suivre la formation SST après avoir assisté à un accident sans savoir quoi faire.",
    objectif: "Mon objectif est de ne plus jamais me sentir impuissant{e} face à un collègue blessé.",
    projet: "Elle m'aidera à reprendre confiance et à devenir SST de mon secteur.",
    attentes: "Nous attendons que {le_sal} devienne SST de son secteur et transmette les bons réflexes à ses collègues.",
    missions: "Ponçage, vernissage et finition des pièces de mobilier en cabine.",
    contribution: "Elle doit compléter le réseau de SST de l'entreprise dans le secteur finition.",
  },
];

/** Profil du stagiaire : même résultat dans l'analyse des besoins et dans l'évaluation des besoins. */
function profilSST14(idx: number | undefined, nom?: string, prenom?: string): ProfilBesoin {
  return PROFILS[rang(baseIndex(idx, nom, prenom), 2, PROFILS.length)];
}

function entAccords(txt: string, fem: boolean): string {
  return accorder(txt.replace(/\{le_sal\}/g, fem ? "la salariée" : "le salarié"), fem);
}

export function getSST14Besoin(nom?: string, prenom?: string, civilite?: string, idx?: number): string {
  return entAccords(profilSST14(idx, nom, prenom).besoin, isFeminin(civilite, prenom));
}

// ---------------------------------------------------------------------------
// Mises en situation — production du stagiaire sur l'Atelier Verdier puis son propre poste
// Indices : 0 diagnostic, 1 cadre et rôle du SST, 2 protéger, 3 examiner, 4 alerter,
//           5 saignement et étouffement, 6 malaise / brûlure / inconscience / arrêt cardiaque,
//           7 organisation de la prévention, 8 repérer les dangers, 9 informer ; 8 productions par banque.
// La k-ième production de chaque banque suit le même participant fictif : un stagiaire garde le même
// poste d'un exercice à l'autre.
//   0 atelier machines · 1 accueil et administration · 2 entrepôt et chariot · 3 pose sur chantier
//   4 encadrement d'atelier · 5 entretien des locaux · 6 maintenance · 7 vente en hall d'exposition
// ---------------------------------------------------------------------------
const EXERCICES_PRODUCTIONS: string[][] = [
  // 0 — Diagnostic
  [
    "Je travaille sur les machines de l'atelier. Dans le cas de Thomas, personne n'a arrêté la scie, personne n'a appuyé sur la plaie et un collègue voulait l'emmener en voiture : ce sont trois erreurs. Avant la formation, j'aurais sûrement serré la plaie avec un chiffon et appelé les secours, sans penser à la machine.",
    "Je travaille à l'accueil et à l'administration. Comme Nadia, je n'aurais pas su quel numéro appeler pour Thomas, ni où était la trousse de secours. Je pensais que le SST était une sorte d'infirmier ; je comprends maintenant qu'il intervient en attendant les secours.",
    "Je conduis le chariot dans l'entrepôt. Ce qui m'a frappé{e} dans le cas de Thomas, c'est que personne ne prend la situation en main. Spontanément, j'aurais appelé mon chef ; je ne savais pas qu'il fallait d'abord protéger, puis arrêter le saignement.",
    "Je pose des agencements sur chantier. Sur un chantier, on serait seuls avec Thomas : la voiture me paraissait la solution la plus rapide. Je découvre que c'est déconseillé et qu'il faut faire venir les secours en donnant une adresse précise.",
    "J'encadre une équipe à l'atelier. Le cas de Thomas montre que l'organisation des secours n'est pas connue : pas de trousse localisée, pas de consignes, pas de SST désigné. Avant la formation, j'aurais pris les choses en main, mais sans méthode.",
    "J'assure l'entretien des locaux. J'ai relevé le saignement non arrêté et la trousse introuvable. Avant la formation, j'aurais donné à Thomas un verre d'eau et je l'aurais fait asseoir ; je ne savais pas qu'il fallait comprimer la plaie.",
    "Je fais la maintenance des machines. Dans ce cas, la première chose qui m'inquiète est la scie peut-être encore sous tension : il faut la couper avant de s'approcher de Thomas. Pour le reste, je savais seulement qu'il fallait appeler les secours.",
    "Je travaille au hall d'exposition, au contact des clients. Dans la situation de Thomas, j'ai noté l'hésitation des collègues et l'idée du transport en voiture. Je savais vaguement qu'il fallait appuyer sur une plaie qui saigne, sans savoir le faire correctement.",
  ],
  // 1 — Cadre juridique et rôle du SST
  [
    "L'employeur doit assurer la sécurité et protéger la santé des salariés (L4121-1) ; un membre du personnel est formé aux premiers secours dans chaque atelier où sont accomplis des travaux dangereux (R4224-15), comme notre atelier machines. Le SST agit dans la limite de ses compétences, en suivant le plan d'intervention : protéger, examiner, faire alerter, secourir.",
    "Pour l'organisation des secours, j'ai retenu l'article R4224-16 : l'employeur organise les premiers secours après avis du médecin du travail et les consigne dans un document. À l'accueil, je dois connaître ces consignes et la place du SST dans la chaîne des secours, entre le témoin et les secours spécialisés.",
    "L'article 223-6 du code pénal oblige à porter secours si on peut le faire sans risque pour soi ou pour les autres. Le SST fait seulement les gestes qu'il a appris ; il ne remplace ni le SAMU ni les pompiers.",
    "Sur les chantiers, le matériel de premiers secours doit être adapté aux risques et facilement accessible (R4224-14) : une trousse dans chaque véhicule de pose. Je suis le maillon entre le témoin et les secours spécialisés.",
    "Comme chef d'équipe, je dois connaître le document qui organise les premiers secours de l'entreprise et le nombre de SST prévu. Mon certificat sera valable 24 mois ; un MAC SST de 7 heures permettra de le maintenir.",
    "J'ai retenu que l'employeur a une obligation de sécurité et que le SST agit dans la limite de ses compétences. Le plan d'intervention SST me sert de guide : protéger, examiner, faire alerter ou alerter, secourir, surveiller.",
    "Pour la maintenance, le cadre juridique me rappelle que je n'ai pas à faire de geste que je ne maîtrise pas. L'employeur organise les secours (R4224-16) et l'obligation de porter secours vaut pour tous (article 223-6 du code pénal).",
    "Dans le hall, les clients aussi peuvent avoir besoin de secours. Le SST porte secours en attendant les secours spécialisés ; la chaîne des secours commence par le témoin et se termine par la prise en charge médicale.",
  ],
  // 2 — Protéger
  [
    "A : j'actionne l'arrêt d'urgence de la scie à ruban et j'empêche sa remise en marche avant d'approcher Thomas. B : je coupe le moteur du chariot et je balise la zone des palettes instables. C : je coupe le courant avant de toucher Julie. Le dégagement d'urgence, seulement si le danger est réel, vital et imminent et impossible à supprimer.",
    "Je repère les dangers pour moi, pour la victime et pour les autres. À l'atelier, j'arrête la machine ; dans l'entrepôt, je balise et j'éloigne les curieux ; sur le chantier, je coupe le courant au disjoncteur. Je ne me mets jamais en danger.",
    "Dans l'entrepôt, je connais bien le chariot : je coupe le moteur, je retire la clé et j'interdis l'accès à la zone des palettes qui penchent. Je ne touche pas aux palettes si je ne peux pas les sécuriser sans risque.",
    "Sur chantier, pour Julie électrisée, je ne la touche surtout pas tant qu'elle est au contact : je débranche la rallonge ou je coupe le disjoncteur. Si le danger ne peut pas être supprimé, je l'isole et je fais éloigner les autres.",
    "Comme chef d'atelier, je repère où sont les arrêts d'urgence et les coupures générales. Pour chaque situation, je supprime le danger si je peux, sinon je l'isole par un balisage ; le dégagement d'urgence reste exceptionnel.",
    "Pour protéger, je cherche d'abord ce qui peut encore blesser : machine, chariot, courant. Je fais éloigner les personnes, je balise, et je ne m'approche qu'une fois le danger supprimé ou isolé.",
    "En maintenance, je sais consigner une machine : c'est le bon réflexe pour protéger Thomas. Pour Julie, coupure du courant avant tout contact. Je ne déplace une victime qu'en cas de danger réel, vital et imminent impossible à supprimer.",
    "Dans le hall, le danger peut être un présentoir instable ou un escabeau : je fais reculer les clients et je balise. J'applique le même raisonnement aux trois situations : supprimer, sinon isoler, sans m'exposer.",
  ],
  // 3 — Examiner
  [
    "J'examine dans l'ordre : Mehdi saigne-t-il abondamment ? s'étouffe-t-il ? répond-il ? respire-t-il ? Pour la respiration, je bascule prudemment la tête en arrière, élève le menton, puis je regarde, j'écoute et je sens pendant 10 secondes au plus.",
    "Pour savoir s'il répond, je lui pose des questions simples et je lui demande de serrer ma main. Ensuite je recherche les autres signes : plaie, brûlure, douleur qui empêche un mouvement, malaise. Le résultat à atteindre dépend de ce que je trouve.",
    "Saignement abondant : arrêter le saignement. Victime qui ne répond pas et respire : maintenir les voies aériennes libres en position latérale de sécurité. Douleur au bras qui empêche le mouvement : ne pas mobiliser le bras. Dans tous les cas, j'alerte et je surveille.",
    "Je traite chaque détresse vitale au moment où je la découvre, avant de continuer l'examen. Un saignement abondant imbibe un mouchoir en quelques secondes : c'est le premier signe que je cherche.",
    "Comme chef d'équipe, je retiens l'ordre de l'examen : saignement, étouffement, réponse, respiration. Je note ce que j'observe pour le transmettre aux secours dans le message d'alerte.",
    "Pour la respiration, je regarde si le ventre et la poitrine se soulèvent, j'écoute et je sens le souffle, pendant 10 secondes au plus. S'il ne répond pas et ne respire pas, c'est un arrêt cardiaque.",
    "Je cherche ensuite les autres signes en interrogeant Mehdi : où a-t-il mal, peut-il bouger ? Une douleur qui empêche un mouvement me fait penser à un traumatisme : je ne le mobilise pas.",
    "L'examen me permet de définir le résultat à atteindre et de donner des informations précises aux secours. Je ne saute aucun signe à rechercher, même si la victime me paraît aller bien.",
  ],
  // 4 — Alerter
  [
    "Je fais appeler le 15 par Thomas, ou le 112. Message : numéro de rappel, adresse précise et accès au hall d'exposition, chute d'un escabeau, une victime consciente qui a mal à la jambe et ne peut pas se relever, maintien de la jambe et surveillance. Ne pas raccrocher avant que l'interlocuteur l'indique.",
    "À l'accueil, c'est moi qui alerterais le plus souvent : je prépare l'adresse précise du site et les accès. 15 pour le SAMU, 18 pour les pompiers, 112 en Europe, 114 par SMS. J'envoie ensuite quelqu'un à l'entrée pour guider les secours.",
    "Je demande à Thomas d'alerter en lui donnant toutes les informations, puis de revenir me dire ce que les secours ont répondu. Pendant ce temps, je reste avec Julie et je la rassure.",
    "Sur chantier, l'adresse est la difficulté : je la note dès l'arrivée sur le chantier. Le message d'alerte comprend le numéro de rappel, le lieu, l'accident, l'état de la victime et les gestes faits ; je réponds aux questions.",
    "Comme chef d'équipe, j'applique aussi l'organisation interne : prévenir le responsable et le standard. Un collègue alerte, un autre ouvre le portail et guide les secours jusqu'à la victime.",
    "Je n'oublie pas le 114 pour un collègue sourd ou malentendant. Dans le message, je précise le nombre de victimes et leur état, et je ne raccroche jamais le premier.",
    "Pour une alerte efficace, je donne l'accès exact : bâtiment, porte, étage. J'applique les consignes du médecin régulateur et je fais dégager le passage pour l'arrivée des secours.",
    "Dans le hall, je confie l'alerte à un collègue et j'éloigne les clients. Le témoin revient me rendre compte : je sais ainsi que les secours arrivent et quelles consignes appliquer.",
  ],
  // 5 — Saignement abondant et étouffement
  [
    "Pour Thomas : je me protège les mains, je comprime directement la plaie, je l'allonge et je fais alerter. Si je dois me libérer, je mets un pansement compressif ; si la compression est impossible ou inefficace, je pose un garrot au-dessus de la plaie et je note l'heure.",
    "Pour M. Verdier qui s'étouffe : jusqu'à 5 claques vigoureuses dans le dos, penché en avant, puis jusqu'à 5 compressions abdominales, en alternant jusqu'à la désobstruction. S'il perd connaissance, je l'allonge, j'alerte et je commence la réanimation.",
    "Chez une femme enceinte ou une personne obèse, je fais des compressions thoraciques à la place des compressions abdominales. Chez le nourrisson, claques dans le dos sur mon avant-bras, tête plus basse, puis compressions thoraciques.",
    "Si la personne peut encore parler ou tousser, l'obstruction est partielle : je ne donne pas de claques dans le dos, je l'encourage à tousser, je l'installe comme elle se sent le mieux et j'alerte le 15.",
    "J'ai pratiqué la compression et le pansement compressif sur un partenaire. Je retiens qu'un garrot posé n'est jamais desserré et que l'heure de pose est transmise aux secours.",
    "Avant de toucher un saignement, je mets des gants, ou à défaut un sac plastique. Après l'intervention, je me lave les mains. Je couvre Thomas, je le rassure et je surveille.",
    "En maintenance, une coupure profonde peut arriver : je sais maintenant comprimer immédiatement, puis relayer par un pansement compressif. Pour l'étouffement, claques dans le dos puis compressions abdominales.",
    "Pour l'étouffement d'un client au hall, je reconnais l'obstruction totale : il ne parle plus, ne tousse plus, porte les mains à la gorge. Claques dans le dos, puis compressions abdominales, et je fais alerter.",
  ],
  // 6 — Malaise, brûlure, inconscience, arrêt cardiaque
  [
    "Malaise du commercial : je le mets au repos, je lui pose des questions (âge, durée, traitement, malaise déjà ressenti), j'alerte le 15 et j'applique les consignes ; je ne lui donne ni à boire ni de médicament sans avis médical.",
    "Brûlure à la colle chaude : je refroidis le plus tôt possible à l'eau tempérée, sans pression ; je retire bagues et montre si elles ne collent pas à la peau ; j'alerte selon la gravité. Brûlure électrique : coupure du courant d'abord, alerte toujours.",
    "Mehdi ne répond pas et respire : position latérale de sécurité, alerte, surveillance de la respiration. Dès qu'il ne respire plus : sur le dos, alerte et DAE, puis 30 compressions et 2 insufflations, compressions à 100 à 120 par minute.",
    "Pour la réanimation d'un adulte, les compressions se font au milieu de la poitrine, sur un plan dur, sur 5 à 6 cm. Je mets en marche le DAE dès son arrivée et je suis ses instructions vocales, sans arrêter la réanimation plus que nécessaire.",
    "Brûlure chimique : je me protège, j'arrose abondamment et je retire les vêtements imbibés ; la fiche de données de sécurité du produit aide les secours. Malaise : repos, questions, alerte.",
    "Je ne ferai plus asseoir quelqu'un qui ne répond pas : s'il respire, je le mets en PLS ; s'il ne respire pas, je commence la réanimation et je fais chercher le défibrillateur du hall.",
    "Si je ne peux pas faire les insufflations, je fais les compressions seules, sans m'arrêter, jusqu'à l'arrivée du DAE et des secours. Chez l'enfant et le nourrisson, j'adapte la technique comme sur les mannequins.",
    "Pour un client qui a une douleur dans la poitrine au hall, je le mets au repos, je l'interroge et j'alerte le 15. S'il s'effondre et ne respire plus, réanimation cardio-pulmonaire et DAE.",
  ],
  // 7 — Organisation de la prévention
  [
    "L'employeur est responsable de la santé et de la sécurité (L4121-1). Les acteurs : salarié désigné compétent, CSE, service de prévention et de santé au travail, CARSAT ou CRAMIF, INRS, inspection du travail. Le document unique recense les risques par unité de travail ; je peux y contribuer en faisant remonter ce que je vois.",
    "J'ai cité les 9 principes généraux de prévention, d'éviter les risques jusqu'à donner les instructions appropriées. Pour moi, le plus important est de combattre les risques à la source et de donner la priorité à la protection collective.",
    "Dans l'entrepôt, le document unique doit traiter la circulation des chariots. La CARSAT peut accompagner l'entreprise et l'INRS publie des guides sur la circulation en entrepôt.",
    "Sur chantier, la prévention s'organise avec l'employeur et le salarié désigné compétent. Un accident du travail survient par le fait ou à l'occasion du travail ; une chute sur chantier en est un exemple.",
    "Comme chef d'équipe, je travaille avec le salarié désigné compétent et le CSE. Le service de prévention et de santé au travail conseille l'employeur et suit la santé des salariés.",
    "Une maladie professionnelle résulte de l'exposition à un risque au travail, souvent quand elle figure dans un tableau. La poussière de bois et le bruit font partie des risques de l'Atelier Verdier que le document unique doit prendre en compte.",
    "En maintenance, je retiens qu'il faut d'abord éviter les risques, puis évaluer ceux qui ne peuvent pas être évités et adapter le travail à l'homme. Le SST est un relais de la prévention auprès de l'employeur.",
    "Au hall d'exposition, la prévention concerne aussi les clients. Je sais maintenant qui fait quoi : l'employeur décide, le CSE contribue, le médecin du travail conseille, l'inspection du travail contrôle.",
  ],
  // 8 — Repérer les dangers et proposer des actions
  [
    "Danger : le chariot en mouvement ; situation dangereuse : un menuisier dans l'allée du chariot ; événement déclencheur : il traverse sans regarder ; dommage : heurt, fracture. Mesures : séparer les allées piétons et chariot, marquage au sol, miroirs, puis consignes et gilet haute visibilité.",
    "Le presque-accident du piéton frôlé révèle une situation dangereuse. Je propose de réserver les déplacements de palettes à certains horaires et de délimiter une allée piétonne. Les décisions d'aménagement relèvent de l'employeur.",
    "Comme cariste, je vois le risque tous les jours : ma charge masque la visibilité. Je propose des miroirs aux intersections et un avertisseur ; moi, je ralentis et je rappelle la consigne aux piétons.",
    "Sur chantier, j'ai analysé le travail sur escabeau : danger la hauteur, situation dangereuse le poseur en haut de l'escabeau, événement déclencheur un appui instable, dommage une chute. Je propose une plateforme individuelle roulante.",
    "Comme chef d'atelier, je suis la logique : supprimer le danger, puis protection collective, puis protection individuelle. Pour la scie, un carter et un poussoir avant les gants.",
    "Dans les locaux, j'ai repéré les câbles qui traversent un couloir. Le risque est de trébucher : je les fais déplacer sans toucher à l'installation et je propose une goulotte au sol.",
    "En maintenance, la situation dangereuse est l'intervention sur une machine non consignée. Je propose une procédure de consignation affichée sur chaque machine ; je reste dans mon champ de compétences.",
    "Au hall, un présentoir instable peut tomber sur un client : je le fais retirer et je propose une fixation au mur. J'ai appliqué le mécanisme danger, situation dangereuse, événement, dommage.",
  ],
  // 9 — Informer
  [
    "J'informe mon responsable hiérarchique, puis les personnes désignées dans l'organisation de la prévention. Je signale à l'oral et je complète la fiche de signalement : date, lieu, danger, personnes exposées, mesures prises, pistes d'amélioration.",
    "Pour la rallonge abîmée : je la débranche et je la retire, puis je transmets une fiche à mon responsable et au salarié désigné compétent. La trace écrite permet de suivre le traitement et de compléter le document unique.",
    "Pour le piéton frôlé par le chariot, je préviens tout de suite le chef d'entrepôt et j'écris le signalement. Je décris les faits sans accuser personne.",
    "Sur chantier, j'informe mon chef d'équipe par téléphone dès que je repère le danger, puis je remplis la fiche au retour. Je m'informe ensuite des suites données.",
    "Comme chef d'équipe, je fais remonter les signalements de mon équipe à M. Verdier et au CSE. En cas de danger grave et imminent, j'alerte immédiatement l'employeur.",
    "Pour la trousse de secours incomplète, j'informe la personne chargée de son contrôle et je demande qu'elle soit complétée. Je relance si rien n'est fait.",
    "En maintenance, j'utilise le registre prévu par l'entreprise pour transmettre les défauts des machines. Mon signalement est factuel et propose une piste d'amélioration.",
    "Au hall, je signale à ma responsable dès que je repère un danger pour les clients, puis je l'écris sur la fiche prévue. Le salarié peut se retirer d'une situation de danger grave et imminent, sans créer de danger pour les autres.",
  ],
];

const BILANS_PERSONNELS = [
  "Cette mise en situation m'a surtout appris à suivre une méthode au lieu de me précipiter.",
  "Le plus difficile a été de garder l'ordre des actions sous la pression du cas concret.",
  "J'ai comparé ma réponse avec celle d'un autre participant en sous-groupe, ce qui m'a fait corriger un oubli.",
  "Je vais appliquer cette méthode dès mon retour au travail.",
  "Le débriefing du formateur m'a permis de repérer un réflexe que je croyais bon et qui ne l'était pas.",
  "J'avais des doutes sur ce sujet en arrivant, je me sens maintenant capable de l'expliquer à un collègue.",
  "Je me suis appuyé{e} sur le plan d'intervention SST distribué en début de formation.",
  "Je n'ai pas eu le temps de tout détailler, mais l'essentiel est là.",
  "J'ai refait le geste sur le mannequin jusqu'à ce qu'il soit correct, le formateur m'a corrigé{e}.",
  "Je vais en parler à mon responsable dès la semaine prochaine.",
  "Je dois encore revoir quelques points, mais je sais où trouver les réponses dans le support.",
  "J'ai pris des notes que je vais garder avec ma fiche réflexe.",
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
  if (/cadre juridique|organisation des secours/i.test(t)) return 1;
  if (/prot[ée]ger/i.test(t)) return 2;
  if (/examiner/i.test(t)) return 3;
  if (/alerte/i.test(t)) return 4;
  if (/saignement|[ée]touffement/i.test(t)) return 5;
  if (/malaise|br[ûu]lure|arr[êe]t cardiaque|inconscien/i.test(t)) return 6;
  if (/organisation de la pr[ée]vention/i.test(t)) return 7;
  if (/informer|signal/i.test(t)) return 9;
  if (/danger|pr[ée]vention/i.test(t)) return 8;
  return ((exerciceIdx % EXERCICES_PRODUCTIONS.length) + EXERCICES_PRODUCTIONS.length) % EXERCICES_PRODUCTIONS.length;
}

export function pickSST14ExerciceAnswer(
  intitule: string,
  code: string | undefined,
  exerciceIdx: number,
  stagiaireIdx: number,
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  contexte?: string,
): string | null {
  if (!isSST14Formation(intitule, code)) return null;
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
  "CAP Menuisier fabricant",
  "Baccalauréat professionnel Technicien menuisier agenceur",
  "Baccalauréat général",
  "CAP Opérateur logistique",
  "BTS Développement et réalisation bois",
  "Brevet des collèges, puis expérience en menuiserie",
  "Diplôme obtenu à l'étranger, puis expérience dans le bâtiment",
  "Baccalauréat STMG",
  "BTS Gestion de la PME",
  "CAP Menuisier installateur",
  "Aucun diplôme : plusieurs années d'expérience comme agent{e} d'entretien",
  "Baccalauréat professionnel Maintenance des systèmes de production connectés",
  "Licence d'économie et gestion",
  "Baccalauréat professionnel Métiers du commerce et de la vente",
  "CAP Ébéniste",
  "BTS Support à l'action managériale",
];

const BESOINS_HANDICAP = [
  "Non, je n'ai aucune situation de handicap et je n'ai pas besoin d'adaptation particulière.",
  "Non. Je souhaite simplement recevoir le support à l'avance pour le lire avant la formation.",
  "Non, aucune situation de handicap déclarée. J'ai parfois mal aux genoux : un tapis pour les gestes au sol me conviendrait.",
  "Non. Je porte des lunettes et j'apprécie des supports en police suffisamment grande.",
  "Non, pas de handicap. J'entends moins bien d'une oreille : je préfère être placé{e} près du formateur.",
  "Non. Aucun aménagement nécessaire.",
  "Non, je ne suis pas en situation de handicap. Je sais que je peux solliciter le référent handicap à tout moment.",
  "Non. Je lis plus lentement en français : j'apprécie que les consignes soient aussi lues à voix haute.",
  "Non, aucune situation de handicap. Je préfère répondre à l'oral pendant les entretiens.",
  "Non. Je préfère avoir les fiches réflexes en PDF pour les relire.",
  "Non, pas de besoin particulier. Le référent handicap m'a été présenté avant la formation.",
  "Non. Aucune situation de handicap ; je signalerai au formateur toute difficulté éventuelle pendant les gestes.",
];

const BESOINS_DISPOS = [
  "Je suis disponible les deux jours de formation, en présentiel, sur les plages <strong>09h00 – 12h30</strong> et <strong>13h30 – 17h00</strong>.",
  "J'ai bloqué les deux jours de formation dans mon planning (<strong>09h00 – 12h30</strong> / <strong>13h30 – 17h00</strong>) ; un collègue me remplace à l'atelier.",
  "Je suis disponible les deux jours de <strong>09h00 à 12h30</strong> et de <strong>13h30 à 17h00</strong>, et je viendrai en tenue confortable pour les gestes au sol.",
  "Je peux suivre l'intégralité des deux jours en salle, sur les créneaux <strong>09h00 – 12h30</strong> et <strong>13h30 – 17h00</strong>, sans contrainte particulière.",
  "Je suis disponible les deux jours (<strong>09h00 – 12h30</strong> et <strong>13h30 – 17h00</strong>) ; le trajet jusqu'au lieu de formation est organisé.",
  "Disponibilité complète sur les deux jours de formation (<strong>09h00 – 12h30</strong> / <strong>13h30 – 17h00</strong>). Mon employeur a validé mon absence du chantier.",
  "Les deux jours de formation, je suis disponible de <strong>09h00 à 12h30</strong> et de <strong>13h30 à 17h00</strong> ; mes horaires habituels ont été décalés.",
  "Je suis disponible sur les plages <strong>09h00 – 12h30</strong> et <strong>13h30 – 17h00</strong> des deux jours, et je relirai le support le soir du premier jour.",
  "Je suivrai les deux jours en présentiel (<strong>09h00 – 12h30</strong> / <strong>13h30 – 17h00</strong>) et je prévois de revoir les fiches réflexes la semaine suivante.",
  "Aucune contrainte sur les créneaux <strong>09h00 – 12h30</strong> et <strong>13h30 – 17h00</strong> des deux jours. Mon remplacement est prévu.",
];

/** Réponses d'évaluation des besoins propres à la formation SST initiale 14 h, différentes pour chaque stagiaire. */
export function getSST14EvalBesoins(
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  hasEntreprise: boolean,
  idx?: number,
) {
  const seed = sst14Seed(s.nom, s.prenom);
  const fem = isFeminin(s.civilite, s.prenom);
  const base = baseIndex(idx, s.nom, s.prenom);
  const profil = profilSST14(idx, s.nom, s.prenom);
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
