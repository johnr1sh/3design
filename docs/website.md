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

## GitHub Pages

The \`.github/workflows/deploy-pages.yml\` workflow publishes only the website files when they change on \`main\`. The workflow attempts to enable Pages automatically. If the repository token cannot enable it, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source. A successful run publishes the site at the repository's GitHub Pages URL.

The workflow deliberately excludes plugin packages, source archives, and internal development files from the published artifact.
