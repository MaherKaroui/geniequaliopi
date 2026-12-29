import type { CourseChapter } from "../courseContent";

/** Support de cours « Réaliser un lissage brésilien » – 13 h (SYA HAIR) — chapitre 3, sections 3.1 à 3.4. */
export const SECTIONS_3_A: CourseChapter["sections"] = [
  {
    title: "3.1 – Objectifs du module et déroulé de la matinée sur modèle",
    content: `<h3>Ce que vous saurez faire à la fin de cette demi-journée</h3>
<p>Le Module 3 se déroule le matin du jour 2, de 9h00 à 12h30 (3 h 30), dans la salle de formation de SYA HAIR à Ris-Orangis. C'est le cœur pratique de la formation : après avoir appris à diagnostiquer le cheveu et le cuir chevelu (Module 1) puis à choisir un produit conforme et à préparer un poste sûr (Module 2), vous réalisez cette fois un <strong>lissage brésilien complet sur modèle</strong>, du premier shampoing jusqu'au contrôle du résultat. Le module correspond à la compétence <strong>C3 : « Réaliser le protocole de lissage brésilien dans le respect du mode d'emploi du fabricant, du temps de pose et des températures »</strong>.</p>
<p>À l'issue du module, vous serez capable de :</p>
<ol>
<li>installer et protéger la cliente (cape, serviette, protection de la peau, position, ventilation) avant toute manipulation de produit ;</li>
<li>réaliser un shampoing clarifiant efficace et en adapter le nombre de lavages à l'état réel du cheveu ;</li>
<li>sécher le cheveu jusqu'au taux d'humidité exigé par la notice du produit utilisé ;</li>
<li>séparer la chevelure en sections régulières et en fines mèches de travail ;</li>
<li>doser le produit selon la longueur et la densité, puis l'appliquer mèche par mèche à distance du cuir chevelu ;</li>
<li>émulsionner et peigner pour répartir le produit de façon homogène, sans surcharge ;</li>
<li>respecter et surveiller le temps de pose, en sachant réagir à un signe d'alerte ;</li>
<li>conduire le séchage puis le passage du fer en réglant l'épaisseur des mèches, le nombre de passages et la température selon la nature du cheveu ;</li>
<li>réaliser le rinçage, le masque et la finition prévus par le fabricant ;</li>
<li>adapter le protocole aux cheveux texturés, colorés, décolorés ou fins ;</li>
<li>repérer les erreurs les plus fréquentes, les corriger et contrôler la qualité du résultat final.</li>
</ol>
<h3>La règle qui commande tout le module</h3>
<p>Il n'existe pas « un » protocole de lissage brésilien. Chaque fabricant a mis au point une formule avec ses propres conditions d'emploi : cheveux secs ou humides au moment de l'application, temps de pose, température du fer, nombre de passages, rinçage immédiat ou différé, masque ou non. Ce que vous apprenez ici, c'est une <strong>méthode de travail</strong> et une <strong>logique de chaque étape</strong>. Les valeurs chiffrées que vous rencontrerez dans ce chapitre sont des repères généraux, donnés pour comprendre ; <strong>sur le produit que vous utilisez, c'est toujours la notice du fabricant qui fait foi</strong>. Si la notice et ce support divergent, vous suivez la notice. Si la notice est absente, incomplète ou rédigée dans une langue que vous ne comprenez pas, vous n'utilisez pas le produit (rappel du Module 2).</p>
<h3>Le déroulé de la matinée</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Horaire</th><th>Contenu</th><th>Modalité</th></tr>
<tr><td>9h00 – 9h20</td><td>Rappel des points de sécurité, répartition des modèles et des postes, lecture commune de la notice du produit du jour</td><td>Échange en groupe, notice projetée ou distribuée</td></tr>
<tr><td>9h20 – 9h50</td><td>Démonstration commentée par la formatrice, Djegui DEMBELE, sur une première tête : installation, shampoing, séparation, application</td><td>Démonstration, prise de notes guidée</td></tr>
<tr><td>9h50 – 12h00</td><td>Réalisation complète du lissage sur modèle par chaque stagiaire (ou en binôme selon l'effectif), avec arrêts de contrôle à chaque étape clé</td><td>Pratique encadrée, grille d'observation remplie par la formatrice</td></tr>
<tr><td>12h00 – 12h20</td><td>Contrôle qualité du résultat, photos avec accord de la modèle, retour individuel</td><td>Évaluation formative</td></tr>
<tr><td>12h20 – 12h30</td><td>Synthèse, questions, préparation de l'après-midi (finitions, conseils, fiche cliente)</td><td>Échange en groupe</td></tr>
</table>
<p>Un lissage brésilien complet dure souvent entre 2 h 30 et 4 h selon la longueur, la densité et le produit. Sur une matinée de 3 h 30, l'organisation est donc serrée. C'est pourquoi les modèles sont sélectionnés à l'avance lors d'un échange avec la formatrice (cheveux mi-longs de préférence, sans contre-indication repérée), que le diagnostic du Module 1 leur est appliqué dès leur arrivée, et que les étapes qui ne demandent pas d'apprentissage (attente du temps de pose, par exemple) sont mises à profit pour observer le travail des autres stagiaires. Selon le produit retenu, le rinçage final peut être différé : la modèle repart alors avec des consignes précises, et la fin du protocole est montrée sur une autre tête ou expliquée sur la base de la notice.</p>
<h3>Le fil rouge du module</h3>
<p>Nous retrouvons Nadia, coiffeuse indépendante qui exerce au salon « Maison Kalia » à Évry-Courcouronnes et souhaite ajouter le lissage brésilien à sa carte de prestations. <em>Le salon, Nadia et les clientes citées sont fictifs.</em> Plusieurs clientes vont nous accompagner pour illustrer les adaptations :</p>
<ul>
<li><strong>Inès</strong>, cheveux châtains naturels, épais, ondulés, longs jusqu'au milieu du dos, qui veut « des cheveux disciplinés qui ne gonflent plus avec l'humidité » ;</li>
<li><strong>Awa</strong>, cheveux naturels texturés, frisés serrés, densité forte, qui souhaite réduire le volume et faciliter le coiffage sans renoncer à sa texture ;</li>
<li><strong>Clara</strong>, cheveux fins, colorés tous les deux mois, avec des mèches éclaircies sur les longueurs ;</li>
<li><strong>Sofia</strong>, cheveux mi-longs, sensibilisés par plusieurs brushings quotidiens au fer, pointes sèches.</li>
</ul>
<p>Le diagnostic de chacune a été réalisé selon la méthode du Module 1 et le produit choisi selon la méthode du Module 2. Ce matin, on s'intéresse à la réalisation.</p>
<h3>Comment ce module est évalué</h3>
<p>L'évaluation est interne à SYA HAIR et donne lieu, en fin de parcours, à une attestation de fin de formation. Pendant ce module, la formatrice utilise une <strong>grille d'observation à points</strong> (présentée en section 3.12) qui suit chaque étape du protocole. Elle s'intéresse autant à la sécurité et au respect de la notice qu'au résultat esthétique. Le chapitre se termine par un quiz de 10 questions et un cas pratique corrigé noté sur 20, accompagné d'une grille d'auto-évaluation.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Le Module 3 correspond à la compétence C3 : réaliser le protocole dans le respect de la notice, du temps de pose et des températures.</li>
<li>Les chiffres donnés dans ce support sont des repères ; la notice du fabricant du produit utilisé fait toujours foi.</li>
<li>Le lissage complet est réalisé sur modèle, avec des arrêts de contrôle à chaque étape clé.</li>
<li>L'évaluation repose sur une grille d'observation à points, un quiz et un cas pratique.</li>
</ul></div>`,
  },
  {
    title: "3.2 – Avant de toucher le cheveu : vérifications, installation et protection de la cliente",
    content: `<h3>Les cinq vérifications de départ</h3>
<p>Un lissage réussi commence avant le premier geste technique. Nadia a pris l'habitude de faire, à voix haute, cinq vérifications rapides, même lorsqu'elle connaît bien la cliente. Cette routine prend deux à trois minutes et évite la plupart des incidents graves.</p>
<ol>
<li><strong>La fiche diagnostic est complète et récente.</strong> Elle a été remplie le jour même ou lors d'un rendez-vous préalable rapproché (Module 1) : état du cuir chevelu, porosité, élasticité, densité, historique chimique (coloration, décoloration, défrisage, précédent lissage), contre-indications recherchées. Si un point a changé depuis (irritation apparue, nouvelle coloration, début de grossesse annoncé), on revient au diagnostic.</li>
<li><strong>Aucune contre-indication n'est présente aujourd'hui.</strong> Cuir chevelu lésé, irrité, avec croûtes ou plaies ; allergie connue à un composant ; cheveux très abîmés ou cassants à la traction ; défrisage ou décoloration récents dont la compatibilité n'est pas confirmée par le fabricant ; grossesse ou allaitement ; asthme ou autre pathologie respiratoire ; traitement médical en cours qui inquiète la cliente. Dans tous ces cas, on ne pratique pas sans avis, on oriente vers un médecin et on ne pose jamais soi-même de diagnostic médical.</li>
<li><strong>Le test de mèche et le test de tolérance ont été faits si la notice les demande</strong>, et leur résultat est noté. Une mèche qui casse, devient rêche ou change de couleur au test est un signal d'arrêt.</li>
<li><strong>Le produit est le bon et il est conforme.</strong> Étiquetage en français, personne responsable identifiée, numéro de lot, date de durabilité ou durée après ouverture, précautions d'emploi ; fiche de données de sécurité (FDS) disponible au salon. On note dès maintenant le numéro de lot sur la fiche cliente.</li>
<li><strong>Le poste est prêt et la ventilation fonctionne.</strong> Aspiration ou ventilation en marche avant l'ouverture du flacon, fer branché mais pas encore chauffé à pleine température, matériel disposé dans l'ordre d'utilisation, gants à portée de main (Module 2).</li>
</ol>
<p>Si l'un de ces cinq points n'est pas validé, on ne commence pas. C'est une règle simple, et c'est elle que la formatrice observe en premier sur la grille.</p>
<h3>Expliquer le déroulé à la cliente</h3>
<p>Avant de l'installer, Nadia annonce à la cliente comment la prestation va se dérouler et combien de temps elle va durer : « On commence par deux ou trois shampoings pour bien nettoyer le cheveu, puis je sèche, j'applique le soin mèche par mèche, on laisse poser, je sèche encore et je passe le fer mèche par mèche. Comptez environ trois heures. Vous pourrez sentir une odeur pendant le passage du fer, c'est pour cela que l'aspiration est allumée. Si à un moment vous ressentez une gêne aux yeux, à la gorge, des picotements ou une chaleur sur le cuir chevelu, dites-le-moi tout de suite, on s'arrête. » Cette annonce rassure, donne à la cliente le droit d'interrompre et prépare la remontée d'information en cas d'effet indésirable.</p>
<p>Nadia rappelle aussi les consignes qui suivront la prestation lorsqu'elles conditionnent l'organisation de la journée de la cliente : certains produits imposent de ne pas laver, ne pas attacher et ne pas mouiller les cheveux pendant un délai fixé par le fabricant ; d'autres se rincent au salon le jour même. La cliente doit savoir avant de commencer si elle repartira avec les cheveux rincés ou non.</p>
<h3>L'installation de la cliente</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Élément</th><th>Geste</th><th>Pourquoi</th></tr>
<tr><td><strong>Retrait des accessoires</strong></td><td>Boucles d'oreilles, colliers, barrettes, élastiques, lunettes rangés dans une pochette remise à la cliente</td><td>Éviter qu'un bijou soit taché, chauffé par le fer ou perdu ; libérer la nuque et le contour du visage</td></tr>
<tr><td><strong>Serviette propre</strong> autour du cou</td><td>Posée sous la cape, bien ajustée à la nuque</td><td>Absorber l'eau des shampoings et les coulures éventuelles</td></tr>
<tr><td><strong>Cape imperméable</strong> fermée</td><td>Fermeture à la nuque, sans serrer ; changer de cape si elle est mouillée</td><td>Protéger les vêtements ; un textile imbibé de produit maintenu contre la peau peut irriter</td></tr>
<tr><td><strong>Protection de la peau</strong></td><td>Selon la notice : crème barrière le long de la ligne d'implantation, sur le front, les tempes et les oreilles, ou bande de protection</td><td>Limiter le contact du produit avec la peau ; repérer les zones où il ne doit pas aller</td></tr>
<tr><td><strong>Position</strong></td><td>Fauteuil réglé pour que la tête de la cliente soit à hauteur des coudes de la coiffeuse ; dos droit, pieds posés ; coussin de nuque au bac</td><td>Confort de la cliente pendant une longue prestation ; prévention des troubles musculo-squelettiques chez la coiffeuse</td></tr>
<tr><td><strong>Place dans le salon</strong></td><td>Poste situé dans la zone ventilée, à distance des autres clientes si possible, porte ou fenêtre entrouverte selon l'organisation du local</td><td>Limiter l'exposition aux vapeurs pour tout le monde</td></tr>
</table>
<h3>La protection de la coiffeuse</h3>
<p>La coiffeuse est la personne la plus exposée : elle répète la prestation plusieurs fois par semaine, se penche au-dessus de la tête pendant l'application et le passage du fer, et manipule le produit à mains nues si elle ne se protège pas. Les équipements de protection vus au Module 2 sont mis en place <strong>avant l'ouverture du produit</strong> :</p>
<ul>
<li><strong>gants en nitrile</strong> à usage unique, changés s'ils sont percés, souillés à l'intérieur ou après la manipulation du produit si l'on doit toucher autre chose (téléphone, poignée, carnet de rendez-vous) ;</li>
<li><strong>tablier</strong> ou blouse protégeant les vêtements ;</li>
<li><strong>protection des yeux</strong> (lunettes de protection) recommandée pendant l'application et le passage du fer, surtout si la notice ou la FDS mentionne une irritation oculaire ;</li>
<li><strong>protection respiratoire</strong> lorsque la FDS ou le document unique du salon la prévoit ; elle ne remplace jamais la ventilation ou l'aspiration ;</li>
<li><strong>cheveux de la coiffeuse attachés</strong>, manches remontées ou ajustées.</li>
</ul>
<p>Le Code du travail impose à l'employeur d'évaluer les risques chimiques et de les reporter dans le document unique d'évaluation des risques. Pour une coiffeuse indépendante comme Nadia, la même logique s'applique à son propre poste : elle conserve la FDS de chaque produit, l'a lue, et s'organise pour limiter son exposition.</p>
<h3>Le rôle de la ventilation pendant tout le protocole</h3>
<p>Les vapeurs se dégagent surtout au moment où le produit est chauffé : séchage puis passage du fer. Mais l'odeur et une partie des composés volatils apparaissent dès l'ouverture du flacon et pendant l'application. On met donc l'aspiration ou la ventilation en marche <strong>avant</strong> d'ouvrir le produit et on ne l'arrête qu'après le rinçage ou, pour un produit sans rinçage immédiat, après la fin du passage du fer et l'aération du poste. Un bras aspirant placé près de la zone de travail est plus efficace qu'une simple fenêtre ouverte. Rappel du Module 2 : un produit qui contient du formaldéhyde ou en libère au chauffage (par exemple du méthylène glycol) expose la coiffeuse et la cliente à des vapeurs dangereuses ; on n'utilise que des produits conformes, correctement étiquetés, et l'on refuse tout produit d'origine douteuse ou sans étiquetage français.</p>
<h3>Les signaux qui imposent l'arrêt à tout moment</h3>
<ul>
<li>la cliente signale des picotements, une brûlure ou une chaleur anormale sur le cuir chevelu ;</li>
<li>les yeux piquent, larmoient fortement, la cliente ou la coiffeuse tousse, a la gorge irritée, se sent mal ;</li>
<li>une rougeur, un gonflement ou des démangeaisons apparaissent sur le front, la nuque ou les oreilles ;</li>
<li>les cheveux cassent sous le peigne, deviennent caoutchouteux ou fument anormalement au passage du fer.</li>
</ul>
<p>Dans ce cas : on arrête la prestation, on aère, on retire le produit selon la conduite à tenir de la notice et de la FDS (en général rinçage abondant à l'eau), on rince les yeux si besoin, on oriente vers un médecin ou les secours si les symptômes persistent ou sont importants, et on note tout sur la fiche cliente. La gestion complète de l'incident, la déclaration de cosmétovigilance et le suivi sont traités au Module 4.</p>
<h3>Le cas d'Inès à l'installation</h3>
<p>Inès arrive avec un chignon serré et une pince en métal. Nadia retire la pince, défait le chignon doucement en partant des pointes, observe la nuque : légère rougeur due à l'élastique, sans lésion. Elle note l'observation, applique la crème barrière le long de la ligne d'implantation comme prévu par la notice, installe serviette et cape, allume le bras aspirant, enfile ses gants et ses lunettes, puis seulement ouvre le flacon de shampoing clarifiant. Sur la fiche, elle a déjà inscrit : produit, numéro de lot, date d'ouverture, résultat du test de mèche réalisé une semaine plus tôt.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Cinq vérifications avant de commencer : diagnostic à jour, absence de contre-indication, tests faits si exigés, produit conforme et lot noté, poste et ventilation prêts.</li>
<li>Annoncer le déroulé, la durée et le droit de la cliente d'interrompre à tout moment.</li>
<li>Installation : accessoires retirés, serviette, cape, protection de la peau selon la notice, position confortable, poste dans la zone ventilée.</li>
<li>EPI de la coiffeuse avant l'ouverture du produit : gants nitrile, tablier, lunettes, protection respiratoire si la FDS ou le document unique le prévoit.</li>
<li>Ventilation en marche avant l'ouverture du produit et jusqu'à la fin des émissions de vapeurs.</li>
<li>Tout signe d'intolérance impose l'arrêt, le retrait du produit et la traçabilité.</li>
</ul></div>`,
  },
  {
    title: "3.3 – Le shampoing clarifiant : préparer la fibre à recevoir le produit",
    content: `<h3>À quoi sert le shampoing clarifiant</h3>
<p>Le produit de lissage doit pénétrer dans la fibre et se fixer sur la kératine pendant le passage du fer. Or la surface du cheveu est presque toujours recouverte de résidus : sébum, silicones des après-shampoings et des sérums, polymères des laques et des mousses, huiles, dépôts calcaires de l'eau, résidus de coloration. Ces résidus forment un film qui empêche le produit d'agir de façon homogène : certaines zones lissent bien, d'autres restent gonflantes, et le résultat dure moins longtemps.</p>
<p>Le shampoing clarifiant (appelé aussi shampoing « préparateur », « antirésidus » ou « étape 1 » selon les gammes) est un shampoing à fort pouvoir lavant, généralement au pH un peu plus élevé que celui d'un shampoing de soin. Il a deux effets recherchés :</p>
<ul>
<li><strong>éliminer les résidus</strong> pour laisser une fibre propre ;</li>
<li><strong>ouvrir légèrement les écailles</strong> de la cuticule pour faciliter la pénétration du produit de lissage.</li>
</ul>
<p>La plupart des fabricants vendent un shampoing préparateur associé à leur produit de lissage ; ses caractéristiques ont été pensées pour fonctionner avec la formule. Lorsque la notice prescrit le shampoing de la gamme, on l'utilise. Si elle autorise « un shampoing clarifiant professionnel », on choisit un produit destiné à cet usage et non un shampoing de soin.</p>
<h3>Combien de lavages ?</h3>
<p>Il n'y a pas de nombre universel. La notice indique souvent deux lavages, parfois trois ou plus selon l'état du cheveu. Le bon nombre est celui qui permet d'obtenir un cheveu réellement propre, <strong>sans agresser inutilement une fibre fragile</strong>. On s'appuie sur le diagnostic et sur l'observation pendant le lavage.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Situation observée</th><th>Tendance (dans le respect de la notice)</th><th>Signe que le cheveu est propre</th></tr>
<tr><td>Cheveux naturels, peu de produits coiffants, lavés la veille</td><td>Deux lavages</td><td>La mousse se forme franchement dès le deuxième lavage ; au toucher, la longueur « crisse » légèrement entre les doigts</td></tr>
<tr><td>Cheveux gras, cuir chevelu sébacé, lavage espacé</td><td>Deux à trois lavages, en insistant sur les racines et les premiers centimètres</td><td>La mousse monte jusqu'aux racines, plus d'aspect huileux à la raie</td></tr>
<tr><td>Usage quotidien de sérums siliconés, huiles, crèmes sans rinçage, laque</td><td>Trois lavages, voire davantage si la notice le permet</td><td>Plus de film glissant sur les longueurs ; l'eau ne perle plus sur la mèche</td></tr>
<tr><td>Cheveux texturés entretenus avec beurres et huiles (Awa)</td><td>Souvent trois lavages ou plus, en démêlant entre chaque lavage, avec beaucoup de mousse et de patience</td><td>Fibre propre sur toute la longueur, y compris au cœur des boucles et à la nuque</td></tr>
<tr><td>Cheveux fins, colorés, sensibilisés (Clara, Sofia)</td><td>Le minimum exigé par la notice, sans frotter les longueurs, temps de contact court</td><td>Mousse présente, plus de résidus visibles ; on ne cherche pas à « décaper » davantage</td></tr>
<tr><td>Cheveux très calcaires (eau dure) ou résidus visibles</td><td>Selon la notice ; certaines gammes prévoient un produit spécifique</td><td>Toucher plus doux, absence de dépôt grisâtre</td></tr>
</table>
<p>Un indice simple : au premier lavage, un cheveu chargé de résidus mousse peu. Quand la mousse devient abondante et volumineuse, c'est que la fibre est propre. Mais ce critère ne suffit pas sur les cheveux très épais ou texturés, où la mousse peut se former en surface alors que le cœur de la chevelure n'est pas lavé. On vérifie donc à la main, mèche par mèche, en écartant les boucles.</p>
<h3>La technique du lavage</h3>
<ol>
<li><strong>Démêler à sec</strong>, des pointes vers les racines, avec un peigne à dents larges. Sur cheveux texturés, on démêle par sections, en douceur ; un cheveu emmêlé au bac casse et se lave mal.</li>
<li><strong>Régler l'eau</strong> à une température tiède, vérifiée sur l'intérieur du poignet, et demander à la cliente si elle lui convient. Une eau trop chaude agresse le cuir chevelu qui va ensuite être en contact avec les vapeurs ; une eau froide ne dissout pas bien le sébum.</li>
<li><strong>Mouiller abondamment</strong> jusqu'à ce que la chevelure soit saturée d'eau, y compris à la nuque et derrière les oreilles.</li>
<li><strong>Appliquer le shampoing</strong> en quantité adaptée à la longueur et à la densité, réparti dans les mains avant de le poser sur la tête.</li>
<li><strong>Masser le cuir chevelu</strong> avec la pulpe des doigts, jamais avec les ongles. Le cuir chevelu doit rester intact : une micro-lésion créée maintenant sera une porte d'entrée pour le produit et une source de picotements pendant la pose.</li>
<li><strong>Faire descendre la mousse</strong> sur les longueurs en lissant la mèche entre les paumes, sans frotter ni enrouler. Sur cheveux longs, on presse les longueurs dans la mousse plutôt que de les froisser.</li>
<li><strong>Respecter le temps de contact</strong> éventuellement indiqué par la notice (certains préparateurs se laissent agir quelques minutes au dernier lavage).</li>
<li><strong>Rincer abondamment</strong>, jusqu'à ce que l'eau soit claire et que plus aucune mousse ne s'échappe de la nuque.</li>
<li><strong>Répéter</strong> le nombre de fois nécessaire, en observant à chaque fois la mousse et le toucher.</li>
</ol>
<h3>Ce qu'on ne fait pas</h3>
<ul>
<li><strong>Pas d'après-shampoing, pas de masque, pas de soin démêlant</strong> après le shampoing clarifiant, sauf si la notice le prévoit expressément. Un soin déposerait à nouveau un film à la surface de la fibre et ferait barrière au produit.</li>
<li><strong>Pas de grattage</strong> du cuir chevelu, même si la cliente le demande.</li>
<li><strong>Pas d'eau très chaude</strong> pour « ouvrir les écailles » : c'est le rôle du shampoing, pas de la température.</li>
<li><strong>Pas de lavage répété « par sécurité »</strong> sur un cheveu fin ou sensibilisé déjà propre : chaque lavage supplémentaire assèche la fibre.</li>
</ul>
<h3>L'essorage</h3>
<p>En fin de lavage, on presse la chevelure entre les mains, puis on l'éponge dans une serviette propre, sans frotter. Le frottement ébouriffe la cuticule ouverte, crée des nœuds et des frisottis qui seront plus difficiles à lisser. Sur cheveux longs, on enroule la longueur dans la serviette et on presse. On peut ensuite démêler délicatement avec un peigne à dents larges, des pointes vers les racines.</p>
<h3>Observer pendant le lavage : un deuxième diagnostic</h3>
<p>Le passage au bac est un moment privilégié pour compléter le diagnostic. Cheveu mouillé, on voit mieux :</p>
<ul>
<li>l'<strong>élasticité</strong> réelle (une mèche mouillée étirée doucement doit s'allonger un peu puis revenir ; si elle s'étire sans revenir ou casse, la fibre est très abîmée) ;</li>
<li>la <strong>porosité</strong> (un cheveu très poreux s'imbibe immédiatement et reste lourd d'eau ; un cheveu peu poreux laisse l'eau perler) ;</li>
<li>l'état du <strong>cuir chevelu</strong> sous l'eau (rougeurs, petites lésions, pellicules grasses) ;</li>
<li>les <strong>zones de casse</strong> ou de fragilité (nuque, contour, pointes).</li>
</ul>
<p>Si l'observation révèle un problème qui n'avait pas été vu (lésion du cuir chevelu, cheveux qui cassent sous les doigts), on s'arrête et on réévalue avec la cliente avant d'aller plus loin. Mieux vaut reporter un lissage que l'imposer à un cheveu qui ne le supportera pas.</p>
<h3>Les cas de nos clientes</h3>
<p><strong>Inès</strong> utilise un sérum siliconé tous les matins. Au premier lavage, la mousse est presque absente ; au deuxième, elle se forme sur le dessus de la tête ; au troisième, elle est abondante partout. Nadia vérifie la nuque et le dessous de la chevelure, encore un peu glissants : la notice autorisant un quatrième lavage pour les cheveux chargés, elle le fait sur les longueurs uniquement.</p>
<p><strong>Awa</strong> a les cheveux texturés entretenus avec un beurre de karité. Nadia les démêle à sec en quatre sections, lave section par section en gardant chacune bien démêlée, et réalise trois lavages complets. Elle vérifie le cœur des boucles en écartant les mèches.</p>
<p><strong>Clara</strong> a les cheveux fins et colorés. Nadia réalise les deux lavages prévus par la notice, mousse posée délicatement sur les longueurs, rinçage soigné, sans frotter. Elle observe que l'eau de rinçage reste claire : la coloration ne dégorge pas de façon marquée, information utile qu'elle note.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Le shampoing clarifiant élimine les résidus et ouvre légèrement la cuticule pour que le produit agisse de façon homogène.</li>
<li>On utilise le shampoing prescrit par la notice ou, à défaut si elle l'autorise, un clarifiant professionnel.</li>
<li>Le nombre de lavages dépend de l'état du cheveu : souvent deux, trois ou plus pour les cheveux chargés ou texturés, le minimum prévu pour les cheveux fins ou sensibilisés.</li>
<li>Pas de soin après le clarifiant sauf indication de la notice ; pas de grattage ; eau tiède.</li>
<li>Essorer en pressant, sans frotter ; profiter du bac pour compléter le diagnostic.</li>
</ul></div>`,
  },
  {
    title: "3.4 – Sécher au bon taux d'humidité et séparer la chevelure",
    content: `<h3>Pourquoi le taux d'humidité est une donnée technique</h3>
<p>Après le shampoing, le cheveu est gorgé d'eau. Or le produit de lissage est formulé pour être appliqué dans un état précis de la fibre, que la notice indique toujours. Selon les gammes, on rencontre principalement deux cas :</p>
<ul>
<li><strong>application sur cheveux secs</strong> (souvent formulé « cheveux 100 % secs ») : le produit, appliqué sur une fibre qui ne contient plus d'eau libre, n'est pas dilué et pénètre de façon régulière ;</li>
<li><strong>application sur cheveux humides ou essorés</strong> (formulations du type « cheveux humides », « essorés à la serviette », ou séchés à un pourcentage indiqué) : l'eau résiduelle aide la répartition du produit, la formule tient compte de cette dilution.</li>
</ul>
<p>Appliquer sur un cheveu trop mouillé un produit prévu pour cheveux secs revient à le diluer : le résultat est plus faible, irrégulier, et l'on est tenté de surdoser ou d'allonger la pose, ce qui est une erreur. À l'inverse, appliquer sur cheveu sec un produit prévu pour cheveu humide peut entraîner une absorption trop rapide et une mauvaise répartition. <strong>On lit donc la notice et on sèche jusqu'à l'état demandé, pas plus, pas moins.</strong></p>
<h3>Reconnaître le taux d'humidité</h3>
<p>Sans appareil de mesure, on évalue l'humidité au toucher et à l'œil. Les repères ci-dessous sont des approximations utilisées en salon ; ils s'apprennent par la pratique, et la formatrice vous fera toucher les différents états pendant la démonstration.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>État</th><th>Ce que l'on voit et ce que l'on sent</th></tr>
<tr><td>Mouillé, sortie de bac</td><td>L'eau coule ou goutte ; les mèches collent entre elles</td></tr>
<tr><td>Essoré à la serviette</td><td>Plus d'eau qui goutte, cheveu lourd, froid au toucher, mèches encore groupées</td></tr>
<tr><td>Humide (environ la moitié de l'eau évaporée)</td><td>Les racines commencent à sécher, les longueurs sont encore fraîches et foncées</td></tr>
<tr><td>Presque sec</td><td>Cheveu léger, sensation de fraîcheur seulement au cœur des mèches épaisses et à la nuque</td></tr>
<tr><td>Totalement sec</td><td>Aucune fraîcheur au toucher, y compris en glissant les doigts à la racine, à la nuque et à l'intérieur des mèches épaisses ; le cheveu reprend sa couleur sèche</td></tr>
</table>
<p>Le piège le plus fréquent est la <strong>nuque</strong> et le <strong>dessous de la chevelure</strong> : la surface paraît sèche alors que l'intérieur ne l'est pas. On vérifie en soulevant les mèches et en touchant les racines de la nuque et derrière les oreilles. Sur cheveux texturés, très denses, on vérifie mèche par mèche au cœur des boucles.</p>
<h3>Comment sécher</h3>
<ol>
<li><strong>Démêler</strong> doucement avec un peigne à dents larges, des pointes vers les racines.</li>
<li><strong>Sécher au séchoir</strong> en chaleur modérée et vitesse adaptée, en orientant l'air des racines vers les pointes pour lisser la cuticule. Le but est de retirer l'eau, pas de réaliser un brushing parfait. Un brushing très tendu à forte chaleur sur un cheveu propre et ouvert fatigue inutilement la fibre.</li>
<li><strong>Travailler par zones</strong> (nuque, côtés, dessus) en soulevant la chevelure pour que l'air atteigne les racines.</li>
<li><strong>S'arrêter à l'état demandé</strong> par la notice, puis vérifier aux points critiques.</li>
<li><strong>Sur cheveux texturés</strong>, on peut sécher en étirant légèrement les mèches avec les doigts ou un peigne adapté pour faciliter ensuite la séparation, sans tension excessive à la racine.</li>
</ol>
<p>On garde la buse du séchoir à distance du cuir chevelu, on évite de concentrer l'air chaud au même endroit, et l'on demande à la cliente si la chaleur lui convient. La ventilation du poste reste en marche, même si le produit n'est pas encore appliqué : l'habitude se prend dès le début.</p>
<h3>Le principe de la séparation</h3>
<p>La séparation organise la chevelure pour que chaque cheveu reçoive la bonne quantité de produit, puis la bonne quantité de chaleur. Elle sert trois fois : pour l'application, pour le séchage, pour le passage du fer. Une séparation négligée est la première cause d'un lissage irrégulier : mèches oubliées qui restent gonflantes, zones surchargées qui collent, nuque bâclée.</p>
<h3>Les grandes sections</h3>
<p>La méthode la plus courante consiste à diviser la tête en <strong>quatre sections</strong> :</p>
<ol>
<li>une <strong>raie médiane</strong> du milieu du front jusqu'à la nuque ;</li>
<li>une <strong>raie transversale</strong> d'une oreille à l'autre en passant par le sommet de la tête ;</li>
<li>chaque quart est torsadé sans serrer et maintenu par une pince crocodile ou une pince plate en plastique (les pinces métalliques sont à éviter au contact du produit et du fer).</li>
</ol>
<p>Sur une chevelure dense ou longue, on passe à <strong>six ou huit sections</strong> : on ajoute par exemple une section de nuque séparée par une raie horizontale au niveau du haut des oreilles, et l'on divise les côtés en deux. Plus la chevelure est dense, plus les sections sont nombreuses et plus les mèches de travail sont fines. Sur cheveux texturés, on multiplie les sections pour garder le contrôle et éviter que les boucles se mêlent pendant l'application.</p>
<h3>Les mèches de travail</h3>
<p>À l'intérieur de chaque section, on travaille par <strong>fines mèches</strong> prélevées en raies horizontales (ou légèrement obliques selon la zone), en partant du bas vers le haut. Les repères habituels en salon sont des mèches de faible épaisseur, de l'ordre de 0,5 à 1 cm, et d'une largeur qui ne dépasse pas celle du peigne ou de la plaque du fer. Les dimensions exactes dépendent de la densité, de la texture et des indications de la notice ; ce qui compte, c'est que la mèche soit assez fine pour que le produit puis la chaleur la traversent entièrement.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Type de chevelure</th><th>Nombre de sections (repère)</th><th>Mèches de travail</th></tr>
<tr><td>Fine, peu dense, mi-longue (Clara)</td><td>Quatre</td><td>Mèches fines mais un peu plus larges possible ; attention à ne pas surcharger</td></tr>
<tr><td>Normale, longueur moyenne (Sofia)</td><td>Quatre à six</td><td>Mèches fines régulières</td></tr>
<tr><td>Épaisse, longue, ondulée (Inès)</td><td>Six à huit</td><td>Mèches très fines, plus nombreuses</td></tr>
<tr><td>Texturée, frisée serrée, dense (Awa)</td><td>Huit ou plus</td><td>Mèches très fines, démêlées une à une avant application</td></tr>
</table>
<h3>L'ordre de travail</h3>
<p>On commence en général par la <strong>nuque</strong>, puis on remonte vers le sommet, et l'on termine par les côtés et le dessus (contour du visage, frange). Plusieurs raisons à cela : la nuque est la zone la plus épaisse et la plus résistante, elle a besoin du temps de contact le plus complet ; elle est la plus difficile à atteindre et donc la plus souvent bâclée quand on la garde pour la fin ; le contour du visage, plus fin et plus fragile, reçoit le produit en dernier. Certaines notices précisent un ordre différent ou recommandent de traiter le contour à part : on les suit.</p>
<h3>Le matériel de séparation</h3>
<ul>
<li><strong>Peigne à queue</strong> (de préférence en plastique résistant à la chaleur ou en carbone) pour tracer des raies nettes ;</li>
<li><strong>peigne à dents larges</strong> pour démêler ;</li>
<li><strong>pinces crocodile ou plates en plastique</strong>, en nombre suffisant (une douzaine au minimum pour une chevelure dense) ;</li>
<li><strong>bol et pinceau</strong> réservés au produit de lissage, propres et secs ;</li>
<li><strong>minuteur</strong> dédié.</li>
</ul>
<h3>Le cas d'Inès</h3>
<p>Le produit choisi pour Inès s'applique sur cheveux totalement secs. Nadia sèche en chaleur modérée, par zones, et vérifie la nuque et l'intérieur des mèches : encore une fraîcheur à la nuque, elle termine. Puis elle trace six sections (nuque, deux côtés bas, deux côtés hauts, dessus) et prévoit des mèches de travail très fines, la chevelure étant épaisse et longue. Elle place ses pinces de façon que chaque section soit bien dégagée de la suivante. Sur la fiche, elle note : séchage complet, six sections, début par la nuque.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Le taux d'humidité au moment de l'application est fixé par la notice : cheveux secs ou humides selon la formule.</li>
<li>Un produit prévu pour cheveux secs, appliqué sur cheveux mouillés, est dilué : résultat faible et tentation de surdoser.</li>
<li>Vérifier la nuque, le dessous de la chevelure et l'intérieur des mèches épaisses avant de déclarer le cheveu sec.</li>
<li>Quatre sections au minimum, davantage pour les chevelures denses, longues ou texturées ; mèches de travail fines.</li>
<li>Commencer en général par la nuque et finir par le contour du visage, sauf indication contraire de la notice.</li>
<li>Pinces en plastique ; matériel propre et sec, réservé au produit de lissage.</li>
</ul></div>`,
  },
];
