<div align="center">
  <img src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/shield-alert.svg" width="80" alt="Prahari Logo">
  
  # 🛡️ PRAHARI: Enterprise Safety Intelligence
  
  **AI-Powered SIF Precursor Detection & Next-Shift Risk Radar**  
  *Built for Oil India Limited — Smart India Hackathon (PS-165)*

  [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
  [![Gemini](https://img.shields.io/badge/Gemini_AI-1A73E8?style=for-the-badge&logo=google&logoColor=white)](https://deepmind.google/technologies/gemini/)
  [![PWA](https://img.shields.io/badge/PWA_Ready-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)](https://web.dev/progressive-web-apps/)
</div>

<hr/>

## 🚨 The Problem (SIH-26165)
Currently, HSE reports (Unsafe Acts, Near Misses) are triaged manually after long intervals. Leading operators know that low-severity incidents do not share the same causes as fatalities. **Prahari** bridges this gap by proactively identifying the 20-25% of safety reports that carry genuine fatal potential.

## ✨ Why Prahari is the Ultimate Solution (Features)

Unlike standard monitoring dashboards, Prahari acts as an active **intelligence and forecasting engine**:

- 🧠 **Zero-Latency AI Classification:** Leverages advanced NLP (Gemini) to parse Hinglish/English field reports and instantly classify them as SIF-Potential or Non-SIF.
- 📡 **Predictive Shift Radar:** A geospatial heatmap that predicts high-risk zones for the *next* operational shift based on historical clustering.
- 📶 **Offline-First PWA:** Full Service Worker integration allows field personnel in remote oil rigs to log reports without internet connectivity.
- 🗃️ **Intelligent Bulk Import:** Process thousands of historical CSV records in seconds with real-time AI mapping.
- 🛑 **Critical Control Interlocks:** Enforces mandatory supervisor checklists before high-risk permits are released.

## 🏗️ System Architecture

Prahari uses a modern, lightweight, and incredibly fast stack designed for enterprise scaling:
* **Frontend:** React 18, TypeScript, Tailwind CSS, Vite
* **State Management:** React Context API + LocalStorage Persistence
* **AI Engine:** Google Gemini NLP Architecture
* **Mapping:** Leaflet/React-Leaflet Geospatial Integration
* **Deployment:** Vercel Serverless Architecture

## 🚀 Getting Started

Follow these steps to run Prahari locally on your machine.

### 1. Clone the Repository
\`\`\`bash
git clone https://github.com/YourUsername/prahari.git
cd prahari
\`\`\`

### 2. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 3. Environment Variables
Create a \`.env\` file in the root directory and add your AI credentials:
\`\`\`env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
\`\`\`

### 4. Start the Development Server
\`\`\`bash
npm run dev
\`\`\`
Navigate to \`http://localhost:5173\` in your browser to view the application.

## 📱 Screenshots
*(Add screenshots of your Dashboard, AI Analyzer, and Shift Radar here!)*

## 🤝 The Team (Comlab)
* Add your team members here!

---
<div align="center">
  <sub>Built with ❤️ for Smart India Hackathon</sub>
</div>
