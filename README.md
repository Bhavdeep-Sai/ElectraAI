# Electra AI ⚡

**ElectraAi** is a production-ready, full-stack web application that serves as an AI-powered election education assistant for India. It helps citizens understand the democratic process — from voter registration and eligibility to EVM mechanics, NOTA, and personalized voting guides — through a polished conversational interface.

---

## ✨ Features

### 🤖 AI Chat (AI Mode)
- Conversational interface powered by **Google Gemini 2.5 Flash**
- Structured JSON responses parsed and rendered beautifully in the UI — with a **title**, step-by-step **explanation**, **important notes**, and a **summary** section
- Message timestamps on every bubble
- Animated typing indicator while AI is generating a response
- Inline error handling with user-friendly fallback messages (e.g., for RECITATION blocks)

### 🛡️ Verified Mode
- A dedicated toggle in the header switches between **AI Mode** and **Verified Mode**
- In Verified Mode, responses come from a **static, pre-approved dataset** (`lib/electionData.ts`) — no AI generation, no hallucinations
- Covers four core verified topics: Voting Process, Eligibility, Required Documents, NOTA
- Visual distinction: green badge on verified messages, teal/emerald theme in the UI
- Switching modes automatically resets the chat session

### 🗺️ Personal Voting Guide
- An interactive form-based tool accessible from the sidebar
- User inputs: **Age**, **State/UT** (searchable dropdown with all 36 Indian states and UTs), **First-time voter toggle**
- Outputs personalized **eligibility status**, **step-by-step next actions**, and a list of **valid ID documents** required at the polling booth

### 📚 Static Topic Library
- Sidebar links to dedicated, pre-rendered topic pages:
  - **Voter Registration** — how to register
  - **EVM & VVPAT** — how Electronic Voting Machines and paper trail machines work
  - **NOTA Rules** — what "None of the Above" means legally
  - **Eligibility** — who can vote in India

### ⚡ Quick Actions
- Pre-built query buttons shown on the empty chat screen for instant access to the most common questions
- Adapted to the current mode (AI Mode vs. Verified Mode)

### 🎨 Design & UX
- Clean split-pane layout: **dark sidebar (20%)** + **white main content area (80%)**
- Fully responsive — sidebar hidden on mobile, full layout on `lg` screens
- Tailwind CSS v4 with `@tailwindcss/typography` for rich prose rendering
- Lucide React icon set
- SVG favicon matching the brand

---

## 🗂️ Project Structure

```
electra-ai/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # Secure Gemini API route (POST /api/chat)
│   ├── globals.css               # Global Tailwind styles
│   ├── icon.svg                  # App favicon
│   ├── layout.tsx                # Root layout with metadata
│   └── page.tsx                  # Main entry: composes Header, Sidebar, ChatInterface, TopicSection, PersonalVotingGuide
│
├── components/
│   ├── ChatInput.tsx             # Message input bar with send button
│   ├── ChatInterface.tsx         # Core chat logic: state, API calls, message list, Verified Mode routing
│   ├── ChatMessage.tsx           # Individual message bubble — renders structured JSON or plain Markdown
│   ├── ElectionInfoCards.tsx     # Bite-sized educational cards
│   ├── FAQSection.tsx            # Accordion FAQ list
│   ├── Header.tsx                # Top bar: context label, New Chat button, AI/Verified Mode toggle, ECI link
│   ├── PersonalVotingGuide.tsx   # Multi-step eligibility + guide form
│   ├── QuickActions.tsx          # Clickable prompt chips on the chat welcome screen
│   ├── Sidebar.tsx               # Dark sidebar with logo, topic nav, and footer disclaimer
│   └── TopicSection.tsx          # Static topic detail view (renders data from electionData.ts)
│
├── lib/
│   └── electionData.ts           # Verified static dataset + getVerifiedResponse() lookup function
│
├── public/
│   └── logo.png                  # Brand logo used in sidebar and chat welcome screen
│
├── Dockerfile                    # Multi-stage production Docker image (node:20-alpine)
├── .dockerignore                 # Excludes node_modules, .git, .next/cache, .env files, logs
├── next.config.ts                # Next.js configuration
├── postcss.config.mjs            # PostCSS config (Tailwind v4)
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Scripts and dependencies
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript 5 |
| **Runtime** | React 19 |
| **Styling** | Tailwind CSS v4 + `@tailwindcss/typography` |
| **Icons** | Lucide React |
| **AI SDK** | `@google/generative-ai` (Gemini 2.5 Flash) |
| **Markdown** | `react-markdown` + `remark-gfm` |
| **Node.js** | ≥ 20.9.0 (required by Next.js 16) |

---

## ⚙️ Setup & Local Development

### Prerequisites

- **Node.js** ≥ 20.9.0
- **npm** ≥ 9
- A **Google Gemini API key** — get one free at [aistudio.google.com](https://aistudio.google.com/)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Bhavdeep-Sai/ElectraAI.git
   cd ElectraAI/electra-ai
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**

   Create a `.env.local` file in the project root:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
   > ⚠️ Never commit `.env.local` to version control. It is already listed in `.gitignore`.

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Turbopack dev server |
| `npm run build` | Build the production bundle |
| `npm start` | Start the production server (requires build) |
| `npm run lint` | Run ESLint |

---

## 🐳 Docker

A production-ready **multi-stage Dockerfile** is included. It uses `node:20-alpine` to keep the final image minimal.

### Build & run locally with Docker

```bash
# Build the image
docker build -t electra-ai .

