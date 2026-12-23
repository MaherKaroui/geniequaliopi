/**
 * Preset complet « Mettre en valeur le regard par la pose d'extensions et le rehaussement de cils (RS7650) »
 * — action de formation certifiante de l'organisme FORMA-SOUM (SASU, 200 rue de la Croix Nivert, 75015 Paris),
 * préparant à la certification enregistrée au Répertoire spécifique sous le n° RS7650 (certificateur EYES PERFECT
 * PARIS, enregistrement du 26/06/2026, échéance 26/06/2028, NSF 336, formacode 42032).
 * 21 heures EN PRÉSENTIEL : 3 journées de 7 h (9h00 – 12h30 et 13h30 – 17h00), en salle équipée et sur modèles ;
 * 1 300 € ; programme repris du site de l'organisme (5 modules).
 *
 * 100 % pré-rempli, AUCUN appel réseau / edge function IA :
 *  - 5 chapitres (un par module), compétences C1 à C6 de la fiche RS7650 ; fil rouge FICTIF : Inès, praticienne
 *    qui ouvre « L'Atelier Prunelle » à Issy-les-Moulineaux, et ses clientes fictives Nora, Camille, Sophie, Léa
 *    et Mme Duval
 *  - AUCUN stagiaire pré-importé
 *  - Pack contenu : analyse des besoins, 10 mises en situation pratiques corrigées (grille + points) et 6 QCM de
 *    10 questions (un par compétence), ALTERNÉS : jamais deux QCM à la suite, la liste commence par une mise en
 *    situation (une journée = une évaluation : mise en situation, QCM, mise en situation…)
 *  - Pack évaluation : QCM de positionnement de début (10 questions, corrigé expliqué), QCM de fin (10 questions),
 *    cas pratique intermédiaire (fin du module 3, jour 2), évaluation finale (jour 3) avec grille
 *  - Pack veille (réglementaire / métier / technologique)
 * Le support de cours (5 chapitres) est dans `cils21h/` ; les réponses propres à chaque stagiaire dans
 * `cils21hHumanized.ts`. Aucune donnée de satisfaction ni aucun taux de réussite n'est pré-rempli.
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
export const FORMATION_CIL21: FormationInfo = {
  intitule: "Mettre en valeur le regard par la pose d'extensions et le rehaussement de cils (RS7650)",
  codeRNCP: "RS7650",
  objectifs:
    "Formation certifiante de 21 heures en présentiel, préparant à la certification « Mettre en valeur le regard par la pose d'extensions et le rehaussement de cils », enregistrée au Répertoire spécifique sous le n° RS7650 (certificateur : EYES PERFECT PARIS). Objectif général : réaliser en toute sécurité une pose d'extensions de cils cil à cil et un rehaussement de cils adaptés à la morphologie de chaque cliente, du diagnostic au suivi.\nObjectifs pédagogiques — à l'issue de la formation, le stagiaire sera capable de :\n- C1 — Analyser la demande de la cliente et identifier les contre-indications pour sécuriser la prestation : entretien, diagnostic visuel, repérage des contre-indications, choix de la technique et prévention du risque sanitaire.\n- C2 — Concevoir un protocole personnalisé selon la morphologie du visage et les caractéristiques des cils : mapping, courbure, longueur, épaisseur et volume des extensions, taille du pad et produits de rehaussement.\n- C3 — Préparer l'environnement de travail en respectant les normes d'hygiène et de désinfection : poste, hygiène des mains, nettoyage et désinfection du matériel, protection de la zone oculaire.\n- C4 — Réaliser une pose d'extensions de cils cil à cil conforme au protocole défini : isolation, adhérence, résultat homogène et symétrique.\n- C5 — Effectuer un rehaussement de cils sécurisé et adapté, associé si besoin à une teinture : choix du pad, application des produits, respect des temps de pose, courbure maîtrisée.\n- C6 — Assurer le suivi et la traçabilité de la prestation : fiche cliente, traçabilité des produits, conseils d'entretien personnalisés et planification des retouches.",
  prerequis:
    "Être titulaire d'un CAP, d'un BP, d'un BM, d'un Bac professionnel ou d'un BTS dans le domaine de l'esthétique-cosmétique ou de la coiffure, ou justifier d'au moins une année d'expérience professionnelle dans le domaine de l'esthétique ou du bien-être (prérequis de la fiche RS7650). Bonne acuité visuelle de près (corrigée si besoin), minutie et dextérité. Un entretien préalable et un test de positionnement vérifient le projet et les prérequis du candidat.",
  duree: "21 heures (3 jours de 7 h)",
  dureeSaisiePrioritaire: true,
  modalites: "presentiel",
  tarif: "1 300 € net de taxe par stagiaire",
  programme:
    "Formation en présentiel, 3 journées de 7 h (9h00 – 12h30 et 13h30 – 17h00), en salle équipée et sur modèles, au 200 rue de la Croix Nivert, 75015 Paris. Fil rouge : Inès, praticienne en esthétique qui ouvre « L'Atelier Prunelle », cabine dédiée au regard à Issy-les-Moulineaux, et ses clientes Nora, Camille, Sophie, Léa et Mme Duval (personnages et lieu fictifs).\nJOUR 1 (7 h)\nModule 1 — Accueil, sécurité de la prestation et hygiène du poste (C1, C3, 3 h 30) : 9h00 – 12h30 ; accueil, présentation de la formation et de la certification RS7650, QCM de positionnement ; entretien de découverte et accueil des personnes en situation de handicap ; anatomie de l'œil, des paupières et du cil, cycle pilaire ; contre-indications et précautions, orientation vers un médecin ; questionnaire de santé, consentement et fiche cliente conforme au RGPD ; prévention du risque sanitaire et allergique (colles cyanoacrylates, latex, test de tolérance, cosmétovigilance) ; produits cosmétiques conformes (règlement (CE) n° 1223/2009, étiquetage, numéro de lot, durée après ouverture) et fiches de données de sécurité ; préparation du poste : ergonomie, ventilation, température et hygrométrie, éclairage ; hygiène des mains, nettoyage, désinfection et stérilisation du matériel, gestion des déchets.\nModule 2 — Morphologie du regard et protocole personnalisé : le mapping (C1, C2, 3 h 30) : 13h30 – 17h00 ; diagnostic visuel méthodique ; morphologie du visage et formes des yeux (amande, ronds, tombants, enfoncés, rapprochés, écartés…) ; analyse du cil naturel (densité, longueur, diamètre, courbure, état) ; caractéristiques des extensions (matières, courbures, épaisseurs, longueurs) ; effets et mapping par zones ; choix de la technique (extension, rehaussement, teinture ou abstention) ; protocole de rehaussement (taille du pad, produits, temps) ; présentation du protocole et validation par la cliente, prix affiché.\nJOUR 2 (7 h)\nModule 3 — Rehaussement et teinture de cils (C5, 3 h 30) : 9h00 – 12h30 ; principe du rehaussement (kératine, ponts disulfure, réduction puis fixation) ; matériel et produits, contre-indications et test préalable ; protocole pas à pas : préparation, choix et pose du pad, positionnement des cils, lotion de mise en forme, lotion de fixation, temps de pose selon la notice et la nature des cils, soin ; teinture de cils : produits réservés à l'usage professionnel, test préalable, application et temps de pose ; incidents et conduite à tenir ; démonstration puis pratique sur modèle ; cas pratique intermédiaire écrit en fin de module.\nModule 4 — Pose d'extensions de cils : technique cil à cil (C4, 7 h) : jour 2 de 13h30 à 17h00 et jour 3 de 9h00 à 12h30 ; matériel de pose et colles cyanoacrylates ; installation de la cliente et posture ; phase préparatoire (nettoyage, dégraissage, patchs, yeux fermés) ; isolation, prise de l'extension, juste dose de colle, adhérence à distance de la paupière ; chronologie de pose selon le mapping ; contrôle des cils collés, finition et polymérisation ; contrôle d'un résultat homogène et symétrique ; retouche et dépose sécurisée ; entraînement sur tête puis pose complète chronométrée sur modèle.\nJOUR 3 (7 h)\nModule 5 — Suivi, traçabilité et évaluation finale (C6, 3 h 30) : 13h30 – 17h00 ; fiche cliente complète, photos avec accord ; traçabilité des produits et cosmétovigilance ; conseils d'entretien personnalisés après extensions, rehaussement et teinture ; supports accessibles ; planification des retouches selon le cycle pilaire ; préparation aux épreuves de certification RS7650 (pose complète d'extensions en 2 h 30, rehaussement complet en 1 h 30, évaluation écrite) ; évaluation finale de la formation, test de fin, questionnaire de satisfaction et bilan.",
  methodesEvaluation:
    "Positionnement en ouverture : QCM de positionnement de 10 questions (une seule bonne réponse chacune, corrigé et expliqué), comparé au test de fin pour mesurer la progression, et 10 questions ouvertes de positionnement. Évaluations en cours de formation alternant exercices pratiques et QCM : 10 mises en situation pratiques corrigées (grille d'évaluation et barème sur 20), sur tête d'entraînement puis sur modèle, à partir du fil rouge d'Inès et de « L'Atelier Prunelle » (personnages et lieu fictifs), et un QCM corrigé de 10 questions par compétence (C1 à C6). Cas pratique intermédiaire écrit en fin de module 3 (jour 2). Évaluation finale de la formation au jour 3 : pose cil à cil et rehaussement sur modèle, fiche cliente et conseils, observés avec une grille par compétence (acquis, en cours d'acquisition, non acquis) ; test de fin (QCM de 10 questions). Évaluation à chaud (questionnaire de satisfaction) et à froid. Certification RS7650 : les épreuves sont organisées selon le référentiel du certificateur EYES PERFECT PARIS — mise en situation professionnelle de pose complète d'extensions de cils (2 h 30) sur modèle, mise en situation de rehaussement de cils complet (1 h 30) sur modèle et évaluation écrite sur les protocoles d'hygiène et les techniques, devant un jury d'au moins trois personnes. Un certificat de réalisation et une attestation de fin de formation sont remis à chaque stagiaire.",
  moyensPedagogiques:
    "Formation en présentiel, en salle de formation équipée et ventilée : un poste de pose par stagiaire, lits de soin réglables, lampes loupes, tabourets réglables, chariots, têtes d'entraînement, hygromètre et thermomètre ; matériel et produits fournis : pinces d'isolation et de pose, extensions de différentes courbures, longueurs et épaisseurs, colles, nettoyants, patchs hydrogel, rubans médicaux, dissolvant, kits de rehaussement de cils (pads, lotions de mise en forme et de fixation, soin), teintures pour cils réservées à l'usage professionnel, produits de nettoyage et de désinfection, consommables à usage unique. Pratique sur modèles volontaires (fiche cliente et consentement), sous la supervision de la formatrice. Méthodes actives : démonstrations commentées, ateliers sur tête d'entraînement puis sur modèle, mises en situation tirées du fil rouge d'Inès et de « L'Atelier Prunelle » (personnages et lieu fictifs), retours individualisés. Supports remis : support de cours en 5 chapitres (un par module) avec quiz et cas pratiques corrigés, fiches techniques, modèle de fiche cliente, gabarits de mapping, check-lists d'hygiène, fiches conseils. Ressources officielles : règlement (CE) n° 1223/2009, ANSM, CNIL, fiche RS7650 sur le site de France Compétences.",
  publicVise:
    "Professionnels de l'esthétique, de la coiffure et du bien-être (salariés, indépendants, porteurs de projet) souhaitant proposer la pose d'extensions et le rehaussement de cils et préparer la certification RS7650. Accessibilité : formation ouverte aux personnes en situation de handicap ; le référent handicap de l'organisme étudie avec chaque stagiaire, au cas par cas, les adaptations utiles (poste de pose, rythme, supports, modalités d'évaluation) et, si besoin, oriente vers les partenaires spécialisés.",
  delaiAcces:
    "Inscription après l'entretien préalable et la vérification des prérequis, dans la limite des places disponibles. Financement par le compte personnel de formation (CPF) : délai de 11 jours ouvrés entre l'inscription et l'entrée en formation. Financement personnel : contrat de formation professionnelle, délai de rétractation de 10 jours à compter de sa signature, aucun paiement avant l'expiration de ce délai (articles L6353-5 et L6353-6 du Code du travail). La convocation (adresse, horaires, tenue et modèles à prévoir) est envoyée avant le premier jour.",
  dateDebut: "2027-01-11",
  dateFin: "2027-01-13",
  lieu: "200 rue de la Croix Nivert, 75015 Paris",
  nombreParticipants: "4",
  formateur: "",
};

// ---------------------------------------------------------------------------
// Analyse des besoins (pack contenu)
// ---------------------------------------------------------------------------
const BESOINS_LIST = [
  "Conduire l'entretien de découverte et le diagnostic visuel du regard, y compris auprès d'une cliente en situation de handicap.",
  "Repérer les contre-indications oculaires et allergiques, savoir reporter la prestation et orienter vers un médecin.",
  "Tenir une fiche cliente conforme au RGPD, notamment pour les données de santé et les photos.",
  "Préparer un poste conforme aux normes d'hygiène et de désinfection ; maîtriser les risques liés aux colles cyanoacrylates.",
  "Concevoir un mapping adapté à la morphologie du regard et aux caractéristiques des cils naturels.",
  "Choisir la taille du pad et adapter les temps de pose du rehaussement à la nature des cils.",
  "Réaliser un rehaussement de cils sécurisé, associé si besoin à une teinture de cils.",
  "Réaliser une pose d'extensions cil à cil : isolation, adhérence, résultat homogène et symétrique.",
  "Assurer la traçabilité des produits et le suivi de la cliente ; remettre des conseils d'entretien personnalisés.",
  "Se préparer aux épreuves de la certification RS7650 : pose complète en 2 h 30, rehaussement complet en 1 h 30 et évaluation écrite.",
];

const SYNTHESE_HTML = `
<p>L'analyse des besoins est conduite avant la formation (entretien préalable avec chaque candidat : vérification des prérequis de la fiche RS7650 — diplôme en esthétique ou en coiffure, ou une année d'expérience en esthétique ou bien-être —, projet professionnel, pratique éventuelle des prestations du regard, mode de financement) puis à l'ouverture du jour 1 : QCM de positionnement de 10 questions (comparé au QCM de fin pour mesurer la progression), 10 questions ouvertes et tour de table. Le groupe réunit le plus souvent des esthéticiennes et des coiffeuses qui ajoutent le regard à leur carte, et des praticiennes qui posent déjà sans méthode formalisée.</p>
<ul>
  <li><strong>Sécurité et diagnostic (C1, C2, C3)</strong> : les contre-indications, la prévention du risque allergique et l'hygiène du poste sont souvent abordées de façon intuitive ; la formation les structure en protocoles et en fiche cliente.</li>
  <li><strong>Gestes techniques (C4, C5)</strong> : l'isolation, la juste dose de colle, l'adhérence et la maîtrise des temps de pose du rehaussement demandent un entraînement progressif, sur tête puis sur modèle.</li>
  <li><strong>Suivi et certification (C6)</strong> : traçabilité des produits, conseils personnalisés et préparation aux épreuves chronométrées de la certification RS7650.</li>
</ul>
<p>Inès, praticienne qui ouvre « L'Atelier Prunelle » à Issy-les-Moulineaux, et ses clientes Nora, Camille, Sophie, Léa et Mme Duval (personnages et lieu fictifs) servent de point de départ à chaque mise en situation, avant la pratique sur modèle.</p>`;

const ADAPTATIONS_HTML = `
<p><strong>Adaptations pédagogiques décidées à l'issue de l'analyse des besoins :</strong></p>
<ul>
  <li><strong>Progression du geste</strong> : chaque technique est démontrée, puis travaillée sur tête d'entraînement avant la pratique sur modèle ; le rythme est ajusté selon l'aisance de chacun.</li>
  <li><strong>Petit groupe</strong> : un poste de pose par stagiaire, corrections individuelles pendant la pratique.</li>
  <li><strong>Préparation à la certification</strong> : poses et rehaussements chronométrés sur modèle aux durées des épreuves (2 h 30 et 1 h 30), entraînement à l'évaluation écrite sur l'hygiène et les techniques.</li>
  <li><strong>Accessibilité</strong> : référent handicap présenté au démarrage ; poste et assise réglables, supports transmis à l'avance sur demande, adaptations étudiées au cas par cas, y compris pour les modalités d'évaluation.</li>
</ul>`;

// ---------------------------------------------------------------------------
// Mises en situation pratiques (10), corrigées avec grille et points
// ---------------------------------------------------------------------------
/** Grille commune : 4 critères notés, total sur 20. */
const grille = (criteres: [string, number][]) =>
  `\nGrille d'évaluation (sur 20) : ${criteres.map(([c, p]) => `${c} — ${p} pts`).join(" ; ")}.`;

