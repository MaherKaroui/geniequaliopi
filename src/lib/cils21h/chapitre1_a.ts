import type { CourseChapter } from "../courseContent";

/** Chapitre 1 RS7650 – 21 h : sections 1.1 à 1.4. */
export const SECTIONS_1_A: CourseChapter["sections"] = [
  {
    title: "1.1 – Présentation de la formation RS7650, de la certification et du fil rouge",
    content: `<h3>Pourquoi cette formation</h3>
<p>Mettre en valeur un regard sans le mettre en danger : c'est toute l'ambition de cette formation de 21 heures. Les extensions de cils et le rehaussement font partie des prestations les plus demandées en institut et en cabine indépendante. Ce sont aussi des gestes réalisés à quelques millimètres de l'œil, avec des produits chimiques actifs (colles cyanoacrylates, lotions de rehaussement, colorants). La qualité du résultat compte, mais la sécurité de la cliente passe toujours en premier. Ce premier chapitre pose donc les fondations : savoir accueillir, savoir dire non quand il le faut, et savoir préparer un poste de travail irréprochable.</p>
<h3>La certification visée</h3>
<p>La formation prépare à la certification <strong>« Mettre en valeur le regard par la pose d'extensions et le rehaussement de cils »</strong>, enregistrée au Répertoire spécifique sous le numéro <strong>RS7650</strong>. Le certificateur est <strong>EYES PERFECT PARIS</strong>. L'enregistrement date du 26/06/2026 et court jusqu'au 26/06/2028 (domaine NSF 336, formacode 42032). La formation est dispensée par l'organisme FORMA-SOUM, 200 rue de la Croix Nivert, 75015 Paris, en présentiel, pour un tarif de 1 300 €.</p>
<p><strong>Public et prérequis.</strong> La formation s'adresse aux titulaires d'un diplôme du secteur (CAP, BP, BM, Bac professionnel ou BTS esthétique-cosmétique ou coiffure) ou aux personnes justifiant d'au moins un an d'expérience en esthétique ou bien-être. Ces prérequis garantissent que chaque stagiaire maîtrise déjà les bases de l'hygiène en cabine et le contact avec la clientèle ; la formation se concentre sur la zone du regard.</p>
<h3>Les six compétences du référentiel</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Code</th><th>Compétence</th><th>Ce que l'on attend concrètement</th><th>Modules</th></tr>
<tr><td>C1</td><td>Analyser la demande et identifier les contre-indications pour sécuriser la prestation</td><td>Mener l'entretien, observer l'œil et les cils, repérer les contre-indications, choisir la technique, prévenir le risque sanitaire</td><td>1 et 2</td></tr>
<tr><td>C2</td><td>Concevoir un protocole personnalisé selon la morphologie du visage et les caractéristiques des cils</td><td>Mapping, choix de la courbure, de la longueur, de l'épaisseur, taille du pad, choix des produits</td><td>2</td></tr>
<tr><td>C3</td><td>Préparer l'environnement en respectant les normes d'hygiène et de désinfection</td><td>Poste de travail, hygiène des mains, nettoyage et désinfection, préparation de la zone oculaire</td><td>1</td></tr>
<tr><td>C4</td><td>Réaliser une pose d'extensions de cils conforme au protocole</td><td>Technique cil à cil : isolation, adhérence, résultat homogène</td><td>4</td></tr>
<tr><td>C5</td><td>Effectuer un rehaussement de cils sécurisé et adapté</td><td>Choix du pad, des produits, des temps de pose et de la courbure ; la formation y associe la teinture</td><td>3</td></tr>
<tr><td>C6</td><td>Assurer le suivi et la traçabilité avec des conseils d'entretien personnalisés</td><td>Fiche cliente, conseils, planification des retouches</td><td>5</td></tr>
</table>
<h3>Déroulé des trois jours</h3>
<p>Chaque journée compte 7 heures : de 9h00 à 12h30, puis de 13h30 à 17h00.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Créneau</th><th>Module</th><th>Durée</th><th>Compétences</th></tr>
<tr><td>Jour 1, matin</td><td>Module 1 – Accueil, sécurité de la prestation et hygiène du poste</td><td>3 h 30</td><td>C1, C3</td></tr>
<tr><td>Jour 1, après-midi</td><td>Module 2 – Morphologie du regard et protocole personnalisé (mapping)</td><td>3 h 30</td><td>C1, C2</td></tr>
<tr><td>Jour 2, matin</td><td>Module 3 – Rehaussement et teinture de cils (cas pratique intermédiaire écrit en fin de module)</td><td>3 h 30</td><td>C5</td></tr>
<tr><td>Jour 2, après-midi + jour 3, matin</td><td>Module 4 – Pose d'extensions de cils : technique cil à cil</td><td>7 h</td><td>C4</td></tr>
<tr><td>Jour 3, après-midi</td><td>Module 5 – Suivi, traçabilité et évaluation finale, préparation aux épreuves</td><td>3 h 30</td><td>C6</td></tr>
</table>
<p>Le présent chapitre correspond au <strong>Module 1</strong>. Il n'y a pas encore de geste technique sur les cils : on apprend à sécuriser tout ce qui se passe avant que la pince ne touche le premier cil.</p>
<h3>Comment vous serez évalué(e)</h3>
<p>Il faut distinguer deux niveaux d'évaluation.</p>
<ul>
<li><strong>Les évaluations de la formation</strong>, organisées par FORMA-SOUM : un positionnement en début de parcours, des quiz en fin de chapitre (comme celui de la section 1.13), des mises en situation observées par la formatrice, un cas pratique intermédiaire écrit à la fin du Module 3 et une évaluation finale au Module 5. Elles servent à mesurer votre progression et à ajuster l'accompagnement.</li>
<li><strong>Les épreuves de certification</strong>, organisées selon le référentiel du certificateur : une mise en situation de <strong>pose complète d'extensions (2 h 30)</strong> sur modèle, une mise en situation de <strong>rehaussement de cils complet (1 h 30)</strong> sur modèle et une <strong>évaluation écrite</strong> portant sur les protocoles d'hygiène et les techniques. Un jury d'au moins trois personnes délibère.</li>
</ul>
<p>Lors des mises en situation, l'accueil, l'entretien, la vérification des contre-indications et la préparation du poste sont observés autant que le résultat esthétique. Une pose magnifique réalisée sur un poste non désinfecté, ou sans avoir interrogé la modèle sur ses antécédents, ne peut pas être considérée comme conforme. Ce chapitre prépare donc directement une partie des critères d'évaluation.</p>
<h3>Le fil rouge : L'Atelier Prunelle</h3>
<p>Pour relier la théorie à des situations réalistes, le support suit un fil rouge. <em>Les personnages et le lieu sont fictifs.</em> Inès, praticienne en esthétique, ouvre « L'Atelier Prunelle », une cabine dédiée au regard à Issy-les-Moulineaux. Elle reçoit cinq clientes que vous retrouverez tout au long des chapitres :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Cliente</th><th>Profil</th><th>Enjeu principal</th></tr>
<tr><td>Nora, 44 ans</td><td>Yeux légèrement tombants, cils fins et clairsemés, porte des lunettes</td><td>Pose cil à cil légère, sans surcharger des cils fragiles</td></tr>
<tr><td>Camille, 27 ans</td><td>Porte des lentilles, yeux sensibles, cils droits et clairs</td><td>Rehaussement et teinture, avec test préalable</td></tr>
<tr><td>Sophie, 36 ans</td><td>Yeux ronds et rapprochés, cils denses, nage trois fois par semaine</td><td>Tenue de la prestation et conseils face au chlore</td></tr>
<tr><td>Léa, 31 ans</td><td>Paupières gonflées après une pose faite ailleurs il y a un mois</td><td>Report, orientation médicale, aucune prestation</td></tr>
<tr><td>Mme Duval, 68 ans</td><td>Malentendante, cils fragilisés par l'âge</td><td>Communication adaptée, rehaussement doux ou abstention</td></tr>
</table>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>RS7650 : six compétences, C1 à C6 ; le Module 1 travaille C1 (analyse, contre-indications) et C3 (hygiène, environnement).</li>
<li>Certification : pose complète 2 h 30, rehaussement 1 h 30, écrit sur l'hygiène et les techniques, jury d'au moins trois personnes.</li>
<li>La sécurité et l'hygiène font partie du résultat : elles sont observées et évaluées.</li>
</ul></div>`,
  },
  {
    title: "1.2 – Cadre d'exercice : qualification, assurance et aménagement de la cabine",
    content: `<h3>Une activité encadrée</h3>
<p>Avant de recevoir sa première cliente, Inès doit vérifier qu'elle exerce dans un cadre légal. La <strong>loi n° 96-603 du 5 juillet 1996</strong> relative au développement et à la promotion du commerce et de l'artisanat soumet, dans son <strong>article 16</strong>, plusieurs activités à une condition de qualification professionnelle. Parmi elles figurent les <strong>soins esthétiques à la personne</strong> autres que médicaux et paramédicaux. Concrètement, l'activité doit être exercée par une personne qualifiée, ou placée sous le contrôle effectif et permanent d'une personne qualifiée. La qualification s'apprécie au regard d'un diplôme du domaine ou d'une expérience professionnelle suffisante, selon les règles applicables.</p>
<p>Les prestations sur les cils (extensions, rehaussement, teinture) sont des soins réalisés sur la personne, dans un but esthétique. Elles sont habituellement rattachées à cette activité réglementée. Dans les situations de doute (reconversion, création d'entreprise, exercice à domicile), le réflexe est de se renseigner auprès de la chambre de métiers et de l'artisanat du lieu d'installation avant d'ouvrir. La certification RS7650 atteste de compétences professionnelles ciblées ; elle ne remplace pas, à elle seule, la qualification exigée par l'article 16 pour l'activité d'esthétique.</p>
<h3>Statut et obligations courantes</h3>
<ul>
<li><strong>Immatriculation</strong> : l'activité artisanale doit être déclarée selon le statut choisi (entreprise individuelle, micro-entreprise, société).</li>
<li><strong>Information du client</strong> : affichage des prix des prestations, remise d'une note lorsque la réglementation l'exige ou que la cliente la demande.</li>
<li><strong>Traçabilité</strong> : fiches clientes, numéros de lot des produits utilisés, registre d'entretien des instruments (voir sections 1.6, 1.8 et 1.11).</li>
<li><strong>Protection des données</strong> : les informations de santé recueillies sont soumises au RGPD (section 1.6).</li>
</ul>
<h3>L'assurance responsabilité civile professionnelle</h3>
<p>Une réaction allergique à la colle, une irritation chimique après un rehaussement, une brûlure de la peau par une lotion mal dosée : ces incidents peuvent engager la responsabilité de la professionnelle. L'<strong>assurance responsabilité civile professionnelle (RC pro)</strong> couvre les dommages causés à un tiers dans le cadre de l'activité. Pour une cabine dédiée au regard, il faut vérifier trois points avec l'assureur :</p>
<ol>
<li><strong>Les prestations couvertes sont nommées</strong> : extensions de cils, rehaussement, teinture. Un contrat « esthétique » générique peut exclure certaines techniques.</li>
<li><strong>Les conditions de garantie</strong> : certains assureurs demandent une attestation de formation ; conservez votre attestation et, une fois obtenu, votre certificat RS7650.</li>
<li><strong>Les obligations de prévention</strong> : fiche cliente signée, questionnaire de santé, test préalable lorsque la notice l'exige. En cas de litige, ces documents prouvent que vous avez agi avec prudence.</li>
</ol>
<p>L'assurance ne remplace pas la prudence : elle indemnise un dommage, elle ne l'empêche pas. La meilleure protection reste un protocole rigoureux et documenté.</p>
<h3>Aménager la cabine</h3>
<p>Inès a loué un local de 12 m² au rez-de-chaussée. Elle doit y organiser trois zones distinctes, même dans un petit espace :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Zone</th><th>Contenu</th><th>Exigences</th></tr>
<tr><td>Accueil</td><td>Petite table, deux chaises, tablette ou classeur pour les fiches</td><td>Lieu calme pour l'entretien, à l'abri des regards ; rangement fermé pour les fiches papier</td></tr>
<tr><td>Soin</td><td>Lit de soin réglable, tabouret à roulettes, lampe loupe, chariot</td><td>Surfaces lisses et lessivables, éclairage dédié, ventilation, contrôle de la température et de l'hygrométrie</td></tr>
<tr><td>Technique</td><td>Point d'eau, bac de trempage, boîtes de rangement des instruments, stock de produits, poubelles</td><td>Séparation « sale / propre », produits à l'abri de la chaleur et de la lumière, stock rangé par date</td></tr>
</table>
<p><strong>Le principe de la marche en avant.</strong> Les instruments sales ne doivent jamais croiser les instruments propres. Dans la zone technique, on dispose de gauche à droite (ou dans l'ordre logique de la pièce) : bac de réception des instruments sales, poste de nettoyage, poste de désinfection, séchage, boîte de stockage propre. Même dans une cabine de 12 m², ce circuit se matérialise sur un plan de travail d'un mètre.</p>
<p><strong>Les matériaux.</strong> Tout ce qui se trouve dans la zone de soin doit pouvoir être nettoyé et désinfecté : revêtement du lit en simili-cuir ou vinyle (pas de tissu), chariot en métal ou plastique lisse, sol lessivable. Les objets décoratifs restent hors de la zone de soin : ils retiennent la poussière et ne se désinfectent pas.</p>
<p><strong>L'accessibilité du local.</strong> Un local recevant du public doit, selon sa catégorie, répondre à des règles d'accessibilité. Indépendamment de ces règles, la praticienne réfléchit à l'accueil de toutes les clientes : largeur de passage, hauteur du lit réglable pour faciliter l'installation d'une personne âgée, possibilité de recevoir une personne en fauteuil roulant ou d'orienter vers une structure adaptée lorsque ce n'est pas possible. Ce point est développé à la section 1.3.</p>
<h3>Exemple du fil rouge</h3>
<p>Avant l'ouverture, Inès dresse une liste : attestation de qualification et diplôme affichables, contrat de RC pro mentionnant explicitement « extensions de cils, rehaussement et teinture des cils », registre d'entretien des instruments créé, modèle de fiche cliente rédigé, armoire fermant à clé pour les fiches papier, hygromètre-thermomètre fixé près du lit. Elle constate que son contrat initial ne mentionnait que « soins du visage et épilation » : elle obtient un avenant avant de prendre le premier rendez-vous.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Loi n° 96-603 du 5 juillet 1996, art. 16 : les soins esthétiques à la personne sont une activité soumise à qualification ; en cas de doute, interroger la chambre de métiers et de l'artisanat.</li>
<li>RC pro : vérifier que les extensions, le rehaussement et la teinture sont nommément couverts.</li>
<li>Cabine : trois zones (accueil, soin, technique) et une marche en avant du sale vers le propre.</li>
</ul></div>`,
  },
  {
    title: "1.3 – Accueil et entretien de découverte",
    content: `<h3>L'accueil : la première minute compte</h3>
<p>La cliente qui pousse la porte d'une cabine dédiée au regard confie à la praticienne une zone sensible, souvent liée à l'image de soi. Elle va rester allongée, les yeux fermés, pendant une à deux heures, sans voir ce qui se passe. La confiance se construit dès l'accueil : salutation, présentation, proposition de déposer manteau et sac, verre d'eau, rappel de la durée du rendez-vous. On vérifie aussi, dès le début, qu'elle n'a pas de maquillage sur les yeux ; si c'est le cas, le démaquillage sera fait au poste avec un produit adapté.</p>
<h3>Les objectifs de l'entretien de découverte</h3>
<p>L'entretien n'est pas une formalité. Il poursuit quatre objectifs, qui correspondent directement à la compétence C1 :</p>
<ol>
<li><strong>Comprendre la demande</strong> : quel effet est recherché (naturel, ouvert, intense) ? pour quelle occasion (quotidien, mariage, vacances) ?</li>
<li><strong>Repérer les contre-indications et les précautions</strong> à l'aide du questionnaire de santé (section 1.6).</li>
<li><strong>Évaluer la compatibilité</strong> entre la demande, l'état des cils et le mode de vie.</li>
<li><strong>Informer</strong> : déroulement, durée, entretien, tenue, retouches, prix. Une cliente bien informée peut donner un consentement éclairé.</li>
</ol>
<h3>Les questions à poser</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Thème</th><th>Exemples de questions ouvertes</th><th>Pourquoi</th></tr>
<tr><td>Attentes</td><td>« Comment aimeriez-vous que votre regard soit mis en valeur ? » « Avez-vous des photos qui vous plaisent ? »</td><td>Éviter le décalage entre l'image rêvée et ce que les cils naturels peuvent supporter</td></tr>
<tr><td>Expériences passées</td><td>« Avez-vous déjà eu des extensions ou un rehaussement ? Comment cela s'est-il passé ? »</td><td>Repérer une réaction antérieure, une chute importante, une insatisfaction</td></tr>
<tr><td>Mode de vie</td><td>« Pratiquez-vous un sport, la natation, le sauna ? » « Dormez-vous sur le ventre ? »</td><td>Anticiper la tenue et les conseils d'entretien</td></tr>
<tr><td>Habitudes de soin</td><td>« Quel démaquillant utilisez-vous ? » « Vous frottez-vous souvent les yeux ? »</td><td>Les démaquillants huileux et les frottements réduisent la tenue</td></tr>
<tr><td>Vision</td><td>« Portez-vous des lunettes ou des lentilles ? »</td><td>Adapter la longueur et organiser le retrait des lentilles</td></tr>
<tr><td>Santé</td><td>Questionnaire de santé, relu avec la cliente</td><td>Contre-indications, allergies, traitements</td></tr>
<tr><td>Disponibilité</td><td>« Pourrez-vous revenir dans deux à quatre semaines ? »</td><td>Planifier les retouches dès le départ</td></tr>
</table>
<p>On privilégie les <strong>questions ouvertes</strong> pour faire parler la cliente, puis des <strong>questions fermées</strong> pour vérifier un point précis (« Avez-vous eu une opération des yeux dans les six derniers mois ? »). La <strong>reformulation</strong> clôt l'entretien : « Si je résume, vous souhaitez un effet naturel, vous nagez trois fois par semaine et vous n'avez jamais eu de réaction. C'est bien cela ? »</p>
<h3>Lunettes et lentilles</h3>
<p><strong>Les lunettes.</strong> Des extensions trop longues ou trop courbées peuvent toucher les verres. Cela provoque une gêne, salit les verres et use prématurément les extensions. Nora, qui porte des lunettes, recevra des longueurs mesurées et une courbure modérée ; ce choix sera affiné au Module 2. On peut demander à la cliente de porter ses lunettes quelques secondes pendant l'entretien pour observer la distance entre les cils et les verres.</p>
<p><strong>Les lentilles de contact.</strong> Elles doivent être <strong>retirées avant toute prestation</strong> : les vapeurs de colle, les lotions de rehaussement et les colorants peuvent s'y fixer et irriter l'œil. Camille doit donc venir avec son étui et sa solution, ou avec ses lunettes. On l'informe qu'elle ne devra remettre ses lentilles qu'après la prestation, une fois l'œil reposé ; en cas de rougeur, elle attendra davantage. Les porteuses de lentilles ont souvent les yeux plus sensibles : c'est une précaution à noter sur la fiche.</p>
<h3>Mode de vie et loisirs</h3>
<p>Sophie nage trois fois par semaine. Le chlore, la vapeur et les frottements réduisent la tenue des extensions et assèchent les cils. Cela ne contre-indique pas la prestation, mais l'information change le conseil : attendre au moins 24 à 48 heures après la pose avant la piscine (ou le délai indiqué par la notice de la colle), porter des lunettes de natation sans frotter, rincer à l'eau claire et sécher en tamponnant. Inès anticipe aussi des retouches peut-être plus rapprochées.</p>
<p>D'autres habitudes comptent : sauna et hammam (chaleur et humidité), sport intensif (transpiration), sommeil sur le ventre (écrasement des cils), allergies saisonnières (frottements des yeux), métier exposé aux poussières ou aux vapeurs.</p>
<h3>Accessibilité et situation de handicap</h3>
<p>Accueillir toutes les clientes, c'est adapter sa pratique sans renoncer à la sécurité. Quelques principes :</p>
<ul>
<li><strong>Demander plutôt que supposer</strong> : « Y a-t-il quelque chose que je peux faire pour que le rendez-vous se passe au mieux pour vous ? »</li>
<li><strong>Adapter l'installation</strong> : hauteur du lit, coussin sous les genoux ou la nuque, pauses supplémentaires, temps de rendez-vous allongé.</li>
<li><strong>Adapter la communication</strong> : supports écrits, pictogrammes, rythme plus lent.</li>
<li><strong>Savoir orienter</strong> lorsque la prestation n'est pas réalisable en sécurité (impossibilité de garder les yeux fermés longtemps, mouvements involontaires importants) ; l'orientation se fait avec bienveillance et sans jugement.</li>
</ul>
<h3>Le cas de Mme Duval, malentendante</h3>
<p>Mme Duval, 68 ans, est malentendante. Pendant une prestation sur les cils, la cliente a les yeux fermés : elle ne peut plus lire sur les lèvres ni voir les gestes. Si l'entretien et les consignes ne sont pas organisés en amont, elle se retrouve sans aucun moyen de communication. Inès prépare donc :</p>
<ol>
<li><strong>Un entretien face à face</strong>, dans un endroit bien éclairé, en parlant distinctement sans crier, visage dégagé (pas de masque pendant l'entretien, à distance raisonnable), en vérifiant la compréhension par la reformulation.</li>
<li><strong>Un support écrit</strong> : le déroulé de la prestation et les consignes de sécurité imprimés en gros caractères.</li>
<li><strong>Des signaux tactiles convenus à l'avance</strong> : une légère pression sur l'épaule signifie « je vais commencer » ; deux pressions, « nous avons terminé, vous pouvez ouvrir les yeux quand je vous touche la main ».</li>
<li><strong>Un signal d'alerte pour la cliente</strong> : lever la main en cas de picotement, de brûlure ou de gêne. On l'entraîne une fois avant de commencer.</li>
<li><strong>Le respect de ses appareils auditifs</strong> : elle peut les garder ; on veille à ne pas les heurter et à éloigner le ventilateur de l'oreille.</li>
</ol>
<p>Pour ses cils fragilisés par l'âge, l'entretien conduit à proposer un rehaussement doux ou, si l'observation montre des cils trop fins et clairsemés, à renoncer à la prestation en expliquant pourquoi. Renoncer n'est pas un échec : c'est un acte professionnel.</p>
<h3>Ce que l'on évite pendant l'entretien</h3>
<ul>
<li>Promettre un résultat identique à une photo prise sur des cils très différents.</li>
<li>Minimiser une question de santé (« Ce n'est rien, on peut quand même essayer »).</li>
<li>Remplir le questionnaire à la place de la cliente sans le relire avec elle.</li>
<li>Commencer la prestation en retard en raccourcissant l'entretien.</li>
</ul>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>L'entretien sert à comprendre, repérer les risques, évaluer la faisabilité et informer.</li>
<li>Lentilles retirées avant toute prestation ; longueurs adaptées aux porteuses de lunettes.</li>
<li>Pour une cliente malentendante : entretien face à face, support écrit, signaux tactiles et signal d'alerte convenus avant de fermer les yeux.</li>
</ul></div>`,
  },
  {
    title: "1.4 – Anatomie de l'œil et des paupières ; le cil et son cycle pilaire",
    content: `<h3>Pourquoi la praticienne doit connaître l'anatomie</h3>
<p>La professionnelle n'est pas médecin et ne pose aucun diagnostic. Mais elle travaille au contact direct de structures fragiles. Connaître leur nom, leur rôle et leur aspect normal lui permet de repérer ce qui n'est pas normal, de comprendre pourquoi un geste est dangereux et d'expliquer clairement à la cliente pourquoi elle doit consulter.</p>
<h3>Le globe oculaire : ce qu'il faut savoir</h3>
<ul>
<li><strong>La cornée</strong> : partie transparente et bombée à l'avant de l'œil, devant l'iris. Elle est très innervée, donc très sensible : un contact ou une goutte de produit provoque immédiatement douleur et larmoiement. Une lésion de la cornée peut altérer la vision. C'est la structure à protéger avant tout.</li>
<li><strong>La sclère</strong> : le « blanc de l'œil », enveloppe protectrice.</li>
<li><strong>La conjonctive</strong> : fine muqueuse transparente qui recouvre la sclère et tapisse l'intérieur des paupières. Lorsqu'elle est irritée ou infectée, l'œil devient rouge : c'est la conjonctivite.</li>
<li><strong>Le film lacrymal</strong> : il humidifie, nourrit et protège la cornée. Il comporte une couche aqueuse, une couche de mucus et une couche lipidique qui limite l'évaporation. Une sécheresse oculaire traduit un déséquilibre de ce film.</li>
<li><strong>La glande lacrymale</strong>, située en haut et à l'extérieur de l'orbite, produit les larmes ; elles s'évacuent par les points lacrymaux situés à l'angle interne des paupières.</li>
</ul>
<h3>Les paupières</h3>
<p>Les paupières protègent l'œil, étalent les larmes à chaque clignement et ferment l'œil pendant le sommeil. Leur structure, de l'extérieur vers l'intérieur :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Structure</th><th>Description</th><th>Conséquence pour la praticienne</th></tr>
<tr><td>Peau</td><td>La plus fine du corps, très mobile, pauvre en graisse sous-cutanée</td><td>Se marque et s'irrite facilement : patchs posés sans tirer, aucun produit sur la peau</td></tr>
<tr><td>Muscle orbiculaire</td><td>Muscle circulaire qui ferme l'œil</td><td>Réflexe de clignement : un œil qui « papillonne » signale une gêne</td></tr>
<tr><td>Tarse</td><td>Lame fibreuse rigide qui donne sa forme à la paupière</td><td>Sert d'appui au pad de rehaussement</td></tr>
<tr><td>Glandes de Meibomius</td><td>Glandes situées dans le tarse, s'ouvrent sur le bord libre ; elles produisent la couche lipidique des larmes</td><td>Ne pas obstruer le bord libre avec de la colle ; un bord libre encombré favorise la sécheresse</td></tr>
<tr><td>Glandes de Zeis et de Moll</td><td>Petites glandes annexées aux follicules des cils (sébacées pour Zeis, sudoripares pour Moll)</td><td>Leur infection donne l'orgelet</td></tr>
<tr><td>Conjonctive palpébrale</td><td>Muqueuse qui tapisse la face interne de la paupière</td><td>Ne jamais glisser un patch au contact de l'œil ; un patch mal placé irrite la conjonctive</td></tr>
</table>
<p><strong>Le bord libre</strong> est la tranche de la paupière d'où sortent les cils. On y repère la rangée de cils à l'avant et les orifices des glandes de Meibomius en arrière. C'est une zone où la colle ne doit jamais se déposer : l'extension est collée sur le cil naturel, à une distance de <strong>0,5 à 1 mm de la paupière</strong>, jamais sur la peau.</p>
<p><strong>Les angles de l'œil</strong> : l'angle interne (côté nez), où se trouvent les points lacrymaux et la caroncule, et l'angle externe (côté tempe). Les cils y sont plus courts et plus fins ; leur traitement sera détaillé au Module 2.</p>
<h3>Le cil</h3>
<p>Les cils sont des poils spécialisés implantés sur le bord libre. Ils protègent l'œil des poussières et déclenchent le réflexe de clignement au moindre contact. On compte environ <strong>80 à 150 cils supérieurs par œil</strong>, répartis sur plusieurs rangs irréguliers ; les cils inférieurs sont nettement moins nombreux et plus courts.</p>
<p><strong>Structure.</strong> Comme tout poil, le cil comporte :</p>
<ul>
<li>une <strong>tige</strong>, partie visible, faite de kératine, recouverte d'une cuticule en écailles ; c'est sur elle que l'on colle l'extension ;</li>
<li>une <strong>racine</strong>, logée dans le follicule pileux sous la peau ;</li>
<li>un <strong>bulbe</strong>, renflement à la base de la racine, où les cellules se multiplient ;</li>
<li>une <strong>papille</strong>, qui nourrit le bulbe grâce à de petits vaisseaux.</li>
</ul>
<p>Contrairement aux cheveux, les cils n'ont pas de muscle arrecteur et n'ont qu'une croissance courte : ils restent courts, avec une forme naturellement effilée à la pointe et plus épaisse à la base.</p>
<h3>Le cycle pilaire du cil</h3>
<p>Chaque cil suit un cycle de vie indépendant de ses voisins. À un instant donné, les cils d'un même œil sont donc à des stades différents : c'est ce qui explique la chute progressive des extensions et la nécessité des retouches.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Phase</th><th>Durée (environ, variable selon les sources)</th><th>Ce qui se passe</th><th>Conséquence pour la pose</th></tr>
<tr><td>Anagène (croissance)</td><td>Environ 30 à 45 jours</td><td>Le bulbe produit activement la tige ; le cil pousse</td><td>Un cil très jeune (court, fin, souvent plus clair) ne supporte pas une extension lourde : on l'écarte ou on adapte une extension très légère</td></tr>
<tr><td>Catagène (transition)</td><td>Environ 2 à 3 semaines</td><td>La croissance s'arrête, le follicule se rétracte</td><td>Le cil a atteint sa longueur : il peut recevoir une extension proportionnée</td></tr>
<tr><td>Télogène (repos)</td><td>Environ 3 à 4 mois</td><td>Le cil reste en place sans pousser, puis tombe, poussé par un nouveau cil</td><td>Le cil tombera avec son extension ; c'est la chute naturelle, pas un défaut de pose</td></tr>
</table>
<p><strong>Conséquences pratiques.</strong></p>
<ul>
<li>Il est normal de perdre quelques cils naturels chaque jour : chaque cil perdu emporte son extension.</li>
<li>Des <strong>retouches toutes les 2 à 4 semaines</strong> compensent la chute et remplacent les extensions qui ont « poussé » avec le cil.</li>
<li>Coller deux cils ensemble est dangereux : ils n'ont pas le même cycle, le plus jeune sera arraché quand l'autre tombera. C'est pourquoi l'<strong>isolation</strong> est un critère majeur de la compétence C4.</li>
<li>Une extension trop longue ou trop lourde exerce une traction sur le follicule. Répétée, cette traction peut fragiliser durablement les cils. On ne surcharge jamais le cil naturel : longueur et poids restent proportionnés.</li>
<li>Après un rehaussement, la courbure suit le cil jusqu'à sa chute : la prestation dure en pratique environ 6 à 8 semaines, au rythme du renouvellement.</li>
</ul>
<h3>Application au fil rouge</h3>
<p>Nora a des cils fins et clairsemés : beaucoup de ses cils sont courts et fins. Inès retient qu'il faudra des extensions légères et que certains cils trop jeunes ne recevront rien. Mme Duval a des cils fragilisés par l'âge : moins nombreux, plus fins, plus lents à repousser. Toute traction est à éviter, ce qui oriente vers un rehaussement doux ou une abstention.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>La cornée est la structure la plus sensible : aucun produit ne doit l'atteindre.</li>
<li>La colle se dépose sur le cil, à 0,5 à 1 mm de la paupière, jamais sur la peau ni sur le bord libre.</li>
<li>Cycle : anagène (environ 30–45 j), catagène (environ 2–3 semaines), télogène (environ 3–4 mois) ; retouches toutes les 2 à 4 semaines ; un cil, une extension.</li>
</ul></div>`,
  },
];
