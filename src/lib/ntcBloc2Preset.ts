/**
 * Preset complet « Négocier une solution technique et commerciale et consolider l'expérience client –
 * Bloc 2 du titre professionnel Négociateur technico-commercial (RNCP39063) » — action de formation
 * (AF) préparant le bloc de compétences RNCP39063BC02, 35 h réparties sur 2 semaines, à distance en
 * classe virtuelle (Google Meet / Zoom), 2 000 € HT.
 *
 * 100 % pré-rempli, AUCUN appel réseau / edge function IA :
 *  - Formation 35 h : module 1 (14 h) représenter l'entreprise et concevoir une proposition technique
 *    et commerciale ; module 2 (12 h) négocier ; module 3 (9 h) bilan d'activité et relation client
 *  - AUCUN stagiaire pré-importé
 *  - Pack contenu : analyse des besoins, 10 mises en situation corrigées (grille + points) et 5 QCM de
 *    10 questions, un par compétence du bloc (BC02-1 à BC02-5), ALTERNÉS avec les mises en situation
 *  - Pack évaluation : QCM de positionnement début / fin, cas intermédiaire, évaluation finale proche
 *    des épreuves du bloc (proposition technique et commerciale, négociation, SWOT, relation client)
 *  - Pack veille (réglementaire / métier / technologique), textes réels uniquement
 * Fil rouge : Hydralis Équipements (air comprimé industriel, Villepinte) et son client Plastiques de
 * l'Oise — entreprises, personnes et chiffres FICTIFS.
 * Les réponses propres à chaque stagiaire sont dans `ntcBloc2Humanized.ts`.
 *
 * ⚠ Collision de code : le TP NTC complet (RNCP39063) a son propre contenu (courseContentNTC, clé
 * « NTC » d'evalContent…). Ce bloc est choisi par l'INTITULÉ (isNTCB2Formation), avant toute règle
 * par code RNCP39063 ; le TP complet et le bloc 1 ne sont pas concernés.
 */
import type { FormationInfo } from "@/types/qualiopi";
import type { AIContentPack, AIContentExercise } from "./aiContentPack";
import type { AIEvalPack, AIQCMQuestion } from "./aiEvalPack";
import type { AIVeillePack } from "./aiVeillePack";
import { setCachedContentPack } from "./aiContentPack";
import { setCachedPack as setCachedEvalPack } from "./aiEvalPack";
import { setCachedVeillePack } from "./aiVeillePack";

// ---------------------------------------------------------------------------
// Formation
// ---------------------------------------------------------------------------
export const FORMATION_NTCB2: FormationInfo = {
  intitule: "Négocier une solution technique et commerciale et consolider l'expérience client – Bloc 2 du titre professionnel Négociateur technico-commercial (RNCP39063)",
  codeRNCP: "RNCP39063",
  objectifs:
    "Préparer le bloc de compétences n° 2 (RNCP39063BC02) du titre professionnel Négociateur technico-commercial (niveau 5, Ministère du Travail) : négocier une solution technique et commerciale et consolider l'expérience client.\nÀ l'issue de la formation, le bénéficiaire sera capable de :\n- Représenter l'entreprise et valoriser son image (BC02-1).\n- Concevoir une proposition technique et commerciale (BC02-2).\n- Négocier une solution technique et commerciale (BC02-3).\n- Réaliser le bilan, ajuster son activité commerciale et rendre compte (BC02-4).\n- Optimiser la gestion de la relation client (BC02-5).",
  prerequis:
    "Pas de prérequis. Entretien et questionnaire de positionnement avant l'entrée en formation. Disposer d'un ordinateur avec connexion Internet, micro et caméra.",
  duree: "35 heures réparties sur 2 semaines",
  modalites: "distanciel",
  tarif: "2 000,00 €",
  programme:
    "MODULE 1 – REPRÉSENTER L'ENTREPRISE ET CONCEVOIR UNE PROPOSITION TECHNIQUE ET COMMERCIALE (14 h)\nJour 1 — lundi 22 mars 2027 (9 h – 13 h) : accueil en classe virtuelle, test technique, présentation du déroulé et des modalités d'évaluation, questionnaire de positionnement ; le bloc 2 du titre et ses épreuves ; présentation du fil rouge Hydralis Équipements (entreprise fictive) ; représenter l'entreprise et valoriser son image : identité, posture professionnelle, présentation de l'entreprise en deux minutes, supports, déontologie, image en visioconférence. Mise en situation 1 : diagnostic de départ et présentation de l'entreprise.\nJour 2 — mardi 23 mars 2027 (9 h – 13 h) : QCM BC02-1 ; analyse du besoin client : préparation, centre de décision, questionnement, écoute active, reformulation, SONCAS ; diagnostic technique ; cahier des charges.\nJour 3 — mercredi 24 mars 2027 (9 h – 13 h) : mise en situation 2 : analyser le besoin et rédiger le cahier des charges ; chiffrage : coût de revient, marge, taux de marge et de marque, remises, prix plancher, coût global et retour sur investissement.\nJour 4 — jeudi 25 mars 2027 (9 h – 11 h) : QCM BC02-2 ; rédaction et présentation de la proposition technique et commerciale ; offre, conditions générales de vente, délais de paiement.\n\nMODULE 2 – NÉGOCIER UNE SOLUTION TECHNIQUE ET COMMERCIALE (12 h)\nJour 4 — jeudi 25 mars 2027 (11 h – 13 h) : préparer la négociation : objectifs, MESORE, zone d'accord, concessions et contreparties, plan d'entretien.\nJour 5 — vendredi 26 mars 2027 (9 h – 13 h) : mise en situation 3 : préparer la négociation ; conduite de l'entretien, argumentation CAP, communication verbale et non verbale, négocier en visioconférence.\nJour 6 — mardi 30 mars 2027 (9 h – 13 h) : QCM BC02-3 ; traitement des objections, défense du prix, négociation des conditions, conclusion (bon de commande ou rendez-vous de conclusion) ; cas pratique intermédiaire : négociation simulée en visioconférence.\nJour 7 — mercredi 31 mars 2027 (9 h – 11 h) : formaliser l'accord : acceptation de l'offre, conditions générales, signature électronique, transmission aux services internes.\n\nMODULE 3 – BILAN D'ACTIVITÉ ET RELATION CLIENT (9 h)\nJour 7 — mercredi 31 mars 2027 (11 h – 13 h) : bilan et compte rendu d'activité, indicateurs, analyse des écarts. Mise en situation 4 : bilan d'une affaire et compte rendu.\nJour 8 — jeudi 1er avril 2027 (9 h – 13 h) : QCM BC02-4 ; matrice SWOT et ajustement du plan d'actions ; outils de gestion de la relation client (CRM), segmentation, satisfaction (NPS, CSAT), fidélisation et expérience client, réclamations, données personnelles des clients.\nJour 9 — vendredi 2 avril 2027 (9 h – 12 h) : mise en situation 5 : réclamation et fidélisation ; préparation du dossier et du diaporama sur la relation client ; QCM BC02-5 ; évaluation finale interne (proposition technique et commerciale, négociation simulée, SWOT, relation client) ; bilan et questionnaire de satisfaction à chaud.\nLe lundi 29 mars 2027 (lundi de Pâques) est férié et non travaillé.",
  methodesEvaluation:
    "1. Questionnaire de positionnement à l'entrée (10 questions ouvertes + QCM de 10 questions).\n2. Quiz et exercices pratiques à la fin de chaque module : les évaluations alternent mises en situation corrigées (10 au total, avec grille et points) et QCM de 10 questions (un par compétence BC02-1 à BC02-5) ; cas pratique intermédiaire (négociation simulée) ; test de positionnement de fin.\n3. Évaluation finale interne le dernier jour, proche des épreuves du bloc : proposition technique et commerciale, négociation simulée en visioconférence, présentation d'une matrice SWOT et d'une production sur la relation client, avec grille d'évaluation par compétence, puis QCM de fin. Évaluation du bloc 2 selon le référentiel du titre (Ministère du Travail) : mise en situation professionnelle (proposition technique et commerciale écrite puis négociation orale en face à face, 4 h 45), entretien technique sur une matrice SWOT (50 min) et questionnement à partir d'une production sur l'optimisation de la relation client (30 min) ; le bloc validé est acquis à vie.\n4. Questionnaire de satisfaction à chaud et à froid.",
  moyensPedagogiques:
    "Classe virtuelle (Google Meet / Zoom) animée par la formatrice, plateforme e-learning de l'organisme (leçons, quiz, dépôt des travaux), études de cas d'entreprises, simulations d'entretiens de négociation en visioconférence, modèles de proposition technique et commerciale, de fiche de préparation de négociation, de tableau de bord, de matrice SWOT et de plan d'actions, support de cours avec quiz et cas pratiques corrigés, assistance pédagogique et technique par mail et téléphone. Fil rouge Hydralis Équipements (entreprise fictive, données inventées). Émargement électronique par demi-journée et relevé des temps de connexion.",
  publicVise:
    "Toute personne qui vise un emploi de technico-commercial : salariés, demandeurs d'emploi, personnes en reconversion. Formation accessible aux personnes en situation de handicap après échange avec le référent handicap (adaptation des supports, du rythme et des outils de visioconférence).",
  delaiAcces: "14 jours après validation de la préinscription et réception du dossier complet",
  dateDebut: "2027-03-22",
  dateFin: "2027-04-02",
  lieu: "Google Meet / Zoom",
  nombreParticipants: "1",
  formateur: "",
  signaturesParDemiJournee: true,
};

/** Compétences du bloc RNCP39063BC02 (intitulés de la fiche France compétences). */
export const NTCB2_COMPETENCES = [
  "BC02-1 – Représenter l'entreprise et valoriser son image",
  "BC02-2 – Concevoir une proposition technique et commerciale",
  "BC02-3 – Négocier une solution technique et commerciale",
  "BC02-4 – Réaliser le bilan, ajuster son activité commerciale et rendre compte",
  "BC02-5 – Optimiser la gestion de la relation client",
];

