import type { CourseChapter } from "../courseContent";

/** Support RS7439 IA & marketing de contenus – 21 h : sections 4.5 à 4.8. */
export const SECTIONS_4_B: CourseChapter["sections"] = [
  {
    title: "4.5 – Recycler et décliner : d'un contenu pilier à dix formats",
    content: `<h3>Recycler n'est pas copier-coller</h3>
<p><strong>Recycler</strong> un contenu, c'est repartir d'un contenu solide (un article, une vidéo, un guide, une publication qui a bien fonctionné) pour le <strong>décliner autrement</strong> : sous un autre format, pour un autre public, sur un autre réseau, à un autre moment. Publier le même texte à l'identique sur quatre réseaux n'est pas du recyclage : chaque réseau a ses codes (longueur, format, ton), et vos abonnés présents sur plusieurs réseaux le remarquent.</p>
<p>Le recyclage repose sur trois axes :</p>
<ul>
<li><strong>les formats</strong> : un article devient carrousel, vidéo courte, citation illustrée, épisode de newsletter, fiche pratique ;</li>
<li><strong>le séquençage</strong> : les déclinaisons sont étalées dans le temps (semaine 1, semaine 2, semaine 4, puis une mise à jour plusieurs mois plus tard) ;</li>
<li><strong>le multicanal</strong> : chaque déclinaison est adaptée au réseau qui la reçoit.</li>
</ul>
<p>Les bénéfices sont nets pour une TPE : <strong>gain de temps</strong> (le fond est déjà travaillé), <strong>meilleure mémorisation</strong> (on retient un message vu plusieurs fois sous des formes différentes), <strong>nouveaux publics</strong> touchés, et <strong>sobriété</strong>, puisque vous générez moins de contenus neufs.</p>
<h3>Qu'est-ce qu'un bon contenu pilier ?</h3>
<p>Un <strong>contenu pilier</strong> (à ne pas confondre avec le pilier thématique de la section 4.2) est un contenu riche et durable, qui contient assez de matière pour être découpé. Bons candidats : un guide pratique, une vidéo longue, une intervention orale, une publication qui a nettement mieux fonctionné que les autres, une foire aux questions tirée des questions réelles de vos clients. Préférez un contenu <strong>intemporel</strong>, encore juste dans six mois.</p>
<h3>Le pilier de Vélos Brindille : le guide « Révision de printemps »</h3>
<p>Karim rédige avec l'IA, puis relit et complète avec Yanis, son mécanicien, un guide de 4 pages : « Révision de printemps : les 10 points à vérifier sur votre vélo avant de reprendre la route ». Ce guide est publié sur le site vitrine. Voici les dix déclinaisons prévues.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>N°</th><th>Format</th><th>Réseau</th><th>Fonction</th><th>Semaine</th></tr>
<tr><td>1</td><td>Article complet (le pilier)</td><td>Site vitrine</td><td>Information</td><td>S1</td></tr>
<tr><td>2</td><td>Carrousel « Les 10 points en 10 visuels »</td><td>Instagram</td><td>Information</td><td>S1</td></tr>
<tr><td>3</td><td>Vidéo courte de 30 secondes : Yanis vérifie les freins</td><td>Instagram, Facebook</td><td>Inspiration</td><td>S2</td></tr>
<tr><td>4</td><td>Story quiz : « Votre chaîne grince : que faire ? » (3 réponses)</td><td>Instagram</td><td>Engagement</td><td>S2</td></tr>
<tr><td>5</td><td>Publication « Ce que coûte une panne de vélo de fonction à une entreprise »</td><td>LinkedIn</td><td>Information (B2B)</td><td>S2</td></tr>
<tr><td>6</td><td>Actualité avec photo et lien de réservation</td><td>Fiche Google</td><td>Conversion</td><td>S3</td></tr>
<tr><td>7</td><td>Sujet principal de la newsletter mensuelle, avec lien vers l'article</td><td>Newsletter</td><td>Information et conversion</td><td>S3</td></tr>
<tr><td>8</td><td>Fiche imprimable (une page) téléchargeable, affichée aussi à l'atelier avec un code QR</td><td>Site et atelier</td><td>Information</td><td>S3</td></tr>
<tr><td>9</td><td>Publication « Vos questions, nos réponses » à partir des commentaires reçus</td><td>Facebook, Instagram</td><td>Engagement</td><td>S5</td></tr>
<tr><td>10</td><td>Mise à jour enrichie de l'article l'année suivante, avec les nouvelles questions</td><td>Site, puis tous réseaux</td><td>Information</td><td>Année suivante</td></tr>
</table>
<p>Un seul travail de fond alimente ainsi <strong>cinq semaines</strong> de publications sur cinq canaux. La fiche imprimable (n° 8) pourra devenir, au Module 5, un <strong>lead magnet</strong> (contenu gratuit offert en échange d'une adresse électronique, avec un consentement conforme au RGPD).</p>
<h3>Le prompt de recyclage</h3>
<p><em>« Voici mon guide "Révision de printemps : les 10 points à vérifier" (texte collé ci-dessous, sans aucune donnée personnelle). Propose 8 déclinaisons. Pour chacune : réseau, format, fonction, accroche, plan détaillé ou script, CTA, semaine de publication sur 5 semaines. Contraintes : Instagram et Facebook pour des cyclistes urbains, ton chaleureux et direct, vouvoiement ; LinkedIn pour des responsables des services généraux, ton professionnel, angle coût et sécurité des salariés ; fiche Google en 1 500 caractères maximum. Ne reprends jamais deux fois la même phrase d'un format à l'autre et n'ajoute aucune information technique absente du guide. »</em></p>
<p>La dernière consigne est essentielle : elle empêche l'IA d'<strong>inventer</strong> des conseils techniques (couple de serrage, pression précise) qui n'ont pas été validés par le mécanicien.</p>
<h3>Bonnes pratiques de recyclage</h3>
<ul>
<li><strong>Adapter</strong> plutôt que reformuler : changer l'angle, le public, la longueur, l'exemple.</li>
<li><strong>Vérifier</strong> chaque déclinaison : l'IA peut déformer un conseil en le résumant.</li>
<li><strong>Tracer</strong> : notez dans le calendrier quel contenu dérive de quel pilier (colonne « recyclage »), pour ne pas répéter trop tôt.</li>
<li><strong>Remettre en avant</strong> les meilleurs contenus quelques mois plus tard : la majorité de vos abonnés actuels ne les a jamais vus.</li>
<li><strong>Respecter les droits</strong> : un contenu qui contient la photo d'un client, une musique ou une image dont vous n'avez pas les droits pour tous les usages ne se recycle pas automatiquement sur d'autres supports (droit à l'image, droit d'auteur, Module 3).</li>
</ul>`,
  },
  {
    title: "4.6 – Stimuler l'interaction : questions, sondages, coulisses, contenus de la communauté",
    content: `<h3>Pourquoi l'interaction est le cœur de l'animation</h3>
<p>Les réseaux sociaux mettent davantage en avant les publications qui suscitent des réactions : commentaires, partages, enregistrements, réponses en message privé. Le détail de ces mécanismes change souvent et sera vu au Module 5. Mais l'enjeu principal n'est pas l'algorithme : une personne qui a échangé avec vous se souvient de vous, vous fait davantage confiance et vous recommande plus volontiers. <strong>L'interaction transforme une audience en communauté.</strong></p>
<h3>Les leviers d'interaction</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Levier</th><th>Principe</th><th>Exemple Vélos Brindille</th></tr>
<tr><td>Question ouverte</td><td>Terminer une publication par une question simple, à laquelle tout le monde peut répondre</td><td>« Quelle est la panne qui vous a le plus agacé cette année ? »</td></tr>
<tr><td>Sondage, quiz</td><td>Deux à quatre choix, en story ou en publication ; réponse en un geste</td><td>« Vous garez votre vélo : dans la rue, dans une cour, chez vous ? »</td></tr>
<tr><td>Coulisses</td><td>Montrer l'envers du décor, l'équipe, les ratés</td><td>Vidéo de la réception d'un vélo « irréparable » et son verdict</td></tr>
<tr><td>Appel à l'expérience</td><td>Inviter à raconter, conseiller, partager une astuce</td><td>« Votre meilleure astuce contre le vol ? On publie les trois meilleures. »</td></tr>
<tr><td>Défi ou jeu</td><td>Deviner, compléter, choisir</td><td>« Devinez l'âge de ce vélo » (réponse le lendemain)</td></tr>
<tr><td>Rendez-vous récurrent</td><td>Un format attendu, au même moment</td><td>« Le vélo du vendredi » : le plus beau vélo réparé de la semaine</td></tr>
<tr><td>Direct</td><td>Vidéo en direct avec questions des abonnés</td><td>Séance de 20 minutes « Vos questions sur l'entretien d'hiver »</td></tr>
<tr><td>Contenus de la communauté</td><td>Republier les photos ou avis de vos clients, avec leur accord</td><td>Photo d'une cliente sur son vélo rénové, en balade</td></tr>
</table>
<h3>Bien formuler une question</h3>
<ul>
<li><strong>Facile</strong> : on doit pouvoir répondre en quelques mots, sans réfléchir longtemps.</li>
<li><strong>Sincère</strong> : posez des questions dont la réponse vous intéresse réellement, et utilisez les réponses (nouveau sujet, nouveau service).</li>
<li><strong>Unique</strong> : une seule question par publication.</li>
<li><strong>Non piégeuse</strong> : évitez l'appât à l'engagement (« Commentez OUI si vous aimez le vélo »). Les plateformes repèrent ces pratiques et les pénalisent, et elles agacent la communauté.</li>
</ul>
<p>L'IA aide à varier : <em>« Propose 15 questions ouvertes et 10 sondages en story pour une communauté de cyclistes urbains à Montreuil, sur l'entretien, la sécurité et la vie de quartier. Questions courtes, faciles, vouvoiement, sans sujet politique. »</em> Vous triez ensuite, comme pour les idées de publications.</p>
<h3>Les contenus créés par vos clients</h3>
<p>Les contenus créés par les clients (souvent appelés <strong>UGC</strong>, de l'anglais <em>user-generated content</em>) sont précieux : photos, vidéos, avis, témoignages. Ils sont crédibles et montrent votre entreprise par les yeux des autres. Mais <strong>publier ou republier le contenu d'une autre personne n'est jamais automatique</strong> :</p>
<ul>
<li><strong>droit d'auteur</strong> : la photo prise par un client lui appartient (Code de la propriété intellectuelle) ; pour la republier, il faut son <strong>autorisation</strong>, et le créditer ;</li>
<li><strong>droit à l'image</strong> : si la photo montre une personne reconnaissable, il faut l'<strong>accord de cette personne</strong> pour la diffusion (et celui des parents pour un mineur) ;</li>
<li><strong>données personnelles</strong> : le nom, le compte et l'image d'un client sont des données personnelles ; ne publiez que ce qui est nécessaire et respectez une demande de retrait.</li>
</ul>
<p>En pratique, Karim demande l'accord par écrit, en message privé : <em>« Bonjour, votre photo avec votre vélo est superbe ! Accepteriez-vous que nous la republiions sur nos comptes Instagram et Facebook, en vous créditant ? Vous pourrez nous demander de la retirer à tout moment. »</em> Il conserve la réponse. Un simple identifiant de l'atelier ajouté par le client sur sa photo ne vaut pas autorisation de republier.</p>
<h3>Concours et collaborations : prudence</h3>
<p>Un <strong>jeu-concours</strong> crée de l'interaction, mais il doit respecter un cadre : un règlement accessible (conditions, dates, lots, modalités de désignation des gagnants), les règles propres à chaque plateforme, et le RGPD pour les données des participants. Évitez d'exiger de « taguer trois amis » ou de partager pour participer si la plateforme l'interdit. Si vous travaillez avec une personne qui fait la promotion de votre atelier contre une rémunération ou un avantage (vélo prêté, réparation offerte), la <strong>loi du 9 juin 2023</strong> encadrant l'influence commerciale impose que le caractère commercial soit clairement signalé.</p>
<h3>Interaction et IA : jusqu'où ?</h3>
<p>L'IA peut proposer des questions, des sondages, des idées de jeux ou de rendez-vous récurrents. En revanche, <strong>simuler une interaction</strong> est exclu : faux comptes, faux commentaires, réponses générées et publiées sans relecture, avis inventés. Ces pratiques sont trompeuses pour la communauté, contraires aux règles des plateformes et, pour les avis, sanctionnées par le Code de la consommation (voir section 4.8).</p>`,
  },
  {
    title: "4.7 – Répondre aux commentaires et aux messages avec l'IA, sous relecture humaine",
    content: `<h3>Répondre : un signal fort</h3>
<p>Un commentaire sans réponse est une conversation interrompue. Un message privé sans réponse pendant trois jours est souvent un client perdu. Pour une TPE, répondre <strong>vite</strong> (idéalement dans la journée ouvrée), <strong>personnellement</strong> et <strong>avec justesse</strong> est l'une des actions les plus rentables du community management. C'est aussi là que l'IA fait gagner le plus de temps… et qu'elle peut faire le plus de dégâts si on la laisse publier sans contrôle.</p>
<h3>Le principe : l'IA rédige un brouillon, un humain valide</h3>
<p>Dans ce module, l'IA est utilisée comme <strong>assistant de rédaction</strong> : vous lui soumettez le commentaire, elle propose un brouillon, vous le relisez, le corrigez et le publiez vous-même. Ce fonctionnement garde la responsabilité et le ton entre vos mains.</p>
<p>Si vous allez plus loin, avec un <strong>agent conversationnel</strong> (un robot de discussion) qui répond <strong>directement</strong> aux personnes sur votre site ou en messagerie, des obligations s'ajoutent : le règlement européen sur l'IA (AI Act, règlement (UE) 2024/1689) prévoit, à son <strong>article 50</strong>, que les personnes soient informées qu'elles échangent avec un système d'IA, sauf si c'est évident. Ces obligations de transparence s'appliquent à partir du <strong>2 août 2026</strong> (vérifiez les éventuels ajustements de calendrier publiés par les autorités européennes). Prévoyez aussi un moyen simple de joindre un humain.</p>
<h3>La consigne permanente</h3>
<p>Plutôt que de tout réexpliquer à chaque fois, rédigez une <strong>consigne permanente</strong>, enregistrée dans les instructions de votre outil ou dans un document que vous collez en début de conversation. Voici celle de Vélos Brindille :</p>
<p><em>« Tu prépares des brouillons de réponses aux commentaires et messages reçus par Vélos Brindille, atelier de réparation et vente de vélos d'occasion à Montreuil. Ton : chaleureux, simple, une pointe d'humour quand le message est positif, jamais quand il est négatif. Vouvoiement. 60 mots maximum pour un commentaire public. Structure : remercier, répondre précisément, proposer une suite (réservation en ligne, passage à l'atelier, message privé). Informations utiles : réservation sur le site, atelier ouvert du mardi au samedi. Interdits : promettre un délai, un prix, un remboursement ou un geste commercial ; donner un avis technique ferme sans avoir vu le vélo ; parler de politique ; mentionner d'autres clients. Règle d'escalade : si le message est une réclamation, une question de garantie, une menace ou contient des informations personnelles, réponds seulement que nous proposons d'en parler en message privé et signale-le moi par la mention [À TRAITER PAR KARIM]. Tu ne publies rien : chaque réponse est relue. »</em></p>
<h3>Les données à ne pas transmettre</h3>
<p>Le commentaire lui-même suffit en général à l'IA. <strong>Ne collez pas</strong> le nom, la photo de profil, le numéro de téléphone, l'adresse ou l'historique d'achat du client dans un outil d'IA grand public. Si un message privé contient ces informations, supprimez-les avant de le soumettre (remplacez-les par « [client] »). C'est l'application directe du principe de <strong>minimisation</strong> du RGPD (règlement (UE) 2016/679) vu au Module 3. Vérifiez aussi les paramètres de votre outil (utilisation des conversations pour l'entraînement, durée de conservation).</p>
<h3>La relecture en cinq points</h3>
<ol>
<li><strong>Exactitude</strong> : horaires, conditions, informations techniques sont-ils justes ?</li>
<li><strong>Ton</strong> : la réponse ressemble-t-elle à ce que vous diriez au comptoir ?</li>
<li><strong>Engagements</strong> : aucune promesse intenable (délai, prix, geste) ?</li>
<li><strong>Personnalisation</strong> : la réponse reprend-elle un élément du message, au lieu d'une formule générique ?</li>
<li><strong>Confidentialité</strong> : aucune donnée personnelle exposée en public ?</li>
</ol>
<h3>Trois exemples commentés</h3>
<h4>Commentaire positif</h4>
<p><em>« Super boulot sur mon vieux Peugeot, il roule comme neuf ! »</em></p>
<p>Brouillon de l'IA : « Merci beaucoup pour votre retour ! Nous sommes ravis que votre vélo vous donne satisfaction. N'hésitez pas à revenir nous voir ! » Correct mais générique. <strong>Version relue</strong> : « Merci ! Yanis a pris un vrai plaisir à remettre ce Peugeot en route, ces cadres-là sont increvables. Bonne route, et on se revoit pour la révision de printemps ! »</p>
<h4>Question pratique</h4>
<p><em>« Vous réparez les vélos électriques ? »</em></p>
<p>L'IA propose : « Oui, nous réparons tous les vélos électriques ! » Karim corrige : l'atelier intervient sur la partie mécanique, mais pas sur certaines batteries. <strong>Version relue</strong> : « Bonjour, oui pour toute la partie mécanique (freins, transmission, roues). Pour la batterie et le moteur, cela dépend de la marque : envoyez-nous le modèle en message privé et nous vous dirons si nous pouvons intervenir. » L'exemple montre pourquoi la relecture est indispensable : <strong>l'IA a tendance à répondre oui</strong>.</p>
<h4>Réclamation</h4>
<p><em>« Récupéré mon vélo hier, le frein arrière frotte déjà. Pas sérieux. »</em></p>
<p>L'IA applique la règle d'escalade et signale le message. <strong>Version relue et publiée</strong> : « Bonjour, merci de nous le signaler et désolés pour ce désagrément. Nous voulons régler cela rapidement : pouvez-vous nous écrire en message privé pour convenir d'un passage à l'atelier ? » Karim appelle ensuite le client. Aucune justification en public, aucune promesse écrite avant d'avoir vu le vélo.</p>
<h3>Les messages privés</h3>
<p>Les messages privés suivent la même méthode ; ils contiennent plus souvent des <strong>données personnelles</strong> et des demandes <strong>commerciales</strong>. Préparez avec l'IA des <strong>réponses types</strong> aux questions fréquentes (horaires, rendez-vous, vélos disponibles), enregistrées comme réponses rapides dans la messagerie professionnelle, puis personnalisez-les.</p>`,
  },
  {
    title: "4.8 – Modération, critiques, bad buzz et avis Google",
    content: `<h3>Modérer : un espace accueillant et sûr</h3>
<p>Animer une communauté, c'est aussi en garder les règles. Rédigez une courte <strong>charte de communauté</strong>, affichée sur votre page Facebook ou en publication épinglée : on y est bienvenu, on peut critiquer, mais les insultes, les propos discriminatoires, le harcèlement, la publicité non sollicitée et la diffusion de données personnelles d'autrui sont supprimés.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Type de message</th><th>Conduite à tenir</th></tr>
<tr><td>Critique argumentée, même vive</td><td>Ne pas supprimer ; répondre calmement, reconnaître, proposer une solution</td></tr>
<tr><td>Question hors sujet</td><td>Répondre brièvement ou réorienter</td></tr>
<tr><td>Publicité, lien douteux, faux compte</td><td>Masquer ou supprimer ; bloquer si répété</td></tr>
<tr><td>Insulte, propos haineux ou discriminatoire, menace</td><td>Supprimer ; capture d'écran conservée ; signaler à la plateforme ; dans les cas graves, signalement sur la plateforme publique de signalement des contenus illicites (Pharos) ou plainte</td></tr>
<tr><td>Donnée personnelle d'un tiers publiée</td><td>Masquer immédiatement</td></tr>
</table>
<p>Supprimer une critique légitime est presque toujours une erreur : la personne la republie ailleurs, avec un grief supplémentaire. Les outils intégrés aux réseaux permettent de <strong>filtrer automatiquement</strong> certains mots (insultes) et de masquer les commentaires contenant des liens. L'IA peut aussi aider à <strong>trier</strong> un grand volume de messages (positif, question, réclamation, abus), mais la décision de supprimer reste humaine.</p>
<p>Côté responsabilité : les plateformes sont soumises au règlement européen sur les services numériques (DSA, règlement (UE) 2022/2065), qui organise notamment le signalement des contenus illicites. Sur votre propre page, vous êtes responsable de votre modération : un contenu manifestement illicite qui vous est signalé doit être retiré promptement.</p>
<h3>Répondre à une critique : la méthode en cinq temps</h3>
<ol>
<li><strong>Attendre quelques minutes</strong> : ne jamais répondre sous le coup de l'émotion.</li>
<li><strong>Remercier</strong> pour le retour et <strong>reconnaître</strong> le ressenti (« nous comprenons votre agacement »), sans forcément reconnaître une faute que vous n'avez pas vérifiée.</li>
<li><strong>Vérifier les faits</strong> en interne (rendez-vous, facture, réparation réalisée).</li>
<li><strong>Proposer une solution</strong> ou un échange en privé, avec un interlocuteur nommé.</li>
<li><strong>Revenir</strong> en public une fois le problème réglé, si le client est d'accord (« merci d'être repassé, ravis que tout soit rentré dans l'ordre »).</li>
</ol>
<p>Une réponse publique s'adresse autant aux <strong>futurs clients qui la liront</strong> qu'à l'auteur de la critique. Ils jugent votre sérieux à votre calme.</p>
<h3>Le bad buzz : prévenir, détecter, réagir</h3>
<p>Un <strong>bad buzz</strong> (emballement négatif) survient quand une critique, une maladresse ou une publication mal comprise est massivement partagée. Pour une TPE, il reste rare, mais il peut toucher fortement une activité locale. Les causes fréquentes : une réponse agressive à un client, une publication de mauvais goût, une image utilisée sans droits, un contenu généré par IA contenant une erreur grossière ou présenté comme réel alors qu'il ne l'est pas.</p>
<ul>
<li><strong>Prévenir</strong> : relecture systématique, charte de communauté, aucune publication sur un sujet sensible sans réflexion, signalement des contenus générés par IA lorsque c'est requis ou utile (Module 3).</li>
<li><strong>Détecter</strong> : notifications activées, alertes sur le nom de l'entreprise, consultation quotidienne des avis.</li>
<li><strong>Réagir</strong> : suspendre les publications programmées (une publication joyeuse au milieu d'une crise aggrave tout), établir les faits, répondre une fois, clairement, en reconnaissant ce qui doit l'être et en annonçant ce qui va changer ; puis répondre individuellement avec calme, sans entrer dans la polémique.</li>
<li><strong>Tirer les leçons</strong> : noter ce qui s'est passé et ajuster la consigne permanente ou la charte.</li>
</ul>
<p>L'IA peut aider à préparer un <strong>message de clarification</strong> sobre et à anticiper les questions qui suivront. Faites-le relire par une personne de confiance extérieure à la situation avant de publier.</p>
<h3>Les avis Google : la vitrine locale</h3>
<p>Pour une activité de proximité, la <strong>fiche d'établissement Google</strong> et ses avis pèsent souvent plus que les réseaux sociaux dans la décision de venir. Trois règles :</p>
<ul>
<li><strong>Répondre à tous les avis</strong>, positifs comme négatifs, avec une réponse personnalisée. Les 3 avis négatifs sans réponse de Vélos Brindille sont la première action à mener.</li>
<li><strong>Solliciter les avis honnêtement</strong> : demander à tous les clients satisfaits ou non, par exemple avec un code QR au comptoir ou un lien dans l'e-mail de fin de réparation, sans contrepartie et sans trier les clients.</li>
<li><strong>Ne jamais fabriquer d'avis</strong>.</li>
</ul>
<p>Le cadre juridique est précis. Le Code de la consommation (article L. 111-7-2 et décret n° 2017-1436 du 29 septembre 2017) impose une information loyale sur la façon dont les avis sont collectés et traités. Depuis la transposition de la directive « Omnibus » (UE) 2019/2161 par l'ordonnance du 22 décembre 2021, rédiger ou faire rédiger de <strong>faux avis</strong>, en acheter, ou présenter des avis de manière trompeuse constitue une <strong>pratique commerciale trompeuse</strong>, contrôlée par la DGCCRF et lourdement sanctionnée. Les plateformes, de leur côté, interdisent d'offrir une remise contre un avis et suppriment les avis suspects. Générer des avis avec une IA, même « pour démarrer », est donc à proscrire absolument.</p>
<h3>Répondre à un avis négatif avec l'IA</h3>
<p>Avis reçu, 2 étoiles : <em>« Attente de 10 jours pour une simple crevaison, personne ne répond au téléphone. »</em></p>
<p>Karim soumet l'avis, sans le nom de l'auteur, avec la consigne permanente. <strong>Version relue et publiée</strong> : « Bonjour, merci pour ce retour. Vous avez raison : 10 jours pour une crevaison, c'est trop long, et nous aurions dû vous rappeler. En pleine saison, l'atelier a été débordé. Nous avons depuis mis en place la réservation en ligne et un créneau réservé aux réparations rapides chaque matin. N'hésitez pas à nous écrire si vous souhaitez en parler. Karim, Vélos Brindille. » La réponse reconnaît, explique sans se justifier longuement, annonce un changement réel (et vérifiable) et signe d'un prénom.</p>
<p>Si un avis vous paraît faux (personne jamais venue, propos injurieux, concurrent), ne polémiquez pas : répondez sobrement que vous ne retrouvez pas de trace de la prestation et invitez à vous contacter, puis <strong>signalez l'avis</strong> à Google par la procédure prévue, en conservant des captures d'écran.</p>`,
  },
];
