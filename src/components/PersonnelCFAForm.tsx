import type { FormationInfo, OrganismeInfo, PersonnelCFAInfo, StagiaireInfo } from "@/types/qualiopi";
import { clePersonnelCFA, formatETPCFA, personnelDeclareCFA, STATUTS_CFA } from "@/lib/cfaPersonnel";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function PersonnelCFAForm({ data, onChange, formations = [], stagiaires = [] }: {
  data: OrganismeInfo; onChange: (data: OrganismeInfo) => void;
  formations?: FormationInfo[]; stagiaires?: StagiaireInfo[];
}) {
  const personnes = personnelDeclareCFA(data, formations, stagiaires);
  const update = (nom: string, champ: keyof PersonnelCFAInfo, value: string) => {
    const declarations = [...(data.personnelCFA || [])];
    const index = declarations.findIndex(p => clePersonnelCFA(p.nom) === clePersonnelCFA(nom));
    if (index >= 0) declarations[index] = { ...declarations[index], [champ]: value };
    else declarations.push({ nom, [champ]: value });
    onChange({ ...data, personnelCFA: declarations });
  };
  return <section aria-label="Personnel et ETP CFA" className="space-y-4 rounded-lg border p-4">
    <h3 className="font-semibold">Personnel et ETP CFA — IND 17</h3>
    <p className="text-sm text-muted-foreground">Les noms et fonctions sont repris automatiquement. Renseignez les valeurs contractuelles : les ETP et la synthèse seront calculés dans le document. Les dates ou heures de formation ne permettent pas de connaître le temps de travail du personnel.</p>
    {personnes.map(p => {
      const declaration = data.personnelCFA?.find(d => clePersonnelCFA(d.nom) === clePersonnelCFA(p.nom));
      return <fieldset key={clePersonnelCFA(p.nom)} className="space-y-3 rounded-md border p-3">
        <legend className="px-1 font-medium">{p.nom}</legend>
        {p.affectations.length > 0 && <p className="text-xs text-muted-foreground">{p.affectations.join(" · ")}</p>}
        <div className="grid gap-3 md:grid-cols-2">
          <label className="space-y-1 text-sm">Statut
            <select aria-label={`Statut de ${p.nom}`} value={declaration?.statut || ""} onChange={e => update(p.nom, "statut", e.target.value)} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
              <option value="">Choisir le statut réel</option>
              {STATUTS_CFA.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>
          <label className="space-y-1 text-sm">Affectation complémentaire
            <Input aria-label={`Affectation complémentaire de ${p.nom}`} value={declaration?.affectation || ""} onChange={e => update(p.nom, "affectation", e.target.value)} />
          </label>
          {([
            ["heuresHebdo", "Heures de travail par semaine", undefined],
            ["referenceHebdo", "Temps plein de référence par semaine", undefined],
            ["partCFA", "Part affectée au CFA (%)", 100],
          ] as const).map(([champ, label, max]) => <label key={champ} className="space-y-1 text-sm">{label}
            <Input aria-label={`${label} de ${p.nom}`} type="number" min={champ === "referenceHebdo" ? 0.01 : 0} max={max} step="0.01" value={declaration?.[champ] || ""} onChange={e => update(p.nom, champ, e.target.value)} />
          </label>)}
        </div>
        <p className="text-sm" aria-live="polite">ETP total : {formatETPCFA(p.total) || "à calculer"} · ETP affecté au CFA : {formatETPCFA(p.cfa) || "à calculer"}</p>
        {declaration?.heuresHebdo && declaration.referenceHebdo && p.total === undefined && <p role="alert" className="text-sm text-destructive">Vérifiez les heures : la référence doit être positive et les heures contractuelles comprises entre zéro et cette référence. Les heures supplémentaires ne majorent pas l’ETP.</p>}
        {declaration?.partCFA && p.total !== undefined && p.cfa === undefined && <p role="alert" className="text-sm text-destructive">La part CFA doit être comprise entre 0 et 100 %.</p>}
      </fieldset>;
    })}
    <form className="flex flex-wrap gap-2" onSubmit={e => {
      e.preventDefault();
      const form = e.currentTarget;
      const nom = String(new FormData(form).get("nom") || "").trim();
      if (!nom || personnes.some(p => clePersonnelCFA(p.nom) === clePersonnelCFA(nom))) return;
      onChange({ ...data, personnelCFA: [...(data.personnelCFA || []), { nom }] });
      form.reset();
    }}>
      <Input aria-label="Nom du personnel à ajouter" name="nom" required className="max-w-sm" />
      <Button type="submit" variant="outline">Ajouter un intervenant CFA</Button>
    </form>
  </section>;
}