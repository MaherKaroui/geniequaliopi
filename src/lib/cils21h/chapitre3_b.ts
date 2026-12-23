import type { CourseChapter } from "../courseContent";

/** Support de cours RS7650 – 21 h (FORMA-SOUM) — chapitre 3, sections 3.5 à 3.7. */
export const SECTIONS_3_B: CourseChapter["sections"] = [
  {
    title: "3.5 – Contre-indications, précautions et test préalable",
    content: `<h3>Le principe : la praticienne ne diagnostique pas</h3>
<p>Le rehaussement et la teinture mettent des produits chimiques à quelques millimètres de l'œil. L'entretien préalable vu au Module 1 (compétence C1) s'applique donc ici avec une attention particulière. La règle ne change pas : <strong>la praticienne en esthétique ne pose pas de diagnostic médical</strong>. Si elle observe une rougeur, un gonflement, un écoulement ou si la cliente décrit un trouble, elle reporte la prestation et oriente vers un médecin (médecin traitant, ophtalmologiste, ou pharmacien pour un premier conseil). Elle explique sa décision sans inquiéter et sans nommer une maladie.</p>
<h3>Les contre-indications qui conduisent à reporter ou refuser</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Situation</th><th>Pourquoi c'est un problème</th><th>Décision</th></tr>
<tr><td>Œil rouge, irrité, larmoyant, conjonctivite, orgelet, chalazion, blépharite, kératite en cours</td><td>Risque d'aggravation et de propagation ; les produits peuvent pénétrer une muqueuse lésée</td><td>Report, orientation médicale</td></tr>
<tr><td>Chirurgie oculaire récente (chirurgie réfractive, cataracte, blépharoplastie)</td><td>Tissus en cicatrisation, sensibilité accrue</td><td>Report jusqu'à l'accord du médecin qui a opéré</td></tr>
<tr><td>Sécheresse oculaire importante, traitement par isotrétinoïne</td><td>Œil moins protégé par les larmes, irritation plus probable ; cils parfois plus fragiles</td><td>Report ou avis médical préalable</td></tr>
<tr><td>Allergie connue à un composant (thioglycolates, cystéamine, colorants, latex des patchs, adhésifs)</td><td>Réaction allergique possible, parfois sévère</td><td>Refus du produit concerné ; alternative seulement si la composition est différente et si le test préalable est négatif</td></tr>
<tr><td>Réaction lors d'une prestation précédente (démangeaisons, gonflement, rougeur des paupières)</td><td>Sensibilisation probable</td><td>Refus, orientation médicale ; noter sur la fiche</td></tr>
<tr><td>Chimiothérapie en cours ou récente</td><td>Cils souvent absents ou très fragiles, peau sensible</td><td>Abstention, avis médical</td></tr>
<tr><td>Trichotillomanie (arrachage compulsif des cils)</td><td>Cils irréguliers ou absents, situation qui relève d'un accompagnement adapté</td><td>Abstention bienveillante, sans jugement</td></tr>
<tr><td>Paupières gonflées après une prestation faite ailleurs (cas de Léa)</td><td>Possible réaction allergique ou irritative en cours</td><td>Aucune prestation, orientation médicale</td></tr>
<tr><td>Cils très abîmés, cassés, clairsemés</td><td>Risque de casse supplémentaire</td><td>Report ou rehaussement très doux, à discuter</td></tr>
</table>
<h3>Les précautions qui permettent de réaliser la prestation dans de bonnes conditions</h3>
<ul>
<li><strong>Lentilles de contact</strong> : elles doivent être <strong>retirées avant la prestation</strong>, et la cliente ne les remet pas immédiatement après. De nombreuses notices conseillent d'attendre quelques heures, le temps que d'éventuels résidus de produit soient éliminés par les larmes. Une lentille peut piéger une vapeur ou une goutte de produit contre la cornée. Demandez à la cliente d'apporter son étui et ses lunettes (cas de Camille).</li>
<li><strong>Yeux sensibles</strong> : travailler avec très peu de produit, ne jamais charger la brossette, rester à distance de la ligne d'implantation, demander à la cliente de garder les yeux fermés sans les serrer, vérifier régulièrement son confort.</li>
<li><strong>Grossesse et allaitement</strong> : il s'agit d'une <strong>précaution</strong>. Les changements hormonaux peuvent modifier la réaction du cil (résultat moins prévisible) et la sensibilité de la peau ; certaines clientes tolèrent mal les odeurs. Beaucoup de professionnelles préfèrent différer, ou proposer la prestation après information et accord de la cliente, en suivant la notice du fabricant, qui peut comporter une mention spécifique.</li>
<li><strong>Dépose récente d'extensions</strong> : attendre que les cils naturels aient récupéré. Il n'existe pas de délai réglementaire : on observe l'état des cils et on suit la notice. Le plus souvent, on laisse passer plusieurs semaines, et l'on applique un soin entre-temps.</li>
<li><strong>Rehaussement récent</strong> : délai entre deux rehaussements selon la notice et l'état du cil (voir section 3.3).</li>
<li><strong>Peau réactive, eczéma des paupières</strong> : prudence, patchs adaptés aux peaux sensibles, avis médical si l'eczéma est actif.</li>
<li><strong>Clientes qui ne peuvent pas rester allongées 45 à 60 minutes sans bouger</strong> (toux, anxiété, douleurs dorsales) : adapter l'installation, prévoir des pauses entre les deux yeux si la technique le permet, ou renoncer.</li>
<li><strong>Mineures</strong> : se référer à la politique du salon et à la notice (certaines gammes déconseillent l'usage avant un âge donné) ; l'accord du représentant légal est indispensable.</li>
</ul>
<h3>Le test préalable</h3>
<p>Le test préalable a pour but de repérer une sensibilité aux produits <strong>avant</strong> la prestation complète. Ses modalités (zone, délai, produit testé) sont celles de la <strong>notice du fabricant</strong> : c'est elle qui fait foi. Pour la teinture des cils, les notices demandent habituellement un test réalisé plusieurs jours ou au moins 48 heures avant la prestation, y compris pour une cliente fidèle, puisqu'une sensibilisation peut apparaître à tout moment. Pour les lotions de rehaussement, de nombreuses gammes recommandent également un test.</p>
<p>Déroulé type, à adapter à la notice :</p>
<ol>
<li>Expliquer le but du test et recueillir l'accord de la cliente.</li>
<li>Nettoyer la zone indiquée par la notice (souvent derrière l'oreille ou au pli du coude).</li>
<li>Appliquer une petite quantité du produit tel qu'il sera utilisé (pour la teinture : mélange colorant + révélateur préparé selon la notice).</li>
<li>Laisser en place la durée prévue, puis retirer si la notice le demande.</li>
<li>Remettre à la cliente une consigne écrite : surveiller la zone jusqu'au rendez-vous, ne pas venir et prévenir en cas de rougeur, démangeaison, brûlure, gonflement ou petites vésicules.</li>
<li>Noter sur la fiche cliente : date, heure, produits et numéros de lot testés, zone, résultat constaté le jour du rendez-vous.</li>
</ol>
<p>Un test négatif <strong>réduit</strong> le risque mais ne le supprime pas : la vigilance pendant la prestation reste nécessaire. Un test positif, même léger, conduit à <strong>renoncer au produit concerné</strong>.</p>
<h3>Le consentement et les données de santé</h3>
<p>Les informations recueillies (allergies, traitements, grossesse, chirurgie) sont des <strong>données de santé</strong> au sens de l'article 9 du règlement (UE) 2016/679 (RGPD). Elles ne sont collectées que si elles sont nécessaires à la sécurité de la prestation, avec l'accord explicite de la cliente, conservées de façon sécurisée et pour une durée limitée, conformément aux recommandations de la CNIL. La fiche est signée par la cliente, qui atteste avoir reçu l'information sur les risques et les consignes.</p>
<h3>Rappel : la qualification professionnelle</h3>
<p>L'article 16 de la loi n° 96-603 du 5 juillet 1996 réserve l'exercice des soins esthétiques à des personnes qualifiées ou placées sous le contrôle effectif et permanent d'une personne qualifiée. Les prérequis de cette formation (diplôme d'esthétique-cosmétique ou de coiffure, ou expérience d'au moins un an dans l'esthétique ou le bien-être) s'inscrivent dans cette logique : la technique du rehaussement s'ajoute à un socle professionnel existant.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Œil irrité ou pathologie oculaire, chirurgie récente, allergie connue, réaction antérieure : report ou refus, orientation médicale, pas de diagnostic.</li>
<li>Lentilles retirées avant la prestation et non remises immédiatement après.</li>
<li>Grossesse : précaution, décision éclairée avec la cliente et selon la notice.</li>
<li>Test préalable selon la notice, notamment pour la teinture ; un test positif = renoncer au produit.</li>
<li>Données de santé : collecte limitée, consentement, sécurité (RGPD, art. 9).</li>
</ul></div>`,
  },
  {
    title: "3.6 – Le protocole du rehaussement pas à pas",
    content: `<h3>Vue d'ensemble</h3>
<p>Un rehaussement complet dure en général entre 45 minutes et 1 heure en cabine, entretien compris. Lors de la mise en situation de certification, vous disposez de 1 h 30, ce qui laisse le temps de travailler calmement et de commenter vos gestes si le jury le demande. Le protocole ci-dessous suit un ordre logique ; votre notice peut prévoir des variantes (temps, ordre de certaines étapes, film protecteur) qui ont alors priorité.</p>
<h3>Phase 1 : accueil et préparation (10 à 15 minutes)</h3>
<ol>
<li><strong>Accueil et entretien</strong> : relire la fiche, vérifier le résultat du test préalable, rechercher les contre-indications du jour (« Avez-vous les yeux irrités aujourd'hui ? Avez-vous changé de traitement ? »). Faire retirer les lentilles et les ranger dans leur étui.</li>
<li><strong>Analyse des cils</strong> et définition du résultat souhaité, photo « avant » si la cliente l'accepte (et uniquement avec son accord).</li>
<li><strong>Installation</strong> : cliente allongée, tête bien calée, front dégagé par un bandeau, éclairage qui n'éblouit pas.</li>
<li><strong>Hygiène des mains</strong> par friction hydroalcoolique (méthode de la norme EN 1500 vue au Module 1), port des gants pour la manipulation des produits.</li>
<li><strong>Démaquillage et dégraissage</strong> des cils et de la paupière : retirer mascara, eye-liner et crème. Les cils doivent être parfaitement propres et secs ; un résidu gras empêche le baume de tenir et les lotions d'agir uniformément.</li>
<li><strong>Protection des cils inférieurs</strong> : patch hydrogel ou ruban, posé sans toucher la muqueuse et sans tirer la paupière. Les cils inférieurs doivent être entièrement couverts pour ne pas se coller au pad ni recevoir de lotion.</li>
</ol>
<h3>Phase 2 : pose du pad et positionnement des cils (10 à 15 minutes)</h3>
<ol start="7">
<li><strong>Choix du pad</strong> selon l'analyse (section 3.3). Le présenter contre la paupière fermée pour vérifier la taille.</li>
<li><strong>Fixation du pad</strong> : appliquer une très fine couche de baume ou de colle de rehaussement sur la face du pad en contact avec la paupière, ou directement sur la paupière selon la gamme. Placer le pad <strong>au ras de la ligne d'implantation</strong>, en suivant sa courbe, de l'angle interne à l'angle externe. Un pad posé trop haut laisse la racine du cil droite (effet « cil cassé » au milieu) ; posé trop bas, il ne permet pas de remonter les cils de la base.</li>
<li><strong>Positionnement des cils</strong> : appliquer un peu de baume sur le pad par petites zones. Avec l'outil de positionnement, soulever les cils par petites mèches, puis les séparer un à un et les plaquer sur le pad en les <strong>peignant vers le haut, bien parallèles, sans croisement</strong>. Commencer par le centre, puis l'intérieur, puis l'extérieur. Les cils doivent être droits, perpendiculaires à la ligne d'implantation (ou légèrement orientés vers l'extérieur pour les cils de l'angle externe, si l'on veut ouvrir le regard).</li>
<li><strong>Contrôle</strong> : vérifier sous la lampe qu'aucun cil n'est resté sous le pad, croisé ou plié, que les cils inférieurs sont toujours protégés et que le baume ne déborde pas sur la ligne d'implantation.</li>
<li><strong>Second œil</strong> : soit on prépare les deux yeux avant d'appliquer la lotion 1, en décalant les minuteurs ; soit on traite un œil après l'autre. La première méthode est plus rapide, la seconde plus simple pour une débutante ou une cliente sensible. Dans tous les cas, <strong>chaque œil a son propre chronométrage</strong>.</li>
</ol>
<h3>Phase 3 : lotion 1 (temps selon notice)</h3>
<ol start="12">
<li>Déposer une goutte de lotion 1 sur la palette, la prélever avec une micro-brossette <strong>légèrement chargée</strong>.</li>
<li>Appliquer sur <strong>la partie inférieure du cil, de la base jusqu'aux deux tiers environ de sa longueur</strong>, en laissant libre une petite marge (souvent indiquée de l'ordre de 1 à 2 mm) au ras de la paupière pour éviter le contact avec la peau, et <strong>sans traiter les pointes</strong>, déjà plus fines et qui friseraient. Suivez la zone d'application exacte décrite par votre notice.</li>
<li>Déclencher immédiatement le minuteur. Pendant la pose, rester à côté de la cliente, surveiller son confort (picotement, larmoiement) et l'absence de coulure.</li>
<li>Si la notice le prévoit, couvrir d'un film protecteur.</li>
<li>À la fin du temps, <strong>retirer soigneusement la lotion 1</strong> avec un coton-tige sec ou légèrement humidifié, selon la notice, en essuyant de la base vers la pointe sans décoller les cils du pad. Il ne doit plus rester de produit réducteur avant l'application de la lotion 2.</li>
</ol>
<h3>Phase 4 : lotion 2 (temps selon notice)</h3>
<ol start="17">
<li>Appliquer la lotion 2 sur <strong>la même zone</strong> que la lotion 1, avec une nouvelle micro-brossette.</li>
<li>Déclencher le minuteur, surveiller.</li>
<li>Retirer la lotion 2 de la même façon, avec un coton-tige propre.</li>
</ol>
<h3>Phase 5 : teinture éventuelle, soin et finition</h3>
<ol start="20">
<li>Si une teinture est prévue, elle se fait à ce moment-là, cils toujours sur le pad (voir section 3.9).</li>
<li><strong>Décoller les cils du pad</strong> avec un coton-tige imbibé d'eau ou du soin nourrissant, ou du produit prévu par la gamme, par petites zones, en remontant doucement depuis la base. Ne jamais tirer.</li>
<li>Retirer le pad en le faisant glisser doucement, puis le patch inférieur, en maintenant la peau.</li>
<li>Nettoyer délicatement les résidus de baume sur la paupière.</li>
<li>Appliquer le <strong>soin nourrissant</strong>, peigner les cils au goupillon, vérifier la symétrie.</li>
<li>Faire ouvrir les yeux, contrôler le résultat en position assise, face à la cliente. Photo « après » si elle l'accepte.</li>
<li>Remettre les <strong>conseils post-prestation</strong> à l'oral et par écrit, remplir la fiche (produits, lots, temps réels, observations).</li>
<li>Évacuer les déchets, nettoyer et désinfecter le matériel et le poste.</li>
</ol>
<h3>Tableau des temps indicatifs</h3>
<p>Le tableau suivant montre comment raisonner. Les temps chiffrés sont ceux d'une <strong>notice fictive</strong> utilisée en formation pour l'exercice ; ils ne s'appliquent à aucun produit réel. En cabine comme à l'examen, ce sont <strong>les temps de la notice du produit utilisé</strong> qui font foi.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Type de cil</th><th>Lotion 1 (notice fictive « Gamme Exercice »)</th><th>Lotion 2 (notice fictive)</th><th>Raisonnement</th></tr>
<tr><td>Fins, clairs, sensibilisés</td><td>Bas de fourchette : 6 min</td><td>6 min</td><td>Pénétration rapide, risque de surtraitement</td></tr>
<tr><td>Normaux</td><td>Milieu : 8 min</td><td>8 min</td><td>Cas de référence</td></tr>
<tr><td>Épais, foncés, résistants</td><td>Haut de fourchette : 10 min</td><td>10 min</td><td>Cuticule serrée</td></tr>
<tr><td>Fragilisés par l'âge</td><td>Bas de fourchette, voire en dessous si la notice prévoit un protocole « cils fragiles »</td><td>Idem</td><td>Préserver la tige</td></tr>
<tr><td>Quel que soit le cil</td><td colspan="2">Jamais au-delà du maximum indiqué par le fabricant</td><td>Respect de l'étiquetage et des conditions d'emploi</td></tr>
</table>
<p>Certaines gammes proposent des temps différents pour la lotion 1 et la lotion 2, d'autres des temps identiques, d'autres encore un protocole « express » avec des lotions différentes. Votre réflexe doit être : <em>« J'ai lu la notice de ce produit, j'ai observé ce cil, je choisis ce temps dans la fourchette, je le note. »</em></p>
<h3>Ce que l'on dit à la cliente pendant la prestation</h3>
<ul>
<li>Au début : « Vous allez garder les yeux fermés pendant environ trois quarts d'heure. Si vous ressentez une brûlure ou un picotement qui augmente, dites-le-moi tout de suite, je réagis immédiatement. »</li>
<li>Pendant les temps de pose : « Tout se passe bien, nous en sommes à la première lotion, encore quelques minutes. »</li>
<li>À la fin : « Ne mouillez pas vos cils pendant les prochaines 24 heures environ (selon la notice) ; évitez le sauna, le hammam, la vapeur, le mascara et le recourbe-cils pendant cette période. »</li>
</ul>
<h3>Les conseils post-prestation à remettre par écrit</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Période</th><th>Conseils</th></tr>
<tr><td>Premières 24 heures environ (selon notice)</td><td>Ne pas mouiller les cils, éviter vapeur, sauna, hammam, piscine, sport très intense ; ne pas frotter les yeux ; pas de mascara ; dormir de préférence sur le dos</td></tr>
<tr><td>Les semaines suivantes</td><td>Démaquillant doux, de préférence sans huile les premiers jours si la notice le conseille ; brosser les cils chaque matin ; soin nourrissant si recommandé ; mascara possible, sans waterproof agressif ; pas de recourbe-cils chauffant</td></tr>
<tr><td>Signaux d'alerte</td><td>Rougeur, gonflement, démangeaison, douleur, vision trouble : contacter la praticienne et consulter un médecin</td></tr>
<tr><td>Prochain rendez-vous</td><td>Nouveau rehaussement selon la repousse, souvent après 6 à 8 semaines, à confirmer selon la notice et l'état des cils</td></tr>
</table>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Cils propres et secs, cils inférieurs protégés, pad au ras de la ligne d'implantation.</li>
<li>Cils séparés, parallèles, sans croisement, peignés vers le haut sur le pad.</li>
<li>Lotions appliquées sur la base et les deux tiers du cil, sans toucher la peau ni les pointes.</li>
<li>Un minuteur par œil, temps choisi dans la fourchette de la notice et noté.</li>
<li>Lotion 1 retirée avant d'appliquer la lotion 2 ; cils décollés doucement ; soin nourrissant ; conseils écrits.</li>
</ul></div>`,
  },
  {
    title: "3.7 – Courbure symétrique, erreurs fréquentes et conduite à tenir en cas d'incident",
    content: `<h3>Obtenir une courbure adaptée</h3>
<p>Une courbure « réussie » n'est pas la plus spectaculaire : c'est celle qui met en valeur l'œil de la cliente, respecte la santé du cil et correspond à la demande exprimée. Trois éléments la déterminent : la <strong>taille du pad</strong>, la <strong>position du pad</strong> par rapport à la ligne d'implantation, et la <strong>façon dont les cils ont été posés</strong> (angle, tension, régularité). Le temps de pose, lui, agit sur la tenue de la courbure, pas sur sa forme.</p>
<h3>Obtenir une courbure symétrique</h3>
<p>Les deux yeux ne sont jamais tout à fait identiques : longueur et densité des cils, forme de la paupière, implantation peuvent différer. La symétrie se prépare :</p>
<ul>
<li>mesurer ou comparer la longueur des cils sur les deux yeux avant de choisir les pads ; ne pas supposer qu'ils sont égaux ;</li>
<li>placer les deux pads à la même hauteur par rapport à la ligne d'implantation, en vérifiant de face, cliente les yeux fermés ;</li>
<li>orienter les cils de la même façon sur les deux yeux (même angle vers l'extérieur aux angles externes) ;</li>
<li>appliquer les lotions avec la même quantité et sur la même zone ;</li>
<li>chronométrer séparément et respecter le même temps, sauf si l'on a constaté une différence d'état entre les deux yeux ;</li>
<li>contrôler le résultat en position assise, yeux ouverts, en regardant la cliente bien en face, puis de profil.</li>
</ul>
<h3>Les erreurs fréquentes, leurs causes et leurs remèdes</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Défaut constaté</th><th>Causes probables</th><th>Prévention</th><th>Conduite à tenir</th></tr>
<tr><td><strong>Cils frisés</strong> (pointe en crochet, effet « boucle »)</td><td>Pad trop petit ; lotion appliquée jusqu'aux pointes ; temps trop long</td><td>Pad adapté à la longueur ; zone d'application limitée aux deux tiers ; temps dans la fourchette basse pour les cils fins</td><td>Ne pas refaire un rehaussement immédiatement ; soins nourrissants ; la situation s'améliore avec la repousse ; noter l'erreur pour la prochaine fois</td></tr>
<tr><td><strong>Courbure insuffisante</strong> ou qui retombe en quelques jours</td><td>Pad trop grand ; cils mal dégraissés ; temps trop court ; lotion 2 mal appliquée ; produit oxydé (flacon ouvert depuis longtemps) ; cils mouillés trop tôt par la cliente</td><td>Dégraissage soigneux ; contrôle de la date d'ouverture ; application complète de la lotion 2 ; conseils post-prestation</td><td>Ne pas recommencer tout de suite : les cils ont déjà été traités. Si un nouveau passage est envisagé, il doit l'être après un délai et uniquement si la notice le permet ; le plus sûr est d'attendre la repousse</td></tr>
<tr><td><strong>Cils croisés</strong>, en zigzag, qui partent dans tous les sens</td><td>Cils posés en paquets sur le pad, sans séparation ; cils déplacés pendant la pose</td><td>Séparer cil à cil avec l'outil ; contrôle sous la lampe avant la lotion 1</td><td>Brossage et soin ; la forme se fixe telle qu'elle a été posée : prévention avant tout</td></tr>
<tr><td><strong>Effet « cil cassé »</strong> (angle marqué au milieu, racine restée droite)</td><td>Pad posé trop haut sur la paupière</td><td>Pad au ras de la ligne d'implantation</td><td>Attendre la repousse ; expliquer à la cliente</td></tr>
<tr><td><strong>Asymétrie</strong> entre les deux yeux</td><td>Pads différents ou à des hauteurs différentes ; temps différents par erreur</td><td>Contrôle de face avant la lotion 1 ; un minuteur par œil</td><td>Constat honnête ; correction éventuelle seulement selon la notice et après délai</td></tr>
<tr><td><strong>Cils cassés</strong>, secs, ternes</td><td>Surtraitement : temps trop long, rehaussements trop rapprochés, cils déjà fragilisés ; arrachage au retrait du pad</td><td>Analyse de l'historique ; temps adapté ; retrait du pad en douceur après humidification</td><td>Soins nourrissants ; pas de nouvelle prestation chimique avant récupération ; conseils adaptés</td></tr>
<tr><td><strong>Cils inférieurs collés ou traités</strong></td><td>Patch mal posé, baume ou lotion en excès</td><td>Patch couvrant tous les cils inférieurs ; produit en quantité minime</td><td>Nettoyage immédiat ; observation</td></tr>
<tr><td><strong>Irritation de la paupière</strong></td><td>Lotion appliquée trop près de la peau ; quantité excessive ; peau sensible</td><td>Marge au ras de la ligne d'implantation ; brossette peu chargée</td><td>Retrait immédiat du produit, rinçage, arrêt si la gêne persiste, orientation médicale si nécessaire, fiche renseignée</td></tr>
</table>
<h3>Incident majeur : produit dans l'œil</h3>
<p>Malgré toutes les précautions, une goutte de lotion ou de teinture peut atteindre l'œil, surtout si la cliente ouvre les yeux ou si elle larmoie et que le produit coule. La cliente ressent alors une brûlure, un picotement intense, un larmoiement brutal. La conduite à tenir doit être connue par cœur :</p>
<ol>
<li><strong>Arrêter immédiatement</strong> la prestation et rassurer la cliente d'une voix calme.</li>
<li><strong>Retirer sans attendre</strong> le produit visible sur les cils et la paupière avec un coton propre.</li>
<li>Retirer le pad et les patchs si nécessaire pour permettre l'ouverture de l'œil.</li>
<li><strong>Rincer abondamment</strong> l'œil avec du sérum physiologique ou de l'eau propre, pendant plusieurs minutes, paupière maintenue ouverte, en faisant couler le liquide de l'angle interne vers l'angle externe pour ne pas contaminer l'autre œil. Suivez aussi les consignes de premiers secours de la notice et de la FDS, qui peuvent préciser une durée.</li>
<li>Ne pas frotter, ne pas appliquer de collyre ou de « produit neutralisant » de votre propre initiative.</li>
<li>Si la cliente porte encore une lentille (ce qui ne devrait pas arriver), la faire retirer si c'est facile, puis poursuivre le rinçage.</li>
<li>Si la douleur, la rougeur, la gêne visuelle ou le larmoiement <strong>persistent après le rinçage</strong>, demander un <strong>avis médical</strong> sans délai : médecin, service d'urgences ophtalmologiques, ou appel au 15 en cas de signes inquiétants. Remettre au soignant l'emballage ou la notice du produit, ou une photo de l'étiquette avec la liste des ingrédients.</li>
<li>Ne pas reprendre la prestation ce jour-là.</li>
<li>Noter l'incident sur la fiche cliente : heure, produit, numéro de lot, gestes réalisés, orientation donnée.</li>
<li>Si l'effet indésirable est grave, la professionnelle qui l'a constaté le signale à l'<strong>ANSM</strong> dans le cadre de la <strong>cosmétovigilance</strong> ; l'article 23 du règlement (CE) n° 1223/2009 organise la notification des effets indésirables graves. Prévenir également le fournisseur ou la personne responsable indiquée sur l'étiquette.</li>
</ol>
<h3>Autres incidents</h3>
<ul>
<li><strong>Réaction allergique</strong> (démangeaisons, rougeur, gonflement des paupières pendant ou après la prestation) : arrêt, retrait des produits, rinçage, orientation médicale ; ne pas proposer de nouvelle prestation avec ce produit ; fiche et, si grave, déclaration de cosmétovigilance.</li>
<li><strong>Malaise de la cliente</strong> (position allongée prolongée, anxiété, chaleur) : arrêter, retirer les produits, redresser progressivement, faire respirer calmement, appeler les secours si nécessaire.</li>
<li><strong>Cliente qui ouvre les yeux par réflexe</strong> : prévenir ce risque en l'expliquant au départ et en vérifiant la marge d'application ; en cas de doute de contact, appliquer la conduite à tenir ci-dessus.</li>
</ul>
<h3>L'exemple de Sophie</h3>
<p>Sophie, 36 ans, a les yeux ronds et rapprochés et des cils denses ; elle nage trois fois par semaine. Si elle demandait un rehaussement, Inès retiendrait un pad moyen, des cils de l'angle externe orientés légèrement vers l'extérieur pour étirer visuellement le regard, un temps de pose plutôt en haut de fourchette en raison de la densité et de l'épaisseur, et surtout des consignes claires : pas de piscine pendant la période indiquée par la notice, puis rinçage des cils à l'eau claire après chaque séance et soin nourrissant, le chlore desséchant les cils traités.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>La forme de la courbure dépend du pad (taille, position) et du positionnement des cils ; le temps de pose agit sur sa tenue.</li>
<li>Cils frisés = pad trop petit ou lotion sur les pointes ; cils croisés = séparation insuffisante ; courbure qui retombe = dégraissage, temps ou lotion 2 en cause.</li>
<li>On ne refait jamais un rehaussement immédiatement pour corriger un défaut.</li>
<li>Produit dans l'œil : arrêt, retrait, rinçage abondant au sérum physiologique ou à l'eau, pas de frottement, avis médical si les symptômes persistent, fiche renseignée.</li>
<li>Effet indésirable grave : cosmétovigilance, signalement à l'ANSM (art. 23 du règlement 1223/2009).</li>
</ul></div>`,
  },
];
