/**
 * Preset complet « Hygiène et santé professionnelle – 7 h » — formation professionnelle NON certifiante
 * (aucun titre ni répertoire visé, non éligible au compte personnel de formation).
 * Formation de prévention destinée aux salariés d'entreprises privées de tous secteurs (propreté et services,
 * commerce, logistique, accueil, bureau, ateliers, aide à domicile, restauration collective…) et à leurs
 * encadrants de proximité : cadre de la santé et de la sécurité au travail, risques professionnels, hygiène
 * personnelle et collective, prévention des TMS, santé au travail, réaction face à un accident.
 * 7 heures sur 1 jour (9h00 – 12h30 / 13h30 – 17h00), 2 modules de 3 h 30, à distance en classe virtuelle
 * synchrone (Google Meet / Zoom) avec le formateur en direct, espace e-learning complémentaire ; groupe de 1 à
 * 12 participants ; prérequis : lire et comprendre le français. Tarif : 74 € net de taxes par stagiaire.
 *
 * 100 % pré-rempli, AUCUN appel réseau / edge function IA :
 *  - 2 modules de 3 h 30, compétences C1 à C6 ; fil rouge « Cardinal Services », PME multiservice FICTIVE de
 *    48 salariés (propreté de bureaux, petit entrepôt logistique, accueil), aucune adresse ni aucun nom réels
 *  - AUCUN stagiaire pré-importé
 *  - Pack contenu : analyse des besoins, 10 mises en situation corrigées et 6 QCM de 10 questions (un par compétence)
 *  - Pack évaluation : QCM de positionnement de début (10 questions, corrigé expliqué), QCM de fin (10 questions),
 *    cas pratique intermédiaire (fin du module 1), évaluation finale interne (fin de journée)
 *  - Pack veille (réglementaire / métier / technologique)
 * Évaluation interne uniquement : attestation de fin de formation et certificat de réalisation.
 * Le support de cours (6 chapitres) est dans `hygieneSante7h/` ; les réponses propres à chaque stagiaire
 * dans `hygieneSante7hHumanized.ts`. Aucune donnée de satisfaction n'est pré-remplie.
 */
import type { FormationInfo } from "@/types/qualiopi";
import type { AIContentPack, AIContentExercise } from "./aiContentPack";
import type { AIEvalPack, AIQCMQuestion } from "./aiEvalPack";
import type { AIVeillePack } from "./aiVeillePack";
import { setCachedContentPack } from "./aiContentPack";
import { setCachedPack as setCachedEvalPack } from "./aiEvalPack";
import { setCachedVeillePack } from "./aiVeillePack";
import { packSelonModalite } from "./modalitePresentiel";

// ---------------------------------------------------------------------------
// Formation
// ---------------------------------------------------------------------------
export const FORMATION_HSP7: FormationInfo = {
  intitule: "Hygiène et santé professionnelle – 7 h",
  codeRNCP: "",
  objectifs:
    "Formation professionnelle non certifiante de prévention des risques professionnels. Objectif général : connaître le cadre de la santé et de la sécurité au travail, repérer les risques de son poste, appliquer les règles d'hygiène et les gestes qui préservent sa santé, et savoir réagir face à un accident ou à une situation dangereuse.\nÀ l'issue de la formation, le participant sera capable de :\n- C1 — Situer le cadre de la santé et de la sécurité au travail : obligation générale de sécurité de l'employeur (articles L4121-1 et suivants du code du travail), principes généraux de prévention, obligations du salarié (article L4122-1), document unique d'évaluation des risques professionnels (DUERP), acteurs de la prévention, accidents du travail et maladies professionnelles.\n- C2 — Identifier les risques professionnels de son poste (physiques, chimiques, biologiques, électriques, routiers, travail sur écran, risques psychosociaux) en distinguant danger, risque et dommage.\n- C3 — Appliquer les règles d'hygiène personnelle et collective au travail : hygiène des mains, tenue de travail et équipements de protection individuelle, locaux d'hygiène, aération des locaux, propreté du poste, prévention de la transmission des infections.\n- C4 — Prévenir les troubles musculo-squelettiques (TMS) : gestes et postures, principes de sécurité physique et d'économie d'effort, manutention manuelle, aides à la manutention, aménagement du poste et du travail sur écran.\n- C5 — Préserver sa santé au travail : risques psychosociaux, récupération et horaires, hydratation et alimentation, fortes chaleurs, conduites addictives, suivi individuel de l'état de santé.\n- C6 — Réagir face à un accident ou à une situation dangereuse (alerter, protéger, déclarer) et contribuer à la prévention : droit d'alerte et de retrait, signalement des situations dangereuses et des presque-accidents, participation au DUERP, plan d'action personnel.",
  prerequis: "Lire et comprendre le français. Aucun diplôme n'est exigé. Disposer d'un ordinateur (ou d'une tablette) avec caméra, micro et connexion internet pour la classe virtuelle.",
  duree: "7 heures sur 1 jour (9h00 – 12h30 et 13h30 – 17h00)",
  dureeSaisiePrioritaire: true,
  modalites: "distanciel",
  tarif: "74 € net de taxes par stagiaire",
  programme:
    "JOURNÉE UNIQUE — HYGIÈNE ET SANTÉ PROFESSIONNELLE (7 h)\nModule 1 — Matin : le cadre et les risques (C1, C2, C3, 3 h 30) : accueil, présentation du fil rouge « Cardinal Services » (PME multiservice fictive) et QCM de positionnement ; obligation générale de sécurité de l'employeur (L4121-1 et suivants), les 9 principes généraux de prévention (L4121-2), obligations du salarié (L4122-1) ; document unique d'évaluation des risques professionnels (R4121-1 et suivants, loi n° 2021-1018 du 2 août 2021) ; acteurs de la prévention (employeur, salarié compétent, CSE, service de prévention et de santé au travail, médecin du travail, inspection du travail, CARSAT ou CRAMIF, INRS) ; accidents du travail et maladies professionnelles ; danger, risque et dommage ; risques physiques, chimiques (étiquetage CLP, pictogrammes, fiches de données de sécurité), biologiques, électriques, routiers, travail sur écran, risques psychosociaux ; hygiène des mains, tenue de travail et équipements de protection individuelle, locaux d'hygiène (R4228-1 et suivants), aération des locaux (R4222-1 et suivants), prévention de la transmission des infections ; cas pratique intermédiaire et QCM.\nModule 2 — Après-midi : agir pour sa santé et réagir (C4, C5, C6, 3 h 30) : retour sur le matin ; troubles musculo-squelettiques, gestes et postures, principes de sécurité physique et d'économie d'effort, manutention manuelle (R4541-1 et suivants), aides à la manutention, réglage du poste sur écran ; risques psychosociaux, récupération, pauses, travail de nuit ou en horaires décalés, hydratation, fortes chaleurs, conduites addictives (règlement intérieur, R4228-20), suivi individuel de l'état de santé ; alerter (15, 18, 112, 114), protéger, rôle du sauveteur secouriste du travail, trousse de secours, déclaration d'accident du travail, registre des accidents bénins, droit d'alerte et de retrait (L4131-1 et suivants), signalement des situations dangereuses et des presque-accidents, participation au DUERP ; plan d'action personnel de prévention ; QCM ; évaluation finale des acquis ; bilan de la journée.",
  methodesEvaluation:
    "Positionnement en ouverture : QCM de positionnement de 10 questions (une seule bonne réponse chacune, corrigé et expliqué), comparé à l'évaluation finale pour mesurer la progression, et 10 questions ouvertes de positionnement ; 10 mises en situation corrigées sur le fil rouge de Cardinal Services ; un QCM corrigé de 10 questions par compétence (C1 à C6) ; cas pratique intermédiaire en fin de matinée ; évaluation finale des acquis en fin de journée (QCM, analyse de situations de travail, conduite à tenir face à un accident, plan d'action personnel de prévention) ; test de positionnement de fin. Évaluation à chaud (questionnaire de satisfaction en fin de formation) et évaluation à froid. Formation non certifiante : attestation de fin de formation et certificat de réalisation.",
  moyensPedagogiques:
    "Formation à distance en classe virtuelle synchrone (Google Meet ou Zoom), formateur en direct pendant les 7 heures, caméra et micro des participants actifs. Méthodes actives : apports courts illustrés, études de cas et mises en situation sur le fil rouge « Cardinal Services » (PME multiservice fictive de 48 salariés : propreté de bureaux, petit entrepôt logistique, accueil), analyse de photos de postes de travail et d'étiquettes de produits, démonstrations de gestes et de réglages de poste face caméra, sondages et QCM corrigés en direct, travail en sous-groupes dans des salles virtuelles, tableau blanc collaboratif. Espace e-learning complémentaire : support de cours en 6 chapitres, fiches à retenir, modèles de documents (fiche de signalement d'une situation dangereuse, fiche de presque-accident, plan d'action personnel de prévention), QCM et vidéos, accessibles avant, pendant et après la journée. Ressources officielles : code du travail sur Légifrance, INRS, Assurance maladie – risques professionnels.",
  publicVise:
    "Salariés d'entreprises privées de tous secteurs : agents de propreté et de services, employés de commerce, de logistique, d'accueil, de bureau, d'ateliers, d'aide à domicile, de restauration collective…, ainsi que leurs encadrants de proximité (chefs d'équipe, responsables de site). Groupe de 1 à 12 participants.",
  delaiAcces: "Inscription possible jusqu'à la veille de la session, sous réserve de places disponibles et de la signature de la convention de formation ; le lien de la classe virtuelle et les accès à l'espace e-learning sont envoyés avant la journée de formation.",
  dateDebut: "2026-12-14",
  dateFin: "2026-12-14",
  lieu: "",
  nombreParticipants: "12",
  formateur: "",
};

