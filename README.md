# AeroStrike Hub

Starter website for an independent DVIDS discovery portal.

## Important before publishing
- This project is a working front-end and server-side API integration scaffold.
- A valid DVIDS API key and the current API endpoint/query/response schema are required.
- Confirm the API terms, rate limits, attribution requirements and item-level usage rights.
- Do not assume every DVIDS asset is cleared for commercial reuse. Link to the original item and retain creator/agency credit.
- The response adapter in `lib/dvids.ts` is intentionally generic. Match it to the exact JSON schema supplied by DVIDS.

## Run locally
1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env.local`.
3. Fill `DVIDS_API_URL` and `DVIDS_API_KEY` with values confirmed by DVIDS.
4. Install dependencies: `npm install`
5. Start: `npm run dev`
6. Open http://localhost:3000

## Hourly refresh
The API route uses Next.js server-side revalidation of 3600 seconds (one hour). It refreshes on demand after the cache expires; it is not a guaranteed background job at an exact minute. For guaranteed scheduled ingestion, add a hosting cron/worker and persistent database after confirming DVIDS API access.

## Free subdomain deployment
A straightforward route is Vercel:
1. Push this project to a private GitHub repository.
2. Import the repository into Vercel.
3. Add `DVIDS_API_URL` and `DVIDS_API_KEY` as server environment variables.
4. Deploy to the free `*.vercel.app` subdomain.
5. Test `/api/dvids` and confirm the cards show valid metadata and source links.

The DVIDS key is server-only. Never prefix it with `NEXT_PUBLIC_`.
