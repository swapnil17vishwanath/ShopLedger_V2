# ShopLedger reviewer SOP

Use this procedure to set up ShopLedger locally, verify a sale and its GST invoice, and record the review findings. The private repository is `swapnil17vishwanath/ShopLedger_V2`. Use the supplied fictional data for every test.

## 1 Get access and start the app

1. Ask the repository owner for access using your GitHub username. Accept the invitation, sign in, and confirm you can open the repository.
2. Clone the repository and note the commit SHA you are reviewing. Run the following commands in PowerShell with Node.js, npm, and Git available.

   ```powershell
   git clone https://github.com/swapnil17vishwanath/ShopLedger_V2.git
   cd ShopLedger_V2
   git rev-parse HEAD
   npm ci
   if (-not (Test-Path data/db.json)) {
     Copy-Item data/db.example.json data/db.json
   }
   npm start
   ```

3. Open [the local POS](http://localhost:3000). If port 3000 is occupied, set `$env:PORT = '3001'` before running `npm start`, then open [port 3001](http://localhost:3001).
4. Confirm the catalog shows Demo rice and the customer selector lists Demo Khata Customer. Use a fresh test copy for each independent review. Order placement writes to the local `data/db.json`, which Git ignores. Keep the app in a trusted local environment since the POS has no sign-in.

## 2 Review checkout and the invoice

| Check | Procedure | Expected result |
| --- | --- | --- |
| Preview | Add one bag of Demo rice and apply `SAVE10`. | The preview shows a subtotal of INR 640.00, discount of INR 64.00, GST of INR 28.80, and total of INR 604.80. |
| Khata sale | Select Demo Khata Customer, choose Khata, and place the order. | The confirmation shows INR 604.80. On a fresh copy, the account balance becomes INR 604.80 and physical stock falls from 20 to 19. |
| Invoice | Open the invoice link from the confirmation or Order Register. | The current invoice shows INR 679.68 and a reconciliation notice with a difference of INR 74.88. This is the known discrepancy to review. |
| GST reconciliation | Open the audit view and find the new order in GST reconciliation. | The order is flagged, with INR 28.80 recorded GST and INR 115.20 invoice GST. |
| Admin export | With `SHOPLEDGER_ADMIN_KEY` unset, request `/api/admin/export` on the local server. | The server returns HTTP 403. |

## 3 Record the independent review

1. Trace the sale from [the order route](../routes/orders.js) to [checkout pricing](../lib/pricing.js) and [GST lookup](../lib/tax.js). Compare the saved fields with the values recomputed by [the invoice module](../lib/invoice.js). Use [the architecture diagram](architecture.svg) for the request and persistence paths.
2. Record the commit SHA, Node.js version, and pass or fail result for each check. For failures, add the order ID, reproduction steps, and expected and actual values. Use fictional data in screenshots and issue reports.
3. Ask the owner to confirm the expected invoice behavior for new orders and historical reprints. Keep the independent review open until the reviewer records a decision on the invoice discrepancy.
4. Stop the local server with **Ctrl+C** when finished.
