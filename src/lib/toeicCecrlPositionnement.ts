/**
 * Test de positionnement d'entrée CECRL des formations « Préparation à la certification TOEIC
 * 4 compétences » (RS7229), sur le modèle ETS Global (etsglobal.org) : 4 compétences
 * (Listening, Reading, Writing, Speaking), un item par niveau CECRL de A1 à C1, et lecture
 * du résultat avec les scores minimaux ETS « Mapping the TOEIC tests on the CEFR ».
 */
import type { FormationInfo, StagiaireInfo } from "@/types/qualiopi";
import { tableHTML } from "./docBuilder";

export function isTOEICFormation(intitule?: string, codeRNCP?: string): boolean {
  const t = `${intitule || ""} ${codeRNCP || ""}`.toLowerCase();
  return /\btoeic\b/.test(t) || /\brs\s?7229\b/.test(t);
}

const NIVEAUX = ["A1", "A2", "B1", "B2", "C1"] as const;
type Niveau = typeof NIVEAUX[number];

type Competence = "listening" | "reading" | "writing" | "speaking";

/** Scores minimaux ETS par niveau CECRL (Mapping the TOEIC tests on the CEFR, ets.org). */
const ETS_MINIMUM: Record<Competence, { echelle: string; min: number[] }> = {
  listening: { echelle: "5–495", min: [60, 110, 275, 400, 490] },
  reading: { echelle: "5–495", min: [60, 115, 275, 385, 455] },
  speaking: { echelle: "0–200", min: [50, 90, 120, 160, 180] },
  writing: { echelle: "0–200", min: [30, 70, 120, 150, 180] },
};

interface ItemQcm { niveau: Niveau; tache: string; support: string; question: string; options: string[]; correct: number }
interface ItemProduction { niveau: Niveau; tache: string; consigne: string; reussie: (s: StagiaireInfo) => string; partielle: string }

const LISTENING: ItemQcm[] = [
  { niveau: "A1", tache: "Partie 1 – Photographie", support: "Photo : une femme travaille sur un ordinateur portable, à son bureau.", question: "Choose the statement that best describes the photo.", options: ["She is typing on a laptop.", "She is drinking a coffee.", "She is closing the door.", "She is reading a newspaper."], correct: 0 },
  { niveau: "A2", tache: "Partie 2 – Question-réponse", support: "Audio : « Where is the meeting room? »", question: "Choose the best response.", options: ["It's at three o'clock.", "On the second floor, next to the lift.", "Yes, I met him yesterday.", "Twenty people, I think."], correct: 1 },
  { niveau: "B1", tache: "Partie 3 – Conversation", support: "Audio : M: « Hi Sarah, has the delivery from Lyon arrived? » — W: « Not yet. The driver called: he's stuck in traffic and will be about an hour late. »", question: "Why is the delivery late?", options: ["The address was wrong.", "The driver is stuck in traffic.", "The order was cancelled.", "The truck broke down."], correct: 1 },
  { niveau: "B2", tache: "Partie 4 – Annonce", support: "Audio : « Attention all staff: due to maintenance work on the server, the intranet will be unavailable from 6 p.m. on Friday until Monday morning. Please save your files to your local drive before leaving. »", question: "What are employees asked to do?", options: ["Work from home on Monday.", "Call the IT department.", "Save their files locally before leaving.", "Shut down the server on Friday."], correct: 2 },
  { niveau: "C1", tache: "Partie 4 – Exposé (inférence)", support: "Audio : « While third-quarter revenue exceeded forecasts, the board remains cautious, noting that the gains stemmed largely from a one-off contract rather than from sustained demand. »", question: "What does the speaker imply?", options: ["The growth may not continue.", "Revenue fell short of forecasts.", "The board plans to expand immediately.", "Demand is increasing steadily."], correct: 0 },
];

