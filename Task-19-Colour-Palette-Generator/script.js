(() => {
  'use strict';

  const STORAGE_KEY = 'chromaforge_v1';

  let palette = [];
  let history = [];
  let historyIdx = -1;
  let savedPalettes = loadSaved();
  let exportFormat = 'css';

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  // ===== Color Conversion & Math =====
  function clamp(v, min, max) { return Math.min(max, Math.max(min, v)); }

  function hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s = clamp(s, 0, 100) / 100;
    l = clamp(l, 0, 100) / 100;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
  }

  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    const num = parseInt(clean, 16);
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
  }

  function relativeLuminance(hex) {
    const { r, g, b } = hexToRgb(hex);
    const lin = [r, g, b].map((c) => {
      c /= 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
  }

  function contrastRatio(hex1, hex2) {
    const l1 = relativeLuminance(hex1);
    const l2 = relativeLuminance(hex2);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function bestTextColor(bgHex) {
    const cWhite = contrastRatio(bgHex, '#FFFFFF');
    const cDark = contrastRatio(bgHex, '#111827');
    return cDark >= cWhite
      ? { color: '#111827', dark: true, ratio: cDark, label: 'Dark Ink' }
      : { color: '#FFFFFF', dark: false, ratio: cWhite, label: 'Light Ink' };
  }

  function wcagGrade(ratio) {
    if (ratio >= 7) return 'AAA';
    if (ratio >= 4.5) return 'AA';
    return 'AA Large';
  }

  function approxColorName(hex) {
    const { r, g, b } = hexToRgb(hex);
    const { h, s, l } = rgbToHsl(r, g, b);
    if (l >= 93) return 'Cloud White';
    if (l <= 11) return 'Midnight Ink';
    if (s <= 12) return l > 60 ? 'Silver Mist' : 'Slate Gray';
    const prefix = l > 72 ? 'Soft ' : l < 30 ? 'Deep ' : '';
    if (h < 15 || h >= 345) return prefix + 'Crimson';
    if (h < 38) return prefix + 'Terracotta';
    if (h < 58) return prefix + 'Amber';
    if (h < 82) return prefix + 'Citrine';
    if (h < 155) return prefix + 'Emerald';
    if (h < 190) return prefix + 'Teal';
    if (h < 225) return prefix + 'Azure';
    if (h < 260) return prefix + 'Indigo';
    if (h < 300) return prefix + 'Violet';
    return prefix + 'Rose';
  }

  // ===== Harmony Generator =====
  function generateColorList(count, mode) {
    const baseH = Math.floor(Math.random() * 360);
    const colors = [];

    for (let i = 0; i < count; i++) {
      let h, s, l;
      switch (mode) {
        case 'analogous':
          h = baseH + (i - Math.floor(count / 2)) * 26;
          s = 60 + Math.random() * 24;
          l = 42 + i * 7 + (Math.random() * 8 - 4);
          break;
        case 'monochromatic':
          h = baseH;
          s = 50 + Math.random() * 25;
          l = 18 + (i / Math.max(1, count - 1)) * 66;
          break;
        case 'complementary':
          h = i % 2 === 0 ? baseH : baseH + 180;
          s = 58 + Math.random() * 26;
          l = 28 + Math.floor(i / 2) * 20 + Math.random() * 14;
          break;
        case 'triadic':
          h = baseH + (i % 3) * 120;
          s = 62 + Math.random() * 22;
          l = 36 + Math.floor(i / 3) * 24 + Math.random() * 12;
          break;
        case 'split': {
          const offsets = [0, 150, 210, 15, 195, 165, 225];
          h = baseH + offsets[i % offsets.length];
          s = 60 + Math.random() * 24;
          l = 34 + (i % 3) * 16 + Math.random() * 10;
          break;
        }
        case 'pastel':
          h = (baseH + i * (360 / count) + Math.random() * 18) % 360;
          s = 52 + Math.random() * 24;
          l = 78 + Math.random() * 12;
          break;
        case 'vibrant':
          h = (baseH + i * (360 / count)) % 360;
          s = 82 + Math.random() * 16;
          l = 48 + Math.random() * 12;
          break;
        default: // random balanced
          h = Math.floor(Math.random() * 360);
          s = 40 + Math.random() * 52;
          l = 20 + Math.random() * 62;
      }
      colors.push(hslToHex(h, s, l));
    }
    return colors;
  }

  function pushHistory() {
    history = history.slice(0, historyIdx + 1);
    history.push(palette.map((c) => ({ ...c })));
    if (history.length > 25) history.shift();
    else historyIdx++;
    updateHistoryButtons();
  }

  function updateHistoryButtons() {
    $('#undoBtn').disabled = historyIdx <= 0;
    $('#redoBtn').disabled = historyIdx >= history.length - 1;
  }

  function generatePalette(record = true) {
    const mode = $('#harmonySelect').value;
    const count = palette.length || 5;
    const fresh = generateColorList(count, mode);

    if (!palette.length) {
      palette = fresh.map((hex) => ({ hex, locked: false }));
    } else {
      palette = palette.map((sw, i) => (sw.locked ? sw : { hex: fresh[i], locked: false }));
    }
    if (record) pushHistory();
    renderCanvas();
  }

  // ===== Storage =====
  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return [
      { id: 's-1', name: 'Ocean Editorial', colors: ['#0B3C49', '#0E4F5C', '#146372', '#E39D7B', '#FCFAF6'] },
      { id: 's-2', name: 'Indigo SaaS', colors: ['#0F172A', '#4F46E5', '#818CF8', '#10B981', '#F4F6FB'] }
    ];
  }

  function saveLibrary() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(savedPalettes)); } catch (_) {}
    $('#savedCount').textContent = savedPalettes.length;
  }

  function toast(msg) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    $('#toastContainer').appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity 0.2s'; setTimeout(() => t.remove(), 220); }, 2000);
  }

  async function copyText(str, label) {
    try {
      await navigator.clipboard.writeText(str);
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = str;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    toast(`Copied ${label || str}`);
  }

  // ===== Render Palette Canvas =====
  function renderCanvas() {
    const canvas = $('#paletteCanvas');
    const lockedCount = palette.filter((c) => c.locked).length;
    $('#swatchCountHint').textContent = `${palette.length} swatches · ${lockedCount} locked`;
    $('#addSwatchBtn').disabled = palette.length >= 7;

    canvas.innerHTML = palette.map((sw, i) => {
      const { r, g, b } = hexToRgb(sw.hex);
      const rgbStr = `rgb(${r}, ${g}, ${b})`;
      const ink = bestTextColor(sw.hex);
      const grade = wcagGrade(ink.ratio);

      return `
        <section class="swatch ${sw.locked ? 'is-locked' : ''} ${ink.dark ? 'dark-ink' : ''}" style="background-color:${sw.hex};color:${ink.color}" data-idx="${i}">
          <div class="swatch-actions">
            ${palette.length > 3 ? `
              <button class="sw-btn" data-action="remove" title="Remove colour" aria-label="Remove swatch ${i + 1}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>` : ''}
            <button class="sw-btn" data-action="shades" title="View shades & tints" aria-label="View shades for ${sw.hex}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
            </button>
            <label class="sw-btn" title="Pick custom colour" style="position:relative">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
              <input type="color" class="color-input-hidden" data-pick="${i}" value="${sw.hex}" aria-label="Edit colour ${sw.hex}">
            </label>
            ${i > 0 ? `
              <button class="sw-btn" data-action="left" title="Move left" aria-label="Move swatch left">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="15 18 9 12 15 6"/></svg>
              </button>` : ''}
            ${i < palette.length - 1 ? `
              <button class="sw-btn" data-action="right" title="Move right" aria-label="Move swatch right">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9 18 15 12 9 6"/></svg>
              </button>` : ''}
            <button class="sw-btn ${sw.locked ? 'locked' : ''}" data-action="lock" title="${sw.locked ? 'Unlock colour' : 'Lock colour'}" aria-label="${sw.locked ? 'Unlock' : 'Lock'} ${sw.hex}" aria-pressed="${sw.locked}">
              ${sw.locked
                ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`
                : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>`}
            </button>
          </div>

          <div class="swatch-info">
            ${sw.locked ? '<span class="lock-tag">Locked</span>' : ''}
            <button class="hex-btn" data-copy="${sw.hex}" title="Click to copy HEX">${sw.hex}</button>
            <button class="rgb-btn" data-copy="${rgbStr}" title="Click to copy RGB">${rgbStr}</button>
            <span class="color-name">${approxColorName(sw.hex)}</span>
            <span class="wcag-pill" title="Best ink contrast ratio">Contrast ${ink.ratio.toFixed(1)}:1 · ${grade}</span>
          </div>
        </section>
      `;
    }).join('');
  }

  // ===== Modals =====
  function openModal(id) { $('#' + id).hidden = false; }
  function closeModal(id) { $('#' + id).hidden = true; }

  function openShadesModal(idx) {
    const baseHex = palette[idx].hex;
    const { r, g, b } = hexToRgb(baseHex);
    const { h, s } = rgbToHsl(r, g, b);
    const steps = [95, 86, 74, 62, 50, 40, 30, 22, 14, 8];
    $('#shadesTitle').textContent = `Shades for ${baseHex}`;
    $('#shadesList').innerHTML = steps.map((l) => {
      const hex = hslToHex(h, s, l);
      const ink = bestTextColor(hex).color;
      return `
        <button class="shade-row" style="background:${hex};color:${ink}" data-apply-shade="${hex}" data-target-idx="${idx}">
          <span>${hex}</span>
          <span>L ${l}% ${hex === baseHex ? '• Current' : ''}</span>
        </button>
      `;
    }).join('');
    openModal('shadesModal');
  }

  function openPreviewModal() {
    const c = palette.map((p) => p.hex);
    const bg = c[0];
    const pri = c[1] || c[0];
    const sec = c[2] || pri;
    const acc = c[3] || sec;
    const last = c[4] || c[c.length - 1];
    const heroInk = bestTextColor(bg).color;
    const priInk = bestTextColor(pri).color;

    $('#previewBody').innerHTML = `
      <div class="ui-mockup">
        <div class="mock-nav" style="background:${last};color:${bestTextColor(last).color}">
          <span>AcmeBrand</span>
          <div style="display:flex;gap:14px;font-size:13px;align-items:center">
            <span>Product</span><span>Pricing</span>
            <span style="background:${pri};color:${priInk};padding:6px 12px;border-radius:7px">Get Started</span>
          </div>
        </div>
        <div class="mock-hero" style="background:${bg};color:${heroInk}">
          <h3>Design With Harmonious Colour</h3>
          <p>This live mockup maps your palette across hero backgrounds, call-to-action buttons, accents, and analytics visuals.</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
            <span style="background:${pri};color:${priInk};padding:10px 20px;border-radius:9px;font-weight:700">Primary CTA</span>
            <span style="background:${sec};color:${bestTextColor(sec).color};padding:10px 20px;border-radius:9px;font-weight:700">Secondary</span>
          </div>
        </div>
        <div class="mock-grid">
          <div class="mock-card" style="border-top:4px solid ${pri}">
            <h4>Conversion Lift</h4>
            <p>Highlight badges and metrics with your primary accent.</p>
            <div style="margin-top:10px;display:inline-block;background:${pri};color:${priInk};padding:3px 9px;border-radius:999px;font-size:11px;font-weight:700">+28.4% Growth</div>
          </div>
          <div class="mock-card" style="border-top:4px solid ${sec}">
            <h4>Weekly Activity</h4>
            <p>Balanced categorical tones for dashboards.</p>
            <div class="mock-bars">
              <div style="height:40%;background:${c[0]}"></div>
              <div style="height:75%;background:${c[1] || c[0]}"></div>
              <div style="height:55%;background:${c[2] || c[0]}"></div>
              <div style="height:95%;background:${c[3] || c[0]}"></div>
              <div style="height:68%;background:${c[4] || c[0]}"></div>
            </div>
          </div>
          <div class="mock-card" style="border-top:4px solid ${acc}">
            <h4>Brand Highlight</h4>
            <p>Check readability of accent labels on crisp light surfaces.</p>
            <div style="margin-top:10px;font-weight:800;font-size:20px;color:${acc}">$49 / mo</div>
          </div>
        </div>
      </div>
    `;
    openModal('previewModal');
  }

  function buildExportString(fmt) {
    if (fmt === 'css') {
      return `:root {\n${palette.map((c, i) => `  --color-${i + 1}: ${c.hex};`).join('\n')}\n}`;
    }
    if (fmt === 'scss') {
      return palette.map((c, i) => `$color-${i + 1}: ${c.hex};`).join('\n');
    }
    if (fmt === 'tailwind') {
      return `// tailwind.config.js\nmodule.exports = {\n  theme: {\n    extend: {\n      colors: {\n        brand: {\n${palette.map((c, i) => `          ${(i + 1) * 100}: '${c.hex}',`).join('\n')}\n        }\n      }\n    }\n  }\n};`;
    }
    if (fmt === 'json') {
      return JSON.stringify(palette.map((c, i) => {
        const { r, g, b } = hexToRgb(c.hex);
        return { index: i + 1, name: approxColorName(c.hex), hex: c.hex, rgb: `rgb(${r}, ${g}, ${b})` };
      }), null, 2);
    }
    // SVG swatch card
    const w = 1000, h = 420, swW = w / palette.length;
    const rects = palette.map((c, i) => {
      const ink = bestTextColor(c.hex).color;
      return `<rect x="${i * swW}" y="0" width="${swW}" height="${h}" fill="${c.hex}"/>` +
        `<text x="${i * swW + swW / 2}" y="${h - 46}" fill="${ink}" font-family="monospace" font-size="22" font-weight="700" text-anchor="middle">${c.hex}</text>`;
    }).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${rects}</svg>`;
  }

  function downloadFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  function downloadPng() {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext('2d');
    const swW = canvas.width / palette.length;

    palette.forEach((sw, i) => {
      ctx.fillStyle = sw.hex;
      ctx.fillRect(i * swW, 0, swW + 1, canvas.height);
      const ink = bestTextColor(sw.hex).color;
      ctx.fillStyle = ink;
      ctx.font = 'bold 28px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(sw.hex, i * swW + swW / 2, canvas.height - 64);
      const { r, g, b } = hexToRgb(sw.hex);
      ctx.font = '18px monospace';
      ctx.fillText(`rgb(${r},${g},${b})`, i * swW + swW / 2, canvas.height - 34);
    });

    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `chromaforge-palette-${Date.now()}.png`;
      a.click();
      URL.revokeObjectURL(url);
      toast('Downloaded PNG swatch card!');
    });
  }

  function renderLibrary() {
    const q = ($('#librarySearch').value || '').trim().toLowerCase();
    const list = savedPalettes.filter((p) => !q || p.name.toLowerCase().includes(q) || p.colors.some((c) => c.toLowerCase().includes(q)));
    $('#savedCount').textContent = savedPalettes.length;

    if (!list.length) {
      $('#libraryList').innerHTML = '<p style="color:var(--muted);text-align:center;padding:24px 0">No saved palettes found.</p>';
      return;
    }

    $('#libraryList').innerHTML = list.map((p) => `
      <div class="saved-item">
        <div class="saved-colors" data-load-saved="${p.id}" title="Click to load palette">
          ${p.colors.map((hex) => `<div style="background:${hex}"></div>`).join('')}
        </div>
        <div class="saved-meta">
          <strong>${p.name.replace(/</g, '&lt;')}</strong>
          <div class="saved-btns">
            <button data-load-saved="${p.id}">Load</button>
            <button class="del" data-del-saved="${p.id}">Delete</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  // ===== Event Wiring =====
  function bindEvents() {
    $('#generateBtn').addEventListener('click', () => generatePalette(true));
    $('#harmonySelect').addEventListener('change', () => generatePalette(true));

    $('#cvdSelect').addEventListener('change', (e) => {
      const c = $('#paletteCanvas');
      c.className = 'palette-canvas' + (e.target.value !== 'none' ? ` cvd-${e.target.value}` : '');
    });

    $('#undoBtn').addEventListener('click', () => {
      if (historyIdx > 0) {
        historyIdx--;
        palette = history[historyIdx].map((c) => ({ ...c }));
        updateHistoryButtons();
        renderCanvas();
      }
    });
    $('#redoBtn').addEventListener('click', () => {
      if (historyIdx < history.length - 1) {
        historyIdx++;
        palette = history[historyIdx].map((c) => ({ ...c }));
        updateHistoryButtons();
        renderCanvas();
      }
    });

    $('#addSwatchBtn').addEventListener('click', () => {
      if (palette.length >= 7) return;
      palette.push({ hex: generateColorList(1, $('#harmonySelect').value)[0], locked: false });
      pushHistory();
      renderCanvas();
    });

    // Swatch interactions via delegation
    $('#paletteCanvas').addEventListener('click', (e) => {
      const copyEl = e.target.closest('[data-copy]');
      if (copyEl) { copyText(copyEl.dataset.copy); return; }

      const actionBtn = e.target.closest('[data-action]');
      if (!actionBtn) return;
      const idx = Number(actionBtn.closest('.swatch').dataset.idx);
      const act = actionBtn.dataset.action;

      if (act === 'lock') {
        palette[idx].locked = !palette[idx].locked;
        renderCanvas();
      } else if (act === 'remove' && palette.length > 3) {
        palette.splice(idx, 1);
        pushHistory();
        renderCanvas();
      } else if (act === 'left' && idx > 0) {
        [palette[idx - 1], palette[idx]] = [palette[idx], palette[idx - 1]];
        pushHistory();
        renderCanvas();
      } else if (act === 'right' && idx < palette.length - 1) {
        [palette[idx + 1], palette[idx]] = [palette[idx], palette[idx + 1]];
        pushHistory();
        renderCanvas();
      } else if (act === 'shades') {
        openShadesModal(idx);
      }
    });

    $('#paletteCanvas').addEventListener('input', (e) => {
      if (!e.target.matches('[data-pick]')) return;
      const idx = Number(e.target.dataset.pick);
      const hex = e.target.value.toUpperCase();
      palette[idx].hex = hex;
      const swatchEl = e.target.closest('.swatch');
      if (!swatchEl) return;
      const { r, g, b } = hexToRgb(hex);
      const rgbStr = `rgb(${r}, ${g}, ${b})`;
      const ink = bestTextColor(hex);
      swatchEl.style.backgroundColor = hex;
      swatchEl.style.color = ink.color;
      swatchEl.classList.toggle('dark-ink', ink.dark);
      const hexBtn = swatchEl.querySelector('.hex-btn');
      const rgbBtn = swatchEl.querySelector('.rgb-btn');
      const nameEl = swatchEl.querySelector('.color-name');
      const wcagEl = swatchEl.querySelector('.wcag-pill');
      if (hexBtn) { hexBtn.textContent = hex; hexBtn.dataset.copy = hex; }
      if (rgbBtn) { rgbBtn.textContent = rgbStr; rgbBtn.dataset.copy = rgbStr; }
      if (nameEl) nameEl.textContent = approxColorName(hex);
      if (wcagEl) wcagEl.textContent = `Contrast ${ink.ratio.toFixed(1)}:1 · ${wcagGrade(ink.ratio)}`;
    });

    $('#paletteCanvas').addEventListener('change', (e) => {
      if (e.target.matches('[data-pick]')) {
        pushHistory();
      }
    });

    // Shades modal click
    $('#shadesList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-apply-shade]');
      if (!btn) return;
      const idx = Number(btn.dataset.targetIdx);
      const hex = btn.dataset.applyShade;
      palette[idx].hex = hex;
      pushHistory();
      renderCanvas();
      copyText(hex, `and applied ${hex}`);
      closeModal('shadesModal');
    });

    // Spacebar / Undo / Redo shortcuts
    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
      const modalOpen = $$('.modal-backdrop').some((m) => !m.hidden);
      if (e.key === 'Escape') {
        $$('.modal-backdrop').forEach((m) => (m.hidden = true));
        return;
      }
      if (modalOpen) return;
      if (e.code === 'Space') {
        e.preventDefault();
        generatePalette(true);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        $('#undoBtn').click();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        $('#redoBtn').click();
      }
    });

    // Modals
    $('#previewBtn').addEventListener('click', openPreviewModal);
    $('#exportBtn').addEventListener('click', () => {
      $('#exportCode').textContent = buildExportString(exportFormat);
      openModal('exportModal');
    });

    $$('.tab-btn').forEach((b) => {
      b.addEventListener('click', () => {
        exportFormat = b.dataset.fmt;
        $$('.tab-btn').forEach((x) => x.classList.toggle('active', x === b));
        $('#exportCode').textContent = buildExportString(exportFormat);
      });
    });
    $('#copyExportBtn').addEventListener('click', () => copyText($('#exportCode').textContent, `${exportFormat.toUpperCase()} export`));
    $('#downloadSvgBtn').addEventListener('click', () => {
      downloadFile(buildExportString('svg'), `chromaforge-${Date.now()}.svg`, 'image/svg+xml');
      toast('Downloaded SVG swatch card!');
    });
    $('#downloadPngBtn').addEventListener('click', downloadPng);

    // Save palette
    $('#saveOpenBtn').addEventListener('click', () => {
      $('#savePreviewStrip').innerHTML = palette.map((c) => `<div style="background:${c.hex}"></div>`).join('');
      $('#paletteNameInput').value = '';
      openModal('saveModal');
      setTimeout(() => $('#paletteNameInput').focus(), 40);
    });
    $('#saveForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#paletteNameInput').value.trim();
      if (!name) return;
      savedPalettes.unshift({ id: 'p-' + Date.now(), name, colors: palette.map((c) => c.hex) });
      saveLibrary();
      closeModal('saveModal');
      toast(`Saved "${name}" to library`);
    });

    // Library drawer
    $('#libraryBtn').addEventListener('click', () => {
      renderLibrary();
      openModal('libraryModal');
    });
    $('#librarySearch').addEventListener('input', renderLibrary);
    $('#libraryList').addEventListener('click', (e) => {
      const loadBtn = e.target.closest('[data-load-saved]');
      if (loadBtn) {
        const found = savedPalettes.find((p) => p.id === loadBtn.dataset.loadSaved);
        if (found) {
          palette = found.colors.map((hex) => ({ hex, locked: false }));
          pushHistory();
          renderCanvas();
          closeModal('libraryModal');
          toast(`Loaded "${found.name}"`);
        }
        return;
      }
      const delBtn = e.target.closest('[data-del-saved]');
      if (delBtn) {
        savedPalettes = savedPalettes.filter((p) => p.id !== delBtn.dataset.delSaved);
        saveLibrary();
        renderLibrary();
        toast('Deleted saved palette');
      }
    });

    document.body.addEventListener('click', (e) => {
      const c = e.target.closest('[data-close]');
      if (c) closeModal(c.dataset.close);
    });
    $$('.modal-backdrop').forEach((bd) => {
      bd.addEventListener('click', (e) => { if (e.target === bd) closeModal(bd.id); });
    });
  }

  // Seed initial polished palette
  palette = [
    { hex: '#0E4F5C', locked: false },
    { hex: '#14818F', locked: false },
    { hex: '#F4A261', locked: false },
    { hex: '#D95D39', locked: false },
    { hex: '#FCFAF6', locked: false }
  ];
  pushHistory();
  saveLibrary();
  bindEvents();
  renderCanvas();
})();
