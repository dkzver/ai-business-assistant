# Architecture — AI Business Assistant

## 1. Architectural goals
- Общая бизнес-логика для Desktop и Web.
- Разделение UI, доменной логики, persistence и интеграций.
- Два варианта хранения: SQLite и PostgreSQL.
- Настраиваемый AI provider без привязки к конкретной модели.
- Возможность self-hosted deployment.
- Проверяемая безопасность multi-tenant режима.

## 2. Proposed stack

| Layer | Technology |
|---|---|
| Frontend | React + Vite |
| Desktop container | Electron |
| API | Node.js + Express |
| ORM | Prisma |
| Desktop database | SQLite |
| Web database | PostgreSQL |
| Validation | Zod |
| Charts | Recharts |
| Testing | Vitest + Playwright |
| Packaging | Electron Builder |
| Web deployment | Docker Compose; Render-compatible configuration |

Версии библиотек фиксировать lock-файлом. Перед реализацией проверить совместимость Electron, Node.js, Prisma и целевых версий SQLite/PostgreSQL.

## 3. Monorepo layout

```text
ai-business-assistant/
├── apps/
│   ├── desktop/
│   │   ├── electron/
│   │   │   ├── main.js
│   │   │   ├── preload.js
│   │   │   └── windows/
│   │   ├── src/
│   │   └── package.json
│   ├── web/
│   │   ├── src/
│   │   │   ├── app/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── layouts/
│   │   │   ├── hooks/
│   │   │   └── styles/
│   │   └── package.json
│   └── server/
│       └── src/
│           ├── modules/
│           ├── middleware/
│           ├── database/
│           ├── integrations/
│           ├── config/
│           └── app.js
├── packages/
│   ├── shared/
│   ├── business-core/
│   ├── ai-engine/
│   ├── database/
│   ├── pdf-generator/
│   ├── ui/
│   └── validation/
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── templates/
│   ├── email/
│   ├── proposals/
│   ├── marketing/
│   └── cleaning-business/
├── docs/
├── scripts/
├── docker/
├── tests/
├── .env.example
├── docker-compose.yml
├── package.json
└── README.md
```

## 4. Application boundaries

### Frontend
React pages call typed service clients. Components do not access the database directly. Shared validation schemas and DTO types are reused where practical.

### Server
Express routes are thin. Each feature module contains route/controller, application service, validation and repository boundary. Authentication and tenant context are middleware responsibilities. Authorization is checked again at the service/repository boundary for sensitive operations.

### Business core
Pure functions for pricing, pipeline transitions, proposal totals, analytics aggregation and scheduling rules. Keep these functions independent of Express, Electron and database drivers.

### AI engine
Provider adapter interface, prompt builder, output validation, usage/error normalization and generation history. Provider-specific code remains isolated.

### Persistence
Repository interfaces separate business logic from Prisma implementation. Desktop and Web use different database URLs/providers or generated clients as supported by the chosen Prisma version. Verify multi-provider generation strategy early; if one Prisma schema cannot cleanly support both targets, maintain separate schema/client generation configurations while sharing domain contracts and migrations.

## 5. Data model

Recommended entities and relationships:

- User: identity and authentication.
- Business: company profile, locale, currency, timezone.
- BusinessMember: user-to-business membership and role.
- Customer: contact details and communication preferences.
- Lead: incoming request, service interest, source and pipeline status.
- Service: catalogue item and default pricing metadata.
- PricingRule: pricing method and parameters.
- Job: scheduled/actual service work.
- JobAssignment: team member assigned to a job.
- Proposal: customer-facing offer, status, totals and version.
- ProposalItem: line items and calculated amounts.
- Conversation: customer interaction thread.
- Message: inbound/outbound or manually recorded message.
- AIProvider: non-secret provider settings and encrypted secret reference.
- AIGeneration: task, prompt metadata, output, model/provider and usage.
- KnowledgeDocument: structured company facts and FAQ content.
- FollowUp: reminder, due date, status and related entity.
- MarketingContent: generated and edited marketing drafts.
- Expense: business expense record.
- RevenueRecord: revenue event with payment/accrual distinction.
- Notification: in-app notification.
- AuditLog: security-sensitive and important business changes.

Every tenant-owned entity includes business_id. Unique constraints and indexes should include business_id where appropriate. Foreign keys must prevent cross-tenant relationships.

## 6. Tenant isolation
1. Resolve authenticated user.
2. Resolve selected business membership.
3. Build immutable request tenant context.
4. Every query scopes by business_id.
5. Every related ID is checked within the same business.
6. Never trust business_id supplied by an untrusted request body as authorization.
7. Add integration tests attempting cross-tenant reads, updates and relationship injection.

## 7. AI provider contract

Conceptual interface:

```ts
interface AIProvider {
  validateConnection(config): Promise<ConnectionResult>;
  generateText(request): Promise<GenerationResult>;
  getUsage?(period): Promise<UsageResult>;
  getModels?(): Promise<ModelInfo[]>;
}
```

The provider registry maps a user-selected provider type to an adapter. The model identifier is configuration data. Support OpenAI-compatible endpoints as a generic adapter, but do not assume all vendors implement identical optional features.

Prompt assembly order:
1. System safety and product rules.
2. Business profile.
3. Relevant verified knowledge.
4. Customer/lead context permitted for this task.
5. Task and desired channel.
6. Tone, language and length.
7. Constraints and required output schema.

Validate structured output before storing or displaying. Handle timeouts, rate limits, invalid credentials, unsupported models and malformed responses.

## 8. Secrets and privacy
- Never expose API keys to frontend after save.
- Encrypt secrets at rest using an application secret/key management strategy.
- For Web deployment, encryption key is supplied outside the database and backed up securely.
- For Desktop, use OS credential storage where feasible; otherwise use documented local encryption with restricted file permissions.
- Redact secrets from logs and diagnostic exports.
- Clearly disclose when customer or business data is sent to an external AI provider.
- Do not send unnecessary personal data in prompts.

## 9. Desktop architecture
Electron main process owns filesystem, database access and privileged operations. Renderer uses a minimal preload bridge with explicit IPC methods. Context isolation enabled; Node integration disabled in renderer. Validate all IPC payloads. Do not expose arbitrary filesystem or shell execution to renderer. SQLite database stored in the application user-data directory, not inside the installation directory.

## 10. Web deployment
Docker Compose should define:
- web frontend or reverse proxy.
- API server.
- PostgreSQL.
- optional backup job/container.

Use health checks, persistent database volume, restart policies and documented environment variables. Never bake secrets into images. Include migration and backup/restore commands. Reverse proxy terminates HTTPS in production.

## 11. API conventions
- Version prefix: /api/v1.
- JSON request/response.
- Consistent error envelope with stable error code and safe message.
- Pagination for list endpoints.
- Zod validation at API boundary.
- Authentication middleware for protected routes.
- Rate limits for login, AI generation and imports.
- OpenAPI documentation generated/maintained with the API.

## 12. Observability and failure handling
Structured logs with request ID, module, operation and duration. Avoid logging full prompts or customer data by default. Provide user-friendly states for provider outage and database errors. Retry only safe idempotent operations; do not blindly retry generation or message delivery.

## 13. Architecture decisions to validate in foundation phase
- Monorepo tooling and package manager.
- Prisma multi-database strategy and migration workflow.
- Desktop API/IPC boundary.
- Authentication mode for self-hosted Web.
- PDF generation library and font support.
- Secret storage on Windows and Web.
- Backup format and schema versioning.
