/**
 * Product Builder No-Code (RNCP41480) : évaluation de synthèse de chaque bloc (mise en situation
 * professionnelle du référentiel : Temps 1 dossier / produit, Temps 2 soutenance de 15 minutes)
 * et synthèse du titre complet, par stagiaire.
 *
 * Copies propres à chaque stagiaire : projet fil rouge (commanditaire, personas, stack) attribué
 * selon son rang dans la session (deux stagiaires d'une session n'ont jamais le même projet),
 * niveau, notes, observations et questions du jury tirés de façon déterministe (nom, prénom, rang,
 * bloc) : une ré-exportation redonne le même document. Évaluation non encore passée (date à venir
 * ou inconnue) : grille vierge nominative, aucune note ni observation.
 * Évaluation organisée par l'organisme de formation, préparatoire à la certification : la décision
 * de certification relève du jury de CONSULTING SCHOOL, jamais de ce document.
 */
import type { FormationInfo, OrganismeInfo, StagiaireInfo } from "@/types/qualiopi";
import { buildDocument, tableHTML, getStagiaireDateDebut, getStagiaireDateFin } from "@/lib/docBuilder";
import { PBNC_BLOCS, PBNC_SOUTENANCE, type PbncBloc } from "@/lib/pbncReferentiel";

const norm = (v: string) => v.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const esc = (v: unknown) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Parcours Product Builder No-Code : 0 = titre complet, 1 à 4 = bloc seul ; null hors RNCP41480. */
export function pbncParcours(f: Pick<FormationInfo, "intitule" | "codeRNCP">): number | null {
  const t = norm(f.intitule || "");
  if (!/product builder no.?code|rncp\s*41480/.test(t) && !/41480/.test(f.codeRNCP || "")) return null;
  const bloc = t.match(/bloc\s*([1-4])\b/)?.[1] || t.match(/41480\s*bc0?([1-4])\b/)?.[1];
  return bloc ? Number(bloc) : 0;
}

/** Blocs évalués dans le parcours (les 4 pour le titre complet). */
export function pbncBlocsParcours(f: Pick<FormationInfo, "intitule" | "codeRNCP">): number[] {
  const p = pbncParcours(f);
  return p === null ? [] : p === 0 ? [1, 2, 3, 4] : [p];
}

// ───────────────────────── tirages déterministes ─────────────────────────

function hash(graine: string): number {
  let a = 2166136261;
  for (const ch of graine) a = Math.imul(a ^ ch.charCodeAt(0), 16777619);
  return a >>> 0;
}
export function alea(graine: string): () => number {
  let a = hash(graine);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let x = Math.imul(a ^ (a >>> 15), 1 | a);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}
function tirer<T>(liste: T[], n: number, r: () => number): T[] {
  const out = [...liste];
  for (let k = out.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [out[k], out[j]] = [out[j], out[k]]; }
  return out.slice(0, n);
}

// ───────────────────────── projets fil rouge ─────────────────────────

export interface Projet {
  commanditaire: string; structure: string; produit: string; probleme: string;
  usager: string; usagerCourt: string; equipe: string; equipeCourt: string;
  base: string; front: string; auto: string; api: string; apiUsage: string;
  monitoring: string; hebergeur: string; autoHeberge: string; tests: string; anomalies: string;
  doc: string; pilotage: string; maquette: string; kpi: string; volume: string; donnees: string;
}

