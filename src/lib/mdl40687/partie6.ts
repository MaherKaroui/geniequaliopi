import type { CourseChapter } from "../courseContent";

export const MDL40687_PARTIE6: CourseChapter[] = [
  {
    title: "Chapitre 11 – Préparer les épreuves professionnelles et sujet blanc corrigé de l'épreuve E22",
    description:
      "Ce chapitre prépare l'apprenti aux épreuves professionnelles du BAC PRO Métiers de la logistique (RNCP40687) : E31, E21, E22, E32 et évaluation du projet. Il présente les modalités selon l'habilitation du CFA au CCF, des trames, une méthode de travail et un planning de révision, puis propose un sujet blanc complet de l'épreuve E22 (3 h) avec son corrigé détaillé, un quiz et un cas pratique corrigé. Fil rouge : ALPIDIS LOGISTIQUE, entreprise fictive.",
    sections: [
      {
        title: "11.1 – Vue d'ensemble des épreuves professionnelles",
        content: `
<h3>Un diplôme en blocs, une épreuve par bloc</h3>
<p>Le BAC PRO Métiers de la logistique (RNCP40687, niveau 4) a été créé par l'arrêté du 8 janvier 2025. La première session d'examen du nouveau diplôme a lieu en 2028 : c'est donc celle des apprentis de la session d'EVOLUTECH CFA (Corbas) qui démarre le 20/11/2026. Le diplôme est organisé en <strong>unités capitalisables</strong> : une unité correspond à un bloc de compétences et à une épreuve. Un bloc est acquis lorsque la note obtenue est au moins égale à 10/20 ; le diplôme est obtenu avec une moyenne générale d'au moins 10/20 (coefficient total 29).</p>
<p>Les épreuves professionnelles pèsent lourd : E21 (coef 4), E22 (coef 5), E31 (coef 4) et E32 (coef 2), soit <strong>15 points de coefficient sur 29</strong>, plus de la moitié du total. S'y ajoute l'évaluation du projet.</p>
<h3>Tableau des épreuves professionnelles</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Épreuve</th><th>Bloc évalué</th><th>Coef</th><th>Apprenti d'un CFA habilité au CCF</th><th>Apprenti d'un CFA non habilité au CCF</th></tr>
<tr><td>E21 Mise en œuvre coordonnée des activités logistiques pour la satisfaction du client</td><td>BC02</td><td>4</td><td>Ponctuel pratique 1 h 40 sur plateau technique</td><td>Idem</td></tr>
<tr><td>E22 Contribution responsable à l'efficacité des activités logistiques d'une organisation</td><td>BC03</td><td>5</td><td>Ponctuel écrit 3 h, sujet national</td><td>Idem</td></tr>
<tr><td>E31 Réalisation des opérations logistiques dans un environnement sécurisé</td><td>BC01</td><td>4</td><td>CCF : 0,7 × situation 1 + 0,3 × situation 2</td><td>Ponctuel oral 40 min</td></tr>
<tr><td>E32 Conduite en sécurité d'engins de manutention</td><td>BC04</td><td>2</td><td>CCF</td><td>Ponctuel écrit et pratique 4 h 40</td></tr>
</table>
<h3>Quelle colonne vous concerne ?</h3>
<p>Pour un apprenti, tout dépend de l'<strong>habilitation du CFA au contrôle en cours de formation (CCF)</strong>. Si le CFA est habilité, E31 et E32 sont évaluées en CCF, au fil de la formation ; sinon, elles sont passées en épreuves ponctuelles terminales. Pour EVOLUTECH CFA, les modalités sont fixées <strong>selon l'habilitation du CFA au CCF</strong> : demandez dès la rentrée à votre formateur référent, Adam BOUZAIANE, la colonne qui vous concerne et le calendrier des situations d'évaluation. E21 et E22 sont, dans tous les cas, des épreuves ponctuelles.</p>
<p>Les épreuves E21 et E22 sont corrigées par des enseignants d'économie-gestion ; les critères d'évaluation sont les indicateurs de réussite des blocs 2 et 3 du référentiel. Lire ces indicateurs, c'est connaître à l'avance ce que le correcteur regarde.</p>
<h3>Les quatre réflexes de l'apprenti candidat</h3>
<ul>
<li><strong>Tout tracer en entreprise</strong> : chez ALPIDIS LOGISTIQUE (entreprise fictive), chaque activité réalisée (réception, inventaire, préparation, chargement) doit laisser une trace dans le livret de compétences.</li>
<li><strong>Relier chaque geste à une compétence</strong> : « j'ai contrôlé 24 palettes à réception » devient « j'ai traité les opérations de réception selon les procédures (BC01) ».</li>
<li><strong>S'entraîner aux formats</strong> : écrit de 3 h, oral de 40 min, pratique de 1 h 40, QCM de 100 questions.</li>
<li><strong>Anticiper</strong> : un dossier prévention ne s'écrit pas la veille.</li>
</ul>
` },
      {
        title: "11.2 – L'épreuve E31 : situations, trames et conseils",
        content: `
<h3>E31 en CCF : deux situations</h3>
<p>Lorsque le CFA est habilité au CCF, la note de E31 se calcule ainsi : <strong>note E31 = 0,7 × situation 1 + 0,3 × situation 2</strong>.</p>
<h4>Situation 1 : suivi des pratiques professionnelles</h4>
<p>Elle s'appuie sur le <strong>livret de compétences</strong> renseigné tout au long de la formation (au CFA et en entreprise) et sur des <strong>bilans de scénarios</strong> professionnels. Les bilans de scénarios comprennent notamment un schéma de la supply chain dans laquelle s'inscrit l'activité et une courte présentation rédigée (de l'ordre de 150 mots). Vérifiez toujours la consigne exacte de la session auprès du CFA.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Rubrique du bilan de scénario</th><th>Contenu attendu (exemple ALPIDIS)</th></tr>
<tr><td>Contexte</td><td>Client GOURMETS DU RHÔNE, réception de 18 palettes d'épicerie fine, quai 4</td></tr>
<tr><td>Schéma de la supply chain</td><td>Fournisseur, transporteur, ALPIDIS (réception, stockage, préparation), transporteur, épiceries clientes ; flux physiques, flux d'information (EDI, WMS LogiFlex), flux financiers</td></tr>
<tr><td>Présentation (environ 150 mots)</td><td>Rôle de l'opérateur, enjeux (DDM, numéros de lot), position de l'activité dans la chaîne</td></tr>
<tr><td>Activités réalisées</td><td>Contrôle quantitatif et qualitatif, saisie dans le WMS, mise en stock FEFO</td></tr>
<tr><td>Règles de sécurité appliquées</td><td>Protocole de sécurité chargement et déchargement, EPI, circulation piétons et engins</td></tr>
<tr><td>Bilan et axes de progrès</td><td>Écarts constatés, réserves émises, ce que je ferais autrement</td></tr>
</table>
<h4>Situation 2 : dossier prévention des risques et des dangers</h4>
<p>Le candidat produit un dossier de <strong>10 pages maximum</strong> comprenant la <strong>description d'une situation à risque</strong> (au moins 300 mots) et un <strong>écrit réflexif</strong> (au moins 300 mots). Le cas pratique de fin de chapitre détaille la méthode.</p>
<h3>E31 en ponctuel : oral de 40 minutes</h3>
<p>Pour l'apprenti d'un CFA non habilité au CCF, E31 est un <strong>oral ponctuel de 40 minutes</strong>. Il prend appui sur les travaux et documents professionnels du candidat (selon les instructions de la session). Préparez :</p>
<ul>
<li>un exposé clair de vos activités de réception, de stockage et de suivi des stocks ;</li>
<li>un schéma de la supply chain de votre entreprise d'accueil, que vous savez commenter sans notes ;</li>
<li>la présentation d'une situation à risque et des mesures de prévention ;</li>
<li>des réponses aux questions classiques : « Que faites-vous si une palette arrive endommagée ? », « Comment calculez-vous la couverture d'un stock ? », « Qui délivre l'autorisation de conduite ? ».</li>
</ul>
<h3>Conseils de rédaction et de présentation</h3>
<ul>
<li>Utilisez le vocabulaire professionnel exact : SSCC, FEFO, réserves, DUERP, protocole de sécurité.</li>
<li>Remplacez les noms réels par l'anonymisation demandée si l'entreprise l'exige ; ne divulguez aucune donnée confidentielle (prix, clients).</li>
<li>Datez et faites viser le livret par la maîtresse ou le maître d'apprentissage (chez ALPIDIS : Nadia ROCHE).</li>
<li>Un schéma lisible vaut mieux qu'un long paragraphe.</li>
</ul>
` },
      {
        title: "11.3 – L'épreuve E21 : épreuve pratique de 1 h 40",
        content: `
<h3>Ce qui est évalué</h3>
<p>E21 évalue le bloc 2 : répondre à la demande des clients internes et externes, optimiser les préparations de commandes, contribuer au processus de logistique industrielle, organiser une tournée de livraison, traiter les retours de supports de charge et de contenants, confier l'expédition à un prestataire de transport externe. L'épreuve est <strong>ponctuelle pratique, d'une durée de 1 h 40</strong>, sur un <strong>plateau technique logistique</strong>, quel que soit le statut du candidat.</p>
<h3>Déroulé type</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Temps</th><th>Phase</th><th>Ce que fait le candidat</th></tr>
<tr><td>0 à 15 min</td><td>Prise de connaissance</td><td>Lire la commande, repérer les priorités, vérifier les ressources (terminal, étiquettes, emballages, engins)</td></tr>
<tr><td>15 à 25 min</td><td>Organisation</td><td>Choisir le mode de préparation (par commande, par lot), planifier le parcours, prévoir le colisage</td></tr>
<tr><td>25 à 75 min</td><td>Réalisation</td><td>Prélever, contrôler, emballer, étiqueter, palettiser ou coliser, traiter un retour ou un approvisionnement bord de ligne</td></tr>
<tr><td>75 à 90 min</td><td>Expédition</td><td>Préparer les documents (bon de livraison, lettre de voiture), choisir un transporteur ou une tournée, contrôler la conformité</td></tr>
<tr><td>90 à 100 min</td><td>Bilan</td><td>Calculer les indicateurs, rendre compte, ranger le poste</td></tr>
</table>
<h3>Grille d'auto-évaluation</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Critère</th><th>Je vérifie que…</th></tr>
<tr><td>Conformité de la commande</td><td>Bonnes références, bonnes quantités, bons lots et dates, zéro erreur</td></tr>
<tr><td>Méthode de préparation</td><td>Parcours logique, regroupement des lignes, pas d'allers-retours inutiles</td></tr>
<tr><td>Conditionnement</td><td>Calage, protection, colis ni trop lourds ni trop vides, palette stable et filmée</td></tr>
<tr><td>Documents</td><td>Bon de livraison complet, étiquettes lisibles, lettre de voiture renseignée</td></tr>
<tr><td>Sécurité</td><td>Gestes et postures, EPI, circulation, engin adapté</td></tr>
<tr><td>Communication</td><td>Compte rendu clair, vocabulaire juste, anomalies signalées</td></tr>
</table>
<h3>Conseils</h3>
<ul>
<li>Ne vous précipitez pas : 10 minutes d'organisation font gagner 20 minutes de réalisation.</li>
<li>Annoncez vos contrôles à voix haute si l'examinateur vous observe : il évalue aussi ce qu'il ne voit pas.</li>
<li>Une anomalie (référence manquante, colis abîmé) n'est pas un piège à cacher : c'est une occasion de montrer que vous savez la traiter et la signaler.</li>
</ul>
` },
      {
        title: "11.4 – L'épreuve E22 : méthode de l'écrit de 3 heures",
        content: `
<h3>Format</h3>
<p>E22 évalue le bloc 3 : adapter le processus logistique selon le type de produit ou de flux, mettre en œuvre la traçabilité, proposer des axes d'amélioration dans le cadre d'une démarche RSE, coordonner une petite équipe logistique. C'est une épreuve <strong>ponctuelle écrite de 3 heures</strong>, au coefficient 5, le plus élevé du diplôme. Le <strong>sujet est national</strong> ; il comprend <strong>plusieurs dossiers indépendants</strong> et une <strong>base documentaire</strong> (annexes).</p>
<h3>Gestion du temps</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Durée conseillée</th><th>Objectif</th></tr>
<tr><td>Lecture globale du sujet</td><td>15 min</td><td>Repérer le contexte, les dossiers, le barème, les annexes utiles à chaque question</td></tr>
<tr><td>Dossiers (4 dossiers de poids égal)</td><td>35 à 40 min chacun</td><td>Répondre, calculer, justifier</td></tr>
<tr><td>Relecture</td><td>10 à 15 min</td><td>Calculs, unités, orthographe, numérotation des réponses</td></tr>
</table>
<p>Les dossiers étant indépendants, commencez par celui où vous êtes le plus à l'aise, mais <strong>numérotez clairement</strong> vos réponses (Dossier 2 – Question 2.3).</p>
<h3>Lire un sujet</h3>
<ul>
<li>Surlignez les <strong>verbes de consigne</strong> : identifier (lister sans détailler), justifier (donner l'argument), calculer (montrer la formule et le détail), proposer (formuler une solution argumentée), rédiger (texte structuré, souvent une note ou un courriel).</li>
<li>Repérez dans les annexes les <strong>chiffres utiles</strong> et les contraintes (délais, capacités, réglementation).</li>
<li>Repérez le <strong>destinataire</strong> d'une production écrite : on n'écrit pas de la même façon au directeur de site et à un chauffeur.</li>
</ul>
<h3>Rédiger</h3>
<ul>
<li>Une idée par paragraphe ; phrases courtes ; vocabulaire professionnel.</li>
<li>Pour une note : en-tête (de, à, date, objet), introduction d'une phrase, développement structuré, conclusion avec une demande ou une décision.</li>
<li>Pour une proposition : constat chiffré, solution, coût, gain, délai, indicateur de suivi.</li>
</ul>
<h3>Calculer</h3>
<ol>
<li>Écrire la formule en toutes lettres.</li>
<li>Remplacer par les valeurs avec leurs unités.</li>
<li>Donner le résultat arrondi de façon logique : on arrondit un nombre de palettes ou de personnes à l'entier <strong>supérieur</strong>.</li>
<li>Interpréter : un résultat sans phrase de conclusion perd des points.</li>
</ol>
` },
      {
        title: "11.5 – L'épreuve E32 et l'évaluation du projet",
        content: `
<h3>E32 : conduite en sécurité d'engins de manutention</h3>
<p>E32 (coefficient 2) comporte <strong>quatre parties notées sur 20</strong> : une partie théorique et trois parties de conduite (catégories 1B, 3 et 5 de la recommandation R489). La note de l'épreuve est la <strong>moyenne des parties passées</strong>. En CCF selon l'habilitation du CFA ; en ponctuel, l'épreuve dure 4 h 40 : QCM 2 h 30 puis conduite 40 min en catégorie 1B, 40 min en catégorie 3 et 50 min en catégorie 5.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Partie théorique (QCM de 100 questions, banque nationale)</th><th>Nombre de questions</th></tr>
<tr><td>Partie 1 (1 h 15) : connaissances générales</td><td>15</td></tr>
<tr><td>Partie 1 : technologie et stabilité</td><td>25</td></tr>
<tr><td>Partie 1 : tableau ou abaque de charge</td><td>10</td></tr>
<tr><td>Partie 2 (1 h 15) : exploitation des chariots</td><td>50</td></tr>
</table>
<p>La note théorique sur 20 est égale au score divisé par 5, arrondi au demi-point supérieur. Exemple : 78 bonnes réponses donnent 78 / 5 = 15,6, arrondi à <strong>16/20</strong>. Aucune dispense n'est possible pour la théorie ; une dispense médicale de la conduite est possible. L'épreuve peut donner lieu à une attestation de niveau de conduite par type de chariot.</p>
<p><strong>Exemple de note E32</strong> : Inès BENALI obtient 16 en théorie, 13 en 1B, 14 en catégorie 3 et 11 en catégorie 5. Note = (16 + 13 + 14 + 11) / 4 = 54 / 4 = <strong>13,5/20</strong>.</p>
<p>Attention : l'attestation ou le CACES ne remplacent pas l'<strong>autorisation de conduite</strong>, délivrée par l'employeur (Code du travail, art. R4323-56) sur la base de l'aptitude médicale, du contrôle des connaissances et savoir-faire et de la connaissance des lieux.</p>
<h3>L'évaluation du projet</h3>
<p>Le projet (réalisé pendant le cycle, souvent en équipe, et préparé au CFA dans les 35 h « projet et préparation aux épreuves ») est évalué selon l'arrêté du 20 octobre 2020, pour les scolaires comme pour les apprentis. Seuls comptent les <strong>points d'écart à 10/20, multipliés par le coefficient 2</strong>, ajoutés ou retranchés au total des points.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Note de projet</th><th>Calcul</th><th>Effet sur le total</th></tr>
<tr><td>14/20</td><td>(14 − 10) × 2</td><td>+ 8 points</td></tr>
<tr><td>10/20</td><td>(10 − 10) × 2</td><td>0 point</td></tr>
<tr><td>7/20</td><td>(7 − 10) × 2</td><td>− 6 points</td></tr>
</table>
<p>Exemple : un candidat totalise 285 points sur 580 (coefficient 29 × 20), soit 285 / 29 = 9,83 de moyenne. Avec un projet à 14/20, il obtient 293 points, soit 293 / 29 = 10,10 : il est admis. Le projet peut faire la différence.</p>
` },
      {
        title: "11.6 – Réviser, planifier et gérer son stress",
        content: `
<h3>Planning de révision des six derniers mois</h3>
<p>Avec un rythme moyen de 2 semaines au CFA pour 3 semaines en entreprise, il faut réviser aussi pendant les périodes en entreprise, par petites séances régulières.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Période avant l'examen</th><th>Priorités</th><th>Rythme conseillé</th></tr>
<tr><td>M − 6 à M − 5</td><td>Compléter le livret de compétences, choisir la situation à risque du dossier prévention</td><td>2 séances de 45 min par semaine</td></tr>
<tr><td>M − 4</td><td>Rédiger le dossier prévention, revoir les fiches BC01 et BC04</td><td>3 séances par semaine</td></tr>
<tr><td>M − 3</td><td>Premier sujet blanc E22 chronométré, révision des formules (fiches du chapitre 12)</td><td>1 sujet blanc + 2 séances</td></tr>
<tr><td>M − 2</td><td>QCM R489 en entraînement, simulation E21 sur plateau, deuxième sujet blanc</td><td>4 séances par semaine</td></tr>
<tr><td>M − 1</td><td>Corrections des sujets blancs, glossaire, oral blanc E31 si ponctuel</td><td>Révision quotidienne courte</td></tr>
<tr><td>Dernière semaine</td><td>Relire les fiches, dormir, préparer convocation et matériel (calculatrice, stylos, pièce d'identité)</td><td>Pas de nouvelle notion</td></tr>
</table>
<h3>Méthodes de révision efficaces</h3>
<ul>
<li><strong>Le rappel actif</strong> : fermer le cours et réécrire de mémoire la formule de la couverture de stock.</li>
<li><strong>Les fiches courtes</strong> : une notion, une définition, un exemple ALPIDIS, un piège.</li>
<li><strong>L'espacement</strong> : revoir une fiche à J + 1, J + 7, J + 30.</li>
<li><strong>Les annales et sujets blancs</strong> en conditions réelles (3 h sans interruption).</li>
</ul>
<h3>Gérer son stress</h3>
<ul>
<li>Avant : connaître le lieu, l'horaire, le matériel autorisé ; dormir suffisamment les jours précédents.</li>
<li>Pendant : respirer lentement (inspirer 4 secondes, expirer 6 secondes) pendant une minute si l'on se bloque ; passer à un autre dossier et revenir ensuite.</li>
<li>À l'oral : un silence de quelques secondes pour réfléchir est accepté ; reformuler la question est une bonne stratégie.</li>
<li>Sur le plateau technique : se concentrer sur le geste en cours, pas sur l'examinateur.</li>
</ul>
` },
      {
        title: "11.7 – Sujet blanc de l'épreuve E22 (3 heures)",
        content: `
<h3>Contexte</h3>
<p>ALPIDIS LOGISTIQUE (entreprise fictive) est une SAS prestataire logistique multi-clients. Sa plateforme de 22 000 m² est située à Saint-Quentin-Fallavier (Isère), près de l'A43 et de la gare de triage. Elle emploie 92 salariés et dispose de 14 quais (dont 12 à niveleur), de racks à palettes de 7 niveaux (21 000 emplacements palettes), d'une zone picking, d'une zone e-commerce, d'une cellule fermée pour aérosols et produits inflammables et d'un local de charge des batteries. Le WMS utilisé est LogiFlex. Vous êtes assistant(e) de Sophie ARNAUD, responsable d'exploitation.</p>
<p><strong>Les quatre dossiers sont indépendants. Calculatrice autorisée. Barème : 20 points.</strong></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Dossier</th><th>Thème</th><th>Points</th></tr>
<tr><td>1</td><td>Adapter le processus à un nouveau produit</td><td>5</td></tr>
<tr><td>2</td><td>Mettre en œuvre la traçabilité</td><td>5</td></tr>
<tr><td>3</td><td>Proposer une amélioration RSE chiffrée</td><td>5</td></tr>
<tr><td>4</td><td>Coordonner l'équipe de préparation</td><td>5</td></tr>
</table>
<h3>Dossier 1 – Une nouvelle gamme d'aérosols pour CAPSANTÉ (5 points)</h3>
<p>Le client CAPSANTÉ (parapharmacie) lance une gamme de protections solaires en spray aérosol. ALPIDIS doit stocker ces produits et préparer les colis e-commerce.</p>
<h4>Annexe 1 – Données produit</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Donnée</th><th>Valeur</th></tr>
<tr><td>Produit</td><td>Spray solaire 200 ml, aérosol (ADR classe 2, n° ONU 1950)</td></tr>
<tr><td>Ventes prévues</td><td>18 000 unités par mois</td></tr>
<tr><td>Carton</td><td>12 unités</td></tr>
<tr><td>Palette</td><td>EPAL 1 200 × 800 mm, 16 cartons par couche, 5 couches</td></tr>
<tr><td>Stock maximal souhaité</td><td>1,5 mois de ventes</td></tr>
<tr><td>Gestion</td><td>Numéro de lot et date de durabilité sur chaque carton</td></tr>
<tr><td>Cellule aérosols</td><td>120 emplacements palettes, dont 40 libres</td></tr>
</table>
<h4>Travail à faire</h4>
<p>1.1 Identifiez quatre contraintes liées à la nature du produit et indiquez pour chacune l'adaptation du processus (réception, stockage, préparation, expédition). (2 points)</p>
<p>1.2 Calculez le nombre de cartons vendus par mois, le nombre de palettes correspondant et le nombre d'emplacements nécessaires pour le stock maximal. La cellule peut-elle accueillir ce stock ? (2 points)</p>
<p>1.3 Quelle méthode de gestion des sorties retenez-vous ? Justifiez. (1 point)</p>
<h3>Dossier 2 – Rappel d'un lot GOURMETS DU RHÔNE (5 points)</h3>
<p>Le fournisseur d'une tapenade vendue par GOURMETS DU RHÔNE signale un défaut de fabrication sur le lot L26-118. Le client demande à ALPIDIS de bloquer et de localiser tous les cartons de ce lot.</p>
<h4>Annexe 2 – Extrait de l'étiquette logistique GS1-128 de la palette reçue</h4>
<p>(00) 3 7612345 000012345 6 – (02) 03761234500017 – (10) L26-118 – (15) 271031 – (37) 60</p>
<h4>Annexe 3 – Mouvements du lot L26-118 extraits de LogiFlex</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Date</th><th>Mouvement</th><th>Cartons</th></tr>
<tr><td>02/03</td><td>Réception, emplacement R12-04-3</td><td>+ 60</td></tr>
<tr><td>05/03</td><td>Expédition épicerie « Le Comptoir » (Lyon)</td><td>− 18</td></tr>
<tr><td>09/03</td><td>Expédition épicerie « Saveurs d'Oc » (Valence)</td><td>− 12</td></tr>
<tr><td>12/03</td><td>Expédition épicerie « Maison Brun » (Grenoble)</td><td>− 20</td></tr>
</table>
<h4>Travail à faire</h4>
<p>2.1 Décodez l'étiquette : à quoi correspondent les identifiants (00), (02), (10), (15) et (37) ? (1,5 point)</p>
<p>2.2 La date indiquée est-elle une DLC ou une DDM ? Expliquez la différence. (1 point)</p>
<p>2.3 Calculez le stock du lot restant chez ALPIDIS et listez les destinataires à informer. (1 point)</p>
<p>2.4 Présentez les étapes de la procédure de blocage et de rappel côté ALPIDIS. (1,5 point)</p>
<h3>Dossier 3 – Réduire la consommation d'éclairage (5 points)</h3>
<p>Marc VIDAL, directeur de site, souhaite une action RSE mesurable. La plateforme est un bâtiment tertiaire et logistique de plus de 1 000 m² concerné par les objectifs de réduction des consommations d'énergie.</p>
<h4>Annexe 4 – Données éclairage de la zone de stockage</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Donnée</th><th>Situation actuelle</th><th>Projet LED</th></tr>
<tr><td>Nombre de luminaires</td><td>320</td><td>320</td></tr>
<tr><td>Puissance unitaire</td><td>250 W</td><td>120 W</td></tr>
<tr><td>Durée d'allumage annuelle</td><td>4 500 h</td><td>4 500 h réduite de 30 % par détection de présence dans les allées</td></tr>
<tr><td>Prix de l'électricité</td><td colspan="2">0,18 € HT par kWh</td></tr>
<tr><td>Coût du projet</td><td>–</td><td>290 € HT par luminaire posé</td></tr>
<tr><td>Facteur d'émission retenu pour l'exercice</td><td colspan="2">0,052 kg CO2e par kWh (valeur fournie)</td></tr>
</table>
<h4>Travail à faire</h4>
<p>3.1 Calculez la consommation annuelle actuelle et celle du projet, en kWh. (1,5 point)</p>
<p>3.2 Calculez l'économie annuelle en euros, le coût du projet et le délai de retour sur investissement. (1,5 point)</p>
<p>3.3 Calculez les émissions évitées en tonnes de CO2e. (0,5 point)</p>
<p>3.4 Rédigez une note de 10 lignes environ à Marc VIDAL présentant la proposition et ses trois dimensions RSE. (1,5 point)</p>
<h3>Dossier 4 – Pic d'activité e-commerce CAPSANTÉ (5 points)</h3>
<p>Élodie FAURE, chef d'équipe préparation, prépare la semaine de pic qui suit une opération promotionnelle de CAPSANTÉ.</p>
<h4>Annexe 5 – Données d'activité</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Donnée</th><th>Valeur</th></tr>
<tr><td>Réalisé hier</td><td>8 préparateurs, 7 h de travail effectif chacun, 6 552 lignes préparées, 39 lignes en erreur</td></tr>
<tr><td>Prévision par jour pendant le pic</td><td>9 600 lignes</td></tr>
<tr><td>Productivité retenue pour la prévision</td><td>120 lignes par heure et par préparateur</td></tr>
<tr><td>Temps de travail effectif par poste</td><td>7 h</td></tr>
<tr><td>Préparateurs permanents disponibles</td><td>9</td></tr>
<tr><td>Amplitude d'ouverture de la zone</td><td>5 h à 20 h, en deux équipes</td></tr>
</table>
<h4>Travail à faire</h4>
<p>4.1 Calculez la productivité réalisée hier et le taux d'erreur de préparation. (1 point)</p>
<p>4.2 Calculez le nombre de préparateurs nécessaires par jour pendant le pic et le renfort à prévoir. (1,5 point)</p>
<p>4.3 Proposez une répartition des préparateurs entre l'équipe du matin et celle de l'après-midi. (1 point)</p>
<p>4.4 Indiquez quatre actions de coordination de l'équipe (accueil des intérimaires, communication, suivi). (1,5 point)</p>
` },
      {
        title: "11.8 – Corrigé détaillé du sujet blanc E22",
        content: `
<h3>Dossier 1 – Corrigé</h3>
<h4>1.1 Contraintes et adaptations (2 points, 0,5 par contrainte bien adaptée)</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Contrainte</th><th>Adaptation du processus</th></tr>
<tr><td>Marchandise dangereuse (aérosol, ADR classe 2, inflammable)</td><td>Stockage exclusivement dans la cellule fermée aérosols ; vérification des étiquettes de danger à réception ; consultation de la FDS ; emballage et étiquetage conformes pour l'expédition</td></tr>
<tr><td>Risque d'incendie et d'éclatement sous la chaleur</td><td>Interdiction de stocker hors cellule ou près du local de charge ; contrôle des colis abîmés ou percés mis en quarantaine ; consignes incendie</td></tr>
<tr><td>Produit cosmétique soumis à lot et date de durabilité</td><td>Saisie du lot et de la date dans LogiFlex à réception ; sorties en FEFO ; contrôle de la date minimale acceptée par le client</td></tr>
<tr><td>Vente en e-commerce à l'unité</td><td>Réapprovisionnement d'un emplacement de picking unitaire dans la cellule ; emballage colis adapté (calage) ; respect des règles transport des aérosols par le transporteur colis</td></tr>
</table>
<p>Accepter aussi : formation du personnel aux marchandises dangereuses, conformité ICPE de la cellule, produit saisonnier (pic au printemps et en été).</p>
<h4>1.2 Calculs (2 points)</h4>
<ul>
<li>Cartons vendus par mois = 18 000 / 12 = <strong>1 500 cartons</strong>.</li>
<li>Cartons par palette = 16 × 5 = 80 cartons.</li>
<li>Palettes par mois = 1 500 / 80 = 18,75, soit <strong>19 palettes</strong> (arrondi supérieur).</li>
<li>Stock maximal = 1,5 × 1 500 = 2 250 cartons, soit 2 250 / 80 = 28,125, donc <strong>29 emplacements palettes</strong>.</li>
<li>La cellule dispose de 40 emplacements libres : 29 &lt; 40, <strong>le stock peut être accueilli</strong>. Il restera 40 − 29 = 11 emplacements libres, marge faible à surveiller en haute saison.</li>
</ul>
<h4>1.3 Méthode de sortie (1 point)</h4>
<p>La méthode <strong>FEFO</strong> (premier périmé, premier sorti) est retenue : les produits portent une date de durabilité et un numéro de lot ; il faut expédier d'abord les lots dont la date est la plus proche pour éviter la démarque et respecter les exigences du client. Le FIFO ne suffit pas si des lots arrivent dans un ordre différent de leurs dates.</p>
<h3>Dossier 2 – Corrigé</h3>
<h4>2.1 Décodage GS1-128 (1,5 point)</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Identifiant</th><th>Signification</th><th>Valeur</th></tr>
<tr><td>(00)</td><td>SSCC : numéro unique de l'unité logistique (18 chiffres)</td><td>376123450000123456</td></tr>
<tr><td>(02)</td><td>GTIN des articles contenus dans l'unité logistique</td><td>03761234500017</td></tr>
<tr><td>(10)</td><td>Numéro de lot</td><td>L26-118</td></tr>
<tr><td>(15)</td><td>Date de durabilité minimale (format AAMMJJ)</td><td>31/10/2027</td></tr>
<tr><td>(37)</td><td>Nombre d'unités commerciales contenues</td><td>60 cartons</td></tr>
</table>
<h4>2.2 DLC ou DDM (1 point)</h4>
<p>L'identifiant (15) correspond à une <strong>DDM</strong>, « à consommer de préférence avant » : après cette date, le produit peut perdre certaines qualités mais n'est pas dangereux. La <strong>DLC</strong>, « à consommer jusqu'au », concerne les produits très périssables : après cette date, le produit ne doit plus être consommé ni vendu. Une tapenade en bocal relève logiquement de la DDM.</p>
<h4>2.3 Stock restant (1 point)</h4>
<p>Stock restant = 60 − 18 − 12 − 20 = <strong>10 cartons</strong>, en emplacement R12-04-3 (à vérifier physiquement). Destinataires à informer via GOURMETS DU RHÔNE : Le Comptoir (18 cartons), Saveurs d'Oc (12 cartons), Maison Brun (20 cartons). Contrôle : 18 + 12 + 20 + 10 = 60 cartons, tout le lot est localisé : c'est le principe « un pas en amont, un pas en aval » du règlement (CE) n° 178/2002.</p>
<h4>2.4 Procédure (1,5 point)</h4>
<ol>
<li>Bloquer immédiatement le lot dans LogiFlex (statut « bloqué qualité ») pour empêcher toute nouvelle préparation.</li>
<li>Contrôler physiquement l'emplacement R12-04-3, compter les 10 cartons, les identifier (étiquette « produit bloqué ») et les isoler en zone de quarantaine.</li>
<li>Éditer la liste des expéditions du lot (dates, clients, quantités, numéros de bons de livraison et SSCC) et la transmettre au client donneur d'ordre.</li>
<li>Appliquer les consignes du client : reprise des produits chez les épiceries (logistique inverse), destruction ou retour au fabricant.</li>
<li>Tracer toutes les actions (fiche de non-conformité), informer Julien MOREL, responsable QHSE ; le rappel public éventuel (site RappelConso) relève du responsable de la mise sur le marché.</li>
</ol>
<h3>Dossier 3 – Corrigé</h3>
<h4>3.1 Consommations (1,5 point)</h4>
<ul>
<li>Actuelle = 320 × 0,250 kW × 4 500 h = <strong>360 000 kWh</strong>.</li>
<li>Durée d'allumage du projet = 4 500 × (1 − 0,30) = 3 150 h.</li>
<li>Projet = 320 × 0,120 kW × 3 150 h = <strong>120 960 kWh</strong>.</li>
<li>Économie d'énergie = 360 000 − 120 960 = <strong>239 040 kWh</strong>, soit une baisse de 239 040 / 360 000 = 66,4 %.</li>
</ul>
<h4>3.2 Rentabilité (1,5 point)</h4>
<ul>
<li>Économie annuelle = 239 040 × 0,18 = <strong>43 027,20 € HT</strong>.</li>
<li>Coût du projet = 320 × 290 = <strong>92 800 € HT</strong>.</li>
<li>Retour sur investissement = 92 800 / 43 027,20 = 2,16 années, soit environ <strong>2 ans et 2 mois</strong> (0,16 × 12 = 1,9 mois).</li>
</ul>
<h4>3.3 Émissions évitées (0,5 point)</h4>
<p>239 040 × 0,052 = 12 430 kg CO2e, soit environ <strong>12,4 t CO2e par an</strong>.</p>
<h4>3.4 Note (1,5 point) – proposition de rédaction</h4>
<p><em>De : assistant(e) d'exploitation – À : Marc VIDAL, directeur de site – Objet : passage de l'éclairage de stockage en LED.</em></p>
<p>Monsieur le Directeur, je vous propose de remplacer les 320 luminaires de la zone de stockage par des luminaires LED avec détection de présence. Sur le plan <strong>environnemental</strong>, la consommation passerait de 360 000 à 120 960 kWh par an (− 66 %), soit environ 12,4 t CO2e évitées, ce qui contribue aux objectifs de réduction des consommations du décret tertiaire (− 40 % en 2030). Sur le plan <strong>économique</strong>, l'économie atteint 43 027 € HT par an pour un investissement de 92 800 € HT, amorti en un peu plus de 2 ans. Sur le plan <strong>social</strong>, l'éclairage LED améliore le confort visuel des caristes et préparateurs et la lisibilité des étiquettes, donc la sécurité. Je vous suggère de suivre l'indicateur « kWh consommés par mois » dans le tableau de bord. Je reste à votre disposition pour présenter les devis.</p>
<h3>Dossier 4 – Corrigé</h3>
<h4>4.1 Indicateurs d'hier (1 point)</h4>
<ul>
<li>Heures travaillées = 8 × 7 = 56 h.</li>
<li>Productivité = 6 552 / 56 = <strong>117 lignes par heure</strong>, légèrement inférieure à la norme de 120.</li>
<li>Taux d'erreur = 39 / 6 552 × 100 = <strong>0,60 %</strong>.</li>
</ul>
<h4>4.2 Effectif nécessaire (1,5 point)</h4>
<ul>
<li>Heures nécessaires = 9 600 / 120 = 80 h par jour.</li>
<li>Préparateurs = 80 / 7 = 11,43, soit <strong>12 préparateurs</strong>.</li>
<li>Renfort = 12 − 9 = <strong>3 intérimaires</strong> par jour. Si la productivité reste à 117 lignes par heure : 9 600 / 117 = 82,05 h, 82,05 / 7 = 11,7 : 12 préparateurs suffisent encore.</li>
</ul>
<h4>4.3 Répartition (1 point)</h4>
<p>Exemple : équipe du matin (5 h – 12 h 30, pause incluse) : 7 préparateurs (5 permanents + 2 intérimaires) pour traiter les commandes de la nuit et tenir les heures d'enlèvement des transporteurs ; équipe de l'après-midi (12 h 30 – 20 h) : 5 préparateurs (4 permanents + 1 intérimaire). Il faut toujours placer des permanents expérimentés dans chaque équipe pour encadrer les intérimaires. Toute répartition justifiée par les heures de départ des camions est acceptée.</p>
<h4>4.4 Actions de coordination (1,5 point)</h4>
<ul>
<li>Accueil sécurité des intérimaires (circulation, EPI, gestes et postures, cellule aérosols) et désignation d'un tuteur permanent pour chacun.</li>
<li>Briefing de début de poste de 5 minutes : volumes, priorités, départs transporteurs, consignes qualité.</li>
<li>Affichage horaire de l'avancement (lignes préparées, lignes restantes) et réaffectation entre zones si retard.</li>
<li>Contrôle renforcé des premières commandes des intérimaires, suivi du taux d'erreur et débriefing en fin de poste.</li>
</ul>
` },
      {
        title: "11.9 – Quiz du chapitre",
        content: `
<p><strong>1. Quel est le coefficient de l'épreuve E22 ?</strong><br>A. 2<br>B. 4<br>C. 5<br>D. 9</p>
<p><strong>2. Quelle est la durée de l'épreuve E21 ?</strong><br>A. 40 min<br>B. 1 h 40<br>C. 3 h<br>D. 4 h 40</p>
<p><strong>3. En CCF, comment se calcule la note de E31 ?</strong><br>A. Moyenne simple des deux situations<br>B. 0,7 × situation 1 + 0,3 × situation 2<br>C. 0,5 × livret + 0,5 × oral<br>D. Note du dossier prévention seule</p>
<p><strong>4. Combien de pages au maximum pour le dossier prévention de la situation 2 ?</strong><br>A. 5<br>B. 10<br>C. 20<br>D. Pas de limite</p>
<p><strong>5. Un apprenti d'un CFA non habilité au CCF passe E31 sous la forme :</strong><br>A. d'un écrit de 3 h<br>B. d'un oral ponctuel de 40 min<br>C. d'un QCM de 100 questions<br>D. d'une épreuve pratique de 1 h 40</p>
<p><strong>6. Au QCM théorique de E32, un candidat obtient 71 bonnes réponses sur 100. Sa note est :</strong><br>A. 14/20<br>B. 14,2/20<br>C. 14,5/20<br>D. 15/20</p>
<p><strong>7. Un projet noté 8/20 modifie le total des points de :</strong><br>A. − 2 points<br>B. − 4 points<br>C. + 4 points<br>D. 0 point</p>
<p><strong>8. Le sujet de l'épreuve E22 :</strong><br>A. est élaboré par le CFA<br>B. est national et comporte plusieurs dossiers indépendants<br>C. porte uniquement sur la conduite d'engins<br>D. est un oral devant un jury de professionnels</p>
<p><strong>9. Dans un calcul d'effectif, 11,43 préparateurs nécessaires donnent :</strong><br>A. 11 préparateurs<br>B. 11,5 préparateurs<br>C. 12 préparateurs<br>D. 10 préparateurs et des heures supplémentaires obligatoires</p>
<p><strong>10. Qui délivre l'autorisation de conduite d'un chariot ?</strong><br>A. Le CFA<br>B. L'organisme testeur CACES<br>C. L'employeur<br>D. L'inspection du travail</p>
<h3>Corrigé expliqué</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Q</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>C</td><td>E22 a le coefficient 5, le plus élevé du diplôme ; E21 et E31 ont le coefficient 4, E32 le coefficient 2.</td></tr>
<tr><td>2</td><td>B</td><td>E21 est une épreuve pratique ponctuelle de 1 h 40 sur plateau technique logistique.</td></tr>
<tr><td>3</td><td>B</td><td>La situation 1 (pratiques professionnelles) pèse 70 % et le dossier prévention 30 %.</td></tr>
<tr><td>4</td><td>B</td><td>Le dossier prévention fait 10 pages maximum avec une description d'au moins 300 mots et un écrit réflexif d'au moins 300 mots.</td></tr>
<tr><td>5</td><td>B</td><td>Hors CCF, E31 est un oral ponctuel de 40 minutes.</td></tr>
<tr><td>6</td><td>C</td><td>71 / 5 = 14,2, arrondi au demi-point supérieur : 14,5/20.</td></tr>
<tr><td>7</td><td>B</td><td>(8 − 10) × 2 = − 4 points retranchés du total.</td></tr>
<tr><td>8</td><td>B</td><td>Le sujet est national, avec plusieurs dossiers indépendants et une base documentaire.</td></tr>
<tr><td>9</td><td>C</td><td>On arrondit un effectif à l'entier supérieur pour couvrir la charge de travail.</td></tr>
<tr><td>10</td><td>C</td><td>L'employeur délivre l'autorisation de conduite (art. R4323-56) ; le CACES n'est qu'un moyen recommandé de contrôler les connaissances et savoir-faire.</td></tr>
</table>
` },
      {
        title: "11.10 – Cas pratique corrigé : préparer son dossier prévention E31",
        content: `
<h3>Énoncé</h3>
<p>Lucas MARTIN, apprenti chez ALPIDIS LOGISTIQUE (entreprise fictive), doit préparer le dossier prévention de la situation 2 de E31. Il choisit la zone de préparation e-commerce CAPSANTÉ, où il a observé les éléments suivants pendant sa dernière période en entreprise :</p>
<ul>
<li>un préparateur manipule en moyenne 380 colis par poste, d'un poids moyen de 11 kg ;</li>
<li>les cartons les plus lourds sont stockés au niveau du sol et sur le niveau le plus haut des étagères de picking (1,90 m) ;</li>
<li>4 presque-accidents en 3 mois : 2 heurts entre un transpalette électrique (catégorie 1A) et un piéton dans l'allée centrale, 2 douleurs lombaires déclarées à l'infirmerie ;</li>
<li>le marquage au sol de l'allée piétonne est effacé sur 25 mètres ;</li>
<li>le DUERP du site mentionne le risque « manutention manuelle » mais pas la co-activité dans cette zone, créée récemment.</li>
</ul>
<h3>Travail à faire</h3>
<ol>
<li>Calculez la masse totale manipulée par un préparateur par poste et le nombre moyen de presque-accidents par mois.</li>
<li>Identifiez les dangers, les risques et les dommages possibles.</li>
<li>Proposez des mesures de prévention classées selon les principes généraux de prévention.</li>
<li>Proposez un plan du dossier de 10 pages maximum respectant les exigences de l'épreuve.</li>
<li>Rédigez le début de l'écrit réflexif (5 à 6 lignes).</li>
</ol>
<h3>Corrigé</h3>
<h4>1. Calculs</h4>
<ul>
<li>Masse manipulée = 380 × 11 = <strong>4 180 kg par poste</strong>, soit 4,18 tonnes : une charge physique importante, répétée chaque jour, à évaluer avec le service de santé au travail.</li>
<li>Presque-accidents = 4 / 3 = <strong>1,33 par mois</strong> : un signal faible qui doit déclencher une analyse avant l'accident.</li>
</ul>
<h4>2. Dangers, risques, dommages</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Danger</th><th>Situation dangereuse</th><th>Dommage possible</th></tr>
<tr><td>Charges répétées, prises au sol ou en hauteur</td><td>Préparateur se penchant ou levant les bras au-dessus des épaules plusieurs centaines de fois par poste</td><td>Lombalgie, troubles musculosquelettiques (TMS) des épaules</td></tr>
<tr><td>Engin en mouvement (transpalette 1A)</td><td>Piétons et engin dans la même allée, marquage effacé</td><td>Écrasement du pied, contusion, fracture</td></tr>
</table>
<h4>3. Mesures de prévention (art. L4121-2, principes généraux de prévention)</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Principe</th><th>Mesure proposée</th></tr>
<tr><td>Éviter les risques</td><td>Séparer physiquement l'allée piétonne et la circulation des engins (barrières, sens unique)</td></tr>
<tr><td>Combattre les risques à la source</td><td>Réimplanter les références lourdes entre hauteur de hanches et hauteur d'épaules (zone d'or)</td></tr>
<tr><td>Adapter le travail à l'homme</td><td>Rotation des postes, pauses, chariots de préparation à hauteur adaptée</td></tr>
<tr><td>Tenir compte de l'évolution de la technique</td><td>Étudier un convoyeur ou une solution « produit vers homme » pour les références à forte rotation</td></tr>
<tr><td>Planifier la prévention</td><td>Mettre à jour le DUERP avec le risque de co-activité de la nouvelle zone</td></tr>
<tr><td>Protection collective avant individuelle</td><td>Repeindre le marquage, miroirs aux intersections, avant de compter sur le gilet et les chaussures de sécurité</td></tr>
<tr><td>Donner les instructions appropriées</td><td>Formation gestes et postures, rappel du plan de circulation au briefing</td></tr>
</table>
<h4>4. Plan du dossier (10 pages maximum)</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Partie</th><th>Contenu</th><th>Pages</th></tr>
<tr><td>Page de garde et sommaire</td><td>Nom, CFA, entreprise, titre de la situation</td><td>1</td></tr>
<tr><td>Présentation de l'entreprise et de la zone</td><td>Activité, effectif, plan simplifié de la zone e-commerce</td><td>1</td></tr>
<tr><td>Description de la situation à risque (au moins 300 mots)</td><td>Faits observés, chiffres, photos ou schéma autorisés par l'entreprise</td><td>2</td></tr>
<tr><td>Analyse</td><td>Dangers, risques, dommages, lien avec le DUERP</td><td>2</td></tr>
<tr><td>Mesures de prévention</td><td>Tableau des principes généraux de prévention, coûts et délais si connus</td><td>2</td></tr>
<tr><td>Écrit réflexif (au moins 300 mots)</td><td>Ce que j'ai appris, mon rôle, ce que je changerai dans ma pratique</td><td>1,5</td></tr>
<tr><td>Annexes</td><td>Extrait anonymisé de document interne</td><td>0,5</td></tr>
</table>
<p>Total : 10 pages. Vérifier le nombre de mots avec le traitement de texte.</p>
<h4>5. Début d'écrit réflexif (exemple)</h4>
<p><em>Avant cette analyse, je considérais les heurts avec les transpalettes comme de simples incidents sans conséquence. En comptant les presque-accidents avec Julien MOREL, j'ai compris qu'ils annonçaient un accident probable. J'ai aussi découvert que mes propres gestes, quand je prends un carton au sol sans plier les jambes, faisaient partie du problème. Désormais, je signale chaque situation dangereuse au chef d'équipe et j'applique les principes de manutention appris au CFA…</em></p>
<p>Le correcteur attend un texte personnel, à la première personne, qui montre une évolution du regard du candidat sur la prévention.</p>
` },
    ],
  },
  {
    title: "Chapitre 12 – Glossaire de la logistique et fiches de révision",
    description:
      "Glossaire alphabétique des termes de la logistique couvrant les quatre blocs professionnels, fiches de révision synthétiques par bloc (BC01 à BC04) avec les formules clés, sigles utiles, quiz et cas pratique de synthèse sur une journée complète chez ALPIDIS LOGISTIQUE, entreprise fictive.",
    sections: [
      {
        title: "12.1 – Glossaire de A à C",
        content: `
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Terme</th><th>Définition</th></tr>
<tr><td>Abaque de charge</td><td>Plaque ou diagramme indiquant la charge maximale d'un chariot selon la hauteur de levée et le centre de gravité.</td></tr>
<tr><td>ADR</td><td>Accord européen relatif au transport international des marchandises dangereuses par route ; 9 classes ; révisé tous les 2 ans.</td></tr>
<tr><td>Affrètement</td><td>Location d'un véhicule avec conducteur à un transporteur pour un transport donné.</td></tr>
<tr><td>Allée</td><td>Espace de circulation entre deux rangées de racks, dimensionné selon les engins utilisés.</td></tr>
<tr><td>AMR</td><td>Robot mobile autonome qui se déplace sans guidage fixe, par exemple pour apporter les produits au préparateur.</td></tr>
<tr><td>Analyse ABC</td><td>Classement des références selon leur poids (ventes, sorties), inspiré de la loi de Pareto.</td></tr>
<tr><td>Approvisionnement</td><td>Opérations qui mettent à disposition les produits nécessaires au bon moment et en bonne quantité.</td></tr>
<tr><td>Autorisation de conduite</td><td>Document délivré par l'employeur permettant à un salarié de conduire un engin de manutention (art. R4323-56).</td></tr>
<tr><td>Avarie</td><td>Dommage subi par une marchandise pendant le transport ou la manutention.</td></tr>
<tr><td>Batch picking</td><td>Préparation par lot : prélèvement groupé des articles de plusieurs commandes, puis répartition.</td></tr>
<tr><td>Bon de commande</td><td>Document par lequel un client commande des produits à un fournisseur.</td></tr>
<tr><td>Bon d'échange palettes</td><td>Document qui constate les palettes non rendues lors d'une livraison et leur reprise ultérieure.</td></tr>
<tr><td>Bon de livraison</td><td>Document accompagnant la marchandise, qui détaille les produits livrés ; signé par le destinataire.</td></tr>
<tr><td>Bon de préparation</td><td>Liste des lignes à prélever pour une commande, sur papier ou sur le terminal.</td></tr>
<tr><td>Bord de ligne</td><td>Emplacement d'approvisionnement des pièces au plus près du poste de production.</td></tr>
<tr><td>CACES</td><td>Certificat d'aptitude à la conduite en sécurité ; valable 5 ans pour la R489 ; moyen recommandé, non obligatoire en soi.</td></tr>
<tr><td>Cariste</td><td>Conducteur de chariot élévateur.</td></tr>
<tr><td>Cellule</td><td>Partie d'un entrepôt séparée par des murs coupe-feu, parfois dédiée aux produits dangereux.</td></tr>
<tr><td>Cerclage</td><td>Maintien d'une charge par des feuillards ou des liens serrés.</td></tr>
<tr><td>Chargeur</td><td>Entreprise qui confie ses marchandises à un transporteur.</td></tr>
<tr><td>Chariot à mât rétractable</td><td>Chariot de catégorie 5 dont le mât avance et recule, adapté aux allées étroites et aux grandes hauteurs.</td></tr>
<tr><td>Chariot en porte-à-faux</td><td>Chariot dont la charge est en avant des roues ; catégorie 3 jusqu'à 6 000 kg, catégorie 4 au-delà.</td></tr>
<tr><td>CLP</td><td>Règlement (CE) n° 1272/2008 sur la classification, l'étiquetage et l'emballage des produits chimiques.</td></tr>
<tr><td>CMR</td><td>Lettre de voiture du transport routier international (convention de Genève, 1956).</td></tr>
<tr><td>CMUP</td><td>Coût moyen unitaire pondéré : valeur totale du stock divisée par la quantité en stock.</td></tr>
<tr><td>Code-barres</td><td>Symbole lu par un lecteur optique, qui code un identifiant (GTIN, SSCC…).</td></tr>
<tr><td>Colis</td><td>Unité emballée prête à être transportée.</td></tr>
<tr><td>Colisage</td><td>Mise en colis des articles ; aussi la liste des colis d'un envoi.</td></tr>
<tr><td>Commissionnaire de transport</td><td>Intermédiaire qui organise un transport de bout en bout et choisit les transporteurs.</td></tr>
<tr><td>Conditionnement</td><td>Emballage en contact avec le produit ou regroupant des unités de vente.</td></tr>
<tr><td>Contrôle qualitatif</td><td>Vérification de l'état des produits et des emballages, des lots et des dates.</td></tr>
<tr><td>Contrôle quantitatif</td><td>Vérification des quantités reçues par rapport au bon de livraison et à la commande.</td></tr>
<tr><td>Couverture de stock</td><td>Nombre de jours ou de semaines de consommation que le stock permet d'assurer.</td></tr>
<tr><td>Cross-docking</td><td>Transit des marchandises du quai de réception au quai d'expédition sans mise en stock.</td></tr>
<tr><td>Cubage</td><td>Volume occupé par une marchandise, en m³.</td></tr>
</table>
` },
      {
        title: "12.2 – Glossaire de D à K",
        content: `
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Terme</th><th>Définition</th></tr>
<tr><td>DataMatrix</td><td>Code-barres en deux dimensions, qui code beaucoup d'informations sur une petite surface.</td></tr>
<tr><td>DDM</td><td>Date de durabilité minimale : « à consommer de préférence avant » ; le produit reste consommable après.</td></tr>
<tr><td>Dégroupage</td><td>Séparation d'un envoi groupé en envois destinés à plusieurs destinataires.</td></tr>
<tr><td>Délai de livraison</td><td>Temps écoulé entre la commande et la réception par le client.</td></tr>
<tr><td>Démarque</td><td>Écart négatif entre stock théorique et stock réel (casse, vol, erreurs, péremption).</td></tr>
<tr><td>Dépotage</td><td>Déchargement d'un conteneur.</td></tr>
<tr><td>DLC</td><td>Date limite de consommation : « à consommer jusqu'au » ; vente interdite après cette date.</td></tr>
<tr><td>DUERP</td><td>Document unique d'évaluation des risques professionnels (art. R4121-1), conservé 40 ans.</td></tr>
<tr><td>EDI</td><td>Échange de données informatisé entre entreprises (commandes, avis d'expédition, factures).</td></tr>
<tr><td>Emballage</td><td>Ce qui protège le produit pendant le stockage et le transport.</td></tr>
<tr><td>Emplacement</td><td>Adresse physique d'un produit dans l'entrepôt (allée, colonne, niveau).</td></tr>
<tr><td>Empotage</td><td>Chargement d'un conteneur.</td></tr>
<tr><td>EPAL</td><td>Palette Europe normalisée de 1 200 × 800 mm.</td></tr>
<tr><td>EPI</td><td>Équipement de protection individuelle : chaussures de sécurité, gants, gilet haute visibilité…</td></tr>
<tr><td>Étiquette logistique</td><td>Étiquette d'une unité logistique, souvent au standard GS1-128 avec SSCC.</td></tr>
<tr><td>Expédition</td><td>Contrôle, chargement et documentation avant le départ des marchandises.</td></tr>
<tr><td>FDS</td><td>Fiche de données de sécurité d'un produit chimique : dangers, stockage, conduite à tenir.</td></tr>
<tr><td>FEFO</td><td>Premier périmé, premier sorti : on expédie d'abord la date la plus proche.</td></tr>
<tr><td>FIFO</td><td>Premier entré, premier sorti.</td></tr>
<tr><td>Filmage</td><td>Banderolage d'une palette avec un film étirable pour la stabiliser.</td></tr>
<tr><td>Flux poussé</td><td>Production ou approvisionnement déclenché par des prévisions.</td></tr>
<tr><td>Flux tiré</td><td>Production ou approvisionnement déclenché par la demande réelle.</td></tr>
<tr><td>Flux tendu</td><td>Organisation qui réduit les stocks au minimum en synchronisant les livraisons sur les besoins.</td></tr>
<tr><td>Fret</td><td>Marchandise transportée ; aussi le prix du transport.</td></tr>
<tr><td>Gerbage</td><td>Superposition de charges les unes sur les autres.</td></tr>
<tr><td>Gerbeur</td><td>Engin de levage ; à conducteur porté avec levée supérieure à 1,20 m, il relève de la catégorie 1B.</td></tr>
<tr><td>Goods-to-person</td><td>Préparation « produit vers homme » : les produits viennent au préparateur.</td></tr>
<tr><td>Groupage</td><td>Regroupement d'envois de plusieurs expéditeurs dans un même véhicule.</td></tr>
<tr><td>GS1</td><td>Organisation qui gère les standards d'identification (GTIN, SSCC, GS1-128).</td></tr>
<tr><td>GS1-128</td><td>Code-barres utilisant des identifiants de données : (00) SSCC, (10) lot, (15) DDM, (17) date limite…</td></tr>
<tr><td>GTIN</td><td>Code article international, par exemple l'EAN-13 de 13 chiffres.</td></tr>
<tr><td>Hayon</td><td>Plateau élévateur à l'arrière d'un véhicule, pour charger sans quai.</td></tr>
<tr><td>ICPE</td><td>Installation classée pour la protection de l'environnement ; entrepôts couverts : rubrique 1510.</td></tr>
<tr><td>Implantation</td><td>Organisation physique des zones et des emplacements de l'entrepôt.</td></tr>
<tr><td>Incoterms</td><td>Règles de la CCI (version 2020, 11 règles) répartissant frais et risques entre vendeur et acheteur.</td></tr>
<tr><td>Inventaire intermittent</td><td>Comptage physique de tout le stock à date fixe, souvent annuel.</td></tr>
<tr><td>Inventaire permanent</td><td>Suivi continu des entrées et sorties donnant le stock théorique à tout moment.</td></tr>
<tr><td>Inventaire tournant</td><td>Comptage d'une partie des références à intervalles réguliers, sans arrêt de l'activité.</td></tr>
<tr><td>Ishikawa</td><td>Diagramme causes-effet selon les 5M : matière, matériel, méthode, main-d'œuvre, milieu.</td></tr>
<tr><td>ISO 26000</td><td>Norme de lignes directrices sur la responsabilité sociétale (7 questions centrales).</td></tr>
<tr><td>Juste-à-temps</td><td>Livrer la bonne quantité au moment exact du besoin.</td></tr>
<tr><td>Kaizen</td><td>Amélioration continue par petits pas impliquant tous les salariés.</td></tr>
<tr><td>Kanban</td><td>Étiquette ou signal qui déclenche le réapprovisionnement d'un poste en flux tiré.</td></tr>
<tr><td>Kitting</td><td>Préparation de kits regroupant les pièces nécessaires à une opération de montage.</td></tr>
<tr><td>KPI</td><td>Indicateur clé de performance.</td></tr>
</table>
` },
      {
        title: "12.3 – Glossaire de L à P",
        content: `
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Terme</th><th>Définition</th></tr>
<tr><td>Lean</td><td>Démarche d'organisation visant à éliminer les gaspillages et à créer de la valeur pour le client.</td></tr>
<tr><td>Lettre de voiture</td><td>Document de transport qui matérialise le contrat entre expéditeur, transporteur et destinataire.</td></tr>
<tr><td>LIFO</td><td>Dernier entré, premier sorti (gestion physique de certains produits en vrac ou gerbés).</td></tr>
<tr><td>Ligne de commande</td><td>Une référence et sa quantité dans une commande.</td></tr>
<tr><td>Litige</td><td>Désaccord sur une livraison (manquant, avarie, retard), à traiter avec preuves.</td></tr>
<tr><td>Logistique inverse</td><td>Gestion des flux retour : retours clients, emballages, palettes, produits rappelés.</td></tr>
<tr><td>Lot</td><td>Ensemble d'unités fabriquées dans des conditions identiques, identifié par un numéro.</td></tr>
<tr><td>Magasinier</td><td>Opérateur chargé de réceptionner, stocker et préparer les produits.</td></tr>
<tr><td>Manutention</td><td>Déplacement manuel ou mécanique des charges.</td></tr>
<tr><td>Messagerie</td><td>Transport de colis et petits envois, regroupés sur des plateformes.</td></tr>
<tr><td>Milk run</td><td>Tournée régulière de collecte ou de livraison chez plusieurs fournisseurs ou postes.</td></tr>
<tr><td>Mise en stock</td><td>Rangement d'un produit reçu à l'emplacement attribué et validation dans le WMS.</td></tr>
<tr><td>MRP</td><td>Méthode de calcul des besoins en composants à partir du plan de production.</td></tr>
<tr><td>Multimodal</td><td>Transport utilisant plusieurs modes (route, rail, fluvial, maritime).</td></tr>
<tr><td>Navette</td><td>Système automatisé circulant dans un rayonnage pour stocker et déstocker des bacs.</td></tr>
<tr><td>Niveleur de quai</td><td>Plateforme articulée qui compense la différence de hauteur entre le quai et le camion.</td></tr>
<tr><td>Numéro ONU</td><td>Numéro à quatre chiffres identifiant une matière dangereuse au transport.</td></tr>
<tr><td>Ordre de transport</td><td>Demande formelle de prise en charge adressée au transporteur.</td></tr>
<tr><td>OTIF</td><td>« À l'heure et complet » : part des livraisons conformes en délai et en quantité.</td></tr>
<tr><td>Palette</td><td>Plateau de chargement manutentionné par engins ; formats 1 200 × 800 et 1 200 × 1 000 mm.</td></tr>
<tr><td>Palettisation</td><td>Constitution d'une palette selon un plan de couches stable.</td></tr>
<tr><td>Pareto</td><td>Principe selon lequel une minorité de causes produit la majorité des effets (règle 20/80).</td></tr>
<tr><td>PDCA</td><td>Roue de Deming : planifier, faire, vérifier, agir.</td></tr>
<tr><td>Picking</td><td>Prélèvement des articles dans les emplacements pour préparer une commande.</td></tr>
<tr><td>Pick-to-light</td><td>Préparation guidée par des voyants indiquant l'emplacement et la quantité.</td></tr>
<tr><td>Plan de chargement</td><td>Ordre et position des palettes dans le véhicule selon les arrêts et la répartition des masses.</td></tr>
<tr><td>Plan de circulation</td><td>Règles et marquages séparant piétons et engins dans l'entrepôt.</td></tr>
<tr><td>Plan de prévention</td><td>Document qui organise la prévention lorsqu'une entreprise extérieure intervient sur le site.</td></tr>
<tr><td>Plateforme</td><td>Site logistique de transit ou de stockage desservant une zone.</td></tr>
<tr><td>Point de commande</td><td>Niveau de stock qui déclenche une commande : consommation pendant le délai + stock de sécurité.</td></tr>
<tr><td>Porteur</td><td>Camion dont la caisse est fixée au châssis.</td></tr>
<tr><td>Préparation de commandes</td><td>Prélèvement, contrôle, emballage et étiquetage pour servir une commande.</td></tr>
<tr><td>Prestataire logistique</td><td>Entreprise qui réalise des opérations logistiques pour le compte de clients.</td></tr>
<tr><td>Productivité</td><td>Quantité produite par unité de temps : lignes, colis ou palettes par heure.</td></tr>
<tr><td>Protocole de sécurité</td><td>Document écrit pour les opérations de chargement et de déchargement (art. R4515-4 à R4515-11).</td></tr>
<tr><td>Put-to-light</td><td>Répartition guidée par voyants des articles prélevés en lot vers les commandes.</td></tr>
</table>
` },
      {
        title: "12.4 – Glossaire de Q à Z",
        content: `
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Terme</th><th>Définition</th></tr>
<tr><td>QQOQCP</td><td>Méthode de questionnement : qui, quoi, où, quand, comment, pourquoi.</td></tr>
<tr><td>Quai</td><td>Zone où se font le chargement et le déchargement des véhicules.</td></tr>
<tr><td>Quarantaine</td><td>Zone ou statut bloquant des produits en attente de décision qualité.</td></tr>
<tr><td>R489</td><td>Recommandation de la CNAM sur les chariots automoteurs à conducteur porté (catégories 1A à 7).</td></tr>
<tr><td>Rack</td><td>Rayonnage métallique destiné au stockage de palettes.</td></tr>
<tr><td>Rappel de produit</td><td>Retrait d'un produit déjà vendu ; publication possible sur le site public RappelConso.</td></tr>
<tr><td>Réapprovisionnement</td><td>Remplissage d'un emplacement de picking à partir de la réserve.</td></tr>
<tr><td>Réception</td><td>Déchargement, contrôle et enregistrement des marchandises arrivées.</td></tr>
<tr><td>Référence</td><td>Article identifié par un code unique dans le système.</td></tr>
<tr><td>Réserves</td><td>Mentions précises des dommages ou manquants sur le document de transport, confirmées sous 3 jours (art. L133-3 du Code de commerce).</td></tr>
<tr><td>Retour</td><td>Produit renvoyé par le client, à contrôler et à orienter (remise en stock, réparation, destruction).</td></tr>
<tr><td>RFID</td><td>Identification par radiofréquence, avec des étiquettes électroniques lues sans contact.</td></tr>
<tr><td>Rotation des stocks</td><td>Nombre de fois où le stock se renouvelle sur une période.</td></tr>
<tr><td>RSE</td><td>Responsabilité sociétale des entreprises : intégration des enjeux sociaux et environnementaux.</td></tr>
<tr><td>Rupture de stock</td><td>Absence de produit disponible pour satisfaire une demande.</td></tr>
<tr><td>Semi-remorque</td><td>Remorque sans essieu avant, attelée à un tracteur routier.</td></tr>
<tr><td>5S</td><td>Méthode d'organisation du poste : trier, ranger, nettoyer, standardiser, maintenir.</td></tr>
<tr><td>SSCC</td><td>Numéro séquentiel de colis de 18 chiffres, unique pour chaque unité logistique.</td></tr>
<tr><td>Stock de sécurité</td><td>Quantité gardée pour faire face aux aléas de consommation ou de délai.</td></tr>
<tr><td>Stock dormant</td><td>Stock sans mouvement depuis longtemps.</td></tr>
<tr><td>Stock moyen</td><td>Niveau moyen du stock sur une période.</td></tr>
<tr><td>Supply chain</td><td>Chaîne logistique globale, du fournisseur du fournisseur au client du client.</td></tr>
<tr><td>Taux de remplissage</td><td>Part de la capacité d'un véhicule, d'un emplacement ou d'un entrepôt réellement utilisée.</td></tr>
<tr><td>Taux de service</td><td>Part de la demande satisfaite dans les conditions prévues.</td></tr>
<tr><td>Taux d'erreur</td><td>Lignes ou commandes erronées rapportées au total traité.</td></tr>
<tr><td>Terminal RF</td><td>Terminal radiofréquence avec lecteur de codes-barres, connecté au WMS.</td></tr>
<tr><td>Tournée</td><td>Circuit de livraison qui dessert plusieurs clients dans un ordre optimisé.</td></tr>
<tr><td>Traçabilité</td><td>Capacité à retrouver l'historique, l'origine et la localisation d'un produit.</td></tr>
<tr><td>Transitaire</td><td>Intermédiaire qui organise le transport international et les formalités de douane.</td></tr>
<tr><td>Transpalette</td><td>Engin de manutention de palettes ; à conducteur porté, il relève de la catégorie 1A.</td></tr>
<tr><td>Unité de charge</td><td>Charge regroupée pour être manutentionnée en une fois (palette, conteneur).</td></tr>
<tr><td>Unité de manutention</td><td>Unité déplacée en une fois : colis, palette, bac.</td></tr>
<tr><td>UVC</td><td>Unité de vente consommateur : l'article vendu à l'unité.</td></tr>
<tr><td>Vague</td><td>Lancement groupé de commandes à préparer pour un même départ.</td></tr>
<tr><td>VGP</td><td>Vérification générale périodique ; tous les 6 mois pour les chariots (arrêté du 1er mars 2004).</td></tr>
<tr><td>Voice picking</td><td>Préparation guidée par commandes vocales via un casque.</td></tr>
<tr><td>Volumétrie</td><td>Volumes traités (lignes, colis, palettes) servant à dimensionner l'activité.</td></tr>
<tr><td>VSM</td><td>Cartographie des flux de valeur, outil du lean.</td></tr>
<tr><td>Wilson</td><td>Formule de la quantité économique de commande : Q* = √(2 × D × Cc / Cp).</td></tr>
<tr><td>WMS</td><td>Logiciel de gestion d'entrepôt (chez ALPIDIS : LogiFlex).</td></tr>
<tr><td>Zone de préparation</td><td>Espace dédié au prélèvement et à la constitution des commandes.</td></tr>
<tr><td>Zone tampon</td><td>Espace d'attente entre deux opérations (avant chargement, après réception).</td></tr>
</table>
` },
      {
        title: "12.5 – Fiches de révision par bloc et formules clés",
        content: `
<h3>BC01 – Opérations logistiques en environnement sécurisé</h3>
<ul>
<li>Situer l'activité dans la supply chain : flux physiques, d'information, financiers.</li>
<li>Prévention : 9 principes généraux (art. L4121-2), DUERP, protocole de sécurité chargement-déchargement, manutention manuelle (55 kg maximum en port habituel sauf aptitude reconnue, jamais plus de 105 kg ; 25 kg pour les femmes).</li>
<li>Réception : rendez-vous, contrôle quantitatif et qualitatif, réserves précises puis confirmation sous 3 jours, saisie dans le WMS.</li>
<li>Stock : emplacements, FIFO, FEFO, inventaires permanent, intermittent et tournant, analyse ABC, démarque.</li>
</ul>
<h3>BC02 – Activités coordonnées pour la satisfaction du client</h3>
<ul>
<li>Préparation : « homme vers produit » ou « produit vers homme », par commande, par lot, par zone, par vague ; terminal RF, pick-to-light, voice picking.</li>
<li>Logistique industrielle : bord de ligne, kanban, juste-à-temps, kitting, milk run.</li>
<li>Transport : tournée, plan de chargement, lettre de voiture ou CMR, Incoterms 2020, temps de conduite (règlement (CE) n° 561/2006 : 9 h par jour, pause de 45 min après 4 h 30).</li>
<li>Retours de supports : palettes EPAL, bons d'échange.</li>
</ul>
<h3>BC03 – Efficacité et responsabilité</h3>
<ul>
<li>Adapter le processus au produit : dangereux (ADR, FDS, CLP), alimentaire (DLC, DDM, lots), fragile, volumineux.</li>
<li>Traçabilité : GTIN, SSCC, GS1-128, DataMatrix, RFID ; « un pas en amont, un pas en aval » (règlement (CE) n° 178/2002).</li>
<li>RSE : ISO 26000, loi AGEC, décret tertiaire (− 40 % en 2030), ADEME ; toujours chiffrer gains, coûts et indicateurs.</li>
<li>Coordination : calcul d'effectif, planning, briefing, PDCA, 5S, Ishikawa.</li>
</ul>
<h3>BC04 – Conduite en sécurité</h3>
<ul>
<li>R489 : 1A transpalette porté, 1B gerbeur porté, 3 porte-à-faux ≤ 6 000 kg, 5 mât rétractable ; CACES valable 5 ans.</li>
<li>Autorisation de conduite délivrée par l'employeur (art. R4323-56) ; formation adéquate (art. R4323-55) ; VGP tous les 6 mois.</li>
<li>Prise de poste : vérifications visuelles et fonctionnelles, lecture de la plaque de charge ; fin de poste : fourches au sol, frein, clé retirée, mise en charge au local batteries.</li>
</ul>
<h3>Formules clés</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur</th><th>Formule</th><th>Exemple ALPIDIS</th></tr>
<tr><td>Stock moyen</td><td>(stock initial + stock final) / 2</td><td>(3 400 + 4 600) / 2 = 4 000</td></tr>
<tr><td>Rotation</td><td>sorties de la période / stock moyen</td><td>48 000 / 4 000 = 12 fois par an</td></tr>
<tr><td>Couverture</td><td>stock / consommation moyenne par jour</td><td>4 600 / 200 = 23 jours</td></tr>
<tr><td>CMUP</td><td>(valeur stock initial + valeur entrées) / (quantité initiale + quantité entrée)</td><td>12 920 / 1 000 = 12,92 €</td></tr>
<tr><td>Point de commande</td><td>consommation par jour × délai + stock de sécurité</td><td>200 × 5 + 600 = 1 600</td></tr>
<tr><td>Wilson</td><td>Q* = √(2 × D × Cc / Cp)</td><td>√(2 × 12 000 × 60 / 0,8) = 1 342 unités</td></tr>
<tr><td>Taux de service</td><td>demandes servies / demandes totales × 100</td><td>1 203 / 1 240 = 97,0 %</td></tr>
<tr><td>Productivité</td><td>quantité traitée / heures travaillées</td><td>6 552 / 56 = 117 lignes par heure</td></tr>
<tr><td>Taux de remplissage</td><td>capacité utilisée / capacité totale × 100</td><td>15 / 18 = 83,3 %</td></tr>
<tr><td>Effectif</td><td>charge en heures / heures par personne (arrondi supérieur)</td><td>80 / 7 = 11,43 donc 12</td></tr>
</table>
<p>Dans Wilson, D est la demande annuelle, Cc le coût d'une commande et Cp le coût de possession d'une unité pendant un an.</p>
` },
      {
        title: "12.6 – Sigles utiles",
        content: `
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Sigle</th><th>Signification</th></tr>
<tr><td>ADEME</td><td>Agence de la transition écologique</td></tr>
<tr><td>AGEC</td><td>Loi anti-gaspillage pour une économie circulaire (10 février 2020)</td></tr>
<tr><td>CCF</td><td>Contrôle en cours de formation</td></tr>
<tr><td>CCI</td><td>Chambre de commerce internationale (Incoterms)</td></tr>
<tr><td>CFA</td><td>Centre de formation d'apprentis</td></tr>
<tr><td>CNAM</td><td>Caisse nationale de l'assurance maladie (recommandations R489)</td></tr>
<tr><td>CSRD</td><td>Directive européenne sur le reporting de durabilité</td></tr>
<tr><td>OPCO</td><td>Opérateur de compétences, financeur du contrat d'apprentissage</td></tr>
<tr><td>PSE</td><td>Prévention-santé-environnement</td></tr>
<tr><td>QHSE</td><td>Qualité, hygiène, sécurité, environnement</td></tr>
<tr><td>RNCP</td><td>Répertoire national des certifications professionnelles</td></tr>
<tr><td>TMS</td><td>Troubles musculosquelettiques</td></tr>
</table>
` },
      {
        title: "12.7 – Quiz du chapitre",
        content: `
<p><strong>1. Le SSCC comporte :</strong><br>A. 8 chiffres<br>B. 13 chiffres<br>C. 14 chiffres<br>D. 18 chiffres</p>
<p><strong>2. Un produit portant « à consommer jusqu'au » est géré avec :</strong><br>A. une DDM<br>B. une DLC<br>C. un numéro ONU<br>D. un Incoterm</p>
<p><strong>3. Sorties annuelles 36 000, stock moyen 3 000 : la rotation est de :</strong><br>A. 3<br>B. 10<br>C. 12<br>D. 120</p>
<p><strong>4. Le cross-docking consiste à :</strong><br>A. stocker longtemps<br>B. transférer sans mise en stock<br>C. inventorier en continu<br>D. préparer par vague</p>
<p><strong>5. Un gerbeur à conducteur porté relève de la catégorie R489 :</strong><br>A. 1A<br>B. 1B<br>C. 3<br>D. 5</p>
<p><strong>6. La VGP d'un chariot a lieu :</strong><br>A. tous les mois<br>B. tous les 6 mois<br>C. tous les ans<br>D. tous les 5 ans</p>
<p><strong>7. Le kanban est un outil de :</strong><br>A. flux poussé<br>B. flux tiré<br>C. transport international<br>D. stockage de matières dangereuses</p>
<p><strong>8. Stock de 10 unités à 20 € et entrée de 30 unités à 24 € : le CMUP vaut :</strong><br>A. 22 €<br>B. 23 €<br>C. 24 €<br>D. 21 €</p>
<p><strong>9. Les Incoterms 2020 comptent :</strong><br>A. 9 règles<br>B. 11 règles<br>C. 13 règles<br>D. 7 règles</p>
<p><strong>10. OTIF mesure :</strong><br>A. la productivité<br>B. les livraisons à l'heure et complètes<br>C. le taux de remplissage<br>D. la démarque</p>
<h3>Corrigé expliqué</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Q</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>D</td><td>Le SSCC identifie chaque unité logistique sur 18 chiffres.</td></tr>
<tr><td>2</td><td>B</td><td>La DLC concerne les produits très périssables, interdits à la vente après la date.</td></tr>
<tr><td>3</td><td>C</td><td>36 000 / 3 000 = 12 rotations.</td></tr>
<tr><td>4</td><td>B</td><td>Les produits passent du quai de réception au quai d'expédition sans stockage.</td></tr>
<tr><td>5</td><td>B</td><td>1B : gerbeurs à conducteur porté, levée supérieure à 1,20 m.</td></tr>
<tr><td>6</td><td>B</td><td>Arrêté du 1er mars 2004 : tous les 6 mois.</td></tr>
<tr><td>7</td><td>B</td><td>Le kanban déclenche le réapprovisionnement à partir de la consommation réelle.</td></tr>
<tr><td>8</td><td>B</td><td>(200 + 720) / 40 = 920 / 40 = 23 €.</td></tr>
<tr><td>9</td><td>B</td><td>EXW, FCA, CPT, CIP, DAP, DPU, DDP, FAS, FOB, CFR, CIF.</td></tr>
<tr><td>10</td><td>B</td><td>On Time In Full : à l'heure et complet.</td></tr>
</table>
` },
      {
        title: "12.8 – Cas pratique corrigé : une journée complète chez ALPIDIS LOGISTIQUE",
        content: `
<h3>Énoncé</h3>
<p>Théo GIRAUD, apprenti chez ALPIDIS LOGISTIQUE (entreprise fictive), suit Nadia ROCHE pendant une journée.</p>
<ul>
<li><strong>7 h, réception (BC01)</strong> : un camion livre 33 palettes pour BRICO-ALPES ; 2 palettes ont le film déchiré et des cartons écrasés. Référence « perceuse P18 » : stock initial 400 unités à 12,50 €, entrée de 600 unités à 13,20 €.</li>
<li><strong>10 h, stocks (BC01)</strong> : pour la P18, sorties annuelles 48 000, stock en début d'année 3 400, stock actuel 4 600, 240 jours ouvrés, délai fournisseur 5 jours, stock de sécurité 600.</li>
<li><strong>13 h, expédition (BC02)</strong> : le porteur 19 t (18 emplacements palettes) part avec 15 palettes. Sur le mois, 1 240 commandes livrées dont 1 203 à l'heure et complètes.</li>
<li><strong>15 h, rappel (BC03)</strong> : CAPSANTÉ demande la localisation d'un lot de crème.</li>
<li><strong>17 h, engins (BC04)</strong> : la dernière VGP d'un chariot de catégorie 3 date du 10 mai ; nous sommes le 22 novembre. Un intérimaire titulaire d'un CACES R489 catégorie 5 veut utiliser ce chariot.</li>
</ul>
<h3>Travail à faire</h3>
<ol>
<li>Indiquez la conduite à tenir pour les 2 palettes endommagées.</li>
<li>Calculez le CMUP de la P18 après l'entrée.</li>
<li>Calculez stock moyen, rotation, couverture actuelle et point de commande.</li>
<li>Calculez le taux de remplissage du porteur et l'OTIF du mois.</li>
<li>Décrivez la recherche du lot pour CAPSANTÉ.</li>
<li>Le chariot et l'intérimaire peuvent-ils être utilisés ?</li>
</ol>
<h3>Corrigé</h3>
<p><strong>1.</strong> Contrôler et photographier, inscrire des réserves précises sur la lettre de voiture (nombre de palettes, nature des dommages), les faire contresigner par le conducteur, puis les confirmer au transporteur dans les 3 jours (hors jours fériés) par lettre recommandée (art. L133-3 du Code de commerce). Mettre les produits en quarantaine et prévenir le client.</p>
<p><strong>2.</strong> CMUP = (400 × 12,50 + 600 × 13,20) / (400 + 600) = (5 000 + 7 920) / 1 000 = <strong>12,92 €</strong>.</p>
<p><strong>3.</strong> Stock moyen = (3 400 + 4 600) / 2 = 4 000 ; rotation = 48 000 / 4 000 = <strong>12</strong> ; consommation par jour = 48 000 / 240 = 200 ; couverture = 4 600 / 200 = <strong>23 jours</strong> ; point de commande = 200 × 5 + 600 = <strong>1 600 unités</strong>.</p>
<p><strong>4.</strong> Taux de remplissage = 15 / 18 × 100 = <strong>83,3 %</strong> ; OTIF = 1 203 / 1 240 × 100 = <strong>97,0 %</strong>.</p>
<p><strong>5.</strong> Rechercher le lot dans LogiFlex, lister les emplacements et les expéditions (dates, destinataires, SSCC), bloquer le stock restant, le compter et l'isoler, puis transmettre la liste à CAPSANTÉ et à Julien MOREL (QHSE).</p>
<p><strong>6.</strong> Non. La VGP devait être faite au plus tard le 10 novembre (6 mois) : le chariot est retiré du service jusqu'à la vérification. L'intérimaire n'a pas de CACES de catégorie 3 et surtout aucune autorisation de conduite délivrée pour ce chariot : il ne peut pas le conduire.</p>
` },
    ],
  },
];
