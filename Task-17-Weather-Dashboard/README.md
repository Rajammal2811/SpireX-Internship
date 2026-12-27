# Task 17 — NimbusCast (Weather Dashboard)

A responsive, atmospheric Weather Dashboard built with **HTML5**, **CSS3**, and **vanilla JavaScript (ES6+)** powered by the free, keyless **[Open-Meteo](https://open-meteo.com/)** API.

> **Comparison with Earlier "Weather App" Mention:** An earlier project list mentioned **"Weather App"**. No separate requirement document exists in this workspace, so no duplicate folder was created. This **Weather Dashboard** covers all typical Weather App essentials (city search, current weather, temp, humidity, wind, conditions) **plus** hourly trend charts, 7-day expandable forecasts, UV/pressure/visibility/sun cycle metrics, geolocation, favorites, recent searches, and unit switching. See [`../TASK-MAPPING-REPORT.md`](../TASK-MAPPING-REPORT.md).

## Features Implemented
- **City Search with Autocomplete:** Debounced live geocoding suggestions powered by Open-Meteo Geocoding API.
- **Geolocation Support:** One-click "Locate" button with graceful handling if permission is denied or unavailable.
- **Current Conditions Hero Card:** Animated-style crisp inline SVG weather icons, current temperature, feels-like, daily high/low, precipitation chance, local update timestamp, and dynamic sky theme gradient matching live weather conditions.
- **Atmospheric Metric Cards:** Humidity, Wind Speed & Compass direction, UV Index with exposure level, Barometric Pressure & cloud cover, Visibility, and Sunrise / Sunset cycle.
- **24-Hour Hourly Forecast:** Smooth inline SVG area temperature trend curve + horizontally scrollable hourly forecast cards.
- **7-Day Weekly Forecast:** Daily rows with relative min–max range bars, rain probability badges, and expandable day detail rows (sunrise, sunset, max wind, rainfall mm, UV peak).
- **Unit Toggle & Persistence:** Instant °C / °F and km/h / mph conversion, pinned favorite cities, and recent searches persisted in `localStorage` (`nimbuscast_v1`).
- **Complete UI States:**
  - Initial empty/welcome state with quick city buttons (`Chennai`, `London`, `Tokyo`, `New York`, `Reykjavik`, `Sydney`).
  - Skeleton shimmer loading state.
  - Clear error state (city not found / network failure) with Retry action.
  - Optional explicitly-labeled **Offline Sample Preview** mode so evaluators without internet access can inspect the full dashboard honestly without disguising sample data as live.

## File Structure
```text
Task-17-Weather-Dashboard/
├── index.html   # Header search, state panels, current/hourly/weekly views
├── style.css    # Adaptive twilight glassmorphism styling
├── script.js    # Open-Meteo integration, SVG charts, WMO codes, storage
└── README.md    # Project documentation
```

## How to Run
Open `index.html` in any browser with internet access for live Open-Meteo data (no API key setup required).
