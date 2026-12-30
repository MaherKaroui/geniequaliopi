import type { CourseChapter } from "../courseContent";

/** Support RS7439 IA & marketing de contenus – 21 h : sections 1.1 à 1.3. */
export const SECTIONS_1_A: CourseChapter["sections"] = [
  {
    title: "1.1 – Présentation de la formation, du programme et du fil rouge",
    content: `<h3>Pourquoi cette formation</h3>
<p>Un artisan, un commerçant, un consultant indépendant ou un dirigeant de très petite entreprise (TPE) n'a ni service marketing ni agence à temps plein. C'est pourtant lui qui doit publier, répondre aux avis, tenir à jour sa fiche d'établissement, écrire une newsletter et, au bout du compte, transformer cette présence en ligne en clients. Le <strong>marketing de contenus</strong> consiste à attirer et à fidéliser une clientèle en publiant régulièrement des contenus utiles (conseils, coulisses, réalisations, témoignages) plutôt qu'en multipliant les messages publicitaires.</p>
<p>L'<strong>intelligence artificielle générative</strong> change l'équation : un assistant conversationnel peut, en quelques minutes, proposer un plan d'analyse, reformuler un texte, suggérer vingt idées de publications ou résumer cinquante avis clients. Elle ne remplace ni votre connaissance du métier ni votre jugement. Mal utilisée, elle produit des contenus génériques, des chiffres inventés et des risques juridiques. Bien utilisée, elle vous fait gagner un temps précieux et vous aide à structurer une démarche que vous n'aviez jamais eu le temps de formaliser.</p>
<p>Cette formation de 21 heures vous apprend à <strong>développer votre activité professionnelle avec l'IA dans votre marketing de contenus</strong>, de l'analyse de votre environnement jusqu'au pilotage de vos résultats, en passant par la production, la conformité, l'animation de communauté et l'acquisition de prospects. Ce premier chapitre pose les fondations : comprendre votre environnement digital, connaître vos clients, observer vos concurrents avec l'aide de l'IA, puis en tirer un positionnement et une stratégie de contenus.</p>
<h3>L'organisme et les conditions de la formation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Élément</th><th>Information</th></tr>
<tr><td>Intitulé</td><td>Développer son activité professionnelle avec l'intelligence artificielle dans son marketing de contenus</td></tr>
<tr><td>Certification visée</td><td>RS7439, inscrite au Répertoire spécifique le 18/12/2025 (échéance 18/12/2027) – certificateur : ONLINE SALES SUCCESS (SIRET 911 459 378 00012)</td></tr>
<tr><td>Organisme</td><td>ACADEMIA, SAS, 4 allée Jeanne Moreau, 92220 Bagneux – SIRET 990 403 149 00018 – déclaration d'activité n° 11922954092</td></tr>
<tr><td>Qualité</td><td>Organisme certifié Qualiopi au titre des actions de formation (QUALIPRO, certificat n° QNW0106, valable du 23/02/2026 au 22/02/2029)</td></tr>
<tr><td>Formateur</td><td>Diakaryaou THIAM, président d'ACADEMIA, formateur en intelligence artificielle</td></tr>
<tr><td>Durée</td><td>21 heures, sur 3 jours de 7 heures (9h00-12h30 et 13h30-17h00)</td></tr>
<tr><td>Modalité</td><td>100 % à distance, en classes virtuelles synchrones (Google Meet ou Zoom), complétées par des exercices</td></tr>
<tr><td>Effectif</td><td>De 1 à 8 participants</td></tr>
<tr><td>Public</td><td>Indépendants, dirigeants de TPE, professionnels de TPE en charge du marketing de contenus</td></tr>
<tr><td>Prérequis</td><td>Être en charge de la démarche marketing de contenu et avoir une première expérience des réseaux sociaux ; test de positionnement à l'inscription (note minimale de 10/20), vérification de l'expérience sur CV ou profil LinkedIn et entretien avec un conseiller formation</td></tr>
<tr><td>Tarif</td><td>Indiqué sur le devis et sur la convention ou le contrat de formation</td></tr>
<tr><td>Accessibilité</td><td>Les besoins d'adaptation liés à une situation de handicap sont étudiés avec l'organisme lors de l'entretien préalable</td></tr>
<tr><td>Matériel</td><td>Un ordinateur avec webcam et micro, une connexion internet stable, un accès à au moins un assistant d'IA conversationnelle (une version gratuite suffit pour démarrer)</td></tr>
</table>
<h3>Les six compétences de la certification</h3>
<p>Le référentiel RS7439 décrit six compétences. Chaque chapitre de ce support en traite une.</p>
<ol>
<li><strong>C1</strong> – Analyser son environnement digital et concurrentiel à l'aide de l'IA afin de positionner son activité professionnelle dans une stratégie de marketing de contenu.</li>
<li><strong>C2</strong> – Produire des contenus digitaux engageants (texte, visuel, vidéo) et inclusifs à l'aide d'outils d'IA en respectant les règles éthiques et les algorithmes des plateformes sociales afin de développer sa visibilité en ligne.</li>
<li><strong>C3</strong> – Garantir le respect des normes de protection des données et d'éthique en vérifiant la conformité des mesures envisagées par rapport au cadre réglementaire national, européen et international, pour assurer une implémentation conforme du projet de transformation.</li>
<li><strong>C4</strong> – Animer sa communauté à l'aide de l'IA, en créant un calendrier de publication, en recyclant des contenus et en stimulant l'interaction, pour renforcer la présence digitale avec régularité et efficacité.</li>
<li><strong>C5</strong> – Mettre en place une stratégie d'acquisition de prospects via sa communauté en ligne à l'aide d'outils IA, en respectant les spécificités algorithmiques des réseaux sociaux afin de générer des opportunités commerciales.</li>
<li><strong>C6</strong> – Piloter l'amélioration continue de sa stratégie de contenus à l'aide de l'IA, en analysant les indicateurs de performance et en réalisant une veille active.</li>
</ol>
<h3>Le programme des trois jours</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Créneau</th><th>Module</th><th>Compétence</th></tr>
<tr><td>Jour 1, 9h00-12h30</td><td>M1 – Diagnostic digital et concurrentiel assisté par l'IA, positionnement et stratégie de contenu</td><td>C1</td></tr>
<tr><td>Jour 1, 13h30-17h00</td><td>M2 – Produire des contenus engageants et inclusifs avec l'IA (texte, visuel, vidéo, prompts, algorithmes)</td><td>C2</td></tr>
<tr><td>Jour 2, 9h00-12h30</td><td>M3 – Données personnelles, éthique et conformité (RGPD, CNIL, règlement européen sur l'IA, droit d'auteur, droit à l'image, transparence des contenus générés)</td><td>C3</td></tr>
<tr><td>Jour 2, 13h30-17h00</td><td>M4 – Animer sa communauté avec l'IA (calendrier éditorial, recyclage, interaction, modération)</td><td>C4</td></tr>
<tr><td>Jour 3, 9h00-12h30</td><td>M5 – Acquisition de prospects via sa communauté (aimant à prospects, page d'atterrissage, séquences, prospection sur les réseaux)</td><td>C5</td></tr>
<tr><td>Jour 3, 13h30-17h00</td><td>M6 – Piloter et améliorer : indicateurs, tableaux de bord, tests comparatifs, veille ; préparation de l'étude de cas et de la soutenance</td><td>C6</td></tr>
</table>
<p>Chaque demi-journée alterne apports, démonstrations commentées à l'écran, travaux individuels sur votre propre activité et mises en commun. Vous repartez de chaque module avec une production concrète : une fiche diagnostic à l'issue de ce chapitre, une bibliothèque de prompts au chapitre 2, une check-list de conformité au chapitre 3, un calendrier éditorial au chapitre 4, un dispositif d'acquisition au chapitre 5 et un tableau de bord au chapitre 6.</p>
<h3>Les modalités d'évaluation et de certification</h3>
<ul>
<li><strong>Avant la formation</strong> : test de positionnement, qui permet aussi au formateur d'adapter les exemples à votre niveau.</li>
<li><strong>Pendant la formation</strong> : exercices corrigés, quiz de fin de chapitre, cas pratiques sur le fil rouge et sur votre propre activité.</li>
<li><strong>Pour la certification</strong> : deux épreuves organisées par le certificateur, toutes deux à distance : une <strong>étude de cas</strong>, puis une <strong>soutenance orale</strong>. Le jury réunit un représentant du certificateur et un professionnel extérieur (un professionnel de la vente ayant l'expérience de l'IA, ou un professionnel de l'IA ayant une expérience commerciale). Pour être présenté à la certification, vous devez avoir suivi le parcours dans sa globalité.</li>
</ul>
<p>Le chapitre 6 consacre une section entière à la préparation de ces deux épreuves. Dès aujourd'hui, conservez vos productions : elles forment la matière de votre future étude de cas.</p>
<h3>Le fil rouge : Vélos Brindille</h3>
<p>Tout au long du support, nous suivons une entreprise fictive. <strong>Karim BENALI</strong> a fondé <strong>Vélos Brindille</strong>, un atelier de réparation et de vente de vélos d'occasion à Montreuil (Seine-Saint-Denis). Il emploie deux salariés. L'atelier est présent sur Instagram, sur Facebook, sur une fiche Google Business Profile (la fiche d'établissement qui s'affiche dans la recherche et sur la carte de Google), sur une page LinkedIn et sur un petit site vitrine.</p>
<p>Karim a deux objectifs :</p>
<ul>
<li>obtenir <strong>plus de réservations d'entretien</strong> de la part des particuliers ;</li>
<li>lancer un <strong>abonnement « entretien annuel »</strong> destiné aux entreprises voisines qui veulent proposer un service vélo à leurs salariés : c'est une offre <strong>B2B</strong> (de l'anglais <em>business to business</em>, vente entre professionnels), alors que la réparation pour les particuliers relève du <strong>B2C</strong> (<em>business to consumer</em>).</li>
</ul>
<p>D'autres exemples, tout aussi fictifs, apparaîtront ponctuellement : l'Atelier Lumen (céramiste à Nantes), le Cabinet Orée (expert-comptable) et le Studio Kaïa (coach sportive).</p>
<h3>Les objectifs de ce chapitre</h3>
<p>À la fin du chapitre 1, vous serez capable de :</p>
<ul>
<li>décrire l'environnement digital d'une TPE et le rôle qu'y joue l'IA générative ;</li>
<li>construire des personas fondés sur des données réelles et cartographier le parcours client ;</li>
<li>mener une analyse concurrentielle assistée par l'IA en vérifiant les informations obtenues ;</li>
<li>auditer une présence en ligne (référencement local, réseaux sociaux, avis) ;</li>
<li>établir une matrice SWOT, formuler un positionnement et une proposition de valeur ;</li>
<li>fixer des objectifs SMART, choisir ses canaux et définir une ligne éditoriale.</li>
</ul>`,
  },
  {
    title: "1.2 – L'environnement digital d'une TPE et la place de l'IA générative",
    content: `<h3>Ce que recouvre « l'environnement digital »</h3>
<p>L'environnement digital d'une entreprise, c'est l'ensemble des espaces en ligne où ses clients, ses prospects et ses concurrents se rencontrent, s'informent et se forment une opinion. Pour une TPE, on peut le décrire en trois cercles.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Cercle</th><th>Contenu</th><th>Exemple chez Vélos Brindille</th></tr>
<tr><td>Les médias possédés</td><td>Les espaces que vous contrôlez : site, blog, newsletter, fiche d'établissement</td><td>Le site vitrine, la fiche Google Business Profile</td></tr>
<tr><td>Les médias partagés</td><td>Les comptes sur les réseaux sociaux : vous publiez, mais la plateforme décide de la diffusion</td><td>Instagram, Facebook, la page LinkedIn</td></tr>
<tr><td>Les médias gagnés</td><td>Ce que les autres disent de vous : avis, mentions, articles, bouche-à-oreille en ligne</td><td>Les avis Google, un article d'un blog de cyclistes montreuillois, un partage dans un groupe de quartier</td></tr>
</table>
<p>On ajoute parfois un quatrième cercle, les <strong>médias payés</strong> (publicité en ligne). Dans ce parcours, nous restons centrés sur le marketing de contenus, qui s'appuie surtout sur les trois premiers cercles.</p>
<p>Le point clé : sur les médias partagés, vous ne maîtrisez pas la diffusion. Un <strong>algorithme</strong> (programme qui sélectionne et ordonne les contenus présentés à chaque utilisateur) décide qui voit vos publications. Une stratégie solide s'appuie donc toujours sur au moins un espace possédé (site, fiche, liste de contacts) vers lequel les réseaux renvoient.</p>
<h3>Les grandes tendances à connaître</h3>
<ul>
<li><strong>La recherche locale</strong> : pour un service de proximité, de nombreuses recherches se terminent par « près de moi » ou par le nom d'une ville. La fiche d'établissement et les avis pèsent alors autant que le site.</li>
<li><strong>Le format vidéo court</strong> : les plateformes mettent largement en avant les vidéos verticales de quelques dizaines de secondes.</li>
<li><strong>Les réponses générées par l'IA dans les moteurs de recherche</strong> : de plus en plus de recherches affichent un résumé produit par une IA avant les liens. Un contenu clair, précis et structuré (questions, réponses, informations pratiques à jour) a plus de chances d'être repris.</li>
<li><strong>La confiance</strong> : face à la masse de contenus génériques, les internautes recherchent des preuves concrètes (photos réelles, témoignages, coulisses, visage du dirigeant).</li>
</ul>
<p>Ces tendances sont générales. Elles évoluent vite et varient selon les secteurs : vous les vérifierez dans votre propre activité au chapitre 6, grâce à la veille.</p>
<h3>L'IA générative : ce qu'elle fait</h3>
<p>Une <strong>IA générative</strong> produit un contenu nouveau (texte, image, son, vidéo) à partir d'une consigne appelée <strong>prompt</strong> (mot anglais qui désigne l'instruction rédigée que vous donnez à l'outil). Pour le texte, on utilise un <strong>assistant conversationnel</strong> (par exemple ChatGPT, Claude, Le Chat de Mistral ou Gemini). Techniquement, l'outil calcule la suite de mots la plus probable à partir de ce qu'il a appris sur de très grandes quantités de textes. Il ne « sait » pas au sens humain : il produit un texte plausible.</p>
<p>Dans le diagnostic marketing, l'IA est utile pour :</p>
<ul>
<li><strong>structurer</strong> une réflexion (proposer une trame de SWOT, une grille d'audit, une liste de questions à poser aux clients) ;</li>
<li><strong>synthétiser</strong> des informations que vous lui fournissez (regrouper des avis par thème, résumer des notes d'entretien) ;</li>
<li><strong>questionner</strong> vos hypothèses (« quels arguments un client sceptique opposerait-il à cette offre ? ») ;</li>
<li><strong>reformuler</strong> un positionnement en plusieurs variantes pour vous aider à choisir.</li>
</ul>
<h3>L'IA générative : ce qu'elle ne fait pas bien</h3>
<ul>
<li><strong>Les hallucinations</strong> : l'outil peut inventer un concurrent, un chiffre, une étude ou une citation, avec un ton parfaitement assuré.</li>
<li><strong>Les biais</strong> : ses réponses reflètent ses données d'apprentissage ; elle peut reproduire des stéréotypes ou proposer des exemples d'autres pays, peu adaptés au marché français.</li>
<li><strong>Les connaissances datées ou incomplètes</strong> : selon l'outil et ses réglages, l'IA n'a pas toujours accès à l'actualité, et presque jamais à une connaissance fine de votre quartier.</li>
<li><strong>La confidentialité</strong> : ce que vous saisissez peut être conservé, voire réutilisé, selon les conditions d'utilisation de l'outil. Ne saisissez ni données personnelles de clients, ni informations confidentielles (le chapitre 3 détaille les règles du RGPD).</li>
</ul>
<p>Retenez la règle d'or du parcours : <strong>l'IA propose, vous vérifiez, vous décidez</strong>.</p>
<h3>Choisir son outil d'IA et justifier ce choix</h3>
<p>Le référentiel attend que vous choisissiez un outil d'IA et que vous expliquiez pourquoi. Comparez les outils sur des critères concrets plutôt que sur leur notoriété :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Question à se poser</th></tr>
<tr><td>Tâche</td><td>Ai-je besoin de texte, d'images, d'analyse de documents, de recherche en ligne ?</td></tr>
<tr><td>Accès aux sources</td><td>L'outil peut-il rechercher sur le web et citer ses sources, que je pourrai vérifier ?</td></tr>
<tr><td>Gestion des données</td><td>Puis-je désactiver la réutilisation de mes échanges pour l'entraînement ? Où les données sont-elles hébergées ?</td></tr>
<tr><td>Qualité en français</td><td>Les réponses sont-elles naturelles, sans tournures traduites ?</td></tr>
<tr><td>Coût</td><td>La version gratuite suffit-elle ? Quelles limites d'usage ?</td></tr>
<tr><td>Prise en main</td><td>L'outil est-il simple pour moi et, le cas échéant, pour mes salariés ?</td></tr>
</table>
<p><strong>Exemple de justification rédigée par Karim</strong> : « J'utilise un assistant conversationnel capable de rechercher en ligne et d'afficher ses sources, parce que je veux gagner du temps sur la collecte d'informations tout en pouvant tout contrôler. J'ai désactivé la réutilisation de mes conversations. Je l'emploie pour structurer et synthétiser, jamais pour produire des données que je ne vérifie pas. »</p>
<h3>La méthode de prompt du référentiel</h3>
<p>Un prompt vague donne une réponse vague. Le référentiel propose une méthode en sept éléments, mémorisable grâce aux initiales <strong>A-I-L-F-R-E-D</strong> :</p>
<ul>
<li><strong>A – Audience</strong> : à qui le résultat est destiné.</li>
<li><strong>I – Intention claire</strong> : ce que vous attendez (analyser, comparer, proposer, résumer).</li>
<li><strong>L – Limites définies</strong> : ce que l'IA ne doit pas faire (inventer des chiffres, dépasser une longueur, employer un ton donné).</li>
<li><strong>F – Format attendu</strong> : tableau, liste, fiche, nombre de points.</li>
<li><strong>R – Ressources ou contexte</strong> : votre activité, votre ville, votre histoire.</li>
<li><strong>E – Exemples souhaités</strong> : un modèle de réponse à imiter.</li>
<li><strong>D – Données exploitables</strong> : les faits que vous fournissez (avis anonymisés, statistiques de vos comptes).</li>
</ul>
<p>Nous utiliserons cette méthode dans toutes les sections suivantes ; le chapitre 2 l'approfondit pour la production de contenus.</p>`,
  },
  {
    title: "1.3 – Connaître ses clients : construire des personas avec l'IA",
    content: `<h3>Qu'est-ce qu'un persona</h3>
<p>Un <strong>persona</strong> est une représentation semi-fictive d'un client type. On lui donne un prénom, un âge, une situation, des besoins, des freins et des habitudes. Il sert à une chose : <strong>écrire pour quelqu'un</strong>. Un contenu pensé « pour tout le monde » ne parle à personne ; un contenu pensé pour « Léa, 34 ans, qui va au travail à vélo et craint de rester en panne un matin de réunion » trouve immédiatement ses mots, son ton et son canal.</p>
<p>Attention au mot « fictif » : le prénom est inventé, mais les caractéristiques doivent <strong>reposer sur des données réelles</strong>. Un persona construit uniquement sur l'intuition reproduit les idées reçues du dirigeant. Un persona généré par l'IA sans données reproduit les idées reçues de l'IA.</p>
<h3>Les sources de données pour construire un persona</h3>
<ul>
<li><strong>Vos échanges clients</strong> : questions posées au comptoir, au téléphone, par message ; motifs de visite.</li>
<li><strong>Vos avis</strong> et ceux de vos concurrents : ce qui est apprécié, ce qui est reproché, le vocabulaire employé.</li>
<li><strong>Les statistiques de vos comptes</strong> : âge, zone géographique, heures de connexion de vos abonnés (disponibles dans les outils statistiques des réseaux sociaux et de la fiche d'établissement).</li>
<li><strong>Votre historique de ventes</strong>, agrégé : types de prestations, saisonnalité, panier moyen.</li>
<li><strong>Quelques entretiens courts</strong> avec des clients volontaires : cinq conversations de dix minutes apprennent souvent plus qu'un long questionnaire.</li>
<li><strong>Des sources publiques</strong> : études sectorielles, données de l'INSEE, publications de fédérations professionnelles, pour le contexte général.</li>
</ul>
<p>Avant de transmettre ces informations à une IA, <strong>anonymisez-les et agrégez-les</strong> : pas de nom, pas de téléphone, pas d'adresse, pas d'historique individuel identifiable. On écrit « une quinzaine de clients réguliers sont des salariés qui viennent au travail à vélo » et non la liste de ces clients.</p>
<h3>Les rubriques d'un persona complet</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Rubrique</th><th>Contenu attendu</th></tr>
<tr><td>Identité</td><td>Prénom fictif, tranche d'âge, lieu de vie, situation professionnelle et familiale</td></tr>
<tr><td>Contexte</td><td>Sa situation par rapport à votre offre (ce qui déclenche le besoin)</td></tr>
<tr><td>Besoins et objectifs</td><td>Ce qu'il veut obtenir, au-delà du produit</td></tr>
<tr><td>Freins et craintes</td><td>Prix, temps, peur de se tromper, méfiance</td></tr>
<tr><td>Habitudes numériques</td><td>Réseaux utilisés, moments de connexion, formats préférés</td></tr>
<tr><td>Sources d'information et critères de décision</td><td>Comment il compare, à qui il fait confiance</td></tr>
<tr><td>Phrase typique</td><td>Une phrase qu'il pourrait réellement prononcer</td></tr>
</table>
<h3>Le prompt commenté</h3>
<p>Karim a rassemblé, de façon anonyme, les questions fréquentes de ses clients et le résumé de ses avis. Il rédige le prompt suivant.</p>
<p><em>« Tu es consultant en marketing pour les commerces de proximité. Audience : le résultat est destiné au gérant d'un atelier vélo, sans formation marketing. Intention : proposer deux personas, l'un pour les particuliers, l'autre pour les entreprises clientes de l'abonnement entretien. Contexte : atelier de réparation et de vente de vélos d'occasion à Montreuil, deux salariés. Données : la majorité des clients viennent pour des crevaisons, des freins et des révisions avant l'été ; beaucoup sont des salariés qui vont au travail à vélo ; les avis citent la rapidité, l'explication des réparations et le prix juste ; plusieurs avis regrettent l'attente au printemps. Pour les entreprises : deux sociétés voisines ont demandé si un passage régulier était possible pour les vélos de leurs salariés. Format : une fiche par persona avec les rubriques identité, contexte, besoins, freins, habitudes numériques, critères de décision, phrase typique. Limites : n'invente aucun chiffre ; signale par la mention « hypothèse » tout élément qui ne découle pas de mes données ; évite les stéréotypes liés à l'âge ou au genre. »</em></p>
<p><strong>Pourquoi ce prompt fonctionne</strong> : il fixe un rôle, une audience et une intention ; il fournit des données réelles ; il impose un format qui facilite la relecture ; il oblige l'IA à distinguer faits et hypothèses ; il anticipe un biais connu.</p>
<h3>Les deux personas de Vélos Brindille (après relecture)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Rubrique</th><th>Persona 1 – Léa, vélotafeuse</th><th>Persona 2 – Thomas, responsable des services généraux</th></tr>
<tr><td>Identité</td><td>34 ans, habite Montreuil, salariée dans le tertiaire à Paris</td><td>45 ans, travaille dans une PME de 60 salariés installée à Montreuil</td></tr>
<tr><td>Contexte</td><td>Se rend au travail à vélo tous les jours (on parle de « vélotaf »)</td><td>Plusieurs salariés viennent à vélo ; la direction souhaite encourager ces trajets</td></tr>
<tr><td>Besoins</td><td>Un vélo fiable, une réparation rapide, comprendre ce qui a été fait</td><td>Un service simple, un interlocuteur unique, une facture claire, un geste visible pour les salariés</td></tr>
<tr><td>Freins</td><td>Peur d'être immobilisée plusieurs jours ; crainte de payer des réparations inutiles</td><td>Peu de temps, crainte d'un service difficile à organiser, besoin de convaincre sa direction</td></tr>
<tr><td>Habitudes numériques</td><td>Instagram le soir, recherche sur Google Maps en cas de panne, groupes de quartier sur Facebook (hypothèse à vérifier)</td><td>LinkedIn en semaine, courriel, recherche sur Google pour trouver un prestataire (hypothèse à vérifier)</td></tr>
<tr><td>Critères de décision</td><td>Avis, délais, proximité, pédagogie du réparateur</td><td>Fiabilité, références d'autres entreprises, simplicité administrative, budget annuel prévisible</td></tr>
<tr><td>Phrase typique</td><td>« Je veux juste que mon vélo ne me lâche pas un lundi matin. »</td><td>« Si je propose ça, il faut que ça tourne tout seul. »</td></tr>
</table>
<h3>Relire le persona : la chasse aux erreurs</h3>
<p>Dans sa première version, l'IA avait décrit Thomas comme « un homme d'âge mûr peu à l'aise avec le numérique ». Karim a supprimé cette précision : rien dans ses données ne l'appuyait, et elle relevait du stéréotype. Pour chaque persona, posez-vous quatre questions :</p>
<ol>
<li>Chaque caractéristique est-elle appuyée sur une donnée, ou clairement signalée comme hypothèse ?</li>
<li>Y a-t-il un stéréotype de genre, d'âge, d'origine ou de handicap ?</li>
<li>Le persona est-il assez précis pour choisir un ton et un canal ?</li>
<li>Comment vais-je vérifier les hypothèses (entretien, sondage en story, statistiques) ?</li>
</ol>
<h3>Combien de personas ?</h3>
<p>Pour une TPE, deux ou trois personas suffisent. Au-delà, vous diluez vos efforts. Si votre activité comporte une offre B2C et une offre B2B, comme chez Vélos Brindille, prévoyez au moins un persona pour chacune : leurs canaux, leurs critères de décision et leur vocabulaire sont différents. Les personas ne sont pas figés : vous les mettrez à jour à mesure que vos statistiques et vos échanges confirmeront ou infirmeront vos hypothèses.</p>
<h3>À retenir</h3>
<ul>
<li>Un persona est fictif dans son prénom, réel dans ses caractéristiques.</li>
<li>L'IA formalise et organise ; les données viennent de vous, anonymisées.</li>
<li>Exigez de l'IA qu'elle sépare les faits des hypothèses, puis vérifiez les hypothèses.</li>
<li>Relisez systématiquement pour supprimer les stéréotypes.</li>
</ul>`,
  },
];
