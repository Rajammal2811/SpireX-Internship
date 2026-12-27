# Task 19 — ChromaForge (Colour Palette Generator)

A clean, studio-grade Colour Palette Generator built with **HTML5**, **CSS3**, and **vanilla JavaScript (ES6+)** with colour harmony algorithms, WCAG contrast checks, colourblindness simulation, live UI mockup preview, and multi-format export.

## Features Implemented
- **Palette Generation & Harmonies:** Generate palettes via button or `Spacebar` shortcut across 8 modes: `Random`, `Analogous`, `Monochromatic`, `Complementary`, `Triadic`, `Split-Complementary`, `Pastel`, and `Vibrant`.
- **HEX, RGB & Auto-Naming:** Click any HEX or RGB code to copy instantly to clipboard with toast feedback, alongside human-readable approximate colour names.
- **Lock / Unlock & Reorder:** Lock favourite swatches so regeneration only replaces unlocked colours. Reorder left/right, add or remove swatches (3 to 7 colours), or fine-tune any colour with the built-in colour picker.
- **Undo / Redo History:** Step backward/forward through up to 25 generated palettes (`Ctrl+Z` / `Ctrl+Y`).
- **Accessibility & Contrast:** Auto-selects optimal dark/light text on every swatch, displays WCAG contrast ratio badge (`AA Large` / `AA` / `AAA`), and includes **Color Vision Deficiency simulation** (`Protanopia`, `Deuteranopia`, `Tritanopia`, `Grayscale`) via SVG color matrices.
- **Shades & Tints Inspector:** View a 10-step lightness scale for any swatch; click any shade to apply and copy.
- **Live UI Preview:** Preview your palette live across a mini SaaS navbar, hero section, buttons, badge cards, pricing highlight, and bar chart.
- **Multi-Format Export:** Copy or download palettes as **CSS Variables**, **SCSS**, **Tailwind Config**, **JSON**, **SVG Swatch Card**, or client-side **PNG** image (`<canvas>`).
- **Saved Library:** Name, save, search, reload, and delete favourite palettes persisted in `localStorage` (`chromaforge_v1`).

## File Structure
```text
Task-19-Colour-Palette-Generator/
├── index.html   # Studio chrome, CVD filters, palette canvas, modals
├── style.css    # Clean neutral gallery styling & responsive stack
├── script.js    # Color math, harmony engine, WCAG, canvas PNG export
└── README.md    # Project documentation
```

## How to Run
Open `index.html` directly in any modern browser. Works 100% offline.
