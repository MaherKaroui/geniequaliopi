import type { FormationInfo, OrganismeInfo, StagiaireInfo } from "@/types/qualiopi";
import { buildDocument, cachetDirigeantHtml, formatDate, getDateAnalyseBesoins, getStagiaireDateDebut, getStagiaireDateFin, getDisplayDuree, hasDistanciel } from "./docBuilder";
import { normaliserFinanceur } from "./financement";

type Parcours = "marketing" | "ntc" | "ntc2" | "fle";
export interface ReponseKassiopee { question?: string; reponse?: string | null }
interface Question { titre: string; choix: string[]; champ?: "diplome" | "financement" | "handicap" | "metier" | "niveauFrancais" | "dureeFrance" | "disponibilites" | "equipement"; proposition?: boolean }
const norm = (s = "") => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/[’']/g, " ").replace(/[^a-z0-9]+/g, " ").trim();
const dateLongue = (iso: string) => {
  const valeur = formatDate(iso);
  const m = valeur.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  return m ? new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1])).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) : valeur;
};
const esc = (s = "") => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Strict organisation and pathway boundary: unrelated titles sharing RNCP39063 stay unchanged. */
export function parcoursKassiopee(o: OrganismeInfo, f: FormationInfo): Parcours | null {
  if (norm(o.nom) !== "kassiopee formation") return null;
  const code = (f.codeRNCP || "").toUpperCase();
  const titre = norm(f.intitule);
  if (/\bRS7692\b/.test(code)) return "marketing";
  if (/\bRS6702\b/.test(code)) return "marketing";
  if (/\bRS6674\b/.test(code)) return "fle";
  if (/\bRNCP39063\b/.test(code) && (/\bbloc 1\b/.test(titre) || titre.startsWith("elaborer une strategie de prospection et la mettre en oeuvre"))) return "ntc";
  if (/\bRNCP39063\b/.test(code) && (/\bbloc 2\b/.test(titre) || titre.startsWith("negocier une solution technique et commerciale"))) return "ntc2";
  if (!code && titre === "developper son activite professionnelle grace au marketing de contenus et aux reseaux sociaux") return "marketing";
  if (!code && titre.startsWith("communiquer en francais dans les secteurs du social et du medico social")) return "fle";
  return null;
}

const commun: Question[] = [
  { titre: "Votre situation actuelle", choix: ["Salarié(e)", "Indépendant(e) / auto-entrepreneur(se)", "Demandeur(se) d'emploi", "En reconversion", "Autre"] },
  { titre: "Votre dernier diplôme ou titre obtenu", choix: ["Sans diplôme", "CAP / BEP", "Baccalauréat", "Bac +2", "Bac +3 et plus", "Diplôme obtenu à l'étranger"], champ: "diplome" },
];
const financement: Question = { titre: "Financement de la formation", choix: ["CPF (Mon Compte Formation)", "Employeur / OPCO", "France Travail", "Financement personnel", "Autre"], champ: "financement" };
const handicap: Question = { titre: "Êtes-vous en situation de handicap ?", choix: ["Non", "Oui, sans besoin d'adaptation", "Oui, j'ai besoin d'adaptations (à préciser avec la référente handicap)"], champ: "handicap" };
const disponibilites: Question = { titre: "Vos disponibilités", choix: ["En journée en semaine", "En soirée", "Le samedi", "Contrainte particulière / aménagement horaire"], champ: "disponibilites" };
const equipement: Question = { titre: "Votre équipement pour suivre la formation à distance", choix: ["Ordinateur", "Tablette", "Smartphone uniquement", "Connexion Internet stable", "Micro et caméra", "Je n'ai pas d'équipement adapté (prêt ou solution à étudier)"], champ: "equipement" };
const numerique: Question = { titre: "Votre aisance avec les outils numériques (visio, plateforme en ligne)", choix: ["Débutant(e)", "J'utilise les bases", "À l'aise", "Très à l'aise"] };

