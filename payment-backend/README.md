# Three Idiots Store Payment Backend

UddoktaPay (free plan) personal bKash/Nagad/Rocket auto-verify + order saving.
Card payment is NOT included (needs trade licence + licensed gateway).

## Boss steps (one time)
1. UddoktaPay free account: https://www.uddoktapay.com/hosted — "Get started free", email signup, no card.
2. Dashboard-e nijer personal bKash/Nagad/Rocket number connect koro (number/PIN/OTP chat-e kokhono na).
3. Dashboard theke API key + panel/base URL nao.
4. Render free service `tih-store-payment` deploy kore Environment-e bosao:
   UDDOKTAPAY_BASE_URL, UDDOKTAPAY_API_KEY, PUBLIC_BASE_URL (Render URL),
   ORDER_SHEET_WEBHOOK_URL (Google Apps Script), NOTIFY_WEBHOOK_URL (optional).
5. store.html-e PAYMENT_API_BASE-e Render URL bosalei auto payment chalu.

## Endpoints
- GET /health — paymentConfigured true/false
- POST /api/orders — order save + UddoktaPay checkout session (payment_url)
- GET /api/verify?invoice_id=... — server-side verify
- POST /api/webhook — UddoktaPay IPN, key check + re-verify

Secrets only in Render env. Never in GitHub/frontend/chat.
Until API key set: backend returns setupPending, store keeps manual payment + WhatsApp order fallback. No fake success.
