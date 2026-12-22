// ---------------------------------------------------------------------------
// « CAP Déménageur sur véhicule utilitaire léger (RNCP37895) – apprentissage 800 h » — moteur de réponses
// HUMANISÉES. CAP de niveau 3 (code diplôme 50031119), blocs BC01 à BC07, préparé par apprentissage
// (800 h sur 2 ans : 500 h au CFA de Corbas, 300 h à distance). 100 % statique (aucun appel IA / réseau).
// Chaque apprenti reçoit des réponses DIFFÉRENTES et cohérentes :
//   • évaluation des besoins : un profil par apprenti (besoin, objectif, projet, attentes de l'entreprise…),
//     puis parcours / diplôme, handicap et disponibilités tirés à part
//   • test de positionnement de DÉBUT (10 questions ouvertes, dans l'ordre des 10 mises en situation)
//   • test de positionnement de FIN (mêmes thèmes, réponses maîtrisées)
//   • mises en situation (copie de l'apprenti, 8 productions par exercice + bilan personnel)
//   • exercices CFA par matière et missions en entreprise reliées aux blocs
// Le choix suit le rang de l'apprenti dans la session par une permutation : deux apprentis d'un même
// groupe (jusqu'à la taille de la banque) n'ont jamais la même réponse à la même question.
// La civilité du formulaire stagiaire pilote les accords (M. / Mme).
// Fil rouge fictif : MÉRIDIA DÉMÉNAGEMENTS (Vénissieux) ; clients et entreprises d'accueil cités fictifs.
// ---------------------------------------------------------------------------

