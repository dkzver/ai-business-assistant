# Release Plan — Getly

## 1. Release objective
Подготовить понятный коммерческий пакет для владельца малого бизнеса и отдельный developer package. Покупатель должен понимать, что именно он получает, как установить продукт, какие AI-провайдеры и расходы требуются, и где хранятся данные.

## 2. Proposed editions

### Starter — preliminary $19
- Windows Desktop application.
- Core CRM, AI Assistant, Pricing Calculator and Proposal Generator.
- Cleaning business starter templates.
- User guide.

### Professional — preliminary $39
- Desktop package.
- Self-hosted Web Docker package.
- Marketing Studio, Jobs/Schedule and Follow-up reminders (если реализованы к релизу).
- Extended templates and documentation.

### Developer Bundle — preliminary $69
- Source code.
- Docker deployment files.
- Build instructions and API documentation.
- Templates and customization guide.
- License explicitly describing permitted use and redistribution restrictions.

Цены являются гипотезами для проверки спроса, а не подтверждённой рыночной оценкой. Состав каждой редакции должен соответствовать реально протестированным функциям.

## 3. Artifact checklist
- Windows installer (Setup.exe).
- Portable build, если он стабилен и поддерживается.
- Source code archive.
- Docker/self-hosted package.
- Documentation PDF or Markdown.
- Templates archive.
- LICENSE and third-party notices.
- CHANGELOG.
- Checksums for downloadable artifacts.
- Release version and build date.

Не включать .env с реальными секретами, пользовательские базы, тестовые API keys, приватные логи или реальные customer records.

## 4. Documentation for buyers
1. Quick Start — установка и первый запуск.
2. Desktop User Guide.
3. Web Self-hosting Guide.
4. AI Provider Setup — endpoint, API key, model field, connection test.
5. Business Profile and Knowledge Base setup.
6. CRM workflow.
7. Pricing Calculator formulas and configuration.
8. Proposal/PDF workflow.
9. Backup and Restore.
10. Troubleshooting and FAQ.
11. Privacy and data flow statement.
12. License and update policy.

## 5. Store listing content
Prepare:
- Product name and short tagline.
- Long description focused on business outcomes.
- Feature list with clear P0/P1 distinction.
- Screenshots of actual working application.
- Short demo video using synthetic data.
- System requirements.
- Installation instructions.
- AI provider compatibility statement.
- Known limitations.
- Support contact/process.
- Version and changelog.

Do not advertise integrations, automation or AI capabilities that have not been implemented and tested. Clearly state that external AI provider usage may incur separate fees.

## 6. Quality and release gates
- All MVP acceptance criteria in PRODUCT_SPECIFICATION.md pass.
- Unit, integration and E2E P0 tests pass.
- Windows 10/11 clean installation verified.
- Docker deployment verified from clean checkout.
- Backup and restore tested.
- Security review completed.
- Secrets and personal data removed from packages.
- Third-party licenses reviewed.
- Screenshots and demo reflect the released build.
- Installation and support documentation reviewed.

## 7. Versioning
Use semantic versioning:
- 0.x for preview/beta.
- 1.0.0 for first stable commercial release.
- Patch for fixes, minor for backward-compatible features, major for breaking changes.

Each release includes:
- Version tag.
- Changelog.
- Build artifacts.
- Checksums.
- Migration notes.
- Known issues.

## 8. Support and updates
Define before sale:
- Supported platforms and versions.
- Support channel and expected response window.
- Update delivery method.
- Bug-fix policy.
- Whether future updates are included.
- License transfer and refund policy consistent with marketplace rules and applicable law.

## 9. Launch sequence
1. Private alpha with synthetic/demo data.
2. Small beta group and feedback collection.
3. Fix onboarding, installation and pricing friction.
4. Publish accurate store listing.
5. Release 1.0.0 package.
6. Track support issues and prioritize fixes.
7. Publish incremental changelogs.

## 10. Post-launch metrics
- Product page conversion.
- Purchases by edition.
- Installation success rate (where measurable with consent).
- Activation: business profile completed, first customer added, first AI draft, first proposal.
- Support requests by category.
- Refund/complaint reasons.
- Feature usage feedback.

Do not collect telemetry or customer data without clear disclosure and appropriate consent.