// ---------------------------------------------------------------------------
// Analyse des besoins (pack contenu)
// ---------------------------------------------------------------------------
const BESOINS_LIST = [
  "Comprendre qui est responsable de quoi en matière de santé et de sécurité au travail : employeur, salarié, encadrant.",
  "Connaître le document unique d'évaluation des risques professionnels (DUERP) et savoir y contribuer.",
  "Repérer les risques de son propre poste de travail et faire la différence entre danger, risque et dommage.",
  "Lire l'étiquette et la fiche de données de sécurité d'un produit d'entretien avant de l'utiliser.",
  "Appliquer les règles d'hygiène au quotidien : lavage des mains, tenue de travail, équipements de protection individuelle, propreté du poste.",
  "Limiter la transmission des infections au travail et savoir quoi faire en cas de maladie contagieuse.",
  "Prévenir les douleurs de dos, d'épaules et de poignets liées à la manutention, aux gestes répétitifs ou au travail sur écran.",
  "Préserver sa santé : stress, fatigue, horaires décalés, fortes chaleurs, conduites addictives, visites de santé au travail.",
  "Savoir réagir face à un accident : alerter, protéger, prévenir le sauveteur secouriste du travail, déclarer l'accident.",
  "Connaître le droit d'alerte et de retrait et savoir signaler une situation dangereuse ou un presque-accident.",
];

const SYNTHESE_HTML = `
<p>L'analyse des besoins est conduite avant la formation (questionnaire préalable et échange avec chaque participant ou avec l'employeur) puis à l'ouverture de la classe virtuelle : QCM de positionnement de 10 questions sur les notions clés de la journée (comparé à l'évaluation finale pour mesurer la progression), 10 questions ouvertes de positionnement, et tour de table sur le poste, le secteur d'activité et l'expérience de chacun. Les participants viennent d'entreprises et de métiers différents (propreté, logistique, commerce, accueil, bureau, aide à domicile, restauration collective) ; certains encadrent une équipe.</p>
<ul>
  <li><strong>Comprendre le cadre (C1)</strong> : les participants connaissent souvent les consignes de sécurité sans savoir d'où elles viennent ; la formation part des obligations de l'employeur et du salarié, du document unique et des acteurs de la prévention pour donner du sens aux règles.</li>
  <li><strong>Repérer et appliquer (C2, C3, C4)</strong> : risques du poste, produits chimiques, hygiène des mains, équipements de protection et gestes de manutention sont travaillés à partir de situations concrètes, avant la transposition au poste réel de chacun.</li>
  <li><strong>Préserver et réagir (C5, C6)</strong> : fatigue, stress, fortes chaleurs, conduites addictives, accident, droit de retrait et signalement des situations dangereuses sont les sujets sur lesquels les participants posent le plus de questions.</li>
</ul>
<p>Cardinal Services, PME multiservice fictive de 48 salariés (propreté de bureaux, petit entrepôt logistique, accueil), sert de point de départ à chaque mise en situation, avant la transposition au poste réel de chaque participant.</p>`;

const ADAPTATIONS_HTML = `
<p><strong>Adaptations pédagogiques décidées à l'issue de l'analyse des besoins :</strong></p>
<ul>
  <li><strong>Métiers représentés</strong> : les exemples et les mises en situation sont choisis selon les postes présents dans le groupe (propreté, logistique, accueil, bureau, commerce, aide à domicile), et chaque participant transpose les risques et les mesures de prévention à son propre poste.</li>
  <li><strong>Encadrants de proximité</strong> : un temps est réservé au rôle du chef d'équipe (accueil des nouveaux, remontée des situations dangereuses, contribution à la mise à jour du document unique).</li>
  <li><strong>Classe virtuelle</strong> : test de connexion proposé avant la journée, pauses régulières, sondages et sous-groupes pour faire participer chacun ; gestes et réglages de poste montrés face caméra et reproduits par les participants.</li>
  <li><strong>Maîtrise du français écrit</strong> : supports illustrés, pictogrammes expliqués, vocabulaire technique expliqué, lecture des consignes à voix haute, réponses orales acceptées pendant les mises en situation.</li>
  <li><strong>Accessibilité</strong> : référent handicap présenté au démarrage, supports transmis à l'avance sur demande, sous-titres activables pendant la classe virtuelle, aménagement du temps de l'évaluation finale sur demande ; les gestes de manutention sont adaptés aux restrictions médicales éventuelles des participants.</li>
</ul>`;

