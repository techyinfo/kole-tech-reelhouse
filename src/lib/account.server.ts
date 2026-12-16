import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export async function deleteOwnAccount(
  userId: string,
  client: SupabaseClient<Database>,
  admin: SupabaseClient<Database>,
) {
  // Revalidate identity before any destructive operation, even when called by middleware.
  const { data, error: identityError } = await client.auth.getUser();
  if (identityError || !data.user || data.user.id !== userId) throw new Error("Sign in again before deleting your account.");
  // The thread/message foreign key cascades message deletion; RLS still applies here.
  const { error: chatsError } = await client.from("ai_threads").delete().eq("user_id", userId);
  if (chatsError) throw new Error("Couldn’t delete your saved chats. Your account has not been deleted.");
  const { error: accountError } = await admin.auth.admin.deleteUser(userId);
  if (accountError) throw new Error("Your chats were deleted, but account deletion failed. Please try again.");
  return { deleted: true };
}