# גליה קייטרינג — מחולל הצעות מחיר

A mobile-first web app for generating catering quotes. Fill in the form, preview the document, and download a formatted A4 PDF — with full Hebrew and RTL support.

## Features

- Hebrew RTL layout throughout the form and generated PDF
- Input sections: client details, event details, menu (starters, mains, sides, salads, drinks, extras), and pricing
- Two pricing modes: global total or per-person calculation (guests × price + drinks + delivery)
- Live scaled preview of the PDF document below the form
- One-click A4 PDF download
- Company details (name, registration number, bank details, contact) are pre-filled and editable

## Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS v4** + **DaisyUI v5** (via `@tailwindcss/vite`)
- **html2canvas-pro** — captures the preview element with correct Hebrew/RTL rendering
- **jsPDF** — converts the canvas capture to an A4 PDF with multi-page support
- **Rubik** (Google Fonts) — Hebrew-compatible font used across the UI and PDF

## Getting Started

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in a browser (or on mobile via your local network IP).

## Logo

Place the business logo at `public/galia.png`. It will appear at the top of the generated PDF. If the file is missing it is silently hidden.

## How PDF Generation Works

A full-size (794px wide) copy of the quote document is rendered off-screen at all times. When the user clicks "הורד כ-PDF", `html2canvas-pro` captures that hidden element (with `dir="rtl"` set as an HTML attribute, which is required for correct RTL rendering in canvas) and `jsPDF` embeds the result as a PNG image in an A4 PDF. Multi-page documents are handled automatically.

## Package Registry

This project uses the **npm registry only** (`https://registry.npmjs.org`). Do not add or switch to any other registry.

## Build

```bash
npm run build
```

Output is in `dist/`.
