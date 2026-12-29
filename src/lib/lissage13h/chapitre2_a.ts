import type { CourseChapter } from "../courseContent";

/** Support de cours « Réaliser un lissage brésilien » – 13 h (SYA HAIR) — chapitre 2, sections 2.1 à 2.5. */
export const SECTIONS_2_A: CourseChapter["sections"] = [
  {
    title: "2.1 – Objectifs du module, place dans la formation et fil rouge",
    content: `<h3>Pourquoi ce module existe</h3>
<p>Le module 2 se déroule le premier jour, de 13h30 à 16h30 (3 h), juste après le module consacré à l'accueil, au diagnostic du cheveu et du cuir chevelu et au repérage des contre-indications. Le matin, vous avez appris à décider <strong>si</strong> un lissage est possible pour une cliente donnée. L'après-midi, vous apprenez à décider <strong>avec quel produit</strong> et <strong>dans quelles conditions</strong> il sera réalisé. Un lissage brésilien réussi ne commence pas au moment où le fer touche la mèche : il commence par la compréhension de ce que le produit fait réellement à la fibre, par le choix d'un produit conforme et adapté, et par un poste de travail préparé pour protéger la cliente et la coiffeuse.</p>
<p>Le lissage brésilien est une prestation qui associe <strong>un produit chimique</strong> et <strong>une chaleur élevée</strong>. C'est précisément cette association qui le rend efficace, et c'est aussi elle qui crée les principaux risques : vapeurs dégagées au passage du fer, irritation du cuir chevelu, des yeux ou des voies respiratoires, cheveux cassés par une température inadaptée, brûlures. Une coiffeuse qui comprend la chimie de base de la fibre et la logique des produits sait lire une étiquette, poser les bonnes questions à un fournisseur, refuser un produit douteux et adapter son geste. C'est l'objet de ce module.</p>
<p>Ce module prépare directement la compétence suivante :</p>
<ul>
<li><strong>C2 – Choisir un produit de lissage adapté et conforme, et préparer un poste de travail sûr</strong> (ventilation, équipements de protection individuelle, hygiène, matériel, température du fer).</li>
</ul>
<p>Il s'appuie sur C1 (le diagnostic du matin, qui fournit les informations sur la nature et l'état du cheveu) et prépare C3 (le protocole complet du lendemain matin, qui suppose que le produit est choisi et que le poste est prêt).</p>
<h3>Objectifs opérationnels</h3>
<p>À la fin des 3 h, vous devez être capable de :</p>
<ol>
<li>expliquer avec des mots simples la structure du cheveu (cuticule, cortex, moelle) et le rôle de la kératine ;</li>
<li>distinguer les trois types de liaisons du cheveu (hydrogène, salines, disulfures) et dire lesquelles sont modifiées par l'eau, par le pH, par la chaleur ou par un produit réducteur ;</li>
<li>décrire le principe d'action d'un lissage brésilien : rôle des actifs, rôle de la chaleur, rôle du rinçage et du temps ;</li>
<li>situer un produit sur l'échelle du pH et en tirer les conséquences pour la fibre et pour le cuir chevelu ;</li>
<li>reconnaître les grandes familles de produits de lissage et leurs actifs, et identifier sur une liste d'ingrédients les substances qui imposent la prudence ou le refus (formaldéhyde et libérateurs de formaldéhyde, acide glyoxylique et dérivés) ;</li>
<li>lire une étiquette cosmétique et une fiche de données de sécurité, et vérifier les mentions obligatoires ;</li>
<li>expliquer les bases du règlement européen sur les produits cosmétiques et choisir un fournisseur sérieux ;</li>
<li>choisir le produit et les réglages selon la nature du cheveu (texturé, coloré, décoloré, fin, épais) ;</li>
<li>préparer, vérifier et entretenir le matériel (fer, plaques, peignes, pinces, séchoir) ;</li>
<li>installer un poste sûr : ventilation, équipements de protection individuelle, hygiène, ergonomie, gestion des déchets, et intégrer le risque chimique dans le document unique d'évaluation des risques.</li>
</ol>
<h3>Le fil rouge : la Maison Kalia (personnages et lieu fictifs)</h3>
<p>Tout au long du support, nous suivons Nadia, coiffeuse indépendante installée dans le salon « Maison Kalia » à Évry-Courcouronnes. Elle souhaite ajouter le lissage brésilien à sa carte de prestations. <strong>Le salon, Nadia et ses clientes sont fictifs</strong> ; ils servent à rendre concrètes des situations que vous rencontrerez au salon. Dans ce chapitre, cinq clientes reviennent régulièrement :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Cliente (fictive)</th><th>Ce que l'on sait après le diagnostic du matin</th><th>Enjeu principal du module 2</th></tr>
<tr><td>Awa, 29 ans</td><td>Cheveux naturels crépus, denses, jamais défrisés, porosité moyenne, cuir chevelu sain</td><td>Expliquer qu'un lissage brésilien discipline et assouplit mais ne remplace pas un défrisage ; choisir un produit et une température adaptés à une fibre texturée</td></tr>
<tr><td>Clémence, 41 ans</td><td>Cheveux châtains colorés tous les deux mois, mi-longs, légèrement secs sur les longueurs</td><td>Compatibilité avec la coloration, ordre des prestations, température modérée sur longueurs sensibilisées</td></tr>
<tr><td>Jade, 24 ans</td><td>Mèches décolorées sur les longueurs, pointes poreuses et élastiques au test d'étirement</td><td>Cheveu fragilisé : test de mèche indispensable, produit et température adaptés, voire report</td></tr>
<tr><td>Lucie, 35 ans</td><td>Cheveux fins, raides à légèrement ondulés, qui « frisottent » par temps humide, cuir chevelu un peu gras</td><td>Ne pas aplatir ni alourdir ; dosage léger, température plus basse</td></tr>
<tr><td>Mme Bertin, 58 ans</td><td>Signale un asthme traité, cheveux épais ondulés</td><td>Contre-indication relative vue au module 1 : avis médical avant toute décision, et réflexion sur la ventilation et le choix du produit</td></tr>
</table>
<h3>Un principe qui traverse tout le chapitre</h3>
<p>Le choix du produit ne se fait ni sur le prix, ni sur la promesse marketing, ni sur la vidéo la plus spectaculaire vue sur les réseaux sociaux. Il se fait en croisant trois éléments : <strong>la nature et l'état du cheveu</strong> (issus du diagnostic), <strong>la conformité et la composition du produit</strong> (étiquette, fiche de sécurité, fournisseur identifié dans l'Union européenne) et <strong>les conditions de travail du salon</strong> (ventilation réelle, matériel disponible, expérience de la coiffeuse). Quand l'un de ces trois éléments n'est pas réuni, la bonne réponse peut être un soin plus simple, un report ou un refus.</p>
<h3>Déroulé de l'après-midi</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Horaire indicatif</th><th>Contenu</th><th>Méthode</th></tr>
<tr><td>13h30 – 14h15</td><td>La fibre capillaire, la kératine, les liaisons, le pH, le principe du lissage</td><td>Apport court, observation de mèches à la loupe, démonstration de l'effet de l'eau et de la chaleur sur une mèche test</td></tr>
<tr><td>14h15 – 15h15</td><td>Familles de produits, actifs à risque, réglementation, lecture d'étiquette et de fiche de sécurité, choix du fournisseur</td><td>Travail en binôme sur des étiquettes et des fiches réelles apportées par la formatrice, grille de lecture</td></tr>
<tr><td>15h15 – 15h45</td><td>Choix du produit selon le type de cheveu, matériel, réglage et contrôle du fer</td><td>Études de cas (clientes du fil rouge), manipulation des fers et des thermomètres de contact</td></tr>
<tr><td>15h45 – 16h15</td><td>Préparation du poste : ventilation, protection, hygiène, ergonomie, déchets, document unique</td><td>Mise en place réelle d'un poste dans la salle de formation, contrôle croisé avec une liste de vérification</td></tr>
<tr><td>16h15 – 16h30</td><td>Quiz du chapitre et lancement du cas pratique</td><td>QCM individuel corrigé collectivement</td></tr>
</table>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Le module 2 couvre la compétence C2 : choisir un produit adapté et conforme, préparer un poste sûr.</li>
<li>Le lissage brésilien associe un produit chimique et une forte chaleur : c'est la source de son efficacité et de ses risques.</li>
<li>Le choix du produit croise trois éléments : le cheveu, la conformité du produit, les conditions réelles du salon.</li>
<li>Le report ou le refus font partie des réponses professionnelles possibles.</li>
</ul></div>`,
  },
  {
    title: "2.2 – La fibre capillaire : structure du cheveu et rôle de la kératine",
    content: `<h3>Pourquoi parler de biologie dans une formation de coiffure</h3>
<p>Une coiffeuse n'a pas besoin d'être chimiste. Elle a besoin de comprendre suffisamment la fibre pour prévoir comment elle va réagir : pourquoi un cheveu décoloré casse plus facilement sous le fer, pourquoi un cheveu crépu demande plus de temps et de méthode, pourquoi un cheveu fin s'aplatit vite, pourquoi un produit très acide peut irriter le cuir chevelu. Les quelques notions de cette section reviennent à chaque étape du protocole.</p>
<h3>Le cheveu : une partie vivante, une partie inerte</h3>
<p>Le cheveu comprend deux parties :</p>
<ul>
<li><strong>la racine</strong>, implantée dans le cuir chevelu, au fond du follicule pileux. C'est la seule partie vivante : c'est là que les cellules se multiplient et fabriquent la kératine. Elle est irriguée, innervée, sensible. Un produit de lissage <strong>ne doit pas</strong> être appliqué au contact du cuir chevelu : c'est la raison pour laquelle le protocole (module 3) prévoit de travailler à distance de la racine, selon la notice du fabricant ;</li>
<li><strong>la tige</strong>, partie visible qui sort du cuir chevelu. Elle est constituée de cellules mortes, kératinisées. Elle ne se répare pas : un cheveu abîmé ne « guérit » pas, on peut seulement l'entretenir, le protéger et attendre qu'il soit remplacé par la repousse. C'est la tige que le lissage transforme.</li>
</ul>
<h3>Les trois couches de la tige</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Couche</th><th>Description</th><th>Rôle</th><th>Ce que cela change pour le lissage</th></tr>
<tr><td>Cuticule</td><td>Couche externe faite d'écailles kératinisées superposées comme les tuiles d'un toit, orientées de la racine vers la pointe</td><td>Protège le cortex, donne la brillance quand les écailles sont bien à plat, limite les échanges d'eau</td><td>Une cuticule fermée et lisse reflète la lumière : c'est une partie de l'effet « brillant » recherché. Une cuticule soulevée (cheveu poreux, décoloré, abîmé) laisse pénétrer le produit plus vite et plus profondément</td></tr>
<tr><td>Cortex</td><td>Couche centrale, la plus épaisse ; faisceaux de fibres de kératine orientées dans la longueur, et pigments (mélanine)</td><td>Donne au cheveu sa résistance, son élasticité, sa forme (raide, ondulé, frisé, crépu) et sa couleur</td><td>C'est dans le cortex que se trouvent les liaisons qui maintiennent la forme du cheveu. C'est donc là que se joue la modification de la forme</td></tr>
<tr><td>Moelle (ou médulla)</td><td>Canal central, parfois discontinu ou absent, surtout présent dans les cheveux épais</td><td>Rôle mal connu, peu important pour la coiffure</td><td>Peu d'influence directe sur le lissage</td></tr>
</table>
<h3>La kératine : la protéine du cheveu</h3>
<p>La kératine est une <strong>protéine</strong>, c'est-à-dire une longue chaîne d'éléments appelés acides aminés, assemblés les uns derrière les autres comme les perles d'un collier. Le cheveu est constitué en très grande partie de kératine. Elle a deux particularités importantes pour nous :</p>
<ul>
<li>elle est <strong>riche en cystéine</strong>, un acide aminé qui contient du soufre. Deux cystéines voisines peuvent se lier par un « pont » de soufre, appelé liaison disulfure. Ces ponts sont nombreux et très solides : ils donnent au cheveu sa résistance et sa forme durable ;</li>
<li>ses chaînes s'enroulent en spirale (on parle de kératine « alpha ») puis s'assemblent en fibres de plus en plus grosses, un peu comme des fils torsadés qui forment une corde. Cette organisation explique que le cheveu puisse s'étirer quand il est mouillé puis revenir à sa longueur : c'est son <strong>élasticité</strong>.</li>
</ul>
<h3>« Kératine » dans le produit et kératine du cheveu : ne pas confondre</h3>
<p>Le mot « kératine » est très utilisé dans le marketing des lissages (« lissage à la kératine », « kératine brésilienne »). Il faut faire la différence :</p>
<ul>
<li>la <strong>kératine du cheveu</strong> est la protéine qui constitue la fibre ;</li>
<li>la <strong>kératine du produit</strong> est le plus souvent de la <strong>kératine hydrolysée</strong> : une kératine (d'origine animale, souvent issue de laine ou de plumes) découpée en petits morceaux pour pouvoir se disperser dans le produit. Sur la liste des ingrédients, elle apparaît en général sous le nom INCI « Hydrolyzed Keratin ». Certains produits utilisent aussi des protéines végétales hydrolysées ou des acides aminés.</li>
</ul>
<p>La kératine hydrolysée gaine la fibre, comble en partie les zones abîmées de la cuticule et apporte de la douceur et de la brillance. Elle <strong>ne suffit pas à elle seule à lisser durablement</strong> un cheveu frisé : l'effet lissant durable vient des autres actifs associés à la chaleur (voir section 2.4). Retenir cette nuance vous évitera de croire, ou de faire croire à une cliente, qu'un produit « 100 % kératine » est forcément doux, naturel et sans risque : c'est la composition complète qu'il faut lire.</p>
<h3>Les formes naturelles du cheveu</h3>
<p>La forme du cheveu dépend à la fois de la forme du follicule (plus il est courbé et aplati, plus le cheveu est frisé), de la répartition des cellules dans le cortex et des liaisons entre chaînes de kératine. En salon, on décrit souvent quatre grandes familles :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Famille</th><th>Aspect</th><th>Particularités utiles pour le lissage</th></tr>
<tr><td>Raide</td><td>Tige droite, section plutôt ronde</td><td>Le lissage brésilien sert surtout à discipliner les frisottis et à apporter de la brillance ; risque d'aplatissement sur cheveux fins</td></tr>
<tr><td>Ondulé</td><td>Ondulations larges, en « S » ouvert</td><td>Bon résultat en général ; attention au volume racine que la cliente souhaite garder</td></tr>
<tr><td>Bouclé / frisé</td><td>Boucles marquées, anglaises ou spirales</td><td>Résultat dépendant de la porosité et de la densité ; travail par fines mèches indispensable</td></tr>
<tr><td>Crépu</td><td>Boucles très serrées, en zigzag, section aplatie, grande densité apparente</td><td>Fibre plus fragile aux points de torsion, souvent sèche ; le lissage brésilien assouplit, discipline et réduit le volume mais <strong>ne remplace pas un défrisage</strong> ; patience, mèches très fines, démêlage soigneux</td></tr>
</table>
<p>Ces familles sont des repères de description, pas des catégories rigides : beaucoup de chevelures mélangent plusieurs textures (nuque plus frisée, longueurs plus ondulées). Le diagnostic du matin les a relevées zone par zone ; vous vous en servirez pour adapter le produit et la température.</p>
<h3>Les propriétés de la fibre qui guident le choix</h3>
<ul>
<li><strong>La porosité</strong> : capacité du cheveu à absorber l'eau et les produits. Un cheveu peu poreux (cuticule bien fermée) absorbe lentement ; un cheveu très poreux (décoloré, abîmé, exposé au soleil) absorbe vite, sèche vite et se gorge rapidement de produit. On l'apprécie au toucher (rugueux), au temps de séchage, au comportement d'une mèche dans l'eau.</li>
<li><strong>L'élasticité</strong> : capacité du cheveu mouillé à s'étirer puis à revenir. Un cheveu sain s'étire et revient ; un cheveu fragilisé s'étire comme un élastique fatigué sans revenir, ou casse. Une élasticité anormale est un signal fort de report (module 1).</li>
<li><strong>Le diamètre</strong> : fin, moyen, épais. Un cheveu fin chauffe plus vite à cœur et supporte moins bien les hautes températures.</li>
<li><strong>La densité</strong> : nombre de cheveux sur la tête. Elle influence la quantité de produit, la taille des sections et le temps de travail, pas la fragilité de chaque cheveu.</li>
</ul>
<h3>Application : Jade et Awa à la loupe</h3>
<p>Pendant l'atelier, Nadia observe à la loupe une mèche de Jade (fictive) prélevée sur les longueurs décolorées : les écailles de la cuticule sont soulevées, la mèche absorbe une goutte d'eau presque instantanément, et au test d'étirement elle s'allonge beaucoup sans revenir. Sur une mèche d'Awa (fictive), le cheveu crépu est sec au toucher, la cuticule paraît soulevée aux points de torsion, mais la mèche revient correctement après étirement. Conclusion de Nadia : la fibre d'Awa demande de la méthode et de l'hydratation, celle de Jade demande un test de mèche avant toute décision et peut conduire à un report.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Seule la racine est vivante ; le produit de lissage ne doit pas être appliqué au contact du cuir chevelu.</li>
<li>Cuticule (protection, brillance), cortex (forme, résistance, couleur), moelle (peu de rôle en coiffure).</li>
<li>La kératine du cheveu est une protéine riche en cystéine ; la « kératine » des produits est en général une kératine hydrolysée qui gaine la fibre mais ne lisse pas seule durablement.</li>
<li>Porosité, élasticité, diamètre et densité guident le choix du produit, la quantité et la température.</li>
</ul></div>`,
  },
  {
    title: "2.3 – Les liaisons du cheveu : hydrogène, salines, disulfures",
    content: `<h3>Ce qui tient la forme d'un cheveu</h3>
<p>Si un cheveu est raide, ondulé, frisé ou crépu, ce n'est pas seulement à cause de la forme du follicule : c'est aussi parce que, dans le cortex, les chaînes de kératine sont reliées entre elles par des liaisons qui « figent » leur position les unes par rapport aux autres. Toute technique qui modifie durablement ou temporairement la forme du cheveu agit sur ces liaisons. On en distingue trois grandes familles, qu'une coiffeuse doit connaître parce qu'elles expliquent ce qui se passe au brushing, au défrisage, à la permanente et au lissage brésilien.</p>
<h3>Tableau de synthèse des trois liaisons</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Liaison</th><th>Solidité</th><th>Ce qui la rompt</th><th>Ce qui la reforme</th><th>Exemple en salon</th></tr>
<tr><td>Liaisons hydrogène</td><td>Faibles individuellement, mais très nombreuses</td><td>L'eau (mouillage, humidité de l'air), la chaleur</td><td>Le séchage, le refroidissement dans une nouvelle position</td><td>Le brushing ou le passage du fer sur cheveu propre : la forme tient jusqu'au prochain shampoing ou jusqu'à ce que l'humidité la défasse</td></tr>
<tr><td>Liaisons salines (ou ioniques)</td><td>Faibles</td><td>Les variations de pH (produits acides ou alcalins), l'eau</td><td>Le retour à un pH proche de celui du cheveu</td><td>Un cheveu qui gonfle et devient rêche après un produit alcalin, puis retrouve de la souplesse après un soin acide</td></tr>
<tr><td>Liaisons disulfures (ponts de soufre)</td><td>Très fortes, peu nombreuses comparées aux liaisons hydrogène</td><td>Les produits réducteurs (thioglycolates de la permanente), les produits fortement alcalins (hydroxydes des défrisants), une chaleur extrême qui dégrade la fibre</td><td>L'oxydation (fixateur de permanente) ; après un défrisage à l'hydroxyde, une partie des ponts est détruite définitivement</td><td>Permanente, défrisage : la forme est modifiée durablement sur la longueur traitée et ne revient pas avec un shampoing</td></tr>
</table>
<h3>Les liaisons hydrogène : l'explication du brushing</h3>
<p>Mouillez une mèche frisée, tirez-la avec une brosse en la séchant : elle sort lisse. Les liaisons hydrogène, rompues par l'eau, se reforment au séchage dans la position imposée par la brosse. Mais à la première humidité (pluie, transpiration, salle de bains) ou au shampoing suivant, l'eau les rompt de nouveau et le cheveu reprend sa forme naturelle. C'est pour cela qu'un brushing ne « tient » pas en climat humide, et c'est précisément ce problème que les clientes veulent résoudre en demandant un lissage brésilien.</p>
<h3>Les liaisons salines : l'importance du pH</h3>
<p>Les liaisons salines relient des parties de chaînes porteuses de charges électriques opposées. Elles sont sensibles au pH : un produit très alcalin ou très acide modifie ces charges et défait une partie de ces liaisons. Le cheveu gonfle, la cuticule s'ouvre, le toucher change. Ces liaisons se reforment quand le cheveu revient vers son pH naturel, légèrement acide. C'est l'une des raisons pour lesquelles le rinçage, le shampoing adapté et le masque prévus par le fabricant après certains lissages ont une vraie fonction : ils ramènent le cheveu dans une zone de pH confortable (voir section 2.5).</p>
<h3>Les liaisons disulfures : la forme « durable »</h3>
<p>Les ponts de soufre entre cystéines sont les plus solides. Tant qu'ils restent intacts, le cheveu « se souvient » de sa forme. Deux familles de techniques les attaquent volontairement :</p>
<ul>
<li><strong>la permanente et certains lissages dits « japonais » ou « permanents »</strong> : un produit réducteur (par exemple à base de thioglycolate) rompt une partie des ponts, le cheveu est mis en forme (enroulé ou lissé), puis un fixateur oxydant reforme les ponts dans la nouvelle position. Le changement est définitif sur la longueur traitée ; seule la repousse a la forme naturelle ;</li>
<li><strong>le défrisage</strong> : un produit fortement alcalin (hydroxyde de sodium, de calcium, de guanidine, de lithium selon les produits) transforme une partie des ponts de façon irréversible. Le cheveu traité devient raide durablement, au prix d'une fragilisation importante.</li>
</ul>
<h3>Et le lissage brésilien dans tout cela</h3>
<p>Le lissage brésilien n'est en principe <strong>ni une permanente ni un défrisage</strong>. Il ne repose pas sur la rupture volontaire et massive des ponts disulfures par un réducteur ou un hydroxyde. Il agit surtout :</p>
<ul>
<li>sur les <strong>liaisons hydrogène</strong>, rompues par l'eau et la chaleur, puis « figées » dans une position lisse par le passage du fer ;</li>
<li>sur la <strong>surface et le cortex</strong> grâce aux actifs du produit qui, sous l'effet de la chaleur, se fixent à la kératine ou forment un film qui maintient cette position plus longtemps qu'un simple brushing (section 2.4) ;</li>
<li>sur l'aspect de la <strong>cuticule</strong>, lissée et gainée, d'où la brillance et la disparition des frisottis.</li>
</ul>
<p>Résultat : un effet <strong>semi-durable</strong>, qui s'estompe progressivement au fil des shampoings, en général sur plusieurs semaines à quelques mois selon le produit, la nature du cheveu et l'entretien. La repousse n'est pas touchée et la forme naturelle revient peu à peu. C'est cette logique qui fonde le discours honnête à tenir à la cliente : on discipline, on assouplit, on réduit le volume et les frisottis ; on ne transforme pas définitivement la nature du cheveu.</p>
<h3>Pourquoi cette distinction compte pour la sécurité</h3>
<p>Comprendre quelles liaisons chaque technique attaque permet d'anticiper les <strong>incompatibilités</strong>. Un cheveu déjà défrisé ou déjà traité par un lissage permanent a perdu une partie de ses ponts disulfures : il est plus fragile, et l'ajout d'un nouveau traitement chimique suivi de passages de fer à haute température peut le faire casser. C'est pour cela que le module 1 vous a appris à rechercher les traitements antérieurs (défrisage, lissage permanent, décoloration, henné, coloration) et que la notice du fabricant est toujours la référence pour savoir si une compatibilité est possible, avec quel délai et sous quelles conditions (test de mèche obligatoire).</p>
<h3>Démonstration en atelier : trois mèches, trois comportements</h3>
<p>La formatrice prépare trois mèches test naturellement ondulées :</p>
<ol>
<li>mèche n° 1 : mouillée puis séchée tendue au séchoir. Elle sort lisse. On la vaporise d'eau : elle reprend ses ondulations en quelques minutes. Ce sont les liaisons hydrogène ;</li>
<li>mèche n° 2 : mouillée, séchée, puis passée au fer réglé selon la notice. Elle est plus lisse et plus brillante que la n° 1, mais l'eau la fait encore onduler, un peu moins vite. La chaleur seule ne suffit pas à fixer durablement ;</li>
<li>mèche n° 3 : traitée avec un produit de lissage conforme selon le protocole complet du fabricant (application, pose, séchage, fer, rinçage). Vaporisée d'eau, elle reste beaucoup plus disciplinée. C'est l'association actifs plus chaleur qui fait la différence.</li>
</ol>
<p>Nadia retient de cette démonstration une phrase qu'elle réutilisera avec ses clientes : « Le lissage, c'est un brushing que l'on fait tenir plusieurs semaines grâce au produit et à la chaleur, pas un changement définitif de votre cheveu. »</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Liaisons hydrogène : rompues par l'eau et la chaleur, reformées au séchage (brushing).</li>
<li>Liaisons salines : sensibles au pH ; le retour vers un pH légèrement acide les reforme.</li>
<li>Liaisons disulfures : très solides ; attaquées par les réducteurs (permanente) et les hydroxydes (défrisage).</li>
<li>Le lissage brésilien agit surtout sur les liaisons hydrogène et sur la surface du cheveu grâce aux actifs fixés par la chaleur : effet semi-durable, la repousse n'est pas touchée.</li>
<li>Un cheveu déjà défrisé ou lissé chimiquement est fragilisé : la notice du fabricant et le test de mèche décident.</li>
</ul></div>`,
  },
  {
    title: "2.4 – Comment fonctionne un lissage brésilien : actifs, chaleur, temps",
    content: `<h3>Les trois ingrédients du résultat</h3>
<p>Quelle que soit la marque, le résultat d'un lissage brésilien dépend de trois facteurs qui agissent ensemble :</p>
<ol>
<li><strong>les actifs du produit</strong>, qui pénètrent plus ou moins dans la fibre et s'y fixent ;</li>
<li><strong>la chaleur</strong>, apportée d'abord par le séchoir (séchage) puis par le fer à lisser, qui déclenche ou accélère la fixation et met la fibre en forme ;</li>
<li><strong>le temps et la méthode</strong> : temps de pose, épaisseur des mèches, nombre de passages, vitesse du fer, rinçage ou non selon le produit, délai avant le premier shampoing.</li>
</ol>
<p>Changer un seul de ces facteurs change le résultat et le niveau de risque. Une température trop basse donne un résultat qui ne tient pas ; une température trop haute ou trop de passages abîment la fibre et augmentent les vapeurs ; des mèches trop épaisses laissent le cœur de la mèche non traité. C'est pourquoi le mode d'emploi du fabricant doit être suivi à la lettre : il a été établi pour un produit précis.</p>
<h3>Étape 1 : préparer la fibre</h3>
<p>Le protocole commence presque toujours par un <strong>shampoing clarifiant</strong> (ou shampoing « technique » fourni par la marque). Son rôle est d'éliminer les résidus de silicones, de sébum, de produits coiffants, de calcaire, qui forment un écran entre le produit et la fibre. Il ouvre aussi légèrement la cuticule pour faciliter la pénétration. Sur un cheveu très poreux ou fragilisé, le fabricant peut prévoir un seul shampoing ou un shampoing plus doux : on adapte selon la notice. Le cuir chevelu ne doit pas être frotté énergiquement, pour ne pas l'irriter avant l'application d'un produit chimique.</p>
<h3>Étape 2 : appliquer les actifs</h3>
<p>Le produit est appliqué <strong>mèche par mèche</strong>, sur cheveux essorés ou séchés selon la notice, à distance du cuir chevelu, puis peigné pour répartir et retirer l'excédent. La quantité compte : trop de produit n'améliore pas le résultat, il augmente les vapeurs au passage du fer, alourdit le cheveu et peut laisser un toucher gras. Le temps de pose permet aux actifs de pénétrer la cuticule et le cortex.</p>
<h3>Étape 3 : sécher</h3>
<p>Le séchage au séchoir, souvent à température modérée et en lissant légèrement, élimine l'eau. C'est une étape de sécurité autant que de technique : un cheveu encore humide qui passe sous un fer très chaud produit de la vapeur brutale qui peut abîmer la fibre (la cuticule « éclate ») et augmente les émanations. On ne passe le fer que sur une mèche <strong>parfaitement sèche</strong>.</p>
<h3>Étape 4 : passer le fer</h3>
<p>Le fer est passé sur des <strong>mèches fines</strong> (souvent de l'ordre de 1 cm d'épaisseur ou moins selon la densité), à température réglée selon la notice et la nature du cheveu (en général 180 à 230 °C ; la notice du fabricant prime toujours), avec un nombre de passages et une vitesse définis. La chaleur :</p>
<ul>
<li>met la fibre en forme lisse en agissant sur les liaisons hydrogène ;</li>
<li>favorise la fixation des actifs sur la kératine ou la formation d'un film autour de la fibre ;</li>
<li>scelle la cuticule, d'où la brillance.</li>
</ul>
<p>C'est aussi au passage du fer que se produisent les <strong>émanations</strong> : la vapeur d'eau résiduelle, mais aussi, selon la composition, des substances volatiles issues du produit chauffé. C'est le moment le plus exposant pour la coiffeuse et pour la cliente, et c'est la raison de l'importance de la ventilation et de l'aspiration (section 2.12).</p>
<h3>Étape 5 : rincer ou non, finaliser</h3>
<p>Selon les produits, deux logiques existent :</p>
<ul>
<li>certains produits se rincent le jour même, après refroidissement, suivis d'un masque et d'un séchage final ;</li>
<li>d'autres demandent d'attendre un délai avant le premier shampoing, avec des consignes à donner à la cliente (ne pas attacher, ne pas mouiller, etc.).</li>
</ul>
<p>Il n'y a pas de règle universelle : seule la notice du produit utilisé fait foi. Vous apprendrez à la lire et à la transcrire en fiche protocole au module 3, et à la traduire en conseils pour la cliente au module 4.</p>
<h3>Les principales familles d'actifs, vues sous l'angle du mécanisme</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Famille d'actifs</th><th>Mécanisme général</th><th>Point de vigilance</th></tr>
<tr><td>Formaldéhyde et substances qui en libèrent (dont le méthylène glycol)</td><td>Sous l'effet de la chaleur, crée des liaisons entre les chaînes de kératine et « fige » la fibre lisse : effet très efficace et durable</td><td>Substance classée cancérogène et irritante ; libérée sous forme de vapeurs au passage du fer ; exposition de la coiffeuse et de la cliente. <strong>À exclure</strong> (section 2.6)</td></tr>
<tr><td>Acide glyoxylique et dérivés (glyoxylates, etc.)</td><td>Produits acides qui, sous l'effet de la chaleur, réagissent avec la kératine ; les mécanismes exacts sont encore étudiés</td><td>Des cas d'atteinte rénale aiguë après des lissages ont été signalés en Europe et les autorités sanitaires ont alerté ; réglementation en évolution, veille obligatoire (section 2.6)</td></tr>
<tr><td>Acides organiques et acides aminés (selon les formules)</td><td>Agissent sur le pH et les liaisons salines, gainent et resserrent la cuticule</td><td>Produits souvent très acides : irritation du cuir chevelu et des yeux possible ; respecter la distance à la racine</td></tr>
<tr><td>Kératine hydrolysée, protéines, acides aminés</td><td>Gainage, comblement partiel des zones abîmées, douceur</td><td>N'assurent pas seuls un lissage durable ; le mot « kératine » sur l'emballage ne dit rien des autres actifs</td></tr>
<tr><td>Agents filmogènes, silicones, polymères, huiles</td><td>Forment un film lissant, apportent glisse et brillance, protègent de la chaleur</td><td>Peuvent alourdir les cheveux fins ; un excès donne un toucher gras</td></tr>
</table>
<h3>Ce que le lissage brésilien ne fait pas</h3>
<ul>
<li>Il ne répare pas un cheveu abîmé : il peut en améliorer l'aspect temporairement, mais la chaleur et les actifs sollicitent la fibre.</li>
<li>Il ne transforme pas un cheveu crépu en cheveu raide définitivement : il discipline, assouplit, réduit le volume.</li>
<li>Il n'agit pas sur la repousse.</li>
<li>Il ne se « rattrape » pas par un deuxième passage immédiat en cas de résultat jugé insuffisant : on ne multiplie pas les traitements chimiques et thermiques sur la même fibre sans respecter les délais du fabricant.</li>
</ul>
<h3>Application : le discours de Nadia à Awa</h3>
<p>Awa (fictive) a vu sur les réseaux sociaux une vidéo d'avant-après spectaculaire et demande « un lissage qui rend raide pour toujours ». Nadia lui explique, avec ses mots : « Le lissage brésilien va assouplir tes boucles, réduire le volume et les frisottis, faciliter le coiffage, et cela va durer plusieurs semaines. Tes cheveux resteront naturels : la repousse aura ta texture, et l'effet diminuera petit à petit. Si tu veux un cheveu raide de façon définitive, c'est une autre technique, le défrisage, qui fragilise beaucoup plus le cheveu et que je ne fais pas dans ce cadre. » Awa choisit en connaissance de cause. Nadia note dans la fiche cliente l'information donnée et la réponse.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Le résultat dépend de trois facteurs indissociables : actifs, chaleur, temps et méthode.</li>
<li>Shampoing clarifiant, application mèche par mèche à distance du cuir chevelu, séchage complet, fer sur mèches fines et sèches, rinçage ou non selon la notice.</li>
<li>Le passage du fer est le moment le plus exposant (vapeurs) : ventilation et aspiration obligatoires.</li>
<li>Le mot « kératine » ne garantit rien : c'est la liste complète des ingrédients qui renseigne sur les actifs.</li>
<li>La notice du fabricant est la seule référence pour la température, le temps de pose et le rinçage.</li>
</ul></div>`,
  },
  {
    title: "2.5 – Le pH : comprendre l'acidité des produits et ses effets",
    content: `<h3>Le pH en une phrase</h3>
<p>Le pH est une échelle qui mesure si une solution aqueuse est <strong>acide</strong>, <strong>neutre</strong> ou <strong>alcaline</strong> (on dit aussi basique). Elle va de 0 à 14 : en dessous de 7, la solution est acide ; à 7, elle est neutre (l'eau pure) ; au-dessus de 7, elle est alcaline. L'échelle n'est pas linéaire : chaque point d'écart correspond à une acidité ou une alcalinité dix fois plus forte. Un produit à pH 2 est donc beaucoup plus acide qu'un produit à pH 4, et pas seulement « un peu plus ».</p>
<h3>Repères d'échelle utiles en coiffure</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Zone de pH</th><th>Exemples de produits (ordre de grandeur)</th><th>Effet général sur le cheveu</th></tr>
<tr><td>Très acide</td><td>Certains produits de lissage acides, dont ceux à base d'acide glyoxylique</td><td>Resserre la cuticule, agit sur les liaisons salines ; peut irriter fortement la peau et les yeux ; sensibilise la fibre si mal utilisé</td></tr>
<tr><td>Légèrement acide</td><td>Après-shampoings, masques, soins acides, rinçages « acides »</td><td>Zone de confort de la fibre et de la surface du cuir chevelu ; cuticule fermée, cheveu brillant et doux</td></tr>
<tr><td>Neutre</td><td>Eau pure</td><td>L'eau du robinet peut être légèrement alcaline ou acide selon les régions, et calcaire</td></tr>
<tr><td>Légèrement à moyennement alcalin</td><td>Beaucoup de colorations d'oxydation, certains shampoings techniques</td><td>Ouvre la cuticule pour faire pénétrer les pigments ou les actifs ; gonflement de la fibre</td></tr>
<tr><td>Très alcalin</td><td>Décolorants, défrisants à base d'hydroxydes</td><td>Gonflement important, attaque des liaisons disulfures (défrisants) ; risque élevé de brûlure chimique et de casse</td></tr>
</table>
<p>Ces repères sont des ordres de grandeur pour comprendre les familles de produits : le pH réel d'un produit donné se lit sur sa fiche technique ou sa fiche de données de sécurité, quand le fabricant l'indique.</p>
<h3>Le pH naturel du cheveu et du cuir chevelu</h3>
<p>La surface du cheveu et du cuir chevelu est <strong>légèrement acide</strong> (on cite souvent une zone d'environ 4,5 à 5,5). Dans cette zone, la cuticule est fermée, les liaisons salines sont stables, et le film hydrolipidique du cuir chevelu joue son rôle de protection. Tout produit qui s'éloigne fortement de cette zone, d'un côté ou de l'autre, modifie la fibre : c'est voulu en technique (coloration, décoloration, lissage), mais cela demande ensuite de <strong>revenir</strong> vers la zone de confort par le rinçage, le shampoing et le soin adaptés.</p>
<h3>Ce que le pH change concrètement pendant un lissage</h3>
<ul>
<li><strong>Sur la fibre</strong> : un produit très acide resserre fortement la cuticule et modifie les liaisons salines ; associé à la chaleur, il participe à l'effet lissant. Sur un cheveu déjà sensibilisé (décoloré, très poreux), il peut accentuer la fragilité, d'où l'importance du test de mèche.</li>
<li><strong>Sur le cuir chevelu</strong> : un produit très acide ou très alcalin au contact de la peau provoque picotements, rougeurs, voire brûlures chimiques. C'est l'une des raisons de la règle d'application à distance de la racine et de la protection de la ligne frontale, des oreilles et de la nuque.</li>
<li><strong>Sur les yeux</strong> : une projection d'un produit à pH extrême est une urgence. Rinçage immédiat et abondant à l'eau, et conduite à tenir de la notice ou de la fiche de sécurité (rubrique premiers secours). Les lunettes de protection de la coiffeuse et la protection des yeux de la cliente (serviette, position de la tête au bac) prennent ici tout leur sens.</li>
<li><strong>Sur la couleur</strong> : un passage d'un produit acide puis d'un fer chaud peut modifier légèrement le reflet d'une coloration récente, en particulier sur cheveux poreux. C'est un point à annoncer à Clémence (fictive) et à vérifier dans la notice.</li>
</ul>
<h3>L'enchaînement des prestations et le pH</h3>
<p>Le pH explique aussi pourquoi l'ordre et le délai entre une coloration, une décoloration et un lissage ne sont pas indifférents. Une coloration d'oxydation ouvre la cuticule (milieu alcalin) ; un lissage acide la referme ; un décolorant l'ouvre fortement et fragilise la fibre. Enchaîner sans réfléchir, c'est soumettre la fibre à des allers-retours de pH et de chaleur qu'elle supporte mal. Les fabricants donnent en général dans leurs notices les compatibilités et l'ordre recommandé (par exemple, coloration avant ou après le lissage, délai à respecter) : <strong>c'est la notice du produit choisi qui fixe la règle</strong>, et non une habitude de salon. En l'absence d'information claire, on fait un test de mèche et on espace les prestations.</p>
<h3>Mesurer le pH : utile ou non en salon</h3>
<p>Des bandelettes indicatrices de pH existent et permettent de vérifier grossièrement l'acidité d'un produit dilué ou d'une eau de rinçage. Elles sont utiles en formation pour comprendre, et pour comparer deux produits. En salon, l'essentiel est de <strong>connaître la famille de pH du produit</strong> (indiquée par le fabricant) et d'en tirer les bonnes précautions. On ne cherche pas à « corriger » soi-même le pH d'un produit en y ajoutant autre chose : un produit cosmétique s'utilise tel que le fabricant l'a formulé, sans mélange improvisé.</p>
<h3>Exercice rapide : classer et justifier</h3>
<p>En binôme, classez du plus acide au plus alcalin les produits suivants, à partir des fiches techniques remises par la formatrice : un shampoing clarifiant, un produit de lissage acide, un masque de fin de protocole, un décolorant, une coloration d'oxydation. Pour chacun, notez en une ligne l'effet attendu sur la cuticule et une précaution pour le cuir chevelu. Corrigé attendu (ordre général, à confirmer sur les fiches) : produit de lissage acide, puis masque, puis shampoing clarifiant (souvent proche de la neutralité ou légèrement alcalin), puis coloration d'oxydation, puis décolorant. Précautions : distance à la racine et protection de la peau pour les produits aux extrêmes ; rinçage soigneux ; soin acide de fin de protocole pour refermer la cuticule.</p>
<h3>Application : Clémence et sa coloration</h3>
<p>Clémence (fictive) se fait colorer tous les deux mois et souhaite le lissage la même semaine que sa prochaine couleur. Nadia lit la notice du produit qu'elle a choisi : le fabricant indique un ordre recommandé et un délai entre coloration et lissage. Nadia propose donc à Clémence un calendrier conforme à la notice, prévient qu'un léger changement de reflet est possible sur les longueurs plus poreuses et prévoit un test de mèche sur une zone discrète. Elle note dans la fiche cliente la date de la dernière coloration, la marque si Clémence la connaît, et le délai retenu.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>pH inférieur à 7 : acide ; 7 : neutre ; supérieur à 7 : alcalin ; chaque point vaut un facteur dix.</li>
<li>Cheveu et cuir chevelu sont légèrement acides ; on revient toujours vers cette zone de confort après une technique.</li>
<li>Les produits aux extrêmes de pH irritent la peau et les yeux : distance à la racine, protections, rinçage immédiat en cas de projection.</li>
<li>Coloration, décoloration et lissage s'enchaînent selon l'ordre et les délais fixés par la notice du fabricant ; en cas de doute, test de mèche et espacement.</li>
<li>On n'improvise jamais de mélange pour modifier un produit.</li>
</ul></div>`,
  },
];
