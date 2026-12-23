import type { CourseChapter } from "../courseContent";

export const NTCB2_CHAPITRE_4: CourseChapter = {
  title: "Chapitre 4 – Module 2 : préparer et conduire l'entretien de négociation, argumenter la solution (BC02-3)",
  description:
    "Ce chapitre ouvre le module 2 et travaille la compétence BC02-3 « Négocier une solution technique et commerciale ». Il montre comment préparer une négociation (objectifs, MESORE, zone d'accord, concessions chiffrées, centre de décision), conduire l'entretien étape par étape et bâtir une argumentation CAP personnalisée et prouvée. Il traite aussi la communication, la gestion du stress et la négociation en visioconférence, à partir du fil rouge HYDRALIS ÉQUIPEMENTS face au comité de PLASTIQUES DE L'OISE. Il se termine par un quiz corrigé et un cas pratique qui prépare directement la négociation orale de la mise en situation professionnelle.",
  sections: [
    {
      title: "4.1 – Préparer la négociation : objectifs, MESORE et zone d'accord",
      content: `
<h3>Pourquoi la préparation décide de l'issue</h3>
<p>La plupart des négociations se gagnent ou se perdent avant l'entretien. Celui qui arrive sans chiffres, sans limites et sans plan alternatif négocie contre lui-même : il cède au premier signe de tension. La préparation tient en une fiche d'une ou deux pages que l'on peut relire en cinq minutes avant d'entrer en réunion. Elle comporte au minimum : les objectifs chiffrés, la MESORE de chaque partie, la zone d'accord possible, la liste des concessions et contreparties, la carte du centre de décision et le plan d'entretien.</p>

<h3>1. Fixer trois niveaux d'objectifs</h3>
<p>Un objectif unique est dangereux : soit il est trop ambitieux et l'on échoue, soit il est trop modeste et l'on laisse de la valeur sur la table. On fixe donc trois niveaux, sur chaque variable importante (prix, périmètre, durée du contrat, conditions de paiement) :</p>
<ul>
<li><strong>Objectif idéal</strong> (ou prix d'ouverture) : ce que l'on annonce en premier, ambitieux mais défendable par des arguments. Un prix d'ouverture que l'on ne sait pas justifier fait perdre la crédibilité.</li>
<li><strong>Objectif réaliste</strong> : le résultat que l'on vise vraiment, compte tenu du contexte, de la concurrence et de la relation.</li>
<li><strong>Objectif plancher</strong> (prix plancher ou point de rupture) : la limite en dessous de laquelle on préfère ne pas conclure. Il est fixé <strong>avant</strong> l'entretien, avec la direction commerciale, et ne se renégocie pas sous la pression de la séance.</li>
</ul>

<h4>Application chiffrée : les objectifs de Lucas MOREL pour PLO</h4>
<p>La PTC remise à PLO comprend la solution de base suivante :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Poste</th><th>Prix catalogue HT</th></tr>
<tr><td>Compresseur à vis 37 kW à variation de vitesse</td><td>24 500 €</td></tr>
<tr><td>Sécheur frigorifique</td><td>3 900 €</td></tr>
<tr><td>Réseau de distribution en aluminium</td><td>11 800 €</td></tr>
<tr><td>Installation et mise en service</td><td>6 200 €</td></tr>
<tr><td><strong>Total solution de base</strong></td><td><strong>46 400 € HT</strong> (55 680 € TTC)</td></tr>
<tr><td>Option récupération de chaleur</td><td>4 300 € HT</td></tr>
<tr><td>Contrat de maintenance « Sérénité » (3 ans)</td><td>2 950 € HT par an, soit 8 850 € HT sur 3 ans</td></tr>
</table>
<p>Le contrôle de gestion d'HYDRALIS évalue le <strong>coût de revient</strong> de la solution de base (achats de matériel, main-d'œuvre d'installation, déplacements) à <strong>34 800 € HT</strong>. Au prix catalogue :</p>
<ul>
<li>marge brute = 46 400 − 34 800 = <strong>11 600 €</strong> ;</li>
<li>taux de marque = marge / prix de vente HT = 11 600 / 46 400 = <strong>25,0 %</strong> ;</li>
<li>taux de marge = marge / coût d'achat (ici coût de revient) HT = 11 600 / 34 800 = <strong>33,3 %</strong>.</li>
</ul>
<p>Sandrine VIDAL fixe une règle : aucun projet d'installation sous un <strong>taux de marque de 18 %</strong>. Le prix plancher se calcule alors ainsi : prix plancher = coût de revient / (1 − taux de marque minimal) = 34 800 / 0,82 = 42 439,02 €, arrondi à <strong>42 440 € HT</strong>. Vérification : 42 440 − 34 800 = 7 640 € de marge, et 7 640 / 42 440 = 18,0 %. La remise maximale possible sur la base est donc de 46 400 − 42 440 = <strong>3 960 €</strong>, soit 8,5 % du prix catalogue.</p>

<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Niveau</th><th>Prix de la base HT</th><th>Marge</th><th>Taux de marque</th><th>Autres conditions visées</th></tr>
<tr><td>Idéal (ouverture)</td><td>46 400 €</td><td>11 600 €</td><td>25,0 %</td><td>Option récupération de chaleur au tarif (4 300 €), Sérénité 3 ans, acompte de 30 % à la commande</td></tr>
<tr><td>Réaliste</td><td>44 500 €</td><td>9 700 €</td><td>21,8 %</td><td>Option incluse, Sérénité 3 ans signée le même jour, acompte de 30 %</td></tr>
<tr><td>Plancher</td><td>42 440 €</td><td>7 640 €</td><td>18,0 %</td><td>Uniquement avec Sérénité 3 ans ; sans contrat, plancher relevé</td></tr>
</table>
<blockquote><strong>À retenir :</strong> le plancher est un <strong>seuil de décision</strong>, pas un objectif. Un commercial qui « vise le plancher » y arrive toujours, et souvent en dessous.</blockquote>

<h3>2. Identifier la MESORE (ou BATNA) de chaque partie</h3>
<p>La <strong>MESORE</strong> (meilleure solution de rechange), traduction de l'anglais BATNA (<em>Best Alternative To a Negotiated Agreement</em>), est ce que chaque partie fera si la négociation échoue. Elle détermine le <strong>rapport de force</strong> : plus votre solution de rechange est bonne, moins vous dépendez de l'accord, et plus vous pouvez être ferme.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Partie</th><th>Solutions de rechange possibles</th><th>Évaluation</th></tr>
<tr><td>PLO</td><td>1) Accepter le devis d'AirTech Distribution (39 900 € HT : compresseur 37 kW à variation de vitesse, sécheur, installation, mais sans réseau ni engagement d'économies). 2) Conserver les deux compresseurs de 2008 et louer une machine de secours pour l'été. 3) Reporter le projet à 2028.</td><td>MESORE de PLO = AirTech. Mais sans reprise du réseau, les fuites (estimées à 25 % du débit) restent : une partie des économies attendues disparaît. La MESORE de PLO est donc <strong>moins bonne qu'il n'y paraît</strong>, à condition que Lucas sache le démontrer.</td></tr>
<tr><td>HYDRALIS</td><td>1) Ne pas conclure et consacrer le temps du chantier à d'autres affaires en cours (Laboratoires Vexin Pharma, Menuiseries Picardes). 2) Proposer une offre en deux phases (compresseur et sécheur en 2027, réseau en 2028).</td><td>MESORE d'HYDRALIS = offre phasée, qui préserve la marge tout en restant dans le budget annuel du client. Le carnet de commandes est correct : Lucas n'est pas « obligé » de signer.</td></tr>
</table>
<p>Deux règles pratiques : <strong>améliorer sa propre MESORE avant l'entretien</strong> (préparer l'offre phasée, relancer d'autres prospects) et <strong>affaiblir, par des faits, la MESORE perçue de l'autre</strong> (montrer, chiffres à l'appui, ce que l'offre concurrente ne couvre pas). On ne dénigre jamais le concurrent : on compare des périmètres.</p>

<h3>3. Estimer la zone d'accord possible (ZAP)</h3>
<p>La zone d'accord possible est l'intervalle entre le plancher du vendeur et le prix maximal que l'acheteur est prêt à payer (son « point de résistance »). Si les deux se recouvrent, un accord est possible ; sinon, il faut <strong>modifier le périmètre</strong> (retirer un poste, phaser, changer de matériel) plutôt que le prix.</p>
<ul>
<li>Plancher HYDRALIS : 42 440 € HT (base).</li>
<li>Budget annoncé par Thierry LAMBERT : 42 000 € HT. Un budget annoncé est presque toujours inférieur au point de résistance réel.</li>
<li>Point de résistance estimé de PLO : environ 47 000 € HT pour la base, à condition que le coût global (TCO) démontre l'avantage sur AirTech. Indices : la direction a validé une enveloppe « énergie » dans son plan 2027, et une panne d'été coûte, selon Claire NGUYEN, environ 9 000 € de production perdue par arrêt (hypothèse).</li>
</ul>
<p>La ZAP estimée se situe donc entre <strong>42 440 € et environ 47 000 € HT</strong>. Le prix d'ouverture (46 400 €) est à l'intérieur : il est défendable. L'enjeu de l'entretien est de faire converger l'accord vers le haut de la zone, grâce à la valeur démontrée, et non vers le budget affiché.</p>
<blockquote><strong>En classe virtuelle :</strong> placez sur un axe gradué partagé à l'écran le plancher, l'objectif réaliste, le prix d'ouverture, le budget annoncé et le point de résistance estimé : ce schéma sera votre « boussole » pendant le jeu de rôle.</blockquote>
`,
    },
    {
      title: "4.2 – Concessions, centre de décision, styles et rapport de force",
      content: `
<h3>1. La liste des concessions et des contreparties chiffrées</h3>
<p>Une <strong>concession</strong> est un avantage accordé à l'autre partie (baisse de prix, service supplémentaire, délai, souplesse de paiement). Une <strong>contrepartie</strong> est ce que l'on obtient en échange (engagement de durée, volume, délai de décision, référence, conditions de paiement). Le principe de base de toute négociation professionnelle est simple : <strong>rien ne se donne, tout s'échange</strong>. La formule à employer est conditionnelle : « <em>Si</em> vous… <em>alors</em> je peux… ».</p>
<p>On prépare la liste à l'avance, en estimant pour chaque concession son <strong>coût réel pour HYDRALIS</strong> et sa <strong>valeur perçue par PLO</strong>. Les meilleures concessions sont celles qui coûtent peu et valent beaucoup pour le client.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>N°</th><th>Concession possible</th><th>Coût pour HYDRALIS</th><th>Valeur perçue par PLO</th><th>Contrepartie demandée</th></tr>
<tr><td>1</td><td>Mise en service le samedi, sans arrêt de production</td><td>≈ 900 € (heures majorées)</td><td>Très forte (pas d'arrêt des presses)</td><td>Signature avant le 30 avril</td></tr>
<tr><td>2</td><td>Formation des opérateurs de maintenance (une demi-journée)</td><td>≈ 350 €</td><td>Forte pour Claire NGUYEN</td><td>Accord pour une visite de référence par un futur client</td></tr>
<tr><td>3</td><td>Option récupération de chaleur à 3 600 € au lieu de 4 300 €</td><td>700 €</td><td>Moyenne à forte (économie de gaz)</td><td>Contrat Sérénité signé pour 3 ans</td></tr>
<tr><td>4</td><td>Audit de fuites annuel inclus dans Sérénité</td><td>≈ 600 € par an</td><td>Forte (fuites = sujet sensible)</td><td>Contrat porté de 3 à 5 ans</td></tr>
<tr><td>5</td><td>Remise de 2 % sur le matériel (28 400 € de compresseur et sécheur)</td><td>568 €</td><td>Moyenne (symbolique pour les achats)</td><td>Commande ferme et acompte de 30 % à la signature</td></tr>
<tr><td>6</td><td>Acompte ramené de 30 % à 20 %</td><td>Coût de trésorerie faible</td><td>Moyenne</td><td>Signature électronique du bon de commande sous 8 jours</td></tr>
<tr><td>7</td><td>Remise commerciale globale sur la base (jusqu'à 1 900 €)</td><td>1 900 €</td><td>Forte pour Thierry LAMBERT</td><td>Ensemble : Sérénité 3 ans + option + signature dans le mois</td></tr>
</table>
<p>Les concessions s'accordent <strong>dans l'ordre croissant de coût</strong>, par petits paliers décroissants (par exemple 2 %, puis 1 %, puis 0,5 %), ce qui signale à l'acheteur que l'on approche de la limite. Une grosse concession unique et rapide signale au contraire qu'il reste beaucoup de marge.</p>
<blockquote><strong>À retenir :</strong> chaque concession est <strong>conditionnelle, chiffrée, unique et tracée</strong>. On note en séance ce qui a été accordé et obtenu, pour pouvoir faire le récapitulatif final sans ambiguïté.</blockquote>

<h3>2. Cartographier le centre de décision de PLO</h3>
<p>En vente industrielle, on ne négocie presque jamais avec une seule personne. Le <strong>centre de décision</strong> (ou centre d'achat) réunit des acteurs aux rôles et aux motivations différents : prescripteur, utilisateur, acheteur, décideur, parfois filtre (assistante, service juridique) et influenceur (bureau d'études, conseil en énergie).</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Acteur (fictif)</th><th>Rôle</th><th>Préoccupations principales</th><th>Leviers SONCAS dominants</th><th>Attitude probable</th></tr>
<tr><td>Thierry LAMBERT, responsable achats</td><td>Acheteur, garant de la procédure (trois devis)</td><td>Prix, comparaison avec AirTech, conditions de paiement, pénalités, garanties contractuelles</td><td>Argent, Sécurité</td><td>Technique de l'acheteur : ancrage bas sur le budget, mise en concurrence, demande de remise rapide</td></tr>
<tr><td>Claire NGUYEN, responsable maintenance</td><td>Prescriptrice et utilisatrice</td><td>Fiabilité, astreinte, pièces disponibles, simplicité d'entretien, fin des pannes d'été</td><td>Sécurité, Confort</td><td>Alliée potentielle si ses contraintes sont prises au sérieux ; méfiante vis-à-vis des promesses d'économies</td></tr>
<tr><td>Olivier BRUNEAU, directeur général</td><td>Décideur final (au-delà de 40 000 €)</td><td>Retour sur investissement, continuité de production, maîtrise des coûts énergétiques, image auprès des donneurs d'ordre</td><td>Argent, Orgueil, Nouveauté</td><td>Peu de temps, veut une synthèse chiffrée et un niveau de risque clair</td></tr>
</table>
<p>Conséquences pour la préparation : un argument par acteur au minimum ; un temps de parole réservé à Claire NGUYEN pour qu'elle valide la solution technique devant ses collègues ; une synthèse de coût global en une diapositive pour Olivier BRUNEAU ; une grille de comparaison de périmètre claire pour Thierry LAMBERT, qui devra justifier son choix s'il ne retient pas le moins-disant.</p>

<h3>3. Les styles de négociation</h3>
<p>On distingue classiquement deux grandes orientations :</p>
<ul>
<li><strong>La négociation coopérative</strong> (ou intégrative, « gagnant-gagnant ») : les parties cherchent à agrandir la valeur à partager. On s'intéresse aux intérêts plutôt qu'aux positions, on propose des options (phasage, contrat plus long, service complémentaire) et on s'appuie sur des critères objectifs (consommation mesurée, coût global). Elle convient aux relations durables, ce qui est le cas d'une installation suivie par un contrat de maintenance de plusieurs années.</li>
<li><strong>La négociation compétitive</strong> (ou distributive, « gagnant-perdant ») : il s'agit de partager une valeur fixe ; chaque euro gagné par l'un est perdu par l'autre. On y rencontre ancrages extrêmes, ultimatums, pression sur les délais. Elle apparaît surtout dans les achats ponctuels et standardisés.</li>
</ul>
<p>Dans la réalité, un même entretien mêle les deux : Claire NGUYEN raisonne en coopération (« comment fiabiliser l'atelier ? »), Thierry LAMBERT adopte souvent une posture compétitive (« votre prix est 6 500 € au-dessus du concurrent »). Le technico-commercial adapte son style à son interlocuteur sans perdre son cap : coopératif sur le fond, ferme sur la valeur.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Comportement de l'acheteur</th><th>Ce qu'il cherche</th><th>Réponse professionnelle</th></tr>
<tr><td>Ancrage bas (« notre budget est de 42 000 €, pas un euro de plus »)</td><td>Fixer le point de référence de la discussion</td><td>Ne pas répondre sur le chiffre ; revenir au périmètre et au coût global ; questionner la construction du budget</td></tr>
<tr><td>Mise en concurrence (« AirTech est à 39 900 € »)</td><td>Faire baisser le prix par comparaison</td><td>Comparer les périmètres poste par poste ; demander ce que comprend l'offre concurrente</td></tr>
<tr><td>Pression sur le temps (« décidez aujourd'hui »)</td><td>Obtenir une concession sans réflexion</td><td>Rappeler ses limites, proposer un délai court et précis, ne pas improviser</td></tr>
<tr><td>Grignotage en fin d'entretien (« et vous m'offrez aussi la première visite ? »)</td><td>Ajouter une concession après l'accord</td><td>Demander une contrepartie ou rappeler que l'équilibre est atteint</td></tr>
<tr><td>Le « gentil et le méchant » (DG conciliant, acheteur dur)</td><td>Déstabiliser et faire céder</td><td>S'adresser au groupe, rester constant, récapituler par écrit</td></tr>
</table>

<h3>4. Évaluer le rapport de force</h3>
<p>Le rapport de force n'est pas une affaire de taille d'entreprise ; il dépend de la <strong>dépendance réciproque</strong> à l'accord. On l'évalue à partir de plusieurs facteurs :</p>
<ul>
<li><strong>Qualité des MESORE</strong> : celle de PLO (AirTech) est fragile sur le périmètre ; celle d'HYDRALIS (offre phasée et autres affaires) est correcte.</li>
<li><strong>Urgence</strong> : PLO doit être équipée avant l'été 2027 pour éviter les pannes ; l'urgence joue plutôt en faveur d'HYDRALIS, à condition de ne pas en abuser.</li>
<li><strong>Information</strong> : HYDRALIS dispose d'une campagne de mesure de 15 jours sur site, que le concurrent n'a pas faite.</li>
<li><strong>Différenciation</strong> : réseau, astreinte 4 h, télésurveillance Hydralis Connect, références locales.</li>
<li><strong>Relation</strong> : Claire NGUYEN apprécie le travail de mesure de Karim BENALI ; c'est un appui interne.</li>
</ul>
<p>Synthèse : rapport de force <strong>légèrement favorable à HYDRALIS</strong> sur la valeur, défavorable sur le prix facial. La stratégie qui en découle : déplacer la discussion du prix d'achat vers le coût global, et n'accorder de remise qu'en échange d'engagements qui sécurisent la relation (contrat Sérénité, délai de décision).</p>
<blockquote><strong>Conseil pour l'épreuve :</strong> rédigez votre fiche de préparation en reprenant ces quatre blocs (objectifs, MESORE et ZAP, concessions et contreparties, centre de décision). Le jury apprécie de la voir posée sur la table : elle prouve que votre négociation est pilotée et non improvisée.</blockquote>
`,
    },
    {
      title: "4.3 – Le plan d'entretien de négociation, étape par étape",
      content: `
<h3>Un entretien structuré en huit temps</h3>
<p>Un entretien de négociation réussi suit une trame connue du commercial, annoncée au client et adaptée en direct. La trame rassure les interlocuteurs, évite les digressions et permet de revenir au fil lorsqu'un acheteur tente de déplacer la discussion sur le prix dès la cinquième minute. Pour la réunion de 60 minutes prévue chez PLO à Creil, Lucas MOREL prépare le minutage suivant :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Durée</th><th>Objectif</th><th>Exemple de formulation</th></tr>
<tr><td>1. Prise de contact</td><td>5 min</td><td>Créer un climat de confiance, présenter les participants, valider l'horaire de fin</td><td>« Merci de nous recevoir tous les trois. Nous avons prévu une heure, cela vous convient-il toujours ? »</td></tr>
<tr><td>2. Rappel du contexte et validation du besoin</td><td>8 min</td><td>Reformuler la situation, les enjeux, les critères de choix ; obtenir des « oui »</td><td>« Si je résume : deux compresseurs de 2008, des fuites autour de 25 % du débit, trois pannes l'été dernier. Votre priorité est la continuité de production, puis la facture d'énergie. Est-ce toujours exact ? »</td></tr>
<tr><td>3. Présentation de la solution</td><td>10 min</td><td>Présenter la configuration retenue, en partant du besoin validé</td><td>« Pour répondre à ces deux priorités, nous proposons… »</td></tr>
<tr><td>4. Argumentation</td><td>10 min</td><td>Démontrer la valeur, acteur par acteur, avec preuves</td><td>« Pour vous, Madame NGUYEN, cela signifie… Et pour la direction, en coût global… »</td></tr>
<tr><td>5. Traitement des objections</td><td>10 min</td><td>Lever les freins techniques et financiers</td><td>« Vous avez raison d'en parler. Qu'est-ce qui vous fait penser que… ? »</td></tr>
<tr><td>6. Négociation</td><td>10 min</td><td>Échanger concessions et contreparties, converger vers l'objectif réaliste</td><td>« Si vous vous engagez sur le contrat Sérénité pour trois ans, je peux… »</td></tr>
<tr><td>7. Conclusion</td><td>5 min</td><td>Récapituler l'accord, obtenir l'engagement, fixer les étapes suivantes</td><td>« Je récapitule ce sur quoi nous sommes d'accord… Pouvons-nous valider ensemble le bon de commande ? »</td></tr>
<tr><td>8. Prise de congé</td><td>2 min</td><td>Remercier, consolider la relation, confirmer par écrit</td><td>« Je vous envoie le compte rendu et le bon de commande ce soir avant 18 h. »</td></tr>
</table>

<h3>Étape 1 – La prise de contact</h3>
<p>Les premières minutes conditionnent la suite. On applique la règle des « 4 × 20 » souvent enseignée en vente : les 20 premières secondes, les 20 premiers gestes, les 20 premiers mots, les 20 premiers centimètres (respect de l'espace). Concrètement : ponctualité, tenue adaptée au milieu industriel (chaussures de sécurité si visite d'atelier), présentation du binôme (« Karim BENALI, qui a réalisé la campagne de mesure, nous accompagne »), et <strong>annonce de l'ordre du jour</strong> pour obtenir l'accord sur la méthode.</p>

<h3>Étape 2 – Le rappel du contexte et la validation du besoin</h3>
<p>C'est l'étape la plus souvent négligée, et pourtant la plus rentable. Une reformulation précise montre que l'on a écouté, fait revenir les interlocuteurs sur leurs propres priorités et prépare l'argumentation : si le client confirme que la continuité de production prime, le prix devient un critère parmi d'autres. On termine par une <strong>question de validation fermée</strong> (« Est-ce bien cela ? ») et une <strong>question ouverte de mise à jour</strong> (« Y a-t-il eu des changements depuis notre dernière rencontre ? »). Une information nouvelle à ce stade (nouvelle presse prévue, budget revu) peut modifier toute la stratégie.</p>

<h3>Étape 3 – La présentation de la solution</h3>
<p>On présente la solution <strong>dans l'ordre des priorités du client</strong>, pas dans l'ordre du catalogue. Pour PLO : d'abord la fiabilité (compresseur à variation de vitesse, sécheur, astreinte 4 h), puis la réduction des fuites (réseau aluminium), puis l'efficacité énergétique (variation de vitesse, récupération de chaleur), enfin le suivi (télésurveillance Hydralis Connect, contrat Sérénité). On s'appuie sur la PTC partagée, page par page, sans tout lire.</p>

<h3>Étape 4 – L'argumentation</h3>
<p>Détaillée en section 4.4 : <strong>trois à quatre arguments forts</strong> valent mieux que dix arguments moyens.</p>

<h3>Étape 5 – Le traitement des objections</h3>
<p>Une objection n'est pas un refus ; c'est le plus souvent une demande d'information, un besoin de réassurance ou une manœuvre de négociation. On applique une méthode en cinq temps :</p>
<ol>
<li><strong>Accueillir</strong> : montrer que l'objection est légitime, sans la valider sur le fond (« C'est une question importante »).</li>
<li><strong>Questionner</strong> : comprendre ce qu'il y a derrière (« Qu'entendez-vous par trop cher ? Par rapport à quoi ? »).</li>
<li><strong>Reformuler</strong> : vérifier la compréhension (« Si je comprends bien, ce qui vous gêne, c'est l'écart avec l'offre d'AirTech, et non le montant en lui-même ? »).</li>
<li><strong>Répondre</strong> : avec une technique adaptée (preuve, comparaison de périmètre, coût global, témoignage, démonstration, retournement).</li>
<li><strong>Vérifier</strong> : s'assurer que l'objection est levée (« Cela répond-il à votre question ? »).</li>
</ol>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Objection de PLO</th><th>Nature probable</th><th>Technique de réponse</th></tr>
<tr><td>« AirTech est 6 500 € moins cher. »</td><td>Manœuvre de prix, comparaison incomplète</td><td>Comparaison de périmètre poste par poste, puis coût global sur 5 ans</td></tr>
<tr><td>« Vos économies d'énergie sont des promesses. »</td><td>Besoin de preuve (Sécurité)</td><td>Campagne de mesure de 15 jours, fourchette prudente de 21 000 à 38 000 kWh par an, engagement de suivi par Hydralis Connect</td></tr>
<tr><td>« Un seul compresseur au lieu de deux, c'est un risque. »</td><td>Crainte technique légitime</td><td>Démonstration : profil de consommation mesuré, un des anciens compresseurs conservé en secours, astreinte 4 h</td></tr>
<tr><td>« Nous n'avons pas le budget cette année. »</td><td>Objection de trésorerie ou d'arbitrage</td><td>Question sur l'arbitrage, proposition de phasage ou d'échéancier, rappel du coût des pannes</td></tr>
<tr><td>« Le contrat de maintenance, on le fait nous-mêmes. »</td><td>Recherche d'économie, fierté du service maintenance</td><td>Valoriser l'équipe de Claire NGUYEN, positionner Sérénité comme un renfort (pièces d'usure, astreinte, formation) et non comme un substitut</td></tr>
</table>
<blockquote><strong>À retenir :</strong> ne répondez jamais à une objection de prix par une remise immédiate. Répondez d'abord par la valeur ; la discussion sur les conditions vient ensuite, à l'étape de négociation, et toujours contre une contrepartie.</blockquote>

<h3>Étape 6 – La négociation proprement dite</h3>
<p>On y entre lorsque la solution est acceptée et que l'écart porte sur les conditions. Les règles d'or :</p>
<ul>
<li><strong>Laisser l'autre exprimer sa demande en premier</strong> lorsque c'est possible, pour en mesurer l'ampleur.</li>
<li><strong>Demander la liste complète des demandes</strong> avant de répondre (« En dehors du prix, y a-t-il d'autres points à régler ? »), pour éviter le grignotage point par point.</li>
<li><strong>Échanger en mode conditionnel</strong> : « Si…, alors… ».</li>
<li><strong>Concéder par paliers décroissants</strong>, en commençant par les concessions peu coûteuses et à forte valeur perçue.</li>
<li><strong>Savoir faire une pause</strong> : demander une interruption de cinq minutes pour consulter sa direction (Sandrine VIDAL) est un signe de sérieux, pas de faiblesse.</li>
<li><strong>Ne jamais franchir le plancher</strong> : si la ZAP n'existe pas au prix, on modifie le périmètre (offre phasée, option retirée).</li>
</ul>

<h3>Étape 7 – La conclusion</h3>
<p>On repère les <strong>signaux d'achat</strong> : questions sur les délais (« Quand pourriez-vous intervenir ? »), sur les modalités (« La facture peut-elle être scindée ? »), changement de ton, regards approbateurs échangés entre les membres du comité. On emploie alors une technique de conclusion adaptée :</p>
<ul>
<li><strong>Conclusion récapitulative</strong> : on liste les points d'accord, puis on demande la validation.</li>
<li><strong>Conclusion par l'alternative</strong> : « Préférez-vous une mise en service le samedi 5 juin ou le samedi 12 juin ? »</li>
<li><strong>Conclusion directe</strong> : « Pouvons-nous signer le bon de commande aujourd'hui ? »</li>
<li><strong>Conclusion par l'étape suivante</strong>, lorsque la décision appartient à une instance absente : « Je vous envoie le bon de commande ce soir ; pouvons-nous convenir d'un appel jeudi à 9 h pour le valider ? »</li>
</ul>
<p>Sur le plan juridique, le contrat est conclu par la rencontre d'une offre et d'une acceptation (Code civil, article 1113). Le devis d'HYDRALIS porte une durée de validité : selon l'article 1116, l'offre ne peut être rétractée avant l'expiration du délai fixé par son auteur ou, à défaut, d'un délai raisonnable. D'où l'intérêt de mentionner clairement « offre valable 30 jours » et de remettre un bon de commande actualisé après négociation. La signature électronique a la même valeur que la signature manuscrite lorsque les conditions des articles 1366 et 1367 du Code civil sont réunies (identification de la personne, garantie de l'intégrité de l'acte), dans le cadre du règlement eIDAS (UE) n° 910/2014, qui distingue signature simple, avancée et qualifiée.</p>

<h3>Étape 8 – La prise de congé</h3>
<p>On remercie, on rappelle les prochaines étapes et leurs responsables, on évite de prolonger l'échange une fois l'accord obtenu (risque de remise en cause) et l'on confirme par écrit le jour même. Le compte rendu, saisi aussi dans le CRM, reprend les points d'accord, les concessions et contreparties, les points en suspens et le calendrier.</p>
<blockquote><strong>Conseil pour l'épreuve :</strong> dans la négociation orale, annoncez votre plan dès la prise de contact (« Je vous propose de revenir rapidement sur votre besoin, puis de vous présenter notre solution et d'en discuter les conditions »). Terminez toujours par un récapitulatif chiffré : c'est la preuve que vous avez maîtrisé l'échange.</blockquote>
`,
    },
    {
      title: "4.4 – Argumenter la solution : CAP, preuves, SONCAS et coût global",
      content: `
<h3>La structure d'un argument : CAP ou CAB, plus une preuve</h3>
<p>Un argument efficace relie une donnée technique à un intérêt du client. On utilise la structure <strong>CAP</strong> (Caractéristique – Avantage – Preuve), souvent enrichie en <strong>CAB</strong> (Caractéristique – Avantage – Bénéfice) complétée d'une preuve :</p>
<ul>
<li><strong>Caractéristique</strong> : ce qu'est le produit ou le service, de façon objective (« compresseur à variation de vitesse »).</li>
<li><strong>Avantage</strong> : ce que la caractéristique permet de faire, en général (« le moteur ajuste sa vitesse à la demande d'air »).</li>
<li><strong>Bénéfice</strong> : ce que cela apporte <strong>à ce client</strong>, dans sa situation (« vous ne payez plus l'électricité d'un compresseur qui tourne à vide la nuit, quand une partie seulement des presses fonctionne »).</li>
<li><strong>Preuve</strong> : ce qui rend l'affirmation crédible (mesure sur site, fiche technique, référence client, démonstration, garantie contractuelle).</li>
</ul>
<p>La phrase de liaison est essentielle : « ce qui signifie pour vous que… », « concrètement, dans votre atelier… ». Sans bénéfice personnalisé, l'argument reste une fiche technique récitée.</p>

<h4>Exemple complet</h4>
<blockquote>« Le compresseur que nous proposons est équipé d'un variateur de vitesse <em>(caractéristique)</em>. Il adapte en permanence son débit à la demande réelle de l'atelier <em>(avantage)</em>. Pour PLO, cela signifie que la nuit, quand l'équipe réduite ne fait tourner que quatre presses, vous ne payez plus l'énergie de deux machines de 30 kW en marche à vide <em>(bénéfice)</em>. Notre campagne de mesure de 15 jours chez vous montre que les compresseurs actuels fonctionnent à vide 38 % du temps : c'est ce gisement qui fonde notre estimation d'économie <em>(preuve)</em>. »</blockquote>

<h3>Personnaliser l'argumentaire selon le SONCAS</h3>
<p>Le <strong>SONCAS</strong> (Sécurité, Orgueil, Nouveauté, Confort, Argent, Sympathie), parfois complété d'un E pour Environnement (SONCASE), aide à repérer les motivations dominantes de chaque interlocuteur. Un même produit s'argumente différemment selon le levier visé.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Levier</th><th>Interlocuteur visé chez PLO</th><th>Argument adapté</th><th>Preuve</th></tr>
<tr><td>Sécurité</td><td>Claire NGUYEN</td><td>Astreinte 4 h, pièces d'usure incluses, ancien compresseur conservé en secours : la production ne s'arrête plus l'été</td><td>Conditions du contrat Sérénité, délai moyen d'intervention constaté chez les clients d'HYDRALIS</td></tr>
<tr><td>Confort</td><td>Claire NGUYEN</td><td>Télésurveillance Hydralis Connect : alertes sur smartphone, maintenance planifiée, moins d'interventions d'urgence la nuit</td><td>Démonstration de l'interface en séance</td></tr>
<tr><td>Argent</td><td>Thierry LAMBERT, Olivier BRUNEAU</td><td>Coût global sur 5 ans inférieur à l'offre concurrente, économie annuelle d'énergie estimée entre 3 780 € et 6 840 € HT</td><td>Tableau de coût global, hypothèses écrites</td></tr>
<tr><td>Orgueil</td><td>Olivier BRUNEAU</td><td>Un atelier d'air comprimé moderne et mesuré, présentable lors des audits de ses donneurs d'ordre</td><td>Rapport énergétique annuel fourni par Hydralis Connect</td></tr>
<tr><td>Nouveauté</td><td>Olivier BRUNEAU</td><td>Variation de vitesse et récupération de chaleur pour chauffer l'eau des vestiaires</td><td>Visite d'une installation de référence</td></tr>
<tr><td>Sympathie</td><td>Tous</td><td>Interlocuteurs identifiés, technicien qui connaît déjà le site, entreprise régionale</td><td>Présence de Karim BENALI, ancienneté de la relation</td></tr>
<tr><td>Environnement</td><td>Olivier BRUNEAU</td><td>Réduction de la consommation électrique et des fuites, chaleur valorisée</td><td>Bilan des kWh évités suivi chaque année</td></tr>
</table>

<h3>La démonstration</h3>
<p>Une démonstration vaut souvent mieux qu'un long discours, à condition d'être préparée. Trois formes sont utilisables chez PLO :</p>
<ul>
<li><strong>La démonstration par la mesure</strong> : présenter le graphique de la campagne de 15 jours (débit, pression, temps de marche à vide) et superposer la courbe qu'aurait suivie un compresseur à variation de vitesse.</li>
<li><strong>La démonstration de l'outil</strong> : ouvrir Hydralis Connect sur un compte de démonstration et montrer une alerte de dérive du point de rosée du sécheur.</li>
<li><strong>La démonstration physique</strong> : apporter un tronçon de réseau aluminium avec ses raccords rapides et le comparer à un tube d'acier galvanisé corrodé démonté sur une installation ancienne ; l'argument sur les fuites devient visible.</li>
</ul>
<p>Règles : faire manipuler (impliquer Claire NGUYEN), tester le matériel avant la réunion, lier chaque geste à un bénéfice, limiter la démonstration à cinq minutes.</p>

<h3>Les références clients</h3>
<p>Une référence est une preuve sociale : « des entreprises comparables nous ont fait confiance et en sont satisfaites ». Elle doit être <strong>comparable</strong> (secteur, taille, problème), <strong>vérifiable</strong> (accord du client référent pour être cité ou visité) et <strong>chiffrée</strong>. Dans notre cas, HYDRALIS peut citer, avec leur accord, trois clients fictifs :</p>
<ul>
<li><strong>Menuiseries Picardes</strong> : remplacement de deux compresseurs à vitesse fixe par une machine à variation de vitesse, réseau refait ; consommation électrique de l'air comprimé réduite d'environ 24 % sur la première année de suivi.</li>
<li><strong>Boulangerie industrielle de Mareuil</strong> : récupération de chaleur sur le compresseur pour préchauffer l'eau de lavage ; aucun arrêt non planifié depuis la mise en service.</li>
<li><strong>Laboratoires Vexin Pharma</strong> : télésurveillance et contrat de maintenance avec astreinte 4 h ; exigences de traçabilité satisfaites lors des audits qualité.</li>
</ul>
<p>Attention : on ne cite jamais un client sans son autorisation et l'on ne communique ni ses prix ni ses données confidentielles. Une fausse référence ou un chiffre inventé présenté comme réel constitue une pratique commerciale trompeuse et détruit la confiance dès qu'elle est découverte.</p>

<h3>Faire parler les chiffres : économies, coût global et retour sur investissement</h3>
<p>Face à un acheteur, le prix d'achat est un chiffre isolé ; le <strong>coût global de possession</strong> (TCO, <em>Total Cost of Ownership</em>) replace ce chiffre dans la durée : investissement, énergie, maintenance, pannes, durée de vie. Pour l'air comprimé, l'énergie représente généralement la plus grande part du coût d'un compresseur sur sa durée de vie, bien plus que son prix d'achat : c'est l'argument central de Lucas.</p>

<h4>Hypothèses (à écrire noir sur blanc devant le client)</h4>
<ul>
<li>Prix de l'électricité retenu : 0,18 € HT par kWh (hypothèse, à ajuster selon le contrat de fourniture de PLO).</li>
<li>Économie d'énergie de la solution HYDRALIS : entre 21 000 et 38 000 kWh par an ; valeur centrale retenue : 30 000 kWh.</li>
<li>Économie d'énergie de l'offre AirTech (compresseur neuf, réseau conservé avec ses fuites) : estimée à 17 000 kWh par an en valeur centrale, 12 000 kWh en hypothèse basse.</li>
<li>Contrat de maintenance : 2 950 € HT par an chez HYDRALIS ; 2 700 € HT par an estimés pour un contrat équivalent chez le concurrent (hypothèse).</li>
<li>Horizon d'analyse : 5 ans ; contrat Sérénité supposé renouvelé au même prix après 3 ans.</li>
</ul>
<p>Valorisation des économies d'énergie de la solution HYDRALIS : 21 000 × 0,18 = <strong>3 780 €</strong> ; 30 000 × 0,18 = <strong>5 400 €</strong> ; 38 000 × 0,18 = <strong>6 840 € HT par an</strong>.</p>

<h4>Comparaison du coût global sur 5 ans (valeur centrale)</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Poste (€ HT)</th><th>HYDRALIS (base)</th><th>AirTech</th></tr>
<tr><td>Investissement</td><td>46 400</td><td>39 900</td></tr>
<tr><td>Maintenance sur 5 ans</td><td>5 × 2 950 = 14 750</td><td>5 × 2 700 = 13 500</td></tr>
<tr><td>Économies d'énergie sur 5 ans (à déduire)</td><td>− 5 × 5 400 = − 27 000</td><td>− 5 × 3 060 = − 15 300</td></tr>
<tr><td><strong>Coût net sur 5 ans</strong></td><td><strong>34 150</strong></td><td><strong>38 100</strong></td></tr>
</table>
<p>Calcul pour AirTech : 17 000 × 0,18 = 3 060 € par an. Écart : 38 100 − 34 150 = <strong>3 950 € en faveur d'HYDRALIS</strong> sur 5 ans, alors que son prix d'achat est supérieur de 6 500 €.</p>
<p><strong>Test de robustesse en hypothèse basse</strong> : HYDRALIS 21 000 kWh, soit 3 780 € par an et 18 900 € sur 5 ans, d'où 46 400 + 14 750 − 18 900 = 42 250 € ; AirTech 12 000 kWh, soit 2 160 € par an et 10 800 € sur 5 ans, d'où 39 900 + 13 500 − 10 800 = 42 600 €. Même dans le scénario le plus prudent, les deux offres sont à peu près équivalentes et HYDRALIS reste légèrement moins coûteuse (350 €). Montrer ce test au client est un gage d'honnêteté : il voit que l'argument ne repose pas sur une hypothèse flatteuse.</p>

<h4>Retour sur investissement par rapport au statu quo</h4>
<p>En 2026, PLO a dépensé environ 5 200 € HT en réparations sur ses deux compresseurs (donnée communiquée par Claire NGUYEN). Gain annuel de la solution HYDRALIS par rapport au statu quo : 5 400 € d'énergie + 5 200 € de réparations évitées = 10 600 €, moins 2 950 € de contrat Sérénité, soit <strong>7 650 € par an</strong>. Délai de retour : 46 400 / 7 650 ≈ <strong>6,1 ans</strong>. Si l'on retient en plus un arrêt de production évité par an (environ 9 000 € selon l'estimation du client), le gain annuel atteint 16 650 € et le délai de retour tombe à 46 400 / 16 650 ≈ <strong>2,8 ans</strong>. L'option de récupération de chaleur (4 300 €), qui économiserait environ 2 100 € de gaz par an selon l'étude d'HYDRALIS, se rembourse en un peu plus de deux ans (4 300 / 2 100 ≈ 2,0 ans).</p>
<blockquote><strong>À retenir :</strong> un chiffre convainc s'il est <strong>sourcé, prudent et vérifiable</strong>. Présentez toujours une fourchette, écrivez les hypothèses, faites valider par le client les données qui viennent de lui (coût d'un arrêt, réparations) et ne garantissez jamais une économie que vous ne pouvez pas mesurer. Si HYDRALIS s'engage contractuellement sur un niveau d'économie, la clause doit prévoir la méthode de mesure.</blockquote>

<h3>Construire l'argumentaire écrit</h3>
<p>L'argumentaire se présente en tableau (cible, caractéristique, bénéfice, preuve). Il ne se récite pas : on y puise selon ce que dit le client, et l'on garde l'argument le plus fort pour la fin ou pour l'objection principale.</p>
`,
    },
    {
      title: "4.5 – Négocier en visioconférence",
      content: `
<h3>Pourquoi la visioconférence change la négociation</h3>
<p>De plus en plus d'entretiens se tiennent à distance, notamment pour une deuxième réunion ou lorsque le décideur est en déplacement. La visioconférence réduit les signaux non verbaux, rend les silences plus pesants, favorise la distraction (messagerie, autre écran) et complique la gestion de plusieurs interlocuteurs. Elle impose donc des règles propres.</p>

<h3>Avant la réunion</h3>
<ul>
<li>Envoyer une invitation avec ordre du jour, durée et lien unique ; demander qui participera et sur quel appareil.</li>
<li>Tester l'outil (Google Meet, Zoom ou Microsoft Teams selon les habitudes du client), la caméra à hauteur des yeux, le micro-casque, l'éclairage de face, un arrière-plan neutre.</li>
<li>Préparer les documents à partager dans l'ordre d'utilisation : PTC, graphique de mesure, tableau de coût global ; fermer les autres onglets et les notifications.</li></ul>

<h3>Pendant la réunion</h3>
<ul>
<li><strong>Partager la PTC avec méthode</strong> : annoncer ce que l'on montre, zoomer sur le tableau utile, arrêter le partage pour revenir aux visages au moment de la négociation ; un écran partagé en permanence empêche d'observer les réactions.</li>
<li><strong>Gérer plusieurs interlocuteurs</strong> : saluer et nommer chacun, poser des questions nominatives (« Madame NGUYEN, la question de la pointe de consommation vous semble-t-elle réglée ? »), faire des tours de table, repérer celui qui coupe sa caméra au moment du prix.</li>
<li><strong>Rythmer davantage</strong> : séquences de 8 à 10 minutes, synthèses intermédiaires, questions de validation plus fréquentes qu'en présentiel.</li>
<li><strong>Utiliser les outils avec prudence</strong> : la conversation écrite sert à transmettre un lien ou un chiffre, jamais à négocier ; on ne déclenche pas d'enregistrement sans l'accord exprès des participants.</li>
<li><strong>Respecter le silence</strong> après l'annonce d'un prix, même s'il paraît plus long à l'écran.</li>
</ul>

<h3>Après la réunion</h3>
<p>Le compte rendu écrit, encore plus indispensable à distance, part dans les deux heures (accords, concessions, contreparties, prochaine étape) ; le bon de commande peut être signé électroniquement.</p>
<blockquote><strong>En classe virtuelle :</strong> pendant le module 2, vous jouerez une négociation en visioconférence à trois (commercial, acheteur, responsable maintenance). Le formateur observera le partage d'écran, les questions nominatives et la qualité du récapitulatif final.</blockquote>
`,
    },
    {
      title: "4.6 – Quiz de fin de chapitre",
      content: `
<p><strong>1. On entre dans la phase de négociation lorsque :</strong><br />A. le client exprime son premier besoin<br />B. la solution est acceptée et l'écart porte sur les conditions<br />C. l'acheteur annonce son budget<br />D. le devis est envoyé</p>
<p><strong>2. Que signifie MESORE ?</strong><br />A. Marge estimée sur remise<br />B. Meilleure solution de rechange en cas d'échec de la négociation<br />C. Méthode de reformulation<br />D. Mesure du rapport de force</p>
<p><strong>3. Coût de revient 34 800 €, taux de marque minimal 18 %. Le prix plancher est d'environ :</strong><br />A. 41 064 €<br />B. 42 440 €<br />C. 40 800 €<br />D. 46 400 €</p>
<p><strong>4. Au prix de 46 400 € HT pour un coût de 34 800 €, le taux de marge est de :</strong><br />A. 25,0 %<br />B. 33,3 %<br />C. 18,0 %<br />D. 11,6 %</p>
<p><strong>5. La zone d'accord possible est :</strong><br />A. l'écart entre le prix catalogue et le prix plancher<br />B. l'intervalle entre le plancher du vendeur et le point de résistance de l'acheteur<br />C. le budget annoncé par l'acheteur<br />D. la remise maximale autorisée</p>
<p><strong>6. La bonne formulation d'une concession est :</strong><br />A. « Je vous fais 5 % pour vous faire plaisir. »<br />B. « Si vous signez le contrat Sérénité sur trois ans, alors je peux inclure la formation. »<br />C. « D'accord pour 10 %. »<br />D. « Je vais voir ce que je peux faire. »</p>
<p><strong>7. Dans le centre de décision de PLO, Claire NGUYEN est surtout :</strong><br />A. décideuse finale<br />B. filtre<br />C. prescriptrice et utilisatrice<br />D. acheteuse</p>
<p><strong>8. Dans la structure CAB, le bénéfice est :</strong><br />A. la donnée technique objective<br />B. ce que la caractéristique apporte à ce client dans sa situation<br />C. la marge réalisée par le vendeur<br />D. la preuve chiffrée</p>
<p><strong>9. Économie de 30 000 kWh par an à 0,18 € HT le kWh :</strong><br />A. 540 €<br />B. 5 400 €<br />C. 3 780 €<br />D. 6 840 €</p>
<p><strong>10. Selon l'article 1112-1 du Code civil, le devoir d'information :</strong><br />A. oblige le vendeur à révéler son prix plancher<br />B. ne porte pas sur l'estimation de la valeur de la prestation<br />C. ne s'applique pas entre professionnels<br />D. remplace les CGV</p>
<p><strong>11. En visioconférence, au moment de négocier, il est conseillé de :</strong><br />A. garder la PTC partagée en permanence<br />B. négocier par la conversation écrite<br />C. arrêter le partage d'écran pour revenir aux visages<br />D. enregistrer la réunion sans prévenir</p>
<p><strong>12. Un acheteur exige un paiement à 90 jours date de facture. Vous :</strong><br />A. acceptez contre une remise<br />B. refusez, car le délai convenu ne peut dépasser 60 jours à compter de l'émission de la facture<br />C. acceptez si le montant dépasse 40 000 €<br />D. laissez la décision au client</p>

<h3>Corrigé</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>On ne négocie pas un besoin : on négocie les conditions d'une solution acceptée.</td></tr>
<tr><td>2</td><td>B</td><td>Traduction de BATNA : ce que l'on fera si l'accord échoue ; elle fonde le rapport de force.</td></tr>
<tr><td>3</td><td>B</td><td>34 800 / (1 − 0,18) = 42 439,02, arrondi à 42 440 €. La réponse A applique à tort 18 % au coût.</td></tr>
<tr><td>4</td><td>B</td><td>Marge 11 600 / coût 34 800 = 33,3 %. Le taux de marque, lui, vaut 25,0 %.</td></tr>
<tr><td>5</td><td>B</td><td>Si plancher et point de résistance ne se recouvrent pas, il faut modifier le périmètre.</td></tr>
<tr><td>6</td><td>B</td><td>Concession conditionnelle, liée à une contrepartie précise.</td></tr>
<tr><td>7</td><td>C</td><td>Elle définit le besoin technique et vit avec l'installation ; le DG décide.</td></tr>
<tr><td>8</td><td>B</td><td>Le bénéfice personnalise l'avantage ; la preuve le rend crédible.</td></tr>
<tr><td>9</td><td>B</td><td>30 000 × 0,18 = 5 400 € HT par an.</td></tr>
<tr><td>10</td><td>B</td><td>On doit les informations déterminantes, pas son estimation de la valeur ni sa marge.</td></tr>
<tr><td>11</td><td>C</td><td>Le visage des interlocuteurs est la seule source de signaux non verbaux à distance.</td></tr>
<tr><td>12</td><td>B</td><td>Article L441-10 du Code de commerce : 60 jours à compter de l'émission de la facture au plus (ou 45 jours fin de mois par dérogation).</td></tr>
</table>
`,
    },
    {
      title: "4.7 – Cas pratique corrigé : préparer la négociation avec PLO et bâtir l'argumentaire",
      content: `
<h3>Contexte</h3>
<p>Vous êtes Lucas MOREL, technico-commercial d'HYDRALIS ÉQUIPEMENTS (entreprise fictive). Le comité de PLASTIQUES DE L'OISE (fictive) vous reçoit dans dix jours pour négocier la solution complète : base à 46 400 € HT et option de récupération de chaleur à 4 300 € HT, soit un ensemble de 50 700 € HT (60 840 € TTC), plus le contrat Sérénité à 2 950 € HT par an sur trois ans. Coût de revient de l'ensemble : 37 800 € HT (34 800 € pour la base, 3 000 € pour l'option). Règle de la direction : taux de marque minimal de 18 %. Budget annoncé par Thierry LAMBERT : 42 000 € HT. Offre AirTech : 39 900 € HT sans réseau. Données de la section 4.4 utilisables.</p>

<h3>Consigne</h3>
<ol>
<li>Calculez la marge, le taux de marque et le taux de marge de l'ensemble au prix catalogue, puis fixez vos objectifs idéal, réaliste et plancher.</li>
<li>Identifiez la MESORE de chaque partie et estimez la zone d'accord possible.</li>
<li>Construisez un tableau de cinq concessions avec leur coût, leur valeur perçue et la contrepartie demandée.</li>
<li>Cartographiez le centre de décision et déduisez votre stratégie et votre style de négociation.</li>
<li>Rédigez un argumentaire CAP de six arguments, chacun destiné à un interlocuteur identifié.</li>
<li>Rédigez votre phrase d'annonce du prix et votre phrase de conclusion.</li>
</ol>

<h3>Corrigé</h3>
<h4>Question 1 – Chiffres et objectifs</h4>
<p>Marge au catalogue : 50 700 − 37 800 = 12 900 €. Taux de marque : 12 900 / 50 700 = 25,4 %. Taux de marge : 12 900 / 37 800 = 34,1 %. Plancher : 37 800 / 0,82 = 46 097,56, arrondi à <strong>46 100 € HT</strong> (vérification : 8 300 / 46 100 = 18,0 %). Objectif idéal : 50 700 € HT, Sérénité 3 ans, acompte de 30 %. Objectif réaliste : <strong>48 600 € HT</strong> (remise de 2 100 €, soit 4,1 %), marge 10 800 €, taux de marque 22,2 %, Sérénité 3 ans signée. Plancher accessible uniquement avec Sérénité sur 3 ans.</p>

<h4>Question 2 – MESORE et ZAP</h4>
<p>MESORE de PLO : l'offre AirTech (moins chère à l'achat, mais fuites conservées et coût global supérieur de 3 950 € sur 5 ans en valeur centrale). MESORE d'HYDRALIS : offre phasée (compresseur et sécheur en 2027, réseau en 2028) et autres affaires en cours. ZAP estimée : de 46 100 € (plancher) à environ 51 000 € pour l'ensemble (point de résistance estimé de 47 000 € sur la base, plus l'option, dont le retour en deux ans environ la rend facile à justifier). Le budget de 42 000 € est inférieur même au plancher de la base seule (42 440 €) : on ne descend pas, on déplace la discussion vers le coût global ou, à défaut, vers le phasage.</p>

<h4>Question 3 – Concessions et contreparties</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Concession</th><th>Coût</th><th>Valeur perçue</th><th>Contrepartie</th></tr>
<tr><td>Mise en service un samedi</td><td>≈ 900 €</td><td>Très forte (maintenance)</td><td>Signature avant le 30 avril</td></tr>
<tr><td>Formation des techniciens de PLO</td><td>≈ 350 €</td><td>Forte (maintenance)</td><td>Visite de référence autorisée</td></tr>
<tr><td>Acompte de 30 % ramené à 20 %</td><td>Faible (trésorerie)</td><td>Moyenne (achats)</td><td>Signature électronique sous 8 jours</td></tr>
<tr><td>Audit de fuites annuel inclus</td><td>≈ 600 € par an</td><td>Forte (DG, maintenance)</td><td>Contrat Sérénité porté à 5 ans</td></tr>
<tr><td>Remise jusqu'à 2 100 € sur l'ensemble</td><td>2 100 €</td><td>Forte (achats)</td><td>Paquet complet : option + Sérénité 3 ans + signature dans le mois</td></tr>
</table>

<h4>Question 4 – Centre de décision et stratégie</h4>
<p>Thierry LAMBERT (acheteur, Argent et Sécurité) : grille de comparaison de périmètre et TCO. Claire NGUYEN (prescriptrice et utilisatrice, Sécurité et Confort) : alliée, à faire valider la solution devant le comité. Olivier BRUNEAU (décideur, Argent, Orgueil, Nouveauté) : synthèse en une page, délai de retour, image. Stratégie : coopérative sur le fond (intérêts communs : continuité de production, maîtrise de l'énergie), ferme sur la valeur ; concessions en paquet, par paliers décroissants, jamais sous 46 100 €.</p>

<h4>Question 5 – Argumentaire CAP de six arguments</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Cible</th><th>Caractéristique</th><th>Avantage / bénéfice pour PLO</th><th>Preuve</th></tr>
<tr><td>Claire NGUYEN</td><td>Compresseur 37 kW à variation de vitesse</td><td>Débit ajusté à la demande ; plus de marche à vide la nuit</td><td>Mesure sur 15 jours : marche à vide 38 % du temps</td></tr>
<tr><td>Claire NGUYEN</td><td>Réseau aluminium à raccords rapides</td><td>Fuites fortement réduites, pression stable aux presses</td><td>Démonstration du tronçon ; référence Menuiseries Picardes</td></tr>
<tr><td>Claire NGUYEN</td><td>Contrat Sérénité, astreinte 4 h</td><td>Fin des arrêts d'été non maîtrisés ; équipe interne soulagée</td><td>Conditions contractuelles écrites ; référence Laboratoires Vexin Pharma</td></tr>
<tr><td>Thierry LAMBERT</td><td>Offre complète, prix ferme 30 jours</td><td>Coût net sur 5 ans de 34 150 € contre 38 100 € pour l'offre sans réseau</td><td>Tableau de TCO, hypothèses écrites, test en hypothèse basse</td></tr>
<tr><td>Olivier BRUNEAU</td><td>Récupération de chaleur</td><td>Eau des vestiaires chauffée gratuitement, environ 2 100 € de gaz par an, retour en deux ans environ</td><td>Étude HYDRALIS ; référence Boulangerie industrielle de Mareuil</td></tr>
<tr><td>Olivier BRUNEAU</td><td>Télésurveillance Hydralis Connect</td><td>Consommation mesurée, bilan à six mois, données présentables aux donneurs d'ordre</td><td>Démonstration sur compte de test</td></tr>
</table>

<h4>Question 6 – Annonce du prix et conclusion</h4>
<p>Annonce : « L'ensemble représente un investissement de 50 700 € HT, qui, d'après nos mesures, réduit votre coût net sur cinq ans par rapport à une solution sans reprise du réseau. » (puis silence). Conclusion : « Je récapitule : solution complète à 48 600 € HT, Sérénité sur trois ans, mise en service un samedi. Préférez-vous le samedi 5 juin ou le samedi 12 juin ? »</p>

<h3>Barème sur 20</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Points</th></tr>
<tr><td>1. Chiffres et objectifs exacts</td><td>4</td></tr>
<tr><td>2. MESORE et ZAP argumentées</td><td>3</td></tr>
<tr><td>3. Concessions conditionnelles chiffrées</td><td>3</td></tr>
<tr><td>4. Centre de décision et stratégie</td><td>3</td></tr>
<tr><td>5. Six arguments CAP personnalisés et prouvés</td><td>5</td></tr>
<tr><td>6. Annonce du prix et conclusion</td><td>2</td></tr>
</table>

<h3>Ce que le formateur évaluera</h3>
<ul>
<li>L'exactitude des calculs (distinction taux de marque / taux de marge) et le respect du plancher.</li>
<li>Le lien systématique entre chaque concession et une contrepartie.</li>
<li>La personnalisation des arguments selon l'interlocuteur et le SONCAS, avec une preuve crédible et honnête.</li>
<li>La cohérence d'ensemble de la fiche, utilisable telle quelle pour la négociation orale de l'épreuve.</li>
</ul>
`,
    },
  ],
};
