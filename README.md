# LexBharat

**Constitutional law, AI clarity.**

LexBharat is an AI-powered legal document analysis platform designed for the Indian legal ecosystem. It simplifies complex legal documents, identifies risks, checks constitutional compliance, and provides multilingual explanations.

## Features

* PDF, DOC, image, and scanned document support
* Plain-language legal summaries
* Constitutional compliance checks
* AI-based risk assessment
* Fraud and scam pattern detection
* Interactive document Q&A
* Multilingual support
* Legal precedent matching
* Document comparison and visual analytics

## AI Agents

* **Constitutional Agent:** Checks compliance with Indian laws and constitutional provisions
* **Document Analyzer:** Extracts and analyzes document content
* **Web Intelligence Agent:** Finds relevant legal updates and precedents
* **Visualization Agent:** Generates charts and readable reports

## Tech Stack

* **Frontend:** Next.js, TypeScript, Tailwind CSS
* **AI:** Gemini, Vertex AI, Document AI
* **Database:** Firestore
* **Authentication:** Firebase
* **Cloud:** Google Cloud Run, Cloud Storage
* **DevOps:** Cloud Build, Cloud Monitoring

## Setup

```bash
git clone https://github.com/Tez2213/LexBharat.git
cd LexBharat
npm install
cp .env.example .env.local
npm run dev
```

Open:

```text
http://localhost:3000
```

## Environment Variables

```env
GOOGLE_CLOUD_PROJECT_ID=your-project-id
GOOGLE_CLOUD_REGION=asia-south1
GOOGLE_APPLICATION_CREDENTIALS=path/to/service-account.json

NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-auth-domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id

VERTEX_AI_LOCATION=asia-south1
GEMINI_PRO_MODEL=gemini-pro

DOCUMENT_AI_PROCESSOR_ID=your-processor-id
DOCUMENT_AI_LOCATION=us
```

## Project Structure

```text
lexbharat/
├── src/
│   ├── app/          # Pages and API routes
│   ├── components/   # UI components
│   ├── lib/          # AI, authentication, and utilities
│   ├── stores/       # State management
│   └── types/        # TypeScript types
├── public/
├── docs/
└── scripts/
```

## Deployment

```bash
npm run build
npm run deploy
```

The application is designed for deployment on Google Cloud Run with Cloud Build-based CI/CD.

## Security

* Data encryption in transit and at rest
* Role-based access control
* Audit logging
* Secure document storage
* Indian data protection compliance

## License

Licensed under the MIT License.

Built for the **Gen AI Exchange Hackathon 2025**.
