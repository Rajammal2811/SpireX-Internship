# Task 10 — AeroSky (Weather App)

A bright, responsive Weather App built with **HTML5**, **CSS3**, and **vanilla JavaScript (ES6+)** using the free, keyless **[Open-Meteo](https://open-meteo.com/)** API.

## Features
- Search weather by city with popular city quick-chips (`Chennai`, `Paris`, `Singapore`, `New York`, `Sydney`) and saved recent searches.
- Current temperature, feels-like, weather condition label & inline SVG weather icons.
- Key condition metrics: Humidity, Wind Speed, Pressure, Cloud Cover, and UV Peak.
- °C / °F and km/h / mph unit switching persisted in `localStorage` (`aerosky_weather_v1`).
- 24-hour horizontal hourly forecast strip.
- 7-day forecast outlook with relative temperature range bars and rain probability.
- Loading spinner, city-not-found / network error states with retry, and an explicit **Offline Sample Data** preview mode.

## Files
```text
Task-10-Weather-App/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run
Open `index.html` in any modern browser. Requires internet for live Open-Meteo forecasts (no API key needed); offline sample mode works without internet.