const PROJETS: Projet[] = [
  { commanditaire: "Cabinet KinéSanté Senlis", structure: "cabinet de kinésithérapie de 6 praticiens", produit: "application de prise de rendez-vous et de suivi des exercices à domicile", probleme: "40 % des appels du secrétariat concernent des déplacements de rendez-vous et les patients abandonnent leurs exercices à domicile", usager: "Mme Lefort, 68 ans, patiente en rééducation de l'épaule, malvoyante légère", usagerCourt: "Mme Lefort", equipe: "Karim, 34 ans, kinésithérapeute associé", equipeCourt: "Karim", base: "Airtable", front: "Softr", auto: "Make", api: "API Google Calendar", apiUsage: "synchroniser les créneaux des praticiens", monitoring: "Matomo", hebergeur: "OVHcloud (Roubaix)", autoHeberge: "NocoDB et n8n", tests: "Ghost Inspector", anomalies: "Jira", doc: "Notion", pilotage: "Jira", maquette: "Figma", kpi: "part des rendez-vous déplacés en ligne", volume: "1 200 patients actifs", donnees: "données de santé (hébergement HDS à anticiper)" },
  { commanditaire: "Association Les Jardins Partagés de Beauvais", structure: "association de 180 adhérents", produit: "plateforme de réservation des parcelles et du matériel partagé", probleme: "le planning papier génère des doubles réservations d'outils et 30 % des parcelles restent inoccupées faute de visibilité", usager: "Gérard, 71 ans, jardinier retraité peu à l'aise avec le numérique", usagerCourt: "Gérard", equipe: "Léa, 29 ans, coordinatrice bénévole", equipeCourt: "Léa", base: "Baserow", front: "Glide", auto: "n8n", api: "API Brevo", apiUsage: "envoyer les rappels de réservation par e-mail et SMS", monitoring: "Plausible", hebergeur: "Scaleway (Paris)", autoHeberge: "Baserow et n8n", tests: "testRigor", anomalies: "Trello", doc: "Notion", pilotage: "Trello", maquette: "Whimsical", kpi: "taux d'occupation des parcelles", volume: "180 adhérents et 60 outils", donnees: "coordonnées des adhérents" },
  { commanditaire: "Boulangerie Maison Duval", structure: "boulangerie-pâtisserie artisanale de 9 salariés", produit: "outil de commande en ligne pour les clients professionnels", probleme: "les commandes des restaurants arrivent par SMS et appels, avec 1 erreur de livraison par semaine en moyenne", usager: "Sophie, 42 ans, gérante d'un restaurant client", usagerCourt: "Sophie", equipe: "M. Duval, 55 ans, artisan boulanger", equipeCourt: "M. Duval", base: "Xano", front: "WeWeb", auto: "Zapier", api: "API Stripe", apiUsage: "encaisser les acomptes et générer les factures", monitoring: "Matomo", hebergeur: "OVHcloud (Gravelines)", autoHeberge: "Supabase et n8n", tests: "Ghost Inspector", anomalies: "Linear", doc: "Notion", pilotage: "Notion", maquette: "Figma", kpi: "part des commandes professionnelles passées en ligne", volume: "35 clients professionnels", donnees: "données de facturation" },
  { commanditaire: "Garage Picard Services", structure: "garage automobile indépendant de 7 salariés à Amiens", produit: "portail de suivi des réparations et de validation des devis", probleme: "les clients appellent plusieurs fois par jour pour connaître l'avancement et les devis complémentaires sont validés avec retard", usager: "Nadia, 38 ans, cliente pressée qui consulte surtout sur mobile", usagerCourt: "Nadia", equipe: "Thomas, 46 ans, chef d'atelier", equipeCourt: "Thomas", base: "Airtable", front: "Softr", auto: "Make", api: "API Brevo SMS", apiUsage: "notifier chaque étape de la réparation", monitoring: "Plausible", hebergeur: "Infomaniak (Genève)", autoHeberge: "NocoDB et n8n", tests: "Rainforest QA", anomalies: "ClickUp", doc: "Slite", pilotage: "ClickUp", maquette: "Balsamiq", kpi: "délai moyen de validation d'un devis", volume: "25 véhicules par semaine", donnees: "données clients et immatriculations" },
  { commanditaire: "Crèche Les P'tits Loups de Compiègne", structure: "micro-crèche associative de 12 berceaux", produit: "portail parents (transmissions du jour, absences, factures)", probleme: "les transmissions se font sur un cahier papier et 20 % des absences ne sont pas signalées à temps", usager: "Julie, 33 ans, maman de Lucas, travaille en horaires décalés", usagerCourt: "Julie", equipe: "Samia, 41 ans, directrice de la crèche", equipeCourt: "Samia", base: "Airtable", front: "Softr", auto: "Make", api: "API Stripe", apiUsage: "régler les factures mensuelles", monitoring: "Matomo", hebergeur: "OVHcloud (Roubaix)", autoHeberge: "NocoDB et n8n", tests: "Ghost Inspector", anomalies: "Trello", doc: "Notion", pilotage: "Trello", maquette: "Figma", kpi: "part des absences signalées la veille", volume: "24 familles", donnees: "données d'enfants mineurs" },
  { commanditaire: "Cabinet Moreau & Associés", structure: "cabinet d'expertise comptable de 14 collaborateurs", produit: "portail de collecte des pièces justificatives des clients", probleme: "les pièces arrivent par e-mail sans classement et la clôture mensuelle prend 3 jours de relances", usager: "Patrick, 52 ans, artisan plombier client du cabinet", usagerCourt: "Patrick", equipe: "Élodie, 31 ans, collaboratrice comptable", equipeCourt: "Élodie", base: "Bubble (base intégrée)", front: "Bubble", auto: "Make", api: "API Pennylane", apiUsage: "déposer les pièces et récupérer leur statut de rapprochement", monitoring: "Matomo", hebergeur: "Clever Cloud (Paris)", autoHeberge: "Supabase et n8n", tests: "testRigor", anomalies: "Jira", doc: "Confluence", pilotage: "Jira", maquette: "Figma", kpi: "délai moyen de collecte des pièces", volume: "220 dossiers clients", donnees: "données financières des clients" },
  { commanditaire: "Office de tourisme de Chantilly", structure: "office de tourisme intercommunal", produit: "application de réservation des visites guidées", probleme: "la billetterie téléphonique sature en saison et 15 % des groupes réservés ne se présentent pas", usager: "Martin, 45 ans, enseignant qui réserve pour sa classe", usagerCourt: "Martin", equipe: "Camille, 27 ans, conseillère en séjour", equipeCourt: "Camille", base: "Xano", front: "WeWeb", auto: "n8n", api: "API Stripe", apiUsage: "encaisser les réservations et gérer les remboursements", monitoring: "Plausible", hebergeur: "Scaleway (Paris)", autoHeberge: "Supabase et n8n", tests: "Ghost Inspector", anomalies: "Linear", doc: "Notion", pilotage: "Notion", maquette: "Figma", kpi: "taux de présence des groupes réservés", volume: "9 000 visiteurs par an", donnees: "coordonnées des visiteurs et paiements" },
  { commanditaire: "Recyclo'Oise", structure: "entreprise d'insertion de 22 salariés", produit: "outil de planification des collectes d'encombrants", probleme: "les tournées sont planifiées sur tableur et 1 collecte sur 10 est reprogrammée faute d'adresse exacte", usager: "Mme Diallo, 59 ans, habitante qui demande une collecte", usagerCourt: "Mme Diallo", equipe: "Yanis, 36 ans, encadrant technique", equipeCourt: "Yanis", base: "Airtable", front: "Glide", auto: "Make", api: "API Adresse (data.gouv.fr)", apiUsage: "géocoder et normaliser les adresses de collecte", monitoring: "Plausible", hebergeur: "Scaleway (Paris)", autoHeberge: "Baserow et n8n", tests: "testRigor", anomalies: "Trello", doc: "Slite", pilotage: "Trello", maquette: "Whimsical", kpi: "taux de collectes réalisées au premier passage", volume: "1 400 collectes par an", donnees: "adresses des habitants" },
  { commanditaire: "Salle d'escalade Vertical'Oise", structure: "salle d'escalade de 1 100 abonnés", produit: "espace abonnés (créneaux, cours, abonnements)", probleme: "les cours collectifs affichent complet alors que 25 % des inscrits ne viennent pas", usager: "Inès, 24 ans, étudiante abonnée", usagerCourt: "Inès", equipe: "Bastien, 30 ans, moniteur responsable des cours", equipeCourt: "Bastien", base: "Airtable", front: "Softr", auto: "Zapier", api: "API Stripe", apiUsage: "gérer les abonnements et les prélèvements", monitoring: "Matomo", hebergeur: "OVHcloud (Gravelines)", autoHeberge: "NocoDB et n8n", tests: "Ghost Inspector", anomalies: "ClickUp", doc: "Notion", pilotage: "ClickUp", maquette: "Figma", kpi: "taux de remplissage réel des cours", volume: "1 100 abonnés", donnees: "données d'abonnés et de paiement" },
  { commanditaire: "ES Noyon Football", structure: "club de football amateur de 320 licenciés", produit: "application de convocations et de gestion des licences", probleme: "les convocations partent par messagerie instantanée et les éducateurs passent 4 h par semaine à relancer", usager: "Mehdi, 40 ans, parent d'un joueur U13", usagerCourt: "Mehdi", equipe: "Christophe, 50 ans, secrétaire du club", equipeCourt: "Christophe", base: "Baserow", front: "Glide", auto: "n8n", api: "API Brevo", apiUsage: "envoyer convocations et rappels", monitoring: "Plausible", hebergeur: "Infomaniak (Genève)", autoHeberge: "Baserow et n8n", tests: "testRigor", anomalies: "Trello", doc: "Notion", pilotage: "Trello", maquette: "Balsamiq", kpi: "taux de réponse aux convocations", volume: "320 licenciés et 18 équipes", donnees: "données de licenciés mineurs" },
  { commanditaire: "Clément Immobilier", structure: "agence immobilière de 5 négociateurs", produit: "outil de suivi des mandats et de planification des visites", probleme: "les visites sont planifiées par téléphone et 1 visite sur 6 est annulée au dernier moment sans relance", usager: "Claire, 37 ans, acheteuse qui visite le soir", usagerCourt: "Claire", equipe: "Hugo, 28 ans, négociateur", equipeCourt: "Hugo", base: "Bubble (base intégrée)", front: "Bubble", auto: "Make", api: "API Google Calendar", apiUsage: "réserver les créneaux de visite des négociateurs", monitoring: "Matomo", hebergeur: "Clever Cloud (Paris)", autoHeberge: "Supabase et n8n", tests: "Rainforest QA", anomalies: "Linear", doc: "Confluence", pilotage: "Jira", maquette: "Figma", kpi: "taux de visites honorées", volume: "140 mandats actifs", donnees: "données de prospects" },
  { commanditaire: "Résidence seniors Les Tilleuls", structure: "résidence services seniors de 85 logements", produit: "application de réservation des activités et des repas", probleme: "les inscriptions aux activités se font sur un tableau à l'accueil et les repas commandés diffèrent de 15 % des présences", usager: "Mme Bernard, 81 ans, résidente malentendante", usagerCourt: "Mme Bernard", equipe: "Nathalie, 44 ans, animatrice", equipeCourt: "Nathalie", base: "Airtable", front: "Softr", auto: "Make", api: "API Brevo", apiUsage: "informer les familles des activités réservées", monitoring: "Matomo", hebergeur: "OVHcloud (Roubaix)", autoHeberge: "NocoDB et n8n", tests: "Ghost Inspector", anomalies: "Notion", doc: "Notion", pilotage: "Notion", maquette: "Figma", kpi: "écart entre repas commandés et présences", volume: "85 résidents", donnees: "données de personnes âgées" },
];