const specifiques: Record<Parcours, Question[]> = {
  marketing: [
    { titre: "Votre projet professionnel", choix: ["Création d'activité", "Développement d'une activité existante", "Reprise d'activité", "Projet en réflexion"] },
    { titre: "Votre secteur d'activité", choix: ["Services", "Artisanat", "Commerce", "Bien-être / beauté", "Communication / création", "Autre"] },
    { titre: "Réseaux sociaux déjà utilisés pour votre activité", choix: ["Aucun", "Facebook", "Instagram", "LinkedIn", "TikTok", "YouTube", "Autre"] },
    { titre: "Votre niveau en marketing digital", choix: ["Aucune connaissance", "Notions de base", "Pratique régulière", "Pratique avancée"] },
    { titre: "Avez-vous déjà utilisé un outil d'IA générative (ChatGPT, Canva IA…) ?", choix: ["Jamais", "Occasionnellement", "Régulièrement"] },
    { titre: "Vos objectifs prioritaires (plusieurs choix possibles)", choix: ["Analyser mon marché et ma concurrence", "Construire mon image de marque", "Créer des contenus (photo, vidéo, texte)", "Faire grandir ma communauté", "Mesurer mes résultats (KPI)", "Transformer ma communauté en clients", "Préparer la certification RS7692"], proposition: true },
  ],
  ntc: [
    { titre: "Votre expérience commerciale", choix: ["Aucune", "Moins de 2 ans", "2 à 5 ans", "Plus de 5 ans"] },
    { titre: "Type de vente pratiquée ou visée", choix: ["B to B", "B to C", "Produits techniques", "Services", "Je ne sais pas encore"] },
    { titre: "Avez-vous déjà pratiqué la prospection téléphonique ?", choix: ["Jamais", "Occasionnellement", "Régulièrement"] },
    { titre: "Outils déjà utilisés", choix: ["Tableur (Excel…)", "CRM", "LinkedIn / réseaux professionnels", "Aucun"] },
    { titre: "Votre projet après la formation", choix: ["Valider le bloc 1 puis le titre complet", "Valider uniquement le bloc 1", "Trouver un emploi de technico-commercial", "Évoluer dans mon entreprise"] },
    { titre: "Vos objectifs prioritaires (plusieurs choix possibles)", choix: ["Assurer une veille commerciale", "Construire un plan d'actions commerciales", "Prospecter un secteur", "Analyser mes performances et corriger mes actions", "Préparer les épreuves du bloc 1"], proposition: true },
  ],
  ntc2: [
    { titre: "Votre expérience commerciale", choix: ["Aucune", "Moins de 2 ans", "2 à 5 ans", "Plus de 5 ans"] },
    { titre: "Type de vente pratiquée ou visée", choix: ["B to B", "B to C", "Produits techniques", "Services", "Je ne sais pas encore"] },
    { titre: "Avez-vous déjà mené une négociation commerciale ?", choix: ["Jamais", "Occasionnellement", "Régulièrement"] },
    { titre: "Outils déjà utilisés", choix: ["Tableur (Excel…)", "CRM", "Logiciel de devis / facturation", "Aucun"] },
    { titre: "Votre projet après la formation", choix: ["Valider le bloc 2 puis le titre complet", "Valider uniquement le bloc 2", "Trouver un emploi de technico-commercial", "Évoluer dans mon entreprise"] },
    { titre: "Vos objectifs prioritaires (plusieurs choix possibles)", choix: ["Analyser le besoin technique du client", "Construire une offre technique et commerciale", "Négocier et conclure la vente", "Assurer le suivi et consolider l'expérience client", "Préparer les épreuves du bloc 2"], proposition: true },
  ],
  fle: [
    { titre: "Votre métier actuel ou visé", choix: ["Secrétaire médical(e)", "Assistant(e) médico-administratif(ve)", "Auxiliaire / assistant(e) de vie", "Agent(e) à domicile", "Garde d'enfants", "Autre"], champ: "metier" },
    { titre: "Depuis combien de temps vivez-vous en France ?", choix: ["Moins d'1 an", "1 à 3 ans", "3 à 5 ans", "Plus de 5 ans"], champ: "dureeFrance" },
    { titre: "Votre niveau de français estimé (le test de positionnement le confirmera)", choix: ["A1", "A2", "B1", "Je ne sais pas"], champ: "niveauFrancais" },
    { titre: "Ce qui vous est le plus difficile en français au travail (plusieurs choix possibles)", choix: ["Lire un planning, un protocole, une fiche de liaison", "Écrire une transmission ou un compte rendu", "Grammaire et vocabulaire", "Comprendre au téléphone ou en visio", "Parler, expliquer, rendre compte"] },
    { titre: "Vos objectifs prioritaires (plusieurs choix possibles)", choix: ["Être plus autonome au travail", "Trouver un emploi dans le secteur", "Évoluer dans mon poste", "Obtenir la certification RS6674", "Démarches personnelles (titre de séjour, naturalisation)"], proposition: true },
  ],
};

