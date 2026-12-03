import { useEffect, useState } from "react";
import { preparerCapturesAgenda } from "@/lib/agendaCapture";

export default function AgendaDocumentPreview({ html }: { html: string }) {
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    setContent(""); setError("");
    preparerCapturesAgenda(html).then(value => { if (active) setContent(value); }).catch(e => { if (active) setError(e instanceof Error ? e.message : "Capture impossible"); });
    return () => { active = false; };
  }, [html]);
  if (error) return <p role="alert">{error}</p>;
  if (!content) return <p role="status">Préparation de l’agenda…</p>;
  return <iframe title="Aperçu" className="flex-1 w-full bg-background" srcDoc={content} />;
}