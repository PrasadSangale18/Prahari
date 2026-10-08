<div align="center">
  <img src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/shield-alert.svg" width="90" alt="Prahari Logo" style="filter: drop-shadow(0px 4px 12px rgba(249,115,22,0.6));">
  
  # 🛡️ PRAHARI: Enterprise Safety Intelligence Platform
  
  **AI/NLP Engine to Detect Serious Injury & Fatality (SIF) Precursors in OIL's HSSE Reports**  
  *Smart India Hackathon 2026 · Problem Statement **26165** · **Oil India Limited***

  [![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Gemini AI](https://img.shields.io/badge/Google_Gemini-1A73E8?style=for-the-badge&logo=google&logoColor=white)](https://deepmind.google/technologies/gemini/)
  [![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![Vite](https://img.shields.io/badge/Vite-5.1+-646CFF.svg)](https://vitejs.dev/)
</div>

<br/>

### 🔴 **[Live Enterprise Prototype Available Here: praheri.vercel.app](https://praheri.vercel.app/)**

<hr/>

> [!IMPORTANT]
> **SIH 2026 PROTOTYPE STATUS**: This repository contains the Frontend React application and Edge AI integration prototype. It utilizes synthetic demo state and live API calls to Google Gemini for NLP analysis. It is designed to demonstrate the UI/UX, AI reasoning logic, and geospatial mapping capabilities for the hackathon presentation. No backend database (like PostgreSQL) is used in this edge-deployable prototype.

---

## 🚨 The Core Concept: The Fatality Causality Disconnect

Large HSSE reporting systems contain substantial volumes of free-text Unsafe Act, Unsafe Condition, and Near-Miss narratives. Manual review creates a massive visibility gap: a report recorded as "Low" severity (like a slipped wrench) may actually describe a situation with the potential to cause a fatality (like a slipped wrench *from a 10m scaffold without drop netting*).

Global research proves that **low-severity incidents do not share the same root causes as fatalities**.

**PRAHARI** bridges this gap. It focuses on the combination of:
> **High-energy exposure + failed, absent, or ineffective direct control**

By leveraging zero-shot semantic reasoning, PRAHARI identifies the ~20-25% of reports that contain genuine fatal potential, allowing HSE teams to intervene before a catastrophe occurs.

---

## ✨ What Prahari Actually Does

Instead of relying on rigid keyword matching, PRAHARI uses a modern edge-based architecture and Generative AI to deliver explainable intelligence.

1. **Analyzes unstructured "Hinglish" text**: Evaluates any free-text narrative using the Google Gemini LLM API, which understands complex context, poor grammar, and code-mixed languages common in Indian industrial operations.
2. **Generates an Explainable Decision Matrix**: It doesn't just output a risk score. It explicitly outputs the **Energy Source**, **Barrier Failure**, and a plain-text **Decision Rationale** (why the AI flagged it).
3. **Maps to IOGP Life-Saving Rules**: Automatically categorizes the incident under the 10 canonical global safety standards (e.g., LOTO, Confined Space, Line of Fire).
4. **Predictive Shift Radar (Geospatial Mapping)**: Features a custom-built HTML5 Canvas **2D Thermal Blueprint Heatmap** that dynamically clusters SIF incidents over physical facility zones (e.g., Flare Stack, Tank Farm).
5. **Interactive Recharts Analytics**: Real-time Radar and Pie charts distribute barrier failures and severity trends, explicitly showing where safety systems are degrading.
6. **Human-in-the-Loop SWA**: AI shouldn't operate in a vacuum. Prahari features a **Stop Work Authority (SWA)** workflow where HSE engineers verify the AI's flag and explicitly trigger a system-wide toast notification.
7. **Adaptive Theming**: Fully responsive light/dark mode that dynamically swaps map tile URLs and canvas blending modes to ensure readability in any environment.

---

## 🖥️ The 4 Dedicated Dashboard Screens

Our platform is structured into four distinct, highly specialized operational views:

| View | Purpose & Features |
|---|---|
| **1. Executive Dashboard** | The primary cockpit. Shows enterprise KPIs, SIF vs non-SIF ratio, and a priority alerts queue for immediate HSE triage. |
| **2. AI Analyzer (Live NLP)** | The inspection studio. Paste a complex incident report, run the Gemini Classifier, and watch it extract Confidence Scores, IOGP Rules, and Barrier Failures in real-time. |
| **3. Sites (Geospatial Radar)** | The physical mapping layer. Contains both a React-Leaflet Regional Map and an interactive 2D Thermal Blueprint to visualize risk concentration across the facility. |
| **4. Analytics & Reports** | The statistical breakdown. Recharts-powered Radar and Pie charts displaying Barrier Failure dynamics, alongside a sticky-header data table of all processed reports. |

---

## 🧠 AI / Application Logic Breakdown

Prahari is entirely serverless/edge-ready. Here is how the processing pipeline works deterministically under the hood:

| # | Pipeline Stage | Algorithm / Method Used |
|---|---|---|
| 1 | **Data Ingestion** | React Local State & Context API manage mocked historical reports alongside live user inputs. |
| 2 | **Prompt Engineering bounds** | Strict JSON-schema prompts force the Gemini API to return only structured data mapped to the 10 IOGP Life-Saving Rules, preventing hallucination. |
| 3 | **Confidence Scoring** | The LLM derives a confidence percentage based on the clarity of the energy exposure and the explicitness of the barrier failure. |
| 4 | **Theming & Map Rendering** | Leaflet maps dynamically swap Esri tile URLs (World_Light_Gray_Base vs World_Dark_Gray_Base); HTML5 Canvas uses mix-blend-mode for thermal heatmaps based on the active theme. |
| 5 | **Human Feedback Loop** | The SWA (Stop Work Authority) button triggers a global React-Toastify event, simulating the lockdown of a dangerous zone. |

---

## 🏗️ System Architecture 

```mermaid
graph TD
    subgraph 1. Edge Client
        A[Safety Worker / Web UI] -->|Unstructured Text| B[React 18 / Vite Application]
        B --> C[Local Context State Store]
    end
    
    subgraph 2. Intelligence Layer (AI/NLP)
        B -->|Fetch POST| D{Google Gemini NLP API}
        D -->|Strict Prompt Engineering| E[JSON Structured Output]
        E --> F[SIF Classification & Score]
        E --> G[IOGP Life-Saving Rule Tagger]
        E --> H[Barrier Failure Extraction]
    end
    
    subgraph 3. Dashboard Visualization
        F --> I[Cockpit KPIs]
        G --> J[Radar Analytics]
        H --> K[2D Thermal Blueprint Map]
    end
    
    subgraph 4. HSE Verification
        I --> L[Human-in-the-Loop Review]
        L --> M[Trigger SWA Notification]
    end
```

---

## 👨‍⚖️ SIH Judge Q&A & Defense Cheat-Sheet

<details>
<summary><b>Q1: "Convince me this isn't just a ChatGPT wrapper. Why use an LLM instead of standard ML?"</b></summary>
<br/>
<b>Answer:</b> Standard ML (like Logistic Regression) relies on rigid keyword matching. In industrial safety, context is everything. "Fire extinguisher was inspected" is safe, while "Open flame noticed near valve" is a critical hazard. Standard ML often creates false positives because both contain the word "fire." We use the LLM specifically for its <b>zero-shot semantic reasoning</b> over complex "Hinglish" and broken grammar, extracting the exact barrier failure without needing a massive, perfectly labeled historical dataset.
</details>

<details>
<summary><b>Q2: "How do you prevent the AI from hallucinating fake safety rules or making bad decisions?"</b></summary>
<br/>
<b>Answer:</b> We enforce strict structural bounds on the AI. The LLM is explicitly prompted to output strictly formatted JSON constrained to the exact 10 IOGP Life-Saving Rules. Furthermore, the AI does <b>not</b> automatically execute penalties. It acts purely as a screening tool, generating a Confidence Score and queueing the report for our <b>Human-in-the-Loop</b> HSE validation.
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
- **NLP / AI**: Google Gemini API (@google/generative-ai)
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
