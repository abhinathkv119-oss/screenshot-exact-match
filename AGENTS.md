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

## Project rules

- Editable portfolio copy lives in `src/data/*.ts` (site, skills, services, projects, tools, education); section components in `src/components/site/` only render it. Why: the owner updates content without touching layout.
- Owner-managed content (contact details, photo, resume, certificates, project files, contact messages) lives in Lovable Cloud and is edited at `/admin`. Why: these change without a code edit.
- The site owner is the single `admin` row in `user_roles`, claimed once via `claim_owner()`; every write policy checks `has_role`. Why: one-owner site with no hard-coded account.
- The `portfolio` file bucket is private; public pages link files through `/api/public/file/$` (`fileUrl()` in `src/lib/portfolio.ts`), which only serves the allowed folders. Why: public buckets are blocked in this workspace.
- Contact form submits through `submitContactMessage` (stores first, then `notifyOwner`); entries that trip the hidden field or minimum fill time are stored flagged and not emailed.
- Modal and filter state on `/` lives in search params (`service`, `project`, `category`).
- `site_profile` is readable only by the owner; the public page gets it from `getPortfolioData`, which reads fixed columns with the server admin client. Why: no direct public data-API access to contact details.
