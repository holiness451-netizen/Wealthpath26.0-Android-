# WEALTHPATH 28.0 — Unified Wealth & Enterprise Intelligence Super App

## Release purpose
WEALTHPATH 28.0 brings personal wealth-building and enterprise creation/management into a unified experience. It preserves the prior assessment, wealth strategy, Company Builder Academy, Opportunity-to-Enterprise 26.6, finance, sales, portfolio and intelligence modules, and adds a central local company registry and operating workspace.

## New capabilities
- Central company / venture registry with lifecycle stage, market and reporting currency.
- Company-linked action register with due dates and completion tracking.
- Customer relationship record book with pipeline stages.
- Supplier record book with explicit unverified status and diligence warning.
- Company risk register.
- Read-only integration preview of Academy, venture-engine, finance and portfolio records to support reconciliation without destructive automatic merging.
- Export and merge-import for the new unified workspace.
- AI portfolio / Business Doctor diagnostic through `POST /api/venture-execution-review`.
- Android preparation includes `super-app-280.js`.

## Important architecture and safety boundaries
This release is an offline-first application package. The new unified workspace is stored in localStorage under `wealthpath28:unified-workspace`. Legacy module stores remain separate; the integration preview reads selected stores but does not yet provide canonical IDs, automatic two-way synchronization or conflict resolution. Imports merge and can create duplicates. Export backups before restoring or changing devices.

This release does NOT deliver hosted cloud storage, secure user authentication, server-side authorization, encrypted cloud backups, cross-device sync, audit-grade accounting, bank/payment integrations, verified supplier data, automatic company registration, external messaging, live market feeds or background monitoring. Do not store highly sensitive customer or financial data in a production setting until a secure backend, access controls, privacy policy, backup/restore process and independent security testing are in place.

The AI review is a point-in-time analysis of supplied records. It does not continuously monitor a company and must not be treated as legal, tax, accounting or regulated investment advice. AI outputs are not proof of demand, supplier reliability or profitability.

## Backend configuration
- Set `OPENAI_API_KEY` only on the server environment; never put provider keys in the Android app.
- Set `OPENAI_MODEL` to a model available to your API project.
- Restrict `ALLOWED_ORIGINS` to trusted production origins.
- The current server's IP-based rate limit is not user authentication. Deploy behind HTTPS, add authenticated identity and per-user/company authorization, validate request sizes and payload schemas, and use a managed database before exposing private business data.
- `POST /api/venture-execution-review` is now implemented for the 28.0 diagnostic.

## Build
```bash
npm install
npm run build:android
```
The ZIP contains source code, not a compiled APK. Android APK generation still requires the Android project / Capacitor setup and a successful GitHub Actions or local Android build.

## Recommended next engineering gate
Before claiming production-ready super-app functionality, implement canonical company IDs across all modules, secure authentication and role-based authorization, cloud database migrations, encrypted backup/restore, audit logs, conflict-safe synchronization, automated tests, accessibility review, device testing and a security assessment.
