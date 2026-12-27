# Crazy Cash Delivery — Launch Readiness Audit

Audit date: 2026-12-26 (UTC checks may display 2026-12-27)
Repository: `CrazyCashDelivery/CrazyCashDelivery`
Branch: `mobile-app-work`
Supabase project: `agglnblvtvsrcnkvdkik`

## Verified progress

- GitHub Actions run #12 completed successfully: dependency installation, source QA, TypeScript typecheck, Expo Doctor, Expo web bundle export, and corrected-source artifact packaging.
- Guest storefront fix is included in the CI patch flow: browsing the public merchant directory no longer depends on a successful authenticated-user lookup.
- Merchant and driver application forms now stop guests and direct them to sign in/create an account before submitting.
- Supabase project reports `ACTIVE_HEALTHY` on `us-east-1`.
- Fourteen Supabase Edge Functions are deployed and report `ACTIVE`.
- Reviewed admin, merchant, and driver workflows use authenticated-user context and verify the relevant admin/merchant/driver record before privileged operations.
- Order creation and route quote endpoints require an authenticated Supabase session. Registered customer order submission checks the server-side phone confirmation timestamp; anonymous guest orders follow a separate guest path.
- The route quote endpoint refuses to quote when `GOOGLE_MAPS_API_KEY` is not configured, and refuses routes beyond its configured distance bands rather than silently accepting them.

## Launch blockers — do not bypass

1. **SMS verification:** Registered customer ordering requires a confirmed phone number. Configure and test the Supabase phone provider (Twilio or another supported provider). Never put provider secrets in source control or chat.
2. **Route quote configuration and pricing approval:** Configure the Google Routes API key as a Supabase Edge Function secret and test real routes. The currently deployed route function contains delivery-fee bands of $3.99, $5.99, $7.99, $9.99, and $12.99. These exact price bands need explicit business-owner approval before public launch; the approved product requirement so far is distance-based pricing, not these exact amounts.
3. **Checkout and payments:** Route quotes intentionally return `checkout_ready: false`; final total remains unset and payment status remains `awaiting_quote`. Tax calculation, Stripe test-mode authorization/capture, webhook reconciliation, refunds, and idempotency must be completed and tested before enabling checkout. Do not test with live Stripe credentials or create live charges.
4. **Operational data:** The last database inspection showed no approved merchants, no drivers, no catalog items, and no orders. A controlled staging test needs an approved test merchant, products, test driver, and test customer before the complete order lifecycle can be validated.
5. **Notifications and tracking:** Verify actual SMS/email/push delivery and live GPS updates on physical devices. Do not treat queued notification records as proof of delivery. SOS handling must be tested and must not be represented as an emergency-services connection unless that integration is built and verified.
6. **Native releases:** CI verifies source/typecheck/Expo export only. Native iOS and Android builds, device testing, store metadata, privacy/support pages, and App Store / Google Play submissions are still outstanding.
7. **Security follow-up:** Supabase Security Advisor currently reports an RLS-enabled table with no policies for the owner email-link rate-limit table, anonymous-access warnings on cron metadata tables, and leaked-password protection disabled. Do not add public policies to the rate-limit table or change cron policies without reviewing their intended access. Enable leaked-password protection if the project plan supports it.

## Release gate

Do not announce the app as publicly launched and do not accept real customer payments until the blockers above are resolved, end-to-end staging tests pass, and the iOS/Android production builds are reviewed.
