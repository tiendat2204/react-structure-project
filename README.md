# react-structure-project

A ready-to-code starter for single-page React apps: React 19, Vite 8, TypeScript 6, TanStack Router (file routes) and
Query, Tailwind CSS 4 with shadcn/ui, plus linting, formatting, commit hooks, unit and e2e tests, Docker and CI already
wired. Clone it and start writing features; no init step.

It ships one small example (mock login, a protected layout, and an `/examples` list with a table and a form) so every
layer has a working reference. Delete it when you no longer need it.

## Quick start

```bash
npx degit tiendat2204/react-structure-project my-app && cd my-app && pnpm install && cp .env.example .env && pnpm dev
```

Open http://localhost:5173 and sign in with any email and a password of 6+ characters (`VITE_USE_MOCKS=true`).

Requires Node 22+ and pnpm 10.

## Stack

| Area          | Package                                                          | Version                        |
| ------------- | ---------------------------------------------------------------- | ------------------------------ |
| UI runtime    | react, react-dom                                                 | 19.2.9                         |
| Build         | vite, @vitejs/plugin-react                                       | 8.4.4, 6.3.1                   |
| Language      | typescript                                                       | 6.0.3                          |
| Routing       | @tanstack/react-router, @tanstack/router-plugin                  | 1.171.0, 1.170.1               |
| Server state  | @tanstack/react-query (+ devtools)                               | 5.108.8                        |
| Tables        | @tanstack/react-table                                            | 8.21.3                         |
| Styling       | tailwindcss, @tailwindcss/vite, tw-animate-css                   | 4.3.5                          |
| Components    | shadcn (CLI), radix-ui, class-variance-authority, tailwind-merge | 4.24.1, 1.9.1                  |
| Icons         | lucide-react                                                     | 1.94.0                         |
| Forms         | react-hook-form, @hookform/resolvers, zod                        | 7.93.0, 5.9.2, 4.6.7           |
| Client state  | zustand                                                          | 5.1.0                          |
| HTTP          | axios, js-cookie                                                 | 1.22.0, 3.0.8                  |
| UX            | motion, sonner, next-themes                                      | 12.43.0, 2.0.8, 0.4.6          |
| Unit tests    | vitest, jsdom, @testing-library/react, user-event, jest-dom      | 4.1.12, 29.1.1, 16.3.3         |
| E2E tests     | @playwright/test, @axe-core/playwright                           | 1.66.1, 4.14.1                 |
| Lint / format | eslint, neostandard, typescript-eslint, prettier                 | 9.39.5, 0.13.0, 8.76.0, 3.10.3 |
| Git hooks     | husky, lint-staged, @commitlint/cli (conventional)               | 9.1.7, 17.7.0, 21.3.0          |

Exact resolved versions are pinned in `pnpm-lock.yaml`.

## Folder structure

```
.
├── .github/workflows/ci.yml   # CI: install, lint, format check, typecheck, unit tests, build (+ e2e on PRs)
├── .husky/                    # pre-commit runs lint-staged, commit-msg runs commitlint
├── public/                    # Static files served as-is (favicon)
├── scripts/                   # Node scripts (route tree generation for tsc/CI)
├── tests/
│   └── e2e/                   # Playwright specs (smoke flow + axe accessibility check)
├── src/
│   ├── __tests__/             # Vitest setup (jest-dom, jsdom polyfills)
│   ├── app/                   # App root: providers + router, wires API client hook points
│   ├── components/
│   │   ├── ui/                # shadcn/ui primitives (button, input, card, table, ...)
│   │   └── layout/            # App shell pieces (header, theme toggle)
│   ├── config/                # Typed access to import.meta.env
│   ├── constants/             # API endpoints, token keys, app-wide constants
│   ├── features/              # One folder per feature (see below)
│   │   ├── auth/              # Login schema, service, form, types
│   │   └── examples/          # Example list: service, query hooks, table, form
│   ├── hooks/                 # Generic React hooks (debounced value, media query)
│   ├── lib/                   # Framework glue: axios client, query client, token storage
│   ├── providers/             # Router instance and global providers (Query, theme, toasts)
│   ├── routes/                # TanStack Router file routes (routeTree.gen.ts is generated)
│   ├── stores/                # zustand stores (auth)
│   ├── styles/                # globals.css: Tailwind entry + shadcn theme tokens
│   ├── types/                 # Shared TypeScript types (pagination, API errors)
│   ├── utils/                 # Pure helpers (cn, sleep)
│   └── main.tsx               # Entry point
├── Dockerfile                 # Multi-stage: pnpm build, then nginx serving dist/
├── nginx.conf                 # SPA fallback, long cache for hashed assets, optional /api proxy
├── docker-compose.yml         # Build and run the image on :8080
└── components.json            # shadcn CLI config (aliases, Tailwind CSS file)
```

A feature folder keeps everything a feature owns:

```
src/features/<feature>/
├── api/          # <feature>.service.ts: calls apiClient (or mocks)
├── components/   # Feature UI
├── hooks/        # React Query hooks and query keys
├── schemas/      # zod schemas + inferred input types
└── types/        # Domain types
```

## Scripts

