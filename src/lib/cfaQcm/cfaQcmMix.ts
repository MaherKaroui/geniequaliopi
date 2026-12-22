/**
 * Exercices CFA (IND 11) alternant mises en situation et QCM pour le BAC PRO Métiers de la logistique
 * (RNCP40687) et le CAP Déménageur sur VUL (RNCP37895) : dans chaque matière, exercices 1, 3, 5 = mise en
 * situation (contenu des presets), exercices 2 et 4 = QCM de 10 questions. L'ordre des propositions, les
 * cases cochées (0 à 2 erreurs) et la note dépendent de l'apprenti : deux apprentis n'ont pas la même copie.
 */
import type { CFAQcmMatiere, CFAQuestion } from "./types";
import { MDL40687_QCM_PRO } from "./mdl40687QcmPro";
import { MDL40687_QCM_GEN } from "./mdl40687QcmGen";
import { CAPDEM37895_QCM_PRO } from "./capDem37895QcmPro";
import { CAPDEM37895_QCM_GEN } from "./capDem37895QcmGen";
import { isMDL40687Formation } from "../mdl40687Humanized";
import { isCAPDEM37895Formation } from "../capDem37895Humanized";

export { cfaMixTypeExercice, isCFAQcmMixFormation } from "./cfaQcmMixType";

export const MDL40687_QCM_MATIERES: CFAQcmMatiere[] = [...MDL40687_QCM_PRO, ...MDL40687_QCM_GEN];
export const CAPDEM37895_QCM_MATIERES: CFAQcmMatiere[] = [...CAPDEM37895_QCM_PRO, ...CAPDEM37895_QCM_GEN];

const norm = (t: string) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");

function banque(intitule?: string, code?: string): CFAQcmMatiere[] | null {
  if (isMDL40687Formation(intitule, code)) return MDL40687_QCM_MATIERES;
  if (isCAPDEM37895Formation(intitule, code)) return CAPDEM37895_QCM_MATIERES;
  return null;
}

function matiereQcm(liste: CFAQcmMatiere[], titre: string): CFAQcmMatiere | undefined {
  const n = norm(titre);
  if (!n) return undefined;
  return liste.find((m) => norm(m.matiere) === n) || liste.find((m) => norm(m.matiere).startsWith(n) || n.startsWith(norm(m.matiere)));
}

/** Graine stable propre à l'apprenti (FNV-1a). */
function graine(...parts: (string | number)[]): number {
  let h = 2166136261;
  for (const ch of parts.join("|")) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const virgule = (n: number) => String(n).replace(".", ",");
const lettre = (i: number) => String.fromCharCode(65 + i);
const td = (t: string, extra = "text-align:center") => `<td style="border:1px solid #ccc;padding:3px 5px;${extra}">${t}</td>`;
const th = (t: string, extra = "") => `<th style="border:1px solid #ccc;padding:3px 5px;${extra}">${t}</th>`;

export interface CFAApprenti { prenom?: string; nom?: string }

export interface CFAQcmExercice {
  type: "qcm";
  titre: string;
  /** Sujet, cases cochées, score, note et corrigé réservé au formateur. */
  html: string;
  /** Note sur 5 (score / 2), null tant que l'exercice n'est pas réalisé. */
  note: number | null;
  /** Bonnes réponses de l'apprenti sur 10, null tant que l'exercice n'est pas réalisé. */
  score: number | null;
}

function qcmHtml(questions: CFAQuestion[], num: number, matiere: string, seed: number, termine: boolean): CFAQcmExercice {
  // Ordre des propositions propre à l'apprenti (sujet A/B/C…), bonne réponse suivie après mélange.
  const ordres = questions.map((_, qi) => [0, 1, 2, 3].sort((a, b) => graine(seed, matiere, num, qi, "opt", a) - graine(seed, matiere, num, qi, "opt", b)));
  const bonnes = questions.map((q, qi) => ordres[qi].indexOf(q.r));
  // 0 à 2 erreurs selon l'apprenti, sur des questions et avec des mauvaises réponses qui lui sont propres.
  const nbErreurs = [0, 1, 1, 2, 1, 0, 2, 1][graine(seed, "err", num, matiere) % 8];
  const tirage = questions.map((_, i) => i).sort((a, b) => graine(seed, matiere, num, a) - graine(seed, matiere, num, b));
  const fausses = new Set(tirage.slice(0, nbErreurs));
  const reponses = questions.map((_, i) => {
    if (!fausses.has(i)) return bonnes[i];
    const autres = [0, 1, 2, 3].filter((o) => o !== bonnes[i]);
    return autres[graine(seed, "faux", num, matiere, i) % autres.length];
  });
  const score = termine ? reponses.filter((r, i) => r === bonnes[i]).length : null;
  const note = score === null ? null : score / 2;

  let html = `<h3>Exercice ${num} — QCM de ${questions.length} questions</h3>
    <p><em>Une seule bonne réponse par question. 1 point par bonne réponse.</em></p>`;
  questions.forEach((q, qi) => {
    html += `<p><strong>${qi + 1}. ${esc(q.q)}</strong></p><ul style="list-style:none;padding-left:12px">`;
    ordres[qi].forEach((oi, pos) => {
      const coche = termine && reponses[qi] === pos;
      html += `<li>${coche ? "&#9745;" : "&#9744;"} ${lettre(pos)}) ${coche ? `<strong>${esc(q.o[oi])}</strong>` : esc(q.o[oi])}</li>`;
    });
    html += `</ul>`;
  });
  html += `<p><strong>Score :</strong> ${score === null ? "_____" : score} / ${questions.length} — <strong>Note :</strong> ${note === null ? "_____" : virgule(note)} / 5</p>
    <h4>Corrigé (réservé au formateur)</h4>
    <table style="width:100%;border-collapse:collapse;font-size:11px"><tr>${th("Q")}${th("Réponse")}${termine ? th("Apprenti(e)") : ""}${th("Explication", "text-align:left")}</tr>${questions
      .map((q, i) => `<tr>${td(String(i + 1))}${td(lettre(bonnes[i]))}${termine ? td(`${lettre(reponses[i])} ${reponses[i] === bonnes[i] ? "✓" : "✗"}`) : ""}${td(esc(q.e), "")}</tr>`)
      .join("")}</table>`;
  return { type: "qcm", titre: `QCM de ${questions.length} questions`, html, note, score };
}

/**
 * QCM de l'exercice `exInMatiere` (1 ou 3, soit les exercices 2 et 4) de la matière pour l'apprenti `s`.
 * Null si la formation n'est pas concernée, si l'exercice est une mise en situation ou si la matière est inconnue.
 */
export function getCFAQcmMixExercice(
  intitule: string | undefined,
  code: string | undefined,
  matiereTitre: string,
  exInMatiere: number,
  s: CFAApprenti,
  termine: boolean,
): CFAQcmExercice | null {
  const liste = banque(intitule, code);
  if (!liste || (exInMatiere !== 1 && exInMatiere !== 3)) return null;
  const m = matiereQcm(liste, matiereTitre);
  if (!m) return null;
  const seed = graine(s.prenom || "", s.nom || "");
  return qcmHtml(m.qcm[(exInMatiere - 1) / 2], exInMatiere + 1, m.matiere, seed, termine);
}
