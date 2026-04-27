# Electra AI

**Electra AI** (also known as Electra Ai) is a modern, full-stack web application designed as an AI-powered election education assistant for India. The app provides a conversational interface to help users understand the democratic process, including voting, registration, eligibility, EVMs, and NOTA.

## Features

- 🤖 **AI Chat Interface**: A modern conversational UI powered by Google Gemini.
- ⚡ **Quick Actions**: Predefined clickable queries for fast access to common questions.
- 📚 **Election Info Cards**: Bite-sized, educational cards explaining key concepts like EVM, VVPAT, and Eligibility.
- ❓ **FAQ Section**: A clean accordion list of frequently asked questions.
- 🎨 **Modern Design**: Built with Tailwind CSS, utilizing clean typography, proper spacing, and SVG icons (Lucide).
- 🚀 **Performance Optimized**: Next.js App Router with server-side API routes and lightweight components.

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript / React
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **AI Integration**: Google Generative AI SDK (`@google/generative-ai`)
- **Markdown Parsing**: `react-markdown` with `remark-gfm`

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn
- A [Google Gemini API Key](https://aistudio.google.com/)

### Installation

1. **Clone the repository** (if applicable) or navigate to the project directory:
   ```bash
   cd electra-ai
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Environment Variables**:
   Create a `.env.local` file in the root directory and add your API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

### Running Locally

Start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Deployment Steps

This project is optimized for deployment on modern platforms like Vercel or Google Cloud Run.

### Deploying to Google Cloud Run

1. **Build the container image**: You will need to add a `Dockerfile` to the root of your project containing instructions for a Node.js environment.
2. **Push the image** to Google Container Registry (GCR) or Artifact Registry.
3. **Deploy the service**:
   ```bash
   gcloud run deploy votewise-ai --image gcr.io/[PROJECT-ID]/votewise-ai --platform managed --allow-unauthenticated
   ```
4. **Set Environment Variables**: Ensure you configure the `GEMINI_API_KEY` securely in the Cloud Run service settings under the "Variables & Secrets" tab.

### Deploying to Vercel (Alternative)

1. Push your code to GitHub.
2. Import the project in Vercel.
3. Add `GEMINI_API_KEY` to the Environment Variables section in the Vercel dashboard.
4. Click **Deploy**.

## Clean Architecture

The app follows Next.js App Router conventions:
- `app/page.tsx`: Main entry point assembling the UI.
- `app/api/chat/route.ts`: Secure backend route talking to Gemini.
- `components/`: Modular, reusable React components (`Header`, `ChatInterface`, etc.).