/** 10 mises en situation (C1 à C6) sur le fil rouge d'Inès et de ses clientes (fictives), corrigés formateur. */
export const CIL21_EXERCICES: AIContentExercise[] = [
  {
    titre: "Exercice 1 — C1 : entretien, diagnostic et contre-indications (Léa et Nora)",
    consigne:
      "Inès reçoit deux nouvelles clientes à « L'Atelier Prunelle » (personnages et lieu fictifs). Léa, 31 ans, veut une nouvelle pose ; elle raconte qu'après une pose faite ailleurs il y a un mois, ses paupières ont gonflé pendant deux jours. Nora, 44 ans, porte des lunettes, a les yeux légèrement tombants et des cils fins et clairsemés ; elle veut « un regard plus ouvert, sans que ça se voie trop ». 1. Listez les thèmes de l'entretien de découverte. 2. Quelle décision prenez-vous pour Léa, et comment l'expliquez-vous ? 3. Quelles contre-indications vérifiez-vous pour Nora ? 4. Quelle technique proposez-vous à Nora, et pourquoi ?",
    reponseAttendue:
      "Entretien : attentes et effet souhaité, expériences antérieures et réactions, mode de vie et loisirs (sport, piscine, lunettes, lentilles, maquillage), temps disponible pour l'entretien, budget, besoin éventuel d'adaptation (installation, communication), sans présumer d'aucune situation.\nLéa : réaction probable à une prestation précédente (allergie possible aux colles ou aux patchs) : aucune prestation ce jour, report et orientation vers un médecin, sans poser de diagnostic ; explication bienveillante centrée sur sa sécurité ; décision notée sur la fiche cliente.\nNora : yeux irrités ou infectés, orgelet, blépharite, chirurgie oculaire récente, traitement asséchant, allergies connues (colles, latex), chute de cils ; en cas de doute, report et avis médical.\nTechnique : pose cil à cil légère, extensions fines et longueurs proportionnées, courbure plus relevée vers le coin externe pour ouvrir le regard sans l'alourdir ; rehaussement possible en alternative si elle préfère un entretien minimal ; choix validé avec elle.",
    points: 20,
  },
  {
    titre: "Exercice 2 — C3 : préparer le poste dans le respect de l'hygiène et de la désinfection",
    consigne:
      "Inès prépare son poste pour la pose de Nora. Le matin même, la cabine est froide et très sèche ; la poubelle déborde et les pinces de la veille sont dans un gobelet. 1. Décrivez l'ordre de préparation du poste. 2. Détaillez le protocole d'hygiène des mains et la tenue. 3. Décrivez le traitement des pinces, des surfaces et du linge. 4. Quels contrôles faites-vous sur les produits et sur l'ambiance de la cabine avant de commencer ?",
    reponseAttendue:
      "Ordre : poubelle vidée, surfaces nettoyées puis désinfectées, protection à usage unique sur le lit, matériel disposé dans l'ordre chronologique de la pose du côté de la main qui travaille, lampe loupe réglée, consommables sortis au fur et à mesure.\nMains et tenue : cheveux attachés, ongles courts sans bijoux, lavage des mains puis friction hydroalcoolique avant et après chaque cliente et à chaque interruption ; masque si prévu par le protocole.\nPinces : nettoyage pour éliminer les résidus de colle, rinçage, séchage, désinfection par immersion dans un produit désinfectant aux normes d'efficacité indiquées, temps de contact respecté, rangement en boîte propre et fermée ; stérilisation possible ; surfaces désinfectées entre chaque cliente ; linge changé ou à usage unique.\nContrôles : étiquetage des produits, numéro de lot, date d'ouverture notée et durée d'utilisation après ouverture, péremption, fiche de données de sécurité de la colle disponible ; température et hygrométrie relevées et ramenées dans la plage recommandée par la notice de la colle, ventilation.",
    points: 20,
  },
  {
    titre: "Exercice 3 — C2 : concevoir le mapping de Nora",
    consigne:
      "Nora a les yeux légèrement tombants, des cils naturels fins d'environ 7 à 8 mm, clairsemés au coin externe ; elle porte des lunettes. Elle a validé un effet naturel qui ouvre le regard. 1. Décrivez votre diagnostic du regard et du cil naturel. 2. Proposez un mapping par zones (longueurs, courbures, épaisseur). 3. Justifiez vos choix au regard des lunettes et du poids supporté par ses cils. 4. Comment présentez-vous le protocole à Nora et recueillez-vous son accord ?",
    reponseAttendue:
      "Diagnostic : regard qui s'affaisse au coin externe, paupière mobile peu visible à l'extérieur, cils fins et clairsemés, direction plutôt tombante ; tous les cils en pousse ne pourront pas recevoir une extension.\nMapping : longueurs progressives du coin interne vers le coin externe (par exemple 7–8 mm à l'intérieur, 9–10 mm au milieu et vers l'extérieur, sans dépasser nettement le cil naturel), courbure plus relevée au coin externe pour remonter le regard, épaisseur fine adaptée à des cils fins, effet léger.\nJustification : longueurs modérées pour ne pas toucher les verres des lunettes, épaisseur et longueur proportionnées pour ne pas surcharger des cils fins (risque de casse et de chute prématurée).\nPrésentation : mapping dessiné sur le patch et montré au miroir, photos de résultats réels présentées comme exemples et non comme garantie, étapes, durée, prix affiché et rythme des retouches ; accord de Nora noté sur la fiche cliente avant de commencer." +
      grille([["Diagnostic du regard et du cil", 5], ["Mapping par zones cohérent", 6], ["Justification sécurité et poids", 5], ["Présentation et accord", 4]]),
    points: 20,
  },
  {
    titre: "Exercice 4 — C2 : protocole de rehaussement personnalisé pour Camille",
    consigne:
      "Camille, 27 ans, porte des lentilles et dit avoir les yeux sensibles. Ses cils sont droits, clairs et mesurent environ 9 mm ; elle souhaite un rehaussement avec teinture. 1. Quelles vérifications préalables faites-vous ? 2. Comment choisissez-vous la taille du pad ? 3. Comment adaptez-vous les produits et les temps de pose à ses cils ? 4. Que notez-vous dans le protocole remis et validé ?",
    reponseAttendue:
      "Vérifications : contre-indications oculaires, allergies connues, réaction antérieure, état des cils ; lentilles retirées avant la prestation et remises après, une fois tout produit éliminé ; test préalable selon la notice des produits de rehaussement et de teinture, avec un délai suffisant avant la prestation.\nPad : taille choisie selon la longueur des cils et l'effet souhaité : pour des cils d'environ 9 mm et un effet naturel, un pad moyen ; trop petit, il frise excessivement ; trop grand, il relève à peine.\nProduits et temps : lotions adaptées à des cils fins ou sensibles quand la gamme le propose, temps de pose de la notice ajusté à la nature des cils (plus court pour des cils fins ou fragilisés), aucune application au ras de la muqueuse ; teinture réservée à l'usage professionnel, nuance choisie avec la cliente.\nProtocole : taille du pad, produits et numéros de lot, temps prévus, test préalable et résultat, accord de Camille, consignes après prestation." +
      grille([["Vérifications et test préalable", 6], ["Choix du pad justifié", 5], ["Adaptation produits et temps", 5], ["Protocole tracé et validé", 4]]),
    points: 20,
  },
  {
    titre: "Exercice 5 — C5 : réaliser le rehaussement et la teinture de Camille",
    consigne:
      "Le test préalable de Camille ne montre aucune réaction. 1. Décrivez la préparation (installation, nettoyage, protection). 2. Décrivez la pose du pad et le positionnement des cils. 3. Détaillez l'application de la lotion de mise en forme, de la lotion de fixation et de la teinture, et le contrôle des temps. 4. Comment obtenez-vous un résultat identique sur les deux yeux ? 5. Que faites-vous si Camille signale une brûlure ou un larmoiement pendant la pose ?",
    reponseAttendue:
      "Préparation : lentilles retirées, cliente installée tête maintenue, démaquillage et dégraissage des cils, patch ou protection sous les cils inférieurs, yeux fermés pendant toute la prestation.\nPad et cils : pad collé au plus près de la ligne des cils, cils relevés et positionnés un à un sur le pad, bien séparés, sans croisement, à l'aide d'un outil propre.\nProduits : lotion de mise en forme appliquée sur la partie prévue des cils, sans toucher la peau ni la racine de trop près, temps de pose de la notice adapté à la nature des cils et suivi au minuteur ; retrait ; lotion de fixation appliquée de la même façon, temps respecté ; retrait ; teinture appliquée selon la notice, temps respecté, retrait soigneux ; soin nourrissant.\nSymétrie : même taille de pad, même placement et mêmes temps des deux côtés, application décalée et minutée pour chaque œil, contrôle comparé à la fin.\nIncident : arrêt immédiat, retrait du produit, rinçage abondant de l'œil à l'eau ou au sérum physiologique, avis médical si la gêne persiste ; incident noté sur la fiche cliente avec les numéros de lot, déclaration en cosmétovigilance si l'effet est grave." +
      grille([["Préparation et protection", 4], ["Pad et positionnement", 5], ["Produits et temps maîtrisés", 6], ["Symétrie et gestion de l'incident", 5]]),
    points: 20,
  },
  {
    titre: "Exercice 6 — C5 : rehaussement doux pour Mme Duval, malentendante",
    consigne:
      "Mme Duval, 68 ans, est malentendante ; elle lit sur les lèvres. Ses cils sont fins et fragilisés par l'âge. Elle souhaite « des cils qui remontent ». 1. Comment adaptez-vous la communication avant et pendant la prestation, yeux fermés ? 2. La prestation est-elle possible ? Quelles précautions prenez-vous ? 3. Comment adaptez-vous le pad et les temps de pose ? 4. Quels conseils lui remettez-vous et sous quelle forme ?",
    reponseAttendue:
      "Communication : face à face, bien éclairée, sans masque si possible, phrases courtes ; consignes écrites ou montrées sur une tablette avant de commencer ; signaux convenus pour les moments où ses yeux sont fermés (toucher léger sur l'épaule pour prévenir, main levée pour demander une pause).\nFaisabilité : possible si aucune contre-indication (sécheresse oculaire importante, traitement ou chirurgie oculaire récente, irritation) ; questions sur ses traitements ; test préalable selon la notice ; sinon report et avis médical.\nAdaptation : pad choisi selon la longueur réelle des cils, effet doux ; lotions adaptées aux cils fins quand la gamme le propose et temps de pose raccourcis selon la notice pour des cils fragilisés ; soin nourrissant ; pas de teinture si les cils sont trop fragiles ou si le test n'est pas concluant.\nConseils : fiche en langage clair, gros caractères, bon contraste, remise et commentée face à face ; possibilité de poser ses questions par message écrit." +
      grille([["Communication adaptée", 5], ["Décision de faisabilité", 5], ["Adaptation du pad et des temps", 6], ["Conseils accessibles", 4]]),
    points: 20,
  },
  {
    titre: "Exercice 7 — C4 : réaliser la pose cil à cil de Nora",
    consigne:
      "Nora a validé son mapping. 1. Décrivez la phase préparatoire, de l'installation à la pose des patchs. 2. Expliquez l'isolation d'un cil et la prise de l'extension. 3. Indiquez la juste dose de colle, le point d'adhérence et la distance à respecter avec la paupière. 4. Décrivez la chronologie de pose. 5. Quels contrôles faites-vous en fin de pose ?",
    reponseAttendue:
      "Préparation : cliente installée confortablement, lunettes retirées, démaquillage, nettoyage et dégraissage des cils, séchage ; patchs posés sous les cils inférieurs sans toucher la muqueuse, ruban médical si besoin pour dégager la paupière ; yeux fermés pendant toute la pose ; hygromètre vérifié, goutte de colle neuve.\nIsolation : la pince d'isolation sépare un cil naturel de ses voisins sans tirer, tout au long de la pose ; l'extension est saisie par la pince de pose au tiers environ de sa longueur, dans le bon sens de courbure.\nColle et adhérence : seule la base de l'extension est trempée, sans surplus ; l'extension est posée sur le dessus ou le côté du cil naturel isolé, sur une bonne partie de sa base, à environ 0,5 à 1 mm de la paupière, sans jamais toucher la peau, dans la direction du cil.\nChronologie : pose répartie selon le mapping (repères aux coins et au centre, puis remplissage), en alternant les zones et les yeux pour laisser polymériser et éviter de coller des cils entre eux.\nContrôles : aucun cil collé à un autre (passage du goupillon et séparation à la pince), adhérence de chaque extension, symétrie des deux yeux, ligne régulière, aucune extension sur un cil trop court ou trop fin ; polymérisation, retrait délicat des patchs, miroir et validation avec Nora." +
      grille([["Phase préparatoire", 4], ["Isolation et prise", 5], ["Colle, adhérence et distance", 6], ["Chronologie et contrôles", 5]]),
    points: 20,
  },
  {
    titre: "Exercice 8 — C4 : contrôle qualité et correction d'une pose (Sophie)",
    consigne:
      "Sophie, 36 ans, a les yeux ronds et rapprochés et des cils denses ; elle nage trois fois par semaine. En fin de pose, Inès constate trois cils collés ensemble au coin interne gauche, une extension posée trop près de la paupière et un œil visiblement plus fourni que l'autre. 1. Quel mapping convenait aux yeux de Sophie ? 2. Comment corrigez-vous chacun des trois défauts ? 3. Quels critères permettent de juger un résultat homogène ? 4. Comment évitez-vous ces défauts à l'avenir ?",
    reponseAttendue:
      "Mapping : pour des yeux ronds et rapprochés, éviter d'allonger le coin interne, longueurs plus courtes à l'intérieur et allongement progressif vers l'extérieur pour étirer le regard ; cils denses : épaisseur modérée, pas de surcharge.\nCorrections : cils collés séparés à la pince et, si besoin, extension retirée avec une petite quantité de dissolvant appliquée localement puis reposée ; extension trop près de la paupière retirée et reposée à la bonne distance (risque d'inconfort et d'irritation) ; asymétrie corrigée en complétant l'œil le moins fourni selon le mapping.\nHomogénéité : même densité et même ligne sur les deux yeux, transitions de longueur régulières, direction des extensions harmonieuse, aucune extension isolée qui dépasse, adhérence solide, aucun cil collé.\nPrévention : isolation contrôlée à chaque extension, juste dose de colle, pose alternée entre les yeux, comptage ou repères par zone, contrôle intermédiaire ; conseils adaptés à la piscine (rinçage à l'eau claire, séchage en tamponnant, brossage)." +
      grille([["Mapping adapté", 4], ["Corrections sûres", 6], ["Critères d'homogénéité", 5], ["Prévention et conseils", 5]]),
    points: 20,
  },
  {
    titre: "Exercice 9 — C6 : fiche cliente, traçabilité et incident",
    consigne:
      "Trois jours après sa pose, Sophie appelle : sa paupière droite est rouge et gonflée. 1. Que lui conseillez-vous immédiatement ? 2. Quelles informations la fiche cliente et le registre des produits doivent-ils contenir pour retrouver la colle et les patchs utilisés ? 3. Que faites-vous des informations recueillies (traçabilité, cosmétovigilance) ? 4. Quelles règles du RGPD appliquez-vous à ces données ?",
    reponseAttendue:
      "Conseil : ne pas frotter, rincer à l'eau claire, ne pas appliquer de produit, consulter rapidement un médecin ; proposer une dépose si le médecin l'estime utile ; ne pas poser de diagnostic.\nFiche et registre : identité, date et type de prestation, contre-indications vérifiées, consentement, produits utilisés avec marque, référence, numéro de lot, date d'ouverture et durée d'utilisation après ouverture, patchs et ruban, observations, photos avec accord, conseils remis.\nSuites : incident noté sur la fiche (date, symptômes, conseils donnés), produit et lot isolés ; effet indésirable grave déclaré dans le cadre de la cosmétovigilance (ANSM) et information de la personne responsable du produit ; prochaine prestation subordonnée à l'avis médical.\nRGPD : ces informations sont des données de santé : information de la cliente et consentement explicite, données limitées à l'utile, accès protégé, durée de conservation définie, droits d'accès, de rectification et d'effacement." +
      grille([["Conduite à tenir immédiate", 5], ["Contenu de la fiche et du registre", 6], ["Traçabilité et cosmétovigilance", 5], ["Respect du RGPD", 4]]),
    points: 20,
  },
  {
    titre: "Exercice 10 — C6 : conseils d'entretien personnalisés et planification des retouches",
    consigne:
      "Inès veut remettre des conseils personnalisés à Nora (extensions, lunettes), à Sophie (extensions, piscine trois fois par semaine) et à Camille (rehaussement et teinture, lentilles). 1. Rédigez les conseils propres à chacune. 2. Listez les mauvaises pratiques à éviter. 3. Proposez un rythme de retouche et justifiez-le par le cycle du cil. 4. Comment rendez-vous ces conseils accessibles et vérifiez-vous leur compréhension ?",
    reponseAttendue:
      "Nora : ne pas mouiller les cils pendant le délai indiqué par la notice de la colle, brossage quotidien avec une brossette propre, lunettes posées et retirées sans frotter les cils, nettoyage avec un produit sans huile.\nSophie : délai sans eau après la pose, puis rinçage à l'eau claire après la piscine et séchage en tamponnant, brossage, lunettes de natation posées sans écraser les cils.\nCamille : ne pas mouiller ni maquiller les cils pendant le délai indiqué après le rehaussement et la teinture, pas de recourbe-cils, soin nourrissant, lentilles manipulées avec des mains propres.\nMauvaises pratiques : frotter, arracher les extensions, démaquillant huileux, mascara waterproof sur les extensions, vapeur et sauna dans les premières heures, dormir le visage écrasé dans l'oreiller.\nRetouches : les cils se renouvellent en continu (phases de croissance, de transition et de repos) et tombent avec leurs extensions : retouche toutes les 2 à 4 semaines environ pour les extensions ; nouveau rehaussement quand les cils rehaussés ont été renouvelés, en général après plusieurs semaines.\nAccessibilité : fiche en langage clair, gros caractères, pictogrammes, version numérique lisible ; reformulation par la cliente, contact laissé pour toute question ; conduite à tenir en cas d'irritation." +
      grille([["Conseils personnalisés", 6], ["Mauvaises pratiques", 4], ["Rythme des retouches justifié", 5], ["Accessibilité et compréhension", 5]]),
    points: 20,
  },
];

