import { Link } from "@tanstack/react-router";
import { HeartPulse, Menu, ScanLine, X } from "lucide-react";
import { useState } from "react";
import { AccountControl } from "./AccountControl";
import { Button } from "./ui/button";

// The list of pages shown in the navigation bar.
const navLinks = [
  { to: "/", label: "Home" },
  { to: "/sos", label: "SOS" },
  { to: "/location", label: "Location" },
  { to: "/nearby", label: "Nearby" },
  { to: "/aid", label: "First Aid" },
  { to: "/medical", label: "Medical" },
  { to: "/contacts", label: "Contacts" },
  { to: "/dashboard", label: "My QR" },
  { to: "/rescuer", label: "Rescuer" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-navy-foreground/10 bg-navy/95 text-navy-foreground backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="group flex items-center gap-2 font-display text-lg font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-emergency text-emergency-foreground transition-transform group-hover:scale-105">
            <HeartPulse className="h-5 w-5 animate-heartbeat" />
          </span>
          <span className="tracking-wide">LIFE <span className="text-accent">LINK</span></span>
        </Link>
        <nav className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              className="rounded-full px-2.5 py-2 text-sm text-navy-foreground/75 transition hover:bg-navy-foreground/10 hover:text-navy-foreground active:scale-95"
              activeProps={{ className: "bg-navy-foreground/15 !text-navy-foreground shadow-sm" }}
            >
              {l.label}
            </Link>
          ))}
          <AccountControl />
          <Link to="/scan" className="group ml-2 flex items-center gap-1.5 rounded-full bg-emergency px-4 py-2 text-sm font-semibold text-emergency-foreground transition hover:scale-[1.03] hover:opacity-95 active:scale-95">
            <ScanLine className="h-4 w-4 transition-transform group-hover:scale-110" /> Scan Medical QR
          </Link>
        </nav>
        <div className="flex items-center gap-3 lg:hidden">
          <Link to="/scan" aria-label="Scan Medical QR" className="flex items-center gap-1.5 rounded-full bg-emergency px-3 py-1.5 text-xs font-semibold text-emergency-foreground">
            <ScanLine className="h-4 w-4" /> Scan QR
          </Link>
          <Button variant="ghost" size="icon" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      <nav
        aria-hidden={!open}
        className="mobile-nav flex flex-col gap-1 border-t border-navy-foreground/10 px-4 py-3 lg:hidden"
        data-open={open}
        inert={!open}
      >
        {navLinks.map((l) => (
          <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-navy-foreground/80 hover:bg-navy-foreground/10">
            {l.label}
          </Link>
        ))}
        <AccountControl />
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-navy py-8 text-center text-sm text-navy-foreground/70">
      <p className="font-display font-semibold text-navy-foreground">Life Link</p>
      <p className="mt-1">A first-year Design Thinking project · Educational prototype only.</p>
      <p className="mt-1">In a real emergency, call your local emergency number (112 in India).</p>
    </footer>
  );
}
