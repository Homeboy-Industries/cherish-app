---
name: cherish-content-change
description: Use when adding, renaming or removing a field or content type that staff edit in the Cherish Sanity Studio (stories, events, Daily Thought, Home banner), so the Studio, the app's query, the app's display and the sample content all stay in step.
---

# Change Cherish CMS content

A content change touches five places. Change all five in one pass, then test once.

1. **Schema:** `studio/schemaTypes/<type>.ts`. Use `defineField`, give staff a plain-language `description`, and add `validation` where a wrong value would break the app. A new type also goes in `schemaTypes/index.ts` and `studio/structure.ts`.
2. **Query:** `CMS_QUERY` in `index.html` (`grep -n CMS_QUERY`). Add the field to the projection. For images, use `"x": field.asset->url`.
3. **Mapper:** `mapStory`, `mapEvent`, or the `BANNER`/`THOUGHT` lines in `loadCMS`. Wrap text in `esc()` and links in `safeUrl()`. Rich text goes through `blocksToParas()`.
4. **Display:** the screen function (`grep -n "function <Screen>"`). Read only that function. If the field is optional, show nothing when it's empty.
5. **Sample content:** `studio/seed/sample-content.ndjson`. Add the field to at least one sample doc. Sample docs keep `"isSample": true`.

## Check
```bash
cd studio && SANITY_STUDIO_PROJECT_ID=abc123de npx sanity schema validate
cd ../tests && python3 -I browser_test.py
```
If the new field is shown on screen, add a line for it to `tests/browser_test.py`.

## Tell the person
- What staff will see in the Studio.
- That the deployed Studio needs `cd studio && npm run deploy` again before staff see new fields. Content already published keeps working.
- Commit on a branch and open a PR. Never push to `main`.
