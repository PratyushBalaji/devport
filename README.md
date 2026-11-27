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

GitHub data (latest commits, line counts, languages, the One-Line-Leets problem map) is fetched **at build time**, so the deployed site is fully static. Rebuild (for example on a daily schedule) to refresh it. If GitHub can't be reached, the build falls back to the snapshot in `src/lib/data/snapshot.ts`.

Optional: set `GITHUB_TOKEN` (a read-only token is enough) to avoid API rate limits and to load the contribution calendar, which needs the GraphQL API.

## Where things live

| Path | What |
| --- | --- |
| `src/lib/data/site.ts` | name, links, education |
| `src/lib/data/projects.ts` | featured projects and their write-ups |
| `src/lib/data/experience.ts` | work experience |
| `src/lib/data/live.ts` | Trainset Tracker fleet and Chennai Metro ridership snapshots (to be replaced by APIs) |
| `src/lib/server/github.ts` | build-time GitHub fetching |
| `src/lib/components/` | UI pieces (metro map, problem map, cards, widgets) |

The Namma Metro line geometry comes from my [trainset-tracker](https://github.com/PratyushBalaji/trainset-tracker) route map.

## License

[AGPL-3.0](LICENSE)
