/**
 * Preset complet « Élaborer une stratégie de prospection et la mettre en œuvre – Bloc 1 du titre
 * professionnel Négociateur technico-commercial (RNCP39063) » — action de formation (AF) de 35 h
 * réparties sur 3 semaines, à distance en classe virtuelle synchrone (Google Meet / Zoom), 2 000 €.
 * Bloc de compétences RNCP39063BC01 (certificateur : Ministère du Travail) :
 *  - C1 (BC01-1) Assurer une veille commerciale
 *  - C2 (BC01-2) Concevoir et organiser un plan d'actions commerciales
 *  - C3 (BC01-3) Prospecter un secteur défini
 *  - C4 (BC01-4) Analyser ses performances, élaborer et mettre en œuvre des actions correctives
 *
 * 100 % pré-rempli, AUCUN appel réseau / edge function IA :
 *  - AUCUN stagiaire pré-importé, formateur laissé vide (celui du dossier est conservé)
 *  - Pack contenu : analyse des besoins, 10 mises en situation corrigées (grille + points) et
 *    4 QCM de 10 questions (un par compétence), ALTERNÉS dans la liste des évaluations
 *    (jamais une suite de QCM seuls ni d'exercices seuls)
 *  - Pack évaluation : QCM de positionnement début / fin, cas pratique intermédiaire, évaluation
 *    finale interne proche de l'épreuve du bloc (étude de cas, tableau de bord, diaporama,
 *    simulation d'appel, entretien SWOT) avec grille par compétence
 *  - Pack veille (réglementaire / métier / technologique) : textes réels uniquement
 * Fil rouge : Valvéo Industrie, PME FICTIVE de pompes, vannes et filtration de l'eau de process
 * (Saint-Priest) ; toutes ses données sont inventées.
 *
 * AIGUILLAGE : le TP NTC complet (RNCP39063) sert de gabarit CFA à de nombreux dossiers et le bloc 2
 * a son propre contenu. Ce preset est choisi par l'INTITULÉ (`isNTCB1Formation`), avant toute règle
 * par code RNCP39063 : le TP complet et le bloc 2 ne sont jamais concernés.
 * Les réponses propres à chaque stagiaire sont dans `ntcBloc1Humanized.ts`.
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
export const FORMATION_NTCB1: FormationInfo = {
  intitule: "Élaborer une stratégie de prospection et la mettre en œuvre – Bloc 1 du titre professionnel Négociateur technico-commercial (RNCP39063)",
  codeRNCP: "RNCP39063",
  objectifs:
    "Action de formation préparant le bloc de compétences RNCP39063BC01 « Élaborer une stratégie de prospection et la mettre en œuvre » du titre professionnel Négociateur technico-commercial (niveau 5, Ministère du Travail).\nÀ l'issue de la formation, le bénéficiaire sera capable de :\n- Assurer une veille commerciale (BC01-1) : organiser un dispositif de veille sur son marché, ses clients et ses concurrents, analyser les informations et les synthétiser dans une matrice SWOT.\n- Concevoir et organiser un plan d'actions commerciales (BC01-2) : segmenter et cibler un secteur, fixer des objectifs chiffrés, choisir les actions et les canaux, construire le budget et le planning, organiser son secteur et présenter le plan en diaporama.\n- Prospecter un secteur défini (BC01-3) : constituer et qualifier un fichier dans le CRM dans le respect du RGPD, prospecter par téléphone, e-mail et réseaux sociaux professionnels et obtenir des rendez-vous qualifiés.\n- Analyser ses performances, élaborer et mettre en œuvre des actions correctives (BC01-4) : construire un tableau de bord, calculer et interpréter les indicateurs, analyser les écarts, proposer et suivre des actions correctives, rendre compte.",
  prerequis:
    "Pas de prérequis. Entretien et questionnaire de positionnement avant l'entrée en formation. Disposer d'un ordinateur avec connexion Internet, micro et caméra.",
  duree: "35 heures réparties sur 3 semaines",
  modalites: "distanciel",
  tarif: "2 000,00 €",
  programme:
    "Module 1 – Veille commerciale et plan d'actions commerciales (17 h) : surveiller son marché et ses concurrents, outils de veille, matrice SWOT, construire et organiser un plan d'actions commerciales.\nSemaine 1 — Classe virtuelle 1 (3 h 30) : accueil, test technique, présentation du bloc 1 et de ses épreuves, questionnaire de positionnement, le métier de négociateur technico-commercial, présentation du fil rouge Valvéo Industrie (entreprise fictive). Classe virtuelle 2 (3 h 30) : C1 types de veille, sources et outils, organiser un dispositif de veille, fiche de veille. Classe virtuelle 3 (3 h 30) : C1 analyse du marché et des concurrents, matrice SWOT et SWOT croisée. Travail sur la plateforme (2 h) : quiz et mises en situation corrigées. Classe virtuelle 4 (3 h 30) : C2 diagnostic du portefeuille, segmentation, ciblage, objectifs SMART, entonnoir inversé ; choix des actions, budget, planning, organisation du secteur et des tournées, diaporama du plan d'actions.\nModule 2 – Prospecter un secteur et analyser ses performances (18 h) : organiser sa prospection, fichier et ciblage, prospection téléphonique et obtention de rendez-vous, tableau de bord, indicateurs de performance et actions correctives.\nSemaine 2 — Classe virtuelle 5 (3 h 30) : C3 fichier de prospection, qualification, CRM, cadre juridique de la prospection B2B (RGPD, loi Informatique et libertés, prospection électronique, démarchage téléphonique). Classe virtuelle 6 (3 h 30) : C3 canaux de prospection, e-mail de prospection, social selling, salons ; cas pratique intermédiaire. Classe virtuelle 7 (3 h 30) : C3 prospection téléphonique, barrage, accroche, découverte, objections, prise de rendez-vous ; simulations d'appels enregistrées et débriefées.\nSemaine 3 — Classe virtuelle 8 (3 h 30) : C4 indicateurs, tableau de bord de prospection, analyse des écarts. Classe virtuelle 9 (3 h 30) : C4 actions correctives, compte rendu à la hiérarchie. Travail sur la plateforme (1 h 30) : quiz et mises en situation corrigées.\nPréparation aux épreuves du bloc 1 : mise en situation professionnelle (tableau de bord, diaporama du plan d'actions, prospection téléphonique) et entretien technique sur une matrice SWOT. Classe virtuelle 10 (3 h 30) : évaluation finale interne proche de l'épreuve, bilan, questionnaire de satisfaction à chaud.",
  methodesEvaluation:
    "1. Questionnaire de positionnement à l'entrée (10 questions ouvertes + QCM de 10 questions).\n2. Quiz et exercices pratiques à la fin de chaque module : 10 mises en situation corrigées avec grille et points, alternées avec 4 QCM de 10 questions (un par compétence C1 à C4) ; cas pratique intermédiaire en semaine 2 ; test de positionnement de fin.\n3. Évaluation du bloc 1 selon le référentiel du titre (Ministère du Travail) : mise en situation professionnelle et entretien technique sur une matrice SWOT ; le bloc validé est acquis à vie. Évaluation finale interne préparatoire en fin de parcours (étude de cas, tableau de bord, diaporama du plan d'actions, simulation de prospection téléphonique, entretien sur une matrice SWOT) avec grille d'évaluation par compétence.\n4. Questionnaire de satisfaction à chaud et à froid ; attestation de fin de formation.",
  moyensPedagogiques:
    "Classe virtuelle (Google Meet / Zoom) animée par la formatrice, plateforme e-learning de l'organisme (leçons, quiz, dépôt des travaux), études de cas d'entreprises, simulations d'appels de prospection, modèles de tableau de bord et de plan d'actions, assistance pédagogique et technique par mail et téléphone. Support de cours numérique (7 chapitres avec quiz et cas pratiques corrigés), fil rouge Valvéo Industrie (entreprise fictive), salles de sous-groupes pour les jeux de rôle, émargement électronique par demi-journée et relevé des temps de connexion. Groupe de 1 à 8 personnes.",
  publicVise:
    "Toute personne qui vise un emploi de technico-commercial : salariés, demandeurs d'emploi, personnes en reconversion. Formation accessible aux personnes en situation de handicap après échange avec le référent handicap (adaptation des supports, du rythme et des outils de visioconférence).",
  delaiAcces: "14 jours après validation de la préinscription et réception du dossier complet",
  dateDebut: "2027-03-01",
  dateFin: "2027-03-19",
  lieu: "Google Meet / Zoom",
  nombreParticipants: "8",
  formateur: "",
};

// ---------------------------------------------------------------------------
// Analyse des besoins (pack contenu)
// ---------------------------------------------------------------------------
const BESOINS_LIST = [
  "Comprendre le métier de négociateur technico-commercial et ce qui est attendu aux épreuves du bloc 1.",
  "Organiser une veille commerciale régulière sur son marché, ses clients et ses concurrents sans y passer ses journées.",
  "Réaliser une matrice SWOT exploitable et savoir la défendre devant un jury.",
  "Construire un plan d'actions commerciales chiffré (objectifs, actions, budget, planning) et le présenter en 10 à 12 diapositives.",
  "Constituer et qualifier un fichier de prospection dans un CRM en respectant le RGPD.",
  "Oser décrocher le téléphone : passer le barrage, accrocher, traiter les objections et obtenir un rendez-vous.",
  "Rédiger des e-mails et des messages de prospection conformes et efficaces, utiliser les réseaux sociaux professionnels.",
  "Organiser son secteur, son agenda et ses tournées pour gagner du temps utile.",
  "Construire un tableau de bord de prospection, calculer les indicateurs et analyser les écarts.",
  "Proposer des actions correctives réalistes et rendre compte de son activité à sa hiérarchie.",
];

const SYNTHESE_HTML = `
<p>L'analyse des besoins conduite avec chaque stagiaire (entretien préalable, questionnaire de positionnement, échange sur le projet professionnel) fait apparaître un groupe aux profils variés : commerciaux sédentaires ou itinérants qui veulent faire reconnaître leurs compétences, techniciens et assistants commerciaux qui évoluent vers la vente, demandeurs d'emploi et personnes en reconversion qui visent un premier poste de technico-commercial. Tous partagent l'objectif de valider le bloc 1 du titre professionnel ; la plupart prospectent peu ou sans méthode. Trois besoins dominent.</p>
<ul>
  <li><strong>Structurer la démarche (C1, C2)</strong> : la veille est faite au fil de l'eau, sans sources ni fiche ; les objectifs commerciaux sont reçus sans être décomposés en actions ; peu de stagiaires ont déjà construit un plan d'actions chiffré ou une matrice SWOT.</li>
  <li><strong>Prospecter avec assurance et dans les règles (C3)</strong> : l'appel de prospection est redouté, les objections déstabilisent ; les fichiers sont tenus sous tableur, sans qualification ; les règles du RGPD et de la prospection électronique sont mal connues.</li>
  <li><strong>Mesurer et corriger (C4)</strong> : l'activité est rarement suivie par des indicateurs ; les écarts sont constatés sans être analysés ; le compte rendu à la hiérarchie est vécu comme une contrainte.</li>
</ul>
<p>Les employeurs attendent une prospection plus régulière, des rendez-vous mieux qualifiés et un reporting fiable ; les stagiaires demandent des modèles réutilisables (fiche de veille, trame de plan d'actions, script d'appel, tableau de bord) et un entraînement concret aux épreuves du bloc.</p>`;

const ADAPTATIONS_HTML = `
<p><strong>Adaptations pédagogiques décidées à l'issue de l'analyse des besoins :</strong></p>
<ul>
  <li><strong>Fil rouge et terrain réel</strong> : les mises en situation sont réalisées sur le fil rouge Valvéo Industrie (entreprise fictive), puis transposées au secteur ou au projet de chaque stagiaire ; les productions alimentent le portfolio de préparation aux épreuves.</li>
  <li><strong>Alternance exercices pratiques et QCM</strong> : chaque compétence est évaluée à la fois par des mises en situation corrigées et par un QCM de 10 questions, pour vérifier les savoirs et les savoir-faire.</li>
  <li><strong>Distanciel</strong> : test technique de 15 minutes avant la première classe virtuelle, classes de 3 h 30 avec une pause de 10 minutes, jeux de rôle téléphoniques en salles de sous-groupes, enregistrement des simulations (avec l'accord des participants) pour le débriefing, assistance par mail et téléphone entre les séances.</li>
  <li><strong>Niveaux hétérogènes</strong> : exercices « socle » et « pour aller plus loin », binômes associant un profil expérimenté et un profil débutant pour les simulations d'appels.</li>
  <li><strong>Préparation à l'épreuve</strong> : chaque production (SWOT, diaporama du plan d'actions, tableau de bord, script d'appel) est corrigée avec une grille proche des attendus du bloc ; une évaluation finale interne reproduit le déroulé de l'épreuve.</li>
  <li><strong>Accessibilité</strong> : référent handicap présenté au démarrage, supports remis à l'avance et en version numérique, sous-titres de la visioconférence activables, temps majoré pour les travaux écrits si nécessaire.</li>
</ul>`;

/** 10 mises en situation (diagnostic de départ puis C1 à C4), corrigés formateur avec grille et points. */
export const NTCB1_EXERCICES: AIContentExercise[] = [
  {
    titre: "Exercice 1 — Diagnostic de départ : mon secteur, mes pratiques de prospection et mes priorités",
    consigne:
      "Pour votre poste ou votre projet (ou, à défaut, celui de Léa ROUSSEL, technico-commerciale nouvellement recrutée chez Valvéo Industrie, PME fictive de pompes, vannes et filtration de l'eau de process à Saint-Priest) : 1. Décrivez le secteur à prospecter (zone, type de clients, nombre d'entreprises cibles, produits ou services à vendre). 2. Indiquez comment vous vous informez aujourd'hui sur votre marché et vos concurrents. 3. Décrivez votre pratique actuelle de la prospection : canaux utilisés, temps consacré par semaine, outils (tableur, CRM), résultats connus. 4. Citez deux difficultés concrètes (peur du téléphone, fichier mal tenu, objections, manque de temps, absence d'indicateurs) et leur cause probable. 5. Concluez par 3 forces, 3 points de vigilance et 3 priorités pour la formation, reliés aux compétences C1 à C4 du bloc.",
    reponseAttendue:
      "Secteur décrit de façon chiffrée (zone, nombre de cibles, typologie, offre) ; pour Valvéo : Drôme, Ardèche et sud Isère, 310 établissements agroalimentaires de plus de 10 salariés, 22 clients actifs, offre FiltraCompact à 18 500 € HT.\nSources de veille identifiées honnêtement (bouche-à-oreille, sites, salons, presse) et limites reconnues (pas de méthode, pas de traçabilité).\nPratique de prospection décrite avec un temps réaliste et des résultats, même approximatifs ; outils nommés.\nDifficultés reliées à une cause identifiable (absence de script, fichier non qualifié, pas d'objectif chiffré, appréhension).\nForces, points de vigilance et priorités cohérents avec les constats et explicitement reliés à C1 (veille), C2 (plan d'actions), C3 (prospection), C4 (performances).\nGrille et points : secteur 5, veille 3, pratique 4, difficultés 3, conclusion reliée aux compétences 5 (total 20).",
    points: 20,
  },
  {
    titre: "Exercice 2 — C1 : organiser un dispositif de veille commerciale",
    consigne:
      "Claire FONTANEL, directrice commerciale de Valvéo Industrie (entreprise fictive), vous demande d'organiser la veille du secteur Drôme-Ardèche-sud Isère avant le lancement de FiltraCompact. 1. Définissez les 5 axes de veille utiles (marché, clients, concurrents, technologique, réglementaire) et pour chacun la question à laquelle la veille doit répondre. 2. Proposez au moins 8 sources précises et variées (presse professionnelle, salons, fédérations, données publiques, sites des concurrents, réseaux sociaux professionnels, remontées terrain, avis d'appels publics à la concurrence). 3. Choisissez les outils (alertes, agrégateur, CRM, tableur partagé, IA générative) et la fréquence de collecte. 4. Concevez la fiche de veille type (rubriques). 5. Indiquez comment la veille est diffusée à l'équipe et exploitée dans le plan d'actions, et les limites à respecter (légalité, vérification des sources).",
    reponseAttendue:
      "1. Axes et questions : marché (quels investissements eau et énergie dans les IAA du secteur ?), clients (quels sites agrandissent, changent de dirigeant, ont des problèmes de rejets ?), concurrents (offres, prix, délais, actions d'Hydrotec Process, Flowline Distribution, Pumpex Services), technologique (nouvelles technologies de filtration, capteurs connectés), réglementaire (réutilisation des eaux, obligations environnementales, règles de prospection).\n2. Sources variées et précises : presse professionnelle agroalimentaire et eau, salons professionnels de l'agroalimentaire et de l'eau, fédération régionale des industries agroalimentaires, chambre de commerce, annuaires et registres publics d'entreprises, BOAMP pour les collectivités, sites et catalogues des concurrents, pages entreprises sur un réseau social professionnel, comptes rendus de visite des commerciaux, questions des clients au service ADV.\n3. Outils : alertes sur mots-clés, agrégateur de flux, listes de suivi sur un réseau social professionnel, champ « veille » dans le CRM, tableur partagé ; IA générative seulement pour résumer, avec vérification systématique de la source ; collecte hebdomadaire (30 minutes réservées) et synthèse mensuelle.\n4. Fiche de veille : date, auteur, axe, source et lien, fait observé, fiabilité, analyse (opportunité ou menace), action proposée, destinataires, suite donnée.\n5. Diffusion en réunion commerciale et dans le CRM, exploitation dans la matrice SWOT, l'argumentaire et le ciblage ; limites : sources licites uniquement, pas de pratiques intrusives ni de fausse identité, recoupement des informations, respect des données personnelles.\nGrille et points : axes et questions 4, sources 5, outils et fréquence 4, fiche de veille 4, diffusion et limites 3 (total 20).",
    points: 20,
  },
  {
    titre: "Exercice 3 — C1 : analyse concurrentielle et matrice SWOT du secteur",
    consigne:
      "À partir des informations de veille fournies (fictives) : Valvéo est reconnue pour la qualité de son SAV mais n'a que 22 clients sur 310 établissements cibles ; FiltraCompact est 15 % plus cher qu'une solution importée de Flowline Distribution ; Hydrotec Process annonce des délais de 14 semaines ; plusieurs IAA du secteur cherchent à réduire leur consommation d'eau ; les budgets d'investissement sont contraints par la hausse des taux ; Pumpex Services est très implantée localement en maintenance. 1. Construisez une grille de comparaison des 3 concurrents et de Valvéo (offre, prix, délais, service, implantation). 2. Réalisez la matrice SWOT de Valvéo sur ce secteur en classant correctement facteurs internes et externes. 3. Croisez la matrice (forces × opportunités, faiblesses × menaces…) pour en tirer 4 orientations. 4. Retenez 3 axes stratégiques prioritaires pour le plan d'actions. 5. Préparez 3 questions que pourrait vous poser le jury sur cette SWOT et vos réponses.",
    reponseAttendue:
      "1. Grille lisible : Hydrotec (gamme large, prix élevés, délais 14 semaines), Flowline (prix bas, vente en ligne, peu de conseil, pas d'installation), Pumpex (proximité, maintenance, produits importés, peu d'innovation), Valvéo (SAV reconnu, conception propre, FiltraCompact, prix intermédiaire-haut, faible présence sur le secteur).\n2. Forces (internes) : qualité du SAV, produit innovant, expertise technique ; faiblesses (internes) : faible notoriété et pénétration (22/310, 7 %), prix supérieur de 15 % à l'importé, équipe réduite ; opportunités (externes) : besoin de réduire la consommation d'eau, délais longs d'Hydrotec ; menaces (externes) : budgets contraints, concurrence locale de Pumpex, prix bas de Flowline. Erreur à éviter : classer « prix plus élevé » en menace (c'est une faiblesse interne).\n3. Croisements : forces × opportunités, mettre en avant les économies d'eau et le SAV ; forces × menaces, argumenter le coût global (économies, maintenance) face au prix ; faiblesses × opportunités, gagner en notoriété par des démonstrations et des références locales ; faiblesses × menaces, partenariat ou offre de financement pour lever le frein budgétaire.\n4. Axes : cibler les IAA fortes consommatrices d'eau ; argumenter le retour sur investissement et le délai de livraison ; construire des références locales (sites pilotes, témoignages).\n5. Questions du jury et réponses argumentées (pourquoi ce classement, quelle source, quelle action découle de chaque menace).\nGrille et points : grille concurrentielle 4, SWOT juste 6, croisements 4, axes 3, préparation au jury 3 (total 20).",
    points: 20,
  },
  {
    titre: "Exercice 4 — C2 : segmenter, cibler et fixer des objectifs chiffrés",
    consigne:
      "Le fichier (fictif) du secteur compte 310 établissements agroalimentaires de plus de 10 salariés : 62 de plus de 50 salariés, 118 de 20 à 49 salariés, 130 de 10 à 19 salariés. Les sites laitiers, fromagers, de conserverie et de boissons consomment le plus d'eau de lavage. L'objectif du trimestre est de 4 ventes FiltraCompact (74 000 € HT). Historiquement : 55 % des appels aboutissent à un interlocuteur, 14 % des personnes jointes acceptent un rendez-vous, 85 % des rendez-vous sont honorés, 35 % des rendez-vous réalisés donnent un devis, 33 % des devis sont signés. 1. Proposez une segmentation pertinente (au moins 3 critères). 2. Choisissez et justifiez la cible prioritaire. 3. Calculez, par l'entonnoir inversé, le nombre de devis, de rendez-vous réalisés, de rendez-vous à obtenir, de personnes à joindre et d'appels à passer. 4. Rédigez 3 objectifs SMART. 5. Vérifiez la faisabilité en temps (un appel abouti ou non dure en moyenne 6 minutes avec la préparation et la saisie).",
    reponseAttendue:
      "1. Critères : activité (laitier, fromager, conserverie, boissons, salaisons), taille (effectif), consommation d'eau estimée, équipement actuel et âge des installations, accessibilité géographique, client actuel ou non.\n2. Cible prioritaire : sites de plus de 20 salariés des filières fortes consommatrices d'eau (potentiel élevé, capacité d'investissement), puis élargissement ; justification par le potentiel et l'accessibilité.\n3. Calcul : 4 ventes / 0,33 = 12,1 soit 12 à 13 devis ; 12 devis / 0,35 = 34,3 soit 35 rendez-vous réalisés ; 35 / 0,85 = 41,2 soit 41 à 42 rendez-vous à obtenir ; 41 / 0,14 = 293 personnes à joindre ; 293 / 0,55 = 533 appels environ. Arrondis toujours au supérieur.\n4. Objectifs SMART, par exemple : obtenir 41 rendez-vous qualifiés auprès d'IAA de plus de 20 salariés du secteur entre le 1er avril et le 30 juin 2027 ; envoyer 12 devis FiltraCompact d'ici le 30 juin ; signer 4 commandes (74 000 € HT) au 30 juin, chacune avec un contrat de maintenance.\n5. Faisabilité : 533 appels × 6 minutes = environ 53 heures sur 13 semaines, soit environ 4 heures par semaine (deux sessions de 2 heures), compatible avec les rendez-vous ; à défaut, combiner e-mail et réseau social pour réduire le volume d'appels.\nGrille et points : segmentation 4, cible justifiée 3, entonnoir inversé juste 6, objectifs SMART 4, faisabilité 3 (total 20).",
    points: 20,
  },
  {
    titre: "Exercice 5 — C2 : construire le plan d'actions commerciales et le diaporama de présentation",
    consigne:
      "À partir des objectifs de l'exercice 4 et d'un budget de prospection de 6 500 € HT pour le trimestre : 1. Choisissez au moins 5 actions commerciales complémentaires (téléphone, e-mail, réseau social professionnel, salon ou journée technique, webinaire de démonstration, prescripteurs) et précisez pour chacune la cible, l'objectif, le responsable, la date et le coût. 2. Établissez le budget et calculez le coût prévisionnel par rendez-vous et par vente. 3. Construisez le planning du trimestre (semaines) et l'organisation hebdomadaire du secteur (jours de prospection, jours de tournée, zones). 4. Prévoyez les indicateurs de suivi. 5. Rédigez le plan détaillé du diaporama de 10 à 12 diapositives destiné à Claire FONTANEL (titre et message clé de chaque diapositive).",
    reponseAttendue:
      "1. Actions cohérentes avec la cible : sessions d'appels (2 × 2 h par semaine), séquence d'e-mails en trois envois avec désinscription, prise de contact sur un réseau social professionnel avec contenu (cas client), journée de démonstration sur un site pilote, webinaire « réduire l'eau de lavage », relance des 22 clients pour recommandation, partenariat avec un bureau d'études ; chaque action a cible, objectif chiffré, responsable, date, coût.\n2. Budget détaillé ne dépassant pas 6 500 € HT (ex. : outil d'e-mailing 300 €, journée de démonstration 2 400 €, webinaire 600 €, documentation et échantillons 1 200 €, déplacements 2 000 €) ; coût par rendez-vous = 6 500 / 41 = 159 € environ ; coût par vente = 6 500 / 4 = 1 625 €, soit 8,8 % du CA visé, jugé acceptable au regard de la marge.\n3. Planning sur 13 semaines (Gantt ou tableau) avec préparation du fichier en semaine 1, démarrage des appels en semaine 2, journée de démonstration en semaine 6, webinaire en semaine 8, relances et devis ; organisation hebdomadaire : lundi et mardi matin prospection téléphonique, tournées regroupées par zone (Drôme nord, Drôme sud, Ardèche, sud Isère), vendredi saisie CRM et reporting.\n4. Indicateurs : appels, taux de joignabilité, rendez-vous obtenus et réalisés, devis, commandes, CA, coût par rendez-vous, avancement du budget.\n5. Diaporama de 10 à 12 diapositives : titre, contexte et enjeux, synthèse de la SWOT, cible, objectifs SMART, entonnoir, actions, planning, budget et rentabilité, organisation du secteur, indicateurs de suivi, demande de validation ; un message clé par diapositive, chiffres lisibles.\nGrille et points : actions 6, budget et coûts 4, planning et organisation 4, indicateurs 2, diaporama 4 (total 20).",
    points: 20,
  },
  {
    titre: "Exercice 6 — C3 : constituer et qualifier le fichier de prospection dans le respect du RGPD",
    consigne:
      "Thomas VIDAL, assistant ADV de Valvéo Industrie (entreprise fictive), vous transmet un extrait de fichier : nom de l'entreprise, adresse, effectif, nom et prénom du responsable de production, téléphone direct, e-mail nominatif, date de naissance du contact, commentaire « client difficile, divorcé », date du dernier contact (certains en 2022). 1. Définissez la structure d'une fiche prospect utile dans le CRM (champs) et les critères de qualification (potentiel, besoin, décideur, calendrier). 2. Indiquez les données à supprimer et pourquoi. 3. Précisez la base légale de la prospection B2B, l'information à donner aux personnes et la gestion du droit d'opposition. 4. Indiquez la durée de conservation des données des prospects et ce que vous faites des contacts de 2022. 5. Précisez les règles d'envoi d'un e-mail de prospection à ces responsables de production.",
    reponseAttendue:
      "1. Fiche : raison sociale, SIRET, adresse, activité, effectif, site, interlocuteurs et fonctions, coordonnées professionnelles, équipement actuel, consommation d'eau estimée, source du contact, statut (suspect, prospect, piste qualifiée, opportunité), score, prochaine action, historique ; qualification par le besoin, le budget ou la capacité d'investissement, le décideur et le calendrier.\n2. Suppression de la date de naissance et du commentaire sur la vie privée : non nécessaires à la finalité, ce que proscrit le principe de minimisation de l'article 5 du RGPD ; le commentaire est en outre déplacé et subjectif ; les commentaires doivent rester objectifs et professionnels.\n3. Base légale : intérêt légitime prévu à l'article 6.1.f du RGPD, pour une prospection en rapport avec la profession de la personne ; information lors de la collecte ou au premier contact (articles 13 et 14) : identité de Valvéo, finalité, droits, durée ; droit d'opposition (article 21) simple et gratuit, opposition enregistrée dans le CRM et respectée ; loi Informatique et libertés du 6 janvier 1978.\n4. Conservation : 3 ans au maximum à compter de la collecte ou du dernier contact émanant du prospect (référentiel de la CNIL sur la gestion commerciale) ; les contacts sans échange depuis 2022 sont supprimés ou anonymisés, sauf nouveau contact à l'initiative du prospect.\n5. E-mail B2B (article L34-5 du Code des postes et des communications électroniques et doctrine de la CNIL) : possible sans consentement préalable si le message est en rapport avec la profession, à condition d'informer la personne, d'indiquer l'identité de l'émetteur et d'offrir un moyen simple de s'opposer (lien de désinscription) ; en B2C le consentement préalable serait requis.\nGrille et points : fiche et qualification 5, données à supprimer 3, base légale et droits 5, conservation 3, règles de l'e-mail 4 (total 20).",
    points: 20,
  },
  {
    titre: "Exercice 7 — C3 : script d'appel de prospection et traitement des objections",
    consigne:
      "Vous appelez la Fromagerie des Monts du Vercors (prospect fictif, 65 salariés) pour obtenir un rendez-vous avec le responsable de production au sujet de FiltraCompact. 1. Rédigez la phrase de présentation au standard et une technique respectueuse pour obtenir le bon interlocuteur. 2. Rédigez l'accroche (moins de 30 secondes) centrée sur un bénéfice pour le prospect. 3. Préparez 4 questions de découverte rapide. 4. Rédigez les réponses à 5 objections : « Je n'ai pas le temps », « Envoyez-moi une documentation », « Nous avons déjà un fournisseur », « C'est sûrement trop cher », « Rappelez-moi dans six mois ». 5. Rédigez la conclusion de l'appel (proposition de dates, reformulation, confirmation écrite) et les informations à saisir dans le CRM après l'appel.",
    reponseAttendue:
      "1. Standard : présentation claire (prénom, nom, Valvéo Industrie, objet professionnel), demande du nom et de la fonction du responsable de production, courtoisie, demande du meilleur moment pour le joindre ; pas de mensonge ni de pression.\n2. Accroche : identité, raison de l'appel, bénéfice (réduire de 30 à 40 % l'eau de lavage, chiffre du fabricant à vérifier sur site), question d'ouverture ; référence locale si disponible ; moins de 30 secondes.\n3. Découverte : volume d'eau de lavage, équipement actuel et son âge, projets d'investissement, qui décide et à quelle échéance.\n4. Objections : pas le temps, reconnaissance puis proposition d'un échange de 20 minutes à la date de son choix ; documentation, accepter en demandant ce qui l'intéresse pour cibler l'envoi et convenir d'un rappel ou d'un rendez-vous ; fournisseur en place, valoriser la relation existante et proposer une comparaison sans engagement sur le coût global ; trop cher, ne pas discuter le prix au téléphone, parler retour sur investissement et le chiffrer lors du rendez-vous ; six mois, comprendre la raison (budget, période de production), proposer un premier échange court maintenant pour préparer la décision ou fixer une date précise.\n5. Conclusion par l'alternative (mardi 14 h ou jeudi 10 h), reformulation du besoin, confirmation par e-mail avec invitation agenda ; saisie dans le CRM : interlocuteur et fonction, besoin, objections, date du rendez-vous, prochaine action, statut, mention d'une éventuelle opposition.\nGrille et points : standard 3, accroche 4, découverte 3, objections 6, conclusion et CRM 4 (total 20).",
    points: 20,
  },
  {
    titre: "Exercice 8 — C3 : prospection multicanale — e-mail, réseau social professionnel et événement",
    consigne:
      "Pour la cible prioritaire du secteur : 1. Rédigez un premier e-mail de prospection B2B (objet, accroche, bénéfice, preuve, appel à l'action, signature, mention d'opposition). 2. Concevez une séquence de 3 contacts sur 15 jours combinant e-mail, appel et message sur un réseau social professionnel, avec le délai et l'objectif de chaque contact. 3. Décrivez comment optimiser votre profil et votre activité sur un réseau social professionnel (social selling) pour être crédible auprès des responsables de production. 4. Organisez une journée de démonstration de FiltraCompact chez un client pilote : invitation, déroulé, relance. 5. Indiquez comment utiliser l'IA générative pour gagner du temps dans cette prospection et les précautions à prendre.",
    reponseAttendue:
      "1. E-mail court et personnalisé : objet précis (par exemple « Eau de lavage : réduire votre consommation à la Laiterie du Haut-Vivarais »), accroche liée à l'activité du prospect, bénéfice chiffré prudemment, preuve (référence, démonstration), un seul appel à l'action (créneau de 20 minutes), signature complète avec l'identité de Valvéo, phrase et lien permettant de ne plus être contacté.\n2. Séquence : J0 e-mail ; J3 appel (référence à l'e-mail) ; J7 invitation sur le réseau social avec message personnalisé ; J15 dernier e-mail apportant une information utile (cas client) et proposant la démonstration ; arrêt et respect de l'opposition si la personne refuse.\n3. Social selling : profil complet orienté client (titre, résumé, expertise eau et filtration), réseau ciblé (responsables production, qualité, maintenance des IAA du secteur), publications utiles (cas, conseils réglementaires et techniques), commentaires pertinents, messages personnalisés sans argumentaire automatique.\n4. Journée de démonstration : client pilote volontaire, invitation 4 semaines avant, confirmation et rappel, déroulé (accueil, visite de l'installation, mesures, témoignage du client, questions, prise de rendez-vous individuels), relance sous 48 heures, saisie CRM.\n5. IA générative : préparer des variantes d'e-mails, synthétiser une veille, préparer des questions de découverte ; précautions : ne pas saisir de données personnelles ou confidentielles dans un outil non validé, vérifier les faits et les chiffres, personnaliser, informer la personne quand elle échange avec un système d'intelligence artificielle, obligation de transparence prévue par le règlement (UE) 2024/1689.\nGrille et points : e-mail 5, séquence 4, social selling 4, journée de démonstration 4, IA et précautions 3 (total 20).",
    points: 20,
  },
  {
    titre: "Exercice 9 — C4 : construire le tableau de bord de prospection et calculer les indicateurs",
    consigne:
      "Résultats (fictifs) du premier trimestre de prospection de Léa ROUSSEL : 520 appels passés, 286 interlocuteurs joints, 41 rendez-vous obtenus, 34 rendez-vous réalisés, 13 devis, 4 commandes, chiffre d'affaires 74 000 € HT, coût de la prospection 7 200 € HT ; objectifs : 41 rendez-vous, 12 devis, 5 ventes (92 500 € HT), budget 6 500 € HT. 1. Calculez les taux de joignabilité, de prise de rendez-vous, de réalisation, de transformation en devis et de signature. 2. Calculez le panier moyen, le coût par rendez-vous réalisé, le coût d'acquisition par client et le taux d'atteinte de l'objectif de chiffre d'affaires. 3. Construisez le tableau de bord (indicateur, objectif, réalisé, écart en valeur, écart en %, alerte). 4. Choisissez deux visualisations adaptées. 5. Rédigez le commentaire de synthèse en 5 lignes destiné à Claire FONTANEL.",
    reponseAttendue:
      "1. Joignabilité 286 / 520 = 55 % ; prise de rendez-vous 41 / 286 = 14,3 % ; réalisation 34 / 41 = 82,9 % ; transformation en devis 13 / 34 = 38,2 % ; signature 4 / 13 = 30,8 %.\n2. Panier moyen 74 000 / 4 = 18 500 € HT ; coût par rendez-vous réalisé 7 200 / 34 = 211,8 € ; coût d'acquisition par client 7 200 / 4 = 1 800 € ; atteinte de l'objectif de CA 74 000 / 92 500 = 80 %.\n3. Tableau : rendez-vous obtenus 41 pour 41 (0, 100 %), devis 13 pour 12 (+1, +8,3 %), ventes 4 pour 5 (−1, −20 %), CA 74 000 pour 92 500 (−18 500 €, −20 %), budget 7 200 pour 6 500 (+700 €, +10,8 %) ; alertes en couleur sur les ventes, le CA et le budget.\n4. Visualisations : entonnoir de conversion (appels, joints, rendez-vous, devis, commandes) et histogramme objectif / réalisé ; éventuellement jauge du taux d'atteinte.\n5. Synthèse : activité conforme à l'objectif en amont (rendez-vous et devis atteints), décrochage à l'étape de la signature (30,8 % des devis) et dépassement du budget de 10,8 % ; 17 % des rendez-vous non honorés à réduire ; analyse des devis perdus à mener avant d'augmenter le volume d'appels.\nGrille et points : taux 5, indicateurs économiques 5, tableau de bord 5, visualisations 2, synthèse 3 (total 20).",
    points: 20,
  },
  {
    titre: "Exercice 10 — C4 : analyser les écarts, proposer des actions correctives et rendre compte",
    consigne:
      "À partir du tableau de bord de l'exercice 9 et des informations suivantes (fictives) : 7 rendez-vous non honorés sur 41, dont 5 pris plus de 15 jours à l'avance ; sur les 13 devis, 4 signés, 7 perdus dont 4 pour un motif de prix face à Flowline Distribution ; 2 devis toujours en attente ; frais de déplacement supérieurs de 900 € au prévisionnel. 1. Identifiez l'étape de l'entonnoir qui décroche et quantifiez l'impact sur le chiffre d'affaires. 2. Analysez les causes (méthode des 5 pourquoi ou diagramme causes-effet simplifié). 3. Proposez 4 actions correctives priorisées (impact, effort), avec responsable, échéance et indicateur de suivi. 4. Indiquez comment vous mettrez en œuvre et suivrez ces actions (cycle d'amélioration, revue hebdomadaire). 5. Rédigez le plan du compte rendu écrit et les 3 messages clés de votre présentation orale à la directrice commerciale.",
    reponseAttendue:
      "1. Décrochage à la signature des devis (30,8 % au lieu de 33 % prévus) et pertes liées au prix ; impact : une vente manquante, soit 18 500 € HT, plus 4 contrats de maintenance non signés à 1 900 € par an ; perte secondaire sur les rendez-vous non honorés (17 %).\n2. Causes : comparaison faite sur le prix d'achat et non sur le coût global ; retour sur investissement non chiffré dans le devis ; relance tardive des devis ; rendez-vous pris trop loin à l'avance sans confirmation ; tournées mal regroupées (frais).\n3. Actions : chiffrer le retour sur investissement (économies d'eau et de maintenance) dans chaque devis, impact fort et effort moyen, responsable Léa ROUSSEL, dès avril, indicateur taux de signature ; relance des devis à J+3 et J+10, impact fort et effort faible ; confirmation des rendez-vous à J−2 par e-mail et rappel téléphonique la veille, impact moyen et effort faible, indicateur taux de réalisation ; regroupement des tournées par zone et visioconférence pour les premiers rendez-vous éloignés, indicateur coût par rendez-vous ; option de financement ou de location étudiée avec la direction.\n4. Mise en œuvre selon le cycle planifier, faire, vérifier, agir ; test sur un mois, revue hebdomadaire des indicateurs dans le CRM, ajustement, généralisation des actions efficaces.\n5. Compte rendu : contexte et objectifs, résultats chiffrés, analyse des écarts, causes, actions correctives et demandes (budget, outil de calcul du retour sur investissement), calendrier ; messages clés : l'amont de l'entonnoir fonctionne, la perte se joue à la signature, quatre actions ciblées pour atteindre 5 ventes au trimestre suivant ; ton factuel, chiffres vérifiés.\nGrille et points : identification et impact 4, analyse des causes 4, actions priorisées 6, mise en œuvre et suivi 3, compte rendu 3 (total 20).",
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

const QCM_C1: Q[] = [
  ["La veille commerciale sert d'abord à :", ["Remplacer la prospection", "Recueillir et analyser des informations utiles pour décider et agir", "Copier les produits des concurrents", "Archiver les factures"], 1],
  ["La veille concurrentielle porte sur :", ["Les offres, les prix, les actions et le positionnement des concurrents", "Les congés de l'équipe", "La comptabilité de l'entreprise", "Les horaires du standard"], 0],
  ["Le BOAMP est une source utile pour repérer :", ["Les salaires du secteur", "Les brevets des concurrents", "Les avis d'appels publics à la concurrence des acheteurs publics", "Les avis des consommateurs"], 2],
  ["Dans une matrice SWOT, les forces et les faiblesses sont :", ["Des facteurs externes", "Des tendances du marché", "Des décisions de la concurrence", "Des facteurs internes à l'entreprise"], 3],
  ["Une hausse des taux qui freine les investissements des clients est, dans la SWOT :", ["Une menace", "Une force", "Une faiblesse", "Une opportunité"], 0],
  ["Un prix supérieur de 15 % à celui des concurrents est, pour Valvéo :", ["Une opportunité", "Une faiblesse", "Une menace", "Une force"], 1],
  ["La SWOT croisée consiste à :", ["Recopier la SWOT d'un concurrent", "Supprimer les faiblesses", "Combiner forces, faiblesses, opportunités et menaces pour en tirer des orientations", "Classer les clients par chiffre d'affaires"], 2],
  ["Une information de veille fiable est :", ["Une rumeur entendue sur un salon", "Un message anonyme", "Un chiffre sans source", "Une information datée, sourcée et recoupée"], 3],
  ["L'analyse PESTEL étudie :", ["L'environnement politique, économique, social, technologique, écologique et légal", "Les seules forces de l'entreprise", "Le planning des tournées", "Le taux de joignabilité"], 0],
  ["Avant d'utiliser un résumé produit par une IA générative dans sa veille, on :", ["Le diffuse tel quel", "Vérifie les faits et les sources", "Le traduit", "Le supprime"], 1],
];

const QCM_C2: Q[] = [
  ["Un objectif SMART est :", ["Simple, motivant, ambitieux, rapide, total", "Spécifique, mesurable, atteignable, réaliste et défini dans le temps", "Stratégique, mensuel, annuel, régional, technique", "Signé par le directeur"], 1],
  ["Avec 33 % des devis signés, pour obtenir 4 ventes il faut environ :", ["12 à 13 devis", "4 devis", "8 devis", "33 devis"], 0],
  ["L'analyse ABC d'un portefeuille clients permet de :", ["Classer les clients par ordre alphabétique", "Supprimer les petits clients", "Repérer les clients qui font l'essentiel du chiffre d'affaires", "Calculer la TVA"], 2],
  ["Segmenter un marché B2B consiste à :", ["Choisir un seul client", "Fixer les prix", "Envoyer le même message à tous", "Découper le marché en groupes homogènes selon des critères pertinents"], 3],
  ["Le plan d'actions commerciales précise pour chaque action :", ["La cible, l'objectif, le responsable, l'échéance et le coût", "Seulement le slogan", "Le nom des concurrents", "La date de création de l'entreprise"], 0],
  ["Avec un budget de 6 500 € pour 41 rendez-vous, le coût prévisionnel par rendez-vous est d'environ :", ["41 €", "159 €", "650 €", "1 625 €"], 1],
  ["Organiser ses tournées par zone permet surtout de :", ["Supprimer la prospection téléphonique", "Augmenter les frais de déplacement", "Augmenter le temps utile passé avec les clients", "Éviter le CRM"], 2],
  ["Un diaporama de présentation du plan d'actions efficace comporte :", ["50 diapositives très détaillées", "Uniquement des photos", "Le texte intégral du plan", "10 à 12 diapositives avec un message clé chacune"], 3],
  ["Le rétroplanning se construit :", ["À partir de la date butoir, en remontant le temps", "Au hasard", "Après la fin de l'action", "Sans échéance"], 0],
  ["La matrice potentiel × accessibilité sert à :", ["Calculer la marge", "Prioriser les cibles à prospecter", "Rédiger un e-mail", "Choisir un fournisseur"], 1],
];

const QCM_C3: Q[] = [
  ["La prospection par e-mail d'un professionnel, pour un sujet en rapport avec sa profession, est possible :", ["Seulement avec son consentement écrit", "Sans aucune règle", "Si la personne est informée et peut s'opposer simplement", "Jamais"], 2],
  ["Le texte qui encadre la prospection directe par courrier électronique est :", ["Le Code de la route", "Le Code civil", "Le Code de l'urbanisme", "L'article L34-5 du Code des postes et des communications électroniques"], 3],
  ["Selon le référentiel de la CNIL, les données d'un prospect sans contact de sa part sont conservées au maximum :", ["3 ans", "10 ans", "6 mois", "Sans limite"], 0],
  ["La date de naissance d'un acheteur dans un fichier de prospection B2B :", ["Est obligatoire", "N'est pas nécessaire et doit être supprimée", "Améliore le scoring", "Doit être partagée"], 1],
  ["L'objectif principal d'un appel de prospection est généralement de :", ["Vendre immédiatement le produit", "Envoyer un catalogue", "Obtenir un rendez-vous qualifié", "Parler du prix"], 2],
  ["Face à l'objection « Envoyez-moi une documentation », la meilleure réaction est de :", ["Raccrocher", "Insister lourdement", "Envoyer tout le catalogue sans rien demander", "Accepter, demander ce qui l'intéresse et convenir d'un nouveau contact"], 3],
  ["Pour conclure sur un rendez-vous, on propose plutôt :", ["Une alternative de deux créneaux précis", "« Quand voulez-vous ? »", "Un rendez-vous dans un an", "De rappeler plus tard sans date"], 0],
  ["Le social selling consiste à :", ["Acheter des abonnés", "Utiliser les réseaux sociaux professionnels pour créer une relation et repérer des opportunités", "Publier des promotions chaque jour", "Envoyer des messages automatiques à tous les contacts"], 1],
  ["La méthode BANT qualifie un prospect selon :", ["La banque, l'adresse, le nom, le téléphone", "Le bénéfice, l'avantage, la note, le tarif", "Le budget, l'autorité, le besoin et le calendrier", "Le bilan annuel, la TVA"], 2],
  ["Après chaque appel, on enregistre dans le CRM :", ["Uniquement le numéro appelé", "Rien, pour gagner du temps", "Des commentaires sur la vie privée", "Le résultat, le besoin, la prochaine action et une éventuelle opposition"], 3],
];

const QCM_C4: Q[] = [
  ["Le taux de joignabilité se calcule par :", ["Interlocuteurs joints / appels passés", "Rendez-vous / devis", "Commandes / appels", "Chiffre d'affaires / budget"], 0],
  ["Avec 13 devis et 4 commandes, le taux de signature est d'environ :", ["13 %", "30,8 %", "4 %", "52 %"], 1],
  ["Avec un coût de 7 200 € pour 4 clients gagnés, le coût d'acquisition par client est de :", ["720 €", "2 880 €", "1 800 €", "4 000 €"], 2],
  ["Un réalisé de 74 000 € pour un objectif de 92 500 € correspond à un taux d'atteinte de :", ["92 %", "74 %", "125 %", "80 %"], 3],
  ["Un indicateur d'activité mesure :", ["Ce qui est fait, comme le nombre d'appels ou de rendez-vous", "Uniquement la marge", "La satisfaction des salariés", "Le prix des concurrents"], 0],
  ["Pour visualiser les pertes à chaque étape de la prospection, on utilise :", ["Un graphique en secteurs", "Un entonnoir de conversion", "Une carte géographique", "Un nuage de mots"], 1],
  ["La méthode des « 5 pourquoi » sert à :", ["Calculer un taux", "Choisir un CRM", "Remonter à la cause profonde d'un écart", "Rédiger une accroche"], 2],
  ["Une action corrective bien formulée comporte :", ["Seulement une intention", "Un slogan", "Le nom d'un concurrent", "Un responsable, une échéance et un indicateur de suivi"], 3],
  ["Le cycle PDCA signifie :", ["Planifier, faire, vérifier, agir", "Prospecter, démontrer, conclure, archiver", "Prix, demande, coût, achat", "Plan, devis, commande, avoir"], 0],
  ["Un compte rendu d'activité à sa hiérarchie doit être :", ["Long et littéraire", "Factuel, chiffré et orienté vers les décisions", "Rédigé uniquement à l'oral", "Envoyé une fois par an"], 1],
];

export const NTCB1_QCM_COMPETENCES: AIContentExercise[] = [
  qcmExercice("QCM C1 — Assurer une veille commerciale", QCM_C1),
  qcmExercice("QCM C2 — Concevoir et organiser un plan d'actions commerciales", QCM_C2),
  qcmExercice("QCM C3 — Prospecter un secteur défini", QCM_C3),
  qcmExercice("QCM C4 — Analyser ses performances et mettre en œuvre des actions correctives", QCM_C4),
];

const [E1, E2, E3, E4, E5, E6, E7, E8, E9, E10] = NTCB1_EXERCICES;
const [Q1, Q2, Q3, Q4] = NTCB1_QCM_COMPETENCES;

/**
 * Ordre volontaire : exercices pratiques et QCM ALTERNÉS (règle impérative). Après le diagnostic,
 * chaque compétence s'ouvre par son QCM de connaissances puis ses mises en situation. Les dossiers
 * ne reprennent que les N premières évaluations (une par jour ou par semaine du parcours) : dès 2
 * évaluations, le stagiaire a au moins un exercice pratique et un QCM ; jamais plus de trois
 * exercices de suite ni deux QCM de suite. Les mises en situation gardent leur numéro (1 à 10),
 * qui suit l'ordre des 10 questions de positionnement et des copies de `ntcBloc1Humanized.ts`.
 */
export const NTCB1_EXERCICES_COMPLETS: AIContentExercise[] = [E1, Q1, E2, E3, Q2, E4, E5, Q3, E6, E7, E8, Q4, E9, E10];

const RESSOURCES_SUPPORTS_HTML = `
<ul>
  <li><strong>Support de cours « Élaborer une stratégie de prospection et la mettre en œuvre – Bloc 1 du titre professionnel Négociateur technico-commercial »</strong> : 7 chapitres (organisation et référentiel du bloc, veille commerciale, plan d'actions commerciales, organisation de la prospection et cadre juridique, prospection téléphonique, tableau de bord et actions correctives, préparation aux épreuves), quiz et cas pratiques corrigés ; fil rouge Valvéo Industrie (entreprise fictive).</li>
  <li><strong>Cahier d'évaluations</strong> : questionnaire de positionnement, 10 mises en situation corrigées avec grille et points (diagnostic de départ puis C1 à C4), alternées avec <strong>4 QCM de 10 questions</strong>, un par compétence ; cas pratique intermédiaire.</li>
  <li><strong>Grille d'évaluation finale</strong> par compétence, proche des attendus de l'épreuve du bloc (étude de cas, tableau de bord, diaporama, simulation d'appel, entretien sur une matrice SWOT) et grille d'autoévaluation.</li>
  <li><strong>Modèles réutilisables</strong> : fiche de veille, matrice SWOT et SWOT croisée, trame de plan d'actions, plan du diaporama de 10 à 12 diapositives, fiche prospect, script d'appel, tableau de bord de prospection, plan d'actions correctives, compte rendu d'activité.</li>
</ul>`;

const RESSOURCES_OUTILS_HTML = `
<ul>
  <li><strong>Classe virtuelle</strong> : Google Meet ou Zoom (lien envoyé avec la convocation), partage d'écran, salles de sous-groupes pour les jeux de rôle téléphoniques, conversation écrite pour les questions.</li>
  <li><strong>Plateforme e-learning</strong> de l'organisme : leçons, quiz, dépôt des travaux, corrigés, suivi des temps de connexion.</li>
  <li><strong>Poste du stagiaire</strong> : ordinateur, connexion internet stable, micro-casque et webcam ; tableur et logiciel de présentation ; accès de démonstration à un CRM fourni pour les exercices.</li>
  <li><strong>Jeux de données fictifs</strong> : fichier de 310 établissements agroalimentaires, portefeuille de 22 clients, résultats d'un trimestre de prospection de Valvéo Industrie, sans aucune donnée réelle.</li>
  <li><strong>Émargement électronique</strong> par demi-journée et relevé des temps de connexion.</li>
</ul>`;

const RESSOURCES_COMPL_HTML = `
<ul>
  <li><strong>France Compétences — fiche RNCP39063</strong> : <a href="https://www.francecompetences.fr/recherche/rncp/39063/">https://www.francecompetences.fr/recherche/rncp/39063/</a> — blocs de compétences, modalités d'évaluation, certificateur.</li>
  <li><strong>CNIL — la prospection commerciale par courrier électronique</strong> : <a href="https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique">https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique</a> — règles B2B et B2C, information et opposition.</li>
  <li><strong>CNIL — prospection commerciale par téléphone (hors automate d'appel)</strong> : <a href="https://www.cnil.fr/fr/prospection-commerciale-par-telephone-hors-automate-dappel-quelles-sont-les-regles">https://www.cnil.fr/fr/prospection-commerciale-par-telephone-hors-automate-dappel-quelles-sont-les-regles</a> — consentement des consommateurs depuis le 11 août 2026, règles applicables aux professionnels.</li>
  <li><strong>EUR-Lex — règlement (UE) 2016/679 (RGPD)</strong> : <a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj">https://eur-lex.europa.eu/eli/reg/2016/679/oj</a> — articles 5, 6, 13, 14, 21 et 32.</li>
  <li><strong>Légifrance — Code des postes et des communications électroniques</strong> : <a href="https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006070987/">https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006070987/</a> — article L34-5.</li>
  <li><strong>France Travail — fiches métiers</strong> : <a href="https://www.francetravail.fr/">https://www.francetravail.fr/</a> — relation technico-commerciale et métiers de la vente B2B.</li>
</ul>`;

const NTCB1_VIDEOS = [
  { title: "Organiser sa veille commerciale", description: "Sources, outils d'alerte et fiche de veille.", url: "https://www.youtube.com/results?search_query=organiser+sa+veille+commerciale+concurrentielle" },
  { title: "La matrice SWOT expliquée", description: "Facteurs internes et externes, SWOT croisée.", url: "https://www.youtube.com/results?search_query=matrice+SWOT+expliqu%C3%A9e+exemple+entreprise" },
  { title: "Construire un plan d'actions commerciales", description: "Objectifs SMART, actions, budget et planning.", url: "https://www.youtube.com/results?search_query=construire+un+plan+d%27actions+commerciales" },
  { title: "Segmentation et ciblage en B2B", description: "Choisir et prioriser ses cibles.", url: "https://www.youtube.com/results?search_query=segmentation+ciblage+B2B+prospection" },
  { title: "Prospection téléphonique B2B : obtenir un rendez-vous", description: "Barrage, accroche, découverte et conclusion.", url: "https://www.youtube.com/results?search_query=prospection+t%C3%A9l%C3%A9phonique+B2B+prise+de+rendez-vous" },
  { title: "Traiter les objections au téléphone", description: "Méthodes et réponses types.", url: "https://www.youtube.com/results?search_query=traiter+les+objections+prospection+t%C3%A9l%C3%A9phonique" },
  { title: "Social selling pour les commerciaux B2B", description: "Profil, réseau, contenu et messages.", url: "https://www.youtube.com/results?search_query=social+selling+B2B+commercial" },
  { title: "Tableau de bord commercial et indicateurs", description: "Entonnoir de conversion, taux et écarts.", url: "https://www.youtube.com/results?search_query=tableau+de+bord+commercial+indicateurs+prospection" },
  { title: "CNIL : la prospection commerciale par courrier électronique", description: "Règles officielles B2B et B2C.", url: "https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique" },
  { title: "Fiche RNCP39063 — Négociateur technico-commercial", description: "Blocs et modalités d'évaluation officiels.", url: "https://www.francecompetences.fr/recherche/rncp/39063/" },
];

export const NTCB1_CONTENT_PACK: AIContentPack = {
  besoins: {
    besoinsList: BESOINS_LIST,
    syntheseHtml: SYNTHESE_HTML,
    adaptationsHtml: ADAPTATIONS_HTML,
  },
  chapters: [],
  exercises: NTCB1_EXERCICES_COMPLETS,
  ressources: {
    supportsHtml: RESSOURCES_SUPPORTS_HTML,
    outilsHtml: RESSOURCES_OUTILS_HTML,
    ressourcesComplHtml: RESSOURCES_COMPL_HTML,
    videos: NTCB1_VIDEOS,
  },
};

// ---------------------------------------------------------------------------
// Pack évaluation — QCM de positionnement début / fin
// ---------------------------------------------------------------------------
export const NTCB1_QCM_DEBUT: AIQCMQuestion[] = [
  { question: "Un prospect est :", options: ["Une entreprise ciblée qui n'est pas encore cliente", "Un client fidèle", "Un fournisseur", "Un concurrent"], correctIndex: 0 },
  { question: "La veille concurrentielle consiste à :", options: ["Surveiller ses collègues", "Suivre les offres, les prix et les actions des concurrents", "Vérifier les factures", "Former les nouveaux salariés"], correctIndex: 1 },
  { question: "SWOT signifie en français :", options: ["Stratégie, ventes, objectifs, temps", "Secteur, volume, offre, tarif", "Forces, faiblesses, opportunités, menaces", "Suivi, vente, organisation, terrain"], correctIndex: 2 },
  { question: "Un plan d'actions commerciales sert à :", options: ["Calculer les salaires", "Rédiger les contrats", "Archiver les devis", "Organiser les actions qui permettront d'atteindre des objectifs commerciaux"], correctIndex: 3 },
  { question: "Un CRM est :", options: ["Un logiciel de gestion de la relation client", "Un type de contrat", "Un salon professionnel", "Un indicateur financier"], correctIndex: 0 },
  { question: "Lors d'un appel de prospection, on cherche d'abord à :", options: ["Négocier le prix", "Obtenir un rendez-vous avec le bon interlocuteur", "Envoyer une facture", "Parler de la concurrence"], correctIndex: 1 },
  { question: "Une objection est :", options: ["Un refus définitif", "Une erreur du commercial", "Une réserve ou une question du prospect à laquelle il faut répondre", "Une remise accordée"], correctIndex: 2 },
  { question: "Un fichier de prospects contenant les noms et téléphones de personnes :", options: ["N'est soumis à aucune règle", "Peut être revendu librement", "Peut contenir toute information personnelle", "Contient des données personnelles protégées par le RGPD"], correctIndex: 3 },
  { question: "Le taux de transformation mesure :", options: ["La part des contacts qui passent à l'étape suivante, par exemple des devis aux commandes", "Le nombre de kilomètres parcourus", "Le prix moyen des concurrents", "La durée d'un appel"], correctIndex: 0 },
  { question: "Un tableau de bord commercial permet de :", options: ["Remplacer la prospection", "Suivre quelques indicateurs clés et comparer le réalisé à l'objectif", "Stocker les contrats", "Rédiger les e-mails"], correctIndex: 1 },
];

export const NTCB1_QCM_FIN: AIQCMQuestion[] = [
  { question: "Une fiche de veille utile comporte au minimum :", options: ["La date, la source, le fait observé, l'analyse et l'action proposée", "Un titre accrocheur", "L'avis personnel du commercial", "Le nom du concurrent seulement"], correctIndex: 0 },
  { question: "Dans la SWOT de Valvéo, « délais de livraison de 14 semaines chez Hydrotec Process » est :", options: ["Une faiblesse", "Une opportunité", "Une force", "Une menace"], correctIndex: 1 },
  { question: "Avec 35 % des rendez-vous réalisés transformés en devis, pour 12 devis il faut environ :", options: ["12 rendez-vous", "20 rendez-vous", "35 rendez-vous réalisés", "100 rendez-vous"], correctIndex: 2 },
  { question: "Un objectif SMART bien formulé est :", options: ["Développer les ventes", "Faire mieux que l'an dernier", "Être plus présent sur le terrain", "Obtenir 41 rendez-vous qualifiés dans le secteur entre le 1er avril et le 30 juin 2027"], correctIndex: 3 },
  { question: "La prospection par e-mail de responsables de production pour un équipement de leur activité repose, en B2B :", options: ["Sur l'information des personnes et un droit d'opposition simple", "Sur aucun texte", "Sur un consentement signé par le dirigeant", "Sur l'inscription à Bloctel"], correctIndex: 0 },
  { question: "Un commentaire « client difficile, divorcé » dans le CRM :", options: ["Est utile pour la négociation", "Est contraire au principe de minimisation et doit être supprimé", "Doit être partagé à l'équipe", "Est obligatoire"], correctIndex: 1 },
  { question: "Face à « Nous avons déjà un fournisseur », on :", options: ["Critique le fournisseur", "Raccroche", "Valorise la relation existante et propose une comparaison sans engagement", "Baisse immédiatement le prix"], correctIndex: 2 },
  { question: "286 interlocuteurs joints pour 520 appels donnent un taux de joignabilité de :", options: ["28,6 %", "35 %", "65 %", "55 %"], correctIndex: 3 },
  { question: "Pour une perte importante à la signature des devis, l'action corrective la plus pertinente est :", options: ["Chiffrer le retour sur investissement dans chaque devis et relancer à J+3 et J+10", "Passer deux fois plus d'appels", "Supprimer le tableau de bord", "Arrêter la prospection"], correctIndex: 0 },
  { question: "Dans l'épreuve du bloc 1, l'entretien technique porte sur :", options: ["Un QCM de droit", "L'analyse d'une matrice SWOT", "La comptabilité", "Un dossier de candidature"], correctIndex: 1 },
];

export const NTCB1_EVAL_PACK: AIEvalPack = {
  qcmDebut: NTCB1_QCM_DEBUT,
  qcmFin: NTCB1_QCM_FIN,
  exerciceIntermediaire: {
    titre: "Cas pratique intermédiaire (semaine 2) — ouvrir le sud de l'Isère pour FiltraCompact",
    contexte:
      "Cas fictif. Claire FONTANEL, directrice commerciale de Valvéo Industrie, confie à Léa ROUSSEL l'ouverture du sud de l'Isère : 48 établissements agroalimentaires de plus de 10 salariés, aucun client actif, un concurrent local (Pumpex Services) bien implanté en maintenance. Le fichier reçu d'un salon contient des e-mails nominatifs, quelques numéros de portable personnels et des contacts datant de 2021.",
    questions: [
      { question: "Quelles informations de veille recueillez-vous avant de prospecter et où les trouvez-vous ?", reponseAttendue: "Activité, taille et projets des 48 établissements (registres publics, sites, presse professionnelle, réseau social professionnel), offre et clients de Pumpex Services, avis d'appels publics à la concurrence pour les collectivités ; synthèse dans des fiches de veille et dans la SWOT du sous-secteur.", points: 5 },
      { question: "Comment segmentez-vous et priorisez-vous ces 48 établissements ?", reponseAttendue: "Critères d'activité (filières fortes consommatrices d'eau), de taille et d'accessibilité ; matrice potentiel × accessibilité ; 15 cibles prioritaires appelées en premier, les autres intégrées à une séquence d'e-mails.", points: 5 },
      { question: "Que faites-vous du fichier issu du salon avant de l'utiliser ?", reponseAttendue: "Vérification de l'origine et de l'information donnée aux personnes, suppression des numéros personnels non nécessaires et des contacts de plus de 3 ans sans échange (référentiel CNIL), qualification des fonctions, import dans le CRM avec la source ; e-mails B2B en rapport avec la profession, avec identité de l'émetteur et lien d'opposition (article L34-5 du Code des postes et des communications électroniques).", points: 5 },
      { question: "Quel objectif fixez-vous pour le premier mois et comment le suivez-vous ?", reponseAttendue: "Objectif SMART, par exemple 6 rendez-vous qualifiés en 4 semaines avec les 15 cibles prioritaires ; suivi hebdomadaire dans le CRM : appels, joignabilité, rendez-vous obtenus et réalisés ; ajustement du script si le taux de rendez-vous reste sous 10 %.", points: 5 },
    ],
  },
  evaluationFinale: {
    titre: "Évaluation finale interne — mise en situation proche de l'épreuve du bloc 1 (étude de cas, tableau de bord, diaporama, simulation d'appel, entretien SWOT)",
    exercices: [
      {
        titre: "Partie 1 — Étude de cas : veille et matrice SWOT (C1)",
        consigne: "À partir du dossier documentaire fictif d'un nouveau secteur de Valvéo Industrie (articles de presse professionnelle, données de marché, fiches concurrents), réalisez les fiches de veille utiles et la matrice SWOT, puis la SWOT croisée et 3 axes stratégiques.",
        reponseAttendue: "Informations sélectionnées et sourcées, facteurs internes et externes correctement classés, croisements argumentés, axes reliés aux constats. Grille : sélection et fiabilité des informations 5 pts, justesse de la SWOT 6 pts, SWOT croisée 5 pts, axes stratégiques 4 pts.",
        points: 20,
      },
      {
        titre: "Partie 2 — Plan d'actions commerciales et diaporama de 10 à 12 diapositives (C2)",
        consigne: "Construisez le plan d'actions du trimestre (cible, objectifs SMART calculés par l'entonnoir inversé, actions, budget, planning, organisation du secteur) et présentez-le dans un diaporama de 10 à 12 diapositives.",
        reponseAttendue: "Objectifs cohérents et calculs justes, actions multicanales adaptées à la cible, budget respecté et coût par rendez-vous calculé, planning réaliste, diaporama lisible avec un message clé par diapositive. Grille : objectifs et calculs 5 pts, actions 5 pts, budget et planning 5 pts, diaporama 5 pts.",
        points: 20,
      },
      {
        titre: "Partie 3 — Simulation de prospection téléphonique observée (C3)",
        consigne: "Après 5 minutes de préparation sur une fiche prospect fictive, réalisez un appel de prospection avec le formateur dans le rôle du standard puis du responsable de production : présentation, accroche, découverte, traitement d'au moins deux objections, prise de rendez-vous ; saisissez ensuite la fiche CRM.",
        reponseAttendue: "Présentation claire et conforme (identité, objet), accroche orientée bénéfice, questions de découverte pertinentes, objections traitées sans agressivité, rendez-vous obtenu par une alternative et confirmé, saisie CRM complète et sans donnée superflue. Grille : présentation et barrage 4 pts, accroche 3 pts, découverte 4 pts, objections 5 pts, conclusion et CRM 4 pts.",
        points: 20,
      },
      {
        titre: "Partie 4 — Tableau de bord, analyse des écarts et actions correctives (C4)",
        consigne: "À partir des résultats fictifs d'un trimestre de prospection, construisez le tableau de bord (taux de l'entonnoir, coût par rendez-vous, coût d'acquisition, taux d'atteinte), analysez les écarts et proposez 4 actions correctives priorisées ; préparez le compte rendu destiné à la hiérarchie.",
        reponseAttendue: "Calculs justes, tableau lisible avec objectifs, réalisés et écarts, visualisation adaptée, causes analysées, actions avec responsable, échéance et indicateur, compte rendu factuel. Grille : calculs 6 pts, tableau de bord 4 pts, analyse des causes 4 pts, actions correctives 4 pts, compte rendu 2 pts.",
        points: 20,
      },
      {
        titre: "Partie 5 — Entretien sur la matrice SWOT et questionnement sur les productions, puis QCM de fin",
        consigne: "Entretien de 20 minutes avec le formateur : justifiez votre matrice SWOT, répondez aux questions sur votre diaporama et votre tableau de bord ; répondez ensuite au QCM de fin.",
        reponseAttendue: "Justifications précises (sources, classement interne / externe, lien SWOT-actions), réponses argumentées et chiffrées sur les productions, posture professionnelle, vocabulaire juste ; QCM de fin. Grille : maîtrise de la SWOT 6 pts, argumentation sur les productions 6 pts, posture et communication 4 pts, QCM de fin 4 pts.",
        points: 20,
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// Pack veille — textes réels uniquement
// ---------------------------------------------------------------------------
export const NTCB1_VEILLE_PACK: AIVeillePack = {
  reglementaire: [
    {
      lien: "https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique",
      titreLien: "CNIL — la prospection commerciale par courrier électronique",
      titre: "Prospection B2B par e-mail : intérêt légitime, information et droit d'opposition (article L34-5 du Code des postes et des communications électroniques)",
      date: "Juin 2026",
      commentaire: "En B2C, le consentement préalable est la règle ; en B2B, la prospection est possible si le message est en rapport avec la profession de la personne, qui doit être informée et pouvoir s'opposer simplement et gratuitement. Chaque message indique l'identité de l'émetteur et un moyen de se désinscrire.",
      exploitation: "Preuve : fiche mémo datée archivée au dossier Qualiopi. Action : mise à jour de l'exercice 6 (fichier de prospection) et de l'exercice 8 (e-mail de prospection), chapitre 4 du support.",
    },
    {
      lien: "https://www.cnil.fr/fr/prospection-commerciale-par-telephone-hors-automate-dappel-quelles-sont-les-regles",
      titreLien: "CNIL — prospection commerciale par téléphone (hors automate d'appel)",
      titre: "Démarchage téléphonique : consentement préalable des consommateurs depuis le 11 août 2026 (loi n° 2025-594 du 30 juin 2025, article 13)",
      date: "Septembre 2026",
      commentaire: "Depuis le 11 août 2026, les consommateurs ne peuvent plus être démarchés par téléphone sans consentement préalable, sauf contrat en cours ; les appels autorisés restent limités du lundi au vendredi, de 10 h à 13 h et de 14 h à 20 h. La prospection des professionnels, en rapport avec leur activité, reste possible sur la base de l'intérêt légitime, avec information et opposition simple.",
      exploitation: "Preuve : note de veille datée. Action : réécriture de la section « cadre juridique » du chapitre 4, mise à jour du QCM C3 et de la grille de la simulation d'appel.",
    },
    {
      lien: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
      titreLien: "EUR-Lex — règlement (UE) 2016/679 (RGPD)",
      titre: "RGPD : principes (article 5), intérêt légitime (article 6.1.f), information (articles 13 et 14), opposition à la prospection (article 21), sécurité (article 32)",
      date: "Mai 2026",
      commentaire: "Lecture des articles cités en formation pour justifier la structure d'une fiche prospect minimale, l'information au premier contact et l'enregistrement des oppositions dans le CRM ; complété par la loi n° 78-17 du 6 janvier 1978 relative à l'informatique, aux fichiers et aux libertés.",
      exploitation: "Preuve : extrait archivé. Action : mise à jour de la fiche prospect type et de la check-list « fichier conforme » de la boîte à outils.",
    },
    {
      lien: "https://www.cnil.fr/fr/",
      titreLien: "CNIL — référentiel relatif à la gestion des activités commerciales",
      titre: "Durée de conservation des données des prospects : 3 ans à compter de la collecte ou du dernier contact émanant du prospect (délibération n° 2021-131 du 23 septembre 2021)",
      date: "Avril 2026",
      commentaire: "Le référentiel de la CNIL sert de base pour fixer les durées de conservation dans le CRM et organiser la purge annuelle des prospects inactifs.",
      exploitation: "Preuve : note de veille datée. Action : ajout d'une étape de purge des contacts inactifs dans l'exercice 6 et dans le cas pratique intermédiaire.",
    },
    {
      lien: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006072050/",
      titreLien: "Légifrance — Code du travail",
      titre: "Formation à distance : article D6313-3-1 (assistance technique et pédagogique, activités, évaluations) et article L6353-1 (attestation de fin de formation)",
      date: "Mars 2026",
      commentaire: "La formation ouverte ou à distance suppose une assistance technique et pédagogique, une information sur les activités à réaliser et leur durée, et des évaluations qui jalonnent ou concluent l'action ; l'attestation mentionne les objectifs, la nature, la durée et les résultats de l'évaluation des acquis.",
      exploitation: "Preuve : note de veille datée. Action : vérification du protocole de classe virtuelle (test technique, émargement par demi-journée, relevé de connexion) et du modèle d'attestation.",
    },
  ],
  metier: [
    {
      lien: "https://www.francecompetences.fr/recherche/rncp/39063/",
      titreLien: "France Compétences — fiche RNCP39063",
      titre: "Titre professionnel Négociateur technico-commercial : bloc RNCP39063BC01 et modalités d'évaluation (mise en situation professionnelle, entretien technique sur une matrice SWOT)",
      date: "Novembre 2026",
      commentaire: "Vérification de l'intitulé exact du bloc, de ses quatre compétences (veille commerciale, plan d'actions commerciales, prospection d'un secteur défini, analyse des performances et actions correctives) et de la durée des épreuves ; fiche enregistrée jusqu'au 10 juin 2029.",
      exploitation: "Preuve : capture datée de la fiche. Action : alignement des objectifs, de la grille de l'évaluation finale interne et du chapitre 7 du support.",
    },
    {
      lien: "https://www.francetravail.fr/",
      titreLien: "France Travail",
      titre: "Offres de technico-commercial (codes ROME D1402, D1406, D1407) : compétences de prospection demandées",
      date: "Octobre 2026",
      commentaire: "Relevé des compétences citées dans les offres : prospection téléphonique, maîtrise d'un CRM, organisation de tournées, reporting ; elles confirment le poids du bloc 1 dans les recrutements.",
      exploitation: "Preuve : extraction datée. Action : ajustement des profils de besoins et des exemples du chapitre 1.",
    },
    {
      lien: "https://travail-emploi.gouv.fr/",
      titreLien: "Ministère du Travail — titres professionnels",
      titre: "Organisation des sessions de validation des titres professionnels et des blocs de compétences",
      date: "Septembre 2026",
      commentaire: "Suivi des informations du certificateur sur les titres professionnels : sessions de validation organisées par des centres agréés, jury de professionnels, capitalisation des blocs.",
      exploitation: "Preuve : note de veille. Action : mise à jour de la section « après la formation » du chapitre 7 et de l'information remise aux stagiaires.",
    },
    {
      lien: "https://www.apec.fr/",
      titreLien: "Apec",
      titre: "Fonctions commerciales B2B : évolution des attentes des recruteurs (prospection multicanale, outils numériques)",
      date: "Juillet 2026",
      commentaire: "Études et fiches métiers sur les fonctions commerciales : la prospection combine téléphone, e-mail et réseaux sociaux professionnels, avec un pilotage par indicateurs.",
      exploitation: "Preuve : synthèse archivée. Action : enrichissement de l'exercice 8 (prospection multicanale).",
    },
  ],
  technologique: [
    {
      lien: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
      titreLien: "EUR-Lex — règlement (UE) 2024/1689 sur l'intelligence artificielle",
      titre: "IA dans la prospection : obligations de transparence et calendrier d'application du règlement européen sur l'IA",
      date: "Août 2026",
      commentaire: "Les assistants conversationnels et contenus générés utilisés en prospection relèvent d'obligations de transparence (informer la personne qu'elle échange avec un système d'IA) ; l'application du règlement est progressive.",
      exploitation: "Preuve : journal de veille. Action : ajout des précautions d'usage de l'IA générative dans l'exercice 8 et le chapitre 4.",
    },
    {
      lien: "https://www.cnil.fr/fr/",
      titreLien: "CNIL — intelligence artificielle et données personnelles",
      titre: "Outils d'enrichissement de données et IA générative : vérifier l'origine des données et ne pas saisir de données personnelles dans un outil non maîtrisé",
      date: "Juin 2026",
      commentaire: "Les outils qui « trouvent » des e-mails ou des numéros de contacts doivent être utilisés avec prudence : origine licite des données, information des personnes, minimisation.",
      exploitation: "Preuve : note de veille. Action : mise à jour de la section « sources du fichier » du chapitre 4 et de la check-list fichier conforme.",
    },
    {
      lien: "https://www.francenum.gouv.fr/",
      titreLien: "France Num",
      titre: "Choisir et paramétrer un CRM : guides pour les TPE et PME",
      date: "Mai 2026",
      commentaire: "Guides publics sur l'équipement numérique des entreprises : CRM, automatisation des relances, tableaux de bord ; utilisés pour les démonstrations de pipeline et de reporting.",
      exploitation: "Preuve : extrait daté. Action : actualisation de la démonstration CRM de la classe virtuelle 5.",
    },
    {
      lien: "https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique",
      titreLien: "CNIL — prospection électronique",
      titre: "Séquences d'e-mails automatisées et social selling : rester conforme en automatisant",
      date: "Octobre 2026",
      commentaire: "Les outils d'e-mailing et d'automatisation des séquences doivent gérer la désinscription et la liste d'opposition ; les messages sur les réseaux sociaux professionnels restent personnalisés.",
      exploitation: "Preuve : journal de veille. Action : mise à jour de la séquence multicanale de l'exercice 8.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Amorçage des caches (aucun appel réseau)
// ---------------------------------------------------------------------------
export function seedNTCB1AICaches(f: FormationInfo = FORMATION_NTCB1): void {
  try {
    setCachedContentPack(f, NTCB1_CONTENT_PACK);
    setCachedEvalPack(f, NTCB1_EVAL_PACK);
    setCachedVeillePack(f, NTCB1_VEILLE_PACK);
  } catch {
    /* stockage indisponible : ignoré */
  }
}
