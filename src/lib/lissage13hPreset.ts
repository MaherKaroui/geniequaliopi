/**
 * Preset complet « Réaliser un lissage brésilien » — 13 h, action de formation NON certifiante de l'organisme
 * SYA HAIR (SAS, 3 rue Jules Guesde, 91130 Ris-Orangis ; présidente et formatrice : Djegui DEMBELE).
 * Aucun code de répertoire, aucun organisme évaluateur externe : l'évaluation est entièrement interne et
 * l'organisme remet une attestation de fin de formation et un certificat de réalisation.
 * 13 heures EN PRÉSENTIEL : 2 journées de 6 h 30 (9h00 – 12h30 et 13h30 – 16h30), dans la salle de formation
 * de SYA HAIR ; groupes de 1 à 5 personnes ; pratique sur têtes malléables puis sur modèles ; 1 229 € ;
 * aucun prérequis ; accès 14 jours après l'entretien téléphonique.
 *
 * 100 % pré-rempli, AUCUN appel réseau / edge function IA :
 *  - 4 chapitres (un par module), compétences C1 à C4 ; fil rouge FICTIF : Nadia, coiffeuse indépendante qui
 *    ajoute le lissage brésilien à la carte du salon « Maison Kalia » à Évry-Courcouronnes, et ses clientes
 *    fictives Awa, Sarah, Clémence, Yasmine et Lina
 *  - AUCUN stagiaire pré-importé
 *  - Pack contenu : analyse des besoins, 10 mises en situation pratiques corrigées (grille + points) et 4 QCM de
 *    10 questions (un par compétence), MÊLÉS : jamais deux QCM à la suite, la liste commence par une mise en
 *    situation puis un QCM (jour 1 : mise en situation, jour 2 : QCM)
 *  - Pack évaluation : QCM de positionnement de début (10 questions, corrigé expliqué), QCM de fin (10 questions),
 *    cas pratique intermédiaire (fin du module 2, jour 1), évaluation finale pratique sur modèle (jour 2) avec grille
 *  - Pack veille (réglementaire / métier / technologique)
 * Le support de cours (4 chapitres) est dans `lissage13h/` ; les réponses propres à chaque stagiaire dans
 * `lissage13hHumanized.ts`. Aucune donnée de satisfaction ni aucun taux de réussite n'est pré-rempli.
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
export const FORMATION_LIS13: FormationInfo = {
  intitule: "Réaliser un lissage brésilien",
  codeRNCP: "",
  objectifs:
    "Formation professionnelle de 13 heures en présentiel consacrée au lissage brésilien. Objectif général : réaliser en sécurité un lissage brésilien complet, du diagnostic du cheveu et du cuir chevelu jusqu'aux conseils d'entretien, avec un produit conforme et un poste de travail sûr, afin d'ajouter cette prestation à une carte de salon, à une activité indépendante ou à un projet de reconversion.\nObjectifs pédagogiques — à l'issue de la formation, le stagiaire sera capable de :\n- C1 — Accueillir la cliente, analyser sa demande, réaliser le diagnostic du cheveu et du cuir chevelu (nature, porosité, élasticité, densité, historique technique) et repérer les contre-indications, en orientant vers un médecin sans jamais poser de diagnostic médical.\n- C2 — Choisir un produit de lissage adapté et conforme (étiquetage, fiche de données de sécurité, composition) et préparer un poste de travail sûr : ventilation ou aspiration, équipements de protection, hygiène, matériel et température du fer.\n- C3 — Réaliser le protocole de lissage brésilien sur modèle dans le respect du mode d'emploi du fabricant : shampoing clarifiant, séparation, application mèche par mèche sans toucher le cuir chevelu, temps de pose, séchage, passage du fer par fines mèches, rinçage ou masque selon le produit.\n- C4 — Conseiller la cliente sur l'entretien à domicile, assurer le suivi et la traçabilité (fiche cliente, produit et numéro de lot) et gérer un incident (arrêt, mise en sécurité, orientation médicale, cosmétovigilance).",
  prerequis:
    "Aucun prérequis de diplôme ni d'expérience. Savoir lire et comprendre le français (notices et étiquettes des produits). Un entretien téléphonique préalable vérifie le projet du candidat et l'adéquation de la formation à ce projet ; les candidats sont invités à signaler toute pathologie respiratoire ou allergie connue, pour adapter les conditions de pratique.",
  duree: "13 heures (2 jours de 6 h 30)",
  dureeSaisiePrioritaire: true,
  // Journée type de 6 h 30 : remplace le 09h00–12h30 / 13h30–17h00 par défaut (émargements, convocations, livret).
  horairesSession: {
    blocs: [
      { label: "Matin", horaire: "09h00 – 12h30" },
      { label: "Après-midi", horaire: "13h30 – 16h30" },
    ],
    heuresParJour: 6.5,
  },
  modalites: "presentiel",
  tarif: "1 229 € net de taxe par stagiaire",
  programme:
    "Formation en présentiel, 2 journées de 6 h 30 (9h00 – 12h30 et 13h30 – 16h30), dans la salle de formation de SYA HAIR, 3 rue Jules Guesde, 91130 Ris-Orangis ; groupes de 1 à 5 personnes ; pratique sur têtes malléables puis sur modèles. Fil rouge : Nadia, coiffeuse indépendante qui veut ajouter le lissage brésilien à la carte du salon « Maison Kalia » à Évry-Courcouronnes, et ses clientes Awa, Sarah, Clémence, Yasmine et Lina (personnages et lieu fictifs).\nJOUR 1 (6 h 30)\nModule 1 — Accueil, diagnostic du cheveu et du cuir chevelu, contre-indications et sécurité (C1, C2, 3 h 30) : 9h00 – 12h30 ; accueil, présentation de la formation, de ses objectifs et de ses modalités d'évaluation, QCM de positionnement ; ce que fait et ne fait pas un lissage brésilien (discipline et réduction du volume, différence avec un défrisage) ; accueil de la cliente et analyse de sa demande, y compris en situation de handicap ; structure du cheveu et du cuir chevelu ; diagnostic : nature, texture, porosité, élasticité, densité, état du cuir chevelu, historique technique (coloration, décoloration, défrisage, lissages antérieurs) ; cheveux frisés, bouclés et crépus ; contre-indications (cuir chevelu lésé ou irrité, allergie connue, cheveux très abîmés, technique chimique récente, grossesse ou allaitement, pathologie respiratoire, traitement en cours) : refus ou report et orientation vers un médecin, sans diagnostic ; fiche cliente et données de santé (RGPD) ; premiers repères de sécurité.\nModule 2 — Comprendre les produits de lissage, choisir le produit et préparer le poste en sécurité (C2, 3 h) : 13h30 – 16h30 ; principe du lissage brésilien : kératine, actifs, pH et action de la chaleur ; formaldéhyde et libérateurs de formaldéhyde, acide glyoxylique : dangers connus et alertes des autorités sanitaires ; produit conforme : règlement (CE) n° 1223/2009, étiquetage en français, personne responsable, numéro de lot, liste des ingrédients ; fiche de données de sécurité ; refus des produits d'origine douteuse ; évaluation des risques chimiques et document unique ; préparation du poste : ventilation ou aspiration, gants nitrile, protection de la peau et des yeux, hygiène, matériel, réglage et contrôle de la température du fer ; test de mèche et test de tolérance selon la notice (13h30 – 15h45) ; cas pratique intermédiaire écrit sur le fil rouge de « Maison Kalia », corrigé en groupe (15h45 – 16h30).\nJOUR 2 (6 h 30)\nModule 3 — Protocole complet du lissage brésilien sur modèle (C3, 3 h 30) : 9h00 – 12h30 ; démonstration commentée par la formatrice, puis pratique sur tête malléable et sur modèle : shampoing clarifiant, séchage, séparation en sections, application mèche par mèche sans toucher le cuir chevelu, protection de la peau, temps de pose selon la notice, séchage, passage du fer par fines mèches à la température adaptée au cheveu, rinçage ou masque selon le produit ; gestion du temps et contrôle du résultat.\nModule 4 — Finitions, conseils d'entretien, suivi, traçabilité, gestion des incidents et évaluation finale (C4, 3 h) : 13h30 – 16h30 ; finitions et mise en forme ; conseils d'entretien à domicile selon le produit (délais, soins, gestes à éviter) remis par écrit ; suivi et prochain rendez-vous ; fiche cliente et traçabilité (produit, numéro de lot, température, temps de pose, observations) ; gestion des incidents (irritation, gêne respiratoire, brûlure) et cosmétovigilance ; évaluation finale pratique sur modèle observée avec une grille ; QCM de fin, questionnaire de satisfaction à chaud et bilan de la formation.",
  methodesEvaluation:
    "Évaluation entièrement interne à l'organisme. Positionnement en ouverture : QCM de positionnement de 10 questions (une seule bonne réponse chacune, corrigé et expliqué), comparé au QCM de fin pour mesurer la progression, et 10 questions ouvertes de positionnement. Évaluations en cours de formation mêlant exercices pratiques et QCM : 10 mises en situation pratiques corrigées (grille d'évaluation à points, barème sur 20), sur tête malléable puis sur modèle, à partir du fil rouge de Nadia et du salon « Maison Kalia » (personnage et lieu fictifs), et un QCM corrigé de 10 questions par compétence (C1 à C4). Cas pratique intermédiaire écrit en fin de module 2 (jour 1). Évaluation finale pratique au jour 2 : lissage brésilien complet sur modèle, du diagnostic aux conseils, observé par la formatrice avec une grille par compétence (acquis, en cours d'acquisition, non acquis) ; QCM de fin (10 questions). Évaluation à chaud (questionnaire de satisfaction) et à froid. La formation ne délivre ni diplôme ni titre : l'organisme remet à chaque stagiaire une attestation de fin de formation précisant les objectifs, la nature, la durée et les résultats de l'évaluation des acquis, ainsi qu'un certificat de réalisation.",
  moyensPedagogiques:
    "Formation en présentiel, dans la salle de formation de SYA HAIR, équipée et ventilée : postes de coiffage avec fauteuils réglables, bacs à shampoing, aspiration ou ventilation du poste, têtes malléables, sèche-cheveux, fers à lisser à température réglable et affichée, peignes, pinces de séparation, bols et pinceaux, minuteurs ; produits et équipements fournis : shampoing clarifiant, produits de lissage conformes avec leur notice et leur fiche de données de sécurité, masques et soins, gants nitrile, protections pour la peau et les yeux, capes et serviettes, produits de nettoyage et de désinfection. Pratique sur modèles volontaires (fiche cliente et consentement), sous la supervision de la formatrice Djegui DEMBELE. Méthodes actives : apports théoriques courts, démonstrations commentées, pratique sur têtes malléables puis sur modèles, mises en situation tirées du fil rouge de Nadia et du salon « Maison Kalia » (personnage et lieu fictifs), retours individualisés. Supports remis : support de cours en 4 chapitres (un par module) avec quiz et cas pratiques corrigés, fiche diagnostic, modèle de fiche cliente, check-list du poste, protocole pas à pas, fiche conseils d'entretien. Ressources officielles : règlement (CE) n° 1223/2009, ANSM, INRS, CNIL.",
  publicVise:
    "Coiffeuses et coiffeurs salariés ou indépendants, professionnels de la beauté et personnes en reconversion souhaitant proposer le lissage brésilien. Accessibilité : formation ouverte aux personnes en situation de handicap, sous conditions ; la référente handicap de l'organisme, Djegui DEMBELE, étudie avec chaque candidat, dès l'entretien téléphonique, les adaptations possibles (poste, rythme, supports, modalités d'évaluation) et, si besoin, oriente vers les partenaires spécialisés.",
  delaiAcces:
    "Accès à la formation dans un délai de 14 jours après l'entretien téléphonique préalable, sous réserve de places disponibles (groupes de 1 à 5 personnes). Particulier qui finance lui-même sa formation : contrat de formation professionnelle, délai de rétractation de 10 jours à compter de sa signature, aucun paiement avant l'expiration de ce délai (articles L6353-5 et L6353-6 du Code du travail). La convocation (adresse, horaires, tenue et modèle à prévoir) est envoyée avant le premier jour.",
  dateDebut: "2027-02-08",
  dateFin: "2027-02-09",
  lieu: "Salle de formation SYA HAIR – 3 rue Jules Guesde, 91130 Ris-Orangis",
  nombreParticipants: "5",
  formateur: "DEMBELE Djegui",
};

// ---------------------------------------------------------------------------
// Analyse des besoins (pack contenu)
// ---------------------------------------------------------------------------
const BESOINS_LIST = [
  "Accueillir la cliente et analyser sa demande, y compris en situation de handicap ; expliquer ce que permet et ne permet pas un lissage brésilien.",
  "Réaliser le diagnostic du cheveu et du cuir chevelu : nature, porosité, élasticité, densité, historique technique.",
  "Repérer les contre-indications, savoir refuser ou reporter et orienter vers un médecin sans poser de diagnostic.",
  "Tenir une fiche cliente conforme au RGPD, notamment pour les données de santé.",
  "Comprendre les produits de lissage (kératine, actifs, pH, chaleur) et les dangers du formaldéhyde, de ses libérateurs et de l'acide glyoxylique.",
  "Choisir un produit conforme : étiquetage en français, personne responsable, numéro de lot, fiche de données de sécurité.",
  "Préparer un poste sûr : ventilation ou aspiration, gants nitrile, protection de la peau et des yeux, hygiène, réglage du fer.",
  "Réaliser le protocole complet sur modèle en respectant la notice : application mèche par mèche, temps de pose, séchage, passage du fer par fines mèches.",
  "Conseiller la cliente sur l'entretien à domicile et assurer le suivi et la traçabilité de la prestation.",
  "Réagir à un incident (irritation, gêne respiratoire, brûlure) et connaître la cosmétovigilance ; réussir l'évaluation finale pratique sur modèle.",
];

const SYNTHESE_HTML = `
<p>L'analyse des besoins est conduite avant la formation (entretien téléphonique préalable avec chaque candidat : projet professionnel, expérience éventuelle en coiffure, pratique antérieure de lissages, allergies ou pathologie respiratoire à signaler, besoins d'adaptation) puis à l'ouverture du jour 1 : QCM de positionnement de 10 questions (comparé au QCM de fin pour mesurer la progression), 10 questions ouvertes et tour de table. Les groupes, de 1 à 5 personnes, réunissent le plus souvent des coiffeuses qui veulent ajouter le lissage à leur carte, des praticiennes qui lissent déjà sans méthode formalisée et des personnes en reconversion.</p>
<ul>
  <li><strong>Diagnostic et contre-indications (C1)</strong> : le diagnostic est souvent intuitif ; la formation structure la fiche diagnostic (porosité, élasticité, densité, historique technique) et le repérage des contre-indications.</li>
  <li><strong>Produits et sécurité (C2)</strong> : la lecture des étiquettes et des fiches de données de sécurité, les dangers des vapeurs et la conformité des produits sont rarement maîtrisés ; ce sont des points prioritaires de la formation.</li>
  <li><strong>Protocole et suivi (C3, C4)</strong> : l'application mèche par mèche, le respect du temps de pose et la maîtrise de la température du fer demandent un entraînement sur tête malléable puis sur modèle ; les conseils d'entretien et la traçabilité complètent la prestation.</li>
</ul>
<p>Nadia, coiffeuse indépendante qui ajoute le lissage brésilien à la carte du salon « Maison Kalia » à Évry-Courcouronnes, et ses clientes Awa, Sarah, Clémence, Yasmine et Lina (personnages et lieu fictifs) servent de point de départ à chaque mise en situation, avant la pratique sur modèle.</p>`;

const ADAPTATIONS_HTML = `
<p><strong>Adaptations pédagogiques décidées à l'issue de l'analyse des besoins :</strong></p>
<ul>
  <li><strong>Progression du geste</strong> : chaque étape est démontrée par la formatrice, puis travaillée sur tête malléable avant la pratique sur modèle ; le rythme est ajusté selon l'aisance de chacun.</li>
  <li><strong>Petit groupe</strong> : 1 à 5 personnes, un poste par stagiaire, corrections individuelles pendant la pratique.</li>
  <li><strong>Sécurité renforcée</strong> : stagiaires et modèles interrogés sur leurs allergies et leur santé respiratoire ; poste ventilé, gants nitrile et protections fournis ; produits conformes uniquement.</li>
  <li><strong>Accessibilité</strong> : référente handicap (Djegui DEMBELE) présentée dès l'entretien téléphonique ; poste et assise réglables, supports transmis à l'avance sur demande, adaptations étudiées au cas par cas, y compris pour l'évaluation finale.</li>
</ul>`;

// ---------------------------------------------------------------------------
// Mises en situation pratiques (10), corrigées avec grille et points
// ---------------------------------------------------------------------------
/** Grille commune : critères notés, total sur 20. */
const grille = (criteres: [string, number][]) =>
  `\nGrille d'évaluation (sur 20) : ${criteres.map(([c, p]) => `${c} — ${p} pts`).join(" ; ")}.`;

