import type { CourseChapter } from "../courseContent";

/** Support RS7439 IA & marketing de contenus – 21 h : sections 4.1 à 4.4. */
export const SECTIONS_4_A: CourseChapter["sections"] = [
  {
    title: "4.1 – Objectifs du module et rôle du community management dans une TPE",
    content: `<h3>Ce que vous saurez faire à la fin de ce chapitre</h3>
<p>Ce chapitre correspond au <strong>Module 4</strong> de la formation. Il se déroule le <strong>jour 2, de 13h30 à 17h00</strong> (3 h 30), en classe virtuelle. Il travaille la compétence <strong>C4</strong> de la certification RS7439 :</p>
<p><em>« Animer sa communauté à l'aide de l'IA, en créant un calendrier de publication, en recyclant des contenus et en stimulant l'interaction, pour renforcer la présence digitale avec régularité et efficacité. »</em></p>
<p>À l'issue du module, vous serez capable de :</p>
<ul>
<li>définir les <strong>piliers de contenu</strong> de votre activité et les relier à votre ligne éditoriale et à votre persona (travaillés aux Modules 1 et 2) ;</li>
<li>construire avec l'IA un <strong>calendrier éditorial</strong> réaliste, qui tient compte de votre temps disponible, de la saisonnalité de votre métier et des temps forts de l'année ;</li>
<li>générer des idées et planifier vos publications avec un <strong>outil d'IA générative</strong>, puis vérifier et corriger ce qu'il propose ;</li>
<li><strong>recycler</strong> un contenu pilier en une dizaine de formats adaptés à chaque réseau, sans tomber dans le copier-coller ;</li>
<li><strong>stimuler l'interaction</strong> : questions, sondages, coulisses, contenus de vos clients publiés avec leur autorisation ;</li>
<li>préparer avec l'IA des <strong>réponses aux commentaires et aux messages</strong>, toujours relues par un humain ;</li>
<li><strong>modérer</strong>, gérer une critique ou un début de crise, répondre aux <strong>avis Google</strong> ;</li>
<li>animer une <strong>communauté professionnelle (B2B)</strong> sur LinkedIn, un groupe ou une newsletter ;</li>
<li><strong>mesurer l'engagement</strong> avec quelques indicateurs simples, pour préparer le pilotage vu au Module 6.</li>
</ul>
<h3>Place du module dans la formation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Module</th><th>Ce qu'il apporte au Module 4</th></tr>
<tr><td>M1 – Diagnostic et positionnement (C1)</td><td>Le persona, le positionnement, la ligne éditoriale, les concurrents à observer</td></tr>
<tr><td>M2 – Produire des contenus avec l'IA (C2)</td><td>La méthode de rédaction des prompts, les formats (texte, visuel, vidéo), les codes de chaque réseau</td></tr>
<tr><td>M3 – Conformité et éthique (C3)</td><td>Les règles à respecter quand on anime : données personnelles, droit à l'image, transparence des contenus générés, avis en ligne</td></tr>
<tr><td><strong>M4 – Animer sa communauté (C4)</strong></td><td><strong>Le rythme, la régularité, le recyclage, l'interaction, la modération</strong></td></tr>
<tr><td>M5 – Acquisition de prospects (C5)</td><td>Transformer la communauté animée en contacts commerciaux (lead magnet, page d'atterrissage, séquences)</td></tr>
<tr><td>M6 – Piloter et améliorer (C6)</td><td>Mesurer, analyser, ajuster ; préparer l'étude de cas et la soutenance</td></tr>
</table>
<p>Le Module 4 est donc la <strong>charnière</strong> entre la production de contenus et l'acquisition de clients : sans communauté vivante et régulièrement animée, une page d'atterrissage ou un guide gratuit ne trouveront pas de public.</p>
<h3>Communauté ou audience : une différence qui change tout</h3>
<p>On confond souvent les deux mots. Une <strong>audience</strong>, ce sont les personnes qui voient vos contenus : abonnés, visiteurs, personnes touchées par une publication. Une <strong>communauté</strong>, ce sont les personnes qui <strong>interagissent</strong> avec vous et entre elles : elles commentent, posent des questions, partagent, recommandent, reviennent. Mille abonnés silencieux pèsent souvent moins, pour une TPE, que cent personnes qui répondent à vos questions et parlent de vous à leurs voisins.</p>
<p>Le <strong>community management</strong> (gestion et animation de communauté) regroupe l'ensemble des actions qui font passer une audience à une communauté :</p>
<ul>
<li><strong>publier</strong> avec régularité des contenus utiles, inspirants ou divertissants ;</li>
<li><strong>converser</strong> : répondre, relancer, remercier, poser des questions ;</li>
<li><strong>modérer</strong> : garder un espace respectueux, traiter les critiques, écarter les abus ;</li>
<li><strong>valoriser</strong> les membres : partager leurs photos, citer leurs avis, les remercier publiquement ;</li>
<li><strong>écouter</strong> : repérer les questions qui reviennent, les irritants, les idées de nouveaux services ;</li>
<li><strong>mesurer</strong> : suivre quelques indicateurs pour savoir ce qui fonctionne.</li>
</ul>
<h3>Les contraintes propres à une TPE</h3>
<p>Dans une TPE, c'est le dirigeant ou un salarié, entre deux rendez-vous, qui anime les réseaux. Les contraintes sont concrètes : <strong>peu de temps</strong> (souvent 2 à 4 heures par semaine, réponses comprises), <strong>pas de graphiste ni de juriste</strong>, des <strong>périodes chargées</strong> qui font disparaître les publications au moment où elles seraient utiles, une <strong>proximité</strong> qui rend toute maladresse visible, et un ancrage <strong>local</strong> où la fiche Google et le bouche-à-oreille comptent autant que les abonnés.</p>
<p>L'IA ne supprime pas ces contraintes, mais elle en allège plusieurs : elle aide à trouver des idées, à planifier, à décliner un contenu en plusieurs formats, à préparer des brouillons de réponses. Elle ne remplace ni votre connaissance des clients, ni votre ton, ni votre jugement. Retenez la règle qui traverse tout ce chapitre : <strong>l'IA prépare, vous décidez et vous relisez</strong>.</p>
<h3>Le fil rouge : Vélos Brindille</h3>
<p>Nous poursuivons avec le cas fictif suivi depuis le premier jour. <strong>Karim BENALI</strong> a fondé <strong>Vélos Brindille</strong>, un atelier de réparation et de vente de vélos d'occasion à Montreuil (93). L'atelier compte 2 salariés. Il est présent sur Instagram, Facebook, sa fiche d'établissement Google (Google Business Profile), une page LinkedIn et un petit site vitrine.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Élément</th><th>Situation de départ</th></tr>
<tr><td>Objectifs</td><td>Plus de réservations d'entretien ; lancement d'un abonnement « entretien annuel » pour les entreprises voisines (B2B)</td></tr>
<tr><td>Temps disponible</td><td>Environ 3 heures par semaine, surtout le lundi matin, jour de fermeture de l'atelier</td></tr>
<tr><td>Publications actuelles</td><td>Irrégulières : 6 publications en mars, aucune en mai et juin (saison haute à l'atelier)</td></tr>
<tr><td>Interactions</td><td>Quelques commentaires sur Instagram, des messages privés sans réponse pendant plusieurs jours, 48 avis Google dont 3 négatifs restés sans réponse</td></tr>
<tr><td>Atouts</td><td>Un savoir-faire visible (réparations spectaculaires, vélos remis en état), une clientèle fidèle, un quartier en plein développement de bureaux</td></tr>
</table>
<p>Le diagnostic est classique : <strong>de bons contenus potentiels, aucune organisation, peu de conversation</strong>. Ce chapitre construit, étape par étape, le dispositif d'animation de Vélos Brindille. Vous l'adapterez ensuite à votre propre activité.</p>
<h3>Ce que le jury attendra de vous sur cette compétence</h3>
<p>L'étude de cas et la soutenance orale de la certification RS7439 vous demanderont de montrer comment vous animez une communauté avec l'IA. Les preuves les plus convaincantes sont concrètes : un <strong>calendrier éditorial</strong> daté, un <strong>plan de recyclage</strong> d'un contenu pilier, des <strong>exemples de questions ou de sondages</strong>, une <strong>consigne permanente</strong> donnée à l'assistant IA pour les réponses aux commentaires, et la manière dont vous <strong>relisez</strong> ce que l'IA propose. Gardez une trace de tout ce que vous produisez pendant ce module : ce sont vos pièces pour la certification.</p>`,
  },
  {
    title: "4.2 – Piliers de contenu et fonctions des publications",
    content: `<h3>Qu'est-ce qu'un pilier de contenu ?</h3>
<p>Un <strong>pilier de contenu</strong> est un grand thème récurrent sur lequel vous publiez régulièrement. Il découle de votre ligne éditoriale (votre promesse, votre ton, vos sujets) et répond à une attente de votre persona. La plupart des TPE fonctionnent bien avec <strong>3 à 5 piliers</strong> : moins, la communauté se lasse ; plus, vous vous dispersez et votre message devient flou.</p>
<p>Les piliers servent à trois choses :</p>
<ul>
<li><strong>trouver des idées</strong> plus facilement : au lieu de vous demander « qu'est-ce que je publie ? », vous vous demandez « qu'est-ce que je publie cette semaine dans le pilier conseils ? » ;</li>
<li><strong>équilibrer</strong> le calendrier : chaque pilier revient à un rythme prévu ;</li>
<li><strong>rendre l'activité lisible</strong> : en quelques publications, un nouveau visiteur comprend qui vous êtes et ce que vous proposez.</li>
</ul>
<h3>Les piliers de Vélos Brindille</h3>
<p>Karim a pour ligne éditoriale : <em>« Faire rouler plus longtemps, plus sûr et moins cher. »</em> Son persona principal est Léa, 34 ans, salariée, qui va travailler à vélo et redoute la panne du lundi matin. Son persona secondaire, pour le B2B, est un responsable des services généraux d'une entreprise voisine qui souhaite encourager ses salariés à venir à vélo. Avec l'aide de l'IA, puis après tri, Karim retient quatre piliers.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Pilier</th><th>Ce qu'on y montre</th><th>Exemples de sujets</th><th>Part du calendrier</th></tr>
<tr><td>1. Entretien et sécurité</td><td>Conseils pratiques, gestes simples, signes d'alerte</td><td>Vérifier ses freins en 30 secondes ; pression des pneus selon le poids ; quand changer sa chaîne</td><td>35 %</td></tr>
<tr><td>2. Les coulisses de l'atelier</td><td>L'équipe, les réparations, les vélos sauvés de la casse</td><td>Avant-après d'un vélo des années 80 ; une journée avec Yanis, mécanicien ; la pièce la plus étrange reçue</td><td>25 %</td></tr>
<tr><td>3. Le vélo au quotidien à Montreuil</td><td>La vie locale, les itinéraires, les événements du quartier</td><td>Les trois rues les plus agréables pour rejoindre Paris ; la fête du vélo du quartier ; rouler sous la pluie</td><td>20 %</td></tr>
<tr><td>4. Offres et services</td><td>Réservations, vélos d'occasion disponibles, abonnement entreprise</td><td>Créneaux libres de la semaine ; arrivage de vélos ; présentation de l'abonnement « entretien annuel »</td><td>20 %</td></tr>
</table>
<p>Notez la proportion : <strong>environ 80 % de contenus utiles, inspirants ou divertissants, pour 20 % de contenus commerciaux</strong>. C'est un repère courant, pas une loi. Une communauté qui ne reçoit que des offres se désabonne ; une communauté qui ne reçoit jamais d'offre ne sait pas ce que vous vendez.</p>
<h3>Les cinq fonctions d'une publication</h3>
<p>À l'intérieur de chaque pilier, une publication peut remplir une fonction différente. Distinguer les fonctions permet d'équilibrer la semaine.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Fonction</th><th>But</th><th>Exemple pour Vélos Brindille</th></tr>
<tr><td>Information</td><td>Apprendre quelque chose d'utile</td><td>Carrousel « 5 signes que vos plaquettes de frein sont usées »</td></tr>
<tr><td>Inspiration</td><td>Donner envie, montrer un résultat, raconter</td><td>Vidéo courte : un vélo rouillé devient un vélo de ville impeccable</td></tr>
<tr><td>Divertissement</td><td>Faire sourire, créer de la proximité</td><td>« Devinez ce qu'on a trouvé dans ce cadre de vélo » (un ticket de métro de 1994)</td></tr>
<tr><td>Engagement (conversation)</td><td>Provoquer une réaction, ouvrir le dialogue</td><td>Sondage : « Vous roulez l'hiver : oui, non, seulement quand il fait sec ? »</td></tr>
<tr><td>Conversion</td><td>Inviter à une action précise</td><td>« Il reste 6 créneaux de révision cette semaine, réservez en ligne » avec un lien</td></tr>
</table>
<p>Une publication de conversion comporte toujours un <strong>CTA</strong> (de l'anglais <em>call to action</em>, appel à l'action) : une invitation claire et unique (« réservez », « écrivez-nous », « téléchargez le guide »). Les autres fonctions peuvent aussi avoir un CTA plus léger (« enregistrez ce post », « dites-nous en commentaire »).</p>
<h3>Faire travailler l'IA sur vos piliers</h3>
<p>L'IA est utile pour proposer des piliers à partir de votre ligne éditoriale, puis pour générer des sujets dans chaque pilier. Elle n'est pas fiable pour décider seule : elle ignore votre clientèle réelle, vos marges et vos contraintes. Voici le prompt utilisé par Karim, construit selon la méthode vue au Module 2 (audience, intention, limites, format, ressources, exemples, données) :</p>
<p><em>« Tu es un stratège en contenus pour un atelier de réparation et de vente de vélos d'occasion à Montreuil, 2 salariés. Audience : cyclistes urbains de 25 à 45 ans qui vont travailler à vélo, et responsables des services généraux d'entreprises voisines. Intention : obtenir plus de réservations d'entretien et faire connaître un abonnement d'entretien annuel pour les entreprises. Limites : 3 heures par semaine pour les réseaux, pas de promotion agressive, pas de promesse de prix. Format : propose 5 piliers de contenu possibles sous forme de tableau (pilier, objectif, 5 idées de sujets, réseau le plus adapté). Ressources : ligne éditoriale « Faire rouler plus longtemps, plus sûr et moins cher ». Exemples : nos avant-après de vélos rénovés sont nos publications les plus aimées. Données : nos clients posent surtout des questions sur les freins, les pneus et l'antivol. »</em></p>
<p>L'IA propose cinq piliers. Karim en écarte un (« écologie et climat ») : le sujet est légitime mais trop large pour son temps disponible, et il préfère l'aborder à l'intérieur du pilier « vélo au quotidien ». Il fusionne deux propositions proches. C'est exactement l'attendu : <strong>l'IA élargit le champ des possibles, vous choisissez</strong>.</p>
<p>Avant d'adopter un pilier, vérifiez qu'il est relié à une attente réelle du persona, que vous pouvez l'alimenter pendant un an (demandez 20 sujets à l'IA : si elle peine à 10, il est trop étroit), que vous en avez la matière et qu'il peut, à terme, mener à une offre. Enfin, <strong>un pilier peut changer de forme selon le réseau</strong> : sur LinkedIn, « entretien et sécurité » devient « sécurité et disponibilité des vélos de vos salariés » (section 4.9).</p>`,
  },
  {
    title: "4.3 – Construire un calendrier éditorial réaliste",
    content: `<h3>Définition et contenu d'un calendrier éditorial</h3>
<p>Un <strong>calendrier éditorial</strong> est le plan de vos publications sur plusieurs semaines : <strong>quoi</strong> (sujet, pilier), <strong>quand</strong> (date, heure), <strong>où</strong> (réseau), <strong>sous quelle forme</strong> (format), <strong>pour quoi</strong> (fonction, objectif) et <strong>qui</strong> s'en occupe. Il traduit votre ligne éditoriale en actions datées. Sans lui, on publie quand on a le temps, donc rarement, et souvent dans l'urgence.</p>
<p>Un calendrier minimal comporte les colonnes suivantes :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Colonne</th><th>Contenu</th></tr>
<tr><td>Date et heure</td><td>Jour de publication prévu, créneau</td></tr>
<tr><td>Réseau</td><td>Instagram, Facebook, LinkedIn, fiche Google, newsletter…</td></tr>
<tr><td>Pilier</td><td>Un des 3 à 5 piliers définis</td></tr>
<tr><td>Fonction</td><td>Information, inspiration, divertissement, engagement, conversion</td></tr>
<tr><td>Format</td><td>Carrousel, vidéo courte, photo, story, texte, article, sondage</td></tr>
<tr><td>Sujet et accroche</td><td>La première phrase, celle qui arrête le défilement</td></tr>
<tr><td>CTA</td><td>L'action demandée</td></tr>
<tr><td>Statut</td><td>Idée, rédigé, relu, programmé, publié</td></tr>
<tr><td>Recyclage possible</td><td>Oui ou non, et vers quel format (voir section 4.5)</td></tr>
<tr><td>Résultat</td><td>Quelques chiffres relevés après publication (voir section 4.10)</td></tr>
</table>
<h3>Trouver un rythme réaliste</h3>
<p>La <strong>régularité compte plus que le volume</strong>. Deux publications par semaine tenues pendant six mois valent mieux qu'une publication par jour pendant trois semaines, suivie d'un long silence. Les algorithmes des réseaux et, surtout, vos abonnés s'habituent à un rendez-vous.</p>
<p>Pour fixer votre rythme, partez de votre <strong>temps réel</strong>, pas de ce que vous aimeriez faire. Estimez le temps nécessaire à chaque format, IA comprise :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Tâche</th><th>Temps indicatif avec l'IA (à ajuster à votre cas)</th></tr>
<tr><td>Photo commentée</td><td>15 à 20 minutes</td></tr>
<tr><td>Carrousel de 6 à 8 visuels</td><td>45 à 60 minutes</td></tr>
<tr><td>Vidéo courte (tournage simple et montage)</td><td>45 à 90 minutes</td></tr>
<tr><td>Story avec sondage</td><td>5 à 10 minutes</td></tr>
<tr><td>Article de blog ou newsletter</td><td>1 h 30 à 2 h 30</td></tr>
<tr><td>Réponses aux commentaires et messages</td><td>15 à 20 minutes par jour ouvré</td></tr>
</table>
<p>Ces durées sont des ordres de grandeur, pas des garanties : chronométrez-vous pendant deux semaines pour connaître vos vrais chiffres. Avec 3 heures par semaine, dont une heure de réponses, Karim choisit le rythme suivant :</p>
<ul>
<li><strong>Instagram</strong> : 2 publications par semaine (mardi et jeudi) et 2 à 3 stories ;</li>
<li><strong>Facebook</strong> : reprise adaptée des publications Instagram, plus les événements locaux ;</li>
<li><strong>LinkedIn</strong> : 1 publication par semaine (mercredi), orientée entreprises ;</li>
<li><strong>fiche Google</strong> : 1 actualité tous les 15 jours et la réponse à chaque avis ;</li>
<li><strong>newsletter</strong> : 1 envoi par mois.</li>
</ul>
<p>Ce rythme est modeste. Il est surtout <strong>tenable</strong>, y compris pendant la saison haute. C'est ce que le jury regardera : un calendrier cohérent avec les moyens de la TPE.</p>
<h3>Choisir les jours et les heures</h3>
<p>Il n'existe pas d'heure universelle idéale : les repères publiés en ligne sont des moyennes tirées de comptes très différents du vôtre. Partez des <strong>habitudes de votre persona</strong> (Léa consulte son téléphone le soir ; le responsable des services généraux lit LinkedIn en semaine, en matinée), des <strong>statistiques de votre compte</strong>, de <strong>votre métier</strong> (Karim publie le jeudi les créneaux libres de la semaine suivante), puis <strong>testez</strong> deux créneaux et gardez le meilleur (Module 6).</p>
<h3>Intégrer la saisonnalité et les temps forts</h3>
<p>Chaque métier a ses saisons. Un bon calendrier les anticipe <strong>quatre à six semaines à l'avance</strong>. Pour Vélos Brindille :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Période</th><th>Ce qui se passe</th><th>Conséquence éditoriale</th></tr>
<tr><td>Février – mars</td><td>Les cyclistes ressortent leur vélo</td><td>Pilier entretien renforcé : « révision de printemps », réservation anticipée</td></tr>
<tr><td>Avril – juin</td><td>Saison haute, atelier saturé</td><td>Contenus préparés et programmés à l'avance ; moins de conversion (l'atelier est plein), plus de coulisses et de conseils</td></tr>
<tr><td>Juin</td><td>Fête nationale du vélo (dates à vérifier chaque année)</td><td>Événement local, sortie collective, contenus participatifs</td></tr>
<tr><td>Juillet – août</td><td>Départs en vacances, vélos de voyage</td><td>Check-list avant le départ, réparations en itinérance</td></tr>
<tr><td>Septembre</td><td>Rentrée, nouveaux cyclistes, entreprises qui relancent leurs projets</td><td>Moment clé pour l'abonnement entreprise sur LinkedIn ; vélos d'occasion pour la rentrée</td></tr>
<tr><td>Novembre – janvier</td><td>Nuit tôt, pluie, froid</td><td>Éclairage, visibilité, rouler l'hiver ; idées cadeaux (bons d'entretien)</td></tr>
</table>
<p>Ajoutez au calendrier les <strong>temps forts</strong> propres à votre activité : anniversaire de l'entreprise, arrivage de stock, nouveau service, salon professionnel, journée portes ouvertes. Laissez enfin <strong>une place libre par semaine</strong> pour l'actualité ou une réaction à chaud : un calendrier trop rempli ne laisse plus de place à la spontanéité.</p>
<h3>Les outils de planification</h3>
<p>Vous n'avez pas besoin d'un outil coûteux. Trois familles suffisent pour une TPE :</p>
<ul>
<li><strong>Le tableur partagé</strong> (par exemple un classeur en ligne) : simple, gratuit, souple ; idéal pour démarrer et pour garder la colonne « résultat ».</li>
<li><strong>Les outils de programmation intégrés aux réseaux</strong> (par exemple l'espace professionnel des plateformes de Meta pour Instagram et Facebook, la programmation native de LinkedIn) : gratuits, ils permettent de préparer les publications le lundi et de les laisser partir seules.</li>
<li><strong>Les outils de planification multi-réseaux</strong> (par exemple des tableaux de bord de gestion des réseaux sociaux, souvent avec une offre gratuite limitée) : utiles quand on gère plus de trois réseaux ; certains intègrent un assistant d'IA de rédaction.</li>
</ul>
<p>Ajoutez éventuellement un <strong>outil de gestion de tâches</strong> en colonnes (idée, en cours, relu, programmé) si plusieurs personnes interviennent. Avant d'adopter un outil, vérifiez où sont hébergées les données, quels accès vous donnez à vos comptes, et retirez les accès des personnes qui quittent l'entreprise (rappel du Module 3).</p>
<h3>La routine hebdomadaire de Karim</h3>
<ol>
<li><strong>Lundi, 9h00 – 9h30</strong> : bilan rapide de la semaine passée (3 chiffres) et choix des sujets de la semaine dans le calendrier.</li>
<li><strong>Lundi, 9h30 – 11h00</strong> : production avec l'IA (textes, idées de visuels), tournage de la vidéo de la semaine à l'atelier, relecture.</li>
<li><strong>Lundi, 11h00 – 11h30</strong> : programmation des publications de la semaine dans les outils intégrés.</li>
<li><strong>Chaque jour ouvré, 15 minutes</strong> : réponses aux commentaires, messages et avis, en s'aidant des brouillons préparés par l'IA.</li>
<li><strong>Le vendredi</strong> : une story spontanée (coulisses, vélo du jour), sans préparation.</li>
</ol>
<p>Cette routine tient en environ 3 heures. Elle repose sur un principe simple : <strong>produire par lots</strong> (tout préparer en une fois) et <strong>converser en continu</strong> (un peu chaque jour).</p>`,
  },
  {
    title: "4.4 – Générer des idées et planifier avec l'IA",
    content: `<h3>Ce que l'IA fait bien, ce qu'elle fait mal</h3>
<p>Pour l'animation de communauté, un outil d'IA générative (assistant conversationnel de texte) rend de vrais services, à condition de connaître ses limites.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>L'IA est efficace pour…</th><th>L'IA est peu fiable pour…</th></tr>
<tr><td>Proposer beaucoup d'idées de sujets en quelques secondes</td><td>Savoir ce que vos clients pensent vraiment</td></tr>
<tr><td>Structurer un calendrier sous forme de tableau</td><td>Connaître les dates exactes d'événements locaux ou nationaux (elle peut se tromper ou inventer)</td></tr>
<tr><td>Varier les accroches et les formats</td><td>Respecter seule votre ton si vous ne le lui décrivez pas</td></tr>
<tr><td>Équilibrer les fonctions et les piliers</td><td>Vérifier une information technique, juridique ou réglementaire</td></tr>
<tr><td>Décliner un contenu en plusieurs formats</td><td>Juger si une idée est adaptée à votre quartier, à votre image, à votre trésorerie</td></tr>
</table>
<p>Conséquence pratique : <strong>tout ce qui est daté, chiffré ou réglementaire doit être vérifié</strong> à une source fiable avant d'entrer dans le calendrier.</p>
<h3>Méthode en quatre temps</h3>
<h4>Temps 1 – Générer des idées en masse</h4>
<p>Demandez beaucoup d'idées, dans un pilier précis, pour un persona précis. Plus la demande est cadrée, plus les idées sont utilisables.</p>
<p><em>« Pour le pilier "Entretien et sécurité" de Vélos Brindille, propose 25 idées de publications destinées à des cyclistes urbains qui vont travailler à vélo. Pour chaque idée : un titre accrocheur de moins de 10 mots, la question que se pose le cycliste, le format le plus adapté (carrousel, vidéo courte, story, photo). Évite les sujets de compétition sportive. »</em></p>
<p>Variez les angles pour sortir des idées banales : demandez des idées à partir des <strong>questions fréquentes</strong> de vos clients (notées au comptoir), des <strong>erreurs courantes</strong>, des <strong>idées reçues</strong> à corriger, des <strong>comparaisons</strong>, des <strong>histoires</strong> de clients (anonymisées ou avec accord), des <strong>chiffres</strong> de votre activité.</p>
<h4>Temps 2 – Trier</h4>
<p>Passez les idées au crible de trois questions : est-ce <strong>utile ou intéressant</strong> pour le persona ? Ai-je la <strong>matière</strong> (photo, vidéo, savoir) pour le réaliser ? Est-ce <strong>cohérent</strong> avec mon image ? Sur 25 idées, en garder 8 à 10 est un très bon résultat. Gardez les autres dans une « banque d'idées » : elles serviront les semaines creuses.</p>
<h4>Temps 3 – Planifier</h4>
<p>Donnez à l'IA vos idées retenues, vos contraintes et vos temps forts, et demandez un calendrier en tableau. Voici le prompt de Karim pour le mois de septembre :</p>
<p><em>« Tu es planificateur éditorial pour Vélos Brindille, atelier de réparation et vente de vélos d'occasion à Montreuil. Audience : cyclistes urbains de 25 à 45 ans (Instagram, Facebook) et responsables des services généraux d'entreprises voisines (LinkedIn). Intention : remplir l'atelier en septembre et présenter l'abonnement "entretien annuel" aux entreprises. Limites : 3 heures par semaine ; 2 publications Instagram (mardi, jeudi), 1 LinkedIn (mercredi), 1 newsletter le 1er lundi du mois ; 80 % de contenus utiles, 20 % de contenus commerciaux ; aucun prix, aucun chiffre que je n'ai pas fourni. Format : tableau sur 4 semaines avec les colonnes date, réseau, pilier, fonction, format, sujet, accroche, CTA. Ressources : voici mes 10 idées retenues [liste collée] ; temps forts : rentrée des salariés, arrivage de 15 vélos d'occasion le 2e lundi du mois. Exemples : nos avant-après sont nos publications les plus aimées. Données : sur Instagram, nos carrousels sont plus souvent enregistrés que nos photos seules. »</em></p>
<h4>Temps 4 – Vérifier et ajuster</h4>
<p>Passez le calendrier proposé à la grille suivante avant de le reporter dans votre tableur :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Point de contrôle</th><th>Question à se poser</th></tr>
<tr><td>Ligne éditoriale</td><td>Chaque publication sert-elle la promesse et le persona ?</td></tr>
<tr><td>Équilibre</td><td>Les piliers et les cinq fonctions sont-ils répartis ? Pas trois publications commerciales d'affilée ?</td></tr>
<tr><td>Charge</td><td>Le volume tient-il dans le temps réel disponible, réponses comprises ?</td></tr>
<tr><td>Exactitude</td><td>Les dates, événements, chiffres et informations techniques sont-ils vérifiés ?</td></tr>
<tr><td>Temps forts</td><td>La saison et les événements sont-ils anticipés ?</td></tr>
<tr><td>Spontanéité</td><td>Reste-t-il une place libre pour l'actualité ?</td></tr>
<tr><td>Conformité</td><td>Aucune donnée personnelle de client dans le prompt ? Photos de personnes avec autorisation ? Contenus générés signalés lorsque c'est nécessaire (Module 3) ?</td></tr>
</table>
<p>Dans le calendrier de septembre proposé par l'IA, Karim corrige trois points : l'IA avait placé la « journée sans voiture » à une date qu'il n'a pas pu confirmer (il la remplace par un sujet sur l'éclairage) ; elle avait prévu deux publications commerciales le même jour ; elle avait inventé un « taux de satisfaction de 98 % » qu'il supprime, faute de donnée réelle. Ces corrections prennent dix minutes : c'est le prix d'un calendrier fiable.</p>
<h3>Ne pas perdre sa voix</h3>
<p>Une fois le calendrier validé, l'IA prépare un premier jet pour chaque ligne (texte, plan de carrousel, script de vidéo de 30 secondes). Rappelez-lui votre <strong>ton</strong> (Karim : « chaleureux, direct, un peu d'humour, vouvoiement, pas de jargon sans explication »). Le risque principal est l'<strong>uniformisation</strong> : des textes corrects mais interchangeables. Ajoutez à chaque publication <strong>un détail vrai</strong> que seule votre entreprise connaît (le prénom du mécanicien, une anecdote de la semaine), <strong>relisez à voix haute</strong> et supprimez les formules creuses (« Dans un monde en constante évolution… »).</p>
<p>Enfin, chaque requête consomme de l'énergie (Module 3) : un calendrier mensuel obtenu en une demande bien construite est plus efficace et plus sobre que vingt demandes improvisées. Le recyclage va dans le même sens.</p>`,
  },
];
