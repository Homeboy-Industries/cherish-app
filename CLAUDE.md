# Cherish app: notes for Claude

Homeboy Industries' supporter app prototype. Background and decisions are in the claude.ai project doc `claude/cherish-prototype-decisions.md`. Search it rather than reading the whole thing.

## Keep sessions lean
- **Don't read all of `index.html` (about 39 KB).** Use `grep -n` with the names in the map below, then read only those lines.
- Don't open `studio/package-lock.json` or `node_modules`.
- Use the test kit in `tests/`. Don't write new test scripts.
- Only take screenshots when the person asks to see something or the layout changed.
- Skip web searches for things already decided in the project doc. Only search for facts that change (prices, versions, policies).
- Keep replies short: say what changed and what's needed from the person.

## Map of `index.html` (one file: HTML, CSS and JS, no build step)
| Area | Find it with |
| --- | --- |
| CMS settings (Sanity project ID) | `const CMS =` |
| Sample content | `let STORIES`, `let EVENTS`, `const PRODUCTS`, `const IMPACT` |
| Sanity loading | `CMS_QUERY`, `loadCMS`, `mapStory`, `mapEvent`, `blocksToParas`, `esc`, `safeUrl` |
| Screens | `function Home`, `Give`, `Stories`, `Events`, `Shop`, `Thought`, `bannerCard`, `eventRow`, `thumb` |
| Sheets and actions | `openCheckout`, `openCart`, `openVolunteer`, `toggleRsvp`, `addCart` |
| Routing and startup | `const SCREENS`, `function render`, `async function init` |
| Daily Thought fallback | `TOTD_PLAYLIST`, `TOTD_EMBED`, `CAN_EMBED` |

## Sanity Studio (`studio/`)
- Schemas: `studio/schemaTypes/{story,event,dailyThought,announcement}.ts`. Menu: `studio/structure.ts`.
- Sample content: `studio/seed/sample-content.ndjson`.
- Check: `cd studio && SANITY_STUDIO_PROJECT_ID=abc123de npx sanity schema validate`.
- To add or change a content field, use the **cherish-content-change** skill (`.claude/skills/`).

## Testing
```bash
cd tests && npm install && python3 -I browser_test.py
```
This runs the real `CMS_QUERY` against the sample content plus edge cases (injected HTML, past events, future banners), opens the app in headless Chrome with mocked Sanity responses, and prints JSON. Expect: 0 injected img tags, "content from Sanity" in CMS mode, and "couldn't reach Sanity" in fail mode. Screenshots go to `tests/shots/`. When the seed events' dates pass, move them later.

## Rules that don't change
- **No secrets in the repo.** The Sanity project ID isn't secret. Shopify and Blackbaud tokens are.
- **No real participant or donor data** anywhere: not in code, seed files or the CMS. A real story needs written consent.
- Escape all CMS text with `esc()`, and allow only `https://` links (`safeUrl`).
- Sample content stays labeled as sample.
- The repo is public, and GitHub Pages serves `main`. Work on a branch and open a PR. Don't push to `main`.
