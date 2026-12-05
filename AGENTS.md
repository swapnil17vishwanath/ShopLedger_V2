# Repository Guidelines

## Project Structure

- `server.js` starts Express, serves `public/`, mounts routers under `/api`, and serves printable invoices.
- `routes/` handles HTTP requests for products, orders, customers, and reports. Put business logic in `lib/`, including pricing, GST, inventory, Khata, and JSON persistence.
- `public/index.html`, `public/js/app.js`, and `public/css/style.css` contain the browser UI and assets. `docs/architecture.svg` maps the request flow. `config.js` holds shop settings, GST slabs, and coupons.

## Local Development

- Run `npm ci` to install dependencies from `package-lock.json`. The app requires no build step.
- If the review checkout has `data/db.example.json`, copy it to `data/db.json` for local testing when a database is absent. Use fictional data and keep customer records and export keys out of commits.
- Run `npm start` and open `http://localhost:3000`. In PowerShell, set `$env:PORT = '3001'` before starting if port 3000 is occupied.

## Coding Style

Use two-space indentation, single-quoted JavaScript strings, and statement-ending semicolons. Match the existing CommonJS modules (`require`, `exports`) and use camelCase for functions and variables. Reuse the existing helpers for dates, tax, and persistence. Keep stored dates compatible with `DD/MM/YYYY` and accept `YYYY-MM-DD` filter values. The project has no configured linter or formatter.

## Testing

`npm test` is a placeholder that exits with an error. There is no configured test framework, naming convention, or coverage threshold. Use Node's `node:assert/strict` for focused checks and exercise the affected route or browser workflow with a disposable database. For pricing changes, compare checkout, the saved order, and the printable invoice. For date and Khata changes, check inclusive date boundaries and numeric-string settlement amounts.

## Commits and Pull Requests

Use short, imperative commit subjects, as in `Add ShopLedger review setup`. In pull requests, summarize the issue and fix, link the ticket when available, and list the checks you ran. Include screenshots for visible UI or invoice changes and use fictional data in all examples.

#Additional rule
Before pushing the project please notify.
