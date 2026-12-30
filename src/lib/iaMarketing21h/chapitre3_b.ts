import type { CourseChapter } from "../courseContent";

/** Support RS7439 IA & marketing de contenus – 21 h : sections 3.4 à 3.7 (droits, registre, transferts, IA et données, AI Act, droit d'auteur et image). */
export const SECTIONS_3_B: CourseChapter["sections"] = [
  {
    title: "3.4 – Droits des personnes, registre, AIPD, sous-traitants et transferts hors UE",
    content: `<h3>Les droits de votre audience</h3>
<p>Les articles 12 à 22 du RGPD donnent aux personnes des droits que vous devez pouvoir satisfaire <strong>dans un délai d'un mois</strong> à compter de la demande, prolongeable de deux mois si la demande est complexe, en prévenant la personne (article 12). La réponse est gratuite, sauf demande manifestement infondée ou excessive.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Droit</th><th>Contenu</th><th>Situation type</th></tr>
<tr><td>Information (art. 13 et 14)</td><td>Savoir qui traite ses données, pourquoi, combien de temps</td><td>Mention sous le formulaire, politique de confidentialité</td></tr>
<tr><td>Accès (art. 15)</td><td>Obtenir confirmation et copie de ses données</td><td>Un client demande ce que l'atelier conserve sur lui</td></tr>
<tr><td>Rectification (art. 16)</td><td>Faire corriger des données inexactes</td><td>Changement d'adresse e-mail</td></tr>
<tr><td>Effacement (art. 17)</td><td>Faire supprimer ses données dans les cas prévus</td><td>Un ancien client demande à « disparaître » du fichier (sous réserve des factures à conserver)</td></tr>
<tr><td>Limitation (art. 18)</td><td>Geler temporairement l'utilisation</td><td>Pendant la vérification d'une contestation</td></tr>
<tr><td>Portabilité (art. 20)</td><td>Récupérer ses données dans un format réutilisable</td><td>Historique d'un abonnement d'entretien</td></tr>
<tr><td>Opposition (art. 21)</td><td>S'opposer à un traitement fondé sur l'intérêt légitime ; <strong>droit absolu</strong> en matière de prospection</td><td>Un prospect B2B répond « ne m'écrivez plus »</td></tr>
<tr><td>Décision automatisée (art. 22)</td><td>Ne pas faire l'objet d'une décision fondée exclusivement sur un traitement automatisé produisant des effets juridiques ou significatifs</td><td>Un outil d'IA qui refuserait seul un abonnement selon un score</td></tr>
</table>
<p>Organisation minimale pour une TPE : une adresse unique (contact@ ou rgpd@), une procédure écrite d'une demi-page (qui répond, sous quel délai, comment vérifier l'identité sans demander une pièce d'identité systématiquement), et un tableau de suivi des demandes. En cas de refus de réponse, la personne peut saisir la CNIL.</p>
<h3>Le registre des activités de traitement</h3>
<p>L'article 30 impose un registre des traitements. Les structures de moins de 250 salariés en sont en partie dispensées, sauf si le traitement n'est pas occasionnel, comporte un risque ou porte sur des données sensibles. Or la gestion des clients et la prospection sont <strong>des traitements réguliers</strong> : en pratique, tenez un registre. La CNIL propose un modèle simplifié. Une ligne par traitement suffit :</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Traitement</th><th>Finalité</th><th>Données</th><th>Base légale</th><th>Durée</th><th>Outils et sous-traitants</th><th>Accès</th></tr>
<tr><td>Newsletter</td><td>Conseils et offres</td><td>E-mail, prénom</td><td>Consentement</td><td>Jusqu'à désinscription</td><td>Outil d'e-mailing</td><td>Karim</td></tr>
<tr><td>Devis et réparations</td><td>Gérer les demandes et l'atelier</td><td>Identité, contact, vélo, travaux</td><td>Contrat</td><td>3 ans sans suite ; durée légale pour les factures</td><td>Logiciel d'atelier, hébergeur</td><td>Karim, 2 salariés</td></tr>
<tr><td>Prospection B2B</td><td>Abonnement entretien</td><td>Nom, fonction, e-mail pro, entreprise</td><td>Intérêt légitime</td><td>3 ans après dernier contact</td><td>Tableur en ligne, outil d'e-mailing</td><td>Karim</td></tr>
<tr><td>Chatbot Instagram</td><td>Répondre aux questions</td><td>Pseudonyme, messages</td><td>Intérêt légitime</td><td>Durée courte définie</td><td>Éditeur du chatbot, réseau social</td><td>Karim</td></tr>
</table>
<h3>L'analyse d'impact (AIPD)</h3>
<p>L'article 35 impose une <strong>analyse d'impact relative à la protection des données</strong> (AIPD) avant un traitement susceptible d'engendrer un <strong>risque élevé</strong> pour les droits et libertés. La CNIL publie la liste des types de traitements pour lesquels elle est obligatoire ; les lignes directrices européennes retiennent des critères comme l'évaluation ou la notation de personnes, la surveillance systématique, les données sensibles, le traitement à grande échelle, le croisement de fichiers, les personnes vulnérables ou l'usage innovant d'une technologie. Deux critères réunis justifient en général une AIPD. Une newsletter de quartier n'en exige pas ; un profilage poussé des clients par IA pour prédire leur comportement d'achat à partir de sources croisées pourrait en exiger une. La CNIL met à disposition un logiciel gratuit d'AIPD.</p>
<h3>Les sous-traitants : contrat et choix</h3>
<p>L'article 28 oblige le responsable à ne recourir qu'à des sous-traitants offrant des <strong>garanties suffisantes</strong> et à conclure un contrat précisant l'objet, la durée, la nature des données, les obligations de sécurité, la confidentialité, l'aide en cas de demande de droits, le sort des données en fin de contrat et l'information sur les sous-traitants ultérieurs. Pour les grands outils en ligne (e-mailing, hébergement, assistant d'IA en offre professionnelle), ce contrat prend la forme d'un « accord de traitement des données » (en anglais <em>Data Processing Agreement</em>, DPA) intégré aux conditions. Votre rôle : le lire, l'accepter, l'archiver, et vérifier le lieu de traitement des données.</p>
<h3>Sécurité et violations de données</h3>
<p>L'article 32 impose des mesures de sécurité adaptées : mots de passe robustes et gestionnaire de mots de passe, double authentification, comptes nominatifs, sauvegardes, mises à jour, droits d'accès limités. En cas de violation présentant un risque, le responsable la <strong>notifie à la CNIL dans les 72 heures</strong> après en avoir pris connaissance (article 33) et informe les personnes si le risque est élevé (article 34). Toute violation, même non notifiée, est consignée dans un registre interne.</p>
<h3>Les transferts de données hors de l'Union européenne</h3>
<p>Beaucoup d'outils d'IA et de marketing sont édités ou hébergés hors de l'Union, notamment aux États-Unis. Le chapitre V du RGPD (articles 44 à 49) n'autorise un transfert que s'il est encadré :</p>
<ul>
<li><strong>Décision d'adéquation</strong> (article 45) : la Commission européenne reconnaît qu'un pays offre un niveau de protection équivalent (par exemple le Royaume-Uni, la Suisse, le Japon, le Canada pour les organisations soumises à sa loi fédérale sur le secteur privé).</li>
<li><strong>Cadre de protection des données UE–États-Unis</strong> (en anglais <em>Data Privacy Framework</em>, DPF) : décision d'adéquation adoptée le 10 juillet 2023, qui ne couvre que les entreprises américaines <strong>certifiées</strong> sur la liste officielle du DPF. Elle a succédé au « Privacy Shield », invalidé par la Cour de justice de l'Union le 16 juillet 2020 (arrêt dit « Schrems II »). Elle fait l'objet de contestations en justice : vérifiez son statut à jour.</li>
<li><strong>Garanties appropriées</strong> (article 46), principalement les <strong>clauses contractuelles types</strong> (CCT) adoptées par la Commission (version du 4 juin 2021), complétées si nécessaire d'une évaluation du droit du pays destinataire et de mesures supplémentaires (chiffrement par exemple). Les règles d'entreprise contraignantes (article 47) concernent les groupes.</li>
<li><strong>Dérogations</strong> (article 49) : consentement explicite, exécution d'un contrat… à n'utiliser que pour des transferts ponctuels.</li>
</ul>
<p><strong>Réflexe pratique</strong> : dans la politique de confidentialité de chaque outil, cherchez la rubrique « transferts internationaux ». Vous devez y trouver le pays, et l'outil sur lequel repose le transfert (adéquation, DPF, CCT). Mentionnez ensuite ce transfert dans votre propre information aux personnes. Quand un équivalent hébergé dans l'Union existe et convient, il simplifie votre conformité.</p>`,
  },
  {
    title: "3.5 – Données et outils d'IA : ce que l'on peut saisir, ce que l'on s'interdit",
    content: `<h3>Un prompt est une transmission de données</h3>
<p>Ce que vous tapez ou collez dans un assistant conversationnel (ChatGPT, Claude, Mistral Le Chat, Gemini, Copilot…) part sur les serveurs de l'éditeur. Selon l'offre et les réglages, ces contenus peuvent être conservés dans un historique, relus par l'éditeur pour la sécurité et, sur certaines offres grand public, servir à améliorer les modèles. Au regard du RGPD, coller un fichier clients dans un outil d'IA est un <strong>traitement</strong>, souvent assorti d'un <strong>transfert hors UE</strong>, pour une finalité qui n'avait pas été annoncée aux clients. Le secret des affaires et la confidentialité contractuelle sont aussi en jeu.</p>
<h3>La règle des trois feux</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Feu</th><th>Type de contenu</th><th>Exemples</th></tr>
<tr><td>Rouge : jamais</td><td>Données personnelles de clients, prospects, salariés ; données sensibles ; informations confidentielles</td><td>Fichier clients, échanges privés, CV, fiches d'atelier, tarifs négociés avec un client B2B, mots de passe, coordonnées bancaires, contrats</td></tr>
<tr><td>Orange : après anonymisation réelle ou dans un outil validé</td><td>Données utiles mais transformables</td><td>Avis clients dont on a retiré nom, pseudonyme et détails identifiants ; statistiques agrégées de l'atelier ; outil professionnel avec contrat de sous-traitance, non-entraînement et hébergement vérifiés</td></tr>
<tr><td>Vert : sans restriction particulière</td><td>Informations publiques ou génériques</td><td>Description de vos services, ton de marque, sujets de posts, questions générales sur l'entretien d'un vélo</td></tr>
</table>
<p>Attention à la <strong>fausse anonymisation</strong> : remplacer « Sophie Martin » par « S. M., responsable des services généraux de l'imprimerie voisine » laisse la personne identifiable. On parle de pseudonymisation, et les données restent personnelles. Une donnée n'est anonyme que si l'identification est devenue impossible par des moyens raisonnables.</p>
<h3>Réécrire ses prompts : avant, après</h3>
<p><strong>À éviter</strong> : « Voici l'export de mes 80 clients (nom, e-mail, vélo, dernière réparation). Rédige un e-mail personnalisé pour chacun pour leur vendre l'entretien de printemps. »</p>
<p><strong>À privilégier</strong> : « Rédige un modèle d'e-mail de rappel d'entretien de printemps pour les clients d'un atelier vélo de quartier. Trois variantes selon le type de vélo (ville, électrique, cargo). Ton chaleureux, 120 mots maximum, un bouton de réservation. Je personnaliserai moi-même le prénom dans mon outil d'e-mailing. »</p>
<p>Le résultat est aussi utile, et aucune donnée n'a quitté l'atelier. La personnalisation se fait ensuite dans l'outil d'e-mailing, qui est un sous-traitant encadré par contrat.</p>
<h3>Vérifier les réglages de chaque outil</h3>
<ul>
<li>Les conversations servent-elles à entraîner les modèles ? Désactivez cette option quand l'outil le permet, ou choisissez une offre professionnelle qui l'exclut contractuellement.</li>
<li>L'historique est-il conservé, combien de temps, et peut-on le supprimer ?</li>
<li>Existe-t-il un accord de traitement des données (DPA) et où les données sont-elles traitées ?</li>
<li>Qui, dans l'entreprise, a un compte ? Les comptes sont-ils nominatifs et protégés par double authentification ?</li>
<li>Les fonctions de connexion à vos autres outils (messagerie, stockage, agenda) sont-elles activées ? Un assistant relié à votre boîte mail accède à toutes les données qu'elle contient.</li>
</ul>
<h3>Le chatbot et l'agent : des traitements à part entière</h3>
<p>Le chatbot Instagram de Karim reçoit des messages de clients, qui contiennent parfois un numéro de téléphone ou une adresse. C'est un traitement à inscrire au registre, avec un éditeur sous-traitant, une durée de conservation courte et une information des utilisateurs. Il ne doit pas prendre seul de décision ayant un effet significatif (refus d'un abonnement, prix différencié selon un profil) : l'article 22 du RGPD l'encadre strictement. Enfin, il doit annoncer qu'il est une IA (section 3.6).</p>
<h3>Hallucinations, biais et vérification humaine</h3>
<p>Une IA générative peut produire des affirmations fausses mais plausibles (on parle d'« hallucinations ») et reproduire des biais présents dans ses données d'entraînement : stéréotypes de genre (le mécanicien homme, la cliente qui « n'y connaît rien »), d'âge ou d'origine. Avant publication, un humain vérifie chaque chiffre, chaque référence juridique et chaque affirmation sur la sécurité, et relit le texte avec la grille d'inclusivité vue au Module 2. C'est aussi une exigence de loyauté envers votre public et un moyen de prouver votre responsabilité.</p>`,
  },
  {
    title: "3.6 – L'AI Act : règlement (UE) 2024/1689, risques, calendrier et transparence",
    content: `<h3>Un règlement fondé sur les risques</h3>
<p>Le <strong>règlement (UE) 2024/1689</strong> du 13 juin 2024 établissant des règles harmonisées concernant l'intelligence artificielle, appelé <strong>AI Act</strong> ou règlement sur l'IA (RIA), a été publié au Journal officiel de l'Union le 12 juillet 2024 et est <strong>entré en vigueur le 1er août 2024</strong>. Il distingue les <strong>fournisseurs</strong> (qui développent un système et le mettent sur le marché) et les <strong>déployeurs</strong> (qui utilisent un système d'IA sous leur autorité dans un cadre professionnel). Karim, qui utilise un générateur d'images et un chatbot pour son atelier, est un <strong>déployeur</strong>.</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Niveau</th><th>Exemples</th><th>Conséquence</th></tr>
<tr><td>Risque inacceptable (article 5)</td><td>Manipulation subliminale ou exploitation des vulnérabilités causant un préjudice, notation sociale, reconnaissance des émotions sur le lieu de travail et dans l'enseignement (sauf raisons médicales ou de sécurité), moissonnage non ciblé d'images faciales pour constituer des bases de reconnaissance</td><td>Interdit</td></tr>
<tr><td>Haut risque (article 6 et annexes I et III)</td><td>IA servant au recrutement ou à la gestion des salariés, à l'évaluation de la solvabilité, à l'accès à l'éducation, composants de sécurité de produits réglementés</td><td>Obligations lourdes : gestion des risques, documentation, contrôle humain ; obligations propres aux déployeurs</td></tr>
<tr><td>Risque spécifique de transparence (article 50)</td><td>Chatbots, contenus générés ou manipulés, hypertrucages</td><td>Informer les personnes</td></tr>
<tr><td>Risque minimal</td><td>Correcteur, aide à la rédaction, filtre anti-spam, suggestion d'idées de posts</td><td>Pas d'obligation spécifique ; codes de conduite volontaires</td></tr>
</table>
<p>Les modèles d'IA à usage général (ceux qui alimentent les grands assistants) font l'objet d'obligations propres pour leurs fournisseurs : documentation, politique de respect du droit d'auteur, résumé public des contenus d'entraînement (article 53).</p>
<p><strong>Point de vigilance</strong> : si Karim utilisait un jour un outil d'IA pour trier les candidatures d'un futur mécanicien, il entrerait dans un cas de <strong>haut risque</strong> (annexe III, emploi). Cela n'a plus rien à voir avec la rédaction d'un post.</p>
<h3>Un calendrier progressif, 2025-2027</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Date</th><th>Ce qui s'applique</th></tr>
<tr><td>1er août 2024</td><td>Entrée en vigueur</td></tr>
<tr><td>2 février 2025</td><td>Pratiques interdites (article 5) et obligation de <strong>maîtrise de l'IA</strong> (article 4) : fournisseurs et déployeurs prennent des mesures pour que les personnes qui utilisent l'IA pour leur compte aient un niveau suffisant de compétences</td></tr>
<tr><td>2 août 2025</td><td>Obligations des fournisseurs de modèles d'IA à usage général, gouvernance, régime des sanctions</td></tr>
<tr><td>2 août 2026</td><td>Application générale, dont les <strong>obligations de transparence de l'article 50</strong> et les systèmes à haut risque de l'annexe III</td></tr>
<tr><td>2 août 2027</td><td>Systèmes à haut risque intégrés à des produits réglementés (annexe I)</td></tr>
</table>
<p>Fin 2025, la Commission européenne a proposé un paquet de simplification dit « omnibus numérique », qui prévoit notamment d'ajuster certaines échéances relatives au haut risque. Consultez le calendrier en vigueur sur le site de la Commission ou de la CNIL avant de vous y référer. Les sanctions prévues vont jusqu'à 35 millions d'euros ou 7 % du chiffre d'affaires mondial pour les pratiques interdites, avec des plafonds inférieurs pour les autres manquements et une prise en compte de la taille des PME.</p>
<h3>L'article 50 : la transparence qui vous concerne directement</h3>
<ul>
<li><strong>Interaction avec une IA</strong> (paragraphe 1, à la charge du fournisseur) : les systèmes destinés à interagir avec des personnes sont conçus pour qu'elles soient informées qu'elles échangent avec une IA, sauf si c'est évident. En tant que déployeur, gardez ce message actif et clair.</li>
<li><strong>Marquage des contenus synthétiques</strong> (paragraphe 2, fournisseurs) : les contenus audio, image, vidéo ou texte générés doivent être marqués dans un format lisible par machine et détectables comme artificiels (filigrane invisible, métadonnées). Ne supprimez pas ces marquages.</li>
<li><strong>Hypertrucages</strong> (paragraphe 4, déployeurs) : quand vous diffusez une image, un son ou une vidéo générés ou manipulés par IA qui <strong>ressemblent à des personnes, objets, lieux ou événements réels</strong> et pourraient être pris pour authentiques (en anglais <em>deepfake</em>), vous devez <strong>indiquer qu'ils ont été générés ou manipulés artificiellement</strong>. Pour une œuvre manifestement artistique, satirique ou fictionnelle, l'obligation se limite à une mention qui ne gâche pas l'œuvre.</li>
<li><strong>Textes d'information du public</strong> (paragraphe 4) : un texte généré publié pour informer le public sur des questions d'intérêt public est signalé, sauf s'il a fait l'objet d'une relecture humaine sous une responsabilité éditoriale.</li>
</ul>
<p>L'information est donnée de façon claire et distincte, au plus tard lors de la première interaction ou exposition. La Commission prépare des lignes directrices et un code de bonnes pratiques sur le marquage et l'étiquetage des contenus générés.</p>
<h3>Application au fil rouge</h3>
<ul>
<li><strong>Chatbot Instagram</strong> : message d'accueil « Bonjour, je suis l'assistant virtuel de Vélos Brindille, une intelligence artificielle. Pour parler à Karim ou à l'équipe, écrivez ATELIER. »</li>
<li><strong>Vidéo avec voix de synthèse</strong> : si la voix imite celle d'une personne réelle, c'est un hypertrucage qui exige l'accord de la personne et une mention. Avec une voix de synthèse générique, Karim ajoute par transparence « Voix générée par IA ».</li>
<li><strong>Visuel réaliste</strong> d'un faux atelier bondé ou d'une rue de Montreuil inventée : mention « Image générée par IA ». Illustration manifestement dessinée : mention simple recommandée, par loyauté et parce que les réseaux sociaux appliquent leurs propres étiquettes de contenu généré.</li>
<li><strong>Post rédigé avec l'IA et relu par Karim</strong> : pas d'obligation légale de mention, mais la relecture humaine reste indispensable.</li>
</ul>`,
  },
  {
    title: "3.7 – Droit d'auteur, contenus générés par IA et droit à l'image",
    content: `<h3>Ce que protège le droit d'auteur</h3>
<p>Le Code de la propriété intellectuelle (CPI) protège « toutes les œuvres de l'esprit, quels qu'en soient le genre, la forme d'expression, le mérite ou la destination » (article L.112-1). L'auteur en jouit « du seul fait de sa création » (article L.111-1), sans dépôt. La jurisprudence exige l'<strong>originalité</strong> : l'œuvre doit porter l'empreinte de la personnalité de son auteur, ce qui suppose des choix libres et créatifs d'une personne humaine. L'auteur a des droits patrimoniaux (reproduction, représentation) et un droit moral (paternité, respect de l'œuvre). Reproduire ou diffuser une œuvre sans autorisation est une <strong>contrefaçon</strong> (articles L.122-4 et L.335-2 et suivants), sanctionnée civilement et pénalement.</p>
<h3>Les contenus générés par IA</h3>
<ul>
<li><strong>Protection du résultat</strong> : un contenu produit par une IA sans apport créatif humain identifiable a peu de chances d'être protégé, faute d'auteur humain. Plus votre contribution est forte (choix précis, sélection, retouche, assemblage avec vos propres photos et textes), plus le résultat peut devenir votre œuvre. Conservez vos versions et vos prompts comme traces de ce travail.</li>
<li><strong>Risque de contrefaçon en sortie</strong> : un résultat peut reproduire une œuvre existante, un personnage, une police de caractères ou un logo. Le fait que « l'IA l'a fait » ne vous exonère pas : c'est vous qui publiez.</li>
<li><strong>Entraînement des modèles</strong> : la fouille de textes et de données est autorisée par l'exception de l'article L.122-5-3 du CPI (issue de la directive (UE) 2019/790), sauf si l'auteur s'y est opposé (en anglais <em>opt-out</em>). L'AI Act oblige les fournisseurs de modèles à usage général à respecter cette opposition. Vous pouvez vous-même exprimer cette opposition pour les contenus de votre site.</li>
<li><strong>Conditions d'utilisation de l'outil</strong> : elles fixent qui détient les droits d'usage sur les résultats et si l'usage commercial est permis. Lisez-les pour chaque outil utilisé.</li>
</ul>
<p><strong>Bonnes pratiques</strong> : ne demandez pas « dans le style exact de » tel illustrateur ou photographe vivant, ni la reproduction d'un personnage, d'une marque ou d'un logo d'autrui ; décrivez plutôt des caractéristiques (trait, palette, cadrage). Passez les textes longs dans un outil de détection de similarité et citez vos sources. Pour la musique d'une vidéo, utilisez la bibliothèque sous licence du réseau ou une musique dont vous détenez les droits.</p>
<h3>Le droit à l'image</h3>
<p>Le droit à l'image découle de l'<strong>article 9 du Code civil</strong> (« Chacun a droit au respect de sa vie privée ») : toute personne peut s'opposer à la diffusion de son image sans son autorisation. L'image d'une personne identifiable est aussi une <strong>donnée personnelle</strong> au sens du RGPD. Pour un usage commercial, demandez une <strong>autorisation écrite</strong> précisant le support (Instagram, site), la durée et la finalité, et permettez son retrait.</p>
<ul>
<li><strong>Mineurs</strong> : autorisation des deux titulaires de l'autorité parentale, et association de l'enfant selon son âge. La loi n° 2024-120 du 19 février 2024 a renforcé la protection du droit à l'image des enfants. Chez Vélos Brindille, pas de visage d'enfant sans accord écrit des parents.</li>
<li><strong>Salariés</strong> : leur image sur les réseaux de l'entreprise suppose aussi leur accord, qui ne peut être imposé.</li>
<li><strong>Personnes dans une foule</strong> : une personne non isolée et non reconnaissable pose moins de difficulté, mais le recadrage ou le floutage restent la prudence.</li>
<li><strong>Biens</strong> : un vélo n'a pas de « droit à l'image », mais une plaque, un nom gravé ou un décor peuvent identifier son propriétaire.</li>
</ul>
<h3>Images et voix de personnes réelles générées par IA</h3>
<p>Ne générez jamais l'image ou la voix d'une personne réelle (client, célébrité, élu, concurrent) sans son accord. Depuis la loi n° 2024-449 du 21 mai 2024 visant à sécuriser et réguler l'espace numérique (dite SREN), l'article 226-8 du Code pénal réprime aussi la diffusion, sans le consentement de la personne, d'un contenu visuel ou sonore généré par un traitement algorithmique et représentant son image ou ses paroles, s'il n'apparaît pas à l'évidence ou n'est pas expressément mentionné qu'il s'agit d'un contenu généré. Les hypertrucages à caractère sexuel sont plus lourdement réprimés (article 226-8-1).</p>
<p><strong>Application</strong> : Karim veut publier « Avant / Après » avec des photos de clients et leur vélo réparé. Il fait signer une autorisation simple (réseaux visés, durée de deux ans, retrait possible par message), photographie de préférence le vélo et les mains, et ne transforme jamais par IA le visage d'un client.</p>`,
  },
];
