# devport

My developer portfolio: a single static page with my projects, experience and GitHub activity, plus a write-up page per featured project.

Built with SvelteKit (Svelte 5) and `@sveltejs/adapter-static`. Design inspired by [jasoncameron.dev](https://jasoncameron.dev).

## Develop

```sh
npm install
npm run dev
```

## Build

```sh
npm run build   # writes the static site to build/
npm run preview
```

Live data (GitHub commits, line counts and languages, the One-Line-Leets problem map, Chennai Metro ridership from the tracker's CSV, and Trainset Tracker's `/api/fleet.json`) is fetched **at build time**, so the deployed site is fully static. A daily redeploy (`.github/workflows/redeploy.yml`, needs a `VERCEL_DEPLOY_HOOK` secret) keeps it fresh. If GitHub can't be reached, the build falls back to the snapshot in `src/lib/data/snapshot.ts`.

Optional: set `GITHUB_TOKEN` (a read-only token is enough) to avoid API rate limits and to load the contribution calendar, which needs the GraphQL API.

## Where things live

| Path | What |
| --- | --- |
| `src/lib/data/site.ts` | name, links, education |
| `src/lib/data/projects.ts` | featured projects and their write-ups |
| `src/lib/data/experience.ts` | work experience |
| `src/lib/server/github.ts` | build-time data fetching (GitHub, ridership, fleet) |
| `src/lib/components/` | UI pieces (metro map, problem map, cards, widgets) |

The Namma Metro line geometry comes from my [trainset-tracker](https://github.com/PratyushBalaji/trainset-tracker) route map.

## License

[AGPL-3.0](LICENSE)
