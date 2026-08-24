# AuraDoc AI — Intelligent Document Summary & Quality Studio

> **A production-ready full-stack document intelligence application** engineered with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Three.js / React Three Fiber**, and **Google Gemini API**, crafted in an **Apple iOS 26 / VisionOS Liquid Glass** design aesthetic.

---

## 🌟 Key Features

- 📄 **Multi-Tier AI Summarization**: Generate Short (Executive TL;DR), Medium (Standard Contextual), or Long (In-Depth Technical) summaries with 1 click.
- ⚡ **Neural OCR & PDF Ingestion**: Extract text layers from multi-page PDFs and scanned images (`.pdf`, `.png`, `.jpg`, `.jpeg`, `.webp`, `.txt`) using Tesseract.js.
- 💡 **Strategic Extraction**: Extract Core Themes, Key Insights, Semantic Keywords, and an interactive Action Items Checklist.
- 🔍 **AI Document Critique & Quality Score**:
  - **Overall Quality Score** with Apple Fitness-style animated ring gauge (0–100).
  - **Grammar & Phrasing Refinements** with side-by-side Before/After diffs.
  - **Flesch-Kincaid Readability & Complexity Grade**.
  - **Professional Tone Calibration** (Executive, Academic, Persuasive, Casual).
  - **Missing Information & Argument Gap Detection**.
- 🎧 **Spatial Audio Synthesis**: Integrated Web Speech API read-aloud playback with play, pause, and stop controls.
- 📥 **Comprehensive Export Engine**: Instant client-side download to formatted PDF with branding, Markdown (.md), and Plain Text (.txt).
- 🗄️ **Document History Vault**: Search, filter by file type/starred status, sort by score or date, and reopen past analyses.
- ⌘ **Command Palette (Cmd+K / Ctrl+K)**: Spotlight/Raycast-inspired keyboard navigation to jump across pages, toggle themes, and launch sample documents.
- 🌐 **Interactive 3D Experience**: Dynamic Three.js WebGL canvas featuring refractive floating glass spheres, particle constellation, and mouse parallax.
- 🌓 **Fluid Dark & Light Modes**: Seamless VisionOS acrylic blur, specular highlights, and system theme auto-detection.

---

## 🛠️ Architecture & Tech Stack

```
                                  ┌────────────────────────┐
                                  │   Next.js 15 Frontend   │
                                  │ (App Router, React 19) │
                                  └───────────┬────────────┘
                                              │
                    ┌─────────────────────────┼─────────────────────────┐
                    │                         │                         │
         ┌──────────▼──────────┐   ┌──────────▼──────────┐   ┌──────────▼──────────┐
         │ Three.js 3D Canvas  │   │  Zustand Local Store│   │    Tesseract.js     │
         │  (R3F & Drei)       │   │  (Persistent Vault) │   │     (Client OCR)    │
         └─────────────────────┘   └─────────────────────┘   └─────────────────────┘
                                              │
                                   ┌──────────▼──────────┐
                                   │  Next.js API Routes │
                                   │  (/api/summary,     │
                                   │   /api/improvements)│
                                   └──────────┬──────────┘
                                              │
                                   ┌──────────▼──────────┐
                                   │  AI Service Layer   │
                                   │  (Gemini Service +  │
                                   │   Intelligent Mock) │
                                   └──────────┬──────────┘
                                              │
                                   ┌──────────▼──────────┐
                                   │  Google Gemini API  │
                                   │  (gemini-1.5-flash) │
                                   └─────────────────────┘
```

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js**: v18.18.0 or higher (v20+ recommended)
- **npm** or **pnpm** or **yarn**

### 2. Installation
```bash
# Clone or navigate to the project directory
cd document-summary-assistant

# Install dependencies
npm install --legacy-peer-deps
```

### 3. Google Gemini API Setup

1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Click **Create API Key** and copy your secret key.
3. Open `.env.local` in the project root and paste your key:

```env
GEMINI_API_KEY=AIzaSy...Your_Key_Here
```

> **Note**: AuraDoc AI includes an intelligent offline fallback engine (`MockAIService`). If you run the application without an API key, you can still test drive all features and sample documents seamlessly!

### 4. Running the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 5. Production Build
```bash
npm run build
npm run start
```

---

## 📁 Project Structure

```
document-summary-assistant/
├── app/
│   ├── api/
│   │   ├── upload/route.ts          # Upload validation handler
│   │   ├── extract/route.ts         # Text extraction endpoint
│   │   ├── summary/route.ts         # Gemini AI summary endpoint
│   │   ├── improvements/route.ts    # Gemini AI critique & score endpoint
│   │   └── history/route.ts         # History sync endpoint
│   ├── dashboard/page.tsx           # Metrics & recent summaries dashboard
│   ├── upload/page.tsx              # Drag-and-drop OCR ingestion workspace
│   ├── summary/page.tsx             # Multi-tier summary studio & exports
│   ├── suggestions/page.tsx         # AI critique & Quality Score dials
│   ├── history/page.tsx             # Document search vault
│   ├── globals.css                  # VisionOS acrylic blur & glass tokens
│   ├── layout.tsx                   # Root layout with 3D canvas & providers
│   └── page.tsx                     # Landing page with 3D hero & live demo
├── components/
│   ├── 3d/                          # Three.js WebGL R3F canvas & particles
│   ├── ui/                          # Apple VisionOS glass cards, buttons, dials, modal
│   ├── layout/                      # Navbar, Footer, Dock
│   ├── upload/                      # Dropzone & OCR progress indicators
│   ├── summary/                     # Summary views, checklists, keyword clouds
│   └── suggestions/                 # Score meters, grammar diffs, tone shifts
├── hooks/                           # Theme, speech synthesis, shortcuts, debounce
├── lib/                             # Gemini SDK, Tesseract OCR, PDF exporter, sample docs
├── services/                        # AI Service Layer interface & implementations
├── store/                           # Zustand document & persistent history stores
├── types/                           # Complete TypeScript interfaces
└── tailwind.config.ts               # Apple / VisionOS theme system
```

---

## 🔒 Security & Performance

- **Zero Data Retention**: Documents are processed locally or passed transiently through encrypted API requests without persistent server database logging.
- **Client-Side Encryption**: Vault records are stored in sandboxed browser localStorage.
- **Lightweight 3D WebGL**: High performance R3F canvas with adaptive device pixel ratio (DPR) and non-blocking background rendering.

---

## 🚢 Deployment to Vercel

1. Push the code to a Git repository (GitHub / GitLab).
2. Import the project into the [Vercel Dashboard](https://vercel.com).
3. Under **Environment Variables**, add:
   - Key: `GEMINI_API_KEY`
   - Value: `Your Google Gemini API Key`
4. Click **Deploy**. Vercel will automatically build and deploy the Next.js 15 App Router project.

---

## 📄 License
MIT License. Built with ❤️ inspired by Apple VisionOS and Google Gemini.
