# Three Idiots Store Payment — own free SMS-verify system

No third-party gateway (UddoktaPay/PipraPay are on Bangladesh Bank's
unlicensed-platform block list — never use). Customer pays ৳300 advance to
Boss's personal bKash/Nagad/Rocket 01975480033 with Reference = Order ID.
Payment SMS on Boss's phone is forwarded to this backend, which matches
amount + reference + sender number, locks the TrxID against reuse, and
marks the order paid. Uncertain payments go to manual check, never auto-paid.
Card payment is not included (needs trade licence + licensed gateway).

## Boss steps (one time)
1. Render: deploy this free service (`tih-store-payment`, rootDir
   `payment-backend`). `SMS_WEBHOOK_SECRET` is auto-generated in Render env —
   copy its value only into the SMS forwarder app header, never chat/GitHub.
2. store.html: set `PAYMENT_API_BASE` to the Render URL (Muse does this).
3. OPPO A54: install SMS Forwarder (bogkonstantin) from F-Droid or the
   developer's official GitHub release — not random Play Store SMS apps.
   Play Protect may warn because the app reads SMS; that permission is the
   point of the app, which is why source matters.
4. Forwarder rules: ONLY senders `bKash`, `NAGAD`, `16216` (Rocket).
   Never forward OTP/bank/personal SMS. Webhook URL:
   `https://<render-url>/api/sms-webhook`, header `x-sms-secret: <secret>`,
   JSON body with sender + message fields.
5. Exempt the app from battery optimization; keep phone online.
6. Small test payment (৳300 order) to confirm auto-confirm end to end.

## Endpoints
- GET /health — smsConfigured true/false
- POST /api/orders — create order, returns orderId/reference
- GET /api/orders/:id/status — pending_payment | paid | manual_check
- POST /api/sms-webhook — header x-sms-secret required

Orders are kept in memory + optional Sheet/notify webhooks
(ORDER_SHEET_WEBHOOK_URL, NOTIFY_WEBHOOK_URL). Render free restarts clear
memory; WhatsApp manual fallback in the store always remains.
Until PAYMENT_API_BASE is set, store honestly shows manual payment +
WhatsApp order. No fake success, PIN is never asked on the website.
