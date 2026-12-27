# Crazy Cash Delivery — guest storefront fix

Date: 2026-12-26

## Bug fixed
The customer storefront previously called `supabase.auth.getUser()` while loading the store directory. When a customer was browsing without a signed-in session, Supabase can return an AuthSessionMissingError; because the call was grouped in Promise.all with the public store/catalog queries, that error caused the entire storefront load to fail.

## Correction
The storefront now calls `supabase.auth.getSession()` and derives the current user from `session?.user ?? null`. This treats a missing session as a valid guest-browsing state and still loads the published store directory and available catalog items. The guest checkout flow continues to create an anonymous session only when a guest submits an order.

## Repository implementation
- Added `patches/guest-store-browse.patch` on branch `mobile-app-work`.
- Updated `.github/workflows/mobile-app-ci.yml` to apply the reviewed patch after extracting the source archive and before installing dependencies and running QA.
- No changes were made to production Supabase data, policies, or Edge Functions.

## Verification
- `npm run qa`: PASS
- Configuration check: PASS
- TypeScript/TSX syntax: 20 files, 0 syntax errors
- Pricing tests: 25/25 PASS
- Validation tests: 14/14 PASS
- Guest storefront session regression check: PASS
- Full TypeScript typecheck/native builds: NOT VERIFIED; npm dependency installation timed out in this environment.
- The updated GitHub Actions run has not yet been observed; do not treat this patch as CI-verified until a new run completes successfully.

## Remaining release blockers
No published merchants, drivers, catalog items, or orders are present. SMS verification, sandbox payment lifecycle, live tracking/notifications, and native iOS/Android build/device QA remain open. No live payments or production deployments were performed.