// Les deux premières mises en situation reçoivent aussi leur grille.
CIL21_EXERCICES[0].reponseAttendue += grille([["Thèmes de l'entretien", 5], ["Décision pour Léa", 6], ["Contre-indications vérifiées", 5], ["Technique justifiée", 4]]);
CIL21_EXERCICES[1].reponseAttendue += grille([["Ordre de préparation", 5], ["Hygiène des mains et tenue", 4], ["Traitement du matériel", 6], ["Contrôles produits et ambiance", 5]]);

// ---------------------------------------------------------------------------
// QCM (10 questions chacun), un par compétence
// Format lu par le générateur d'exercices : « 1) … A) …   B) … » + « 1-B  2-C … ».
// Aucune parenthèse dans les énoncés et les options (le parseur se sert de « A) »).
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
  ["Avant toute prestation du regard, l'entretien de découverte sert d'abord à :", ["Vendre la prestation la plus longue", "Comprendre les attentes, le mode de vie et repérer les contre-indications", "Choisir la couleur des patchs", "Remplir la fiche sans la cliente"], 1],
  ["Une cliente dont les paupières ont gonflé après une pose récente :", ["Ne reçoit pas de prestation ce jour et est orientée vers un médecin", "Reçoit une pose avec moins de colle", "Reçoit une pose sur un seul œil", "Reçoit un rehaussement à la place"], 0],
  ["Une conjonctivite en cours est :", ["Une précaution sans conséquence", "Une indication de rehaussement", "Une contre-indication : report de la prestation", "Sans rapport avec les cils"], 2],
  ["Face à un doute sur une contre-indication médicale, la professionnelle :", ["Pose un diagnostic", "Réalise la prestation plus vite", "Demande l'avis d'une autre cliente", "Reporte et conseille de consulter un médecin"], 3],
  ["Les lentilles de contact doivent être :", ["Retirées avant la prestation et remises après", "Gardées pendant la pose", "Remplacées par des lunettes pendant la pose", "Nettoyées avec le dissolvant"], 0],
  ["Une allergie connue aux cyanoacrylates interdit :", ["Le démaquillage", "La pose d'extensions avec ces colles", "Le brossage des cils", "La prise de rendez-vous"], 1],
  ["Les patchs ou rubans en latex posent un problème chez une cliente :", ["Aux yeux clairs", "Qui nage", "Allergique au latex", "Qui porte des lunettes"], 2],
  ["Le choix entre extension, rehaussement ou abstention dépend :", ["Uniquement du prix", "De la mode du moment", "De la marque des produits", "Des attentes, de l'état des cils et des contre-indications"], 3],
  ["Pour accueillir une cliente malentendante, la professionnelle :", ["Parle face à elle et prévoit des consignes écrites et des signaux convenus", "S'adresse seulement à son accompagnant", "Refuse la prestation", "Parle plus fort dans son dos"], 0],
  ["Vrai ou faux : la prévention du risque sanitaire commence dès l'entretien, avant toute manipulation.", VF, 0],
];