// ───────────────────────── observations par compétence ─────────────────────────

type Txt = (p: Projet) => string;
const OBS: Record<string, Txt[]> = {
  C1: [
    (p) => `Entretiens menés avec ${p.commanditaire} à l'aide d'une trame structurée ; la grille des enjeux distingue bien l'enjeu métier (${p.probleme}) et les contraintes techniques. Note de cadrage priorisée et validée par les décisionnaires.`,
    (p) => `Le besoin de ${p.commanditaire} est reformulé avec précision et la note de cadrage hiérarchise les enjeux métier, techniques, réglementaires (${p.donnees}) et calendaires ; préconisations argumentées.`,
  ],
  C2: [
    (p) => `Protocole mixte (questionnaire et entretiens semi-directifs) avec recueil du consentement conforme au RGPD ; les besoins de ${p.usagerCourt} et de ${p.equipeCourt} sont étayés par les données recueillies et le problème à résoudre est clairement formulé.`,
    (p) => `Recherche utilisateur bien outillée : objectifs, échantillon et méthodes explicites, mesures d'accessibilité prévues pour ${p.usagerCourt} ; synthèse des besoins illustrée par des verbatims.`,
  ],
  C3: [
    (p) => `Veille organisée (sources éditeurs, communautés no-code, CNIL) avec fiches datées ; analyse pertinente des usages émergents et recommandation argumentée en faveur de ${p.front} et ${p.auto}.`,
    () => `Dispositif de veille structuré et actualisé ; les tendances (IA intégrée aux outils, hébergement souverain, auto-hébergement) sont analysées et traduites en recommandations opérationnelles.`,
  ],
  C4: [
    (p) => `Personas ${p.usagerCourt} et ${p.equipeCourt} construits à partir des données de l'enquête ; user journeys lisibles, avec les adaptations liées au handicap identifiées aux étapes critiques.`,
    (p) => `User journeys détaillés étape par étape (déclencheur, action, émotion, point de friction) ; le parcours de ${p.usagerCourt} intègre des alternatives accessibles.`,
  ],
  C5: [
    (p) => `Objectifs SMART priorisés (dont « ${p.kpi} ») intégrant RGAA, sécurité, RGPD et sobriété numérique ; périmètre MVP cohérent avec les parcours.`,
    () => `Périmètre fonctionnel et technique clairement délimité (inclus, exclus, différé) et validé avec le commanditaire ; exigences d'accessibilité et de numérique responsable explicites.`,
  ],
  C6: [
    (p) => `Grille de benchmark pondérée (couverture fonctionnelle, coût, RGPD, accessibilité, courbe d'apprentissage) ; écarts justifiés et choix de ${p.front} et ${p.base} cohérents avec les besoins.`,
    (p) => `Benchmark de quatre outils sur des critères objectifs et mesurés ; la recommandation de ${p.base} s'appuie sur la volumétrie (${p.volume}) et le budget du commanditaire.`,
  ],
  C7: [
    (p) => `Trois scénarios d'implémentation comparés ; architecture retenue (${p.base}, ${p.front}, ${p.auto}, ${p.api}) cartographiée avec les flux et dépendances, sans surdimensionnement.`,
    (p) => `Schéma d'architecture clair : flux de données, connecteurs et points de sécurité identifiés ; choix de ${p.auto} argumenté (coût par opération, hébergement des données).`,
  ],
  C8: [
    (p) => `Spécifications fonctionnelles détaillées par fonctionnalité (règles de gestion, cas limites) et spécifications techniques décrivant le paramétrage de ${p.base} et des scénarios ${p.auto}.`,
    () => `Livrable de spécifications complet et accessible (titres structurés, tableaux lisibles) ; étapes d'implémentation planifiées et cohérentes.`,
  ],
  C9: [
    (p) => `Wireframes des 5 interfaces principales réalisés sous ${p.maquette} ; les parcours de ${p.usagerCourt} sont fidèlement matérialisés, hiérarchie visuelle et contrastes conformes.`,
    (p) => `Maquettes ${p.maquette} ergonomiques (zones de clic, libellés explicites, ordre de tabulation annoté) ; balisage des titres et métadonnées prévus pour le référencement.`,
  ],
  C10: [
    (p) => `Scénarios de test (préconditions, actions, résultats attendus) couvrant en priorité les fonctionnalités critiques ; mise en œuvre prévue sous ${p.tests}.`,
    (p) => `Dispositif de tests automatisés réaliste : ${p.tests} identifié, fréquence d'exécution et périmètre de non-régression définis.`,
  ],
  C11: [
    (p) => `Méthode hybride Scrum / Kanban justifiée par la taille de l'équipe de ${p.commanditaire} ; rituels définis (durée, fréquence, objectif) et suivis dans ${p.pilotage}.`,
    (p) => `Cadre agile adapté : sprints de deux semaines, revue avec ${p.equipeCourt}, rétrospective, indicateurs de vélocité et de délai ; rituels accessibles en visioconférence sous-titrée.`,
  ],
  C12: [
    (p) => `Backlog structuré dans ${p.pilotage} : features décomposées en user stories au format standard avec critères d'acceptation ; priorisation MoSCoW argumentée.`,
    (p) => `User stories bien rédigées (« En tant que ${p.usagerCourt}, je veux… afin de… ») et priorisées selon la valeur, l'urgence et les dépendances.`,
  ],
  C13: [
    (p) => `Équipe pluridisciplinaire identifiée (référent métier ${p.equipeCourt}, UX designer, intégrateur no-code, testeur) avec matrice RACI ; tâches attribuées selon les compétences.`,
    () => `Gouvernance claire (sponsor, product owner, équipe de réalisation) ; composition de l'équipe adaptée au délai et au budget, conditions de collaboration documentées.`,
  ],
  C14: [
    (p) => `Cadre de collaboration explicite (canaux, horaires, règles d'échange) ; points d'arbitrage tracés et tableau de suivi des validations tenu à jour dans ${p.pilotage}.`,
    () => `Posture d'écoute et de co-construction observée en mise en situation ; blocages identifiés tôt et arbitrages facilités.`,
  ],
  C15: [
    (p) => `Communication d'avancement régulière (météo projet hebdomadaire, démonstration de fin de sprint) adaptée à ${p.commanditaire} ; supports clairs et accessibles.`,
    () => `Supports de reporting fidèles à l'état réel du projet (burndown, jalons, risques) ; rythme de diffusion adapté aux parties prenantes.`,
  ],
  C16: [
    (p) => `Base ${p.base} structurée selon les spécifications : tables nommées explicitement, champs typés, relations correctes ; droits d'accès limités aux ${p.donnees}.`,
    (p) => `Modèle de données propre (clés, unicité, formats contrôlés) ; vues filtrées et confidentialité des ${p.donnees} respectées.`,
  ],
  C17: [
    (p) => `${p.api} intégrée pour ${p.apiUsage} : opérations CRUD exploitées conformément à la documentation, clés stockées de façon sécurisée, échanges testés.`,
    (p) => `Connexion à l'${p.api.replace(/^API\s*/, "API ")} sécurisée (authentification, secrets hors interface) ; données restituées au bon format dans le produit.`,
  ],
  C18: [
    (p) => `Scénarios ${p.auto} séquencés à partir des spécifications (déclencheurs, filtres, gestion d'erreurs) ; rapport d'exécution configuré pour localiser les erreurs.`,
    (p) => `Automatisations fiables et autonomes sous ${p.auto} ; journal d'erreurs et alertes par e-mail en place.`,
  ],
  C19: [
    (p) => `Prototype ${p.front} navigable intégrant les fonctionnalités critiques du backlog ; parcours principaux testables par ${p.commanditaire}.`,
    (p) => `Démonstrateur conforme à la stack validée (${p.front}, ${p.base}, ${p.auto}) ; contrastes, alternatives textuelles et navigation clavier vérifiés.`,
  ],
  C20: [
    (p) => `Interfaces construites sous ${p.front} fidèles aux wireframes, responsive sur mobile et ordinateur ; balises et métadonnées renseignées.`,
    (p) => `Interactions configurées selon les scénarios d'usage ; interface sobre (images compressées, pages légères) et accessible à ${p.usagerCourt}.`,
  ],
  C21: [
    (p) => `Outils de la stack paramétrés via leurs consoles d'administration conformément aux spécifications ; aucune configuration en conflit entre ${p.front} et ${p.auto}.`,
    () => `Configuration cohérente et documentée ; réglages d'accessibilité, de sécurité et de sobriété appliqués.`,
  ],
  C22: [
    (p) => `Rôles et droits définis (usager, ${p.equipeCourt}, administrateur) et appliqués ; politique de sécurité et plan de gestion des risques formalisés pour les ${p.donnees}.`,
    () => `Flux de données sécurisés à chaque étape (HTTPS, secrets, journal d'accès) ; registre de traitement et analyse des risques conformes au RGPD.`,
  ],
  C23: [
    (p) => `Cas de test implémentés sous ${p.tests} et exécutés ; anomalies centralisées et classées dans ${p.anomalies}, corrections vérifiées par un second passage.`,
    (p) => `Rapport de recette clair (taux de réussite, anomalies bloquantes corrigées) ; suivi des anomalies tenu dans ${p.anomalies}.`,
  ],
  C24: [
    (p) => `Documentation technique rédigée dans ${p.doc} : choix d'implémentation, configuration des connecteurs et conventions de nommage cohérentes.`,
    (p) => `Documentation ${p.doc} structurée et accessible, permettant la reprise du produit par un tiers.`,
  ],
  C25: [
    (p) => `Protocole de tests utilisateurs adapté aux personas (${p.usagerCourt}, ${p.equipeCourt}) avec tâches chronométrées, questionnaire SUS et consentement recueilli.`,
    () => `Objectifs des tests clairement formulés ; retours quantitatifs et qualitatifs exploités pour dégager des axes d'amélioration priorisés.`,
  ],
  C26: [
    (p) => `Plan de formation progressif par profil (usagers, ${p.equipeCourt}, administrateur) avec tutoriels accessibles et exercices de mise en pratique respectant les droits d'accès.`,
    () => `Parcours de montée en compétences structurés en modules courts, adaptés aux rôles ; documentation utilisateur conforme aux standards d'accessibilité éditoriale.`,
  ],
  C27: [
    (p) => `Démonstration construite sur le parcours de ${p.usagerCourt} ; déroulé rythmé qui met en avant la valeur pour ${p.commanditaire}.`,
    () => `Présentation claire et illustrée, prise en main facilitée ; bonne adhésion des utilisateurs cibles lors de la séance.`,
  ],
  C28: [
    (p) => `Console ${p.monitoring} configurée (objectifs, événements, entonnoirs) ; indicateurs mesurables dont « ${p.kpi} », analysés au regard des parcours.`,
    (p) => `Deux modèles de rapports ${p.monitoring} produits ; l'analyse croise trafic et usage et propose des pistes d'amélioration concrètes.`,
  ],
  C29: [
    (p) => `Évolutions issues des retours et des données priorisées dans ${p.pilotage} ; journal de décision tenu et mises à jour de sécurité tracées.`,
    () => `Gouvernance produit partagée (comité mensuel) ; tests de non-régression exécutés avant chaque itération.`,
  ],
  C30: [
    (p) => `Architecture d'hébergement souverain chez ${p.hebergeur} dimensionnée à partir d'hypothèses de trafic (${p.volume}) ; sauvegardes et supervision prévues.`,
    (p) => `Ressources serveur justifiées (CPU, mémoire, stockage) et services configurés (${p.autoHeberge}, reverse proxy, certificats TLS) chez ${p.hebergeur}.`,
  ],
  C31: [
    (p) => `Export de la base et des scénarios puis transfert par script vers le serveur ${p.hebergeur} ; produit vérifié depuis un terminal utilisateur après déploiement.`,
    (p) => `Procédure de livraison scriptée et sécurisée (SSH, sauvegarde préalable) vers ${p.autoHeberge} ; recette post-déploiement concluante.`,
  ],
  C32: [
    (p) => `Plan de réversibilité complet : dépendances critiques (${p.front}, ${p.auto}, ${p.api}), scénarios de redéveloppement et plan de mitigation en cas de rupture de service.`,
    () => `Dossier de passation structuré et accessible ; architecture, paramétrages et choix techniques documentés pour garantir la continuité et la souveraineté des données.`,
  ],
};

