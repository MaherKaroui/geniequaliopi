import type { CourseChapter } from "../courseContent";

/** Chapitre 1 Lissage brésilien – 13 h : sections 1.5 à 1.7. */
export const SECTIONS_1_B: CourseChapter["sections"] = [
  {
    title: "1.5 – Les natures de cheveux, dont les cheveux texturés",
    content: `<h3>Décrire un cheveu avec les bons mots</h3>
<p>Pour réaliser un diagnostic, il faut un vocabulaire commun. On décrit un cheveu selon plusieurs critères indépendants les uns des autres : sa <strong>forme</strong> (raide, ondulé, bouclé, frisé, crépu), son <strong>diamètre</strong> (fin, moyen, épais), sa <strong>densité</strong> (nombre de cheveux sur le crâne), sa <strong>porosité</strong>, son <strong>élasticité</strong> et son <strong>état</strong> (naturel, coloré, décoloré, défrisé, abîmé). Un cheveu peut être à la fois crépu et fin, raide et épais, bouclé et très dense. Ne confondez pas ces critères : un cheveu crépu n'est pas forcément épais, un cheveu très dense n'est pas forcément épais non plus.</p>
<h3>La forme du cheveu</h3>
<p>La forme du cheveu dépend surtout de la forme du follicule et de la section de la tige. Plus le follicule est courbé et plus la section est aplatie (elliptique), plus le cheveu s'enroule.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Forme</th><th>Aspect</th><th>Section de la tige (tendance)</th><th>Comportement habituel</th></tr>
<tr><td>Raide</td><td>Tombe droit, sans ondulation</td><td>Plutôt ronde</td><td>Le sébum descend facilement le long de la tige : racines qui graissent vite, longueurs souvent bien nourries</td></tr>
<tr><td>Ondulé</td><td>Vagues souples en S, plus ou moins marquées</td><td>Légèrement ovale</td><td>Frisottis par temps humide ; le lissage donne en général un résultat très lisse</td></tr>
<tr><td>Bouclé</td><td>Boucles définies, en spirales larges à moyennes</td><td>Ovale</td><td>Volume, frisottis, sécheresse des longueurs ; résultat lisse ou très discipliné selon le produit</td></tr>
<tr><td>Frisé</td><td>Spirales serrées, ressort marqué</td><td>Aplatie</td><td>Fort volume, rétrécissement important au séchage, sécheresse ; le lissage apporte surtout une détente et une discipline</td></tr>
<tr><td>Crépu</td><td>Zigzags ou spirales très serrées, souvent mêlés sur une même tête</td><td>Très aplatie, irrégulière</td><td>Très fort rétrécissement, grande fragilité mécanique, sécheresse ; le lissage brésilien réduit le volume et facilite le coiffage, il ne rend pas le cheveu raide comme un défrisage</td></tr>
</table>
<p>Dans les salons, on rencontre souvent une classification par chiffres et lettres (1 pour raide, 2 pour ondulé, 3 pour bouclé, 4 pour crépu, avec des sous-catégories A, B, C). Elle est pratique pour communiquer avec la cliente, qui la connaît souvent, mais ce n'est pas une classification scientifique : elle ne dit rien de la porosité, du diamètre ni de la densité, qui comptent pourtant davantage pour la sécurité de la prestation. Une même tête présente d'ailleurs souvent plusieurs textures : nuque plus frisée, dessus plus ondulé, contour plus fin.</p>
<h3>Les cheveux texturés : bouclés, frisés et crépus</h3>
<p>On regroupe sous le terme de <strong>cheveux texturés</strong> les cheveux bouclés, frisés et crépus, dont les cheveux dits afro. Ils représentent une part importante de la clientèle d'un salon comme la Maison Kalia, et ils demandent une connaissance spécifique.</p>
<p><strong>Une fibre plus fragile qu'elle n'en a l'air.</strong> Un cheveu crépu donne une impression de force : il est volumineux, il « tient » la coiffure. En réalité, chaque cheveu présente, à chaque courbure, des zones où la fibre est plus mince et où la cuticule est plus sollicitée. Ce sont des points de fragilité : c'est là que le cheveu casse lors d'un démêlage brutal, d'une traction ou d'une agression chimique ou thermique.</p>
<p><strong>Une sécheresse naturelle.</strong> Le sébum descend difficilement le long d'une tige qui s'enroule sur elle-même : les longueurs et les pointes sont moins protégées et souvent plus sèches. Les cheveux texturés ont donc besoin d'hydratation et de nutrition régulières, et supportent mal les shampoings décapants répétés.</p>
<p><strong>Le rétrécissement.</strong> Un cheveu crépu mouillé puis séché à l'air peut paraître beaucoup plus court que sa longueur réelle. Pour évaluer la longueur, on étire doucement une mèche ; pour estimer la quantité de produit et la durée de la prestation, on raisonne sur la longueur étirée.</p>
<p><strong>Les zones de tension.</strong> Les tresses serrées, les tissages, les perruques fixées, les queues de cheval tirées et les poses de rajouts répétées exercent une traction sur le contour du visage, les tempes et la nuque. Ces zones peuvent être clairsemées, avec des cheveux plus fins et plus courts. On les observe avec attention : elles demandent une manipulation douce, un fer passé avec prudence, et parfois de renoncer à traiter certaines zones. Une raréfaction importante des cheveux sur ces zones est signalée à la cliente avec tact et peut justifier de lui conseiller un avis médical.</p>
<p><strong>La chaleur répétée.</strong> Beaucoup de clientes aux cheveux texturés lissent régulièrement au fer ou au peigne chauffant. Une chaleur répétée, surtout sans protection, abîme la cuticule et le cortex. Certains cheveux en gardent une perte de définition : les boucles ne reviennent plus entièrement après le lavage. C'est une information importante pour le diagnostic.</p>
<h3>Ce que le lissage brésilien apporte aux cheveux texturés</h3>
<p>Il faut être précis avec la cliente :</p>
<ul>
<li>il <strong>discipline</strong> le cheveu, réduit les frisottis et le <strong>volume</strong> ;</li>
<li>il facilite le <strong>démêlage</strong> et rend le <strong>brushing</strong> plus rapide ;</li>
<li>il donne de la <strong>brillance</strong> ;</li>
<li>il <strong>ne remplace pas un défrisage</strong> : sur un cheveu crépu, il ne donne pas un cheveu raide de façon permanente ;</li>
<li>la repousse reste naturelle, et la ligne de démarcation entre repousse et longueurs lissées devra être manipulée avec douceur ;</li>
<li>certaines clientes souhaitent garder leurs boucles ou leurs frisures et seulement réduire le volume : c'est possible avec certains produits et protocoles, selon les indications du fabricant ; on ne leur impose pas un résultat raide.</li>
</ul>
<h3>Le diamètre du cheveu</h3>
<p>Le diamètre (ou grosseur) du cheveu s'évalue au toucher : on fait rouler un cheveu isolé entre le pouce et l'index.</p>
<ul>
<li><strong>Cheveu fin</strong> : on le sent à peine ; il est souvent plus fragile à la chaleur et aux produits, et il « marque » facilement (plis, cassures).</li>
<li><strong>Cheveu moyen</strong> : on le sent nettement, sans qu'il paraisse rêche.</li>
<li><strong>Cheveu épais</strong> : on le sent bien, il paraît presque rigide ; il résiste mieux mais demande souvent plus de temps, de soin dans la séparation et parfois plus de passages de fer, selon la notice.</li>
</ul>
<p>Une comparaison pratique consiste à placer le cheveu à côté d'un fil à coudre ordinaire : plus fin, à peu près égal ou plus épais. Le diamètre peut varier sur une même tête : contour du visage souvent plus fin, nuque parfois différente.</p>
<h3>Application au fil rouge</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Cliente</th><th>Forme</th><th>Diamètre</th><th>Observations de nature</th></tr>
<tr><td>Awa</td><td>Crépu, zigzags serrés, nuque plus serrée que le dessus</td><td>Fin à moyen</td><td>Rétrécissement important ; tempes légèrement clairsemées après des tresses serrées ; usage du peigne chauffant</td></tr>
<tr><td>Sarah</td><td>Bouclé, boucles moyennes</td><td>Moyen</td><td>Mèches décolorées sur les longueurs ; boucles moins définies sur les mèches</td></tr>
<tr><td>Maëlle</td><td>Ondulé, vagues marquées</td><td>Épais</td><td>Volume et frisottis par temps humide ; cheveu naturel</td></tr>
<tr><td>Fatou</td><td>Frisé, spirales serrées</td><td>Moyen</td><td>Coloration ton sur ton il y a deux mois</td></tr>
<tr><td>Jade</td><td>Raide à légèrement ondulé</td><td>Fin</td><td>Cheveu naturel ; attention portée au cuir chevelu</td></tr>
</table>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Forme, diamètre, densité, porosité, élasticité et état sont des critères indépendants : on les évalue un par un.</li>
<li>Les cheveux texturés sont plus fragiles aux courbures, naturellement plus secs, rétrécissent au séchage et souffrent des tractions et de la chaleur répétée.</li>
<li>Sur cheveu frisé ou crépu, le lissage brésilien discipline et réduit le volume ; il ne remplace pas un défrisage.</li>
</ul></div>`,
  },
  {
    title: "1.6 – Le diagnostic : porosité, élasticité, densité et antécédents chimiques",
    content: `<h3>La méthode du diagnostic</h3>
<p>Le diagnostic capillaire est une démarche organisée. Il ne se résume pas à un coup d'œil dans le miroir. Il s'appuie sur quatre sources d'information :</p>
<ol>
<li><strong>Ce que dit la cliente</strong> : historique, habitudes, ressenti (section 1.3).</li>
<li><strong>Ce que l'on voit</strong> : observation du cuir chevelu, des racines, des longueurs, des pointes, sous une bonne lumière, raie par raie.</li>
<li><strong>Ce que l'on sent</strong> : toucher du cheveu, sec puis mouillé ; souplesse, rugosité, élasticité.</li>
<li><strong>Ce que montrent les tests</strong> : tests de porosité, d'élasticité, et test de mèche avec le produit choisi lorsque la situation ou la notice l'exige.</li>
</ol>
<p>Le diagnostic se fait <strong>avant</strong> le shampoing, sur cheveux secs, puis se complète au bac, sur cheveux mouillés, où l'élasticité et la porosité se révèlent mieux. On examine toujours plusieurs zones : dessus de la tête, nuque, tempes, contour du visage, longueurs et pointes. Un cheveu peut être en bon état au sommet et très abîmé à la nuque, là où frotte le col ou l'appui-tête.</p>
<h3>L'observation du cuir chevelu</h3>
<p>On écarte les cheveux par raies successives, à l'aide d'un peigne à queue, sous une lumière franche. On regarde, sans gratter et sans toucher les zones suspectes :</p>
<ul>
<li>la <strong>couleur</strong> de la peau : homogène, ou rougeurs localisées ou diffuses ;</li>
<li>la présence de <strong>pellicules</strong> fines et sèches, ou de <strong>squames</strong> épaisses, grasses, collées en plaques ;</li>
<li>des <strong>plaques</strong>, des <strong>croûtes</strong>, des <strong>boutons</strong>, des <strong>plaies</strong>, des <strong>traces de grattage</strong>, des zones suintantes ;</li>
<li>des zones <strong>sans cheveux</strong> ou très clairsemées ;</li>
<li>des signes de <strong>parasites</strong> (lentes collées à la base des cheveux) ;</li>
<li>l'état du <strong>contour</strong> : tempes, nuque, derrière les oreilles.</li>
</ul>
<p>On note ce que l'on voit avec des <strong>mots descriptifs</strong>, jamais avec un nom de maladie : « plaques rouges avec squames épaisses sur le sommet », et non « psoriasis » ; « zone sans cheveux, ronde, de la taille d'une pièce, sur le côté gauche », et non « pelade ». La coiffeuse n'est pas habilitée à diagnostiquer et peut se tromper ; surtout, un mot médical inquiète la cliente sans l'aider. La suite à donner à ces observations est traitée à la section 1.7.</p>
<h3>La porosité</h3>
<p>La <strong>porosité</strong> est la capacité du cheveu à absorber et à retenir l'eau et les produits. Elle dépend surtout de l'état de la cuticule.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Porosité</th><th>État de la cuticule</th><th>Signes</th><th>Conséquences pour le lissage</th></tr>
<tr><td>Faible</td><td>Écailles très serrées, bien fermées</td><td>Le cheveu met longtemps à se mouiller et à sécher ; les produits restent en surface ; cheveu souvent brillant, naturel</td><td>Le produit pénètre plus lentement ; respecter strictement la notice (quantité, temps de pose) sans chercher à « forcer »</td></tr>
<tr><td>Moyenne</td><td>Écailles légèrement ouvertes</td><td>Mouillage et séchage dans un temps normal ; cheveu souple</td><td>Situation la plus favorable</td></tr>
<tr><td>Élevée</td><td>Écailles ouvertes, abîmées, parfois arrachées</td><td>Le cheveu boit l'eau immédiatement et sèche très vite ; aspect terne, rêche, emmêlé ; pointes fourchues ; fréquente après décoloration, défrisage, chaleur répétée</td><td>Le produit pénètre vite et en grande quantité ; la fibre supporte mal la chaleur ; risque de casse ; test de mèche indispensable, et parfois report ou refus</td></tr>
</table>
<p><strong>Les tests de porosité.</strong></p>
<ul>
<li><strong>Le test du toucher</strong> : on pince une mèche sèche entre le pouce et l'index et on fait glisser les doigts de la pointe vers la racine. Si la mèche paraît lisse, la cuticule est plutôt fermée ; si elle accroche, paraît rugueuse ou « crisse », la cuticule est soulevée et la porosité élevée.</li>
<li><strong>Le test du mouillage</strong> : au bac, on observe la vitesse à laquelle l'eau imprègne la mèche. Si l'eau perle et glisse en surface, porosité faible ; si la mèche s'imbibe instantanément et devient lourde, porosité élevée.</li>
<li><strong>Le test du séchage</strong> : une mèche à forte porosité sèche beaucoup plus vite que le reste.</li>
<li><strong>Le test du verre d'eau</strong> (un cheveu propre déposé dans un verre d'eau : flotte, reste au milieu, coule) est très répandu sur internet. Il est peu fiable (résidus de produits, tension de surface, propreté du cheveu) : on peut le mentionner, mais on ne s'y fie jamais seul.</li>
</ul>
<p>La porosité est rarement uniforme : racines souvent peu poreuses, longueurs moyennes, pointes très poreuses. Le diagnostic doit donc préciser <strong>où</strong> se trouve la porosité élevée. Cela guidera la répartition du produit et le passage du fer au Module 3, selon les indications du fabricant.</p>
<h3>L'élasticité</h3>
<p>L'<strong>élasticité</strong> est la capacité du cheveu à s'étirer puis à revenir à sa longueur initiale sans casser. Elle reflète l'état du cortex. Un cheveu sain mouillé peut s'allonger nettement avant de revenir ; un cheveu abîmé s'étire très peu puis casse net, ou au contraire s'étire beaucoup comme un élastique mou sans revenir.</p>
<p><strong>Le test d'élasticité</strong> se réalise sur cheveux mouillés, de préférence sur plusieurs zones (nuque, tempes, dessus, mèches colorées ou décolorées) :</p>
<ol>
<li>prendre un cheveu isolé, ou une très fine mèche, et le tenir fermement à ses deux extrémités, sans tirer sur le cuir chevelu (on peut utiliser un cheveu tombé au démêlage) ;</li>
<li>étirer doucement et progressivement ;</li>
<li>relâcher et observer.</li>
</ol>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Résultat observé</th><th>Interprétation</th><th>Conduite</th></tr>
<tr><td>Le cheveu s'étire nettement puis revient à sa longueur</td><td>Élasticité normale, cortex en bon état</td><td>Prestation envisageable si les autres critères le permettent</td></tr>
<tr><td>Le cheveu s'étire très peu et casse rapidement</td><td>Cheveu sec, cassant, cortex fragilisé</td><td>Prudence maximale ; test de mèche ; souvent soins préalables et report</td></tr>
<tr><td>Le cheveu s'étire beaucoup, comme un chewing-gum, et ne revient pas ; aspect mou ou cotonneux une fois mouillé</td><td>Cortex très abîmé (fréquent après décoloration forte ou superposition de techniques)</td><td>Pas de lissage sur cette zone ; orientation vers des soins et une coupe des parties abîmées</td></tr>
</table>
<h3>La densité</h3>
<p>La <strong>densité</strong> est le nombre de cheveux par surface de cuir chevelu. On l'évalue visuellement :</p>
<ul>
<li>en traçant une raie au sommet et en regardant la quantité de peau visible : beaucoup de peau visible, densité faible ; très peu, densité forte ;</li>
<li>en rassemblant les cheveux en queue de cheval et en appréciant l'épaisseur de la queue, en tenant compte du diamètre des cheveux.</li>
</ul>
<p>On note la densité en trois niveaux (faible, moyenne, forte) et on signale les zones moins denses (tempes, sommet, raie). La densité influence directement :</p>
<ul>
<li>la <strong>durée</strong> de la prestation et le <strong>prix</strong>, souvent fixé selon la longueur et la densité ;</li>
<li>la <strong>quantité de produit</strong> nécessaire ;</li>
<li>la <strong>finesse des séparations</strong> : sur une chevelure très dense, il faut des sections et des mèches fines pour que le produit et le fer atteignent toute la mèche ;</li>
<li>l'<strong>exposition aux vapeurs</strong> : plus la prestation est longue, plus la ventilation et les pauses comptent ;</li>
<li>la <strong>vigilance au cuir chevelu</strong> : sur une densité faible, la peau est plus exposée à la chaleur et au produit.</li>
</ul>
<h3>Les antécédents chimiques</h3>
<p>C'est souvent l'élément décisif du diagnostic. On interroge la cliente avec précision, technique par technique, en demandant pour chacune <strong>quoi, quand, sur quelle longueur et avec quel produit si elle le sait</strong>.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Antécédent</th><th>Effet sur le cheveu</th><th>Ce qu'il faut vérifier</th></tr>
<tr><td>Coloration d'oxydation</td><td>Ouvre la cuticule, sensibilise modérément la fibre</td><td>Date, fréquence, zones superposées ; certains fabricants conseillent un délai entre coloration et lissage, ou l'inverse, et le lissage peut modifier légèrement la couleur</td></tr>
<tr><td>Décoloration, mèches, balayage</td><td>Sensibilisation forte, porosité élevée, perte d'élasticité</td><td>Date, proportion de cheveux décolorés, résultat du test d'élasticité ; compatibilité avec le lissage selon la notice ; test de mèche</td></tr>
<tr><td>Défrisage</td><td>Modification durable et profonde de la structure ; fibre très sensibilisée</td><td>Type de défrisant si connu, date, longueur concernée, démarcation avec la repousse ; <strong>incompatibilité possible à vérifier selon le fabricant</strong> ; test de mèche</td></tr>
<tr><td>Permanente</td><td>Modification durable des liaisons, sensibilisation</td><td>Date, longueur concernée ; compatibilité selon la notice</td></tr>
<tr><td>Lissage précédent (brésilien ou autre)</td><td>Selon le produit ; superposition de chaleur et d'actifs</td><td>Produit utilisé, date, réaction du cheveu et de la cliente ; intervalle conseillé par le fabricant entre deux prestations</td></tr>
<tr><td>Henné et colorations végétales</td><td>Gaine le cheveu ; certains produits du commerce mélangés peuvent contenir des sels métalliques</td><td>Composition exacte si possible ; les sels métalliques peuvent réagir avec certains produits chimiques ; test de mèche indispensable en cas de doute</td></tr>
<tr><td>Chaleur répétée (fer, peigne chauffant)</td><td>Abîme la cuticule et le cortex, perte de définition</td><td>Fréquence, température habituelle, usage d'un protecteur thermique</td></tr>
</table>
<p>Quand la cliente ne sait pas ce qui a été fait ou avec quel produit, on le note (« historique incertain ») et on applique la prudence : test de mèche, et en cas de résultat douteux, report.</p>
<h3>Le test de mèche</h3>
<p>Le <strong>test de mèche</strong> consiste à appliquer le produit choisi sur une petite mèche discrète (souvent à la nuque, sous les longueurs), à suivre le protocole prévu par le fabricant, puis à observer le résultat : tenue de la mèche, élasticité, aspect, absence de casse, d'odeur anormale ou de changement de couleur. Il permet de vérifier la compatibilité du produit avec <strong>ce</strong> cheveu, en particulier lorsqu'il est coloré, décoloré, défrisé, très poreux ou d'historique incertain. Il se réalise selon les modalités de la notice ; certains fabricants prévoient également un <strong>test de tolérance cutanée</strong> préalable, à respecter strictement. Le détail de ces tests sera repris avec le choix du produit au Module 2.</p>
<h3>Synthèse : la décision</h3>
<p>Le diagnostic se conclut par une décision, notée sur la fiche :</p>
<ul>
<li><strong>Prestation possible</strong>, avec éventuellement des adaptations (zones à protéger, pointes à couper, produit adapté au cheveu sensibilisé).</li>
<li><strong>Prestation possible sous réserve</strong> du résultat d'un test de mèche ou de tolérance.</li>
<li><strong>Report</strong> : cheveu à soigner d'abord, décoloration trop récente, situation de santé à vérifier par un médecin.</li>
<li><strong>Refus</strong> : cheveu trop abîmé, incompatibilité indiquée par le fabricant, contre-indication.</li>
</ul>
<h3>Application au fil rouge : le diagnostic de Sarah</h3>
<p>Nadia observe le cuir chevelu de Sarah : rien à signaler. Au toucher, les racines sont lisses, les mèches décolorées accrochent nettement. Au bac, les mèches s'imbibent instantanément ; au test d'élasticité, un cheveu naturel s'étire et revient, un cheveu décoloré s'étire à peine puis casse. Densité moyenne. Décoloration il y a trois semaines, coloration il y a six mois. Nadia consulte la notice du produit qu'elle envisage : elle demande une vigilance particulière sur cheveux décolorés et un test de mèche. Sa conclusion : prestation <strong>sous réserve</strong> d'un test de mèche concluant sur une mèche décolorée, avec coupe préalable des pointes les plus abîmées. Si le test montre une casse ou un aspect cotonneux, elle reportera et proposera d'abord des soins.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Le diagnostic croise ce que dit la cliente, ce que l'on voit, ce que l'on sent et ce que montrent les tests, sur plusieurs zones de la tête.</li>
<li>Porosité : toucher, mouillage, séchage ; le test du verre d'eau seul n'est pas fiable. Élasticité : sur cheveu mouillé, étirer puis relâcher.</li>
<li>Densité : raie et queue de cheval ; elle conditionne durée, prix, quantité de produit et finesse des mèches.</li>
<li>Antécédents chimiques : quoi, quand, où, avec quoi ; défrisage et décoloration récents imposent de vérifier la compatibilité selon le fabricant et de faire un test de mèche.</li>
</ul></div>`,
  },
  {
    title: "1.7 – Contre-indications, précautions et orientation",
    content: `<h3>Le principe : repérer, pas diagnostiquer</h3>
<p>Une <strong>contre-indication</strong> est une situation dans laquelle la prestation ne doit pas être réalisée, de façon temporaire ou définitive. Une <strong>précaution</strong> est une situation qui permet la prestation à condition d'adapter le protocole ou d'obtenir une vérification préalable. Le rôle de la coiffeuse est de <strong>repérer</strong> ces situations grâce à l'entretien, au questionnaire et à l'observation, puis de <strong>décider</strong> : faire, adapter, reporter, refuser, orienter. Elle ne pose jamais de diagnostic médical et ne donne aucun conseil de traitement. Lorsqu'une situation relève de la santé, elle oriente vers un médecin (médecin traitant, dermatologue, sage-femme selon le cas).</p>
<h3>Les contre-indications et précautions à repérer</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Situation</th><th>Pourquoi c'est un risque</th><th>Conduite à tenir</th></tr>
<tr><td>Cuir chevelu lésé ou irrité : plaies, croûtes, plaques rouges, squames épaisses, boutons, brûlure récente, grattage important, zone suintante</td><td>La barrière de la peau est altérée : le produit et la chaleur peuvent aggraver l'irritation ou provoquer une brûlure ; risque d'infection</td><td>Aucune prestation ; constat descriptif ; orientation vers un médecin ; nouveau rendez-vous après guérison</td></tr>
<tr><td>Allergie connue à un composant du produit, antécédent de réaction à un lissage, à une coloration ou à un cosmétique</td><td>Risque de nouvelle réaction, parfois plus forte</td><td>Comparer avec la liste des ingrédients ; en cas de doute ou d'antécédent de réaction sérieuse, ne pas pratiquer sans avis médical ; respecter tout test de tolérance prévu par la notice</td></tr>
<tr><td>Cheveux très abîmés ou cassants : élasticité nulle, aspect cotonneux mouillé, casse au démêlage</td><td>La fibre ne supportera ni le produit ni la chaleur : casse importante</td><td>Refus ou report ; soins, coupe des parties abîmées ; nouveau diagnostic plus tard</td></tr>
<tr><td>Défrisage ou décoloration récents</td><td>Fibre très sensibilisée ; incompatibilité possible avec certains produits</td><td>Vérifier l'incompatibilité selon le fabricant ; test de mèche ; respecter les délais indiqués ; en cas de doute, reporter</td></tr>
<tr><td>Grossesse ou allaitement</td><td>Exposition aux vapeurs et aux actifs chimiques chauffés ; prudence face à l'incertitude</td><td>Ne pas pratiquer sans avis médical ; proposer le report et des alternatives sans produit actif (soin, brushing)</td></tr>
<tr><td>Pathologie respiratoire, notamment asthme</td><td>Les vapeurs dégagées par le produit chauffé peuvent irriter les voies respiratoires et déclencher une gêne ou une crise</td><td>Orienter vers le médecin avant toute prestation ; si la prestation a lieu, ventilation et aspiration renforcées ; arrêt immédiat au moindre signe</td></tr>
<tr><td>Traitement médical en cours (traitement lourd, traitement cutané, chimiothérapie, médicament rendant la peau ou le cheveu plus sensible)</td><td>Le cheveu et la peau peuvent réagir de façon imprévisible</td><td>Orienter vers le médecin ; ne pas pratiquer sans son accord</td></tr>
<tr><td>Chute de cheveux importante, brutale ou en plaques</td><td>Cause inconnue ; la prestation peut aggraver la fragilité ou masquer un problème</td><td>Orienter vers un médecin ; ne pas pratiquer sur les zones concernées</td></tr>
<tr><td>Parasites (lentes, poux)</td><td>Risque de transmission ; prestation impossible dans de bonnes conditions d'hygiène</td><td>Report après traitement ; désinfection du matériel</td></tr>
<tr><td>Sensibilité particulière des yeux, lentilles de contact</td><td>Les vapeurs peuvent irriter les yeux</td><td>Lunettes plutôt que lentilles le jour de la prestation, ventilation, protection du visage ; arrêt si gêne</td></tr>
<tr><td>Cliente mineure</td><td>Consentement à recueillir auprès des représentants légaux ; prudence accrue</td><td>Accord écrit du représentant légal ; réflexion sur l'opportunité même de la prestation</td></tr>
</table>
<p>Cette liste n'est pas exhaustive. La <strong>notice du fabricant</strong> peut ajouter des contre-indications propres au produit : elle prime toujours. En cas de doute, la règle est simple : <strong>on ne fait pas</strong>.</p>
<h3>Comment annoncer un report ou un refus</h3>
<p>Annoncer à une cliente qu'on ne fera pas la prestation qu'elle attendait est délicat. Elle a parfois pris une demi-journée, fait garder ses enfants, attendu des semaines. Quelques règles :</p>
<ol>
<li><strong>Le faire tôt</strong> : dès que l'élément est repéré, avant tout shampoing ou toute application.</li>
<li><strong>Le faire en privé</strong> et calmement, sans alarmer.</li>
<li><strong>Décrire ce que l'on voit</strong> ou ce que l'on a entendu, sans nommer de maladie : « Je vois des plaques rouges qui semblent vous démanger. »</li>
<li><strong>Expliquer le risque</strong> en termes simples : « Le produit et la chaleur pourraient irriter davantage votre peau, voire la brûler. »</li>
<li><strong>Orienter</strong> : « Je vous conseille d'en parler à votre médecin. »</li>
<li><strong>Proposer une suite</strong> : nouveau rendez-vous après avis ou guérison, ou prestation alternative sans risque (soin, coupe, brushing doux).</li>
<li><strong>Tracer</strong> la décision sur la fiche (section 1.8).</li>
</ol>
<p>Un refus argumenté et bienveillant renforce la confiance : la cliente comprend que la professionnelle protège sa santé avant de penser au chiffre d'affaires. Une cliente refusée pour de bonnes raisons revient souvent ; une cliente brûlée ne revient pas.</p>
<h3>Ce que l'on ne dit pas</h3>
<ul>
<li>« Vous avez du psoriasis / de l'eczéma / une teigne / une pelade. » On ne nomme pas de maladie.</li>
<li>« Mettez telle crème, cela passera. » On ne conseille pas de traitement.</li>
<li>« Ce n'est rien, on peut faire quand même. » On ne minimise pas.</li>
<li>« Signez ici que vous prenez la responsabilité. » Une décharge ne transforme pas une prestation dangereuse en prestation acceptable ; elle n'exonère pas la professionnelle de son devoir de prudence.</li>
</ul>
<h3>Application au fil rouge</h3>
<p><strong>Jade.</strong> En écartant les cheveux, Nadia observe sur le sommet plusieurs plaques rouges recouvertes de squames épaisses, et des traces de grattage. Jade confirme que cela la démange depuis plusieurs semaines. Nadia arrête l'examen et explique : « Je préfère ne pas faire le lissage aujourd'hui. Votre cuir chevelu est irrité à plusieurs endroits, et le produit comme la chaleur risqueraient d'aggraver les choses. Je vous conseille de consulter un médecin, ou un dermatologue, et de revenir me voir quand ce sera apaisé, avec son accord. » Elle propose un rendez-vous provisoire dans quelques semaines, à confirmer. Sur la fiche : « Plaques rouges avec squames épaisses sur le sommet, démangeaisons signalées depuis plusieurs semaines, traces de grattage. Aucune prestation. Orientation vers un médecin. »</p>
<p><strong>Fatou.</strong> Enceinte de cinq mois, elle souhaite un lissage avant l'arrivée du bébé « pour être tranquille ». Nadia lui explique que, pendant la grossesse, elle ne pratique pas de lissage sans avis médical, en raison des vapeurs et des produits chauffés, et propose plutôt un soin hydratant et un brushing, sans produit actif. Elle suggère d'en parler à son médecin ou à sa sage-femme et de reprogrammer le lissage plus tard, en vérifiant alors aussi la question de l'allaitement.</p>
<p><strong>Maëlle.</strong> Asthmatique, sous traitement, elle n'a jamais fait de lissage. Nadia lui explique que le passage du fer dégage des vapeurs qui peuvent gêner la respiration et lui conseille de demander l'avis de son médecin avant de décider. Si le médecin ne s'y oppose pas, la prestation se fera avec une ventilation et une aspiration renforcées, un produit choisi avec soin, des pauses, et la consigne d'arrêter immédiatement au moindre signe de gêne. Nadia vérifie aussi que Maëlle aura son traitement habituel avec elle le jour du rendez-vous.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Contre-indications principales : cuir chevelu lésé ou irrité, allergie connue, cheveux très abîmés, défrisage ou décoloration récents (compatibilité selon le fabricant), grossesse et allaitement, asthme et pathologie respiratoire, traitement médical en cours.</li>
<li>La coiffeuse repère et oriente, elle ne diagnostique jamais ; elle décrit ce qu'elle voit et trace sa décision.</li>
<li>La notice du fabricant prime ; en cas de doute, on ne fait pas ; une décharge signée ne rend pas une prestation dangereuse acceptable.</li>
</ul></div>`,
  },
];
