# SpireX Foundation Internship — Frontend Portfolio (`SpireX-Internship`)

**Intern / GitHub:** [Rajammal2811](https://github.com/Rajammal2811)  
**Repository:** `https://github.com/Rajammal2811/SpireX-Internship`  
**Live Hub:** `https://rajammal2811.github.io/SpireX-Internship/`  
**Stack:** HTML5 · CSS3 · Vanilla JavaScript (ES6+) · `localStorage` · Open-Meteo Free API  

Each internship assignment lives in its own **independent, self-contained folder** with unique visual branding, dedicated stylesheets/scripts, zero cross-project dependencies, and its own documentation.

---

## Completed Projects in This Repository (Tasks 10–19)

| Task | Project | Brand Identity | Core Features | Link |
|---|---|---|---|---|
| **Task 10** | **Weather App** | *AeroSky* (Crisp Daylight Sky UI) | City search, current temp & conditions, humidity/wind/pressure/UV, 24-hour & 7-day forecast, °C/°F toggle, Open-Meteo API, loading/error/offline-sample states, `localStorage` | [Open Folder](./Task-10-Weather-App/) |
| **Task 11** | **Shopping Cart Website** | *Verve Market* (Editorial Stone & Emerald) | 12 products with bespoke SVG studio graphics, search & category/sort filters, variant quick-view, slide-over cart (+/−/remove/free shipping bar), promo codes, wishlist, demo checkout & order history, `localStorage` | [Open Folder](./Task-11-Shopping-Cart-Website/) |
| **Task 12** | **Hospital Appointment Booking** | *CarePulse Medical* (Clinical Teal & Navy) | Hospital landing page, 8 sample doctor profiles across 6 specialties, search & filters, conflict-aware date & time slot picker, validated demo form, confirmation ticket & history/cancel, `localStorage` | [Open Folder](./Task-12-Hospital-Appointment-Booking/) |
| **Task 13** | **College Management System** | *AcademiaCore* (Academic Crimson & Ivory) | Student dashboard with KPI cards & SVG charts, student CRUD & profiles, daily attendance tracker, marks & GPA calculator, courses & weekly timetable, `localStorage` | [Open Folder](./Task-13-College-Management-System/) |
| **Task 14** | **Student Internship Portal** | *LaunchPad Interns* (Electric Violet Hub) | 8 internships with search/mode/stipend/category filters, details modal, validated application form & status tracker, editable student profile, saved bookmarks, admin review dashboard, `localStorage` | [Open Folder](./Task-14-Student-Internship-Portal/) |
| **Task 15** | **Employee Management System** | *WorkPulse HR* (Slate-Indigo SaaS) | Full CRUD, employee profiles drawer, search/filter/sort, Table & Grid views, department & budget management, KPI dashboard & SVG charts, CSV export, validation, confirmation dialogs, `localStorage` | [Open Folder](./Task-15-Employee-Management-System/) |
| **Task 16** | **Travel Booking Website** | *Solara Voyages* (Warm Ivory / Teal Editorial) | 9 destinations with custom SVG posters, search & price/category filters, bundle packages, trip details & itinerary, add-ons & live pricing, **Demo Checkout** (no real payments), reservation manager, cancellation & wishlist, `localStorage` | [Open Folder](./Task-16-Travel-Booking-Website/) |
| **Task 17** | **Weather Dashboard** | *NimbusCast* (Adaptive Twilight Glass UI) | Free keyless **Open-Meteo** API, city autocomplete, geolocation, dynamic weather themes, humidity/wind/UV/pressure/visibility/sun cycle, 24-hour SVG curve + strip, 7-day expandable forecast, °C/°F toggle, favorites/recent, empty/loading/error/offline-preview states | [Open Folder](./Task-17-Weather-Dashboard/) |
| **Task 18** | **Virtual Keyboard** | *KeyCraft Studio* (Tactile Mechanical Deck) | Full QWERTY + numbers + shifted symbols, extended 32-symbol tray, Space/Backspace/Enter/Tab/Arrows, Caps Lock & Shift (one-shot + double-click lock) with LEDs, caret-aware input, physical keyboard sync, Web Audio synthesized clicks, 3 themes, Copy/Export `.txt`, `localStorage` | [Open Folder](./Task-18-Virtual-Keyboard/) |
| **Task 19** | **Colour Palette Generator** | *ChromaForge* (Clean Gallery Studio) | Random + 7 harmony modes, HEX & RGB copy, lock/unlock & reorder, 3–7 swatches, live color picker, Undo/Redo stack, WCAG contrast ratings, CVD simulation, 10-step shades inspector, Live UI Mockup preview, CSS/SCSS/Tailwind/JSON/SVG/PNG export, saved library in `localStorage` | [Open Folder](./Task-19-Colour-Palette-Generator/) |

---

## Status Notes & Preserved Conflicts

Full audit details are preserved in [`TASK-MAPPING-REPORT.md`](./TASK-MAPPING-REPORT.md).

- **Tasks 1–9 (Previously Completed):** Not located inside `c:\Users\USER\task` when inspected. Copy those folders into this repository if you want all 19 tasks unified in one repository.
- **Task 16 Conflict:** An earlier assignment message also listed **Restaurant Management System** for Task 16. The confirmed **Travel Booking Website** is built; the conflict remains documented in `TASK-MAPPING-REPORT.md`.
- **Weather App (Task 10) vs. Weather Dashboard (Task 17):** Both are now built independently — **Task 10 (*AeroSky*)** as a streamlined daylight Weather App and **Task 17 (*NimbusCast*)** as an advanced multi-metric Weather Dashboard.

---

## Repository Structure

```text
SpireX-Internship/
├── index.html                               # GitHub Pages deployment homepage
├── Task-10-Weather-App/
├── Task-11-Shopping-Cart-Website/
├── Task-12-Hospital-Appointment-Booking/
├── Task-13-College-Management-System/
├── Task-14-Student-Internship-Portal/
├── Task-15-Employee-Management-System/
├── Task-16-Travel-Booking-Website/
├── Task-17-Weather-Dashboard/
├── Task-18-Virtual-Keyboard/
├── Task-19-Colour-Palette-Generator/
├── .gitignore
├── README.md
├── TASK-MAPPING-REPORT.md
└── GITHUB-UPLOAD-PLAN.md
```

Each task folder contains `index.html`, `style.css`, `script.js`, and `README.md`.

---

## How to Run Any Project

No build step, Node.js, or package installation is required:

1. **Direct launch:** Open the root [`index.html`](./index.html) or any task's `index.html` in Chrome, Edge, or Firefox.
2. **Local server (optional):** Run from `SpireX-Internship/`:
   ```powershell
   python -m http.server 8765
   ```
   Then open `http://localhost:8765/` for the portfolio homepage.

*Note:* Tasks 10 and 17 use the free keyless Open-Meteo API when online (and include explicit Offline Sample Preview modes when offline). Tasks 11–16, 18, and 19 work 100% offline.
