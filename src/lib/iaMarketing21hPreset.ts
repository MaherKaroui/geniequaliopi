/**
 * Preset complet « Développer son activité professionnelle avec l'intelligence artificielle dans son marketing de
 * contenus » — action de formation CERTIFIANTE de l'organisme ACADEMIA (SAS, 4 allée Jeanne Moreau, 92220 Bagneux ;
 * président et formateur IA : Diakaryaou THIAM), préparant à la certification enregistrée au Répertoire spécifique
 * sous le n° RS7439 (certificateur ONLINE SALES SUCCESS, enregistrement du 18/12/2025, échéance 18/12/2027,
 * NSF 324p et 326, formacodes 31028 et 34093).
 * 21 heures 100 % À DISTANCE : 3 journées de 7 h (9h00 – 12h30 et 13h30 – 17h00) en classes virtuelles synchrones
 * (Google Meet / Zoom) et exercices ; groupes de 1 à 8 personnes. Tarif non communiqué : aucun prix n'est écrit
 * (il figure sur le devis et la convention ou le contrat de formation).
 *
 * 100 % pré-rempli, AUCUN appel réseau / edge function IA :
 *  - 6 chapitres (un par module), compétences C1 à C6 de la fiche RS7439 ; fil rouge FICTIF : Karim BENALI,
 *    fondateur de « Vélos Brindille », atelier de réparation et de vente de vélos d'occasion à Montreuil (93)
 *  - AUCUN stagiaire pré-importé
 *  - Pack contenu : analyse des besoins, 12 mises en situation corrigées (2 par compétence, grille + points sur 20)
 *    et 6 QCM de 10 questions (un par compétence), ALTERNÉS : deux mises en situation puis un QCM, six fois ;
 *    jamais deux QCM à la suite, la liste commence par une mise en situation
 *  - Pack évaluation : QCM de positionnement de début (10 questions, corrigé expliqué), QCM de fin (10 questions),
 *    cas pratique intermédiaire (fin du module 4, jour 2), évaluation finale (jour 3) sur le modèle des épreuves
 *    de la certification : étude de cas puis soutenance orale, à distance, avec grille C1 à C6
 *  - Pack veille (réglementaire / métier / technologique)
 * Le support de cours (6 chapitres) est dans `iaMarketing21h/` ; les réponses propres à chaque stagiaire dans
 * `iaMarketing21hHumanized.ts`. Aucune donnée de satisfaction ni aucun taux de réussite n'est pré-rempli.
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
export const FORMATION_IAMC21: FormationInfo = {
  intitule: "Développer son activité professionnelle avec l'intelligence artificielle dans son marketing de contenus",
  codeRNCP: "RS7439",
  objectifs:
    "Formation certifiante de 21 heures, 100 % à distance, préparant à la certification « Développer son activité professionnelle avec l'intelligence artificielle dans son marketing de contenus », enregistrée au Répertoire spécifique sous le n° RS7439 (certificateur : ONLINE SALES SUCCESS). Objectif général : utiliser l'intelligence artificielle (IA) de façon responsable et conforme pour analyser son environnement, produire des contenus engageants, animer sa communauté, générer des prospects et piloter sa stratégie de marketing de contenus.\nObjectifs pédagogiques — à l'issue de la formation, le stagiaire sera capable de :\n- C1 — Analyser son environnement digital et concurrentiel à l'aide de l'IA afin de positionner son activité professionnelle dans une stratégie de marketing de contenu.\n- C2 — Produire des contenus digitaux engageants (texte, visuel, vidéo) et inclusifs à l'aide d'outils d'IA en respectant les règles éthiques et les algorithmes des plateformes sociales afin de développer sa visibilité en ligne.\n- C3 — Garantir le respect des normes de protection des données et d'éthique en vérifiant la conformité des mesures envisagées par rapport au cadre réglementaire national, européen et international, pour assurer une implémentation conforme du projet de transformation.\n- C4 — Animer sa communauté à l'aide de l'IA, en créant un calendrier de publication, en recyclant des contenus et en stimulant l'interaction, pour renforcer la présence digitale avec régularité et efficacité.\n- C5 — Mettre en place une stratégie d'acquisition de prospects via sa communauté en ligne à l'aide d'outils IA, en respectant les spécificités algorithmiques des réseaux sociaux afin de générer des opportunités commerciales.\n- C6 — Piloter l'amélioration continue de sa stratégie de contenus à l'aide de l'IA, en analysant les indicateurs de performance et en réalisant une veille active.",
  prerequis:
    "Être en charge de la démarche marketing de contenu de son activité et avoir une première expérience des réseaux sociaux (prérequis de la fiche RS7439). Vérification à l'inscription : test de positionnement (note minimale de 10/20), vérification de l'expérience sur le CV ou le profil LinkedIn et entretien avec un conseiller formation. Disposer d'un ordinateur avec micro et caméra et d'une connexion internet stable. Prérequis à la validation de la certification : avoir suivi le parcours de formation dans sa globalité.",
  duree: "21 heures (3 jours de 7 h)",
  dureeSaisiePrioritaire: true,
  modalites: "distanciel",
  tarif: "",
  programme:
    "Formation 100 % à distance, 3 journées de 7 h (9h00 – 12h30 et 13h30 – 17h00), en classes virtuelles synchrones (Google Meet / Zoom) avec le formateur, alternant apports, démonstrations sur écran partagé et exercices pratiques ; groupes de 1 à 8 personnes. Fil rouge : Karim BENALI, fondateur de « Vélos Brindille », atelier de réparation et de vente de vélos d'occasion à Montreuil (93), qui veut plus de réservations d'entretien et lancer un abonnement « entretien annuel » auprès des entreprises voisines (personnage et entreprise fictifs).\nJOUR 1 (7 h)\nModule 1 — Diagnostic digital et concurrentiel assisté par l'IA, positionnement et stratégie de contenu (C1, 3 h 30) : 9h00 – 12h30 ; accueil, présentation de la formation, de la certification RS7439 et de ses modalités d'évaluation, QCM de positionnement ; usages et limites de l'IA générative (hallucinations, biais, vérification humaine) ; rédiger un prompt structuré (contexte, rôle, tâche, format, contraintes, exemples) ; audit de sa présence digitale ; veille concurrentielle assistée par l'IA et vérification des sources ; analyses SWOT et PESTEL ; persona, proposition de valeur et positionnement ; objectifs SMART et choix argumenté des réseaux sociaux.\nModule 2 — Produire des contenus engageants et inclusifs avec l'IA (C2, 3 h 30) : 13h30 – 17h00 ; ligne éditoriale et piliers de contenu ; rédaction assistée par l'IA (posts, carrousels, articles, scripts) et relecture humaine ; visuels et vidéos courtes générés ou retouchés avec l'IA ; formats et signaux appréciés par les algorithmes des plateformes ; accessibilité (textes alternatifs, sous-titres, contrastes, écriture claire) et représentations inclusives ; règles éthiques et transparence sur les contenus générés.\nJOUR 2 (7 h)\nModule 3 — Données personnelles, éthique et conformité (C3, 3 h 30) : 9h00 – 12h30 ; RGPD (règlement (UE) 2016/679) et loi Informatique et Libertés : bases légales, information, durées de conservation, droits des personnes, sous-traitants ; recommandations de la CNIL ; données personnelles et confidentielles dans les prompts ; règlement européen sur l'IA (AI Act, règlement (UE) 2024/1689) et son calendrier d'application, obligations de transparence de l'article 50 ; droit d'auteur, droit à l'image et contenus générés ; DSA (règlement (UE) 2022/2065) et LCEN ; avis en ligne et influence commerciale (loi du 9 juin 2023) ; repères internationaux ; check-list de conformité du projet.\nModule 4 — Animer sa communauté avec l'IA (C4, 3 h 30) : 13h30 – 17h00 ; calendrier éditorial et rythme de publication ; recyclage et déclinaison des contenus ; stimuler l'interaction (questions, sondages, contenus générés par les clients) ; réponses aux commentaires et aux avis assistées par l'IA et validées ; modération et charte de communauté (13h30 – 16h15) ; cas pratique intermédiaire sur le fil rouge de « Vélos Brindille », corrigé en groupe (16h15 – 17h00).\nJOUR 3 (7 h)\nModule 5 — Acquisition de prospects via sa communauté (C5, 3 h 30) : 9h00 – 12h30 ; parcours du prospect et entonnoir de conversion ; lead magnet (contenu offert en échange d'un contact) et landing page (page d'atterrissage) ; formulaire de collecte conforme ; séquences de messages et de courriels ; social selling sur LinkedIn ; appels à l'action (CTA) ; règles de prospection B2B et B2C ; spécificités algorithmiques des réseaux sociaux.\nModule 6 — Piloter et améliorer, préparation à la certification (C6, 3 h 30) : 13h30 – 17h00 ; indicateurs de performance (KPI) et tableau de bord ; analyse assistée par l'IA et interprétation humaine ; tests A/B ; plan d'amélioration continue ; veille active (réglementaire, algorithmes, outils d'IA) ; préparation de l'étude de cas et de la soutenance orale de la certification RS7439 ; évaluation finale (étude de cas et soutenance orale), QCM de fin, questionnaire de satisfaction et bilan.",
  methodesEvaluation:
    "Positionnement à l'inscription : test de positionnement (note minimale de 10/20), vérification de l'expérience et entretien avec un conseiller formation. En ouverture : QCM de positionnement de 10 questions (une seule bonne réponse chacune, corrigé et expliqué), comparé au QCM de fin pour mesurer la progression, et questions ouvertes de positionnement. Évaluations en cours de formation alternant exercices pratiques et QCM : 12 mises en situation corrigées (deux par compétence, grille d'évaluation à points, barème sur 20) sur le fil rouge de Karim BENALI et de « Vélos Brindille » (personnage et entreprise fictifs), transposées ensuite à l'activité de chaque stagiaire, et un QCM corrigé de 10 questions par compétence (C1 à C6). Cas pratique intermédiaire en fin de module 4 (jour 2). Évaluation finale interne au jour 3, sur le modèle des épreuves de la certification : étude de cas à distance puis soutenance orale à distance, observées avec une grille par compétence (acquis, en cours d'acquisition, non acquis) ; QCM de fin (10 questions). Évaluation à chaud (questionnaire de satisfaction) et à froid. Certification RS7439 : les épreuves sont organisées par le certificateur ONLINE SALES SUCCESS selon son référentiel — étude de cas en distanciel et soutenance orale en distanciel, devant un jury composé d'un représentant du certificateur et d'un professionnel de la vente ayant l'expérience de l'IA ou d'un professionnel de l'IA ayant une expérience commerciale ; la grille d'évaluation officielle est communiquée par le certificateur. Prérequis à la validation : avoir suivi le parcours dans sa globalité. Un certificat de réalisation et une attestation de fin de formation sont remis à chaque stagiaire.",
  moyensPedagogiques:
    "Formation 100 % à distance en classes virtuelles synchrones (Google Meet / Zoom) animées par Diakaryaou THIAM, formateur en intelligence artificielle : partage d'écran, tableau blanc, sondages, salles de travail en sous-groupes, conversation écrite. Le lien de connexion et le guide de connexion sont envoyés avec la convocation ; un test technique est proposé avant le premier jour. Méthodes actives : apports courts, démonstrations commentées, mises en situation sur le fil rouge de Karim BENALI et de « Vélos Brindille » (personnage et entreprise fictifs), transposition au projet de chaque stagiaire, QCM corrigés, retours individualisés. Outils présentés par catégories, de façon neutre : assistants conversationnels d'IA générative (ChatGPT, Mistral Le Chat, Gemini, Claude), outils de création graphique et vidéo assistée par l'IA (Canva, CapCut), outils de planification et d'analyse des réseaux sociaux, tableurs, outils de formulaires et d'emailing. Supports remis : support de cours en 6 chapitres (un par module) avec quiz et cas pratiques corrigés, bibliothèque de prompts, modèles (persona, calendrier éditorial, check-list RGPD et AI Act, tableau de bord des KPI), trame de préparation de l'étude de cas et de la soutenance. Ressources officielles : CNIL, EUR-Lex, Légifrance, fiche RS7439 sur le site de France Compétences.",
  publicVise:
    "Indépendants, dirigeants de TPE et professionnels de TPE en charge du marketing de contenus, souhaitant intégrer l'intelligence artificielle à leur démarche et préparer la certification RS7439. Accessibilité : formation ouverte aux personnes en situation de handicap ; le référent handicap de l'organisme étudie avec chaque candidat, dès l'entretien, les adaptations possibles (supports accessibles, rythme, pauses, sous-titrage, modalités d'évaluation et aménagement des épreuves de certification) et, si besoin, oriente vers les partenaires spécialisés.",
  delaiAcces:
    "Inscription après le test de positionnement, la vérification de l'expérience et l'entretien avec un conseiller formation, dans la limite des places disponibles (groupes de 1 à 8 personnes). Financement par le compte personnel de formation (CPF) : délai de 11 jours ouvrés entre l'inscription et l'entrée en formation. Financement personnel : contrat de formation professionnelle, délai de rétractation de 10 jours à compter de sa signature, aucun paiement avant l'expiration de ce délai (articles L6353-5 et L6353-6 du Code du travail). Le tarif est indiqué sur le devis et sur la convention ou le contrat de formation. La convocation, avec le lien de la classe virtuelle, est envoyée avant le premier jour.",
  dateDebut: "2027-02-15",
  dateFin: "2027-02-17",
  lieu: "Google Meet / Zoom",
  nombreParticipants: "8",
  formateur: "Diakaryaou THIAM",
};

// ---------------------------------------------------------------------------
// Analyse des besoins (pack contenu)
// ---------------------------------------------------------------------------
const BESOINS_LIST = [
  "Comprendre les usages et les limites de l'IA générative et rédiger des prompts structurés, en vérifiant chaque résultat.",
  "Analyser sa présence digitale et ses concurrents avec l'IA, puis définir son persona, son positionnement et des objectifs SMART.",
  "Produire avec l'IA des contenus engageants (texte, visuel, vidéo) adaptés à chaque réseau social et à ses algorithmes.",
  "Rendre ses contenus accessibles et inclusifs, et signaler de façon transparente les contenus générés ou retouchés par l'IA.",
  "Protéger les données personnelles (RGPD, CNIL) et ne jamais confier de données confidentielles à un outil d'IA sans garanties.",
  "Connaître le règlement européen sur l'IA, le droit d'auteur, le droit à l'image et les règles sur les avis et l'influence commerciale.",
  "Construire un calendrier éditorial, recycler ses contenus et animer sa communauté avec régularité.",
  "Concevoir un lead magnet, une landing page et des séquences de messages pour générer des prospects, dans le respect des règles de prospection.",
  "Suivre ses indicateurs de performance, mener des tests A/B et organiser une veille active.",
  "Se préparer aux épreuves de la certification RS7439 : étude de cas et soutenance orale à distance.",
];

const SYNTHESE_HTML = `
<p>L'analyse des besoins est conduite avant la formation (test de positionnement à l'inscription avec une note minimale de 10/20, vérification de l'expérience sur le CV ou le profil LinkedIn, entretien avec un conseiller formation : activité, réseaux sociaux utilisés, pratique actuelle de l'IA, objectifs commerciaux, équipement informatique, mode de financement, besoins d'adaptation) puis à l'ouverture du jour 1 : QCM de positionnement de 10 questions (comparé au QCM de fin pour mesurer la progression), questions ouvertes et tour de table en classe virtuelle. Les groupes, de 1 à 8 personnes, réunissent le plus souvent des indépendants et des dirigeants de TPE qui publient déjà sur les réseaux sociaux sans stratégie formalisée et qui utilisent l'IA de façon ponctuelle.</p>
<ul>
  <li><strong>Stratégie et production (C1, C2)</strong> : les prompts sont souvent improvisés et les résultats de l'IA rarement vérifiés ; la formation structure le prompt, l'analyse concurrentielle et la ligne éditoriale.</li>
  <li><strong>Conformité (C3)</strong> : RGPD, transparence sur les contenus générés, droit à l'image et règles sur les avis sont peu connus ; ce sont des points prioritaires.</li>
  <li><strong>Communauté, prospects et pilotage (C4, C5, C6)</strong> : la régularité, la conversion des abonnés en prospects et la lecture des indicateurs sont les principales difficultés exprimées ; la formation outille chaque étape et prépare l'étude de cas et la soutenance de la certification.</li>
</ul>
<p>Karim BENALI, fondateur de « Vélos Brindille », atelier de réparation et de vente de vélos d'occasion à Montreuil (personnage et entreprise fictifs), sert de point de départ à chaque mise en situation, avant la transposition à l'activité de chaque stagiaire.</p>`;

const ADAPTATIONS_HTML = `
<p><strong>Adaptations pédagogiques décidées à l'issue de l'analyse des besoins :</strong></p>
<ul>
  <li><strong>Transposition au projet de chacun</strong> : chaque mise en situation est d'abord réalisée sur le fil rouge de « Vélos Brindille », puis appliquée à l'activité du stagiaire, qui constitue ainsi la matière de son étude de cas.</li>
  <li><strong>Classe virtuelle en petit groupe</strong> : 1 à 8 personnes, partage d'écran du stagiaire pendant les exercices, corrections individuelles, salles de sous-groupes.</li>
  <li><strong>Niveaux hétérogènes en IA</strong> : bibliothèque de prompts de départ pour les débutants, défis complémentaires pour les plus avancés.</li>
  <li><strong>Préparation à la certification</strong> : entraînement à l'étude de cas et soutenance blanche à distance au jour 3.</li>
  <li><strong>Accessibilité</strong> : référent handicap présenté dès l'entretien ; supports transmis à l'avance, sous-titrage automatique de la classe virtuelle, pauses, adaptations étudiées au cas par cas, y compris pour les épreuves.</li>
</ul>`;

// ---------------------------------------------------------------------------
// Mises en situation (12), corrigées avec grille et points
// ---------------------------------------------------------------------------
/** Grille commune : critères notés, total sur 20. */
const grille = (criteres: [string, number][]) =>
  `\nGrille d'évaluation (sur 20) : ${criteres.map(([c, p]) => `${c} — ${p} pts`).join(" ; ")}.`;

