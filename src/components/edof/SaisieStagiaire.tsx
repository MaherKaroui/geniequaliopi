import { useState } from "react";
import { UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { EdofCandidat } from "@/lib/edofAuto/candidats";

/** Statut des stagiaires saisis à la main : compté comme formation réalisée. */
export const STATUT_SAISIE = "Terminé (saisie manuelle)";

const capitalize = (s: string) => s.trim().toLowerCase().replace(/(^|[\s'-])(\p{L})/gu, (_, sep, c) => sep + c.toUpperCase());

const vide = { civilite: "" as EdofCandidat["civilite"], nom: "", prenom: "", dateNaissance: "", email: "", telephone: "", adresse: "", codePostal: "", ville: "", numeroDossier: "" };
const formationVide = { codeCertif: "", intitule: "", dateDebut: "", dateFin: "", lieuVille: "" };

/** Saisie d'un stagiaire sans export EDOF ; la formation reste remplie pour enchaîner les stagiaires d'une même session. */
export default function SaisieStagiaire({ onAjouter }: { onAjouter: (c: EdofCandidat) => void }) {
  const [p, setP] = useState(vide);
  const [f, setF] = useState(formationVide);
  const champ = (k: keyof typeof vide) => ({ value: p[k], onChange: (e: React.ChangeEvent<HTMLInputElement>) => setP({ ...p, [k]: e.target.value }) });
  const champF = (k: keyof typeof formationVide) => ({ value: f[k], onChange: (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value }) });
  const manque = [!p.nom.trim() && "nom", !p.prenom.trim() && "prénom", !f.codeCertif.trim() && !f.intitule.trim() && "code RS / intitulé", !f.dateFin && "date de fin"].filter(Boolean);

  const ajouter = () => {
    onAjouter({
      ...p,
      nom: p.nom.trim().toUpperCase(),
      prenom: capitalize(p.prenom),
      email: p.email.trim(),
      telephone: p.telephone.trim(),
      codeCertif: f.codeCertif.trim().toUpperCase().replace(/\s+/g, ""),
      intitule: f.intitule.trim(),
      numeroSession: "",
      dateDebut: f.dateDebut || f.dateFin,
      dateFin: f.dateFin,
      lieuVille: f.lieuVille.trim(),
      statut: STATUT_SAISIE,
      dateInscription: "",
    });
    setP(vide);
  };

  return (
    <div className="border rounded-xl p-4 space-y-3">
      <p className="text-sm font-medium flex items-center gap-2"><UserPlus className="w-4 h-4" /> Ou saisir les stagiaires à la main</p>
      <div className="grid md:grid-cols-5 gap-2">
        <div className="space-y-1"><Label className="text-xs">Code RS / RNCP</Label><Input placeholder="RS7121" {...champF("codeCertif")} /></div>
        <div className="space-y-1 md:col-span-2"><Label className="text-xs">Intitulé de la formation</Label><Input placeholder="Taille, entretien, rasage de barbe et de moustache" {...champF("intitule")} /></div>
        <div className="space-y-1"><Label className="text-xs">Début</Label><Input type="date" {...champF("dateDebut")} /></div>
        <div className="space-y-1"><Label className="text-xs">Fin (jour de l'examen)</Label><Input type="date" {...champF("dateFin")} /></div>
      </div>
      <div className="grid md:grid-cols-[90px_1fr_1fr_150px_1fr] gap-2">
        <div className="space-y-1"><Label className="text-xs">Civilité</Label>
          <select className="border rounded-md px-2 h-10 w-full bg-background text-sm" value={p.civilite} onChange={(e) => setP({ ...p, civilite: e.target.value as EdofCandidat["civilite"] })}>
            <option value="">—</option><option value="Mme">Mme</option><option value="M.">M.</option>
          </select>
        </div>
        <div className="space-y-1"><Label className="text-xs">Nom</Label><Input {...champ("nom")} /></div>
        <div className="space-y-1"><Label className="text-xs">Prénom</Label><Input {...champ("prenom")} /></div>
        <div className="space-y-1"><Label className="text-xs">Date de naissance</Label><Input type="date" {...champ("dateNaissance")} /></div>
        <div className="space-y-1"><Label className="text-xs">N° de dossier (facultatif)</Label><Input {...champ("numeroDossier")} /></div>
      </div>
      <div className="grid md:grid-cols-[1fr_150px_1.4fr_100px_1fr] gap-2">
        <div className="space-y-1"><Label className="text-xs">E-mail</Label><Input type="email" {...champ("email")} /></div>
        <div className="space-y-1"><Label className="text-xs">Téléphone</Label><Input {...champ("telephone")} /></div>
        <div className="space-y-1"><Label className="text-xs">Adresse</Label><Input {...champ("adresse")} /></div>
        <div className="space-y-1"><Label className="text-xs">Code postal</Label><Input {...champ("codePostal")} /></div>
        <div className="space-y-1"><Label className="text-xs">Ville</Label><Input {...champ("ville")} /></div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" size="sm" onClick={ajouter} disabled={manque.length > 0} className="gap-1"><UserPlus className="w-4 h-4" /> Ajouter le stagiaire</Button>
        {manque.length > 0 && <span className="text-xs text-muted-foreground">À remplir : {manque.join(", ")}</span>}
      </div>
    </div>
  );
}
