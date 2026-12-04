/** Captures d'écran (SVG) des maquettes et de l'application d'un projet PBNC, variées par stagiaire. */
import type { Projet } from "./pbncEvaluations";

const e = (v: unknown) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pick = <T,>(xs: T[], r: () => number) => xs[Math.floor(r() * xs.length)];
const THEMES = [["#2563eb", "#eff6ff"], ["#0f766e", "#f0fdfa"], ["#7c3aed", "#f5f3ff"], ["#c2410c", "#fff7ed"], ["#be123c", "#fff1f2"], ["#15803d", "#f0fdf4"], ["#0e7490", "#ecfeff"], ["#4338ca", "#eef2ff"], ["#a16207", "#fefce8"], ["#334155", "#f1f5f9"]];
const PRENOMS = ["Lucie M.", "Ahmed B.", "Chloé R.", "Jean-Marc P.", "Inès T.", "Hugo L.", "Fatou D.", "Paul V.", "Manon G.", "Yanis K.", "Élise F.", "Rémi C.", "Sarah N.", "Bruno A."];
const STATUTS: [string, string][] = [["Validée", "#16a34a"], ["En attente", "#d97706"], ["En cours", "#2563eb"], ["Refusée", "#dc2626"], ["Traitée", "#16a34a"], ["Annulée", "#64748b"]];

export function appNom(p: Projet) {
  const mot = p.commanditaire.replace(/^(Cabinet|Association|Boulangerie|Garage|Crèche|Office de tourisme de|Mairie de|Club|Centre)\s+/i, "").split(/\s+/)[0];
  return `${mot}${pick(["App", "Connect", "Go", " Pro", "Hub", "Suivi"], () => (mot.length % 6) / 6)}`;
}

function cadre(w: number, h: number, titre: string, c: string, bg: string, corps: string, mobile: boolean) {
  const top = mobile ? `<rect x="0" y="0" width="${w}" height="${h}" rx="22" fill="#111827"/><rect x="8" y="8" width="${w - 16}" height="${h - 16}" rx="16" fill="${bg}"/>` : `<rect x="0" y="0" width="${w}" height="${h}" rx="8" fill="#e5e7eb"/><circle cx="14" cy="12" r="4" fill="#f87171"/><circle cx="28" cy="12" r="4" fill="#fbbf24"/><circle cx="42" cy="12" r="4" fill="#34d399"/><rect x="4" y="24" width="${w - 8}" height="${h - 28}" fill="${bg}"/>`;
  const y0 = mobile ? 8 : 24, x0 = mobile ? 8 : 4, iw = w - 2 * x0;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Arial, sans-serif">${top}<rect x="${x0}" y="${y0}" width="${iw}" height="34" fill="${c}"/><text x="${x0 + 12}" y="${y0 + 22}" font-size="13" font-weight="bold" fill="#fff">${e(titre)}</text>${corps}</svg>`;
}