/** 10 mises en situation (diagnostic puis C1 à C6) sur le fil rouge « Cardinal Services » (fictif), corrigés formateur. */
export const HSP7_EXERCICES: AIContentExercise[] = [
  {
    titre: "Exercice 1 — C1 : diagnostic de départ, une journée chez Cardinal Services",
    consigne:
      "Cardinal Services (PME multiservice fictive de 48 salariés) assure la propreté de bureaux, exploite un petit entrepôt logistique et tient l'accueil de plusieurs immeubles. Un lundi : Inès, agente de propreté, transvase un détergent dans une bouteille d'eau sans étiquette ; Karim, préparateur de commandes, soulève seul des cartons lourds posés au sol ; Sophie, chargée d'accueil, travaille sur un écran placé face à une fenêtre et reçoit un visiteur agressif ; Marc, chef d'équipe, constate qu'un transpalette a un frein défectueux mais n'a pas le temps d'en parler ; Mme Lefort, la dirigeante, n'a pas mis à jour le document unique depuis l'ouverture de l'entrepôt. 1. Relevez les situations qui peuvent nuire à la santé ou à la sécurité. 2. Pour chacune, dites qui doit agir. 3. Indiquez ce que vous savez déjà, avant la formation, des obligations de l'employeur et du salarié.",
    reponseAttendue:
      "Situations repérées : produit transvasé sans étiquette (risque chimique, confusion possible avec une boisson) ; manutention de charges lourdes depuis le sol (TMS, lombalgie) ; écran face à la fenêtre (fatigue visuelle, postures) et visiteur agressif (risque psychosocial, violence externe) ; transpalette au frein défectueux (risque d'accident) ; document unique non mis à jour (obligation de l'employeur non respectée).\nQui agit : l'employeur a l'obligation générale de sécurité et doit évaluer les risques et mettre en place les mesures de prévention ; le salarié prend soin de sa santé et de sa sécurité et de celles des autres personnes concernées par ses actes, selon sa formation et ses possibilités (L4122-1) ; le chef d'équipe signale et fait remonter le défaut du matériel ; chacun signale les situations dangereuses.\nDiagnostic : le stagiaire exprime honnêtement ce qu'il sait déjà ; les notions manquantes sont notées pour la suite de la journée.",
    points: 20,
  },
  {
    titre: "Exercice 2 — C1 : obligations, principes généraux de prévention et document unique",
    consigne:
      "Mme Lefort veut remettre à jour le document unique de Cardinal Services après l'ouverture de l'entrepôt. 1. Rappelez l'obligation générale de sécurité de l'employeur et citez les 9 principes généraux de prévention de l'article L4121-2 du code du travail. 2. Expliquez ce qu'est le document unique d'évaluation des risques professionnels, quand il doit être mis à jour et combien de temps ses versions successives sont conservées. 3. Citez quatre acteurs de la prévention que l'entreprise peut solliciter et leur rôle. 4. Donnez la définition d'un accident du travail et d'une maladie professionnelle.",
    reponseAttendue:
      "Obligation générale : l'employeur prend les mesures nécessaires pour assurer la sécurité et protéger la santé physique et mentale des travailleurs (L4121-1) : actions de prévention, d'information et de formation, organisation et moyens adaptés.\n9 principes : éviter les risques ; évaluer les risques qui ne peuvent pas être évités ; combattre les risques à la source ; adapter le travail à l'homme ; tenir compte de l'état d'évolution de la technique ; remplacer ce qui est dangereux par ce qui ne l'est pas ou l'est moins ; planifier la prévention ; prendre des mesures de protection collective en leur donnant la priorité sur les mesures de protection individuelle ; donner les instructions appropriées aux travailleurs.\nDocument unique : transcription des résultats de l'évaluation des risques pour chaque unité de travail (R4121-1 et suivants) ; mise à jour au moins chaque année dans les entreprises d'au moins 11 salariés (c'est le cas de Cardinal Services), et lors de toute décision d'aménagement important modifiant les conditions de travail (ouverture de l'entrepôt) ou lorsqu'une information supplémentaire est recueillie ; la loi n° 2021-1018 du 2 août 2021 prévoit la conservation des versions successives pendant au moins 40 ans et un dépôt dématérialisé.\nActeurs : CSE (entreprises d'au moins 11 salariés), salarié désigné compétent en prévention, service de prévention et de santé au travail et médecin du travail, inspection du travail, CARSAT ou CRAMIF, INRS.\nDéfinitions : accident du travail = accident survenu, quelle qu'en soit la cause, par le fait ou à l'occasion du travail ; maladie professionnelle = maladie résultant de l'exposition à un risque lors de l'activité professionnelle, notamment lorsqu'elle figure dans un tableau de maladies professionnelles.",
    points: 20,
  },
  {
    titre: "Exercice 3 — C2 : danger, risque, dommage et risques de son poste",
    consigne:
      "1. Expliquez la différence entre danger, risque et dommage à partir de l'exemple d'Inès qui lave le sol d'un hall d'immeuble pendant le passage des salariés. 2. Pour Inès (propreté), Karim (entrepôt) et Sophie (accueil), dressez un tableau des risques de leur poste en les classant : physiques (chutes, manutention, bruit, vibrations, chaleur, froid), chimiques, biologiques, électriques, routiers, travail sur écran, psychosociaux. 3. Pour deux risques de chaque poste, proposez une mesure de prévention en respectant l'ordre des principes généraux de prévention (supprimer, réduire à la source, protéger collectivement, puis individuellement, informer). 4. Faites le même exercice pour votre propre poste.",
    reponseAttendue:
      "Danger : propriété ou capacité intrinsèque d'une chose à causer un dommage (le sol mouillé est glissant). Risque : rencontre entre le danger et une personne exposée, avec une probabilité et une gravité (un salarié traverse le hall mouillé et peut glisser). Dommage : la conséquence (chute, entorse, fracture).\nTableau cohérent : Inès = chutes de plain-pied, produits d'entretien, gestes répétitifs, travail isolé tôt le matin, déplacements entre sites ; Karim = manutention, chutes d'objets, circulation des chariots et transpalettes, froid ou chaleur de l'entrepôt, bruit ; Sophie = travail sur écran, postures prolongées, violences externes, charge de travail et interruptions.\nMesures dans le bon ordre : planifier le lavage hors des heures de passage et baliser la zone (avant de penser aux chaussures antidérapantes) ; stocker les cartons lourds à hauteur de prise et utiliser un transpalette ou un diable (avant tout effort physique) ; régler l'écran perpendiculaire à la fenêtre ; procédure d'accueil et bouton d'alerte pour les visiteurs agressifs ; information et formation des salariés.\nTransposition à son propre poste : au moins trois risques identifiés et une mesure réaliste pour chacun.",
    points: 20,
  },
  {
    titre: "Exercice 4 — C2 : le risque chimique, étiquette et fiche de données de sécurité",
    consigne:
      "Inès utilise chez Cardinal Services un détartrant acide pour les sanitaires et un produit chloré pour la désinfection. 1. Décrivez ce que l'on trouve sur l'étiquette d'un produit dangereux selon le règlement CLP (pictogrammes, mention d'avertissement, mentions de danger et conseils de prudence). 2. Expliquez à quoi sert la fiche de données de sécurité, qui la fournit et où la consulter. 3. Expliquez pourquoi il ne faut jamais mélanger ces deux produits ni transvaser un produit dans une bouteille alimentaire. 4. Rédigez trois consignes simples pour l'utilisation des produits d'entretien dans l'équipe d'Inès.",
    reponseAttendue:
      "Étiquette CLP : pictogrammes de danger (losange à bordure rouge, neuf pictogrammes possibles : corrosion, toxicité aiguë, danger pour la santé, danger grave pour la santé, inflammable, comburant, explosif, gaz sous pression, danger pour l'environnement), mention d'avertissement « Danger » ou « Attention », mentions de danger, conseils de prudence, identité du fournisseur.\nFiche de données de sécurité : document fourni par le fournisseur du produit dangereux, en 16 rubriques (identification, dangers, composition, premiers secours, manipulation et stockage, protection individuelle…), à tenir à disposition des salariés et du médecin du travail ; elle sert à choisir les mesures de prévention et les équipements de protection.\nMélange : un acide mélangé à un produit chloré peut dégager un gaz toxique (chlore) ; le transvasement dans une bouteille alimentaire peut provoquer une ingestion accidentelle et fait perdre l'étiquette.\nConsignes : ne jamais mélanger les produits ; respecter le dosage indiqué ; garder les produits dans leur emballage d'origine étiqueté ; porter les gants et les lunettes prévus ; aérer pendant l'utilisation ; ranger les produits fermés hors de portée du public ; en cas de projection, rincer abondamment et prévenir.",
    points: 20,
  },
  {
    titre: "Exercice 5 — C3 : hygiène des mains, tenue de travail et équipements de protection individuelle",
    consigne:
      "Chez Cardinal Services, Inès nettoie des sanitaires puis vide les corbeilles ; Karim manipule des cartons et des palettes ; Sophie reçoit du public et partage le téléphone de l'accueil avec une collègue. 1. Indiquez pour chacun les moments où l'hygiène des mains est indispensable. 2. Décrivez la technique de lavage des mains à l'eau et au savon et l'usage de la solution hydroalcoolique, avec leurs limites. 3. Listez les équipements de protection individuelle adaptés à Inès et à Karim et les règles de port, d'entretien et de remplacement. 4. Expliquez pourquoi un équipement de protection individuelle ne remplace pas les mesures de protection collective.",
    reponseAttendue:
      "Moments : à la prise de poste, avant de manger, de boire ou de fumer, après être allé aux toilettes, après avoir retiré ses gants, après avoir manipulé des déchets, des produits ou des objets sales, après s'être mouché, toussé ou éternué, en fin de poste ; pour Sophie, après les contacts avec le public et avant et après l'utilisation du matériel partagé, qui est nettoyé régulièrement.\nLavage : mains mouillées, savon, frottage de toutes les surfaces (paumes, dos des mains, entre les doigts, pouces, ongles, poignets), rinçage, séchage avec un essuie-mains à usage unique ; ongles courts, pas de bijoux pour les tâches de nettoyage. Solution hydroalcoolique : sur des mains visiblement propres et sèches, en frottant toutes les surfaces jusqu'à séchage complet ; elle ne remplace pas le lavage sur des mains sales ou souillées.\nÉquipements : Inès = gants adaptés aux produits (selon la fiche de données de sécurité), lunettes en cas de risque de projection, chaussures antidérapantes, tenue de travail ; Karim = chaussures de sécurité, gants de manutention, gilet haute visibilité dans les zones de circulation. Règles : équipements fournis gratuitement par l'employeur, adaptés à la personne, portés pendant toute l'exposition, entretenus, vérifiés et remplacés s'ils sont abîmés ; le salarié les utilise conformément aux instructions.\nPriorité : l'équipement individuel ne protège que celui qui le porte, et seulement s'il est bien porté ; les principes généraux de prévention donnent la priorité aux mesures collectives (supprimer le danger, changer de produit, balisage, ventilation).",
    points: 20,
  },
  {
    titre: "Exercice 6 — C3 : locaux d'hygiène, aération et prévention de la transmission des infections",
    consigne:
      "Dans l'entrepôt de Cardinal Services, les salariés déjeunent sur les tables de préparation des commandes, le vestiaire sert aussi de réserve et la ventilation du local de stockage des produits d'entretien est en panne. Un matin d'hiver, Karim arrive avec de la fièvre et tousse beaucoup. 1. Rappelez ce que l'employeur doit mettre à disposition des salariés en matière de locaux d'hygiène (vestiaires, lavabos, sanitaires, lieu de restauration) selon les articles R4228-1 et suivants du code du travail. 2. Expliquez pourquoi les repas ne doivent pas être pris aux postes de travail. 3. Expliquez le rôle de l'aération et de l'assainissement des locaux (R4222-1 et suivants). 4. Indiquez la conduite à tenir pour Karim et les gestes qui limitent la transmission des infections dans l'équipe.",
    reponseAttendue:
      "Locaux d'hygiène : vestiaires pour se changer et ranger les vêtements, lavabos avec eau, moyens de nettoyage et de séchage des mains, cabinets d'aisance, douches pour certains travaux salissants, emplacement ou local de restauration permettant aux salariés de prendre leurs repas dans de bonnes conditions d'hygiène ; ces locaux sont tenus propres et ne servent pas de réserve.\nRepas : il est en principe interdit de laisser les travailleurs prendre leurs repas dans les locaux affectés au travail, sauf dans les cas prévus par les textes ; aux postes de travail, poussières, produits et salissures peuvent contaminer les aliments et les mains.\nAération : renouveler l'air des locaux de travail pour maintenir un air sain, éviter les odeurs, la chaleur excessive et l'accumulation de polluants ; dans un local de stockage de produits chimiques, une ventilation en panne doit être signalée et réparée.\nKarim : il prévient son responsable, il consulte un médecin, le retour au poste se fait selon l'avis médical ; dans l'équipe : se couvrir la bouche et le nez avec le coude ou un mouchoir à usage unique jeté aussitôt, se laver les mains, aérer, nettoyer les surfaces et le matériel partagés, porter un masque si une consigne le prévoit ; la vaccination recommandée selon le poste relève de l'avis du médecin du travail.",
    points: 20,
  },
  {
    titre: "Exercice 7 — C4 : prévenir les TMS, manutention et travail sur écran",
    consigne:
      "Karim prépare chaque jour des commandes de cartons de poids variés, stockés au sol ou en hauteur ; Sophie passe une grande partie de sa journée sur écran à l'accueil. 1. Expliquez ce que sont les troubles musculo-squelettiques et leurs principaux facteurs de risque. 2. Proposez pour Karim des mesures d'organisation et des aides à la manutention, puis décrivez les principes de sécurité physique et d'économie d'effort pour un port de charge inévitable. 3. Indiquez les règles de réglage du poste sur écran de Sophie. 4. Expliquez pourquoi il est important de signaler une douleur tôt.",
    reponseAttendue:
      "TMS : affections des muscles, tendons et nerfs (dos, épaules, coudes, poignets, genoux) ; facteurs : efforts physiques, gestes répétitifs, postures contraignantes, vibrations, froid, manque de récupération, stress et organisation du travail ; ce sont des maladies professionnelles fréquentes (tableau n° 57 du régime général pour les affections périarticulaires).\nKarim : supprimer ou réduire le port de charges (stockage des cartons lourds entre la hauteur des cuisses et celle des épaules, transpalette, diable, chariot, table élévatrice, réduction du poids des colis), organiser les tâches et les pauses (R4541-1 et suivants : l'employeur prend les mesures d'organisation appropriées ou utilise les moyens adaptés pour éviter la manutention manuelle ou en réduire les risques). Principes pour un port inévitable : examiner la charge et dégager le chemin, rapprocher la charge du corps, pieds écartés de part et d'autre, fléchir les jambes et garder le dos droit, prise solide à pleines mains, se relever par la force des jambes, ne pas tourner le tronc mais déplacer les pieds, demander de l'aide pour une charge trop lourde ou encombrante.\nSophie : écran perpendiculaire à la fenêtre, haut de l'écran à hauteur des yeux ou légèrement en dessous, à une distance d'environ une longueur de bras, avant-bras posés, pieds à plat, dos soutenu par le dossier, clavier et souris proches, alternance des tâches et pauses régulières (R4542-1 et suivants).\nSignalement précoce : une douleur qui revient est un signal d'alerte ; signalée tôt au responsable et au service de prévention et de santé au travail, elle permet d'aménager le poste avant que le trouble ne s'aggrave et ne devienne invalidant.",
    points: 20,
  },
  {
    titre: "Exercice 8 — C5 : préserver sa santé, stress, horaires, chaleur et addictions",
    consigne:
      "Chez Cardinal Services, Inès commence à 5 h 30 pour nettoyer les bureaux avant l'arrivée des occupants et dort mal ; Sophie subit des remarques agressives de visiteurs et se sent épuisée ; en juillet, l'entrepôt de Karim devient très chaud ; un collègue de Karim arrive parfois au travail après avoir bu. 1. Expliquez ce que sont les risques psychosociaux et citez leurs principales formes. 2. Proposez des repères pour la récupération lorsque l'on travaille tôt, de nuit ou en horaires décalés, ainsi que pour l'hydratation et l'alimentation. 3. Indiquez ce que doivent faire l'employeur et les salariés en cas de fortes chaleurs. 4. Expliquez comment réagir face à un collègue qui semble sous l'emprise de l'alcool et ce que peut prévoir le règlement intérieur. 5. Citez les principales visites du suivi individuel de l'état de santé.",
    reponseAttendue:
      "Risques psychosociaux : risques pour la santé mentale, physique et sociale liés à l'organisation du travail et aux relations de travail : stress, violences internes (conflits, harcèlement moral ou sexuel, interdits par le code du travail) et externes (agressions, incivilités de clients ou de visiteurs), épuisement professionnel ; pour Sophie : en parler au responsable, procédure d'accueil, possibilité d'appeler à l'aide, soutien de l'équipe, médecin du travail.\nRécupération : sommeil régulier et suffisant, sieste courte si besoin, repas à heures fixes et équilibrés, éviter les excitants avant de dormir ; pauses (au moins 20 minutes consécutives dès que le temps de travail quotidien atteint six heures) ; boire de l'eau régulièrement.\nFortes chaleurs : l'employeur évalue ce risque dans le document unique et adapte l'organisation (horaires décalés, pauses supplémentaires, eau fraîche à disposition, aération, allègement des tâches physiques) ; le décret n° 2025-482 du 27 mai 2025 a renforcé ses obligations en cas d'épisode de chaleur intense ; les salariés boivent régulièrement, se protègent, surveillent les signes de coup de chaleur chez eux et chez leurs collègues et alertent.\nAlcool : ne pas laisser le collègue à un poste dangereux ni conduire, prévenir le responsable, qui organise sa prise en charge ; le code du travail interdit toute boisson alcoolisée autre que le vin, la bière, le cidre et le poiré sur le lieu de travail, et le règlement intérieur peut limiter ou interdire toute consommation lorsque la sécurité l'exige (R4228-20) ; cannabis et médicaments qui diminuent la vigilance sont aussi des risques à signaler au médecin du travail.\nSuivi de santé : visite d'information et de prévention après l'embauche, visite de reprise après certains arrêts de travail, visite de mi-carrière, visite à la demande du salarié ou de l'employeur ; suivi renforcé pour certains postes.",
    points: 20,
  },
  {
    titre: "Exercice 9 — C6 : réagir face à un accident et le déclarer",
    consigne:
      "Un mardi matin, dans l'entrepôt de Cardinal Services, Karim glisse sur un film plastique, tombe et se plaint d'une vive douleur au poignet ; un autre salarié est juste à côté. 1. Décrivez la conduite à tenir dans l'ordre : protéger, examiner, alerter, secourir. 2. Indiquez les numéros d'urgence à connaître (15, 18, 112, 114) et le message d'alerte à transmettre. 3. Expliquez le rôle du sauveteur secouriste du travail et de la trousse de secours. 4. Expliquez la déclaration d'accident du travail : délai pour le salarié, délai pour l'employeur, et ce qu'est le registre des accidents bénins. 5. Proposez deux mesures pour éviter que l'accident se reproduise.",
    reponseAttendue:
      "Conduite à tenir : protéger (supprimer le danger ou baliser la zone, arrêter les engins, sans se mettre en danger) ; examiner la victime (elle répond, elle respire, elle saigne) ; alerter ou faire alerter ; secourir selon ses compétences (ne pas déplacer la victime sauf danger, immobiliser, rassurer, surveiller) ; prévenir le sauveteur secouriste du travail de l'équipe.\nNuméros : 15 (SAMU, urgence médicale), 18 (pompiers), 112 (numéro d'urgence européen), 114 (par SMS ou application, pour les personnes sourdes, malentendantes ou ne pouvant pas parler). Message : qui appelle et d'où, ce qui s'est passé, nombre de victimes et leur état, gestes réalisés ; répondre aux questions et ne pas raccrocher le premier.\nSauveteur secouriste du travail : salarié formé aux gestes de premiers secours et à la prévention, il intervient en attendant les secours et participe à la prévention ; la trousse de secours, adaptée aux risques et accessible, contient du matériel de premiers soins ; son contenu est défini avec le médecin du travail et vérifié régulièrement.\nDéclaration : le salarié informe l'employeur de l'accident dans la journée, ou au plus tard dans les 24 heures, sauf force majeure ou motif légitime ; l'employeur déclare l'accident à la caisse primaire d'assurance maladie dans les 48 heures ; un accident sans arrêt de travail ni soins médicaux peut être inscrit au registre des accidents bénins lorsque l'entreprise en tient un dans les conditions prévues.\nPrévention : ramasser et évacuer les films plastiques dans un bac dédié, allées dégagées et éclairées, chaussures adaptées, analyse de l'accident et mise à jour du document unique.",
    points: 20,
  },
  {
    titre: "Exercice 10 — C6 : droit d'alerte et de retrait, signalement et plan d'action personnel",
    consigne:
      "Marc, chef d'équipe chez Cardinal Services, découvre qu'un rayonnage de l'entrepôt penche dangereusement après un choc de transpalette ; une semaine plus tôt, un carton était déjà tombé d'une étagère sans blesser personne. 1. Expliquez le droit d'alerte et de retrait (L4131-1 et suivants du code du travail) : conditions, démarche, protection du salarié. 2. Expliquez ce qu'est un presque-accident et pourquoi il faut le signaler. 3. Rédigez la fiche de signalement de la situation dangereuse. 4. Expliquez comment les salariés contribuent à la mise à jour du document unique. 5. Rédigez votre plan d'action personnel de prévention : trois actions pour votre poste, avec pour chacune une échéance et la personne à qui en parler.",
    reponseAttendue:
      "Droit d'alerte et de retrait : le salarié alerte immédiatement l'employeur de toute situation de travail dont il a un motif raisonnable de penser qu'elle présente un danger grave et imminent pour sa vie ou sa santé, ainsi que de toute défectuosité des systèmes de protection ; il peut se retirer de cette situation ; aucune sanction ni retenue de salaire ne peut être prise contre un salarié qui s'est retiré pour ce motif ; le retrait ne doit pas créer pour autrui une nouvelle situation de danger grave et imminent ; le CSE dispose aussi d'un droit d'alerte.\nPresque-accident : événement qui aurait pu provoquer un dommage mais n'en a pas causé (le carton tombé) ; le signaler permet de corriger la cause avant un accident grave.\nFiche de signalement : date, lieu, description factuelle de la situation, personnes exposées, mesures immédiates (zone balisée, rayonnage déchargé et condamné), personne prévenue, suites attendues (vérification et réparation du rayonnage, protection des montants contre les chocs).\nDocument unique : les salariés et le CSE font remonter les risques observés, participent à l'évaluation par unité de travail et à la recherche de mesures ; le document unique est mis à jour après un accident ou lorsqu'une information nouvelle est recueillie.\nPlan d'action personnel : trois actions précises et réalisables, liées aux risques du poste (par exemple : demander le réglage de son écran, utiliser systématiquement le diable pour les charges lourdes, signaler chaque presque-accident sur la fiche prévue), avec une échéance et un interlocuteur (chef d'équipe, CSE, service de prévention et de santé au travail).",
    points: 20,
  },
];

