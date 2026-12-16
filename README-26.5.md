# WEALTHPATH 26.5 — Multi-Company Portfolio Intelligence

## New capabilities
- Portfolio dashboard consolidating enterprises recorded in Wealth Command Center 20.0.
- Side-by-side comparison of status, recorded monthly revenue, costs, cash movement and a simplified operating margin.
- Rule-based attention radar for negative cash movement, missing revenue/profile fields, overdue portfolio actions and high-priority risks.
- Revenue concentration signal for the largest operating enterprise.
- Cross-company action register with owner, due date, status and notes.
- Dated portfolio review snapshots and JSON export.
- Optional AI review integration point: `POST /api/portfolio-intelligence-review` through the configured secure backend URL.

## Data and limitations
- Existing enterprise records are read from `wealthpath20:command-center`; portfolio actions and snapshots are stored separately in `wealthpath26:portfolio-intelligence`.
- No existing company records are overwritten. Portfolio actions do not create fake sales, transactions or KPIs.
- Comparisons assume one reporting currency and comparable periods. No automatic FX conversion is performed.
- Operating margin is a simplified calculation from user-entered revenue and operating costs; it is not audited profit.
- Attention signals are rules-based prompts, not proof of distress or business health.
- AI review requires a backend implementation for `/api/portfolio-intelligence-review`; no API key is embedded in the app.
- Data remains local to the browser/WebView unless exported. No cloud sync or background monitoring is provided.

## Android assets
Run `npm run build:android` to regenerate `www/`. The source archive does not itself constitute a signed APK.
