# Contributing

Thanks for wanting to help! A few things to know:

- **Open an issue first** for anything bigger than a typo, so we can agree on
  the approach before you spend time on it.
- **Keep PRs small.** One thing per PR is way easier to review.
- **Privacy first.** Read the principles in the README. If a change stores
  data about people (location, identity, behaviour), it won't be merged.
- **Translations.** Every UI string goes in `messages/en.json` and
  `messages/fr.json`. A test checks that both files have the same keys. If you
  don't speak French, add the English text in both and say so in the PR,
  someone will translate it.
- **Before pushing**, run:

  ```sh
  pnpm format && pnpm lint && pnpm typecheck && pnpm test && pnpm build
  ```

- Commit messages follow a loose
  [Conventional Commits](https://www.conventionalcommits.org) style
  (`feat:`, `fix:`, `docs:`, `chore:`...).

Be kind. This project exists for a community that gets enough hate already.
