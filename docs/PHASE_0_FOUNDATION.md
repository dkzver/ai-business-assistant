# Phase 0 — Foundation implementation

## Included
- npm workspace monorepo.
- React + Vite web application shell.
- Express API with health endpoint and basic security middleware.
- Electron desktop shell with context isolation, sandboxing and disabled Node integration.
- Shared package for application constants.
- Separate Prisma schema prototypes for SQLite and PostgreSQL.
- Docker Compose PostgreSQL + API setup.
- GitHub Actions CI workflow.
- Basic API health test.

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

Run tests and build:

```bash
npm test
npm run build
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
- CI has been scaffolded; its GitHub Actions result must be checked after the branch is pushed/PR is opened.