/** 12 mises en situation (deux par compétence, C1 à C6) sur le fil rouge de « Vélos Brindille » (fictif), corrigés formateur. */
export const IAMC21_EXERCICES: AIContentExercise[] = [
  {
    titre: "Exercice 1 — C1 : audit digital et veille concurrentielle de « Vélos Brindille » avec l'IA",
    consigne:
      "Karim BENALI, fondateur de « Vélos Brindille » à Montreuil (personnage et entreprise fictifs), publie au hasard sur Instagram et Facebook ; sa fiche Google Business Profile compte 23 avis et son site vitrine n'a pas été mis à jour depuis un an. Il vous demande un diagnostic. 1. Rédigez un prompt structuré pour qu'un assistant d'IA vous aide à auditer sa présence digitale. 2. Listez les informations à vérifier vous-même, et comment. 3. Proposez une méthode de veille concurrentielle sur trois concurrents locaux avec l'IA. 4. Présentez une matrice SWOT de l'activité en deux lignes par case.",
    reponseAttendue:
      "Prompt : contexte (atelier de réparation et de vente de vélos d'occasion à Montreuil, 2 salariés, clientèle de particuliers et projet B2B), rôle (consultant en marketing digital), tâche (audit des canaux : réseaux sociaux, fiche Google, site), format (tableau forces, faiblesses, priorités), contraintes (ne pas inventer de chiffres, signaler ce qui doit être vérifié), exemples éventuels ; aucune donnée personnelle de clients dans le prompt.\nVérifications : nombre d'abonnés, fréquence et date des dernières publications, taux d'engagement, note et réponses aux avis, horaires et informations de la fiche Google, mentions légales et lisibilité mobile du site ; contrôle direct sur les comptes et les sites, l'IA pouvant se tromper ou inventer (hallucinations).\nVeille : identification de trois concurrents (ateliers et magasins de cycles proches, enseignes de sport), relevé de leurs offres, prix affichés, formats publiés et avis clients ; synthèse demandée à l'IA à partir des données relevées, sources notées et datées.\nSWOT : forces (expertise de réparation, réemploi, proximité), faiblesses (publications irrégulières, site daté), opportunités (essor du vélo en ville, entreprises voisines, forfait mobilités durables), menaces (enseignes nationales, saisonnalité)." +
      grille([["Prompt structuré et sans donnée sensible", 6], ["Vérifications humaines des résultats", 5], ["Méthode de veille concurrentielle sourcée", 4], ["SWOT pertinente", 5]]),
    points: 20,
  },
  {
    titre: "Exercice 2 — C1 : persona, positionnement et objectifs SMART de l'offre « entretien annuel »",
    consigne:
      "Karim veut lancer un abonnement « entretien annuel » pour les salariés cyclistes des entreprises voisines de Montreuil. 1. Construisez avec l'aide de l'IA le persona principal de cette offre B2B et indiquez ce que vous vérifiez. 2. Rédigez la proposition de valeur et le positionnement en trois phrases. 3. Fixez deux objectifs SMART pour les trois prochains mois. 4. Choisissez les réseaux sociaux prioritaires et justifiez votre choix.",
    reponseAttendue:
      "Persona : par exemple une responsable des ressources humaines ou un office manager d'une PME de 20 à 80 salariés, qui cherche à favoriser la mobilité douce et la qualité de vie au travail ; besoins (simplicité, budget maîtrisé, preuve d'utilité pour les salariés), freins (temps, coût, organisation), canaux (LinkedIn, réseaux d'entreprises locaux) ; le persona généré par l'IA est confronté à des échanges réels avec des entreprises et n'est pas un portrait inventé.\nProposition de valeur : un atelier de proximité qui entretient les vélos des salariés sur un rythme convenu, pour réduire les pannes et encourager le vélo ; positionnement local, réemploi et service, distinct des grandes enseignes.\nSMART : obtenir 5 rendez-vous de présentation avec des entreprises dans un rayon de 3 km d'ici trois mois ; atteindre 150 abonnés sur la page LinkedIn de l'atelier en trois mois, avec un post par semaine.\nRéseaux : LinkedIn pour la cible B2B, fiche Google Business Profile pour la proximité, Instagram conservé pour les particuliers ; choix argumenté selon l'audience et le temps disponible." +
      grille([["Persona complet et vérifié", 6], ["Proposition de valeur et positionnement", 5], ["Objectifs SMART", 5], ["Choix des réseaux justifié", 4]]),
    points: 20,
  },
  {
    titre: "Exercice 3 — C2 : rédiger avec l'IA un carrousel Instagram et un post LinkedIn accessibles",
    consigne:
      "Karim souhaite un carrousel Instagram « 5 signes que votre vélo a besoin d'une révision » et un post LinkedIn annonçant l'offre aux entreprises. 1. Rédigez le prompt de création du carrousel. 2. Quelles corrections apportez-vous au texte proposé par l'IA ? 3. Adaptez le message au post LinkedIn, avec un appel à l'action. 4. Quelles mesures d'accessibilité et d'inclusion appliquez-vous ?",
    reponseAttendue:
      "Prompt : rôle (rédacteur pour un atelier de vélos de quartier), cible (cyclistes urbains de Montreuil), objectif (pédagogie puis prise de rendez-vous), format (6 diapositives : accroche, 5 signes, appel à l'action), ton (simple, chaleureux, vouvoiement), contraintes (phrases courtes, pas de promesse non vérifiée, pas d'anglicisme inutile).\nCorrections : vérification technique de chaque signe par Karim, suppression des affirmations inexactes ou trop générales, ajout de l'expérience de l'atelier, harmonisation du ton de la marque ; le texte final relève de la responsabilité de l'entreprise.\nLinkedIn : accroche orientée bénéfice employeur, problème (vélos en panne, salariés qui renoncent), solution (entretien annuel sur place ou à l'atelier), preuve (expérience de l'atelier), appel à l'action clair (prendre un rendez-vous de présentation), un à trois hashtags pertinents.\nAccessibilité : texte alternatif pour chaque visuel, contrastes suffisants, police lisible, emojis limités et non porteurs du sens, hashtags en majuscule à chaque mot, langage clair ; inclusion : diversité des cyclistes représentés, écriture non stéréotypée." +
      grille([["Prompt complet", 5], ["Relecture et correction humaines", 5], ["Adaptation LinkedIn et appel à l'action", 5], ["Accessibilité et inclusion", 5]]),
    points: 20,
  },
  {
    titre: "Exercice 4 — C2 : script de vidéo courte et visuel générés avec l'IA, éthique et algorithmes",
    consigne:
      "Karim veut publier une vidéo verticale de 30 secondes « avant / après » d'une révision, et un visuel d'atelier généré par l'IA pour une publicité locale. 1. Rédigez le script minuté de la vidéo. 2. Quels éléments favorisent sa diffusion par l'algorithme de la plateforme ? 3. Quelles règles éthiques et de transparence appliquez-vous au visuel généré par l'IA ? 4. Comment rendez-vous la vidéo accessible ?",
    reponseAttendue:
      "Script : 0-3 s accroche visuelle (vélo rouillé, question à l'écran) ; 3-20 s étapes clés de la révision filmées dans l'atelier ; 20-27 s résultat et bénéfice ; 27-30 s appel à l'action (réserver en ligne) ; ton naturel, prises de vue réelles.\nAlgorithme : accroche dans les premières secondes, format vertical, durée courte qui favorise le visionnage complet, sous-titres, son ou musique libre de droits, publication aux heures d'activité de l'audience, réponses rapides aux commentaires ; aucune pratique artificielle (achat d'abonnés, pods d'engagement).\nÉthique et transparence : ne pas présenter une image générée comme une photo réelle de l'atelier ou d'un client ; mention claire « image générée par IA » ; pas de faux avant / après ; vérification des droits d'usage de l'outil ; pas de stéréotypes ; obligations de transparence du règlement européen sur l'IA pour les contenus hypertruqués.\nAccessibilité : sous-titres synchronisés et relus, texte à l'écran contrasté, description du contenu dans la légende, pas d'effets clignotants." +
      grille([["Script minuté et réaliste", 5], ["Leviers algorithmiques justifiés", 5], ["Éthique et transparence du visuel", 6], ["Accessibilité de la vidéo", 4]]),
    points: 20,
  },
  {
    titre: "Exercice 5 — C3 : formulaire de devis entreprise et données dans les outils d'IA (RGPD)",
    consigne:
      "Karim crée un formulaire « devis entreprise » sur son site et veut coller la liste des contacts reçus dans un assistant d'IA pour rédiger des relances personnalisées. 1. Quelles données collectez-vous, sur quelle base légale, et que dit la mention d'information ? 2. Fixez une durée de conservation et décrivez l'exercice des droits. 3. Que pensez-vous de l'idée de coller la liste des contacts dans l'assistant d'IA ? 4. Que vérifiez-vous chez les prestataires (formulaire, emailing, IA) ?",
    reponseAttendue:
      "Données : seules les données utiles (nom de l'entreprise, nom et fonction du contact, courriel professionnel, téléphone facultatif, nombre de salariés cyclistes, message) ; base légale : mesures précontractuelles à la demande de la personne pour le devis, intérêt légitime ou consentement pour la prospection selon les cas ; mention d'information : identité du responsable de traitement, finalités, base légale, destinataires, durée de conservation, droits et contact, droit d'introduire une réclamation auprès de la CNIL.\nConservation : durée limitée et justifiée (par exemple trois ans après le dernier contact pour un prospect, selon les recommandations de la CNIL) ; droits d'accès, de rectification, d'effacement, d'opposition, traités dans un délai d'un mois.\nAssistant d'IA : à éviter en l'état ; pseudonymiser ou ne pas transmettre de données personnelles, utiliser un outil dont les conditions garantissent la non-réutilisation des données et un encadrement contractuel ; principe de minimisation ; relecture humaine de chaque message.\nPrestataires : contrat de sous-traitance (article 28 du RGPD), sécurité, lieu d'hébergement et transferts hors Union européenne encadrés, registre des traitements tenu à jour." +
      grille([["Données minimisées, base légale et information", 6], ["Durée de conservation et droits", 4], ["Analyse du risque lié à l'outil d'IA", 6], ["Vérification des prestataires", 4]]),
    points: 20,
  },
  {
    titre: "Exercice 6 — C3 : check-list de conformité d'une campagne (AI Act, droit à l'image, avis, influence)",
    consigne:
      "Pour sa campagne de printemps, Karim prévoit : une photo d'un client sur son vélo réparé, un visuel de vélo généré par l'IA, la publication d'avis clients sur son site et une collaboration rémunérée avec une créatrice de contenu locale. 1. Quelles autorisations et mentions sont nécessaires pour la photo du client et pour les avis ? 2. Quelles règles de transparence s'appliquent au visuel généré ? 3. Quelles obligations entourent la collaboration avec la créatrice ? 4. Présentez une check-list de conformité en six points.",
    reponseAttendue:
      "Photo : droit à l'image (article 9 du Code civil) : autorisation écrite du client précisant l'usage, les supports et la durée ; possibilité de retrait. Avis : avis authentiques uniquement, jamais d'avis fictifs ou achetés (pratique commerciale trompeuse) ; information sur l'existence ou non d'une procédure de contrôle des avis (Code de la consommation) ; pas de suppression des avis négatifs pour tromper.\nVisuel généré : mention claire de l'usage de l'IA ; le règlement (UE) 2024/1689 impose une transparence sur les contenus hypertruqués (article 50, applicable à partir du 2 août 2026) ; vérification des conditions d'utilisation de l'outil et absence de reprise d'une œuvre protégée (droit d'auteur, Code de la propriété intellectuelle).\nInfluence : loi n° 2023-451 du 9 juin 2023 : mention explicite « Publicité » ou « Collaboration commerciale » visible pendant toute la publication, mention « Image retouchée » ou « Image virtuelle » lorsque c'est le cas, contrat écrit, produits et allégations licites.\nCheck-list : autorisation d'image signée ; avis authentiques et information sur leur contrôle ; mention des contenus générés par l'IA ; droits des œuvres et des outils vérifiés ; mention de la collaboration commerciale ; données des participants traitées conformément au RGPD." +
      grille([["Droit à l'image et avis", 5], ["Transparence des contenus générés", 5], ["Influence commerciale", 5], ["Check-list complète et datée", 5]]),
    points: 20,
  },
  {
    titre: "Exercice 7 — C4 : calendrier éditorial d'un mois construit avec l'IA",
    consigne:
      "Karim dispose d'environ deux heures par semaine pour ses réseaux sociaux. 1. Définissez quatre piliers de contenu pour « Vélos Brindille ». 2. Rédigez le prompt qui demande à l'IA un calendrier de mars. 3. Présentez le calendrier sur quatre semaines (réseau, format, sujet, objectif). 4. Comment organisez-vous la production et la validation pour tenir le rythme ?",
    reponseAttendue:
      "Piliers : conseils d'entretien (pédagogie), coulisses de l'atelier (confiance), vélos d'occasion disponibles (vente), offre entreprises et témoignages (B2B et preuve).\nPrompt : contexte de l'atelier et des cibles, piliers, réseaux retenus, fréquence réaliste (trois publications par semaine), temps forts (retour du printemps, semaine européenne de la mobilité si pertinente), format tableau, consigne de proposer des idées à valider et non des faits.\nCalendrier : par exemple chaque semaine un conseil en carrousel sur Instagram, une vidéo courte de l'atelier, un post LinkedIn sur l'offre entreprises ; une semaine avec un témoignage client autorisé ; objectif indiqué pour chaque publication (portée, interaction, prise de rendez-vous).\nOrganisation : une séance de production par semaine, contenus préparés par lots, programmation avec un outil de planification, relecture humaine avant publication, temps réservé aux réponses aux commentaires ; calendrier ajusté chaque mois selon les résultats." +
      grille([["Piliers de contenu pertinents", 4], ["Prompt de planification", 5], ["Calendrier cohérent et réaliste", 7], ["Organisation de la production", 4]]),
    points: 20,
  },
  {
    titre: "Exercice 8 — C4 : recycler un contenu et répondre aux commentaires et aux avis",
    consigne:
      "Chez « Vélos Brindille », le carrousel « 5 signes que votre vélo a besoin d'une révision » a très bien fonctionné. Le même mois, un client laisse un avis négatif : « Réparation trop longue, personne ne répond au téléphone. » Sous une vidéo, un internaute publie un commentaire insultant. 1. Proposez trois déclinaisons du carrousel sur d'autres formats ou réseaux. 2. Comment utilisez-vous l'IA pour préparer la réponse à l'avis, et que vérifiez-vous ? 3. Rédigez la réponse publique. 4. Comment traitez-vous le commentaire insultant ?",
    reponseAttendue:
      "Recyclage : vidéo courte où Karim montre les 5 signes ; post LinkedIn « ce que la révision annuelle évite à vos salariés » ; article ou fiche conseil sur le site, avec lien depuis la fiche Google ; adaptation du format, du ton et de la longueur à chaque réseau, mise à jour des informations.\nIA : demander plusieurs propositions de réponse empathique et factuelle, sans donnée personnelle du client ; vérifier les faits (délai réel, cause), personnaliser, ne jamais publier une réponse générique non relue.\nRéponse : remerciement, reconnaissance du désagrément, explication brève sans se justifier longuement, mesure corrective (rappel des horaires, prise de rendez-vous en ligne, SMS d'avancement), invitation à poursuivre l'échange en privé, signature de Karim.\nCommentaire insultant : application de la charte de communauté publiée, masquage ou suppression, signalement à la plateforme si nécessaire, pas de réponse à chaud ; les critiques argumentées sont conservées et traitées." +
      grille([["Déclinaisons adaptées aux formats", 5], ["Usage encadré de l'IA et vérification", 5], ["Réponse publique professionnelle", 6], ["Modération selon la charte", 4]]),
    points: 20,
  },
  {
    titre: "Exercice 9 — C5 : lead magnet et landing page pour l'offre entreprises",
    consigne:
      "Karim veut collecter des contacts d'entreprises intéressées par l'abonnement « entretien annuel ». 1. Proposez un lead magnet adapté à la cible B2B. 2. Décrivez la structure de la landing page. 3. Rédigez avec l'IA trois variantes d'appel à l'action et choisissez-en une. 4. Comment diffusez-vous la landing page via la communauté en ligne en tenant compte des algorithmes ?",
    reponseAttendue:
      "Lead magnet : guide pratique « Encourager le vélo dans votre entreprise : entretien, sécurité et aides » (check-list, retours d'expérience, présentation de l'offre), rédigé avec l'aide de l'IA, vérifié et sourcé, ou diagnostic gratuit de la flotte de vélos des salariés.\nLanding page : titre orienté bénéfice, sous-titre, trois bénéfices, preuve (témoignages authentiques autorisés), aperçu du guide, formulaire court (nom, entreprise, courriel professionnel), mention d'information RGPD et lien vers la politique de confidentialité, appel à l'action unique, version mobile soignée.\nCTA : par exemple « Recevoir le guide », « Je télécharge le guide gratuit », « Planifier un diagnostic » ; choix d'un verbe d'action clair et cohérent avec l'offre, à confirmer par un test A/B.\nDiffusion : posts LinkedIn natifs avec le lien en commentaire ou en fin de texte selon les pratiques observées de la plateforme, carrousel extrait du guide, publication sur la fiche Google, partage par les entreprises clientes, mention dans la signature des courriels ; mesure du taux de conversion de la page." +
      grille([["Lead magnet adapté à la cible", 5], ["Landing page complète et conforme", 6], ["Appels à l'action pertinents", 4], ["Diffusion adaptée aux algorithmes", 5]]),
    points: 20,
  },
  {
    titre: "Exercice 10 — C5 : séquence de messages et social selling sur LinkedIn",
    consigne:
      "Quinze responsables d'entreprises ont téléchargé le guide. Karim veut les transformer en rendez-vous et prospecter aussi sur LinkedIn. 1. Construisez une séquence de trois courriels sur trois semaines. 2. Quelles règles s'appliquent à la prospection par courriel auprès de professionnels, et auprès de particuliers ? 3. Décrivez une démarche de social selling sur LinkedIn en quatre étapes. 4. Quel rôle confiez-vous à l'IA dans cette démarche, et quelles limites fixez-vous ?",
    reponseAttendue:
      "Séquence : J+0 envoi du guide et remerciement ; J+7 conseil utile et témoignage d'une entreprise cliente autorisé ; J+14 proposition d'un rendez-vous de présentation ou d'un diagnostic, avec un lien de prise de rendez-vous ; objet clair, message court, lien de désinscription dans chaque courriel.\nRègles : auprès de professionnels, information de la personne et possibilité de s'opposer simplement, message en rapport avec sa fonction ; auprès de particuliers, consentement préalable sauf exception du client existant pour des produits analogues (article L34-5 du Code des postes et des communications électroniques) ; identité de l'expéditeur et désinscription toujours présentes.\nSocial selling : profil de Karim optimisé et orienté clients ; publication régulière de contenus utiles ; interactions sincères avec les publications des prospects ; invitation personnalisée puis échange sans argumentaire automatique, proposition de rendez-vous quand l'intérêt est exprimé.\nIA : aide à la rédaction de variantes, à la personnalisation à partir d'informations publiques et professionnelles, à la synthèse des échanges ; limites : pas d'automatisation massive contraire aux conditions de la plateforme, pas de données sensibles dans les outils, relecture et envoi par Karim." +
      grille([["Séquence de courriels cohérente", 5], ["Règles de prospection exactes", 5], ["Démarche de social selling", 5], ["Usage encadré de l'IA", 5]]),
    points: 20,
  },
  {
    titre: "Exercice 11 — C6 : tableau de bord des KPI et analyse des résultats",
    consigne:
      "Bilan de mars pour « Vélos Brindille » : Instagram, 12 publications, 9 600 impressions, 4 200 comptes touchés, 310 interactions ; LinkedIn, 4 publications, 2 100 impressions, 95 interactions ; landing page, 640 visites et 32 téléchargements du guide ; 6 rendez-vous entreprises obtenus, dont 2 abonnements signés. 1. Calculez le taux d'engagement de chaque réseau par rapport aux impressions et le taux de conversion de la landing page. 2. Construisez un tableau de bord de six KPI reliés aux objectifs. 3. Comment utilisez-vous l'IA pour analyser ces données, et que vérifiez-vous ? 4. Quelles décisions proposez-vous pour avril ?",
    reponseAttendue:
      "Calculs : Instagram 310 / 9 600 ≈ 3,2 % ; LinkedIn 95 / 2 100 ≈ 4,5 % ; conversion de la landing page 32 / 640 = 5 % ; 6 rendez-vous pour 32 contacts soit environ 19 %, et 2 abonnements sur 6 rendez-vous soit environ 33 %.\nTableau de bord : portée (comptes touchés), taux d'engagement par réseau, croissance des abonnés de la page LinkedIn, visites et taux de conversion de la landing page, nombre de rendez-vous, nombre d'abonnements signés ; chaque KPI relié à un objectif SMART, avec une valeur de départ, une cible et une fréquence de suivi.\nIA : export des statistiques sans données personnelles, demande de synthèse et d'hypothèses, contrôle des calculs, interprétation par Karim qui connaît le contexte (saison, actualité) ; une corrélation n'est pas une preuve de cause.\nDécisions : renforcer LinkedIn, qui engage mieux la cible B2B ; tester une nouvelle accroche de landing page ; relancer les rendez-vous non signés ; garder les formats Instagram les plus performants et alléger les autres." +
      grille([["Calculs exacts", 6], ["Tableau de bord relié aux objectifs", 5], ["Analyse assistée et vérifiée", 4], ["Décisions argumentées", 5]]),
    points: 20,
  },
  {
    titre: "Exercice 12 — C6 : test A/B, veille active et plan d'amélioration continue",
    consigne:
      "Karim hésite entre deux titres pour sa landing page et se sent dépassé par l'évolution des outils et des règles. 1. Concevez un test A/B sur le titre de la landing page. 2. Organisez une veille active sur trois thèmes avec des sources fiables et un rythme réaliste. 3. Comment utilisez-vous l'IA dans cette veille, et avec quelles précautions ? 4. Rédigez un plan d'amélioration continue sur trois mois.",
    reponseAttendue:
      "Test A/B : une seule variable modifiée (le titre), deux versions affichées en alternance ou sur deux périodes comparables, indicateur unique (taux de conversion), durée et volume suffisants avant de conclure, résultat consigné, version gagnante conservée puis nouveau test.\nVeille : réglementaire (CNIL, EUR-Lex pour le règlement sur l'IA, DGCCRF, Légifrance), métier et algorithmes (blogs et annonces officielles des plateformes, études sectorielles du vélo), technologique (nouveautés des outils d'IA) ; alertes et abonnements, 30 minutes par semaine, fiche de veille datée avec source, information retenue et action décidée.\nIA : résumé d'articles fournis, comparaison d'outils, détection de tendances ; précautions : retour systématique à la source officielle, date de l'information, pas de décision sur la seule base d'une réponse de l'IA.\nPlan : mois 1 test A/B du titre et mise à jour de la fiche Google ; mois 2 nouveau format vidéo et témoignage entreprise ; mois 3 bilan des KPI, ajustement du calendrier et des objectifs ; revue mensuelle du tableau de bord et de la fiche de veille." +
      grille([["Test A/B rigoureux", 6], ["Veille organisée et sourcée", 5], ["Usage critique de l'IA", 4], ["Plan d'amélioration daté", 5]]),
    points: 20,
  },
];

