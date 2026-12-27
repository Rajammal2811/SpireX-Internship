(() => {
  'use strict';

  const STORAGE_KEY = 'nimbuscast_v1';
  const GEO_API = 'https://geocoding-api.open-meteo.com/v1/search';
  const WEATHER_API = 'https://api.open-meteo.com/v1/forecast';

  let prefs = loadPrefs();
  let currentPlace = null;
  let currentData = null;
  let isDemoData = false;
  let debounceTimer = null;
  let lastFailedAction = null;

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  function esc(str) {
    return String(str ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          unit: p.unit === 'F' ? 'F' : 'C',
          favorites: Array.isArray(p.favorites) ? p.favorites : [],
          recent: Array.isArray(p.recent) ? p.recent : []
        };
      }
    } catch (_) {}
    return { unit: 'C', favorites: [], recent: [] };
  }

  function savePrefs() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs)); } catch (_) {}
  }

  function formatTemp(c) {
    if (!Number.isFinite(c)) return '--°';
    const val = prefs.unit === 'F' ? Math.round((c * 9) / 5 + 32) : Math.round(c);
    return `${val}°`;
  }

  function rawTemp(c) {
    return prefs.unit === 'F' ? Math.round((c * 9) / 5 + 32) : Math.round(c);
  }

  function formatWind(kmh) {
    if (!Number.isFinite(kmh)) return '--';
    return prefs.unit === 'F'
      ? `${Math.round(kmh * 0.621371)} mph`
      : `${Math.round(kmh)} km/h`;
  }

  function compassDir(deg) {
    const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    return dirs[Math.round(((deg % 360) + 360) % 360 / 45) % 8];
  }

  function uvLabel(uv) {
    if (uv < 3) return 'Low';
    if (uv < 6) return 'Moderate';
    if (uv < 8) return 'High';
    if (uv < 11) return 'Very High';
    return 'Extreme';
  }

  // WMO weather interpretation codes
  function wmoInfo(code, isDay = 1) {
    if (code === 0) return { label: isDay ? 'Clear Sky' : 'Clear Night', theme: isDay ? 'theme-clear-day' : 'theme-default', icon: isDay ? 'sun' : 'moon' };
    if (code === 1) return { label: 'Mainly Clear', theme: isDay ? 'theme-clear-day' : 'theme-default', icon: isDay ? 'partly-day' : 'partly-night' };
    if (code === 2) return { label: 'Partly Cloudy', theme: 'theme-cloudy', icon: isDay ? 'partly-day' : 'partly-night' };
    if (code === 3) return { label: 'Overcast', theme: 'theme-cloudy', icon: 'cloud' };
    if (code === 45 || code === 48) return { label: 'Foggy', theme: 'theme-cloudy', icon: 'fog' };
    if ([51, 53, 55, 56, 57].includes(code)) return { label: 'Drizzle', theme: 'theme-rain', icon: 'rain' };
    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { label: code >= 65 || code === 82 ? 'Heavy Rain' : 'Rain Showers', theme: 'theme-rain', icon: 'rain' };
    if ([71, 73, 75, 77, 85, 86].includes(code)) return { label: 'Snowfall', theme: 'theme-snow', icon: 'snow' };
    if ([95, 96, 99].includes(code)) return { label: 'Thunderstorm', theme: 'theme-storm', icon: 'storm' };
    return { label: 'Cloudy', theme: 'theme-cloudy', icon: 'cloud' };
  }

  function weatherSvg(kind) {
    const map = {
      sun: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="14" fill="#fbbf24"/><g stroke="#fbbf24" stroke-width="4" stroke-linecap="round"><path d="M32 6v6M32 52v6M6 32h6M52 32h6M13.6 13.6l4.2 4.2M46.2 46.2l4.2 4.2M50.4 13.6l-4.2 4.2M17.8 46.2l-4.2 4.2"/></g></svg>`,
      moon: `<svg viewBox="0 0 64 64" fill="none"><path d="M40 12a20 20 0 1 0 12 34A16 16 0 0 1 40 12Z" fill="#e2e8f0"/><circle cx="46" cy="18" r="2.5" fill="#fbbf24"/><circle cx="52" cy="28" r="1.8" fill="#fbbf24"/></svg>`,
      'partly-day': `<svg viewBox="0 0 64 64" fill="none"><circle cx="40" cy="22" r="11" fill="#fbbf24"/><path d="M18 46h28a10 10 0 0 0 1.4-19.9A13.5 13.5 0 0 0 21 24a9 9 0 0 0-3 22Z" fill="#e2e8f0"/></svg>`,
      'partly-night': `<svg viewBox="0 0 64 64" fill="none"><path d="M44 10a12 12 0 1 0 8 20A10 10 0 0 1 44 10Z" fill="#cbd5e1"/><path d="M16 48h28a9.5 9.5 0 0 0 1.3-18.9A13 13 0 0 0 20 27a8.5 8.5 0 0 0-4 21Z" fill="#94a3b8"/></svg>`,
      cloud: `<svg viewBox="0 0 64 64" fill="none"><path d="M16 46h32a10 10 0 0 0 1.5-19.9A14 14 0 0 0 22 23a9.5 9.5 0 0 0-6 23Z" fill="#cbd5e1"/></svg>`,
      fog: `<svg viewBox="0 0 64 64" fill="none"><path d="M18 34h28a8 8 0 0 0 1-15.9A11 11 0 0 0 25 16a7.5 7.5 0 0 0-7 18Z" fill="#cbd5e1"/><g stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"><path d="M12 43h40M18 51h28"/></g></svg>`,
      rain: `<svg viewBox="0 0 64 64" fill="none"><path d="M16 38h32a9.5 9.5 0 0 0 1.4-18.9A13 13 0 0 0 23 16.5a8.5 8.5 0 0 0-7 21.5Z" fill="#cbd5e1"/><g stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"><path d="M22 44l-3 9M33 44l-3 9M44 44l-3 9"/></g></svg>`,
      snow: `<svg viewBox="0 0 64 64" fill="none"><path d="M16 38h32a9.5 9.5 0 0 0 1.4-18.9A13 13 0 0 0 23 16.5a8.5 8.5 0 0 0-7 21.5Z" fill="#e2e8f0"/><g fill="#bae6fd"><circle cx="22" cy="47" r="3"/><circle cx="33" cy="52" r="3"/><circle cx="43" cy="46" r="3"/></g></svg>`,
      storm: `<svg viewBox="0 0 64 64" fill="none"><path d="M16 37h32a9.5 9.5 0 0 0 1.4-18.9A13 13 0 0 0 23 15.5a8.5 8.5 0 0 0-7 21.5Z" fill="#94a3b8"/><polygon points="34,37 24,50 32,50 29,60 42,45 34,45" fill="#fbbf24"/></svg>`
    };
    return map[kind] || map.cloud;
  }

  // ===== View State Switcher =====
  function showState(mode) {
    $('#emptyState').hidden = mode !== 'empty';
    $('#loadingState').hidden = mode !== 'loading';
    $('#errorState').hidden = mode !== 'error';
    $('#dashboard').hidden = mode !== 'dashboard';
    if (mode === 'empty') document.body.className = 'theme-default';
  }

  function showError(title, message, retryFn = null) {
    $('#errorTitle').textContent = title;
    $('#errorMessage').textContent = message;
    lastFailedAction = retryFn;
    showState('error');
  }

  // ===== Render Saved / Recent Chips =====
  function renderSavedStrip() {
    const favBar = $('#favoritesBar');
    const recBar = $('#recentBar');

    favBar.hidden = prefs.favorites.length === 0;
    $('#favoritesChips').innerHTML = prefs.favorites.map((p, i) => `
      <button class="city-chip" data-fav-idx="${i}">★ ${esc(p.name)}</button>
    `).join('');

    recBar.hidden = prefs.recent.length === 0;
    $('#recentChips').innerHTML = prefs.recent.map((p, i) => `
      <button class="city-chip" data-rec-idx="${i}">${esc(p.name)}</button>
    `).join('');
  }

  function addToRecent(place) {
    prefs.recent = [place, ...prefs.recent.filter((x) => x.name.toLowerCase() !== place.name.toLowerCase())].slice(0, 5);
    savePrefs();
    renderSavedStrip();
  }

  function isFavorite(place) {
    return prefs.favorites.some((f) => Math.abs(f.lat - place.lat) < 0.05 && Math.abs(f.lon - place.lon) < 0.05);
  }

  // ===== API Calls =====
  async function geocodeSearch(query) {
    const url = `${GEO_API}?name=${encodeURIComponent(query)}&count=6&language=en&format=json`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Geocoding service error');
    const data = await res.json();
    return Array.isArray(data.results) ? data.results : [];
  }

  async function fetchWeatherForPlace(place) {
    currentPlace = place;
    isDemoData = false;
    $('#demoBanner').hidden = true;
    showState('loading');

    try {
      const params = new URLSearchParams({
        latitude: place.lat,
        longitude: place.lon,
        current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m',
        hourly: 'temperature_2m,precipitation_probability,weather_code,is_day,visibility',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max',
        timezone: 'auto',
        forecast_days: '7'
      });
      const res = await fetch(`${WEATHER_API}?${params.toString()}`);
      if (!res.ok) throw new Error(`API returned status ${res.status}`);
      const data = await res.json();
      currentData = data;
      addToRecent(place);
      renderDashboard();
    } catch (err) {
      showError(
        'Could not fetch live forecast',
        `Unable to reach Open-Meteo API for ${place.name}. Check your internet connection and retry, or preview the dashboard with clearly labelled sample data.`,
        () => fetchWeatherForPlace(place)
      );
    }
  }

  async function searchByCityName(query) {
    const trimmed = query.trim();
    if (!trimmed) return;
    hideSuggestions();
    showState('loading');

    try {
      const results = await geocodeSearch(trimmed);
      if (!results.length) {
        showError('City not found', `We couldn't find a city matching "${trimmed}". Try a nearby major city or check spelling.`, () => searchByCityName(trimmed));
        return;
      }
      const r = results[0];
      await fetchWeatherForPlace({
        name: r.name,
        admin: r.admin1 || '',
        country: r.country || '',
        lat: r.latitude,
        lon: r.longitude
      });
    } catch (_) {
      showError(
        'Network error',
        'Could not connect to the Open-Meteo geocoding service. Please check your connection or use offline sample preview.',
        () => searchByCityName(trimmed)
      );
    }
  }

  function loadOfflineSample() {
    isDemoData = true;
    currentPlace = { name: 'Chennai', admin: 'Tamil Nadu', country: 'India (Sample Preview)', lat: 13.0827, lon: 80.2707 };
    const now = new Date();
    const hourlyTimes = [];
    const hourlyTemps = [];
    const hourlyRain = [];
    const hourlyCodes = [];
    const hourlyDay = [];
    const hourlyVis = [];

    for (let i = 0; i < 24; i++) {
      const t = new Date(now.getTime() + i * 3600000);
      hourlyTimes.push(t.toISOString().slice(0, 16));
      const hr = t.getHours();
      hourlyTemps.push(Math.round((27 + Math.sin(((hr - 7) / 24) * Math.PI * 2) * 4.5) * 10) / 10);
      hourlyRain.push(hr >= 15 && hr <= 19 ? 45 : 10);
      hourlyCodes.push(hr >= 15 && hr <= 19 ? 80 : hr >= 7 && hr <= 18 ? 2 : 0);
      hourlyDay.push(hr >= 6 && hr < 18 ? 1 : 0);
      hourlyVis.push(10000);
    }

    const days = [];
    const codes = [2, 80, 1, 0, 2, 61, 1];
    const maxs = [32, 30, 33, 34, 31, 29, 32];
    const mins = [25, 24, 25, 26, 25, 24, 25];
    for (let i = 0; i < 7; i++) {
      const d = new Date(now.getTime() + i * 86400000);
      days.push(d.toISOString().slice(0, 10));
    }

    currentData = {
      timezone: 'Asia/Kolkata',
      current: {
        time: hourlyTimes[0],
        temperature_2m: hourlyTemps[0],
        relative_humidity_2m: 68,
        apparent_temperature: hourlyTemps[0] + 3,
        is_day: hourlyDay[0],
        precipitation: 0,
        weather_code: 2,
        cloud_cover: 42,
        pressure_msl: 1011,
        wind_speed_10m: 14,
        wind_direction_10m: 120
      },
      hourly: {
        time: hourlyTimes,
        temperature_2m: hourlyTemps,
        precipitation_probability: hourlyRain,
        weather_code: hourlyCodes,
        is_day: hourlyDay,
        visibility: hourlyVis
      },
      daily: {
        time: days,
        weather_code: codes,
        temperature_2m_max: maxs,
        temperature_2m_min: mins,
        sunrise: days.map((d) => `${d}T06:28`),
        sunset: days.map((d) => `${d}T17:52`),
        uv_index_max: [7.8, 5.4, 8.2, 8.6, 7.1, 4.9, 8.0],
        precipitation_sum: [0.4, 8.6, 0, 0, 1.2, 12.4, 0],
        precipitation_probability_max: [20, 75, 10, 5, 25, 80, 10],
        wind_speed_10m_max: [18, 24, 15, 14, 19, 26, 16]
      }
    };

    $('#demoBanner').hidden = false;
    renderDashboard();
  }

  // ===== Render Dashboard =====
  function renderDashboard() {
    if (!currentData || !currentPlace) return;
    const c = currentData.current;
    const info = wmoInfo(c.weather_code, c.is_day);
    document.body.className = info.theme;

    $('#cityName').textContent = currentPlace.name;
    $('#locationMeta').textContent = [currentPlace.admin, currentPlace.country].filter(Boolean).join(', ') || `${currentPlace.lat.toFixed(2)}, ${currentPlace.lon.toFixed(2)}`;
    $('#localTime').textContent = `Updated ${String(c.time).slice(11, 16) || 'Now'}`;

    const favBtn = $('#favToggleBtn');
    const fav = isFavorite(currentPlace);
    favBtn.classList.toggle('saved', fav);
    favBtn.textContent = fav ? '★' : '☆';

    $('#currentIcon').innerHTML = weatherSvg(info.icon);
    $('#currentTemp').textContent = formatTemp(c.temperature_2m);
    $('#currentCondition').textContent = info.label;
    $('#feelsLike').textContent = `Feels like ${formatTemp(c.apparent_temperature)}`;
    $('#highLow').textContent = `H: ${formatTemp(currentData.daily.temperature_2m_max[0])} · L: ${formatTemp(currentData.daily.temperature_2m_min[0])}`;
    $('#precipNow').textContent = `Rain: ${currentData.daily.precipitation_probability_max[0] ?? 0}%`;

    const sourceTag = $('#sourceTag');
    sourceTag.textContent = isDemoData ? 'Offline Sample Preview' : 'Live · Open-Meteo';
    sourceTag.classList.toggle('demo', isDemoData);

    // Determine current hour index
    const currentHourPrefix = String(c.time).slice(0, 13);
    let startIdx = currentData.hourly.time.findIndex((t) => t.startsWith(currentHourPrefix));
    if (startIdx < 0) startIdx = 0;
    const visMeters = currentData.hourly.visibility?.[startIdx] ?? 10000;
    const visKm = (visMeters / 1000).toFixed(1);
    const uvToday = currentData.daily.uv_index_max[0] ?? 0;
    const sunrise = String(currentData.daily.sunrise[0]).slice(11, 16);
    const sunset = String(currentData.daily.sunset[0]).slice(11, 16);

    $('#metricsGrid').innerHTML = `
      <div class="glass metric-card">
        <div class="metric-head"><span>Humidity</span><span>💧</span></div>
        <div class="metric-val">${Math.round(c.relative_humidity_2m)}%</div>
        <div class="metric-sub">${c.relative_humidity_2m > 70 ? 'Humid conditions' : c.relative_humidity_2m < 35 ? 'Dry air' : 'Comfortable range'}</div>
      </div>
      <div class="glass metric-card">
        <div class="metric-head"><span>Wind</span><span>🧭</span></div>
        <div class="metric-val">${formatWind(c.wind_speed_10m)}</div>
        <div class="metric-sub">Direction ${compassDir(c.wind_direction_10m)} (${Math.round(c.wind_direction_10m)}°)</div>
      </div>
      <div class="glass metric-card">
        <div class="metric-head"><span>UV Index</span><span>☀️</span></div>
        <div class="metric-val">${uvToday.toFixed(1)}</div>
        <div class="metric-sub">${uvLabel(uvToday)} exposure peak</div>
      </div>
      <div class="glass metric-card">
        <div class="metric-head"><span>Pressure</span><span>🌡️</span></div>
        <div class="metric-val">${Math.round(c.pressure_msl)} <small style="font-size:13px;color:var(--muted)">hPa</small></div>
        <div class="metric-sub">Cloud cover ${Math.round(c.cloud_cover)}%</div>
      </div>
      <div class="glass metric-card">
        <div class="metric-head"><span>Visibility</span><span>👁️</span></div>
        <div class="metric-val">${visKm} <small style="font-size:13px;color:var(--muted)">km</small></div>
        <div class="metric-sub">${visKm >= 8 ? 'Clear sightline' : 'Reduced visibility'}</div>
      </div>
      <div class="glass metric-card">
        <div class="metric-head"><span>Sun Cycle</span><span>🌅</span></div>
        <div class="metric-val" style="font-size:20px">${sunrise} / ${sunset}</div>
        <div class="metric-sub">Sunrise · Sunset</div>
      </div>
    `;

    renderHourly(startIdx);
    renderWeekly();
    showState('dashboard');
  }

  function renderHourly(startIdx) {
    const h = currentData.hourly;
    const slice = [];
    for (let i = startIdx; i < Math.min(h.time.length, startIdx + 24); i++) {
      slice.push({
        time: String(h.time[i]).slice(11, 16),
        tempC: h.temperature_2m[i],
        rain: h.precipitation_probability?.[i] ?? 0,
        code: h.weather_code[i],
        isDay: h.is_day?.[i] ?? 1
      });
    }

    // SVG smooth area line chart
    const W = 760, H = 120, padX = 28, padTop = 26, padBot = 24;
    const vals = slice.map((x) => rawTemp(x.tempC));
    const minV = Math.min(...vals) - 2;
    const maxV = Math.max(...vals) + 2;
    const span = Math.max(1, maxV - minV);
    const pts = slice.map((x, i) => {
      const px = padX + (i / Math.max(1, slice.length - 1)) * (W - padX * 2);
      const py = padTop + (1 - (rawTemp(x.tempC) - minV) / span) * (H - padTop - padBot);
      return { x: px, y: py, label: rawTemp(x.tempC) + '°', time: x.time };
    });

    const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const areaPath = `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${H - padBot} L${pts[0].x.toFixed(1)},${H - padBot} Z`;

    const labels = pts.filter((_, i) => i % 3 === 0 || i === pts.length - 1).map((p) => `
      <circle cx="${p.x}" cy="${p.y}" r="3.5" fill="#38bdf8"/>
      <text x="${p.x}" y="${p.y - 9}" fill="#f1f5f9" font-size="11" font-weight="700" text-anchor="middle">${p.label}</text>
      <text x="${p.x}" y="${H - 5}" fill="#94a3b8" font-size="10.5" text-anchor="middle">${p.time}</text>
    `).join('');

    $('#hourlyChartWrap').innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="24-hour temperature curve">
        <defs>
          <linearGradient id="tempFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.38"/>
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="${areaPath}" fill="url(#tempFill)"/>
        <path d="${linePath}" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
        ${labels}
      </svg>
    `;

    $('#hourlyStrip').innerHTML = slice.map((item, idx) => {
      const inf = wmoInfo(item.code, item.isDay);
      return `
        <div class="hour-card ${idx === 0 ? 'now' : ''}">
          <span class="hour-time">${idx === 0 ? 'Now' : item.time}</span>
          ${weatherSvg(inf.icon)}
          <span class="hour-temp">${formatTemp(item.tempC)}</span>
          <span class="hour-rain">💧 ${item.rain}%</span>
        </div>
      `;
    }).join('');
  }

  function renderWeekly() {
    const d = currentData.daily;
    const weekMin = Math.min(...d.temperature_2m_min);
    const weekMax = Math.max(...d.temperature_2m_max);
    const span = Math.max(1, weekMax - weekMin);

    $('#weeklyList').innerHTML = d.time.map((dateStr, i) => {
      const dateObj = new Date(dateStr + 'T12:00:00');
      const dayName = i === 0 ? 'Today' : dateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      const inf = wmoInfo(d.weather_code[i], 1);
      const lo = d.temperature_2m_min[i];
      const hi = d.temperature_2m_max[i];
      const leftPct = ((lo - weekMin) / span) * 100;
      const widthPct = Math.max(6, ((hi - lo) / span) * 100);
      const rainPct = d.precipitation_probability_max?.[i] ?? 0;

      return `
        <div class="day-item">
          <button class="day-row" data-toggle-day="${i}" aria-expanded="false">
            <span class="day-name">${esc(dayName)}</span>
            ${weatherSvg(inf.icon)}
            <span class="day-rain">💧 ${rainPct}%</span>
            <div class="temp-bar-wrap">
              <span class="temp-min">${formatTemp(lo)}</span>
              <div class="range-track">
                <div class="range-fill" style="left:${leftPct}%;width:${widthPct}%"></div>
              </div>
              <span class="temp-max">${formatTemp(hi)}</span>
            </div>
            <span class="day-cond">${esc(inf.label)}</span>
          </button>
          <div class="day-details" id="dayDetail-${i}" hidden>
            <div><span>Sunrise</span><strong>${String(d.sunrise[i]).slice(11, 16)}</strong></div>
            <div><span>Sunset</span><strong>${String(d.sunset[i]).slice(11, 16)}</strong></div>
            <div><span>Max Wind</span><strong>${formatWind(d.wind_speed_10m_max[i])}</strong></div>
            <div><span>Rain / UV Max</span><strong>${(d.precipitation_sum[i] ?? 0).toFixed(1)} mm · UV ${(d.uv_index_max[i] ?? 0).toFixed(1)}</strong></div>
          </div>
        </div>
      `;
    }).join('');
  }

  // ===== Autocomplete Suggestions =====
  function hideSuggestions() {
    $('#suggestionsList').hidden = true;
    $('#suggestionsList').innerHTML = '';
  }

  function renderSuggestions(results) {
    const ul = $('#suggestionsList');
    if (!results.length) {
      ul.innerHTML = '<li class="muted" style="cursor:default">No matching cities found</li>';
      ul.hidden = false;
      return;
    }
    ul.innerHTML = results.map((r) => `
      <li role="option" data-lat="${r.latitude}" data-lon="${r.longitude}" data-name="${esc(r.name)}" data-admin="${esc(r.admin1 || '')}" data-country="${esc(r.country || '')}">
        <strong>${esc(r.name)}</strong>
        <small>${esc([r.admin1, r.country].filter(Boolean).join(', '))}</small>
      </li>
    `).join('');
    ul.hidden = false;
  }

  // ===== Events =====
  function bindEvents() {
    $('#searchForm').addEventListener('submit', (e) => {
      e.preventDefault();
      searchByCityName($('#cityInput').value);
    });

    $('#cityInput').addEventListener('input', (e) => {
      clearTimeout(debounceTimer);
      const val = e.target.value.trim();
      if (val.length < 2) { hideSuggestions(); return; }
      debounceTimer = setTimeout(async () => {
        try {
          const results = await geocodeSearch(val);
          renderSuggestions(results);
        } catch (_) {
          hideSuggestions();
        }
      }, 280);
    });

    $('#suggestionsList').addEventListener('click', (e) => {
      const li = e.target.closest('li[data-lat]');
      if (!li) return;
      $('#cityInput').value = li.dataset.name;
      hideSuggestions();
      fetchWeatherForPlace({
        name: li.dataset.name,
        admin: li.dataset.admin,
        country: li.dataset.country,
        lat: Number(li.dataset.lat),
        lon: Number(li.dataset.lon)
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-wrap')) hideSuggestions();
    });

    // Quick cities
    $$('[data-quick-city]').forEach((btn) => {
      btn.addEventListener('click', () => {
        fetchWeatherForPlace({
          name: btn.dataset.quickCity,
          country: btn.dataset.country,
          lat: Number(btn.dataset.lat),
          lon: Number(btn.dataset.lon)
        });
      });
    });

    // Saved / Recent strip
    document.body.addEventListener('click', (e) => {
      const favChip = e.target.closest('[data-fav-idx]');
      if (favChip) fetchWeatherForPlace(prefs.favorites[Number(favChip.dataset.favIdx)]);

      const recChip = e.target.closest('[data-rec-idx]');
      if (recChip) fetchWeatherForPlace(prefs.recent[Number(recChip.dataset.recIdx)]);

      const dayRow = e.target.closest('[data-toggle-day]');
      if (dayRow) {
        const panel = $(`#dayDetail-${dayRow.dataset.toggleDay}`);
        const expanded = dayRow.getAttribute('aria-expanded') === 'true';
        dayRow.setAttribute('aria-expanded', String(!expanded));
        panel.hidden = expanded;
      }
    });

    // Favorites toggle
    $('#favToggleBtn').addEventListener('click', () => {
      if (!currentPlace || isDemoData) return;
      if (isFavorite(currentPlace)) {
        prefs.favorites = prefs.favorites.filter((f) => !(Math.abs(f.lat - currentPlace.lat) < 0.05 && Math.abs(f.lon - currentPlace.lon) < 0.05));
      } else {
        prefs.favorites.unshift(currentPlace);
      }
      savePrefs();
      renderSavedStrip();
      renderDashboard();
    });

    // Unit toggle
    $$('.unit-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        prefs.unit = btn.dataset.unit;
        savePrefs();
        $$('.unit-btn').forEach((b) => {
          const on = b.dataset.unit === prefs.unit;
          b.classList.toggle('active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        if (currentData) renderDashboard();
      });
    });

    // Geolocation
    $('#geoBtn').addEventListener('click', () => {
      if (!navigator.geolocation) {
        showError('Geolocation unavailable', 'Your browser does not support location detection. Please search for a city manually.');
        return;
      }
      showState('loading');
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          fetchWeatherForPlace({
            name: 'My Location',
            country: `${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°`,
            lat: pos.coords.latitude,
            lon: pos.coords.longitude
          });
        },
        () => {
          showError('Location access denied', 'We could not access your location. Allow location permission in your browser or search for a city above.');
        },
        { timeout: 10000 }
      );
    });

    $('#refreshBtn').addEventListener('click', () => {
      if (currentPlace && !isDemoData) fetchWeatherForPlace(currentPlace);
    });
    $('#retryBtn').addEventListener('click', () => {
      if (typeof lastFailedAction === 'function') lastFailedAction();
      else showState('empty');
    });
    $('#offlinePreviewBtn').addEventListener('click', loadOfflineSample);
    $('#welcomeDemoBtn').addEventListener('click', loadOfflineSample);
    $('#dismissDemoBtn').addEventListener('click', () => {
      isDemoData = false;
      currentData = null;
      $('#demoBanner').hidden = true;
      showState('empty');
    });
  }

  // Apply saved unit state on load
  $$('.unit-btn').forEach((b) => {
    const on = b.dataset.unit === prefs.unit;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', String(on));
  });
  renderSavedStrip();
  bindEvents();
  showState('empty');
})();
