<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## App decisions
- Keep game rules in a pure client-safe module with unit tests; game components own only visit-scoped play state so games need no account or server calls.
- Fetch public external feeds in server functions with bounded requests; keep feed parsing pure and tested so upstream failures never produce invented content.
- The YouTube library uses the channel's public Atom feed; label its recent-upload limit and missing statistics instead of implying a complete catalog.
- Keep site pages public; accounts provide sign-in without gating videos or news.
- Own one auth-state subscription at the root, with query cache teardown before sign-out to avoid stale private data.
- Email-link sign-in requires an existing account; keep registration explicit and only offer typed email codes once custom auth templates deliver them.
- AI chat URLs identify separate account-owned threads; persist message parts in Cloud with owner-only RLS and verify ownership before inference.
- Use the Gateway SDK Responses stream with native web search, bounded recent context, safe source links, and no automatic inference replay.
- Compose the chat transcript, composer, markdown, and collapsed search activity from AI Elements; signed-out pages show only a sign-in invitation.
- Keep signed-in account controls on the public account screen; require current-password input for password changes and clear query caches before global sign-out to protect private history.
- Permanent deletion requires exact confirmation and a revalidated caller; delete owner-scoped chats before the server-only account removal and report partial failures honestly.
- The phone app lives in `expo/` beside the web app and shares its backend; game rules are mirrored in `expo/lib/games.ts` because the two bundles cannot import each other, so change both together.
- Until the phone app has its generated backend client, it reaches server-backed sections by opening the published website in the in-app browser rather than calling the backend directly.
