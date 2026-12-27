(() => {
  'use strict';

  const STORAGE_KEY = 'keycraft_studio_v1';

  const ROWS = [
    [
      { code: 'Backquote', label: '`', shift: '~' },
      { code: 'Digit1', label: '1', shift: '!' },
      { code: 'Digit2', label: '2', shift: '@' },
      { code: 'Digit3', label: '3', shift: '#' },
      { code: 'Digit4', label: '4', shift: '$' },
      { code: 'Digit5', label: '5', shift: '%' },
      { code: 'Digit6', label: '6', shift: '^' },
      { code: 'Digit7', label: '7', shift: '&' },
      { code: 'Digit8', label: '8', shift: '*' },
      { code: 'Digit9', label: '9', shift: '(' },
      { code: 'Digit0', label: '0', shift: ')' },
      { code: 'Minus', label: '-', shift: '_' },
      { code: 'Equal', label: '=', shift: '+' },
      { code: 'Backspace', label: '⌫ Backspace', mod: true, w: 2 }
    ],
    [
      { code: 'Tab', label: 'Tab ⇥', mod: true, w: 1.5 },
      { code: 'KeyQ', label: 'q', shift: 'Q', alpha: true },
      { code: 'KeyW', label: 'w', shift: 'W', alpha: true },
      { code: 'KeyE', label: 'e', shift: 'E', alpha: true },
      { code: 'KeyR', label: 'r', shift: 'R', alpha: true },
      { code: 'KeyT', label: 't', shift: 'T', alpha: true },
      { code: 'KeyY', label: 'y', shift: 'Y', alpha: true },
      { code: 'KeyU', label: 'u', shift: 'U', alpha: true },
      { code: 'KeyI', label: 'i', shift: 'I', alpha: true },
      { code: 'KeyO', label: 'o', shift: 'O', alpha: true },
      { code: 'KeyP', label: 'p', shift: 'P', alpha: true },
      { code: 'BracketLeft', label: '[', shift: '{' },
      { code: 'BracketRight', label: ']', shift: '}' },
      { code: 'Backslash', label: '\\', shift: '|', w: 1.4 }
    ],
    [
      { code: 'CapsLock', label: 'Caps Lock', mod: true, w: 1.85, cls: 'caps-key' },
      { code: 'KeyA', label: 'a', shift: 'A', alpha: true },
      { code: 'KeyS', label: 's', shift: 'S', alpha: true },
      { code: 'KeyD', label: 'd', shift: 'D', alpha: true },
      { code: 'KeyF', label: 'f', shift: 'F', alpha: true },
      { code: 'KeyG', label: 'g', shift: 'G', alpha: true },
      { code: 'KeyH', label: 'h', shift: 'H', alpha: true },
      { code: 'KeyJ', label: 'j', shift: 'J', alpha: true },
      { code: 'KeyK', label: 'k', shift: 'K', alpha: true },
      { code: 'KeyL', label: 'l', shift: 'L', alpha: true },
      { code: 'Semicolon', label: ';', shift: ':' },
      { code: 'Quote', label: "'", shift: '"' },
      { code: 'Enter', label: 'Enter ↵', mod: true, w: 2.15, cls: 'enter-key' }
    ],
    [
      { code: 'ShiftLeft', label: '⇧ Shift', mod: true, w: 2.35, cls: 'shift-key' },
      { code: 'KeyZ', label: 'z', shift: 'Z', alpha: true },
      { code: 'KeyX', label: 'x', shift: 'X', alpha: true },
      { code: 'KeyC', label: 'c', shift: 'C', alpha: true },
      { code: 'KeyV', label: 'v', shift: 'V', alpha: true },
      { code: 'KeyB', label: 'b', shift: 'B', alpha: true },
      { code: 'KeyN', label: 'n', shift: 'N', alpha: true },
      { code: 'KeyM', label: 'm', shift: 'M', alpha: true },
      { code: 'Comma', label: ',', shift: '<' },
      { code: 'Period', label: '.', shift: '>' },
      { code: 'Slash', label: '/', shift: '?' },
      { code: 'ShiftRight', label: 'Shift ⇧', mod: true, w: 2.35, cls: 'shift-key' }
    ],
    [
      { code: 'SymbolsKey', label: 'Ω Symbols', mod: true, w: 1.5 },
      { code: 'Space', label: 'Spacebar', w: 6.2, cls: 'space-key' },
      { code: 'ArrowLeft', label: '←', mod: true, w: 1.1 },
      { code: 'ArrowRight', label: '→', mod: true, w: 1.1 },
      { code: 'DeleteAll', label: 'Clear', mod: true, w: 1.25 }
    ]
  ];

  const EXTRA_SYMBOLS = ['€', '£', '¥', '₹', '°', '©', '®', '™', '±', '×', '÷', '≤', '≥', '≠', '≈', '√', '∞', '→', '←', '↑', '↓', '•', '—', '–', '…', '§', '¶', '¿', '¡', 'µ', 'π', 'Ω'];

  let prefs = loadPrefs();
  let capsOn = false;
  let shiftOn = false;
  let shiftLocked = false;
  let audioCtx = null;
  let lastDeletedText = '';

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const area = $('#outputArea');

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          text: typeof p.text === 'string' ? p.text : '',
          theme: ['obsidian', 'ceramic', 'retro'].includes(p.theme) ? p.theme : 'obsidian',
          sound: p.sound !== false
        };
      }
    } catch (_) {}
    return { text: '', theme: 'obsidian', sound: true };
  }

  function savePrefs() {
    prefs.text = area.value;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs)); } catch (_) {}
  }

  let toastTimer = null;
  function showToast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (t.hidden = true), 2300);
  }

  // Synthesized tactile mechanical key click (zero audio assets)
  function playClick(isMod = false) {
    if (!prefs.sound) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = isMod ? 'triangle' : 'square';
      const now = audioCtx.currentTime;
      osc.frequency.setValueAtTime(isMod ? 170 : 280 + Math.random() * 45, now);
      osc.frequency.exponentialRampToValueAtTime(65, now + 0.032);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.038);
    } catch (_) {}
  }

  function effectiveUpper() {
    return shiftOn || shiftLocked ? !capsOn : capsOn;
  }

  function buildKeyboard() {
    const deck = $('#keyboardDeck');
    deck.innerHTML = '';

    ROWS.forEach((row) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'kb-row';
      row.forEach((k) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `key ${k.mod ? 'mod' : ''} ${k.cls || ''}`;
        btn.dataset.code = k.code;
        if (k.w) btn.style.setProperty('--w', k.w);
        btn.setAttribute('aria-label', k.label);

        if (k.mod || k.code === 'Space') {
          btn.textContent = k.label;
        } else if (k.alpha) {
          btn.innerHTML = `<span class="main-label">${k.label.toUpperCase()}</span>`;
        } else {
          btn.innerHTML = `<span class="sub-label">${k.shift}</span><span class="main-label">${k.label}</span>`;
        }

        btn.addEventListener('pointerdown', (e) => {
          e.preventDefault(); // preserve textarea focus & selection
          handleVirtualKey(k);
        });
        if (k.cls === 'shift-key') {
          btn.addEventListener('dblclick', (e) => {
            e.preventDefault();
            shiftLocked = !shiftLocked;
            shiftOn = shiftLocked;
            updateKeyLabels();
            showToast(shiftLocked ? 'Shift Locked ON' : 'Shift Lock OFF');
          });
        }
        rowEl.appendChild(btn);
      });
      deck.appendChild(rowEl);
    });

    $('#symbolsGrid').innerHTML = EXTRA_SYMBOLS.map((sym) => `
      <button type="button" class="sym-key" data-sym="${sym}" aria-label="Insert symbol ${sym}">${sym}</button>
    `).join('');

    $$('#symbolsGrid .sym-key').forEach((btn) => {
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        playClick(false);
        insertAtCursor(btn.dataset.sym);
        $('#lastKeyDisplay').textContent = `Last key: ${btn.dataset.sym}`;
      });
    });

    updateKeyLabels();
  }

  function updateKeyLabels() {
    const upper = effectiveUpper();
    const shifted = shiftOn || shiftLocked;

    ROWS.flat().forEach((k) => {
      const btn = $(`.key[data-code="${k.code}"]`);
      if (!btn) return;
      if (k.alpha) {
        btn.querySelector('.main-label').textContent = upper ? k.shift : k.label;
      } else if (!k.mod && k.shift) {
        const sub = btn.querySelector('.sub-label');
        const main = btn.querySelector('.main-label');
        sub.textContent = shifted ? k.label : k.shift;
        main.textContent = shifted ? k.shift : k.label;
      }
      if (k.code === 'CapsLock') btn.classList.toggle('active-mod', capsOn);
      if (k.cls === 'shift-key') btn.classList.toggle('active-mod', shifted);
    });

    $('#ledCaps').classList.toggle('on', capsOn);
    $('#ledShift').classList.toggle('on', shiftOn && !shiftLocked);
    $('#ledShiftLock').classList.toggle('on', shiftLocked);
  }

  function insertAtCursor(str) {
    area.focus();
    const start = area.selectionStart ?? area.value.length;
    const end = area.selectionEnd ?? area.value.length;
    const before = area.value.slice(0, start);
    const after = area.value.slice(end);
    area.value = before + str + after;
    const nextPos = start + str.length;
    area.setSelectionRange(nextPos, nextPos);
    updateStats();
    savePrefs();
  }

  function handleBackspace() {
    area.focus();
    const start = area.selectionStart ?? area.value.length;
    const end = area.selectionEnd ?? area.value.length;
    if (start !== end) {
      area.value = area.value.slice(0, start) + area.value.slice(end);
      area.setSelectionRange(start, start);
    } else if (start > 0) {
      area.value = area.value.slice(0, start - 1) + area.value.slice(end);
      area.setSelectionRange(start - 1, start - 1);
    }
    updateStats();
    savePrefs();
  }

  function moveCursor(delta) {
    area.focus();
    const pos = Math.max(0, Math.min(area.value.length, (area.selectionStart ?? 0) + delta));
    area.setSelectionRange(pos, pos);
    updateStats();
  }

  function handleVirtualKey(k) {
    playClick(Boolean(k.mod));
    flashKey(k.code);

    switch (k.code) {
      case 'Backspace':
        handleBackspace();
        $('#lastKeyDisplay').textContent = 'Last key: Backspace';
        break;
      case 'Enter':
        insertAtCursor('\n');
        $('#lastKeyDisplay').textContent = 'Last key: Enter';
        break;
      case 'Tab':
        insertAtCursor('\t');
        $('#lastKeyDisplay').textContent = 'Last key: Tab';
        break;
      case 'Space':
        insertAtCursor(' ');
        $('#lastKeyDisplay').textContent = 'Last key: Space';
        break;
      case 'CapsLock':
        capsOn = !capsOn;
        updateKeyLabels();
        $('#lastKeyDisplay').textContent = `Caps Lock: ${capsOn ? 'ON' : 'OFF'}`;
        break;
      case 'ShiftLeft':
      case 'ShiftRight':
        if (shiftLocked) {
          shiftLocked = false;
          shiftOn = false;
        } else {
          shiftOn = !shiftOn;
        }
        updateKeyLabels();
        $('#lastKeyDisplay').textContent = `Shift: ${shiftOn ? 'ON' : 'OFF'}`;
        break;
      case 'SymbolsKey':
        toggleSymbols();
        break;
      case 'ArrowLeft':
        moveCursor(-1);
        $('#lastKeyDisplay').textContent = 'Last key: ←';
        break;
      case 'ArrowRight':
        moveCursor(1);
        $('#lastKeyDisplay').textContent = 'Last key: →';
        break;
      case 'DeleteAll':
        clearText();
        break;
      default: {
        const out = k.alpha
          ? (effectiveUpper() ? k.shift : k.label)
          : (shiftOn || shiftLocked ? k.shift : k.label);
        insertAtCursor(out);
        $('#lastKeyDisplay').textContent = `Last key: ${out}`;
        if (shiftOn && !shiftLocked) {
          shiftOn = false;
          updateKeyLabels();
        }
      }
    }
  }

  function flashKey(code) {
    const btn = $(`.key[data-code="${code}"]`);
    if (!btn) return;
    btn.classList.add('pressed');
    setTimeout(() => btn.classList.remove('pressed'), 120);
  }

  function toggleSymbols() {
    const tray = $('#symbolsTray');
    const isHidden = tray.hidden;
    tray.hidden = !isHidden;
    $('#symbolsToggleBtn').setAttribute('aria-pressed', String(isHidden));
  }

  function updateStats() {
    const text = area.value;
    $('#statChars').textContent = text.length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    $('#statWords').textContent = words;
    $('#statLines').textContent = text.split('\n').length;

    const pos = area.selectionStart ?? text.length;
    const before = text.slice(0, pos).split('\n');
    const ln = before.length;
    const col = before[before.length - 1].length + 1;
    $('#statCursor').textContent = `Ln ${ln}, Col ${col}`;
  }

  function clearText() {
    if (!area.value) return;
    lastDeletedText = area.value;
    area.value = '';
    updateStats();
    savePrefs();
    showToast('Cleared text — click Clear again to undo.');
    area.focus();
  }

  function applyTheme(theme) {
    prefs.theme = theme;
    document.body.dataset.theme = theme;
    $$('.theme-btn').forEach((b) => b.classList.toggle('active', b.dataset.setTheme === theme));
    savePrefs();
  }

  function bindEvents() {
    area.addEventListener('input', () => { updateStats(); savePrefs(); });
    area.addEventListener('click', updateStats);
    area.addEventListener('keyup', updateStats);

    // Physical keyboard sync
    document.addEventListener('keydown', (e) => {
      const btn = $(`.key[data-code="${e.code}"]`);
      if (btn) btn.classList.add('pressed');
      if (e.code === 'CapsLock') {
        capsOn = e.getModifierState ? e.getModifierState('CapsLock') : !capsOn;
        updateKeyLabels();
      }
      if (e.key === 'Shift') {
        shiftOn = true;
        updateKeyLabels();
      }
      if (e.key.length === 1 || ['Backspace', 'Enter', 'Tab'].includes(e.key)) {
        $('#lastKeyDisplay').textContent = `Last key: ${e.key === ' ' ? 'Space' : e.key}`;
      }
    });

    document.addEventListener('keyup', (e) => {
      const btn = $(`.key[data-code="${e.code}"]`);
      if (btn) btn.classList.remove('pressed');
      if (e.key === 'Shift' && !shiftLocked) {
        shiftOn = false;
        updateKeyLabels();
      }
      updateStats();
    });

    // Theme picker
    $$('.theme-btn').forEach((b) => b.addEventListener('click', () => applyTheme(b.dataset.setTheme)));

    // Sound toggle
    $('#soundToggleBtn').addEventListener('click', () => {
      prefs.sound = !prefs.sound;
      $('#soundToggleBtn').setAttribute('aria-pressed', String(prefs.sound));
      $('#soundIcon').textContent = prefs.sound ? '🔊' : '🔇';
      savePrefs();
      showToast(prefs.sound ? 'Click audio enabled' : 'Click audio muted');
    });

    $('#symbolsToggleBtn').addEventListener('click', toggleSymbols);

    $('#upperBtn').addEventListener('click', () => {
      area.value = area.value.toUpperCase();
      updateStats(); savePrefs();
      showToast('Converted to UPPERCASE');
    });
    $('#lowerBtn').addEventListener('click', () => {
      area.value = area.value.toLowerCase();
      updateStats(); savePrefs();
      showToast('Converted to lowercase');
    });

    $('#copyBtn').addEventListener('click', async () => {
      if (!area.value) { showToast('Nothing to copy yet'); return; }
      try {
        await navigator.clipboard.writeText(area.value);
        showToast('Copied text to clipboard!');
      } catch (_) {
        area.select();
        document.execCommand('copy');
        showToast('Copied text!');
      }
    });

    $('#downloadBtn').addEventListener('click', () => {
      if (!area.value) { showToast('Type something before exporting'); return; }
      const blob = new Blob([area.value], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `keycraft-note-${new Date().toISOString().slice(0, 10)}.txt`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Exported as .txt');
    });

    $('#clearBtn').addEventListener('click', () => {
      if (!area.value && lastDeletedText) {
        area.value = lastDeletedText;
        lastDeletedText = '';
        updateStats(); savePrefs();
        showToast('Restored cleared text');
      } else {
        clearText();
      }
    });
  }

  area.value = prefs.text;
  applyTheme(prefs.theme);
  $('#soundToggleBtn').setAttribute('aria-pressed', String(prefs.sound));
  $('#soundIcon').textContent = prefs.sound ? '🔊' : '🔇';
  buildKeyboard();
  bindEvents();
  updateStats();
})();