const AXES: Record<number, string[]> = {
  1: ["Gagnerait à quantifier davantage les enjeux dans la note de cadrage.", "Approfondir l'analyse des contraintes réglementaires.", "Enrichir la grille de benchmark d'un critère de réversibilité.", "Détailler davantage les cas limites dans les spécifications."],
  2: ["Formaliser plus tôt les critères d'acceptation des user stories.", "Suivre un indicateur de délai de cycle en plus de la vélocité.", "Rendre le tableau de suivi des validations plus visuel.", "Anticiper davantage les indisponibilités des parties prenantes."],
  3: ["Documenter plus systématiquement les scénarios d'automatisation.", "Compléter le plan de tests par des cas d'erreur de l'API.", "Renforcer la vérification de l'accessibilité au clavier.", "Préciser les règles de nommage des champs calculés."],
  4: ["Élargir l'échantillon des tests utilisateurs.", "Formaliser des seuils d'alerte dans la console de monitoring.", "Chiffrer plus précisément le coût de l'hébergement souverain.", "Compléter le plan de réversibilité par un calendrier de transfert."],
};

const QUESTIONS: Record<number, { q: Txt; r: Txt }[]> = {
  1: [
    { q: (p) => `Comment avez-vous validé la note de cadrage avec ${p.commanditaire} ?`, r: (p) => `Restitution en atelier avec les décisionnaires, puis validation écrite de la version priorisée ; les arbitrages portaient sur le périmètre MVP et les ${p.donnees}.` },
    { q: () => "Pourquoi ces méthodes de recherche utilisateur ?", r: (p) => `Le questionnaire mesure l'ampleur du problème, les entretiens expliquent les usages ; un format accompagné a été prévu pour ${p.usagerCourt}.` },
    { q: (p) => `Pourquoi avoir retenu ${p.front} plutôt qu'une autre solution ?`, r: (p) => `Meilleur score dans la grille de benchmark sur la couverture fonctionnelle, l'accessibilité et le coût, compatible avec ${p.base}.` },
    { q: () => "Comment avez-vous intégré l'accessibilité dès les wireframes ?", r: () => "Contrastes vérifiés, libellés explicites, ordre de tabulation annoté et tailles de zones de clic conformes au RGAA." },
    { q: () => "Que contient votre dispositif de tests automatisés ?", r: (p) => `Des scénarios priorisés sur les parcours critiques, exécutés dans ${p.tests} à chaque évolution.` },
  ],
  2: [
    { q: () => "Pourquoi une méthode hybride plutôt que Scrum strict ?", r: (p) => `L'équipe de ${p.commanditaire} est réduite et peu disponible : le Kanban absorbe les demandes au fil de l'eau, les sprints rythment les livraisons.` },
    { q: () => "Comment avez-vous priorisé le backlog ?", r: () => "MoSCoW pour le périmètre, puis valeur, urgence et dépendances pour l'ordre de réalisation, validé en affinage avec le product owner." },
    { q: () => "Comment gérez-vous un désaccord entre parties prenantes ?", r: (p) => `Point d'arbitrage dédié, options chiffrées présentées, décision tracée dans ${p.pilotage} et communiquée à tous.` },
    { q: () => "Comment adaptez-vous la communication au commanditaire ?", r: () => "Météo projet courte chaque semaine et démonstration en fin de sprint, sans jargon technique." },
    { q: () => "Quels indicateurs suivez-vous ?", r: () => "Vélocité, délai de cycle, avancement des jalons et nombre de validations en attente." },
  ],
  3: [
    { q: () => "Comment avez-vous sécurisé la connexion à l'API ?", r: (p) => `Clé stockée dans les secrets de ${p.auto}, accès en HTTPS, droits limités au strict nécessaire.` },
    { q: (p) => `Comment repérez-vous une erreur dans un scénario ${p.auto} ?`, r: () => "Route d'erreur sur chaque module, journal d'exécution et alerte e-mail à l'administrateur." },
    { q: () => "Comment avez-vous organisé les droits d'accès ?", r: (p) => `Trois rôles (usager, ${p.equipeCourt}, administrateur), vues filtrées et journal des accès activé.` },
    { q: () => "Comment s'est déroulée la recette ?", r: (p) => `Cas de test automatisés sous ${p.tests}, anomalies suivies dans ${p.anomalies}, correction puis second passage.` },
    { q: () => "Comment un autre développeur reprendrait-il votre produit ?", r: (p) => `La documentation ${p.doc} décrit le modèle de données, les connecteurs et les conventions de nommage.` },
  ],
  4: [
    { q: () => "Comment avez-vous recruté les testeurs ?", r: (p) => `Parmi les utilisateurs réels de ${p.commanditaire}, selon les personas, avec consentement écrit.` },
    { q: () => "Quels indicateurs suivez-vous après la mise en production ?", r: (p) => `${p.kpi.charAt(0).toUpperCase()}${p.kpi.slice(1)}, taux de complétion des parcours et pages de sortie, dans ${p.monitoring}.` },
    { q: (p) => `Pourquoi un hébergement chez ${p.hebergeur} ?`, r: () => "Données hébergées en Europe, contrat soumis au droit européen et coûts maîtrisés." },
    { q: () => "Que se passe-t-il si un outil no-code augmente fortement ses tarifs ?", r: (p) => `Le plan de réversibilité prévoit la bascule vers ${p.autoHeberge}, avec exports et scripts déjà testés.` },
    { q: () => "Comment formez-vous les utilisateurs ?", r: () => "Modules courts par rôle, tutoriels vidéo sous-titrés et séance de prise en main accompagnée." },
  ],
};

