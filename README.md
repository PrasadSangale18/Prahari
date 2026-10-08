<div align="center">
  <img src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/shield-alert.svg" width="90" alt="Prahari Logo" style="filter: drop-shadow(0px 4px 12px rgba(249,115,22,0.6));">
  
  # 🛡️ PRAHARI: Safety Intelligence Platform
  
  **AI/NLP Engine for Detecting Serious Injury & Fatality (SIF) Precursors in HSSE Reports**  
  *Smart India Hackathon 2026 · Problem Statement **26165** · **Oil India Limited***

  [![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Gemini AI](https://img.shields.io/badge/Google_Gemini-1A73E8?style=for-the-badge&logo=google&logoColor=white)](https://deepmind.google/technologies/gemini/)
  [![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
</div>

<br/>

### 🔴 **[Live Enterprise Prototype Available Here: praheri.vercel.app](https://praheri.vercel.app/)**

<hr/>

> [!IMPORTANT]
> **SIH 2026 PROTOTYPE NOTICE**: This repository contains the Frontend React application and Edge AI integration prototype. It utilizes synthetic demo data and live API calls to Google Gemini for NLP analysis. It is designed to demonstrate the UI/UX, AI reasoning logic, and geospatial mapping capabilities for the hackathon presentation.

---

## 🚨 Executive Summary & Problem Framing

Oil India Limited (OIL) collects thousands of Unsafe-Act / Unsafe-Condition (UA/UC) and Near-Miss observations. Currently, these reports are triaged manually. This suffers from the **Fatality Causality Disconnect**: global research proves that low-severity incidents do *not* share the same root causes as fatalities. Only **~20–25% of safety observations carry genuine SIF potential**.

**PRAHARI** is an intelligent AI/NLP platform specifically calibrated to ingest free-text safety reports, detect true SIF precursors using semantic reasoning, map them to the **IOGP Life-Saving Rules**, and visualize recurring risk patterns across physical site blueprints.

---

## 🌟 Key Highlights & Differentiators

| Feature | Generic Approach | **PRAHARI (Our Solution)** |
|---|---|---|
| **AI Architecture** | Keyword-matching / Regex | **Semantic NLP (Gemini)**: Understands context, Hinglish, and parses evidence directly into structured JSON. |
| **IOGP Alignment** | Generic safety tips | **IOGP Life-Saving Rules (Report 459)**: Auto-tags 10 canonical rules (LOTO, Confined Space, etc.). |
| **Explainability (XAI)** | Black-box risk scores | **Decision Rationale Matrix**: Explicitly outputs detected barriers, activities, and a plain-text "Why this matters". |
| **Site Risk Mapping** | Basic tables | **Interactive 2D Thermal Blueprints**: Custom HTML5 Canvas heatmaps mapping risk directly to physical facility zones. |
| **Human-in-the-Loop** | Fully automated | **SWA (Stop Work Authority) Workflow**: AI queues reports; HSE engineers verify and explicitly trigger intervention. |

---

## 🖥️ Hackathon Demonstration Flow (For Judges)

1. **Dashboard Overview (Cockpit)**: Show the enterprise KPIs, SIF vs non-SIF ratio, and the priority alerts queue.
2. **AI Analyzer (Live NLP)**: 
   - Paste a complex, Hinglish incident report (e.g., *"Operator ne bypass switch on karke machinery open kar diya bina LOTO lagaye"*).
   - Click **Run AI Classifier** and watch it instantly extract the 92% Confidence Score, assign the "Energy Isolation" Life-Saving Rule, and extract the barrier failure.
3. **Sites & Geospatial Radar**: Navigate to the Sites tab to showcase the **Interactive 2D Site Blueprint**. Toggle between Light/Dark mode to show the custom thermal palette clustering SIF incidents over physical zones (e.g., Flare Stack, Tank Farm).
4. **Analytics Radar**: Show the Recharts-powered distribution of barrier failures and severity distributions.
5. **Human-in-the-Loop Intervention**: Click the red **Stop Work (SWA)** button on a critical report to trigger the immediate Toast notification banner, proving active system intervention.

---

## 🏗️ System Architecture & Workflow

To keep the application highly responsive and deployable on edge devices, PRAHARI utilizes a serverless-friendly React architecture communicating directly with LLM inference endpoints.

```mermaid
graph TD
    subgraph 1. Data Ingestion
        A[Safety Worker / Web UI] -->|Unstructured Text / Voice| B[React Application State]
        C[CSV / Bulk Demo Data] --> B
    end
    
    subgraph 2. Forecasting & Optimization (AI/NLP)
        B --> D{Google Gemini NLP API}
        D -->|Semantic Reasoning| E[JSON Structured Output]
        E --> F[SIF vs Non-SIF Classification]
        E --> G[IOGP Life-Saving Rule Tagger]
        E --> H[Barrier Failure Extraction]
    end
    
    subgraph 3. Dashboard & Alerts
        F --> I[React Context / Local Data Store]
        G --> I
        H --> I
        I --> J[Live KPI Dashboard]
        I --> K[2D Blueprint Thermal Heatmap]
        I --> L[Radar & Distribution Analytics]
    end
    
    subgraph 4. Performance Verification
        J --> M[Human-in-the-Loop Review]
        M --> N[Verify SIF / Trigger SWA Notification]
    end
```

---

## 🛡️ Judge Q&A & Defense Cheat-Sheet

<details>
<summary><b>Q1: "Why use an LLM (Gemini) instead of a traditional ML model like Logistic Regression?"</b></summary>
<br/>
<b>Answer:</b> Traditional ML relies heavily on rigid keyword matching and requires massive amounts of meticulously labeled historical data. In Indian industrial safety, reports are often written in highly contextual "Hinglish" or broken grammar. Generative AI provides <b>zero-shot semantic reasoning</b>. It understands that "checked the fire extinguisher" is safe, but "saw a spark near the valve" is critical—without needing to be explicitly trained on those exact phrases.
</details>

<details>
<summary><b>Q2: "How do you prevent the AI from hallucinating fake safety rules or making bad decisions?"</b></summary>
<br/>
<b>Answer:</b> We enforce strict structural bounds on the AI. The LLM is prompted to output strictly formatted JSON constrained to the exact 10 IOGP Life-Saving Rules. Furthermore, the AI does <b>not</b> automatically execute penalties. It acts as a screening tool, generating a Confidence Score and queueing the report for our <b>Human-in-the-Loop</b> HSE validation.
</details>

<details>
<summary><b>Q3: "How does this prevent alert fatigue for OIL safety officers?"</b></summary>
<br/>
<b>Answer:</b> Our dashboard focuses strictly on <b>SIF Precursor Density</b>, not raw report volume. By filtering out the 75% of routine, low-risk observations (like papercuts or office hazards) and isolating the 25% of incidents where high-energy exposure bypassed critical controls, safety officers only spend time reviewing genuine fatal precursors.
</details>

---

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Framer Motion
- **Data Visualization**: Recharts (Radar, Pie, Bar charts), HTML5 Canvas (Custom heatmaps), React-Leaflet
- **NLP / AI**: Google Gemini API (`@google/generative-ai`), strict JSON-schema prompting
- **State Management**: React Context API & Hooks
- **Deployment**: Vercel (Edge-ready)

---

## 🚀 Quick Start Guide

Run the Prahari prototype locally in seconds.

### Prerequisites
* Node.js (v18+)
* Google Gemini API Key

### Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/PrasadSangale18/Prahari.git
   cd Prahari
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment**
   Create a `.env` file in the root directory:
   ```env
   VITE_GEMINI_API_KEY=your_actual_gemini_api_key
   ```

4. **Launch Development Server**
   ```bash
   npm run dev
   ```
   Navigate to `http://localhost:5173` to view the application.

---

## 🤝 Contributing & Team

This platform is actively developed by **Team Code Geass (Team ID: COMP_5)** for the Smart India Hackathon 2026. 

<div align="center">
  <br/>
  <sub><b>PRAHARI</b> — Protecting lives through proactive intelligence.</sub>
</div>