// ---------------------------------------------------------------------------
// Analyse des besoins (pack contenu)
// ---------------------------------------------------------------------------
const BESOINS_LIST = [
  "Présenter son entreprise et son offre de façon claire, crédible et valorisante, y compris en visioconférence.",
  "Conduire un entretien de découverte structuré et identifier le besoin réel et le centre de décision du client.",
  "Rédiger un cahier des charges puis une proposition technique et commerciale chiffrée et convaincante.",
  "Calculer une marge, un taux de marge, un taux de marque, un prix plancher, un coût global et un retour sur investissement.",
  "Préparer une négociation : objectifs, solution de repli, concessions et contreparties.",
  "Traiter les objections, défendre son prix et négocier les conditions (délais de paiement, garanties, délais).",
  "Conclure et formaliser l'accord dans le respect du droit des contrats et des conditions générales de vente.",
  "Faire le bilan de son activité, analyser les écarts, construire une matrice SWOT et rendre compte à sa hiérarchie.",
  "Utiliser un CRM, mesurer la satisfaction, traiter les réclamations et fidéliser les clients.",
  "Se préparer aux épreuves du bloc 2 : mise en situation professionnelle, entretien technique et questionnement sur productions.",
];

const SYNTHESE_HTML = `
<p>L'analyse des besoins (entretien préalable, questionnaire de positionnement, échange sur le projet professionnel) fait apparaître des profils variés : salariés commerciaux ou techniciens qui évoluent vers la vente, demandeurs d'emploi et personnes en reconversion qui visent un emploi de technico-commercial en vente de biens ou de services entre professionnels. Tous veulent valider le bloc 2 du titre professionnel Négociateur technico-commercial (RNCP39063). Trois besoins sont partagés par la quasi-totalité des bénéficiaires.</p>
<ul>
  <li><strong>Structurer la vente complexe (BC02-1, BC02-2)</strong> : présenter l'entreprise, découvrir le besoin réel, rédiger un cahier des charges puis une proposition technique et commerciale chiffrée ; les calculs de marge et de coût global sont la principale difficulté.</li>
  <li><strong>Négocier sans brader (BC02-3)</strong> : préparer une négociation, traiter les objections, défendre le prix, obtenir des contreparties et conclure en respectant le cadre juridique (offre, conditions générales de vente, délais de paiement).</li>
  <li><strong>Piloter et fidéliser (BC02-4, BC02-5)</strong> : suivre ses indicateurs, analyser ses écarts, construire une matrice SWOT, rendre compte, utiliser un CRM et mesurer la satisfaction des clients.</li>
</ul>
<p>Les bénéficiaires attendent des entraînements proches des épreuves du titre (proposition écrite, négociation orale, entretien technique sur une SWOT, diaporama sur la relation client) et des modèles réutilisables dans leur emploi.</p>`;

const ADAPTATIONS_HTML = `
<p><strong>Adaptations pédagogiques décidées à l'issue de l'analyse des besoins :</strong></p>
<ul>
  <li><strong>Fil rouge et transposition</strong> : chaque mise en situation est conduite sur le cas fictif Hydralis Équipements / Plastiques de l'Oise, puis transposée sur le secteur visé par le bénéficiaire (son entreprise ou son projet).</li>
  <li><strong>Alternance des évaluations</strong> : une mise en situation corrigée puis un QCM de 10 questions sur la même compétence, pour vérifier à la fois le savoir-faire et les connaissances.</li>
  <li><strong>Distanciel</strong> : test technique avant la session, supports envoyés la veille, pauses toutes les 90 minutes, négociations simulées en visioconférence enregistrées avec l'accord du bénéficiaire pour le débriefing, salles de sous-groupes pour les jeux de rôle.</li>
  <li><strong>Calculs commerciaux</strong> : fiche de formules et exercices progressifs pour les bénéficiaires peu à l'aise avec les pourcentages.</li>
  <li><strong>Accessibilité</strong> : référent handicap présenté au démarrage, supports numériques adaptables, sous-titres de la visioconférence, temps majoré pour les écrits.</li>
</ul>`;

/**
 * 10 mises en situation corrigées (grille + points). Numérotées « Exercice 1 » à « Exercice 10 » :
 * série 1 (exercices 1 à 5, une par compétence BC02-1 à BC02-5), série 2 (exercices 6 à 10).
 */
