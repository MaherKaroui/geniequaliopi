import type { CourseChapter } from "../courseContent";

/** Support RS7439 IA & marketing de contenus – 21 h : sections 5.5 à 5.8. */
export const SECTIONS_5_B: CourseChapter["sections"] = [
  {
    title: "5.5 – Formulaires et consentement : collecter juste ce qu'il faut",
    content: `<h3>Rappel : le cadre est celui du Module 3</h3>
<p>Le Module 3 a présenté le RGPD (règlement (UE) 2016/679), la loi Informatique et Libertés et le rôle de la CNIL. Nous n'y revenons pas en détail : cette section applique ces règles au formulaire de votre page de capture et à vos envois. En cas de doute, reportez-vous au Module 3 et aux fiches pratiques de la CNIL.</p>
<h3>Les champs du formulaire</h3>
<p>Chaque champ supplémentaire fait baisser le nombre de personnes qui vont jusqu'au bout, et chaque donnée collectée doit être justifiée par la finalité (principe de minimisation).</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Offre</th><th>Champs justifiés</th><th>Champs à éviter</th></tr>
<tr><td>Liste de contrôle gratuite</td><td>Prénom, adresse e-mail</td><td>Téléphone, adresse postale, date de naissance</td></tr>
<tr><td>Réservation d'entretien</td><td>Nom, téléphone ou e-mail, type de vélo, créneau</td><td>Profession, revenus</td></tr>
<tr><td>Appel découverte B2B</td><td>Nom, fonction, entreprise, e-mail professionnel, nombre approximatif de salariés cyclistes</td><td>Informations personnelles sur les salariés</td></tr>
</table>
<h3>Le consentement à la prospection</h3>
<ul>
<li><strong>Particuliers</strong> : l'envoi d'e-mails de prospection commerciale suppose en principe leur consentement préalable (article L. 34-5 du Code des postes et des communications électroniques). Ce consentement est recueilli par une case <strong>non précochée</strong>, distincte de l'envoi de la ressource demandée. Exception : un client existant peut recevoir des offres pour des produits ou services analogues, s'il a été informé et a pu s'y opposer simplement.</li>
<li><strong>Professionnels</strong> : la prospection par e-mail est possible sans consentement préalable si le message est en rapport avec la profession de la personne, à condition de l'informer et de lui permettre de s'y opposer à tout moment.</li>
<li><strong>Dans tous les cas</strong> : identité claire de l'expéditeur, objet en rapport avec le contenu, lien de désinscription simple et gratuit dans chaque message.</li>
</ul>
<p><strong>Exemple de formulaire Vélos Brindille</strong> :</p>
<ul>
<li>Prénom * — Adresse e-mail *</li>
<li>☐ J'accepte de recevoir par e-mail les conseils et offres de Vélos Brindille (une à deux fois par mois). Désinscription en un clic.</li>
<li>Bouton : « Recevoir ma liste de contrôle »</li>
<li>Mention sous le bouton : « Vélos Brindille [adresse] utilise votre adresse pour vous envoyer la liste de contrôle et, si vous avez coché la case, ses conseils et offres. Vos données sont conservées trois ans après votre dernier contact. Vous pouvez y accéder, les rectifier, les effacer ou vous opposer à leur utilisation en écrivant à [adresse de contact]. Vous pouvez saisir la CNIL. Plus d'informations : politique de confidentialité. »</li>
</ul>
<p>Le guide est envoyé même si la case n'est pas cochée : conditionner une ressource gratuite à l'acceptation de la prospection est une pratique que la CNIL considère comme problématique, car le consentement doit être libre.</p>
<h3>Ce qu'il ne faut pas faire</h3>
<ul>
<li>Récupérer des adresses e-mail visibles sur des profils ou dans des commentaires pour les ajouter à votre liste.</li>
<li>Acheter ou louer un fichier de contacts sans vérifier l'origine et la base légale.</li>
<li>Importer dans un outil d'IA la liste complète de vos contacts pour « l'analyser » : anonymisez, ou utilisez un outil couvert par un contrat conforme (Module 3).</li>
<li>Garder indéfiniment les contacts inactifs : annoncez une durée, puis faites le tri.</li>
</ul>`,
  },
  {
    title: "5.6 – Séquences d'e-mails de bienvenue et de nurturing rédigées avec l'IA",
    content: `<h3>Pourquoi une séquence</h3>
<p>La plupart des personnes qui téléchargent un guide ne sont pas prêtes à acheter le jour même. Le <em>nurturing</em> (de l'anglais « nourrir », on parle aussi d'entretien de la relation) consiste à leur envoyer, sur quelques jours ou semaines, des messages utiles qui renforcent la confiance jusqu'au moment où elles ont besoin de vous. Une <strong>séquence automatisée</strong> est une suite d'e-mails programmés à l'avance, déclenchés par une action (inscription, téléchargement, réservation). Les outils d'e-mailing proposent cette fonction sous le nom d'automatisation ou de scénario.</p>
<h3>La séquence de bienvenue type</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>E-mail</th><th>Moment</th><th>Objectif</th><th>Vélos Brindille</th></tr>
<tr><td>1. Livraison</td><td>Immédiat</td><td>Envoyer la ressource, se présenter</td><td>La liste de contrôle + qui est Karim, ce que fait l'atelier</td></tr>
<tr><td>2. Valeur</td><td>J+2</td><td>Un conseil concret complémentaire</td><td>« Le point n° 4 en vidéo : régler la tension de ses freins »</td></tr>
<tr><td>3. Histoire</td><td>J+5</td><td>Créer un lien, montrer les coulisses</td><td>Pourquoi Karim répare plutôt que de vendre du neuf</td></tr>
<tr><td>4. Preuve</td><td>J+8</td><td>Lever un frein par un exemple réel</td><td>Un client (avec son accord) : vélo récupéré en 48 h</td></tr>
<tr><td>5. Proposition</td><td>J+12</td><td>Invitation claire, sans pression</td><td>« Avant l'hiver, réservez votre contrôle : choisissez votre créneau »</td></tr>
</table>
<p>Ensuite, les contacts consentants reçoivent la lettre d'information régulière (une ou deux par mois), alimentée par les contenus du calendrier éditorial du Module 4.</p>
<h3>Rédiger la séquence avec l'IA</h3>
<p><em>« Tu es rédacteur e-mail pour un atelier de réparation de vélos à Montreuil. Rédige une séquence de bienvenue de 5 e-mails pour des personnes qui viennent de télécharger la liste de contrôle "Le contrôle de 10 minutes avant de rouler en hiver". Plan imposé : [coller le tableau]. Pour chaque e-mail : 3 propositions d'objet (moins de 45 caractères), une phrase d'aperçu, un corps de 80 à 150 mots, un seul CTA. Ton : vouvoiement, chaleureux, direct, signé Karim. Contraintes : aucune urgence artificielle, aucun prix ni délai inventé (laisse [TARIF] et [DÉLAI] à compléter), pas de témoignage inventé (laisse [AVIS CLIENT]). »</em></p>
<p>Les crochets sont une bonne pratique : ils obligent l'IA à laisser la place aux informations réelles au lieu de les inventer. À la relecture, vérifiez :</p>
<ul>
<li>que chaque e-mail apporte quelque chose, même à quelqu'un qui n'achètera pas ;</li>
<li>qu'il n'y a qu'un seul CTA par message ;</li>
<li>que le ton est le vôtre (lisez à voix haute : diriez-vous cela au comptoir ?) ;</li>
<li>que les mentions obligatoires figurent dans le modèle d'e-mail (identité, lien de désinscription).</li>
</ul>
<h3>Segmenter pour personnaliser</h3>
<p>La segmentation consiste à envoyer des messages différents à des groupes différents. Karim crée trois segments simples, à partir d'informations fournies volontairement : « particulier, vélo classique », « particulier, vélo à assistance électrique » (une question facultative sur la page de remerciement) et « entreprise ». Les contacts B2B ne reçoivent pas la séquence « crevaison » mais une séquence propre : fonctionnement de l'offre, questions fréquentes des employeurs, invitation à l'appel découverte.</p>
<h3>Indicateurs de suivi</h3>
<ul>
<li><strong>Taux d'ouverture</strong> : indicatif seulement, car certaines messageries ouvrent automatiquement les e-mails pour en protéger la confidentialité, ce qui fausse la mesure.</li>
<li><strong>Taux de clic</strong> : plus fiable, il montre l'intérêt réel pour le CTA.</li>
<li><strong>Taux de désinscription</strong> : s'il augmente sur un e-mail précis, ce message déplaît ou arrive trop tôt.</li>
<li><strong>Conversions</strong> : réservations ou appels issus de la séquence.</li>
</ul>`,
  },
  {
    title: "5.7 – Le social selling : prospecter sur LinkedIn sans être intrusif",
    content: `<h3>Définition</h3>
<p>Le <em>social selling</em> (vente sociale) consiste à utiliser les réseaux sociaux pour identifier des interlocuteurs pertinents, créer une relation avec eux et faire naître des opportunités commerciales, en apportant de la valeur avant de proposer quoi que ce soit. Il s'oppose à la prospection de masse : envoyer le même message commercial à des centaines d'inconnus. Pour l'offre B2B de Vélos Brindille, LinkedIn est le réseau naturel : on y trouve les gérants, responsables des ressources humaines ou office managers des entreprises voisines.</p>
<h3>Les quatre temps de la vente sociale</h3>
<ol>
<li><strong>Un profil qui inspire confiance</strong> : photo réelle, titre clair (« Atelier vélo à Montreuil · Entretien des vélos de vos salariés »), résumé qui parle des problèmes des clients, page entreprise à jour. Le prospect regardera votre profil avant de répondre.</li>
<li><strong>Identifier les bonnes personnes</strong> : recherche par localisation, secteur et fonction ; entreprises de la zone d'activité ; membres de clubs d'entreprises locaux. Karim dresse une liste de 30 entreprises situées à moins de 2 km.</li>
<li><strong>Interagir avant de solliciter</strong> : commenter de façon utile une publication du prospect, réagir à une actualité de son entreprise, publier soi-même des contenus utiles aux employeurs (sécurité des trajets, bien-être des salariés cyclistes).</li>
<li><strong>Le message personnalisé</strong> : court, centré sur l'autre, avec une question ouverte et sans pièce jointe commerciale au premier contact.</li>
</ol>
<h3>Rédiger un message personnalisé avec l'IA</h3>
<p><em>« Rédige une demande de connexion LinkedIn de moins de 300 caractères de la part de Karim BENALI, gérant de Vélos Brindille, atelier vélo à Montreuil, à l'attention de [prénom], responsable RH d'une entreprise voisine qui a publié la semaine dernière sur [sujet de sa publication]. Fais référence à cette publication de façon précise et sincère. Ne vends rien. Termine par une question simple. Propose 3 variantes. »</em></p>
<p>Ne donnez à l'IA que les informations professionnelles publiques nécessaires. N'utilisez pas d'outil qui automatise l'envoi en masse de messages ou de demandes de connexion : c'est contraire aux conditions d'utilisation de LinkedIn, qui peut restreindre le compte, et cela produit des messages que tout le monde reconnaît.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Message intrusif</th><th>Message personnalisé</th></tr>
<tr><td>« Bonjour, je propose un abonnement d'entretien vélo pour les entreprises. Êtes-vous disponible pour un appel cette semaine ? Voici notre plaquette. »</td><td>« Bonjour Claire, j'ai lu votre post sur la semaine de la mobilité chez [entreprise] : le parking vélo plein, ça fait plaisir à voir ! Je tiens l'atelier vélo de la rue d'à côté. Vos salariés vous parlent-ils parfois de soucis d'entretien ? »</td></tr>
</table>
<p><em>Personnage fictif.</em> Si la personne répond, poursuivez la conversation, posez des questions (section 5.8) et proposez l'appel découverte seulement lorsqu'un besoin apparaît. Si elle ne répond pas, une seule relance, une semaine plus tard, avec un contenu utile (par exemple l'aimant B2B), puis vous arrêtez.</p>
<h3>Règles à respecter</h3>
<ul>
<li>Un message LinkedIn de prospection adressé à un professionnel, en rapport avec son activité, est admis ; respectez immédiatement toute demande d'arrêt.</li>
<li>Si vous copiez les coordonnées d'un prospect dans votre CRM, vous traitez une donnée personnelle : informez-le lors de votre premier échange et conservez seulement l'utile.</li>
<li>Pas de faux profils, pas de faux témoignages, pas de dissimulation de l'intention commerciale.</li>
</ul>`,
  },
  {
    title: "5.8 – Qualifier les prospects, les noter et les suivre dans un petit CRM",
    content: `<h3>Pourquoi qualifier</h3>
<p>Tous les contacts ne se valent pas. Passer une heure au téléphone avec quelqu'un qui n'a ni besoin ni budget, c'est une heure de moins pour les prospects sérieux. Qualifier, c'est vérifier par quelques questions si une opportunité commerciale existe réellement.</p>
<h3>La méthode BANT, adaptée aux TPE</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Question à se poser</th><th>Question à poser au prospect B2B</th></tr>
<tr><td><strong>B</strong>udget</td><td>Peut-il payer ?</td><td>« Avez-vous déjà un budget pour les avantages ou la mobilité de vos salariés ? »</td></tr>
<tr><td><strong>A</strong>utorité</td><td>Est-ce lui qui décide ?</td><td>« Qui d'autre serait concerné par cette décision ? »</td></tr>
<tr><td><strong>N</strong>eed (besoin)</td><td>Le problème existe-t-il ?</td><td>« Combien de salariés viennent à vélo ? Que se passe-t-il quand l'un d'eux a une panne ? »</td></tr>
<tr><td><strong>T</strong>iming (calendrier)</td><td>Quand ?</td><td>« Est-ce un sujet pour cette année ou plutôt pour plus tard ? »</td></tr>
</table>
<p>BANT est un sigle anglais très répandu. Pour un particulier, trois critères simples suffisent souvent : <strong>un besoin identifié</strong> (panne, contrôle saisonnier), <strong>une proximité</strong> (zone de l'atelier) et <strong>une échéance</strong> (« avant la reprise du travail lundi »).</p>
<h3>Le scoring : une note simple</h3>
<p>Le <em>lead scoring</em> (notation des prospects) attribue des points selon le profil et le comportement, pour savoir qui contacter en priorité. Restez simple et transparent :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Signal (contact B2B)</th><th>Points</th></tr>
<tr><td>Entreprise située à moins de 2 km</td><td>+2</td></tr>
<tr><td>Plus de 5 salariés cyclistes déclarés</td><td>+2</td></tr>
<tr><td>Interlocuteur décideur ou prescripteur (gérant, RH)</td><td>+2</td></tr>
<tr><td>A téléchargé l'aimant B2B</td><td>+1</td></tr>
<tr><td>A répondu à un message ou posé une question</td><td>+2</td></tr>
<tr><td>A demandé un tarif ou un appel</td><td>+3</td></tr>
<tr><td>A dit « pas avant l'an prochain »</td><td>-2</td></tr>
</table>
<p>Règle d'action : 7 points ou plus, proposer un appel sous 48 h ; de 4 à 6, continuer à entretenir la relation ; moins de 4, séquence de contenus seulement. Le score aide à décider ; il ne remplace pas votre jugement. Une notation produite par l'IA doit rester explicable : vous devez pouvoir dire pourquoi un prospect a telle note. Et n'automatisez jamais une décision qui produirait des effets importants pour une personne sans intervention humaine (article 22 du RGPD).</p>
<h3>Le petit CRM</h3>
<p>Un CRM (<em>customer relationship management</em>, gestion de la relation client) est l'outil où l'on enregistre ses prospects, leurs échanges et la prochaine action. Pour une TPE, un tableur partagé bien structuré suffit au départ ; un CRM gratuit ou d'entrée de gamme devient utile au-delà de quelques dizaines de prospects actifs.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Colonne</th><th>Exemple</th></tr>
<tr><td>Entreprise / contact</td><td>Imprimerie Duval (fictive) – Claire M., responsable RH</td></tr>
<tr><td>Source</td><td>LinkedIn, commentaire sur la publication « semaine de la mobilité »</td></tr>
<tr><td>Étape</td><td>Contact / Qualifié / Rendez-vous / Proposition / Gagné / Perdu</td></tr>
<tr><td>Score</td><td>8</td></tr>
<tr><td>Dernier échange</td><td>12/10 : 9 salariés à vélo, deux pannes le mois dernier</td></tr>
<tr><td>Prochaine action et date</td><td>Appel découverte jeudi 10h</td></tr>
<tr><td>Consentement / information</td><td>Informée le 12/10 ; e-mail professionnel</td></tr>
</table>
<p>La colonne la plus importante est « prochaine action et date » : un prospect sans prochaine action est un prospect oublié. L'IA peut vous aider à résumer un long échange ou à proposer la prochaine action, à condition de ne lui transmettre que les informations nécessaires, dans un outil dont vous maîtrisez les conditions d'utilisation des données. Prévoyez aussi une durée de conservation : un prospect sans échange depuis trois ans doit être supprimé ou anonymisé, selon la recommandation de la CNIL pour la prospection.</p>`,
  },
];
