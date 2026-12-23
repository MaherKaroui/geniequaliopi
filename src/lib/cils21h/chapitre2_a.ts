import type { CourseChapter } from "../courseContent";

/** Support de cours RS7650 – 21 h (FORMA-SOUM) — chapitre 2, sections 2.1 à 2.5. */
export const SECTIONS_2_A: CourseChapter["sections"] = [
  {
    title: "2.1 – Objectifs du module, place dans la formation et fil rouge",
    content: `<h3>Pourquoi ce module existe</h3>
<p>Le module 2 se déroule le premier jour, de 13h30 à 17h00 (3 h 30), juste après le module consacré à l'accueil, à la sécurité de la prestation et à l'hygiène du poste. Le matin, vous avez appris à vérifier qu'une prestation est possible sans danger. L'après-midi, vous apprenez à décider <strong>quelle</strong> prestation proposer et <strong>comment</strong> la construire pour un regard précis. Un rehaussement réussi ou une pose d'extensions harmonieuse ne commence pas avec la pince ni avec le pad : il commence par une observation rigoureuse et par un plan écrit, le mapping, que la cliente comprend et accepte avant la première goutte de produit.</p>
<p>Ce module prépare directement deux compétences du référentiel RS7650 :</p>
<ul>
<li><strong>C1 – Analyser la demande et identifier les contre-indications</strong> : ici, nous travaillons la partie « diagnostic visuel » et « choix de la technique » de C1. Le recueil des contre-indications vu le matin reste la première porte : on n'analyse pas la morphologie d'un œil irrité, on reporte.</li>
<li><strong>C2 – Concevoir un protocole personnalisé</strong> fondé sur la morphologie du visage et les caractéristiques des cils : mapping, courbure, longueur, épaisseur, taille du pad, choix et temps des produits.</li>
</ul>
<h3>Objectifs opérationnels</h3>
<p>À la fin des 3 h 30, vous devez être capable de :</p>
<ol>
<li>installer des conditions d'observation fiables (lumière, position, distance, loupe) et remplir une grille de diagnostic visuel complète ;</li>
<li>décrire la morphologie du visage et la forme de chaque œil avec un vocabulaire précis et partagé ;</li>
<li>caractériser le cil naturel : densité, longueur, diamètre, direction, courbure, couleur, état, proportion de cils en pousse ;</li>
<li>choisir des extensions compatibles avec le cil naturel (matière, courbure, épaisseur, longueur) sans le surcharger ;</li>
<li>dessiner un mapping par zones sur un patch et le justifier oralement ;</li>
<li>arbitrer entre extension cil à cil, rehaussement, teinture, combinaison ou abstention ;</li>
<li>bâtir un protocole de rehaussement personnalisé (taille de pad, produits, temps de pose adaptés) ;</li>
<li>présenter le protocole à la cliente, recueillir son consentement éclairé, annoncer un prix clair et gérer une attente irréaliste avec honnêteté.</li>
</ol>
<h3>Le fil rouge : L'Atelier Prunelle (personnages et lieu fictifs)</h3>
<p>Tout au long du support, nous suivons Inès, praticienne en esthétique, qui ouvre « L'Atelier Prunelle », une cabine dédiée au regard à Issy-les-Moulineaux. <strong>Les personnages et le lieu sont fictifs</strong> ; ils servent à rendre concrètes des situations que vous rencontrerez en cabine. Dans ce chapitre, cinq clientes reviennent régulièrement :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Cliente (fictive)</th><th>Ce que l'on sait au départ</th><th>Enjeu principal du module 2</th></tr>
<tr><td>Nora, 44 ans</td><td>Yeux légèrement tombants, cils fins et clairsemés, porte des lunettes</td><td>Mapping d'une pose cil à cil légère qui relève le regard sans alourdir</td></tr>
<tr><td>Camille, 27 ans</td><td>Porte des lentilles, yeux sensibles, cils droits et clairs</td><td>Protocole de rehaussement + teinture, test préalable, temps réduits</td></tr>
<tr><td>Sophie, 36 ans</td><td>Yeux ronds et rapprochés, cils denses, nage trois fois par semaine</td><td>Mapping étiré vers l'extérieur, choix de technique compatible avec la natation</td></tr>
<tr><td>Léa, 31 ans</td><td>Paupières gonflées après une pose faite ailleurs il y a un mois</td><td>Décision d'abstention : report, orientation médicale, aucune prestation</td></tr>
<tr><td>Mme Duval, 68 ans</td><td>Malentendante, cils fragilisés par l'âge</td><td>Communication adaptée, rehaussement doux ou rien</td></tr>
</table>
<h3>Un principe qui traverse tout le chapitre</h3>
<p>Le diagnostic ne sert pas à « vendre la prestation la plus chère » ni à reproduire la photo apportée par la cliente. Il sert à trouver le meilleur compromis entre trois éléments : <strong>ce que l'œil et le cil permettent</strong> (limite biologique), <strong>ce que la cliente souhaite et vit au quotidien</strong> (lunettes, lentilles, sport, temps disponible, budget) et <strong>ce que la professionnelle sait réaliser en sécurité</strong>. Quand ces trois cercles ne se recoupent pas, la bonne réponse peut être une prestation plus simple, ou aucune prestation.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Le module 2 couvre la partie diagnostic et choix de technique de C1, et l'ensemble de C2 (protocole personnalisé).</li>
<li>Le mapping est un plan écrit et dessiné, validé par la cliente avant toute pose.</li>
<li>Le recueil des contre-indications (module 1) précède toujours l'analyse morphologique : un œil irrité ne s'analyse pas, il se reporte.</li>
<li>L'abstention fait partie des réponses professionnelles possibles.</li>
</ul></div>`,
  },
  {
    title: "2.2 – Le diagnostic visuel méthodique : conditions d'observation et grille",
    content: `<h3>Observer, c'est une technique</h3>
<p>Beaucoup d'erreurs de pose viennent d'un diagnostic fait « au jugé », cliente déjà allongée, sous une lumière trop chaude, en regardant de trop près un seul œil. Un diagnostic fiable obéit à un ordre et à des conditions constantes, afin que deux observations faites à deux dates différentes soient comparables (c'est utile pour la retouche et pour la traçabilité vue au module 5).</p>
<h3>Les conditions d'observation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Paramètre</th><th>Bonne pratique</th><th>Pourquoi</th></tr>
<tr><td>Lumière</td><td>Lumière blanche neutre, diffuse, sans ombre portée ; lampe loupe ou lampe annulaire réglée à intensité modérée</td><td>Une lumière chaude masque les cils clairs ; une lumière trop forte fait plisser les yeux et fausse la lecture des paupières</td></tr>
<tr><td>Position de la cliente</td><td>D'abord <strong>assise, tête droite, regard à l'horizontale</strong>, visage démaquillé ; ensuite allongée pour l'examen rapproché</td><td>La paupière tombante, l'asymétrie et l'écart entre les yeux se lisent debout ou assis, pas allongé : la gravité change la peau</td></tr>
<tr><td>Distance</td><td>Vue d'ensemble à environ un bras (60 à 80 cm), puis vue rapprochée à 20–30 cm, puis loupe</td><td>Le mapping se pense à la distance où les autres verront le regard, pas à 5 cm</td></tr>
<tr><td>Démaquillage</td><td>Démaquillage doux sans huile (l'huile gêne l'adhérence et le rehaussement), cils secs</td><td>Le mascara épaissit et assombrit : il fausse densité, couleur et longueur</td></tr>
<tr><td>Lunettes / lentilles</td><td>Observer d'abord avec les lunettes portées (pour voir la distance cils–verres), puis sans ; faire retirer les lentilles avant toute prestation</td><td>Le mapping doit tenir compte du port de lunettes ; les lentilles ne restent pas pendant la prestation</td></tr>
</table>
<h3>L'ordre d'observation : du global au détail</h3>
<ol>
<li><strong>Le visage dans son ensemble</strong> : forme générale, proportions, symétrie, position des sourcils.</li>
<li><strong>Les deux yeux ensemble</strong> : écart entre les yeux, orientation de l'axe (coin externe plus haut, plus bas ou aligné avec le coin interne), asymétrie de taille ou d'ouverture.</li>
<li><strong>Chaque œil séparément</strong> : forme, paupière mobile visible ou non, profondeur dans l'orbite, proéminence.</li>
<li><strong>Le bord libre de la paupière</strong> : propreté, rougeur, croûtes, gonflement, résidus de colle d'une pose précédente. Toute anomalie renvoie au protocole du module 1 : on n'interprète pas, on reporte et on oriente vers un médecin.</li>
<li><strong>Les cils naturels</strong> : densité, longueur par zone, diamètre, direction, courbure, couleur, état, cils en pousse (détaillé en section 2.5).</li>
</ol>
<h3>La grille de diagnostic de L'Atelier Prunelle</h3>
<p>Inès utilise une grille d'une page, remplie au stylo pendant l'observation, puis reportée dans la fiche cliente. Voici sa structure, que vous réutiliserez en cas pratique.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Rubrique</th><th>Items à renseigner</th><th>Exemple de saisie</th></tr>
<tr><td>Contrôle préalable</td><td>Questionnaire de contre-indications signé (module 1), état du bord libre, présence d'une pose antérieure</td><td>« RAS, pas de pose antérieure »</td></tr>
<tr><td>Visage</td><td>Forme dominante, symétrie, position des sourcils</td><td>« Ovale, sourcil gauche 2 mm plus haut »</td></tr>
<tr><td>Écart des yeux</td><td>Rapproché / équilibré / écarté (repère : largeur d'un œil entre les deux coins internes)</td><td>« Rapprochés »</td></tr>
<tr><td>Axe de l'œil</td><td>Montant / horizontal / descendant (comparer coin externe et coin interne)</td><td>« Légèrement descendant »</td></tr>
<tr><td>Forme de l'œil</td><td>Amande, rond, tombant, enfoncé, proéminent, bridé/monolid, paupière tombante</td><td>« Rond »</td></tr>
<tr><td>Paupière mobile</td><td>Visible / partiellement couverte / couverte par le pli</td><td>« Partiellement couverte en externe »</td></tr>
<tr><td>Cils – densité</td><td>Clairsemés / moyens / denses ; nombre estimé sur un segment</td><td>« Clairsemés, trous en zone 2 »</td></tr>
<tr><td>Cils – longueur</td><td>En mm par zone (interne, centre, externe)</td><td>« 5 / 7 / 6 mm »</td></tr>
<tr><td>Cils – diamètre</td><td>Fin / moyen / épais</td><td>« Fin »</td></tr>
<tr><td>Cils – direction et courbure</td><td>Droits, tombants, courbés, croisés, en épi</td><td>« Droits, un peu tombants en externe »</td></tr>
<tr><td>Cils – couleur et état</td><td>Clairs / foncés / pointes claires ; cassants, abîmés, trous</td><td>« Pointes claires, quelques cassés »</td></tr>
<tr><td>Cils en pousse</td><td>Faible / moyenne / forte proportion de cils courts et fins</td><td>« Moyenne »</td></tr>
<tr><td>Mode de vie</td><td>Lunettes, lentilles, sport, piscine, sommeil sur le ventre, maquillage, démaquillage</td><td>« Lunettes de vue, piscine 3 fois/semaine »</td></tr>
<tr><td>Attente exprimée</td><td>Mots de la cliente, photo apportée, occasion</td><td>« Plus de regard, naturel, pour un mariage »</td></tr>
<tr><td>Conclusion</td><td>Technique retenue, effet, matériel, ou motif d'abstention</td><td>« Cil à cil léger, effet écureuil, C 0,10 »</td></tr>
</table>
<h3>Mesurer plutôt qu'estimer</h3>
<p>Une réglette souple graduée en millimètres (à usage unique ou désinfectable selon le modèle) ou un jeu d'extensions de longueurs connues posé contre le cil (sans colle) permet de mesurer le cil naturel par zone. Notez au moins trois mesures par œil : coin interne, centre, coin externe. Ces chiffres servent ensuite à choisir la longueur d'extension et la taille du pad.</p>
<h3>Application : la grille de Nora</h3>
<p>Nora (fictive, 44 ans) arrive avec ses lunettes. Assise, regard droit : le coin externe est un peu plus bas que le coin interne, le pli de la paupière couvre la paupière mobile sur le tiers externe. Avec les lunettes, ses cils naturels sont à environ 8 à 9 mm du verre. Ses cils mesurent 5 mm en interne, 7 mm au centre, 6 mm en externe ; ils sont fins, clairsemés, droits, légèrement tombants à l'extérieur. Inès note aussi « porte ses lunettes toute la journée, se démaquille à l'eau micellaire ». Ces éléments orienteront le mapping de la section 2.8 : longueurs modérées (verres), courbure qui relève, pic de longueur avant le coin externe.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Observer d'abord assise, tête droite, puis allongée : la gravité modifie la lecture des paupières.</li>
<li>Lumière neutre et diffuse, visage démaquillé sans produit gras, lunettes portées puis retirées, lentilles retirées.</li>
<li>Toujours du global (visage) au détail (cil), en mesurant les longueurs par zone.</li>
<li>Toute anomalie du bord libre stoppe l'analyse : report et orientation médicale, sans diagnostic.</li>
</ul></div>`,
  },
  {
    title: "2.3 – Morphologies du visage et proportions",
    content: `<h3>Pourquoi regarder tout le visage pour travailler les cils</h3>
<p>Les cils encadrent l'œil, mais l'œil s'inscrit dans un visage. Une frange de cils très étirée vers l'extérieur n'a pas le même effet sur un visage étroit et long que sur un visage large et court. L'analyse du visage ne détermine pas seule le mapping (la forme de l'œil et le cil naturel pèsent davantage), mais elle permet d'éviter les contresens et d'affiner l'effet.</p>
<h3>Les repères de proportion utiles en cabine</h3>
<ul>
<li><strong>Les trois tiers verticaux</strong> : de la racine des cheveux aux sourcils, des sourcils à la base du nez, de la base du nez au menton. Un tiers moyen court donne l'impression d'yeux proches des sourcils ; un tiers moyen long allonge le visage.</li>
<li><strong>Les cinq « largeurs d'œil »</strong> : sur un visage aux proportions dites équilibrées, la largeur du visage au niveau des yeux correspond à environ cinq largeurs d'œil, et l'espace entre les deux coins internes à environ une largeur d'œil. Plus petit : yeux rapprochés ; plus grand : yeux écartés.</li>
<li><strong>L'axe des yeux</strong> : une ligne tracée du coin interne au coin externe. Montante, elle donne un regard « en amande » dynamique ; descendante, un regard tombant ; horizontale, un regard neutre.</li>
<li><strong>La position du sourcil</strong> : un sourcil bas réduit l'espace visible de la paupière et limite la longueur d'extension raisonnable ; un sourcil haut laisse de la place à une courbure plus marquée.</li>
</ul>
<p>Ces proportions sont des repères d'observation, pas une norme de beauté. Il ne s'agit jamais de « corriger » un visage jugé imparfait, mais de comprendre comment l'œil sera perçu pour proposer un effet cohérent avec ce que souhaite la cliente.</p>
<h3>Les grandes formes de visage et leurs conséquences pour le regard</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Forme dominante</th><th>Description</th><th>Effet de cils souvent cohérent</th><th>À manier avec prudence</th></tr>
<tr><td>Ovale</td><td>Front légèrement plus large que le menton, pommettes douces, proportions harmonieuses</td><td>La plupart des effets ; on suit surtout la forme de l'œil</td><td>Excès de longueur qui « durcit » un visage doux</td></tr>
<tr><td>Rond</td><td>Largeur et hauteur proches, joues pleines, angles peu marqués</td><td>Effet qui étire légèrement vers l'extérieur (œil de chat modéré, écureuil)</td><td>Effet poupée très marqué au centre, qui arrondit encore</td></tr>
<tr><td>Long / rectangulaire</td><td>Hauteur nettement supérieure à la largeur, front haut</td><td>Effet plus ouvert au centre (poupée douce) qui élargit visuellement le regard</td><td>Œil de chat très étiré qui accentue la longueur du visage</td></tr>
<tr><td>Carré</td><td>Mâchoire marquée, front et mâchoire de largeur proche</td><td>Effet naturel ou écureuil avec transitions douces qui adoucissent</td><td>Ruptures nettes de longueur qui ajoutent de la dureté</td></tr>
<tr><td>Cœur / triangle inversé</td><td>Front large, menton fin</td><td>Effet naturel à écureuil, centré sur l'ouverture du regard</td><td>Volume visuel trop concentré en externe</td></tr>
<tr><td>Losange</td><td>Pommettes larges, front et menton étroits</td><td>Effet poupée doux ou naturel</td><td>Étirement latéral fort qui prolonge les pommettes</td></tr>
</table>
<h3>Symétrie et asymétrie du visage</h3>
<p>Aucun visage n'est parfaitement symétrique. Ce qui compte en cabine, c'est l'asymétrie <strong>visible à distance normale</strong> : un sourcil plus haut, une paupière plus couverte d'un côté, un œil plus petit. Les extensions permettent de compenser légèrement (par exemple 1 mm de plus sur l'œil le plus petit, ou une courbure un peu plus marquée du côté où la paupière couvre davantage), mais elles ne corrigent pas une asymétrie importante. Si la cliente découvre une asymétrie qu'elle n'avait pas remarquée, formulez-le avec tact : « Votre œil gauche est un tout petit peu plus couvert par la paupière ; je vais adapter la courbure de ce côté pour que le résultat paraisse identique. »</p>
<h3>L'âge et la peau autour de l'œil</h3>
<p>Avec l'âge, la peau de la paupière perd de sa tonicité, le pli descend et peut recouvrir la paupière mobile (dermatochalasis, terme médical que vous n'utiliserez pas avec la cliente et dont vous ne poserez jamais le diagnostic). Les cils deviennent souvent plus fins, plus clairs et moins nombreux. Conséquences pratiques :</p>
<ul>
<li>privilégier des courbures qui dégagent le cil du pli (C, CC, voire L sur la zone couverte), plutôt que des longueurs supplémentaires qui disparaîtraient sous la peau ;</li>
<li>réduire l'épaisseur et la longueur pour ne pas fatiguer des cils fragilisés ;</li>
<li>pour un rehaussement, choisir des temps de pose courts et un pad adapté à des cils plus courts (voir section 2.10) ;</li>
<li>manipuler la peau avec douceur : pas de traction sur la paupière pour isoler ou pour poser le pad.</li>
</ul>
<p>C'est la situation de Mme Duval (fictive, 68 ans) : cils fragilisés, peau fine. Pour elle, le diagnostic du visage confirme qu'une pose d'extensions apporterait peu et fatiguerait le cil ; l'option à discuter sera un rehaussement doux, ou rien.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Les proportions (trois tiers, cinq largeurs d'œil, axe de l'œil, position du sourcil) sont des repères d'observation, pas des normes de beauté.</li>
<li>La forme du visage affine l'effet ; la forme de l'œil et le cil naturel le déterminent.</li>
<li>Une légère asymétrie se compense par la courbure ou 1 mm de longueur ; une asymétrie importante ne se corrige pas avec des cils.</li>
<li>Avec l'âge : courbure plutôt que longueur, épaisseur réduite, gestes doux sur la peau.</li>
</ul></div>`,
  },
  {
    title: "2.4 – Formes et typologies des yeux : effet recommandé et effet à éviter",
    content: `<h3>Décrire un œil avec un vocabulaire commun</h3>
<p>Pour que le mapping soit compréhensible par une collègue qui fera la retouche, la forme de l'œil doit être notée avec les mêmes mots à chaque fois. Un œil peut cumuler plusieurs caractéristiques : par exemple « rond et rapproché » (Sophie) ou « en amande avec paupière tombante » (Nora). On décrit alors chaque caractéristique, puis on hiérarchise : celle qui a le plus d'impact visuel guide le mapping.</p>
<h3>Les typologies et leurs repères d'identification</h3>
<ul>
<li><strong>Œil en amande</strong> : plus long que haut, coins interne et externe légèrement effilés, iris partiellement couvert en haut et en bas par les paupières. Forme très polyvalente.</li>
<li><strong>Œil rond</strong> : hauteur importante par rapport à la largeur, blanc de l'œil souvent visible au-dessus ou au-dessous de l'iris, paupière mobile bien dégagée.</li>
<li><strong>Œil tombant</strong> : coin externe plus bas que le coin interne ; l'axe de l'œil descend vers l'extérieur.</li>
<li><strong>Œil enfoncé</strong> : globe situé en retrait dans l'orbite, arcade sourcilière proéminente, paupière mobile peu visible, ombre naturelle sous l'arcade.</li>
<li><strong>Œil globuleux ou proéminent</strong> : globe qui avance, paupière mobile très visible et bombée. Attention : on ne qualifie pas cliniquement un œil ; si la proéminence est récente ou associée à une gêne, c'est un motif d'orientation vers un médecin, pas une donnée esthétique.</li>
<li><strong>Yeux rapprochés</strong> : espace entre les coins internes inférieur à la largeur d'un œil.</li>
<li><strong>Yeux écartés</strong> : espace entre les coins internes supérieur à la largeur d'un œil.</li>
<li><strong>Œil bridé / monolid</strong> : absence de pli palpébral visible (paupière lisse) ; les cils sont souvent courts, droits, orientés vers le bas, parfois cachés par la peau.</li>
<li><strong>Paupière tombante</strong> : le pli recouvre tout ou partie de la paupière mobile, souvent sur le tiers externe ; fréquent avec l'âge, mais aussi constitutionnel.</li>
<li><strong>Asymétrie</strong> : différence de taille, d'ouverture, de hauteur ou de couverture de paupière entre les deux yeux.</li>
</ul>
<h3>Tableau de synthèse : effet recommandé / à éviter</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Typologie</th><th>Objectif visuel</th><th>Effet et réglages souvent recommandés</th><th>À éviter</th></tr>
<tr><td>Amande</td><td>Respecter la forme, qui convient à presque tout</td><td>Naturel, écureuil ou œil de chat selon le souhait ; courbure C</td><td>Surcharge en longueur qui fait perdre la finesse de l'amande</td></tr>
<tr><td>Rond</td><td>Allonger le regard, l'étirer en largeur</td><td>Œil de chat modéré ou écureuil ; longueurs croissantes vers l'extérieur ; courbure C (B en externe si l'on veut un effet plus horizontal)</td><td>Effet poupée (pic au centre), qui arrondit encore l'œil</td></tr>
<tr><td>Tombant</td><td>Relever l'axe, ouvrir sans souligner la descente</td><td>Pic de longueur avant le coin externe (aux deux tiers) puis légère décroissance ; courbure plus relevée (CC, voire L) sur le tiers externe</td><td>Longueurs maximales au coin externe et courbures faibles : elles prolongent la ligne qui descend</td></tr>
<tr><td>Enfoncé</td><td>Faire sortir le cil de l'ombre de l'arcade</td><td>Courbure marquée (CC, D) ou L pour dégager ; longueurs modérées ; effet ouvert au centre</td><td>Longueurs excessives qui touchent l'arcade ou les lunettes ; courbure J/B invisible</td></tr>
<tr><td>Globuleux / proéminent</td><td>Ne pas accentuer la projection</td><td>Courbure douce (B, C) ; longueurs modérées ; effet naturel</td><td>Courbures très fortes (D) et longueurs importantes qui projettent le regard vers l'avant</td></tr>
<tr><td>Rapprochés</td><td>Élargir visuellement l'espace entre les yeux</td><td>Longueurs courtes au coin interne, augmentation progressive vers l'extérieur ; œil de chat modéré</td><td>Extensions longues au coin interne, qui ferment l'espace</td></tr>
<tr><td>Écartés</td><td>Rapprocher visuellement le regard</td><td>Effet poupée ou naturel ; longueurs un peu plus présentes vers le centre et le tiers interne</td><td>Œil de chat très étiré qui éloigne encore les yeux</td></tr>
<tr><td>Bridé / monolid</td><td>Rendre visible un cil qui se cache sous la peau</td><td>Courbure L ou CC/D selon la direction des cils ; longueurs modérées ; souvent effet ouvert au centre</td><td>Courbure J ou B : le cil reste caché ; longueurs trop importantes qui piquent la paupière inférieure</td></tr>
<tr><td>Paupière tombante</td><td>Dégager le cil du pli</td><td>Courbure plus forte dans la zone couverte, longueurs à peine supérieures à la zone libre ; pour le rehaussement, pad adapté et bonne remontée</td><td>Ajouter de la longueur sous le pli : elle disparaît et alourdit</td></tr>
<tr><td>Asymétrie</td><td>Égaliser l'aspect final à distance</td><td>Mapping propre à chaque œil (1 mm ou une courbure de différence), vérification assise à distance</td><td>Copier le même mapping sur les deux yeux sans contrôle</td></tr>
</table>
<h3>Combiner plusieurs caractéristiques</h3>
<p>Le cas de Sophie (fictive) est typique : ses yeux sont <strong>ronds</strong> et <strong>rapprochés</strong>. Les deux caractéristiques convergent vers le même effet : des longueurs courtes au coin interne, une progression régulière jusqu'au coin externe, une courbure C. L'effet poupée, qui serait contre-indiqué à double titre, est écarté.</p>
<p>Le cas de Nora (fictive) est plus délicat : œil en amande, mais <strong>légèrement tombant</strong> avec une <strong>paupière qui couvre le tiers externe</strong>, et des lunettes. Le tombant interdit de placer la longueur maximale au coin externe ; la paupière demande une courbure qui relève dans cette même zone ; les lunettes limitent la longueur totale. La solution sera un effet écureuil doux, avec un pic aux deux tiers et une courbure plus relevée en externe.</p>
<h3>Les limites de la classification</h3>
<p>Ces typologies sont des outils de réflexion, pas des cases. Deux points de vigilance :</p>
<ul>
<li>ne réduisez jamais une cliente à une « forme d'œil » dans votre discours : on parle d'un regard, de ses atouts, de ce que l'on va mettre en valeur ;</li>
<li>un changement récent de la forme ou de l'aspect d'un œil (gonflement, rougeur, paupière qui descend brusquement) n'est pas une typologie, c'est un signal d'orientation médicale. C'est exactement ce qu'Inès observe chez Léa (fictive), dont les paupières sont gonflées un mois après une pose réalisée ailleurs : elle ne cherche pas la « forme » de ses yeux, elle arrête l'analyse.</li>
</ul>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Rond : étirer vers l'extérieur, éviter l'effet poupée.</li>
<li>Tombant : pic de longueur aux deux tiers, courbure plus relevée en externe, jamais la longueur maximale au coin externe.</li>
<li>Enfoncé, bridé/monolid, paupière tombante : la courbure (CC, D, L) compte plus que la longueur.</li>
<li>Rapprochés : court en interne ; écartés : présence vers le centre.</li>
<li>Un changement récent de l'aspect de l'œil n'est pas une morphologie : on reporte et on oriente.</li>
</ul></div>`,
  },
  {
    title: "2.5 – Analyser le cil naturel : le support de toute la prestation",
    content: `<h3>Le cil naturel décide de ce qui est possible</h3>
<p>L'extension se colle sur un cil vivant, le rehaussement modifie temporairement sa forme et la teinture le colore. Dans les trois cas, c'est le cil naturel qui porte le résultat et qui en subit les conséquences. Un cil surchargé, mal préparé ou trop sollicité peut casser, tomber prématurément et laisser des « trous » visibles pendant plusieurs semaines. L'analyse du cil naturel est donc le cœur du diagnostic.</p>
<h3>Rappel : le cycle pilaire du cil</h3>
<p>Chaque cil suit un cycle de vie indépendant de ses voisins. Les durées varient selon les sources et les personnes ; les ordres de grandeur suivants sont donnés à titre indicatif :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Phase</th><th>Durée approximative</th><th>Aspect du cil</th><th>Conséquence pour la prestation</th></tr>
<tr><td>Anagène (croissance)</td><td>Environ 30 à 45 jours</td><td>Court, fin, pointe effilée, parfois plus clair</td><td>Trop fragile pour une extension lourde ; on peut l'ignorer ou poser une extension très fine et courte s'il est assez long</td></tr>
<tr><td>Catagène (transition)</td><td>Environ 2 à 3 semaines</td><td>Croissance arrêtée, cil complet</td><td>Support utilisable</td></tr>
<tr><td>Télogène (repos)</td><td>Environ 3 à 4 mois</td><td>Cil mature, plus épais, de longueur maximale</td><td>Support principal des extensions ; il tombera naturellement à la fin de la phase, avec son extension</td></tr>
</table>
<p>On compte environ 80 à 150 cils supérieurs par œil. Comme les cils tombent et repoussent en permanence, une pose d'extensions perd progressivement de sa densité : c'est la raison des retouches, généralement toutes les 2 à 4 semaines. Ce rythme se décide dès le diagnostic : une cliente qui ne pourra pas revenir avant six semaines doit le savoir, car le résultat sera clairsemé bien avant.</p>
<h3>Les huit critères d'analyse</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Comment l'observer</th><th>Repères</th><th>Influence sur le protocole</th></tr>
<tr><td>Densité</td><td>Compter les cils sur un segment de quelques millimètres au centre, comparer les zones</td><td>Clairsemés / moyens / denses</td><td>Clairsemés : pose légère, épaisseur fine, mapping qui n'expose pas les trous. Denses : plus de supports disponibles, temps de pose plus long</td></tr>
<tr><td>Longueur</td><td>Mesure en mm par zone (interne, centre, externe)</td><td>Souvent 4–6 mm en interne, 7–10 mm au centre (très variable)</td><td>Détermine la longueur d'extension et la taille du pad</td></tr>
<tr><td>Diamètre</td><td>Observation à la loupe, comparaison avec des extensions de diamètre connu</td><td>Fin / moyen / épais</td><td>Détermine l'épaisseur maximale de l'extension (voir section 2.6)</td></tr>
<tr><td>Direction</td><td>Regard de face puis vers le bas</td><td>Vers le haut, à l'horizontale, vers le bas ; croisés ; en épi</td><td>Choix de la courbure ; difficulté d'isolation ; un cil orienté vers le bas demande une courbure plus forte</td></tr>
<tr><td>Courbure naturelle</td><td>Profil de l'œil, de côté</td><td>Droits / légèrement courbés / très courbés</td><td>Une extension trop droite sur un cil courbé « décolle » ; une extension trop courbée sur un cil droit crée une cassure</td></tr>
<tr><td>Couleur</td><td>Lumière neutre, à la loupe, base et pointes</td><td>Foncés / clairs / pointes claires</td><td>Cils clairs : la teinture peut suffire ou compléter ; base claire visible sous une extension noire</td></tr>
<tr><td>État</td><td>Recherche de cils cassés, abîmés, trous, résidus de colle, cils collés entre eux</td><td>Sain / fragilisé / abîmé</td><td>Cils fragilisés : prestation allégée, temps de rehaussement réduits, voire report</td></tr>
<tr><td>Proportion en pousse</td><td>Repérer les cils courts et effilés</td><td>Faible / moyenne / forte</td><td>Forte proportion : moins de supports, résultat moins dense, retouche plus rapprochée</td></tr>
</table>
<h3>Le cas des cils « en mauvais état » après une pose précédente</h3>
<p>Une cliente qui a déjà porté des extensions arrive parfois avec des cils cassés, des amas de colle ou des extensions résiduelles collées sur plusieurs cils à la fois. Avant toute nouvelle prestation, on évalue :</p>
<ul>
<li>l'état du bord libre et de la peau : rougeur, gonflement, démangeaisons ou écoulement imposent l'arrêt, le report et l'orientation médicale, quelle que soit l'insistance de la cliente ;</li>
<li>le nombre de cils sains disponibles ;</li>
<li>la nécessité d'une dépose complète (au produit de dépose prévu par le fabricant, selon sa notice) avant de reconstruire.</li>
</ul>
<p>Chez Léa (fictive), les paupières sont gonflées un mois après une pose faite ailleurs. Inès ne touche pas aux cils, ne propose ni dépose ni nouvelle pose ce jour-là, n'avance aucune explication sur la cause (elle n'est pas médecin) et conseille de consulter rapidement. Elle note dans la fiche ce qu'elle a observé et ce qu'elle a conseillé.</p>
<h3>Lecture comparée de trois clientes</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Nora (fictive)</th><th>Camille (fictive)</th><th>Sophie (fictive)</th></tr>
<tr><td>Densité</td><td>Clairsemés</td><td>Moyens</td><td>Denses</td></tr>
<tr><td>Longueur (int / centre / ext)</td><td>5 / 7 / 6 mm</td><td>5 / 7 / 7 mm</td><td>6 / 8 / 8 mm</td></tr>
<tr><td>Diamètre</td><td>Fin</td><td>Moyen</td><td>Moyen à épais</td></tr>
<tr><td>Direction</td><td>Droits, un peu tombants en externe</td><td>Droits, à l'horizontale</td><td>Légèrement relevés</td></tr>
<tr><td>Courbure</td><td>Faible</td><td>Quasi nulle</td><td>Moyenne</td></tr>
<tr><td>Couleur</td><td>Châtain, pointes claires</td><td>Clairs (blond)</td><td>Foncés</td></tr>
<tr><td>État</td><td>Quelques cils cassés</td><td>Sain</td><td>Sain</td></tr>
<tr><td>Proportion en pousse</td><td>Moyenne</td><td>Faible</td><td>Faible</td></tr>
<tr><td>Conséquence</td><td>Extensions fines et légères, pose partielle</td><td>Rehaussement + teinture plutôt qu'extensions</td><td>Extensions possibles, épaisseur classique</td></tr>
</table>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Huit critères : densité, longueur, diamètre, direction, courbure, couleur, état, proportion en pousse.</li>
<li>Cycle indicatif : anagène environ 30–45 jours, catagène environ 2–3 semaines, télogène environ 3–4 mois ; 80 à 150 cils supérieurs par œil ; retouche toutes les 2 à 4 semaines.</li>
<li>On pose sur des cils matures ; les cils en pousse ne supportent pas une extension lourde.</li>
<li>Gonflement, rougeur ou perte anormale : arrêt, report, orientation médicale, sans hypothèse sur la cause.</li>
</ul></div>`,
  },
];
