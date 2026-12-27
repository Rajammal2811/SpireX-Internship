(() => {
  'use strict';

  const STORAGE_KEY = 'aerosky_weather_v1';
  const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
  const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

  let prefs = loadPrefs();
  let currentPlace = null;
  let currentWeather = null;
  let isSample = false;
  let lastRetry = null;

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
        return { unit: p.unit === 'F' ? 'F' : 'C', recent: Array.isArray(p.recent) ? p.recent : [] };
      }
    } catch (_) {}
    return { unit: 'C', recent: [] };
  }

  function savePrefs() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs)); } catch (_) {}
  }

  function fmtTemp(c) {
    if (!Number.isFinite(c)) return '--°';
    const v = prefs.unit === 'F' ? Math.round((c * 9) / 5 + 32) : Math.round(c);
    return `${v}°`;
  }

  function fmtWind(kmh) {
    if (!Number.isFinite(kmh)) return '--';
    return prefs.unit === 'F' ? `${Math.round(kmh * 0.621371)} mph` : `${Math.round(kmh)} km/h`;
  }

  function wmo(code, isDay = 1) {
    if (code === 0) return { label: isDay ? 'Sunny & Clear' : 'Clear Night', icon: isDay ? 'sun' : 'moon' };
    if (code === 1 || code === 2) return { label: 'Partly Cloudy', icon: isDay ? 'partly' : 'moon' };
    if (code === 3) return { label: 'Overcast', icon: 'cloud' };
    if (code === 45 || code === 48) return { label: 'Fog / Mist', icon: 'fog' };
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return { label: code >= 65 ? 'Heavy Rain' : 'Rain Showers', icon: 'rain' };
    if ([71, 73, 75, 77, 85, 86].includes(code)) return { label: 'Snow', icon: 'snow' };
    if ([95, 96, 99].includes(code)) return { label: 'Thunderstorm', icon: 'storm' };
    return { label: 'Cloudy', icon: 'cloud' };
  }

  function iconSvg(kind) {
    const icons = {
      sun: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="14" fill="#fbbf24"/><g stroke="#f59e0b" stroke-width="4" stroke-linecap="round"><path d="M32 7v6M32 51v6M7 32h6M51 32h6M14 14l4 4M46 46l4 4M50 14l-4 4M18 46l-4 4"/></g></svg>`,
      moon: `<svg viewBox="0 0 64 64" fill="none"><path d="M39 12a20 20 0 1 0 13 33A16 16 0 0 1 39 12Z" fill="#e2e8f0"/></svg>`,
      partly: `<svg viewBox="0 0 64 64" fill="none"><circle cx="40" cy="22" r="11" fill="#fbbf24"/><path d="M18 46h28a10 10 0 0 0 1.4-19.9A13.5 13.5 0 0 0 21 24a9 9 0 0 0-3 22Z" fill="#e2e8f0"/></svg>`,
      cloud: `<svg viewBox="0 0 64 64" fill="none"><path d="M16 46h32a10 10 0 0 0 1.5-19.9A14 14 0 0 0 22 23a9.5 9.5 0 0 0-6 23Z" fill="#cbd5e1"/></svg>`,
      fog: `<svg viewBox="0 0 64 64" fill="none"><path d="M18 34h28a8 8 0 0 0 1-15.9A11 11 0 0 0 25 16a7.5 7.5 0 0 0-7 18Z" fill="#cbd5e1"/><g stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"><path d="M12 43h40M18 51h28"/></g></svg>`,
      rain: `<svg viewBox="0 0 64 64" fill="none"><path d="M16 38h32a9.5 9.5 0 0 0 1.4-18.9A13 13 0 0 0 23 16.5a8.5 8.5 0 0 0-7 21.5Z" fill="#cbd5e1"/><g stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"><path d="M22 44l-3 9M33 44l-3 9M44 44l-3 9"/></g></svg>`,
      snow: `<svg viewBox="0 0 64 64" fill="none"><path d="M16 38h32a9.5 9.5 0 0 0 1.4-18.9A13 13 0 0 0 23 16.5a8.5 8.5 0 0 0-7 21.5Z" fill="#e2e8f0"/><g fill="#93c5fd"><circle cx="22" cy="47" r="3"/><circle cx="33" cy="52" r="3"/><circle cx="43" cy="46" r="3"/></g></svg>`,
      storm: `<svg viewBox="0 0 64 64" fill="none"><path d="M16 37h32a9.5 9.5 0 0 0 1.4-18.9A13 13 0 0 0 23 15.5a8.5 8.5 0 0 0-7 21.5Z" fill="#94a3b8"/><polygon points="34,37 24,50 32,50 29,60 42,45 34,45" fill="#fbbf24"/></svg>`
    };
    return icons[kind] || icons.cloud;
  }

  function showPanel(mode) {
    $('#welcomeState').hidden = mode !== 'welcome';
    $('#loadingState').hidden = mode !== 'loading';
    $('#errorState').hidden = mode !== 'error';
    $('#dashboard').hidden = mode !== 'dashboard';
  }

  function renderRecent() {
    $('#recentGroup').hidden = prefs.recent.length === 0;
    $('#recentChips').innerHTML = prefs.recent.map((r, i) => `
      <button class="chip" data-recent="${i}">${esc(r.name)}</button>
    `).join('');
  }

  function addRecent(place) {
    prefs.recent = [place, ...prefs.recent.filter((p) => p.name.toLowerCase() !== place.name.toLowerCase())].slice(0, 4);
    savePrefs();
    renderRecent();
  }

  async function fetchCity(place) {
    currentPlace = place;
    isSample = false;
    $('#sampleBanner').hidden = true;
    showPanel('loading');

    try {
      const qs = new URLSearchParams({
        latitude: place.lat,
        longitude: place.lon,
        current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,pressure_msl,wind_speed_10m,cloud_cover',
        hourly: 'temperature_2m,precipitation_probability,weather_code,is_day',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max',
        timezone: 'auto',
        forecast_days: '7'
      });
      const res = await fetch(`${FORECAST_URL}?${qs.toString()}`);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      currentWeather = await res.json();
      addRecent(place);
      renderWeather();
    } catch (_) {
      lastRetry = () => fetchCity(place);
      $('#errorTitle').textContent = 'Connection error';
      $('#errorDesc').textContent = `Could not reach Open-Meteo for ${place.name}. Retry when online or preview with offline sample data.`;
      showPanel('error');
    }
  }

  async function searchCity(name) {
    const q = name.trim();
    if (!q) return;
    showPanel('loading');
    try {
      const res = await fetch(`${GEO_URL}?name=${encodeURIComponent(q)}&count=1&language=en&format=json`);
      if (!res.ok) throw new Error('Geo error');
      const data = await res.json();
      if (!data.results || !data.results.length) {
        lastRetry = () => searchCity(q);
        $('#errorTitle').textContent = 'City not found';
        $('#errorDesc').textContent = `No location matched "${q}". Check the spelling or choose a popular city above.`;
        showPanel('error');
        return;
      }
      const r = data.results[0];
      await fetchCity({ name: r.name, country: [r.admin1, r.country].filter(Boolean).join(', '), lat: r.latitude, lon: r.longitude });
    } catch (_) {
      lastRetry = () => searchCity(q);
      $('#errorTitle').textContent = 'Search unavailable';
      $('#errorDesc').textContent = 'Unable to connect to Open-Meteo geocoding API. Try offline sample mode to preview the layout.';
      showPanel('error');
    }
  }

  function loadSample() {
    isSample = true;
    currentPlace = { name: 'Paris', country: 'France (Offline Sample)', lat: 48.8566, lon: 2.3522 };
    const now = new Date();
    const hTime = [], hTemp = [], hPop = [], hCode = [], hDay = [];
    for (let i = 0; i < 24; i++) {
      const t = new Date(now.getTime() + i * 3600000);
      hTime.push(t.toISOString().slice(0, 16));
      const hr = t.getHours();
      hTemp.push(Math.round((16 + Math.sin(((hr - 8) / 24) * Math.PI * 2) * 5) * 10) / 10);
      hPop.push(hr >= 14 && hr <= 18 ? 40 : 10);
      hCode.push(hr >= 14 && hr <= 18 ? 61 : hr >= 7 && hr <= 19 ? 2 : 0);
      hDay.push(hr >= 6 && hr < 19 ? 1 : 0);
    }
    const dTime = [];
    for (let i = 0; i < 7; i++) dTime.push(new Date(now.getTime() + i * 86400000).toISOString().slice(0, 10));

    currentWeather = {
      current: {
        time: hTime[0],
        temperature_2m: hTemp[0],
        relative_humidity_2m: 62,
        apparent_temperature: hTemp[0] - 0.5,
        is_day: 1,
        weather_code: 2,
        pressure_msl: 1016,
        wind_speed_10m: 13,
        cloud_cover: 35
      },
      hourly: { time: hTime, temperature_2m: hTemp, precipitation_probability: hPop, weather_code: hCode, is_day: hDay },
      daily: {
        time: dTime,
        weather_code: [2, 61, 0, 1, 2, 80, 0],
        temperature_2m_max: [20, 17, 22, 23, 19, 16, 21],
        temperature_2m_min: [11, 10, 12, 13, 11, 9, 12],
        precipitation_probability_max: [20, 70, 5, 10, 25, 65, 5],
        uv_index_max: [5.2, 3.1, 6.4, 6.8, 4.9, 2.8, 6.0]
      }
    };
    $('#sampleBanner').hidden = false;
    renderWeather();
  }

  function renderWeather() {
    if (!currentWeather || !currentPlace) return;
    const c = currentWeather.current;
    const d = currentWeather.daily;
    const h = currentWeather.hourly;
    const info = wmo(c.weather_code, c.is_day);

    $('#cityTitle').textContent = currentPlace.name;
    $('#citySubtitle').textContent = `${currentPlace.country || ''} · Updated ${String(c.time).slice(11, 16)}`;
    const sp = $('#sourcePill');
    sp.textContent = isSample ? 'Offline Sample' : 'Live · Open-Meteo';
    sp.classList.toggle('sample', isSample);

    $('#mainIcon').innerHTML = iconSvg(info.icon);
    $('#bigTemp').textContent = fmtTemp(c.temperature_2m);
    $('#condLabel').textContent = info.label;

    $('#miniStats').innerHTML = `
      <div class="mini-stat"><span>Feels Like</span><strong>${fmtTemp(c.apparent_temperature)}</strong></div>
      <div class="mini-stat"><span>Humidity</span><strong>${Math.round(c.relative_humidity_2m)}%</strong></div>
      <div class="mini-stat"><span>Wind</span><strong>${fmtWind(c.wind_speed_10m)}</strong></div>
      <div class="mini-stat"><span>Pressure</span><strong>${Math.round(c.pressure_msl)} hPa</strong></div>
      <div class="mini-stat"><span>Cloud Cover</span><strong>${Math.round(c.cloud_cover)}%</strong></div>
      <div class="mini-stat"><span>UV Peak</span><strong>${(d.uv_index_max?.[0] ?? 0).toFixed(1)}</strong></div>
    `;

    // Hourly slice
    const prefix = String(c.time).slice(0, 13);
    let idx = h.time.findIndex((t) => t.startsWith(prefix));
    if (idx < 0) idx = 0;
    const hours = [];
    for (let i = idx; i < Math.min(h.time.length, idx + 24); i++) {
      const hi = wmo(h.weather_code[i], h.is_day?.[i] ?? 1);
      hours.push(`
        <div class="hour-box ${i === idx ? 'now' : ''}">
          <span class="hour-time">${i === idx ? 'Now' : String(h.time[i]).slice(11, 16)}</span>
          ${iconSvg(hi.icon)}
          <span class="hour-temp">${fmtTemp(h.temperature_2m[i])}</span>
          <span class="hour-pop">💧 ${h.precipitation_probability?.[i] ?? 0}%</span>
        </div>
      `);
    }
    $('#hourlyRow').innerHTML = hours.join('');

    // Weekly
    const minAll = Math.min(...d.temperature_2m_min);
    const maxAll = Math.max(...d.temperature_2m_max);
    const span = Math.max(1, maxAll - minAll);
    $('#weeklyGrid').innerHTML = d.time.map((dt, i) => {
      const dayLabel = i === 0 ? 'Today' : new Date(dt + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      const wi = wmo(d.weather_code[i], 1);
      const lo = d.temperature_2m_min[i];
      const hi = d.temperature_2m_max[i];
      const left = ((lo - minAll) / span) * 100;
      const width = Math.max(6, ((hi - lo) / span) * 100);
      return `
        <div class="day-row">
          <span class="day-name">${esc(dayLabel)}</span>
          ${iconSvg(wi.icon)}
          <span class="day-pop">💧 ${d.precipitation_probability_max?.[i] ?? 0}%</span>
          <div class="range-wrap">
            <span class="t-lo">${fmtTemp(lo)}</span>
            <div class="bar-track"><div class="bar-fill" style="left:${left}%;width:${width}%"></div></div>
            <span class="t-hi">${fmtTemp(hi)}</span>
          </div>
          <span class="day-desc">${esc(wi.label)}</span>
        </div>
      `;
    }).join('');

    showPanel('dashboard');
  }

  // Events
  $('#searchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    searchCity($('#cityInput').value);
  });

  $$('[data-city]').forEach((b) => {
    b.addEventListener('click', () => {
      $('#cityInput').value = b.dataset.city;
      fetchCity({ name: b.dataset.city, country: b.dataset.country, lat: Number(b.dataset.lat), lon: Number(b.dataset.lon) });
    });
  });

  $('#recentChips').addEventListener('click', (e) => {
    const b = e.target.closest('[data-recent]');
    if (!b) return;
    const p = prefs.recent[Number(b.dataset.recent)];
    if (p) fetchCity(p);
  });

  $$('.unit-btn').forEach((b) => {
    b.addEventListener('click', () => {
      prefs.unit = b.dataset.unit;
      savePrefs();
      $$('.unit-btn').forEach((x) => {
        const on = x.dataset.unit === prefs.unit;
        x.classList.toggle('active', on);
        x.setAttribute('aria-pressed', String(on));
      });
      if (currentWeather) renderWeather();
    });
  });

  $('#retryBtn').addEventListener('click', () => {
    if (typeof lastRetry === 'function') lastRetry();
    else showPanel('welcome');
  });
  $('#sampleBtn').addEventListener('click', loadSample);
  $('#welcomeSampleBtn').addEventListener('click', loadSample);
  $('#clearSampleBtn').addEventListener('click', () => {
    isSample = false;
    currentWeather = null;
    $('#sampleBanner').hidden = true;
    showPanel('welcome');
  });

  // Init
  $$('.unit-btn').forEach((x) => {
    const on = x.dataset.unit === prefs.unit;
    x.classList.toggle('active', on);
    x.setAttribute('aria-pressed', String(on));
  });
  renderRecent();
  showPanel('welcome');
})();