export const NTCB2_EXERCICES: AIContentExercise[] = [
  {
    titre: "Exercice 1 — BC02-1 : diagnostic de départ et présentation de l'entreprise",
    consigne:
      "Cas fictif : vous êtes Lucas MOREL, technico-commercial d'Hydralis Équipements (Villepinte, 64 salariés, air comprimé industriel : vente, installation, maintenance « Sérénité », télésurveillance « Hydralis Connect »). Vous avez un premier rendez-vous en visioconférence avec Plastiques de l'Oise (PLO, Creil, 110 salariés). 1. Faites le point sur votre expérience commerciale et technique : situations de vente déjà vécues, points forts, points à travailler (présentation, découverte, chiffrage, négociation, suivi des clients). 2. Rédigez la présentation d'Hydralis en deux minutes (qui, quoi, pour qui, preuves, différence avec la concurrence). 3. Listez les supports que vous préparez et les règles de votre image en visioconférence. 4. Indiquez deux règles de déontologie que vous appliquez face à un concurrent cité par le client. 5. Concluez par trois objectifs personnels pour la formation.",
    reponseAttendue:
      "1. Autodiagnostic concret et honnête : situations réelles ou proches (vente en magasin, conseil technique, relation client), forces et axes de progrès reliés aux cinq compétences du bloc.\n2. Pitch structuré : identité (distributeur-installateur, 64 salariés, Villepinte), offre (compresseurs à vitesse variable, sécheurs, réseaux, récupération de chaleur, maintenance, télésurveillance), cibles (PME et ETI industrielles d'Île-de-France et des Hauts-de-France), preuves (références fictives, astreinte 4 h, techniciens certifiés), différence (approche par le coût global et les économies d'énergie), question d'ouverture vers le client.\n3. Supports : plaquette, références, fiche produit, démonstration Hydralis Connect, carte de visite numérique ; image en visio : cadre neutre, lumière de face, son testé, tenue professionnelle, ponctualité, partage d'écran préparé, nom affiché.\n4. Pas de dénigrement du concurrent, loyauté et exactitude des informations (pas de promesse non tenable), confidentialité des informations d'autres clients.\n5. Objectifs mesurables reliés au bloc (par exemple : calculer un taux de marque sans erreur, conduire une négociation complète en visio, présenter une SWOT).\nGrille : autodiagnostic 4, pitch 6, supports et image 4, déontologie 3, objectifs 3.",
    points: 20,
  },
  {
    titre: "Exercice 2 — BC02-2 : analyser le besoin de Plastiques de l'Oise et rédiger le cahier des charges",
    consigne:
      "Compte rendu brut de l'entretien de découverte (fictif) : PLO a deux compresseurs à vitesse fixe de 2008 (2 × 30 kW), des fuites estimées à 25 % du débit, deux pannes l'été dernier avec arrêt d'une presse, une facture d'électricité en forte hausse. Claire NGUYEN (maintenance) veut de la fiabilité et moins d'interventions ; Thierry LAMBERT (achats) compare avec AirTech Distribution et veut « le meilleur prix » ; Olivier BRUNEAU (directeur général) décidera, il vise une baisse des coûts énergétiques et un projet présentable au comité RSE. Budget évoqué : 50 000 € HT, travaux souhaités en août. 1. Identifiez le centre de décision et le rôle de chaque interlocuteur. 2. Distinguez besoin exprimé, besoin réel et besoin latent. 3. Classez les motivations selon SONCAS pour chaque interlocuteur. 4. Rédigez cinq questions de découverte complémentaires (ouvertes, avec leur objectif). 5. Rédigez le cahier des charges fonctionnel (fonctions, critères, niveaux, flexibilité, contraintes).",
    reponseAttendue:
      "1. Utilisatrice et prescriptrice : Claire NGUYEN ; acheteur et filtre : Thierry LAMBERT ; décideur et financeur : Olivier BRUNEAU ; influenceurs possibles : comité RSE, opérateurs de production.\n2. Exprimé : remplacer les compresseurs ; réel : garantir l'air comprimé sans arrêt de production et réduire le coût d'exploitation (énergie, fuites, maintenance) ; latent : valoriser le projet en RSE (récupération de chaleur), suivre la consommation à distance.\n3. Claire NGUYEN : sécurité, confort ; Thierry LAMBERT : argent, sécurité (comparaison, garanties) ; Olivier BRUNEAU : argent, orgueil / image (projet RSE), nouveauté.\n4. Questions ouvertes avec objectif : profil de consommation par équipe, pression réellement nécessaire, qualité d'air exigée, coût d'un arrêt de presse par heure, critères de choix et poids de chacun, procédure et calendrier de décision, contraintes d'accès au local.\n5. Cahier des charges : fonctions (produire un débit adapté à la demande variable, sécher l'air, distribuer sans fuite, surveiller à distance, récupérer la chaleur), critères mesurables (pression, débit, point de rosée, consommation spécifique, disponibilité, délai d'intervention), niveaux et flexibilité, contraintes (budget environ 50 000 € HT, travaux en août, local, sécurité), validation écrite par le client.\nGrille : centre de décision 4, besoins 4, SONCAS 3, questions 4, cahier des charges 5.",
    points: 20,
  },
  {
    titre: "Exercice 3 — BC02-3 : préparer la négociation avec Plastiques de l'Oise",
    consigne:
      "La proposition d'Hydralis a été envoyée : compresseur 37 kW à vitesse variable 24 500 €, sécheur 3 900 €, réseau aluminium 11 800 €, installation et mise en service 6 200 € (soit 46 400 € HT), option récupération de chaleur 4 300 € HT, contrat Sérénité 2 950 € HT par an sur 3 ans ; conditions : acompte de 30 % à la commande, solde à 45 jours fin de mois. Le coût d'achat et de main-d'œuvre de l'ensemble (hors option et contrat) est de 32 480 € HT. Thierry LAMBERT annonce par mail une demande de 12 % de remise et un paiement à 90 jours. 1. Calculez la marge et le taux de marque de l'offre de base, puis le prix plancher si la direction exige un taux de marque d'au moins 25 %. 2. Fixez vos objectifs (idéal, réaliste, plancher) et votre MESORE, puis celle du client. 3. Construisez un tableau de 5 concessions possibles avec leur coût pour Hydralis et la contrepartie demandée. 4. Indiquez votre réponse de principe sur les 90 jours. 5. Rédigez le plan de l'entretien.",
    reponseAttendue:
      "1. Marge = 46 400 − 32 480 = 13 920 € HT ; taux de marque = 13 920 / 46 400 = 30 %. Prix plancher à 25 % de taux de marque : 32 480 / (1 − 0,25) = 43 306,67 € HT, soit une remise maximale d'environ 6,7 % (3 093 €) : la demande de 12 % (5 568 €) est hors zone.\n2. Idéal : 46 400 € + option + contrat ; réaliste : environ 45 000 € avec option ou contrat signé ; plancher : 43 307 €. MESORE Hydralis : autres affaires du pipeline, maintien du prix ; MESORE PLO : offre d'AirTech, réparation des anciens compresseurs (coûteuse, risquée).\n3. Concessions chiffrées contre contreparties : extension de garantie (coût faible) contre signature du contrat Sérénité 3 ans ; formation des opérateurs offerte contre référence client et visite de site ; remise de 3 % contre commande avant une date précise et acompte de 40 % ; étalement de la récupération de chaleur contre engagement ferme ; télésurveillance offerte un an contre contrat de maintenance.\n4. Refus argumenté des 90 jours : au-delà du plafond légal de 60 jours à compter de la date d'émission de la facture ou de 45 jours fin de mois (Code de commerce, article L441-10) ; proposition d'un échéancier légal (acompte, solde à 45 jours fin de mois).\n5. Plan : prise de contact, rappel du besoin validé, reformulation des enjeux, présentation de la valeur (coût global), traitement des objections, négociation par contreparties, récapitulatif, conclusion ou rendez-vous de conclusion avec le directeur général.\nGrille : calculs 6, objectifs et MESORE 4, concessions 4, délais de paiement 3, plan 3.",
    points: 20,
  },
  {
    titre: "Exercice 4 — BC02-4 : réaliser le bilan d'une affaire et rendre compte",
    consigne:
      "L'affaire PLO est signée (cas fictif) : 45 100 € HT pour l'installation (remise de 2,8 % contre commande avant le 30 avril et acompte de 40 %), contrat Sérénité 3 ans signé, option récupération de chaleur reportée. Données du trimestre de Lucas MOREL : objectif de chiffre d'affaires 180 000 € HT, réalisé 152 300 € HT ; 46 rendez-vous, 14 propositions, 6 commandes ; taux de marque moyen 27,4 % (objectif 28 %). 1. Faites le bilan de l'affaire PLO : ce qui a fonctionné, ce qui a coûté, enseignements. 2. Calculez le taux de réalisation de l'objectif, le taux de transformation des propositions en commandes, le panier moyen. 3. Analysez les écarts et leurs causes possibles. 4. Proposez trois actions correctives mesurables. 5. Rédigez le compte rendu d'activité adressé à Sandrine VIDAL, directrice commerciale (fictive), en 10 lignes.",
    reponseAttendue:
      "1. Bilan : besoin bien découvert, valeur démontrée par le coût global, concessions limitées et toujours contre contreparties, contrat de maintenance signé ; coût : remise de 1 300 € et délai de décision long ; enseignements : impliquer le directeur général plus tôt, préparer l'option RSE avec des chiffres.\n2. Taux de réalisation = 152 300 / 180 000 = 84,6 % ; transformation propositions / commandes = 6 / 14 = 42,9 % ; panier moyen = 152 300 / 6 = 25 383 € HT.\n3. Écart de 27 700 € : volume de propositions insuffisant (14 pour 46 rendez-vous, soit 30 %), cycle de vente long sur les grands projets, remises qui tirent le taux de marque sous l'objectif ; causes à vérifier dans le CRM (ciblage, qualification).\n4. Actions mesurables : 6 propositions de plus le trimestre suivant ; qualification systématique du budget et du décideur avant toute proposition ; remise moyenne ramenée sous 3 % avec un tableau de contreparties ; relance de l'option récupération de chaleur chez PLO à l'automne.\n5. Compte rendu factuel et chiffré : résultats, écarts, causes, actions, besoins (aide technique, argumentaire RSE), informations terrain sur la concurrence.\nGrille : bilan de l'affaire 4, indicateurs 5, analyse des écarts 4, actions 4, compte rendu 3.",
    points: 20,
  },
  {
    titre: "Exercice 5 — BC02-5 : traiter une réclamation et consolider la fidélité du client",
    consigne:
      "Trois mois après la mise en service (cas fictif), Claire NGUYEN envoie un mail mécontent : une alarme de point de rosée s'est déclenchée un samedi, le technicien d'astreinte est arrivé en 6 heures au lieu des 4 heures prévues par le contrat Sérénité, et elle « regrette d'avoir changé de fournisseur ». 1. Décrivez votre méthode de traitement de la réclamation, étape par étape, avec les délais. 2. Rédigez la réponse écrite à Claire NGUYEN (10 lignes). 3. Proposez un geste commercial proportionné et justifiez-le. 4. Indiquez comment vous tracez la réclamation dans le CRM et quelles données personnelles vous y enregistrez. 5. Proposez trois actions pour consolider l'expérience client de PLO et un indicateur pour chacune.",
    reponseAttendue:
      "1. Accuser réception le jour même, écouter et reformuler sans se justifier, vérifier les faits (journal d'astreinte, rapport Hydralis Connect), analyser la cause (technicien bloqué sur une autre intervention), proposer une solution et un geste, informer le SAV et la direction, rappeler le client pour vérifier sa satisfaction, clôturer dans le CRM.\n2. Réponse : remerciement, reconnaissance du manquement au délai contractuel de 4 heures, explication factuelle sans excuse vague, mesures correctives (second technicien d'astreinte le week-end), geste commercial, proposition d'un point téléphonique, signature.\n3. Geste proportionné et prévu par le contrat ou validé par la direction : par exemple une visite préventive supplémentaire offerte ou un avoir sur l'échéance annuelle ; pas de remise démesurée qui dévalorise l'offre.\n4. Fiche réclamation liée au compte PLO : date, motif, gravité, actions, délais, statut, satisfaction finale ; données personnelles limitées au nécessaire (nom, fonction, coordonnées professionnelles), sans commentaire subjectif, accès restreint (RGPD : minimisation).\n5. Revue de compte semestrielle (indicateur : réalisée oui / non), enquête de satisfaction après intervention (CSAT), suivi des délais d'astreinte (taux d'interventions sous 4 h), éventuellement NPS annuel.\nGrille : méthode 5, réponse écrite 5, geste 3, traçabilité et données 3, actions et indicateurs 4.",
    points: 20,
  },
  {
    titre: "Exercice 6 — BC02-2 : chiffrer et rédiger la proposition technique et commerciale",
    consigne:
      "Pour PLO (cas fictif), construisez la proposition technique et commerciale. Coûts d'achat HT : compresseur 37 kW à vitesse variable 17 900 €, sécheur 2 650 €, réseau aluminium 7 800 € ; main-d'œuvre d'installation et de mise en service 4 130 €. Prix de vente HT : 24 500 €, 3 900 €, 11 800 €, 6 200 €. Économie d'énergie estimée : 30 000 kWh par an (hypothèse : 0,18 € HT le kWh) ; fuites réparées : 4 000 € par an d'économie supplémentaire. 1. Calculez pour chaque ligne et pour le total la marge, le taux de marge et le taux de marque. 2. Calculez le montant TTC de l'offre. 3. Calculez l'économie annuelle et le temps de retour sur investissement de l'offre HT. 4. Rédigez le sommaire de la proposition. 5. Rédigez la page « conditions » (validité de l'offre, prix, délais, paiement, pénalités, garanties, conditions générales de vente).",
    reponseAttendue:
      "1. Compresseur : marge 6 600 €, taux de marge 36,9 %, taux de marque 26,9 % ; sécheur : 1 250 €, 47,2 %, 32,1 % ; réseau : 4 000 €, 51,3 %, 33,9 % ; installation : 2 070 €, 50,1 %, 33,4 % ; total : prix 46 400 €, coût 32 480 €, marge 13 920 €, taux de marge 42,9 %, taux de marque 30 %.\n2. TTC = 46 400 × 1,2 = 55 680 €.\n3. Économie = 30 000 × 0,18 + 4 000 = 9 400 € par an ; retour sur investissement = 46 400 / 9 400 ≈ 4,9 ans (hypothèses à présenter comme telles).\n4. Sommaire : contexte et enjeux de PLO, besoins validés (cahier des charges), solution technique et variantes, bénéfices chiffrés (coût global, économies, fiabilité, RSE), planning d'installation en août, offre financière, conditions, références et garanties, annexes techniques.\n5. Conditions : durée de validité de l'offre (par exemple 60 jours, Code civil art. 1116 : l'offre ne peut être rétractée avant l'expiration du délai fixé) ; prix fermes HT ; acompte et solde dans la limite légale (Code de commerce art. L441-10) ; pénalités de retard et indemnité forfaitaire de 40 € pour frais de recouvrement (art. D441-5) ; garanties ; renvoi aux conditions générales de vente jointes et acceptées (Code civil art. 1119 ; Code de commerce art. L441-1).\nGrille : calculs de marge 6, TTC 1, coût global 4, sommaire 4, conditions 5.",
    points: 20,
  },
  {
    titre: "Exercice 7 — BC02-3 : traiter les objections et négocier le prix et les délais de paiement",
    consigne:
      "Négociation simulée en visioconférence (cas fictif). Thierry LAMBERT formule six objections : « AirTech est 8 % moins cher », « vos délais d'installation sont trop longs », « on peut encore réparer nos vieux compresseurs », « je veux 10 % de remise », « je paie à 90 jours, c'est notre règle », « je dois en parler au directeur ». 1. Rappelez votre méthode de traitement des objections. 2. Rédigez votre réponse à chacune des six objections. 3. Indiquez les contreparties que vous demandez si vous accordez une concession. 4. Rédigez la conclusion de l'entretien.",
    reponseAttendue:
      "1. Accueillir sans contredire, questionner pour comprendre, reformuler, répondre avec un argument adapté et une preuve, vérifier l'accord.\n2. AirTech : comparer à périmètre égal (puissance, variation de vitesse, sécheur, réseau, garanties, astreinte), raisonner en coût global sur 5 ans ; délais : planning détaillé en août, pré-installation du réseau pour limiter l'arrêt ; réparation : coût des pannes, consommation, risque d'arrêt de presse, chiffres de l'audit ; 10 % : sous le prix plancher, concession possible seulement contre contrepartie et dans la zone d'accord ; 90 jours : impossible au-delà du plafond légal (60 jours à compter de la date d'émission de la facture ou 45 jours fin de mois, Code de commerce art. L441-10), proposition d'un échéancier ; directeur : proposer un rendez-vous à trois avec le directeur général, préparer une synthèse décisionnelle.\n3. Contreparties : signature du contrat de maintenance 3 ans, commande avant une date fixée, acompte plus élevé, accord pour une référence client, option récupération de chaleur commandée.\n4. Conclusion : récapitulatif des points d'accord, question de conclusion (alternative), prochaine étape datée (bon de commande ou rendez-vous de conclusion), mail de confirmation le jour même.\nGrille : méthode 3, réponses aux objections 9, contreparties 4, conclusion 4.",
    points: 20,
  },
  {
    titre: "Exercice 8 — BC02-3 : conclure et formaliser l'accord",
    consigne:
      "Olivier BRUNEAU, directeur général de PLO (fictif), donne son accord oral à 45 100 € HT avec le contrat Sérénité. Le service achats renvoie un bon de commande qui mentionne ses propres conditions générales d'achat (paiement à 60 jours fin de mois, pénalités de retard à la charge du seul fournisseur). 1. À quel moment le contrat est-il formé ? 2. Quelle règle s'applique si vos conditions générales de vente et ses conditions générales d'achat se contredisent ? 3. Le paiement à 60 jours fin de mois est-il possible ? 4. Comment faites-vous signer le bon de commande à distance avec une valeur juridique ? 5. Quelles informations transmettez-vous en interne après la signature, et à qui ?",
    reponseAttendue:
      "1. Le contrat est formé par la rencontre d'une offre et d'une acceptation (Code civil art. 1113) ; l'acceptation doit correspondre à l'offre ; une acceptation non conforme vaut nouvelle offre (art. 1118) : on sécurise par un écrit signé reprenant l'accord.\n2. En cas de discordance entre conditions générales, les clauses incompatibles sont sans effet (Code civil art. 1119) : on négocie et on écrit des conditions particulières sur les points sensibles (paiement, pénalités, garanties).\n3. 60 jours fin de mois dépasse le plafond légal : 60 jours à compter de la date d'émission de la facture, ou 45 jours fin de mois si c'est expressément stipulé (Code de commerce art. L441-10) ; on propose 45 jours fin de mois ou 60 jours date de facture.\n4. Signature électronique via une plateforme conforme au règlement eIDAS (UE n° 910/2014), qui a la même valeur que la signature manuscrite lorsqu'elle permet d'identifier le signataire et garantit le lien avec l'acte (Code civil art. 1366 et 1367) ; envoi d'une confirmation de commande.\n5. Transmission à l'administration des ventes (bon de commande, conditions, acompte), au bureau technique et au SAV (cahier des charges, planning d'août, accès au site, contrat Sérénité, astreinte), mise à jour du CRM (opportunité gagnée, montant, échéances), information de la directrice commerciale.\nGrille : formation du contrat 4, conditions générales 4, délais de paiement 4, signature électronique 4, transmission interne 4.",
    points: 20,
  },
  {
    titre: "Exercice 9 — BC02-4 : construire une matrice SWOT et ajuster son plan d'actions",
    consigne:
      "Préparation de l'entretien technique (cas fictif). Données sur le secteur de Lucas MOREL (Oise et Val-d'Oise) : 210 sites industriels ciblés, 38 clients actifs, part de marché estimée 12 % ; hausse du prix de l'électricité ; aides publiques à l'efficacité énergétique ; concurrent AirTech agressif sur les prix ; délais de livraison des compresseurs allongés ; savoir-faire reconnu en maintenance et télésurveillance ; une seule personne commerciale sur le secteur ; peu de notoriété dans l'agroalimentaire. 1. Construisez la matrice SWOT (forces, faiblesses, opportunités, menaces) en distinguant facteurs internes et externes. 2. Croisez la matrice pour en tirer quatre axes d'action. 3. Rédigez le plan d'actions du semestre (action, cible, échéance, indicateur). 4. Préparez trois questions probables du jury et vos réponses.",
    reponseAttendue:
      "1. Forces (internes) : maintenance et astreinte, télésurveillance, approche coût global, 38 clients actifs ; faiblesses (internes) : une seule personne commerciale, faible notoriété en agroalimentaire, délais de livraison ; opportunités (externes) : hausse du prix de l'énergie, aides à l'efficacité énergétique, obligations RSE des clients ; menaces (externes) : concurrent agressif sur les prix, tensions d'approvisionnement, ralentissement de l'investissement industriel.\n2. Forces × opportunités : campagne d'audits énergétiques ; forces × menaces : vendre le coût global et le contrat de maintenance plutôt que le prix ; faiblesses × opportunités : partenariat ou prescription (bureaux d'études) pour l'agroalimentaire ; faiblesses × menaces : stock tampon des modèles les plus vendus, priorisation des comptes A.\n3. Plan : 20 audits gratuits d'ici juin (indicateur : audits réalisés, propositions issues) ; 10 visites agroalimentaire ; 12 contrats de maintenance signés ; tableau de bord mensuel.\n4. Questions du jury : comment avez-vous recueilli les données, quelle action prioritaire et pourquoi, comment mesurez-vous l'efficacité ; réponses argumentées et chiffrées.\nGrille : SWOT 6, croisement 5, plan d'actions 5, préparation au questionnement 4.",
    points: 20,
  },
  {
    titre: "Exercice 10 — BC02-5 : optimiser la gestion de la relation client (diaporama)",
    consigne:
      "Données fictives d'Hydralis : 412 clients, dont 62 clients A (70 % du chiffre d'affaires) ; NPS calculé sur 120 réponses : 54 promoteurs, 40 passifs, 26 détracteurs ; 31 réclamations dans l'année, dont 18 sur les délais d'intervention ; 9 % des contrats de maintenance non renouvelés ; fiches CRM incomplètes (40 % sans interlocuteur à jour). 1. Calculez le NPS et interprétez-le. 2. Faites le diagnostic de la relation client (forces, irritants, risques). 3. Proposez cinq actions d'optimisation chiffrées (cible, coût estimé, indicateur). 4. Indiquez les règles de protection des données personnelles à respecter dans le CRM. 5. Rédigez le plan du diaporama de 10 diapositives présenté à l'épreuve.",
    reponseAttendue:
      "1. NPS = % promoteurs − % détracteurs = 45 % − 21,7 % = 23,3, soit environ + 23 : satisfaction correcte mais un client sur cinq est détracteur.\n2. Forces : expertise technique, contrats de maintenance ; irritants : délais d'intervention (58 % des réclamations), information du client ; risques : attrition des contrats (9 %), données CRM non fiables qui empêchent la personnalisation.\n3. Actions : astreinte renforcée le week-end (délai sous 4 h, indicateur taux d'interventions dans les délais) ; enquête de satisfaction après chaque intervention (CSAT) ; revue de compte annuelle pour les 62 clients A ; campagne de mise à jour du CRM (taux de fiches complètes) ; plan de renouvellement anticipé des contrats trois mois avant l'échéance (taux de renouvellement).\n4. RGPD : finalité définie, minimisation, exactitude des données, durée de conservation limitée (prospects : 3 ans au plus à compter du dernier contact, référentiel CNIL), information des personnes et droit d'opposition (art. 21), sécurité et habilitations ; prospection par courriel entre professionnels possible si elle est en rapport avec la profession, avec droit d'opposition (CPCE art. L34-5).\n5. Plan : contexte et enjeux ; état des lieux chiffré ; parcours client et irritants ; NPS et réclamations ; segmentation ABC ; cinq actions ; outils CRM ; données personnelles ; indicateurs de suivi ; conclusion et bénéfices attendus.\nGrille : NPS 3, diagnostic 4, actions chiffrées 6, RGPD 3, plan du diaporama 4.",
    points: 20,
  },
];

