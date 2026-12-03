# Next.js Template

## Stack

- **Language / Runtime**: TypeScript 7, Node (pinned in the Dockerfile)
- **Framework**: Next.js 16 (App Router, Cache Components), React 19, Tailwind 4
- **Validation**: `zod` 4
- **Backend**: the NestJS template (`nestjs-template`), called from the server only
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
docker build -t nextjs-template . && docker run -p 3000:3000 -e BACKEND_URL=http://host.docker.internal:8080 nextjs-template
```

The Notes example needs the backend: start `nestjs-template` (see its README), which listens on 8080. `BACKEND_URL` says where it is.

CI (`.github/workflows/test.yml`) runs lint, build, unit tests, a Docker build, a dependency audit and a secret scan on every pull request. PR titles must follow Conventional Commits (`pr-title.yml`).

## Folder map (`src`)

| Folder        | Holds                                                                                                                                                                  |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app`         | routes only: layouts, pages, route handlers. Keep logic out of it                                                                                                      |
| `components`  | UI. `ui/` is generic (button, text field, toast). The rest is grouped by feature (`notes/`)                                                                            |
| `actions`     | server actions (create, update, delete) and the server side data loader (`get-notes`). They validate, call the backend through `lib/api-client`, then refresh the page |
| `lib`         | helpers that touch the outside: `api-client` (calls the backend), `api-path` (checks ids before they enter a URL)                                                      |
| `utils`       | pure helper functions: `cn`, `format-date`, `response`, `zod-errors`                                                                                                   |
| `contexts`    | React contexts: `ToastContext` (messages)                                                                                                                              |
| `reducers`    | state logic kept out of components: `form`                                                                                                                             |
| `validations` | zod schemas: `notes`                                                                                                                                                   |
| `constants`   | fixed values: `api` (backend URL, paths), `routes`, `notes` (limits)                                                                                                   |
| `types`       | every shared type: API shapes, forms, toast, component props, `Note`                                                                                                   |
| `styles`      | `globals.css`: Tailwind import and the colour tokens                                                                                                                   |

## Data flow (Notes example)

`app/notes/page.tsx` (server) wraps `NotesLoader` (server, loads data with `actions/notes/get-notes`) in `Suspense`. It passes the notes to `NotesView` (client). The form (`NoteForm`) validates with zod, then `NotesView` calls a server action. The action validates again, calls the NestJS API through `lib/api-client`, and on success calls `revalidatePath('/notes')`, so the server sends new `notes` props. A toast shows the backend's message.

## Add a feature

1. Add the type to `types`, the limits to `constants`, the zod schema to `validations`.
2. Add server actions to `actions/<feature>/`, copying the three in `actions/notes`.
3. Build the UI in `components/<feature>/` and a page in `app/<feature>/page.tsx`. Put the data loader inside `Suspense`.
4. Add the route to `constants/routes.ts`.
5. Add `*.test.ts(x)` beside each file.

## Rules

- Biome formats: tabs, single quotes (also in JSX), no semicolons, 100 columns, trailing commas. Run `pnpm check` before committing.
- Never use `any`. Prefer small single purpose components and modules.
- Use arrow functions (`const x = () => {}`), not the `function` keyword (Biome plugin `no-function-declaration`). Pages, layouts and components are `const` arrow functions with a default export at the end.
- Declare types in `src/types` and import them with `import type` (Biome plugin `no-local-type-declaration`; exempt: tests and `src/types`). Component props types go in `types/components.ts`.
- Import from `src` by bare path (`components/...`, `utils/...`), not `../..`. The alias is `"*": ["./src/*"]` in `tsconfig.json`.
- Only the server talks to the backend. `BACKEND_URL` and `BACKEND_API_KEY` have no `NEXT_PUBLIC_` prefix and must not get one.
- Server actions validate their input again with zod: anything sent from a browser can be changed. An id that goes into a URL passes through `pathId`.
- Client components are the exception: add `'use client'` only to files that need state, effects or browser APIs.
- Give every form field a unique id (`useId`). Two forms can be on one page.
- Keep `GET /api/health` cheap and free of dependencies: the Docker `HEALTHCHECK` calls it.
- `next.config.ts` sets `output: 'standalone'`, which the Dockerfile relies on.
- Tests live beside the source (`*.test.ts`, `*.test.tsx`). Mock server actions with `vi.mock('actions/...')`.
- Use theme colours and tokens from `src/styles/globals.css`, never a hex value written into a class.
- Secrets live in `.env*` files, never commit or print them. Add every setting to `.env.example` and `environment.d.ts`.
- The Dockerfile builds with `pnpm@12.26.0`, which must stay equal to `packageManager`.

## Gotchas

- Cache Components is on: reading data in a page needs a `Suspense` boundary around the component that reads it, or the build fails.
- Dates are formatted in UTC (`utils/format-date`) so the server and the browser print the same text. A local time zone would cause hydration errors.
- pnpm refuses releases younger than a day (`minimumReleaseAge`). Do not add `minimumReleaseAgeExclude` entries to get around it: wait a day or pin the previous version.
- Browser automation tabs that are not in front never finish React's streaming swap, so a page can look stuck on its loading text. Bring the tab to the front.

## Context files

- [src/actions/AGENTS.md](src/actions/AGENTS.md) (server actions and server side data loaders that call the backend)

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
