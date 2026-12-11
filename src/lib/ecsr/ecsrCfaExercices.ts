/**
 * Exercices CFA du TP ECSR (IND 11) : dans chaque matière, mises en situation pratiques illustrées
 * (exercices 1, 3, 5) et QCM de 10 questions (exercices 2 et 4). La copie, les cases cochées et la
 * note dépendent de l'apprenti : deux apprentis n'ont pas la même copie.
 */
import type { ECSRMatiereExercices, ECSRPratique, ECSRQuestion, ECSRVisuelKey } from "./types";
import { ECSR_MATIERES_A } from "./matieresA";
import { ECSR_MATIERES_B } from "./matieresB";
import { ECSR_MATIERES_C } from "./matieresC";
import { ECSR_VISUELS } from "./visuels";
import { ecsrTypeExercice } from "./ecsrType";

export { ecsrTypeExercice, isTPECSR } from "./ecsrType";

export const ECSR_MATIERES: ECSRMatiereExercices[] = [...ECSR_MATIERES_A, ...ECSR_MATIERES_B, ...ECSR_MATIERES_C];

const norm = (t: string) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z]/g, "");

function matiereECSR(titre: string): ECSRMatiereExercices | undefined {
  const n = norm(titre);
  return ECSR_MATIERES.find((m) => norm(m.matiere) === n) || ECSR_MATIERES.find((m) => n && (norm(m.matiere).startsWith(n) || n.startsWith(norm(m.matiere))));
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

// Les copies parlent de l’élève au masculin (« il ») : prénoms masculins seulement.
const ELEVES = ["Yanis", "Noah", "Rayan", "Adam", "Mathis", "Ilyes", "Lucas", "Sami", "Théo", "Karim", "Hugo", "Malik"];

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const virgule = (n: number) => String(n).replace(".", ",");

function figure(key: ECSRVisuelKey, legende?: string): string {
  const v = ECSR_VISUELS[key];
  if (!v) return "";
  const leg = legende || v.legende;
  return `<div style="margin:10px 0;page-break-inside:avoid;text-align:center"><img src="${v.src}" alt="${esc(leg)}" width="${v.largeur}" height="${v.hauteur}" style="max-width:${v.largeur}px;max-height:${v.hauteur}px;border:1px solid #cbd5e0" /><p style="font-size:9pt;font-style:italic;color:#475569;margin:4px 0 0">${esc(leg)}</p></div>`;
}

export interface ECSRApprenti { prenom?: string; nom?: string; entreprise?: string }

export interface ECSRExerciceCFA {
  type: "qcm" | "pratique";
  titre: string;
  /** Sujet, document illustré, copie ou cases cochées, note et corrigé. */
  html: string;
  note: number | null;
}

function pratiqueHtml(p: ECSRPratique, num: number, s: ECSRApprenti, seed: number, termine: boolean): ECSRExerciceCFA {
  // Le livret et la fiche d'observation illustrés nomment leur élève : la copie reprend ce prénom.
  const eleve = p.visuel === "livretREMC" ? "Noah" : p.visuel === "stressApprenant" ? "Yanis" : ELEVES[seed % ELEVES.length];
  const perso = (t: string) => t
    .replace(/\{eleve\}/g, eleve)
    .replace(/\{ae\}/g, s.entreprise || "mon auto-école")
    .replace(/\{prenom\}/g, s.prenom || "");
  let html = `<h3>Exercice ${num} — Mise en situation : ${esc(p.titre)}</h3>
    <p><strong>Situation :</strong> ${esc(perso(p.contexte))}</p>`;
  if (p.visuel) html += figure(p.visuel, p.legendeVisuel);
  html += `<p><strong>Travail demandé :</strong></p><ol>${p.consignes.map((c) => `<li>${esc(c)}</li>`).join("")}</ol>`;
  html += `<p><strong>Réponse de l'apprenti(e) :</strong></p>`;
  // Note de 3,5 à 5 selon l'apprenti et l'exercice.
  const note = termine ? [3.5, 4, 4, 4.5, 4.5, 5][graine(seed, "note", num, p.titre) % 6] : null;
  if (termine) {
    const parties = p.copie.map((variantes, i) => {
      const v = variantes[graine(seed, p.titre, i) % 3];
      return `<p><strong>${i + 1}.</strong> ${esc(perso(v))}</p>`;
    });
    html += `<div style="border:1px solid #ccc;padding:12px;background:#f9f9f9;line-height:1.6">${parties.join("")}</div>`;
  } else {
    html += p.consignes.map((_, i) => `<p><strong>${i + 1}.</strong></p><div style="border:1px solid #ccc;min-height:80px;padding:8px">&#160;</div>`).join("");
  }
  html += `<p><strong>Note :</strong> ${note === null ? "_____" : virgule(note)} / 5</p>
    <h4>Corrigé type (réservé au formateur)</h4><ul>${p.corrige.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`;
  return { type: "pratique", titre: p.titre, html, note };
}

function qcmHtml(questions: ECSRQuestion[], num: number, matiere: string, seed: number, termine: boolean): ECSRExerciceCFA {
  // 0 à 2 erreurs selon l'apprenti, sur des questions et avec des mauvaises réponses qui lui sont propres.
  const nbErreurs = [0, 1, 1, 2, 1, 0, 2, 1][graine(seed, "err", num, matiere) % 8];
  const ordre = questions.map((_, i) => i).sort((a, b) => graine(seed, matiere, num, a) - graine(seed, matiere, num, b));
  const fausses = new Set(ordre.slice(0, nbErreurs));
  const reponses = questions.map((q, i) => {
    if (!fausses.has(i)) return q.bonne;
    const autres = [0, 1, 2, 3].filter((o) => o !== q.bonne);
    return autres[graine(seed, "faux", num, i) % autres.length];
  });
  const score = termine ? reponses.filter((r, i) => r === questions[i].bonne).length : null;
  const visuels = [...new Set(questions.map((q) => q.visuel).filter(Boolean))] as ECSRVisuelKey[];

  let html = `<h3>Exercice ${num} — QCM de 10 questions</h3>
    <p><em>Une seule bonne réponse par question. 1 point par bonne réponse.</em></p>`;
  visuels.forEach((k, i) => {
    html += `<p><strong>Document ${i + 1}</strong></p>${figure(k)}`;
  });
  questions.forEach((q, qi) => {
    const doc = q.visuel ? ` <em>(document ${visuels.indexOf(q.visuel) + 1})</em>` : "";
    html += `<p><strong>${qi + 1}. ${esc(q.question)}</strong>${doc}</p><ul style="list-style:none;padding-left:12px">`;
    q.options.forEach((opt, oi) => {
      const coche = termine && reponses[qi] === oi;
      html += `<li>${coche ? "&#9745;" : "&#9744;"} ${String.fromCharCode(65 + oi)}) ${coche ? `<strong>${esc(opt)}</strong>` : esc(opt)}</li>`;
    });
    html += `</ul>`;
  });
  const note = score === null ? null : score / 2;
  html += `<p><strong>Score :</strong> ${score === null ? "_____" : score} / 10 — <strong>Note :</strong> ${note === null ? "_____" : virgule(note)} / 5</p>
    <h4>Corrigé (réservé au formateur)</h4>
    <table style="width:100%;border-collapse:collapse;font-size:11px"><tr><th style="border:1px solid #ccc;padding:3px 5px">Q</th><th style="border:1px solid #ccc;padding:3px 5px">Réponse</th>${termine ? `<th style="border:1px solid #ccc;padding:3px 5px">Apprenti(e)</th>` : ""}<th style="border:1px solid #ccc;padding:3px 5px;text-align:left">Explication</th></tr>${questions.map((q, i) => `<tr><td style="border:1px solid #ccc;padding:3px 5px;text-align:center">${i + 1}</td><td style="border:1px solid #ccc;padding:3px 5px;text-align:center">${String.fromCharCode(65 + q.bonne)}</td>${termine ? `<td style="border:1px solid #ccc;padding:3px 5px;text-align:center">${String.fromCharCode(65 + reponses[i])} ${reponses[i] === q.bonne ? "✓" : "✗"}</td>` : ""}<td style="border:1px solid #ccc;padding:3px 5px">${esc(q.explication)}</td></tr>`).join("")}</table>`;
  return { type: "qcm", titre: "QCM de 10 questions", html, note };
}

/**
 * Exercice `exInMatiere` (0 à 4) de la matière `matiereTitre` pour l'apprenti `s`.
 * `termine` : la date de l'exercice est passée, la copie et la note sont remplies.
 */
export function getECSRExerciceCFA(matiereTitre: string, exInMatiere: number, s: ECSRApprenti, termine: boolean): ECSRExerciceCFA | null {
  const m = matiereECSR(matiereTitre);
  if (!m || exInMatiere < 0 || exInMatiere > 4) return null;
  const seed = graine(s.prenom || "", s.nom || "");
  const num = exInMatiere + 1;
  return ecsrTypeExercice(exInMatiere) === "qcm"
    ? qcmHtml(m.qcm[(exInMatiere - 1) / 2], num, m.matiere, seed, termine)
    : pratiqueHtml(m.pratiques[exInMatiere / 2], num, s, seed, termine);
}
