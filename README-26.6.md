# WEALTHPATH 26.6 — Opportunity-to-Enterprise Automation Engine

## Purpose
Connect opportunity discovery, market research, opportunity screening, lean business-model design, financial planning, execution, launch readiness, actual performance monitoring and improvement recommendations in one venture workspace.

## Company Builder Academy (included and integrated)
The Academy is included in this release; it is not a separate download.
- Open the app and scroll the top navigation row until **Company Builder Academy** appears, then tap it.
- Complete 10 stages with 3 practical lessons each (30 lessons total).
- Create a company project, save practical assignments, track opportunities and customers, record company formation checks, build SOPs, use the mentor log, and export a project backup.
- Use **Sync my company across WEALTHPATH** to publish the saved company blueprint into connected WEALTHPATH workspaces.
- Academy progress and project data are stored locally on the device. Export backups before clearing app data or changing devices.

## New module
- `opportunity-enterprise-266.js` — offline-first venture pipeline, screening score, research notebook, lean model, unit-economics calculator, actions, launch checklist, actual performance log, rule-based recommendations and JSON export.
- New navigation tab: **Opportunity-to-Enterprise 26.6**.
- Local storage key: `wealthpath26:opportunity-enterprise-266`.
- Optional backend endpoint: `POST /api/venture-execution-review`. This endpoint is not implemented by this client build; configure it on a secure server before using live AI review. Never place provider API keys in the Android app.

## Evidence and financial safeguards
- Screening ratings are user-entered and are not independent validation.
- Forecast inputs are assumptions; actual performance is recorded separately.
- Break-even is calculated only where selling price exceeds variable cost.
- Launch checklist completion does not register a company or establish legal compliance.
- The app does not guarantee profitability or returns.

## Data and platform limits
Records are stored in local browser/WebView storage on this device. This build does not provide cloud sync, bank integrations, automatic web research, autonomous company registration, payments, background monitoring or multi-user collaboration. Export backups before changing devices or clearing app data.

## Build
Run `npm run build:android` to prepare Capacitor web assets. The source archive does not itself contain a compiled APK; an Android project and configured build workflow are required to produce one.
