# Contributing to PRAHARI

First off, thank you for considering contributing to **Prahari**! 

This project is an **AI-powered SIF precursor detection and safety intelligence platform** actively developed by **Team Code Geass** for the **Smart India Hackathon 2026 (Problem Statement 26165 for Oil India Limited)**.

We welcome contributions from SIH judges, OIL safety reviewers, AI/ML engineers, and open-source developers.

---

## 🚀 How to Contribute (Development Workflow)

### 1. Fork and Clone
1. **Fork** the repository on GitHub.
2. **Clone** your fork locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/prahari.git
   cd prahari
   ```

### 2. Installation
Ensure you have Node.js (v18+) installed.
```bash
npm install
```
Create a `.env` file in the root and add your Gemini API Key:
```env
VITE_GEMINI_API_KEY=your_key_here
```

### 3. Branch Naming
Create a dedicated branch for your work. Use the following prefixes:
* `feature/` - for new UI components or AI logic (e.g., `feature/heatmap-upgrade`)
* `fix/` - for bug fixes (e.g., `fix/sidebar-routing`)
* `docs/` - for documentation updates
* `chore/` - for maintenance tasks

### 4. Code Style & Conventions
* **TypeScript:** We use strict TypeScript. Ensure all new components have properly defined `interface` or `type` definitions.
* **Styling:** We use Tailwind CSS. Avoid writing custom CSS in stylesheets unless absolutely necessary.
* **State Management:** For global state, use the existing React Context API (`src/context/`). Do not introduce Redux without discussion.

### 5. Commit Conventions
We follow conventional commits. Please format your commit messages as follows:
* `feat: added radar chart to analytics`
* `fix: resolved crashing issue on bulk upload`
* `docs: updated installation instructions`

### 6. Testing Expectations
* Test your changes locally by running `npm run dev`.
* Ensure that the Live NLP Analyzer (`src/pages/Analyzer.tsx`) still successfully calls the Gemini API without errors before submitting.
* Ensure both Light and Dark mode UI elements render correctly.

### 7. Documentation Expectations
* If you add a new feature, update the `README.md` to reflect the changes.
* Document any new environment variables required.

### 8. Pull Request Process
1. Push your branch to your fork (`git push origin feature/your-feature`).
2. Open a Pull Request against the `main` branch of the upstream repository.
3. Include screenshots of UI changes in your PR description.
4. A maintainer will review your code.

---

## 🐛 Issue Reporting

If you find a bug or have a feature request:
1. Check the existing issues to ensure it hasn't already been reported.
2. Open a new issue with a clear title.
3. Include steps to reproduce, expected behavior, and screenshots (if applicable).

---

## 🔒 Security & Privacy Considerations

* **NEVER commit your `.env` file or expose your `VITE_GEMINI_API_KEY`.**
* If you discover a security vulnerability, do not open a public issue. Please email the core team directly.
* Ensure that any mock data added to `src/data/` does not contain real personally identifiable information (PII) from Oil India Limited or any other organization.
