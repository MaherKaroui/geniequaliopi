import type { CourseChapter } from "../courseContent";

/** Support de cours RS7650 – 21 h (FORMA-SOUM) — chapitre 3, sections 3.1 à 3.4. */
export const SECTIONS_3_A: CourseChapter["sections"] = [
  {
    title: "3.1 – Objectifs du module et place du rehaussement dans la certification",
    content: `<h3>Ce que vous saurez faire à la fin de cette demi-journée</h3>
<p>Le Module 3 se déroule le matin du jour 2, de 9h00 à 12h30 (3 h 30), en présentiel dans les locaux de FORMA-SOUM. Il est entièrement consacré à la compétence <strong>C5 du référentiel RS7650 : « Effectuer un rehaussement de cils sécurisé et adapté »</strong>. La formation y associe la teinture de cils, prestation presque toujours proposée en complément du rehaussement en cabine. Le module se termine par un <strong>cas pratique intermédiaire écrit</strong>, réalisé individuellement, qui permet de vérifier que le raisonnement est acquis avant de passer à la pose d'extensions (Module 4).</p>
<p>À l'issue du module, vous serez capable de :</p>
<ol>
<li>expliquer en termes simples, à une cliente comme à un jury, ce qui se passe dans le cil pendant un rehaussement (rupture puis reconstruction des ponts disulfure de la kératine) ;</li>
<li>justifier un temps de pose à partir de l'observation du cil (finesse, porosité, résistance, historique de prestations) et de la notice du fabricant, sans jamais inventer une valeur ;</li>
<li>choisir une taille de pad adaptée à la longueur des cils et à la courbure recherchée ;</li>
<li>repérer les contre-indications propres au rehaussement et à la teinture, et décider d'un report ou d'un refus ;</li>
<li>réaliser le protocole complet du rehaussement, étape par étape, en respectant les règles d'hygiène vues au Module 1 ;</li>
<li>réaliser une teinture de cils après test préalable, en choisissant une nuance cohérente avec la carnation et la demande ;</li>
<li>réagir correctement en cas d'incident (produit dans l'œil, irritation, cils cassés) ;</li>
<li>tracer la prestation : produits utilisés, numéros de lot, temps réels, observations, conseils remis.</li>
</ol>
<h3>Le lien avec les épreuves de certification</h3>
<p>Le référentiel de certification prévoit une <strong>mise en situation professionnelle de rehaussement de cils complet, d'une durée de 1 h 30, réalisée sur modèle</strong>, évaluée par un jury d'au moins trois personnes, ainsi qu'une <strong>évaluation écrite</strong> portant sur les protocoles d'hygiène et les techniques. Les épreuves sont organisées selon le référentiel du certificateur (EYES PERFECT PARIS). Ce module vous prépare donc à deux choses : produire un résultat propre en temps limité, et savoir expliquer chacun de vos choix.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Ce que le jury observe pendant la mise en situation</th><th>Ce que vous devez pouvoir justifier</th></tr>
<tr><td>Entretien préalable, recherche des contre-indications, vérification du test préalable</td><td>Pourquoi la prestation peut (ou ne peut pas) avoir lieu aujourd'hui</td></tr>
<tr><td>Préparation du poste, hygiène des mains, matériel désinfecté, consommables à usage unique</td><td>Le lien entre chaque geste et le risque sanitaire évité</td></tr>
<tr><td>Choix de la taille du pad et positionnement des cils</td><td>La relation entre longueur des cils, taille du pad et courbure obtenue</td></tr>
<tr><td>Application des lotions, respect de la zone d'application, gestion du temps</td><td>Le rôle chimique de chaque lotion et l'origine du temps choisi (notice + état du cil)</td></tr>
<tr><td>Résultat : courbure régulière, symétrie des deux yeux, absence de cils frisés ou croisés</td><td>Les corrections possibles en cas d'écart</td></tr>
<tr><td>Conseils post-prestation et traçabilité</td><td>Le contenu de la fiche cliente et des conseils écrits</td></tr>
</table>
<h3>Le fil rouge du module</h3>
<p>Nous retrouvons Inès, praticienne en esthétique qui ouvre « L'Atelier Prunelle », une cabine dédiée au regard à Issy-les-Moulineaux. <em>Les personnages et le lieu sont fictifs.</em> Deux clientes nous accompagnent plus particulièrement ce matin :</p>
<ul>
<li><strong>Camille, 27 ans</strong>, porte des lentilles de contact, a les yeux sensibles, des cils droits et clairs. Elle demande un rehaussement et une teinture. Un test préalable est indispensable.</li>
<li><strong>Mme Duval, 68 ans</strong>, est malentendante ; ses cils sont fragilisés par l'âge. Elle a vu une photo de rehaussement chez une amie et souhaite « la même chose ». La communication devra être adaptée et la décision prudente : rehaussement doux ou aucune prestation.</li>
</ul>
<p>Nous évoquerons aussi Nora, Sophie et Léa lorsque leur situation éclaire un point technique.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Le Module 3 correspond à la compétence C5 du RS7650 : rehaussement sécurisé et adapté, complété par la teinture.</li>
<li>L'épreuve de certification correspondante est une mise en situation de rehaussement complet de 1 h 30 sur modèle, devant un jury d'au moins trois personnes.</li>
<li>Chaque geste doit pouvoir être expliqué : le jury évalue le raisonnement autant que le résultat.</li>
<li>Le module se termine par un cas pratique intermédiaire écrit.</li>
</ul></div>`,
  },
  {
    title: "3.2 – Le principe chimique du rehaussement : la kératine et ses liaisons",
    content: `<h3>Pourquoi parler de chimie à une praticienne ?</h3>
<p>Un rehaussement n'est pas un simple « recourbage ». Le recourbe-cils mécanique donne une courbure qui disparaît en quelques heures ; le rehaussement, lui, modifie la forme du cil pour plusieurs semaines. Cette différence tient à une transformation chimique de la kératine. Comprendre ce mécanisme permet de choisir un temps de pose, d'anticiper les risques de casse et d'expliquer à la cliente pourquoi le résultat n'est pas définitif.</p>
<h3>La structure du cil</h3>
<p>Le cil est un poil court, implanté dans un follicule situé au bord libre de la paupière. Sa tige, la partie visible, est constituée de cellules mortes kératinisées. On y distingue, de l'extérieur vers l'intérieur :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Couche</th><th>Description</th><th>Intérêt pour le rehaussement et la teinture</th></tr>
<tr><td><strong>Cuticule</strong></td><td>Écailles plates qui se chevauchent comme des tuiles, de la racine vers la pointe</td><td>Barrière qui ralentit la pénétration des produits ; une cuticule abîmée laisse entrer les lotions plus vite, d'où un risque de surtraitement</td></tr>
<tr><td><strong>Cortex</strong></td><td>Faisceaux de fibres de kératine, contenant les pigments (mélanines)</td><td>Siège de la transformation : c'est là que les liaisons sont rompues puis reconstruites ; c'est aussi là que se fixe la couleur de la teinture</td></tr>
<tr><td><strong>Moelle</strong></td><td>Zone centrale, souvent absente ou discontinue dans les poils fins comme les cils</td><td>Peu d'importance pratique pour la prestation</td></tr>
</table>
<p>Rappel du Module 2 : un cil vit selon un cycle pilaire (phase de croissance anagène d'environ 30 à 45 jours, phase de transition catagène d'environ 2 à 3 semaines, phase de repos télogène d'environ 3 à 4 mois, ces durées variant selon les sources). On compte environ 80 à 150 cils supérieurs par œil, tous à des stades différents. Le rehaussement ne touche que la tige existante : les cils qui poussent ensuite sont droits. C'est la raison principale pour laquelle l'effet s'estompe progressivement en quelques semaines.</p>
<h3>Les liaisons qui donnent sa forme au cil</h3>
<p>La kératine est une protéine riche en un acide aminé soufré, la <strong>cystéine</strong>. Les chaînes de kératine sont reliées entre elles par plusieurs types de liaisons :</p>
<ul>
<li><strong>Les liaisons hydrogène</strong> : nombreuses mais faibles. L'eau et la chaleur les rompent ; elles se reforment au séchage. C'est le principe du recourbe-cils ou du brushing : une forme temporaire, qui ne résiste pas à l'humidité.</li>
<li><strong>Les liaisons salines (ioniques)</strong> : sensibles au pH. Un milieu alcalin ou acide les modifie temporairement.</li>
<li><strong>Les ponts disulfure</strong> : liaisons covalentes entre deux atomes de soufre appartenant à deux cystéines (on parle alors de cystine). Ce sont les plus solides. Ils fixent la forme « durable » du cil. Pour modifier la forme d'un cil pendant plusieurs semaines, il faut les rompre puis les reconstruire.</li>
</ul>
<h3>Étape 1 : la réduction (lotion 1)</h3>
<p>La lotion 1, souvent appelée « lotion de rehaussement », « lotion permanente » ou « étape 1 », contient un <strong>agent réducteur</strong>. Les deux familles les plus courantes sont :</p>
<ul>
<li>les <strong>thioglycolates</strong> (sels de l'acide thioglycolique, par exemple thioglycolate d'ammonium) ;</li>
<li>la <strong>cystéamine</strong> (ou ses sels), souvent présentée comme une alternative à l'odeur moins marquée.</li>
</ul>
<p>Le réducteur apporte des atomes d'hydrogène qui « coupent » les ponts disulfure : chaque cystine redevient deux cystéines libres. La kératine devient plus malléable. Comme le cil a été préalablement collé sur le pad selon la courbure voulue, les chaînes de kératine se réorganisent dans cette nouvelle position. Le milieu, en général alcalin, fait gonfler la cuticule et facilite la pénétration du produit vers le cortex.</p>
<p>Ces substances font partie des ingrédients dont l'usage est <strong>restreint par les annexes du règlement (CE) n° 1223/2009</strong> relatif aux produits cosmétiques : la concentration, le pH, les conditions d'emploi et les avertissements sont encadrés, et certains produits sont réservés à l'<strong>usage professionnel</strong>. Vous n'avez pas à retenir de chiffres : la règle est de lire l'étiquetage et la notice du produit que vous utilisez, qui reprennent ces conditions. Ne transvasez jamais une lotion dans un autre contenant et ne mélangez jamais deux marques.</p>
<h3>Étape 2 : la neutralisation ou fixation (lotion 2)</h3>
<p>La lotion 2, dite « fixatrice », « neutralisante » ou « étape 2 », contient un <strong>agent oxydant</strong> (selon les gammes, par exemple du peroxyde d'hydrogène ou un bromate). L'oxydation retire les atomes d'hydrogène apportés à l'étape 1 : les cystéines se rassemblent à nouveau deux à deux et <strong>reforment des ponts disulfure, mais dans la nouvelle position</strong> imposée par le pad. La courbure est alors fixée. Le milieu revient vers un pH proche de celui du cil, la cuticule se resserre.</p>
<p>Si la lotion 2 est oubliée, mal répartie ou rincée trop tôt, une partie des ponts ne se reforme pas : le cil reste fragilisé, la courbure tient mal et peut s'effondrer en quelques jours. Si elle est laissée beaucoup trop longtemps, elle peut à son tour dessécher le cil.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Étape</th><th>Nature du produit</th><th>Action sur la kératine</th><th>Ce que l'on observe</th></tr>
<tr><td>Préparation</td><td>Dégraissant adapté à la zone oculaire</td><td>Élimine sébum, maquillage, résidus de soin qui feraient barrière</td><td>Cils propres, secs, séparés</td></tr>
<tr><td>Lotion 1</td><td>Réducteur (thioglycolate ou cystéamine)</td><td>Rupture des ponts disulfure, cil malléable</td><td>Aucun changement visible : la transformation est interne</td></tr>
<tr><td>Lotion 2</td><td>Oxydant</td><td>Reconstruction des ponts disulfure dans la nouvelle position</td><td>Courbure fixée après retrait du pad</td></tr>
<tr><td>Soin final</td><td>Soin nourrissant (huiles, kératine, selon gamme)</td><td>Gaine et assouplit la cuticule</td><td>Cils brillants, souples, séparés</td></tr>
</table>
<h3>Une comparaison utile pour expliquer la prestation</h3>
<p>Pour la cliente, une image simple fonctionne bien : « Votre cil est comme une échelle de corde dont les barreaux sont solides. La première lotion détache une partie des barreaux, on enroule l'échelle autour du petit coussin de silicone, puis la deuxième lotion rattache les barreaux dans cette nouvelle position. » Cette image fait comprendre qu'un excès de temps ou de produit peut abîmer l'échelle, et qu'il ne faut pas répéter la prestation trop souvent.</p>
<h3>Rehaussement et « lash lift », « permanente de cils » : de quoi parle-t-on ?</h3>
<p>Les termes « rehaussement », « lash lift » et « permanente de cils » sont employés de façon presque interchangeable dans les cabines. Historiquement, la permanente utilisait des bigoudis cylindriques donnant une boucle marquée, alors que le rehaussement utilise des pads en silicone qui redressent le cil depuis la racine, avec une courbure plus naturelle. La chimie est identique ; c'est l'outil de mise en forme qui change.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>La forme durable du cil dépend des ponts disulfure de la kératine.</li>
<li>Lotion 1 = réducteur (thioglycolate ou cystéamine) : rupture des ponts, le cil devient malléable sur le pad.</li>
<li>Lotion 2 = oxydant : reconstruction des ponts dans la nouvelle position, la courbure est fixée.</li>
<li>Ces substances sont restreintes par les annexes du règlement (CE) n° 1223/2009 : on applique l'étiquetage et la notice, sans improviser.</li>
<li>Seule la tige existante est transformée : les nouveaux cils repoussent droits, l'effet s'estompe en quelques semaines.</li>
</ul></div>`,
  },
  {
    title: "3.3 – Analyser le cil pour adapter le temps de pose et la courbure",
    content: `<h3>Pourquoi le temps de pose n'est jamais le même</h3>
<p>Le temps de pose est la variable la plus importante du rehaussement. Trop court, la courbure ne tient pas : les ponts disulfure n'ont pas été suffisamment rompus et le cil revient vers sa forme d'origine. Trop long, le cil est surtraité : il devient sec, poreux, cassant, et peut friser. Or deux clientes n'ont pas le même cil. La vitesse à laquelle la lotion 1 pénètre et agit dépend de plusieurs facteurs.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Facteur observé</th><th>Effet sur l'action de la lotion</th><th>Tendance pour le temps de pose (toujours dans la fourchette de la notice)</th></tr>
<tr><td>Cils fins, clairs, souples</td><td>Peu de couches de cuticule, pénétration rapide</td><td>Bas de fourchette</td></tr>
<tr><td>Cils sensibilisés : rehaussements répétés, teintures fréquentes, dépose récente d'extensions, recourbe-cils chauffant quotidien</td><td>Cuticule ouverte, cortex déjà fragilisé</td><td>Bas de fourchette, voire report de la prestation</td></tr>
<tr><td>Cils fragilisés par l'âge, clairsemés</td><td>Tige plus fine et plus fragile</td><td>Bas de fourchette, pad plus grand pour un effet doux, ou abstention</td></tr>
<tr><td>Cils de diamètre moyen, en bon état</td><td>Pénétration normale</td><td>Milieu de fourchette</td></tr>
<tr><td>Cils épais, foncés, raides, « résistants »</td><td>Cuticule serrée, nombreuses couches</td><td>Haut de fourchette</td></tr>
<tr><td>Cils très droits ou tournés vers le bas</td><td>Besoin d'une transformation plus marquée</td><td>Ne justifie pas à lui seul un temps plus long : on agit d'abord sur la taille du pad</td></tr>
</table>
<p>Deux remarques importantes. D'abord, ces tendances s'appliquent <strong>à l'intérieur de la fourchette indiquée par le fabricant</strong> : on ne dépasse jamais le temps maximum de la notice pour « rattraper » des cils résistants. Ensuite, la température de la pièce et la quantité de produit appliquée influencent aussi l'action ; une cabine très chaude accélère la réaction. Certaines gammes recommandent de couvrir la zone d'un film protecteur pour maintenir la chaleur et l'humidité : appliquez cette consigne uniquement si votre notice la prévoit.</p>
<h3>L'observation en pratique : la grille d'Inès</h3>
<p>Avant chaque rehaussement, Inès note sur la fiche cliente une rapide analyse des cils, en lumière naturelle ou sous une lampe loupe :</p>
<ol>
<li><strong>Longueur</strong> des cils au centre de l'œil (courts, moyens, longs) ; elle conditionne la taille du pad.</li>
<li><strong>Diamètre</strong> (fins, moyens, épais) et <strong>couleur</strong> (clairs, moyens, foncés).</li>
<li><strong>Direction naturelle</strong> (droits, tombants, déjà légèrement courbés, cils croisés ou en épis).</li>
<li><strong>Densité</strong> (clairsemés, normaux, denses) et régularité de la ligne.</li>
<li><strong>Historique</strong> : dernier rehaussement, dernière teinture, extensions portées et date de dépose, usage d'un sérum de croissance, recourbe-cils.</li>
<li><strong>État</strong> : souplesse, sécheresse, pointes abîmées, cils cassés, zones dégarnies.</li>
<li><strong>Forme de la paupière</strong> : paupière mobile visible ou non, paupière tombante, œil enfoncé ou proéminent ; elle conditionne la courbure qui sera visible les yeux ouverts.</li>
</ol>
<h3>Taille du pad et courbure</h3>
<p>Les pads (ou « boucliers ») sont des coussinets en silicone de forme incurvée, vendus par paires et en plusieurs tailles. Les fabricants les désignent par des lettres (S, M, L, XL…) ou des numéros ; les correspondances diffèrent d'une marque à l'autre. Le principe est toujours le même :</p>
<ul>
<li><strong>Plus le pad est petit</strong> par rapport à la longueur du cil, plus le cil s'enroule : la courbure est plus marquée, l'effet plus « ouvert ». Si le pad est trop petit, la pointe du cil dépasse et se replie : c'est l'origine des <strong>cils frisés</strong> en crochet.</li>
<li><strong>Plus le pad est grand</strong>, plus le cil est simplement redressé : effet naturel, « lifté ». Si le pad est trop grand pour des cils courts, la courbure obtenue est faible et la cliente peut être déçue.</li>
</ul>
<p>La règle pratique la plus courante : une fois le cil posé contre le pad, <strong>la pointe doit arriver à peu près sur le haut du pad sans le dépasser</strong>. On peut aussi choisir deux tailles différentes pour l'intérieur et l'extérieur de l'œil chez une cliente dont les cils extérieurs sont nettement plus longs, à condition que la transition reste régulière.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Situation</th><th>Choix du pad</th><th>Résultat attendu</th></tr>
<tr><td>Cils courts (souvent moins de 7 à 8 mm au centre)</td><td>Petit pad</td><td>Courbure visible malgré la faible longueur</td></tr>
<tr><td>Cils moyens</td><td>Pad moyen</td><td>Effet ouvert et naturel</td></tr>
<tr><td>Cils longs</td><td>Grand pad, ou très grand</td><td>Cils redressés sans boucle excessive</td></tr>
<tr><td>Paupière tombante (Nora, par exemple, si elle demandait un rehaussement)</td><td>Pad un peu plus petit que la longueur ne l'indiquerait, pour que la courbure dépasse le pli de la paupière</td><td>Cils visibles les yeux ouverts</td></tr>
<tr><td>Cils fragilisés (Mme Duval)</td><td>Pad plutôt grand, effet doux</td><td>Redressement léger, moindre contrainte mécanique</td></tr>
</table>
<h3>Mesurer plutôt que deviner</h3>
<p>Inès garde dans son tiroir une réglette souple à usage personnel, nettoyée et désinfectée entre deux clientes, pour mesurer la longueur au centre de l'œil. Elle note la mesure et la taille de pad choisie. Lors de la retouche suivante, elle pourra comparer le résultat obtenu et ajuster. Cette habitude lui sert aussi pour la pose d'extensions (Module 4), où la longueur du cil naturel conditionne la longueur maximale de l'extension.</p>
<h3>Quand le temps de pose doit être réduit au minimum ou la prestation reportée</h3>
<ul>
<li>Rehaussement précédent encore visible : la tige déjà traitée serait surtraitée. On attend la repousse, en général plusieurs semaines ; beaucoup de notices et de praticiennes conseillent un délai de l'ordre de 6 à 8 semaines entre deux rehaussements, à confirmer avec votre gamme.</li>
<li>Dépose d'extensions récente : la colle et les dissolvants ont pu dessécher la tige ; on laisse les cils récupérer.</li>
<li>Cils cassés, clairsemés par endroits, pointes très abîmées : un rehaussement accentuerait les irrégularités.</li>
<li>Cliente qui utilise un sérum de croissance : les cils peuvent être plus longs mais aussi plus fins ; on observe avec attention et on adapte la taille de pad.</li>
</ul>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Le temps de pose se choisit à l'intérieur de la fourchette de la notice, en fonction de l'état du cil : fin ou abîmé = bas de fourchette, épais et résistant = haut de fourchette.</li>
<li>On ne dépasse jamais le temps maximum indiqué par le fabricant.</li>
<li>La taille du pad règle la courbure : petit pad = courbure marquée, grand pad = effet naturel.</li>
<li>La pointe du cil ne doit pas dépasser le haut du pad, sinon elle frise.</li>
<li>L'analyse (longueur, diamètre, direction, densité, historique, état, paupière) est notée sur la fiche cliente.</li>
</ul></div>`,
  },
  {
    title: "3.4 – Matériel et produits du rehaussement et de la teinture",
    content: `<h3>Organiser le poste avant l'arrivée de la cliente</h3>
<p>Comme vu au Module 1, le poste est préparé à l'avance : surface nettoyée puis désinfectée avec un produit conforme aux normes d'efficacité (par exemple EN 13727 pour l'activité bactéricide, EN 13624 levuricide, EN 14476 virucide), lit ou fauteuil recouvert d'un drap ou d'une protection à usage unique, éclairage orienté, poubelle à pédale à portée de main. Le matériel est disposé sur un plateau propre, dans l'ordre d'utilisation, de façon à ne jamais quitter la cliente des yeux pendant les temps de pose.</p>
<h3>Le matériel réutilisable</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Matériel</th><th>Usage</th><th>Entretien</th></tr>
<tr><td><strong>Outil de positionnement</strong> (« lash lift tool », séparateur en Y, peigne fin à pointe)</td><td>Soulever, séparer et plaquer les cils un à un sur le pad</td><td>Nettoyage puis désinfection après chaque cliente, selon le protocole du Module 1</td></tr>
<tr><td><strong>Pince</strong> à bouts fins</td><td>Retirer un cil mal placé, manipuler un patch</td><td>Nettoyage, désinfection, stérilisation possible selon le matériel du salon</td></tr>
<tr><td><strong>Ciseaux</strong> à bouts ronds</td><td>Ajuster un patch ou un ruban</td><td>Nettoyage, désinfection</td></tr>
<tr><td><strong>Lampe loupe</strong> ou lampe d'appoint</td><td>Visualiser la ligne de cils</td><td>Nettoyage des surfaces de contact</td></tr>
<tr><td><strong>Minuteur</strong> (dédié, pas le téléphone personnel)</td><td>Chronométrer chaque étape pour chaque œil</td><td>Nettoyage des surfaces</td></tr>
<tr><td><strong>Coupelles</strong> en verre ou inox, si l'on ne travaille pas sur palette jetable</td><td>Recevoir une goutte de produit</td><td>Nettoyage, désinfection, séchage</td></tr>
<tr><td><strong>Pads en silicone</strong></td><td>Support de la courbure</td><td>Selon le fabricant : certains sont réutilisables après nettoyage et désinfection, d'autres sont à usage unique. Suivre la notice ; en cas de doute, usage unique</td></tr>
</table>
<h3>Les consommables à usage unique</h3>
<ul>
<li>Micro-brossettes (microbrush) et cotons-tiges fins pour appliquer les lotions et nettoyer ;</li>
<li>Goupillons (brossettes de mascara jetables) pour peigner ;</li>
<li>Patchs de protection sous l'œil (hydrogel ou papier) ou ruban adapté à la peau sensible ; vérifier l'absence de latex si la cliente a une allergie connue ;</li>
<li>Palette ou feuille plastique jetable pour déposer les gouttes de produit ;</li>
<li>Compresses non tissées, disques de coton ;</li>
<li>Gants à usage unique (nitrile de préférence) pour manipuler les lotions et la teinture ;</li>
<li>Film protecteur, si la notice le prévoit ;</li>
<li>Bandeau ou charlotte pour dégager le front.</li>
</ul>
<h3>Les produits</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Produit</th><th>Rôle</th><th>Points de vigilance</th></tr>
<tr><td><strong>Dégraissant / nettoyant oculaire</strong></td><td>Retirer sébum, maquillage et résidus pour permettre l'adhérence et l'action des lotions</td><td>Formule adaptée au contour de l'œil, sans huile ; laisser sécher complètement</td></tr>
<tr><td><strong>Colle ou baume de maintien</strong> (« glue », « balm »)</td><td>Fixer le pad sur la paupière puis maintenir les cils plaqués sur le pad</td><td>Produit spécifique au rehaussement, différent de la colle cyanoacrylate des extensions ; ne jamais utiliser une colle d'extensions pour cette étape ; quantité minime</td></tr>
<tr><td><strong>Lotion 1</strong> (réductrice)</td><td>Rupture des ponts disulfure</td><td>Usage professionnel, application en zone limitée (voir protocole), temps selon notice, flacon refermé aussitôt</td></tr>
<tr><td><strong>Lotion 2</strong> (fixatrice, oxydante)</td><td>Reconstruction des ponts disulfure</td><td>Même zone d'application que la lotion 1, temps selon notice</td></tr>
<tr><td><strong>Soin nourrissant</strong> (étape 3 de certaines gammes)</td><td>Restaurer souplesse et brillance</td><td>Peut aussi servir à décoller les cils du pad</td></tr>
<tr><td><strong>Teinture de cils</strong> et son <strong>révélateur</strong> (ou oxydant)</td><td>Colorer les cils</td><td>Colorants autorisés pour les cils, usage professionnel, test préalable selon la notice ; mélange préparé juste avant usage</td></tr>
<tr><td><strong>Détachant / démaquillant</strong> pour teinture</td><td>Retirer les taches de colorant sur la peau</td><td>Adapté au contour de l'œil</td></tr>
<tr><td><strong>Sérum physiologique</strong> en unidoses et <strong>flacon de lavage oculaire</strong></td><td>Rinçage de sécurité en cas de projection</td><td>Toujours à portée de main, dates vérifiées</td></tr>
</table>
<h3>Lire l'étiquette : ce que vous devez y trouver</h3>
<p>Le règlement (CE) n° 1223/2009 impose, à son article 19, des mentions d'étiquetage. Pour un produit professionnel de rehaussement ou de teinture, vérifiez avant achat et à chaque ouverture :</p>
<ul>
<li>le nom et l'adresse de la <strong>personne responsable</strong> établie dans l'Union européenne ;</li>
<li>le <strong>numéro de lot</strong> de fabrication (indispensable pour la traçabilité, voir section 3.10) ;</li>
<li>la <strong>liste des ingrédients</strong> ;</li>
<li>la <strong>date de durabilité minimale</strong> ou, pour les produits qui se conservent plus de 30 mois, la <strong>période après ouverture</strong> (PAO, pictogramme du pot ouvert avec un nombre de mois) ;</li>
<li>les <strong>précautions particulières d'emploi</strong> : mentions « usage professionnel », avertissements liés aux ingrédients restreints, conduite à tenir en cas de contact avec les yeux, nécessité d'un test préalable pour la teinture.</li>
</ul>
<p>Pour les produits qui relèvent aussi du règlement (CE) n° 1272/2008 dit CLP (certains révélateurs ou lotions), l'emballage professionnel ou la fiche de données de sécurité (FDS) indique les pictogrammes et mentions de danger (par exemple une irritation oculaire, H319, selon la FDS du produit concerné). Demandez la FDS à votre fournisseur et conservez-la au salon : elle précise aussi les conditions de stockage et les premiers secours.</p>
<h3>Stockage et ouverture</h3>
<ul>
<li>Stocker les lotions à l'abri de la chaleur et de la lumière, bouchons bien fermés : un réducteur qui s'oxyde à l'air perd son efficacité, ce qui conduit à des résultats irréguliers.</li>
<li>Noter la <strong>date d'ouverture</strong> au marqueur sur chaque flacon et respecter la PAO.</li>
<li>Beaucoup de gammes proposent des <strong>sachets unidoses</strong> : une dose pour une cliente, ce qui limite l'oxydation et simplifie la traçabilité.</li>
<li>Ne jamais tremper une brossette utilisée dans le flacon : déposer une goutte sur la palette.</li>
</ul>
<h3>Le kit d'Inès pour un rehaussement-teinture</h3>
<p>Pour gagner du temps et ne rien oublier, Inès prépare un plateau type : pads de trois tailles, baume de maintien, lotions 1 et 2 en unidoses, soin nourrissant, teinture noire et brun foncé, révélateur, palette jetable, dix micro-brossettes, quatre cotons-tiges, deux goupillons, patchs hydrogel, compresses, gants, minuteur, outil en Y et pince désinfectés, sérum physiologique. Sur la fiche, elle a déjà préparé l'emplacement pour reporter les numéros de lot.</p>
<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Matériel réutilisable nettoyé puis désinfecté entre chaque cliente ; consommables à usage unique.</li>
<li>Le baume ou la colle de rehaussement est un produit spécifique : jamais de colle d'extensions sur la paupière pour fixer un pad.</li>
<li>Étiquette (art. 19 du règlement 1223/2009) : personne responsable, numéro de lot, ingrédients, date de durabilité ou PAO, précautions d'emploi.</li>
<li>FDS disponible au salon ; sérum physiologique toujours à portée de main.</li>
<li>Date d'ouverture notée sur chaque flacon ; unidoses à privilégier.</li>
</ul></div>`,
  },
];
