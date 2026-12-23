import type { CourseChapter } from "../courseContent";

/** Support de cours RS7650 – 21 h (FORMA-SOUM) — chapitre 3, sections 3.8 à 3.12. */
export const SECTIONS_3_C: CourseChapter["sections"] = [
  {
    title: "3.8 – La teinture de cils : cadre, technique et risques",
    content: `<h3>Le cadre réglementaire</h3>
<p>La teinture de cils colore durablement la tige du cil, en général pour quelques semaines, jusqu'à son renouvellement. Les colorants qu'elle contient ne sont pas libres : les substances colorantes et les ingrédients utilisables dans un produit destiné aux cils sont <strong>encadrés par les annexes du règlement (CE) n° 1223/2009</strong>. Les produits de teinture des cils sont <strong>réservés à l'usage professionnel</strong> et leur étiquetage impose un <strong>test préalable conforme à la notice</strong>, ainsi que des avertissements sur le contact avec les yeux. Conséquences pratiques :</p>
<ul>
<li>n'utiliser qu'une <strong>teinture spécifiquement destinée aux cils et sourcils</strong>, achetée auprès d'un fournisseur professionnel, avec un étiquetage complet en français ;</li>
<li>ne jamais utiliser une coloration capillaire, un henné « maison » ou un produit dont la composition est inconnue ;</li>
<li>respecter le mode de préparation (proportions colorant / révélateur), le temps de pose et les précautions de la notice ;</li>
<li>conserver la notice et la FDS du révélateur si celui-ci relève du règlement CLP.</li>
</ul>
<h3>Le principe</h3>
<p>La plupart des teintures de cils professionnelles fonctionnent avec deux composants mélangés juste avant l'application : un <strong>colorant</strong> (crème ou gel) et un <strong>révélateur</strong> oxydant (liquide ou crème). Le mélange déclenche une réaction qui forme la couleur à l'intérieur du cortex. Plus la cuticule est ouverte, plus la couleur pénètre vite et intensément ; c'est pourquoi une teinture réalisée juste après un rehaussement prend plus rapidement (section 3.9). Le mélange s'oxyde à l'air : on le prépare au dernier moment et on jette le reste.</p>
<h3>Choisir la nuance</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Profil</th><th>Nuance généralement proposée</th><th>Remarque</th></tr>
<tr><td>Cheveux et sourcils foncés, carnation mate ou foncée</td><td>Noir</td><td>Effet « mascara » naturel</td></tr>
<tr><td>Cheveux châtains, carnation moyenne</td><td>Brun foncé ou mélange noir et brun selon la notice</td><td>Plus doux que le noir pur</td></tr>
<tr><td>Cheveux blonds ou roux, carnation claire, cils très clairs (Camille)</td><td>Brun, gris-brun ou graphite selon les gammes</td><td>Le noir peut paraître dur sur une peau très claire ; on peut commencer plus clair et intensifier à la séance suivante</td></tr>
<tr><td>Cheveux blancs ou gris (Mme Duval, si une teinture était envisagée)</td><td>Gris anthracite ou brun clair</td><td>Rendre de la présence au regard sans contraste excessif</td></tr>
</table>
<p>Le choix se fait <strong>avec la cliente</strong>, en lui montrant le nuancier du fabricant et en expliquant que la couleur finale dépend aussi de la couleur naturelle du cil. Une demande très contrastée (noir intense sur cils blonds et peau diaphane) peut être accompagnée d'un conseil, mais la décision appartient à la cliente.</p>
<h3>Le protocole de teinture seule</h3>
<ol>
<li><strong>Vérifier le test préalable</strong> (date, produit, lot, résultat négatif) et les contre-indications du jour ; lentilles retirées.</li>
<li>Installer la cliente, hygiène des mains, gants.</li>
<li>Démaquiller et dégraisser les cils.</li>
<li><strong>Protéger la peau</strong> : patch sous l'œil couvrant entièrement les cils inférieurs (si l'on ne teint que les cils supérieurs) ; certaines gammes recommandent un film de crème barrière sur la peau autour de la zone, en veillant à ne pas en déposer sur les cils (elle empêcherait la couleur de prendre).</li>
<li>Préparer le mélange colorant + révélateur sur la palette, en suivant les proportions de la notice.</li>
<li>Appliquer avec une micro-brossette ou un goupillon, en enrobant les cils de la base vers la pointe, <strong>sans toucher la paupière ni la ligne de l'œil</strong>, la cliente gardant les yeux fermés sans serrer.</li>
<li>Déclencher le minuteur : temps selon la notice.</li>
<li>Retirer la teinture avec un coton humide ou une compresse, en plusieurs passages, de la base vers la pointe, jusqu'à ce que le coton ressorte propre.</li>
<li>Retirer les patchs, nettoyer d'éventuelles taches sur la peau avec un détachant adapté au contour de l'œil.</li>
<li>Contrôler le résultat, remettre les conseils, compléter la fiche.</li>
</ol>
<h3>Les risques de la teinture</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Risque</th><th>Origine</th><th>Prévention et conduite à tenir</th></tr>
<tr><td>Réaction allergique (démangeaisons, rougeur, œdème des paupières)</td><td>Sensibilisation à un colorant ou au révélateur</td><td>Test préalable selon notice à chaque fois ; arrêt immédiat, retrait, rinçage, orientation médicale ; ne plus utiliser ce produit ; cosmétovigilance si effet grave</td></tr>
<tr><td>Projection ou coulure dans l'œil</td><td>Excès de produit, cliente qui ouvre les yeux, larmoiement</td><td>Brossette peu chargée, marge à la base ; conduite à tenir de la section 3.7</td></tr>
<tr><td>Taches sur la peau</td><td>Débordement, absence de protection</td><td>Patch couvrant, crème barrière si prévue ; détachant spécifique</td></tr>
<tr><td>Couleur trop intense ou trop faible</td><td>Nuance mal choisie, temps inadapté, cils gras, cuticule ouverte par un rehaussement</td><td>Dégraissage, choix concerté, temps réduit après rehaussement selon notice ; correction à la séance suivante</td></tr>
<tr><td>Irritation des yeux sensibles</td><td>Vapeurs, contact avec la ligne de l'œil</td><td>Quantité minime, yeux fermés détendus, pauses de confort</td></tr>
</table>
<h3>L'exemple de Nora</h3>
<p>Nora, 44 ans, a des cils fins et clairsemés et porte des lunettes ; Inès lui propose une pose cil à cil légère (Module 4). Elle demande si une teinture « suffirait ». Inès lui explique qu'une teinture fonce les cils mais n'ajoute ni longueur ni densité ; elle peut être une première étape, discrète et peu coûteuse, à condition de réaliser le test préalable. Nora choisit de commencer par la teinture brun foncé, puis de réfléchir aux extensions.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Colorants pour cils encadrés par les annexes du règlement (CE) n° 1223/2009 ; teinture réservée à l'usage professionnel.</li>
<li>Test préalable conforme à la notice, à chaque prestation ; un test positif interdit l'usage du produit.</li>
<li>Mélange préparé au dernier moment ; temps et proportions selon notice.</li>
<li>Peau protégée, cils inférieurs couverts, aucun contact avec la ligne de l'œil.</li>
<li>Nuance choisie avec la cliente selon carnation, cheveux, sourcils et couleur naturelle des cils.</li>
</ul></div>`,
  },
  {
    title: "3.9 – Combiner rehaussement et teinture ; les cas de Camille et de Mme Duval",
    content: `<h3>L'ordre des étapes</h3>
<p>Rehaussement et teinture sont très souvent réalisés au cours de la même séance : la cliente évite deux rendez-vous et les cils, déjà plaqués sur le pad, sont parfaitement accessibles. L'ordre le plus couramment indiqué par les fabricants est le suivant :</p>
<ol>
<li>rehaussement complet jusqu'au retrait de la lotion 2 ;</li>
<li>teinture, <strong>cils toujours plaqués sur le pad</strong> ;</li>
<li>retrait de la teinture, décollage des cils, soin nourrissant.</li>
</ol>
<p>Pourquoi la teinture après le rehaussement ? Les lotions agissent mieux sur un cil non coloré et propre ; une teinture appliquée avant pourrait être partiellement éclaircie ou rendue irrégulière par les lotions. Inversement, la cuticule ouverte après le rehaussement laisse pénétrer la couleur plus vite : <strong>le temps de pose de la teinture est souvent réduit</strong> dans ce cas. Certaines gammes prévoient un ordre différent ou un délai entre les deux prestations : <strong>suivez la notice de votre gamme</strong>, qui prime sur l'usage général.</p>
<h3>Les précautions propres à la combinaison</h3>
<ul>
<li>Les deux <strong>tests préalables</strong> (teinture, et lotions si la notice le prévoit) ont été réalisés et sont négatifs.</li>
<li>La durée totale d'exposition des yeux fermés s'allonge : vérifier le confort de la cliente et prévoir les pauses nécessaires.</li>
<li>Le cil a déjà été sollicité par deux lotions : la teinture est appliquée en quantité juste, sans frotter.</li>
<li>Bien retirer la lotion 2 avant la teinture : un reste de produit oxydant pourrait modifier la réaction de la couleur.</li>
<li>Chronométrer séparément chaque étape pour chaque œil et noter les temps réels.</li>
<li>En cas de doute sur la tolérance (yeux très sensibles, cils fragiles), proposer de dissocier les deux prestations sur deux rendez-vous.</li>
</ul>
<h3>Tableau de synthèse d'une séance combinée</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Étape</th><th>Produit</th><th>Temps</th><th>Point de contrôle</th></tr>
<tr><td>Préparation</td><td>Dégraissant</td><td>Jusqu'à séchage complet</td><td>Cils propres et secs</td></tr>
<tr><td>Pose</td><td>Pad + baume</td><td>Variable</td><td>Pad au ras, cils séparés et parallèles</td></tr>
<tr><td>Lotion 1</td><td>Réducteur</td><td>Selon notice et état du cil</td><td>Base et deux tiers, pas de contact peau</td></tr>
<tr><td>Lotion 2</td><td>Oxydant</td><td>Selon notice</td><td>Même zone, lotion 1 retirée avant</td></tr>
<tr><td>Teinture</td><td>Colorant + révélateur</td><td>Selon notice, souvent réduit après rehaussement</td><td>Cils enrobés, peau protégée</td></tr>
<tr><td>Finition</td><td>Eau ou soin, puis soin nourrissant</td><td>Quelques minutes</td><td>Décollage sans traction, symétrie</td></tr>
</table>
<h3>Le cas de Camille</h3>
<p><em>Personnages et lieu fictifs.</em> Camille, 27 ans, porte des lentilles de contact et se décrit comme ayant « les yeux qui piquent facilement ». Ses cils sont droits, clairs, de longueur moyenne. Elle souhaite un regard plus ouvert sans mascara et demande un rehaussement avec teinture.</p>
<p><strong>Premier rendez-vous (court).</strong> Inès réalise l'entretien : pas d'allergie connue, pas de traitement, pas de chirurgie oculaire, pas de pathologie en cours, aucune prestation de cils antérieure. Elle observe des cils fins et clairs. Elle réalise les tests préalables prévus par les notices de la teinture et de la gamme de rehaussement, en notant les lots, et remet une consigne écrite : surveiller la zone, la prévenir en cas de réaction, venir au rendez-vous <strong>avec son étui à lentilles et ses lunettes</strong>, sans maquillage des yeux si possible.</p>
<p><strong>Jour de la prestation.</strong> Le test est négatif. Les yeux ne sont ni rouges ni irrités. Camille retire ses lentilles et les range. Inès adapte la technique à la sensibilité :</p>
<ul>
<li>éclairage indirect pour ne pas l'éblouir et limiter le larmoiement ;</li>
<li>explication des sensations possibles et du signal convenu (lever la main) en cas de gêne ;</li>
<li>pad moyen (cils de longueur moyenne, regard à ouvrir) ;</li>
<li>temps de lotion 1 en <strong>bas de fourchette</strong> de la notice, en raison de cils fins et clairs ;</li>
<li>brossette à peine chargée, marge respectée à la base ;</li>
<li>teinture brun foncé choisie avec elle sur le nuancier (le noir lui paraissait trop marqué), temps réduit selon la notice puisque la teinture suit le rehaussement ;</li>
<li>contrôles de confort à chaque étape.</li>
</ul>
<p><strong>Après la prestation.</strong> Inès lui conseille de porter ses lunettes et de ne remettre ses lentilles qu'après le délai indiqué par la notice, de ne pas mouiller ses cils pendant la période prévue, d'éviter de se frotter les yeux en retirant ses lentilles les jours suivants, et de la contacter en cas de rougeur ou de démangeaison. La fiche indique les produits, les lots, les temps réels, la taille du pad et la remarque « yeux sensibles, bonne tolérance ».</p>
<h3>Le cas de Mme Duval</h3>
<p>Mme Duval, 68 ans, est malentendante. Ses cils sont fins, clairsemés, un peu cassants. Elle montre la photo d'un rehaussement très marqué vu chez une amie.</p>
<p><strong>Adapter la communication.</strong> Inès se place face à elle, dans un endroit bien éclairé et calme, sans masque si les conditions le permettent, pour qu'elle puisse lire sur les lèvres ; elle parle distinctement, sans crier, avec des phrases courtes ; elle vérifie la compréhension en demandant de reformuler ; elle s'appuie sur des supports écrits et des photos ; elle convient avec elle, <strong>avant de s'allonger</strong>, d'un code gestuel puisque les yeux fermés empêchent de lire sur les lèvres : une tape légère sur l'épaule pour annoncer chaque étape, main levée en cas de gêne. Les consignes post-prestation sont remises par écrit, en gros caractères.</p>
<p><strong>Adapter la décision.</strong> L'observation montre des cils fragilisés. Inès explique, photo à l'appui, que l'effet de la photo n'est pas reproductible sur ses cils sans risque de casse. Deux options sont présentées honnêtement :</p>
<ol>
<li>un <strong>rehaussement doux</strong> : grand pad pour un simple redressement, temps en bas de fourchette ou protocole « cils fragiles » si la notice en prévoit un, soin nourrissant, éventuellement une teinture gris anthracite pour redonner de la présence ; après test préalable ;</li>
<li><strong>aucune prestation chimique</strong> pour l'instant : soins nourrissants, mascara doux, et nouvelle évaluation dans quelques semaines.</li>
</ol>
<p>Si, lors de l'observation, les cils présentaient des zones cassées ou très dégarnies, Inès retiendrait la seconde option et l'expliquerait avec tact. Mme Duval choisit ici le rehaussement doux, après un test négatif. Le résultat est discret mais visible ; elle est satisfaite parce qu'elle a compris pourquoi.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Ordre usuel : rehaussement, puis teinture sur le pad, puis soin ; la notice de la gamme prime.</li>
<li>Après rehaussement, la couleur prend plus vite : temps de teinture souvent réduit selon notice.</li>
<li>Camille : lentilles retirées et non remises immédiatement, tests préalables, bas de fourchette, sensibilité gérée par la quantité et la communication.</li>
<li>Mme Duval : communication face à face, code gestuel convenu avant, consignes écrites ; cils fragiles = rehaussement doux ou rien.</li>
</ul></div>`,
  },
  {
    title: "3.10 – Traçabilité des produits et cas pratique intermédiaire",
    content: `<h3>Pourquoi tracer ?</h3>
<p>La traçabilité, qui relève de la compétence C6 et sera approfondie au Module 5, commence dès le rehaussement. Elle sert à quatre choses : <strong>reproduire</strong> un bon résultat à la séance suivante, <strong>comprendre</strong> un mauvais résultat, <strong>réagir</strong> en cas d'effet indésirable (retrouver le produit et le lot, informer le médecin, la personne responsable, l'ANSM si l'effet est grave), et <strong>prouver</strong> que la prestation a été conduite selon les règles (test préalable, information, consentement).</p>
<h3>Ce que la fiche cliente doit contenir pour un rehaussement-teinture</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Rubrique</th><th>Contenu</th></tr>
<tr><td>Identité et contact</td><td>Nom, prénom, téléphone ; consentement au traitement des données</td></tr>
<tr><td>Questionnaire de santé ciblé</td><td>Allergies, lentilles, pathologies oculaires, chirurgie, traitements pertinents, grossesse ; signature de la cliente</td></tr>
<tr><td>Test préalable</td><td>Date, heure, produit, numéro de lot, zone, résultat le jour J</td></tr>
<tr><td>Analyse des cils</td><td>Longueur, diamètre, couleur, direction, densité, état, historique</td></tr>
<tr><td>Prestation</td><td>Date, taille du pad (par œil), produits utilisés avec <strong>numéro de lot</strong> et date d'ouverture, <strong>temps réels</strong> de lotion 1, lotion 2 et teinture pour chaque œil, nuance</td></tr>
<tr><td>Observations</td><td>Tolérance, incidents, résultat (courbure, symétrie), photos avec accord</td></tr>
<tr><td>Conseils et suivi</td><td>Conseils remis par écrit, date conseillée du prochain rendez-vous</td></tr>
</table>
<h3>Un exemple de ligne de traçabilité</h3>
<p>Fiche de Camille (données fictives) : « Rehaussement + teinture. Pad M les deux yeux. Lotion 1, lot noté, ouverte le jour même (unidose) : 6 min œil droit, 6 min œil gauche. Lotion 2, lot noté : 6 min / 6 min. Teinture brun foncé + révélateur, lots notés : temps réduit selon notice, identique sur les deux yeux. Bonne tolérance, léger larmoiement en début de séance. Courbure régulière et symétrique. Lentilles : conseils donnés. Prochain rendez-vous proposé dans 6 à 8 semaines selon repousse. »</p>
<h3>Le registre produits du salon</h3>
<p>En plus des fiches clientes, Inès tient un registre simple : date de réception de chaque produit, fournisseur, numéro de lot, date d'ouverture, date limite (durabilité ou PAO), date d'élimination. Si un fournisseur rappelle un lot, elle retrouve immédiatement les clientes concernées. Les produits périmés ou ouverts depuis trop longtemps sont éliminés selon les consignes de la FDS et le tri des déchets du salon.</p>
<h3>Conservation et confidentialité</h3>
<p>Les fiches, qui contiennent des données de santé, sont rangées sous clé ou dans un logiciel sécurisé, accessibles aux seules personnes qui en ont besoin, et conservées pour une durée définie et proportionnée, conformément au RGPD et aux recommandations de la CNIL. La cliente peut demander à consulter ses données.</p>
<h3>Le cas pratique intermédiaire écrit de fin de module</h3>
<p>À 11h45, le module se termine par un <strong>cas pratique intermédiaire écrit</strong>, individuel, d'une durée d'environ 30 minutes, suivi d'une correction collective. Il porte sur une situation du fil rouge : vous devez analyser la demande, repérer les contre-indications et précautions, construire le protocole (pad, temps, ordre des étapes), prévoir la conduite à tenir en cas d'incident et rédiger la ligne de traçabilité et les conseils. L'énoncé et le corrigé figurent dans la dernière section de ce chapitre. Cette évaluation est formative : elle ne compte pas pour la certification, mais elle permet à la formatrice de repérer les points à retravailler avant la mise en situation finale, et à chacun de s'entraîner à l'évaluation écrite du certificateur.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Tracer : produits, numéros de lot, dates d'ouverture, temps réels par œil, taille du pad, nuance, tolérance, conseils.</li>
<li>Le test préalable est tracé avec son lot et son résultat.</li>
<li>Un registre produits permet de réagir à un rappel de lot.</li>
<li>Données de santé protégées (RGPD, CNIL).</li>
<li>Cas pratique intermédiaire écrit en fin de module : évaluation formative.</li>
</ul></div>`,
  },
  {
    title: "3.11 – Quiz corrigé",
    content: `<h3>Questions</h3>
<p><strong>1. Quelles liaisons de la kératine faut-il rompre puis reconstruire pour obtenir une courbure durable ?</strong></p>
<ul><li>A. Les liaisons hydrogène</li><li>B. Les ponts disulfure</li><li>C. Les liaisons salines</li><li>D. Les liaisons peptidiques entre acides aminés</li></ul>
<p><strong>2. Quel est le rôle de la lotion 2 ?</strong></p>
<ul><li>A. Dégraisser le cil avant la lotion 1</li><li>B. Rompre les ponts disulfure</li><li>C. Reformer les ponts disulfure dans la nouvelle position par oxydation</li><li>D. Colorer le cil</li></ul>
<p><strong>3. Une cliente a des cils fins, clairs et a fait un rehaussement il y a trois semaines. Que faites-vous ?</strong></p>
<ul><li>A. Rehaussement avec un temps en haut de fourchette pour bien fixer</li><li>B. Rehaussement avec un temps dépassant légèrement le maximum de la notice</li><li>C. Report : la tige est déjà traitée ; nouvelle évaluation après la repousse, selon la notice</li><li>D. Rehaussement immédiat avec un pad plus petit</li></ul>
<p><strong>4. Des cils frisés en crochet après un rehaussement s'expliquent le plus souvent par :</strong></p>
<ul><li>A. un pad trop petit ou une lotion appliquée jusqu'aux pointes</li><li>B. un pad trop grand</li><li>C. un temps de lotion 2 trop court</li><li>D. un dégraissage insuffisant</li></ul>
<p><strong>5. Concernant les lentilles de contact :</strong></p>
<ul><li>A. la cliente peut les garder si elle ferme bien les yeux</li><li>B. elles sont retirées avant la prestation et ne sont pas remises immédiatement après</li><li>C. elles sont retirées seulement pour la teinture</li><li>D. elles protègent l'œil des lotions</li></ul>
<p><strong>6. Où applique-t-on la lotion 1 ?</strong></p>
<ul><li>A. Sur toute la longueur du cil, pointes comprises</li><li>B. Sur la paupière, au ras des cils</li><li>C. De la base jusqu'aux deux tiers environ du cil, sans toucher la peau ni les pointes, selon la notice</li><li>D. Uniquement sur les pointes</li></ul>
<p><strong>7. De la lotion coule dans l'œil de la cliente. Première série de gestes :</strong></p>
<ul><li>A. Terminer le temps de pose puis rincer</li><li>B. Arrêter, retirer le produit, rincer abondamment au sérum physiologique ou à l'eau, sans frotter</li><li>C. Appliquer la lotion 2 pour neutraliser</li><li>D. Mettre un collyre du salon</li></ul>
<p><strong>8. Quel texte encadre les colorants autorisés pour la teinture des cils ?</strong></p>
<ul><li>A. Le règlement (CE) n° 1272/2008 (CLP)</li><li>B. Le règlement (UE) 2016/679 (RGPD)</li><li>C. Les annexes du règlement (CE) n° 1223/2009 relatif aux produits cosmétiques</li><li>D. La loi n° 96-603 du 5 juillet 1996</li></ul>
<p><strong>9. Lors d'une séance combinée, l'ordre usuel indiqué par les fabricants est :</strong></p>
<ul><li>A. teinture, puis lotion 1, puis lotion 2</li><li>B. lotion 1, teinture, lotion 2</li><li>C. lotion 1, lotion 2, puis teinture sur le pad, puis soin</li><li>D. soin, teinture, lotions</li></ul>
<p><strong>10. Que doit au minimum contenir la ligne de traçabilité d'un rehaussement ?</strong></p>
<ul><li>A. Le prix et le mode de paiement</li><li>B. Les produits avec numéros de lot, les temps réels par œil, la taille du pad et les observations</li><li>C. Seulement la date</li><li>D. Le nom du fournisseur uniquement</li></ul>
<h3>Correction</h3>
<p><strong>1 – B.</strong> Les ponts disulfure, liaisons covalentes entre deux cystéines, fixent la forme durable du cil. Les liaisons hydrogène (A) et salines (C) ne donnent qu'une forme temporaire ; les liaisons peptidiques (D) forment la chaîne elle-même et ne doivent pas être rompues.</p>
<p><strong>2 – C.</strong> La lotion 2 est oxydante : elle reconstruit les ponts disulfure dans la position imposée par le pad. Le dégraissage (A) est une étape de préparation ; la rupture (B) est le rôle de la lotion 1 ; la coloration (D) relève de la teinture.</p>
<p><strong>3 – C.</strong> La tige déjà transformée serait surtraitée. On attend la repousse et on suit la notice, qui indique souvent un délai de plusieurs semaines. Dépasser le maximum (B) est exclu en toutes circonstances.</p>
<p><strong>4 – A.</strong> Quand la pointe dépasse un pad trop petit ou reçoit de la lotion, elle s'enroule. Un pad trop grand (B) donne au contraire une courbure faible ; C et D expliquent plutôt une courbure qui ne tient pas.</p>
<p><strong>5 – B.</strong> Une lentille peut piéger du produit ou des vapeurs contre la cornée. On la retire avant et on ne la remet qu'après le délai conseillé par la notice.</p>
<p><strong>6 – C.</strong> La marge à la base protège la peau ; les pointes, plus fines, friseraient. La notice précise la zone exacte.</p>
<p><strong>7 – B.</strong> Arrêt, retrait, rinçage abondant de l'angle interne vers l'externe, sans frotter ; avis médical si les symptômes persistent ; fiche renseignée. Ajouter un autre produit (C, D) est dangereux.</p>
<p><strong>8 – C.</strong> Les colorants utilisables dans les produits pour cils sont encadrés par les annexes du règlement (CE) n° 1223/2009, avec usage professionnel et test préalable. Le CLP (A) concerne la classification des dangers, le RGPD (B) les données personnelles, la loi de 1996 (D) la qualification professionnelle.</p>
<p><strong>9 – C.</strong> Le rehaussement est conduit jusqu'au bout, puis la teinture est appliquée sur les cils encore plaqués, avec un temps souvent réduit ; la notice de la gamme reste prioritaire.</p>
<p><strong>10 – B.</strong> Les lots, les temps réels, la taille du pad et les observations permettent de reproduire, de corriger et de réagir en cas d'effet indésirable.</p>`,
  },
  {
    title: "3.12 – Cas pratique corrigé",
    content: `<h3>Énoncé</h3>
<p><em>Personnages et lieu fictifs.</em> Un mardi, à L'Atelier Prunelle, Inès reçoit successivement deux clientes.</p>
<p><strong>Camille</strong> revient sept semaines après son premier rehaussement avec teinture. Elle est ravie, ses nouveaux cils ont repoussé droits et la couleur s'est estompée. Elle signale qu'elle a eu « un petit orgelet » il y a dix jours, aujourd'hui guéri selon elle, et qu'elle a changé de marque de lentilles. Ce matin, l'œil gauche est légèrement rosé au bord de la paupière. Elle porte ses lentilles.</p>
<p><strong>Mme Duval</strong> vient pour son premier rehaussement doux. Son test préalable réalisé la semaine dernière avec la teinture gris anthracite et la gamme de rehaussement est négatif. Elle n'a pas son appareil auditif aujourd'hui. Ses cils mesurent environ 6 à 7 mm au centre, sont fins, clairsemés à l'angle externe de l'œil droit.</p>
<h3>Consignes</h3>
<ol>
<li>Pour Camille, indiquez si la prestation peut avoir lieu aujourd'hui. Justifiez et décrivez ce que vous dites et faites.</li>
<li>Pour Mme Duval, décrivez comment vous adaptez la communication avant, pendant et après la prestation.</li>
<li>Pour Mme Duval, précisez le choix du pad, le raisonnement sur le temps de pose, l'ordre des étapes et la zone d'application.</li>
<li>Pendant la teinture de Mme Duval, elle porte brusquement la main à son œil droit en signalant une brûlure. Décrivez la conduite à tenir.</li>
<li>Rédigez la ligne de traçabilité de la prestation de Mme Duval (en supposant qu'aucun incident ne se produise) et les trois conseils écrits essentiels.</li>
</ol>
<h3>Corrigé</h3>
<p><strong>1. Camille : report.</strong> La paupière gauche est rosée et un orgelet récent est signalé. Même si la cliente le dit guéri, une rougeur visible au bord de la paupière est un signal de report : la praticienne ne juge pas de la guérison, elle n'applique pas de produits chimiques sur une zone qui présente un signe d'inflammation. Inès explique calmement : « Je vois une petite rougeur au bord de votre paupière gauche. Par sécurité, je préfère ne pas appliquer de lotion aujourd'hui. Je vous conseille de montrer votre œil à votre médecin ou à votre ophtalmologiste, d'autant que vous avez changé de lentilles. Dès que vous aurez son accord et que l'œil sera parfaitement calme, nous reprogrammerons. » Elle note sur la fiche : date, observation, report, orientation conseillée. Elle signale aussi que les lentilles devront être retirées et non remises aussitôt lors du prochain rendez-vous, et que le test préalable sera refait selon la notice si un nouveau produit est utilisé ou si la notice l'impose à chaque prestation. Le changement de marque de lentilles n'est pas en soi une contre-indication, mais il fait partie des éléments que le médecin pourra apprécier.</p>
<p><strong>2. Communication avec Mme Duval.</strong></p>
<ul>
<li><em>Avant</em> : se placer face à elle, bien éclairée, parler distinctement sans crier, phrases courtes, reformulation pour vérifier la compréhension ; présenter par écrit et en gros caractères le déroulé et ce qu'elle va ressentir ; rappeler à l'aide d'une photo pourquoi l'effet sera doux ; convenir d'un <strong>code gestuel</strong> avant qu'elle ferme les yeux (tape légère sur l'épaule pour annoncer une étape, main levée en cas de gêne).</li>
<li><em>Pendant</em> : contact tactile léger et prévisible à chaque étape, observation attentive du visage (larmoiement, crispation), pauses si nécessaire.</li>
<li><em>Après</em> : la faire asseoir, lui montrer le résultat dans le miroir, lui remettre les conseils écrits, vérifier sa compréhension, lui indiquer comment joindre le salon (SMS ou courriel plutôt que téléphone si elle le préfère).</li>
</ul>
<p><strong>3. Protocole technique pour Mme Duval.</strong></p>
<ul>
<li><em>Pad</em> : pour des cils courts, un petit pad donnerait une courbure marquée ; mais l'objectif est un effet doux sur des cils fragiles. Inès retient un pad de taille intermédiaire, dont le haut est atteint par la pointe des cils sans être dépassé, pour un simple redressement. Elle vérifie la symétrie de position des deux pads.</li>
<li><em>Temps</em> : cils fins, fragilisés par l'âge : <strong>bas de la fourchette de la notice</strong>, ou protocole « cils fragiles » s'il existe ; jamais au-delà du maximum ; même temps sur les deux yeux, sauf différence d'état constatée.</li>
<li><em>Zone fragile</em> : à l'angle externe de l'œil droit, les cils clairsemés sont positionnés avec une grande délicatesse ; aucun cil n'est tiré ; Inès vérifie qu'aucun cil n'est croisé.</li>
<li><em>Ordre</em> : entretien et vérification du test, installation, hygiène des mains, dégraissage, patchs, pads, positionnement des cils, lotion 1 (base et deux tiers, marge à la base, pointes non traitées), retrait, lotion 2 sur la même zone, retrait, teinture gris anthracite sur le pad avec temps réduit selon notice, retrait de la teinture, décollage des cils à l'eau ou au soin, retrait des pads et patchs, soin nourrissant, contrôle assis.</li>
</ul>
<p><strong>4. Brûlure à l'œil droit pendant la teinture.</strong> Inès arrête immédiatement et la rassure par un contact sur l'épaule (elle ne l'entend pas bien). Elle retire la teinture visible sur les cils et la paupière, retire le pad et le patch de l'œil droit, puis rince abondamment l'œil au sérum physiologique ou à l'eau propre, plusieurs minutes, paupière maintenue ouverte, de l'angle interne vers l'angle externe, sans frotter. Elle n'applique aucun autre produit. Si la brûlure, la rougeur ou une gêne visuelle persistent après le rinçage, elle organise un avis médical sans délai (médecin, urgences ophtalmologiques, 15 si signes inquiétants) en confiant l'emballage ou la notice de la teinture et du révélateur. La prestation n'est pas reprise ce jour-là. Elle note sur la fiche l'heure, le produit, les lots, les gestes et l'orientation. Si l'effet est grave, elle le déclare à l'ANSM au titre de la cosmétovigilance (article 23 du règlement (CE) n° 1223/2009) et informe la personne responsable du produit.</p>
<p><strong>5. Traçabilité et conseils.</strong></p>
<p>Ligne de traçabilité type : « Date. Rehaussement doux + teinture gris anthracite. Test préalable du [date], lots notés, négatif. Cils 6–7 mm, fins, clairsemés à l'angle externe de l'œil droit. Pad [taille] les deux yeux. Lotion 1 (lot, date d'ouverture) : [x] min œil droit / [x] min œil gauche, bas de fourchette de la notice. Lotion 2 (lot) : [x] min / [x] min. Teinture + révélateur (lots) : [x] min, temps réduit selon notice. Bonne tolérance. Communication : code gestuel, consignes écrites remises. Résultat : redressement léger, symétrique. Prochaine évaluation : [date]. »</p>
<p>Trois conseils écrits essentiels : ne pas mouiller les cils ni s'exposer à la vapeur pendant la durée indiquée par la notice ; ne pas frotter les yeux, démaquiller en douceur et appliquer le soin nourrissant conseillé ; contacter le salon et consulter un médecin en cas de rougeur, gonflement, démangeaison ou douleur.</p>
<h3>Grille d'auto-évaluation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Acquis</th><th>En cours</th><th>Non acquis</th></tr>
<tr><td>J'ai décidé le report pour Camille et je l'ai justifié sans poser de diagnostic</td><td></td><td></td><td></td></tr>
<tr><td>J'ai orienté Camille vers un médecin et prévu la reprise (lentilles, test)</td><td></td><td></td><td></td></tr>
<tr><td>J'ai adapté la communication de Mme Duval avant, pendant et après (face à face, écrit, code gestuel)</td><td></td><td></td><td></td></tr>
<tr><td>J'ai justifié la taille du pad par la longueur des cils et l'effet doux recherché</td><td></td><td></td><td></td></tr>
<tr><td>J'ai situé le temps de pose dans la fourchette de la notice sans inventer de valeur</td><td></td><td></td><td></td></tr>
<tr><td>J'ai respecté l'ordre rehaussement puis teinture, et la zone d'application</td><td></td><td></td><td></td></tr>
<tr><td>J'ai décrit la conduite à tenir en cas de produit dans l'œil (arrêt, retrait, rinçage, avis médical, fiche, cosmétovigilance)</td><td></td><td></td><td></td></tr>
<tr><td>Ma ligne de traçabilité contient lots, temps par œil, pad, tolérance et suivi</td><td></td><td></td><td></td></tr>
<tr><td>Mes conseils écrits sont clairs, adaptés et compréhensibles par la cliente</td><td></td><td></td><td></td></tr>
</table>`,
  },
];