const APPRECIATIONS: string[][] = [
  [
    "{p} présente un dossier conforme au référentiel ; les compétences du bloc sont acquises, certaines restent à consolider par la pratique avant l'épreuve de certification.",
    "Travail sérieux et complet. {p} répond correctement aux questions du jury ; quelques justifications gagneraient à être plus précises.",
  ],
  [
    "Bon niveau de maîtrise : livrables solides et soutenance claire. {p} est prêt(e) à présenter le bloc à la certification.",
    "{p} démontre une bonne maîtrise des compétences du bloc ; argumentation pertinente et livrables professionnels.",
  ],
  [
    "Excellent travail : livrables de qualité professionnelle et soutenance très convaincante. {p} maîtrise pleinement les compétences du bloc.",
    "Très bonne prestation. {p} justifie chaque choix avec précision et fait preuve d'une réelle posture de Product Builder.",
  ],
];

// ───────────────────────── dates ─────────────────────────

function parseIso(v: string): Date | null {
  const m = v.match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
}
const fr = (d: Date) => `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
function jourOuvre(d: Date): Date {
  const r = new Date(d);
  while (r.getDay() === 0 || r.getDay() === 6) r.setDate(r.getDate() - 1);
  return r;
}

/** Date de l'évaluation du bloc : fin du parcours ; titre complet : fin de chaque quart du parcours. */
export function pbncDateEvaluation(s: StagiaireInfo, f: FormationInfo, bloc: number): Date | null {
  const fin = parseIso(getStagiaireDateFin(s, f));
  if (!fin) return null;
  const debut = parseIso(getStagiaireDateDebut(s, f));
  if (pbncParcours(f) !== 0 || !debut || debut >= fin) return jourOuvre(fin);
  const d = new Date(debut.getTime() + Math.round(((fin.getTime() - debut.getTime()) * bloc) / 4));
  return jourOuvre(d < debut ? debut : d);
}

// ───────────────────────── copie du stagiaire ─────────────────────────

interface CompResult { code: string; note: number; criteres: ("S" | "P")[]; obs: string }
interface BlocResult { projet: Projet; niveau: number; date: Date; note: number; comps: CompResult[]; axes: string[]; qr: { q: string; r: string }[]; appreciation: string; pages: number[] }

export function projetDe(f: FormationInfo, si: number): Projet {
  return PROJETS[(hash(`${norm(f.intitule)}|projet`) + si) % PROJETS.length];
}
function niveauDe(s: StagiaireInfo, si: number): number {
  return hash(`${s.nom}|${s.prenom}|${si}|pbnc-niveau`) % 3;
}

function resultatBloc(s: StagiaireInfo, f: FormationInfo, si: number, b: PbncBloc, date: Date): BlocResult {
  const projet = projetDe(f, si);
  const niveau = niveauDe(s, si);
  const r = alea(`${s.nom}|${s.prenom}|${si}|bloc${b.num}`);
  const comps = b.competences.map((c) => {
    const partiel = niveau === 0 && r() < 0.3 ? Math.floor(r() * c.criteres.length) : -1;
    const brut = 11.5 + niveau * 2.5 + r() * 3 - (partiel >= 0 ? 1.5 : 0);
    const note = Math.min(19, Math.max(11, Math.round(brut * 2) / 2));
    const obs = OBS[c.code][Math.floor(r() * OBS[c.code].length)](projet);
    return { code: c.code, note, criteres: c.criteres.map((_, k) => (k === partiel ? "P" : "S") as "S" | "P"), obs };
  });
  const note = Math.round((comps.reduce((a, c) => a + c.note, 0) / comps.length) * 2) / 2;
  const axes = tirer(AXES[b.num], niveau === 2 ? 1 : 2, r);
  const qr = tirer(QUESTIONS[b.num], 3, r).map((x) => ({ q: x.q(projet), r: x.r(projet) }));
  const appreciation = APPRECIATIONS[niveau][Math.floor(r() * 2)].replace("{p}", s.prenom || "Le candidat");
  const pages = b.livrables.map(() => 4 + Math.floor(r() * 11));
  return { projet, niveau, date, note, comps, axes, qr, appreciation, pages };
}

const CASE = "☐";
const nom = (s: StagiaireInfo) => `${s.prenom} ${s.nom}`.trim();
const niveauComp = (n: number) => (n >= 16 ? "Maîtrise confirmée" : n >= 13 ? "Maîtrisée" : "Acquise, à consolider");

/** Copie rendue si l'évaluation a eu lieu (date passée), sinon null : grille vierge. */
function copie(s: StagiaireInfo, f: FormationInfo, si: number, b: PbncBloc, vierge: boolean): BlocResult | null {
  const date = pbncDateEvaluation(s, f, b.num);
  if (vierge || !date || date.getTime() >= new Date().setHours(0, 0, 0, 0)) return null;
  return resultatBloc(s, f, si, b, date);
}

function enTete(s: StagiaireInfo, f: FormationInfo, b: PbncBloc, res: BlocResult | null, date: Date | null): string {
  const rows: [string, string][] = [
    ["Candidat", esc(nom(s))],
    ["Formation", esc(f.intitule)],
    ["Bloc évalué", `${b.code} – ${esc(b.intitule)}`],
    ["Modalité", `Mise en situation professionnelle individuelle consistant à ${esc(b.objet)} : Temps 1, ${b.num === 3 ? "réalisation d'un produit numérique no-code" : "réalisation d'un dossier professionnel"} ; Temps 2, ${esc(PBNC_SOUTENANCE)}`],
    ["Projet du candidat", res ? `${esc(res.projet.produit)} pour ${esc(res.projet.commanditaire)} (${esc(res.projet.structure)})` : "______________________________________________"],
    ["Date de la soutenance", date && res ? fr(date) : "____ / ____ / ________"],
    ["Évaluateur", esc(f.formateur || "") || "______________________________"],
  ];
  return `<table style="width:100%;margin-bottom:12px"><tbody>${rows.map(([k, v]) => `<tr><th style="width:26%;text-align:left">${k}</th><td>${v}</td></tr>`).join("")}</tbody></table>`;
}

function corpsBloc(s: StagiaireInfo, f: FormationInfo, b: PbncBloc, res: BlocResult | null): string {
  const date = pbncDateEvaluation(s, f, b.num);
  let h = enTete(s, f, b, res, date);
  h += `<p style="font-size:11px;color:#4b5563">Évaluation de synthèse organisée par l'organisme de formation selon le référentiel d'évaluation du titre RNCP41480 – Product builder no-code (CONSULTING SCHOOL). Elle prépare l'épreuve de certification du bloc ; la décision de certification relève du jury du certificateur.</p>`;
  if (!res) h += `<p style="font-size:11px;color:#6b7280"><em>Grille à compléter par l'évaluateur à l'issue de la soutenance ; aucun résultat n'est pré-rempli.</em></p>`;

  // Temps 1 : livrables remis.
  const remise = res ? new Date(res.date.getTime() - 7 * 86400000) : null;
  h += `<h2>Temps 1 – Livrables remis</h2>`;
  h += tableHTML(["Livrable attendu (référentiel)", "Remis", "Observations"], b.livrables.map((l, k) => [
    esc(l), res ? "☒ Oui" : `${CASE} Oui ${CASE} Non`,
    res ? (b.num === 3 && k === 0 ? `Application ${esc(res.projet.front)} accessible au jury par lien de démonstration, remise le ${fr(remise!)}` : `Livrable n° ${k + 1} joint (dossier des livrables du bloc ${b.num}), remis le ${fr(remise!)}`) : "",
  ]));

  // Grille d'évaluation : compétences et critères du référentiel.
  h += `<h2>Grille d'évaluation – compétences et critères du référentiel</h2>`;
  b.competences.forEach((c, ci) => {
    const cr = res?.comps[ci];
    h += `<h3>${c.code} – ${esc(c.libelle)}</h3>`;
    h += tableHTML(["Critère d'évaluation", "Satisfait", "Partiellement", "Non satisfait"], c.criteres.map((x, k) => {
      const st = cr?.criteres[k];
      return [esc(x), st === "S" ? "X" : cr ? "" : CASE, st === "P" ? "X" : cr ? "" : CASE, cr ? "" : CASE];
    }));
    h += cr
      ? `<p><strong>Niveau :</strong> ${niveauComp(cr.note)} — <strong>Note :</strong> ${String(cr.note).replace(".", ",")} / 20<br><strong>Observations :</strong> ${esc(cr.obs)}</p>`
      : `<p><strong>Note :</strong> ______ / 20 &nbsp; <strong>Observations :</strong> ________________________________________________</p>`;
  });

  // Temps 2 : soutenance.
  h += `<h2>Temps 2 – Soutenance orale (15 minutes)</h2>`;
  if (res) {
    h += `<p>Présentation de 5 minutes appuyée sur un support synthétisant les livrables, suivie de 10 minutes de questions / réponses.</p>`;
    h += tableHTML(["Question de l'évaluateur", "Éléments de réponse du candidat"], res.qr.map((x) => [esc(x.q), esc(x.r)]));
  } else {
    h += tableHTML(["Question de l'évaluateur", "Éléments de réponse du candidat"], [1, 2, 3].map(() => ["", ""]));
  }

  // Résultat.
  h += `<h2>Résultat</h2>`;
  if (res) {
    h += tableHTML(["Compétence", "Note / 20", "Résultat"], res.comps.map((c) => [c.code, String(c.note).replace(".", ","), c.note >= 10 ? "Acquise" : "Non acquise"]));
    h += `<p><strong>Note du bloc :</strong> ${String(res.note).replace(".", ",")} / 20 — <strong>Compétences acquises :</strong> ${res.comps.filter((c) => c.note >= 10).length} / ${res.comps.length}</p>`;
    h += `<p><strong>Avis de l'évaluateur :</strong> compétences du bloc acquises ; candidat${s.civilite === "Mme" ? "e" : ""} prêt${s.civilite === "Mme" ? "e" : ""} à présenter le bloc ${b.num} à l'épreuve de certification.</p>`;
    h += `<p><strong>Appréciation :</strong> ${esc(res.appreciation)}</p><p><strong>Axes de progrès :</strong> ${res.axes.map(esc).join(" ")}</p>`;
  } else {
    h += `<p><strong>Note du bloc :</strong> ______ / 20 — <strong>Compétences acquises :</strong> ____ / ${b.competences.length}</p><p><strong>Avis de l'évaluateur :</strong> ${CASE} Compétences acquises ${CASE} Compétences à consolider</p><p><strong>Appréciation et axes de progrès :</strong> ________________________________________________</p>`;
  }
  return h;
}

