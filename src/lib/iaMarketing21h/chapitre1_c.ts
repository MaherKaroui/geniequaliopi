import type { CourseChapter } from "../courseContent";

/** Support RS7439 IA & marketing de contenus – 21 h : sections 1.8 à 1.11. */
export const SECTIONS_1_C: CourseChapter["sections"] = [
  {
    title: "1.8 – Positionnement et proposition de valeur",
    content: `<h3>Se positionner, c'est choisir</h3>
<p>Le <strong>positionnement</strong> est la place que vous voulez occuper dans l'esprit de vos clients, par rapport à vos concurrents. Il répond en une phrase à la question : « Pour qui suis-je la meilleure option, et pourquoi ? ». Un bon positionnement accepte de ne pas plaire à tout le monde. Il découle directement du diagnostic : les forces du SWOT, les manques repérés chez les concurrents et les besoins des personas.</p>
<p>Formule pratique : <strong>« Pour [cible], qui [besoin], [entreprise] est [catégorie] qui [bénéfice principal], contrairement à [alternative], grâce à [preuve]. »</strong></p>
<p>Positionnement de Vélos Brindille pour les particuliers : <em>« Pour les Montreuillois qui se déplacent à vélo au quotidien, Vélos Brindille est l'atelier de quartier qui remet votre vélo en état rapidement et vous explique ce qui a été fait, contrairement aux grandes enseignes, grâce à une équipe qui prend le temps du conseil et à un stock de pièces et de vélos d'occasion révisés. »</em></p>
<h3>La proposition de valeur</h3>
<p>La <strong>proposition de valeur</strong> traduit le positionnement en promesse concrète pour le client. Elle articule trois éléments :</p>
<ul>
<li>les <strong>tâches</strong> que le client cherche à accomplir (aller au travail sans panne) ;</li>
<li>les <strong>difficultés</strong> qu'il veut éviter (immobilisation, réparations inutiles, démarches compliquées) ;</li>
<li>les <strong>gains</strong> qu'il espère (sérénité, économies, conseils).</li>
</ul>
<p>Pour l'offre B2B, Karim formule : <em>« Un entretien annuel des vélos de vos salariés, sur place ou à l'atelier, avec un interlocuteur unique et une facture unique : vos salariés roulent en sécurité, vous n'avez rien à organiser. »</em></p>
<h3>L'IA pour tester son positionnement</h3>
<p><em>« Voici mon positionnement et mes deux personas. Joue le rôle de Thomas, responsable des services généraux. Donne-moi les cinq objections qu'il pourrait formuler en lisant cette proposition, puis propose pour chacune un élément de preuve que je pourrais apporter. Ne propose que des preuves que je peux réellement fournir à partir des informations données. »</em></p>
<p><strong>Commentaire</strong> : faire jouer un rôle à l'IA aide à anticiper les résistances. Les objections obtenues (« Et si un vélo tombe en panne entre deux passages ? », « Quel budget annuel ? ») deviennent autant de sujets de contenus et de questions à traiter dans la page de l'offre. Les réponses, en revanche, relèvent de vos décisions commerciales.</p>
<h3>Les erreurs fréquentes de positionnement</h3>
<ul>
<li><strong>Le positionnement « fourre-tout »</strong> : « qualité, prix bas, rapidité et conseil pour tous ». Personne ne s'y reconnaît, et aucun concurrent n'est écarté.</li>
<li><strong>La promesse invérifiable</strong> : « le meilleur atelier de Paris-Est ». Elle n'est appuyée sur aucune preuve et peut constituer une allégation trompeuse.</li>
<li><strong>Le copier-coller d'un concurrent</strong> : reprendre la phrase d'accroche d'un autre atelier efface ce qui vous distingue.</li>
<li><strong>Le positionnement rédigé par l'IA sans diagnostic</strong> : la phrase est élégante mais générique ; elle pourrait s'appliquer à n'importe quel atelier de France.</li>
</ul>
<p>Pour éviter ces pièges, demandez à l'IA plusieurs variantes, puis vérifiez chacune avec trois questions : la cible est-elle précise ? Le bénéfice correspond-il à un besoin réel du persona ? La preuve est-elle vérifiable aujourd'hui ? Testez enfin la phrase retenue auprès de deux ou trois clients : s'ils la reformulent spontanément avec leurs mots, elle est comprise.</p>`,
  },
  {
    title: "1.9 – Objectifs SMART, choix des canaux et ligne éditoriale",
    content: `<h3>Des objectifs SMART</h3>
<p>Un objectif <strong>SMART</strong> est Spécifique, Mesurable, Atteignable, Réaliste et Temporellement défini. On distingue trois familles d'objectifs, liées au parcours client : la <strong>notoriété</strong> (se faire connaître), l'<strong>engagement</strong> (créer des échanges) et la <strong>conversion</strong> (obtenir des contacts, des réservations, des ventes).</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Objectif flou</th><th>Objectif SMART de Karim</th><th>Famille</th></tr>
<tr><td>« Être plus visible »</td><td>Passer de 3 à 8 publications par mois sur Instagram dès février, et maintenir ce rythme jusqu'à fin juin</td><td>Notoriété (moyen)</td></tr>
<tr><td>« Plus de réservations »</td><td>Atteindre 30 réservations d'entretien en ligne par mois d'ici fin avril, contre 0 aujourd'hui (réservation non encore ouverte)</td><td>Conversion</td></tr>
<tr><td>« Trouver des entreprises »</td><td>Signer 3 abonnements « entretien annuel » avec des entreprises de Montreuil d'ici le 30 septembre</td><td>Conversion</td></tr>
<tr><td>« Mieux gérer les avis »</td><td>Répondre à 100 % des nouveaux avis sous 72 heures à partir du mois prochain</td><td>Engagement</td></tr>
</table>
<p>Les valeurs cibles partent de <strong>votre</strong> point de départ, relevé lors de l'audit. Une IA peut vous aider à reformuler un objectif en SMART ; elle ne peut pas savoir ce qui est atteignable pour votre entreprise. Méfiez-vous des « taux moyens » qu'elle avancerait sans source.</p>
<h3>Choisir ses canaux</h3>
<p>Partez du persona, pas de vos préférences. Trois questions : où mon persona passe-t-il du temps et dans quel état d'esprit ? Mon offre est-elle B2C ou B2B ? Quels formats puis-je produire régulièrement avec le temps dont je dispose ?</p>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Canal</th><th>Repères généraux</th><th>Rôle chez Vélos Brindille</th></tr>
<tr><td>Fiche d'établissement</td><td>Recherche locale, intention d'achat immédiate</td><td>Prioritaire : réservation, photos, réponses aux avis</td></tr>
<tr><td>Instagram</td><td>Visuel, vidéos courtes, inspiration, communauté locale</td><td>Canal principal B2C (Léa) : conseils d'entretien, coulisses, vélos d'occasion</td></tr>
<tr><td>LinkedIn</td><td>Échanges professionnels, B2B, profil du dirigeant</td><td>Canal principal B2B (Thomas) : offre entreprises, publications depuis le profil de Karim</td></tr>
<tr><td>Facebook</td><td>Groupes locaux, public plus large</td><td>Secondaire : mise à jour des informations, relais dans les groupes de quartier</td></tr>
<tr><td>Site et newsletter</td><td>Médias possédés, indépendants des algorithmes</td><td>Pages par prestation, page entreprises ; newsletter saisonnière plus tard</td></tr>
</table>
<p>Ces repères sont généraux : vérifiez-les en observant où publient vos concurrents et en demandant à vos clients comment ils vous ont trouvé. <strong>Mieux vaut un ou deux canaux bien animés que cinq délaissés.</strong> Justification de Karim : <em>« Je concentre mes efforts sur Instagram pour les particuliers, parce que Léa y passe ses soirées et que mes réparations sont visuelles, et sur LinkedIn pour les entreprises, parce que Thomas y cherche des prestataires et qu'aucun atelier concurrent n'y est actif. Facebook reste un relais. »</em></p>
<h3>Définir une ligne éditoriale</h3>
<p>La <strong>ligne éditoriale</strong> fixe ce dont vous parlez, comment et pourquoi. Elle garantit la cohérence de vos contenus, même quand une IA vous aide à les rédiger. Elle comprend :</p>
<ul>
<li><strong>la mission</strong> des contenus : « aider les cyclistes de Montreuil à rouler plus sereinement » ;</li>
<li><strong>les piliers de contenus</strong>, trois à cinq grands thèmes : (1) conseils d'entretien, (2) coulisses de l'atelier, (3) vélos d'occasion révisés, (4) vélo et entreprise, (5) vie du quartier à vélo ;</li>
<li><strong>le ton</strong> : chaleureux, pédagogique, sans jargon, tutoiement sur Instagram, vouvoiement sur LinkedIn ;</li>
<li><strong>les formats</strong> par canal : vidéos courtes et carrousels sur Instagram, textes et retours d'expérience sur LinkedIn ;</li>
<li><strong>les règles</strong> : photos réelles de l'atelier, pas de dénigrement, mention des contenus générés par l'IA lorsque c'est requis (chapitre 3), relecture humaine de tout texte.</li>
</ul>
<p>Rédigez votre ligne éditoriale dans un document d'une page. Vous pourrez le fournir en contexte à votre assistant d'IA à chaque demande de contenu : c'est le meilleur moyen d'obtenir des propositions fidèles à votre identité. Le chapitre 4 transformera ces piliers en calendrier éditorial.</p>
<p><strong>Prompt commenté – générer des idées par pilier</strong> : <em>« Voici ma ligne éditoriale [coller le document] et mes deux personas. Pour chacun de mes cinq piliers, propose quatre idées de publications, en précisant pour chacune le persona visé, l'étape du parcours client concernée et le format adapté (vidéo courte, carrousel, texte LinkedIn). Respecte le ton défini. N'invente ni témoignage, ni chiffre, ni partenariat. »</em> <strong>Commentaire</strong> : relier chaque idée à un persona et à une étape du parcours évite de ne produire que des contenus de découverte. L'interdiction d'inventer des témoignages protège contre une pratique trompeuse : un témoignage doit toujours venir d'un vrai client, avec son accord.</p>
<h3>La fiche diagnostic : votre production du module</h3>
<p>En fin de module, rassemblez sur une à deux pages : l'outil d'IA choisi et sa justification, vos personas, votre parcours client, votre tableau de concurrents, votre SWOT, votre positionnement, vos objectifs SMART, vos canaux justifiés et votre ligne éditoriale. Cette fiche correspond aux attendus de la compétence C1 et servira de fil conducteur jusqu'au chapitre 6.</p>`,
  },
  {
    title: "1.10 – Quiz corrigé du chapitre",
    content: `<h3>Questions</h3>
<ol>
<li>Une IA vous indique le nombre exact d'ateliers vélo à Montreuil, sans source. Que faites-vous ?</li>
<li>Un persona peut-il être construit uniquement à partir de l'intuition du dirigeant ?</li>
<li>Citez les trois cercles de l'environnement digital vus dans ce chapitre.</li>
<li>« Le vélo se développe en ville » : force ou opportunité ?</li>
<li>Quelle est la différence entre un concurrent direct et un concurrent indirect ?</li>
<li>Que signifient les initiales A-I-L-F-R-E-D ?</li>
<li>Pouvez-vous demander à une IA de rédiger des avis positifs pour votre fiche ?</li>
<li>« Avoir plus d'abonnés » est-il un objectif SMART ?</li>
<li>Pourquoi le parcours client B2B demande-t-il des contenus spécifiques ?</li>
<li>Pourquoi est-il recommandé de concentrer ses efforts sur un ou deux canaux ?</li>
</ol>
<h3>Corrigé</h3>
<ol>
<li><strong>Vérifier avant d'utiliser.</strong> Le chiffre peut être une hallucination. On demande la source, on l'ouvre, on la croise avec une source primaire (cartes en ligne, annuaires, données publiques) et on date l'information. Sans confirmation, on ne l'utilise pas.</li>
<li><strong>Non.</strong> Le prénom est fictif, mais les caractéristiques doivent reposer sur des données réelles : échanges clients, avis, statistiques, entretiens. Sinon le persona reproduit des idées reçues.</li>
<li><strong>Médias possédés</strong> (site, fiche, newsletter), <strong>médias partagés</strong> (réseaux sociaux) et <strong>médias gagnés</strong> (avis, mentions, partages). Les médias payés constituent un quatrième cercle.</li>
<li><strong>Opportunité.</strong> C'est un facteur externe, qui existe indépendamment de l'entreprise. Les forces sont internes.</li>
<li>Le concurrent <strong>direct</strong> propose la même offre à la même clientèle (un autre atelier du quartier) ; le concurrent <strong>indirect</strong> répond au même besoin par une autre solution (réparateur mobile, atelier d'une grande enseigne).</li>
<li><strong>Audience, Intention claire, Limites définies, Format attendu, Ressources ou contexte, Exemples souhaités, Données exploitables.</strong></li>
<li><strong>Non.</strong> Les faux avis constituent une pratique commerciale trompeuse interdite par le Code de la consommation, qu'ils soient rédigés par vous, achetés ou générés par une IA. Vous pouvez en revanche solliciter de vrais clients, sans orienter leur avis.</li>
<li><strong>Non.</strong> Il n'est ni chiffré, ni daté, ni relié à un point de départ. Version SMART : « Passer de 420 à 600 abonnés Instagram d'ici le 30 juin, en publiant deux fois par semaine. » Encore faut-il que l'abonné serve un objectif d'affaires.</li>
<li>Parce que la décision implique <strong>plusieurs personnes</strong> et des étapes supplémentaires (devis, validation par la direction, conditions). Les contenus doivent aider l'interlocuteur à argumenter en interne : offre expliquée simplement, déroulé du service, preuves.</li>
<li>Parce qu'une TPE a peu de temps : un ou deux canaux bien animés, choisis à partir des personas, produisent davantage de résultats que plusieurs comptes irréguliers. La régularité compte aussi pour les algorithmes.</li>
</ol>
<p><strong>Lecture du résultat</strong> : 8 bonnes réponses ou plus, notions acquises ; de 5 à 7, relisez les sections concernées ; moins de 5, reprenez le chapitre avec le formateur.</p>`,
  },
  {
    title: "1.11 – Cas pratique corrigé : le diagnostic de Vélos Brindille",
    content: `<h3>Consigne</h3>
<p>Karim BENALI vous confie le diagnostic de Vélos Brindille avant le lancement de l'abonnement « entretien annuel ». Vous disposez des informations des sections 1.3 à 1.7. Il vous demande :</p>
<ol>
<li>de justifier en trois phrases le choix d'un outil d'IA pour ce diagnostic ;</li>
<li>de rédiger le prompt A-I-L-F-R-E-D qui permettra de synthétiser son tableau de concurrents ;</li>
<li>de repérer, dans la réponse suivante de l'IA, ce qui doit être vérifié : <em>« Vos trois principaux concurrents sont Cycles Avron, Atelier du Parc et VéloMax. Le marché de l'entretien de vélos d'entreprise croît de 25 % par an. Vos clients sont majoritairement des hommes de 25 à 35 ans. »</em> ;</li>
<li>de proposer deux actions correctives issues de l'audit de présence, par ordre de priorité ;</li>
<li>de formuler le positionnement de l'offre B2B ;</li>
<li>de fixer deux objectifs SMART, dont un pour l'offre B2B ;</li>
<li>de choisir et de justifier le canal principal de l'offre B2B ;</li>
<li>de proposer trois piliers de contenus pour cette offre.</li>
</ol>
<h3>Corrigé détaillé</h3>
<h4>1. Choix de l'IA</h4>
<p>« J'utilise un assistant conversationnel qui peut rechercher en ligne et afficher ses sources, afin de vérifier chaque information. J'ai désactivé la réutilisation de mes échanges et je n'y saisis que des données anonymisées. Je m'en sers pour structurer et synthétiser mes propres relevés, ce qui me fait gagner du temps sans lui confier la production des faits. »</p>
<h4>2. Prompt de synthèse</h4>
<p>« Tu es consultant en marketing pour les commerces de proximité (rôle). Audience : le gérant d'un atelier vélo, non spécialiste. Intention : repérer des angles de différenciation pour une offre d'entretien destinée aux entreprises. Contexte : atelier à Montreuil, deux salariés, réparation rapide et pédagogique. Données : le tableau ci-dessous, relevé le [date]. Format : trois angles maximum, chacun justifié par une ligne précise du tableau. Limites : ne t'appuie que sur le tableau, n'invente aucun concurrent ni chiffre. Exemple : "Angle : proximité – justification : seul le réparateur mobile propose une offre entreprises, avec déplacement facturé." »</p>
<h4>3. Points à vérifier</h4>
<ul>
<li><strong>Les noms des concurrents</strong> : ils peuvent être inventés ; vérification sur les cartes en ligne, les annuaires et les réseaux.</li>
<li><strong>Le taux de croissance de 25 %</strong> : aucune source ; à rechercher dans des publications de fédérations professionnelles ou d'organismes publics, sinon à supprimer.</li>
<li><strong>Le profil des clients</strong> : affirmation non appuyée sur les données de Karim, potentiellement stéréotypée ; à confronter aux statistiques des comptes et aux échanges clients.</li>
</ul>
<h4>4. Actions correctives prioritaires</h4>
<p>(1) Mettre à jour la fiche d'établissement (horaires, numéro cohérent partout, photos récentes, lien de réservation) : c'est le point de contact le plus proche de la décision. (2) Répondre à tous les avis, en commençant par ceux qui évoquent l'attente au printemps, en annonçant la réservation en ligne. Compléter ensuite la page LinkedIn, indispensable pour l'offre B2B.</p>
<h4>5. Positionnement B2B</h4>
<p>« Pour les entreprises de Montreuil qui veulent encourager les trajets à vélo de leurs salariés, Vélos Brindille est l'atelier de proximité qui assure l'entretien annuel de leurs vélos avec un interlocuteur et une facture uniques, contrairement aux prestataires éloignés, grâce à un atelier équipé à quelques minutes et à une équipe reconnue pour sa rapidité. »</p>
<h4>6. Objectifs SMART</h4>
<ul>
<li>B2B : signer 3 abonnements « entretien annuel » avec des entreprises de Montreuil d'ici le 30 septembre.</li>
<li>B2C : atteindre 30 réservations d'entretien en ligne par mois d'ici fin avril, à partir de l'ouverture de la réservation.</li>
</ul>
<h4>7. Canal principal B2B</h4>
<p>LinkedIn, depuis le profil de Karim et la page de l'atelier : le persona Thomas l'utilise en semaine pour des sujets professionnels, aucun atelier concurrent direct n'y est actif, et les contenus d'expertise y sont adaptés à un parcours de décision long. Le courriel et la page « entreprises » du site prennent le relais pour l'envoi du devis.</p>
<h4>8. Piliers de contenus B2B</h4>
<p>(1) Pourquoi et comment encourager le vélo au travail (conseils, sources publiques citées) ; (2) le déroulé concret d'une journée d'entretien sur site (coulisses, photos réelles) ; (3) réponses aux objections fréquentes (pannes entre deux passages, organisation, facturation).</p>
<h3>Barème (sur 20 points)</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Points</th></tr>
<tr><td>Choix de l'IA justifié (tâche, sources, données)</td><td>2</td></tr>
<tr><td>Prompt complet selon A-I-L-F-R-E-D, limites anti-hallucination</td><td>4</td></tr>
<tr><td>Trois points à vérifier repérés, méthode de vérification indiquée</td><td>3</td></tr>
<tr><td>Actions correctives pertinentes et hiérarchisées</td><td>2</td></tr>
<tr><td>Positionnement B2B complet (cible, bénéfice, alternative, preuve)</td><td>3</td></tr>
<tr><td>Deux objectifs réellement SMART</td><td>2</td></tr>
<tr><td>Canal B2B justifié par le persona et la concurrence</td><td>2</td></tr>
<tr><td>Piliers cohérents avec le positionnement</td><td>2</td></tr>
<tr><td><strong>Total</strong></td><td><strong>20</strong></td></tr>
</table>
<p>16 points et plus : compétence C1 maîtrisée sur ce cas ; de 12 à 15 : à consolider ; moins de 12 : reprendre les sections 1.5 à 1.9. Utiliser sans vérification un chiffre ou un nom fourni par l'IA rend le cas non acquis, quel que soit le total.</p>
<h3>Grille d'auto-évaluation</h3>
<table border="1" cellpadding="6" style="width:100%;border-collapse:collapse">
<tr><th>Critère</th><th>Acquis</th><th>À consolider</th><th>Non acquis</th></tr>
<tr><td>Je sais décrire mon environnement digital (médias possédés, partagés, gagnés)</td><td></td><td></td><td></td></tr>
<tr><td>Je sais choisir un outil d'IA et justifier ce choix</td><td></td><td></td><td></td></tr>
<tr><td>Je sais rédiger un prompt structuré selon A-I-L-F-R-E-D</td><td></td><td></td><td></td></tr>
<tr><td>Je sais construire un persona sur des données réelles, sans stéréotype</td><td></td><td></td><td></td></tr>
<tr><td>Je sais cartographier le parcours client et repérer les points de friction</td><td></td><td></td><td></td></tr>
<tr><td>Je sais mener une analyse concurrentielle et vérifier les sources</td><td></td><td></td><td></td></tr>
<tr><td>Je sais auditer ma présence en ligne (référencement local, réseaux, avis)</td><td></td><td></td><td></td></tr>
<tr><td>Je sais établir une matrice SWOT et en tirer des actions</td><td></td><td></td><td></td></tr>
<tr><td>Je sais formuler un positionnement et une proposition de valeur</td><td></td><td></td><td></td></tr>
<tr><td>Je sais fixer des objectifs SMART, choisir mes canaux et définir une ligne éditoriale</td><td></td><td></td><td></td></tr>
</table>`,
  },
];
