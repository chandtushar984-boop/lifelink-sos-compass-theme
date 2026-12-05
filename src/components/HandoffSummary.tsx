import { useServerFn } from "@tanstack/react-start";
import { ClipboardList, Copy, Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import { generateHandoff } from "@/lib/handoff.functions";
import type { Patient } from "@/lib/patient-store";

// Rescuer enters symptoms + observations; AI writes a handoff summary.
export function HandoffSummary({ patient }: { patient: Patient }) {
  const run = useServerFn(generateHandoff);
  const [symptoms, setSymptoms] = useState("");
  const [observations, setObservations] = useState("");
  const [summary, setSummary] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true); setError("");
    try {
      const { contacts: _c, id: _i, ...profile } = patient;
      const r = await run({ data: { profile, symptoms, observations } });
      if (r.summary) setSummary(r.summary); else setError(r.error ?? "Something went wrong.");
    } catch {
      setError("Couldn't create the summary. Please try again.");
    } finally { setLoading(false); }
  };

  const field = "mt-1 w-full rounded-xl border border-input bg-background p-3 text-sm outline-hidden focus:ring-2 focus:ring-ring";
  return (
    <div className="border-t border-border p-6">
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground"><ClipboardList className="h-4 w-4" /> Rescuer handoff notes</p>
      <label className="mt-4 block text-sm font-medium">Symptoms
        <textarea value={symptoms} onChange={(e) => setSymptoms(e.target.value)} rows={3} className={field} placeholder="e.g. Wheezing, short of breath, chest tightness" />
      </label>
      <label className="mt-3 block text-sm font-medium">Incident observations
        <textarea value={observations} onChange={(e) => setObservations(e.target.value)} rows={3} className={field} placeholder="e.g. Found seated at bus stop, conscious, inhaler not with him" />
      </label>
      <button onClick={submit} disabled={loading || !symptoms.trim()} className="mt-4 flex items-center gap-2 rounded-full bg-emergency px-5 py-3 font-semibold text-emergency-foreground hover:opacity-90 disabled:opacity-50">
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />} {loading ? "Writing summary…" : "Generate handoff summary"}
      </button>
      {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
      {summary && (
        <div className="mt-4 rounded-2xl bg-muted p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="font-semibold">Handoff summary</p>
            <button onClick={() => navigator.clipboard.writeText(summary)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><Copy className="h-4 w-4" /> Copy</button>
          </div>
          <p className="mt-2 whitespace-pre-wrap text-sm">{summary}</p>
          <p className="mt-3 text-xs text-muted-foreground">AI-generated · check before relying on it.</p>
        </div>
      )}
    </div>
  );
}
