import { z } from "zod";

export const deleteAccountSchema = z.object({ confirmation: z.literal("DELETE") });

export function passwordChangeError(password: string, confirmation: string): string | null {
  if (password.length < 8) return "Use at least 8 characters for your new password.";
  if (password !== confirmation) return "Passwords don’t match.";
  return null;
}