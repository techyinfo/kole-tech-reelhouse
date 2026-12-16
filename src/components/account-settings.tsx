import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { deleteAccount } from "@/lib/account.functions";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { passwordChangeError } from "@/lib/account-options";

export function AccountSettings({ email }: { email: string }) {
  const client = useQueryClient();
  const navigate = useNavigate();
  const [current, setCurrent] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState("");
  const removeAccount = useServerFn(deleteAccount);
  async function permanentlyDelete(event: FormEvent) {
    event.preventDefault();
    if (deleteConfirmation !== "DELETE") return;
    setBusy(true); setError(""); setNotice("");
    try {
      await client.cancelQueries();
      await removeAccount({ data: { confirmation: "DELETE" } });
      client.clear();
      await supabase.auth.signOut({ scope: "local" });
      await navigate({ to: "/auth", replace: true });
    } catch (error) { setError(error instanceof Error ? error.message : "Couldn’t delete your account. Please try again."); }
    finally { setBusy(false); }
  }
  async function changePassword(event: FormEvent) {
    event.preventDefault(); setError(""); setNotice("");
    const invalid = passwordChangeError(password, confirmation);
    if (invalid) { setError(invalid); return; }
    setBusy(true);
    try {
      const { error } = await supabase.auth.updateUser({ password, current_password: current });
      if (error) throw error;
      setCurrent(""); setPassword(""); setConfirmation(""); setNotice("Your password has been updated.");
    } catch (error) { setError(error instanceof Error ? error.message : "Couldn’t change your password."); }
    finally { setBusy(false); }
  }
  async function changeEmail(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(""); setNotice("");
    try {
      const { error } = await supabase.auth.updateUser({ email: newEmail.trim() }, { emailRedirectTo: `${window.location.origin}/auth` });
      if (error) throw error;
      setNewEmail(""); setNotice("Check your current and new inboxes for any required confirmation links. Your account address changes only after confirmation.");
    } catch (error) { setError(error instanceof Error ? error.message : "Couldn’t request an email change."); }
    finally { setBusy(false); }
  }
  async function signOutEverywhere() {
    setBusy(true); setError(""); setNotice("");
    try {
      await client.cancelQueries(); client.clear();
      const { error } = await supabase.auth.signOut({ scope: "global" });
      if (error) throw error;
      await navigate({ to: "/auth", replace: true });
    } catch { setError("Couldn’t sign out all sessions. Please try again."); }
    finally { setBusy(false); }
  }
  const inputClass = "mt-2 h-11 w-full rounded-md border border-input bg-background px-3";
  return <section aria-label="Account settings" className="space-y-8 border-t border-border pt-8">
    <h2 className="font-display text-2xl font-semibold">Account settings</h2>
    <p className="break-words text-sm text-muted-foreground">Account email: {email}. This is your sign-in address, not an inbox hosted by TechElodeon.</p>
    <form onSubmit={changePassword} className="space-y-4">
      <h3 className="font-semibold">Change password</h3>
      <label className="block text-sm">Current password<input type="password" autoComplete="current-password" required value={current} onChange={(e) => setCurrent(e.target.value)} className={inputClass} /></label>
      <label className="block text-sm">New password<input type="password" autoComplete="new-password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} /></label>
      <label className="block text-sm">Confirm new password<input type="password" autoComplete="new-password" minLength={8} required value={confirmation} onChange={(e) => setConfirmation(e.target.value)} className={inputClass} /></label>
      <Button type="submit" disabled={busy}>Update password</Button>
      <p className="text-xs text-muted-foreground">Use at least 8 characters. If you use Google or Lovable and have no password, use Forgot password on the sign-in screen first.</p>
    </form>
    <form onSubmit={changeEmail} className="space-y-4">
      <h3 className="font-semibold">Change account email</h3>
      <label className="block text-sm">New email address<input type="email" autoComplete="email" required value={newEmail} onChange={(e) => setNewEmail(e.target.value)} className={inputClass} /></label>
      <Button type="submit" variant="outline" disabled={busy}>Send email change confirmation</Button>
    </form>
    <div className="space-y-3">
      <h3 className="font-semibold">Account security</h3>
      <p className="text-sm text-muted-foreground">Think someone knows your password? Change it, then sign out all sessions. Already-issued access tokens may remain valid until they expire.</p>
      <Button type="button" variant="outline" disabled={busy} onClick={signOutEverywhere}>Sign out all sessions</Button>
      <p className="text-xs text-muted-foreground">Tech news stays on the website; there are no newsletter emails. Sign-in, recovery and confirmation emails are used for account access. Password theft alerts are not enabled.</p>
    </div>
    <div className="space-y-3 border-t border-border pt-6">
      <h3 className="font-semibold">Delete account permanently</h3>
      <p className="text-sm text-muted-foreground">This deletes your TechElodeon account and all saved AI chats. It cannot be undone. It does not delete your email inbox or your Google or Lovable account.</p>
      {!deleting ? <Button type="button" variant="destructive" disabled={busy} onClick={() => setDeleting(true)}>Delete my account</Button> : <form onSubmit={permanentlyDelete} className="space-y-3">
        <label className="block text-sm">Type DELETE to confirm<input autoComplete="off" value={deleteConfirmation} onChange={(e) => setDeleteConfirmation(e.target.value)} className={inputClass} /></label>
        <div className="flex flex-wrap gap-3"><Button type="submit" variant="destructive" disabled={busy || deleteConfirmation !== "DELETE"}>Permanently delete account</Button><Button type="button" variant="outline" disabled={busy} onClick={() => { setDeleting(false); setDeleteConfirmation(""); }}>Cancel deletion</Button></div>
      </form>}
    </div>
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    {notice && <p role="status" className="text-sm text-primary">{notice}</p>}
  </section>;
}