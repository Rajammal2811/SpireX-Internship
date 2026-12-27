# SpireX Foundation Internship — Frontend Portfolio (`SpireX-Internship`)

**Intern / GitHub:** [Rajammal2811](https://github.com/Rajammal2811)  
**Repository:** `https://github.com/Rajammal2811/SpireX-Internship`  
**Stack:** HTML5 · CSS3 · Vanilla JavaScript (ES6+) · `localStorage` · Open-Meteo Free API  

Each internship assignment lives in its own **independent, self-contained folder** with unique visual branding, dedicated stylesheets/scripts, zero cross-project dependencies, and its own documentation.

---

## Completed Projects in This Repository

| Task | Project | Brand Identity | Core Features | Link |
|---|---|---|---|---|
| **Task 15** | **Employee Management System** | *WorkPulse HR* (Slate-Indigo SaaS) | Full CRUD, employee profiles drawer, search/filter/sort, Table & Grid views, department & budget management, KPI dashboard & SVG charts, CSV export, validation, confirmation dialogs, `localStorage` | [Open Folder](./Task-15-Employee-Management-System/) |
| **Task 16** | **Travel Booking Website** | *Solara Voyages* (Warm Ivory / Teal Editorial) | 9 destinations with custom SVG posters, search & price/category filters, bundle packages, trip details & itinerary, add-ons & live pricing, **Demo Checkout** (no real payments), reservation manager, cancellation & wishlist, `localStorage` | [Open Folder](./Task-16-Travel-Booking-Website/) |
| **Task 17** | **Weather Dashboard** | *NimbusCast* (Adaptive Twilight Glass UI) | Free keyless **Open-Meteo** API, city autocomplete, geolocation, dynamic weather themes, humidity/wind/UV/pressure/visibility/sun cycle, 24-hour SVG curve + strip, 7-day expandable forecast, °C/°F toggle, favorites/recent, empty/loading/error/offline-preview states | [Open Folder](./Task-17-Weather-Dashboard/) |
| **Task 18** | **Virtual Keyboard** | *KeyCraft Studio* (Tactile Mechanical Deck) | Full QWERTY + numbers + shifted symbols, extended 32-symbol tray, Space/Backspace/Enter/Tab/Arrows, Caps Lock & Shift (one-shot + double-click lock) with LEDs, caret-aware input, physical keyboard sync, Web Audio synthesized clicks, 3 themes, Copy/Export `.txt`, `localStorage` | [Open Folder](./Task-18-Virtual-Keyboard/) |
| **Task 19** | **Colour Palette Generator** | *ChromaForge* (Clean Gallery Studio) | Random + 7 harmony modes, HEX & RGB copy, lock/unlock & reorder, 3–7 swatches, live color picker, Undo/Redo stack, WCAG contrast ratings, CVD simulation, 10-step shades inspector, Live UI Mockup preview, CSS/SCSS/Tailwind/JSON/SVG/PNG export, saved library in `localStorage` | [Open Folder](./Task-19-Colour-Palette-Generator/) |

---

## Pending / Missing Tasks & Conflicts

Full audit details are preserved in [`TASK-MAPPING-REPORT.md`](./TASK-MAPPING-REPORT.md).

- **Tasks 1–9 (Previously Completed):** Not located inside `c:\Users\USER\task` when inspected. Copy those folders into this repository if you want all tasks unified before pushing.
- **Tasks 10–14 (Missing Requirements):** No assignment files or messages were present in the workspace, so no guessed or placeholder folders were created. Share exact names and requirements to build them cleanly.
- **Task 16 Conflict:** An earlier assignment message also listed **Restaurant Management System** for Task 16. The confirmed **Travel Booking Website** is built; the conflict is documented in `TASK-MAPPING-REPORT.md` pending confirmation before creating an additional folder.
- **Weather App Comparison:** Compared against **Task 17 Weather Dashboard** in `TASK-MAPPING-REPORT.md`. No duplicate folder was created.

---

## Repository Structure

```text
SpireX-Internship/
├── Task-15-Employee-Management-System/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── README.md
├── Task-16-Travel-Booking-Website/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── README.md
├── Task-17-Weather-Dashboard/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── README.md
├── Task-18-Virtual-Keyboard/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── README.md
├── Task-19-Colour-Palette-Generator/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── README.md
├── .gitignore
├── README.md
├── TASK-MAPPING-REPORT.md
└── GITHUB-UPLOAD-PLAN.md
```

---

## How to Run Any Project

No build step, Node.js, or package installation is required:

1. **Direct launch:** Double-click `index.html` inside any task folder to open it in Chrome, Edge, or Firefox.
2. **Local server (optional):** Run from `SpireX-Internship/`:
   ```powershell
   python -m http.server 8765
   ```
   Then open `http://localhost:8765/Task-15-Employee-Management-System/` (or any other folder).

*Note:* Task 17 requires an internet connection for live Open-Meteo API forecasts (and also offers an explicitly labeled Offline Sample Preview if offline). Tasks 15, 16, 18, and 19 work 100% offline.

---

## GitHub Upload

See [`GITHUB-UPLOAD-PLAN.md`](./GITHUB-UPLOAD-PLAN.md) for exact `git init`, `commit`, `remote add`, `push`, and GitHub Pages commands.
