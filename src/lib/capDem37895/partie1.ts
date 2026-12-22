import type { CourseChapter } from "../courseContent";

export const CAPDEM37895_PARTIE1: CourseChapter[] = [
  {
    title: "Chapitre 1 – Organisation de la formation par apprentissage, le métier de déménageur et le CAP RNCP37895",
    description: "Ce premier chapitre présente le cadre de votre formation : un CAP préparé par apprentissage en 800 heures sur deux ans au CFA EVOLUTECH de Corbas, dont 500 heures en présentiel et 300 heures à distance. Il explique le rythme de l'alternance, le rôle du maître d'apprentissage et les grandes règles du contrat d'apprentissage (droits, devoirs, accompagnement, rupture). Il décrit ensuite le métier de déménageur sur véhicule utilitaire léger, ses activités, ses conditions de travail et ses perspectives d'évolution. Vous découvrirez la structure officielle du CAP RNCP37895 en blocs de compétences (BC01 à BC09) et le règlement d'examen, avec le contrôle en cours de formation (CCF). Une partie méthodologique vous apprend à tenir votre livret d'apprentissage et votre journal de bord, et à conserver des preuves de vos compétences. Enfin, vous ferez connaissance avec MÉRIDIA DÉMÉNAGEMENTS, l'entreprise fictive qui servira de fil rouge à tout le support. Le chapitre se termine par un quiz et un cas pratique corrigé sur la première semaine d'un apprenti en entreprise.",
    sections: [
      {
        title: "1.1 – La formation en bref",
        content: `
<h3>Votre formation en un coup d'œil</h3>
<p>Vous préparez un diplôme national de l'Éducation nationale, le <strong>CAP « Déménageur sur véhicule utilitaire léger »</strong>, par la voie de l'<strong>apprentissage</strong>. Cela signifie que vous êtes à la fois <strong>salarié(e)</strong> d'une entreprise de déménagement, avec un contrat de travail particulier (le contrat d'apprentissage), et <strong>apprenti(e)</strong> au centre de formation d'apprentis (CFA). Vous apprenez le métier en le pratiquant chaque jour, et vous venez au CFA pour structurer, compléter et valider ce que vous apprenez sur le terrain.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Élément</th><th>Information</th></tr>
<tr><td>Intitulé de la formation</td><td>CAP Déménageur sur véhicule utilitaire léger (RNCP37895) – apprentissage 800 h</td></tr>
<tr><td>Diplôme visé</td><td>CAP « Déménageur sur véhicule utilitaire léger », niveau 3 (ancien niveau V)</td></tr>
<tr><td>Fiche RNCP</td><td>RNCP37895 (ancienne fiche RNCP31455, en correspondance totale)</td></tr>
<tr><td>Code diplôme</td><td>50031119</td></tr>
<tr><td>Certificateur</td><td>Ministère de l'Éducation nationale</td></tr>
<tr><td>Texte de référence</td><td>Arrêté du 10 juin 2010 portant création du CAP (Journal officiel du 22 juin 2010)</td></tr>
<tr><td>Domaine</td><td>NSF 311 : transports, manutention, magasinage</td></tr>
<tr><td>Formacodes</td><td>31809 Déménagement ; 31754 Manutention</td></tr>
<tr><td>Code ROME</td><td>N1102 Déménagement</td></tr>
<tr><td>Enregistrement</td><td>Parcours certifiants depuis le 01/09/2023, échéance de l'enregistrement le 31/08/2028</td></tr>
<tr><td>CFA</td><td>EVOLUTECH, CFA – 23 rue des Hêtres, 69960 Corbas (UAI 0694780W)</td></tr>
<tr><td>Durée</td><td>800 heures sur 2 ans : 500 h en présentiel à Corbas + 300 h à distance</td></tr>
<tr><td>Rythme</td><td>Environ 1 semaine de formation pour 3 semaines en entreprise</td></tr>
<tr><td>Session de référence</td><td>Du 20/11/2026 au 16/10/2028</td></tr>
<tr><td>Coût</td><td>25 000 € pris en charge par l'OPCO de l'employeur (niveau de prise en charge, NPEC) ; frais de premier équipement : 500 €. Rien n'est à payer par l'apprenti.</td></tr>
<tr><td>Formateur référent</td><td>Adam BOUZAIANE, président du CFA</td></tr>
</table>
<h4>Ce que signifie « niveau 3 »</h4>
<p>Le cadre national des certifications professionnelles classe les diplômes en 8 niveaux. Le <strong>niveau 3</strong> correspond au CAP et au BEP : il atteste la capacité à effectuer des activités professionnelles qualifiées, en appliquant des consignes et des méthodes, avec une part d'autonomie. Après le CAP, vous pouvez poursuivre vers un niveau 4 (baccalauréat professionnel, titre professionnel de conducteur) ou entrer directement dans la vie active.</p>
<h4>À qui s'adresse cette formation ?</h4>
<ul>
<li>Aux jeunes et aux adultes qui signent un contrat d'apprentissage avec une entreprise de déménagement (dans les limites d'âge et les exceptions prévues par le Code du travail).</li>
<li>Aux personnes qui aiment le travail physique, le travail en équipe, le contact avec les clients et la conduite.</li>
<li>Aux personnes en situation de handicap : le CFA dispose d'un référent handicap pour étudier les aménagements possibles (voir section 1.4).</li>
</ul>
<h4>Les lieux de formation</h4>
<p>Le <strong>présentiel</strong> se déroule à Corbas : salles de cours, <strong>plateau technique</strong> (reconstitution de logements, escaliers, mobilier d'entraînement), <strong>fourgons</strong> pour les exercices de chargement et d'arrimage, et <strong>chariot élévateur</strong> pour la préparation de l'épreuve EP3. Les heures <strong>à distance</strong> se suivent sur la plateforme du CFA : enseignements généraux, apports théoriques de l'EP1, prévention-santé-environnement (PSE) et préparation de l'examen.</p>
<p><strong>À retenir :</strong> vous êtes salarié(e) à 100 % ; le temps passé en formation, au CFA comme à distance, est du temps de travail.</p>
`,
      },
      {
        title: "1.2 – Répartition des 800 heures : présentiel et distance",
        content: `
<h3>Comment sont organisées les 800 heures ?</h3>
<p>Les 800 heures sont réparties entre des modules professionnels (liés aux blocs BC01, BC02 et BC03) et des modules d'enseignement général (BC04 à BC07), plus un module d'accueil et un module de préparation à l'examen. Le tableau ci-dessous indique, pour chaque module, le total d'heures et la part réalisée à distance.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Module</th><th>Heures totales</th><th>Dont présentiel (Corbas)</th><th>Dont à distance</th></tr>
<tr><td>Module 0 – Accueil et méthodologie</td><td>21</td><td>14</td><td>7</td></tr>
<tr><td>BC01 – Analyse d'une situation professionnelle</td><td>105</td><td>45</td><td>60</td></tr>
<tr><td>BC02 – Réalisation du déménagement</td><td>224</td><td>184</td><td>40</td></tr>
<tr><td>BC02 – Risques professionnels, gestes et postures, SST</td><td>35</td><td>28</td><td>7</td></tr>
<tr><td>BC02 – Relation client, qualité et RSE</td><td>30</td><td>15</td><td>15</td></tr>
<tr><td>BC03 – Conduite VUL et chariot de catégorie 3</td><td>84</td><td>70</td><td>14</td></tr>
<tr><td>BC07 – Prévention-santé-environnement (PSE)</td><td>42</td><td>17</td><td>25</td></tr>
<tr><td>BC04 – Français et histoire-géographie-EMC</td><td>105</td><td>45</td><td>60</td></tr>
<tr><td>BC05 – Mathématiques et physique-chimie</td><td>84</td><td>34</td><td>50</td></tr>
<tr><td>BC06 – Éducation physique et sportive (EPS)</td><td>35</td><td>35</td><td>0</td></tr>
<tr><td>Préparation à l'examen</td><td>35</td><td>13</td><td>22</td></tr>
<tr><td><strong>Total</strong></td><td><strong>800</strong></td><td><strong>500</strong></td><td><strong>300</strong></td></tr>
</table>
<h4>Lire ce tableau</h4>
<ul>
<li>Le bloc <strong>BC02 (Réalisation du déménagement)</strong> est le plus important : 224 h + 35 h + 30 h = <strong>289 h</strong>, soit plus d'un tiers de la formation. C'est logique : l'épreuve EP2 a le plus gros coefficient de l'examen.</li>
<li>Les gestes techniques (portage, emballage, chargement, arrimage, conduite, chariot) se font <strong>en présentiel</strong>, sur le plateau technique et avec les véhicules.</li>
<li>Les apports théoriques (lecture de documents, calculs, réglementation, enseignements généraux) se font en grande partie <strong>à distance</strong>.</li>
<li>L'EPS (35 h) se pratique uniquement en présentiel. Elle prépare aussi votre corps à un métier physique.</li>
</ul>
<h4>Réussir les heures à distance</h4>
<p>Les heures à distance sont de vraies heures de formation : elles sont planifiées, suivies (temps de connexion, activités réalisées, évaluations) et comptent dans votre parcours. Pour bien les réussir :</p>
<ol>
<li>Repérez dans votre planning les créneaux prévus pour la formation à distance et respectez-les.</li>
<li>Installez-vous dans un endroit calme, avec un ordinateur ou une tablette et une connexion stable.</li>
<li>Faites les activités dans l'ordre et notez vos questions pour le formateur.</li>
<li>Réalisez les quiz et les devoirs : ils servent de preuves de votre progression.</li>
<li>En cas de problème technique ou de retard, prévenez le CFA rapidement.</li>
</ol>
<h4>Exemple de calcul</h4>
<p>Quelle part de la formation se fait à distance ? 300 ÷ 800 = 0,375, soit <strong>37,5 %</strong>. La part en présentiel est donc de 500 ÷ 800 = 62,5 %. Pour le module BC01, la part à distance est de 60 ÷ 105 ≈ 57 % : c'est le module le plus « théorique » parmi les modules professionnels, car il porte sur l'analyse de documents et la préparation de mission.</p>
`,
      },
      {
        title: "1.3 – Rythme d'alternance et rôle du maître d'apprentissage",
        content: `
<h3>Le rythme de l'alternance</h3>
<p>Votre formation suit un rythme d'environ <strong>une semaine de formation pour trois semaines en entreprise</strong>, de novembre 2026 à octobre 2028. Ce rythme permet d'apprendre des notions au CFA, puis de les appliquer rapidement en situation réelle, et de revenir au CFA avec des questions et des exemples concrets.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Période</th><th>Lieu</th><th>Ce que vous faites</th></tr>
<tr><td>Semaine de formation</td><td>CFA à Corbas et plateforme à distance</td><td>Cours professionnels et généraux, entraînements sur plateau technique, conduite, chariot, évaluations</td></tr>
<tr><td>Semaines en entreprise</td><td>Entreprise de déménagement (dépôt, chantiers, garde-meubles)</td><td>Participation aux déménagements, préparation du matériel, conduite accompagnée selon votre permis, application des consignes</td></tr>
<tr><td>Retour au CFA</td><td>CFA</td><td>Analyse de vos expériences, mise à jour du livret, préparation des situations d'évaluation</td></tr>
</table>
<p>Le calendrier exact de l'alternance vous est remis par le CFA et transmis à votre employeur. Il tient compte des congés payés, auxquels vous avez droit comme tout salarié.</p>
<h3>Le maître d'apprentissage</h3>
<p>Le <strong>maître d'apprentissage</strong> est la personne de l'entreprise chargée de vous former et de vous accompagner. Il doit être majeur, offrir toutes garanties de moralité et justifier d'une compétence professionnelle (diplôme et/ou expérience dans le métier, selon les conditions fixées par la réglementation ou la convention collective). Chez MÉRIDIA DÉMÉNAGEMENTS, c'est le chef d'équipe Julien FAVRE.</p>
<h4>Ses missions</h4>
<ul>
<li><strong>Accueillir</strong> l'apprenti, lui présenter l'entreprise, les équipes, les règles de sécurité et le matériel.</li>
<li><strong>Organiser la progression</strong> : confier des tâches adaptées au niveau de l'apprenti, de la plus simple à la plus complexe, en lien avec le référentiel du CAP.</li>
<li><strong>Transmettre</strong> les savoir-faire : techniques de portage, d'emballage, de chargement, d'arrimage, relation avec le client.</li>
<li><strong>Veiller à la sécurité</strong> : port des équipements de protection individuelle (EPI), respect des consignes, interdiction des travaux dangereux non autorisés pour les mineurs sans dérogation.</li>
<li><strong>Faire le lien avec le CFA</strong> : remplir le livret d'apprentissage, participer aux entretiens, informer le CFA en cas de difficulté.</li>
<li><strong>Participer à l'évaluation</strong> : en CCF, le maître d'apprentissage peut être associé à l'évaluation des situations en entreprise.</li>
</ul>
<h4>Le trio de l'apprentissage</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Acteur</th><th>Rôle principal</th><th>Exemple</th></tr>
<tr><td>L'apprenti(e)</td><td>Apprendre, s'impliquer, respecter les règles de l'entreprise et du CFA</td><td>Arrive à l'heure au dépôt, tient son journal de bord</td></tr>
<tr><td>Le maître d'apprentissage</td><td>Former et accompagner en entreprise</td><td>Montre comment sangler une armoire, vérifie l'arrimage</td></tr>
<tr><td>Le formateur référent du CFA</td><td>Suivre le parcours, coordonner avec l'entreprise</td><td>Adam BOUZAIANE fait le point sur les progrès lors d'un entretien tripartite</td></tr>
</table>
<p><strong>Conseil :</strong> n'attendez pas les entretiens pour parler d'une difficulté. Un problème signalé tôt (fatigue, douleurs, incompréhension d'une consigne, tension dans l'équipe) se règle beaucoup plus facilement.</p>
`,
      },
      {
        title: "1.4 – Le contrat d'apprentissage : droits, devoirs et accompagnement",
        content: `
<h3>Un contrat de travail particulier</h3>
<p>Le contrat d'apprentissage est un <strong>contrat de travail écrit</strong> conclu entre un employeur et un(e) apprenti(e). Il associe une formation pratique en entreprise et une formation théorique au CFA, pour obtenir un diplôme ou un titre enregistré au RNCP. Il est enregistré (déposé) auprès de l'OPCO de l'employeur, qui finance la formation. Sa durée correspond en principe à la durée du cycle de formation, ici deux ans.</p>
<h4>Vos droits d'apprenti(e)</h4>
<ul>
<li>Vous êtes un <strong>salarié</strong> : vous bénéficiez du Code du travail et de la convention collective applicable à l'entreprise (dans le déménagement, en général celle des transports routiers et activités auxiliaires du transport ; à vérifier sur votre contrat).</li>
<li>Vous percevez un <strong>salaire</strong> calculé en pourcentage du SMIC (ou d'un minimum conventionnel), selon votre âge et votre année d'apprentissage. Les pourcentages et montants évoluent : vérifiez le barème en vigueur pour l'année en cours sur service-public.fr.</li>
<li>Le <strong>temps passé au CFA</strong> (présentiel et distance) est du temps de travail rémunéré.</li>
<li>Vous avez droit aux <strong>congés payés</strong>, à la protection sociale, à la médecine du travail (visite d'information et de prévention).</li>
<li>Vous êtes protégé(e) par les règles sur la durée du travail ; les apprentis <strong>mineurs</strong> bénéficient de règles renforcées (durée maximale, repos, travail de nuit, travaux interdits ou soumis à dérogation).</li>
<li>Vous pouvez bénéficier d'aides (transport, hébergement, restauration, permis de conduire) selon les dispositifs en vigueur : renseignez-vous auprès du CFA, les conditions et montants changent.</li>
</ul>
<h4>Vos devoirs</h4>
<ul>
<li>Effectuer le travail confié par l'employeur, en lien avec la formation.</li>
<li>Suivre <strong>toute</strong> la formation au CFA, y compris à distance, et se présenter aux épreuves du diplôme.</li>
<li>Respecter le règlement intérieur de l'entreprise et celui du CFA (horaires, sécurité, tenue, comportement).</li>
<li>Porter les équipements de protection fournis et appliquer les consignes de sécurité.</li>
<li>Justifier toute absence, à l'entreprise comme au CFA.</li>
</ul>
<h4>Le référent handicap</h4>
<p>Chaque CFA dispose d'un <strong>référent handicap</strong>. Son rôle : accueillir les apprentis en situation de handicap (reconnu ou non), étudier avec eux les besoins de compensation, proposer des aménagements de la formation (rythme, supports, matériel) et des épreuves d'examen (temps majoré, aménagements prévus par la réglementation), et faire le lien avec les partenaires spécialisés. Vous pouvez le contacter de façon confidentielle, à tout moment de la formation.</p>
<h4>Le médiateur</h4>
<p>En cas de désaccord entre l'apprenti et l'employeur sur l'exécution ou la rupture du contrat, un <strong>médiateur</strong> peut être sollicité. Ce service est assuré par les chambres consulaires (chambre de commerce et d'industrie, chambre de métiers et de l'artisanat, chambre d'agriculture) selon l'entreprise. Le CFA peut vous orienter vers le bon interlocuteur.</p>
<h4>La rupture du contrat : les grands principes</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Situation</th><th>Principe général</th></tr>
<tr><td>Pendant les 45 premiers jours de formation pratique en entreprise (consécutifs ou non)</td><td>Le contrat peut être rompu librement par l'employeur ou par l'apprenti, par écrit.</td></tr>
<tr><td>Après cette période, d'un commun accord</td><td>Rupture possible par accord écrit signé des deux parties.</td></tr>
<tr><td>À l'initiative de l'apprenti</td><td>Démission possible selon une procédure encadrée, qui passe par la saisine préalable du médiateur et le respect d'un délai.</td></tr>
<tr><td>À l'initiative de l'employeur</td><td>Licenciement possible dans les cas prévus par le Code du travail (faute grave, inaptitude, force majeure, exclusion définitive du CFA…), avec la procédure correspondante.</td></tr>
<tr><td>Obtention du diplôme</td><td>Le contrat peut prendre fin avant son terme si l'apprenti obtient son diplôme, à son initiative, en informant l'employeur par écrit.</td></tr>
</table>
<p>Les détails (délais, procédures) sont fixés par le Code du travail : consultez service-public.fr ou demandez au CFA. En cas de rupture, le CFA accompagne l'apprenti pour l'aider à retrouver un employeur et poursuivre sa formation.</p>
<p><strong>À retenir :</strong> un contrat d'apprentissage ne se « quitte » pas du jour au lendemain après la période initiale. Avant toute décision, parlez-en à votre formateur référent.</p>
`,
      },
      {
        title: "1.5 – Le métier de déménageur sur véhicule utilitaire léger",
        content: `
<h3>Que fait un déménageur ?</h3>
<p>Le titulaire du CAP exerce dans une <strong>entreprise de déménagement</strong> avec un <strong>véhicule utilitaire léger (VUL)</strong>, en général un fourgon capitonné (parois intérieures protégées), éventuellement attelé d'une remorque ou d'un monte-meubles. Il prend en charge les biens d'un client (meubles, cartons, électroménager, objets fragiles), les protège, les charge, les transporte et les livre, dans le respect des délais, de la sécurité et de la qualité de service.</p>
<h4>Les cinq grandes activités (référentiel)</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Activité</th><th>Exemples de tâches</th></tr>
<tr><td>1. Préparer sa mission</td><td>Lire l'ordre de mission et la lettre de voiture, vérifier les documents, le véhicule, le matériel, l'itinéraire</td></tr>
<tr><td>2. Assurer la préparation et le chargement</td><td>Protéger les lieux, emballer, démonter, porter, charger, caler et arrimer</td></tr>
<tr><td>3. Réaliser le transport</td><td>Conduire le VUL en sécurité, respecter les temps de service, gérer un incident</td></tr>
<tr><td>4. Assurer la livraison et l'emménagement</td><td>Décharger, porter, placer les meubles selon le plan du client, remonter, déballer si prévu</td></tr>
<tr><td>5. Terminer sa mission</td><td>Faire signer les documents, noter les réserves, nettoyer et restituer le véhicule et le matériel, rendre compte</td></tr>
</table>
<h4>Environnement de travail</h4>
<ul>
<li><strong>Secteurs :</strong> déménagement de particuliers, déménagement d'entreprises (bureaux, archives, informatique), transferts administratifs, conservation des biens (garde-meubles, self-stockage).</li>
<li><strong>Lieux :</strong> logements (appartements avec ou sans ascenseur, maisons), bureaux, dépôt de l'entreprise, garde-meubles, voie publique pour le stationnement.</li>
<li><strong>Organisation :</strong> travail en équipe de 2 à 4 personnes en général, sous l'autorité d'un chef d'équipe ; contact direct avec le client.</li>
</ul>
<h4>Conditions de travail</h4>
<ul>
<li>Métier <strong>physique</strong> : port de charges, escaliers, postures contraignantes. La prévention des troubles musculosquelettiques (TMS) et l'utilisation des aides mécaniques sont essentielles.</li>
<li>Travail en <strong>extérieur</strong>, par tous les temps ; horaires parfois matinaux ; pics d'activité (fins de mois, été, fins d'année scolaire).</li>
<li><strong>Conduite</strong> d'un véhicule : le risque routier est la première cause de mortalité au travail en France.</li>
<li><strong>Relation client</strong> : un déménagement est souvent un moment de stress pour le client ; politesse, discrétion et soin sont indispensables.</li>
<li>Port d'<strong>EPI</strong> : chaussures de sécurité, gants de manutention, tenue adaptée, gilet haute visibilité sur la voie publique.</li>
</ul>
<h4>Les types de déménagement</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Type</th><th>Particularités</th></tr>
<tr><td>Déménagement de particulier, local ou régional</td><td>Volume de quelques m³ à plusieurs dizaines de m³ ; chargement et livraison souvent le même jour</td></tr>
<tr><td>Déménagement longue distance</td><td>Transport sur plusieurs jours ; temps de conduite et de repos à organiser ; parfois groupage avec d'autres clients</td></tr>
<tr><td>Déménagement d'entreprise (transfert)</td><td>Étiquetage par service ou par bureau, caisses spécifiques, matériel informatique, intervention souvent le week-end</td></tr>
<tr><td>Garde-meubles et self-stockage</td><td>Stockage temporaire des biens, inventaire, conditionnement en caisses ou conteneurs, manutention au chariot</td></tr>
<tr><td>Petits volumes et transports d'objets</td><td>Livraison d'un meuble, d'un piano (avec matériel spécifique), d'électroménager</td></tr>
</table>
<h4>Évolutions possibles</h4>
<ul>
<li><strong>Chef d'équipe</strong> : avec l'expérience, il organise le chantier, répartit les tâches, est responsable des documents et du dialogue avec le client.</li>
<li><strong>Conducteur poids lourd</strong> : après avoir obtenu le permis C (et la qualification initiale de conducteur requise pour le transport de marchandises), il conduit les porteurs de déménagement de plus de 3,5 t.</li>
<li><strong>Visiteur-métreur / chargé de clientèle</strong> : il réalise les visites techniques chez les clients, estime les volumes, établit les devis.</li>
<li>Autres pistes : magasinier en garde-meubles, cariste, exploitant (planning), création d'entreprise après plusieurs années d'expérience.</li>
</ul>
`,
      },
      {
        title: "1.6 – Le CAP RNCP37895 : blocs de compétences",
        content: `
<h3>Un diplôme organisé en blocs</h3>
<p>Le CAP est découpé en <strong>blocs de compétences</strong>. Chaque bloc correspond à un ensemble cohérent de compétences et à une épreuve (ou unité) de l'examen. Les blocs obtenus restent acquis : si vous échouez à l'examen, vous conservez les blocs réussis (dans les conditions fixées par la réglementation) et vous ne repassez que ceux qui manquent.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Bloc</th><th>Intitulé</th><th>Compétences principales</th></tr>
<tr><td>BC01</td><td>Analyse d'une situation professionnelle</td><td>Collecter et s'approprier les informations et les documents ; communiquer avec l'entreprise ; s'assurer de la validité des documents et de la compatibilité véhicule / attelage / chargement ; préparer le conditionnement, le démontage et le remontage, la manutention et le portage ; déterminer l'itinéraire ; modifier l'itinéraire ; respecter les temps de service ; gérer les situations d'incident ou d'accident ; identifier et localiser un dysfonctionnement</td></tr>
<tr><td>BC02</td><td>Réalisation du déménagement</td><td>Communiquer avec le client et les tiers ; préparer le chargement ; respecter les temps impartis ; remettre en conformité ; rassembler les matériels, l'outillage et les matériaux ; prendre en charge les objets, le mobilier et les équipements ; porter-manutentionner ; gérer le chargement du véhicule ; organiser les activités sur site ; restituer le véhicule, la caisse mobile, le conteneur, les matériels et matériaux ; maîtriser les risques professionnels</td></tr>
<tr><td>BC03</td><td>Conduite d'un véhicule et utilisation d'un chariot automoteur de catégorie 3</td><td>Prendre en charge un véhicule, une caisse mobile, un conteneur ; conduire le véhicule ; utiliser un chariot élévateur</td></tr>
<tr><td>BC04</td><td>Français et histoire-géographie-enseignement moral et civique</td><td>Communiquer à l'écrit et à l'oral, comprendre des documents, se repérer dans le temps et l'espace, exercer sa citoyenneté</td></tr>
<tr><td>BC05</td><td>Mathématiques et physique-chimie</td><td>Calculer (proportions, volumes, masses, durées, vitesses), raisonner, utiliser des notions de mécanique et d'énergie</td></tr>
<tr><td>BC06</td><td>Éducation physique et sportive</td><td>Développer ses capacités physiques, entretenir sa santé, coopérer</td></tr>
<tr><td>BC07</td><td>Prévention-santé-environnement</td><td>Analyser des situations de travail et de vie, prévenir les risques, agir en cas d'urgence, protéger l'environnement</td></tr>
<tr><td>BC08</td><td>Langue vivante (facultatif)</td><td>Communiquer dans une langue étrangère, niveau A2 visé</td></tr>
<tr><td>BC09</td><td>Mobilité (facultatif)</td><td>Valoriser une période de formation réalisée à l'étranger</td></tr>
</table>
<h4>Le lien entre blocs et activités du métier</h4>
<ul>
<li><strong>BC01</strong> = « réfléchir avant d'agir » : tout ce qui se passe avant le chantier (lecture des documents, vérifications, calculs, itinéraire) et la gestion des imprévus.</li>
<li><strong>BC02</strong> = « faire le déménagement » : le cœur du métier, sur le chantier, avec le client.</li>
<li><strong>BC03</strong> = « conduire et lever » : la conduite du VUL et l'utilisation du chariot élévateur de catégorie 3 (chariot frontal en porte-à-faux de capacité inférieure ou égale à 6 000 kg, selon la recommandation R489 de l'Assurance maladie).</li>
<li><strong>BC04 à BC07</strong> = la culture générale et la prévention, utiles pour communiquer, calculer, rester en bonne santé et comprendre son environnement.</li>
</ul>
<h4>Exemple : une même tâche, plusieurs blocs</h4>
<p>Calculer si un buffet de 85 kg peut encore entrer dans le fourgon sans dépasser la charge utile mobilise BC01 (compatibilité chargement / véhicule), BC05 (calcul), BC02 (gestion du chargement) et BC07 (prévention : surcharge = danger). C'est pour cela que le CFA relie toujours les cours généraux à des situations du métier.</p>
`,
      },
      {
        title: "1.7 – Règlement d'examen et contrôle en cours de formation (CCF)",
        content: `
<h3>Les épreuves du CAP</h3>
<p>Le règlement d'examen est fixé par l'arrêté de 2010 créant le diplôme. Les enseignements généraux des CAP ont été rénovés en 2019 (notamment le programme de prévention-santé-environnement, fixé par l'arrêté du 3 avril 2019, avec une évaluation de coefficient 1). Le règlement applicable à votre session est communiqué par le CFA et consultable sur le site de l'académie : vérifiez-le en début de formation.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Épreuve</th><th>Unité</th><th>Coefficient</th><th>Forme pour un apprenti d'un CFA habilité</th><th>Forme ponctuelle (candidats hors CCF)</th></tr>
<tr><td>EP1 – Analyse d'une situation professionnelle</td><td>UP1</td><td>3</td><td>CCF</td><td>Écrit de 2 h</td></tr>
<tr><td>EP2 – Réalisation du déménagement</td><td>UP2</td><td>10 (dont 1 pour la PSE dans le règlement de 2010)</td><td>CCF</td><td>Pratique de 6 h, dont 1 h de PSE</td></tr>
<tr><td>EP3 – Réalisation d'activités spécifiques (chariot automoteur de catégorie 3, conduite d'un véhicule)</td><td>UP3</td><td>4</td><td>CCF</td><td>Pratique de 1 h 25</td></tr>
<tr><td>EG1 – Français et histoire-géographie-EMC</td><td>UG1</td><td>3</td><td>CCF</td><td>Selon la réglementation en vigueur</td></tr>
<tr><td>EG2 – Mathématiques et physique-chimie</td><td>UG2</td><td>2</td><td>CCF</td><td>Selon la réglementation en vigueur</td></tr>
<tr><td>EG3 – Éducation physique et sportive</td><td>UG3</td><td>1</td><td>CCF</td><td>Selon la réglementation en vigueur</td></tr>
<tr><td>Langue vivante (facultative)</td><td>UF</td><td>–</td><td>Oral de 20 min</td><td>Oral de 20 min</td></tr>
</table>
<p>Pour l'épreuve facultative de langue vivante, <strong>seuls les points au-dessus de 10 sur 20</strong> sont retenus : elle ne peut que vous faire gagner des points.</p>
<h4>Qu'est-ce que le CCF ?</h4>
<p>Le <strong>contrôle en cours de formation</strong> remplace l'examen final unique par des <strong>situations d'évaluation</strong> organisées pendant la formation, au CFA et parfois en entreprise, lorsque vous êtes prêt(e). Le CFA EVOLUTECH est <strong>habilité</strong> à pratiquer le CCF. Les situations sont construites à partir du référentiel ; les grilles d'évaluation sont celles du diplôme. Les notes ne sont définitives qu'après délibération du <strong>jury</strong>, composé à parité d'enseignants/formateurs et de professionnels.</p>
<h4>Comment obtenir le diplôme ?</h4>
<ul>
<li>Le diplôme est obtenu avec une <strong>moyenne générale au moins égale à 10 sur 20</strong>, calculée avec les coefficients.</li>
<li>En cas d'échec, les notes des blocs réussis peuvent être conservées selon la réglementation.</li>
<li>Le diplôme peut aussi être obtenu par la <strong>validation des acquis de l'expérience (VAE)</strong>, par exemple pour un déménageur expérimenté sans diplôme.</li>
</ul>
<h4>Calcul d'une moyenne : exemple</h4>
<p>Une apprentie obtient : EP1 = 11 ; EP2 = 13 ; EP3 = 12 ; EG1 = 9 ; EG2 = 8 ; EG3 = 14. Coefficients : 3, 10, 4, 3, 2, 1 (total 23). Points : 33 + 130 + 48 + 27 + 16 + 14 = 268. Moyenne : 268 ÷ 23 ≈ <strong>11,65</strong> : le diplôme est obtenu. On voit le poids de l'EP2 : 130 points sur 268, près de la moitié.</p>
<p><strong>À retenir :</strong> en CCF, chaque situation compte. Une absence non justifiée à une situation d'évaluation peut entraîner la note zéro : prévenez immédiatement en cas d'empêchement.</p>
`,
      },
      {
        title: "1.8 – Méthodologie : livret d'apprentissage, journal de bord et preuves",
        content: `
<h3>Garder la trace de ce que vous apprenez</h3>
<p>En apprentissage, une grande partie de vos compétences se construit en entreprise. Pour que le CFA, le jury et vous-même puissiez les reconnaître, il faut des <strong>traces</strong>. Trois outils vous y aident.</p>
<h4>1. Le livret d'apprentissage</h4>
<p>C'est le document de liaison entre le CFA et l'entreprise. On y trouve : le planning de l'alternance, les activités réalisées en entreprise, les appréciations du maître d'apprentissage, les résultats au CFA, les comptes rendus d'entretiens. Il peut être papier ou numérique. Vous devez l'avoir avec vous à chaque retour au CFA et le faire compléter régulièrement.</p>
<h4>2. Le journal de bord</h4>
<p>C'est votre carnet personnel. Après chaque chantier important, notez en 5 à 10 lignes :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Rubrique</th><th>Exemple de note</th></tr>
<tr><td>Date, lieu, type de chantier</td><td>12/01 – Villeurbanne → Lyon 7e – appartement T3, 3e étage sans ascenseur, 22 m³</td></tr>
<tr><td>Équipe et véhicule</td><td>Julien (chef), Mehdi, moi – fourgon 20 m³</td></tr>
<tr><td>Ce que j'ai fait</td><td>Protection des sols et des portes, emballage de la vaisselle, portage en escalier à deux</td></tr>
<tr><td>Ce que j'ai appris</td><td>Utiliser les sangles de portage pour le lave-linge ; caler la vaisselle « debout » dans le carton</td></tr>
<tr><td>Difficulté rencontrée</td><td>Stationnement impossible devant l'immeuble : portage plus long</td></tr>
<tr><td>Lien avec le CAP</td><td>BC02 : porter-manutentionner, organiser les activités sur site</td></tr>
</table>
<h4>3. Les preuves</h4>
<p>Une preuve est un élément qui montre que vous avez réellement réalisé une activité. Exemples :</p>
<ul>
<li>Une fiche de préparation de mission que vous avez remplie (sans données personnelles du client).</li>
<li>Un calcul de volume ou de charge utile que vous avez fait.</li>
<li>Une photo d'un chargement que vous avez arrimé (avec l'accord de l'entreprise et du client, sans visage ni adresse visible).</li>
<li>Une attestation du maître d'apprentissage.</li>
<li>Les résultats des quiz et devoirs de la plateforme à distance.</li>
</ul>
<h4>Les règles à respecter</h4>
<ul>
<li><strong>Confidentialité :</strong> ne diffusez jamais l'adresse, le nom, les objets de valeur ou les photos d'un client sur les réseaux sociaux. Cachez toutes les données personnelles dans vos preuves.</li>
<li><strong>Honnêteté :</strong> n'écrivez que ce que vous avez réellement fait.</li>
<li><strong>Régularité :</strong> remplir son journal 10 minutes après chaque chantier vaut mieux que 3 heures la veille d'un entretien.</li>
</ul>
<h4>Méthode d'apprentissage : la boucle « voir – faire – expliquer »</h4>
<ol>
<li><strong>Voir</strong> : observez le geste du professionnel et posez des questions.</li>
<li><strong>Faire</strong> : réalisez le geste sous contrôle, puis seul(e).</li>
<li><strong>Expliquer</strong> : savoir dire pourquoi on fait ainsi (sécurité, protection, rapidité). C'est ce qu'on attend de vous à l'examen.</li>
</ol>
`,
      },
      {
        title: "1.9 – Le fil rouge : MÉRIDIA DÉMÉNAGEMENTS",
        content: `
<h3>Présentation de l'entreprise fictive</h3>
<p>Tout au long de ce support, les exemples, exercices et cas pratiques se déroulent dans une entreprise <strong>fictive</strong> : MÉRIDIA DÉMÉNAGEMENTS. Les personnes, clients et adresses sont imaginaires ; les règles et méthodes, elles, sont réelles.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Élément</th><th>Description</th></tr>
<tr><td>Forme juridique</td><td>SAS de déménagement de particuliers et d'entreprises</td></tr>
<tr><td>Siège et dépôt</td><td>Vénissieux (69200)</td></tr>
<tr><td>Garde-meubles</td><td>600 m² à Saint-Priest</td></tr>
<tr><td>Effectif</td><td>18 salariés</td></tr>
<tr><td>Zone d'activité</td><td>Lyon, Villeurbanne, Grenoble, Saint-Étienne, Annecy, Chambéry et ponctuellement plus loin</td></tr>
</table>
<h4>L'équipe</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Nom</th><th>Fonction</th><th>Quand l'apprenti travaille avec lui / elle</th></tr>
<tr><td>Sophie VALLIER</td><td>Gérante</td><td>Accueil, règles de l'entreprise, entretiens importants</td></tr>
<tr><td>Karim BENSALAH</td><td>Chargé de clientèle / visiteur-métreur</td><td>Fiches de visite technique, volumes, devis</td></tr>
<tr><td>Laura MOREL</td><td>Exploitante planning</td><td>Ordres de mission, affectation des véhicules, horaires, imprévus</td></tr>
<tr><td>Julien FAVRE</td><td>Chef d'équipe, maître d'apprentissage</td><td>Tous les jours sur les chantiers</td></tr>
<tr><td>12 déménageurs dont 2 apprentis</td><td>Équipes de chantier</td><td>Portage, emballage, chargement</td></tr>
<tr><td>1 magasinier</td><td>Garde-meubles de Saint-Priest</td><td>Stockage, inventaire, chariot élévateur</td></tr>
</table>
<h4>La flotte et le matériel</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Matériel</th><th>Quantité</th><th>Remarques</th></tr>
<tr><td>Fourgon capitonné 20 m³, PTAC 3,5 t</td><td>6</td><td>Conduite avec le permis B</td></tr>
<tr><td>Fourgon 12 m³</td><td>2</td><td>Petits déménagements, compléments de volume</td></tr>
<tr><td>Remorque bâchée 750 kg</td><td>1</td><td>Complément de volume léger</td></tr>
<tr><td>Monte-meubles sur remorque</td><td>1</td><td>Passage par la fenêtre ou le balcon quand l'escalier est trop étroit</td></tr>
<tr><td>Chariot élévateur frontal 2,5 t</td><td>1</td><td>Au garde-meubles (catégorie 3 de la R489), autorisation de conduite obligatoire</td></tr>
</table>
<h4>Les valeurs de l'entreprise</h4>
<ul>
<li><strong>Sécurité d'abord</strong> : aides mécaniques, EPI, interdiction du téléphone tenu en main au volant.</li>
<li><strong>Soin du client</strong> : protection systématique des sols et des huisseries, inventaire et état des lieux des objets.</li>
<li><strong>Responsabilité environnementale (RSE)</strong> : cartons réutilisables, housses lavables, éco-conduite, tri des déchets d'emballage, orientation des meubles dont le client ne veut plus vers le réemploi ou le don.</li>
</ul>
<p>Dans la suite du support, vous suivrez les chantiers de MÉRIDIA, en particulier le déménagement de la <strong>famille DURAND</strong> de Lyon 3e vers Annecy.</p>
`,
      },
      {
        title: "1.10 – Quiz du chapitre",
        content: `
<p><strong>1. Quel est le niveau du CAP Déménageur sur véhicule utilitaire léger ?</strong><br>A. Niveau 2<br>B. Niveau 3<br>C. Niveau 4<br>D. Niveau 5</p>
<p><strong>2. Combien d'heures de la formation se déroulent à distance ?</strong><br>A. 200 h<br>B. 250 h<br>C. 500 h<br>D. 300 h</p>
<p><strong>3. Quel bloc porte sur la conduite d'un véhicule et l'utilisation d'un chariot de catégorie 3 ?</strong><br>A. BC03<br>B. BC01<br>C. BC02<br>D. BC07</p>
<p><strong>4. Quelle épreuve a le coefficient le plus élevé ?</strong><br>A. EP1<br>B. EG1<br>C. EP2<br>D. EP3</p>
<p><strong>5. Pendant combien de jours de formation pratique en entreprise le contrat d'apprentissage peut-il être rompu librement ?</strong><br>A. 15 jours<br>B. 30 jours<br>C. 60 jours<br>D. 45 jours</p>
<p><strong>6. Qui assure la médiation en cas de conflit entre l'apprenti et l'employeur ?</strong><br>A. Le médiateur des chambres consulaires<br>B. Le maire de la commune<br>C. Le client<br>D. Le jury d'examen</p>
<p><strong>7. Que signifie CCF ?</strong><br>A. Certificat de capacité fourgon<br>B. Contrôle en cours de formation<br>C. Contrat de chargement fixe<br>D. Carnet de conduite et de formation</p>
<p><strong>8. Quelle moyenne faut-il obtenir pour avoir le diplôme ?</strong><br>A. 8 sur 20<br>B. 12 sur 20<br>C. 10 sur 20<br>D. 14 sur 20</p>
<p><strong>9. Quel élément peut servir de preuve dans votre dossier ?</strong><br>A. Une photo du client publiée sur un réseau social<br>B. Une rumeur entendue au dépôt<br>C. L'adresse complète d'un client<br>D. Un calcul de charge utile que vous avez réalisé</p>
<p><strong>10. Quelle évolution suppose l'obtention du permis C ?</strong><br>A. Visiteur-métreur<br>B. Conducteur poids lourd<br>C. Chef d'équipe<br>D. Exploitant planning</p>
<h3>Corrigé expliqué</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Q</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Le CAP est un diplôme de niveau 3 du cadre national des certifications.</td></tr>
<tr><td>2</td><td>D</td><td>800 h au total = 500 h en présentiel à Corbas + 300 h à distance.</td></tr>
<tr><td>3</td><td>A</td><td>BC03 = conduite d'un véhicule et utilisation d'un chariot automoteur de catégorie 3.</td></tr>
<tr><td>4</td><td>C</td><td>L'EP2 Réalisation du déménagement a le coefficient 10, le plus élevé.</td></tr>
<tr><td>5</td><td>D</td><td>Les 45 premiers jours, consécutifs ou non, de formation pratique en entreprise.</td></tr>
<tr><td>6</td><td>A</td><td>La médiation est assurée par les chambres consulaires (CCI, CMA, chambre d'agriculture).</td></tr>
<tr><td>7</td><td>B</td><td>Le contrôle en cours de formation organise des situations d'évaluation pendant la formation.</td></tr>
<tr><td>8</td><td>C</td><td>Le diplôme est obtenu avec une moyenne générale au moins égale à 10 sur 20.</td></tr>
<tr><td>9</td><td>D</td><td>Une preuve montre une activité réelle et ne divulgue aucune donnée personnelle du client.</td></tr>
<tr><td>10</td><td>B</td><td>Le permis C (avec la qualification de conducteur requise) permet de conduire les porteurs de plus de 3,5 t.</td></tr>
</table>
`,
      },
      {
        title: "1.11 – Cas pratique corrigé : préparer la première semaine en entreprise d'un apprenti",
        content: `
<h3>Énoncé</h3>
<p>Lucas MARTIN (apprenti fictif, 18 ans, titulaire du permis B depuis trois mois) a signé un contrat d'apprentissage avec MÉRIDIA DÉMÉNAGEMENTS. Il commence par une semaine en entreprise, avant sa première semaine au CFA de Corbas. Julien FAVRE, son maître d'apprentissage, vous demande de l'aider à préparer cette première semaine. Le planning de Laura MOREL prévoit :</p>
<ul>
<li>Lundi : accueil au dépôt de Vénissieux, puis préparation du matériel pour la semaine.</li>
<li>Mardi : déménagement d'un studio, Villeurbanne → Lyon 8e, 9 m³, 2e étage avec ascenseur, fourgon 12 m³.</li>
<li>Mercredi : déménagement d'un T3, Lyon 7e → Saint-Priest, 24 m³, 4e étage sans ascenseur, fourgon 20 m³ et remorque.</li>
<li>Jeudi : journée au garde-meubles de Saint-Priest (rangement, inventaire).</li>
<li>Vendredi : petit transfert de bureaux à Vénissieux, puis nettoyage des véhicules.</li>
</ul>
<p><strong>Questions :</strong></p>
<ol>
<li>Listez les étapes de l'accueil de Lucas le lundi matin.</li>
<li>Quels équipements de protection individuelle Lucas doit-il avoir dès le premier jour ?</li>
<li>Lucas peut-il conduire le chariot élévateur au garde-meubles jeudi ? Justifiez.</li>
<li>Proposez une progression des tâches confiées à Lucas sur la semaine, en reliant chaque jour à un bloc du CAP.</li>
<li>Lucas a mal au dos mercredi soir. Que doit-il faire et que doit faire son maître d'apprentissage ?</li>
<li>Rédigez l'entrée du journal de bord de Lucas pour le mardi.</li>
<li>Quels documents Lucas doit-il apporter au CFA lors de sa première semaine de formation ?</li>
</ol>
<h3>Corrigé</h3>
<p><strong>1. Accueil du lundi matin.</strong></p>
<ol>
<li>Accueil par la gérante Sophie VALLIER et le maître d'apprentissage Julien FAVRE : présentation de l'entreprise, de ses activités et de ses valeurs (sécurité, soin du client, RSE).</li>
<li>Visite du dépôt : zones de stockage du matériel, parking des fourgons, vestiaires, sanitaires, trousse de secours, extincteurs, issues de secours.</li>
<li>Présentation de l'équipe, notamment Laura MOREL (planning) et Karim BENSALAH (visites techniques).</li>
<li>Remise et explication du règlement intérieur, des horaires, de la procédure en cas d'absence ou de retard.</li>
<li>Présentation des risques principaux du métier (port de charges, chutes, routier) et des consignes de sécurité, en lien avec le document unique d'évaluation des risques (DUERP).</li>
<li>Remise des EPI et de la tenue.</li>
<li>Explication du livret d'apprentissage et du rôle du maître d'apprentissage.</li>
</ol>
<p><strong>2. EPI dès le premier jour :</strong> chaussures de sécurité, gants de manutention, tenue de travail adaptée à la météo, gilet haute visibilité pour les interventions sur la voie publique. Selon les tâches : genouillères, ceinture ou sangles de portage (aide, pas protection), lunettes en cas de découpe ou de perçage.</p>
<p><strong>3. Chariot élévateur :</strong> non. Pour conduire un chariot élévateur, il faut une <strong>autorisation de conduite</strong> délivrée par l'employeur (articles R4323-55 à R4323-57 du Code du travail), fondée sur l'aptitude médicale, une formation adaptée (par exemple selon la recommandation R489, catégorie 3) et la connaissance des lieux et des consignes. Lucas débute : il observera le magasinier et participera au rangement manuel et à l'inventaire. L'apprentissage du chariot se fera au CFA (BC03, 84 h dont 70 h en présentiel) puis en entreprise, une fois l'autorisation délivrée.</p>
<p><strong>4. Progression proposée :</strong></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Jour</th><th>Tâches confiées à Lucas</th><th>Bloc</th></tr>
<tr><td>Lundi</td><td>Préparer et compter le matériel (couvertures, cartons, adhésif, sangles, diables), contrôler l'état du matériel</td><td>BC01 / BC02 (rassembler les matériels)</td></tr>
<tr><td>Mardi</td><td>Protection des sols, emballage des cartons simples, portage d'objets légers, observation du chargement</td><td>BC02</td></tr>
<tr><td>Mercredi</td><td>Portage à deux en escalier avec le chef d'équipe, observation de l'attelage de la remorque et de l'arrimage</td><td>BC02 / BC01 (compatibilité attelage)</td></tr>
<tr><td>Jeudi</td><td>Inventaire, étiquetage, rangement manuel, observation du chariot</td><td>BC02 / BC03 (observation)</td></tr>
<tr><td>Vendredi</td><td>Démontage simple de bureaux, nettoyage et restitution du véhicule, bilan de la semaine avec Julien</td><td>BC02 (restituer le véhicule)</td></tr>
</table>
<p>Lucas a le permis B depuis peu : il ne conduira pas seul les premiers jours ; il pourra observer, puis conduire accompagné quand le maître d'apprentissage le jugera prêt et selon les règles de l'entreprise (assurance, conditions de conduite des jeunes conducteurs).</p>
<p><strong>5. Mal au dos :</strong> Lucas doit le signaler dès le soir ou le lendemain matin à Julien, ne pas « forcer » et, si la douleur persiste, consulter un médecin ; la médecine du travail peut aussi être sollicitée. Julien doit l'écouter, adapter ses tâches, revoir avec lui les gestes et postures (charge près du corps, dos droit, jambes fléchies, pas de torsion) et l'utilisation des aides mécaniques (diable, sangles), et informer le CFA. Une douleur liée au travail peut, selon les circonstances, relever d'une déclaration d'accident du travail : c'est l'employeur qui s'en occupe.</p>
<p><strong>6. Journal de bord du mardi (exemple) :</strong> « Mardi – Villeurbanne → Lyon 8e, studio 9 m³, 2e étage avec ascenseur, fourgon 12 m³. Équipe : Julien et moi. J'ai protégé le sol et la cabine d'ascenseur, emballé la vaisselle et les livres, porté les cartons. J'ai appris à ne pas trop remplir un carton de livres (petit carton pour les objets lourds). Difficulté : ascenseur petit, il a fallu sangler le réfrigérateur debout. Lien CAP : BC02 – porter-manutentionner, prendre en charge les objets. »</p>
<p><strong>7. Documents pour le CFA :</strong> le livret d'apprentissage complété par Julien, son journal de bord, son planning d'alternance, ses identifiants de la plateforme à distance, une copie de son permis de conduire (pour les séances de conduite), et ses EPI (chaussures de sécurité, gants) pour le plateau technique.</p>
`,
      },
    ],
  },
  {
    title: "Chapitre 2 – BC01 (1/2) : préparer sa mission, documents et compatibilité véhicule / attelage / chargement",
    description: "Ce chapitre ouvre le bloc BC01, Analyse d'une situation professionnelle, et porte sur tout ce qui se passe avant le chantier. Il décrit les étapes d'un déménagement, de la visite technique au devis, en passant par le cubage en m³, la lettre de voiture, l'ordre de mission, la déclaration de valeur, les conditions générales et les formules de prestation économique, standard et luxe. Vous apprendrez à collecter et à vous approprier les informations d'une mission et à communiquer avec l'exploitation. Le chapitre détaille les documents du véhicule et du conducteur à vérifier avant le départ. Il explique ensuite comment s'assurer de la compatibilité entre le véhicule, l'attelage et le chargement : PTAC, poids à vide, charge utile, PTRA, volume utile, catégories de permis B, B96 et BE, remorque et monte-meubles. Enfin, il montre comment préparer le conditionnement, le démontage et le remontage, la manutention et le portage, avec des fiches méthode de calcul. Un quiz et un cas pratique corrigé sur la mission DURAND, de Lyon 3e à Annecy, terminent le chapitre.",
    sections: [
      {
        title: "2.1 – Les étapes d'un déménagement",
        content: `
<h3>Du premier appel du client à la facture</h3>
<p>Un déménagement réussi se prépare longtemps avant le jour du chargement. Le déménageur n'intervient pas à toutes les étapes, mais il doit les connaître : les informations recueillies au début conditionnent tout son travail sur le chantier.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Étape</th><th>Qui ?</th><th>Contenu</th><th>Document produit</th></tr>
<tr><td>1. Demande du client</td><td>Chargé de clientèle</td><td>Date souhaitée, adresses, type de logement, premières informations</td><td>Fiche de demande</td></tr>
<tr><td>2. Visite technique</td><td>Visiteur-métreur</td><td>Inventaire des biens, estimation du volume, accès, contraintes</td><td>Fiche de visite technique, inventaire</td></tr>
<tr><td>3. Devis</td><td>Chargé de clientèle</td><td>Prix, formule choisie, prestations, conditions</td><td>Devis et conditions générales</td></tr>
<tr><td>4. Acceptation</td><td>Client</td><td>Signature du devis, déclaration de valeur, acompte éventuel</td><td>Devis signé, déclaration de valeur</td></tr>
<tr><td>5. Planification</td><td>Exploitant</td><td>Date, équipe, véhicules, matériel, autorisations de stationnement</td><td>Ordre de mission, planning</td></tr>
<tr><td>6. Préparation de la mission</td><td>Chef d'équipe et équipe</td><td>Lecture des documents, vérification du véhicule et du matériel</td><td>Check-list de départ</td></tr>
<tr><td>7. Chargement</td><td>Équipe</td><td>Protection, emballage, démontage, portage, chargement, arrimage</td><td>Lettre de voiture signée au chargement</td></tr>
<tr><td>8. Transport</td><td>Conducteur(s)</td><td>Itinéraire, conduite, pauses</td><td>–</td></tr>
<tr><td>9. Livraison</td><td>Équipe</td><td>Déchargement, placement, remontage, déballage selon formule</td><td>Lettre de voiture signée à la livraison (réserves éventuelles)</td></tr>
<tr><td>10. Fin de mission</td><td>Chef d'équipe, exploitation</td><td>Compte rendu, restitution du véhicule et du matériel, facturation</td><td>Compte rendu, facture</td></tr>
</table>
<h4>Les formules de prestation</h4>
<p>Les entreprises de déménagement proposent en général plusieurs formules. Leurs noms et leur contenu exact varient d'une entreprise à l'autre ; voici les principes habituels :</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Formule</th><th>Le client fait</th><th>Le déménageur fait</th></tr>
<tr><td>Économique</td><td>Emballe et déballe tous ses cartons, démonte et remonte ses meubles</td><td>Protège le mobilier (couvertures), charge, transporte, décharge</td></tr>
<tr><td>Standard</td><td>Emballe et déballe les objets non fragiles</td><td>Emballe les objets fragiles (vaisselle, verrerie, lampes), démonte et remonte le mobilier, charge, transporte, décharge</td></tr>
<tr><td>Luxe (ou « clés en main »)</td><td>Presque rien</td><td>Emballe et déballe tout, démonte et remonte, met en place, évacue les emballages</td></tr>
</table>
<p><strong>Pourquoi c'est important pour vous ?</strong> La formule indique ce que vous devez faire sur le chantier. Emballer la vaisselle d'un client en formule économique, c'est fournir une prestation non prévue (et non payée) ; ne pas l'emballer en formule standard, c'est une faute de service. Avant chaque chantier, vérifiez la formule sur l'ordre de mission.</p>
<h4>Des options possibles</h4>
<p>Fourniture de cartons, monte-meubles, garde-meubles temporaire, transport d'un piano, nettoyage, débarras, démontage de cuisine, autorisation de stationnement demandée par l'entreprise… Chaque option figure sur le devis et sur l'ordre de mission.</p>
`,
      },
      {
        title: "2.2 – Visite technique, cubage et devis",
        content: `
<h3>La visite technique</h3>
<p>La visite technique (au domicile du client ou à distance, par vidéo ou photos) permet au visiteur-métreur, chez MÉRIDIA Karim BENSALAH, de connaître précisément le travail à faire. Il relève :</p>
<ul>
<li><strong>L'inventaire</strong> des biens, pièce par pièce, avec les objets lourds, fragiles, volumineux ou de valeur.</li>
<li><strong>Les accès</strong> au départ et à l'arrivée : étage, ascenseur (dimensions, charge), largeur des escaliers et des portes, distance de portage entre le véhicule et l'entrée, cour, digicode, horaires imposés par la copropriété.</li>
<li><strong>Le stationnement</strong> : possibilité de se garer devant l'immeuble, besoin d'une autorisation de stationnement (demande à faire auprès de la mairie ou de la métropole, avec un délai).</li>
<li><strong>Les besoins particuliers</strong> : meubles à démonter, monte-meubles nécessaire, objets à ne pas transporter, garde-meubles.</li>
</ul>
<h3>Le cubage : estimer le volume en m³</h3>
<p>Le <strong>cubage</strong> consiste à estimer le volume occupé par le mobilier et les cartons une fois chargés. Il s'exprime en <strong>mètres cubes (m³)</strong>. Il sert à choisir le ou les véhicules, à prévoir l'équipe et la durée, et à calculer le prix.</p>
<h4>Rappel de calcul</h4>
<p>Volume d'un parallélépipède (carton, meuble rectangulaire) : <strong>V = longueur × largeur × hauteur</strong>, les trois dimensions dans la même unité.</p>
<ul>
<li>Carton de 0,55 m × 0,35 m × 0,30 m : V = 0,55 × 0,35 × 0,30 ≈ 0,058 m³. Donc environ 17 cartons pour 1 m³ (1 ÷ 0,058 ≈ 17).</li>
<li>Armoire de 1,20 m × 0,60 m × 2,00 m : V = 1,44 m³.</li>
<li>Conversion : 1 m³ = 1 000 dm³ = 1 000 litres.</li>
</ul>
<h4>Les listes de cubage</h4>
<p>Les entreprises utilisent des <strong>listes de cubage</strong> qui donnent un volume moyen par type de meuble (lit, canapé, réfrigérateur, etc.). Ces valeurs sont des repères internes, qui varient d'une entreprise à l'autre : utilisez toujours la liste de votre entreprise. Le volume réel chargé dépend aussi de la qualité du chargement : un meuble démonté prend moins de place ; un chargement mal organisé laisse des vides.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Extrait de la liste de cubage MÉRIDIA (valeurs internes fictives, pour les exercices)</th><th>Volume retenu</th></tr>
<tr><td>Lit 2 places (sommier + matelas)</td><td>2,0 m³</td></tr>
<tr><td>Canapé 3 places</td><td>2,5 m³</td></tr>
<tr><td>Réfrigérateur combiné</td><td>1,0 m³</td></tr>
<tr><td>Lave-linge</td><td>0,5 m³</td></tr>
<tr><td>Table et 4 chaises</td><td>1,5 m³</td></tr>
<tr><td>Carton standard</td><td>0,06 m³</td></tr>
<tr><td>Carton « livres » (petit)</td><td>0,04 m³</td></tr>
</table>
<h4>Le devis</h4>
<p>Le devis est le document écrit qui décrit la prestation et son prix. Il comporte notamment : l'identité de l'entreprise et du client, les adresses de chargement et de livraison, les dates, le volume estimé, la formule et les options, les conditions d'accès, le prix et les modalités de paiement, et il renvoie aux <strong>conditions générales</strong>. Une fois signé par le client, il engage les deux parties. Si, le jour J, le volume ou les conditions d'accès sont très différents du devis, le chef d'équipe ne doit pas improviser : il prévient l'exploitation, qui voit avec le client.</p>
<p><strong>Exemple :</strong> le devis indique « 3e étage avec ascenseur ». Le jour J, l'ascenseur est en panne. C'est une modification des conditions : le chef d'équipe informe Laura MOREL avant de commencer, pour qu'une solution soit trouvée (renfort, monte-meubles, report, accord du client sur un supplément).</p>
`,
      },
      {
        title: "2.3 – Lettre de voiture, ordre de mission, déclaration de valeur et conditions générales",
        content: `
<h3>Les documents de la mission</h3>
<h4>L'ordre de mission</h4>
<p>C'est le document interne remis par l'exploitation à l'équipe. Il dit <strong>qui fait quoi, où, quand et avec quoi</strong>. Exemple de contenu :</p>
<ul>
<li>Nom du client, numéro de dossier, téléphone de contact (données confidentielles).</li>
<li>Adresses de chargement et de livraison, étages, ascenseur, accès, stationnement (avec ou sans autorisation).</li>
<li>Date et horaires d'arrivée.</li>
<li>Composition de l'équipe, chef d'équipe, conducteurs.</li>
<li>Véhicule(s), remorque, monte-meubles éventuel.</li>
<li>Volume estimé, formule, options, objets particuliers (piano, objets de valeur, objets à ne pas transporter).</li>
<li>Matériel à emporter (nombre de couvertures, cartons, penderies, sangles…).</li>
<li>Consignes particulières (horaires de la copropriété, clés, animaux…).</li>
</ul>
<h4>La lettre de voiture</h4>
<p>La <strong>lettre de voiture</strong> est le document de transport qui accompagne la marchandise, ici les biens du client. Elle est établie en plusieurs exemplaires et signée :</p>
<ul>
<li><strong>au chargement</strong>, par le client et le chef d'équipe : elle constate la prise en charge des biens ;</li>
<li><strong>à la livraison</strong>, par le client : elle constate la remise des biens. Le client y inscrit, s'il y a lieu, ses <strong>réserves</strong> (objet abîmé, manquant).</li>
</ul>
<p>Des réserves précises (« pied de la table basse en chêne cassé », et non « abîmé ») protègent à la fois le client et l'entreprise. Le client dispose d'un délai court après la livraison (10 jours selon le Code de la consommation pour le déménagement) pour adresser à l'entreprise des réserves motivées s'il découvre un dommage ensuite : le chef d'équipe n'a pas à le décourager de le faire, il rappelle simplement la procédure prévue par les conditions générales.</p>
<h4>La déclaration de valeur</h4>
<p>Le client déclare, avant le déménagement, la <strong>valeur globale de son mobilier</strong> et, souvent, la liste des objets de valeur avec leur valeur individuelle. Cette déclaration sert de base à l'<strong>indemnisation</strong> en cas de perte ou d'avarie, dans les limites prévues par les conditions générales et le contrat. Conséquences pour l'équipe :</p>
<ul>
<li>Les objets listés comme objets de valeur demandent une attention particulière (emballage renforcé, chargement en dernier ou dans un endroit protégé, contrôle à la livraison).</li>
<li>Les bijoux, espèces, papiers d'identité et documents importants ne sont pas confiés au déménageur : le client les garde avec lui. Rappelez-le poliment si besoin.</li>
</ul>
<h4>Les conditions générales</h4>
<p>Les <strong>conditions générales de vente</strong> (CGV) de l'entreprise, jointes au devis, précisent les règles du contrat : obligations du client (être présent, préparer les cartons selon la formule, signaler les objets fragiles), obligations de l'entreprise, conditions d'indemnisation, procédures de réclamation, objets exclus du transport (produits dangereux, matières inflammables, denrées périssables…). Le déménageur n'a pas à les réciter, mais il doit connaître les points qui concernent son travail.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Document</th><th>Qui l'établit ?</th><th>À quoi sert-il pour vous ?</th></tr>
<tr><td>Devis signé</td><td>Entreprise, signé par le client</td><td>Connaître la formule et les prestations vendues</td></tr>
<tr><td>Déclaration de valeur</td><td>Client</td><td>Repérer les objets de valeur à protéger particulièrement</td></tr>
<tr><td>Ordre de mission</td><td>Exploitation</td><td>Savoir où aller, quand, avec qui et avec quel matériel</td></tr>
<tr><td>Lettre de voiture</td><td>Entreprise, signée au chargement et à la livraison</td><td>Prouver la prise en charge et la remise ; noter les réserves</td></tr>
<tr><td>Conditions générales</td><td>Entreprise</td><td>Connaître les règles du contrat et les objets exclus</td></tr>
</table>
`,
      },
      {
        title: "2.4 – Collecter et s'approprier les informations, communiquer avec l'entreprise",
        content: `
<h3>Lire un ordre de mission comme un professionnel</h3>
<p>« S'approprier » une information, c'est la comprendre, en tirer les conséquences pour son travail et repérer ce qui manque. La méthode QQOQCP aide à ne rien oublier.</p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Question</th><th>Information à trouver</th><th>Conséquence pour la préparation</th></tr>
<tr><td>Qui ?</td><td>Client, équipe, chef d'équipe, conducteurs</td><td>Qui conduit quel véhicule (permis adapté) ; qui est l'interlocuteur du client</td></tr>
<tr><td>Quoi ?</td><td>Volume, inventaire, formule, objets particuliers</td><td>Choix des véhicules, du matériel d'emballage et de manutention</td></tr>
<tr><td>Où ?</td><td>Adresses, étages, accès, stationnement</td><td>Itinéraire, ZFE, besoin d'un monte-meubles, distance de portage</td></tr>
<tr><td>Quand ?</td><td>Date, heure d'arrivée, horaires imposés</td><td>Heure de départ du dépôt, pauses, temps de service</td></tr>
<tr><td>Comment ?</td><td>Prestations, démontage, protection, arrimage</td><td>Outillage, ordre de chargement</td></tr>
<tr><td>Pourquoi ?</td><td>Besoins du client (date de remise des clés, contraintes)</td><td>Priorités, marges de sécurité sur les horaires</td></tr>
</table>
<h4>Repérer les incohérences</h4>
<p>Une bonne lecture permet de détecter des problèmes avant de partir. Exemples :</p>
<ul>
<li>Volume estimé de 26 m³ et un seul fourgon de 20 m³ prévu : incohérence.</li>
<li>Monte-meubles prévu sur remorque, mais conducteur titulaire du seul permis B sans mention B96 : à vérifier (voir section 2.6).</li>
<li>Formule « standard » et aucun carton « vaisselle » prévu dans le matériel : oubli probable.</li>
<li>Livraison au 5e étage sans ascenseur et équipe de deux personnes pour un piano droit : risque pour la sécurité.</li>
</ul>
<h3>Communiquer avec l'entreprise</h3>
<p>L'interlocuteur principal du déménageur au bureau est l'<strong>exploitation</strong> (chez MÉRIDIA : Laura MOREL, qui gère le <strong>planning</strong>). Elle affecte les équipes, les véhicules et le matériel, et gère les imprévus.</p>
<h4>Quand contacter l'exploitation ?</h4>
<ul>
<li>Avant le départ : information manquante ou incohérente dans l'ordre de mission, véhicule ou document non conforme.</li>
<li>Pendant la mission : retard, accident ou incident, conditions différentes du devis, client absent, refus du client de signer, dommage causé.</li>
<li>En fin de mission : compte rendu, matériel manquant ou abîmé, kilométrage, carburant, anomalies du véhicule.</li>
</ul>
<h4>Comment transmettre un message clair ?</h4>
<p>Utilisez la règle <strong>« Qui je suis – Où je suis – Ce qui se passe – Ce que je propose – Ce que j'attends »</strong>. Exemple : « Bonjour Laura, c'est Julien, équipe DURAND, rue X à Lyon 3e. L'ascenseur est en panne, il y a 4 étages. Je propose de commencer par les cartons et d'appeler un renfort pour les meubles lourds. Peux-tu voir avec la cliente et me rappeler avant 9 h ? »</p>
<ul>
<li>Restez factuel, poli, précis (heures, quantités, lieux).</li>
<li>Confirmez par écrit (message, application de l'entreprise) les informations importantes.</li>
<li><strong>Jamais de téléphone tenu en main en conduisant</strong> : arrêtez-vous en lieu sûr pour appeler, ou laissez le passager le faire.</li>
</ul>
`,
      },
      {
        title: "2.5 – Documents du véhicule et du conducteur",
        content: `
<h3>Avant de partir : vérifier les papiers</h3>
<p>Le BC01 demande de « s'assurer de la validité des documents ». Un document absent ou périmé peut entraîner une amende, l'immobilisation du véhicule, voire un défaut de couverture d'assurance en cas d'accident.</p>
<h4>Les documents du conducteur</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Document</th><th>Ce qu'il faut vérifier</th></tr>
<tr><td>Permis de conduire</td><td>Catégorie adaptée au véhicule et à l'ensemble (B, mention B96 ou BE), permis valide (non suspendu), date de fin de validité du titre</td></tr>
<tr><td>Pièce d'identité</td><td>Utile en cas de contrôle</td></tr>
<tr><td>Autorisation de conduite</td><td>Pour le chariot élévateur au dépôt ou au garde-meubles (délivrée par l'employeur)</td></tr>
</table>
<h4>Les documents du véhicule</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Document</th><th>Ce qu'il faut vérifier</th></tr>
<tr><td>Certificat d'immatriculation (« carte grise »)</td><td>Original à bord ; correspond à l'immatriculation du véhicule ; contient les masses (PTAC, PTRA, poids à vide), le genre, les masses remorquables</td></tr>
<tr><td>Attestation d'assurance</td><td>Contrat en cours de validité. Depuis 2024, le « papillon vert » n'a plus à être apposé sur le pare-brise, les forces de l'ordre consultant le fichier des véhicules assurés ; garder l'attestation à bord reste conseillé</td></tr>
<tr><td>Contrôle technique</td><td>Date du dernier contrôle et de la prochaine échéance, visibles sur le certificat d'immatriculation ou le procès-verbal ; pas de contre-visite en attente dépassée</td></tr>
<tr><td>Constat amiable</td><td>Un exemplaire vierge à bord, avec un stylo</td></tr>
<tr><td>Vignette Crit'Air</td><td>Apposée sur le pare-brise ; nécessaire pour circuler dans une zone à faibles émissions (ZFE) selon les règles locales</td></tr>
<tr><td>Documents de la remorque</td><td>Une remorque de PTAC supérieur à 500 kg a son propre certificat d'immatriculation ; vérifier aussi qu'elle est couverte par l'assurance</td></tr>
<tr><td>Documents de mission</td><td>Ordre de mission, lettre de voiture, déclaration de valeur, autorisation de stationnement le cas échéant</td></tr>
</table>
<h4>Lire le certificat d'immatriculation : les rubriques utiles</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Rubrique</th><th>Signification</th></tr>
<tr><td>A</td><td>Numéro d'immatriculation</td></tr>
<tr><td>F.2</td><td>PTAC : poids total autorisé en charge du véhicule (en France)</td></tr>
<tr><td>F.3</td><td>PTRA : poids total roulant autorisé (véhicule + remorque)</td></tr>
<tr><td>G.1</td><td>Poids à vide national</td></tr>
<tr><td>J.1</td><td>Genre national (par exemple CTTE = camionnette)</td></tr>
<tr><td>O.1 / O.2</td><td>Masse maximale de la remorque, freinée (O.1) ou non freinée (O.2), que le véhicule peut tracter</td></tr>
<tr><td>S.1</td><td>Nombre de places assises, conducteur compris</td></tr>
<tr><td>X.1</td><td>Date de validité du contrôle technique (selon la forme du document)</td></tr>
</table>
<h4>Le constat amiable : les bons réflexes</h4>
<ol>
<li>Sécuriser : feux de détresse, gilet haute visibilité, triangle si possible sans danger ; alerter les secours (112) en cas de blessé.</li>
<li>Remplir le constat sur place avec l'autre conducteur, un seul constat signé par les deux.</li>
<li>Faire un croquis clair, cocher les cases, compter les cases cochées, ne rien ajouter après signature.</li>
<li>Prévenir l'exploitation et remettre le constat à l'entreprise rapidement (l'assurance impose un délai de déclaration).</li>
</ol>
<p><strong>À retenir :</strong> le conducteur est responsable de la présence des documents à bord. Si un document manque ou est périmé, on ne part pas : on prévient l'exploitation.</p>
`,
      },
      {
        title: "2.6 – Compatibilité véhicule / attelage / chargement",
        content: `
<h3>Les masses et volumes à connaître</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Sigle</th><th>Signification</th><th>Où le trouver ?</th></tr>
<tr><td>PTAC</td><td>Poids total autorisé en charge : masse maximale du véhicule chargé (véhicule + personnes + chargement)</td><td>Certificat d'immatriculation, F.2</td></tr>
<tr><td>PV</td><td>Poids à vide : masse du véhicule sans chargement</td><td>Certificat d'immatriculation, G.1</td></tr>
<tr><td>CU</td><td>Charge utile : ce que l'on peut charger. <strong>CU = PTAC − PV</strong></td><td>Calcul (ou plaque du constructeur)</td></tr>
<tr><td>PTRA</td><td>Poids total roulant autorisé : masse maximale de l'ensemble véhicule + remorque, chargés</td><td>Certificat d'immatriculation, F.3</td></tr>
<tr><td>Masse remorquable</td><td>Masse maximale de la remorque que le véhicule peut tracter</td><td>O.1 (freinée), O.2 (non freinée)</td></tr>
<tr><td>Volume utile</td><td>Volume disponible dans la caisse, en m³</td><td>Fiche du véhicule (ex. 20 m³)</td></tr>
</table>
<p><strong>Attention :</strong> en pratique, la charge utile disponible pour les biens du client est inférieure à PTAC − PV, car il faut retirer la masse des <strong>personnes à bord</strong> et du <strong>matériel</strong> embarqué (couvertures, diables, sangles, cartons vides).</p>
<h4>Deux limites à respecter en même temps</h4>
<p>Un chargement doit respecter <strong>le volume utile ET la charge utile</strong>. Un fourgon de 20 m³ peut être « plein » en volume avec des matelas et des canapés, mais aussi être en <strong>surcharge</strong> bien avant d'être plein avec des livres, de l'électroménager et des meubles massifs. La surcharge allonge les distances de freinage, use les pneus, déstabilise le véhicule et expose à une amende et à l'immobilisation. C'est un risque fréquent avec les VUL.</p>
<h3>Les permis et l'attelage</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Catégorie</th><th>Ce qu'elle permet de conduire</th></tr>
<tr><td>B</td><td>Véhicule de PTAC ≤ 3 500 kg, attelé d'une remorque de PTAC ≤ 750 kg, ou d'une remorque de plus de 750 kg si la somme des PTAC (véhicule + remorque) ne dépasse pas 3 500 kg</td></tr>
<tr><td>B avec mention B96</td><td>Après une formation de 7 heures : ensemble véhicule + remorque (remorque de plus de 750 kg) dont la somme des PTAC est comprise entre 3 500 kg et 4 250 kg</td></tr>
<tr><td>BE</td><td>Au-delà : véhicule de catégorie B attelé d'une remorque plus lourde (dans la limite fixée pour la catégorie BE, à vérifier sur le site de la Sécurité routière)</td></tr>
</table>
<h4>Méthode : vérifier un attelage en 4 questions</h4>
<ol>
<li><strong>Le permis</strong> du conducteur couvre-t-il l'ensemble (B, B96 ou BE) ?</li>
<li><strong>La masse remorquable</strong> du véhicule (O.1 ou O.2) est-elle supérieure ou égale au PTAC de la remorque ?</li>
<li><strong>Le PTRA</strong> (F.3) est-il supérieur ou égal à la masse de l'ensemble chargé ?</li>
<li><strong>L'attelage</strong> est-il en bon état : boule et crochet, verrouillage, câble de sécurité, prise électrique et feux, pneus, roue jockey relevée, bâche fermée ?</li>
</ol>
<h4>Exemples avec la flotte MÉRIDIA (données fictives)</h4>
<p>Fourgon 20 m³ : PTAC 3 500 kg, PV 2 350 kg, PTRA 5 500 kg, O.1 2 000 kg, O.2 750 kg. Remorque bâchée : PTAC 750 kg, PV 220 kg. Monte-meubles sur remorque : PTAC 1 300 kg.</p>
<ul>
<li><strong>Fourgon 20 m³ + remorque bâchée :</strong> remorque de PTAC 750 kg → permis <strong>B suffisant</strong>. O.2 = 750 kg ≥ 750 kg : conforme. Ensemble au maximum 3 500 + 750 = 4 250 kg ≤ PTRA 5 500 kg : conforme.</li>
<li><strong>Fourgon 20 m³ + monte-meubles :</strong> remorque de plus de 750 kg et somme des PTAC = 3 500 + 1 300 = 4 800 kg, supérieure à 4 250 kg → permis <strong>BE obligatoire</strong> (le B96 ne suffit pas). Remorque freinée : O.1 = 2 000 kg ≥ 1 300 kg ; ensemble 4 800 kg ≤ PTRA 5 500 kg : conforme.</li>
</ul>
<h4>Le monte-meubles</h4>
<p>Le monte-meubles est un élévateur à plateau qui permet de faire passer les meubles par une fenêtre ou un balcon. Son utilisation demande : un emplacement de stationnement stable et suffisant (souvent une autorisation de voirie), un balisage de la zone au sol, la vérification de l'absence de lignes électriques, le respect de la notice du constructeur (charge maximale, calage, stabilisateurs, vent) et une personne formée à son utilisation. Personne ne stationne sous la charge.</p>
`,
      },
      {
        title: "2.7 – Préparer le conditionnement, le démontage, la manutention et le portage",
        content: `
<h3>Préparer le conditionnement</h3>
<p>Le conditionnement protège les biens pendant la manutention et le transport. On le prépare selon l'inventaire et la formule.</p>
<ul>
<li><strong>Cartons standard</strong> pour les objets courants ; <strong>petits cartons</strong> pour les objets lourds (livres, vaisselle en pile) ; <strong>cartons spécifiques</strong> : penderie, barrel (vaisselle), écrans, tableaux.</li>
<li><strong>Calage</strong> : papier kraft ou papier de soie, papier bulle, cartons séparateurs.</li>
<li><strong>Protection du mobilier</strong> : couvertures de déménagement, housses (matelas, canapé), film étirable, protections d'angles.</li>
<li><strong>Protection des lieux</strong> : protections de sols, de rampes, de portes et de cabine d'ascenseur.</li>
<li><strong>Identification</strong> : étiquettes et marqueurs (pièce de destination, « fragile », « haut / bas », numéro d'inventaire).</li>
</ul>
<p><strong>Règle d'or :</strong> plus l'objet est lourd, plus le carton est petit. Un carton ne doit pas dépasser une masse raisonnablement portable par une personne ; on indique « lourd » si besoin.</p>
<h3>Préparer le démontage et le remontage</h3>
<ol>
<li>Repérer à l'inventaire les meubles à démonter (lits, armoires, tables, bureaux, étagères).</li>
<li>Prévoir l'outillage : tournevis plats et cruciformes, embouts, clés Allen, clés plates, visseuse-dévisseuse chargée, maillet, cutter.</li>
<li>Prévoir des sachets refermables et du ruban adhésif pour la visserie, et des étiquettes.</li>
<li>Méthode sur place : photographier le meuble monté, numéroter les pièces, mettre la visserie dans un sachet fixé au meuble, protéger les éléments (vitres, miroirs) séparément.</li>
<li>Au remontage : suivre l'ordre inverse, vérifier la stabilité, fixer au mur si le meuble l'était (avec l'accord du client).</li>
</ol>
<h3>Préparer la manutention et le portage</h3>
<p>Le Code du travail impose à l'employeur d'appliquer les principes généraux de prévention (article L4121-2) : éviter les risques, les évaluer, les combattre à la source, adapter le travail à l'homme, privilégier la protection collective… Pour le portage, cela signifie d'abord <strong>utiliser des aides mécaniques</strong> et organiser le travail pour réduire les charges portées. L'article R4541-9 fixe des limites : un homme ne peut porter de façon habituelle plus de 55 kg sans aide mécanique, sauf s'il a été reconnu apte par le médecin du travail, et jamais plus de 105 kg ; une femme ne peut porter plus de 25 kg ni transporter à la brouette plus de 40 kg, brouette comprise. Ce sont des maximums, pas des objectifs.</p>
<h4>Liste de matériel de manutention à préparer</h4>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Matériel</th><th>Utilisation</th></tr>
<tr><td>Diable (de préférence monte-escalier pour les étages)</td><td>Cartons empilés, électroménager</td></tr>
<tr><td>Plateaux / rouleurs à roulettes</td><td>Déplacer meubles lourds sur sol plat</td></tr>
<tr><td>Sangles de portage (bretelles)</td><td>Porter à deux un objet lourd en gardant le dos droit</td></tr>
<tr><td>Couvertures et housses</td><td>Protéger le mobilier pendant le portage</td></tr>
<tr><td>Sangles à cliquet, barres de calage, filets</td><td>Arrimer le chargement dans le fourgon</td></tr>
<tr><td>Monte-meubles (si prévu)</td><td>Éviter le portage dans un escalier étroit ou très haut</td></tr>
<tr><td>EPI</td><td>Chaussures de sécurité, gants, gilet haute visibilité</td></tr>
</table>
<h4>RSE : préparer « vert »</h4>
<p>Privilégier les cartons et housses réutilisables, emporter des sacs pour trier les déchets d'emballage, prévoir avec le client le devenir des meubles dont il ne veut plus (réemploi, don, filière de collecte) plutôt que la benne.</p>
`,
      },
      {
        title: "2.8 – Fiche méthode : calculs de volume et de charge utile",
        content: `
<h3>Méthode en 5 étapes</h3>
<ol>
<li><strong>Volume à transporter</strong> : additionner les volumes de l'inventaire (liste de cubage + cartons).</li>
<li><strong>Volume disponible</strong> : additionner les volumes utiles des véhicules ; garder une marge (calage, objets imprévus).</li>
<li><strong>Masse à transporter</strong> : utiliser l'estimation de la fiche de visite ; isoler les objets lourds.</li>
<li><strong>Charge utile disponible</strong> : CU = PTAC − PV, puis retirer les personnes et le matériel à bord.</li>
<li><strong>Conclure et répartir</strong> : vérifier volume ET masse pour chaque véhicule ; mettre les objets lourds là où il reste le plus de charge utile.</li>
</ol>
<h4>Exercice 1 – Volume de cartons</h4>
<p>Un client a 40 cartons standard de 0,06 m³ et 15 cartons « livres » de 0,04 m³. Volume total ?</p>
<p><em>Corrigé :</em> 40 × 0,06 = 2,4 m³ ; 15 × 0,04 = 0,6 m³ ; total = <strong>3,0 m³</strong>.</p>
<h4>Exercice 2 – Charge utile réelle</h4>
<p>Fourgon 20 m³ : PTAC 3 500 kg, PV 2 350 kg. À bord : 2 personnes (environ 80 kg chacune) et 60 kg de matériel. Quelle masse de biens peut-on charger ?</p>
<p><em>Corrigé :</em> CU = 3 500 − 2 350 = 1 150 kg. Disponible = 1 150 − 160 − 60 = <strong>930 kg</strong>.</p>
<h4>Exercice 3 – Volume ou masse ?</h4>
<p>On veut charger 18 m³ de biens estimés à 1 250 kg dans ce fourgon. Possible ?</p>
<p><em>Corrigé :</em> volume 18 m³ ≤ 20 m³ : oui. Masse 1 250 kg &gt; 930 kg : <strong>non</strong>, surcharge de 320 kg. Il faut un second véhicule ou une autre répartition. Le volume seul ne suffit pas à conclure.</p>
<h4>Exercice 4 – Taux de remplissage</h4>
<p>On charge 16 m³ dans un fourgon de 20 m³. Taux de remplissage ?</p>
<p><em>Corrigé :</em> 16 ÷ 20 = 0,8 soit <strong>80 %</strong>.</p>
<h4>Exercice 5 – Permis</h4>
<p>Un conducteur titulaire du permis B avec mention B96 peut-il tracter le monte-meubles (PTAC 1 300 kg) avec un fourgon de PTAC 3 500 kg ?</p>
<p><em>Corrigé :</em> 3 500 + 1 300 = 4 800 kg &gt; 4 250 kg : <strong>non</strong>, il faut le permis BE.</p>
<p><strong>Conseil :</strong> présentez toujours vos calculs avec l'opération, l'unité et une phrase de conclusion. À l'examen, la démarche compte autant que le résultat.</p>
`,
      },
      {
        title: "2.9 – Quiz du chapitre",
        content: `
<p><strong>1. Qui réalise en général la visite technique chez le client ?</strong><br>A. Le magasinier<br>B. Le visiteur-métreur<br>C. Le conducteur<br>D. Le médiateur</p>
<p><strong>2. Dans quelle formule le déménageur emballe-t-il et déballe-t-il tout ?</strong><br>A. Économique<br>B. Standard<br>C. Luxe<br>D. Aucune</p>
<p><strong>3. Quel document constate la prise en charge des biens au chargement et leur remise à la livraison ?</strong><br>A. La lettre de voiture<br>B. Le devis<br>C. Le constat amiable<br>D. Le livret d'apprentissage</p>
<p><strong>4. À quoi sert la déclaration de valeur ?</strong><br>A. À calculer le volume<br>B. À choisir l'itinéraire<br>C. À fixer l'heure d'arrivée<br>D. À servir de base à l'indemnisation en cas de dommage</p>
<p><strong>5. Comment calcule-t-on la charge utile ?</strong><br>A. PTRA − PTAC<br>B. PTAC + PV<br>C. PTAC − PV<br>D. Volume × 100</p>
<p><strong>6. Quelle rubrique du certificat d'immatriculation indique le PTRA ?</strong><br>A. F.3<br>B. F.2<br>C. G.1<br>D. J.1</p>
<p><strong>7. Avec le permis B, on peut tracter derrière un fourgon de PTAC 3 500 kg :</strong><br>A. Toute remorque<br>B. Une remorque de PTAC 1 000 kg<br>C. Aucune remorque<br>D. Une remorque de PTAC 750 kg au maximum</p>
<p><strong>8. Quelle est la durée de la formation pour la mention B96 ?</strong><br>A. 7 heures<br>B. 2 heures<br>C. 20 heures<br>D. 35 heures</p>
<p><strong>9. Un fourgon a encore 2 m³ de libre mais seulement 40 kg de charge utile disponible. On veut ajouter un lave-linge de 70 kg (0,5 m³) :</strong><br>A. On le charge, il y a de la place<br>B. On le charge couché<br>C. On ne le charge pas dans ce fourgon : surcharge<br>D. On retire une couverture</p>
<p><strong>10. Le jour J, les conditions d'accès sont très différentes du devis. Que fait le chef d'équipe ?</strong><br>A. Il annule seul la prestation<br>B. Il prévient l'exploitation avant de commencer<br>C. Il demande un paiement en espèces au client<br>D. Il commence sans rien dire</p>
<h3>Corrigé expliqué</h3>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Q</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Le visiteur-métreur (chargé de clientèle) fait l'inventaire, estime le volume et relève les accès.</td></tr>
<tr><td>2</td><td>C</td><td>En formule luxe, l'entreprise emballe et déballe tout ; en économique, c'est le client.</td></tr>
<tr><td>3</td><td>A</td><td>La lettre de voiture est signée au chargement et à la livraison ; le client y note ses réserves.</td></tr>
<tr><td>4</td><td>D</td><td>La valeur déclarée sert de base à l'indemnisation, dans les limites du contrat.</td></tr>
<tr><td>5</td><td>C</td><td>CU = PTAC − PV ; on retire ensuite les personnes et le matériel à bord.</td></tr>
<tr><td>6</td><td>A</td><td>F.3 = PTRA ; F.2 = PTAC ; G.1 = poids à vide ; J.1 = genre.</td></tr>
<tr><td>7</td><td>D</td><td>Avec un véhicule déjà à 3 500 kg, seule une remorque de PTAC ≤ 750 kg est possible en B.</td></tr>
<tr><td>8</td><td>A</td><td>La mention B96 s'obtient après une formation de 7 heures.</td></tr>
<tr><td>9</td><td>C</td><td>Le volume est suffisant mais la masse dépasse la charge utile restante : il faut le mettre dans un autre véhicule.</td></tr>
<tr><td>10</td><td>B</td><td>Toute modification des conditions se règle avec l'exploitation, qui voit avec le client.</td></tr>
</table>
`,
      },
      {
        title: "2.10 – Cas pratique corrigé : préparer la mission DURAND, Lyon 3e → Annecy",
        content: `
<h3>Énoncé</h3>
<p>Laura MOREL confie à Julien FAVRE et à son apprenti(e) la préparation du déménagement de la famille DURAND (clients fictifs). Extrait de la fiche de visite de Karim BENSALAH :</p>
<ul>
<li>Départ : appartement T4, Lyon 3e, 2e étage avec ascenseur (4 personnes maximum), stationnement réservé par autorisation demandée par MÉRIDIA.</li>
<li>Arrivée : maison à Annecy, accès de plain-pied, cour pour les véhicules.</li>
<li>Distance : environ 140 km (à confirmer avec l'outil d'itinéraire).</li>
<li>Formule standard ; volume estimé <strong>26 m³</strong> ; masse estimée <strong>2 000 kg</strong>, dont objets lourds : réfrigérateur 80 kg, lave-linge 70 kg, lave-vaisselle 50 kg, buffet en chêne 120 kg, 25 cartons de livres à 15 kg.</li>
<li>Déclaration de valeur : un tableau et une pendule listés comme objets de valeur.</li>
<li>Équipe : Julien (permis B et BE), Mehdi (permis B), l'apprenti(e) (pas de permis).</li>
</ul>
<p>Véhicules disponibles (données fictives) : fourgon 20 m³ (PTAC 3 500 kg, PV 2 350 kg) ; fourgon 12 m³ (PTAC 3 500 kg, PV 2 150 kg) ; remorque bâchée (PTAC 750 kg, PV 220 kg, volume 6 m³). Prévoir 80 kg par personne et 60 kg de matériel dans le fourgon 20 m³.</p>
<p><strong>Questions :</strong></p>
<ol>
<li>Calculez la masse des objets lourds.</li>
<li>Solution A : fourgon 20 m³ + remorque bâchée. Est-elle possible ? (volume et masse)</li>
<li>Solution B : fourgon 20 m³ + fourgon 12 m³. Vérifiez volume, masse et conducteurs, avec 2 personnes dans le 20 m³ et 1 dans le 12 m³.</li>
<li>Proposez une répartition du chargement entre les deux fourgons.</li>
<li>Listez les documents à vérifier avant le départ.</li>
<li>Listez le matériel à préparer.</li>
<li>Quels points de l'itinéraire faut-il vérifier ?</li>
</ol>
<h3>Corrigé</h3>
<p><strong>1. Objets lourds :</strong> 80 + 70 + 50 + 120 + (25 × 15 = 375) = <strong>695 kg</strong>, soit plus du tiers de la masse totale.</p>
<p><strong>2. Solution A :</strong> volume 20 + 6 = 26 m³ : juste égal au besoin, aucune marge, à écarter par prudence. Masse : fourgon 1 150 − 160 − 60 = 930 kg ; remorque 750 − 220 = 530 kg ; total 1 460 kg &lt; 2 000 kg. <strong>Solution impossible</strong> (surcharge de 540 kg).</p>
<p><strong>3. Solution B :</strong></p>
<table border="1" cellpadding="6" cellspacing="0">
<tr><th>Véhicule</th><th>CU</th><th>Personnes / matériel</th><th>Disponible</th><th>Volume</th></tr>
<tr><td>Fourgon 20 m³</td><td>3 500 − 2 350 = 1 150 kg</td><td>160 + 60 = 220 kg</td><td>930 kg</td><td>20 m³</td></tr>
<tr><td>Fourgon 12 m³</td><td>3 500 − 2 150 = 1 350 kg</td><td>80 kg</td><td>1 270 kg</td><td>12 m³</td></tr>
<tr><td><strong>Total</strong></td><td></td><td></td><td><strong>2 200 kg ≥ 2 000 kg</strong></td><td><strong>32 m³ ≥ 26 m³</strong></td></tr>
</table>
<p>La solution B est <strong>possible</strong>, avec une marge de 200 kg et 6 m³. Conducteurs : deux fourgons de PTAC 3 500 kg sans remorque → permis B suffisant ; Julien et Mehdi conduisent ; l'apprenti(e) est passager(ère) dans le 20 m³ avec Julien.</p>
<p><strong>4. Répartition :</strong> une répartition proportionnelle au volume ne convient pas (16 m³ à environ 77 kg/m³ ≈ 1 230 kg &gt; 930 kg). On répartit donc selon la masse : dans le <strong>12 m³</strong>, les objets lourds (695 kg) et des cartons denses, environ 10 m³ pour 1 100 kg au maximum (≤ 1 270 kg) ; dans le <strong>20 m³</strong>, les objets volumineux et légers (canapé, matelas, sommiers, chaises, cartons de linge), environ 16 m³ pour 900 kg au maximum (≤ 930 kg). Dans chaque fourgon, les charges lourdes sont placées au plancher, contre la cloison avant, réparties entre la gauche et la droite, puis arrimées. Le tableau et la pendule (objets de valeur) sont emballés spécialement, chargés en dernier dans le 20 m³ et contrôlés en premier à la livraison.</p>
<p><strong>5. Documents :</strong> permis de Julien et de Mehdi (catégorie B valide) ; pour chaque fourgon : certificat d'immatriculation, attestation d'assurance, contrôle technique à jour, constat amiable vierge, vignette Crit'Air ; ordre de mission, lettre de voiture, déclaration de valeur, copie de l'autorisation de stationnement à Lyon 3e.</p>
<p><strong>6. Matériel :</strong> couvertures et housses (matelas, canapé), film étirable, protections de sols et de cabine d'ascenseur ; cartons barrel et papier pour la vaisselle (formule standard : emballage des objets fragiles par l'entreprise), carton spécial pour le tableau ; caisse à outils, visseuse, sachets pour la visserie, étiquettes ; diables, plateaux, sangles de portage ; sangles à cliquet et barres de calage pour l'arrimage ; EPI ; sacs de tri pour les déchets d'emballage.</p>
<p><strong>7. Itinéraire :</strong> trajet d'environ 140 km, en grande partie par autoroute : vérifier la durée prévue, les péages, les travaux, la météo (en hiver, équipements obligatoires dans certaines zones de montagne selon la période) ; prévoir une pause ; Lyon 3e se trouve dans la ZFE de la Métropole de Lyon : vérifier que la vignette Crit'Air des deux fourgons permet d'y circuler selon les règles en vigueur sur le site de la Métropole ; vérifier aussi les éventuelles restrictions locales à Annecy. Les deux conducteurs conviennent d'un point de regroupement et d'un mode de contact sans téléphone tenu en main.</p>
`,
      },
    ],
  },
];
