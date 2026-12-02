/**
 * Preset complet « Sauveteur secouriste du travail (SST) – formation initiale – 14 h » — formation initiale de
 * sauveteur secouriste du travail selon le référentiel de l'INRS (2 domaines, 8 compétences C1 à C8).
 * 14 heures sur 2 jours (9h00 – 12h30 / 13h30 – 17h00), hors temps de pause, en PRÉSENTIEL obligatoire
 * (gestes pratiqués sur mannequins), en salle de formation ou dans les locaux de l'entreprise cliente ;
 * groupe de 4 à 10 participants ; aucun prérequis. Tarif : 290 € net de taxes par participant.
 * Certificat de Sauveteur Secouriste du Travail délivré par l'INRS au candidat qui valide toutes les
 * compétences de la grille de certification, valable 24 mois, maintenu par un MAC SST de 7 heures.
 *
 * 100 % pré-rempli, AUCUN appel réseau / edge function IA :
 *  - Jour 1 : domaine 1 (C1 à C5) ; Jour 2 : fin du domaine 1 (cas concrets), domaine 2 (C6 à C8) et
 *    épreuves certificatives ; fil rouge « Atelier Verdier », entreprise FICTIVE de menuiserie et d'agencement
 *    de 35 salariés, aucune adresse ni aucun nom réels
 *  - AUCUN stagiaire pré-importé
 *  - Pack contenu : analyse des besoins, 10 mises en situation corrigées et 8 QCM de 10 questions (un par compétence)
 *  - Pack évaluation : QCM de positionnement de début (10 questions, corrigé expliqué), QCM de fin (10 questions),
 *    cas pratique intermédiaire (fin du jour 1), épreuves certificatives (fin du jour 2)
 *  - Pack veille (réglementaire / métier / technologique)
 * Le support de cours (8 chapitres) est dans `sst14h/` ; les réponses propres à chaque stagiaire
 * dans `sst14hHumanized.ts`. Aucune donnée de satisfaction n'est pré-remplie.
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
export const FORMATION_SST14: FormationInfo = {
  intitule: "Sauveteur secouriste du travail (SST) – formation initiale – 14 h",
  codeRNCP: "",
  objectifs:
    "Formation initiale de sauveteur secouriste du travail conforme au référentiel de l'INRS (2 domaines, 8 compétences). Objectif général : intervenir efficacement face à une situation d'accident du travail en portant secours à la ou aux victimes, et mettre ses compétences de SST au service de la prévention des risques professionnels dans son entreprise.\nÀ l'issue de la formation, le participant sera capable de :\nDomaine 1 — Intervenir face à une situation d'accident du travail\n- C1 — Situer son rôle de SST dans l'organisation des secours dans l'entreprise : cadre juridique (obligation de sécurité de l'employeur, article L4121-1 du code du travail ; personnel formé aux premiers secours, R4224-15 ; matériel de premiers secours, R4224-14 ; consignes de secours, R4224-16 ; obligation de porter secours, article 223-6 du code pénal), limites de son intervention, chaîne des secours, plan d'intervention SST.\n- C2 — Protéger de façon adaptée : repérer les dangers persistants pour soi, pour la victime et pour les autres, supprimer ou isoler le danger, soustraire la victime sans s'exposer lorsque le danger est réel, vital et imminent.\n- C3 — Examiner la victime : rechercher, dans l'ordre, les signes indiquant que sa vie est menacée, puis les autres signes, et définir le résultat à atteindre.\n- C4 — Garantir une alerte favorisant l'arrivée de secours adaptés au plus près de la victime : qui alerter (15, 18, 112, 114, organisation interne), message d'alerte, faire alerter par un témoin, accueillir et guider les secours.\n- C5 — Secourir la victime de manière appropriée : saignement abondant, étouffement, malaise, brûlures, plaies, traumatismes, victime inconsciente qui respire, arrêt cardiaque avec utilisation du défibrillateur automatisé externe (DAE) ; surveillance jusqu'à l'arrivée des secours.\nDomaine 2 — Mettre en application ses compétences de SST au service de la prévention des risques professionnels dans son entreprise\n- C6 — Situer son rôle de SST dans l'organisation de la prévention de l'entreprise : acteurs internes et externes, document unique, accidents du travail et maladies professionnelles, les 9 principes généraux de prévention (article L4121-2 du code du travail).\n- C7 — Contribuer à la mise en œuvre d'actions de prévention : repérer les dangers d'une situation de travail, supprimer ou réduire les risques dans la limite de son champ de compétences, proposer des pistes d'amélioration.\n- C8 — Informer les personnes désignées dans le plan d'organisation de la prévention de l'entreprise de la ou des situations dangereuses repérées.",
  prerequis: "Aucun prérequis. Comprendre le français et être en mesure de pratiquer les gestes de secours au sol, à genoux, sur mannequin. En cas de handicap ou de restriction médicale, une adaptation est étudiée avant l'inscription après échange avec le référent handicap.",
  duree: "14 heures sur 2 jours (9h00 – 12h30 et 13h30 – 17h00)",
  dureeSaisiePrioritaire: true,
  modalites: "presentiel",
  tarif: "290 € net de taxes par participant",
  programme:
    "JOUR 1 — DOMAINE 1 : INTERVENIR FACE À UNE SITUATION D'ACCIDENT DU TRAVAIL (7 h)\nMatin (9h00 – 12h30) — C1, C2, C3 : accueil, présentation de la formation, du déroulé et de la certification, présentation du fil rouge « Atelier Verdier » (entreprise fictive de menuiserie et d'agencement) et QCM de positionnement ; le sauveteur secouriste du travail, son rôle et ses limites ; cadre juridique (L4121-1, R4224-14, R4224-15, R4224-16 du code du travail, article 223-6 du code pénal) ; chaîne des secours et plan d'intervention SST ; protéger : dangers persistants, suppression ou isolement du danger, dégagement d'urgence ; dangers électriques, machines, incendie, gaz, circulation ; examiner la victime : saignement abondant, étouffement, réponse, respiration, puis autres signes ; résultat à atteindre.\nAprès-midi (13h30 – 17h00) — C4, C5 : alerter ou faire alerter (15, 18, 112, 114, organisation interne), message d'alerte, accueil des secours ; secourir : saignement abondant (compression directe, pansement compressif, garrot), étouffement (claques dans le dos, compressions abdominales, compressions thoraciques chez le nourrisson, la femme enceinte ou la personne obèse), malaise, brûlures, plaies, traumatismes ; victime inconsciente qui respire (position latérale de sécurité) ; arrêt cardiaque : réanimation cardio-pulmonaire et défibrillateur automatisé externe chez l'adulte, l'enfant et le nourrisson ; apprentissage des gestes sur mannequins ; cas pratique intermédiaire.\nJOUR 2 — CAS CONCRETS, DOMAINE 2 : PRÉVENTION ET ÉPREUVES CERTIFICATIVES (7 h)\nMatin (9h00 – 12h30) — C1 à C5 : retour sur le jour 1 ; révision des gestes ; cas concrets d'accidents du travail simulés sur le fil rouge Atelier Verdier (atelier machines, entrepôt avec chariot, bureaux, chantier de pose), débriefing de chaque cas ; surveillance de la victime jusqu'à l'arrivée des secours.\nAprès-midi (13h30 – 17h00) — C6, C7, C8 : acteurs de la prévention internes et externes (employeur, salarié désigné compétent, CSE, service de prévention et de santé au travail, CARSAT ou CRAMIF, INRS, inspection du travail) ; document unique ; accidents du travail et maladies professionnelles ; les 9 principes généraux de prévention (L4121-2) ; mécanisme d'apparition du dommage (danger, situation dangereuse, événement déclencheur, dommage) ; repérer les dangers d'une situation de travail et proposer des pistes d'amélioration ; informer les personnes désignées (à qui, comment, quoi transmettre) ; épreuves certificatives de l'INRS : épreuve 1 (accident du travail simulé et entretien, C1 à C5), épreuve 2 (questionnement sur le rôle de SST en prévention, C6 à C8) ; QCM de fin ; bilan de la formation et présentation du MAC SST.",
  methodesEvaluation:
    "Positionnement en ouverture : QCM de positionnement de 10 questions (une seule bonne réponse chacune, corrigé et expliqué), comparé au QCM de fin pour mesurer la progression, et 10 questions ouvertes de positionnement. Évaluation continue pendant les deux jours : gestes pratiqués sur mannequins et observés par le formateur, cas concrets d'accidents du travail simulés, 10 mises en situation corrigées sur le fil rouge Atelier Verdier, un QCM corrigé de 10 questions par compétence (C1 à C8), cas pratique intermédiaire en fin de premier jour. Épreuves certificatives définies par l'INRS en fin de deuxième jour, évaluées avec la grille de certification de l'INRS : épreuve 1 — mise en situation d'accident du travail simulé suivie d'un entretien avec le formateur (compétences C1 à C5) ; épreuve 2 — questionnement sur le rôle de SST en prévention à partir d'une situation de travail (compétences C6 à C8). QCM de fin. Le candidat qui valide toutes les compétences de la grille obtient le certificat de Sauveteur Secouriste du Travail délivré par l'INRS, valable 24 mois, dont le maintien passe par un MAC SST (maintien et actualisation des compétences) de 7 heures ; le candidat qui ne valide pas toutes les compétences reçoit une attestation de fin de formation. Un certificat de réalisation est remis à chaque participant.",
  moyensPedagogiques:
    "Formation en présentiel, en salle de formation ou dans les locaux de l'entreprise cliente : les gestes de secours sont pratiqués sur mannequins par chaque participant. Formateur titulaire du certificat de formateur SST en cours de validité. Méthodes actives : découverte, démonstration commentée puis apprentissage de chaque geste par chaque participant, cas concrets d'accidents du travail simulés avec maquillage et débriefing, études de situations de travail sur le fil rouge « Atelier Verdier » (entreprise fictive de menuiserie et d'agencement de 35 salariés : atelier machines, entrepôt avec chariot, bureaux, chantiers de pose), travaux en sous-groupes. Matériel : mannequins adulte, enfant et nourrisson, défibrillateur automatisé externe (DAE) de formation, garrot et pansements compressifs de formation, matériel de simulation (maquillage, plan d'intervention), trousse de secours, vidéoprojecteur, plan d'intervention SST et grille de certification de l'INRS. Espace e-learning complémentaire : support de cours en 8 chapitres, fiches à retenir, QCM et vidéos, accessibles avant et après les deux jours. Ressources officielles : INRS, code du travail et code pénal sur Légifrance, Assurance maladie – risques professionnels.",
  publicVise:
    "Tout salarié ou agent souhaitant devenir sauveteur secouriste du travail, désigné par son employeur ou volontaire, quel que soit son secteur d'activité et son poste (atelier, chantier, entrepôt, bureau, commerce, services). Groupe de 4 à 10 participants, conformément aux exigences de l'INRS. Formation inter-entreprises ou intra-entreprise (intra sur devis).",
  delaiAcces: "En général 10 à 15 jours ouvrés après validation de l'inscription, sous réserve de places disponibles et de la signature de la convention de formation ; la convocation précise le lieu, les horaires et la tenue conseillée (vêtements confortables permettant de pratiquer les gestes au sol).",
  dateDebut: "2026-12-14",
  dateFin: "2026-12-15",
  lieu: "6 rue des Bateliers, 92110 Clichy (salle de formation) ou dans les locaux de l'entreprise cliente",
  nombreParticipants: "10",
  formateur: "",
};

// ---------------------------------------------------------------------------
// Analyse des besoins (pack contenu)
// ---------------------------------------------------------------------------
const BESOINS_LIST = [
  "Comprendre le rôle du sauveteur secouriste du travail dans l'entreprise, ses obligations et les limites de son intervention.",
  "Savoir protéger une victime et soi-même face à un danger persistant (machine, électricité, incendie, gaz, circulation).",
  "Examiner une victime avec méthode et reconnaître les signes qui indiquent que sa vie est menacée.",
  "Alerter ou faire alerter les secours avec un message complet et guider leur arrivée.",
  "Arrêter un saignement abondant et secourir une victime qui s'étouffe.",
  "Réagir face à un malaise, une brûlure, une plaie ou un traumatisme sans aggraver l'état de la victime.",
  "Placer une victime inconsciente qui respire en position latérale de sécurité.",
  "Pratiquer la réanimation cardio-pulmonaire et utiliser un défibrillateur automatisé externe (DAE).",
  "Repérer les situations dangereuses de son poste et de son entreprise et proposer des pistes d'amélioration.",
  "Savoir à qui et comment transmettre une situation dangereuse repérée, dans l'organisation de la prévention de l'entreprise.",
];

const SYNTHESE_HTML = `
<p>L'analyse des besoins est conduite avant la formation (questionnaire préalable et échange avec l'employeur ou avec chaque participant) puis à l'ouverture du premier jour : QCM de positionnement de 10 questions sur les notions clés (comparé au QCM de fin pour mesurer la progression), 10 questions ouvertes de positionnement et tour de table sur le poste, l'expérience éventuelle des premiers secours et les situations d'accident déjà vécues. Les participants sont désignés par leur employeur ou volontaires ; ils travaillent en atelier, sur chantier, en entrepôt, en bureau ou dans les services.</p>
<ul>
  <li><strong>Intervenir face à un accident (C1 à C5)</strong> : la plupart des participants n'ont jamais pratiqué les gestes de secours ou ne les ont pas revus depuis longtemps ; ils redoutent surtout de « mal faire » ; la formation part du plan d'intervention SST et fait pratiquer chaque geste sur mannequin jusqu'à ce qu'il soit maîtrisé.</li>
  <li><strong>Agir en prévention (C6 à C8)</strong> : les participants connaissent les consignes de sécurité de leur poste sans toujours savoir à qui signaler une situation dangereuse ; le domaine 2 relie le rôle de SST à l'organisation de la prévention de leur entreprise.</li>
  <li><strong>Certification</strong> : les participants sont informés dès l'ouverture des épreuves certificatives de l'INRS, de la durée de validité du certificat (24 mois) et du MAC SST.</li>
</ul>
<p>Atelier Verdier, entreprise fictive de menuiserie et d'agencement de 35 salariés (atelier machines, entrepôt avec chariot, bureaux, chantiers de pose), sert de point de départ aux cas concrets et aux mises en situation, avant la transposition au poste réel de chaque participant.</p>`;

const ADAPTATIONS_HTML = `
<p><strong>Adaptations pédagogiques décidées à l'issue de l'analyse des besoins :</strong></p>
<ul>
  <li><strong>Postes représentés</strong> : les cas concrets d'accidents simulés sont choisis selon les situations de travail présentes dans le groupe (machines, chantier, entrepôt, bureau, déplacements), et chaque participant transpose les dangers et les consignes à son propre poste.</li>
  <li><strong>Pratique des gestes</strong> : chaque participant réalise chaque geste sur mannequin (adulte, enfant, nourrisson) et sur un partenaire volontaire lorsque le geste le permet ; le formateur corrige individuellement jusqu'à la maîtrise.</li>
  <li><strong>Intra-entreprise</strong> : lorsque la formation a lieu dans les locaux de l'entreprise, les consignes de secours, l'emplacement de la trousse de secours et du DAE et les numéros internes de l'entreprise sont intégrés aux cas concrets.</li>
  <li><strong>Maîtrise du français écrit</strong> : supports illustrés, démonstrations commentées, consignes lues à voix haute, réponses orales acceptées pendant l'entretien de l'épreuve 1 et le questionnement de l'épreuve 2.</li>
  <li><strong>Accessibilité</strong> : référent handicap présenté au démarrage ; en cas de restriction médicale ou de handicap, les gestes et les positions sont adaptés dans la mesure où les compétences de la grille de certification peuvent être évaluées, après échange préalable ; pauses aménagées sur demande.</li>
</ul>`;

/** 10 mises en situation (diagnostic puis C1 à C8) sur le fil rouge « Atelier Verdier » (fictif), corrigés formateur. */
export const SST14_EXERCICES: AIContentExercise[] = [
  {
    titre: "Exercice 1 — C1 : diagnostic de départ, un matin à l'Atelier Verdier",
    consigne:
      "L'Atelier Verdier (entreprise fictive de menuiserie et d'agencement de 35 salariés) compte un atelier machines, un entrepôt où circule un chariot élévateur, des bureaux et des équipes de pose sur chantier. Un lundi matin : Thomas, menuisier, se coupe profondément la main sur une scie et saigne beaucoup ; ses collègues hésitent, l'un veut l'emmener lui-même aux urgences en voiture ; personne ne sait où se trouve la trousse de secours ; Nadia, assistante administrative, ne sait pas quel numéro appeler ; M. Verdier, le dirigeant, se demande s'il doit former des salariés aux premiers secours. 1. Relevez ce qui ne va pas dans cette situation. 2. Indiquez ce que vous feriez spontanément, avant la formation, pour aider Thomas. 3. Dites ce que vous savez déjà du rôle d'un sauveteur secouriste du travail.",
    reponseAttendue:
      "Ce qui ne va pas : personne ne prend la situation en main ; le saignement n'est pas arrêté ; la machine n'est peut-être pas arrêtée (danger persistant) ; transporter la victime en voiture particulière est déconseillé (aggravation possible, retard des soins) ; l'emplacement de la trousse de secours et les consignes de secours ne sont pas connus ; personne ne connaît les numéros d'urgence ; l'entreprise n'a pas organisé les premiers secours.\nGestes spontanés : le stagiaire exprime honnêtement ce qu'il ferait (appuyer sur la plaie, appeler les secours, rassurer…) ; les points justes et les erreurs sont notés pour la suite de la formation.\nRôle du SST : salarié formé aux premiers secours qui intervient en attendant les secours spécialisés, dans la limite de ses compétences, et qui contribue à la prévention des risques dans l'entreprise.",
    points: 20,
  },
  {
    titre: "Exercice 2 — C1 : le cadre juridique et le rôle du SST dans l'organisation des secours",
    consigne:
      "M. Verdier veut organiser les premiers secours de l'Atelier Verdier et désigner des salariés pour devenir SST. 1. Expliquez l'obligation générale de sécurité de l'employeur (article L4121-1 du code du travail) et ce que prévoient les articles R4224-14, R4224-15 et R4224-16 du code du travail. 2. Expliquez ce que l'article 223-6 du code pénal impose à toute personne témoin d'une situation de péril. 3. Expliquez pourquoi le SST agit dans la limite de ses compétences. 4. Décrivez la chaîne des secours et la place du SST dans celle-ci. 5. Citez les étapes du plan d'intervention SST.",
    reponseAttendue:
      "Employeur : il prend les mesures nécessaires pour assurer la sécurité et protéger la santé physique et mentale des travailleurs (L4121-1). R4224-14 : les lieux de travail sont équipés d'un matériel de premiers secours adapté à la nature des risques et facilement accessible. R4224-15 : un membre du personnel reçoit la formation de secouriste nécessaire pour donner les premiers secours en cas d'urgence dans chaque atelier où sont accomplis des travaux dangereux et sur certains chantiers. R4224-16 : en l'absence d'infirmiers, ou lorsque leur nombre ne permet pas une présence permanente, l'employeur prend, après avis du médecin du travail, les mesures nécessaires pour assurer les premiers secours aux accidentés et aux malades, en liaison avec les services de secours extérieurs ; ces mesures sont consignées dans un document tenu à la disposition de l'inspecteur du travail.\nCode pénal, article 223-6 : toute personne doit porter secours à une personne en péril, par son action personnelle ou en provoquant un secours, lorsqu'elle peut le faire sans risque pour elle ou pour les tiers ; s'abstenir est puni.\nLimites : le SST n'est ni médecin ni pompier ; il réalise les gestes appris et évalués pendant la formation, ce qui protège la victime et le SST lui-même ; il ne fait pas de geste qu'il ne maîtrise pas.\nChaîne des secours : témoin, SST (protéger, examiner, alerter, secourir), secours spécialisés (SAMU, sapeurs-pompiers), prise en charge médicale ; chaque maillon conditionne le suivant.\nPlan d'intervention SST : protéger, examiner, faire alerter ou alerter, secourir, puis surveiller jusqu'à l'arrivée des secours.",
    points: 20,
  },
  {
    titre: "Exercice 3 — C2 : protéger de façon adaptée",
    consigne:
      "Trois situations à l'Atelier Verdier. A — Dans l'atelier, Thomas est allongé au sol près d'une scie à ruban qui tourne encore. B — Dans l'entrepôt, Mehdi, cariste, a été heurté par une charge tombée du chariot ; le chariot est à l'arrêt mais moteur allumé, et d'autres palettes penchent dangereusement. C — Sur un chantier de pose, Julie est électrisée en touchant une rallonge endommagée et reste au contact. Pour chaque situation : 1. Identifiez les dangers persistants pour vous, pour la victime et pour les autres personnes. 2. Indiquez comment supprimer ou isoler le danger sans vous exposer. 3. Dites dans quel cas un dégagement d'urgence de la victime serait justifié.",
    reponseAttendue:
      "A — Danger : lame en mouvement ; action : actionner l'arrêt d'urgence ou couper l'alimentation de la machine, empêcher sa remise en marche, éloigner les témoins. B — Dangers : chariot moteur allumé, palettes instables ; action : couper le moteur du chariot si on sait le faire, baliser et interdire la zone, ne pas toucher aux palettes instables si on ne peut pas les sécuriser sans risque, faire éloigner les personnes. C — Danger électrique : ne pas toucher la victime tant qu'elle est au contact ; couper le courant (disjoncteur, prise) ou le faire couper, puis seulement s'approcher.\nPrincipe : supprimer le danger si possible ; sinon l'isoler (balisage, interdiction d'accès) ; ne jamais s'exposer soi-même.\nDégagement d'urgence : uniquement si le danger est réel, vital et imminent, qu'il ne peut être ni supprimé ni isolé, et que la victime est visible, facile à atteindre et rien ne gêne son dégagement (par exemple un début d'incendie qui se propage) ; le SST ne se met pas en danger.",
    points: 20,
  },
  {
    titre: "Exercice 4 — C3 : examiner la victime et définir le résultat à atteindre",
    consigne:
      "Dans l'entrepôt de l'Atelier Verdier, Mehdi est allongé après avoir été heurté par une charge ; la zone est sécurisée. 1. Indiquez, dans l'ordre, les questions que le SST se pose pour rechercher les signes indiquant que la vie de la victime est menacée. 2. Expliquez comment le SST vérifie que la victime répond, puis qu'elle respire. 3. Citez les autres signes à rechercher lorsque la vie n'est pas menacée immédiatement. 4. Pour trois résultats d'examen différents (saignement abondant ; victime qui ne répond pas et respire ; victime consciente qui se plaint d'une douleur au bras empêchant le mouvement), définissez le résultat à atteindre.",
    reponseAttendue:
      "Ordre : la victime saigne-t-elle abondamment ? s'étouffe-t-elle ? répond-elle ? respire-t-elle ? Le SST traite immédiatement chaque détresse découverte avant de poursuivre.\nRépond-elle : lui poser des questions simples, lui prendre la main et lui demander de la serrer, d'ouvrir les yeux. Respire-t-elle : si elle ne répond pas, basculer prudemment la tête en arrière et élever le menton pour libérer les voies aériennes, puis regarder si le ventre et la poitrine se soulèvent, écouter et sentir le souffle, pendant 10 secondes au plus.\nAutres signes : malaise (pâleur, sueurs, douleur dans la poitrine…), brûlure, plaie, douleur empêchant certains mouvements (traumatisme possible) ; interroger la victime sur ce qu'elle ressent.\nRésultats à atteindre : saignement abondant = arrêter le saignement ; victime qui ne répond pas et respire = maintenir la liberté des voies aériennes (position latérale de sécurité) ; douleur au bras = éviter toute aggravation du traumatisme en ne mobilisant pas le membre ; dans tous les cas, alerter et surveiller.",
    points: 20,
  },
  {
    titre: "Exercice 5 — C4 : garantir une alerte favorisant l'arrivée de secours adaptés",
    consigne:
      "Nadia, assistante administrative et future SST, découvre Julie, poseuse, au pied d'un escabeau dans le hall d'exposition de l'Atelier Verdier : elle s'est blessée à la jambe en tombant et ne peut plus se relever ; un collègue, Thomas, est présent. 1. Indiquez qui alerter et pourquoi : 15, 18, 112, 114, organisation interne de l'entreprise. 2. Rédigez le message d'alerte complet que Nadia fait transmettre. 3. Expliquez comment faire alerter par un témoin et ce qu'il doit faire après l'appel. 4. Expliquez comment organiser l'accueil et le guidage des secours.",
    reponseAttendue:
      "Qui alerter : 15 (SAMU, urgence médicale), 18 (sapeurs-pompiers, notamment en cas de danger persistant, d'incendie, de victime à dégager), 112 (numéro d'appel d'urgence européen, joignable depuis tout téléphone), 114 (par SMS ou application, pour les personnes sourdes, malentendantes ou ne pouvant pas parler) ; suivre aussi l'organisation interne prévue par les consignes de secours (prévenir le responsable, le standard, l'équipe désignée).\nMessage : numéro de téléphone d'où l'on appelle ; adresse et localisation précises (bâtiment, hall d'exposition, accès) ; nature de l'accident (chute d'un escabeau) ; nombre de victimes ; état de la victime (consciente, douleur à la jambe, ne peut pas se relever) ; gestes réalisés (immobilisation par le maintien, surveillance) ; répondre aux questions ; ne pas raccrocher avant que l'interlocuteur l'indique.\nFaire alerter : Nadia reste auprès de Julie et demande à Thomas d'alerter en lui donnant les informations utiles, puis de revenir rendre compte de l'alerte et des consignes reçues.\nAccueil des secours : envoyer une personne à l'entrée du site, dégager les accès, ouvrir les portes, guider les secours jusqu'à la victime.",
    points: 20,
  },
  {
    titre: "Exercice 6 — C5 : saignement abondant et étouffement",
    consigne:
      "Deux situations à l'Atelier Verdier. A — Thomas s'est profondément entaillé l'avant-bras avec un ciseau à bois ; le sang coule en abondance et imbibe un mouchoir en quelques secondes. B — Pendant la pause de midi, M. Verdier mange rapidement ; il porte soudain les mains à sa gorge, ne peut plus parler, ni crier, ni tousser. 1. Décrivez pas à pas la conduite à tenir pour Thomas, y compris le pansement compressif et les conditions de pose d'un garrot. 2. Décrivez pas à pas la conduite à tenir pour M. Verdier, puis les variantes chez une femme enceinte ou une personne obèse et chez le nourrisson. 3. Expliquez la différence avec une obstruction partielle des voies aériennes.",
    reponseAttendue:
      "A — Saignement abondant : se protéger les mains (gants ou à défaut sac plastique) ; comprimer immédiatement et directement l'endroit qui saigne avec la main protégée ou un tissu propre ; allonger la victime ; faire alerter ou alerter ; si le SST doit se libérer, relayer la compression par un pansement compressif ; si la compression est impossible (plaie inaccessible, corps étranger) ou inefficace, poser un garrot au-dessus de la plaie, sur le bras ou la cuisse, et noter l'heure de pose ; ne jamais desserrer le garrot ; couvrir la victime, la rassurer, surveiller ; se laver les mains après l'intervention.\nB — Obstruction totale chez l'adulte : laisser la victime debout ou assise, penchée en avant ; donner jusqu'à 5 claques vigoureuses dans le dos, entre les omoplates, avec le plat de la main ; si l'obstruction persiste, réaliser jusqu'à 5 compressions abdominales ; alterner claques et compressions jusqu'à la désobstruction ; faire alerter ; si la victime perd connaissance, l'allonger, alerter et commencer la réanimation cardio-pulmonaire. Femme enceinte ou personne obèse dont on ne peut pas entourer l'abdomen : compressions thoraciques à la place des compressions abdominales. Nourrisson : claques dans le dos, nourrisson à plat ventre sur l'avant-bras, tête plus basse que le corps, puis compressions thoraciques.\nObstruction partielle : la victime peut parler, crier, tousser ; ne pas lui donner de claques ni de compressions ; l'installer dans la position où elle se sent le mieux, l'encourager à tousser, alerter le 15 et surveiller.",
    points: 20,
  },
  {
    titre: "Exercice 7 — C5 : malaise, brûlure, victime inconsciente et arrêt cardiaque",
    consigne:
      "Trois situations à l'Atelier Verdier. A — Dans les bureaux, un commercial se sent mal, pâle et en sueur, et se plaint d'une douleur dans la poitrine. B — À l'atelier, un menuisier se brûle la main avec la colle chaude d'une plaqueuse de chants. C — Dans l'entrepôt, Mehdi s'effondre : il ne répond pas ; dans un premier temps il respire, puis il cesse de respirer. 1. Décrivez la conduite à tenir face au malaise. 2. Décrivez la conduite à tenir face à la brûlure, puis les particularités d'une brûlure chimique et d'une brûlure électrique. 3. Décrivez la conduite à tenir pour Mehdi tant qu'il respire, puis lorsqu'il ne respire plus, avec l'utilisation du défibrillateur automatisé externe.",
    reponseAttendue:
      "A — Malaise : mettre la victime au repos, dans la position où elle se sent le mieux ; lui poser des questions (âge, durée du malaise, malaise déjà ressenti, traitement suivi, maladie ou accident récent) ; observer les signes ; alerter le 15 et transmettre les informations ; appliquer les consignes du médecin régulateur ; ne pas donner à boire ni de médicament sans avis médical ; surveiller.\nB — Brûlure thermique : refroidir le plus tôt possible la zone brûlée à l'eau tempérée, sans pression ; retirer bagues ou objets qui pourraient serrer sauf s'ils adhèrent à la peau ; alerter selon la gravité (taille, localisation, aspect) et suivre les consignes ; ne rien appliquer d'autre. Brûlure chimique : se protéger, arroser abondamment à l'eau, retirer les vêtements imbibés en évitant de contaminer d'autres zones, consulter la fiche de données de sécurité et alerter. Brûlure électrique : ne toucher la victime qu'après coupure du courant ; alerter systématiquement, même si la brûlure paraît petite.\nC — Victime qui ne répond pas et respire : la placer en position latérale de sécurité pour maintenir la liberté des voies aériennes ; alerter ou faire alerter ; la couvrir et surveiller en permanence sa respiration. Dès qu'elle ne respire plus : la remettre sur le dos ; faire alerter et faire apporter le DAE (ou alerter soi-même si l'on est seul) ; commencer immédiatement la réanimation cardio-pulmonaire : compressions thoraciques au milieu de la poitrine, sur un plan dur, à une fréquence de 100 à 120 par minute et sur une profondeur de 5 à 6 cm chez l'adulte, en alternant 30 compressions et 2 insufflations (ou compressions seules si le SST ne peut pas réaliser les insufflations) ; mettre en marche le DAE dès son arrivée et suivre ses instructions vocales sans interrompre la réanimation plus que nécessaire ; poursuivre jusqu'à l'arrivée des secours ou la reprise d'une respiration normale. Chez l'enfant et le nourrisson, la technique est adaptée à l'âge comme pratiqué sur les mannequins.",
    points: 20,
  },
  {
    titre: "Exercice 8 — C6 : situer son rôle de SST dans l'organisation de la prévention",
    consigne:
      "Nadia, désormais SST, veut comprendre comment la prévention est organisée à l'Atelier Verdier. 1. Citez les acteurs internes et externes de la prévention et leur rôle : employeur, salarié désigné compétent en prévention, CSE, service de prévention et de santé au travail, CARSAT ou CRAMIF, INRS, inspection du travail. 2. Expliquez ce qu'est le document unique d'évaluation des risques professionnels et comment le SST peut y contribuer. 3. Définissez l'accident du travail et la maladie professionnelle. 4. Citez les 9 principes généraux de prévention de l'article L4121-2 du code du travail.",
    reponseAttendue:
      "Acteurs : l'employeur est responsable de la santé et de la sécurité des travailleurs (L4121-1) ; le salarié désigné compétent s'occupe des activités de protection et de prévention des risques professionnels de l'entreprise ; le CSE contribue à la promotion de la santé, de la sécurité et des conditions de travail ; le service de prévention et de santé au travail (médecin du travail et équipe pluridisciplinaire) conseille l'employeur et les salariés et assure le suivi de santé ; la CARSAT (ou la CRAMIF en Île-de-France) accompagne les entreprises en prévention et gère la tarification des accidents du travail et maladies professionnelles ; l'INRS produit les ressources de référence et pilote le dispositif SST ; l'inspection du travail contrôle l'application de la réglementation.\nDocument unique : transcription de l'évaluation des risques par unité de travail et des mesures de prévention, mis à jour régulièrement ; le SST y contribue en faisant remonter les situations dangereuses qu'il repère et les enseignements des accidents.\nDéfinitions : accident du travail = accident survenu, quelle qu'en soit la cause, par le fait ou à l'occasion du travail ; maladie professionnelle = maladie résultant de l'exposition à un risque lors de l'activité professionnelle, notamment lorsqu'elle figure dans un tableau de maladies professionnelles.\n9 principes : éviter les risques ; évaluer les risques qui ne peuvent pas être évités ; combattre les risques à la source ; adapter le travail à l'homme ; tenir compte de l'état d'évolution de la technique ; remplacer ce qui est dangereux par ce qui ne l'est pas ou l'est moins ; planifier la prévention ; prendre des mesures de protection collective en leur donnant la priorité sur les mesures de protection individuelle ; donner les instructions appropriées aux travailleurs.",
    points: 20,
  },
  {
    titre: "Exercice 9 — C7 : repérer les dangers d'une situation de travail et proposer des actions de prévention",
    consigne:
      "Dans l'entrepôt de l'Atelier Verdier, Mehdi déplace des palettes de panneaux avec le chariot élévateur dans une allée où passent aussi les menuisiers à pied ; un jour, un menuisier qui traversait sans regarder a été frôlé par le chariot, sans être blessé. 1. Décrivez le mécanisme d'apparition du dommage sur cet exemple : danger, situation dangereuse, événement déclencheur, dommage. 2. Proposez des mesures pour supprimer ou réduire le risque, dans l'ordre des principes généraux de prévention. 3. Indiquez ce que le SST peut faire lui-même, dans la limite de son champ de compétences, et ce qui relève de l'employeur. 4. Faites le même travail pour une situation de votre propre poste.",
    reponseAttendue:
      "Mécanisme : danger = le chariot en mouvement et sa charge ; situation dangereuse = un piéton présent dans la zone de circulation du chariot ; événement déclencheur = le piéton traverse sans regarder au moment où le chariot passe (ou visibilité masquée par la charge) ; dommage = heurt, écrasement, fracture ; le presque-accident révèle la situation dangereuse.\nMesures dans l'ordre : séparer les flux (allées réservées aux piétons, zones interdites aux piétons pendant les manœuvres), réorganiser les horaires de déplacement des palettes, marquage au sol et barrières, miroirs aux intersections, avertisseurs, plan de circulation, consignes et information des salariés ; port du gilet haute visibilité en complément.\nSST : il repère et analyse la situation, supprime ou réduit lui-même ce qui est à sa portée sans se mettre en danger et sans modifier l'installation (rappeler la consigne, dégager l'allée, baliser), propose des pistes d'amélioration ; les décisions d'aménagement relèvent de l'employeur.\nTransposition : au moins une situation dangereuse du poste du participant analysée avec le même mécanisme et une piste d'amélioration réaliste.",
    points: 20,
  },
  {
    titre: "Exercice 10 — C8 : informer les personnes désignées de la situation dangereuse repérée",
    consigne:
      "Nadia, SST, constate que la trousse de secours de l'atelier est incomplète et qu'une rallonge électrique abîmée traîne au sol sur un chantier de pose ; elle se souvient aussi du piéton frôlé par le chariot. 1. Indiquez à qui elle doit transmettre ces situations dangereuses dans l'organisation de la prévention de l'entreprise. 2. Précisez par quels moyens (oral, fiche de signalement, registre) et pourquoi une trace écrite est utile. 3. Rédigez le signalement de l'une des situations : quoi transmettre et comment le formuler. 4. Expliquez ce qu'elle fait ensuite et ce qui se passe en cas de danger grave et imminent.",
    reponseAttendue:
      "À qui : aux personnes désignées dans le plan d'organisation de la prévention de l'entreprise, en premier lieu son responsable hiérarchique, et selon l'organisation le salarié désigné compétent en prévention, le dirigeant (M. Verdier), les représentants du personnel au CSE.\nMoyens : à l'oral pour une information rapide, complétée par une fiche de signalement ou l'inscription dans le registre ou l'outil prévu par l'entreprise ; la trace écrite permet de suivre le traitement, de compléter le document unique et de ne rien oublier.\nContenu : date, lieu, description factuelle de la situation (rallonge électrique à la gaine endommagée posée au sol dans un passage), danger identifié (électrisation, chute), personnes exposées, conséquences possibles, mesures immédiates prises (rallonge débranchée et retirée, zone signalée), pistes d'amélioration (contrôle du matériel électrique avant le départ sur chantier, remplacement des rallonges abîmées) ; formulation précise, sans jugement de personne.\nEnsuite : s'informer des suites données et relancer si nécessaire ; contrôler et faire compléter la trousse de secours selon l'organisation prévue. Danger grave et imminent : alerter immédiatement l'employeur ; le salarié peut se retirer de la situation (droit d'alerte et de retrait, L4131-1 du code du travail), sans créer de nouveau danger pour autrui.",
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
  ["Quel article du code du travail prévoit qu'un membre du personnel reçoive la formation de secouriste dans chaque atelier où sont accomplis des travaux dangereux ?", ["R4224-15", "L1221-1", "R4228-1", "L3121-1"], 0],
  ["Selon l'article R4224-14 du code du travail, les lieux de travail sont équipés :", ["D'une infirmerie dans toutes les entreprises", "D'un matériel de premiers secours adapté à la nature des risques et facilement accessible", "D'aucun matériel particulier", "D'un brancard dans chaque bureau"], 1],
  ["Les mesures de premiers secours prises par l'employeur après avis du médecin du travail sont consignées :", ["Dans le contrat de travail", "Dans le bulletin de paie", "Dans un document tenu à la disposition de l'inspecteur du travail", "Nulle part"], 2],
  ["Que prévoit l'article 223-6 du code pénal ?", ["L'obligation de porter secours à une personne en péril, lorsqu'on peut le faire sans risque pour soi ou pour les tiers", "L'interdiction de toucher une victime", "L'obligation d'être secouriste pour tous les salariés", "La gratuité des soins"], 0],
  ["Le SST intervient :", ["À la place du médecin", "Uniquement s'il est infirmier", "Seulement en dehors de son temps de travail", "Dans la limite de ses compétences, en attendant l'arrivée des secours spécialisés"], 3],
  ["Combien de temps le certificat de SST est-il valable ?", ["6 mois", "12 mois", "24 mois", "Toute la vie"], 2],
  ["Comment le SST maintient-il sa certification ?", ["En relisant son support de cours", "Il n'a rien à faire", "En suivant une formation de pompier", "En suivant un MAC SST de 7 heures"], 3],
  ["Quelles sont, dans l'ordre, les étapes du plan d'intervention SST ?", ["Protéger, examiner, faire alerter ou alerter, secourir", "Secourir, protéger, alerter, examiner", "Alerter, attendre, secourir, protéger", "Examiner, transporter, alerter, protéger"], 0],
  ["Dans la chaîne des secours, le SST se situe :", ["Après l'arrivée des pompiers", "Entre le témoin de l'accident et les secours spécialisés", "Après l'hospitalisation", "En dehors de la chaîne des secours"], 1],
  ["Vrai ou faux : le SST peut réaliser un geste qu'il n'a pas appris s'il pense que cela peut aider la victime.", VF, 1],
];

const QCM_C2: Q[] = [
  ["Avant d'intervenir, le SST recherche les dangers persistants qui menacent :", ["Uniquement la victime", "Lui-même, la victime et les autres personnes", "Seulement les témoins", "Le matériel de l'entreprise"], 1],
  ["Face à un danger persistant, la première chose à faire est de :", ["Supprimer le danger, si possible, sans s'exposer", "Dégager la victime dans tous les cas", "Prendre une photo de la scène", "Attendre les secours sans rien faire"], 0],
  ["Si le danger ne peut pas être supprimé, le SST :", ["Le laisse tel quel", "Fait approcher les témoins", "Isole le danger, par exemple en balisant et en interdisant l'accès, sans s'exposer", "Quitte les lieux sans alerter"], 2],
  ["Un dégagement d'urgence de la victime n'est réalisé que si :", ["La victime le demande", "Le sol est encombré", "Les secours tardent à arriver", "Le danger est réel, vital et imminent et ne peut être ni supprimé ni isolé"], 3],
  ["Une personne est électrisée et reste au contact d'un câble. Avant de la toucher, le SST :", ["Coupe le courant ou le fait couper", "La tire par le bras", "Lui jette de l'eau", "Attend qu'elle lâche le câble seule"], 0],
  ["Un salarié est blessé près d'une machine de l'atelier encore en marche. Le SST commence par :", ["Retirer le carter de la machine", "Arrêter la machine, par exemple avec l'arrêt d'urgence, et empêcher sa remise en marche", "Soulever la victime immédiatement", "Appeler le fabricant de la machine"], 1],
  ["En cas d'odeur de gaz dans un local, il ne faut surtout pas :", ["Faire évacuer le local", "Alerter les secours", "Actionner un interrupteur électrique ou utiliser une flamme", "Ouvrir les fenêtres si cela peut se faire sans risque"], 2],
  ["Un accident se produit sur la route à proximité d'un chantier. Pour protéger, le SST :", ["Se place au milieu de la chaussée sans signalisation", "Déplace les véhicules accidentés", "Attend que la circulation s'arrête seule", "Balise de part et d'autre de l'accident en portant un gilet haute visibilité"], 3],
  ["Un début d'incendie se déclare dans l'atelier. Le SST :", ["Ouvre toutes les portes pour aérer", "Utilise un extincteur adapté s'il y est formé et si le feu est naissant, sinon fait évacuer et alerte", "Retourne chercher ses affaires", "Utilise de l'eau sur un feu d'origine électrique"], 1],
  ["Vrai ou faux : pour porter secours rapidement, le SST peut prendre le risque de s'exposer au danger.", VF, 1],
];

const QCM_C3: Q[] = [
  ["Dans quel ordre le SST recherche-t-il les signes indiquant que la vie de la victime est menacée ?", ["Respire-t-elle, répond-elle, saigne-t-elle, s'étouffe-t-elle", "Saigne-t-elle abondamment, s'étouffe-t-elle, répond-elle, respire-t-elle", "Répond-elle, saigne-t-elle, respire-t-elle, s'étouffe-t-elle", "S'étouffe-t-elle, respire-t-elle, saigne-t-elle, répond-elle"], 1],
  ["Un saignement est abondant lorsque :", ["Il s'agit d'une simple égratignure", "Il s'arrête seul en quelques secondes", "La peau est seulement rougie", "Il imbibe un mouchoir en quelques secondes et ne s'arrête pas spontanément"], 3],
  ["Une victime ne peut plus parler, ni crier, ni tousser, et porte les mains à sa gorge. Elle présente :", ["Une obstruction partielle des voies aériennes", "Un simple malaise", "Une obstruction totale des voies aériennes", "Une brûlure"], 2],
  ["Pour savoir si la victime répond, le SST :", ["Lui pose des questions simples et lui demande de serrer sa main ou d'ouvrir les yeux", "La secoue violemment", "Lui verse de l'eau sur le visage", "Attend qu'elle se réveille seule"], 0],
  ["Pour apprécier la respiration d'une victime qui ne répond pas, le SST :", ["Lui donne une claque", "Libère les voies aériennes en basculant prudemment la tête en arrière, puis regarde, écoute et sent pendant 10 secondes au plus", "Attend une minute sans rien faire", "Lui fait boire de l'eau"], 1],
  ["Une victime qui ne répond pas et ne respire pas est en :", ["Malaise", "Obstruction partielle", "Brûlure", "Arrêt cardiaque"], 3],
  ["Lesquels de ces signes peuvent indiquer un malaise ?", ["Pâleur, sueurs abondantes, douleur dans la poitrine, sensation de malaise", "Un sourire", "Une sensation de faim", "Un bâillement isolé"], 0],
  ["Quand la vie de la victime n'est pas menacée immédiatement, le SST recherche ensuite :", ["La marque de ses chaussures", "Les autres signes : plaie, brûlure, douleur empêchant certains mouvements, malaise", "Le nom de son employeur", "Rien d'autre"], 1],
  ["Le résultat à atteindre est défini :", ["Avant d'avoir protégé", "Par le témoin", "Après l'examen, en fonction des signes observés", "Une fois les secours arrivés"], 2],
  ["Vrai ou faux : l'examen de la victime permet aussi au SST de transmettre des informations précises aux secours.", VF, 0],
];

const QCM_C4: Q[] = [
  ["Quel numéro joint le SAMU ?", ["Le 17", "Le 15", "Le 115", "Le 119"], 1],
  ["Le 18 permet de joindre :", ["Les sapeurs-pompiers", "La police", "Le centre antipoison", "La mairie"], 0],
  ["Le 112 est :", ["Le numéro des renseignements", "Le numéro d'une mutuelle", "Le numéro d'appel d'urgence européen", "Le numéro de l'inspection du travail"], 2],
  ["Le 114 permet :", ["De joindre un taxi", "De signaler un retard", "De prendre rendez-vous chez le médecin", "Aux personnes sourdes, malentendantes ou ne pouvant pas parler de joindre les secours par SMS ou application"], 3],
  ["Le message d'alerte comprend notamment :", ["Le numéro de téléphone d'où l'on appelle, l'adresse précise, la nature de l'accident, le nombre de victimes, leur état et les gestes réalisés", "Uniquement le nom de la victime", "Le numéro de sécurité sociale de la victime", "Le nom de l'employeur seulement"], 0],
  ["À la fin de l'appel aux secours :", ["L'appelant raccroche dès qu'il a donné l'adresse", "On ne raccroche que lorsque l'interlocuteur l'indique", "On raccroche si la victime va mieux", "On rappelle un autre numéro pour vérifier"], 1],
  ["Lorsqu'un témoin est présent, le SST :", ["Le laisse regarder", "Lui demande de partir", "Le fait alerter en lui donnant les informations utiles et lui demande de revenir rendre compte", "Lui confie la victime et part alerter dans tous les cas"], 2],
  ["Pourquoi envoyer quelqu'un accueillir les secours à l'entrée du site ?", ["Pour les guider rapidement jusqu'à la victime", "Pour qu'ils signent le registre", "Pour leur faire visiter l'entreprise", "Ce n'est jamais utile"], 0],
  ["Dans l'entreprise, les consignes de secours précisent notamment :", ["Le menu de la cantine", "Les horaires des congés", "La liste des fournisseurs", "Qui alerter en interne et comment joindre les secours extérieurs"], 3],
  ["Vrai ou faux : un SST seul face à une victime en arrêt cardiaque alerte les secours puis commence la réanimation.", VF, 0],
];

const QCM_C5: Q[] = [
  ["Face à un saignement abondant, le premier geste est de :", ["Poser un garrot dans tous les cas", "Comprimer directement l'endroit qui saigne avec la main protégée", "Laver la plaie à grande eau", "Faire marcher la victime"], 1],
  ["Si la compression directe est impossible ou inefficace, le SST peut :", ["Poser un garrot au-dessus de la plaie et noter l'heure de pose", "Retirer le corps étranger de la plaie", "Donner à boire à la victime", "Desserrer régulièrement la compression"], 0],
  ["Obstruction totale des voies aériennes chez l'adulte : le SST donne d'abord :", ["De l'eau à boire", "Des compressions thoraciques allongé", "Jusqu'à 5 claques vigoureuses dans le dos", "Un coup de poing sur le ventre"], 2],
  ["Si les claques dans le dos sont inefficaces chez l'adulte, le SST réalise :", ["Des insufflations", "Une position latérale de sécurité", "Une compression du cou", "Jusqu'à 5 compressions abdominales"], 3],
  ["Chez une femme enceinte ou une personne obèse dont on ne peut pas entourer l'abdomen, les compressions abdominales sont remplacées par :", ["Des compressions thoraciques", "Des claques sur les joues", "Une position assise", "Rien, on attend les secours"], 0],
  ["Une victime fait un malaise. Le SST :", ["La fait marcher pour qu'elle se reprenne", "La met au repos, lui pose des questions, alerte le 15 et applique ses consignes", "Lui donne un médicament de sa propre pharmacie", "La laisse seule pour aller alerter"], 1],
  ["Face à une brûlure thermique, le SST :", ["Applique de la crème ou du beurre", "Perce les cloques", "Refroidit la brûlure le plus tôt possible à l'eau tempérée", "Couvre avec du coton"], 2],
  ["Une victime qui ne répond pas mais respire est placée :", ["Assise contre un mur", "Debout", "Sur le ventre, bras le long du corps", "En position latérale de sécurité"], 3],
  ["Lors de la réanimation cardio-pulmonaire d'un adulte, les compressions thoraciques sont réalisées à une fréquence de :", ["100 à 120 par minute", "20 à 40 par minute", "60 par minute", "200 par minute"], 0],
  ["Le défibrillateur automatisé externe est mis en œuvre :", ["Seulement par un médecin", "Dès que possible, en suivant ses instructions vocales", "Uniquement après l'arrivée des secours", "Jamais en entreprise"], 1],
];

const QCM_C6: Q[] = [
  ["Combien de principes généraux de prévention l'article L4121-2 du code du travail énumère-t-il ?", ["5", "7", "9", "12"], 2],
  ["Qui a l'obligation générale d'assurer la sécurité et de protéger la santé physique et mentale des travailleurs ?", ["L'employeur", "Le SST", "Le client", "Le fournisseur de matériel"], 0],
  ["Le document unique d'évaluation des risques professionnels contient :", ["Les salaires des employés", "Le planning des congés", "La liste des clients", "Les résultats de l'évaluation des risques et les mesures de prévention"], 3],
  ["Quel organisme accompagne les entreprises en prévention des risques professionnels au niveau régional ?", ["La préfecture", "La CARSAT, ou la CRAMIF en Île-de-France", "La chambre de commerce", "L'office de tourisme"], 1],
  ["L'INRS est :", ["Un syndicat patronal", "Une compagnie d'assurance privée", "L'organisme de référence en santé et sécurité au travail, qui pilote le dispositif SST", "Un service de la mairie"], 2],
  ["Un accident survenu par le fait ou à l'occasion du travail est :", ["Un accident du travail", "Un accident domestique", "Une maladie professionnelle", "Toujours un accident de trajet"], 0],
  ["Quel principe général de prévention vient en premier ?", ["Donner des instructions", "Planifier la prévention", "Prendre des mesures de protection individuelle", "Éviter les risques"], 3],
  ["Entre protection collective et protection individuelle :", ["La protection individuelle passe toujours en premier", "La protection collective est prioritaire sur la protection individuelle", "Elles sont interdites", "Seule la protection individuelle compte"], 1],
  ["Qui assure le suivi individuel de l'état de santé des salariés ?", ["Le SST", "Le chef d'équipe", "Le service de prévention et de santé au travail, avec le médecin du travail", "Le comptable"], 2],
  ["Vrai ou faux : en plus de son rôle de secours, le SST a un rôle de prévention dans son entreprise.", VF, 0],
];

const QCM_C7: Q[] = [
  ["Un danger est :", ["La propriété ou la capacité d'un objet, d'une substance ou d'une situation à causer un dommage", "Une blessure", "Une mesure de prévention", "Un équipement de protection"], 0],
  ["Une situation dangereuse apparaît lorsque :", ["Il n'y a personne dans l'atelier", "Une personne est exposée à un danger", "La machine est débranchée", "Le danger est supprimé"], 1],
  ["Dans le mécanisme d'apparition du dommage, l'événement déclencheur :", ["Supprime le danger", "Est toujours volontaire", "Fait passer la situation dangereuse au dommage", "N'existe pas"], 2],
  ["Le dommage est :", ["Le danger lui-même", "Une mesure de prévention", "Un document obligatoire", "L'atteinte à la santé de la personne : blessure, maladie"], 3],
  ["La mesure de prévention la plus efficace consiste à :", ["Supprimer le danger", "Distribuer des gants", "Afficher une consigne", "Attendre un accident pour agir"], 0],
  ["Une rallonge électrique traverse une allée de l'atelier. Quelle action est à la portée du SST ?", ["Modifier l'installation électrique lui-même", "Ignorer la situation", "Dégager ou faire déplacer la rallonge sans se mettre en danger et signaler la situation", "Couper le courant de tout le bâtiment"], 2],
  ["Le SST agit sur une situation dangereuse :", ["Sans aucune limite", "Jamais", "Seulement avec un inspecteur du travail", "Dans la limite de son champ de compétences, de son autonomie et de ses responsabilités"], 3],
  ["Lequel de ces exemples est une mesure de protection collective ?", ["Des gants de manutention", "Un carter de protection sur une machine", "Des lunettes de sécurité", "Des chaussures de sécurité"], 1],
  ["Une piste d'amélioration proposée par le SST doit être :", ["Vague, pour laisser le choix", "Réservée au dirigeant", "Concrète, réaliste et liée à la situation dangereuse observée", "Écrite uniquement après un accident"], 2],
  ["Vrai ou faux : un presque-accident peut révéler une situation dangereuse à traiter.", VF, 0],
];

const QCM_C8: Q[] = [
  ["À qui le SST transmet-il une situation dangereuse repérée ?", ["À un client", "Aux personnes désignées dans le plan d'organisation de la prévention de l'entreprise, en premier lieu son responsable", "À personne", "Uniquement à ses collègues de pause"], 1],
  ["Quelles informations transmettre ?", ["La description du danger, les personnes exposées, les conséquences possibles et les pistes d'amélioration", "Uniquement le nom d'un collègue fautif", "Une simple impression sans détail", "Rien d'écrit"], 0],
  ["Par quels moyens le SST peut-il transmettre l'information ?", ["Uniquement par courrier recommandé", "Par une affiche anonyme", "À l'oral et par écrit, avec la fiche de signalement ou le registre prévu par l'entreprise", "Par un message sur un réseau social"], 2],
  ["Pourquoi garder une trace écrite du signalement ?", ["Pour sanctionner quelqu'un", "Ce n'est jamais utile", "Pour remplir un quota", "Pour suivre le traitement de la situation et compléter le document unique"], 3],
  ["Le SST doit-il attendre un accident pour signaler une situation dangereuse ?", ["Non, il la signale dès qu'il la repère", "Oui, toujours", "Seulement si un collègue est blessé", "Seulement une fois par an"], 0],
  ["Un signalement bien formulé :", ["Accuse un collègue", "Décrit des faits observés précis, sans jugement de personne", "Reste très général", "Exagère le danger pour être entendu"], 1],
  ["Après avoir signalé une situation dangereuse, le SST :", ["Oublie la situation", "Règle seul le problème en modifiant l'installation", "Démissionne de son rôle de SST", "S'informe des suites données et relance si nécessaire"], 3],
  ["En cas de danger grave et imminent pour sa vie ou sa santé, le salarié :", ["Doit continuer son travail", "Attend la réunion mensuelle", "Alerte immédiatement l'employeur et peut se retirer de la situation", "Quitte définitivement l'entreprise"], 2],
  ["Le signalement d'une trousse de secours incomplète s'adresse :", ["Au fournisseur directement", "Au client du chantier", "À un collègue au hasard", "À la personne chargée de son contrôle selon l'organisation de l'entreprise"], 3],
  ["Vrai ou faux : le SST décide seul des mesures de prévention à mettre en œuvre dans l'entreprise.", VF, 1],
];

export const SST14_QCM_COMPETENCES: AIContentExercise[] = [
  qcmExercice("QCM C1 — Situer son rôle de SST dans l'organisation des secours", QCM_C1),
  qcmExercice("QCM C2 — Protéger de façon adaptée", QCM_C2),
  qcmExercice("QCM C3 — Examiner la victime", QCM_C3),
  qcmExercice("QCM C4 — Garantir une alerte favorisant l'arrivée de secours adaptés", QCM_C4),
  qcmExercice("QCM C5 — Secourir la victime de manière appropriée", QCM_C5),
  qcmExercice("QCM C6 — Situer son rôle de SST dans l'organisation de la prévention", QCM_C6),
  qcmExercice("QCM C7 — Contribuer à la mise en œuvre d'actions de prévention", QCM_C7),
  qcmExercice("QCM C8 — Informer les personnes désignées des situations dangereuses", QCM_C8),
];

/**
 * Ordre volontaire : les 10 mises en situation d'abord (diagnostic puis C1 à C8), alignées sur les 10 questions de
 * positionnement et sur les copies de `sst14hHumanized.ts` ; les 8 QCM ensuite.
 */
export const SST14_EXERCICES_COMPLETS: AIContentExercise[] = [...SST14_EXERCICES, ...SST14_QCM_COMPETENCES];

const RESSOURCES_SUPPORTS_HTML = `
<ul>
  <li><strong>Support de cours « Sauveteur secouriste du travail (SST) – formation initiale – 14 h » (8 chapitres, un par compétence C1 à C8)</strong> : cours détaillé, conduites à tenir pas à pas, tableaux, exemples tirés du fil rouge de l'Atelier Verdier (entreprise fictive de menuiserie et d'agencement), encadrés « À retenir », quiz corrigés et cas pratiques corrigés.</li>
  <li><strong>Plan d'intervention SST</strong> et <strong>grille de certification des compétences</strong> de l'INRS, présentés et utilisés pendant les cas concrets et les épreuves certificatives.</li>
  <li><strong>Fiches réflexes</strong> : message d'alerte, saignement abondant, étouffement, malaise, brûlures, plaies, traumatismes, position latérale de sécurité, réanimation cardio-pulmonaire et défibrillateur automatisé externe.</li>
  <li><strong>Modèles de documents</strong> : fiche de signalement d'une situation dangereuse, grille de repérage des dangers d'une situation de travail, fiche « consignes de secours de l'entreprise ».</li>
  <li><strong>Espace e-learning complémentaire</strong> : support de cours, fiches à retenir, QCM et vidéos, accessibles avant et après les deux jours de formation.</li>
</ul>`;

const RESSOURCES_OUTILS_HTML = `
<ul>
  <li><strong>Salle de formation</strong> équipée, ou locaux de l'entreprise cliente avec un espace dégagé permettant la pratique des gestes au sol.</li>
  <li><strong>Mannequins</strong> adulte, enfant et nourrisson, nettoyés et désinfectés entre chaque participant selon les recommandations d'hygiène.</li>
  <li><strong>Défibrillateur automatisé externe (DAE) de formation</strong>, garrot et pansements compressifs de formation, trousse de secours.</li>
  <li><strong>Matériel de simulation</strong> : maquillage, accessoires de mise en scène des accidents simulés, plan d'intervention.</li>
  <li><strong>Vidéoprojecteur</strong> pour les apports et les vidéos.</li>
</ul>`;

const RESSOURCES_COMPL_HTML = `
<ul>
  <li><strong>INRS</strong> : <a href="https://www.inrs.fr/">https://www.inrs.fr/</a> — dispositif de formation SST, document de référence, plan d'intervention, premiers secours en entreprise.</li>
  <li><strong>Légifrance</strong> : <a href="https://www.legifrance.gouv.fr/">https://www.legifrance.gouv.fr/</a> — code du travail (articles L4121-1, L4121-2, R4224-14, R4224-15, R4224-16, L4131-1) et code pénal (article 223-6).</li>
  <li><strong>Assurance maladie – risques professionnels</strong> : <a href="https://www.ameli.fr/entreprise">https://www.ameli.fr/entreprise</a> — accidents du travail, maladies professionnelles, prévention.</li>
  <li><strong>Ministère du Travail</strong> : <a href="https://travail-emploi.gouv.fr/">https://travail-emploi.gouv.fr/</a> — santé et sécurité au travail, document unique.</li>
  <li><strong>Service public</strong> : <a href="https://www.service-public.fr/">https://www.service-public.fr/</a> — numéros d'urgence, droit de retrait, accident du travail.</li>
</ul>`;

const yt = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
export const SST14_VIDEOS = [
  // Recherches YouTube ciblées (aucune vidéo précise imposée)
  { title: "Le rôle du sauveteur secouriste du travail", description: "Le SST dans l'organisation des secours et de la prévention de l'entreprise.", url: yt("sauveteur secouriste du travail rôle INRS") },
  { title: "Protéger avant d'intervenir", description: "Repérer les dangers persistants et protéger sans s'exposer.", url: yt("SST protéger danger persistant dégagement d'urgence") },
  { title: "Alerter les secours", description: "Les numéros d'urgence 15, 18, 112, 114 et le message d'alerte.", url: yt("alerter les secours 15 18 112 114 message d'alerte") },
  { title: "Arrêter un saignement abondant", description: "Compression directe, pansement compressif et garrot.", url: yt("saignement abondant compression garrot premiers secours") },
  { title: "Secourir une victime qui s'étouffe", description: "Claques dans le dos et compressions abdominales.", url: yt("obstruction totale voies aériennes claques dans le dos compressions abdominales") },
  { title: "La position latérale de sécurité", description: "Mettre en PLS une victime qui ne répond pas et respire.", url: yt("position latérale de sécurité PLS premiers secours") },
  { title: "Réanimation cardio-pulmonaire et défibrillateur", description: "Compressions thoraciques, insufflations et utilisation du DAE.", url: yt("réanimation cardio-pulmonaire défibrillateur DAE massage cardiaque") },
  { title: "Le SST acteur de la prévention", description: "Repérer une situation dangereuse et la signaler.", url: yt("SST prévention situation dangereuse signaler") },
];

export const SST14_CONTENT_PACK: AIContentPack = {
  besoins: {
    besoinsList: BESOINS_LIST,
    syntheseHtml: SYNTHESE_HTML,
    adaptationsHtml: ADAPTATIONS_HTML,
  },
  chapters: [],
  exercises: SST14_EXERCICES_COMPLETS,
  ressources: {
    supportsHtml: RESSOURCES_SUPPORTS_HTML,
    outilsHtml: RESSOURCES_OUTILS_HTML,
    ressourcesComplHtml: RESSOURCES_COMPL_HTML,
    videos: SST14_VIDEOS,
  },
};

// ---------------------------------------------------------------------------
// Pack évaluation — QCM de positionnement de début (10 questions, corrigé expliqué) et QCM de fin (10 questions)
// ---------------------------------------------------------------------------
export const SST14_POSITIONNEMENT_TITRE = "Positionnement — vos repères de départ en secourisme et en prévention";
export const SST14_QCM_DEBUT: AIQCMQuestion[] = [
  { question: "Quel est le rôle d'un sauveteur secouriste du travail ?", options: ["Remplacer le médecin du travail", "Porter les premiers secours en attendant les secours spécialisés et contribuer à la prévention", "Diriger l'entreprise en cas d'accident", "Transporter les blessés à l'hôpital"], correctIndex: 1 },
  { question: "Face à un accident, quelle est la première chose à faire ?", options: ["Protéger, sans se mettre en danger", "Déplacer la victime dans tous les cas", "Prendre une photo", "Donner à boire à la victime"], correctIndex: 0 },
  { question: "Une personne saigne abondamment de l'avant-bras. Que faire en premier ?", options: ["Lui faire lever le bras et attendre", "Laver la plaie", "Comprimer directement l'endroit qui saigne", "Lui donner un médicament"], correctIndex: 2 },
  { question: "Quel numéro appeler pour joindre le SAMU ?", options: ["Le 17", "Le 115", "Le 119", "Le 15"], correctIndex: 3 },
  { question: "Une personne qui ne parle plus, ne tousse plus et porte les mains à sa gorge :", options: ["S'étouffe : il faut agir immédiatement", "Fait un malaise sans gravité", "A simplement soif", "Doit être allongée sur le dos sans rien faire"], correctIndex: 0 },
  { question: "Une victime ne répond pas mais respire. On la place :", options: ["Assise contre un mur", "En position latérale de sécurité", "Debout", "Sur le dos, jambes surélevées"], correctIndex: 1 },
  { question: "Une victime ne répond pas et ne respire pas. Il faut :", options: ["Attendre les secours sans rien faire", "La mettre en position latérale de sécurité", "Alerter, commencer la réanimation cardio-pulmonaire et faire chercher un défibrillateur", "Lui jeter de l'eau froide"], correctIndex: 2 },
  { question: "Qui est responsable de la santé et de la sécurité des salariés dans l'entreprise ?", options: ["Le client", "Le fournisseur", "Le SST", "L'employeur"], correctIndex: 3 },
  { question: "Une situation dangereuse, c'est :", options: ["Une personne exposée à un danger", "Une blessure", "Un document obligatoire", "Un équipement de protection"], correctIndex: 0 },
  { question: "Vous repérez une rallonge électrique abîmée au sol sur un chantier. Que faites-vous ?", options: ["Rien, ce n'est pas mon matériel", "Je la répare moi-même avec du ruban adhésif", "Je la retire si je peux le faire sans risque et je signale la situation à mon responsable", "J'attends qu'un accident se produise"], correctIndex: 2 },
];

/** Explications du corrigé du positionnement, dans l'ordre des questions. */
export const SST14_QCM_DEBUT_EXPLICATIONS: string[] = [
  "Le SST intervient face à un accident du travail, dans la limite de ses compétences, en attendant les secours spécialisés ; il met aussi ses compétences au service de la prévention (jour 1 et jour 2).",
  "Le plan d'intervention SST commence par protéger : repérer les dangers persistants et les supprimer ou les isoler sans s'exposer (jour 1).",
  "La compression directe de l'endroit qui saigne, avec la main protégée, arrête la plupart des saignements ; le pansement compressif ou le garrot viennent ensuite si nécessaire (jour 1).",
  "Le 15 joint le SAMU ; le 18 les sapeurs-pompiers ; le 112 est le numéro d'appel d'urgence européen ; le 114 est accessible par SMS aux personnes sourdes ou malentendantes (jour 1).",
  "L'obstruction totale des voies aériennes est une urgence vitale : claques dans le dos puis compressions abdominales chez l'adulte (jour 1).",
  "La position latérale de sécurité maintient la liberté des voies aériennes d'une victime qui ne répond pas et respire (jour 1).",
  "Une victime qui ne répond pas et ne respire pas est en arrêt cardiaque : alerte, réanimation cardio-pulmonaire et défibrillateur dès que possible (jour 1).",
  "L'employeur prend les mesures nécessaires pour assurer la sécurité et protéger la santé physique et mentale des travailleurs (article L4121-1 du code du travail) (jour 2).",
  "Une situation dangereuse naît de la rencontre entre une personne et un danger ; un événement déclencheur peut alors provoquer un dommage (jour 2).",
  "Le SST supprime ou réduit le danger à sa portée sans se mettre en danger, puis informe les personnes désignées dans l'organisation de la prévention de l'entreprise (jour 2).",
];

export const SST14_QCM_FIN: AIQCMQuestion[] = [
  { question: "Quel article du code du travail prévoit la formation de secouristes dans chaque atelier où sont accomplis des travaux dangereux ?", options: ["R4224-15", "L1221-1", "R4228-20", "L3121-1"], correctIndex: 0 },
  { question: "Un dégagement d'urgence de la victime se justifie lorsque :", options: ["La victime le demande", "Le danger est réel, vital et imminent et ne peut être ni supprimé ni isolé", "Le sol est sale", "Les secours tardent"], correctIndex: 1 },
  { question: "Dans quel ordre le SST recherche-t-il les signes indiquant que la vie est menacée ?", options: ["Respire-t-elle, saigne-t-elle, répond-elle, s'étouffe-t-elle", "Répond-elle, respire-t-elle, s'étouffe-t-elle, saigne-t-elle", "Saigne-t-elle abondamment, s'étouffe-t-elle, répond-elle, respire-t-elle", "S'étouffe-t-elle, saigne-t-elle, respire-t-elle, répond-elle"], correctIndex: 2 },
  { question: "Que doit contenir le message d'alerte ?", options: ["Uniquement le nom de l'appelant", "Le numéro de sécurité sociale de la victime", "Rien, les secours savent déjà", "Le numéro d'appel, le lieu précis, la nature de l'accident, le nombre et l'état des victimes, les gestes réalisés"], correctIndex: 3 },
  { question: "Quand le SST peut-il poser un garrot ?", options: ["Lorsque la compression directe est impossible ou inefficace, en notant l'heure de pose", "Pour toute plaie, même petite", "Jamais", "Seulement sur le cou"], correctIndex: 0 },
  { question: "Chez une femme enceinte qui s'étouffe, les compressions abdominales sont remplacées par :", options: ["Des claques sur le visage", "Des compressions thoraciques", "Une position latérale de sécurité", "De l'eau à boire"], correctIndex: 1 },
  { question: "Chez l'adulte en arrêt cardiaque, la réanimation cardio-pulmonaire alterne :", options: ["5 compressions et 1 insufflation", "10 compressions et 10 insufflations", "30 compressions et 2 insufflations", "2 compressions et 30 insufflations"], correctIndex: 2 },
  { question: "Combien de principes généraux de prévention l'article L4121-2 du code du travail énumère-t-il ?", options: ["3", "5", "7", "9"], correctIndex: 3 },
  { question: "Dans le mécanisme d'apparition du dommage, la situation dangereuse correspond à :", options: ["La rencontre entre une personne et un danger", "La blessure elle-même", "Le document unique", "La visite médicale"], correctIndex: 0 },
  { question: "Combien de temps le certificat de SST est-il valable, et comment est-il maintenu ?", options: ["6 mois, sans maintien", "24 mois, maintenu par un MAC SST de 7 heures", "10 ans, sans maintien", "Toute la vie"], correctIndex: 1 },
];

export const SST14_EVAL_PACK: AIEvalPack = {
  qcmDebut: SST14_QCM_DEBUT,
  qcmFin: SST14_QCM_FIN,
  exerciceIntermediaire: {
    titre: "Cas pratique intermédiaire (fin du jour 1) — un accident dans l'atelier de l'Atelier Verdier, entreprise fictive",
    contexte:
      "Mardi après-midi, à l'Atelier Verdier, Thomas, menuisier, se blesse à l'avant-bras en changeant la lame d'une scie circulaire mal consignée : la plaie saigne abondamment et la machine est restée sous tension. Thomas devient pâle et se sent mal. Mehdi, cariste, est présent mais ne sait pas quoi faire ; la trousse de secours est rangée dans les bureaux, à l'autre bout du bâtiment.",
    questions: [
      { question: "Comment protégez-vous la victime, vous-même et les autres ?", reponseAttendue: "Couper l'alimentation de la scie (arrêt d'urgence, sectionneur) et empêcher sa remise en marche ; éloigner les personnes non nécessaires ; ne pas s'exposer à la lame ; se protéger les mains avant de toucher la plaie.", points: 5 },
      { question: "Quels signes recherchez-vous, dans quel ordre, et quel résultat voulez-vous atteindre ?", reponseAttendue: "Saigne-t-il abondamment ? oui : action immédiate ; s'étouffe-t-il ? répond-il ? respire-t-il ? puis les autres signes (pâleur, malaise) ; résultat à atteindre : arrêter le saignement et éviter l'aggravation.", points: 5 },
      { question: "Comment organisez-vous l'alerte ?", reponseAttendue: "Faire alerter par Mehdi : 15 (ou 112), message complet (numéro de rappel, adresse précise et accès à l'atelier, nature de l'accident, une victime consciente qui saigne abondamment et se sent mal, gestes réalisés), ne pas raccrocher avant que l'interlocuteur l'indique, revenir rendre compte ; faire apporter la trousse de secours ; envoyer quelqu'un accueillir les secours.", points: 5 },
      { question: "Quels gestes de secours réalisez-vous jusqu'à l'arrivée des secours ?", reponseAttendue: "Compression directe de la plaie avec la main protégée ; allonger Thomas ; relayer par un pansement compressif si nécessaire ; garrot seulement si la compression est impossible ou inefficace, heure de pose notée ; couvrir, rassurer, surveiller l'état de conscience et la respiration ; appliquer les consignes du médecin régulateur.", points: 5 },
    ],
  },
  evaluationFinale: {
    titre: "Épreuves certificatives de l'INRS (fin du jour 2) — épreuve 1 : accident du travail simulé et entretien (C1 à C5) ; épreuve 2 : questionnement sur le rôle de SST en prévention (C6 à C8) ; grille de certification des compétences",
    exercices: [
      {
        titre: "Épreuve 1 — Mise en situation d'accident du travail simulé (C1 à C5)",
        consigne: "Chaque candidat intervient seul face à un accident du travail simulé, inspiré du fil rouge de l'Atelier Verdier (atelier machines, entrepôt avec chariot, bureaux ou chantier de pose), avec une victime simulée : il protège, examine, fait alerter ou alerte, secourt et surveille. Le formateur observe la mise en œuvre des compétences sans intervenir.",
        reponseAttendue: "Dangers persistants repérés et supprimés ou isolés sans exposition ; examen dans l'ordre (saignement abondant, étouffement, réponse, respiration, autres signes) ; alerte complète et adaptée ; gestes de secours conformes au référentiel de l'INRS et au résultat à atteindre ; surveillance de la victime jusqu'à l'arrivée des secours.",
        points: 20,
      },
      {
        titre: "Épreuve 1 (suite) — Entretien avec le formateur (C1 à C5)",
        consigne: "À l'issue de la mise en situation, le candidat explique au formateur son intervention : son rôle de SST et ses limites, les choix réalisés pour protéger, examiner, alerter et secourir, et ce qu'il aurait fait si la situation avait évolué.",
        reponseAttendue: "Rôle de SST situé dans l'organisation des secours de l'entreprise (consignes, plan d'intervention, chaîne des secours) ; choix justifiés ; conduite à tenir en cas d'évolution de l'état de la victime connue.",
        points: 20,
      },
      {
        titre: "Épreuve 2 — Questionnement sur le rôle de SST en prévention (C6 à C8)",
        consigne: "À partir d'une situation de travail de l'Atelier Verdier (par exemple la circulation du chariot dans l'entrepôt ou l'usinage sur machine à l'atelier), le candidat répond aux questions du formateur : il situe son rôle de SST dans l'organisation de la prévention, repère les dangers et les personnes exposées, propose des pistes d'amélioration et indique à qui et comment il transmet la situation dangereuse.",
        reponseAttendue: "Acteurs de la prévention identifiés ; mécanisme danger, situation dangereuse, événement déclencheur, dommage ; pistes d'amélioration réalistes, en donnant la priorité à la suppression du danger et à la protection collective ; information des personnes désignées avec un message factuel et complet.",
        points: 20,
      },
      {
        titre: "QCM de fin (C1 à C8)",
        consigne: "Répondez individuellement aux 10 questions du QCM de fin (cadre juridique, dégagement d'urgence, examen, alerte, garrot, étouffement, réanimation cardio-pulmonaire, principes généraux de prévention, situation dangereuse, validité du certificat). Correction commentée en groupe ; le résultat est comparé au QCM de positionnement.",
        reponseAttendue: "Réponses attendues : R4224-15 ; danger réel, vital et imminent impossible à supprimer ou isoler ; ordre saignement, étouffement, réponse, respiration ; contenu du message d'alerte ; garrot si compression impossible ou inefficace avec heure notée ; compressions thoraciques chez la femme enceinte ; 30 compressions et 2 insufflations chez l'adulte ; 9 principes ; rencontre d'une personne et d'un danger ; 24 mois et MAC SST de 7 heures.",
        points: 20,
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// Pack veille
// ---------------------------------------------------------------------------
export const SST14_VEILLE_PACK: AIVeillePack = {
  reglementaire: [
    {
      lien: "https://www.legifrance.gouv.fr/",
      titreLien: "Légifrance — code du travail, articles R4224-14 à R4224-16",
      titre: "Premiers secours dans l'entreprise : matériel, secouristes et consignes",
      date: "Novembre 2026",
      commentaire: "Les lieux de travail sont équipés d'un matériel de premiers secours adapté aux risques et facilement accessible ; un membre du personnel est formé aux premiers secours dans chaque atelier où sont accomplis des travaux dangereux ; l'employeur organise les premiers secours après avis du médecin du travail et les consigne dans un document tenu à la disposition de l'inspecteur du travail.",
      exploitation: "Preuve : chapitre 1 du support vérifié au regard du texte en vigueur. Action : relecture annuelle des articles cités dans le support et les mises en situation.",
    },
    {
      lien: "https://www.legifrance.gouv.fr/",
      titreLien: "Légifrance — code du travail, articles L4121-1 et L4121-2",
      titre: "Obligation générale de sécurité et principes généraux de prévention",
      date: "Octobre 2026",
      commentaire: "L'employeur prend les mesures nécessaires pour assurer la sécurité et protéger la santé physique et mentale des travailleurs, en appliquant les 9 principes généraux de prévention ; ces textes fondent le domaine 2 de la formation (rôle du SST en prévention).",
      exploitation: "Preuve : chapitres 6 et 7 du support et mise en situation 8 alignés sur le texte. Action : vérification à chaque session des articles cités dans l'épreuve 2.",
    },
    {
      lien: "https://www.legifrance.gouv.fr/",
      titreLien: "Légifrance — code pénal, article 223-6",
      titre: "Obligation de porter secours à une personne en péril",
      date: "Septembre 2026",
      commentaire: "Toute personne qui peut porter secours à une personne en péril, par son action personnelle ou en provoquant un secours, sans risque pour elle ou pour les tiers, et qui s'en abstient volontairement, engage sa responsabilité pénale ; le SST agit dans la limite des gestes appris.",
      exploitation: "Preuve : section du chapitre 1 sur la responsabilité du SST. Action : question systématique lors de l'entretien de l'épreuve 1.",
    },
    {
      lien: "https://www.legifrance.gouv.fr/",
      titreLien: "Légifrance — décret n° 2018-1186 du 19 décembre 2018 relatif aux défibrillateurs automatisés externes",
      titre: "Défibrillateurs automatisés externes dans les établissements recevant du public",
      date: "Août 2026",
      commentaire: "Le décret du 19 décembre 2018 a rendu obligatoire la détention d'un défibrillateur automatisé externe dans de nombreux établissements recevant du public ; les entreprises qui en disposent doivent le rendre visible, accessible et entretenu.",
      exploitation: "Preuve : chapitre 5 du support (utilisation du DAE). Action : les participants repèrent l'emplacement du DAE de leur site lors du tour de table.",
    },
  ],
  metier: [
    {
      lien: "https://www.inrs.fr/",
      titreLien: "INRS — dispositif de formation SST",
      titre: "Référentiel de compétences et grille de certification du sauveteur secouriste du travail",
      date: "Novembre 2026",
      commentaire: "L'INRS définit le référentiel de compétences du SST (2 domaines, 8 compétences), les conditions de déroulement de la formation initiale (14 heures, groupe de 4 à 10 personnes) et du maintien et actualisation des compétences, ainsi que les épreuves certificatives et la grille de certification.",
      exploitation: "Preuve : programme, épreuves et grille alignés sur le référentiel en vigueur. Action : vérification avant chaque session des documents de référence publiés par l'INRS.",
    },
    {
      lien: "https://www.inrs.fr/",
      titreLien: "INRS — plan d'intervention SST",
      titre: "Le plan d'intervention SST, outil commun des sauveteurs secouristes du travail",
      date: "Octobre 2026",
      commentaire: "Le plan d'intervention structure l'action du SST : protéger, examiner, faire alerter ou alerter, secourir ; il est le fil conducteur des cas concrets et de l'épreuve 1.",
      exploitation: "Preuve : plan d'intervention remis à chaque participant et utilisé dans tous les cas concrets. Action : débriefing de chaque cas concret à partir du plan.",
    },
    {
      lien: "https://www.ameli.fr/entreprise",
      titreLien: "Assurance maladie — risques professionnels",
      titre: "Accidents du travail et prévention dans les entreprises",
      date: "Septembre 2026",
      commentaire: "L'Assurance maladie – risques professionnels et le réseau des CARSAT et de la CRAMIF accompagnent les entreprises en prévention ; leurs ressources alimentent le domaine 2 de la formation.",
      exploitation: "Preuve : sources citées dans le chapitre 6. Action : mise à jour annuelle des ressources présentées.",
    },
    {
      lien: "https://www.inrs.fr/",
      titreLien: "INRS — premiers secours en entreprise",
      titre: "Organisation des premiers secours : consignes, trousse de secours et nombre de SST",
      date: "Juillet 2026",
      commentaire: "L'organisation des premiers secours se construit avec le médecin du travail selon les risques de l'entreprise : consignes de secours affichées, matériel adapté, nombre et répartition des SST selon les postes, les horaires et les sites.",
      exploitation: "Preuve : mise en situation 2 et chapitre 1. Action : en intra-entreprise, les consignes réelles de l'entreprise sont intégrées aux cas concrets.",
    },
  ],
  technologique: [
    {
      lien: "https://www.inrs.fr/",
      titreLien: "INRS — défibrillateurs automatisés externes",
      titre: "Défibrillateurs automatisés externes : simplicité d'utilisation et intérêt en entreprise",
      date: "Octobre 2026",
      commentaire: "Les défibrillateurs automatisés externes guident l'utilisateur par instructions vocales et analysent eux-mêmes le rythme cardiaque ; leur intérêt dépend de leur accessibilité, de leur signalisation et de leur entretien.",
      exploitation: "Preuve : DAE de formation utilisé par chaque participant. Action : présentation des différents modèles de DAE rencontrés en entreprise.",
    },
    {
      lien: "https://www.inrs.fr/",
      titreLien: "INRS — mannequins et matériel pédagogique SST",
      titre: "Mannequins à retour d'information pour l'apprentissage des compressions thoraciques",
      date: "Août 2026",
      commentaire: "Certains mannequins indiquent la profondeur et la fréquence des compressions ; ils aident le participant à corriger son geste pendant l'apprentissage de la réanimation cardio-pulmonaire.",
      exploitation: "Preuve : apprentissage des compressions sur mannequin avec correction individuelle. Action : entretien et désinfection du matériel après chaque session.",
    },
    {
      lien: "https://www.cnil.fr/fr/reglement-europeen-protection-donnees",
      titreLien: "CNIL — RGPD",
      titre: "Données personnelles des candidats et édition des certificats",
      date: "Septembre 2026",
      commentaire: "Les résultats des épreuves et les informations nécessaires à l'édition des certificats sont des données personnelles : information des participants, finalité limitée, conservation encadrée, aucune donnée de santé demandée.",
      exploitation: "Preuve : mention d'information ajoutée à la convocation. Action : résultats individuels communiqués au seul participant, au formateur et à l'employeur dans le cadre prévu.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Amorçage des caches (aucun appel réseau)
// ---------------------------------------------------------------------------
export function seedSST14AICaches(f: FormationInfo = FORMATION_SST14): void {
  try {
    // Formation rédigée directement pour le présentiel (gestes pratiqués sur mannequins).
    setCachedContentPack(f, SST14_CONTENT_PACK);
    setCachedEvalPack(f, SST14_EVAL_PACK);
    setCachedVeillePack(f, SST14_VEILLE_PACK);
  } catch {
    /* stockage indisponible : ignoré */
  }
}