const QCM_C2: Q[] = [
  ["Le mapping des extensions de cils permet de :", ["Fixer le prix", "Planifier longueurs, courbures et épaisseurs par zone de l'œil", "Remplacer le diagnostic", "Choisir la colle"], 1],
  ["Pour des yeux légèrement tombants, on cherche à :", ["Relever le coin externe sans alourdir le regard", "Allonger fortement le centre", "Charger le coin interne", "Poser les extensions les plus épaisses"], 0],
  ["Pour des yeux rapprochés, on évite plutôt :", ["D'allonger le coin externe", "De choisir une courbure C", "D'allonger le coin interne", "De faire un mapping"], 2],
  ["Une extension trop longue ou trop épaisse pour le cil naturel :", ["Renforce le cil", "N'a aucun effet", "Accélère la pousse", "Surcharge le cil et favorise sa casse ou sa chute"], 3],
  ["La courbure J correspond à :", ["Une courbure très légère, proche d'un cil droit", "La courbure la plus marquée", "Une teinture", "Une taille de pad"], 0],
  ["La taille du pad de rehaussement se choisit surtout selon :", ["La couleur des yeux", "La longueur des cils naturels et l'effet souhaité", "Le prix de la prestation", "La marque de la lotion"], 1],
  ["Un pad trop petit pour la longueur des cils donne :", ["Un effet à peine relevé", "Une teinture plus foncée", "Une courbure excessive, cils très frisés", "Aucun changement"], 2],
  ["Pour des cils fins ou fragilisés, les temps de pose du rehaussement sont en général :", ["Doublés", "Identiques quel que soit le cil", "Supprimés", "Raccourcis selon la notice"], 3],
  ["Une photo ou une simulation présentée à la cliente est :", ["Une aide visuelle, le résultat dépendant de ses cils", "Une garantie de résultat", "Un contrat", "Une obligation légale"], 0],
  ["Vrai ou faux : le protocole personnalisé et le prix sont validés par la cliente avant de commencer.", VF, 0],
];

