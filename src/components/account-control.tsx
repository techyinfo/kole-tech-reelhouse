import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useAuth } from "./auth-context";
import { supabase } from "@/integrations/supabase/client";
export function AccountControl() {
  const { session } = useAuth();
  const client = useQueryClient();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function signOut() {
    setBusy(true); setError("");
    try {
      await client.cancelQueries(); client.clear();
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      await navigate({ to: "/auth", replace: true });
    } catch { setError("Couldn’t sign out. Please try again."); }
    finally { setBusy(false); }
  }
  return <div className="flex flex-wrap items-center gap-2 px-3 text-sm font-semibold">
    <Link to="/auth" className="underline decoration-primary decoration-2 underline-offset-4">{session ? "Account settings" : "Sign in"}</Link>
    {!session && <Link to="/auth" search={{ mode: "signup" }} className="rounded-full border-2 border-foreground bg-primary px-3 py-1.5 text-primary-foreground">Sign up free</Link>}
    {session && <button disabled={busy} type="button" onClick={signOut}>{busy ? "Signing out…" : "Sign out"}</button>}
    {error && <p role="alert">{error}</p>}
  </div>;
}
