import { createFileRoute, Link } from "@tanstack/react-router";
import { HeartPulse, Hospital, MapPin, ShieldAlert, Users, Zap } from "lucide-react";
import { SosButton } from "@/components/SosButton";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Emergency Response Assistance — Life Link" },
      { name: "description", content: "Life Link reduces emergency response delays by sharing your location and medical info instantly." },
      { property: "og:title", content: "Emergency Response Assistance — Life Link" },
      { property: "og:description", content: "Life Link reduces emergency response delays by sharing your location and medical info instantly." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

// Feature cards shown on the home page — each links to its own page.
const features = [
  { to: "/sos", icon: ShieldAlert, title: "Emergency SOS", text: "One tap to alert responders and loved ones." },
  { to: "/location", icon: MapPin, title: "Live Location", text: "Share exactly where you are, instantly." },
  { to: "/nearby", icon: Hospital, title: "Nearby Help", text: "Find hospitals, ambulances and police nearby." },
  { to: "/medical", icon: HeartPulse, title: "Medical Profile", text: "Blood group, allergies and conditions ready." },
  { to: "/contacts", icon: Users, title: "Emergency Contacts", text: "Your trusted people, notified automatically." },
] as const;

function Home() {
  return (
    <>
      <section className="bg-hero text-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:grid-cols-2 md:py-28">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-sm font-semibold text-foreground shadow-card">
              <Zap className="h-3.5 w-3.5 text-emergency" /> Every second counts
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl">
              Help that reaches you <span className="text-emergency">faster.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Life Link connects you to emergency assistance in one tap — sharing your location and vital
              medical information so responders can act without delay.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/sos" className="rounded-full bg-emergency px-6 py-3 font-medium text-emergency-foreground transition hover:opacity-90">Try SOS demo</Link>
              <Link to="/nearby" className="rounded-full border-2 border-foreground/70 px-6 py-3 font-medium text-foreground transition hover:bg-foreground/10">Find nearby help</Link>
            </div>
          </div>
          <div
  className="flex flex-col items-center gap-4 animate-fade-up"
  style={{ animationDelay: "200ms" }}
>
  <SosButton />
  <p className="text-sm text-muted-foreground">
    Demo only · no real alert is sent
  </p>
</div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl font-bold">Everything you need in an emergency</h2>
        <p className="mt-2 text-muted-foreground">Designed to remove the delays that cost lives.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Link key={f.to} to={f.to} style={{ animationDelay: `${i * 80}ms` }}
              className="group animate-fade-up rounded-3xl border border-border bg-card p-6 shadow-card transition hover:-translate-y-1 hover:border-emergency/40">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-accent-foreground transition group-hover:bg-emergency group-hover:text-emergency-foreground">
                <f.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="grid gap-6 rounded-3xl bg-navy p-8 text-navy-foreground md:grid-cols-3 md:p-12">
          {[["8 min", "average delay we aim to cut"], ["1 tap", "to share location & medical info"], ["24/7", "access to nearby facilities"]].map(([n, t]) => (
            <div key={n}><p className="font-display text-4xl font-bold text-accent">{n}</p><p className="mt-1 text-navy-foreground/70">{t}</p></div>
          ))}
        </div>
      </section>
    </>
  );
}
