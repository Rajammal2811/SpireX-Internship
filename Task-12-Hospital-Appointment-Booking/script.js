(() => {
  'use strict';

  const STORAGE_KEY = 'carepulse_appointments_v1';

  const TIME_SLOTS = ['09:00 AM', '09:30 AM', '10:30 AM', '11:30 AM', '02:00 PM', '03:00 PM', '04:30 PM', '05:30 PM'];

  const DOCTORS = [
    { id: 'doc-1', name: 'Dr. Kavitha Raman', spec: 'Cardiology', exp: '14 yrs', rating: 4.9, fee: 85, availability: 'Today', langs: 'English, Tamil', edu: 'MD Cardiology · AIIMS', color: '#0f766e', bio: 'Specializes in preventive cardiology, ECG interpretation, and hypertension wellness plans.' },
    { id: 'doc-2', name: 'Dr. Aarav Mehta', spec: 'Dermatology', exp: '9 yrs', rating: 4.8, fee: 65, availability: 'Today', langs: 'English, Hindi', edu: 'MD Dermatology · CMC', color: '#0284c7', bio: 'Focused on clinical skincare, eczema management, and pediatric dermatology consultations.' },
    { id: 'doc-3', name: 'Dr. Elena Rostova', spec: 'Neurology', exp: '12 yrs', rating: 4.9, fee: 95, availability: 'Tomorrow', langs: 'English', edu: 'DM Neurology', color: '#4f46e5', bio: 'Treats migraine disorders, sleep neurology, and peripheral nerve conditions.' },
    { id: 'doc-4', name: 'Dr. Vikram Nair', spec: 'Orthopedics', exp: '16 yrs', rating: 4.8, fee: 80, availability: 'Today', langs: 'English, Malayalam', edu: 'MS Orthopedics', color: '#b45309', bio: 'Sports injury rehabilitation, joint mobility assessments, and posture therapy.' },
    { id: 'doc-5', name: 'Dr. Priya Deshmukh', spec: 'Pediatrics', exp: '11 yrs', rating: 4.95, fee: 60, availability: 'Today', langs: 'English, Marathi', edu: 'MD Pediatrics', color: '#be185d', bio: 'Dedicated to child nutrition, immunization guidance, and adolescent preventive care.' },
    { id: 'doc-6', name: 'Dr. Samuel Okafor', spec: 'General Medicine', exp: '10 yrs', rating: 4.85, fee: 50, availability: 'Today', langs: 'English', edu: 'MBBS, MD Internal Med', color: '#059669', bio: 'Primary care physician for routine checkups, metabolic screening, and lifestyle medicine.' },
    { id: 'doc-7', name: 'Dr. Meera Iyer', spec: 'Cardiology', exp: '8 yrs', rating: 4.75, fee: 75, availability: 'Tomorrow', langs: 'English, Tamil', edu: 'DNB Cardiology', color: '#0e7490', bio: 'Cardiac rehabilitation and non-invasive diagnostic echocardiography specialist.' },
    { id: 'doc-8', name: 'Dr. Rohan Kapoor', spec: 'General Medicine', exp: '7 yrs', rating: 4.8, fee: 55, availability: 'Tomorrow', langs: 'English, Hindi', edu: 'MD Family Medicine', color: '#4338ca', bio: 'Comprehensive adult health checkups, travel immunizations, and acute care.' }
  ];

  function avatarSvg(doc) {
    const initials = doc.name.replace(/^Dr\.\s*/, '').split(' ').map((w) => w[0]).slice(0, 2).join('');
    return `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" fill="${doc.color}"/><circle cx="40" cy="30" r="14" fill="#ffffff" opacity="0.28"/><path d="M16 74c2-15 13-24 24-24s22 9 24 24" fill="#ffffff" opacity="0.22"/><text x="40" y="48" fill="#ffffff" font-family="sans-serif" font-size="22" font-weight="800" text-anchor="middle">${initials}</text></svg>`;
  }

  let appointments = loadAppointments();
  let activeSpec = 'All';
  let histFilter = 'All';
  let selectedSlot = '';

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  function esc(str) {
    return String(str ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function loadAppointments() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) return arr;
      }
    } catch (_) {}
    return [
      {
        ref: 'CP-40128',
        doctorId: 'doc-1',
        doctorName: 'Dr. Kavitha Raman',
        spec: 'Cardiology',
        date: todayPlus(2),
        slot: '10:30 AM',
        visitType: 'In-Person Visit',
        visitorName: 'Sample Visitor One',
        ageGroup: 'Adult (18–59)',
        phone: '+91 90000 11111',
        email: 'sample.one@example.com',
        reason: 'Routine annual wellness consultation',
        fee: 85,
        status: 'Confirmed'
      }
    ];
  }

  function saveAppointments() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments)); } catch (_) {}
    updateHistoryBadge();
  }

  function todayPlus(days = 0) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  }

  function toast(msg) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    $('#toastWrap').appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 220); }, 2500);
  }

  function switchTab(tab) {
    $$('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    $$('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${tab}`));
    $('#navLinks').classList.remove('open');
    $('#menuToggleBtn').setAttribute('aria-expanded', 'false');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (tab === 'book') { renderSlots(); renderSideSummary(); }
    if (tab === 'history') renderHistory();
  }

  function updateHistoryBadge() {
    $('#historyCount').textContent = appointments.filter((a) => a.status === 'Confirmed').length;
  }

  function renderDoctors() {
    const q = ($('#docSearchInput').value || '').trim().toLowerCase();
    const avail = $('#availabilityFilter').value;

    const list = DOCTORS.filter((d) => {
      if (activeSpec !== 'All' && d.spec !== activeSpec) return false;
      if (avail !== 'all' && d.availability !== avail) return false;
      if (q && !`${d.name} ${d.spec} ${d.langs} ${d.bio}`.toLowerCase().includes(q)) return false;
      return true;
    });

    $('#doctorCountLabel').textContent = `Showing ${list.length} of ${DOCTORS.length} specialists`;
    $('#doctorsEmpty').hidden = list.length > 0;
    $('#doctorsGrid').hidden = list.length === 0;

    $('#doctorsGrid').innerHTML = list.map((d) => `
      <article class="doc-card">
        <div class="doc-top">
          <div class="doc-avatar">${avatarSvg(d)}</div>
          <div>
            <h3>${esc(d.name)}</h3>
            <span class="doc-spec">${esc(d.spec)}</span>
          </div>
        </div>
        <span class="avail-tag ${d.availability === 'Today' ? 'avail-today' : 'avail-next'}">
          ${d.availability === 'Today' ? '● Available Today' : '○ Next-Day Slot'}
        </span>
        <p class="muted" style="margin:0;font-size:13px">${esc(d.bio)}</p>
        <div class="doc-meta">
          <span>★ ${d.rating} · ${esc(d.exp)}</span>
          <strong>$${d.fee} visit</strong>
        </div>
        <div class="doc-actions">
          <button class="btn btn-outline" data-doc-info="${d.id}">Profile</button>
          <button class="btn btn-teal" data-book-doc="${d.id}">Book Slot</button>
        </div>
      </article>
    `).join('');
  }

  function openDoctorModal(id) {
    const d = DOCTORS.find((x) => x.id === id);
    if (!d) return;
    $('#doctorModalBody').innerHTML = `
      <div style="display:flex;gap:14px;align-items:center;margin-bottom:16px">
        <div class="doc-avatar" style="width:68px;height:68px">${avatarSvg(d)}</div>
        <div>
          <h2 id="docModalName" style="margin:0;font-size:21px">${esc(d.name)}</h2>
          <div class="doc-spec">${esc(d.spec)} · ${esc(d.edu)}</div>
          <div class="muted" style="font-size:12.5px">★ ${d.rating} · ${esc(d.exp)} experience</div>
        </div>
      </div>
      <p style="margin:0 0 14px">${esc(d.bio)}</p>
      <div class="doc-meta" style="margin-bottom:16px">
        <span>Languages: <strong>${esc(d.langs)}</strong></span>
        <span>Consultation Fee: <strong>$${d.fee} (Demo)</strong></span>
      </div>
      <button class="btn btn-teal" style="width:100%" id="modalBookBtn">Book with ${esc(d.name)}</button>
    `;
    $('#modalBookBtn').addEventListener('click', () => {
      $('#doctorModal').hidden = true;
      startBookingFor(d.id);
    });
    $('#doctorModal').hidden = false;
  }

  function populateDoctorSelect() {
    $('#bkDoctor').innerHTML = DOCTORS.map((d) => `<option value="${d.id}">${esc(d.name)} — ${esc(d.spec)} ($${d.fee})</option>`).join('');
  }

  function startBookingFor(docId) {
    $('#bkDoctor').value = docId;
    selectedSlot = '';
    switchTab('book');
  }

  function isSlotBooked(docId, date, slot) {
    return appointments.some((a) => a.status === 'Confirmed' && a.doctorId === docId && a.date === date && a.slot === slot);
  }

  function renderSlots() {
    const docId = $('#bkDoctor').value;
    const date = $('#bkDate').value;
    $('#slotGrid').innerHTML = TIME_SLOTS.map((slot) => {
      const taken = isSlotBooked(docId, date, slot);
      const active = selectedSlot === slot && !taken;
      return `<button type="button" class="slot-btn ${active ? 'active' : ''}" data-slot="${slot}" ${taken ? 'disabled title="Already booked"' : ''}>${slot}</button>`;
    }).join('');
  }

  function renderSideSummary() {
    const d = DOCTORS.find((x) => x.id === $('#bkDoctor').value) || DOCTORS[0];
    const date = $('#bkDate').value || 'Not selected';
    $('#bookingSideSummary').innerHTML = `
      <span class="eyebrow">Appointment Summary</span>
      <div style="display:flex;gap:12px;align-items:center;margin:10px 0 14px">
        <div class="doc-avatar">${avatarSvg(d)}</div>
        <div>
          <strong>${esc(d.name)}</strong>
          <div class="doc-spec">${esc(d.spec)}</div>
        </div>
      </div>
      <div style="border-top:1px solid var(--border);padding-top:12px;font-size:13.5px;display:flex;flex-direction:column;gap:7px">
        <div style="display:flex;justify-content:space-between"><span class="muted">Date</span><strong>${esc(date)}</strong></div>
        <div style="display:flex;justify-content:space-between"><span class="muted">Time Slot</span><strong>${esc(selectedSlot || 'Select a slot')}</strong></div>
        <div style="display:flex;justify-content:space-between"><span class="muted">Mode</span><strong>${esc($('#bkVisitType').value)}</strong></div>
        <div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px dashed var(--border)"><span class="muted">Consultation Fee</span><strong>$${d.fee} (Demo)</strong></div>
      </div>
    `;
  }

  function handleBookingSubmit(e) {
    e.preventDefault();
    const errIds = ['#errBkDoctor', '#errBkDate', '#errBkSlot', '#errBkName', '#errBkPhone', '#errBkEmail', '#errBkConsent'];
    errIds.forEach((s) => ($(s).textContent = ''));

    const docId = $('#bkDoctor').value;
    const doc = DOCTORS.find((d) => d.id === docId);
    const date = $('#bkDate').value;
    const visitType = $('#bkVisitType').value;
    const name = $('#bkName').value.trim();
    const ageGroup = $('#bkAge').value;
    const phone = $('#bkPhone').value.trim();
    const email = $('#bkEmail').value.trim();
    const reason = $('#bkReason').value.trim() || 'General consultation';
    const consented = $('#bkConsent').checked;

    let ok = true;
    if (!doc) { $('#errBkDoctor').textContent = 'Select a doctor.'; ok = false; }
    if (!date || date < todayPlus(0)) { $('#errBkDate').textContent = 'Select today or a future date.'; ok = false; }
    if (!selectedSlot || isSlotBooked(docId, date, selectedSlot)) { $('#errBkSlot').textContent = 'Please select an available time slot.'; ok = false; }
    if (name.length < 2) { $('#errBkName').textContent = 'Enter a sample visitor name.'; ok = false; }
    if (phone.replace(/\D/g, '').length < 7) { $('#errBkPhone').textContent = 'Enter a valid sample phone number.'; ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $('#errBkEmail').textContent = 'Enter a valid sample email.'; ok = false; }
    if (!consented) { $('#errBkConsent').textContent = 'Please confirm demo/sample data usage.'; ok = false; }
    if (!ok) return;

    const ref = 'CP-' + Math.floor(10000 + Math.random() * 90000);
    const record = {
      ref,
      doctorId: doc.id,
      doctorName: doc.name,
      spec: doc.spec,
      date,
      slot: selectedSlot,
      visitType,
      visitorName: name,
      ageGroup,
      phone,
      email,
      reason,
      fee: doc.fee,
      status: 'Confirmed'
    };

    appointments.unshift(record);
    saveAppointments();
    $('#bookingForm').reset();
    $('#bkDate').value = todayPlus(1);
    $('#bkDoctor').value = doc.id;
    selectedSlot = '';
    renderSlots();
    renderSideSummary();

    $('#confirmBody').innerHTML = `
      <div style="width:58px;height:58px;border-radius:50%;background:var(--success-soft);color:var(--success);font-size:30px;display:grid;place-items:center;margin:0 auto 12px">✓</div>
      <h2 id="confTitle" style="margin:0 0 6px">Appointment Confirmed</h2>
      <p class="muted" style="margin-top:0">Reference: <strong>${esc(ref)}</strong></p>
      <div style="background:var(--surface-alt);border-radius:12px;padding:12px 14px;text-align:left;font-size:13px;margin:14px 0">
        <div><strong>Doctor:</strong> ${esc(record.doctorName)} (${esc(record.spec)})</div>
        <div><strong>Date &amp; Time:</strong> ${esc(record.date)} at ${esc(record.slot)}</div>
        <div><strong>Visitor:</strong> ${esc(record.visitorName)}</div>
        <div><strong>Mode:</strong> ${esc(record.visitType)}</div>
      </div>
      <div style="display:flex;gap:8px;justify-content:center">
        <button class="btn btn-outline" data-close="confirmModal">Close</button>
        <button class="btn btn-teal" id="goHistoryBtn">View History</button>
      </div>
    `;
    $('#goHistoryBtn').addEventListener('click', () => {
      $('#confirmModal').hidden = true;
      switchTab('history');
    });
    $('#confirmModal').hidden = false;
    toast(`Booked ${ref} with ${doc.name}`);
  }

  function renderHistory() {
    const list = appointments.filter((a) => histFilter === 'All' || a.status === histFilter);
    $('#historyEmpty').hidden = list.length > 0;
    $('#historyList').hidden = list.length === 0;
    $('#historyList').innerHTML = list.map((a) => `
      <article class="hist-card">
        <div>
          <div class="hist-ref">${esc(a.ref)} <span class="status-pill ${a.status === 'Confirmed' ? 'status-confirmed' : 'status-cancelled'}">${esc(a.status)}</span></div>
          <h3 style="margin:4px 0">${esc(a.doctorName)} · <span class="muted" style="font-weight:500">${esc(a.spec)}</span></h3>
          <div class="muted" style="font-size:13px">📅 ${esc(a.date)} at ${esc(a.slot)} · ${esc(a.visitType)} · Visitor: ${esc(a.visitorName)}</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <strong>$${a.fee}</strong>
          ${a.status === 'Confirmed' ? `<button class="btn btn-outline" style="color:var(--danger);border-color:#fecaca" data-cancel-appt="${esc(a.ref)}">Cancel</button>` : ''}
        </div>
      </article>
    `).join('');
  }

  // Events
  $$('.nav-btn').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));
  $('#quickBookNavBtn').addEventListener('click', () => switchTab('book'));
  $('#menuToggleBtn').addEventListener('click', () => {
    const open = $('#navLinks').classList.toggle('open');
    $('#menuToggleBtn').setAttribute('aria-expanded', String(open));
  });

  document.body.addEventListener('click', (e) => {
    const docInfo = e.target.closest('[data-doc-info]');
    if (docInfo) { openDoctorModal(docInfo.dataset.docInfo); return; }

    const bookDoc = e.target.closest('[data-book-doc]');
    if (bookDoc) { startBookingFor(bookDoc.dataset.bookDoc); return; }

    const goto = e.target.closest('[data-goto-tab]');
    if (goto) { switchTab(goto.dataset.gotoTab); return; }

    const slotBtn = e.target.closest('[data-slot]');
    if (slotBtn) {
      selectedSlot = slotBtn.dataset.slot;
      renderSlots();
      renderSideSummary();
      return;
    }

    const cancelAppt = e.target.closest('[data-cancel-appt]');
    if (cancelAppt) {
      const a = appointments.find((x) => x.ref === cancelAppt.dataset.cancelAppt);
      if (a) {
        a.status = 'Cancelled';
        saveAppointments();
        renderHistory();
        renderSlots();
        toast(`Cancelled ${a.ref}`);
      }
      return;
    }

    const cl = e.target.closest('[data-close]');
    if (cl) $('#' + cl.dataset.close).hidden = true;
  });

  $$('.modal-backdrop').forEach((bd) => bd.addEventListener('click', (e) => { if (e.target === bd) bd.hidden = true; }));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') $$('.modal-backdrop').forEach((m) => (m.hidden = true));
  });

  $('#docSearchInput').addEventListener('input', renderDoctors);
  $('#availabilityFilter').addEventListener('change', renderDoctors);
  $$('#specPills .pill').forEach((p) => {
    p.addEventListener('click', () => {
      activeSpec = p.dataset.spec;
      $$('#specPills .pill').forEach((x) => x.classList.toggle('active', x === p));
      renderDoctors();
    });
  });
  $('#resetDoctorsBtn').addEventListener('click', () => {
    $('#docSearchInput').value = '';
    $('#availabilityFilter').value = 'all';
    activeSpec = 'All';
    $$('#specPills .pill').forEach((x) => x.classList.toggle('active', x.dataset.spec === 'All'));
    renderDoctors();
  });

  $$('#histFilters .pill').forEach((p) => {
    p.addEventListener('click', () => {
      histFilter = p.dataset.histFilter;
      $$('#histFilters .pill').forEach((x) => x.classList.toggle('active', x === p));
      renderHistory();
    });
  });

  $('#bkDoctor').addEventListener('change', () => { selectedSlot = ''; renderSlots(); renderSideSummary(); });
  $('#bkDate').addEventListener('change', () => { selectedSlot = ''; renderSlots(); renderSideSummary(); });
  $('#bkVisitType').addEventListener('change', renderSideSummary);
  $('#bookingForm').addEventListener('submit', handleBookingSubmit);

  populateDoctorSelect();
  $('#bkDate').min = todayPlus(0);
  $('#bkDate').value = todayPlus(1);
  updateHistoryBadge();
  renderDoctors();
  renderSlots();
  renderSideSummary();
})();