// ---------------------------------------------------------------------------
// QCM par compétence (10 questions chacun)
// Format lu par le générateur d'exercices : « 1) … A) …   B) … » + « 1-B  2-C … ».
// Aucune parenthèse fermante après A, B, C ou D dans les énoncés et les options (le parseur s'en servirait).
// ---------------------------------------------------------------------------
type Q = [question: string, options: string[], correct: number];
const LETTRES = ["A", "B", "C", "D"] as const;

function qcmExercice(titre: string, questions: Q[]): AIContentExercise {
  const consigne =
    `Cochez la bonne réponse pour chacune des ${questions.length} questions :\n\n` +
    questions
      .map(([q, opts], i) => `${i + 1}) ${q}\n  ${opts.map((o, oi) => `${LETTRES[oi]}) ${o}`).join("   ")}`)
      .join("\n\n");
  const reponseAttendue = questions.map(([, , c], i) => `${i + 1}-${LETTRES[c]}`).join("  ");
  return { titre, consigne, reponseAttendue, points: questions.length };
}

const VF = ["Vrai", "Faux"];

const QCM_C1: Q[] = [
  ["Quel article du code du travail pose l'obligation générale de sécurité de l'employeur ?", ["L4121-1", "L1221-1", "L3121-1", "L6313-1"], 0],
  ["Combien de principes généraux de prévention l'article L4121-2 du code du travail énumère-t-il ?", ["5", "7", "9", "12"], 2],
  ["Lequel de ces principes fait partie des principes généraux de prévention ?", ["Donner la priorité aux équipements de protection individuelle", "Combattre les risques à la source", "Attendre le premier accident pour agir", "Laisser chaque salarié choisir ses mesures"], 1],
  ["Selon l'article L4122-1 du code du travail, que doit faire le salarié ?", ["Rien, la sécurité relève uniquement de l'employeur", "Prendre soin de sa santé et de sa sécurité et de celles des autres personnes concernées par ses actes, selon sa formation et ses possibilités", "Rédiger le document unique", "Contrôler ses collègues à la place de l'employeur"], 1],
  ["Qu'est-ce que le DUERP ?", ["Le document unique d'évaluation des risques professionnels", "Le dossier unique des embauches", "Un registre des congés", "Un contrat d'assurance"], 0],
  ["À quelle fréquence minimale le document unique est-il mis à jour dans une entreprise d'au moins 11 salariés ?", ["Tous les cinq ans", "Seulement après un contrôle", "Au moins chaque année", "Jamais, il est rédigé une fois pour toutes"], 2],
  ["Quel organisme national publie des ressources de référence sur la prévention des risques professionnels ?", ["L'INRS", "L'INSEE", "Le CNC", "L'ANTS"], 0],
  ["Qui assure le suivi individuel de l'état de santé des salariés ?", ["Le service de prévention et de santé au travail, avec le médecin du travail", "Le chef d'équipe", "L'expert-comptable", "Le service commercial"], 0],
  ["Un accident survenu par le fait ou à l'occasion du travail est :", ["Un accident domestique", "Un accident du travail", "Toujours un accident de trajet", "Une maladie professionnelle"], 1],
  ["Vrai ou faux : la loi n° 2021-1018 du 2 août 2021 prévoit la conservation des versions successives du document unique.", VF, 0],
];

