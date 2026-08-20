# Scheme Finder — Indian Government Scheme Discovery, Eligibility & RAG Recommendation Platform

**Scheme Finder** is an AI-powered, privacy-first citizen guidance platform designed to help Indian citizens discover, evaluate, and apply for relevant Central & State Government welfare schemes.

---

## 🌟 Key Features

1. **Explainable Multi-Tier Eligibility Engine**:
   - Classifies qualification into **Eligible / Strong Match**, **Possibly Eligible / Needs Verification**, and **Not Eligible**.
   - Provides explicit rule-by-rule matching breakdowns: **Why am I matched?**, **Why am I not eligible?**, and **What can I do?** actionable steps.

2. **Natural Language Semantic Search**:
   - Supports plain language queries like *"I am a small farmer needing money for crops"* using vector similarity & TF-IDF keyword indexing.

3. **Grounded RAG Assistant & Intent Classifier**:
   - Grounded LLM assistant powered by Gemini & local vector index. Answers questions regarding documents, benefits, and application steps with strict anti-hallucination guardrails and source citations.

4. **100% Aadhaar & Sensitive Data Privacy**:
   - Zero raw Aadhaar retention. Verification is handled transiently to map `isAadhaarLinked` status without storing sensitive identity numbers in storage, logs, or state.

5. **6-Step Interactive Profile Collection**:
   - Progress bar, field validation, tooltips explaining why data is needed, "prefer not to answer" options, and data minimization.

6. **Scheme Favorites & Side-by-Side Comparison**:
   - Bookmark schemes locally and compare 2 to 4 schemes in a side-by-side comparative matrix.

7. **Multilingual Support Across 11 Indian Languages**:
   - Full UI and AI translation across English, Hindi, Tamil, Telugu, Kannada, Malayalam, Marathi, Bengali, Gujarati, Punjabi, and Urdu.

8. **Downloadable PDF Welfare Report**:
   - Generates official PDF reports containing non-sensitive profile summaries, match percentages, required document checklists, application steps, and disclaimers.

---

## 🏗️ Architecture & Data Flow

```mermaid
flowchart TD
    User([Citizen User]) --> Hero[Hero Landing / Search / Profile Intake]
    Hero -->|Multi-Step Intake| Profile[Profile Form (6-Step)]
    Hero -->|Natural Query| SemSearch[Semantic Vector Search]
    
    Profile --> Engine[Weighted Eligibility Engine]
    Engine --> Verdicts[3-Tier Results: Eligible / Needs Verification / Not Eligible]
    
    SemSearch --> VecStore[Local Vector Store & TF-IDF Index]
    VecStore --> RAG[RAG Assistant Pipeline]
    
    RAG -->|Prompt Guardrails & Citations| LLM[Gemini 2.5/3.7 Flash API]
    LLM --> Answers[Grounded AI Response with Cited Sources]
    
    Verdicts --> PDF[PDF Report Generator]
    Verdicts --> Compare[Side-by-Side Scheme Comparison]
```

---

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, TailwindCSS v4, Lucide Icons
- **Backend**: Express.js, Node.js, `tsx`, `esbuild`
- **AI / RAG**: `@google/genai` (Gemini Flash), In-Memory Vector Store, Intent Detector
- **PDF Report**: `jspdf`, `jspdf-autotable`
- **Build System**: Vite 6, TypeScript 5.8

---

## 🚀 Running Locally

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Copy `.env.example` to `.env` and set your API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   PORT=3000
   NODE_ENV=development
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

4. **Run Eligibility & Data Quality Unit Tests**:
   ```bash
   npx tsx src/tests/eligibilityEngine.test.ts
   ```

5. **Build for Production**:
   ```bash
   npm run build
   npm start
   ```

---

## 🔒 Security & Privacy

- **Data Minimization**: No raw identity numbers (Aadhaar, PAN, Bank Passbooks) are stored or logged.
- **Prompt Injection Defense**: Context document chunks are wrapped in strict boundary delimiters and treated as data rather than instructions.
- **Rate Limiting**: Express API rate limiting middleware prevents API abuse.

---

## ⚠️ Official Government Information Disclaimer

*This platform helps users discover and understand potentially relevant government schemes based on published rules. It does not guarantee official eligibility, approval, or benefit delivery. Final eligibility determination and benefit disbursal are governed exclusively by respective official government departments.*