const QCM_C3: Q[] = [
  ["La friction hydroalcoolique des mains se fait :", ["Une fois par jour", "Avant et après chaque cliente et à chaque interruption", "Seulement si les mains sont sales", "Uniquement après la pose"], 1],
  ["Entre deux clientes, les pinces sont :", ["Nettoyées puis désinfectées, voire stérilisées", "Essuyées avec un mouchoir", "Rangées telles quelles", "Rincées à l'eau froide seulement"], 0],
  ["Le temps de contact d'un désinfectant :", ["Peut être réduit si on est pressé", "N'a pas d'importance", "Doit être respecté pour que le produit soit efficace", "Se compte après le séchage"], 2],
  ["Les patchs, micro-brosses et goupillons sont :", ["Réutilisés après rinçage", "Partagés entre clientes", "Désinfectés à l'alcool puis réutilisés", "À usage unique, jetés après la cliente"], 3],
  ["Une hygrométrie trop basse de la cabine :", ["Ralentit la polymérisation de la colle cyanoacrylate", "Accélère toujours la colle", "N'a aucun effet", "Abîme les pinces"], 0],
  ["Les vapeurs de colle cyanoacrylate sont :", ["Sans danger", "Irritantes pour les yeux et les voies respiratoires", "Bénéfiques pour les cils", "Uniquement odorantes"], 1],
  ["La fiche de données de sécurité d'une colle indique notamment :", ["Le prix conseillé", "La liste des clientes", "Les dangers et les précautions de manipulation et de stockage", "Le mapping recommandé"], 2],
  ["Sur l'étiquette d'un produit cosmétique, on doit trouver notamment :", ["Le nom de la cliente", "Le prix de revente", "Le nom de la formatrice", "Le numéro de lot et la personne responsable"], 3],
  ["Le symbole du pot ouvert indique :", ["La durée d'utilisation après ouverture", "La date de fabrication", "Le pays d'origine", "La température de stockage"], 0],
  ["Vrai ou faux : une bonne ventilation de la cabine protège la cliente et la professionnelle des vapeurs de colle.", VF, 0],
];

const QCM_C4: Q[] = [
  ["Pendant la pose d'extensions, les yeux de la cliente sont :", ["Ouverts pour vérifier le résultat", "Fermés pendant toute la pose", "Ouverts une fois sur deux", "Fermés seulement pour l'œil travaillé"], 1],
  ["L'isolation consiste à :", ["Séparer un cil naturel de ses voisins pour y poser une extension", "Coller plusieurs cils ensemble", "Retirer les cils courts", "Couper les cils naturels"], 0],
  ["L'extension est posée à environ :", ["Contre la paupière", "3 mm de la paupière", "0,5 à 1 mm de la paupière, sans toucher la peau", "Au milieu du cil naturel"], 2],
  ["Pour la juste dose de colle, on trempe :", ["Toute l'extension", "La pince entière", "Le cil naturel", "Seulement la base de l'extension, sans surplus"], 3],
  ["Une goutte de colle se renouvelle régulièrement parce que :", ["Elle épaissit et polymérise à l'air", "Elle change de couleur", "Elle refroidit les pinces", "Elle perd son odeur"], 0],
  ["Poser alternativement d'une zone à l'autre et d'un œil à l'autre permet :", ["D'aller plus vite sans contrôler", "De laisser polymériser et d'éviter de coller des cils entre eux", "D'utiliser plus de colle", "De supprimer le mapping"], 1],
  ["Des cils collés entre eux en fin de pose doivent être :", ["Laissés en l'état", "Coupés", "Séparés et, si besoin, l'extension reposée", "Recouverts de mascara"], 2],
  ["Une extension ne doit pas être posée sur :", ["Un cil naturel sain et mature", "Un cil du coin externe", "Un cil isolé", "Un cil trop court ou en tout début de pousse"], 3],
  ["Un résultat homogène se reconnaît à :", ["Une densité et une ligne régulières, symétriques sur les deux yeux", "Des extensions de longueurs aléatoires", "Un œil plus fourni que l'autre", "Des extensions collées en paquets"], 0],
  ["Vrai ou faux : la dépose d'extensions se fait avec un dissolvant adapté, sans tirer sur les cils.", VF, 0],
];

const QCM_C5: Q[] = [
  ["Le rehaussement de cils agit en modifiant :", ["La couleur de l'iris", "Temporairement les liaisons de la kératine du cil", "La longueur du cil", "Le nombre de cils"], 1],
  ["L'ordre des produits d'un rehaussement est :", ["Lotion de mise en forme, puis lotion de fixation", "Lotion de fixation, puis lotion de mise en forme", "Teinture, puis colle", "Dissolvant, puis lotion"], 0],
  ["Les temps de pose des lotions sont fixés :", ["Au hasard", "Toujours au maximum", "Selon la notice du fabricant et la nature des cils", "Selon l'humeur de la cliente"], 2],
  ["Avant un rehaussement associé à une teinture, on réalise :", ["Une dépose", "Une épilation", "Un mapping d'extensions", "Un test préalable selon la notice des produits"], 3],
  ["Les cils sont positionnés sur le pad :", ["Un à un, bien séparés et sans croisement", "En paquets serrés", "Sans brossage", "Après la lotion de fixation"], 0],
  ["Si du produit entre dans l'œil, la professionnelle :", ["Continue la prestation", "Rince abondamment et conseille un avis médical si la gêne persiste", "Applique la lotion suivante", "Frotte l'œil"], 1],
  ["Pour un rendu identique sur les deux yeux, on utilise :", ["Deux tailles de pad différentes", "Des temps différents selon l'œil", "Le même pad, le même placement et les mêmes temps minutés", "Aucun minuteur"], 2],
  ["Les teintures pour cils utilisées en institut sont :", ["Des colorations capillaires classiques", "Des produits alimentaires", "Des encres de tatouage", "Des produits encadrés par la réglementation cosmétique et réservés à l'usage professionnel"], 3],
  ["Sur des cils très fins ou abîmés, la professionnelle :", ["Adapte ou raccourcit les temps, voire reporte la prestation", "Double les temps de pose", "Applique deux fois la lotion de mise en forme", "Utilise un pad plus petit pour friser davantage"], 0],
  ["Vrai ou faux : la lotion ne doit pas être appliquée au contact de la peau ni de la muqueuse de l'œil.", VF, 0],
];

