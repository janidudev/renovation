# Transform Homes private redesign

An independent Melbourne renovation website concept built in the existing Next.js application. Read [the redesign report](REDESIGN_REPORT.md) for the photography inventory, implementation details and verification results.

## Local review

Use Node.js 24 and install dependencies with `npm ci`. Start the site with `npm run dev`. Set `DEMO_MODE=1` for a private review with sample enquiry details. The site serves local assets and requests exclusion from search indexing.

The short enquiry form supports the existing authenticated quote-delivery integration. The optional detailed brief supports planning selections and attachments. Live delivery requires the explicit delivery switch, HTTPS receiver, token, namespace and Redis configuration checked in `lib/delivery.ts`. The receiver must acknowledge the request identifier and enforce idempotency. Set `SITE_URL` to the intended origin when configuring a private hosting environment.

## Verification

Run `npm run performance:audit`, `npm run performance:verify` and `npm run check`. Run `npm test` against the production build in a clean local demo checkout. Public publication requires client approval of the photography, identity and business information.