function categorieDiplome(d: string): string {
  const x = norm(d);
  if (/etranger/.test(x)) return "Diplôme obtenu à l'étranger";
  if (/sans diplome|aucun diplome/.test(x)) return "Sans diplôme";
  if (/\b(cap|bep)\b/.test(x)) return "CAP / BEP";
  if (/\b(licence|master|doctorat|bachelor|but|ingenieur)\b|bac [3-8]|niveau [6-8]/.test(x)) return "Bac +3 et plus";
  if (/\b(bts|dut|deug|deust)\b|bac 2|niveau 5/.test(x)) return "Bac +2";
  if (/\bbac\b|baccalaureat|niveau 4/.test(x)) return "Baccalauréat";
  return "";
}

/** Proposed objectives only; no invented status, experience, diploma, disability or validation. */
export function objectifsProposesKassiopee(parcours: Parcours, rang: number): string[] {
  const choix = specifiques[parcours].find(q => q.proposition)!.choix;
  const elegibles = parcours === "fle" ? choix.slice(0, 4) : choix;
  // Enumerate distinct non-empty subsets instead of repeating a fixed pair every few learners.
  const masque = 1 + Math.max(0, Math.floor(rang)) % (2 ** elegibles.length - 1);
  return elegibles.filter((_, i) => (masque & (1 << i)) !== 0);
}

/** True when every day of the learner's session falls on a weekday (the session itself, not a guess about the person). */
function sessionEnSemaine(debut: string, fin: string): boolean {
  const lire = (v: string) => { const m = formatDate(v).match(/^(\d{2})\/(\d{2})\/(\d{4})$/); return m ? new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1])) : null; };
  const d = lire(debut), f = lire(fin || debut);
  if (!d || !f || f < d) return false;
  // Long sessions necessarily span weekends: only the two ends are checked then.
  if ((f.getTime() - d.getTime()) / 864e5 > 6) return d.getDay() % 6 !== 0 && f.getDay() % 6 !== 0;
  for (const j = new Date(d); j <= f; j.setDate(j.getDate() + 1)) if (j.getDay() % 6 === 0) return false;
  return true;
}

const MULTI = /plusieurs choix|reseaux sociaux|outils deja|disponibilites|equipement|type de vente/;
/** Key under which a learner's ticked answers are stored in the fiche (StagiaireInfo.besoinsReponses). */
export const cleQuestionKassiopee = (titre: string) => norm(titre);
/** The marketing pathway serves RS7692 and RS6702: the certification objective names the formation's own code. */
const certif = (f: FormationInfo) => (c: string) => /\bRS6702\b/i.test(f.codeRNCP || "") ? c.replace("RS7692", "RS6702") : c;
function questionsKassiopee(parcours: Parcours, f: FormationInfo): Question[] {
  return [...commun, ...specifiques[parcours].map(q => ({ ...q, choix: q.choix.map(certif(f)) })), financement, handicap, disponibilites, ...(hasDistanciel(f) ? [equipement, numerique] : [])];
}
/** Questions the owner ticks in the learner's fiche: those with no dedicated field elsewhere in the fiche. */
export function questionsFicheKassiopee(o: OrganismeInfo, f: FormationInfo): { cle: string; titre: string; choix: string[]; multi: boolean }[] {
  const parcours = parcoursKassiopee(o, f);
  if (!parcours) return [];
  return questionsKassiopee(parcours, f)
    .filter(q => !q.proposition && !["diplome", "financement", "metier", "dureeFrance"].includes(q.champ || ""))
    .map(q => ({ cle: norm(q.titre), titre: q.titre, choix: q.choix, multi: MULTI.test(norm(q.titre)) }));
}

