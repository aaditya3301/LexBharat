# LexBharat

A document-analysis prototype for Indian legal documents. The Next.js dashboard uploads PDFs to Google Cloud Storage and retrieves analysis results from Firestore. Developed for the Gen AI Exchange Hackathon 2025.

## Stack

Next.js, TypeScript, Tailwind CSS, Firebase Admin, Firestore and Google Cloud Storage.

## Local development

Use a supported Node.js release (20.9 or later) and pnpm. Install dependencies with `pnpm install --frozen-lockfile` and run `pnpm dev`.

Configure the Google Cloud/Firebase credentials and storage bucket used by the application on the server. See `SETUP_INSTRUCTIONS.md` and `Cloud.md` for the original setup notes; never commit service account keys or put them in browser-visible environment variables.

## Security and deployment

This is a single trusted-operator prototype, not a multi-tenant legal service. Document APIs require a server-side `LEXBHARAT_API_TOKEN` (at least 32 random characters) supplied as a bearer credential by trusted server code. Never expose the token in client JavaScript. The browser dashboard requires an authenticated server integration before deployment. For local development with mock documents only, set `LEXBHARAT_LOCAL_DEMO=true` and bind the server to localhost. Diagnostic endpoints are development-only and require the token even in demo mode.

Document output is for information, not legal advice. Do not submit confidential documents to an unreviewed deployment. Review access rules, storage retention, and per-user isolation before accepting real documents.

The original project documentation identifies an MIT license; confirm the license before redistribution.