const QCM_C6: Q[] = [
  ["La fiche cliente doit contenir :", ["Seulement le prénom", "La prestation, les produits et lots utilisés, les contre-indications vérifiées et le consentement", "Les avis des autres clientes", "Le mot de passe de la cliente"], 1],
  ["Noter le numéro de lot des produits permet :", ["De retrouver le produit en cas d'effet indésirable", "De connaître le prix", "De choisir la courbure", "D'éviter le diagnostic"], 0],
  ["Les informations sur les allergies d'une cliente sont :", ["Des données publiques", "Des données commerciales", "Des données de santé protégées par le RGPD", "Des informations sans importance"], 2],
  ["Un effet indésirable grave lié à un produit cosmétique :", ["Doit être caché", "Se règle par une remise", "Ne concerne pas la professionnelle", "Relève de la cosmétovigilance et peut être déclaré à l'ANSM"], 3],
  ["Les retouches d'extensions sont en général prévues :", ["Toutes les 2 à 4 semaines environ, selon la pousse", "Une fois par an", "Le lendemain de la pose", "Jamais"], 0],
  ["Les retouches sont nécessaires parce que :", ["La colle change de couleur", "Les cils naturels se renouvellent et tombent avec leurs extensions", "Les extensions rétrécissent", "La cliente change d'avis"], 1],
  ["Juste après une pose d'extensions, on conseille :", ["Un démaquillant huileux", "Un mascara waterproof", "D'éviter l'eau et la vapeur pendant le délai indiqué par la notice", "De frotter pour assouplir"], 2],
  ["Une fiche conseils accessible est :", ["Écrite en petits caractères", "Uniquement orale", "Réservée aux clientes fidèles", "En langage clair, lisible, remise et expliquée à la cliente"], 3],
  ["Les photos avant et après d'une cliente peuvent être publiées :", ["Seulement avec son accord écrit, distinct du consentement aux soins", "Librement", "Si le visage est flou", "Après la retouche"], 0],
  ["Vrai ou faux : la durée de conservation des fiches clientes doit être définie et appliquée.", VF, 0],
];

const QCM = {
  C1: qcmExercice("QCM C1 — Analyser la demande et identifier les contre-indications", QCM_C1),
  C2: qcmExercice("QCM C2 — Concevoir un protocole personnalisé", QCM_C2),
  C3: qcmExercice("QCM C3 — Préparer l'environnement : hygiène et désinfection", QCM_C3),
  C4: qcmExercice("QCM C4 — Réaliser une pose d'extensions cil à cil", QCM_C4),
  C5: qcmExercice("QCM C5 — Effectuer un rehaussement de cils sécurisé", QCM_C5),
  C6: qcmExercice("QCM C6 — Assurer le suivi et la traçabilité", QCM_C6),
};

/** Les 6 QCM de compétence, dans l'ordre C1 à C6. */
export const CIL21_QCM_COMPETENCES: AIContentExercise[] = [QCM.C1, QCM.C2, QCM.C3, QCM.C4, QCM.C5, QCM.C6];

/**
 * Ordre volontaire : évaluations ALTERNÉES, dans l'ordre des modules — jamais deux QCM à la suite, au plus deux
 * mises en situation consécutives, et la liste commence par mise en situation / QCM / mise en situation (une
 * évaluation par journée sur 3 jours). Les mises en situation gardent leur numéro (« Exercice N »), qui pilote
 * la banque de productions de `cils21hHumanized.ts`.
 */
const E = CIL21_EXERCICES;
export const CIL21_EXERCICES_COMPLETS: AIContentExercise[] = [
  E[0], QCM.C1, E[1], QCM.C3, E[2], E[3], QCM.C2, E[4], QCM.C5, E[5], E[6], QCM.C4, E[7], E[8], QCM.C6, E[9],
];

const RESSOURCES_SUPPORTS_HTML = `
<ul>
  <li><strong>Support de cours « Mettre en valeur le regard par la pose d'extensions et le rehaussement de cils » (5 chapitres, un par module)</strong> : cours détaillé, tableaux, exemples tirés du fil rouge d'Inès et de « L'Atelier Prunelle » (personnages et lieu fictifs), encadrés « À retenir », quiz et cas pratiques corrigés.</li>
  <li><strong>Fiches techniques</strong> : diagnostic du regard, gabarits de mapping, tableau des courbures, longueurs et épaisseurs, protocole de pose cil à cil, protocole de rehaussement et de teinture, protocole de dépose.</li>
  <li><strong>Modèles de documents</strong> : fiche cliente avec questionnaire de contre-indications et consentement, check-lists d'hygiène du poste, registre de traçabilité des produits, fiches conseils après extensions et après rehaussement en langage clair, fiche d'incident.</li>
</ul>`;

const RESSOURCES_OUTILS_HTML = `
<ul>
  <li><strong>Salle de formation équipée</strong> : un poste de pose par stagiaire, lits de soin réglables, lampes loupes, tabourets réglables, ventilation, hygromètre et thermomètre.</li>
  <li><strong>Matériel et produits</strong> présentés de façon neutre : pinces, extensions de différentes courbures, longueurs et épaisseurs, colles, nettoyants, patchs, dissolvant, kits de rehaussement de cils, teintures pour cils à usage professionnel, produits d'hygiène et consommables.</li>
  <li><strong>Modèles</strong> : têtes d'entraînement, puis modèles volontaires pour la pratique et l'évaluation finale.</li>
</ul>`;

const RESSOURCES_COMPL_HTML = `
<ul>
  <li><strong>France Compétences — fiche RS7650</strong> : <a href="https://www.francecompetences.fr/recherche/rs/7650/">https://www.francecompetences.fr/recherche/rs/7650/</a> — compétences attestées, modalités d'évaluation, prérequis.</li>
  <li><strong>EUR-Lex — règlement (CE) n° 1223/2009 relatif aux produits cosmétiques</strong> : <a href="https://eur-lex.europa.eu/eli/reg/2009/1223/oj">https://eur-lex.europa.eu/eli/reg/2009/1223/oj</a> — étiquetage, personne responsable, effets indésirables graves.</li>
  <li><strong>ANSM — cosmétovigilance</strong> : <a href="https://ansm.sante.fr/">https://ansm.sante.fr/</a> — déclaration des effets indésirables liés aux produits cosmétiques.</li>
  <li><strong>CNIL</strong> : <a href="https://www.cnil.fr/">https://www.cnil.fr/</a> — RGPD, données de santé, fichiers clients.</li>
  <li><strong>INRS</strong> : <a href="https://www.inrs.fr/">https://www.inrs.fr/</a> — risques chimiques, fiches de données de sécurité, ventilation.</li>
</ul>`;

/** Vidéos : uniquement des recherches YouTube, aucun identifiant de vidéo inventé. */
export const CIL21_VIDEOS = [
  { title: "Diagnostic du regard et mapping des extensions de cils", description: "Recherche YouTube : morphologie des yeux, choix des longueurs et des courbures.", url: "https://www.youtube.com/results?search_query=mapping+extension+de+cils+morphologie+des+yeux" },
  { title: "Hygiène du poste en extension de cils", description: "Recherche YouTube : désinfection des pinces, préparation du poste, consommables à usage unique.", url: "https://www.youtube.com/results?search_query=hygi%C3%A8ne+d%C3%A9sinfection+pinces+extension+de+cils" },
  { title: "Rehaussement de cils étape par étape", description: "Recherche YouTube : choix du pad, positionnement des cils, temps de pose.", url: "https://www.youtube.com/results?search_query=rehaussement+de+cils+%C3%A9tapes+pad+temps+de+pose" },
  { title: "Teinture de cils en institut", description: "Recherche YouTube : test préalable, protection, application de la teinture.", url: "https://www.youtube.com/results?search_query=teinture+de+cils+institut+tutoriel" },
  { title: "Isolation et pose cil à cil", description: "Recherche YouTube : isolation du cil naturel, juste dose de colle, distance de la paupière.", url: "https://www.youtube.com/results?search_query=extension+de+cils+cil+%C3%A0+cil+isolation+tutoriel" },
  { title: "Dépose d'extensions de cils en sécurité", description: "Recherche YouTube : protection de l'œil, dissolvant en gel ou en crème.", url: "https://www.youtube.com/results?search_query=d%C3%A9pose+extension+de+cils+dissolvant+tutoriel" },
];

export const CIL21_CONTENT_PACK: AIContentPack = {
  besoins: {
    besoinsList: BESOINS_LIST,
    syntheseHtml: SYNTHESE_HTML,
    adaptationsHtml: ADAPTATIONS_HTML,
  },
  chapters: [],
  exercises: CIL21_EXERCICES_COMPLETS,
  ressources: {
    supportsHtml: RESSOURCES_SUPPORTS_HTML,
    outilsHtml: RESSOURCES_OUTILS_HTML,
    ressourcesComplHtml: RESSOURCES_COMPL_HTML,
    videos: CIL21_VIDEOS,
  },
};

