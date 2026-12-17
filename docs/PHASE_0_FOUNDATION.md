# Phase 0 — Foundation implementation

## Included
- npm workspace monorepo.
- React + Vite web application shell.
- Express API with health endpoint and basic security middleware.
- Electron desktop shell with context isolation, sandboxing and disabled Node integration.
- Desktop packaging script that copies the built Web app into the Electron application bundle.
- Shared package for application constants.
- Separate Prisma schema prototypes for SQLite and PostgreSQL.
- Docker Compose PostgreSQL + API setup.
- GitHub Actions CI for Web build, API tests, Electron syntax and both Prisma schema validations.

## Local development
Requirements: Node.js 20.11+ and npm 10.2+.

```bash
cp .env.example .env
npm install
npm run dev
```

Web: http://localhost:5173  
API health: http://localhost:3001/health

Start Desktop after the Web dev server:

```bash
npm run dev:desktop
```

Build the Web app and Windows Desktop installer:

```bash
npm run build:desktop
```

Run checks:

```bash
npm test
npm run build
npm run db:validate:sqlite
npm run db:validate:postgres
```

Start PostgreSQL and API:

```bash
docker compose up --build
```

## Important limitations
- Prisma files are provider-specific schema prototypes, not production migrations. SQLite and PostgreSQL migration workflows must be validated independently before domain tables are added.
- Electron preload intentionally exposes only platform/version metadata. Database and filesystem IPC methods require explicit validated contracts.
- API currently exposes health and version endpoints only. Authentication, authorization, tenant scoping and persistence are not implemented.
- Web UI is a foundation screen, not a finished product interface.
- Desktop packaging is configured but a Windows installer has not yet been built and installed on a Windows machine.
- Docker Compose currently starts PostgreSQL and the API; the API does not yet persist business data.

## Free local validation

Run dependency-free checks without GitHub Actions or installing packages:

```bash
node scripts/check-foundation.mjs
```

For full build, API tests and Prisma validation, see [Free local validation guide](docs/LOCAL_CHECKS.md).