const QCM_C2: Q[] = [
  ["Un sol mouillé et glissant est :", ["Un dommage", "Un danger", "Un risque nul", "Une mesure de prévention"], 1],
  ["Le risque correspond à :", ["La rencontre entre un danger et une personne exposée", "La blessure elle-même", "Le nom du produit utilisé", "Le règlement intérieur"], 0],
  ["Lequel de ces risques est un risque physique ?", ["Le stress", "Une infection", "Le bruit", "Un produit corrosif"], 2],
  ["Sur une étiquette de produit dangereux, les pictogrammes de danger du règlement CLP ont la forme :", ["D'un cercle bleu", "D'un losange à bordure rouge", "D'un triangle jaune", "D'un carré vert"], 1],
  ["Qui fournit la fiche de données de sécurité d'un produit chimique dangereux ?", ["Le médecin du travail", "Le salarié", "Le fournisseur du produit", "L'inspection du travail"], 2],
  ["Pourquoi ne faut-il jamais mélanger un détartrant acide et un produit chloré ?", ["Le mélange peut dégager un gaz toxique", "Le mélange nettoie trop bien", "Le mélange change seulement la couleur", "Le mélange est interdit uniquement le dimanche"], 0],
  ["Lequel de ces risques est un risque biologique ?", ["Une coupure par un carton", "Une contamination par du linge ou des déchets souillés", "Une chute de hauteur", "Une décharge électrique"], 1],
  ["Les violences externes, la surcharge de travail et le harcèlement font partie :", ["Des risques électriques", "Des risques chimiques", "Des risques routiers", "Des risques psychosociaux"], 3],
  ["Un salarié qui se déplace en voiture entre plusieurs sites clients est exposé :", ["Au risque routier", "Uniquement au risque chimique", "À aucun risque", "Au seul risque d'incendie"], 0],
  ["Vrai ou faux : remplacer un produit dangereux par un produit moins dangereux est une mesure de prévention prévue par les principes généraux de prévention.", VF, 0],
];

const QCM_C3: Q[] = [
  ["Quand faut-il se laver les mains au travail ?", ["Seulement en fin de journée", "Après être allé aux toilettes, après avoir retiré ses gants, avant de manger, après avoir manipulé des déchets", "Uniquement quand elles paraissent sales", "Jamais si l'on porte des gants"], 1],
  ["La solution hydroalcoolique s'utilise :", ["Sur des mains visiblement sales", "À la place de tout lavage, en toutes circonstances", "Sur des mains visiblement propres et sèches, en frottant jusqu'à séchage complet", "Uniquement sur les gants"], 2],
  ["Pour se sécher les mains après le lavage, on utilise de préférence :", ["Un essuie-mains à usage unique", "Sa tenue de travail", "Un torchon partagé", "Le rideau du vestiaire"], 0],
  ["Qui fournit les équipements de protection individuelle nécessaires au poste ?", ["Le salarié, à ses frais", "L'employeur, gratuitement", "Le client", "Le fournisseur de produits"], 1],
  ["Un équipement de protection individuelle abîmé doit être :", ["Gardé tant qu'il tient", "Prêté à un collègue", "Réparé avec du ruban adhésif", "Signalé et remplacé"], 3],
  ["Pourquoi les équipements de protection individuelle viennent-ils après les mesures collectives ?", ["Parce qu'ils coûtent trop cher", "Parce qu'ils ne protègent que celui qui les porte et seulement s'ils sont bien portés", "Parce qu'ils sont facultatifs", "Parce qu'ils sont interdits"], 1],
  ["Quels articles du code du travail traitent des installations sanitaires et des locaux de restauration ?", ["R4228-1 et suivants", "L1232-1 et suivants", "R6316-1 et suivants", "L3141-1 et suivants"], 0],
  ["Pourquoi éviter de prendre son repas au poste de travail ?", ["Pour gagner du temps", "Parce que les poussières, produits et salissures peuvent contaminer les aliments et les mains", "Parce que la pause est interdite", "Parce que le poste doit rester éclairé"], 1],
  ["Pour limiter la transmission d'une infection respiratoire dans une équipe, on :", ["Tousse dans sa main puis serre des mains", "Garde son mouchoir en tissu toute la journée", "Tousse dans son coude ou dans un mouchoir à usage unique jeté aussitôt, puis se lave les mains", "Ferme toutes les fenêtres"], 2],
  ["Vrai ou faux : le vestiaire peut servir de réserve pour les cartons et les produits d'entretien.", VF, 1],
];

const QCM_C4: Q[] = [
  ["Que sont les troubles musculo-squelettiques ?", ["Des maladies de la peau", "Des affections des muscles, tendons et nerfs, par exemple au dos, aux épaules ou aux poignets", "Des allergies alimentaires", "Des troubles de la vue uniquement"], 1],
  ["Lequel de ces facteurs favorise les TMS ?", ["Des gestes répétitifs sans récupération", "Des pauses régulières", "Une charge posée à hauteur de prise", "Un poste bien réglé"], 0],
  ["Quelle est la première chose à rechercher face à une manutention manuelle ?", ["Porter plus vite", "Supprimer ou réduire le port de charges grâce à l'organisation ou à une aide mécanique", "Porter seul pour ne pas déranger", "Porter avec le dos rond"], 1],
  ["Quels articles du code du travail traitent de la manutention manuelle de charges ?", ["R4541-1 et suivants", "R4228-1 et suivants", "L1152-1 et suivants", "R4222-1 et suivants"], 0],
  ["Pour soulever une charge inévitable, on :", ["Garde les jambes tendues et se penche en avant", "Tourne le tronc en portant", "Tient la charge à bout de bras", "Rapproche la charge du corps, fléchit les jambes et garde le dos droit"], 3],
  ["Pour changer de direction en portant une charge, on :", ["Pivote le dos", "Déplace les pieds plutôt que de tourner le tronc", "Lance la charge", "Accélère le pas"], 1],
  ["Comment placer un écran par rapport à une fenêtre ?", ["Face à la fenêtre", "Dos à la fenêtre", "Perpendiculaire à la fenêtre", "Peu importe"], 2],
  ["Le haut de l'écran se place :", ["Bien au-dessus du niveau des yeux", "À hauteur des yeux ou légèrement en dessous", "Au niveau des genoux", "Sur le côté, à 90 degrés"], 1],
  ["Une douleur au poignet revient chaque soir après le travail. Que faire ?", ["Attendre qu'elle devienne insupportable", "La signaler tôt au responsable et au service de prévention et de santé au travail", "Prendre des antidouleurs sans rien dire", "Changer de main sans en parler"], 1],
  ["Vrai ou faux : un diable, un transpalette ou une table élévatrice sont des aides à la manutention.", VF, 0],
];

const QCM_C5: Q[] = [
  ["Les risques psychosociaux comprennent notamment :", ["Le stress, les violences internes et externes et l'épuisement professionnel", "Uniquement le bruit", "Les chutes de hauteur", "Les brûlures chimiques"], 0],
  ["Une incivilité ou une agression d'un visiteur envers une chargée d'accueil est :", ["Une violence interne", "Une violence externe", "Un risque électrique", "Un risque routier"], 1],
  ["Dès que le temps de travail quotidien atteint six heures, le salarié bénéficie d'une pause d'au moins :", ["5 minutes", "10 minutes", "20 minutes consécutives", "1 heure"], 2],
  ["Pour bien récupérer quand on travaille tôt le matin ou en horaires décalés, on :", ["Multiplie les cafés avant de dormir", "Saute des repas", "Garde des horaires de sommeil réguliers et des repas à heures fixes", "Dort le moins possible"], 2],
  ["En cas de fortes chaleurs au travail, quelle mesure est adaptée ?", ["Boire de l'eau régulièrement et adapter les horaires et les pauses", "Supprimer les pauses pour finir plus tôt", "Travailler torse nu au soleil", "Attendre la fin de l'été"], 0],
  ["Quel texte a renforcé les obligations de l'employeur en cas d'épisode de chaleur intense ?", ["Le décret n° 2025-482 du 27 mai 2025", "Le règlement intérieur de l'entreprise voisine", "Un arrêté municipal sur le stationnement", "La convention de formation"], 0],
  ["Selon l'article R4228-20 du code du travail, le règlement intérieur peut :", ["Autoriser toutes les boissons alcoolisées", "Limiter ou interdire la consommation de boissons alcoolisées lorsque la sécurité l'exige", "Supprimer les visites médicales", "Interdire de boire de l'eau"], 1],
  ["Un collègue semble sous l'emprise de l'alcool et doit conduire un chariot. Que faites-vous ?", ["Vous le laissez faire", "Vous lui proposez un café et le laissez conduire", "Vous l'empêchez d'occuper le poste dangereux et prévenez le responsable", "Vous attendez la fin de la journée"], 2],
  ["Quelle visite a lieu après l'embauche dans le cadre du suivi individuel de l'état de santé ?", ["La visite de mi-carrière", "La visite d'information et de prévention", "La visite de fin de contrat", "La visite commerciale"], 1],
  ["Vrai ou faux : le harcèlement moral est interdit par le code du travail.", VF, 0],
];

