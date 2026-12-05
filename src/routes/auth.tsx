import { createFileRoute, Link } from "@tanstack/react-router";
import { HeartPulse, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { useAccount } from "@/components/AuthProvider";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [
    { title: "Login & Registration — Life Link" },
    { name: "description", content: "Sign in or create your Life Link account. Medical records remain on your device." },
    { property: "og:title", content: "Login & Registration — Life Link" },
    { property: "og:description", content: "Access your Life Link account securely." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }), component: AuthPage,
});

function GoogleMark() {
  return <svg aria-hidden="true" className="!size-[18px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>;
}

function AuthPage() {
  const { user, loading } = useAccount();
  const navigate = Route.useNavigate();
  const [mode, setMode] = useState<"login" | "register" | "forgot">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  function changeMode(next: typeof mode) { setMode(next); setMessage(""); setError(""); setPassword(""); }
  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      if (mode === "forgot") {
        const result = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` });
        if (result.error) throw result.error;
        setMessage("If an account exists for this email, you'll receive a password reset link.");
      } else if (mode === "register") {
        const result = await supabase.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: window.location.origin } });
        if (result.error) throw result.error;
        if (result.data.session) await navigate({ to: "/dashboard" });
        else setMessage("Check your email to confirm your account before signing in.");
      } else {
        const result = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (result.error) throw result.error;
        await navigate({ to: "/dashboard" });
      }
    } catch (e) { setError(e instanceof Error ? e.message : "Couldn't complete this request. Please try again."); }
    finally { setBusy(false); }
  }
  async function social(provider: "google" | "lovable") {
    setBusy(true); setError("");
    try {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: window.location.origin });
      if (result.error) throw result.error;
      if (result.redirected) return;
      await navigate({ to: "/dashboard" });
    } catch (e) { setError(e instanceof Error ? e.message : "Sign-in couldn't be completed."); }
    finally { setBusy(false); }
  }
  return <section className="mx-auto max-w-md px-4 py-10 sm:py-16">
    <HeartPulse className="mx-auto h-10 w-10 text-emergency" />
    <h1 className="mt-3 text-center text-3xl font-bold">Life Link</h1>
    <div className="mt-7 rounded-lg border border-border bg-card p-5 sm:p-7">
      {loading ? <p role="status" className="text-center text-muted-foreground">Loading account…</p> : user ? <>
        <h2 className="text-xl font-semibold">You're signed in</h2><p className="mt-2 break-all text-muted-foreground">{user.email}</p>
        <Button asChild className="mt-5 w-full"><Link to="/dashboard">Go to My QR</Link></Button>
      </> : <>
        {mode !== "forgot" ? <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Account access">
          <Button role="tab" aria-selected={mode === "login"} disabled={busy} variant={mode === "login" ? "default" : "secondary"} onClick={() => changeMode("login")}>Login</Button>
          <Button role="tab" aria-selected={mode === "register"} disabled={busy} variant={mode === "register" ? "default" : "secondary"} onClick={() => changeMode("register")}>Register</Button>
        </div> : <h2 className="text-xl font-semibold">Reset your password</h2>}
        <form onSubmit={submit} className="mt-5 space-y-4">
          <label className="block text-sm font-medium">Email<input className="mt-1 h-11 w-full rounded-md border border-input bg-background px-3 focus:outline-none focus:ring-2 focus:ring-ring" type="email" autoComplete="email" required maxLength={254} value={email} onChange={e => setEmail(e.target.value)} disabled={busy} /></label>
          {mode !== "forgot" && <label className="block text-sm font-medium">Password<input className="mt-1 h-11 w-full rounded-md border border-input bg-background px-3 focus:outline-none focus:ring-2 focus:ring-ring" type="password" autoComplete={mode === "register" ? "new-password" : "current-password"} required minLength={mode === "register" ? 8 : 1} value={password} onChange={e => setPassword(e.target.value)} disabled={busy} /></label>}
          {error && <p role="alert" className="break-words text-sm text-destructive">{error}</p>}
          {message && <p role="status" className="text-sm text-success">{message}</p>}
          <Button type="submit" disabled={busy} className="h-11 w-full">{busy && <Loader2 className="animate-spin" />}{busy ? "Please wait…" : mode === "login" ? "Sign in" : mode === "register" ? "Create account" : "Send reset link"}</Button>
        </form>
        <Button variant="link" className="mt-2 px-0" disabled={busy} onClick={() => changeMode(mode === "forgot" ? "login" : "forgot")}>{mode === "forgot" ? "Back to login" : "Forgot password?"}</Button>
        {mode !== "forgot" && <div className="mt-4 space-y-3 border-t border-border pt-5">
          <Button className="google-auth h-11 w-full gap-2.5 px-3" variant="outline" disabled={busy} onClick={() => social("google")}><GoogleMark />Continue with Google</Button>
          <Button className="h-11 w-full" variant="outline" disabled={busy} onClick={() => social("lovable")}><HeartPulse />Continue with Lovable</Button>
        </div>}
      </>}
    </div>
    <p className="mt-4 text-center text-sm text-muted-foreground">Medical details and contacts stay on this device.</p>
    <Button asChild variant="link" className="mt-2 w-full text-foreground"><Link to="/">Back to Life Link</Link></Button>
  </section>;
}
