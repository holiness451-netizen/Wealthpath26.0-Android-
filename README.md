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
