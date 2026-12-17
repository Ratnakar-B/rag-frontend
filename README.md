# RAG Pipeline

### Document-Grounded RAG Assistant

RAG Pipeline is a full-stack application for uploading documents, searching their content, and asking questions with answers grounded in relevant passages.

## Features

- Upload and manage PDF, DOCX, and TXT documents.
- Extract and chunk document text for retrieval.
- Generate embeddings and retrieve relevant passages with MongoDB Atlas Vector Search.
- Ask questions and receive answers with source references.
- Authenticate users with secure, HTTP-only session cookies.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Vite, Tailwind CSS, Lucide |
| Backend | Node.js, TypeScript, Express |
| AI and retrieval | Google Gemini, MongoDB Atlas Vector Search |

## Project structure

```text
Rag-Pipeline/
├── client/    # React web application
└── server/    # Express API and document processing
```

## Prerequisites

- Node.js 20 or newer and npm.
- MongoDB Atlas and Google Gemini access configured for the backend.

## Install dependencies

Run these commands from the project root:

```bash
cd server
npm ci
cd ../client
npm install
```

## Environment files

- The frontend example file is `client/.env.example`. Copy it to `client/.env` only when your local frontend setup needs an override; the default setup can use the local API address.
- Backend configuration belongs in `server/.env`. Provide this file through your local development setup before starting the API.
- Environment variable names and values are intentionally not listed here. Keep `.env` files private and never commit credentials or secrets.
- Production API requests use the same-origin `/api` Vercel rewrite, keeping session cookies first-party; local development can connect directly to `localhost:4000`.

## Run locally

Start the backend in one terminal from the project root:

```bash
cd server
npm run dev
```

The API listens on `http://localhost:4000` by default.

Start the frontend in a second terminal:

```bash
cd client
npm run dev
```

Open the Vite URL shown in the terminal (typically `http://localhost:5173`).

## Checks and production builds

Run frontend checks from `client/`:

```bash
npm run typecheck
npm run build
```

Run backend checks from `server/`:

```bash
npm run typecheck
npm test
npm run build
```

Build output is written to `client/dist/` and `server/dist/`.
