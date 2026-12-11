/**
 * Capture d'un mail dans la réplique Gmail ou Outlook embarquée (public/mail-sites/).
 * La page est chargée dans une iframe hors écran (même origine), pré-remplie via
 * window.__prefill, agrandie à la hauteur de son contenu puis rendue en PNG
 * (modern-screenshot : rendu fidèle par le navigateur lui-même).
 */
import { domToBlob } from "modern-screenshot";
import { payloadCapture, type ClientMail, type MailAuto } from "./mailsAutomatiques";
import { pause } from "@/lib/arrierePlan";

const LARGEUR = 1400;
const HAUTEUR_MIN = 900;

function chargerIframe(client: ClientMail): Promise<HTMLIFrameElement> {
  return new Promise((resolve, reject) => {
    const f = document.createElement("iframe");
    f.setAttribute("aria-hidden", "true");
    f.style.cssText = `position:fixed;left:-20000px;top:0;width:${LARGEUR}px;height:${HAUTEUR_MIN}px;border:0;visibility:visible;pointer-events:none`;
    const timer = setTimeout(() => reject(new Error("Chargement du modèle de mail trop long")), 20000);
    f.onload = () => {
      clearTimeout(timer);
      const w = f.contentWindow as any;
      if (!w || !w.__prefill) { reject(new Error("Modèle de mail invalide")); return; }
      resolve(f);
    };
    f.src = `/mail-sites/${client}.html?capture=1&t=${Date.now()}`;
    document.body.appendChild(f);
  });
}


/** Compteur Gmail « n sur total » propre au mail (graine : sujet, date, destinataire). */
export function pagerMail(m: MailAuto): string {
  const d = m.date instanceof Date && !isNaN(m.date.getTime()) ? m.date : new Date(0);
  const graine = `${m.subject || ""}|${(m as any).to || ""}|${m.key || ""}`;
  let h = 2166136261;
  for (const ch of graine) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  // le total grandit avec le temps (≈ 1 envoi par jour ouvré depuis 2022)
  const jours = Math.max(0, Math.floor((d.getTime() - Date.UTC(2022, 0, 1)) / 864e5));
  const total = 180 + Math.floor(jours * 0.7) + (h % 97);
  const n = 1 + (h >>> 8) % Math.min(48, total);
  return `${n} sur ${total.toLocaleString("fr-FR")}`;
}

/** Rend un mail en image PNG. `precedents` alimente la liste de gauche d'Outlook. */
export async function captureMail(m: MailAuto, client: ClientMail, precedents: MailAuto[] = [], scale = 1.5, habillage?: { envoyes?: boolean; pager?: string }): Promise<Blob> {
  const iframe = await chargerIframe(client);
  try {
    const w = iframe.contentWindow as any;
    const doc = iframe.contentDocument;
    if (!doc) throw new Error("Modèle de mail inaccessible");
    w.__prefill(payloadCapture(m, client, precedents));
    // habillage optionnel (Gmail) : dossier « Messages envoyés » actif et compteur propre au mail
    if (client === "gmail") {
      // Toujours « Messages envoyés » et un compteur propre à chaque mail
      // (déterministe : même mail → même compteur à chaque export).
      habillage = { envoyes: habillage?.envoyes ?? true, pager: habillage?.pager ?? pagerMail(m) };
      if (habillage.envoyes) {
        const items = Array.from(doc.querySelectorAll(".nav li"));
        items.forEach((li) => li.classList.toggle("active", /Messages envoyés/.test(li.textContent || "")));
        const chip = doc.querySelector('[data-k="chip"]');
        if (chip) chip.textContent = "Messages envoyés";
      }
      const pg = doc.querySelector('[data-k="pager"]');
      if (pg && habillage.pager) pg.textContent = habillage.pager;
    }
    // Outlook : dossier « Éléments envoyés » actif, compteur de non-lus propre au mail,
    // sans les onglets Prioritaire/Autres absents de ce dossier.
    if (client === "outlook" && habillage?.envoyes !== false) {
      const folds = Array.from(doc.querySelectorAll(".folders .fold"));
      folds.forEach((f) => f.classList.remove("on"));
      const envoyes = folds.filter((f) => /Éléments envoyés/.test(f.textContent || "")).pop();
      envoyes?.classList.add("on");
      const nonLus = 1 + (parseInt(pagerMail(m), 10) % 9);
      doc.querySelectorAll(".folders .fold .n").forEach((n) => { n.textContent = String(nonLus); });
      doc.querySelectorAll(".listhead .ptab").forEach((t) => (t as HTMLElement).style.display = "none");
      doc.querySelectorAll(".lscroll .li").forEach((li) => {
        if (/Courriers du dossier Autres/.test(li.textContent || "")) li.remove();
      });
    }
    // Ctrl+E reste idempotent ; une translation CSS ne suffit pas à exclure
    // la barre d'un rendu pleine hauteur. Retirer l'éditeur de l'iframe jetable.
    if (client === "gmail") {
      const bar = doc.getElementById("bar");
      if (bar && !bar.classList.contains("hidden")) {
        doc.dispatchEvent(new w.KeyboardEvent("keydown", { key: "e", code: "KeyE", ctrlKey: true, bubbles: true, cancelable: true }));
      }
      bar?.classList.add("hidden");
      bar?.remove();
    }
    try { await (doc as any).fonts?.ready; } catch { /* sans objet */ }
    await pause(250);
    // Hauteur : toute la conversation doit être visible.
    let hauteur = HAUTEUR_MIN;
    if (client === "outlook") {
      const lecture = doc.querySelector(".reading") as HTMLElement | null;
      if (lecture) hauteur += Math.max(0, lecture.scrollHeight - lecture.clientHeight);
    } else {
      hauteur = Math.max(HAUTEUR_MIN, doc.documentElement.scrollHeight);
    }
    hauteur = Math.min(hauteur, 4000);
    iframe.style.height = `${hauteur}px`;
    await pause(150);
    // Rendu par le moteur du navigateur (SVG foreignObject) : polices, icônes et
    // interlignes identiques à l'écran, contrairement à html2canvas.
    return await domToBlob(doc.documentElement, {
      width: LARGEUR, height: hauteur, scale, backgroundColor: "#ffffff", type: "image/png",
    });
  } finally {
    iframe.remove();
  }
}
