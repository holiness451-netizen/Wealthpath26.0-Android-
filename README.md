# WEALTHPATH 26.0 — Financial Management, Profit Optimization & Capital Allocation

WEALTHPATH 26.0 builds on the supplied WEALTHPATH 26.0 application and adds a financial management workspace while retaining the prior wealth assessment, global opportunity research, enterprise operating system, business creation and sales-growth systems.

## Version 26.0 additions

- Income and expense transaction register with date, category, business and currency.
- Monthly recorded cash-movement summary, explicitly distinguished from accrual-basis profit and loss.
- Simple cash-flow scenario calculator with user-defined opening cash, monthly inflows/outflows and forecast horizon.
- Accounts receivable and payable registers with due dates and paid/unpaid status.
- Debt register with balance, stated annual rate, monthly payment and next due date.
- Monthly expense budgets compared with entered expenses for matching category, month and currency.
- Surplus allocation planner for cash reserves, debt principal reduction, business reinvestment and productive asset acquisition. It prevents planned allocations from exceeding the entered surplus.
- Optional secure AI financial-management review at `/api/financial-management-review`.
- Dedicated export and inclusion in the complete app backup/restore.

All amounts are manually entered. Totals are kept separate by currency; there is no automatic FX conversion, bank connection, payment initiation or background account monitoring. The cash-flow scenario is a simplified constant-run-rate illustration, not a prediction. The monthly summary is recorded cash movement, not audited accounts or a full accrual statement.

## Build the Android APK

1. Extract this ZIP.
2. Upload all contents inside `WEALTHPATH_26.0` to the root of your existing `Wealthpath-Android-` GitHub repository, including `.github`.
3. Commit the changes.
4. Open GitHub Actions and run **Build WEALTHPATH 26.0 Android APK** (or let the push trigger run).
5. Download **WEALTHPATH-26.0-debug-apk**, extract it and install `app-debug.apk`.

The ZIP contains source and the Android build workflow, not a precompiled native APK. GitHub Actions compiles the APK.

## Secure AI configuration

For live AI reviews, deploy `server.js` behind HTTPS and set `OPENAI_API_KEY` in the server environment. Never put an API key in the Android app, source files or public GitHub repository. The financial tools work locally without AI.

## Important limitations

WEALTHPATH is educational business decision support, not regulated financial, investment, tax, legal or accounting advice. Verify financial records, obligations, interest terms, applicable rules and assumptions with qualified professionals. Do not enter bank passwords, payment-card secrets or authentication credentials.

## WEALTHPATH 26.1 — Company Builder Academy integration

This update adds the **Company Builder Academy** as a new section inside the existing WEALTHPATH 26.0 application. It preserves the existing assessment, opportunity, business creation, finance, sales and enterprise workspaces.

### Academy capabilities included

