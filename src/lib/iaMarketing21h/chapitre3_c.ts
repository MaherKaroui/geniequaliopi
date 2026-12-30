import type { CourseChapter } from "../courseContent";

/** Support RS7439 IA & marketing de contenus – 21 h : sections 3.8 à 3.11 (DSA, LCEN, consommation, cadre international, charte, quiz et cas pratique corrigés). */
export const SECTIONS_3_C: CourseChapter["sections"] = [
  {
    title: "3.8 – DSA, LCEN, pratiques commerciales trompeuses, avis en ligne et influence commerciale",
    content: `<h3>Le DSA et la LCEN</h3>
<p>Le <strong>règlement (UE) 2022/2065</strong> sur les services numériques (en anglais <em>Digital Services Act</em>, DSA), pleinement applicable depuis le 17 février 2024, impose surtout des obligations aux plateformes : mécanismes de signalement des contenus illicites, publicité identifiable avec mention de l'annonceur, interdiction de la publicité ciblée fondée sur les données sensibles ou visant les mineurs par profilage. Pour une TPE, il sert à <strong>signaler</strong> un faux compte qui usurpe sa marque, à contester une suppression de contenu, et à comprendre pourquoi les réseaux exigent de déclarer les contenus de marque.</p>
<p>La <strong>LCEN</strong> (loi n° 2004-575 du 21 juin 2004) impose des <strong>mentions légales</strong> sur le site (identité de l'éditeur, SIRET, directeur de la publication, hébergeur) et pose que toute publicité en ligne doit être <strong>clairement identifiable comme telle</strong> et l'annonceur identifiable (article 20). Si Karim accueille des commentaires sur son site, il doit retirer promptement un contenu manifestement illicite qui lui est signalé.</p>
<h3>Pratiques commerciales trompeuses et faux avis</h3>
<p>Le Code de la consommation interdit les pratiques commerciales trompeuses (articles L.121-2 et suivants) : allégation fausse sur les caractéristiques, le prix ou les résultats, présentation qui crée une confusion, publicité non identifiable. Elles constituent un délit puni de deux ans d'emprisonnement et 300 000 euros d'amende, montant pouvant être porté à un pourcentage du chiffre d'affaires. Depuis la transposition de la directive (UE) 2019/2161 dite « Omnibus » (ordonnance du 22 décembre 2021), sont réputés trompeurs en toutes circonstances le fait de publier ou de commander de <strong>faux avis</strong> et le fait d'affirmer que des avis émanent de clients réels sans vérification raisonnable. Celui qui publie des avis doit en outre informer sur l'existence d'un contrôle et sur ses modalités (article L.111-7-2).</p>
<p>Conséquences pour Karim : aucun avis rédigé par lui, par un proche ou par une IA ; aucun avis acheté ; pas de récompense conditionnée à une note positive ; un rappel par courriel peut inviter tous les clients à donner leur avis, quel qu'il soit. Un « témoignage » généré par IA et signé d'un faux prénom est un faux avis. Les plateformes d'avis appliquent leurs propres règles et peuvent supprimer une fiche.</p>
<h3>La loi « influence commerciale » du 9 juin 2023</h3>
<p>La <strong>loi n° 2023-451 du 9 juin 2023</strong> visant à encadrer l'influence commerciale et à lutter contre les dérives des influenceurs sur les réseaux sociaux, ajustée par une ordonnance de novembre 2024, définit l'influence commerciale comme le fait, contre rémunération ou avantage en nature, de mobiliser sa notoriété pour promouvoir un bien ou un service. Elle impose notamment :</p>
<ul>
<li>la mention claire, lisible et identifiable <strong>« Publicité »</strong> ou <strong>« Collaboration commerciale »</strong> pendant toute la durée du contenu ;</li>
<li>la mention <strong>« Image retouchée »</strong> sur les images de visage ou de silhouette modifiées par retouche ;</li>
<li>la mention <strong>« Image virtuelle »</strong> sur les images de visage ou de silhouette <strong>produites par l'IA</strong> ;</li>
<li>des interdictions de promotion pour certains produits (chirurgie esthétique, abstention thérapeutique…) ;</li>
<li>un <strong>contrat écrit</strong> entre l'annonceur et l'influenceur au-delà d'un seuil fixé par décret, avec une <strong>responsabilité solidaire</strong> de l'annonceur pour les dommages causés aux tiers.</li>
</ul>
<p>Pour la collaboration avec la créatrice de contenus cyclistes, Karim signe un contrat écrit (contenus, mentions, durée, rémunération, droits d'utilisation des images), vérifie que chaque publication porte « Collaboration commerciale » et que tout visage généré par IA porte « Image virtuelle ».</p>`,
  },
  {
    title: "3.9 – Cadre international, charte éthique d'usage de l'IA et check-list de conformité",
    content: `<h3>Le cadre international</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Instrument</th><th>Nature</th><th>Idées clés</th></tr>
<tr><td>Principes de l'OCDE sur l'IA</td><td>Recommandation du Conseil de l'OCDE adoptée le 22 mai 2019, actualisée en mai 2024 ; non contraignante</td><td>Croissance inclusive et bien-être ; respect des droits humains, de la vie privée et de l'équité ; transparence et explicabilité ; robustesse et sécurité ; responsabilité</td></tr>
<tr><td>Recommandation de l'UNESCO sur l'éthique de l'IA</td><td>Adoptée en novembre 2021 par les États membres de l'UNESCO ; non contraignante</td><td>Dignité humaine, non-discrimination, diversité, protection de l'environnement, supervision humaine, sensibilisation du public</td></tr>
<tr><td>Convention-cadre du Conseil de l'Europe sur l'IA et les droits de l'homme, la démocratie et l'État de droit</td><td>Traité adopté le 17 mai 2024, ouvert à la signature le 5 septembre 2024 ; contraignant pour les États qui le ratifient</td><td>Activités d'IA compatibles avec les droits humains, la démocratie et l'État de droit ; transparence, recours, gestion des risques</td></tr>
<tr><td>Convention 108 du Conseil de l'Europe, modernisée (« 108+ »)</td><td>Traité sur la protection des données, ouvert aussi aux États non européens</td><td>Principes proches du RGPD</td></tr>
</table>
<p>Ces textes ne créent pas d'obligations directes pour une TPE, mais ils inspirent les lois nationales et les règles des plateformes. Hors de l'Union, chaque pays a ses propres lois. Si Karim diffuse vers des clients au Royaume-Uni, en Suisse ou au Canada, il vérifie le cadre local et les conditions d'utilisation des réseaux ; il ne suppose pas que le droit européen suffit, ni qu'il cesse de s'appliquer.</p>
<h3>Une charte éthique d'usage de l'IA pour une TPE</h3>
<p>La charte rend vos règles explicites pour vous, vos salariés et vos prestataires, et elle démontre votre responsabilité. Elle tient sur une page. Modèle de Vélos Brindille :</p>
<ol>
<li><strong>Données</strong> : aucune donnée de client, de prospect ou de salarié, ni information confidentielle, dans un outil d'IA non validé ; entraînement désactivé ; comptes nominatifs avec double authentification.</li>
<li><strong>Outils autorisés</strong> : liste tenue à jour, avec pour chacun le lieu de traitement et l'accord de traitement des données.</li>
<li><strong>Relecture humaine</strong> : tout contenu est relu et validé par Karim ; chiffres, conseils de sécurité et références vérifiés.</li>
<li><strong>Transparence</strong> : le chatbot se présente comme une IA ; mention « Image générée par IA » sur les visuels réalistes ; « Image virtuelle » pour tout visage ou silhouette générés en contexte publicitaire.</li>
<li><strong>Personnes réelles</strong> : ni visage, ni voix, ni nom d'une personne réelle générés sans son accord écrit ; autorisation de droit à l'image pour toute photo.</li>
<li><strong>Droit d'auteur</strong> : pas de « style exact » d'un artiste ni de marque d'autrui ; vérification de similarité ; musiques sous licence.</li>
<li><strong>Loyauté</strong> : aucun faux avis, faux témoignage ou fausse promesse ; publicité identifiée.</li>
<li><strong>Inclusion</strong> : relecture des biais (genre, âge, origine, handicap) avant publication.</li>
<li><strong>Décisions</strong> : aucune décision concernant une personne (prix, refus, recrutement) laissée à l'IA seule.</li>
<li><strong>Sobriété</strong> : prompts préparés, nombre de générations limité, réutilisation des contenus existants.</li>
<li><strong>Veille et révision</strong> : charte relue chaque année et à chaque nouvel outil ; incident ou doute signalé à Karim.</li>
</ol>
<h3>Check-list de conformité d'un projet</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Bloc</th><th>Questions</th></tr>
<tr><td>Données</td><td>Quelles données ? Strictement nécessaires ? Données sensibles ou mineurs ?</td></tr>
<tr><td>Base légale et information</td><td>Base légale choisie et notée ? Mention d'information rédigée ? Consentement libre, spécifique, prouvable, case non pré-cochée ?</td></tr>
<tr><td>Prospection et cookies</td><td>B2C ou B2B ? Désinscription dans chaque message ? Bandeau avec « Tout refuser » ?</td></tr>
<tr><td>Durée, sécurité, droits</td><td>Durée fixée ? Accès limités, double authentification ? Procédure de réponse aux demandes ?</td></tr>
<tr><td>Prestataires et transferts</td><td>Accord de traitement signé ? Pays de traitement ? Adéquation, DPF ou clauses contractuelles types ?</td></tr>
<tr><td>Outils d'IA</td><td>Données saisies conformes à la règle des trois feux ? Niveau de risque AI Act ? Haut risque exclu ?</td></tr>
<tr><td>Transparence</td><td>Chatbot annoncé ? Hypertrucage ou image réaliste signalés ? Marquages conservés ?</td></tr>
<tr><td>Droits des tiers</td><td>Droit d'auteur, marques, musique ? Autorisations de droit à l'image ?</td></tr>
<tr><td>Consommation et influence</td><td>Allégations vérifiées ? Avis authentiques ? « Publicité », « Image retouchée », « Image virtuelle » ? Contrat d'influence ?</td></tr>
<tr><td>Traçabilité</td><td>Registre mis à jour ? Preuves archivées ? Charte respectée ? Cadre hors UE vérifié si diffusion à l'étranger ?</td></tr>
</table>`,
  },
  {
    title: "3.10 – Quiz corrigé du chapitre",
    content: `<p>Dix questions, une seule bonne réponse par question. Répondez sans regarder le cours, puis comparez avec la correction.</p>
<h4>Question 1</h4>
<p>L'adresse sophie.martin@imprimerie-verte.fr est :</p>
<p>A. une donnée d'entreprise, hors RGPD<br>B. une donnée personnelle<br>C. une donnée sensible<br>D. une donnée publique librement réutilisable</p>
<h4>Question 2</h4>
<p>Quelle case rend le consentement à une newsletter non valable ?</p>
<p>A. Une case non cochée à cocher<br>B. Une case pré-cochée<br>C. Une case distincte des conditions générales<br>D. Une case accompagnée d'une mention d'information</p>
<h4>Question 3</h4>
<p>Karim veut proposer son abonnement d'entretien de flotte au responsable des services généraux d'une entreprise voisine, par courriel. Quelle règle ?</p>
<p>A. Consentement préalable obligatoire<br>B. Interdit sans achat de fichier<br>C. Possible sans consentement préalable si l'offre est en rapport avec sa fonction, avec information et droit d'opposition dans chaque message<br>D. Possible sans aucune condition</p>
<h4>Question 4</h4>
<p>Selon la CNIL, un bandeau cookies conforme doit :</p>
<p>A. proposer de refuser aussi facilement que d'accepter<br>B. considérer la poursuite de la navigation comme un accord<br>C. ne proposer qu'un bouton « OK »<br>D. être affiché seulement si l'internaute le demande</p>
<h4>Question 5</h4>
<p>Dans quel délai répond-on en principe à une demande d'accès ?</p>
<p>A. 72 heures<br>B. Un mois, prolongeable de deux mois si la demande est complexe<br>C. Six mois<br>D. Aucun délai</p>
<h4>Question 6</h4>
<p>Une entreprise américaine qui traite vos données peut-elle les recevoir sur la base du Data Privacy Framework ?</p>
<p>A. Oui, toute entreprise américaine<br>B. Oui, si elle est certifiée dans le cadre du DPF ; sinon il faut d'autres garanties, comme les clauses contractuelles types<br>C. Non, les transferts vers les États-Unis sont interdits<br>D. Oui, si elle a un site en français</p>
<h4>Question 7</h4>
<p>Quel prompt respecte la règle des trois feux ?</p>
<p>A. Coller l'export clients pour personnaliser 80 e-mails<br>B. Coller les CV reçus pour rédiger un post de recrutement<br>C. Demander un modèle d'e-mail de rappel d'entretien en trois variantes, sans aucune donnée client<br>D. Coller les tarifs négociés avec un client B2B</p>
<h4>Question 8</h4>
<p>Depuis quand s'appliquent les obligations de transparence de l'article 50 de l'AI Act ?</p>
<p>A. 1er août 2024<br>B. 2 février 2025<br>C. 2 août 2026<br>D. 2 août 2027</p>
<h4>Question 9</h4>
<p>Pour une publicité d'influence montrant un visage entièrement généré par IA, la loi du 9 juin 2023 impose la mention :</p>
<p>A. « Image retouchée »<br>B. « Image virtuelle »<br>C. « Sponsorisé par l'IA »<br>D. aucune mention</p>
<h4>Question 10</h4>
<p>Karim pense publier trois avis cinq étoiles rédigés par l'IA et signés de prénoms inventés. C'est :</p>
<p>A. autorisé s'ils reflètent l'avis général des clients<br>B. autorisé avec la mention « généré par IA »<br>C. une pratique commerciale trompeuse en toutes circonstances (faux avis)<br>D. un simple problème de droit d'auteur</p>
<h3>Correction</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Question</th><th>Réponse</th><th>Explication</th></tr>
<tr><td>1</td><td>B</td><td>Elle identifie une personne physique, même dans un cadre professionnel : RGPD applicable. Les données sur la société elle-même ne sont pas personnelles.</td></tr>
<tr><td>2</td><td>B</td><td>Le consentement suppose un acte positif clair (article 4 point 11 et article 7 du RGPD). Une case pré-cochée ne le prouve pas.</td></tr>
<tr><td>3</td><td>C</td><td>En B2B, l'article L.34-5 du CPCE et la doctrine de la CNIL admettent la prospection en rapport avec la profession, avec information et droit d'opposition.</td></tr>
<tr><td>4</td><td>A</td><td>Lignes directrices et recommandation de la CNIL du 17 septembre 2020 : refuser aussi simple qu'accepter ; la poursuite de la navigation ne vaut pas accord.</td></tr>
<tr><td>5</td><td>B</td><td>Article 12 du RGPD. Le délai de 72 heures concerne la notification d'une violation de données à la CNIL.</td></tr>
<tr><td>6</td><td>B</td><td>La décision d'adéquation du 10 juillet 2023 ne couvre que les entreprises certifiées. Sinon, clauses contractuelles types et évaluation du transfert.</td></tr>
<tr><td>7</td><td>C</td><td>Fichiers clients, CV et tarifs négociés sont des données personnelles ou confidentielles (feu rouge). Un modèle générique se personnalise ensuite dans l'outil d'e-mailing.</td></tr>
<tr><td>8</td><td>C</td><td>Entrée en vigueur le 1er août 2024, interdictions et maîtrise de l'IA le 2 février 2025, modèles à usage général le 2 août 2025, application générale dont l'article 50 le 2 août 2026.</td></tr>
<tr><td>9</td><td>B</td><td>« Image virtuelle » pour les visages ou silhouettes produits par l'IA ; « Image retouchée » pour les images modifiées par retouche.</td></tr>
<tr><td>10</td><td>C</td><td>Publier de faux avis figure parmi les pratiques réputées trompeuses en toutes circonstances (Code de la consommation, depuis la transposition de la directive Omnibus). Une mention ne régularise pas un faux.</td></tr>
</table>
<p><strong>Barème indicatif</strong> : 9 ou 10 bonnes réponses, acquis ; 7 ou 8, à consolider ; 6 ou moins, reprendre le chapitre avant le Module 4.</p>`,
  },
  {
    title: "3.11 – Cas pratique corrigé et grille d'auto-évaluation",
    content: `<h3>Énoncé</h3>
<p><em>Entreprise et personnes fictives.</em> Karim BENALI présente à la formatrice son plan de lancement de l'abonnement « entretien annuel » de Vélos Brindille :</p>
<ol>
<li>Il a récupéré sur LinkedIn, avec une extension de navigateur, 300 profils de dirigeants de Montreuil et compte leur envoyer un courriel.</li>
<li>Il a collé dans un assistant d'IA grand public le fichier de ses 120 clients (noms, e-mails, téléphones, historiques de réparations) pour obtenir une segmentation.</li>
<li>Son formulaire « Recevez notre guide d'entretien » demande nom, prénom, e-mail, téléphone et date de naissance, avec une case pré-cochée « J'accepte les offres de Vélos Brindille et de ses partenaires ».</li>
<li>Le chatbot Instagram répond comme s'il était Karim.</li>
<li>Une vidéo promotionnelle fait parler, avec une voix et un visage générés, un sosie réaliste d'un cycliste célèbre.</li>
<li>Il prévoit cinq avis Google rédigés par l'IA pour « lancer la dynamique ».</li>
<li>La créatrice de contenus partenaire publiera une story sans mention, avec un visage retouché par IA.</li>
<li>L'outil d'e-mailing choisi est hébergé aux États-Unis ; Karim n'a rien vérifié.</li>
</ol>
<h3>Consignes</h3>
<p>Pour chaque point : identifiez le ou les textes concernés, expliquez le problème et proposez une mesure conforme. Puis listez trois documents à produire pour démontrer la conformité.</p>
<h3>Corrigé détaillé</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Point</th><th>Textes</th><th>Problème</th><th>Mesure conforme</th></tr>
<tr><td>1</td><td>RGPD (art. 5, 6, 14), conditions de LinkedIn</td><td>Moissonnage de données sans information ni attente raisonnable des personnes</td><td>Abandonner le fichier ; prospecter par contenus, messages individuels et contacts consentis, ou fichier B2B dont l'origine est garantie ; informer dès le premier envoi, désinscription</td></tr>
<tr><td>2</td><td>RGPD (art. 5, 28, 44 et s.), secret des affaires</td><td>Données clients transmises à un outil non encadré, finalité non annoncée, transfert possible</td><td>Supprimer l'historique, signaler l'incident dans le registre interne et évaluer le risque ; segmenter dans le logiciel d'atelier ; demander à l'IA des critères de segmentation génériques</td></tr>
<tr><td>3</td><td>RGPD (art. 4, 5, 7), CPCE L.34-5</td><td>Minimisation non respectée ; consentement non valable et non spécifique</td><td>Prénom et e-mail ; case newsletter non cochée et distincte ; pas d'offres de partenaires ; mention d'information</td></tr>
<tr><td>4</td><td>AI Act art. 50, Code de la consommation</td><td>L'utilisateur ignore qu'il échange avec une IA</td><td>Message d'accueil annonçant l'assistant virtuel et le moyen de joindre l'équipe</td></tr>
<tr><td>5</td><td>Article 9 du Code civil, Code pénal art. 226-8, AI Act art. 50, CPI et marques</td><td>Hypertrucage d'une personne réelle sans accord, risque de tromperie</td><td>Abandonner ; vidéo avec Karim lui-même ou avatar générique signalé « Vidéo générée par IA »</td></tr>
<tr><td>6</td><td>Code de la consommation (faux avis)</td><td>Pratique trompeuse en toutes circonstances</td><td>Inviter tous les clients réels à laisser un avis, sans condition de note</td></tr>
<tr><td>7</td><td>Loi du 9 juin 2023, LCEN art. 20</td><td>Publicité non identifiée ; retouche non signalée</td><td>Contrat écrit ; mention « Collaboration commerciale » et « Image retouchée » (ou « Image virtuelle » si visage généré)</td></tr>
<tr><td>8</td><td>RGPD (art. 28, 44 à 46)</td><td>Transfert hors UE non vérifié</td><td>Vérifier certification DPF ou clauses contractuelles types, accepter l'accord de traitement, l'indiquer dans la politique de confidentialité ; ou outil hébergé dans l'UE</td></tr>
</table>
<p><strong>Documents attendus</strong> : registre des traitements à jour ; politique de confidentialité et mentions d'information ; charte d'usage de l'IA ; modèles d'autorisation de droit à l'image ; contrat d'influence ; preuves de consentement.</p>
<h3>Barème (sur 20 points)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Points</th></tr>
<tr><td>Points 1 à 3 : RGPD, prospection et données dans l'IA correctement analysés</td><td>6</td></tr>
<tr><td>Points 4 et 5 : transparence AI Act, hypertrucage et droit à l'image</td><td>4</td></tr>
<tr><td>Points 6 et 7 : faux avis, influence commerciale et identification de la publicité</td><td>4</td></tr>
<tr><td>Point 8 : sous-traitance et transfert hors UE</td><td>2</td></tr>
<tr><td>Mesures conformes réalistes et documents de preuve listés</td><td>4</td></tr>
<tr><td><strong>Total</strong></td><td><strong>20</strong></td></tr>
</table>
<p><strong>Lecture</strong> : 16 et plus, C3 acquise pour ce cas ; 12 à 15, à consolider ; moins de 12, reprendre les sections 3.2 à 3.8. Maintenir les faux avis ou l'hypertrucage rend le cas non acquis quel que soit le total.</p>
<h3>Grille d'auto-évaluation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Acquis</th><th>À consolider</th><th>Non acquis</th></tr>
<tr><td>Je reconnais une donnée personnelle et une donnée sensible</td><td></td><td></td><td></td></tr>
<tr><td>J'applique les principes du RGPD et choisis une base légale</td><td></td><td></td><td></td></tr>
<tr><td>Je recueille un consentement valable et respecte les règles de prospection et de cookies</td><td></td><td></td><td></td></tr>
<tr><td>Je tiens un registre et sais répondre aux demandes de droits</td><td></td><td></td><td></td></tr>
<tr><td>Je vérifie les sous-traitants et les transferts hors UE</td><td></td><td></td><td></td></tr>
<tr><td>Je sais ce que je peux saisir dans un outil d'IA</td><td></td><td></td><td></td></tr>
<tr><td>Je situe mes usages dans l'AI Act et applique l'article 50</td><td></td><td></td><td></td></tr>
<tr><td>Je respecte le droit d'auteur et le droit à l'image</td><td></td><td></td><td></td></tr>
<tr><td>J'applique les règles sur la publicité, les avis et l'influence</td><td></td><td></td><td></td></tr>
<tr><td>Je cite le cadre international et utilise ma charte et ma check-list</td><td></td><td></td><td></td></tr>
</table>`,
  },
];