/** Génère les 5 écrans de l'application, propres au projet et au stagiaire. */
export function ecransApplication(p: Projet, r: () => number, reel = false): { titre: string; svg: string }[] {
  const [c, bg] = pick(THEMES, r), app = appNom(p);
  const noms = [...PRENOMS].sort(() => r() - 0.5);
  const lignes = (x: number, y: number, w: number, n: number) => Array.from({ length: n }, (_, k) => {
    const [st, col] = pick(STATUTS, r), h = `${8 + Math.floor(r() * 10)}:${pick(["00", "15", "30", "45"], r)}`;
    return `<rect x="${x}" y="${y + k * 36}" width="${w}" height="30" rx="6" fill="#fff" stroke="#e5e7eb"/><text x="${x + 10}" y="${y + k * 36 + 19}" font-size="11" fill="#111827">${e(noms[k % noms.length])} · ${h}</text><rect x="${x + w - 78}" y="${y + k * 36 + 8}" width="70" height="15" rx="7" fill="${col}"/><text x="${x + w - 43}" y="${y + k * 36 + 19}" font-size="9" fill="#fff" text-anchor="middle">${st}</text>`;
  }).join("");
  const kpi = 40 + Math.floor(r() * 50), nb = 8 + Math.floor(r() * 30);
  const barres = Array.from({ length: 7 }, (_, k) => { const v = 15 + Math.floor(r() * 70); return `<rect x="${330 + k * 34}" y="${240 - v}" width="22" height="${v}" fill="${c}" opacity="0.8"/><text x="${341 + k * 34}" y="254" font-size="9" text-anchor="middle" fill="#475569">${["L", "M", "M", "J", "V", "S", "D"][k]}</text>`; }).join("");
  const hint = reel ? "" : `<text x="20" y="582" font-size="9" fill="#94a3b8">Maquette ${e(p.maquette)} – v${1 + Math.floor(r() * 3)}</text>`;
  return [
    { titre: "Accueil / connexion", svg: cadre(240, 600, app, c, bg, `<circle cx="120" cy="120" r="34" fill="${c}" opacity="0.15"/><text x="120" y="127" font-size="20" font-weight="bold" text-anchor="middle" fill="${c}">${e(app.slice(0, 2).toUpperCase())}</text><text x="120" y="190" font-size="14" font-weight="bold" text-anchor="middle" fill="#111827">Bienvenue</text><text x="120" y="210" font-size="10" text-anchor="middle" fill="#475569">${e(p.commanditaire)}</text><rect x="28" y="240" width="184" height="36" rx="8" fill="#fff" stroke="#cbd5e1"/><text x="38" y="263" font-size="11" fill="#94a3b8">votre e-mail</text><rect x="28" y="290" width="184" height="40" rx="8" fill="${c}"/><text x="120" y="315" font-size="12" font-weight="bold" text-anchor="middle" fill="#fff">Recevoir mon lien</text><text x="120" y="360" font-size="10" text-anchor="middle" fill="${c}">Besoin d'aide ?</text>${hint}`, true) },
    { titre: `Tableau de bord ${p.usagerCourt}`, svg: cadre(240, 600, "Mes demandes", c, bg, `<text x="20" y="72" font-size="12" font-weight="bold" fill="#111827">Bonjour ${e(p.usagerCourt)}</text><rect x="20" y="84" width="200" height="60" rx="10" fill="${c}"/><text x="32" y="108" font-size="10" fill="#fff">Prochain rendez-vous</text><text x="32" y="130" font-size="13" font-weight="bold" fill="#fff">${pick(["lundi", "mardi", "jeudi", "vendredi"], r)} ${9 + Math.floor(r() * 8)}h${pick(["00", "30"], r)}</text>${lignes(20, 160, 200, 6)}<rect x="20" y="390" width="200" height="38" rx="8" fill="${c}"/><text x="120" y="414" font-size="12" font-weight="bold" text-anchor="middle" fill="#fff">+ Nouvelle demande</text>${hint}`, true) },
    { titre: "Formulaire principal", svg: cadre(240, 600, "Nouvelle demande", c, bg, ["Type de demande", "Date souhaitée", "Commentaire"].map((l, k) => `<text x="20" y="${78 + k * 70}" font-size="11" fill="#334155">${l}</text><rect x="20" y="${86 + k * 70}" width="200" height="${k === 2 ? 50 : 32}" rx="8" fill="#fff" stroke="#cbd5e1"/><text x="30" y="${106 + k * 70}" font-size="11" fill="#111827">${e([pick(["Réservation", "Rendez-vous", "Inscription", "Convocation", "Commande"], r), `${10 + Math.floor(r() * 18)}/${String(1 + Math.floor(r() * 12)).padStart(2, "0")}`, pick(["Merci de confirmer", "Accès PMR svp", "Plutôt le matin", "Je viens accompagné(e)"], r)][k])}</text>`).join("") + `<rect x="20" y="300" width="200" height="40" rx="8" fill="${c}"/><text x="120" y="325" font-size="12" font-weight="bold" text-anchor="middle" fill="#fff">Envoyer</text>${hint}`, true) },
    { titre: `Back-office ${p.equipeCourt}`, svg: cadre(600, 300, `${app} – back-office ${p.equipeCourt}`, c, bg, `<rect x="4" y="58" width="110" height="238" fill="#fff"/>${["Demandes", "Planning", "Usagers", "Statistiques", "Paramètres"].map((m, k) => `<text x="16" y="${84 + k * 26}" font-size="11" fill="${k === 0 ? c : "#334155"}" font-weight="${k === 0 ? "bold" : "normal"}">${m}</text>`).join("")}${lignes(124, 70, 190, 6)}<rect x="322" y="70" width="270" height="190" rx="8" fill="#fff" stroke="#e5e7eb"/><text x="334" y="90" font-size="11" font-weight="bold" fill="#111827">${nb} demandes cette semaine · ${kpi} % en ligne</text>${barres}`, false) },
    { titre: "Notifications et accessibilité", svg: cadre(240, 600, "Paramètres", c, bg, ["Rappel la veille (SMS)", "Confirmation par e-mail", "Texte agrandi", "Contraste renforcé"].map((l, k) => { const on = r() > 0.3; return `<text x="20" y="${84 + k * 46}" font-size="11" fill="#111827">${l}</text><rect x="174" y="${72 + k * 46}" width="40" height="20" rx="10" fill="${on ? c : "#cbd5e1"}"/><circle cx="${on ? 204 : 184}" cy="${82 + k * 46}" r="8" fill="#fff"/>`; }).join("") + `<text x="20" y="290" font-size="11" fill="#334155">Taille du texte</text><rect x="20" y="300" width="200" height="6" rx="3" fill="#cbd5e1"/><circle cx="${60 + Math.floor(r() * 120)}" cy="303" r="9" fill="${c}"/>${hint}`, true) },
  ];
}

export function galerieHTML(ecrans: { titre: string; svg: string }[], legende: string): string {
  return `<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin:8px 0">${ecrans.map((x, k) => `<figure style="margin:0;text-align:center;break-inside:avoid;page-break-inside:avoid"><img alt="${e(legende)} ${k + 1}" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(x.svg)}" style="max-width:${x.svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" width="600"') ? "100%" : "150px"};height:auto;border:1px solid #e5e7eb"/><figcaption style="font-size:9pt;color:#475569">Figure ${k + 1} – ${e(x.titre)}</figcaption></figure>`).join("")}</div>`;
}

/** Retours de tests utilisateurs variés (pas tous satisfaits). */
export function verbatims(p: Projet, r: () => number, n: number): string[][] {
  const pos = ["Très simple, j'ai réussi du premier coup.", "Le rappel SMS m'évite d'oublier.", "Plus rapide que d'appeler.", "J'aime voir le statut de ma demande."];
  const moy = ["Bien, mais le bouton « Envoyer » est trop bas sur mon téléphone.", "Correct, j'ai cherché où modifier ma demande.", "Pratique, mais le texte est un peu petit.", "Ça marche, le lien de connexion arrive parfois en spams."];
  const neg = ["Je n'ai pas compris l'étape de date, j'ai abandonné.", "Trop de notifications à mon goût.", "Je préfère encore le téléphone."];
  return Array.from({ length: n }, (_, k) => { const x = r(); const [txt, sat, note] = x < 0.5 ? [pick(pos, r), "Satisfait(e)", 4 + Math.floor(r() * 2)] : x < 0.85 ? [pick(moy, r), "Plutôt satisfait(e)", 3] : [pick(neg, r), "Peu satisfait(e)", 1 + Math.floor(r() * 2)];
    return [`T${k + 1}`, k % 3 === 0 ? `Profil ${p.equipeCourt}` : `Profil ${p.usagerCourt}`, txt, sat, `${note}/5`]; });
}
