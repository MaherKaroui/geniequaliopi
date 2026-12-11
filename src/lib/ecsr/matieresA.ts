import type { ECSRMatiereExercices } from "./types";

/**
 * TP ECSR (RNCP35329) — exercices IND 11 des matières « Construire et préparer le scénario… »,
 * « Animer une séance collective… » et « Animer une séance … véhicule léger ».
 */
export const ECSR_MATIERES_A: ECSRMatiereExercices[] = [
  // ───────────────────────────────────────────────────────────────────────────
  // 1. Construire et préparer le scénario d'une séance
  // ───────────────────────────────────────────────────────────────────────────
  {
    matiere: "Construire et préparer le scénario d'une séance individuelle ou collective de formation",
    pratiques: [
      {
        titre: "Compléter la fiche de préparation « Aborder une intersection »",
        contexte:
          "Votre tuteur vous confie une leçon individuelle de 60 minutes pour un élève fictif de 18 ans qui totalise 15 heures de conduite. Il maîtrise le maniement du véhicule en trafic faible mais hésite encore aux intersections. Un collègue a commencé la fiche de préparation ci-dessous ; vous devez la finaliser avant la leçon.",
        consignes: [
          "Rédigez l'objectif pédagogique de la séance sous une forme opérationnelle (comportement observable, conditions, critère de réussite).",
          "Indiquez les prérequis que vous vérifierez pendant l'évaluation de départ et ce que vous ferez s'ils ne sont pas acquis.",
          "Détaillez la phase d'apprentissage en circulation (35 minutes) : parcours, méthodes, progression.",
          "Décrivez le déroulement du bilan et ce que vous inscrirez dans le livret d'apprentissage.",
        ],
        visuel: "scenarioSeance",
        legendeVisuel: "Fiche de préparation de la leçon de 60 minutes « Aborder une intersection » à finaliser.",
        copie: [
          [
            "Pour cette séance avec {eleve}, j’ai écrit l’objectif suivant : à la fin de la leçon, l’élève sera capable d’aborder seul une intersection à priorité à droite en agglomération, en adaptant son allure, en recherchant les indices et en cédant le passage quand il le faut. Le critère de réussite : sur cinq intersections abordées en fin de séance, au moins quatre sont réalisées sans intervention verbale ni physique de ma part. J’ai précisé les conditions : trafic moyen, de jour, dans un quartier résidentiel connu de {ae}.",
            "J’ai formulé l’objectif en partant de ce qu’on pourra observer. En fin de séance, {eleve} doit identifier le régime de priorité de chaque intersection rencontrée, régler sa vitesse pour pouvoir s’arrêter et prendre une décision adaptée. Les conditions sont un parcours en ville avec des intersections sans signalisation, des cédez-le-passage et des stops. Je considère l’objectif atteint si l’élève réussit trois intersections consécutives sans que j’aie besoin de l’aider. J’ai évité le verbe « comprendre », trop vague, pour garder des verbes qu’on peut vérifier.",
            "Mon objectif opérationnel est le suivant : « Dans une zone résidentielle à trafic modéré, l’élève aborde les intersections en identifiant le régime de priorité, en adaptant son allure et en appliquant la règle, sans aide de l’enseignant, sur au moins 80 % des intersections du parcours final. » J’ai fait attention à mettre un comportement visible, des conditions précises et un critère chiffré. Cet objectif correspond à la compétence C2 du REMC, que {eleve} commence à travailler.",
          ],
          [
            "Pendant l’évaluation de départ de 10 minutes, je vérifie que {eleve} sait démarrer, s’arrêter et diriger le véhicule sans regarder les commandes, qu’il utilise les rétroviseurs et qu’il sait régler son allure en ralentissant. Je fais un petit parcours dans une rue calme. Si le maniement n’est pas assez sûr, je ne lâche pas l’élève aux intersections : je reprends d’abord le freinage dégressif et le contrôle de la vitesse en trafic faible, et je reporte l’objectif à la leçon suivante en le notant dans le livret.",
            "Les prérequis sont la maîtrise du volant, des pédales et du changement de rapports, l’arrêt précis à un endroit donné et les connaissances théoriques sur les règles de priorité. Je commence par deux ou trois questions orales sur la priorité à droite, le stop et le cédez-le-passage, puis je regarde la conduite sur un tronçon facile. Si {eleve} cale souvent ou freine brutalement, j’adapte : la séance devient une séance de consolidation du maniement, avec seulement quelques intersections simples à la fin.",
            "Je contrôle trois choses : le maniement (démarrage, arrêt, passage des vitesses sans à-coups), la prise d’information (regards dans les rétroviseurs) et les connaissances sur les panneaux de priorité. Pour la théorie, je montre à {eleve} des photos de carrefours sur la tablette de {ae}. Si un prérequis manque, je ne force pas : je modifie l’objectif du jour, je travaille le point faible et je l’explique clairement à l’élève pour qu’il ne le vive pas comme un échec.",
          ],
          [
            "Je choisis un parcours en trois parties. D’abord une zone résidentielle avec des intersections à priorité à droite et peu de circulation : je fais une conduite commentée, l’élève dit à voix haute ce qu’il voit et ce qu’il décide. Ensuite des intersections avec cédez-le-passage et stop. Enfin un secteur un peu plus fréquenté. Je passe du guidage complet à un guidage par questions, puis je me tais pour voir si {eleve} est autonome. À chaque arrêt, je fais une courte analyse de l’intersection précédente.",
            "Pour les 35 minutes de circulation, je commence par une démonstration commentée sur une ou deux intersections si l’élève n’a jamais vu la méthode, en m’arrêtant au bord pour expliquer. Puis {eleve} reprend le volant et je donne des consignes précises : « annonce-moi la règle avant d’arriver ». Je fais varier les situations, toujours du plus simple au plus complexe. Je garde quelques minutes à la fin pour un passage sans aide, qui me sert à vérifier le critère de réussite.",
            "J’ai prévu un itinéraire connu de {ae}, avec beaucoup d’intersections non signalées au début. La méthode principale est interrogative : avant chaque carrefour, je pose une question (« qui vient de ta droite ? », « à quelle vitesse dois-tu arriver ? »). Je réduis mes aides au fur et à mesure. Si l’élève se trompe, on s’arrête en sécurité et on reconstruit ensemble la situation avec un petit schéma. Je termine par une boucle où il conduit seul, pour évaluer l’objectif.",
          ],
          [
            "Pour le bilan, je gare le véhicule dans un endroit calme et je laisse d’abord {eleve} s’exprimer : ce qu’il a réussi, ce qui lui a semblé difficile. Ensuite je donne mon avis en commençant par les points positifs, puis un ou deux axes à travailler, pas plus. Dans le livret d’apprentissage numérique, j’indique la séance, la compétence travaillée (C2), les acquis et ce qui reste en cours, avec l’objectif de la prochaine leçon.",
            "Le bilan dure 10 minutes. Je pose trois questions à l’élève : « qu’as-tu appris ? », « où as-tu hésité ? », « que veux-tu retravailler ? ». Je compare son ressenti avec mes observations et on se met d’accord. Puis je complète le livret d’apprentissage : date, durée, objectif, niveau atteint et commentaires précis. Je montre l’écran à {eleve} pour qu’il voie sa progression. C’est aussi le moment de fixer la prochaine leçon.",
            "Je fais un bilan en deux temps. D’abord une auto-évaluation : {eleve} se situe sur l’objectif du jour avec ses propres mots. Ensuite je reprends les intersections réussies et celles où j’ai dû intervenir, en restant factuel. Dans le livret numérique, je note que l’objectif est atteint ou partiellement atteint et je mets un commentaire utile pour le collègue qui pourrait prendre la leçon suivante à {ae}. L’élève valide la lecture du livret avec moi.",
          ],
        ],
        corrige: [
          "Objectif formulé avec un verbe d'action observable, des conditions (lieu, trafic) et un critère de réussite mesurable.",
          "Prérequis cohérents : maniement du véhicule (C1), prise d'information, connaissance des règles de priorité.",
          "Remédiation prévue si un prérequis manque : adaptation de l'objectif plutôt que mise en difficulté de l'élève.",
          "Progression du simple au complexe et réduction progressive du guidage (démonstration, commentaire, questionnement, autonomie).",
          "Analyse des erreurs à l'arrêt, en sécurité, et vérification finale du critère de réussite.",
          "Bilan intégrant l'auto-évaluation de l'élève et renseignement précis du livret d'apprentissage numérique.",
        ],
      },
      {
        titre: "Positionner un élève sur le REMC et fixer l'objectif suivant",
        contexte:
          "Un élève fictif de 17 ans a suivi 14 heures de conduite dans votre auto-école. Il démarre et s'arrête sans difficulté, utilise bien les rétroviseurs en ligne droite, mais il oublie souvent de signaler ses changements de direction et hésite à l'approche des intersections. Votre tutrice vous demande de le positionner sur la grille des compétences et de préparer sa prochaine séance.",
        consignes: [
          "Positionnez l'élève sur les quatre compétences de la grille et justifiez chaque choix.",
          "Formulez l'objectif de sa prochaine séance de conduite.",
          "Choisissez les méthodes et les outils pédagogiques adaptés à cet objectif.",
          "Expliquez comment vous associez l'élève à sa propre évaluation.",
        ],
        visuel: "grilleEvaluation",
        legendeVisuel: "Grille des quatre compétences du REMC utilisée par l'auto-école pour positionner l'élève.",
        copie: [
          [
            "Je positionne {eleve} en « Acquis » sur C1 : il démarre, s’arrête et dirige le véhicule correctement en trafic faible, ce qui correspond au maniement. Pour C2, je mets « En cours » : il commence à circuler en ville mais il oublie les clignotants et hésite aux intersections. C3 et C4 sont « Non abordé », car il n’a pas encore travaillé les conditions difficiles ni la conduite autonome. Je n’ai pas coché trop vite C1 : j’ai vérifié sur deux séances que le maniement était stable.",
            "D’après mes observations, C1 est acquise, avec une réserve que je note : il faut continuer à surveiller le regard au démarrage. C2 est clairement en cours, puisque la signalisation de ses intentions et l’approche des intersections ne sont pas encore fiables. Je laisse C3 et C4 en « Non abordé ». J’ai expliqué à ma tutrice que je me base sur des faits observés en leçon et pas seulement sur le nombre d’heures, car 14 heures ne disent rien en soi.",
            "Sur la grille, je coche C1 « Acquis » parce que {eleve} sait installer son poste, démarrer, s’arrêter et manœuvrer à faible allure. C2 « En cours » : il sait suivre une route mais les changements de direction ne sont pas encore signalés et les intersections restent hésitantes. C3 « Non abordé » : pas encore de circulation dense, de nuit ou sur voie rapide. C4 « Non abordé » : la conduite autonome viendra en fin de formation.",
          ],
          [
            "Mon objectif pour la prochaine séance : « En agglomération, à trafic modéré, l’élève signale chaque changement de direction au bon moment et aborde les intersections en adaptant son allure, sans rappel de l’enseignant, sur la dernière partie du parcours. » Je préfère un objectif centré sur deux comportements liés, car le clignotant et l’approche de l’intersection se travaillent dans la même situation.",
            "Je choisis un objectif limité pour que {eleve} réussisse : à la fin de la leçon, il doit annoncer ses changements de direction avec le clignotant, après contrôle dans les rétroviseurs, à chaque intersection d’un parcours urbain simple. Le critère : aucun oubli sur les dix dernières minutes. Les intersections seront travaillées en détail à la séance d’après, pour ne pas surcharger l’élève.",
            "L’objectif est : « Être capable d’aborder une intersection en appliquant la séquence rétroviseurs, clignotant, placement, ralentissement, puis décision. » Le critère de réussite est que l’élève enchaîne cette séquence seul sur au moins quatre intersections sur cinq en fin de séance. C’est un objectif de la compétence C2, cohérent avec le positionnement que j’ai fait. Je l’ai écrit avec des verbes d’action pour pouvoir vérifier, à la fin de la leçon, si {eleve} l’a vraiment atteint.",
          ],
          [
            "J’utiliserai d’abord la méthode démonstrative, avec une courte conduite commentée de ma part sur deux intersections. Puis {eleve} reprend le volant et applique la méthode avec mon guidage verbal. J’ai prévu un schéma plastifié de carrefour pour expliquer à l’arrêt, et le livret d’apprentissage pour situer l’objectif dans sa progression. Le véhicule-école à double commande permet de laisser l’élève agir tout en gardant la sécurité.",
            "Je mise sur la méthode interrogative : je pose des questions avant chaque intersection pour que {eleve} prenne l’habitude de chercher lui-même les indices. Je complète avec la conduite commentée, où c’est lui qui parle. Comme outils, j’utilise un petit tableau blanc magnétique avec des voitures miniatures pour rejouer les erreurs pendant les arrêts. Je ne prévois pas de vidéo, la séance est surtout pratique.",
            "Pour cet objectif, je combine trois méthodes : une explication courte au départ, une démonstration commentée et beaucoup de répétition guidée. Je prépare un itinéraire de {ae} avec une dizaine d’intersections variées. J’ai aussi une fiche mémo avec la séquence d’approche, que l’élève peut relire avant de repartir. La répétition est importante parce qu’on vise un automatisme, pas seulement une connaissance.",
          ],
          [
            "Au début de la séance, je montre la grille à {eleve} et je lui demande où il pense se situer. S’il se sous-estime ou se surestime, on en parle avec des exemples concrets. À la fin, il évalue lui-même s’il a atteint l’objectif avant que je donne mon avis. Le but du REMC est qu’il devienne capable de juger sa propre conduite, ce qui servira aussi après le permis.",
            "J’associe l’élève en lui faisant compléter une petite auto-évaluation à chaque bilan : une phrase sur ce qu’il a réussi et une sur ce qu’il doit améliorer. Ensuite je compare avec mon positionnement sur la grille. Quand on n’est pas d’accord, je lui rappelle les faits observés. Cela rend {eleve} plus acteur et il comprend mieux pourquoi certaines compétences restent en cours.",
            "Je demande à {eleve} de commenter sa conduite à voix haute pendant certaines phases, ce qui est déjà une forme d’auto-évaluation. Au bilan, il reprend la grille et dit pour chaque point travaillé s’il se sent prêt ou non. Je valide ou je nuance. J’explique aussi les colonnes « Acquis », « En cours » et « Non abordé » pour qu’il sache exactement ce qui reste à faire avant l’examen.",
          ],
        ],
        corrige: [
          "Positionnement cohérent : C1 acquise, C2 en cours, C3 et C4 non abordées, justifié par des comportements observés.",
          "Objectif unique ou limité, rattaché à C2, formulé de manière opérationnelle avec critère de réussite.",
          "Méthodes adaptées (démonstrative, interrogative, conduite commentée) et outils pertinents (schéma, livret, double commande).",
          "Progression qui évite de surcharger l'élève.",
          "Auto-évaluation de l'élève intégrée avant le retour de l'enseignant, conformément à l'esprit du REMC.",
        ],
      },
      {
        titre: "Préparer une séance collective sur le partage de la route",
        contexte:
          "L'auto-école organise chaque mois une séance collective d'une heure pour les élèves en formation. Le thème du mois est le partage de la route avec les usagers vulnérables (piétons, cyclistes, deux-roues motorisés). Douze élèves sont inscrits, d'âges et de niveaux différents. Vous disposez de la salle de code représentée ci-dessous.",
        consignes: [
          "Listez les ressources matérielles nécessaires et les vérifications à faire avant l'arrivée du groupe.",
          "Construisez le scénario de la séance en phases minutées.",
          "Choisissez une méthode active pour la phase principale et justifiez ce choix.",
        ],
        visuel: "salleCollective",
        legendeVisuel: "Plan de la salle de code : 12 places en U, écran, vidéoprojecteur, tableau blanc, boîtiers de réponse.",
        copie: [
          [
            "J’arrive 20 minutes avant pour vérifier le vidéoprojecteur, l’ordinateur et le son. Je teste deux vidéos courtes sur les angles morts d’un poids lourd et le dépassement d’un cycliste. Je contrôle que les douze boîtiers de réponse fonctionnent et sont chargés. Je prépare des feutres pour le tableau blanc, des fiches cas pratiques imprimées et une feuille d’émargement. Je vérifie aussi que les places en U sont bien installées et que chacun voit l’écran.",
            "Ma liste : vidéoprojecteur et écran, ordinateur avec la présentation, enceinte, boîtiers de réponse, tableau blanc et feutres, fiches de travail pour les groupes, feuille de présence. Avant l’arrivée des élèves, je lance la présentation pour voir si l’affichage est lisible depuis le fond du U, je règle la luminosité de la salle et je teste un questionnaire avec les boîtiers. J’ai une version papier du quiz au cas où le système ne marcherait pas.",
            "J’ai besoin du matériel de projection, d’une série de photos de situations réelles (piéton sur passage, cycliste en double-sens cyclable, moto qui remonte une file), des boîtiers de réponse et du tableau blanc. Je vérifie le matériel la veille et le jour même. Je prévois un plan B sans numérique : des cartes réponses A, B, C, D. À {ae}, il arrive que le wifi coupe, donc je télécharge les vidéos sur l’ordinateur.",
          ],
          [
            "Accueil et présentation de l’objectif : 5 minutes. Quiz de départ avec les boîtiers sur les usagers vulnérables : 10 minutes. Travail en petits groupes sur des photos de situations : 20 minutes. Restitution et débat au tableau : 15 minutes. Synthèse des points clés et quiz final : 10 minutes. Total 60 minutes. Le quiz de départ me permet de voir les représentations du groupe et le quiz final de mesurer ce qui a été retenu.",
            "Je découpe la séance ainsi : 5 minutes d’accueil, puis 10 minutes de « photolangage » où chaque élève choisit une image et dit ce qu’elle lui évoque. Ensuite 25 minutes d’études de cas en trinômes, avec restitution. Puis 10 minutes de vidéo commentée et enfin 10 minutes de bilan avec un tour de table et trois questions sur les boîtiers. J’ai gardé du temps pour les échanges, car c’est le cœur de la séance.",
            "Phase 1 (5 min) : accueil, objectif, règles d’échange. Phase 2 (10 min) : questions avec boîtiers pour faire émerger ce que le groupe sait déjà. Phase 3 (25 min) : jeu de rôle, un élève joue le cycliste, un autre l’automobiliste, le groupe analyse. Phase 4 (10 min) : apport du formateur sur les règles du Code (distance latérale de dépassement, priorité des piétons). Phase 5 (10 min) : synthèse et évaluation.",
          ],
          [
            "Pour la phase principale, je choisis l’étude de cas en petits groupes. Chaque groupe reçoit une photo et doit dire quels sont les risques, ce que le conducteur doit faire et ce que dit le Code de la route. Cette méthode fait travailler tout le monde, même les plus timides, et le mélange des niveaux devient une richesse : les élèves avancés expliquent aux autres. Mon rôle est de circuler entre les groupes et de relancer.",
            "J’ai choisi le jeu de rôle, parce que le thème est le partage de la route : se mettre à la place du cycliste ou du piéton aide à comprendre sa vulnérabilité. La disposition en U laisse un espace au centre pour jouer la scène. Après chaque jeu, je fais analyser la situation par le groupe avant de donner l’apport réglementaire. C’est une méthode active qui crée de l’émotion et donc de la mémorisation.",
            "Je préfère la méthode de découverte avec questionnement : je projette une situation, je pose des questions ouvertes et je laisse le groupe construire la règle. Par exemple : « pourquoi faut-il laisser plus d’espace en dépassant un cycliste ? ». Les réponses sont écrites au tableau blanc puis complétées. Ce choix convient à un groupe hétérogène, car chacun part de son expérience de piéton, de cycliste ou de passager.",
          ],
        ],
        corrige: [
          "Liste du matériel complète (projection, son, boîtiers, tableau, supports papier, émargement) avec vérification préalable.",
          "Solution de repli prévue en cas de panne du numérique.",
          "Scénario en phases minutées dont le total fait 60 minutes, avec accueil, activité principale, apport, synthèse et évaluation.",
          "Méthode active justifiée (étude de cas, jeu de rôle, découverte) et adaptée à un groupe hétérogène.",
          "Utilisation pertinente de la disposition en U et des boîtiers de réponse.",
        ],
      },
    ],
    qcm: [
      [
        {
          question: "Sur la fiche de préparation, quelle phase de la séance dure le plus longtemps ?",
          options: ["L'accueil et le rappel", "L'évaluation de départ", "L'apprentissage en circulation", "Le bilan et le livret"],
          bonne: 2,
          explication: "L'apprentissage en circulation occupe 35 des 60 minutes, c'est le cœur de la séance.",
          visuel: "scenarioSeance",
        },
        {
          question: "D'après la fiche, à quoi sert la phase d'évaluation de départ de 10 minutes ?",
          options: [
            "À remplir le livret d'apprentissage",
            "À vérifier les prérequis de l'élève et ajuster la séance",
            "À présenter l'auto-école à l'élève",
            "À noter l'élève en vue de l'examen",
          ],
          bonne: 1,
          explication: "Elle permet de contrôler que les prérequis sont acquis avant d'aborder l'objectif du jour.",
          visuel: "scenarioSeance",
        },
        {
          question: "Quelle est la durée totale prévue par la fiche de préparation ?",
          options: ["45 minutes", "50 minutes", "70 minutes", "60 minutes"],
          bonne: 3,
          explication: "5 + 10 + 35 + 10 minutes font bien 60 minutes.",
          visuel: "scenarioSeance",
        },
        {
          question: "Un objectif pédagogique opérationnel doit avant tout :",
          options: [
            "Décrire un comportement observable, ses conditions et un critère de réussite",
            "Annoncer le thème général de la leçon",
            "Indiquer le nombre d'heures restant avant l'examen",
            "Reprendre mot pour mot l'intitulé de la compétence",
          ],
          bonne: 0,
          explication: "Un objectif opérationnel se vérifie : on doit pouvoir observer si l'élève l'atteint.",
        },
        {
          question: "Quelle situation illustre la méthode démonstrative ?",
          options: [
            "L'enseignant pose des questions pour faire trouver la règle",
            "Les élèves débattent en petits groupes",
            "L'enseignant réalise la manœuvre en la commentant, puis l'élève la reproduit",
            "L'élève lit seul une fiche théorique",
          ],
          bonne: 2,
          explication: "La méthode démonstrative repose sur le modèle montré par l'enseignant puis reproduit par l'apprenant.",
        },
        {
          question: "La méthode interrogative consiste à :",
          options: [
            "Faire découvrir la réponse à l'apprenant par une suite de questions",
            "Interroger l'élève pour le noter",
            "Faire un exposé suivi d'un questionnaire écrit",
            "Laisser l'élève poser toutes les questions",
          ],
          bonne: 0,
          explication: "Le questionnement guide l'apprenant pour qu'il construise lui-même la réponse.",
        },
        {
          question: "Dans un scénario pédagogique, les prérequis sont :",
          options: [
            "Les documents administratifs de l'élève",
            "Les savoirs et savoir-faire nécessaires avant d'aborder l'objectif",
            "Le matériel à préparer",
            "Les résultats attendus en fin de séance",
          ],
          bonne: 1,
          explication: "Sans prérequis acquis, l'élève ne peut pas atteindre le nouvel objectif.",
        },
        {
          question: "Que signifie le sigle REMC ?",
          options: [
            "Règlement de l'enseignement de la mobilité et de la conduite",
            "Référentiel d'évaluation des moniteurs de conduite",
            "Recueil des épreuves du métier de conducteur",
            "Référentiel pour l'éducation à une mobilité citoyenne",
          ],
          bonne: 3,
          explication: "Le REMC est le référentiel qui encadre la formation des conducteurs.",
        },
        {
          question: "Lors d'une conduite commentée, c'est surtout :",
          options: [
            "L'enseignant qui commente les fautes de l'élève",
            "L'élève qui verbalise ses prises d'information et ses décisions",
            "Un passager qui évalue la conduite",
            "L'enregistrement vidéo qui sert de support",
          ],
          bonne: 1,
          explication: "En verbalisant, l'élève rend visible son raisonnement et l'enseignant peut le corriger.",
        },
        {
          question: "Avant une leçon en circulation, la préparation des ressources matérielles comprend notamment :",
          options: [
            "La réservation de la salle de code",
            "L'achat de nouveaux supports vidéo",
            "La vérification du véhicule-école, de la double commande et de l'itinéraire prévu",
            "L'impression du sujet d'examen",
          ],
          bonne: 2,
          explication: "Le véhicule et le parcours sont les ressources principales d'une leçon de conduite.",
        },
      ],
      [
        {
          question: "Combien de compétences la grille du REMC comporte-t-elle ?",
          options: ["Trois", "Quatre", "Cinq", "Six"],
          bonne: 1,
          explication: "La grille présente les compétences C1, C2, C3 et C4.",
          visuel: "grilleEvaluation",
        },
        {
          question: "Sur la grille, quelle compétence porte sur la circulation dans des conditions difficiles et le partage de la route ?",
          options: ["C1", "C2", "C4", "C3"],
          bonne: 3,
          explication: "C3 : circuler dans des conditions difficiles et partager la route avec les autres usagers.",
          visuel: "grilleEvaluation",
        },
        {
          question: "D'après la page du livret, sur quelle compétence l'élève doit-il surtout travailler aux prochaines séances ?",
          options: ["C2, qui est en cours", "C1, déjà acquise", "C4, avant C2", "Toutes en même temps"],
          bonne: 0,
          explication: "C1 est acquise et C2 en cours : la progression logique consiste à consolider C2.",
          visuel: "livretREMC",
        },
        {
          question: "Le livret d'apprentissage numérique sert notamment à :",
          options: [
            "Remplacer le contrat de formation",
            "Calculer le prix de la formation",
            "Suivre la progression de l'élève et garder la trace de la formation suivie",
            "Inscrire l'élève à l'examen du code",
          ],
          bonne: 2,
          explication: "Il retrace les séances, les compétences travaillées et le niveau atteint.",
        },
        {
          question: "Une évaluation formative :",
          options: [
            "A lieu pendant l'apprentissage pour aider à réguler la progression",
            "Sanctionne la fin de la formation",
            "Est réalisée uniquement par l'inspecteur",
            "Sert à délivrer le permis",
          ],
          bonne: 0,
          explication: "L'évaluation formative informe l'élève et l'enseignant sur ce qui reste à travailler.",
        },
        {
          question: "Dans la taxonomie de Bloom, quel niveau est le plus élémentaire ?",
          options: ["L'analyse", "L'application", "L'évaluation", "La connaissance (mémoriser)"],
          bonne: 3,
          explication: "La taxonomie part de la connaissance pour aller vers des niveaux cognitifs plus élevés.",
        },
        {
          question: "L'évaluation de départ réalisée avant la conclusion du contrat permet surtout :",
          options: [
            "De dispenser l'élève de l'examen théorique",
            "D'estimer le volume prévisionnel d'heures de formation",
            "De choisir l'inspecteur",
            "De valider la compétence C1",
          ],
          bonne: 1,
          explication: "Elle sert à proposer une estimation du nombre d'heures adaptée au profil de l'élève.",
        },
        {
          question: "Parmi ces critères de réussite, lequel est le plus mesurable ?",
          options: [
            "L'élève se sent à l'aise aux intersections",
            "L'élève a bien compris la priorité",
            "L'élève réalise 4 intersections sur 5 sans intervention de l'enseignant",
            "L'élève conduit mieux qu'à la séance précédente",
          ],
          bonne: 2,
          explication: "Un critère chiffré et observable permet de constater objectivement la réussite.",
        },
        {
          question: "Pourquoi le REMC encourage-t-il l'auto-évaluation de l'élève ?",
          options: [
            "Pour réduire le temps de bilan",
            "Pour le rendre acteur et conscient de ses capacités et de ses limites",
            "Pour remplacer l'avis de l'enseignant",
            "Parce que l'examen la rend obligatoire",
          ],
          bonne: 1,
          explication: "Savoir s'auto-évaluer est une compétence utile au futur conducteur autonome.",
        },
        {
          question: "Dans une progression pédagogique bien construite, on va en général :",
          options: [
            "Du complexe au simple",
            "Du trafic dense au trafic faible",
            "De l'examen blanc à la découverte du véhicule",
            "Du simple au complexe et du connu vers l'inconnu",
          ],
          bonne: 3,
          explication: "La difficulté augmente progressivement pour sécuriser les apprentissages.",
        },
      ],
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 2. Animer une séance collective de formation à la sécurité routière
  // ───────────────────────────────────────────────────────────────────────────
  {
    matiere: "Animer une séance collective de formation à la sécurité routière",
    pratiques: [
      {
        titre: "Sensibiliser au risque routier professionnel",
        contexte:
          "L'entreprise fictive « Transports Martin » a contacté votre auto-école pour une action de sensibilisation de ses livreurs. Votre tuteur vous confie l'animation de cette séance de 2 heures, avec lui en observateur. Le cahier des charges reçu est reproduit ci-dessous.",
        consignes: [
          "Proposez le déroulé de la séance de 2 heures (phases, durées, méthodes).",
          "Décrivez l'activité que vous animerez sur le téléphone au volant pour faire participer les 12 livreurs.",
          "Un participant affirme : « avec le kit mains libres, il n'y a aucun risque ». Expliquez comment vous réagissez.",
          "Indiquez comment vous évaluez la séance à la fin.",
        ],
        visuel: "cahierDesCharges",
        legendeVisuel: "Cahier des charges de Transports Martin : 2 h, 12 livreurs, téléphone, fatigue, vitesse.",
        copie: [
          [
            "Je commence par 10 minutes d’accueil : présentation, objectif et règles d’échange. Ensuite un quiz de 10 minutes sur les boîtiers pour faire émerger les idées reçues. Puis trois ateliers de 25 minutes : téléphone au volant, fatigue, vitesse. Chaque atelier mélange une courte vidéo, une étude de cas tirée de leurs tournées et une discussion. Je garde 20 minutes pour la synthèse, les engagements individuels et l’évaluation. J’ai prévu une pause de 5 minutes au milieu.",
            "Mon déroulé : accueil et tour de table sur les habitudes de conduite (15 min), atelier téléphone (30 min), pause (5 min), atelier fatigue avec analyse d’une journée type de livreur (25 min), atelier vitesse avec calcul de temps gagné réel sur un trajet (25 min), puis synthèse et évaluation (20 min). Je privilégie les méthodes actives, parce que les livreurs conduisent tous les jours et ont beaucoup d’expérience à partager.",
            "J’organise la séance en cinq temps. 1) Accueil et recueil des attentes (10 min). 2) Photolangage sur les risques de leur métier (20 min). 3) Ateliers tournants en trois groupes de quatre sur les trois thèmes (3 × 20 min). 4) Restitution en grand groupe (20 min). 5) Bilan et questionnaire (10 min). Les ateliers tournants permettent à tout le monde de parler et évitent un exposé long, qui fatiguerait un public venu après sa tournée.",
          ],
          [
            "Je propose un petit exercice : un participant doit lire à voix haute un message sur un téléphone pendant qu’un autre lui pose des questions sur une image projetée. On constate qu’il rate des éléments importants de l’image. Ensuite, je demande au groupe de faire le lien avec la conduite. Je termine par le rappel de la règle : téléphone tenu en main interdit, ainsi que les écouteurs et oreillettes, et je fais proposer des solutions concrètes (mode conduite, appels aux pauses).",
            "J’anime un débat mouvant : je lis une affirmation, par exemple « je peux lire un SMS à un feu rouge », et chacun se place d’un côté de la salle selon qu’il est d’accord ou non. Chaque camp argumente, puis j’apporte la règle du Code de la route. Cette méthode fait bouger les participants et oblige chacun à prendre position. Je finis avec les procédures que l’entreprise pourrait adopter, comme ne pas appeler les livreurs pendant qu’ils roulent.",
            "Je fais travailler les livreurs en trinômes sur une situation réelle : « votre responsable vous appelle pour un changement d’adresse pendant que vous roulez ». Chaque groupe propose ce qu’il ferait. Puis on compare les réponses et on construit ensemble une règle commune. J’ajoute des éléments sur la distraction : quand on téléphone, l’attention est partagée et on voit moins bien ce qui se passe autour. Je n’ai pas utilisé de statistiques que je ne pouvais pas vérifier.",
          ],
          [
            "Je ne contredis pas tout de suite. Je remercie le participant et je demande au groupe ce qu’il en pense. Puis j’explique que les oreillettes et écouteurs sont interdits au volant, et que même avec un système intégré au véhicule, la conversation reste une source de distraction : le cerveau suit l’échange et repère moins bien les dangers. Je lui propose de tester l’exercice de double tâche pour qu’il le constate lui-même.",
            "Je reformule d’abord : « vous pensez que le danger vient seulement du fait de tenir le téléphone ». Ensuite je distingue deux choses : la gêne physique, qui disparaît avec un système intégré, et la distraction mentale, qui reste. Je rappelle que le port d’oreillettes ou d’écouteurs est interdit. Je reste calme et respectueux, car si je le mets en difficulté devant ses collègues, il risque de se fermer pour le reste de la séance.",
            "Je m’appuie sur le groupe : je demande si quelqu’un a déjà manqué une sortie ou un panneau en téléphonant avec un kit. En général, plusieurs livreurs racontent une expérience. Je complète en expliquant la notion de charge mentale et je rappelle que les écouteurs et oreillettes sont interdits. Ma réaction vise à faire réfléchir, pas à gagner un débat. Je termine en lui demandant ce qu’il pourrait changer dans sa tournée.",
          ],
          [
            "À la fin, je fais un quiz de cinq questions sur les boîtiers pour vérifier ce qui a été retenu, en comparant avec le quiz du début. Je distribue aussi un questionnaire de satisfaction à chaud sur le contenu, l’animation et l’utilité pour leur métier. Chaque participant écrit un engagement personnel sur une carte. Je transmets ensuite un bilan écrit à {ae} et à la responsable RH de Transports Martin.",
            "J’évalue de trois façons : les connaissances avec un QCM final, la satisfaction avec une fiche d’évaluation à chaud, et l’intention de changement avec un tour de table où chacun dit ce qu’il retient. Je note aussi mes propres observations : participation, moments où le groupe a décroché. Mon tuteur me donne son retour et je l’intègre dans un bilan pour {ae}.",
            "Je termine par une « cible » au tableau : chacun colle une gommette selon son niveau de satisfaction et son sentiment d’avoir appris quelque chose. Puis je fais remplir un court questionnaire écrit. Je propose aussi à l’entreprise un bilan à froid après quelques semaines, pour voir si les pratiques ont changé. J’analyse les résultats avec mon tuteur, pour améliorer la prochaine intervention.",
          ],
        ],
        corrige: [
          "Déroulé minuté sur 2 h couvrant les trois thèmes du cahier des charges (téléphone, fatigue, vitesse).",
          "Méthodes actives adaptées à un public adulte expérimenté (ateliers, débat, études de cas tirées de leur métier).",
          "Rappel exact de la réglementation : téléphone tenu en main interdit, écouteurs et oreillettes interdits.",
          "Distinction entre gêne physique et distraction cognitive pour répondre à l'objection sur le mains libres.",
          "Gestion respectueuse de l'objection en s'appuyant sur le groupe, sans mettre le participant en difficulté.",
          "Évaluation des acquis, de la satisfaction et des engagements, avec bilan transmis au commanditaire.",
        ],
      },
      {
        titre: "Intervenir dans un collège pour préparer l'ASSR 1",
        contexte:
          "Le collège fictif Jean-Moulin a sollicité votre auto-école pour une intervention auprès d'une classe de 5e de 26 élèves, en préparation de l'ASSR 1. Le professeur principal reste présent. L'intervention comprend un temps en classe et des ateliers dans la cour (piste vélo et parcours piéton).",
        consignes: [
          "Expliquez comment vous adaptez votre discours et vos méthodes à des élèves de 5e.",
          "Organisez les ateliers piste vélo et piéton pour que tous les élèves pratiquent en sécurité.",
          "Indiquez comment vous faites le lien entre les ateliers et l'ASSR 1.",
          "Un élève perturbe le groupe en faisant le clown sur la piste vélo. Décrivez votre réaction.",
        ],
        visuel: "atelierScolaire",
        legendeVisuel: "Affiche de l'intervention au collège : classe de 5e, ASSR 1, ateliers piste vélo et piéton.",
        copie: [
          [
            "Avec des élèves de 5e, je parle simplement, avec des phrases courtes et des exemples de leur quotidien : le trajet vers le collège, le vélo le mercredi, la trottinette. J’évite le vocabulaire technique ou je l’explique. Je fais des séquences courtes, car leur attention baisse vite, et j’alterne questions, images et petits défis par équipes. Je valorise les bonnes réponses et je ne me moque jamais d’une erreur.",
            "Je pars de leurs expériences : « qui vient à pied ? à vélo ? ». Leurs réponses me servent de point de départ. J’utilise beaucoup d’images et des petites vidéos, et je pose des questions plutôt que de faire un cours. Je pense au fait qu’à cet âge, ils sont surtout piétons, cyclistes et passagers, donc je centre le contenu sur ces rôles. Je m’appuie aussi sur le professeur principal pour la discipline de la classe.",
            "J’adapte d’abord la durée : je découpe le temps en classe en petites activités de 10 minutes maximum. J’utilise un quiz par équipes, ce qui motive beaucoup les élèves de cet âge. Je reste bienveillant mais clair sur les règles du groupe dès le début. Pour le vocabulaire, je reformule toujours : par exemple, « angle mort » devient « la zone que le conducteur ne voit pas dans ses rétroviseurs », avec un dessin au tableau.",
          ],
          [
            "Je divise la classe en deux groupes de 13. Un groupe va sur la piste vélo avec moi, l’autre fait le parcours piéton avec le professeur, puis on inverse. Avant de commencer, je vérifie les vélos (freins, pneus) et les casques. La piste est balisée par des plots, avec un seul sens de circulation et un départ espacé entre les élèves. Je donne les consignes de sécurité avant le premier passage et je me place de façon à voir toute la piste.",
            "J’organise trois ateliers tournants : piste vélo, parcours piéton avec passage piéton simulé, et un atelier « équipement » où les élèves vérifient un vélo et apprennent à régler un casque. Chaque atelier dure 15 minutes et il y a un adulte par atelier : le professeur, un collègue de {ae} et moi. Sur la piste vélo, quatre élèves roulent en même temps maximum. Le parcours piéton travaille la prise d’information avant de traverser : regarder à gauche, puis à droite, comme sur l’affiche, avant de s’engager.",
            "Pour la sécurité, je prépare l’espace avant l’arrivée des élèves : piste fermée avec des plots, zone d’attente séparée, trousse de secours accessible. Je fais des petits groupes qui passent à tour de rôle, avec un observateur qui note les erreurs sur une fiche simple. Les élèves qui attendent ont une mission : repérer les bons comportements de leurs camarades. Comme ça, tout le monde est actif, même en attendant.",
          ],
          [
            "J’explique au début que l’ASSR 1 est une attestation passée en classe de 5e et que les ateliers aident à comprendre les règles qui seront évaluées. À la fin de chaque atelier, je pose deux ou trois questions qui ressemblent au type de questions de l’ASSR 1, par exemple sur la place du piéton ou le comportement du cycliste. Je laisse au professeur un petit document récapitulatif pour qu’il puisse revoir les notions avec la classe.",
            "Je termine l’intervention en classe par un quiz sur les boîtiers de réponse, construit à partir des situations vues dans la cour. Chaque question renvoie à un atelier : « sur la piste, pourquoi devait-on tendre le bras avant de tourner ? ». Les élèves voient ainsi que les règles pratiquées dehors sont celles qu’on leur demandera à l’ASSR 1. Je corrige chaque question en expliquant la raison de la règle.",
            "Pour faire le lien, j’utilise les erreurs observées pendant les ateliers. De retour en classe, je projette des images de situations proches et on discute de la bonne réponse. Je dis clairement que l’ASSR 1 vérifie des connaissances et des comportements de piéton, de cycliste et de passager. Je propose au professeur de reprendre un entraînement avant la date de l’épreuve fixée par le collège.",
          ],
          [
            "Je fais d’abord arrêter l’élève en sécurité, sans crier. Je lui rappelle calmement la règle et le risque pour lui et pour les autres. Je lui donne ensuite une mission utile, comme observer les passages de ses camarades pendant un tour, puis je lui permets de reprendre s’il respecte les consignes. Si le comportement continue, je passe le relais au professeur principal, qui connaît l’élève et gère la discipline.",
            "Je n’entre pas en confrontation devant les autres. Je le fais sortir de la piste et je lui parle à part, en expliquant pourquoi ce n’est pas possible ici. Souvent, ce genre d’élève cherche l’attention : je lui propose un rôle valorisant, par exemple montrer un passage correct. S’il le fait bien, je le félicite. Les règles sont les mêmes pour tous, et je préviens le professeur s’il recommence.",
            "La sécurité passe avant tout : je stoppe immédiatement l’activité sur la piste. Ensuite je rappelle la consigne à tout le groupe, pas seulement à lui, pour ne pas lui donner de spectacle. Puis je lui demande, en tête à tête, ce qui s’est passé. Je lui laisse une deuxième chance avec un objectif précis. En cas de récidive, il reste en observation avec le professeur jusqu’à la fin de l’atelier.",
          ],
        ],
        corrige: [
          "Discours simple, séquences courtes et exemples tirés du quotidien des collégiens (piéton, cycliste, passager).",
          "Organisation en groupes ou ateliers tournants, encadrement adulte, piste balisée et matériel vérifié (vélos, casques).",
          "Les élèves en attente ont une tâche active (observation, fiche).",
          "Lien explicite avec l'ASSR 1, passée en classe de 5e, par des questions de même nature et une synthèse.",
          "Réaction au comportement perturbateur : sécurité immédiate, calme, entretien individuel, rôle valorisant, relais du professeur.",
        ],
      },
      {
        titre: "Animer une séance de code thématique sur la signalisation",
        contexte:
          "Vous animez une séance collective de code d'une heure pour dix élèves de niveaux variés : certains débutent, d'autres présentent l'examen théorique général (ETG) dans quelques jours. Le thème est la signalisation de priorité et de prescription. Vous projetez la planche de panneaux ci-dessous.",
        consignes: [
          "Décrivez comment vous faites découvrir les six panneaux de manière active.",
          "Expliquez au groupe la différence entre les panneaux 1 et 2, puis le sens du panneau 5.",
          "Indiquez comment vous utilisez les boîtiers de réponse et la correction.",
          "Expliquez comment vous gérez l'hétérogénéité du groupe.",
        ],
        visuel: "panneaux",
        legendeVisuel: "Planche projetée : 1 cédez-le-passage, 2 stop, 3 interdiction de dépasser, 4 limitation à 50 km/h, 5 priorité à droite, 6 zone 30.",
        copie: [
          [
            "Je projette la planche sans légende et je demande aux élèves de classer les panneaux par forme et par couleur. Ils remarquent vite les triangles, les ronds, l’octogone du stop et le panneau rectangulaire. Je leur fais trouver la logique : triangle pointe en haut pour le danger, rond pour l’interdiction ou l’obligation, formes particulières (triangle pointe en bas, octogone) pour les intersections, rectangle « ZONE » pour une règle qui vaut sur tout un secteur. Ensuite chaque binôme présente un panneau au groupe. J’interviens seulement pour compléter ou corriger.",
            "Je commence par une question : « lesquels de ces panneaux avez-vous déjà vus en allant à {ae} ? ». Chacun cite un exemple réel, ce qui accroche l’attention. Je donne ensuite un panneau à chaque petit groupe avec trois questions : que signifie-t-il, où le trouve-t-on, que doit faire le conducteur. Les groupes restituent au tableau. C’est plus long qu’un exposé, mais les élèves retiennent mieux ce qu’ils ont cherché eux-mêmes.",
            "J’utilise un jeu de « devinettes » : je montre un panneau, et c’est le groupe qui explique sa signification, puis on vérifie ensemble. Je fais relier chaque panneau à une situation photographiée. Par exemple, le panneau 6 est associé à une rue près d’une école. Je termine la découverte par une synthèse au tableau blanc, sous forme de tableau à trois colonnes : forme, catégorie, comportement attendu.",
          ],
          [
            "J’explique que les deux panneaux obligent à céder le passage, mais que le stop impose en plus un arrêt complet à la limite de la chaussée, même si personne n’arrive. Au cédez-le-passage, on s’arrête seulement si c’est nécessaire. Pour le panneau 5, c’est un panneau de danger qui annonce une intersection où s’applique la priorité à droite : je dois céder le passage aux véhicules venant de ma droite.",
            "Je fais d’abord comparer les formes : triangle pointe en bas pour le panneau 1, octogone pour le stop. Puis je pose la question : « quand dois-je m’arrêter ? ». La réponse attendue : au stop, toujours, roues immobilisées ; au cédez-le-passage, seulement si un usager arrive. Le panneau 5, triangle pointe en haut avec une croix, signale que la priorité à droite s’applique à la prochaine intersection.",
            "Je dessine au tableau une intersection et je place les panneaux. Avec le panneau 1, la voiture ralentit, regarde et passe si la voie est libre. Avec le panneau 2, elle s’arrête complètement, puis repart quand c’est possible. Avec le panneau 5, aucun axe n’est prioritaire : chacun cède le passage à celui qui vient de sa droite. Je vérifie la compréhension avec deux questions rapides aux boîtiers.",
          ],
          [
            "Je pose une question par panneau sur les boîtiers. Les élèves répondent individuellement, puis j’affiche les résultats. Si la majorité se trompe, je ne donne pas la réponse tout de suite : je laisse deux élèves avec des réponses différentes argumenter. Ensuite je corrige en expliquant la règle. Les boîtiers montrent aussi à {eleve} et aux autres leurs propres progrès.",
            "J’utilise les boîtiers en début et en fin de séance avec les mêmes types de questions. Au début, cela me donne le niveau du groupe ; à la fin, je vois ce qui a été acquis. Pendant la correction, je reprends seulement les questions où il y a beaucoup d’erreurs. Je rappelle aux élèves qui passent bientôt l’ETG que l’épreuve comporte 40 questions et qu’il faut au moins 35 bonnes réponses.",
            "Je fais une série courte de dix questions avec les boîtiers. Pour la correction, je projette chaque question et je demande d’abord à un élève de justifier sa réponse. Je valorise le raisonnement, pas seulement le bon résultat. Je note les questions les plus ratées pour les retravailler à la prochaine séance et je les inscris dans le suivi de {ae}.",
          ],
          [
            "Je forme des binômes qui mélangent un élève avancé et un débutant. L’avancé explique, ce qui l’aide à consolider, et le débutant profite d’une explication avec ses mots. Je prépare aussi des questions bonus plus difficiles pour les élèves qui passent l’ETG bientôt, par exemple des situations où plusieurs panneaux se combinent. Je fais attention à ce que les débutants aient le temps de répondre.",
            "Je différencie les tâches : les débutants travaillent la reconnaissance des panneaux, les élèves plus avancés travaillent des situations complètes avec plusieurs règles. Pendant la correction, j’interroge d’abord les débutants sur les questions simples, puis les avancés sur les plus complexes. Ainsi, chacun est mis en réussite. À la fin, je propose un entraînement adapté à chacun dans la salle de {ae}.",
            "Au début, je fais un tour rapide pour savoir où en est chacun. Ensuite, je laisse les plus avancés jouer le rôle de « personne-ressource » dans les groupes. Je circule pour aider ceux qui bloquent. Je garde un ton positif, car les débutants peuvent se sentir mal à l’aise face à ceux qui passent bientôt l’examen. Je termine en donnant à chacun un objectif personnel pour la semaine.",
          ],
        ],
        corrige: [
          "Découverte active : classement par formes et couleurs, travail en groupes, lien avec des situations réelles.",
          "Panneau 1 : céder le passage, arrêt seulement si nécessaire ; panneau 2 : arrêt obligatoire à la limite de la chaussée.",
          "Panneau 5 : signal de danger annonçant une intersection où s'applique la priorité à droite.",
          "Boîtiers utilisés pour un diagnostic et une évaluation, avec correction centrée sur le raisonnement et confrontation des réponses.",
          "Rappel exact de l'ETG si cité : 40 questions, 35 bonnes réponses au minimum.",
          "Différenciation pédagogique : binômes mixtes, tâches graduées, mise en réussite de chacun.",
        ],
      },
    ],
    qcm: [
      [
        {
          question: "Sur la planche, quel panneau impose un arrêt complet à la limite de la chaussée abordée ?",
          options: ["Le panneau 1", "Le panneau 5", "Le panneau 2", "Le panneau 3"],
          bonne: 2,
          explication: "Le panneau 2 est le stop : l'arrêt est obligatoire même si aucun usager n'arrive.",
          visuel: "panneaux",
        },
        {
          question: "Que signale le panneau 5 de la planche ?",
          options: [
            "Une route prioritaire",
            "Une intersection où s'applique la priorité à droite",
            "Un carrefour à sens giratoire",
            "La fin d'une zone 30",
          ],
          bonne: 1,
          explication: "Ce triangle de danger annonce une intersection soumise à la priorité à droite.",
          visuel: "panneaux",
        },
        {
          question: "Que signifie le panneau 3 de la planche ?",
          options: [
            "Interdiction de dépasser tous les véhicules à moteur autres que les deux-roues sans side-car",
            "Interdiction de dépasser pour les poids lourds seulement",
            "Fin d'interdiction de dépasser",
            "Interdiction de tourner à gauche",
          ],
          bonne: 0,
          explication: "Le panneau B3 interdit de dépasser les véhicules à moteur autres que les deux-roues sans side-car.",
          visuel: "panneaux",
        },
        {
          question: "La pédagogie active se caractérise surtout par :",
          options: [
            "Un exposé complet du formateur",
            "La lecture de documents à la maison",
            "Une évaluation finale notée",
            "Des apprenants qui construisent leurs savoirs en agissant et en échangeant",
          ],
          bonne: 3,
          explication: "L'apprenant est acteur : il cherche, manipule, débat et produit.",
        },
        {
          question: "Lors d'un brainstorming, la première phase consiste à :",
          options: [
            "Produire un maximum d'idées sans les juger",
            "Classer les idées par importance",
            "Corriger les idées fausses",
            "Voter pour la meilleure idée",
          ],
          bonne: 0,
          explication: "Le jugement est suspendu pour favoriser la production d'idées.",
        },
        {
          question: "Un participant monopolise la parole. Quelle réaction est la plus adaptée ?",
          options: [
            "L'ignorer jusqu'à ce qu'il se taise",
            "Lui demander de quitter la séance",
            "Le remercier, reformuler son idée et donner la parole aux autres",
            "Lui donner raison pour éviter un conflit",
          ],
          bonne: 2,
          explication: "On reconnaît sa contribution tout en régulant la circulation de la parole.",
        },
        {
          question: "La disposition des places en U favorise surtout :",
          options: [
            "Le travail individuel silencieux",
            "Les échanges entre participants et la visibilité du formateur et de l'écran",
            "L'accueil d'un grand nombre de personnes",
            "Les examens sur table",
          ],
          bonne: 1,
          explication: "Chacun voit les autres et le support, ce qui facilite la discussion.",
        },
        {
          question: "Comment exploiter au mieux une vidéo d'accident en séance collective ?",
          options: [
            "La projeter plusieurs fois sans commentaire",
            "La projeter en fin de séance pour marquer les esprits",
            "La remplacer par un exposé",
            "La préparer avec des questions puis l'analyser avec le groupe",
          ],
          bonne: 3,
          explication: "Un support multimédia n'a d'intérêt pédagogique que s'il est exploité et débriefé.",
        },
        {
          question: "Lors d'un débat, plusieurs participants se rangent à l'avis d'un leader sans réfléchir. Ce phénomène s'appelle :",
          options: ["Le conformisme", "La résilience", "La métacognition", "La procrastination"],
          bonne: 0,
          explication: "Le conformisme pousse à adopter l'avis dominant du groupe.",
        },
        {
          question: "Pour s'assurer qu'une consigne a été comprise par le groupe, le plus efficace est de :",
          options: [
            "La répéter plus fort",
            "Demander si tout le monde a compris",
            "Faire reformuler la consigne par un participant",
            "L'écrire en petit sur un document",
          ],
          bonne: 2,
          explication: "La reformulation montre réellement ce que le participant a compris.",
        },
      ],
      [
        {
          question: "Au carrefour représenté, sans signalisation, qui doit passer en premier entre la voiture-école et la voiture rouge ?",
          options: [
            "La voiture-école, car elle est arrivée la première",
            "La voiture rouge, car elle arrive par la droite de la voiture-école",
            "La voiture-école, car c'est un véhicule d'enseignement",
            "Celle qui va tout droit",
          ],
          bonne: 1,
          explication: "Sans signalisation, la priorité à droite s'applique : la voiture rouge est prioritaire.",
          visuel: "intersection",
        },
        {
          question: "Dans la même situation, quelle est la relation entre la voiture-école et le cycliste venant de sa gauche ?",
          options: [
            "Le cycliste est toujours prioritaire",
            "Ils doivent s'arrêter tous les deux",
            "La voiture-école doit céder le passage au cycliste",
            "La voiture-école a la priorité sur lui, mais reste prudente",
          ],
          bonne: 3,
          explication: "La voiture-école est à la droite du cycliste : c'est le cycliste qui doit lui céder le passage.",
          visuel: "intersection",
        },
        {
          question: "Si la voiture-école tourne à gauche, que doit-elle faire vis-à-vis du piéton engagé sur le passage piéton ?",
          options: [
            "Lui céder le passage",
            "Klaxonner pour le prévenir",
            "Passer devant lui s'il est encore loin du centre",
            "Accélérer pour dégager le carrefour",
          ],
          bonne: 0,
          explication: "Le conducteur doit céder le passage au piéton engagé régulièrement sur la chaussée.",
          visuel: "intersection",
        },
        {
          question: "Pour réussir l'examen théorique général (ETG), il faut :",
          options: [
            "30 bonnes réponses sur 40",
            "35 bonnes réponses sur 40",
            "38 bonnes réponses sur 40",
            "40 bonnes réponses sur 50",
          ],
          bonne: 1,
          explication: "L'ETG comporte 40 questions et exige au moins 35 bonnes réponses.",
        },
        {
          question: "Le port d'écouteurs ou d'oreillettes en conduisant est :",
          options: [
            "Autorisé pour téléphoner",
            "Autorisé sur autoroute seulement",
            "Interdit",
            "Autorisé à l'arrêt au feu rouge",
          ],
          bonne: 2,
          explication: "Tout dispositif émettant du son placé dans ou sur l'oreille est interdit au volant.",
        },
        {
          question: "Quel est le capital de points d'un permis probatoire au départ ?",
          options: ["12 points", "8 points", "3 points", "6 points"],
          bonne: 3,
          explication: "Le jeune conducteur commence avec 6 points pendant sa période probatoire.",
        },
        {
          question: "Quel taux d'alcool dans le sang ne doit pas être atteint par un conducteur en permis probatoire ?",
          options: ["0,2 g/l", "0,5 g/l", "0,8 g/l", "0,1 g/l"],
          bonne: 0,
          explication: "Pour les permis probatoires, le seuil est fixé à 0,2 g d'alcool par litre de sang.",
        },
        {
          question: "La distance de sécurité avec le véhicule qui précède doit correspondre au moins à :",
          options: ["1 seconde", "2 secondes", "4 secondes", "La longueur d'un véhicule"],
          bonne: 1,
          explication: "Le Code de la route impose un intervalle d'au moins deux secondes.",
        },
        {
          question: "Pour un conducteur ayant suivi l'apprentissage anticipé de la conduite, la période probatoire dure :",
          options: ["1 an", "3 ans", "2 ans", "5 ans"],
          bonne: 2,
          explication: "Elle est réduite à 2 ans au lieu de 3 ans après une AAC.",
        },
        {
          question: "Dans une zone de rencontre, la vitesse est limitée à :",
          options: ["30 km/h", "10 km/h", "50 km/h", "20 km/h"],
          bonne: 3,
          explication: "En zone de rencontre, la vitesse est limitée à 20 km/h et les piétons sont prioritaires.",
        },
      ],
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 3. Animer une séance de formation à la conduite d'un véhicule léger
  // ───────────────────────────────────────────────────────────────────────────
  {
    matiere: "Animer une séance individuelle ou collective de formation à la conduite d'un véhicule léger",
    pratiques: [
      {
        titre: "Conduire la première leçon sur le véhicule-école",
        contexte:
          "Un élève fictif de 19 ans a obtenu son code et prend sa toute première leçon de conduite. Il est un peu inquiet et vous demande si « le moniteur peut freiner à sa place ». Vous l'installez dans le véhicule-école représenté ci-dessous, sur le parking de l'auto-école.",
        consignes: [
          "Décrivez comment vous présentez le poste de conduite et l'installation de l'élève.",
          "Expliquez à l'élève le rôle de la double commande sans l'inquiéter ni le déresponsabiliser.",
          "Indiquez dans quelles situations vous utilisez vos commandes et ce que vous faites ensuite.",
          "Précisez ce que vous inscrivez dans le livret d'apprentissage à la fin de la leçon.",
        ],
        visuel: "doubleCommande",
        legendeVisuel: "Poste de conduite du véhicule-école : pédales élève, pédales enseignant (embrayage, frein), rétroviseurs supplémentaires.",
        copie: [
          [
            "Je commence moteur arrêté. Je montre à {eleve} les trois pédales, de gauche à droite : embrayage, frein, accélérateur, et avec quel pied on les utilise. Puis on règle le siège pour que la jambe gauche reste légèrement fléchie quand l’embrayage est enfoncé, ensuite le dossier, l’appuie-tête et le volant si c’est possible. Les rétroviseurs viennent après le siège. Enfin la ceinture. Je fais refaire l’installation complète une deuxième fois sans aide.",
            "Je présente le poste en partant de ce que l’élève connaît déjà en tant que passager. Je montre les commandes principales : volant, pédales, levier de vitesses, frein de parking, clignotants. Puis je fais faire l’installation dans l’ordre : siège, dossier, appuie-tête, rétroviseurs intérieur et extérieurs, ceinture. Je vérifie chaque réglage en le faisant justifier : « pourquoi ton appuie-tête doit être à cette hauteur ? ». Je prends mon temps, c’est la base de toutes les leçons.",
            "Je fais d’abord le tour du véhicule avec {eleve} pour expliquer la plaque « AUTO-ÉCOLE » et le fait que c’est un véhicule spécialement équipé. Ensuite, à l’intérieur, je présente le poste et je laisse l’élève régler lui-même son siège en suivant mes indications. Je vérifie la distance aux pédales, la position des mains sur le volant et la visibilité dans les rétroviseurs. Je termine par la ceinture et un petit récapitulatif oral.",
          ],
          [
            "Je montre à {eleve} mes pédales côté passager : un frein et un embrayage. J’explique qu’elles me permettent d’assurer la sécurité si une situation devient dangereuse, mais que c’est l’élève qui conduit. Je dis aussi que j’ai des rétroviseurs en plus pour voir derrière. Mon message : « tu peux apprendre tranquillement, je suis là pour la sécurité, mais l’objectif, c’est que tu décides et que tu agisses toi-même ».",
            "Je rassure sans promettre que je ferai tout : la double commande de frein (et d’embrayage sur une boîte manuelle) est obligatoire sur un véhicule-école. Elle me permet d’intervenir en cas de danger. Mais si je freine à chaque fois à sa place, l’élève n’apprendra pas à anticiper. Je lui explique donc que je l’utiliserai le moins possible et que, si je le fais, on en parlera ensemble pour comprendre.",
            "Je réponds à sa question directement : oui, je peux freiner et débrayer. Je lui montre mes pédales et mes rétroviseurs supplémentaires. Puis j’ajoute que la double commande est un filet de sécurité, comme pour un funambule : elle permet d’essayer sans danger, mais ce n’est pas elle qui fait avancer. Je vois que {eleve} se détend. Je lui demande de me dire s’il se sent dépassé, plutôt que d’attendre que j’intervienne.",
          ],
          [
            "J’interviens sur ma pédale de frein uniquement si la sécurité est en jeu : risque de collision, piéton qui traverse sans être vu, vitesse inadaptée avant un obstacle. Avant d’agir physiquement, j’essaie d’abord la consigne verbale si j’ai le temps. Après une intervention, je mets la voiture en sécurité, je laisse l’élève se calmer et je lui demande ce qu’il a vu. On analyse ensemble ce qui aurait dû être fait, puis on recommence la situation.",
            "Pour moi, il y a trois niveaux : d’abord l’aide verbale, puis le geste (montrer du doigt, aider au volant), et en dernier la double commande. J’utilise le frein ou l’embrayage quand l’élève ne réagit pas à temps face à un danger. Ensuite, je ne fais pas de reproche. Je reviens sur la situation quand on est arrêtés, je note l’intervention et j’adapte la suite de la leçon pour retravailler le point en question.",
            "J’utilise mes commandes dans les cas où une action immédiate est nécessaire : l’élève ne freine pas devant un obstacle, il cale dans une situation dangereuse, ou il accélère au lieu de freiner. Dès que la situation est sûre, je fais garer {eleve}, j’explique pourquoi j’ai dû intervenir et je lui laisse la parole. Une intervention est une information pour moi : peut-être que l’exercice était trop difficile.",
          ],
          [
            "Dans le livret d’apprentissage numérique, je note la date, la durée, le thème de la leçon (installation au poste, découverte des commandes, démarrage et arrêt). Je précise ce qui est acquis et ce qui reste à travailler, par exemple le dosage de l’embrayage. Je rattache la séance à la compétence C1. Je lis le commentaire avec {eleve} pour qu’il sache sur quoi portera la prochaine leçon.",
            "J’indique que la séance a porté sur la compétence C1 : connaître et régler le poste, démarrer et s’arrêter. Je mets « en cours » pour les points qui ne sont pas encore stables. J’ajoute une remarque sur le stress du début, qui a diminué pendant la leçon. Je note aussi si j’ai dû utiliser la double commande et pourquoi, pour que le prochain enseignant de {ae} soit informé.",
            "J’écris un commentaire court et précis : installation réalisée seul, commandes connues, démarrage en plat réussi avec aide verbale, freinage à doser. J’inscris l’objectif de la prochaine séance : démarrer et s’arrêter seul sur un parking et dans une rue calme. Le livret sert à suivre la progression, donc j’évite les commentaires vagues comme « bien » ou « à revoir ».",
          ],
        ],
        corrige: [
          "Installation au poste dans un ordre logique : siège et dossier, appuie-tête, rétroviseurs, ceinture, avec réalisation par l'élève.",
          "Présentation exacte de la double commande (frein et embrayage) et des rétroviseurs supplémentaires de l'enseignant.",
          "Discours rassurant mais responsabilisant : l'élève conduit, la double commande sert la sécurité.",
          "Graduation des interventions (verbale, gestuelle, physique) et usage de la double commande réservé à la sécurité.",
          "Analyse avec l'élève après chaque intervention, sans reproche, et adaptation de la suite de la leçon.",
          "Livret d'apprentissage renseigné précisément (compétence C1, acquis, points en cours, objectif suivant).",
        ],
      },
      {
        titre: "Accompagner une famille dans l'apprentissage anticipé de la conduite",
        contexte:
          "Un élève fictif de 16 ans termine sa formation initiale en AAC. Ses parents seront ses accompagnateurs et se posent beaucoup de questions. Votre tuteur vous demande de les recevoir avec leur enfant et de préparer la suite du parcours à partir de la frise ci-dessous.",
        consignes: [
          "Expliquez aux parents les étapes du parcours AAC à partir de la frise.",
          "Présentez ce que vous travaillerez pendant le rendez-vous préalable.",
          "Décrivez comment vous organisez le premier rendez-vous pédagogique.",
          "Un cousin de l'élève, âgé de 20 ans, hésite entre l'AAC et la conduite supervisée. Que lui expliquez-vous ?",
        ],
        visuel: "rendezVousPedagogique",
        legendeVisuel: "Frise du parcours AAC : formation initiale, attestation, rendez-vous préalable, conduite accompagnée, 2 rendez-vous pédagogiques, examen.",
        copie: [
          [
            "Je suis la frise avec eux. {eleve} a fait la formation initiale, au moins 20 heures de conduite, et a obtenu le code. Quand l’enseignant juge le niveau suffisant, il délivre l’attestation de fin de formation initiale. Ensuite vient le rendez-vous préalable, avec les accompagnateurs. Puis commence la conduite accompagnée : au moins un an et 3 000 km. Pendant cette période, il y a deux rendez-vous pédagogiques. L’examen pratique est possible dès 17 ans.",
            "J’explique que le parcours se fait en étapes et qu’on ne peut pas en sauter. D’abord la formation initiale en auto-école, 20 heures minimum, puis l’attestation de fin de formation initiale. Le rendez-vous préalable permet de lancer la conduite accompagnée dans de bonnes conditions. La conduite accompagnée dure au minimum un an, avec 3 000 km au moins. Deux rendez-vous pédagogiques permettent de faire le point. Enfin, {eleve} pourra passer l’examen à partir de 17 ans.",
            "Je montre chaque case de la frise en demandant aux parents ce qu’ils en savent déjà. Je corrige les idées fausses : par exemple, ils pensaient que la conduite accompagnée pouvait durer six mois. Je précise : un an minimum et 3 000 km minimum. Je rappelle les deux rendez-vous pédagogiques, qui ne sont pas facultatifs. Et je leur dis que l’examen peut être passé dès 17 ans, ce qui intéresse beaucoup {eleve}.",
          ],
          [
            "Pendant le rendez-vous préalable, {eleve} conduit avec moi et un parent à l’arrière, puis on échange. J’explique aux parents leur rôle : ne pas faire de leçon de conduite, mais rassurer, dialoguer, donner des conseils simples et faire varier les trajets. Je montre les erreurs à ne pas faire, comme toucher le volant brusquement. Je rappelle les formalités : accord de l’assureur, disque « conduite accompagnée » à l’arrière du véhicule.",
            "Je prépare un temps d’échange sur le rôle de l’accompagnateur et un temps en voiture. Les parents observent comment je guide {eleve} : consignes données à l’avance, ton calme, questions plutôt que reproches. Je leur remets des conseils écrits et je réponds à leurs inquiétudes. On parle aussi de la tenue du livret pendant la conduite accompagnée, pour noter les trajets et les kilomètres parcourus.",
            "Mon objectif est que la famille reparte en confiance. Je fais conduire l’élève sur un trajet varié, pour que les parents voient son niveau réel. Ensuite je fais le point sur les conditions : accompagnateur titulaire du permis B depuis au moins cinq ans, accord de l’assurance, disque à l’arrière. Je conseille de commencer par des trajets connus et de varier progressivement : pluie, nuit, autoroute.",
          ],
          [
            "Je prévois une partie en commun avec d’autres familles et une partie en voiture. Pendant la partie collective, on échange sur les difficultés rencontrées et sur des thèmes de sécurité comme la vitesse ou l’alcool. En voiture, {eleve} conduit et j’observe les habitudes prises. Je donne des conseils aux accompagnateurs sur les points à travailler avant le deuxième rendez-vous. Je note tout dans le livret.",
            "Avant le rendez-vous, je demande aux parents le nombre de kilomètres et les types de trajets réalisés. Ensuite, je fais conduire l’élève sur un parcours qui comprend des situations variées, pour repérer d’éventuelles mauvaises habitudes. On fait ensuite un bilan à trois : ce qui va bien, ce qu’il faut corriger et comment. Je fixe des objectifs concrets pour la suite de la conduite accompagnée.",
            "Je l’organise comme une vraie séance pédagogique : accueil, conduite d’observation, bilan. Pendant la conduite, je ne donne presque pas de consignes pour voir l’autonomie de {eleve}. Au bilan, je fais d’abord parler l’élève, puis l’accompagnateur, et je termine par mes remarques. Si je constate un défaut qui revient, par exemple un placement trop à droite, je donne un exercice précis à faire avec les parents.",
          ],
          [
            "J’explique au cousin qu’à 20 ans, l’AAC reste possible, mais elle demande au moins un an et 3 000 km avant l’examen. La conduite supervisée est plus souple : après la formation initiale et l’attestation, il conduit avec un accompagnateur au moins 1 000 km, sans durée minimum d’un an. Il peut aussi passer l’examen tout de suite après la formation initiale s’il est prêt.",
            "Je lui présente la conduite supervisée : formation initiale en auto-école, rendez-vous préalable avec l’accompagnateur, puis au moins 1 000 km de conduite accompagnée. C’est plus court que l’AAC, qui demande un an et 3 000 km. Je précise que l’AAC donne une période probatoire réduite à deux ans, alors que la conduite supervisée ne réduit pas cette période. Je lui laisse choisir selon ses besoins.",
            "Pour lui, la conduite supervisée est souvent le dispositif le plus pratique. Je lui explique les différences : moins de kilomètres minimum (1 000 km au lieu de 3 000 km) et pas de durée minimale d’un an. L’intérêt est le même : acquérir de l’expérience avant l’examen, sans payer beaucoup d’heures supplémentaires. Je lui propose un rendez-vous à {ae} pour faire son évaluation de départ.",
          ],
        ],
        corrige: [
          "Étapes exactes de l'AAC : formation initiale (20 h minimum), attestation de fin de formation initiale, rendez-vous préalable, conduite accompagnée.",
          "Durée et distance minimales exactes : 1 an et 3 000 km ; 2 rendez-vous pédagogiques ; examen dès 17 ans.",
          "Rôle de l'accompagnateur expliqué (accompagner sans faire de leçon) et formalités : accord de l'assureur, disque à l'arrière.",
          "Rendez-vous pédagogique organisé : recueil des trajets, conduite d'observation, bilan partagé, objectifs pour la suite.",
          "Conduite supervisée présentée correctement : après la formation initiale, 1 000 km minimum, sans réduction de la période probatoire.",
        ],
      },
      {
        titre: "Adapter la séance à un élève tendu",
        contexte:
          "Votre collègue vous transmet la fiche d'observation d'un élève fictif de 22 ans qui a 18 heures de conduite. Il commet des erreurs qui se répètent et paraît très tendu au volant. Vous prenez en charge sa prochaine leçon d'une heure.",
        consignes: [
          "Analysez les erreurs relevées et proposez des causes possibles.",
          "Décrivez comment vous travaillez le démarrage en côte pendant la séance.",
          "Expliquez comment vous faites progresser l'élève sur le contrôle de l'angle mort et le freinage.",
          "Indiquez comment vous communiquez avec l'élève pour réduire son stress.",
        ],
        visuel: "stressApprenant",
        legendeVisuel: "Fiche d'observation de l'élève sur trois séances : calage en côte, angle mort oublié, freinage tardif, « élève tendu, mains crispées ».",
        copie: [
          [
            "Les erreurs se répètent d’une séance à l’autre (calage et angle mort aux trois séances, freinage tardif aux séances 1 et 3), donc ce n’est pas un hasard. Le calage en côte vient sûrement d’un mauvais dosage de l’embrayage et de l’accélérateur, aggravé par la tension : quand on est crispé, on relâche trop vite. L’oubli de l’angle mort montre une prise d’information incomplète, peut-être parce que {eleve} se concentre trop sur les commandes. Le freinage tardif peut venir d’un manque d’anticipation. Le stress semble être un facteur commun aux trois erreurs.",
            "Je classe les erreurs : une erreur de maniement (calage en côte), une erreur de prise d’information (angle mort) et une erreur d’anticipation (freinage tardif). Mon hypothèse est que l’élève n’a pas encore automatisé le maniement, donc toute son attention part sur les pédales et il ne lui en reste plus pour observer. Le commentaire « mains crispées » confirme une forte tension. Je dois d’abord vérifier cette hypothèse en discutant avec lui.",
            "En lisant la fiche, je remarque que les erreurs touchent plusieurs compétences. Le calage relève de C1, l’angle mort et le freinage de C2. Les causes peuvent être techniques, mais aussi émotionnelles : peur de mal faire, peur du regard des autres usagers en côte. Je ne veux pas juger trop vite, donc je prévois de poser des questions à {eleve} au début de la leçon pour connaître son ressenti.",
          ],
          [
            "Je choisis d’abord une pente faible, dans une rue sans circulation. Je fais travailler le point de patinage à plat, puis en côte avec le frein de parking : l’élève trouve le patinage, accélère légèrement et desserre le frein. On répète plusieurs fois, avec mes consignes au début, puis sans. Quand c’est réussi, on passe à une pente un peu plus forte. Je félicite chaque réussite.",
            "Je fais un rappel sur le principe à l’arrêt : comment l’embrayage transmet la force du moteur et pourquoi la voiture recule en côte. Ensuite je fais faire des démarrages en côte sur un parking en pente, sans pression. {eleve} commente ce qu’il fait. Je lui donne un repère sonore : le régime moteur baisse légèrement quand on arrive au point de patinage. Je garde la double commande prête, mais je n’interviens pas.",
            "Je découpe l’exercice en petites étapes : frein de parking serré, première enclenchée, accélération légère, recherche du patinage, desserrage du frein. On fait chaque étape séparément, puis on enchaîne. Je fais varier le lieu seulement quand l’élève réussit trois démarrages de suite. Je lui explique que caler n’est pas grave : on remet le frein, on redémarre le moteur et on recommence calmement.",
          ],
          [
            "Pour l’angle mort, je crée une routine : rétroviseur intérieur, rétroviseur extérieur, contrôle de l’angle mort, clignotant, puis manœuvre. Je la fais répéter à chaque démarrage et chaque changement de voie, d’abord à voix haute. Pour le freinage, je travaille l’anticipation : je demande à {eleve} d’annoncer à l’avance ce qui pourrait l’obliger à ralentir, puis de commencer un freinage progressif plus tôt.",
            "Je fais un exercice sur parking pour montrer concrètement l’angle mort : je place un piéton (un collègue) à côté de la voiture et l’élève constate qu’il ne le voit pas dans les rétroviseurs. Ça marque beaucoup plus qu’une explication. Pour le freinage, je travaille des arrêts précis devant un repère, avec un freinage dégressif. Ensuite, en circulation, je lui demande de regarder plus loin pour anticiper.",
            "Je donne un seul objectif à la fois pour ne pas le surcharger. D’abord l’angle mort, avec des rappels systématiques au début et une diminution progressive. Une fois la routine installée, je travaille le freinage par la lecture de la route : feux, intersections, véhicules qui ralentissent. Je fais commenter à {eleve} ce qu’il voit, ce qui l’oblige à regarder loin. Je note dans le livret les progrès séance par séance.",
          ],
          [
            "Je commence la leçon par un moment de discussion, voiture arrêtée, pour lui demander comment il se sent et ce qui l’inquiète. Je parle calmement et je donne mes consignes à l’avance, jamais au dernier moment. Je souligne ses réussites, même petites. Je lui conseille de respirer lentement avant de démarrer et de desserrer ses mains sur le volant. Je lui rappelle que faire des erreurs fait partie de l’apprentissage.",
            "J’utilise un ton posé et des phrases courtes. J’évite les remarques négatives répétées, qui augmentent le stress. Quand il fait une erreur, je propose qu’on s’arrête pour en parler, au lieu de corriger en roulant. Je fixe avec {eleve} un objectif réaliste pour la séance, pour qu’il termine sur une réussite. À la fin, je lui demande ce qui l’a aidé, pour réutiliser ces éléments la prochaine fois.",
            "Je cherche d’abord à créer la confiance : j’explique le programme de la séance, je lui dis que la double commande est là pour la sécurité et qu’il peut demander une pause quand il veut. Pendant la conduite, je valorise ce qui va bien avant de parler des erreurs. Je choisis un parcours sans trop de difficultés au début. Si la tension monte, on s’arrête, on respire et on reprend.",
          ],
        ],
        corrige: [
          "Analyse qui distingue erreurs de maniement (C1), de prise d'information et d'anticipation (C2), avec le stress comme facteur commun.",
          "Hypothèses vérifiées auprès de l'élève avant de construire la séance.",
          "Démarrage en côte progressif : point de patinage, frein de parking, pente faible puis plus forte, répétition jusqu'à réussite.",
          "Routine d'observation (rétroviseurs, angle mort, clignotant) et travail de l'anticipation pour un freinage progressif.",
          "Un objectif à la fois et réduction progressive des aides.",
          "Communication bienveillante : consignes anticipées, valorisation des réussites, droit à l'erreur, pauses possibles.",
        ],
      },
    ],
    qcm: [
      [
        {
          question: "Sur le schéma, de quelles pédales l'enseignant dispose-t-il côté passager ?",
          options: [
            "Frein et accélérateur",
            "Accélérateur seulement",
            "Embrayage et frein",
            "Embrayage, frein et accélérateur",
          ],
          bonne: 2,
          explication: "Le véhicule-école est équipé d'une double commande de frein et d'embrayage.",
          visuel: "doubleCommande",
        },
        {
          question: "Sur le giratoire, combien de sorties la voiture-école laisse-t-elle passer avant de prendre la sienne ?",
          options: ["Deux", "Une", "Trois", "Aucune"],
          bonne: 0,
          explication: "Elle dépasse les sorties 1 et 2 avant de prendre la sortie 3.",
          visuel: "carrefourGiratoire",
        },
        {
          question: "Sur le giratoire, quel clignotant la voiture-école doit-elle mettre juste avant de prendre la sortie 3 ?",
          options: [
            "Le clignotant gauche",
            "Les feux de détresse",
            "Aucun clignotant",
            "Le clignotant droit",
          ],
          bonne: 3,
          explication: "On signale toujours la sortie d'un giratoire avec le clignotant droit.",
          visuel: "carrefourGiratoire",
        },
        {
          question: "Pourquoi le véhicule-école est-il équipé de rétroviseurs supplémentaires pour l'enseignant ?",
          options: [
            "Pour filmer la leçon",
            "Pour permettre à l'enseignant de surveiller l'arrière sans dépendre de l'élève",
            "Pour remplacer les rétroviseurs de l'élève",
            "Pour l'examen seulement",
          ],
          bonne: 1,
          explication: "L'enseignant doit avoir sa propre vision de l'environnement pour assurer la sécurité.",
        },
        {
          question: "Après avoir utilisé la double commande, l'enseignant doit d'abord :",
          options: [
            "Reprendre le volant jusqu'à la fin de la leçon",
            "Noter une faute éliminatoire",
            "Mettre la situation en sécurité, puis analyser avec l'élève ce qui s'est passé",
            "Continuer sans en parler pour ne pas stresser l'élève",
          ],
          bonne: 2,
          explication: "Une intervention doit être expliquée pour devenir un apprentissage.",
        },
        {
          question: "Lors de l'installation au poste de conduite, quel réglage doit précéder celui des rétroviseurs ?",
          options: ["Le réglage du siège", "Le réglage de la radio", "La mise du clignotant", "Le démarrage du moteur"],
          bonne: 0,
          explication: "Les rétroviseurs se règlent en fonction de la position du conducteur, donc après le siège.",
        },
        {
          question: "Pour un démarrage en côte avec frein de parking, l'élève desserre le frein :",
          options: [
            "Avant d'enclencher la première",
            "Une fois le point de patinage atteint avec une légère accélération",
            "Après avoir relâché complètement l'embrayage",
            "Moteur coupé",
          ],
          bonne: 1,
          explication: "Au point de patinage, le moteur retient le véhicule : on peut alors desserrer le frein.",
        },
        {
          question: "Le contrôle de l'angle mort se fait :",
          options: [
            "Uniquement dans le rétroviseur intérieur",
            "Seulement sur autoroute",
            "En regardant le tableau de bord",
            "Par un regard direct par-dessus l'épaule avant un déplacement latéral",
          ],
          bonne: 3,
          explication: "L'angle mort n'est pas visible dans les rétroviseurs : il faut tourner la tête.",
        },
        {
          question: "Une progression pédagogique en conduite consiste en général à aller :",
          options: [
            "Du trafic faible ou nul vers des situations de plus en plus complexes",
            "De l'autoroute vers le parking",
            "De la conduite de nuit vers la conduite de jour",
            "Du test d'examen vers la découverte du véhicule",
          ],
          bonne: 0,
          explication: "Le REMC suit cette logique, de C1 en trafic faible jusqu'à la conduite autonome en C4.",
        },
        {
          question: "Quel est le volume minimal de formation pratique pour le permis B en formation traditionnelle sur boîte manuelle ?",
          options: ["10 heures", "13 heures", "30 heures", "20 heures"],
          bonne: 3,
          explication: "La formation pratique au permis B comporte au moins 20 heures de conduite.",
        },
      ],
      [
        {
          question: "D'après la frise, quelle est la durée et la distance minimales de la conduite accompagnée ?",
          options: ["6 mois et 1 000 km", "1 an et 3 000 km", "2 ans et 5 000 km", "1 an et 1 000 km"],
          bonne: 1,
          explication: "L'AAC exige au moins un an et 3 000 km de conduite accompagnée.",
          visuel: "rendezVousPedagogique",
        },
        {
          question: "Combien de rendez-vous pédagogiques la frise prévoit-elle pendant la conduite accompagnée ?",
          options: ["Un", "Trois", "Deux", "Aucun"],
          bonne: 2,
          explication: "Deux rendez-vous pédagogiques jalonnent la période de conduite accompagnée.",
          visuel: "rendezVousPedagogique",
        },
        {
          question: "Sur la fiche d'observation, quelle erreur relève d'un défaut de prise d'information ?",
          options: [
            "L'oubli du contrôle de l'angle mort",
            "Le calage au démarrage en côte",
            "Les mains crispées",
            "Le freinage tardif",
          ],
          bonne: 0,
          explication: "Ne pas contrôler l'angle mort, c'est ne pas prélever une information indispensable.",
          visuel: "stressApprenant",
        },
        {
          question: "À partir de quel âge peut-on commencer l'apprentissage anticipé de la conduite ?",
          options: ["14 ans", "16 ans", "17 ans", "15 ans"],
          bonne: 3,
          explication: "L'AAC est accessible dès 15 ans.",
        },
        {
          question: "En conduite supervisée, quelle distance minimale faut-il parcourir avec l'accompagnateur ?",
          options: ["500 km", "1 000 km", "3 000 km", "Aucune distance minimale"],
          bonne: 1,
          explication: "La conduite supervisée impose au moins 1 000 km.",
        },
        {
          question: "L'accompagnateur en AAC doit être titulaire du permis B depuis au moins :",
          options: ["3 ans", "2 ans", "5 ans", "10 ans"],
          bonne: 2,
          explication: "L'accompagnateur doit détenir le permis B depuis au moins cinq ans sans interruption.",
        },
        {
          question: "Avant de débuter la conduite accompagnée, il faut notamment :",
          options: [
            "Obtenir l'accord de l'assureur du véhicule",
            "Passer l'examen pratique",
            "Changer de véhicule",
            "Faire valider le véhicule par la préfecture",
          ],
          bonne: 0,
          explication: "L'assureur doit donner son accord pour couvrir la conduite par l'élève.",
        },
        {
          question: "Quel signe distinctif doit être apposé à l'arrière du véhicule en conduite accompagnée ?",
          options: [
            "Un « A » rouge",
            "La plaque « AUTO-ÉCOLE »",
            "Un gilet sur la plage arrière",
            "Un disque « conduite accompagnée »",
          ],
          bonne: 3,
          explication: "Le disque « conduite accompagnée » informe les autres usagers.",
        },
        {
          question: "Le rendez-vous pédagogique a principalement pour but de :",
          options: [
            "Remplacer l'examen pratique",
            "Faire le point sur la progression de l'élève avec son accompagnateur",
            "Contrôler les papiers du véhicule",
            "Valider la fin de la formation initiale",
          ],
          bonne: 1,
          explication: "Il permet de repérer les mauvaises habitudes et de fixer des objectifs pour la suite.",
        },
        {
          question: "Face à un élève très stressé, quelle stratégie est la plus adaptée ?",
          options: [
            "Augmenter la difficulté pour l'habituer",
            "Corriger chaque erreur en roulant",
            "Fixer des objectifs atteignables et valoriser les réussites",
            "Raccourcir les bilans",
          ],
          bonne: 2,
          explication: "La réussite progressive renforce la confiance et diminue la tension.",
        },
      ],
    ],
  },
];
