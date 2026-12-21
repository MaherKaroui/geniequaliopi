import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus } from "lucide-react";
import SignatureChamp from "@/components/SignatureChamp";
import { definirSignatureSeance, nombreSignaturesSeances, signatureSeance, type SignaturesSeances } from "@/lib/signaturesSeances";

/** Réduit une image importée pour ne pas alourdir le dossier enregistré. */
const reduire = (src: string) => new Promise<string>((res) => {
  const img = new Image();
  img.onload = () => {
    const k = Math.min(1, 360 / img.width);
    if (k === 1 && src.length < 60000) return res(src);
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext("2d")?.drawImage(img, 0, 0, c.width, c.height);
    res(c.toDataURL("image/png"));
  };
  img.onerror = () => res(src);
  img.src = src;
});

interface Props {
  personne: string;
  jours: { iso: string; label: string }[];
  blocs: { label: string; horaire: string }[];
  valeurs?: SignaturesSeances;
  onChange: (v: SignaturesSeances) => void;
}

/** Bouton « Ajouter une signature » : une signature par date et par demi-journée réellement signée. */
export default function SignaturesSeancesDialog({ personne, jours, blocs, valeurs, onChange }: Props) {
  const [ouvert, setOuvert] = useState(false);
  const nb = nombreSignaturesSeances(valeurs);
  const total = jours.length * blocs.length;
  return (
    <>
      <Button type="button" variant="outline" size="sm" className="h-7 text-xs gap-1" onClick={() => setOuvert(true)}>
        <Plus className="w-3 h-3" /> Ajouter une signature{total > 0 ? ` (${nb}/${total})` : ""}
      </Button>
      <Dialog open={ouvert} onOpenChange={setOuvert}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Signatures par demi-journée — {personne || "sans nom"}</DialogTitle>
            <DialogDescription>
              Ajoutez la signature recueillie à chaque séance. Une séance sans signature reste vide sur la feuille d'émargement.
            </DialogDescription>
          </DialogHeader>
          {jours.length === 0 ? (
            <p className="text-sm text-muted-foreground">Renseignez d'abord les dates de début et de fin de la formation.</p>
          ) : (
            <div className="space-y-2">
              {jours.map((j) => (
                <div key={j.iso} className="rounded border p-2" data-testid={`seance-${j.iso}`}>
                  <p className="text-sm font-medium capitalize">{j.label}</p>
                  <div className="mt-1 grid gap-2 md:grid-cols-2">
                    {blocs.map((b, bi) => (
                      <div key={bi}>
                        <p className="text-xs text-muted-foreground">{b.label} ({b.horaire})</p>
                        <SignatureChamp
                          compact
                          libelle={`${b.label} — ${j.label}`}
                          valeur={signatureSeance(valeurs, j.iso, bi) || undefined}
                          onChange={async (v) => onChange(definirSignatureSeance(valeurs, j.iso, bi, v ? await reduire(v) : undefined))}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
