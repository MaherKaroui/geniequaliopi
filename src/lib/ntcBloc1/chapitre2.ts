import type { CourseChapter } from "../courseContent";

export const NTCB1_CHAPITRE2: CourseChapter = {
  title: "Chapitre 2 – Module 1 : assurer une veille commerciale (BC01-1)",
  description: "Comprendre à quoi sert la veille commerciale, distinguer ses différents axes, choisir des sources fiables et des outils adaptés, organiser un dispositif de veille régulier et partagé, analyser le marché et la concurrence, puis synthétiser les informations dans une matrice SWOT et une SWOT croisée dont on tire des axes stratégiques — la base de l'entretien technique du bloc 1.",
  sections: [
    { title: "2.1 – Pourquoi faire de la veille commerciale ?", content: `
<h3>Définition</h3>
<p>La <strong>veille commerciale</strong> est une activité organisée et continue qui consiste à rechercher, collecter, trier, analyser et diffuser des informations sur l'environnement de l'entreprise — marché, clients, concurrents, techniques, réglementation — pour éclairer les décisions commerciales. Le mot important est « organisée » : lire un article de temps en temps n'est pas de la veille ; disposer de sources choisies, d'une fréquence, d'une méthode d'analyse et d'un circuit de diffusion, c'en est.</p>
<p>Dans le titre professionnel, la veille est la première compétence du bloc 1 (BC01-1 « Assurer une veille commerciale »). Elle conditionne les trois autres : on ne peut pas cibler, fixer des objectifs réalistes, argumenter au téléphone ni interpréter ses résultats sans connaître son marché.</p>
<h3>Trois usages de la veille pour le technico-commercial</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Usage</th><th>Question à laquelle la veille répond</th><th>Exemple Valvéo (fictif)</th></tr>
<tr><td>Décider</td><td>Où concentrer mes efforts ? Quels segments, quels produits ?</td><td>Les fromageries et laiteries du secteur consomment le plus d'eau de lavage : on les cible en priorité</td></tr>
<tr><td>Anticiper</td><td>Qu'est-ce qui va changer dans les mois qui viennent ?</td><td>Un site annonce une extension de sa ligne de production : c'est le moment de proposer FiltraCompact</td></tr>
<tr><td>Argumenter</td><td>Que dire au client pour être pertinent et crédible ?</td><td>Hydrotec Process annonce 14 semaines de délai : Valvéo peut mettre en avant sa disponibilité</td></tr>
</table>
<h3>Ce que la veille n'est pas</h3>
<ul>
  <li><strong>De l'espionnage</strong> : la veille utilise uniquement des informations accessibles de façon licite (publications, sites, salons, échanges loyaux). Se faire passer pour un client chez un concurrent sous une fausse identité, obtenir des documents internes d'une autre entreprise ou inciter un salarié à divulguer des informations confidentielles sont des pratiques déloyales et risquées, que le commercial doit refuser.</li>
  <li><strong>Une collecte sans fin</strong> : accumuler des informations qu'on n'exploite pas coûte du temps. La veille part de questions précises et débouche sur des actions.</li>
  <li><strong>Le travail d'une seule personne</strong> : les meilleures informations viennent souvent du terrain (techniciens, ADV, commerciaux). La veille est un travail d'équipe que le technico-commercial anime sur son secteur.</li>
</ul>
<blockquote><strong>À retenir.</strong> Une information de veille n'a de valeur que si elle est <em>fiable</em>, <em>datée</em>, <em>sourcée</em> et <em>exploitée</em>. La question à se poser à chaque fois : « Qu'est-ce que je fais de cette information ? »</blockquote>
` },
    { title: "2.2 – Les axes de la veille commerciale", content: `
<h3>Six axes complémentaires</h3>
<p>On distingue habituellement plusieurs axes de veille. Le technico-commercial n'a pas besoin de tout couvrir avec la même intensité : il choisit les axes utiles à son secteur et à sa stratégie.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Axe</th><th>Objet</th><th>Questions types</th></tr>
<tr><td>Veille marché (ou commerciale au sens strict)</td><td>Taille, structure et évolution du marché, tendances de la demande</td><td>Le marché croît-il ? Quels segments se développent ? Quels investissements sont prévus ?</td></tr>
<tr><td>Veille clients et prospects</td><td>Actualité des entreprises du secteur</td><td>Qui agrandit, déménage, change de dirigeant, rencontre des difficultés, recrute ?</td></tr>
<tr><td>Veille concurrentielle</td><td>Offres, prix, actions et positionnement des concurrents</td><td>Quels produits lancent-ils ? À quels prix ? Quels clients ont-ils gagnés ou perdus ?</td></tr>
<tr><td>Veille technologique</td><td>Évolutions des techniques, des produits, des matériaux, du numérique</td><td>Quelle innovation peut rendre notre offre plus attractive… ou obsolète ?</td></tr>
<tr><td>Veille réglementaire et normative</td><td>Lois, règlements, normes qui concernent les clients ou la vente</td><td>Quelle nouvelle obligation va pousser les clients à investir ? Quelle règle encadre ma prospection ?</td></tr>
<tr><td>Veille sociétale et environnementale</td><td>Attentes de la société, enjeux environnementaux, image</td><td>Les clients sont-ils incités à réduire leur consommation d'eau ou d'énergie ?</td></tr>
</table>
<h3>Application à Valvéo : une question par axe</h3>
<p>Pour lancer FiltraCompact sur le secteur Drôme-Ardèche-sud Isère, Léa ROUSSEL formule une question précise par axe. C'est la meilleure façon d'éviter une veille trop large.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Axe</th><th>Question de veille de Léa (fictive)</th></tr>
<tr><td>Marché</td><td>Quels établissements agroalimentaires du secteur investissent dans la réduction de leur consommation d'eau et d'énergie ?</td></tr>
<tr><td>Clients et prospects</td><td>Quels sites agrandissent leurs lignes, changent de responsable de production ou ont des difficultés de rejets d'eaux usées ?</td></tr>
<tr><td>Concurrence</td><td>Quelles offres, quels prix et quels délais proposent Hydrotec Process, Flowline Distribution et Pumpex Services ?</td></tr>
<tr><td>Technologique</td><td>Quelles technologies de filtration et quels capteurs connectés apparaissent pour le recyclage des eaux de lavage ?</td></tr>
<tr><td>Réglementaire</td><td>Quelles règles encadrent la réutilisation des eaux dans les industries alimentaires, et quelles règles s'appliquent à ma prospection ?</td></tr>
<tr><td>Sociétale</td><td>Les épisodes de sécheresse et de restriction d'eau dans la vallée du Rhône poussent-ils les sites à agir ?</td></tr>
</table>
<blockquote><strong>Erreur fréquente.</strong> Confondre veille réglementaire « pour le client » et veille réglementaire « pour soi ». La première porte sur les obligations qui créent des besoins chez vos clients ; la seconde sur les règles que vous devez respecter pour prospecter (protection des données, démarchage). Les deux sont nécessaires ; la seconde est traitée au chapitre 4.</blockquote>
<h3>Le cas particulier des acheteurs publics</h3>
<p>Quand une partie de la clientèle est publique (collectivités, régies des eaux, hôpitaux), la veille inclut le suivi des <strong>avis d'appels publics à la concurrence</strong>. Ils sont publiés notamment au Bulletin officiel des annonces des marchés publics (BOAMP) et sur les profils d'acheteurs. Repérer tôt un projet permet de préparer une réponse de qualité, voire de rencontrer les services techniques en amont pour comprendre leurs besoins, dans le respect des règles de la commande publique.</p>
` },
    { title: "2.3 – Les sources d'information : où chercher et comment juger leur fiabilité", content: `
<h3>Panorama des sources</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Famille de sources</th><th>Exemples</th><th>Intérêt</th><th>Limites</th></tr>
<tr><td>Sources internes</td><td>CRM, historique des ventes, comptes rendus de visite, remontées du SAV et de l'ADV, questions des clients</td><td>Gratuites, très ciblées, souvent exclusives</td><td>Dispersées, rarement formalisées</td></tr>
<tr><td>Presse professionnelle</td><td>Revues spécialisées du secteur client (agroalimentaire, eau, industrie), lettres d'information</td><td>Analyse du marché, actualité des entreprises, nouveautés</td><td>Parfois payante ; information déjà connue des concurrents</td></tr>
<tr><td>Presse économique régionale</td><td>Quotidiens régionaux, pages économie, magazines économiques locaux</td><td>Investissements, implantations, recrutements locaux</td><td>Information générale, à approfondir</td></tr>
<tr><td>Organisations professionnelles</td><td>Fédérations et associations régionales des industries agroalimentaires, chambres de commerce et d'industrie, agences de développement économique</td><td>Études de marché, annuaires, événements</td><td>Parfois réservées aux adhérents</td></tr>
<tr><td>Données publiques sur les entreprises</td><td>Registres et annuaires officiels d'entreprises (identification, activité, effectif, dirigeants), publications légales</td><td>Fiables pour l'identification et l'activité</td><td>Peu d'informations sur les besoins</td></tr>
<tr><td>Commande publique</td><td>BOAMP, profils d'acheteurs</td><td>Projets précis, budgets, calendriers</td><td>Concurrence forte, procédures formelles</td></tr>
<tr><td>Sites et publications des concurrents</td><td>Sites internet, catalogues, fiches techniques, communiqués, offres d'emploi</td><td>Offre, prix publics, stratégie, recrutements</td><td>Information choisie par le concurrent lui-même</td></tr>
<tr><td>Réseaux sociaux professionnels</td><td>Pages entreprises, publications des dirigeants et des responsables techniques, groupes thématiques</td><td>Signaux faibles, changements de poste, projets</td><td>Informations à recouper</td></tr>
<tr><td>Salons et événements</td><td>Salons professionnels, journées techniques, conférences</td><td>Nouveautés, contacts directs, discussions informelles</td><td>Coût en temps ; information orale à vérifier</td></tr>
<tr><td>Fournisseurs et partenaires</td><td>Fabricants, installateurs, bureaux d'études</td><td>Vision du marché, projets en préparation</td><td>Intérêts propres à prendre en compte</td></tr>
</table>
<h3>Évaluer la fiabilité d'une information</h3>
<p>Avant d'utiliser une information, posez-vous cinq questions simples :</p>
<ol>
  <li><strong>Qui est la source ?</strong> Une institution, un média reconnu, l'entreprise elle-même, un anonyme ?</li>
  <li><strong>Quand ?</strong> L'information est-elle datée ? Est-elle encore d'actualité ?</li>
  <li><strong>Comment la source le sait-elle ?</strong> Est-ce un fait vérifiable, une estimation, une opinion, une rumeur ?</li>
  <li><strong>Est-ce recoupé ?</strong> Une deuxième source indépendante dit-elle la même chose ?</li>
  <li><strong>Quel intérêt a la source ?</strong> Un concurrent qui annonce une « révolution » a intérêt à le dire.</li>
</ol>
<p>Une grille de cotation simple permet de noter chaque information dans la fiche de veille :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Cote</th><th>Signification</th><th>Exemple (fictif)</th></tr>
<tr><td>A – fiable</td><td>Source officielle ou fait vérifié et recoupé</td><td>Extension de la Laiterie du Haut-Vivarais annoncée par l'entreprise et la presse régionale</td></tr>
<tr><td>B – probable</td><td>Source sérieuse, non recoupée</td><td>Article d'une revue professionnelle sur les délais d'Hydrotec</td></tr>
<tr><td>C – à vérifier</td><td>Information orale, rumeur, source intéressée</td><td>« Il paraît que Pumpex va baisser ses prix », entendu sur un salon</td></tr>
</table>
<blockquote><strong>À retenir.</strong> Une information de cote C ne doit jamais être présentée comme un fait au client ni au jury. Elle sert à orienter une vérification.</blockquote>
<h3>Le terrain : la source la plus précieuse</h3>
<p>Le technico-commercial est lui-même un capteur d'informations. Chaque appel, chaque visite, chaque échange avec un client ou un technicien peut révéler une information utile : un projet, une insatisfaction vis-à-vis d'un concurrent, une contrainte nouvelle. Encore faut-il la noter immédiatement, dans un champ dédié du CRM ou dans une fiche de veille, sinon elle est perdue.</p>
` },
    { title: "2.4 – Les outils de la veille", content: `
<h3>Des outils simples suffisent</h3>
<p>Il n'est pas nécessaire d'acheter un logiciel coûteux pour faire une bonne veille. L'essentiel est d'automatiser la collecte pour gagner du temps et de centraliser les informations pour les retrouver.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Outil</th><th>Usage</th><th>Conseil</th></tr>
<tr><td>Alertes par mots-clés</td><td>Recevoir par e-mail les nouvelles pages ou articles contenant un mot-clé (nom d'un concurrent, d'un prospect, d'une technologie)</td><td>Combiner les mots-clés (« filtration » et « laiterie ») pour éviter le bruit</td></tr>
<tr><td>Agrégateur de flux (RSS)</td><td>Rassembler en un seul endroit les nouveautés de plusieurs sites et revues</td><td>Le consulter à heure fixe, 15 à 30 minutes par semaine</td></tr>
<tr><td>Réseau social professionnel</td><td>Suivre les pages des entreprises cibles et des concurrents, les publications des décideurs, les changements de poste</td><td>Créer des listes de suivi par segment</td></tr>
<tr><td>CRM</td><td>Enregistrer les informations de veille sur les fiches des comptes concernés ; partager avec l'équipe</td><td>Prévoir un champ ou un type d'activité « veille »</td></tr>
<tr><td>Tableur ou base partagée</td><td>Tenir le registre des fiches de veille, la grille concurrentielle, le relevé des prix</td><td>Une ligne par information, avec date, source, cote</td></tr>
<tr><td>Outils de commande publique</td><td>Recevoir les avis de marchés correspondant à des mots-clés et à une zone</td><td>Paramétrer les codes d'activité et le département</td></tr>
<tr><td>IA générative</td><td>Résumer un long document, proposer des pistes de recherche, reformuler une synthèse</td><td>Toujours vérifier les faits et les sources ; ne jamais y saisir de données personnelles ou confidentielles</td></tr>
</table>
<h3>L'IA générative dans la veille : un assistant, pas une source</h3>
<p>Les outils d'IA générative peuvent faire gagner du temps : résumer un rapport de 40 pages, comparer deux fiches techniques, proposer des mots-clés de veille. Mais ils peuvent aussi produire des informations fausses présentées avec assurance (chiffres inventés, références inexistantes). Trois règles :</p>
<ol>
  <li>Une réponse d'IA n'est jamais une source : on remonte au document d'origine et on le cite.</li>
  <li>On ne saisit pas dans un outil non validé par l'entreprise des informations confidentielles (prix, marges, noms de clients) ni des données personnelles.</li>
  <li>On garde l'esprit critique : un chiffre « trop beau » est vérifié deux fois.</li>
</ol>
<blockquote><strong>Erreur fréquente.</strong> Recopier dans une SWOT une affirmation produite par une IA (« le marché croît de 12 % par an ») sans source. Devant un jury, la question « d'où vient ce chiffre ? » est inévitable.</blockquote>
<h3>Organiser son temps de veille</h3>
<p>Une veille efficace tient dans un temps limité et régulier. Pour Léa ROUSSEL, le rythme retenu est le suivant :</p>
<ul>
  <li><strong>Chaque jour</strong> (5 minutes) : noter dans le CRM les informations recueillies pendant les appels et les visites.</li>
  <li><strong>Chaque lundi</strong> (30 minutes) : lire les alertes et l'agrégateur, rédiger les fiches de veille utiles.</li>
  <li><strong>Chaque mois</strong> (1 heure) : synthèse mensuelle d'une page diffusée à l'équipe, mise à jour de la grille concurrentielle.</li>
  <li><strong>Chaque trimestre</strong> : mise à jour de la matrice SWOT du secteur avant de construire le plan d'actions suivant.</li>
</ul>
` },
    { title: "2.5 – Organiser un dispositif de veille : le cycle et la fiche de veille", content: `
<h3>Le cycle de la veille en six étapes</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Ce qu'on fait</th><th>Exemple Valvéo (fictif)</th></tr>
<tr><td>1. Cibler</td><td>Définir les axes, les questions, les mots-clés et les entreprises à surveiller</td><td>Six questions (section 2.2), 40 sites prioritaires, 3 concurrents</td></tr>
<tr><td>2. Collecter</td><td>Choisir les sources et les outils, automatiser ce qui peut l'être</td><td>Alertes, agrégateur, listes sur un réseau social, BOAMP, remontées terrain</td></tr>
<tr><td>3. Trier</td><td>Éliminer le bruit, coter la fiabilité, garder ce qui répond aux questions</td><td>Sur 60 alertes de la semaine, 5 informations utiles</td></tr>
<tr><td>4. Analyser</td><td>Interpréter : opportunité ou menace ? Pour qui ? Avec quelle urgence ?</td><td>L'extension d'une laiterie est une opportunité à court terme</td></tr>
<tr><td>5. Diffuser</td><td>Transmettre aux bonnes personnes, au bon format</td><td>Fiche dans le CRM, point en réunion commerciale du vendredi</td></tr>
<tr><td>6. Exploiter</td><td>Décider une action et vérifier qu'elle a été menée</td><td>Appel du responsable de production dans la semaine, rendez-vous obtenu</td></tr>
</table>
<p>Le cycle recommence en permanence ; l'étape 6 nourrit l'étape 1 (de nouvelles questions apparaissent).</p>
<h3>La fiche de veille</h3>
<p>La fiche de veille est l'outil central du dispositif. Elle doit être courte (une demi-page) et toujours structurée de la même façon, pour être lue rapidement et retrouvée facilement.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Rubrique</th><th>Contenu</th></tr>
<tr><td>Date et auteur</td><td>Date de l'information et de la fiche ; qui l'a rédigée</td></tr>
<tr><td>Axe</td><td>Marché, clients, concurrence, technologique, réglementaire, sociétal</td></tr>
<tr><td>Source</td><td>Nom, lien ou référence, cote de fiabilité (A, B, C)</td></tr>
<tr><td>Fait observé</td><td>L'information, en une ou deux phrases factuelles</td></tr>
<tr><td>Analyse</td><td>Opportunité ou menace, impact pour l'entreprise, urgence</td></tr>
<tr><td>Action proposée</td><td>Ce qu'il faut faire, qui, quand</td></tr>
<tr><td>Destinataires</td><td>Qui doit être informé</td></tr>
<tr><td>Suite donnée</td><td>Complétée plus tard : action menée, résultat</td></tr>
</table>
<h3>Exemple de fiche de veille complétée (fictive)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><td><strong>Date / auteur</strong></td><td>8 février 2027 – Léa ROUSSEL</td></tr>
<tr><td><strong>Axe</strong></td><td>Clients et prospects</td></tr>
<tr><td><strong>Source</strong></td><td>Article de la presse économique régionale du 5 février 2027 et page entreprise de la Laiterie du Haut-Vivarais sur un réseau social professionnel – cote A (recoupé)</td></tr>
<tr><td><strong>Fait observé</strong></td><td>La Laiterie du Haut-Vivarais (prospect fictif, 85 salariés) annonce l'extension de son atelier de conditionnement pour la fin 2027 et la création de 12 emplois.</td></tr>
<tr><td><strong>Analyse</strong></td><td>Opportunité forte : une extension augmente les volumes d'eau de lavage ; le projet est en phase de conception, c'est le moment d'intégrer une solution de recyclage. Urgence moyenne (décisions d'investissement dans les 3 à 6 mois).</td></tr>
<tr><td><strong>Action proposée</strong></td><td>Appeler le responsable de production d'ici le 12 février pour proposer un rendez-vous ; préparer un chiffrage indicatif des économies d'eau.</td></tr>
<tr><td><strong>Destinataires</strong></td><td>Claire FONTANEL, Thomas VIDAL (ADV)</td></tr>
<tr><td><strong>Suite donnée</strong></td><td>Rendez-vous obtenu pour le 23 février 2027 (mis à jour le 11 février)</td></tr>
</table>
<h3>Diffuser la veille sans noyer les destinataires</h3>
<ul>
  <li><strong>Information urgente</strong> (un appel d'offres qui ferme dans 15 jours, un client qui menace de partir) : message direct à la personne concernée.</li>
  <li><strong>Information utile</strong> : fiche dans le CRM, rattachée au compte concerné, visible par l'équipe.</li>
  <li><strong>Tendances</strong> : synthèse mensuelle d'une page, trois à cinq points avec leurs conséquences.</li>
</ul>
<blockquote><strong>Lien avec l'épreuve du bloc 1.</strong> Lors de l'entretien technique, le jury peut vous demander d'où viennent les éléments de votre SWOT. Pouvoir répondre « de telle fiche de veille, telle source, telle date » montre que votre analyse repose sur un dispositif réel.</blockquote>
` },
    { title: "2.6 – Analyser le marché : taille, segments, tendances et environnement (PESTEL)", content: `
<h3>Les questions de l'analyse de marché</h3>
<p>Analyser un marché, c'est répondre à quelques questions structurantes : combien d'acheteurs potentiels ? Quelle part est déjà équipée ou cliente ? Quels segments se distinguent ? Quelles tendances font évoluer la demande ? Quel est le potentiel accessible pour l'entreprise ?</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Notion</th><th>Définition</th><th>Valvéo, secteur Drôme-Ardèche-sud Isère (fictif)</th></tr>
<tr><td>Marché potentiel</td><td>Ensemble des acheteurs possibles de l'offre</td><td>310 établissements agroalimentaires de plus de 10 salariés</td></tr>
<tr><td>Marché actuel de l'entreprise</td><td>Clients actuels</td><td>22 clients actifs</td></tr>
<tr><td>Taux de pénétration</td><td>Clients / marché potentiel</td><td>22 / 310 = 7 %</td></tr>
<tr><td>Segments</td><td>Groupes homogènes d'acheteurs</td><td>Laitier et fromager, conserverie, boissons, salaisons, biscuiterie et boulangerie industrielle, autres</td></tr>
<tr><td>Potentiel en valeur</td><td>Nombre d'acheteurs probables × valeur moyenne d'achat</td><td>Si 10 % des 288 non-clients s'équipaient en 3 ans : 29 unités × 18 500 € = 536 500 € HT, plus la maintenance</td></tr>
</table>
<p>Le calcul de potentiel est une estimation : il sert à dimensionner l'effort et à prioriser, pas à prédire le chiffre d'affaires. Il faut toujours en expliciter les hypothèses (ici, 10 % d'équipement en 3 ans, hypothèse de travail fictive).</p>
<h3>L'analyse PESTEL</h3>
<p>La méthode PESTEL passe en revue six familles de facteurs de l'environnement (externes à l'entreprise) qui peuvent influencer la demande : <strong>P</strong>olitiques, <strong>É</strong>conomiques, <strong>S</strong>ociaux et sociétaux, <strong>T</strong>echnologiques, <strong>E</strong>nvironnementaux (écologiques), <strong>L</strong>égaux. Elle fournit une bonne partie des opportunités et des menaces de la SWOT.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Facteur</th><th>Exemples pour FiltraCompact (illustratifs)</th><th>Effet probable</th></tr>
<tr><td>Politique</td><td>Plans publics en faveur de la sobriété en eau, aides éventuelles aux investissements industriels</td><td>Opportunité si des aides existent ; à vérifier au cas par cas</td></tr>
<tr><td>Économique</td><td>Coût de l'eau et de l'énergie, taux d'intérêt, marges des industriels</td><td>Coût de l'eau élevé : opportunité ; taux élevés : frein aux investissements</td></tr>
<tr><td>Social / sociétal</td><td>Attentes des consommateurs et des distributeurs sur l'impact environnemental</td><td>Les industriels veulent montrer des efforts : opportunité</td></tr>
<tr><td>Technologique</td><td>Progrès de la filtration, capteurs connectés, maintenance à distance</td><td>Opportunité de différenciation ; risque d'obsolescence si on ne suit pas</td></tr>
<tr><td>Environnemental</td><td>Sécheresses, restrictions d'usage de l'eau en été</td><td>Forte incitation à réduire la consommation : opportunité</td></tr>
<tr><td>Légal</td><td>Règles d'hygiène applicables à la réutilisation des eaux dans les industries alimentaires</td><td>Peut freiner ou encadrer l'usage ; il faut connaître les conditions applicables et orienter le client vers les autorités compétentes</td></tr>
</table>
<blockquote><strong>Erreur fréquente.</strong> Remplir un PESTEL avec des généralités (« la crise », « le numérique ») sans lien avec le produit. Chaque facteur doit répondre à la question : « en quoi cela augmente-t-il ou diminue-t-il l'envie ou la capacité de mes prospects d'acheter ? »</blockquote>
<h3>Repérer les tendances et les signaux faibles</h3>
<p>Une <strong>tendance</strong> est une évolution durable et documentée (le coût de l'eau augmente depuis plusieurs années). Un <strong>signal faible</strong> est une information isolée qui peut annoncer un changement (un concurrent recrute deux ingénieurs spécialisés en capteurs connectés). La veille sert à transformer les signaux faibles en hypothèses à vérifier.</p>
` },
    { title: "2.7 – Analyser la concurrence : grille de comparaison et positionnement", content: `
<h3>Identifier les concurrents</h3>
<p>On distingue :</p>
<ul>
  <li>les <strong>concurrents directs</strong>, qui proposent une offre comparable à la même clientèle (Hydrotec Process, Flowline Distribution, Pumpex Services pour Valvéo) ;</li>
  <li>les <strong>concurrents indirects</strong>, qui répondent au même besoin autrement (un bureau d'études qui propose de modifier les procédés de lavage pour consommer moins d'eau) ;</li>
  <li>la <strong>non-décision</strong> : souvent, le principal concurrent est « ne rien faire » ou « reporter l'investissement ». C'est une réalité de la vente B2B à ne jamais oublier.</li>
</ul>
<h3>La grille de comparaison concurrentielle</h3>
<p>La grille compare l'offre de l'entreprise à celle des concurrents sur les critères qui comptent pour le client. On choisit 6 à 8 critères, on renseigne des faits (sources de veille) et, si besoin, une note de 1 à 5.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Critère</th><th>Valvéo</th><th>Hydrotec Process</th><th>Flowline Distribution</th><th>Pumpex Services</th></tr>
<tr><td>Offre de recyclage des eaux de lavage</td><td>FiltraCompact, conçu pour les IAA</td><td>Gamme large, solutions sur mesure</td><td>Unités importées standard</td><td>Revente ponctuelle de matériel importé</td></tr>
<tr><td>Prix indicatif</td><td>18 500 € HT installée</td><td>Nettement plus élevé (sur devis)</td><td>Environ 15 % moins cher, sans installation</td><td>Proche de Flowline, installation en sus</td></tr>
<tr><td>Délai de livraison</td><td>4 à 6 semaines</td><td>Jusqu'à 14 semaines</td><td>1 à 2 semaines (stock)</td><td>Variable</td></tr>
<tr><td>Installation et mise en service</td><td>Incluses</td><td>Incluses</td><td>Non</td><td>Oui, en supplément</td></tr>
<tr><td>Maintenance et SAV</td><td>Contrat 1 900 € HT/an, SAV réactif</td><td>Contrat national, interventions planifiées</td><td>Aucun</td><td>Point fort : très présent localement</td></tr>
<tr><td>Conseil technique</td><td>Fort</td><td>Fort</td><td>Faible</td><td>Moyen</td></tr>
<tr><td>Présence sur le secteur</td><td>Faible (22 clients)</td><td>Moyenne</td><td>En ligne uniquement</td><td>Forte</td></tr>
</table>
<p><em>Toutes ces données sont fictives et servent d'exemple ; dans la réalité, chaque case doit renvoyer à une source de veille.</em></p>
<h3>Lire la grille : forces relatives et angles d'attaque</h3>
<ul>
  <li><strong>Face à Hydrotec Process</strong> : Valvéo est plus rapide et moins cher à qualité comparable ; argument « délai » et « proximité ».</li>
  <li><strong>Face à Flowline Distribution</strong> : Valvéo est plus cher à l'achat mais inclut installation, mise en service et maintenance ; argument « coût global » et « sécurité de fonctionnement ».</li>
  <li><strong>Face à Pumpex Services</strong> : Pumpex a la relation de proximité ; Valvéo apporte une solution conçue pour le besoin et un SAV équivalent ; on peut même envisager Pumpex comme partenaire de maintenance plutôt que comme adversaire.</li>
</ul>
<h3>La carte de positionnement</h3>
<p>Une carte de positionnement (ou carte perceptuelle) place les offres sur deux axes qui comptent pour les clients, par exemple <em>prix</em> (bas à élevé) et <em>niveau de service</em> (faible à complet). Sur cette carte fictive : Flowline est en bas à gauche (prix bas, service faible), Hydrotec en haut à droite (prix élevé, service complet), Pumpex au centre, Valvéo en haut au centre (service complet, prix intermédiaire). La carte montre l'espace que Valvéo peut revendiquer : « le service complet d'un spécialiste, sans le prix ni les délais d'un grand groupe ».</p>
<blockquote><strong>À retenir.</strong> L'analyse concurrentielle ne sert pas à dénigrer les concurrents — ce qui serait contre-productif et déloyal — mais à savoir sur quels critères mettre l'accent face à chacun.</blockquote>
<h3>Suivre les prix sans pratiques douteuses</h3>
<p>Les prix des concurrents se suivent par les tarifs publics, les catalogues, les offres en ligne, les informations que les clients choisissent de partager, les appels d'offres publics attribués (dont certaines informations sont publiées). Il ne faut ni demander à un client de transmettre le devis confidentiel d'un concurrent, ni se faire passer pour un acheteur.</p>
` },
    { title: "2.8 – La matrice SWOT pas à pas", content: `
<h3>Définition et logique</h3>
<p>La matrice <strong>SWOT</strong> (Strengths, Weaknesses, Opportunities, Threats), appelée aussi <strong>FFOM</strong> en français (Forces, Faiblesses, Opportunités, Menaces), synthétise en une page le diagnostic d'une entreprise, d'une offre ou d'un secteur. Elle croise deux dimensions :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th></th><th>Positif (aide à atteindre l'objectif)</th><th>Négatif (freine l'atteinte de l'objectif)</th></tr>
<tr><td><strong>Interne</strong> (dépend de l'entreprise, elle peut agir dessus)</td><td>FORCES</td><td>FAIBLESSES</td></tr>
<tr><td><strong>Externe</strong> (dépend de l'environnement, elle doit s'y adapter)</td><td>OPPORTUNITÉS</td><td>MENACES</td></tr>
</table>
<p>Le critère décisif pour classer un élément est donc double : <em>est-ce interne ou externe ?</em> puis <em>est-ce favorable ou défavorable à notre objectif ?</em></p>
<h3>Méthode en six étapes</h3>
<ol>
  <li><strong>Définir le périmètre et l'objectif</strong> : SWOT de quoi, pour quoi ? Ici : « SWOT de Valvéo pour le lancement de FiltraCompact sur le secteur Drôme-Ardèche-sud Isère ». Sans objectif, on ne sait pas ce qui est favorable ou défavorable.</li>
  <li><strong>Rassembler les informations</strong> : fiches de veille, grille concurrentielle, PESTEL, données internes (ventes, satisfaction, ressources).</li>
  <li><strong>Lister le diagnostic interne</strong> : forces et faiblesses de l'entreprise <em>par rapport aux concurrents</em> et aux attentes des clients (offre, prix, service, notoriété, équipe, outils).</li>
  <li><strong>Lister le diagnostic externe</strong> : opportunités et menaces de l'environnement (marché, clients, concurrence, technologie, réglementation, société).</li>
  <li><strong>Hiérarchiser</strong> : garder 4 à 6 éléments par case, les plus importants, formulés de façon précise et si possible chiffrée.</li>
  <li><strong>Exploiter</strong> : croiser les cases (SWOT croisée, section 2.9) pour en tirer des axes stratégiques.</li>
</ol>
<h3>Les erreurs de classement les plus fréquentes</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Élément</th><th>Classement erroné fréquent</th><th>Bon classement</th><th>Pourquoi</th></tr>
<tr><td>« Notre prix est 15 % plus élevé que celui de Flowline »</td><td>Menace</td><td>Faiblesse</td><td>Le prix est une décision de l'entreprise : c'est interne</td></tr>
<tr><td>« Flowline vend 15 % moins cher »</td><td>Faiblesse</td><td>Menace</td><td>C'est l'action d'un concurrent : c'est externe</td></tr>
<tr><td>« Hydrotec a des délais de 14 semaines »</td><td>Force</td><td>Opportunité</td><td>C'est une caractéristique du concurrent (externe) qui nous est favorable</td></tr>
<tr><td>« Les sécheresses incitent à économiser l'eau »</td><td>Force</td><td>Opportunité</td><td>C'est un facteur de l'environnement</td></tr>
<tr><td>« Notre SAV est reconnu »</td><td>Opportunité</td><td>Force</td><td>C'est une ressource de l'entreprise</td></tr>
<tr><td>« Nous n'avons que 22 clients sur le secteur »</td><td>Menace</td><td>Faiblesse</td><td>C'est la situation de l'entreprise (faible pénétration)</td></tr>
</table>
<blockquote><strong>Astuce.</strong> Pour vérifier un classement, demandez-vous : « Si l'entreprise disparaissait demain, l'élément existerait-il encore ? » Si oui, il est externe (opportunité ou menace). Si non, il est interne (force ou faiblesse).</blockquote>
<h3>Bien formuler les éléments</h3>
<ul>
  <li><strong>Précis plutôt que vague</strong> : « SAV qui intervient sous 48 heures, cité par 2 clients prêts à témoigner » plutôt que « bon service ».</li>
  <li><strong>Chiffré quand c'est possible</strong> : « 7 % de pénétration (22 / 310) » plutôt que « peu de clients ».</li>
  <li><strong>Sourcé</strong> : chaque élément doit pouvoir être relié à une information de veille ou à une donnée interne.</li>
  <li><strong>Relatif</strong> : une force est une force <em>par rapport</em> aux concurrents et aux attentes des clients ; « nous avons un site internet » n'est pas une force si tous les concurrents en ont un meilleur.</li>
</ul>
<h3>La matrice SWOT de Valvéo sur le secteur (fictive)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>FORCES (interne +)</th><th>FAIBLESSES (interne −)</th></tr>
<tr><td>
<ul>
  <li>SAV réactif (intervention sous 48 heures), deux clients du secteur prêts à témoigner</li>
  <li>FiltraCompact conçu pour les IAA, installation et mise en service incluses</li>
  <li>Expertise technique de l'équipe en traitement de l'eau de process</li>
  <li>Délai de livraison de 4 à 6 semaines</li>
  <li>Conception et assemblage en France, pièces disponibles</li>
</ul>
</td><td>
<ul>
  <li>Faible pénétration du secteur : 22 clients sur 310 (7 %)</li>
  <li>Prix d'achat supérieur d'environ 15 % à la solution importée de Flowline</li>
  <li>Notoriété faible auprès des IAA de la Drôme et de l'Ardèche</li>
  <li>Une seule technico-commerciale sur un secteur étendu</li>
  <li>Fichier de prospection non qualifié</li>
</ul>
</td></tr>
<tr><th>OPPORTUNITÉS (externe +)</th><th>MENACES (externe −)</th></tr>
<tr><td>
<ul>
  <li>Volonté des IAA de réduire leur consommation d'eau (coût, sécheresses, image)</li>
  <li>Délais de livraison de 14 semaines chez Hydrotec Process</li>
  <li>Projets d'extension annoncés sur le secteur (ex. Laiterie du Haut-Vivarais)</li>
  <li>Attentes croissantes des distributeurs et des consommateurs sur l'impact environnemental</li>
</ul>
</td><td>
<ul>
  <li>Budgets d'investissement contraints par le niveau des taux d'intérêt</li>
  <li>Prix bas de Flowline Distribution, qui attire les acheteurs centrés sur le prix</li>
  <li>Implantation locale forte de Pumpex Services en maintenance</li>
  <li>Règles d'hygiène sur la réutilisation des eaux, mal connues des clients, qui peuvent freiner la décision</li>
</ul>
</td></tr>
</table>
` },
    { title: "2.9 – La SWOT croisée : passer du diagnostic aux axes stratégiques", content: `
<h3>Pourquoi croiser ?</h3>
<p>Une SWOT seule est un constat. Le jury, comme la direction commerciale, attend la suite : <em>qu'est-ce qu'on fait ?</em> La <strong>SWOT croisée</strong> (parfois appelée matrice TOWS) combine les cases deux à deux pour en tirer quatre familles de stratégies.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Croisement</th><th>Logique</th><th>Question à se poser</th></tr>
<tr><td>Forces × Opportunités</td><td>Stratégie offensive : exploiter</td><td>Comment utiliser nos forces pour saisir les opportunités ?</td></tr>
<tr><td>Forces × Menaces</td><td>Stratégie défensive : se protéger</td><td>Comment nos forces peuvent-elles neutraliser les menaces ?</td></tr>
<tr><td>Faiblesses × Opportunités</td><td>Stratégie d'amélioration : corriger</td><td>Comment réduire nos faiblesses pour profiter des opportunités ?</td></tr>
<tr><td>Faiblesses × Menaces</td><td>Stratégie de survie : éviter</td><td>Comment éviter que nos faiblesses ne nous exposent aux menaces ?</td></tr>
</table>
<h3>La SWOT croisée de Valvéo (fictive)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Croisement</th><th>Orientations</th></tr>
<tr><td>Forces × Opportunités</td><td>Cibler en priorité les sites en projet d'extension et les gros consommateurs d'eau ; mettre en avant l'économie d'eau mesurée et le délai de 4 à 6 semaines face aux 14 semaines d'Hydrotec ; faire témoigner les deux clients satisfaits.</td></tr>
<tr><td>Forces × Menaces</td><td>Face aux prix bas de Flowline, argumenter le <strong>coût global</strong> (installation, mise en service, maintenance, arrêts évités) plutôt que le prix d'achat ; face aux budgets contraints, chiffrer le retour sur investissement de chaque projet ; face à Pumpex, valoriser le SAV et envisager un partenariat de maintenance.</td></tr>
<tr><td>Faiblesses × Opportunités</td><td>Gagner en notoriété par une journée de démonstration chez un client pilote et un webinaire ; qualifier le fichier pour concentrer les efforts sur les cibles à fort potentiel ; s'appuyer sur un prescripteur (bureau d'études) pour couvrir le secteur.</td></tr>
<tr><td>Faiblesses × Menaces</td><td>Ne pas s'engager dans une guerre des prix ; étudier avec la direction une offre de financement ou de location pour lever le frein budgétaire ; préparer une fiche claire sur les conditions d'hygiène de la réutilisation des eaux, validée par le service technique.</td></tr>
</table>
<h3>Des orientations aux axes stratégiques</h3>
<p>On termine en retenant <strong>trois axes prioritaires</strong>, formulés comme des choix clairs, qui seront repris dans le plan d'actions (chapitre 3) :</p>
<ol>
  <li><strong>Cibler</strong> les établissements laitiers, fromagers, conserveries et boissons de plus de 20 salariés, et en premier lieu ceux qui ont un projet d'extension.</li>
  <li><strong>Argumenter</strong> le coût global et le retour sur investissement, chiffrés à partir d'une mesure sur site, plutôt que le prix d'achat.</li>
  <li><strong>Construire des références locales</strong> : site pilote, démonstration, témoignages clients, partenariat avec un prescripteur.</li>
</ol>
<blockquote><strong>Lien avec l'épreuve du bloc 1.</strong> Lors de l'entretien technique de 50 minutes, le jury s'intéresse autant au passage de la SWOT aux actions qu'à la SWOT elle-même. Préparez systématiquement la phrase : « De cette menace, je tire telle action ; de cette force, je tire tel argument. »</blockquote>
` },
    { title: "2.10 – Exploiter la veille et la SWOT dans l'action commerciale", content: `
<h3>Dans le ciblage</h3>
<p>La veille clients alimente directement la liste des prospects prioritaires : un site qui annonce une extension, un nouveau responsable de production, une entreprise qui communique sur ses engagements environnementaux. Léa ROUSSEL crée dans le CRM un indicateur « signal de veille » qui fait remonter ces comptes en tête de sa liste d'appels.</p>
<h3>Dans l'argumentaire</h3>
<p>Un argument nourri par la veille est plus convaincant qu'un argument générique. Comparez :</p>
<ul>
  <li><em>« FiltraCompact permet d'économiser l'eau. »</em></li>
  <li><em>« Vous avez annoncé l'extension de votre atelier de conditionnement ; avec un volume de lavage plus important, une unité de recyclage peut réduire votre consommation d'eau de lavage — de 30 à 40 % selon le fabricant, à mesurer chez vous. Nous livrons et installons en 4 à 6 semaines, ce qui reste compatible avec votre calendrier de travaux. »</em></li>
</ul>
<p>La seconde formulation montre que le commercial connaît le prospect, relie le bénéfice à un fait, reste honnête sur le chiffre et utilise un avantage concurrentiel (le délai) sans dénigrer personne.</p>
<h3>Dans le plan d'actions et le tableau de bord</h3>
<p>Les axes stratégiques issus de la SWOT deviennent des objectifs et des actions (chapitre 3) ; les menaces identifiées deviennent des risques à surveiller dans le tableau de bord (chapitre 6). Par exemple, si la menace « prix bas de Flowline » se concrétise, on le verra dans les motifs de perte des devis.</p>
<h3>Dans la remontée d'informations vers l'entreprise</h3>
<p>Le technico-commercial est aussi un fournisseur d'informations pour son entreprise : attentes des clients non couvertes par l'offre, évolutions de prix, nouveaux concurrents. Ces informations, remontées par écrit et sourcées, aident le marketing, la direction et le bureau d'études à faire évoluer l'offre.</p>
<blockquote><strong>À retenir.</strong> La veille est réussie quand elle se voit dans les résultats : des rendez-vous obtenus grâce à un signal repéré, des arguments mieux ciblés, des décisions mieux fondées.</blockquote>
<h3>Questions types du jury sur la veille et la SWOT</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question du jury</th><th>Éléments de réponse attendus</th></tr>
<tr><td>Comment organisez-vous votre veille au quotidien ?</td><td>Axes et questions, sources, outils (alertes, CRM), fréquence (hebdomadaire, mensuelle), fiche de veille, diffusion</td></tr>
<tr><td>Pourquoi avez-vous classé le prix en faiblesse et non en menace ?</td><td>Le prix est fixé par l'entreprise : élément interne ; le prix bas du concurrent, lui, est une menace externe</td></tr>
<tr><td>D'où vient cette opportunité ?</td><td>Source précise, date, cote de fiabilité, éventuellement recoupement</td></tr>
<tr><td>Que faites-vous de cette menace ?</td><td>Action précise issue du croisement (argument coût global, offre de financement…)</td></tr>
<tr><td>Quelle est la principale faiblesse et comment la corriger ?</td><td>Faible notoriété / pénétration ; démonstrations, références, prescripteurs, prospection régulière</td></tr>
<tr><td>Votre SWOT serait-elle la même sur un autre secteur ?</td><td>Non : les opportunités et menaces dépendent du secteur ; certaines forces sont relatives aux concurrents présents</td></tr>
</table>
` },
    { title: "2.11 – Quiz corrigé", content: `
<p><strong>1. La veille commerciale est :</strong></p>
<ul><li>a. La lecture occasionnelle de la presse</li><li>b. Une activité organisée de recherche, d'analyse et de diffusion d'informations utiles aux décisions commerciales</li><li>c. La surveillance des collègues</li><li>d. La rédaction des devis</li></ul>
<p><strong>2. Une information de cote C est :</strong></p>
<ul><li>a. Une information officielle</li><li>b. Une information recoupée par deux sources</li><li>c. Une information à vérifier (orale, rumeur, source intéressée)</li><li>d. Une information confidentielle</li></ul>
<p><strong>3. Le BOAMP est particulièrement utile pour :</strong></p>
<ul><li>a. Repérer les projets des acheteurs publics</li><li>b. Connaître les salaires du secteur</li><li>c. Trouver les numéros personnels des dirigeants</li><li>d. Suivre les avis des consommateurs</li></ul>
<p><strong>4. Dans une SWOT, « notre prix est supérieur de 15 % à celui du concurrent » est :</strong></p>
<ul><li>a. Une menace</li><li>b. Une opportunité</li><li>c. Une force</li><li>d. Une faiblesse</li></ul>
<p><strong>5. « Un concurrent annonce 14 semaines de délai » est, pour Valvéo :</strong></p>
<ul><li>a. Une force</li><li>b. Une opportunité</li><li>c. Une faiblesse</li><li>d. Une menace</li></ul>
<p><strong>6. Quel croisement de la SWOT correspond à une stratégie offensive ?</strong></p>
<ul><li>a. Forces × Opportunités</li><li>b. Faiblesses × Menaces</li><li>c. Forces × Menaces</li><li>d. Faiblesses × Opportunités</li></ul>
<p><strong>7. Le « E » de PESTEL désigne, en plus de l'économique :</strong></p>
<ul><li>a. L'équipe commerciale</li><li>b. L'environnement (écologique)</li><li>c. L'entonnoir</li><li>d. L'export</li></ul>
<p><strong>8. Quelle pratique de veille est à proscrire ?</strong></p>
<ul><li>a. Lire les catalogues publics des concurrents</li><li>b. Interroger les clients sur leurs attentes</li><li>c. Se faire passer pour un client sous une fausse identité chez un concurrent</li><li>d. Visiter un salon professionnel</li></ul>
<p><strong>9. Un résumé produit par une IA générative :</strong></p>
<ul><li>a. Est une source fiable à citer telle quelle</li><li>b. Doit être vérifié en remontant au document d'origine</li><li>c. Peut contenir les données des clients sans risque</li><li>d. Remplace la fiche de veille</li></ul>
<p><strong>10. Le principal « concurrent » souvent oublié en vente B2B est :</strong></p>
<ul><li>a. La non-décision (reporter l'investissement)</li><li>b. Le fournisseur de l'entreprise</li><li>c. Le service ADV</li><li>d. Le salon professionnel</li></ul>
<p><strong>11. Valvéo compte 22 clients sur 310 cibles. Le taux de pénétration est :</strong></p>
<ul><li>a. 2,2 %</li><li>b. 7,1 %</li><li>c. 14,1 %</li><li>d. 22 %</li></ul>
<p><strong>12. Combien d'éléments conseille-t-on de garder par case de la SWOT ?</strong></p>
<ul><li>a. 1</li><li>b. 4 à 6</li><li>c. 15 à 20</li><li>d. Le plus possible</li></ul>
<p><strong>13. Quelle rubrique est indispensable dans une fiche de veille ?</strong></p>
<ul><li>a. L'avis personnel sur le concurrent</li><li>b. L'action proposée</li><li>c. Le slogan de l'entreprise</li><li>d. La liste de tous les clients</li></ul>
<p><strong>14. Une carte de positionnement sert à :</strong></p>
<ul><li>a. Organiser les tournées</li><li>b. Situer les offres concurrentes sur deux critères importants pour les clients</li><li>c. Calculer la marge</li><li>d. Classer les factures</li></ul>
<h3>Corrigé</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>b</td><td>La veille est organisée, continue et orientée vers la décision.</td></tr>
<tr><td>2</td><td>c</td><td>Cote C : à vérifier avant tout usage.</td></tr>
<tr><td>3</td><td>a</td><td>Le BOAMP publie des avis d'appels publics à la concurrence.</td></tr>
<tr><td>4</td><td>d</td><td>Le prix est fixé par l'entreprise : interne et défavorable, donc faiblesse.</td></tr>
<tr><td>5</td><td>b</td><td>Fait externe favorable à Valvéo.</td></tr>
<tr><td>6</td><td>a</td><td>On utilise ses forces pour saisir les opportunités.</td></tr>
<tr><td>7</td><td>b</td><td>Politique, Économique, Social, Technologique, Environnemental, Légal.</td></tr>
<tr><td>8</td><td>c</td><td>C'est une pratique déloyale ; la veille utilise des moyens licites.</td></tr>
<tr><td>9</td><td>b</td><td>L'IA peut se tromper ; on cite la source d'origine.</td></tr>
<tr><td>10</td><td>a</td><td>Beaucoup d'affaires se perdent parce que le client ne décide pas.</td></tr>
<tr><td>11</td><td>b</td><td>22 / 310 = 0,071.</td></tr>
<tr><td>12</td><td>b</td><td>Au-delà, la SWOT devient illisible et ne hiérarchise plus.</td></tr>
<tr><td>13</td><td>b</td><td>Une veille sans action proposée n'est pas exploitée.</td></tr>
<tr><td>14</td><td>b</td><td>Elle montre l'espace de positionnement disponible.</td></tr>
</table>
` },
    { title: "2.12 – Cas pratique corrigé : la SWOT du sud de l'Isère", content: `
<h3>Énoncé</h3>
<p>Claire FONTANEL demande à Léa ROUSSEL de préparer l'ouverture du sud de l'Isère, partie la moins couverte de son secteur. Les informations de veille recueillies sont les suivantes (toutes fictives) :</p>
<ol>
  <li>48 établissements agroalimentaires de plus de 10 salariés, aucun client Valvéo.</li>
  <li>Pumpex Services assure la maintenance des pompes d'une vingtaine de ces sites depuis plus de dix ans.</li>
  <li>Une fromagerie de 70 salariés a été mise en demeure de réduire la charge de ses rejets d'eaux de lavage (information publiée dans la presse locale).</li>
  <li>Valvéo dispose d'un technicien SAV basé à Grenoble depuis janvier 2027.</li>
  <li>Le catalogue de Flowline Distribution propose désormais une unité de recyclage 20 % moins chère que FiltraCompact, sans installation.</li>
  <li>Une agence de développement économique organise en mai 2027 une journée « eau et industrie » à Grenoble.</li>
  <li>Léa ROUSSEL ne connaît personne sur ce sous-secteur ; le fichier ne contient que des standards téléphoniques.</li>
  <li>Plusieurs sites ont connu des restrictions d'usage de l'eau pendant l'été 2026.</li>
  <li>Les références clients de Valvéo sont situées dans le Rhône et la Drôme.</li>
  <li>Les taux d'intérêt restent élevés et plusieurs sites ont reporté des investissements.</li>
</ol>
<p><strong>Travail demandé :</strong></p>
<ol>
  <li>Classez chaque information dans la bonne case de la SWOT et justifiez les classements délicats.</li>
  <li>Réalisez la SWOT croisée (au moins une orientation par croisement).</li>
  <li>Retenez trois axes stratégiques pour le sud de l'Isère.</li>
  <li>Préparez la réponse à la question du jury : « Pourquoi ne considérez-vous pas Pumpex uniquement comme une menace ? »</li>
</ol>
<h3>Corrigé</h3>
<p><strong>1. Classement.</strong></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Information</th><th>Case</th><th>Justification</th></tr>
<tr><td>1. Aucun client sur 48 sites</td><td>Faiblesse</td><td>Situation de l'entreprise (pénétration nulle)</td></tr>
<tr><td>2. Pumpex en maintenance depuis dix ans</td><td>Menace</td><td>Position d'un concurrent, externe</td></tr>
<tr><td>3. Fromagerie mise en demeure sur ses rejets</td><td>Opportunité</td><td>Contrainte externe qui crée un besoin</td></tr>
<tr><td>4. Technicien SAV à Grenoble</td><td>Force</td><td>Ressource interne, argument de proximité</td></tr>
<tr><td>5. Offre Flowline 20 % moins chère</td><td>Menace</td><td>Action d'un concurrent (externe) ; l'écart de prix qui en résulte est, lui, une faiblesse de Valvéo</td></tr>
<tr><td>6. Journée « eau et industrie »</td><td>Opportunité</td><td>Événement externe favorable pour se faire connaître</td></tr>
<tr><td>7. Aucun contact nominatif</td><td>Faiblesse</td><td>Lacune interne du fichier et du réseau</td></tr>
<tr><td>8. Restrictions d'eau en 2026</td><td>Opportunité</td><td>Facteur environnemental qui pousse à agir</td></tr>
<tr><td>9. Références situées hors du sous-secteur</td><td>Faiblesse</td><td>Manque de références locales (interne)</td></tr>
<tr><td>10. Taux élevés, investissements reportés</td><td>Menace</td><td>Facteur économique externe défavorable</td></tr>
</table>
<p><strong>2. SWOT croisée.</strong></p>
<ul>
  <li><strong>Forces × Opportunités</strong> : contacter en priorité la fromagerie mise en demeure en mettant en avant la proximité du technicien de Grenoble ; participer à la journée « eau et industrie » avec une démonstration.</li>
  <li><strong>Forces × Menaces</strong> : face à Flowline, chiffrer le coût global (installation, maintenance locale) ; face aux budgets contraints, présenter un retour sur investissement chiffré après mesure.</li>
  <li><strong>Faiblesses × Opportunités</strong> : utiliser la journée de mai pour obtenir des contacts nominatifs ; faire témoigner un client drômois sur un site comparable.</li>
  <li><strong>Faiblesses × Menaces</strong> : éviter l'affrontement frontal avec Pumpex ; proposer un partenariat de maintenance ou cibler d'abord les sites qui ne sont pas sous contrat avec lui.</li>
</ul>
<p><strong>3. Axes stratégiques.</strong> (1) Cibler les sites soumis à des contraintes sur l'eau (rejets, restrictions) ; (2) se faire connaître localement par la journée de mai et des démonstrations, avec le technicien de Grenoble comme argument de proximité ; (3) qualifier le fichier pour obtenir des interlocuteurs nommés (responsables production, qualité, maintenance).</p>
<p><strong>4. Réponse au jury.</strong> « Pumpex est une menace parce qu'il détient la relation de maintenance sur une vingtaine de sites. Mais il revend du matériel importé et n'a pas d'offre de recyclage conçue pour les IAA : nos offres sont en partie complémentaires. Plutôt que de l'attaquer, je peux cibler d'abord les sites qui ne sont pas sous contrat avec lui, et proposer à la direction d'étudier un partenariat de maintenance, qui transformerait une menace en canal de distribution. »</p>
<h3>Barème sur 20</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Critère</th><th>Points</th></tr>
<tr><td>Classement juste des 10 informations (0,5 point chacune)</td><td>5</td></tr>
<tr><td>Justification des classements délicats (5, 7, 9)</td><td>3</td></tr>
<tr><td>SWOT croisée complète et pertinente</td><td>5</td></tr>
<tr><td>Axes stratégiques clairs, reliés à l'analyse</td><td>4</td></tr>
<tr><td>Réponse argumentée à la question du jury</td><td>3</td></tr>
</table>
` },
    { title: "2.13 – Pour aller plus loin : exercices d'entraînement corrigés sur la veille et la SWOT", content: `
<h3>Exercice d'entraînement 1 — Coter la fiabilité des informations</h3>
<p><strong>Énoncé.</strong> Attribuez une cote (A fiable, B probable, C à vérifier) à chacune des informations suivantes (toutes fictives) et indiquez ce que vous en faites.</p>
<ol>
  <li>Un communiqué publié sur le site d'une laiterie annonce la construction d'un nouvel atelier.</li>
  <li>Un technicien de Valvéo a entendu, chez un client, que Pumpex Services allait être racheté.</li>
  <li>Un article d'une revue professionnelle indique que les délais d'Hydrotec Process atteignent 14 semaines, d'après des clients interrogés.</li>
  <li>Un outil d'IA générative affirme que « 60 % des IAA françaises recyclent déjà leurs eaux de lavage », sans source.</li>
  <li>Un avis de marché publié par un syndicat des eaux précise le montant estimé et la date limite de réponse.</li>
  <li>Le catalogue en ligne de Flowline Distribution affiche le prix de son unité de recyclage.</li>
</ol>
<p><strong>Corrigé.</strong></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>N°</th><th>Cote</th><th>Exploitation</th></tr>
<tr><td>1</td><td>A</td><td>Source officielle de l'entreprise : fiche de veille, appel du responsable de production</td></tr>
<tr><td>2</td><td>C</td><td>Rumeur : ne pas la diffuser comme un fait ; surveiller les publications légales et la presse</td></tr>
<tr><td>3</td><td>B</td><td>Source sérieuse, à recouper (autres clients, site du concurrent) ; utilisable prudemment comme argument de délai</td></tr>
<tr><td>4</td><td>C</td><td>Aucune source : rechercher une étude réelle ou ne pas utiliser</td></tr>
<tr><td>5</td><td>A</td><td>Publication officielle : décision de répondre ou non, rétroplanning</td></tr>
<tr><td>6</td><td>A pour le prix affiché</td><td>Mettre à jour la grille concurrentielle ; noter ce qui n'est pas inclus (installation, maintenance)</td></tr>
</table>
<h3>Exercice d'entraînement 2 — Classer douze éléments dans la SWOT</h3>
<p><strong>Énoncé.</strong> Contexte fictif : un distributeur de matériel de froid commercial veut développer les contrats de maintenance auprès des boulangeries et boucheries d'un département. Classez : (1) techniciens disponibles 6 jours sur 7 ; (2) hausse du prix de l'énergie ; (3) site internet ancien ; (4) nouvelles obligations sur les fluides frigorigènes ; (5) arrivée d'un réseau national de maintenance à bas prix ; (6) stock de pièces important ; (7) faible notoriété auprès des boulangers ; (8) nombreuses ouvertures de commerces de proximité ; (9) un seul commercial ; (10) fermeture de commerces en centre-bourg ; (11) 15 ans d'ancienneté et bonne réputation chez les clients actuels ; (12) clients qui veulent suivre leur consommation à distance.</p>
<p><strong>Corrigé.</strong> Forces : 1, 6, 11. Faiblesses : 3, 7, 9. Opportunités : 2 (les clients cherchent à réduire leur consommation : opportunité pour une maintenance qui optimise les installations), 4, 8, 12. Menaces : 5, 10. <em>Remarque</em> : l'élément 2 pourrait aussi être une menace (moins de budget chez les clients) ; l'essentiel est de justifier le classement au regard de l'objectif. L'élément 12 est une opportunité, mais il révèle peut-être une faiblesse si l'entreprise ne propose pas de suivi à distance : c'est un bon exemple de croisement faiblesses × opportunités.</p>
<h3>Exercice d'entraînement 3 — Rédiger une fiche de veille</h3>
<p><strong>Énoncé.</strong> À partir de l'information fictive suivante, rédigez une fiche de veille complète : « Le 2 mars 2027, la presse régionale annonce que la Biscuiterie des Baronnies (28 salariés) a obtenu une aide régionale pour moderniser sa ligne de cuisson et de lavage ; les travaux sont prévus à l'automne 2027. »</p>
<p><strong>Corrigé (exemple).</strong></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><td>Date / auteur</td><td>3 mars 2027 – Léa ROUSSEL</td></tr>
<tr><td>Axe</td><td>Clients et prospects</td></tr>
<tr><td>Source</td><td>Article de presse régionale du 2 mars 2027 – cote B (à recouper par le site de l'entreprise ou un échange direct)</td></tr>
<tr><td>Fait observé</td><td>Modernisation de la ligne de cuisson et de lavage, aide régionale obtenue, travaux à l'automne 2027</td></tr>
<tr><td>Analyse</td><td>Opportunité : le lavage fait partie du projet ; décision d'équipement probable au printemps ou à l'été ; entreprise de 28 salariés, potentiel d'une unité</td></tr>
<tr><td>Action proposée</td><td>Appeler le gérant ou le responsable de production d'ici le 10 mars ; proposer un rendez-vous et une mesure ; inviter à la démonstration du 13 mai</td></tr>
<tr><td>Destinataires</td><td>Claire FONTANEL ; service technique (préparation de la mesure)</td></tr>
<tr><td>Suite donnée</td><td>À compléter</td></tr>
</table>
<h3>Exercice d'entraînement 4 — Du PESTEL à la SWOT</h3>
<p><strong>Énoncé.</strong> Pour une offre fictive de logiciels de gestion de flotte de véhicules destinée aux entreprises de transport de marchandises d'une région, proposez un facteur par famille du PESTEL et indiquez s'il s'agit d'une opportunité ou d'une menace.</p>
<p><strong>Corrigé (exemples).</strong> Politique : incitations publiques au verdissement des flottes (opportunité). Économique : prix élevé du carburant (opportunité : intérêt pour l'optimisation des trajets) ; marges faibles des transporteurs (menace : budgets serrés). Social : difficultés de recrutement de conducteurs (opportunité : outils qui facilitent le travail). Technologique : généralisation des véhicules connectés (opportunité) ; arrivée d'outils gratuits intégrés par les constructeurs (menace). Environnemental : attentes des chargeurs sur les émissions (opportunité). Légal : règles sur la géolocalisation des salariés et la protection des données (contrainte à intégrer, menace si l'offre n'est pas conforme, opportunité si elle l'est et le démontre).</p>
<h3>Exercice d'entraînement 5 — Préparer trois réponses au jury</h3>
<p><strong>Énoncé.</strong> À partir de la SWOT de Valvéo (section 2.8), rédigez en trois phrases maximum la réponse aux questions : (a) « Pourquoi le prix est-il une faiblesse et pas une menace ? » ; (b) « Quelle est votre opportunité prioritaire ? » ; (c) « Comment traitez-vous la menace Flowline ? »</p>
<p><strong>Corrigé.</strong> (a) « Le prix de FiltraCompact est fixé par Valvéo : c'est un élément interne, donc une faiblesse. La menace, c'est l'offre moins chère de Flowline, qui est un fait externe. » (b) « Les projets d'extension des IAA du secteur, parce qu'ils créent un besoin immédiat et que nous pouvons livrer en 4 à 6 semaines, contre 14 chez Hydrotec. » (c) « Je ne m'aligne pas sur le prix : je chiffre le coût global, installation, mise en service et maintenance comprises, et le retour sur investissement mesuré sur site ; je cible en priorité les clients sensibles à la sécurité de fonctionnement. »</p>
` },
    { title: "2.14 – Exemple de synthèse mensuelle de veille et de grille concurrentielle mise à jour", content: `
<h3>Synthèse de veille — avril 2027 — secteur Drôme, Ardèche, sud Isère (fictive)</h3>
<p><strong>Diffusion</strong> : Claire FONTANEL, Mehdi BRAHIMI, Thomas VIDAL, service technique. <strong>Auteur</strong> : Léa ROUSSEL. <strong>Sources</strong> : 14 fiches de veille du mois (cotes : 6 A, 6 B, 2 C).</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>N°</th><th>Fait marquant</th><th>Analyse</th><th>Action décidée</th></tr>
<tr><td>1</td><td>Trois établissements du secteur annoncent des investissements de modernisation (extension, nouvelle ligne, rénovation du lavage) — cote A</td><td>Opportunités à court terme ; fenêtre de décision de 3 à 6 mois</td><td>Appels prioritaires, invitation à la démonstration du 13 mai</td></tr>
<tr><td>2</td><td>Flowline Distribution baisse de 5 % le prix de son unité importée — cote A (catalogue en ligne)</td><td>Écart de prix porté à environ 20 % ; menace renforcée sur les acheteurs centrés sur le prix</td><td>Mise à jour de la grille ; fiche « coût global sur 3 ans » remise en rendez-vous</td></tr>
<tr><td>3</td><td>Hydrotec Process recrute deux techniciens dans la région — cote A (offres d'emploi publiées)</td><td>Possible renforcement de leur présence locale et de leur SAV à moyen terme</td><td>Surveiller ; insister sur notre SAV existant et nos délais</td></tr>
<tr><td>4</td><td>Rumeur de rachat de Pumpex Services — cote C</td><td>Non vérifié ; si confirmé, opportunité de partenariat ou risque de nouveau concurrent</td><td>Ne pas diffuser à l'extérieur ; vérifier dans les publications légales</td></tr>
<tr><td>5</td><td>Arrêtés préfectoraux de restriction d'eau probables dès juin selon la presse locale — cote B</td><td>Sujet très présent dans l'esprit des industriels</td><td>Adapter l'accroche téléphonique de mai-juin</td></tr>
<tr><td>6</td><td>Nouvelle version d'un capteur connecté de mesure de débit proposée par un fournisseur — cote A</td><td>Possibilité d'offrir un suivi de consommation aux clients</td><td>Transmettre au service technique pour étude</td></tr>
</table>
<p><strong>Trois messages pour l'équipe</strong> : (1) le secteur investit : accélérer les rendez-vous avant l'été ; (2) l'écart de prix avec Flowline se creuse : vendre le coût global, pas le prix d'achat ; (3) les restrictions d'eau annoncées sont un argument d'actualité, à utiliser avec mesure et sans dramatiser.</p>
<h3>Grille concurrentielle mise à jour (fictive)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Critère (poids)</th><th>Valvéo</th><th>Hydrotec Process</th><th>Flowline Distribution</th><th>Pumpex Services</th></tr>
<tr><td>Adaptation aux IAA (25 %)</td><td>5</td><td>4</td><td>2</td><td>2</td></tr>
<tr><td>Prix d'achat (20 %)</td><td>3</td><td>2</td><td>5</td><td>4</td></tr>
<tr><td>Délai (15 %)</td><td>4</td><td>1</td><td>5</td><td>3</td></tr>
<tr><td>Installation et mise en service (15 %)</td><td>5</td><td>5</td><td>1</td><td>3</td></tr>
<tr><td>SAV et maintenance (15 %)</td><td>4</td><td>3</td><td>1</td><td>5</td></tr>
<tr><td>Notoriété locale (10 %)</td><td>2</td><td>3</td><td>2</td><td>5</td></tr>
<tr><td><strong>Note pondérée sur 5</strong></td><td><strong>4,00</strong></td><td><strong>3,05</strong></td><td><strong>2,75</strong></td><td><strong>3,45</strong></td></tr>
</table>
<p><em>Calcul pour Valvéo</em> : 5 × 0,25 + 3 × 0,20 + 4 × 0,15 + 5 × 0,15 + 4 × 0,15 + 2 × 0,10 = 1,25 + 0,60 + 0,60 + 0,75 + 0,60 + 0,20 = 4,00. Les notes et les poids sont des choix d'analyse à justifier : ils reflètent ce qui compte pour la cible (ici, l'adaptation aux IAA et le service). Une grille pondérée montre au jury et à la direction que l'avantage de Valvéo tient au service global, alors que Flowline ne gagne que sur le prix et le délai.</p>
<blockquote><strong>Erreur fréquente.</strong> Présenter une note pondérée sans en montrer le calcul ni les poids. Le jury vérifiera : un total faux fragilise toute l'analyse. Vérification des autres totaux : celui d'Hydrotec 3,05 (4 × 0,25 + 2 × 0,20 + 1 × 0,15 + 5 × 0,15 + 3 × 0,15 + 3 × 0,10 = 1 + 0,4 + 0,15 + 0,75 + 0,45 + 0,3 = 3,05), celui de Flowline 2,75 et celui de Pumpex 3,45.</blockquote>
` },
  ],
};
