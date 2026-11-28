# Handoff: Bowercroft site — UI polish pass + Graphify

## Context
Static redesign of bowercroft.uk lives at `C:\Users\ID145\Downloads\BowercroftSite`. It replaced the original 2014 Xara-built site (multi-page, dated) with a single-page modern site: real property photos (warmed via CSS filter), a custom map overlay on a real map screenshot ("You are here" pointing to the actual marker, a "5 min" badge, a beach-icon badge, "The Cobb" label), guest testimonials pulled verbatim from the original site's Visitors Book pages, and icon-led feature tags throughout. Served locally via the `bowercroft-static` entry in `.claude/launch.json` (port 5174).

**Why this doc exists:** two design skills were enabled on the account mid-session — **Frontend Design** and **VectorLab UI/UX Skills** — plus a **Graphify** MCP connection was added. Skills only become invokable in a *new* session (this one's tool list was fixed at start), so this plan is meant to be hand carried into a fresh chat.

## Part 1 — UI/UX polish pass
Use **Frontend Design** for overall structural/implementation judgment, and VectorLab's specific skills as a checklist: `anti-slop`, `ux-audit`, `spacing`, `typography`, `motion`, `transitions`, `reduced-motion`, `viewports`, `surfaces`, `icon-buttons`, `labels`, `loaders`, `defaults`, `page-patterns`, `verbs`, `keyboard`, `colour-palette`. (`forms`/`empty-states` likely don't apply — no forms or empty states on this site.)

Suggested order:
1. `preview_start { name: "bowercroft-static" }`, then walk the live page section by section: hero → facts strip → cottage → rooms → gallery → map → testimonials → contact → footer.
2. Run `ux-audit` (or Frontend Design's own review) over that walk-through and note findings before touching code.
3. Run `anti-slop` as a second pass — catch generic-AI-design tells (gradients, emoji-as-icon, everything-centered). Site already avoids most of this; worth a fresh check with new eyes.
4. Check `spacing` + `typography` consistency (site uses Fraunces + Inter, a teal/navy/terracotta palette — keep to it).
5. Check `motion`/`transitions`/`reduced-motion` against the existing hovers (buttons, cards, gallery lightbox, nav underline) — `prefers-reduced-motion` is **not** yet explicitly handled anywhere in `style.css`, so that's a likely real finding.
6. Re-check `viewports` (mobile/tablet/desktop) after any change.
7. Apply fixes directly to `index.html` / `css/style.css` / `js/main.js`; verify each change in the Browser pane at both mobile and desktop widths before moving on.

## Part 2 — Graphify
**Status at handoff: blocked on a workspace mismatch.** The MCP connection in Claude is bound to "Dynamite's workspace" (handle `dynamite-s-workspace` — confirmed via `list_workspaces`, the only workspace this token can see). But the GitHub App install and the `bowercroft` repo were added under a *different* workspace, "Tom's workspace", seen in the Graphify web dashboard.

Next step for the user: open the workspace switcher in app.graphify.com.
- If "Dynamite's workspace" appears there → switch to it, redo the GitHub install and enable the `bowercroft` repo under that workspace, then resume indexing (it was sitting "Paused"/"Not indexed" last seen).
- If it doesn't appear → the Graphify MCP connector itself needs disconnecting and reconnecting under whichever account owns "Tom's workspace".

Once aligned, confirm with `setup_status` (should move off `needs_github`) and `list_repositories` (should list `bowercroft`, indexed).

**Caveat — set expectations low here:** Graphify indexes real codebases for symbol lookup, call graphs and change-impact analysis. BowercroftSite is a handful of static HTML/CSS/JS files with no functions to speak of, so Graphify won't add much even once connected. It's far more useful pointed at an actual coded project (e.g. Tom's portfolio site, once/if that becomes a git repo pushed to GitHub — it isn't yet, confirmed no `.git` folder). Don't block the UI pass on getting Graphify working.

## Key paths
- `C:\Users\ID145\Downloads\BowercroftSite\index.html`
- `C:\Users\ID145\Downloads\BowercroftSite\css\style.css`
- `C:\Users\ID145\Downloads\BowercroftSite\js\main.js`
- Preview: `preview_start { name: "bowercroft-static" }` → http://localhost:5174
