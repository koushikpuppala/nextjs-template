# Next.js Template

A basic Next.js app to start new projects from. Click **Use this template** on GitHub to create your own copy.

## What is included

- Next.js 16 (App Router), React 19 and Tailwind 4
- `GET /api/health` liveness route
- Biome for lint and format, with a rule that prefers arrow functions
- Vitest and Testing Library for tests
- A multi stage Dockerfile using Next.js standalone output (non root user, `HEALTHCHECK`)
- GitHub Actions: tests, PR title check, CodeQL, dependency review, Dependabot
- `AGENTS.md` for AI coding tools, with `CLAUDE.md` pointing to it

## Getting started

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open <http://localhost:3000>.

## Scripts

| Script          | Does                     |
| --------------- | ------------------------ |
| `pnpm dev`      | Run the dev server       |
| `pnpm build`    | Production build         |
| `pnpm start`    | Run the production build |
| `pnpm test`     | Unit and component tests |
| `pnpm check`    | Lint and format check    |
| `pnpm lint:fix` | Fix lint problems        |

## Docker

```bash
docker build -t nextjs-template .
docker run -p 3000:3000 nextjs-template
```

## After you create a repo from this template

1. Change `name`, `repository`, `bugs` and `author` in `package.json`.
2. Update the copyright line in `LICENSE`.
3. Update the title and description in `src/app/layout.tsx`.
4. Add your settings to `.env.example` and `environment.d.ts`.
5. Run `/audit` in your AI tool, or edit `AGENTS.md` by hand, so it describes your project.

## License

[MIT](LICENSE)
