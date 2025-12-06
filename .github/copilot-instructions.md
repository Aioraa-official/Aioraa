Purpose
This file helps AI coding agents get productive quickly in this repository (FlavorPalette).

High-level architecture
- Monorepo split: `server/` (Express + routes), `client/` (Vite + React), `shared/` (TS types and schema).
- Dev flow: `server/index-dev.ts` boots an Express app and attaches Vite in middleware mode so the server and client run together on one port (default `5000`).
- Prod flow: `vite build` writes client assets into `dist/public`; the compiled server (`dist/index.js`) serves `dist/public` (see `vite.config.ts` and `server/index-prod.ts`).

Key files and patterns
- `package.json` — scripts: `dev` (server+vite), `dev:client` (vite only), `build`, `start`, `db:push`.
- `server/index-dev.ts` — creates Vite server in middleware mode and serves `client/index.html` via `vite.transformIndexHtml` (cache-busting with `nanoid`).
- `server/index-prod.ts` — static-server entry used after bundling; it expects the built client under `dist/public` relative to the runtime `dist` folder.
- `server/app.ts` — Express app, logging middleware for `/api` routes, and `runApp(setup)` pattern (setup receives `app` and `server`).
- `server/routes.ts` — place to register API routes; routes should be designed to use `storage` from `server/storage.ts`.
- `server/storage.ts` — `IStorage` interface and `MemStorage` implementation; production DB hooks (Drizzle) are optional and not wired in by default.
- `client/src/main.tsx` and `client/index.html` — React entry points. Vite root is set to `client/` in `vite.config.ts`.
- `tsconfig.json` paths: `@/*` -> `client/src/*`, `@shared/*` -> `shared/*` — use these aliases when adding imports.

> Important conventions
- Default port: `5000`. The server will read `PORT` environment variable; other ports may be firewalled.
- API responses are expected under `/api` (logs and middleware treat `/api` specially).
- Use `@shared/*` for shared types and schema (see `shared/schema.ts`).
- Dev server uses `tsx` to run TypeScript directly (`server/index-dev.ts`).

Platform-specific run commands (PowerShell on Windows)
- Install dependencies:
```powershell
npm install
```
- Run full dev server (recommended) — PowerShell sets env vars differently than POSIX shells; use this to run the server with Vite middleware:
```powershell
$env:NODE_ENV='development'; npx tsx server/index-dev.ts
```
- Run client only (Vite dev server on port 5000):
```powershell
npm run dev:client
# or: npx vite dev --port 5000
```
- Build and run production bundle:
```powershell
npm run build
$env:NODE_ENV='production'; node dist/index.js
# or set PORT explicitly:
$env:PORT='5000'; $env:NODE_ENV='production'; node dist/index.js
```

DB and migrations
- The repo includes `drizzle-kit` and a `db:push` script:
```powershell
npm run db:push
```
Only run this if you've wired a real database — default `server/storage.ts` uses in-memory storage.

Troubleshooting tips for agents
- If `npm run dev` fails on Windows due to `NODE_ENV=...` prefix, use the PowerShell examples above or install `cross-env` and update scripts.
- If HMR or client assets aren't loading, confirm Vite is running in middleware mode (`server/index-dev.ts`) and `client/index.html` references `/src/main.tsx`.
- Port conflict: set `PORT` env var before starting (PowerShell example above).
- Build outputs: Vite `outDir` is `dist/public` (project root). The production server resolves `public` relative to the runtime `dist` folder — ensure `npm run build` completes before `npm start`.

How AI agents should contribute
- Respect existing path aliases (`@`, `@shared`) and the `runApp(setup)` lifecycle when adding routes or middleware.
- When adding API routes, register them in `server/routes.ts` and prefer using the `storage` interface.
- Keep client changes inside `client/src` and avoid moving the Vite `root` unless adjusting `vite.config.ts` accordingly.

If anything here is unclear or you want more examples (e.g., sample API route, example UI change, or DB wiring instructions), tell me what to expand and I'll iterate.
