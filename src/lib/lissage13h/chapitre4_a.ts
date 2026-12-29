import type { CourseChapter } from "../courseContent";

/** Chapitre 4 (Module 4 – C4), partie A : finitions, présentation du résultat, conseils d'entretien à domicile. */
export const SECTIONS_4_A: CourseChapter["sections"] = [
  {
    title: "4.1 – Les finitions : contrôler, ajuster et présenter le résultat",
    content: `<h3>Où se situe le module 4 dans la formation</h3>
<p>Le module 4 se déroule le deuxième jour, de 13h30 à 16h30 (3 h). Il vient après le module 3, au cours duquel chaque stagiaire a réalisé le protocole complet du lissage brésilien sur modèle : shampoing clarifiant, séparation, application mèche par mèche, temps de pose, séchage, passage du fer par fines mèches, puis rinçage et masque lorsque le produit le prévoit. Le module 4 ferme la boucle : il porte sur tout ce qui se passe <strong>après</strong> le dernier passage du fer et qui fait la différence entre une prestation réussie techniquement et une cliente satisfaite, fidèle et en sécurité. Il correspond à la compétence <strong>C4</strong> : conseiller la cliente sur l'entretien, assurer le suivi, la traçabilité et gérer un incident.</p>
<p>Fil rouge (personnages et lieu fictifs) : Nadia est coiffeuse indépendante. Elle loue un fauteuil au salon « Maison Kalia », à Évry-Courcouronnes, et souhaite ajouter le lissage brésilien à sa carte. Au fil du chapitre, nous la suivons avec plusieurs clientes : Inès (cheveux longs ondulés, méchés), Fatou (cheveux crépus, densité forte), Clara (cheveux fins, blonds, décolorés), Yasmine (cheveux frisés, nageuse) et Sarah (cheveux épais, attache souvent ses cheveux pour travailler).</p>

<h3>Ce que l'on appelle « finitions » après un lissage brésilien</h3>
<p>Selon les produits, la prestation se termine de deux façons différentes, et la notice du fabricant décide laquelle s'applique :</p>
<ul>
<li><strong>Produit sans rinçage en salon</strong> : après le passage du fer, la cliente repart sans que ses cheveux soient lavés. Les finitions consistent alors à refroidir la chevelure, à la discipliner au peigne et à la brosse, sans eau et sans produit coiffant ajouté, puis à donner les consignes strictes des jours suivants (pas d'eau, pas d'attache, pas de pli).</li>
<li><strong>Produit avec rinçage en salon</strong> : après le passage du fer et un temps de refroidissement indiqué par la notice, les cheveux sont rincés (souvent à l'eau tiède, sans shampoing ou avec le shampoing préconisé), un masque ou un soin de finition est appliqué, puis les cheveux sont séchés au sèche-cheveux et, si la notice le prévoit, un dernier passage du fer rapide est réalisé pour la mise en forme.</li>
</ul>
<p>Dans les deux cas, on ne mélange pas les gammes au hasard : le masque, le sérum ou le shampoing de finition sont ceux que le fabricant indique, car leur pH et leur composition sont pensés pour ne pas déstabiliser le résultat. Un produit coiffant inadapté (laque très alcoolisée, huile lourde, cire) peut alourdir le cheveu ou fausser le contrôle du résultat.</p>

<h3>Le contrôle technique avant de montrer le résultat</h3>
<p>Avant même de tendre le miroir à la cliente, la coiffeuse contrôle son propre travail. C'est un réflexe professionnel qui évite de découvrir un défaut devant la cliente et qui alimente la fiche cliente (section 4.6). Le contrôle se fait cheveux refroidis, en lumière naturelle si possible, mèche par mèche sur les zones à risque.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Point de contrôle</th><th>Comment vérifier</th><th>Ce qu'il faut faire si le contrôle n'est pas bon</th></tr>
<tr><td>Homogénéité du lissage</td><td>Passer les doigts dans la longueur, observer la chute de la chevelure, comparer la nuque, les côtés et le dessus</td><td>Repérer les mèches oubliées ou mal chargées ; ne reprendre au fer que dans le respect de la notice (température, nombre de passages) ; noter la zone sur la fiche</td></tr>
<tr><td>Racines et lisière</td><td>Observer la zone proche du cuir chevelu, la nuque et le contour du visage</td><td>Les quelques millimètres laissés volontairement sans produit au départ des racines sont normaux : on ne cherche pas à les « rattraper » en appliquant sur le cuir chevelu</td></tr>
<tr><td>Pointes</td><td>Toucher les pointes, rechercher un aspect sec, rêche, « paille » ou des fourches</td><td>Pointes très abîmées : proposer une coupe d'entretien, idéalement prévue dès le diagnostic ; ne pas surcharger de produit</td></tr>
<tr><td>Aspect gras ou chargé</td><td>Racines collées, mèches lourdes, toucher cartonné</td><td>Signe de surdosage : il se note sur la fiche pour ajuster la quantité à la prochaine prestation</td></tr>
<tr><td>Casse ou cheveux brûlés</td><td>Cheveux courts cassés sur la brosse, odeur de brûlé, bouts frisottés ou fondus</td><td>Arrêter toute chaleur sur la zone, informer la cliente avec honnêteté, consigner l'incident (voir 4.7)</td></tr>
<tr><td>Cuir chevelu</td><td>Demander à la cliente si elle ressent un picotement, une brûlure, une démangeaison ; observer rougeurs ou plaques</td><td>Toute réaction relève de la conduite à tenir en cas d'incident, pas d'un simple conseil</td></tr>
</table>

<h3>Le brushing ou la mise en forme de finition</h3>
<p>La cliente juge d'abord ce qu'elle voit. Une mise en forme soignée valorise le travail sans masquer la réalité du résultat. Quelques principes :</p>
<ul>
<li>Respecter la notice pour la température du sèche-cheveux et du fer lors des finitions. Un fer réglé « au maximum » pour faire briller est une erreur : la chaleur répétée abîme la fibre et peut dégager des vapeurs si des résidus de produit chauffent.</li>
<li>Travailler à la brosse plate ou à la brosse ronde selon le volume souhaité : le lissage brésilien discipline, mais il ne rend pas forcément le cheveu « raide comme une baguette ». Sur une chevelure frisée ou crépue, le résultat attendu est un cheveu plus souple, moins volumineux, qui se coiffe plus facilement.</li>
<li>Ne pas ajouter de produit coiffant non prévu pour « faire briller » : la cliente doit voir le résultat réel, celui qu'elle retrouvera après un lavage.</li>
<li>Si la notice impose de ne pas attacher ni marquer les cheveux pendant plusieurs jours, la mise en forme se termine cheveux libres, sans pince ni élastique, et l'on évite les coiffures avec pli.</li>
</ul>

<h3>Présenter le résultat : un moment de vérité</h3>
<p>Le moment où la cliente découvre son lissage conditionne sa satisfaction. Une présentation professionnelle suit un ordre simple :</p>
<ol>
<li><strong>Montrer de face puis de dos</strong> avec un miroir à main, en laissant la cliente passer ses mains dans ses cheveux.</li>
<li><strong>Comparer avec la photo « avant »</strong> lorsqu'elle a été prise avec l'accord de la cliente au moment du diagnostic. La comparaison objective le travail réalisé et évite le « ça n'a pas beaucoup changé » qui survient lorsqu'on oublie l'état de départ.</li>
<li><strong>Revenir à l'objectif fixé au diagnostic</strong> : discipliner les frisottis, réduire le volume, faciliter le brushing, ou rendre le cheveu plus brillant. Si l'objectif était irréaliste et que cela avait été dit au diagnostic, on le rappelle calmement.</li>
<li><strong>Annoncer ce qui va évoluer</strong> : le résultat définitif apparaît souvent après le premier lavage autorisé ; certaines notices indiquent que le cheveu paraît plus lisse les premiers jours, d'autres qu'il s'assouplit après les premiers shampoings. On répète ce que dit la notice du produit utilisé.</li>
<li><strong>Recueillir le ressenti</strong> avec une question ouverte : « Comment vous sentez-vous avec vos cheveux ? Qu'est-ce qui vous plaît, qu'est-ce qui vous surprend ? »</li>
</ol>

<h3>Les photos avant/après</h3>
<p>Les photos sont utiles pour la fiche cliente (comparaison lors du suivi) et pour la communication du salon. Ce sont deux usages distincts qui demandent deux accords distincts :</p>
<ul>
<li><strong>Usage interne</strong> (dossier de la cliente) : on explique la finalité, on recueille l'accord, on stocke les photos dans l'outil professionnel, pas dans la galerie personnelle du téléphone.</li>
<li><strong>Publication</strong> (réseaux sociaux, vitrine, site) : accord écrit spécifique, qui précise le support, le cadrage (visage visible ou cheveux de dos uniquement) et la possibilité de retirer cet accord à tout moment. Un refus ne change rien à la qualité de la prestation.</li>
</ul>
<p>Pour Nadia, la règle est simple : pas d'accord écrit, pas de publication, même « de dos », même « sans le prénom ».</p>

<h3>Exemple du fil rouge : la présentation à Inès</h3>
<p>Inès, 32 ans, a des cheveux longs ondulés, méchés il y a quatre mois, avec des frisottis par temps humide. Son objectif, noté au diagnostic : « gagner du temps le matin et ne plus avoir de frisottis ». Le lissage a été réalisé avec un produit à rincer en salon. Après le rinçage, le masque de la gamme et le séchage, Nadia contrôle les mèches de la nuque, qui sont les plus épaisses, puis présente le résultat de face et de dos. Elle montre la photo « avant » : la différence de discipline est nette. Inès trouve ses cheveux « un peu plats ». Nadia rappelle que le lissage réduit le volume, que c'était l'un des effets annoncés, et explique que le volume racine revient progressivement avec la repousse et peut être travaillé au brushing. Elle note la remarque d'Inès sur la fiche : à la prochaine prestation, elle pourra ajuster la quantité de produit sur le dessus.</p>

<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Les finitions dépendent du produit : sans rinçage (aucune eau, consignes strictes) ou avec rinçage (masque de la gamme, séchage, mise en forme).</li>
<li>On contrôle son travail cheveux refroidis avant de le montrer : homogénéité, pointes, aspect chargé, casse, confort du cuir chevelu.</li>
<li>La présentation suit un ordre : miroir, photo avant, rappel de l'objectif, évolution attendue, ressenti de la cliente.</li>
<li>Photos internes et photos publiées : deux accords distincts, le second écrit et révocable.</li>
</ul></div>`,
  },
  {
    title: "4.2 – Expliquer ce que le lissage brésilien fait et ne fait pas",
    content: `<h3>Pourquoi l'explication fait partie de la prestation</h3>
<p>La majorité des déceptions après un lissage brésilien ne viennent pas d'une erreur technique, mais d'un écart entre ce que la cliente imaginait et ce que le produit peut produire. Une explication claire, donnée au diagnostic et répétée au moment des finitions, protège la cliente (elle sait à quoi s'attendre et comment entretenir) et la coiffeuse (la réclamation fondée sur un malentendu devient rare). L'explication doit être simple, sans jargon, et toujours cohérente avec la notice du produit utilisé.</p>

<h3>Le principe, expliqué avec des mots simples</h3>
<p>Le lissage brésilien dépose dans la fibre et à sa surface des actifs (dérivés de kératine, protéines, polymères, acides selon les formules) qui sont fixés par la chaleur du fer. Le cheveu devient plus lisse, plus discipliné, moins sensible à l'humidité. À la différence d'un défrisage, il ne cherche pas à transformer de façon permanente la structure du cheveu : l'effet s'atténue au fil des lavages et la repousse conserve la nature d'origine. Une formulation à proposer à la cliente :</p>
<p><em>« Le soin enrobe et discipline votre cheveu, et la chaleur du fer le fixe. Vos cheveux seront plus faciles à coiffer et frisotteront beaucoup moins. L'effet part doucement avec les shampoings, sur plusieurs semaines ou quelques mois. La repousse, elle, garde votre nature de cheveu. »</em></p>

<h3>Ce que le lissage fait, ce qu'il ne fait pas</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Ce que le lissage brésilien apporte en général</th><th>Ce qu'il ne fait pas</th></tr>
<tr><td>Réduction des frisottis et de l'effet « mousse » par temps humide</td><td>Il ne transforme pas un cheveu crépu en cheveu raide de façon permanente : ce n'est pas un défrisage</td></tr>
<tr><td>Réduction du volume et de la gonflance</td><td>Il ne répare pas un cheveu cassé ou fourchu : les pointes abîmées restent abîmées et se coupent</td></tr>
<tr><td>Brushing plus rapide et plus durable</td><td>Il ne dure pas indéfiniment : l'effet diminue avec les lavages et la repousse</td></tr>
<tr><td>Aspect plus brillant, toucher plus doux</td><td>Il ne corrige pas une couleur : le résultat peut même légèrement modifier le reflet sur un cheveu clair ou méché, selon le produit</td></tr>
<tr><td>Cheveu plus facile à démêler</td><td>Il ne remplace pas un soin ni une coupe d'entretien</td></tr>
</table>

<h3>Adapter le discours à la nature du cheveu</h3>
<p>Le diagnostic du module 1 (porosité, élasticité, densité, diamètre, historique chimique) a déterminé le choix du produit. Il détermine aussi ce que l'on promet.</p>
<ul>
<li><strong>Cheveux ondulés à frisés (Inès, Yasmine)</strong> : le résultat est souvent très visible ; l'ondulation peut revenir progressivement, surtout si la cliente utilise des produits agressifs ou se baigne souvent.</li>
<li><strong>Cheveux crépus ou très frisés (Fatou)</strong> : on parle de détente, de discipline, de démêlage facilité et de réduction du volume. On ne promet pas un cheveu raide. Si la cliente veut un cheveu raide durablement, on lui explique que ce n'est pas l'objet de cette prestation, et on n'enchaîne jamais un lissage avec un défrisage ou un autre traitement chimique sans vérifier la compatibilité indiquée par le fabricant.</li>
<li><strong>Cheveux fins (Clara)</strong> : le risque est de les rendre plats et lourds. On a choisi au module 2 un produit adapté et une quantité mesurée ; on annonce un effet plus discipliné, mais une perte de volume possible.</li>
<li><strong>Cheveux décolorés ou très sensibilisés</strong> : leur porosité élevée les rend plus fragiles à la chaleur. Le test de mèche réalisé avant la prestation et la température du fer choisie selon la notice (souvent plus basse pour ces cheveux) ont été consignés ; on rappelle à la cliente que ses cheveux resteront fragiles et demanderont un entretien doux.</li>
<li><strong>Cheveux épais et denses (Sarah)</strong> : le résultat peut être très satisfaisant mais demande un passage du fer rigoureux par fines mèches ; on annonce que la nuque et les zones denses peuvent reprendre du volume en premier.</li>
</ul>

<h3>Le résultat évolue dans le temps : prévenir plutôt que justifier</h3>
<p>Plusieurs évolutions sont normales et doivent être annoncées dès les finitions pour ne pas être vécues comme des défauts :</p>
<ul>
<li><strong>Les premiers jours</strong> : selon le produit, le cheveu peut paraître très lisse, parfois un peu « chargé » ; certaines formules dégagent une légère odeur au premier lavage.</li>
<li><strong>Après les premiers lavages</strong> : le cheveu retrouve souplesse et mouvement ; un léger retour de l'ondulation sur certaines zones est fréquent.</li>
<li><strong>Au fil des semaines</strong> : l'effet s'estompe progressivement ; la repousse, au niveau des racines, garde la texture naturelle et crée une différence de texture que la cliente perçoit d'autant plus que son cheveu naturel est frisé.</li>
</ul>

<h3>Les mots à éviter, les mots à préférer</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>À éviter</th><th>Pourquoi</th><th>À préférer</th></tr>
<tr><td>« C'est définitif »</td><td>Faux : l'effet diminue avec les lavages et la repousse</td><td>« L'effet dure plusieurs semaines à quelques mois selon votre cheveu et votre entretien »</td></tr>
<tr><td>« C'est 100 % naturel »</td><td>Invérifiable et souvent inexact : un produit de lissage est une formule cosmétique</td><td>« C'est un produit cosmétique conforme, dont je connais la composition et la notice »</td></tr>
<tr><td>« Ça répare le cheveu »</td><td>Promesse que le produit ne tient pas sur une fibre cassée</td><td>« Ça discipline et adoucit ; les pointes abîmées, on les coupe »</td></tr>
<tr><td>« Sans aucun risque »</td><td>Aucun traitement chimique avec chaleur n'est sans risque</td><td>« J'ai vérifié qu'il n'y a pas de contre-indication et je travaille selon la notice, avec les précautions nécessaires »</td></tr>
<tr><td>« Vous pourrez faire ce que vous voulez dès demain »</td><td>Contredit la plupart des notices</td><td>« Pendant le délai indiqué par le fabricant, voici ce que vous ne devez pas faire »</td></tr>
</table>

<h3>Exemple du fil rouge : Fatou</h3>
<p>Fatou, 41 ans, a des cheveux crépus, denses, naturels (sans défrisage depuis plus de deux ans, ce qui a été vérifié au diagnostic). Elle passe plus d'une heure à démêler et coiffer ses cheveux après chaque lavage. Au diagnostic, Nadia a reformulé son objectif : « démêler plus facilement et réduire le volume, pas obtenir un cheveu raide ». Au moment des finitions, Fatou découvre des cheveux nettement plus souples, qui tombent au lieu de gonfler. Elle demande si « la prochaine fois, on peut aller plus loin pour qu'ils soient vraiment raides ». Nadia explique que le lissage brésilien ne transformera pas son cheveu en cheveu raide, qu'augmenter la température ou le nombre de passages au-delà de la notice abîmerait la fibre, et qu'elle préfère conserver un cheveu sain. Elle note la demande sur la fiche, ainsi que sa réponse.</p>

<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Le lissage brésilien discipline, réduit le volume et les frisottis ; il ne remplace ni un défrisage, ni une coupe, ni un soin réparateur.</li>
<li>Le discours s'adapte à la nature du cheveu établie au diagnostic : on ne promet jamais plus que ce que le produit et la fibre permettent.</li>
<li>Les évolutions normales (premiers lavages, retour progressif de l'ondulation, repousse) s'annoncent avant qu'elles n'arrivent.</li>
<li>On bannit « définitif », « 100 % naturel », « sans risque » et « ça répare ».</li>
</ul></div>`,
  },
  {
    title: "4.3 – Les conseils d'entretien à domicile : les premiers jours",
    content: `<h3>La notice d'abord, toujours</h3>
<p>Les consignes des premiers jours varient fortement d'un produit à l'autre. Certains produits, non rincés en salon, imposent d'attendre plusieurs jours avant le premier lavage (des délais de l'ordre de 48 à 72 heures sont fréquents dans les notices) et interdisent toute attache, tout pli et toute humidité pendant ce temps. D'autres, rincés en salon, autorisent un lavage plus rapide, parfois dès le lendemain. La règle professionnelle est donc la suivante : <strong>la coiffeuse lit la notice du produit qu'elle a utilisé, la cite à la cliente et la reprend dans le document de conseils remis</strong>. Elle ne donne jamais un délai « de mémoire » ou celui d'une autre marque.</p>

<h3>Les consignes types pendant le délai de fixation</h3>
<p>Le tableau ci-dessous rassemble les consignes que l'on retrouve le plus souvent dans les notices pour les produits qui demandent un délai sans lavage. Il sert de modèle ; il doit être adapté au produit réellement utilisé.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Situation</th><th>Consigne fréquente pendant le délai indiqué</th><th>Explication à donner à la cliente</th></tr>
<tr><td>Lavage</td><td>Ne pas laver, ne pas mouiller les cheveux</td><td>« Le produit a besoin de ce temps pour bien se fixer ; l'eau l'emporterait trop tôt. »</td></tr>
<tr><td>Humidité</td><td>Éviter la pluie, la vapeur (hammam, sauna, douche très chaude), la transpiration intense ; prévoir un parapluie ou un foulard en soie lâche</td><td>« L'humidité fait revenir l'ondulation avant que le résultat soit stabilisé. »</td></tr>
<tr><td>Attache</td><td>Ne pas attacher, ne pas mettre de pince, de barrette, de bandeau serré, ni de lunettes de soleil sur la tête</td><td>« Toute marque faite maintenant peut rester visible jusqu'au premier lavage, parfois au-delà. »</td></tr>
<tr><td>Oreilles et pli</td><td>Ne pas glisser les cheveux derrière les oreilles, éviter les casquettes et capuches serrées</td><td>« Même un pli léger peut marquer. »</td></tr>
<tr><td>Sommeil</td><td>Dormir cheveux libres, idéalement sur une taie en satin ou en soie ; éviter de dormir avec les cheveux mouillés ou attachés</td><td>« Le satin limite le frottement et les marques. »</td></tr>
<tr><td>Sport</td><td>Reporter le sport intense ou adapter (séance douce, cheveux libres)</td><td>« La sueur, c'est de l'humidité au niveau des racines. »</td></tr>
<tr><td>Retouche au fer</td><td>Possible si les cheveux marquent, selon la notice, avec un fer à température modérée et un passage rapide</td><td>« Si une mèche marque, un passage de fer léger suffit ; pas besoin de chauffer très fort. »</td></tr>
</table>

<h3>Le premier lavage</h3>
<p>Le premier lavage autorisé est un moment clé. On conseille de le faire avec le shampoing préconisé par la gamme ou, à défaut, avec un shampoing doux sans sulfates, à l'eau tiède, en massant sans frotter les longueurs, puis d'appliquer un après-shampoing ou un masque compatible. Le séchage se fait de préférence au sèche-cheveux, brosse dans le sens de la chute, pour retrouver le résultat lisse ; un séchage à l'air libre donne en général un aspect plus naturel, plus souple, parfois légèrement ondulé.</p>
<p>Il est utile d'annoncer que le premier lavage peut révéler une légère odeur ou un résultat un peu différent de celui du salon : le cheveu « respire » et retrouve du mouvement. C'est l'occasion idéale pour le contact de suivi de J+7 (section 4.5).</p>

<h3>Les shampoings sans sulfates : pourquoi et comment l'expliquer</h3>
<p>Les sulfates (par exemple le sodium lauryl sulfate et le sodium laureth sulfate, qui apparaissent sous ces noms dans la liste des ingrédients) sont des agents lavants puissants et très moussants. Ils nettoient efficacement mais ont tendance à accélérer l'élimination des actifs déposés par le lissage. La plupart des fabricants de lissages recommandent donc des shampoings dits « sans sulfates », formulés avec des agents lavants plus doux.</p>
<ul>
<li><strong>Comment le reconnaître</strong> : lire la liste des ingrédients (rubrique INCI) au dos du flacon ; la mention « sans sulfates » sur l'étiquette ne suffit pas toujours à savoir si le produit est doux.</li>
<li><strong>Comment l'utiliser</strong> : une petite quantité, diluée dans les mains, sur cheveux bien mouillés ; il mousse moins, ce qui ne veut pas dire qu'il lave moins.</li>
<li><strong>Quand le shampoing clarifiant est déconseillé</strong> : le shampoing clarifiant, utilisé en salon avant le lissage pour ouvrir et nettoyer la fibre, est à éviter ensuite à la maison, car il élimine le traitement.</li>
<li><strong>Sans imposer de marque</strong> : Nadia peut proposer la gamme qu'elle utilise et vend au salon, mais elle explique aussi comment choisir un équivalent en lisant l'étiquette. La cliente reste libre.</li>
</ul>

<h3>Exemple du fil rouge : Sarah, qui attache ses cheveux pour travailler</h3>
<p>Sarah, 29 ans, est préparatrice en pharmacie et doit attacher ses cheveux au travail. Au diagnostic, Nadia a identifié ce point. Elle a choisi avec Sarah de réaliser la prestation un vendredi, avec un produit dont la notice indique un délai sans attache compatible avec le week-end. Elle lui donne une consigne claire : « Lundi, si le délai de la notice est passé, attachez avec un chouchou en tissu, pas trop serré, plutôt bas, et changez de position d'un jour à l'autre. Les élastiques fins en caoutchouc marquent et cassent les cheveux. » Le jour et la consigne sont notés sur la fiche.</p>

<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Le délai avant le premier lavage, l'attache et l'exposition à l'humidité est celui de la notice du produit utilisé : on le cite, on l'écrit, on ne l'invente pas.</li>
<li>Pendant ce délai : pas d'eau, pas d'attache, pas de pli, pas de vapeur ; un passage de fer léger peut corriger une marque si la notice le permet.</li>
<li>Après : shampoing doux sans sulfates, eau tiède, après-shampoing compatible ; pas de shampoing clarifiant à la maison.</li>
<li>Le moment de la prestation se choisit avec la cliente en fonction de ses contraintes (travail, sport, événement).</li>
</ul></div>`,
  },
  {
    title: "4.4 – Entretenir le lissage au quotidien : chaleur, eau, soleil, couleur",
    content: `<h3>La protection thermique</h3>
<p>Un lissage réussi incite souvent la cliente à moins utiliser le fer, ce qui est bénéfique. Mais elle continuera parfois à sécher ses cheveux au sèche-cheveux ou à faire un passage de fer avant une soirée. La chaleur répétée, surtout à haute température, dessèche la fibre et peut accélérer la perte de l'effet.</p>
<ul>
<li><strong>Appliquer un protecteur thermique</strong> (spray ou crème) sur cheveux essorés avant le séchage, et sur cheveux secs avant un passage de fer, en suivant le mode d'emploi du produit.</li>
<li><strong>Modérer la température</strong> : un fer à température réglable permet de rester sur un réglage modéré ; il n'est pas utile de reproduire la température du salon, qui servait à fixer le produit.</li>
<li><strong>Sécher d'abord, lisser ensuite</strong> : on ne passe jamais un fer sur des cheveux mouillés ou humides ; la vapeur produite brûle la fibre.</li>
<li><strong>Diriger l'air du haut vers le bas</strong> au sèche-cheveux, dans le sens des écailles, pour un résultat plus lisse et plus brillant.</li>
</ul>

<h3>Piscine et mer</h3>
<p>L'eau chlorée et l'eau de mer sont les ennemies classiques d'un lissage : le chlore et le sel dessèchent la fibre et accélèrent la perte de l'effet. La cliente n'a pas à renoncer à la baignade, mais elle doit adopter une routine :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Moment</th><th>Geste conseillé</th><th>Pourquoi</th></tr>
<tr><td>Avant la baignade</td><td>Mouiller les cheveux à l'eau douce (douche de la piscine, bouteille d'eau) et, si on le souhaite, appliquer un soin protecteur sans rinçage compatible avec le lissage</td><td>Un cheveu déjà gorgé d'eau douce absorbe moins d'eau chlorée ou salée</td></tr>
<tr><td>Pendant</td><td>Porter un bonnet de bain, surtout en piscine, si possible bien ajusté</td><td>Limiter le contact direct avec le chlore</td></tr>
<tr><td>Juste après</td><td>Rincer abondamment à l'eau douce ; laver avec le shampoing doux sans sulfates si la baignade est répétée ; appliquer un après-shampoing</td><td>Éliminer le chlore et le sel avant qu'ils ne sèchent sur la fibre</td></tr>
<tr><td>En vacances</td><td>Prévoir un rythme : rinçage après chaque baignade, masque une à deux fois par semaine</td><td>L'exposition répétée accumule les effets</td></tr>
<tr><td>Calendrier</td><td>Éviter de programmer un lissage juste avant un séjour à la mer si le délai sans eau de la notice n'est pas respecté ; le faire plutôt quelques jours avant le départ</td><td>Ne pas compromettre la fixation</td></tr>
</table>

<h3>Exemple du fil rouge : Yasmine, nageuse</h3>
<p>Yasmine, 24 ans, a des cheveux frisés et nage en club trois fois par semaine. Au diagnostic, Nadia lui a expliqué que la fréquence de baignade raccourcirait vraisemblablement la tenue du lissage. Yasmine a choisi de faire la prestation malgré tout, en connaissance de cause, et ce choix est noté sur la fiche. Nadia lui remet une routine écrite : bonnet bien ajusté, cheveux mouillés à l'eau douce avant chaque séance, rinçage immédiat, shampoing doux sans sulfates après chaque entraînement, masque compatible deux fois par semaine. Elle convient avec elle d'un contact à J+30 pour évaluer la tenue en conditions réelles.</p>

<h3>Le soleil, le vent et la pollution</h3>
<ul>
<li>Le soleil dessèche et éclaircit le cheveu ; un chapeau ou un foulard léger protège les longueurs, et certains soins contiennent des filtres adaptés aux cheveux.</li>
<li>Le vent emmêle : une tresse lâche ou un chignon bas, sans élastique serré, une fois le délai de la notice passé, limite les nœuds.</li>
<li>La pollution et les produits coiffants s'accumulent : un lavage régulier avec le shampoing doux suffit ; on n'utilise pas de shampoing clarifiant ou « détox » sans avis professionnel.</li>
</ul>

<h3>Coloration, décoloration et autres prestations chimiques après un lissage</h3>
<p>Beaucoup de clientes demandent : « Quand est-ce que je pourrai refaire ma couleur ? ». La réponse dépend des préconisations du fabricant du produit de lissage et du produit de coloration, et de l'état du cheveu. Les principes :</p>
<ul>
<li><strong>L'ordre conseillé</strong> : de nombreux fabricants recommandent de réaliser la coloration avant le lissage plutôt qu'après, car une coloration après lissage peut dégrader l'effet ; la notice peut indiquer un délai à respecter entre les deux prestations.</li>
<li><strong>La décoloration et les méchages</strong> : ils fragilisent fortement la fibre ; l'association rapprochée avec un lissage augmente le risque de casse. On vérifie la compatibilité et le délai indiqués par le fabricant, et l'on réalise un test de mèche.</li>
<li><strong>Le défrisage et les autres lissages chimiques</strong> : on ne combine pas des traitements chimiques différents sans avoir vérifié leur compatibilité selon les fabricants. En cas de doute, on s'abstient.</li>
<li><strong>Les colorations végétales (henné notamment)</strong> : certaines peuvent réagir de façon imprévisible avec d'autres traitements ; on interroge la cliente et on se reporte aux préconisations du fabricant.</li>
</ul>
<p>Le conseil donné est consigné sur la fiche, avec la date recommandée pour la prochaine prestation chimique.</p>

<h3>Le document de conseils remis à la cliente</h3>
<p>Les conseils oraux s'oublient. Nadia remet donc à chaque cliente un document court (papier ou message), rédigé avec des phrases simples et adapté au produit utilisé. Il comporte :</p>
<ol>
<li>Le nom du produit utilisé et la date de la prestation.</li>
<li>Le délai sans lavage, sans attache et sans humidité, tel qu'indiqué par la notice.</li>
<li>Le rituel de lavage : shampoing doux sans sulfates, eau tiède, après-shampoing compatible.</li>
<li>La protection thermique et les températures modérées.</li>
<li>La routine piscine et mer.</li>
<li>Les signes qui doivent amener à appeler le salon : démangeaisons, rougeurs, plaques, sensation de brûlure, chute ou casse inhabituelle, gêne respiratoire ou oculaire, avec l'indication d'appeler le 15 ou le 112 en cas de signe grave.</li>
<li>La date du contact de suivi (J+7, J+30) et la date estimée de la prochaine prestation.</li>
<li>Les coordonnées du salon et de Nadia.</li>
</ol>
<p>Pour une cliente qui lit difficilement le français ou qui a un handicap visuel, Nadia adapte le format : gros caractères, pictogrammes, message vocal, ou lecture à voix haute avec une personne de confiance. Elle vérifie la compréhension en demandant à la cliente de reformuler les deux ou trois consignes essentielles.</p>

<h3>Exemple de document de conseils (extrait, produit sans rinçage)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Rubrique</th><th>Texte remis par Nadia à Clara</th></tr>
<tr><td>Les premiers jours</td><td>« Pendant le délai indiqué au dos de cette fiche, ne mouillez pas vos cheveux. Ne les attachez pas. Ne les mettez pas derrière les oreilles. Évitez la pluie et la vapeur. »</td></tr>
<tr><td>Le lavage</td><td>« Lavez vos cheveux avec un shampoing doux sans sulfates. Utilisez de l'eau tiède. Mettez un après-shampoing sur les longueurs. »</td></tr>
<tr><td>La chaleur</td><td>« Avant le sèche-cheveux ou le fer, mettez un protecteur thermique. Vos cheveux sont décolorés : réglez le fer sur une température modérée. »</td></tr>
<tr><td>Quand nous appeler</td><td>« Si votre cuir chevelu gratte, brûle ou rougit, ou si vos cheveux cassent, appelez-nous. Si vous avez du mal à respirer, appelez le 15 ou le 112. »</td></tr>
<tr><td>Prochain contact</td><td>« Nadia vous enverra un message dans une semaine, puis dans un mois. »</td></tr>
</table>

<div class="a-retenir"><strong>À retenir</strong><ul>
<li>Protecteur thermique, température modérée, jamais de fer sur cheveux humides.</li>
<li>Piscine et mer : mouiller à l'eau douce avant, bonnet, rinçage immédiat après, shampoing doux et masque.</li>
<li>Coloration et décoloration : vérifier l'ordre et les délais préconisés par les fabricants ; jamais de traitements chimiques combinés sans vérification de compatibilité.</li>
<li>Un document de conseils court, adapté au produit et à la cliente, accompagne toujours les conseils oraux ; on vérifie la compréhension.</li>
</ul></div>`,
  },
];
