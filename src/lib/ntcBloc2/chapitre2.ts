import type { CourseChapter } from "../courseContent";

export const NTCB2_CHAPITRE_2: CourseChapter = {
  title: "Chapitre 2 – Module 1 : analyser le besoin du client et formaliser le cahier des charges (BC02-2)",
  description:
    "Ce chapitre couvre la première étape de la compétence BC02-2 « Concevoir une proposition technique et commerciale » : préparer puis conduire l'entretien de découverte, établir un premier diagnostic technique et identifier le centre de décision. Il montre comment distinguer besoin exprimé, besoin réel et besoin latent, repérer les motivations d'achat avec la grille SONCAS(E), puis rédiger le compte rendu de découverte et le cahier des charges fonctionnel validé par le client. Le fil rouge HYDRALIS ÉQUIPEMENTS / PLASTIQUES DE L'OISE sert de support à tous les exemples, au quiz et au cas pratique corrigé.",
  sections: [
    {
      title: "2.1 – Préparer l'entretien de découverte",
      content: `
<h3>Une préparation structurée en quatre temps</h3>
<p>Un entretien de découverte se prépare comme une réunion importante. Lucas MOREL a obtenu un rendez-vous d'une heure trente avec Claire NGUYEN, responsable maintenance de PLO, après un appel entrant : Claire a rempli le formulaire du site d'HYDRALIS après une nouvelle panne de compresseur. Avant de se rendre à Creil, Lucas consacre environ deux heures à la préparation.</p>

<h4>1. Rechercher des informations sur l'entreprise</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Information recherchée</th><th>Sources possibles</th><th>Ce que Lucas trouve pour PLO</th></tr>
<tr><td>Identité, forme juridique, effectif, dirigeants</td><td>Annuaire officiel des entreprises, registre du commerce, site internet</td><td>SAS, 110 salariés, directeur général Olivier BRUNEAU</td></tr>
<tr><td>Activité, marchés, clients</td><td>Site internet, plaquette, salons professionnels, presse régionale</td><td>Injection de pièces techniques pour l'automobile et l'électroménager</td></tr>
<tr><td>Santé financière</td><td>Comptes publiés lorsqu'ils sont disponibles, base interne</td><td>Chiffre d'affaires en légère croissance, investissements récents dans deux presses électriques</td></tr>
<tr><td>Actualités</td><td>Réseau professionnel, presse, offres d'emploi</td><td>Recrutement d'un responsable QHSE, démarche de réduction de l'empreinte carbone demandée par un donneur d'ordre</td></tr>
<tr><td>Historique avec HYDRALIS</td><td>CRM</td><td>Aucun achat ; un devis de 2021 pour un sécheur resté sans suite</td></tr>
<tr><td>Équipement en place</td><td>Formulaire de contact, échanges précédents</td><td>2 compresseurs à vitesse fixe de 2008, maintenus par un prestataire local</td></tr>
</table>

<h4>2. Analyser le secteur et ses enjeux</h4>
<p>L'injection plastique est très consommatrice d'air comprimé : commande des moules et des éjecteurs, robots de dépose, soufflage des pièces, transport pneumatique de matière. Une coupure d'air arrête les presses, génère des rebuts et peut retarder des livraisons en flux tendu à des clients automobiles. Le secteur est aussi exposé au coût de l'énergie et à des exigences croissantes de ses donneurs d'ordre en matière de bilan carbone. Ces enjeux orientent déjà les questions : continuité de production, coûts, qualité de l'air (eau et huile dans les lignes), image environnementale.</p>

<h4>3. Anticiper le centre de décision</h4>
<p>Dans une vente technique B2B, une seule personne décide rarement seule. On appelle <strong>centre de décision</strong> (ou centre d'achat) l'ensemble des personnes qui interviennent dans le processus d'achat. Le technico-commercial doit identifier chaque rôle, car chacun a des attentes différentes.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Rôle</th><th>Définition</th><th>Hypothèse chez PLO</th><th>Ce qui compte pour lui</th></tr>
<tr><td><strong>Utilisateur</strong></td><td>Personne qui utilisera ou exploitera la solution au quotidien</td><td>Claire NGUYEN et son équipe de 4 techniciens ; indirectement les régleurs de presses</td><td>Fiabilité, facilité d'entretien, alertes, accès aux pièces</td></tr>
<tr><td><strong>Prescripteur</strong></td><td>Personne qui définit ou recommande les spécifications techniques</td><td>Claire NGUYEN ; éventuellement un bureau d'études énergie</td><td>Performance, conformité technique, données mesurées</td></tr>
<tr><td><strong>Acheteur</strong></td><td>Personne qui consulte, compare, négocie et passe commande</td><td>Thierry LAMBERT</td><td>Prix, conditions de paiement, garanties, comparaison des offres</td></tr>
<tr><td><strong>Décideur</strong></td><td>Personne qui valide l'investissement in fine</td><td>Olivier BRUNEAU</td><td>Retour sur investissement, risque de production, stratégie</td></tr>
<tr><td><strong>Financeur</strong></td><td>Personne ou entité qui apporte ou arbitre le budget</td><td>Direction générale et comptabilité ; éventuellement un organisme de crédit-bail</td><td>Montant, échéancier, impact sur la trésorerie, aides mobilisables</td></tr>
<tr><td><strong>Influenceur</strong></td><td>Personne sans pouvoir formel mais dont l'avis pèse</td><td>Futur responsable QHSE, responsable de production, prestataire de maintenance actuel</td><td>Sécurité, bruit, environnement, habitudes de travail</td></tr>
</table>
<p>Une même personne peut cumuler plusieurs rôles : Claire est à la fois utilisatrice et prescriptrice. Il peut aussi exister un <strong>filtre</strong> (ou « barrage ») : une assistante ou un acheteur qui contrôle l'accès aux autres décideurs. Le prestataire de maintenance actuel peut être un influenceur défavorable, car il risque de perdre un contrat.</p>

<h4>4. Fixer les objectifs et préparer le guide d'entretien</h4>
<p>Lucas formule deux objectifs mesurables : un objectif principal (« obtenir l'accord pour une campagne de mesure de sept jours et une visite technique avec Karim BENALI ») et un objectif de repli (« obtenir les factures d'électricité des douze derniers mois et le nom du décideur final »). Il rédige ensuite son guide d'entretien.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Phase</th><th>Durée prévue</th><th>Contenu</th></tr>
<tr><td>Prise de contact</td><td>5 min</td><td>Présentation, remerciements, rappel de la demande, validation de la durée</td></tr>
<tr><td>Annonce de l'objectif</td><td>2 min</td><td>« Mieux comprendre votre installation et vos priorités avant de vous proposer quoi que ce soit »</td></tr>
<tr><td>Questionnement</td><td>45 min</td><td>Entreprise et production, installation actuelle, incidents, coûts, projets, critères, budget, délais, décision</td></tr>
<tr><td>Visite du local compresseurs</td><td>20 min</td><td>Observation, photos autorisées, relevé des plaques signalétiques</td></tr>
<tr><td>Synthèse et reformulation</td><td>10 min</td><td>Reformulation globale, validation des priorités</td></tr>
<tr><td>Conclusion</td><td>5 min</td><td>Prochaine étape datée, documents à transmettre</td></tr>
</table>

<h4>La fiche de préparation</h4>
<p>Lucas complète une fiche d'une page dans le CRM : informations clés, hypothèses à vérifier, questions prioritaires, documents à emporter (références clients du même secteur, présentation d'HYDRALIS en cinq diapositives, fiche technique d'un compresseur à vitesse variable, mais <em>sans</em> les sortir sauf demande), matériel (carnet, tablette, appareil photo, éventuellement pince ampèremétrique confiée au technicien), ainsi que les objections prévisibles (« nous avons déjà un prestataire », « nous n'avons pas de budget cette année »).</p>

<blockquote><strong>À retenir</strong> : une hypothèse n'est pas une information. Tout ce que Lucas a déduit de ses recherches (rôle de chacun, budget, enjeux) doit être vérifié pendant l'entretien par des questions.</blockquote>

<blockquote><strong>En classe virtuelle</strong> : en sous-groupes, vous préparez en vingt minutes la fiche de préparation d'un rendez-vous chez la Boulangerie industrielle de Mareuil (entreprise fictive) qui souhaite remplacer un compresseur à piston bruyant. Restitution en salle plénière avec partage d'écran.</blockquote>
`,
    },
    {
      title: "2.2 – Conduire la découverte : les techniques de questionnement",
      content: `
<h3>Le questionnement, outil central du technico-commercial</h3>
<p>Questionner n'est pas mener un interrogatoire. Le but est d'amener le client à exprimer sa situation, ses difficultés et ses attentes, dans un ordre logique, en lui donnant le sentiment d'être compris. Plusieurs outils complémentaires sont à combiner.</p>

<h4>Les types de questions</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Type</th><th>Objectif</th><th>Exemple chez PLO</th><th>Précaution</th></tr>
<tr><td><strong>Ouverte</strong></td><td>Faire parler, explorer, obtenir des faits et des ressentis</td><td>« Comment s'organise la production d'air comprimé aujourd'hui ? »</td><td>Laisser répondre sans interrompre</td></tr>
<tr><td><strong>Fermée</strong></td><td>Obtenir une réponse précise (oui/non ou donnée chiffrée), valider</td><td>« Les deux compresseurs fonctionnent-ils en même temps en journée ? »</td><td>Une succession de questions fermées donne une impression d'interrogatoire</td></tr>
<tr><td><strong>Alternative</strong></td><td>Faire choisir entre deux options, préciser une préférence</td><td>« Préférez-vous une intervention pendant l'arrêt d'août ou sur deux week-ends ? »</td><td>Ne pas enfermer le client dans un faux choix</td></tr>
<tr><td><strong>Relais (ou rebond)</strong></td><td>Approfondir une réponse</td><td>« C'est-à-dire ? », « Que s'est-il passé ensuite ? »</td><td>Rester neutre dans le ton</td></tr>
<tr><td><strong>Miroir</strong></td><td>Reprendre un mot du client sur un ton interrogatif pour qu'il développe</td><td>« Catastrophique ? »</td><td>À utiliser avec parcimonie</td></tr>
<tr><td><strong>Orientée (ou suggestive)</strong></td><td>Induit la réponse</td><td>« Vous êtes d'accord que vos compresseurs sont dépassés ? »</td><td>À éviter en découverte : elle biaise l'information et agace</td></tr>
</table>

<h4>Le questionnement en entonnoir</h4>
<p>Le principe de l'entonnoir consiste à aller du <strong>général au particulier</strong> : on commence par des questions ouvertes larges, puis on se resserre progressivement par des questions plus précises, pour terminer par des questions fermées de validation.</p>
<ol>
<li><strong>Large (ouvert)</strong> : « Parlez-moi de votre activité et de la place de l'air comprimé dans votre production. »</li>
<li><strong>Ciblé (ouvert)</strong> : « Quelles difficultés rencontrez-vous avec votre installation actuelle ? »</li>
<li><strong>Précis (ouvert ou semi-fermé)</strong> : « Combien d'arrêts avez-vous eus l'été dernier, et combien de temps ont-ils duré ? »</li>
<li><strong>Validation (fermé)</strong> : « Si je résume, la priorité absolue est de ne plus arrêter les presses l'été, c'est bien cela ? »</li>
</ol>
<p>On peut aussi pratiquer l'<strong>entonnoir inversé</strong> avec un interlocuteur peu bavard : commencer par des questions fermées simples et factuelles, qui le mettent en confiance, puis s'ouvrir progressivement.</p>

<h4>La méthode QQOQCCP</h4>
<p>QQOQCCP est une grille de contrôle qui garantit de n'oublier aucune dimension du besoin. Lucas l'utilise pour structurer ses notes et vérifier, en fin d'entretien, qu'il ne manque rien.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Ce qu'on cherche</th><th>Application PLO</th></tr>
<tr><td><strong>Qui ?</strong></td><td>Personnes concernées, centre de décision</td><td>Qui exploite l'installation ? Qui valide l'investissement ? Qui d'autre donnera son avis ?</td></tr>
<tr><td><strong>Quoi ?</strong></td><td>Objet du besoin, équipements, problème</td><td>Quels équipements ? Quels incidents ? Quelle qualité d'air est requise ?</td></tr>
<tr><td><strong>Où ?</strong></td><td>Lieux, implantation, contraintes physiques</td><td>Où se situe le local ? Quelle longueur de réseau ? Quels ateliers alimentés ?</td></tr>
<tr><td><strong>Quand ?</strong></td><td>Délais, calendrier, périodes critiques</td><td>Quand surviennent les pannes ? Quand peut-on intervenir ? Quand la décision sera-t-elle prise ?</td></tr>
<tr><td><strong>Comment ?</strong></td><td>Fonctionnement, processus, mode d'achat</td><td>Comment l'installation est-elle pilotée et entretenue ? Comment se déroule un achat d'investissement chez vous ?</td></tr>
<tr><td><strong>Combien ?</strong></td><td>Quantités, coûts, budget</td><td>Combien coûte l'électricité ? Combien a coûté le dernier arrêt ? Quelle enveloppe est envisagée ?</td></tr>
<tr><td><strong>Pourquoi ?</strong></td><td>Motivations, enjeux, raisons du projet</td><td>Pourquoi agir maintenant ? Que se passe-t-il si rien ne change ?</td></tr>
</table>

<h4>La méthode SPIN</h4>
<p>La méthode SPIN, très utilisée dans la vente de solutions complexes, organise le questionnement en quatre familles. Elle est particulièrement efficace pour faire prendre conscience au client de la valeur d'une solution <em>avant</em> de la présenter.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Famille</th><th>But</th><th>Exemples chez PLO</th></tr>
<tr><td><strong>S – Situation</strong></td><td>Comprendre le contexte factuel</td><td>« Quelle est la puissance installée ? Combien d'heures par an tournent les compresseurs ? Qui assure la maintenance ? »</td></tr>
<tr><td><strong>P – Problème</strong></td><td>Faire émerger les difficultés et insatisfactions</td><td>« Quels incidents avez-vous rencontrés ? Êtes-vous satisfaite de la pression disponible en bout de ligne ? »</td></tr>
<tr><td><strong>I – Implication</strong></td><td>Faire mesurer les conséquences des problèmes</td><td>« Que coûte une heure d'arrêt d'une presse ? Quel impact ces arrêts ont-ils eu sur les livraisons à vos clients automobiles ? »</td></tr>
<tr><td><strong>N – Need-payoff (bénéfice de la solution)</strong></td><td>Faire exprimer par le client la valeur d'une solution</td><td>« Si l'air était garanti tout l'été, qu'est-ce que cela changerait pour vous ? Que représenterait une baisse de 15 % de la consommation électrique de l'installation ? »</td></tr>
</table>
<p>Les questions d'implication sont souvent oubliées. Ce sont pourtant elles qui transforment un « petit problème technique » en enjeu économique. Les questions de bénéfice amènent le client à formuler lui-même l'argument que le vendeur utilisera plus tard.</p>

<h4>Exemple de séquence de questionnement</h4>
<blockquote>
<strong>Lucas</strong> : Comment se passe l'alimentation en air de vos presses aujourd'hui ?<br />
<strong>Claire</strong> : On a deux compresseurs de 30 kW de 2008. En temps normal ça tient, mais l'été c'est la galère.<br />
<strong>Lucas</strong> : La galère, c'est-à-dire ?<br />
<strong>Claire</strong> : L'an dernier, trois arrêts en juillet. Le local monte à plus de 40 °C, les machines se mettent en sécurité thermique.<br />
<strong>Lucas</strong> : Et quand cela arrive, quelles sont les conséquences sur la production ?<br />
<strong>Claire</strong> : Six presses sur huit s'arrêtent. Le plus long arrêt a duré cinq heures, on a mis la nuit à rattraper et on a livré un client en retard.<br />
<strong>Lucas</strong> : Avez-vous une idée du coût d'une heure d'arrêt ?<br />
<strong>Claire</strong> : Le contrôle de gestion parle d'environ 1 800 euros de l'heure, sans compter les rebuts au redémarrage.<br />
<strong>Lucas</strong> : Si l'air était garanti tout l'été, qu'est-ce que cela changerait pour vous et pour votre direction ?<br />
<strong>Claire</strong> : Honnêtement, je dormirais mieux. Et le directeur ne m'appellerait plus le dimanche.
</blockquote>
<p>En quelques questions, Lucas a obtenu un fait (trois arrêts), une cause probable (température du local), une conséquence chiffrée (environ 1 800 € par heure d'arrêt, soit environ 9 000 € pour l'arrêt de cinq heures) et une motivation personnelle (sécurité, confort).</p>

<blockquote><strong>À retenir</strong> : SPIN et l'entonnoir sont des démarches ; QQOQCCP est une grille de vérification. Les types de questions (ouvertes, fermées, alternatives) sont les outils utilisés à l'intérieur de ces démarches.</blockquote>
`,
    },
    {
      title: "2.3 – Identifier les motivations d'achat avec SONCAS(E)",
      content: `
<h3>Comprendre pourquoi le client achète</h3>
<p>Deux clients ayant le même besoin technique peuvent acheter pour des raisons très différentes. La grille <strong>SONCAS</strong>, complétée par un <strong>E</strong> pour Environnement (SONCASE), permet de classer les motivations d'achat de chaque interlocuteur. Elle sert ensuite à construire un argumentaire ciblé, en traduisant les caractéristiques de l'offre en bénéfices adaptés à chaque motivation.</p>

<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Motivation</th><th>Ce que recherche le client</th><th>Indices verbaux</th><th>Exemple chez PLO</th></tr>
<tr><td><strong>S – Sécurité</strong></td><td>Fiabilité, garantie, absence de risque, continuité</td><td>« Je ne veux plus de panne », « qu'est-ce qui se passe si… ? », demande de références</td><td>Claire : ne plus arrêter les presses l'été ; Olivier : ne plus mettre en péril les livraisons</td></tr>
<tr><td><strong>O – Orgueil</strong></td><td>Reconnaissance, image, statut, être le premier</td><td>« Nous sommes le leader… », valorisation de ses choix passés</td><td>Olivier BRUNEAU veut présenter un site exemplaire à ses clients automobiles lors des audits</td></tr>
<tr><td><strong>N – Nouveauté</strong></td><td>Innovation, technologie récente, modernité</td><td>« Quoi de neuf ? », intérêt pour la connectivité</td><td>Intérêt de Claire pour la télésurveillance et les alertes sur smartphone</td></tr>
<tr><td><strong>C – Confort</strong></td><td>Simplicité, gain de temps, tranquillité</td><td>« Je n'ai pas le temps », « je veux un seul interlocuteur »</td><td>Claire souhaite un contrat qui inclut les pièces d'usure et une astreinte</td></tr>
<tr><td><strong>A – Argent</strong></td><td>Prix, économies, rentabilité, conditions de paiement</td><td>« Combien ça coûte ? », « quel retour sur investissement ? »</td><td>Thierry LAMBERT : coût global et étalement ; Olivier : baisse de la facture d'électricité</td></tr>
<tr><td><strong>S – Sympathie</strong></td><td>Relation de confiance, affinité, proximité</td><td>Échanges personnels, fidélité à un fournisseur</td><td>Attachement de Claire au technicien du prestataire actuel, présent depuis dix ans</td></tr>
<tr><td><strong>E – Environnement</strong></td><td>Réduction de l'impact écologique, responsabilité sociétale</td><td>« Bilan carbone », « nos clients nous le demandent »</td><td>Exigence d'un donneur d'ordre de réduire les consommations d'énergie ; arrivée d'un responsable QHSE</td></tr>
</table>

<h4>Hiérarchiser les motivations par interlocuteur</h4>
<p>Chaque membre du centre de décision a en général une motivation dominante et une ou deux motivations secondaires. Les repérer permet d'adapter l'argumentaire : on ne parle pas à l'acheteur comme à la responsable maintenance.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Interlocuteur</th><th>Motivation dominante</th><th>Motivations secondaires</th><th>Conséquence pour la proposition</th></tr>
<tr><td>Claire NGUYEN</td><td>Sécurité</td><td>Confort, Nouveauté</td><td>Redondance, gestion de la chaleur du local, contrat avec astreinte, télésurveillance</td></tr>
<tr><td>Thierry LAMBERT</td><td>Argent</td><td>Sécurité (contractuelle)</td><td>Coût global sur 5 ans, conditions de paiement, garanties écrites, comparaison claire</td></tr>
<tr><td>Olivier BRUNEAU</td><td>Argent (rentabilité)</td><td>Sécurité, Environnement, Orgueil</td><td>Synthèse d'une page : risque de production évité, économies d'énergie, retour sur investissement, gains en kWh et en CO2</td></tr>
</table>

<h4>Comment détecter une motivation sans la demander directement</h4>
<p>On ne demande pas « êtes-vous plutôt sécurité ou argent ? ». Les motivations se déduisent des mots employés, des questions posées par le client, des sujets sur lesquels il s'attarde et de ses réactions. Quelques questions révélatrices :</p>
<ul>
<li>« Qu'est-ce qui vous ferait dire, dans un an, que ce projet est une réussite ? »</li>
<li>« Qu'est-ce qui vous a déçu chez vos fournisseurs précédents ? »</li>
<li>« Si vous deviez ne retenir qu'un critère, lequel serait-ce ? »</li>
<li>« Comment ce projet sera-t-il présenté à votre direction ? »</li>
</ul>

<h4>La motivation… et le frein</h4>
<p>À chaque motivation peut correspondre un frein. La sécurité peut freiner l'adoption d'une technologie nouvelle (« je préfère ce que je connais ») ; la sympathie envers le prestataire actuel peut freiner le changement ; l'argent peut faire rejeter une solution chère à l'achat mais économique sur la durée. Le technico-commercial note les freins avec autant de soin que les motivations, car ils annoncent les objections de la négociation (module 2).</p>

<blockquote><strong>À retenir</strong> : SONCAS(E) n'est pas une étiquette définitive collée sur une personne. C'est une grille d'observation qui aide à choisir les arguments, à valider au fil des échanges.</blockquote>
`,
    },
    {
      title: "2.4 – Réaliser le diagnostic technique de l'installation d'air comprimé",
      content: `
<h3>Un diagnostic à la portée du technico-commercial</h3>
<p>Le technico-commercial n'est pas un ingénieur énergie, mais il doit savoir <strong>observer, relever, poser les bonnes questions techniques et organiser les mesures</strong> avec le technicien. Chez HYDRALIS, Lucas MOREL réalise le relevé de premier niveau ; Karim BENALI, technicien SAV, installe les enregistreurs et réalise le test de fuites. Le diagnostic objective le besoin : il transforme des impressions (« ça consomme trop ») en données vérifiables que l'acheteur et le directeur général pourront croiser.</p>

<h4>Quelques notions indispensables</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Notion</th><th>Explication simple</th></tr>
<tr><td>Puissance (kW)</td><td>Puissance électrique du moteur du compresseur. PLO dispose de 2 × 30 kW, soit 60 kW installés.</td></tr>
<tr><td>Débit (m³/min)</td><td>Volume d'air produit par minute. Un compresseur de 30 kW produit de l'ordre de 5 m³/min à 7,5 bar ; la valeur exacte figure sur sa fiche technique.</td></tr>
<tr><td>Pression (bar)</td><td>Pression de l'air dans le réseau. Les machines ont besoin d'une pression minimale ; produire plus haut que nécessaire coûte de l'énergie.</td></tr>
<tr><td>Vitesse fixe</td><td>Le compresseur alterne des phases « en charge » (il produit) et « à vide » (il tourne sans produire mais consomme encore une part significative de sa puissance).</td></tr>
<tr><td>Vitesse variable</td><td>Le moteur adapte sa vitesse à la demande d'air : la consommation suit le besoin réel et la pression reste stable.</td></tr>
<tr><td>Sécheur frigorifique</td><td>Refroidit l'air pour condenser et évacuer l'eau ; évite la corrosion du réseau et les défauts sur les outillages.</td></tr>
<tr><td>Fuites</td><td>Air perdu par les raccords, flexibles, purgeurs, vannes. Elles sont silencieuses en atelier bruyant et coûtent en permanence, y compris la nuit et le week-end.</td></tr>
<tr><td>Récupération de chaleur</td><td>Une grande partie de l'énergie électrique absorbée par un compresseur se transforme en chaleur, qui peut être récupérée pour chauffer de l'eau ou des locaux.</td></tr>
</table>

<h4>Les relevés de la visite (premier niveau)</h4>
<p>Pendant la visite du local, Lucas utilise une check-list.</p>
<ul>
<li><strong>Plaques signalétiques</strong> : marque, modèle, année, puissance, pression maximale, débit nominal.</li>
<li><strong>Compteurs horaires</strong> : heures totales et heures en charge de chaque compresseur (le rapport donne une première idée du taux de charge).</li>
<li><strong>Traitement de l'air</strong> : présence, âge et état du sécheur, des filtres, des purgeurs ; traces d'eau ou d'huile aux points d'utilisation.</li>
<li><strong>Local</strong> : surface, ventilation, température relevée, exposition au soleil, encombrement, accès pour une livraison (largeur de porte, sol, manutention).</li>
<li><strong>Réseau</strong> : matériau (acier galvanisé, cuivre, aluminium), diamètre, longueur approximative, état, bouclage ou non, piquages.</li>
<li><strong>Électricité</strong> : puissance disponible au tableau, protections, place pour un nouvel équipement (à faire confirmer par l'électricien du site).</li>
<li><strong>Pression</strong> : réglage au départ et pression lue au point le plus éloigné.</li>
<li><strong>Usages</strong> : liste des ateliers et machines consommatrices, besoins particuliers (qualité d'air, pression spécifique).</li>
</ul>

<h4>Les mesures (second niveau, avec le technicien)</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Mesure</th><th>Méthode</th><th>Résultat chez PLO (données fictives)</th></tr>
<tr><td>Profil de consommation</td><td>Enregistreurs de puissance électrique et de pression posés pendant 7 jours consécutifs (semaine complète avec week-end)</td><td>Puissance électrique moyenne absorbée : 31 kW ; pointes à 58 kW en début de poste ; le second compresseur démarre surtout entre 6 h et 14 h</td></tr>
<tr><td>Temps à vide</td><td>Lecture des enregistrements</td><td>Les compresseurs tournent à vide environ 35 % de leur temps de fonctionnement</td></tr>
<tr><td>Test de fuites</td><td>Le dimanche, presses arrêtées, un seul compresseur en service : on mesure le temps en charge et le temps à vide sur plusieurs cycles</td><td>En moyenne 15 s en charge pour 45 s à vide</td></tr>
<tr><td>Pertes de charge</td><td>Comparaison de la pression au départ et au point le plus éloigné en pleine production</td><td>7,5 bar au départ, 6,1 bar à la presse n° 8, alors que les presses ont besoin de 6 bar</td></tr>
<tr><td>Température du local</td><td>Enregistreur de température</td><td>34 °C relevés en juin à 15 h ; 41 °C signalés par la maintenance en juillet</td></tr>
</table>

<h4>Exploiter les mesures : calculs simples</h4>
<p><strong>1. Taux de fuite.</strong> Lorsque aucune machine ne consomme, tout l'air produit sert à compenser les fuites. Le taux de fuite se calcule ainsi : temps en charge / (temps en charge + temps à vide) = 15 / (15 + 45) = 15 / 60 = <strong>25 %</strong>. Rapporté au débit nominal du compresseur (environ 5 m³/min), le débit de fuite est d'environ 5 × 0,25 = <strong>1,25 m³/min</strong>, perdus jour et nuit.</p>
<p><strong>2. Consommation annuelle.</strong> Les compresseurs fonctionnent environ 5 800 heures par an (trois équipes, cinq jours par semaine, et une partie des week-ends). Consommation estimée : 31 kW × 5 800 h = 179 800 kWh, arrondie à <strong>180 000 kWh par an</strong>. Avec l'hypothèse d'un prix de l'électricité de 0,18 € HT/kWh, le coût annuel de production d'air comprimé est d'environ 180 000 × 0,18 = <strong>32 400 € HT</strong>.</p>
<p><strong>3. Ordre de grandeur du coût des fuites.</strong> Si l'on considère qu'environ un quart de l'air produit est perdu, l'énergie correspondante représente un ordre de grandeur de 180 000 × 0,25 = 45 000 kWh, soit environ 8 100 € HT par an. Ce chiffre est une estimation : on ne supprime jamais toutes les fuites, et un objectif réaliste après campagne de réparation se situe plutôt sous 10 %.</p>
<p><strong>4. Surpression.</strong> La pression de départ (7,5 bar) est réglée haut pour compenser 1,4 bar de pertes dans un réseau ancien. Un ordre de grandeur couramment admis est qu'un bar de pression inutile augmente la consommation de l'ordre de 6 à 8 %. Un réseau bien dimensionné permettrait de produire à une pression plus basse.</p>
<p>Ces éléments permettront, au chapitre suivant, de construire la proposition : compresseur à vitesse variable, sécheur, réseau en aluminium, réparation des fuites, récupération de chaleur en option, avec une économie estimée entre 21 000 et 38 000 kWh par an selon les hypothèses retenues.</p>

<h4>Les contraintes de site à relever</h4>
<ul>
<li><strong>Continuité de production</strong> : trois équipes, 24 h sur 24 du lundi 5 h au samedi 5 h ; intervention possible le week-end ou pendant l'arrêt technique de deux semaines en août.</li>
<li><strong>Locaux</strong> : local compresseurs de 18 m², sous une toiture en bac acier exposée plein sud, ventilation naturelle insuffisante.</li>
<li><strong>Accès</strong> : porte de 1,20 m, sol béton, accès par l'allée des quais.</li>
<li><strong>Sécurité</strong> : plan de prévention avec l'entreprise extérieure, permis de feu si des travaux par point chaud sont nécessaires, consignation électrique.</li>
<li><strong>Bruit</strong> : le local jouxte un bureau de contrôle qualité.</li>
<li><strong>Usages thermiques</strong> : production d'eau chaude pour les vestiaires (environ 40 personnes par équipe), chauffage d'un magasin de matières premières : intéressant pour la récupération de chaleur.</li>
</ul>

<blockquote><strong>À retenir</strong> : le technico-commercial ne s'improvise pas expert. Il observe, mesure avec méthode, cite ses sources et présente ses calculs comme des estimations fondées sur des hypothèses explicites. En cas de doute technique, il s'appuie sur le technicien ou le bureau d'études de son entreprise.</blockquote>
`,
    },
    {
      title: "2.5 – Besoin exprimé, réel et latent ; critères, budget, délais et contraintes",
      content: `
<h3>Ne pas confondre la demande et le besoin</h3>
<p>Le client exprime souvent une <strong>solution</strong> (« il me faut un compresseur plus gros ») plutôt qu'un <strong>besoin</strong> (« je veux de l'air disponible en permanence, à la bonne pression, au coût le plus bas possible »). Le rôle du technico-commercial est de remonter de la demande au besoin, puis d'identifier ce que le client ne dit pas encore.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Niveau</th><th>Définition</th><th>Exemple chez PLO</th><th>Comment le faire émerger</th></tr>
<tr><td><strong>Besoin exprimé</strong></td><td>Ce que le client demande explicitement, avec ses mots</td><td>« Remplacer le compresseur qui tombe en panne l'été »</td><td>Écoute, reformulation</td></tr>
<tr><td><strong>Besoin réel</strong></td><td>Ce dont il a réellement besoin pour résoudre son problème</td><td>Garantir l'air aux presses en toute saison, à 6 bar minimum, en réduisant les coûts d'énergie : cela suppose aussi de traiter la chaleur du local, les fuites et le réseau</td><td>Questions « pourquoi ? », questions d'implication, diagnostic</td></tr>
<tr><td><strong>Besoin latent</strong></td><td>Besoin non formulé, parfois non conscient, qui apparaîtra plus tard ou que le vendeur peut révéler</td><td>Répondre à la demande de réduction carbone du donneur d'ordre ; suivre la consommation pour un futur audit énergétique ; valoriser la chaleur perdue ; anticiper l'extension prévue de l'atelier</td><td>Questions sur les projets, la stratégie, les contraintes futures ; connaissance du secteur</td></tr>
</table>
<p>Remplacer simplement un compresseur de 30 kW par un autre identique aurait répondu au besoin exprimé, mais pas au besoin réel : le nouveau compresseur serait tombé en sécurité thermique dans le même local surchauffé, et les fuites auraient continué à coûter. C'est cette différence qui crée la valeur d'une offre de solution.</p>

<h4>Rattacher chaque besoin à un enjeu de l'entreprise</h4>
<p>En B2B, les besoins se rattachent généralement à quelques grands enjeux : <strong>produire</strong> (continuité, capacité), <strong>réduire les coûts</strong> (énergie, maintenance, arrêts), <strong>maîtriser les risques</strong> (sécurité, qualité, conformité), <strong>se développer</strong> (extension, nouveaux marchés) et <strong>répondre aux attentes des parties prenantes</strong> (clients, salariés, environnement). Ce rattachement aide à s'adresser au décideur dans son propre langage.</p>

<h4>Les critères de choix et d'achat</h4>
<p>Les critères de choix sont les éléments sur lesquels le client comparera les offres. Il faut les connaître <strong>et les hiérarchiser</strong> avant de rédiger la proposition.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Critère</th><th>Pondération indiquée par PLO</th><th>Interlocuteur qui le porte</th></tr>
<tr><td>Fiabilité et continuité de l'alimentation en air</td><td>30 %</td><td>Claire NGUYEN, Olivier BRUNEAU</td></tr>
<tr><td>Coût global sur 5 ans (achat, énergie, maintenance)</td><td>25 %</td><td>Thierry LAMBERT, Olivier BRUNEAU</td></tr>
<tr><td>Économies d'énergie démontrées et suivies</td><td>20 %</td><td>Olivier BRUNEAU, futur responsable QHSE</td></tr>
<tr><td>Qualité du service (délai d'intervention, astreinte, pièces)</td><td>15 %</td><td>Claire NGUYEN</td></tr>
<tr><td>Délai et conditions de réalisation des travaux</td><td>10 %</td><td>Claire NGUYEN, responsable de production</td></tr>
</table>
<p>Questions utiles : « Sur quels critères allez-vous comparer les propositions ? », « Lequel est le plus important pour vous ? », « Qu'est-ce qui pourrait éliminer une offre d'emblée ? » (critère éliminatoire, par exemple l'absence d'astreinte).</p>

<h4>Le budget</h4>
<p>Le budget est souvent le sujet le plus délicat. Il faut pourtant l'aborder, sans brutalité, pour éviter de construire une offre hors de portée ou, à l'inverse, sous-dimensionnée.</p>
<ul>
<li>« Avez-vous déjà défini une enveloppe pour ce projet ? »</li>
<li>« Ce projet est-il inscrit au budget d'investissement de cette année ou de l'année prochaine ? »</li>
<li>« Préférez-vous un achat, une location financière ou un crédit-bail ? »</li>
<li>« À partir de quel délai de retour sur investissement votre direction considère-t-elle un projet comme intéressant ? »</li>
</ul>
<p>Chez PLO, Thierry LAMBERT indique une enveloppe « autour de 50 000 euros » pour l'investissement et un retour sur investissement attendu de moins de cinq ans. Lucas note l'information sans la commenter : il saura plus tard si l'option de récupération de chaleur entre dans l'enveloppe. Il demande aussi si des aides aux économies d'énergie peuvent être mobilisées, point qu'HYDRALIS vérifiera avant la proposition.</p>

<h4>Les délais</h4>
<p>Trois délais sont à distinguer : le <strong>délai de décision</strong> (comité de direction de PLO le 15 mai), le <strong>délai de réalisation souhaité</strong> (installation pendant l'arrêt technique d'août, avant la période chaude suivante) et le <strong>délai de remise de l'offre</strong> (au plus tard le 30 avril). Un projet sans échéance est un projet à risque de report : il faut en comprendre la raison.</p>

<h4>Les contraintes</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Type</th><th>Exemples chez PLO</th></tr>
<tr><td>Techniques</td><td>Pression minimale de 6 bar aux presses ; air sec ; local de 18 m² ; puissance électrique disponible à confirmer</td></tr>
<tr><td>Organisationnelles</td><td>Production continue ; intervention le week-end ou en août uniquement ; présence d'un technicien PLO lors des travaux</td></tr>
<tr><td>Financières</td><td>Enveloppe d'environ 50 000 € HT ; retour sur investissement de moins de 5 ans ; paiement selon les procédures de PLO</td></tr>
<tr><td>Réglementaires et sécurité</td><td>Plan de prévention, permis de feu le cas échéant, consignation ; équipements sous pression installés et entretenus selon la réglementation applicable</td></tr>
<tr><td>Humaines</td><td>Équipe maintenance réduite (4 techniciens) ; attachement au prestataire actuel ; arrivée d'un nouveau responsable QHSE</td></tr>
</table>

<h4>Le processus de décision et la concurrence</h4>
<p>Il reste à connaître la manière dont la décision sera prise : nombre de devis demandés (PLO consulte aussi AirTech Distribution et son prestataire actuel), forme attendue de l'offre, personnes présentes au comité, éventuelle soutenance orale. Ces informations orientent la stratégie de proposition et de négociation.</p>

<blockquote><strong>Conseil pour l'épreuve</strong> : dans votre proposition écrite, présentez un tableau « besoin identifié / réponse proposée / bénéfice pour le client ». Les évaluateurs vérifient que chaque élément de l'offre répond à un besoin établi et que les besoins latents ont été repérés.</blockquote>
`,
    },
    {
      title: "2.6 – Rédiger le compte rendu de découverte et le cahier des charges fonctionnel",
      content: `
<h3>Du compte rendu au cahier des charges</h3>
<p>Après l'entretien et les mesures, le technico-commercial produit deux documents complémentaires. Le <strong>compte rendu de découverte</strong> raconte ce qui a été dit et observé ; le <strong>cahier des charges fonctionnel</strong> traduit ces informations en exigences mesurables, indépendantes de toute solution technique. Ce second document sert de référence commune au client, au bureau d'études d'HYDRALIS et, plus tard, à la négociation.</p>

<h4>Le compte rendu de découverte</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Rubrique</th><th>Contenu attendu</th></tr>
<tr><td>En-tête</td><td>Client, date, lieu ou visioconférence, participants et fonctions, rédacteur</td></tr>
<tr><td>Contexte</td><td>Activité du client, origine de la demande, situation actuelle</td></tr>
<tr><td>Constats et mesures</td><td>Faits observés, résultats des mesures, incidents datés, coûts communiqués</td></tr>
<tr><td>Besoins</td><td>Besoin exprimé, besoins réels, besoins latents, hiérarchisés</td></tr>
<tr><td>Centre de décision</td><td>Rôles, motivations dominantes (usage interne uniquement : ne figure pas dans la version envoyée au client)</td></tr>
<tr><td>Critères, budget, délais, contraintes</td><td>Tels qu'exprimés par le client, avec pondération si connue</td></tr>
<tr><td>Points à confirmer</td><td>Informations manquantes et responsable de chaque vérification</td></tr>
<tr><td>Prochaines étapes</td><td>Actions, responsables, échéances</td></tr>
</table>
<p>Il existe en pratique deux versions : une <strong>version interne</strong> (complète, avec l'analyse SONCAS(E), la concurrence et la stratégie) enregistrée dans le CRM, et une <strong>version client</strong>, factuelle et courtoise, envoyée pour validation. On ne transmet jamais au client des appréciations du type « acheteur très orienté prix, à flatter ».</p>

<h4>Le cahier des charges fonctionnel (CdCF)</h4>
<p>Le CdCF exprime le besoin en termes de <strong>fonctions de service</strong> attendues, sans imposer de solution. Cette démarche, issue de l'analyse fonctionnelle (voir notamment la norme NF EN 16271 relative à l'expression fonctionnelle du besoin), laisse au fournisseur la liberté de proposer la meilleure réponse. Chaque fonction est caractérisée par :</p>
<ul>
<li>un <strong>critère d'appréciation</strong> : ce que l'on mesure (pression, disponibilité, consommation…) ;</li>
<li>un <strong>niveau</strong> : la valeur attendue (6 bar minimum, 99,5 % de disponibilité…) ;</li>
<li>une <strong>flexibilité</strong> : la marge de négociation sur ce niveau.</li>
</ul>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Classe de flexibilité</th><th>Signification</th></tr>
<tr><td>F0</td><td>Flexibilité nulle : niveau impératif</td></tr>
<tr><td>F1</td><td>Flexibilité faible : niveau peu négociable</td></tr>
<tr><td>F2</td><td>Flexibilité moyenne : niveau négociable</td></tr>
<tr><td>F3</td><td>Flexibilité forte : niveau très négociable</td></tr>
</table>
<p>On distingue les <strong>fonctions principales</strong> (raison d'être du projet) et les <strong>fonctions contraintes</strong> (limites imposées par l'environnement, la réglementation, le site).</p>

<h4>Extrait du cahier des charges fonctionnel PLO</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Fonction</th><th>Critère</th><th>Niveau</th><th>Flexibilité</th></tr>
<tr><td>FP1 – Fournir de l'air comprimé aux 8 presses et aux robots</td><td>Pression au point le plus éloigné</td><td>6 bar minimum en pleine production</td><td>F0</td></tr>
<tr><td>FP1</td><td>Débit disponible</td><td>Couvrir la pointe mesurée avec une réserve de 20 %</td><td>F1</td></tr>
<tr><td>FP2 – Garantir la continuité de l'alimentation</td><td>Disponibilité annuelle, y compris en été</td><td>Aucun arrêt de production lié à l'air ; redondance en cas de panne d'un compresseur</td><td>F0</td></tr>
<tr><td>FP3 – Réduire le coût énergétique de l'air</td><td>Consommation électrique annuelle</td><td>Baisse d'au moins 12 % par rapport à la référence mesurée (180 000 kWh/an)</td><td>F2</td></tr>
<tr><td>FP4 – Fournir un air sec</td><td>Absence d'eau liquide dans le réseau</td><td>Point de rosée compatible avec les outillages (à préciser avec la maintenance)</td><td>F1</td></tr>
<tr><td>FC1 – S'intégrer dans le local existant</td><td>Surface, accès</td><td>18 m², porte de 1,20 m ; température de fonctionnement maîtrisée en été</td><td>F1</td></tr>
<tr><td>FC2 – Être installé sans perturber la production</td><td>Période de travaux</td><td>Arrêt technique d'août ou week-ends ; coupure d'air totale inférieure à 8 heures</td><td>F0</td></tr>
<tr><td>FC3 – Permettre le suivi des performances</td><td>Données disponibles</td><td>Consommation, pression et alarmes consultables à distance</td><td>F2</td></tr>
<tr><td>FC4 – Respecter l'enveloppe budgétaire</td><td>Investissement et retour sur investissement</td><td>Environ 50 000 € HT, retour sur investissement inférieur à 5 ans</td><td>F2</td></tr>
<tr><td>FC5 – Assurer la maintenance</td><td>Délai d'intervention</td><td>Intervention sous 4 heures, pièces d'usure incluses</td><td>F1</td></tr>
<tr><td>FC6 – Valoriser l'énergie perdue (optionnel)</td><td>Chaleur récupérée</td><td>Préchauffage de l'eau des vestiaires</td><td>F3</td></tr>
</table>
<p>On remarque qu'aucune ligne n'impose « un compresseur de 37 kW à variation de vitesse » : c'est la réponse d'HYDRALIS, pas le besoin de PLO. Rédiger le besoin sous forme de solution empêcherait de comparer des approches différentes et fragiliserait la proposition si un concurrent démontrait une meilleure réponse.</p>

<h4>Valider le cahier des charges avec le client</h4>
<p>La validation transforme une interprétation du vendeur en <strong>référence partagée</strong>. Lucas envoie le compte rendu client et le CdCF par courriel à Claire NGUYEN, avec Thierry LAMBERT en copie, en demandant une confirmation ou des corrections avant une date précise. Il peut aussi organiser une courte visioconférence de validation de vingt minutes pour parcourir le tableau ligne par ligne.</p>
<blockquote>
<strong>Exemple de message</strong><br />
Objet : PLO – Synthèse de notre échange du 14 avril et cahier des charges à valider<br />
Madame, Monsieur,<br />
Merci pour votre accueil et pour le temps consacré à la visite de votre local compresseurs. Vous trouverez ci-joint la synthèse de nos échanges, les résultats des mesures réalisées du 6 au 13 avril et le cahier des charges fonctionnel qui servira de base à notre proposition. Pouvez-vous nous confirmer, d'ici le 22 avril, que ces éléments reflètent bien vos attentes, ou nous indiquer les points à corriger ? Les estimations de consommation reposent sur les hypothèses précisées en page 2, notamment un prix de l'électricité de 0,18 € HT/kWh.<br />
Nous vous remettrons notre proposition au plus tard le 30 avril.<br />
Bien cordialement,<br />
Lucas MOREL – HYDRALIS ÉQUIPEMENTS
</blockquote>

<blockquote><strong>À retenir</strong> : un cahier des charges validé protège les deux parties. Il limite les malentendus, sert de grille de lecture de l'offre et devient un appui précieux en négociation (« comme convenu dans le cahier des charges validé le 21 avril… »).</blockquote>
`,
    },
    {
      title: "2.7 – Quiz de fin de chapitre",
      content: `
<h3>Testez vos connaissances</h3>
<p><strong>1. Dans le centre de décision de PLO, quel rôle tient Thierry LAMBERT ?</strong><br />A. Utilisateur<br />B. Acheteur<br />C. Prescripteur<br />D. Influenceur</p>
<p><strong>2. « Que coûte une heure d'arrêt d'une presse ? » est, dans la méthode SPIN, une question :</strong><br />A. de situation<br />B. de problème<br />C. d'implication<br />D. de bénéfice</p>
<p><strong>3. Lors d'un test de fuites, le compresseur est en charge 15 s et à vide 45 s en moyenne. Le taux de fuite est de :</strong><br />A. 25 %<br />B. 33 %<br />C. 45 %<br />D. 75 %</p>
<p><strong>4. Le questionnement en entonnoir consiste à :</strong><br />A. poser uniquement des questions fermées<br />B. commencer par le budget<br />C. aller du particulier au général<br />D. aller du général au particulier, puis valider</p>
<p><strong>5. Lequel de ces exemples est un besoin latent chez PLO ?</strong><br />A. Remplacer le compresseur qui tombe en panne<br />B. Répondre à la future exigence de réduction carbone d'un donneur d'ordre<br />C. Obtenir un devis avant le 30 avril<br />D. Disposer de 6 bar aux presses</p>
<p><strong>6. Selon l'article 1112-1 du Code civil, le devoir d'information ne porte pas sur :</strong><br />A. les informations ayant un lien direct avec le contenu du contrat<br />B. les informations sur la qualité des parties<br />C. l'estimation de la valeur de la prestation<br />D. les contraintes techniques connues du vendeur</p>
<p><strong>7. Quelle question est une question alternative ?</strong><br />A. « Préférez-vous une intervention en août ou sur deux week-ends ? »<br />B. « Comment est organisée votre maintenance ? »<br />C. « Avez-vous un sécheur ? »<br />D. « C'est-à-dire ? »</p>
<p><strong>8. Claire NGUYEN déclare : « Je ne veux plus revivre juillet. » Quelle motivation SONCAS(E) domine ?</strong><br />A. Orgueil<br />B. Nouveauté<br />C. Argent<br />D. Sécurité</p>
<p><strong>9. Dans un cahier des charges fonctionnel, la flexibilité F0 signifie :</strong><br />A. niveau très négociable<br />B. niveau impératif<br />C. niveau négociable<br />D. fonction optionnelle</p>
<p><strong>10. Une reformulation efficace se termine par :</strong><br />A. une question de validation<br />B. la présentation du prix<br />C. un argument technique<br />D. une objection anticipée</p>
<p><strong>11. En visioconférence, le diagnostic technique de l'installation :</strong><br />A. est plus précis que sur site<br />B. est inutile si le client envoie des photos<br />C. ne remplace pas la visite et les mesures sur site<br />D. est interdit</p>
<p><strong>12. Selon l'article 1112 du Code civil, la rupture des négociations précontractuelles :</strong><br />A. est interdite après le premier rendez-vous<br />B. oblige à indemniser la marge perdue du contrat non conclu<br />C. nécessite l'accord des deux parties<br />D. est libre mais doit respecter la bonne foi</p>

<h4>Corrigé</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Le responsable achats consulte, compare et négocie : c'est l'acheteur. Le décideur est le directeur général.</td></tr>
<tr><td>2</td><td>C</td><td>Elle fait mesurer la conséquence d'un problème (les arrêts) : c'est une question d'implication.</td></tr>
<tr><td>3</td><td>A</td><td>15 / (15 + 45) = 15 / 60 = 0,25, soit 25 %.</td></tr>
<tr><td>4</td><td>D</td><td>On part de questions ouvertes larges pour se resserrer, puis on valide par des questions fermées.</td></tr>
<tr><td>5</td><td>B</td><td>Le client ne l'a pas formulé, mais il apparaîtra : c'est un besoin latent. A est exprimé, D est un besoin réel, C est un délai.</td></tr>
<tr><td>6</td><td>C</td><td>L'article 1112-1 exclut expressément l'estimation de la valeur de la prestation.</td></tr>
<tr><td>7</td><td>A</td><td>Elle propose un choix entre deux options. B est ouverte, C fermée, D une relance.</td></tr>
<tr><td>8</td><td>D</td><td>La crainte de la panne et le besoin de continuité relèvent de la sécurité.</td></tr>
<tr><td>9</td><td>B</td><td>F0 : flexibilité nulle, le niveau est impératif.</td></tr>
<tr><td>10</td><td>A</td><td>La validation (« c'est bien cela ? ») permet au client de confirmer ou de corriger.</td></tr>
<tr><td>11</td><td>C</td><td>La visio sert à qualifier le besoin ; les relevés et les mesures nécessitent une visite.</td></tr>
<tr><td>12</td><td>D</td><td>La rupture est libre mais doit être de bonne foi ; la réparation d'une faute ne compense pas les avantages attendus du contrat non conclu.</td></tr>
</table>
`,
    },
    {
      title: "2.8 – Cas pratique corrigé : du compte rendu brut au cahier des charges PLO",
      content: `
<h3>Contexte</h3>
<p>Rappel : HYDRALIS ÉQUIPEMENTS, PLASTIQUES DE L'OISE et toutes les personnes citées sont fictives. Le 14 avril, Lucas MOREL a mené une visioconférence de 50 minutes avec Thierry LAMBERT et Claire NGUYEN ; Olivier BRUNEAU les a rejoints les dix dernières minutes. Voici ses notes brutes, prises sans ordre.</p>
<blockquote>
– Claire : « 3 arrêts en juillet, le plus long 5 h, on a livré un client auto en retard. Je ne veux plus revivre ça. »<br />
– Claire : local à 41 °C l'été, compresseurs en sécurité thermique. Elle aimerait « voir la conso et les alarmes sur son téléphone ».<br />
– Claire : prestataire actuel « sympa, là depuis 10 ans », mais délais de 2 jours pour les pièces.<br />
– Thierry : « On veut d'abord un compresseur neuf, le reste on verra. » Enveloppe « autour de 50 k€ ». Il compare 3 offres (dont AirTech Distribution). « Je veux un coût global sur 5 ans, pas juste un prix d'achat. » Paiement : procédure interne, à préciser.<br />
– Mesures Karim : 25 % de fuites ; 180 000 kWh/an ; 7,5 bar au départ, 6,1 bar en bout de ligne.<br />
– Olivier : « Notre principal client nous demande un plan de réduction d'énergie d'ici 2 ans. » « Si on fait ce projet, je veux pouvoir le montrer aux auditeurs clients. » Retour sur investissement maxi 5 ans. Décision au comité du 15 mai.<br />
– Arrêt technique 2 semaines en août. Projet d'agrandissement de l'atelier (2 presses de plus) en 2028.<br />
– Nouveau responsable QHSE arrivé le mois dernier, « il aura son mot à dire ».
</blockquote>

<h3>Consigne</h3>
<ol>
<li>Distinguez le besoin exprimé, les besoins réels et les besoins latents de PLO.</li>
<li>Identifiez la motivation dominante SONCAS(E) de chaque interlocuteur, en citant l'indice correspondant.</li>
<li>Décrivez le centre de décision de PLO (rôles et personnes).</li>
<li>Rédigez un cahier des charges fonctionnel d'au moins six lignes (fonction, critère, niveau, flexibilité).</li>
<li>Citez deux informations manquantes à obtenir et expliquez pourquoi la validation écrite du cahier des charges est utile, notamment au regard du Code civil.</li>
</ol>

<h3>Corrigé</h3>
<h4>1. Les besoins</h4>
<ul>
<li><strong>Besoin exprimé</strong> : un compresseur neuf (Thierry).</li>
<li><strong>Besoins réels</strong> : continuité de l'air en toutes saisons (arrêts de juillet) ; maîtrise de la chaleur du local ; réduction des fuites (25 %) et de la surpression (1,4 bar de pertes) ; baisse de la facture d'énergie (180 000 kWh/an, soit environ 32 400 € HT à 0,18 € HT/kWh) ; maintenance plus réactive que 2 jours.</li>
<li><strong>Besoins latents</strong> : plan de réduction d'énergie exigé par le principal client ; capacité pour 2 presses supplémentaires en 2028 ; suivi à distance des performances ; valorisation de la chaleur ; démonstration aux auditeurs clients.</li>
</ul>
<p>Un compresseur neuf seul, dans un local à 41 °C et un réseau qui fuit, ne réglerait ni la panne estivale ni la facture.</p>

<h4>2. Motivations SONCAS(E)</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Interlocuteur</th><th>Motivation dominante</th><th>Indice</th><th>Secondaires</th></tr>
<tr><td>Claire NGUYEN</td><td>Sécurité</td><td>« Je ne veux plus revivre ça »</td><td>Nouveauté (téléphone), Confort (délais pièces), Sympathie (prestataire actuel : frein)</td></tr>
<tr><td>Thierry LAMBERT</td><td>Argent</td><td>« Coût global sur 5 ans », enveloppe, 3 offres</td><td>Sécurité contractuelle</td></tr>
<tr><td>Olivier BRUNEAU</td><td>Environnement</td><td>Plan de réduction d'énergie demandé par le client</td><td>Orgueil (« le montrer aux auditeurs »), Argent (ROI 5 ans)</td></tr>
</table>

<h4>3. Centre de décision</h4>
<p>Utilisatrice et prescriptrice : Claire NGUYEN. Acheteur : Thierry LAMBERT. Décideur et financeur : Olivier BRUNEAU (comité du 15 mai). Influenceurs : le nouveau responsable QHSE et le prestataire actuel (influence probablement défavorable). Action : proposer un échange avec le responsable QHSE avant la remise de l'offre.</p>

<h4>4. Cahier des charges fonctionnel (proposition de corrigé)</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Fonction</th><th>Critère</th><th>Niveau</th><th>Flexibilité</th></tr>
<tr><td>FP1 – Alimenter les presses en air</td><td>Pression en bout de ligne</td><td>6 bar minimum</td><td>F0</td></tr>
<tr><td>FP2 – Garantir la continuité</td><td>Arrêts liés à l'air</td><td>Zéro arrêt, y compris l'été ; redondance</td><td>F0</td></tr>
<tr><td>FP3 – Réduire la consommation</td><td>kWh/an par rapport à 180 000 kWh</td><td>Baisse d'au moins 12 %, mesurée</td><td>F2</td></tr>
<tr><td>FP4 – Anticiper l'extension</td><td>Capacité de débit</td><td>Absorber 2 presses de plus en 2028</td><td>F2</td></tr>
<tr><td>FC1 – Installation sans perturber la production</td><td>Période</td><td>Arrêt technique d'août</td><td>F1</td></tr>
<tr><td>FC2 – Suivi à distance</td><td>Données consultables</td><td>Consommation, pression, alarmes sur smartphone</td><td>F2</td></tr>
<tr><td>FC3 – Maintenance réactive</td><td>Délai d'intervention</td><td>4 heures maximum, pièces incluses</td><td>F1</td></tr>
<tr><td>FC4 – Budget</td><td>Investissement, retour sur investissement</td><td>Environ 50 000 € HT, ROI inférieur à 5 ans, coût global sur 5 ans présenté</td><td>F2</td></tr>
</table>

<h4>5. Informations manquantes et validation</h4>
<p>Exemples d'informations manquantes : la puissance électrique disponible dans le local ; le point de rosée requis ; les conditions et délais de paiement de PLO ; les critères de pondération du comité ; les attentes du responsable QHSE. La validation écrite crée une référence commune, évite les contestations de périmètre et prouve les informations transmises : selon l'article 1112-1 du Code civil, la partie qui soutient qu'une information lui était due doit le prouver, et celle qui la devait doit prouver qu'elle l'a fournie. Elle illustre enfin la bonne foi exigée par les articles 1104 et 1112, notamment en présentant les économies comme des estimations avec leurs hypothèses.</p>

<h3>Barème sur 20</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Points</th></tr>
<tr><td>1. Besoins exprimé, réels, latents</td><td>4</td></tr>
<tr><td>2. SONCAS(E) avec indices</td><td>4</td></tr>
<tr><td>3. Centre de décision</td><td>3</td></tr>
<tr><td>4. Cahier des charges fonctionnel</td><td>6</td></tr>
<tr><td>5. Informations manquantes et validation</td><td>3</td></tr>
<tr><td><strong>Total</strong></td><td><strong>20</strong></td></tr>
</table>

<h4>Ce que le formateur évaluera</h4>
<ul>
<li>La distinction rigoureuse entre demande et besoin, et l'exploitation des mesures chiffrées.</li>
<li>La justification de chaque motivation par un indice tiré des notes.</li>
<li>L'identification de tous les rôles, y compris les influenceurs et le frein lié au prestataire actuel.</li>
<li>Un cahier des charges exprimé en fonctions (et non en solutions), avec niveaux mesurables et flexibilités cohérentes.</li>
<li>L'exactitude des références juridiques et la clarté de la rédaction professionnelle.</li>
</ul>
`,
    },
  ],
};
