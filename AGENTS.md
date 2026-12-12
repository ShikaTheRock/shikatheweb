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

## Static skeleton
- Embed content files through Vite raw imports and parse Markdown/YAML in the shared content module; this avoids runtime filesystem reads and keeps article text out of components.
- Explicitly prerender all public paths with automatic discovery disabled; article loaders supply both rendered content and leaf metadata at build time.
- Keep locale articles and Grimoire index placeholders un-nested with trailing-underscore route segments; content pages without an Outlet must never hide article children.
- Use reusable SVG emblems, retro windows, and a shared bilingual layout; keep animations in CSS/requestAnimationFrame and fonts self-hosted to preserve the reference without external runtime services.
- Use a root meta refresh plus client navigation for the default-language redirect so it works from static HTML with JavaScript disabled.
- Keep Home and placeholder UI text, window titles and menu-state labels in the bilingual i18n dictionary; personal content and proper names remain in content files to preserve file-based authoring.
- Default omitted orbit fields and empty orbit YAML to empty strings so partial personal updates cannot prevent pages from loading.
