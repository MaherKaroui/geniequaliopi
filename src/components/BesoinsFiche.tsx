import { Button } from "@/components/ui/button";

interface Props {
  questions: { cle: string; titre: string; choix: string[]; multi: boolean }[];
  reponses: Record<string, string[]>;
  nbStagiaires: number;
  onChange: (reponses: Record<string, string[]>) => void;
  onAppliquerATous: (cle: string, valeurs: string[]) => void;
}

/** Cases de l'évaluation des besoins à cocher dans la fiche : ce qui est coché ici est repris tel quel dans le document. */
const BesoinsFiche = ({ questions, reponses, nbStagiaires, onChange, onAppliquerATous }: Props) => {
  const nb = questions.filter(q => reponses[q.cle]?.length).length;
  const basculer = (q: Props["questions"][number], choix: string) => {
    const actuel = reponses[q.cle] || [];
    const suivant = actuel.includes(choix) ? actuel.filter(c => c !== choix) : q.multi ? [...actuel, choix] : [choix];
    onChange({ ...reponses, [q.cle]: suivant });
  };
  return (
    <details className="col-span-full rounded-md border border-input bg-muted/30 p-3">
      <summary className="cursor-pointer text-sm font-medium">Évaluation des besoins — réponses du stagiaire ({nb}/{questions.length})</summary>
      <p className="mt-2 text-xs text-muted-foreground">Cochez les réponses du stagiaire : elles sont reprises dans son évaluation des besoins. Une question sans réponse reste vide.</p>
      <div className="mt-3 space-y-3">
        {questions.map(q => (
          <div key={q.cle}>
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm">{q.titre}</span>
              {nbStagiaires > 1 && (
                <Button type="button" variant="ghost" size="sm" className="h-7 text-xs" disabled={!reponses[q.cle]?.length} onClick={() => onAppliquerATous(q.cle, reponses[q.cle] || [])}>
                  Appliquer à tous
                </Button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {q.choix.map(c => {
                const coche = !!reponses[q.cle]?.includes(c);
                return (
                  <button key={c} type="button" aria-pressed={coche} onClick={() => basculer(q, c)}
                    className={`rounded-md border px-2 py-1 text-xs transition-colors ${coche ? "border-primary bg-primary text-primary-foreground" : "border-input bg-background hover:bg-accent"}`}>
                    {coche ? "☒" : "☐"} {c}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </details>
  );
};

export default BesoinsFiche;
