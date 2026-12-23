import type { CourseChapter } from "../courseContent";

export const NTCB1_CHAPITRE4: CourseChapter = {
  title: "Chapitre 4 – Module 2 : organiser la prospection d'un secteur — fichier, CRM, cadre juridique et canaux (BC01-3)",
  description: "Situer la prospection dans le cycle de vente, constituer un fichier de prospection à partir de sources licites, structurer et qualifier les fiches prospects, utiliser un CRM pour piloter le pipeline, respecter le cadre juridique de la prospection (RGPD, loi Informatique et libertés, prospection électronique, démarchage téléphonique, intelligence artificielle), choisir et combiner les canaux de prospection, rédiger un e-mail de prospection B2B efficace et conforme et organiser ses sessions de prospection.",
  sections: [
    { title: "4.1 – La prospection dans le cycle de vente", content: `
<h3>Pourquoi prospecter en permanence ?</h3>
<p>Tout portefeuille clients s'érode naturellement : des clients ferment, déménagent, sont rachetés, changent d'interlocuteur ou partent chez un concurrent. Un commercial qui ne prospecte pas voit son chiffre d'affaires baisser mécaniquement, souvent avec retard, quand il est trop tard pour réagir. La prospection sert à :</p>
<ul>
  <li><strong>compenser l'attrition</strong> (les clients perdus chaque année) ;</li>
  <li><strong>développer</strong> le chiffre d'affaires sur un secteur sous-exploité ;</li>
  <li><strong>lancer</strong> un nouveau produit auprès d'une nouvelle cible ;</li>
  <li><strong>alimenter le pipeline</strong> pour lisser l'activité : les affaires d'aujourd'hui viennent de la prospection d'il y a trois ou six mois.</li>
</ul>
<h3>Les étapes du cycle de vente B2B</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Objectif</th><th>Bloc du titre</th></tr>
<tr><td>1. Ciblage et constitution du fichier</td><td>Savoir qui contacter</td><td>Bloc 1 (C2, C3)</td></tr>
<tr><td>2. Prise de contact et qualification</td><td>Vérifier l'intérêt et le besoin, identifier le bon interlocuteur</td><td>Bloc 1 (C3)</td></tr>
<tr><td>3. Obtention du rendez-vous</td><td>Créer l'occasion d'une découverte approfondie</td><td>Bloc 1 (C3)</td></tr>
<tr><td>4. Rendez-vous de découverte</td><td>Comprendre le besoin, le contexte, le centre d'achat</td><td>Bloc 2</td></tr>
<tr><td>5. Proposition et négociation</td><td>Concevoir et défendre une solution adaptée</td><td>Bloc 2</td></tr>
<tr><td>6. Conclusion et suivi</td><td>Obtenir la commande, réussir la mise en œuvre, fidéliser</td><td>Bloc 2</td></tr>
</table>
<p>Le bloc 1 s'arrête à l'obtention du rendez-vous qualifié et au pilotage de toute cette activité ; mais un bon prospecteur pense déjà à la suite : un rendez-vous mal qualifié fait perdre du temps à tout le monde.</p>
<h3>Prospection sortante et entrante</h3>
<p>La <strong>prospection sortante</strong> (outbound) consiste à aller vers les prospects : appels, e-mails, messages, visites. La <strong>prospection entrante</strong> (inbound) consiste à attirer les prospects vers soi : contenus utiles, webinaires, présence sur les salons, recommandations, référencement du site. En B2B technique, les deux se combinent : un webinaire génère des contacts entrants que l'on rappelle ensuite.</p>
<blockquote><strong>À retenir.</strong> La prospection est une activité <em>régulière</em> et <em>mesurée</em>. Deux sessions de deux heures chaque semaine produisent plus de résultats qu'une semaine entière tous les trois mois.</blockquote>
` },
    { title: "4.2 – Constituer le fichier de prospection : les sources", content: `
<h3>Partir de ce que l'on a déjà</h3>
<p>Les premières sources sont internes, gratuites et souvent les plus efficaces :</p>
<ul>
  <li>les <strong>anciens clients</strong> et les clients inactifs (9 sur le secteur de Léa ROUSSEL) ;</li>
  <li>les <strong>prospects déjà contactés</strong> qui n'avaient pas de projet à l'époque ;</li>
  <li>les <strong>demandes entrantes</strong> non abouties (devis non signés, demandes de documentation) ;</li>
  <li>les <strong>recommandations</strong> des clients satisfaits ;</li>
  <li>les <strong>contacts des techniciens et de l'ADV</strong> (sites rencontrés lors d'interventions, appels reçus).</li>
</ul>
<h3>Les sources externes</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Source</th><th>Ce qu'elle apporte</th><th>Points de vigilance</th></tr>
<tr><td>Registres et annuaires publics d'entreprises</td><td>Identification, activité, adresse, effectif, dirigeants</td><td>Pas de contacts opérationnels ; données à compléter</td></tr>
<tr><td>Annuaires professionnels, fédérations, chambres consulaires</td><td>Listes d'entreprises par filière et par territoire</td><td>Conditions d'utilisation à respecter, parfois réservées aux adhérents</td></tr>
<tr><td>Salons et événements</td><td>Contacts qualifiés, rencontrés en personne</td><td>Informer les personnes de l'usage de leurs coordonnées</td></tr>
<tr><td>Réseau social professionnel</td><td>Noms et fonctions des interlocuteurs, actualité</td><td>Les coordonnées ne peuvent pas être extraites massivement ni réutilisées sans information</td></tr>
<tr><td>Sites des entreprises</td><td>Activité, actualités, standard téléphonique, adresses génériques</td><td>Les adresses nominatives ne sont pas toujours publiées pour être utilisées en prospection</td></tr>
<tr><td>Fichiers loués ou achetés</td><td>Volume rapidement disponible</td><td>Vérifier l'origine des données, l'information donnée aux personnes, la date de mise à jour ; exiger des garanties contractuelles</td></tr>
<tr><td>Outils d'enrichissement de données</td><td>Recherche automatique d'e-mails et de numéros</td><td>Origine des données souvent opaque ; risque de collecter des coordonnées personnelles ; vérifier la conformité avant usage</td></tr>
<tr><td>Prescripteurs et partenaires</td><td>Projets en amont, contacts introduits</td><td>Accord du partenaire et du contact</td></tr>
</table>
<blockquote><strong>Erreur fréquente.</strong> Acheter un fichier de 5 000 contacts « pour aller vite ». Sans ciblage ni vérification, on obtient surtout des numéros de standard, des personnes qui ont quitté l'entreprise et un risque juridique. Un fichier de 300 entreprises bien choisies et qualifiées vaut mieux.</blockquote>
<h3>Le fichier de Valvéo : point de départ</h3>
<p>Thomas VIDAL transmet à Léa ROUSSEL un tableur (fictif) de 310 lignes issu de l'ancien commercial et d'un salon. Le diagnostic montre : 41 doublons, 63 lignes sans interlocuteur (standard seulement), 28 contacts dont le dernier échange date de 2021 ou 2022, une colonne « date de naissance », une colonne de commentaires libres contenant des remarques sur la vie privée de certains contacts, et des numéros de portable dont on ignore s'ils sont professionnels. Avant toute prospection, ce fichier doit être <strong>nettoyé, qualifié et mis en conformité</strong> (sections 4.3 et 4.6).</p>
` },
    { title: "4.3 – Structurer et qualifier la fiche prospect", content: `
<h3>Les champs utiles d'une fiche prospect</h3>
<p>La fiche prospect doit contenir ce qui est <strong>nécessaire</strong> pour prospecter efficacement, et seulement cela (principe de minimisation, section 4.6).</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Bloc</th><th>Champs</th></tr>
<tr><td>Entreprise</td><td>Raison sociale, numéro d'identification (SIREN/SIRET), adresse du site, activité, filière, effectif, appartenance à un groupe</td></tr>
<tr><td>Potentiel</td><td>Équipement actuel et âge, volume estimé (ici : lignes de lavage, consommation d'eau), fournisseur actuel, projets connus</td></tr>
<tr><td>Interlocuteurs</td><td>Nom, fonction, rôle dans le centre d'achat, coordonnées <em>professionnelles</em> (téléphone direct ou standard, e-mail professionnel)</td></tr>
<tr><td>Qualification</td><td>Statut (suspect, prospect, piste qualifiée, opportunité, client), score, besoin identifié, budget, décideur, calendrier</td></tr>
<tr><td>Suivi</td><td>Source du contact, date de création, historique des échanges, prochaine action et date, opposition éventuelle à la prospection</td></tr>
</table>
<h3>Les statuts du cycle de vie</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Statut</th><th>Critère de passage</th></tr>
<tr><td>Suspect</td><td>Correspond au profil, pas encore contacté</td></tr>
<tr><td>Prospect</td><td>Contact établi, intérêt possible</td></tr>
<tr><td>Piste qualifiée</td><td>Besoin, interlocuteur et horizon de décision confirmés</td></tr>
<tr><td>Opportunité</td><td>Rendez-vous réalisé et projet chiffrable ; montant et probabilité renseignés</td></tr>
<tr><td>Client</td><td>Première commande</td></tr>
<tr><td>Perdu / sans suite</td><td>Refus, projet abandonné, concurrent retenu (motif renseigné)</td></tr>
</table>
<h3>Qualifier : la méthode BANT et ses variantes</h3>
<p>Qualifier un prospect, c'est vérifier qu'il vaut la peine d'investir du temps. La méthode <strong>BANT</strong> propose quatre critères :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Critère</th><th>Question</th><th>Exemple FiltraCompact (fictif)</th></tr>
<tr><td>B – Budget</td><td>L'entreprise peut-elle financer le projet ?</td><td>Investissement prévu en 2027, ou besoin d'une solution de financement</td></tr>
<tr><td>A – Autorité</td><td>Parle-t-on au décideur, ou sait-on qui décide ?</td><td>Le responsable de production prescrit, le directeur de site signe</td></tr>
<tr><td>N – Need (besoin)</td><td>Le besoin est-il réel et reconnu ?</td><td>Volume de lavage important, coût de l'eau, contrainte sur les rejets</td></tr>
<tr><td>T – Timing (calendrier)</td><td>Quand la décision sera-t-elle prise ?</td><td>Projet d'extension avec décision au second semestre</td></tr>
</table>
<p>D'autres grilles existent (on peut ajouter les critères « concurrence en place » ou « douleur exprimée ») ; l'important est d'utiliser les mêmes critères pour tous les prospects, afin de comparer et de prioriser.</p>
<h3>Nettoyer et entretenir le fichier</h3>
<ul>
  <li><strong>Dédoublonner</strong> : une entreprise, une fiche ; un interlocuteur, une fiche contact rattachée.</li>
  <li><strong>Normaliser</strong> : mêmes libellés de filière, même format de téléphone, majuscules pour les noms.</li>
  <li><strong>Mettre à jour</strong> à chaque contact : changement d'interlocuteur, nouveau projet, opposition.</li>
  <li><strong>Purger</strong> régulièrement les prospects inactifs au-delà de la durée de conservation (section 4.6).</li>
</ul>
<blockquote><strong>À retenir.</strong> Un commentaire dans le CRM doit être <em>professionnel, objectif et utile</em>. Une bonne règle : n'écrire que ce que l'on accepterait que la personne lise, puisqu'elle peut demander à accéder à ses données.</blockquote>
` },
    { title: "4.4 – Le CRM : l'outil central de la prospection", content: `
<h3>À quoi sert un CRM ?</h3>
<p>Un CRM (gestion de la relation client) centralise toutes les informations sur les clients et les prospects et toutes les interactions avec eux. Pour le technico-commercial, il remplit cinq fonctions :</p>
<ol>
  <li><strong>Mémoire</strong> : historique des appels, e-mails, rendez-vous, devis ; on ne repart jamais de zéro.</li>
  <li><strong>Organisation</strong> : tâches, rappels, relances programmées, agenda.</li>
  <li><strong>Pilotage</strong> : pipeline des opportunités par étape, montants, probabilités.</li>
  <li><strong>Mesure</strong> : rapports et statistiques (nombre d'appels, taux de rendez-vous, devis, ventes) qui alimentent le tableau de bord.</li>
  <li><strong>Partage</strong> : l'équipe (ADV, techniciens, direction) voit la même information.</li>
</ol>
<h3>Le pipeline</h3>
<p>Le pipeline présente les opportunités en colonnes selon leur étape : <em>à qualifier</em>, <em>rendez-vous fixé</em>, <em>découverte faite</em>, <em>devis envoyé</em>, <em>négociation</em>, <em>gagné</em>, <em>perdu</em>. Chaque opportunité porte un montant et une probabilité. Le <strong>pipeline pondéré</strong> (somme des montants × probabilités) donne une estimation du chiffre d'affaires à venir.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Opportunités (fictives)</th><th>Montant</th><th>Probabilité</th><th>Montant pondéré</th></tr>
<tr><td>Rendez-vous fixé</td><td>8</td><td>148 000 €</td><td>10 %</td><td>14 800 €</td></tr>
<tr><td>Découverte faite</td><td>5</td><td>92 500 €</td><td>25 %</td><td>23 125 €</td></tr>
<tr><td>Devis envoyé</td><td>4</td><td>74 000 €</td><td>40 %</td><td>29 600 €</td></tr>
<tr><td>Négociation</td><td>2</td><td>37 000 €</td><td>70 %</td><td>25 900 €</td></tr>
<tr><td><strong>Total</strong></td><td><strong>19</strong></td><td><strong>351 500 €</strong></td><td></td><td><strong>93 425 €</strong></td></tr>
</table>
<h3>Les bonnes pratiques de saisie</h3>
<ul>
  <li>Saisir <strong>immédiatement</strong> après chaque contact (ou au plus tard le jour même).</li>
  <li>Renseigner systématiquement le <strong>résultat</strong> de l'appel (joint, absent, message laissé, rendez-vous, refus, rappel demandé) et la <strong>prochaine action</strong> avec une date.</li>
  <li>Utiliser les <strong>champs structurés</strong> (listes déroulantes) plutôt que le texte libre : c'est ce qui permet les statistiques.</li>
  <li>Enregistrer les <strong>oppositions</strong> (« ne plus contacter ») dans un champ dédié, respecté par tous et par les outils d'e-mailing.</li>
  <li>Ne jamais conserver de données sans rapport avec la relation professionnelle.</li>
</ul>
<h3>Quel outil ?</h3>
<p>Il existe de nombreux CRM, des solutions gratuites ou peu coûteuses pour les petites entreprises jusqu'aux plateformes complètes des grands groupes. Le choix dépend de la taille de l'équipe, des besoins (pipeline, e-mailing, téléphonie, mobilité) et de l'intégration avec les autres outils (messagerie, devis, facturation). Pour le commercial, l'essentiel est de maîtriser les fonctions de base : fiches, activités, tâches, pipeline, rapports. Les guides publics destinés aux TPE et PME (par exemple ceux de France Num) aident à comparer les solutions.</p>
<blockquote><strong>Lien avec l'épreuve du bloc 1.</strong> Lors de la simulation d'appel, le jury peut vous demander ce que vous saisissez ensuite dans le CRM. Une réponse structurée (résultat, interlocuteur et fonction, besoin, objections, rendez-vous, prochaine action, opposition éventuelle) montre une pratique professionnelle.</blockquote>
` },
    { title: "4.5 – Le cadre juridique de la prospection : vue d'ensemble", content: `
<h3>Pourquoi le commercial doit connaître le droit de la prospection</h3>
<p>Prospecter, c'est utiliser des données personnelles (le nom, la fonction, le téléphone, l'e-mail d'une personne) et solliciter des personnes qui n'ont rien demandé. Le droit encadre ces deux aspects. Le commercial n'a pas besoin d'être juriste, mais il doit connaître les principes, appliquer les bonnes pratiques et savoir quand demander conseil (service juridique, délégué à la protection des données de l'entreprise). Les textes évoluent : la veille réglementaire (chapitre 2) inclut ces règles.</p>
<h3>Les textes de référence</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Texte</th><th>Objet principal pour la prospection</th></tr>
<tr><td>Règlement (UE) 2016/679 du 27 avril 2016, dit règlement général sur la protection des données (RGPD)</td><td>Principes de traitement des données personnelles, bases légales, information des personnes, droits (dont le droit d'opposition à la prospection), sécurité</td></tr>
<tr><td>Loi n° 78-17 du 6 janvier 1978 relative à l'informatique, aux fichiers et aux libertés (« Informatique et libertés »)</td><td>Loi française qui complète et adapte le RGPD ; rôle de la CNIL</td></tr>
<tr><td>Article L34-5 du Code des postes et des communications électroniques (issu de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique)</td><td>Prospection directe par courrier électronique, SMS et automates d'appel</td></tr>
<tr><td>Articles L223-1 et suivants du Code de la consommation, loi n° 2020-901 du 24 juillet 2020, décret n° 2022-1313 du 13 octobre 2022, loi n° 2025-594 du 30 juin 2025 (article 13)</td><td>Démarchage téléphonique des <strong>consommateurs</strong> : jours et horaires, fréquence, et depuis le 11 août 2026, consentement préalable</td></tr>
<tr><td>Référentiel de la CNIL relatif à la gestion des activités commerciales (délibération n° 2021-131 du 23 septembre 2021)</td><td>Recommandations pratiques, notamment les durées de conservation des données des clients et prospects</td></tr>
<tr><td>Règlement (UE) 2024/1689 sur l'intelligence artificielle</td><td>Obligations de transparence lorsque des personnes interagissent avec un système d'IA ou reçoivent des contenus générés</td></tr>
</table>
<h3>B2B ou B2C : une distinction essentielle</h3>
<p>Les règles diffèrent selon que l'on prospecte des <strong>professionnels</strong> (B2B), sollicités dans le cadre de leur activité professionnelle, ou des <strong>particuliers</strong> (B2C). Le technico-commercial travaille en B2B, mais il doit connaître les deux régimes : certains prospects (artisans individuels, professions libérales) sont à la frontière, et une erreur de canal ou de cible peut faire basculer dans le régime B2C, beaucoup plus strict.</p>
<blockquote><strong>À retenir.</strong> « Entre entreprises, tout est permis » est faux. En B2B aussi, la personne contactée doit être informée, pouvoir s'opposer simplement, et ses données doivent être limitées au nécessaire et conservées pour une durée définie.</blockquote>
` },
    { title: "4.6 – RGPD et loi Informatique et libertés appliqués au fichier de prospection", content: `
<h3>Une donnée personnelle, c'est quoi ?</h3>
<p>Une donnée personnelle est toute information se rapportant à une personne physique identifiée ou identifiable. Le nom et le prénom d'un responsable de production, son e-mail nominatif (prenom.nom@entreprise.fr), son numéro de ligne directe sont des données personnelles, <strong>même s'ils sont professionnels</strong>. En revanche, la raison sociale d'une société, son chiffre d'affaires ou une adresse générique (contact@entreprise.fr) ne sont pas, en eux-mêmes, des données personnelles.</p>
<h3>Les principes de l'article 5 du RGPD appliqués à la prospection</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Principe</th><th>Signification</th><th>Application au fichier Valvéo (fictif)</th></tr>
<tr><td>Finalité déterminée</td><td>Les données sont collectées pour un but précis</td><td>Prospection commerciale des établissements agroalimentaires pour l'offre de Valvéo</td></tr>
<tr><td>Minimisation</td><td>Seules les données nécessaires à la finalité sont collectées</td><td>Supprimer la date de naissance et les commentaires sur la vie privée</td></tr>
<tr><td>Exactitude</td><td>Les données sont exactes et mises à jour</td><td>Corriger les fonctions, supprimer les contacts partis</td></tr>
<tr><td>Limitation de la conservation</td><td>Les données ne sont pas gardées indéfiniment</td><td>Purge des prospects sans échange depuis plus de 3 ans</td></tr>
<tr><td>Sécurité et confidentialité</td><td>Les données sont protégées (article 32)</td><td>Fichier dans le CRM avec accès nominatifs, plus de tableur envoyé en pièce jointe</td></tr>
</table>
<h3>La base légale de la prospection B2B : l'intérêt légitime</h3>
<p>Tout traitement de données doit reposer sur une base légale (article 6 du RGPD). Pour la prospection commerciale de professionnels, la base généralement retenue est l'<strong>intérêt légitime</strong> de l'entreprise (article 6.1.f), à condition que la prospection soit en rapport avec la profession de la personne et qu'elle ne porte pas une atteinte excessive à ses droits. Contacter le responsable de production d'une laiterie pour lui présenter un équipement de production est en rapport avec sa profession ; lui envoyer une offre de vacances ne l'est pas.</p>
<h3>L'information des personnes (articles 13 et 14)</h3>
<p>Les personnes doivent être informées que leurs données sont utilisées : identité de l'entreprise, finalité (prospection), base légale, destinataires, durée de conservation, droits et manière de les exercer, et — lorsque les données n'ont pas été collectées auprès d'elles — la source des données. En pratique :</p>
<ul>
  <li>lors d'une collecte directe (salon, formulaire), une mention d'information courte et un lien vers la politique de confidentialité ;</li>
  <li>lors d'une collecte indirecte (fichier, annuaire), une information au plus tard au premier contact, par exemple dans le premier e-mail ou par un lien envoyé après l'appel.</li>
</ul>
<h3>Le droit d'opposition (article 21)</h3>
<p>Toute personne peut s'opposer, à tout moment et sans avoir à se justifier, à l'utilisation de ses données à des fins de prospection. L'opposition doit être simple à exercer (un lien de désinscription, une réponse « je ne souhaite plus être contacté ») et respectée sans délai : on enregistre l'opposition dans le CRM et on ne sollicite plus la personne. Les autres droits (accès, rectification, effacement) doivent aussi pouvoir être exercés ; la CNIL rappelle qu'il faut répondre aux demandes dans un délai d'un mois.</p>
<h3>La durée de conservation</h3>
<p>Selon le référentiel de la CNIL relatif à la gestion des activités commerciales, les données d'un prospect peuvent être conservées <strong>au maximum 3 ans à compter de leur collecte ou du dernier contact émanant du prospect</strong> (une réponse, une demande, un clic sur un lien par exemple). Au-delà, on supprime ou on anonymise, sauf si le prospect a de nouveau manifesté de l'intérêt. Pour Valvéo, les 28 contacts sans échange depuis 2021 ou 2022 doivent être supprimés (en 2027, plus de 3 ans se sont écoulés).</p>
<h3>Check-list « fichier conforme »</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Point de contrôle</th><th>Oui / Non</th></tr>
<tr><td>L'origine de chaque contact est connue et renseignée</td><td></td></tr>
<tr><td>Seules les données utiles à la prospection sont conservées</td><td></td></tr>
<tr><td>Aucune donnée sensible ni commentaire sur la vie privée</td><td></td></tr>
<tr><td>Les coordonnées sont professionnelles</td><td></td></tr>
<tr><td>Les personnes sont informées au plus tard au premier contact</td><td></td></tr>
<tr><td>Les oppositions sont enregistrées et respectées</td><td></td></tr>
<tr><td>Les prospects inactifs depuis plus de 3 ans sont supprimés</td><td></td></tr>
<tr><td>Le fichier est stocké dans un outil sécurisé avec accès limités</td><td></td></tr>
</table>
<blockquote><strong>Erreur fréquente.</strong> Penser que parce qu'une information est visible sur internet (profil public, annuaire), on peut la réutiliser librement. Le caractère public d'une donnée ne supprime ni l'obligation d'information, ni le droit d'opposition, ni le principe de minimisation.</blockquote>
` },
    { title: "4.7 – Prospection par e-mail et démarchage téléphonique : les règles", content: `
<h3>La prospection par courrier électronique (article L34-5 du CPCE)</h3>
<p>La prospection directe par e-mail ou par SMS est encadrée par l'article L34-5 du Code des postes et des communications électroniques. La CNIL en précise l'application :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th></th><th>Particuliers (B2C)</th><th>Professionnels (B2B)</th></tr>
<tr><td>Principe</td><td><strong>Consentement préalable</strong> : libre, spécifique, éclairé et univoque (case non pré-cochée)</td><td><strong>Information et droit d'opposition</strong> : la prospection est possible sans consentement préalable si le message est en rapport avec la profession de la personne</td></tr>
<tr><td>Exceptions</td><td>Clients existants pour des produits ou services analogues ; prospection non commerciale</td><td>—</td></tr>
<tr><td>Dans tous les cas</td><td colspan="2">Identifier clairement l'émetteur ; offrir un moyen simple et gratuit de s'opposer (lien de désinscription) ; respecter les oppositions ; un objet de message en rapport avec le contenu</td></tr>
</table>
<p>Les adresses génériques d'entreprise (contact@, info@, commercial@) ne sont pas attachées à une personne identifiée : elles ne relèvent pas de ces règles sur les données personnelles, mais les bonnes pratiques (identité de l'émetteur, possibilité de ne plus recevoir de messages) restent recommandées.</p>
<h3>Le démarchage téléphonique : régime des consommateurs</h3>
<p>Le démarchage téléphonique des consommateurs a été profondément réformé :</p>
<ul>
  <li>Le décret n° 2022-1313 du 13 octobre 2022 limite les appels aux jours ouvrés du lundi au vendredi, de 10 h à 13 h et de 14 h à 20 h, et à quatre sollicitations au plus sur une période de 30 jours pour un même consommateur.</li>
  <li>La loi n° 2025-594 du 30 juin 2025 contre toutes les fraudes aux aides publiques (article 13) a remplacé, à compter du <strong>11 août 2026</strong>, le système d'opposition (inscription sur la liste Bloctel) par un principe de <strong>consentement préalable</strong> : un consommateur ne peut plus être démarché par téléphone sans y avoir consenti, sauf lorsque l'appel concerne un contrat en cours.</li>
</ul>
<h3>Et la prospection téléphonique en B2B ?</h3>
<p>Ces règles du Code de la consommation visent les consommateurs. La prospection téléphonique d'un professionnel, pour un objet en rapport avec son activité professionnelle, reste possible sur la base de l'intérêt légitime. Mais elle n'est pas sans règles : la personne doit être <strong>informée</strong> (identité de l'entreprise, objet de l'appel, origine de ses coordonnées si elle le demande) et pouvoir <strong>s'opposer simplement</strong> ; son opposition doit être enregistrée et respectée. Et le bon sens commercial rejoint le droit : appeler aux heures de travail, se présenter clairement, ne pas harceler.</p>
<blockquote><strong>Attention aux frontières.</strong> Un artisan, un agriculteur ou un commerçant joint sur son téléphone personnel, ou sollicité pour un produit sans rapport avec son activité, peut relever du régime des consommateurs. En cas de doute, vérifier le contexte et appliquer la règle la plus protectrice.</blockquote>
<h3>L'intelligence artificielle dans la prospection</h3>
<p>Les outils d'IA (rédaction d'e-mails, assistants conversationnels sur un site, voix de synthèse, enrichissement automatique) se diffusent dans la prospection. Le règlement (UE) 2024/1689 sur l'intelligence artificielle, d'application progressive, prévoit notamment des obligations de <strong>transparence</strong> : une personne qui échange avec un système d'IA doit en être informée, et certains contenus générés doivent être identifiables comme tels. Pour le commercial, cela se traduit par quatre réflexes :</p>
<ol>
  <li>ne jamais présenter un assistant automatisé comme un humain ;</li>
  <li>relire, vérifier et personnaliser tout texte produit par une IA ;</li>
  <li>ne pas saisir de données personnelles ou confidentielles dans un outil non validé par l'entreprise ;</li>
  <li>vérifier l'origine des données « trouvées » par des outils d'enrichissement avant de les importer dans le CRM.</li>
</ol>
<h3>Tableau récapitulatif : permis ou interdit ?</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Situation</th><th>Réponse</th><th>Pourquoi</th></tr>
<tr><td>Envoyer un e-mail de présentation de FiltraCompact au responsable de production d'une laiterie, avec lien de désinscription</td><td>Permis</td><td>B2B, en rapport avec sa profession, information et opposition</td></tr>
<tr><td>Envoyer le même e-mail sans identifier Valvéo ni proposer de désinscription</td><td>Interdit</td><td>Identité de l'émetteur et opposition obligatoires</td></tr>
<tr><td>Rappeler une personne qui a dit « je ne veux plus être contacté »</td><td>Interdit</td><td>Droit d'opposition (article 21 du RGPD)</td></tr>
<tr><td>Conserver la date de naissance des contacts « pour leur souhaiter leur anniversaire »</td><td>À proscrire</td><td>Non nécessaire à la finalité (minimisation)</td></tr>
<tr><td>Appeler un particulier pour lui vendre un adoucisseur sans son consentement préalable (après le 11 août 2026)</td><td>Interdit</td><td>Régime des consommateurs (loi du 30 juin 2025)</td></tr>
<tr><td>Garder un prospect qui n'a donné aucune nouvelle depuis 4 ans</td><td>À proscrire</td><td>Durée de conservation de 3 ans (référentiel CNIL)</td></tr>
<tr><td>Faire répondre les demandes du site par un assistant d'IA présenté comme « Julie, conseillère »</td><td>À proscrire</td><td>Transparence : la personne doit savoir qu'elle échange avec une IA</td></tr>
<tr><td>Appeler le standard d'une conserverie pour demander le nom du responsable de production</td><td>Permis</td><td>Démarche B2B normale, en se présentant clairement</td></tr>
</table>
<p>Pour aller plus loin : les pages de la CNIL « La prospection commerciale par courrier électronique » et « Prospection commerciale par téléphone (hors automate d'appel) : quelles sont les règles ? » (cnil.fr), et les textes sur legifrance.gouv.fr et eur-lex.europa.eu.</p>
` },
    { title: "4.8 – Choisir ses canaux de prospection", content: `
<h3>Critères de choix</h3>
<p>Le choix des canaux dépend de la cible (qui sont les interlocuteurs, comment travaillent-ils ?), de l'offre (complexe ou simple, chère ou non), du cycle de vente, des moyens disponibles et de la réglementation. On combine en général plusieurs canaux dans une <strong>séquence</strong>.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Canal</th><th>Taux de réponse</th><th>Coût par contact</th><th>Qualité de la relation</th><th>Quand l'utiliser</th></tr>
<tr><td>Téléphone</td><td>Moyen</td><td>Moyen (temps)</td><td>Bonne : échange direct</td><td>Qualifier, obtenir un rendez-vous, relancer</td></tr>
<tr><td>E-mail</td><td>Faible</td><td>Très faible</td><td>Limitée</td><td>Ouvrir le contact, envoyer une information utile, confirmer</td></tr>
<tr><td>Réseau social professionnel</td><td>Variable</td><td>Faible</td><td>Bonne si personnalisée</td><td>Identifier, se faire connaître, prendre contact avec un interlocuteur difficile à joindre</td></tr>
<tr><td>Courrier postal ciblé</td><td>Faible à moyen</td><td>Moyen</td><td>Moyenne, se remarque</td><td>Invitation à un événement, documentation de qualité</td></tr>
<tr><td>Salon, événement, démonstration</td><td>Élevé sur place</td><td>Élevé</td><td>Très bonne</td><td>Montrer, rassurer, rencontrer plusieurs décideurs</td></tr>
<tr><td>Webinaire</td><td>Moyen</td><td>Faible à moyen</td><td>Bonne (expertise)</td><td>Éduquer la cible, générer des contacts entrants</td></tr>
<tr><td>Recommandation</td><td>Très élevé</td><td>Très faible</td><td>Excellente (confiance)</td><td>Systématiquement auprès des clients satisfaits</td></tr>
</table>
<h3>La séquence multicanale</h3>
<p>Une séquence est un enchaînement planifié de contacts sur plusieurs canaux, chacun apportant une valeur nouvelle. Exemple fictif pour la cible prioritaire de Valvéo :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Jour</th><th>Canal</th><th>Contenu</th><th>Objectif</th></tr>
<tr><td>J0</td><td>E-mail</td><td>Présentation courte, lien avec l'activité du site, proposition d'un échange de 20 minutes, lien de désinscription</td><td>Ouvrir le contact</td></tr>
<tr><td>J3</td><td>Téléphone</td><td>Appel en référence à l'e-mail</td><td>Qualifier, obtenir un rendez-vous</td></tr>
<tr><td>J7</td><td>Réseau social</td><td>Invitation personnalisée (sans argumentaire)</td><td>Créer un lien, être visible</td></tr>
<tr><td>J15</td><td>E-mail</td><td>Cas client (fictif) et invitation à la journée de démonstration</td><td>Apporter une preuve, proposer un événement</td></tr>
<tr><td>Fin</td><td>—</td><td>Arrêt de la séquence ; recontact dans 6 mois si aucune opposition</td><td>Respecter la personne, garder le contact</td></tr>
</table>
<p>À tout moment, si la personne répond, la séquence s'arrête et l'on passe à un échange personnalisé ; si elle s'oppose, on cesse tout contact.</p>
<h3>Le social selling en pratique</h3>
<ul>
  <li><strong>Un profil orienté client</strong> : photo professionnelle, titre qui dit ce que vous apportez (« J'aide les industriels de l'agroalimentaire à réduire leur consommation d'eau de process »), résumé concret, coordonnées professionnelles.</li>
  <li><strong>Un réseau ciblé</strong> : responsables production, qualité, maintenance et directeurs de site des entreprises cibles, prescripteurs, clients.</li>
  <li><strong>Des contenus utiles</strong> : un conseil technique, un retour d'expérience (avec l'accord du client), une information réglementaire expliquée ; pas de publicité permanente.</li>
  <li><strong>Des interactions</strong> : commenter de façon pertinente les publications des prospects, féliciter pour une réussite (extension, certification).</li>
  <li><strong>Des messages personnalisés</strong> : jamais de message automatique ni d'argumentaire dès l'invitation ; proposer un échange quand la relation est établie.</li>
</ul>
<h3>Salons, journées techniques et démonstrations</h3>
<p>Un salon se prépare <strong>avant</strong> (prise de rendez-vous avec les prospects prioritaires, invitations), se vit <strong>pendant</strong> (accueil, qualification rapide, prise de notes, prise de rendez-vous) et se rentabilise <strong>après</strong> (relance sous 48 heures, saisie CRM, rendez-vous). Une journée de démonstration chez un client pilote est souvent plus efficace qu'un grand salon pour une offre technique : les prospects voient le produit en situation réelle et entendent un pair.</p>
` },
    { title: "4.9 – Rédiger un e-mail de prospection B2B efficace et conforme", content: `
<h3>La structure d'un e-mail de prospection</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Élément</th><th>Règles</th><th>Exemple Valvéo (fictif)</th></tr>
<tr><td>Objet</td><td>Court (moins de 50 caractères), précis, lié au prospect, sans promesse exagérée ni majuscules</td><td>« Eau de lavage : un retour d'expérience en Drôme »</td></tr>
<tr><td>Accroche</td><td>Une phrase qui montre que l'e-mail est écrit pour cette entreprise</td><td>« J'ai lu que la Laiterie du Haut-Vivarais agrandit son atelier de conditionnement. »</td></tr>
<tr><td>Bénéfice</td><td>Ce que le prospect peut y gagner, prudemment chiffré</td><td>« Plusieurs laiteries réduisent leur consommation d'eau de lavage grâce au recyclage — de 30 à 40 % selon le fabricant, à mesurer sur votre site. »</td></tr>
<tr><td>Preuve</td><td>Référence, démonstration, donnée vérifiable</td><td>« Une conserverie de la Drôme équipée en 2026 accueille une démonstration le 13 mai. »</td></tr>
<tr><td>Appel à l'action</td><td>Un seul, simple et peu engageant</td><td>« Seriez-vous disponible 20 minutes mardi 20 ou jeudi 22 avril pour en parler ? »</td></tr>
<tr><td>Signature</td><td>Nom, fonction, entreprise, téléphone, adresse</td><td>Léa ROUSSEL, technico-commerciale, Valvéo Industrie, Saint-Priest</td></tr>
<tr><td>Mentions</td><td>Identité de l'émetteur, information sur les données, moyen simple de s'opposer</td><td>« Vous recevez ce message en raison de vos fonctions. Pour ne plus être contacté, répondez “STOP” ou cliquez ici. »</td></tr>
</table>
<h3>Exemple complet commenté</h3>
<blockquote>
<p><strong>Objet</strong> : Eau de lavage : un retour d'expérience en Drôme</p>
<p>Bonjour Monsieur Arnaud,</p>
<p>J'ai lu que la Laiterie du Haut-Vivarais agrandit son atelier de conditionnement d'ici la fin de l'année. Avec des volumes de lavage plus importants, la question de la consommation d'eau devient souvent un sujet pour les responsables de production.</p>
<p>Valvéo Industrie conçoit à Saint-Priest des unités de filtration qui permettent de réutiliser une partie des eaux de lavage — de 30 à 40 % d'économie selon le fabricant, à vérifier par une mesure sur votre site. Une conserverie de la Drôme équipée l'an dernier accueille une démonstration le jeudi 13 mai.</p>
<p>Seriez-vous disponible 20 minutes, mardi 20 ou jeudi 22 avril, pour un premier échange par téléphone ou en visioconférence ?</p>
<p>Bien cordialement,<br>Léa ROUSSEL – Technico-commerciale – Valvéo Industrie – Saint-Priest – 04 00 00 00 00</p>
<p><em>Vous recevez ce message en raison de vos fonctions. Vos coordonnées professionnelles proviennent de [source]. Pour ne plus recevoir de messages de notre part, répondez « STOP » ou utilisez ce lien. En savoir plus sur vos données : [lien vers la politique de confidentialité].</em></p>
</blockquote>
<p><em>Exemple entièrement fictif (personnes, entreprises, numéro).</em> Commentaires : l'e-mail tient en moins de 120 mots ; il parle du prospect avant de parler de Valvéo ; le chiffre est présenté honnêtement ; un seul appel à l'action avec deux options ; les mentions obligatoires sont présentes.</p>
<h3>Les erreurs à éviter</h3>
<ul>
  <li>Un e-mail générique envoyé à toute la base (« Madame, Monsieur, notre société leader… »).</li>
  <li>Une pièce jointe lourde dès le premier message (souvent bloquée, rarement ouverte).</li>
  <li>Plusieurs appels à l'action (« visitez notre site, téléchargez notre catalogue, appelez-nous, suivez-nous »).</li>
  <li>Des promesses invérifiables (« économisez 50 % garantis »).</li>
  <li>L'absence de moyen de s'opposer ou d'identité claire de l'émetteur.</li>
  <li>Un texte rédigé par une IA et envoyé sans relecture : ton impersonnel, erreurs de faits, nom du prospect mal orthographié.</li>
</ul>
<h3>Mesurer l'efficacité</h3>
<p>Les outils d'e-mailing mesurent le taux d'ouverture (à interpréter avec prudence, car il est faussé par certaines messageries), le taux de clic et surtout le <strong>taux de réponse</strong> et le <strong>nombre de rendez-vous</strong> obtenus. On peut tester deux versions d'un objet ou d'une accroche sur deux échantillons comparables (test A/B) et garder la meilleure (chapitre 6).</p>
` },
    { title: "4.10 – Organiser ses sessions de prospection", content: `
<h3>Préparer en amont</h3>
<p>Une session de prospection efficace se prépare : liste des prospects à contacter (triés par score), fiches à jour, objectif de la session (nombre d'appels, de rendez-vous), script et réponses aux objections à portée de main, agenda ouvert pour proposer des créneaux, environnement calme.</p>
<h3>Choisir les créneaux</h3>
<p>En B2B, les meilleurs créneaux dépendent des interlocuteurs : les responsables de production sont souvent plus disponibles tôt le matin (avant les réunions) ou en fin de journée ; les directeurs de site en début ou en fin de journée ; on évite les lundis matin chargés et les veilles de jours fériés. Le CRM permet d'analyser, sur quelques semaines, les créneaux où le taux de joignabilité est le meilleur.</p>
<h3>Se fixer des quotas réalistes</h3>
<p>Pour Léa ROUSSEL (fictif) : 20 appels par session de 2 heures (environ 6 minutes par appel avec la saisie), soit 40 appels par semaine et environ 520 appels sur le trimestre ; objectif de 3 à 4 rendez-vous par semaine.</p>
<h3>Après la session</h3>
<ul>
  <li>Toutes les fiches sont à jour (résultat, prochaine action, date).</li>
  <li>Les e-mails de confirmation de rendez-vous et les envois promis sont partis.</li>
  <li>Les rappels sont programmés dans le CRM.</li>
  <li>On note le bilan de la session : appels, joints, rendez-vous, objections rencontrées, ce qui a marché.</li>
</ul>
<blockquote><strong>À retenir.</strong> La prospection est un sport d'endurance : la préparation, la régularité et le suivi font la différence, plus que le talent oratoire.</blockquote>
` },
    { title: "4.11 – Quiz corrigé", content: `
<p><strong>1. L'e-mail nominatif professionnel d'un responsable de production (prenom.nom@entreprise.fr) est :</strong></p>
<ul><li>a. Une donnée d'entreprise, non protégée</li><li>b. Une donnée personnelle</li><li>c. Une donnée sensible au sens du RGPD</li><li>d. Une donnée publique librement réutilisable</li></ul>
<p><strong>2. La base légale généralement retenue pour la prospection commerciale de professionnels est :</strong></p>
<ul><li>a. L'obligation légale</li><li>b. L'intérêt légitime</li><li>c. La mission d'intérêt public</li><li>d. Le contrat de travail</li></ul>
<p><strong>3. En B2B, un e-mail de prospection en rapport avec la profession du destinataire nécessite :</strong></p>
<ul><li>a. Son consentement écrit préalable</li><li>b. L'accord de son employeur</li><li>c. Son information et la possibilité de s'opposer simplement</li><li>d. Aucune condition</li></ul>
<p><strong>4. Quel texte encadre la prospection directe par courrier électronique ?</strong></p>
<ul><li>a. L'article L34-5 du Code des postes et des communications électroniques</li><li>b. Le Code de la route</li><li>c. Le Code de l'urbanisme</li><li>d. Le Code des marchés publics uniquement</li></ul>
<p><strong>5. Selon le référentiel de la CNIL, les données d'un prospect sans contact de sa part sont conservées au maximum :</strong></p>
<ul><li>a. 6 mois</li><li>b. 1 an</li><li>c. 3 ans</li><li>d. 10 ans</li></ul>
<p><strong>6. Depuis le 11 août 2026, le démarchage téléphonique des consommateurs suppose :</strong></p>
<ul><li>a. Leur inscription sur Bloctel</li><li>b. Leur consentement préalable, sauf contrat en cours</li><li>c. Un appel le dimanche uniquement</li><li>d. Aucune règle particulière</li></ul>
<p><strong>7. Un contact vous dit : « Ne m'appelez plus. » Vous devez :</strong></p>
<ul><li>a. Le rappeler dans un mois</li><li>b. Lui envoyer un e-mail à la place</li><li>c. Enregistrer son opposition dans le CRM et ne plus le solliciter</li><li>d. Le transmettre à un collègue</li></ul>
<p><strong>8. La méthode BANT qualifie un prospect selon :</strong></p>
<ul><li>a. Le budget, l'autorité, le besoin, le calendrier</li><li>b. La banque, l'adresse, le nom, le téléphone</li><li>c. Le bénéfice, l'avantage, la note, le tarif</li><li>d. Le bilan, l'activité, le nombre de salariés, la TVA</li></ul>
<p><strong>9. Le pipeline pondéré se calcule en additionnant :</strong></p>
<ul><li>a. Les montants des devis gagnés</li><li>b. Les montants des opportunités multipliés par leur probabilité</li><li>c. Le nombre d'appels</li><li>d. Les montants des opportunités perdues</li></ul>
<p><strong>10. Dans une séquence multicanale, que faites-vous si le prospect répond à l'e-mail de J0 ?</strong></p>
<ul><li>a. Vous continuez la séquence automatique</li><li>b. Vous arrêtez la séquence et passez à un échange personnalisé</li><li>c. Vous l'appelez trois fois le même jour</li><li>d. Vous le supprimez du fichier</li></ul>
<p><strong>11. Un bon objet d'e-mail de prospection est :</strong></p>
<ul><li>a. « OFFRE EXCEPTIONNELLE !!! »</li><li>b. « Bonjour »</li><li>c. « Eau de lavage : un retour d'expérience en Drôme »</li><li>d. « Présentation de notre société leader du marché »</li></ul>
<p><strong>12. Un assistant conversationnel d'IA sur le site de l'entreprise doit :</strong></p>
<ul><li>a. Être présenté comme un conseiller humain</li><li>b. Être identifié comme un système d'IA</li><li>c. Collecter le plus de données possible</li><li>d. Remplacer le commercial</li></ul>
<p><strong>13. Quelle donnée doit être supprimée d'un fichier de prospection B2B ?</strong></p>
<ul><li>a. La fonction du contact</li><li>b. Le nom de l'entreprise</li><li>c. Un commentaire sur la vie privée du contact</li><li>d. La source du contact</li></ul>
<p><strong>14. Le canal qui offre souvent le meilleur taux de conversion est :</strong></p>
<ul><li>a. La recommandation d'un client satisfait</li><li>b. L'e-mail de masse</li><li>c. La visite sans rendez-vous</li><li>d. Le fichier acheté</li></ul>
<h3>Corrigé</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>b</td><td>Elle identifie une personne physique, même dans un cadre professionnel.</td></tr>
<tr><td>2</td><td>b</td><td>Article 6.1.f du RGPD, si la prospection est en rapport avec la profession.</td></tr>
<tr><td>3</td><td>c</td><td>Doctrine de la CNIL sur l'article L34-5 du CPCE.</td></tr>
<tr><td>4</td><td>a</td><td>Issu de la loi pour la confiance dans l'économie numérique de 2004.</td></tr>
<tr><td>5</td><td>c</td><td>À compter de la collecte ou du dernier contact émanant du prospect.</td></tr>
<tr><td>6</td><td>b</td><td>Loi n° 2025-594 du 30 juin 2025, article 13.</td></tr>
<tr><td>7</td><td>c</td><td>Droit d'opposition à la prospection (article 21 du RGPD).</td></tr>
<tr><td>8</td><td>a</td><td>Budget, Authority, Need, Timing.</td></tr>
<tr><td>9</td><td>b</td><td>Il estime le chiffre d'affaires probable.</td></tr>
<tr><td>10</td><td>b</td><td>La séquence sert à obtenir une réponse ; dès qu'elle arrive, on personnalise.</td></tr>
<tr><td>11</td><td>c</td><td>Précis, lié au prospect, sans exagération.</td></tr>
<tr><td>12</td><td>b</td><td>Obligation de transparence (règlement (UE) 2024/1689).</td></tr>
<tr><td>13</td><td>c</td><td>Non nécessaire, inapproprié et contraire à la minimisation.</td></tr>
<tr><td>14</td><td>a</td><td>La confiance transmise par un pair raccourcit le cycle.</td></tr>
</table>
` },
    { title: "4.12 – Cas pratique corrigé : qualifier et mettre en conformité un extrait de fichier", content: `
<h3>Énoncé</h3>
<p>Thomas VIDAL transmet à Léa ROUSSEL un extrait de 12 lignes du fichier de Valvéo Industrie (données entièrement fictives). Nous sommes en avril 2027.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>N°</th><th>Entreprise</th><th>Effectif</th><th>Contact</th><th>Coordonnées</th><th>Dernier contact</th><th>Commentaire</th></tr>
<tr><td>1</td><td>Fromagerie des Monts du Vercors</td><td>65</td><td>Resp. production</td><td>Ligne directe, e-mail nominatif</td><td>2026</td><td>Projet de nouvelle ligne</td></tr>
<tr><td>2</td><td>Conserverie Rhodanienne</td><td>110</td><td>Standard</td><td>Standard</td><td>Jamais</td><td>—</td></tr>
<tr><td>3</td><td>Laiterie du Haut-Vivarais</td><td>85</td><td>Resp. production</td><td>E-mail nominatif</td><td>2025</td><td>Extension annoncée</td></tr>
<tr><td>4</td><td>Salaisons de la Valloire</td><td>40</td><td>Directeur</td><td>Portable (origine inconnue)</td><td>2021</td><td>« Divorcé, difficile »</td></tr>
<tr><td>5</td><td>Biscuiterie des Baronnies</td><td>28</td><td>Resp. maintenance</td><td>Ligne directe</td><td>2026</td><td>A demandé à ne plus être appelé</td></tr>
<tr><td>6</td><td>Jus de Fruits de l'Eyrieux</td><td>35</td><td>Resp. qualité</td><td>E-mail nominatif, date de naissance</td><td>2024</td><td>—</td></tr>
<tr><td>7</td><td>Fromagerie des Monts du Vercors</td><td>65</td><td>Resp. production</td><td>Ligne directe</td><td>2026</td><td>Doublon de la ligne 1</td></tr>
<tr><td>8</td><td>Brasserie du Vivarais</td><td>12</td><td>Gérant</td><td>contact@ (générique)</td><td>Jamais</td><td>—</td></tr>
<tr><td>9</td><td>Charcuterie des Collines</td><td>22</td><td>Resp. production</td><td>E-mail nominatif</td><td>2022</td><td>Aucun échange depuis</td></tr>
<tr><td>10</td><td>Laiterie de la Drôme provençale</td><td>58</td><td>Directrice de site</td><td>Ligne directe</td><td>2027</td><td>A répondu à l'e-mail de mars</td></tr>
<tr><td>11</td><td>Confiturerie de l'Ouvèze</td><td>15</td><td>Gérante</td><td>Téléphone (domicile ?)</td><td>Jamais</td><td>Entreprise individuelle</td></tr>
<tr><td>12</td><td>Boissons du Pilat Sud</td><td>48</td><td>Resp. production</td><td>E-mail nominatif</td><td>2026</td><td>Client Pumpex</td></tr>
</table>
<p><strong>Travail demandé :</strong></p>
<ol>
  <li>Indiquez pour chaque ligne l'action à mener (conserver, compléter, corriger, supprimer, fusionner, ne plus contacter).</li>
  <li>Attribuez un niveau de priorité (1, 2 ou 3) aux lignes conservées, en justifiant par le potentiel et l'accessibilité.</li>
  <li>Précisez les mentions à faire figurer dans le premier e-mail adressé aux contacts conservés.</li>
  <li>Rédigez l'e-mail destiné à la ligne 3.</li>
</ol>
<h3>Corrigé</h3>
<p><strong>1 et 2. Actions et priorités.</strong></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>N°</th><th>Action</th><th>Priorité</th><th>Justification</th></tr>
<tr><td>1</td><td>Conserver, fusionner avec la ligne 7</td><td>1</td><td>Potentiel fort (65 salariés, filière fromagère, projet de ligne), interlocuteur identifié</td></tr>
<tr><td>2</td><td>Compléter : identifier le responsable de production par le standard</td><td>2</td><td>Potentiel fort (110 salariés), accès à construire</td></tr>
<tr><td>3</td><td>Conserver (dernier contact 2025, moins de 3 ans)</td><td>1</td><td>Extension annoncée, signal de veille fort</td></tr>
<tr><td>4</td><td>Supprimer le commentaire et le portable d'origine inconnue ; contact de 2021 sans échange : supprimer la fiche contact, garder l'entreprise comme suspect à requalifier</td><td>3</td><td>Plus de 3 ans sans échange, commentaire inacceptable, donnée d'origine inconnue</td></tr>
<tr><td>5</td><td>Enregistrer l'opposition : ne plus contacter cette personne</td><td>—</td><td>Droit d'opposition à respecter</td></tr>
<tr><td>6</td><td>Supprimer la date de naissance, conserver le contact</td><td>2</td><td>Filière boissons, taille moyenne</td></tr>
<tr><td>7</td><td>Fusionner avec la ligne 1</td><td>—</td><td>Doublon</td></tr>
<tr><td>8</td><td>Conserver l'adresse générique ; chercher le gérant par téléphone</td><td>3</td><td>Petite taille (12 salariés), hors cible prioritaire</td></tr>
<tr><td>9</td><td>Dernier contact 2022 : plus de 3 ans sans échange en avril 2027 ; supprimer le contact</td><td>3</td><td>Durée de conservation dépassée</td></tr>
<tr><td>10</td><td>Conserver, passer en « prospect », appeler rapidement</td><td>1</td><td>A répondu : intérêt manifesté, dernier contact récent</td></tr>
<tr><td>11</td><td>Vérifier qu'il s'agit d'un numéro professionnel ; à défaut, ne pas appeler ce numéro (risque de démarcher un particulier) ; passer par un e-mail professionnel ou un courrier</td><td>3</td><td>Entreprise individuelle de 15 salariés, frontière B2B/B2C</td></tr>
<tr><td>12</td><td>Conserver ; préparer un argumentaire complémentaire à la maintenance de Pumpex</td><td>2</td><td>Potentiel correct, concurrent en place</td></tr>
</table>
<p><strong>3. Mentions du premier e-mail.</strong> Identité de Valvéo Industrie et de l'expéditrice ; raison du contact (fonctions de la personne) ; origine des coordonnées ; possibilité de s'opposer simplement (lien ou réponse « STOP ») ; lien vers la politique de confidentialité (droits, durée de conservation).</p>
<p><strong>4. E-mail à la ligne 3</strong> (exemple) : objet « Votre extension et l'eau de lavage » ; accroche sur l'extension annoncée ; bénéfice prudemment chiffré (de 30 à 40 % selon le fabricant, à mesurer) ; preuve (démonstration du 13 mai chez un client) ; appel à l'action (20 minutes, deux créneaux) ; signature complète ; mentions d'information et d'opposition.</p>
<h3>Barème sur 20</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Critère</th><th>Points</th></tr>
<tr><td>Actions justes sur les 12 lignes (dont opposition, doublon, durée de conservation, minimisation)</td><td>8</td></tr>
<tr><td>Priorités cohérentes et justifiées</td><td>4</td></tr>
<tr><td>Mentions obligatoires complètes</td><td>3</td></tr>
<tr><td>E-mail personnalisé, efficace et conforme</td><td>5</td></tr>
</table>
` },
    { title: "4.13 – Pour aller plus loin : exercices d'entraînement corrigés sur le fichier, le cadre juridique et les canaux", content: `
<h3>Exercice d'entraînement 1 — Permis ou non ? Dix situations</h3>
<p><strong>Énoncé.</strong> Pour chaque situation (fictive), indiquez si la pratique est conforme et justifiez.</p>
<ol>
  <li>Léa envoie un e-mail de présentation de FiltraCompact à la responsable qualité d'une conserverie, avec un lien de désinscription.</li>
  <li>Thomas importe dans le CRM 2 000 adresses e-mail achetées à un prestataire qui ne peut pas dire d'où elles viennent.</li>
  <li>Un collègue garde dans le CRM la mention « Mme X est malade depuis janvier » pour savoir quand la rappeler.</li>
  <li>Léa appelle le standard d'une laiterie et demande le nom du responsable de production.</li>
  <li>Une campagne d'e-mails est envoyée depuis une adresse sans signature ni nom d'entreprise.</li>
  <li>Un prospect répond « STOP » ; il est retiré de la séquence et marqué « opposition » dans le CRM.</li>
  <li>En septembre 2026, un collègue appelle des particuliers sans leur consentement pour leur vendre un purificateur d'eau.</li>
  <li>Léa supprime les contacts sans échange depuis plus de trois ans.</li>
  <li>Un assistant automatique répond aux visiteurs du site en se présentant comme « Paul, conseiller technique », sans indiquer qu'il s'agit d'une IA.</li>
  <li>Léa transfère le fichier prospects complet en pièce jointe à un partenaire installateur, sans accord ni information des personnes.</li>
</ol>
<p><strong>Corrigé.</strong></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>N°</th><th>Conforme ?</th><th>Justification</th></tr>
<tr><td>1</td><td>Oui</td><td>B2B, en rapport avec sa profession, information et opposition</td></tr>
<tr><td>2</td><td>Non</td><td>Origine inconnue : impossible de garantir l'information des personnes et la licéité de la collecte</td></tr>
<tr><td>3</td><td>Non</td><td>Donnée de santé, sensible, sans rapport avec la finalité ; à supprimer</td></tr>
<tr><td>4</td><td>Oui</td><td>Démarche B2B courante, en se présentant clairement</td></tr>
<tr><td>5</td><td>Non</td><td>L'identité de l'émetteur et le moyen de s'opposer sont obligatoires</td></tr>
<tr><td>6</td><td>Oui</td><td>Respect du droit d'opposition</td></tr>
<tr><td>7</td><td>Non</td><td>Depuis le 11 août 2026, consentement préalable des consommateurs (loi du 30 juin 2025)</td></tr>
<tr><td>8</td><td>Oui</td><td>Durée de conservation du référentiel de la CNIL</td></tr>
<tr><td>9</td><td>Non</td><td>Transparence : la personne doit savoir qu'elle échange avec un système d'IA</td></tr>
<tr><td>10</td><td>Non</td><td>Transmission à un tiers non prévue ni annoncée ; sécurité insuffisante (pièce jointe)</td></tr>
</table>
<h3>Exercice d'entraînement 2 — Construire un scoring</h3>
<p><strong>Énoncé.</strong> Avec la grille de scoring de la section 3.4 (filière forte consommatrice 3 points, plus de 50 salariés 2 points ou 20 à 49 salariés 1 point, signal de veille 2 points, interlocuteur nommé 1 point, moins d'une heure de trajet 1 point, ancien client ou recommandé 1 point), notez trois prospects fictifs : (a) fromagerie de 65 salariés, projet de ligne, interlocuteur connu, 1 h 15 de trajet ; (b) biscuiterie de 28 salariés, aucun signal, standard seulement, 40 minutes ; (c) brasserie de 55 salariés, ancien client, recommandée par un client, interlocuteur connu, 50 minutes, aucun signal.</p>
<p><strong>Corrigé.</strong> (a) 3 + 2 + 2 + 1 + 0 + 0 = 8/10 : priorité 1. (b) 0 + 1 + 0 + 0 + 1 + 0 = 2/10 : traitement ultérieur ou à faible coût. (c) 3 + 2 + 0 + 1 + 1 + 1 = 8/10 : priorité 1 (la filière boissons est forte consommatrice d'eau).</p>
<h3>Exercice d'entraînement 3 — Réécrire un mauvais e-mail</h3>
<p><strong>Énoncé.</strong> Réécrivez l'e-mail fictif suivant : « Objet : PROMOTION !!! — Madame, Monsieur, Valvéo, leader des solutions de pompage, de filtration, de vannes et de traitement, vous présente sa gamme complète (catalogue de 40 pages joint). Visitez notre site, appelez-nous, suivez-nous sur les réseaux. Cordialement, le service commercial. »</p>
<p><strong>Corrigé (exemple).</strong> Objet : « Eau de lavage de vos lignes : un retour d'expérience régional ». Corps : « Bonjour Madame Lefort, en tant que responsable qualité de la Conserverie Rhodanienne, vous suivez sans doute la consommation d'eau de vos lignes. Une conserverie de la Drôme a réduit la sienne grâce au recyclage des eaux de lavage — de 30 à 40 % selon le fabricant, à vérifier par une mesure sur votre site. Seriez-vous disponible 20 minutes le mardi 4 ou le jeudi 6 mai pour en parler ? Bien cordialement, Léa ROUSSEL, technico-commerciale, Valvéo Industrie, Saint-Priest, téléphone. » Mentions : raison de l'envoi, origine des coordonnées, lien ou réponse « STOP » pour ne plus être contactée, lien vers la politique de confidentialité. Plus de pièce jointe ni de multiples appels à l'action.</p>
<h3>Exercice d'entraînement 4 — Concevoir une séquence pour une cible difficile</h3>
<p><strong>Énoncé.</strong> Les directeurs de site des établissements de plus de 100 salariés sont très difficiles à joindre. Proposez une séquence de quatre contacts sur trois semaines, combinant au moins trois canaux.</p>
<p><strong>Corrigé (exemple).</strong> J0 : courrier postal personnalisé avec invitation à la démonstration et synthèse chiffrée d'un cas client. J5 : appel à l'assistante de direction pour vérifier la réception et proposer un créneau de 20 minutes. J10 : message personnalisé sur un réseau social professionnel faisant référence au courrier. J20 : e-mail court avec le témoignage vidéo du client et deux créneaux ; arrêt ensuite, recontact dans 6 mois sauf opposition. En parallèle : obtenir l'appui du responsable de production, déjà rencontré, pour introduire le sujet auprès du directeur.</p>
<h3>Exercice d'entraînement 5 — Lire un pipeline</h3>
<p><strong>Énoncé.</strong> Le pipeline fictif de Léa compte : 10 opportunités au stade « rendez-vous fixé » (probabilité 10 %), 6 au stade « découverte faite » (25 %), 5 « devis envoyé » (40 %), 2 « négociation » (70 %), toutes à 18 500 € HT. Calculez le pipeline total et le pipeline pondéré. Est-il suffisant pour atteindre 4 ventes au trimestre ?</p>
<p><strong>Corrigé.</strong> Total : 23 × 18 500 = 425 500 €. Pondéré : (10 × 0,10 + 6 × 0,25 + 5 × 0,40 + 2 × 0,70) × 18 500 = (1 + 1,5 + 2 + 1,4) × 18 500 = 5,9 × 18 500 = 109 150 €, soit environ 5,9 ventes probables. C'est suffisant en théorie pour 4 ventes (74 000 €), à condition que les cycles de vente permettent de conclure dans le trimestre : les opportunités au stade « rendez-vous fixé » concluront probablement au trimestre suivant.</p>
` },
    { title: "4.14 – Organiser un salon ou une journée technique de A à Z, et fiche mémo de conformité", content: `
<h3>Avant l'événement</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Échéance</th><th>Tâche</th><th>Commentaire</th></tr>
<tr><td>J − 3 mois</td><td>Choisir l'événement (salon régional, journée technique d'une fédération, démonstration chez un client)</td><td>Critère : présence de la cible et coût par contact attendu</td></tr>
<tr><td>J − 2 mois</td><td>Fixer les objectifs (contacts, rendez-vous, devis), le budget, l'équipe</td><td>Objectifs SMART et indicateurs</td></tr>
<tr><td>J − 6 semaines</td><td>Préparer les supports (fiche produit, cas client, outil de chiffrage), la démonstration</td><td>Message unique et clair</td></tr>
<tr><td>J − 4 semaines</td><td>Inviter les prospects prioritaires et les clients ; proposer des rendez-vous sur place</td><td>Invitations personnalisées, relance téléphonique</td></tr>
<tr><td>J − 1 semaine</td><td>Confirmer les rendez-vous, briefer l'équipe (rôles, questions de qualification, saisie des contacts)</td><td>Chacun sait qui fait quoi</td></tr>
</table>
<h3>Pendant l'événement</h3>
<ul>
  <li>Accueillir activement : une question ouverte plutôt que « Je peux vous aider ? ».</li>
  <li>Qualifier rapidement chaque contact (fonction, besoin, projet, calendrier) et noter l'information sur une fiche ou dans le CRM mobile.</li>
  <li>Informer les personnes de l'usage de leurs coordonnées (mention sur le formulaire ou la fiche contact) et recueillir leur accord pour être recontactées.</li>
  <li>Proposer un rendez-vous précis aux contacts qualifiés plutôt que « je vous rappelle ».</li>
</ul>
<h3>Après l'événement</h3>
<ul>
  <li>Relancer tous les contacts sous 48 heures, en commençant par les plus qualifiés.</li>
  <li>Saisir tous les contacts dans le CRM avec la source « salon 2027 » pour mesurer le rendement de l'action.</li>
  <li>Faire le bilan : coût par contact, coût par rendez-vous, devis et ventes à 3 et 6 mois.</li>
</ul>
<h3>Exemple de bilan chiffré (fictif)</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Indicateur</th><th>Objectif</th><th>Réalisé</th></tr>
<tr><td>Contacts qualifiés</td><td>40</td><td>46</td></tr>
<tr><td>Rendez-vous obtenus</td><td>10</td><td>9</td></tr>
<tr><td>Coût total</td><td>3 500 €</td><td>3 650 €</td></tr>
<tr><td>Coût par contact</td><td>87,5 €</td><td>79,3 €</td></tr>
<tr><td>Coût par rendez-vous</td><td>350 €</td><td>405,6 €</td></tr>
</table>
<p>Lecture : beaucoup de contacts, mais un peu moins de rendez-vous que prévu ; la relance sous 48 heures doit transformer davantage de contacts en rendez-vous dans les deux semaines suivantes.</p>
<h3>Fiche mémo de conformité de la prospection B2B</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Réponse à retenir</th></tr>
<tr><td>Puis-je prospecter un professionnel par e-mail sans son accord ?</td><td>Oui, si le message est en rapport avec sa profession, s'il est informé et peut s'opposer simplement (article L34-5 du CPCE, doctrine de la CNIL)</td></tr>
<tr><td>Et un particulier ?</td><td>Non, sauf consentement préalable (ou client existant pour des produits analogues)</td></tr>
<tr><td>Puis-je appeler un particulier pour lui vendre un produit ?</td><td>Depuis le 11 août 2026, seulement avec son consentement préalable, sauf contrat en cours, et dans les horaires autorisés</td></tr>
<tr><td>Quelle base légale pour mon fichier B2B ?</td><td>En général l'intérêt légitime (article 6.1.f du RGPD)</td></tr>
<tr><td>Que dois-je dire aux personnes ?</td><td>Qui je suis, pourquoi je les contacte, d'où viennent leurs coordonnées si elles le demandent, comment s'opposer (articles 13 et 14)</td></tr>
<tr><td>Combien de temps garder un prospect inactif ?</td><td>3 ans maximum à compter de la collecte ou du dernier contact émanant de lui</td></tr>
<tr><td>Que faire d'une opposition ?</td><td>L'enregistrer et la respecter sans délai (article 21)</td></tr>
<tr><td>Quelles données ne jamais conserver ?</td><td>Celles qui ne sont pas nécessaires : vie privée, santé, opinions, appréciations personnelles</td></tr>
<tr><td>Et l'IA ?</td><td>Transparence envers les personnes, vérification des contenus, pas de données personnelles dans un outil non validé</td></tr>
</table>
` },
    { title: "4.15 – Le social selling en pratique : un plan de quatre semaines", content: `
<h3>Objectif</h3>
<p>Le social selling ne remplace pas le téléphone ; il le prépare et le complète. Pour Léa ROUSSEL (fictive), l'objectif sur quatre semaines est double : être identifiée comme une interlocutrice compétente sur l'eau de process par les responsables de production, qualité et maintenance des IAA du secteur, et obtenir des contacts directs avec des interlocuteurs injoignables par le standard.</p>
<h3>Le plan semaine par semaine</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Semaine</th><th>Actions</th><th>Temps</th><th>Indicateur</th></tr>
<tr><td>1 — Profil</td><td>Photo professionnelle, titre orienté client (« J'aide les industriels de l'agroalimentaire à réduire l'eau de process »), résumé de 5 lignes, expériences, coordonnées professionnelles, lien vers le site de l'entreprise</td><td>2 h</td><td>Profil complet</td></tr>
<tr><td>2 — Réseau</td><td>Identifier 60 interlocuteurs de la cible prioritaire ; envoyer 15 invitations personnalisées par semaine (une phrase qui explique pourquoi) ; suivre les pages des 92 entreprises prioritaires</td><td>1 h 30</td><td>Taux d'acceptation des invitations</td></tr>
<tr><td>3 — Contenu</td><td>Publier un contenu utile (par exemple : « Trois questions à se poser avant de recycler ses eaux de lavage ») ; commenter de façon pertinente trois publications de prospects</td><td>1 h 30</td><td>Réactions, commentaires, visites du profil</td></tr>
<tr><td>4 — Conversation</td><td>Envoyer un message personnalisé aux contacts qui ont interagi ; proposer un échange de 20 minutes ou l'invitation à la démonstration ; relayer le contact dans le CRM</td><td>1 h 30</td><td>Conversations ouvertes, rendez-vous obtenus</td></tr>
</table>
<h3>Exemples de messages (fictifs)</h3>
<p><strong>Invitation (semaine 2)</strong> : « Bonjour Monsieur Morel, je suis technico-commerciale chez Valvéo Industrie et je travaille avec plusieurs fromageries de la région sur l'eau de process. Je serais heureuse de vous compter dans mon réseau. »</p>
<p><strong>Message après une interaction (semaine 4)</strong> : « Merci pour votre commentaire sur ma publication. Vous évoquiez la consommation d'eau de votre nouvelle ligne : seriez-vous intéressé par un échange de 20 minutes, ou par notre démonstration du 13 mai chez une conserverie de la Drôme ? »</p>
<h3>Exemple de publication utile (fictive)</h3>
<blockquote>
<p><strong>Recycler ses eaux de lavage : trois questions à se poser avant d'investir</strong></p>
<p>1. Connaissez-vous précisément vos volumes de lavage par ligne ? Une mesure sur une semaine type est souvent révélatrice.</p>
<p>2. Quels usages de l'eau recyclée sont possibles chez vous ? Ils dépendent de votre activité et des règles d'hygiène applicables : votre service qualité doit être associé dès le départ.</p>
<p>3. Comment comparer les solutions ? Au-delà du prix d'achat : installation, mise en service, maintenance, disponibilité des pièces et économies mesurées.</p>
<p>Et vous, quel est votre principal frein sur ce sujet ?</p>
</blockquote>
<p>Ce type de publication apporte de la valeur sans faire de publicité, montre l'expertise et invite à la conversation. Elle reste prudente sur les aspects réglementaires (elle renvoie au service qualité) et ne promet aucun chiffre.</p>
<h3>Les règles à respecter</h3>
<ul>
  <li>Respecter les conditions d'utilisation de la plateforme : pas d'extraction automatisée des contacts, pas de messages automatiques en masse.</li>
  <li>Ne pas réutiliser les coordonnées visibles sur les profils pour d'autres canaux sans respecter les règles d'information et d'opposition (chapitre 4).</li>
  <li>Ne jamais publier d'informations sur un client sans son accord écrit.</li>
  <li>Rester professionnel : pas de polémique, pas de dénigrement des concurrents.</li>
  <li>Indiquer clairement quand un contenu a été produit avec l'aide d'une IA si la politique de l'entreprise le prévoit, et toujours le relire et le vérifier.</li>
</ul>
<h3>Exercice corrigé</h3>
<p><strong>Énoncé.</strong> Après quatre semaines (fictives) : 60 invitations envoyées, 38 acceptées, 3 publications (en moyenne 25 réactions), 9 conversations ouvertes, 3 rendez-vous obtenus, 5 heures passées au total. Calculez le taux d'acceptation, le taux de conversation, le taux de rendez-vous et le temps par rendez-vous. Comparez à la prospection téléphonique (environ 6 heures par rendez-vous obtenu, d'après le T1).</p>
<p><strong>Corrigé.</strong> Acceptation : 38 / 60 = 63,3 %. Conversations : 9 / 38 = 23,7 % des contacts acceptés. Rendez-vous : 3 / 9 = 33,3 % des conversations. Temps : 5 heures / 3 = 1 h 40 par rendez-vous… à nuancer : il faut ajouter le temps de préparation du contenu et la montée en charge du réseau. Le social selling apparaît très efficace sur cette cible, mais sur de petits volumes ; il complète le téléphone sans le remplacer. Décision : maintenir 1 h 30 par semaine et suivre l'indicateur sur un trimestre.</p>
` },
  ],
};