// ---------------------------------------------------------------------------
// QCM par compétence (10 questions chacun)
// Format lu par le générateur d'exercices : « 1) … A) …   B) …   C) …   D) … » + « 1-B  2-C … ».
// Aucune parenthèse fermante après A, B, C ou D dans les énoncés (le parseur s'en servirait).
// ---------------------------------------------------------------------------
type Q = [question: string, options: [string, string, string, string], correct: 0 | 1 | 2 | 3];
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

const QCM_BC02_1: Q[] = [
  ["Représenter l'entreprise auprès d'un client consiste d'abord à :", ["Parler surtout de soi", "Porter un discours fidèle à la politique commerciale et aux valeurs de l'entreprise", "Promettre ce que le client demande", "Critiquer la concurrence"], 1],
  ["Une présentation d'entreprise en deux minutes doit contenir :", ["Qui nous sommes, ce que nous apportons, pour qui, avec quelles preuves", "L'historique complet depuis la création", "La liste de tous les produits", "Les tarifs détaillés"], 0],
  ["Face à un client qui cite un concurrent, la bonne attitude est :", ["Dénigrer le concurrent", "Changer de sujet", "Ne jamais dénigrer et valoriser objectivement ses propres atouts", "Baisser immédiatement son prix"], 2],
  ["En visioconférence, l'image professionnelle passe notamment par :", ["Caméra coupée pour être plus à l'aise", "Un fond chargé pour montrer son bureau", "Une connexion depuis un lieu public", "Un cadre neutre, un son testé, une lumière de face et la ponctualité"], 3],
  ["Un cadeau d'affaires de valeur importante offert à un acheteur pour obtenir une commande :", ["Expose à un risque de corruption et est contraire à l'éthique commerciale", "Est une bonne pratique de fidélisation", "Est toujours autorisé entre entreprises", "Est obligatoire en fin d'année"], 0],
  ["La cohérence de l'image de l'entreprise suppose que :", ["Chaque commercial adapte librement le logo", "Les supports, le discours et le comportement transmettent les mêmes messages", "Seule la plaquette compte", "Le site internet suffit"], 1],
  ["Un argument de preuve crédible pour valoriser l'entreprise est :", ["« Nous sommes les meilleurs »", "« Faites-nous confiance »", "Une référence client vérifiable avec un résultat chiffré", "Un slogan publicitaire"], 2],
  ["Sur un réseau social professionnel, le technico-commercial :", ["Publie les tarifs négociés de ses clients", "Partage des informations confidentielles pour se faire remarquer", "Commente les difficultés de son employeur", "Publie des contenus utiles et conformes à la ligne de l'entreprise"], 3],
  ["La responsabilité sociétale de l'entreprise (RSE) peut valoriser l'image auprès d'un client industriel quand :", ["Elle est démontrée par des actions et des résultats concrets", "Elle est mentionnée sans preuve", "Elle remplace la qualité de service", "Elle permet d'augmenter les prix sans justification"], 0],
  ["Le titre professionnel Négociateur technico-commercial (RNCP39063) est délivré par :", ["L'organisme de formation", "Le ministère chargé de l'emploi, après évaluation par un jury habilité", "France Travail", "L'employeur"], 1],
];

