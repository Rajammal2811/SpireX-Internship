# Task 15 — WorkPulse HR (Employee Management System)

A modern, responsive Employee Management System built with **HTML5**, **CSS3**, and **vanilla JavaScript (ES6+)** with full `localStorage` persistence and zero external runtime dependencies.

## Features Implemented
- **Executive Dashboard:** KPI summary cards (Total Employees, Active Staff, Departments, Annual Payroll & Average Salary), department headcount bar chart, employment status SVG donut chart, recently onboarded list, and recent activity feed.
- **Full Employee CRUD:**
  - Add new employees with auto-suggested unique Employee ID (`EMP-1011`, etc.).
  - View rich Employee Profile slide-over drawer (avatar initials, contact info, tenure calculation, salary & monthly equivalent, skills tags, notes).
  - Edit existing employee details.
  - Delete employees with an accessible confirmation dialog.
- **Search, Filter, Sort & Layout Toggle:** Instant search (name, ID, email, role, location, skills), Department/Status/Employment Type filters, multi-field sorting, and Table ↔ Card Grid view toggle.
- **Department Management:** Create, edit, and delete departments with accent colors, team lead assignments, annual payroll budgets, and utilization progress bars. Includes a safeguard preventing deletion of departments with active members.
- **Form Validation:** Inline validation for required fields, email format, unique email and Employee ID checks, phone digits, and minimum salary.
- **Audit Activity Log:** Tracks employee and department create/update/delete events with timestamps.
- **CSV Export & Demo Reset:** One-click CSV directory download and safe confirmation-protected demo data reset.
- **Data Persistence:** All employees, departments, and activity logs persist in `localStorage` (`workpulse_hr_v1`).
- **Responsive & Accessible:** Desktop sidebar, tablet adaptive grids, mobile slide-out drawer navigation, keyboard `Escape` modal dismissal, and ARIA dialog roles.

## File Structure
```text
Task-15-Employee-Management-System/
├── index.html   # Semantic layout, views, modals, drawer
├── style.css    # Slate-indigo corporate SaaS design system
├── script.js    # State management, CRUD, validation, charts, CSV export
└── README.md    # Project documentation
```

## How to Run
1. Open `index.html` directly in any modern browser, **or**
2. Serve locally using any static server (e.g., VS Code Live Server or `python -m http.server`).

## Notes
- No backend or paid APIs required.
- All sample employee names, emails, and phone numbers are fictional placeholder records for evaluation.
