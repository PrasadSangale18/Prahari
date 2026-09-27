<div align="center">
  <img src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/shield-alert.svg" width="80" alt="Prahari Logo" style="filter: drop-shadow(0px 4px 8px rgba(249,115,22,0.5));">
  
  # 🛡️ PRAHARI: Enterprise Safety Intelligence Platform
  
  **Next-Generation AI/NLP Engine for SIF Precursor Detection & Predictive Risk Mapping**  
  *Developed for Oil India Limited — Smart India Hackathon 2026 (PS-165)*

  [![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Gemini AI](https://img.shields.io/badge/Google_Gemini-1A73E8?style=for-the-badge&logo=google&logoColor=white)](https://deepmind.google/technologies/gemini/)
  [![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![PWA](https://img.shields.io/badge/PWA_Ready-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)](https://web.dev/progressive-web-apps/)
</div>

### 🔴 **[Live Prototype Available Here: aiprahari.vercel.app](https://aiprahari.vercel.app/)**

<hr/>

## 🚨 The Challenge (SIH-26165)
In high-risk industrial environments like Oil & Gas, standard Incident Reporting systems focus on *actual* injury severity. However, global safety best practices dictate that **low-severity incidents do not share the same causes as fatalities**. 

**Prahari** bridges this visibility gap. It is an active intelligence engine that parses thousands of unstructured "Unsafe Act" or "Near Miss" reports and automatically identifies the 20-25% of reports that contain **Genuine Fatal Potential (SIF Precursors)**—situations where high-energy exposure occurred and direct critical controls failed.

---

## ✨ Why Prahari Outperforms Traditional Models

While standard approaches rely on basic keyword matching or rigid logistic regression, Prahari leverages **Generative AI Reasoning (Google Gemini)** and a modern **React-based Edge architecture** to deliver unprecedented accuracy and usability.

### 1. 🧠 Explainable AI (Generative NLP)
Prahari doesn't just output a "SIF / Non-SIF" binary. It provides a full **Decision Rationale** matrix:
* **Energy Source Detection:** Identifies kinetic, electrical, gravitational, or pressure energy.
* **Barrier Failure Mapping:** Determines if controls (e.g., LOTO, Gas Testing) were absent, bypassed, or failed.
* **IOGP Life-Saving Rule Tagging:** Automatically categorizes the incident under global safety standards.

### 2. 📡 Predictive Shift Radar
Instead of looking at the past, Prahari predicts the future. Using geospatial clustering and AI risk scoring, the **Shift Radar** heatmap predicts exactly which zones and activities carry the highest risk concentration for the *next operational shift*.

### 3. 📶 Offline-First PWA (Field Ready)
Oil rigs and remote pipelines often lack internet connectivity. Prahari is built as a **Progressive Web App (PWA)** with Service Worker caching. Field engineers can log safety reports completely offline, and the system automatically syncs and runs NLP classification the moment connection is restored.

### 4. 🛑 Human-in-the-Loop & Critical Controls
AI shouldn't operate in a vacuum. Prahari includes a **Supervisor Verification Interface** that locks the workflow until a human safety engineer reviews the AI's confidence score, verifies the barrier failures, and enforces critical control checklists before work permits are released.

---

## 🏗️ System Architecture & Workflow

```mermaid
graph TD
    A[Field Worker / CSV Upload] -->|Unstructured Data| B(Offline-First PWA Cache)
    B -->|Syncs when Online| C{API Gateway / Vercel}
    C -->|REST Payload| D[Google Gemini NLP Engine]
    
    D -->|Contextual Reasoning| E(Energy + Control Analysis)
    E --> F[Decision Matrix]
    
    F -->|Maps to| G[IOGP Life-Saving Rules]
    F -->|Classifies| H[SIF vs Non-SIF]
    F -->|Extracts| I[Barrier Failures]
    
    G --> J((Prahari React Dashboard))
    H --> J
    I --> J
    
    J -->|Alerts| K[HSE Supervisor Intervention]
    J -->|Predicts| L[Geospatial Shift Radar]
```

### Technology Stack Advantages
| Component | Our Tech Stack | Why it's Better for Enterprise |
| :--- | :--- | :--- |
| **Frontend UI** | React 18 + Tailwind CSS | Highly responsive, modular, and maintainable compared to Vanilla JS. |
| **NLP Engine** | Google Gemini (LLM) | Zero-shot reasoning understands complex Hinglish/English nuance better than standard Logistic Regression. |
| **Mapping** | React-Leaflet | Dynamic, interactive geospatial clustering for predictive risk. |
| **Resilience** | PWA Service Workers | Crucial for offline remote field operations. |

---




## 🎯 Core Value Pillars
1. **Early Detection:** Identify SIF precursors *before* severe incidents occur.
2. **Better Focus:** Prioritize high-risk sites, activities, and hazards over routine observations.
3. **Life-Saving Rules:** Auto-map reports to IOGP LSRs for targeted intervention.
4. **Safer Workforce:** Reduce risk, prevent harm, and save lives.

## 📐 SIH Recommended Architecture Compliance

Prahari perfectly aligns with the SIH recommended architecture guidelines:
1. **Meter/Sensor/Data Layer:** Ingests unstructured UA/UC/Near-Miss reports from field personnel via CSV or manual entry.
2. **Forecasting/Optimization (NLP):** Uses Gemini AI to parse semantic meaning, flag SIF-potentials, and map to IOGP Life-Saving Rules.
3. **Control Recommendations:** Automatically surfaces immediate corrective actions (e.g., "Implement LOTO", "Establish Barricade").
4. **Dashboard/Alerts:** Provides a real-time risk density dashboard ranking sites/activities, not just volume.
5. **Observability:** Transparent pipeline (Input Health -> Processing Status -> Output Confidence) allowing human-in-the-loop review.


## 🎥 Demo Videos
* **Animated Concept Video:** [Watch on YouTube](https://youtu.be/S5ZvzT0t47o)
* **Technical Walkthrough:** [Watch on YouTube](https://youtu.be/Q1iHsdnQfbs)

## 🚀 Quick Start Guide

Run the full Prahari Enterprise platform locally in seconds.

### Prerequisites
* Node.js (v18+)
* Google Gemini API Key

### Installation

1. **Clone the Repository**
   \`\`\`bash
   git clone https://github.com/prasadsangale18/prahari.git
   cd prahari
   \`\`\`

2. **Install Dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Configure Environment**
   Create a \`.env\` file in the root directory:
   \`\`\`env
   VITE_GEMINI_API_KEY=your_actual_api_key_here
   \`\`\`

4. **Launch Development Server**
   \`\`\`bash
   npm run dev
   \`\`\`
   Navigate to \`http://localhost:5173\` to view the dashboard.

---

## 🤝 Contributing & Team

This platform is actively developed by **Team Code Geass (Team ID: COMP_5)** for the Smart India Hackathon. 

Please see our [\`CONTRIBUTING.md\`](CONTRIBUTING.md) for details on our code of conduct, and the process for submitting Pull Requests. Check out the `.github/ISSUE_TEMPLATE` folder to see our standard bug reporting structures.

<div align="center">
  <br/>
  <sub><b>Prahari</b> — Protecting lives through proactive intelligence.</sub>
</div>
