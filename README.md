# Cherish: Homeboy Industries Supporter App (Prototype)

A mobile-first web app prototype for Homeboy supporters. It runs in iPhone Safari and can be added to the home screen.

> **Prototype only.** Every story, impact figure, event, product and price is sample content. No payments are taken and no form data is sent anywhere. Real participant stories need the person's written consent before they're published.

## What's in it
- **Home**: giving summary, quick actions, featured story, next event
- **Give**: monthly or one-time gifts, preset and custom amounts, where the gift goes, mock checkout
- **Daily Thought**: Thought of the Day YouTube playlist
- **Stories**: story list and full-page view (placeholder text)
- **Events & volunteering**: RSVPs, filters, volunteer interest form
- **Shop**: Homeboy social enterprise products with a cart and mock checkout

## Content (Sanity CMS)
Stories, events, Daily Thought and the Home banner can come from **Sanity**, a headless CMS where staff edit content without touching code. The editing app (Sanity Studio) is in [`studio/`](studio/README.md), along with the one-time setup steps.

- With no Sanity project ID set, the app uses the built-in sample content.
- To try a project without editing any files, add `?sanity=<projectId>` to the page URL.
- The giving summary, impact amounts and shop still use sample data. The shop will come from Shopify and giving from Blackbaud.

## Run it
Open `index.html` in any browser. It's one file with no build step.

On iPhone: open the hosted page in Safari → Share → **Add to Home Screen**.

## Roadmap
1. Host on GitHub Pages so the YouTube player can play inside the app
2. Replace sample content with approved Homeboy content and branding (stories, events, Daily Thought and banner are now editable in Sanity)
3. Connect real donations (payment provider TBD)
4. Wrap with Capacitor and submit to the App Store via an Apple Developer account