// ---------------------------------------------------------------------------
// QCM (10 questions chacun), un par compétence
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
  ["Un assistant d'IA donne un chiffre précis sur votre marché sans citer de source. Vous :", ["L'utilisez tel quel", "Le vérifiez auprès d'une source fiable avant de l'utiliser", "Le publiez en précisant qu'il vient de l'IA", "Le doublez pour être prudent"], 1],
  ["Une « hallucination » d'une IA générative désigne :", ["Une réponse inventée ou fausse présentée avec assurance", "Une image très colorée", "Une panne du serveur", "Une réponse trop courte"], 0],
  ["Un prompt structuré précise notamment :", ["Uniquement le nom de l'outil", "Le prix de l'abonnement", "Le contexte, la tâche, le format attendu et les contraintes", "La date du jour"], 2],
  ["La matrice SWOT distingue :", ["Les clients, les fournisseurs, les salariés et les banques", "Les réseaux sociaux par audience", "Les prix de quatre concurrents", "Les forces, faiblesses, opportunités et menaces"], 3],
  ["L'analyse PESTEL étudie :", ["L'environnement politique, économique, social, technologique, écologique et légal", "La performance des publications", "Le persona principal", "Les mots-clés d'un site"], 0],
  ["Un persona est :", ["Un client réel nommé publiquement", "Un portrait représentatif du client cible, construit à partir de données réelles", "Un compte de réseau social", "Un concurrent direct"], 1],
  ["Un objectif SMART est :", ["Simple, moderne, attractif, rapide, tendance", "Formulé sans échéance", "Spécifique, mesurable, atteignable, réaliste et temporellement défini", "Toujours exprimé en chiffre d'affaires"], 2],
  ["Pour une offre destinée aux entreprises, le réseau social souvent le plus pertinent est :", ["Un réseau de jeux vidéo", "Aucun réseau", "Le réseau le plus populaire chez les adolescents", "LinkedIn"], 3],
  ["Une veille concurrentielle utile :", ["Note les sources et la date de chaque information relevée", "Copie les publications des concurrents", "Se fait une fois pour toutes", "Repose uniquement sur l'IA"], 0],
  ["Vrai ou faux : il faut éviter de saisir des données confidentielles de clients dans un assistant d'IA dont on ne maîtrise pas les conditions d'utilisation.", VF, 0],
];

