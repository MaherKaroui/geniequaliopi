import type { CourseChapter } from "../courseContent";

export const NTCB2_CHAPITRE_7: CourseChapter = {
  title: "Chapitre 7 – Module 3 : optimiser la gestion de la relation client et consolider l'expérience client (BC02-5)",
  description:
    "Ce chapitre traite la compétence BC02-5 « Optimiser la gestion de la relation client » : expérience et parcours client B2B, cycle de vie, usage rigoureux du CRM, segmentation, mesure de la satisfaction (NPS, CSAT, CES), fidélisation, traitement des réclamations, attrition et valeur vie client. Il intègre les règles de protection des données clients (RGPD, prospection entre professionnels, durées de conservation). Il prépare enfin le diaporama présenté lors du questionnement à partir de productions (30 minutes) de l'épreuve du bloc 2, à partir du fil rouge Hydralis Équipements.",
  sections: [
    {
      title: "7.1 – Relation client et expérience client : définitions et parcours client B2B",
      content: `
<h3>Pourquoi la relation client est une compétence à part entière du technico-commercial</h3>
<p>Signer une affaire n'est qu'une étape. Dans l'équipement industriel, la vente d'un compresseur ouvre une relation de dix à quinze ans : maintenance, pièces d'usure, extensions de réseau, renouvellement. Le chiffre d'affaires réalisé <strong>après</strong> la première vente dépasse souvent celui de la vente initiale. Le titre professionnel Négociateur technico-commercial l'exprime dans la compétence BC02-5 « Optimiser la gestion de la relation client » : le candidat doit savoir analyser la relation existante, mesurer la satisfaction, exploiter les outils de gestion de la relation client et proposer des actions d'amélioration argumentées.</p>
<blockquote><strong>Rappel du fil rouge.</strong> Toutes les entreprises et personnes citées dans ce chapitre sont <strong>fictives</strong> : HYDRALIS ÉQUIPEMENTS (SAS, Villepinte, 64 salariés, CA 14,2 M€, air comprimé industriel), Lucas MOREL (technico-commercial), Sandrine VIDAL (directrice commerciale), Karim BENALI (technicien SAV), et le client PLASTIQUES DE L'OISE (PLO, Creil) avec Thierry LAMBERT (achats), Claire NGUYEN (maintenance) et Olivier BRUNEAU (directeur général). Le concurrent AirTech Distribution est également fictif.</blockquote>

<h3>Définitions à maîtriser</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Notion</th><th>Définition opérationnelle</th><th>Exemple Hydralis</th></tr>
<tr><td>Relation client</td><td>Ensemble des interactions entre l'entreprise et ses clients, avant, pendant et après la vente, et la manière dont elles sont organisées et pilotées.</td><td>Visites de Lucas, appels au SAV, rapports de maintenance, factures, revues annuelles.</td></tr>
<tr><td>Expérience client</td><td>Perception globale que le client retire de l'ensemble de ces interactions : facilité, fiabilité, considération, émotion. C'est la relation <em>vue du côté du client</em>.</td><td>Claire NGUYEN juge Hydralis sur la rapidité de l'astreinte un samedi de juillet, pas sur la plaquette.</td></tr>
<tr><td>Gestion de la relation client (GRC, ou CRM en anglais)</td><td>Démarche et outils qui permettent de connaître les clients, d'historiser les échanges, de coordonner les équipes et de piloter les actions.</td><td>Logiciel CRM partagé par le commerce, le SAV et l'administration des ventes (ADV).</td></tr>
<tr><td>Satisfaction</td><td>Écart entre ce que le client attendait et ce qu'il a perçu. Elle se mesure à un instant donné.</td><td>Note CSAT après une intervention de Karim BENALI.</td></tr>
<tr><td>Fidélité</td><td>Comportement durable de rachat et de recommandation. Un client satisfait n'est pas forcément fidèle (il peut être attiré par un prix plus bas).</td><td>Renouvellement du contrat Sérénité, achat d'un deuxième sécheur.</td></tr>
</table>

<h3>Le parcours client B2B dans l'air comprimé</h3>
<p>Le parcours client décrit les étapes que traverse un client, de la prise de conscience d'un besoin jusqu'à la recommandation. En B2B, il est <strong>collectif</strong> : plusieurs personnes (acheteur, technicien, direction, comptabilité) vivent des étapes différentes. Le technico-commercial doit cartographier le parcours <em>de chaque rôle</em>.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Ce que vit le client</th><th>Points de contact Hydralis</th><th>Acteurs côté client</th></tr>
<tr><td>1. Prise de conscience</td><td>Pannes, facture d'électricité en hausse, bruit, fuites.</td><td>Article technique, salon, appel de prospection, recommandation d'un confrère.</td><td>Responsable maintenance</td></tr>
<tr><td>2. Recherche et diagnostic</td><td>Comparaison de fournisseurs, demande d'audit.</td><td>Site internet, audit énergétique, campagne de mesure des fuites.</td><td>Maintenance, achats</td></tr>
<tr><td>3. Évaluation des offres</td><td>Analyse des propositions, coût global, références.</td><td>Proposition écrite, soutenance, visite d'un site de référence.</td><td>Achats, direction générale</td></tr>
<tr><td>4. Décision et commande</td><td>Négociation, bon de commande, conditions générales.</td><td>Négociation, contrat, accusé de réception de commande.</td><td>Achats, direction</td></tr>
<tr><td>5. Livraison et mise en service</td><td>Arrêt de production à planifier, essais, formation des opérateurs.</td><td>Planning de chantier, équipe d'installation, procès-verbal de réception.</td><td>Maintenance, production</td></tr>
<tr><td>6. Usage et maintenance</td><td>Fonctionnement quotidien, alertes, visites préventives.</td><td>Hydralis Connect, contrat Sérénité, astreinte 4 h, rapports d'intervention.</td><td>Maintenance</td></tr>
<tr><td>7. Facturation et administration</td><td>Factures, échéances, litiges éventuels.</td><td>ADV, facture électronique, relances.</td><td>Comptabilité</td></tr>
<tr><td>8. Renouvellement et recommandation</td><td>Bilan, extension, témoignage.</td><td>Revue annuelle de compte, programme de références.</td><td>Direction, maintenance</td></tr>
</table>

<h3>Moments de vérité, points de contact et irritants</h3>
<p>Un <strong>point de contact</strong> est toute occasion où le client entre en relation avec l'entreprise (un appel, un courriel, une facture, la tenue du technicien, une alerte de télésurveillance). Un <strong>moment de vérité</strong> est un point de contact qui pèse de manière disproportionnée sur l'opinion du client : s'il est réussi, il crée de la confiance durable ; s'il est raté, il peut ruiner des années de relation. Un <strong>irritant</strong> est un défaut récurrent, souvent petit en apparence, qui agace le client et use la relation.</p>
<h4>Les moments de vérité typiques chez Hydralis</h4>
<ul>
<li><strong>La première panne après la mise en service</strong> : le client vérifie si les promesses de la vente sont tenues.</li>
<li><strong>L'appel d'astreinte un week-end</strong> : l'engagement « intervention sous 4 h » est-il réellement respecté ?</li>
<li><strong>La première facture</strong> : correspond-elle exactement au devis signé, sans frais inattendus ?</li>
<li><strong>Le changement d'interlocuteur</strong> : quand Lucas part en congé, le client est-il reconnu par le remplaçant ?</li>
<li><strong>L'échéance de renouvellement du contrat</strong> : est-elle anticipée par Hydralis ou découverte par le client ?</li>
</ul>
<h4>Exemples d'irritants relevés dans les verbatims fictifs d'Hydralis</h4>
<ul>
<li>« On ne sait jamais quand le technicien arrive : il faut rappeler trois fois. »</li>
<li>« Le rapport de visite arrive deux semaines après, en pièce jointe illisible. »</li>
<li>« Les pièces d'usure ne sont pas en stock, on attend dix jours. »</li>
<li>« La facture mentionne une référence de commande qui n'est pas la nôtre ; elle est bloquée par notre comptabilité. »</li>
<li>« Votre commercial nous rappelle pour vendre, jamais pour savoir si tout va bien. »</li>
</ul>
<blockquote><strong>À retenir.</strong> L'expérience client se joue souvent hors du service commercial : logistique, SAV, facturation. Le technico-commercial est le <em>chef d'orchestre</em> du compte : il ne fait pas tout, mais il détecte les irritants, les fait remonter et vérifie qu'ils sont traités.</blockquote>

<p><em>En classe virtuelle</em> : le formateur partage un tableau blanc collaboratif ; chaque stagiaire place un irritant vécu dans son expérience professionnelle sur la bonne étape du parcours, puis le groupe vote pour les trois irritants les plus coûteux.</p>
`,
    },
    {
      title: "7.2 – Le CRM : rôle, données utiles, qualité des données et usages",
      content: `
<h3>À quoi sert un CRM pour un technico-commercial</h3>
<p>Le CRM (Customer Relationship Management) est le logiciel qui centralise les informations sur les clients et les prospects et l'historique des interactions. Il ne sert pas à « faire du reporting pour la direction » : il sert d'abord au commercial lui-même à préparer ses rendez-vous, à ne rien oublier et à travailler en équipe avec le SAV et l'ADV. Les outils du marché (éditeurs de CRM généralistes ou spécialisés) proposent des fonctions comparables ; ce qui compte est l'usage discipliné.</p>
<ul>
<li><strong>Mémoire</strong> : tout ce qui a été dit, promis, envoyé et vendu est retrouvable, même si l'interlocuteur change.</li>
<li><strong>Coordination</strong> : le commercial voit les interventions SAV, le SAV voit les engagements commerciaux.</li>
<li><strong>Pilotage</strong> : suivi du portefeuille d'opportunités (pipeline), prévisions de ventes, plan de visites.</li>
<li><strong>Personnalisation</strong> : ciblage des campagnes selon le parc installé, le secteur, le statut.</li>
<li><strong>Mesure</strong> : indicateurs de satisfaction, de fidélité, d'activité.</li>
</ul>

<h3>Les objets principaux d'un CRM</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Objet</th><th>Contenu</th><th>Exemple pour PLO</th></tr>
<tr><td>Fiche compte (entreprise)</td><td>Raison sociale, SIRET, adresse, secteur (code NAF), effectif, CA, sites, statut du cycle de vie, segment, commercial responsable.</td><td>PLASTIQUES DE L'OISE, Creil (60), injection plastique, 110 salariés, 3 équipes, segment A, client nouveau.</td></tr>
<tr><td>Contacts</td><td>Nom, fonction, rôle dans la décision (décideur, prescripteur, utilisateur, payeur), coordonnées professionnelles, préférences de contact, base légale et opposition éventuelle à la prospection.</td><td>Thierry LAMBERT (achats, négociateur), Claire NGUYEN (maintenance, prescriptrice et utilisatrice), Olivier BRUNEAU (DG, décideur final).</td></tr>
<tr><td>Parc installé</td><td>Équipements, numéros de série, date de mise en service, contrats associés.</td><td>Compresseur 37 kW VV (2027), sécheur, réseau aluminium, 2 anciens compresseurs 30 kW déposés.</td></tr>
<tr><td>Historique (activités)</td><td>Rendez-vous, appels, courriels, comptes rendus, interventions SAV, réclamations.</td><td>Compte rendu de la négociation finale ; intervention d'astreinte du 14 juillet.</td></tr>
<tr><td>Opportunités</td><td>Affaires en cours : montant, étape, probabilité, date de clôture prévue, concurrents.</td><td>Récupération de chaleur 4 300 € HT, étape « proposition envoyée », probabilité 50 %.</td></tr>
<tr><td>Tâches et relances</td><td>Actions à faire, échéance, responsable.</td><td>« Envoyer rapport de consommation J+30 » à Karim BENALI.</td></tr>
<tr><td>Campagnes</td><td>Actions marketing ciblées (courriel, webinaire, invitation), listes et résultats.</td><td>Campagne « Bilan énergétique d'été » auprès des clients sans variation de vitesse.</td></tr>
<tr><td>Tickets SAV / réclamations</td><td>Motif, gravité, date d'ouverture, délai, statut, cause, action corrective.</td><td>Réclamation « retard de pièce d'usure » clôturée en 6 jours.</td></tr>
</table>

<h3>Quelles données sont utiles (et lesquelles ne le sont pas)</h3>
<p>Le principe de <strong>minimisation</strong> (RGPD, art. 5) impose de ne collecter que les données adéquates, pertinentes et limitées à ce qui est nécessaire. Dans la pratique, c'est aussi une règle d'efficacité : une fiche surchargée n'est jamais tenue à jour.</p>
<p><strong>Utiles</strong> : fonction, rôle dans la décision, coordonnées professionnelles, critères de choix exprimés, parc installé, historique, préférence de canal, opposition à la prospection. <strong>À proscrire</strong> : opinions, santé, situation familiale, commentaires subjectifs (« acheteur pénible »), informations sans lien avec la relation commerciale.</p>
<blockquote><strong>Attention.</strong> Les personnes concernées peuvent demander l'accès aux données qui les concernent. Un commentaire désobligeant écrit dans une fiche peut donc être lu par le client lui-même. Règle simple : n'écrivez dans le CRM que ce que vous accepteriez de montrer à l'interlocuteur.</blockquote>

<h3>La qualité des données : le vrai sujet</h3>
<p>Un CRM ne vaut que par la qualité de ses données. Les défauts les plus courants sont les doublons, les champs vides, les contacts partis, les opportunités « fantômes » jamais clôturées et les comptes rendus absents. Chez Hydralis, un audit interne fictif révèle que <strong>40 % des fiches comptes sont incomplètes</strong> (secteur, effectif, parc installé ou interlocuteur maintenance manquant).</p>
<h4>Les six dimensions de la qualité des données</h4>
<ol>
<li><strong>Complétude</strong> : les champs obligatoires sont-ils remplis ?</li>
<li><strong>Exactitude</strong> : les informations sont-elles justes (bon interlocuteur, bon numéro) ?</li>
<li><strong>Actualité</strong> : quand la fiche a-t-elle été mise à jour pour la dernière fois ?</li>
<li><strong>Unicité</strong> : n'y a-t-il pas deux fiches pour le même client ?</li>
<li><strong>Cohérence</strong> : le statut « client fidèle » est-il compatible avec l'absence d'achat depuis deux ans ?</li>
<li><strong>Conformité</strong> : la base légale, l'information et les oppositions sont-elles tracées ?</li>
</ol>
<h4>Plan d'amélioration de la qualité des données</h4>
<ul>
<li>Définir <strong>5 à 8 champs obligatoires</strong> par fiche compte (pas 40), bloquants à la création.</li>
<li>Nettoyer les doublons (fusion) et archiver les contacts partis.</li>
<li>Instaurer la règle du <strong>compte rendu sous 24 heures</strong> après chaque rendez-vous.</li>
<li>Faire de la qualité des fiches un point de la réunion commerciale hebdomadaire (indicateur : taux de fiches complètes par commercial).</li>
<li>Utiliser les visites préventives du SAV pour vérifier le parc installé et l'interlocuteur maintenance.</li>
</ul>
<p><strong>Calcul</strong> : Hydralis compte 412 clients actifs. 40 % de fiches incomplètes représentent 412 × 0,40 = 164,8, soit environ <strong>165 fiches</strong>. Si chaque fiche demande en moyenne 10 minutes de complément, l'effort total est de 165 × 10 = 1 650 minutes, soit 27,5 heures, à répartir entre les commerciaux et l'ADV sur un trimestre : un objectif réaliste.</p>

<h3>Automatisation et indicateurs</h3>
<p>Le CRM permet d'automatiser les tâches répétitives, à condition de rester sobre :</p>
<p>tâche de relance 90 jours avant l'échéance d'un contrat Sérénité, enquête CSAT 48 heures après chaque intervention, alerte au commercial en cas de note NPS de 0 à 6, passage en « client perdu » après 24 mois sans achat, tableau de bord hebdomadaire pour Sandrine VIDAL.</p>
<p><strong>Indicateurs suivis dans le CRM</strong> : activité (visites, comptes rendus saisis, revues annuelles), pipeline (montant pondéré, taux de transformation), satisfaction (NPS, CSAT, CES, délai de traitement des réclamations), fidélité (renouvellement, attrition, part du CA récurrent), qualité des données (taux de fiches complètes, doublons).</p>
<p><strong>Exemple de montant pondéré</strong> : trois opportunités ouvertes chez des clients fictifs : PLO récupération de chaleur 4 300 € à 50 %, Boulangerie industrielle de Mareuil sécheur 3 900 € à 70 %, Laboratoires Vexin Pharma compresseur 24 500 € à 30 %. Montant pondéré = 2 150 + 2 730 + 7 350 = <strong>12 230 € HT</strong>, pour un montant brut de 32 700 € HT.</p>
`,
    },
    {
      title: "7.3 – Segmenter le portefeuille : ABC, RFM, potentiel et plan de suivi par segment",
      content: `
<h3>Pourquoi segmenter</h3>
<p>Un technico-commercial dispose d'environ 200 jours de terrain par an. Il ne peut pas consacrer le même temps à un client qui achète 150 000 € par an et à un client qui achète 800 € de filtres. La segmentation permet d'<strong>allouer le temps et les moyens</strong> là où ils créent le plus de valeur, sans abandonner les petits comptes (qui peuvent être servis par des moyens plus économiques : téléphone, courriel, portail client).</p>

<h3>La segmentation ABC (loi de Pareto)</h3>
<p>On classe les clients par chiffre d'affaires (ou par marge) décroissant, on calcule le cumul, puis on découpe : classe A = clients réalisant environ 70 à 80 % du CA, classe B = 15 à 20 % suivants, classe C = le reste.</p>
<h4>Exemple chiffré Hydralis (données fictives)</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Classe</th><th>Nombre de clients</th><th>% des clients</th><th>CA (M€)</th><th>% du CA</th><th>CA moyen par client</th></tr>
<tr><td>A</td><td>62</td><td>15,0 %</td><td>10,22</td><td>72,0 %</td><td>164 839 €</td></tr>
<tr><td>B</td><td>124</td><td>30,1 %</td><td>2,84</td><td>20,0 %</td><td>22 903 €</td></tr>
<tr><td>C</td><td>226</td><td>54,9 %</td><td>1,14</td><td>8,0 %</td><td>5 044 €</td></tr>
<tr><td>Total</td><td>412</td><td>100 %</td><td>14,20</td><td>100 %</td><td>34 466 €</td></tr>
</table>
<p><strong>Vérification</strong> : 10,22 + 2,84 + 1,14 = 14,20 M€ ; 62 / 412 = 15,0 % ; 10,22 / 14,20 = 72,0 % ; 10 220 000 / 62 = 164 839 € (arrondi). 15 % des clients font 72 % du CA : perdre un seul client A équivaut à perdre environ 33 clients C (164 839 / 5 044 ≈ 32,7).</p>
<blockquote><strong>Limite de l'ABC.</strong> Elle regarde le passé. Un client C aujourd'hui peut être une ETI en croissance qui vient d'ouvrir une deuxième usine. C'est pourquoi on la croise avec le <em>potentiel</em>.</blockquote>

<h3>La segmentation RFM</h3>
<p>La méthode RFM note chaque client sur trois critères comportementaux :</p>
<ul>
<li><strong>R – Récence</strong> : date du dernier achat (plus elle est proche, meilleure est la note) ;</li>
<li><strong>F – Fréquence</strong> : nombre d'achats sur une période (par exemple 24 mois) ;</li>
<li><strong>M – Montant</strong> : chiffre d'affaires cumulé sur la même période.</li>
</ul>
<p>Chaque critère est noté de 1 à 3 (ou de 1 à 5). Un client « 333 » est un excellent client actif ; un client « 133 » était un gros client régulier mais n'a rien acheté récemment : c'est un client à risque prioritaire.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Note</th><th>Récence (dernier achat)</th><th>Fréquence (achats sur 24 mois)</th><th>Montant (CA sur 24 mois)</th></tr>
<tr><td>3</td><td>moins de 3 mois</td><td>6 et plus</td><td>plus de 50 000 €</td></tr>
<tr><td>2</td><td>3 à 12 mois</td><td>2 à 5</td><td>10 000 à 50 000 €</td></tr>
<tr><td>1</td><td>plus de 12 mois</td><td>1</td><td>moins de 10 000 €</td></tr>
</table>
<p><strong>Application</strong> : Laboratoires Vexin Pharma (dernier achat il y a 2 mois, 9 achats, 96 000 €) obtient 3-3-3 : client stratégique. Les Menuiseries Picardes (14 mois, 4 achats, 31 000 €) obtiennent 1-2-2 : client en voie de perte à reconquérir. PLO (1 mois, 3 achats, 58 300 € dont 46 400 € HT d'installation) obtient 3-2-3 : nouveau gros client à fidéliser.</p>

<h3>Le potentiel : la troisième dimension</h3>
<p>Le potentiel estime ce que le client <em>pourrait</em> acheter à Hydralis s'il lui confiait tous ses besoins en air comprimé. On le mesure par la puissance installée, le nombre de sites, l'âge du parc, les projets d'extension. La <strong>part de portefeuille</strong> (part du besoin du client réellement captée) = CA Hydralis / potentiel estimé.</p>
<p><strong>Exemple</strong> : Laboratoires Vexin Pharma dépense environ 140 000 € par an en air comprimé (équipements amortis, maintenance, pièces, énergie de production exclue) sur deux sites ; Hydralis réalise 48 000 € par an. Part de portefeuille = 48 000 / 140 000 = 34,3 %. Le second site est équipé par AirTech Distribution : c'est l'opportunité principale du compte.</p>

<p>En croisant valeur actuelle et potentiel, on obtient quatre familles : <strong>comptes stratégiques</strong> (développer et protéger), <strong>comptes à entretenir</strong> (fidéliser au moindre coût), <strong>comptes à conquérir</strong> (investir) et <strong>comptes à servir à distance</strong>.</p>
<h3>Plan de suivi par segment ABC chez Hydralis</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Segment</th><th>Fréquence de contact</th><th>Canal principal</th><th>Actions spécifiques</th><th>Mesure</th></tr>
<tr><td>A (62 clients)</td><td>Visite trimestrielle + revue annuelle de compte</td><td>Face à face, visioconférence</td><td>Plan de compte, interlocuteur direction, rapport Hydralis Connect mensuel, invitation aux journées techniques.</td><td>NPS annuel, taux de renouvellement, CA, part de portefeuille.</td></tr>
<tr><td>B (124 clients)</td><td>Visite semestrielle</td><td>Face à face, téléphone</td><td>Proposition systématique du contrat Sérénité, audit de fuites tous les deux ans.</td><td>Taux de passage sous contrat, CSAT.</td></tr>
<tr><td>C (226 clients)</td><td>Appel annuel + campagnes</td><td>Téléphone, courriel, portail</td><td>Offre « kit maintenance » packagée, relance automatique des pièces d'usure, détection des clients à potentiel.</td><td>Taux de réachat, CES.</td></tr>
</table>
<p><strong>Vérification de charge</strong> : 62 clients A × (4 visites + 1 revue) = 310 rendez-vous ; 124 clients B × 2 = 248 visites ; total 558 rendez-vous par an pour une équipe de 4 technico-commerciaux, soit environ 140 par commercial, compatible avec 3 rendez-vous par jour de terrain sur une cinquantaine de jours, le reste étant consacré à la prospection et aux affaires nouvelles.</p>
`,
    },
    {
      title: "7.4 – Mesurer la satisfaction : NPS, CSAT, CES, enquêtes et verbatims",
      content: `
<h3>Trois indicateurs complémentaires</h3>
<p>Aucun indicateur ne suffit seul. Les trois plus utilisés mesurent des choses différentes et s'emploient à des moments différents du parcours.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur</th><th>Question type</th><th>Échelle</th><th>Calcul</th><th>Ce qu'il mesure</th><th>Quand l'utiliser</th></tr>
<tr><td>NPS (Net Promoter Score)</td><td>« Quelle est la probabilité que vous recommandiez Hydralis à un confrère ? »</td><td>0 à 10</td><td>% de promoteurs (9-10) – % de détracteurs (0-6). Les passifs (7-8) ne comptent pas dans la différence mais comptent dans le total des réponses.</td><td>La fidélité et la propension à recommander : vision globale de la relation.</td><td>Une à deux fois par an, enquête « relationnelle ».</td></tr>
<tr><td>CSAT (Customer Satisfaction Score)</td><td>« Êtes-vous satisfait de l'intervention du technicien ? »</td><td>1 à 5 (ou 1 à 10)</td><td>Nombre de réponses 4 ou 5 / nombre total de réponses × 100.</td><td>La satisfaction sur une interaction précise.</td><td>Juste après un événement : intervention, livraison, mise en service.</td></tr>
<tr><td>CES (Customer Effort Score)</td><td>« Hydralis vous a-t-il facilité le traitement de votre demande ? » ou « Quel effort avez-vous dû fournir ? »</td><td>1 à 5 ou 1 à 7</td><td>Moyenne des notes, ou % de réponses « faible effort ».</td><td>La facilité : nombre d'appels, de relances, de démarches.</td><td>Après une demande au SAV, une réclamation, une commande de pièces.</td></tr>
</table>
<p>Le NPS peut varier de –100 (100 % de détracteurs) à +100 (100 % de promoteurs). Il s'exprime en points, pas en pourcentage.</p>

<h3>Calcul détaillé du NPS d'Hydralis</h3>
<p>L'enquête annuelle (fictive) a recueilli <strong>120 réponses</strong> : <strong>54 promoteurs</strong> (notes 9 et 10), <strong>40 passifs</strong> (notes 7 et 8) et <strong>26 détracteurs</strong> (notes 0 à 6).</p>
<ol>
<li>Contrôle : 54 + 40 + 26 = 120 réponses. Le total est cohérent.</li>
<li>Part des promoteurs : 54 / 120 = 0,45, soit <strong>45,0 %</strong>.</li>
<li>Part des passifs : 40 / 120 = 33,3 %.</li>
<li>Part des détracteurs : 26 / 120 = 0,2167, soit <strong>21,7 %</strong>.</li>
<li>NPS = 45,0 – 21,7 = <strong>+23,3, arrondi à +23</strong>.</li>
</ol>
<p><strong>Calcul rapide</strong> : NPS = (promoteurs – détracteurs) / total × 100 = (54 – 26) / 120 × 100 = 28 / 120 × 100 = 23,3.</p>
<h4>Interpréter et simuler</h4>
<ul>
<li>Un NPS positif signifie qu'il y a plus de promoteurs que de détracteurs. +23 est honorable mais montre qu'un client sur cinq est mécontent.</li>
<li>Il faut le comparer <strong>à lui-même dans le temps</strong> (année précédente) et, si possible, à un repère sectoriel ; les valeurs « normales » varient beaucoup selon les secteurs et les méthodes d'enquête : on évite de les présenter comme des normes.</li>
<li><strong>Simulation</strong> : si Hydralis transforme 10 détracteurs en passifs grâce à un meilleur respect des délais, le NPS devient (54 – 16) / 120 × 100 = 31,7, soit +32. Si en plus 8 passifs deviennent promoteurs : (62 – 16) / 120 × 100 = 38,3, soit +38.</li>
<li>Traiter les détracteurs fait souvent progresser le NPS plus vite que chercher de nouveaux promoteurs.</li>
</ul>

<h3>Calcul d'un CSAT et d'un CES</h3>
<p><strong>CSAT des interventions SAV</strong> sur un trimestre : 85 réponses ; 31 notes 5, 33 notes 4, 12 notes 3, 6 notes 2, 3 notes 1. Contrôle : 31 + 33 + 12 + 6 + 3 = 85. CSAT = (31 + 33) / 85 = 64 / 85 = <strong>75,3 %</strong> de clients satisfaits.</p>
<p><strong>CES des demandes de pièces</strong> (échelle 1 = très facile à 5 = très difficile) : 40 réponses ; 10 × 1, 12 × 2, 8 × 3, 6 × 4, 4 × 5. Total des points = 10 + 24 + 24 + 24 + 20 = 102. CES moyen = 102 / 40 = <strong>2,55</strong>. Part « faible effort » (notes 1 et 2) = 22 / 40 = 55 %. L'objectif fixé pourrait être de descendre sous 2,0 grâce à un portail de commande de pièces.</p>

<h3>Construire une enquête de satisfaction B2B</h3>
<ol>
<li><strong>Objectif et cible</strong> : fidélité globale ou SAV ? En B2B, interroger plusieurs rôles par compte (achats, maintenance, direction).</li>
<li><strong>5 à 8 questions</strong> : NPS, satisfaction par thème (réactivité, compétence, rapports, facturation), question ouverte « Quelle est la principale raison de votre note ? ».</li>
<li><strong>Mode</strong> : courriel avec lien ; téléphone pour les clients A. Informer sur l'usage des réponses.</li>
<li><strong>Analyse</strong> : indicateurs, tri par segment, codage des verbatims.</li>
<li><strong>Boucler la boucle</strong> : rappeler chaque détracteur sous 72 heures, remercier les promoteurs, communiquer les trois actions décidées.</li>
</ol>
<blockquote><strong>Erreur fréquente.</strong> Mesurer sans agir. Une enquête sans retour vers les clients dégrade la relation : le client a donné son temps et n'en voit aucun effet. Mieux vaut une enquête par an suivie d'actions visibles que quatre enquêtes sans suite.</blockquote>

<h3>Analyser les verbatims</h3>
<p>Les verbatims sont les commentaires libres des clients. Ils expliquent les notes. La méthode la plus simple consiste à les <strong>coder par thème</strong>, puis à compter les occurrences et le ton (positif ou négatif).</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Thème</th><th>Verbatims négatifs</th><th>Verbatims positifs</th><th>Exemple de verbatim</th></tr>
<tr><td>Délais d'intervention et de livraison</td><td>19</td><td>6</td><td>« Le technicien est excellent, mais on l'attend toujours. »</td></tr>
<tr><td>Compétence technique</td><td>3</td><td>27</td><td>« Karim connaît notre installation par cœur. »</td></tr>
<tr><td>Communication et information</td><td>11</td><td>5</td><td>« Pas de confirmation du créneau de visite. »</td></tr>
<tr><td>Facturation</td><td>7</td><td>1</td><td>« Factures sans notre numéro de commande. »</td></tr>
<tr><td>Économies d'énergie / Hydralis Connect</td><td>2</td><td>14</td><td>« Les rapports mensuels nous aident à justifier l'investissement. »</td></tr>
</table>
<p><strong>Lecture</strong> : la compétence technique est la force d'Hydralis (27 mentions positives) ; les délais sont la faiblesse principale (19 mentions négatives). C'est cohérent avec les réclamations (voir section 7.6). Le plan d'action doit donc viser en priorité les délais et la communication, tout en valorisant la compétence technique dans la communication commerciale.</p>
<p><em>En classe virtuelle</em> : les stagiaires reçoivent 30 verbatims fictifs dans un document partagé et les codent en sous-groupes (salles de répartition) ; la mise en commun compare les grilles de codage et montre l'importance de définitions précises des thèmes.</p>
`,
    },
    {
      title: "7.5 – Fidéliser : contrats, télésurveillance, revues de compte, références et ventes additionnelles",
      content: `
<h3>Pourquoi fidéliser coûte moins cher que conquérir</h3>
<p>Conquérir un nouveau client industriel demande des mois de prospection, d'audit et de négociation. Un client fidèle, lui, rachète sans appel d'offres complet, accepte plus facilement une montée en gamme et recommande. La fidélisation repose sur trois leviers : la <strong>qualité de service</strong> (tenir les promesses), le <strong>lien</strong> (contrat, service récurrent, relation personnelle) et la <strong>valeur prouvée</strong> (montrer régulièrement au client ce qu'il gagne).</p>

<h3>Levier 1 : le contrat de maintenance « Sérénité »</h3>
<p>Le contrat Sérénité (préventif 2 visites par an, pièces d'usure incluses, astreinte avec intervention sous 4 h) à 2 950 € HT par an sur 3 ans pour l'installation de PLO transforme une vente ponctuelle en relation récurrente.</p>
<ul>
<li><strong>Pour le client</strong> : budget maîtrisé, continuité de production, priorité d'intervention, traçabilité pour ses audits internes.</li>
<li><strong>Pour Hydralis</strong> : chiffre d'affaires récurrent (3 × 2 950 = 8 850 € HT sur la durée), présence régulière sur site, détection précoce des besoins.</li>
</ul>
<h4>Argumenter le contrat avec le coût d'un arrêt</h4>
<p>Exemple de raisonnement chiffré avec Claire NGUYEN (hypothèses à valider avec elle) : un arrêt de l'air comprimé immobilise 6 presses à injecter ; la marge perdue est estimée par PLO à 1 200 € par heure d'arrêt. Sans contrat, le délai d'intervention moyen constaté l'été dernier était de 18 heures ; avec l'astreinte 4 h, l'arrêt serait limité à environ 6 heures (4 h d'attente + 2 h de réparation). Gain par panne évitée de prolonger : (18 – 6) × 1 200 = 14 400 €. Une seule panne estivale « couvre » près de cinq années de contrat (14 400 / 2 950 ≈ 4,9).</p>
<h4>Piloter le renouvellement</h4>
<ul>
<li>Alerte CRM à J–90 de l'échéance ; rendez-vous de bilan à J–60 ; proposition de renouvellement à J–45.</li>
<li>Le bilan présente : visites réalisées, interventions d'astreinte et délais réels, pièces remplacées, économies mesurées.</li>
<li>Indicateur : <strong>taux de renouvellement</strong> = contrats renouvelés / contrats arrivés à échéance. Chez Hydralis, 9 % des contrats arrivés à échéance n'ont pas été renouvelés l'an dernier : le taux de renouvellement est donc de 91 %.</li>
</ul>

<h3>Levier 2 : la télésurveillance « Hydralis Connect »</h3>
<p>La télésurveillance collecte les données de fonctionnement (pression, température, heures de marche, consommation électrique, alarmes) et alerte en cas d'anomalie. C'est un puissant outil de fidélisation, car elle rend la valeur <strong>visible et mesurable</strong> chaque mois.</p>
<ul>
<li>Maintenance prédictive : intervention avant la panne (dérive de température, filtre colmaté).</li>
<li>Rapport mensuel de consommation : preuve des économies d'énergie promises lors de la vente.</li>
<li>Détection des fuites : un débit qui ne baisse pas la nuit, alors que la production est arrêtée, signale des fuites.</li>
<li>Opportunités commerciales : un compresseur qui tourne à pleine charge en permanence signale un besoin de capacité supplémentaire.</li>
</ul>
<p><strong>Exemple de preuve de valeur</strong> : l'économie estimée pour PLO se situe entre 21 000 et 38 000 kWh/an selon les hypothèses. Au prix retenu comme hypothèse de 0,18 € HT/kWh, cela représente entre 21 000 × 0,18 = 3 780 € et 38 000 × 0,18 = 6 840 € HT par an. Si Hydralis Connect mesure 30 000 kWh économisés sur les douze premiers mois, Lucas peut présenter un gain réel de 5 400 € HT, à l'intérieur de la fourchette annoncée : la promesse est tenue, la confiance se renforce.</p>
<blockquote><strong>Données de télésurveillance et RGPD.</strong> Les données techniques des machines ne sont en principe pas des données personnelles. Elles le deviennent si elles permettent d'identifier une personne (par exemple un identifiant d'opérateur). Le contrat doit préciser qui accède aux données et à quelles fins.</blockquote>

<h3>Levier 3 : visites et revues annuelles de compte</h3>
<p>La <strong>revue annuelle de compte</strong> est un rendez-vous structuré, préparé, avec les décideurs du client (et pas seulement l'interlocuteur habituel). Elle est réservée aux clients A et aux clients à fort potentiel.</p>
<h4>Ordre du jour type (1 h 30)</h4>
<ol>
<li>Bilan de l'année : disponibilité de l'installation, interventions, délais réels, consommation et économies (données Hydralis Connect).</li>
<li>Retour du client : satisfaction, irritants, attentes (on écoute avant de proposer).</li>
<li>Projets du client pour l'année à venir : extension, nouvelle ligne, objectifs énergétiques, audits.</li>
<li>Propositions d'Hydralis : améliorations, options (récupération de chaleur), formation des équipes.</li>
<li>Plan d'action commun, responsables, dates ; compte rendu envoyé sous 48 heures.</li>
</ol>
<blockquote><strong>Lucas MOREL</strong> (revue chez PLO, dialogue fictif) : « Hydralis Connect a mesuré 30 000 kWh de moins sur l'année. Vous avez eu deux retards de filtres, livrés en 9 et 11 jours au lieu de 5 : nous avons depuis constitué un stock dédié à vos références. Vous m'avez aussi parlé de chauffer l'atelier de stockage : souhaitez-vous que Karim mesure le potentiel de récupération de chaleur ? »</blockquote>

<h3>Levier 4 : le programme de références</h3>
<p>Un client promoteur peut devenir une <strong>référence</strong> (témoignage, étude de cas, visite de site par un prospect). Règles : accord écrit du client pour chaque usage, validation du texte par le client, rotation des références pour éviter la lassitude, remerciement concret (journée technique, priorité de formation).</p>

<h3>Levier 5 : ventes additionnelles et montée en gamme</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Type</th><th>Définition</th><th>Exemple Hydralis</th></tr>
<tr><td>Vente additionnelle (cross-selling)</td><td>Vendre un produit ou service complémentaire.</td><td>Ajouter la récupération de chaleur (4 300 € HT) ou Hydralis Connect à une installation existante.</td></tr>
<tr><td>Montée en gamme (up-selling)</td><td>Proposer une version supérieure.</td><td>Remplacer un compresseur à vitesse fixe par un modèle à variation de vitesse ; passer d'un contrat préventif simple au contrat Sérénité.</td></tr>
<tr><td>Extension</td><td>Équiper un autre site ou un autre atelier du même client.</td><td>Second site de Laboratoires Vexin Pharma.</td></tr>
</table>
<p><strong>Calcul de rentabilité pour la récupération de chaleur</strong> (hypothèses fictives à valider) : le compresseur 37 kW fonctionne 5 000 heures par an ; on suppose qu'on récupère en moyenne 25 kW thermiques utiles pendant 3 000 heures de besoin de chauffage, soit 75 000 kWh thermiques. Si cette chaleur remplace du gaz à 0,09 € HT/kWh (hypothèse), l'économie est de 75 000 × 0,09 = 6 750 € HT par an. Temps de retour : 4 300 / 6 750 = 0,64 an, soit environ 8 mois. L'argument est fort, à condition de présenter clairement les hypothèses.</p>
<blockquote><strong>Éthique.</strong> Une vente additionnelle doit répondre à un besoin réel du client. Proposer une option inutile détruit la confiance que le contrat et la télésurveillance ont construite. Le devoir d'information précontractuelle (Code civil, art. 1112-1) s'applique aussi aux ventes faites à des clients existants.</blockquote>
`,
    },
    {
      title: "7.6 – Traiter les réclamations et connaître les garanties",
      content: `
<h3>La réclamation : un risque et une opportunité</h3>
<p>Une réclamation est l'expression d'un mécontentement adressée à l'entreprise. Elle coûte du temps, mais elle est précieuse : le client qui réclame <em>donne encore une chance</em>. Le plus inquiétant est le client mécontent qui ne dit rien et part. Une réclamation bien traitée, rapidement et avec considération, peut renforcer la relation au-delà de son niveau initial.</p>

<h3>Méthode de traitement en sept étapes</h3>
<ol>
<li><strong>Accueillir</strong> : remercier le client de l'avoir signalé, écouter sans interrompre, ne pas se justifier d'emblée.</li>
<li><strong>Questionner</strong> : faits, dates, équipement, conséquences pour le client (QQOQCCP).</li>
<li><strong>Reformuler</strong> pour valider la compréhension et montrer l'écoute.</li>
<li><strong>Enregistrer</strong> dans le CRM : un ticket avec motif, gravité, date et heure, interlocuteur, responsable.</li>
<li><strong>Accuser réception</strong> par écrit avec un délai de réponse engagé.</li>
<li><strong>Analyser et résoudre</strong> : solution immédiate (dépannage, remplacement, avoir) puis cause racine (pourquoi est-ce arrivé ?) et action corrective pour éviter la répétition.</li>
<li><strong>Clôturer et vérifier</strong> : informer le client de la solution, vérifier sa satisfaction (CSAT ou CES), clôturer le ticket, capitaliser.</li>
</ol>

<h3>Délais et niveaux de gravité</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Gravité</th><th>Exemple</th><th>Accusé de réception</th><th>Réponse / solution</th></tr>
<tr><td>Critique</td><td>Arrêt de production lié à l'air comprimé.</td><td>Immédiat (téléphone)</td><td>Intervention sous 4 h pour les clients Sérénité ; information du commercial et de la direction.</td></tr>
<tr><td>Majeure</td><td>Retard de livraison de pièces, panne partielle, facture erronée bloquant le paiement.</td><td>Sous 24 h</td><td>Solution sous 5 jours ouvrés.</td></tr>
<tr><td>Mineure</td><td>Rapport de visite incomplet, erreur d'adresse.</td><td>Sous 48 h</td><td>Solution sous 10 jours ouvrés.</td></tr>
</table>
<p>Ces délais sont des engagements internes d'Hydralis (fictifs), à formaliser et à communiquer au client.</p>

<h3>Traçabilité</h3>
<p>Chaque ticket du CRM contient : numéro, date et heure, canal, compte, contact, équipement (numéro de série), description factuelle, motif codé, gravité, responsable, échéance, actions datées, coût éventuel (avoir), cause racine, action corrective, date de clôture et satisfaction après traitement.</p>
<h4>Analyser les réclamations d'Hydralis</h4>
<p>Sur l'année (données fictives), Hydralis a enregistré <strong>31 réclamations</strong>, dont <strong>18 portant sur les délais</strong> (intervention ou livraison de pièces), 6 sur la facturation, 4 sur la qualité d'intervention et 3 sur la communication. Contrôle : 18 + 6 + 4 + 3 = 31.</p>
<ul>
<li>Part des délais : 18 / 31 = <strong>58,1 %</strong>. C'est la cause dominante (règle de Pareto).</li>
<li>Délais + facturation : 24 / 31 = 77,4 % des réclamations avec deux causes seulement.</li>
<li>Rapporté aux 412 clients : 31 / 412 = 7,5 réclamations pour 100 clients.</li>
</ul>
<p>L'analyse des causes racines (méthode des « 5 pourquoi ») sur les 18 réclamations de délais fait apparaître : stock de pièces d'usure insuffisant, planification des techniciens sans priorisation des contrats, absence de confirmation des créneaux au client.</p>

<h3>Transformer une réclamation en opportunité</h3>
<p><strong>Cas fictif</strong> : en juillet, Claire NGUYEN (PLO) appelle un samedi : le nouveau sécheur déclenche une alarme de point de rosée. Karim BENALI intervient en 3 h 15 (engagement 4 h tenu), remplace un capteur défectueux. Le lundi, Lucas MOREL appelle Claire, s'excuse pour le désagrément, explique la cause (lot de capteurs défectueux chez le fabricant, rappel organisé sur tout le parc) et propose d'avancer la visite préventive pour vérifier l'ensemble. Lors de cette visite, Karim constate que le réseau de l'atelier ancien, non remplacé, présente encore des fuites : une opportunité d'extension du réseau aluminium naît de la réclamation.</p>
<blockquote><strong>À retenir.</strong> Une réclamation devient une opportunité quand : 1) elle est traitée plus vite que ce que le client attendait ; 2) le client comprend la cause et l'action corrective ; 3) le contact qui suit sert d'abord le client (vérification), et seulement ensuite le commerce.</blockquote>

<h3>Garanties : ce que le technico-commercial doit savoir</h3>
<h4>La garantie légale des vices cachés</h4>
<p>Selon l'article 1641 du Code civil, le vendeur est tenu de la garantie à raison des défauts cachés de la chose vendue qui la rendent impropre à l'usage auquel on la destine, ou qui diminuent tellement cet usage que l'acheteur ne l'aurait pas acquise, ou n'en aurait donné qu'un moindre prix, s'il les avait connus. Conditions : le défaut doit être <strong>caché</strong> (non apparent lors de la livraison pour un acheteur normalement attentif), <strong>antérieur</strong> à la vente et suffisamment <strong>grave</strong>. L'action doit être engagée dans un délai encadré par le Code civil, qui court à compter de la découverte du vice. Entre professionnels, les clauses limitant cette garantie sont possibles dans certaines conditions, mais elles sont appréciées strictement, notamment lorsque le vendeur est un professionnel de la même spécialité : le technico-commercial ne doit jamais promettre ou refuser une garantie au nom de l'entreprise sans validation par la direction ou le service juridique.</p>
<h4>La garantie contractuelle</h4>
<p>C'est l'engagement librement proposé par le vendeur (ou le fabricant) : par exemple, « compresseur garanti 2 ans pièces et main-d'œuvre, extension à 5 ans sous réserve de la souscription du contrat Sérénité ». Elle s'ajoute à la garantie légale et ne la remplace pas. Ses conditions (durée, exclusions, conditions d'entretien) doivent figurer par écrit dans les conditions générales de vente ou dans le contrat.</p>
<p><strong>Bonne pratique</strong> : accueillir la demande sans se prononcer sur la prise en charge, faire constater le défaut (rapport daté, photos, relevés Hydralis Connect), vérifier les conditions de garantie et l'entretien, transmettre au responsable habilité, répondre par écrit et, si Hydralis n'est pas responsable, proposer une solution commerciale plutôt qu'un refus sec.</p>
<p>Rappel : l'action en justice de droit commun entre commerçants se prescrit en principe par cinq ans (Code civil, art. 2224, à compter du jour où le titulaire du droit a connu ou aurait dû connaître les faits) ; la traçabilité des échanges dans le CRM est donc utile pendant plusieurs années.</p>
`,
    },
    {
      title: "7.7 – Protéger les données clients : RGPD, conservation, sécurité et prospection entre professionnels",
      content: `
<h3>Les données B2B sont aussi des données personnelles</h3>
<p>Le nom, le courriel professionnel nominatif ou la ligne directe de Thierry LAMBERT sont des données personnelles : le règlement (UE) 2016/679 (RGPD) s'applique au CRM d'Hydralis, qui en est le responsable de traitement. Une adresse générique (contact@…) ne désigne pas une personne.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Texte</th><th>Contenu</th><th>Application au CRM</th></tr>
<tr><td>RGPD, art. 5</td><td>Licéité, loyauté, transparence ; limitation des finalités ; minimisation ; exactitude ; limitation de la conservation ; intégrité et confidentialité ; responsabilité.</td><td>Champs utiles seulement, fiches à jour, purges régulières, accès par profil.</td></tr>
<tr><td>RGPD, art. 6</td><td>Un traitement doit reposer sur une base légale : consentement, contrat, obligation légale, intérêt légitime, etc.</td><td>Gestion des clients : exécution du contrat. Prospection B2B : en général l'intérêt légitime.</td></tr>
<tr><td>RGPD, art. 21</td><td>Droit d'opposition ; en matière de prospection, la personne peut s'y opposer à tout moment, sans motif.</td><td>Case « opposition prospection » respectée par toutes les campagnes ; lien de désinscription.</td></tr>
<tr><td>CPCE, art. L34-5</td><td>Encadre la prospection par courrier électronique.</td><td>Entre professionnels (doctrine CNIL) : possible sans consentement préalable si le message est en rapport avec la profession de la personne et si elle est informée et peut s'opposer.</td></tr>
</table>
<p><strong>Information des personnes</strong> : à la collecte (ou au premier contact si les données proviennent d'un fichier), indiquer l'identité d'Hydralis, les finalités, la base légale, les destinataires, la durée de conservation et les droits (accès, rectification, effacement, opposition), par exemple dans la signature des courriels et sur les formulaires.</p>
<h3>Durées de conservation (référentiel CNIL « gestion commerciale »)</h3>
<ul>
<li><strong>Clients</strong> : pendant la relation commerciale, puis jusqu'à 3 ans après la fin de celle-ci à des fins de prospection ;</li>
<li><strong>Prospects</strong> : 3 ans au plus à compter du dernier contact émanant du prospect (réponse à un courriel, demande de devis) ; un envoi d'Hydralis resté sans réponse ne relance pas le délai ;</li>
<li><strong>Pièces comptables</strong> (factures) : conservées au titre des obligations comptables (10 ans), en archive à accès restreint.</li>
</ul>
<h3>Sécurité</h3>
<p>Accès par profil (le SAV ne voit pas les marges), mots de passe robustes et double authentification, pas d'export sauvage sur clé USB ou messagerie personnelle, journalisation, contrat avec l'éditeur du CRM (sous-traitant) précisant la localisation et la sécurité des données. Une violation de données (ordinateur volé avec un export du fichier clients) doit être signalée immédiatement au responsable interne.</p>
<blockquote><strong>Conseil pour l'épreuve.</strong> Dans le diaporama, une diapositive « conformité » courte (base légale, opposition, durées, sécurité) montre au jury que vos actions CRM sont réalistes et légales.</blockquote>
`,
    },
    {
      title: "7.8 – Préparer le diaporama du questionnement à partir de productions (30 min)",
      content: `
<h3>Ce que prévoit l'épreuve</h3>
<p>Le questionnement à partir de productions dure <strong>30 minutes</strong> : le candidat présente un diaporama sur l'optimisation de la gestion de la relation client, puis échange avec le jury. Il ne s'agit pas d'un exposé théorique : le jury vérifie que vous savez <strong>analyser une situation réelle ou réaliste, mesurer, proposer et justifier</strong>. Prévoyez environ 10 à 12 minutes de présentation pour laisser place aux questions (respectez les consignes de la session).</p>
<h3>Structure conseillée en 11 diapositives</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>N°</th><th>Diapositive</th><th>Contenu</th></tr>
<tr><td>1</td><td>Titre</td><td>Sujet, nom du candidat, entreprise (fictive ou anonymisée).</td></tr>
<tr><td>2</td><td>Contexte</td><td>Entreprise, offre, portefeuille (412 clients, CA 14,2 M€), votre rôle.</td></tr>
<tr><td>3</td><td>Organisation actuelle de la relation client</td><td>Acteurs (commerce, SAV, ADV), outils (CRM, Hydralis Connect), processus.</td></tr>
<tr><td>4</td><td>Segmentation du portefeuille</td><td>Tableau ABC, plan de suivi par segment.</td></tr>
<tr><td>5</td><td>Mesure de la satisfaction</td><td>NPS +23 avec le calcul, CSAT, principaux verbatims.</td></tr>
<tr><td>6</td><td>Réclamations et attrition</td><td>31 réclamations (58 % délais), 9 % de contrats non renouvelés.</td></tr>
<tr><td>7</td><td>Diagnostic</td><td>Forces / faiblesses de la relation client, 3 priorités.</td></tr>
<tr><td>8</td><td>Plan d'actions</td><td>3 à 5 actions : responsable, échéance, coût, indicateur.</td></tr>
<tr><td>9</td><td>Gains attendus</td><td>Chiffrage prudent, hypothèses affichées.</td></tr>
<tr><td>10</td><td>Conformité et données</td><td>Qualité du CRM, RGPD, opposition, durées de conservation.</td></tr>
<tr><td>11</td><td>Conclusion et suivi</td><td>Tableau de bord, prochaines étapes, ouverture.</td></tr>
</table>
<h3>Conseils de présentation</h3>
<ul>
<li>Un message par diapositive, un titre qui l'énonce (« Les délais causent 58 % des réclamations »).</li>
<li>Peu de texte, des chiffres sourcés, un tableau ou un graphique lisible ; tous les calculs refaits et vérifiés.</li>
<li>Répéter à voix haute avec un chronomètre ; préparer une version imprimée en secours.</li>
<li>Regarder le jury, pas l'écran ; finir à l'heure.</li>
<li>Anonymiser les données réelles de votre entreprise ou annoncer clairement un cas fictif.</li>
</ul>
<h3>Questions probables du jury</h3>
<ul>
<li>« Comment avez-vous calculé votre NPS ? Que représente +23 ? »</li>
<li>« Pourquoi cette action en priorité ? Quel est son coût et qui la porte ? »</li>
<li>« Comment garantir que les commerciaux rempliront le CRM ? »</li>
<li>« Que faites-vous d'un client A détracteur ? »</li>
<li>« Avez-vous le droit d'envoyer cette campagne par courriel à ces contacts ? Combien de temps conservez-vous les prospects ? »</li>
<li>« Comment mesurerez-vous l'efficacité de votre plan dans six mois ? »</li>
</ul>
<p><strong>Répondre</strong> : écouter jusqu'au bout, reformuler si nécessaire, répondre court avec un chiffre ou un exemple, reconnaître une limite plutôt que d'improviser.</p>
`,
    },
    {
      title: "7.9 – Quiz de fin de chapitre",
      content: `
<p><strong>1.</strong> Un moment de vérité est :<br />A. la date de signature du contrat<br />B. un point de contact qui pèse fortement sur l'opinion du client<br />C. une enquête de satisfaction<br />D. un indicateur financier</p>
<p><strong>2.</strong> 120 réponses : 54 promoteurs, 40 passifs, 26 détracteurs. Le NPS est d'environ :<br />A. +45<br />B. +28<br />C. +23<br />D. +78</p>
<p><strong>3.</strong> Dans le calcul du NPS, les passifs (7-8) :<br />A. sont exclus du total des réponses<br />B. comptent dans le total mais ni en plus ni en moins<br />C. comptent comme promoteurs<br />D. comptent comme détracteurs</p>
<p><strong>4.</strong> Le CES mesure :<br />A. l'effort fourni par le client pour obtenir satisfaction<br />B. la marge par client<br />C. la recommandation<br />D. le taux de réclamation</p>
<p><strong>5.</strong> Dans une segmentation ABC, la classe A regroupe :<br />A. les clients les plus anciens<br />B. les clients les plus nombreux<br />C. le petit nombre de clients qui réalise la plus grande part du CA<br />D. les prospects chauds</p>
<p><strong>6.</strong> Le « R » de RFM signifie :<br />A. Rentabilité<br />B. Récence<br />C. Réclamation<br />D. Remise</p>
<p><strong>7.</strong> 400 clients au 1er janvier, 33 perdus dans l'année. Le taux d'attrition est de :<br />A. 3,3 %<br />B. 8,0 %<br />C. 8,25 %<br />D. 9,0 %</p>
<p><strong>8.</strong> Marge annuelle 3 600 €, attrition 9 % : la valeur vie client approchée est d'environ :<br />A. 3 600 €<br />B. 32 400 €<br />C. 40 000 €<br />D. 324 €</p>
<p><strong>9.</strong> L'article 1641 du Code civil concerne :<br />A. la clause pénale<br />B. la garantie des vices cachés<br />C. l'imprévision<br />D. la prescription</p>
<p><strong>10.</strong> Selon le référentiel CNIL « gestion commerciale », les données d'un prospect sont conservées au plus :<br />A. 1 an après la collecte<br />B. 3 ans après le dernier contact émanant du prospect<br />C. 5 ans après le dernier envoi d'Hydralis<br />D. sans limite</p>
<p><strong>11.</strong> Le droit d'opposition à la prospection prévu par l'article 21 du RGPD :<br />A. doit être motivé<br />B. ne s'applique pas en B2B<br />C. peut s'exercer à tout moment sans motif<br />D. n'existe que pour les courriers postaux</p>
<p><strong>12.</strong> Face à une réclamation, la première étape est :<br />A. proposer un avoir<br />B. accueillir et écouter sans se justifier<br />C. clôturer le ticket<br />D. transmettre au service juridique</p>
<h3>Corrigé</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Exemples : première panne, astreinte du week-end, première facture.</td></tr>
<tr><td>2</td><td>C</td><td>(54 – 26) / 120 × 100 = 23,3.</td></tr>
<tr><td>3</td><td>B</td><td>Ils figurent au dénominateur (120) mais pas dans la différence.</td></tr>
<tr><td>4</td><td>A</td><td>Customer Effort Score : facilité d'une démarche.</td></tr>
<tr><td>5</td><td>C</td><td>Chez Hydralis, 62 clients (15 %) font 72 % du CA.</td></tr>
<tr><td>6</td><td>B</td><td>Récence, Fréquence, Montant.</td></tr>
<tr><td>7</td><td>C</td><td>33 / 400 = 8,25 %.</td></tr>
<tr><td>8</td><td>C</td><td>Durée ≈ 1 / 0,09 ≈ 11,1 ans ; 3 600 × 11,1 ≈ 40 000 €.</td></tr>
<tr><td>9</td><td>B</td><td>Défaut caché, antérieur à la vente et rendant la chose impropre à l'usage.</td></tr>
<tr><td>10</td><td>B</td><td>Le délai court depuis le dernier contact venant du prospect.</td></tr>
<tr><td>11</td><td>C</td><td>En prospection, l'opposition est discrétionnaire, y compris pour un contact professionnel.</td></tr>
<tr><td>12</td><td>B</td><td>Accueillir, questionner, reformuler, puis traiter et tracer.</td></tr>
</table>
`,
    },
    {
      title: "7.10 – Cas pratique corrigé : diagnostic et plan d'optimisation de la relation client d'Hydralis",
      content: `
<h3>Contexte</h3>
<p>Sandrine VIDAL, directrice commerciale d'HYDRALIS ÉQUIPEMENTS (entreprise fictive), confie à Lucas MOREL un diagnostic de la relation client. Données fictives disponibles : <strong>412 clients actifs</strong>, dont <strong>62 clients A</strong> (72 % du CA de 14,2 M€) ; enquête annuelle de 120 réponses : 54 promoteurs, 40 passifs, 26 détracteurs, dont 9 détracteurs parmi les clients A ; <strong>31 réclamations</strong> dont <strong>18 sur les délais</strong> ; <strong>9 % de contrats Sérénité non renouvelés</strong> (18 sur 200, 2 950 € HT par contrat en moyenne) ; <strong>40 % de fiches CRM incomplètes</strong> ; verbatims : compétence technique saluée, délais et communication critiqués.</p>
<h3>Consigne</h3>
<ol>
<li>Calculez le NPS et la part des réclamations liées aux délais ; interprétez.</li>
<li>Évaluez le CA récurrent perdu par le non-renouvellement et le nombre de fiches à compléter.</li>
<li>Rédigez un diagnostic (2 forces, 3 faiblesses).</li>
<li>Proposez un plan de 4 actions chiffrées (responsable, échéance, indicateur).</li>
<li>Indiquez deux précautions RGPD pour la campagne de relance des clients.</li>
<li>Proposez le plan du diaporama de l'épreuve.</li>
</ol>
<h3>Corrigé</h3>
<p><strong>1.</strong> NPS = (54 – 26) / 120 × 100 = <strong>+23,3 ≈ +23</strong> : plus de promoteurs que de détracteurs, mais 21,7 % de détracteurs. 9 détracteurs parmi les clients A est préoccupant : à 164 839 € de CA moyen, ils représentent environ 1,48 M€ de CA exposé (9 × 164 839 = 1 483 551 €). Réclamations délais : 18 / 31 = <strong>58,1 %</strong>, cause dominante, cohérente avec les verbatims.</p>
<p><strong>2.</strong> 18 contrats non renouvelés × 2 950 € = <strong>53 100 € HT</strong> de CA récurrent perdu par an, sans compter les pièces et les futurs équipements. Fiches incomplètes : 412 × 0,40 ≈ <strong>165 fiches</strong>, environ 27,5 h de complément à 10 minutes par fiche.</p>
<p><strong>3.</strong> Forces : compétence technique reconnue ; télésurveillance Hydralis Connect qui prouve les économies. Faiblesses : délais d'intervention et de pièces ; communication (créneaux non confirmés, rapports tardifs) ; CRM peu fiable qui empêche de détecter les comptes à risque et de piloter les renouvellements.</p>
<p><strong>4.</strong></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Action</th><th>Responsable / échéance</th><th>Coût</th><th>Gain attendu (hypothèse)</th><th>Indicateur</th></tr>
<tr><td>Rappel des 26 détracteurs sous 72 h, visite des 9 clients A détracteurs</td><td>Lucas MOREL et commerciaux / 1 mois</td><td>≈ 25 h</td><td>NPS +30 l'an prochain</td><td>NPS, % de détracteurs rappelés</td></tr>
<tr><td>Stock dédié de pièces d'usure + confirmation automatique des créneaux</td><td>Responsable SAV / 3 mois</td><td>7 000 €/an de détention + 2 000 €</td><td>Réclamations délais de 18 à 9</td><td>Réclamations délais, délai moyen de pièces</td></tr>
<tr><td>Processus de renouvellement J–90 / J–60 / J–45 avec bilan Hydralis Connect</td><td>ADV et commerciaux / dès le trimestre</td><td>≈ 200 h</td><td>Non-renouvellement de 9 % à 5 % : 8 contrats × 2 950 € = 23 600 € HT/an</td><td>Taux de renouvellement</td></tr>
<tr><td>5 champs CRM obligatoires, campagne de complétion, indicateur hebdomadaire</td><td>Sandrine VIDAL / 6 mois</td><td>27,5 h + ½ journée de formation</td><td>90 % de fiches complètes</td><td>Taux de fiches complètes</td></tr>
</table>
<p><strong>5.</strong> Respecter les oppositions enregistrées et insérer un lien de désinscription (RGPD, art. 21) ; message en rapport avec la profession du destinataire et information claire sur l'émetteur et les droits (CPCE, L34-5 et doctrine CNIL) ; ne cibler que des données à jour, dans les durées de conservation.</p>
<p><strong>6.</strong> Diaporama en 11 diapositives (section 7.8) : titre ; contexte ; organisation ; segmentation ABC ; satisfaction (NPS +23 et calcul) ; réclamations et attrition ; diagnostic ; plan d'actions ; gains chiffrés ; conformité ; conclusion et tableau de bord.</p>
<h3>Barème sur 20</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Points</th></tr>
<tr><td>1. Calculs et interprétation</td><td>4</td></tr>
<tr><td>2. Chiffrages</td><td>3</td></tr>
<tr><td>3. Diagnostic</td><td>3</td></tr>
<tr><td>4. Plan d'actions chiffré</td><td>5</td></tr>
<tr><td>5. Précautions RGPD</td><td>2</td></tr>
<tr><td>6. Plan du diaporama</td><td>3</td></tr>
<tr><td>Total</td><td>20</td></tr>
</table>
<h3>Ce que le formateur évaluera</h3>
<ul>
<li>L'exactitude et la vérification des calculs (NPS, pourcentages, CA perdu).</li>
<li>Le lien entre les données, le diagnostic et les actions proposées.</li>
<li>Le réalisme des actions : responsable, échéance, coût, indicateur, hypothèses prudentes.</li>
<li>La prise en compte des règles de protection des données.</li>
<li>La clarté du plan de diaporama, conforme à l'épreuve de 30 minutes.</li>
</ul>
`,
    },
  ],
};
