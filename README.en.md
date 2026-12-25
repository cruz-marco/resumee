# Interactive Digital Resume — Marco Antônio da Silva Cruz

> **Language / Idioma:** [Português](./README.md) · **English**

This repository hosts the source code for **Marco Antônio da Silva Cruz**'s interactive digital resume and professional portfolio. The project is designed to run **self-contained and offline** (directly in the browser, with no build steps or servers required), offering **bilingual support (Portuguese / English)** across both the **interactive full version** and the **3-page A4 print-optimized summary version**.

---

## 🎯 Project Goal

The primary goal of this resume is to translate a **hybrid technical profile** — bridging corporate infrastructure, software development, data science, robotic process automation (RPA), and agile project management — into a modern, verifiable, and easy-to-browse presentation for different audiences:

1. **Single Source of Truth per Language (`data.js` and `data-en.js`):** Centralize all career details, skills, projects, education, and certifications in structured files, preventing drift between versions and simplifying future updates.
2. **Contextual Bilingual Experience (PT / EN):** Instant switching between **Portuguese** and **English** directly from the top bar (or mobile menu), updating all copy, filters, labels, metadata, A4 preview, and **PDF printing/export** in the selected language — persisted in `localStorage` and controllable via query string (`?lang=en` / `?lang=pt`).
3. **Dual Reading Experience:**
   - **Full Version (Default):** Built for detailed on-screen exploration, featuring category filters (Skills, Projects, and Certifications), collapsible sections (accordion), official credential verification links, and a light/dark theme toggle.
   - **Summary Version (3 A4 pages):** Designed specifically for quick sharing with recruiters and PDF export/printing, prioritizing clarity, impact, and strategic conciseness without duplicating data.
4. **Transparency and Credibility:** Lists credential IDs and official verification links (FM2S, Google/Coursera, Escola DNC, Fortinet, Udemy/Geek University, and UNOPAR), while clearly distinguishing proficiency levels across skills.

---

## 🛠️ Technologies Used

The project is intentionally built with **Vanilla Web Technologies** (zero external frameworks or npm dependencies), ensuring lightweight performance, longevity, and full offline compatibility:

* **Semantic HTML5:** Accessible structure (`aria-label`, `aria-expanded`, `skip-link`, `<noscript>`) designed for screen readers and keyboard navigation.
* **Modern CSS3:**
  * CSS Custom Properties powering native **light and dark themes**.
  * Responsive layouts with **CSS Grid** and **Flexbox**.
  * Dedicated **`@media print`** rules and a named page (`@page cv-summary`) for clean **A4** PDF export on both the full and 3-page summary views.
* **JavaScript (ES6+):**
  * Classic ordered `<script>` loading (avoiding CORS issues when opening `index.html` via the `file://` protocol).
  * Lightweight internationalization module (`statics/i18n.js`) dispatching custom events (`cv:langchange`) for instant in-place re-rendering.
  * Theme and language persistence via `localStorage`, respecting OS preferences (`prefers-color-scheme`) and URL query parameters.
  * Active navigation state tracking via `IntersectionObserver`.
  * Contact copy utility using the `Clipboard API` with a safe fallback.
* **Inline SVGs:** Crisp, lightweight vector icons embedded directly with no external icon library dependencies.

---

## 📂 File Structure

```text
.
├── index.html                 # Main markup and ordered module loading
├── README.md                  # Documentation in Portuguese
├── README.en.md               # Documentation in English
├── fotos/
│   └── Marco-Profile.jpg      # Profile portrait displayed in the header
├── certificados/              # Local archive of diplomas and certificates (PDF/XML)
└── statics/
    ├── theme-init.js          # Immediate theme & language init (prevents visual flash)
    ├── data.js                # Portuguese data (RESUME_DATA / SUMMARY_CONFIG)
    ├── data-en.js             # English data (RESUME_DATA_EN / SUMMARY_CONFIG_EN)
    ├── i18n.js                # PT/EN UI dictionary and language helpers (CV_I18N)
    ├── style.css              # Main styles, light/dark themes, and full-view print CSS
    ├── app.js                 # Rendering, filters, accordions, language switcher, copy
    ├── summary.css            # A4 preview styles and @media print rules for summary view
    └── summary.js             # 3-page summary rendering and view toggling
```

---

## 🚀 How to Use & Print

### View in the browser
1. Download or clone this repository.
2. Open `index.html` directly in any modern browser (Google Chrome, Microsoft Edge, or Firefox).
3. Use the **PT | EN** toggle in the top bar to switch languages instantly.
4. Optional URL parameters:
   - `?lang=en` or `?lang=pt` to open directly in a specific language.
   - `?view=summary` or `?versao=resumida` to open directly in the 3-page summary view.
   - Both can be combined: `index.html?lang=en&view=summary`.

### Export to PDF (contextual by language and version)
1. In the top bar, select the language (**PT** or **EN**) and version (**Full** or **Summary (3 pgs.)**).
2. Click **PDF / Print** (or press `Ctrl + P` / `Cmd + P`).
3. The suggested PDF filename automatically matches your selection:
   - EN: `Marco_Antonio_da_Silva_Cruz_Resume_Full.pdf` / `..._Summary.pdf`
   - PT: `Marco_Antonio_da_Silva_Cruz_Curriculo_Completo.pdf` / `..._Resumido.pdf`
4. In the print dialog:
   - **Destination:** Save as PDF
   - **Paper size:** A4
   - **Options:** enable **Background graphics** and disable **Headers and footers**.

---

## ✏️ How to Update Information

* **`statics/data.js`**: Portuguese data (`RESUME_DATA` and `SUMMARY_CONFIG`).
* **`statics/data-en.js`**: English data (`RESUME_DATA_EN` and `SUMMARY_CONFIG_EN`).
* **`statics/i18n.js`**: Fixed UI labels, section headings, and summary template strings.

---

## 📄 License & Contact

* **Author:** Marco Antônio da Silva Cruz
* **Email:** [marco_cruz@hotmail.com.br](mailto:marco_cruz@hotmail.com.br)
* **LinkedIn:** [linkedin.com/in/cruz-marco-rj](https://www.linkedin.com/in/cruz-marco-rj)
* **GitHub:** [github.com/cruz-marco](https://github.com/cruz-marco)
