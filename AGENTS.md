# Next.js Template

## Stack

- **Language / Runtime**: TypeScript 7, Node (pinned in the Dockerfile)
- **Framework**: Next.js 16 (App Router), React 19, Tailwind 4
- **Tooling**: Biome (lint and format), Vitest with Testing Library
- **Package manager**: pnpm 12, `savePrefix: '~'` in `pnpm-workspace.yaml`, `packageManager` pinned in `package.json`

## Commands

```bash
pnpm install
pnpm dev
pnpm build
pnpm test          # vitest run, *.test.ts(x) beside the code
pnpm check         # biome check (lint and format)
pnpm lint:fix

# First time only
cp .env.example .env.local

# Docker image (listens on 3000)
docker build -t nextjs-template . && docker run -p 3000:3000 nextjs-template
```

CI (`.github/workflows/test.yml`) runs lint, build, unit tests, a Docker build, a dependency audit and a secret scan on every pull request. PR titles must follow Conventional Commits (`pr-title.yml`).

## Rules

- Biome formats: tabs, single quotes (also in JSX), no semicolons, 100 columns, trailing commas. Run `pnpm check` before committing.
- Never use `any`. Prefer small single purpose components and modules.
- Use arrow functions (`const x = () => {}`), not the `function` keyword (Biome plugin `no-function-declaration`). Pages, layouts and components are `const` arrow functions with a default export at the end.
- Import from `src` by bare path (`components/...`, `utils/...`), not `../..`. The alias is `"*": ["./src/*"]` in `tsconfig.json`.
- Keep `GET /api/health` cheap and free of dependencies: the Docker `HEALTHCHECK` calls it.
- `next.config.ts` sets `output: 'standalone'`, which the Dockerfile relies on.
- Tests live beside the source (`*.test.ts`, `*.test.tsx`).
- Use theme colours and tokens from `src/app/globals.css`, never a hex value written into a class.
- Secrets live in `.env*` files, never commit or print them. Add every setting to `.env.example` and `environment.d.ts`.
- The Dockerfile builds with `pnpm@12.26.0`, which must stay equal to `packageManager`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