const QCM_C2: Q[] = [
  ["Un texte rédigé par l'IA pour vos réseaux sociaux :", ["Est publié sans relecture", "Est relu, vérifié et adapté au ton de la marque avant publication", "Ne peut jamais être utilisé", "Doit être écrit en anglais"], 1],
  ["Le texte alternatif d'une image sert à :", ["Décrire l'image pour les personnes qui ne la voient pas", "Ajouter des hashtags", "Améliorer la couleur", "Protéger l'image contre la copie"], 0],
  ["Pour une vidéo courte, l'algorithme valorise généralement :", ["Une introduction longue", "Une vidéo sans son ni texte", "Une accroche forte dès les premières secondes et un visionnage complet", "La publication de dix vidéos identiques"], 2],
  ["Un contenu inclusif :", ["S'adresse à un seul profil de client", "Utilise des stéréotypes pour faire rire", "Évite toute image de personnes", "Représente la diversité des publics et évite les stéréotypes"], 3],
  ["Une image générée par l'IA et publiée comme une photo réelle de votre atelier :", ["Est trompeuse : il faut l'éviter ou signaler clairement son origine", "Est toujours autorisée", "Améliore la confiance des clients", "Est obligatoire pour la publicité"], 0],
  ["Les sous-titres d'une vidéo :", ["Ne servent qu'aux personnes sourdes", "Rendent la vidéo accessible et lisible sans le son", "Sont interdits sur les réseaux sociaux", "Ralentissent la diffusion"], 1],
  ["Une ligne éditoriale définit :", ["Le budget publicitaire annuel", "La liste des salariés", "Les sujets, le ton et les formats d'une marque", "Les horaires d'ouverture"], 2],
  ["Acheter des abonnés ou des interactions :", ["Améliore durablement la visibilité", "Est recommandé par les plateformes", "Est sans effet", "Fausse les indicateurs et peut être sanctionné par les plateformes"], 3],
  ["Un appel à l'action, ou CTA, est :", ["Une invitation claire à faire une action précise", "Un type de vidéo", "Un hashtag", "Une mention légale"], 0],
  ["Vrai ou faux : écrire chaque mot d'un hashtag avec une majuscule initiale le rend plus lisible pour les lecteurs d'écran.", VF, 0],
];

