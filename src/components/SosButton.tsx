import { CheckCircle2, Loader2, MapPin, X } from "lucide-react";
import { useEffect, useState } from "react";
import { sampleLocation } from "@/lib/sample-data";
import { useContacts } from "@/lib/use-saved-data";

// Demo SOS button. Flow: idle -> countdown (3s, can cancel) -> sending -> sent.
// Nothing real is sent — it only shows a confirmation on screen.
type Stage = "idle" | "countdown" | "sending" | "sent";

export function SosButton({ size = "lg" }: { size?: "md" | "lg" }) {
  const [stage, setStage] = useState<Stage>("idle");
  const [count, setCount] = useState(3);
  const [emergencyContacts] = useContacts();

  useEffect(() => {
    if (stage === "countdown") {
      if (count === 0) { setStage("sending"); return; }
      const t = setTimeout(() => setCount((c) => c - 1), 1000);
      return () => clearTimeout(t);
    }
    if (stage === "sending") {
      const t = setTimeout(() => setStage("sent"), 1500);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [stage, count]);

  const start = () => { setCount(3); setStage("countdown"); };
  const reset = () => setStage("idle");
  const dim = size === "lg" ? "h-48 w-48 text-4xl" : "h-36 w-36 text-3xl";

  return (
    <>
      <button
        onClick={start}
        className={`${dim} ${stage === "idle" ? "animate-sos" : ""} rounded-full bg-emergency font-display font-bold text-emergency-foreground ring-8 ring-emergency/20 transition hover:scale-105 active:scale-95`}
      >
        SOS
        <span className="block text-xs font-medium tracking-wide opacity-80">Tap for demo</span>
      </button>

      {stage !== "idle" && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-navy/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md animate-fade-up rounded-3xl bg-card p-8 text-center text-card-foreground shadow-card">
            {stage === "countdown" && (
              <>
                <p className="text-sm font-medium uppercase tracking-wider text-emergency">Sending alert in</p>
                <p className="my-4 font-display text-7xl font-bold text-foreground">{count}</p>
                <button onClick={reset} className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2 font-medium hover:bg-muted">
                  <X className="h-4 w-4" /> Cancel
                </button>
              </>
            )}
            {stage === "sending" && (
              <>
                <Loader2 className="mx-auto h-12 w-12 animate-spin text-emergency" />
                <p className="mt-4 font-display text-xl font-semibold">Sharing location & medical profile…</p>
              </>
            )}
            {stage === "sent" && (
              <>
                <CheckCircle2 className="mx-auto h-14 w-14 text-success" />
                <h3 className="mt-3 text-2xl font-bold">Emergency alert sent (demo)</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  In a real system, your location and medical details would now reach responders and your contacts.
                </p>
                <div className="mt-5 space-y-2 rounded-2xl bg-muted p-4 text-left text-sm">
                  <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-emergency" /> {sampleLocation.label}</p>
                  <p>Notified: {emergencyContacts.slice(0, 2).map((c) => c.name).join(", ")}</p>
                  <p>Nearest ambulance ETA: ~4 min</p>
                </div>
                <p className="mt-4 text-xs text-muted-foreground">No real alert was sent. This is an educational prototype.</p>
                <button onClick={reset} className="mt-5 w-full rounded-full bg-primary py-3 font-medium text-primary-foreground hover:opacity-90">
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
