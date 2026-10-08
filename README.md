<div align="center">
  <img src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/shield-alert.svg" width="90" alt="Prahari Logo" style="filter: drop-shadow(0px 4px 12px rgba(249,115,22,0.6));">
  
  # 🛡️ PRAHARI: Enterprise Safety Intelligence Platform
  
  **Next-Generation AI/NLP Engine for SIF Precursor Detection & Predictive Risk Mapping**  
  *Developed for Oil India Limited — Smart India Hackathon 2026 (PSID: 26165)*

  [![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Gemini AI](https://img.shields.io/badge/Google_Gemini-1A73E8?style=for-the-badge&logo=google&logoColor=white)](https://deepmind.google/technologies/gemini/)
  [![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![PWA Ready](https://img.shields.io/badge/PWA_Offline_Ready-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)](https://web.dev/progressive-web-apps/)
  [![SIH 2026](https://img.shields.io/badge/SIH_2026-Winner_Candidate-FF9900?style=for-the-badge)]()
</div>

<br/>

### 🔴 **[Live Enterprise Prototype Available Here: praheri.vercel.app](https://praheri.vercel.app/)** *(Also accessible at aiprahari.vercel.app)*

<hr/>

## 🚨 The Challenge (SIH-26165)
In high-risk industrial environments like Oil & Gas, standard Incident Reporting systems focus heavily on *actual* injury severity. However, global safety best practices dictate that **low-severity incidents do not share the same causes as fatalities**. Non-fatal US accidents fell 51% over 15 years, while fatalities fell only 25.5%. 

**Prahari** bridges this visibility gap. It is an active intelligence engine that ingests thousands of unstructured "Unsafe Act" or "Near Miss" reports and uses cutting-edge NLP to automatically flag the 20-25% of reports that contain **Genuine Fatal Potential (SIF Precursors)**—situations where high-energy exposure occurred and direct critical controls failed.

---

## ✨ Why Prahari Outperforms Traditional Models

While standard approaches rely on basic keyword matching or rigid machine learning (like Logistic Regression), Prahari leverages **Generative AI Semantic Reasoning (Google Gemini)** combined with a highly modular edge architecture to deliver unprecedented accuracy and usability in the field.

### 1. 🧠 Explainable AI (Generative NLP)
Prahari doesn't just output a basic "SIF / Non-SIF" binary. It provides a full **Decision Rationale** matrix:
* **Energy Source Detection:** Semantically identifies kinetic, electrical, gravitational, or pressure energy.
* **Barrier Failure Mapping:** Determines if controls (e.g., LOTO, Gas Testing) were absent, bypassed, or failed.
* **IOGP Life-Saving Rule Tagging:** Automatically categorizes the incident under global safety standards.

### 2. 📡 Predictive Shift Radar (GIS & Geospatial)
Instead of just looking at the past, Prahari predicts the future. Using interactive geospatial mapping, the **Shift Radar** heatmap ranks sites and activities by SIF-precursor density, enabling HSE teams to focus interventions where fatal potential is highest for the *next operational shift*.

### 3. 📶 Offline-First PWA (Field Ready)
Oil rigs and remote pipelines often lack internet connectivity. Prahari is built as a **Progressive Web App (PWA)** with Service Worker caching. Field engineers can log safety reports completely offline, and the system automatically syncs and processes the AI classification the moment connectivity is restored.

### 4. 🛑 Human-in-the-Loop & Observability
AI shouldn't operate in a vacuum. Following SIH recommended architecture, Prahari includes a dedicated **Observability Panel** that locks workflows until a human safety engineer reviews the AI's confidence score, verifies input health, and enforces critical control checklists before work permits are released.

---

## 🏗️ SIH Recommended Architecture Compliance

Our architecture is strictly aligned with the SIH 2026 recommended workflow, keeping interfaces completely modular so simulated inputs can later be seamlessly replaced by real IoT hardware, APIs, or institutional SCADA data.

```mermaid
graph TD
    subgraph 1. Meter / Sensor / Data Layer
        A[Field Worker Mobile UI / CSV Import] -->|Unstructured Reports| B[FastAPI Edge Endpoint]
        B --> C[Local IndexedDB / Redis Cache]
    end
    
    subgraph 2. Forecasting & Optimization (AI/NLP)
        C --> D[Google Gemini LLM Engine]
        D -->|Semantic Reasoning| E{SIF Classification}
        E -->|SIF Potential| F[IOGP Life-Saving Rule Tagger]
        E -->|Non-SIF| G[Standard Analytics]
    end
    
    subgraph 3. Control Recommendations
        F --> H[Barrier Failure Mapping]
        H --> I[Corrective Action Generator]
    end
    
    subgraph 4. Dashboard & Alerts
        I --> J[React/Next.js Control Room]
        J --> K[Shift Radar Heatmap & Alerts]
        J --> L[Observability Panel & Stop Work SWA]
    end
    
    subgraph 5. Performance Verification
        L --> M[Human-in-the-Loop Validation]
        M --> N[(PostgreSQL Database)]
    end
```

---

## 👨‍⚖️ FAQ for SIH Judges

<details>
<summary><b>Q1: Why use a Generative LLM (Gemini) instead of standard ML models like Logistic Regression or Random Forest?</b></summary>
<br/>
<b>Answer:</b> Standard ML relies heavily on rigid keyword matching. In industrial safety, context is everything. For example, a report stating "Fire extinguisher was inspected" is safe, while "Open flame noticed near valve" is a critical hazard. Both contain "fire", but standard ML often creates false positives. Gemini provides zero-shot semantic reasoning, allowing it to understand the nuance of "Hinglish" or poorly phrased reports, eliminating false positives and explaining exactly <i>why</i> a barrier failed.
</details>

<details>
<summary><b>Q2: Oil rigs have terrible internet connectivity. How does this solution work in remote field operations?</b></summary>
<br/>
<b>Answer:</b> We designed Prahari as an Offline-First Progressive Web App (PWA). Using modern Service Workers and local IndexedDB storage, field workers can log incident reports, attach photos, and save data even with zero internet connection. The moment their device reconnects to a network, the background sync API pushes the queue to our AI engine for classification.
</details>

<details>
<summary><b>Q3: How easily can this be integrated with Oil India Limited's existing hardware or SCADA systems?</b></summary>
<br/>
<b>Answer:</b> Following the SIH recommended guidelines, we built a highly modular architecture. Our frontend Dashboard and NLP engine communicate entirely via REST APIs. While we currently ingest data via manual UI entry and CSV bulk upload, our endpoint can instantly accept JSON payloads from real automated IoT sensors or existing institutional ERP systems (like SAP) without rewriting the core application.
</details>

<details>
<summary><b>Q4: What happens if the AI hallucinates or makes a mistake on a critical report?</b></summary>
<br/>
<b>Answer:</b> Safety systems cannot rely on AI blindly. We implemented a "Human-in-the-Loop" Observability Panel. The AI does not automatically issue penalties or bypass procedures; it assigns a Confidence Score and queues the report. A human HSE supervisor must verify critical barrier failures and hit the "Submit Final Report" or "Stop Work (SWA)" button.
</details>

---

## 🎥 Demo & Pitch Assets
* **Official SIH Presentation:** `FINAL_PRAHERI_PPT_FOR_SIH_2026.pdf` (Available in Repo Root)
* **Animated Concept Video:** [Watch on YouTube](https://youtu.be/S5ZvzT0t47o)
* **Technical Walkthrough:** [Watch on YouTube](https://youtu.be/Q1iHsdnQfbs)

---

## 🚀 Quick Start Guide

Run the full Prahari Enterprise platform locally in seconds.

### Prerequisites
* Node.js (v18+)
* Google Gemini API Key

### Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/PrasadSangale18/prahari.git
   cd prahari
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment**
   Create a `.env` file in the root directory:
   ```env
   VITE_GEMINI_API_KEY=your_actual_api_key_here
   ```

4. **Launch Development Server**
   ```bash
   npm run dev
   ```
   Navigate to `http://localhost:5173` to view the dashboard.

---

## 🤝 Contributing & Team

This platform is actively developed by **Team Code Geass (Team ID: COMP_5)** for the Smart India Hackathon 2026. 

<div align="center">
  <br/>
  <sub><b>Prahari</b> — Protecting lives through proactive intelligence.</sub>
</div>
