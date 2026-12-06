import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ChevronRight, Info, ScanLine, Siren } from "lucide-react";
import { useEffect, useState } from "react";
import { DemoNotice, PageHeader } from "@/components/PageHeader";
import { findPatient, rememberScan, type Patient } from "@/lib/patient-store";

export const Route = createFileRoute("/rescuer")({
  head: () => ({
    meta: [
      { title: "Rescuer Dashboard — Life Link" },
      { name: "description", content: "Scan a Life Link Medical QR to see a patient's emergency information." },
      { property: "og:title", content: "Rescuer Dashboard — Life Link" },
      { property: "og:description", content: "Scan a Life Link Medical QR to see a patient's emergency information." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Rescuer,
});

function Rescuer() {
  const navigate = useNavigate();
  const [recent, setRecent] = useState<{ patient: Patient; at: string }[]>([]);
  useEffect(() => {
    const history = JSON.parse(localStorage.getItem("lifelink-scan-history") ?? "[]") as { id: string; at: string }[];
    setRecent(history.flatMap((h) => { const patient = findPatient(h.id); return patient ? [{ patient, at: h.at }] : []; }));
  }, []);

  return (
    <>
      <PageHeader icon={<Siren className="h-3.5 w-3.5" />} eyebrow="Rescuer / Family Dashboard" title="Find out who needs help" text="Scan the patient's Life Link Medical QR to see their blood group, allergies and who to call." />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <Link to="/scan" className="group flex animate-fade-up items-center justify-center gap-3 rounded-3xl bg-emergency py-8 font-display text-2xl font-bold text-emergency-foreground shadow-card transition hover:scale-[1.01] active:scale-[0.99] md:text-3xl">
          <ScanLine className="h-8 w-8 transition-transform group-hover:scale-110" /> SCAN MEDICAL QR
        </Link>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-card p-6 shadow-card">
            <h3 className="text-lg font-semibold">Recent scans</h3>
            {recent.length === 0 && <p className="mt-3 text-sm text-muted-foreground">No scans yet.</p>}
            <ul className="mt-3 space-y-2">
              {recent.map(({ patient, at }) => (
                <li key={patient.id}>
                  <button onClick={() => { rememberScan(patient.id); navigate({ to: "/patient" }); }} className="group flex w-full items-center justify-between rounded-2xl bg-muted px-4 py-3 text-left transition hover:bg-secondary">
                    <span><span className="font-medium">{patient.name}</span> <span className="text-sm text-muted-foreground">· {patient.bloodGroup} · {new Date(at).toLocaleTimeString()}</span></span>
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-card p-6 shadow-card">
            <h3 className="flex items-center gap-2 text-lg font-semibold"><Info className="h-5 w-5 text-primary" /> How this demo works</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              <li>Each QR holds only a patient ID — never medical details.</li>
              <li>Patient records are stored in this browser for the demo, so scan QR codes created on this same device.</li>
              <li>Scanning across different phones needs a shared online database, which this prototype doesn't use yet.</li>
            </ul>
            <Link to="/dashboard" className="mt-4 inline-block text-sm font-medium text-emergency hover:underline">Open My Medical QR →</Link>
          </div>
        </div>
      </section>
      <DemoNotice />
    </>
  );
}
