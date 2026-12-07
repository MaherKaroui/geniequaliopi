/**
 * Espace IZILearn — jury de la session d'examen RS7650 / RS7121 (comme dans l'Automatisation EDOF) :
 * jurés (le premier préside), leurs signatures, ville du jury et, pour RS7121, l'épreuve écrite.
 */
import { AlertTriangle, CheckCircle2, Loader2, Scale, Upload, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import type { Jure } from "@/lib/edofAuto/rs7650Pdf";
import { juresManquants, LIBELLE_CERTIFICATEUR, type CodeExamen, type ReglagesExamen } from "@/lib/izilearn/examenCertificateur";

const lireImage = (f: File) => new Promise<string>((ok, ko) => {
  const r = new FileReader();
  r.onload = () => ok(String(r.result));
  r.onerror = () => ko(r.error);
  r.readAsDataURL(f);
});

export default function IzilearnExamenJury({ code, reglages, onChange, etat, disabled }: {
  code: CodeExamen;
  reglages: ReglagesExamen;
  onChange: (r: ReglagesExamen) => void;
  etat: { enCours: boolean; nb: number; erreur?: string };
  disabled?: boolean;
}) {
  const setJure = (i: number, champ: keyof Jure, v: string) =>
    onChange({ ...reglages, jury: reglages.jury.map((j, k) => (k === i ? { ...j, [champ]: v } : j)) });
  const setSignature = (i: number, v: string | undefined) => {
    const s = [...reglages.signaturesJury];
    s[i] = v;
    onChange({ ...reglages, signaturesJury: s });
  };
  const manquants = juresManquants(reglages);
  const ep = reglages.epreuve;

  return (
    <fieldset disabled={disabled} className="bg-card border rounded-xl p-4 space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <div role="heading" aria-level={2} className="font-semibold flex items-center gap-2"><Scale className="w-4 h-4" />Jury de la session d'examen {code} ({LIBELLE_CERTIFICATEUR[code]})</div>
        <span className="text-xs text-muted-foreground ml-auto flex items-center gap-1">
          {etat.enCours ? <><Loader2 className="w-3.5 h-3.5 animate-spin" />Préparation des documents d'examen…</>
            : etat.erreur ? <span className="text-destructive">{etat.erreur}</span>
            : <><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />{etat.nb} document(s) d'examen prêts</>}
        </span>
      </div>
      <p className="text-xs text-muted-foreground">
        {code === "RS7121"
          ? "2 membres du jury d'évaluation, le responsable de session, puis le jury de délivrance (vide = le responsable de session, président du jury)."
          : code === "RS7650" ? "3 membres, le premier préside. Jury proposé : celui du PV exemple du certificateur, à confirmer."
          : "3 membres, le premier préside."}
        {" "}Enregistré pour l'organisme et repris aux sessions suivantes. Sans image, le cadre de signature reste vide.
      </p>
      <div className="space-y-2">
        {reglages.jury.map((j, i) => (
          <div key={i} className="grid gap-2 grid-cols-2 md:grid-cols-[70px_1.3fr_1fr_1.3fr_1fr_1.3fr_auto] items-center">
            <Input aria-label={`Civilité juré ${i + 1}`} value={j.civilite} onChange={(e) => setJure(i, "civilite", e.target.value)} />
            <Input aria-label={`Nom juré ${i + 1}`} value={j.nom} placeholder="Nom et prénom" onChange={(e) => setJure(i, "nom", e.target.value)} />
            <Input aria-label={`Statut juré ${i + 1}`} value={j.statut} placeholder="Statut" onChange={(e) => setJure(i, "statut", e.target.value)} />
            <Input aria-label={`Qualité juré ${i + 1}`} value={j.qualite} placeholder="Qualité" onChange={(e) => setJure(i, "qualite", e.target.value)} />
            <Input aria-label={`Téléphone juré ${i + 1}`} value={j.telephone ?? ""} placeholder="Téléphone" onChange={(e) => setJure(i, "telephone", e.target.value)} />
            <Input aria-label={`E-mail juré ${i + 1}`} type="email" value={j.email ?? ""} placeholder="E-mail" onChange={(e) => setJure(i, "email", e.target.value)} />
            {reglages.signaturesJury[i] ? (
              <span className="flex items-center gap-1">
                <img src={reglages.signaturesJury[i]} alt={`Signature de ${j.nom || `juré ${i + 1}`}`} className="h-8 max-w-24 object-contain border rounded bg-white" />
                <Button type="button" variant="ghost" size="icon" className="h-7 w-7" aria-label={`Retirer la signature du juré ${i + 1}`} onClick={() => setSignature(i, undefined)}><X className="w-3.5 h-3.5" /></Button>
              </span>
            ) : (
              <Label className="inline-flex items-center gap-1 text-xs border rounded-md px-2 h-9 cursor-pointer hover:bg-muted">
                <Upload className="w-3.5 h-3.5" />Signature
                <input type="file" accept="image/png,image/jpeg" className="sr-only" onChange={async (e) => { const f = e.target.files?.[0]; if (f) setSignature(i, await lireImage(f)); e.target.value = ""; }} />
              </Label>
            )}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        <div className="space-y-1"><Label htmlFor="examen-ville">Ville du jury / « Fait à »</Label><Input id="examen-ville" className="w-56" value={reglages.ville} onChange={(e) => onChange({ ...reglages, ville: e.target.value })} /></div>
        {code === "RS7121" && (
          <>
            <div className="space-y-1"><Label htmlFor="examen-debut">Début de l'épreuve écrite</Label><Input id="examen-debut" type="time" className="w-32" value={ep.debut ?? ""} onChange={(e) => onChange({ ...reglages, epreuve: { ...ep, debut: e.target.value } })} /></div>
            <div className="space-y-1"><Label htmlFor="examen-fin">Fin</Label><Input id="examen-fin" type="time" className="w-32" value={ep.fin ?? ""} onChange={(e) => onChange({ ...reglages, epreuve: { ...ep, fin: e.target.value } })} /></div>
            <div className="space-y-1"><Label htmlFor="examen-lieu">Lieu de l'épreuve</Label><Input id="examen-lieu" className="w-64" value={ep.lieu ?? ""} onChange={(e) => onChange({ ...reglages, epreuve: { ...ep, lieu: e.target.value } })} /></div>
            <div className="space-y-1"><Label htmlFor="examen-adresse">Adresse de l'épreuve</Label><Input id="examen-adresse" className="w-80" value={ep.adresse ?? ""} placeholder="Adresse de l'organisme" onChange={(e) => onChange({ ...reglages, epreuve: { ...ep, adresse: e.target.value } })} /></div>
            <div className="space-y-1"><Label htmlFor="examen-ref">Référence de session TOUPIE</Label><Input id="examen-ref" className="w-48" value={ep.reference ?? ""} onChange={(e) => onChange({ ...reglages, epreuve: { ...ep, reference: e.target.value } })} /></div>
          </>
        )}
      </div>
      {(manquants > 0 || !reglages.ville.trim()) && (
        <p className="text-xs text-amber-800 flex items-center gap-1.5"><AlertTriangle className="w-3.5 h-3.5" />
          À compléter : {[manquants > 0 && `${manquants} juré(s) sans nom`, !reglages.ville.trim() && "ville du jury"].filter(Boolean).join(", ")} — les documents restent générés, ces champs y apparaissent vides.
        </p>
      )}
    </fieldset>
  );
}
