import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/auth-context";
export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [{ title: "Reset Password — TechElodeon" }, { name: "description", content: "Choose a new password for your TechElodeon account." }, { property: "og:title", content: "Reset Password — TechElodeon" }, { property: "og:description", content: "Securely reset your account password." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
  component: ResetPasswordPage,
});
function ResetPasswordPage() {
  const { session, ready, recovery: recoverySession } = useAuth();
  const [recovery, setRecovery] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => { setRecovery(new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery" || new URLSearchParams(window.location.search).get("type") === "recovery"); }, []);
  async function submit(event: FormEvent) {
    event.preventDefault(); setError("");
    if (password !== confirm) { setError("Passwords don’t match."); return; }
    setBusy(true);
    try { const { error } = await supabase.auth.updateUser({ password }); if (error) throw error; setDone(true); }
    catch (error) { setError(error instanceof Error ? error.message : "Couldn’t update your password."); }
    finally { setBusy(false); }
  }
  return <div className="mx-auto max-w-md px-6 py-16"><h1 className="font-display text-4xl font-semibold">Set a new password</h1>
    {done ? <p className="mt-6" role="status">Your password has been updated. <Link to="/auth" className="text-primary">Continue to your account</Link></p> : !ready ? <p className="mt-6">Checking reset link…</p> : !session || (!recovery && !recoverySession) ? <div className="mt-6"><p>This reset link is missing or expired.</p><Link to="/auth" search={{ mode: "forgot" }} className="mt-4 block text-primary">Request a new reset link</Link></div> : <form onSubmit={submit} className="mt-8 space-y-5">
      <label className="block">New password<input type="password" autoComplete="new-password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 h-11 w-full rounded-md border border-input bg-background px-3" /></label>
      <label className="block">Confirm new password<input type="password" autoComplete="new-password" minLength={8} required value={confirm} onChange={(e) => setConfirm(e.target.value)} className="mt-2 h-11 w-full rounded-md border border-input bg-background px-3" /></label>
      <Button type="submit" disabled={busy} className="h-11 w-full">{busy ? "Updating…" : "Update password"}</Button>
    </form>}{error && <p role="alert" className="mt-5 text-destructive">{error}</p>}
  </div>;
}
