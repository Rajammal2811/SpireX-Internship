# Task 18 — KeyCraft Studio (Virtual Keyboard)

A tactile, mechanical-inspired interactive Virtual Keyboard built with **HTML5**, **CSS3**, and **vanilla JavaScript (ES6+)** featuring caret-aware text editing, hardware keyboard sync, synthesized click audio, and switchable studio themes.

## Features Implemented
- **Complete Keyboard Layout:**
  - Number row with shifted symbols (`` `~ 1! 2@ 3# 4$ 5% 6^ 7& 8* 9( 0) -_ =+ ``) and `Backspace`.
  - Full QWERTY alphabet rows (`A–Z`) with punctuation (`[ ] \ ; ' , . /`).
  - `Tab`, `Enter`, `Spacebar`, `Caps Lock` (with glowing LED indicator), Left & Right `Shift` (single-click one-shot shift; **double-click** to lock Shift ON/OFF).
  - Real working cursor navigation arrows (`←`, `→`) and deck `Clear` key.
- **Extended Symbols Tray:** Toggleable `Ω Symbols` drawer with 32 special characters (`€`, `£`, `¥`, `₹`, `°`, `©`, `®`, `™`, `±`, `×`, `÷`, `≤`, `≥`, `≠`, `≈`, `√`, `∞`, arrows, dashes, ellipsis, math/currency glyphs).
- **Caret-Aware Text Workspace:** Inserts/replaces at exact `selectionStart`/`selectionEnd` cursor position without losing focus.
- **Bidirectional Hardware Sync:** Pressing keys on a physical keyboard highlights the corresponding virtual keycap in real time.
- **Workspace Utilities:** UPPERCASE / lowercase conversion, Copy to clipboard, Export as `.txt`, Clear with undo restore, and live Character / Word / Line / Cursor (`Ln, Col`) statistics.
- **3 Switchable Themes & Audio:** `Obsidian` (dark matte + mint LED), `Ceramic` (light minimal), and `Retro` (vintage mechanical beige/coral), plus toggleable Web Audio API synthesized mechanical click sounds (zero audio asset files).
- **Persistence:** Text draft, selected theme, and audio preference persist in `localStorage` (`keycraft_studio_v1`).

## File Structure
```text
Task-18-Virtual-Keyboard/
├── index.html   # Studio header, editor workspace, symbols tray, deck
├── style.css    # Tactile keycap bevels, themes, LEDs, responsive deck
├── script.js    # Key layout, caret engine, audio synth, keyboard sync
└── README.md    # Project documentation
```

## How to Run
Open `index.html` directly in any modern browser. Works 100% offline.
