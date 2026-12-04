# Cherish content: Sanity Studio

Staff use this Studio to edit what the Cherish app shows. Nobody needs to touch code.

| In the Studio | In the app |
| --- | --- |
| **Home banner** | Message at the top of Home, shown between its start and end dates |
| **Stories** | Stories tab. Turn on "Feature on the Home screen" to put a story on Home |
| **Events & volunteering** | Events tab and "Coming up" on Home. Past events disappear on their own |
| **Daily Thought** | Daily Thought screen. Shows the newest entry dated today or earlier |

Only **published** content shows in the app. Drafts stay private until someone presses **Publish**.

> **Privacy:** don't put participant records, case notes, health information or contact details in the CMS. A real story needs the person's written consent before it's published. Keep the consent form in your normal records system, then tick "Written consent is on file". The Studio won't publish a non-sample story until that box is ticked.

---

## One-time setup (about 20 minutes, done on a Mac)

You need Node.js 22.12 or newer (`node -v` to check; install from nodejs.org).

> **Status (Dec 4, 2026):** Steps 1, 2 and 4 are done. The project is **Cherish**, ID `bq10xl34`, in the Homeboy Industries organization. The GitHub Pages origin is added. The project ID is now the default in `index.html` and the Studio config, so `.env` is optional.

### 1. Create the Sanity project
1. Go to **sanity.io** and sign up **with a Homeboy staff email**. Store the login in the password manager.
2. Create a new project named **Cherish** with a dataset named **production**, and keep the dataset **public**. Public means anyone can *read published* content (the same content the app shows). Editing still requires a staff login.
3. Note the **Project ID** (8 characters, like `abc123de`) on sanity.io/manage.

### 2. Let the app read from Sanity
On sanity.io/manage → your project → **API → CORS origins**, add these (leave "Allow credentials" off):
- `https://homeboy-industries.github.io`
- Any custom domain you use later (for example `https://cherish.homeboyindustries.org`)

### 3. Run and publish the Studio
```bash
cd studio
npm install
npm run import-samples        # optional: loads the sample stories, events, banner and thought
npm run dev                   # try it at http://localhost:3333
npm run deploy                # publishes it to https://homeboy-cherish.sanity.studio
```
The first `import-samples` or `deploy` asks you to log in to Sanity in the browser.

### 4. Point the app at the project
In `index.html`, set the project ID in the `CMS` line near the top of the script:
```js
const CMS = { projectId: "abc123de", dataset: "production", apiVersion: "2025-02-19" };
```
**To test before changing the file,** open the live prototype with `?sanity=abc123de` added to the address, for example
`https://homeboy-industries.github.io/cherish-app/?sanity=abc123de`

The strip at the top of the app tells you which content it's showing:
- "content from Sanity": it's connected.
- "couldn't reach Sanity": check the Project ID and the CORS origin from step 2.
- "sample content": no Project ID is set.

### 5. Invite editors
sanity.io/manage → **Members** → invite staff as **Editors**. The free plan includes 20 seats.

---

## Notes for whoever maintains this
- The app reads Sanity's public CDN API (`<projectId>.apicdn.sanity.io`) with one GROQ query (`CMS_QUERY` in `index.html`). It uses no token, and there are no secrets in the repo.
- All CMS text is escaped before it's displayed, and links must start with `https://`.
- The same query and content types will work in the React Native / Expo app later, through `@sanity/client`.
- Published changes can take up to about a minute to appear because of Sanity's CDN cache.
