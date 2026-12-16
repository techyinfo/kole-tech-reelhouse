import { beforeEach, describe, expect, it, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { deleteOwnAccount } from "@/lib/account.server";
import { deleteAccountSchema } from "@/lib/account-options";

describe("Permanent account deletion", () => {
  const getUser = vi.fn();
  const eq = vi.fn();
  const remove = vi.fn(() => ({ eq }));
  const from = vi.fn(() => ({ delete: remove }));
  const deleteUser = vi.fn();
  const client = { auth: { getUser }, from } as unknown as SupabaseClient<Database>;
  const admin = { auth: { admin: { deleteUser } } } as unknown as SupabaseClient<Database>;
  beforeEach(() => {
    vi.clearAllMocks();
    getUser.mockResolvedValue({ data: { user: { id: "owner" } }, error: null });
    eq.mockResolvedValue({ error: null });
    deleteUser.mockResolvedValue({ error: null });
  });
  it("requires exact explicit confirmation", () => {
    expect(deleteAccountSchema.safeParse({ confirmation: "delete" }).success).toBe(false);
    expect(deleteAccountSchema.safeParse({ confirmation: "DELETE" }).success).toBe(true);
  });
  it("rejects missing or mismatched identities before deletion", async () => {
    getUser.mockResolvedValue({ data: { user: null }, error: null });
    await expect(deleteOwnAccount("owner", client, admin)).rejects.toThrow("Sign in again");
    getUser.mockResolvedValue({ data: { user: { id: "someone-else" } }, error: null });
    await expect(deleteOwnAccount("owner", client, admin)).rejects.toThrow("Sign in again");
    expect(from).not.toHaveBeenCalled();
    expect(deleteUser).not.toHaveBeenCalled();
  });
  it("deletes only the caller’s chats and account", async () => {
    await expect(deleteOwnAccount("owner", client, admin)).resolves.toEqual({ deleted: true });
    expect(from).toHaveBeenCalledWith("ai_threads");
    expect(eq).toHaveBeenCalledWith("user_id", "owner");
    expect(deleteUser).toHaveBeenCalledWith("owner");
  });
  it("keeps the account when chat removal fails", async () => {
    eq.mockResolvedValue({ error: new Error("failed") });
    await expect(deleteOwnAccount("owner", client, admin)).rejects.toThrow("account has not been deleted");
    expect(deleteUser).not.toHaveBeenCalled();
  });
  it("reports partial failure honestly so account deletion can be retried", async () => {
    deleteUser.mockResolvedValue({ error: new Error("failed") });
    await expect(deleteOwnAccount("owner", client, admin)).rejects.toThrow("chats were deleted");
  });
});