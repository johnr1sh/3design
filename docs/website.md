# 3Design website

The public-facing 3Design website is a static site served from the repository root and deployed through the connected Vercel project.

## Files

- \`index.html\` — semantic page structure and search metadata
- \`styles.css\` — responsive design system and layouts
- \`app.js\` — skill and bundle catalogue, search, filters, copy actions, and optional Three.js hero scene
- \`assets/\` — brand marks

The catalogue content is maintained in \`app.js\`. Keep skill names, install slugs, descriptions, and bundle membership aligned with \`.claude-plugin/marketplace.json\`.

## Local preview

Open \`index.html\` in a browser. The catalogue, filters, mobile navigation, and command-copy controls use native browser APIs. The Three.js hero is progressive enhancement and loads from jsDelivr; the rest of the site remains usable when that module is unavailable.

## Deployment

The repository is connected to the Vercel project `3design`. Pushes to `main` trigger a production deployment automatically. The live site is [3design-eight.vercel.app](https://3design-eight.vercel.app).

Vercel serves the root `index.html` as a static site. No build step or runtime framework is required.