// ---------------------------------------------------------------------------
// Pack évaluation — QCM de positionnement de début (corrigé expliqué) et QCM de fin
// ---------------------------------------------------------------------------
export const CIL21_QCM_DEBUT: AIQCMQuestion[] = [
  { question: "Une cliente dont les paupières ont gonflé après une pose précédente :", options: ["Reçoit une pose avec une autre colle sans rien demander", "Ne reçoit pas de prestation ce jour et est orientée vers un médecin", "Reçoit une pose plus rapide", "Reçoit un rehaussement à la place"], correctIndex: 1 },
  { question: "Entre deux clientes, les pinces de pose sont :", options: ["Nettoyées puis désinfectées", "Essuyées avec un mouchoir", "Rangées telles quelles", "Partagées avec une collègue"], correctIndex: 0 },
  { question: "Le mapping des extensions de cils sert à :", options: ["Calculer le prix", "Teinter les cils", "Planifier longueurs et courbures selon l'œil", "Remplacer le diagnostic"], correctIndex: 2 },
  { question: "La taille du pad de rehaussement se choisit selon :", options: ["La couleur des yeux", "Le prix", "La marque de la lotion", "La longueur des cils naturels et l'effet souhaité"], correctIndex: 3 },
  { question: "Dans un rehaussement de cils, la lotion de fixation s'applique :", options: ["Après la lotion de mise en forme", "Avant la lotion de mise en forme", "À la place du pad", "Sur la paupière"], correctIndex: 0 },
  { question: "Avant une teinture de cils, la professionnelle réalise :", options: ["Une dépose", "Un test préalable selon la notice du produit", "Une épilation", "Un mapping"], correctIndex: 1 },
  { question: "Une extension de cil est collée :", options: ["Sur plusieurs cils à la fois", "Sur la paupière", "Sur un seul cil naturel isolé, sans toucher la peau", "Sur le sourcil"], correctIndex: 2 },
  { question: "Les colles pour extensions de cils sont en général à base de :", options: ["Silicone", "Cire", "Eau", "Cyanoacrylate"], correctIndex: 3 },
  { question: "Noter le numéro de lot des produits utilisés sur la fiche cliente permet :", options: ["De retrouver le produit en cas de réaction", "De fixer le prix", "De choisir la courbure", "De remplacer le consentement"], correctIndex: 0 },
  { question: "Les retouches d'extensions sont nécessaires parce que :", options: ["La colle change de couleur", "Les cils naturels se renouvellent et tombent avec leurs extensions", "Les extensions rétrécissent", "La cliente change de mapping"], correctIndex: 1 },
];

/** Explications du corrigé du positionnement, dans l'ordre des questions. */
export const CIL21_QCM_DEBUT_EXPLICATIONS: string[] = [
  "Une réaction après une pose précédente fait suspecter une allergie : aucune prestation ce jour, orientation vers un médecin, sans poser de diagnostic (chapitre 1).",
  "Les pinces sont nettoyées pour retirer les résidus, puis désinfectées avec un produit adapté et un temps de contact respecté ; la stérilisation est possible (chapitre 1).",
  "Le mapping répartit longueurs, courbures et épaisseurs par zone de l'œil pour obtenir l'effet validé avec la cliente (chapitre 2).",
  "Le pad se choisit selon la longueur des cils et l'effet souhaité : trop petit, il frise excessivement ; trop grand, il relève à peine (chapitres 2 et 3).",
  "La lotion de mise en forme assouplit les liaisons de la kératine, la lotion de fixation fige la nouvelle courbure : l'ordre est imposé (chapitre 3).",
  "Les teintures pour cils sont réservées à l'usage professionnel ; un test préalable est réalisé selon la notice (chapitre 3).",
  "Chaque extension est posée sur un seul cil naturel isolé, à distance de la paupière, sans toucher la peau (chapitre 4).",
  "Les colles pour extensions sont à base de cyanoacrylate, qui polymérise au contact de l'humidité ; leurs vapeurs sont irritantes (chapitres 1 et 4).",
  "Le numéro de lot relie la prestation au produit : indispensable en cas d'effet indésirable et pour la cosmétovigilance (chapitre 5).",
  "Les cils se renouvellent en continu ; une extension tombe avec son cil, d'où des retouches toutes les 2 à 4 semaines environ (chapitre 5).",
];

export const CIL21_QCM_FIN: AIQCMQuestion[] = [
  { question: "Une conjonctivite en cours le jour du rendez-vous impose :", options: ["De reporter la prestation et de conseiller un avis médical", "De poser plus vite", "De poser un seul œil", "D'utiliser un pad plus grand"], correctIndex: 0 },
  { question: "La friction hydroalcoolique des mains se fait :", options: ["Une fois par jour", "Uniquement après la pose", "Avant et après chaque cliente et à chaque interruption", "Seulement si les mains sont sales"], correctIndex: 2 },
  { question: "Pour des yeux légèrement tombants, le mapping cherche à :", options: ["Allonger vers le bas", "Relever le coin externe sans alourdir le regard", "Charger le coin interne", "Poser les extensions les plus épaisses"], correctIndex: 1 },
  { question: "Pour des cils fins ou fragilisés, les temps de pose du rehaussement sont :", options: ["Doublés", "Identiques", "Supprimés", "Adaptés ou raccourcis selon la notice"], correctIndex: 3 },
  { question: "Pendant un rehaussement, les cils sont positionnés sur le pad :", options: ["Un à un, séparés et sans croisement", "En paquets", "Après la lotion de fixation", "Sans brossage"], correctIndex: 0 },
  { question: "L'extension est posée à environ :", options: ["Contre la paupière", "0,5 à 1 mm de la paupière, sans toucher la peau", "3 mm de la paupière", "Au bout du cil naturel"], correctIndex: 1 },
  { question: "Des cils collés entre eux en fin de pose doivent être :", options: ["Laissés en l'état", "Coupés", "Séparés et, si besoin, l'extension reposée", "Recouverts de mascara"], correctIndex: 2 },
  { question: "Le règlement européen qui encadre les produits cosmétiques est le :", options: ["Règlement sur les jouets", "Code de la route", "Règlement sur les dispositifs médicaux uniquement", "Règlement (CE) n° 1223/2009"], correctIndex: 3 },
  { question: "Les allergies notées sur la fiche cliente sont :", options: ["Des données de santé : consentement explicite, accès protégé, durée de conservation définie", "Des données publiques", "Des informations à publier", "Des données sans protection"], correctIndex: 0 },
  { question: "Juste après une pose d'extensions, on conseille à la cliente :", options: ["Un démaquillant huileux", "D'éviter l'eau et la vapeur pendant le délai indiqué et de brosser ses cils chaque jour", "Un mascara waterproof", "De frotter ses cils"], correctIndex: 1 },
];

export const CIL21_EVAL_PACK: AIEvalPack = {
  qcmDebut: CIL21_QCM_DEBUT,
  qcmFin: CIL21_QCM_FIN,
  exerciceIntermediaire: {
    titre: "Cas pratique intermédiaire (fin du module 3, jour 2) — une matinée chargée à « L'Atelier Prunelle », cas fictif",
    contexte:
      "Inès a enchaîné trois rendez-vous (personnages et lieu fictifs). Camille arrive pour un rehaussement avec teinture : elle a gardé ses lentilles et n'a pas fait de test préalable. Inès a posé le pad de Camille sans brosser ses cils, a laissé la lotion de mise en forme « un peu plus longtemps pour que ça tienne » et n'a noté aucun numéro de lot. Les pinces utilisées pour la cliente précédente sont restées sur le chariot.",
    questions: [
      { question: "Quelles vérifications manquaient avant de commencer, et que fallait-il faire ?", reponseAttendue: "Retrait des lentilles avant la prestation, questions sur les contre-indications et les allergies, test préalable selon la notice des produits de rehaussement et de teinture réalisé avec un délai suffisant ; sans test, report de la teinture ; consentement et données de santé notés sur la fiche cliente conformément au RGPD.", points: 5 },
      { question: "Quelles erreurs techniques relevez-vous dans le rehaussement, et quels risques entraînent-elles ?", reponseAttendue: "Cils non brossés ni positionnés un à un : courbure irrégulière, cils croisés ; temps de pose dépassé : cils trop frisés, secs ou cassants, risque d'irritation ; il faut suivre la notice et adapter le temps à la nature des cils, avec un minuteur et le même temps pour les deux yeux.", points: 5 },
      { question: "Quelles fautes d'hygiène corrigez-vous ?", reponseAttendue: "Pinces de la cliente précédente : nettoyage puis désinfection avec temps de contact respecté, rangement dans une boîte propre ; surfaces désinfectées entre chaque cliente ; friction hydroalcoolique des mains ; consommables à usage unique jetés.", points: 5 },
      { question: "Que devez-vous noter pour assurer la traçabilité de la prestation de Camille ?", reponseAttendue: "Date, prestation, taille du pad, produits utilisés avec marque, référence, numéro de lot et date d'ouverture, temps de pose réels, résultat du test préalable, observations, conseils remis ; ces informations permettent de retrouver un produit en cas d'effet indésirable (cosmétovigilance).", points: 5 },
    ],
  },
  evaluationFinale: {
    titre: "Évaluation finale de la formation (jour 3) — pose cil à cil et rehaussement sur modèle, fiche cliente et conseils, grille d'observation des compétences C1 à C6",
    exercices: [
      {
        titre: "Partie 1 — Accueil, diagnostic et protocole personnalisé (C1, C2)",
        consigne: "Accueillez votre modèle comme une cliente : entretien, diagnostic visuel, contre-indications, fiche cliente ; concevez le mapping et le protocole de rehaussement, présentez-les et faites-les valider.",
        reponseAttendue: "Entretien complet, contre-indications vérifiées et décision justifiée, fiche cliente conforme au RGPD ; mapping adapté à la morphologie et au cil naturel ; taille du pad et temps justifiés ; validation par la cliente et prix annoncé.",
        points: 20,
      },
      {
        titre: "Partie 2 — Préparation du poste (C3)",
        consigne: "Préparez votre poste devant l'évaluatrice : hygiène des mains, désinfection, matériel dans l'ordre chronologique, contrôle des produits et de l'ambiance.",
        reponseAttendue: "Mains et tenue conformes ; surfaces et matériel nettoyés puis désinfectés ; consommables à usage unique ; produits vérifiés (étiquetage, lot, date d'ouverture) ; ventilation, température et hygrométrie contrôlées.",
        points: 20,
      },
      {
        titre: "Partie 3 — Pose d'extensions cil à cil sur modèle, durée de référence 2 h 30 (C4)",
        consigne: "Réalisez une pose complète cil à cil selon le mapping validé.",
        reponseAttendue: "Phase préparatoire, isolation, juste dose de colle, adhérence à distance de la paupière, chronologie selon le mapping ; aucun cil collé ; résultat homogène et symétrique ; respect du temps.",
        points: 20,
      },
      {
        titre: "Partie 4 — Rehaussement de cils sur modèle, durée de référence 1 h 30 (C5)",
        consigne: "Réalisez un rehaussement complet, associé à une teinture si le test préalable le permet.",
        reponseAttendue: "Préparation, pad adapté, cils positionnés sans croisement, lotions appliquées sans contact avec la peau, temps de la notice respectés et minutés, rendu identique sur les deux yeux, soin final.",
        points: 20,
      },
      {
        titre: "Partie 5 — Traçabilité et conseils personnalisés (C6)",
        consigne: "Complétez la fiche cliente et le registre des produits, puis remettez et expliquez à la cliente ses conseils d'entretien et la date de sa prochaine retouche.",
        reponseAttendue: "Fiche et registre complets (produits, lots, temps, observations) ; conseils propres à la prestation et au mode de vie, mauvaises pratiques, conduite à tenir en cas d'irritation ; retouche planifiée selon la pousse ; support accessible et compréhension vérifiée.",
        points: 20,
      },
    ],
    grille: [
      { critere: "C1 — Analyse de la demande et contre-indications", points: 15 },
      { critere: "C2 — Protocole personnalisé (mapping, pad, produits)", points: 15 },
      { critere: "C3 — Hygiène et désinfection du poste", points: 15 },
      { critere: "C4 — Pose cil à cil conforme et homogène", points: 25 },
      { critere: "C5 — Rehaussement sécurisé et symétrique", points: 20 },
      { critere: "C6 — Suivi, traçabilité et conseils", points: 10 },
    ],
  } as AIEvalPack["evaluationFinale"],
};

