# STATUS

## What was built

Free Small-Business Printables Kit — printable, fillable forms for small businesses. No account, no subscription, no software to install. Open any file in a web browser, fill it in, and print or save as PDF. Credit: Asdale Dynamics, LLC.

Files:
- `invoice.html` / `invoice.md` — bill a client for work or products (itemized table, totals, payment terms)
- `expense-log.html` / `expense-log.md` — track monthly business spending by category
- `client-tracker.html` / `client-tracker.md` — customer contacts and purchase history
- `pricing-worksheet.html` / `pricing-worksheet.md` — figure out what to charge (costs, time, overhead, profit)
- `README.md` — overview, Usage section with copy-paste commands, credit to Asdale Dynamics, LLC
- `LICENSE` — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- `idea.md` — idea record with VERDICT: BUILD
- `test/kit.test.js` — automated tests run with `node --test`

## How to run it

Open any form directly in a browser:

```bash
open invoice.html          # macOS
start expense-log.html     # Windows
xdg-open client-tracker.html   # Linux
```

Or run a local file server and browse to http://localhost:8000:

```bash
python3 -m http.server 8000
```

Then type into the blank fields, press Ctrl+P (Windows/Linux) or Cmd+P (Mac), and print or choose Save as PDF. The print button on each page is hidden when printing, so only the form appears on paper. Works offline.

## Verification results

- Automated tests: `node --test` — 9/9 pass, 0 fail. Runs fully offline; no build step or network needed (static HTML/Markdown).
- Each HTML file is US Letter (8.5 x 11 in) with `@media print` styles, fillable fields, and Asdale Dynamics, LLC credit.
- `LICENSE` contains the exact copyright line: `Copyright (c) 2026 Asdale Dynamics, LLC`.
- `README.md` has a Usage section with copy-paste commands.
- No stubs, TODOs, or placeholder content.
- No secrets, API keys, or personal data in any file.
- No `.github/workflows` files created.

## Known gaps

- Totals are entered manually; the forms do not auto-calculate.
- `client-tracker.html` is designed to be filled by hand on the printout (blank table cells).
- No backend, database, or user accounts (by design).
- These are record-keeping/planning tools only, not tax, legal, financial, or medical advice.
