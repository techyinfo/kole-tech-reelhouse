import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { useAuth } from "@/components/auth-context";
import { AccountControl } from "@/components/account-control";
import { AccountSettings } from "@/components/account-settings";
import { z } from "zod";
import { signInLinkOptions } from "@/lib/auth-options";
export const Route = createFileRoute("/auth")({
  validateSearch: z.object({ mode: z.string().optional() }),
  head: () => ({ meta: [{ title: "Sign in — TechElodeon" }, { name: "description", content: "Sign in or create a TechElodeon account with email, Google or Lovable." }, { property: "og:title", content: "Sign in — TechElodeon" }, { property: "og:description", content: "Your TechElodeon account." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
  component: AuthPage,
});
function GoogleMark() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" style={{ width: 18, height: 18 }}><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>;
}
function AuthPage() {
  const { session, ready } = useAuth();
  const { mode: rawMode } = Route.useSearch();
  const mode = rawMode === "signup" || rawMode === "forgot" || rawMode === "link" ? rawMode : "signin";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(""); setNotice("");
    try {
      if (mode === "link") {
        const { error } = await supabase.auth.signInWithOtp({ email: email.trim(), options: signInLinkOptions(window.location.origin) });
        if (error) throw error;
        setNotice("Check your inbox and spam folder. Open the sign-in link in the email to sign in; no password is needed. If you haven’t signed up yet, create a free account first.");
      } else if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` });
        if (error) throw error;
        setNotice("If an account matches that email, you’ll receive a password reset link.");
      } else if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: window.location.origin } });
        if (error) throw error;
        setNotice(data.session ? "Your account is ready." : "Check your email to confirm your account before signing in.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
      }
    } catch (error) { setError(error instanceof Error ? error.message : "Couldn’t complete sign-in. Please try again."); }
    finally { setBusy(false); }
  }
  async function social(provider: "google" | "lovable") {
    setBusy(true); setError(""); setNotice("");
    try { const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/auth` }); if (result.error) throw result.error; }
    catch (error) { setError(error instanceof Error ? error.message : "Sign-in could not be completed."); }
    finally { setBusy(false); }
  }
  return <div className="mx-auto max-w-md px-6 py-16">
    <p className="font-mono text-xs uppercase tracking-widest text-primary">TechElodeon account</p>
    <h1 className="mt-3 font-display text-4xl font-semibold">{session ? "You’re signed in" : mode === "signup" ? "Create a free account" : mode === "forgot" ? "Reset your password" : mode === "link" ? "Sign in by email" : "Welcome back"}</h1>
    {!ready ? <p className="mt-6" role="status">Checking your session…</p> : session ? <div className="mt-8 space-y-6"><p className="break-words text-muted-foreground">Signed in as {session.user.email}</p><AccountControl /><Link to="/videos" className="block text-primary">Browse the library →</Link><AccountSettings email={session.user.email ?? "Unavailable"} /></div> : <>
      <p className="mt-4 text-sm text-muted-foreground">Videos and tech news are free to browse without signing in. No profile details are required.</p>
      <nav aria-label="Account options" className="mt-6 grid grid-cols-2 gap-2">
        <Link to="/auth" search={{ mode: "signin" }} aria-current={mode === "signin" ? "page" : undefined} className={mode === "signin" ? "rounded-md bg-primary px-4 py-3 text-center text-sm text-primary-foreground" : "rounded-md border border-border px-4 py-3 text-center text-sm"} onClick={() => { setError(""); setNotice(""); setPassword(""); }}>Sign in</Link>
        <Link to="/auth" search={{ mode: "signup" }} aria-current={mode === "signup" ? "page" : undefined} className={mode === "signup" ? "rounded-md bg-primary px-4 py-3 text-center text-sm text-primary-foreground" : "rounded-md border border-border px-4 py-3 text-center text-sm"} onClick={() => { setError(""); setNotice(""); setPassword(""); }}>Sign up free</Link>
      </nav>
      {mode === "link" && <p className="mt-5 text-sm text-muted-foreground">Use the email address you signed up with. Read your messages in your usual email app or mail provider’s website, then open the sign-in link. TechElodeon does not provide an email inbox.</p>}
      {(mode === "signin" || mode === "signup") && <div className="mt-8 grid gap-3">
        <Button type="button" variant="outline" disabled={busy} onClick={() => social("google")} className="h-11 gap-[10px] px-3 font-medium" style={{ backgroundColor: "#FFFFFF", borderColor: "#747775", color: "#1F1F1F" }}><GoogleMark />Continue with Google</Button>
        <Button type="button" variant="outline" disabled={busy} onClick={() => social("lovable")} className="h-11"><LovableMark className="size-[18px]" />Continue with Lovable</Button>
        <p className="my-3 text-center text-xs text-muted-foreground">or continue with email</p>
      </div>}
      <form onSubmit={submit} className="mt-6 space-y-5">
        <div><label htmlFor="email" className="mb-2 block text-sm font-medium">Email</label><input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="h-11 w-full rounded-md border border-input bg-background px-3" /></div>
        {mode !== "forgot" && mode !== "link" && <div><label htmlFor="password" className="mb-2 block text-sm font-medium">Password</label><input id="password" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} minLength={mode === "signup" ? 8 : 1} required value={password} onChange={(e) => setPassword(e.target.value)} className="h-11 w-full rounded-md border border-input bg-background px-3" />{mode === "signup" && <p className="mt-2 text-xs text-muted-foreground">Use at least 8 characters.</p>}</div>}
        <Button type="submit" disabled={busy} className="h-11 w-full">{busy ? "Please wait…" : mode === "signup" ? "Create free account" : mode === "forgot" ? "Send reset link" : mode === "link" ? "Send sign-in link" : "Sign in"}</Button>
      </form>
      <div className="mt-6 flex flex-wrap justify-between gap-4 text-sm text-primary">
        <Link to="/auth" search={{ mode: mode === "signin" ? "signup" : "signin" }} onClick={() => { setError(""); setNotice(""); setPassword(""); }}>{mode === "signin" ? "Create an account" : "Back to sign in"}</Link>
        {mode === "signin" && <Link to="/auth" search={{ mode: "link" }} onClick={() => { setError(""); setNotice(""); setPassword(""); }}>Email me a sign-in link</Link>}
        {mode === "signin" && <Link to="/auth" search={{ mode: "forgot" }} onClick={() => { setError(""); setNotice(""); }}>Forgot password?</Link>}
      </div>
    </>}
    {error && <p role="alert" className="mt-6 text-sm text-destructive">{error}</p>}
    {notice && <p role="status" className="mt-6 text-sm text-primary">{notice}</p>}
  </div>;
}