const QCM_BC02_2: Q[] = [
  ["Le besoin réel d'un client se distingue du besoin exprimé parce qu'il :", ["Est toujours plus cher", "Est écrit dans le bon de commande", "Correspond à l'enjeu de fond que la solution doit satisfaire", "Est formulé par l'acheteur"], 2],
  ["Dans la méthode SONCAS, le « A » désigne la motivation :", ["Achat", "Argent", "Autorité", "Assurance"], 1],
  ["Une question ouverte :", ["Appelle une réponse développée", "Appelle oui ou non", "Propose deux choix", "Est interdite en découverte"], 0],
  ["Le cahier des charges fonctionnel décrit :", ["La marque du matériel imposé", "Le prix maximum seulement", "Les besoins à satisfaire, avec des critères, des niveaux et leur flexibilité", "Les conditions générales de vente"], 2],
  ["Le taux de marque se calcule ainsi :", ["Marge / coût d'achat HT", "Prix de vente TTC / prix d'achat", "Coût d'achat / prix de vente HT", "Marge / prix de vente HT"], 3],
  ["Un produit acheté 800 € HT et vendu 1 000 € HT a un taux de marge de :", ["25 %", "20 %", "80 %", "125 %"], 0],
  ["Le coût global (TCO) d'un équipement comprend :", ["Le seul prix d'achat", "Le prix d'achat, l'installation, l'énergie, la maintenance et la fin de vie", "La TVA uniquement", "Le coût de la visite commerciale"], 1],
  ["Un investissement de 46 400 € HT qui fait économiser 9 400 € HT par an est remboursé en environ :", ["2 ans", "10 ans", "4,9 ans", "9,4 ans"], 2],
  ["Entre professionnels, les conditions générales de vente :", ["Sont secrètes", "N'ont aucune valeur", "Ne concernent que les particuliers", "Constituent le socle unique de la négociation commerciale (Code de commerce, art. L441-1)"], 3],
  ["Une offre assortie d'un délai de validité :", ["Ne peut pas être rétractée avant l'expiration de ce délai (Code civil, art. 1116)", "Peut être retirée à tout moment", "Engage le client dès réception", "N'a pas de valeur juridique"], 0],
];

const QCM_BC02_3: Q[] = [
  ["La MESORE, ou BATNA, est :", ["Le prix catalogue", "La meilleure solution de rechange si la négociation échoue", "La remise maximale", "Le plan de l'entretien"], 1],
  ["La règle d'or des concessions est :", ["Les accorder dès le début pour créer un bon climat", "Les accorder toutes en même temps", "Ne jamais accorder une concession sans contrepartie", "Les refuser toujours"], 2],
  ["La méthode CAP présente successivement :", ["Caractéristique, avantage, preuve", "Coût, achat, paiement", "Contact, accord, prise de congé", "Client, acheteur, prescripteur"], 0],
  ["Face à l'objection « c'est trop cher », la première étape est de :", ["Accorder une remise", "Mettre fin à l'entretien", "Comparer immédiatement avec la concurrence", "Accueillir l'objection et questionner : trop cher par rapport à quoi ?"], 3],
  ["Entre professionnels, le délai de paiement convenu ne peut pas dépasser :", ["90 jours à compter de la livraison", "60 jours à compter de la date d'émission de la facture, ou 45 jours fin de mois si c'est expressément stipulé", "120 jours", "30 jours fin de mois"], 1],
  ["Un signal d'achat est par exemple :", ["Le client demande les délais d'installation et les modalités de démarrage", "Le client regarde sa montre", "Le client répète « je vais réfléchir »", "Le client écourte l'entretien"], 0],
  ["Le contrat est formé :", ["À l'envoi du devis", "Au premier rendez-vous", "Par la rencontre d'une offre et d'une acceptation (Code civil, art. 1113)", "À la livraison seulement"], 2],
  ["Si les conditions générales de vente et les conditions générales d'achat se contredisent :", ["Celles de l'acheteur l'emportent toujours", "Celles du vendeur l'emportent toujours", "Le contrat est nul", "Les clauses incompatibles sont sans effet (Code civil, art. 1119)"], 3],
  ["La signature électronique d'un bon de commande :", ["A la même valeur que la signature manuscrite si elle identifie le signataire et garantit son lien avec l'acte", "N'a aucune valeur entre professionnels", "Doit être confirmée par courrier recommandé", "Est réservée aux contrats de plus de 100 000 €"], 0],
  ["Lorsque le décideur est absent de l'entretien, le technico-commercial :", ["Accorde une remise pour accélérer", "Obtient un rendez-vous de conclusion avec le décideur et prépare une synthèse", "Considère l'affaire perdue", "Envoie le bon de commande à l'acheteur sans suivi"], 1],
];

const QCM_BC02_4: Q[] = [
  ["Le taux de transformation des propositions se calcule ainsi :", ["Nombre de commandes / nombre de propositions", "Chiffre d'affaires / nombre de visites", "Nombre de visites / nombre de commandes", "Marge / chiffre d'affaires"], 0],
  ["Un objectif de 180 000 € réalisé à 152 300 € correspond à un taux de réalisation d'environ :", ["152 %", "84,6 %", "118 %", "27,7 %"], 1],
  ["Dans une matrice SWOT, les opportunités et les menaces sont :", ["Des facteurs internes à l'entreprise", "Les résultats du commercial", "Des facteurs externes, liés à l'environnement", "Les objectifs de l'année"], 2],
  ["Une faiblesse, dans une matrice SWOT, est par exemple :", ["La hausse du prix de l'énergie", "Une nouvelle réglementation", "Un concurrent agressif", "Une seule personne commerciale pour tout le secteur"], 3],
  ["Le panier moyen se calcule ainsi :", ["Chiffre d'affaires / nombre de commandes", "Nombre de clients / chiffre d'affaires", "Marge / nombre de visites", "Chiffre d'affaires / nombre de rendez-vous"], 0],
  ["L'analyse des écarts consiste à :", ["Recalculer l'objectif pour l'atteindre", "Comparer le réalisé à l'objectif, en chercher les causes et décider des actions", "Justifier ses résultats par le contexte", "Supprimer les indicateurs défavorables"], 1],
  ["Un compte rendu d'activité adressé à la direction commerciale doit être :", ["Long et littéraire", "Uniquement oral", "Factuel, chiffré, avec les écarts, leurs causes et les actions proposées", "Réservé aux bonnes nouvelles"], 2],
  ["Un pipeline commercial pondéré multiplie le montant de chaque opportunité par :", ["Le taux de TVA", "Le taux de marque", "Le nombre de visites", "Sa probabilité de signature"], 3],
  ["Un objectif d'action correctement formulé est :", ["Réaliser 6 propositions supplémentaires d'ici la fin du trimestre", "Faire mieux", "Travailler plus", "Être plus motivé"], 0],
  ["Lors de l'entretien technique du bloc 2, la matrice SWOT sert à :", ["Remplacer le tableau de bord", "Analyser une situation et justifier les ajustements de son activité commerciale", "Présenter les tarifs", "Rédiger les conditions générales de vente"], 1],
];

const QCM_BC02_5: Q[] = [
  ["Un CRM sert principalement à :", ["Facturer les clients", "Calculer la paie", "Centraliser l'historique et les interactions avec chaque client pour mieux le suivre", "Remplacer le contrat"], 2],
  ["Le NPS se calcule ainsi :", ["% de promoteurs − % de détracteurs", "Nombre de clients satisfaits / nombre de clients", "Moyenne des notes de 0 à 10", "% de passifs + % de promoteurs"], 0],
  ["Sur 100 réponses, 50 promoteurs, 30 passifs et 20 détracteurs donnent un NPS de :", ["+ 50", "+ 30", "+ 80", "+ 70"], 1],
  ["Face à une réclamation, la première étape est :", ["Contester les faits", "Proposer une remise immédiatement", "Transférer le client sans suivi", "Accuser réception, écouter et reformuler"], 3],
  ["La segmentation ABC classe les clients selon :", ["Leur poids dans le chiffre d'affaires ou la marge", "L'ordre alphabétique", "Leur ancienneté seulement", "Leur région"], 0],
  ["Selon le principe de minimisation du RGPD, un CRM ne contient que :", ["Toutes les informations disponibles sur les contacts", "Les données nécessaires à la finalité de la gestion commerciale", "Les opinions personnelles du commercial", "Les données de santé des interlocuteurs"], 1],
  ["Selon le référentiel de la CNIL sur la gestion commerciale, les données d'un prospect sont conservées au plus :", ["10 ans", "Sans limite", "3 ans à compter du dernier contact émanant du prospect", "1 mois"], 2],
  ["Entre professionnels, la prospection par courrier électronique est possible :", ["Seulement avec un consentement écrit", "Jamais", "Sans aucune condition", "Si le message est en rapport avec la profession de la personne, qui peut s'y opposer"], 3],
  ["Le taux d'attrition mesure :", ["La part des clients perdus sur une période", "La part des nouveaux clients", "La marge par client", "Le nombre de réclamations"], 0],
  ["Pour consolider l'expérience d'un client sous contrat de maintenance, une action efficace est :", ["Ne le contacter qu'à l'échéance du contrat", "Organiser une revue de compte régulière avec indicateurs de service", "Augmenter le prix sans explication", "Supprimer les enquêtes de satisfaction"], 1],
];

