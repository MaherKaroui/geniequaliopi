import type { CourseChapter } from "../courseContent";

/** Support RS7439 IA & marketing de contenus – 21 h : sections 6.1 à 6.3. */
export const SECTIONS_6_A: CourseChapter["sections"] = [
  {
    title: "6.1 – Piloter par les objectifs : choisir ses indicateurs de performance (KPI)",
    content: `<h3>Ce que travaille le Module 6</h3>
<p>Le Module 6 est le dernier de la formation. Il se déroule le <strong>jour 3, de 13h30 à 17h00</strong> (3 h 30), en classe virtuelle. Il vise la compétence <strong>C6</strong> du référentiel RS7439 :</p>
<p><em>« Piloter l'amélioration continue de sa stratégie de contenus à l'aide de l'IA, en analysant les indicateurs de performance et en réalisant une veille active. »</em></p>
<p>Les cinq modules précédents vous ont appris à analyser votre environnement (C1), produire des contenus (C2), respecter le cadre légal (C3), animer votre communauté (C4) et transformer cette communauté en prospects (C5). Il reste une question décisive : <strong>est-ce que cela fonctionne ?</strong> Et si cela fonctionne à moitié, que faut-il changer en premier ? Ce module vous donne une méthode pour répondre avec des chiffres plutôt qu'avec des impressions, puis pour garder un œil ouvert sur ce qui bouge autour de vous. La dernière heure est consacrée à la préparation de la certification.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Horaire indicatif</th><th>Séquence</th><th>Production attendue</th></tr>
<tr><td>13h30 – 14h00</td><td>Des objectifs aux KPI ; statistiques natives et outils d'analyse web</td><td>Liste de KPI reliés aux objectifs de votre activité</td></tr>
<tr><td>14h00 – 14h40</td><td>Tableau de bord simple ; analyse assistée par l'IA avec contrôle des chiffres</td><td>Tableau de bord mensuel (version 1) et prompt de synthèse</td></tr>
<tr><td>14h40 – 15h10</td><td>Tests A/B et boucle d'amélioration continue</td><td>Un test rédigé : hypothèse, variable, mesure, décision</td></tr>
<tr><td>15h10 – 15h20</td><td>Pause</td><td>–</td></tr>
<tr><td>15h20 – 15h50</td><td>Veille active et plan d'action à 90 jours</td><td>Dispositif de veille hebdomadaire et plan à 90 jours</td></tr>
<tr><td>15h50 – 17h00</td><td>Préparer la certification : étude de cas blanche, soutenance blanche, quiz</td><td>Fiche de synthèse d'une page et liste de réponses courtes</td></tr>
</table>
<h3>Un indicateur ne vaut que par l'objectif qu'il mesure</h3>
<p>Un <strong>KPI</strong> (de l'anglais <em>key performance indicator</em>, « indicateur clé de performance ») est un chiffre que vous suivez régulièrement parce qu'il vous dit si vous vous rapprochez de votre objectif. Le mot important est « clé » : un réseau social vous propose des dizaines de statistiques, mais seules quelques-unes méritent d'être suivies chaque mois. Les autres sont des <strong>indicateurs de vanité</strong> : flatteurs, faciles à faire monter, mais sans lien direct avec votre chiffre d'affaires.</p>
<p>Au Module 1, vous avez formulé des objectifs <strong>SMART</strong> (spécifiques, mesurables, atteignables, réalistes, temporellement définis). Le pilotage commence là : chaque objectif appelle un ou deux KPI principaux, éventuellement complétés par des indicateurs secondaires qui aident à comprendre. Si vous ne savez pas à quel objectif sert un chiffre, ne le mettez pas dans votre tableau de bord.</p>
<h3>Les cinq familles d'indicateurs</h3>
<p>On regroupe habituellement les indicateurs d'un marketing de contenus en cinq familles, qui suivent le parcours d'une personne depuis la découverte de votre marque jusqu'à l'achat.</p>
<h4>1. La visibilité : être vu</h4>
<ul>
<li><strong>Portée</strong> (en anglais <em>reach</em>) : nombre de personnes uniques qui ont vu au moins une fois votre contenu.</li>
<li><strong>Impressions</strong> : nombre total d'affichages. Une même personne pouvant voir plusieurs fois le même contenu, les impressions sont toujours supérieures ou égales à la portée.</li>
<li><strong>Évolution du nombre d'abonnés</strong> : gains moins pertes sur la période. Un gain net de 30 abonnés qualifiés vaut mieux que 300 abonnés venus d'un jeu-concours sans rapport avec votre offre.</li>
<li><strong>Vues de la fiche d'établissement</strong> (fiche Google Business Profile, l'ancienne « fiche Google My Business ») et <strong>apparitions dans les recherches locales</strong> : très utiles pour un commerce de proximité.</li>
</ul>
<h4>2. L'engagement : intéresser</h4>
<ul>
<li><strong>Interactions</strong> : réactions (« j'aime »), commentaires, partages, enregistrements. Tous n'ont pas la même valeur : un enregistrement ou un partage montre un intérêt plus fort qu'un simple « j'aime ».</li>
<li><strong>Taux d'engagement</strong> : interactions divisées par la portée, multipliées par 100. Certains outils le calculent sur les impressions, d'autres sur le nombre d'abonnés : <strong>notez toujours la méthode</strong> et gardez la même d'un mois à l'autre.</li>
<li><strong>Durée de visionnage</strong> et <strong>taux de rétention</strong> pour les vidéos : la part de la vidéo réellement regardée. Une vidéo de 30 secondes regardée en moyenne 4 secondes indique une accroche à revoir.</li>
<li><strong>Messages privés reçus</strong> : souvent le meilleur signe d'intérêt réel pour une petite entreprise.</li>
</ul>
<h4>3. Le trafic : faire venir</h4>
<ul>
<li><strong>Clics</strong> vers votre site, votre page de réservation ou votre <em>landing page</em> (page d'atterrissage conçue pour une seule action, vue au Module 5).</li>
<li><strong>Taux de clic</strong> ou <strong>CTR</strong> (<em>click-through rate</em>) : clics divisés par impressions, multipliés par 100.</li>
<li><strong>Sessions</strong> et <strong>sources de trafic</strong> du site : d'où viennent les visiteurs (réseaux sociaux, moteur de recherche, accès direct, courriel).</li>
<li><strong>Actions sur la fiche d'établissement</strong> : demandes d'itinéraire, appels, clics vers le site.</li>
</ul>
<h4>4. La conversion : faire agir</h4>
<ul>
<li><strong>Conversions</strong> : les actions qui comptent vraiment pour vous. Pour Vélos Brindille : réservations d'entretien, demandes de devis d'abonnement B2B (entreprise à entreprise), téléchargements du guide offert, inscriptions à la lettre d'information.</li>
<li><strong>Taux de conversion</strong> : conversions divisées par le nombre de visiteurs de la page concernée, multipliées par 100.</li>
<li><strong>Prospects qualifiés</strong> (en anglais <em>leads</em>) : contacts qui correspondent à votre cible et ont exprimé un besoin.</li>
<li><strong>Clients signés</strong> et <strong>chiffre d'affaires attribuable</strong> : le dernier maillon, souvent suivi dans votre outil de gestion ou votre CRM (logiciel de gestion de la relation client).</li>
</ul>
<h4>5. Le coût : savoir ce que cela coûte</h4>
<ul>
<li><strong>Budget publicitaire</strong> dépensé, s'il y en a un.</li>
<li><strong>Coût par clic</strong> (CPC) et <strong>coût par prospect</strong> (CPL, de l'anglais <em>cost per lead</em>) : dépense divisée par le nombre de clics ou de prospects.</li>
<li><strong>Temps passé</strong> : c'est le coût principal d'un indépendant. Deux heures pour un carrousel qui n'apporte aucune demande coûtent plus cher qu'une publicité de 20 euros qui en apporte trois. Notez votre temps de production, au moins approximativement.</li>
<li><strong>Retour sur investissement</strong> (ROI, <em>return on investment</em>) : chiffre d'affaires généré moins coût, rapporté au coût. Il est difficile à calculer précisément pour du contenu organique ; une estimation prudente suffit.</li>
</ul>
<h3>Relier objectifs et KPI : l'exemple de Vélos Brindille</h3>
<p>Rappel du fil rouge (fictif) : Karim BENALI dirige Vélos Brindille, atelier de réparation et de vente de vélos d'occasion à Montreuil, avec deux salariés. Il est présent sur Instagram, Facebook, Google Business Profile, une page LinkedIn et un petit site vitrine. Ses deux objectifs : <strong>plus de réservations d'entretien</strong> auprès des particuliers, et le <strong>lancement d'abonnements « entretien annuel »</strong> auprès des entreprises voisines.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Objectif SMART</th><th>KPI principal</th><th>Indicateurs secondaires</th><th>Source de la donnée</th></tr>
<tr><td>Passer de 40 à 55 réservations d'entretien en ligne par mois d'ici fin juin</td><td>Nombre de réservations en ligne</td><td>Clics vers la page de réservation ; actions sur la fiche d'établissement ; taux de conversion de la page</td><td>Outil de réservation ; statistiques du site ; Google Business Profile</td></tr>
<tr><td>Signer 5 abonnements « entretien annuel » B2B en 6 mois</td><td>Nombre de rendez-vous B2B obtenus, puis contrats signés</td><td>Téléchargements du guide « Vélo de fonction » ; visites de la page Entreprises ; messages LinkedIn reçus</td><td>Formulaire ; statistiques du site ; page LinkedIn ; tableau de suivi commercial</td></tr>
<tr><td>Faire connaître l'atelier aux habitants dans un rayon de 3 km</td><td>Portée locale et nouveaux abonnés Instagram</td><td>Vues de la fiche d'établissement ; nombre d'avis clients</td><td>Statistiques Instagram ; Google Business Profile</td></tr>
<tr><td>Garder la charge de communication sous 4 heures par semaine</td><td>Temps passé par semaine</td><td>Nombre de contenus publiés ; part de contenus recyclés</td><td>Relevé personnel dans le tableau de bord</td></tr>
</table>
<p>Remarquez que l'objectif B2B est suivi d'abord sur <strong>LinkedIn et le site</strong>, alors que l'objectif particuliers repose sur <strong>Instagram et la fiche d'établissement</strong>. Choisir ses KPI, c'est aussi choisir où regarder.</p>
<h3>Les pièges classiques</h3>
<ul>
<li><strong>Tout suivre</strong> : un tableau de quarante colonnes n'est jamais lu. Visez cinq à huit indicateurs, dont un ou deux principaux.</li>
<li><strong>Confondre engagement et résultat</strong> : une vidéo très commentée peut n'apporter aucune réservation. Le KPI principal reste celui de l'objectif.</li>
<li><strong>Changer de méthode de calcul</strong> en cours de route : la comparaison devient impossible.</li>
<li><strong>Comparer des périodes incomparables</strong> : un mois d'août et un mois de septembre pour un atelier de vélos, une semaine de vacances scolaires et une semaine normale.</li>
<li><strong>Conclure sur de petits nombres</strong> : passer de 2 à 4 demandes, c'est « + 100 % », mais c'est peut-être le hasard.</li>
<li><strong>Oublier le coût en temps</strong> : un format performant mais trop long à produire n'est pas tenable.</li>
</ul>
<h3>À retenir</h3>
<ul>
<li>Un KPI est toujours relié à un objectif ; sinon c'est un indicateur de vanité.</li>
<li>Cinq familles : visibilité, engagement, trafic, conversion, coût.</li>
<li>Un ou deux KPI principaux par objectif, quelques indicateurs secondaires pour comprendre.</li>
<li>Une méthode de calcul notée et stable, des périodes comparables.</li>
</ul>`,
  },
  {
    title: "6.2 – Statistiques natives des plateformes et outils d'analyse web",
    content: `<h3>Les statistiques « natives » : ce que chaque réseau vous donne gratuitement</h3>
<p>On appelle statistiques <strong>natives</strong> celles que la plateforme fournit elle-même, dans son interface, sans outil supplémentaire. Elles sont gratuites, fiables sur leurs propres chiffres et suffisantes pour une TPE. Leurs limites : chaque réseau a son vocabulaire, ses définitions et sa période de conservation des données. Pensez donc à <strong>exporter vos chiffres chaque mois</strong> plutôt que de compter sur l'historique de la plateforme.</p>
<p>Les noms de menus changent régulièrement ; retenez surtout <em>ce que</em> vous cherchez, pas le chemin exact pour y accéder.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Plateforme</th><th>Où trouver les statistiques</th><th>Indicateurs les plus utiles pour une TPE</th><th>Point de vigilance</th></tr>
<tr><td>Instagram</td><td>Compte professionnel (créateur ou entreprise) ; tableau de bord professionnel dans l'application, ou outil de gestion des pages et comptes de l'éditeur (Meta Business Suite)</td><td>Portée, comptes touchés non abonnés, interactions, enregistrements, partages, rétention des vidéos courtes (Reels), clics sur le lien du profil, abonnés gagnés et perdus</td><td>Les statistiques ne sont disponibles qu'avec un compte professionnel et seulement à partir de la date du passage en compte professionnel</td></tr>
<tr><td>Facebook (page)</td><td>Même outil de gestion que pour Instagram</td><td>Portée, interactions, clics sur le lien, messages reçus, abonnés de la page</td><td>La portée organique d'une page est souvent faible ; elle se juge sur la tendance</td></tr>
<tr><td>LinkedIn (page entreprise)</td><td>Onglet Statistiques de la page (contenus, abonnés, visiteurs)</td><td>Impressions, taux d'engagement, clics, abonnés par secteur et par taille d'entreprise, visiteurs de la page</td><td>Les publications du profil personnel du dirigeant ont leurs propres statistiques, souvent plus intéressantes que celles de la page</td></tr>
<tr><td>Google Business Profile</td><td>Rubrique Performances de la fiche</td><td>Vues de la fiche (recherche et cartes), recherches ayant mené à la fiche, appels, demandes d'itinéraire, clics vers le site, réservations</td><td>Indicateur clé pour un commerce de proximité ; à rapprocher du nombre et de la note des avis</td></tr>
<tr><td>Vidéo (YouTube, TikTok)</td><td>Studio ou statistiques du compte</td><td>Vues, durée moyenne de visionnage, rétention, sources de trafic, abonnés</td><td>La rétention en début de vidéo dit si l'accroche fonctionne</td></tr>
<tr><td>Lettre d'information</td><td>Outil d'envoi de courriels (Brevo, Mailchimp…)</td><td>Taux d'ouverture, taux de clic, désinscriptions</td><td>Le taux d'ouverture est faussé par certaines protections de la vie privée des messageries : préférez le taux de clic</td></tr>
</table>
<h3>Les outils d'analyse du site web</h3>
<p>Les réseaux mesurent ce qui se passe <em>chez eux</em>. Pour savoir ce que deviennent les visiteurs une fois sur votre site (ont-ils réservé ? demandé un devis ?), il vous faut un <strong>outil de mesure d'audience</strong> du site.</p>
<ul>
<li><strong>Outils généralistes gratuits</strong> (Google Analytics 4) : très complets, mais leur paramétrage par défaut dépose des traceurs soumis au consentement de l'internaute.</li>
<li><strong>Outils de mesure d'audience respectueux de la vie privée</strong> (Matomo, Plausible, AT Internet / Piano Analytics…) : certains peuvent être configurés pour être <strong>exemptés de consentement</strong> selon les conditions fixées par la CNIL.</li>
<li><strong>Statistiques intégrées</strong> à votre créateur de site ou à votre outil de réservation : souvent suffisantes pour démarrer.</li>
<li><strong>Outil de suivi du référencement naturel</strong> (Google Search Console) : requêtes tapées dans le moteur de recherche qui affichent votre site, nombre de clics, position moyenne. Le <strong>SEO</strong> (<em>search engine optimization</em>, optimisation pour les moteurs de recherche) se pilote avec cet outil.</li>
</ul>
<h4>Mesure d'audience et cookies : la règle</h4>
<p>L'article 82 de la loi Informatique et Libertés (qui transpose la directive européenne « vie privée et communications électroniques », dite ePrivacy) impose de recueillir le consentement de l'internaute avant de déposer ou lire des traceurs (cookies) sur son terminal, sauf exceptions. Les lignes directrices et la recommandation de la CNIL du 17 septembre 2020 prévoient qu'un outil de <strong>mesure d'audience</strong> peut être <strong>exempté de consentement</strong> s'il respecte des conditions strictes, notamment :</p>
<ul>
<li>une finalité strictement limitée à la mesure d'audience du site, pour le compte exclusif de l'éditeur ;</li>
<li>la production de données statistiques anonymes, sans recoupement avec d'autres traitements ni transmission à des tiers ;</li>
<li>une durée de vie des traceurs limitée (13 mois au maximum, sans prolongation automatique) et une conservation des informations collectées limitée (25 mois au maximum) ;</li>
<li>l'information des personnes et la possibilité de s'y opposer.</li>
</ul>
<p>La CNIL publie la liste des solutions et des paramétrages qui permettent cette exemption. Si votre outil ne remplit pas ces conditions, un bandeau de consentement est obligatoire, avec un bouton « Tout refuser » aussi visible que « Tout accepter ». Conséquence pratique pour vos chiffres : <strong>une partie des visiteurs refuse les traceurs et n'apparaît pas dans vos statistiques</strong>. Vos données de site sont donc des tendances, pas un recensement exact.</p>
<h3>Relier les réseaux au site : les paramètres UTM</h3>
<p>Quand un visiteur arrive sur votre site depuis Instagram, l'outil d'analyse le classe parfois mal (trafic « direct » au lieu de « réseau social »), notamment depuis les applications mobiles. La solution consiste à ajouter à vos liens des <strong>paramètres UTM</strong> (du nom de l'outil d'origine, <em>Urchin Tracking Module</em>) : de petites étiquettes ajoutées à la fin de l'adresse, qui indiquent la source, le support et la campagne.</p>
<p>Exemple pour le lien de réservation placé dans la bio Instagram de Vélos Brindille :</p>
<p><em>velosbrindille.fr/reserver?utm_source=instagram&amp;utm_medium=bio&amp;utm_campaign=entretien-printemps</em></p>
<ul>
<li><strong>utm_source</strong> : la plateforme (instagram, linkedin, facebook, lettre).</li>
<li><strong>utm_medium</strong> : le type d'emplacement (bio, publication, story, courriel).</li>
<li><strong>utm_campaign</strong> : le nom de votre opération (entretien-printemps, guide-b2b).</li>
</ul>
<p>Des générateurs gratuits d'URL de campagne existent ; un tableur suffit aussi. Fixez une <strong>convention de nommage</strong> (tout en minuscules, tirets plutôt qu'espaces) et tenez-vous-y : « Instagram » et « instagram » apparaîtraient comme deux sources différentes. Les paramètres UTM ne contiennent aucune donnée personnelle : ils décrivent le lien, pas la personne.</p>
<h3>Mesurer les conversions hors ligne</h3>
<p>Pour un atelier comme Vélos Brindille, beaucoup de clients appellent ou passent directement à la boutique. Ces conversions échappent aux outils. Trois parades simples :</p>
<ul>
<li><strong>Demander</strong> systématiquement « Comment nous avez-vous connus ? » au téléphone et à la réservation, avec une liste courte de réponses (Instagram, Google, bouche-à-oreille, LinkedIn, passage devant la boutique).</li>
<li><strong>Un code dédié</strong> : par exemple un code « BRINDILLE-INSTA » donnant un petit avantage, mentionné uniquement sur Instagram.</li>
<li><strong>Le suivi commercial</strong> : pour le B2B, noter dans le tableau de suivi l'origine de chaque rendez-vous (publication LinkedIn, guide téléchargé, recommandation).</li>
</ul>
<h3>Les outils tiers : utiles, mais pas indispensables</h3>
<p>Des outils de gestion des réseaux sociaux (Hootsuite, Agorapulse, Metricool, Buffer…) regroupent les statistiques de plusieurs comptes dans un même écran, programment les publications et produisent des rapports. Ils font gagner du temps à partir de trois ou quatre comptes actifs. Avant de vous abonner, vérifiez : le prix réel au-delà de la période d'essai, la possibilité d'exporter vos données, la localisation de l'hébergement et la présence d'un accord de traitement des données (article 28 du RGPD) si l'outil traite des données personnelles de vos abonnés ou prospects.</p>
<h3>À retenir</h3>
<ul>
<li>Les statistiques natives suffisent à une TPE ; exportez-les chaque mois.</li>
<li>Un outil de mesure d'audience du site complète les réseaux ; il est soumis aux règles de la CNIL sur les traceurs.</li>
<li>Les paramètres UTM relient chaque visite du site à sa source.</li>
<li>Les conversions hors ligne se mesurent par une question simple, un code dédié et un suivi commercial.</li>
</ul>`,
  },
  {
    title: "6.3 – Construire un tableau de bord simple",
    content: `<h3>À quoi sert un tableau de bord</h3>
<p>Un <strong>tableau de bord</strong> rassemble sur une seule page les quelques KPI qui comptent, période après période. Il répond en moins de deux minutes à trois questions : <strong>où en suis-je</strong> par rapport à mon objectif ? <strong>Qu'est-ce qui a changé</strong> depuis la période précédente ? <strong>Que vais-je faire</strong> le mois prochain ? Un tableau de bord qui ne débouche sur aucune décision est un simple relevé.</p>
<h3>Choisir l'outil que vous saurez maintenir</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Type d'outil</th><th>Exemples courants</th><th>Avantages</th><th>Limites</th></tr>
<tr><td>Tableur partagé</td><td>Google Sheets, Excel en ligne, LibreOffice Calc</td><td>Gratuit ou déjà payé, souple, graphiques simples, partage facile</td><td>Saisie manuelle si rien n'est automatisé</td></tr>
<tr><td>Outil de visualisation</td><td>Looker Studio, Power BI</td><td>Connecteurs vers certaines sources, graphiques mis à jour automatiquement</td><td>Prise en main plus longue ; connecteurs parfois payants</td></tr>
<tr><td>Espace de travail en blocs</td><td>Notion, Airtable</td><td>Tableau de bord et calendrier éditorial au même endroit</td><td>Graphiques plus limités</td></tr>
<tr><td>Outil de gestion des réseaux</td><td>Rapports intégrés de Metricool, Agorapulse…</td><td>Rapports prêts à l'emploi</td><td>Ne voit pas vos conversions hors ligne ni votre suivi commercial</td></tr>
</table>
<p>Pour une TPE qui démarre, un <strong>tableur partagé</strong> est presque toujours le bon choix : vous le maîtrisez, il est gratuit et il accepte toutes les sources, y compris vos relevés manuels.</p>
<h3>La structure en quatre blocs</h3>
<ol>
<li><strong>Bloc « Objectifs »</strong> : en haut, vos objectifs SMART et la cible chiffrée de chaque KPI principal, avec une jauge simple (réalisé / cible).</li>
<li><strong>Bloc « Suivi mensuel »</strong> : une ligne par mois, une colonne par KPI, une colonne « écart avec le mois précédent » et une colonne « commentaire » (événement particulier, vacances, panne du site, campagne publicitaire).</li>
<li><strong>Bloc « Contenus »</strong> : un onglet avec une ligne par publication (date, réseau, format, thème, accroche, portée, interactions, clics, conversions, temps de production). C'est la matière première de l'analyse.</li>
<li><strong>Bloc « Tests et décisions »</strong> : la liste des tests menés (hypothèse, variable, résultat, décision). C'est la mémoire de ce qui marche pour vous.</li>
</ol>
<h3>Exemple : le tableau de bord de Vélos Brindille</h3>
<p><em>Chiffres fictifs, pour l'exercice.</em></p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>KPI</th><th>Cible mensuelle</th><th>Février</th><th>Mars</th><th>Écart</th><th>Commentaire</th></tr>
<tr><td>Réservations d'entretien en ligne (KPI principal particuliers)</td><td>55</td><td>38</td><td>46</td><td>+ 8</td><td>Début de saison ; série de vidéos « diagnostic en 30 secondes »</td></tr>
<tr><td>Clics vers la page de réservation (toutes sources)</td><td>–</td><td>410</td><td>520</td><td>+ 110</td><td>Lien UTM ajouté dans la bio Instagram le 3 mars</td></tr>
<tr><td>Taux de conversion de la page de réservation</td><td>10 %</td><td>9,3 %</td><td>8,8 %</td><td>– 0,5 point</td><td>Plus de visiteurs, conversion stable : vérifier la page sur mobile</td></tr>
<tr><td>Actions sur la fiche d'établissement (appels, itinéraires)</td><td>–</td><td>212</td><td>265</td><td>+ 53</td><td>7 nouveaux avis en mars</td></tr>
<tr><td>Rendez-vous B2B obtenus (KPI principal entreprises)</td><td>2</td><td>0</td><td>1</td><td>+ 1</td><td>Premier rendez-vous issu du guide « Vélo de fonction »</td></tr>
<tr><td>Téléchargements du guide B2B</td><td>15</td><td>4</td><td>11</td><td>+ 7</td><td>Deux publications LinkedIn de Karim sur son profil personnel</td></tr>
<tr><td>Taux d'engagement moyen Instagram (interactions / portée)</td><td>5 %</td><td>4,1 %</td><td>5,6 %</td><td>+ 1,5 point</td><td>Les vidéos courtes tirent la moyenne vers le haut</td></tr>
<tr><td>Temps de communication par semaine</td><td>4 h max.</td><td>5 h</td><td>3 h 30</td><td>– 1 h 30</td><td>Calendrier éditorial préparé avec l'IA, recyclage des vidéos</td></tr>
</table>
<p>Lecture en deux minutes : les réservations progressent mais restent sous la cible ; le trafic augmente plus vite que les réservations, donc le point faible est <strong>la page de réservation</strong>, pas la visibilité. Côté B2B, le guide commence à produire des rendez-vous, surtout via le profil personnel de Karim. Décision probable : travailler la page de réservation sur mobile et publier davantage depuis le profil LinkedIn de Karim.</p>
<h4>Les formules utiles dans un tableur</h4>
<ul>
<li>Taux d'engagement : =interactions/portée, au format pourcentage.</li>
<li>Taux de conversion : =conversions/visiteurs de la page.</li>
<li>Écart : =mois en cours – mois précédent ; pour un taux, exprimez l'écart en <strong>points</strong> (5,6 % – 4,1 % = 1,5 point), à ne pas confondre avec une variation en pourcentage (+ 37 %).</li>
<li>Mise en forme conditionnelle : vert si la cible est atteinte, orange si l'on est à plus de 80 % de la cible, rouge en dessous.</li>
</ul>
<h3>Automatiser ce qui peut l'être</h3>
<p>L'automatisation n'est pas un but en soi : elle sert à <strong>tenir dans la durée</strong>. Trois niveaux, du plus simple au plus avancé :</p>
<ol>
<li><strong>Export manuel mensuel</strong> : le premier lundi du mois, vous exportez les statistiques de chaque réseau (fichier tableur), puis vous collez les totaux. Comptez 30 minutes. C'est suffisant pour commencer.</li>
<li><strong>Connecteurs natifs</strong> : certains outils de visualisation se connectent directement à des sources (outil d'analyse du site, Search Console, tableur) et mettent les graphiques à jour seuls.</li>
<li><strong>Automatisations</strong> (Make, Zapier, n8n…) : à chaque nouvelle réservation ou nouveau téléchargement du guide, une ligne s'ajoute au tableur, <strong>sans données nominatives</strong> si le tableau de bord est partagé (date, source UTM, type de demande).</li>
</ol>
<p>Avant toute automatisation qui fait circuler des données personnelles (nom, courriel d'un prospect), vérifiez les règles vues au Module 3 : base légale, minimisation, sécurité, outils sous-traitants encadrés par un contrat, transferts hors Union européenne encadrés. Le tableau de bord, lui, n'a besoin que de <strong>chiffres agrégés</strong>.</p>
<h3>Le rituel mensuel : 45 minutes</h3>
<ol>
<li><strong>Collecter</strong> (15 min) : exports, totaux, saisie des conversions hors ligne.</li>
<li><strong>Lire</strong> (10 min) : comparaison avec la cible et le mois précédent, commentaires.</li>
<li><strong>Analyser</strong> (10 min) : synthèse assistée par l'IA, contrôlée (voir section 6.4).</li>
<li><strong>Décider</strong> (10 min) : une à trois actions pour le mois suivant, dont au plus un test A/B, inscrites dans le calendrier éditorial.</li>
</ol>
<h3>Les qualités d'un bon tableau de bord</h3>
<ul>
<li><strong>Court</strong> : il tient sur un écran.</li>
<li><strong>Relié aux objectifs</strong> : chaque ligne répond à une question que vous vous posez.</li>
<li><strong>Comparatif</strong> : cible, période précédente, et si possible même mois de l'année précédente pour une activité saisonnière.</li>
<li><strong>Commenté</strong> : un chiffre sans contexte se lit mal trois mois plus tard.</li>
<li><strong>Actionnable</strong> : il se termine par des décisions.</li>
<li><strong>Sobre en données personnelles</strong> : aucun nom de client ou de prospect dans un tableau partagé.</li>
</ul>
<h3>À retenir</h3>
<ul>
<li>Un tableur partagé bien structuré suffit pour démarrer.</li>
<li>Quatre blocs : objectifs, suivi mensuel, contenus, tests et décisions.</li>
<li>Exprimer les écarts de taux en points ; commenter chaque mois.</li>
<li>Un rituel mensuel de 45 minutes qui se termine par une à trois décisions.</li>
</ul>`,
  },
];
