(() => {
  'use strict';

  const STORAGE_KEY = 'launchpad_interns_v1';

  const DEFAULT_INTERNSHIPS = [
    {
      id: 'int-1',
      role: 'Frontend Engineering Intern',
      company: 'PixelForge Cloud',
      category: 'Engineering',
      mode: 'Remote',
      location: 'Remote (India)',
      stipend: 650,
      duration: '4 Months',
      color: '#4f46e5',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'Accessibility'],
      desc: 'Build responsive dashboard components, optimize page speed, and collaborate closely with product designers.',
      perks: ['Flexible hours', '1:1 engineering mentorship', 'Pre-placement offer opportunity']
    },
    {
      id: 'int-2',
      role: 'UI/UX Product Design Intern',
      company: 'KiteStudio',
      category: 'Design',
      mode: 'Hybrid',
      location: 'Bengaluru',
      stipend: 550,
      duration: '3 Months',
      color: '#db2777',
      skills: ['Figma', 'Wireframing', 'Design Systems', 'User Research'],
      desc: 'Design clean mobile and web user flows, maintain token libraries, and run usability sessions.',
      perks: ['Design critique sessions', 'Certificate of completion', 'MacBook setup']
    },
    {
      id: 'int-3',
      role: 'Data & Analytics Intern',
      company: 'MetricWave AI',
      category: 'Data & AI',
      mode: 'Remote',
      location: 'Remote',
      stipend: 750,
      duration: '6 Months',
      color: '#0284c7',
      skills: ['Python', 'SQL', 'Data Visualization', 'Statistics'],
      desc: 'Analyze product telemetry, build KPI dashboards, and automate weekly reporting pipelines.',
      perks: ['Cloud credits', 'Research stipend', 'Flexible schedule']
    },
    {
      id: 'int-4',
      role: 'Full-Stack Web Intern',
      company: 'SpireX Labs',
      category: 'Engineering',
      mode: 'Hybrid',
      location: 'Chennai',
      stipend: 700,
      duration: '4 Months',
      color: '#6d28d9',
      skills: ['JavaScript', 'REST APIs', 'Git', 'SQL'],
      desc: 'Develop end-to-end student web modules, write clean modular JavaScript, and ship weekly milestones.',
      perks: ['Code reviews', 'Internship letter', 'PPO pathway']
    },
    {
      id: 'int-5',
      role: 'Growth & Content Marketing Intern',
      company: 'BrightLeaf Media',
      category: 'Marketing',
      mode: 'Remote',
      location: 'Remote',
      stipend: 350,
      duration: '3 Months',
      color: '#d97706',
      skills: ['SEO', 'Copywriting', 'Social Analytics', 'Canva'],
      desc: 'Craft product launch stories, manage weekly newsletter campaigns, and track engagement metrics.',
      perks: ['Portfolio pieces', 'Flexible hours', 'Performance bonus']
    },
    {
      id: 'int-6',
      role: 'Machine Learning Research Intern',
      company: 'DeepSight Systems',
      category: 'Data & AI',
      mode: 'On-site',
      location: 'Hyderabad',
      stipend: 950,
      duration: '6 Months',
      color: '#0f766e',
      skills: ['Python', 'PyTorch', 'Linear Algebra', 'NLP'],
      desc: 'Benchmark lightweight document classification models and prepare reproducible evaluation notebooks.',
      perks: ['GPU cluster access', 'Paper co-authorship', 'Relocation support']
    },
    {
      id: 'int-7',
      role: 'QA & Web Automation Intern',
      company: 'VeriFlow Tech',
      category: 'Engineering',
      mode: 'Remote',
      location: 'Remote',
      stipend: 480,
      duration: '3 Months',
      color: '#059669',
      skills: ['JavaScript', 'Browser Testing', 'Bug Reporting', 'Git'],
      desc: 'Create repeatable test plans, verify responsive UI layouts, and document regression issues.',
      perks: ['ISTQB study support', 'Remote setup allowance']
    },
    {
      id: 'int-8',
      role: 'Brand & Visual Design Intern',
      company: 'Atelier North',
      category: 'Design',
      mode: 'On-site',
      location: 'Mumbai',
      stipend: 500,
      duration: '4 Months',
      color: '#be123c',
      skills: ['Typography', 'SVG Illustration', 'Brand Identity', 'CSS'],
      desc: 'Create campaign visuals, editorial illustrations, and interactive landing page assets.',
      perks: ['Studio access', 'Creative workshops']
    }
  ];

  const DEFAULT_PROFILE = {
    name: 'Rajammal S.',
    email: 'rajammal.student@example.edu',
    college: 'SpireX Institute of Technology',
    degree: 'B.E. Computer Science',
    gradYear: '2026',
    portfolio: 'https://github.com/Rajammal2811',
    skills: 'HTML5, CSS3, JavaScript, Responsive UI, Git',
    bio: 'Final-year undergraduate passionate about frontend engineering, clean user interfaces, and accessible web applications.'
  };

  const DEFAULT_APPS = [
    {
      id: 'app-1',
      internId: 'int-1',
      role: 'Frontend Engineering Intern',
      company: 'PixelForge Cloud',
      applicantName: 'Rajammal S.',
      applicantEmail: 'rajammal.student@example.edu',
      link: 'https://github.com/Rajammal2811',
      avail: 'Immediately',
      note: 'Built multiple responsive HTML/CSS/JS web applications with clean UX and zero external bloat.',
      appliedOn: '2026-12-20',
      status: 'Shortlisted'
    },
    {
      id: 'app-2',
      internId: 'int-4',
      role: 'Full-Stack Web Intern',
      company: 'SpireX Labs',
      applicantName: 'Rajammal S.',
      applicantEmail: 'rajammal.student@example.edu',
      link: 'https://github.com/Rajammal2811',
      avail: 'Immediately',
      note: 'Completed 10+ structured frontend tasks covering REST APIs, state persistence, and UI systems.',
      appliedOn: '2026-12-24',
      status: 'Under Review'
    }
  ];

  let state = loadState();
  let activeCat = 'All';

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  function esc(str) {
    return String(str ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          internships: Array.isArray(p.internships) ? p.internships : JSON.parse(JSON.stringify(DEFAULT_INTERNSHIPS)),
          saved: Array.isArray(p.saved) ? p.saved : ['int-2'],
          apps: Array.isArray(p.apps) ? p.apps : JSON.parse(JSON.stringify(DEFAULT_APPS)),
          profile: p.profile && p.profile.name ? p.profile : { ...DEFAULT_PROFILE }
        };
      }
    } catch (_) {}
    return {
      internships: JSON.parse(JSON.stringify(DEFAULT_INTERNSHIPS)),
      saved: ['int-2'],
      apps: JSON.parse(JSON.stringify(DEFAULT_APPS)),
      profile: { ...DEFAULT_PROFILE }
    };
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    updateCounts();
  }

  function toast(msg) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    $('#toastWrap').appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 220); }, 2400);
  }

  function updateCounts() {
    $('#savedCount').textContent = state.saved.length;
    $('#appsCount').textContent = state.apps.length;
  }

  function switchTab(tab) {
    $$('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    $$('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${tab}`));
    $('#navLinks').classList.remove('open');
    $('#menuBtn').setAttribute('aria-expanded', 'false');
    if (tab === 'saved') renderSaved();
    if (tab === 'applications') renderApplications();
    if (tab === 'profile') renderProfile();
    if (tab === 'admin') renderAdmin();
  }

  function isApplied(internId) {
    return state.apps.some((a) => a.internId === internId);
  }

  function internCardHTML(item) {
    const saved = state.saved.includes(item.id);
    const applied = isApplied(item.id);
    const initials = item.company.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
    return `
      <article class="intern-card">
        <div class="ic-top">
          <div class="comp-badge">
            <div class="comp-logo" style="background:${esc(item.color)}">${esc(initials)}</div>
            <div>
              <h3 data-detail="${esc(item.id)}">${esc(item.role)}</h3>
              <div class="comp-name">${esc(item.company)} · ${esc(item.location)}</div>
            </div>
          </div>
          <button class="save-btn ${saved ? 'saved' : ''}" data-save="${esc(item.id)}" aria-label="${saved ? 'Remove bookmark' : 'Bookmark internship'}">
            ${saved ? '★' : '☆'}
          </button>
        </div>

        <div class="meta-tags">
          <span class="m-tag">${esc(item.category)}</span>
          <span class="m-tag">${esc(item.mode)}</span>
          <span class="m-tag">${esc(item.duration)}</span>
        </div>

        <p class="muted" style="margin:0;font-size:13px">${esc(item.desc)}</p>

        <div class="meta-tags">
          ${(item.skills || []).slice(0, 4).map((s) => `<span class="skill-tag">${esc(s)}</span>`).join('')}
        </div>

        <div class="ic-foot">
          <div class="stipend">$${item.stipend}<small>/mo</small></div>
          <div style="display:flex;gap:6px">
            <button class="btn btn-outline" style="padding:7px 12px;font-size:12.5px" data-detail="${esc(item.id)}">Details</button>
            <button class="btn btn-violet" style="padding:7px 13px;font-size:12.5px" data-apply="${esc(item.id)}" ${applied ? 'disabled style="opacity:0.55;cursor:not-allowed"' : ''}>
              ${applied ? 'Applied ✓' : 'Apply'}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderExplore() {
    const q = ($('#searchInput').value || '').trim().toLowerCase();
    const mode = $('#modeFilter').value;
    const minStipend = Number($('#stipendFilter').value) || 0;

    const list = state.internships.filter((i) => {
      if (activeCat !== 'All' && i.category !== activeCat) return false;
      if (mode !== 'all' && i.mode !== mode) return false;
      if (i.stipend < minStipend) return false;
      if (q && !`${i.role} ${i.company} ${i.category} ${i.location} ${(i.skills || []).join(' ')}`.toLowerCase().includes(q)) return false;
      return true;
    });

    $('#internCountLabel').textContent = `Showing ${list.length} of ${state.internships.length} opportunities`;
    $('#internEmpty').hidden = list.length > 0;
    $('#internGrid').hidden = list.length === 0;
    $('#internGrid').innerHTML = list.map(internCardHTML).join('');
  }

  function renderSaved() {
    const list = state.internships.filter((i) => state.saved.includes(i.id));
    $('#savedEmpty').hidden = list.length > 0;
    $('#savedGrid').hidden = list.length === 0;
    $('#savedGrid').innerHTML = list.map(internCardHTML).join('');
  }

  function statusClass(st) {
    if (st === 'Shortlisted') return 'st-shortlisted';
    if (st === 'Under Review') return 'st-review';
    if (st === 'Rejected') return 'st-rejected';
    return 'st-applied';
  }

  function renderApplications() {
    $('#appsEmpty').hidden = state.apps.length > 0;
    $('#appsList').hidden = state.apps.length === 0;
    $('#appsList').innerHTML = state.apps.map((a) => `
      <article class="app-row">
        <div>
          <span class="status-pill ${statusClass(a.status)}">${esc(a.status)}</span>
          <h3 style="margin:6px 0 3px">${esc(a.role)}</h3>
          <div class="muted" style="font-size:13px">${esc(a.company)} · Applied on ${esc(a.appliedOn)} · Availability: ${esc(a.avail)}</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <button class="btn btn-outline" style="padding:7px 12px;font-size:12.5px" data-detail="${esc(a.internId)}">View Role</button>
          <button class="btn btn-outline" style="padding:7px 12px;font-size:12.5px;color:var(--danger);border-color:#fecaca" data-withdraw="${esc(a.id)}">Withdraw</button>
        </div>
      </article>
    `).join('');
  }

  function renderProfile() {
    const p = state.profile;
    $('#pName').value = p.name || '';
    $('#pEmail').value = p.email || '';
    $('#pCollege').value = p.college || '';
    $('#pDegree').value = p.degree || '';
    $('#pGrad').value = p.gradYear || '2026';
    $('#pPortfolio').value = p.portfolio || '';
    $('#pSkills').value = p.skills || '';
    $('#pBio').value = p.bio || '';

    const skillsArr = (p.skills || '').split(',').map((s) => s.trim()).filter(Boolean);
    $('#profilePreviewCard').innerHTML = `
      <span class="eyebrow">Live Card Preview</span>
      <h3 style="margin:4px 0 2px">${esc(p.name)}</h3>
      <div class="muted" style="font-size:13px;margin-bottom:10px">${esc(p.degree)} · Class of ${esc(p.gradYear)}</div>
      <div style="font-size:13px;margin-bottom:12px">🏫 ${esc(p.college)}</div>
      <p class="muted" style="font-size:13px;margin:0 0 12px">${esc(p.bio)}</p>
      <div class="meta-tags" style="margin-bottom:12px">
        ${skillsArr.map((s) => `<span class="skill-tag">${esc(s)}</span>`).join('')}
      </div>
      ${p.portfolio ? `<div style="font-size:12.5px">🔗 <a href="${esc(p.portfolio)}" target="_blank" rel="noopener" style="color:var(--violet);font-weight:600">${esc(p.portfolio)}</a></div>` : ''}
    `;
  }

  function renderAdmin() {
    const totalApps = state.apps.length;
    const shortlisted = state.apps.filter((a) => a.status === 'Shortlisted').length;
    const avgStipend = state.internships.length
      ? Math.round(state.internships.reduce((s, i) => s + i.stipend, 0) / state.internships.length)
      : 0;

    $('#adminKpis').innerHTML = `
      <div class="kpi"><span>Open Internships</span><strong>${state.internships.length}</strong></div>
      <div class="kpi"><span>Total Applications</span><strong>${totalApps}</strong></div>
      <div class="kpi"><span>Shortlisted</span><strong>${shortlisted}</strong></div>
      <div class="kpi"><span>Average Stipend</span><strong>$${avgStipend}/mo</strong></div>
    `;

    const cats = ['Engineering', 'Design', 'Data & AI', 'Marketing'];
    const maxC = Math.max(1, ...cats.map((c) => state.internships.filter((i) => i.category === c).length));
    $('#adminCategoryBars').innerHTML = cats.map((c) => {
      const cnt = state.internships.filter((i) => i.category === c).length;
      return `
        <div>
          <div class="bar-head"><span>${c}</span><span>${cnt} roles</span></div>
          <div class="track"><div class="fill" style="width:${(cnt / maxC) * 100}%"></div></div>
        </div>
      `;
    }).join('');

    $('#adminAppsBody').innerHTML = state.apps.length ? state.apps.map((a) => `
      <tr>
        <td><strong>${esc(a.applicantName)}</strong><div class="muted" style="font-size:11.5px">${esc(a.applicantEmail)}</div></td>
        <td>${esc(a.role)}<div class="muted" style="font-size:11.5px">${esc(a.company)}</div></td>
        <td>${esc(a.appliedOn)}</td>
        <td>
          <select data-admin-status="${esc(a.id)}" aria-label="Status for ${esc(a.role)}">
            ${['Applied', 'Under Review', 'Shortlisted', 'Rejected'].map((st) => `<option ${a.status === st ? 'selected' : ''}>${st}</option>`).join('')}
          </select>
        </td>
      </tr>
    `).join('') : '<tr><td colspan="4" class="muted">No applications submitted yet.</td></tr>';
  }

  function openDetail(id) {
    const item = state.internships.find((i) => i.id === id);
    if (!item) return;
    const applied = isApplied(item.id);
    $('#detailBody').innerHTML = `
      <span class="eyebrow">${esc(item.category)} · ${esc(item.mode)}</span>
      <h2 id="detailTitle" style="margin:2px 0 4px">${esc(item.role)}</h2>
      <p class="muted" style="margin:0 0 16px">${esc(item.company)} · ${esc(item.location)} · ${esc(item.duration)} · <strong>$${item.stipend}/mo</strong></p>
      <p style="margin:0 0 16px">${esc(item.desc)}</p>
      <h4 style="margin:0 0 8px">Required Skills</h4>
      <div class="meta-tags" style="margin-bottom:16px">
        ${(item.skills || []).map((s) => `<span class="skill-tag">${esc(s)}</span>`).join('')}
      </div>
      <h4 style="margin:0 0 8px">Perks &amp; Benefits</h4>
      <ul style="margin:0 0 18px;padding-left:18px;color:var(--muted)">
        ${(item.perks || ['Mentorship & Certificate']).map((p) => `<li>${esc(p)}</li>`).join('')}
      </ul>
      <div style="display:flex;justify-content:flex-end;gap:8px">
        <button class="btn btn-outline" data-close="detailModal">Close</button>
        <button class="btn btn-violet" id="detailApplyBtn" ${applied ? 'disabled style="opacity:0.55"' : ''}>${applied ? 'Already Applied ✓' : 'Apply Now'}</button>
      </div>
    `;
    $('#detailApplyBtn').addEventListener('click', () => {
      $('#detailModal').hidden = true;
      openApply(item.id);
    });
    $('#detailModal').hidden = false;
  }

  function openApply(id) {
    const item = state.internships.find((i) => i.id === id);
    if (!item || isApplied(id)) return;
    $('#applyInternId').value = item.id;
    $('#applyTargetSummary').innerHTML = `Applying for <strong>${esc(item.role)}</strong> at <strong>${esc(item.company)}</strong> ($${item.stipend}/mo · ${esc(item.mode)})`;
    $('#apName').value = state.profile.name || '';
    $('#apEmail').value = state.profile.email || '';
    $('#apLink').value = state.profile.portfolio || '';
    $('#apNote').value = '';
    ['#eApName', '#eApEmail', '#eApLink', '#eApNote'].forEach((s) => ($(s).textContent = ''));
    $('#applyModal').hidden = false;
  }

  // Events
  $$('.nav-btn').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));
  $('#menuBtn').addEventListener('click', () => {
    const open = $('#navLinks').classList.toggle('open');
    $('#menuBtn').setAttribute('aria-expanded', String(open));
  });

  document.body.addEventListener('click', (e) => {
    const save = e.target.closest('[data-save]');
    if (save) {
      const id = save.dataset.save;
      const idx = state.saved.indexOf(id);
      if (idx === -1) { state.saved.push(id); toast('Internship saved'); }
      else { state.saved.splice(idx, 1); toast('Removed from saved'); }
      saveState(); renderExplore(); renderSaved();
      return;
    }

    const det = e.target.closest('[data-detail]');
    if (det) { openDetail(det.dataset.detail); return; }

    const app = e.target.closest('[data-apply]');
    if (app) { openApply(app.dataset.apply); return; }

    const wd = e.target.closest('[data-withdraw]');
    if (wd) {
      state.apps = state.apps.filter((a) => a.id !== wd.dataset.withdraw);
      saveState(); renderApplications(); renderExplore();
      toast('Application withdrawn');
      return;
    }

    const go = e.target.closest('[data-goto]');
    if (go) { switchTab(go.dataset.goto); return; }

    const cl = e.target.closest('[data-close]');
    if (cl) $('#' + cl.dataset.close).hidden = true;
  });

  $('#adminAppsBody').addEventListener('change', (e) => {
    const sel = e.target.closest('[data-admin-status]');
    if (!sel) return;
    const app = state.apps.find((a) => a.id === sel.dataset.adminStatus);
    if (app) {
      app.status = sel.value;
      saveState();
      renderAdmin();
      toast(`Status updated to ${sel.value}`);
    }
  });

  $$('.modal-backdrop').forEach((bd) => bd.addEventListener('click', (e) => { if (e.target === bd) bd.hidden = true; }));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') $$('.modal-backdrop').forEach((m) => (m.hidden = true));
  });

  $('#searchForm').addEventListener('submit', (e) => { e.preventDefault(); renderExplore(); });
  $('#searchInput').addEventListener('input', renderExplore);
  $('#modeFilter').addEventListener('change', renderExplore);
  $('#stipendFilter').addEventListener('change', renderExplore);

  $$('#catPills .pill').forEach((p) => {
    p.addEventListener('click', () => {
      activeCat = p.dataset.cat;
      $$('#catPills .pill').forEach((x) => x.classList.toggle('active', x === p));
      renderExplore();
    });
  });

  $('#resetInternFilters').addEventListener('click', () => {
    $('#searchInput').value = '';
    $('#modeFilter').value = 'all';
    $('#stipendFilter').value = '0';
    activeCat = 'All';
    $$('#catPills .pill').forEach((x) => x.classList.toggle('active', x.dataset.cat === 'All'));
    renderExplore();
  });

  $('#applyForm').addEventListener('submit', (e) => {
    e.preventDefault();
    ['#eApName', '#eApEmail', '#eApLink', '#eApNote'].forEach((s) => ($(s).textContent = ''));
    const id = $('#applyInternId').value;
    const item = state.internships.find((i) => i.id === id);
    const name = $('#apName').value.trim();
    const email = $('#apEmail').value.trim();
    const link = $('#apLink').value.trim();
    const note = $('#apNote').value.trim();

    let ok = true;
    if (name.length < 2) { $('#eApName').textContent = 'Enter your name.'; ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $('#eApEmail').textContent = 'Enter valid email.'; ok = false; }
    if (!/^https?:\/\/.+/.test(link)) { $('#eApLink').textContent = 'Enter a valid http/https link.'; ok = false; }
    if (note.length < 15) { $('#eApNote').textContent = 'Write at least 15 characters.'; ok = false; }
    if (!ok || !item) return;

    state.apps.unshift({
      id: 'app-' + Date.now(),
      internId: item.id,
      role: item.role,
      company: item.company,
      applicantName: name,
      applicantEmail: email,
      link,
      avail: $('#apAvail').value,
      note,
      appliedOn: new Date().toISOString().slice(0, 10),
      status: 'Applied'
    });
    saveState();
    $('#applyModal').hidden = true;
    renderExplore();
    renderSaved();
    toast(`Application submitted to ${item.company}!`);
  });

  $('#profileForm').addEventListener('submit', (e) => {
    e.preventDefault();
    ['#epName', '#epEmail', '#epCollege', '#epDegree'].forEach((s) => ($(s).textContent = ''));
    const name = $('#pName').value.trim();
    const email = $('#pEmail').value.trim();
    const college = $('#pCollege').value.trim();
    const degree = $('#pDegree').value.trim();

    let ok = true;
    if (name.length < 2) { $('#epName').textContent = 'Name is required.'; ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $('#epEmail').textContent = 'Valid email required.'; ok = false; }
    if (college.length < 3) { $('#epCollege').textContent = 'College name required.'; ok = false; }
    if (degree.length < 2) { $('#epDegree').textContent = 'Degree required.'; ok = false; }
    if (!ok) return;

    state.profile = {
      name,
      email,
      college,
      degree,
      gradYear: $('#pGrad').value,
      portfolio: $('#pPortfolio').value.trim(),
      skills: $('#pSkills').value.trim(),
      bio: $('#pBio').value.trim()
    };
    saveState();
    renderProfile();
    toast('Student profile saved!');
  });

  $('#postInternBtn').addEventListener('click', () => {
    $('#postForm').reset();
    ['#enpRole', '#enpCompany', '#enpDesc'].forEach((s) => ($(s).textContent = ''));
    $('#postModal').hidden = false;
  });

  $('#postForm').addEventListener('submit', (e) => {
    e.preventDefault();
    ['#enpRole', '#enpCompany', '#enpDesc'].forEach((s) => ($(s).textContent = ''));
    const role = $('#npRole').value.trim();
    const company = $('#npCompany').value.trim();
    const desc = $('#npDesc').value.trim();

    let ok = true;
    if (role.length < 3) { $('#enpRole').textContent = 'Role title required.'; ok = false; }
    if (company.length < 2) { $('#enpCompany').textContent = 'Company name required.'; ok = false; }
    if (desc.length < 10) { $('#enpDesc').textContent = 'Description required (min 10 chars).'; ok = false; }
    if (!ok) return;

    state.internships.unshift({
      id: 'int-' + Date.now(),
      role,
      company,
      category: $('#npCat').value,
      mode: $('#npMode').value,
      location: $('#npMode').value === 'Remote' ? 'Remote' : 'Bengaluru',
      stipend: Number($('#npStipend').value) || 500,
      duration: $('#npDuration').value.trim() || '3 Months',
      color: '#6d28d9',
      skills: $('#npSkills').value.split(',').map((s) => s.trim()).filter(Boolean),
      desc,
      perks: ['Certificate of completion', 'Mentorship']
    });
    saveState();
    $('#postModal').hidden = true;
    renderExplore();
    renderAdmin();
    toast(`Published ${role} at ${company}!`);
  });

  updateCounts();
  renderExplore();
})();