const QCM_C3: Q[] = [
  ["Le RGPD est :", ["Une loi américaine", "Le règlement européen 2016/679 sur la protection des données personnelles", "Une norme de cybersécurité facultative", "Un label de qualité"], 1],
  ["Une adresse électronique professionnelle nominative du type prenom.nom@entreprise.fr est :", ["Une donnée personnelle", "Une donnée anonyme", "Une donnée publique libre de tout usage", "Une donnée sans valeur"], 0],
  ["La mention d'information d'un formulaire indique notamment :", ["Le chiffre d'affaires de l'entreprise", "Les mots de passe des utilisateurs", "Le responsable du traitement, les finalités, la durée de conservation et les droits", "Uniquement l'adresse du site"], 2],
  ["Le règlement européen sur l'IA, ou AI Act, est :", ["Une recommandation sans valeur juridique", "Une loi française de 2010", "Une charte d'entreprise", "Le règlement 2024/1689, appliqué par étapes de 2025 à 2027"], 3],
  ["L'article 50 de ce règlement porte sur :", ["Les obligations de transparence, notamment pour les contenus hypertruqués", "Les tarifs des outils d'IA", "Le droit du travail", "Les impôts des plateformes"], 0],
  ["Publier la photo d'un client identifiable nécessite :", ["Rien, s'il est content", "Son autorisation, qui précise l'usage, les supports et la durée", "L'accord de la plateforme", "Un dépôt à l'INPI"], 1],
  ["Une publication réalisée dans le cadre d'une collaboration rémunérée avec une créatrice de contenu doit :", ["Rester discrète", "Mentionner seulement le prix", "Porter clairement la mention « Publicité » ou « Collaboration commerciale »", "Être publiée la nuit"], 2],
  ["Publier de faux avis clients :", ["Est autorisé s'ils sont positifs", "Est conseillé au lancement", "Est sans risque", "Est une pratique commerciale trompeuse"], 3],
  ["Avant d'utiliser un outil d'IA qui traite des données de clients, on vérifie :", ["Le contrat, la sécurité, la réutilisation des données et les transferts hors Union européenne", "Uniquement la couleur de l'interface", "Le nombre d'abonnés de l'éditeur", "Rien, l'outil est forcément conforme"], 0],
  ["Vrai ou faux : la CNIL est l'autorité française de contrôle de la protection des données personnelles.", VF, 0],
];

const QCM_C4: Q[] = [
  ["Un calendrier éditorial sert à :", ["Remplacer la stratégie", "Planifier les publications, leurs formats et leurs objectifs", "Calculer la TVA", "Archiver les factures"], 1],
  ["Recycler un contenu, c'est :", ["L'adapter à un autre format ou réseau, en le mettant à jour", "Le republier à l'identique chaque jour", "Le supprimer", "Le copier chez un concurrent"], 0],
  ["Pour tenir un rythme régulier avec peu de temps, on :", ["Publie seulement quand on a une idée", "Supprime les réseaux sociaux", "Produit par lots et programme ses publications", "Délègue tout à l'IA sans relecture"], 2],
  ["Pour stimuler l'interaction avec sa communauté, on peut :", ["Ignorer les commentaires", "Publier uniquement des promotions", "Fermer les commentaires", "Poser des questions, lancer des sondages et répondre aux commentaires"], 3],
  ["Face à un avis négatif argumenté, la meilleure réponse est :", ["Une réponse rapide, empathique, factuelle, avec une solution", "La suppression de l'avis", "Une réponse agressive", "L'absence de réponse"], 0],
  ["Une réponse préparée avec l'IA à un commentaire de client :", ["Est publiée automatiquement", "Est relue, vérifiée et personnalisée avant publication", "Contient les coordonnées du client", "Doit être identique pour tous"], 1],
  ["Une charte de communauté :", ["Est réservée aux grandes marques", "Interdit toute critique", "Fixe les règles des échanges et les conséquences de leur non-respect", "Remplace les conditions des plateformes"], 2],
  ["Le contenu généré par les utilisateurs, comme une photo partagée par un client :", ["Peut être réutilisé librement", "Doit être retouché par l'IA", "Est sans intérêt", "Se republie avec l'autorisation de son auteur"], 3],
  ["Les piliers de contenu sont :", ["Les grandes thématiques récurrentes de la ligne éditoriale", "Les réseaux sociaux utilisés", "Les concurrents principaux", "Les mots de passe des comptes"], 0],
  ["Vrai ou faux : la régularité de publication aide à maintenir la visibilité auprès de sa communauté.", VF, 0],
];