const normalize = (s: string) =>
  (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toUpperCase();

/**
 * Vrai pour la formation exemple « CAP Déménageur sur véhicule utilitaire léger (RNCP37895) » : l'intitulé
 * ou le code contient « 37895 », ou l'intitulé est exactement celui du diplôme (IZILearn / CRM LMS).
 */
export function isCAPDEM37895Formation(intitule?: string, code?: string): boolean {
  if (/37895/.test(intitule || "") || /37895/.test(code || "")) return true;
  return /^(CAP\b[\s-]*)?DEMENAGEUR SUR VEHICULE UTILITAIRE LEGER$/.test(normalize(intitule || "").replace(/\s+/g, " "));
}

/** Empreinte déterministe et bien répartie à partir du nom + prénom. */
export function capdem37895Seed(nom?: string, prenom?: string): number {
  const src = normalize(nom || "") + "|" + normalize(prenom || "");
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

/**
 * {e} → e au féminin ; {ne} → ne ; {le} → le ; {if} → ive (sinon if) ; {er} → ère (sinon er) ;
 * {eur} → euse (sinon eur) ; {eux} → euse (sinon eux)
 */
function accorder(txt: string, fem: boolean): string {
  return txt
    .replace(/\{er\}/g, fem ? "ère" : "er")
    .replace(/\{eur\}/g, fem ? "euse" : "eur")
    .replace(/\{eux\}/g, fem ? "euse" : "eux")
    .replace(/\{if\}/g, fem ? "ive" : "if")
    .replace(/\{ne\}/g, fem ? "ne" : "")
    .replace(/\{le\}/g, fem ? "le" : "")
    .replace(/\{e\}/g, fem ? "e" : "");
}

const PAS = [1, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59];
const pgcd = (a: number, b: number): number => (b === 0 ? a : pgcd(b, a % b));

/**
 * Rang dans une banque de n réponses : permutation de l'indice de l'apprenti.
 * Pour n apprentis consécutifs, les n rangs sont tous différents ; `sel` change le pas et le décalage.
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
  typeof idx === "number" && idx >= 0 ? idx : capdem37895Seed(nom, prenom) % 9973;

// ---------------------------------------------------------------------------
// Questions ouvertes de positionnement — ordre des 10 mises en situation :
// 1 diagnostic, 2 BC01 préparation de la mission, 3 BC01 itinéraire / temps / incident,
// 4 BC02 relation client et conditionnement, 5 BC02 portage, 6 BC02 chargement et arrimage,
// 7 BC02 livraison et fin de mission, 8 BC03 conduite du VUL, 9 BC03 chariot élévateur, 10 prévention
// ---------------------------------------------------------------------------
export const CAPDEM37895_QUESTIONS_OUVERTES: {
  debut: { question: string; reponseAttendue: string }[];
  fin: { question: string; reponseAttendue: string }[];
} = {
  debut: [
    { question: "Quel est votre parcours, où en êtes-vous du permis B et que connaissez-vous déjà de votre entreprise de déménagement ?", reponseAttendue: "Scolarité et expériences (manutention, livraison, intérim), situation au regard du permis B, activité et taille de l'entreprise d'accueil, véhicules utilisés, premières tâches confiées, motivations pour le métier." },
    { question: "Quels documents prépare-t-on avant un déménagement et comment savoir si un véhicule peut transporter tout le mobilier ?", reponseAttendue: "Visite technique, inventaire et cubage en m³, devis, lettre de voiture, déclaration de valeur ; comparaison du volume à transporter avec le volume utile et de la masse avec la charge utile ; permis adapté au PTAC." },
    { question: "Comment prépareriez-vous le trajet jusqu'au client et que feriez-vous en cas d'accident ou de casse ?", reponseAttendue: "Itinéraire adapté au gabarit, stationnement et autorisation de voirie, horaires et durée du trajet ; en cas d'accident : protéger, alerter, secourir, constat amiable ; en cas de casse : constat avec le client, réserves écrites, information de l'exploitation." },
    { question: "Comment accueilleriez-vous un client et comment emballeriez-vous de la vaisselle ou un miroir ?", reponseAttendue: "Présentation, écoute, explication du déroulement ; protections des lieux ; emballage pièce par pièce, papier de soie ou bulle, assiettes sur la tranche, caisse à vaisselle, cornières et croix d'adhésif pour le miroir, marquage des cartons." },
    { question: "Comment porteriez-vous une charge lourde sans vous blesser ?", reponseAttendue: "Dos droit, jambes fléchies, charge près du corps, prise solide, pivoter avec les pieds ; aides mécaniques (diable, sangles, plateaux rouleurs) ; portage à plusieurs avec un chef de manœuvre ; limites réglementaires du port de charges." },
    { question: "Comment chargeriez-vous un camion de déménagement pour que rien ne bouge ?", reponseAttendue: "Plan de chargement, objets lourds en bas contre la cloison avant, répartition des masses, charge utile respectée, mur de cartons, calage, sangles à cliquet sur les rails, contrôle au premier arrêt." },
    { question: "Que faut-il faire à l'arrivée chez le client et à la fin du déménagement ?", reponseAttendue: "Protections, placement selon le plan du client, remontage, remise en état, vérification de l'inventaire, réserves précises en cas de dommage, signature de la lettre de voiture et de la fin de travail, restitution du véhicule et du matériel." },
    { question: "Que vérifiez-vous avant de conduire un fourgon et qu'est-ce qui change quand il est chargé ou attelé d'une remorque ?", reponseAttendue: "Tour du véhicule (pneus, feux, rétroviseurs, niveaux), documents ; en charge : freinage plus long, virages, vent latéral ; remorque : permis B jusqu'à 750 kg de PTAC, B96 ou BE au-delà selon l'ensemble ; marche arrière guidée." },
    { question: "Que savez-vous des chariots élévateurs et des conditions pour en conduire un ?", reponseAttendue: "Chariot frontal en porte-à-faux, catégorie 3 de la R489 jusqu'à 6 000 kg, autorisation de conduite de l'employeur, vérifications de prise de poste, plaque de charge, circulation charge basse, interdiction de transporter des personnes." },
    { question: "Quels sont les principaux risques du métier de déménageur et que feriez-vous si un collègue se blessait ?", reponseAttendue: "TMS et lombalgies, chutes, coupures, écrasement, risque routier ; prévention (aides mécaniques, EPI, organisation) ; conduite à tenir : protéger, examiner, alerter (15, 18, 112), secourir." },
  ],
  fin: [
    { question: "Présentez votre diagnostic de départ et la progression réalisée au CFA et en entreprise.", reponseAttendue: "Situation de départ, tâches confiées en entreprise, progression sur BC01, BC02, BC03 et la prévention, permis B, situations d'évaluation réussies, axes restant à travailler avant la fin des CCF." },
    { question: "Comment préparez-vous une mission et vérifiez-vous la compatibilité entre le véhicule, l'attelage et le chargement ?", reponseAttendue: "Lecture du devis, de l'inventaire, de la lettre de voiture et de la déclaration de valeur ; calcul du volume et de la masse, comparaison avec le volume utile et la charge utile ; permis B, B96 ou BE ; documents de bord ; liste de matériel." },
    { question: "Comment choisissez-vous et adaptez-vous l'itinéraire, et comment gérez-vous un incident ?", reponseAttendue: "Contraintes de gabarit, ZFE, stationnement et autorisation de voirie, durée du trajet, temps de travail et repos ; modification en sécurité et information de l'exploitation et du client ; incident : protéger, alerter, constat, réserves précises, photos." },
    { question: "Décrivez votre façon d'accueillir le client et de conditionner les objets.", reponseAttendue: "Présentation, tour du logement, information, gestion d'une réclamation ; protections ; conditionnement adapté à chaque objet ; démontage avec visserie étiquetée ; marquage et inventaire." },
    { question: "Comment organisez-vous la manutention des objets lourds ?", reponseAttendue: "Analyse de la situation, démontage, aides mécaniques, nombre de porteurs, chef de manœuvre, principes de sécurité physique et d'économie d'effort, limites de l'article R4541-9, EPI, pauses." },
    { question: "Expliquez votre plan de chargement et votre méthode d'arrimage.", reponseAttendue: "Masse totale et charge utile, lourds en bas contre la cloison avant, répartition gauche / droite, mur de cartons, blocage et sangles à cliquet, principes de la norme NF EN 12195-1, contrôle au premier arrêt." },
    { question: "Comment terminez-vous une mission chez le client et au dépôt ?", reponseAttendue: "Placement selon le plan, remontage, remise en conformité des lieux, réserves écrites et précises, signatures, satisfaction client, restitution du véhicule et du matériel, tri des déchets d'emballage." },
    { question: "Comment prenez-vous en charge et conduisez-vous le fourgon, avec ou sans remorque ?", reponseAttendue: "Tour du véhicule et fiche de prise en charge, attelage contrôlé, permis adapté, conduite préventive en charge, distances, freinage anticipé, manœuvres guidées, éco-conduite, aucune utilisation du téléphone en main." },
    { question: "Comment utilisez-vous le chariot élévateur au garde-meubles ?", reponseAttendue: "Autorisation de conduite, vérifications de prise de poste, lecture de la plaque de charge, prise et dépose en hauteur, circulation charge basse, priorité aux piétons, interdictions, rangement du chariot." },
    { question: "Comment contribuez-vous à la prévention des risques et que faites-vous face à un accident ?", reponseAttendue: "Principes généraux de prévention, document unique, EPI, aides mécaniques ; démarche du sauveteur secouriste du travail : protéger, examiner, faire alerter, secourir ; analyse des causes et propositions." },
  ],
};

// ---------------------------------------------------------------------------
// Positionnement de DÉBUT — 10 questions × 12 variantes [réponse, score]
// 0 = ne sait pas ou se trompe, 0,5 = notion partielle, 1 = juste (seulement Q2 et Q5) : au plus 6 / 10.
// ---------------------------------------------------------------------------
type Rep = [string, number];

const DEBUT: Rep[][] = [
  // Q1 — diagnostic de départ
  [
    ["Je sors de troisième et je n'ai jamais travaillé ; je ne connais pas encore bien l'entreprise.", 0],
    ["J'ai fait un stage de deux semaines chez un déménageur ; l'entreprise a cinq camions, je n'ai pas encore le permis B mais je suis inscrit{e} en auto-école.", 0.5],
    ["J'ai un CAP dans la vente et j'ai travaillé l'été comme manutentionnaire ; j'ai le permis B depuis six mois.", 0.5],
    ["Pour moi, déménageur c'est porter des cartons, je ne vois pas ce qu'il y a d'autre à apprendre.", 0],
    ["J'ai été livr{eur} de colis en intérim pendant un an avec un petit utilitaire ; l'entreprise fait surtout des déménagements de particuliers.", 0.5],
    ["Je commence lundi, je ne sais pas encore ce que fait l'entreprise.", 0],
    ["J'ai arrêté un bac pro logistique en première ; mon entreprise a un garde-meubles et un chariot élévateur.", 0.5],
    ["Je pense que je conduirai le camion tout de suite, même sans permis.", 0],
    ["Je viens du bâtiment ; je n'ai pas le permis et je ne sais pas encore quand je le passerai.", 0],
    ["L'entreprise compte une quinzaine de salariés et des fourgons de 20 m³ ; mon tuteur est chef d'équipe.", 0.5],
    ["Je ne sais pas ce qu'est un fourgon capitonné.", 0],
    ["J'ai déjà aidé à plusieurs déménagements dans ma famille ; j'ai le code de la route et je passe la conduite bientôt.", 0.5],
  ],
  // Q2 — BC01 : préparer la mission et compatibilité
  [
    ["On prend le camion le plus grand et on voit sur place.", 0],
    ["Je crois qu'un commercial vient voir le logement avant pour faire le devis.", 0.5],
    ["On compte les cartons, c'est tout.", 0],
    ["Je sais qu'on calcule le volume des meubles en mètres cubes, sans savoir comment.", 0.5],
    ["Après la visite technique, on a l'inventaire avec le volume en m³ et la masse estimée, le devis, la lettre de voiture et la déclaration de valeur. On vérifie que le volume tient dans le fourgon et que la masse ne dépasse pas la charge utile ; avec le permis B, le véhicule ne doit pas dépasser 3,5 t de PTAC.", 1],
    ["Un camion peut transporter autant qu'on peut y mettre.", 0],
    ["Je pense qu'il y a un document que le client signe à la fin, mais je ne connais pas son nom.", 0.5],
    ["La masse du chargement n'a pas d'importance, seul le volume compte.", 0],
    ["Je sais que la carte grise indique des poids, je ne sais pas lesquels lire.", 0.5],
    ["Je ne connais aucun document de déménagement.", 0],
    ["Je crois que le client doit déclarer la valeur de ses biens pour l'assurance.", 0.5],
    ["Le permis B permet de conduire tous les camions de déménagement.", 0],
  ],
  // Q3 — BC01 : itinéraire, temps de service, incident
  [
    ["Je suis le GPS de mon téléphone sans rien vérifier.", 0],
    ["Je regarderais l'itinéraire avant de partir pour éviter les bouchons.", 0.5],
    ["Si on casse quelque chose, on ne dit rien au client.", 0],
    ["Je sais qu'en cas d'accident de la route il faut remplir un constat amiable.", 0.5],
    ["On peut se garer en double file aussi longtemps qu'il faut.", 0],
    ["Je crois qu'il faut parfois demander à la mairie une place pour le camion.", 0.5],
    ["On peut travailler 15 heures d'affilée si le client est pressé.", 0],
    ["Je sais qu'il faut faire des pauses sur la route quand on est fatigué.", 0.5],
    ["Je ne sais pas qui prévenir en cas de problème.", 0],
    ["En cas de casse, je préviendrais mon chef d'équipe.", 0.5],
    ["Un camion passe partout, il n'y a pas de problème de hauteur.", 0],
    ["Je sais qu'il faut calculer le temps de trajet avec la distance et la vitesse.", 0.5],
  ],
  // Q4 — BC02 : relation client et conditionnement
  [
    ["Je dis bonjour et je commence à porter, pas besoin de parler.", 0],
    ["Je me présenterais et je demanderais au client ce qui est fragile.", 0.5],
    ["La vaisselle peut être mise en vrac dans un carton.", 0],
    ["Les assiettes empilées à plat, ça suffit.", 0],
    ["J'envelopperais chaque verre dans du papier avant de le mettre dans un carton.", 0.5],
    ["Le miroir peut voyager sans protection s'il est bien tenu.", 0],
    ["Je mettrais des couvertures autour des meubles.", 0.5],
    ["Si le client se plaint, je lui réponds qu'il n'a qu'à faire lui-même.", 0],
    ["J'écrirais sur les cartons la pièce où ils vont.", 0.5],
    ["Je ne sais pas ce qu'est du papier bulle.", 0],
    ["Je sais qu'il faut protéger l'ascenseur et les murs, je ne sais pas avec quoi.", 0.5],
    ["Le marquage des cartons ne sert à rien.", 0],
  ],
  // Q5 — BC02 : porter-manutentionner
  [
    ["Je porte avec le dos, c'est plus rapide.", 0],
    ["Je sais qu'il faut plier les jambes.", 0.5],
    ["Je ne sais pas.", 0],
    ["Je garde le dos droit, je plie les jambes, je tiens la charge près du corps et je pivote avec les pieds. Pour les objets lourds, on utilise un diable ou des sangles de portage et on porte à plusieurs en annonçant les mouvements.", 1],
    ["On peut porter n'importe quel poids si on est costaud.", 0],
    ["Je demanderais de l'aide à un collègue pour un objet lourd.", 0.5],
    ["Les chaussures de sécurité ne servent à rien dans un escalier.", 0],
    ["Je connais le diable, je ne connais pas les autres outils.", 0.5],
    ["Je tourne le buste pour aller plus vite.", 0],
    ["Je sais qu'il existe une limite de poids à porter, sans la connaître.", 0.5],
    ["Les gants gênent, je ne les mets pas.", 0],
    ["Je ferais des pauses pour ne pas me faire mal au dos.", 0.5],
  ],
  // Q6 — BC02 : chargement et arrimage
  [
    ["On met tout comme ça vient.", 0],
    ["Je mettrais les objets lourds en bas.", 0.5],
    ["Les cartons légers vont en dessous, les lourds au-dessus.", 0],
    ["Je sais qu'on utilise des sangles, je ne sais pas comment les accrocher.", 0.5],
    ["Si le camion est bien rempli, rien ne bouge, pas besoin de sangles.", 0],
    ["Je calerais les meubles avec des couvertures.", 0.5],
    ["Je ne connais pas la charge utile.", 0],
    ["Je chargerais d'abord ce qui sera déchargé en dernier, je crois.", 0.5],
    ["On peut dépasser un peu le poids autorisé, personne ne vérifie.", 0],
    ["Je ferais un mur de cartons bien serré.", 0.5],
    ["Le réfrigérateur peut voyager couché sans problème.", 0],
    ["Je sais qu'il y a des rails dans le camion pour attacher les sangles.", 0.5],
  ],
  // Q7 — BC02 : livraison et fin de mission
  [
    ["On dépose tout dans le salon et on s'en va.", 0],
    ["Je demanderais au client où mettre chaque meuble.", 0.5],
    ["Je ne sais pas ce qu'est une réserve.", 0],
    ["Le remontage des meubles, c'est au client de le faire.", 0],
    ["Je remonterais les meubles démontés au départ.", 0.5],
    ["On laisse les cartons vides et les déchets sur place.", 0],
    ["Je ferais signer un papier au client à la fin.", 0.5],
    ["Si un carton est abîmé, on le cache.", 0],
    ["Je vérifierais qu'il ne manque rien avec la liste.", 0.5],
    ["Le camion est rendu sale, quelqu'un le nettoiera.", 0],
    ["Je sais qu'il faut rapporter le matériel au dépôt.", 0.5],
    ["Je ne sais pas ce qu'on fait à la fin.", 0],
  ],
  // Q8 — BC03 : conduite du VUL
  [
    ["Je monte et je pars, la voiture est vérifiée par le garage.", 0],
    ["Je regarderais si les pneus sont gonflés.", 0.5],
    ["Un camion chargé freine pareil qu'à vide.", 0],
    ["Je sais qu'un camion chargé met plus de temps à freiner.", 0.5],
    ["On peut atteler n'importe quelle remorque avec le permis B.", 0],
    ["Je n'ai jamais conduit de fourgon.", 0],
    ["Je crois qu'il faut un permis spécial pour les grosses remorques.", 0.5],
    ["Je peux répondre au téléphone en conduisant si c'est le patron.", 0],
    ["Je ferais attention à la hauteur du camion sous les ponts.", 0.5],
    ["Pour reculer, je me débrouille seul{e} avec les rétroviseurs, ça va plus vite.", 0],
    ["Je ne sais pas ce qu'est un angle mort.", 0],
    ["Je vérifierais les feux et les rétroviseurs avant de partir.", 0.5],
  ],
  // Q9 — BC03 : chariot élévateur
  [
    ["Tout le monde peut conduire un chariot, c'est facile.", 0],
    ["Je sais qu'il faut une formation, comme le CACES.", 0.5],
    ["Je ne connais pas les chariots élévateurs.", 0],
    ["On peut monter sur les fourches pour attraper un carton en hauteur.", 0],
    ["Je sais qu'on roule avec les fourches en bas.", 0.5],
    ["On peut lever n'importe quel poids.", 0],
    ["Je crois qu'il y a une plaque qui indique ce que le chariot peut soulever.", 0.5],
    ["Je roulerais vite pour gagner du temps.", 0],
    ["Je ferais attention aux piétons dans le dépôt.", 0.5],
    ["Je ne sais pas ce qu'est une catégorie de chariot.", 0],
    ["Je pense qu'il faut vérifier le chariot avant de l'utiliser.", 0.5],
    ["Un chariot ne peut pas se renverser.", 0],
  ],
  // Q10 — prévention et urgence
  [
    ["Le seul risque, c'est de casser un meuble.", 0],
    ["Je sais qu'on peut se faire mal au dos.", 0.5],
    ["Je ne sais pas quel numéro appeler.", 0],
    ["J'emmènerais tout de suite le collègue blessé à l'hôpital avec le camion.", 0],
    ["J'appellerais le 15 ou le 18.", 0.5],
    ["Je sais qu'il faut protéger la zone avant d'aider quelqu'un.", 0.5],
    ["Les accidents arrivent, on ne peut rien faire.", 0],
    ["Je mettrais des gants et des chaussures de sécurité.", 0.5],
    ["Je ne connais pas le sauvetage secourisme du travail.", 0],
    ["Je sais que la route est dangereuse quand on est fatigué.", 0.5],
    ["Un petit verre d'alcool ne change rien pour conduire.", 0],
    ["Je ne connais pas de risque particulier dans ce métier.", 0],
  ],
];

// ---------------------------------------------------------------------------
// Positionnement de FIN — 10 questions × 12 variantes [réponse, score]
// ---------------------------------------------------------------------------
const FIN: Rep[][] = [
  // Q1 — diagnostic et progression
  [
    ["Au départ je ne savais que porter des cartons ; aujourd'hui je prépare le matériel, j'emballe le fragile et je participe au plan de chargement. Il me reste à gagner en rapidité sur le remontage.", 1],
    ["Mon diagnostic montrait des bases physiques mais aucune méthode ; j'ai appliqué les gestes et postures au CFA puis sur les chantiers, et je n'ai plus de douleurs en fin de semaine.", 1],
    ["J'ai obtenu le permis B en première année ; je conduis maintenant le fourgon de 12 m³ sur les petites missions avec mon chef d'équipe.", 1],
    ["Je sais situer mon niveau sur chaque bloc ; la rédaction des réserves reste mon point faible.", 0.5],
    ["J'ai relié mes tâches en entreprise aux trois blocs professionnels : préparation de la mission, réalisation du déménagement, conduite et chariot.", 1],
    ["J'ai appris à vérifier la charge utile avant de charger : j'ai déjà évité une surcharge sur une mission.", 1],
    ["Je suis plus organisé{e} et j'utilise une check-list au départ ; je dois encore progresser à l'écrit.", 0.5],
    ["Mes situations d'évaluation EP1 et EP2 sont passées ; je prépare la partie chariot de l'EP3.", 1],
    ["Je communique mieux avec les clients ; mon tuteur me laisse faire le tour du logement au début des chantiers.", 1],
    ["Mon entreprise me confie maintenant la préparation du matériel et l'inventaire des cartons en autonomie.", 1],
    ["Je maîtrise le diable et les sangles, mais le monte-meubles me demande encore l'aide de mon chef d'équipe.", 0.5],
    ["Mon objectif de départ était d'avoir le permis et un métier ; j'ai le permis et je vise un poste de chef d'équipe plus tard.", 1],
  ],
  // Q2 — BC01 : mission et compatibilité
  [
    ["Je lis le devis, l'inventaire et la lettre de voiture, puis je compare le volume en m³ avec le volume utile et la masse estimée avec la charge utile de chaque fourgon.", 1],
    ["La charge utile, c'est le PTAC moins le poids à vide : pour un fourgon de 3 500 kg qui pèse 2 450 kg à vide, il reste 1 050 kg.", 1],
    ["Avec le permis B, je peux atteler une remorque de 750 kg de PTAC au plus derrière un fourgon de 3,5 t ; au-delà, il faut regarder la mention B96 ou le permis BE.", 1],
    ["Je vérifie que les documents de bord sont présents : permis, certificat d'immatriculation, attestation d'assurance et constat amiable.", 1],
    ["Je repère dans le dossier les accès : étage, ascenseur, distance de portage et stationnement.", 1],
    ["Je prépare la liste du matériel selon la prestation : cartons, caisses à vaisselle, penderies, couvertures, outillage, sangles et diables.", 1],
    ["Je contrôle la cohérence entre le devis et l'inventaire et je questionne l'exploitation s'il y a un écart.", 1],
    ["La déclaration de valeur fixe la limite d'indemnisation ; les objets de valeur sont signalés à part.", 1],
    ["Je fais les calculs, mais je me trompe encore parfois dans les conversions d'unités.", 0.5],
    ["Je vérifie que la remorque ne dépasse pas la masse remorquable inscrite sur le certificat d'immatriculation.", 1],
    ["Je sais choisir la composition de véhicules qui respecte à la fois le volume et la masse.", 1],
    ["Je note les consignes particulières du client : objets à ne pas déménager, horaires, pièces fragiles.", 1],
  ],
  // Q3 — BC01 : itinéraire, temps, incident
  [
    ["Je prépare l'itinéraire avec un guidage adapté aux utilitaires et je vérifie la hauteur, les ZFE et le stationnement à l'arrivée.", 1],
    ["Je calcule la durée du trajet : distance divisée par la vitesse moyenne, plus une marge pour le stationnement.", 1],
    ["Si l'itinéraire change, je m'arrête en sécurité et je préviens l'exploitation, qui informe le client.", 1],
    ["En cas de casse, je constate avec le client, je prends des photos et j'écris des réserves précises sur la lettre de voiture.", 1],
    ["Je sais qu'il faut parfois demander une autorisation d'occupation de la voirie à la mairie.", 1],
    ["En cas d'accident de la route, je protège, j'alerte et je remplis le constat amiable avec l'autre conducteur.", 1],
    ["Je respecte le repos quotidien de 11 heures et les pauses, et je note mes heures chaque jour.", 1],
    ["Je repère les voyants et les bruits anormaux et je signale toute anomalie sur la fiche du véhicule.", 1],
    ["Je n'utilise jamais le téléphone en main en conduisant : je laisse mon collègue appeler.", 1],
    ["Je sais gérer un incident, mais je dois encore apprendre à bien rédiger les réserves.", 0.5],
    ["Je prévois l'horaire d'arrivée et je préviens le client en cas de retard.", 1],
    ["Je connais les risques des ponts bas et des parkings souterrains avec un fourgon de 20 m³.", 1],
  ],
  // Q4 — BC02 : relation client et conditionnement
  [
    ["Je me présente, je fais le tour du logement avec le client et je repère avec lui le fragile et ce qui ne part pas.", 1],
    ["Les assiettes sont emballées une à une et posées sur la tranche dans une caisse à vaisselle calée.", 1],
    ["Pour un miroir, je pose des cornières, une croix d'adhésif et du papier bulle, et il voyage debout.", 1],
    ["Je protège les sols, les portes, les rampes et l'ascenseur avant de commencer à sortir les meubles.", 1],
    ["Je marque chaque carton avec la pièce de destination, le contenu et la mention fragile, et je le reporte sur l'inventaire.", 1],
    ["Je démonte les meubles et je range la visserie dans des sachets étiquetés scotchés sur le meuble.", 1],
    ["Face à un client mécontent, j'écoute, je reformule, je m'excuse si besoin et je préviens mon chef d'équipe.", 1],
    ["Le lave-linge est vidangé et son tambour bloqué avec les brides de transport.", 1],
    ["J'emballe bien, mais je suis encore lent{e} sur la vaisselle.", 0.5],
    ["L'écran plat est protégé par du papier bulle et des coins et transporté debout.", 1],
    ["Je préviens le gardien et je reste courtois{e} avec les voisins.", 1],
    ["Les objets de valeur et les papiers importants restent avec le client.", 1],
  ],
  // Q5 — BC02 : portage
  [
    ["J'applique les principes de sécurité physique et d'économie d'effort : dos droit, jambes fléchies, charge près du corps, pivot avec les pieds.", 1],
    ["Je connais l'article R4541-9 : au-delà de 55 kg, il faut être reconnu apte par le médecin du travail, et jamais plus de 105 kg.", 1],
    ["Pour un réfrigérateur, j'utilise un diable sanglé et nous sommes deux, l'un guide et annonce les mouvements.", 1],
    ["Je démonte les grands meubles avant de les porter.", 1],
    ["Dans l'escalier, le porteur du bas soutient et celui du haut guide ; on regarde où on met les pieds.", 1],
    ["J'utilise les sangles de portage pour les armoires et les plateaux rouleurs pour les déplacements à plat.", 1],
    ["Je porte toujours mes gants et mes chaussures de sécurité.", 1],
    ["Je limite le poids des cartons de livres en utilisant de petits cartons.", 1],
    ["Je connais les principes, mais je dois encore penser à pivoter avec les pieds quand je suis pressé{e}.", 0.5],
    ["Quand l'escalier est trop étroit, on propose le monte-meubles avec un périmètre de sécurité.", 1],
    ["Je fais un échauffement le matin et je m'hydrate pendant la journée.", 1],
    ["J'analyse la situation avant de porter : objet, trajet, obstacles et nombre de porteurs.", 1],
  ],
  // Q6 — BC02 : chargement et arrimage
  [
    ["Je calcule la masse totale et je vérifie qu'elle ne dépasse pas la charge utile avant de charger.", 1],
    ["Les objets lourds vont en bas, contre la cloison avant, répartis entre la gauche et la droite.", 1],
    ["Je monte un mur de cartons bien serré, les lourds en bas et les légers en haut.", 1],
    ["J'arrime avec des sangles à cliquet fixées sur les rails et je cale avec des couvertures.", 1],
    ["L'arrimage par blocage consiste à supprimer les espaces vides pour que la charge ne puisse pas bouger.", 1],
    ["Je contrôle la tension des sangles au premier arrêt et j'ouvre les portes prudemment.", 1],
    ["Le réfrigérateur et le lave-linge voyagent debout et sanglés.", 1],
    ["Je charge en dernier ce qui doit être déchargé en premier.", 1],
    ["Je sais charger, mais je dois encore apprendre à calculer le nombre de sangles nécessaires.", 0.5],
    ["Je sais que le calcul des forces d'arrimage se réfère à la norme NF EN 12195-1.", 1],
    ["Une charge mal répartie allonge le freinage et rend le fourgon instable en virage.", 1],
    ["Je vérifie l'état des sangles avant chaque utilisation.", 1],
  ],
  // Q7 — BC02 : livraison et fin de mission
  [
    ["À l'arrivée, je protège les passages et je place les meubles selon le plan du client.", 1],
    ["Je remonte les meubles avec la visserie étiquetée et je remets les lieux en état.", 1],
    ["En cas de dommage, j'écris des réserves précises et datées sur la lettre de voiture et je les fais signer.", 1],
    ["Je vérifie l'inventaire carton par carton avant la signature de fin de travail.", 1],
    ["Au dépôt, je range et je compte le matériel, je signale ce qui est abîmé et je remplis la fiche de retour.", 1],
    ["Je trie les déchets d'emballage et je récupère les cartons réutilisables.", 1],
    ["Je remets au client le questionnaire de satisfaction et je le remercie.", 1],
    ["Je rends le fourgon propre, avec le plein fait selon la consigne.", 1],
    ["Je sais terminer une mission, mais mes réserves sont encore trop vagues.", 0.5],
    ["Je n'écris jamais « sous réserve de déballage » : je décris précisément le dommage.", 1],
    ["Je contrôle qu'aucun dégât n'a été causé dans l'immeuble avant de partir.", 1],
    ["Je préviens l'exploitation de la fin de mission et des éventuelles réserves.", 1],
  ],
  // Q8 — BC03 : conduite
  [
    ["Je fais le tour du véhicule : pneus, feux, rétroviseurs, niveaux, carrosserie, et je note les dégâts sur la fiche.", 1],
    ["En charge, j'augmente les distances de sécurité et j'anticipe les freinages.", 1],
    ["Avec la remorque de 750 kg, mon permis B suffit ; je vérifie l'attelage, la prise électrique et le câble de rupture.", 1],
    ["Pour reculer, je demande toujours à un équipier de me guider.", 1],
    ["Je fais attention au gabarit, aux angles morts et au vent latéral.", 1],
    ["Je pratique l'éco-conduite : allure régulière, anticipation, moteur coupé à l'arrêt prolongé.", 1],
    ["Je ne touche jamais au téléphone en conduisant et je fais des pauses contre la fatigue.", 1],
    ["Je vérifie que tous les occupants ont attaché leur ceinture.", 1],
    ["Je conduis bien à vide, mais je manque encore d'expérience avec la remorque en marche arrière.", 0.5],
    ["Je vérifie la hauteur du fourgon avant d'entrer dans un parking.", 1],
    ["Je contrôle les documents de bord avant de partir.", 1],
    ["Je prends les virages plus larges et je réduis ma vitesse avec un chargement lourd.", 1],
  ],
  // Q9 — BC03 : chariot
  [
    ["Je conduis le chariot de catégorie 3 avec l'autorisation de conduite délivrée par mon employeur.", 1],
    ["Je fais les vérifications de prise de poste : fourches, mât, roues, freins, avertisseur, niveau de charge.", 1],
    ["Je lis la plaque de charge : la capacité diminue quand on lève plus haut.", 1],
    ["Je circule fourches basses et mât incliné vers l'arrière.", 1],
    ["Quand la charge masque la vue, je circule en marche arrière.", 1],
    ["Je ne transporte jamais de personne sur le chariot.", 1],
    ["À la dépose, je remets le mât vertical, je lève, j'avance lentement et je dépose.", 1],
    ["Je laisse la priorité aux piétons et j'utilise l'avertisseur aux intersections.", 1],
    ["Je maîtrise la prise de charge, mais la dépose en hauteur me demande encore de la concentration.", 0.5],
    ["En fin d'utilisation, je range le chariot fourches au sol et je retire la clé.", 1],
    ["Je sais que les chariots en porte-à-faux jusqu'à 6 000 kg sont de catégorie 3.", 1],
    ["Je signale toute anomalie avant d'utiliser le chariot.", 1],
  ],
  // Q10 — prévention et urgence
  [
    ["Face à un accident, je protège, j'examine la victime, je fais alerter le 15, le 18 ou le 112 et je secours.", 1],
    ["Je connais les principes généraux de prévention : d'abord éviter le risque, puis le réduire à la source.", 1],
    ["Je sais comprimer une plaie qui saigne abondamment en attendant les secours.", 1],
    ["J'utilise les aides mécaniques pour limiter les TMS.", 1],
    ["Je connais le document unique et je signale les risques que je repère.", 1],
    ["Je porte mes EPI : gants, chaussures de sécurité et vêtements adaptés.", 1],
    ["Je sais que le risque routier est le premier risque mortel au travail.", 1],
    ["Je sais analyser un accident en recherchant les causes liées à la tâche, au matériel, au milieu et à la personne.", 1],
    ["Je connais les gestes de secours, mais je dois encore réviser le message d'alerte.", 0.5],
    ["Je ne conduis jamais après avoir bu de l'alcool ou consommé du cannabis.", 1],
    ["Je dors suffisamment et je m'hydrate pendant les journées de déménagement.", 1],
    ["Je trie les déchets d'emballage pour protéger l'environnement.", 1],
  ],
];

/** Décalages de permutation des 10 questions ouvertes de début (choisis pour étaler les notes). */
const SEL_DEBUT = [19, 34, 51, 34, 44, 29, 50, 1, 15, 48];

export function getCAPDEM37895AutoAnswers(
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

/** Note du QCM de positionnement de DÉBUT, sur 20 : jamais au-dessus de 12, différente pour 8 apprentis. */
const NOTES_DEBUT_SUR_20 = [10, 7, 12, 8, 5, 11, 6, 9];
export function capdem37895NoteDebutSur20(idx?: number, nom?: string, prenom?: string): number {
  return NOTES_DEBUT_SUR_20[rang(baseIndex(idx, nom, prenom), 23, NOTES_DEBUT_SUR_20.length)];
}

/** Bonnes réponses au QCM de positionnement de début (10 questions → 2 à 6). */
export function capdem37895BonnesQcmDebut(nbQuestions: number, idx?: number, nom?: string, prenom?: string): number {
  return Math.floor((capdem37895NoteDebutSur20(idx, nom, prenom) / 20) * nbQuestions);
}

/** Réponses au QCM de positionnement de début : exactement `capdem37895BonnesQcmDebut` bonnes réponses. */
export function capdem37895ReponsesQcmDebut(
  questions: { options: string[]; correctIndex: number }[],
  idx: number,
  nom?: string,
  prenom?: string,
): number[] {
  const n = questions.length;
  const bonnes = capdem37895BonnesQcmDebut(n, idx, nom, prenom);
  const base = baseIndex(idx, nom, prenom);
  const justes = new Set<number>();
  for (let k = 0; justes.size < bonnes && k < n * 4; k++) justes.add(rang(base + k, 47, n));
  return questions.map((q, qi) => {
    if (justes.has(qi)) return q.correctIndex;
    const fausses = q.options.map((_, i) => i).filter(i => i !== q.correctIndex);
    return fausses[rang(base, qi + 3, fausses.length)];
  });
}

/** Notes des exercices : QCM sur 10 (5 à 10), mise en situation sur 5 (2,5 à 5). */
const NOTES_QCM_SUR_10 = [8, 6, 9, 7, 10, 5];
const NOTES_EXERCICE_SUR_5 = [4, 3, 4.5, 3.5, 5, 2.5];
export function capdem37895NoteExercice(stagiaireIdx: number, exerciceIdx: number, estQcm: boolean): number {
  const notes = estQcm ? NOTES_QCM_SUR_10 : NOTES_EXERCICE_SUR_5;
  return notes[rang(stagiaireIdx, exerciceIdx + 31, notes.length)];
}

// ---------------------------------------------------------------------------
// Profils de besoins — un projet cohérent par apprenti. Public : apprentis de 16 à 29 ans en contrat
// d'apprentissage dans une entreprise de déménagement ; financement par l'OPCO (NPEC du RNCP37895).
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
    besoin: "Apprendre à porter et manutentionner sans me blesser, en utilisant les bons gestes et les aides mécaniques.",
    objectif: "Je veux obtenir le CAP Déménageur sur véhicule utilitaire léger et travailler durablement sans douleurs.",
    projet: "Il me permettra d'être embauché{e} en CDI comme déménageur à la fin de mon contrat.",
    attentes: "L'entreprise attend que {le_sal} applique les principes de sécurité physique et utilise systématiquement les diables et les sangles de portage.",
    missions: "Préparation du matériel, emballage, portage et chargement sur les déménagements de particuliers.",
    contribution: "La formation doit réduire les arrêts liés au mal de dos dans une équipe de douze déménageurs.",
  },
  {
    besoin: "Obtenir le permis B et apprendre à conduire un fourgon de 20 m³ chargé, puis avec une remorque.",
    objectif: "Mon objectif est de devenir déménageur-conducteur et de conduire seul{e} le fourgon sur les missions régionales.",
    projet: "Il m'aidera à évoluer vers la conduite de poids lourds plus tard.",
    attentes: "L'entreprise attend {un} {collab} capable de prendre en charge le véhicule et de conduire en sécurité dès l'obtention du permis.",
    missions: "Tour du véhicule, préparation des documents de bord, conduite accompagnée du chef d'équipe, retour du véhicule au dépôt.",
    contribution: "Elle doit augmenter le nombre de conducteurs disponibles pour les départs du matin.",
  },
  {
    besoin: "Savoir emballer le fragile (vaisselle, verrerie, tableaux, électronique) et démonter / remonter le mobilier sans dommage.",
    objectif: "Je souhaite maîtriser les prestations luxe, où l'entreprise emballe tout le logement.",
    projet: "Il me permettra de devenir emball{eur} spécialisé{e} puis chef d'équipe.",
    attentes: "L'entreprise attend un emballage soigné qui supprime les réserves des clients sur la casse.",
    missions: "Emballage des pièces fragiles, démontage des meubles, marquage des cartons, tenue de l'inventaire.",
    contribution: "Elle doit faire baisser le nombre de litiges liés aux objets cassés.",
  },
  {
    besoin: "Comprendre les documents d'un déménagement et calculer volumes et charges pour préparer les missions.",
    objectif: "Mon objectif est de savoir lire un dossier de mission et vérifier seul{e} la compatibilité entre le véhicule et le chargement.",
    projet: "Il m'aidera à devenir plus tard visit{eur} métreur ou exploitant{e}.",
    attentes: "L'entreprise attend que {le_sal} prépare le matériel et contrôle la charge utile avant chaque départ.",
    missions: "Préparation des fiches de mission, liste du matériel, vérification des volumes et des masses avec l'exploitation.",
    contribution: "Elle doit éviter les surcharges et les allers-retours imprévus.",
  },
  {
    besoin: "Apprendre à charger et arrimer correctement les fourgons pour éviter la casse pendant le transport.",
    objectif: "Je veux savoir établir un plan de chargement et arrimer la charge selon les bonnes pratiques.",
    projet: "Il me permettra de prendre en charge le chargement des missions longue distance.",
    attentes: "L'entreprise attend des chargements stables, sanglés et contrôlés sur des trajets de plusieurs centaines de kilomètres.",
    missions: "Plan de chargement, calage, sangles à cliquet, contrôle aux arrêts, déchargement ordonné.",
    contribution: "Elle doit supprimer les dommages liés aux déplacements de charge.",
  },
  {
    besoin: "Utiliser le chariot élévateur au garde-meubles et organiser le stockage des biens des clients.",
    objectif: "Mon objectif est d'obtenir l'autorisation de conduite du chariot et de gérer les entrées et sorties du garde-meubles.",
    projet: "Il m'aidera à devenir responsable de garde-meubles.",
    attentes: "L'entreprise attend {un} {collab} capable de stocker et déstocker les caisses-palettes en sécurité, avec une traçabilité fiable.",
    missions: "Réception des mobiliers, conditionnement en caisses, mise en stock au chariot, inventaire et étiquetage.",
    contribution: "Elle doit fiabiliser la gestion d'un garde-meubles en croissance.",
  },
  {
    besoin: "Améliorer ma relation avec les clients, surtout quand ils sont stressés ou mécontents le jour du déménagement.",
    objectif: "Je souhaite savoir accueillir, informer et rassurer les clients, et gérer une réclamation avec calme.",
    projet: "Il me permettra de devenir chef d'équipe, en contact direct avec les clients.",
    attentes: "L'entreprise attend une communication professionnelle avec les clients, les gardiens et les voisins.",
    missions: "Accueil des clients, tour du logement, information sur le déroulement, recueil de la satisfaction.",
    contribution: "Elle doit améliorer les avis clients, essentiels pour une entreprise de déménagement de particuliers.",
  },
  {
    besoin: "Participer aux transferts de bureaux et d'archives d'entreprises, avec des délais très serrés.",
    objectif: "Mon objectif est de maîtriser l'organisation des déménagements d'entreprises : étiquetage, plans d'implantation, matériel informatique.",
    projet: "Il m'aidera à me spécialiser dans les transferts d'entreprises.",
    attentes: "L'entreprise attend {un} {collab} rigour{eux} sur l'étiquetage et le respect des plans d'implantation des clients.",
    missions: "Conditionnement du matériel informatique, caisses à archives, rolls, mise en place selon les plans, travail le week-end planifié.",
    contribution: "Elle doit permettre de respecter les délais de transfert sans interrompre l'activité des clients.",
  },
  {
    besoin: "Utiliser le monte-meubles en sécurité dans les immeubles anciens sans ascenseur.",
    objectif: "Je veux savoir mettre en place et utiliser le monte-meubles avec un périmètre de sécurité et les autorisations nécessaires.",
    projet: "Il me permettra de devenir opérat{eur} de monte-meubles dans l'entreprise.",
    attentes: "L'entreprise attend un usage sûr du monte-meubles et une préparation des autorisations de voirie avec l'exploitation.",
    missions: "Mise en place du monte-meubles, balisage, guidage des charges, communication avec l'équipe à l'étage.",
    contribution: "Elle doit réduire le portage dans les escaliers et les risques de chute.",
  },
  {
    besoin: "Me reconvertir vers le déménagement après une première expérience dans le bâtiment, en acquérant les méthodes du métier.",
    objectif: "Mon objectif est d'obtenir un premier diplôme reconnu et de trouver ma place dans une équipe.",
    projet: "Il m'aidera à changer de métier durablement.",
    attentes: "L'entreprise attend que {le_sal} mette son expérience du chantier au service de l'équipe en respectant les méthodes du déménagement.",
    missions: "Démontage et remontage du mobilier, portage, protection des lieux, aide au chargement.",
    contribution: "Elle doit renforcer une équipe confrontée à un fort volume de déménagements l'été.",
  },
  {
    besoin: "Consolider le français et les mathématiques pour réussir les épreuves générales du CAP et rédiger des documents clairs.",
    objectif: "Je souhaite réussir les enseignements généraux et savoir rédiger un compte rendu et des réserves.",
    projet: "Il me permettra d'obtenir le diplôme complet et de poursuivre éventuellement vers un bac professionnel.",
    attentes: "L'entreprise attend des documents de fin de mission lisibles et exacts.",
    missions: "Renseignement des fiches de mission, inventaires, fiches de retour du véhicule, comptes rendus d'incident.",
    contribution: "Elle doit améliorer la qualité des documents transmis aux clients et à l'exploitation.",
  },
  {
    besoin: "Prévenir les risques professionnels et savoir réagir en cas d'accident sur un chantier ou sur la route.",
    objectif: "Mon objectif est de devenir sauveteur secouriste du travail et d'appliquer la prévention au quotidien.",
    projet: "Il m'aidera à devenir référent{e} sécurité de l'équipe.",
    attentes: "L'entreprise attend {un} {collab} attenti{f} aux risques, qui porte ses EPI et signale les situations dangereuses.",
    missions: "Vérification des EPI et du matériel, balisage, participation à la mise à jour du document unique.",
    contribution: "Elle doit faire baisser les accidents du travail dans l'entreprise.",
  },
];

/** Profil de l'apprenti : même résultat dans l'analyse des besoins et dans l'évaluation des besoins. */
function profilCAPDEM37895(idx: number | undefined, nom?: string, prenom?: string): ProfilBesoin {
  return PROFILS[rang(baseIndex(idx, nom, prenom), 2, PROFILS.length)];
}

const remplirProfil = (txt: string, fem: boolean) =>
  accorder(
    txt
      .replace(/\{un\}/g, fem ? "une" : "un")
      .replace(/\{collab\}/g, fem ? "collaboratrice" : "collaborateur")
      .replace(/\{le_sal\}/g, fem ? "l'apprentie" : "l'apprenti")
      .replace(/\{f\}/g, fem ? "ve" : "f"),
    fem,
  );

export function getCAPDEM37895Besoin(nom?: string, prenom?: string, civilite?: string, idx?: number): string {
  return remplirProfil(profilCAPDEM37895(idx, nom, prenom).besoin, isFeminin(civilite, prenom));
}

// ---------------------------------------------------------------------------
// Mises en situation — production écrite de l'apprenti (fil rouge MÉRIDIA DÉMÉNAGEMENTS)
// Indices : 0 diagnostic, 1 BC01 préparation, 2 BC01 itinéraire / incident, 3 BC02 client et emballage,
//           4 BC02 portage, 5 BC02 chargement, 6 BC02 livraison et fin, 7 BC03 conduite, 8 BC03 chariot,
//           9 prévention ; 8 productions par banque.
// La k-ième production de chaque banque suit le même terrain (entreprise d'accueil fictive) :
//   0 PME de déménagement de particuliers, Villeurbanne (14 salariés) · 1 déménagement et garde-meubles,
//   Saint-Étienne (35) · 2 transferts d'entreprises, Lyon 7e (60) · 3 agence d'un réseau, Bourg-en-Bresse (8)
//   4 déménagement et self-stockage, Grenoble (25) · 5 entreprise familiale avec monte-meubles, Annecy (12)
//   6 longue distance, Clermont-Ferrand (40) · 7 transferts pour collectivités et hôpitaux, Valence (30)
// ---------------------------------------------------------------------------
const EXERCICES_PRODUCTIONS: string[][] = [
  // 0 — Diagnostic de départ
  [
    "Après une troisième et une seconde générale arrêtée, je suis apprenti{e} dans une PME de déménagement de particuliers à Villeurbanne (14 salariés, 4 fourgons capitonnés de 20 m³). Je n'ai pas encore le permis B : code obtenu, examen de conduite prévu en mars. On m'a confié l'emballage des livres, le portage des cartons et le nettoyage des fourgons. Autoévaluation : BC01 1/4, BC02 2/4, BC03 1/4, prévention 2/4. Forces : condition physique, ponctualité, sens du service. Vigilance : gestes et postures, calculs de volume, conduite. Objectifs : obtenir le permis avant l'été, réussir la situation d'évaluation EP2 sur l'emballage, appliquer les gestes sans y penser.",
    "Titulaire d'un CAP Opérateur logistique, je suis apprenti{e} dans une entreprise de déménagement et de garde-meubles à Saint-Étienne (35 salariés, garde-meubles de 1 200 m², un chariot élévateur). J'ai le permis B depuis un an. Je participe aux réceptions au garde-meubles et aux chargements. Autoévaluation : BC01 2/4, BC02 2/4, BC03 2/4, prévention 2/4. Forces : habitude des palettes et du stockage, permis. Vigilance : relation client, emballage du fragile. Objectifs : obtenir l'autorisation de conduite du chariot, apprendre le conditionnement, réussir l'EP3.",
    "Je viens d'un bac pro commerce non terminé ; je suis apprenti{e} dans une entreprise de transferts d'entreprises à Lyon 7e (60 salariés), qui déménage des bureaux et des archives, souvent le week-end. Pas encore de permis. Je prépare les caisses à archives et j'étiquette le mobilier selon les plans. Autoévaluation : BC01 2/4, BC02 1/4, BC03 0/4, prévention 1/4. Forces : rigueur, aisance à l'écrit. Vigilance : portage, chargement. Objectifs : maîtriser l'étiquetage et les plans d'implantation, passer le permis en première année, réussir l'EP1.",
    "Après deux ans d'intérim comme manutentionnaire, je suis apprenti{e} dans l'agence de Bourg-en-Bresse d'un réseau de déménageurs (8 salariés, 2 fourgons, 1 remorque). J'ai le permis B. On me confie déjà le portage, le démontage des lits et la conduite du petit fourgon accompagné{e}. Autoévaluation : BC01 1/4, BC02 3/4, BC03 2/4, prévention 1/4. Forces : expérience physique, débrouillardise. Vigilance : documents de mission, réserves, prévention du mal de dos. Objectifs : conduire avec la remorque, apprendre à rédiger des réserves, réussir le CCF de l'EP1.",
    "Je sors d'une seconde professionnelle ; je suis apprenti{e} dans une entreprise de déménagement et de self-stockage à Grenoble (25 salariés). Pas encore de permis. Je fais l'accueil des clients au self-stockage et j'aide aux déménagements en montagne, avec des accès difficiles. Autoévaluation : BC01 1/4, BC02 1/4, BC03 1/4, prévention 1/4. Forces : contact client, motivation. Vigilance : tout le côté technique. Objectifs : apprendre les techniques d'emballage, passer le permis, connaître les règles de sécurité du portage.",
    "J'ai un CAP Menuisier fabricant ; je suis apprenti{e} dans une entreprise familiale d'Annecy (12 salariés) qui utilise souvent un monte-meubles. J'ai le permis B. On me confie le démontage et le remontage des meubles et l'aide au monte-meubles. Autoévaluation : BC01 2/4, BC02 3/4, BC03 2/4, prévention 2/4. Forces : outillage et mobilier, précision. Vigilance : chargement, conduite en montagne. Objectifs : maîtriser le monte-meubles et son périmètre de sécurité, réussir l'EP2, conduire le fourgon chargé.",
    "Après une première année de bac pro logistique, je suis apprenti{e} dans une entreprise de déménagements longue distance à Clermont-Ferrand (40 salariés), avec des trajets de plusieurs centaines de kilomètres. J'ai le permis B depuis peu. Je participe aux chargements et je fais le tour des véhicules au départ. Autoévaluation : BC01 2/4, BC02 2/4, BC03 2/4, prévention 2/4. Forces : sérieux, intérêt pour la route. Vigilance : arrimage, temps de travail sur les longs trajets. Objectifs : maîtriser l'arrimage, comprendre les règles de repos, réussir l'EP3.",
    "Titulaire d'un brevet des collèges, je suis apprenti{e} dans une entreprise de transferts de mobilier pour les collectivités et les hôpitaux à Valence (30 salariés). Pas de permis pour l'instant. Je déplace des lits médicalisés, des armoires et des cartons d'archives selon des plans. Autoévaluation : BC01 1/4, BC02 2/4, BC03 0/4, prévention 2/4. Forces : calme, respect des consignes. Vigilance : écrit, calculs, conduite. Objectifs : progresser en français et en mathématiques, obtenir le permis, devenir sauveteur secouriste du travail.",
  ],
  // 1 — BC01 : préparer la mission et compatibilité
  [
    "J'ai extrait du dossier DURAND : départ Lyon 3e au 4e avec ascenseur, arrivée Annecy à l'étage sans ascenseur avec une allée de 40 m, 31 m³ et 2 900 kg, prestation standard (fragile emballé par nous), déclaration de valeur à vérifier. Composition : deux fourgons de 20 m³ et le 12 m³ = 52 m³ et 3 300 kg de charge utile, donc compatible ; deux fourgons de 20 m³ seuls ne donnent que 2 100 kg. Tous les véhicules font 3 500 kg de PTAC : permis B. J'ai listé les documents de bord et le matériel (caisses à vaisselle, couvertures, sangles, diables, outillage). Dans mon entreprise, je vais proposer cette double vérification volume et masse.",
    "J'ai d'abord comparé le devis et l'inventaire : 31 m³ partout, mais deux objets lourds (buffet et réfrigérateur) à signaler à l'équipe. Volume : 2 × 20 + 12 = 52 m³ ≥ 31 m³. Masse : 1 050 + 1 050 + 1 200 = 3 300 kg ≥ 2 900 kg. J'ai testé la solution avec la remorque : 1 050 + 1 200 + 520 = 2 770 kg, insuffisant. La remorque de 750 kg de PTAC reste possible avec le permis B. Documents : permis, certificats d'immatriculation, assurance, constat, lettre de voiture. Au garde-meubles de mon entreprise à Saint-Étienne, on fait le même contrôle pour les sorties de stock.",
    "Mon tableau d'analyse reprend chaque document et ce que j'en retiens : devis (prestation standard, emballage du fragile par l'entreprise), inventaire (31 m³, 2 900 kg), déclaration de valeur (limite d'indemnisation), lettre de voiture (adresses, dates, signatures). J'ai justifié la composition 20 + 20 + 12 m³ par le calcul et montré que le volume seul ne suffit pas. Pour le permis, j'ai rappelé la règle des 3 500 kg et celle de la remorque de 750 kg. Dans les transferts de bureaux que fait mon entreprise, la masse des archives est souvent sous-estimée : c'est le même piège.",
    "Je n'ai pas tout de suite pensé à la masse : mon premier calcul ne portait que sur le volume (40 m³ avec deux fourgons de 20 m³). En reprenant avec la charge utile, j'ai trouvé 2 100 kg, insuffisant pour 2 900 kg ; j'ai donc ajouté le 12 m³ pour arriver à 3 300 kg. Permis B pour tous les véhicules. J'ai complété la liste du matériel avec les protections d'ascenseur et les housses à matelas. Dans mon agence de Bourg-en-Bresse, je vérifierai désormais la charge utile sur le certificat d'immatriculation.",
    "J'ai surligné dans le dossier les accès : ascenseur au départ, étage sans ascenseur et allée de 40 m à l'arrivée, ce qui demande des diables et peut-être un plateau rouleur. Composition retenue : deux fourgons de 20 m³ et un de 12 m³, soit 52 m³ et 3 300 kg pour 31 m³ et 2 900 kg. J'ai vérifié qu'avec le permis B je peux conduire chaque fourgon. Documents de bord listés. Dans mon entreprise de Grenoble, les accès en montagne rendent cette préparation encore plus importante.",
    "La lecture du dossier m'a fait repérer une armoire à démonter et une table en verre à protéger. J'ai calculé : volume disponible 52 m³ pour 31 m³, charge utile 3 300 kg pour 2 900 kg, la marge de 400 kg est confortable. Une solution avec un fourgon de 20 m³, le 12 m³ et la remorque ne passe pas en masse (2 770 kg). Permis B et remorque de 750 kg au plus. J'ai préparé la liste de l'outillage de démontage et des sachets pour la visserie, comme je le fais à Annecy avant chaque chantier.",
    "Pour la mission DURAND, j'ai établi une fiche : informations clients, accès, prestations, objets de valeur déclarés, horaires. Calcul de compatibilité : avec deux 20 m³ seulement, on dépasserait la charge utile de 800 kg ; avec deux 20 m³ et le 12 m³, on a 52 m³ et 3 300 kg. Tous les véhicules se conduisent avec le permis B. Documents de bord et matériel d'arrimage listés. Mon entreprise de Clermont-Ferrand fait de la longue distance : une surcharge y serait encore plus dangereuse.",
    "J'ai organisé ma réponse en cinq parties. 1. Informations : adresses, 31 m³, 2 900 kg, prestation standard, déclaration de valeur. 2. Composition : 2 × 20 m³ + 12 m³ = 52 m³ et 3 300 kg, compatible. 3. Permis B pour chaque véhicule, remorque de 750 kg possible. 4. Documents de bord. 5. Matériel : emballage, outillage, diables, sangles, protections. Dans mon entreprise de Valence, on prépare de la même façon les transferts de mobilier hospitalier.",
  ],
  // 2 — BC01 : itinéraire, temps, incident
  [
    "Trajet : 104 / 70 = 1,49 h, soit environ 1 h 29 ; départ 7 h 30, arrivée vers 9 h, la livraison de 9 h 30 est tenable. J'ai vérifié la hauteur du fourgon, les ZFE (règles à vérifier sur le site de la collectivité) et le stationnement devant le domicile. Quand l'autoroute est bloquée, on s'arrête sur une aire, on choisit un itinéraire adapté et on prévient l'exploitation qui informe le client. Pour la commode, photos, réserves précises sur la lettre de voiture, signatures et information de l'exploitation. Repos quotidien de 11 heures et pauses respectées.",
    "J'ai calculé 1 h 29 de trajet et prévu 30 minutes de marge pour la circulation et le stationnement. Contraintes vérifiées : gabarit, rues étroites, autorisation de stationnement demandée à la mairie si nécessaire. Pour la déviation, c'est mon collègue passager qui appelle l'exploitation, jamais le conducteur. Les réserves sur la commode décrivent l'éclat (taille, emplacement sur le plateau), avec la date et les signatures. Sur la durée du travail, j'ai cité le repos de 11 heures et les règles propres au transport routier que l'exploitation applique.",
    "Ma réponse sur l'itinéraire : vitesse moyenne de 70 km/h, 104 km, environ 1 h 30, arrivée avant 9 h. Pour l'incident, j'ai d'abord écrit « sous réserve de déballage », puis j'ai corrigé avec le formateur : il faut des réserves précises. J'ai listé les informations à donner à l'exploitation en cas de déviation. Dans mon entreprise de transferts d'entreprises, les horaires sont imposés par le client, donc la marge de temps est essentielle.",
    "J'ai trouvé une durée de 1 h 29 et une arrivée vers 9 h. J'ai complété avec les contraintes du fourgon de 20 m³ : hauteur sous les ponts et les parkings, ZFE et vignette Crit'Air, stationnement. En cas de commode abîmée, on ne promet rien au client mais on décrit le dommage par écrit avec lui. Je n'avais pas pensé au repos quotidien de 11 heures entre deux journées, je l'ai ajouté après correction. Dans mon agence, les journées sont longues l'été : ce point me concerne.",
    "Calcul : 104 km à 70 km/h = 1,49 h, soit 1 h 29 min. Pour la déviation, je me suis appuyé{e} sur un guidage adapté aux utilitaires et j'ai prévu d'informer le client du nouvel horaire par l'exploitation. Les réserves sur la commode sont écrites, datées, précises et signées par le client et le chef d'équipe, avec des photos. À Grenoble, mon entreprise vérifie toujours les routes de montagne et la météo avant le départ.",
    "J'ai présenté le calcul du temps de trajet et l'heure d'arrivée prévisible, puis les contraintes : hauteur, ZFE, stationnement, horaires du client. Pour l'accident sur l'autoroute, je m'arrête en sécurité avant de modifier le trajet. Pour la commode, je ne conteste pas et je décris l'éclat sur la lettre de voiture. Durée du travail : 35 heures par semaine, repos quotidien de 11 heures, pauses. À Annecy, le stationnement en centre-ville demande souvent une autorisation de la mairie.",
    "La partie la plus utile pour moi a été la gestion du temps : sur les trajets longs de mon entreprise de Clermont-Ferrand, la fatigue est un vrai risque. Pour cet exercice : 1 h 29 de trajet, arrivée vers 9 h, marge de 30 minutes. J'ai listé les informations à transmettre à l'exploitation en cas de déviation et rédigé des réserves précises pour la commode. J'ai rappelé le repos quotidien et l'enregistrement des heures de chacun.",
    "J'ai fait le calcul (1 h 29), puis j'ai repris chaque contrainte de l'itinéraire. Pour la déviation : arrêt en sécurité, choix d'un nouvel itinéraire compatible avec le gabarit, appel de l'exploitation par le passager. Pour la commode : photos, description de l'éclat, réserves signées, information de l'exploitation. Dans mon entreprise de Valence, les livraisons dans les hôpitaux ont des créneaux stricts, donc je prévois toujours une marge.",
  ],
  // 3 — BC02 : relation client et conditionnement
  [
    "Accueil : je me présente, je rappelle le déroulement et je fais le tour du logement avec Mme GARNIER pour repérer le fragile et ce qui reste. Protections : sols, portes, rampes, ascenseur réservé auprès du gardien. Vaisselle emballée pièce par pièce, assiettes sur la tranche ; verres à pied dans du papier de soie puis du papier bulle ; écran plat en papier bulle avec coins, debout ; miroir avec cornières et croix d'adhésif ; lave-linge vidangé, tambour bridé. Marquage par pièce et inventaire. Pour le retard, j'écoute, je m'excuse et j'explique sans accuser.",
    "J'ai préparé la phrase d'accueil et la liste des questions à poser à la cliente. Pour le conditionnement, j'ai fait un tableau objet / matériaux / technique : il m'a aidé{e} à ne rien oublier. J'ai ajouté que les objets de valeur restent avec la cliente. Pour la réclamation, je reformule son mécontentement et je préviens le chef d'équipe. Au garde-meubles de mon entreprise, le marquage des cartons est encore plus important pour retrouver les biens des mois plus tard.",
    "Mon point fort a été le marquage : pièce de destination, contenu, fragile, haut, numéro reporté sur l'inventaire, comme pour les étiquettes des transferts de bureaux de mon entreprise. J'ai détaillé l'emballage des verres à pied et du miroir. Pour l'accueil, j'ai rappelé l'importance de la tenue et de la courtoisie avec le gardien. La réponse au retard est calme et sans excuse inventée.",
    "J'ai décrit les protections avant tout : sols, encadrements, rampes et ascenseur. Puis le conditionnement : caisse à vaisselle, papier de soie, papier bulle, couvertures. J'avais oublié les brides du lave-linge, je les ai ajoutées après la correction. Face à la cliente mécontente, je ne me justifie pas longuement : je m'excuse et je montre que la journée est organisée. Je vais appliquer cette méthode dans mon agence.",
    "Au self-stockage de mon entreprise, je fais déjà l'accueil : je me suis appuyé{e} sur cette expérience pour la présentation et l'écoute. Pour l'emballage, j'ai suivi les fiches réflexes : assiettes sur la tranche, verres protégés un à un, écran debout, miroir protégé aux angles. Marquage et inventaire carton par carton. J'ai rédigé la réponse orale au retard en quatre phrases.",
    "J'ai organisé la matinée chez Mme GARNIER : accueil, tour du logement, protections, puis emballage pièce par pièce en commençant par la cuisine. J'ai précisé le démontage des meubles avec la visserie en sachets étiquetés, comme je le fais à Annecy. Pour l'écran plat, les câbles vont dans un sachet scotché. Réponse au retard : écoute, excuses, explication simple.",
    "Pour la relation client, j'ai insisté sur l'information : expliquer l'ordre des opérations et l'heure prévue de départ. Pour le conditionnement, j'ai traité chaque objet demandé avec les bons matériaux. Sur les longues distances de mon entreprise, un emballage insuffisant ne pardonne pas : je soigne particulièrement le calage dans les cartons.",
    "J'ai rédigé l'accueil, la liste des protections et le conditionnement de chaque objet. Dans mon entreprise de Valence, on emballe aussi du matériel médical fragile : les principes sont les mêmes, calage et protection des angles. Pour la réclamation, j'ai choisi des mots simples et courtois, et j'ai prévu de prévenir l'exploitation.",
  ],
  // 4 — BC02 : portage
  [
    "Réglementation : l'employeur limite la manutention manuelle ; au-delà de 55 kg il faut être reconnu apte par le médecin du travail, jamais plus de 105 kg ; 25 kg pour les femmes. Analyse : réfrigérateur de 110 kg, armoire encombrante, 40 cartons de livres, escalier de 4 étages. Organisation : armoire démontée, réfrigérateur vidé et debout sur un diable sanglé, deux porteurs et un guide, cartons de livres petits. Dans l'escalier : dos droit, jambes fléchies, charge près du corps, porteur du bas en appui. Si c'est trop étroit : monte-meubles avec périmètre de sécurité.",
    "J'ai d'abord observé la situation : largeur de l'escalier, paliers, éclairage. J'ai ensuite listé les déterminants (objet, milieu, organisation) et proposé des améliorations : diable d'escalier, sangles de portage, rotation sur les cartons de livres, pauses. J'ai rappelé l'article R4541-9. Au garde-meubles de mon entreprise, nous utilisons déjà des plateaux rouleurs : je les ai proposés pour les déplacements à plat.",
    "Je me suis appuyé{e} sur la démarche de prévention : observer, analyser, proposer. Pour le réfrigérateur, je n'aurais pas pensé à le transporter debout, c'est la correction qui me l'a appris. Organisation à trois : un chef de manœuvre qui annonce chaque mouvement. Dans les transferts de bureaux de mon entreprise, on démonte systématiquement les grands meubles, je l'ai appliqué à l'armoire.",
    "J'ai beaucoup porté en intérim sans méthode ; cet exercice m'a fait comprendre pourquoi j'avais mal au dos. J'ai décrit les principes de sécurité physique et d'économie d'effort et l'usage des sangles de portage. J'ai calculé que 40 cartons de livres représentent une charge cumulée importante et proposé de petits cartons. Alternative : monte-meubles par la fenêtre, avec balisage.",
    "Analyse : risques de chute, d'écrasement, de lombalgie. Organisation : démontage, diable, sangles, rotation. Principes appliqués dans l'escalier. J'ai précisé que le réfrigérateur doit être vidé et débranché la veille. À Grenoble, mon entreprise rencontre souvent des escaliers étroits dans les chalets : le monte-meubles est fréquemment utilisé.",
    "Le monte-meubles est mon quotidien à Annecy : j'ai détaillé sa mise en place, le périmètre de sécurité, l'autorisation de voirie et la communication avec l'équipe à l'étage. Pour le portage dans l'escalier, j'ai rappelé les principes et la répartition des rôles. J'ai aussi cité les limites de l'article R4541-9.",
    "J'ai construit un tableau risques / mesures : chute → escalier dégagé et éclairé ; lombalgie → aides mécaniques et principes d'économie d'effort ; écrasement → gants, chaussures, coordination. Pour le réfrigérateur : diable sanglé et deux porteurs. Les longues journées de mon entreprise de Clermont-Ferrand rendent les pauses indispensables.",
    "J'ai rappelé la réglementation, puis analysé la situation de travail avant de proposer l'organisation. Dans mon entreprise de Valence, on déplace des lits médicalisés : on utilise toujours des aides et on ne porte jamais seul. J'ai repris ces habitudes pour le réfrigérateur et l'armoire.",
  ],
  // 5 — BC02 : chargement et arrimage
  [
    "Masse : 70 + 75 + 60 + 55 + 70 + 110 + 540 + 100 = 1 080 kg, soit 30 kg de plus que la charge utile de 1 050 kg : je retire au moins trois cartons de 12 kg pour les mettre dans un autre véhicule. Plan : buffet, réfrigérateur et lave-linge contre la cloison avant, répartis gauche / droite, puis matelas et canapé sur le côté, mur de cartons lourds en bas, fragile calé, objets à décharger en premier près des portes. Arrimage : sangles à cliquet sur les rails, couvertures, blocage sans vide. Contrôle des sangles au premier arrêt.",
    "Mon premier calcul oubliait les objets divers : j'avais trouvé 980 kg. Avec les 100 kg, on arrive à 1 080 kg, au-dessus de la charge utile. J'ai donc proposé de déplacer des cartons. J'ai dessiné le plan de chargement en trois zones et expliqué l'arrimage par blocage et par frottement. Au garde-meubles de mon entreprise, on sangle aussi les caisses sur le chariot de transport.",
    "J'ai présenté le calcul et la conclusion : surcharge de 30 kg, interdite. Plan de chargement décrit zone par zone, avec le centre de gravité bas et centré. J'ai cité la norme NF EN 12195-1 pour le calcul des forces d'arrimage. Pour les transferts de bureaux de mon entreprise, on charge par étage et par service : l'ordre de chargement est essentiel.",
    "Dans mon agence, on charge souvent « à l'œil » : cet exercice m'a montré l'intérêt de calculer. Masse 1 080 kg, charge utile dépassée. J'ai expliqué les risques d'une charge mal arrimée : freinage plus long, instabilité, casse. Vérifications au premier arrêt : sangles, absence de déplacement, ouverture prudente des portes.",
    "J'ai calculé 1 080 kg et proposé de retirer trois cartons. Le plan respecte la règle : lourd en bas et à l'avant, léger en haut, fragile protégé. J'ai détaillé les moyens de calage : couvertures, barres de blocage, mur de cartons jointif. Les routes de montagne autour de Grenoble rendent l'arrimage encore plus important.",
    "Calcul de masse, constat de surcharge, solution. Le plan de chargement est décrit avec un schéma légendé. Je sangle le buffet et le réfrigérateur séparément sur les rails. Le monte-meubles de mon entreprise d'Annecy permet de charger plus vite, mais l'ordre de chargement reste le même.",
    "Sur la longue distance, mon entreprise de Clermont-Ferrand contrôle les sangles à chaque arrêt : je l'ai repris dans les vérifications. Masse : 1 080 kg, surcharge de 30 kg. Plan : lourds contre la cloison avant et répartis, mur de cartons stable. Arrimage par blocage complété par des sangles à cliquet.",
    "J'ai suivi la méthode du cours : calculer, répartir, caler, sangler, contrôler. Résultat du calcul : 1 080 kg pour 1 050 kg de charge utile, donc je décharge trois cartons. Dans mon entreprise de Valence, on transporte du mobilier hospitalier lourd : les mêmes règles de répartition s'appliquent.",
  ],
  // 6 — BC02 : livraison et fin de mission
  [
    "Livraison : stationnement au plus près, protections, chef d'équipe qui oriente selon le plan de Mme DURAND, déchargement dans l'ordre inverse du chargement. Remontage des meubles avec la visserie étiquetée, retrait des protections, nettoyage des passages. Réserves : « carton n° 27 cuisine écrasé sur un angle, deux assiettes cassées constatées en présence du client, photos prises », datées et signées. Fin : inventaire vérifié, lettre de voiture et déclaration de fin de travail signées, questionnaire de satisfaction. Au dépôt : matériel compté, fourgon nettoyé, déchets triés.",
    "J'ai organisé la livraison par pièce : chaque carton marqué part directement dans la bonne pièce. Pour les réserves, j'ai décrit précisément le carton écrasé et son contenu ; je n'ai pas écrit de formule vague. Au dépôt de mon entreprise de Saint-Étienne, on remplit une fiche de retour et on range les couvertures pliées.",
    "Mon entreprise de transferts suit des plans d'implantation : j'ai appliqué la même méthode au plan de la cliente. Remontage et remise en conformité décrits, réserves précises, signatures. J'ai ajouté la récupération des cartons réutilisables et le tri du plastique et du papier.",
    "J'ai rédigé les réserves deux fois : la première était trop vague, la seconde décrit le numéro du carton, le dommage et les objets cassés. Fin de mission : signatures, satisfaction, remerciements. Restitution : matériel, véhicule propre et plein fait. Dans mon agence, je propose d'utiliser une check-list de fin de mission.",
    "Livraison à l'étage sans ascenseur : diables et porteurs organisés, protections dans l'escalier. Remontage du lit et de l'armoire. Réserves signées avec photos. Au self-stockage de mon entreprise à Grenoble, on vérifie aussi l'état des biens à la sortie, avec la même rigueur.",
    "À Annecy, l'allée de 40 m demande des plateaux rouleurs : je l'ai prévu. Placement selon le plan, remontage soigné, nettoyage. Réserves précises sur le carton écrasé, signatures du client et du chef d'équipe. Fin de mission et restitution du matériel décrites étape par étape.",
    "J'ai décrit la fin de mission comme la font les équipes longue distance de mon entreprise : contrôle de l'inventaire avec le client, réserves écrites, signatures, puis appel de l'exploitation. Au retour, fiche du véhicule, kilométrage, anomalies et matériel manquant signalés.",
    "J'ai suivi les étapes : livraison, remontage, remise en conformité, réserves, signatures, restitution. Dans mon entreprise de Valence, les transferts hospitaliers se terminent par un procès-verbal de fin de travaux signé par le responsable du site : c'est le même principe que la déclaration de fin de travail.",
  ],
  // 7 — BC03 : conduite
  [
    "Tour du véhicule : pneus, feux, rétroviseurs, niveaux, carrosserie, porte arrière, gilet et triangle ; dégâts notés sur la fiche de prise en charge ; documents du fourgon et de la remorque. Permis : remorque de PTAC 750 kg, permis B suffisant ; avec 1 200 kg, l'ensemble ferait 4 700 kg, il faudrait le permis BE. Attelage : tête verrouillée, câble de rupture, prise électrique, essai des feux, roue jockey relevée. Conduite : distances augmentées, freinage anticipé, virages larges, marche arrière guidée. Éco-conduite et aucun téléphone en main.",
    "Je n'ai pas encore le permis : j'ai travaillé la prise en charge et l'attelage sur la piste du CFA. J'ai bien compris la règle : remorque de 750 kg au plus avec le permis B, B96 jusqu'à 4 250 kg d'ensemble, BE au-delà. J'ai listé les adaptations de conduite en charge. Je vais faire le tour des véhicules du garde-meubles avec mon tuteur à chaque départ.",
    "Mon tour du véhicule suit une check-list en 12 points. Pour la remorque de 1 200 kg, j'ai calculé 3 500 + 1 200 = 4 700 kg : permis BE obligatoire. Pour la conduite, j'ai insisté sur la hauteur du fourgon dans les parkings des bureaux que mon entreprise déménage. Éco-conduite : anticipation et allure régulière.",
    "Je conduis déjà le petit fourgon avec mon chef d'équipe ; j'ai appris ici à vérifier la masse remorquable sur le certificat d'immatriculation. Attelage et contrôles décrits. Conduite avec remorque : vitesse adaptée, vent latéral, marche arrière lente et guidée. Je fais des pauses toutes les deux heures environ sur les trajets longs.",
    "Prise en charge décrite étape par étape avec la fiche. Permis B et remorque : règles des 750 kg et de l'ensemble. En montagne, autour de Grenoble, j'ai ajouté le frein moteur dans les descentes et la vérification des équipements d'hiver selon la réglementation locale. Règles de prévention : pas de téléphone, pas d'alcool, ceinture.",
    "J'ai présenté les contrôles et l'attelage, puis la conduite en charge dans les rues étroites d'Annecy : gabarit, angles morts, guidage par un équipier pour les manœuvres. Le monte-meubles sur remorque de mon entreprise demande les mêmes vérifications d'attelage.",
    "Sur les longs trajets de mon entreprise, la fatigue est le premier danger : j'ai ajouté les pauses et l'alternance des conducteurs. Permis : B pour la remorque de 750 kg, BE pour l'ensemble de 4 700 kg. Éco-conduite : pression des pneus, anticipation, moteur coupé à l'arrêt prolongé.",
    "J'ai décrit le tour du véhicule et l'attelage, puis les adaptations de conduite. Je n'ai pas encore mon permis : je m'entraîne sur la piste du CFA. Dans mon entreprise de Valence, les livraisons dans les hôpitaux imposent des manœuvres précises : la marche arrière guidée est obligatoire.",
  ],
  // 8 — BC03 : chariot élévateur
  [
    "Le chariot frontal de 2 500 kg est en porte-à-faux et de capacité inférieure à 6 000 kg : catégorie 3 de la R489. Il faut une autorisation de conduite de l'employeur (aptitude médicale, contrôle des connaissances et du savoir-faire, connaissance des lieux). Prise de poste : fourches, mât, chaînes, roues, freins, avertisseur, niveau de charge. Plaque de charge : 450 kg à 2,20 m à vérifier avec le centre de charge. Prise : fourches engagées, légère levée, mât en arrière ; dépose : mât vertical, levée, avance lente. Circulation charge basse, piétons prioritaires, pas de passager.",
    "Au garde-meubles de mon entreprise, je vois ce chariot tous les jours : cet exercice m'a appris à lire la plaque de charge. J'ai détaillé les vérifications de prise de poste et les étapes de mise en stock. J'ai rappelé que l'autorisation de conduite est délivrée par l'employeur et que le CACES est le moyen d'évaluation recommandé.",
    "J'ai découvert le chariot au CFA. Catégorie 3, autorisation de conduite, vérifications, plaque de charge, étapes de prise et de dépose, règles de circulation : j'ai tout présenté sous forme de check-list. Mon entreprise de transferts utilise surtout des transpalettes, mais les règles de circulation sont proches.",
    "J'ai présenté la catégorie 3 et l'autorisation de conduite. Pour la stabilité, j'ai expliqué que la capacité baisse quand on lève haut ou quand la charge est mal centrée. Étapes de prise et de dépose décrites. Interdictions : transporter une personne, circuler charge haute, dépasser la capacité.",
    "Le self-stockage de mon entreprise à Grenoble a un chariot : j'ai repris ses consignes. Vérifications de prise de poste, lecture de la plaque, mise en stock des caisses à 2,20 m, circulation et priorité aux piétons. En fin d'utilisation : fourches au sol, frein serré, clé retirée.",
    "J'ai suivi la logique de la recommandation R489 : catégorie, autorisation, vérifications, utilisation. J'ai insisté sur la dépose en hauteur : mât vertical avant d'avancer. Mon entreprise d'Annecy n'a pas de chariot, mais le monte-meubles demande aussi une grande vigilance sur les charges suspendues.",
    "J'ai détaillé la prise et la dépose étape par étape, puis la circulation : charge basse, marche arrière si la vue est masquée, avertisseur aux intersections. Mon entreprise de Clermont-Ferrand stocke des mobiliers entre deux déménagements longue distance : le chariot y est utilisé chaque semaine.",
    "Catégorie 3, autorisation de conduite, prise de poste, plaque de charge, étapes et règles : j'ai présenté chaque point. Dans mon entreprise de Valence, on stocke du mobilier hospitalier en racks : les mêmes règles de stabilité s'appliquent.",
  ],
  // 9 — prévention et urgence
  [
    "Conduite à tenir : protéger en sécurisant l'escalier, examiner, comprimer la plaie de l'avant-bras, allonger la victime sans la déplacer à cause du dos, faire alerter le 15 ou le 18 (112 en Europe), surveiller. Message : qui appelle, adresse et accès, ce qui s'est passé, état de la victime, gestes faits. Causes : carton trop lourd, vue masquée, escalier encombré, rampe saillante, fatigue. Mesures : petits cartons, aides mécaniques, escalier dégagé et éclairé, rotation, EPI. Déclaration de l'accident à la CPAM dans les 48 heures et mise à jour du document unique.",
    "J'ai suivi la démarche du sauveteur secouriste du travail : protéger, examiner, faire alerter, secourir. Pour l'analyse, j'ai séparé les faits des opinions puis cherché les causes (individu, tâche, matériel, milieu). Au garde-meubles de mon entreprise, j'ai proposé d'ajouter un éclairage dans l'escalier de la mezzanine.",
    "Pour le message d'alerte, j'ai rédigé un exemple complet. L'analyse de l'accident m'a montré que plusieurs causes s'additionnent. J'ai classé mes mesures selon les principes généraux de prévention : éviter, réduire à la source, protéger collectivement, former, puis EPI. Dans mon entreprise de transferts, les cartons d'archives sont lourds : j'ai proposé des caisses plus petites.",
    "J'ai déjà vu un collègue se couper en intérim, sans savoir quoi faire. Ici j'ai appris : comprimer la plaie, faire alerter, surveiller. Mon analyse de l'accident liste les causes et propose des mesures concrètes. J'ai ajouté l'obligation de déclarer l'accident du travail et la mise à jour du document unique.",
    "Conduite à tenir détaillée, message d'alerte complet, analyse des causes. À Grenoble, mon entreprise intervient souvent dans des chalets aux escaliers raides : j'ai proposé le monte-meubles et l'éclairage portatif comme mesures de prévention.",
    "J'ai rédigé la conduite à tenir et le message d'alerte, puis l'arbre des causes simplifié. Mesures proposées : réduire le poids des cartons, monte-meubles, protection de la rampe, gants. Dans mon entreprise d'Annecy, je vais proposer cette analyse en réunion d'équipe.",
    "Les longues journées de mon entreprise de Clermont-Ferrand favorisent la fatigue : je l'ai identifiée comme cause principale. Conduite à tenir et alerte décrites. Mesures : pauses, rotation, aides mécaniques, organisation du chantier. Obligations de l'employeur rappelées.",
    "J'ai présenté la démarche SST, le message d'alerte et l'analyse de l'accident. Dans mon entreprise de Valence, les interventions en hôpital imposent des règles de circulation : j'ai proposé de baliser les escaliers et de toujours porter à deux.",
  ],
];

const BILANS_PERSONNELS = [
  "Cet exercice m'a surtout appris à vérifier avant d'agir.",
  "Le plus difficile a été de tenir le temps imparti ; je m'entraînerai encore.",
  "J'ai montré mon travail à mon chef d'équipe, qui m'a fait deux remarques que j'ai intégrées.",
  "Cette mise en situation me servira directement lors des situations d'évaluation du CAP.",
  "J'ai comparé mon travail avec celui d'un autre apprenti, ce qui m'a fait corriger un oubli.",
  "La correction du formateur m'a permis de repérer une erreur de méthode que je ne referai plus.",
  "J'avais des doutes sur ce sujet en arrivant ; je me sens maintenant capable de le refaire seul{e}.",
  "Je me suis appuyé{e} sur les fiches réflexes du cours, que j'utilise sur les chantiers.",
  "Je n'ai pas eu le temps de tout rédiger proprement, mais la démarche est complète.",
  "J'ai posé une question pendant la séance, ce qui m'a évité de partir dans la mauvaise direction.",
  "Je vais appliquer cette méthode dès ma prochaine période en entreprise.",
  "Je dois encore gagner en rapidité, mais la démarche est claire pour moi.",
];

/** Banque de la mise en situation à partir de son titre (ou de sa consigne), sinon de son rang. */
function blocExercice(contexte: string, exerciceIdx: number): number {
  const t = contexte || "";
  const num = t.match(/\bExercice\s+(\d{1,2})\b/i);
  if (num) {
    const n = parseInt(num[1], 10);
    if (n >= 1 && n <= EXERCICES_PRODUCTIONS.length) return n - 1;
  }
  if (/diagnostic de d[ée]part/i.test(t)) return 0;
  const c = t.match(/\bBC0([1-7])\b/);
  if (c) return [1, 3, 7, 6, 5, 4, 9][parseInt(c[1], 10) - 1];
  return ((exerciceIdx % EXERCICES_PRODUCTIONS.length) + EXERCICES_PRODUCTIONS.length) % EXERCICES_PRODUCTIONS.length;
}

/** Production de l'apprenti pour la mise en situation `bloc` (0 à 9), avec son bilan personnel. */
export function capdem37895Production(
  bloc: number,
  stagiaireIdx: number,
  s: { civilite?: string; prenom?: string; entreprise?: string },
  bilanSel = bloc,
): string {
  const fem = isFeminin(s.civilite, s.prenom);
  const pool = EXERCICES_PRODUCTIONS[((bloc % EXERCICES_PRODUCTIONS.length) + EXERCICES_PRODUCTIONS.length) % EXERCICES_PRODUCTIONS.length];
  // Même décalage pour toutes les banques : un apprenti garde le même terrain d'un exercice à l'autre.
  const production = pool[rang(stagiaireIdx, 3, pool.length)];
  const bilan = BILANS_PERSONNELS[rang(stagiaireIdx, bilanSel + 11, BILANS_PERSONNELS.length)];
  const entreprise = (s.entreprise || "").trim();
  const contexteEnt = entreprise && entreprise.toLowerCase() !== "entreprise"
    ? `J'ai aussi relié l'exercice à mes missions chez ${entreprise}. `
    : "";
  return accorder(`${contexteEnt}${production} ${bilan}`, fem);
}

export function pickCAPDEM37895ExerciceAnswer(
  intitule: string,
  code: string | undefined,
  exerciceIdx: number,
  stagiaireIdx: number,
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  contexte?: string,
): string | null {
  if (!isCAPDEM37895Formation(intitule, code)) return null;
  return capdem37895Production(blocExercice(contexte || "", exerciceIdx), stagiaireIdx, s);
}

// ---------------------------------------------------------------------------
// Exercices CFA par matière (5 séances par matière du référentiel) : chaque matière renvoie aux mises en
// situation qui la travaillent ; la séance précise l'étape de travail.
// ---------------------------------------------------------------------------
const SEANCES_CFA = [
  "Séance 1/5 — production initiale (démonstration puis travail guidé)",
  "Séance 2/5 — reprise après la correction collective",
  "Séance 3/5 — application à une mission de votre entreprise d'accueil",
  "Séance 4/5 — préparation de la situation d'évaluation en CCF",
  "Séance 5/5 — entraînement en temps limité, conditions de l'épreuve",
];

/** Mises en situation (indices 0 à 9) travaillées dans une matière du référentiel RNCP37895, null si inconnue. */
export function capdem37895MisesEnSituationMatiere(matiereTitre: string): number[] | null {
  const t = (matiereTitre || "").toLowerCase().replace(/’/g, "'");
  if (/m[ée]thodologie de l'alternance|accueil, int[ée]gration/.test(t)) return [0];
  if (/pr[ée]paration [àa] l'examen/.test(t)) return [1, 2, 5, 7, 8];
  if (/relation client/.test(t)) return [3, 6];
  if (/risques professionnels|gestes et postures/.test(t)) return [4, 9];
  if (/r[ée]alisation du d[ée]m[ée]nagement/.test(t)) return [3, 5, 6];
  if (/analyse d'une situation professionnelle/.test(t)) return [1, 2];
  if (/conduite d'un v[ée]hicule|chariot automoteur/.test(t)) return [7, 8];
  if (/pr[ée]vention-sant[ée]-environnement/.test(t)) return [9];
  if (/fran[çc]ais/.test(t)) return [0, 6];
  if (/math[ée]matiques/.test(t)) return [1, 5];
  if (/[ée]ducation physique/.test(t)) return [4];
  return null;
}

/** Séance d'exercice CFA n° `exInMatiere` (0 à 4) d'une matière : indice de mise en situation et libellé. */
export function capdem37895SeanceCFA(matiereTitre: string, exInMatiere: number): { miseEnSituation: number; seance: string } | null {
  const mes = capdem37895MisesEnSituationMatiere(matiereTitre);
  if (!mes) return null;
  const k = ((exInMatiere % 5) + 5) % 5;
  // Exercices 1, 3 et 5 = mises en situation (2 et 4 = QCM) : les trois séances pratiques prennent des
  // mises en situation différentes quand la matière en a plusieurs.
  const p = Math.floor(k / 2);
  const idx = mes.length <= 3 ? p % mes.length : Math.round((p * (mes.length - 1)) / 2);
  return { miseEnSituation: mes[idx], seance: SEANCES_CFA[k] };
}

// ---------------------------------------------------------------------------
// Missions confiées en entreprise, reliées aux compétences des blocs (tableau IND 13)
// ---------------------------------------------------------------------------
const MISSIONS_ENTREPRISE: [RegExp, string][] = [
  [/collecter et s'approprier|communiquer avec l'entreprise/i, "Lire le dossier de mission (devis, inventaire, lettre de voiture, déclaration de valeur) avec le chef d'équipe et faire le point avec l'exploitation avant le départ"],
  [/validit[ée] des documents|compatibilit[ée]/i, "Contrôler les documents de bord et vérifier, avec le chef d'équipe, que le volume et la masse du chargement sont compatibles avec le véhicule, l'attelage et le permis"],
  [/pr[ée]parer le conditionnement/i, "Préparer le matériel d'emballage, l'outillage de démontage et les aides à la manutention nécessaires à la mission"],
  [/itin[ée]raire|temps de service/i, "Préparer l'itinéraire adapté au gabarit du fourgon, signaler les contraintes de stationnement et noter ses heures de travail"],
  [/incident|accident|dysfonctionnement/i, "Signaler sur la fiche du véhicule toute anomalie constatée et participer, avec le chef d'équipe, au traitement d'un incident ou à la rédaction de réserves"],
  [/communiquer avec le client/i, "Accueillir le client et les tiers (gardien, voisins), faire le tour du logement et recueillir la satisfaction en fin de mission"],
  [/pr[ée]parer le chargement|respecter les temps impartis|remettre en conformit[ée]|rassembler les mat[ée]riels/i, "Protéger les lieux, préparer et organiser le chantier dans les temps prévus et remettre les lieux en état en fin d'intervention"],
  [/prendre en charge les objets/i, "Emballer, démonter et marquer le mobilier et les objets du client, tenir l'inventaire des colis"],
  [/porter-manutentionner/i, "Porter et manutentionner le mobilier en appliquant les principes de sécurité physique et d'économie d'effort, avec les aides mécaniques"],
  [/g[ée]rer le chargement/i, "Charger le fourgon selon le plan de chargement, caler et arrimer la charge, contrôler les sangles au premier arrêt"],
  [/organiser les activit[ée]s sur site/i, "Décharger, placer le mobilier selon le plan du client et remonter les meubles"],
  [/restituer le v[ée]hicule/i, "Restituer le véhicule, les matériels et les matériaux au dépôt, remplir la fiche de retour et trier les déchets d'emballage"],
  [/ma[îi]triser les risques professionnels/i, "Porter les EPI, appliquer les consignes de sécurité du chantier et signaler les situations dangereuses"],
  [/prendre en charge un v[ée]hicule/i, "Faire le tour du véhicule et de la remorque avant chaque départ et renseigner la fiche de prise en charge"],
  [/conduire le v[ée]hicule/i, "Conduire le fourgon, accompagné{e} du chef d'équipe puis en autonomie après l'obtention du permis B, en appliquant l'éco-conduite"],
  [/chariot/i, "Utiliser le chariot élévateur au garde-meubles, après autorisation de conduite de l'employeur, pour les mises en stock et les sorties"],
  [/fran[çc]ais|communiquer.*oral|rendre compte|lire et comprendre|rep[èe]res historiques/i, "Rédiger les comptes rendus d'intervention, les fiches de retour et les réserves de façon claire et précise"],
  [/math[ée]matiques|r[ée]soudre|rechercher, extraire|r[ée]solution|exp[ée]rimenter/i, "Calculer les volumes, les masses et les durées de trajet lors de la préparation des missions"],
  [/physique et sportive|motricit[ée]|durablement sa sant|engagement personnel/i, "Pratiquer l'échauffement avant les chantiers et adopter une hygiène de vie compatible avec le travail physique"],
  [/pr[ée]vention|situation d'urgence|m[ée]thode d'analyse/i, "Participer à la prévention des risques de l'entreprise et appliquer la conduite à tenir en cas d'accident"],
];

/** Mission en entreprise correspondant à une compétence du RNCP37895, null si la compétence n'est pas reconnue. */
export function capdem37895MissionEntreprise(competence: string): string | null {
  const c = (competence || "").replace(/’/g, "'");
  const m = MISSIONS_ENTREPRISE.find(([re]) => re.test(c));
  return m ? m[1].replace(/\{e\}/g, "(e)") : null;
}

// ============================================================
// ÉVALUATION DES BESOINS — réponses humanisées, une par apprenti
// ============================================================

const BESOINS_DIPLOMES = [
  "Diplôme national du brevet, sortie de troisième",
  "Sortie de seconde générale, sans diplôme de niveau 4",
  "CAP Opérateur / Opératrice logistique",
  "CAP Équipier polyvalent du commerce",
  "Baccalauréat professionnel Logistique, première année non terminée",
  "CAP Menuisier fabricant",
  "Aucun diplôme, deux ans d'intérim comme manutentionnaire",
  "Diplôme national du brevet, puis une année en seconde professionnelle",
  "CAP Maçon, puis un an d'emploi dans le bâtiment",
  "Baccalauréat professionnel Commerce non terminé",
  "Certificat de formation générale (CFG)",
  "Diplôme étranger de fin de scolarité obligatoire, et un an d'emploi de livr{eur}",
  "CAP Agent de propreté et d'hygiène",
  "Baccalauréat général, puis une première année universitaire interrompue",
];

const BESOINS_HANDICAP = [
  "Non, je n'ai aucune situation de handicap et je n'ai pas besoin d'adaptation particulière.",
  "Non. Je souhaite simplement recevoir les supports des séances à distance à l'avance.",
  "Non, aucune situation de handicap déclarée. L'aptitude au port de charges a été vérifiée par la visite d'information et de prévention.",
  "Non. Je porte des lunettes, ce qui ne gêne pas le travail sur le plateau technique.",
  "Oui, je suis dyslexique : un temps majoré pour les évaluations écrites et les supports en PDF me sont utiles.",
  "Non. Aucun aménagement nécessaire.",
  "Non, je ne suis pas en situation de handicap. Je sais que je peux solliciter le référent handicap à tout moment.",
  "Non. Je préfère disposer des vidéos de démonstration pour revoir les gestes.",
  "Non, mais j'ai eu une entorse à la cheville l'an dernier : je signale toute douleur au formateur pendant les ateliers de portage.",
  "Non. Je préfère avoir les supports en PDF pour les annoter.",
  "Non, pas de besoin particulier. Le référent handicap m'a été présenté lors de l'entretien d'admission.",
  "Non. Aucune situation de handicap ; je signalerai au formateur toute difficulté éventuelle.",
];

const BESOINS_DISPOS = [
  "Je suivrai le rythme prévu au contrat : une semaine en formation, au CFA de Corbas de <strong>08h30 à 12h00</strong> et de <strong>13h00 à 16h30</strong> ou à distance, puis trois semaines en entreprise.",
  "Mon employeur a validé le calendrier d'alternance ; je suis disponible toutes les semaines de formation, en présentiel à Corbas comme à distance.",
  "Pendant les semaines de formation à Corbas, je viens en transports en commun ; les jours à distance, je me connecte depuis chez moi.",
  "Je suis disponible sur l'ensemble des semaines de formation ; je dispose d'un ordinateur et d'une connexion stable pour les 300 heures à distance.",
  "Je suivrai les séances à distance depuis une salle mise à disposition par mon entreprise.",
  "Le rythme une semaine en formation, trois semaines en entreprise me convient ; je n'ai pas de contrainte horaire.",
  "Je suis disponible toutes les semaines de formation. Je dois seulement partir à 16h15 le vendredi pour mon train, ce que j'ai signalé.",
  "Je me connecterai aux séances à distance aux horaires prévus et je prévois du travail personnel le soir.",
  "Aucune contrainte pendant les semaines de formation ; mon entreprise a intégré le calendrier dans le planning des équipes.",
  "Je suis disponible sur les semaines de formation ; je souhaite un ordinateur prêté par le CFA pour les séances à distance, mon matériel personnel étant ancien.",
];

/** Réponses d'évaluation des besoins propres au RNCP37895, différentes pour chaque apprenti. */
export function getCAPDEM37895EvalBesoins(
  s: { nom?: string; prenom?: string; civilite?: string; entreprise?: string },
  hasEntreprise: boolean,
  idx?: number,
) {
  const seed = capdem37895Seed(s.nom, s.prenom);
  const fem = isFeminin(s.civilite, s.prenom);
  const base = baseIndex(idx, s.nom, s.prenom);
  const profil = profilCAPDEM37895(idx, s.nom, s.prenom);
  const pick = (arr: string[], sel: number) => accorder(arr[rang(base, sel, arr.length)], fem);
  const ent = (txt: string) => remplirProfil(txt, fem);
  const civilite = s.civilite === "Mme" ? "Madame" : s.civilite === "M." ? "Monsieur" : (s.civilite || "Madame");

  return {
    civilite,
    raisonSociale: hasEntreprise ? (s.entreprise as string) : "/",
    attentes: ent(profil.attentes),
    missions: ent(profil.missions),
    contribution: ent(profil.contribution),
    diplome: pick(BESOINS_DIPLOMES, 4),
    objectif: ent(profil.objectif),
    budget: hasEntreprise
      ? "Contrat d'apprentissage : formation prise en charge par l'OPCO de mon employeur selon le niveau de prise en charge du RNCP37895, premier équipement compris, sans aucun frais pour moi."
      : "Contrat d'apprentissage en cours de signature : la formation sera prise en charge par l'OPCO de l'employeur selon le niveau de prise en charge du RNCP37895, sans frais pour moi.",
    projetPro: ent(profil.projet),
    handicap: pick(BESOINS_HANDICAP, 6),
    // Les disponibilités suivent le nom de l'apprenti : elles sont aussi lues hors de la session
    // (getDisponibilitesAnswer), sans rang, et doivent rester identiques partout.
    disponibilites: accorder(BESOINS_DISPOS[seed % BESOINS_DISPOS.length], fem),
  };
}
