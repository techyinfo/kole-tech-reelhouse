// Signing in must not silently create an account; registration is explicit.
export function signInLinkOptions(origin: string) {
  return { shouldCreateUser: false, emailRedirectTo: `${origin}/auth` };
}