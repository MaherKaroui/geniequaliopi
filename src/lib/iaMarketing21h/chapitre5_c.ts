import type { CourseChapter } from "../courseContent";

/** Support RS7439 IA & marketing de contenus – 21 h : sections 5.9 à 5.12 (publicité, vente, quiz et cas pratique corrigés). */
export const SECTIONS_5_C: CourseChapter["sections"] = [
  {
    title: "5.9 – Publicité ciblée de base et règles des plateformes",
    content: `<h3>Quand payer pour être vu</h3>
<p>La publicité sur les réseaux sociaux permet de montrer un contenu à des personnes qui ne vous suivent pas, selon des critères de ciblage. Elle ne remplace pas une communauté, mais elle peut accélérer une étape précise : faire connaître l'aimant à prospects dans un rayon de quelques kilomètres, par exemple. Commencez petit, avec un budget que vous acceptez de perdre en apprenant, et un objectif unique.</p>
<h3>Les réglages essentiels</h3>
<ul>
<li><strong>L'objectif de campagne</strong> : notoriété, trafic, prospects (formulaire intégré à la plateforme) ou messages. Choisissez celui qui correspond à l'étape visée.</li>
<li><strong>Le ciblage</strong> : zone géographique (rayon autour de l'atelier), âge, centres d'intérêt larges. Sur LinkedIn : fonction, taille d'entreprise, localisation.</li>
<li><strong>Le reciblage</strong> : montrer une annonce aux personnes qui ont déjà interagi avec votre compte ou visité votre site. Le reciblage à partir de votre site suppose des traceurs, donc un consentement aux cookies conforme (Module 3).</li>
<li><strong>Le budget et la durée</strong> : budget quotidien plafonné, période de test d'une à deux semaines, puis analyse.</li>
<li><strong>La création</strong> : souvent un contenu organique qui a déjà bien fonctionné, promu tel quel. L'IA peut proposer des variantes de texte d'annonce à tester.</li>
</ul>
<h3>Les règles à connaître</h3>
<ul>
<li><strong>Politiques publicitaires des plateformes</strong> : chaque réseau publie ses règles (contenus interdits, promesses irréalistes, avant/après dans certains secteurs). Une annonce non conforme est refusée ; des refus répétés peuvent restreindre le compte publicitaire.</li>
<li><strong>DSA</strong> (règlement (UE) 2022/2065) : les plateformes doivent indiquer que le contenu est une publicité, pour le compte de qui, et les principaux paramètres de ciblage (article 26). Il est interdit de cibler sur la base de données sensibles (santé, opinions, religion, orientation sexuelle…) et de faire de la publicité fondée sur le profilage auprès de mineurs (article 28).</li>
<li><strong>Code de la consommation</strong> : pas de pratique commerciale trompeuse (fausse urgence, fausse réduction, avis fictifs). Si vous faites appel à un créateur de contenus, la loi du 9 juin 2023 impose une mention claire de la collaboration commerciale.</li>
<li><strong>Contenus générés par l'IA</strong> : une image réaliste générée par l'IA qui pourrait passer pour une photo réelle doit être signalée, dans l'esprit de l'article 50 de l'AI Act (règlement (UE) 2024/1689), dont les obligations de transparence s'appliquent à partir du 2 août 2026, et selon les règles d'étiquetage des plateformes.</li>
</ul>
<p><strong>Exemple Vélos Brindille</strong> : Karim promeut pendant dix jours son reel « Le contrôle de 10 minutes », auprès des adultes situés à moins de 3 km de l'atelier, objectif trafic vers la page de capture. Il compare ensuite le coût par contact obtenu au coût d'un contact issu de son contenu gratuit, pour décider s'il renouvelle.</p>`,
  },
  {
    title: "5.10 – Du prospect au rendez-vous, puis à la vente : l'offre « entretien annuel »",
    content: `<h3>Passer au rendez-vous</h3>
<p>Le rendez-vous (appel, visio ou visite) est l'étape où la relation en ligne devient une relation commerciale. Pour faciliter ce passage :</p>
<ul>
<li>proposez un format court et sans engagement (« appel découverte de 15 minutes ») ;</li>
<li>utilisez un agenda de réservation en ligne qui affiche vos créneaux et envoie un rappel ;</li>
<li>confirmez par écrit l'objet et la durée ;</li>
<li>préparez-vous : relisez la fiche CRM et les échanges ; l'IA peut vous proposer une liste de questions à partir de ces informations.</li>
</ul>
<h3>Conduire l'entretien</h3>
<ol>
<li><strong>Écouter d'abord</strong> : situation actuelle, problème, conséquences, attentes (questions BANT de la section 5.8).</li>
<li><strong>Reformuler</strong> : « Si je comprends bien, deux salariés ont eu une panne le mois dernier et sont venus en transport en commun pendant une semaine. »</li>
<li><strong>Présenter la solution</strong> en lien direct avec ce qui a été dit, pas le catalogue entier.</li>
<li><strong>Traiter les objections</strong> : demandez à l'IA, avant le rendez-vous, la liste des objections probables et préparez vos réponses honnêtes (prix, utilité, engagement, organisation).</li>
<li><strong>Convenir de la prochaine étape</strong> : envoi d'une proposition, date de décision.</li>
</ol>
<h3>L'offre B2B « entretien annuel » de Vélos Brindille</h3>
<p><em>Offre fictive, présentée à titre pédagogique.</em> Karim formalise une offre lisible :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Élément</th><th>Contenu</th></tr>
<tr><td>Pour qui</td><td>Entreprises et commerces situés à proximité de l'atelier, dont des salariés viennent à vélo</td></tr>
<tr><td>Ce qui est inclus</td><td>Deux passages par an sur site pour un contrôle de sécurité de chaque vélo inscrit ; priorité à l'atelier en cas de panne ; réglages courants</td></tr>
<tr><td>Ce qui n'est pas inclus</td><td>Pièces d'usure, réparations lourdes : sur devis, au tarif affiché</td></tr>
<tr><td>Tarif</td><td>Selon le nombre de vélos, sur devis écrit</td></tr>
<tr><td>Durée et résiliation</td><td>Contrat d'un an, conditions de résiliation écrites dans le contrat</td></tr>
<tr><td>Preuve</td><td>Premier client test, avec son accord, après six mois</td></tr>
</table>
<p>La proposition commerciale écrite reprend les besoins exprimés par le prospect, la solution, le prix, les conditions et la date limite de validité. L'IA peut produire un premier jet à partir de vos notes ; vous vérifiez chaque prix, chaque engagement et chaque condition, car c'est vous qui signez.</p>
<h3>Après la vente</h3>
<p>Le client signé entre dans l'étape de fidélisation : message de bienvenue, calendrier des passages, demande d'avis après le premier passage, et, si le client est satisfait, demande de recommandation auprès d'autres entreprises. Mettez à jour le CRM (« gagné ») et analysez aussi les prospects perdus : la raison de la perte est une information précieuse pour améliorer l'offre (Module 6).</p>`,
  },
  {
    title: "5.11 – Quiz corrigé du chapitre",
    content: `<p>Dix questions, une seule bonne réponse par question. Répondez sans regarder le cours, puis comparez avec la correction.</p>
<h4>Question 1</h4>
<p>Quelle est la fonction principale d'un aimant à prospects ?</p>
<p>A. Remplacer la publicité payante<br>B. Offrir une ressource utile en échange d'un moyen de contact consenti<br>C. Augmenter le nombre d'abonnés<br>D. Présenter tout le catalogue</p>
<h4>Question 2</h4>
<p>Une page de capture efficace :</p>
<p>A. reprend le menu complet du site<br>B. propose une seule offre et une seule action<br>C. affiche plusieurs boutons pour laisser le choix<br>D. demande un maximum d'informations</p>
<h4>Question 3</h4>
<p>Sur Instagram, où placer le lien vers la page de capture ?</p>
<p>A. Dans la légende de chaque publication, il sera cliquable<br>B. Dans la biographie ou dans une story avec autocollant lien<br>C. Dans les hashtags<br>D. Nulle part, les liens sont interdits</p>
<h4>Question 4</h4>
<p>Pour envoyer des e-mails de prospection à des particuliers qui ont téléchargé votre guide :</p>
<p>A. le téléchargement vaut consentement<br>B. une case précochée suffit<br>C. il faut en principe une case non précochée, distincte, et un lien de désinscription dans chaque e-mail<br>D. aucun consentement n'est nécessaire</p>
<h4>Question 5</h4>
<p>Dans une séquence rédigée par l'IA, pourquoi laisser [TARIF] ou [AVIS CLIENT] entre crochets ?</p>
<p>A. Pour décorer<br>B. Pour éviter que l'IA invente des informations fausses<br>C. Parce que les prix sont interdits<br>D. Pour améliorer le taux d'ouverture</p>
<h4>Question 6</h4>
<p>Quel premier message LinkedIn relève du social selling ?</p>
<p>A. Le même message commercial envoyé à 300 personnes par un outil automatique<br>B. Une plaquette en pièce jointe et une demande de rendez-vous<br>C. Un message court qui cite précisément une publication du prospect et pose une question ouverte<br>D. Un message sans rapport avec l'activité de la personne</p>
<h4>Question 7</h4>
<p>Dans BANT, la lettre A signifie :</p>
<p>A. Audience<br>B. Autorité, c'est-à-dire la capacité à décider<br>C. Algorithme<br>D. Avis client</p>
<h4>Question 8</h4>
<p>Quelle colonne d'un petit CRM évite le plus d'oublier un prospect ?</p>
<p>A. La source<br>B. Le score<br>C. La prochaine action et sa date<br>D. Le nom de l'entreprise</p>
<h4>Question 9</h4>
<p>Selon le DSA, une plateforme ne peut pas :</p>
<p>A. afficher de publicité<br>B. cibler une publicité à partir de données sensibles comme la santé<br>C. indiquer qui a payé l'annonce<br>D. proposer un ciblage géographique</p>
<h4>Question 10</h4>
<p>Une publication très vue n'a produit aucun contact. Que concluez-vous ?</p>
<p>A. C'est un échec, il faut la supprimer<br>B. Il faut acheter des interactions<br>C. Il faut l'évaluer au regard de l'étape visée : elle a pu servir la découverte<br>D. Il faut ajouter dix liens</p>
<h3>Correction</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>L'aimant fait passer une personne de la communauté à la liste de contacts, avec son accord, en échange d'une valeur réelle (section 5.3).</td></tr>
<tr><td>2</td><td>B</td><td>Une seule offre, une seule action : les liens et choix multiples dispersent l'attention (section 5.4).</td></tr>
<tr><td>3</td><td>B</td><td>Les liens des légendes ne sont pas cliquables ; on utilise la biographie, les stories ou un mot-clé en message (section 5.2). Vérifiez les fonctions disponibles pour votre compte.</td></tr>
<tr><td>4</td><td>C</td><td>Consentement libre, spécifique et non précoché, distinct de la ressource, et désinscription simple (section 5.5).</td></tr>
<tr><td>5</td><td>B</td><td>L'IA comble les vides avec des informations plausibles mais fausses ; un faux avis ou un faux prix est une pratique trompeuse (section 5.6).</td></tr>
<tr><td>6</td><td>C</td><td>Personnalisation sincère, valeur avant la vente, pas d'automatisation de masse contraire aux conditions de LinkedIn (section 5.7).</td></tr>
<tr><td>7</td><td>B</td><td>Budget, Autorité, Besoin (Need), Calendrier (Timing) (section 5.8).</td></tr>
<tr><td>8</td><td>C</td><td>Sans prochaine action datée, le suivi s'arrête (section 5.8).</td></tr>
<tr><td>9</td><td>B</td><td>L'article 26 du règlement (UE) 2022/2065 interdit la publicité fondée sur le profilage à partir de données sensibles ; la transparence sur l'annonceur est au contraire obligatoire (section 5.9).</td></tr>
<tr><td>10</td><td>C</td><td>Chaque contenu se juge selon son étape du parcours ; acheter des interactions est interdit par les plateformes (sections 5.1 et 5.2).</td></tr>
</table>
<p><strong>Barème indicatif</strong> : 9 ou 10 bonnes réponses, acquis ; 7 ou 8, à consolider (relire les sections concernées) ; 6 ou moins, reprendre le chapitre avant le Module 6.</p>`,
  },
  {
    title: "5.12 – Cas pratique corrigé et grille d'auto-évaluation",
    content: `<h3>Énoncé</h3>
<p><em>Entreprise et personnes fictives.</em> Karim BENALI (Vélos Brindille, Montreuil) dispose de 1 800 abonnés Instagram, 600 sur Facebook, 150 sur sa page LinkedIn et d'une fiche Google bien notée. Il n'a aucune liste de contacts. Il veut, d'ici trois mois, constituer cette liste, augmenter les réservations d'entretien et signer ses premiers contrats « entretien annuel » avec des entreprises voisines. Un responsable RH, Thomas, a commenté son dernier post LinkedIn : « Bonne idée, on a pas mal de cyclistes chez nous. »</p>
<h3>Consignes</h3>
<ol>
<li>Décrivez le parcours en étapes pour la cible « particuliers », avec un contenu et un CTA par étape.</li>
<li>Proposez un aimant à prospects pour chaque cible (titre, format) et rédigez le prompt de création de l'un d'eux.</li>
<li>Indiquez où placer le lien sur Instagram, LinkedIn et Google Business Profile, en justifiant.</li>
<li>Rédigez le formulaire de la page de capture « particuliers » (champs, case, mention).</li>
<li>Donnez le plan d'une séquence de bienvenue de 4 e-mails.</li>
<li>Rédigez la réponse à Thomas et le message privé qui suit.</li>
<li>Proposez trois critères de qualification et une règle de score pour les entreprises.</li>
<li>Décrivez le passage au rendez-vous et deux points de vigilance réglementaires.</li>
</ol>
<h3>Corrigé détaillé</h3>
<p><strong>1.</strong> Découverte : reel « 3 bruits à ne pas ignorer », CTA « suivez-nous ». Intérêt : carrousel du contrôle mensuel, CTA « enregistrez ». Contact : story « guide hiver gratuit », CTA lien. Considération : e-mails et témoignages, CTA « voir les créneaux ». Décision : réservation en ligne ou fiche Google, CTA « réserver ». Fidélisation : rappel à six mois et demande d'avis.</p>
<p><strong>2.</strong> Particuliers : « Le contrôle de 10 minutes avant de rouler en hiver », liste de contrôle d'une page. Entreprises : « Vélo et salariés : 6 questions à se poser », fiche de deux pages. Prompt : rôle (rédacteur pour un atelier vélo), contexte (Montreuil, cyclistes urbains non mécaniciens), tâche (plan en 10 points : quoi regarder, signe d'alerte, quand consulter), contraintes (vouvoiement, aucune promesse de sécurité absolue, pas de chiffre inventé), format (tableau). Puis vérification technique par Karim.</p>
<p><strong>3.</strong> Instagram : biographie et autocollant lien en story, car les liens des légendes ne sont pas cliquables. LinkedIn : premier commentaire ou envoi sur demande, car les liens externes dans le texte sont souvent associés à une portée plus faible (à tester). Google Business Profile : bouton de réservation et lien des posts, car la personne y cherche déjà un atelier.</p>
<p><strong>4.</strong> Prénom, e-mail ; case non précochée « J'accepte de recevoir les conseils et offres de Vélos Brindille par e-mail » ; mention : responsable, finalités, durée de conservation, droits, contact, CNIL, lien vers la politique de confidentialité. Le guide est envoyé même sans la case cochée.</p>
<p><strong>5.</strong> J0 livraison du guide et présentation ; J+2 conseil vidéo ; J+5 coulisses de l'atelier ; J+9 avis client réel et invitation à réserver. Un seul CTA par e-mail, désinscription dans chacun.</p>
<p><strong>6.</strong> Réponse publique : « Merci Thomas ! Vos cyclistes sont les bienvenus à l'atelier. Si le sujet vous intéresse côté entreprise, je vous écris en privé. » Message privé : « Bonjour Thomas, merci pour votre commentaire. Combien de vos collègues viennent à vélo, à peu près ? Je prépare une formule d'entretien sur site pour les entreprises voisines et j'aimerais comprendre vos besoins. Un échange de 15 minutes vous conviendrait-il ? »</p>
<p><strong>7.</strong> Proximité (moins de 2 km), nombre de salariés cyclistes, interlocuteur décideur ; plus l'échéance. Règle : 7 points et plus, appel sous 48 h ; 4 à 6, entretien de la relation ; moins de 4, contenus seulement.</p>
<p><strong>8.</strong> Agenda en ligne, confirmation écrite, préparation avec la fiche CRM, écoute puis reformulation, proposition écrite. Vigilance : informer Thomas de l'enregistrement de ses coordonnées dans le CRM et respecter une demande d'arrêt ; ne jamais inventer d'avis, de prix ni de référence client dans la proposition ou la publicité.</p>
<h3>Grille d'évaluation (sur 20 points)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Points</th></tr>
<tr><td>Parcours complet, un contenu et un CTA par étape</td><td>3</td></tr>
<tr><td>Aimants pertinents pour chaque cible, prompt structuré et vérification prévue</td><td>3</td></tr>
<tr><td>Placement des liens justifié par les spécificités de chaque réseau</td><td>2</td></tr>
<tr><td>Formulaire conforme : minimisation, consentement non précoché, information</td><td>3</td></tr>
<tr><td>Séquence cohérente, un CTA par e-mail</td><td>2</td></tr>
<tr><td>Messages à Thomas personnalisés et non intrusifs</td><td>3</td></tr>
<tr><td>Qualification et score explicables</td><td>2</td></tr>
<tr><td>Passage au rendez-vous et vigilance réglementaire</td><td>2</td></tr>
<tr><td><strong>Total</strong></td><td><strong>20</strong></td></tr>
</table>
<p><strong>Lecture du résultat</strong> : 16 points et plus, compétence C5 acquise pour ce cas ; de 12 à 15, à consolider avec le formateur ; moins de 12, reprendre les sections 5.1 à 5.10. Une erreur grave (case précochée, avis inventé, prospection automatisée de masse) rend le cas non acquis quel que soit le total.</p>
<h3>Grille d'auto-évaluation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Acquis</th><th>À consolider</th><th>Non acquis</th></tr>
<tr><td>Je sais décrire le parcours de l'audience au client et associer un contenu à chaque étape</td><td></td><td></td><td></td></tr>
<tr><td>J'adapte liens et formats aux spécificités de chaque réseau</td><td></td><td></td><td></td></tr>
<tr><td>Je sais concevoir un aimant à prospects avec l'IA et le vérifier</td><td></td><td></td><td></td></tr>
<tr><td>Je sais structurer et rédiger une page de capture</td><td></td><td></td><td></td></tr>
<tr><td>Je sais rédiger un formulaire conforme au RGPD</td><td></td><td></td><td></td></tr>
<tr><td>Je sais rédiger une séquence d'e-mails de bienvenue avec l'IA</td><td></td><td></td><td></td></tr>
<tr><td>Je pratique la vente sociale avec des messages personnalisés</td><td></td><td></td><td></td></tr>
<tr><td>Je sais qualifier, noter et suivre mes prospects dans un CRM</td><td></td><td></td><td></td></tr>
<tr><td>Je connais les règles de base de la publicité ciblée</td><td></td><td></td><td></td></tr>
<tr><td>Je sais conduire un prospect jusqu'au rendez-vous et à la proposition</td><td></td><td></td><td></td></tr>
</table>`,
  },
];