const QCM_C5: Q[] = [
  ["Un lead magnet est :", ["Un aimant publicitaire", "Un contenu utile offert en échange des coordonnées du prospect", "Une publicité payante", "Un concurrent"], 1],
  ["Une landing page efficace comporte :", ["Un appel à l'action unique et un formulaire court", "Le plus de liens possible", "Aucun formulaire", "Tout le site de l'entreprise"], 0],
  ["Le taux de conversion d'une landing page se calcule ainsi :", ["Visites divisées par conversions", "Abonnés multipliés par visites", "Conversions divisées par visites", "Impressions divisées par abonnés"], 2],
  ["Envoyer des courriels de prospection à des particuliers suppose en principe :", ["Aucune formalité", "L'accord de la plateforme", "Un simple achat de fichier", "Leur consentement préalable"], 3],
  ["Chaque courriel de prospection contient :", ["Un moyen simple de se désinscrire", "Les données des autres destinataires", "Un message sans expéditeur", "Une pièce jointe obligatoire"], 0],
  ["Le social selling consiste à :", ["Envoyer le même message à des milliers de contacts", "Développer des relations commerciales en apportant de la valeur sur les réseaux sociaux", "Acheter des contacts", "Publier uniquement des promotions"], 1],
  ["Dans une séquence de nurturing, les messages :", ["Sont tous identiques", "Sont envoyés le même jour", "Apportent progressivement de la valeur avant la proposition commerciale", "Ne contiennent jamais d'appel à l'action"], 2],
  ["L'entonnoir de conversion décrit :", ["La hiérarchie des salariés", "Les étapes de la fabrication", "La liste des fournisseurs", "Le parcours du prospect, de la découverte à l'achat"], 3],
  ["L'automatisation massive de messages contraire aux règles d'une plateforme :", ["Expose le compte à des restrictions et nuit à la relation", "Est recommandée", "N'a aucune conséquence", "Améliore la portée organique"], 0],
  ["Vrai ou faux : un formulaire de collecte de prospects doit renvoyer vers une information sur le traitement des données.", VF, 0],
];

const QCM_C6: Q[] = [
  ["Un KPI est :", ["Un type de publication", "Un indicateur clé de performance relié à un objectif", "Un outil d'IA", "Un réseau social"], 1],
  ["Taux d'engagement de 150 interactions pour 5 000 impressions :", ["3 %", "30 %", "0,3 %", "15 %"], 0],
  ["Un test A/B fiable modifie :", ["Tous les éléments à la fois", "Aucun élément", "Une seule variable entre les deux versions", "Uniquement les couleurs du site"], 2],
  ["Le nombre d'abonnés seul est souvent :", ["Le meilleur indicateur de chiffre d'affaires", "Un indicateur obligatoire", "Un indicateur de conversion", "Un indicateur de vanité s'il n'est pas relié à un objectif"], 3],
  ["Pour analyser des statistiques avec l'IA, on :", ["Retire les données personnelles, vérifie les calculs et interprète soi-même", "Copie toutes les données clients", "Accepte toutes les conclusions", "Supprime les mauvais résultats"], 0],
  ["Une veille active consiste à :", ["Lire au hasard", "Suivre régulièrement des sources fiables et décider d'actions datées", "Copier les concurrents", "Attendre les changements"], 1],
  ["Pour suivre l'évolution du règlement européen sur l'IA, la source la plus fiable est :", ["Un commentaire anonyme", "Une publicité", "EUR-Lex et les publications officielles de la Commission européenne", "Un résumé non daté"], 2],
  ["Un tableau de bord utile :", ["Contient cent indicateurs", "N'a pas de valeur cible", "N'est jamais mis à jour", "Relie chaque indicateur à un objectif, avec une cible et une fréquence de suivi"], 3],
  ["Une corrélation observée entre deux indicateurs :", ["Ne prouve pas à elle seule une relation de cause à effet", "Prouve toujours une cause", "Est sans intérêt", "Remplace le test A/B"], 0],
  ["Vrai ou faux : l'amélioration continue repose sur un cycle mesurer, analyser, ajuster, puis mesurer à nouveau.", VF, 0],
];

const QCM = {
  C1: qcmExercice("QCM C1 — Analyser son environnement digital et concurrentiel avec l'IA", QCM_C1),
  C2: qcmExercice("QCM C2 — Produire des contenus engageants et inclusifs avec l'IA", QCM_C2),
  C3: qcmExercice("QCM C3 — Protection des données, éthique et conformité", QCM_C3),
  C4: qcmExercice("QCM C4 — Animer sa communauté avec l'IA", QCM_C4),
  C5: qcmExercice("QCM C5 — Acquérir des prospects via sa communauté en ligne", QCM_C5),
  C6: qcmExercice("QCM C6 — Piloter l'amélioration continue et la veille", QCM_C6),
};

/** Les 6 QCM de compétence, dans l'ordre C1 à C6. */
export const IAMC21_QCM_COMPETENCES: AIContentExercise[] = [QCM.C1, QCM.C2, QCM.C3, QCM.C4, QCM.C5, QCM.C6];

/**
 * Mélange voulu de mises en situation et de QCM : deux mises en situation puis le QCM de la compétence, six fois
 * (MS1, MS2, QCM C1, MS3, MS4, QCM C2 … MS11, MS12, QCM C6) : jamais deux QCM à la suite, la liste commence par
 * une mise en situation. Les mises en situation gardent leur numéro (« Exercice N »), qui pilote la banque de
 * productions de `iaMarketing21hHumanized.ts`.
 */
export const IAMC21_EXERCICES_COMPLETS: AIContentExercise[] = (() => {
  const out: AIContentExercise[] = [];
  IAMC21_QCM_COMPETENCES.forEach((qcm, i) => {
    out.push(IAMC21_EXERCICES[i * 2], IAMC21_EXERCICES[i * 2 + 1], qcm);
  });
  return out;
})();

const RESSOURCES_SUPPORTS_HTML = `
<ul>
  <li><strong>Support de cours « Développer son activité professionnelle avec l'intelligence artificielle dans son marketing de contenus » (6 chapitres, un par module)</strong> : cours détaillé, tableaux, exemples tirés du fil rouge de Karim BENALI et de « Vélos Brindille » (personnage et entreprise fictifs), encadrés « À retenir », quiz et cas pratiques corrigés.</li>
  <li><strong>Bibliothèque de prompts</strong> : audit digital, veille concurrentielle, persona, rédaction de posts et de scripts, calendrier éditorial, réponses aux avis, séquences de messages, analyse des KPI — chaque prompt accompagné des vérifications à faire.</li>
  <li><strong>Modèles de documents</strong> : matrice SWOT, fiche persona, calendrier éditorial, check-list d'accessibilité, check-list RGPD et règlement européen sur l'IA, autorisation de droit à l'image, charte de communauté, trame de landing page, tableau de bord des KPI, fiche de veille datée.</li>
  <li><strong>Préparation à la certification RS7439</strong> : trame de l'étude de cas, conseils pour la soutenance orale à distance, soutenance blanche corrigée.</li>
</ul>`;

const RESSOURCES_OUTILS_HTML = `
<ul>
  <li><strong>Classe virtuelle</strong> (Google Meet / Zoom) : partage d'écran, tableau blanc, sondages, salles de sous-groupes, sous-titrage automatique.</li>
  <li><strong>Assistants conversationnels d'IA générative</strong>, présentés de façon neutre (ChatGPT, Mistral Le Chat, Gemini, Claude), avec leurs conditions d'utilisation et leurs paramètres de confidentialité.</li>
  <li><strong>Outils de création</strong> graphique et vidéo assistée par l'IA (Canva, CapCut) et banques d'images et de musiques libres de droits.</li>
  <li><strong>Réseaux sociaux et outils de pilotage</strong> : Instagram, Facebook, LinkedIn, fiche Google Business Profile, statistiques natives des plateformes, outils de planification, tableur, outils de formulaires et d'emailing.</li>
</ul>`;

const RESSOURCES_COMPL_HTML = `
<ul>
  <li><strong>France Compétences — fiche RS7439</strong> : <a href="https://www.francecompetences.fr/recherche/rs/7439/">https://www.francecompetences.fr/recherche/rs/7439/</a> — compétences attestées, modalités d'évaluation, certificateur.</li>
  <li><strong>CNIL</strong> : <a href="https://www.cnil.fr/">https://www.cnil.fr/</a> — RGPD, prospection commerciale, intelligence artificielle et données personnelles.</li>
  <li><strong>EUR-Lex — règlement (UE) 2024/1689 sur l'intelligence artificielle</strong> : <a href="https://eur-lex.europa.eu/eli/reg/2024/1689/oj">https://eur-lex.europa.eu/eli/reg/2024/1689/oj</a>.</li>
  <li><strong>EUR-Lex — règlement (UE) 2016/679 (RGPD)</strong> : <a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj">https://eur-lex.europa.eu/eli/reg/2016/679/oj</a>.</li>
  <li><strong>Légifrance</strong> : <a href="https://www.legifrance.gouv.fr/">https://www.legifrance.gouv.fr/</a> — loi n° 2023-451 du 9 juin 2023 sur l'influence commerciale, Code de la consommation, Code de la propriété intellectuelle.</li>
  <li><strong>DGCCRF</strong> : <a href="https://www.economie.gouv.fr/dgccrf">https://www.economie.gouv.fr/dgccrf</a> — avis en ligne, pratiques commerciales trompeuses, influence commerciale.</li>
</ul>`;

/** Vidéos : uniquement des recherches YouTube, aucun identifiant de vidéo inventé. */
export const IAMC21_VIDEOS = [
  { title: "Rédiger un prompt efficace pour le marketing", description: "Recherche YouTube : structure d'un prompt, contexte, format, contraintes.", url: "https://www.youtube.com/results?search_query=r%C3%A9diger+un+prompt+efficace+marketing" },
  { title: "Analyse concurrentielle et SWOT avec l'IA", description: "Recherche YouTube : veille concurrentielle, SWOT, persona avec l'IA générative.", url: "https://www.youtube.com/results?search_query=analyse+concurrentielle+swot+intelligence+artificielle" },
  { title: "Créer des contenus pour les réseaux sociaux avec l'IA", description: "Recherche YouTube : posts, carrousels et vidéos courtes assistés par l'IA.", url: "https://www.youtube.com/results?search_query=cr%C3%A9er+contenus+r%C3%A9seaux+sociaux+avec+IA" },
  { title: "RGPD et intelligence artificielle", description: "Recherche YouTube : CNIL, données personnelles et outils d'IA.", url: "https://www.youtube.com/results?search_query=CNIL+RGPD+intelligence+artificielle" },
  { title: "Le règlement européen sur l'IA expliqué", description: "Recherche YouTube : AI Act, calendrier et obligations de transparence.", url: "https://www.youtube.com/results?search_query=AI+Act+r%C3%A8glement+europ%C3%A9en+IA+expliqu%C3%A9" },
  { title: "Calendrier éditorial et animation de communauté", description: "Recherche YouTube : planifier ses publications et animer sa communauté.", url: "https://www.youtube.com/results?search_query=calendrier+%C3%A9ditorial+animation+communaut%C3%A9" },
  { title: "Lead magnet et landing page", description: "Recherche YouTube : générer des prospects depuis les réseaux sociaux.", url: "https://www.youtube.com/results?search_query=lead+magnet+landing+page+prospects" },
  { title: "Suivre ses KPI sur les réseaux sociaux", description: "Recherche YouTube : taux d'engagement, taux de conversion, tableau de bord.", url: "https://www.youtube.com/results?search_query=KPI+r%C3%A9seaux+sociaux+taux+engagement" },
];