export const NTCB2_QCM_COMPETENCES: AIContentExercise[] = [
  qcmExercice("QCM BC02-1 — Représenter l'entreprise et valoriser son image", QCM_BC02_1),
  qcmExercice("QCM BC02-2 — Concevoir une proposition technique et commerciale", QCM_BC02_2),
  qcmExercice("QCM BC02-3 — Négocier une solution technique et commerciale", QCM_BC02_3),
  qcmExercice("QCM BC02-4 — Réaliser le bilan, ajuster son activité commerciale et rendre compte", QCM_BC02_4),
  qcmExercice("QCM BC02-5 — Optimiser la gestion de la relation client", QCM_BC02_5),
];

/**
 * Ordre volontaire : les évaluations ALTERNENT mise en situation et QCM (un fichier par jour de
 * formation lit les exercices dans cet ordre) : exercice 1, QCM BC02-1, exercice 2, QCM BC02-2,
 * exercice 3, QCM BC02-3, exercice 4, QCM BC02-4, exercice 5, QCM BC02-5, puis la seconde série
 * de mises en situation (exercices 6 à 10). Jamais que des QCM, jamais que des exercices.
 */
export const NTCB2_EXERCICES_COMPLETS: AIContentExercise[] = [
  ...NTCB2_EXERCICES.slice(0, 5).flatMap((ex, i) => [ex, NTCB2_QCM_COMPETENCES[i]]),
  ...NTCB2_EXERCICES.slice(5),
];

const RESSOURCES_SUPPORTS_HTML = `
<ul>
  <li><strong>Support de cours « Négocier une solution technique et commerciale et consolider l'expérience client – Bloc 2 du titre professionnel Négociateur technico-commercial »</strong> : un chapitre par partie du programme (modules 1 à 3), quiz et cas pratique corrigés pour chaque chapitre ; fil rouge Hydralis Équipements (entreprise fictive).</li>
  <li><strong>Cahier d'exercices</strong> : 10 mises en situation corrigées avec grille et points, alternées avec 5 QCM de 10 questions (un par compétence BC02-1 à BC02-5).</li>
  <li><strong>Modèles</strong> : fiche de découverte, cahier des charges, trame de proposition technique et commerciale, fiche de préparation de négociation, tableau des concessions et contreparties, compte rendu de visite et d'activité, matrice SWOT, plan d'actions, trame du diaporama sur la relation client.</li>
  <li><strong>Grille d'évaluation de l'évaluation finale</strong> par compétence et grille d'autoévaluation, alignées sur les épreuves du bloc 2.</li>
  <li><strong>Aide-mémoire</strong> : formules de calcul commercial (marge, taux de marge, taux de marque, coefficient, coût global, retour sur investissement, NPS), repères juridiques (offre et acceptation, conditions générales de vente, délais de paiement), glossaire.</li>
</ul>`;

const RESSOURCES_OUTILS_HTML = `
<ul>
  <li><strong>Classe virtuelle</strong> : Google Meet ou Zoom (lien envoyé avec la convocation), partage d'écran, salles de sous-groupes pour les jeux de rôle, conversation écrite pour les questions.</li>
  <li><strong>Plateforme e-learning de l'organisme</strong> : leçons, quiz, dépôt des travaux, corrigés.</li>
  <li><strong>Poste du bénéficiaire</strong> : ordinateur avec connexion internet stable, micro et caméra, tableur et traitement de texte pour les calculs et la proposition.</li>
  <li><strong>Démonstration d'un CRM</strong> (compte de démonstration avec données fictives) : fiche compte, opportunités, tâches, réclamations, tableaux de bord.</li>
  <li><strong>Émargement électronique</strong> par demi-journée et relevé des temps de connexion.</li>
</ul>`;

const RESSOURCES_COMPL_HTML = `
<ul>
  <li><strong>France compétences — fiche RNCP39063</strong> : <a href="https://www.francecompetences.fr/recherche/rncp/39063/">https://www.francecompetences.fr/recherche/rncp/39063/</a> — blocs de compétences et modalités d'évaluation du titre.</li>
  <li><strong>Légifrance — Code de commerce</strong> : <a href="https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000005634379/">https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000005634379/</a> — conditions générales de vente (L441-1), facture (L441-9), délais de paiement (L441-10), pratiques restrictives (L442-1).</li>
  <li><strong>Légifrance — Code civil</strong> : <a href="https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006070721/">https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006070721/</a> — négociations, offre et acceptation, conditions générales (articles 1112 à 1122).</li>
  <li><strong>Entreprendre.Service-Public.fr — délais de paiement entre entreprises</strong> : <a href="https://entreprendre.service-public.fr/vosdroits/F23211">https://entreprendre.service-public.fr/vosdroits/F23211</a>.</li>
  <li><strong>CNIL — la prospection commerciale par courrier électronique</strong> : <a href="https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique">https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique</a>.</li>
  <li><strong>France Travail — fiche métier « Relation technico-commerciale » (ROME D1407)</strong> : <a href="https://candidat.francetravail.fr/metierscope/fiche-metier/D1407">https://candidat.francetravail.fr/metierscope/fiche-metier/D1407</a>.</li>
</ul>`;

const NTCB2_VIDEOS = [
  { title: "Se présenter et présenter son entreprise en deux minutes", description: "Construire un pitch commercial clair et crédible.", url: "https://www.youtube.com/results?search_query=pitch+commercial+pr%C3%A9senter+son+entreprise+B2B" },
  { title: "Conduire un entretien de découverte en B2B", description: "Questionnement en entonnoir, écoute active, reformulation.", url: "https://www.youtube.com/results?search_query=entretien+de+d%C3%A9couverte+commercial+B2B+questionnement" },
  { title: "La méthode SONCAS", description: "Identifier les motivations d'achat de chaque interlocuteur.", url: "https://www.youtube.com/results?search_query=m%C3%A9thode+SONCAS+vente" },
  { title: "Taux de marge et taux de marque", description: "Les calculs commerciaux indispensables, avec exemples.", url: "https://www.youtube.com/results?search_query=taux+de+marge+taux+de+marque+calcul" },
  { title: "Rédiger une proposition commerciale", description: "Structure d'une proposition technique et commerciale convaincante.", url: "https://www.youtube.com/results?search_query=r%C3%A9diger+une+proposition+commerciale+B2B" },
  { title: "Préparer une négociation commerciale", description: "Objectifs, solution de repli, concessions et contreparties.", url: "https://www.youtube.com/results?search_query=pr%C3%A9parer+une+n%C3%A9gociation+commerciale+BATNA" },
  { title: "Traiter les objections clients", description: "Accueillir, questionner, reformuler, répondre, vérifier.", url: "https://www.youtube.com/results?search_query=traitement+des+objections+vente" },
  { title: "Défendre son prix en négociation", description: "Éviter la remise réflexe et vendre la valeur.", url: "https://www.youtube.com/results?search_query=d%C3%A9fendre+son+prix+n%C3%A9gociation+commerciale" },
  { title: "Construire une matrice SWOT", description: "Facteurs internes et externes, croisement et plan d'actions.", url: "https://www.youtube.com/results?search_query=matrice+SWOT+m%C3%A9thode" },
  { title: "Mesurer la satisfaction client avec le NPS", description: "Calcul, interprétation et actions.", url: "https://www.youtube.com/results?search_query=NPS+net+promoter+score+calcul" },
];

export const NTCB2_CONTENT_PACK: AIContentPack = {
  besoins: {
    besoinsList: BESOINS_LIST,
    syntheseHtml: SYNTHESE_HTML,
    adaptationsHtml: ADAPTATIONS_HTML,
  },
  chapters: [],
  exercises: NTCB2_EXERCICES_COMPLETS,
  ressources: {
    supportsHtml: RESSOURCES_SUPPORTS_HTML,
    outilsHtml: RESSOURCES_OUTILS_HTML,
    ressourcesComplHtml: RESSOURCES_COMPL_HTML,
    videos: NTCB2_VIDEOS,
  },
};

// ---------------------------------------------------------------------------
// Pack évaluation — QCM de positionnement début / fin
// ---------------------------------------------------------------------------
export const NTCB2_QCM_DEBUT: AIQCMQuestion[] = [
  { question: "Un technico-commercial vend surtout :", options: ["Des solutions techniques adaptées aux besoins de clients professionnels", "Des produits de grande consommation en magasin", "Uniquement des services financiers", "Des produits sans conseil"], correctIndex: 0 },
  { question: "Avant de proposer une solution, il faut d'abord :", options: ["Annoncer le prix", "Découvrir et comprendre le besoin du client", "Envoyer la plaquette", "Accorder une remise"], correctIndex: 1 },
  { question: "Une question ouverte commence par exemple par :", options: ["« Est-ce que… ? »", "« Préférez-vous A ou B ? »", "« Comment… ? »", "« Vous êtes d'accord ? »"], correctIndex: 2 },
  { question: "Un produit acheté 100 € HT et vendu 150 € HT dégage une marge de :", options: ["150 €", "100 €", "33 %", "50 €"], correctIndex: 3 },
  { question: "Une proposition commerciale contient notamment :", options: ["La solution, le prix et les conditions", "Uniquement le logo de l'entreprise", "Les données personnelles des concurrents", "Le salaire du commercial"], correctIndex: 0 },
  { question: "Accorder une remise sans rien demander en échange :", options: ["Est la meilleure façon de conclure", "Réduit la marge sans contrepartie et affaiblit la position de négociation", "Est obligatoire", "Augmente le prix"], correctIndex: 1 },
  { question: "Une objection du client :", options: ["Signifie toujours un refus définitif", "Doit être ignorée", "Est souvent une demande d'information ou de garantie à traiter", "Met fin à l'entretien"], correctIndex: 2 },
  { question: "Rendre compte de son activité à sa hiérarchie sert à :", options: ["Se justifier", "Occuper le temps", "Remplacer le CRM", "Partager les résultats, les écarts et les actions prévues"], correctIndex: 3 },
  { question: "Un CRM est :", options: ["Un logiciel de gestion de la relation client", "Un contrat de maintenance", "Une norme comptable", "Un type de facture"], correctIndex: 0 },
  { question: "Le fichier des clients d'une entreprise contient des noms et des coordonnées : il est soumis :", options: ["À aucune règle", "Au RGPD, qui protège les données personnelles", "Au seul code de la route", "Au droit d'auteur uniquement"], correctIndex: 1 },
];

