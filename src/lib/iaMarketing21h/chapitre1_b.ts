import type { CourseChapter } from "../courseContent";

/** Support RS7439 IA & marketing de contenus – 21 h : sections 1.4 à 1.7. */
export const SECTIONS_1_B: CourseChapter["sections"] = [
  {
    title: "1.4 – Le parcours client : du besoin à la recommandation",
    content: `<h3>Pourquoi cartographier le parcours client</h3>
<p>Le <strong>parcours client</strong> décrit les étapes par lesquelles passe une personne entre le moment où un besoin apparaît et le moment où elle devient un client fidèle, voire un prescripteur. Chaque étape appelle un type de contenu différent. Publier uniquement des promotions, c'est ne parler qu'aux personnes déjà prêtes à acheter ; publier uniquement des conseils, c'est oublier de proposer l'achat.</p>
<h3>Les cinq étapes</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Étape</th><th>Question du client</th><th>Contenus utiles</th><th>Point de contact chez Vélos Brindille (Léa)</th></tr>
<tr><td>1. Prise de conscience</td><td>« J'ai un problème, ou une envie »</td><td>Conseils, vidéos pédagogiques, réponses aux questions fréquentes</td><td>Une vidéo courte « 3 signes que vos freins sont usés » vue sur Instagram</td></tr>
<tr><td>2. Considération</td><td>« Quelles solutions existent ? Qui peut m'aider ? »</td><td>Comparatifs, coulisses, présentation des prestations, avis</td><td>Recherche « réparation vélo Montreuil » sur la carte ; lecture des avis</td></tr>
<tr><td>3. Décision</td><td>« Pourquoi eux ? Combien ? Quand ? »</td><td>Informations pratiques, tarifs indicatifs, réservation simple, garanties</td><td>Réservation d'un créneau depuis la fiche ou le site</td></tr>
<tr><td>4. Expérience et fidélisation</td><td>« Ai-je bien fait ? »</td><td>Explications après la réparation, rappels d'entretien, newsletter</td><td>Message de suivi, conseil d'entretien saisonnier</td></tr>
<tr><td>5. Recommandation</td><td>« Est-ce que j'en parle ? »</td><td>Demande d'avis, contenus partageables, parrainage</td><td>Avis laissé sur la fiche, partage dans le groupe de quartier</td></tr>
</table>
<p>On rencontre aussi ce parcours sous forme d'<strong>entonnoir</strong> (en anglais <em>funnel</em>) : beaucoup de personnes en haut (découverte), moins au milieu (considération), encore moins en bas (achat). Le chapitre 5 reviendra sur l'entonnoir d'acquisition.</p>
<h3>Le parcours B2B est plus long</h3>
<p>Pour Thomas, responsable des services généraux, le parcours comporte des étapes supplémentaires : il doit <strong>convaincre sa direction</strong>, obtenir un <strong>devis</strong>, vérifier les <strong>conditions</strong> (fréquence des passages, assurance, facturation) et parfois comparer plusieurs prestataires. Plusieurs personnes interviennent dans la décision. Les contenus doivent donc l'aider à argumenter en interne : une page qui explique l'offre en termes simples, un exemple de déroulé d'une journée d'entretien sur site, des témoignages d'autres entreprises lorsque Karim en aura.</p>
<h3>Repérer les « points de friction » avec l'IA</h3>
<p>Un point de friction est un moment où le client hésite, abandonne ou se plaint. L'IA aide à les repérer à partir de vos données.</p>
<p><em>« Voici 40 avis clients anonymisés de mon atelier vélo et la liste des questions fréquentes reçues par message. Classe chaque élément selon l'étape du parcours client concernée (prise de conscience, considération, décision, expérience, recommandation). Pour chaque étape, indique les points de friction cités et le nombre d'occurrences. Ne fais aucune supposition au-delà des textes fournis. Présente le résultat sous forme de tableau. »</em></p>
<p><strong>Commentaire</strong> : le prompt fournit la matière (les avis), impose une grille de classement connue, demande un comptage (qui permet de hiérarchiser) et interdit l'extrapolation. Karim obtient trois frictions principales : l'attente au printemps (étape expérience), l'absence de réservation en ligne visible sur Instagram (étape décision) et l'absence de tarifs indicatifs sur le site (étape décision). Il vérifie le comptage sur un échantillon de dix avis : l'IA peut se tromper en comptant.</p>
<h3>À retenir</h3>
<ul>
<li>Chaque étape du parcours appelle un contenu et un point de contact différents.</li>
<li>Le parcours B2B implique plusieurs décideurs : vos contenus doivent armer votre interlocuteur.</li>
<li>Les avis et questions fréquentes, analysés avec l'IA, révèlent les points de friction à corriger avant de produire davantage de contenus.</li>
</ul>`,
  },
  {
    title: "1.5 – L'analyse concurrentielle assistée par l'IA",
    content: `<h3>Qui sont vos concurrents</h3>
<p>On distingue trois familles :</p>
<ul>
<li><strong>Les concurrents directs</strong> : même offre, même clientèle, même zone. Pour Vélos Brindille : les autres ateliers de réparation de Montreuil et des communes voisines.</li>
<li><strong>Les concurrents indirects</strong> : une autre solution au même besoin. Les grandes enseignes de sport qui disposent d'un atelier, les réparateurs mobiles qui se déplacent à domicile, les ateliers associatifs d'autoréparation.</li>
<li><strong>Les substituts</strong> : une solution qui rend le besoin moins pressant. Les tutoriels vidéo de réparation, les vélos en libre-service, les abonnements de location longue durée qui incluent l'entretien.</li>
</ul>
<p>Pour l'abonnement B2B, la concurrence est différente : prestataires d'entretien de flottes de vélos, offres de location de vélos de fonction avec entretien inclus, et parfois… l'absence de service, qui reste l'option la plus courante dans les petites entreprises.</p>
<h3>Ce que l'IA peut faire, et ce qu'elle ne doit pas faire</h3>
<p>Demander directement « Quels sont mes concurrents à Montreuil ? » est risqué : l'assistant peut inventer des noms d'ateliers, des adresses, des prix ou des notes moyennes. Même un outil connecté au web peut mal lire une page, mélanger deux établissements ou s'appuyer sur une information périmée. La bonne démarche consiste à <strong>utiliser l'IA pour la méthode et la synthèse</strong>, et à <strong>collecter vous-même les faits</strong>.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Étape</th><th>Qui la réalise</th><th>Outil</th></tr>
<tr><td>Définir les critères de comparaison</td><td>Vous, avec l'aide de l'IA</td><td>Assistant conversationnel</td></tr>
<tr><td>Repérer les concurrents</td><td>Vous</td><td>Moteur de recherche, cartes en ligne, annuaires professionnels, réseaux sociaux</td></tr>
<tr><td>Relever les informations</td><td>Vous</td><td>Tableau (tableur), captures d'écran datées</td></tr>
<tr><td>Synthétiser, repérer les points communs et les manques</td><td>L'IA, sur votre tableau</td><td>Assistant conversationnel</td></tr>
<tr><td>Interpréter et décider</td><td>Vous</td><td>—</td></tr>
</table>
<h3>Prompt 1 – Construire la grille de comparaison</h3>
<p><em>« Je dirige un atelier de réparation et de vente de vélos d'occasion à Montreuil. Je veux comparer cinq concurrents sur leur marketing de contenus. Propose-moi une grille de critères observables sans contacter les concurrents, organisée en quatre familles : offre, présence en ligne, contenus publiés, réputation. Pour chaque critère, indique où trouver l'information. Format : tableau. Ne cite aucun concurrent. »</em></p>
<p><strong>Commentaire</strong> : on demande une méthode, pas des faits. La consigne « ne cite aucun concurrent » écarte le risque d'hallucination sur les noms. La précision « observables sans contacter » reste dans un cadre loyal : on observe ce qui est public, on ne se fait pas passer pour un client pour obtenir des informations.</p>
<h3>Le tableau de veille de Karim</h3>
<p>Karim relève lui-même les informations sur quatre concurrents (noms fictifs ici), avec la date d'observation :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Atelier A (direct)</th><th>Atelier B (direct)</th><th>Enseigne C (indirect)</th><th>Réparateur mobile D (indirect)</th></tr>
<tr><td>Offre</td><td>Réparation, vélos neufs</td><td>Réparation, vélos à assistance électrique</td><td>Réparation en magasin, gros volume</td><td>Réparation à domicile ou au bureau</td></tr>
<tr><td>Tarifs affichés</td><td>Oui, grille complète</td><td>Non</td><td>Oui</td><td>Oui, déplacement facturé</td></tr>
<tr><td>Réservation en ligne</td><td>Oui</td><td>Non</td><td>Oui</td><td>Oui</td></tr>
<tr><td>Réseaux actifs</td><td>Instagram (2 publications par semaine)</td><td>Facebook (peu actif)</td><td>Comptes nationaux</td><td>Instagram, LinkedIn</td></tr>
<tr><td>Type de contenus</td><td>Photos de vélos neufs</td><td>Promotions</td><td>Publicités nationales</td><td>Vidéos d'interventions en entreprise</td></tr>
<tr><td>Ton</td><td>Neutre</td><td>Commercial</td><td>Institutionnel</td><td>Décontracté, pédagogique</td></tr>
<tr><td>Avis : points forts</td><td>Choix, accueil</td><td>Compétence sur l'électrique</td><td>Disponibilité des pièces</td><td>Pratique, ponctuel</td></tr>
<tr><td>Avis : points faibles</td><td>Délais</td><td>Prix jugés élevés</td><td>Accueil impersonnel</td><td>Prix du déplacement</td></tr>
<tr><td>Offre entreprises</td><td>Non</td><td>Non</td><td>Non visible</td><td>Oui, mise en avant</td></tr>
</table>
<h3>Prompt 2 – Synthétiser le tableau</h3>
<p><em>« Voici mon tableau de comparaison de quatre concurrents, relevé le [date]. Mon atelier : réparation rapide, explication des réparations, vélos d'occasion révisés, prix jugés justes dans les avis, pas de réservation en ligne visible, pas d'offre entreprises publiée. 1) Identifie les points communs des concurrents. 2) Identifie ce qu'aucun d'eux ne fait ou fait mal. 3) Propose trois angles de différenciation pour mes contenus, chacun justifié par une ligne précise du tableau. Ne t'appuie que sur le tableau. »</em></p>
<p><strong>Commentaire</strong> : chaque proposition doit être reliée à une donnée du tableau, ce qui rend la réponse vérifiable. L'IA fait ressortir trois angles : la <strong>pédagogie</strong> (personne n'explique l'entretien en vidéo, sauf le réparateur mobile pour les entreprises), le <strong>vélo d'occasion révisé</strong> (personne n'en parle) et un <strong>service entreprises de proximité</strong> (un seul concurrent, mobile, avec un déplacement facturé).</p>
<h3>Vérifier les sources : la méthode</h3>
<ol>
<li><strong>Exiger la source</strong> : quand l'outil affirme un fait, demandez « Quelle est ta source exacte ? Donne le lien. »</li>
<li><strong>Ouvrir la source</strong> : vérifiez que la page existe, qu'elle dit bien ce que l'IA lui attribue, et qu'elle est datée.</li>
<li><strong>Croiser</strong> : un fait important doit être confirmé par au moins deux sources indépendantes, idéalement une source primaire (le site de l'entreprise, un organisme public, une fédération professionnelle).</li>
<li><strong>Dater</strong> : notez la date de vos observations ; les prix, horaires et offres changent.</li>
<li><strong>Distinguer</strong> dans vos documents ce qui est un <strong>fait vérifié</strong>, une <strong>hypothèse</strong> et une <strong>interprétation</strong>.</li>
</ol>
<p><strong>Exemple</strong> : l'assistant de Karim affirme qu'« un tiers des actifs de Seine-Saint-Denis vont au travail à vélo ». Aucune source n'est fournie. Karim cherche le chiffre dans les publications de l'INSEE et des collectivités : il trouve des données très différentes et ne retient que celles qu'il peut citer, avec leur date. Le chiffre de l'IA est supprimé.</p>
<h3>Les limites éthiques et juridiques de la veille</h3>
<ul>
<li>Observer les contenus publics d'un concurrent est légitime ; copier ses textes, ses photos ou sa charte graphique ne l'est pas (droit d'auteur, concurrence déloyale).</li>
<li>Ne vous faites pas passer pour un client pour obtenir des informations commerciales.</li>
<li>Ne collez pas dans une IA des documents confidentiels obtenus d'un concurrent ou des données personnelles de ses clients (par exemple les noms des auteurs d'avis).</li>
<li>Ne dénigrez pas un concurrent dans vos contenus : la comparaison doit rester loyale et vérifiable.</li>
</ul>`,
  },
  {
    title: "1.6 – Auditer sa présence en ligne : référencement local, réseaux sociaux, avis",
    content: `<h3>Pourquoi un audit avant de produire</h3>
<p>Produire plus de contenus ne sert à rien si la fiche d'établissement affiche de mauvais horaires, si le lien du site est cassé ou si des avis négatifs restent sans réponse depuis un an. L'<strong>audit de présence</strong> fait l'inventaire de ce qui existe, repère ce qui bloque et fixe un point de départ chiffré, indispensable pour mesurer vos progrès au chapitre 6.</p>
<h3>Le référencement local</h3>
<p>Le <strong>SEO</strong> (de l'anglais <em>search engine optimization</em>, optimisation pour les moteurs de recherche) regroupe les actions qui améliorent la visibilité naturelle (non payante) dans les résultats de recherche. Le <strong>SEO local</strong> concerne les recherches liées à un lieu : « réparation vélo Montreuil », « atelier vélo près de moi ». Il repose principalement sur :</p>
<ul>
<li>une <strong>fiche d'établissement</strong> complète et exacte (Google Business Profile, et ses équivalents sur d'autres services de cartes) : catégorie principale juste, horaires, téléphone, lien vers le site, photos réelles, description, services ;</li>
<li>la <strong>cohérence des coordonnées</strong> partout où l'entreprise apparaît : même nom, même adresse, même téléphone sur la fiche, le site, les réseaux et les annuaires ;</li>
<li>les <strong>avis</strong> : leur nombre, leur régularité, leur contenu et vos réponses ;</li>
<li>un <strong>site</strong> qui mentionne clairement l'activité et la ville, avec une page par prestation importante et des informations pratiques à jour.</li>
</ul>
<h3>La grille d'audit</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Domaine</th><th>Points de contrôle</th><th>Constat chez Vélos Brindille</th></tr>
<tr><td>Fiche d'établissement</td><td>Catégorie, horaires (dont jours fériés), lien, photos récentes, description, services, prise de rendez-vous</td><td>Horaires d'été non mis à jour ; 6 photos datant de l'ouverture ; pas de lien de réservation</td></tr>
<tr><td>Cohérence des coordonnées</td><td>Nom, adresse, téléphone identiques partout</td><td>Ancien numéro sur la page Facebook</td></tr>
<tr><td>Site vitrine</td><td>Activité et ville visibles, page par prestation, tarifs indicatifs, affichage sur téléphone, mentions légales</td><td>Une seule page ; pas de tarifs ; pas de page entreprises</td></tr>
<tr><td>Instagram</td><td>Biographie claire, lien utile, régularité, formats, interactions</td><td>Publication irrégulière (3 en deux mois) ; biographie sans mention de Montreuil</td></tr>
<tr><td>Facebook</td><td>Informations à jour, activité, groupes locaux</td><td>Page peu active ; ancien numéro</td></tr>
<tr><td>LinkedIn</td><td>Page entreprise complète, publications, profil du dirigeant</td><td>Page créée mais vide ; profil de Karim sans mention de l'atelier</td></tr>
<tr><td>Avis</td><td>Nombre, note, rythme, réponses, thèmes récurrents</td><td>Bonne note globale ; aucun avis n'a reçu de réponse ; plusieurs mentions de l'attente au printemps</td></tr>
</table>
<h3>L'IA au service de l'audit</h3>
<p>L'IA aide à préparer et à analyser, pas à constater à votre place :</p>
<ul>
<li><strong>Préparer la grille</strong> adaptée à votre secteur (« Propose une grille d'audit de présence en ligne pour un atelier de réparation de vélos, en 25 points de contrôle maximum, classés par priorité »).</li>
<li><strong>Analyser vos avis</strong> que vous lui fournissez sans le nom de leurs auteurs : thèmes, tonalité, mots employés par les clients (précieux pour vos futurs contenus).</li>
<li><strong>Proposer des réponses aux avis</strong>, que vous relisez et personnalisez avant publication.</li>
<li><strong>Relire une biographie ou une description de fiche</strong> et proposer des variantes plus claires.</li>
</ul>
<p><strong>Prompt commenté – réponse à un avis négatif</strong> : <em>« Voici un avis client : "Bon travail mais 10 jours d'attente en avril, c'est long." Rédige trois propositions de réponse publique de 50 mots maximum, ton cordial et professionnel, signées Karim. Remercie, reconnais le délai sans te justifier longuement, indique la mesure prise (réservation en ligne de créneaux d'entretien de printemps). N'invente aucune autre mesure. »</em> Karim choisit une proposition et l'adapte : il ajoute un détail réel sur la réparation effectuée, ce que l'IA ne pouvait pas connaître.</p>
<h3>Les règles à respecter sur les avis</h3>
<p>Le Code de la consommation interdit les pratiques commerciales trompeuses, dont la publication ou la commande de faux avis. Les plateformes doivent informer sur leurs procédés de contrôle des avis. Concrètement :</p>
<ul>
<li>ne rédigez pas d'avis vous-même, et ne demandez pas à une IA d'en générer ;</li>
<li>n'achetez pas d'avis et ne conditionnez pas une réduction à un avis positif ;</li>
<li>vous pouvez <strong>solliciter</strong> des avis auprès de vrais clients, sans orienter leur contenu ;</li>
<li>répondez aux avis négatifs avec courtoisie, sans révéler d'informations personnelles sur le client.</li>
</ul>
<h3>Fixer le point de départ</h3>
<p>Terminez l'audit en notant quelques <strong>indicateurs de départ</strong>, datés : nombre d'abonnés par réseau, fréquence de publication, nombre et note des avis, nombre de demandes d'itinéraire ou d'appels issus de la fiche sur le dernier mois, nombre de réservations. Ces chiffres sont les vôtres : ce sont eux, et non des moyennes trouvées par l'IA, qui serviront de base à vos objectifs.</p>`,
  },
  {
    title: "1.7 – La matrice SWOT et les autres outils d'analyse stratégique",
    content: `<h3>Le principe de la matrice SWOT</h3>
<p>La matrice <strong>SWOT</strong> (de l'anglais <em>strengths, weaknesses, opportunities, threats</em> : forces, faiblesses, opportunités, menaces ; on dit aussi matrice FFOM en français) croise deux regards :</p>
<ul>
<li><strong>l'interne</strong>, ce qui dépend de vous : forces et faiblesses (savoir-faire, prix, délais, notoriété, présence en ligne, temps disponible) ;</li>
<li><strong>l'externe</strong>, ce qui s'impose à vous : opportunités et menaces (tendances, concurrence, réglementation, habitudes des clients).</li>
</ul>
<p>Erreur fréquente : classer « le développement du vélo en ville » dans les forces. C'est une opportunité : elle existe que Vélos Brindille soit bon ou non. Autre erreur : écrire des généralités (« bonne qualité ») au lieu de faits appuyés (« rapidité et explications citées dans de nombreux avis »).</p>
<h3>Le prompt commenté</h3>
<p><em>« Tu es consultant en stratégie pour les TPE. Audience : le gérant, non spécialiste du marketing. Intention : établir la matrice SWOT de son atelier pour choisir ses priorités de communication. Contexte : atelier de réparation et de vente de vélos d'occasion à Montreuil, deux salariés, projet d'abonnement d'entretien pour les entreprises voisines. Données : [résultats de l'audit de présence, synthèse des avis, tableau des concurrents, personas]. Format : tableau à quatre cases, quatre points maximum par case, une phrase par point, suivie entre parenthèses de la source (avis, audit, tableau concurrents, hypothèse). Limites : n'invente aucun chiffre ; si une information te manque, pose-moi une question au lieu de supposer. »</em></p>
<p><strong>Commentaire</strong> : en exigeant la source de chaque point, Karim rend la matrice vérifiable ; tout point marqué « hypothèse » ira dans sa liste de vérifications. La consigne « pose-moi une question » transforme l'IA en interlocuteur : elle lui a demandé, par exemple, si l'atelier pouvait absorber des interventions sur site.</p>
<h3>La matrice SWOT de Vélos Brindille</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Forces (interne, positif)</th><th>Faiblesses (interne, négatif)</th></tr>
<tr><td><ul><li>Rapidité et explications des réparations, citées dans les avis (avis)</li><li>Vélos d'occasion révisés, offre rare chez les concurrents (tableau)</li><li>Prix jugés justes (avis)</li><li>Bonne note globale sur la fiche (audit)</li></ul></td><td><ul><li>Attente longue au printemps (avis)</li><li>Pas de réservation en ligne ni de tarifs visibles (audit)</li><li>Publications irrégulières, LinkedIn vide (audit)</li><li>Temps limité de Karim pour communiquer (entretien)</li></ul></td></tr>
<tr><th>Opportunités (externe, positif)</th><th>Menaces (externe, négatif)</th></tr>
<tr><td><ul><li>Demandes spontanées de deux entreprises voisines (fait)</li><li>Aucun concurrent direct n'a d'offre entreprises (tableau)</li><li>Intérêt pour le vélo d'occasion, plus économique (hypothèse à vérifier)</li><li>Recherches locales sur les cartes en ligne (audit de la fiche)</li></ul></td><td><ul><li>Réparateur mobile déjà positionné sur les entreprises (tableau)</li><li>Enseignes nationales avec réservation et pièces disponibles (tableau)</li><li>Saisonnalité forte de l'activité (fait)</li><li>Tutoriels gratuits de réparation (hypothèse sur leur effet)</li></ul></td></tr>
</table>
<h3>Passer de l'analyse à l'action : le SWOT croisé</h3>
<p>Une matrice SWOT n'a de valeur que si elle débouche sur des décisions. Le <strong>SWOT croisé</strong> pose quatre questions :</p>
<ul>
<li><strong>Forces × opportunités</strong> : comment utiliser mes forces pour saisir les opportunités ? → Mettre en avant la rapidité et la pédagogie dans une offre entreprises de proximité.</li>
<li><strong>Forces × menaces</strong> : comment mes forces me protègent-elles ? → Face au réparateur mobile, insister sur l'atelier équipé et le stock de pièces d'occasion.</li>
<li><strong>Faiblesses × opportunités</strong> : quelle faiblesse corriger pour saisir une opportunité ? → Installer la réservation en ligne avant le printemps.</li>
<li><strong>Faiblesses × menaces</strong> : quel risque réduire en priorité ? → Lisser la saisonnalité avec des contenus « révision d'hiver » et l'abonnement annuel.</li>
</ul>
<h3>Deux autres outils mobilisables</h3>
<p><strong>L'analyse PESTEL</strong> passe en revue six familles de facteurs externes : Politiques, Économiques, Sociologiques, Technologiques, Environnementaux, Légaux. Elle alimente la partie « opportunités et menaces » du SWOT. Prompt utile : <em>« Pour un atelier vélo en Île-de-France, liste pour chaque facteur PESTEL deux questions à me poser et le type de source publique où chercher la réponse. N'avance aucun chiffre. »</em> L'IA fournit les questions ; vous allez chercher les réponses (aides publiques à l'achat de vélos, plans vélo des collectivités, réglementation sur les vélos à assistance électrique, etc.).</p>
<p><strong>La matrice BCG</strong> classe les offres selon la croissance de leur marché et la position de l'entreprise : <strong>vedettes</strong> (marché en croissance, position forte), <strong>vaches à lait</strong> (marché stable, position forte, elles financent le reste), <strong>dilemmes</strong> (marché en croissance, position faible) et <strong>poids morts</strong> (marché stable ou en recul, position faible). Chez Vélos Brindille, la réparation courante est une vache à lait, la vente d'occasion une vedette potentielle et l'abonnement entreprises un dilemme : marché prometteur, position encore à construire. Cette lecture aide à décider où investir l'effort de contenus.</p>
<p>Le référentiel attend que vous mobilisiez <strong>au moins un</strong> outil d'analyse stratégique. Pour une TPE, le SWOT, complété au besoin par quelques questions PESTEL, suffit souvent ; l'essentiel est de justifier vos conclusions par des faits.</p>`,
  },
];