export const IAMC21_CONTENT_PACK: AIContentPack = {
  besoins: {
    besoinsList: BESOINS_LIST,
    syntheseHtml: SYNTHESE_HTML,
    adaptationsHtml: ADAPTATIONS_HTML,
  },
  chapters: [],
  exercises: IAMC21_EXERCICES_COMPLETS,
  ressources: {
    supportsHtml: RESSOURCES_SUPPORTS_HTML,
    outilsHtml: RESSOURCES_OUTILS_HTML,
    ressourcesComplHtml: RESSOURCES_COMPL_HTML,
    videos: IAMC21_VIDEOS,
  },
};

// ---------------------------------------------------------------------------
// Pack évaluation — QCM de positionnement de début (10 questions, corrigé expliqué) et QCM de fin (10 questions)
// ---------------------------------------------------------------------------
export const IAMC21_QCM_DEBUT: AIQCMQuestion[] = [
  { question: "Une IA générative vous fournit une statistique précise sans source. Que faites-vous ?", options: ["Je la publie telle quelle", "Je la vérifie auprès d'une source fiable avant de l'utiliser", "Je la publie en arrondissant", "Je demande à l'IA si elle est sûre et je la publie"], correctIndex: 1 },
  { question: "Un bon prompt précise notamment :", options: ["Le contexte, la tâche, le format attendu et les contraintes", "Uniquement un mot-clé", "Le nom de l'outil", "La date du jour"], correctIndex: 0 },
  { question: "Un persona est :", options: ["Un concurrent", "Un client réel nommé publiquement", "Un portrait représentatif du client cible", "Un réseau social"], correctIndex: 2 },
  { question: "Le texte alternatif d'une image publiée sert à :", options: ["Ajouter des hashtags", "Protéger l'image", "Améliorer les couleurs", "Décrire l'image aux personnes qui ne la voient pas"], correctIndex: 3 },
  { question: "Avant de coller une liste de clients dans un assistant d'IA, il faut :", options: ["Vérifier les garanties de l'outil et limiter ou anonymiser les données", "Ne rien vérifier", "Ajouter les numéros de téléphone", "Demander l'accord de la plateforme sociale"], correctIndex: 0 },
  { question: "Une publication rémunérée par une marque doit porter la mention :", options: ["« Merci »", "« Publicité » ou « Collaboration commerciale »", "« Nouveau »", "Aucune mention"], correctIndex: 1 },
  { question: "Un calendrier éditorial sert à :", options: ["Calculer ses impôts", "Lister ses fournisseurs", "Planifier les publications, leurs formats et leurs objectifs", "Remplacer la stratégie"], correctIndex: 2 },
  { question: "Un lead magnet est :", options: ["Une publicité payante", "Un concurrent", "Un type de vidéo", "Un contenu offert en échange des coordonnées du prospect"], correctIndex: 3 },
  { question: "Un KPI est :", options: ["Un indicateur clé de performance relié à un objectif", "Un réseau social", "Un outil de dessin", "Une mention légale"], correctIndex: 0 },
  { question: "Le règlement européen sur l'intelligence artificielle est :", options: ["Une simple recommandation", "Le règlement (UE) 2024/1689, appliqué progressivement de 2025 à 2027", "Une loi française de 2004", "Une charte des plateformes"], correctIndex: 1 },
];

/** Explications du corrigé du positionnement, dans l'ordre des questions. */
export const IAMC21_QCM_DEBUT_EXPLICATIONS: string[] = [
  "Les IA génératives peuvent inventer des chiffres (hallucinations) : toute donnée est vérifiée à la source avant d'être utilisée (chapitre 1).",
  "Un prompt structuré donne à l'IA le contexte, le rôle, la tâche, le format et les contraintes ; il réduit les réponses vagues ou inexactes (chapitre 1).",
  "Le persona est un portrait représentatif du client cible, construit à partir de données réelles ; il guide le message et le choix des réseaux (chapitre 1).",
  "Le texte alternatif décrit l'image pour les personnes aveugles ou malvoyantes qui utilisent un lecteur d'écran (chapitre 2).",
  "Le RGPD impose la minimisation des données et un encadrement des prestataires : on ne confie pas de données de clients à un outil sans garanties (chapitre 3).",
  "La loi du 9 juin 2023 impose une mention explicite « Publicité » ou « Collaboration commerciale » pour les contenus d'influence rémunérés (chapitre 3).",
  "Le calendrier éditorial planifie les publications, leurs formats, leurs réseaux et leurs objectifs ; il aide à rester régulier (chapitre 4).",
  "Le lead magnet est un contenu utile offert en échange des coordonnées : c'est la première étape de la génération de prospects (chapitre 5).",
  "Un KPI est un indicateur clé de performance relié à un objectif, avec une valeur cible et une fréquence de suivi (chapitre 6).",
  "Le règlement (UE) 2024/1689 est entré en vigueur le 1er août 2024 et s'applique par étapes de 2025 à 2027 (chapitre 3).",
];

export const IAMC21_QCM_FIN: AIQCMQuestion[] = [
  { question: "Une « hallucination » d'une IA générative est :", options: ["Une réponse inventée présentée avec assurance", "Une image animée", "Une panne", "Une réponse trop longue"], correctIndex: 0 },
  { question: "La matrice SWOT distingue :", options: ["Les prix des concurrents", "Les réseaux sociaux", "Les forces, faiblesses, opportunités et menaces", "Les étapes d'une vidéo"], correctIndex: 2 },
  { question: "Pour une vidéo courte, l'algorithme valorise généralement :", options: ["Une longue introduction", "Une accroche forte dès les premières secondes", "Une vidéo sans texte ni son", "Des abonnés achetés"], correctIndex: 1 },
  { question: "Publier la photo d'un client identifiable nécessite :", options: ["Rien", "L'accord de la plateforme", "Un dépôt de marque", "Son autorisation, qui précise l'usage, les supports et la durée"], correctIndex: 3 },
  { question: "L'article 50 du règlement européen sur l'IA impose notamment :", options: ["La transparence sur les contenus hypertruqués", "Un tarif unique des outils", "La suppression des réseaux sociaux", "Un diplôme pour utiliser l'IA"], correctIndex: 0 },
  { question: "Recycler un contenu consiste à :", options: ["Le republier à l'identique chaque jour", "Le supprimer", "L'adapter à un autre format ou réseau en le mettant à jour", "Le copier chez un concurrent"], correctIndex: 2 },
  { question: "Chaque courriel de prospection contient :", options: ["Les adresses des autres destinataires", "Un moyen simple de se désinscrire", "Une pièce jointe obligatoire", "Aucun expéditeur"], correctIndex: 1 },
  { question: "Le taux de conversion d'une landing page de 400 visites et 20 inscriptions est :", options: ["20 %", "2 %", "50 %", "5 %"], correctIndex: 3 },
  { question: "Un test A/B fiable :", options: ["Modifie une seule variable entre les deux versions", "Modifie tout à la fois", "Dure une heure", "Ne mesure rien"], correctIndex: 0 },
  { question: "Une veille active efficace :", options: ["Se fait une fois par an", "Note la source, la date et l'action décidée pour chaque information", "Repose sur des rumeurs", "Remplace la stratégie"], correctIndex: 1 },
];

export const IAMC21_EVAL_PACK: AIEvalPack = {
  qcmDebut: IAMC21_QCM_DEBUT,
  qcmFin: IAMC21_QCM_FIN,
  exerciceIntermediaire: {
    titre: "Cas pratique intermédiaire (fin du module 4, jour 2) — une campagne lancée trop vite chez « Vélos Brindille », cas fictif",
    contexte:
      "Karim BENALI (personnage fictif) a demandé à un assistant d'IA « un mois de posts pour vendre plus ». Il a publié tous les textes sans relecture : l'un cite un chiffre inventé sur le nombre de cyclistes à Montreuil. Il a utilisé une photo d'un client prise à l'atelier sans lui demander son accord, et un visuel généré par l'IA présenté comme une photo de l'atelier. Il a collé dans l'assistant le fichier de ses clients (noms, téléphones, adresses) pour rédiger des SMS. Les publications sont irrégulières et il ne répond pas aux commentaires, dont un avis négatif sur sa fiche Google.",
    questions: [
      { question: "Quelles erreurs relevez-vous dans l'usage de l'IA pour produire les contenus, et comment les corriger ?", reponseAttendue: "Prompt vague sans contexte, cible, format ni contraintes ; absence de relecture ; chiffre inventé (hallucination) publié. Corriger : prompt structuré, vérification de chaque information à la source, adaptation au ton de la marque, relecture humaine avant publication.", points: 5 },
      { question: "Quels manquements à la réglementation et à l'éthique identifiez-vous ?", reponseAttendue: "Photo du client sans autorisation (droit à l'image) ; visuel généré présenté comme réel, trompeur, sans mention (transparence, règlement (UE) 2024/1689) ; fichier clients confié à un outil sans garanties, sans minimisation (RGPD) ; SMS de prospection à des particuliers sans consentement préalable.", points: 5 },
      { question: "Comment réorganisez-vous l'animation de la communauté ?", reponseAttendue: "Piliers de contenu, calendrier éditorial réaliste, production par lots et programmation, temps réservé aux réponses, réponse empathique et factuelle à l'avis négatif, charte de communauté, recyclage des contenus qui fonctionnent.", points: 5 },
      { question: "Quels indicateurs proposez-vous de suivre dès le mois prochain ?", reponseAttendue: "Portée, taux d'engagement par réseau, réponses aux avis et note moyenne, clics vers la prise de rendez-vous, rendez-vous obtenus ; chaque indicateur relié à un objectif SMART, avec une cible et un suivi mensuel.", points: 5 },
    ],
  },
  evaluationFinale: {
    titre: "Évaluation finale (jour 3) — étude de cas puis soutenance orale à distance, sur le modèle des épreuves de la certification, grille d'observation des compétences C1 à C6",
    exercices: [
      {
        titre: "Partie 1 — Étude de cas : diagnostic, positionnement et production de contenus (C1, C2)",
        consigne: "À partir du dossier de l'entreprise présentée (ou de votre propre activité), réalisez à distance l'analyse de l'environnement digital et concurrentiel avec l'IA, définissez le persona, le positionnement et les objectifs SMART, puis produisez deux contenus (un texte et un visuel ou un script vidéo) avec les prompts utilisés.",
        reponseAttendue: "Prompts structurés et résultats vérifiés ; SWOT et veille concurrentielle sourcées ; persona, proposition de valeur et objectifs SMART cohérents ; deux contenus adaptés au réseau choisi, accessibles, inclusifs, relus et transparents sur l'usage de l'IA.",
        points: 20,
      },
      {
        titre: "Partie 2 — Étude de cas : conformité et animation de la communauté (C3, C4)",
        consigne: "Présentez la check-list de conformité de votre projet (données personnelles, règlement européen sur l'IA, droit d'auteur et droit à l'image, avis et influence commerciale) et le calendrier éditorial d'un mois, avec un exemple de recyclage et une réponse à un avis.",
        reponseAttendue: "Mesures conformes au RGPD (base légale, information, conservation, prestataires) ; transparence sur les contenus générés ; autorisations d'image ; règles sur les avis et l'influence respectées ; calendrier réaliste avec piliers, formats et objectifs ; recyclage adapté ; réponse professionnelle.",
        points: 20,
      },
      {
        titre: "Partie 3 — Étude de cas : acquisition de prospects et pilotage (C5, C6)",
        consigne: "Décrivez votre dispositif d'acquisition (lead magnet, landing page, séquence de messages, social selling) et votre tableau de bord de KPI, avec un test A/B et un plan de veille.",
        reponseAttendue: "Parcours du prospect cohérent ; formulaire conforme ; règles de prospection respectées ; KPI reliés aux objectifs, calculs justes ; test A/B à une variable ; veille sourcée et datée ; plan d'amélioration continue.",
        points: 20,
      },
      {
        titre: "Partie 4 — Soutenance orale à distance devant le formateur (C1 à C6)",
        consigne: "En classe virtuelle, présentez votre étude de cas en 15 minutes puis répondez pendant 15 minutes aux questions du formateur sur vos choix, l'usage de l'IA, la conformité et les résultats attendus.",
        reponseAttendue: "Présentation structurée et tenue dans le temps ; choix justifiés par les données et la cible ; usage critique de l'IA expliqué ; réponses précises sur la réglementation et les indicateurs ; posture professionnelle à distance.",
        points: 20,
      },
    ],
    grille: [
      { critere: "C1 — Analyse de l'environnement et positionnement avec l'IA", points: 15 },
      { critere: "C2 — Contenus engageants, inclusifs et éthiques", points: 20 },
      { critere: "C3 — Protection des données, éthique et conformité", points: 20 },
      { critere: "C4 — Animation de la communauté", points: 15 },
      { critere: "C5 — Stratégie d'acquisition de prospects", points: 15 },
      { critere: "C6 — Pilotage, KPI et veille active", points: 15 },
    ],
  } as AIEvalPack["evaluationFinale"],
};

