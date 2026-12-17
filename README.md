# AI Business Assistant

AI Business Assistant — инструмент для малого сервисного бизнеса: CRM, AI-помощник, расчёт стоимости услуг, коммерческие предложения, маркетинг и операционные напоминания.

Первая демонстрационная отрасль — cleaning businesses в США. Архитектура рассчитана на расширение под home services, landscaping, moving, repair и freelance.

## Repository status

**Current milestone: Phase 0 — Foundation.** The repository contains the initial monorepo, React/Vite web shell, Express API, Electron desktop shell, shared package, SQLite/PostgreSQL Prisma schema prototypes, Docker Compose and CI scaffold. Business modules are not implemented yet.

## Quick start

Requirements: Node.js 20.11+ and npm 10.2+.

```bash
cp .env.example .env
npm install
npm run dev
```

- Web: http://localhost:5173
- API health: http://localhost:3001/health

Start Electron after the web dev server:

```bash
npm run dev:desktop
```

Run checks:

```bash
npm test
npm run build
```

Start PostgreSQL and API with Docker:

```bash
docker compose up --build
```

## Free local validation

Run dependency-free checks without GitHub Actions or installing packages:

```bash
node scripts/check-foundation.mjs
```

For full build, API tests and Prisma validation, see [Free local validation guide](docs/LOCAL_CHECKS.md).

## Documentation
- [Product specification](docs/PRODUCT_SPECIFICATION.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Development roadmap](docs/DEVELOPMENT_ROADMAP.md)
- [Testing strategy](docs/TESTING.md)
- [Release plan](docs/RELEASE_PLAN.md)
- [Phase 0 foundation notes](docs/PHASE_0_FOUNDATION.md)

## Security status
This is an early development scaffold. Authentication, tenant isolation, database repositories, encrypted secret storage and production hardening are not implemented. Do not use it with real customer data or production credentials.
