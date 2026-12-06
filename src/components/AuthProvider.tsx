import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

const AuthContext = createContext<{ user: User | null; loading: boolean; recovery: boolean }>({ user: null, loading: true, recovery: false });
export const useAccount = () => useContext(AuthContext);

// One session listener for the whole app. Medical records remain in the device store.
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [recovery, setRecovery] = useState(false);
  const router = useRouter();
  const queryClient = useQueryClient();
  useEffect(() => {
    let active = true;
    let revision = 0;
    const hash = new URLSearchParams(window.location.hash.slice(1));
    if (hash.get("type") === "recovery") setRecovery(true);

    if (!import.meta.env["VITE_SUPABASE_URL"] || !import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"]) {
      setLoading(false);
      return undefined;
    }

    let unsubscribe: (() => void) | undefined;
    try {
      const { data } = supabase.auth.onAuthStateChange((event, session) => {
        revision++;
        if (!active) return;
        setUser(session?.user ?? null);
        setLoading(false);
        if (event === "PASSWORD_RECOVERY") setRecovery(true);
        if (event === "SIGNED_OUT") setRecovery(false);
        if (["SIGNED_IN", "SIGNED_OUT", "USER_UPDATED"].includes(event)) {
          void router.invalidate();
          if (event !== "SIGNED_OUT") void queryClient.invalidateQueries();
        }
      });
      unsubscribe = () => data.subscription.unsubscribe();
      const initialRevision = revision;
      void supabase.auth.getUser().then(({ data: result }) => {
        if (active && revision === initialRevision) { setUser(result.user); setLoading(false); }
      }).catch(() => { if (active) setLoading(false); });
    } catch {
      setLoading(false);
    }

    return () => { active = false; unsubscribe?.(); };
  }, [router, queryClient]);
  return <AuthContext.Provider value={{ user, loading, recovery }}>{children}</AuthContext.Provider>;
}