# Run the container (inject your API key at runtime)
docker run -p 3000:3000 \
  -e GEMINI_API_KEY=your_gemini_api_key_here \
  electra-ai
```

Open [http://localhost:3000](http://localhost:3000).

### Docker build stages

| Stage | Base Image | Purpose |
|---|---|---|
| `deps` | `node:20-alpine` | Installs all npm dependencies |
| `builder` | `node:20-alpine` | Copies source, runs `npm run build` |
| `runner` | `node:20-alpine` | Copies only the `.next/` output — minimal final image |

> Secrets are **never baked into the image**. All environment variables are injected at runtime.

---

## ☁️ Deployment on Google Cloud Run

### 1. Build and push the image

```bash
# Authenticate with Google Cloud
gcloud auth configure-docker

# Tag the image for Artifact Registry
docker tag electra-ai gcr.io/YOUR_PROJECT_ID/electra-ai:latest

# Push
docker push gcr.io/YOUR_PROJECT_ID/electra-ai:latest
```

### 2. Deploy the service

```bash
gcloud run deploy electra-ai \
  --image gcr.io/YOUR_PROJECT_ID/electra-ai:latest \
  --platform managed \
  --region asia-south1 \
  --port 3000 \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY=your_api_key_here
```

### 3. Secure secrets (recommended for production)

Instead of `--set-env-vars`, use **Google Secret Manager**:

```bash
# Store the secret
echo -n "your_gemini_api_key_here" | \
  gcloud secrets create GEMINI_API_KEY --data-file=-

# Deploy referencing the secret
gcloud run deploy electra-ai \
  --image gcr.io/YOUR_PROJECT_ID/electra-ai:latest \
  --platform managed \
  --region asia-south1 \
  --port 3000 \
  --allow-unauthenticated \
  --set-secrets GEMINI_API_KEY=GEMINI_API_KEY:latest
```

### 4. Set environment variables in the Console

In the **Cloud Run → Service → Edit & Deploy → Variables & Secrets** tab, add:

| Name | Value |
|---|---|
| `GEMINI_API_KEY` | your key |

---

## 🌐 Alternative: Deploy to Vercel

1. Push to GitHub (already done).
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Set **Root Directory** to `electra-ai`.
4. Add `GEMINI_API_KEY` in the **Environment Variables** section.
5. Click **Deploy**.

---

## 🔒 Environment Variables Reference

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | ✅ Yes | Google Gemini API key. Used **server-side only** in `/api/chat/route.ts`. Never exposed to the browser. |

---

## 🏛️ Architecture Overview

```
Browser
  │
  ├── GET /          → app/page.tsx  (Client Component)
  │     ├── <Sidebar>           Dark nav with topic links
  │     ├── <Header>            Mode toggle, New Chat, ECI link
  │     ├── <ChatInterface>     AI Mode or Verified Mode chat
  │     ├── <TopicSection>      Static topic detail view
  │     └── <PersonalVotingGuide>  Eligibility form
  │
  └── POST /api/chat → app/api/chat/route.ts  (Server Route)
        └── Google Gemini 2.5 Flash
              └── Returns structured JSON { title, explanation[], notes[], summary }
```

### Data flow — AI Mode

1. User types a message → `ChatInterface` appends it to state
2. `POST /api/chat` is called with the full message history
3. Server-side route calls Gemini with a system prompt enforcing structured JSON output
4. Response is returned as `{ text: "{ title, explanation, notes, summary }" }`
5. `ChatMessage` parses the JSON and renders each section with appropriate styling

### Data flow — Verified Mode

1. User types a message → `ChatInterface` calls `getVerifiedResponse()` from `lib/electionData.ts`
2. The function matches keywords against the static dataset
3. Returns a pre-written structured JSON response — **no API call made**
4. Message is rendered with a green **Verified Information** badge

---

## 📝 License

This project is private and proprietary.

---

## 🙏 Acknowledgements

- [Election Commission of India](https://eci.gov.in/) — the authoritative source for all election rules and data
- [Google Gemini](https://deepmind.google/technologies/gemini/) — AI backbone
- [Next.js](https://nextjs.org/) — framework
- [Tailwind CSS](https://tailwindcss.com/) — styling
- [Lucide](https://lucide.dev/) — icons
