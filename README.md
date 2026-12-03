# Next.js Template

A small Next.js app that shows how this project is organised, with a complete working example (Notes) that talks to the NestJS backend. Click **Use this template** on GitHub to start your own copy.

It pairs with [nestjs-template](https://github.com/koushikpuppala/nestjs-template), which provides the API.

## What is included

- Next.js 16 (App Router, Cache Components), React 19, Tailwind 4
- A Notes page: list, add, edit and delete, through server actions
- zod validation in the browser and again on the server
- A form reducer, a toast context, and a small API client
- `GET /api/health` liveness route
- Biome, Vitest and Testing Library
- A Dockerfile (Next.js standalone output) and GitHub Actions for tests, CodeQL and more
- `AGENTS.md` for AI coding tools, with `CLAUDE.md` pointing to it

## Getting started

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open <http://localhost:3000>. The home page lists what each folder is for. The Notes page needs the backend:

1. Start [nestjs-template](https://github.com/koushikpuppala/nestjs-template) (it listens on port 8080).
2. Check `BACKEND_URL` in `.env.local` points at it (the default does).
3. Open <http://localhost:3000/notes>.

If the backend is not running, the page says so instead of showing an empty list.

## How the code is organised

```
src/
  app/            routes only: layout, pages, health route
  components/     ui/ (button, text field, toast) and notes/ (the example)
  actions/        server actions and the data loader for notes
  lib/            api-client (calls the backend), api-path (checks ids)
  utils/          pure helpers (classNames, formatDate, response, zod errors)
  contexts/       ToastContext
  reducers/       form reducer
  validations/    zod schemas
  constants/      backend URL, routes, limits
  types/          every shared type
  styles/         globals.css
```

## How the Notes example works

```
app/notes/page.tsx            server: the page
  NotesLoader                 server: loads the notes (actions/notes/get-notes)
    NotesView                 client: the list and the form
      NoteForm                client: form state in a reducer, checks with zod
        server action         server: checks again, calls the API, refreshes the page
          NestJS API → PostgreSQL
```

Read the files in that order. Each one is short.

## Add your own feature

1. Add the type (`types`), limits (`constants`) and schema (`validations`).
2. Copy the three actions in `actions/notes` and change them.
3. Build the components in `components/<feature>` and a page in `app/<feature>`. Keep the data loader inside `Suspense`.
4. Add the route to `constants/routes.ts` and tests beside each file.

## Scripts

| Script                         | Does                     |
| ------------------------------ | ------------------------ |
| `pnpm dev`                     | run the dev server       |
| `pnpm build` / `pnpm start`    | production build and run |
| `pnpm test`                    | unit and component tests |
| `pnpm check` / `pnpm lint:fix` | lint and format          |

## Settings

Listed in `.env.example`. All of them are server only (none starts with `NEXT_PUBLIC_`), so nothing here reaches the browser.

| Variable          | Meaning                                                        |
| ----------------- | -------------------------------------------------------------- |
| `BACKEND_URL`     | where the NestJS API listens (default `http://localhost:8080`) |
| `BACKEND_API_KEY` | only when the backend has `API_KEY` set                        |

## Docker

```bash
docker build -t nextjs-template .
docker run -p 3000:3000 -e BACKEND_URL=http://host.docker.internal:8080 nextjs-template
```

## After you create a repo from this template

1. Change `name`, `repository`, `bugs` and `author` in `package.json`, and the copyright line in `LICENSE`.
2. Update the title and description in `src/app/layout.tsx`.
3. Replace the Notes example with your own feature, or keep it as a reference.
4. Update `AGENTS.md` so it describes your project.

## License

[MIT](LICENSE)
