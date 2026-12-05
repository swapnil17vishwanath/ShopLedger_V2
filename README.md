# ShopLedger review setup

Use Node.js and npm. The example database contains fictional products and a fictional Khata account.

1. Run `npm ci` from the repository root.
2. Copy `data/db.example.json` to `data/db.json`.
3. Run `npm start` and open http://localhost:3000. Set the `PORT` environment variable first if port 3000 is occupied.
4. Add one bag of Demo rice, apply `SAVE10`, select the demo Khata customer if testing credit, and place the order. The saved ledger total should be INR 604.80.
5. Open the GST invoice from the order confirmation. The current invoice calculation shows INR 679.68 and a reconciliation notice. The GST reconciliation report also flags the discrepancy.

Database export is disabled until `SHOPLEDGER_ADMIN_KEY` is set. Run the app in a trusted local environment for review. The app itself does not require sign-in.

The architecture diagram is at `docs/architecture.svg`.
