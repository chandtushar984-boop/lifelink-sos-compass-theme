import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, Crosshair, MapPin, Share2 } from "lucide-react";
import { useState } from "react";
import { DemoNotice, PageHeader } from "@/components/PageHeader";
import { sampleLocation as loc } from "@/lib/sample-data";

export const Route = createFileRoute("/location")({
  head: () => ({
    meta: [
      { title: "Location — Life Link" },
      { name: "description", content: "See how Life Link shares your precise location with responders." },
      { property: "og:title", content: "Location — Life Link" },
      { property: "og:description", content: "See how Life Link shares your precise location with responders." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LocationPage,
});

function LocationPage() {
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const coords = `${loc.lat}, ${loc.lng}`;
  // OpenStreetMap embed — free and needs no API key.
  const d = 0.008;
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${loc.lng - d},${loc.lat - d},${loc.lng + d},${loc.lat + d}&layer=mapnik&marker=${loc.lat},${loc.lng}`;

  const copy = () => { navigator.clipboard?.writeText(coords); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <>
      <PageHeader icon={<MapPin className="h-3.5 w-3.5" />} eyebrow="Location" title="Your location, shared instantly" text="Responders see exactly where you are — no need to explain directions under stress." />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 lg:grid-cols-3">
        <div className="overflow-hidden rounded-3xl border border-border shadow-card lg:col-span-2">
          <iframe title="Sample location map" src={mapUrl} className="h-[420px] w-full" loading="lazy" />
        </div>
        <div className="animate-fade-up space-y-4" style={{ animationDelay: "90ms" }}>
          <div className="rounded-3xl bg-card p-6 shadow-card">
            <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-success">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-success animate-gps-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
              </span>
              <Crosshair className="h-4 w-4" /> GPS active (sample)
            </p>
            <h3 className="mt-3 text-xl font-semibold">{loc.label}</h3>
            <p className="mt-2 font-mono text-sm text-muted-foreground">{coords}</p>
            <p className="text-sm text-muted-foreground">Accuracy {loc.accuracy}</p>
          </div>
          <button onClick={copy} className="flex w-full items-center justify-center gap-2 rounded-full border border-border bg-card py-3 font-medium transition hover:bg-muted active:scale-[0.98]">
            {copied ? <Check className="h-4 w-4 animate-pop-in text-success" /> : <Copy className="h-4 w-4" />} {copied ? "Copied!" : "Copy coordinates"}
          </button>
          <button onClick={() => setShared(true)} className="flex w-full items-center justify-center gap-2 rounded-full bg-emergency py-3 font-medium text-emergency-foreground transition hover:opacity-90 active:scale-[0.98]">
            <Share2 className="h-4 w-4" /> Share with contacts (demo)
          </button>
          {shared && <p className="animate-pop-in rounded-2xl bg-accent p-4 text-sm text-accent-foreground">Location shared with 4 emergency contacts (demo — nothing was actually sent).</p>}
        </div>
      </section>
      <DemoNotice />
    </>
  );
}
