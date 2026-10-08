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
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://github.com/PrasadSangale18/prahari/blob/main/LICENSE)
  [![Contributing](https://img.shields.io/badge/Contributing-Guide-blue.svg?style=for-the-badge)](https://github.com/PrasadSangale18/prahari/blob/main/CONTRIBUTING.md)
</div>

<br/>

### 🔴 **[Live Enterprise Prototype Available Here: aiprahari.vercel.app](https://aiprahari.vercel.app/)**

<hr/>

> [!IMPORTANT]
> **SIH 2026 PROTOTYPE NOTICE**: This repository contains the Frontend React application and Edge AI integration prototype. It utilizes synthetic demo state and live API calls to Google Gemini for NLP analysis. It is designed to demonstrate the UI/UX, AI reasoning logic, and geospatial mapping capabilities for the hackathon presentation. No backend database (like PostgreSQL) is used in this edge-deployable prototype.

---

## 1. 🚨 Executive Summary & Problem Framing

Large HSSE reporting systems contain substantial volumes of free-text Unsafe Act, Unsafe Condition, and Near-Miss narratives. Manual review creates a massive visibility gap: a report recorded as "Low" severity (like a slipped wrench) may actually describe a situation with the potential to cause a fatality (like a slipped wrench *from a 10m scaffold without drop netting*).

Global research proves that **low-severity incidents do not share the same root causes as fatalities**.

**PRAHARI** bridges this gap. It focuses on the combination of:
> **High-energy exposure + failed, absent, or ineffective direct control**

By leveraging zero-shot semantic reasoning, PRAHARI identifies the ~20-25% of reports that contain genuine fatal potential, allowing HSE teams to intervene before a catastrophe occurs.

---

## 2. 🧠 Core Architectural Principles

Unlike traditional ML approaches that rely on rigid keyword matching, Prahari is designed as a modern edge-based intelligence layer:

1. **LLM Extracts Facts, Not Decisions**: The Gemini API extracts structured evidence (Confidence Scores, IOGP Rules, Barrier Failures). It never autonomously executes penalties.
2. **Serverless Edge-Ready State**: By managing data through React Context and Local State, the platform bypasses the need for heavy backend infrastructure, ensuring rapid deployment in remote fields.
3. **Adaptive UI / UX**: Fully responsive Light/Dark modes dynamically swap Esri map tile URLs and HTML5 Canvas `mix-blend-mode` rendering for optimal visibility in any environment.
4. **Human-in-the-Loop SWA**: AI shouldn't operate in a vacuum. Prahari features a **Stop Work Authority (SWA)** workflow where HSE engineers verify the AI's flag before triggering a global React-Toastify alert.

---

## 3. 🖥️ The 4 Dedicated Dashboard Screens

Our platform is structured into four distinct, highly specialized operational views:

| View | Purpose & Features |
|---|---|
| **1. Executive Cockpit** | The primary dashboard. Shows enterprise KPIs, SIF vs non-SIF ratio, and a priority alerts queue for immediate HSE triage. |
| **2. AI Analyzer (Live NLP)** | The inspection studio. Paste a complex incident report, run the Gemini Classifier, and watch it extract Confidence Scores, IOGP Rules, and Barrier Failures in real-time. |
| **3. Sites (Geospatial Radar)** | The physical mapping layer. Contains both a React-Leaflet Regional Map and an interactive 2D Thermal Blueprint to visualize risk concentration across the facility. |
| **4. Analytics & Reports** | The statistical breakdown. Recharts-powered Radar and Pie charts displaying Barrier Failure dynamics, alongside a sticky-header data table of all processed reports. |

---

## 4. ⚙️ AI / Application Logic Pipeline

Prahari operates entirely client-side, communicating directly with LLM inference endpoints. Here is the deterministic processing pipeline:

| # | Pipeline Stage | Algorithm / Method Used |
|---|---|---|
| 1 | **Data Ingestion** | `React Context API` manages mocked historical reports alongside live user inputs. |
| 2 | **Prompt Engineering Bounds** | Strict `JSON-schema` prompts force the Gemini API to return only structured data mapped to the 10 IOGP Life-Saving Rules, preventing hallucination. |
| 3 | **Confidence Scoring** | The LLM derives a confidence percentage based on the clarity of the energy exposure and the explicitness of the barrier failure. |
| 4 | **Thermal Map Rendering** | `HTML5 Canvas` uses programmatic X/Y coordinate mapping to dynamically cluster SIF incidents over physical facility zones (e.g., Flare Stack, Tank Farm). |
| 5 | **Human Feedback Loop** | The SWA (Stop Work Authority) button triggers a `React-Toastify` global event, simulating the lockdown of a dangerous zone. |

---

## 5. 🏗️ System Architecture 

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

<div align="center">
  <br/>
  <sub><b>PRAHARI</b> — Protecting lives through proactive intelligence.</sub>
</div>
