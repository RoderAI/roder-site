# Roder Site

Marketing and documentation site for Roder, a Rust-native coding-agent harness and TUI inspired by OpenAI Codex and the original Gode agent harness.

The site is built with [Astro](https://astro.build/) and is deployed to GitHub Pages from the `master` branch.

## What is here

- `src/pages/` - Astro routes for the homepage, docs, eval dashboard, mission, contact, and other public pages.
- `src/layouts/` - shared page layouts for the main site and documentation pages.
- `src/components/` - reusable Astro components and architecture diagrams.
- `src/data/evalResults.ts` - eval run data rendered by the eval dashboard.
- `src/styles/` - global, page-specific, navigation, diagram, and home-page styles.
- `public/` - static assets, favicons, and logo images.
- `.github/workflows/deploy.yml` - GitHub Pages build and deploy workflow.

## Requirements

- Node.js 20 or newer
- npm

## Getting started

Install dependencies:

```sh
npm ci
```

Start the local development server:

```sh
npm run dev
```

Astro will print the local URL, typically `http://localhost:4321`.

## Scripts

```sh
npm run dev      # Start the Astro development server
npm run start    # Alias for npm run dev
npm run build    # Build the production site into dist/
npm run check:seo # Recheck the existing build's search metadata and social cards
npm run preview  # Preview the production build locally
npm run astro    # Run the Astro CLI
```

## Building

Run the production build before opening a PR or pushing changes that affect pages, styles, or data:

```sh
npm run build
```

The generated site is written to `dist/`.

The build checks indexable pages against the sitemap and validates canonical URLs, structured data, breadcrumbs and 1200 × 630 PNG previews. Add new docs pages to `src/data/docsNavigation.ts` to generate their previews. Other page cards are registered in `src/pages/og/[...slug].png.ts`. The homepage uses `public/og/roder.png`, and Flash keeps its train illustration.

## Deployment

Pushing to `master` triggers the `Deploy to GitHub Pages` workflow. The workflow:

1. Checks out the repository.
2. Installs Node.js 20 with npm caching.
3. Runs `npm ci`.
4. Runs `npm run build`.
5. Uploads `dist/` and deploys it with GitHub Pages.

The custom domain is configured through `public/CNAME`.

## Release watch

A Roder automation named "Roder changelog release watch" checks for new CLI and Desktop releases every 6 hours and publishes their changelog entries. Flash is not covered, because its entries are illustrated.

- `scripts/release-watch.prompt.md` holds the automation's prompt. The agent only writes the entry.
- `scripts/release-watch.mjs` decides what may ship. It skips drafts, prereleases, releases with missing assets and anything published in the last 30 minutes. It then validates the entry, runs `npm run build`, merges a PR and checks the live page. A failure stops the run without publishing.
- Entries are matched by version range on `master`, so a release already covered by hand is never published again.

It runs in its own clone at `~/.roder/automation-workspaces/roder-site`, marked with `git config roder.releaseWatch true`. The LaunchAgent `sh.roder.automations` keeps `roder app-server --enable-automations` running on the maintainer's Mac, so checks wait while the Mac is asleep or logged out and catch up with one run afterwards.

```sh
node scripts/automation-rpc.mjs automations/list    # Show the definition and its ID
node scripts/automation-rpc.mjs automations/runs '{"automationId":"<id>","limit":5}'
node scripts/automation-rpc.mjs automations/update '{"automationId":"<id>","patch":{"enabled":false}}'  # Pause it
launchctl bootout gui/$(id -u)/sh.roder.automations # Stop the scheduler until the next login
node --test scripts/release-watch.test.mjs          # Test the release rules
```

The helper is needed because `roder automations` in 0.7.53 ignores the configured store path. The automation keeps a copy of the prompt, so send the new text with `automations/update` after editing the file. Scheduler errors go to `~/.roder/logs/automations.log`.

## Editing notes

- Most content pages live in `src/pages/*.astro` or `src/pages/docs/*.astro`.
- Engineering blog posts live in `src/content/blog/`. Use a stable filename as the URL slug and set `title`, `description`, `publishedAt`, `category`, and optional `tags` in frontmatter. The archive, RSS feed, sitemap, and social preview are generated at build time.
- Shared navigation, metadata, and page chrome are managed by the layouts in `src/layouts/`.
- Update `src/data/evalResults.ts` when refreshing eval dashboard results.
- Keep static images and favicons in `public/` so they are served from the site root.