const QCM_C6: Q[] = [
  ["Face à un accident, quelle est la première action ?", ["Protéger, sans se mettre en danger", "Déplacer la victime dans tous les cas", "Prendre une photo", "Appeler sa famille"], 0],
  ["Quel numéro appelle-t-on pour une urgence médicale (SAMU) ?", ["17", "15", "115", "119"], 1],
  ["Quel numéro d'urgence est accessible par SMS ou application aux personnes sourdes ou malentendantes ?", ["114", "112", "18", "15"], 0],
  ["Le 112 est :", ["Le numéro des renseignements", "Le numéro d'une mutuelle", "Le numéro d'urgence européen", "Le numéro de l'inspection du travail"], 2],
  ["Quel est le rôle du sauveteur secouriste du travail ?", ["Remplacer le médecin", "Rédiger le contrat de travail", "Porter les premiers secours en attendant les secours et participer à la prévention", "Contrôler les horaires"], 2],
  ["Dans quel délai le salarié informe-t-il l'employeur d'un accident du travail ?", ["Dans le mois", "Dans l'année", "Dans la journée ou au plus tard dans les 24 heures", "Il n'a pas à l'informer"], 2],
  ["Dans quel délai l'employeur déclare-t-il l'accident du travail à la caisse primaire d'assurance maladie ?", ["48 heures", "15 jours", "1 mois", "Il n'a pas à le déclarer"], 0],
  ["Le droit de retrait peut être exercé lorsque le salarié a un motif raisonnable de penser que la situation présente :", ["Une gêne passagère", "Un danger grave et imminent pour sa vie ou sa santé", "Un désaccord sur ses horaires", "Une baisse de prime"], 1],
  ["Un carton tombe d'une étagère sans blesser personne. C'est :", ["Un événement sans importance", "Un accident du travail avec arrêt", "Un presque-accident à signaler", "Une maladie professionnelle"], 2],
  ["Vrai ou faux : un salarié qui s'est retiré d'une situation de danger grave et imminent dans les conditions prévues peut être sanctionné.", VF, 1],
];

export const HSP7_QCM_COMPETENCES: AIContentExercise[] = [
  qcmExercice("QCM C1 — Le cadre de la santé et de la sécurité au travail", QCM_C1),
  qcmExercice("QCM C2 — Les risques professionnels de son poste", QCM_C2),
  qcmExercice("QCM C3 — Hygiène personnelle et collective au travail", QCM_C3),
  qcmExercice("QCM C4 — Prévenir les troubles musculo-squelettiques", QCM_C4),
  qcmExercice("QCM C5 — Préserver sa santé au travail", QCM_C5),
  qcmExercice("QCM C6 — Réagir face à un accident et contribuer à la prévention", QCM_C6),
];

/**
 * Ordre volontaire : les 10 mises en situation d'abord (diagnostic puis C1 à C6), alignées sur les 10 questions de
 * positionnement et sur les copies de `hygieneSante7hHumanized.ts` ; les 6 QCM ensuite.
 */
export const HSP7_EXERCICES_COMPLETS: AIContentExercise[] = [...HSP7_EXERCICES, ...HSP7_QCM_COMPETENCES];

const RESSOURCES_SUPPORTS_HTML = `
<ul>
  <li><strong>Support de cours « Hygiène et santé professionnelle – 7 h » (6 chapitres, un par compétence C1 à C6)</strong> : cours détaillé, tableaux, exemples tirés du fil rouge de Cardinal Services (PME multiservice fictive), encadrés « À retenir », quiz corrigés et cas pratiques corrigés.</li>
  <li><strong>Espace e-learning complémentaire</strong> : support de cours, fiches à retenir, QCM et vidéos, accessibles avant, pendant et après la journée.</li>
  <li><strong>Modèles de documents</strong> : fiche de signalement d'une situation dangereuse, fiche de presque-accident, grille de repérage des risques de son poste, fiche réflexe « conduite à tenir en cas d'accident », plan d'action personnel de prévention.</li>
  <li><strong>Fiches de travail des mises en situation</strong> : tableau danger, risque, dommage ; lecture d'une étiquette de produit ; réglage du poste sur écran ; principes de sécurité physique et d'économie d'effort.</li>
</ul>`;

const RESSOURCES_OUTILS_HTML = `
<ul>
  <li><strong>Classe virtuelle</strong> : Google Meet ou Zoom, avec partage d'écran, salles de sous-groupes, sondages et conversation écrite ; test de connexion proposé avant la journée.</li>
  <li><strong>Tableau blanc collaboratif</strong> pour les tableaux de repérage des risques et les plans d'action.</li>
  <li><strong>Espace e-learning</strong> de la formation (support, fiches, modèles, QCM, vidéos).</li>
  <li><strong>Matériel du participant</strong> : ordinateur ou tablette avec caméra, micro et connexion internet ; pour la transposition, photos de son propre poste ou étiquettes des produits utilisés s'il le souhaite.</li>
</ul>`;

const RESSOURCES_COMPL_HTML = `
<ul>
  <li><strong>Légifrance</strong> : <a href="https://www.legifrance.gouv.fr/">https://www.legifrance.gouv.fr/</a> — code du travail (articles L4121-1 et suivants, L4122-1, L4131-1 et suivants, R4121-1 et suivants, R4222-1 et suivants, R4228-1 et suivants, R4541-1 et suivants), loi n° 2021-1018 du 2 août 2021.</li>
  <li><strong>INRS</strong> : <a href="https://www.inrs.fr/">https://www.inrs.fr/</a> — dossiers sur l'évaluation des risques, le risque chimique, les TMS, les risques psychosociaux, le travail sur écran et les premiers secours.</li>
  <li><strong>Assurance maladie – risques professionnels</strong> : <a href="https://www.ameli.fr/entreprise">https://www.ameli.fr/entreprise</a> — accidents du travail, maladies professionnelles, déclaration et prévention.</li>
  <li><strong>Ministère du Travail</strong> : <a href="https://travail-emploi.gouv.fr/">https://travail-emploi.gouv.fr/</a> — santé et sécurité au travail, document unique, fortes chaleurs.</li>
  <li><strong>Service public</strong> : <a href="https://www.service-public.fr/">https://www.service-public.fr/</a> — droit de retrait, visites médicales, accident du travail.</li>
</ul>`;

const yt = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
export const HSP7_VIDEOS = [
  // Recherches YouTube ciblées (aucune vidéo précise imposée)
  { title: "Les principes généraux de prévention", description: "L'obligation de sécurité de l'employeur et les 9 principes généraux de prévention.", url: yt("9 principes généraux de prévention code du travail") },
  { title: "Le document unique d'évaluation des risques", description: "À quoi sert le DUERP et comment les salariés y contribuent.", url: yt("document unique d'évaluation des risques professionnels DUERP") },
  { title: "Lire l'étiquette d'un produit chimique", description: "Pictogrammes CLP, mentions de danger et fiche de données de sécurité.", url: yt("pictogrammes de danger CLP étiquette produit chimique") },
  { title: "Le lavage des mains au travail", description: "Les étapes et les moments du lavage des mains et de la friction hydroalcoolique.", url: yt("lavage des mains étapes friction hydroalcoolique") },
  { title: "Prévenir les troubles musculo-squelettiques", description: "Facteurs de risque des TMS et mesures de prévention.", url: yt("prévention des TMS troubles musculo-squelettiques travail") },
  { title: "Régler son poste de travail sur écran", description: "Position de l'écran, du siège, du clavier et de la souris.", url: yt("réglage poste de travail écran ergonomie") },
  { title: "Le droit d'alerte et de retrait", description: "Conditions et démarche du droit de retrait.", url: yt("droit d'alerte et de retrait salarié danger grave et imminent") },
  { title: "Alerter les secours", description: "Les numéros d'urgence et le message d'alerte.", url: yt("alerter les secours 15 18 112 message d'alerte") },
];

export const HSP7_CONTENT_PACK: AIContentPack = {
  besoins: {
    besoinsList: BESOINS_LIST,
    syntheseHtml: SYNTHESE_HTML,
    adaptationsHtml: ADAPTATIONS_HTML,
  },
  chapters: [],
  exercises: HSP7_EXERCICES_COMPLETS,
  ressources: {
    supportsHtml: RESSOURCES_SUPPORTS_HTML,
    outilsHtml: RESSOURCES_OUTILS_HTML,
    ressourcesComplHtml: RESSOURCES_COMPL_HTML,
    videos: HSP7_VIDEOS,
  },
};

// ---------------------------------------------------------------------------
// Pack évaluation — QCM de positionnement de début (10 questions, corrigé expliqué) et QCM de fin (10 questions)
// ---------------------------------------------------------------------------
export const HSP7_POSITIONNEMENT_TITRE = "Positionnement — vos repères de départ en hygiène et santé au travail";
export const HSP7_QCM_DEBUT: AIQCMQuestion[] = [
  { question: "Qui a l'obligation générale d'assurer la sécurité et de protéger la santé des salariés ?", options: ["Le client", "L'employeur", "Le fournisseur de matériel", "La mairie"], correctIndex: 1 },
  { question: "Qu'est-ce que le document unique d'évaluation des risques professionnels ?", options: ["Un document qui recense les risques de l'entreprise et les mesures de prévention", "Le contrat de travail", "Le bulletin de paie", "Le planning des congés"], correctIndex: 0 },
  { question: "Un sol mouillé et glissant, c'est :", options: ["Un dommage", "Une maladie professionnelle", "Un danger", "Un équipement de protection"], correctIndex: 2 },
  { question: "Sur l'étiquette d'un produit d'entretien, un losange à bordure rouge signale :", options: ["Un produit bio", "Une promotion", "Un produit recyclable", "Un danger"], correctIndex: 3 },
  { question: "Quand faut-il se laver les mains au travail ?", options: ["Uniquement à la fin de la journée", "Après les toilettes, après avoir retiré ses gants, avant de manger", "Seulement si elles paraissent sales", "Jamais quand on porte des gants"], correctIndex: 1 },
  { question: "Qui fournit les équipements de protection individuelle ?", options: ["L'employeur, gratuitement", "Le salarié, à ses frais", "Les collègues", "Le client"], correctIndex: 0 },
  { question: "Pour soulever une charge, il vaut mieux :", options: ["Garder les jambes tendues", "Tourner le dos en portant", "Fléchir les jambes, garder le dos droit et rapprocher la charge du corps", "Porter la charge à bout de bras"], correctIndex: 2 },
  { question: "Le stress, les agressions de clients et le harcèlement font partie :", options: ["Des risques électriques", "Des risques chimiques", "Des risques routiers", "Des risques psychosociaux"], correctIndex: 3 },
  { question: "Quel numéro appeler pour une urgence médicale ?", options: ["Le 15", "Le 17", "Le 3949", "Le 115"], correctIndex: 0 },
  { question: "Face à un danger grave et imminent pour sa vie ou sa santé, le salarié peut :", options: ["Seulement attendre", "Alerter l'employeur et se retirer de la situation", "Quitter l'entreprise définitivement", "Rien, il doit continuer"], correctIndex: 1 },
];

