# Crazy Cash Delivery — Expo build setup

The Supabase project URL has been verified:
`https://agglnblvtvsrcnkvdkik.supabase.co`

The project has an enabled Supabase publishable key. Keep the key in the Expo/EAS environment rather than committing it to source control.

## Configure EAS environment variables

In the Expo account that owns the app:

1. Open the project for slug `crazy-cash-delivery`.
2. Open Project Settings → Environment Variables.
3. Add `EXPO_PUBLIC_SUPABASE_URL` with value `https://agglnblvtvsrcnkvdkik.supabase.co`.
4. Add `EXPO_PUBLIC_SUPABASE_ANON_KEY` with the project's enabled Supabase publishable key (the `sb_publishable_` key) or legacy anon key.
5. Apply both variables to the development/preview environment first. Add them to production only after the preview build is tested.

These are client-side public configuration values. Never add a Supabase service-role key, Stripe secret key, Twilio auth token, or other server secret to an `EXPO_PUBLIC_*` variable or the mobile app.

## Build order

1. Run the existing GitHub Actions checks (QA, TypeScript, Expo Doctor, Expo export).
2. Link the Expo project to EAS and configure the project ID in Expo app configuration.
3. Create an internal preview build for Android and iOS.
4. Install on physical devices and verify sign-in, guest browsing, role applications, and the full test order flow.
5. Only then configure production builds and store submissions.

## Current limits

The repository currently has no confirmed EAS project ID or completed native build. The connected Stripe account was previously identified as live mode, so do not use it for test charges. SMS delivery and Google Routes also require their own provider credentials and server-side secrets.
