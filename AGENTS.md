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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Auth screens share src/components/auth-layout.tsx (split panel on lg+, centered max-w form) — one place to keep sign-in/sign-up consistent.
- Theme is monochrome; dark mode is the `.dark` class on <html>, saved in localStorage "scorek-theme" — no theme library needed.
- Signed-in screens live under the pathless `src/routes/_shell` layout, wrapped by `src/components/app-shell.tsx` (sidebar + top bar) — one shell for every app page.
- Shared app UI (Card, StatCard, Badge, Btn, Skeleton, EmptyState, ErrorState) lives in `src/components/app-ui.tsx`; reuse it instead of styling per screen.
- Theme choice (light/dark/system) goes through `src/lib/theme.ts` so auth and app screens stay in sync.
- Dark feature cards use the `hero` token, not `panel`: `panel` inverts in dark mode (auth side panel), `hero` stays dark.
- App screen data comes from `src/lib/mock-data.ts` until real APIs are wired; keep the same shapes when swapping.
