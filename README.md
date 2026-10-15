<div align="center">
  <img src="public/prahari-logo.svg" width="100" alt="Prahari Logo" style="filter: drop-shadow(0px 4px 12px rgba(249,115,22,0.6));">
  
  # 🛡️ PRAHARI: Enterprise Safety Intelligence Platform
  
  **AI/NLP Engine to Detect Serious Injury & Fatality (SIF) Precursors in OIL's HSSE Reports**  
  *Smart India Hackathon 2026 · Problem Statement **26165** · **Oil India Limited***

  [![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Gemini AI](https://img.shields.io/badge/Google_Gemini-1A73E8?style=for-the-badge&logo=google&logoColor=white)](https://deepmind.google/technologies/gemini/)
  [![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![Vite](https://img.shields.io/badge/Vite-5.1+-646CFF.svg)](https://vitejs.dev/)
  <br/>
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)
  [![Contributing](https://img.shields.io/badge/Contributing-Guide-blue.svg?style=for-the-badge)](CONTRIBUTING.md)
</div>

<br/>

### 🔴 **[Live Enterprise Prototype Available Here: aiprahari.vercel.app](https://aiprahari.vercel.app/)**

<hr/>

> [!IMPORTANT]
> **SIH 2026 ENTERPRISE ARCHITECTURE**: PRAHARI integrates an edge-ready architecture featuring a persistent client-side database (Dexie IndexedDB `PrahariSafetyDB`) with automatic fallback to serverless endpoints (`/api/reports`), live multimodal AI reasoning powered by Google Gemini, full Role-Based Access Control (RBAC), and an AI Toolbox Talk generator with bilingual speech synthesis. All reports persist permanently across sessions and browser refreshes.

---

## 1. 🚨 Problem Framing: The Fatality Causality Disconnect

Large HSSE reporting systems contain substantial volumes of free-text Unsafe Act, Unsafe Condition, and Near-Miss narratives. Manual review creates a massive visibility gap: a report recorded as "Low" severity (like a slipped wrench) may actually describe a situation with the potential to cause a fatality (like a slipped wrench *from a 10m scaffold without drop netting*).

Global research proves that **low-severity incidents do not share the same root causes as fatalities**.

## 2. 💡 The Solution

**PRAHARI** bridges this gap. It focuses on the combination of:
> **High-energy exposure + failed, absent, or ineffective direct control**

By leveraging zero-shot semantic reasoning, PRAHARI identifies the ~20-25% of reports that contain genuine fatal potential, allowing HSE teams to intervene before a catastrophe occurs.

---

## 3. 🧠 Core Architectural Principles & Key Features

Unlike traditional ML approaches that rely on rigid keyword matching, Prahari is designed as a modern edge-based intelligence layer:

1. **LLM Extracts Facts, Not Decisions**: The Gemini API extracts structured evidence (Confidence Scores, IOGP Rules, Barrier Failures). It never autonomously executes penalties.
2. **Serverless Edge-Ready State**: By managing data through React Context and Local State, the platform bypasses the need for heavy backend infrastructure, ensuring rapid deployment in remote fields.
3. **Adaptive UI / UX**: Fully responsive Light/Dark modes dynamically swap Esri map tile URLs and HTML5 Canvas `mix-blend-mode` rendering for optimal visibility in any environment.
4. **Human-in-the-Loop SWA**: AI shouldn't operate in a vacuum. Prahari features a **Stop Work Authority (SWA)** workflow where HSE engineers verify the AI's flag before triggering a global React-Toastify alert.

---

## 4. 🖥️ The 4 Dedicated Dashboard Screens

Our platform is structured into four distinct, highly specialized operational views:

| View | Purpose & Features |
|---|---|
| **1. Executive Cockpit** | The primary dashboard. Shows enterprise KPIs, SIF vs non-SIF ratio, and a priority alerts queue for immediate HSE triage. |
| **2. AI Analyzer (Live NLP)** | The inspection studio. Paste a complex incident report, run the Gemini Classifier, and watch it extract Confidence Scores, IOGP Rules, and Barrier Failures in real-time. |
| **3. Sites (Geospatial Radar)** | The physical mapping layer. Contains both a React-Leaflet Regional Map and an interactive 2D Thermal Blueprint to visualize risk concentration across the facility. |
| **4. Analytics & Reports** | The statistical breakdown. Recharts-powered Radar and Pie charts displaying Barrier Failure dynamics, alongside a sticky-header data table of all processed reports. |

---

## 5. ⚙️ AI / Application Logic Pipeline

Prahari operates entirely client-side, communicating directly with LLM inference endpoints. Here is the deterministic processing pipeline:

| # | Pipeline Stage | Algorithm / Method Used |
|---|---|---|
| 1 | **Data Ingestion** | `React Context API` manages mocked historical reports alongside live user inputs. |
| 2 | **Prompt Engineering Bounds** | Strict `JSON-schema` prompts force the Gemini API to return only structured data mapped to the 10 IOGP Life-Saving Rules, preventing hallucination. |
| 3 | **Confidence Scoring** | The LLM derives a confidence percentage based on the clarity of the energy exposure and the explicitness of the barrier failure. |
| 4 | **Thermal Map Rendering** | `HTML5 Canvas` uses programmatic X/Y coordinate mapping to dynamically cluster SIF incidents over physical facility zones (e.g., Flare Stack, Tank Farm). |
| 5 | **Human Feedback Loop** | The SWA (Stop Work Authority) button triggers a `React-Toastify` global event, simulating the lockdown of a dangerous zone. |

---

## 6. 🏗️ System Architecture 

```mermaid
graph TD
    subgraph EdgeClient [1. Edge Client]
        A[Safety Worker / Web UI] -->|Unstructured Text| B[React 18 / Vite Application]
        B --> C[Local Context State Store]
    end
    
    subgraph AILayer [2. Intelligence Layer]
        B -->|API Request| D{Google Gemini NLP API}
        D -->|Strict Prompt Engineering| E[JSON Structured Output]
        E --> F[SIF Classification & Score]
        E --> G[IOGP Life-Saving Rule Tagger]
        E --> H[Barrier Failure Extraction]
    end
    
    subgraph DashboardVis [3. Dashboard Visualization]
        F --> I[Cockpit KPIs]
        G --> J[Radar Analytics]
        H --> K[2D Thermal Blueprint Map]
    end
    
    subgraph HSE [4. HSE Verification]
        I --> L[Human-in-the-Loop Review]
        L --> M[Trigger SWA Notification]
    end
```

---

## 7. 🛠️ Technology Stack

Prahari uses a modern, lightweight, edge-deployable stack:
*   **Frontend Framework**: React 18 + Vite
*   **Language**: TypeScript
*   **Styling**: Tailwind CSS
*   **AI/NLP Inference**: Google Gemini API (Direct Serverless Call)
*   **Data Visualization**: Recharts, React-Leaflet, HTML5 Canvas
*   **State Management**: React Context API (Local)

---

## 8. 📁 Actual Project Structure

```text
prahari/
├── public/                 # Static assets and custom SVG logos
├── src/
│   ├── assets/             # Internal images/icons
│   ├── components/         # Reusable UI components (Sidebar, Modals, Heatmaps)
│   ├── config/             # Environment and API configurations
│   ├── context/            # Global React Context providers (State Management)
│   ├── data/               # Mock historical reports and synthetic demo data
│   ├── pages/              # Main route views (Dashboard, Analyzer, Sites)
│   ├── services/           # API integration (Gemini NLP Engine)
│   ├── types/              # TypeScript interfaces and type definitions
│   └── utils/              # Helper functions
├── .env                    # Environment variables (ignored in Git)
├── CONTRIBUTING.md         # Guidelines for community contributors
├── LICENSE                 # MIT License
├── README.md               # Project documentation
├── package.json            # Node.js dependencies
└── vite.config.ts          # Vite build configuration
```

---

## 9. 🚀 Installation & Local Development

Follow these steps to run the Prahari prototype locally.

### Prerequisites
*   Node.js (v18 or higher recommended)
*   A Google Gemini API Key

### Steps
1.  **Clone the repository**:
    ```bash
    git clone https://github.com/PrasadSangale18/prahari.git
    cd prahari
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Configure Environment Variables**:
    Create a `.env` file in the root directory and add your Gemini API key:
    ```env
    VITE_GEMINI_API_KEY=your_actual_api_key_here
    ```
4.  **Start the development server**:
    ```bash
    npm run dev
    ```
5.  Open your browser to `http://localhost:5173`.

---

## 10. 🔮 Implementation Status & Enterprise Roadmap

**Implemented Core Capabilities (Production Live):**
*   [x] **Persistent Database Layer**: Client-side IndexedDB (`Dexie.js`) + local storage cache + Vercel serverless persistence (`/api/reports`) guaranteeing reports survive browser reloads and offline sessions.
*   [x] **Role-Based Access Control (RBAC)**: Distinct permissions and views for Executive / Chief HSE, Site Safety Engineers, and Field Crew.
*   [x] **Multimodal AI Hazard Inspection**: Live photo upload and camera capture analyzed via Google Gemini Vision models for visual barrier defect detection.
*   [x] **Automated Bulk CSV Ingestion**: High-throughput parser with chunked classification and real-time visual progress tracking.
*   [x] **AI Morning Toolbox Talk Generator**: Precursor-informed morning safety speech synthesis in English & Hindi with Speech Synthesis (TTS), sentence-level karaoke tracking, QR attendance verification, and 15-member crew sign-off.
*   [x] **Geospatial Shift Radar & Thermal Blueprint**: Interactive map of Oil India assets (Duliajan, Digboi, Moran, Naharkatiya) with 2D facility heatmap.

**Enterprise Scaling Roadmap:**
*   [ ] Integration with Oil India's enterprise SAP PM / Maximo ERP for automated maintenance work-order generation upon critical barrier failure.
*   [ ] SCADA & intrinsically safe IoT sensor telemetry streams (e.g. fixed LEL gas sensors, flare stack optical cameras).
*   [ ] Offline LoRaWAN field gateway synchronization for exploration rigs operating in zero-cellular zones.
*   [ ] Fine-tuned domain LLM (OIL-Llama / Falcon) hosted on sovereign on-premise PSU infrastructure.

---

## 11. 🤝 Contributing & License

We welcome contributions for SIH 2026! 

*   **Contributing:** Please read our [Contributing Guide](CONTRIBUTING.md) to learn about our development workflow, PR process, and code of conduct.
*   **License:** This project is licensed under the [MIT License](LICENSE).

<br/>
<div align="center">
  <sub><b>PRAHARI</b> — Protecting lives through proactive intelligence. Designed by Team Code Geass.</sub>
</div>
