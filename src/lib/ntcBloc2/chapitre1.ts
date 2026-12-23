import type { CourseChapter } from "../courseContent";

export const NTCB2_CHAPITRE_1: CourseChapter = {
  title: "Chapitre 1 – Module 1 : organisation de la formation, le bloc 2 du titre NTC et représenter l'entreprise en valorisant son image (BC02-1)",
  description: "Ce premier chapitre présente l'organisation des 35 heures de formation à distance, le métier de négociateur technico-commercial et la place du bloc 2 dans le titre professionnel RNCP39063, ainsi que l'entreprise fictive Hydralis Équipements qui servira de fil rouge. Il traite ensuite la compétence BC02-1 « Représenter l'entreprise et valoriser son image » : identité, posture, présentation en deux minutes, supports, déontologie, visioconférence et RSE. Il se termine par un quiz corrigé de 12 questions et un cas pratique corrigé.",
  sections: [
    {
      title: "1.1 – Bienvenue : comment se déroulent les 35 heures à distance",
      content: `<h3>Une formation 100 % à distance, mais 100 % accompagnée</h3>
<p>Vous suivez l'action de formation « Négocier une solution technique et commerciale et consolider l'expérience client – Bloc 2 du titre professionnel Négociateur technico-commercial (RNCP39063) ». Elle dure <strong>35 heures</strong>, réparties sur <strong>deux semaines</strong>, entièrement en <strong>classe virtuelle</strong> (Google Meet ou Zoom selon la session). Le formateur est présent en direct pendant toutes les heures prévues : il ne s'agit pas d'un parcours en autonomie où l'on regarde des vidéos seul, mais de séances synchrones où l'on écoute, on pratique, on joue des rôles et on reçoit des retours immédiats.</p>
<p>La session de référence se déroule du <strong>lundi 22 mars 2027 au vendredi 2 avril 2027</strong>, à raison de 9 journées : 8 journées de 4 heures (9 h – 13 h) et une dernière journée de 3 heures (9 h – 12 h), soit 8 × 4 + 3 = 35 heures. Le <strong>lundi 29 mars 2027</strong> est le lundi de Pâques : il est férié et non travaillé, aucune séance n'a lieu ce jour-là.</p>

<h3>La classe virtuelle : règles de fonctionnement</h3>
<p>La classe virtuelle reproduit une salle de formation, avec ses règles. Elles ne sont pas là pour contraindre, mais pour que chacun profite pleinement des 35 heures.</p>
<ul>
<li><strong>Connexion 10 minutes avant le début</strong> : le lien de la séance est envoyé par courriel et rappelé la veille. Arriver en avance permet de tester le micro et la caméra sans retarder le groupe.</li>
<li><strong>Caméra allumée</strong> pendant les échanges et les mises en situation : la négociation commerciale se joue aussi sur le non-verbal, et le formateur doit pouvoir observer votre posture.</li>
<li><strong>Micro coupé</strong> quand vous ne parlez pas, pour éviter les bruits parasites ; utilisez la fonction « lever la main » pour demander la parole.</li>
<li><strong>Conversation écrite (chat)</strong> : pour les questions courtes, les liens, les réponses rapides aux sondages.</li>
<li><strong>Sous-salles</strong> : pour les jeux de rôle en binôme ou trinôme (vendeur, acheteur, observateur). Le formateur passe d'une sous-salle à l'autre.</li>
</ul>

<h3>L'émargement électronique par demi-journée</h3>
<p>Comme dans toute action de formation, votre présence doit être prouvée. À distance, cette preuve prend la forme d'un <strong>émargement électronique par demi-journée</strong> : à chaque séance, vous signez en ligne (lien ou espace apprenant) au début de la séance, et le formateur atteste de son côté la séance réalisée. Les journées étant de 4 heures le matin, chaque journée correspond à une demi-journée d'émargement. Les journaux de connexion de la plateforme de visioconférence et les travaux remis complètent cette preuve.</p>
<blockquote><strong>À retenir :</strong> l'émargement n'est pas une formalité administrative sans importance. Il conditionne la justification de la formation auprès du financeur (par exemple le compte personnel de formation, un OPCO ou France Travail). Une signature oubliée doit être signalée le jour même au référent administratif.</blockquote>

<h3>L'assistance technique et pédagogique</h3>
<p>Un apprenant à distance ne doit jamais rester seul face à une difficulté. Deux types d'assistance sont prévus :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Type d'assistance</th><th>Pour quoi ?</th><th>Comment ?</th><th>Délai de réponse visé</th></tr>
<tr><td>Assistance technique</td><td>Problème de connexion, de son, de caméra, d'accès à l'espace apprenant ou aux documents</td><td>Courriel ou téléphone du référent technique indiqués dans la convocation</td><td>Pendant les séances : immédiat ; en dehors : sous 24 h ouvrées</td></tr>
<tr><td>Assistance pédagogique</td><td>Question sur un cours, un exercice, une méthode, la préparation de l'épreuve</td><td>Questions en séance, ou courriel au formateur entre deux séances</td><td>Sous 48 h ouvrées</td></tr>
<tr><td>Référent handicap</td><td>Besoin d'aménagement (sous-titrage, temps supplémentaire, rythme, matériel)</td><td>Contact indiqué dans le livret d'accueil, de préférence avant le début</td><td>Entretien proposé avant la session</td></tr>
</table>

<h3>Les outils dont vous aurez besoin</h3>
<p>Un ordinateur avec une connexion internet stable, une caméra et un casque avec micro, un navigateur à jour, et une suite bureautique (traitement de texte, tableur, présentation) pour produire propositions, calculs de rentabilité et diaporama.</p>
<blockquote><strong>En classe virtuelle :</strong> testez votre matériel la veille, depuis le lieu où vous suivrez la formation.</blockquote>`
    },
    {
      title: "1.2 – Les épreuves du bloc 2 et ce qu'attend le jury",
      content: `<h3>Trois modalités d'évaluation, 6 h 05 au total</h3>
<p>Les modalités d'évaluation du bloc 2, telles que publiées sur la fiche France compétences, comprennent trois épreuves pour une durée totale de <strong>6 h 05</strong> :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Épreuve</th><th>Durée</th><th>Déroulement</th><th>Compétences surtout observées</th></tr>
<tr><td>Mise en situation professionnelle</td><td>4 h 45</td><td>Étude de cas : analyse d'une situation client, rédaction d'une proposition technique et commerciale écrite, puis négociation orale en face à face avec un membre du jury qui joue le client</td><td>BC02-1, BC02-2, BC02-3</td></tr>
<tr><td>Entretien technique</td><td>50 min</td><td>Présentation d'une matrice SWOT, puis questionnement par le jury</td><td>BC02-4 (et mise en perspective des autres compétences)</td></tr>
<tr><td>Questionnement à partir de productions</td><td>30 min</td><td>Présentation d'un diaporama sur l'optimisation de la gestion de la relation client, puis échange avec le jury</td><td>BC02-5</td></tr>
</table>
<p>Vérification : 4 h 45 + 50 min + 30 min = 4 h 45 + 1 h 20 = 6 h 05.</p>
<p>L'organisme de formation prépare à ces épreuves ; il ne délivre pas le titre. Les épreuves se déroulent lors d'une session d'examen organisée par un centre agréé, devant un <strong>jury habilité</strong> composé de professionnels du métier, et la décision relève du ministère du Travail.</p>

<h3>Ce que le jury observe pour BC02-1</h3>
<p>La compétence « Représenter l'entreprise et valoriser son image » n'est pas évaluée par une épreuve isolée : elle est observée <strong>en continu</strong>, en particulier pendant la mise en situation professionnelle. Dès la première minute de la négociation orale, le membre du jury qui joue le client se forge une impression, exactement comme un vrai client.</p>
<ul>
<li><strong>La présentation de soi et de l'entreprise</strong> : le candidat se présente-t-il clairement (nom, fonction, entreprise) ? Présente-t-il l'entreprise de façon concise, crédible et orientée vers le client ?</li>
<li><strong>La posture</strong> : tenue adaptée, attitude ouverte, regard, voix posée, maîtrise du temps.</li>
<li><strong>La cohérence avec la politique commerciale</strong> : le candidat respecte-t-il les marges de manœuvre, les conditions générales de vente, les engagements de qualité de l'entreprise décrite dans le cas ?</li>
<li><strong>L'éthique</strong> : pas de dénigrement du concurrent, pas de promesse impossible, transparence sur les hypothèses.</li>
<li><strong>La valorisation</strong> : le candidat met-il en avant les atouts différenciants (service, références, engagement environnemental) au bon moment et avec des preuves ?</li>
</ul>

<h3>Les erreurs qui coûtent cher</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Erreur fréquente</th><th>Effet sur le jury</th><th>Ce qu'il faut faire</th></tr>
<tr><td>Commencer directement par le produit</td><td>Le candidat semble pressé de vendre, sans s'intéresser au client</td><td>Se présenter, rappeler l'objet du rendez-vous, valider le temps disponible, puis questionner</td></tr>
<tr><td>Critiquer le fournisseur actuel du client</td><td>Le client se sent jugé dans ses choix passés ; manque de professionnalisme</td><td>Reconnaître les qualités de la solution actuelle et s'appuyer sur les faits (âge du matériel, consommation, pannes)</td></tr>
<tr><td>Inventer une remise non prévue dans le cas</td><td>Non-respect de la politique commerciale</td><td>Rester dans les marges indiquées, ou dire « je dois valider ce point avec ma direction »</td></tr>
</table>

<blockquote><strong>Conseil pour l'épreuve :</strong> le jour de la mise en situation, le cas décrit une entreprise que vous ne connaissez pas. Prenez quelques minutes pendant la préparation pour en extraire les éléments d'identité (activité, chiffres clés, valeurs, atouts, politique commerciale). Ce sont eux que vous utiliserez pour « représenter l'entreprise » de façon crédible.</blockquote>`
    },
    {
      title: "1.3 – Le fil rouge : Hydralis Équipements",
      content: `<h3>Une entreprise fictive pour s'entraîner comme en situation réelle</h3>
<p>Tout au long de la formation, nous suivrons une même entreprise et une même affaire. <strong>Hydralis Équipements, les personnes qui y travaillent, ses clients et son concurrent sont entièrement fictifs.</strong> Toute ressemblance avec une entreprise ou une personne existante serait fortuite. Les chiffres sont inventés mais cohérents, afin que les calculs soient réalistes.</p>

<h3>Carte d'identité</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Élément</th><th>Hydralis Équipements (fictive)</th></tr>
<tr><td>Forme juridique</td><td>SAS (société par actions simplifiée)</td></tr>
<tr><td>Siège et atelier</td><td>Villepinte (Seine-Saint-Denis, 93), zone d'activités, avec atelier de préparation et magasin de pièces</td></tr>
<tr><td>Effectif</td><td>64 salariés</td></tr>
<tr><td>Chiffre d'affaires</td><td>14,2 M€ HT</td></tr>
<tr><td>Métier</td><td>Vente, installation et entretien de systèmes d'air comprimé industriel</td></tr>
<tr><td>Zone d'intervention</td><td>Île-de-France et Hauts-de-France</td></tr>
<tr><td>Clientèle</td><td>PME et ETI industrielles : plasturgie, agroalimentaire, pharmacie, travail du bois, mécanique</td></tr>
<tr><td>Concurrent principal</td><td>AirTech Distribution (fictif), distributeur multimarque</td></tr>
</table>

<h3>L'offre</h3>
<p>L'air comprimé est souvent appelé « la quatrième énergie » de l'industrie, après l'électricité, le gaz et l'eau. Il alimente des outils, des vérins, des machines de conditionnement, des presses. Sa production consomme beaucoup d'électricité : c'est pourquoi l'efficacité énergétique est au cœur de l'offre d'Hydralis.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Famille</th><th>Contenu</th><th>Intérêt pour le client</th></tr>
<tr><td>Compresseurs à vis à vitesse variable</td><td>Le moteur adapte sa vitesse à la demande d'air au lieu de fonctionner en tout ou rien</td><td>Consommation réduite quand la demande varie (équipes, pauses, week-ends)</td></tr>
<tr><td>Sécheurs frigorifiques</td><td>Éliminent l'humidité de l'air comprimé</td><td>Protègent les machines et les produits de la corrosion et de l'eau</td></tr>
<tr><td>Réseaux en aluminium</td><td>Tuyauteries à raccords rapides, remplaçant les réseaux acier vieillissants</td><td>Moins de fuites, moins de pertes de charge, modification facile</td></tr>
<tr><td>Récupération de chaleur</td><td>Récupère la chaleur produite par le compresseur pour chauffer de l'eau ou un local</td><td>Économies de chauffage, valorisation d'une énergie perdue</td></tr>
<tr><td>Contrat de maintenance « Sérénité »</td><td>Maintenance préventive (2 visites par an), pièces d'usure incluses, astreinte avec intervention sous 4 h</td><td>Disponibilité de la production, budget maîtrisé</td></tr>
<tr><td>Télésurveillance « Hydralis Connect »</td><td>Capteurs et tableau de bord en ligne : pression, température, heures de marche, alertes</td><td>Anticipation des pannes, suivi de la consommation</td></tr>
</table>

<h3>L'organisation</h3>
<p>Les 64 salariés se répartissent ainsi : direction générale et administration 6 ; direction commerciale 9 (Sandrine VIDAL, 6 technico-commerciaux dont Lucas MOREL, 2 assistantes d'administration des ventes) ; bureau d'études 5 ; service après-vente et maintenance 30 (dont Karim BENALI) ; installation 8 ; magasin et logistique 6. Vérification : 6 + 9 + 5 + 30 + 8 + 6 = 64.</p>
<p>Le chiffre d'affaires se répartit ainsi : équipements et installations 58 % (soit 8,236 M€), maintenance 30 % (4,26 M€), télésurveillance et services d'audit 12 % (1,704 M€). Vérification : 8,236 + 4,26 + 1,704 = 14,2 M€. L'entreprise gère environ 420 contrats Sérénité actifs : la maintenance représente un revenu récurrent qui sécurise l'activité.</p>

<h3>Les personnages</h3>
<ul>
<li><strong>Lucas MOREL</strong> (fictif), technico-commercial, secteur Oise et Val-d'Oise. Ancien technicien de maintenance devenu commercial : il connaît bien la technique et travaille ses compétences de négociation.</li>
<li><strong>Sandrine VIDAL</strong> (fictive), directrice commerciale. Elle fixe les objectifs, valide les remises au-delà des délégations et suit les indicateurs de l'équipe.</li>
<li><strong>Karim BENALI</strong> (fictif), technicien SAV. Il réalise les audits de fuites et les mises en service ; ses observations nourrissent souvent les propositions commerciales.</li>
</ul>

<h3>Le client principal du cas : Plastiques de l'Oise (PLO)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Élément</th><th>Plastiques de l'Oise – PLO (fictive)</th></tr>
<tr><td>Activité</td><td>Injection plastique (pièces techniques pour l'électroménager et l'automobile)</td></tr>
<tr><td>Lieu et taille</td><td>Creil (Oise, 60), 110 salariés, production en 3 équipes</td></tr>
<tr><td>Interlocuteurs</td><td>Thierry LAMBERT, responsable achats ; Claire NGUYEN, responsable maintenance ; Olivier BRUNEAU, directeur général (tous fictifs)</td></tr>
<tr><td>Situation actuelle</td><td>Deux compresseurs à vitesse fixe de 2008 (2 × 30 kW), fuites estimées à 25 % du débit, pannes l'été, facture d'électricité en hausse</td></tr>
</table>
<p>Chaque interlocuteur a ses propres attentes : Thierry LAMBERT regarde le prix, les conditions de paiement et la comparaison des offres ; Claire NGUYEN veut de la fiabilité, des interventions rapides et moins d'arrêts ; Olivier BRUNEAU raisonne en rentabilité, en sécurité de production et en image de l'entreprise auprès de ses donneurs d'ordre.</p>

<h3>Le concurrent : AirTech Distribution (fictif)</h3>
<p>AirTech Distribution est un distributeur multimarque, présent au niveau national, avec des prix d'équipement souvent inférieurs de 5 à 10 %. En revanche, il s'appuie sur des techniciens sous-traitants et ne propose pas d'astreinte sous 4 h dans l'Oise. Hydralis ne gagnera donc pas « sur le prix » : il gagnera sur le coût global, le service et la proximité. Cela ne l'autorise jamais à dénigrer AirTech (voir section 1.5).</p>

<h3>Les valeurs et la démarche RSE</h3>
<p>Hydralis a formalisé quatre valeurs, affichées dans ses locaux et sur son site : <strong>fiabilité</strong> (on tient ses engagements de délai et d'intervention), <strong>transparence</strong> (on explique ses calculs et ses hypothèses), <strong>proximité</strong> (des techniciens basés près des clients), <strong>sobriété énergétique</strong> (on aide le client à consommer moins, même si cela réduit la taille de la machine vendue).</p>
<p>Sa démarche de responsabilité sociétale (RSE) se traduit par des actions concrètes :</p>
<ul>
<li>reprise des anciens compresseurs et orientation vers des filières de recyclage ; collecte des huiles usagées par une filière agréée ;</li>
<li>audits de fuites par détection ultrasonore proposés à tous les clients sous contrat ;</li>
<li>renouvellement progressif de la flotte de véhicules des techniciens vers des motorisations moins émettrices et optimisation des tournées ;</li>
<li>accueil d'apprentis et de personnes en reconversion au SAV, avec un tutorat organisé ;</li>
</ul>
<h4>L'offre type proposée à PLO (rappel pour toute la formation)</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Poste</th><th>Montant HT</th></tr>
<tr><td>Compresseur à vis 37 kW à variation de vitesse</td><td>24 500 €</td></tr>
<tr><td>Sécheur frigorifique</td><td>3 900 €</td></tr>
<tr><td>Réseau en aluminium</td><td>11 800 €</td></tr>
<tr><td>Installation et mise en service</td><td>6 200 €</td></tr>
<tr><td><strong>Total solution de base</strong></td><td><strong>46 400 €</strong></td></tr>
<tr><td>Option récupération de chaleur</td><td>4 300 €</td></tr>
<tr><td><strong>Total avec option</strong></td><td><strong>50 700 €</strong></td></tr>
<tr><td>Contrat Sérénité (3 ans)</td><td>2 950 € par an, soit 8 850 € sur 3 ans</td></tr>
</table>
<p>Vérifications : 24 500 + 3 900 + 11 800 + 6 200 = 46 400 € HT ; 46 400 + 4 300 = 50 700 € HT ; TVA 20 % sur la solution de base = 9 280 €, soit 55 680 € TTC ; avec l'option, TVA = 10 140 €, soit 60 840 € TTC. L'économie d'énergie est estimée entre 21 000 et 38 000 kWh par an selon les hypothèses ; avec un prix de l'électricité <em>retenu comme hypothèse</em> de 0,18 € HT/kWh, cela représente entre 3 780 € et 6 840 € HT par an. Ces chiffres seront détaillés au chapitre consacré à la proposition technique et commerciale.</p>`
    },
    {
      title: "1.4 – Se présenter et présenter l'entreprise en 2 minutes ; choisir ses supports",
      content: `<h3>Pourquoi deux minutes ?</h3>
<p>Au début d'un rendez-vous, le client accorde quelques minutes d'attention avant de vouloir parler de son problème. Une présentation trop longue donne l'impression d'un monologue ; trop courte, elle ne rassure pas. Deux minutes environ (soit 250 à 300 mots à l'oral) permettent de dire l'essentiel et de passer la parole au client. On parle souvent de « pitch » : une présentation brève, structurée et préparée, mais dite de façon naturelle.</p>

<h3>Une structure en cinq temps</h3>
<ol>
<li><strong>Qui je suis</strong> (10 secondes) : nom, fonction, rôle pour ce client.</li>
<li><strong>Qui nous sommes</strong> (30 secondes) : métier, implantation, quelques chiffres clés choisis.</li>
<li><strong>Ce qui nous distingue</strong> (30 secondes) : deux ou trois atouts en lien avec les préoccupations probables du client.</li>
<li><strong>Une preuve</strong> (30 secondes) : une référence comparable ou un résultat mesuré.</li>
<li><strong>Le passage de relais</strong> (10 à 20 secondes) : l'objectif du rendez-vous et une question ouverte pour faire parler le client.</li>
</ol>

<h3>Exemple : la présentation de Lucas MOREL chez PLO</h3>
<blockquote>« Bonjour Madame NGUYEN, bonjour Monsieur LAMBERT. Je suis Lucas MOREL, technico-commercial chez Hydralis Équipements, en charge de l'Oise et du Val-d'Oise. Avant d'être commercial, j'ai été technicien de maintenance pendant six ans : les compresseurs, je les ai aussi réparés.<br />
Hydralis est une entreprise de 64 personnes, basée à Villepinte, spécialisée uniquement dans l'air comprimé industriel : nous vendons, installons et entretenons les compresseurs, les sécheurs et les réseaux, pour des PME et ETI d'Île-de-France et des Hauts-de-France.<br />
Ce qui nous distingue, c'est d'abord la maintenance : trente personnes à notre service après-vente et maintenance, et un engagement d'intervention sous quatre heures pour nos clients sous contrat. C'est ensuite l'efficacité énergétique : nous mesurons avant de proposer, et nous expliquons nos calculs.<br />
Par exemple, chez un fabricant de menuiseries des Hauts-de-France, qui nous a autorisés à le citer, le remplacement de deux compresseurs anciens et la réparation des fuites ont réduit la consommation électrique de l'air comprimé d'environ un quart, mesurée sur douze mois.<br />
Aujourd'hui, mon objectif est surtout de comprendre votre installation et vos difficultés. Madame NGUYEN, pouvez-vous me raconter comment se passent les étés avec vos deux compresseurs ? »</blockquote>
<p>Cette présentation dure environ deux minutes. Elle est <strong>orientée client</strong> (maintenance et fiabilité pour Claire NGUYEN, économies pour Thierry LAMBERT), elle apporte une <strong>preuve</strong> et elle se termine par une <strong>question ouverte</strong> qui lance la découverte.</p>

<h3>Adapter la présentation à l'interlocuteur</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Interlocuteur</th><th>Ce qui l'intéresse</th><th>Atout à mettre en avant</th><th>Preuve adaptée</th></tr>
<tr><td>Responsable maintenance (Claire NGUYEN)</td><td>Fiabilité, disponibilité, facilité d'intervention</td><td>Astreinte sous 4 h, télésurveillance Hydralis Connect, techniciens formés</td><td>Taux de respect du délai d'intervention ; témoignage d'un responsable maintenance</td></tr>
<tr><td>Responsable achats (Thierry LAMBERT)</td><td>Prix, coût global, conditions, sécurité du fournisseur</td><td>Coût global sur la durée, budget de maintenance fixe, transparence des hypothèses</td><td>Calcul de coût global d'une installation comparable</td></tr>
<tr><td>Directeur général (Olivier BRUNEAU)</td><td>Rentabilité, continuité de production, image, RSE</td><td>Retour sur investissement, réduction de la consommation, démarche RSE</td><td>Résultat chiffré chez un client du même secteur</td></tr>
</table>

<h3>Les supports de présentation de l'entreprise</h3>
<p>Le commercial dispose de plusieurs supports. Chacun a un usage précis ; aucun ne remplace l'échange.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Support</th><th>Usage</th><th>Bonnes pratiques</th><th>Pièges</th></tr>
<tr><td>Plaquette commerciale (papier ou PDF)</td><td>Laisser une trace après le rendez-vous, présenter l'offre de façon synthétique</td><td>La remettre à la fin, en soulignant les pages utiles au client</td><td>La lire au client ; distribuer une version périmée</td></tr>
<tr><td>Site internet</td><td>Le client le consulte avant et après le rendez-vous</td><td>Connaître son contenu ; vérifier que ce qu'on dit y est cohérent</td><td>Contredire le site (tarifs, services, zones)</td></tr>
<tr><td>Réseaux sociaux professionnels</td><td>Visibilité, veille, contact, partage de contenus utiles</td><td>Profil complet et à jour, photo professionnelle, partage de contenus de l'entreprise et de conseils techniques</td><td>Publier des informations confidentielles sur un client ; polémiquer</td></tr>
<tr><td>Salons professionnels</td><td>Rencontrer prospects et clients, montrer les produits, faire de la veille concurrentielle</td><td>Préparer les rendez-vous en amont, qualifier les contacts, relancer sous 48 à 72 h</td><td>Rester derrière le stand sur son téléphone ; ne pas relancer</td></tr>
<tr><td>Démonstrations</td><td>Prouver par l'usage (mesure de fuites, tableau de bord de télésurveillance, visite d'une installation de référence)</td><td>Préparer et tester la démonstration ; la relier au besoin du client</td><td>Démonstration qui échoue faute de test ; démonstration hors sujet</td></tr>
</table>
<p><strong>Références clients :</strong> on ne cite un client nommément qu'avec son <strong>accord</strong> ; sinon, on reste anonyme (« un fabricant de menuiseries des Hauts-de-France ») et on ne dévoile aucun chiffre permettant de l'identifier.</p>
<blockquote><strong>En classe virtuelle :</strong> chaque participant présentera sa présentation de deux minutes (personnelle ou Hydralis) devant le groupe. Le groupe utilisera une grille simple : structure respectée, durée, orientation client, preuve, question finale, voix et regard caméra.</blockquote>`
    },
    {
      title: "1.5 – Cohérence du discours, déontologie et éthique commerciale",
      content: `<h3>Parler au nom de l'entreprise : la cohérence avec la politique commerciale</h3>
<p>Le technico-commercial n'est pas un vendeur indépendant : il engage son entreprise. Ce qu'il dit et écrit doit être <strong>cohérent avec la politique commerciale</strong> définie par la direction : gamme proposée, prix et conditions, délégations de remise, délais, garanties, niveau de service, positionnement face à la concurrence.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Élément de politique commerciale</th><th>Exemple chez Hydralis</th><th>Conséquence pour le discours de Lucas</th></tr>
<tr><td>Positionnement</td><td>Spécialiste, service et efficacité énergétique, pas le moins cher</td><td>Argumenter sur le coût global et le service, ne pas s'engager dans une guerre des prix</td></tr>
<tr><td>Conditions générales de vente</td><td>Acompte de 30 % à la commande, solde à 45 jours fin de mois, garantie constructeur et garantie de mise en service</td><td>Annoncer ces conditions dès la proposition ; toute dérogation est négociée et validée</td></tr>
<tr><td>Délégation de remise</td><td>Jusqu'à 5 % par le commercial, jusqu'à 10 % par la directrice commerciale, au-delà par la direction générale</td><td>Ne jamais promettre plus que sa délégation ; dire « je dois le valider » si nécessaire</td></tr>
<tr><td>Niveau de service</td><td>Astreinte sous 4 h pour les contrats Sérénité, dans la zone d'intervention</td><td>Ne pas promettre 4 h à un client hors zone ou sans contrat</td></tr>
</table>
<p>Pour mémoire, le Code de commerce (article L441-1) prévoit que les conditions générales de vente sont communiquées à tout acheteur professionnel qui en fait la demande et qu'elles constituent le « socle unique de la négociation commerciale ». Elles comprennent notamment les conditions de vente, le barème des prix unitaires, les réductions de prix et les conditions de règlement. Les délais de paiement sont encadrés par l'article L441-10 : à défaut de convention, 30 jours après la réception des marchandises ou l'exécution de la prestation ; le délai convenu ne peut dépasser 60 jours à compter de la date d'émission de la facture, ou, par dérogation, 45 jours fin de mois s'il est expressément stipulé et ne constitue pas un abus manifeste. Ces règles seront approfondies au module 2 ; à ce stade, retenez qu'un commercial cohérent connaît les conditions de son entreprise et ne les improvise pas.</p>

<h3>La déontologie commerciale</h3>
<p>La déontologie, ce sont les règles de conduite d'une profession. L'éthique, c'est la réflexion personnelle sur ce qui est juste. En négociation entre professionnels, le Code civil pose un principe général : les contrats doivent être négociés, formés et exécutés de <strong>bonne foi</strong> (article 1104), et l'initiative, le déroulement et la rupture des négociations précontractuelles sont libres mais doivent satisfaire aux exigences de la bonne foi (article 1112). L'article 1112-1 ajoute un <strong>devoir d'information</strong> : la partie qui connaît une information dont l'importance est déterminante pour le consentement de l'autre doit l'en informer, dès lors que celle-ci l'ignore légitimement ou fait confiance à son cocontractant.</p>

<h4>1. Ne pas dénigrer la concurrence</h4>
<p>Dénigrer, c'est jeter le discrédit sur un concurrent, ses produits ou ses services (« AirTech, c'est du matériel bas de gamme », « leurs techniciens n'y connaissent rien »). C'est contraire à la déontologie, cela peut constituer un acte de concurrence déloyale engageant la responsabilité de l'entreprise, et c'est surtout contre-productif : le client a peut-être choisi ce concurrent, et il se sent alors critiqué lui-même.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>À ne pas dire</th><th>À dire</th></tr>
<tr><td>« AirTech, ils sous-traitent tout, ça ne marche jamais. »</td><td>« Je ne connais pas les détails de leur offre dans l'Oise. Ce que je peux vous garantir chez nous, c'est une intervention sous 4 h par nos propres techniciens. Est-ce un critère important pour vous ? »</td></tr>
<tr><td>« Vos compresseurs actuels, c'est de la ferraille. »</td><td>« Vos compresseurs ont rendu service pendant plus de quinze ans. Aujourd'hui, leur technologie à vitesse fixe consomme davantage quand la demande varie, et les pannes d'été montrent qu'ils arrivent en fin de vie. »</td></tr>
<tr><td>« Leur prix est bas parce que leur matériel est mauvais. »</td><td>« Comparons les offres sur le coût global : achat, énergie, maintenance et arrêts de production sur cinq ans. »</td></tr>
</table>

<h4>2. La loyauté</h4>
<p>Être loyal, c'est dire vrai et ne pas exploiter une faiblesse du client : ne pas exagérer les performances, ne pas cacher une limite connue (par exemple, un délai de livraison de huit semaines sur le sécheur), ne pas laisser croire qu'une offre « expire ce soir » si ce n'est pas le cas, ne pas vendre une machine surdimensionnée pour augmenter sa commission. La loyauté vaut aussi envers son entreprise : respecter ses délégations, transmettre fidèlement les informations du client, ne pas « arranger » ses rapports d'activité.</p>

<h4>3. La confidentialité</h4>
<p>Le technico-commercial a accès à des informations sensibles : plans d'usine, volumes de production, consommation énergétique, prix pratiqués, projets d'investissement, et parfois des informations sur des concurrents de son client. Ces informations ne doivent jamais être divulguées à un autre client ou à un tiers. Quelques réflexes :</p>
<ul>
<li>ne pas laisser de documents d'un client visibles lors d'une visite ou d'un partage d'écran chez un autre ;</li>
<li>ne pas publier de photos d'une installation client sur les réseaux sociaux sans autorisation écrite ;</li>
<li>signer et respecter les accords de confidentialité demandés par certains clients ;</li>
<li>traiter les données personnelles des contacts (nom, téléphone, courriel) conformément au RGPD (règlement (UE) 2016/679) : finalité déterminée, données limitées au nécessaire, durée de conservation limitée, sécurité (article 5).</li>
</ul>

<h4>4. Cadeaux d'affaires et prévention de la corruption</h4>
<p>Offrir un calendrier, un stylo ou un déjeuner d'affaires raisonnable est une pratique courante. Mais la frontière avec la corruption existe : la corruption consiste à proposer, donner ou accepter un avantage pour qu'une personne accomplisse ou s'abstienne d'accomplir un acte de sa fonction, par exemple choisir un fournisseur. Elle est pénalement sanctionnée, y compris entre entreprises privées. La loi du 9 décembre 2016 dite « Sapin II » impose aux grandes entreprises (au moins 500 salariés et plus de 100 millions d'euros de chiffre d'affaires) un programme de prévention de la corruption ; beaucoup de PME et ETI, et beaucoup de clients industriels, adoptent des règles comparables.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Situation</th><th>Appréciation</th><th>Réflexe</th></tr>
<tr><td>Offrir un carnet et un stylo Hydralis lors d'un salon</td><td>Objet promotionnel de faible valeur, acceptable</td><td>Aucun</td></tr>
<tr><td>Déjeuner d'affaires après une visite d'installation de référence</td><td>Acceptable s'il reste raisonnable et lié à l'activité</td><td>Respecter la note de frais et la politique du client</td></tr>
<tr><td>Proposer une tablette à Thierry LAMBERT « pour le remercier » pendant la consultation</td><td>Inacceptable : avantage de valeur pendant une décision d'achat</td><td>Ne pas le faire ; en parler à sa hiérarchie en cas de pression</td></tr>
<tr><td>Un acheteur laisse entendre qu'un « geste personnel » accélérerait la décision</td><td>Sollicitation à refuser</td><td>Refuser poliment et clairement, informer sa directrice commerciale, tracer les échanges</td></tr>
<tr><td>Inviter un client et son conjoint à un week-end</td><td>Avantage disproportionné, risque élevé</td><td>Ne pas le faire</td></tr>
</table>
<blockquote><strong>À retenir :</strong> un bon test consiste à se demander « serais-je à l'aise si ce cadeau était connu de tous, y compris de la direction du client et de mes concurrents ? ». Si la réponse est non, on s'abstient. Avant d'offrir quoi que ce soit, on se renseigne sur la politique du client : beaucoup d'acheteurs industriels refusent tout cadeau.</blockquote>`
    },
    {
      title: "1.6 – Représenter l'entreprise en visioconférence et valoriser son image par le service et la RSE",
      content: `<h3>La visioconférence, un rendez-vous à part entière</h3>
<p>De plus en plus de premiers rendez-vous ou de rendez-vous de suivi se font en visioconférence : ils évitent un déplacement, permettent de réunir plusieurs interlocuteurs (achats, maintenance, direction) et de partager des documents. Mais l'image renvoyée par l'écran est aussi importante que celle renvoyée dans un bureau. Un fond désordonné, un son médiocre ou un partage d'écran qui affiche la messagerie peuvent ruiner une bonne préparation.</p>

<h3>Les cinq piliers techniques</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Pilier</th><th>Bonnes pratiques</th><th>Erreurs fréquentes</th></tr>
<tr><td>Le cadre</td><td>Caméra à hauteur des yeux, buste visible, fond neutre ou fond professionnel aux couleurs de l'entreprise, pièce calme</td><td>Caméra en contre-plongée, fond encombré ou personnel, passage de personnes</td></tr>
<tr><td>Le son</td><td>Casque ou écouteurs avec micro, test préalable, micro coupé quand on ne parle pas en réunion à plusieurs</td><td>Micro de l'ordinateur dans une pièce qui résonne, notifications sonores</td></tr>
<tr><td>La lumière</td><td>Lumière face à soi (fenêtre ou lampe devant), visage bien éclairé</td><td>Contre-jour (fenêtre derrière), visage dans l'ombre</td></tr>
<tr><td>Le partage d'écran</td><td>Partager une seule fenêtre ou un seul document, fermer messagerie et notifications, préparer les fichiers à l'avance</td><td>Partager tout le bureau et afficher le dossier d'un autre client</td></tr>
<tr><td>La connexion</td><td>Connexion stable, ordinateur branché sur secteur, solution de repli (numéro de téléphone du client)</td><td>Ordinateur sur batterie qui s'éteint, absence de plan B</td></tr>
</table>

<h3>Les règles du rendez-vous en visioconférence</h3>
<ol>
<li><strong>Avant</strong> : envoyer une invitation claire (objet, date, heure, durée, lien, ordre du jour), vérifier les participants et leur rôle, préparer 3 à 5 diapositives et les documents à montrer, se connecter 5 à 10 minutes en avance.</li>
<li><strong>À l'ouverture</strong> : saluer chaque participant par son nom, vérifier que tout le monde entend et voit, rappeler l'objectif et la durée, demander l'accord avant d'enregistrer (et ne pas enregistrer sans accord).</li>
<li><strong>Pendant</strong> : regarder la caméra quand on parle (c'est le regard du client), solliciter chaque participant par son nom, faire des pauses pour les questions, reformuler plus souvent qu'en présentiel car les signaux non verbaux sont plus difficiles à lire.</li>
<li><strong>À la clôture</strong> : récapituler les points clés et les prochaines étapes, fixer la date du prochain contact, remercier.</li>
<li><strong>Après</strong> : envoyer un compte rendu sous 24 h avec les engagements de chacun et les documents promis, mettre à jour le CRM.</li>
</ol>

<h3>Valoriser l'image par la qualité de service</h3>
<p>L'image d'une entreprise se construit surtout <strong>après la vente</strong>. Le commercial y contribue en suivant les engagements pris et en faisant le lien avec les services internes.</p>
<ul>
<li><strong>Tenir les délais annoncés</strong> : mieux vaut annoncer huit semaines et livrer en sept que promettre six et livrer en huit.</li>
<li><strong>Informer proactivement</strong> : prévenir le client d'un retard avant qu'il ne le découvre, avec une solution.</li>
<li><strong>Traiter les réclamations rapidement</strong> : accuser réception, analyser, répondre, vérifier la satisfaction. Une réclamation bien traitée renforce souvent la confiance.</li>
<li><strong>Mesurer la satisfaction</strong> : questionnaire après installation, indicateurs comme la satisfaction client (CSAT) ou la recommandation (NPS), qui seront étudiés au module 3.</li>
<li><strong>Partager les résultats</strong> : après un an, envoyer au client le bilan de sa consommation mesurée par Hydralis Connect. C'est une preuve concrète que la promesse est tenue.</li>
</ul>

<h3>Valoriser l'image par la RSE</h3>
<p>La responsabilité sociétale des entreprises (RSE) désigne la prise en compte, par l'entreprise, des enjeux sociaux, environnementaux et économiques de son activité. Pour un client industriel comme PLO, c'est un critère de plus en plus présent : ses propres donneurs d'ordre lui demandent de réduire ses consommations et ses émissions, et ses achats sont parfois évalués sur ces critères.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Action RSE d'Hydralis</th><th>Bénéfice pour le client</th><th>Comment le dire sans exagérer</th></tr>
<tr><td>Solutions à variation de vitesse et récupération de chaleur</td><td>Réduction de la consommation d'électricité et de chauffage</td><td>« Selon nos hypothèses, entre 21 000 et 38 000 kWh économisés par an, à confirmer par la mesure. »</td></tr>
<tr><td>Audit de fuites par ultrasons</td><td>Réduction du gaspillage d'air comprimé</td><td>« Nous repérons et chiffrons les fuites ; vous décidez lesquelles réparer en priorité. »</td></tr>
<tr><td>Reprise et recyclage des anciennes machines, collecte des huiles</td><td>Simplicité, traçabilité des déchets</td><td>« Nous reprenons vos deux compresseurs et vous remettons les justificatifs de traitement. »</td></tr>
<tr><td>Tournées optimisées et techniciens de proximité</td><td>Interventions plus rapides, moins de kilomètres parcourus</td><td>« Notre technicien du secteur est basé à moins de 40 minutes de Creil. »</td></tr>
</table>
<blockquote><strong>À retenir :</strong> l'argument RSE doit toujours être <strong>prouvé et mesuré</strong>. Une affirmation vague (« nous sommes une entreprise verte ») ou exagérée nuit à l'image et peut être perçue comme de l'écoblanchiment. Les allégations environnementales doivent être précises, vérifiables et justifiables.</blockquote>`
    },
    {
      title: "1.7 – Quiz de fin de chapitre",
      content: `<h3>Testez vos connaissances</h3>
<p>Répondez aux 12 questions sans regarder le cours, puis vérifiez avec le corrigé. Objectif : au moins 9 bonnes réponses sur 12.</p>
<p><strong>1. Combien d'heures dure la formation et comment est-elle répartie ?</strong><br />A. 35 h sur 5 jours de 7 h en présentiel<br />B. 35 h sur 9 jours : 8 jours de 4 h et un dernier jour de 3 h, en classe virtuelle<br />C. 30 h sur 10 jours de 3 h à distance<br />D. 35 h en autonomie sur une plateforme</p>
<p><strong>2. Comment la présence est-elle prouvée pendant la formation à distance ?</strong><br />A. Par une attestation sur l'honneur en fin de formation<br />B. Par un simple appel du formateur<br />C. Par un émargement électronique par demi-journée, complété par les journaux de connexion et les travaux remis<br />D. Aucune preuve n'est nécessaire à distance</p>
<p><strong>3. Quel est le numéro de fiche RNCP du titre Négociateur technico-commercial ?</strong><br />A. RNCP39063<br />B. RNCP34079<br />C. RNCP41480<br />D. RS6776</p>
<p><strong>4. Quel est l'intitulé exact de la compétence BC02-1 ?</strong><br />A. Prospecter et présenter l'entreprise<br />B. Représenter l'entreprise et valoriser son image<br />C. Promouvoir la marque employeur<br />D. Communiquer sur les réseaux sociaux</p>
<p><strong>5. Quelle est la durée totale des épreuves du bloc 2 ?</strong><br />A. 4 h 45<br />B. 5 h 15<br />C. 6 h 05<br />D. 7 h</p>
<p><strong>6. Quelle épreuve comprend la présentation d'une matrice SWOT ?</strong><br />A. La mise en situation professionnelle<br />B. L'entretien technique<br />C. Le questionnement à partir de productions<br />D. Le positionnement</p>
<p><strong>7. Qu'est-ce qui distingue l'image de l'identité de l'entreprise ?</strong><br />A. L'image est ce que l'entreprise décide d'être ; l'identité est ce que les clients perçoivent<br />B. L'identité est ce que l'entreprise est et veut être ; l'image est ce que les publics perçoivent réellement<br />C. Ce sont deux mots synonymes<br />D. L'image ne concerne que le logo</p>
<p><strong>8. Quelle est la durée conseillée de la présentation de l'entreprise en début de rendez-vous ?</strong><br />A. Environ 2 minutes<br />B. 10 secondes<br />C. 10 minutes<br />D. Elle doit être évitée</p>
<p><strong>9. Le client vous dit qu'il travaille aujourd'hui avec AirTech Distribution. Quelle réponse est la plus professionnelle ?</strong><br />A. « AirTech, c'est du bas de gamme, vous verrez la différence. »<br />B. « Je ne connais pas leur offre en détail ; voici ce que nous garantissons, et comparons sur le coût global. »<br />C. « Leurs techniciens sont tous sous-traitants et incompétents. »<br />D. Ne rien répondre et changer de sujet</p>
<p><strong>10. Un acheteur laisse entendre qu'un « geste personnel » faciliterait la signature. Que faites-vous ?</strong><br />A. Vous proposez un bon d'achat discret<br />B. Vous accordez une remise supplémentaire hors délégation<br />C. Vous refusez clairement, informez votre hiérarchie et tracez les échanges<br />D. Vous ignorez la remarque et continuez</p>
<p><strong>11. En visioconférence, quelle pratique est recommandée pour le partage d'écran ?</strong><br />A. Partager tout le bureau pour gagner du temps<br />B. Partager une seule fenêtre ou un seul document, notifications fermées<br />C. Laisser la messagerie ouverte pour répondre aux urgences<br />D. Ne jamais partager d'écran</p>
<p><strong>12. Selon nos hypothèses, l'économie d'énergie pour PLO est de 21 000 à 38 000 kWh par an, avec un prix retenu de 0,18 € HT/kWh. Quelle fourchette d'économie annuelle annoncez-vous ?</strong><br />A. De 2 100 € à 3 800 € HT<br />B. De 3 780 € à 6 840 € HT<br />C. De 4 536 € à 8 208 € HT<br />D. 6 840 € HT, sans préciser les hypothèses</p>

<h3>Corrigé</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>8 × 4 h + 3 h = 35 h, en classe virtuelle (Google Meet ou Zoom), du 22 mars au 2 avril 2027, le lundi de Pâques étant férié.</td></tr>
<tr><td>2</td><td>C</td><td>L'émargement électronique se fait par demi-journée ; les journaux de connexion et les travaux remis complètent la preuve de présence.</td></tr>
<tr><td>3</td><td>A</td><td>Le titre professionnel Négociateur technico-commercial, niveau 5, est enregistré sous le numéro RNCP39063 (10 juin 2024).</td></tr>
<tr><td>4</td><td>B</td><td>C'est l'intitulé officiel. Les autres propositions ne sont que des aspects partiels de la compétence.</td></tr>
<tr><td>5</td><td>C</td><td>4 h 45 (mise en situation) + 50 min (entretien technique) + 30 min (questionnement à partir de productions) = 6 h 05.</td></tr>
<tr><td>6</td><td>B</td><td>L'entretien technique (50 min) commence par la présentation d'une matrice SWOT, suivie d'un questionnement.</td></tr>
<tr><td>7</td><td>B</td><td>L'identité est maîtrisée par l'entreprise ; l'image se forme chez les publics à chaque contact. Le commercial doit réduire l'écart entre les deux.</td></tr>
<tr><td>8</td><td>A</td><td>Environ 2 minutes (250 à 300 mots) : assez pour rassurer, assez court pour laisser vite la parole au client.</td></tr>
<tr><td>9</td><td>B</td><td>On ne dénigre jamais un concurrent : on valorise ses propres garanties et on ramène la comparaison sur des critères objectifs comme le coût global.</td></tr>
<tr><td>10</td><td>C</td><td>Il s'agit d'une sollicitation qui peut relever de la corruption : refus clair, information de la hiérarchie, traçabilité. La remise hors délégation est aussi une faute.</td></tr>
<tr><td>11</td><td>B</td><td>Partager une seule fenêtre évite d'afficher des informations confidentielles (messagerie, dossiers d'autres clients).</td></tr>
<tr><td>12</td><td>B</td><td>21 000 × 0,18 = 3 780 € ; 38 000 × 0,18 = 6 840 €. On annonce une fourchette en précisant qu'il s'agit d'hypothèses (la réponse C applique à tort la TVA ; une économie d'énergie se raisonne en HT pour une entreprise).</td></tr>
</table>`
    },
    {
      title: "1.8 – Cas pratique corrigé : préparer le premier rendez-vous en visioconférence avec PLO",
      content: `<h3>Contexte</h3>
<p><em>Rappel : Hydralis Équipements, Plastiques de l'Oise et toutes les personnes citées sont fictives.</em></p>
<p>Lucas MOREL, technico-commercial chez Hydralis Équipements, a obtenu un premier rendez-vous en <strong>visioconférence</strong> avec Plastiques de l'Oise (PLO), à Creil, le mardi 13 avril 2027 de 10 h à 10 h 45. Seront présents Thierry LAMBERT (responsable achats) et Claire NGUYEN (responsable maintenance). Olivier BRUNEAU (directeur général) a été mis en copie de l'invitation, mais n'a pas confirmé sa présence.</p>
<p>Lors de l'appel de prise de rendez-vous, Claire NGUYEN a indiqué que les deux compresseurs à vitesse fixe de 2008 (2 × 30 kW) tombent en panne pendant les fortes chaleurs, que l'atelier fonctionne en 3 équipes et qu'un prestataire a estimé les fuites à environ 25 % du débit. Thierry LAMBERT a précisé que la facture d'électricité de l'usine a augmenté et qu'il a déjà reçu une offre d'AirTech Distribution « moins chère ». Sandrine VIDAL, directrice commerciale, rappelle à Lucas que l'objectif de ce premier rendez-vous n'est pas de vendre mais d'obtenir un <strong>audit sur site</strong> (mesure de la consommation et détection des fuites par Karim BENALI).</p>

<h3>Consigne</h3>
<p>Vous êtes Lucas MOREL. Préparez ce premier rendez-vous.</p>
<ol>
<li>Rédigez votre présentation personnelle et la présentation d'Hydralis (environ 2 minutes à l'oral), adaptée aux deux interlocuteurs présents.</li>
<li>Listez les éléments d'identité et les preuves d'Hydralis que vous utiliserez, et indiquez à quel interlocuteur chacun s'adresse.</li>
<li>Préparez l'organisation technique et le déroulé de la visioconférence (avant, ouverture, pendant, clôture, après), y compris les supports que vous partagerez à l'écran.</li>
<li>Thierry LAMBERT vous dit : « AirTech est 8 % moins cher que ce que vous allez me proposer, j'imagine. » Rédigez votre réponse, conforme à la déontologie et à la politique commerciale d'Hydralis.</li>
<li>Comment présenterez-vous l'intérêt énergétique et la démarche RSE d'Hydralis sans exagérer ? Donnez les chiffres que vous pouvez citer et leurs limites.</li>
<li>Rédigez le courriel de compte rendu envoyé après le rendez-vous, en supposant que PLO accepte l'audit sur site.</li>
</ol>

<h3>Corrigé</h3>
<h4>Question 1 – La présentation en 2 minutes</h4>
<blockquote>« Bonjour Madame NGUYEN, bonjour Monsieur LAMBERT, merci de m'accorder ces 45 minutes. Je suis Lucas MOREL, technico-commercial chez Hydralis Équipements, pour l'Oise et le Val-d'Oise. J'ai été technicien de maintenance avant de devenir commercial : je connais vos contraintes de l'intérieur.<br />
Hydralis, ce sont 64 personnes, basées à Villepinte, spécialisées uniquement dans l'air comprimé industriel : compresseurs, sécheurs, réseaux, récupération de chaleur. Nous installons et nous entretenons nous-mêmes : 30 personnes à notre service après-vente et maintenance, et une intervention sous 4 heures pour les clients sous contrat de maintenance.<br />
Notre conviction, c'est qu'un bon équipement est d'abord un équipement bien dimensionné : nous mesurons avant de proposer, et nous montrons nos hypothèses de calcul. Chez un fabricant de menuiseries des Hauts-de-France, qui accepte d'être cité comme référence, la consommation d'électricité liée à l'air comprimé a baissé d'environ un quart, mesurée sur douze mois.<br />
Aujourd'hui, mon objectif n'est pas de vous présenter une offre, mais de comprendre votre installation pour voir si un audit sur site serait utile. Madame NGUYEN, pouvez-vous me décrire ce qui se passe l'été avec vos deux compresseurs ? »</blockquote>
<p>Points clés : présentation de soi, chiffres clés choisis, deux atouts (maintenance pour Claire NGUYEN, coût et transparence pour Thierry LAMBERT), une preuve citée avec accord, objectif du rendez-vous, question ouverte.</p>

<h4>Question 2 – Identité et preuves, par interlocuteur</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Élément</th><th>Interlocuteur visé</th><th>Pourquoi</th></tr>
<tr><td>Spécialiste unique de l'air comprimé, 64 salariés, 14,2 M€ de CA</td><td>Les deux</td><td>Crédibilité et solidité du fournisseur</td></tr>
<tr><td>30 personnes au service après-vente et maintenance, astreinte sous 4 h avec le contrat Sérénité</td><td>Claire NGUYEN</td><td>Répond aux pannes d'été et au besoin de disponibilité</td></tr>
<tr><td>Télésurveillance Hydralis Connect (alertes, suivi des heures de marche)</td><td>Claire NGUYEN</td><td>Anticipation des pannes</td></tr>
<tr><td>Valeur « transparence » : hypothèses de calcul écrites, raisonnement en coût global</td><td>Thierry LAMBERT</td><td>Permet de comparer objectivement avec AirTech</td></tr>
<tr><td>Contrat Sérénité à budget annuel fixe</td><td>Thierry LAMBERT</td><td>Visibilité budgétaire</td></tr>
<tr><td>Référence menuiseries (avec accord), audit de fuites par ultrasons</td><td>Les deux, et Olivier BRUNEAU s'il se connecte</td><td>Preuve mesurée, intérêt énergétique et RSE</td></tr>
<tr><td>Reprise et recyclage des anciens compresseurs</td><td>Olivier BRUNEAU, Claire NGUYEN</td><td>Simplicité, traçabilité, démarche RSE</td></tr>
</table>

<h4>Question 3 – Organisation et déroulé de la visioconférence</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Actions de Lucas</th></tr>
<tr><td>Avant (J-2 à J-0)</td><td>Invitation confirmée avec objet, ordre du jour (présentations 5 min, vos enjeux 20 min, réponses et questions 10 min, suite à donner 10 min), lien et numéro de repli ; test caméra, micro-casque, lumière face à lui, fond neutre aux couleurs d'Hydralis ; ordinateur sur secteur ; notifications et messagerie fermées ; 4 diapositives prêtes ; connexion à 9 h 52.</td></tr>
<tr><td>Ouverture (5 min)</td><td>Salutations nominatives, vérification du son et de l'image, rappel de l'objectif et de la durée, validation de l'ordre du jour, question sur la présence éventuelle d'Olivier BRUNEAU, pas d'enregistrement sans accord.</td></tr>
<tr><td>Pendant (30 min)</td><td>Présentation de 2 minutes, puis découverte : questions ouvertes à Claire NGUYEN (pannes, heures de marche, organisation des équipes, maintenance actuelle) et à Thierry LAMBERT (critères de choix, budget, calendrier, processus de décision) ; reformulations fréquentes ; prise de notes ; regard caméra.</td></tr>
<tr><td>Supports partagés (fenêtre unique)</td><td>Diapositive 1 : Hydralis en chiffres ; diapositive 2 : comment se déroule un audit (mesure sur 7 jours, détection des fuites, restitution) ; diapositive 3 : exemple anonymisé de rapport d'audit ; diapositive 4 : prochaines étapes. Option : démonstration courte du tableau de bord Hydralis Connect sur des données de démonstration, jamais sur les données d'un autre client.</td></tr>
<tr><td>Clôture (10 min)</td><td>Synthèse des enjeux exprimés, proposition de l'audit sur site, choix d'une date, désignation de l'interlocuteur pour l'accès au site, remerciements.</td></tr>
<tr><td>Après (sous 24 h)</td><td>Courriel de compte rendu (question 6), mise à jour du CRM (contacts, besoins, prochaine action, concurrent en place), information de Karim BENALI pour l'audit.</td></tr>
</table>

<h4>Question 4 – Réponse à l'objection sur AirTech</h4>
<blockquote>« Je vous remercie de me le dire franchement. Je ne connais pas le détail de leur proposition et je ne me permettrai pas de la commenter. Ce que je peux vous dire, c'est que le prix d'achat ne représente qu'une partie du coût d'une installation d'air comprimé : l'électricité, la maintenance et les arrêts de production pèsent souvent davantage sur la durée de vie de la machine. C'est justement l'objet de l'audit : mesurer votre consommation réelle pour dimensionner au plus juste. Ensuite, je vous présenterai une offre avec un calcul de coût global et toutes mes hypothèses, que vous pourrez comparer ligne à ligne. Qu'est-ce qui sera le plus important pour vous dans cette comparaison ? »</blockquote>
<p>Justification : pas de dénigrement, pas de remise annoncée (on ne négocie pas un prix qui n'a pas encore été présenté, et une baisse de 8 % dépasserait la délégation de 5 % de Lucas), recentrage sur le coût global, cohérent avec le positionnement d'Hydralis, et question ouverte pour connaître les critères de décision.</p>

<h4>Question 5 – Intérêt énergétique et RSE sans exagérer</h4>
<ul>
<li><strong>Ce que Lucas peut dire</strong> : les compresseurs à vitesse fixe consomment davantage quand la demande d'air varie, ce qui est probable avec 3 équipes ; des fuites de l'ordre de 25 % du débit représentent de l'énergie payée et perdue ; chez des clients comparables, les économies estimées se situent dans une fourchette, par exemple pour PLO entre 21 000 et 38 000 kWh par an <strong>selon les hypothèses</strong>, soit entre 3 780 € et 6 840 € HT par an avec un prix de l'électricité <strong>retenu comme hypothèse</strong> de 0,18 € HT/kWh.</li>
<li><strong>Les limites à énoncer</strong> : ces chiffres sont des estimations avant mesure ; ils dépendent des heures de marche réelles, du profil de consommation, des fuites effectivement réparées et du prix de l'électricité de PLO ; seul l'audit permettra de les confirmer.</li>
<li><strong>La RSE, avec des faits</strong> : audit de fuites par ultrasons, reprise et recyclage des anciens compresseurs, collecte des huiles usagées par une filière agréée, techniciens de proximité. Pas de formule vague du type « solution écologique ».</li>
</ul>

<h4>Question 6 – Courriel de compte rendu</h4>
<blockquote><strong>Objet :</strong> PLO / Hydralis – Compte rendu de notre échange du 13 avril et organisation de l'audit<br /><br />
Madame NGUYEN, Monsieur LAMBERT,<br /><br />
Je vous remercie pour notre échange de ce matin. Voici ce que j'en retiens :<br />
– vos deux compresseurs à vitesse fixe de 2008 (2 × 30 kW) connaissent des pannes en période de forte chaleur, avec un risque pour la production en 3 équipes ;<br />
– les fuites ont été estimées à environ 25 % du débit ;<br />
– votre facture d'électricité est en hausse et vous souhaitez comparer les offres sur des bases objectives.<br /><br />
Comme convenu, Karim BENALI, technicien de notre service après-vente, réalisera l'audit sur site à partir du lundi 26 avril 2027 à 8 h : pose d'enregistreurs pendant 7 jours et détection des fuites par ultrasons. Madame NGUYEN, je vous remercie de me confirmer la personne qui l'accueillera et les consignes de sécurité à respecter.<br /><br />
Je vous restituerai les résultats avec une proposition chiffrée, un calcul de coût global et l'ensemble de nos hypothèses. Vous trouverez ci-joint notre présentation et un exemple anonymisé de rapport d'audit.<br /><br />
Bien cordialement,<br />
Lucas MOREL – Technico-commercial – Hydralis Équipements</blockquote>
<p>Points clés : synthèse fidèle des besoins exprimés, engagement daté et nominatif, demande de validation des conditions d'accès, annonce de la suite, pièces jointes promises, ton professionnel et signature conforme à la charte de l'entreprise.</p>

<h3>Barème sur 20</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Critères</th><th>Points</th></tr>
<tr><td>1</td><td>Structure en cinq temps, durée adaptée, orientation client, preuve, question ouverte</td><td>4</td></tr>
<tr><td>2</td><td>Éléments d'identité exacts, preuves pertinentes, ciblage par interlocuteur</td><td>3</td></tr>
<tr><td>3</td><td>Organisation technique complète (cadre, son, lumière, partage d'écran, repli) et déroulé structuré</td><td>4</td></tr>
<tr><td>4</td><td>Absence de dénigrement, respect de la délégation, recentrage sur le coût global, question finale</td><td>3</td></tr>
<tr><td>5</td><td>Chiffres justes (3 780 € et 6 840 € HT), hypothèses et limites énoncées, RSE factuelle</td><td>3</td></tr>
<tr><td>6</td><td>Compte rendu fidèle, engagements datés, ton et forme professionnels</td><td>3</td></tr>
<tr><td colspan="2"><strong>Total</strong></td><td><strong>20</strong></td></tr>
</table>

<h3>Ce que le formateur évaluera</h3>
<ul>
<li>La capacité à <strong>représenter l'entreprise</strong> de façon crédible et concise, avec des éléments d'identité exacts.</li>
<li>La <strong>posture professionnelle à distance</strong> : préparation technique, maîtrise du temps, regard caméra, gestion de plusieurs interlocuteurs.</li>
<li>Le <strong>respect de la déontologie</strong> : pas de dénigrement, pas de promesse hors délégation, confidentialité des autres clients.</li>
<li>L'<strong>honnêteté des chiffres</strong> : calculs justes, fourchettes et hypothèses clairement présentées.</li>
<li>La <strong>qualité de l'écrit</strong> : compte rendu clair, structuré, sans faute, conforme à l'image de l'entreprise.</li>
<li>La <strong>cohérence avec l'objectif fixé</strong> par la directrice commerciale : obtenir l'audit plutôt que vendre trop tôt.</li>
</ul>`
    }
  ]
};
