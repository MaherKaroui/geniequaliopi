import type { CourseChapter } from "../courseContent";

/** Support de cours RS7650 – 21 h (FORMA-SOUM) — chapitre 2, sections 2.6 à 2.9. */
export const SECTIONS_2_B: CourseChapter["sections"] = [
  {
    title: "2.6 – Caractéristiques des extensions et compatibilité avec le cil naturel",
    content: `<h3>Quatre paramètres, une seule règle</h3>
<p>Une extension se décrit par sa <strong>matière</strong> (et sa finition), sa <strong>courbure</strong>, son <strong>épaisseur</strong> (diamètre à la base) et sa <strong>longueur</strong>. Chaque paramètre modifie l'effet, mais deux d'entre eux, l'épaisseur et la longueur, modifient aussi le <strong>poids</strong> supporté par le cil naturel. La règle de base ne souffre pas d'exception : l'extension doit rester proportionnée au cil qui la porte. On ne surcharge jamais le cil naturel pour satisfaire une demande d'effet.</p>
<h3>Les matières</h3>
<p>Les extensions de cils utilisées en cabine sont, dans leur grande majorité, des fibres synthétiques de type <strong>PBT</strong> (polybutylène téréphtalate). Les appellations commerciales « soie » ou « vison » désignent le plus souvent des finitions de ce même type de fibre synthétique, plus mates ou plus souples, et non de la soie ou du poil animal. Lisez la fiche technique du fournisseur : elle indique la matière réelle.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Appellation courante</th><th>Réalité habituelle</th><th>Aspect</th><th>Usage typique</th></tr>
<tr><td>Classique / PBT</td><td>Fibre synthétique</td><td>Brillance moyenne, bonne tenue de courbure</td><td>Polyvalente</td></tr>
<tr><td>« Soie »</td><td>Fibre synthétique à finition plus brillante ou plus souple selon les marques</td><td>Plus brillante, effet un peu plus « maquillé »</td><td>Effet plus marqué, cils sains</td></tr>
<tr><td>« Vison »</td><td>Fibre synthétique à finition mate, souvent plus légère et plus souple</td><td>Mat, proche du cil naturel</td><td>Effet naturel, cils fins</td></tr>
</table>
<h3>Les courbures</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Courbure</th><th>Description</th><th>Effet</th><th>Indications fréquentes</th></tr>
<tr><td>J</td><td>Presque droite, très légère courbe en pointe</td><td>Allonge sans relever ; très naturel</td><td>Cils naturels droits qui veulent rester discrets ; rarement suffisante pour ouvrir le regard</td></tr>
<tr><td>B</td><td>Courbure légère</td><td>Naturel, léger relevé</td><td>Œil proéminent, effet discret, coin externe d'un œil de chat horizontal</td></tr>
<tr><td>C</td><td>Courbure moyenne</td><td>Relève et ouvre le regard ; la plus polyvalente</td><td>La majorité des poses cil à cil</td></tr>
<tr><td>CC</td><td>Courbure plus prononcée que C</td><td>Ouverture marquée</td><td>Cils tombants, paupière légèrement tombante, œil enfoncé</td></tr>
<tr><td>D</td><td>Courbure forte</td><td>Effet très ouvert, « recourbé »</td><td>Œil enfoncé, cils très tombants ; à manier avec prudence sur un œil proéminent</td></tr>
<tr><td>L</td><td>Base plate puis remontée en angle</td><td>Dégage le cil d'un pli de paupière ou d'une arcade, effet relevé franc</td><td>Monolid, paupière tombante, œil enfoncé, port de lunettes (le cil remonte au lieu d'avancer)</td></tr>
</table>
<p>La courbure de l'extension doit être compatible avec la direction et la courbure du cil naturel. Le contact entre l'extension et le cil se fait sur la partie basse du cil (sans toucher la peau, à environ 0,5 à 1 mm de la paupière). Si la base de l'extension ne suit pas le cil, la surface de collage diminue, la tenue baisse et l'extension se décolle ou tourne.</p>
<h3>Les épaisseurs</h3>
<p>Les épaisseurs disponibles vont d'environ 0,05 à 0,20 mm. En pose cil à cil classique, on travaille le plus souvent entre <strong>0,10 et 0,15 mm</strong> ; pour des cils fins, on descend à 0,07 voire moins. Les épaisseurs très fines (0,03 à 0,07) sont surtout utilisées pour les techniques de volume, qui ne font pas partie de cette formation. Une augmentation d'épaisseur augmente le poids bien plus vite qu'on ne le pense : à longueur égale, passer de 0,10 à 0,15 mm fait plus que doubler la quantité de matière, car la section d'une fibre ronde croît avec le carré de son diamètre.</p>
<h3>Les longueurs</h3>
<p>Les longueurs courantes vont de 6 à 15 mm. La longueur se choisit à partir de la longueur mesurée du cil naturel dans chaque zone. Repère pratique de cabine (non réglementaire, à adapter) : <strong>sur un cil sain, rester dans une fourchette de +2 à +3 mm au-delà du cil naturel ; sur un cil fin ou fragilisé, rester plus près de la longueur naturelle</strong> (+1 à +2 mm). Une extension beaucoup plus longue que son support crée un effet levier : à chaque clignement, elle tire sur le follicule.</p>
<h3>Tableau de compatibilité poids / cil naturel</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Cil naturel</th><th>Épaisseur conseillée (cil à cil)</th><th>Allongement indicatif</th><th>Courbures fréquentes</th><th>Remarques</th></tr>
<tr><td>Très fin, fragilisé, âge avancé</td><td>0,05 à 0,07 mm, ou pas d'extension</td><td>+1 mm au plus</td><td>B, C</td><td>Le rehaussement doux ou la teinture sont souvent plus adaptés (Mme Duval, fictive)</td></tr>
<tr><td>Fin</td><td>0,07 à 0,10 mm</td><td>+1 à +2 mm</td><td>C, CC, L selon paupière</td><td>Pose partielle sur les cils matures ; éviter les fibres brillantes lourdes (Nora, fictive)</td></tr>
<tr><td>Moyen</td><td>0,10 à 0,12 mm</td><td>+2 à +3 mm</td><td>B, C, CC</td><td>Cas le plus courant</td></tr>
<tr><td>Épais, sain</td><td>0,12 à 0,15 mm</td><td>+2 à +3 mm</td><td>C, CC, D</td><td>Résultat dense et défini (Sophie, fictive)</td></tr>
<tr><td>Cil en pousse (court, effilé)</td><td>Aucune, ou la plus fine et la plus courte du plateau</td><td>0 à +1 mm</td><td>Suivre la direction</td><td>Le plus souvent laissé libre</td></tr>
</table>
<p>Les épaisseurs supérieures à 0,15 mm (0,18 à 0,20 mm) ne se justifient que sur des cils naturels très épais et en bon état, pour un effet très marqué. Elles sont déconseillées dans une pose de première intention.</p>
<h3>Lire un plateau d'extensions</h3>
<p>Un plateau indique en général : la courbure, l'épaisseur, la longueur (ou un assortiment de longueurs), parfois la matière et le numéro de lot. Notez le lot et la référence dans la fiche cliente : en cas de réaction ou de défaut, vous saurez exactement ce qui a été posé. Pour la colle, notez aussi sa référence, son numéro de lot et sa date d'ouverture ; sa période après ouverture (PAO) et ses précautions figurent sur l'étiquetage prévu par l'article 19 du règlement (CE) n° 1223/2009.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>« Soie » et « vison » sont en général des finitions de fibres synthétiques (PBT) : lisez la fiche technique.</li>
<li>Courbures de la plus douce à la plus forte : J, B, C, CC, D ; L à base plate pour dégager d'un pli ou d'une arcade.</li>
<li>Cil à cil classique : 0,10 à 0,15 mm ; cils fins : 0,07 à 0,10 mm ; longueurs courantes 6 à 15 mm.</li>
<li>L'épaisseur pèse vite (la section croît avec le carré du diamètre) : jamais de surcharge du cil naturel.</li>
<li>Noter références et lots des extensions et de la colle dans la fiche cliente.</li>
</ul></div>`,
  },
  {
    title: "2.7 – Les effets classiques et la logique du mapping par zones",
    content: `<h3>Qu'est-ce qu'un « effet » ?</h3>
<p>Un effet est la répartition des longueurs (et parfois des courbures) le long de la ligne de cils. On le décrit en découpant chaque œil en zones, numérotées du coin interne vers le coin externe. La plupart des praticiennes travaillent en <strong>cinq zones</strong> sur la paupière supérieure ; certaines en utilisent davantage pour des transitions plus fines. Dans ce support, nous utilisons cinq zones de largeur à peu près égale :</p>
<ul>
<li><strong>Zone 1</strong> : coin interne (cils courts, souvent plus fins) ;</li>
<li><strong>Zone 2</strong> : tiers interne ;</li>
<li><strong>Zone 3</strong> : centre, au-dessus de la pupille quand la cliente regarde droit devant ;</li>
<li><strong>Zone 4</strong> : tiers externe, environ aux deux tiers de la ligne ;</li>
<li><strong>Zone 5</strong> : coin externe.</li>
</ul>
<p>Le point de référence de la zone 3 se repère cliente assise, regard droit : on marque sur le patch l'aplomb du centre de la pupille. C'est un repère plus fiable que le milieu géométrique de la paupière, surtout sur un œil asymétrique.</p>
<h3>Les cinq effets de base</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Effet</th><th>Répartition des longueurs</th><th>Rendu</th><th>Convient souvent à</th><th>Déconseillé pour</th></tr>
<tr><td>Naturel</td><td>Suit la ligne du cil naturel, en ajoutant 1 à 2 mm de façon homogène ; zone 1 plus courte</td><td>Discret, « mes cils en mieux »</td><td>Premières poses, clientes prudentes, cils fins</td><td>Quelqu'un qui attend un changement spectaculaire</td></tr>
<tr><td>Poupée (doll eye)</td><td>Longueur maximale en zone 3 (centre), décroissante vers les deux coins</td><td>Regard rond, ouvert, éveillé</td><td>Yeux en amande, yeux écartés, yeux enfoncés (avec courbure adaptée), visage long</td><td>Yeux ronds, yeux proéminents</td></tr>
<tr><td>Œil de biche</td><td>Montée progressive avec pic en zone 3–4, puis légère décroissance douce en zone 5</td><td>Doux, ouvert et un peu allongé ; intermédiaire entre poupée et chat</td><td>La plupart des yeux en amande, effet polyvalent</td><td>Yeux très ronds si le pic est trop central</td></tr>
<tr><td>Œil de chat (cat eye)</td><td>Longueurs croissantes jusqu'à la zone 5, qui porte la plus longue</td><td>Étiré, allongé, plus « graphique »</td><td>Yeux ronds, yeux rapprochés, yeux en amande</td><td>Yeux tombants (prolonge la descente), yeux écartés, visage long</td></tr>
<tr><td>Écureuil (squirrel)</td><td>Montée jusqu'à un pic en zone 4 (environ aux deux tiers), zone 5 nettement plus courte</td><td>Relève la queue de l'œil, effet « lifting » léger</td><td>Yeux tombants, paupière couvrant le tiers externe, yeux ronds</td><td>Rarement contre-indiqué ; à adapter si le pic tombe sous un pli</td></tr>
</table>
<h3>Les transitions : la clé d'un résultat homogène</h3>
<p>Un mapping n'est pas une suite de cinq blocs de longueurs différentes. À l'intérieur de chaque zone et entre deux zones, la longueur varie progressivement, en général de <strong>1 mm à la fois</strong>. Un saut de 2 mm ou plus entre deux cils voisins se voit à l'œil nu comme une marche. Les transitions trop brusques sont l'une des erreurs les plus fréquentes en début de pratique, et l'un des points que le jury observe lors de la mise en situation pratique.</p>
<p>On distingue souvent :</p>
<ul>
<li>la <strong>longueur de zone</strong>, notée sur le patch (par exemple « 9 ») : c'est la longueur dominante de la zone ;</li>
<li>les <strong>longueurs de transition</strong>, utilisées en bordure de zone (8 et 9 mélangés à la frontière entre une zone à 8 et une zone à 9).</li>
</ul>
<h3>Courbures mixtes</h3>
<p>Il est possible d'utiliser deux courbures sur un même œil, par exemple C sur les zones 1 à 3 et CC (ou L) sur les zones 4 et 5 pour une paupière qui couvre le tiers externe. On change alors de courbure en douceur, en mélangeant les deux sur quelques cils à la frontière. Le mapping doit l'indiquer clairement (par exemple « C » au-dessus des zones 1 à 3 et « CC » au-dessus des zones 4 et 5).</p>
<h3>Mapping et densité naturelle</h3>
<p>Le mapping indique des longueurs, mais il ne dit pas combien de cils recevront une extension. Sur des cils clairsemés, une pose légère (une partie seulement des cils matures, répartis régulièrement) peut paraître plus naturelle qu'une pose couvrant tous les cils, et elle préserve le support. On l'indique en marge du patch (« pose légère, environ un cil sur deux en zones 1–2 »). Pour une pose complète, chaque cil naturel mature reçoit une extension, sans jamais en coller deux ensemble : l'isolation sera travaillée au module 4.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Cinq zones du coin interne (1) au coin externe (5) ; repère de la zone 3 à l'aplomb de la pupille, cliente assise.</li>
<li>Naturel, poupée (pic au centre), œil de biche (pic zone 3–4 doux), œil de chat (pic au coin externe), écureuil (pic aux deux tiers, coin externe plus court).</li>
<li>Transitions de 1 mm entre cils voisins ; jamais de « marche » de 2 mm ou plus.</li>
<li>Courbures mixtes possibles, à indiquer sur le patch et à mélanger en frontière de zone.</li>
</ul></div>`,
  },
  {
    title: "2.8 – Construire un mapping pas à pas : exemples chiffrés pour Nora et Sophie",
    content: `<h3>La méthode en huit étapes</h3>
<ol>
<li><strong>Vérifier que la prestation est possible</strong> : questionnaire de contre-indications signé, bord libre sain, consentement à l'observation et, si besoin, à la photo.</li>
<li><strong>Relire la grille de diagnostic</strong> : forme de l'œil, axe, écart, paupière, mesures du cil naturel par zone, diamètre, mode de vie.</li>
<li><strong>Choisir l'effet</strong> en croisant la morphologie et la demande exprimée (section 2.4 et 2.7).</li>
<li><strong>Fixer les paramètres matériels</strong> : matière/finition, courbure(s), épaisseur, puis longueurs à partir des mesures (section 2.6).</li>
<li><strong>Poser le patch</strong> de protection sous les cils inférieurs (sans toucher le globe oculaire), cliente allongée, yeux fermés, et marquer les repères : coins interne et externe, aplomb de la pupille (repéré auparavant assise).</li>
<li><strong>Dessiner les zones</strong> au feutre adapté sur le patch, puis inscrire la longueur dominante de chaque zone et la courbure au-dessus.</li>
<li><strong>Annoncer et faire valider</strong> le mapping à la cliente (avant la pose des patchs si l'on montre un croquis sur papier, ou en le lui décrivant), en rappelant ce qu'il apportera et ses limites.</li>
<li><strong>Contrôler en cours de pose</strong> : à mi-parcours, faire asseoir la cliente si besoin pour vérifier la symétrie et l'effet à distance ; ajuster d'1 mm si nécessaire.</li>
</ol>
<h3>Exemple 1 : Nora (fictive) – pose cil à cil légère</h3>
<p><strong>Rappel du diagnostic</strong> : 44 ans, yeux en amande légèrement tombants, pli de paupière couvrant le tiers externe, lunettes portées toute la journée (cils à 8–9 mm du verre), cils fins et clairsemés, châtains à pointes claires, mesurés 5 / 7 / 6 mm (interne / centre / externe), quelques cils cassés, proportion moyenne de cils en pousse. Demande : « avoir l'air moins fatiguée, sans que ça se voie trop ».</p>
<p><strong>Raisonnement</strong> :</p>
<ul>
<li>œil tombant + paupière qui couvre le tiers externe : effet <strong>écureuil</strong> doux, pic en zone 4, zone 5 plus courte ; on écarte l'œil de chat ;</li>
<li>courbure qui relève : <strong>C</strong> sur les zones 1 à 3, <strong>CC</strong> sur les zones 4 et 5 pour dégager le cil du pli ;</li>
<li>cils fins : épaisseur <strong>0,07 à 0,10 mm</strong> ; Inès retient 0,10 mm sur les cils matures les plus solides du centre et 0,07 mm ailleurs, finition mate ;</li>
<li>longueurs : +1 à +2 mm sur le naturel, et vérification de la distance aux verres ; une courbure plus forte fait remonter le cil plutôt que de l'avancer vers la lunette ;</li>
<li>couleur : brun foncé plutôt que noir intense, pour rester naturel avec des cils châtains ;</li>
<li>densité : pose légère, sans couvrir les cils en pousse ni les cils cassés.</li>
</ul>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Zone</th><th>Cil naturel mesuré</th><th>Longueur d'extension</th><th>Courbure</th><th>Épaisseur</th><th>Transitions</th></tr>
<tr><td>1 – coin interne</td><td>5 mm</td><td>6 mm</td><td>C</td><td>0,07</td><td>6 puis 7 en frontière</td></tr>
<tr><td>2 – tiers interne</td><td>6 mm</td><td>7 mm</td><td>C</td><td>0,07</td><td>7 puis 8 en frontière</td></tr>
<tr><td>3 – centre</td><td>7 mm</td><td>8 mm</td><td>C</td><td>0,10</td><td>8 puis 9 en frontière</td></tr>
<tr><td>4 – deux tiers</td><td>7 mm</td><td>9 mm</td><td>CC</td><td>0,07 à 0,10 selon le cil</td><td>pic à 9, puis 8 en frontière</td></tr>
<tr><td>5 – coin externe</td><td>6 mm</td><td>8 mm (7 sur les derniers cils)</td><td>CC</td><td>0,07</td><td>décroissance douce</td></tr>
</table>
<p><strong>Ce qu'Inès dit à Nora</strong> : « Je vous propose un effet qui remonte légèrement le coin de l'œil : les cils les plus longs seront un peu avant le coin, pas tout au bout, sinon ils tireraient votre regard vers le bas. Je reste à 9 mm au maximum pour qu'ils ne touchent pas vos verres. Comme vos cils sont fins, je n'en équipe qu'une partie, avec des extensions très légères : ce sera naturel et vos cils ne seront pas fatigués. » Le dessin sur patch porte : 6 – 7 – 8 – 9 – 8, « C » au-dessus des zones 1 à 3, « CC » au-dessus des zones 4–5, « pose légère, 0,07/0,10, brun foncé ».</p>
<h3>Exemple 2 : Sophie (fictive) – mapping étiré pour yeux ronds et rapprochés</h3>
<p><strong>Rappel du diagnostic</strong> : 36 ans, visage plutôt rond, yeux ronds et rapprochés, sourcils assez hauts, cils denses, foncés, moyens à épais, légèrement relevés, mesurés 6 / 8 / 8 mm, en bon état. Mode de vie : nage trois fois par semaine en piscine. Demande : « des cils qui se voient, mais qui ne fassent pas poupée ».</p>
<p><strong>Raisonnement</strong> :</p>
<ul>
<li>yeux ronds + rapprochés : longueurs courtes en zone 1, progression régulière jusqu'à la zone 5 : <strong>œil de chat modéré</strong> ; l'effet poupée est exclu ;</li>
<li>cils sains et denses : épaisseur <strong>0,12 mm</strong> (0,15 possible sur les cils les plus épais du centre, mais Inès reste à 0,12 pour une première pose et pour limiter la contrainte liée aux nombreuses sorties de piscine) ;</li>
<li>courbure <strong>C</strong> sur l'ensemble ; Inès envisage un B sur les tout derniers cils pour accentuer l'étirement horizontal, mais garde un C pour la tenue de courbure à l'eau ;</li>
<li>longueurs : +2 à +3 mm sur le naturel ;</li>
<li>natation : la colle demande un délai sans contact prolongé avec l'eau (souvent 24 à 48 heures selon la notice du fabricant), et le chlore ainsi que les frottements des lunettes de natation peuvent réduire la tenue. Sophie doit le savoir avant de choisir (voir section 2.9).</li>
</ul>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Zone</th><th>Cil naturel mesuré</th><th>Longueur d'extension</th><th>Courbure</th><th>Épaisseur</th></tr>
<tr><td>1 – coin interne</td><td>6 mm</td><td>8 mm</td><td>C</td><td>0,12</td></tr>
<tr><td>2 – tiers interne</td><td>7 mm</td><td>9 mm</td><td>C</td><td>0,12</td></tr>
<tr><td>3 – centre</td><td>8 mm</td><td>10 mm</td><td>C</td><td>0,12</td></tr>
<tr><td>4 – deux tiers</td><td>8 mm</td><td>11 mm</td><td>C</td><td>0,12</td></tr>
<tr><td>5 – coin externe</td><td>8 mm</td><td>11 mm, 12 mm sur les 3 à 4 derniers cils matures et solides</td><td>C</td><td>0,12</td></tr>
</table>
<p>Inès vérifie un point : en zone 5, 12 mm représente +4 mm sur un cil de 8 mm, au-delà du repère de +2 à +3 mm. Elle ne l'accepte que sur les cils les plus épais et les plus longs de la zone (ceux qui mesurent en réalité 9 mm), et le note sur le patch. Sur les autres, elle reste à 11 mm. C'est la logique de toute la méthode : l'effet s'adapte au cil, jamais l'inverse.</p>
<h3>Le dessin sur patch : conventions de L'Atelier Prunelle</h3>
<ul>
<li>feutre fin non gras, encre adaptée au contact cutané, jamais sur la peau ;</li>
<li>traits verticaux pour séparer les zones, repère « P » à l'aplomb de la pupille ;</li>
<li>chiffre de longueur au centre de chaque zone, courbure au-dessus, épaisseur en marge ;</li>
<li>mention « D » ou « G » sur chaque patch : les deux mappings peuvent différer en cas d'asymétrie ;</li>
<li>photo du patch annoté (avec accord) ou recopie dans la fiche cliente pour la retouche.</li>
</ul>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Huit étapes : contrôle, relecture du diagnostic, effet, paramètres, patch et repères, dessin, validation par la cliente, contrôle en cours de pose.</li>
<li>Nora (fictive) : écureuil doux 6–7–8–9–8, C puis CC, 0,07/0,10, pose légère, 9 mm maximum à cause des lunettes.</li>
<li>Sophie (fictive) : œil de chat modéré 8–9–10–11–11/12, C, 0,12, avec un dépassement du repère seulement sur les cils qui le supportent.</li>
<li>Chaque œil a son patch annoté (D/G) et le mapping est reporté dans la fiche cliente.</li>
</ul></div>`,
  },
  {
    title: "2.9 – Choisir la technique : extension cil à cil, rehaussement, teinture ou abstention",
    content: `<h3>Une décision, pas une préférence</h3>
<p>La compétence C1 se termine par le choix de la technique. Ce choix ne dépend ni de la prestation la plus rentable, ni de celle que la praticienne préfère réaliser, mais d'un raisonnement en trois temps : <strong>la prestation est-elle sûre ?</strong>, <strong>le cil naturel peut-il la supporter ?</strong>, <strong>répond-elle à la demande et au mode de vie de la cliente ?</strong></p>
<h3>Les options et ce qu'elles apportent</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Technique</th><th>Ce qu'elle apporte</th><th>Ce qu'elle n'apporte pas</th><th>Durée indicative du résultat</th><th>Contraintes</th></tr>
<tr><td>Extension cil à cil</td><td>Longueur, épaisseur visuelle, courbure, effet choisi</td><td>Ne crée pas de cils là où il n'y en a pas</td><td>Retouche toutes les 2 à 4 semaines</td><td>Colle (sensibilisation possible), entretien quotidien, délai avant contact prolongé avec l'eau selon la notice, frottements à éviter</td></tr>
<tr><td>Rehaussement</td><td>Courbure et ouverture du regard à partir des cils naturels</td><td>Pas de longueur ni de densité supplémentaires</td><td>Souvent quelques semaines, au rythme du renouvellement des cils (indication de la notice)</td><td>Produits de mise en forme (thioglycolates ou cystéamine) à usage professionnel ; temps à adapter ; délai sans eau selon la notice</td></tr>
<tr><td>Teinture de cils</td><td>Couleur, visibilité des pointes claires</td><td>Pas de courbure ni de longueur</td><td>Quelques semaines, selon la repousse</td><td>Colorants encadrés par les annexes du règlement (CE) n° 1223/2009, usage professionnel, test préalable conforme à la notice</td></tr>
<tr><td>Rehaussement + teinture</td><td>Courbure et couleur : effet « mascara » naturel</td><td>Pas de longueur ajoutée</td><td>Quelques semaines</td><td>Cumul de deux produits : ordre et délais selon les notices</td></tr>
<tr><td>Abstention / report</td><td>Sécurité de la cliente, confiance durable</td><td>Pas de prestation ce jour-là</td><td>—</td><td>Expliquer, tracer, orienter vers un médecin si un signe le justifie</td></tr>
</table>
<h3>L'arbre de décision de L'Atelier Prunelle</h3>
<p>Inès suit cet arbre, question après question. Dès qu'une branche mène à « report », on ne va pas plus loin.</p>
<ol>
<li><strong>Le questionnaire de contre-indications révèle-t-il un motif d'exclusion ?</strong> (conjonctivite, orgelet, chalazion, blépharite, kératite, sécheresse oculaire importante, chirurgie oculaire récente, chimiothérapie, trichotillomanie, allergie connue aux cyanoacrylates, au latex ou aux colorants, traitement par isotrétinoïne...)<br>→ Oui : <strong>report et orientation médicale</strong> ; pas de prestation. → Non : question 2.</li>
<li><strong>L'observation montre-t-elle un signe anormal</strong> (rougeur, gonflement, écoulement, croûtes, démangeaisons) ?<br>→ Oui : <strong>report et orientation médicale</strong>. → Non : question 3.</li>
<li><strong>Existe-t-il une précaution particulière</strong> (grossesse, yeux sensibles, lentilles, antécédent de réaction à un autre cosmétique, âge avancé avec cils fragilisés) ?<br>→ Oui : prestation possible seulement si la précaution est gérable (test préalable, produits et temps adaptés, information renforcée) et si la cliente y consent ; sinon report. → Non : question 4.</li>
<li><strong>Le cil naturel est-il assez solide et assez long pour porter une extension ?</strong><br>→ Non : rehaussement et/ou teinture, ou rien. → Oui : question 5.</li>
<li><strong>La demande porte-t-elle sur la longueur et la densité visuelle, ou sur la courbure et la couleur ?</strong><br>→ Longueur/densité : extension cil à cil (question 6). → Courbure : rehaussement. → Couleur : teinture. → Courbure + couleur : rehaussement + teinture.</li>
<li><strong>Le mode de vie est-il compatible avec des extensions ?</strong> (retouches toutes les 2 à 4 semaines possibles, entretien quotidien accepté, sport aquatique, frottements, sommeil sur le visage, démaquillage à l'huile)<br>→ Oui : extension cil à cil avec le mapping adapté. → Non ou partiellement : proposer l'alternative (rehaussement + teinture) en expliquant pourquoi, et laisser la cliente choisir en connaissance de cause.</li>
</ol>
<h3>Application aux cinq clientes du fil rouge (fictives)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Cliente</th><th>Points décisifs</th><th>Décision d'Inès</th></tr>
<tr><td>Léa, 31 ans</td><td>Paupières gonflées un mois après une pose faite ailleurs (question 2)</td><td><strong>Aucune prestation</strong>, ni pose, ni dépose, ni rehaussement. Report et conseil de consulter un médecin rapidement ; observation et conseil tracés dans la fiche. Inès ne formule aucune hypothèse sur la cause et ne critique pas la collègue qui a posé.</td></tr>
<tr><td>Camille, 27 ans</td><td>Lentilles, yeux sensibles (question 3) ; cils droits et clairs (question 5 : courbure + couleur)</td><td>Rehaussement + teinture, après test préalable de la teinture conforme à la notice, lentilles retirées pendant la prestation, temps adaptés à des cils clairs et sains mais à un œil sensible (section 2.10).</td></tr>
<tr><td>Nora, 44 ans</td><td>Cils fins mais solides en partie (question 4), demande de présence et d'ouverture (question 5), lunettes</td><td>Extension cil à cil légère, mapping écureuil doux (section 2.8). Alternative présentée : rehaussement + teinture si elle ne peut pas revenir régulièrement.</td></tr>
<tr><td>Sophie, 36 ans</td><td>Cils denses et sains ; demande de longueur ; piscine trois fois par semaine (question 6)</td><td>Les deux options lui sont présentées honnêtement : extensions (mapping œil de chat modéré, tenue probablement réduite par la piscine, délai sans eau après la pose, retouches régulières) ou rehaussement + teinture (bonne tolérance à la natation après le délai de la notice, mais pas de longueur). Sophie choisit en connaissance de cause.</td></tr>
<tr><td>Mme Duval, 68 ans</td><td>Cils fragilisés (question 4), malentendante (communication)</td><td>Pas d'extensions. Rehaussement doux à temps réduits si les cils le permettent après observation à la loupe, ou rien ; explication écrite et visuelle adaptée à sa surdité.</td></tr>
</table>
<h3>Ne pas confondre précaution et contre-indication</h3>
<p>La grossesse, par exemple, est traitée comme une <strong>précaution</strong> : les changements hormonaux peuvent modifier la tenue et la réactivité, et la position allongée prolongée peut être inconfortable. On en parle avec la cliente, on adapte ou on reporte selon son souhait et selon les notices des produits ; on ne pose pas de diagnostic et on ne donne pas d'avis médical. À l'inverse, une allergie connue aux cyanoacrylates est une <strong>contre-indication</strong> à toute pose d'extensions avec ce type de colle.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Trois questions dans l'ordre : sûre ? supportable par le cil ? adaptée à la demande et au mode de vie ?</li>
<li>Tout signe anormal ou contre-indication : report et orientation médicale, sans diagnostic (Léa, fictive).</li>
<li>Extension = longueur et densité visuelle ; rehaussement = courbure ; teinture = couleur.</li>
<li>Quand deux options sont possibles, on les présente honnêtement et la cliente choisit (Sophie, fictive).</li>
</ul></div>`,
  },
];