const signatures = (s: StagiaireInfo, f: FormationInfo, date: Date | null) => ({
  type: "2" as const, labels: ["Le candidat", "Le formateur évaluateur"], names: [nom(s), f.formateur || ""],
  ...(date ? { dates: [fr(date), fr(date)] } : {}),
});

/** Évaluation de synthèse d'un bloc (fiche nominative du stagiaire). */
export function genPbncEvaluationBloc(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[], si: number, bloc: number, vierge = false): string {
  const s = stagiaires[si] || stagiaires[0];
  const b = PBNC_BLOCS[bloc - 1];
  const res = copie(s, f, si, b, vierge);
  return buildDocument({
    org: o, title: `ÉVALUATION DU BLOC ${b.num} – MISE EN SITUATION PROFESSIONNELLE`, subtitle: `${nom(s)} – ${b.code}`,
    formation: f, showFormationInfo: false, stagiaires: [s], extraHtml: corpsBloc(s, f, b, res), signatures: signatures(s, f, res?.date ?? null),
  });
}

/** Synthèse du titre complet (4 blocs) pour le stagiaire. */
export function genPbncSyntheseTitre(o: OrganismeInfo, f: FormationInfo, stagiaires: StagiaireInfo[], si: number, vierge = false): string {
  const s = stagiaires[si] || stagiaires[0];
  const res = PBNC_BLOCS.map((b) => copie(s, f, si, b, vierge));
  const complet = res.every(Boolean);
  const projet = projetDe(f, si);
  let h = `<table style="width:100%;margin-bottom:12px"><tbody>
<tr><th style="width:26%;text-align:left">Candidat</th><td>${esc(nom(s))}</td></tr>
<tr><th style="text-align:left">Titre préparé</th><td>RNCP41480 – Product builder no-code (niveau 6), certificateur CONSULTING SCHOOL</td></tr>
<tr><th style="text-align:left">Projet fil rouge</th><td>${res.some(Boolean) ? `${esc(projet.produit)} pour ${esc(projet.commanditaire)}` : "______________________________________________"}</td></tr>
<tr><th style="text-align:left">Formateur</th><td>${esc(f.formateur || "") || "______________________________"}</td></tr></tbody></table>`;
  h += `<p style="font-size:11px;color:#4b5563">Récapitulatif des évaluations de synthèse des quatre blocs de compétences organisées par l'organisme de formation. Chaque bloc peut être validé séparément ; la délivrance du titre relève du jury de CONSULTING SCHOOL.</p>`;
  h += tableHTML(["Bloc", "Date de la soutenance", "Compétences acquises", "Note / 20", "Résultat"], PBNC_BLOCS.map((b, k) => {
    const r = res[k];
    return [`${b.code} – ${esc(b.intitule)}`, r ? fr(r.date) : "", r ? `${r.comps.filter((c) => c.note >= 10).length} / ${r.comps.length}` : `____ / ${b.competences.length}`, r ? String(r.note).replace(".", ",") : "", r ? "Bloc préparé – compétences acquises" : "À venir"];
  }));
  if (complet) {
    const moyenne = Math.round((res.reduce((a, r) => a + r!.note, 0) / 4) * 10) / 10;
    h += `<p><strong>Moyenne des quatre blocs :</strong> ${String(moyenne).replace(".", ",")} / 20 — <strong>Compétences acquises :</strong> 32 / 32</p>`;
    h += `<p><strong>Avis du formateur :</strong> ${esc(s.prenom || "Le candidat")} a acquis l'ensemble des compétences du référentiel au cours de la formation ; son dossier est présenté au jury de certification du titre RNCP41480 pour les quatre blocs.</p>`;
  } else {
    h += `<p><strong>Moyenne des quatre blocs :</strong> ______ / 20</p><p><strong>Avis du formateur :</strong> ________________________________________________</p>`;
  }
  const last = res[3]?.date ?? null;
  return buildDocument({
    org: o, title: "SYNTHÈSE DES ÉVALUATIONS DU TITRE", subtitle: `${nom(s)} – RNCP41480 Product builder no-code`,
    formation: f, showFormationInfo: false, stagiaires: [s], extraHtml: h, signatures: signatures(s, f, last),
  });
}
