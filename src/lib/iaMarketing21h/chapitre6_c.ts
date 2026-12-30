import type { CourseChapter } from "../courseContent";

/** Support RS7439 IA & marketing de contenus – 21 h : sections 6.8 à 6.11. */
export const SECTIONS_6_C: CourseChapter["sections"] = [
  {
    title: "6.8 – Préparer la certification RS7439",
    content: `<h3>La certification en bref</h3>
<p>La certification « Développer son activité professionnelle avec l'intelligence artificielle dans son marketing de contenus » est enregistrée au Répertoire spécifique sous le code <strong>RS7439</strong> (enregistrement du 18/12/2025, échéance le 18/12/2027). Le certificateur est <strong>ONLINE SALES SUCCESS</strong>. Elle atteste les six compétences C1 à C6 travaillées dans les six modules. Prérequis à la validation : <strong>avoir suivi le parcours de formation dans sa globalité</strong>.</p>
<h3>Deux modalités, toutes deux à distance</h3>
<h4>1. L'étude de cas en distanciel</h4>
<p>Vous traitez par écrit le cas d'une entreprise fictive. La durée et les conditions exactes figurent dans la convocation du certificateur. Pour vous entraîner, organisez votre production en cinq phases qui reprennent le fil de la formation :</p>
<ol>
<li>Analyse de l'environnement : outil d'analyse stratégique (SWOT, PESTEL…) produit avec une IA choisie et justifiée, concurrents, persona, choix du réseau social, objectifs.</li>
<li>Production avec l'IA de contenus inclusifs (texte, visuel, vidéo) dans le respect du cadre légal.</li>
<li>Animation : interactivité générée avec l'IA, calendrier éditorial, recyclage des contenus.</li>
<li>Réponses aux commentaires assistées par une IA, avec incitation à l'action.</li>
<li>Tableau de bord et outil de veille marketing.</li>
</ol>
<h4>2. La soutenance orale en distanciel</h4>
<p>Vous présentez votre étude de cas dans le temps indiqué par le certificateur, argumentez vos choix et répondez aux questions. Thèmes de questions probables : argumentation des choix, inclusivité des contenus, récupération des coordonnées des prospects, RGPD et AI Act, codes algorithmiques du réseau choisi, indicateurs de performance, possibilités de contenus marketing, droit d'auteur.</p>
<p><strong>Important</strong> : la durée exacte, le déroulé, la grille d'évaluation et les conditions de réussite sont fixés et <strong>communiqués par le certificateur</strong> dans votre convocation. Ce support ne remplace pas ce document officiel et n'en reproduit aucun barème.</p>
<h3>Le jury</h3>
<ul>
<li>Un <strong>représentant du certificateur</strong> (membre interne) ;</li>
<li>un <strong>professionnel externe</strong> : professionnel de la vente ayant l'expérience de l'IA, ou professionnel de l'IA ayant une expérience commerciale.</li>
</ul>
<p>Attendez-vous à des questions concrètes (« par quel formulaire ? ») et techniques (« pourquoi cet outil d'IA ? »).</p>
<h3>Ce qui est attendu, compétence par compétence</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Compétence</th><th>Ce que vous devez montrer</th></tr>
<tr><td>C1 – Analyser l'environnement</td><td>IA choisie et justifiée ; outil d'analyse stratégique mobilisé ; concurrents et besoins identifiés ; positionnement ajusté ; persona complet ; réseau adapté à la cible ; objectifs</td></tr>
<tr><td>C2 – Produire des contenus</td><td>Prompts structurés (audience, intention, limites, format, contexte, exemples, données) ; texte original ; visuel cohérent avec l'identité ; vidéo engageante ; contenus inclusifs et adaptés aux algorithmes</td></tr>
<tr><td>C3 – Conformité et éthique</td><td>Droit d'auteur et droit à l'image ; RGPD ; AI Act et transparence ; cadre hors Union européenne identifié ; enjeux écologiques</td></tr>
<tr><td>C4 – Animer la communauté</td><td>Ligne éditoriale cohérente ; calendrier adapté au persona ; IA paramétrée pour l'interactivité ; fonctions des contenus distinguées ; recyclage structuré</td></tr>
<tr><td>C5 – Acquérir des prospects</td><td>IA conversationnelle configurée pour répondre avec des CTA, sous relecture humaine ; au moins deux outils de conversion ; collecte conforme au RGPD ; tunnel de conversion</td></tr>
<tr><td>C6 – Piloter et veiller</td><td>KPI reliés à la stratégie ; tableau de bord automatisé ; analyse avec l'IA et contrôle des chiffres ; contenus performants et à ajuster identifiés ; veille outillée ; ajustements cohérents avec les données</td></tr>
</table>
<h3>Conseils de préparation</h3>
<h4>Avant</h4>
<ul>
<li>Rassemblez vos productions des six modules et résumez-les sur une <strong>fiche d'une page</strong> (choix et justification de chacun).</li>
<li>Préparez des <strong>prompts types</strong> que vous savez adapter rapidement : analyse SWOT, persona, publication, calendrier, réponse aux commentaires, synthèse du tableau de bord, synthèse de veille.</li>
<li>Rédigez des réponses courtes aux questions probables du jury.</li>
<li>Testez connexion, caméra, micro et partage d'écran ; prévoyez un lieu calme et une pièce d'identité.</li>
</ul>
<h4>Pendant l'étude de cas</h4>
<ul>
<li>Lisez tout le cas, puis répartissez votre temps entre les phases en gardant quelques minutes pour relire.</li>
<li>Écrivez vos prompts en entier et justifiez chaque choix en une ou deux phrases.</li>
<li>Indiquez ce que vous vérifiez dans les sorties de l'IA : exactitude, droits, inclusivité, conformité.</li>
</ul>
<h4>Pendant la soutenance</h4>
<ul>
<li>Suivez l'ordre des cinq phases ; sachez présenter votre tunnel et votre tableau de bord en une minute chacun.</li>
<li>Face à une question difficile : reformulez, répondez, puis reliez la réponse à un choix de votre cas.</li>
<li>Si vous ne savez pas, dites comment vous le vérifieriez (source officielle, test) plutôt que d'improviser.</li>
</ul>`,
  },
  {
    title: "6.9 – Quiz corrigé du chapitre",
    content: `<p>Dix questions, une seule bonne réponse par question. Répondez sans regarder le cours, puis comparez avec la correction.</p>
<h4>Question 1</h4>
<p>Qu'est-ce qu'un indicateur de vanité ?</p>
<p>A. Un indicateur relié au chiffre d'affaires<br>B. Un chiffre flatteur sans lien direct avec l'objectif<br>C. Le taux de conversion<br>D. Le coût par prospect</p>
<h4>Question 2</h4>
<p>Une publication touche 2 000 personnes et obtient 120 interactions. Son taux d'engagement calculé sur la portée est de :</p>
<p>A. 1,2 %<br>B. 6 %<br>C. 12 %<br>D. 16,7 %</p>
<h4>Question 3</h4>
<p>Pour l'objectif « signer des abonnements B2B », le KPI principal le plus pertinent est :</p>
<p>A. Le nombre de « j'aime » sur Instagram<br>B. Les impressions de la page Facebook<br>C. Le nombre de rendez-vous B2B obtenus puis de contrats signés<br>D. Le nombre d'abonnés total</p>
<h4>Question 4</h4>
<p>À quoi servent les paramètres UTM ?</p>
<p>A. À identifier nominativement chaque visiteur<br>B. À indiquer la source, le support et la campagne d'un lien pour l'outil d'analyse du site<br>C. À contourner le bandeau de cookies<br>D. À améliorer la portée d'une publication</p>
<h4>Question 5</h4>
<p>Un outil de mesure d'audience peut être exempté de consentement s'il :</p>
<p>A. est gratuit<br>B. respecte les conditions fixées par la CNIL (finalité limitée, statistiques anonymes, durées limitées, pas de transmission à des tiers)<br>C. est hébergé hors de l'Union européenne<br>D. est installé par un prestataire</p>
<h4>Question 6</h4>
<p>L'IA annonce un taux d'engagement de 9,8 % ; votre tableau indique 147 interactions pour 1 860 de portée. Que faites-vous ?</p>
<p>A. Vous retenez 9,8 %<br>B. Vous recalculez (7,9 %), corrigez et faites refaire l'analyse sur vos propres taux<br>C. Vous supprimez la publication<br>D. Vous demandez à l'IA si elle est sûre et la croyez</p>
<h4>Question 7</h4>
<p>Quelle est la règle fondamentale d'un test A/B ?</p>
<p>A. Changer le plus de variables possible<br>B. Ne changer qu'une seule variable et fixer le critère de décision avant<br>C. Tester une seule journée<br>D. Garder systématiquement la version B</p>
<h4>Question 8</h4>
<p>Dans le cycle PDCA, l'étape « Vérifier » consiste à :</p>
<p>A. Rédiger l'hypothèse<br>B. Publier les contenus<br>C. Mesurer les résultats avec les KPI et les comparer à la référence<br>D. Abandonner l'action</p>
<h4>Question 9</h4>
<p>Quelle pratique de veille concurrentielle est correcte ?</p>
<p>A. Republier la vidéo d'un concurrent qui a bien fonctionné<br>B. Observer formats, offres et questions des clients, puis créer des contenus originaux<br>C. Copier les textes en changeant quelques mots<br>D. Utiliser les photos du concurrent sans autorisation</p>
<h4>Question 10</h4>
<p>Qui compose le jury de la certification RS7439 ?</p>
<p>A. Le formateur seul<br>B. Deux stagiaires du groupe<br>C. Un représentant du certificateur et un professionnel externe de la vente avec expérience de l'IA, ou de l'IA avec expérience commerciale<br>D. Un agent de la CNIL</p>
<h3>Corrections</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Un indicateur de vanité flatte mais n'informe pas sur l'objectif (abonnés achetés, « j'aime » sans suite).</td></tr>
<tr><td>2</td><td>B</td><td>120 / 2 000 × 100 = 6 %. Notez la méthode : sur les impressions, le taux serait plus faible.</td></tr>
<tr><td>3</td><td>C</td><td>Le KPI principal mesure l'objectif lui-même ; les autres chiffres sont au mieux secondaires.</td></tr>
<tr><td>4</td><td>B</td><td>Les UTM décrivent le lien, pas la personne ; ils ne contiennent aucune donnée personnelle et ne dispensent pas des règles sur les traceurs.</td></tr>
<tr><td>5</td><td>B</td><td>Conditions issues des lignes directrices et de la recommandation de la CNIL du 17 septembre 2020 (article 82 de la loi Informatique et Libertés).</td></tr>
<tr><td>6</td><td>B</td><td>147 / 1 860 × 100 = 7,9 %. L'IA peut se tromper dans un calcul : on recalcule toujours et on lui fait interpréter des taux calculés au tableur.</td></tr>
<tr><td>7</td><td>B</td><td>Avec deux variables changées, on ne sait plus laquelle explique l'écart ; un critère fixé après coup biaise la décision.</td></tr>
<tr><td>8</td><td>C</td><td>Planifier, Réaliser, Vérifier (mesurer et comparer), Agir (généraliser ou abandonner).</td></tr>
<tr><td>9</td><td>B</td><td>Copier porte atteinte au droit d'auteur et peut relever de la concurrence déloyale ou parasitaire.</td></tr>
<tr><td>10</td><td>C</td><td>Composition prévue par la fiche RS7439 : un membre interne et un membre externe.</td></tr>
</table>
<p><strong>Barème indicatif du quiz</strong> : 9 ou 10 bonnes réponses, acquis ; 7 ou 8, à consolider ; 6 ou moins, reprendre les sections 6.1 à 6.6 avant la certification.</p>`,
  },
  {
    title: "6.10 – Cas pratique corrigé : étude de cas blanche Vélos Brindille",
    content: `<h3>Énoncé</h3>
<p><em>Personnes et chiffres fictifs.</em> Vélos Brindille (Montreuil) a appliqué pendant deux mois la stratégie construite pendant la formation. Karim BENALI vous transmet ses chiffres d'avril (Instagram et LinkedIn) :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Contenu</th><th>Portée</th><th>Interactions</th><th>Clics</th><th>Conversions</th><th>Temps de production</th></tr>
<tr><td>Vidéo courte « crevaison réparée en 60 secondes » (Instagram)</td><td>4 000</td><td>320</td><td>80</td><td>6 réservations</td><td>2 h</td></tr>
<tr><td>Carrousel « 5 signes que votre vélo a besoin d'une révision » (Instagram)</td><td>2 500</td><td>150</td><td>100</td><td>12 réservations</td><td>1 h</td></tr>
<tr><td>Photo d'un vélo d'occasion en vente (Instagram)</td><td>1 200</td><td>36</td><td>6</td><td>0</td><td>15 min</td></tr>
<tr><td>Post LinkedIn de Karim « Le vélo de fonction, combien ça coûte à une PME ? »</td><td>3 000</td><td>90</td><td>45</td><td>5 téléchargements du guide, 1 rendez-vous B2B</td><td>1 h 30</td></tr>
</table>
<p>Karim veut savoir quoi faire en mai. Il a demandé une analyse à un assistant d'IA, qui affirme : « La vidéo est votre meilleur contenu, avec 12 % d'engagement : produisez uniquement des vidéos. »</p>
<h3>Consignes</h3>
<ol>
<li>Calculez le taux d'engagement (sur la portée) et le taux de conversion des clics de chaque contenu.</li>
<li>Contrôlez l'affirmation de l'IA.</li>
<li>Classez les contenus : performants, à ajuster, utiles sans objectif de conversion.</li>
<li>Proposez cinq KPI pour le tableau de bord de mai et l'outil qui l'alimente.</li>
<li>Rédigez un test A/B pour mai selon le cycle PDCA.</li>
<li>Proposez un dispositif de veille hebdomadaire (sources, outils, organisation).</li>
<li>Préparez la réponse de Karim à la question du jury : « Comment récupérez-vous les coordonnées de vos prospects B2B, et dans quel cadre légal ? »</li>
</ol>
<h3>Corrigé détaillé</h3>
<h4>1. Calculs</h4>
<ul>
<li>Vidéo : 320 / 4 000 = <strong>8 %</strong> d'engagement ; 6 / 80 = <strong>7,5 %</strong> de conversion des clics.</li>
<li>Carrousel : 150 / 2 500 = <strong>6 %</strong> ; 12 / 100 = <strong>12 %</strong>.</li>
<li>Photo : 36 / 1 200 = <strong>3 %</strong> ; 0 / 6 = <strong>0 %</strong>.</li>
<li>LinkedIn : 90 / 3 000 = <strong>3 %</strong> ; 5 / 45 = <strong>11,1 %</strong> de téléchargements, et 1 rendez-vous.</li>
</ul>
<h4>2. Contrôle de l'IA</h4>
<p>Deux erreurs. <strong>Le calcul</strong> : l'engagement de la vidéo est de 8 %, pas de 12 % (le chiffre 12 correspond aux réservations du carrousel). <strong>Le raisonnement</strong> : l'objectif est la réservation, pas l'engagement ; le carrousel apporte deux fois plus de réservations pour deux fois moins de temps. La recommandation « uniquement des vidéos » n'est pas justifiée, et un seul mois de données ne permet pas une conclusion aussi tranchée.</p>
<h4>3. Classement</h4>
<ul>
<li><strong>Performants</strong> : le carrousel (KPI principal le plus élevé, meilleur rendement en temps) ; le post LinkedIn (seul contenu qui produit un rendez-vous B2B).</li>
<li><strong>À ajuster</strong> : la vidéo (forte visibilité, conversion moyenne) : tester un CTA plus direct en fin de vidéo et dans la légende.</li>
<li><strong>Utile sans objectif de conversion forte</strong> : la photo du vélo en vente, rapide à produire ; à améliorer (prix, état, CTA « réservez un essai ») ou à regrouper en carrousel hebdomadaire.</li>
</ul>
<h4>4. Tableau de bord de mai</h4>
<p>Réservations d'entretien en ligne (KPI principal particuliers) ; clics vers la réservation par source UTM ; taux de conversion de la page ; téléchargements du guide et rendez-vous B2B (KPI principal entreprises) ; temps de production par semaine. Outil : tableur partagé, alimenté par les exports mensuels des statistiques natives, l'outil de réservation et le compteur du formulaire, sans données nominatives ; synthèse mensuelle par l'IA sur des taux calculés au tableur.</p>
<h4>5. Test A/B (PDCA)</h4>
<ul>
<li><strong>Planifier</strong> : hypothèse « une vidéo terminée par l'écran “Réservez votre révision, lien en bio” obtient plus de clics qu'une vidéo sans CTA final ». Variable : l'écran final. KPI : clics vers la réservation par vidéo. Durée : 4 semaines, 2 vidéos par version, publiées en alternance les mêmes jours. Critère fixé avant : version retenue si l'écart est net sur l'ensemble de la période.</li>
<li><strong>Réaliser</strong> : publications au calendrier, aucune publicité sur une seule version.</li>
<li><strong>Vérifier</strong> : clics et réservations par version, recalcul manuel, prise en compte de la météo et des jours fériés de mai.</li>
<li><strong>Agir</strong> : généraliser la version gagnante ou conclure « non concluant » ; noter le résultat dans l'onglet « Tests et décisions ».</li>
</ul>
<h4>6. Veille hebdomadaire</h4>
<p>Alertes sur « réparation vélo Montreuil », « forfait mobilités durables », le nom de l'atelier et de trois concurrents ; lecteur RSS avec la CNIL, la DGCCRF, les annonces officielles d'Instagram et de LinkedIn pour les professionnels, la presse locale et spécialisée vélo ; liste privée des comptes concurrents. Le vendredi, 30 minutes : tri, synthèse par l'IA avec les sources, vérification des points « à agir », une idée ajoutée au calendrier éditorial.</p>
<h4>7. Réponse au jury</h4>
<p>« Par un guide gratuit, le lead magnet “Vélo de fonction”, téléchargeable via un formulaire sur une landing page reliée à mes publications LinkedIn. Je ne demande que le nom, le courriel professionnel et l'entreprise (minimisation). La personne est informée de l'usage de ses données, de la durée de conservation et de ses droits ; l'envoi du guide repose sur sa demande et l'inscription à la lettre d'information sur une case à cocher non pré-cochée. Pour la prospection B2B par courriel, la CNIL admet l'information préalable avec droit d'opposition si le message est en rapport avec la profession de la personne ; chaque envoi comporte un lien de désinscription. Mon outil d'envoi est lié par un contrat de sous-traitance (article 28 du RGPD). Mes réponses aux commentaires préparées avec l'IA sont relues avant publication. »</p>
<h3>Barème indicatif de l'exercice (sur 20)</h3>
<p><em>Barème d'entraînement propre à ce support ; il ne préjuge pas de la grille officielle du certificateur.</em></p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Consigne</th><th>Points</th><th>Attendu minimal</th></tr>
<tr><td>1. Calculs</td><td>3</td><td>Huit taux exacts</td></tr>
<tr><td>2. Contrôle de l'IA</td><td>3</td><td>Erreur de calcul et erreur de raisonnement repérées</td></tr>
<tr><td>3. Classement</td><td>3</td><td>Classement fondé sur l'objectif et le temps</td></tr>
<tr><td>4. Tableau de bord</td><td>3</td><td>KPI reliés aux deux objectifs ; outil et alimentation précisés ; pas de données nominatives</td></tr>
<tr><td>5. Test A/B</td><td>3</td><td>Une variable, critère fixé avant, quatre étapes PDCA</td></tr>
<tr><td>6. Veille</td><td>2</td><td>Quatre domaines couverts, organisation datée, vérification des sources</td></tr>
<tr><td>7. Réponse au jury</td><td>3</td><td>Outil de conversion, minimisation, information, consentement ou opposition, désinscription</td></tr>
</table>`,
  },
  {
    title: "6.11 – Grille d'auto-évaluation du chapitre",
    content: `<p>Cochez la colonne qui correspond à votre niveau. Toute ligne « à revoir » renvoie à la section indiquée.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Je sais…</th><th>Acquis</th><th>En cours</th><th>À revoir</th></tr>
<tr><td>relier chaque objectif à un ou deux KPI dans les cinq familles (6.1)</td><td></td><td></td><td></td></tr>
<tr><td>trouver et exporter les statistiques natives de mes réseaux et de ma fiche d'établissement (6.2)</td><td></td><td></td><td></td></tr>
<tr><td>expliquer les règles de la CNIL sur la mesure d'audience et utiliser des liens UTM (6.2)</td><td></td><td></td><td></td></tr>
<tr><td>construire et tenir un tableau de bord simple, commenté, sans données nominatives (6.3)</td><td></td><td></td><td></td></tr>
<tr><td>rédiger un prompt d'analyse et contrôler les chiffres produits par l'IA (6.4)</td><td></td><td></td><td></td></tr>
<tr><td>mener un test A/B à une seule variable et documenter un cycle PDCA (6.5)</td><td></td><td></td><td></td></tr>
<tr><td>organiser une veille active de 30 minutes par semaine sur quatre domaines (6.6)</td><td></td><td></td><td></td></tr>
<tr><td>bâtir un plan d'action à 90 jours réaliste (6.7)</td><td></td><td></td><td></td></tr>
<tr><td>présenter les modalités de la certification, le jury et les attendus C1 à C6 (6.8)</td><td></td><td></td><td></td></tr>
<tr><td>répondre en deux minutes à une question du jury en reliant ma réponse à mes choix (6.8, 6.10)</td><td></td><td></td><td></td></tr>
</table>`,
  },
];
