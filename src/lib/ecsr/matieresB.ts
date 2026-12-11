import type { ECSRMatiereExercices } from "./types";

/**
 * TP ECSR (RNCP35329) — exercices IND 11, matières B :
 * évaluation des acquis, intervention d'un tiers, difficultés d'apprentissage, environnement routier.
 */
export const ECSR_MATIERES_B: ECSRMatiereExercices[] = [
  // ───────────────────────────────────────────────────────────────────────────
  // 1. Évaluer le degré d'acquisition des compétences des apprenants
  // ───────────────────────────────────────────────────────────────────────────
  {
    matiere: "Évaluer le degré d'acquisition des compétences des apprenants",
    pratiques: [
      {
        titre: "Faire le point sur le livret d'apprentissage d'un élève",
        contexte:
          "Vous êtes en entreprise à {ae}. Votre tuteur vous confie le suivi de {eleve}, qui a réalisé 22 h de conduite. Ses parents demandent s'il peut être inscrit rapidement à l'examen pratique. Vous disposez de la page de son livret d'apprentissage numérique.",
        consignes: [
          "Analysez la page du livret : situez le niveau de l'élève dans les 4 compétences du REMC.",
          "Proposez une évaluation formative pour la prochaine leçon afin de mesurer les progrès sur la compétence en cours.",
          "Rédigez ce que vous expliquez à l'élève et à ses parents sur la date de présentation à l'examen.",
        ],
        visuel: "livretREMC",
        legendeVisuel: "Livret d'apprentissage de l'élève après 22 h de conduite : C1 acquise, C2 en cours, C3 et C4 non abordées.",
        copie: [
          [
            "D'après le livret, {eleve} a validé la compétence C1 : il maîtrise le maniement du véhicule dans un trafic faible ou nul. La C2, appréhender la route et circuler dans des conditions normales, est en cours. Les compétences C3 et C4 ne sont pas encore abordées. Il a donc fait à peu près la moitié du chemin. Les 22 h réalisées dépassent le minimum réglementaire de 20 h, mais ce minimum ne suffit pas : ce sont les compétences acquises qui comptent, pas les heures.",
            "Je lis sur la page que la C1 est acquise et signée par l'enseignant. {eleve} sait démarrer, s'arrêter, tenir sa trajectoire et utiliser les commandes sans regarder. La C2 est en cours : il circule en ville mais doit encore progresser sur les intersections et le placement. C3 et C4 sont marquées « non abordé ». Je conclus que l'élève est en milieu de formation et qu'il ne peut pas encore être présenté à l'examen.",
            "Le livret montre une progression normale mais incomplète. Compétence 1 : acquise. Compétence 2 : en cours. Compétences 3 et 4 : pas encore travaillées. Avec 22 h, {eleve} a dépassé les 20 h obligatoires, ce qui rassure les parents, mais il lui reste à apprendre la circulation dans des conditions difficiles, le partage de la route et la conduite autonome. À ce stade, je ne peux pas dire qu'il est prêt pour l'épreuve pratique.",
          ],
          [
            "Pour la prochaine leçon, je prévois un parcours en agglomération avec plusieurs intersections, un giratoire et des changements de direction. J'observe trois points précis : la prise d'information avant l'intersection, le choix de la vitesse et le placement sur la chaussée. Je note ce que je vois sur une fiche, sans donner de note. À la fin, je demande d'abord à {eleve} ce qu'il pense de sa conduite, puis je compare avec mes observations.",
            "Je commence la séance par 10 minutes d'évaluation de départ sur un circuit connu, pour voir où en est {eleve} sur la C2. Ensuite je lui donne des consignes de direction au dernier moment pour vérifier s'il anticipe seul. Mes critères : regard loin devant, ralentissement avant la ligne, contrôle des rétroviseurs. C'est une évaluation formative : le but est de l'aider à progresser, pas de le sanctionner. Je reporte le résultat dans le livret.",
            "Mon évaluation formative portera sur les règles de priorité et l'insertion dans la circulation. Je choisis un itinéraire avec priorité à droite, stop et cédez-le-passage. Pour chaque situation je coche « réussi seul », « réussi avec aide » ou « non réussi ». Cela me donne une image claire de la C2. Pendant le trajet je parle peu pour qu'il agisse seul, et je fais le bilan à l'arrêt, dans un endroit calme.",
          ],
          [
            "J'explique aux parents que leur fils progresse bien : la première compétence est validée et la deuxième avance. Mais l'examen évalue une conduite autonome et sûre dans toutes les situations, ce qui correspond aux 4 compétences. Je leur montre le livret pour qu'ils voient ce qu'il reste. Je propose un nouveau point dans quelques leçons. Je reste positif avec {eleve} pour ne pas le décourager.",
            "Je dis à {eleve} et à ses parents que les heures ne suffisent pas : il faut que les compétences C2, C3 et C4 soient acquises. Le présenter trop tôt, c'est prendre le risque d'un échec, qui coûte du temps et de l'argent et qui fait perdre confiance. Je leur présente un petit plan : finir la C2, travailler la C3 avec les autres usagers, puis la C4 et un examen blanc. La date sera fixée après l'examen blanc.",
            "Je reçois la famille avec mon tuteur. Je commence par les points positifs : la maîtrise du véhicule est acquise. Ensuite j'explique avec le livret numérique ce qui reste à faire, compétence par compétence. Je précise que la décision de présenter l'élève se prend avec l'équipe de {ae} quand tout est acquis. Je réponds à leurs questions et je note dans le livret ce qui a été convenu.",
          ],
        ],
        corrige: [
          "Lecture juste du livret : C1 acquise, C2 en cours, C3 et C4 non abordées, 22 h réalisées.",
          "Rappel que les 20 h minimum ne valent pas aptitude : la présentation dépend des compétences acquises.",
          "Évaluation formative ciblée sur la C2 avec critères observables (prise d'information, vitesse, placement, priorités).",
          "Recueil de l'auto-évaluation de l'élève avant le retour de l'enseignant.",
          "Communication positive et argumentée avec l'élève et les parents, plan de progression et examen blanc avant inscription.",
          "Traçabilité : résultats et décisions reportés dans le livret d'apprentissage numérique.",
        ],
      },
      {
        titre: "Construire l'évaluation d'une séance « Aborder une intersection »",
        contexte:
          "Votre tuteur à {ae} vous remet la fiche de préparation de la séance de 60 minutes « Aborder une intersection ». Vous allez la conduire avec {eleve}, qui est en cours d'acquisition de la compétence C2. Il vous demande de détailler les moments d'évaluation.",
        consignes: [
          "Expliquez le rôle de la phase « évaluation de départ » de la fiche et comment vous la menez.",
          "Rédigez au moins trois critères observables permettant de dire que l'objectif est atteint.",
          "Décrivez la phase « bilan et livret » : ce que vous faites et ce que vous écrivez.",
        ],
        visuel: "scenarioSeance",
        legendeVisuel: "Fiche de préparation de la séance de 60 min « Aborder une intersection » avec ses 4 phases.",
        copie: [
          [
            "L'évaluation de départ dure 10 minutes. Elle sert à vérifier les prérequis et à voir le niveau réel de {eleve} ce jour-là, car il peut avoir oublié des choses depuis la dernière leçon. Je lui fais faire un petit parcours avec deux ou trois intersections simples, sans rien dire. J'observe et je note. Si les prérequis ne sont pas là, j'adapte la phase d'apprentissage au lieu de suivre la fiche à la lettre.",
            "Pour moi cette phase est un diagnostic. Après l'accueil et le rappel de 5 minutes, je demande à {eleve} de conduire 10 minutes sur un trajet que je connais bien. Je regarde s'il sait ralentir, regarder à gauche et à droite et s'arrêter à la ligne. Cela me permet de choisir les difficultés des 35 minutes de circulation : si c'est fragile je reste sur des carrefours calmes, si c'est bon je passe à des intersections plus chargées.",
            "La fiche prévoit 10 minutes d'évaluation de départ. Je l'utilise pour comparer ce qui est écrit dans le livret avec ce que je vois vraiment. Je pose aussi deux questions à l'élève : « Qu'est-ce qui te paraît difficile aux intersections ? » et « Qui est prioritaire quand il n'y a pas de panneau ? ». Avec ses réponses et mes observations, je fixe un objectif réaliste pour la suite de la séance.",
          ],
          [
            "Mes critères : 1) l'élève identifie le type d'intersection et le régime de priorité avant d'y arriver ; 2) il adapte sa vitesse pour pouvoir s'arrêter si nécessaire ; 3) il regarde dans toutes les directions au bon moment ; 4) il cède le passage quand il le doit et repart sans hésitation quand il est prioritaire. Chaque critère se voit en circulation, je peux donc le cocher sans interprétation.",
            "Je retiens trois critères observables. Premier critère : {eleve} annonce à voix haute la règle de priorité qui s'applique avant chaque intersection. Deuxième critère : il réduit sa vitesse de façon progressive et arrive au carrefour à une allure qui lui laisse le choix. Troisième critère : il contrôle à droite, à gauche, puis encore à droite avant de s'engager. L'objectif est atteint si les trois sont réussis sur la majorité des intersections.",
            "Pour que l'évaluation soit objective, j'écris des critères que l'on peut voir : contrôle des rétroviseurs avant de ralentir, position correcte sur la chaussée, regard porté loin vers l'intersection, arrêt complet au stop, respect du piéton engagé. Je note aussi si l'élève réussit seul ou avec mon aide, car ce n'est pas le même niveau d'acquisition. Je ne mets pas de critère vague comme « conduit bien ».",
          ],
          [
            "Les 10 dernières minutes, je m'arrête dans un endroit calme. Je demande d'abord à {eleve} ce qu'il a réussi et ce qui était difficile. Ensuite je donne mon avis avec des exemples précis du parcours. Nous fixons ensemble l'objectif de la prochaine leçon. Dans le livret numérique, je note la séance, l'objectif travaillé et le niveau atteint pour la C2, et l'élève peut consulter ces informations.",
            "Le bilan commence par l'auto-évaluation de l'élève, c'est important pour qu'il apprenne à analyser sa conduite. Puis je reprends mes critères un par un. Par exemple : « À la deuxième intersection tu as bien regardé à droite, mais tu es arrivé trop vite. » Je termine par un point positif et un conseil. Dans le livret, je coche « en cours » pour la C2 et j'ajoute un commentaire sur les intersections.",
            "Pour le bilan je fais simple : ce que l'élève a appris, ce qui reste à travailler, ce qu'on fera la prochaine fois. Je montre sur un schéma l'intersection où il a hésité. Ensuite je remplis le livret d'apprentissage : date, durée, thème « intersections », observations. Je ne valide pas la compétence tant que l'élève ne réussit pas seul dans des situations variées. Mon tuteur relit et signe.",
          ],
        ],
        corrige: [
          "Évaluation de départ = diagnostic des prérequis et du niveau du jour, qui conditionne l'adaptation de la séance.",
          "Critères observables et mesurables (prise d'information, régime de priorité, vitesse d'approche, placement, arrêt, respect des piétons).",
          "Distinction réussi seul / réussi avec aide pour situer le degré d'acquisition.",
          "Bilan commençant par l'auto-évaluation de l'élève, suivi d'un retour factuel de l'enseignant.",
          "Objectif de la prochaine leçon fixé avec l'élève.",
          "Mise à jour du livret d'apprentissage numérique sans valider la compétence prématurément.",
        ],
      },
      {
        titre: "Organiser un examen blanc avant l'épreuve pratique",
        contexte:
          "{eleve} a désormais travaillé les 4 compétences du REMC à {ae}. Avant de l'inscrire à l'examen pratique du permis B, votre tuteur vous demande de faire passer un examen blanc et d'utiliser la grille des compétences. Pendant l'examen blanc, l'élève ne cède pas le passage à un piéton engagé.",
        consignes: [
          "Décrivez comment vous organisez l'examen blanc pour qu'il ressemble à l'épreuve réelle.",
          "Expliquez comment la grille vous aide à décider si les compétences C3 et C4 sont acquises.",
          "Rédigez le débriefing de l'élève sur l'erreur du piéton et la décision qui en découle.",
        ],
        visuel: "grilleEvaluation",
        legendeVisuel: "Grille des 4 compétences du REMC utilisée pour l'examen blanc (Acquis / En cours / Non abordé).",
        copie: [
          [
            "Je préviens {eleve} à l'avance pour qu'il se prépare comme pour le vrai examen. Le jour J, je joue le rôle de l'inspecteur : je donne des consignes neutres, je ne l'aide pas et je ne parle pas pendant la conduite. Le parcours mélange ville, route et voies rapides, avec une partie en conduite autonome où il doit suivre une direction. Je n'utilise la double commande qu'en cas de danger. Je note tout et je débriefe seulement à la fin.",
            "Pour que l'examen blanc soit réaliste, je choisis un parcours qu'il ne connaît pas, proche du centre d'examen. Je commence par la vérification d'un élément du véhicule et une question, puis la conduite. Je ne fais aucun commentaire et je reste neutre, même s'il hésite. Je prévois aussi une manœuvre. Si je dois intervenir avec la double commande, je le note, car à l'examen une intervention de ce type serait grave.",
            "J'organise l'examen blanc dans les mêmes conditions que l'épreuve : durée proche, consignes formulées de façon neutre, itinéraire varié avec plusieurs types de routes et un moment de conduite autonome. Je me place comme un observateur. {eleve} sait que le but est de vérifier s'il est prêt, pas de le piéger. Après l'épreuve, je prends le temps de remplir la grille avant de parler avec lui.",
          ],
          [
            "Pour la C3, je regarde s'il circule dans des conditions difficiles et partage la route : insertion sur voie rapide, croisement en voie étroite, comportement envers les cyclistes et les piétons. Pour la C4, je regarde s'il conduit seul de façon sûre et économique : il choisit son itinéraire, anticipe, garde une vitesse adaptée. Je coche « Acquis » seulement si l'élève réussit de manière régulière et sans aide. Sinon je mets « En cours ».",
            "La grille me donne un cadre commun : chaque compétence a sa ligne et trois colonnes, Acquis, En cours, Non abordé. Je reprends mes notes et je les classe dans la bonne compétence. Par exemple, le refus de priorité au piéton concerne le partage de la route, donc la C3. L'autonomie et l'éco-conduite vont dans la C4. Comme ça ma décision repose sur des faits et pas sur une impression générale.",
            "Avec la grille je vérifie que les 4 compétences sont au même niveau. La C1 et la C2 sont acquises depuis longtemps. Pour la C3, l'oubli du piéton montre que le partage de la route n'est pas encore sûr, je mets donc « En cours ». Pour la C4, la conduite autonome était correcte et souple, je la coche « Acquis » mais je le confirmerai lors de la prochaine leçon.",
          ],
          [
            "Je commence par demander à {eleve} comment il a vécu l'examen blanc et s'il a remarqué un problème. Ensuite je reviens sur le passage piéton : le piéton était engagé, il devait lui céder le passage. Je lui explique que c'est une règle de sécurité pour un usager vulnérable et qu'à l'examen ce manquement serait éliminatoire. Je décide donc de reporter l'inscription et de faire deux leçons ciblées sur les usagers vulnérables.",
            "Je reste calme et factuel : « Au passage piéton de la rue principale, un piéton traversait et tu as continué. » Je lui demande ce qu'il a vu. Il répond qu'il regardait les voitures. On analyse ensemble la prise d'information : il faut aussi balayer les trottoirs et les passages piétons. Je lui dis que le reste de l'examen blanc était bon, mais qu'on ne peut pas l'inscrire tant que cette erreur grave n'est pas corrigée.",
            "Je commence par les points positifs, puis j'aborde le piéton. Je rappelle la règle : le conducteur doit céder le passage au piéton engagé ou qui montre l'intention de traverser. Je montre que c'est une erreur éliminatoire à l'examen et surtout un vrai danger. Avec mon tuteur, nous décidons de garder la C3 « En cours », de prévoir un travail spécifique et un nouvel examen blanc. {eleve} est déçu mais comprend.",
          ],
        ],
        corrige: [
          "Examen blanc dans des conditions proches de l'épreuve : consignes neutres, aucune aide, itinéraire varié, phase de conduite autonome.",
          "Double commande réservée au danger, toute intervention étant notée.",
          "Utilisation de la grille du REMC : chaque observation rattachée à une compétence, « Acquis » seulement si réussite régulière sans aide.",
          "Refus de priorité au piéton engagé = manquement grave au partage de la route (C3), éliminatoire à l'examen.",
          "Débriefing factuel commençant par l'avis de l'élève, avec explication de la règle et de son enjeu de sécurité.",
          "Décision argumentée : report de l'inscription, remédiation ciblée, nouvel examen blanc.",
        ],
      },
    ],
    qcm: [
      [
        {
          question: "Quel est le but principal d'une évaluation formative en leçon de conduite ?",
          options: [
            "Attribuer une note définitive à l'élève",
            "Aider l'élève à progresser en lui montrant où il en est",
            "Décider seul de la date d'examen",
            "Classer les élèves entre eux",
          ],
          bonne: 1,
          explication: "L'évaluation formative accompagne l'apprentissage : elle situe l'élève pour l'aider à progresser, sans le sanctionner.",
        },
        {
          question: "Combien de compétences comporte la grille présentée ?",
          options: ["3", "4", "5", "6"],
          bonne: 1,
          explication: "La grille reprend les 4 compétences du REMC, de C1 à C4.",
          visuel: "grilleEvaluation",
        },
        {
          question: "Dans la grille, quelle compétence s'intitule « Circuler dans des conditions difficiles et partager la route avec les autres usagers » ?",
          options: ["C1", "C2", "C3", "C4"],
          bonne: 2,
          explication: "C'est l'intitulé de la compétence C3 du REMC.",
          visuel: "grilleEvaluation",
        },
        {
          question: "Combien d'heures de conduite l'élève du livret a-t-il réalisées ?",
          options: ["20 h", "13 h", "30 h", "22 h"],
          bonne: 3,
          explication: "La page du livret indique 22 h de conduite réalisées.",
          visuel: "livretREMC",
        },
        {
          question: "Quel est le nombre minimal d'heures de conduite avant de présenter l'examen du permis B sur boîte manuelle ?",
          options: ["20 h", "10 h", "25 h", "35 h"],
          bonne: 0,
          explication: "La réglementation impose au moins 20 h de conduite pour le permis B sur boîte manuelle.",
        },
        {
          question: "Quel est le seuil de réussite à l'épreuve théorique générale (ETG) ?",
          options: ["30 bonnes réponses sur 40", "35 bonnes réponses sur 40", "38 bonnes réponses sur 40", "40 bonnes réponses sur 40"],
          bonne: 1,
          explication: "L'ETG comporte 40 questions et il faut au moins 35 bonnes réponses.",
        },
        {
          question: "Sous quelle forme le livret d'apprentissage doit-il aujourd'hui être tenu ?",
          options: ["Papier uniquement", "Au choix de l'élève", "Sous forme numérique", "Il n'est plus obligatoire"],
          bonne: 2,
          explication: "Le livret d'apprentissage numérique est obligatoire et suit la progression de l'élève.",
        },
        {
          question: "Lequel de ces critères d'évaluation est réellement observable ?",
          options: [
            "L'élève conduit bien",
            "L'élève est à l'aise",
            "L'élève a compris les priorités",
            "L'élève contrôle le rétroviseur intérieur avant de ralentir",
          ],
          bonne: 3,
          explication: "Un critère observable décrit un comportement visible, sans interprétation.",
        },
        {
          question: "Pourquoi demander à l'élève de s'auto-évaluer en fin de leçon ?",
          options: [
            "Pour développer sa capacité à analyser sa propre conduite",
            "Pour gagner du temps sur le bilan",
            "Pour qu'il remplisse lui-même le livret",
            "Pour éviter de donner son avis",
          ],
          bonne: 0,
          explication: "L'auto-évaluation prépare l'autonomie visée par la compétence C4.",
        },
        {
          question: "Une évaluation sommative sert surtout à :",
          options: [
            "Découvrir les prérequis en début de séance",
            "Corriger une erreur pendant la conduite",
            "Faire le bilan de ce qui est acquis à la fin d'une étape",
            "Motiver l'élève par des encouragements",
          ],
          bonne: 2,
          explication: "L'évaluation sommative dresse un bilan des acquis à l'issue d'une étape ou d'une formation.",
        },
      ],
      [
        {
          question: "D'après le livret, quelle compétence est en cours d'acquisition ?",
          options: ["C1", "C2", "C3", "C4"],
          bonne: 1,
          explication: "Le livret indique C1 acquise, C2 en cours, C3 et C4 non abordées.",
          visuel: "livretREMC",
        },
        {
          question: "Dans la grille, quelle colonne coche-t-on pour une compétence jamais travaillée ?",
          options: ["Acquis", "En cours", "Non abordé", "Aucune colonne"],
          bonne: 2,
          explication: "La colonne « Non abordé » signale une compétence qui n'a pas encore été travaillée.",
          visuel: "grilleEvaluation",
        },
        {
          question: "Combien de temps la fiche prévoit-elle pour l'apprentissage en circulation ?",
          options: ["10 min", "5 min", "60 min", "35 min"],
          bonne: 3,
          explication: "La fiche prévoit 35 minutes d'apprentissage en circulation sur 60 minutes.",
          visuel: "scenarioSeance",
        },
        {
          question: "À quel moment réalise-t-on une évaluation diagnostique ?",
          options: [
            "Avant un apprentissage, pour situer l'élève",
            "Uniquement le jour de l'examen",
            "Après l'obtention du permis",
            "Seulement si l'élève échoue",
          ],
          bonne: 0,
          explication: "L'évaluation diagnostique se fait au départ pour adapter la formation au niveau réel.",
        },
        {
          question: "Une évaluation critériée consiste à :",
          options: [
            "Comparer l'élève aux autres élèves de l'auto-école",
            "Mesurer la performance par rapport à des critères définis à l'avance",
            "Noter la rapidité de l'élève",
            "Donner une appréciation générale",
          ],
          bonne: 1,
          explication: "On évalue l'élève par rapport à des critères fixés, pas par rapport aux autres.",
        },
        {
          question: "Combien de temps le bénéfice de l'ETG reste-t-il valable ?",
          options: ["1 an", "3 ans", "5 ans", "10 ans"],
          bonne: 2,
          explication: "Le code est valable 5 ans, dans la limite de 5 présentations à l'épreuve pratique.",
        },
        {
          question: "Qui conduit l'examen pratique du permis B ?",
          options: [
            "L'enseignant de l'auto-école",
            "Un inspecteur du permis de conduire et de la sécurité routière",
            "Un agent de police",
            "Le directeur de l'auto-école",
          ],
          bonne: 1,
          explication: "L'épreuve est évaluée par un inspecteur du permis de conduire et de la sécurité routière (IPCSR).",
        },
        {
          question: "Quel retour est le plus utile pour l'élève après une intersection ratée ?",
          options: [
            "« C'était nul, recommence. »",
            "« Tu n'es pas fait pour conduire. »",
            "« Il faut faire attention. »",
            "« Tu es arrivé trop vite : ralentis plus tôt pour avoir le temps de regarder à droite. »",
          ],
          bonne: 3,
          explication: "Un retour efficace décrit le fait observé et propose une action précise.",
        },
        {
          question: "Sur quoi repose la décision de présenter un élève à l'examen pratique ?",
          options: [
            "Sur l'acquisition des 4 compétences du REMC",
            "Sur le nombre d'heures payées",
            "Sur la demande des parents",
            "Sur les places disponibles à l'examen",
          ],
          bonne: 0,
          explication: "L'élève est présenté quand les compétences du REMC sont acquises, pas selon des critères extérieurs.",
        },
        {
          question: "Qui peut consulter les informations du livret d'apprentissage numérique en plus de l'enseignant ?",
          options: [
            "Personne d'autre",
            "Uniquement l'inspecteur le jour de l'examen",
            "L'élève, qui suit sa propre progression",
            "Les autres élèves de l'auto-école",
          ],
          bonne: 2,
          explication: "Le livret numérique permet à l'élève de suivre sa progression dans les compétences.",
        },
      ],
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 2. Encadrer et faciliter l'intervention d'un tiers dans une situation d'apprentissage
  // ───────────────────────────────────────────────────────────────────────────
  {
    matiere: "Encadrer et faciliter l'intervention d'un tiers dans une situation d'apprentissage",
    pratiques: [
      {
        titre: "Animer le rendez-vous préalable de l'apprentissage anticipé",
        contexte:
          "{eleve}, 16 ans, termine sa formation initiale en apprentissage anticipé de la conduite (AAC) à {ae}. Son père sera son accompagnateur. Votre tuteur vous demande de préparer et d'animer avec lui le rendez-vous préalable.",
        consignes: [
          "À l'aide de la frise, situez l'élève dans le parcours AAC et indiquez les conditions déjà remplies.",
          "Listez ce que vous vérifiez et expliquez à l'accompagnateur avant le départ en conduite accompagnée.",
          "Rédigez les consignes de sécurité que vous donnez à l'accompagnateur pendant la séance commune.",
        ],
        visuel: "rendezVousPedagogique",
        legendeVisuel: "Frise du parcours AAC : formation initiale, attestation, rendez-vous préalable, conduite accompagnée, 2 rendez-vous pédagogiques, examen.",
        copie: [
          [
            "{eleve} est à la fin de la formation initiale. Il avait au moins 15 ans en commençant l'AAC, il a obtenu le code et il a fait au moins les 20 h de conduite obligatoires. L'enseignant va lui délivrer l'attestation de fin de formation initiale. L'étape suivante sur la frise est le rendez-vous préalable avec son père. Ensuite commencera la conduite accompagnée, d'au moins un an et 3 000 km, avec deux rendez-vous pédagogiques, puis l'examen pratique possible dès 17 ans.",
            "Sur la frise, l'élève se trouve entre l'attestation de fin de formation initiale et le rendez-vous préalable. Les conditions remplies sont : âge minimum de 15 ans, code obtenu, formation initiale de 20 h minimum validée par l'enseignant. Il reste toute la phase de conduite accompagnée : un an minimum et 3 000 km minimum, ponctuée de deux rendez-vous pédagogiques à {ae}. Il pourra passer l'examen pratique à partir de 17 ans.",
            "{eleve} a fini la partie qui se passe avec nous à l'auto-école : code et formation initiale de 20 h au minimum. Mon tuteur considère qu'il a le niveau, donc il reçoit l'attestation. Maintenant on fait le rendez-vous préalable, qui marque le passage à la conduite accompagnée. Je lui rappelle la suite : au moins 1 an et 3 000 km avec son père, deux rendez-vous pédagogiques, et l'examen dès ses 17 ans.",
          ],
          [
            "Je vérifie que le père a le permis B depuis au moins 5 ans sans interruption et que l'assureur a donné son accord pour la conduite accompagnée. Je lui explique son rôle : il n'est pas enseignant, il accompagne, rassure et fait pratiquer. Je lui présente le livret d'apprentissage et la façon de noter les trajets et les kilomètres. Je rappelle aussi le disque « conduite accompagnée » à placer à l'arrière du véhicule.",
            "Avant le départ, je contrôle trois choses : le permis de l'accompagnateur, qui doit dater d'au moins 5 ans, l'attestation d'assurance avec l'extension AAC, et la présence du disque à l'arrière de la voiture. Ensuite j'explique au père comment se passe la conduite accompagnée, les rendez-vous pédagogiques et l'intérêt de varier les trajets : ville, route, nuit, pluie. Je lui laisse mes coordonnées en cas de question.",
            "Je commence par les papiers : permis B du père, obtenu depuis plus de 5 ans, et accord écrit de l'assurance. Je lui explique qu'il est bénévole et qu'il ne remplace pas l'enseignant : il fait pratiquer {eleve} sur des trajets réguliers. Je lui montre ce que l'élève sait déjà faire, grâce au livret, et ce qui reste fragile. Je termine par l'affichage du disque « conduite accompagnée » à l'arrière.",
          ],
          [
            "Pendant la séance commune, je donne ces consignes au père : rester calme et parler doucement, donner les directions assez tôt, ne jamais toucher au volant sauf urgence, éviter les longues discussions dans les situations difficiles. Je lui conseille de commencer par des trajets connus, sans forte circulation, puis d'augmenter la difficulté. Je lui rappelle qu'il n'a pas de pédale de frein et qu'il doit donc anticiper plus que moi.",
            "Je lui explique que sa voiture n'a pas de double commande. Il doit donc observer loin devant et prévenir {eleve} avant que la situation devienne dangereuse. Je lui donne quelques règles : pas de téléphone, pas de reproches pendant la conduite, faire le point à l'arrêt, éviter de rouler quand l'élève est fatigué. Je montre aussi comment donner une consigne claire : « Au prochain carrefour, à droite. »",
            "Mes consignes au père sont simples. Avant de partir, vérifier ensemble les réglages du siège et des rétroviseurs. En roulant, annoncer les changements de direction à l'avance et ne pas crier en cas d'erreur. Si une situation devient risquée, demander calmement de ralentir et de s'arrêter. Après chaque trajet, parler de ce qui s'est bien passé et noter les kilomètres. Je lui conseille d'augmenter les difficultés petit à petit.",
          ],
        ],
        corrige: [
          "Situation juste sur la frise : fin de formation initiale (20 h minimum, ETG obtenue), attestation, puis rendez-vous préalable.",
          "Rappel de la suite : conduite accompagnée d'au moins 1 an et 3 000 km, 2 rendez-vous pédagogiques, examen dès 17 ans.",
          "Vérification de l'accompagnateur : permis B depuis au moins 5 ans sans interruption, accord de l'assureur.",
          "Disque « conduite accompagnée » à l'arrière du véhicule, rôle bénévole de l'accompagnateur.",
          "Consignes de sécurité adaptées à un véhicule sans double commande : anticipation, consignes claires et précoces, calme, débriefing à l'arrêt.",
          "Progressivité des trajets et suivi via le livret d'apprentissage.",
        ],
      },
      {
        titre: "Expliquer le véhicule-école à un accompagnateur en conduite supervisée",
        contexte:
          "{eleve}, 19 ans, va commencer la conduite supervisée après sa formation initiale à {ae}. Sa mère assiste à une leçon depuis la banquette arrière. Elle s'inquiète : sa propre voiture n'est pas équipée comme le véhicule-école. Vous lui répondez à la fin de la leçon.",
        consignes: [
          "À partir du schéma, expliquez à la mère les équipements spécifiques du véhicule-école et leur utilité.",
          "Donnez-lui au moins quatre consignes de sécurité adaptées à une voiture sans double commande.",
          "Présentez-lui les conditions de la conduite supervisée.",
        ],
        visuel: "doubleCommande",
        legendeVisuel: "Poste de conduite du véhicule-école vu de dessus : pédales de l'élève, pédales de l'enseignant, rétroviseurs supplémentaires.",
        copie: [
          [
            "Je montre le schéma à la mère de {eleve}. Côté passager, l'enseignant dispose de deux pédales : un frein et un embrayage. Le frein permet de ralentir ou d'arrêter la voiture si l'élève ne réagit pas, l'embrayage permet d'éviter de caler ou de débrayer en urgence. J'ai aussi des rétroviseurs supplémentaires, intérieur et extérieur, pour voir ce qui se passe derrière. La plaque « AUTO-ÉCOLE » prévient les autres usagers.",
            "Sur le schéma on voit deux postes. L'élève a les trois pédales habituelles : embrayage, frein et accélérateur. L'enseignant a seulement un frein et un embrayage, il n'a pas d'accélérateur car il n'a pas à faire avancer la voiture. Je dispose aussi de rétroviseurs en plus pour surveiller l'arrière comme l'élève. Tout cela permet d'apprendre en sécurité au début, quand l'élève fait encore beaucoup d'erreurs.",
            "J'explique que le véhicule-école est obligatoirement équipé d'une double commande de frein et d'embrayage. Je m'en sers rarement, seulement si la sécurité est en jeu. Les rétroviseurs supplémentaires me permettent de vérifier ce que l'élève devrait voir. La plaque sur le toit signale aux autres conducteurs qu'il s'agit d'un apprentissage. Votre voiture n'a rien de tout ça, c'est pour cela qu'on ne commence pas la conduite supervisée sans formation initiale.",
          ],
          [
            "Mes quatre consignes : 1) bien regarder loin devant pour prévenir {eleve} avant le danger ; 2) donner les directions tôt et clairement ; 3) choisir au début des trajets calmes et connus ; 4) en cas de doute, demander de ralentir puis de s'arrêter dans un endroit sûr. J'ajoute de ne pas utiliser le téléphone et de garder une ambiance calme dans la voiture.",
            "Sans double commande, la sécurité passe par l'anticipation. Je conseille à la mère de ne pas laisser son fils rouler fatigué, de régler les rétroviseurs extérieurs de façon à voir les deux côtés, de garder ses remarques pour l'arrêt et de ne jamais saisir le volant brusquement. Je lui dis aussi d'éviter au début les heures de pointe et les grands axes. Ce sont les situations où une erreur se rattrape mal.",
            "Je lui propose une petite liste : régler ensemble siège et rétroviseurs avant de partir ; annoncer les changements de direction au moins un carrefour à l'avance ; rappeler les distances de sécurité ; ne pas discuter de sujets qui fâchent pendant la conduite ; faire une pause si son fils est stressé. Si une situation devient dangereuse, elle doit dire d'une voix ferme mais calme : « Ralentis, arrête-toi à droite. »",
          ],
          [
            "La conduite supervisée est possible à partir de 18 ans, après la formation initiale à l'auto-école. Il faut rouler au moins 1 000 km avec l'accompagnateur. L'accompagnateur doit avoir le permis B depuis au moins 5 ans sans interruption, et l'assurance doit être prévenue et d'accord. Il y a un rendez-vous préalable avec l'enseignant avant de commencer. Le disque « conduite accompagnée » doit être collé à l'arrière.",
            "J'explique que {eleve} a 19 ans, il entre donc dans le cadre de la conduite supervisée qui commence à 18 ans. Les étapes : formation initiale à {ae}, rendez-vous préalable avec elle, puis au moins 1 000 km de conduite ensemble. Elle doit avoir son permis B depuis au moins 5 ans et l'accord de son assurance. Ensuite son fils pourra se présenter à l'examen pratique.",
            "Je résume les conditions : avoir au moins 18 ans et avoir fini la formation initiale à l'auto-école, faire un rendez-vous préalable, puis parcourir au minimum 1 000 km. L'accompagnatrice doit avoir le permis B depuis 5 ans au moins et l'accord de l'assureur. Le disque est obligatoire à l'arrière de la voiture. Je lui conseille de varier les trajets pour que les 1 000 km servent vraiment à progresser.",
          ],
        ],
        corrige: [
          "Double commande de frein et d'embrayage côté enseignant, sans accélérateur.",
          "Rétroviseurs intérieur et extérieur supplémentaires et plaque « AUTO-ÉCOLE » : rôle de sécurité et de signalement.",
          "Consignes pour un véhicule sans double commande : anticipation, consignes précoces, trajets progressifs, arrêt en cas de doute, pas de geste brusque sur le volant.",
          "Conduite supervisée : dès 18 ans, après la formation initiale, rendez-vous préalable, 1 000 km minimum.",
          "Accompagnateur titulaire du permis B depuis au moins 5 ans sans interruption, accord de l'assureur, disque à l'arrière.",
          "Ton rassurant et pédagogique envers le tiers.",
        ],
      },
      {
        titre: "Conduire le premier rendez-vous pédagogique d'un élève en AAC",
        contexte:
          "{eleve} est en conduite accompagnée depuis plusieurs mois avec sa tante, son accompagnatrice. Ils viennent à {ae} pour le premier rendez-vous pédagogique. Pendant la partie conduite, la tante fait plusieurs remarques sèches à l'élève, qui se crispe.",
        consignes: [
          "Présentez le déroulement que vous prévoyez pour ce rendez-vous pédagogique.",
          "Expliquez comment vous recueillez le point de vue de l'accompagnatrice et de l'élève.",
          "Indiquez comment vous gérez les remarques sèches de l'accompagnatrice et ce que vous lui conseillez.",
          "Précisez ce que vous notez à l'issue du rendez-vous.",
        ],
        copie: [
          [
            "Je prévois d'abord un temps d'échange avec {eleve} et sa tante : kilomètres parcourus, types de trajets, difficultés rencontrées. Ensuite une partie en circulation où l'élève conduit le véhicule-école et où l'accompagnatrice observe. Je termine par un bilan à trois, avec des objectifs pour la suite de la conduite accompagnée. Le but est de vérifier la progression et de corriger les mauvaises habitudes avant qu'elles s'installent.",
            "Le rendez-vous se fait en trois temps. Accueil et questions : où en est-on, combien de kilomètres, quelles situations n'ont pas encore été vues. Conduite sur un parcours varié pour observer l'élève dans des conditions réelles. Puis débriefing commun, où je donne des conseils concrets à l'élève et à l'accompagnatrice. J'ai prévu le livret pour vérifier les trajets notés. Je termine en fixant des objectifs clairs.",
            "Je commence par consulter le livret et le carnet de trajets. Je pose ensuite quelques questions à {eleve} sur les règles et les situations difficiles. La partie pratique se fait sur un itinéraire qui inclut une voie rapide et un centre-ville. À la fin, on fait un bilan et on fixe deux ou trois objectifs pour la période jusqu'au second rendez-vous pédagogique.",
          ],
          [
            "Je pose des questions ouvertes : « Comment se passent les trajets ? », « Qu'est-ce qui vous inquiète ? ». J'écoute sans couper et je reformule pour vérifier que j'ai bien compris. Je demande d'abord à l'élève, puis à sa tante, pour que chacun puisse s'exprimer. Je fais attention à ne pas prendre parti. Cette écoute active me permet de repérer les tensions et les besoins.",
            "Je prends l'accompagnatrice et {eleve} séparément quelques minutes, puis ensemble. Séparément, chacun parle plus librement : l'élève dit que sa tante s'énerve, la tante dit qu'il roule trop vite en ville. Ensemble, je reformule les deux points de vue de façon neutre et je montre qu'ils ont le même objectif : que l'élève devienne un conducteur sûr. Cela permet de passer à la conduite dans un climat plus calme.",
            "J'utilise le carnet de trajets comme support pour lancer la discussion. Je demande à la tante de décrire un trajet récent qui s'est bien passé et un qui a été difficile. Puis je demande à l'élève comment il a vécu ces mêmes trajets. Je note les mots importants et je reformule. Quand les avis sont différents, je ne tranche pas tout de suite, j'attends la partie conduite pour observer.",
          ],
          [
            "Pendant la conduite, je ne contredis pas la tante devant l'élève, mais je prends la parole calmement pour donner moi-même la consigne. À l'arrêt, je lui explique que les remarques sèches augmentent le stress et que l'élève fait plus d'erreurs quand il est crispé. Je lui propose de formuler les consignes à l'avance et de garder les critiques pour l'arrêt, en commençant par ce qui va bien.",
            "Je demande une pause sur un parking. J'explique à la tante, sans la juger, que j'ai remarqué que {eleve} se tendait après ses remarques. Je lui montre comment dire la même chose autrement : au lieu de « Mais freine ! », dire plus tôt « Le feu est orange, prépare-toi à t'arrêter ». Je lui conseille de valoriser les progrès. Elle accepte d'essayer sur la fin du parcours.",
            "Je reste neutre et je valorise son engagement : accompagner pendant un an demande du temps. Ensuite je lui explique le lien entre le ton employé et la concentration de l'élève. Je lui donne trois conseils : anticiper les consignes, parler calmement, faire le bilan à l'arrêt. Je lui propose de m'appeler si une situation la met en difficulté. Je l'implique ainsi au lieu de la mettre en faute.",
          ],
          [
            "J'inscris dans le livret la date du rendez-vous, le kilométrage parcouru, les points forts et les points à travailler. Je note les objectifs fixés avec l'élève et l'accompagnatrice, par exemple la conduite de nuit et l'insertion sur voie rapide. Mon tuteur vérifie et signe. Ce suivi permettra de comparer lors du second rendez-vous pédagogique. J'ajoute un mot sur la bonne collaboration avec l'accompagnatrice.",
            "À la fin, je complète le livret : kilomètres réalisés, situations vues et non vues, conseils donnés à l'accompagnatrice. J'ajoute les deux objectifs décidés ensemble : maîtriser la vitesse en agglomération et varier les conditions de circulation. Je remets une copie des conseils à la tante pour qu'elle les garde en tête pendant les trajets. Je vérifie aussi que l'élève a bien compris ces objectifs.",
            "Je note dans le livret d'apprentissage le compte rendu du rendez-vous pédagogique : progression sur les 4 compétences, difficultés observées, objectifs pour la suite. Je précise aussi qu'un conseil de communication a été donné à l'accompagnatrice. Je m'assure que {eleve} a bien compris ce qu'il doit travailler avant le prochain rendez-vous. Mon tuteur relit le compte rendu avant de le valider, et je garde une copie de nos notes pour préparer le second rendez-vous.",
          ],
        ],
        corrige: [
          "Déroulement structuré : échange initial, conduite observée, bilan commun et objectifs.",
          "Écoute active : questions ouvertes, reformulation, neutralité, expression de chaque partie.",
          "Gestion du tiers sans le disqualifier devant l'élève : échange à l'arrêt, explication du lien stress/erreurs.",
          "Conseils concrets à l'accompagnateur : consignes anticipées, ton calme, critiques à l'arrêt, valorisation des progrès.",
          "Traçabilité dans le livret : kilométrage, points forts et axes de travail, objectifs jusqu'au second rendez-vous.",
        ],
      },
    ],
    qcm: [
      [
        {
          question: "À partir de quel âge peut-on commencer l'apprentissage anticipé de la conduite (AAC) ?",
          options: ["14 ans", "15 ans", "16 ans", "17 ans"],
          bonne: 1,
          explication: "L'AAC est accessible dès 15 ans.",
        },
        {
          question: "Selon la frise, quelle est la durée minimale de la conduite accompagnée ?",
          options: ["6 mois", "18 mois", "1 an", "2 ans"],
          bonne: 2,
          explication: "La conduite accompagnée dure au moins 1 an.",
          visuel: "rendezVousPedagogique",
        },
        {
          question: "Selon la frise, quelle distance minimale faut-il parcourir en conduite accompagnée ?",
          options: ["1 000 km", "2 000 km", "5 000 km", "3 000 km"],
          bonne: 3,
          explication: "La conduite accompagnée impose au moins 3 000 km.",
          visuel: "rendezVousPedagogique",
        },
        {
          question: "Depuis combien de temps l'accompagnateur doit-il être titulaire du permis B ?",
          options: ["Au moins 5 ans sans interruption", "Au moins 2 ans", "Au moins 3 ans", "Au moins 10 ans"],
          bonne: 0,
          explication: "L'accompagnateur doit avoir le permis B depuis au moins 5 ans sans interruption.",
        },
        {
          question: "Sur le schéma, quelles pédales l'enseignant possède-t-il côté passager ?",
          options: [
            "Frein et accélérateur",
            "Embrayage et frein",
            "Les trois pédales",
            "Uniquement le frein",
          ],
          bonne: 1,
          explication: "Le véhicule-école dispose d'une double commande de frein et d'embrayage.",
          visuel: "doubleCommande",
        },
        {
          question: "Où doit être placé le disque « conduite accompagnée » ?",
          options: [
            "Sur le pare-brise avant",
            "Sur le toit",
            "À l'arrière du véhicule",
            "Il n'est pas obligatoire",
          ],
          bonne: 2,
          explication: "Le disque est apposé à l'arrière du véhicule pour informer les autres usagers.",
        },
        {
          question: "À partir de quel âge la conduite supervisée est-elle possible ?",
          options: ["16 ans", "17 ans", "21 ans", "18 ans"],
          bonne: 3,
          explication: "La conduite supervisée est ouverte dès 18 ans, après la formation initiale.",
        },
        {
          question: "Quelle distance minimale doit être parcourue en conduite supervisée ?",
          options: ["1 000 km", "500 km", "3 000 km", "Aucune distance minimale"],
          bonne: 0,
          explication: "La conduite supervisée impose au moins 1 000 km.",
        },
        {
          question: "L'accompagnateur peut-il être rémunéré pour accompagner l'élève ?",
          options: [
            "Oui, s'il est déclaré",
            "Oui, par l'auto-école",
            "Non, il est bénévole",
            "Oui, s'il est enseignant",
          ],
          bonne: 2,
          explication: "L'accompagnement en AAC ou en conduite supervisée est bénévole.",
        },
        {
          question: "Que doit-on obtenir de l'assureur du véhicule avant de commencer ?",
          options: [
            "Rien, l'assurance couvre automatiquement",
            "Son accord pour la conduite accompagnée",
            "Une attestation de l'auto-école",
            "Une franchise spéciale",
          ],
          bonne: 1,
          explication: "L'assureur doit être informé et donner son accord.",
        },
      ],
      [
        {
          question: "D'après la frise, combien de rendez-vous pédagogiques comporte la conduite accompagnée ?",
          options: ["1", "3", "2", "4"],
          bonne: 2,
          explication: "La conduite accompagnée comporte 2 rendez-vous pédagogiques.",
          visuel: "rendezVousPedagogique",
        },
        {
          question: "D'après la frise, quel document précède le rendez-vous préalable ?",
          options: [
            "Le permis provisoire",
            "L'attestation de fin de formation initiale",
            "Le certificat d'examen",
            "Le relevé de points",
          ],
          bonne: 1,
          explication: "L'attestation de fin de formation initiale ouvre l'accès au rendez-vous préalable.",
          visuel: "rendezVousPedagogique",
        },
        {
          question: "Sur le schéma, quel équipement permet à l'enseignant de surveiller l'arrière du véhicule ?",
          options: [
            "La plaque « AUTO-ÉCOLE »",
            "La pédale de frein",
            "La pédale d'embrayage",
            "Les rétroviseurs supplémentaires",
          ],
          bonne: 3,
          explication: "L'enseignant dispose de rétroviseurs intérieur et extérieur supplémentaires.",
          visuel: "doubleCommande",
        },
        {
          question: "D'après la frise, à partir de quel âge un élève en AAC peut-il passer l'examen pratique ?",
          options: ["17 ans", "16 ans", "18 ans", "15 ans"],
          bonne: 0,
          explication: "En AAC, l'examen pratique peut être passé dès 17 ans.",
          visuel: "rendezVousPedagogique",
        },
        {
          question: "Quelle est la durée de la période probatoire après un permis obtenu par l'AAC ?",
          options: ["1 an", "2 ans", "3 ans", "5 ans"],
          bonne: 1,
          explication: "La période probatoire est réduite à 2 ans après l'AAC, contre 3 ans en formation classique.",
        },
        {
          question: "Combien de points comporte un permis probatoire au départ ?",
          options: ["12", "8", "6", "3"],
          bonne: 2,
          explication: "Le permis probatoire démarre avec 6 points.",
        },
        {
          question: "Qu'est-ce que l'écoute active avec un accompagnateur ?",
          options: [
            "Donner son avis le plus vite possible",
            "Répondre à sa place",
            "Prendre des notes sans le regarder",
            "Écouter sans interrompre, questionner et reformuler",
          ],
          bonne: 3,
          explication: "L'écoute active repose sur l'attention, les questions ouvertes et la reformulation.",
        },
        {
          question: "La conduite encadrée concerne :",
          options: [
            "Les élèves de lycée professionnel préparant un diplôme du transport routier",
            "Les conducteurs ayant perdu tous leurs points",
            "Les élèves de plus de 25 ans",
            "Les titulaires d'un permis étranger",
          ],
          bonne: 0,
          explication: "La conduite encadrée est réservée aux élèves préparant un diplôme professionnel du transport routier.",
        },
        {
          question: "Sur autoroute limitée à 130 km/h, quelle vitesse maximale s'applique à un jeune conducteur en période probatoire ?",
          options: ["100 km/h", "130 km/h", "110 km/h", "90 km/h"],
          bonne: 2,
          explication: "Les conducteurs en période probatoire sont limités à 110 km/h sur autoroute.",
        },
        {
          question: "Lors d'un rendez-vous pédagogique, le rôle de l'enseignant est surtout de :",
          options: [
            "Faire passer un examen éliminatoire",
            "Faire le point sur la progression et conseiller l'élève et l'accompagnateur",
            "Remplacer l'accompagnateur",
            "Vérifier uniquement le kilométrage",
          ],
          bonne: 1,
          explication: "Le rendez-vous pédagogique sert à évaluer la progression et à guider l'élève et son accompagnateur.",
        },
      ],
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 3. Repérer les difficultés d'apprentissage et essayer d'y remédier
  // ───────────────────────────────────────────────────────────────────────────
  {
    matiere: "Repérer les difficultés d'apprentissage et essayer d'y remédier",
    pratiques: [
      {
        titre: "Analyser les erreurs répétées d'un élève tendu",
        contexte:
          "À {ae}, votre tuteur vous transmet la fiche d'observation de {eleve} sur ses 3 dernières séances. Les mêmes erreurs reviennent et l'élève commence à se décourager. Vous devez proposer une analyse et un plan de remédiation.",
        consignes: [
          "Relevez les erreurs de la fiche et classez-les (maniement, prise d'information, gestion de la vitesse).",
          "Formulez des hypothèses sur les causes de ces erreurs en tenant compte du commentaire de l'enseignant.",
          "Proposez un plan de remédiation pour les deux prochaines séances.",
        ],
        visuel: "stressApprenant",
        legendeVisuel: "Fiche d'observation sur 3 séances : erreurs répétées et commentaire « élève tendu, mains crispées ».",
        copie: [
          [
            "Sur la fiche je relève trois erreurs qui reviennent d'une séance à l'autre : le calage et l'angle mort aux trois séances, le freinage tardif aux séances 1 et 3. Le calage au démarrage en côte est une erreur de maniement du véhicule. L'oubli du contrôle de l'angle mort est une erreur de prise d'information. Le freinage tardif concerne la gestion de la vitesse et l'anticipation. Ces erreurs touchent donc plusieurs domaines, ce qui me fait penser qu'il y a une cause commune.",
            "Je classe les erreurs : en maniement, {eleve} cale en démarrant en côte ; en prise d'information, il oublie de vérifier l'angle mort ; en vitesse, il freine trop tard. Elles reviennent d'une séance à l'autre (le freinage tardif deux fois sur trois, les deux autres à chaque séance), donc ce ne sont pas des erreurs ponctuelles. J'ajoute le commentaire de l'enseignant, « élève tendu, mains crispées », qui n'est pas une erreur mais un indice important.",
            "Trois erreurs reviennent : caler en côte, oublier l'angle mort, freiner tard. La première relève de la technique et du dosage de l'embrayage. La deuxième relève de l'observation. La troisième relève de l'anticipation et de l'adaptation de l'allure. Je remarque que ces erreurs apparaissent dans des situations où il faut faire plusieurs choses en même temps, ce qui est plus difficile quand on est stressé.",
          ],
          [
            "Ma première hypothèse est le stress : avec les mains crispées, il est difficile de doser l'embrayage finement et de tourner la tête pour l'angle mort. Le stress réduit aussi le champ de vision, ce qui peut expliquer le freinage tardif. Ma deuxième hypothèse est une surcharge : le démarrage en côte demande beaucoup d'actions à la fois. Je vais vérifier ces hypothèses en discutant avec {eleve}.",
            "Je pense que la tension est au centre du problème. Quand un élève a peur, il se concentre sur l'avant et regarde moins autour. Il oublie donc l'angle mort et voit tard les obstacles. La crispation rend aussi les gestes brusques, d'où le calage. Il est possible aussi que l'élève ait eu une mauvaise expérience. Je ne conclus pas trop vite : je lui demanderai ce qu'il ressent au volant.",
            "Plusieurs causes sont possibles. Une cause émotionnelle : il est tendu, peut-être par peur de mal faire ou de l'échec. Une cause technique : le point de patinage n'est peut-être pas bien compris. Une cause liée à la méthode : on a peut-être avancé trop vite vers des situations complexes. À mon avis, le stress aggrave les deux autres. Je confirmerai avec un échange et une observation sur terrain calme.",
          ],
          [
            "Séance 1 : je commence par un échange pour parler de son ressenti, puis exercices sur un parking et une petite pente pour retravailler le point de patinage avec le frein de parking, sans pression. Je lui apprends à respirer et à relâcher les mains à l'arrêt. Séance 2 : circulation calme avec une routine de contrôle « rétro, angle mort » répétée à voix haute, et regard loin devant pour freiner plus tôt.",
            "Je propose de revenir à des situations plus simples pour reprendre confiance. Première séance : démarrages en côte répétés sur une rue peu fréquentée, en valorisant chaque réussite. Deuxième séance : itinéraire connu avec des changements de voie, où {eleve} annonce ses contrôles. Je parle peu pendant les manœuvres pour ne pas le surcharger. À la fin de chaque séance, il note lui-même ses progrès.",
            "Mon plan : d'abord réduire le stress, ensuite retravailler les gestes. Séance 1 : discussion, détente des épaules et des mains, démarrages en côte guidés étape par étape. Séance 2 : je fais commenter la conduite par l'élève pour l'obliger à regarder loin et à anticiper les freinages, et je vérifie l'angle mort à chaque changement de direction. J'évalue les résultats avec la même fiche pour comparer.",
          ],
        ],
        corrige: [
          "Relevé exact des trois erreurs : calage en côte, oubli de l'angle mort, freinage tardif.",
          "Classement pertinent : maniement, prise d'information, anticipation/gestion de la vitesse.",
          "Prise en compte du commentaire « élève tendu, mains crispées » comme indice de stress.",
          "Hypothèses argumentées (stress, surcharge cognitive, technique non maîtrisée) à vérifier auprès de l'élève.",
          "Remédiation progressive : retour à des situations simples, routines de contrôle, gestion du stress, valorisation des réussites.",
          "Évaluation des effets avec le même outil d'observation.",
        ],
      },
      {
        titre: "Adapter une séance pour un élève qui échoue aux intersections",
        contexte:
          "{eleve} a déjà suivi deux fois la séance « Aborder une intersection » à {ae} sans réussir l'objectif : il hésite, s'arrête sans raison ou s'engage sans regarder. Votre tuteur vous demande d'adapter la fiche de préparation pour lui.",
        consignes: [
          "Expliquez comment vous découpez l'objectif de la séance en étapes plus simples.",
          "Indiquez comment vous adaptez l'environnement et la phase d'apprentissage en circulation.",
          "Précisez comment vous mesurerez ses progrès à la fin de la séance.",
        ],
        visuel: "scenarioSeance",
        legendeVisuel: "Fiche de préparation de référence à adapter pour l'élève en difficulté.",
        copie: [
          [
            "Je découpe l'objectif « Aborder une intersection » en trois étapes : 1) reconnaître le type d'intersection et la règle de priorité ; 2) adapter la vitesse à l'approche ; 3) observer et décider. Au lieu de tout travailler en même temps, je fais réussir chaque étape avant de passer à la suivante. Pour la première, je peux utiliser des photos ou des schémas avant de partir en voiture.",
            "Je reprends la fiche et je réduis l'objectif : pour cette séance, {eleve} doit seulement savoir identifier la priorité et ralentir au bon moment. L'observation et la décision viendront ensuite. Je commence par un rappel à l'arrêt avec un schéma, en lui demandant d'expliquer lui-même la règle. Je préfère qu'il réussisse une petite étape plutôt qu'il échoue une troisième fois à tout l'objectif.",
            "Mon découpage : d'abord savoir où regarder, ensuite savoir quand ralentir, enfin savoir quand s'engager. Chaque étape a un critère simple. Par exemple, pour la première : « Je nomme à voix haute la règle de priorité 50 mètres avant. » Cela rend visible son raisonnement et je comprends mieux où il se bloque. Si une étape n'est pas réussie, je reste dessus au lieu d'avancer.",
          ],
          [
            "Je choisis un quartier calme avec peu de circulation et des intersections bien visibles, toutes à priorité à droite au début. Je rallonge la phase d'apprentissage et je raccourcis l'évaluation de départ, puisque je connais déjà ses difficultés. Je passe plusieurs fois par les mêmes carrefours pour qu'il prenne des repères. Quand il réussit, j'ajoute progressivement des stops et des cédez-le-passage.",
            "Pendant la circulation, j'utilise la méthode du commentaire : {eleve} dit à voix haute ce qu'il voit et ce qu'il décide. Je commence en lui donnant beaucoup d'aide, puis je me retire petit à petit. L'environnement est simple au début : horaires creux, rues larges. J'augmente la difficulté seulement s'il réussit trois intersections de suite. Je reste calme et je valorise chaque réussite.",
            "J'adapte la fiche : accueil plus long pour parler de ce qui bloque, apprentissage en circulation découpé en petites boucles de 5 à 10 minutes, avec une pause à chaque fois pour faire un mini-bilan. Je choisis un itinéraire répétitif et peu chargé. Je garde la double commande uniquement pour la sécurité et je ne prends pas les décisions à sa place.",
          ],
          [
            "Pour mesurer ses progrès, je compte sur une feuille le nombre d'intersections réussies seul, réussies avec aide et ratées. Je compare avec les deux premières séances. Je lui demande aussi de s'auto-évaluer de 1 à 4 sur sa confiance. Si les progrès sont nets, je reviens à la fiche normale la prochaine fois. Je reporte tout dans le livret. Ces chiffres m'aident à argumenter avec mon tuteur.",
            "En fin de séance, je fais un petit test sur trois intersections qu'il n'a pas encore vues ce jour-là. S'il annonce la bonne priorité et ralentit correctement sur au moins deux, l'étape est atteinte. Je lui montre le résultat pour qu'il voie qu'il avance. Je note dans le livret les étapes acquises et celles qu'on travaillera à la prochaine leçon.",
            "Je reprends mes critères du début et je regarde pour chacun s'il est atteint. Je mets ensuite des mots simples avec {eleve} : « Aujourd'hui tu as bien ralenti avant chaque carrefour, la prochaine fois on travaille le regard à droite. » Cette mesure m'aide aussi à savoir si mon adaptation a marché ou si je dois changer de méthode.",
          ],
        ],
        corrige: [
          "Découpage de l'objectif en sous-objectifs progressifs (identifier, ralentir, observer, décider).",
          "Adaptation de l'environnement : itinéraire simple et répétitif, difficulté augmentée seulement après réussite.",
          "Modification des durées des phases de la fiche, mini-bilans fréquents.",
          "Techniques adaptées : commentaire à voix haute, aide dégressive, double commande réservée à la sécurité.",
          "Mesure des progrès par critères observables et comparaison avec les séances précédentes.",
          "Implication de l'élève (auto-évaluation) et mise à jour du livret.",
        ],
      },
      {
        titre: "Analyser sa propre pratique après une leçon difficile",
        contexte:
          "Lors d'une leçon à {ae}, {eleve} a fait de nombreuses erreurs et vous avez haussé le ton à deux reprises. L'élève est reparti découragé. Votre tuteur vous demande de remplir la grille d'auto-analyse de pratique.",
        consignes: [
          "Complétez les parties « points forts » et « axes de progrès » de la grille.",
          "Définissez au moins deux actions concrètes avec leur échéance.",
          "Expliquez comment vous allez reprendre contact avec l'élève pour lui redonner confiance.",
        ],
        visuel: "autoEvaluation",
        legendeVisuel: "Grille d'auto-analyse de pratique : points forts, axes de progrès, actions, échéance.",
        copie: [
          [
            "Points forts : j'avais bien préparé l'itinéraire et j'ai gardé la sécurité, j'ai utilisé la double commande au bon moment. Axes de progrès : j'ai haussé le ton deux fois, ce qui a augmenté le stress de {eleve}. J'ai aussi donné trop de consignes à la fois au lieu de laisser l'élève réfléchir. Je n'ai pas adapté l'objectif quand j'ai vu qu'il était en difficulté.",
            "Dans les points forts, je note que mon objectif était clair et que j'ai fait un bilan à la fin. Dans les axes de progrès, je reconnais que j'ai perdu mon calme et que mes consignes étaient données trop tard, ce qui obligeait l'élève à réagir dans l'urgence. Je n'ai pas non plus vérifié son état au début de la leçon : il m'a dit ensuite qu'il était fatigué.",
            "Je commence par être honnête. Point fort : la séance est restée sûre, aucune situation dangereuse n'a été laissée sans intervention. Point fort : j'ai remarqué ses erreurs et je les ai notées. Axe de progrès : la gestion de mes émotions, j'ai parlé fort deux fois. Axe de progrès : l'adaptation, j'aurais dû simplifier le parcours dès les premières erreurs.",
          ],
          [
            "Action 1 : préparer pour chaque leçon un plan B plus simple si l'élève est en difficulté. Échéance : dès la prochaine leçon. Action 2 : quand je sens que je m'énerve, demander un arrêt et faire une pause de deux minutes. Échéance : à appliquer tout de suite et à faire le point avec mon tuteur dans un mois. Action 3 : demander à mon tuteur d'observer une de mes leçons.",
            "Je fixe deux actions. Première action : travailler la formulation de consignes courtes et données à l'avance ; échéance la semaine prochaine, avec un entraînement en salle avec mon tuteur. Deuxième action : commencer chaque leçon par une question sur l'état de l'élève (fatigue, stress) ; échéance immédiate. Je ferai le bilan dans la grille à la fin du mois.",
            "Mes actions : 1) relire le cours sur la gestion du stress de l'apprenant au CFA et appliquer une technique de communication calme, échéance d'ici la fin de la période en entreprise ; 2) noter après chaque leçon un moment où j'aurais pu mieux réagir, échéance chaque semaine ; 3) demander à mon tuteur d'observer une de mes séances avant la fin du mois. Il m'a dit : « {prenom}, on en reparlera ensemble après. »",
          ],
          [
            "Je propose à {eleve} un court échange avant la prochaine leçon. Je reconnais que j'ai parlé trop fort et que ce n'était pas correct. Je lui explique que les erreurs font partie de l'apprentissage. Je lui montre ses progrès depuis le début dans le livret. La prochaine leçon commencera par une situation qu'il maîtrise bien, pour qu'il reprenne confiance avant d'aborder la difficulté.",
            "Je l'appelle ou je le vois à l'accueil de {ae} pour lui dire que la dernière leçon a été difficile pour nous deux et que je m'en excuse pour le ton. Je lui demande ce qu'il a ressenti. Ensuite je lui présente le programme de la prochaine leçon, plus progressif. Je veux qu'il sache qu'il peut me dire quand il se sent dépassé.",
            "Je reprends contact à la leçon suivante, en commençant à l'arrêt. Je lui dis simplement : « La dernière fois, j'ai manqué de patience. » Puis je lui pose des questions sur ce qui l'a gêné. Je fixe avec lui un objectif simple et atteignable. À chaque réussite, je le lui dis clairement. Je vérifie à la fin qu'il repart avec un sentiment positif.",
          ],
        ],
        corrige: [
          "Analyse réflexive honnête : points forts réels (sécurité, préparation) et axes de progrès précis (ton, consignes, adaptation).",
          "Lien établi entre le comportement de l'enseignant et le stress de l'élève.",
          "Actions concrètes, réalistes et datées (plan B, pause, consignes anticipées, observation par le tuteur).",
          "Échéances explicites et point de suivi prévu.",
          "Reprise de contact bienveillante : reconnaissance de l'erreur, écoute, valorisation des progrès.",
          "Reprise de la leçon par une situation maîtrisée avant la difficulté.",
        ],
      },
    ],
    qcm: [
      [
        {
          question: "Sur combien de séances porte la fiche d'observation ?",
          options: ["1", "2", "3", "5"],
          bonne: 2,
          explication: "La fiche porte sur 3 séances.",
          visuel: "stressApprenant",
        },
        {
          question: "Parmi les erreurs de la fiche, laquelle relève de la prise d'information ?",
          options: [
            "Le calage au démarrage en côte",
            "L'oubli du contrôle de l'angle mort",
            "Le freinage tardif",
            "Aucune",
          ],
          bonne: 1,
          explication: "Oublier l'angle mort est un défaut de prise d'information visuelle.",
          visuel: "stressApprenant",
        },
        {
          question: "Quelle est la première étape d'un diagnostic pédagogique ?",
          options: [
            "Observer et recueillir des informations",
            "Proposer tout de suite une solution",
            "Changer d'enseignant",
            "Inscrire l'élève à l'examen",
          ],
          bonne: 0,
          explication: "Le diagnostic commence par l'observation et le recueil d'informations.",
        },
        {
          question: "Qu'appelle-t-on remédiation ?",
          options: [
            "Une sanction après une erreur",
            "Une révision générale du code",
            "Une évaluation finale",
            "Une action ciblée pour surmonter une difficulté repérée",
          ],
          bonne: 3,
          explication: "La remédiation répond à une difficulté identifiée par une action adaptée.",
        },
        {
          question: "Quel effet le stress a-t-il souvent sur un élève conducteur ?",
          options: [
            "Il élargit son champ d'attention",
            "Il améliore la finesse des gestes",
            "Il réduit son champ d'attention et rend les gestes plus brusques",
            "Il n'a aucun effet",
          ],
          bonne: 2,
          explication: "Le stress rétrécit l'attention et crispe les gestes, ce qui favorise les erreurs.",
        },
        {
          question: "À quel auteur associe-t-on la notion de « zone proximale de développement » ?",
          options: ["Vygotski", "Pavlov", "Freud", "Montessori"],
          bonne: 0,
          explication: "Vygotski décrit l'écart entre ce que l'apprenant réussit seul et ce qu'il réussit avec aide.",
        },
        {
          question: "Qu'est-ce que le renforcement positif ?",
          options: [
            "Répéter une erreur pour la mémoriser",
            "Valoriser un comportement réussi pour qu'il se reproduise",
            "Augmenter la difficulté sans prévenir",
            "Faire conduire plus longtemps",
          ],
          bonne: 1,
          explication: "Valoriser la réussite encourage l'élève à reproduire le bon comportement.",
        },
        {
          question: "Dans la fiche de séance, à quoi servent les prérequis ?",
          options: [
            "À décrire le matériel",
            "À fixer la durée de la séance",
            "À noter l'élève",
            "À indiquer ce que l'élève doit déjà maîtriser pour suivre la séance",
          ],
          bonne: 3,
          explication: "Les prérequis sont les acquis nécessaires avant d'aborder l'objectif.",
          visuel: "scenarioSeance",
        },
        {
          question: "Face à une tâche complexe mal réussie, quelle stratégie est la plus adaptée ?",
          options: [
            "Répéter la tâche complète jusqu'à réussite",
            "Passer à une autre compétence",
            "La découper en étapes plus simples",
            "Arrêter la formation",
          ],
          bonne: 2,
          explication: "Le découpage rend chaque étape accessible et permet de repérer le blocage.",
        },
        {
          question: "Comment l'enseignant doit-il considérer l'erreur de l'élève ?",
          options: [
            "Comme une source d'information sur son apprentissage",
            "Comme une faute à sanctionner",
            "Comme un signe qu'il n'est pas fait pour conduire",
            "Comme un détail sans importance",
          ],
          bonne: 0,
          explication: "L'erreur renseigne sur ce que l'élève n'a pas encore compris ou maîtrisé.",
        },
      ],
      [
        {
          question: "Que signale le commentaire « mains crispées » de la fiche ?",
          options: [
            "Une erreur de règlement",
            "Un signe physique de tension",
            "Un problème de réglage du siège",
            "Une maîtrise parfaite du volant",
          ],
          bonne: 1,
          explication: "Les mains crispées traduisent une tension physique liée au stress.",
          visuel: "stressApprenant",
        },
        {
          question: "Dans la grille d'auto-analyse, quelle rubrique sert à fixer la date à laquelle une action doit être réalisée ?",
          options: ["Points forts", "Axes de progrès", "Actions", "Échéance"],
          bonne: 3,
          explication: "La colonne « Échéance » indique quand l'action doit être réalisée.",
          visuel: "autoEvaluation",
        },
        {
          question: "À quoi sert principalement la grille d'auto-analyse de l'enseignant ?",
          options: [
            "À réfléchir sur sa pratique pour l'améliorer",
            "À évaluer les élèves",
            "À remplir le livret de l'élève",
            "À calculer ses heures de travail",
          ],
          bonne: 0,
          explication: "C'est un outil d'analyse réflexive de sa propre pratique.",
          visuel: "autoEvaluation",
        },
        {
          question: "Un élève motivé par le plaisir de conduire et de progresser présente une motivation :",
          options: ["Extrinsèque", "Négative", "Intrinsèque", "Collective"],
          bonne: 2,
          explication: "La motivation intrinsèque vient de l'intérêt personnel pour l'activité.",
        },
        {
          question: "Pour éviter le calage au démarrage en côte, on travaille surtout :",
          options: [
            "Le point de patinage et l'usage du frein de parking",
            "La vitesse de passage des rapports",
            "Le freinage d'urgence",
            "Le réglage des rétroviseurs",
          ],
          bonne: 0,
          explication: "Le démarrage en côte repose sur le dosage de l'embrayage au point de patinage et le frein de parking.",
        },
        {
          question: "Quelle technique simple peut aider un élève stressé à l'arrêt ?",
          options: [
            "Accélérer pour finir plus vite",
            "Respirer lentement et relâcher les mains et les épaules",
            "Écouter la radio fort",
            "Supprimer le bilan",
          ],
          bonne: 1,
          explication: "La respiration lente et le relâchement musculaire réduisent la tension.",
        },
        {
          question: "Pendant une manœuvre complexe pour l'élève, l'enseignant doit plutôt :",
          options: [
            "Multiplier les explications",
            "Poser des questions de code",
            "Raconter une anecdote pour détendre",
            "Limiter la parole pour éviter la surcharge",
          ],
          bonne: 3,
          explication: "Parler pendant une tâche exigeante surcharge l'attention de l'élève.",
        },
        {
          question: "La pédagogie différenciée consiste à :",
          options: [
            "Donner la même leçon à tous",
            "Adapter les méthodes et le rythme à chaque apprenant",
            "Séparer les bons et les mauvais élèves",
            "Raccourcir la formation",
          ],
          bonne: 1,
          explication: "Elle adapte la démarche aux besoins et au rythme de chaque élève.",
        },
        {
          question: "Dans la taxonomie de Bloom, quel niveau est le plus élevé ?",
          options: ["Connaître", "Comprendre", "Évaluer / créer", "Appliquer"],
          bonne: 2,
          explication: "Les niveaux supérieurs de Bloom sont l'évaluation et la création, au-delà de la connaissance et de l'application.",
        },
        {
          question: "Un élève qui répète la même erreur malgré les explications a surtout besoin :",
          options: [
            "D'un changement de méthode ou de situation",
            "Des mêmes explications plus fort",
            "D'une inscription immédiate à l'examen",
            "D'un reproche",
          ],
          bonne: 0,
          explication: "Si la méthode ne fonctionne pas, l'enseignant change d'approche plutôt que de répéter.",
        },
      ],
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 4. Apprécier la dynamique de l'environnement routier et en identifier les risques potentiels
  // ───────────────────────────────────────────────────────────────────────────
  {
    matiere: "Apprécier la dynamique de l'environnement routier et en identifier les risques potentiels",
    pratiques: [
      {
        titre: "Analyser une intersection sans signalisation",
        contexte:
          "Vous préparez une leçon pour {eleve} à {ae}. Sur le schéma, la voiture-école arrive du bas dans un carrefour en croix sans signalisation. Une voiture rouge arrive de la droite, un cycliste de la gauche, et un piéton est engagé sur le passage piéton de la branche de gauche.",
        consignes: [
          "Identifiez tous les usagers et indiquez l'ordre de passage si la voiture-école va tout droit.",
          "Expliquez ce qui change si la voiture-école tourne à gauche.",
          "Rédigez les questions que vous posez à l'élève pour développer son anticipation.",
        ],
        visuel: "intersection",
        legendeVisuel: "Carrefour en croix sans signalisation : voiture-école, voiture rouge à droite, cycliste à gauche, piéton engagé à gauche.",
        copie: [
          [
            "Il y a quatre usagers : la voiture-école, la voiture rouge à droite, le cycliste à gauche et le piéton sur la branche de gauche. Sans panneau, c'est la priorité à droite. La voiture rouge vient de notre droite, elle passe avant nous. Nous sommes à droite du cycliste, donc nous passons avant lui. Le piéton traverse la branche de gauche : si on va tout droit, on ne croise pas son passage, mais on le surveille.",
            "Usagers présents : notre voiture-école, une voiture rouge, un cycliste et un piéton. Le carrefour n'a pas de signalisation, donc la règle de la priorité à droite s'applique. Ordre de passage si on va tout droit : d'abord la voiture rouge qui arrive de notre droite, ensuite nous, et le cycliste après nous car nous venons de sa droite. Je reste attentif au cycliste qui pourrait ne pas respecter la règle.",
            "J'identifie la voiture rouge à droite, le cycliste à gauche et le piéton engagé à gauche. Priorité à droite : je laisse passer la voiture rouge. Ensuite, je suis prioritaire sur le cycliste, mais je dois vérifier qu'il ralentit vraiment, car un cycliste est un usager vulnérable. Le piéton est sur la branche de gauche, il ne gêne pas ma trajectoire tout droit, mais il peut avancer et je garde un œil sur lui.",
          ],
          [
            "Si la voiture-école tourne à gauche, elle va passer sur le passage piéton de la branche de gauche. Le piéton est engagé, il faut donc lui céder le passage et attendre qu'il ait fini de traverser. La voiture rouge reste prioritaire. Je dois aussi me placer près de l'axe médian et faire un tourne-à-gauche sans couper la trajectoire du cycliste.",
            "En tournant à gauche, notre trajectoire croise le passage piéton où le piéton est déjà engagé. Le Code de la route impose de lui céder le passage. L'ordre devient : la voiture rouge, puis le piéton finit de traverser, puis nous tournons. Le cycliste venant de la gauche doit nous laisser passer, mais je vérifie qu'il s'arrête avant de m'engager sur sa branche.",
            "Le tourne-à-gauche est la manœuvre la plus risquée ici. Je mets le clignotant gauche, je me décale vers le centre, je laisse passer la voiture rouge. Ensuite j'arrive sur le passage piéton de gauche : le piéton est engagé, je m'arrête avant le passage et j'attends. Je contrôle aussi le cycliste, qui arrive justement de la branche où je vais m'engager.",
          ],
          [
            "Je pose des questions ouvertes à {eleve} avant d'arriver : « Quel type de carrefour vois-tu ? », « Quelle règle de priorité s'applique ? », « Quels usagers peuvent arriver et d'où ? », « Que fais-tu si la voiture rouge ralentit mais ne s'arrête pas ? ». Je veux qu'il prenne l'habitude de chercher les indices avant d'être dans le carrefour.",
            "Mes questions : « Qu'est-ce qui te dit qu'il n'y a pas de priorité particulière ? », « Qui passe en premier ? », « Si tu tournes à gauche, qui dois-tu laisser passer ? », « Le cycliste peut-il faire quelque chose d'inattendu ? ». Je le fais répondre à l'arrêt avec le schéma, puis en circulation sur un vrai carrefour du même type.",
            "J'utilise la méthode « je vois, je prévois, j'agis ». Je demande : « Que vois-tu ? », « Qu'est-ce qui peut se passer ? », « Que décides-tu ? ». Par exemple : « Le piéton est engagé, que fais-tu si tu tournes à gauche ? » Ces questions obligent l'élève à anticiper au lieu de réagir au dernier moment. Je note ses réponses pour voir ses progrès.",
          ],
        ],
        corrige: [
          "Identification des 4 usagers : voiture-école, voiture rouge (droite), cycliste (gauche), piéton engagé (branche de gauche).",
          "Carrefour sans signalisation = priorité à droite : la voiture rouge passe avant la voiture-école, qui passe avant le cycliste.",
          "Vigilance envers le cycliste, usager vulnérable, même non prioritaire.",
          "Tourne-à-gauche : obligation de céder le passage au piéton engagé sur la branche empruntée.",
          "Questions ouvertes de prise d'information et d'anticipation (voir, prévoir, agir).",
        ],
      },
      {
        titre: "Préparer une séance sur le giratoire et l'éco-conduite",
        contexte:
          "{eleve} est en cours d'acquisition de la compétence C2 à {ae}. Vous préparez une séance sur le franchissement d'un giratoire à 4 branches, en intégrant des conseils d'éco-conduite. La voiture-école entre par le bas et doit prendre la sortie 3.",
        consignes: [
          "Décrivez la trajectoire et l'usage des clignotants pour aller à la sortie 3.",
          "Identifiez les risques potentiels liés aux autres usagers dans ce giratoire.",
          "Expliquez comment intégrer l'éco-conduite à l'approche et à la sortie du giratoire.",
        ],
        visuel: "carrefourGiratoire",
        legendeVisuel: "Giratoire à 4 branches, sorties numérotées dans le sens de circulation, trajectoire vers la sortie 3.",
        copie: [
          [
            "La voiture-école arrive par le bas. Je ralentis, je mets le clignotant gauche à l'approche car la sortie 3 est après plusieurs branches, puis je cède le passage aux véhicules déjà sur l'anneau. Je m'engage et je tourne dans le sens de circulation. Je passe la sortie 1 et la sortie 2. Juste après la sortie 2, je mets le clignotant droit pour annoncer que je sors à la sortie 3.",
            "Trajectoire : entrée par le bas, je laisse passer ceux qui circulent sur l'anneau, puis je fais le tour dans le sens de circulation en dépassant les sorties 1 et 2. J'indique avec le clignotant gauche que je ne sors pas tout de suite. Quand j'ai passé la sortie 2, je change pour le clignotant droit et je sors en 3 en regardant à droite pour les deux-roues.",
            "Pour la sortie 3, je conseille à {eleve} : clignotant gauche à l'entrée pour montrer qu'il continue, regard vers les véhicules qui arrivent sur l'anneau, entrée seulement quand c'est libre. Il garde une vitesse modérée et stable dans l'anneau. Après la sortie 2, clignotant droit, contrôle du rétroviseur droit et de l'angle mort, puis sortie en douceur. Je lui fais répéter la séquence à voix haute avant le premier passage.",
          ],
          [
            "Les risques : les véhicules déjà dans l'anneau qui ont la priorité, les véhicules qui sortent sans clignotant et nous coupent la route, les deux-roues qui peuvent être sur l'extérieur de l'anneau et passer dans l'angle mort, et les piétons qui traversent aux sorties. En sortant en 3, il faut regarder le passage piéton de la sortie. Je demande à {eleve} de les nommer avant d'entrer.",
            "Je repère trois types de risques. D'abord la lecture des intentions des autres : un conducteur peut oublier son clignotant. Ensuite les deux-roues, moins visibles, surtout au moment de sortir. Enfin les piétons aux abords des sorties. Je demande à {eleve} de bien regarder à gauche en entrant et à droite en sortant. Je lui explique aussi qu'il ne faut jamais supposer qu'un autre usager va laisser passer.",
            "Le giratoire est un lieu où beaucoup d'usagers changent de direction en même temps. Les risques principaux sont les refus de priorité à l'entrée, les cyclistes à l'extérieur que l'on peut accrocher en sortant, et les piétons qui traversent les branches. Je travaille avec l'élève le contrôle de l'angle mort droit avant de sortir. Je lui fais aussi repérer les véhicules qui sortent avant lui, pour anticiper leurs trajectoires.",
          ],
          [
            "À l'approche, je demande à l'élève de lever le pied tôt et de laisser la voiture ralentir avec le frein moteur, sans freiner brusquement. S'il voit que l'anneau est libre, il peut entrer sans s'arrêter, ce qui évite de redémarrer en première. À la sortie, il accélère progressivement et passe les rapports assez tôt. Cela économise du carburant et rend la conduite plus sûre et plus souple.",
            "L'éco-conduite, c'est surtout anticiper. En regardant loin, {eleve} voit plus tôt si le giratoire est chargé et il peut décélérer en levant le pied, rapport engagé, grâce au frein moteur, sans gaspiller. Je lui explique qu'un arrêt complet puis un redémarrage consomme plus qu'un ralentissement progressif. En sortant, accélération douce et changement de rapport sans monter trop haut dans les tours. Je lui fais remarquer l'indicateur de consommation pour qu'il voie la différence.",
            "J'intègre trois conseils : regarder loin pour adapter sa vitesse avant le giratoire, utiliser le frein moteur, et éviter les accélérations fortes en sortie. Je relie cela au développement durable : moins de carburant, moins de pollution, moins d'usure des freins. Je montre à l'élève que la conduite économique est aussi une conduite plus sûre, car elle laisse plus de temps pour observer.",
          ],
        ],
        corrige: [
          "Cédez le passage aux véhicules circulant sur l'anneau, sens de circulation respecté.",
          "Clignotant gauche à l'approche (sortie au-delà de la première), clignotant droit après la sortie 2 pour sortir en 3.",
          "Risques identifiés : refus de priorité, intentions mal signalées, deux-roues dans l'angle mort, piétons aux sorties.",
          "Contrôles : regard à gauche à l'entrée, rétroviseur et angle mort droit avant la sortie.",
          "Éco-conduite : anticipation, frein moteur, éviter l'arrêt inutile, accélération douce et rapports passés tôt.",
          "Lien avec le développement durable et la sécurité.",
        ],
      },
      {
        titre: "Concevoir une sensibilisation au risque routier professionnel",
        contexte:
          "L'entreprise fictive « Transports Martin » a contacté {ae} pour une action de sensibilisation au risque routier. Votre tuteur vous confie la préparation d'une partie de l'intervention à partir du cahier des charges.",
        consignes: [
          "Analysez la demande : public, durée, objectifs.",
          "Proposez le contenu pour les trois thèmes demandés en expliquant les mécanismes de risque.",
          "Indiquez comment vous rendez la séance participative et comment vous l'évaluez.",
        ],
        visuel: "cahierDesCharges",
        legendeVisuel: "Cahier des charges de Transports Martin : 25 salariés livreurs, 2 h, 12 participants, téléphone, fatigue, vitesse.",
        copie: [
          [
            "Le public, ce sont des livreurs de Transports Martin, une entreprise de 25 salariés. La séance dure 2 h pour un groupe de 12 participants. L'objectif est de les sensibiliser au risque routier professionnel sur trois thèmes : téléphone au volant, fatigue et vitesse. Ce sont des conducteurs expérimentés, je dois donc partir de leur vécu et non leur refaire un cours de code.",
            "J'analyse le cahier des charges : demandeur Transports Martin, 25 salariés livreurs ; durée 2 h ; 12 personnes par groupe. Le besoin : réduire le risque routier au travail. Les thèmes sont fixés : téléphone, fatigue, vitesse. Ces livreurs roulent beaucoup, souvent sous pression horaire, ce qui augmente l'exposition au risque. Mon objectif : qu'ils repartent avec des comportements concrets à appliquer.",
            "Cette demande vient d'une entreprise dont les salariés conduisent pour travailler. Pour l'employeur, le trajet professionnel est un risque important. Le format, 2 h avec 12 participants, permet des échanges. Je fixe trois objectifs : comprendre pourquoi le téléphone, la fatigue et la vitesse augmentent le risque, reconnaître ces situations dans leur travail et choisir des solutions réalistes. Je vérifie aussi avec l'entreprise les horaires et la salle.",
          ],
          [
            "Téléphone : le tenir en main en conduisant est interdit et sanctionné d'un retrait de 3 points ; même avec un kit, la conversation détourne l'attention. Fatigue : elle augmente le temps de réaction et peut provoquer un endormissement ; je présente les signaux d'alerte (bâillements, yeux qui piquent, raideur de la nuque). Vitesse : plus on va vite, plus la distance d'arrêt augmente et plus le choc est violent.",
            "Pour le téléphone, j'explique la distraction : quand on regarde un écran, on roule à l'aveugle pendant plusieurs mètres. Pour la fatigue, je parle des horaires de livraison et des pauses : la seule solution efficace est de s'arrêter et de dormir un peu. Pour la vitesse, je montre que la distance de freinage augmente beaucoup plus vite que la vitesse, et que le gain de temps sur une tournée est faible.",
            "Contenu : 1) téléphone, avec la règle (interdit en main, 3 points) et l'idée de double tâche qui réduit l'attention ; 2) fatigue, avec les moments à risque comme après le repas ou en fin de journée, et la conduite à tenir : pause, sieste courte ; 3) vitesse, avec la notion de distance d'arrêt = distance parcourue pendant le temps de réaction + distance de freinage. Je relie tout cela à leurs tournées.",
          ],
          [
            "Je commence par un tour de table : chacun raconte une situation difficile vécue en livraison. Ensuite je fais un quiz avec des boîtiers ou à main levée, puis un travail en petits groupes : chaque groupe propose deux règles pour l'entreprise. Pour évaluer, je fais un questionnaire court à la fin et je demande à chacun un engagement personnel.",
            "Pour rendre la séance vivante, j'utilise des vidéos courtes et des études de cas tirés de leur métier, par exemple un client qui appelle pendant la tournée. Les participants discutent de ce qu'ils feraient. L'évaluation se fait par un QCM avant et après la séance, pour mesurer ce qui a changé, et par un questionnaire de satisfaction remis à l'entreprise.",
            "Je fais participer avec un jeu de cartes « vrai ou faux » sur la fatigue et la vitesse, puis une mise en situation sur la gestion des appels : comment organiser sa tournée pour ne pas répondre en roulant. À la fin, chacun écrit une action qu'il va appliquer. J'évalue avec un mini-quiz et un retour oral. Je propose à l'entreprise de faire un point quelques semaines plus tard.",
          ],
        ],
        corrige: [
          "Analyse exacte de la demande : livreurs, 25 salariés, 2 h, 12 participants, trois thèmes imposés.",
          "Approche adaptée à des conducteurs expérimentés : partir du vécu professionnel.",
          "Téléphone : interdiction de le tenir en main, retrait de 3 points, distraction même avec kit.",
          "Fatigue : signes d'alerte, allongement du temps de réaction, seule parade = pause et repos.",
          "Vitesse : distance d'arrêt (réaction + freinage) qui croît plus vite que la vitesse, gravité des chocs.",
          "Méthodes participatives (cas, quiz, groupes) et évaluation (questionnaire avant/après, engagement, satisfaction).",
        ],
      },
    ],
    qcm: [
      [
        {
          question: "Si la voiture-école va tout droit, qui passe en premier entre elle et la voiture rouge ?",
          options: [
            "La voiture-école, car c'est un véhicule d'apprentissage",
            "La voiture rouge, car elle vient de la droite",
            "Celle qui roule le plus vite",
            "Les deux en même temps",
          ],
          bonne: 1,
          explication: "Sans signalisation, la priorité à droite s'applique : la voiture rouge passe d'abord.",
          visuel: "intersection",
        },
        {
          question: "Face au cycliste qui arrive de la gauche, la voiture-école :",
          options: [
            "Doit lui céder le passage",
            "Doit s'arrêter quoi qu'il arrive",
            "Est prioritaire mais reste vigilante",
            "Doit klaxonner pour passer",
          ],
          bonne: 2,
          explication: "La voiture-école est à la droite du cycliste, donc prioritaire, mais elle doit rester prudente envers un usager vulnérable.",
          visuel: "intersection",
        },
        {
          question: "Que signifie le panneau n° 2 de la planche ?",
          options: [
            "Cédez le passage",
            "Interdiction de dépasser",
            "Danger, priorité à droite",
            "Arrêt obligatoire à l'intersection",
          ],
          bonne: 3,
          explication: "Le panneau n° 2 est le stop (AB4) : arrêt obligatoire avant de céder le passage.",
          visuel: "panneaux",
        },
        {
          question: "Quelle distance de sécurité minimale garder avec le véhicule de devant ?",
          options: [
            "La distance parcourue en 2 secondes",
            "5 mètres en toutes circonstances",
            "La distance parcourue en 0,5 seconde",
            "Une longueur de voiture",
          ],
          bonne: 0,
          explication: "La règle retenue est la distance parcourue pendant au moins 2 secondes.",
        },
        {
          question: "Quel comportement relève de l'éco-conduite ?",
          options: [
            "Accélérer fort pour atteindre vite la vitesse",
            "Rouler en sous-régime en permanence",
            "Anticiper et ralentir avec le frein moteur",
            "Garder le moteur allumé à l'arrêt prolongé",
          ],
          bonne: 2,
          explication: "L'anticipation et le frein moteur réduisent la consommation et l'usure.",
        },
        {
          question: "Quand la vitesse double, la distance de freinage :",
          options: ["Reste la même", "Double", "Est divisée par deux", "Est environ multipliée par quatre"],
          bonne: 3,
          explication: "La distance de freinage augmente avec le carré de la vitesse.",
        },
        {
          question: "Quel est le taux d'alcool maximal autorisé pour un conducteur en permis probatoire ?",
          options: ["0,2 g/l de sang", "0,5 g/l de sang", "0,8 g/l de sang", "0 g/l, aucune tolérance de mesure"],
          bonne: 0,
          explication: "Le seuil est de 0,2 g/l de sang pour les conducteurs en période probatoire.",
        },
        {
          question: "Qu'est-ce que l'angle mort ?",
          options: [
            "Une zone de la route sans éclairage",
            "Une zone autour du véhicule non visible dans les rétroviseurs",
            "Un virage dangereux",
            "Le coin du pare-brise",
          ],
          bonne: 1,
          explication: "C'est une zone que les rétroviseurs ne montrent pas : il faut tourner la tête pour la contrôler.",
        },
        {
          question: "Quel temps de réaction retient-on généralement pour un conducteur attentif ?",
          options: ["0,1 seconde", "3 secondes", "Environ 1 seconde", "5 secondes"],
          bonne: 2,
          explication: "On retient environ 1 seconde, qui augmente avec la fatigue, l'alcool ou la distraction.",
        },
        {
          question: "Des pneus sous-gonflés entraînent :",
          options: [
            "Une baisse de la consommation",
            "Une meilleure tenue de route",
            "Aucun effet",
            "Une hausse de la consommation et une moins bonne adhérence",
          ],
          bonne: 3,
          explication: "Le sous-gonflage augmente la consommation et dégrade la tenue de route.",
        },
      ],
      [
        {
          question: "Que signale le panneau n° 5 de la planche ?",
          options: [
            "Une intersection où l'on est prioritaire",
            "Un danger : intersection avec priorité à droite",
            "Une zone 30",
            "Un stop à 150 m",
          ],
          bonne: 1,
          explication: "Le panneau AB1 annonce une intersection où s'applique la priorité à droite.",
          visuel: "panneaux",
        },
        {
          question: "Quel panneau de la planche annonce l'entrée dans une zone où la vitesse est limitée à 30 km/h ?",
          options: ["Le n° 4", "Le n° 1", "Le n° 3", "Le n° 6"],
          bonne: 3,
          explication: "Le panneau n° 6 (B30) marque l'entrée d'une zone 30 ; le n° 4 limite à 50 km/h.",
          visuel: "panneaux",
        },
        {
          question: "Pour prendre la sortie 3 du giratoire, quand mettre le clignotant droit ?",
          options: [
            "Dès l'entrée dans le giratoire",
            "Avant la sortie 1",
            "Après avoir dépassé la sortie 2",
            "Une fois sorti du giratoire",
          ],
          bonne: 2,
          explication: "On indique la sortie juste après avoir dépassé la sortie précédente, ici la sortie 2.",
          visuel: "carrefourGiratoire",
        },
        {
          question: "À l'entrée d'un giratoire signalé par un panneau « cédez le passage », qui est prioritaire ?",
          options: [
            "Les véhicules qui circulent déjà sur l'anneau",
            "Les véhicules qui entrent dans le giratoire",
            "Le véhicule venant de droite, quel qu'il soit",
            "Le véhicule le plus gros",
          ],
          bonne: 0,
          explication: "Le panneau impose de céder le passage aux véhicules déjà engagés sur l'anneau.",
        },
        {
          question: "L'aquaplaning se produit lorsque :",
          options: [
            "La route est verglacée",
            "Une couche d'eau empêche le pneu d'adhérer à la chaussée",
            "Les freins chauffent",
            "Le vent latéral est fort",
          ],
          bonne: 1,
          explication: "Le pneu ne parvient plus à évacuer l'eau et perd le contact avec la route.",
        },
        {
          question: "Quelle est la réponse adaptée aux premiers signes de fatigue au volant ?",
          options: [
            "Ouvrir la fenêtre et continuer",
            "Monter le son de la radio",
            "Boire un café et accélérer pour arriver plus tôt",
            "S'arrêter dans un lieu sûr et se reposer",
          ],
          bonne: 3,
          explication: "Seuls l'arrêt et le repos sont efficaces contre la fatigue.",
        },
        {
          question: "Tenir son téléphone en main en conduisant entraîne un retrait de :",
          options: ["1 point", "3 points", "6 points", "Aucun point"],
          bonne: 1,
          explication: "L'usage du téléphone tenu en main est sanctionné d'un retrait de 3 points.",
        },
        {
          question: "Quelle distance latérale minimale laisser en dépassant un cycliste hors agglomération ?",
          options: ["0,5 m", "1 m", "1,5 m", "3 m"],
          bonne: 2,
          explication: "Il faut laisser au moins 1,5 m hors agglomération (1 m en agglomération).",
        },
        {
          question: "Lequel de ces gestes contribue au développement durable dans l'usage de la voiture ?",
          options: [
            "Entretenir régulièrement son véhicule et vérifier la pression des pneus",
            "Laisser tourner le moteur pour garder le chauffage",
            "Utiliser la voiture pour tous les trajets courts",
            "Rouler avec un coffre de toit vide en permanence",
          ],
          bonne: 0,
          explication: "Un véhicule bien entretenu consomme et pollue moins.",
        },
        {
          question: "Quels usagers sont qualifiés de vulnérables ?",
          options: [
            "Les poids lourds",
            "Les véhicules de secours",
            "Les autobus",
            "Les piétons et les cyclistes",
          ],
          bonne: 3,
          explication: "Piétons, cyclistes et deux-roues motorisés sont peu protégés en cas de choc.",
        },
      ],
    ],
  },
];