// ---------------------------------------------------------------------------
// Pack veille
// ---------------------------------------------------------------------------
export const CIL21_VEILLE_PACK: AIVeillePack = {
  reglementaire: [
    {
      lien: "https://www.francecompetences.fr/recherche/rs/7650/",
      titreLien: "France Compétences — fiche RS7650",
      titre: "Certification « Mettre en valeur le regard par la pose d'extensions et le rehaussement de cils » : compétences et épreuves",
      date: "Juillet 2026",
      commentaire: "La fiche RS7650, enregistrée le 26 juin 2026 pour deux ans (certificateur EYES PERFECT PARIS), atteste six compétences : analyser la demande et les contre-indications, concevoir un protocole personnalisé, préparer l'environnement dans le respect de l'hygiène, réaliser une pose d'extensions conforme, effectuer un rehaussement de cils sécurisé, assurer le suivi et la traçabilité. L'évaluation repose sur deux mises en situation sur modèle (pose 2 h 30, rehaussement 1 h 30) et une évaluation écrite.",
      exploitation: "Preuve : programme et support de cours alignés sur les six compétences. Action : préparation chronométrée aux deux mises en situation et entraînement à l'écrit intégrés au jour 3 ; vérification de la fiche (date d'échéance) avant chaque session.",
    },
    {
      lien: "https://eur-lex.europa.eu/eli/reg/2009/1223/oj",
      titreLien: "EUR-Lex — règlement (CE) n° 1223/2009 relatif aux produits cosmétiques",
      titre: "Colles, lotions de rehaussement et teintures : étiquetage, restrictions et effets indésirables graves",
      date: "Septembre 2026",
      commentaire: "Les colles, nettoyants, lotions de rehaussement et teintures pour cils sont des produits cosmétiques : étiquetage avec la personne responsable, le numéro de lot, la liste des ingrédients, la durée d'utilisation après ouverture et les précautions ; certaines substances sont restreintes et réservées à l'usage professionnel ; les effets indésirables graves relèvent de l'article 23.",
      exploitation: "Preuve : check-list des produits et registre de traçabilité (chapitres 1 et 5). Action : contrôle de l'étiquetage et des lots à chaque préparation du poste.",
    },
    {
      lien: "https://ansm.sante.fr/",
      titreLien: "ANSM — cosmétovigilance",
      titre: "Déclarer un effet indésirable après une prestation du regard",
      date: "Octobre 2026",
      commentaire: "Les réactions oculaires ou cutanées après l'usage d'une colle, d'une lotion ou d'une teinture peuvent être déclarées à l'ANSM. La professionnelle note l'incident, conserve le numéro de lot et oriente la cliente vers un médecin.",
      exploitation: "Preuve : modèle de fiche d'incident et exercice 9. Action : lien de déclaration vérifié avant chaque session.",
    },
    {
      lien: "https://www.cnil.fr/",
      titreLien: "CNIL — données de santé et fichiers clients",
      titre: "Fiche cliente et RGPD : consentement explicite, minimisation, durée de conservation",
      date: "Novembre 2026",
      commentaire: "Allergies, traitements et contre-indications sont des données de santé (article 9 du RGPD) : information de la cliente, consentement explicite, données limitées à l'utile, accès protégé, durée de conservation définie ; les photos ne sont diffusées qu'avec un accord distinct.",
      exploitation: "Preuve : modèle de fiche cliente avec mention d'information et cases de consentement. Action : relecture des outils de fiches clientes des stagiaires en jour 1.",
    },
  ],
  metier: [
    {
      lien: "https://candidat.francetravail.fr/metierscope/fiche-metier/D1208",
      titreLien: "France Travail — fiche métier « Soins esthétiques et corporels » (ROME D1208)",
      titre: "Prestations du regard : effets naturels et rehaussement à entretien réduit",
      date: "Septembre 2026",
      commentaire: "La demande se porte sur des effets naturels, personnalisés selon la morphologie, et sur des prestations à l'entretien réduit comme le rehaussement de cils associé à une teinture. La qualité du diagnostic et du suivi fidélise la clientèle.",
      exploitation: "Preuve : gabarits de mapping et protocole de rehaussement (chapitres 2 et 3). Action : démonstrations d'effets naturels intégrées au jour 1.",
    },
    {
      lien: "https://www.inrs.fr/",
      titreLien: "INRS — prévention des risques chimiques",
      titre: "Colles cyanoacrylates : vapeurs irritantes, sensibilisation et ventilation",
      date: "Octobre 2026",
      commentaire: "Les vapeurs de colle cyanoacrylate irritent les yeux et les voies respiratoires et peuvent sensibiliser la cliente comme la professionnelle. Ventilation, petite goutte renouvelée, flacon refermé, contrôle de l'hygrométrie et lecture de la fiche de données de sécurité sont les premières mesures.",
      exploitation: "Preuve : check-list d'hygiène du poste et exercice 2. Action : hygromètre et fiches de données de sécurité disponibles sur chaque poste.",
    },
  ],
  technologique: [
    {
      lien: "https://www.cnil.fr/",
      titreLien: "CNIL — outils numériques de gestion des clients",
      titre: "Fiches clientes numériques, prise de rendez-vous et rappels de retouche",
      date: "Novembre 2026",
      commentaire: "Les applications de fiches clientes et de rendez-vous facilitent la traçabilité des produits et la planification des retouches ; elles doivent protéger les données de santé (accès par mot de passe, hébergement sécurisé, durée de conservation).",
      exploitation: "Preuve : chapitre 5. Action : présentation neutre de ces outils et de leurs paramètres de confidentialité.",
    },
    {
      lien: "https://www.economie.gouv.fr/dgccrf",
      titreLien: "DGCCRF — information du consommateur",
      titre: "Photos avant / après et simulations : une présentation honnête du résultat",
      date: "Décembre 2026",
      commentaire: "Les photos et applications de simulation aident la cliente à choisir son effet ; elles doivent correspondre à des prestations réellement réalisées et être présentées comme des aides visuelles, le résultat dépendant des cils naturels.",
      exploitation: "Preuve : chapitre 2 et exercice 3. Action : consigne de présentation honnête rappelée lors de la présentation du protocole.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Amorçage des caches (aucun appel réseau)
// ---------------------------------------------------------------------------
export function seedCIL21AICaches(f: FormationInfo = FORMATION_CIL21): void {
  try {
    setCachedContentPack(f, CIL21_CONTENT_PACK);
    setCachedEvalPack(f, CIL21_EVAL_PACK);
    setCachedVeillePack(f, CIL21_VEILLE_PACK);
  } catch {
    /* stockage indisponible : ignoré */
  }
}
