# Development Roadmap

## Delivery strategy

Разрабатывать вертикальными срезами: каждый этап должен завершаться работающим пользовательским сценарием, миграциями, тестами и короткой документацией. Сначала Desktop/Web foundation и P0, затем P1, затем упаковка и коммерческий релиз.

Ориентир для одного разработчика — 7–10 недель при стабильном объёме работ. Срок зависит от интеграций, UI polish, тестирования и требований к лицензированию.

## Phase 0 — Product and technical foundation
**Результат:** репозиторий готов к разработке, решения по архитектуре проверены прототипами.

Tasks:
- Monorepo, package manager, lint/format scripts.
- React/Vite shell and design tokens.
- Express API skeleton and health endpoint.
- Electron shell with secure preload.
- Prisma proof-of-concept for SQLite and PostgreSQL.
- Shared validation/types package.
- Environment configuration and structured logging.
- CI: lint, typecheck, unit tests.
- ADR documents for major architecture choices.

Acceptance:
- Desktop starts locally.
- Web frontend and API start independently.
- SQLite and PostgreSQL connection prototypes pass.
- No secrets committed.
- CI runs on pull requests.

## Phase 1 — Business identity and persistence
**Результат:** пользователь создаёт профиль бизнеса, данные сохраняются.

Tasks:
- Business Profile CRUD.
- Locale, timezone, currency and service area.
- Initial authentication and business membership for Web.
- Local Desktop profile/workspace.
- Database migrations and seed data.
- Basic navigation and empty states.

Acceptance:
- Profile persists after restart.
- Web user can access only authorized business.
- Validation errors are understandable.

## Phase 2 — CRM
**Результат:** заявки и клиенты управляются в одном месте.

Tasks:
- Customer CRUD.
- Lead CRUD and pipeline transitions.
- Activity timeline and notes.
- Search, filters and pagination.
- CSV import preview, validation and error report.
- CSV export.
- Duplicate detection rules.

Acceptance:
- Full lead lifecycle can be completed.
- CSV import handles invalid rows without corrupting valid records.
- Tenant isolation tests pass.

## Phase 3 — AI foundation and Knowledge Base
**Результат:** пользователь подключает AI endpoint и получает контекстный черновик.

Tasks:
- Provider settings UI.
- Generic OpenAI-compatible adapter.
- Manual model identifier input.
- Secure secret persistence.
- Connection test and normalized errors.
- Business knowledge CRUD.
- Prompt builder and output validation.
- Generation history.

Acceptance:
- Arbitrary compatible endpoint/model can be configured.
- API key is never returned to renderer/browser.
- AI states when verified information is missing.
- Provider failure does not break CRM.

## Phase 4 — Customer Assistant
**Результат:** AI drafts can be created, edited and reused.

Tasks:
- Templates for common customer situations.
- Context selection and preview.
- Language, tone, channel and length controls.
- Generate, regenerate, copy and save.
- Manual approval workflow.
- Usage/error display where available.

Acceptance:
- Generated draft includes correct business facts.
- No automatic external message sending in MVP.
- User can edit before using output.

## Phase 5 — Pricing Calculator
**Результат:** repeatable price calculations for service catalog.

Tasks:
- Service catalogue and pricing rules.
- Cost inputs and configurable overhead.
- Margin/markup calculations.
- Discount and tax handling.
- Calculation breakdown.
- Save/reuse quote calculations.

Acceptance:
- Formula unit tests cover edge cases and rounding.
- Inputs and outputs are reproducible.
- AI cannot silently change numeric result.

## Phase 6 — Proposal Generator
**Результат:** polished customer proposal can be created and exported.

Tasks:
- Proposal editor and line items.
- Link proposal to customer and lead.
- Totals, taxes, discounts and expiry.
- Branded templates.
- PDF generation.
- Status lifecycle and version history.

Acceptance:
- PDF totals match server-side calculation.
- Proposal can be reopened and edited.
- Customer, lead and proposal relationships remain consistent.

## Phase 7 — P1 operations
**Результат:** marketing drafts, jobs, reminders and analytics.

Tasks:
- Marketing Studio templates.
- Jobs and schedule views.
- Team assignment basics.
- Internal follow-up reminders.
- Analytics aggregates and date filters.
- CSV exports for reports.

Acceptance:
- Timezone behavior is tested.
- Reminder state persists.
- Analytics reconcile against source records.

## Phase 8 — Backup, security and hardening
**Результат:** data can be safely backed up and restored.

Tasks:
- Desktop backup/restore.
- Web database backup/restore scripts.
- Integrity checks and schema version.
- Audit log for important changes.
- Rate limiting and security headers.
- Dependency and secret scans.
- Cross-tenant authorization tests.

Acceptance:
- Restore works on a clean environment.
- Backup instructions are reproducible.
- Security checks pass.

## Phase 9 — Packaging and release
**Результат:** user can install Desktop or deploy Web from supplied package.

Tasks:
- Windows installer and optional portable build.
- Docker Compose release configuration.
- .env.example and configuration validation.
- First-run onboarding.
- User guide, admin guide and troubleshooting.
- Demo dataset and screenshots.
- License review and third-party notices.
- Release checklist and changelog.

Acceptance:
- Clean Windows 10/11 installation test.
- Clean Docker deployment test.
- No secrets or private data in release artifacts.
- All P0 acceptance criteria pass.

## Suggested milestone sequence

| Milestone | Scope | Exit condition |
|---|---|---|
| M0 | Foundation | CI + desktop/web skeleton |
| M1 | Business profile + CRM | Lead lifecycle complete |
| M2 | AI + Knowledge Base | Configurable provider works |
| M3 | Pricing + Proposals | Accurate PDF proposal |
| M4 | P1 modules | Operations and analytics |
| M5 | Release | Installer, Docker, docs, tests |

## Change control
- Keep a prioritized backlog.
- Every feature has acceptance criteria.
- Avoid adding integrations before core workflows are stable.
- Record architecture changes as ADRs.
- Update roadmap and changelog when scope changes.
