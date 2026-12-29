import type { CourseChapter } from "../courseContent";

/** Chapitre 4 (Module 4 – C4), partie B : tenue et suivi, fiche cliente et traçabilité, incidents, cosmétovigilance, réclamations. */
export const SECTIONS_4_B: CourseChapter["sections"] = [
  {
    title: "4.5 – Durée de tenue, retouches et suivi de la cliente à J+7 et J+30",
    content: `<h3>Combien de temps dure un lissage brésilien ?</h3>
<p>C'est la question que toutes les clientes posent. La seule réponse honnête est une fourchette conditionnelle : selon les produits, les fabricants annoncent le plus souvent une tenue de quelques semaines à quelques mois, et cette tenue dépend de plusieurs facteurs que la coiffeuse doit expliquer. On cite la durée annoncée par la notice du produit utilisé, en précisant qu'il s'agit d'une indication, pas d'une garantie.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Facteur</th><th>Influence sur la tenue</th><th>Ce que la coiffeuse peut faire</th></tr>
<tr><td>Nature du cheveu</td><td>Un cheveu ondulé garde souvent mieux le résultat qu'un cheveu très frisé ou crépu, dont la repousse se voit vite</td><td>Annoncer une tenue réaliste dès le diagnostic</td></tr>
<tr><td>Porosité</td><td>Un cheveu très poreux absorbe bien le produit mais le perd aussi plus vite</td><td>Choisir un produit adapté, conseiller des soins réguliers</td></tr>
<tr><td>Fréquence des lavages</td><td>Plus la cliente lave souvent, plus l'effet s'estompe vite</td><td>Conseiller un shampoing doux et espacer les lavages si c'est possible pour elle</td></tr>
<tr><td>Produits utilisés à la maison</td><td>Sulfates, shampoings clarifiants ou « détox » accélèrent la perte</td><td>Expliquer comment lire la liste des ingrédients</td></tr>
<tr><td>Piscine, mer, sport</td><td>Chlore, sel et transpiration réduisent la tenue</td><td>Remettre la routine baignade (4.4)</td></tr>
<tr><td>Respect des consignes des premiers jours</td><td>Un lavage ou une attache trop précoce compromet la fixation</td><td>Donner les consignes par écrit et les faire reformuler</td></tr>
<tr><td>Qualité de l'application</td><td>Mèches trop épaisses, quantité insuffisante, fer mal maîtrisé : résultat irrégulier et moins durable</td><td>Respecter le protocole du module 3 et consigner les paramètres</td></tr>
</table>

<h3>Quand refaire un lissage ?</h3>
<p>On ne refait pas un lissage « dès que ça frisotte ». Les traitements trop rapprochés sensibilisent la fibre, surtout à cause de la chaleur répétée du fer. Les principes :</p>
<ul>
<li>Respecter l'intervalle minimal entre deux prestations indiqué par le fabricant lorsqu'il existe.</li>
<li>Évaluer l'état de la fibre avant chaque nouvelle prestation, avec le même diagnostic qu'au premier rendez-vous : porosité, élasticité (test d'étirement d'un cheveu mouillé), casse, état du cuir chevelu, prestations chimiques intervenues entre-temps.</li>
<li>Concentrer, si le fabricant le permet, l'application sur la repousse et les zones qui ont perdu l'effet, plutôt que de recharger systématiquement des longueurs déjà sensibilisées.</li>
<li>Proposer une coupe d'entretien des pointes à chaque nouvelle prestation.</li>
</ul>

<h3>Pourquoi un suivi après la prestation</h3>
<p>Le suivi n'est pas une démarche commerciale déguisée. Il a trois finalités : vérifier que la cliente va bien (une réaction retardée est possible, une gêne peut ne pas avoir été signalée), vérifier que le résultat tient et que les consignes sont comprises, et nourrir la fiche cliente pour améliorer la prochaine prestation. Il se fait avec l'accord de la cliente sur le canal qu'elle a choisi (SMS, appel, messagerie), accord noté sur la fiche.</p>

<h3>Le contact à J+7</h3>
<p>Une semaine après la prestation, le premier lavage a généralement eu lieu. C'est le moment de vérifier le ressenti et de repérer un éventuel problème.</p>
<ul>
<li><strong>Questions à poser</strong> : « Comment s'est passé votre premier lavage ? Le résultat vous plaît-il toujours ? Avez-vous ressenti une gêne au cuir chevelu, des démangeaisons, des rougeurs ? Avez-vous remarqué des cheveux cassés sur la brosse ? Avez-vous pu suivre les consignes ? »</li>
<li><strong>Si tout va bien</strong> : rappeler le shampoing doux, la protection thermique, et annoncer le contact à J+30.</li>
<li><strong>Si la cliente signale une gêne</strong> : poser des questions précises (où, depuis quand, quelle intensité, évolution), conseiller de consulter un médecin ou un pharmacien sans poser de diagnostic, proposer de la voir au salon, consigner tout sur la fiche, et appliquer la démarche de cosmétovigilance si l'effet est grave (4.8).</li>
<li><strong>Si le résultat déçoit</strong> : proposer un rendez-vous de contrôle pour observer les cheveux, sans promettre de « refaire » tant que l'on n'a pas vu (4.9).</li>
</ul>

<h3>Le contact à J+30</h3>
<p>Un mois après, le contact sert à mesurer la tenue en conditions réelles et à préparer la suite :</p>
<ul>
<li>Évaluer la tenue : proportion de l'effet conservé selon la cliente, zones qui ont repris du volume, différence de texture à la repousse.</li>
<li>Vérifier les habitudes : shampoing utilisé, fréquence des lavages, piscine, chaleur.</li>
<li>Recueillir la satisfaction : une question simple (« Sur une échelle de 1 à 10, quelle est votre satisfaction ? ») et une question ouverte (« Qu'est-ce qui pourrait être amélioré ? »).</li>
<li>Annoncer la période estimée de la prochaine prestation, sans fixer de date sous pression, ou proposer un soin intermédiaire si la cliente le souhaite.</li>
</ul>

<h3>Exemple de messages de suivi de Nadia</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Moment</th><th>Message type</th></tr>
<tr><td>J+7</td><td>« Bonjour Inès, c'est Nadia de Maison Kalia. Comment se passent vos premiers jours avec votre lissage ? Le premier lavage s'est bien passé ? Pas de gêne au cuir chevelu ? Vous pouvez me répondre ici ou m'appeler. »</td></tr>
<tr><td>J+30</td><td>« Bonjour Inès, un mois déjà ! Comment tient votre lissage ? Si vous voulez, dites-moi votre satisfaction de 1 à 10 et ce qu'on pourrait améliorer la prochaine fois. Bonne journée. »</td></tr>
<tr><td>Rappel de prestation (si la cliente a accepté les relances)</td><td>« Bonjour Inès, vous m'aviez dit vouloir refaire votre lissage au printemps. Je peux vous proposer un rendez-vous de diagnostic avant. Répondez simplement si cela vous intéresse. »</td></tr>
</table>
<p>Chaque contact est daté et résumé sur la fiche : réponse obtenue ou non, éléments signalés, suite donnée. Une cliente qui ne répond pas n'est relancée qu'une fois ; elle peut à tout moment demander à ne plus être contactée, et ce choix est respecté et noté.</p>

<h3>Exemple du fil rouge : le J+30 de Yasmine</h3>
<p>Yasmine répond au message de J+30 : son lissage « tient à moitié », surtout sur les longueurs, qui reprennent leur boucle après l'entraînement. Elle note sa satisfaction à 7 sur 10. En lui posant quelques questions, Nadia apprend qu'elle utilise le shampoing du club, très moussant, après chaque séance. Elle lui rappelle de lire la composition et de privilégier un shampoing doux, et inscrit sur la fiche : « tenue réduite par baignades fréquentes et shampoing fort ; prochaine prestation : rediscuter de l'intérêt du lissage au regard de son rythme sportif ». Nadia ne propose pas de « recharger » rapidement : la fibre doit être réévaluée avant toute nouvelle prestation.</p>

<div class="a-retenir"><strong>À retenir</strong><ul>
<li>La durée de tenue est une fourchette dépendant du produit, du cheveu, de l'entretien et des habitudes : on cite la notice, on ne garantit pas.</li>
<li>On ne refait pas un lissage trop tôt ; chaque nouvelle prestation commence par un nouveau diagnostic.</li>
<li>J+7 : vérifier le premier lavage, le confort du cuir chevelu, la casse. J+30 : mesurer la tenue, la satisfaction, préparer la suite.</li>
<li>Le suivi se fait avec l'accord de la cliente, sur son canal, et chaque contact est noté sur la fiche.</li>
</ul></div>`,
  },
  {
    title: "4.6 – La fiche cliente et la traçabilité de la prestation",
    content: `<h3>À quoi sert la fiche cliente</h3>
<p>La fiche cliente a été ouverte au module 1, lors de l'accueil et du diagnostic. Elle se complète tout au long de la prestation et se referme, provisoirement, au moment des finitions. C'est à la fois :</p>
<ul>
<li>une <strong>mémoire technique</strong> : quel produit, quelle quantité, quelle température, quel temps de pose, quel résultat ; elle permet de reproduire ce qui a marché et de corriger ce qui n'a pas marché ;</li>
<li>un <strong>outil de sécurité</strong> : allergies, contre-indications, réactions passées, traitements, avis médical demandé ;</li>
<li>une <strong>preuve</strong> : information donnée, consentement recueilli, consignes remises, numéro de lot du produit utilisé ;</li>
<li>la <strong>base du suivi</strong> : dates de contact, remarques, satisfaction.</li>
</ul>
<p>Une prestation sans fiche ne peut être ni reproduite, ni défendue, ni améliorée. En cas de réaction, sans numéro de lot, on ne peut pas retrouver le produit en cause.</p>

<h3>Les rubriques d'une fiche « lissage brésilien »</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Rubrique</th><th>Contenu attendu</th><th>Moment de remplissage</th></tr>
<tr><td>1. Identification</td><td>Nom, prénom, téléphone, courriel, canal de contact préféré, accord pour les relances</td><td>Accueil (module 1)</td></tr>
<tr><td>2. Demande et objectif</td><td>Demande exprimée avec les mots de la cliente, objectif reformulé et validé (discipline, volume, frisottis, gain de temps), contraintes (travail, sport, événement)</td><td>Accueil</td></tr>
<tr><td>3. Questionnaire de santé ciblé</td><td>Allergies connues, réactions antérieures à un produit capillaire, état du cuir chevelu, pathologie respiratoire (asthme), grossesse ou allaitement, traitement en cours ; orientation médicale si nécessaire</td><td>Diagnostic (module 1)</td></tr>
<tr><td>4. Diagnostic du cheveu</td><td>Nature (ondulé, frisé, crépu), diamètre, densité, porosité, élasticité, longueur, état des pointes, historique chimique (coloration, décoloration, défrisage, autre lissage, henné) avec les dates</td><td>Diagnostic</td></tr>
<tr><td>5. Tests préalables</td><td>Test de mèche (date, zone, produit, résultat) et test de tolérance selon la notice (date, zone, produit, lot, lecture du résultat)</td><td>Avant la prestation</td></tr>
<tr><td>6. Produit et traçabilité</td><td>Marque, nom du produit, numéro de lot, date d'ouverture, quantité utilisée, produits de préparation et de finition (shampoing clarifiant, masque) avec leurs lots</td><td>Pendant la prestation</td></tr>
<tr><td>7. Paramètres techniques</td><td>Temps de pose réel, mode de séchage, température du fer, nombre de passages, épaisseur des mèches, rinçage ou non, durée totale</td><td>Pendant la prestation</td></tr>
<tr><td>8. Conditions de travail</td><td>Ventilation ou aspiration en fonctionnement, EPI portés, remarques sur l'ambiance (odeur, picotements ressentis par la coiffeuse ou la cliente)</td><td>Pendant la prestation</td></tr>
<tr><td>9. Résultat et observations</td><td>Résultat obtenu, zones difficiles, remarques et ressenti de la cliente, incidents éventuels</td><td>Finitions</td></tr>
<tr><td>10. Conseils et suivi</td><td>Document de conseils remis, délai sans lavage annoncé, dates de contact J+7 et J+30, compte rendu de chaque contact, date estimée de la prochaine prestation</td><td>Finitions puis suivi</td></tr>
<tr><td>11. Consentements</td><td>Consentement éclairé à la prestation, consentement au traitement des données de santé, accord distinct pour les photos (usage interne, publication)</td><td>Accueil puis finitions</td></tr>
</table>

<h3>Exemple rempli : la fiche de Clara (extrait)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Rubrique</th><th>Mention portée par Nadia</th></tr>
<tr><td>Objectif</td><td>« Moins de frisottis, cheveux plus doux. Ne veut pas perdre tout son volume. »</td></tr>
<tr><td>Santé</td><td>Aucune allergie connue. Pas d'asthme. Pas de grossesse. Pas de traitement. Cuir chevelu sain à l'examen.</td></tr>
<tr><td>Diagnostic</td><td>Cheveux fins, densité moyenne, blonds décolorés (dernière décoloration il y a trois mois, réalisée ailleurs), porosité élevée sur les longueurs, élasticité correcte, pointes sèches.</td></tr>
<tr><td>Tests</td><td>Test de mèche réalisé une semaine avant sur mèche de nuque : pas de casse, toucher correct. Test de tolérance selon la notice : lecture sans réaction.</td></tr>
<tr><td>Produit</td><td>Lissage formule pour cheveux sensibilisés, lot noté, flacon ouvert le jour même ; shampoing clarifiant et masque de la gamme, lots notés.</td></tr>
<tr><td>Paramètres</td><td>Quantité réduite sur les longueurs, application à distance du cuir chevelu, temps de pose selon notice, séchage complet, fer réglé à la température basse recommandée pour cheveux décolorés, passages limités au nombre indiqué, mèches fines.</td></tr>
<tr><td>Conditions</td><td>Aspiration en marche pendant tout le passage du fer, gants nitrile, fenêtre entrouverte. Aucune gêne signalée.</td></tr>
<tr><td>Résultat</td><td>Discipline nette, brillance, volume légèrement réduit. Clara satisfaite. Pointes à couper au prochain rendez-vous.</td></tr>
<tr><td>Suivi</td><td>Document de conseils remis (version produit sans rinçage). J+7 et J+30 par SMS, accord obtenu. Prochaine prestation chimique (couleur) : à discuter, ordre et délai selon les fabricants.</td></tr>
</table>

<h3>Le registre des produits</h3>
<p>À côté des fiches clientes, Nadia tient un registre de ses produits techniques : pour chaque flacon, la marque, le nom du produit, le numéro de lot, la date de réception, la date d'ouverture, la durée d'utilisation après ouverture indiquée par le symbole du pot ouvert (PAO) ou la date de durabilité, et la date de fin d'utilisation. Elle y range aussi l'emplacement de la fiche de données de sécurité (FDS) de chaque produit technique.</p>
<p>Ce registre permet deux choses : vérifier qu'aucun produit périmé ou d'origine douteuse n'est utilisé, et, en cas de réaction chez une cliente, retrouver toutes les autres clientes servies avec le même lot. Le lien entre registre et fiche passe par le numéro de lot.</p>

<h3>La protection des données personnelles</h3>
<p>La fiche cliente contient des données personnelles, et certaines concernent la santé (allergies, asthme, grossesse, traitements). Ces données sont protégées par le règlement général sur la protection des données (RGPD). En pratique, pour une coiffeuse indépendante :</p>
<ul>
<li>ne collecter que ce qui est utile à la sécurité et à la qualité de la prestation ;</li>
<li>expliquer à la cliente pourquoi ces informations sont demandées et recueillir son accord explicite pour les données de santé ;</li>
<li>conserver les fiches dans un endroit fermé ou un outil protégé par mot de passe, accessible aux seules personnes qui en ont besoin ;</li>
<li>ne pas laisser une fiche ouverte sur le poste de travail ni un écran visible par les autres clientes ;</li>
<li>répondre à une cliente qui demande à consulter, corriger ou supprimer ses données, dans les conditions prévues par le RGPD ;</li>
<li>définir une durée de conservation raisonnable et la respecter.</li>
</ul>

<h3>Le partage d'information dans un salon à plusieurs</h3>
<p>Nadia travaille à Maison Kalia aux côtés d'autres professionnels. Les fiches de ses clientes lui appartiennent en tant que responsable de son activité ; elles ne sont pas consultables par les collègues, sauf accord et nécessité (par exemple, une collègue qui la remplace pour un contrôle). Le registre des produits et l'emplacement des FDS sont, eux, des informations de sécurité qu'il est utile de partager avec toutes les personnes exposées.</p>

<div class="a-retenir"><strong>À retenir</strong><ul>
<li>La fiche cliente est une mémoire technique, un outil de sécurité, une preuve et la base du suivi.</li>
<li>Traçabilité minimale d'un lissage : produit, numéro de lot, date d'ouverture, quantité, temps de pose réel, température du fer, nombre de passages, rinçage ou non.</li>
<li>Le registre des produits relie chaque lot à sa date d'ouverture, sa durée d'utilisation et sa FDS, et permet de retrouver les clientes concernées.</li>
<li>Les données de santé sont protégées : accord explicite, minimisation, accès restreint, conservation limitée.</li>
</ul></div>`,
  },
  {
    title: "4.7 – Gérer un incident pendant ou après la prestation",
    content: `<h3>Un principe : sécuriser d'abord, comprendre ensuite</h3>
<p>Un lissage brésilien associe un produit chimique, de la chaleur et des vapeurs. Malgré toutes les précautions (diagnostic, contre-indications, produit conforme, ventilation, EPI, test de mèche et de tolérance, fer à température contrôlée), un incident peut survenir. La coiffeuse n'est ni médecin ni secouriste professionnelle : son rôle est de reconnaître la situation, d'arrêter ce qui l'aggrave, de faire les gestes simples de premiers secours, d'alerter les secours si nécessaire, puis de tout consigner. Elle ne pose jamais de diagnostic, n'applique pas de « remède maison » et ne minimise pas.</p>
<p>Les numéros d'urgence à afficher au poste de travail : <strong>15</strong> (SAMU), <strong>112</strong> (numéro d'urgence européen), <strong>18</strong> (pompiers), <strong>114</strong> (par SMS, pour les personnes sourdes ou malentendantes), ainsi que le numéro du centre antipoison de la région. Une formation aux gestes de premiers secours est vivement recommandée à toute personne qui accueille du public.</p>

<h3>Les réflexes communs à tous les incidents</h3>
<ol>
<li><strong>Arrêter</strong> immédiatement l'application ou le passage du fer ; débrancher et poser le fer sur son support thermique.</li>
<li><strong>Protéger</strong> : aérer la pièce, éloigner les autres personnes si les vapeurs sont en cause, rassurer la cliente.</li>
<li><strong>Évaluer</strong> : la cliente est-elle consciente, respire-t-elle normalement, peut-elle parler ? Où est la gêne ? Est-elle forte ?</li>
<li><strong>Agir</strong> selon la situation (tableau ci-dessous) et <strong>alerter</strong> le 15 ou le 112 au moindre signe de gravité.</li>
<li><strong>Conserver</strong> le flacon, son emballage et sa notice : le numéro de lot et la composition seront demandés.</li>
<li><strong>Consigner</strong> sur la fiche : heure, signes observés, gestes réalisés, appel aux secours, orientation donnée, produit et lot.</li>
<li><strong>Suivre</strong> : prendre des nouvelles, et déclarer l'effet indésirable s'il est grave (4.8).</li>
</ol>

<h3>Conduite à tenir selon la situation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Situation</th><th>Signes</th><th>Gestes immédiats</th><th>Alerter / orienter</th></tr>
<tr><td>Irritation ou réaction du cuir chevelu</td><td>Picotements qui augmentent, démangeaisons, rougeurs, plaques, sensation de chaleur anormale</td><td>Arrêter ; retirer le produit en rinçant abondamment à l'eau tiède, sans frotter, avec le shampoing préconisé par la notice s'il y en a un ; ne pas reprendre la prestation ; ne rien appliquer d'autre</td><td>Conseiller une consultation médicale ou de pharmacien ; appeler le 15 si gonflement du visage, des lèvres, de la gorge, gêne pour respirer ou malaise</td></tr>
<tr><td>Brûlure thermique (fer)</td><td>Douleur vive, rougeur localisée, parfois cloque, sur le cuir chevelu, l'oreille, le front ou la nuque</td><td>Refroidir immédiatement sous l'eau courante tempérée pendant plusieurs minutes (on recommande classiquement une quinzaine de minutes) ; ne pas percer de cloque ; ne pas appliquer de glace, de beurre, de dentifrice ni de corps gras ; couvrir avec un linge propre</td><td>Avis médical pour toute brûlure étendue, profonde, avec cloque, sur le visage, ou chez une personne fragile ; 15 ou 112 en cas de brûlure grave</td></tr>
<tr><td>Brûlure chimique ou projection sur la peau</td><td>Rougeur, douleur ou brûlure au contact du produit, souvent sur le front, les oreilles, la nuque</td><td>Rincer abondamment et longtemps à l'eau courante ; retirer les vêtements ou bijoux souillés si possible ; ne pas neutraliser avec un autre produit</td><td>Avis médical ; centre antipoison ou 15 selon la gravité, avec le flacon à portée de main</td></tr>
<tr><td>Picotements ou projection oculaire</td><td>Larmoiement, yeux qui piquent ou brûlent, rougeur, vision gênée ; parfois simplement dus aux vapeurs</td><td>Si projection : rincer immédiatement l'œil à l'eau courante tiède, paupières écartées, en faisant couler l'eau du coin interne vers l'extérieur, longuement (au moins une quinzaine de minutes) ; retirer les lentilles si elles sortent facilement ; ne pas frotter. Si simple picotement dû aux vapeurs : arrêter, éloigner la cliente de la source, aérer, faire fermer les yeux, rincer si la gêne persiste</td><td>Toute projection de produit dans l'œil justifie un avis médical rapide (15 ou urgences ophtalmologiques) ; emporter le flacon ou sa photo</td></tr>
<tr><td>Malaise respiratoire</td><td>Toux, gêne pour respirer, sifflement, oppression, sensation d'étouffement, surtout chez une personne asthmatique ; maux de tête, nausées</td><td>Arrêter le fer ; amener la cliente à l'air frais ; l'installer en position assise ou demi-assise, vêtements desserrés ; si elle est asthmatique et a son traitement de crise, l'aider à le prendre comme prescrit ; ne pas la laisser seule</td><td>Appeler le 15 ou le 112 si la gêne ne cède pas rapidement, en cas de lèvres bleutées, de difficulté à parler ou de malaise ; si la personne perd connaissance et respire, position latérale de sécurité ; si elle ne respire pas, appeler les secours et commencer la réanimation selon les gestes appris</td></tr>
<tr><td>Malaise général</td><td>Pâleur, sueurs, vertige, sensation d'évanouissement (position assise prolongée, chaleur, jeûne)</td><td>Allonger la cliente ou la faire asseoir, aérer, desserrer, proposer de l'eau si elle est consciente et peut avaler</td><td>15 si le malaise persiste, se répète, ou s'accompagne de douleur thoracique, de troubles de la parole ou de perte de connaissance</td></tr>
<tr><td>Casse des cheveux</td><td>Cheveux qui cassent pendant le passage du fer ou au peignage, odeur de brûlé, aspect fondu</td><td>Arrêter toute chaleur sur la zone ; ne pas tirer ; appliquer le soin de finition prévu par la notice ; informer honnêtement la cliente</td><td>Pas d'urgence médicale ; consigner, proposer une coupe des zones abîmées et un suivi ; analyser la cause (température, passages, sensibilisation non détectée)</td></tr>
</table>

<h3>La coiffeuse aussi peut être exposée</h3>
<p>Les vapeurs dégagées par le chauffage du produit exposent en premier lieu la personne qui tient le fer, prestation après prestation. Si Nadia ressent des picotements des yeux ou de la gorge, une toux, des maux de tête ou des nausées pendant un lissage, elle applique pour elle-même la conduite à tenir : arrêt, aération, sortie à l'air frais, avis médical si les signes persistent. Des signes qui reviennent à chaque prestation sont une alerte : produit à remettre en question, ventilation insuffisante, EPI inadaptés. Ils doivent être signalés au médecin (médecin du travail pour une salariée) et pris en compte dans l'évaluation des risques chimiques du document unique du salon.</p>

<h3>La trousse et l'affichage au poste de lissage</h3>
<ul>
<li>Point d'eau accessible et dégagé, avec douchette si possible pour le rinçage des cheveux et des yeux.</li>
<li>Trousse de premiers secours : compresses stériles, pansements, sérum physiologique en unidoses, couverture de survie, gants.</li>
<li>Affiche des numéros d'urgence et adresse exacte du salon (pour la donner aux secours sans hésiter).</li>
<li>FDS des produits techniques rangées à un endroit connu de tous.</li>
<li>Fiche d'incident vierge à remplir.</li>
</ul>

<h3>Exemple du fil rouge : picotements chez Inès</h3>
<p>Pendant le passage du fer, Inès dit que ses yeux piquent et larmoient. Nadia arrête immédiatement, pose le fer, vérifie que l'aspiration fonctionne (elle avait été déplacée et n'était plus orientée vers la zone de travail), ouvre la fenêtre et fait asseoir Inès un peu à l'écart, yeux fermés. Il n'y a pas eu de projection. Au bout de quelques minutes, la gêne diminue. Nadia rince doucement les yeux à l'eau tiède à la demande d'Inès, qui se sent mieux. Elle repositionne l'aspiration au plus près de la zone de travail et reprend seulement avec l'accord d'Inès, en surveillant. Elle consigne l'épisode, l'heure, la cause identifiée et les mesures prises, et prévoit de rappeler Inès le soir même. Si la gêne avait persisté, elle aurait arrêté définitivement la prestation et conseillé un avis médical.</p>

<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Arrêter, protéger, évaluer, agir, alerter, conserver le flacon, consigner, suivre.</li>
<li>Brûlure : eau courante tempérée longtemps, jamais de glace ni de corps gras. Projection oculaire : rinçage immédiat et prolongé, avis médical.</li>
<li>Malaise respiratoire : air frais, position assise, traitement de crise si prescrit, 15 ou 112 si la gêne persiste.</li>
<li>Des signes répétés chez la coiffeuse sont une alerte sur le produit et la ventilation, à intégrer à l'évaluation des risques.</li>
</ul></div>`,
  },
  {
    title: "4.8 – La cosmétovigilance : signaler un effet indésirable",
    content: `<h3>De quoi parle-t-on ?</h3>
<p>La cosmétovigilance est la surveillance des effets indésirables liés à l'utilisation des produits cosmétiques après leur mise sur le marché. Elle repose sur le règlement (CE) n° 1223/2009 relatif aux produits cosmétiques. Ce règlement prévoit notamment qu'un produit cosmétique mis sur le marché ait une <strong>personne responsable</strong> établie dans l'Union européenne, qui tient un dossier d'information sur le produit (DIP), le notifie sur le portail européen des produits cosmétiques (CPNP) et assure un étiquetage conforme. Il organise aussi la communication des <strong>effets indésirables graves</strong> aux autorités compétentes ; en France, l'autorité compétente est l'ANSM (Agence nationale de sécurité du médicament et des produits de santé).</p>
<p>Un produit de lissage est un produit cosmétique. La coiffeuse qui l'utilise est une <strong>utilisatrice professionnelle</strong> : elle est souvent la première à constater un effet indésirable, et son signalement contribue à la sécurité de toutes les clientes et de toutes les professionnelles.</p>

<h3>Effet indésirable ou effet indésirable grave ?</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Notion</th><th>Définition simplifiée</th><th>Exemples possibles après un lissage</th></tr>
<tr><td>Effet indésirable</td><td>Réaction nocive pour la santé attribuable à l'utilisation normale ou raisonnablement prévisible d'un produit cosmétique</td><td>Démangeaisons et rougeurs du cuir chevelu, irritation des yeux par les vapeurs, picotements de la gorge</td></tr>
<tr><td>Effet indésirable grave</td><td>Effet qui entraîne une incapacité fonctionnelle temporaire ou permanente, un handicap, une hospitalisation, des anomalies congénitales, un risque vital immédiat ou un décès</td><td>Réaction allergique sévère, brûlure chimique étendue, atteinte oculaire, détresse respiratoire, atteinte d'un organe ayant nécessité une hospitalisation</td></tr>
</table>
<p>La coiffeuse n'a pas à décider seule du lien entre le produit et l'effet : c'est le rôle des autorités et des professionnels de santé. Son rôle est de <strong>signaler</strong> ce qu'elle a constaté, avec des informations précises.</p>

<h3>Un point d'actualité qui justifie la vigilance : l'acide glyoxylique</h3>
<p>Des cas d'atteinte rénale aiguë survenus après des lissages capillaires ont été signalés en Europe, et l'acide glyoxylique, présent dans certains produits de lissage, a été mis en cause. L'ANSM et d'autres autorités ont publié des alertes, et la réglementation sur ces substances évolue. Pour une coiffeuse, cela implique de rester en veille (4.11), de lire attentivement la composition des produits, de suivre les communications officielles et de signaler sans attendre tout effet grave survenu chez une cliente après un lissage, même quelques jours plus tard (par exemple une cliente qui rapporte avoir été hospitalisée).</p>
<p>De même, le formaldéhyde et les substances qui en libèrent (méthylène glycol notamment) sont reconnus dangereux (cancérogènes, irritants) : chauffer un produit qui en contient ou en libère expose la coiffeuse et la cliente à des vapeurs. On n'utilise que des produits conformes, correctement étiquetés en français, dont on a lu l'étiquette et la FDS, et l'on refuse tout produit d'origine douteuse.</p>

<h3>Comment signaler</h3>
<ol>
<li><strong>Mettre la cliente en sécurité</strong> et l'orienter vers un médecin : c'est toujours la première étape.</li>
<li><strong>Rassembler les informations</strong> : nom commercial du produit, marque, numéro de lot, date d'ouverture, personne responsable figurant sur l'étiquette, date et heure de la prestation, délai d'apparition des signes, description précise des signes, gestes réalisés, évolution connue, autres produits utilisés pendant la prestation (shampoing clarifiant, masque).</li>
<li><strong>Déclarer</strong> l'effet indésirable grave sur le portail officiel de signalement des événements sanitaires indésirables du ministère chargé de la santé, qui transmet à l'ANSM. Un effet non grave peut aussi y être déclaré.</li>
<li><strong>Informer la personne responsable</strong> du produit (le fabricant ou l'importateur dont le nom et l'adresse figurent sur l'étiquette), qui a ses propres obligations de cosmétovigilance.</li>
<li><strong>Conserver</strong> le flacon et son emballage, ne plus utiliser ce lot dans l'attente, et vérifier dans le registre quelles autres clientes ont été servies avec ce lot.</li>
<li><strong>Consigner</strong> la déclaration (date, moyen, éléments transmis) sur la fiche cliente et sur la fiche d'incident.</li>
</ol>

<h3>Ce qu'il ne faut pas faire</h3>
<ul>
<li>Attendre de « voir si ça passe » quand les signes sont graves.</li>
<li>Jeter le flacon ou le reste de produit.</li>
<li>Affirmer à la cliente que « ce n'est pas le produit » ou, à l'inverse, que « c'est forcément le produit » : on n'en sait rien.</li>
<li>Diffuser sur les réseaux sociaux des informations non vérifiées sur une marque.</li>
<li>Continuer à utiliser le même lot sans avoir fait le point avec la personne responsable du produit.</li>
</ul>

<h3>Exemple du fil rouge : une cliente hospitalisée</h3>
<p>Cinq jours après son lissage, une cliente de Nadia, Myriam, l'appelle : elle a été hospitalisée deux jours pour un problème rénal et le médecin lui a demandé quel produit avait été utilisé. Nadia exprime son soutien, ne commente pas la cause, et transmet immédiatement à Myriam le nom du produit, la marque, le numéro de lot et la notice (photo de l'étiquette). Elle effectue une déclaration sur le portail de signalement, informe la personne responsable indiquée sur l'étiquette, met le flacon de côté avec une étiquette « ne pas utiliser », et vérifie dans son registre que deux autres clientes ont été servies avec ce lot : elle les contacte pour prendre de leurs nouvelles, sans les alarmer. Elle consigne chaque étape. Elle suspend l'utilisation de ce produit en attendant les informations du fabricant et les communications des autorités.</p>

<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Le règlement (CE) n° 1223/2009 encadre les cosmétiques : personne responsable, DIP, notification CPNP, étiquetage, cosmétovigilance.</li>
<li>Tout effet indésirable grave constaté par la coiffeuse se déclare sur le portail officiel de signalement (transmis à l'ANSM) ; on informe aussi la personne responsable.</li>
<li>Le numéro de lot, la conservation du flacon et le registre sont indispensables au signalement.</li>
<li>Acide glyoxylique, formaldéhyde et libérateurs : vigilance, lecture des compositions, veille réglementaire.</li>
</ul></div>`,
  },
  {
    title: "4.9 – Traiter une réclamation de cliente avec méthode",
    content: `<h3>Une réclamation est une information</h3>
<p>Une cliente mécontente qui revient au salon ou qui écrit offre une chance de corriger un problème, de garder sa confiance et d'améliorer la pratique. Une cliente mécontente qui ne dit rien, en revanche, ne revient pas et en parle autour d'elle. La réclamation se traite donc avec méthode, sans agressivité ni excès de concession. Elle se distingue de l'incident de santé (4.7), qui relève toujours en priorité de la sécurité : si une réclamation révèle un problème de santé, on bascule d'abord dans la conduite à tenir et la cosmétovigilance.</p>

<h3>Les réclamations fréquentes après un lissage brésilien</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Réclamation</th><th>Causes possibles à vérifier</th><th>Réponse possible</th></tr>
<tr><td>« Le lissage n'a pas tenu »</td><td>Consignes des premiers jours non respectées, shampoing avec sulfates, baignades fréquentes, cheveu très poreux, application irrégulière ou quantité insuffisante</td><td>Examiner les cheveux, relire la fiche, interroger sur l'entretien ; si une erreur d'application est probable, proposer une correction sur les zones concernées dans le respect de la notice et de l'état de la fibre</td></tr>
<tr><td>« Mes cheveux sont plats, sans volume »</td><td>Effet attendu du lissage, surdosage sur les racines ou le dessus, cheveux fins</td><td>Rappeler l'objectif validé, conseiller un shampoing adapté et un brushing avec volume racine ; noter pour ajuster la quantité la prochaine fois</td></tr>
<tr><td>« Mes cheveux cassent »</td><td>Sensibilisation antérieure non déclarée, température ou passages excessifs, élastiques serrés, pointes abîmées</td><td>Examiner, couper les zones abîmées, proposer des soins, analyser la cause avec honnêteté ; consigner</td></tr>
<tr><td>« Il y a des marques »</td><td>Attache ou pli pendant le délai de la notice</td><td>Passage de fer léger selon la notice ; rappel des consignes</td></tr>
<tr><td>« Mes racines frisent »</td><td>Repousse naturelle, zone volontairement non traitée près du cuir chevelu</td><td>Expliquer ; ne jamais appliquer sur le cuir chevelu pour « rattraper »</td></tr>
<tr><td>« La couleur a changé »</td><td>Reflet modifié sur cheveux clairs ou méchés, selon le produit et la température</td><td>Vérifier si l'information avait été donnée ; proposer une solution adaptée (soin, patine) en respectant l'ordre et les délais entre prestations chimiques</td></tr>
<tr><td>« C'était trop cher pour le résultat »</td><td>Attente non alignée, prix non expliqué</td><td>Rappeler ce que comprend la prestation, écouter ; tirer des leçons pour l'explication du prix (4.10)</td></tr>
</table>

<h3>La méthode en six étapes</h3>
<ol>
<li><strong>Accueillir et écouter</strong> sans interrompre, dans un endroit calme du salon, sans public. Laisser la cliente exprimer sa déception.</li>
<li><strong>Reformuler</strong> : « Si je comprends bien, vous trouvez que vos cheveux frisent de nouveau sur les longueurs depuis une semaine, c'est bien cela ? »</li>
<li><strong>Observer et vérifier</strong> : examiner les cheveux, relire la fiche (produit, lot, paramètres, consignes remises, comptes rendus de suivi), poser des questions factuelles sur l'entretien, sans ton accusateur.</li>
<li><strong>Analyser</strong> la cause probable : erreur technique, consigne mal comprise, attente irréaliste, cause extérieure (produit utilisé à la maison, baignade). Il peut y avoir plusieurs causes.</li>
<li><strong>Proposer une solution</strong> proportionnée et réaliste : correction, soin, coupe, geste commercial, ou simple explication argumentée. Ne jamais proposer une solution qui met la fibre ou la santé en danger (nouveau lissage complet immédiat sur cheveux sensibilisés, température plus élevée).</li>
<li><strong>Conclure et tracer</strong> : vérifier que la cliente accepte la solution, l'écrire sur la fiche (date, motif, analyse, solution, accord), et en tirer une amélioration (consigne mieux expliquée, quantité ajustée, nouveau support).</li>
</ol>

<h3>Les phrases qui apaisent, celles qui enveniment</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>À éviter</th><th>À préférer</th></tr>
<tr><td>« Vous n'avez pas dû respecter les consignes. »</td><td>« Regardons ensemble comment se sont passés les premiers jours. »</td></tr>
<tr><td>« C'est normal, c'est comme ça. »</td><td>« Je comprends votre déception. Voici ce qui est attendu avec ce produit, et voici ce que je peux faire. »</td></tr>
<tr><td>« Je vous refais tout gratuitement tout de suite. »</td><td>« Avant de proposer quelque chose, je veux examiner vos cheveux pour ne pas les abîmer. »</td></tr>
<tr><td>« Ce n'est pas de ma faute, c'est le produit. »</td><td>« Je vérifie le produit et sa notice, et je vous tiens informée. »</td></tr>
</table>

<h3>Exemple du fil rouge : la réclamation de Sarah</h3>
<p>Dix jours après son lissage, Sarah revient : « Ça frise déjà sur la nuque et j'ai des cassures. » Nadia l'installe à l'écart, l'écoute et reformule. À l'examen, la nuque a retrouvé de l'ondulation et l'on observe de petits cheveux cassés à l'endroit où Sarah attache sa queue-de-cheval. La fiche indique que les consignes d'attache ont été remises et que le contact J+7 n'a pas eu de réponse. En questionnant Sarah, Nadia apprend qu'elle a dû attacher ses cheveux dès le lendemain pour une urgence au travail, avec un élastique fin. Nadia reconnaît aussi que la nuque, zone très dense, demande des mèches particulièrement fines et que le temps passé sur cette zone a pu être insuffisant. Elle propose une coupe des pointes cassées et, après réévaluation de la fibre et dans le respect de la notice, une correction ciblée sur la nuque à un tarif réduit ; elle remet un chouchou en tissu et réexplique l'attache. Tout est noté sur la fiche, ainsi que l'amélioration à apporter : prévoir plus de temps sur les zones denses.</p>

<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Une réclamation se traite en six étapes : écouter, reformuler, vérifier, analyser, proposer, tracer.</li>
<li>La fiche cliente est la base de l'analyse : produit, paramètres, consignes remises, suivi.</li>
<li>La solution ne doit jamais mettre la fibre ou la santé en danger.</li>
<li>Si la réclamation révèle un problème de santé, la sécurité et la cosmétovigilance passent avant tout.</li>
</ul></div>`,
  },
];
