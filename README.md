# Oddment

A small daily museum game by Damien (XAVORIAN). Every UTC day, a drawer opens with six illustrated objects. Five share a curator's rule; pick the one that doesn't belong, optionally choose a theory, and lock your one guess. The result reveals the rule, the community split and yesterday's archive. Bring a dissenting theory to the post comments.

## Play locally

Requires Node 24+. Run `npm install`, then `npm run dev:local`. Open the Vite URL printed in the terminal, followed by `/splash.html` or `/game.html`. The local server uses an in-memory Redis substitute: restarting it clears all guesses. Use `?day=2026-12-01&user=ada` to choose a UTC day and mock player; use a different `user` to add another community vote. These overrides only exist in local mode. Some sample days: 2026-12-01, 2026-12-02, 2026-12-03, 2026-12-04, 2026-12-05 and 2026-12-06.

Run `npm test`, `npm run test:types`, and `npm run build` for the offline unit tests, TypeScript checks and production build.

## Daily rules and streaks

The date is determined on the server in UTC. A stable rotation assigns a drawer to each date. A correct first guess adds one to a streak; a wrong guess resets it. An unplayed day breaks the streak at the next UTC midnight. Before playing today, the header shows the streak through yesterday, if any. A guess cannot be changed. Once today's result is open, yesterday's rule is available in the archive. The reason chip is optional and does not affect scoring.

## Devvit playtest and upload

On a machine with a Reddit account and the Devvit CLI, log in with `devvit login`. Run `npm install`, `npm run build`, and `devvit upload`, then `devvit playtest` and follow the CLI prompts to install in a public test subreddit with fewer than 200 members. Create a post using the moderator menu if needed. Confirm that the expanded game, comments link, user identity and Redis persistence work on Reddit. **Do not publish or submit for app review until after the hackathon.** Never run `npm run launch` for this submission. The listing, test subreddit and public test post must be created by a logged-in human; none are claimed here.

## Architecture

The official React template supplies the Devvit Web entrypoints and Hono server. `src/client` contains the inline preview, expanded React interface and original code-drawn SVGs. `src/shared/catalog.ts` defines the deterministic catalogue; `src/shared/game.ts` scores on the server and reads Redis-style state. `src/server` uses `@devvit/web/server` context and Redis; `src/local.ts` provides an isolated mock API with the same logic. The production API ignores local date/user parameters. Guess claims use Redis `incrBy` to admit one request per player/day; only the winning request stores a guess and increments its tally. Streaks are calculated from daily guess records.

The catalogue currently contains 60 date slots assembled from ten authored visual-rule families, each with six named variants. These are useful for development but do **not** yet meet the brief's stronger requirement for 60 independently hand-authored, distinctive drawers. The property captions also make the current puzzles very easy. Expand and playtest the catalogue before submission. The Redis claim, guess write and tally increment are separate operations: a server failure between them can leave a claim without a saved guess or tally. Replace this with a tested atomic transaction/recovery strategy before live use.

## Credits and license

Original game and illustrations by Damien (XAVORIAN). Built on Reddit's official React Devvit template. Project code and original art are offered under the MIT license; see `LICENSE`.
