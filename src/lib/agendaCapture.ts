import { domToBlob } from "modern-screenshot";
import type { AgendaState } from "./agendaFormation";
import { agendaAccesMeet } from "./agendaFormation";

function dimensionsAgenda(state: AgendaState) {
  const minutes = (v: string) => { const [h, m] = v.split(":").map(Number); return h * 60 + m; };
  const min = Math.max(0, Math.floor(Math.min(...state.events.map(e => minutes(e.start))) / 60) - 1);
  const max = Math.min(24, Math.ceil(Math.max(...state.events.map(e => minutes(e.end))) / 60) + 1);
  const footer = 40 + agendaAccesMeet(state).length * 28;
  return { min, footer, height: Math.max(700, (max - min) * 48 + 240) + footer };
}

/** Render the requested site's local copy; learner data never leaves the app. */
async function captureAgenda(state: AgendaState): Promise<string> {
  const iframe = document.createElement("iframe");
  iframe.setAttribute("aria-hidden", "true");
  iframe.style.cssText = "position:fixed;left:-20000px;top:0;width:1600px;height:1000px;border:0;pointer-events:none";
  try {
    await new Promise<void>((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error("Chargement de l’agenda trop long")), 20000);
      iframe.onload = () => { clearTimeout(timeout); resolve(); };
      iframe.onerror = () => { clearTimeout(timeout); reject(new Error("Agenda inaccessible")); };
      iframe.src = "/agenda-sites/agenda.html?v=of-header-2";
      document.body.appendChild(iframe);
    });
    const doc = iframe.contentDocument;
    const w = iframe.contentWindow as (Window & { __prefill?: (s: AgendaState) => void }) | null;
    if (!doc || !w?.__prefill) throw new Error("Agenda inaccessible");
    w.__prefill(state);
    // Enforce the organization label even if an older local site copy is cached.
    const brand = doc.querySelector<HTMLElement>(".brand [data-k='brand']");
    if (!brand) throw new Error("En-tête de l’agenda inaccessible");
    brand.textContent = state.labels.brand;
    doc.title = `${state.labels.brand} — ${state.calendars[0]?.name || "Formation"}`;
    doc.getElementById("bar")?.remove();
    // Show every planned hour, including evening classes, without clipping.
    const { min, footer, height: hauteur } = dimensionsAgenda(state);
    iframe.style.height = `${hauteur}px`;
    const page = doc.getElementById("page");
    if (page) page.style.height = `${hauteur - footer}px`;
    const access = doc.createElement("div");
    access.style.cssText = `height:${footer}px;padding:16px 24px;background:var(--card);color:var(--txt);font-size:18px;line-height:28px`;
    for (const link of agendaAccesMeet(state)) {
      const line = doc.createElement("div");
      line.textContent = link.label;
      access.appendChild(line);
    }
    doc.body.appendChild(access);
    const scroll = doc.querySelector(".wk-scroll") as HTMLElement | null;
    const grid = doc.querySelector(".wk-body") as HTMLElement | null;
    // foreignObject rasterization does not preserve native scroll offsets.
    // Move the hour grid itself so the capture shows the same planned range.
    if (scroll) { scroll.scrollTop = 0; scroll.style.overflow = "hidden"; }
    if (grid) grid.style.marginTop = `${-min * 48}px`;
    await doc.fonts.ready;
    await new Promise(resolve => setTimeout(resolve, 120));
    const blob = await domToBlob(doc.documentElement, { width: 1600, height: hauteur, scale: 1.5, backgroundColor: "#ffffff", type: "image/png" });
    return await new Promise<string>((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => typeof r.result === "string" ? resolve(r.result) : reject(new Error("Capture invalide"));
      r.onerror = () => reject(new Error("Capture invalide"));
      r.readAsDataURL(blob);
    });
  } finally { iframe.remove(); }
}

/** Shared preview/PDF/Word boundary; no effect on documents without an agenda. */
export async function preparerCapturesAgenda(html: string): Promise<string> {
  if (!html.includes("data-agenda-state=")) return html;
  const parsed = new DOMParser().parseFromString(html, "text/html");
  for (const node of parsed.querySelectorAll("[data-agenda-state]")) {
    const state = JSON.parse(node.getAttribute("data-agenda-state") || "{}") as AgendaState;
    if (!state.events?.length) continue;
    const img = parsed.createElement("img");
    img.src = await captureAgenda(state);
    img.alt = `Agenda prévisionnel — ${state.calendars[0]?.name || "Formation"} — ${state.cursor}`;
    img.width = 700;
    img.height = Math.round(700 * dimensionsAgenda(state).height / 1600);
    img.style.cssText = "width:100%;height:auto;display:block;page-break-inside:avoid";
    node.replaceWith(img);
  }
  return `<!DOCTYPE html>${parsed.documentElement.outerHTML}`;
}

/** Export only the agenda pixels, combining active weeks into one PNG. */
export async function agendaPng(html: string): Promise<Blob> {
  const rendered = await preparerCapturesAgenda(html);
  const doc = new DOMParser().parseFromString(rendered, "text/html");
  const sources = [...doc.querySelectorAll<HTMLImageElement>('img[alt^="Agenda prévisionnel"]')].map(img => img.src);
  if (!sources.length) throw new Error("Aucun créneau disponible pour la capture de l’agenda");
  if (sources.length === 1) return (await fetch(sources[0])).blob();
  const images = await Promise.all(sources.map(async src => {
    const image = new Image(); image.src = src; await image.decode(); return image;
  }));
  const width = Math.max(...images.map(image => image.naturalWidth));
  const height = images.reduce((total, image) => total + image.naturalHeight, 0);
  const scale = Math.min(1, 30000 / height, Math.sqrt(40000000 / (width * height)));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(width * scale); canvas.height = Math.round(height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Capture PNG indisponible");
  let top = 0;
  for (const image of images) {
    ctx.drawImage(image, 0, top * scale, image.naturalWidth * scale, image.naturalHeight * scale);
    top += image.naturalHeight;
  }
  try {
    return await new Promise<Blob>((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("Capture PNG impossible")), "image/png"));
  } finally { canvas.width = 0; canvas.height = 0; }
}