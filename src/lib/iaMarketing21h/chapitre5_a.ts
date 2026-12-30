import type { CourseChapter } from "../courseContent";

/** Support RS7439 IA & marketing de contenus – 21 h : sections 5.1 à 5.4. */
export const SECTIONS_5_A: CourseChapter["sections"] = [
  {
    title: "5.1 – De l'audience au prospect : objectifs du module, entonnoir et parcours",
    content: `<h3>Ce que vous allez apprendre ce matin</h3>
<p>Nous sommes au jour 3, de 9h00 à 12h30. Les modules précédents vous ont appris à analyser votre environnement (Module 1), à produire des contenus engageants (Module 2), à respecter le cadre légal et éthique (Module 3) et à animer votre communauté avec régularité (Module 4). Vous avez donc des abonnés, des personnes qui commentent, qui enregistrent vos publications, qui vous écrivent parfois. Ce Module 5 répond à une question simple : <strong>comment une partie de cette communauté devient-elle des clients</strong>, sans que vous deveniez insistant ni que vous dépendiez du hasard ?</p>
<p>Le module travaille la compétence <strong>C5</strong> de la certification RS7439 : « Mettre en place une stratégie d'acquisition de prospects via sa communauté en ligne à l'aide d'outils IA, en respectant les spécificités algorithmiques des réseaux sociaux afin de générer des opportunités commerciales. »</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Objectif opérationnel</th><th>Ce que vous saurez faire à la fin de la matinée</th></tr>
<tr><td>Cartographier le parcours</td><td>Décrire les étapes qui mènent un inconnu jusqu'à l'achat, et attribuer à chaque contenu une étape et une action attendue</td></tr>
<tr><td>Créer un aimant à prospects</td><td>Concevoir avec l'IA une ressource gratuite utile, offerte en échange d'un contact</td></tr>
<tr><td>Construire la page de capture</td><td>Rédiger et structurer une page dédiée à une seule action, avec un formulaire conforme</td></tr>
<tr><td>Entretenir la relation</td><td>Rédiger avec l'IA une séquence d'e-mails de bienvenue et de suivi</td></tr>
<tr><td>Prospecter sans être intrusif</td><td>Pratiquer la vente sociale sur LinkedIn avec des messages personnalisés</td></tr>
<tr><td>Qualifier et suivre</td><td>Classer les prospects avec des critères simples, tenir un petit CRM</td></tr>
<tr><td>Respecter les algorithmes et les règles</td><td>Adapter liens, formats et publicités aux spécificités de chaque réseau</td></tr>
<tr><td>Conclure</td><td>Faire passer un prospect qualifié au rendez-vous, puis à la vente</td></tr>
</table>
<h3>Le vocabulaire de base</h3>
<p>Quelques mots reviennent dans tout le chapitre. Les termes anglais sont expliqués une fois, puis employés tels quels, car vous les retrouverez dans les outils.</p>
<ul>
<li><strong>Audience</strong> : l'ensemble des personnes qui voient vos contenus, abonnées ou non.</li>
<li><strong>Communauté</strong> : la partie de l'audience qui interagit avec vous (commentaires, messages, partages, participation).</li>
<li><strong>Contact</strong> (ou <em>lead</em>, mot anglais très employé) : une personne identifiée, dont vous possédez au moins un moyen de la recontacter, avec son accord (adresse e-mail, téléphone, message reçu).</li>
<li><strong>Prospect qualifié</strong> : un contact dont vous savez qu'il a un besoin réel, qu'il peut acheter et qu'il est prêt à en parler.</li>
<li><strong>Conversion</strong> : le passage d'une étape à la suivante (un abonné qui télécharge un guide, un contact qui prend rendez-vous, un rendez-vous qui devient une commande).</li>
<li><strong>Taux de conversion</strong> : le nombre de personnes qui passent à l'étape suivante, divisé par le nombre de personnes présentes à l'étape précédente.</li>
<li><strong>CTA</strong> (<em>call to action</em>, appel à l'action) : la phrase ou le bouton qui indique clairement quoi faire maintenant.</li>
<li><strong>Lead magnet</strong> (aimant à prospects) et <strong>landing page</strong> (page de capture, page d'atterrissage) : détaillés aux sections 5.3 et 5.4.</li>
</ul>
<h3>L'entonnoir : une image utile, à condition de ne pas la prendre à la lettre</h3>
<p>On représente souvent l'acquisition comme un entonnoir (en anglais <em>funnel</em>) : beaucoup de personnes en haut, de moins en moins à chaque étape, quelques clients en bas. Le Module 2 a présenté une version en quatre temps (attirer, engager, convertir, fidéliser). Pour l'acquisition, on détaille l'étape « convertir » en plusieurs marches, car c'est là que se perdent la plupart des personnes intéressées.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Étape</th><th>État d'esprit de la personne</th><th>Ce que vous lui proposez</th><th>Exemple Vélos Brindille</th></tr>
<tr><td>1. Découverte</td><td>« Je ne vous connais pas. »</td><td>Contenus utiles, visibles par des non-abonnés</td><td>Vidéo courte « 3 bruits de vélo à ne pas ignorer »</td></tr>
<tr><td>2. Intérêt</td><td>« Ce que vous dites me concerne. »</td><td>Contenus approfondis, réponses aux commentaires</td><td>Carrousel « Freins, chaîne, pneus : que vérifier chaque mois ? »</td></tr>
<tr><td>3. Contact</td><td>« J'accepte de vous laisser mon adresse. »</td><td>Aimant à prospects, page de capture, formulaire</td><td>Guide gratuit « Le contrôle de 10 minutes avant de rouler en hiver »</td></tr>
<tr><td>4. Considération</td><td>« Je compare, j'hésite. »</td><td>Séquence d'e-mails, preuves, réponses aux objections</td><td>E-mails : avis clients, coulisses de l'atelier, tarifs clairs</td></tr>
<tr><td>5. Décision</td><td>« Je veux en parler ou réserver. »</td><td>Rendez-vous, devis, réservation en ligne</td><td>Lien de réservation d'entretien, appel découverte pour les entreprises</td></tr>
<tr><td>6. Fidélisation et recommandation</td><td>« Je reviens et j'en parle. »</td><td>Suivi après achat, avis, parrainage</td><td>Rappel d'entretien à six mois, demande d'avis Google</td></tr>
</table>
<p>Trois réserves sont importantes. D'abord, les gens ne suivent pas l'ordre : un voisin de l'atelier peut passer directement de la découverte à la décision parce que son frein lâche. Ensuite, une même personne peut revenir plusieurs fois à une étape antérieure. Enfin, l'entonnoir n'est pas une machine : il décrit des comportements, il ne les garantit pas. Son intérêt est pratique : <strong>chaque contenu doit avoir une étape cible et une seule action attendue</strong>.</p>
<h3>Cartographier le parcours avec l'IA</h3>
<p>Le parcours client (en anglais <em>customer journey</em>) décrit concrètement ce que vit votre client idéal, le persona construit au Module 1 : où il vous rencontre, ce qu'il cherche, ce qui le freine, ce qui le décide. Un assistant d'IA générative (de type agent conversationnel généraliste) est efficace pour produire un premier jet que vous corrigerez ensuite avec votre connaissance du terrain.</p>
<p><strong>Prompt type</strong> (selon la méthode vue au Module 2 : rôle, contexte, tâche, contraintes, format) :</p>
<p><em>« Tu es consultant en marketing pour un petit commerce de proximité. Contexte : atelier de réparation et de vente de vélos d'occasion à Montreuil (93), deux salariés, présent sur Instagram, Facebook, Google Business Profile, une page LinkedIn et un petit site vitrine. Deux cibles : (1) particuliers qui vont au travail à vélo, 25-45 ans ; (2) petites entreprises voisines dont les salariés viennent à vélo. Tâche : décris le parcours de chaque cible, de la première rencontre avec l'atelier jusqu'au deuxième achat. Pour chaque étape, indique : la question que se pose la personne, le canal le plus probable, le principal frein, un contenu qui lève ce frein et l'action attendue. Contraintes : pas de jargon, pas de chiffres inventés, budget publicitaire très faible. Format : un tableau par cible. »</em></p>
<p>Ce que vous devez vérifier dans la réponse :</p>
<ul>
<li><strong>Les canaux</strong> : l'IA ne connaît pas vos statistiques. Elle peut placer LinkedIn au centre du parcours des particuliers alors que vos clients vous trouvent surtout par la fiche Google. Corrigez avec vos données réelles (Module 1).</li>
<li><strong>Les freins</strong> : ils doivent correspondre à ce que vous entendez au comptoir. Chez Vélos Brindille, Karim BENALI entend surtout « je n'ai pas le temps de laisser mon vélo trois jours » et « je ne sais pas combien ça va coûter ». Ce sont ces deux freins qui méritent des contenus.</li>
<li><strong>Les promesses</strong> : supprimez toute formule du type « doublez vos ventes ». Aucun parcours ne garantit un résultat.</li>
</ul>
<h3>Le fil rouge : la situation de départ de Vélos Brindille</h3>
<p><em>Entreprise et personnes fictives.</em> Karim BENALI dirige Vélos Brindille, atelier de réparation et de vente de vélos d'occasion à Montreuil, avec deux salariés. À l'issue du Module 4, il publie trois fois par semaine sur Instagram, deux fois sur Facebook, une fois sur sa page LinkedIn et il met à jour sa fiche Google Business Profile chaque semaine. Sa communauté réagit bien aux vidéos « avant / après » et aux conseils d'entretien. Mais il constate trois problèmes :</p>
<ul>
<li>les personnes qui commentent ne réservent pas forcément d'entretien : il ne sait pas qui elles sont ;</li>
<li>il n'a aucune liste de contacts en dehors des réseaux, donc il dépend entièrement des algorithmes ;</li>
<li>son projet d'abonnement « entretien annuel » pour les entreprises voisines n'a encore aucun client, faute de savoir à qui s'adresser et comment.</li>
</ul>
<p>Son objectif pour les trois prochains mois, formulé de façon mesurable comme au Module 1 : constituer une liste de contacts consentants, augmenter les réservations d'entretien et signer ses premiers contrats « entretien annuel ». Les sections suivantes construisent, pas à pas, le dispositif qui répond à cet objectif.</p>
<h3>Pourquoi une liste de contacts vaut plus qu'un abonné</h3>
<p>Un abonné sur un réseau social ne vous appartient pas : la plateforme décide si votre publication lui sera montrée, et cette décision change avec chaque évolution de l'algorithme. Une adresse e-mail obtenue avec l'accord de la personne, en revanche, vous permet de la recontacter directement, au moment choisi, dans le respect des règles. C'est pourquoi la stratégie d'acquisition consiste souvent à <strong>faire passer une partie de la communauté d'un espace loué (le réseau) vers un espace maîtrisé (votre liste, votre site, votre agenda de rendez-vous)</strong>. Les réseaux restent essentiels pour être découvert ; ils ne doivent simplement pas être le seul lien avec vos clients.</p>`,
  },
  {
    title: "5.2 – Les spécificités algorithmiques des réseaux au service de l'acquisition",
    content: `<h3>Ce qu'on sait, ce qu'on ne sait pas</h3>
<p>Un algorithme de recommandation trie les contenus pour montrer à chaque utilisateur ce qui a le plus de chances de le retenir sur la plateforme. Les règles détaillées ne sont pas publiées, elles diffèrent d'un réseau à l'autre et elles évoluent souvent. Le Module 2 a présenté les signaux généraux : engagement, rétention, régularité, pertinence. Pour l'acquisition, une question devient centrale : <strong>que se passe-t-il quand vous invitez les gens à quitter la plateforme</strong> pour aller sur votre page de capture ou votre agenda ?</p>
<p>Le règlement européen sur les services numériques, le DSA (règlement (UE) 2022/2065), oblige les plateformes à expliquer dans leurs conditions les principaux paramètres de leurs systèmes de recommandation, et les très grandes plateformes à proposer au moins une option de fil non fondée sur le profilage. Ces explications restent générales. Les observations ci-dessous sont donc des <strong>tendances couramment constatées par les professionnels</strong>, à vérifier sur vos propres statistiques, et non des règles garanties.</p>
<h3>Le problème des liens externes</h3>
<p>Une plateforme gagne de l'argent quand les utilisateurs restent chez elle. Un lien qui les fait sortir va contre cet intérêt. Selon les réseaux, cela se traduit par des liens non cliquables, ou par une diffusion souvent plus faible des publications qui en contiennent. D'où une règle pratique : <strong>séparez le contenu qui attire du lien qui convertit</strong>. Le contenu apporte de la valeur sur la plateforme ; le lien est placé à l'endroit prévu par le réseau, ou demandé par la personne elle-même.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Réseau</th><th>Où placer le lien</th><th>Formats souvent favorisés</th><th>Usage pour l'acquisition</th></tr>
<tr><td>Instagram</td><td>Liens non cliquables dans les légendes de publications : lien dans la biographie (une page de liens ou directement la page de capture), autocollant lien dans les stories, bouton de contact du profil professionnel</td><td>Vidéos courtes verticales (reels), carrousels, stories interactives</td><td>Contenu utile en reel, CTA « lien dans la bio » ou « écrivez GUIDE en message privé »</td></tr>
<tr><td>Facebook</td><td>Lien possible dans la publication ; portée souvent plus faible qu'un contenu natif. Bouton d'action de la page (réserver, envoyer un message)</td><td>Vidéos, publications qui suscitent des commentaires, groupes locaux</td><td>Groupes de quartier (selon leurs règles), événements, bouton « Réserver »</td></tr>
<tr><td>LinkedIn</td><td>Lien externe dans le texte souvent associé à une portée plus faible : beaucoup de professionnels le placent dans le premier commentaire ou l'envoient sur demande</td><td>Posts texte avec une accroche forte, documents en carrousel (PDF), vidéos courtes, sondages</td><td>Vente sociale (section 5.7), offre B2B, prise de rendez-vous par message</td></tr>
<tr><td>TikTok</td><td>Lien dans la biographie selon le type de compte et les conditions de la plateforme</td><td>Vidéos verticales avec accroche dans les premières secondes, formats pédagogiques</td><td>Notoriété auprès d'un public plus jeune ; renvoi vers le profil puis la bio</td></tr>
<tr><td>Google Business Profile</td><td>Bouton d'action (site, appel, réservation), lien dans les posts de la fiche</td><td>Photos récentes, posts « offre » ou « nouveauté », réponses aux avis</td><td>Point d'entrée des recherches locales (« réparation vélo Montreuil ») : la conversion y est directe</td></tr>
</table>
<p><strong>Attention</strong> : ces fonctionnalités changent. Avant de construire votre dispositif, vérifiez dans l'aide officielle de chaque plateforme ce qui est disponible pour votre type de compte.</p>
<h3>Des techniques pour contourner sans tricher</h3>
<ul>
<li><strong>Le mot-clé en commentaire ou en message</strong> : « Écrivez FREINS en commentaire, je vous envoie le guide en message privé. » La personne manifeste son intérêt, le commentaire est un signal d'engagement, et l'envoi du lien se fait en privé. Restez honnête : envoyez réellement le guide, rapidement, et ne transformez pas chaque publication en concours de commentaires, ce que les plateformes peuvent considérer comme une manipulation de l'engagement.</li>
<li><strong>Le lien en premier commentaire</strong> (surtout sur LinkedIn) : vous l'annoncez dans le texte (« le guide est en commentaire »). Son effet sur la portée n'est pas garanti ; testez avec et sans.</li>
<li><strong>La biographie travaillée</strong> : une phrase qui dit ce que vous faites, pour qui, et un CTA unique. Exemple : « Atelier vélo à Montreuil · Réparation en 48 h · Guide hiver gratuit ↓ ».</li>
<li><strong>Le contenu autonome</strong> : la publication doit avoir de la valeur même si la personne ne clique pas. C'est ce qui lui donne de la portée, et c'est ce qui crée l'envie d'aller plus loin.</li>
</ul>
<p><strong>Ce qui est interdit ou risqué</strong> : acheter des abonnés ou des interactions, utiliser des groupes d'engagement automatisés, publier des avis fictifs ou dissimuler une publicité (les pratiques commerciales trompeuses sont interdites par le Code de la consommation, et la loi n° 2023-451 du 9 juin 2023 encadre l'influence commerciale, avec obligation de mention claire « publicité » ou « collaboration commerciale »). Outre le risque juridique, les plateformes peuvent réduire la diffusion du compte, voire le suspendre.</p>
<h3>Adapter le format à l'étape du parcours</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Étape</th><th>Format adapté</th><th>Exemple Vélos Brindille</th></tr>
<tr><td>Découverte</td><td>Vidéo courte, accroche immédiate, sans lien</td><td>Reel de 20 secondes : « Ce grincement ? Ce sont vos plaquettes. »</td></tr>
<tr><td>Intérêt</td><td>Carrousel, post pédagogique, live questions-réponses</td><td>Carrousel « Les 5 points du contrôle hiver »</td></tr>
<tr><td>Contact</td><td>Story avec autocollant lien, post avec mot-clé, bio</td><td>Story « Guide hiver gratuit » avec lien vers la page de capture</td></tr>
<tr><td>Considération</td><td>Témoignage, coulisses, comparatif honnête</td><td>Vidéo d'un client : « Mon vélo rendu en 48 h »</td></tr>
<tr><td>Décision</td><td>Message direct, bouton de réservation, appel</td><td>Bouton « Réserver » de la fiche Google, lien d'agenda</td></tr>
</table>
<h3>Utiliser l'IA pour adapter un même contenu à chaque réseau</h3>
<p>Le Module 4 a montré comment recycler un contenu. Pour l'acquisition, la déclinaison doit aussi adapter <strong>le placement du lien et le CTA</strong>.</p>
<p><em>« Voici le texte d'un conseil d'entretien de vélo [coller le texte]. Décline-le pour quatre supports : (1) légende de reel Instagram, CTA vers le lien de la bio ; (2) post LinkedIn destiné aux responsables d'entreprises voisines, sans lien dans le texte, CTA en question ouverte ; (3) post Google Business Profile avec bouton de réservation ; (4) post Facebook pour un groupe de quartier, ton conversationnel, sans promotion directe. Indique pour chacun la longueur, la place du lien et le CTA. Ne promets aucun délai ni prix. »</em></p>
<p>Relisez chaque version : l'IA a tendance à ajouter des émoticônes en série, des hashtags génériques et des superlatifs (« le meilleur atelier »). Ces formules affaiblissent la crédibilité et peuvent, s'il s'agit d'affirmations invérifiables, constituer une allégation trompeuse.</p>
<h3>Mesurer l'effet des choix algorithmiques</h3>
<p>Pour savoir si vos ajustements fonctionnent, suivez quelques indicateurs simples, approfondis au Module 6 : la <strong>portée</strong> (nombre de comptes touchés), le <strong>taux d'engagement</strong>, les <strong>clics sur le lien</strong> (statistiques du profil ou lien paramétré avec des balises de suivi), les <strong>messages reçus</strong> et, surtout, les <strong>contacts obtenus</strong>. Une publication très vue qui ne produit aucun contact n'est pas un échec : elle a servi l'étape « découverte ». Évaluez chaque contenu au regard de l'étape qu'il vise.</p>`,
  },
  {
    title: "5.3 – Concevoir un aimant à prospects avec l'IA",
    content: `<h3>Définition et principe</h3>
<p>Un aimant à prospects (<em>lead magnet</em>) est une ressource gratuite, réellement utile, proposée en échange d'un moyen de contact, le plus souvent une adresse e-mail. L'échange doit être perçu comme équitable : la personne donne une information personnelle et un peu d'attention ; elle doit recevoir quelque chose qui lui fait gagner du temps, de l'argent ou de la tranquillité.</p>
<p>Un bon aimant à prospects remplit quatre conditions :</p>
<ol>
<li><strong>Il répond à un problème précis</strong> de votre persona, pas à un sujet général. « Tout savoir sur le vélo » ne fonctionne pas ; « Le contrôle de 10 minutes avant de rouler en hiver » fonctionne mieux.</li>
<li><strong>Il est consommable rapidement</strong> : une fiche, une liste de contrôle, un modèle, une courte vidéo, un mini-cours en trois e-mails. Personne ne lit un livre blanc de 40 pages reçu d'un atelier de quartier.</li>
<li><strong>Il démontre votre savoir-faire</strong> : après l'avoir utilisé, la personne doit penser « ils savent de quoi ils parlent ».</li>
<li><strong>Il mène naturellement à votre offre</strong> : le guide d'entretien hivernal rappelle, sans insister, que certains contrôles demandent un professionnel.</li>
</ol>
<h3>Les formats possibles</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Format</th><th>Avantage</th><th>Limite</th><th>Exemple</th></tr>
<tr><td>Liste de contrôle (une page)</td><td>Rapide à produire et à utiliser</td><td>Peu différenciante si elle est trop générique</td><td>Vélos Brindille : « Contrôle hiver en 10 points »</td></tr>
<tr><td>Guide court (5 à 10 pages)</td><td>Montre l'expertise</td><td>Demande du temps de lecture</td><td>Cabinet Orée : « Les 7 dates fiscales à ne pas manquer quand on crée son entreprise »</td></tr>
<tr><td>Modèle ou outil</td><td>Utilité immédiate, fort taux de téléchargement</td><td>Doit être maintenu à jour</td><td>Cabinet Orée : tableau de suivi de trésorerie</td></tr>
<tr><td>Mini-cours par e-mail</td><td>Crée une habitude de lecture</td><td>Exige une séquence bien rédigée</td><td>Studio Kaïa : « 5 jours pour reprendre le sport en douceur »</td></tr>
<tr><td>Diagnostic ou quiz</td><td>Personnalisé, engageant</td><td>Plus technique à mettre en place</td><td>Vélos Brindille : « Votre vélo est-il prêt pour l'hiver ? » en 8 questions</td></tr>
<tr><td>Offre d'essai ou bon de réduction</td><td>Directement lié à l'achat</td><td>Attire aussi des chasseurs de bonnes affaires</td><td>Atelier Lumen : séance découverte du tour</td></tr>
<tr><td>Atelier en ligne ou en boutique</td><td>Contact humain, forte confiance</td><td>Mobilise du temps</td><td>Vélos Brindille : atelier « réparer une crevaison » le samedi matin</td></tr>
</table>
<p><em>Les exemples Cabinet Orée, Studio Kaïa et Atelier Lumen sont fictifs.</em></p>
<h3>Trouver le bon sujet : partir de ce que la communauté demande déjà</h3>
<p>Le meilleur sujet d'aimant est souvent sous vos yeux : les questions répétées en commentaire, en message, au comptoir. Vous pouvez demander à l'IA de les regrouper, à condition de <strong>retirer les noms, pseudonymes et toute donnée personnelle</strong> avant de coller le texte dans l'outil (voir Module 3).</p>
<p><em>« Voici 40 questions posées par nos clients et abonnés ces trois derniers mois, anonymisées [coller la liste]. Regroupe-les en 5 thèmes. Pour chaque thème, indique combien de questions s'y rattachent, le problème sous-jacent et une idée d'aimant à prospects qui y répondrait, avec son format et son titre. Classe les idées de la plus utile à la moins utile pour un cycliste urbain qui va au travail à vélo. »</em></p>
<p>Chez Vélos Brindille, le regroupement fait ressortir trois thèmes : l'entretien en hiver (pluie, sel, éclairage), le choix d'un vélo d'occasion fiable, et les questions sur le vélo à assistance électrique. Karim choisit le premier pour l'automne, parce qu'il correspond au pic de demandes de l'atelier, et garde le deuxième pour le printemps.</p>
<h3>Produire l'aimant avec l'IA, étape par étape</h3>
<ol>
<li><strong>Le plan</strong> : <em>« Propose le plan d'une liste de contrôle d'une page intitulée "Le contrôle de 10 minutes avant de rouler en hiver", pour des cyclistes urbains non mécaniciens. 10 points maximum, chacun avec : quoi regarder, signe d'alerte, ce que l'on peut faire soi-même, quand consulter un atelier. Ton simple, vouvoiement. »</em></li>
<li><strong>La vérification technique</strong> : c'est vous l'expert. Karim relit chaque point : l'IA a écrit qu'il fallait « graisser les patins de frein », ce qui est dangereux. Il corrige. Toute erreur dans un aimant à prospects détruit la confiance que vous cherchiez à créer et peut engager votre responsabilité.</li>
<li><strong>La rédaction finale</strong> : reformulez avec vos mots et vos exemples du quotidien (« la semaine dernière, un client est arrivé avec… »). C'est ce qui distingue votre guide de ceux que d'autres ont générés avec le même outil.</li>
<li><strong>La mise en page</strong> : un outil de conception graphique en ligne (de type éditeur de visuels avec modèles) suffit. Votre logo, vos couleurs, une illustration ou une photo de l'atelier. Si vous générez une image avec l'IA, respectez les règles du Module 3 (droits, mention, pas de personne réelle reconnaissable sans accord).</li>
<li><strong>Le CTA final</strong> : une phrase en bas de page qui mène à l'étape suivante. « Un doute sur vos freins ? Réservez un contrôle à l'atelier : lien ou QR code. »</li>
<li><strong>La mention de transparence</strong> : si une part substantielle du contenu a été générée par l'IA, une mention simple (« document rédigé avec l'aide d'un outil d'IA et vérifié par notre équipe ») s'inscrit dans la démarche de transparence étudiée au Module 3.</li>
</ol>
<h3>Le titre et la promesse</h3>
<p>Le titre fait l'essentiel du travail de conversion. Il doit dire clairement le bénéfice, pour qui, et l'effort demandé. Demandez à l'IA dix variantes, puis gardez celles qui sont précises et honnêtes.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Titre faible</th><th>Pourquoi</th><th>Titre plus efficace</th></tr>
<tr><td>Guide de l'entretien vélo</td><td>Vague, sans bénéfice</td><td>Le contrôle de 10 minutes avant de rouler en hiver</td></tr>
<tr><td>Le secret pour ne plus jamais crever</td><td>Promesse impossible, donc trompeuse</td><td>Crevaisons : 5 réflexes pour en avoir beaucoup moins</td></tr>
<tr><td>Notre catalogue</td><td>Ce n'est pas un cadeau, c'est une publicité</td><td>Vélo d'occasion : la liste des 12 points à vérifier avant d'acheter</td></tr>
</table>
<h3>Le cas particulier de l'offre B2B</h3>
<p>Pour la cible « entreprises voisines », l'aimant change de nature. Un responsable de PME (petite et moyenne entreprise) ou un gérant de commerce ne veut pas apprendre à régler ses freins ; il veut savoir si un service d'entretien pour ses salariés vaut la peine. L'aimant B2B (<em>business to business</em>, d'entreprise à entreprise) de Vélos Brindille est donc une fiche de deux pages : « Vélo et salariés : 6 questions à se poser avant de proposer un service d'entretien », qui aborde la sécurité des trajets, l'organisation pratique (passage de l'atelier sur site ou dépôt), et renvoie vers les dispositifs publics existants en invitant à vérifier leurs conditions à jour auprès des sources officielles (par exemple le forfait mobilités durables), sans calcul promis. Le CTA final propose un échange de 15 minutes.</p>
<h3>Erreurs fréquentes</h3>
<ul>
<li>Produire un aimant pour soi (ce que l'on aime expliquer) plutôt que pour le persona (ce qu'il cherche).</li>
<li>Laisser l'IA écrire seule, sans vérification d'expert : erreurs techniques, ton impersonnel, ressemblance avec les guides des concurrents.</li>
<li>Demander trop d'informations en échange : un guide d'une page ne justifie pas un numéro de téléphone, une adresse postale et une date de naissance (principe de minimisation, voir section 5.5).</li>
<li>Oublier l'étape suivante : un guide téléchargé sans e-mail de suivi ni CTA est un contact perdu.</li>
</ul>`,
  },
  {
    title: "5.4 – La page de capture (landing page) : structure, rédaction et test",
    content: `<h3>À quoi sert une page de capture</h3>
<p>Une page de capture (<em>landing page</em>, page d'atterrissage) est une page web conçue pour <strong>une seule offre et une seule action</strong>. Contrairement à la page d'accueil d'un site, qui présente tout et propose de nombreux liens, elle retire les distractions : pas de menu complet, pas de lien vers le blog, un seul bouton. C'est la destination du lien placé dans la biographie Instagram, dans la story, dans l'e-mail ou dans la publicité.</p>
<p>Il n'est pas nécessaire d'être développeur. Plusieurs familles d'outils permettent de la créer :</p>
<ul>
<li>les <strong>créateurs de sites</strong> sans code (de type constructeur de sites par glisser-déposer), avec une page dédiée ;</li>
<li>les <strong>outils d'e-mailing</strong> (de type plateforme d'envoi de lettres d'information), qui proposent souvent des pages de capture reliées directement à la liste de contacts ;</li>
<li>les <strong>formulaires en ligne</strong> (de type générateur de formulaires), pour une première version très simple ;</li>
<li>les <strong>agendas de réservation en ligne</strong>, quand l'action attendue est un rendez-vous.</li>
</ul>
<p>Avant de choisir, vérifiez trois points : l'outil héberge-t-il les données dans l'Union européenne ou offre-t-il des garanties de transfert conformes (Module 3) ? Propose-t-il un contrat de sous-traitance des données ? La page s'affiche-t-elle correctement sur téléphone, puisque la plupart des visiteurs venant des réseaux sociaux arrivent depuis un mobile ?</p>
<h3>La structure d'une page de capture efficace</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Bloc</th><th>Rôle</th><th>Exemple Vélos Brindille</th></tr>
<tr><td>1. Titre</td><td>Le bénéfice, en une phrase, cohérent avec le lien d'origine</td><td>« Le contrôle de 10 minutes avant de rouler en hiver »</td></tr>
<tr><td>2. Sous-titre</td><td>Pour qui, et ce qu'on reçoit</td><td>« Une liste de contrôle gratuite d'une page, pensée pour les cyclistes qui vont au travail à vélo »</td></tr>
<tr><td>3. Visuel</td><td>Montrer la ressource ou le résultat</td><td>Aperçu de la fiche, photo réelle de l'atelier</td></tr>
<tr><td>4. Bénéfices</td><td>3 à 5 puces concrètes</td><td>« Repérer une usure de freins avant qu'elle devienne dangereuse »…</td></tr>
<tr><td>5. Preuve</td><td>Rassurer : avis réels, expérience, chiffres vérifiables</td><td>Un avis Google réel, cité avec l'accord du client ; « atelier ouvert à Montreuil depuis… »</td></tr>
<tr><td>6. Formulaire</td><td>Collecter le strict nécessaire</td><td>Prénom, adresse e-mail, case de consentement</td></tr>
<tr><td>7. Bouton (CTA)</td><td>Verbe d'action + bénéfice</td><td>« Recevoir ma liste de contrôle »</td></tr>
<tr><td>8. Mentions</td><td>Information sur les données, lien vers la politique de confidentialité, mentions légales</td><td>Voir section 5.5</td></tr>
</table>
<h3>La règle de cohérence du message</h3>
<p>La personne qui clique sur « guide hiver gratuit » dans une story doit retrouver, dès la première seconde, le même titre, la même image et la même promesse. Si elle arrive sur la page d'accueil du site ou sur une page qui parle d'autre chose, elle repart. On parle de cohérence du message entre la source et la page. Concrètement : une page par offre, et un titre de page qui reprend les mots exacts du CTA d'origine.</p>
<h3>Rédiger la page avec l'IA</h3>
<p><em>« Tu es rédacteur web spécialisé en commerce de proximité. Rédige le texte d'une page de capture pour la liste de contrôle gratuite "Le contrôle de 10 minutes avant de rouler en hiver" de Vélos Brindille, atelier de réparation de vélos à Montreuil. Public : cyclistes urbains de 25 à 45 ans, peu de temps, peu de connaissances mécaniques. Structure : titre, sous-titre, 4 bénéfices en puces, un emplacement pour un avis client (je fournirai l'avis réel), texte du bouton. Contraintes : vouvoiement, phrases courtes, aucune promesse de sécurité absolue ni de résultat chiffré, pas de superlatif. Propose deux versions : une sobre et une plus chaleureuse. »</em></p>
<p>Points de vigilance à la relecture :</p>
<ul>
<li><strong>Les preuves inventées</strong> : l'IA peut écrire « plus de 2 000 clients satisfaits » ou un faux témoignage. Supprimez-les. Publier un avis fictif ou un chiffre inventé constitue une pratique commerciale trompeuse.</li>
<li><strong>Les promesses de sécurité</strong> : « roulez en toute sécurité » est une affirmation que vous ne pouvez pas garantir. Préférez « repérez les signes d'usure ».</li>
<li><strong>La longueur</strong> : sur mobile, le formulaire doit être visible rapidement. Pour une ressource gratuite, une page courte suffit ; pour une offre engageante (contrat annuel B2B), une page plus longue, qui répond aux objections, est justifiée.</li>
</ul>
<h3>Le bouton et le texte du CTA</h3>
<p>Le texte du bouton influence le passage à l'action. Quelques principes : un verbe à l'infinitif ou à la première personne, un bénéfice, pas de mot inquiétant. « Envoyer » ou « Soumettre » sont neutres et peu engageants ; « Recevoir ma liste de contrôle » dit ce qui va se passer. Pour une prise de rendez-vous : « Choisir mon créneau » plutôt que « Valider ».</p>
<h3>La page de remerciement : une étape souvent oubliée</h3>
<p>Après l'envoi du formulaire, la personne arrive sur une page de remerciement. C'est un moment d'attention maximale : elle vient d'accepter de vous faire confiance. Cette page doit :</p>
<ul>
<li>confirmer ce qui va se passer (« Votre liste arrive dans votre boîte e-mail dans quelques minutes ; pensez à vérifier les courriers indésirables ») ;</li>
<li>proposer <strong>une seule</strong> action suivante, légère : « Votre vélo a déjà un souci ? Réservez un contrôle » ou « Suivez nos conseils sur Instagram » ;</li>
<li>ne pas surcharger : pas de vente agressive.</li>
</ul>
<h3>Tester et améliorer</h3>
<p>Une page de capture se juge à son <strong>taux de conversion</strong> : nombre de formulaires envoyés divisé par le nombre de visiteurs. Il n'existe pas de taux « normal » universel : il dépend de la source du trafic, de l'offre et du public. Comparez-vous à vous-même dans le temps. Pour améliorer, changez <strong>un seul élément à la fois</strong> (titre, visuel, texte du bouton, nombre de champs) et comparez sur une période suffisante. C'est le principe du test A/B, approfondi au Module 6. Avec un petit trafic, les écarts observés peuvent être dus au hasard : restez prudent dans vos conclusions et privilégiez les changements importants (un nouveau titre) plutôt que des détails (une couleur de bouton).</p>
<h3>La page B2B de Vélos Brindille</h3>
<p>Pour l'offre « entretien annuel » destinée aux entreprises, Karim crée une seconde page, distincte. Son action attendue n'est pas un téléchargement mais un <strong>appel découverte de 15 minutes</strong>. Structure : titre centré sur le problème de l'employeur (« Des salariés à vélo, des vélos entretenus, sans gestion de votre côté »), explication du fonctionnement en trois étapes, ce qui est inclus, réponses aux questions fréquentes (fréquence des passages, que se passe-t-il en cas de panne, contrat et résiliation), preuve (premières références dès qu'elles existent, avec accord), puis un agenda de réservation intégré. Les tarifs, s'ils dépendent du nombre de vélos, sont présentés sous forme de fourchette ou sur devis, de façon claire et sans prix d'appel trompeur.</p>`,
  },
];
