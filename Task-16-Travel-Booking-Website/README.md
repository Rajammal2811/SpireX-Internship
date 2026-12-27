# Task 16 — Solara Voyages (Travel Booking Website)

A polished travel discovery and booking frontend built with **HTML5**, **CSS3**, and **vanilla JavaScript (ES6+)** featuring curated destinations, bundled travel packages, interactive itinerary details, safe **Demo Checkout**, and persistent reservation management.

> **Assignment Conflict Notice:** An earlier internship message also identified **Task 16** as **Restaurant Management System**. That conflict is preserved and documented in [`../TASK-MAPPING-REPORT.md`](../TASK-MAPPING-REPORT.md). No Restaurant Management System folder was created without confirmation.

## Features Implemented
- **Destination Discovery:** 9 curated destinations with bespoke inline SVG scenic travel posters (zero broken image links, loads instantaneously offline).
- **Search, Filter & Sort:** Keyword search (city/country/region), category pills (`All`, `Beach`, `Mountain`, `Heritage`, `Adventure`, `Wellness`), max price slider, check-in date & guest selectors, and sorting (Featured, Price, Rating, Duration).
- **Curated Travel Packages:** 4 bundled packages with savings badges, perks list, and one-click package booking.
- **Trip Details Modal:** Full overview, day-by-day itinerary, inclusions/exclusions, room tier selector (`Standard`, `Deluxe`, `Suite`), guest & date selector, optional add-ons, and live total/tax calculation.
- **Demo Checkout & Confirmation:**
  - Explicitly labeled **DEMO CHECKOUT — No real payment is processed or stored**.
  - Form validation (name, email, phone, demo-mode acknowledgement).
  - Generates a unique booking reference (e.g., `SLR-84291`) with printable confirmation summary.
- **Reservation Management:** "My Reservations" view with status filter (`All`, `Confirmed`, `Cancelled`), Booking Details modal, and cancellation confirmation modal with reason selection.
- **Wishlist / Saved Trips:** Heart-icon toggle persisted across sessions.
- **Persistence:** Wishlist and reservations are saved in `localStorage` (`solara_voyages_v1`).

## File Structure
```text
Task-16-Travel-Booking-Website/
├── index.html   # Views, hero search, modals, checkout, confirmation
├── style.css    # Editorial warm ivory, deep teal & coral theme
├── script.js    # Destination catalog, SVG posters, booking flow, storage
└── README.md    # Project documentation
```

## How to Run
Open `index.html` in a modern browser or serve with a local static server.

## Payment Safety Notice
This project is a **frontend demonstration only**. It does not collect credit card numbers, process real payments, or connect to any payment gateway.
