# ThesisTalk

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![Clerk](https://img.shields.io/badge/Clerk-Auth-6C47FF)
![Vapi](https://img.shields.io/badge/Vapi-Voice-111827)

ThesisTalk is a Next.js app that turns uploaded book PDFs into searchable, voice-driven conversations.

Upload a PDF, choose a voice, and talk through the book in real time.

---

# Preview / Screenshot

![Preview](preview/screenshot.png)

---

# What This Project Is

- Lets users upload book PDFs and generate a browsable library.
- Extracts text and a cover image from PDFs on the client.
- Stores books, segments, and voice sessions in MongoDB.
- Enables voice conversations through Vapi with live transcripts.
- Enforces plan limits via Clerk subscriptions.

---

# Tech Stack

## Core Framework

- Next.js (App Router)
- React
- TypeScript

## UI / Rendering

- Tailwind CSS
- shadcn/ui (Radix UI primitives)
- Lucide icons
- Next/Image and next/font
- Sonner toasts with next-themes

## Forms & Validation

- react-hook-form
- zod
- @hookform/resolvers

## Auth & Billing

- Clerk (auth, PricingTable, plan checks)

## Data & Storage

- MongoDB with Mongoose
- Vercel Blob (file storage)

## AI / Voice

- Vapi Web SDK (voice sessions)
- ElevenLabs voices via Vapi voice config

## Document Processing

- pdfjs-dist (client-side PDF parsing)

## Tooling

- ESLint
- Prettier
- Tailwind CSS
- shadcn CLI

---

# Architecture Overview

The app uses Next.js App Router with server actions for database writes and API routes for uploads and Vapi tool calls.

```mermaid
graph TD
  User --> Browser
  Browser -->|UI| NextApp
  Browser -->|Auth| Clerk
  Browser -->|Upload PDF + cover| VercelBlob
  NextApp -->|Server actions| MongoDB
  Browser -->|Voice session| Vapi
  Vapi -->|tool call: searchBook| SearchAPI
  SearchAPI --> MongoDB
```

---

# Project Structure

```
.
├─ actions/
├─ app/
│  ├─ api/
│  │  ├─ upload/route.ts
│  │  └─ vapi/search-book/route.ts
│  ├─ (root)/
│  │  ├─ page.tsx
│  │  ├─ books/
│  │  │  ├─ [slug]/page.tsx
│  │  │  └─ new/page.tsx
│  │  └─ subscriptions/page.tsx
│  ├─ globals.css
│  └─ layout.tsx
├─ assets/
├─ components/
│  └─ ui/
├─ constants/
├─ database/
│  └─ models/
├─ hooks/
├─ lib/
├─ preview/
├─ types/
├─ package.json
├─ next.config.ts
├─ tsconfig.json
└─ proxy.ts
```

- `actions/`: Server actions for books and voice sessions.
- `app/`: App Router routes, layouts, and API endpoints.
- `assets/`: Static images and sample covers.
- `components/`: UI components and shadcn/ui primitives.
- `constants/`: App configuration and plan/voice settings.
- `database/`: Mongoose connection and models.
- `hooks/`: Client hooks for Vapi and subscription state.
- `lib/`: Utility helpers and PDF parsing logic.
- `preview/`: Screenshot for README.
- `types/`: Global TypeScript types.

---

# Core Modules

**`app/(root)/page.tsx`**
Purpose: Renders the library home and fetches books based on the search query.
Interactions: Calls `getAllBooks` and displays `Search` and `BookCard` components.
Design decisions: Uses a server component for data fetching with `searchParams`.

**`app/(root)/books/new/page.tsx`**
Purpose: Entry point for uploading a new book.
Interactions: Hosts `UploadForm`.
Design decisions: Keeps the page lightweight and defers logic to the form component.

**`components/upload-form.tsx`**
Purpose: Handles PDF selection, parsing, blob uploads, and book creation.
Interactions: Uses `parsePDFFile`, `/api/upload`, and server actions `createBook` and `saveBookSegments`.
Design decisions: Client-side PDF parsing to avoid server-side processing overhead.

**`app/api/upload/route.ts`**
Purpose: Generates Vercel Blob upload tokens with Clerk auth checks.
Interactions: Called by `@vercel/blob/client` during uploads.
Design decisions: Restricts MIME types and enforces file size limits.

**`actions/book.actions.ts`**
Purpose: CRUD-style book actions plus segment search.
Interactions: Reads/writes `Book` and `BookSegment` models.
Design decisions: Uses MongoDB text search with regex fallback.

**`app/api/vapi/search-book/route.ts`**
Purpose: Vapi tool endpoint to search book segments by query.
Interactions: Calls `searchBookSegments` and returns combined passages.
Design decisions: Supports both `functionCall` and `toolCallList` payload formats.

**`hooks/use-vapi.ts`**
Purpose: Manages Vapi lifecycle, live transcripts, and session duration limits.
Interactions: Uses `startVoiceSession` and `endVoiceSession` server actions.
Design decisions: Enforces max duration client-side and tracks sessions in MongoDB.

**`database/mongoose.ts`**
Purpose: Central MongoDB connection with global caching.
Interactions: Used by all server actions.
Design decisions: Prevents multiple connections in serverless environments.

**`database/models/book-segment.model.ts`**
Purpose: Stores searchable text chunks from PDFs.
Interactions: Queried by `searchBookSegments` and Vapi tool calls.
Design decisions: Text index plus compound indexes for efficient search.

---

# Runtime Flow

```mermaid
sequenceDiagram
  User->>UI: Open /books/new
  UI->>PDFJS: Parse PDF + extract cover
  UI->>BlobAPI: Upload PDF + cover
  UI->>ServerActions: createBook + saveBookSegments
  ServerActions->>MongoDB: Insert book + segments
  User->>UI: Open /books/[slug]
  UI->>Vapi: Start voice session
  Vapi->>SearchAPI: searchBook(bookId, query)
  SearchAPI->>MongoDB: Text/regex search
  MongoDB-->>SearchAPI: Segments
  SearchAPI-->>Vapi: Combined text
  Vapi-->>UI: Transcript updates
```

---

# Setup & Installation

Prerequisites:

- Node.js
- MongoDB instance (local or hosted)
- Clerk project keys
- Vapi assistant ID and API key
- Vercel Blob read/write token

Install dependencies:

```bash
npm install
```

---

# Running the Project

Development:

```bash
npm run dev
```

Production build and start:

```bash
npm run build
npm run start
```

Linting:

```bash
npm run lint
```

---

# Configuration

Environment variables are defined in `.env.example`:

| Variable                            | Description                  | Required |
| ----------------------------------- | ---------------------------- | -------- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key        | Yes      |
| `CLERK_SECRET_KEY`                  | Clerk secret key             | Yes      |
| `NEXT_PUBLIC_ASSISTANT_ID`          | Vapi assistant ID            | Yes      |
| `NEXT_PUBLIC_VAPI_API_KEY`          | Vapi public API key          | Yes      |
| `BLOB_READ_WRITE_TOKEN`             | Vercel Blob read/write token | Yes      |
| `MONGODB_URI`                       | MongoDB connection string    | Yes      |

---

# Usage

- Sign in with Clerk.
- Upload a PDF and optionally a cover image.
- Choose a voice persona and submit.
- Open the book detail page and start a voice session.
- Ask questions and read the live transcript.

---

# Limitations

- PDF parsing happens in the browser, so very large PDFs may be slow to process.
- Search uses MongoDB text/regex matching rather than semantic embeddings.
- Conversation transcripts are kept in client state and are not persisted.
- Voice behavior depends on external Vapi assistant configuration.

---

# Future Improvements (Optional)

- Add background processing for PDF extraction and segmentation.
- Introduce semantic search with embeddings and a vector store.
- Persist conversation history for each book session.
- Add admin tools to manage uploaded files and cleanup.

---

# License

MIT License. See [![License: MIT](https://img.shields.io/badge/License-MIT-2EA44F.svg)](./LICENSE).