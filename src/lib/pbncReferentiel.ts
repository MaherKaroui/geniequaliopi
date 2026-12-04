/**
 * Référentiel de compétences et d'évaluation du titre RNCP41480 – Product builder no-code
 * (niveau 6, CONSULTING SCHOOL) : blocs, compétences C1 à C32 et critères d'évaluation,
 * livrables du Temps 1 de chaque mise en situation professionnelle.
 */
export interface PbncCompetence { code: string; libelle: string; criteres: string[] }
export interface PbncBloc { num: number; code: string; intitule: string; objet: string; livrables: string[]; competences: PbncCompetence[] }

export const PBNC_SOUTENANCE = "soutenance orale synchrone de 15 minutes devant le jury d'évaluation : 5 minutes de présentation sur la base d'un support préparé par le candidat, synthétisant les livrables remis, puis 10 minutes de questions / réponses avec les jurés";

export const PBNC_BLOCS: PbncBloc[] = [
  {
    num: 1, code: "RNCP41480BC01", intitule: "Concevoir un produit numérique reposant sur des outils no-code",
    objet: "concevoir un produit numérique reposant sur des outils no-code",
    livrables: [
      "Étude de cadrage",
      "Conclusions du dispositif de recherche utilisateur et de veille",
      "Modélisation des parcours utilisateurs pour chaque persona",
      "Spécifications fonctionnelles et techniques du projet",
      "Note de présentation de la stack technique proposée, éclairée par un benchmark",
      "Wireframes des 5 interfaces principales du projet",
    ],
    competences: [
      { code: "C1", libelle: "Cadrer le besoin d'un commanditaire en identifiant les enjeux métiers et techniques, en structurant les échanges avec les parties prenantes et en formulant des préconisations formalisées et priorisées, afin de co-construire une note de cadrage stratégique validée par les décisionnaires du projet", criteres: [
        "1.1 – Les échanges avec les parties prenantes sont structurés à l'aide d'une trame et permettent de recueillir des informations claires, complètes et exploitables ; le dispositif de recueil est adapté, le cas échéant, aux situations de handicap rencontrées",
        "1.2 – Une grille d'analyse des enjeux métier et techniques est produite à partir des échanges avec le commanditaire",
        "1.3 – Le besoin exprimé est synthétisé de manière structurée dans un livrable, en cohérence avec les données recueillies et les enjeux soulevés",
        "1.4 – Une note de cadrage priorisée est structurée selon les enjeux métier, technique, réglementaire et temporel",
        "1.5 – La note de cadrage formalise des préconisations justifiées par des arguments fonctionnels et adaptées aux contraintes du projet",
        // Numérotation du référentiel publié (deux critères 1.5).
        "1.5 – La synthèse est rédigée dans le respect des standards d'accessibilité éditoriale en vigueur",
      ] },
      { code: "C2", libelle: "Conduire une recherche utilisateur en élaborant un protocole d'investigation quantitative et qualitative conforme à la réglementation sur la gestion des données, afin de recueillir les besoins des publics cibles et de formuler un problème à résoudre par le produit numérique reposant sur des outils no-code", criteres: [
        "2.1 – Le protocole de recherche utilisateur est structuré, formalisé et précise les types de données à collecter, les sources potentielles et les méthodes qualitatives et quantitatives mobilisées",
        "2.2 – Les méthodes choisies sont adaptées aux objectifs de la recherche, compatibles avec les éventuelles situations de handicap et permettent de recueillir des données exploitables",
        "2.3 – Le protocole est conforme à la réglementation sur la gestion des données personnelles, notamment en matière de consentement et de traitement",
        "2.4 – Les besoins des publics cibles sont identifiés, synthétisés et illustrés à partir des données issues de l'enquête",
        "2.5 – Le problème à résoudre est formulé de manière claire, contextualisée et en lien direct avec les besoins analysés",
      ] },
      { code: "C3", libelle: "Réaliser une veille sur l'écosystème et les technologies no-code en définissant des sources pertinentes et en analysant les informations collectées, afin d'anticiper les usages émergents et de formuler des recommandations alignées avec l'état de l'art", criteres: [
        "3.1 – Les sources sélectionnées sont vérifiées, diversifiées et justifiées au regard des objectifs de veille",
        "3.2 – Les informations collectées sont organisées et actualisées selon une méthode de veille structurée",
        "3.3 – L'analyse met en évidence les usages émergents et les évolutions significatives de l'écosystème no-code",
        "3.4 – L'analyse permet de formuler des recommandations argumentées, opérationnelles et fondées sur les données issues de la veille",
        "3.5 – Les recommandations sont cohérentes avec les pratiques actuelles et les tendances identifiées dans l'état de l'art",
      ] },
      { code: "C4", libelle: "Structurer les parcours utilisateurs des publics cibles en modélisant, pour chaque persona, un user journey afin de projeter les interactions avec les fonctionnalités du produit numérique conçu avec des outils no-code", criteres: [
        "4.1 – Chaque public cible est défini dans un persona, à partir des besoins identifiés et décrit de manière claire et contextualisée ; les situations éventuelles de handicap sont prises en compte",
        "4.2 – Un user journey est modélisé pour chaque persona, en décrivant les étapes clés de l'expérience utilisateur, incluant le cas échéant des adaptations aux situations de handicap",
        "4.3 – Les parcours modélisés sont structurés, lisibles et illustrent la logique d'interaction attendue du persona avec le produit numérique",
      ] },
      { code: "C5", libelle: "Définir les objectifs d'un projet numérique en exploitant les résultats du cadrage et en intégrant les standards en matière d'accessibilité, de sécurité, de gestion des données et de numérique responsable, afin de valider avec le commanditaire le périmètre fonctionnel et technique du produit à concevoir avec des outils no-code", criteres: [
        "5.1 – Les objectifs du projet sont définis à partir des éléments issus du cadrage et structurés de manière opérationnelle et priorisée",
        "5.2 – Les objectifs intègrent les standards en matière d'accessibilité, de sécurité, de gestion des données et de numérique responsable",
        "5.3 – Le périmètre fonctionnel et technique du projet est défini en cohérence avec les besoins identifiés dans les user journeys des personas",
        "5.4 – Les objectifs et le périmètre du projet sont présentés dans un livrable structuré, conforme aux standards d'accessibilité éditoriale",
      ] },
      { code: "C6", libelle: "Réaliser un benchmark d'outils no-code en construisant une grille d'analyse fondée sur des critères objectifs et opérationnels, afin d'identifier les solutions les plus adaptées aux besoins du commanditaire et des utilisateurs finaux", criteres: [
        "6.1 – Une grille d'analyse structurée est élaborée à partir de critères clairs, objectifs et directement liés aux besoins du commanditaire et des personas",
        "6.2 – Les critères mobilisés permettent de comparer les outils no-code sur des aspects fonctionnels, techniques, économiques et liés à l'usage",
        "6.3 – Les résultats du benchmark sont analysés de manière synthétique, avec une justification des écarts entre les solutions et des recommandations sur les outils à privilégier",
        "6.4 – Les outils no-code retenus permettent de répondre aux besoins du commanditaire et aux usages des personas",
      ] },
      { code: "C7", libelle: "Définir l'architecture logicielle d'un produit numérique en évaluant plusieurs scénarios d'implémentation, en argumentant les choix d'outils no-code et de connecteurs au regard des exigences fonctionnelles, techniques, économiques et réglementaires du projet, afin de proposer une stack technique adaptée au besoin à couvrir", criteres: [
        "7.1 – Les scénarios d'implémentation envisageables sont présentés dans un tableau comparatif multicritères (type d'outil, couverture fonctionnelle, coûts, etc.)",
        "7.2 – Les choix techniques d'outils no-code et de connecteurs sont justifiés de manière argumentée à partir des contraintes du projet",
        "7.3 – L'architecture logicielle retenue est cartographiée et précise les flux de données, les interactions entre les outils et les connecteurs et les dépendances",
        "7.4 – La modélisation prend en compte les standards et réglementations applicables en termes de sécurité, de gestion des données et d'éco-conception",
        "7.5 – La stack technique proposée est adaptée au besoin à couvrir, sans surdimensionnement ni dépendances injustifiées",
      ] },
      { code: "C8", libelle: "Rédiger les spécifications fonctionnelles et techniques d'un projet en décrivant les caractéristiques des fonctionnalités à créer et les modalités d'implémentation des outils no-code, afin d'en formaliser les conditions de réalisation", criteres: [
        "8.1 – Les spécifications fonctionnelles décrivent de manière claire et détaillée les fonctionnalités attendues du produit",
        "8.2 – Les spécifications techniques décrivent les paramétrages, les flux de données et les interdépendances entre les outils no-code",
        "8.3 – Les modalités d'implémentation sont formalisées et décrivent les étapes nécessaires à la mise en œuvre du projet",
        "8.4 – L'ensemble des spécifications est structuré dans un livrable complet, élaboré dans le respect des standards d'accessibilité éditoriale",
      ] },
      { code: "C9", libelle: "Concevoir l'ergonomie des interfaces d'un produit numérique à l'aide d'outils no-code en réalisant des wireframes conformes aux standards d'ergonomie, d'utilisabilité, d'accessibilité et de référencement, afin de matérialiser les parcours utilisateurs définis pour chaque persona", criteres: [
        "9.1 – Les wireframes sont réalisés à l'aide d'un outil no-code et représentent les principales interfaces du produit",
        "9.2 – Les parcours utilisateurs définis pour chaque persona sont fidèlement matérialisés dans les wireframes",
        "9.3 – La disposition des éléments de chaque wireframe respecte les standards d'ergonomie et d'utilisabilité en vigueur",
        "9.4 – Les interfaces conçues intègrent les standards d'accessibilité et de référencement en vigueur",
      ] },
      { code: "C10", libelle: "Concevoir un dispositif de tests automatisés en élaborant, à partir des spécifications validées, des scénarios de test exploitant des outils no-code, afin de garantir la stabilité et le maintien en condition opérationnelle du produit numérique", criteres: [
        "10.1 – Chaque scénario de test est structuré, compréhensible et décrit les actions attendues ainsi que les résultats attendus",
        "10.2 – L'outil no-code d'automatisation des tests est identifié et les modalités d'implémentation sont décrites de manière prévisionnelle",
        "10.3 – Le dispositif de test proposé assure une couverture fonctionnelle priorisant les fonctionnalités critiques du projet",
      ] },
    ],
  },
  {
    num: 2, code: "RNCP41480BC02", intitule: "Piloter la réalisation d'un produit numérique reposant sur des outils no-code",
    objet: "présenter les modalités de pilotage en vue de la réalisation d'un produit numérique reposant sur des outils no-code",
    livrables: [
      "Note de présentation des modalités de pilotage mises en œuvre (outils, collaboration, rituels)",
      "Backlog priorisé de production avec décomposition du périmètre fonctionnel en user stories",
      "Note de présentation de l'équipe projet (profils, rôles, compétences attendues)",
      "Note de présentation des modalités de communication déployées",
    ],
    competences: [
      { code: "C11", libelle: "Déterminer les modalités agiles de pilotage d'un projet no-code en sélectionnant une méthode adaptée au contexte et en structurant les rituels, les outils de suivi et les indicateurs de performance, afin d'aligner les parties prenantes sur un cadre de gestion projet commun et d'assurer une progression mesurable", criteres: [
        "11.1 – La méthode de pilotage (Scrum, Kanban, hybride, etc.) est identifiée et justifiée au regard du contexte, des parties prenantes et de la nature du projet no-code",
        "11.2 – Les rituels agiles sont définis (type, fréquence, durée) et associés à des objectifs précis ; ils sont adaptés au contexte de l'équipe, y compris en cas de situation de handicap",
        "11.3 – Les outils de pilotage retenus permettent d'organiser les tâches, de suivre leur avancement et de faciliter la communication au sein de l'équipe projet",
      ] },
      { code: "C12", libelle: "Structurer le backlog de production d'un produit numérique en décomposant son périmètre fonctionnel et technique en features et en user stories priorisées, afin de planifier et d'organiser méthodiquement les tâches à réaliser avec des outils no-code", criteres: [
        "12.1 – Le périmètre fonctionnel et technique du produit est décomposé en features",
        "12.2 – Les features sont traduites en user stories rédigées selon un format standardisé (en tant que… je veux… afin de…)",
        "12.3 – Les user stories sont priorisées selon des critères clairs (valeur, urgence, dépendance)",
        "12.4 – Le backlog est structuré dans un outil adapté et permet une visualisation claire, priorisée et exploitable des tâches à réaliser",
      ] },
      { code: "C13", libelle: "Constituer une équipe projet pluridisciplinaire en identifiant les profils nécessaires au regard des objectifs du produit, en sélectionnant ou en recrutant les parties prenantes internes et/ou externes adaptées et en favorisant la collaboration transversale, afin de garantir la complémentarité des expertises et la capacité collective à délivrer les livrables attendus", criteres: [
        "13.1 – Les parties prenantes internes et externes à mobiliser sont identifiées et positionnées dans la gouvernance du projet",
        "13.2 – Les rôles et les responsabilités sont définis pour chaque membre de l'équipe, en lien avec les besoins du projet",
        "13.3 – Les tâches sont attribuées en fonction des compétences requises et des priorités définies dans le backlog",
        "13.4 – La composition de l'équipe est adaptée aux objectifs, au délai et aux ressources disponibles",
        "13.5 – Les conditions de collaboration (outils, calendrier, règles de communication) sont documentées et accessibles à tous",
      ] },
      { code: "C14", libelle: "Gérer la collaboration entre les parties prenantes d'un projet numérique reposant sur des outils no-code en instaurant un cadre de coopération aligné sur les objectifs du produit, en animant des points d'arbitrage fonctionnel et/ou technique et en organisant la transparence des échanges, afin de garantir une progression fluide, consensuelle et conforme aux enjeux", criteres: [
        "14.1 – Les outils et les canaux de communication et de collaboration sont adaptés aux profils (y compris situation de handicap) et à la disponibilité des parties prenantes",
        "14.2 – Les rituels de coordination et de collaboration sont mis en place, respectés et intégrés au rythme du projet",
        "14.3 – Des postures de collaboration agile (écoute, feedback, co-construction) sont mises en œuvre dans le suivi du projet",
        "14.4 – La gestion de la collaboration permet d'identifier les blocages, de faciliter les arbitrages et de suivre l'avancement du projet",
        "14.5 – Un tableau de suivi des contributions et validations des parties prenantes est mis à disposition du pilote de projet",
      ] },
      { code: "C15", libelle: "Communiquer sur l'avancement d'un projet numérique reposant sur des outils no-code en partageant, à un rythme adapté et au moyen de supports formalisés, les livrables produits par l'équipe mobilisée, afin d'informer le commanditaire et les parties prenantes de l'avancement et des évolutions du projet", criteres: [
        "15.1 – Les livrables produits sont présentés dans des supports clairs, structurés, accessibles et fidèles à l'état d'avancement du projet",
        "15.2 – L'avancement du projet est communiqué à un rythme régulier, adapté aux attentes du commanditaire et des parties prenantes",
        "15.3 – Les supports de communication utilisés sont adaptés au contenu partagé et facilitent la compréhension des évolutions du projet",
      ] },
    ],
  },
  {
    num: 3, code: "RNCP41480BC03", intitule: "Développer un produit numérique avec des outils no-code",
    objet: "développer un produit numérique avec des outils no-code",
    livrables: [
      "Application web développée avec des outils no-code, navigable à partir d'une URL",
      "Documentation technique du projet (structure de la base de données, API mobilisées, automatisations, sécurisation des données)",
      "Rapport de recette de l'application",
    ],
    competences: [
      { code: "C16", libelle: "Créer une base de données à l'aide d'outils no-code en structurant les tables et en implémentant les relations définies dans les spécifications techniques du projet, afin de stocker et de servir, dans le respect des standards de sécurité et de gestion des données, les données nécessaires au bon fonctionnement du produit numérique", criteres: [
        "16.1 – Les tables sont créées à partir des spécifications techniques et nommées de manière explicite, dans le respect des standards de structuration, de nommage et de lisibilité",
        "16.2 – Les champs sont correctement typés et complétés avec les propriétés nécessaires (unicité, clés, formats)",
        "16.3 – Les relations entre les tables sont implémentées conformément aux spécifications, avec les bons types de liens",
        "16.4 – La base de données respecte les standards et la réglementation applicable en termes de sécurité et de gestion des données (accès, visibilité, confidentialité)",
      ] },
      { code: "C17", libelle: "Interfacer un produit numérique avec une API tierce grâce à des outils no-code, en exploitant les opérations CRUD disponibles et en respectant les standards de sécurité et de gestion des données, afin de mettre en place les fonctionnalités attendues par le commanditaire", criteres: [
        "17.1 – L'API tierce est identifiée et documentée ; ses opérations CRUD sont exploitées, dans le respect de sa documentation, pour répondre aux besoins du projet",
        "17.2 – La configuration de la connexion API est sécurisée (authentification, clés, protocoles)",
        "17.3 – Les échanges de données sont testés et restitués de manière structurée, selon les formats attendus, dans le produit",
        "17.4 – L'interface API respecte les standards et la réglementation applicable en termes de sécurité et de gestion des données",
      ] },
      { code: "C18", libelle: "Configurer l'automatisation d'un processus en définissant, avec des outils no-code, des règles d'exécution et des événements de déclenchement, afin d'assurer la réalisation autonome de tâches contribuant au bon fonctionnement du produit numérique", criteres: [
        "18.1 – Le séquencement du processus automatisé est défini à partir des spécifications fonctionnelles et techniques validées du projet",
        "18.2 – Les événements déclencheurs et les règles d'exécution sont configurés dans le respect des règles de fonctionnement des outils no-code mobilisés",
        "18.3 – L'automatisation permet l'exécution autonome et fiable de tâches contribuant au bon fonctionnement du produit",
        "18.4 – Un rapport est configuré et généré pour identifier et localiser les erreurs d'exécution dans le processus automatisé",
      ] },
      { code: "C19", libelle: "Créer le prototype fonctionnel d'un produit numérique en configurant les outils no-code et les connecteurs de la stack technique validée, afin de proposer au commanditaire un démonstrateur testable centré sur les fonctionnalités critiques du projet", criteres: [
        "19.1 – Le prototype intègre les fonctionnalités critiques du projet telles qu'identifiées dans le backlog",
        "19.2 – Les outils no-code et connecteurs utilisés correspondent à ceux définis dans la stack technique",
        "19.3 – Le prototype est navigable, testable et restitue les parcours utilisateurs principaux",
        "19.4 – L'implémentation des interfaces du prototype respecte les standards d'accessibilité numérique (RGAA, WCAG)",
        "19.5 – Le livrable est accessible par le commanditaire pour tests et retours",
      ] },
      { code: "C20", libelle: "Construire les interfaces d'un produit numérique avec des outils no-code, en configurant leurs composants visuels et les interactions, dans le respect des standards d'ergonomie, d'accessibilité, d'utilisabilité, de référencement et d'éco-conception, afin de permettre aux utilisateurs finaux de réaliser leurs parcours depuis tout type de terminal", criteres: [
        "20.1 – Les interfaces sont construites à l'aide d'un outil no-code et intègrent les composants visuels définis dans les wireframes",
        "20.2 – Les interactions entre composants sont configurées selon les scénarios d'usage définis dans les spécifications fonctionnelles",
        "20.3 – Les interfaces assemblées répondent aux standards d'ergonomie, d'utilisabilité et d'accessibilité en vigueur",
        "20.4 – Les interfaces sont optimisées pour le référencement (balises, structures, métadonnées)",
        "20.5 – Les interfaces s'adaptent aux principaux types de terminaux (responsive design)",
      ] },
      { code: "C21", libelle: "Configurer les outils de la stack technique d'un produit numérique no-code en paramétrant les composants adaptés via les interfaces d'administration, dans le respect des spécifications validées et des bonnes pratiques d'accessibilité, de sécurité, de gestion des données et de performance environnementale, afin d'assurer la mise en œuvre des fonctionnalités attendues", criteres: [
        "21.1 – Les outils de la stack sont configurés conformément aux spécifications fonctionnelles et techniques",
        "21.2 – Les composants technologiques nécessaires sont paramétrés via les interfaces d'administration des outils no-code",
        "21.3 – La configuration respecte les standards d'accessibilité, de sécurité, de gestion des données personnelles et de performance environnementale",
        "21.4 – La stack technique permet la mise en œuvre effective des fonctionnalités attendues du produit",
        "21.5 – Les fonctionnalités sont déployées dans le respect des règles de fonctionnement des outils no-code, sans conflit de configuration",
      ] },
      { code: "C22", libelle: "Sécuriser l'accès et les flux de données d'un produit numérique no-code en définissant une politique de sécurité conforme à la réglementation, en configurant les rôles, les droits et les journaux d'accès et en documentant les règles de circulation des données, afin d'anticiper les risques juridiques et techniques et d'assurer la conformité du système", criteres: [
        "22.1 – Les règles de rôles et de droits d'accès sont définies conformément aux spécifications et appliquées dans les outils no-code",
        "22.2 – Les flux de données sont configurés, à chaque étape du traitement, de manière à limiter les risques de fuite, de modification ou d'accès non autorisé",
        "22.3 – Une politique de sécurité est définie et les configurations applicatives implémentées sont conformes aux spécifications",
        "22.4 – L'implémentation respecte les obligations légales et réglementaires en matière de protection des données et de sécurité",
        "22.5 – Un plan de gestion des risques liés à la sécurité des données est formalisé",
      ] },
      { code: "C23", libelle: "Réaliser la recette fonctionnelle et technique d'un produit numérique reposant sur des outils no-code en implémentant des scénarios de tests automatisés et en centralisant les anomalies dans un outil de gestion, afin de valider la stabilité du produit, corriger les dysfonctionnements et garantir son bon fonctionnement dans la durée", criteres: [
        "23.1 – Les cas de tests sont implémentés dans un outil d'automatisation, à partir des scénarios validés issus des spécifications",
        "23.2 – Les tests sont exécutés et les résultats sont documentés de manière claire et structurée",
        "23.3 – Les anomalies détectées sont centralisées dans un outil de gestion, avec un système de suivi et de classification",
        "23.4 – Les corrections mises en œuvre améliorent, de manière vérifiable, la stabilité et garantissent un fonctionnement conforme aux spécifications",
      ] },
      { code: "C24", libelle: "Documenter le fonctionnement d'un produit numérique no-code en formalisant les choix et les modalités d'implémentation, dans le respect des règles de nommage et des conventions sémantiques, à l'aide d'un outil collaboratif, afin d'en faciliter la maintenance et l'évolutivité", criteres: [
        "24.1 – Les choix d'implémentation sont décrits de manière claire, en lien avec les objectifs fonctionnels et techniques du projet",
        "24.2 – Les modalités de configuration des outils et des connecteurs sont documentées dans un outil collaboratif",
        "24.3 – Les règles de nommage et les conventions sémantiques sont respectées dans l'ensemble de la documentation",
        "24.4 – La documentation permet de comprendre le fonctionnement du produit et d'en faciliter la maintenance et les évolutions",
        "24.5 – La documentation est formalisée dans le respect des standards d'accessibilité éditoriale",
      ] },
    ],
  },
  {
    num: 4, code: "RNCP41480BC04", intitule: "Déployer et faire évoluer un produit numérique réalisé à partir d'outils no-code",
    objet: "déployer et faire évoluer un produit numérique réalisé à partir d'outils no-code",
    livrables: [
      "Note de présentation du protocole de tests utilisateurs déployé et des résultats obtenus",
      "Plan de formation des utilisateurs cibles",
      "Plateforme de monitoring configurée et deux modèles de rapports de données",
      "Note de présentation de la méthodologie d'amélioration continue mise en place",
      "Dossier complet d'aide à l'industrialisation du produit au sein d'un système d'information",
    ],
    competences: [
      { code: "C25", libelle: "Concevoir une démarche de tests utilisateurs en structurant un protocole adapté aux personas et aux parcours définis, afin de recueillir des retours d'expérience quantitatifs et qualitatifs sur l'usage du produit numérique", criteres: [
        "25.1 – Le protocole de tests est structuré et adapté aux profils des personas et aux parcours définis ; il tient compte des situations de handicap rencontrées",
        "25.2 – Les objectifs des tests sont formulés de manière claire et alignés avec la finalité des fonctionnalités testées",
        "25.3 – Les modalités de recueil des retours sont formalisées et permettent de collecter, dans le respect de la réglementation, des données quantitatives et qualitatives",
        "25.4 – Le protocole de tests permet d'identifier des axes d'amélioration structurés à partir de l'expérience réelle des utilisateurs",
      ] },
      { code: "C26", libelle: "Organiser la montée en compétences des publics cibles en structurant des parcours de formation et de mise en pratique, afin de leur permettre d'utiliser, de manière autonome et dans le respect des règles de droits définis, un produit numérique reposant sur des outils no-code", criteres: [
        "26.1 – Les besoins de formation des publics cibles sont définis en cohérence avec les personas et les spécifications du produit",
        "26.2 – Les parcours de formation sont structurés en modules progressifs intégrant explications et mise en pratique",
        "26.3 – Ils sont adaptés aux profils des publics et aux droits d'usage accordés ; leur rédaction respecte les standards d'accessibilité éditoriale",
        "26.4 – Le dispositif de formation favorise l'autonomie d'utilisation dans le respect des règles de rôles, de droits d'accès et de sécurité",
      ] },
      { code: "C27", libelle: "Réaliser une démonstration du fonctionnement d'un produit numérique reposant sur du no-code en structurant une présentation adaptée aux besoins et aux usages des publics ciblés, afin de faciliter sa prise en main et encourager son adoption", criteres: [
        "27.1 – La démonstration est construite à partir des user journeys des personas du projet",
        "27.2 – Le déroulé de la présentation est structuré, rythmé et illustré, et met en avant les points clés du produit",
        "27.3 – La démonstration permet une prise en main facilitée et suscite l'intérêt et l'adhésion des utilisateurs cibles",
      ] },
      { code: "C28", libelle: "Analyser les données quantitatives et qualitatives de trafic et d'usage d'un produit numérique reposant sur du no-code en configurant les fonctionnalités d'une console de monitoring spécialisée, afin d'identifier des pistes d'amélioration continue", criteres: [
        "28.1 – La console de monitoring est configurée et permet de collecter des données de trafic et d'usage",
        "28.2 – Les indicateurs suivis sont mesurables et alignés avec les objectifs du produit",
        "28.3 – Les données sont analysées, restituées de manière synthétique et croisées avec les parcours utilisateurs",
        "28.4 – Des pistes d'amélioration continue sont dégagées à partir de l'analyse des données",
      ] },
      { code: "C29", libelle: "Piloter l'amélioration continue d'un produit numérique reposant sur des outils no-code en structurant, à partir des retours utilisateurs, des données de performance et des incidents, un dispositif d'itérations priorisées et en animant une gouvernance produit partagée, afin d'optimiser la valeur, la qualité et la durabilité de la solution livrée", criteres: [
        "29.1 – Les évolutions fonctionnelles sont identifiées à partir des retours des utilisateurs, de l'équipe projet et/ou des données de trafic et d'usage",
        "29.2 – Les évolutions techniques sont documentées dans le backlog et priorisées selon leur impact sur le produit",
        "29.3 – Les mises à jour de sécurité recommandées par les éditeurs des outils no-code sont appliquées et tracées",
        "29.4 – Les choix d'itération sont justifiés dans un journal de décision",
        "29.5 – Le processus d'amélioration continue garantit la stabilité de l'applicatif et prévient les régressions par des tests automatisés",
      ] },
      { code: "C30", libelle: "Structurer une architecture de serveurs adaptée aux besoins d'un produit numérique reposant sur des outils no-code en dimensionnant les ressources nécessaires et en configurant les produits et services requis, dans le respect des standards de sécurité et de gestion des données, afin de proposer un hébergement souverain", criteres: [
        "30.1 – Les besoins en ressources serveur sont identifiés à partir des spécifications fonctionnelles et techniques du produit",
        "30.2 – Les produits et services nécessaires à l'hébergement sont sélectionnés, installés et configurés",
        "30.3 – L'architecture est dimensionnée, à partir d'hypothèses de trafic et d'usage, pour garantir la performance et la disponibilité du produit",
        "30.4 – La configuration respecte les standards de sécurité, de gestion des données et d'hébergement souverain",
      ] },
      { code: "C31", libelle: "Livrer un produit numérique reposant sur des outils no-code sur un serveur autogéré en transférant son code source et sa base de données via des scripts, afin de permettre son utilisation par les utilisateurs finaux à partir de leurs terminaux de consultation", criteres: [
        "31.1 – Le code source et la base de données sont exportés dans un format compatible avec l'environnement cible, conformément aux spécifications",
        "31.2 – Le transfert est automatisé via des scripts et/ou des protocoles sécurisés",
        "31.3 – Le produit est accessible et fonctionnel depuis un terminal utilisateur après déploiement",
      ] },
      { code: "C32", libelle: "Accompagner les parties prenantes d'un projet no-code dans une démarche de réversibilité en structurant un plan de transfert incluant la documentation stratégique, les dépendances critiques et les scénarios de redéveloppement, afin de garantir la continuité fonctionnelle, la maintenabilité et la souveraineté des données", criteres: [
        "32.1 – Le plan de réversibilité est formalisé avec inventaire des dépendances critiques et des modalités de transfert",
        "32.2 – Le plan de réversibilité documente l'architecture, les outils, les paramétrages et les choix techniques réalisés",
        "32.3 – Les scénarios de redéveloppement sont formalisés et alignés sur les cas d'usage principaux",
        "32.4 – Une évaluation des risques en cas de rupture de service est rédigée avec plan de mitigation associé",
        "32.5 – Le livrable de passation est structuré dans le respect des standards d'accessibilité éditoriale",
      ] },
    ],
  },
];