| Script                 | What it does                                                                           |
| ---------------------- | -------------------------------------------------------------------------------------- |
| `pnpm dev`             | Vite dev server on :5173 (regenerates the route tree on save)                          |
| `pnpm build`           | Generate route tree, typecheck, production build to `dist/`                            |
| `pnpm preview`         | Serve the production build locally                                                     |
| `pnpm lint`            | ESLint (neostandard + typescript-eslint + react-hooks)                                 |
| `pnpm lint:fix`        | ESLint with autofix                                                                    |
| `pnpm format`          | Prettier write                                                                         |
| `pnpm format:check`    | Prettier check (CI)                                                                    |
| `pnpm typecheck`       | Generate route tree, then `tsc -b --noEmit`                                            |
| `pnpm test`            | Vitest, single run                                                                     |
| `pnpm test:watch`      | Vitest, watch mode                                                                     |
| `pnpm test:coverage`   | Vitest with v8 coverage                                                                |
| `pnpm test:e2e`        | Playwright (starts the dev server). First run: `pnpm exec playwright install chromium` |
| `pnpm test:e2e:ui`     | Playwright UI mode                                                                     |
| `pnpm check`           | lint + format check + typecheck + unit tests                                           |
| `pnpm routes:generate` | Regenerate `src/routeTree.gen.ts` without Vite                                         |

Docker: `docker compose up --build`, then open http://localhost:8080. `VITE_*` values are build args, because Vite bakes
them into the bundle.

## Environment

Copy `.env.example` to `.env`. Only `VITE_*` variables reach the browser, and all of them are public once built.

| Key                 | Meaning                                                          |
| ------------------- | ---------------------------------------------------------------- |
| `VITE_APP_TITLE`    | Title shown in the header and the tab                            |
| `VITE_API_BASE_URL` | Base URL of your API, e.g. `https://api.example.com/api/v1`      |
| `VITE_USE_MOCKS`    | `true`: services answer from in-memory mocks. `false`: real HTTP |

Add a new key in three places: `.env.example`, `src/vite-env.d.ts` and `src/config/env.ts`.

## Conventions

### Adding a route

Create a file under `src/routes/`; the router plugin regenerates `src/routeTree.gen.ts` while `pnpm dev` runs (or run
`pnpm routes:generate`). The file name is the path:

| File                                      | URL                          |
| ----------------------------------------- | ---------------------------- |
| `routes/about.tsx`                        | `/about`                     |
| `routes/_authenticated/settings.tsx`      | `/settings` (protected)      |
| `routes/_authenticated/users/$userId.tsx` | `/users/:userId` (protected) |

```tsx
// src/routes/_authenticated/settings.tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/settings')({
  component: () => <h1>Settings</h1>
})
```

Folders named `_components` or `_hooks` inside `routes/` are ignored by the generator, so route-local pieces can sit
next to the route. Keep URL state (page, filters) in `validateSearch`, and warm data in `loader` with
`context.queryClient.ensureQueryData(...)` as `routes/_authenticated/examples.tsx` does.

### Adding a feature

1. `src/features/<name>/types/` and `schemas/`: domain types and zod schemas.
2. `api/<name>.service.ts`: one object of async functions that call `apiClient`.
3. `hooks/use-<name>.ts`: a query-key factory plus `useQuery`/`useMutation` hooks; mutations invalidate the keys.
4. `components/`: UI that uses the hooks.
5. A route in `src/routes/` that composes the components.

Features import from `@/components`, `@/lib`, `@/hooks`, `@/stores`, `@/utils`, never from another feature's internals.
Add shadcn primitives with `pnpm dlx shadcn@latest add <component>`; they land in `src/components/ui/`.

### API client

`src/lib/api-client.ts` exports a configured axios instance:

- the request interceptor adds `Authorization: Bearer <access token>` from `tokenStorage` (cookies by default);
- on a `401`, the response interceptor calls `POST /auth/refresh` once (concurrent failures share one refresh), stores
  the new tokens and retries the request;
- if the refresh is refused, it clears the tokens and calls the handler set with `setSessionExpiredHandler`
  (`src/app/App.tsx` logs out and redirects to `/login?redirect=...`);
- `toApiError(error)` turns any thrown value into `{ status, title, message, code?, errors? }` for the UI.

```ts
const { data } = await apiClient.get<Paginated<User>>(API_ENDPOINTS.USERS.LIST, { params: { page: 1 } })
```

Adjust `requestNewTokens()` and `ProblemDetails` to match your backend's refresh endpoint and error body.

### Auth guard

`src/routes/_authenticated.tsx` is a pathless layout route. Its `beforeLoad` reads the zustand store and throws
`redirect({ to: '/login', search: { redirect: location.href } })` when there is no session, before any child loader or
component runs. Put a route under `routes/_authenticated/` to protect it. `routes/login.tsx` sends a signed-in user
back to the `redirect` path (same-origin paths only). For permission checks, use
`useAuthStore.getState().hasPermission('x')` in a `beforeLoad` the same way.

### Code style and commits

- Prettier formats (no semicolons, single quotes, 120 columns); ESLint checks correctness only.
- Imports use the `@/` alias for `src/`.
- Commits follow [Conventional Commits](https://www.conventionalcommits.org/) (`feat: ...`, `fix: ...`), enforced by
  commitlint. lint-staged formats and lints staged files on commit.
- Hooks install on `pnpm install` inside a git repository; outside one, `prepare` is a no-op.

## License

MIT
