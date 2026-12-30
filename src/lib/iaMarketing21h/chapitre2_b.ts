import type { CourseChapter } from "../courseContent";

/** Support RS7439 IA & marketing de contenus – 21 h : sections 2.5 à 2.8. */
export const SECTIONS_2_B: CourseChapter["sections"] = [
  {
    title: "2.5 – Copywriting : AIDA, PAS, accroches et appels à l'action",
    content: `<h3>Écrire pour faire agir</h3>
<p>Le <strong>copywriting</strong> désigne l'écriture de textes destinés à faire agir le lecteur : s'abonner, réserver, demander un devis. Deux structures classiques aident à organiser un message ; l'IA les connaît bien, ce qui permet de les citer directement dans un prompt.</p>
<h3>La méthode AIDA</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Étape</th><th>Rôle</th><th>Exemple Vélos Brindille (publication LinkedIn pour Thomas)</th></tr>
<tr><td><strong>A</strong>ttention</td><td>Arrêter le défilement</td><td>« Dans votre entreprise, combien de vélos dorment au local parce qu'un frein grince ? »</td></tr>
<tr><td><strong>I</strong>ntérêt</td><td>Montrer que le sujet concerne le lecteur</td><td>« Vos salariés veulent venir à vélo, mais un vélo mal entretenu finit vite au garage… ou dans le métro. »</td></tr>
<tr><td><strong>D</strong>ésir</td><td>Faire imaginer le bénéfice</td><td>« Avec un abonnement d'entretien annuel, un mécanicien passe dans vos locaux à date fixe : contrôle, réglages, petites réparations sur place. »</td></tr>
<tr><td><strong>A</strong>ction</td><td>Indiquer clairement quoi faire</td><td>« Écrivez-nous pour organiser une première visite de diagnostic de votre parc. »</td></tr>
</table>
<h3>La méthode PAS</h3>
<p>PAS signifie <strong>Problème, Agitation, Solution</strong>. Elle part d'une difficulté vécue, la rend concrète, puis apporte la réponse. Elle convient bien aux contenus courts et aux vidéos.</p>
<ul>
<li><strong>Problème</strong> : « Votre vitesse saute toute seule en montée ? »</li>
<li><strong>Agitation</strong> : « C'est désagréable, et une chaîne usée finit par abîmer les pignons : la réparation coûte alors plus cher. »</li>
<li><strong>Solution</strong> : « Un contrôle d'usure de la chaîne prend cinq minutes à l'atelier. Passez nous voir. »</li>
</ul>
<p><strong>Attention à l'agitation</strong> : elle doit rester honnête. Exagérer un danger ou créer une peur injustifiée est une pratique trompeuse, contraire au Code de la consommation (pratiques commerciales trompeuses) et à votre image.</p>
<h3>Écrire des accroches</h3>
<p>L'<strong>accroche</strong> est la première ligne d'un texte ou les premières secondes d'une vidéo. Familles d'accroches efficaces :</p>
<ul>
<li><strong>La question ciblée</strong> : « Votre vélo électrique a passé l'hiver dehors ? »</li>
<li><strong>Le constat concret</strong> : « Huit vélos sur dix qui arrivent à l'atelier ont des pneus sous-gonflés. » (seulement si ce chiffre vient de vos propres relevés, sinon on ne l'écrit pas) ;</li>
<li><strong>La promesse précise</strong> : « Trois réglages à faire en deux minutes avant de partir travailler. »</li>
<li><strong>La coulisse</strong> : « Ce vélo des années 1980 est arrivé en morceaux. Voici ce qu'il est devenu. »</li>
<li><strong>L'erreur fréquente</strong> : « L'erreur que font presque tous les cyclistes en nettoyant leur chaîne. »</li>
</ul>
<p>À éviter : les accroches mensongères (« Vous ne croirez jamais… »), les promesses impossibles, les majuscules en continu, mal lues par les lecteurs d'écran.</p>
<h3>Rédiger un appel à l'action (CTA)</h3>
<p>Le <strong>CTA</strong> (de l'anglais call to action, appel à l'action) dit au lecteur ce qu'il peut faire ensuite. Un bon CTA est <strong>unique</strong>, <strong>précis</strong>, <strong>facile</strong> et <strong>adapté au niveau de relation</strong>.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Niveau de relation</th><th>Exemple de CTA</th></tr>
<tr><td>Découverte</td><td>« Enregistrez ce carrousel pour votre prochaine sortie sous la pluie. »</td></tr>
<tr><td>Conversation</td><td>« Et vous, quel bruit de votre vélo vous inquiète le plus ? Dites-le en commentaire. »</td></tr>
<tr><td>Considération</td><td>« Recevez notre conseil d'entretien du mois : inscription en lien dans la biographie. »</td></tr>
<tr><td>Action</td><td>« Réservez votre révision de printemps depuis notre fiche Google. »</td></tr>
</table>
<h3>Faire travailler l'IA sur le copywriting</h3>
<p><em>« À partir de notre fiche de marque, rédige trois versions d'une publication Instagram sur le contrôle de la chaîne, en appliquant la méthode PAS. Agitation honnête, sans dramatiser. 90 mots maximum. Termine par un CTA de niveau conversation. Puis propose dix accroches alternatives classées par famille. »</em></p>
<p>Vous choisissez ensuite, testez deux accroches différentes sur deux semaines et notez celle qui retient le mieux l'attention : c'est le début du pilotage par les données, approfondi au module 6.</p>`,
  },
  {
    title: "2.6 – Visuels générés par IA : cohérence de marque et limites",
    content: `<h3>Ce qu'un visuel doit faire</h3>
<p>Dans un fil d'actualité, le visuel est vu avant le texte. Il doit être <strong>reconnaissable comme le vôtre</strong>, servir le message et être lisible sur un téléphone. Les générateurs d'images créent une image à partir d'une description ; les outils de mise en page en ligne en intègrent désormais, ainsi que des fonctions de retouche (détourage, extension d'image, suppression d'objet).</p>
<h3>La charte graphique en cinq lignes</h3>
<p>Karim résume l'identité visuelle de Vélos Brindille :</p>
<ul>
<li><strong>Couleurs</strong> : vert sapin, jaune paille, blanc cassé (avec leurs codes hexadécimaux, pour la mise en page).</li>
<li><strong>Typographies</strong> : une police lisible sans empattement pour les titres et le texte.</li>
<li><strong>Style photo</strong> : lumière naturelle, atelier réel, gros plans de mains, d'outils et de pièces.</li>
<li><strong>Éléments fixes</strong> : logo en bas à droite, bandeau vert pour les titres.</li>
<li><strong>À éviter</strong> : rendu brillant ou artificiel, couleurs saturées, vélos de course haut de gamme qui ne correspondent pas à la clientèle.</li>
</ul>
<h3>Construire un prompt d'image</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Élément</th><th>Exemple</th></tr>
<tr><td>Sujet</td><td>Un vélo de ville d'occasion, cadre acier vert, posé sur un pied d'atelier</td></tr>
<tr><td>Décor</td><td>Petit atelier de quartier, établi en bois, outils accrochés au mur</td></tr>
<tr><td>Style</td><td>Photographie réaliste, documentaire</td></tr>
<tr><td>Composition</td><td>Plan moyen, légère contre-plongée, espace libre en haut pour un titre</td></tr>
<tr><td>Lumière et palette</td><td>Lumière naturelle de fin de matinée, tons vert sapin et jaune paille</td></tr>
<tr><td>Format</td><td>Vertical 4:5</td></tr>
<tr><td>Exclusions</td><td>Pas de texte, pas de logo, pas de marque visible, pas de visage</td></tr>
</table>
<p>Vous pouvez demander à votre assistant conversationnel de rédiger ce prompt à partir de la charte, puis le coller dans le générateur. Ajoutez le titre et le logo ensuite, dans un <strong>outil de mise en page</strong> et à partir d'un <strong>gabarit</strong> : le texte est net, les typographies respectées, et toutes vos publications forment une série cohérente.</p>
<h3>Les limites des visuels générés</h3>
<ul>
<li><strong>Les erreurs de détail</strong> : rayons de roue impossibles, chaîne qui ne passe pas par le dérailleur, mains à six doigts, texte illisible. Sur un atelier de mécanique, un vélo techniquement absurde décrédibilise immédiatement l'expertise.</li>
<li><strong>Le décalage avec la réalité</strong> : une image d'atelier idéalisé peut créer une attente que la visite réelle déçoit. Pour un commerce de proximité, les <strong>vraies photos</strong> de l'atelier et de l'équipe restent souvent plus convaincantes. Réservez la génération aux illustrations (fond de carrousel, visuel d'ambiance, pictogrammes).</li>
<li><strong>Les stéréotypes</strong> : demandez « un mécanicien vélo » et vous obtiendrez souvent le même profil. Précisez la diversité (voir section 2.8).</li>
<li><strong>Les droits</strong> : ne demandez pas l'imitation du style d'un artiste vivant nommé, ni la reproduction d'une œuvre, d'un personnage ou d'une marque. Ne générez jamais l'image d'une personne réelle sans son accord. Lisez les conditions d'utilisation du générateur (usage commercial, propriété des images). La protection par le droit d'auteur d'une image produite entièrement par une IA est incertaine en droit français, qui protège les œuvres portant l'empreinte de la personnalité d'un auteur humain ; votre apport (sélection, retouche, assemblage) compte. Le module 3 détaille ces règles.</li>
<li><strong>La transparence</strong> : une image réaliste générée qui pourrait être prise pour une photo réelle doit être signalée (section 2.9).</li>
<li><strong>La sobriété</strong> : chaque génération consomme de l'énergie. Préparez un prompt précis plutôt que de lancer cinquante essais.</li>
</ul>
<h3>Liste de contrôle avant publication d'un visuel</h3>
<ol>
<li>Les détails techniques sont plausibles (un mécanicien de l'atelier a regardé l'image).</li>
<li>Les couleurs et le style respectent la charte.</li>
<li>Aucun logo, marque, œuvre ou visage de tiers n'apparaît.</li>
<li>Le texte ajouté est lisible sur téléphone, avec un contraste suffisant.</li>
<li>Un texte alternatif est rédigé.</li>
<li>La mention « image générée par IA » est ajoutée si l'image peut passer pour une photo réelle.</li>
</ol>`,
  },
  {
    title: "2.7 – Vidéo courte : script, sous-titres et montage assisté",
    content: `<h3>Pourquoi la vidéo courte</h3>
<p>La vidéo verticale courte est le format que les réseaux diffusent le plus largement auprès de personnes qui ne vous suivent pas encore. Pour un atelier, c'est une chance : un geste de mécanique filmé de près est naturellement captivant. L'IA intervient à chaque étape, mais <strong>l'authenticité reste votre principal atout</strong>.</p>
<h3>Étape 1 : le script</h3>
<p>Une vidéo courte se construit en cinq temps : <strong>accroche</strong> (0 à 3 secondes), <strong>problème</strong>, <strong>solution</strong>, <strong>preuve</strong>, <strong>appel à l'action</strong>. Prompt type :</p>
<p><em>« Tu es scénariste de vidéos courtes pour Vélos Brindille (fiche de marque ci-dessus). Audience : cyclistes du quotidien peu bricoleurs. Sujet : vérifier l'usure de ses plaquettes de frein. Durée : 30 secondes environ. Format : un tableau avec le minutage, ce que l'on voit à l'écran, le texte dit, le texte affiché. Karim filme seul avec son téléphone dans l'atelier. Aucun conseil qui remplacerait un contrôle par un professionnel. Termine par une invitation à enregistrer la vidéo. »</em></p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Temps</th><th>À l'écran</th><th>Texte dit</th><th>Texte affiché</th></tr>
<tr><td>0 – 3 s</td><td>Gros plan sur une plaquette usée à côté d'une neuve</td><td>« Laquelle des deux est encore sur votre vélo ? »</td><td>Usée ou neuve ?</td></tr>
<tr><td>3 – 10 s</td><td>Karim serre le levier, le frein manque de mordant</td><td>« Si vos freins grincent ou que le levier touche presque le guidon… »</td><td>Signes d'usure</td></tr>
<tr><td>10 – 22 s</td><td>Vue de l'étrier, doigt montrant la rainure</td><td>« Regardez la rainure : si elle a disparu, il est temps de changer. »</td><td>Rainure disparue = à changer</td></tr>
<tr><td>22 – 27 s</td><td>Montage des plaquettes neuves, essai de freinage</td><td>« Le changement prend quelques minutes à l'atelier. »</td><td>Freinage retrouvé</td></tr>
<tr><td>27 – 30 s</td><td>Karim face caméra devant l'atelier</td><td>« Enregistrez cette vidéo et vérifiez vos freins ce week-end. »</td><td>Vélos Brindille – Montreuil</td></tr>
</table>
<p>Karim vérifie le contenu technique : le conseil doit être exact et ne pas inciter à une réparation dangereuse.</p>
<h3>Étape 2 : le tournage et le montage assisté</h3>
<ul>
<li><strong>Tourner soi-même</strong> en vertical, à la lumière naturelle, téléphone stabilisé, son proche de la source (un petit micro-cravate améliore nettement la qualité).</li>
<li>Les <strong>outils de montage assistés par IA</strong> peuvent couper les silences, proposer un rythme, recadrer en vertical, réduire le bruit de fond, suggérer une musique libre de droits. Vérifiez la licence de toute musique : une musique protégée peut faire bloquer la vidéo.</li>
<li>Les <strong>séquences générées</strong> par IA peuvent illustrer une idée abstraite ; si elles peuvent passer pour réelles, elles doivent être signalées.</li>
<li>Prévoyez une <strong>image de couverture</strong> lisible, avec un titre court.</li>
</ul>
<h3>Étape 3 : les sous-titres</h3>
<p>Beaucoup de personnes regardent les vidéos sans le son, et les sous-titres sont indispensables pour les personnes sourdes ou malentendantes. La transcription automatique fait gagner du temps, mais <strong>relisez-la toujours</strong> : noms propres, termes techniques (« dérailleur », « cassette ») et ponctuation sont souvent faux. Règles de lisibilité :</p>
<ul>
<li>deux lignes au maximum, phrases découpées selon le sens ;</li>
<li>police simple, taille suffisante, fort contraste (texte clair sur bandeau sombre, par exemple) ;</li>
<li>placement dans la zone de sécurité, sans masquer l'action ;</li>
<li>synchronisation avec la parole ; mention des sons utiles à la compréhension (« [bruit de frottement] »).</li>
</ul>
<h3>Étape 4 : voix de synthèse et avatars</h3>
<ul>
<li>Une voix de synthèse ou un avatar numérique peuvent présenter un contenu à votre place. Indiquez-le clairement (« voix générée par IA »).</li>
<li>Ne clonez jamais la voix ou l'apparence d'une personne sans son accord explicite et écrit. Un <strong>hypertrucage</strong> (deepfake) doit être signalé comme tel.</li>
<li>Pour un atelier de quartier, la voix et le visage de Karim inspirent davantage confiance qu'un avatar : réservez ces outils aux cas où vous ne pouvez pas faire autrement.</li>
</ul>
<h3>Étape 5 : la publication</h3>
<p>Publiez la vidéo nativement sur chaque réseau, avec une légende qui reprend les mots-clés du persona (« freins vélo », « Montreuil »), trois à cinq hashtags pertinents, et une description qui permet de comprendre le contenu sans le regarder.</p>`,
  },
  {
    title: "2.8 – Accessibilité et inclusivité des contenus",
    content: `<h3>Pourquoi c'est une compétence attestée</h3>
<p>La compétence C2 exige des contenus <strong>inclusifs</strong>. Un contenu accessible peut être perçu, compris et utilisé par le plus grand nombre : personnes aveugles ou malvoyantes, sourdes ou malentendantes, personnes ayant des difficultés de lecture ou de compréhension, personnes âgées, personnes qui lisent dans une langue qui n'est pas leur langue maternelle. Un contenu <strong>inclusif</strong> ne laisse personne de côté par ses mots ou ses images.</p>
<p>Repères réglementaires : en France, la loi du 11 février 2005 et le référentiel général d'amélioration de l'accessibilité (RGAA) concernent surtout les services publics et les grandes entreprises ; la directive (UE) 2019/882 sur l'accessibilité des produits et services, applicable depuis le 28 juin 2025, vise certains services numériques (commerce en ligne notamment) mais exempte les microentreprises qui fournissent des services. Vélos Brindille n'est donc pas forcément soumis à ces obligations, mais les bonnes pratiques restent attendues par le certificateur et élargissent votre audience. Les recommandations internationales de référence sont les WCAG (règles pour l'accessibilité des contenus web).</p>
<h3>Les règles pratiques</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Élément</th><th>Bonne pratique</th><th>Exemple Vélos Brindille</th></tr>
<tr><td>Texte alternatif</td><td>Décrire en une ou deux phrases ce que montre l'image et pourquoi elle est là ; ne pas commencer par « image de » ; ne pas répéter la légende</td><td>« Karim montre une plaquette de frein usée, sans rainure, à côté d'une plaquette neuve. »</td></tr>
<tr><td>Sous-titres</td><td>Sur toutes les vidéos, relus, synchronisés, contrastés</td><td>Vidéo plaquettes sous-titrée, termes techniques corrigés</td></tr>
<tr><td>Contrastes</td><td>Rapport d'au moins 4,5 pour 1 entre texte et fond pour un texte courant (3 pour 1 pour un grand texte), selon les WCAG ; vérification avec un outil de contrôle de contraste</td><td>Texte blanc cassé sur bandeau vert sapin : vérifié ; jaune paille sur blanc : refusé</td></tr>
<tr><td>Couleur seule</td><td>Ne jamais transmettre une information uniquement par la couleur</td><td>« Rainure disparue = à changer » écrit, pas seulement un cercle rouge</td></tr>
<tr><td>Émojis</td><td>Peu nombreux, en fin de phrase ; les lecteurs d'écran les lisent à voix haute</td><td>Deux émojis au plus, jamais à la place d'un mot</td></tr>
<tr><td>Hashtags</td><td>Une majuscule au début de chaque mot</td><td>#VéloAuTravail plutôt que #véloautravail</td></tr>
<tr><td>Typographie</td><td>Pas de texte en majuscules continues, pas de polices fantaisie pour le texte, pas de caractères spéciaux décoratifs (lus de façon incompréhensible)</td><td>Police simple dans le gabarit</td></tr>
<tr><td>Langage clair</td><td>Une idée par phrase, mots courants, sigles et termes techniques expliqués</td><td>« Le dérailleur, la pièce qui fait passer la chaîne d'un pignon à l'autre »</td></tr>
</table>
<h3>Langage non discriminant et écriture inclusive</h3>
<p>Un langage <strong>non discriminant</strong> évite de réduire ou d'exclure une personne en raison de son genre, son âge, son origine, son handicap, son apparence ou sa situation sociale. Exemples : « Même votre grand-mère saurait le faire » devient « C'est à la portée de tout le monde » ; « les handicapés » devient « les personnes en situation de handicap ».</p>
<p>L'<strong>écriture inclusive</strong> vise une représentation égale des femmes et des hommes. Plusieurs procédés existent ; privilégiez ceux qui ne gênent pas la lecture :</p>
<ul>
<li><strong>les termes épicènes</strong>, identiques au masculin et au féminin : « les cyclistes », « les personnes », « l'équipe » ;</li>
<li><strong>les doublets</strong> : « clientes et clients », « dirigeantes et dirigeants » ;</li>
<li><strong>les tournures neutres</strong> : « vous » plutôt que « le client ».</li>
</ul>
<p>Le point médian (« client·e·s ») fait débat : il est souvent mal lu par les lecteurs d'écran et complique la lecture pour les personnes dyslexiques. Pour des contenus destinés au grand public, les termes épicènes et les doublets sont un bon compromis. L'essentiel est la <strong>cohérence</strong> : une règle choisie et appliquée dans toute votre communication.</p>
<h3>Représenter la diversité, sans caricature</h3>
<p>Dans les visuels comme dans les exemples, montrez des cyclistes variés : âges, genres, morphologies, origines, personnes avec un vélo adapté, parents avec un vélo cargo. Dans un prompt d'image, précisez-le de manière naturelle. Évitez les rôles stéréotypés (la femme cliente qui ne comprend rien, l'homme mécanicien expert).</p>
<h3>Le FALC : facile à lire et à comprendre</h3>
<p>Le <strong>FALC</strong> est une méthode d'écriture définie au niveau européen pour les personnes ayant une déficience intellectuelle, et utile à beaucoup d'autres lecteurs. Ses principales règles : phrases très courtes, un seul message par phrase, mots simples et concrets, pas de métaphore, pas de chiffres romains ni de pourcentages compliqués, présentation aérée, illustrations qui aident à comprendre. Un document ne peut porter le logo FALC que s'il a été <strong>relu et validé par des personnes concernées</strong>. Une IA peut proposer une première version simplifiée, mais elle ne remplace pas cette relecture.</p>
<p>Exemple de version facile à lire pour l'abonnement entreprises : « Vos salariés viennent au travail à vélo. Les vélos doivent être en bon état. Un mécanicien de Vélos Brindille vient dans votre entreprise. Il vérifie les vélos. Il fait les petites réparations. Il vient plusieurs fois par an. »</p>
<h3>L'IA comme assistant d'accessibilité</h3>
<p><em>« Voici une publication et la description de son image. 1) Propose un texte alternatif de 150 caractères maximum. 2) Signale toute formulation qui pourrait exclure ou caricaturer une partie du public (genre, âge, origine, handicap, situation sociale) et propose une alternative. 3) Réécris le texte en langage clair, phrases de 15 mots maximum, sans perdre d'information. »</em></p>
<p>Vous restez juge : l'IA peut elle-même reproduire des stéréotypes ou proposer une description inexacte de l'image.</p>`,
  },
];