/** Explications du corrigé du positionnement, dans l'ordre des questions. */
export const HSP7_QCM_DEBUT_EXPLICATIONS: string[] = [
  "L'employeur prend les mesures nécessaires pour assurer la sécurité et protéger la santé physique et mentale des travailleurs (article L4121-1 du code du travail) ; le salarié a aussi des obligations (module 1).",
  "Le document unique transcrit l'évaluation des risques de chaque unité de travail et les mesures de prévention ; il est mis à jour régulièrement (module 1).",
  "Le danger est la capacité d'une chose à causer un dommage ; le risque naît quand une personne y est exposée ; le dommage est la conséquence (module 1).",
  "Les pictogrammes de danger du règlement CLP sont des losanges à bordure rouge ; l'étiquette et la fiche de données de sécurité indiquent les précautions à prendre (module 1).",
  "Le lavage des mains se fait à des moments précis : après les toilettes, après avoir retiré ses gants, avant de manger, après avoir manipulé des déchets ou des produits (module 1).",
  "Les équipements de protection individuelle sont fournis gratuitement par l'employeur, adaptés au poste, et portés par le salarié selon les consignes (module 1).",
  "Les principes de sécurité physique et d'économie d'effort : charge près du corps, jambes fléchies, dos droit ; mais la priorité est de supprimer ou réduire le port de charges (module 2).",
  "Les risques psychosociaux regroupent le stress, les violences internes et externes et l'épuisement professionnel ; ils se préviennent par l'organisation du travail (module 2).",
  "Le 15 est le numéro du SAMU ; le 18 est celui des pompiers, le 112 le numéro d'urgence européen et le 114 le numéro accessible par SMS (module 2).",
  "Le droit d'alerte et de retrait (articles L4131-1 et suivants du code du travail) permet au salarié de se retirer d'une situation présentant un danger grave et imminent, après avoir alerté l'employeur (module 2).",
];

export const HSP7_QCM_FIN: AIQCMQuestion[] = [
  { question: "Lequel de ces principes généraux de prévention est correctement énoncé ?", options: ["Donner la priorité à la protection individuelle", "Prendre des mesures de protection collective en leur donnant la priorité sur la protection individuelle", "Évaluer uniquement les risques évités", "Adapter l'homme au travail"], correctIndex: 1 },
  { question: "Dans une entreprise d'au moins 11 salariés, le document unique est mis à jour :", options: ["Au moins chaque année et lors de tout aménagement important", "Tous les dix ans", "Uniquement après un accident mortel", "Jamais"], correctIndex: 0 },
  { question: "Que contient la fiche de données de sécurité d'un produit chimique ?", options: ["Le prix du produit", "Les dangers, la composition, les premiers secours, les règles de manipulation et de stockage, les protections", "Uniquement le nom du fabricant", "Le mode de calcul de la TVA"], correctIndex: 1 },
  { question: "La solution hydroalcoolique :", options: ["Remplace le lavage sur des mains souillées", "S'utilise sur des mains visiblement propres et sèches, en frottant jusqu'à séchage complet", "S'applique sur les gants", "Se rince à l'eau"], correctIndex: 1 },
  { question: "Selon le code du travail, les repas :", options: ["Se prennent de préférence au poste de travail", "Ne doivent en principe pas être pris dans les locaux affectés au travail, sauf cas prévus par les textes", "Sont interdits pendant la journée", "Se prennent dans le vestiaire"], correctIndex: 1 },
  { question: "Quelle mesure de prévention des TMS faut-il rechercher en premier dans un entrepôt ?", options: ["Porter plus de cartons à la fois", "Supprimer ou réduire le port de charges grâce à l'organisation et aux aides à la manutention", "Porter une ceinture lombaire sans autre mesure", "Accélérer la cadence"], correctIndex: 1 },
  { question: "Que peut prévoir le règlement intérieur en matière d'alcool, selon l'article R4228-20 du code du travail ?", options: ["Une obligation de boire", "Une limitation ou une interdiction de consommation lorsque la sécurité l'exige", "La suppression du suivi médical", "La vente d'alcool aux salariés"], correctIndex: 1 },
  { question: "Que doit transmettre le message d'alerte aux secours ?", options: ["Uniquement son nom", "Le lieu, ce qui s'est passé, le nombre de victimes et leur état, les gestes réalisés", "Le numéro de sécurité sociale de la victime", "Rien, les secours savent déjà"], correctIndex: 1 },
  { question: "Qui déclare l'accident du travail à la caisse primaire d'assurance maladie, et dans quel délai ?", options: ["Le salarié, dans le mois", "Le médecin, dans l'année", "L'employeur, dans les 48 heures", "Le chef d'équipe, dans la semaine"], correctIndex: 2 },
  { question: "Pourquoi signaler un presque-accident ?", options: ["Pour sanctionner un collègue", "Ce n'est pas utile", "Pour remplir un quota", "Pour corriger la cause avant qu'un accident grave ne se produise"], correctIndex: 3 },
];

