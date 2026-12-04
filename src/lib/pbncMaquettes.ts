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

const svg = (w: number, h: number, body: string) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Arial, sans-serif"><rect width="${w}" height="${h}" fill="#fff" stroke="#e5e7eb"/>${body}</svg>`;
const boite = (x: number, y: number, w: number, h: number, c: string, t1: string, t2 = "", fill = "#fff") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${c}" stroke-width="2"/><text x="${x + w / 2}" y="${y + (t2 ? h / 2 - 3 : h / 2 + 4)}" font-size="11" font-weight="bold" text-anchor="middle" fill="#111827">${e(t1)}</text>${t2 ? `<text x="${x + w / 2}" y="${y + h / 2 + 12}" font-size="9" text-anchor="middle" fill="#475569">${e(t2)}</text>` : ""}`;
const fleche = (x1: number, y1: number, x2: number, y2: number) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#64748b" stroke-width="1.5" marker-end="url(#a)"/>`;
const DEFS = `<defs><marker id="a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#64748b"/></marker></defs>`;

/** Schémas et graphiques (SVG) illustrant chaque livrable des blocs 2 à 4, variés par stagiaire. */
export function schemaLivrable(bloc: number, k: number, p: Projet, r: () => number, membre: string): { titre: string; svg: string }[] {
  const [c, bg] = pick(THEMES, r), app = appNom(p), noms = [...PRENOMS].sort(() => r() - 0.5);
  const n = (a: number, b: number) => a + Math.floor(r() * (b - a + 1));
  const cle = `${bloc}-${k}`;
  if (cle === "2-0") { // tableau Kanban
    const cols = ["À faire", "En cours", "En revue", "Terminé"], cartes = ["Lien magique", "Formulaire 3 champs", "Rappel veille", "Back-office", "Export CSV", "Texte agrandi", "Alerte échec", "Tableau KPI", "Annulation J-1"].sort(() => r() - 0.5);
    let i = 0; const body = cols.map((t, ci) => { const nb = n(1, 3); const cs = Array.from({ length: nb }, (_, j) => `<rect x="${14 + ci * 146}" y="${70 + j * 58}" width="134" height="50" rx="6" fill="#fff" stroke="#e5e7eb"/><rect x="${14 + ci * 146}" y="${70 + j * 58}" width="4" height="50" fill="${c}"/><text x="${24 + ci * 146}" y="${90 + j * 58}" font-size="10" fill="#111827">US-${String(n(1, 11)).padStart(2, "0")} ${e(cartes[i++ % cartes.length])}</text><text x="${24 + ci * 146}" y="${108 + j * 58}" font-size="9" fill="#64748b">${e(noms[(i + j) % noms.length])} · ${pick([1, 2, 3, 5], r)} pts</text>`).join(""); return `<rect x="8" y="${40}" width="${146 - 6}" height="${250}" transform="translate(${ci * 146} 0)" rx="8" fill="${bg}"/><text x="${20 + ci * 146}" y="60" font-size="11" font-weight="bold" fill="${c}">${t} (${nb})</text>${cs}`; }).join("");
    return [{ titre: `Tableau ${p.pilotage} – sprint ${n(1, 3)}`, svg: svg(600, 300, `<text x="12" y="24" font-size="13" font-weight="bold" fill="#111827">${e(p.pilotage)} · ${e(app)}</text>${body}`) }];
  }
  if (cle === "2-1") { // burndown
    const tot = n(28, 44), pts = Array.from({ length: 11 }, (_, j) => Math.max(0, Math.round(tot - (tot / 10) * j + (j && j < 10 ? n(-4, 4) : 0))));
    const X = (j: number) => 50 + j * 50, Y = (v: number) => 260 - (v / tot) * 200;
    return [{ titre: "Burndown du sprint (points restants)", svg: svg(600, 300, `<text x="12" y="24" font-size="13" font-weight="bold">Burndown – ${tot} points</text><line x1="50" y1="260" x2="560" y2="260" stroke="#94a3b8"/><line x1="50" y1="60" x2="50" y2="260" stroke="#94a3b8"/><polyline points="${X(0)},${Y(tot)} ${X(10)},${Y(0)}" fill="none" stroke="#94a3b8" stroke-dasharray="5 4"/><polyline points="${pts.map((v, j) => `${X(j)},${Y(v)}`).join(" ")}" fill="none" stroke="${c}" stroke-width="3"/>${pts.map((v, j) => `<circle cx="${X(j)}" cy="${Y(v)}" r="3" fill="${c}"/><text x="${X(j)}" y="276" font-size="9" text-anchor="middle" fill="#475569">J${j + 1}</text>`).join("")}`) }];
  }
  if (cle === "2-2") { // organigramme
    const roles: [string, string][] = [["Sponsor", `Direction ${p.commanditaire}`.slice(0, 30)], ["Product owner", p.equipeCourt], ["Product builder", membre], ["UX designer", noms[0]], ["Testeur", noms[1]]];
    return [{ titre: "Organigramme de l'équipe projet", svg: svg(600, 260, DEFS + boite(220, 16, 160, 46, c, roles[0][0], roles[0][1], bg) + boite(220, 92, 160, 46, c, roles[1][0], roles[1][1]) + fleche(300, 62, 300, 90) + [2, 3, 4].map((q, j) => boite(30 + j * 190, 180, 160, 46, c, roles[q][0], roles[q][1]) + fleche(300, 138, 110 + j * 190, 178)).join("")) }];
  }
  if (cle === "2-3") { // planning communication
    const sem = 10, ev = [["Kick-off", 0], ["Démo sprint 1", n(2, 3)], ["Démo sprint 2", n(5, 6)], ["Comité", n(4, 7)], ["Démo finale", 9]] as [string, number][];
    return [{ titre: "Calendrier de communication projet", svg: svg(600, 220, `<text x="12" y="24" font-size="13" font-weight="bold">Communication – ${sem} semaines</text>${Array.from({ length: sem }, (_, j) => `<rect x="${40 + j * 52}" y="50" width="48" height="20" fill="${j % 2 ? bg : "#fff"}" stroke="#e5e7eb"/><text x="${64 + j * 52}" y="64" font-size="9" text-anchor="middle">S${j + 1}</text><circle cx="${64 + j * 52}" cy="92" r="5" fill="${c}" opacity="0.5"/>`).join("")}<text x="12" y="96" font-size="9">Météo</text>${ev.map(([t, s], j) => `<rect x="${40 + s * 52}" y="${110 + j * 20}" width="${t === "Comité" ? 100 : 48}" height="16" rx="4" fill="${c}"/><text x="${44 + s * 52}" y="${122 + j * 20}" font-size="9" fill="#fff">${t}</text>`).join("")}`) }];
  }
  if (cle === "3-1") { // diagramme entités-relations
    const t = ["Utilisateurs", "Demandes", "Ressources", "Notifications", "Journal"], pos = [[30, 30], [230, 30], [430, 30], [230, 180], [30, 180]];
    return [{ titre: `Modèle de données ${p.base}`, svg: svg(600, 290, DEFS + t.map((x, j) => `<rect x="${pos[j][0]}" y="${pos[j][1]}" width="140" height="80" rx="6" fill="#fff" stroke="${c}" stroke-width="2"/><rect x="${pos[j][0]}" y="${pos[j][1]}" width="140" height="22" rx="6" fill="${c}"/><text x="${pos[j][0] + 70}" y="${pos[j][1] + 15}" font-size="11" font-weight="bold" fill="#fff" text-anchor="middle">${x}</text><text x="${pos[j][0] + 8}" y="${pos[j][1] + 40}" font-size="9">🔑 id</text><text x="${pos[j][0] + 8}" y="${pos[j][1] + 56}" font-size="9">${["e-mail, rôle", "statut, date", "capacité", "canal, statut", "action, IP"][j]}</text><text x="${pos[j][0] + 8}" y="${pos[j][1] + 72}" font-size="9" fill="#64748b">${n(80, 1400)} lignes</text>`).join("") + fleche(170, 70, 228, 70) + fleche(430, 70, 372, 70) + fleche(300, 110, 300, 178) + fleche(100, 110, 100, 178) + `<text x="180" y="62" font-size="9">1-n</text><text x="385" y="62" font-size="9">n-1</text>`) }];
  }
  if (cle === "3-2") { // résultats campagne de tests
    const ok = n(20, 34), ko = n(1, 4);
    return [{ titre: `Campagne de tests ${p.tests}`, svg: svg(600, 220, `<text x="12" y="24" font-size="13" font-weight="bold">Résultats de la campagne – ${p.tests}</text><circle cx="120" cy="125" r="70" fill="#dc2626"/><path d="M120,125 L120,55 A70,70 0 ${ok / (ok + ko) > 0.5 ? 1 : 0},1 ${120 + 70 * Math.sin(2 * Math.PI * ok / (ok + ko))},${125 - 70 * Math.cos(2 * Math.PI * ok / (ok + ko))} z" fill="#16a34a"/><circle cx="120" cy="125" r="38" fill="#fff"/><text x="120" y="130" font-size="14" font-weight="bold" text-anchor="middle">${Math.round(100 * ok / (ok + ko))} %</text><rect x="240" y="70" width="14" height="14" fill="#16a34a"/><text x="262" y="82" font-size="11">${ok} cas réussis au 1er passage</text><rect x="240" y="100" width="14" height="14" fill="#dc2626"/><text x="262" y="112" font-size="11">${ko} anomalies (corrigées, 2e passage OK)</text><text x="240" y="150" font-size="11">Navigateurs : Chrome, Firefox, Safari mobile</text><text x="240" y="172" font-size="11">Durée moyenne d'exécution : ${n(18, 55)} s</text>`) }];
  }
  if (cle === "4-0") { // histogramme SUS
    const v = noms.slice(0, n(6, 8)).map((x) => [x, n(55, 95)] as [string, number]);
    return [{ titre: "Score SUS par testeur", svg: svg(600, 240, `<text x="12" y="24" font-size="13" font-weight="bold">Score SUS (seuil acceptable : 68)</text><line x1="40" y1="${210 - 68 * 1.7}" x2="580" y2="${210 - 68 * 1.7}" stroke="#dc2626" stroke-dasharray="4 3"/>${v.map(([x, s], j) => `<rect x="${50 + j * 66}" y="${210 - s * 1.7}" width="40" height="${s * 1.7}" fill="${s < 68 ? "#f59e0b" : c}"/><text x="${70 + j * 66}" y="${205 - s * 1.7}" font-size="10" text-anchor="middle">${s}</text><text x="${70 + j * 66}" y="226" font-size="9" text-anchor="middle">${e(x)}</text>`).join("")}`) }];
  }
  if (cle === "4-1") { // slide de formation
    return [{ titre: "Support de formation – diapositive 3", svg: svg(600, 300, `<rect x="0" y="0" width="600" height="56" fill="${c}"/><text x="24" y="36" font-size="18" font-weight="bold" fill="#fff">Traiter une demande dans ${e(app)}</text>${["Ouvrir le back-office", "Filtrer « Nouvelle »", "Cliquer sur la demande", "Changer le statut", "L'usager est notifié"].map((t, j) => `<circle cx="40" cy="${90 + j * 40}" r="13" fill="${c}"/><text x="40" y="${95 + j * 40}" font-size="12" font-weight="bold" fill="#fff" text-anchor="middle">${j + 1}</text><text x="64" y="${95 + j * 40}" font-size="13">${t}</text>`).join("")}<rect x="360" y="80" width="210" height="180" rx="8" fill="${bg}" stroke="#e5e7eb"/>${Array.from({ length: 4 }, (_, j) => `<rect x="375" y="${96 + j * 40}" width="180" height="28" rx="5" fill="#fff"/><rect x="495" y="${103 + j * 40}" width="50" height="14" rx="7" fill="${pick(STATUTS, r)[1]}"/>`).join("")}<text x="580" y="290" font-size="9" text-anchor="end" fill="#64748b">Formateur : ${e(membre)}</text>`) }];
  }
  if (cle === "4-2") { // tableau de bord analytics
    const vis = Array.from({ length: 12 }, () => n(60, 320)), m = Math.max(...vis);
    const fun = [100, n(70, 85), n(45, 65), n(30, 45)];
    return [{ titre: `Tableau de bord ${p.monitoring}`, svg: svg(600, 280, `<text x="12" y="24" font-size="13" font-weight="bold">${e(p.monitoring)} – ${e(app)}</text>${[["Visiteurs / mois", String(vis.reduce((a, b) => a + b, 0))], ["Taux de rebond", `${n(22, 48)} %`], ["Temps moyen", `${n(1, 4)} min ${n(0, 59)} s`]].map(([a, b], j) => `<rect x="${12 + j * 196}" y="36" width="186" height="52" rx="6" fill="${bg}"/><text x="${24 + j * 196}" y="56" font-size="10" fill="#475569">${a}</text><text x="${24 + j * 196}" y="78" font-size="16" font-weight="bold" fill="${c}">${b}</text>`).join("")}<polyline points="${vis.map((v, j) => `${30 + j * 28},${250 - (v / m) * 130}`).join(" ")}" fill="none" stroke="${c}" stroke-width="2.5"/>${fun.map((v, j) => `<rect x="${380 + (100 - v) / 2 * 1.9}" y="${110 + j * 36}" width="${v * 1.9}" height="28" fill="${c}" opacity="${1 - j * 0.18}"/><text x="${475}" y="${129 + j * 36}" font-size="10" fill="#fff" text-anchor="middle">${["Visite", "Connexion", "Démarche", "Validation"][j]} ${v} %</text>`).join("")}`) }];
  }
  if (cle === "4-3") { // cycle amélioration
    const et = ["Collecte", "Priorisation", "Itération", "Tests", "Mise à jour"], cx = 300, cy = 140;
    return [{ titre: "Cycle d'amélioration continue", svg: svg(600, 280, DEFS + `<circle cx="${cx}" cy="${cy}" r="95" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="6 4"/><text x="${cx}" y="${cy + 4}" font-size="12" font-weight="bold" text-anchor="middle">${e(app)} v1.${n(1, 9)}</text>` + et.map((t, j) => { const a = -Math.PI / 2 + j * 2 * Math.PI / 5, x = cx + 95 * Math.cos(a), y = cy + 95 * Math.sin(a); return boite(x - 55, y - 18, 110, 36, c, t, "", bg); }).join("")) }];
  }
  if (cle === "4-4") { // architecture hébergement
    return [{ titre: "Architecture de déploiement", svg: svg(600, 230, DEFS + boite(20, 90, 110, 50, c, "Utilisateurs", "mobile / PC") + fleche(130, 115, 168, 115) + boite(170, 90, 120, 50, c, "Reverse proxy", "TLS / HTTPS", bg) + fleche(290, 115, 328, 115) + boite(330, 30, 130, 50, c, p.front, "interface") + boite(330, 150, 130, 50, c, p.autoHeberge.split(" ")[0], "base auto-hébergée") + fleche(395, 80, 395, 148) + boite(480, 90, 110, 50, c, p.auto, "scénarios") + fleche(460, 55, 520, 88) + `<rect x="160" y="16" width="440" height="200" rx="10" fill="none" stroke="#94a3b8" stroke-dasharray="5 4"/><text x="170" y="210" font-size="10" fill="#475569">${e(p.hebergeur)} · sauvegarde quotidienne ${n(1, 4)}h${pick(["00", "30"], r)}</text>`) }];
  }
  return [];
}
