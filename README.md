# allyway

An open source map of LGBTQ+-friendly places around the world 🏳️‍🌈

Bars, cafés, doctors, therapists, associations, shelters, events. The idea is
simple: help people find places where they can just be themselves, with
reviews from the community.

It's very early. Right now there's only the project setup and a home page.
The map comes next.

## Privacy principles

Every feature has to fit these:

- **We store places, never people.** No user tracking, no analytics on who
  looks at what.
- **Your location is never stored.** If the map uses it to center itself,
  it stays in your browser.
- **No public profiles.** Reviews are anonymous.
- **No ads, no trackers.**

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript (strict)
- [next-intl](https://next-intl.dev) for translations (English and French
  for now)
- Postgres
- MapLibre GL with OpenStreetMap tiles (coming in the next PR)

## Running it locally

You need Node 24 (see `.nvmrc`), pnpm and Docker.

```sh
pnpm install
cp .env.example .env.local
docker compose up -d   # Postgres on localhost:5432, not used by the app yet
pnpm dev
```

Then open http://localhost:3000. You'll be sent to `/en` or `/fr` depending
on your browser language.

Useful scripts:

| Command             | What it does                      |
| ------------------- | --------------------------------- |
| `pnpm dev`          | dev server                        |
| `pnpm lint`         | ESLint                            |
| `pnpm typecheck`    | TypeScript                        |
| `pnpm test`         | Vitest                            |
| `pnpm format`       | Prettier (write)                  |
| `pnpm format:check` | Prettier (check only, CI uses it) |
| `pnpm build`        | production build                  |

CI runs format check, lint, typecheck, tests and build on every PR.

## Roadmap

- [x] Project setup + CI
- [ ] Map + search
- [ ] Add a place
- [ ] Reviews
- [ ] Moderation
- [ ] More translations
- [ ] Public API
- [ ] PWA (installable, works offline-ish)

## Contributing

Yes please! Have a look at [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
