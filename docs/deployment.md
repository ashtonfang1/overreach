# Deployment notes

Overreach is a static single-page app. It needs no server code, database, or secrets.

## Build

```bash
npm install
npm run build
```

The output is `dist/`: `index.html`, hashed JavaScript and CSS in `dist/assets/`, and bundled font subsets. Fonts ship with the app through Fontsource, so there are no runtime requests to font CDNs.

## Hosting

The app runs on any static host. The public demo is hosted on Freebuff Sites:

- Live URL: https://overreach-ga2xbp.freebuff.site
- Preview URL: https://overreach-ga2xbp-preview.freebuff.site
- Site ID: `8a9bf761-4ed5-4e6f-b070-2c436af31cda` (saved in the chat workspace at `workspace/site/urls.json`)

Freebuff Sites serves prebuilt Worker fetch handlers plus static assets. `site/worker.js` only forwards each request to the asset binding:

```js
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  }
};
```

The deploy manifest points the entrypoint at `site/worker.js`, sets `assetsDirectory` to the built `dist/` folder, and enables single-page-app fallback. Routes are hash-based (`#/calibrate`, `#/method`, `#/evidence`), so every page loads from `index.html`.

## Verify a deployment

1. Open `https://overreach-ga2xbp.freebuff.site/#/calibrate` and confirm the hero and five practice example chips render.
2. Click **Causal leap**. The verdict should be **Overreach**, gap 2 levels, score 62, with "Causal wording outruns the design" and the rewrite starting "In a cross-sectional survey of 2,140 high school students, energy drinks were associated with anxiety in teenagers."
3. Click **Quote check**. The verdict should be **Supported**, score 100, with no issues.
4. Edit the claim text and confirm the "You edited the text after this check" banner appears. Press **Measure again** and confirm it clears.
5. Reload the page and confirm recent checks come back from browser storage. Click **Clear history** to remove them.
6. Open Method and Evidence. Confirm 5 ladder levels, 6 rules, 2 citation cards with doi.org links, and evaluation stats 29 / 29 / 100% / 73.
7. Resize to 390 px wide and confirm no horizontal scroll and the ladder switches to a stacked list.

There is no data migration between hosts. Recent checks live only in each browser's `localStorage` under `overreach.recent.v1`.
