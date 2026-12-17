# Free local validation

The foundation can be checked without GitHub Actions, paid CI services, Docker, or an AI API.

## 1. Dependency-free checks

Requirements: Node.js 20 or newer.

From the repository root run:

```bash
node scripts/check-foundation.mjs
```

This checks:
- required foundation files;
- JSON syntax and package manifests for npm workspaces;
- required root npm scripts;
- JavaScript syntax in the API, Electron shell, and shared package;
- the expected provider and initial Business model in each Prisma schema.

This command uses only Node.js built-in modules. It does not install packages or access the network.

## 2. Full application checks

Install dependencies from the repository root:

```bash
npm install
```

Commit the generated `package-lock.json` so subsequent installs can use the reproducible lockfile workflow:

```bash
npm ci
```

Then run:

```bash
npm run check:foundation
npm test
npm run build
npm run db:validate:sqlite
npm run db:validate:postgres
```

The Prisma validation commands use the locally installed Prisma CLI. They do not require a running PostgreSQL server because they validate schema definitions, not live database connectivity.

## 3. Optional runtime checks

Start the API:

```bash
npm run dev:api
```

In another terminal, request:

```bash
curl http://localhost:3001/health
```

Expected response includes `"status":"ok"`.

Build the desktop package only after the web build succeeds:

```bash
npm run build:desktop
```

A Windows installer should be tested on Windows before calling the desktop release validated.

## What this does not prove

- It does not test authentication, authorization, tenant isolation, or real customer-data handling; those features are not implemented in Phase 0.
- Static Prisma checks are not a substitute for `prisma validate`.
- A successful web build does not prove the app is production-ready.
- The Windows installer still needs an actual Windows installation and launch test.