export const NTCB2_QCM_FIN: AIQCMQuestion[] = [
  { question: "Dans le centre de décision d'un client industriel, la personne qui signe et finance est :", options: ["Le décideur", "L'utilisateur", "Le prescripteur", "L'influenceur"], correctIndex: 0 },
  { question: "Un produit acheté 32 480 € HT et vendu 46 400 € HT a un taux de marque de :", options: ["42,9 %", "30 %", "13,9 %", "70 %"], correctIndex: 1 },
  { question: "Le prix plancher qui garantit un taux de marque de 25 % sur un coût de 32 480 € HT est d'environ :", options: ["40 600 € HT", "32 480 € HT", "43 307 € HT", "48 720 € HT"], correctIndex: 2 },
  { question: "Une offre assortie d'un délai de validité de 60 jours :", options: ["Peut être retirée le lendemain", "Engage le client", "Est nulle", "Ne peut pas être rétractée avant l'expiration du délai"], correctIndex: 3 },
  { question: "Un acheteur exige un paiement à 90 jours après facture : vous répondez que :", options: ["Le plafond légal est de 60 jours à compter de la date d'émission de la facture, ou 45 jours fin de mois si c'est expressément convenu", "C'est possible si le client est important", "Le délai est libre entre professionnels", "Le délai légal est de 120 jours"], correctIndex: 0 },
  { question: "Face à « votre concurrent est 8 % moins cher », la meilleure réponse commence par :", options: ["Accorder 8 % de remise", "Questionner pour comparer à périmètre égal, puis raisonner en coût global", "Critiquer le concurrent", "Mettre fin à la négociation"], correctIndex: 1 },
  { question: "Si les conditions générales de vente et d'achat se contredisent, les clauses incompatibles :", options: ["Sont celles du vendeur", "Sont celles de l'acheteur", "Sont sans effet", "Rendent le contrat nul"], correctIndex: 2 },
  { question: "Dans une matrice SWOT, « la hausse du prix de l'énergie qui pousse les industriels à investir » est :", options: ["Une force", "Une faiblesse", "Une menace", "Une opportunité"], correctIndex: 3 },
  { question: "Sur 120 réponses, 54 promoteurs et 26 détracteurs donnent un NPS d'environ :", options: ["+ 23", "+ 45", "+ 67", "− 23"], correctIndex: 0 },
  { question: "Après la signature, le technico-commercial :", options: ["Passe à un autre client sans transmettre d'information", "Transmet le dossier à l'administration des ventes et au service technique et met à jour le CRM", "Attend la réclamation du client", "Renégocie le prix"], correctIndex: 1 },
];