/** 10 mises en situation (C1 à C4) sur le fil rouge de Nadia et de ses clientes (fictives), corrigés formatrice. */
export const LIS13_EXERCICES: AIContentExercise[] = [
  {
    titre: "Exercice 1 — C1 : accueil et diagnostic du cheveu d'Awa",
    consigne:
      "Nadia reçoit Awa au salon « Maison Kalia » (personnages et lieu fictifs). Awa, 34 ans, a des cheveux frisés à crépus, denses, qui gonflent dès qu'il fait humide ; elle demande « des cheveux raides comme après un défrisage, mais sans défrisage ». Elle a fait une coloration il y a trois mois. 1. Listez les questions de l'accueil et de l'analyse de la demande. 2. Décrivez les tests du diagnostic (porosité, élasticité, densité, état du cuir chevelu) et ce que chacun vous apprend. 3. Que répondez-vous à sa demande de cheveux « raides comme après un défrisage » ? 4. Quelles informations notez-vous sur la fiche cliente ?",
    reponseAttendue:
      "Accueil : attentes et résultat souhaité, routine de soins, fréquence des shampoings, coiffages habituels (attaches, chaleur), historique technique (coloration, décoloration, défrisage, lissages antérieurs et dates), réactions passées à un produit, allergies connues, santé respiratoire, temps et budget, besoin éventuel d'adaptation, sans présumer d'aucune situation.\nDiagnostic : porosité (le cheveu absorbe-t-il vite l'eau, sèche-t-il vite, aspect terne ou rêche) qui guide la quantité de produit et la température ; élasticité (un cheveu mouillé étiré doucement revient-il ou casse-t-il) qui indique la résistance au fer ; densité et épaisseur qui déterminent la taille des sections et le temps de travail ; observation du cuir chevelu (rougeurs, lésions, pellicules, irritation) ; longueurs et pointes.\nRéponse : le lissage brésilien discipline la chevelure, réduit le volume et les frisottis et facilite le brushing, mais il ne remplace pas un défrisage et ne garantit pas des cheveux totalement raides sur des cheveux crépus ; le résultat dépend de la nature du cheveu et du produit ; proposer un résultat réaliste, éventuellement un test de mèche.\nFiche cliente : identité, demande, résultats du diagnostic, historique technique avec dates, contre-indications vérifiées, consentement, résultat attendu validé." +
      grille([["Accueil et questions sur l'historique et la santé", 5], ["Tests du diagnostic justifiés", 6], ["Explication honnête du résultat possible", 5], ["Fiche cliente complète", 4]]),
    points: 20,
  },
  {
    titre: "Exercice 2 — C1 : repérer les contre-indications (Clémence et Yasmine)",
    consigne:
      "Deux clientes demandent un lissage le même jour. Clémence, 27 ans, a fait une décoloration il y a dix jours ; son cuir chevelu présente des rougeurs et elle se gratte. Yasmine, 31 ans, est enceinte de cinq mois et souffre d'asthme. 1. Quelle décision prenez-vous pour chacune, et pourquoi ? 2. Comment l'annoncez-vous sans poser de diagnostic médical ? 3. Que proposez-vous à la place ? 4. Que notez-vous sur leur fiche ?",
    reponseAttendue:
      "Clémence : cuir chevelu irrité et cheveux sensibilisés par une décoloration récente : pas de lissage ce jour ; la compatibilité avec une décoloration récente se vérifie selon la notice du fabricant ; report, test de mèche ultérieur, et conseil de consulter un médecin si les rougeurs persistent.\nYasmine : grossesse et pathologie respiratoire : la coiffeuse ne pratique pas sans avis médical ; elle l'oriente vers son médecin et ne réalise pas la prestation en l'absence de cet avis ; les vapeurs dégagées au passage du fer sont un risque supplémentaire pour une personne asthmatique.\nAnnonce : explication calme et bienveillante, centrée sur la sécurité de la cliente, sans nommer de maladie ni interpréter les symptômes ; la coiffeuse n'est pas habilitée à poser un diagnostic.\nAlternatives : soin hydratant ou nourrissant, brushing, coupe des pointes abîmées, rendez-vous de diagnostic ultérieur ; décision et motif notés sur la fiche, avec la date ; consentement pour les données de santé recueilli et accès protégé (RGPD)." +
      grille([["Décision juste pour Clémence", 5], ["Décision juste pour Yasmine", 5], ["Annonce sans diagnostic médical", 4], ["Alternative proposée et fiche complétée", 6]]),
    points: 20,
  },
  {
    titre: "Exercice 3 — C2 : choisir un produit de lissage conforme",
    consigne:
      "Un fournisseur propose à Nadia un produit de lissage « 0 % formol » très bon marché, vendu en ligne. Le flacon porte une étiquette en anglais seulement, sans numéro de lot ; la liste des ingrédients mentionne du « methylene glycol ». 1. Quels éléments d'étiquetage doit présenter un produit cosmétique conforme ? 2. Que signifie la présence de méthylène glycol, malgré la mention « 0 % formol » ? 3. Quel document demandez-vous au fournisseur et que contient-il ? 4. Quelle décision prenez-vous ?",
    reponseAttendue:
      "Étiquetage : nom ou raison sociale et adresse de la personne responsable, liste des ingrédients, numéro de lot, mode d'emploi et précautions d'emploi en français, contenance, date de durabilité minimale ou durée d'utilisation après ouverture (règlement (CE) n° 1223/2009).\nMéthylène glycol : c'est une forme du formaldéhyde en solution ; chauffé par le fer, il dégage du formaldéhyde ; la mention « 0 % formol » est donc trompeuse ; le formaldéhyde est classé cancérogène et il est irritant pour les yeux, la peau et les voies respiratoires.\nDocument : fiche de données de sécurité du produit professionnel (identification des dangers, composition, mesures de protection, conduite à tenir en cas d'accident, stockage).\nDécision : refus du produit ; achat uniquement auprès d'un fournisseur identifié, produit étiqueté en français avec personne responsable et numéro de lot, fiche de données de sécurité disponible ; vérification de la liste des ingrédients avant chaque nouvel achat." +
      grille([["Mentions d'étiquetage exactes", 5], ["Lecture de la composition et danger expliqué", 6], ["Fiche de données de sécurité demandée et décrite", 4], ["Décision de refus argumentée", 5]]),
    points: 20,
  },
  {
    titre: "Exercice 4 — C2 : préparer un poste de travail sûr",
    consigne:
      "Nadia installe son poste pour le premier lissage de Sarah. Le salon est petit, la fenêtre reste fermée l'hiver et son fer n'affiche pas la température. 1. Comment organisez-vous la ventilation ou l'aspiration du poste ? 2. Quels équipements de protection prévoyez-vous pour vous et pour la cliente ? 3. Listez le matériel dans l'ordre du protocole et les règles d'hygiène. 4. Que faites-vous au sujet du fer, et quelles températures retenez-vous ?",
    reponseAttendue:
      "Ventilation : poste éloigné des autres clientes, aération de la pièce, ventilation ou aspiration adaptée au poste de lissage, vapeurs dirigées loin des visages ; prise en compte de l'évaluation des risques chimiques du salon dans le document unique.\nProtection : gants nitrile pour l'application et le rinçage, protection des yeux selon la fiche de données de sécurité, blouse ; pour la cliente, cape, serviette, protection de la peau du front, de la nuque et des oreilles ; le produit ne doit pas couler sur la peau ni dans les yeux.\nMatériel : shampoing clarifiant, serviettes propres, peigne, pinces de séparation, bol et pinceau, produit de lissage avec sa notice, minuteur, sèche-cheveux, fer propre, soin ou masque selon le produit ; outils nettoyés et désinfectés entre chaque cliente, mains lavées, consommables jetés.\nFer : un fer sans affichage ne permet pas de contrôler la température : utiliser un fer à température réglable et affichée ; régler selon la notice du produit et la nature du cheveu, en général entre 180 et 230 °C, plus bas sur un cheveu fin, sensibilisé ou décoloré ; vérifier le bon état du cordon et des plaques." +
      grille([["Ventilation ou aspiration organisée", 5], ["Équipements de protection adaptés", 5], ["Matériel et hygiène", 4], ["Fer contrôlé et température justifiée", 6]]),
    points: 20,
  },
  {
    titre: "Exercice 5 — C3 : préparer la chevelure de Sarah (shampoing clarifiant, séchage, séparation)",
    consigne:
      "Sarah, 29 ans, a des cheveux ondulés à bouclés, de densité moyenne, sans contre-indication ; le diagnostic est validé et le produit choisi. 1. Pourquoi et comment réalisez-vous le shampoing clarifiant ? 2. Comment séchez-vous les cheveux avant l'application, selon la notice ? 3. Décrivez la séparation de la chevelure en sections. 4. Quel test réalisez-vous avant de traiter toute la tête, et comment l'interprétez-vous ?",
    reponseAttendue:
      "Shampoing clarifiant : il élimine les résidus de soins, de silicones et de pollution pour que le produit pénètre de façon homogène ; un ou deux shampoings selon la notice, en massant sans frotter le cuir chevelu, rinçage soigneux ; aucun après-shampoing si la notice l'exclut.\nSéchage : selon la notice, cheveux essorés ou séchés en partie ou en totalité avant l'application, à température modérée.\nSéparation : chevelure divisée en quatre grandes zones (deux à l'avant, deux à l'arrière) puis en fines sections régulières ; travail de la nuque vers le haut ; sections plus fines si la chevelure est dense.\nTest de mèche : sur une mèche peu visible, application, temps de pose et passage du fer selon la notice pour vérifier la réaction du cheveu (casse, rigidité, résultat) ; test de tolérance selon la notice ; si la mèche casse ou réagit mal, pas de lissage sur la tête entière." +
      grille([["Shampoing clarifiant justifié et réalisé", 5], ["Séchage conforme à la notice", 4], ["Séparation régulière et adaptée à la densité", 5], ["Test de mèche réalisé et interprété", 6]]),
    points: 20,
  },
  {
    titre: "Exercice 6 — C3 : appliquer le produit mèche par mèche et respecter le temps de pose",
    consigne:
      "Sur la chevelure préparée de Sarah, Nadia applique le produit. Une stagiaire voisine applique le produit « au ras des racines pour que ça tienne mieux » et laisse poser « dix minutes de plus ». 1. Décrivez la technique d'application mèche par mèche. 2. À quelle distance du cuir chevelu travaillez-vous, et pourquoi ? 3. Comment dosez-vous le produit et vérifiez-vous la répartition ? 4. Qu'expliquez-vous à la stagiaire voisine sur le temps de pose ?",
    reponseAttendue:
      "Application : gants nitrile, fines mèches prises une à une, produit appliqué au pinceau ou au peigne de façon régulière sur toute la longueur, peigné pour répartir, en suivant l'ordre des sections ; pointes traitées selon leur état.\nDistance : ne jamais appliquer sur le cuir chevelu ; laisser quelques millimètres à environ un centimètre selon la notice ; le produit sur la peau irrite et augmente l'exposition aux vapeurs au passage du fer.\nDosage : quantité suffisante pour couvrir la mèche sans excès qui coule ; excédent retiré au peigne ; vérification de la répartition sur l'ensemble de la tête ; protection de la peau du front, de la nuque et des oreilles.\nTemps de pose : il est fixé par la notice du fabricant et adapté à la nature du cheveu dans les limites indiquées ; le dépasser ne fait pas mieux tenir le lissage et peut abîmer le cheveu ou irriter ; minuteur lancé à la fin de l'application." +
      grille([["Application mèche par mèche régulière", 6], ["Cuir chevelu préservé", 5], ["Dosage et répartition contrôlés", 4], ["Temps de pose conforme à la notice", 5]]),
    points: 20,
  },
  {
    titre: "Exercice 7 — C3 : sécher et passer le fer par fines mèches sur cheveux décolorés (Lina)",
    consigne:
      "Lina, 38 ans, a des mèches décolorées sur des cheveux fins ; le test de mèche réalisé une semaine plus tôt était satisfaisant. 1. Comment séchez-vous la chevelure avant le fer ? 2. Comment choisissez-vous la température du fer pour Lina ? 3. Décrivez le passage du fer (taille des mèches, tension, nombre de passages). 4. Quelles précautions prenez-vous pour limiter les vapeurs et protéger la cliente ?",
    reponseAttendue:
      "Séchage : selon la notice, séchage complet ou presque complet, au sèche-cheveux à température modérée, en lissant à la brosse ou en séchant à plat ; un cheveu encore humide au contact du fer produit de la vapeur et peut être abîmé.\nTempérature : selon la notice du produit et la nature du cheveu ; pour des cheveux fins et décolorés, température plus basse que pour des cheveux épais et naturels, dans la fourchette indiquée par le fabricant ; contrôle sur l'affichage du fer.\nPassage du fer : fines mèches, de la nuque vers le haut, tension régulière, fer passé de la racine vers les pointes sans toucher le cuir chevelu, nombre de passages indiqué par la notice, sans s'attarder sur les pointes fragiles.\nPrécautions : ventilation ou aspiration en marche, gants, cliente installée le visage éloigné des vapeurs, pause si elle signale une gêne aux yeux ou à la gorge, peau du front et des oreilles protégée de la chaleur." +
      grille([["Séchage conforme", 4], ["Température adaptée et justifiée", 6], ["Passage du fer par fines mèches", 6], ["Précautions vapeurs et peau", 4]]),
    points: 20,
  },
  {
    titre: "Exercice 8 — C3 : rinçage, masque, finitions et contrôle du résultat",
    consigne:
      "Le passage du fer est terminé sur Sarah. La notice du produit utilisé prévoit un rinçage et un masque ; une autre cliente a été lissée avec un produit qui ne se rince pas le jour même. 1. Pourquoi la suite du protocole dépend-elle du produit ? 2. Décrivez le rinçage, le masque et la mise en forme finale pour Sarah. 3. Comment contrôlez-vous le résultat ? 4. Comment avez-vous géré le temps total de la prestation ?",
    reponseAttendue:
      "Selon le produit : les fabricants prévoient des suites différentes (rinçage et masque le jour même, ou délai avant le premier shampoing) ; seule la notice du produit utilisé fait foi ; ne jamais mélanger les protocoles de deux produits.\nPour Sarah : rinçage à l'eau tiède sans shampoing si la notice le prévoit, application du masque indiqué avec le temps de pose indiqué, rinçage, séchage et brushing ou passage final du fer à température modérée selon la notice.\nContrôle : aspect lisse et discipliné, réduction du volume et des frisottis, brillance, souplesse, absence de casse et de zones oubliées, cuir chevelu sans rougeur ; résultat présenté à la cliente au miroir.\nTemps : la prestation complète dure plusieurs heures selon la longueur et la densité ; planification annoncée à la cliente avant de commencer, minuteur pour chaque étape, aucune étape raccourcie au détriment de la sécurité." +
      grille([["Suite du protocole selon la notice", 5], ["Rinçage, masque et mise en forme", 5], ["Contrôle du résultat", 6], ["Gestion du temps", 4]]),
    points: 20,
  },
  {
    titre: "Exercice 9 — C4 : conseils d'entretien, suivi et traçabilité",
    consigne:
      "Avant le départ de Sarah, Nadia doit lui expliquer comment entretenir son lissage et compléter sa fiche cliente. 1. Rédigez les conseils d'entretien à domicile pour Sarah. 2. Quels gestes à éviter lui signalez-vous ? 3. Quelles informations notez-vous sur la fiche cliente pour assurer la traçabilité ? 4. Comment organisez-vous le suivi ?",
    reponseAttendue:
      "Conseils : respecter le délai indiqué par le fabricant avant le premier shampoing, avant d'attacher les cheveux ou de les mouiller ; utiliser les soins recommandés par le fabricant, en général un shampoing doux adapté ; sécher et brosser régulièrement ; protéger les cheveux de la chaleur excessive ; conseils remis par écrit en langage clair.\nGestes à éviter : élastiques serrés, pinces et barrettes pendant le délai indiqué, shampoings clarifiants répétés qui accélèrent la perte du résultat, frottement, nouvelle technique chimique sans avis de la coiffeuse.\nTraçabilité : date, prestation, diagnostic, nom du produit, référence et numéro de lot, température du fer, temps de pose, nombre de passages, résultat du test de mèche, observations, conseils remis ; fiche protégée et conservée pendant une durée définie (RGPD).\nSuivi : rendez-vous de contrôle ou appel quelques jours après, prochain lissage envisagé selon la tenue annoncée par le fabricant et l'état du cheveu, coordonnées laissées pour toute question." +
      grille([["Conseils d'entretien exacts", 6], ["Gestes à éviter", 4], ["Fiche de traçabilité complète", 6], ["Suivi organisé", 4]]),
    points: 20,
  },
  {
    titre: "Exercice 10 — C4 : gérer un incident pendant et après le lissage",
    consigne:
      "Pendant le passage du fer, Awa dit que ses yeux piquent et qu'elle a la gorge qui gratte. Le lendemain, Lina appelle le salon : son cuir chevelu la démange et présente des plaques rouges. 1. Que faites-vous immédiatement pour Awa ? 2. Que conseillez-vous à Lina au téléphone ? 3. Que notez-vous et que conservez-vous ? 4. Dans quel cas l'incident peut-il être déclaré, et à qui ?",
    reponseAttendue:
      "Awa : arrêt immédiat du fer, aération de la pièce, cliente éloignée des vapeurs, yeux rincés abondamment à l'eau claire si besoin, la rassurer ; si la gêne persiste ou si elle a du mal à respirer, orientation vers un médecin, appel du 15 en cas de difficulté respiratoire importante ; aucun diagnostic posé par la coiffeuse.\nLina : rincer à l'eau tiède, ne pas gratter, ne pas appliquer d'autre produit, consulter un médecin rapidement ; proposer de la revoir au salon une fois l'avis médical obtenu.\nTraçabilité : fiche d'incident datée (symptômes décrits par la cliente, heure, conseils donnés), produit utilisé avec sa référence et son numéro de lot, flacon conservé et mis de côté.\nDéclaration : un effet indésirable grave lié à un produit cosmétique relève de la cosmétovigilance et peut être déclaré à l'ANSM ; information de la personne responsable du produit ; le protocole et les conditions de travail sont revus." +
      grille([["Mise en sécurité immédiate", 6], ["Conseils sans diagnostic et orientation médicale", 5], ["Traçabilité de l'incident", 5], ["Cosmétovigilance connue", 4]]),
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
  ["Avant de proposer un lissage brésilien, la première étape avec une nouvelle cliente est :", ["Commencer le shampoing sans attendre", "Écouter sa demande et l'interroger sur l'historique de ses cheveux", "Annoncer le produit le plus fort", "Lui demander de remplir seule la fiche"], 1],
  ["Le test de porosité permet d'évaluer :", ["La capacité du cheveu à absorber et à retenir l'eau et les produits", "La couleur naturelle du cheveu", "La longueur de la chevelure", "Le prix de la prestation"], 0],
  ["Un cuir chevelu irrité ou présentant des lésions :", ["Est sans importance pour un lissage", "Se protège avec davantage de produit", "Est une contre-indication : report et orientation vers un médecin si besoin", "Permet de raccourcir le temps de pose"], 2],
  ["Une cliente a fait une décoloration il y a quelques jours. La coiffeuse :", ["Lisse immédiatement à la température maximale", "Ignore l'information", "Applique deux couches de produit", "Vérifie la compatibilité selon le fabricant, teste une mèche et reporte si nécessaire"], 3],
  ["Le test d'élasticité consiste à :", ["Étirer doucement un cheveu mouillé pour voir s'il revient ou s'il casse", "Mesurer la longueur des pointes", "Peser la chevelure", "Chauffer une mèche au fer"], 0],
  ["Une cliente enceinte demande un lissage. La coiffeuse :", ["Réalise le lissage sans rien dire", "Ne pratique pas sans avis médical et l'oriente vers son médecin", "Pose elle-même un diagnostic", "Ouvre la fenêtre et continue"], 1],
  ["Sur des cheveux crépus, le lissage brésilien :", ["Remplace un défrisage", "Rend les cheveux raides pour toujours", "Discipline et réduit le volume sans remplacer un défrisage", "Est sans aucun effet"], 2],
  ["Une cliente asthmatique demande un lissage. La coiffeuse :", ["Considère qu'elle n'est pas concernée", "Ferme la fenêtre pour éviter les courants d'air", "Lui assure que les vapeurs sont sans risque", "Tient compte du risque respiratoire et l'oriente vers un avis médical avant toute prestation"], 3],
  ["En cas de doute sur une contre-indication médicale, la coiffeuse :", ["Ne réalise pas la prestation et conseille un avis médical", "Pose un diagnostic", "Réalise la prestation à moitié", "Demande l'avis d'une autre cliente"], 0],
  ["Vrai ou faux : les informations de santé notées dans la fiche cliente, comme une allergie ou une grossesse, sont des données sensibles protégées par le RGPD.", VF, 0],
];

const QCM_C2: Q[] = [
  ["Un libérateur de formaldéhyde est :", ["Un ingrédient qui peut dégager du formaldéhyde, notamment sous l'effet de la chaleur", "Un shampoing doux", "Un type de fer à lisser", "Un masque nourrissant"], 0],
  ["Le principal danger du chauffage d'un produit qui contient ou libère du formaldéhyde est :", ["Un cheveu trop brillant", "L'exposition de la coiffeuse et de la cliente à des vapeurs irritantes et dangereuses", "Une couleur plus foncée", "Une prestation plus longue"], 1],
  ["Un produit vendu sans étiquetage en français ni personne responsable identifiée :", ["Peut être utilisé s'il est moins cher", "Doit être dilué avant usage", "Doit être refusé", "Se mélange à un autre produit"], 2],
  ["La fiche de données de sécurité d'un produit professionnel indique notamment :", ["Le prix de revente conseillé", "Les horaires du fournisseur", "La couleur du flacon", "Les dangers, les mesures de protection et la conduite à tenir en cas d'accident"], 3],
  ["Pendant l'application et le passage du fer, la coiffeuse porte :", ["Des gants nitrile et une protection des yeux selon la fiche de données de sécurité", "Aucun équipement", "Des gants en laine", "Un simple bonnet"], 0],
  ["La température du fer se règle :", ["Toujours au maximum", "Selon la notice du produit et la nature du cheveu, en général entre 180 et 230 °C", "À 100 °C pour toutes les clientes", "Au jugé, sans affichage"], 1],
  ["Pour limiter l'exposition aux vapeurs pendant le lissage, on :", ["Ferme portes et fenêtres", "Travaille au-dessus d'un radiateur", "Ventile le poste ou utilise une aspiration adaptée", "Parfume la pièce"], 2],
  ["Le pH d'un produit de lissage :", ["N'a aucune importance", "Indique sa couleur", "Est toujours neutre", "Fait partie des informations techniques utiles pour choisir et utiliser le produit selon la notice"], 3],
  ["L'acide glyoxylique, présent dans certains produits de lissage :", ["Fait l'objet d'alertes des autorités sanitaires après des cas d'atteinte rénale signalés en Europe", "Est un shampoing clarifiant", "Remplace la ventilation du poste", "Est un équipement de protection"], 0],
  ["Vrai ou faux : l'évaluation des risques chimiques du salon est consignée dans le document unique d'évaluation des risques.", VF, 0],
];

const QCM_C3: Q[] = [
  ["Le shampoing clarifiant réalisé avant le lissage sert à :", ["Colorer les cheveux", "Éliminer les résidus pour que le produit pénètre de façon homogène", "Nourrir les pointes", "Fixer le lissage"], 1],
  ["Le produit de lissage s'applique :", ["Mèche par mèche, sans toucher le cuir chevelu", "Directement sur le cuir chevelu", "En une seule fois sur toute la tête, sans séparation", "Sur des cheveux non lavés"], 0],
  ["La séparation de la chevelure en sections permet :", ["D'aller plus vite sans contrôle", "D'économiser le shampoing", "Une application régulière et contrôlée de chaque zone", "De supprimer le temps de pose"], 2],
  ["Le temps de pose du produit est fixé par :", ["L'habitude de la coiffeuse", "La cliente", "Un temps unique pour toutes les clientes", "La notice du fabricant"], 3],
  ["Avant le passage du fer, les cheveux sont :", ["Séchés selon la notice, le plus souvent complètement", "Laissés trempés", "Lavés une nouvelle fois au shampoing clarifiant", "Colorés"], 0],
  ["Le fer se passe :", ["Sur de grosses mèches", "Sur de fines mèches, avec le nombre de passages indiqué par la notice", "En appuyant sur le cuir chevelu", "Le plus lentement possible sur les pointes"], 1],
  ["Sur des cheveux décolorés et fragiles, la coiffeuse :", ["Monte la température", "Multiplie les passages", "Adapte la température et les passages selon la notice après un test de mèche", "Applique deux fois plus de produit"], 2],
  ["Le rinçage et le masque après le passage du fer :", ["Sont toujours interdits", "Sont toujours obligatoires immédiatement", "Se décident au hasard", "Dépendent du produit utilisé et de sa notice"], 3],
  ["Le test de mèche permet :", ["De vérifier la réaction du cheveu au produit et au fer avant de traiter toute la tête", "De calculer le prix", "De choisir la couleur", "De remplacer le diagnostic"], 0],
  ["Vrai ou faux : la peau de la cliente est protégée et le produit ne doit pas couler sur le front, la nuque ou les oreilles.", VF, 0],
];

const QCM_C4: Q[] = [
  ["Après un lissage brésilien, les conseils d'entretien portent notamment sur :", ["Le choix d'une nouvelle couleur", "Le délai avant le premier shampoing et les soins adaptés, selon le produit", "La prochaine coupe uniquement", "Le prix des produits"], 1],
  ["Pour prolonger le résultat, on conseille généralement :", ["Un shampoing doux adapté, selon les recommandations du fabricant", "Un shampoing clarifiant chaque jour", "Le fer chaque jour à 230 °C", "Aucun soin"], 0],
  ["La fiche cliente complétée après un lissage contient :", ["Le prénom de la cliente seulement", "Aucune information", "Le produit, son numéro de lot, la température du fer, le temps de pose et les observations", "Le code de sa carte bancaire"], 2],
  ["Le numéro de lot du produit sert à :", ["Décorer la fiche", "Calculer la TVA", "Choisir le fer", "Retrouver le produit en cas d'effet indésirable"], 3],
  ["Pendant le passage du fer, la cliente a les yeux qui piquent et la gorge irritée. La coiffeuse :", ["Arrête, aère, éloigne la cliente des vapeurs et l'oriente vers un médecin si la gêne persiste", "Continue plus vite", "Monte la température", "Ferme la fenêtre"], 0],
  ["Un effet indésirable grave lié à un produit cosmétique :", ["Doit rester confidentiel", "Peut être déclaré à l'ANSM au titre de la cosmétovigilance", "Ne concerne que le fabricant", "Se règle par un geste commercial"], 1],
  ["La date du prochain lissage se fixe :", ["Jamais", "Au hasard", "Selon la tenue annoncée par le fabricant et l'observation du cheveu", "Chaque semaine"], 2],
  ["Une cliente appelle deux jours après : son cuir chevelu la démange fortement. La coiffeuse :", ["Lui propose un autre lissage", "Lui conseille d'attendre un mois", "Lui recommande un remède maison", "Lui conseille de rincer, de ne pas gratter et de consulter un médecin, puis note l'incident"], 3],
  ["Les données de la fiche cliente sont conservées :", ["Avec un accès protégé et une durée de conservation définie", "Sur un cahier ouvert à l'accueil", "Sans limite de durée", "Sur les réseaux sociaux du salon"], 0],
  ["Vrai ou faux : remettre les conseils d'entretien par écrit aide la cliente à respecter les consignes.", VF, 0],
];

const QCM = {
  C1: qcmExercice("QCM C1 — Accueillir la cliente, diagnostiquer et repérer les contre-indications", QCM_C1),
  C2: qcmExercice("QCM C2 — Choisir un produit conforme et préparer un poste sûr", QCM_C2),
  C3: qcmExercice("QCM C3 — Réaliser le protocole de lissage brésilien", QCM_C3),
  C4: qcmExercice("QCM C4 — Conseiller, assurer le suivi et la traçabilité, gérer un incident", QCM_C4),
};

/** Les 4 QCM de compétence, dans l'ordre C1 à C4. */
export const LIS13_QCM_COMPETENCES: AIContentExercise[] = [QCM.C1, QCM.C2, QCM.C3, QCM.C4];

/**
 * Ordre volontaire : évaluations MÊLÉES, dans l'ordre des modules — jamais deux QCM à la suite, et la liste
 * commence par une mise en situation puis un QCM (une évaluation par journée sur 2 jours : jour 1 mise en
 * situation, jour 2 QCM). Les mises en situation gardent leur numéro (« Exercice N »), qui pilote la banque de
 * productions de `lissage13hHumanized.ts`.
 */
const E = LIS13_EXERCICES;
export const LIS13_EXERCICES_COMPLETS: AIContentExercise[] = [
  E[0], QCM.C1, E[1], E[2], QCM.C2, E[3], E[4], QCM.C3, E[5], E[6], E[7], QCM.C4, E[8], E[9],
];

const RESSOURCES_SUPPORTS_HTML = `
<ul>
  <li><strong>Support de cours « Réaliser un lissage brésilien » (4 chapitres, un par module)</strong> : cours détaillé, tableaux, exemples tirés du fil rouge de Nadia et du salon « Maison Kalia » (personnage et lieu fictifs), encadrés « À retenir », quiz et cas pratiques corrigés.</li>
  <li><strong>Fiches techniques</strong> : fiche diagnostic du cheveu et du cuir chevelu, tableau des contre-indications, lecture d'une étiquette et d'une fiche de données de sécurité, protocole pas à pas du lissage brésilien, repères de température du fer selon la nature du cheveu.</li>
  <li><strong>Modèles de documents</strong> : fiche cliente avec questionnaire de santé et consentement, check-list du poste et des équipements de protection, fiche de traçabilité (produit, lot, température, temps de pose), fiche conseils d'entretien en langage clair, fiche d'incident.</li>
</ul>`;

const RESSOURCES_OUTILS_HTML = `
<ul>
  <li><strong>Salle de formation de SYA HAIR</strong> : postes de coiffage, fauteuils réglables, bacs à shampoing, ventilation ou aspiration du poste de lissage.</li>
  <li><strong>Matériel et produits</strong> présentés de façon neutre : fers à lisser à température réglable et affichée, sèche-cheveux, peignes, pinces de séparation, bols et pinceaux, minuteurs, shampoing clarifiant, produits de lissage conformes avec notice et fiche de données de sécurité, masques et soins.</li>
  <li><strong>Équipements de protection</strong> : gants nitrile, protections des yeux, capes et serviettes, protections pour la peau de la cliente.</li>
  <li><strong>Modèles</strong> : têtes malléables, puis modèles volontaires pour la pratique et l'évaluation finale.</li>
</ul>`;

const RESSOURCES_COMPL_HTML = `
<ul>
  <li><strong>EUR-Lex — règlement (CE) n° 1223/2009 relatif aux produits cosmétiques</strong> : <a href="https://eur-lex.europa.eu/eli/reg/2009/1223/oj">https://eur-lex.europa.eu/eli/reg/2009/1223/oj</a> — personne responsable, étiquetage, notification, effets indésirables graves.</li>
  <li><strong>ANSM — cosmétovigilance</strong> : <a href="https://ansm.sante.fr/">https://ansm.sante.fr/</a> — déclaration des effets indésirables liés aux produits cosmétiques, informations de sécurité sur les produits de lissage.</li>
  <li><strong>INRS</strong> : <a href="https://www.inrs.fr/">https://www.inrs.fr/</a> — risques chimiques en coiffure, formaldéhyde, fiches de données de sécurité, ventilation.</li>
  <li><strong>CNIL</strong> : <a href="https://www.cnil.fr/">https://www.cnil.fr/</a> — RGPD, données de santé, fichiers clients.</li>
  <li><strong>Légifrance</strong> : <a href="https://www.legifrance.gouv.fr/">https://www.legifrance.gouv.fr/</a> — Code du travail (évaluation des risques et document unique, contrat de formation conclu avec un particulier).</li>
</ul>`;

/** Vidéos : uniquement des recherches YouTube, aucun identifiant de vidéo inventé. */
export const LIS13_VIDEOS = [
  { title: "Diagnostic du cheveu avant un lissage", description: "Recherche YouTube : porosité, élasticité, densité, état du cuir chevelu.", url: "https://www.youtube.com/results?search_query=diagnostic+cheveu+porosit%C3%A9+%C3%A9lasticit%C3%A9+coiffure" },
  { title: "Lissage brésilien : le protocole étape par étape", description: "Recherche YouTube : shampoing clarifiant, séparation, application mèche par mèche, temps de pose.", url: "https://www.youtube.com/results?search_query=lissage+br%C3%A9silien+protocole+%C3%A9tapes" },
  { title: "Passage du fer par fines mèches", description: "Recherche YouTube : température du fer selon la nature du cheveu, tension, nombre de passages.", url: "https://www.youtube.com/results?search_query=lissage+br%C3%A9silien+passage+du+fer+fines+m%C3%A8ches" },
  { title: "Risques chimiques en salon de coiffure", description: "Recherche YouTube : formaldéhyde, vapeurs, ventilation et équipements de protection.", url: "https://www.youtube.com/results?search_query=risques+chimiques+coiffure+formald%C3%A9hyde+pr%C3%A9vention" },
  { title: "Entretien des cheveux après un lissage", description: "Recherche YouTube : délais, shampoing doux, gestes à éviter.", url: "https://www.youtube.com/results?search_query=entretien+cheveux+apr%C3%A8s+lissage+br%C3%A9silien" },
];

export const LIS13_CONTENT_PACK: AIContentPack = {
  besoins: {
    besoinsList: BESOINS_LIST,
    syntheseHtml: SYNTHESE_HTML,
    adaptationsHtml: ADAPTATIONS_HTML,
  },
  chapters: [],
  exercises: LIS13_EXERCICES_COMPLETS,
  ressources: {
    supportsHtml: RESSOURCES_SUPPORTS_HTML,
    outilsHtml: RESSOURCES_OUTILS_HTML,
    ressourcesComplHtml: RESSOURCES_COMPL_HTML,
    videos: LIS13_VIDEOS,
  },
};

// ---------------------------------------------------------------------------
// Pack évaluation — QCM de positionnement de début (10 questions, corrigé expliqué) et QCM de fin (10 questions)
// ---------------------------------------------------------------------------
export const LIS13_QCM_DEBUT: AIQCMQuestion[] = [
  { question: "Sur des cheveux frisés à crépus, un lissage brésilien :", options: ["Remplace un défrisage", "Discipline la chevelure et réduit le volume, sans remplacer un défrisage", "Rend les cheveux raides pour toujours", "Colore les cheveux"], correctIndex: 1 },
  { question: "Un cuir chevelu irrité, avec des rougeurs, le jour du rendez-vous :", options: ["Est une contre-indication : report et orientation vers un médecin si besoin", "Ne pose aucun problème", "Se protège avec plus de produit", "Permet un temps de pose plus court"], correctIndex: 0 },
  { question: "La porosité d'un cheveu indique :", options: ["Sa couleur", "Sa longueur", "Sa capacité à absorber et à retenir l'eau et les produits", "Le prix de la prestation"], correctIndex: 2 },
  { question: "Chauffé par le fer, un produit qui contient ou libère du formaldéhyde :", options: ["Ne dégage rien", "Rend le cheveu plus coloré", "Protège les voies respiratoires", "Dégage des vapeurs irritantes et dangereuses pour la coiffeuse et la cliente"], correctIndex: 3 },
  { question: "Sur l'étiquette d'un produit cosmétique conforme, on trouve notamment :", options: ["La liste des ingrédients, le numéro de lot et la personne responsable", "Le prénom du vendeur", "Le prix de revente conseillé", "Le nom de la cliente"], correctIndex: 0 },
  { question: "Pendant l'application du produit, la coiffeuse porte :", options: ["Des gants en tissu", "Des gants nitrile", "Aucun gant", "Des gants de jardinage"], correctIndex: 1 },
  { question: "Le produit de lissage s'applique :", options: ["Sur le cuir chevelu", "Sur des cheveux sales", "Mèche par mèche, sans toucher le cuir chevelu", "En une seule fois, sans séparation"], correctIndex: 2 },
  { question: "La température du fer se choisit :", options: ["Toujours au maximum", "Au hasard", "Selon la couleur des yeux de la cliente", "Selon la notice du produit et la nature du cheveu"], correctIndex: 3 },
  { question: "Le délai avant le premier shampoing après un lissage dépend :", options: ["Du produit utilisé et de sa notice", "Du jour de la semaine", "De la couleur de la cape", "D'une règle identique pour tous les produits"], correctIndex: 0 },
  { question: "Une cliente signale une forte démangeaison du cuir chevelu après le lissage. La coiffeuse :", options: ["Lui propose un nouveau lissage", "Lui conseille de rincer, de ne pas gratter et de consulter un médecin, puis note l'incident", "Lui conseille d'attendre sans rien faire", "Lui recommande un produit maison"], correctIndex: 1 },
];

/** Explications du corrigé du positionnement, dans l'ordre des questions. */
export const LIS13_QCM_DEBUT_EXPLICATIONS: string[] = [
  "Le lissage brésilien discipline la chevelure, réduit le volume et les frisottis ; il ne remplace pas un défrisage, et le résultat dépend de la nature du cheveu et du produit (chapitre 1).",
  "Un cuir chevelu irrité ou lésé est une contre-indication : la prestation est reportée et la cliente orientée vers un médecin si la gêne persiste ; la coiffeuse ne pose pas de diagnostic (chapitre 1).",
  "La porosité décrit la capacité du cheveu à absorber et à retenir l'eau et les produits ; elle guide la quantité de produit, la température du fer et les soins (chapitre 1).",
  "Le formaldéhyde est classé cancérogène et il est irritant ; le chauffage d'un produit qui en contient ou en libère expose la coiffeuse et la cliente aux vapeurs (chapitre 2).",
  "Le règlement (CE) n° 1223/2009 impose notamment la liste des ingrédients, le numéro de lot, la personne responsable et des mentions en français (chapitre 2).",
  "Les gants nitrile protègent la peau de la coiffeuse pendant l'application et le rinçage ; la fiche de données de sécurité précise les autres protections (chapitre 2).",
  "Le produit s'applique sur de fines mèches, régulièrement, sans toucher le cuir chevelu, pour éviter irritation et exposition supplémentaire aux vapeurs (chapitre 3).",
  "La température du fer suit la notice du produit et la nature du cheveu, en général entre 180 et 230 °C, plus bas sur un cheveu fin ou décoloré (chapitre 3).",
  "Chaque fabricant fixe son propre délai avant le premier shampoing et ses propres soins : seule la notice du produit utilisé fait foi (chapitre 4).",
  "En cas de réaction, la coiffeuse conseille de rincer, de ne pas gratter et de consulter un médecin, note l'incident avec le numéro de lot et, si l'effet est grave, il peut être déclaré à l'ANSM (chapitre 4).",
];

export const LIS13_QCM_FIN: AIQCMQuestion[] = [
  { question: "Le test d'élasticité consiste à :", options: ["Étirer doucement un cheveu mouillé pour voir s'il revient ou s'il casse", "Mesurer la longueur", "Peser la chevelure", "Chauffer une mèche"], correctIndex: 0 },
  { question: "Une cliente enceinte demande un lissage. La coiffeuse :", options: ["Réalise le lissage sans précaution", "Pose un diagnostic", "Ne pratique pas sans avis médical et l'oriente vers son médecin", "Double le temps de pose"], correctIndex: 2 },
  { question: "La mention « methylene glycol » dans la liste des ingrédients signale :", options: ["Un soin nourrissant", "Une forme du formaldéhyde, qui en dégage sous l'effet de la chaleur", "Un parfum", "Un ingrédient sans aucun danger"], correctIndex: 1 },
  { question: "La fiche de données de sécurité d'un produit professionnel sert à connaître :", options: ["Son prix", "La couleur du flacon", "Les horaires du fournisseur", "Ses dangers, les protections à utiliser et la conduite à tenir en cas d'accident"], correctIndex: 3 },
  { question: "L'évaluation des risques chimiques du salon est consignée dans :", options: ["Le document unique d'évaluation des risques", "Le livre de caisse", "Le carnet de rendez-vous", "La fiche cliente"], correctIndex: 0 },
  { question: "Avant le passage du fer, les cheveux sont :", options: ["Trempés", "Lavés au shampoing clarifiant", "Séchés selon la notice, le plus souvent complètement", "Colorés"], correctIndex: 2 },
  { question: "Le fer se passe :", options: ["Sur de grosses mèches, très lentement", "Sur de fines mèches, avec le nombre de passages indiqué par la notice", "Sur le cuir chevelu", "Une seule fois sur toute la tête"], correctIndex: 1 },
  { question: "Sur des cheveux fins et décolorés, la température du fer est :", options: ["Toujours au maximum", "Identique à celle de cheveux épais", "Sans importance", "Plus basse, dans la fourchette indiquée par la notice"], correctIndex: 3 },
  { question: "Le numéro de lot noté sur la fiche cliente permet :", options: ["De retrouver le produit en cas d'effet indésirable", "De calculer le prix", "De choisir la couleur", "De fixer la date du rendez-vous"], correctIndex: 0 },
  { question: "Un effet indésirable grave lié à un produit cosmétique relève :", options: ["D'aucune démarche", "De la cosmétovigilance, avec déclaration possible à l'ANSM", "Du seul choix de la cliente", "D'un geste commercial"], correctIndex: 1 },
];

export const LIS13_EVAL_PACK: AIEvalPack = {
  qcmDebut: LIS13_QCM_DEBUT,
  qcmFin: LIS13_QCM_FIN,
  exerciceIntermediaire: {
    titre: "Cas pratique intermédiaire (fin du module 2, jour 1) — un premier lissage précipité à « Maison Kalia », cas fictif",
    contexte:
      "Nadia a réalisé son premier lissage seule (personnage et lieu fictifs). La cliente, Sarah, venait d'une coloration faite la semaine précédente ; aucune fiche n'a été remplie. Nadia a utilisé un produit acheté en ligne, étiqueté en anglais, sans numéro de lot. Le salon était fermé à cause du froid, sans ventilation ; elle n'a pas porté de gants et a réglé son fer « au maximum pour aller plus vite ». Sarah s'est plainte des yeux qui piquaient pendant le passage du fer.",
    questions: [
      { question: "Quelles étapes de l'accueil et du diagnostic ont manqué, et que fallait-il vérifier ?", reponseAttendue: "Analyse de la demande, diagnostic du cheveu et du cuir chevelu (porosité, élasticité, densité, état du cuir chevelu), historique technique : coloration récente à vérifier selon la notice du fabricant et test de mèche ; contre-indications (allergies, santé respiratoire, grossesse, traitement) ; fiche cliente avec consentement pour les données de santé (RGPD).", points: 5 },
      { question: "Le produit utilisé était-il acceptable ? Justifiez.", reponseAttendue: "Non : étiquetage absent en français, aucune personne responsable ni numéro de lot, origine douteuse ; impossible de vérifier la composition, notamment la présence de formaldéhyde, de libérateurs de formaldéhyde ou d'acide glyoxylique ; il fallait un produit conforme au règlement (CE) n° 1223/2009 avec sa fiche de données de sécurité.", points: 5 },
      { question: "Quelles erreurs de sécurité du poste relevez-vous, et comment les corriger ?", reponseAttendue: "Absence de ventilation ou d'aspiration, absence de gants nitrile et de protection des yeux, fer réglé au maximum sans tenir compte de la notice ni de la nature du cheveu ; corriger : poste ventilé ou aspiration, équipements de protection, température selon la notice (en général entre 180 et 230 °C, plus bas sur un cheveu sensibilisé), évaluation des risques chimiques au document unique.", points: 5 },
      { question: "Que fallait-il faire quand Sarah s'est plainte des yeux qui piquaient, et que noter ensuite ?", reponseAttendue: "Arrêter le fer, aérer, éloigner Sarah des vapeurs, rincer les yeux à l'eau claire si besoin, l'orienter vers un médecin si la gêne persiste, sans poser de diagnostic ; noter l'incident (symptômes, heure, produit et lot), conserver le flacon ; un effet indésirable grave peut être déclaré à l'ANSM.", points: 5 },
    ],
  },
  evaluationFinale: {
    titre: "Évaluation finale pratique (jour 2) — lissage brésilien complet sur modèle, du diagnostic aux conseils, grille d'observation des compétences C1 à C4",
    exercices: [
      {
        titre: "Partie 1 — Accueil, diagnostic et contre-indications (C1)",
        consigne: "Accueillez votre modèle comme une cliente : analysez sa demande, réalisez le diagnostic du cheveu et du cuir chevelu, vérifiez les contre-indications et complétez la fiche cliente ; expliquez le résultat possible et faites-le valider.",
        reponseAttendue: "Demande et historique technique recueillis ; porosité, élasticité, densité et état du cuir chevelu évalués ; contre-indications vérifiées, décision justifiée, orientation médicale si nécessaire sans diagnostic ; fiche cliente conforme au RGPD ; résultat réaliste expliqué et validé.",
        points: 20,
      },
      {
        titre: "Partie 2 — Choix du produit et préparation du poste en sécurité (C2)",
        consigne: "Présentez le produit choisi (étiquette, notice, fiche de données de sécurité) puis préparez votre poste devant la formatrice : ventilation, équipements de protection, matériel, réglage du fer.",
        reponseAttendue: "Produit conforme et adapté au diagnostic, étiquette et fiche de données de sécurité lues ; ventilation ou aspiration en marche ; gants nitrile et protections ; matériel propre dans l'ordre du protocole ; température du fer réglée selon la notice et la nature du cheveu.",
        points: 20,
      },
      {
        titre: "Partie 3 — Protocole complet du lissage brésilien sur modèle (C3)",
        consigne: "Réalisez le lissage complet selon la notice du produit : shampoing clarifiant, séchage, séparation, application mèche par mèche, temps de pose, séchage, passage du fer par fines mèches, rinçage ou masque selon le produit, finitions.",
        reponseAttendue: "Étapes dans l'ordre de la notice ; sections régulières ; application homogène sans toucher le cuir chevelu ; temps de pose minuté et respecté ; cheveux séchés avant le fer ; fines mèches et nombre de passages conformes ; suite du protocole selon le produit ; résultat lisse, discipliné, sans casse ; sécurité tenue du début à la fin.",
        points: 20,
      },
      {
        titre: "Partie 4 — Conseils d'entretien, traçabilité et conduite à tenir en cas d'incident (C4)",
        consigne: "Remettez et expliquez à votre modèle les conseils d'entretien à domicile, complétez la fiche de traçabilité et répondez à la question de la formatrice sur un incident.",
        reponseAttendue: "Conseils propres au produit utilisé (délais, soins, gestes à éviter) remis par écrit et compris ; fiche complète (produit, lot, température, temps de pose, observations) ; prochain rendez-vous proposé ; conduite à tenir en cas d'irritation ou de gêne respiratoire exacte, cosmétovigilance citée.",
        points: 20,
      },
    ],
    grille: [
      { critere: "C1 — Accueil, diagnostic et contre-indications", points: 20 },
      { critere: "C2 — Produit conforme et poste sûr", points: 20 },
      { critere: "C3 — Protocole du lissage brésilien conforme à la notice", points: 45 },
      { critere: "C4 — Conseils, suivi, traçabilité et incidents", points: 15 },
    ],
  } as AIEvalPack["evaluationFinale"],
};

// ---------------------------------------------------------------------------
// Pack veille
// ---------------------------------------------------------------------------
export const LIS13_VEILLE_PACK: AIVeillePack = {
  reglementaire: [
    {
      lien: "https://eur-lex.europa.eu/eli/reg/2009/1223/oj",
      titreLien: "EUR-Lex — règlement (CE) n° 1223/2009 relatif aux produits cosmétiques",
      titre: "Produits de lissage : personne responsable, étiquetage, notification et effets indésirables graves",
      date: "Septembre 2026",
      commentaire: "Les produits de lissage capillaire sont des produits cosmétiques soumis au règlement (CE) n° 1223/2009 : une personne responsable établie dans l'Union, un dossier d'information sur le produit, une notification sur le portail européen CPNP avant la mise sur le marché, un étiquetage comportant notamment la liste des ingrédients, le numéro de lot et les précautions d'emploi en français. Les effets indésirables graves relèvent de la cosmétovigilance.",
      exploitation: "Preuve : check-list d'achat des produits et fiche de lecture d'étiquette (chapitre 2). Action : vérification de l'étiquetage, de la personne responsable et du numéro de lot de chaque produit avant son utilisation en formation ; consigne de refus des produits d'origine douteuse rappelée au module 2.",
    },
    {
      lien: "https://ansm.sante.fr/",
      titreLien: "ANSM — cosmétovigilance et informations de sécurité sur les produits de lissage",
      titre: "Acide glyoxylique et lissages capillaires : alertes des autorités sanitaires",
      date: "Octobre 2026",
      commentaire: "Des cas d'atteinte rénale aiguë survenus après des lissages capillaires réalisés avec des produits contenant de l'acide glyoxylique ont été signalés dans plusieurs pays européens ; l'ANSM et d'autres autorités ont alerté les professionnels et les consommateurs. La réglementation européenne relative à ces ingrédients est susceptible d'évoluer : l'organisme suit les publications de l'ANSM et de la Commission européenne avant chaque session.",
      exploitation: "Preuve : encadré du chapitre 2 et QCM C2 datés. Action : composition des produits utilisés en formation vérifiée avant chaque session ; information des stagiaires sur la déclaration des effets indésirables auprès de l'ANSM.",
    },
    {
      lien: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006072050/",
      titreLien: "Légifrance — Code du travail : évaluation des risques et prévention du risque chimique",
      titre: "Salon de coiffure : évaluation des risques chimiques et document unique",
      date: "Septembre 2026",
      commentaire: "L'employeur évalue les risques professionnels, dont les risques chimiques liés aux produits utilisés, et en consigne les résultats dans le document unique d'évaluation des risques ; les fiches de données de sécurité des produits professionnels sont tenues à disposition ; les mesures de prévention privilégient la suppression ou la substitution des produits dangereux, puis la ventilation et les équipements de protection.",
      exploitation: "Preuve : modèle de ligne « risque chimique — lissage » du document unique remis au chapitre 2. Action : chaque stagiaire repart avec la liste des mesures de prévention à mettre en place dans son salon ou à domicile.",
    },
    {
      lien: "https://www.cnil.fr/",
      titreLien: "CNIL — fichiers clients et données de santé",
      titre: "Fiche cliente : consentement, minimisation et durée de conservation",
      date: "Novembre 2026",
      commentaire: "Les informations sur les allergies, la grossesse, les traitements ou une pathologie respiratoire sont des données de santé : la cliente est informée et donne son consentement explicite, seules les données utiles sont collectées, l'accès est protégé et une durée de conservation est fixée ; la cliente peut exercer ses droits d'accès et de suppression.",
      exploitation: "Preuve : modèle de fiche cliente avec mention d'information et case de consentement (chapitre 1). Action : fiche utilisée lors des mises en situation et de l'évaluation finale sur modèle.",
    },
  ],
  metier: [
    {
      lien: "https://candidat.francetravail.fr/metierscope/fiche-metier/D1202",
      titreLien: "France Travail — fiche métier « Coiffure » (ROME D1202)",
      titre: "Lissages et soins techniques : une demande installée dans les salons",
      date: "Septembre 2026",
      commentaire: "Les techniques de lissage et les soins des cheveux texturés font partie des prestations proposées par les salons et les coiffeuses indépendantes. La clientèle attend un résultat durable et des conseils d'entretien clairs ; un diagnostic sérieux, l'honnêteté sur le résultat possible et la sécurité de la prestation fidélisent la clientèle.",
      exploitation: "Preuve : exercice 1 et chapitre 1 datés. Action : entraînement à l'explication du résultat possible selon la nature du cheveu, notamment sur cheveux frisés et crépus.",
    },
    {
      lien: "https://www.inrs.fr/",
      titreLien: "INRS — risques chimiques dans les métiers de la coiffure",
      titre: "Formaldéhyde, vapeurs et ventilation : prévenir l'exposition des coiffeuses",
      date: "Octobre 2026",
      commentaire: "Le formaldéhyde est classé cancérogène et il est irritant pour les yeux, la peau et les voies respiratoires ; le chauffage par le fer de produits qui en contiennent ou en libèrent expose la coiffeuse et la cliente aux vapeurs. Ventilation ou aspiration au poste, gants nitrile, protection des yeux et choix de produits conformes sont les premières mesures de prévention.",
      exploitation: "Preuve : check-list du poste et exercice 4 datés. Action : ventilation du poste contrôlée avant chaque pratique ; fiches de données de sécurité des produits disponibles dans la salle.",
    },
  ],
  technologique: [
    {
      lien: "https://www.inrs.fr/",
      titreLien: "INRS — ventilation et captage des polluants au poste de travail",
      titre: "Aspiration au poste et fers à température affichée : des équipements qui sécurisent le lissage",
      date: "Novembre 2026",
      commentaire: "Les dispositifs de captage au plus près du poste réduisent l'exposition aux vapeurs, et les fers à température réglable et affichée permettent de respecter la température indiquée par la notice selon la nature du cheveu. Ces équipements ne dispensent pas du choix d'un produit conforme.",
      exploitation: "Preuve : chapitre 2 et exercice 4 datés. Action : démonstration du réglage et du contrôle de la température du fer en formation ; repères d'équipement remis aux stagiaires.",
    },
    {
      lien: "https://www.economie.gouv.fr/dgccrf",
      titreLien: "DGCCRF — information du consommateur et pratiques commerciales trompeuses",
      titre: "Allégations « sans formol » et photos avant / après : une présentation honnête",
      date: "Octobre 2026",
      commentaire: "Certaines allégations, comme « 0 % formol », peuvent être trompeuses lorsque le produit contient des libérateurs de formaldéhyde ; la lecture de la liste des ingrédients reste indispensable. Les photos avant et après publiées sur les réseaux sociaux doivent correspondre à des prestations réellement réalisées, avec l'accord des clientes.",
      exploitation: "Preuve : exercice 3 et chapitre 2 datés. Action : atelier de lecture de listes d'ingrédients ; consigne de présentation honnête du résultat et formulaire d'accord pour les photos.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Amorçage des caches (aucun appel réseau)
// ---------------------------------------------------------------------------
export function seedLIS13AICaches(f: FormationInfo = FORMATION_LIS13): void {
  try {
    setCachedContentPack(f, LIS13_CONTENT_PACK);
    setCachedEvalPack(f, LIS13_EVAL_PACK);
    setCachedVeillePack(f, LIS13_VEILLE_PACK);
  } catch {
    /* stockage indisponible : ignoré */
  }
}