// ---------------------------------------------------------------------------
// Pack veille
// ---------------------------------------------------------------------------
export const IAMC21_VEILLE_PACK: AIVeillePack = {
  reglementaire: [
    {
      lien: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
      titreLien: "EUR-Lex — règlement (UE) 2024/1689 sur l'intelligence artificielle",
      titre: "Règlement européen sur l'IA : calendrier d'application et transparence des contenus générés",
      date: "Octobre 2026",
      commentaire: "Entré en vigueur le 1er août 2024, le règlement s'applique par étapes : pratiques interdites et obligation de maîtrise de l'IA (article 4) depuis le 2 février 2025, obligations des modèles d'IA à usage général depuis le 2 août 2025, la plupart des autres dispositions, dont les obligations de transparence de l'article 50 (information sur l'interaction avec une IA, marquage des contenus générés, signalement des hypertrucages), à partir du 2 août 2026, et certaines obligations relatives aux systèmes à haut risque intégrés à des produits en 2027. Des ajustements de calendrier font l'objet de discussions au niveau européen : l'organisme vérifie l'état du texte avant chaque session.",
      exploitation: "Preuve : chapitre 3 et exercice 6 datés. Action : check-list de transparence des contenus générés remise aux stagiaires ; mention de l'usage de l'IA intégrée aux modèles de publications.",
    },
    {
      lien: "https://www.cnil.fr/fr/intelligence-artificielle",
      titreLien: "CNIL — intelligence artificielle et protection des données",
      titre: "Outils d'IA et données personnelles : minimisation, information et encadrement des prestataires",
      date: "Septembre 2026",
      commentaire: "La CNIL publie des recommandations sur l'usage des systèmes d'IA au regard du RGPD (règlement (UE) 2016/679) : finalité déterminée, base légale, minimisation, information des personnes, sécurité, encadrement des sous-traitants et des transferts hors Union européenne. Les données de clients ne doivent pas être confiées à un outil d'IA sans garanties sur leur réutilisation.",
      exploitation: "Preuve : exercice 5 et check-list RGPD du chapitre 3. Action : consigne de ne saisir aucune donnée personnelle de client dans les assistants d'IA pendant les exercices ; jeux de données fictifs fournis.",
    },
    {
      lien: "https://www.legifrance.gouv.fr/",
      titreLien: "Légifrance — loi n° 2023-451 du 9 juin 2023 visant à encadrer l'influence commerciale",
      titre: "Influence commerciale : mentions obligatoires et images retouchées ou virtuelles",
      date: "Septembre 2026",
      commentaire: "Les contenus d'influence réalisés contre rémunération ou avantage portent la mention « Publicité » ou « Collaboration commerciale », de façon claire et visible pendant toute la durée du contenu ; les images retouchées ou produites par un procédé d'intelligence artificielle portent respectivement la mention « Image retouchée » ou « Image virtuelle ». Un contrat écrit encadre la collaboration.",
      exploitation: "Preuve : exercice 6 et QCM C3 datés. Action : modèle de brief de collaboration avec les mentions obligatoires remis au module 3.",
    },
    {
      lien: "https://www.economie.gouv.fr/dgccrf",
      titreLien: "DGCCRF — avis en ligne et pratiques commerciales trompeuses",
      titre: "Avis clients : authenticité et information sur leur contrôle",
      date: "Novembre 2026",
      commentaire: "Le Code de la consommation impose d'indiquer si les avis publiés font l'objet d'un contrôle et selon quelles modalités ; publier ou commander de faux avis, ou supprimer les avis négatifs pour tromper, constitue une pratique commerciale trompeuse. Le règlement sur les services numériques (règlement (UE) 2022/2065) renforce par ailleurs les obligations des plateformes en ligne.",
      exploitation: "Preuve : exercice 8 et chapitre 4. Action : modèle de réponse aux avis et rappel de l'interdiction des faux avis intégrés à la fiche « animer sa communauté ».",
    },
  ],
  metier: [
    {
      lien: "https://www.francecompetences.fr/recherche/rs/7439/",
      titreLien: "France Compétences — fiche RS7439",
      titre: "Compétences attestées et modalités d'évaluation de la certification RS7439",
      date: "Décembre 2026",
      commentaire: "La fiche décrit les six compétences attestées, de l'analyse de l'environnement digital au pilotage de l'amélioration continue, et les modalités d'évaluation : étude de cas et soutenance orale en distanciel, devant un jury associant un représentant du certificateur et un professionnel. Elle est enregistrée jusqu'au 18/12/2027.",
      exploitation: "Preuve : chapitre 6 (préparation à la certification) daté. Action : programme, mises en situation et évaluation finale alignés sur les six compétences ; vérification de la fiche avant chaque session.",
    },
    {
      lien: "https://candidat.francetravail.fr/metierscope/fiche-metier/E1101",
      titreLien: "France Travail — fiche métier « Animation de site multimédia » (ROME E1101)",
      titre: "Marketing de contenus dans les TPE : l'IA comme assistant, la stratégie reste humaine",
      date: "Octobre 2026",
      commentaire: "Les indépendants et dirigeants de TPE produisent eux-mêmes leurs contenus et animent leurs communautés ; l'IA générative accélère la rédaction, la création visuelle et l'analyse, mais la vérification, le ton de la marque, la relation avec les clients et la conformité restent sous leur responsabilité.",
      exploitation: "Preuve : exercices 3, 7 et 8 datés. Action : chaque production d'IA des exercices est accompagnée de la liste des vérifications humaines réalisées.",
    },
  ],
  technologique: [
    {
      lien: "https://www.cnil.fr/fr/intelligence-artificielle",
      titreLien: "CNIL — ressources sur les systèmes d'IA générative",
      titre: "Assistants d'IA générative : paramètres de confidentialité et versions professionnelles",
      date: "Novembre 2026",
      commentaire: "Les assistants d'IA générative proposent des paramètres de confidentialité (historique, réutilisation des conversations pour l'entraînement) et des offres professionnelles aux garanties contractuelles différentes. Les fonctionnalités évoluent vite : les conditions d'utilisation sont relues avant tout usage avec des données d'entreprise.",
      exploitation: "Preuve : chapitre 1 et chapitre 3 datés. Action : démonstration des réglages de confidentialité en classe virtuelle ; fiche « choisir et paramétrer son outil d'IA » remise.",
    },
    {
      lien: "https://c2pa.org/",
      titreLien: "C2PA — norme sur la provenance et l'authenticité des contenus",
      titre: "Marquage et provenance des contenus générés par l'IA",
      date: "Octobre 2026",
      commentaire: "Des normes techniques de provenance des contenus, comme C2PA, et des filigranes invisibles se développent pour identifier les images et vidéos générées ou modifiées par l'IA ; certaines plateformes affichent automatiquement une étiquette lorsqu'elles détectent ces marquages. Ces dispositifs complètent, sans la remplacer, la mention claire faite par l'auteur de la publication.",
      exploitation: "Preuve : exercice 4 et chapitre 2 datés. Action : consigne de mention manuelle de l'usage de l'IA sur chaque visuel généré, même si la plateforme ajoute une étiquette.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Amorçage des caches (aucun appel réseau)
// ---------------------------------------------------------------------------
export function seedIAMC21AICaches(f: FormationInfo = FORMATION_IAMC21): void {
  try {
    setCachedContentPack(f, IAMC21_CONTENT_PACK);
    setCachedEvalPack(f, IAMC21_EVAL_PACK);
    setCachedVeillePack(f, IAMC21_VEILLE_PACK);
  } catch {
    /* stockage indisponible : ignoré */
  }
}