export const NTCB2_EVAL_PACK: AIEvalPack = {
  qcmDebut: NTCB2_QCM_DEBUT,
  qcmFin: NTCB2_QCM_FIN,
  exerciceIntermediaire: {
    titre: "Cas pratique intermédiaire (jour 6) — négociation simulée en visioconférence avec Boulangerie industrielle de Mareuil",
    contexte:
      "Cas fictif. Boulangerie industrielle de Mareuil (80 salariés) doit remplacer un compresseur à pistons bruyant qui alimente ses lignes de conditionnement. Hydralis Équipements a proposé un compresseur à vis 22 kW à vitesse variable, un sécheur et un contrat de maintenance pour 27 600 € HT (coût de revient 19 870 € HT). La responsable des achats, qui a reçu une offre concurrente à 25 900 € HT, demande 8 % de remise, une installation en 2 semaines et un paiement à 75 jours. La négociation est simulée en visioconférence avec la formatrice dans le rôle de l'acheteuse.",
    questions: [
      { question: "Quels objectifs (idéal, réaliste, plancher) et quelle solution de repli fixez-vous avant l'entretien ? Calculez le taux de marque de l'offre et le prix plancher à 25 % de taux de marque.", reponseAttendue: "Taux de marque = (27 600 − 19 870) / 27 600 = 28 % ; prix plancher = 19 870 / 0,75 = 26 493 € HT ; idéal 27 600 €, réaliste environ 27 000 € avec contrat signé, plancher 26 493 € ; solution de repli : autres affaires en cours, pas de vente à perte ; 8 % de remise (25 392 €) est sous le plancher.", points: 5 },
      { question: "Comment traitez-vous l'objection « l'offre concurrente est à 25 900 € » ?", reponseAttendue: "Accueillir, questionner (contenu exact de l'offre concurrente : puissance, vitesse variable, sécheur, maintenance, délais d'intervention), reformuler, répondre par la comparaison à périmètre égal et le coût global (énergie, maintenance, bruit), vérifier l'accord ; pas de remise réflexe.", points: 5 },
      { question: "Quelles concessions proposez-vous, contre quelles contreparties, et que répondez-vous sur les 75 jours ?", reponseAttendue: "Concessions limitées et chiffrées contre contreparties : remise de 2 à 3 % contre commande ferme avant une date et contrat de maintenance 3 ans, installation accélérée contre acompte ; 75 jours après facture dépasse le plafond légal de 60 jours à compter de la date d'émission de la facture (ou 45 jours fin de mois si c'est convenu), Code de commerce art. L441-10 : refus argumenté et échéancier légal.", points: 5 },
      { question: "Comment concluez-vous et formalisez-vous l'accord ?", reponseAttendue: "Récapitulatif des points d'accord, question de conclusion, bon de commande signé (signature électronique possible), conditions générales de vente jointes et acceptées, confirmation écrite le jour même, transmission à l'administration des ventes et au service technique, mise à jour du CRM.", points: 5 },
    ],
  },
  evaluationFinale: {
    titre: "Évaluation finale interne (jour 9) — cas Laboratoires Vexin Pharma : proposition, négociation, SWOT et relation client, puis QCM de fin",
    exercices: [
      {
        titre: "Partie 1 — Analyse du besoin et proposition technique et commerciale écrite (BC02-1, BC02-2)",
        consigne: "À partir du dossier fictif Laboratoires Vexin Pharma (air comprimé sec et sans huile pour une salle de conditionnement, budget, contraintes de qualité et de délai), présentez Hydralis en deux minutes, identifiez le centre de décision et les besoins, puis rédigez la proposition technique et commerciale : solution, chiffrage (marge, taux de marque, prix TTC), coût global, conditions (validité, paiement, pénalités, garanties, conditions générales de vente).",
        reponseAttendue: "Présentation crédible et adaptée ; centre de décision et besoins exprimé, réel et latent identifiés ; solution conforme au cahier des charges (compresseur sans huile, sécheur, qualité d'air) ; calculs justes et vérifiables ; coût global et retour sur investissement argumentés ; conditions conformes (délai de validité de l'offre, plafonds de paiement de l'article L441-10 du Code de commerce, indemnité de 40 €, conditions générales de vente). Grille : présentation 3, analyse du besoin 5, solution 4, chiffrage 5, conditions 3.",
        points: 20,
      },
      {
        titre: "Partie 2 — Négociation orale simulée en visioconférence (BC02-3)",
        consigne: "Conduisez la négociation avec la formatrice dans le rôle de l'acheteuse (20 minutes) : objections sur le prix, la concurrence et le délai, demande de remise et de délai de paiement hors plafond légal ; concluez par un bon de commande ou un rendez-vous de conclusion daté.",
        reponseAttendue: "Plan d'entretien respecté ; écoute et reformulation ; objections traitées avec la méthode et des preuves ; aucune concession sans contrepartie, prix plancher respecté ; refus argumenté d'un délai de paiement illégal ; conclusion claire et formalisation (acceptation de l'offre, conditions générales, signature électronique) ; posture et communication adaptées à la visioconférence. Grille : préparation 4, argumentation 4, objections 4, concessions 4, conclusion 4.",
        points: 20,
      },
      {
        titre: "Partie 3 — Bilan, matrice SWOT et compte rendu (BC02-4)",
        consigne: "À partir des indicateurs fictifs du trimestre fournis, calculez le taux de réalisation, le taux de transformation et le panier moyen, présentez la matrice SWOT de votre secteur (10 minutes) puis répondez aux questions de la formatrice ; terminez par trois actions correctives mesurables.",
        reponseAttendue: "Indicateurs justes ; écarts analysés avec leurs causes ; SWOT distinguant facteurs internes et externes, croisée en axes d'action ; plan d'actions daté et mesurable ; réponses argumentées et chiffrées. Grille : indicateurs 5, SWOT 6, plan d'actions 5, échange 4.",
        points: 20,
      },
      {
        titre: "Partie 4 — Production sur l'optimisation de la relation client (BC02-5)",
        consigne: "Présentez en 10 minutes le diaporama préparé sur l'optimisation de la gestion de la relation client d'Hydralis (diagnostic, NPS, réclamations, segmentation, actions, CRM, données personnelles), puis répondez aux questions.",
        reponseAttendue: "Diagnostic chiffré (NPS calculé juste, irritants, attrition), actions de fidélisation chiffrées avec indicateurs, usage pertinent du CRM, règles RGPD exactes (minimisation, durée de conservation, droit d'opposition), présentation claire et argumentée. Grille : diagnostic 5, actions 6, CRM et données 4, présentation 5.",
        points: 20,
      },
      {
        titre: "Partie 5 — QCM de fin (BC02-1 à BC02-5)",
        consigne: "Répondez au QCM de fin de 10 questions couvrant les cinq compétences du bloc.",
        reponseAttendue: "Correction automatique ; seuil d'acquisition : 7 bonnes réponses sur 10. Les erreurs sont reprises au bilan individuel et dans le plan d'action.",
        points: 20,
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// Pack veille — textes et sources réels uniquement
// ---------------------------------------------------------------------------
export const NTCB2_VEILLE_PACK: AIVeillePack = {
  reglementaire: [
    {
      lien: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000005634379/",
      titreLien: "Légifrance — Code de commerce (article L441-10)",
      titre: "Délais de paiement entre professionnels : 60 jours à compter de la date d'émission de la facture, ou 45 jours fin de mois si c'est expressément stipulé",
      date: "Septembre 2026",
      commentaire: "À défaut de convention, le délai est de 30 jours après la réception des marchandises ou l'exécution de la prestation ; le délai convenu ne peut dépasser 60 jours à compter de la date d'émission de la facture, ou 45 jours fin de mois par dérogation ; les pénalités de retard et l'indemnité forfaitaire pour frais de recouvrement (40 €, article D441-5) figurent dans les conditions de règlement. Le non-respect expose à une amende administrative (article L441-16).",
      exploitation: "Preuve : fiche de veille datée archivée au dossier Qualiopi. Action : mise à jour de l'exercice 3, de l'exercice 7, du QCM BC02-3 et de la page « conditions » du modèle de proposition.",
    },
    {
      lien: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000005634379/",
      titreLien: "Légifrance — Code de commerce (article L441-1)",
      titre: "Conditions générales de vente : socle unique de la négociation commerciale entre professionnels",
      date: "Août 2026",
      commentaire: "Les conditions générales de vente comprennent les conditions de vente, le barème des prix unitaires, les réductions de prix et les conditions de règlement ; elles sont communiquées à tout acheteur professionnel qui en fait la demande et constituent le socle unique de la négociation commerciale.",
      exploitation: "Preuve : note de veille datée. Action : actualisation du chapitre 3 du support (proposition et conditions) et de l'exercice 6.",
    },
    {
      lien: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006070721/",
      titreLien: "Légifrance — Code civil (articles 1112 et suivants)",
      titre: "Négociations, offre et acceptation, conditions générales : articles 1112, 1112-1, 1113 à 1122 du Code civil",
      date: "Juin 2026",
      commentaire: "Liberté et bonne foi des négociations précontractuelles (art. 1112), devoir d'information (art. 1112-1), formation du contrat par la rencontre d'une offre et d'une acceptation (art. 1113), offre à délai non rétractable avant son terme (art. 1116), clauses incompatibles des conditions générales sans effet (art. 1119).",
      exploitation: "Preuve : extrait archivé. Action : mise à jour de l'exercice 8 (formaliser l'accord) et du chapitre 5 du support.",
    },
    {
      lien: "https://www.impots.gouv.fr/professionnel/je-passe-la-facturation-electronique",
      titreLien: "impots.gouv.fr — facturation électronique",
      titre: "Facturation électronique entre entreprises : réception obligatoire depuis le 1er septembre 2026, émission obligatoire pour les PME et microentreprises au 1er septembre 2027",
      date: "Septembre 2026",
      commentaire: "Toutes les entreprises assujetties à la TVA doivent pouvoir recevoir des factures électroniques depuis le 1er septembre 2026 ; les grandes entreprises et les ETI émettent leurs factures sous forme électronique depuis cette date, les PME et microentreprises à partir du 1er septembre 2027, par l'intermédiaire de plateformes agréées.",
      exploitation: "Preuve : note de veille datée. Action : ajout d'un encadré sur la facture électronique dans le chapitre 3 et dans la transmission à l'administration des ventes (exercice 8).",
    },
    {
      lien: "https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique",
      titreLien: "CNIL — la prospection commerciale par courrier électronique",
      titre: "Données des clients et des prospects : minimisation, durées de conservation, droit d'opposition",
      date: "Juillet 2026",
      commentaire: "Le RGPD (règlement (UE) 2016/679, articles 5, 6 et 21) et le référentiel de la CNIL relatif à la gestion commerciale encadrent les fichiers clients et le CRM : données nécessaires uniquement, conservation des données des prospects 3 ans au plus à compter du dernier contact émanant du prospect, information et droit d'opposition ; la prospection par courrier électronique entre professionnels est possible si elle est en rapport avec la profession de la personne (article L34-5 du Code des postes et des communications électroniques).",
      exploitation: "Preuve : fiche mémo archivée. Action : mise à jour de l'exercice 5, de l'exercice 10 et du QCM BC02-5.",
    },
  ],
  metier: [
    {
      lien: "https://www.francecompetences.fr/recherche/rncp/39063/",
      titreLien: "France compétences — fiche RNCP39063",
      titre: "Titre professionnel Négociateur technico-commercial : bloc 2 et modalités d'évaluation",
      date: "Octobre 2026",
      commentaire: "Vérification de l'intitulé du bloc RNCP39063BC02 « Négocier une solution technique et commerciale et consolider l'expérience client », de ses cinq compétences et de ses modalités d'évaluation (mise en situation professionnelle, entretien technique sur une matrice SWOT, questionnement à partir de productions).",
      exploitation: "Preuve : capture datée de la fiche. Action : alignement des objectifs, de la grille de l'évaluation finale et des QCM BC02-1 à BC02-5.",
    },
    {
      lien: "https://travail-emploi.gouv.fr/titres-professionnels",
      titreLien: "Ministère du Travail — les titres professionnels",
      titre: "Organisation des sessions de validation des titres professionnels et des certificats de compétences professionnelles",
      date: "Août 2026",
      commentaire: "Les titres professionnels sont délivrés par le ministère chargé de l'emploi ; ils sont accessibles par blocs, chaque bloc validé étant acquis. Repères utilisés pour présenter le parcours et les épreuves aux bénéficiaires.",
      exploitation: "Preuve : note de veille. Action : mise à jour du chapitre 1 du support (le bloc 2 et ses épreuves).",
    },
    {
      lien: "https://candidat.francetravail.fr/metierscope/fiche-metier/D1407",
      titreLien: "France Travail — fiche métier ROME D1407",
      titre: "Relation technico-commerciale : compétences et offres d'emploi",
      date: "Juillet 2026",
      commentaire: "Relevé des compétences demandées dans les offres de technico-commercial : vente de solutions techniques en B2B, chiffrage, négociation, suivi des clients et maîtrise d'un CRM.",
      exploitation: "Preuve : extraction datée. Action : ajustement des profils du questionnaire de besoins et des exemples sectoriels du support.",
    },
    {
      lien: "https://www.apec.fr/",
      titreLien: "Apec",
      titre: "Fonctions commerciales B2B : tendances de recrutement des commerciaux et ingénieurs d'affaires",
      date: "Juin 2026",
      commentaire: "Études et fiches sur les fonctions commerciales : la capacité à vendre la valeur (coût global, retour sur investissement) et la relation client dans la durée sont citées parmi les attentes des recruteurs.",
      exploitation: "Preuve : note de veille. Action : renforcement de la séquence sur le coût global (chapitre 3) et de l'exercice 6.",
    },
  ],
  technologique: [
    {
      lien: "https://www.cnil.fr/fr/les-durees-de-conservation-des-donnees",
      titreLien: "CNIL — les durées de conservation des données",
      titre: "CRM et données personnelles : paramétrer les durées de conservation et les habilitations",
      date: "Septembre 2026",
      commentaire: "Les CRM permettent de paramétrer des durées de conservation, des droits d'accès par profil et la traçabilité des actions ; ces fonctions sont présentées pendant la démonstration du jour 8.",
      exploitation: "Preuve : journal de veille. Action : mise à jour de la démonstration CRM et de l'exercice 10.",
    },
    {
      lien: "https://eur-lex.europa.eu/eli/reg/2014/910/oj",
      titreLien: "EUR-Lex — règlement (UE) n° 910/2014 (eIDAS)",
      titre: "Signature électronique des bons de commande et des contrats : signature simple, avancée et qualifiée",
      date: "Août 2026",
      commentaire: "Le règlement eIDAS fixe les niveaux de signature électronique ; en droit français, l'écrit et la signature électroniques ont la même force probante que sur papier lorsqu'ils permettent d'identifier le signataire et garantissent l'intégrité de l'acte (Code civil, articles 1366 et 1367).",
      exploitation: "Preuve : note de veille datée. Action : actualisation de l'exercice 8 et du chapitre 5 du support (signature à distance).",
    },
    {
      lien: "https://www.impots.gouv.fr/facturation-electronique-et-plateformes-agreees",
      titreLien: "impots.gouv.fr — plateformes agréées",
      titre: "Facture électronique : plateformes agréées et intégration avec le CRM et le logiciel de gestion",
      date: "Juillet 2026",
      commentaire: "Le passage à la facture électronique impose de choisir une plateforme agréée et de fiabiliser les données des clients (SIREN, adresse de facturation) dès la saisie de la commande ; le technico-commercial y contribue par la qualité des fiches clients.",
      exploitation: "Preuve : synthèse archivée. Action : ajout d'un point de contrôle « données de facturation » dans la check-list de transmission à l'administration des ventes.",
    },
    {
      lien: "https://www.ademe.fr/",
      titreLien: "ADEME — Agence de la transition écologique",
      titre: "Efficacité énergétique de l'industrie : diagnostics et aides, argument de valeur pour les solutions techniques",
      date: "Juin 2026",
      commentaire: "Les dispositifs d'accompagnement de la transition énergétique des entreprises renforcent l'argument du coût global dans la vente de solutions techniques économes en énergie (fil rouge : air comprimé industriel).",
      exploitation: "Preuve : note de veille. Action : mise à jour de l'argumentaire RSE du fil rouge (chapitres 3 et 4) et de l'exercice 9 (opportunités de la SWOT).",
    },
  ],
};

// ---------------------------------------------------------------------------
// Amorçage des caches (aucun appel réseau)
// ---------------------------------------------------------------------------
export function seedNTCB2AICaches(f: FormationInfo = FORMATION_NTCB2): void {
  try {
    setCachedContentPack(f, NTCB2_CONTENT_PACK);
    setCachedEvalPack(f, NTCB2_EVAL_PACK);
    setCachedVeillePack(f, NTCB2_VEILLE_PACK);
  } catch {
    /* stockage indisponible : ignoré */
  }
}
