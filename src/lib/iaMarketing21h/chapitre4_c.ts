import type { CourseChapter } from "../courseContent";

/** Support RS7439 IA & marketing de contenus – 21 h : sections 4.9 à 4.12. */
export const SECTIONS_4_C: CourseChapter["sections"] = [
  {
    title: "4.9 – Communauté B2B sur LinkedIn, groupes et newsletters",
    content: `<h3>Animer une communauté professionnelle</h3>
<p>Pour vendre l'abonnement « entretien annuel » aux entreprises voisines, Karim s'adresse à des décideurs : dirigeants de PME, responsables des services généraux, des ressources humaines ou de la responsabilité sociétale. Ils sont surtout présents sur <strong>LinkedIn</strong>, où les codes diffèrent d'Instagram : on y attend de l'expertise, des retours d'expérience, des chiffres sourcés et un ton professionnel.</p>
<ul>
<li><strong>Le profil personnel avant la page</strong> : sur LinkedIn, les publications d'une personne circulent généralement mieux que celles d'une page d'entreprise. Karim publie depuis son profil et partage ensuite sur la page de Vélos Brindille.</li>
<li><strong>Des sujets utiles aux entreprises</strong> : vélos de fonction immobilisés par une panne, sécurité des salariés qui viennent à vélo, aménagement d'un local à vélos, aides à la mobilité (toujours vérifiées à la source officielle avant publication).</li>
<li><strong>La preuve</strong> : retour d'une entreprise cliente, avec son accord écrit ; coulisses d'une intervention sur site.</li>
<li><strong>La conversation</strong> : commenter avec pertinence les publications des entreprises et associations du territoire (club d'entreprises, collectivité, réseau de commerçants). Un commentaire utile sous la publication d'un autre vaut souvent mieux qu'une publication de plus.</li>
</ul>
<p>Prompt type : <em>« Rédige 3 versions d'une publication LinkedIn de 1 000 caractères maximum, depuis le profil d'un gérant d'atelier vélo à Montreuil, à destination de responsables des services généraux. Sujet : ce qu'un entretien annuel évite comme pannes sur une flotte de vélos de salariés. Ton professionnel et concret, une question finale ouverte, pas d'émojis en excès, aucun chiffre que je n'ai pas fourni. »</em></p>
<p>Si Karim envoie des messages de prospection sur LinkedIn, il respecte les règles vues au Module 3 et approfondies au Module 5 : messages personnalisés, en lien avec la fonction de la personne, sans automatisation massive interdite par la plateforme.</p>
<h3>Les groupes</h3>
<p>Un <strong>groupe</strong> (Facebook, LinkedIn, messagerie) réunit des personnes autour d'un intérêt commun. Deux usages pour une TPE :</p>
<ul>
<li><strong>participer</strong> aux groupes existants (groupe du quartier, groupe d'entraide de cyclistes de la ville) en apportant de l'aide, sans publicité non sollicitée, conformément aux règles de chaque groupe ;</li>
<li><strong>créer</strong> son propre groupe, par exemple « Cyclistes de Montreuil, entraide et sorties », animé par l'atelier. C'est exigeant : il faut publier, accueillir les nouveaux membres et modérer chaque semaine. À n'ouvrir que si le temps disponible le permet.</li>
</ul>
<h3>La newsletter : une communauté qui vous appartient</h3>
<p>Vos abonnés sur les réseaux dépendent des règles des plateformes. Une liste d'adresses électroniques, constituée légalement, vous appartient. La <strong>newsletter</strong> (lettre d'information) est donc un pilier durable de l'animation.</p>
<ul>
<li><strong>Consentement</strong> : pour des particuliers, l'envoi de prospection par courriel suppose leur accord préalable (article L. 34-5 du Code des postes et des communications électroniques), sauf exception pour des clients existants et des produits analogues ; pour des professionnels, il suffit en principe de les informer et de leur permettre de s'opposer, si le message est en rapport avec leur profession (doctrine de la CNIL).</li>
<li><strong>Information et désinscription</strong> : chaque envoi comporte un lien de désinscription simple ; le formulaire d'inscription indique la finalité et renvoie vers la politique de confidentialité.</li>
<li><strong>Rythme</strong> : un envoi mensuel régulier vaut mieux que des envois irréguliers.</li>
<li><strong>Contenu</strong> : le contenu pilier du mois, une coulisse, une offre, une question à laquelle on peut répondre par retour de courriel.</li>
</ul>
<p>LinkedIn propose aussi un format de lettre d'information publié depuis un profil ou une page : Karim l'utilise une fois par mois pour la cible entreprises, en reprenant le sujet LinkedIn du mois sous une forme plus longue.</p>`,
  },
  {
    title: "4.10 – Mesurer l'engagement et ajuster l'animation",
    content: `<h3>Quelques indicateurs suffisent</h3>
<p>Un <strong>KPI</strong> (de l'anglais <em>key performance indicator</em>, indicateur clé de performance) est un chiffre suivi dans le temps pour savoir si l'on progresse vers un objectif. Pour l'animation de communauté, cinq indicateurs suffisent à une TPE :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Indicateur</th><th>Ce qu'il mesure</th><th>Où le trouver</th></tr>
<tr><td>Portée (personnes touchées)</td><td>Combien de personnes ont vu la publication</td><td>Statistiques intégrées de chaque réseau</td></tr>
<tr><td>Taux d'engagement</td><td>La part des personnes touchées qui ont réagi</td><td>Calcul simple (ci-dessous)</td></tr>
<tr><td>Enregistrements et partages</td><td>L'utilité perçue du contenu</td><td>Statistiques de la publication</td></tr>
<tr><td>Délai moyen de réponse</td><td>La qualité de votre conversation</td><td>Messagerie professionnelle, relevé manuel</td></tr>
<tr><td>Actions utiles</td><td>Réservations, clics vers le site, demandes de devis, inscriptions à la newsletter</td><td>Outil de réservation, statistiques du site, fiche Google</td></tr>
</table>
<p><strong>Taux d'engagement</strong> = (réactions + commentaires + partages + enregistrements) ÷ personnes touchées × 100. Exemple : un carrousel touche 800 personnes et obtient 40 réactions, 12 commentaires, 4 partages et 24 enregistrements, soit 80 interactions : taux d'engagement de 10 %. Les modes de calcul varient d'un outil à l'autre : gardez toujours la même formule pour comparer vos publications entre elles.</p>
<h3>Analyser avec l'IA</h3>
<p>Une fois par mois, Karim exporte ou recopie dans son tableur les chiffres de ses publications (sans aucune donnée personnelle d'abonné) et demande à l'IA : <em>« Voici les résultats de mes 12 publications du mois (tableau collé). Identifie les 3 qui ont le mieux fonctionné et les 3 moins bonnes en taux d'engagement, propose des hypothèses sur les raisons (format, pilier, jour, accroche) et 3 ajustements à tester le mois prochain. Distingue ce qui est prouvé par les chiffres de ce qui est une hypothèse. »</em> L'IA aide à repérer des tendances ; avec si peu de publications, ses conclusions restent des <strong>pistes à tester</strong>, pas des certitudes.</p>
<h3>La boucle d'amélioration</h3>
<ol>
<li><strong>Mesurer</strong> chaque mois les cinq indicateurs.</li>
<li><strong>Comparer</strong> par pilier, par format et par fonction.</li>
<li><strong>Décider</strong> un ou deux ajustements (plus de carrousels, déplacer la publication du mardi au mercredi, une question finale systématique).</li>
<li><strong>Tester</strong> pendant un mois, puis recommencer.</li>
</ol>
<p>Au bout de trois mois, Karim constate que les vidéos de coulisses touchent le plus de monde, que les carrousels d'entretien sont les plus enregistrés, et que les réservations en ligne progressent les semaines où il publie les créneaux libres le jeudi. Il renforce ces formats. Le Module 6 approfondira le tableau de bord, les tests comparatifs et la veille.</p>`,
  },
  {
    title: "4.11 – Quiz corrigé du chapitre",
    content: `<p>Dix questions, une seule bonne réponse par question. Répondez sans regarder le cours, puis comparez avec la correction.</p>
<h4>Question 1</h4>
<p>Qu'est-ce qui distingue une communauté d'une audience ?</p>
<p>A. Le nombre d'abonnés<br>B. Les membres d'une communauté interagissent avec vous et entre eux<br>C. Une communauté est forcément payante<br>D. Aucune différence</p>
<h4>Question 2</h4>
<p>Combien de piliers de contenu conviennent en général à une TPE ?</p>
<p>A. 1<br>B. 3 à 5<br>C. 10 à 12<br>D. Autant que de publications</p>
<h4>Question 3</h4>
<p>Karim dispose de 3 heures par semaine. Quel rythme est le plus pertinent ?</p>
<p>A. Une publication par jour sur chaque réseau pendant un mois<br>B. Un rythme modeste mais tenu toute l'année, y compris en saison haute<br>C. Publier seulement quand l'atelier est calme<br>D. Laisser l'IA publier automatiquement</p>
<h4>Question 4</h4>
<p>L'IA propose un calendrier contenant la date d'un événement national. Que faites-vous ?</p>
<p>A. Vous la reprenez telle quelle<br>B. Vous la vérifiez à une source fiable avant de l'intégrer<br>C. Vous supprimez tous les événements<br>D. Vous demandez à l'IA si elle est sûre et vous la croyez</p>
<h4>Question 5</h4>
<p>Qu'est-ce que recycler un contenu ?</p>
<p>A. Publier le même texte sur tous les réseaux le même jour<br>B. Décliner un contenu solide en d'autres formats, pour d'autres publics et à d'autres moments<br>C. Supprimer les anciennes publications<br>D. Copier le contenu d'un concurrent</p>
<h4>Question 6</h4>
<p>Une cliente publie une photo d'elle sur son vélo rénové en identifiant l'atelier. Pouvez-vous la republier ?</p>
<p>A. Oui, l'identification vaut autorisation<br>B. Oui, si vous la recadrez<br>C. Seulement avec son accord, en la créditant<br>D. Jamais</p>
<h4>Question 7</h4>
<p>Quelle règle s'applique aux réponses aux commentaires préparées par l'IA ?</p>
<p>A. Elles peuvent être publiées sans relecture si la consigne est bonne<br>B. Elles sont relues par un humain : exactitude, ton, engagements, personnalisation, confidentialité<br>C. Elles doivent toujours dépasser 200 mots<br>D. Elles doivent contenir le nom complet du client</p>
<h4>Question 8</h4>
<p>Un client écrit une critique argumentée et vive sous une publication. Que faites-vous ?</p>
<p>A. Vous la supprimez<br>B. Vous répondez calmement, reconnaissez le ressenti, vérifiez les faits et proposez une solution en privé<br>C. Vous répondez point par point pour prouver qu'il a tort<br>D. Vous bloquez le client</p>
<h4>Question 9</h4>
<p>Pour obtenir rapidement des avis Google, un ami propose de faire rédiger 20 avis par une IA. C'est :</p>
<p>A. une bonne idée pour démarrer<br>B. acceptable si les avis sont positifs mais modérés<br>C. une pratique commerciale trompeuse, interdite par le Code de la consommation<br>D. autorisé si on les publie depuis des comptes différents</p>
<h4>Question 10</h4>
<p>Une publication touche 500 personnes et obtient 35 interactions. Son taux d'engagement est :</p>
<p>A. 3,5 %<br>B. 7 %<br>C. 14 %<br>D. 35 %</p>
<h3>Correction</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>L'audience voit vos contenus ; la communauté réagit, échange et recommande. Le community management fait passer de l'une à l'autre.</td></tr>
<tr><td>2</td><td>B</td><td>3 à 5 piliers permettent de varier sans se disperser et rendent l'activité lisible.</td></tr>
<tr><td>3</td><td>B</td><td>La régularité compte plus que le volume. Un rythme fixé selon le temps réel tient pendant les périodes chargées.</td></tr>
<tr><td>4</td><td>B</td><td>L'IA peut se tromper ou inventer des dates ; tout élément daté, chiffré ou réglementaire est vérifié.</td></tr>
<tr><td>5</td><td>B</td><td>Le recyclage combine formats, séquençage et multicanal ; il fait gagner du temps et touche de nouveaux publics.</td></tr>
<tr><td>6</td><td>C</td><td>La photo relève du droit d'auteur de la cliente et de son droit à l'image : accord écrit conservé, crédit, retrait possible à tout moment.</td></tr>
<tr><td>7</td><td>B</td><td>L'IA prépare un brouillon, l'humain valide. Si un agent répond directement au public, l'article 50 du règlement (UE) 2024/1689 impose en outre d'indiquer qu'il s'agit d'une IA.</td></tr>
<tr><td>8</td><td>B</td><td>Supprimer une critique légitime l'amplifie ; la réponse publique s'adresse aussi aux futurs clients.</td></tr>
<tr><td>9</td><td>C</td><td>Les faux avis sont une pratique commerciale trompeuse (Code de la consommation, directive (UE) 2019/2161), contrôlée par la DGCCRF, et interdits par les plateformes.</td></tr>
<tr><td>10</td><td>B</td><td>35 ÷ 500 × 100 = 7 %. On garde toujours la même formule pour comparer ses publications.</td></tr>
</table>`,
  },
  {
    title: "4.12 – Cas pratique corrigé et grille d'auto-évaluation",
    content: `<h3>Consigne</h3>
<p>Vous accompagnez Karim BENALI (Vélos Brindille) pour le mois d'octobre. Rappel : 3 heures par semaine, Instagram, Facebook, LinkedIn, fiche Google, newsletter mensuelle ; objectifs : réservations d'entretien et abonnement « entretien annuel » pour les entreprises. Le contenu pilier du mois est une vidéo de 4 minutes : « Rouler l'hiver : éclairage, freins, pneus ».</p>
<ol>
<li>Rédigez le prompt permettant d'obtenir un calendrier de 4 semaines.</li>
<li>Proposez le rythme de publication et justifiez-le.</li>
<li>Établissez un plan de recyclage de la vidéo en 6 déclinaisons (format, réseau, fonction, semaine).</li>
<li>Rédigez une question ouverte et un sondage en story.</li>
<li>Rédigez la consigne permanente de l'assistant de réponses (5 éléments au moins).</li>
<li>Commentaire reçu : « Vous m'aviez dit 3 jours, ça fait une semaine que j'attends mon vélo. » Proposez la réponse relue.</li>
<li>Indiquez trois indicateurs que vous suivrez en fin de mois.</li>
</ol>
<h3>Corrigé</h3>
<h4>1. Prompt</h4>
<p>« Tu es planificateur éditorial pour Vélos Brindille, atelier vélo à Montreuil. Audience : cyclistes urbains de 25 à 45 ans (Instagram, Facebook) et responsables des services généraux (LinkedIn). Intention : remplir l'atelier avant l'hiver et présenter l'abonnement entreprise. Limites : 3 heures par semaine, 2 publications Instagram, 1 LinkedIn, 1 newsletter, 80 % de contenus utiles, aucun prix ni chiffre non fourni. Format : tableau sur 4 semaines (date, réseau, pilier, fonction, format, sujet, accroche, CTA). Ressources : vidéo pilier "Rouler l'hiver" ; changement d'heure fin octobre. Exemples : nos avant-après sont les plus aimés. Données : nos carrousels sont les plus enregistrés. »</p>
<h4>2. Rythme</h4>
<p>Instagram mardi et jeudi, LinkedIn mercredi, fiche Google tous les 15 jours, newsletter le premier lundi : volume tenable en 3 heures, réponses comprises, et régulier.</p>
<h4>3. Plan de recyclage</h4>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Déclinaison</th><th>Réseau</th><th>Fonction</th><th>Semaine</th></tr>
<tr><td>Extrait de 30 secondes sur l'éclairage</td><td>Instagram, Facebook</td><td>Information</td><td>S1</td></tr>
<tr><td>Carrousel « Check-list hiver en 7 points »</td><td>Instagram</td><td>Information</td><td>S2</td></tr>
<tr><td>Publication « La sécurité de vos salariés cyclistes quand la nuit tombe à 18 h »</td><td>LinkedIn</td><td>Information (B2B)</td><td>S2</td></tr>
<tr><td>Actualité « Révision hiver » avec lien de réservation</td><td>Fiche Google</td><td>Conversion</td><td>S3</td></tr>
<tr><td>Sujet principal de la newsletter avec la vidéo complète</td><td>Newsletter</td><td>Information et conversion</td><td>S1 (novembre)</td></tr>
<tr><td>Story quiz « Vrai ou faux : on peut rouler sans lumière en ville éclairée »</td><td>Instagram</td><td>Engagement</td><td>S4</td></tr>
</table>
<h4>4. Interaction</h4>
<p>Question : « Qu'est-ce qui vous décourage le plus de rouler l'hiver ? » Sondage : « Votre éclairage : sur batterie, à piles, à dynamo, je n'en ai pas ? »</p>
<h4>5. Consigne permanente</h4>
<p>Ton chaleureux et vouvoiement ; 60 mots maximum ; structure remercier, répondre, proposer une suite ; interdits : promettre délai, prix, geste commercial, avis technique sans avoir vu le vélo ; règle d'escalade pour les réclamations ; aucune donnée personnelle ; aucune publication sans relecture.</p>
<h4>6. Réponse relue</h4>
<p>« Bonjour, vous avez raison, nous vous avions annoncé 3 jours et nous sommes en retard : toutes nos excuses. Une pièce commandée n'est pas arrivée à temps et nous aurions dû vous prévenir. Pouvez-vous nous écrire en message privé ? Karim vous rappelle aujourd'hui pour faire le point. » Karim vérifie d'abord le dossier et rappelle effectivement le client.</p>
<h4>7. Indicateurs</h4>
<p>Taux d'engagement par publication, délai moyen de réponse aux messages, nombre de réservations en ligne du mois (et, pour LinkedIn, nombre de demandes d'information sur l'abonnement).</p>
<h3>Barème (sur 20 points)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Points</th></tr>
<tr><td>Prompt complet (7 éléments, contraintes et interdits)</td><td>4</td></tr>
<tr><td>Rythme réaliste et justifié par le temps disponible</td><td>2</td></tr>
<tr><td>Recyclage : 6 déclinaisons variées, adaptées, séquencées, avec fonctions</td><td>4</td></tr>
<tr><td>Question et sondage simples, sincères, sans appât à l'engagement</td><td>2</td></tr>
<tr><td>Consigne permanente avec ton, longueur, interdits, escalade, relecture</td><td>3</td></tr>
<tr><td>Réponse relue : reconnaissance, pas de justification longue, suite concrète, aucune donnée personnelle</td><td>3</td></tr>
<tr><td>Indicateurs pertinents et mesurables</td><td>2</td></tr>
<tr><td><strong>Total</strong></td><td><strong>20</strong></td></tr>
</table>
<p><strong>Lecture du résultat</strong> : 16 points et plus, compétence C4 acquise pour ce cas ; de 12 à 15, à consolider ; moins de 12, reprendre les sections 4.3 à 4.8. Une réponse publiée sans relecture, une promesse de geste commercial ou des avis fabriqués rendent le cas non acquis.</p>
<h3>Grille d'auto-évaluation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Acquis</th><th>À consolider</th><th>Non acquis</th></tr>
<tr><td>Je sais définir 3 à 5 piliers de contenu reliés à ma ligne éditoriale</td><td></td><td></td><td></td></tr>
<tr><td>Je sais équilibrer les cinq fonctions des publications</td><td></td><td></td><td></td></tr>
<tr><td>Je sais construire avec l'IA un calendrier réaliste, saisonnier, vérifié</td><td></td><td></td><td></td></tr>
<tr><td>Je sais décliner un contenu pilier en plusieurs formats et réseaux</td><td></td><td></td><td></td></tr>
<tr><td>Je sais stimuler l'interaction et republier un contenu client avec son accord</td><td></td><td></td><td></td></tr>
<tr><td>Je sais rédiger une consigne permanente et relire les réponses de l'IA</td><td></td><td></td><td></td></tr>
<tr><td>Je sais modérer et répondre à une critique ou à un avis négatif</td><td></td><td></td><td></td></tr>
<tr><td>Je connais les règles sur les avis en ligne et la transparence des agents d'IA</td><td></td><td></td><td></td></tr>
<tr><td>Je sais animer une communauté B2B et une newsletter conforme</td><td></td><td></td><td></td></tr>
<tr><td>Je sais calculer un taux d'engagement et en tirer des ajustements</td><td></td><td></td><td></td></tr>
</table>`,
  },
];
