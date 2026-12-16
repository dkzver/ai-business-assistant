# Testing Strategy

## 1. Objectives
Проверить корректность бизнес-расчётов, сохранность данных, безопасность tenant isolation, устойчивость AI-интеграций и воспроизводимость установок Desktop/Web.

## 2. Test layers

### Unit tests
Использовать Vitest для чистых функций и правил:
- Pricing calculations: hourly, fixed, per-area, discounts, taxes, overhead, margin/markup.
- Proposal totals and rounding.
- Lead status transitions.
- Analytics aggregation.
- Timezone/date calculations.
- Prompt construction and output validation.
- CSV parsing and normalization.
- Permission policy helpers.

### Integration tests
Проверять API + database:
- Customer and lead CRUD.
- Relationships between business, customer, lead, proposal and job.
- Authentication and authorization.
- AI provider adapter with mocked HTTP responses.
- Backup metadata and restore validation.
- CSV import transaction behavior.
- Pagination, filtering and validation errors.

### End-to-end tests
Playwright сценарии:
1. Создать workspace/business profile.
2. Добавить клиента и лид.
3. Перевести лид по pipeline.
4. Настроить mock AI provider и создать ответ.
5. Создать услугу и рассчитать цену.
6. Создать proposal и скачать PDF.
7. Перезапустить приложение и проверить сохранность данных.
8. Создать backup и восстановить его.
9. Проверить запрет доступа к данным другой компании.

### Desktop tests
- Electron startup and clean shutdown.
- IPC schema validation.
- Renderer cannot access Node APIs directly.
- SQLite persistence in user-data directory.
- Windows installer launch/uninstall.
- Backup path permissions and error handling.

### Web/deployment tests
- Docker build from clean checkout.
- Compose startup and health checks.
- Database migration on fresh volume.
- Persistent data after container restart.
- Missing/invalid environment variable behavior.
- Backup and restore procedure.

## 3. AI provider test matrix
Mock responses for:
- Successful text completion.
- Invalid API key (401/403).
- Unknown model (404/400).
- Rate limit (429).
- Provider timeout.
- Network failure.
- Malformed JSON.
- Empty response.
- Token/usage fields absent.
- Optional model-list endpoint unavailable.

Expected behavior:
- Safe, actionable error shown to user.
- Secret never appears in UI response or logs.
- CRM and other modules remain usable.
- No automatic repeated requests that can incur unexpected cost.
- Generation history records status without storing secrets.

## 4. Security tests
- Unauthenticated API request rejected.
- User A cannot read/update/delete User B's business records.
- Cross-tenant foreign keys rejected.
- Forged business_id does not grant access.
- Role restrictions enforced server-side.
- Secrets redacted from logs and exports.
- Input validation blocks malformed payloads.
- Rate limiting applied to login and AI endpoints.
- CSV import does not permit formula injection in exported values.
- File upload/PDF paths cannot escape allowed directories.

## 5. Pricing test examples
Create table-driven tests for:
- Zero/negative quantities.
- Missing labor rate.
- Multiple employees and hours.
- Fixed fee plus add-ons.
- Overhead percentage.
- Margin versus markup distinction.
- Discount before/after tax according to configured policy.
- Currency precision and rounding.
- Maximum/minimum price rules.
- Empty and very large inputs.

Expected calculation policy must be documented and consistent across UI, API and PDF.

## 6. Test data
Use synthetic businesses and customers only. Include at least two separate businesses for tenant isolation. Avoid production customer information and real API keys in fixtures.

## 7. CI quality gates
Pull request checks:
- Install from lockfile.
- Lint.
- Typecheck.
- Unit tests.
- Integration tests against disposable database.
- Build Web and Desktop renderer.
- Dependency/security scan where available.

Release gates:
- E2E P0 suite passes.
- Windows packaging smoke test passes.
- Docker clean-install test passes.
- Backup/restore drill passes.
- No critical/high unresolved security findings.
- License and third-party notices reviewed.

## 8. Bug report template
Include:
- App version and platform.
- Module and operation.
- Steps to reproduce.
- Expected behavior.
- Actual behavior.
- Sanitized logs/request ID.
- Whether issue reproduces with mock AI provider.
- Data loss/security impact.

Never attach API keys, passwords, customer personal data or unredacted database dumps to public issues.