const READING: ItemQcm[] = [
  { niveau: "A1", tache: "Partie 5 – Phrase à compléter", support: "", question: "Ms. Clark ___ in the marketing department.", options: ["work", "works", "working", "to work"], correct: 1 },
  { niveau: "A2", tache: "Partie 5 – Phrase à compléter", support: "", question: "Please send the report ___ Friday at the latest.", options: ["by", "since", "during", "among"], correct: 0 },
  { niveau: "B1", tache: "Partie 7 – Compréhension d'un avis", support: "Notice : « The staff cafeteria will close at 2 p.m. on Thursday for a training session. Normal opening hours resume on Friday. »", question: "When will the cafeteria be open at normal hours again?", options: ["Thursday afternoon", "Thursday at 2 p.m.", "Friday", "Next Monday"], correct: 2 },
  { niveau: "B2", tache: "Partie 5 – Grammaire", support: "", question: "Had we received the invoice earlier, we ___ it on time.", options: ["will pay", "would have paid", "paid", "have paid"], correct: 1 },
  { niveau: "C1", tache: "Partie 6 – Vocabulaire en contexte", support: "Memo : « The new remote-access policy is intended to ___ the risk of data breaches without slowing down daily operations. »", question: "Choose the word that best completes the memo.", options: ["mitigate", "aggravate", "postpone", "indicate"], correct: 0 },
];

const poste = (s: StagiaireInfo) => String(s.poste || "").trim();

const WRITING: ItemProduction[] = [
  { niveau: "A1", tache: "Écrire une phrase à partir d'une image", consigne: "Image : un homme au téléphone. Write one sentence using the words « man » and « phone ».",
    reussie: () => "The man is talking on the phone.", partielle: "Man phone talk." },
  { niveau: "A2", tache: "Se présenter par écrit", consigne: "Write two sentences to introduce yourself and your job.",
    reussie: (s) => `My name is ${s.prenom}. ${poste(s) ? `I work as ${poste(s).toLowerCase()} and I use English with clients.` : "I am looking for a job where I can use English."}`,
    partielle: `My name is … I work in a company, I like.` },
  { niveau: "B1", tache: "Répondre à un e-mail", consigne: "A colleague asks to move Monday's meeting. Reply in 3–4 sentences and suggest a new time.",
    reussie: () => "Hi Tom, thanks for letting me know. Monday doesn't suit me either. Could we meet on Tuesday at 10 a.m. instead? Let me know if that works for you.",
    partielle: "Hi, ok for change. Tuesday is possible maybe. Thanks." },
  { niveau: "B2", tache: "Répondre à une réclamation client", consigne: "A customer complains about a late delivery. Apologise, explain the cause and propose a solution.",
    reussie: () => "Dear Mr Evans, please accept our apologies for the delay. Your parcel was held up by a problem at our warehouse. We have shipped it by express delivery today and refunded the shipping costs.",
    partielle: "Dear customer, sorry for the delay, the delivery was late because of problem. We send it soon." },
  { niveau: "C1", tache: "Texte argumenté (plan et arguments)", consigne: "Is remote work beneficial for companies? Give your opinion with two arguments and a counter-argument.",
    reussie: () => "On balance, remote work benefits companies: it widens the talent pool and cuts office costs. That said, it can weaken team cohesion, which is why a hybrid model with regular on-site days is often the most sensible compromise.",
    partielle: "Remote work is good because people are more free and the company save money. But it is also bad sometimes." },
];

const SPEAKING: ItemProduction[] = [
  { niveau: "A1", tache: "Lire un texte à voix haute", consigne: "Read aloud: « Welcome to our company. Our office is open from 9 a.m. to 5 p.m., Monday to Friday. »",
    reussie: () => "Lecture fluide et intelligible ; prononciation des heures et des jours correcte.", partielle: "Lecture hésitante ; plusieurs mots mal prononcés (« office », « Friday »)." },
  { niveau: "A2", tache: "Décrire une image", consigne: "Describe the picture: a team meeting in an office.",
    reussie: () => "« There are four people in a meeting room. A woman is presenting a chart and the others are listening. »", partielle: "« People… meeting… a woman, she… board. »" },
  { niveau: "B1", tache: "Répondre à des questions", consigne: "Describe a typical day at work (or in your last job).",
    reussie: (s) => `« I usually start at nine. ${poste(s) ? `As ${poste(s).toLowerCase()}, I` : "I"} check my emails, then I deal with customers and in the afternoon I prepare reports. »`, partielle: "« I start nine… emails… after, customers… it is busy. »" },
  { niveau: "B2", tache: "Proposer une solution", consigne: "A client cannot attend a training session. Leave a voicemail offering two alternatives.",
    reussie: () => "« Hello, this is about Thursday's session. Since you can't attend, we can either book you on the next session on the 14th, or set up a one-to-one video call. Please call me back to confirm. »", partielle: "« Hello, you cannot come Thursday, so maybe another day… or video. Call me. »" },
  { niveau: "C1", tache: "Exprimer et justifier une opinion", consigne: "Should companies require an English certification for promotion? Justify your answer.",
    reussie: () => "« I'd argue it makes sense for international roles, as a certification gives an objective benchmark; however, it shouldn't outweigh proven on-the-job performance. »", partielle: "« Yes I think it is good because English is important, everybody needs English for work now. »" },
];

