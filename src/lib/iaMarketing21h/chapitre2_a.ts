import type { CourseChapter } from "../courseContent";

/** Support RS7439 IA & marketing de contenus – 21 h : sections 2.1 à 2.4. */
export const SECTIONS_2_A: CourseChapter["sections"] = [
  {
    title: "2.1 – Objectifs du module 2, déroulé de l'après-midi et ligne éditoriale",
    content: `<h3>Ce que vous saurez faire à la fin de ce chapitre</h3>
<p>Le module 2 correspond à la deuxième compétence attestée par la certification RS7439 :</p>
<p><strong>C2 – Produire des contenus digitaux engageants (texte, visuel, vidéo) et inclusifs à l'aide d'outils d'IA en respectant les règles éthiques et les algorithmes des plateformes sociales afin de développer sa visibilité en ligne.</strong></p>
<p>Ce matin, au module 1, vous avez analysé votre environnement, défini votre persona, vos objectifs et vos réseaux prioritaires. Cet après-midi, vous passez à la production. À l'issue des 3 h 30 de ce module, vous serez capable de :</p>
<ul>
<li>choisir le <strong>format adapté</strong> à chaque plateforme (post, carrousel, vidéo verticale, article, fiche d'établissement, newsletter) ;</li>
<li>expliquer, avec des mots simples, <strong>comment un algorithme de recommandation</strong> décide de montrer ou non un contenu, et en tirer des règles de production ;</li>
<li>rédiger un <strong>prompt structuré</strong> (rôle, contexte, tâche, format, ton, exemples) et l'améliorer par <strong>itérations</strong> successives ;</li>
<li>appliquer les grandes méthodes de <strong>copywriting</strong> (AIDA, PAS), écrire des accroches et des appels à l'action efficaces ;</li>
<li>produire un <strong>visuel</strong> et une <strong>vidéo courte</strong> cohérents avec votre identité de marque, en connaissant les limites des outils ;</li>
<li>rendre vos contenus <strong>accessibles et inclusifs</strong> : texte alternatif, sous-titres, contrastes, langage non discriminant, écriture inclusive raisonnée, version facile à lire ;</li>
<li>organiser une <strong>relecture humaine</strong> systématique, repérer les biais, et <strong>signaler les contenus générés</strong> quand c'est nécessaire.</li>
</ul>
<h3>Le déroulé de l'après-midi (jour 1, 13h30 – 17h00)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Horaire</th><th>Séquence</th><th>Méthode</th></tr>
<tr><td>13h30 – 13h50</td><td>Retour sur le matin : persona, objectifs, réseaux prioritaires. Ligne éditoriale de Vélos Brindille.</td><td>Échange en classe virtuelle</td></tr>
<tr><td>13h50 – 14h25</td><td>Formats par plateforme et fonctionnement des algorithmes</td><td>Apport, exemples commentés à l'écran</td></tr>
<tr><td>14h25 – 15h10</td><td>Rédaction assistée : méthode de prompt, itérations, copywriting (AIDA, PAS, accroches, CTA)</td><td>Démonstration puis exercice individuel</td></tr>
<tr><td>15h10 – 15h20</td><td>Pause</td><td></td></tr>
<tr><td>15h20 – 16h05</td><td>Visuels générés et vidéo courte : charte, prompt d'image, script, sous-titres, montage assisté</td><td>Démonstration et atelier en sous-groupes</td></tr>
<tr><td>16h05 – 16h35</td><td>Accessibilité, inclusivité, relecture humaine, biais, mention des contenus générés</td><td>Audit croisé avec grille</td></tr>
<tr><td>16h35 – 17h00</td><td>Quiz corrigé, lancement du cas pratique, auto-évaluation</td><td>Évaluation formative</td></tr>
</table>
<p>Le formateur partage son écran pour toutes les démonstrations. Vous travaillez avec l'assistant conversationnel de votre choix ; aucun compte payant n'est exigé. Lorsque vous testez un outil, <strong>ne saisissez jamais de données personnelles de clients</strong> : nous y reviendrons au module 3.</p>
<h3>Avant de produire : la ligne éditoriale</h3>
<p>Demander un post à une IA sans lui donner de cadre, c'est obtenir un texte correct mais interchangeable, qui pourrait être signé par n'importe quel atelier de France. La <strong>ligne éditoriale</strong> est ce cadre. Elle répond à cinq questions :</p>
<ol>
<li><strong>Qui sommes-nous ?</strong> Le positionnement, en une phrase.</li>
<li><strong>À qui parlons-nous ?</strong> Le ou les personas définis au module 1.</li>
<li><strong>Comment parlons-nous ?</strong> Le ton, le vocabulaire, le tutoiement ou le vouvoiement, les mots à employer et les mots à bannir.</li>
<li><strong>De quoi parlons-nous ?</strong> Trois à cinq thèmes piliers, c'est-à-dire de grandes familles de sujets qui reviennent régulièrement.</li>
<li><strong>De quoi ne parlons-nous pas ?</strong> Les limites : polémiques, dénigrement des concurrents, photos de clients sans accord écrit, promesses impossibles.</li>
</ol>
<h4>Le fil rouge : la fiche de marque de Vélos Brindille</h4>
<p>Karim BENALI a fondé Vélos Brindille, atelier de réparation et de vente de vélos d'occasion à Montreuil (93). Il travaille avec deux salariés. Ses objectifs : remplir davantage le planning d'entretien et lancer un abonnement « entretien annuel » destiné aux entreprises voisines. Voici la fiche de marque qu'il a construite pendant la classe virtuelle. Elle tient sur une page et sera collée en tête de chacun de ses prompts.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Rubrique</th><th>Contenu</th></tr>
<tr><td>Positionnement</td><td>« Un atelier de quartier qui remet en selle des vélos d'occasion fiables et entretient les vélos du quotidien, avec des explications claires et sans jargon. »</td></tr>
<tr><td>Persona 1 (B2C)</td><td>Léa, 34 ans, va au travail à vélo à assistance électrique, peu bricoleuse, craint de se retrouver sans vélo plusieurs jours ; active sur Instagram et consulte les avis Google avant de choisir un commerce.</td></tr>
<tr><td>Persona 2 (B2B)</td><td>Thomas, 45 ans, responsable des services généraux d'une PME de 60 salariés à Montreuil ; cherche à encourager le vélo pour les trajets domicile-travail sans alourdir sa charge de travail ; lit LinkedIn et sa boîte de courriel professionnelle.</td></tr>
<tr><td>Ton</td><td>Chaleureux, concret, pédagogue. Vouvoiement. Un peu d'humour, jamais moqueur. Phrases courtes.</td></tr>
<tr><td>Mots à employer</td><td>« remettre en selle », « entretien », « fiable », « quartier », « on vous explique »</td></tr>
<tr><td>Mots à bannir</td><td>« révolutionnaire », « le meilleur », « incroyable », anglicismes non expliqués, termes techniques sans définition</td></tr>
<tr><td>Thèmes piliers</td><td>1. Les coulisses de l'atelier. 2. Les conseils d'entretien simples. 3. Les vélos d'occasion remis en état. 4. Le vélo au travail (offre entreprises). 5. La vie du quartier.</td></tr>
<tr><td>Limites</td><td>Pas de conseil de sécurité non vérifié, pas de comparaison dénigrante avec d'autres ateliers, pas de photo de client reconnaissable sans autorisation écrite, aucun prix inventé, pas de promesse de délai non tenue.</td></tr>
<tr><td>Identité visuelle</td><td>Vert sapin, jaune paille, blanc cassé ; photos en lumière naturelle dans l'atelier ; mains, outils, détails mécaniques.</td></tr>
</table>
<p>Cette fiche est votre <strong>contexte permanent</strong>. La plupart des assistants conversationnels permettent de l'enregistrer dans des instructions personnalisées ou dans un espace de projet ; à défaut, collez-la au début de chaque conversation. Vous constaterez dès le premier essai la différence de qualité entre un prompt « nu » et un prompt adossé à une fiche de marque.</p>
<h3>Les quatre règles de conduite du module</h3>
<ul>
<li><strong>L'IA propose, vous décidez.</strong> Rien n'est publié sans relecture humaine.</li>
<li><strong>Un fait non vérifié n'est pas publié.</strong> Les chiffres, dates, réglementations et conseils techniques sont contrôlés à la source.</li>
<li><strong>Votre matière d'abord.</strong> Anecdotes vécues, photos de l'atelier, questions réelles des clients : c'est ce qui rend un contenu original.</li>
<li><strong>Tout le monde doit pouvoir lire, voir et entendre.</strong> L'accessibilité n'est pas une option ajoutée à la fin, elle se prévoit dès le prompt.</li>
</ul>`,
  },
  {
    title: "2.2 – Les formats de contenu par plateforme",
    content: `<h3>Un message, plusieurs formats</h3>
<p>Chaque plateforme a ses usages, ses formats natifs et ses lecteurs. Le même message (par exemple « l'atelier propose une révision de printemps ») ne s'écrit pas de la même manière sur Instagram, sur LinkedIn ou sur la fiche Google de l'atelier. On parle de <strong>format natif</strong> pour désigner le format conçu par la plateforme elle-même et qu'elle met en avant : la vidéo verticale sur Instagram, le document ou le texte long sur LinkedIn, la publication courte avec photo sur une fiche d'établissement.</p>
<h3>Tableau de repères</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Plateforme</th><th>Formats principaux</th><th>Usage typique du public</th><th>Ce qui fonctionne en général</th><th>Application Vélos Brindille</th></tr>
<tr><td>Instagram</td><td>Vidéo verticale courte (Reel), carrousel d'images, photo, stories éphémères (24 h)</td><td>Découverte visuelle, inspiration, divertissement</td><td>Accroche visuelle immédiate, sous-titres, carrousels pédagogiques que l'on enregistre</td><td>Avant / après d'une remise en état, carrousel « 5 vérifications avant de rouler sous la pluie », coulisses en stories</td></tr>
<tr><td>Facebook</td><td>Publication texte et photo, vidéo, événement, groupes</td><td>Vie locale, communautés de quartier, public souvent plus âgé</td><td>Informations pratiques, événements, échanges dans les groupes locaux (en respectant leurs règles)</td><td>Annonce d'un atelier « réparer sa crevaison », horaires d'été, partage dans un groupe de quartier avec l'accord des administrateurs</td></tr>
<tr><td>LinkedIn</td><td>Publication texte, carrousel en document, article, vidéo</td><td>Vie professionnelle, décideurs, recrutement</td><td>Expertise, retours d'expérience, chiffres sourcés, ton professionnel mais humain</td><td>Retour d'expérience sur l'entretien de la flotte d'une entreprise voisine (avec son accord), présentation de l'abonnement entreprises</td></tr>
<tr><td>Fiche d'établissement (Google Business Profile)</td><td>Publications courtes avec photo, offres, événements, réponses aux avis, questions-réponses</td><td>Recherche locale « réparation vélo Montreuil », comparaison des avis</td><td>Informations exactes et à jour, photos réelles, réponses à tous les avis</td><td>Horaires, publication hebdomadaire d'une astuce, réponse personnalisée à chaque avis</td></tr>
<tr><td>Vidéo courte (TikTok, YouTube Shorts)</td><td>Vidéo verticale de quelques secondes à quelques minutes</td><td>Divertissement, tutoriels rapides, public souvent plus jeune</td><td>Rythme, première seconde forte, authenticité, tendances détournées avec pertinence</td><td>Réutilisation des Reels, « réparer une chaîne qui saute en 30 secondes »</td></tr>
<tr><td>Site et blog</td><td>Article, page de service, foire aux questions</td><td>Recherche d'information sur un moteur de recherche</td><td>Réponse précise à une question, structure claire, optimisation pour les moteurs de recherche (SEO)</td><td>Article « Comment entretenir un vélo électrique en hiver ? », page « Abonnement entretien pour les entreprises »</td></tr>
<tr><td>Newsletter</td><td>Courriel périodique</td><td>Lecteurs qui ont accepté de vous lire</td><td>Ton personnel, une information utile, un seul appel à l'action principal, lien de désinscription</td><td>Lettre mensuelle : conseil de saison, vélo d'occasion du mois, rappel de l'abonnement</td></tr>
</table>
<p>Le <strong>SEO</strong> (de l'anglais search engine optimization) désigne l'ensemble des pratiques qui aident une page à être bien classée dans les résultats d'un moteur de recherche. Nous l'abordons ici seulement pour l'article de blog ; le module 5 y reviendra pour les pages d'atterrissage.</p>
<h3>Les repères techniques qui changent peu</h3>
<ul>
<li><strong>Le vertical domine sur mobile.</strong> Pour la vidéo courte, le format 9:16 (vertical, plein écran) est la norme. Pour les images de fil d'actualité, le format 4:5 (portrait) occupe plus de place à l'écran que le carré.</li>
<li><strong>La zone de sécurité.</strong> Sur une vidéo verticale, l'interface de l'application (boutons, légende, nom du compte) recouvre le haut, le bas et le côté droit de l'image. Placez les textes importants et les sous-titres dans la partie centrale.</li>
<li><strong>Le texte tronqué.</strong> Sur la plupart des réseaux, seules les premières lignes d'une légende ou d'un post sont visibles avant le lien « voir plus ». Votre accroche doit tenir dans ces premières lignes.</li>
<li><strong>Les dimensions exactes évoluent.</strong> Les plateformes modifient régulièrement les formats recommandés. Vérifiez-les dans leur centre d'aide officiel au moment de produire, plutôt que de vous fier à une liste ancienne ou à la réponse d'une IA qui peut être datée.</li>
</ul>
<h3>Choisir le format selon l'objectif</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Objectif</th><th>Format à privilégier</th><th>Pourquoi</th></tr>
<tr><td>Se faire découvrir par de nouvelles personnes</td><td>Vidéo courte verticale</td><td>Les plateformes la diffusent largement au-delà des abonnés lorsqu'elle retient l'attention</td></tr>
<tr><td>Apporter une aide durable, être enregistré</td><td>Carrousel, article, guide</td><td>Le contenu se consulte plusieurs fois ; l'enregistrement est un signal fort</td></tr>
<tr><td>Créer de la confiance auprès de décideurs</td><td>Publication LinkedIn de retour d'expérience, document</td><td>Le public professionnel valorise la preuve et l'expertise</td></tr>
<tr><td>Être trouvé au moment du besoin</td><td>Fiche d'établissement, article SEO, page de service</td><td>La personne cherche activement une solution</td></tr>
<tr><td>Garder le lien avec ses clients</td><td>Newsletter, stories</td><td>Un canal que l'on maîtrise davantage, une relation plus personnelle</td></tr>
</table>
<h3>La déclinaison multiformat avec l'IA</h3>
<p>L'IA est particulièrement utile pour <strong>décliner</strong> un message unique en plusieurs formats. Karim part d'une matière brute : « Cette semaine, nous avons remis en état un vélo cargo des années 2010 pour une famille du quartier : freins changés, transmission complète, éclairage refait. » Il demande ensuite :</p>
<p><em>« À partir de cette information et de notre fiche de marque ci-dessus, propose : 1) une légende Instagram de 80 mots maximum pour accompagner un carrousel avant / après ; 2) une publication LinkedIn de 150 mots qui met en avant notre savoir-faire de remise en état ; 3) une publication de 50 mots pour notre fiche d'établissement ; 4) le script d'une vidéo verticale de 30 secondes. Respecte pour chacun les usages de la plateforme. N'invente aucun prix, aucun délai, aucun nom de client. »</em></p>
<p>Le résultat est un premier jet. Karim vérifie chaque élément technique, retire les formules creuses, ajoute un détail vécu (« la famille l'utilise pour emmener deux enfants à l'école ») et s'assure que la famille a donné son accord écrit avant de montrer le vélo, même sans visage.</p>
<p><strong>Point de vigilance</strong> : décliner n'est pas copier-coller. Publier exactement le même texte partout donne une impression de communication automatique et ne respecte pas les codes de chaque réseau.</p>`,
  },
  {
    title: "2.3 – Comprendre les algorithmes des plateformes",
    content: `<h3>Qu'est-ce qu'un algorithme de recommandation ?</h3>
<p>Un <strong>algorithme de recommandation</strong> est un programme qui choisit, parmi des milliers de contenus disponibles, ceux qu'une plateforme va montrer à chaque utilisateur, et dans quel ordre. Son but est simple : que la personne reste le plus longtemps possible et revienne. Pour cela, il prédit, à partir de signaux, la probabilité que tel contenu intéresse telle personne.</p>
<p>Les plateformes ne publient pas le détail de leurs algorithmes, et ceux-ci changent régulièrement. En revanche, plusieurs d'entre elles expliquent les grands principes dans leurs pages d'aide ou de transparence. Depuis le règlement européen sur les services numériques (DSA, règlement (UE) 2022/2065), les plateformes en ligne doivent d'ailleurs présenter dans leurs conditions générales les <strong>principaux paramètres</strong> de leurs systèmes de recommandation, et les très grandes plateformes doivent proposer au moins une option de fil qui ne repose pas sur le profilage. Les repères qui suivent sont donc des <strong>tendances stables</strong>, pas des recettes garanties.</p>
<h3>Les grandes familles de signaux</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Famille de signaux</th><th>Exemples</th><th>Ce que l'algorithme en déduit</th></tr>
<tr><td>Engagement</td><td>Mentions « j'aime », commentaires, partages, enregistrements, envois en message privé, clics</td><td>Le contenu suscite une réaction ; les actions qui demandent un effort (commenter, enregistrer, partager) pèsent généralement plus qu'un simple « j'aime »</td></tr>
<tr><td>Rétention et attention</td><td>Durée de visionnage, pourcentage de la vidéo regardé, revisionnage, temps passé sur un carrousel, clic sur « voir plus »</td><td>Le contenu retient l'attention au-delà de la première seconde</td></tr>
<tr><td>Pertinence</td><td>Sujets, mots-clés de la légende, texte à l'écran, sons, centres d'intérêt de la personne, localisation</td><td>À qui montrer le contenu</td></tr>
<tr><td>Relation</td><td>Interactions passées entre la personne et votre compte, abonnement, messages échangés</td><td>La personne a envie de voir ce que vous publiez</td></tr>
<tr><td>Signaux négatifs</td><td>Masquer, « pas intéressé », signalement, désabonnement, défilement immédiat</td><td>Le contenu déçoit ou dérange ; sa diffusion est freinée</td></tr>
<tr><td>Conformité</td><td>Respect des règles de la communauté, absence de contenu trompeur, originalité</td><td>Le contenu peut être recommandé ; les contenus recopiés ou non conformes sont souvent moins diffusés</td></tr>
</table>
<h3>Le mécanisme de diffusion par étapes</h3>
<p>Sur la plupart des réseaux, un nouveau contenu est d'abord montré à un <strong>petit échantillon</strong> : une partie de vos abonnés et, pour les vidéos courtes, des personnes intéressées par le sujet. Si les réactions de cet échantillon sont bonnes (attention, interactions, peu de signaux négatifs), la diffusion s'élargit par vagues. Sinon, elle s'arrête rapidement. Trois conséquences pratiques :</p>
<ol>
<li><strong>La première seconde et la première ligne sont décisives.</strong> Si l'échantillon fait défiler immédiatement, le contenu ne dépasse pas la première vague.</li>
<li><strong>La qualité prime sur la quantité.</strong> Publier trois contenus moyens par jour donne souvent de moins bons résultats que deux contenus soignés par semaine.</li>
<li><strong>Être présent après la publication aide.</strong> Répondre aux premiers commentaires prolonge la conversation et montre que le compte est vivant.</li>
</ol>
<h3>La rétention : le signal clé de la vidéo</h3>
<p>Pour une vidéo courte, la <strong>rétention</strong> (la part de la vidéo que les personnes regardent réellement) compte beaucoup. Une vidéo de 20 secondes regardée en entier envoie souvent un meilleur signal qu'une vidéo de 90 secondes abandonnée au bout de 5 secondes. Pour améliorer la rétention :</p>
<ul>
<li>commencer par l'action ou par la promesse, sans générique ni introduction (« Votre chaîne saute ? Voici la cause la plus fréquente. ») ;</li>
<li>changer de plan toutes les deux à trois secondes ;</li>
<li>afficher des sous-titres, pour ceux qui regardent sans le son ;</li>
<li>tenir la promesse de l'accroche jusqu'au bout, sans la faire durer artificiellement.</li>
</ul>
<h3>La régularité</h3>
<p>Les plateformes favorisent les comptes actifs, et votre audience prend l'habitude de vous voir. Mais la régularité utile est celle que vous pouvez <strong>tenir dans la durée</strong>. Pour Vélos Brindille, avec deux salariés et un atelier plein, Karim retient : deux publications Instagram par semaine (dont une vidéo courte), une publication LinkedIn par semaine orientée entreprises, une publication hebdomadaire sur la fiche d'établissement, une newsletter mensuelle. Mieux vaut ce rythme tenu toute l'année qu'une publication quotidienne pendant trois semaines suivie de deux mois de silence. Le module 4 construira le calendrier éditorial correspondant.</p>
<h3>Ce que l'on peut faire, ce qu'il faut éviter</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Pratiques recommandées</th><th>Pratiques à éviter</th></tr>
<tr><td>Publier au format natif de chaque plateforme</td><td>Publier une vidéo portant le filigrane d'une autre plateforme</td></tr>
<tr><td>Poser une question sincère, liée au contenu</td><td>Mendier l'engagement (« Commentez OUI pour gagner ! », « Likez si vous êtes d'accord ») : plusieurs plateformes freinent ces pratiques</td></tr>
<tr><td>Écrire une légende avec les mots que votre persona utilise (« réparation vélo Montreuil »)</td><td>Accumuler trente hashtags sans rapport avec le contenu</td></tr>
<tr><td>Produire des contenus utiles que l'on a envie d'enregistrer</td><td>Acheter des abonnés ou des interactions : c'est contraire aux règles des plateformes et fausse vos statistiques</td></tr>
<tr><td>Répondre aux commentaires dans les premières heures</td><td>Utiliser des groupes d'échange d'interactions artificielles</td></tr>
<tr><td>Recycler et adapter vos propres contenus</td><td>Reprendre le contenu d'un autre compte sans autorisation</td></tr>
</table>
<h3>Démêler les idées reçues</h3>
<ul>
<li><strong>« Il existe une heure magique pour publier. »</strong> Il existe des moments où votre audience est plus connectée ; vos statistiques vous les indiquent. Mais aucune heure ne sauvera un contenu peu intéressant.</li>
<li><strong>« Les liens externes tuent la portée. »</strong> Certaines plateformes diffusent moins les publications qui font sortir l'utilisateur. Cela ne signifie pas qu'il ne faut jamais mettre de lien : mettez-le là où il sert (lien dans la biographie, bouton de la fiche, newsletter).</li>
<li><strong>« L'IA est pénalisée par les algorithmes. »</strong> Ce qui est pénalisé, ce sont les contenus sans valeur, trompeurs ou recopiés en série, qu'ils soient produits par une IA ou non. Un contenu assisté par IA, retravaillé, original et utile n'a pas de raison d'être défavorisé. En revanche, certaines plateformes exigent d'étiqueter les contenus réalistes générés ou modifiés par IA (voir la section 2.9).</li>
<li><strong>« Plus de hashtags, plus de visibilité. »</strong> Quelques mots-clés et hashtags précis aident à classer le contenu. Leur multiplication n'apporte rien.</li>
</ul>
<h3>Ce que l'IA peut faire pour vous ici</h3>
<p>Une IA ne connaît pas l'algorithme réel d'une plateforme, et ses connaissances peuvent être datées. Elle peut en revanche vous aider à :</p>
<ul>
<li>proposer dix accroches différentes pour un même contenu, que vous testerez ;</li>
<li>analyser un export de vos statistiques (sans données personnelles) pour repérer les formats et les sujets qui retiennent le mieux l'attention ;</li>
<li>suggérer des mots-clés de légende cohérents avec la recherche de votre persona ;</li>
<li>vérifier qu'un script place bien l'information principale dans les trois premières secondes.</li>
</ul>
<p>Le bon réflexe : <strong>vérifier toute affirmation sur le fonctionnement d'une plateforme</strong> dans sa documentation officielle (centre d'aide, page de transparence, espace créateurs), et vous fier ensuite à vos propres données, analysées au module 6.</p>`,
  },
  {
    title: "2.4 – Rédaction assistée par IA : la méthode de prompt et les itérations",
    content: `<h3>Pourquoi structurer un prompt</h3>
<p>Un <strong>prompt</strong> est l'instruction que vous donnez à une IA générative. La qualité du résultat dépend directement de la qualité de cette instruction. « Écris un post sur l'entretien du vélo » produira un texte générique. Un prompt structuré produit un texte proche de ce que vous voulez dès le premier essai et réduit le temps de correction.</p>
<p>Nous utilisons dans ce module une méthode en six éléments, facile à retenir. Elle reprend les mêmes idées que la grille de prompt vue au module 1 (audience, intention, limites, format, ressources, exemples, données) en l'orientant vers la rédaction.</p>
<h3>Les six éléments d'un prompt de rédaction</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Élément</th><th>Question à se poser</th><th>Exemple pour Vélos Brindille</th></tr>
<tr><td><strong>1. Rôle</strong></td><td>Quelle expertise l'IA doit-elle adopter ?</td><td>« Tu es rédacteur pour un atelier de réparation de vélos de quartier, habitué à expliquer la mécanique à des non-spécialistes. »</td></tr>
<tr><td><strong>2. Contexte</strong></td><td>Qui sommes-nous, à qui parlons-nous, quelle est la situation ?</td><td>Fiche de marque collée ; « Nous sommes début octobre, les journées raccourcissent, beaucoup de clientes et clients roulent sans éclairage en état. »</td></tr>
<tr><td><strong>3. Tâche</strong></td><td>Que doit produire l'IA, exactement, et dans quel but ?</td><td>« Rédige une publication Instagram qui donne trois vérifications d'éclairage à faire soi-même et invite à passer à l'atelier si un élément ne fonctionne pas. »</td></tr>
<tr><td><strong>4. Format</strong></td><td>Longueur, structure, éléments obligatoires</td><td>« 100 mots maximum ; une accroche d'une ligne ; trois points numérotés ; une question ; un appel à l'action ; trois hashtags avec une majuscule à chaque mot. »</td></tr>
<tr><td><strong>5. Ton</strong></td><td>Registre, niveau de langue, contraintes de style</td><td>« Chaleureux et concret, vouvoiement, pas de superlatifs, deux émojis maximum en fin de phrase, aucun terme technique sans explication. »</td></tr>
<tr><td><strong>6. Exemples</strong></td><td>À quoi ressemble un bon résultat ?</td><td>« Voici deux de nos publications qui ont bien fonctionné : [coller]. Inspire-toi du ton, pas du contenu. »</td></tr>
</table>
<p>Ajoutez toujours les <strong>interdits</strong> (« n'invente aucun chiffre, aucun prix, aucune réglementation ; si une information te manque, pose-moi la question ») et demandez <strong>plusieurs versions</strong> pour pouvoir choisir.</p>
<h3>Un prompt complet, prêt à l'emploi</h3>
<p><em>« Tu es rédacteur pour Vélos Brindille, atelier de réparation et de vente de vélos d'occasion à Montreuil. Voici notre fiche de marque : [coller la fiche]. Contexte : nous sommes début octobre ; à la tombée de la nuit, beaucoup de cyclistes roulent avec un éclairage défaillant. Tâche : rédige une publication Instagram qui donne trois vérifications simples de l'éclairage, à faire soi-même en deux minutes, et invite à passer à l'atelier si un élément ne fonctionne pas. Format : 100 mots maximum, une accroche d'une ligne, trois points numérotés, une question au lecteur, un appel à l'action, trois hashtags écrits avec une majuscule à chaque mot. Ton : chaleureux, concret, vouvoiement, deux émojis au plus, placés en fin de phrase. Exemples de ton : [coller deux publications]. Interdits : aucun prix, aucun délai, aucune règle du Code de la route que tu ne peux pas citer précisément. Propose trois versions avec trois accroches différentes. »</em></p>
<h3>Itérer : le dialogue fait la qualité</h3>
<p>Le premier résultat est rarement le bon. La force d'un assistant conversationnel est de pouvoir <strong>affiner</strong> dans la même conversation. On parle d'<strong>itérations</strong> : des allers-retours successifs, chacun portant sur un point précis.</p>
<ol>
<li><strong>Choisir</strong> : « Je garde la version 2. »</li>
<li><strong>Corriger le fond</strong> : « Le point 3 est inexact : un feu arrière clignotant n'est pas en panne. Remplace-le par la vérification des catadioptres. »</li>
<li><strong>Ajuster la forme</strong> : « Raccourcis l'accroche à moins de dix mots et rends-la plus concrète. »</li>
<li><strong>Personnaliser</strong> : « Ajoute cette anecdote vraie : hier, une cliente est venue parce que son feu avant s'éteignait à chaque nid-de-poule ; c'était un simple contact desserré. »</li>
<li><strong>Faire critiquer</strong> : « Relis ce texte comme le ferait Léa, notre persona. Qu'est-ce qui pourrait l'empêcher de réagir ? Propose deux améliorations. »</li>
<li><strong>Finaliser vous-même</strong> : vous relisez, vous corrigez à la main, vous décidez.</li>
</ol>
<p>Une bonne pratique consiste à garder une trace des prompts qui fonctionnent dans une <strong>bibliothèque de prompts</strong> : un simple document classé par type de contenu (post Instagram, publication LinkedIn, newsletter, réponse à un avis, script vidéo). Vous gagnez du temps et vous garantissez une cohérence dans la durée.</p>
<h3>Les techniques utiles à connaître</h3>
<ul>
<li><strong>Découper la tâche.</strong> Pour un article de blog, demandez d'abord des angles, puis un plan, validez-le, et faites rédiger section par section. Vous gardez la maîtrise du fond.</li>
<li><strong>Donner la matière brute.</strong> Collez vos notes, vos réponses aux questions fréquentes, la transcription d'un message vocal que vous avez enregistré : l'IA met en forme votre savoir au lieu d'en inventer un.</li>
<li><strong>Demander des questions.</strong> « Avant de rédiger, pose-moi les cinq questions dont tu as besoin pour écrire un texte précis. » L'IA vous aide à clarifier votre propre intention.</li>
<li><strong>Imposer un style de sortie.</strong> Tableau, liste, nombre de caractères, mots à inclure : plus le format est précis, plus le résultat est exploitable.</li>
<li><strong>Repartir de zéro si nécessaire.</strong> Une conversation trop longue peut accumuler des consignes contradictoires. Ouvrez une nouvelle conversation avec un prompt reformulé.</li>
</ul>
<h3>Les limites à garder en tête</h3>
<ul>
<li><strong>Les hallucinations</strong> : l'IA peut affirmer avec assurance un fait faux, une réglementation inexistante, un chiffre inventé.</li>
<li><strong>Le style générique</strong> : formules toutes faites, enthousiasme artificiel, structures répétitives. Supprimez-les.</li>
<li><strong>La confidentialité</strong> : selon l'outil et ses réglages, ce que vous saisissez peut être conservé ou servir à améliorer le modèle. Ne saisissez ni données personnelles de clients, ni informations confidentielles (module 3).</li>
<li><strong>L'originalité</strong> : un texte généré peut ressembler à des textes existants. Ne demandez jamais de réécrire le contenu d'un concurrent.</li>
</ul>
<h3>Exercice d'application</h3>
<p>Rédigez, avec la méthode en six éléments, le prompt d'une publication LinkedIn destinée à Thomas, le persona B2B de Vélos Brindille. Objectif : faire connaître l'abonnement « entretien annuel » pour les vélos des salariés et de l'entreprise. Prévoyez au moins deux itérations : une sur le fond, une sur la forme. Notez ce qui a changé entre la première et la dernière version. Le corrigé type figure dans le cas pratique de la section 2.11.</p>`,
  },
];
