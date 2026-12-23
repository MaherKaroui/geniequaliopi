import type { CourseChapter } from "../courseContent";

export const NTCB1_CHAPITRE3: CourseChapter = {
  title: "Chapitre 3 – Module 1 : concevoir et organiser un plan d'actions commerciales (BC01-2)",
  description: "Passer de la stratégie au plan d'actions : diagnostiquer son portefeuille, segmenter et cibler un secteur, estimer et prioriser le potentiel, fixer des objectifs SMART à l'aide de l'entonnoir inversé, choisir les actions et les canaux, construire le budget et le planning, organiser son secteur, ses tournées et son agenda, prévoir les indicateurs de suivi et présenter le plan dans un diaporama de 10 à 12 diapositives — production centrale de l'épreuve écrite du bloc 1.",
  sections: [
    { title: "3.1 – De la stratégie commerciale au plan d'actions commerciales", content: `
<h3>Trois niveaux à ne pas confondre</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Niveau</th><th>Question</th><th>Qui décide ?</th><th>Horizon</th><th>Exemple Valvéo (fictif)</th></tr>
<tr><td>Stratégie commerciale</td><td>Sur quels marchés, avec quelles offres, avec quel positionnement ?</td><td>Direction générale et commerciale</td><td>1 à 3 ans</td><td>Devenir le spécialiste régional du recyclage des eaux de process dans les IAA</td></tr>
<tr><td>Plan d'actions commerciales (PAC)</td><td>Quelles actions, pour quels objectifs chiffrés, avec quels moyens, quand ?</td><td>Responsable de secteur, validé par la direction commerciale</td><td>Trimestre à 1 an</td><td>Plan du T2 2027 de Léa ROUSSEL pour FiltraCompact sur la Drôme, l'Ardèche et le sud Isère</td></tr>
<tr><td>Organisation opérationnelle</td><td>Que fais-je cette semaine, aujourd'hui ?</td><td>Le commercial</td><td>Semaine, jour</td><td>Deux sessions d'appels de 2 heures le lundi et le mardi matin</td></tr>
</table>
<p>Le technico-commercial n'écrit pas la stratégie de l'entreprise, mais il la <strong>décline</strong> sur son secteur dans un plan d'actions. C'est ce que vise la compétence BC01-2 « Concevoir et organiser un plan d'actions commerciales ».</p>
<h3>Qu'est-ce qu'un bon plan d'actions commerciales ?</h3>
<p>Un PAC est un document court et opérationnel qui répond à sept questions :</p>
<ol>
  <li><strong>Pourquoi ?</strong> Le contexte et les enjeux, tirés du diagnostic et de la SWOT.</li>
  <li><strong>Pour qui ?</strong> La cible (segments prioritaires).</li>
  <li><strong>Pour obtenir quoi ?</strong> Des objectifs chiffrés et datés (SMART).</li>
  <li><strong>Comment ?</strong> Les actions et les canaux.</li>
  <li><strong>Avec quels moyens ?</strong> Le budget, les outils, les supports, le temps.</li>
  <li><strong>Quand et qui ?</strong> Le planning et les responsables.</li>
  <li><strong>Comment saura-t-on si cela marche ?</strong> Les indicateurs de suivi.</li>
</ol>
<blockquote><strong>À retenir.</strong> Un plan d'actions qui ne contient ni chiffres, ni dates, ni budget n'est pas un plan : c'est une liste d'intentions. Le jury du bloc 1 attend des choix argumentés et chiffrés.</blockquote>
<h3>La démarche en huit étapes</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Contenu</th><th>Section</th></tr>
<tr><td>1</td><td>Diagnostic de départ : portefeuille, secteur, SWOT</td><td>3.2</td></tr>
<tr><td>2</td><td>Segmentation et ciblage</td><td>3.3</td></tr>
<tr><td>3</td><td>Estimation du potentiel et priorisation</td><td>3.4</td></tr>
<tr><td>4</td><td>Objectifs SMART et entonnoir inversé</td><td>3.5</td></tr>
<tr><td>5</td><td>Choix des actions et des canaux</td><td>3.6</td></tr>
<tr><td>6</td><td>Budget et rentabilité prévisionnelle</td><td>3.7</td></tr>
<tr><td>7</td><td>Planning et organisation du secteur</td><td>3.8 et 3.9</td></tr>
<tr><td>8</td><td>Indicateurs de suivi et présentation (diaporama)</td><td>3.10 et 3.11</td></tr>
</table>
` },
    { title: "3.2 – Le diagnostic de départ : portefeuille, analyse ABC et taux de pénétration", content: `
<h3>Analyser son portefeuille clients</h3>
<p>Avant de chercher de nouveaux clients, on regarde ceux qu'on a. Le portefeuille dit beaucoup : quels types de clients achètent, combien ils pèsent, lesquels sont en baisse, lesquels pourraient acheter davantage. Il fournit aussi les <strong>références</strong> qui rassureront les prospects.</p>
<h3>L'analyse ABC (loi de Pareto)</h3>
<p>L'analyse ABC classe les clients par chiffre d'affaires décroissant et calcule le pourcentage cumulé. On observe souvent qu'une minorité de clients fait la majorité du chiffre d'affaires (le principe dit « 20/80 » de Pareto n'est qu'un ordre de grandeur, pas une loi exacte).</p>
<ul>
  <li><strong>Classe A</strong> : les clients qui font environ 70 à 80 % du chiffre d'affaires (souvent 15 à 20 % des clients) — à fidéliser en priorité, visites fréquentes.</li>
  <li><strong>Classe B</strong> : les clients suivants, jusqu'à environ 90 à 95 % du CA — à développer.</li>
  <li><strong>Classe C</strong> : les nombreux petits clients — à suivre à distance, par téléphone ou e-mail.</li>
</ul>
<p>Exemple fictif : les 22 clients actifs de Valvéo sur le secteur représentent 690 000 € HT de chiffre d'affaires annuel.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Rang</th><th>Client (fictif)</th><th>CA annuel HT</th><th>% du CA</th><th>% cumulé</th><th>Classe</th></tr>
<tr><td>1</td><td>Conserverie du Tricastin</td><td>148 000 €</td><td>21,4 %</td><td>21,4 %</td><td>A</td></tr>
<tr><td>2</td><td>Laiterie de la Galaure</td><td>121 000 €</td><td>17,5 %</td><td>38,9 %</td><td>A</td></tr>
<tr><td>3</td><td>Brasserie des Deux Rives</td><td>96 000 €</td><td>13,9 %</td><td>52,8 %</td><td>A</td></tr>
<tr><td>4</td><td>Fromagerie du Royans</td><td>82 000 €</td><td>11,9 %</td><td>64,7 %</td><td>A</td></tr>
<tr><td>5</td><td>Plats cuisinés de l'Isère du Sud</td><td>58 000 €</td><td>8,4 %</td><td>73,1 %</td><td>A</td></tr>
<tr><td>6 à 10</td><td>5 clients</td><td>121 000 €</td><td>17,5 %</td><td>90,6 %</td><td>B</td></tr>
<tr><td>11 à 22</td><td>12 clients</td><td>64 000 €</td><td>9,4 %</td><td>100 %</td><td>C</td></tr>
</table>
<p><strong>Lecture</strong> : 5 clients (23 % des clients) font 73 % du chiffre d'affaires. Leur profil (conserveries, laiteries, brasserie et fromagerie de plus de 50 salariés) indique où chercher des prospects qui leur ressemblent : c'est la logique du « client idéal ».</p>
<h3>Le taux de pénétration et les anciens clients</h3>
<p>Le taux de pénétration rapporte le nombre de clients au nombre d'entreprises cibles : 22 / 310 = 7 %. Il se calcule aussi par segment, ce qui révèle les segments sous-exploités :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Segment (fictif)</th><th>Établissements</th><th>Clients</th><th>Pénétration</th></tr>
<tr><td>Laitier et fromager</td><td>64</td><td>7</td><td>10,9 %</td></tr>
<tr><td>Conserveries et plats cuisinés</td><td>48</td><td>6</td><td>12,5 %</td></tr>
<tr><td>Boissons (jus, brasseries, vins)</td><td>58</td><td>4</td><td>6,9 %</td></tr>
<tr><td>Salaisons et viandes</td><td>52</td><td>2</td><td>3,8 %</td></tr>
<tr><td>Biscuiterie, boulangerie industrielle</td><td>46</td><td>2</td><td>4,3 %</td></tr>
<tr><td>Autres</td><td>42</td><td>1</td><td>2,4 %</td></tr>
<tr><td><strong>Total</strong></td><td><strong>310</strong></td><td><strong>22</strong></td><td><strong>7,1 %</strong></td></tr>
</table>
<p>Les <strong>anciens clients</strong> (9 sur le secteur, sans commande depuis plus de deux ans) sont un gisement prioritaire : ils connaissent l'entreprise, et la cause de leur départ (prix, insatisfaction, déménagement, changement d'interlocuteur) est une information précieuse.</p>
<blockquote><strong>Erreur fréquente.</strong> Construire un plan de prospection sans regarder le portefeuille existant. On perd alors des opportunités faciles (réactivation, recommandation, ventes additionnelles) et des références utiles.</blockquote>
` },
    { title: "3.3 – Segmenter et cibler un secteur B2B", content: `
<h3>Segmenter : découper le marché en groupes homogènes</h3>
<p>Segmenter consiste à découper le marché en groupes d'entreprises qui ont des besoins, des comportements d'achat ou un potentiel comparables, afin de leur adresser des actions et des messages adaptés. Un bon segment est <strong>homogène</strong> (les entreprises se ressemblent), <strong>mesurable</strong> (on peut les compter), <strong>accessible</strong> (on peut les atteindre) et <strong>suffisamment important</strong> (le potentiel justifie l'effort).</p>
<h3>Les critères de segmentation en B2B</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Famille de critères</th><th>Exemples</th><th>Application FiltraCompact (fictive)</th></tr>
<tr><td>Critères d'identification</td><td>Activité (code d'activité), taille (effectif, CA), localisation, statut (privé, public)</td><td>Filière laitière, conserverie, boissons… ; plus ou moins de 20 salariés</td></tr>
<tr><td>Critères liés au besoin</td><td>Intensité du besoin, contraintes réglementaires, équipement actuel et son âge</td><td>Volume d'eau de lavage, rejets à traiter, installations de plus de 10 ans</td></tr>
<tr><td>Critères de comportement d'achat</td><td>Centralisation des achats, procédure (appel d'offres), fidélité au fournisseur actuel</td><td>Site indépendant ou appartenant à un groupe qui achète au niveau national</td></tr>
<tr><td>Critères de relation</td><td>Client, ancien client, prospect déjà contacté, inconnu</td><td>22 clients, 9 anciens clients, prospects</td></tr>
<tr><td>Critères d'accessibilité</td><td>Distance, interlocuteur connu, présence d'un prescripteur</td><td>Temps de trajet depuis Saint-Priest ou Valence</td></tr>
</table>
<h3>Cibler : choisir les segments prioritaires</h3>
<p>Le ciblage consiste à choisir, parmi les segments, ceux sur lesquels concentrer l'effort pendant la période du plan. On ne peut pas tout prospecter en même temps : le temps du commercial est la ressource la plus rare.</p>
<p>Pour FiltraCompact, Léa ROUSSEL retient :</p>
<ul>
  <li><strong>Cible prioritaire</strong> : établissements de plus de 20 salariés des filières laitière et fromagère, conserverie et boissons, gros consommateurs d'eau de lavage : 92 établissements (fictif).</li>
  <li><strong>Cible secondaire</strong> : les autres filières de plus de 20 salariés, abordées par e-mail et réseau social, et les 9 anciens clients (réactivation).</li>
  <li><strong>Hors cible pour ce trimestre</strong> : établissements de moins de 20 salariés, dont la capacité d'investissement est plus faible ; ils seront traités plus tard ou par un canal à faible coût.</li>
</ul>
<h3>Le persona acheteur et le centre d'achat</h3>
<p>Une fois la cible choisie, on décrit les personnes à convaincre. Un <strong>persona</strong> est un portrait type (fictif) d'un interlocuteur clé : fonction, missions, préoccupations, critères de décision, objections probables, canaux préférés.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Persona (fictif)</th><th>Préoccupations</th><th>Ce qui l'intéresse dans FiltraCompact</th><th>Canal privilégié</th></tr>
<tr><td>Responsable de production, laiterie de 80 salariés</td><td>Continuité de production, temps de nettoyage, sécurité alimentaire</td><td>Fiabilité, installation sans arrêt prolongé, SAV réactif</td><td>Téléphone tôt le matin, visite sur site</td></tr>
<tr><td>Responsable qualité, sécurité, environnement</td><td>Conformité, rejets, indicateurs environnementaux</td><td>Réduction de la consommation d'eau, traçabilité, conditions d'hygiène</td><td>E-mail avec documentation, webinaire</td></tr>
<tr><td>Directeur de site</td><td>Coûts, investissements, image</td><td>Retour sur investissement, économies, image auprès des clients distributeurs</td><td>Rendez-vous court, synthèse chiffrée</td></tr>
<tr><td>Responsable maintenance</td><td>Pannes, pièces, charge de travail</td><td>Simplicité d'entretien, contrat de maintenance</td><td>Démonstration, échange technique</td></tr>
</table>
<blockquote><strong>À retenir.</strong> En B2B, on cible des entreprises, mais on parle à des personnes. Le plan d'actions doit prévoir quels interlocuteurs contacter en premier (souvent l'utilisateur ou le prescripteur technique) et comment atteindre ensuite le décideur.</blockquote>
` },
    { title: "3.4 – Estimer le potentiel et prioriser les cibles", content: `
<h3>Estimer le potentiel d'un compte</h3>
<p>Le <strong>potentiel</strong> d'un prospect est le chiffre d'affaires qu'il pourrait représenter s'il devenait client. Pour FiltraCompact, il dépend du nombre de lignes de lavage, du volume d'eau utilisé et des besoins de maintenance. On l'estime à partir d'informations simples (effectif, activité, nombre de lignes connues) et on l'affine lors de la découverte.</p>
<p>Exemple fictif d'estimation : une laiterie de 80 salariés avec deux lignes de conditionnement peut représenter 2 unités FiltraCompact (37 000 € HT) et 2 contrats de maintenance (3 800 € HT par an) ; une biscuiterie de 25 salariés, plutôt une unité et un contrat.</p>
<h3>La matrice potentiel × accessibilité</h3>
<p>Pour prioriser, on croise le <strong>potentiel</strong> (faible à fort) et l'<strong>accessibilité</strong> (difficile à facile) : facilité à joindre un interlocuteur, distance, existence d'un contact, relation avec un concurrent, procédure d'achat.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th></th><th>Accessibilité facile</th><th>Accessibilité difficile</th></tr>
<tr><td><strong>Potentiel fort</strong></td><td><strong>Priorité 1 – attaquer maintenant</strong> : appels et rendez-vous dès les premières semaines (ex. laiterie indépendante avec projet d'extension, interlocuteur identifié)</td><td><strong>Priorité 2 – préparer</strong> : rechercher le bon interlocuteur, passer par un prescripteur, inviter à la démonstration (ex. site d'un grand groupe aux achats centralisés)</td></tr>
<tr><td><strong>Potentiel faible</strong></td><td><strong>Priorité 3 – traiter à faible coût</strong> : e-mail, réseau social, appel court (ex. petite biscuiterie proche)</td><td><strong>Priorité 4 – mettre en attente</strong> : veille seulement (ex. petit site éloigné, sous contrat long avec un concurrent)</td></tr>
</table>
<h3>Le scoring des prospects</h3>
<p>Dans le CRM, on peut attribuer à chaque prospect un score simple qui combine plusieurs critères. Exemple de grille fictive sur 10 points :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Critère</th><th>Points</th></tr>
<tr><td>Filière forte consommatrice d'eau (laitier, fromager, conserverie, boissons)</td><td>3</td></tr>
<tr><td>Effectif de plus de 50 salariés (2) / de 20 à 49 (1)</td><td>2</td></tr>
<tr><td>Signal de veille (extension, contrainte sur les rejets, restrictions d'eau)</td><td>2</td></tr>
<tr><td>Interlocuteur nommé connu</td><td>1</td></tr>
<tr><td>Moins d'une heure de trajet</td><td>1</td></tr>
<tr><td>Ancien client ou recommandé par un client</td><td>1</td></tr>
</table>
<p>Les prospects notés 7 à 10 sont appelés en premier ; ceux notés 4 à 6 entrent dans la séquence multicanale ; ceux en dessous de 4 sont traités plus tard. Le score est revu quand une information nouvelle arrive.</p>
<blockquote><strong>Erreur fréquente.</strong> Commencer par les prospects « faciles » (proches, sympathiques) plutôt que par ceux qui ont du potentiel. On se sent occupé, mais le chiffre d'affaires ne suit pas.</blockquote>
` },
    { title: "3.5 – Fixer des objectifs SMART avec l'entonnoir inversé", content: `
<h3>Des objectifs SMART</h3>
<p>Un objectif bien formulé est <strong>SMART</strong> :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Lettre</th><th>Signification</th><th>Question de contrôle</th></tr>
<tr><td>S</td><td>Spécifique</td><td>Précise-t-il quoi, sur quelle cible ?</td></tr>
<tr><td>M</td><td>Mesurable</td><td>Comporte-t-il un chiffre et un indicateur ?</td></tr>
<tr><td>A</td><td>Atteignable (accepté)</td><td>Est-il cohérent avec les taux historiques et les moyens ?</td></tr>
<tr><td>R</td><td>Réaliste (pertinent)</td><td>Sert-il réellement la stratégie et l'objectif de chiffre d'affaires ?</td></tr>
<tr><td>T</td><td>Temporellement défini</td><td>A-t-il une date de début et une échéance ?</td></tr>
</table>
<p>Exemples : « développer les ventes » n'est pas SMART ; « obtenir 41 rendez-vous qualifiés auprès des IAA de plus de 20 salariés de la Drôme, de l'Ardèche et du sud de l'Isère entre le 1er avril et le 30 juin 2027 » l'est.</p>
<h3>Le principe de l'entonnoir inversé</h3>
<p>L'objectif de la direction est en général exprimé en ventes ou en chiffre d'affaires. Le commercial doit le traduire en <strong>volume d'activité</strong> : combien de devis, de rendez-vous, de personnes à joindre, d'appels. Pour cela, on part de l'objectif final et on remonte l'entonnoir en divisant par les taux de transformation historiques. On arrondit toujours au nombre entier <strong>supérieur</strong>.</p>
<h3>Le calcul complet pour Valvéo (données fictives)</h3>
<p>Objectif : 4 ventes de FiltraCompact au T2 2027. Taux historiques retenus : joignabilité 55 %, prise de rendez-vous 14 % des personnes jointes, rendez-vous honorés 85 %, transformation des rendez-vous réalisés en devis 35 %, signature 33 % des devis.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape (en remontant)</th><th>Calcul</th><th>Résultat arrondi</th></tr>
<tr><td>Ventes visées</td><td>—</td><td>4</td></tr>
<tr><td>Devis à émettre</td><td>4 / 0,33 = 12,1</td><td>12 à 13 devis</td></tr>
<tr><td>Rendez-vous à réaliser</td><td>12 / 0,35 = 34,3</td><td>35 rendez-vous réalisés</td></tr>
<tr><td>Rendez-vous à obtenir</td><td>35 / 0,85 = 41,2</td><td>41 à 42 rendez-vous</td></tr>
<tr><td>Personnes à joindre</td><td>41 / 0,14 = 292,9</td><td>293 personnes jointes</td></tr>
<tr><td>Appels à passer</td><td>293 / 0,55 = 532,7</td><td>533 appels</td></tr>
</table>
<p>On peut aussi faire le calcul d'un seul coup : 4 / (0,33 × 0,35 × 0,85 × 0,14 × 0,55) ≈ 4 / 0,00756 ≈ 529 appels ; la petite différence avec 533 vient des arrondis intermédiaires, qu'il est prudent de faire à chaque étape.</p>
<h3>Vérifier la faisabilité</h3>
<p>Un objectif d'activité doit être compatible avec le temps disponible. Si un appel (abouti ou non), avec sa préparation et la saisie dans le CRM, prend en moyenne 6 minutes : 533 appels × 6 minutes = 3 198 minutes, soit environ 53 heures sur un trimestre de 13 semaines, c'est-à-dire environ 4 heures par semaine. C'est compatible avec deux sessions de 2 heures, à condition de les bloquer dans l'agenda. Il faut aussi ajouter le temps des rendez-vous (35 rendez-vous de 1 h 30 avec le trajet, soit environ 52 heures) et des devis.</p>
<p>Si le volume n'était pas faisable, on dispose de trois leviers : <strong>améliorer un taux</strong> (meilleur ciblage, meilleur script), <strong>changer de canal</strong> (combiner e-mail, réseau social, événement) ou <strong>revoir l'objectif</strong> avec la direction, chiffres à l'appui.</p>
<h3>Des objectifs quantitatifs et qualitatifs</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Type</th><th>Objectifs SMART du T2 2027 (fictifs)</th></tr>
<tr><td>Résultat</td><td>Signer 4 commandes FiltraCompact (74 000 € HT) et 4 contrats de maintenance au 30 juin 2027</td></tr>
<tr><td>Activité</td><td>Obtenir 41 rendez-vous qualifiés entre le 1er avril et le 30 juin 2027 ; émettre 12 devis au 30 juin</td></tr>
<tr><td>Qualitatif</td><td>Qualifier 100 % des 92 fiches de la cible prioritaire dans le CRM (interlocuteur, besoin, score) au 15 avril 2027 ; obtenir 2 témoignages clients utilisables au 31 mai</td></tr>
</table>
<blockquote><strong>Lien avec l'épreuve du bloc 1.</strong> Le calcul de l'entonnoir inversé est un passage presque obligé de l'étude de cas. Présentez-le sous forme de tableau, avec les taux, les calculs et les arrondis : le jury vérifie la cohérence entre l'objectif de ventes et les actions prévues.</blockquote>
` },
    { title: "3.6 – Choisir les actions et le mix de canaux", content: `
<h3>Panorama des actions de prospection et de développement</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Action</th><th>Atouts</th><th>Limites</th><th>Coût et temps</th><th>Usage conseillé pour FiltraCompact</th></tr>
<tr><td>Prospection téléphonique</td><td>Contact direct, qualification immédiate, prise de rendez-vous</td><td>Barrages, refus, demande de l'énergie</td><td>Coût faible, temps important</td><td>Cible prioritaire, cœur du dispositif</td></tr>
<tr><td>E-mail de prospection et séquence</td><td>Volume, traçabilité, peu coûteux</td><td>Taux de réponse faible, règles à respecter</td><td>Faible</td><td>Préparer et compléter les appels, cible secondaire</td></tr>
<tr><td>Réseau social professionnel (social selling)</td><td>Identifier les bons interlocuteurs, créer une relation, montrer son expertise</td><td>Résultats lents, demande de la régularité</td><td>Faible, temps régulier</td><td>Repérer les responsables production et qualité, publier des cas</td></tr>
<tr><td>Visite sans rendez-vous</td><td>Présence physique</td><td>Interlocuteurs rarement disponibles, coût élevé</td><td>Élevé</td><td>À éviter, sauf en complément d'une tournée</td></tr>
<tr><td>Salon, journée technique</td><td>Beaucoup de contacts qualifiés en peu de temps, démonstration</td><td>Coût, préparation</td><td>Élevé</td><td>Journée « eau et industrie », salon régional</td></tr>
<tr><td>Journée de démonstration chez un client pilote</td><td>Preuve concrète, témoignage d'un pair</td><td>Organisation, accord du client</td><td>Moyen</td><td>Action phare du trimestre</td></tr>
<tr><td>Webinaire</td><td>Toucher des personnes éloignées, se positionner en expert</td><td>Audience à construire</td><td>Faible à moyen</td><td>« Réduire l'eau de lavage en IAA »</td></tr>
<tr><td>Recommandation et parrainage</td><td>Taux de conversion élevé, confiance</td><td>Volume limité</td><td>Très faible</td><td>Demander aux 22 clients des contacts</td></tr>
<tr><td>Prescripteurs et partenaires</td><td>Accès à des projets en amont</td><td>Relation à construire dans la durée</td><td>Faible à moyen</td><td>Bureaux d'études en traitement de l'eau, installateurs</td></tr>
<tr><td>Réponse aux marchés publics</td><td>Projets identifiés et budgétés</td><td>Procédures, concurrence</td><td>Temps de réponse</td><td>Collectivités du secteur (autre gamme Valvéo)</td></tr>
</table>
<h3>Construire un mix cohérent</h3>
<p>Aucun canal ne suffit seul. Un plan efficace combine des actions <strong>de volume</strong> (appels, e-mails) et des actions <strong>de preuve</strong> (démonstration, témoignage, webinaire), des actions <strong>rapides</strong> (réactivation des anciens clients) et des actions <strong>de fond</strong> (notoriété, prescripteurs). Chaque action doit répondre à un axe de la SWOT croisée.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Axe stratégique (chapitre 2)</th><th>Actions retenues</th></tr>
<tr><td>Cibler les gros consommateurs d'eau et les sites en projet</td><td>Scoring du fichier, sessions d'appels sur la cible prioritaire, séquence d'e-mails</td></tr>
<tr><td>Argumenter le coût global et le retour sur investissement</td><td>Outil de chiffrage remis en rendez-vous, mesure sur site proposée systématiquement</td></tr>
<tr><td>Construire des références locales</td><td>Journée de démonstration chez un client pilote, webinaire avec témoignage, demande de recommandations</td></tr>
</table>
<h3>Fiche action</h3>
<p>Chaque action du plan est décrite par une fiche courte :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Rubrique</th><th>Exemple : journée de démonstration (fictive)</th></tr>
<tr><td>Objectif</td><td>Faire voir FiltraCompact en fonctionnement à 15 prospects de la cible prioritaire ; obtenir 8 rendez-vous individuels</td></tr>
<tr><td>Cible</td><td>Responsables production, qualité et maintenance des 92 établissements prioritaires</td></tr>
<tr><td>Description</td><td>Accueil sur le site de la Conserverie du Tricastin (client fictif volontaire), visite de l'installation, mesures commentées, témoignage du client, questions, prise de rendez-vous</td></tr>
<tr><td>Responsable</td><td>Léa ROUSSEL, avec l'appui d'un technicien et de l'ADV pour les invitations</td></tr>
<tr><td>Date</td><td>Jeudi 13 mai 2027 (semaine 6 du trimestre)</td></tr>
<tr><td>Budget</td><td>2 400 € HT (accueil, transport de matériel, documentation, déjeuner)</td></tr>
<tr><td>Indicateurs</td><td>Inscrits, présents, rendez-vous obtenus, devis issus de l'événement</td></tr>
</table>
` },
    { title: "3.7 – Budget et rentabilité prévisionnelle", content: `
<h3>Construire le budget de prospection</h3>
<p>Le budget recense toutes les dépenses directement liées au plan : déplacements, événements, outils, documentation, échantillons, éventuellement prestations (location de fichier conforme, organisation d'un webinaire). Le temps du commercial n'y figure pas toujours, mais il faut le connaître pour juger de la rentabilité.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Poste (fictif)</th><th>Montant HT</th><th>Commentaire</th></tr>
<tr><td>Journée de démonstration</td><td>2 400 €</td><td>Accueil, transport, déjeuner, supports</td></tr>
<tr><td>Déplacements (rendez-vous)</td><td>2 000 €</td><td>35 rendez-vous, tournées regroupées par zone</td></tr>
<tr><td>Documentation, fiches techniques, outil de chiffrage</td><td>1 200 €</td><td>Impression et conception</td></tr>
<tr><td>Webinaire</td><td>600 €</td><td>Licence et promotion</td></tr>
<tr><td>Outil d'e-mailing</td><td>300 €</td><td>Abonnement trimestriel avec gestion des désinscriptions</td></tr>
<tr><td><strong>Total</strong></td><td><strong>6 500 €</strong></td><td>Conforme à l'enveloppe fixée par la directrice commerciale</td></tr>
</table>
<h3>Les ratios de rentabilité prévisionnelle</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Ratio</th><th>Formule</th><th>Calcul (fictif)</th><th>Lecture</th></tr>
<tr><td>Coût par rendez-vous obtenu</td><td>Budget / rendez-vous obtenus</td><td>6 500 / 41 = 158,5 €</td><td>Ce que coûte chaque rendez-vous</td></tr>
<tr><td>Coût d'acquisition par client</td><td>Budget / nouveaux clients</td><td>6 500 / 4 = 1 625 €</td><td>Ce que coûte chaque client gagné</td></tr>
<tr><td>Poids du budget dans le CA visé</td><td>Budget / CA visé</td><td>6 500 / 74 000 = 8,8 %</td><td>À comparer à la marge de l'entreprise</td></tr>
<tr><td>Valeur d'un client sur 3 ans</td><td>Vente + maintenance × 3</td><td>18 500 + 1 900 × 3 = 24 200 €</td><td>Justifie un coût d'acquisition plus élevé</td></tr>
</table>
<p>Ces ratios permettent de comparer les actions entre elles et de défendre le budget : un coût d'acquisition de 1 625 € pour un client qui rapporte 24 200 € de chiffre d'affaires sur trois ans est facile à justifier si la marge est suffisante.</p>
<blockquote><strong>Erreur fréquente.</strong> Présenter un budget sans le relier aux objectifs. La direction ne demande pas « combien ça coûte ? » mais « combien ça coûte <em>pour quel résultat</em> ? ».</blockquote>
<h3>Le seuil de rentabilité d'une action</h3>
<p>Pour une action ponctuelle, on peut calculer combien de ventes sont nécessaires pour la rentabiliser. Si la marge sur coût variable d'une unité FiltraCompact est de 6 000 € (hypothèse fictive), la journée de démonstration (2 400 €) est rentabilisée dès la première vente qu'elle génère (2 400 / 6 000 = 0,4 vente). C'est un argument fort pour la faire valider.</p>
` },
    { title: "3.8 – Le planning du plan d'actions", content: `
<h3>Planifier sur la période</h3>
<p>Le planning répartit les actions dans le temps en tenant compte des délais de préparation, des périodes favorables (pas de prospection intensive pendant les congés d'été des sites, attention aux pics de production saisonniers) et de la durée du cycle de vente. On le présente souvent sous la forme d'un diagramme de Gantt simplifié.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Action</th><th>S1</th><th>S2</th><th>S3</th><th>S4</th><th>S5</th><th>S6</th><th>S7</th><th>S8</th><th>S9</th><th>S10</th><th>S11</th><th>S12</th><th>S13</th></tr>
<tr><td>Qualification du fichier (92 fiches)</td><td>X</td><td>X</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Réactivation des 9 anciens clients</td><td>X</td><td>X</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Sessions d'appels (2 × 2 h)</td><td></td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td></td><td></td></tr>
<tr><td>Séquence d'e-mails (cible secondaire)</td><td></td><td></td><td>X</td><td></td><td>X</td><td></td><td>X</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Invitations journée de démonstration</td><td></td><td>X</td><td>X</td><td>X</td><td>X</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Journée de démonstration</td><td></td><td></td><td></td><td></td><td></td><td>X</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Webinaire</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td>X</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>Rendez-vous et devis</td><td></td><td></td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td></tr>
<tr><td>Relances des devis</td><td></td><td></td><td></td><td></td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td></tr>
<tr><td>Point d'étape avec la directrice</td><td></td><td></td><td></td><td>X</td><td></td><td></td><td></td><td>X</td><td></td><td></td><td></td><td></td><td>X</td></tr>
</table>
<p><em>S1 = semaine du 5 avril 2027 ; S13 = semaine du 28 juin 2027 (planning fictif, jours fériés à intégrer).</em></p>
<h3>Le rétroplanning d'une action</h3>
<p>Pour une action datée (salon, démonstration, webinaire), on construit un <strong>rétroplanning</strong> : on part de la date de l'événement et on remonte le temps pour fixer chaque tâche.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Échéance</th><th>Tâche (journée du 13 mai 2027, fictive)</th></tr>
<tr><td>J − 42 (1er avril)</td><td>Accord écrit du client pilote, choix de la date</td></tr>
<tr><td>J − 35</td><td>Liste des invités (cible prioritaire, score de 7 et plus), budget validé</td></tr>
<tr><td>J − 28</td><td>Envoi des invitations par e-mail, puis relance téléphonique</td></tr>
<tr><td>J − 14</td><td>Point sur les inscriptions, relance des non-répondants</td></tr>
<tr><td>J − 7</td><td>Confirmation logistique (salle, transport, déjeuner), supports imprimés</td></tr>
<tr><td>J − 2</td><td>Rappel aux inscrits, répétition du déroulé avec le technicien</td></tr>
<tr><td>J + 2</td><td>Relance de chaque participant, proposition de rendez-vous individuel</td></tr>
<tr><td>J + 7</td><td>Bilan : présents, rendez-vous obtenus, coût par contact</td></tr>
</table>
` },
    { title: "3.9 – Organiser son secteur, ses tournées et son agenda", content: `
<h3>Le zonage du secteur</h3>
<p>Un secteur étendu se découpe en <strong>zones</strong> cohérentes en temps de trajet. Pour Léa ROUSSEL (données fictives) : Drôme nord et Valence, Drôme sud et Tricastin, Ardèche (vallée du Rhône et plateau), sud de l'Isère. Chaque zone reçoit une journée de tournée par période, ce qui limite les kilomètres et augmente le <strong>temps utile</strong> (temps passé face aux clients).</p>
<h3>La fréquence de visite</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Catégorie</th><th>Fréquence de contact</th><th>Mode</th></tr>
<tr><td>Clients A</td><td>Visite tous les 2 mois, appel mensuel</td><td>Visite et téléphone</td></tr>
<tr><td>Clients B</td><td>Visite par trimestre</td><td>Visite groupée dans la tournée de la zone</td></tr>
<tr><td>Clients C</td><td>Contact par trimestre</td><td>Téléphone, e-mail</td></tr>
<tr><td>Prospects prioritaires en cours</td><td>Selon l'avancement (rendez-vous, démonstration, devis, relance)</td><td>Visite, visioconférence</td></tr>
</table>
<h3>Le plan de tournée</h3>
<p>Un plan de tournée efficace regroupe 3 à 4 rendez-vous dans une même zone, dans un ordre qui minimise les trajets (boucle plutôt qu'allers-retours), avec des créneaux réalistes (1 heure de rendez-vous, 15 minutes de marge). Les « trous » entre deux rendez-vous servent à une visite de courtoisie chez un client proche ou à des appels.</p>
<h3>L'organisation type d'une semaine</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Jour</th><th>Matin</th><th>Après-midi</th></tr>
<tr><td>Lundi</td><td>Veille (30 min), session d'appels de prospection (2 h)</td><td>Préparation des rendez-vous, devis</td></tr>
<tr><td>Mardi</td><td>Session d'appels de prospection (2 h)</td><td>Rendez-vous en visioconférence, relances</td></tr>
<tr><td>Mercredi</td><td>Tournée zone A</td><td>Tournée zone A</td></tr>
<tr><td>Jeudi</td><td>Tournée zone B</td><td>Tournée zone B</td></tr>
<tr><td>Vendredi</td><td>Saisie et mise à jour du CRM, comptes rendus</td><td>Tableau de bord, réunion commerciale, planification de la semaine suivante</td></tr>
</table>
<blockquote><strong>À retenir.</strong> La prospection se planifie comme un rendez-vous : des créneaux fixes, réservés à l'avance, qu'on ne sacrifie pas au premier imprévu. C'est la régularité qui produit les résultats.</blockquote>
<h3>Gérer son temps : quelques principes</h3>
<ul>
  <li><strong>Prioriser</strong> : distinguer l'urgent de l'important ; la prospection est rarement urgente mais toujours importante.</li>
  <li><strong>Regrouper</strong> les tâches de même nature (appels, saisie, devis) pour gagner en efficacité.</li>
  <li><strong>Choisir les bons créneaux</strong> : les responsables de production sont souvent plus joignables tôt le matin, avant les réunions de production.</li>
  <li><strong>Utiliser la visioconférence</strong> pour les premiers rendez-vous éloignés, et garder la visite pour la démonstration et la négociation.</li>
</ul>
` },
    { title: "3.10 – Moyens, outils et indicateurs de suivi prévus dès la conception", content: `
<h3>Les moyens du plan</h3>
<ul>
  <li><strong>Outils</strong> : CRM (fiches, pipeline, tâches, relances), outil d'e-mailing avec gestion des désinscriptions, tableur pour le tableau de bord, outil de visioconférence.</li>
  <li><strong>Supports</strong> : fiche produit, cas client, outil de chiffrage des économies, présentation courte pour les rendez-vous, argumentaire et script d'appel.</li>
  <li><strong>Ressources humaines</strong> : temps du commercial, appui de l'ADV (invitations, devis), d'un technicien (démonstration, mesures), de la directrice commerciale (validation, rendez-vous clés).</li>
</ul>
<h3>Prévoir les indicateurs dès le départ</h3>
<p>Un plan d'actions se pilote. Les indicateurs sont choisis au moment de la conception, avec leur objectif, leur source et leur fréquence de mise à jour ; ils formeront le tableau de bord étudié au chapitre 6.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur</th><th>Objectif T2 2027 (fictif)</th><th>Source</th><th>Fréquence</th></tr>
<tr><td>Appels passés</td><td>533</td><td>CRM (activités)</td><td>Hebdomadaire</td></tr>
<tr><td>Taux de joignabilité</td><td>55 %</td><td>CRM</td><td>Hebdomadaire</td></tr>
<tr><td>Rendez-vous obtenus / réalisés</td><td>41 / 35</td><td>CRM (agenda)</td><td>Hebdomadaire</td></tr>
<tr><td>Devis émis</td><td>12</td><td>CRM / ADV</td><td>Mensuelle</td></tr>
<tr><td>Commandes et CA</td><td>4 / 74 000 € HT</td><td>ADV</td><td>Mensuelle</td></tr>
<tr><td>Contrats de maintenance</td><td>4</td><td>ADV</td><td>Mensuelle</td></tr>
<tr><td>Budget consommé</td><td>6 500 € HT au maximum</td><td>Notes de frais, factures</td><td>Mensuelle</td></tr>
<tr><td>Coût par rendez-vous</td><td>160 € au maximum</td><td>Calcul</td><td>Mensuelle</td></tr>
</table>
<h3>Anticiper les risques</h3>
<p>Un plan sérieux identifie aussi ce qui peut mal tourner et prévoit une parade : le client pilote se désiste (solution : un second site volontaire identifié) ; le taux de joignabilité baisse (solution : décaler les créneaux d'appel, utiliser le réseau social pour obtenir des lignes directes) ; les devis traînent (solution : relances programmées, rendez-vous de présentation du devis).</p>
` },
    { title: "3.11 – Présenter le plan d'actions : le diaporama de 10 à 12 diapositives", content: `
<h3>Pourquoi un diaporama ?</h3>
<p>Le plan d'actions doit être validé par la hiérarchie et partagé avec les personnes qui y contribuent. Le diaporama est le support de cette présentation. À l'épreuve du bloc 1, il fait partie de la mise en situation écrite (diaporama de 10 à 12 diapositives) et sert de base au questionnement à partir des productions : vous le présentez et le jury vous interroge.</p>
<h3>Le plan type, diapositive par diapositive</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>N°</th><th>Titre de la diapositive</th><th>Contenu</th><th>Message clé (exemple fictif)</th></tr>
<tr><td>1</td><td>Titre</td><td>Intitulé du plan, période, secteur, auteur, date</td><td>« Plan d'actions FiltraCompact – Drôme, Ardèche, sud Isère – T2 2027 »</td></tr>
<tr><td>2</td><td>Contexte et enjeux</td><td>Situation du secteur en chiffres, lancement du produit</td><td>« 310 cibles, 7 % de pénétration : un fort potentiel inexploité »</td></tr>
<tr><td>3</td><td>Diagnostic : SWOT</td><td>Matrice résumée, 3 à 4 éléments par case</td><td>« Un SAV reconnu face à des concurrents moins chers ou plus lents »</td></tr>
<tr><td>4</td><td>Axes stratégiques</td><td>Les 3 axes issus de la SWOT croisée</td><td>« Cibler, argumenter le coût global, créer des références locales »</td></tr>
<tr><td>5</td><td>Cible</td><td>Segments prioritaires, nombre d'établissements, interlocuteurs</td><td>« 92 établissements prioritaires de plus de 20 salariés »</td></tr>
<tr><td>6</td><td>Objectifs SMART</td><td>Objectifs de résultat, d'activité et qualitatifs</td><td>« 4 ventes, 12 devis, 41 rendez-vous au 30 juin 2027 »</td></tr>
<tr><td>7</td><td>Entonnoir inversé</td><td>Tableau des taux et des volumes</td><td>« 533 appels, soit 4 heures par semaine »</td></tr>
<tr><td>8</td><td>Actions</td><td>Tableau : action, cible, objectif, responsable, date</td><td>« Un mix appels, e-mails, démonstration et webinaire »</td></tr>
<tr><td>9</td><td>Planning</td><td>Gantt simplifié sur 13 semaines</td><td>« Démonstration en semaine 6, webinaire en semaine 8 »</td></tr>
<tr><td>10</td><td>Budget et rentabilité</td><td>Postes, total, coût par rendez-vous et par client</td><td>« 6 500 € HT, 159 € par rendez-vous, 8,8 % du CA visé »</td></tr>
<tr><td>11</td><td>Organisation et indicateurs de suivi</td><td>Semaine type, zones, tableau des indicateurs</td><td>« Un tableau de bord hebdomadaire pour corriger à temps »</td></tr>
<tr><td>12</td><td>Synthèse et demande de validation</td><td>Rappel des 3 points forts du plan, risques et parades, décision attendue</td><td>« Je vous propose de valider le plan et le budget de 6 500 € HT »</td></tr>
</table>
<h3>Les règles de lisibilité</h3>
<ul>
  <li><strong>Un message par diapositive</strong>, écrit dans le titre sous forme de phrase (« Le secteur est sous-exploité ») plutôt qu'un simple thème (« Le secteur »).</li>
  <li><strong>Peu de texte</strong> : 3 à 5 lignes ou un tableau ; le détail se dit à l'oral.</li>
  <li><strong>Des chiffres mis en valeur</strong> : le chiffre clé en gros, l'unité et la source en petit.</li>
  <li><strong>Des graphiques simples</strong> : entonnoir, histogramme, Gantt ; pas d'effets ni de 3D.</li>
  <li><strong>Une charte sobre</strong> : deux ou trois couleurs, une police lisible, une numérotation des diapositives.</li>
  <li><strong>La cohérence des chiffres</strong> d'une diapositive à l'autre : les objectifs de la diapositive 6 doivent correspondre à l'entonnoir de la diapositive 7 et au budget de la diapositive 10.</li>
</ul>
<h3>Présenter à l'oral</h3>
<p>Prévoyez environ une minute par diapositive. Commencez par l'enjeu (pourquoi ce plan), terminez par la décision attendue. Regardez votre interlocuteur plutôt que l'écran ; en visioconférence, regardez la caméra. Préparez les trois questions les plus probables : « Pourquoi cette cible ? », « Comment avez-vous calculé ces objectifs ? », « Que faites-vous si les résultats ne sont pas au rendez-vous ? ».</p>
<blockquote><strong>Erreur fréquente.</strong> Un diaporama de 25 diapositives qui recopie le plan d'actions. Le jury ou la direction veut comprendre en dix minutes ce que vous allez faire, pourquoi et avec quel résultat attendu.</blockquote>
<blockquote><strong>Lien avec l'épreuve du bloc 1.</strong> Dans l'épreuve écrite, le temps est compté (1 h 30 pour l'ensemble de l'étude de cas). Entraînez-vous à produire la trame des 12 diapositives en 20 minutes à partir d'un cas : titres-messages d'abord, contenus ensuite.</blockquote>
` },
    { title: "3.12 – Quiz corrigé", content: `
<p><strong>1. Qui décline la stratégie commerciale sur un secteur dans un plan d'actions ?</strong></p>
<ul><li>a. Le service comptable</li><li>b. Le technico-commercial responsable du secteur, avec validation de sa hiérarchie</li><li>c. Le client</li><li>d. Le fournisseur</li></ul>
<p><strong>2. Dans une analyse ABC, les clients de classe A sont :</strong></p>
<ul><li>a. Les clients les plus récents</li><li>b. Les clients classés par ordre alphabétique</li><li>c. Les clients qui réalisent la plus grande part du chiffre d'affaires</li><li>d. Les clients en litige</li></ul>
<p><strong>3. Un segment de marché utile doit être :</strong></p>
<ul><li>a. Homogène, mesurable, accessible et suffisamment important</li><li>b. Le plus large possible</li><li>c. Composé d'un seul client</li><li>d. Défini par le concurrent</li></ul>
<p><strong>4. Un persona est :</strong></p>
<ul><li>a. Un client réel cité nommément</li><li>b. Le portrait type d'un interlocuteur clé, avec ses préoccupations et ses critères</li><li>c. Un concurrent</li><li>d. Un indicateur de performance</li></ul>
<p><strong>5. Dans la matrice potentiel × accessibilité, un prospect à fort potentiel mais difficile d'accès est :</strong></p>
<ul><li>a. À abandonner</li><li>b. À attaquer immédiatement par une visite sans rendez-vous</li><li>c. À préparer (bon interlocuteur, prescripteur, invitation)</li><li>d. À traiter uniquement par courrier</li></ul>
<p><strong>6. Pour 4 ventes avec un taux de signature de 33 %, combien de devis faut-il émettre au minimum ?</strong></p>
<ul><li>a. 4</li><li>b. 8</li><li>c. 12 à 13</li><li>d. 33</li></ul>
<p><strong>7. Avec un taux de joignabilité de 55 %, combien d'appels faut-il pour joindre 293 personnes ?</strong></p>
<ul><li>a. 161</li><li>b. 293</li><li>c. 400</li><li>d. 533</li></ul>
<p><strong>8. Lequel de ces objectifs est SMART ?</strong></p>
<ul><li>a. Augmenter les ventes</li><li>b. Prospecter davantage cette année</li><li>c. Obtenir 41 rendez-vous qualifiés auprès des IAA de plus de 20 salariés du secteur entre le 1er avril et le 30 juin 2027</li><li>d. Être le meilleur commercial de l'équipe</li></ul>
<p><strong>9. Le coût par rendez-vous d'un budget de 6 500 € pour 41 rendez-vous est d'environ :</strong></p>
<ul><li>a. 41 €</li><li>b. 159 €</li><li>c. 650 €</li><li>d. 1 625 €</li></ul>
<p><strong>10. Un rétroplanning se construit :</strong></p>
<ul><li>a. À partir de la date de l'événement, en remontant le temps</li><li>b. Après l'événement</li><li>c. Sans dates</li><li>d. Uniquement pour les salons à l'étranger</li></ul>
<p><strong>11. Pourquoi organiser les tournées par zones ?</strong></p>
<ul><li>a. Pour augmenter les kilomètres</li><li>b. Pour augmenter le temps utile passé face aux clients</li><li>c. Pour éviter le CRM</li><li>d. Pour visiter chaque client tous les jours</li></ul>
<p><strong>12. Quel est le bon titre pour une diapositive ?</strong></p>
<ul><li>a. « Le secteur »</li><li>b. « Diapositive 2 »</li><li>c. « Le secteur compte 310 cibles et seulement 7 % de clients »</li><li>d. Aucun titre</li></ul>
<p><strong>13. Le diaporama du plan d'actions à l'épreuve du bloc 1 compte :</strong></p>
<ul><li>a. 3 diapositives</li><li>b. 10 à 12 diapositives</li><li>c. 30 diapositives</li><li>d. Autant que nécessaire</li></ul>
<p><strong>14. Quand doit-on choisir les indicateurs de suivi du plan ?</strong></p>
<ul><li>a. Dès la conception du plan</li><li>b. À la fin de la période, si les résultats sont mauvais</li><li>c. Jamais, la direction s'en charge</li><li>d. Uniquement pour les salons</li></ul>
<h3>Corrigé</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>b</td><td>Le commercial décline la stratégie sur son secteur ; la direction valide.</td></tr>
<tr><td>2</td><td>c</td><td>Classe A : forte part du CA, à fidéliser en priorité.</td></tr>
<tr><td>3</td><td>a</td><td>Ce sont les quatre qualités d'un segment exploitable.</td></tr>
<tr><td>4</td><td>b</td><td>Le persona est fictif et représentatif.</td></tr>
<tr><td>5</td><td>c</td><td>Priorité 2 : on prépare l'accès plutôt que d'insister.</td></tr>
<tr><td>6</td><td>c</td><td>4 / 0,33 = 12,1, arrondi au supérieur.</td></tr>
<tr><td>7</td><td>d</td><td>293 / 0,55 = 532,7, soit 533 appels.</td></tr>
<tr><td>8</td><td>c</td><td>Spécifique, mesurable, atteignable, réaliste et daté.</td></tr>
<tr><td>9</td><td>b</td><td>6 500 / 41 = 158,5 €.</td></tr>
<tr><td>10</td><td>a</td><td>On part de l'échéance pour fixer chaque tâche.</td></tr>
<tr><td>11</td><td>b</td><td>Moins de trajets, plus de rendez-vous.</td></tr>
<tr><td>12</td><td>c</td><td>Un titre-message, chiffré, se comprend sans commentaire.</td></tr>
<tr><td>13</td><td>b</td><td>C'est le format prévu à la mise en situation écrite.</td></tr>
<tr><td>14</td><td>a</td><td>On ne pilote que ce qu'on a prévu de mesurer.</td></tr>
</table>
` },
    { title: "3.13 – Cas pratique corrigé : le plan d'actions du T2 2027 de Léa ROUSSEL", content: `
<h3>Énoncé</h3>
<p>Claire FONTANEL, directrice commerciale de Valvéo Industrie (entreprise fictive), demande à Léa ROUSSEL de lui présenter le plan d'actions du deuxième trimestre 2027 (du 1er avril au 30 juin) pour FiltraCompact. Données disponibles :</p>
<ul>
  <li>Objectifs fixés : 4 ventes (74 000 € HT), 4 contrats de maintenance ; budget maximal 6 500 € HT.</li>
  <li>Taux historiques : joignabilité 55 %, prise de rendez-vous 14 %, rendez-vous honorés 85 %, devis 35 % des rendez-vous réalisés, signature 33 % des devis.</li>
  <li>Cible prioritaire : 92 établissements de plus de 20 salariés des filières laitière et fromagère, conserverie et boissons ; 9 anciens clients ; 2 clients prêts à témoigner, dont la Conserverie du Tricastin qui accepte d'accueillir une démonstration.</li>
  <li>Temps disponible pour la prospection téléphonique : 4 heures par semaine au maximum ; durée moyenne d'un appel, préparation et saisie comprises : 6 minutes.</li>
</ul>
<p><strong>Travail demandé :</strong></p>
<ol>
  <li>Calculez par l'entonnoir inversé le volume d'activité nécessaire et vérifiez sa faisabilité.</li>
  <li>Rédigez trois objectifs SMART (résultat, activité, qualitatif).</li>
  <li>Proposez au moins cinq actions (cible, objectif, responsable, date, coût) et le budget correspondant.</li>
  <li>Calculez le coût par rendez-vous et le coût d'acquisition par client.</li>
  <li>Présentez le plan du diaporama (titres-messages des diapositives).</li>
</ol>
<h3>Corrigé</h3>
<p><strong>1. Entonnoir inversé et faisabilité.</strong> 4 / 0,33 = 12,1 devis (12 à 13) ; 12 / 0,35 = 34,3, soit 35 rendez-vous réalisés ; 35 / 0,85 = 41,2, soit 41 à 42 rendez-vous ; 41 / 0,14 = 293 personnes jointes ; 293 / 0,55 = 533 appels. Temps : 533 × 6 min = 3 198 min, soit 53,3 heures sur 13 semaines = 4,1 heures par semaine. C'est à la limite des 4 heures disponibles : il faut soit gagner un peu de temps (fiches préparées à l'avance), soit compléter par d'autres canaux (journée de démonstration, recommandations), qui apportent des rendez-vous sans appels à froid. On prévoit que la démonstration et les recommandations apportent environ 10 rendez-vous, ce qui ramène le besoin en appels à environ 31 rendez-vous, soit 31 / 0,14 / 0,55 = 403 appels (40 heures, environ 3 heures par semaine).</p>
<p><strong>2. Objectifs SMART.</strong></p>
<ul>
  <li>Résultat : signer 4 commandes FiltraCompact (74 000 € HT), chacune accompagnée d'un contrat de maintenance, entre le 1er avril et le 30 juin 2027.</li>
  <li>Activité : obtenir 41 rendez-vous qualifiés et émettre 12 devis auprès de la cible prioritaire sur la même période.</li>
  <li>Qualitatif : qualifier dans le CRM les 92 fiches de la cible prioritaire (interlocuteur nommé, besoin, score) au plus tard le 16 avril 2027.</li>
</ul>
<p><strong>3. Actions et budget.</strong></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Action</th><th>Cible</th><th>Objectif</th><th>Responsable</th><th>Date</th><th>Coût HT</th></tr>
<tr><td>Qualification du fichier</td><td>92 établissements prioritaires</td><td>100 % des fiches qualifiées</td><td>Léa ROUSSEL, Thomas VIDAL</td><td>Semaines 1-2</td><td>0 €</td></tr>
<tr><td>Réactivation des anciens clients</td><td>9 anciens clients</td><td>3 rendez-vous</td><td>Léa ROUSSEL</td><td>Semaines 1-2</td><td>0 €</td></tr>
<tr><td>Sessions d'appels</td><td>Cible prioritaire</td><td>31 rendez-vous</td><td>Léa ROUSSEL</td><td>Semaines 2-11</td><td>0 € (temps)</td></tr>
<tr><td>Séquence d'e-mails</td><td>Cible secondaire</td><td>Contacts entrants, inscriptions</td><td>Léa ROUSSEL</td><td>Semaines 3, 5, 7</td><td>300 €</td></tr>
<tr><td>Journée de démonstration</td><td>Score 7 et plus</td><td>15 présents, 8 rendez-vous</td><td>Léa ROUSSEL, technicien</td><td>13 mai (semaine 6)</td><td>2 400 €</td></tr>
<tr><td>Webinaire « Réduire l'eau de lavage »</td><td>Cible élargie</td><td>25 inscrits, 3 rendez-vous</td><td>Léa ROUSSEL</td><td>Semaine 8</td><td>600 €</td></tr>
<tr><td>Documentation et outil de chiffrage</td><td>Tous les rendez-vous</td><td>Chiffrage remis à chaque rendez-vous</td><td>Marketing</td><td>Semaine 2</td><td>1 200 €</td></tr>
<tr><td>Déplacements</td><td>Rendez-vous sur site</td><td>Tournées regroupées</td><td>Léa ROUSSEL</td><td>Trimestre</td><td>2 000 €</td></tr>
<tr><td colspan="5"><strong>Total</strong></td><td><strong>6 500 €</strong></td></tr>
</table>
<p><strong>4. Ratios.</strong> Coût par rendez-vous : 6 500 / 41 = 158,5 € ; coût d'acquisition par client : 6 500 / 4 = 1 625 €, soit 8,8 % du CA visé, à comparer à une valeur client sur trois ans de 24 200 € HT (vente + 3 ans de maintenance).</p>
<p><strong>5. Diaporama (titres-messages).</strong> 1. Plan d'actions FiltraCompact T2 2027 ; 2. Un secteur de 310 cibles exploité à 7 % ; 3. Un SAV reconnu face à des concurrents moins chers ou plus lents ; 4. Trois axes : cibler, argumenter le coût global, créer des références ; 5. 92 établissements prioritaires ; 6. 4 ventes, 12 devis, 41 rendez-vous au 30 juin ; 7. 403 appels complétés par la démonstration et les recommandations ; 8. Un mix de 8 actions ; 9. Démonstration le 13 mai, webinaire en semaine 8 ; 10. 6 500 € HT, 159 € par rendez-vous ; 11. Un tableau de bord hebdomadaire ; 12. Validation du plan et du budget.</p>
<h3>Barème sur 20</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Critère</th><th>Points</th></tr>
<tr><td>Entonnoir inversé juste et faisabilité discutée</td><td>5</td></tr>
<tr><td>Objectifs SMART complets</td><td>3</td></tr>
<tr><td>Actions cohérentes avec la cible et la SWOT, fiche complète</td><td>5</td></tr>
<tr><td>Budget respecté et ratios calculés</td><td>4</td></tr>
<tr><td>Plan du diaporama avec titres-messages cohérents</td><td>3</td></tr>
</table>
` },
    { title: "3.14 – Pour aller plus loin : exercices d'entraînement corrigés sur le plan d'actions", content: `
<h3>Exercice d'entraînement 1 — Analyse ABC</h3>
<p><strong>Énoncé.</strong> Un technico-commercial fictif gère 10 clients dont le chiffre d'affaires annuel HT est le suivant : C1 52 000 € ; C2 8 000 € ; C3 31 000 € ; C4 4 000 € ; C5 19 000 € ; C6 3 000 € ; C7 12 000 € ; C8 2 000 € ; C9 6 000 € ; C10 3 000 €. Classez les clients, calculez les pourcentages cumulés et répartissez-les en classes A (jusqu'à environ 70 %), B (jusqu'à environ 90 %) et C.</p>
<p><strong>Corrigé.</strong> Total : 140 000 €. Classement : C1 52 000 (37,1 % ; cumul 37,1 %), C3 31 000 (22,1 % ; 59,3 %), C5 19 000 (13,6 % ; 72,9 %), C7 12 000 (8,6 % ; 81,4 %), C2 8 000 (5,7 % ; 87,1 %), C9 6 000 (4,3 % ; 91,4 %), C4 4 000 (2,9 % ; 94,3 %), C6 3 000 (2,1 % ; 96,4 %), C10 3 000 (2,1 % ; 98,6 %), C8 2 000 (1,4 % ; 100 %). Classe A : C1, C3, C5 (3 clients, 72,9 % du CA). Classe B : C7, C2 (jusqu'à 87,1 %). Classe C : C9, C4, C6, C10, C8. <em>Conséquence</em> : visites fréquentes et suivi personnalisé pour A, développement pour B, suivi à distance pour C.</p>
<h3>Exercice d'entraînement 2 — Entonnoir inversé avec d'autres taux</h3>
<p><strong>Énoncé.</strong> Objectif fictif : 6 ventes d'un logiciel de gestion. Taux : joignabilité 45 %, prise de rendez-vous 12 %, rendez-vous honorés 90 %, démonstration transformée en proposition 50 %, signature 25 %. Calculez le nombre d'appels nécessaires et le temps de prospection, sachant qu'un appel prend 5 minutes en moyenne.</p>
<p><strong>Corrigé.</strong> Propositions : 6 / 0,25 = 24. Rendez-vous réalisés : 24 / 0,50 = 48. Rendez-vous à obtenir : 48 / 0,90 = 53,3, soit 54. Personnes à joindre : 54 / 0,12 = 450. Appels : 450 / 0,45 = 1 000. Temps : 1 000 × 5 min = 5 000 min, soit 83 heures. Sur un semestre de 26 semaines : environ 3 h 15 par semaine. <em>Analyse</em> : faisable, mais le taux de signature de 25 % est le levier principal : à 30 %, il ne faudrait plus que 20 propositions et 834 appels.</p>
<h3>Exercice d'entraînement 3 — Rendre des objectifs SMART</h3>
<p><strong>Énoncé.</strong> Réécrivez de façon SMART : (a) « Faire plus de rendez-vous » ; (b) « Développer le secteur de l'Ardèche » ; (c) « Améliorer le fichier ».</p>
<p><strong>Corrigé (exemples).</strong> (a) « Obtenir 12 rendez-vous qualifiés par mois auprès des IAA de plus de 20 salariés du secteur, d'avril à juin 2027. » (b) « Signer 2 nouveaux clients FiltraCompact en Ardèche entre le 1er avril et le 30 septembre 2027. » (c) « Qualifier dans le CRM 100 % des 92 fiches de la cible prioritaire (interlocuteur nommé, besoin, score) au plus tard le 16 avril 2027. »</p>
<h3>Exercice d'entraînement 4 — Choisir le bon mix d'actions</h3>
<p><strong>Énoncé.</strong> Pour chacune des situations fictives suivantes, proposez deux actions prioritaires et justifiez : (a) une nouvelle offre que personne ne connaît sur le secteur ; (b) un secteur où les interlocuteurs sont très difficiles à joindre par téléphone ; (c) un budget très réduit (500 € pour le trimestre) ; (d) des prospects qui achètent surtout par appels d'offres publics.</p>
<p><strong>Corrigé.</strong> (a) Démonstration chez un client pilote et webinaire : il faut montrer et rassurer. (b) Réseau social professionnel (identifier et contacter les interlocuteurs) et e-mail préparatoire suivi d'un appel tôt le matin ; recommandations des clients. (c) Recommandations des clients satisfaits et sessions d'appels ciblées sur les prospects à fort score : actions à coût quasi nul. (d) Veille des avis de marchés (BOAMP, profils d'acheteurs), rencontre des services techniques en amont dans le respect des règles, préparation de mémoires techniques de qualité.</p>
<h3>Exercice d'entraînement 5 — Calculer la rentabilité d'une action</h3>
<p><strong>Énoncé.</strong> Un salon fictif coûte 4 800 € HT (stand, déplacements, supports). Il génère 60 contacts, 15 rendez-vous et, trois mois plus tard, 3 ventes de 12 000 € HT avec une marge de 30 %. Calculez le coût par contact, le coût par rendez-vous, le coût par vente et le ROI de l'action.</p>
<p><strong>Corrigé.</strong> Coût par contact : 4 800 / 60 = 80 €. Coût par rendez-vous : 4 800 / 15 = 320 €. Coût par vente : 4 800 / 3 = 1 600 €. Marge générée : 3 × 12 000 × 0,30 = 10 800 €. ROI : (10 800 − 4 800) / 4 800 = 1,25, soit 125 %. L'action est rentable ; elle le serait encore davantage si les contacts restants étaient relancés.</p>
<h3>Exercice d'entraînement 6 — Corriger un diaporama</h3>
<p><strong>Énoncé.</strong> Un stagiaire présente le plan suivant de diaporama : « 1. Présentation de Valvéo (historique depuis 1987) ; 2. Nos produits (toute la gamme) ; 3. Nos concurrents ; 4. Mes idées ; 5. Merci de votre attention. » Listez les défauts et proposez une version corrigée.</p>
<p><strong>Corrigé.</strong> Défauts : trop centré sur l'entreprise et pas sur le secteur ni le plan ; aucun chiffre, aucun objectif, aucun budget, aucun planning, aucun indicateur ; « mes idées » n'est pas un plan d'actions ; pas de demande de décision ; 5 diapositives seulement. Version corrigée : reprendre le plan type de la section 3.11 (12 diapositives avec titres-messages chiffrés, de « Un secteur de 310 cibles exploité à 7 % » à « Validation du plan et du budget de 6 500 € HT »).</p>
` },
    { title: "3.15 – Exemple de plan d'actions rédigé : la réactivation des anciens clients", content: `
<h3>Pourquoi un plan spécifique ?</h3>
<p>Le plan d'actions principal du T2 2027 cible les nouveaux clients. Claire FONTANEL demande en complément un mini-plan sur les <strong>9 anciens clients</strong> du secteur (sans commande depuis plus de deux ans). C'est un excellent exemple de plan court, rapide à rentabiliser, que l'on peut présenter sur une page.</p>
<h3>Le plan rédigé (fictif)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Rubrique</th><th>Contenu</th></tr>
<tr><td>Contexte</td><td>9 anciens clients, qui représentaient 94 000 € HT de chiffre d'affaires cumulé en 2023 et 2024 ; motifs de départ connus pour 5 d'entre eux : changement d'interlocuteur (2), prix (1), insatisfaction sur un délai de livraison en 2024 (1), déménagement de l'activité (1) ; inconnus pour 4.</td></tr>
<tr><td>Objectifs SMART</td><td>Recontacter les 9 anciens clients entre le 6 et le 16 avril 2027 ; obtenir 4 rendez-vous ; réactiver 2 comptes (commande de pièces, contrat de maintenance ou FiltraCompact) au 30 juin 2027.</td></tr>
<tr><td>Actions</td><td>(1) Analyse de l'historique de chaque compte dans le CRM (achats, incidents, interlocuteurs). (2) Appel personnalisé par Léa ROUSSEL, en reconnaissant le motif de départ quand il est connu. (3) Pour le client insatisfait du délai : appel conjoint avec Claire FONTANEL pour présenter les mesures prises. (4) Proposition d'un diagnostic gratuit de l'installation existante. (5) Invitation à la journée de démonstration du 13 mai.</td></tr>
<tr><td>Budget</td><td>300 € HT (déplacements pour 2 diagnostics sur site), pris sur l'enveloppe de déplacements.</td></tr>
<tr><td>Planning</td><td>Semaine 1 : analyse des comptes ; semaine 2 : appels ; semaines 3 à 6 : rendez-vous et diagnostics ; semaine 6 : démonstration ; semaines 7 à 13 : propositions et relances.</td></tr>
<tr><td>Indicateurs</td><td>Anciens clients joints (objectif 9), rendez-vous (4), propositions (3), comptes réactivés (2), CA réactivé.</td></tr>
<tr><td>Risques et parades</td><td>Interlocuteur parti : identifier le successeur par le standard ou un réseau social professionnel. Rancune liée au délai de 2024 : reconnaître le problème, expliquer les mesures, proposer un geste encadré par la direction.</td></tr>
</table>
<h3>Exemple d'accroche de réactivation (fictive)</h3>
<blockquote>« Bonjour Monsieur Vidal, Léa ROUSSEL, de Valvéo Industrie. Je reprends le suivi de votre secteur et j'ai vu que nous avions travaillé ensemble jusqu'en 2024, puis plus rien. Je voulais d'abord savoir comment fonctionnent les équipements que nous vous avions installés, et si quelque chose ne vous avait pas donné satisfaction. »</blockquote>
<p>Cette accroche montre que la commerciale connaît l'historique, qu'elle s'intéresse d'abord au client et qu'elle accepte d'entendre une critique : c'est souvent la condition pour renouer.</p>
<h3>Pourquoi ce plan est rentable</h3>
<p>Un ancien client connaît l'entreprise ; le taux de rendez-vous est généralement bien supérieur à celui de la prospection à froid, et le coût de l'action est très faible (300 €). Si un seul compte est réactivé avec un contrat de maintenance (1 900 € HT par an) et une commande de pièces, l'action est rentabilisée plusieurs fois.</p>
<blockquote><strong>Lien avec l'épreuve du bloc 1.</strong> Dans une étude de cas, repérez toujours les « gisements faciles » (anciens clients, prospects déjà chauds, recommandations) : les inclure dans le plan d'actions montre au jury un sens des priorités et du rendement.</blockquote>
` },
    { title: "3.16 – Organiser son temps et son secteur : exercices corrigés", content: `
<h3>Exercice 1 — Calculer le temps utile</h3>
<p><strong>Énoncé.</strong> Sur une semaine fictive de 38 heures, Léa ROUSSEL a passé : 9 heures en rendez-vous, 12 heures en trajets, 4 heures en prospection téléphonique, 6 heures en devis et préparation, 7 heures en tâches administratives et réunions. Calculez la part de chaque activité. Quel objectif proposeriez-vous ?</p>
<p><strong>Corrigé.</strong> Rendez-vous 23,7 % ; trajets 31,6 % ; prospection 10,5 % ; devis et préparation 15,8 % ; administratif et réunions 18,4 %. Les trajets dépassent le temps passé face aux clients. Objectif : ramener les trajets à 20 % (environ 7 h 30) en regroupant les tournées par zone et en tenant les premiers rendez-vous éloignés en visioconférence ; réaffecter les 4 h 30 gagnées à la prospection (8 h 30 par semaine) et aux rendez-vous.</p>
<h3>Exercice 2 — Construire une tournée</h3>
<p><strong>Énoncé.</strong> Léa doit voir quatre prospects fictifs dans la Drôme sud le même jour : A à Montélimar (rendez-vous possible 9 h ou 14 h), B à Pierrelatte (toute la journée), C à Nyons (matin seulement), D à Dieulefit (après-midi seulement). Elle part de Valence. Proposez un ordre de visite et un horaire réaliste (1 heure par rendez-vous).</p>
<p><strong>Corrigé (exemple).</strong> Départ de Valence à 7 h 15. C à Nyons à 9 h (matin seulement, le plus éloigné au sud) ; B à Pierrelatte à 10 h 45 ; déjeuner ; A à Montélimar à 14 h ; D à Dieulefit à 15 h 45 ; retour vers Valence. On place d'abord les contraintes horaires (C le matin, D l'après-midi), puis on organise une boucle qui évite les allers-retours. Les temps de trajet sont à vérifier ; on garde 15 minutes de marge entre deux rendez-vous.</p>
<h3>Exercice 3 — Équilibrer prospection et fidélisation</h3>
<p><strong>Énoncé.</strong> Léa a 22 clients (5 A, 5 B, 12 C). Avec les fréquences de la section 3.9 (A : visite tous les 2 mois et appel mensuel ; B : visite trimestrielle ; C : contact trimestriel à distance), combien de visites et de contacts à distance doit-elle prévoir par trimestre ? Combien de temps cela représente-t-il si une visite prend 2 heures (trajet compris) et un contact à distance 20 minutes ?</p>
<p><strong>Corrigé.</strong> Clients A : 5 × 1,5 visite par trimestre = 7,5, soit environ 8 visites, plus 5 × 3 = 15 appels mensuels. Clients B : 5 visites. Clients C : 12 contacts à distance. Total : 13 visites (26 heures) et 27 contacts à distance (9 heures), soit environ 35 heures par trimestre, un peu moins de 3 heures par semaine. Le reste du temps commercial peut être consacré à la prospection et aux rendez-vous prospects ; la fidélisation n'est pas sacrifiée.</p>
<h3>Exercice 4 — Planifier la semaine type de votre secteur</h3>
<p><strong>Énoncé.</strong> Sur le modèle de la section 3.9, construisez la semaine type adaptée à votre propre secteur (ou à un secteur que vous visez) : créneaux de prospection fixes, journées de tournée par zone, temps de veille, temps de CRM et de reporting.</p>
<p><strong>Éléments de correction.</strong> La semaine doit comporter : au moins deux créneaux fixes de prospection, placés aux heures où les interlocuteurs sont joignables ; des tournées regroupées par zone ; 30 minutes de veille hebdomadaire ; un temps de mise à jour du CRM et du tableau de bord ; une marge pour les imprévus (environ 10 % du temps). Une semaine sans créneau de prospection protégé est le signe d'un plan qui ne sera pas tenu.</p>
<blockquote><strong>À retenir.</strong> Le temps est la première ressource du technico-commercial. Un plan d'actions réaliste se vérifie d'abord dans l'agenda.</blockquote>
` },
  ],
};