export const HSP7_EVAL_PACK: AIEvalPack = {
  qcmDebut: HSP7_QCM_DEBUT,
  qcmFin: HSP7_QCM_FIN,
  exerciceIntermediaire: {
    titre: "Cas pratique intermédiaire (fin du module 1) — un matin difficile chez Cardinal Services, PME multiservice fictive",
    contexte:
      "Lundi matin, chez Cardinal Services, Inès nettoie les sanitaires d'un immeuble de bureaux avec un détartrant qu'elle a transvasé dans une bouteille d'eau, sans gants, car sa boîte de gants est vide. Dans l'entrepôt, les salariés déjeunent sur les tables de préparation et le local des produits d'entretien n'est plus ventilé. Karim, qui tousse et a de la fièvre, est venu travailler pour ne pas laisser l'équipe en difficulté. Le document unique n'a pas été mis à jour depuis l'ouverture de l'entrepôt, il y a un an et demi.",
    questions: [
      { question: "Quelles obligations de l'employeur et du salarié sont en jeu dans ce cas ?", reponseAttendue: "Employeur : obligation générale de sécurité (L4121-1), application des principes généraux de prévention (L4121-2), évaluation des risques et mise à jour du document unique au moins chaque année dans une entreprise d'au moins 11 salariés et lors de l'ouverture de l'entrepôt, fourniture des équipements de protection, locaux d'hygiène et aération conformes. Salarié : prendre soin de sa santé et de sa sécurité et de celles des autres (L4122-1), respecter les consignes, signaler le manque de gants et la panne de ventilation.", points: 5 },
      { question: "Identifiez les dangers et les risques, en reliant chacun à un fait du cas.", reponseAttendue: "Risque chimique : détartrant transvasé sans étiquette (confusion, ingestion), absence de gants (brûlure, irritation), local non ventilé (inhalation de vapeurs) ; risque biologique : Karim malade au contact de l'équipe (transmission d'une infection) ; hygiène : repas pris sur les postes de travail (contamination des aliments et des mains).", points: 5 },
      { question: "Quelles règles d'hygiène personnelle et collective ne sont pas respectées ?", reponseAttendue: "Équipements de protection individuelle non portés ; produit hors de son emballage d'origine ; repas aux postes de travail au lieu d'un emplacement de restauration adapté (R4228-1 et suivants) ; aération du local de stockage défaillante (R4222-1 et suivants) ; salarié malade non orienté vers un médecin, gestes barrières non appliqués.", points: 5 },
      { question: "Quelles premières mesures proposez-vous, dans l'ordre des principes généraux de prévention ?", reponseAttendue: "Supprimer le transvasement (conditionnements adaptés, flacons étiquetés fournis), choisir un détartrant moins dangereux si possible, réparer la ventilation, aménager un emplacement de restauration, réapprovisionner et contrôler les gants et lunettes, inviter Karim à consulter et à prévenir son responsable, mettre à jour le document unique, informer et former l'équipe.", points: 5 },
    ],
  },
  evaluationFinale: {
    titre: "Évaluation finale interne — QCM des acquis, analyse de situations de travail, conduite à tenir face à un accident et plan d'action personnel (fin de journée), grille d'acquisition des compétences C1 à C6",
    exercices: [
      {
        titre: "Partie 1 — QCM des acquis de la journée (C1 à C6, 15 minutes)",
        consigne: "Répondez individuellement aux 10 questions du QCM de fin (principes généraux de prévention, document unique, fiche de données de sécurité, hygiène des mains, repas, TMS, alcool, alerte, déclaration d'accident, presque-accident). Correction commentée en classe virtuelle.",
        reponseAttendue: "Réponses attendues : priorité à la protection collective ; mise à jour annuelle du document unique et lors de tout aménagement important ; contenu de la fiche de données de sécurité ; solution hydroalcoolique sur mains propres et sèches ; repas hors des locaux affectés au travail ; supprimer ou réduire le port de charges ; règlement intérieur et article R4228-20 ; contenu du message d'alerte ; déclaration par l'employeur dans les 48 heures ; intérêt du signalement des presque-accidents.",
        points: 20,
      },
      {
        titre: "Partie 2 — Analyse de photos et de situations de travail (C2, C3)",
        consigne: "À partir de six photos ou descriptions de Cardinal Services (fictif) : chariot de ménage, étiquette d'un produit, poste de préparation de commandes, poste d'accueil, vestiaire, allée de l'entrepôt, repérez les dangers, nommez le risque et le dommage possible, et proposez une mesure de prévention en respectant les principes généraux de prévention.",
        reponseAttendue: "Dangers correctement repérés et classés (physiques, chimiques, biologiques, électriques, psychosociaux) ; distinction danger, risque, dommage ; pictogrammes lus correctement ; mesures dans le bon ordre : supprimer ou réduire à la source, protection collective, puis équipements individuels et consignes.",
        points: 20,
      },
      {
        titre: "Partie 3 — Gestes et postures et réglage du poste (C4)",
        consigne: "Pour un poste de votre choix (le vôtre ou celui de Karim ou de Sophie), décrivez les facteurs de risque de TMS, les mesures d'organisation et les aides à la manutention possibles, les principes de sécurité physique et d'économie d'effort, et le réglage du poste sur écran le cas échéant.",
        reponseAttendue: "Facteurs de risque identifiés ; priorité à la suppression ou à la réduction des manutentions ; aides adaptées ; principes de sécurité physique et d'économie d'effort exacts ; réglage de l'écran, du siège et des pauses ; signalement précoce des douleurs.",
        points: 20,
      },
      {
        titre: "Partie 4 — Conduite à tenir face à un accident (C5, C6)",
        consigne: "Un salarié de Cardinal Services fait un malaise par forte chaleur dans l'entrepôt. Décrivez la conduite à tenir (protéger, examiner, alerter, secourir), le message d'alerte, le rôle du sauveteur secouriste du travail, puis les démarches de déclaration et les mesures de prévention à prévoir.",
        reponseAttendue: "Ordre des actions respecté ; numéros d'urgence exacts (15, 18, 112, 114) ; message d'alerte complet ; rôle du sauveteur secouriste du travail ; information de l'employeur par le salarié dans la journée ou au plus tard dans les 24 heures et déclaration par l'employeur dans les 48 heures ; mesures liées aux fortes chaleurs (eau, pauses, horaires, aération) et mise à jour du document unique.",
        points: 20,
      },
      {
        titre: "Partie 5 — Plan d'action personnel de prévention (C6)",
        consigne: "Rédigez votre plan d'action personnel : trois actions pour réduire les risques de votre poste et préserver votre santé, avec pour chacune une échéance et la personne à qui en parler ; précisez comment vous signalerez une situation dangereuse ou un presque-accident.",
        reponseAttendue: "Diagnostic du poste appuyé sur des faits ; trois actions précises et réalisables ; une échéance et un interlocuteur pour chacune ; démarche de signalement connue (responsable, fiche, CSE) ; contribution au document unique.",
        points: 20,
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// Pack veille
// ---------------------------------------------------------------------------
export const HSP7_VEILLE_PACK: AIVeillePack = {
  reglementaire: [
    {
      lien: "https://www.legifrance.gouv.fr/",
      titreLien: "Légifrance — code du travail, articles L4121-1 à L4121-3 et R4121-1 et suivants",
      titre: "Obligation générale de sécurité, principes généraux de prévention et document unique",
      date: "Novembre 2026",
      commentaire: "L'employeur prend les mesures nécessaires pour assurer la sécurité et protéger la santé physique et mentale des travailleurs, en appliquant les 9 principes généraux de prévention ; il évalue les risques et en transcrit les résultats dans le document unique d'évaluation des risques professionnels.",
      exploitation: "Preuve : chapitre 1 du support vérifié au regard du texte en vigueur. Action : relecture annuelle des articles cités dans le support et les mises en situation.",
    },
    {
      lien: "https://www.legifrance.gouv.fr/",
      titreLien: "Légifrance — loi n° 2021-1018 du 2 août 2021 pour renforcer la prévention en santé au travail",
      titre: "Document unique : mise à jour, conservation et dépôt dématérialisé",
      date: "Octobre 2026",
      commentaire: "La loi du 2 août 2021 a renforcé le document unique : contribution du CSE et du service de prévention et de santé au travail, conservation des versions successives, dépôt dématérialisé, programme annuel de prévention ou liste d'actions selon l'effectif ; les services de santé au travail sont devenus des services de prévention et de santé au travail.",
      exploitation: "Preuve : mise en situation 2 actualisée. Action : les participants repèrent comment ils peuvent contribuer à la mise à jour du document unique de leur entreprise.",
    },
    {
      lien: "https://www.legifrance.gouv.fr/",
      titreLien: "Légifrance — décret n° 2025-482 du 27 mai 2025",
      titre: "Protection des travailleurs contre les risques liés à la chaleur",
      date: "Septembre 2026",
      commentaire: "Le décret du 27 mai 2025 a renforcé les obligations de l'employeur face aux épisodes de chaleur intense : prise en compte du risque dans l'évaluation des risques et mesures de prévention adaptées (organisation du travail, eau, pauses, aménagement des postes).",
      exploitation: "Preuve : chapitre 5 du support et mise en situation 8 actualisés. Action : le formateur vérifie avant chaque session estivale les consignes officielles en vigueur.",
    },
    {
      lien: "https://www.legifrance.gouv.fr/",
      titreLien: "Légifrance — code du travail, articles L4131-1 à L4131-4",
      titre: "Droit d'alerte et de retrait du salarié",
      date: "Août 2026",
      commentaire: "Le salarié alerte l'employeur de toute situation dont il a un motif raisonnable de penser qu'elle présente un danger grave et imminent pour sa vie ou sa santé et peut s'en retirer ; aucune sanction ni retenue de salaire ne peut être prise contre lui pour ce motif.",
      exploitation: "Preuve : fiche réflexe intégrée aux ressources. Action : mise en situation 10 sur le droit de retrait et le signalement vérifiée à chaque session.",
    },
  ],
  metier: [
    {
      lien: "https://www.inrs.fr/",
      titreLien: "INRS — troubles musculo-squelettiques",
      titre: "Prévention des TMS : supprimer ou réduire les manutentions avant de former aux gestes",
      date: "Octobre 2026",
      commentaire: "L'INRS rappelle que la prévention des TMS passe d'abord par l'organisation du travail, l'aménagement des postes et les aides à la manutention ; la formation aux gestes et postures complète ces mesures sans les remplacer.",
      exploitation: "Preuve : chapitre 4 du support aligné sur cette approche. Action : la mise en situation 7 demande d'abord des mesures d'organisation et d'aides mécaniques, puis les principes de sécurité physique.",
    },
    {
      lien: "https://www.ameli.fr/entreprise",
      titreLien: "Assurance maladie — risques professionnels",
      titre: "Déclaration des accidents du travail et des maladies professionnelles",
      date: "Novembre 2026",
      commentaire: "L'Assurance maladie présente les démarches de déclaration d'un accident du travail (information de l'employeur par le salarié, déclaration de l'employeur dans les 48 heures) et les ressources de prévention de la branche risques professionnels.",
      exploitation: "Preuve : sources citées dans le chapitre 6. Action : vérification annuelle des délais et des formulaires présentés.",
    },
    {
      lien: "https://www.inrs.fr/",
      titreLien: "INRS — risques psychosociaux",
      titre: "Violences externes et risques psychosociaux dans les métiers en contact avec le public",
      date: "Septembre 2026",
      commentaire: "Les métiers d'accueil, de commerce et de services sont exposés aux incivilités et aux agressions ; l'INRS propose des démarches de prévention fondées sur l'organisation, les procédures d'accueil et le soutien des salariés.",
      exploitation: "Preuve : exemple de Sophie, chargée d'accueil, dans la mise en situation 8. Action : les participants identifient la procédure à suivre dans leur entreprise.",
    },
    {
      lien: "https://www.inrs.fr/",
      titreLien: "INRS — produits d'entretien et risque chimique",
      titre: "Métiers de la propreté : produits d'entretien, étiquetage et mélanges dangereux",
      date: "Juillet 2026",
      commentaire: "Les agents de propreté manipulent chaque jour des produits dangereux ; l'étiquetage selon le règlement CLP, la fiche de données de sécurité et l'interdiction des mélanges et des transvasements dans des contenants alimentaires sont au cœur de la prévention.",
      exploitation: "Preuve : mise en situation 4 et fiche de lecture d'étiquette. Action : les participants apportent l'étiquette d'un produit de leur poste pour l'analyser.",
    },
  ],
  technologique: [
    {
      lien: "https://www.inrs.fr/",
      titreLien: "INRS — exosquelettes et aides à la manutention",
      titre: "Aides techniques à la manutention et exosquelettes : intérêts et limites",
      date: "Octobre 2026",
      commentaire: "Transpalettes électriques, tables élévatrices et aides à la manutention réduisent les efforts ; les exosquelettes font l'objet de recommandations de prudence : ils ne règlent pas à eux seuls les problèmes d'organisation et peuvent créer de nouvelles contraintes.",
      exploitation: "Preuve : paragraphe ajouté au chapitre 4. Action : exemples d'aides présentés en mise en situation 7.",
    },
    {
      lien: "https://travail-emploi.gouv.fr/",
      titreLien: "Ministère du Travail — document unique",
      titre: "Outils numériques d'évaluation des risques et de suivi des signalements",
      date: "Août 2026",
      commentaire: "De nombreuses entreprises utilisent des outils en ligne pour rédiger le document unique et recueillir les signalements des salariés (situations dangereuses, presque-accidents) : le support importe peu, l'essentiel est que les signalements soient traités et tracés.",
      exploitation: "Preuve : modèle de fiche de signalement proposé en version papier et en tableur. Action : les participants identifient le circuit de signalement de leur entreprise.",
    },
    {
      lien: "https://www.cnil.fr/fr/reglement-europeen-protection-donnees",
      titreLien: "CNIL — RGPD",
      titre: "Données personnelles en classe virtuelle et dans l'espace e-learning",
      date: "Septembre 2026",
      commentaire: "Enregistrements de séance éventuels, résultats des QCM et informations transmises par les participants (y compris sur leur santé) contiennent des données personnelles : information des participants, finalité pédagogique, conservation limitée, aucune donnée de santé demandée.",
      exploitation: "Preuve : mention d'information ajoutée à la convocation. Action : pas d'enregistrement de la classe virtuelle sans accord des participants ; résultats individuels communiqués au seul participant et au formateur.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Amorçage des caches (aucun appel réseau)
// ---------------------------------------------------------------------------
export function seedHSP7AICaches(f: FormationInfo = FORMATION_HSP7): void {
  try {
    // Session en présentiel : les textes rédigés pour la classe virtuelle passent en version salle.
    setCachedContentPack(f, packSelonModalite(f.modalites, HSP7_CONTENT_PACK));
    setCachedEvalPack(f, packSelonModalite(f.modalites, HSP7_EVAL_PACK));
    setCachedVeillePack(f, packSelonModalite(f.modalites, HSP7_VEILLE_PACK));
  } catch {
    /* stockage indisponible : ignoré */
  }
}
