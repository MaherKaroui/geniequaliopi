/**
 * TP ECSR (RNCP35329), bloc 2 « Sensibiliser l'ensemble des usagers de la route à l'adoption de
 * comportements sûrs et respectueux de l'environnement » : exercices IND 11 de quatre matières.
 */
import type { ECSRMatiereExercices } from "./types";

export const ECSR_MATIERES_C: ECSRMatiereExercices[] = [
  // ───────────────────────────────────────────────────────────────────────────
  {
    matiere: "Analyser une demande relative à une prestation de sensibilisation",
    pratiques: [
      {
        titre: "Analyser la demande de l'entreprise Transports Martin",
        contexte:
          "L'auto-école développe une activité de sensibilisation à la sécurité routière auprès des entreprises. La responsable RH de Transports Martin, entreprise fictive de livraison, vient d'envoyer une demande écrite. Votre tuteur vous confie l'analyse de cette demande avant le rendez-vous téléphonique prévu en fin de semaine.",
        consignes: [
          "Reformulez la demande en identifiant le commanditaire, le public cible et les objectifs attendus.",
          "Listez les informations manquantes que vous devez obtenir lors de l'entretien avec la responsable RH.",
          "Présentez le contexte réglementaire qui conduit l'employeur à agir sur le risque routier professionnel.",
          "Indiquez si la demande est réalisable en l'état et proposez les ajustements nécessaires.",
        ],
        visuel: "cahierDesCharges",
        legendeVisuel: "Document 1 : demande de prestation reçue de la responsable RH de Transports Martin.",
        copie: [
          [
            "Le commanditaire est l'entreprise Transports Martin, représentée par sa responsable RH qui a envoyé la demande. Le public cible est composé de salariés livreurs, donc des conducteurs professionnels qui passent une grande partie de leur journée sur la route. L'objectif est de les sensibiliser au risque routier professionnel sur trois thèmes : le téléphone au volant, la fatigue et la vitesse. La prestation attendue dure 2 h, pour 12 participants, dans la salle de réunion de l'entreprise.",
            "Je reformule la demande ainsi : la responsable RH de Transports Martin souhaite que {ae} anime une séance de 2 h de sensibilisation au risque routier professionnel pour ses livreurs. Le public est adulte, expérimenté et conduit tous les jours pour son travail. Les objectifs sont de faire prendre conscience des dangers liés au téléphone, à la fatigue et à la vitesse, et de faire évoluer les comportements. La séance se tiendrait dans les locaux de l'entreprise, avec 12 participants.",
            "D'après le document, la demande vient de la responsable RH, qui agit pour le compte de la direction de Transports Martin. Les bénéficiaires sont les livreurs de l'entreprise, qui compte 25 salariés. L'entreprise attend une action courte de 2 h pour 12 personnes, centrée sur trois comportements à risque : l'usage du téléphone, la conduite en état de fatigue et la vitesse. J'en déduis un objectif de prévention : que chaque livreur reparte avec des règles concrètes applicables pendant ses tournées.",
          ],
          [
            "Avant de construire quoi que ce soit, je dois savoir quels véhicules sont utilisés (utilitaires, poids lourds, deux-roues), les horaires et la durée des tournées, et si l'entreprise a connu des accidents ou des sinistres récents. Je demanderai aussi si le risque routier figure déjà dans le document unique, quelles dates sont possibles, si la direction souhaite être présente et quel budget est prévu pour cette action.",
            "Je prépare une liste de questions pour l'entretien : le type de véhicules conduits, le nombre de kilomètres parcourus en moyenne, l'organisation des tournées et les pressions sur les délais, les éventuels incidents déjà survenus, la politique de l'entreprise sur le téléphone. Je dois aussi connaître le matériel disponible dans la salle de réunion, les créneaux possibles sans perturber les livraisons et le mode de financement envisagé.",
            "Plusieurs informations ne figurent pas dans la demande. Je dois savoir pourquoi l'entreprise agit maintenant (accident, contrôle, demande de l'assureur), quel est le niveau d'expérience des livreurs et s'il y a des nouveaux embauchés. Il me faut aussi les contraintes de planning, l'équipement de la salle (écran, vidéoprojecteur), le budget, et savoir qui sera notre interlocuteur le jour de la séance pour l'accueil des participants.",
          ],
          [
            "L'employeur a une obligation générale de sécurité envers ses salariés prévue par le Code du travail. Il doit évaluer les risques et les inscrire dans le document unique d'évaluation des risques, ce qui inclut le risque routier quand les salariés conduisent pour leur travail. Le risque routier est souvent présenté comme l'une des premières causes d'accident mortel au travail. Il existe aussi l'obligation de désigner le conducteur lorsqu'une infraction est commise avec un véhicule de l'entreprise.",
            "Pour Transports Martin, le cadre est d'abord le Code du travail : l'employeur doit protéger la santé et la sécurité de ses salariés et évaluer tous les risques, dont les déplacements professionnels, dans le document unique. Les actions de prévention, comme une sensibilisation, font partie des mesures possibles. Du côté du Code de la route, l'usage du téléphone tenu en main est interdit en conduisant et l'entreprise doit désigner le salarié conducteur en cas d'infraction relevée avec un véhicule de société.",
            "Je rappelle que le risque routier est reconnu comme un risque professionnel à part entière, souvent cité parmi les principales causes de décès liés au travail. L'employeur doit l'évaluer et le faire figurer dans le document unique d'évaluation des risques, puis mettre en place des actions de prévention. Notre intervention répond donc à une obligation de prévention. J'ajouterai aussi les règles du Code de la route sur le téléphone et les vitesses, que les livreurs doivent respecter comme tout conducteur.",
          ],
          [
            "La demande est réalisable, mais je relève un point : l'entreprise compte 25 salariés et la séance prévoit 12 participants. Pour que tous les livreurs soient sensibilisés, je proposerai deux sessions de 2 h, à des dates différentes pour ne pas bloquer les tournées. Je vérifierai aussi que la salle permet une animation interactive. Enfin, je suggérerai un court questionnaire avant la séance pour adapter les exemples aux tournées réelles des livreurs.",
            "En l'état, une séance de 2 h pour 12 personnes est cohérente avec les trois thèmes demandés. En revanche, il resterait environ la moitié des salariés non sensibilisés, ce qui n'est pas logique pour une action de prévention. Je propose donc de dupliquer la séance. Je propose aussi d'associer la direction au bilan, pour que les règles évoquées (par exemple ne pas appeler un livreur pendant qu'il conduit) soient reprises dans l'organisation du travail.",
            "{prenom} : à mon avis la prestation est faisable, à condition de prévoir deux groupes pour couvrir les 25 salariés, chaque groupe restant à 12 participants environ pour garder des échanges. Deux heures suffisent pour trois thèmes si l'on reste concret. Je conseille d'ajouter un temps sur l'organisation des tournées, car la fatigue et la vitesse dépendent aussi des délais imposés. Je demanderai la validation de ces ajustements avant de rédiger le devis.",
          ],
        ],
        corrige: [
          "Commanditaire : Transports Martin, demande portée par la responsable RH ; bénéficiaires : livreurs (conducteurs professionnels adultes).",
          "Objectifs : prévenir le risque routier professionnel sur le téléphone au volant, la fatigue et la vitesse ; format 2 h, 12 participants, salle de l'entreprise.",
          "Informations manquantes : véhicules utilisés, organisation et durée des tournées, sinistralité, politique interne, équipement de la salle, dates, budget, interlocuteur.",
          "Cadre réglementaire : obligation de sécurité de l'employeur (Code du travail), évaluation du risque routier dans le document unique, actions de prévention.",
          "Code de la route : interdiction du téléphone tenu en main, obligation de désigner le conducteur en cas d'infraction avec un véhicule de société.",
          "Écart à signaler : 25 salariés pour 12 places, d'où une proposition de deux sessions ; ajustements validés avec le client avant le devis.",
        ],
      },
      {
        titre: "Analyser la demande du collège Jean-Moulin",
        contexte:
          "Le collège Jean-Moulin (établissement fictif) a sollicité l'auto-école pour une intervention auprès d'une classe de 5e. L'affiche de présentation du projet a été transmise par le professeur référent. Votre tuteur vous demande d'analyser la demande avant de confirmer la participation de l'auto-école.",
        consignes: [
          "Identifiez le public, le cadre éducatif de l'intervention et les objectifs pédagogiques.",
          "Repérez les contraintes de sécurité et d'organisation liées aux deux ateliers prévus.",
          "Rédigez les questions à poser au professeur référent avant de confirmer.",
        ],
        visuel: "atelierScolaire",
        legendeVisuel: "Document 2 : affiche de l'intervention prévue au collège Jean-Moulin.",
        copie: [
          [
            "Le public est une classe de 5e de 26 élèves, donc des jeunes d'environ 12 ans qui se déplacent surtout à pied ou à vélo. L'intervention s'inscrit dans la préparation de l'ASSR 1, l'attestation scolaire de sécurité routière passée en classe de 5e. Les objectifs sont de faire adopter des comportements sûrs en tant que piéton et cycliste : savoir traverser, être vu, maîtriser son vélo et respecter les règles de base.",
            "D'après l'affiche, il s'agit de 26 élèves de 5e du collège Jean-Moulin. Le cadre est l'éducation à la sécurité routière au collège, avec la préparation de l'ASSR 1. Je dégage deux objectifs : sur la piste vélo, apprendre à contrôler son vélo et à respecter la signalisation ; sur l'atelier piéton, apprendre à choisir un endroit sûr pour traverser et à prendre l'information avant de s'engager.",
            "Je retiens que l'intervention concerne des collégiens de 5e, à l'âge où beaucoup commencent à se déplacer seuls. L'ASSR 1 vérifie des connaissances de piéton, de passager et de cycliste, ce qui explique le choix des ateliers piste vélo et traversée piéton. Mon objectif sera de rendre ces règles concrètes en deux heures, en faisant pratiquer chaque élève plutôt que de faire un cours magistral.",
          ],
          [
            "Avec 26 élèves et deux ateliers, il faut séparer la classe en deux groupes qui tournent. Chaque atelier doit être encadré par un adulte : je ne peux pas surveiller seul deux espaces. La piste vélo doit être installée dans un lieu fermé à la circulation, avec les cônes, et je dois vérifier l'état des vélos (freins, pneus) et le port du casque. Les gilets servent à la visibilité. La durée de 2 h impose un minutage précis.",
            "Les contraintes principales sont la sécurité physique et l'encadrement. Les ateliers se déroulent avec des vélos, donc il faut un espace sans voitures, un contrôle du matériel et des casques pour tous. Le collège reste responsable de ses élèves, un enseignant doit donc être présent. Il faut aussi prévoir le temps de mise en place des cônes, le transport du matériel par {ae} et une solution de repli en cas de pluie.",
            "Je liste : effectif important pour un seul intervenant, d'où la nécessité de deux groupes et d'un second adulte ; matériel à transporter et à installer (cônes, vélos, gilets) ; sécurité sur la piste vélo, avec un terrain clos et des vélos vérifiés ; élèves qui ne savent peut-être pas tous rouler à vélo ; gestion du temps pour que chaque groupe passe sur les deux ateliers dans les 2 h.",
          ],
          [
            "Je poserai ces questions : quel espace du collège sera disponible et est-il fermé à la circulation ? Combien d'adultes du collège seront présents ? Les élèves ont-ils tous des casques ou faut-il en apporter ? Y a-t-il des élèves en situation de handicap ou dispensés d'activité physique ? Les vélos sont-ils fournis par le collège ou par {ae} ? Une salle est-elle prévue en cas de mauvais temps ?",
            "Avant de confirmer, je demanderai au professeur référent la date et les horaires exacts, le lieu des ateliers, le nombre d'accompagnateurs, et si l'intervention doit être facturée ou si elle s'inscrit dans un partenariat. Je veux aussi savoir ce que les élèves ont déjà travaillé en classe pour l'ASSR 1, afin de ne pas répéter, et si l'établissement souhaite un document de bilan après la séance.",
            "Mes questions : qui assure la responsabilité des élèves pendant les ateliers ? Quel est le niveau des élèves à vélo ? Le collège dispose-t-il d'une cour assez grande pour une piste ? Faut-il une autorisation des familles pour l'activité vélo ? Quel est le budget ou le mode de financement ? Enfin, je proposerai une visite rapide des lieux quelques jours avant, pour préparer l'implantation des cônes.",
          ],
        ],
        corrige: [
          "Public : 26 élèves de 5e ; cadre : éducation à la sécurité routière au collège, préparation de l'ASSR 1 (passée en 5e).",
          "Objectifs : comportements sûrs du piéton (traversée, prise d'information) et du cycliste (maîtrise du vélo, visibilité, règles).",
          "Organisation : deux groupes en rotation sur les deux ateliers, minutage sur 2 h, un adulte par atelier.",
          "Sécurité : espace fermé à la circulation, vélos vérifiés, casques et gilets, présence d'un enseignant du collège responsable des élèves.",
          "Questions au référent : lieu, encadrement, matériel fourni, élèves à besoins particuliers, repli météo, acquis préalables, financement.",
        ],
      },
      {
        titre: "Rédiger une proposition commerciale pour un club de seniors",
        contexte:
          "Le président d'un club de retraités fictif de la commune a contacté l'auto-école : les adhérents souhaitent « remettre à jour leur code » et se rassurer au volant. Il demande une proposition écrite pour une séance collective. Votre tuteur vous confie la rédaction de cette proposition.",
        consignes: [
          "Analysez les besoins probables de ce public et les précautions de posture à adopter.",
          "Présentez la structure de la proposition commerciale (rubriques et contenu de chacune).",
          "Rédigez le message d'accompagnement envoyé avec la proposition.",
        ],
        copie: [
          [
            "Les adhérents conduisent souvent depuis longtemps et n'ont pas connu certaines évolutions : giratoires, zones 30, nouvelles règles sur les distances avec les cyclistes. Ils peuvent aussi s'interroger sur l'effet de l'âge, de la vue ou de certains médicaments sur la conduite. Je dois éviter toute posture de jugement : l'objectif est de rassurer et d'actualiser leurs connaissances, pas de leur dire qu'ils doivent arrêter de conduire.",
            "J'identifie trois besoins : actualiser les règles du Code de la route qui ont changé, comprendre les nouveaux aménagements (giratoires, zones de rencontre, doubles-sens cyclables) et faire le point sur les capacités utiles à la conduite (vision, attention, réflexes). Ce public est très sensible au regard porté sur lui, je dois donc valoriser son expérience et proposer des échanges plutôt qu'un examen.",
            "Le public est composé de conducteurs expérimentés, parfois inquiets à l'idée de perdre leur autonomie. Leur besoin est double : connaître les règles actuelles et gagner en confiance. Je dois adopter une posture bienveillante, utiliser des exemples de leur commune, parler fort et clairement, prévoir des supports lisibles en grands caractères et proposer, en option, une évaluation de conduite individuelle avec un enseignant de {ae}.",
          ],
          [
            "Ma proposition comprendra : le rappel du contexte et de la demande ; les objectifs de la séance ; le programme détaillé (règles récentes, signalisation, giratoires, facteurs liés à l'âge) ; les méthodes (quiz, vidéos, échanges) ; l'intervenant et ses qualifications ; la durée, le lieu et le nombre de participants ; le tarif et les conditions de règlement ; les modalités d'évaluation ; la date de validité de l'offre.",
            "Je structure le document en rubriques : présentation de {ae} ; compréhension de la demande, reformulée avec les mots du club ; objectifs pédagogiques ; déroulé de la séance ; moyens matériels nécessaires ; modalités d'évaluation de satisfaction ; option de séance de conduite individuelle ; conditions financières ; contact et signature. Je termine par un encadré de validation à retourner signé.",
            "La proposition suit un ordre logique : d'abord ce que nous avons compris (contexte, public, attentes), ensuite ce que nous proposons (objectifs, contenu, méthodes, durée), puis comment cela se déroule (lieu, matériel, intervenant, accessibilité), enfin les conditions (prix, annulation, validité de l'offre). J'ajoute un questionnaire de satisfaction en fin de séance pour que le club ait un retour concret. Je relis enfin le document avec mon tuteur avant l'envoi.",
          ],
          [
            "Bonjour Monsieur le Président, suite à notre échange, je vous adresse la proposition de {ae} pour la séance de remise à niveau du Code de la route destinée aux adhérents du club. Vous y trouverez le programme, l'organisation et les conditions. Je reste disponible pour l'adapter à vos souhaits, notamment sur la date et la durée. Bien cordialement, {prenom}, enseignant de la conduite en formation.",
            "Bonjour, je vous remercie pour votre confiance. Comme convenu, vous trouverez ci-joint notre proposition pour une séance collective sur les évolutions du Code de la route et la conduite en toute confiance. Nous avons privilégié une approche conviviale, fondée sur des échanges et des exemples locaux. N'hésitez pas à me contacter pour toute question. Cordialement, {prenom}, pour {ae}. Une date pourra être fixée dès votre accord.",
            "Monsieur, vous trouverez en pièce jointe la proposition de {ae} répondant à la demande de votre club. Elle reprend les attentes exprimées par vos adhérents : actualiser leurs connaissances et se sentir plus à l'aise au volant. Je vous propose un court échange téléphonique pour la valider ensemble et fixer une date. Dans l'attente de votre retour, je vous prie d'agréer mes salutations distinguées. {prenom}",
          ],
        ],
        corrige: [
          "Besoins identifiés : actualisation des règles et des aménagements récents, confiance au volant, facteurs liés à l'âge (vision, attention, médicaments).",
          "Posture : bienveillance, valorisation de l'expérience, absence de jugement sur l'aptitude, supports lisibles.",
          "Proposition structurée : contexte reformulé, objectifs, programme, méthodes, intervenant, durée/lieu/effectif, tarif et conditions, évaluation, validité.",
          "Option pertinente : évaluation de conduite individuelle proposée sans caractère obligatoire.",
          "Message d'accompagnement court, courtois, rappelant l'objet, invitant à un échange de validation, signé au nom de l'auto-école.",
        ],
      },
    ],
    qcm: [
      [
        {
          question: "D'après la demande de Transports Martin, qui est à l'origine de la demande de prestation ?",
          options: ["Le gérant de l'auto-école", "La responsable RH de l'entreprise", "Un livreur de l'entreprise", "L'assureur de l'entreprise"],
          bonne: 1,
          explication: "Le document indique que la demande a été envoyée par la responsable RH.",
          visuel: "cahierDesCharges",
        },
        {
          question: "Quels thèmes la demande de Transports Martin cite-t-elle ?",
          options: ["Alcool, drogues, ceinture", "Éco-conduite, pneumatiques, chargement", "Téléphone au volant, fatigue, vitesse", "Giratoires, priorité à droite, stationnement"],
          bonne: 2,
          explication: "Les trois thèmes demandés sont le téléphone au volant, la fatigue et la vitesse.",
          visuel: "cahierDesCharges",
        },
        {
          question: "L'entreprise compte 25 salariés et la séance prévoit 12 participants. Quelle réponse est la plus pertinente ?",
          options: ["Accepter 25 personnes dans une seule séance", "Refuser la demande", "Réduire la séance à 1 h", "Proposer deux sessions pour couvrir l'ensemble des salariés"],
          bonne: 3,
          explication: "Deux sessions permettent de sensibiliser tous les livreurs tout en gardant un groupe propice aux échanges.",
          visuel: "cahierDesCharges",
        },
        {
          question: "Dans quel document l'employeur doit-il faire figurer l'évaluation du risque routier de ses salariés qui conduisent pour le travail ?",
          options: ["Le document unique d'évaluation des risques", "Le règlement intérieur de l'auto-école", "Le livret d'apprentissage", "Le registre des entrées et sorties du personnel"],
          bonne: 0,
          explication: "Le document unique recense l'évaluation de tous les risques professionnels, dont le risque routier.",
        },
        {
          question: "Quelle formulation sur le risque routier professionnel est la plus juste ?",
          options: ["Il ne concerne que les chauffeurs poids lourds", "Il est souvent présenté comme l'une des premières causes d'accident mortel au travail", "Il relève uniquement de la responsabilité du salarié", "Il n'a aucun lien avec le Code du travail"],
          bonne: 1,
          explication: "Le risque routier est reconnu comme un risque professionnel majeur, souvent cité parmi les premières causes de décès au travail.",
        },
        {
          question: "Lors de l'analyse d'un cahier des charges, que faut-il faire en premier ?",
          options: ["Envoyer le devis", "Réserver la salle", "Reformuler la demande pour vérifier qu'elle est bien comprise", "Commander des supports imprimés"],
          bonne: 2,
          explication: "La reformulation permet de s'assurer que l'on a compris le besoin avant de construire une réponse.",
        },
        {
          question: "Quelle information est indispensable pour adapter une action destinée à des livreurs ?",
          options: ["La couleur des véhicules", "Le nombre d'élèves de l'auto-école", "Les horaires d'ouverture du collège voisin", "Le type de véhicules conduits et l'organisation des tournées"],
          bonne: 3,
          explication: "Les véhicules et l'organisation du travail déterminent les situations de risque à traiter.",
        },
        {
          question: "Lorsqu'une infraction est relevée avec un véhicule de société, que doit faire l'employeur ?",
          options: ["Désigner le salarié qui conduisait", "Payer l'amende sans rien signaler", "Demander au salarié de repasser son permis", "Contester systématiquement l'avis"],
          bonne: 0,
          explication: "Le Code de la route oblige l'employeur à désigner le conducteur lors d'une infraction relevée avec un véhicule de l'entreprise.",
        },
        {
          question: "Qu'est-ce qu'une proposition commerciale doit obligatoirement présenter au client ?",
          options: ["Le chiffre d'affaires de l'auto-école", "Le contenu, l'organisation et les conditions financières de la prestation", "La liste des élèves inscrits", "Les résultats aux examens de l'année"],
          bonne: 1,
          explication: "Le client doit savoir ce qu'il achète, comment cela se déroule et à quel prix.",
        },
        {
          question: "Une demande de sensibilisation ne précise pas les motifs de l'entreprise. Quelle attitude adopter ?",
          options: ["Supposer qu'un accident grave a eu lieu", "Ignorer cette question", "Interroger le client sur ce qui motive sa démarche", "Proposer une prestation standard sans adaptation"],
          bonne: 2,
          explication: "Connaître l'origine de la demande permet d'adapter les objectifs et les exemples de la séance.",
        },
      ],
      [
        {
          question: "Selon l'affiche du collège Jean-Moulin, quel niveau de classe est concerné ?",
          options: ["6e", "4e", "3e", "5e"],
          bonne: 3,
          explication: "L'affiche indique une classe de 5e de 26 élèves.",
          visuel: "atelierScolaire",
        },
        {
          question: "Quels ateliers sont prévus sur l'affiche ?",
          options: ["Piste vélo et traversée piéton", "Simulateur de conduite et alcoolémie", "Code de la route et premiers secours", "Cyclomoteur et trottinette"],
          bonne: 0,
          explication: "L'affiche présente deux ateliers : la piste vélo et la traversée piéton.",
          visuel: "atelierScolaire",
        },
        {
          question: "Pour 26 élèves et deux ateliers, quelle organisation est la plus adaptée ?",
          options: ["Tous les élèves sur la piste vélo en même temps", "Deux groupes qui tournent, avec un adulte par atelier", "Un seul atelier pour gagner du temps", "Faire passer les élèves un par un pendant que les autres attendent"],
          bonne: 1,
          explication: "Deux groupes en rotation permettent à chacun de pratiquer en sécurité dans le temps imparti.",
          visuel: "atelierScolaire",
        },
        {
          question: "En quelle classe les élèves passent-ils l'ASSR 2 ?",
          options: ["En CM2", "En 6e", "En 3e", "En terminale"],
          bonne: 2,
          explication: "L'ASSR 1 est passée en 5e et l'ASSR 2 en 3e.",
        },
        {
          question: "Comment s'appelle l'attestation d'éducation à la route délivrée à l'école primaire ?",
          options: ["ASSR 1", "ASR", "BSR", "APER"],
          bonne: 3,
          explication: "L'APER (attestation de première éducation à la route) est délivrée à l'école primaire.",
        },
        {
          question: "Pendant une intervention au collège, qui reste responsable des élèves ?",
          options: ["L'établissement scolaire, représenté par un enseignant présent", "Uniquement l'intervenant de l'auto-école", "Les parents d'élèves", "La mairie"],
          bonne: 0,
          explication: "L'intervenant extérieur apporte son expertise mais l'établissement conserve la responsabilité de ses élèves.",
        },
        {
          question: "Quelle question est prioritaire avant de confirmer un atelier vélo dans un collège ?",
          options: ["La marque des vélos", "La disponibilité d'un espace fermé à la circulation", "Le nombre de places de parking pour les parents", "La couleur des gilets"],
          bonne: 1,
          explication: "La sécurité des élèves impose un espace clos, sans circulation automobile.",
        },
        {
          question: "Qu'appelle-t-on « public cible » dans une demande de sensibilisation ?",
          options: ["Le financeur de l'action", "Le lieu de l'intervention", "Les personnes à qui s'adresse l'action", "L'intervenant"],
          bonne: 2,
          explication: "Le public cible désigne les bénéficiaires de l'action, dont il faut connaître l'âge, l'expérience et les besoins.",
        },
        {
          question: "Un club de seniors demande une séance de remise à niveau. Quelle posture adopter ?",
          options: ["Leur conseiller d'arrêter de conduire", "Organiser un examen noté", "Éviter les échanges pour tenir le programme", "Valoriser leur expérience et actualiser leurs connaissances sans jugement"],
          bonne: 3,
          explication: "Ce public a besoin d'être rassuré et respecté pour accepter de faire évoluer ses pratiques.",
        },
        {
          question: "Quel élément permet de vérifier qu'une proposition commerciale répond bien à la demande ?",
          options: ["La reprise des objectifs et contraintes exprimés par le client", "Le nombre de pages du document", "La présence du logo en couleur", "La longueur du message d'accompagnement"],
          bonne: 0,
          explication: "Une proposition pertinente reprend explicitement les attentes et contraintes du client.",
        },
      ],
    ],
  },
  // ───────────────────────────────────────────────────────────────────────────
  {
    matiere: "Construire et préparer une action de sensibilisation",
    pratiques: [
      {
        titre: "Scénariser la séance de 2 h pour Transports Martin",
        contexte:
          "La responsable RH de Transports Martin (entreprise fictive) a validé la proposition de l'auto-école : une séance de 2 h sur le téléphone au volant, la fatigue et la vitesse pour 12 livreurs. Votre tuteur vous remet la fiche de préparation d'une leçon de conduite qu'il utilise comme modèle et vous demande de construire le scénario de la séance en entreprise sur le même principe.",
        consignes: [
          "Repérez la structure en phases de la fiche modèle et expliquez l'intérêt de chacune.",
          "Construisez le déroulé minuté de la séance de 2 h en adaptant ces phases au public adulte.",
          "Choisissez les supports et activités pour chacun des trois thèmes, en justifiant vos choix.",
          "Prévoyez la manière d'évaluer les acquis et la satisfaction en fin de séance.",
        ],
        visuel: "scenarioSeance",
        legendeVisuel: "Document 1 : fiche de préparation modèle « Aborder une intersection » (60 min).",
        copie: [
          [
            "La fiche modèle comporte quatre phases : un accueil de 5 min pour créer le contact et annoncer l'objectif, une évaluation de départ de 10 min pour savoir d'où part l'élève, une phase d'apprentissage de 35 min qui constitue le cœur de la séance, et un bilan de 10 min pour vérifier ce qui est acquis et fixer la suite. Cette structure évite d'improviser et garantit qu'on mesure la progression.",
            "Je repère quatre temps sur la fiche « Aborder une intersection » : accueil, évaluation de départ, apprentissage et bilan, pour 60 min. Chaque phase a un rôle : l'accueil met en confiance, l'évaluation de départ adapte le contenu au niveau réel, l'apprentissage fait pratiquer et le bilan permet à l'élève de dire ce qu'il a compris. Je vais garder cette logique pour un groupe d'adultes.",
            "La fiche suit une progression classique : on accueille (5 min), on évalue les acquis (10 min), on fait apprendre (35 min, la plus grande part) puis on fait le bilan (10 min). L'intérêt est double : la séance est cadrée dans le temps et l'enseignant part de ce que sait l'apprenant au lieu de tout reprendre. Cette méthode se transpose bien à une action de sensibilisation collective.",
          ],
          [
            "Mon déroulé : 10 min d'accueil et de tour de table sur les tournées ; 15 min de quiz de départ avec des questions sur les trois thèmes ; 25 min sur le téléphone au volant ; 25 min sur la fatigue ; 25 min sur la vitesse ; 20 min de bilan avec engagements individuels et questionnaire. Je garde une marge en fusionnant le bilan et la satisfaction si un thème déborde.",
            "J'ai prévu : accueil et présentation des objectifs (10 min), évaluation de départ par un vrai/faux (10 min), trois séquences d'apprentissage de 25 à 30 min chacune avec une activité différente, puis un bilan de 15 min. Pour des adultes, je laisse plus de place aux échanges d'expérience : les livreurs connaissent le terrain, je m'appuie sur leurs situations réelles pour illustrer chaque thème.",
            "Séance de 120 min : 0-10 accueil ; 10-25 positionnement par quiz ; 25-50 téléphone ; 50-60 pause courte ; 60-80 fatigue ; 80-100 vitesse ; 100-120 bilan, engagements et évaluation. La pause est utile sur 2 h et elle illustre justement le thème de la fatigue. Je note dans la marge les questions de relance que je poserai si le groupe participe peu.",
          ],
          [
            "Pour le téléphone, je propose un exercice de double tâche : répondre à des questions pendant une tâche d'attention, pour montrer la baisse de vigilance. Pour la fatigue, une discussion à partir des signes d'alerte (bâillements, paupières lourdes) et des solutions (pause, sieste courte). Pour la vitesse, je compare des distances d'arrêt sur un schéma. Ces activités font réfléchir au lieu de faire la morale.",
            "Téléphone : courte vidéo de prévention puis débat sur les raisons pour lesquelles on décroche (pression du client, de l'employeur). Fatigue : quiz sur les idées reçues, comme ouvrir la fenêtre ou monter le son, qui ne remplacent pas une pause. Vitesse : calcul en groupe du temps réellement gagné sur une tournée en roulant plus vite. Je privilégie des supports courts et interactifs adaptés à des adultes.",
            "J'ai choisi un support par thème : pour le téléphone, une mise en situation où un participant tente de lire un message pendant qu'on lui parle ; pour la fatigue, une frise de la journée type d'un livreur pour repérer les moments à risque ; pour la vitesse, un schéma de distance de freinage selon la vitesse et l'état de la chaussée. Chaque activité se termine par une règle concrète à retenir.",
          ],
          [
            "Pour évaluer les acquis, je repasserai en fin de séance le même quiz qu'au départ : la comparaison montre la progression du groupe. Je demanderai aussi à chacun d'écrire un engagement personnel, par exemple mettre son téléphone en mode conduite. La satisfaction sera mesurée par un questionnaire anonyme court, dont je transmettrai la synthèse à la responsable RH avec le bilan de la séance.",
            "J'utilise deux outils : un quiz de sortie de dix questions qui reprend les points clés, et un questionnaire de satisfaction à chaud sur le contenu, l'animation et l'utilité pour le travail. Je propose aussi à l'entreprise un questionnaire à froid quelques semaines plus tard pour savoir si les comportements ont changé. Les résultats permettront à {ae} d'améliorer la séance pour le second groupe.",
            "En fin de séance, chaque participant répond à un quiz de sortie et note une règle qu'il appliquera dès sa prochaine tournée. Je fais un tour de table rapide pour recueillir les ressentis. Le questionnaire de satisfaction est rempli sur papier avant le départ. {prenom}, je rédigerai ensuite un compte rendu pour le client avec les résultats, les échanges marquants et des pistes d'action pour l'entreprise.",
          ],
        ],
        corrige: [
          "Structure modèle : accueil 5 min, évaluation de départ 10 min, apprentissage 35 min, bilan 10 min ; rôle de chaque phase expliqué.",
          "Déroulé minuté sur 120 min cohérent, incluant accueil, positionnement, trois séquences thématiques, bilan (et éventuellement une pause).",
          "Activités actives et adaptées à des adultes : échanges d'expérience, quiz, mises en situation, schémas ; pas de discours moralisateur.",
          "Contenus exacts : interdiction du téléphone tenu en main, signes de fatigue et pause, lien vitesse et distance d'arrêt.",
          "Évaluation des acquis (quiz d'entrée et de sortie, engagements) et de la satisfaction (questionnaire), compte rendu au client.",
        ],
      },
      {
        titre: "Préparer la salle pour une séance collective",
        contexte:
          "L'auto-école accueille dans sa salle de code une séance de sensibilisation pour un groupe de 12 adultes en reconversion, orientés par une association locale fictive. Vous êtes chargé(e) de la préparation matérielle la veille. Le plan de la salle vous est remis par votre tuteur.",
        consignes: [
          "Décrivez l'aménagement de la salle et expliquez en quoi il favorise l'animation.",
          "Établissez la liste de vérification du matériel à réaliser la veille et le jour même.",
          "Prévoyez une solution de repli en cas de panne du vidéoprojecteur ou des boîtiers de réponse.",
        ],
        visuel: "salleCollective",
        legendeVisuel: "Document 2 : plan de la salle de code de l'auto-école.",
        copie: [
          [
            "La salle comprend un écran avec vidéoprojecteur, 12 places disposées en U, le poste du formateur, un tableau blanc et des boîtiers de réponse. La disposition en U permet à chacun de voir l'écran et les autres participants, ce qui facilite les échanges. Je peux circuler au centre du U pour me rapprocher des personnes. Le tableau blanc sert à noter les idées du groupe.",
            "Le plan montre une salle organisée en U pour 12 personnes face à l'écran. Ce format convient bien à une séance collective : tout le monde se voit, les échanges sont plus naturels qu'en rangées et je garde un contact visuel avec chaque participant. Les boîtiers de réponse permettent de faire voter tout le groupe et d'afficher les résultats, ce qui rend les quiz plus vivants.",
            "La configuration en U, avec 12 places, l'écran en fond de salle et le poste du formateur, est pensée pour l'interaction. Je peux alterner projection, quiz avec les boîtiers et travail au tableau blanc sans déplacer les participants. Le nombre de places correspond à la taille du groupe annoncée, ce qui évite d'ajouter des chaises qui gêneraient la circulation. Je vérifie aussi que personne ne tourne le dos à l'écran.",
          ],
          [
            "La veille : je teste le vidéoprojecteur et l'ordinateur, je vérifie que la présentation et les vidéos se lancent sans connexion internet, je charge les boîtiers de réponse et je vérifie qu'ils sont reconnus, je prépare des feutres qui fonctionnent pour le tableau blanc. Le jour même : j'arrive en avance, j'aère la salle, je dispose la feuille d'émargement, les supports papier et les questionnaires de satisfaction.",
            "Ma liste de vérification comprend : l'écran et le vidéoprojecteur, les câbles et l'adaptateur, le son des vidéos, les piles ou la charge des boîtiers, le logiciel de quiz, le tableau blanc et les feutres, les supports imprimés en 12 exemplaires plus deux de réserve, la feuille d'émargement, l'accès aux sanitaires et l'accessibilité pour une éventuelle personne à mobilité réduite.",
            "Je fais une première vérification la veille en déroulant toute la présentation sur le matériel de la salle, avec un essai de vote par boîtier. J'imprime les documents et je prépare une clé USB de secours. Le matin, je refais un test rapide, je règle la luminosité de la salle pour que l'écran reste lisible et j'installe les chevalets nominatifs pour faciliter les échanges.",
          ],
          [
            "Si le vidéoprojecteur tombe en panne, j'utilise le tableau blanc et les supports papier où figurent les schémas principaux. Pour les quiz, si les boîtiers ne fonctionnent pas, je distribue des cartons de couleur A, B, C, D : les participants lèvent le carton correspondant à leur réponse. Ainsi la séance garde son rythme et son côté interactif, même sans le matériel numérique.",
            "Mon plan B : j'ai imprimé les visuels indispensables pour les faire circuler, et je peux dessiner les situations au tableau blanc. Pour les votes, je prévois des réponses à main levée ou des fiches réponses individuelles que je corrige ensuite avec le groupe. Je préviens aussi mon tuteur pour qu'il essaie de régler la panne pendant que je poursuis l'animation.",
            "En cas de panne, je ne bloque pas la séance : je passe à une activité qui n'a pas besoin d'écran, comme un débat ou un travail en binôme sur une fiche papier, pendant qu'on essaie de réparer. J'ai toujours un jeu de questions imprimé, que je lis à voix haute, avec des cartons de vote. Je note ensuite l'incident pour que {ae} puisse faire réviser le matériel.",
          ],
        ],
        corrige: [
          "Description fidèle : écran et vidéoprojecteur, 12 places en U, poste formateur, tableau blanc, boîtiers de réponse.",
          "Intérêt du U : visibilité de l'écran, échanges entre participants, circulation de l'animateur, contact visuel.",
          "Vérifications la veille et le jour J : vidéoprojection, son, boîtiers chargés, logiciel, supports imprimés, émargement, accessibilité.",
          "Solution de repli sans numérique : supports papier, tableau blanc, cartons de vote ou main levée, activité alternative.",
          "Traçabilité : incident signalé pour maintenance du matériel.",
        ],
      },
      {
        titre: "Organiser la logistique et les partenariats de l'atelier au collège",
        contexte:
          "Le collège Jean-Moulin (fictif) a confirmé l'intervention de l'auto-école. Il reste trois semaines pour tout organiser. Votre tuteur vous demande de préparer la logistique et d'identifier les partenaires qui pourraient renforcer l'action.",
        consignes: [
          "Établissez le rétroplanning des tâches à réaliser avant l'intervention.",
          "Détaillez l'implantation des deux ateliers et le matériel nécessaire.",
          "Identifiez les partenaires institutionnels ou associatifs pertinents et leur apport.",
        ],
        visuel: "atelierScolaire",
        legendeVisuel: "Document 3 : affiche de l'intervention au collège Jean-Moulin.",
        copie: [
          [
            "Trois semaines avant : confirmer la date, le lieu et l'encadrement par écrit avec le professeur référent. Deux semaines avant : vérifier les vélos, les cônes et les gilets, réserver le véhicule pour le transport du matériel. Une semaine avant : visiter les lieux, préparer les fiches d'atelier et le minutage. La veille : charger le matériel. Le jour même : installer les ateliers avant l'arrivée de la classe.",
            "Mon rétroplanning : J-21, convention ou bon de commande signé avec le collège ; J-15, inventaire et réparation du matériel ; J-10, échange avec les partenaires éventuels ; J-7, visite de la cour et plan d'implantation ; J-2, impression des fiches et des attestations de participation ; J-1, chargement ; jour J, installation une heure avant le début. Chaque étape est cochée dans un tableau partagé avec mon tuteur.",
            "Je découpe la préparation en étapes : d'abord l'administratif (validation écrite de la demande, assurance de {ae} pour une activité extérieure), ensuite le matériel (contrôle des vélos et casques, nombre de cônes suffisant), puis la pédagogie (fiches d'animation et consignes de sécurité), et enfin la coordination avec le collège pour l'horaire d'arrivée et le lieu de stockage du matériel. Je fixe une date limite pour chaque étape.",
          ],
          [
            "La piste vélo est délimitée par des cônes dans la partie de la cour la plus éloignée des accès, avec un slalom, une zone de freinage et un arrêt marqué. L'atelier traversée piéton reproduit une chaussée avec un passage piéton matérialisé par des cônes et des bandes. Les gilets sont distribués à tous. Les deux ateliers sont assez éloignés pour que les groupes ne se gênent pas.",
            "Pour la piste vélo, je prévois un parcours en boucle à sens unique pour éviter les collisions : départ, slalom entre les cônes, regard en arrière avant de se décaler, freinage à un repère. Pour la traversée piéton, je trace une fausse rue avec un trottoir de chaque côté. Matériel : cônes, vélos vérifiés, casques, gilets, sifflet, fiches d'observation et chronomètre.",
            "Je dessine un plan avant de partir : l'atelier vélo occupe un rectangle fermé, avec une entrée et une sortie séparées, et l'atelier piéton se trouve à côté du préau pour être abrité. Matériel listé d'après l'affiche : cônes, vélos et gilets, auxquels j'ajoute casques, trousse de premiers secours et rubalise. Chaque atelier dispose d'une fiche de consignes pour l'adulte qui l'encadre.",
          ],
          [
            "Plusieurs partenaires peuvent apporter quelque chose : la police municipale pour parler du rôle des forces de l'ordre et des règles à vélo, la mairie pour prêter du matériel ou un terrain, une association de prévention routière pour des supports pédagogiques. Je préciserai à chaque partenaire son rôle exact, pour que l'intervention reste cohérente et que {ae} garde la coordination.",
            "Je pense à la commune, qui peut fournir des barrières ou des cônes, à la police municipale qui intervient souvent auprès des scolaires, et aux associations locales de cyclistes qui peuvent aider à vérifier les vélos. Le partenariat doit être formalisé par un échange écrit qui précise qui fait quoi. Les partenaires peuvent aussi relayer l'action dans leur communication. Je garde la coordination générale au nom de {ae}.",
            "Comme partenaires, j'envisage la mairie (prêt de matériel, communication), la police municipale ou la gendarmerie (intervention sur la responsabilité et les règles), et une association de prévention. Le collège lui-même est partenaire : son professeur référent prépare les élèves en amont pour l'ASSR 1. {prenom}, je proposerai une courte réunion de coordination pour répartir les rôles. Chacun saura ainsi précisément ce qu'il apporte le jour de l'intervention.",
          ],
        ],
        corrige: [
          "Rétroplanning daté : validation écrite et assurance, contrôle du matériel, visite des lieux, fiches d'animation, chargement, installation avant l'arrivée des élèves.",
          "Implantation : deux ateliers séparés, piste vélo dans un espace clos (circulation à sens unique conseillée), simulation de traversée avec passage matérialisé.",
          "Matériel : cônes, vélos vérifiés, gilets (affiche) complétés par casques, trousse de secours, fiches d'observation.",
          "Partenaires pertinents : commune, police municipale ou gendarmerie, associations de prévention ou de cyclistes, établissement scolaire.",
          "Rôle de chaque partenaire défini par écrit, coordination assurée par l'auto-école.",
        ],
      },
    ],
    qcm: [
      [
        {
          question: "Sur la fiche « Aborder une intersection », quelle phase dure le plus longtemps ?",
          options: ["L'accueil", "L'évaluation de départ", "L'apprentissage", "Le bilan"],
          bonne: 2,
          explication: "La phase d'apprentissage occupe 35 min sur 60.",
          visuel: "scenarioSeance",
        },
        {
          question: "D'après la fiche de préparation, combien de temps est consacré à l'évaluation de départ ?",
          options: ["5 min", "15 min", "35 min", "10 min"],
          bonne: 3,
          explication: "La fiche prévoit 10 min d'évaluation de départ.",
          visuel: "scenarioSeance",
        },
        {
          question: "À quoi sert principalement l'évaluation de départ dans la fiche de préparation ?",
          options: ["Adapter la séance au niveau réel de l'apprenant", "Noter l'apprenant pour l'examen", "Remplacer le bilan", "Occuper le temps avant l'apprentissage"],
          bonne: 0,
          explication: "L'évaluation de départ permet de partir des acquis de l'apprenant.",
          visuel: "scenarioSeance",
        },
        {
          question: "Quel principe faut-il privilégier pour scénariser une action de sensibilisation auprès d'adultes ?",
          options: ["Un exposé continu sans interruption", "Des activités qui s'appuient sur leur expérience et les font participer", "La lecture intégrale du Code de la route", "Un examen éliminatoire en début de séance"],
          bonne: 1,
          explication: "Les adultes s'impliquent davantage lorsqu'on part de leurs situations réelles.",
        },
        {
          question: "Quel support convient le mieux pour faire comprendre le lien entre vitesse et distance d'arrêt ?",
          options: ["Un schéma comparant les distances selon la vitesse", "Une liste des amendes", "Une photo de panneau stop", "Un questionnaire de satisfaction"],
          bonne: 0,
          explication: "Un schéma comparatif rend visible l'allongement de la distance d'arrêt.",
        },
        {
          question: "Quelle idée reçue sur la fatigue au volant faut-il corriger ?",
          options: ["Faire une pause permet de récupérer", "La somnolence peut provoquer un accident", "Ouvrir la fenêtre suffit à rester vigilant longtemps", "Les bâillements répétés sont un signe d'alerte"],
          bonne: 2,
          explication: "Ouvrir la fenêtre ou monter le son ne remplace pas un arrêt pour se reposer.",
        },
        {
          question: "Pourquoi prévoir à la fois une évaluation des acquis et un questionnaire de satisfaction ?",
          options: ["Pour allonger la séance", "Parce que la satisfaction suffit à prouver l'apprentissage", "Pour remplacer le compte rendu au client", "Parce qu'ils mesurent deux choses différentes : ce qui est appris et le ressenti"],
          bonne: 3,
          explication: "Un participant satisfait n'a pas forcément acquis les notions : les deux mesures se complètent.",
        },
        {
          question: "Qu'est-ce qu'un rétroplanning ?",
          options: ["Un planning établi à partir de la date de l'action en remontant le temps", "Le compte rendu de l'action", "La liste des participants", "Le planning des leçons de conduite"],
          bonne: 0,
          explication: "Le rétroplanning part de l'échéance et répartit les tâches à rebours.",
        },
        {
          question: "Pour une action de 2 h, pourquoi est-il utile de prévoir une courte pause ?",
          options: ["Pour raccourcir le contenu", "Pour maintenir l'attention des participants", "Parce que c'est interdit de faire plus d'une heure", "Pour remplir le questionnaire de satisfaction"],
          bonne: 1,
          explication: "Une pause relance l'attention ; elle illustre aussi le thème de la fatigue.",
        },
        {
          question: "Dans un scénario de séance, que doit comporter chaque phase ?",
          options: ["Uniquement un titre", "Le nom des participants", "Un objectif, une durée et une activité prévue", "Le tarif de la prestation"],
          bonne: 2,
          explication: "Chaque phase est définie par ce qu'elle vise, son temps et la manière de la conduire.",
        },
      ],
      [
        {
          question: "D'après le plan de la salle de code, combien de places sont prévues pour les participants ?",
          options: ["8", "10", "12", "20"],
          bonne: 2,
          explication: "Le plan comporte 12 places disposées en U.",
          visuel: "salleCollective",
        },
        {
          question: "Comment les places sont-elles disposées sur le plan ?",
          options: ["En U", "En rangées face au tableau", "En îlots de quatre", "En cercle sans écran"],
          bonne: 0,
          explication: "Le plan montre une disposition en U, favorable aux échanges.",
          visuel: "salleCollective",
        },
        {
          question: "Quel équipement du plan permet de faire voter tout le groupe lors d'un quiz ?",
          options: ["Le tableau blanc", "Le poste du formateur", "Les boîtiers de réponse", "Le vidéoprojecteur seul"],
          bonne: 2,
          explication: "Les boîtiers de réponse servent à recueillir les votes des participants.",
          visuel: "salleCollective",
        },
        {
          question: "Si les boîtiers de réponse tombent en panne, quelle solution de repli maintient l'interactivité ?",
          options: ["Annuler le quiz", "Des cartons de vote A, B, C, D ou un vote à main levée", "Faire répondre uniquement l'animateur", "Reporter la séance"],
          bonne: 1,
          explication: "Des cartons de couleur ou la main levée remplacent simplement les boîtiers.",
        },
        {
          question: "Quand faut-il tester la projection des vidéos prévues dans une séance ?",
          options: ["Pendant la séance", "Jamais, si elles ont marché la dernière fois", "Après la séance", "La veille, sur le matériel de la salle"],
          bonne: 3,
          explication: "Un test préalable sur le matériel réel évite les mauvaises surprises.",
        },
        {
          question: "Pour un atelier vélo dans une cour de collège, quelle organisation de piste réduit le risque de collision ?",
          options: ["Un parcours en boucle à sens unique", "Une piste ouverte dans tous les sens", "Des départs simultanés de toute la classe", "Une piste partagée avec le parking du personnel"],
          bonne: 0,
          explication: "Le sens unique évite que des cyclistes se croisent face à face.",
        },
        {
          question: "Quel matériel l'affiche du collège Jean-Moulin mentionne-t-elle ?",
          options: ["Simulateur et casques audio", "Cônes, vélos, gilets", "Trottinettes et rampes", "Écran et boîtiers"],
          bonne: 1,
          explication: "L'affiche indique cônes, vélos et gilets.",
          visuel: "atelierScolaire",
        },
        {
          question: "Quel partenaire peut le plus utilement intervenir sur le rôle des forces de l'ordre auprès de collégiens ?",
          options: ["Un concessionnaire automobile", "Une banque", "La police municipale ou la gendarmerie", "Un fournisseur de carburant"],
          bonne: 2,
          explication: "Les forces de l'ordre interviennent régulièrement en prévention auprès des scolaires.",
        },
        {
          question: "Pourquoi formaliser par écrit le rôle de chaque partenaire ?",
          options: ["Pour obtenir une subvention automatique", "Parce que la loi interdit les accords oraux", "Pour éviter de rencontrer les partenaires", "Pour que chacun sache ce qu'il doit faire et garantir la cohérence de l'action"],
          bonne: 3,
          explication: "Un écrit clarifie les responsabilités et évite les doublons ou les oublis.",
        },
        {
          question: "Quel élément logistique est indispensable pour toute action collective organisée par l'auto-école ?",
          options: ["Une feuille d'émargement des participants", "Un buffet", "Un photographe", "Un tirage au sort"],
          bonne: 0,
          explication: "L'émargement atteste la présence des participants et sert de preuve de réalisation.",
        },
      ],
    ],
  },
  // ───────────────────────────────────────────────────────────────────────────
  {
    matiere: "Animer une séance de sensibilisation à la sécurité routière",
    pratiques: [
      {
        titre: "Animer l'atelier traversée piéton au collège",
        contexte:
          "Vous animez pour l'auto-école l'atelier « traversée piéton » au collège Jean-Moulin (fictif), pendant que votre tuteur encadre la piste vélo. Chaque demi-groupe de 13 élèves de 5e passe environ 50 minutes avec vous. Votre tuteur observera la fin de votre animation.",
        consignes: [
          "Présentez l'introduction de votre atelier et la manière de capter l'attention des élèves.",
          "Décrivez le déroulement de la mise en pratique et les consignes de sécurité données.",
          "Expliquez comment vous gérez un élève qui chahute et met le groupe en danger.",
          "Décrivez la clôture de l'atelier et le lien fait avec l'ASSR 1.",
        ],
        visuel: "atelierScolaire",
        legendeVisuel: "Document 1 : affiche de l'intervention au collège Jean-Moulin.",
        copie: [
          [
            "Je commence en me présentant et en expliquant mon métier en une phrase. Puis je pose une question simple : « Qui vient au collège à pied ? » La plupart lèvent la main, ce qui montre que le sujet les concerne. Je leur demande ensuite de raconter une situation où ils ont eu peur en traversant. Cela me permet de partir de leur vécu avant d'annoncer l'objectif : traverser en sécurité dans toutes les situations.",
            "Pour l'accroche, je montre une photo d'une rue proche d'un collège avec des voitures stationnées qui masquent un passage piéton, et je demande ce qui est dangereux. Les élèves trouvent vite que le piéton ne voit pas et n'est pas vu. J'annonce alors l'objectif de l'atelier et les règles du jeu : on écoute les consignes, on reste derrière la ligne de cônes tant qu'on n'est pas invité à passer.",
            "Je me place face au groupe, dos au soleil pour qu'ils ne soient pas éblouis, et j'attends le silence avant de parler. Je me présente, je distribue les gilets et je demande pourquoi on porte un gilet : la réponse « pour être vu » introduit le thème. J'annonce ensuite ce qu'on va faire en trois étapes : observer, s'entraîner, puis faire le point ensemble.",
          ],
          [
            "Sur la fausse rue tracée avec les cônes, je joue d'abord le rôle du piéton en verbalisant : je m'arrête au bord du trottoir, je regarde à gauche, à droite puis encore à gauche, je traverse sans courir. Ensuite les élèves passent par deux, pendant que d'autres jouent les véhicules en marchant. Consigne de sécurité : on reste dans l'espace délimité, on ne court pas, on attend mon signal.",
            "J'organise trois situations : une traversée simple au passage piéton, une traversée avec un véhicule stationné qui masque la vue, et une traversée où un véhicule tourne. Les élèves traversent à tour de rôle et les autres observent avec une question précise : « A-t-il bien regardé ? » Je rappelle que l'atelier se fait au pas, sans bousculade, et que personne ne pénètre sur la piste vélo voisine.",
            "Je fais pratiquer chaque élève au moins deux fois. Les camarades qui attendent ont un rôle d'observateurs et doivent noter un point positif et un conseil. J'interviens surtout pour faire verbaliser : « Qu'est-ce que tu as vu avant de traverser ? » Les règles de sécurité sont simples et répétées au début : rester derrière les cônes, marcher, écouter mon coup de sifflet qui signifie stop.",
          ],
          [
            "Si un élève chahute, je l'interpelle calmement par son prénom et je lui rappelle la règle de sécurité, sans l'humilier devant les autres. S'il recommence, je le mets à côté de moi avec un rôle d'observateur, ce qui le garde dans l'activité tout en protégeant le groupe. En dernier recours, je fais appel à l'enseignant du collège, qui reste responsable de la discipline de ses élèves.",
            "Je commence par un regard et un rapprochement physique, souvent suffisants. Si le comportement continue et met les autres en danger, j'arrête l'activité quelques secondes pour rappeler la règle à tout le groupe. Je confie ensuite à l'élève une responsabilité, comme donner le signal de départ, ce qui canalise souvent son énergie. S'il ne respecte toujours pas les consignes, je préviens le professeur présent.",
            "Ma priorité est la sécurité du groupe. Je stoppe immédiatement toute action dangereuse avec le sifflet. Je parle ensuite à l'élève en aparté, en décrivant le comportement et non la personne : « Tu as poussé ton camarade, il aurait pu tomber. » Je lui propose de reprendre avec une règle claire. Si cela ne suffit pas, il observe jusqu'à la fin et j'en informe l'enseignant du collège.",
          ],
          [
            "Pour terminer, je demande à chaque élève de dire une chose qu'il fera désormais en traversant. Je fais un rappel des trois règles essentielles et j'explique que ces situations font partie de ce qu'on leur demandera à l'ASSR 1 cette année. Je remercie le groupe et je récupère les gilets en vérifiant le matériel. Je note quelques observations pour le bilan avec mon tuteur.",
            "La clôture se fait en cercle : je pose trois questions rapides de vérification, par exemple « Où traverser quand il n'y a pas de passage piéton proche ? » Je fais le lien avec l'ASSR 1, qui comporte des questions sur le comportement du piéton, et j'encourage les élèves à en parler chez eux. Le groupe rejoint ensuite la piste vélo pour la rotation.",
            "Je termine par un petit quiz oral à main levée et je félicite le groupe pour ses progrès. J'explique que l'ASSR 1, passée en 5e, vérifie justement ces règles de piéton et de cycliste, et que ce qu'ils ont pratiqué les aidera à répondre. Je donne au professeur une fiche récapitulative à afficher en classe. {prenom}, je fais ensuite le point avec mon tuteur sur l'animation.",
          ],
        ],
        corrige: [
          "Introduction : présentation, accroche partant du vécu des élèves, objectif annoncé, règles de fonctionnement posées.",
          "Mise en pratique : démonstration verbalisée, passage de chaque élève, situations variées (masque à la visibilité, véhicule qui tourne), rôle d'observateur pour les autres.",
          "Consignes de sécurité claires : espace délimité, marche, signal d'arrêt, pas d'accès à la piste vélo.",
          "Gestion du comportement : rappel calme de la règle, sans humiliation, changement de rôle, recours à l'enseignant responsable.",
          "Clôture : vérification des acquis, engagement personnel, lien avec l'ASSR 1 (5e), récupération du matériel, observations notées.",
        ],
      },
      {
        titre: "Animer un échange sur la priorité à droite avec des seniors",
        contexte:
          "Dans le cadre de la séance commandée par le club de retraités fictif de la commune, vous animez un temps de 30 minutes sur les intersections. Une adhérente affirme dès le début que « la priorité à droite, c'est dépassé, plus personne ne la respecte ». Vous projetez le schéma ci-dessous.",
        consignes: [
          "Expliquez comment vous réagissez à la remarque de l'adhérente sans la mettre en difficulté.",
          "Présentez l'analyse de la situation projetée que vous faites construire au groupe.",
          "Proposez une activité qui permet aux participants de vérifier leur compréhension.",
        ],
        visuel: "intersection",
        legendeVisuel: "Document 2 : carrefour sans signalisation projeté pendant la séance.",
        copie: [
          [
            "Je remercie l'adhérente pour sa remarque, car elle exprime un ressenti partagé par beaucoup de conducteurs. Je lui demande de préciser ce qu'elle observe. Puis je rappelle, sans la contredire brutalement, que la règle est toujours dans le Code de la route et qu'elle s'applique dès qu'aucune signalisation ne règle la priorité. J'en fais le point de départ du travail sur le schéma.",
            "Je réponds : « Vous avez raison de le dire, beaucoup de conducteurs l'oublient, et c'est justement ce qui rend ces carrefours dangereux. » Je valorise son expérience avant d'expliquer que la règle reste en vigueur. Je propose ensuite au groupe de vérifier ensemble sur le schéma, ce qui transforme l'objection en question collective plutôt qu'en débat entre elle et moi.",
            "Je reformule sa phrase pour montrer que je l'ai écoutée, puis je pose la question au groupe : « Qui a déjà vécu une situation de priorité à droite non respectée ? » Plusieurs participants témoignent. Je conclus que la règle existe toujours et que le danger vient justement des conducteurs qui l'ignorent, d'où l'intérêt d'aborder ces carrefours avec prudence.",
          ],
          [
            "Je fais décrire le schéma : un carrefour sans panneau ni feu, la voiture-école qui arrive du bas, une voiture rouge à sa droite, un cycliste à sa gauche et un piéton engagé sur le passage de la branche de gauche. Le groupe conclut que la voiture-école doit laisser passer la voiture rouge, qui vient de sa droite. Le cycliste, venant de gauche, doit lui céder le passage, mais il faut rester prudent.",
            "J'interroge le groupe étape par étape : y a-t-il une signalisation ? Non, donc la priorité à droite s'applique. Qui est à droite de la voiture-école ? La voiture rouge, qui passe donc avant elle. Je pose ensuite la question du piéton : s'il est engagé sur le passage de la branche de gauche, tout véhicule qui tourne vers cette branche doit le laisser terminer sa traversée.",
            "Avec le groupe, j'identifie chaque usager du schéma puis je fais appliquer la règle. La voiture rouge arrive de la droite de la voiture-école : elle est prioritaire. La voiture-école, elle, se trouve à droite du cycliste. Je souligne que le piéton engagé sur le passage est prioritaire sur les véhicules qui tournent. Je termine en rappelant l'importance de ralentir à l'approche de ce type de carrefour.",
          ],
          [
            "Je distribue des cartes avec d'autres schémas de carrefours, avec et sans panneau. Par deux, les participants indiquent l'ordre de passage des véhicules, puis chaque binôme présente une réponse. Je corrige au fur et à mesure en m'appuyant sur le raisonnement plutôt que sur la bonne réponse seule. Cette activité permet de vérifier la compréhension dans un climat détendu. Je termine par une synthèse des règles au tableau.",
            "Je propose un quiz à main levée sur trois variantes du schéma : sans signalisation, avec un cédez-le-passage pour la voiture-école, puis avec un stop. Les participants votent et justifient leur choix. Les erreurs sont reprises sans moquerie, en demandant au groupe d'expliquer. Je termine en demandant à chacun la règle qu'il retient. Les variantes montrent que la signalisation modifie la règle applicable.",
            "J'utilise des petites voitures et un plateau dessiné représentant un carrefour : un participant place les véhicules, un autre annonce l'ordre de passage et le groupe valide. C'est concret, et les participants qui ont du mal avec les schémas projetés comprennent mieux. {prenom}, je note les erreurs fréquentes pour y revenir dans le bilan de la séance. Chacun peut ainsi manipuler et poser ses questions sans crainte.",
          ],
        ],
        corrige: [
          "Accueil de l'objection : écoute, reformulation, valorisation, sans contradiction frontale ni moquerie.",
          "Rappel exact : la priorité à droite s'applique en l'absence de signalisation contraire ; elle figure toujours dans le Code de la route.",
          "Analyse juste du schéma : la voiture rouge (à droite) passe avant la voiture-école ; le cycliste venant de gauche doit céder le passage à la voiture-école.",
          "Piéton engagé sur le passage : prioritaire sur les véhicules qui tournent vers cette branche.",
          "Activité de vérification active (binômes, quiz justifié, maquette) avec correction fondée sur le raisonnement.",
        ],
      },
      {
        titre: "Sensibiliser des salariés à l'éco-conduite",
        contexte:
          "Une entreprise fictive de maintenance, cliente de l'auto-école, souhaite réduire la consommation de carburant de sa flotte de véhicules utilitaires et la pollution liée aux déplacements. Vous animez une séance d'une heure pour 10 techniciens itinérants, qui se montrent sceptiques au départ.",
        consignes: [
          "Expliquez comment vous introduisez le thème pour lever le scepticisme du groupe.",
          "Présentez les principes d'éco-conduite que vous transmettez et leur lien avec la sécurité.",
          "Décrivez comment vous concluez la séance pour favoriser un changement de comportement.",
        ],
        copie: [
          [
            "Je commence par leur demander combien de kilomètres ils font par semaine et ce qui les agace dans leurs trajets. Je n'arrive pas en donneur de leçons : je présente l'éco-conduite comme un moyen de conduire plus sereinement et de moins s'user, pas comme une contrainte. Je précise aussi que les techniques proposées ne font pas perdre de temps de manière notable sur un trajet, ce qui répond souvent à leur crainte principale.",
            "Pour lever les réticences, je pars de leur intérêt : moins de stress, moins d'usure des freins et des pneus, un véhicule plus confortable. Je pose une question ouverte : « Qu'est-ce qui, selon vous, fait le plus consommer un utilitaire ? » Leurs réponses servent de base au contenu. Je reconnais aussi les contraintes de leur métier, comme les urgences d'intervention.",
            "J'annonce d'entrée que la séance est courte et pratique. Je propose un petit défi : deviner quelles habitudes font le plus consommer, parmi plusieurs propositions. Le jeu détend l'atmosphère et montre que chacun a des idées reçues. Je m'appuie sur leur expérience de conducteurs professionnels, en les reconnaissant comme ceux qui connaissent le mieux leurs véhicules. Le groupe se met ainsi en mouvement sans se sentir jugé.",
          ],
          [
            "Les principes : anticiper pour éviter les freinages et accélérations brusques, passer les rapports assez tôt, utiliser le frein moteur, couper le moteur lors des arrêts prolongés, vérifier la pression des pneus et ne pas laisser de charge inutile. L'anticipation est aussi une règle de sécurité : en regardant loin et en gardant une distance de sécurité suffisante, on réagit mieux et on évite les collisions.",
            "Je transmets cinq conseils : regarder loin devant, garder ses distances, accélérer progressivement, rouler sur le rapport le plus élevé possible sans faire peiner le moteur, et entretenir le véhicule. Je montre que ces gestes réduisent la consommation et aussi le risque d'accident, car une conduite souple laisse plus de temps pour réagir. La climatisation et le chargement influencent aussi la consommation.",
            "J'explique que l'éco-conduite repose sur la souplesse et l'anticipation. Concrètement : lever le pied tôt à l'approche d'un feu ou d'un giratoire, éviter les régimes moteur élevés, respecter les limitations de vitesse, contrôler régulièrement les pneus et répartir correctement le chargement. Ces gestes protègent l'environnement et rendent la conduite plus sûre, car on subit moins les situations. Je donne un exemple tiré de leurs trajets quotidiens.",
          ],
          [
            "Pour conclure, je demande à chaque technicien de choisir une habitude qu'il va changer dès cette semaine et de l'écrire. Je propose à l'entreprise de comparer la consommation de la flotte dans quelques mois pour voir l'effet de la séance. Je distribue une fiche mémo à garder dans le véhicule et je recueille l'avis des participants avec un questionnaire court.",
            "Je termine par un tour de table où chacun cite le conseil qui lui semble le plus applicable dans son métier. Je rappelle que le changement se fait par petites étapes. Je suggère au responsable de l'entreprise d'organiser, s'il le souhaite, une séance de conduite commentée avec un enseignant de {ae} pour mettre ces principes en pratique sur route. Je remets enfin le questionnaire de satisfaction.",
            "Je fais un bilan rapide des principes avec le groupe, puis je propose un engagement collectif : un mois de test, avec un échange entre collègues sur ce qui a marché. Je remets une fiche récapitulative et je recueille les questions restantes. {prenom}, je transmets ensuite au client un compte rendu de la séance avec les remarques des techniciens sur leurs contraintes.",
          ],
        ],
        corrige: [
          "Introduction centrée sur les intérêts et l'expérience des participants, sans posture moralisatrice ; contraintes du métier reconnues.",
          "Principes exacts : anticipation, accélérations douces, rapports adaptés, frein moteur, arrêt du moteur à l'arrêt prolongé, pression des pneus, chargement.",
          "Lien sécurité : anticipation et distances de sécurité augmentent le temps de réaction disponible ; respect des limitations.",
          "Absence de chiffres non vérifiés sur les économies réalisées.",
          "Conclusion : engagement individuel ou collectif, mémo, suivi proposé (consommation, séance pratique), évaluation de satisfaction.",
        ],
      },
    ],
    qcm: [
      [
        {
          question: "Sur le schéma du carrefour sans signalisation, quel usager la voiture-école doit-elle laisser passer selon la priorité à droite ?",
          options: ["Le cycliste venant de gauche", "La voiture rouge venant de droite", "Personne, elle est prioritaire", "Le premier arrivé"],
          bonne: 1,
          explication: "Sans signalisation, la voiture-école cède le passage au véhicule venant de sa droite, la voiture rouge.",
          visuel: "intersection",
        },
        {
          question: "Sur ce même schéma, le cycliste arrive de la gauche de la voiture-école. Quelle affirmation est juste ?",
          options: ["Le cycliste est toujours prioritaire", "Le cycliste doit céder le passage à la voiture-école, qui est à sa droite", "La voiture-école doit s'arrêter pour le laisser passer", "La règle ne s'applique pas aux cyclistes"],
          bonne: 1,
          explication: "La priorité à droite s'applique aussi aux cyclistes : la voiture-école est à sa droite.",
          visuel: "intersection",
        },
        {
          question: "Le piéton est engagé sur le passage de la branche de gauche. Si la voiture-école tourne à gauche, que doit-elle faire ?",
          options: ["Klaxonner pour le faire accélérer", "Passer devant lui s'il est encore au milieu", "Lui céder le passage jusqu'à la fin de sa traversée", "Contourner le passage piéton"],
          bonne: 2,
          explication: "Le conducteur doit céder le passage au piéton engagé dans la traversée.",
          visuel: "intersection",
        },
        {
          question: "Une participante affirme que « la priorité à droite n'existe plus ». Quelle réaction est la plus adaptée ?",
          options: ["Lui dire qu'elle a tort devant le groupe", "Ignorer sa remarque", "Approuver pour éviter le conflit", "Accueillir sa remarque puis vérifier la règle avec le groupe"],
          bonne: 3,
          explication: "Accueillir l'objection et la transformer en question collective évite le conflit et corrige l'erreur.",
        },
        {
          question: "En animation, que signifie « reformuler » l'intervention d'un participant ?",
          options: ["Redire avec ses mots ce qu'il a exprimé pour vérifier qu'on l'a compris", "Corriger ses fautes de français", "Lui demander de se taire", "Passer à la question suivante"],
          bonne: 0,
          explication: "La reformulation montre l'écoute et permet de vérifier le sens du message.",
        },
        {
          question: "Lors d'un atelier au collège, un élève met ses camarades en danger. Quelle est la première chose à faire ?",
          options: ["Le renvoyer chez lui", "Arrêter l'action dangereuse et rappeler calmement la règle", "Continuer en faisant comme si de rien n'était", "Le punir devant tout le groupe"],
          bonne: 1,
          explication: "La sécurité prime : on stoppe l'action puis on rappelle la règle sans humilier.",
        },
        {
          question: "Quel principe d'éco-conduite contribue aussi directement à la sécurité ?",
          options: ["Rouler au point mort en descente", "Accélérer fort pour atteindre vite sa vitesse", "Anticiper en regardant loin et en gardant ses distances", "Couper la climatisation en toute circonstance"],
          bonne: 2,
          explication: "L'anticipation réduit la consommation et laisse plus de temps pour réagir.",
        },
        {
          question: "Pour vérifier la compréhension d'un groupe d'adultes, quelle méthode est la plus efficace ?",
          options: ["Demander « Avez-vous compris ? »", "Relire le diaporama", "Distribuer le Code de la route", "Faire résoudre une situation nouvelle et justifier la réponse"],
          bonne: 3,
          explication: "Appliquer la règle à une situation nouvelle montre si elle est réellement comprise.",
        },
        {
          question: "Quelle posture d'animation favorise la participation d'un public sceptique ?",
          options: ["Partir de son expérience et de ses intérêts", "Multiplier les statistiques alarmantes", "Rappeler les sanctions à chaque thème", "Éviter toute question au groupe"],
          bonne: 0,
          explication: "Un public qui se sent reconnu s'implique davantage dans les échanges.",
        },
        {
          question: "Pourquoi terminer une séance de sensibilisation par un engagement personnel des participants ?",
          options: ["Pour remplir le temps restant", "Pour favoriser le passage de la prise de conscience à l'action", "Pour noter les participants", "Parce que c'est une obligation du Code de la route"],
          bonne: 1,
          explication: "Formuler un engagement concret aide à transformer la séance en changement de comportement.",
        },
      ],
      [
        {
          question: "Sur la planche, quel panneau annonce une intersection où s'applique la priorité à droite ?",
          options: ["Le panneau 1", "Le panneau 3", "Le panneau 4", "Le panneau 5"],
          bonne: 3,
          explication: "Le panneau 5 (AB1) signale le danger d'une intersection avec priorité à droite.",
          visuel: "panneaux",
        },
        {
          question: "Quel panneau de la planche impose un arrêt avant de s'engager dans l'intersection ?",
          options: ["Le panneau 1", "Le panneau 2", "Le panneau 6", "Le panneau 4"],
          bonne: 1,
          explication: "Le panneau 2 (stop, AB4) impose l'arrêt absolu avant de céder le passage.",
          visuel: "panneaux",
        },
        {
          question: "Quel panneau de la planche indique l'entrée dans une zone 30 ?",
          options: ["Le panneau 6", "Le panneau 4", "Le panneau 3", "Le panneau 5"],
          bonne: 0,
          explication: "Le panneau 6 (B30) marque l'entrée d'une zone 30.",
          visuel: "panneaux",
        },
        {
          question: "Sur le schéma du giratoire, quel clignotant la voiture-école doit-elle actionner juste avant de quitter l'anneau ?",
          options: ["Le clignotant gauche", "Aucun clignotant", "Le clignotant droit", "Les feux de détresse"],
          bonne: 2,
          explication: "On signale la sortie du giratoire par le clignotant droit.",
          visuel: "carrefourGiratoire",
        },
        {
          question: "Dans le cas général, à l'entrée d'un carrefour giratoire, qui est prioritaire ?",
          options: ["Le véhicule qui entre", "Le véhicule le plus rapide", "Le véhicule venant de droite qui veut entrer", "Les véhicules qui circulent déjà sur l'anneau"],
          bonne: 3,
          explication: "Un giratoire est généralement annoncé par un cédez-le-passage : on laisse passer les véhicules déjà engagés.",
        },
        {
          question: "Lors d'un atelier piéton avec des collégiens, quelle démarche faut-il enseigner avant de traverser ?",
          options: ["S'arrêter au bord du trottoir et regarder des deux côtés avant de s'engager", "Courir pour traverser le plus vite possible", "Traverser entre deux voitures stationnées pour gagner du temps", "Suivre les autres sans regarder"],
          bonne: 0,
          explication: "S'arrêter et prendre l'information à gauche et à droite est la base d'une traversée sûre.",
        },
        {
          question: "Pourquoi faire jouer un rôle d'observateur aux élèves qui attendent leur tour ?",
          options: ["Pour qu'ils ne se fatiguent pas", "Pour qu'ils restent actifs et apprennent en analysant les camarades", "Pour remplacer l'enseignant", "Pour les punir"],
          bonne: 1,
          explication: "L'observation guidée maintient l'attention et renforce l'apprentissage.",
        },
        {
          question: "Quel public est principalement visé par l'ASSR 1 ?",
          options: ["Les élèves de CM2", "Les lycéens", "Les élèves de 5e", "Les adultes sans permis"],
          bonne: 2,
          explication: "L'ASSR 1 est passée en classe de 5e.",
        },
        {
          question: "Dans une séance en entreprise sur le développement durable, quel geste réduit la consommation lors d'un arrêt prolongé ?",
          options: ["Laisser le moteur tourner pour garder le chauffage", "Accélérer à l'arrêt pour éviter le calage", "Rouler en sous-régime en repartant", "Couper le moteur"],
          bonne: 3,
          explication: "Couper le moteur lors d'un arrêt prolongé évite une consommation inutile.",
        },
        {
          question: "Quelle attitude d'animateur favorise l'écoute au début d'un atelier en extérieur ?",
          options: ["Attendre le silence et se placer pour être vu de tous", "Parler pendant la distribution du matériel", "Crier pour couvrir le bruit", "Commencer directement la pratique sans consignes"],
          bonne: 0,
          explication: "Obtenir le silence et un bon placement garantit que les consignes de sécurité sont entendues.",
        },
      ],
    ],
  },
  // ───────────────────────────────────────────────────────────────────────────
  {
    matiere: "Analyser ses pratiques professionnelles afin de les faire évoluer",
    pratiques: [
      {
        titre: "Analyser sa pratique après une séance en entreprise",
        contexte:
          "Vous venez d'animer la première séance de sensibilisation au risque routier pour Transports Martin (entreprise fictive). La séance a débordé de 15 minutes et deux participants ont monopolisé la parole. Votre tuteur vous demande de remplir la grille d'auto-analyse de l'auto-école avant le second groupe, prévu dans trois semaines.",
        consignes: [
          "Complétez les points forts et les axes de progrès pour chacune des quatre lignes de la grille.",
          "Définissez une action concrète et une échéance pour les deux axes de progrès prioritaires.",
          "Expliquez comment vous utiliserez l'avis de votre tuteur et celui des participants.",
        ],
        visuel: "autoEvaluation",
        legendeVisuel: "Document 1 : grille d'auto-analyse de pratique utilisée par l'auto-école.",
        copie: [
          [
            "Préparation : point fort, les supports étaient prêts et testés ; axe de progrès, le minutage était trop serré pour trois thèmes. Animation : point fort, les exemples tirés des tournées ont intéressé le groupe ; axe, j'ai trop parlé pendant la partie vitesse. Gestion du groupe : point fort, bonne ambiance ; axe, deux participants ont pris toute la parole. Évaluation : point fort, quiz de sortie réalisé ; axe, je n'ai pas eu le temps de faire le tour de table final.",
            "Pour la ligne préparation, je note un bon travail sur les supports mais une durée sous-estimée pour la partie fatigue. Pour l'animation, j'ai su relancer les échanges, en revanche ma voix était trop rapide au début, à cause du stress. Pour la gestion du groupe, j'ai maintenu l'écoute mais je n'ai pas réussi à donner la parole aux plus discrets. Pour l'évaluation, le questionnaire a été rempli par tous, mais le quiz de sortie a été bâclé.",
            "Mes points forts : préparation sérieuse avec un plan B prêt, animation appuyée sur le vécu des livreurs, climat de confiance, questionnaires recueillis. Mes axes de progrès : mieux répartir le temps entre les thèmes, distribuer la parole quand certains participants dominent, raccourcir mes explications au profit des activités et garder dix minutes réelles pour l'évaluation des acquis. Je classe ces axes par ordre de priorité.",
          ],
          [
            "Axe 1, gestion du temps : je refais le déroulé avec des durées par activité et je prévois ce que je supprime si je prends du retard. Échéance : une semaine avant le second groupe, validation par mon tuteur. Axe 2, répartition de la parole : je prépare des techniques, comme le tour de table ou le travail en binôme, pour faire participer tout le monde. Échéance : le jour du second groupe, avec observation par mon tuteur.",
            "Pour le temps, mon action est de retirer une vidéo et de garder la partie vitesse plus courte, à finaliser sous dix jours. Pour la parole, je vais m'entraîner à recadrer avec bienveillance, par exemple « Merci, j'aimerais entendre d'autres avis », et utiliser un vote à main levée avant les débats. J'en parlerai avec mon tuteur lors de notre point hebdomadaire et je le testerai au second groupe.",
            "Je retiens deux priorités. La première est le respect de la durée : j'ajoute une alarme discrète à mi-séance et je fixe un temps maximum par thème, à mettre en place avant la prochaine session. La seconde est la gestion des participants dominants : je préparerai des activités en sous-groupes avec un rapporteur désigné. Je ferai le bilan de ces deux actions juste après le second groupe.",
          ],
          [
            "Mon tuteur a observé la fin de la séance : je vais comparer son regard avec ma propre analyse, car il voit des choses que je ne perçois pas pendant l'animation. Les questionnaires des participants me donnent leur ressenti sur l'utilité et le rythme. Je croise ces trois sources pour ne pas me fier seulement à mon impression. Les remarques qui reviennent plusieurs fois deviennent prioritaires.",
            "J'organise un entretien de débriefing avec mon tuteur en lui présentant d'abord ma grille, puis je lui demande ce qu'il a observé. Pour les participants, je lis tous les questionnaires et je regroupe les commentaires par thème. Je garde une trace écrite de ce bilan dans mon dossier, ce qui me permet de voir mon évolution d'une séance à l'autre pendant ma formation.",
            "J'accepte les retours comme des informations et non comme des critiques personnelles. Avec mon tuteur, je cherche des exemples précis : à quel moment le groupe a décroché, quelle question a bien fonctionné. Les avis des participants, transmis aussi à la responsable RH, me servent à ajuster le contenu. {prenom}, je reporterai sur la grille les points confirmés par plusieurs sources.",
          ],
        ],
        corrige: [
          "Grille complétée sur les quatre lignes (préparation, animation, gestion du groupe, évaluation), avec des constats précis et factuels.",
          "Axes de progrès cohérents avec la situation : gestion du temps (dépassement de 15 min) et répartition de la parole (participants dominants).",
          "Actions concrètes, réalistes et datées, positionnées avant ou pendant la séance du second groupe.",
          "Croisement des sources : auto-analyse, observation du tuteur, questionnaires des participants.",
          "Posture réflexive : retours accueillis comme des informations, traces conservées pour suivre sa progression.",
        ],
      },
      {
        titre: "Interroger sa posture face à un élève tendu",
        contexte:
          "Lors des trois dernières leçons, l'élève a calé plusieurs fois en côte, oublié l'angle mort et freiné tardivement. Vous avez noté sur la fiche d'observation que l'élève était tendu, mains crispées. Votre tuteur vous demande d'analyser non seulement les difficultés de l'élève, mais aussi votre propre manière d'enseigner.",
        consignes: [
          "Analysez les observations de la fiche et formulez des hypothèses sur leur origine.",
          "Identifiez ce qui, dans votre propre pratique, a pu renforcer la tension de l'élève.",
          "Proposez les ajustements que vous mettrez en œuvre lors des prochaines leçons.",
        ],
        visuel: "stressApprenant",
        legendeVisuel: "Document 2 : fiche d'observation de l'élève (situation fictive).",
        copie: [
          [
            "La fiche relève trois difficultés : calage en côte, oubli de l'angle mort et freinage tardif, ainsi qu'un élève tendu, mains crispées. Je pense que ces erreurs ne viennent pas seulement d'un manque de technique : le stress réduit l'attention et rend les gestes plus brusques. Quand on est crispé, on dose mal l'embrayage, on oublie des contrôles et on anticipe moins, d'où le freinage tardif.",
            "Mon hypothèse principale est que la tension de {eleve} explique une partie des erreurs. Le calage en côte peut venir d'un dosage embrayage-accélérateur encore fragile, aggravé par la peur de reculer. L'oubli de l'angle mort et le freinage tardif montrent une surcharge : l'élève se concentre sur le maniement et n'a plus assez d'attention pour observer la circulation. Je vérifierai cette hypothèse en échangeant avec l'élève.",
            "J'observe que les trois erreurs touchent à la fois la maîtrise du véhicule et la prise d'information. Les mains crispées indiquent un stress important. Plusieurs causes sont possibles : un exercice trop difficile pour le niveau actuel, une mauvaise expérience précédente, ou une pression liée à la date d'examen. Je devrai en parler avec l'élève pour vérifier ces hypothèses plutôt que de les supposer.",
          ],
          [
            "En y réfléchissant, j'ai peut-être enchaîné trop vite les démarrages en côte après un calage, ce qui a augmenté la pression. J'ai aussi utilisé la double commande sans prévenir lors d'un freinage, ce qui a pu inquiéter l'élève. Enfin, mes consignes étaient nombreuses pendant la conduite : je parlais beaucoup, alors que l'élève avait déjà du mal à tout gérer.",
            "Je me rends compte que mon ton est devenu plus sec quand les erreurs se répétaient. Je n'ai pas pris le temps, en début de leçon, de demander à {eleve} comment il se sentait. J'ai aussi choisi un itinéraire avec beaucoup de circulation trop tôt, ce qui ne correspondait pas à son niveau réel. Ce sont des éléments de ma pratique que je peux changer.",
            "Ma part de responsabilité : j'ai insisté sur les erreurs plus que sur les progrès, et mes bilans de fin de leçon étaient surtout une liste de fautes. J'ai aussi donné les consignes très tard, juste avant les situations, ce qui laisse peu de temps pour se préparer. {prenom}, je note que ma propre tension face au retard de progression a pu se transmettre à l'élève.",
          ],
          [
            "Je vais commencer chaque leçon par un échange sur le ressenti de l'élève et un objectif unique. Je reprendrai les démarrages en côte sur une pente faible et sans circulation, puis j'augmenterai la difficulté progressivement. Je réduirai mes consignes pendant la conduite et je ferai les commentaires à l'arrêt. Je préviendrai l'élève que j'utilise la double commande et j'expliquerai pourquoi après coup.",
            "Mes ajustements : un itinéraire plus calme pour retrouver confiance, des exercices de respiration simples avant de démarrer, des consignes courtes et anticipées. Je valoriserai chaque progrès dans le bilan. Pour l'angle mort, je proposerai un repère gestuel fixe à chaque changement de direction. Je ferai le point avec mon tuteur après deux leçons pour vérifier si la tension diminue.",
            "Je modifie ma façon de faire : moins de paroles pendant la conduite, des arrêts réguliers pour faire verbaliser l'élève, des objectifs atteignables à chaque leçon et un bilan qui commence par ce qui a réussi. Je travaillerai le freinage en anticipation sur des situations simples avant de revenir en ville. Je noterai sur le livret les progrès observés pour que l'élève les voie.",
          ],
        ],
        corrige: [
          "Lecture fidèle de la fiche : calage en côte, oubli de l'angle mort, freinage tardif, élève tendu aux mains crispées.",
          "Hypothèses : stress réduisant l'attention et la finesse des gestes, surcharge cognitive, difficulté mal adaptée au niveau ; hypothèses à vérifier avec l'élève.",
          "Analyse de sa propre pratique : rythme, nombre et moment des consignes, ton, usage de la double commande sans explication, choix de l'itinéraire, bilans centrés sur les fautes.",
          "Ajustements : progressivité, consignes courtes et anticipées, commentaires à l'arrêt, valorisation des progrès, échange sur le ressenti.",
          "Suivi : vérification de l'effet des ajustements avec le tuteur et traces dans le livret.",
        ],
      },
      {
        titre: "Organiser sa veille réglementaire et pédagogique",
        contexte:
          "Votre tuteur constate que plusieurs enseignants de l'auto-école ne sont pas informés à temps des évolutions réglementaires et pédagogiques. Il vous confie la mise en place d'une veille partagée au sein de l'équipe et vous demande d'y relier votre propre projet de formation continue.",
        consignes: [
          "Identifiez les sources fiables à surveiller et le type d'information que chacune apporte.",
          "Proposez une organisation simple pour collecter, trier et partager l'information dans l'équipe.",
          "Expliquez comment vous intégrez cette veille dans votre projet de formation continue.",
        ],
        copie: [
          [
            "Je retiens comme sources : Légifrance pour les textes du Code de la route et les arrêtés, le site de la Sécurité routière pour les campagnes et les évolutions de l'examen, l'ONISR pour les bilans d'accidentalité, les publications de la préfecture pour les informations locales, et les organisations professionnelles du secteur pour l'actualité du métier. Pour la pédagogie, je suis les ressources liées au REMC.",
            "Les sources officielles sont prioritaires : Légifrance pour la réglementation, le site de la Sécurité routière et celui du ministère de l'Intérieur pour les permis et les examens, l'ONISR pour les données d'accidents. J'ajoute la presse spécialisée des auto-écoles et les réseaux professionnels, en vérifiant toujours l'information dans le texte officiel avant de la diffuser à l'équipe. Je note toujours la date de consultation.",
            "Je distingue trois types de veille : réglementaire (Légifrance, Journal officiel, préfecture), pédagogique (REMC, ressources de formation des enseignants, retours d'expérience de collègues) et sécurité routière (Sécurité routière, ONISR, associations de prévention). Chaque source a un rôle précis, ce qui évite de se noyer dans l'information et de relayer des rumeurs. Je consulte les sources officielles en priorité et je note la date de chaque consultation pour garder une trace.",
          ],
          [
            "Je propose une alerte par courriel sur les sites officiels, un tableau partagé où chaque nouveauté est notée avec sa date, sa source et son impact pour {ae}, et un point de dix minutes lors de la réunion d'équipe mensuelle. Une personne est responsable de la veille chaque mois, à tour de rôle, pour que la charge soit répartie. Les informations urgentes sont transmises sans attendre la réunion.",
            "Mon organisation tient en trois étapes : collecter chaque semaine grâce aux abonnements, trier en ne gardant que ce qui change nos pratiques, puis partager dans un dossier commun avec un résumé de quelques lignes. Les changements importants sont affichés dans la salle des enseignants. Je garde l'historique pour pouvoir prouver la date de prise en compte. Mon tuteur valide les fiches importantes.",
            "Je crée une fiche de veille type : date, source, résumé, conséquences pour nos leçons ou nos actions de sensibilisation, action décidée. Les fiches sont rangées dans un dossier partagé. Chaque trimestre, l'équipe fait le bilan des fiches et décide des mises à jour de supports. {prenom}, je présenterai cette organisation à mon tuteur pour validation. Le format reste simple pour être tenu dans la durée.",
          ],
          [
            "La veille me montre les domaines où je dois progresser, par exemple l'animation auprès des publics scolaires ou la prévention du risque routier en entreprise. Je les inscris dans mon projet de formation continue avec mon tuteur. L'autorisation d'enseigner étant soumise à des conditions de renouvellement, je dois de toute façon me tenir à jour tout au long de ma carrière.",
            "Je relie la veille à mon développement professionnel : chaque évolution importante devient un objectif d'apprentissage. Je peux m'appuyer sur des formations, des webinaires, des échanges entre pairs ou l'observation de collègues expérimentés. Je note dans un carnet de bord ce que j'ai appris et comment je l'ai appliqué dans mes leçons ou mes séances de sensibilisation. Je relis ce carnet avant chaque entretien avec mon tuteur.",
            "Pour moi, la veille et la formation continue vont ensemble : la veille repère ce qui change, la formation me permet de l'intégrer. J'identifie avec {ae} les compétences à renforcer, comme l'éco-conduite ou l'animation de groupe, et je prévois des actions concrètes. Je mesure ensuite l'effet sur ma pratique grâce à mes grilles d'auto-analyse. Je fais ce point avec mon tuteur chaque trimestre pour ajuster mes priorités.",
          ],
        ],
        corrige: [
          "Sources fiables et officielles : Légifrance, Sécurité routière, ministère de l'Intérieur, ONISR, préfecture ; ressources REMC ; presse et réseaux professionnels à vérifier.",
          "Distinction des types de veille : réglementaire, pédagogique, sécurité routière.",
          "Organisation : collecte régulière (alertes), tri selon l'impact, partage tracé (tableau ou fiches datées), point en réunion, responsabilité répartie.",
          "Vérification de toute information dans le texte officiel avant diffusion.",
          "Lien avec la formation continue : besoins identifiés, actions planifiées, carnet de bord, mesure de l'effet sur la pratique.",
        ],
      },
    ],
    qcm: [
      [
        {
          question: "Quelles sont les quatre lignes de la grille d'auto-analyse présentée ?",
          options: ["Accueil, cours, pause, bilan", "Préparation, animation, gestion du groupe, évaluation", "Code, conduite, examen, permis", "C1, C2, C3, C4"],
          bonne: 1,
          explication: "La grille analyse la préparation, l'animation, la gestion du groupe et l'évaluation.",
          visuel: "autoEvaluation",
        },
        {
          question: "Dans la grille d'auto-analyse, à quoi sert la colonne « échéance » ?",
          options: ["À noter la date de la séance analysée", "À indiquer la durée de la séance", "À fixer la date à laquelle l'action de progrès doit être réalisée", "À noter la date d'examen des élèves"],
          bonne: 2,
          explication: "L'échéance rend l'action de progrès datée et vérifiable.",
          visuel: "autoEvaluation",
        },
        {
          question: "Dans la grille des compétences du REMC, quelles colonnes permettent de situer l'élève ?",
          options: ["Bien, assez bien, insuffisant", "Réussi, échoué", "Notes de 0 à 20", "Acquis, en cours, non abordé"],
          bonne: 3,
          explication: "La grille indique pour chaque compétence si elle est acquise, en cours ou non abordée.",
          visuel: "grilleEvaluation",
        },
        {
          question: "Qu'est-ce qu'une démarche réflexive pour un enseignant de la conduite ?",
          options: ["Analyser ses propres pratiques pour comprendre ce qui fonctionne et les améliorer", "Répéter la même leçon à tous les élèves", "Laisser les élèves s'évaluer seuls", "Se comparer aux autres auto-écoles"],
          bonne: 0,
          explication: "La réflexivité consiste à prendre du recul sur sa pratique pour la faire évoluer.",
        },
        {
          question: "Une séance a dépassé l'horaire prévu. Quelle action de progrès est la plus pertinente ?",
          options: ["Parler plus vite la prochaine fois", "Supprimer l'évaluation", "Minuter chaque activité et prévoir ce qui peut être raccourci", "Allonger la séance sans prévenir le client"],
          bonne: 2,
          explication: "Un déroulé minuté avec des options de réduction permet de tenir les délais sans sacrifier l'essentiel.",
        },
        {
          question: "Pourquoi croiser plusieurs sources de retour sur sa pratique ?",
          options: ["Pour obtenir une note officielle", "Pour éviter de se fier à sa seule impression", "Parce que le tuteur ne peut pas observer", "Pour remplacer l'auto-évaluation"],
          bonne: 1,
          explication: "Le tuteur, les participants et soi-même voient des aspects différents de la séance.",
        },
        {
          question: "Comment accueillir une critique de son tuteur après une séance ?",
          options: ["La contester immédiatement", "L'ignorer si l'on n'est pas d'accord", "Attendre la fin de la formation pour en parler", "La considérer comme une information et demander des exemples précis"],
          bonne: 3,
          explication: "Demander des faits précis permet de transformer la critique en piste d'amélioration.",
        },
        {
          question: "Quelle compétence du REMC correspond à « pratiquer une conduite autonome, sûre et économique » ?",
          options: ["C4", "C1", "C2", "C3"],
          bonne: 0,
          explication: "La compétence C4 vise une conduite autonome, sûre et économique.",
        },
        {
          question: "Un élève est très tendu au volant. Quelle question l'enseignant doit-il se poser sur sa propre pratique ?",
          options: ["L'élève est-il fait pour conduire ?", "Mes consignes, mon ton et le niveau de difficulté sont-ils adaptés ?", "Faut-il changer d'élève ?", "Faut-il arrêter les leçons ?"],
          bonne: 1,
          explication: "L'enseignant agit sur ce qu'il maîtrise : consignes, posture et progressivité.",
        },
        {
          question: "Pour un élève stressé, à quel moment est-il préférable de faire des commentaires détaillés ?",
          options: ["En continu pendant la conduite", "Uniquement à la fin de la formation", "À l'arrêt, dans un endroit calme", "Jamais"],
          bonne: 2,
          explication: "À l'arrêt, l'élève peut écouter et analyser sans surcharge.",
        },
      ],
      [
        {
          question: "D'après la page du livret d'apprentissage, combien d'heures de conduite l'élève a-t-il effectuées ?",
          options: ["20 h", "22 h", "30 h", "12 h"],
          bonne: 1,
          explication: "Le livret indique 22 h de conduite.",
          visuel: "livretREMC",
        },
        {
          question: "Sur cette page du livret, quelle compétence est notée « en cours » ?",
          options: ["C1", "C3", "C4", "C2"],
          bonne: 3,
          explication: "La C1 est acquise et la C2 est en cours.",
          visuel: "livretREMC",
        },
        {
          question: "Selon la frise de l'apprentissage anticipé de la conduite, combien de rendez-vous pédagogiques sont prévus pendant la conduite accompagnée ?",
          options: ["2", "1", "3", "Aucun"],
          bonne: 0,
          explication: "La frise de l'AAC prévoit 2 rendez-vous pédagogiques.",
          visuel: "rendezVousPedagogique",
        },
        {
          question: "Quelle source est la plus fiable pour vérifier le texte exact d'une nouvelle règle du Code de la route ?",
          options: ["Un forum de conducteurs", "Un réseau social", "Légifrance", "Un article non signé"],
          bonne: 2,
          explication: "Légifrance publie les textes officiels en vigueur.",
        },
        {
          question: "Quel organisme publie les données officielles d'accidentalité routière en France ?",
          options: ["L'ONISR", "L'INSEE uniquement", "Les compagnies d'assurance", "Les auto-écoles"],
          bonne: 0,
          explication: "L'Observatoire national interministériel de la sécurité routière publie les bilans d'accidentalité.",
        },
        {
          question: "Quel est le premier réflexe avant de diffuser à l'équipe une nouveauté lue dans la presse ?",
          options: ["La diffuser immédiatement", "La vérifier dans le texte officiel", "Attendre qu'un élève en parle", "La modifier pour la simplifier"],
          bonne: 1,
          explication: "Une information doit être confirmée par sa source officielle avant d'être relayée.",
        },
        {
          question: "Quel outil permet de garder une trace datée de la veille partagée dans l'équipe ?",
          options: ["Une conversation orale", "Une affiche non datée", "La mémoire du tuteur", "Un tableau ou des fiches de veille datées avec source et impact"],
          bonne: 3,
          explication: "Une trace écrite datée permet de prouver et de suivre la prise en compte des évolutions.",
        },
        {
          question: "Quel lien faut-il faire entre veille et formation continue ?",
          options: ["Aucun, ce sont deux sujets séparés", "La formation continue remplace la veille", "La veille repère les évolutions et la formation permet de les intégrer dans sa pratique", "La veille ne concerne que la direction"],
          bonne: 2,
          explication: "La veille identifie les besoins, la formation continue y répond.",
        },
        {
          question: "Quel moyen de développement professionnel peut-on mobiliser en plus des formations organisées ?",
          options: ["L'observation de collègues et les échanges entre pairs", "La lecture des avis en ligne uniquement", "La réduction du nombre de leçons", "L'arrêt des actions de sensibilisation"],
          bonne: 0,
          explication: "L'observation et l'analyse entre pairs sont des leviers efficaces d'évolution des pratiques.",
        },
        {
          question: "Pourquoi tenir un carnet de bord de ses apprentissages professionnels ?",
          options: ["Pour remplacer le livret de l'élève", "Pour suivre ce que l'on a appris et comment on l'a appliqué", "Pour le remettre à l'examinateur", "Parce que le Code de la route l'impose"],
          bonne: 1,
          explication: "Le carnet de bord rend visible sa progression et nourrit l'auto-analyse.",
        },
      ],
    ],
  },
];