- Ten-stage practical curriculum: entrepreneurship foundations; opportunity discovery; market research; business model design; financial engineering; legal formation preparation; product and market entry; customer acquisition; company operations; and enterprise growth.
- Thirty short lessons with practical field tasks and locally saved completion tracking.
- Stage assignment notebook for recording interviews, observations, sources, dates and evidence.
- A persistent My Company workspace for the learner's company concept and business model.
- Opportunity discovery notebook for recording customer problems and evidence.
- Simplified contribution and break-even calculator.
- Company formation preparation checklist (requirements must be verified with the relevant official authorities in the learner's jurisdiction).
- Customer/prospect activity tracker.
- Simple standard operating procedure (SOP) builder.
- AI Company Mentor connected to the existing secure `/api/coach` endpoint when a backend URL is configured; offline guidance remains available without a live AI connection.
- Export of the Academy project as JSON and inclusion of Academy records in the main WEALTHPATH backup/restore.
- Shortcuts to the existing Opportunity Intelligence, Business Creation, Financial Management, Sales Growth, Enterprise Operating System and Command Centre sections.

### Data and integration notes

Academy records are stored locally under `wealthpath26:company-builder-academy`. Learning and project data persist on the current device/browser. The Academy shortcuts open existing WEALTHPATH systems but do not automatically copy or overwrite records in those modules. Cross-module shared company records and authenticated cloud synchronization are future integration work. Export backups before clearing app storage or changing devices.

### Android build

The Android preparation script now copies `company-builder-academy.js` into the Capacitor `www` directory. Run:

```bash
npm install
npm run build:android
npm run cap:sync
```

Then build the APK using the existing GitHub Actions Android workflow or the project's configured Android build process.

### Important limitations

The break-even calculator is a simplified planning aid, not a full financial model. The legal checklist is a planning checklist, not legal advice or company registration. AI guidance depends on the secure backend being deployed and configured. The app does not independently verify customer demand, register companies, submit tax forms, issue licences or guarantee commercial success.


## WEALTHPATH 26.2 — Shared Company Intelligence

This release adds a shared-company synchronization layer to Company Builder Academy. A saved Academy company blueprint can be published, with an explicit user action, into Opportunity Intelligence (23), Global Business Intelligence (22), Business Creation & Execution (24), Sales & Customer Growth (25), Enterprise Operating System (21), and Financial Management (26). Records are upserted using a stable Academy project ID to avoid duplicates. The integration deliberately labels the opportunity and customer segment as hypotheses and does not create fake customers, sales, transactions, budgets or validated market evidence.

The shared profile is stored locally in the browser/app WebView. This is not yet cross-device cloud synchronization or multi-user collaboration. Export/back up app data before changing devices or clearing app storage.


## WEALTHPATH 26.3 — Company Execution Command Centre

This release adds a practical operating workspace inside Company Builder Academy to help a learner move from a business plan into disciplined execution. It includes:

- Action planner with owner, priority, due date, completion status and overdue indicators.
- 90-day milestone tracker with target dates and evidence-of-completion fields.
- KPI scorecard for baseline, latest user-entered actual, target and review frequency.
- Risk register with likelihood, impact and mitigation/contingency response.
- Weekly founder review for wins, challenges/root causes and next week's priorities.
- Decision journal recording the choice, rationale/evidence and review trigger.
- JSON export of execution records, plus inclusion of execution data in the Academy project export.

Execution records are stored locally under `wealthpath26:company-execution`. They are not yet synchronized to a cloud account or shared across devices. KPI values are user-entered and not independently verified. The app does not execute transactions, contact prospects, submit registrations or make business decisions on the user's behalf. Back up exported records regularly.

The Android preparation script copies `company-execution-engine.js` into `www/`. Run `npm run build:android` before the Android build workflow.


## WEALTHPATH 26.4 — AI Company Mentor & Execution Intelligence

This release extends the 26.3 Company Execution Command Centre with a company-level diagnostic and coaching layer. It reads the saved Academy company profile and local execution records (tasks, milestones, KPIs, risks, weekly reviews and decisions) and provides: 

- Offline execution diagnosis showing open, overdue and completed tasks, milestone completion, missing operating records and comparable numeric KPI gaps.
- A secure AI company review endpoint (`POST /api/company-execution-review`) that reviews the supplied snapshot, distinguishes recorded facts from inferences and unknowns, identifies the likely binding execution constraint, and proposes a short prioritized action plan.
- A question field for the founder to ask the AI mentor about a specific operational challenge or decision.
- A quick action capture that adds a founder-owned task to the existing Company Execution Command Centre.
- Local history of the latest AI reviews and export-compatible local execution records.

The offline diagnostic is rules-based, not a proof of business health. Numeric KPI comparisons are made only where both current and target values are parseable numeric values. AI review requires the existing secure backend URL configured in App & AI Settings and the server-side `OPENAI_API_KEY`; no API key is embedded in the Android app. The backend receives the company snapshot only when the user explicitly requests an AI review. The service does not independently verify submitted records, connect to bank/CRM systems, monitor the company in the background, contact customers, register companies or execute transactions.

### Android build

The Android preparation script now copies `company-execution-intelligence.js` into `www/`. Run `npm install` and `npm run build:android`, then use the existing GitHub Actions Android APK workflow. This source ZIP is not a compiled APK.

### Data and safety limitations

Company and execution records remain in local browser/WebView storage unless the user explicitly requests an AI review or exports them. AI review history is also local. This release does not add authenticated cloud synchronization or multi-user access. Recommendations are decision support, not legal, tax, accounting, investment or regulated financial advice. Validate assumptions and verify local requirements before acting.

## Version 26.6
See `README-26.6.md` for the Opportunity-to-Enterprise Automation Engine, evidence safeguards and platform limitations.
