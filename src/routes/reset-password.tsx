import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useAccount } from "@/components/AuthProvider";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [
    { title: "Reset Password — Life Link" }, { name: "description", content: "Set a new password for your Life Link account." },
    { property: "og:title", content: "Reset Password — Life Link" }, { property: "og:description", content: "Securely reset your Life Link password." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }), component: ResetPasswordPage,
});
function ResetPasswordPage() {
  const { loading, user, recovery } = useAccount();
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  async function submit(event: FormEvent) {
    event.preventDefault(); setError("");
    if (password !== confirmation) { setError("Passwords do not match."); return; }
    if (!recovery || !user) { setError("Open a new password reset link from your email."); return; }
    setBusy(true);
    try {
      const check = await supabase.auth.getUser();
      if (check.error || !check.data.user) throw new Error("Your reset link has expired. Request a new one.");
      const result = await supabase.auth.updateUser({ password });
      if (result.error) throw result.error;
      setDone(true);
    } catch (e) { setError(e instanceof Error ? e.message : "Couldn't reset your password."); }
    finally { setBusy(false); }
  }
  return <section className="mx-auto max-w-md px-4 py-16">
    <h1 className="text-3xl font-bold">Reset password</h1>
    {loading ? <p className="mt-4">Checking your reset link…</p> : done ? <><p role="status" className="mt-4 text-success">Your password has been updated.</p><Button asChild className="mt-5"><Link to="/dashboard">Go to My QR</Link></Button></> : !user || !recovery ? <><p className="mt-4 text-muted-foreground">This reset link is missing or expired. Request a new link from Login.</p><Button asChild className="mt-5"><Link to="/auth">Back to login</Link></Button></> : <form className="mt-6 space-y-4" onSubmit={submit}>
      <label className="block text-sm font-medium">New password<input type="password" autoComplete="new-password" required minLength={8} disabled={busy} value={password} onChange={e => setPassword(e.target.value)} className="mt-1 h-11 w-full rounded-md border border-input bg-card px-3" /></label>
      <label className="block text-sm font-medium">Confirm password<input type="password" autoComplete="new-password" required minLength={8} disabled={busy} value={confirmation} onChange={e => setConfirmation(e.target.value)} className="mt-1 h-11 w-full rounded-md border border-input bg-card px-3" /></label>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <Button type="submit" disabled={busy} className="h-11 w-full">{busy ? "Saving…" : "Save new password"}</Button>
    </form>}
  </section>;
}