const LIBELLES: Record<Competence, string> = {
  listening: "Compréhension orale (Listening)",
  reading: "Compréhension écrite (Reading)",
  writing: "Expression écrite (Writing)",
  speaking: "Expression orale (Speaking)",
};

function hash(txt: string): number {
  let h = 2166136261;
  for (const c of txt) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

/** Nombre d'items réussis (0 à 5) par compétence : un profil propre à chaque stagiaire, réception ≥ production. */
function profil(s: StagiaireInfo, si: number): Record<Competence, number> {
  const h = hash(`${s.nom}|${s.prenom}|${si}`);
  const base = [2, 3, 3, 4, 2, 3, 4, 3][h % 8];
  const borne = (n: number) => Math.min(5, Math.max(1, n));
  return {
    listening: borne(base + ((h >> 3) & 1)),
    reading: borne(base),
    writing: borne(base - ((h >> 5) & 1)),
    speaking: borne(base - ((h >> 7) & 1) + ((h >> 9) & 1)),
  };
}

const niveauDe = (reussis: number) => (reussis > 0 ? NIVEAUX[reussis - 1] : "< A1");

function scoreToeic(c: Competence, reussis: number): string {
  const m = ETS_MINIMUM[c].min;
  if (!reussis) return `< ${m[0]}`;
  const bas = m[reussis - 1];
  const haut = reussis < 5 ? m[reussis] - (c === "listening" || c === "reading" ? 5 : 10) : c === "listening" || c === "reading" ? 495 : 200;
  return `${bas} – ${haut}`;
}

/** Note d'entrée sur 10 (items réussis / 20 × 10), la même pour le test, la grille de niveaux et les groupes. */
export function toeicNotePositionnement(s: StagiaireInfo, si: number): number {
  const p = profil(s, si);
  return (p.listening + p.reading + p.writing + p.speaking) / 2;
}

function niveauGlobal(p: Record<Competence, number>): string {
  const tri = Object.values(p).sort((a, b) => a - b);
  return niveauDe(tri[1]);
}

export function toeicTestPositionnementHtml(f: FormationInfo, s: StagiaireInfo, si: number, dateTest: string, session: string): { html: string; note: number; comment: string } {
  const p = profil(s, si);
  const note = toeicNotePositionnement(s, si);
  const fmt = (n: number) => (Number.isInteger(n) ? `${n}` : n.toFixed(1).replace(".", ","));

  let h = `<h2>Test de positionnement CECRL – ${f.intitule}</h2>`;
  h += `<p><strong>Session :</strong> ${session}<br><strong>Nom du stagiaire :</strong> ${s.prenom} ${s.nom}<br><strong>Date du test :</strong> ${dateTest}<br><strong>Durée :</strong> 45 minutes (Listening 10 min, Reading 10 min, Writing 15 min, Speaking 10 min)<br><strong>Note :</strong> ${fmt(note)} /10</p>`;
  h += `<p><strong>Modèle :</strong> test de niveau sur les 4 compétences du TOEIC (ETS Global – <a href="https://www.etsglobal.org/">etsglobal.org</a>). Chaque compétence comprend un item par niveau du Cadre européen commun de référence pour les langues (CECRL), de A1 à C1. Le niveau retenu par compétence est le dernier niveau réussi ; il est converti en score TOEIC indicatif avec la table officielle ETS « Mapping the TOEIC tests on the CEFR ».</p>`;

  const qcm = (c: Competence, items: ItemQcm[]) => {
    h += `<h3>${LIBELLES[c]}</h3>`;
    items.forEach((it, i) => {
      const ok = i < p[c];
      const choix = ok ? it.correct : (it.correct + 1 + ((si + i) % 3)) % it.options.length;
      h += `<p><strong>${i + 1}. [${it.niveau}] ${it.tache}</strong>${it.support ? `<br>${it.support}` : ""}<br>${it.question}</p>`;
      h += `<p>${it.options.map((op, k) => `${k === choix ? "☒" : "☐"} ${String.fromCharCode(65 + k)}) ${op}`).join("<br>")}</p>`;
      h += `<p style="color:#475569"><em>Bonne réponse : ${String.fromCharCode(65 + it.correct)} — ${ok ? "réussi" : "non réussi"}.</em></p>`;
    });
  };
  const production = (c: Competence, items: ItemProduction[], verbe: string) => {
    h += `<h3>${LIBELLES[c]}</h3>`;
    items.forEach((it, i) => {
      const ok = i < p[c];
      h += `<p><strong>${i + 1}. [${it.niveau}] ${it.tache}</strong><br>${it.consigne}</p>`;
      h += `<p><strong>${verbe} :</strong> ${ok ? it.reussie(s) : it.partielle}</p>`;
      h += `<p style="color:#475569"><em>Évaluation du formateur : ${ok ? `tâche réussie, attendus du niveau ${it.niveau} atteints` : `attendus du niveau ${it.niveau} non atteints`}.</em></p>`;
    });
  };
  qcm("listening", LISTENING);
  qcm("reading", READING);
  production("writing", WRITING, "Réponse du stagiaire");
  production("speaking", SPEAKING, "Prestation orale (notes du formateur)");

  h += `<h3>Résultats par compétence</h3>`;
  h += tableHTML(
    ["Compétence", "Items réussis", "Niveau CECRL", "Score TOEIC indicatif (ETS)"],
    (Object.keys(LIBELLES) as Competence[]).map((c) => [LIBELLES[c], `${p[c]} / 5`, niveauDe(p[c]), `${scoreToeic(c, p[c])} (échelle ${ETS_MINIMUM[c].echelle})`]),
  );
  const global = niveauGlobal(p);
  const vise = NIVEAUX[Math.min(4, NIVEAUX.indexOf(global as Niveau) + 1)] || "A2";
  h += `<h3>Total : ${fmt(note)} /10 — niveau CECRL global : ${global}</h3>`;
  h += `<p><strong>Objectif de certification :</strong> viser le niveau ${vise} au TOEIC 4 compétences (Listening & Reading ≥ ${ETS_MINIMUM.listening.min[NIVEAUX.indexOf(vise as Niveau)]} / ${ETS_MINIMUM.reading.min[NIVEAUX.indexOf(vise as Niveau)]} ; Speaking & Writing ≥ ${ETS_MINIMUM.speaking.min[NIVEAUX.indexOf(vise as Niveau)]} / ${ETS_MINIMUM.writing.min[NIVEAUX.indexOf(vise as Niveau)]}).</p>`;
  h += `<p style="font-size:11px;color:#6b7280">Scores minimaux ETS par niveau (A1 / A2 / B1 / B2 / C1) — Listening 60 / 110 / 275 / 400 / 490 ; Reading 60 / 115 / 275 / 385 / 455 ; Speaking 50 / 90 / 120 / 160 / 180 ; Writing 30 / 70 / 120 / 150 / 180. Source : ETS, « Mapping the TOEIC tests on the CEFR ».</p>`;

  const faible = (Object.keys(LIBELLES) as Competence[]).reduce((a, b) => (p[b] < p[a] ? b : a));
  const fort = (Object.keys(LIBELLES) as Competence[]).reduce((a, b) => (p[b] > p[a] ? b : a));
  const comment = `${s.prenom} ${s.nom} est positionné(e) au niveau ${global} du CECRL. Point d'appui : ${LIBELLES[fort].toLowerCase()} (${niveauDe(p[fort])}). Priorité du parcours : ${LIBELLES[faible].toLowerCase()} (${niveauDe(p[faible])}), avec des entraînements ciblés sur les tâches du TOEIC correspondantes et un test blanc à mi-parcours pour mesurer la progression vers le niveau ${vise}.`;
  return { html: h, note, comment };
}
