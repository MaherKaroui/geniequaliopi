import type { CourseChapter } from "../courseContent";

/** Support RS7439 IA & marketing de contenus – 21 h : sections 3.1 à 3.3 (enjeux, RGPD, bases légales, prospection et cookies). */
export const SECTIONS_3_A: CourseChapter["sections"] = [
  {
    title: "3.1 – Objectifs du module, enjeux et carte des textes applicables",
    content: `<h3>Ce que vous saurez faire à la fin de ce module</h3>
<p>Le Module 3 occupe la matinée du deuxième jour (9h00-12h30, soit 3 h 30 en classe virtuelle). Il travaille la compétence <strong>C3</strong> de la certification RS7439 : <em>garantir le respect des normes de protection des données et d'éthique en vérifiant la conformité des mesures envisagées par rapport au cadre réglementaire national, européen et international, pour assurer une implémentation conforme du projet de transformation</em>.</p>
<p>Dit plus simplement : vous utilisez désormais l'IA pour analyser votre marché (Module 1) et produire vos contenus (Module 2). Avant d'animer votre communauté (Module 4) et de capter des prospects (Module 5), vous devez vérifier que chaque mesure envisagée est <strong>légale</strong>, <strong>loyale envers votre public</strong> et <strong>documentée</strong>. À la fin de la matinée, vous serez capable de :</p>
<ul>
<li>reconnaître une donnée personnelle et appliquer les principes du RGPD à vos formulaires, newsletters, fichiers clients et outils d'IA ;</li>
<li>choisir la bonne base légale, recueillir un consentement valable et respecter les règles de la prospection et des cookies ;</li>
<li>tenir un registre simple, répondre aux demandes de droits, encadrer vos prestataires (sous-traitants) et vérifier les transferts de données hors de l'Union européenne ;</li>
<li>savoir ce que vous pouvez saisir, ou non, dans un outil d'IA ;</li>
<li>situer vos usages dans l'AI Act (règlement (UE) 2024/1689) et appliquer l'obligation de transparence sur les contenus générés ;</li>
<li>respecter le droit d'auteur, le droit à l'image, les règles sur la publicité, les avis en ligne et l'influence commerciale ;</li>
<li>replacer vos pratiques dans le cadre international (OCDE, UNESCO, Conseil de l'Europe) ;</li>
<li>rédiger une charte éthique d'usage de l'IA et utiliser une check-list de conformité avant chaque projet.</li>
</ul>
<h3>Déroulé de la matinée</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Horaire indicatif</th><th>Séquence</th><th>Sections du support</th></tr>
<tr><td>9h00 – 9h20</td><td>Quiz flash « conforme ou pas ? » et carte des textes</td><td>3.1</td></tr>
<tr><td>9h20 – 10h15</td><td>RGPD : notions, principes, bases légales, consentement, prospection, cookies</td><td>3.2 et 3.3</td></tr>
<tr><td>10h15 – 10h45</td><td>Droits des personnes, registre, AIPD, sous-traitants, transferts ; données et outils d'IA</td><td>3.4 et 3.5</td></tr>
<tr><td>10h45 – 10h55</td><td>Pause</td><td>–</td></tr>
<tr><td>10h55 – 11h40</td><td>AI Act, droit d'auteur, droit à l'image, DSA, LCEN, consommation et influence</td><td>3.6 à 3.8</td></tr>
<tr><td>11h40 – 12h15</td><td>Cadre international, charte éthique et check-list ; atelier sur le fil rouge</td><td>3.9 et 3.11</td></tr>
<tr><td>12h15 – 12h30</td><td>Quiz corrigé et auto-évaluation</td><td>3.10 et 3.11</td></tr>
</table>
<h3>Pourquoi la conformité concerne aussi une TPE</h3>
<p>Beaucoup d'indépendants pensent que le RGPD ou l'AI Act « visent les grandes entreprises ». C'est faux. Ces textes s'appliquent dès que vous traitez des données de personnes ou que vous utilisez un système d'IA dans votre activité professionnelle. Certaines obligations sont allégées pour les petites structures, mais <strong>aucune exemption générale</strong> n'existe. Trois raisons concrètes de s'en occuper :</p>
<ol>
<li><strong>La confiance</strong>. Votre communauté vous suit parce qu'elle vous fait confiance. Un faux avis découvert, une newsletter envoyée sans accord, un visuel trompeur suffisent à la perdre.</li>
<li><strong>Le risque juridique</strong>. La CNIL, la DGCCRF (Direction générale de la concurrence, de la consommation et de la répression des fraudes) et l'Arcom contrôlent aussi des petites entreprises, souvent à la suite d'une plainte d'un client ou d'un concurrent.</li>
<li><strong>Les plateformes</strong>. Les réseaux sociaux appliquent leurs propres règles (étiquetage des contenus générés, contenus de marque, publicité). Un compte peut être restreint ou suspendu indépendamment de toute sanction publique.</li>
</ol>
<h3>La carte des textes : trois niveaux</h3>
<p>La compétence C3 vous demande de vérifier la conformité « au cadre national, européen et international ». Voici la carte que nous suivrons pendant tout le module.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Niveau</th><th>Texte</th><th>Ce qu'il encadre pour vous</th></tr>
<tr><td rowspan="4">Union européenne</td><td>Règlement (UE) 2016/679 (RGPD), applicable depuis le 25 mai 2018</td><td>Toute utilisation de données personnelles : fichiers clients, newsletter, formulaires, photos, outils d'IA</td></tr>
<tr><td>Règlement (UE) 2024/1689 (AI Act), en vigueur depuis le 1er août 2024</td><td>Mise sur le marché et utilisation des systèmes d'IA ; transparence des contenus générés (article 50)</td></tr>
<tr><td>Règlement (UE) 2022/2065 (DSA, règlement sur les services numériques)</td><td>Obligations des plateformes en ligne : signalement des contenus illicites, transparence de la publicité</td></tr>
<tr><td>Directive 2002/58/CE « vie privée et communications électroniques » (dite ePrivacy)</td><td>Cookies et prospection électronique, transposée en droit français</td></tr>
<tr><td rowspan="5">France</td><td>Loi n° 78-17 du 6 janvier 1978 « Informatique et Libertés », modifiée</td><td>Complète le RGPD (âge du consentement en ligne, cookies, pouvoirs de la CNIL)</td></tr>
<tr><td>Code des postes et des communications électroniques, article L.34-5</td><td>Prospection par courriel, SMS, automates d'appel</td></tr>
<tr><td>Loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (LCEN)</td><td>Mentions légales du site, identification de la publicité en ligne, responsabilité des hébergeurs</td></tr>
<tr><td>Code de la propriété intellectuelle (CPI) et article 9 du Code civil</td><td>Droit d'auteur, marques, droit au respect de la vie privée et droit à l'image</td></tr>
<tr><td>Code de la consommation et loi n° 2023-451 du 9 juin 2023 sur l'influence commerciale</td><td>Pratiques commerciales trompeuses, faux avis, mentions « Publicité », « Image retouchée », « Image virtuelle »</td></tr>
<tr><td rowspan="3">International</td><td>Principes de l'OCDE sur l'IA (2019, actualisés en 2024)</td><td>Grands principes d'une IA digne de confiance, partagés par de nombreux pays</td></tr>
<tr><td>Recommandation de l'UNESCO sur l'éthique de l'IA (2021)</td><td>Valeurs et domaines d'action : dignité, non-discrimination, environnement, transparence</td></tr>
<tr><td>Convention-cadre du Conseil de l'Europe sur l'IA (2024)</td><td>Premier traité international contraignant sur l'IA et les droits humains</td></tr>
</table>
<h3>Le fil rouge : Vélos Brindille</h3>
<p><em>Entreprise et personnes fictives.</em> Karim BENALI dirige Vélos Brindille, un atelier de réparation et de vente de vélos d'occasion à Montreuil (93), avec deux salariés. Il est présent sur Instagram, Facebook, Google Business Profile, une page LinkedIn et un petit site vitrine. Son objectif : augmenter les réservations d'entretien et lancer un abonnement « entretien annuel » auprès des entreprises voisines. Dans les modules précédents, il a utilisé l'IA pour son diagnostic concurrentiel et pour produire des posts, des visuels et une courte vidéo. Ce matin, il veut vérifier, avant de lancer sa newsletter, son formulaire de devis, un chatbot sur Instagram et une campagne auprès des entreprises de la zone d'activité, que tout est conforme.</p>
<p>Ses projets, analysés au fil des sections : une newsletter mensuelle pour les particuliers, un formulaire de devis avec bandeau cookies et mesure d'audience, une campagne de courriels vers les entreprises voisines, un chatbot sur Instagram, des photos de clients, des visuels et une vidéo à voix de synthèse générés par IA, une collaboration rémunérée avec une créatrice de contenus cyclistes et une campagne pour obtenir des avis Google.</p>
<p><strong>Mise en garde</strong> : ce support présente le cadre juridique de façon pédagogique, à jour de sa rédaction. Il ne remplace pas un conseil juridique personnalisé. Les textes évoluent : avant toute décision importante, vérifiez la version en vigueur sur Légifrance, EUR-Lex et le site de la CNIL.</p>`,
  },
  {
    title: "3.2 – Le RGPD : notions clés et principes de protection des données",
    content: `<h3>Qu'est-ce qu'une donnée personnelle ?</h3>
<p>Le règlement (UE) 2016/679 du 27 avril 2016, dit <strong>RGPD</strong> (règlement général sur la protection des données), définit à son article 4 la donnée personnelle comme <strong>toute information se rapportant à une personne physique identifiée ou identifiable</strong>, directement ou indirectement. La définition est très large :</p>
<ul>
<li>identification directe : nom, prénom, photo, voix, adresse e-mail nominative (karim.benali@…) ;</li>
<li>identification indirecte : numéro de téléphone, adresse IP, identifiant de cookie, pseudonyme Instagram, numéro de cadre d'un vélo rattaché à un client, plaque d'immatriculation ;</li>
<li>combinaison d'informations : « la seule cliente qui vient en vélo cargo rouge le mardi » suffit à identifier quelqu'un dans un quartier.</li>
</ul>
<p>Les informations sur une <strong>entreprise</strong> (raison sociale, SIRET, chiffre d'affaires) ne sont pas des données personnelles. En revanche, l'adresse e-mail nominative d'un salarié de cette entreprise (sophie.martin@entreprise.fr) en est une. Pour la campagne B2B de Karim, le RGPD s'applique donc pleinement.</p>
<h3>Le vocabulaire indispensable</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Terme</th><th>Définition simple</th><th>Exemple chez Vélos Brindille</th></tr>
<tr><td>Traitement</td><td>Toute opération sur des données : collecte, enregistrement, consultation, envoi, effacement…</td><td>Envoyer la newsletter, enregistrer une fiche de réparation</td></tr>
<tr><td>Personne concernée</td><td>La personne dont on traite les données</td><td>Un client, un abonné, un prospect B2B</td></tr>
<tr><td>Responsable de traitement</td><td>Celui qui décide pourquoi et comment les données sont traitées</td><td>Vélos Brindille, représentée par Karim</td></tr>
<tr><td>Sous-traitant</td><td>Celui qui traite les données pour le compte du responsable</td><td>L'outil d'e-mailing, l'hébergeur du site, le logiciel de caisse, l'éditeur du chatbot</td></tr>
<tr><td>Destinataire</td><td>Celui qui reçoit communication des données</td><td>Le comptable, un salarié de l'atelier</td></tr>
<tr><td>Violation de données</td><td>Perte, vol, divulgation ou destruction accidentelle ou illicite</td><td>Fichier clients envoyé par erreur à toute la liste</td></tr>
</table>
<h3>Les données sensibles</h3>
<p>L'article 9 du RGPD vise des <strong>catégories particulières</strong> de données, dont le traitement est en principe interdit, sauf exceptions (notamment le consentement explicite) : origine raciale ou ethnique, opinions politiques, convictions religieuses ou philosophiques, appartenance syndicale, données génétiques et biométriques servant à identifier une personne, données concernant la santé, la vie sexuelle ou l'orientation sexuelle. Les données relatives aux condamnations et infractions obéissent à l'article 10.</p>
<p>Dans le marketing de contenus, le risque est souvent indirect. Si Karim publie « Merci à Paul qui a repris le vélo après son accident cardiaque », il diffuse une donnée de santé. Si un ciblage publicitaire vise « les personnes en rééducation », il repose sur une donnée sensible. <strong>Règle pratique</strong> : aucune donnée de santé, de religion, d'opinion ou d'orientation dans vos contenus, vos ciblages ou vos prompts.</p>
<h3>Les sept principes de l'article 5</h3>
<p>Tout le RGPD découle de l'article 5. Apprenez ces principes : ils servent de grille d'analyse pour n'importe quel projet, et ils sont souvent demandés en soutenance.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Principe</th><th>Ce qu'il exige</th><th>Application au fil rouge</th></tr>
<tr><td>Licéité, loyauté, transparence</td><td>Une base légale, pas de collecte cachée, une information claire</td><td>Le formulaire de devis indique qui collecte, pourquoi et pour combien de temps</td></tr>
<tr><td>Limitation des finalités</td><td>Des objectifs déterminés, explicites et légitimes ; pas de réutilisation incompatible</td><td>Les numéros recueillis pour prévenir « votre vélo est prêt » ne servent pas à envoyer des promotions par SMS</td></tr>
<tr><td>Minimisation</td><td>Seulement les données adéquates, pertinentes et nécessaires</td><td>Pour la newsletter : un e-mail, éventuellement un prénom ; pas de date de naissance ni d'adresse postale</td></tr>
<tr><td>Exactitude</td><td>Données exactes et tenues à jour</td><td>Les adresses en erreur sont retirées, les changements signalés sont corrigés</td></tr>
<tr><td>Limitation de la conservation</td><td>Une durée fixée selon la finalité, puis suppression ou anonymisation</td><td>Prospects sans réponse supprimés au bout de trois ans, durée recommandée par la CNIL pour la prospection</td></tr>
<tr><td>Intégrité et confidentialité</td><td>Sécurité adaptée : accès, mots de passe, sauvegardes</td><td>Le fichier clients n'est pas sur une clé USB qui traîne à l'atelier ; double authentification sur l'outil d'e-mailing</td></tr>
<tr><td>Responsabilité (en anglais <em>accountability</em>)</td><td>Pouvoir démontrer la conformité à tout moment</td><td>Registre, preuves de consentement, contrats avec les prestataires, charte IA</td></tr>
</table>
<h3>Protection des données dès la conception et par défaut</h3>
<p>L'article 25 du RGPD impose de penser la protection des données <strong>dès la conception</strong> d'un projet (en anglais <em>privacy by design</em>) et de régler les paramètres <strong>par défaut</strong> sur l'option la plus protectrice (<em>privacy by default</em>). Concrètement, avant de lancer un nouveau formulaire, un jeu concours ou un chatbot, Karim se pose les questions de la check-list de fin de module, et non après la première plainte. Une case d'inscription décochée par défaut, un historique de chatbot conservé le moins longtemps possible, un champ « téléphone » facultatif : ce sont des réglages par défaut protecteurs.</p>
<h3>Qui contrôle et que risque-t-on ?</h3>
<p>En France, l'autorité de contrôle est la <strong>CNIL</strong> (Commission nationale de l'informatique et des libertés). Elle informe, publie des recommandations et des modèles, reçoit les plaintes, contrôle sur place ou en ligne, et sanctionne. L'article 83 du RGPD prévoit des amendes administratives pouvant atteindre <strong>20 millions d'euros ou 4 % du chiffre d'affaires annuel mondial</strong>, le montant le plus élevé étant retenu. Pour les petites structures, la loi Informatique et Libertés prévoit aussi une <strong>procédure de sanction simplifiée</strong> pour les dossiers les plus simples, avec des amendes plafonnées à un montant bien inférieur. La CNIL peut aussi prononcer un rappel à l'ordre ou une injonction de mise en conformité, et rendre la sanction publique. Les personnes concernées peuvent par ailleurs demander réparation de leur préjudice devant le juge.</p>
<h3>La loi Informatique et Libertés : ce qu'elle ajoute</h3>
<p>La loi n° 78-17 du 6 janvier 1978, entièrement réécrite par l'ordonnance n° 2018-1125 du 12 décembre 2018 pour s'articuler avec le RGPD, reste le texte français de référence. Retenez deux apports utiles au marketing :</p>
<ul>
<li><strong>l'âge du consentement en ligne</strong> : en France, un mineur peut consentir seul au traitement de ses données pour un service en ligne à partir de <strong>15 ans</strong> ; en dessous, le consentement est donné conjointement par le mineur et le titulaire de l'autorité parentale (article 45) ;</li>
<li><strong>les cookies et traceurs</strong> : l'article 82 transpose la directive ePrivacy (voir section 3.3).</li>
</ul>`,
  },
  {
    title: "3.3 – Bases légales, consentement, prospection et cookies",
    content: `<h3>Les six bases légales de l'article 6</h3>
<p>Un traitement n'est licite que s'il repose sur l'une des six bases légales de l'article 6 du RGPD. Vous la choisissez <strong>avant</strong> de collecter, vous l'indiquez dans l'information donnée aux personnes et vous la notez dans votre registre. On ne change pas de base légale en cours de route pour « rattraper » un traitement.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Base légale</th><th>Quand l'utiliser</th><th>Exemple chez Vélos Brindille</th></tr>
<tr><td>Consentement</td><td>La personne accepte librement un traitement non indispensable</td><td>Newsletter pour les particuliers, cookies publicitaires, publication d'une photo de client</td></tr>
<tr><td>Exécution d'un contrat ou mesures précontractuelles</td><td>Les données sont nécessaires pour fournir le service demandé</td><td>Fiche de réparation, devis demandé par un client, contrat d'abonnement d'entretien</td></tr>
<tr><td>Obligation légale</td><td>Un texte impose de conserver ou transmettre</td><td>Conservation des factures (pièces comptables : dix ans selon le Code de commerce)</td></tr>
<tr><td>Intérêts vitaux</td><td>Protéger la vie d'une personne</td><td>Rarissime en marketing</td></tr>
<tr><td>Mission d'intérêt public</td><td>Administrations et organismes chargés d'une mission publique</td><td>Ne concerne pas l'atelier</td></tr>
<tr><td>Intérêt légitime</td><td>Un intérêt réel de l'entreprise, qui ne prévaut pas sur les droits des personnes</td><td>Prospection B2B par courriel dans les conditions légales, sécurité du site, envoi d'offres analogues aux clients existants</td></tr>
</table>
<p>L'intérêt légitime n'est pas un passe-partout : il suppose une <strong>mise en balance</strong> entre votre intérêt et les attentes raisonnables des personnes, et il ouvre toujours un <strong>droit d'opposition</strong>. Un client qui a fait réparer son vélo s'attend raisonnablement à recevoir un rappel d'entretien de l'atelier ; il ne s'attend pas à ce que son adresse soit cédée à un magasin de sport.</p>
<h3>Un consentement valable : libre, spécifique, éclairé, univoque</h3>
<p>Selon l'article 4 point 11 et l'article 7 du RGPD, le consentement est une manifestation de volonté <strong>libre, spécifique, éclairée et univoque</strong>, donnée par une déclaration ou un acte positif clair. Traduction pratique :</p>
<ul>
<li><strong>Libre</strong> : pas de contrepartie forcée. Conditionner un devis à l'inscription à la newsletter rend le consentement non libre.</li>
<li><strong>Spécifique</strong> : un consentement par finalité. Une case pour la newsletter, une autre pour les offres de partenaires.</li>
<li><strong>Éclairé</strong> : la personne sait qui collecte, pourquoi, pour combien de temps et comment se désinscrire.</li>
<li><strong>Univoque</strong> : un acte positif. Une case <strong>pré-cochée</strong>, le silence ou la simple poursuite de la navigation ne valent pas consentement.</li>
<li><strong>Retirable</strong> à tout moment, aussi simplement qu'il a été donné.</li>
<li><strong>Prouvable</strong> : vous devez pouvoir démontrer qui a consenti, quand, comment et à quoi (horodatage, version du formulaire).</li>
</ul>
<h3>Informer les personnes : les articles 13 et 14</h3>
<p>Au moment de la collecte, vous donnez une information concise, compréhensible et facilement accessible : identité du responsable, finalités et base légale, destinataires, durée de conservation, droits et moyen de les exercer, droit de réclamation auprès de la CNIL, existence éventuelle d'un transfert hors de l'Union. La bonne pratique est une <strong>information à deux niveaux</strong> : une mention courte sous le formulaire, et un lien vers la politique de confidentialité complète.</p>
<p>Exemple de mention courte pour la newsletter de Karim :</p>
<p><em>« Vélos Brindille utilise votre adresse e-mail pour vous envoyer sa lettre mensuelle de conseils d'entretien et d'offres de l'atelier. Base légale : votre consentement. Vos données sont conservées jusqu'à votre désinscription, possible à tout moment par le lien présent dans chaque lettre. Vous disposez de droits d'accès, de rectification, d'effacement et d'opposition : écrivez à contact@… En savoir plus : notre politique de confidentialité. »</em></p>
<h3>La prospection électronique : article L.34-5 du Code des postes et des communications électroniques</h3>
<p>Les règles de la prospection par courriel, SMS, MMS et messageries combinent le RGPD et l'article L.34-5 du Code des postes et des communications électroniques (CPCE). La CNIL les résume ainsi :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Cible</th><th>Règle de principe</th><th>Exception ou condition</th></tr>
<tr><td>Particuliers (B2C)</td><td><strong>Consentement préalable</strong> obligatoire</td><td>Exception « client » : pas de consentement préalable pour un client existant si l'offre porte sur des produits ou services analogues fournis par la même entreprise, s'il a été informé et a pu s'opposer dès la collecte, puis à chaque envoi</td></tr>
<tr><td>Professionnels (B2B)</td><td>Information préalable et droit d'opposition</td><td>Le message doit être en rapport avec la profession de la personne (proposer un abonnement d'entretien de flotte de vélos au responsable des services généraux : oui ; proposer un vélo pour ses enfants : non)</td></tr>
<tr><td>Tous</td><td>Identité de l'expéditeur, objet en lien avec l'offre, moyen simple de s'opposer dans chaque message</td><td>Lien de désinscription fonctionnel, pris en compte sans délai excessif</td></tr>
</table>
<p>Les adresses génériques d'entreprises (contact@, accueil@) ne désignent pas une personne : elles ne relèvent pas du droit des données personnelles, mais l'envoi reste soumis aux règles de loyauté et à la possibilité de se désabonner. Pour le <strong>démarchage téléphonique</strong> des consommateurs, le cadre s'est durci : la liste d'opposition Bloctel existe depuis 2016, et une loi de 2025 a fait évoluer ce démarchage vers un régime de consentement préalable, applicable depuis août 2026. Avant toute campagne d'appels, vérifiez les règles à jour sur le site de la CNIL et de la DGCCRF.</p>
<p><strong>Achat de fichiers</strong> : vérifiez que les personnes ont été informées de la cession et ont pu s'y opposer (B2B) ou y ont consenti (B2C), puis informez-les au plus tard au premier contact.</p>
<p><strong>Collecte sur les réseaux sociaux</strong> : aspirer automatiquement les profils LinkedIn ou les commentaires Instagram pour constituer un fichier de prospection (technique dite de <em>scraping</em>, ou moissonnage) est contraire aux conditions d'utilisation des réseaux et, sauf cas très encadrés, au RGPD : les personnes n'ont pas été informées et ne s'attendent pas à cette réutilisation. Le fait qu'une donnée soit visible publiquement ne la rend pas libre de toute réutilisation.</p>
<h3>Durées de conservation recommandées</h3>
<p>Pour la prospection, la CNIL recommande de conserver les données d'un prospect qui ne répond à aucune sollicitation <strong>trois ans</strong> à compter de la collecte ou du dernier contact émanant de lui. Pour un client, les données utiles à la prospection peuvent être gardées trois ans après la fin de la relation commerciale. Les données nécessaires à la preuve d'un contrat ou aux obligations comptables suivent leurs propres délais, en archivage à accès restreint. Notez chaque durée dans le registre et programmez un nettoyage régulier, par exemple chaque début d'année.</p>
<h3>Les cookies et autres traceurs</h3>
<p>Un cookie est un petit fichier déposé par un site sur l'appareil de l'internaute ; on parle plus largement de <strong>traceurs</strong> (pixels, identifiants publicitaires, empreinte de l'appareil). L'article 82 de la loi Informatique et Libertés, qui transpose l'article 5 paragraphe 3 de la directive 2002/58/CE, pose le principe : <strong>pas de lecture ni de dépôt de traceur sans consentement préalable</strong>, sauf pour les traceurs strictement nécessaires au service demandé ou ayant pour finalité exclusive de permettre la communication.</p>
<p>La CNIL a précisé les règles dans ses <strong>lignes directrices et sa recommandation « cookies et autres traceurs » adoptées le 17 septembre 2020</strong>. Points clés :</p>
<ul>
<li><strong>Refuser doit être aussi simple qu'accepter</strong> : un bouton « Tout refuser » au même niveau que « Tout accepter ». Fermer le bandeau sans choisir ne vaut pas consentement.</li>
<li>Le consentement est demandé par finalité (mesure d'audience, publicité personnalisée, partage sur les réseaux sociaux) et la liste des acteurs est accessible.</li>
<li>Le choix doit pouvoir être modifié à tout moment, par exemple par un lien « Gérer mes cookies » en pied de page.</li>
<li>La CNIL recommande de conserver le choix de l'internaute, qu'il accepte ou refuse, pendant une durée raisonnable, en pratique six mois, avant de lui reposer la question.</li>
<li>Sont exemptés de consentement : panier d'achat, authentification, mémorisation du choix cookies, équilibrage de charge, et certains outils de <strong>mesure d'audience</strong> strictement configurés (finalité limitée à la mesure du site, données non recoupées ni transmises, durée de vie limitée). La CNIL publie la liste des solutions et des réglages qui permettent cette exemption.</li>
</ul>
<p>Les boutons de partage des réseaux sociaux intégrés à une page et le pixel publicitaire d'un réseau social déposent en général des traceurs soumis au consentement. Si Karim installe le pixel d'un réseau pour mesurer ses campagnes, il le déclenche uniquement après accord dans le bandeau.</p>
<h3>Application : le formulaire de devis de Karim</h3>
<p>Version initiale de son prestataire web : nom, prénom, e-mail, téléphone, adresse postale, date de naissance, case pré-cochée « J'accepte les offres de Vélos Brindille et de ses partenaires », bandeau cookies avec un seul bouton « OK ». Version corrigée : champs limités au nécessaire (adresse et date de naissance supprimées, téléphone facultatif) ; mention d'information (finalité « répondre à votre demande de devis », base légale « mesures précontractuelles », conservation trois ans sans suite, droits) ; case newsletter <strong>non cochée</strong>, distincte, sans offres de partenaires ; bandeau « Tout accepter / Tout refuser / Personnaliser », pixel publicitaire déclenché seulement après accord ; preuve horodatée du consentement.</p>`,
  },
];
