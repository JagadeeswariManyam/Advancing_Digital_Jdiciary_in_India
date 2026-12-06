# Advancing Digital Judiciary in India

An AI-powered Legal Assistant and Digital E-Court platform designed to support the Indian Judicial Ecosystem. Built with **React, TypeScript, Express.js, MongoDB, and Google Gemini AI**, the platform combines Retrieval-Augmented Generation (RAG), semantic/text search, automated judgment summarization, legal document drafting, case management, and multilingual voice assistance for **Citizens, Lawyers, Judges, and Administrators**.

---

## Project Overview

India's e-Courts ecosystem serves millions of litigants, advocates, and judicial officers. **Advancing Digital Judiciary in India** provides a unified, role-aware web platform that reduces legal research overhead, simplifies procedural guidance under Indian statutes (Constitution of India, BNS/IPC, BNSS/CrPC, BSA, CPC, IT Act, Consumer Protection laws), and accelerates case document review using Generative AI grounded in a structured Legal Knowledge Base.

---

## Main Features & Modules

### 1. Role-Based Portals & Dashboards
- **Citizen**: File cases, track personal case status (`My Cases`), generate legal drafts, query the AI Legal Chatbot, explore the Knowledge Base, and use the Voice Assistant.
- **Lawyer**: Manage client cases (`Lawyer Cases`), conduct AI-assisted legal research, draft legal notices/petitions, summarize judgments, and analyze case filings.
- **Judge**: Review assigned cases (`Assigned Cases`), track pending judgments (`Pending Judgments`), inspect AI-generated judgment summaries (`AI Judgment Summaries`), and search precedents.
- **Admin**: User and role management, system analytics, feedback review, and Knowledge Base administration.

### 2. AI & Legal Intelligence Modules
- **AI Legal Chatbot (`/chatbot`, `/api/chat`)**: Multi-turn conversational legal assistant using Google Gemini AI and MongoDB text-index RAG to produce structured legal guidance (relevant Acts, sections, filing procedure, required documents, court jurisdiction, timelines, and disclaimers).
- **Judgment & Document Summarizer (`/summarizer`, `/api/summarizer`)**: Supports pasting text or uploading `.pdf`, `.docx`, and `.txt` files for structured AI summarization and PDF export.
- **Legal Document Generator (`/documents`, `/api/documents`)**: AI-assisted drafting for Consumer Complaints, Legal Notices, RTI Applications, FIR Drafts, General Affidavits, Rental Agreements, and Employment Complaints.
- **Legal Research & Case Search (`/research`, `/search`, `/api/cases`, `/api/government`)**: Search Indian court cases, acts, notices, FAQs, and latest judgments.
- **Legal Knowledge Base (`/knowledge`, `/api/knowledge`)**: Browse structured Indian legal articles, sections, and statutes, with optional dataset ingestion (`backend/importHuggingFaceData.js`).
- **Multilingual Voice Assistant (`/voice`, `/api/voice`)**: Voice query processing and language detection across 17 supported languages (English, Hindi, Telugu, Tamil, Kannada, Malayalam, Marathi, Gujarati, Punjabi, Bengali, Urdu, Odia, Assamese, Konkani, Nepali, Manipuri, and Sanskrit).
- **AI Evaluation Metrics & System Architecture (`/evaluationmetricspage`, `/architecturepage`)**: Tracks groundedness, citation quality, retrieval accuracy, latency, and end-to-end RAG architecture.

### 3. Authentication & Platform Services
- JWT access and refresh token authentication with `bcryptjs` password hashing.
- Email verification and password reset flows via Nodemailer SMTP.
- In-app notifications, user profile management, feedback submission, and rate limiting.

---

## Technology Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router v7, Axios, jsPDF, Lucide React |
| **Backend** | Node.js, Express.js, Mongoose ODM, JWT (`jsonwebtoken`), `bcryptjs`, `express-validator`, `express-rate-limit` |
| **Database** | MongoDB / MongoDB Atlas |
| **AI & NLP** | Google Gemini AI (`@google/generative-ai`), MongoDB Text Search RAG |
| **File Processing & Email** | Multer, `pdf-parse`, `mammoth`, Nodemailer |

---

## Project Structure

```text
.
├── backend/
│   ├── config/          # Database, email (SMTP), and document type configs
│   ├── controllers/     # Route controllers for auth, cases, chat, AI, etc.
│   ├── middleware/      # JWT auth, role checks, validation, rate limiting, Multer upload
│   ├── models/          # Mongoose schemas (User, Case, KnowledgeBase, Summary, etc.)
│   ├── routes/          # Express REST API routes (/api/*)
│   ├── services/        # Gemini AI, Legal AI RAG, document & file extraction services
│   ├── importHuggingFaceData.js  # Optional knowledge base dataset importer
│   ├── server.js        # Express backend entry point
│   ├── .env.example     # Backend environment variable template
│   └── package.json
├── src/
│   ├── components/      # Reusable UI, 3D courtroom canvas, layout, navbar
│   ├── context/         # AuthContext & LanguageContext
│   ├── pages/           # Application pages for Citizen, Lawyer, Judge, and Admin workflows
│   ├── services/        # Frontend API client & domain service modules
│   ├── utils/           # Client-side PDF extraction and export helpers
│   ├── App.tsx          # Routes & protected route configuration
│   └── main.tsx
├── .env.example         # Frontend environment variable template
├── index.html
├── package.json
└── vite.config.ts
```

---

## Environment Variable Configuration

Never commit `.env` files or real credentials. Create local `.env` files from the provided templates before running the project.

### 1. Frontend (`.env` in project root)
Copy `.env.example` to `.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### 2. Backend (`backend/.env`)
Copy `backend/.env.example` to `backend/.env` and configure your values:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/legal_assistant
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173

# Gemini AI API
GEMINI_API_KEY=your-gemini-api-key
# GEMINI_MODEL=gemini-3.1-flash-lite

# Email Configuration (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=AI Legal Assistant <noreply@legalassistant.com>
```

---

## Setup & Running Locally

### Prerequisites
- **Node.js** (v18 or later recommended)
- **npm**
- **MongoDB** (local `mongod` instance or a MongoDB Atlas connection string)
- **Google Gemini API Key**

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit backend/.env with your MONGODB_URI, JWT_SECRET, GEMINI_API_KEY, and SMTP credentials
npm run dev
```
For production mode:
```bash
npm start
```
The backend server runs on `http://localhost:5000` by default and exposes `/api/health`.

### 2. Frontend Setup
Open a new terminal in the project root directory:
```bash
npm install
cp .env.example .env
# Ensure VITE_API_BASE_URL matches your running backend URL
npm run dev
```
The frontend dev server runs on `http://localhost:5173`.

### Useful Frontend Scripts
- `npm run dev` — Start Vite development server
- `npm run build` — Build frontend bundle to `dist/`
- `npm run lint` — Run ESLint checks
- `npm run typecheck` — Run TypeScript type checks
- `npm run preview` — Preview the production build locally
