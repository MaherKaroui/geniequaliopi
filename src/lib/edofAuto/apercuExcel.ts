import * as XLSX from "xlsx";

/** Aperçu d'un classeur : chaque onglet en tableau (valeurs calculées enregistrées dans le fichier). */
export function apercuExcel(octets: Uint8Array): string {
  const wb = XLSX.read(octets, { type: "array" });
  const onglets = wb.SheetNames
    .map((n) => `<h2>${n}</h2>${XLSX.utils.sheet_to_html(wb.Sheets[n], { header: "", footer: "" })}`).join("");
  return `<!doctype html><meta charset="utf-8"><style>body{font:12px system-ui,sans-serif;margin:12px}h2{font-size:14px;margin:18px 0 6px;color:#7a1238}
table{border-collapse:collapse}td{border:1px solid #ddd;padding:2px 5px;vertical-align:top;max-width:340px}</style>${onglets}`;
}