export function genBesoinsKassiopee(o: OrganismeInfo, f: FormationInfo, s: StagiaireInfo, rang: number, reponses: ReponseKassiopee[] = []): string | null {
  const parcours = parcoursKassiopee(o, f);
  if (!parcours || !s) return null;
  const questions = questionsKassiopee(parcours, f);
  let propositions = false;
  const blocs = questions.map((q, i) => {
    const enregistree = reponses.find(r => norm(r.question).replace(/^\d+ /, "") === norm(q.titre) && !!r.reponse?.trim() && !/^(non renseign|[-–—]+$)/i.test(r.reponse.trim()));
    let texte = enregistree?.reponse?.trim() || "";
    let selections: string[] = [];
    // Answers ticked in the learner's fiche: declared data, second only to answers recorded by the LMS.
    const fiche = (s.besoinsReponses?.[norm(q.titre)] || []).filter(v => q.choix.includes(v));
    if (texte) {
      selections = q.choix.filter(c => norm(texte) === norm(c) || texte.split(/[;\n|]+/).some(v => norm(v.replace(/^[☒☐]\s*/, "")) === norm(c)));
      // Diploma declarations can be detailed (e.g. BTS), not only checkbox labels.
      if (q.champ === "diplome" && !selections.length) selections = [categorieDiplome(texte)].filter(Boolean);
    } else if (fiche.length) {
      selections = fiche;
    } else if (parcours === "fle" && q.champ === "niveauFrancais") {
      // A2 declared by the owner for KASSIOPEE FLE; recorded learner answers still win above.
      selections = ["A2"];
    } else if (q.champ === "diplome" && s.diplome?.trim()) {
      texte = s.diplome.trim(); selections = [categorieDiplome(texte)].filter(Boolean);
    } else if (q.champ === "financement" && s.financeur?.trim()) {
      const type = normaliserFinanceur(s.financeur);
      selections = [type === "CPF" ? q.choix[0] : type === "OPCO" || type === "Employeur" ? q.choix[1] : type === "France Travail" ? q.choix[2] : type === "Personnel" ? q.choix[3] : q.choix[4]];
      texte = s.financeur;
    } else if (q.champ === "handicap" && s.rqth === "non") {
      selections = ["Non"];
    } else if (q.champ === "handicap" && s.rqth === "oui") {
      texte = "RQTH déclarée ; besoin d'adaptation à préciser avec la référente handicap.";
    } else if (q.champ === "metier" && s.poste?.trim()) {
      texte = s.poste.trim(); selections = q.choix.filter(c => norm(c) === norm(texte) || norm(c).replace(/ e /g, " ").replace(/ ve /g, " ").replace(/ e$| ve$/g, "").trim() === norm(texte).replace(/e$/, ""));
      // A declared job outside the list is the learner's « Autre », written out below.
      if (!selections.length) selections = ["Autre"];
    } else if (q.champ === "dureeFrance" && s.dureeEnFrance?.trim()) {
      selections = q.choix.filter(c => norm(c) === norm(s.dureeEnFrance));
    } else if (q.champ === "disponibilites" && sessionEnSemaine(getStagiaireDateDebut(s, f), getStagiaireDateFin(s, f))) {
      // The learner is enrolled in a weekday daytime session: this is the session's schedule, not a personal guess.
      selections = ["En journée en semaine"];
    } else if (q.champ === "equipement") {
      // Standing owner rule for distance training: connection and computer are verified before entry (memory needs-assessment).
      selections = ["Ordinateur", "Connexion Internet stable"];
    } else if (q.proposition) {
      // Proposals stored on the fiche (e.g. imported from the owner's own proposal files) replace the rank-based ones; still labelled as proposals.
      const stockes = (s.objectifsProposes || []).filter(v => q.choix.includes(v));
      selections = stockes.length ? stockes : objectifsProposesKassiopee(parcours, rang).map(certif(f)); propositions = true;
    }
    const propose = q.proposition && !enregistree && !fiche.length;
    return `<div style="page-break-inside:avoid;margin:14px 0"><p style="margin:0 0 6px;color:#252457"><strong>${i + 1}. ${esc(q.titre)}</strong></p>${propose ? '<p style="margin:4px 0;font-size:11px"><em>Objectifs proposés.</em></p>' : ""}${q.choix.map(c => `<p style="margin:3px 0 3px 18px">${selections.includes(c) ? "☒" : "☐"} ${esc(c)}</p>`).join("")}${texte && !q.choix.some(c => norm(c) === norm(texte)) ? `<p style="margin:6px 0 0 18px">${esc(texte)}</p>` : ""}</div>`;
  });
  const debut = getStagiaireDateDebut(s, f), fin = getStagiaireDateFin(s, f);
  const date = dateLongue(getDateAnalyseBesoins(debut));
  const remarques = reponses.find(r => /autres attentes|remarques/i.test(r.question || ""))?.reponse?.trim();
  const analyse = reponses.find(r => norm(r.question).startsWith("analyse de la referente pedagogique"))?.reponse?.trim();
  // Owner rule for KASSIOPEE: the pedagogical referent's analysis always validates entry, with adaptations.
  const analyseCochee = ["Prérequis vérifiés, entrée en formation validée", "Entrée validée avec adaptations"];
  const identite = `<table border="1" cellpadding="6" cellspacing="0" style="border-collapse:collapse;width:100%"><tr><td>Nom et prénom</td><td>${esc(`${s.nom} ${s.prenom}`.trim())}</td></tr>${s.telephone?.trim() || s.email?.trim() ? `<tr><td>${s.telephone?.trim() ? "Téléphone / e-mail" : "E-mail"}</td><td>${esc([s.telephone?.trim(), s.email?.trim()].filter(Boolean).join(" / "))}</td></tr>` : ""}<tr><td>Dates de la session</td><td>${debut ? `Du ${dateLongue(debut)}` : ""}${fin ? ` au ${dateLongue(fin)}` : ""}</td></tr><tr><td>Date de préparation</td><td>${date}</td></tr></table>`;
  return buildDocument({ org: o, title: "ÉVALUATION DES BESOINS", subtitle: `${f.intitule}${f.codeRNCP && !f.intitule.includes(f.codeRNCP) ? ` (${f.codeRNCP})` : ""}`, extraHtml: `<p style="text-align:center;font-style:italic">${esc(getDisplayDuree(f, [s]))} – ${esc(f.modalites)}</p><p>À compléter par le / la stagiaire avant l'entrée en formation. Cochez la ou les cases qui vous correspondent.</p>${propositions ? '<p><strong>Objectifs proposés :</strong> les objectifs cochés sont des propositions, pas des réponses recueillies. Les autres cases reprennent uniquement les données déclarées et les réponses enregistrées.</p>' : ""}${identite}${blocs.slice(0, 4).join("")}<div style="page-break-before:always"></div>${blocs.slice(4, parcours === "fle" ? 10 : 11).join("")}<div style="page-break-before:always"></div>${blocs.slice(parcours === "fle" ? 10 : 11).join("")}<h3>${questions.length + 1}. Autres attentes ou remarques</h3><p>${esc(remarques || "")}</p><h3>Analyse de la référente pédagogique${o.responsablePedagogique ? ` (${esc(o.responsablePedagogique)})` : ""}</h3>${["Prérequis vérifiés, entrée en formation validée", "Entrée validée avec adaptations", "Réorientation proposée vers"].map(c => `<p>${analyseCochee.includes(c) ? "☒" : "☐"} ${esc(c)}</p>`).join("")}${analyse && !/^(prerequis verifies|entree validee|reorientation proposee)/.test(norm(analyse)) ? `<p>${esc(analyse)}</p>` : ""}<p>Fait à ${esc(o.ville)}, le ${date}</p><p><strong>Signature et cachet de la référente pédagogique :</strong> ${esc(o.responsablePedagogique)}</p>${cachetDirigeantHtml(o)}` });
}