import type { CourseChapter } from "../courseContent";

/** Support de cours « Réaliser un lissage brésilien » – 13 h (SYA HAIR) — chapitre 3, sections 3.9 à 3.14. */
export const SECTIONS_3_C: CourseChapter["sections"] = [
  {
    title: "3.9 – Rinçage, masque, finition et chronologie du service",
    content: `<h3>Des protocoles de fin très différents selon les fabricants</h3>
<p>C'est l'étape où les notices divergent le plus. Selon la formule, on rencontre notamment :</p>
<ul>
<li><strong>le rinçage immédiat</strong> après le passage du fer (après un temps de refroidissement éventuel), suivi d'un masque ou d'un soin de la gamme, puis d'un séchage et d'un coiffage ;</li>
<li><strong>le rinçage différé</strong> : la cliente repart sans rinçage et doit attendre un délai fixé par la notice avant le premier shampoing, sans attacher ni mouiller ses cheveux ;</li>
<li><strong>le rinçage à l'eau seule</strong>, sans shampoing, puis l'application d'un masque fixateur ou d'un soin à pH acide pour refermer la cuticule ;</li>
<li><strong>un dernier passage de fer</strong> ou un brushing de finition après le rinçage, si la notice le prévoit.</li>
</ul>
<p>Aucune de ces variantes n'est « meilleure » en soi : chacune correspond à une chimie et à un mode d'action. Le risque est de mélanger les protocoles, par exemple de rincer immédiatement un produit conçu pour un rinçage différé ou de laisser sans rinçage un produit qui exige d'être rincé. <strong>On relit la notice avant de commencer cette étape</strong>, et l'on a annoncé à la cliente, dès l'accueil, la modalité prévue.</p>
<h3>Le rinçage au salon</h3>
<ol>
<li><strong>Laisser refroidir</strong> la chevelure si la notice prévoit un temps de repos après le fer.</li>
<li><strong>Installer la cliente au bac</strong> avec serviette et cape propres, nuque bien calée.</li>
<li><strong>Eau tiède</strong>, jamais chaude : une eau trop chaude rouvre la cuticule et peut atténuer le résultat.</li>
<li><strong>Rincer abondamment</strong>, sans frotter ni masser fort, en laissant l'eau couler des racines vers les pointes.</li>
<li><strong>Shampoing ou non</strong> selon la notice : certaines prévoient un shampoing doux de la gamme, d'autres un rinçage à l'eau seule.</li>
<li><strong>Appliquer le masque</strong> ou le soin prévu, en quantité adaptée, sur les longueurs et les pointes, en respectant son temps de pose.</li>
<li><strong>Rincer</strong> le masque si la notice l'indique.</li>
<li><strong>Essorer en pressant</strong> dans une serviette, sans frotter.</li>
</ol>
<p>Pendant le rinçage, la ventilation reste en marche : le produit résiduel peut encore dégager une odeur au contact de l'eau tiède. La coiffeuse conserve ses gants jusqu'à ce que le produit soit entièrement éliminé.</p>
<h3>La finition</h3>
<p>Après le rinçage et le masque, on sèche la chevelure au séchoir, à chaleur modérée, en brossant à plat. Selon la notice et le résultat recherché, on termine par un léger brushing ou un passage de fer de finition à température modérée. On évite les produits de coiffage non prévus par la gamme. La finition sert aussi au contrôle qualité (section 3.12) : c'est en coiffant que l'on repère une mèche oubliée ou une zone qui ondule encore.</p>
<h3>Le cas du rinçage différé</h3>
<p>Quand la notice prévoit un rinçage différé, la coiffeuse :</p>
<ul>
<li>termine le passage du fer et laisse la chevelure lisse, libre, sans pince ni élastique ;</li>
<li>remet à la cliente des <strong>consignes écrites</strong> issues de la notice : délai avant le premier shampoing, interdiction de mouiller, d'attacher, de mettre une barrette, un bandeau ou de glisser les cheveux derrière les oreilles pendant ce délai, protection en cas de pluie, produits à utiliser pour le premier lavage ;</li>
<li>note sur la fiche la modalité de rinçage et la date prévue du premier shampoing ;</li>
<li>propose, si cela fait partie de l'offre du salon, un rendez-vous pour le premier rinçage au salon.</li>
</ul>
<p>Le détail des conseils d'entretien à domicile et du suivi est traité au Module 4.</p>
<h3>Le nettoyage du poste</h3>
<ul>
<li>Débrancher le fer, le laisser refroidir sur son support, puis nettoyer les plaques selon les indications du fabricant de l'appareil.</li>
<li>Laver le bol, le pinceau et les peignes ; les sécher ; les désinfecter selon le protocole du salon.</li>
<li>Jeter les gants, compresses et consommables souillés dans une poubelle fermée.</li>
<li>Refermer et ranger le produit selon la FDS (à l'abri de la chaleur et de la lumière, hors de portée du public).</li>
<li>Aérer le poste avant d'accueillir la cliente suivante.</li>
</ul>
<h3>La chronologie d'un lissage complet</h3>
<p>Planifier le service est indispensable pour bloquer le bon créneau, annoncer une durée réaliste et ne pas être tenté de raccourcir une étape. Le tableau ci-dessous donne un exemple de déroulé pour une chevelure mi-longue de densité moyenne avec rinçage au salon. Les durées sont des ordres de grandeur ; elles varient selon la longueur, la densité, la texture, l'expérience de la coiffeuse et, surtout, les temps imposés par la notice.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Étape</th><th>Durée indicative</th><th>Variable principale</th></tr>
<tr><td>Accueil, vérifications, installation, protection</td><td>10 à 15 min</td><td>Diagnostic déjà fait ou non</td></tr>
<tr><td>Shampoing clarifiant (2 à 3 lavages)</td><td>10 à 20 min</td><td>Nombre de lavages, longueur, texture</td></tr>
<tr><td>Séchage au taux d'humidité demandé</td><td>10 à 25 min</td><td>Densité, longueur</td></tr>
<tr><td>Séparation et application mèche par mèche</td><td>20 à 40 min</td><td>Densité, texture, expérience</td></tr>
<tr><td>Temps de pose</td><td>Selon la notice</td><td>Formule et nature du cheveu</td></tr>
<tr><td>Séchage complet</td><td>15 à 30 min</td><td>Densité, longueur</td></tr>
<tr><td>Passage du fer</td><td>30 à 75 min</td><td>Densité, nombre de passages, finesse des mèches</td></tr>
<tr><td>Rinçage, masque, séchage, finition (si prévus)</td><td>20 à 40 min</td><td>Protocole du fabricant</td></tr>
<tr><td>Conseils, fiche, encaissement</td><td>10 min</td><td>-</td></tr>
</table>
<p>On arrive facilement à <strong>2 h 30 à 4 h</strong> pour une chevelure mi-longue, davantage pour une chevelure très longue, très dense ou texturée. Nadia bloque un créneau d'une demi-journée pour Awa, et prévoit pour Inès un créneau large, ses cheveux étant longs et épais.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Rinçage immédiat, différé, à l'eau seule, masque ou non : la fin du protocole dépend entièrement de la notice.</li>
<li>Eau tiède, sans frotter ; masque prévu par la gamme ; ventilation maintenue.</li>
<li>En cas de rinçage différé, consignes écrites remises et notées sur la fiche.</li>
<li>Nettoyage du fer, du matériel et aération du poste après chaque prestation.</li>
<li>Un lissage complet dure souvent 2 h 30 à 4 h : on planifie un créneau réaliste.</li>
</ul></div>`,
  },
  {
    title: "3.10 – Adapter le protocole : cheveux texturés, colorés ou éclaircis, fins",
    content: `<h3>Un même protocole, des réglages différents</h3>
<p>Les étapes du lissage restent les mêmes pour toutes les chevelures. Ce qui change, ce sont les <strong>réglages</strong> : nombre de lavages, finesse des mèches, quantité de produit, temps de pose dans la fourchette, température et nombre de passages du fer. Ces adaptations se décident à partir du diagnostic du Module 1 et, toujours, dans les limites de la notice. Si la notice exclut un type de cheveu (par exemple cheveux décolorés ou défrisés), on ne pratique pas : aucune adaptation ne rend acceptable une utilisation hors notice.</p>
<h3>Les cheveux texturés : afro, frisés, crépus</h3>
<p>Le cas d'Awa illustre les principales adaptations. Avant toute chose, il faut <strong>clarifier l'attente</strong> : le lissage brésilien discipline la chevelure, réduit le volume et les frisottis, facilite le démêlage et le coiffage ; <strong>il ne remplace pas un défrisage</strong>. Sur une chevelure frisée serrée ou crépue, le résultat sera plus souple et plus détendu, mais pas forcément raide. Si la cliente attend un résultat raide et durable sur cheveux crépus, il faut le lui dire clairement avant de commencer.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Étape</th><th>Adaptation pour cheveux texturés</th></tr>
<tr><td>Diagnostic</td><td>Porosité (souvent élevée sur les pointes), élasticité (test de traction douce sur cheveu mouillé), densité, historique (défrisage, tissages, nattes serrées, extensions) ; vérifier la compatibilité de tout défrisage antérieur avec le produit selon la notice</td></tr>
<tr><td>Démêlage</td><td>À sec puis mouillé, par sections, des pointes vers les racines, sans arracher</td></tr>
<tr><td>Shampoing clarifiant</td><td>Souvent un lavage de plus, en gardant les sections démêlées ; vérifier le cœur des boucles</td></tr>
<tr><td>Séchage avant application</td><td>Par petites sections, en étirant légèrement les mèches, jusqu'à l'état demandé par la notice</td></tr>
<tr><td>Séparation</td><td>Huit sections ou plus, mèches très fines</td></tr>
<tr><td>Application</td><td>Lissage de la mèche entre les doigts gantés pour faire pénétrer, peignage soigneux, marge à la racine strictement respectée (cuir chevelu souvent sensible aux tempes et à la nuque)</td></tr>
<tr><td>Temps de pose</td><td>Dans la fourchette, selon la résistance réelle de la fibre et sa porosité</td></tr>
<tr><td>Fer</td><td>Mèches très fines, tension douce, nombre de passages et température selon la notice pour ce type de cheveu ; surveiller la casse à la racine</td></tr>
<tr><td>Durée du service</td><td>Nettement plus longue : prévoir le créneau en conséquence</td></tr>
</table>
<p>Une chevelure texturée a souvent des zones différentes (nuque plus frisée, dessus plus souple, contour plus fin). On peut adapter la finesse des mèches zone par zone, sans jamais sortir des valeurs de la notice.</p>
<h3>Les cheveux colorés</h3>
<p>Une coloration d'oxydation ouvre la cuticule et modifie la fibre. Le lissage sur cheveux colorés est généralement possible, mais avec des précautions :</p>
<ul>
<li><strong>Ordre des prestations</strong> : certaines notices recommandent de réaliser la coloration avant le lissage, avec un délai minimum entre les deux, d'autres après ; on suit la notice et on l'explique à la cliente. Une coloration réalisée trop peu de temps avant le lissage peut « dégorger » ou virer.</li>
<li><strong>Shampoing clarifiant</strong> limité au nombre prévu, sans frotter.</li>
<li><strong>Temps de pose et température</strong> en bas de fourchette ou selon les valeurs spécifiques prévues pour cheveux colorés.</li>
<li><strong>Surveillance de la couleur</strong> : certains lissages peuvent légèrement éclaircir ou modifier un reflet ; on prévient la cliente et on fait un test de mèche si la notice le demande.</li>
</ul>
<h3>Les cheveux décolorés ou méchés</h3>
<p>La décoloration fragilise fortement la kératine. De nombreux produits de lissage la mentionnent dans leurs précautions : certains excluent les cheveux décolorés, d'autres les acceptent avec un protocole spécifique (temps réduit, température basse, moins de passages), d'autres demandent un délai après la décoloration. On ne pratique donc :</p>
<ul>
<li>que si la notice l'autorise ;</li>
<li>après un <strong>test de mèche</strong> concluant sur une mèche éclaircie ;</li>
<li>en appliquant <strong>strictement</strong> les valeurs prévues pour ces cheveux.</li>
</ul>
<p>Sur une chevelure avec des mèches éclaircies (Clara), on peut avoir à traiter différemment les zones naturelles et les zones éclaircies, toujours dans le cadre de la notice : par exemple, une température plus basse sur les mèches claires. Si le test de mèche montre une fibre qui devient élastique, cassante ou jaunit, on renonce.</p>
<h3>Les cheveux fins</h3>
<p>Les cheveux fins (Clara) ont une fibre de petit diamètre, souvent avec peu de couches de cuticule. Ils réagissent vite et se surchargent facilement :</p>
<ul>
<li>quantité de produit plus faible, excédent bien retiré au peigne ;</li>
<li>temps de pose et température en bas de plage ou selon les valeurs prévues pour cheveux fins ;</li>
<li>nombre de passages réduit, selon la notice ;</li>
<li>attention au résultat « trop plat » : un cheveu fin lissé peut perdre beaucoup de volume. On en parle avec la cliente avant la prestation, et on peut proposer un lissage plus doux si la gamme le permet.</li>
</ul>
<h3>Les cheveux sensibilisés par la chaleur</h3>
<p>Sofia utilise un fer chaque jour. Ses pointes sont poreuses, sèches, parfois fourchues. Adaptations : coupe des pointes très abîmées avant le lissage si la cliente l'accepte, quantité modérée de produit sur les pointes, température plus basse sur les pointes si la notice le permet, moins de passages sur cette zone. Le lissage peut d'ailleurs l'aider à réduire l'usage quotidien du fer, ce qui fait partie des conseils du Module 4.</p>
<h3>Synthèse des adaptations</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Réglage</th><th>Texturés (Awa)</th><th>Colorés (Clara)</th><th>Décolorés (si autorisés)</th><th>Fins (Clara)</th><th>Épais naturels (Inès)</th></tr>
<tr><td>Lavages</td><td>Plus nombreux</td><td>Nombre prévu, doux</td><td>Minimum prévu</td><td>Nombre prévu, doux</td><td>Selon résidus</td></tr>
<tr><td>Mèches</td><td>Très fines</td><td>Fines</td><td>Fines</td><td>Fines</td><td>Très fines</td></tr>
<tr><td>Produit</td><td>Bien réparti au cœur</td><td>Modéré</td><td>Modéré</td><td>Faible</td><td>Selon tableau notice</td></tr>
<tr><td>Temps de pose</td><td>Selon fibre</td><td>Bas de fourchette</td><td>Valeur spécifique</td><td>Bas de fourchette</td><td>Haut de fourchette</td></tr>
<tr><td>Température du fer</td><td>Selon notice, souvent haute</td><td>Basse à moyenne</td><td>Basse</td><td>Basse à moyenne</td><td>Haute</td></tr>
<tr><td>Passages</td><td>Selon notice, souvent plus nombreux</td><td>Réduits</td><td>Réduits</td><td>Réduits</td><td>Plus nombreux</td></tr>
</table>
<p>Ce tableau est un aide-mémoire de la logique. Les valeurs réelles sont celles de la notice du produit utilisé, qui peut aussi prévoir d'autres adaptations.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Les étapes ne changent pas ; les réglages s'adaptent au cheveu, toujours dans les limites de la notice.</li>
<li>Cheveux texturés : le lissage brésilien discipline et réduit le volume, il ne remplace pas un défrisage ; mèches très fines, durée plus longue.</li>
<li>Cheveux colorés : ordre et délai entre coloration et lissage selon la notice, réglages en bas de fourchette.</li>
<li>Cheveux décolorés : seulement si la notice l'autorise, après test de mèche, avec les valeurs prévues.</li>
<li>Cheveux fins : moins de produit, moins de chaleur, moins de passages ; prévenir du risque de perte de volume.</li>
</ul></div>`,
  },
  {
    title: "3.11 – Les erreurs fréquentes et comment les corriger",
    content: `<h3>Apprendre des erreurs, sans les reproduire sur la cliente</h3>
<p>Pendant la formation, les erreurs sont normales : elles font partie de l'apprentissage, et la pratique encadrée sur modèle est faite pour les repérer à temps. En salon, en revanche, une erreur peut abîmer durablement la chevelure d'une cliente ou provoquer une réaction. Le tableau ci-dessous rassemble les erreurs les plus fréquentes, leurs signes, leurs causes et la conduite à tenir. Il se lit en lien avec le Module 4, qui traite la gestion des incidents et de la réclamation.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Problème constaté</th><th>Causes probables</th><th>Correction immédiate</th><th>Prévention</th></tr>
<tr><td>Zones qui restent ondulées ou gonflantes</td><td>Mèches trop épaisses, mèches oubliées, résidus non éliminés au shampoing, application insuffisante</td><td>Si la notice le permet et pendant la même séance, reprendre la zone au fer en mèches plus fines ; ne jamais réappliquer du produit sans indication de la notice</td><td>Sections nombreuses, mèches fines, shampoing adapté, ordre de travail fixe</td></tr>
<tr><td>Cheveux qui collent, aspect gras ou lourd</td><td>Excès de produit, excédent non retiré au peigne</td><td>Rinçage selon la notice ; ne pas refaire de passage de fer sur un cheveu surchargé</td><td>Dosage préparé, peignage de répartition systématique</td></tr>
<tr><td>Grésillement, nuage de vapeur au fer</td><td>Mèche encore humide</td><td>Arrêter, sécher la zone, reprendre</td><td>Séchage complet vérifié à la nuque et au cœur des mèches</td></tr>
<tr><td>Fumée épaisse, odeur de brûlé</td><td>Température trop élevée, excès de produit, vitesse trop lente</td><td>Arrêter, aérer, vérifier le réglage du fer et la quantité de produit</td><td>Température de la notice, vitesse constante, excédent retiré</td></tr>
<tr><td>Cheveux cassants, rêches, « paille »</td><td>Température ou nombre de passages excessifs, cheveu déjà fragile, pointes surchargées</td><td>Arrêter les passages ; soin prévu par la gamme ; conseils adaptés ; coupe des pointes abîmées avec l'accord de la cliente</td><td>Diagnostic, test de mèche, réglages adaptés aux cheveux fragiles</td></tr>
<tr><td>Marques ou plis (cassure) dans la longueur</td><td>Fer arrêté sur la mèche, pinces serrées, cheveux attachés trop tôt</td><td>Reprendre la mèche au fer si la notice le permet</td><td>Glisser le fer sans s'arrêter, pinces souples, consignes post-prestation</td></tr>
<tr><td>Racines non lissées ou trop lissées</td><td>Marge trop grande ou fer trop éloigné / produit trop près de la racine</td><td>Selon le cas, accepter une marge sûre plutôt que de se rapprocher du cuir chevelu</td><td>Respect de la marge de la notice, protection de la racine avec le peigne</td></tr>
<tr><td>Changement de couleur, reflet jaune ou orangé</td><td>Cheveux colorés ou décolorés, température élevée, interaction avec une coloration récente</td><td>Arrêter, noter, informer la cliente ; ne pas tenter de recoloration le jour même</td><td>Test de mèche, ordre et délai entre coloration et lissage selon la notice</td></tr>
<tr><td>Picotements, rougeurs du cuir chevelu</td><td>Produit trop près de la racine, cuir chevelu lésé, sensibilité</td><td>Arrêt, rinçage selon la notice et la FDS, observation, orientation médicale si persistance, traçabilité</td><td>Diagnostic du cuir chevelu, marge respectée, essuyage immédiat des coulures</td></tr>
<tr><td>Yeux qui piquent, gêne respiratoire</td><td>Ventilation insuffisante, température excessive, produit non conforme</td><td>Aérer, éloigner, arrêter si persistance ; secours en cas de malaise</td><td>Ventilation rapprochée, produit conforme, respect de la température</td></tr>
<tr><td>Résultat qui disparaît en quelques lavages</td><td>Shampoing clarifiant insuffisant, produit dilué (cheveu trop mouillé), passages insuffisants, consignes post-prestation non suivies</td><td>Analyser avec la cliente, revoir la fiche ; pas de nouveau lissage immédiat</td><td>Respect de chaque étape, conseils écrits à la cliente</td></tr>
</table>
<h3>Les erreurs de comportement</h3>
<p>Certaines erreurs ne sont pas techniques mais tiennent à l'organisation ou à l'attitude :</p>
<ul>
<li><strong>Improviser sans la notice</strong> : « je fais comme d'habitude » avec un produit nouveau ; ou appliquer les valeurs d'un autre produit.</li>
<li><strong>Vouloir rattraper</strong> un résultat décevant en dépassant la température ou le temps de pose maximum, ou en refaisant un lissage le lendemain.</li>
<li><strong>Accepter une demande irréaliste</strong> : promettre un résultat raide sur cheveux crépus, ou réaliser un lissage sur des cheveux décolorés exclus par la notice parce que la cliente insiste.</li>
<li><strong>Raccourcir pour tenir l'horaire</strong> : sauter un lavage, passer le fer sur cheveux humides, réduire les passages.</li>
<li><strong>Travailler sans ventilation</strong> « parce que la cliente a froid ».</li>
<li><strong>Ne rien noter</strong> : sans fiche, on ne peut ni reproduire un bon résultat, ni comprendre un mauvais, ni réagir à un incident.</li>
</ul>
<h3>Que faire si le résultat n'est pas satisfaisant ?</h3>
<ol>
<li><strong>Observer et nommer</strong> le problème avec la cliente, calmement, sans minimiser ni dramatiser.</li>
<li><strong>Relire la fiche</strong> : quantités, temps, températures, passages notés. La cause apparaît souvent.</li>
<li><strong>Corriger dans la séance</strong> seulement ce que la notice permet (reprise au fer d'une zone en mèches plus fines, par exemple).</li>
<li><strong>Ne pas refaire</strong> de lissage complet dans la foulée ni dans les jours suivants si la notice prévoit un délai entre deux applications.</li>
<li><strong>Proposer un suivi</strong> : rendez-vous de contrôle, soin, conseils adaptés (Module 4).</li>
<li><strong>Tracer</strong> la réclamation et les mesures prises.</li>
</ol>
<h3>Exemple : la nuque d'Inès</h3>
<p>Lors de la finition, Nadia remarque que la nuque d'Inès ondule encore légèrement sous la ligne de l'occipital, alors que le reste de la chevelure est parfaitement lisse. Elle relit sa fiche : la nuque a été travaillée en premier, en mèches de même épaisseur que le reste ; or c'est la zone la plus dense. La notice autorise des passages de fer complémentaires pendant la même séance sur les zones insuffisamment lissées. Nadia reprend la nuque en mèches nettement plus fines, à la température prévue, sans dépasser le nombre total de passages indiqué. Le résultat est homogène. Elle note sur la fiche : « nuque : mèches plus fines à prévoir dès le départ ».</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>La plupart des défauts viennent d'une étape mal réalisée : shampoing, séchage, finesse des mèches, dosage, température.</li>
<li>On corrige uniquement ce que la notice permet, pendant la séance ; on ne rattrape jamais en dépassant les maxima.</li>
<li>Pas de nouveau lissage immédiat ; on respecte les délais prévus par la notice.</li>
<li>Tout signe d'intolérance impose arrêt, rinçage, orientation et traçabilité.</li>
<li>La fiche bien remplie permet de comprendre l'origine d'un défaut et de ne pas le reproduire.</li>
</ul></div>`,
  },
  {
    title: "3.12 – Contrôle qualité, organisation de la pratique sur modèle et grille d'observation",
    content: `<h3>Les critères d'un lissage réussi</h3>
<p>Le contrôle qualité se fait à la fin de la finition, cheveux secs, sous un éclairage franc (lumière du jour si possible), en faisant bouger la chevelure. Il porte sur le résultat, mais aussi sur l'état de la cliente et du poste.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Ce que l'on vérifie</th><th>Comment</th></tr>
<tr><td><strong>Homogénéité</strong></td><td>Même aspect lisse ou discipliné sur toute la tête : nuque, dessous, côtés, contour, dessus</td><td>Soulever les sections, regarder la nuque au miroir, passer les doigts</td></tr>
<tr><td><strong>Brillance</strong></td><td>Reflet régulier, pas de zones mates ou ternes</td><td>Observation sous la lumière</td></tr>
<tr><td><strong>Souplesse et mouvement</strong></td><td>Le cheveu bouge, retombe naturellement, n'est ni raide « comme une planche » ni collé</td><td>Secouer doucement la chevelure, observer le mouvement</td></tr>
<tr><td><strong>Toucher</strong></td><td>Doux, ni gras, ni collant, ni rêche</td><td>Faire glisser une mèche entre les doigts</td></tr>
<tr><td><strong>Racines</strong></td><td>Transition naturelle, absence de « marche » ou de pli à la racine</td><td>Observer la raie et la nuque</td></tr>
<tr><td><strong>Pointes</strong></td><td>Pas d'aspect paille, pas de casse nouvelle</td><td>Observer et toucher les pointes</td></tr>
<tr><td><strong>Couleur</strong></td><td>Pas de changement de reflet non annoncé</td><td>Comparer avec la photo avant, avec l'accord de la cliente</td></tr>
<tr><td><strong>Cuir chevelu et peau</strong></td><td>Absence de rougeur, de brûlure, de résidu de produit</td><td>Observer la ligne d'implantation, les tempes, la nuque, les oreilles ; demander à la cliente</td></tr>
<tr><td><strong>Satisfaction</strong></td><td>Résultat conforme à l'attente exprimée au diagnostic</td><td>Montrer le résultat au miroir, sous plusieurs angles, et recueillir l'avis de la cliente</td></tr>
</table>
<p>Les photos « avant » et « après » ne sont prises qu'avec l'accord explicite de la cliente ; elles sont conservées de manière sécurisée et ne sont pas diffusées sans un accord spécifique (Module 4).</p>
<h3>Organisation de la pratique sur modèle pendant la formation</h3>
<p>La pratique sur modèle est le moment central de la formation. Pour qu'elle se déroule en sécurité et qu'elle soit formatrice, SYA HAIR l'organise de façon précise :</p>
<ul>
<li><strong>Sélection des modèles</strong> en amont, avec un premier échange : cheveux mi-longs de préférence, absence de contre-indication déclarée, accord pour une prestation longue, information sur le produit utilisé.</li>
<li><strong>Diagnostic</strong> réalisé par la stagiaire selon le Module 1, validé par la formatrice avant toute application.</li>
<li><strong>Consentement</strong> de la modèle après explication du déroulé, des sensations possibles, des consignes post-prestation (notamment si le rinçage est différé).</li>
<li><strong>Un poste par stagiaire</strong> (ou par binôme), chacun dans la zone ventilée, avec son matériel complet et la notice du produit à disposition.</li>
<li><strong>Arrêts de contrôle</strong> : la formatrice valide le passage à l'étape suivante après l'installation, le shampoing, le séchage, la séparation, l'application, la fin de pose, le séchage et la première section de fer.</li>
<li><strong>Rôle d'observateur</strong> : pendant les temps de pose, les stagiaires observent le travail des autres postes à l'aide de la grille et notent les points forts et les points à améliorer.</li>
<li><strong>Sécurité</strong> : la formatrice peut à tout moment arrêter une étape ; la stagiaire ne passe pas le fer sans validation de la température et du séchage.</li>
<li><strong>Retour individuel</strong> à la fin de la prestation, grille à l'appui.</li>
</ul>
<h3>La grille d'observation de la pratique sur modèle</h3>
<p>Cette grille est utilisée par la formatrice pour l'évaluation formative du module, et par les stagiaires en observation croisée. Chaque critère est noté 0 (non réalisé ou réalisé de façon dangereuse), 1 (partiellement réalisé) ou 2 (réalisé correctement). Les critères marqués d'un astérisque sont <strong>éliminatoires</strong> : s'ils sont notés 0, la prestation est arrêtée et reprise avec la formatrice.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>N°</th><th>Critère observé</th><th>0 / 1 / 2</th><th>Observations</th></tr>
<tr><td>1*</td><td>Vérifications de départ : diagnostic à jour, absence de contre-indication, tests faits si exigés, produit conforme et lot noté</td><td></td><td></td></tr>
<tr><td>2*</td><td>Ventilation en marche et EPI en place avant l'ouverture du produit</td><td></td><td></td></tr>
<tr><td>3</td><td>Installation et protection de la cliente (cape, serviette, protection de la peau selon la notice, confort)</td><td></td><td></td></tr>
<tr><td>4</td><td>Shampoing clarifiant : nombre de lavages adapté, sans grattage, rinçage complet, pas de soin non prévu</td><td></td><td></td></tr>
<tr><td>5</td><td>Séchage jusqu'à l'état demandé par la notice, vérification de la nuque et du cœur des mèches</td><td></td><td></td></tr>
<tr><td>6</td><td>Séparation en sections régulières, mèches fines, ordre de travail cohérent</td><td></td><td></td></tr>
<tr><td>7</td><td>Dosage préparé et adapté, manipulation propre du produit</td><td></td><td></td></tr>
<tr><td>8*</td><td>Application à distance du cuir chevelu, sans contact avec la peau</td><td></td><td></td></tr>
<tr><td>9</td><td>Application mèche par mèche, homogène, excédent retiré au peigne</td><td></td><td></td></tr>
<tr><td>10*</td><td>Temps de pose conforme à la notice, minuteur, heure notée, surveillance de la cliente</td><td></td><td></td></tr>
<tr><td>11</td><td>Séchage complet après la pose, chaleur adaptée, ventilation rapprochée</td><td></td><td></td></tr>
<tr><td>12*</td><td>Température du fer conforme à la notice et à la nature du cheveu</td><td></td><td></td></tr>
<tr><td>13</td><td>Épaisseur des mèches et nombre de passages conformes, geste régulier, distance de la peau</td><td></td><td></td></tr>
<tr><td>14</td><td>Rinçage, masque et finition conformes à la notice (ou consignes écrites en cas de rinçage différé)</td><td></td><td></td></tr>
<tr><td>15</td><td>Contrôle qualité du résultat et de l'état du cuir chevelu</td><td></td><td></td></tr>
<tr><td>16</td><td>Traçabilité : fiche renseignée (produit, lot, quantité, temps, température, passages, observations)</td><td></td><td></td></tr>
<tr><td>17</td><td>Communication avec la cliente tout au long du service</td><td></td><td></td></tr>
<tr><td>18</td><td>Rangement, nettoyage du matériel et aération du poste</td><td></td><td></td></tr>
<tr><td>19</td><td>Gestion du temps : étapes complètes, sans raccourci</td><td></td><td></td></tr>
<tr><td>20</td><td>Posture professionnelle et ergonomie</td><td></td><td></td></tr>
<tr><td colspan="2"><strong>Total</strong></td><td><strong>/ 40</strong></td><td>Ramené sur 20</td></tr>
</table>
<p>Repères de lecture : à partir de 32/40 (16/20) sans critère éliminatoire à 0, la compétence C3 est considérée comme acquise pour ce module ; entre 24 et 31, elle est en cours d'acquisition et la formatrice indique les points à retravailler pendant l'après-midi et dans la pratique ultérieure ; en dessous de 24, ou en cas de critère éliminatoire à 0, un accompagnement complémentaire est proposé. L'évaluation finale pratique du Module 4 reprend ces critères.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Contrôle qualité : homogénéité, brillance, souplesse, toucher, racines, pointes, couleur, cuir chevelu, satisfaction.</li>
<li>Photos seulement avec l'accord de la cliente.</li>
<li>Pratique sur modèle : diagnostic validé, consentement, arrêts de contrôle, observation croisée, retour individuel.</li>
<li>Grille à 20 critères notés 0/1/2, dont cinq éliminatoires liés à la sécurité et au respect de la notice.</li>
</ul></div>`,
  },
  {
    title: "3.13 – Quiz corrigé du chapitre",
    content: `<h3>Questions</h3>
<p><strong>1. À quoi sert principalement le shampoing clarifiant avant un lissage brésilien ?</strong></p>
<ul><li>A. Nourrir le cheveu avant l'application</li><li>B. Éliminer les résidus et ouvrir légèrement la cuticule pour une action homogène du produit</li><li>C. Colorer légèrement le cheveu</li><li>D. Protéger le cuir chevelu du produit</li></ul>
<p><strong>2. Inès utilise chaque jour un sérum siliconé. Au deuxième lavage, la mousse reste faible sur les longueurs. Que faites-vous ?</strong></p>
<ul><li>A. Vous passez à l'application, deux lavages suffisent toujours</li><li>B. Vous appliquez un après-shampoing pour démêler</li><li>C. Vous réalisez un lavage supplémentaire dans la limite prévue par la notice et vérifiez la propreté de la fibre</li><li>D. Vous augmentez la quantité de produit de lissage</li></ul>
<p><strong>3. La notice indique une application sur cheveux totalement secs. La nuque est encore fraîche au toucher. Que faites-vous ?</strong></p>
<ul><li>A. Vous appliquez, la nuque séchera pendant la pose</li><li>B. Vous terminez le séchage de la nuque avant d'appliquer</li><li>C. Vous appliquez davantage de produit sur la nuque pour compenser la dilution</li><li>D. Vous allongez le temps de pose sur la nuque</li></ul>
<p><strong>4. Où dépose-t-on le produit de lissage ?</strong></p>
<ul><li>A. Sur le cuir chevelu et les longueurs</li><li>B. Uniquement sur les pointes</li><li>C. Mèche par mèche, à la distance de la racine prévue par la notice, jusqu'aux pointes</li><li>D. Sur la surface de la chevelure, sans séparer</li></ul>
<p><strong>5. Le résultat paraît faible sur des cheveux épais. Quelle attitude est correcte ?</strong></p>
<ul><li>A. Dépasser le temps de pose maximum de la notice</li><li>B. Monter le fer au-dessus de la température maximale indiquée</li><li>C. Choisir le haut de la fourchette autorisée et travailler en mèches plus fines</li><li>D. Refaire un lissage complet le lendemain</li></ul>
<p><strong>6. Au passage du fer, une mèche grésille et dégage un nuage de vapeur. Quelle est la cause la plus probable ?</strong></p>
<ul><li>A. La mèche est encore humide</li><li>B. La température est trop basse</li><li>C. Le shampoing clarifiant était insuffisant</li><li>D. Le fer a des plaques trop étroites</li></ul>
<p><strong>7. Quelle est la logique du réglage de la température du fer, dans la plage de la notice ?</strong></p>
<ul><li>A. Toujours la température maximale pour un résultat durable</li><li>B. Bas de plage pour les cheveux fins, colorés ou décolorés ; haut de plage pour les cheveux naturels épais et résistants</li><li>C. Haut de plage pour les cheveux décolorés qui résistent</li><li>D. La même température pour tous les cheveux</li></ul>
<p><strong>8. Le produit utilisé prévoit un rinçage différé. Que faites-vous à la fin du passage du fer ?</strong></p>
<ul><li>A. Vous rincez quand même pour que la cliente reparte les cheveux propres</li><li>B. Vous attachez les cheveux pour protéger le lissage</li><li>C. Vous laissez les cheveux libres et remettez à la cliente les consignes écrites de la notice (délai avant shampoing, ne pas attacher ni mouiller), notées sur la fiche</li><li>D. Vous appliquez un masque sans rincer</li></ul>
<p><strong>9. Awa, cheveux crépus, souhaite des cheveux « raides comme après un défrisage ». Que lui dites-vous ?</strong></p>
<ul><li>A. Que le lissage brésilien donnera exactement ce résultat</li><li>B. Que le lissage brésilien discipline et réduit le volume mais ne remplace pas un défrisage ; vous ajustez l'attente avant de commencer</li><li>C. Que vous allez doubler les passages pour y parvenir</li><li>D. Que vous allez appliquer le produit au ras du cuir chevelu</li></ul>
<p><strong>10. Pendant la pose, la cliente signale une brûlure et une rougeur apparaît sur le front. Quelle est la bonne conduite ?</strong></p>
<ul><li>A. Poursuivre jusqu'à la fin du temps de pose puis rincer</li><li>B. Passer rapidement le fer pour écourter la prestation</li><li>C. Arrêter immédiatement, rincer selon la notice et la FDS, ne pas passer le fer, observer, orienter vers un médecin si la réaction persiste et tout noter</li><li>D. Appliquer une crème apaisante du salon et continuer</li></ul>
<h3>Correction</h3>
<p><strong>1 – B.</strong> Le clarifiant retire sébum, silicones, polymères et dépôts, et ouvre légèrement la cuticule pour que le produit agisse de façon homogène. Il ne nourrit pas (A) ; il n'a pas de rôle de coloration (C) ; la protection du cuir chevelu (D) repose sur la marge d'application et la protection de la peau.</p>
<p><strong>2 – C.</strong> Le nombre de lavages s'adapte à l'état du cheveu : une mousse faible indique des résidus. On fait un lavage de plus si la notice le permet, puis on vérifie au toucher. Un après-shampoing (B) déposerait un film ; augmenter le produit (D) n'enlève pas les résidus et surcharge.</p>
<p><strong>3 – B.</strong> Un produit prévu pour cheveux secs serait dilué sur une nuque humide. On termine le séchage. Compenser par plus de produit (C) ou un temps plus long (D) est contraire à la notice et augmente les risques.</p>
<p><strong>4 – C.</strong> Le produit ne touche jamais le cuir chevelu ; on l'applique mèche par mèche, en laissant la marge prévue par la notice, jusqu'aux pointes. Appliquer en surface sans séparer (D) laisse des zones non traitées.</p>
<p><strong>5 – C.</strong> On reste dans les valeurs de la notice : haut de fourchette pour un cheveu résistant, et surtout mèches plus fines pour que la chaleur traverse. Dépasser les maxima (A, B) abîme la fibre et augmente les émanations ; refaire un lissage immédiatement (D) surtraite le cheveu.</p>
<p><strong>6 – A.</strong> L'eau restée dans la mèche se transforme brutalement en vapeur sous le fer. On s'arrête, on sèche la zone, on reprend. Une température trop basse (B) ne provoque pas ce phénomène.</p>
<p><strong>7 – B.</strong> Les cheveux fragiles supportent moins de chaleur ; les cheveux épais et résistants demandent le haut de la plage. On ne dépasse jamais le maximum de la notice. Les cheveux décolorés (C) appellent au contraire le bas de la plage, s'ils sont autorisés.</p>
<p><strong>8 – C.</strong> Le rinçage différé fait partie du mode d'action de la formule. Rincer (A) ou attacher (B) compromettrait le résultat. Les consignes écrites et leur traçabilité protègent la cliente et la coiffeuse.</p>
<p><strong>9 – B.</strong> Le lissage brésilien discipline, réduit le volume et facilite le coiffage ; il ne remplace pas un défrisage. Ajuster l'attente avant la prestation évite une déception. Doubler les passages (C) ou appliquer au ras du cuir chevelu (D) est dangereux.</p>
<p><strong>10 – C.</strong> Une brûlure avec rougeur est un signe d'intolérance : arrêt, rinçage selon la notice et la FDS, pas de chaleur, observation, orientation médicale si nécessaire, traçabilité ; la déclaration de cosmétovigilance d'un effet indésirable grave est traitée au Module 4. Continuer (A, D) ou accélérer avec le fer (B) aggraverait la situation.</p>`,
  },
  {
    title: "3.14 – Cas pratique corrigé",
    content: `<h3>Situation</h3>
<p>Nadia reçoit au salon « Maison Kalia » une nouvelle cliente, <strong>Yasmine</strong>, 34 ans. Le diagnostic a été réalisé il y a huit jours, en même temps qu'un test de mèche selon la notice : résultat satisfaisant, aucune réaction. Voici les éléments de la fiche :</p>
<ul>
<li>cheveux châtain foncé, <strong>coloration ton sur ton</strong> réalisée il y a cinq semaines dans un autre salon ; quelques <strong>mèches éclaircies</strong> au contour du visage, réalisées il y a quatre mois ;</li>
<li>cheveux <strong>ondulés à frisés</strong>, longueur sous les omoplates, <strong>densité forte</strong> à la nuque, plus fine sur le dessus et au contour ;</li>
<li>porosité moyenne sur les longueurs, élevée sur les pointes et les mèches éclaircies ; élasticité correcte, sauf sur les mèches éclaircies où elle est faible ;</li>
<li>usage quotidien d'une huile capillaire et d'une crème coiffante ;</li>
<li>cuir chevelu sain ; pas d'allergie connue ; pas de grossesse ; asthme léger déclaré, sans traitement en cours selon la cliente ;</li>
<li>demande : « des cheveux faciles à coiffer, moins de volume, qui ne gonflent plus quand il pleut ».</li>
</ul>
<p>Le produit choisi est conforme, étiqueté en français, accompagné de sa FDS. Sa notice indique notamment : application sur cheveux secs ; marge à la racine ; fourchette de temps de pose avec temps réduit pour cheveux colorés ou éclaircis ; plage de température du fer avec bas de plage pour cheveux colorés, éclaircis ou sensibilisés et haut de plage pour cheveux naturels épais ; nombre de passages plus faible pour les cheveux sensibilisés ; rinçage au salon après refroidissement, puis masque de la gamme ; cheveux éclaircis acceptés après test de mèche, avec les réglages prévus pour cheveux sensibilisés.</p>
<h3>Consignes</h3>
<ol>
<li>Citez les vérifications que Nadia doit faire avant de commencer, en tenant compte des particularités de Yasmine. (4 points)</li>
<li>Décrivez le shampoing clarifiant adapté et le séchage avant application. (3 points)</li>
<li>Décrivez la séparation, le dosage et l'application, en précisant les adaptations zone par zone. (4 points)</li>
<li>Précisez le choix du temps de pose et la surveillance. (3 points)</li>
<li>Précisez les réglages du fer (température, mèches, passages) pour la nuque, les longueurs et le contour éclairci. (4 points)</li>
<li>Décrivez la fin du protocole et ce qui doit figurer sur la fiche. (2 points)</li>
</ol>
<h3>Corrigé détaillé</h3>
<p><strong>1. Vérifications avant de commencer.</strong></p>
<ul>
<li>Diagnostic récent (huit jours) : demander s'il y a eu un changement depuis (nouvelle coloration, irritation, grossesse, traitement) ; contrôler le cuir chevelu le jour même.</li>
<li><strong>Asthme déclaré</strong> : point d'attention majeur. Les vapeurs dégagées au chauffage peuvent gêner une personne asthmatique. Nadia s'assure que la cliente n'a pas de gêne respiratoire ce jour-là, lui explique les risques et la ventilation mise en place, renforce l'aspiration au plus près, et convient avec elle qu'elle signale la moindre gêne. Si la cliente a des doutes ou si son asthme n'est pas stabilisé, Nadia lui conseille de demander l'avis de son médecin avant la prestation et reporte. Elle ne pose aucun diagnostic médical.</li>
<li>Coloration à cinq semaines et mèches éclaircies : vérifier que la notice autorise ces cheveux (oui, après test de mèche) et que le test réalisé a bien porté sur une mèche éclaircie ; noter le résultat.</li>
<li>Produit conforme, numéro de lot et date d'ouverture notés ; FDS disponible.</li>
<li>Poste dans la zone ventilée, aspiration en marche avant ouverture, EPI (gants nitrile, tablier, lunettes), matériel prêt.</li>
<li>Annonce du déroulé, de la durée (longue chevelure dense : créneau large), des sensations possibles et du droit d'interrompre ; installation et protection de la peau selon la notice.</li>
</ul>
<p><strong>2. Shampoing et séchage.</strong> Yasmine utilise huile et crème coiffante : la chevelure est chargée. Nadia démêle à sec, lave à l'eau tiède avec le shampoing préparateur de la gamme, sans gratter, en faisant descendre la mousse sans frotter. Elle prévoit deux à trois lavages selon l'observation de la mousse et du toucher, dans la limite de la notice, en étant plus douce sur les mèches éclaircies et les pointes (pas de lavage supplémentaire inutile sur ces zones). Pas d'après-shampoing. Essorage en pressant. Séchage à chaleur modérée, par zones, jusqu'à un cheveu totalement sec, avec vérification de la nuque dense et du cœur des mèches.</p>
<p><strong>3. Séparation, dosage, application.</strong> Six à huit sections compte tenu de la longueur et de la densité de la nuque. Dosage préparé à partir du tableau de la notice pour cheveux longs, versé dans un bol propre, flacon refermé. Application en commençant par la nuque, en mèches très fines (zone dense), à la distance de la racine prévue, mèche par mèche, dessus et dessous, puis peignage pour retirer l'excédent. Sur le dessus, mèches fines. Au contour éclairci, quantité modérée, sans surcharger, et en dernier. Pointes poreuses : pas de produit supplémentaire. Aucune coulure sur la peau ; essuyage immédiat si nécessaire.</p>
<p><strong>4. Temps de pose et surveillance.</strong> La chevelure est colorée et comporte des mèches éclaircies : la notice prévoit un temps réduit pour ces cheveux. Nadia retient le temps réduit prévu (ou le bas de fourchette) pour l'ensemble, sans dépasser le maximum. Minuteur dédié déclenché à la fin de l'application, heure notée. Pendant la pose : pas de chaleur, surveillance du confort, de la respiration (asthme), de la peau, de l'aspect des mèches éclaircies ; aspiration maintenue.</p>
<p><strong>5. Réglages du fer.</strong> Séchage complet préalable. Fer réglé dans la plage de la notice :</p>
<ul>
<li><strong>Nuque et longueurs naturelles colorées</strong> : la coloration impose le bas de la plage (cheveux colorés), même si la nuque est dense ; la densité se gère par des <strong>mèches très fines</strong>, pas par la température. Nombre de passages selon la notice pour cheveux colorés.</li>
<li><strong>Contour éclairci</strong> : bas de la plage, mèches fines, nombre de passages réduit prévu pour cheveux sensibilisés ; surveillance de la couleur et de la texture.</li>
<li><strong>Pointes poreuses</strong> : moins de passages si la notice le prévoit.</li>
</ul>
<p>Vitesse constante, peigne devant le fer, distance de sécurité avec le cuir chevelu, aspiration rapprochée. Arrêt en cas de fumée épaisse, de grésillement ou de gêne respiratoire de la cliente.</p>
<p><strong>6. Fin du protocole et fiche.</strong> Refroidissement, rinçage au bac à l'eau tiède sans frotter, masque de la gamme selon son temps de pose, rinçage si prévu, séchage et finition à chaleur modérée, contrôle qualité (homogénéité, souplesse, couleur du contour, cuir chevelu). Fiche : produit et numéro de lot, quantité, nombre de lavages, temps de pose réel (heures de début et de fin), température et nombre de passages par zone, observations (asthme et absence de gêne, aspect des mèches éclaircies), conseils remis, photos avec accord.</p>
<h3>Grille d'évaluation du cas pratique (sur 20)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Points</th><th>Attendus</th></tr>
<tr><td>Vérifications préalables</td><td>4</td><td>Asthme identifié et traité correctement (ventilation, information, orientation médicale si doute, sans diagnostic) : 2 pts ; coloration et mèches éclaircies vérifiées au regard de la notice et du test : 1 pt ; produit, lot, poste, EPI : 1 pt</td></tr>
<tr><td>Shampoing et séchage</td><td>3</td><td>Nombre de lavages justifié par les résidus et modéré sur les zones fragiles : 1,5 pt ; pas de soin, essorage sans frotter : 0,5 pt ; séchage complet vérifié à la nuque : 1 pt</td></tr>
<tr><td>Séparation, dosage, application</td><td>4</td><td>Sections nombreuses et mèches très fines à la nuque : 1 pt ; dosage selon la notice : 1 pt ; marge à la racine et excédent retiré : 1 pt ; adaptation au contour éclairci et aux pointes : 1 pt</td></tr>
<tr><td>Temps de pose et surveillance</td><td>3</td><td>Temps réduit prévu pour cheveux colorés/éclaircis, sans dépasser : 1,5 pt ; minuteur, heure notée, pas de chaleur : 0,5 pt ; surveillance respiratoire et cutanée : 1 pt</td></tr>
<tr><td>Réglages du fer</td><td>4</td><td>Bas de plage justifié par la coloration : 1,5 pt ; densité gérée par la finesse des mèches et non par la température : 1 pt ; passages réduits au contour et aux pointes : 1 pt ; sécurité (distance, aspiration, arrêt sur signal) : 0,5 pt</td></tr>
<tr><td>Fin du protocole et traçabilité</td><td>2</td><td>Rinçage et masque conformes à la notice, contrôle qualité : 1 pt ; fiche complète : 1 pt</td></tr>
<tr><td><strong>Total</strong></td><td><strong>20</strong></td><td>Acquis à partir de 14/20, à condition que l'asthme et la température aient été correctement traités</td></tr>
</table>
<h3>Grille d'auto-évaluation</h3>
<p>Après avoir comparé votre copie au corrigé, cochez pour chaque affirmation la colonne qui correspond à votre niveau. Les points notés « à retravailler » sont à revoir avec la formatrice pendant l'après-midi.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Je sais…</th><th>Acquis</th><th>En cours</th><th>À retravailler</th></tr>
<tr><td>réaliser les cinq vérifications de départ et repérer un point de vigilance comme l'asthme</td><td></td><td></td><td></td></tr>
<tr><td>installer et protéger la cliente, me protéger et mettre la ventilation en marche avant d'ouvrir le produit</td><td></td><td></td><td></td></tr>
<tr><td>adapter le nombre de lavages du shampoing clarifiant à l'état du cheveu</td><td></td><td></td><td></td></tr>
<tr><td>sécher jusqu'au taux d'humidité prévu par la notice et vérifier la nuque</td><td></td><td></td><td></td></tr>
<tr><td>séparer en sections et en fines mèches adaptées à la densité</td><td></td><td></td><td></td></tr>
<tr><td>doser et appliquer mèche par mèche à distance du cuir chevelu, puis retirer l'excédent</td><td></td><td></td><td></td></tr>
<tr><td>choisir un temps de pose dans la fourchette de la notice et surveiller la cliente</td><td></td><td></td><td></td></tr>
<tr><td>sécher complètement avant le fer</td><td></td><td></td><td></td></tr>
<tr><td>régler la température, l'épaisseur des mèches et le nombre de passages selon la nature du cheveu et la notice</td><td></td><td></td><td></td></tr>
<tr><td>appliquer la fin de protocole prévue par le fabricant (rinçage, masque, finition ou rinçage différé)</td><td></td><td></td><td></td></tr>
<tr><td>adapter le protocole aux cheveux texturés, colorés, éclaircis ou fins</td><td></td><td></td><td></td></tr>
<tr><td>reconnaître et corriger les erreurs fréquentes sans dépasser les valeurs de la notice</td><td></td><td></td><td></td></tr>
<tr><td>contrôler la qualité du résultat et renseigner une fiche complète</td><td></td><td></td><td></td></tr>
</table>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Un point de santé déclaré (asthme) se traite par la prudence, l'information, la ventilation et, en cas de doute, l'orientation vers un médecin, jamais par un diagnostic.</li>
<li>La coloration et les mèches éclaircies commandent les réglages bas ; la densité se gère par la finesse des mèches.</li>
<li>Chaque valeur (temps, température, passages, rinçage) provient de la notice du fabricant et est notée sur la fiche.</li>
</ul></div>`,
  },
];
