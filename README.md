# 📄 md2pdf.js

[![npm version](https://img.shields.io/badge/node-%3E%3D%2014.0.0-blue.svg)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Mermaid Support](https://img.shields.io/badge/Mermaid-Supported-brightgreen.svg)](https://mermaid.js.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-orange.svg)](http://makeapullrequest.com)

A zero-config, highly-customizable CLI tool that compiles Markdown documents into publication-ready, professional PDFs with automatic **Mermaid diagram rendering**, custom headers, footers, page numbers, and beautiful preset typography.

---

## 📸 Preview

Below is an example of a PDF document generated with `md2pdf.js` featuring clean typography, structured tables, custom header/footer layout, and an integrated flowchart.

![PDF Document Preview](preview.jpg)

---

## 🚀 Key Features

*   **⚡ Automatic Mermaid Rendering**: Scans your Markdown for ` ```mermaid ` or ` :::mermaid ` code blocks, renders them as vector SVGs, and automatically embeds them in your document.
*   **🎨 Professional Presets**: Built-in CSS variables, modern Sans-serif typography, clean table styling, side-colored blockquotes/callout boxes, and beautifully formatted task lists.
*   **📐 Custom Header & Footer Support**: Add dynamic headers and footers (such as titles, confidentiality notices, and automatic page numbers) with flexible, simple CLI arguments.
*   **🛠️ Front-Matter Style Overrides**: Support for inline YAML front-matter configurations. If you define document styles or margins in YAML, the compiler respects them instead of overriding.
*   **📦 Zero Installation Required**: Designed as a node executable, utilizing `npx` to dynamically invoke Puppeteer and Mermaid rendering, saving local disk space and keeping setups clean.

---

## 🛠️ Installation & Setup

### Prerequisites

*   [Node.js](https://nodejs.org/) (Version 14.0.0 or higher)
*   An internet connection (on first run to pull rendering binaries via `npx` automatically)

### Local Repository Setup

Clone the repository and install the binary globally:

```bash
git clone https://github.com/AmritaGPT/MYTOOL.git
cd MYTOOL
npm link
```

---

## 📖 Usage Guide

Run `md2pdf` directly from your command line:

```bash
md2pdf -i input.md -o output.pdf [options]
```

Or, run it using `node` directly from the project folder:

```bash
node md2pdf.js -i input.md -o output.pdf [options]
```

### Options & Flags

| Flag | Argument | Description | Default |
| :--- | :--- | :--- | :--- |
| `-i`, `--input` | `<path>` | **[Required]** Path to the input markdown file | N/A |
| `-o`, `--output` | `<path>` | **[Required]** Path to save the compiled PDF | N/A |
| `--title` | `<string>` | Document title shown in the page header | Capitalized file name |
| `--confidential` | `<string>` | Label shown on the right-hand header (e.g. "CONFIDENTIAL", "DRAFT") | *None* |
| `--footer-left` | `<string>` | Custom text to place on the left side of the footer | "Document Report" |
| `--theme-color` | `<hex>` | Theme accent color for headers, borders, and callouts | `#1A365D` (Navy) |
| `--no-header` | *None* | Completely disable the header on all pages | `false` |
| `--no-footer` | *None* | Completely disable the footer on all pages | `false` |

### Examples

**Standard Business Report Compilation:**
```bash
node md2pdf.js -i quarterly_report.md -o quarterly_report.pdf --title "Q3 Financial Report" --confidential "INTERNAL USE ONLY" --theme-color "#2B6CB0"
```

**Clean, Minimal Document (No Header/Footer):**
```bash
node md2pdf.js -i draft_spec.md -o draft_spec.pdf --no-header --no-footer
```

---

## 🔧 Under the Hood & Front-Matter Customization

If you want absolute control over paper format, margins, and custom styles, you can inject YAML front-matter directly at the beginning of your Markdown file. When a YAML front-matter block (`---`) is detected, `md2pdf.js` skips its own styling injection to give you full control.

### Front-Matter Example:

```markdown
---
pdf_options:
  format: Letter
  margin:
    top: 20mm
    bottom: 20mm
    left: 20mm
    right: 20mm
  printBackground: true
css: |
  body {
    font-family: 'Georgia', serif;
    font-size: 11pt;
    color: #111111;
  }
---

# My Custom Styled Document
Your content goes here...
```

---

## 🤝 Contributing

Contributions make the open-source community an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See [LICENSE](LICENSE) for more details.
