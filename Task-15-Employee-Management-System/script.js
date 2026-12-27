(() => {
  'use strict';

  const STORAGE_KEY = 'workpulse_hr_v1';

  const DEFAULT_DEPARTMENTS = [
    { id: 'dept-eng', name: 'Engineering', lead: 'Arjun Mehta', budget: 540000, color: '#4f46e5' },
    { id: 'dept-des', name: 'Design', lead: 'Ananya Iyer', budget: 240000, color: '#ec4899' },
    { id: 'dept-mkt', name: 'Marketing', lead: 'Rohan Kapoor', budget: 210000, color: '#f59e0b' },
    { id: 'dept-hr', name: 'Human Resources', lead: 'Meera Krishnan', budget: 180000, color: '#10b981' },
    { id: 'dept-fin', name: 'Finance', lead: 'Siddharth Verma', budget: 260000, color: '#0ea5e9' }
  ];

  const DEFAULT_EMPLOYEES = [
    {
      id: 'e-1',
      empCode: 'EMP-1001',
      fullName: 'Arjun Mehta',
      email: 'arjun.mehta@workpulse.io',
      phone: '+91 98401 11220',
      department: 'Engineering',
      role: 'VP of Engineering',
      type: 'Full-Time',
      status: 'Active',
      salary: 128000,
      hireDate: '2021-03-15',
      location: 'Bengaluru, IN',
      manager: 'Executive Board',
      skills: ['System Design', 'Node.js', 'Cloud Architecture', 'Leadership'],
      notes: 'Leads platform reliability, engineering hiring, and quarterly architecture reviews.'
    },
    {
      id: 'e-2',
      empCode: 'EMP-1002',
      fullName: 'Ananya Iyer',
      email: 'ananya.iyer@workpulse.io',
      phone: '+91 98402 22331',
      department: 'Design',
      role: 'Head of Product Design',
      type: 'Full-Time',
      status: 'Active',
      salary: 98000,
      hireDate: '2021-07-08',
      location: 'Chennai, IN',
      manager: 'Executive Board',
      skills: ['Figma', 'Design Systems', 'UX Research', 'Prototyping'],
      notes: 'Oversees component accessibility standards and cross-product visual coherence.'
    },
    {
      id: 'e-3',
      empCode: 'EMP-1003',
      fullName: 'Karthik Subramanian',
      email: 'karthik.s@workpulse.io',
      phone: '+91 98403 33442',
      department: 'Engineering',
      role: 'Senior Frontend Engineer',
      type: 'Full-Time',
      status: 'Active',
      salary: 92000,
      hireDate: '2022-01-19',
      location: 'Remote',
      manager: 'Arjun Mehta',
      skills: ['JavaScript', 'CSS3', 'Performance', 'Accessibility'],
      notes: 'Owns the customer dashboard performance budget and frontend testing pipeline.'
    },
    {
      id: 'e-4',
      empCode: 'EMP-1004',
      fullName: 'Divya Sharma',
      email: 'divya.sharma@workpulse.io',
      phone: '+91 98404 44553',
      department: 'Engineering',
      role: 'Backend Developer',
      type: 'Full-Time',
      status: 'On Leave',
      salary: 82000,
      hireDate: '2022-06-12',
      location: 'Hyderabad, IN',
      manager: 'Arjun Mehta',
      skills: ['Python', 'PostgreSQL', 'REST APIs', 'Docker'],
      notes: 'Currently on planned annual leave through next week.'
    },
    {
      id: 'e-5',
      empCode: 'EMP-1005',
      fullName: 'Rohan Kapoor',
      email: 'rohan.kapoor@workpulse.io',
      phone: '+91 98405 55664',
      department: 'Marketing',
      role: 'Growth Marketing Manager',
      type: 'Full-Time',
      status: 'Active',
      salary: 86000,
      hireDate: '2022-09-01',
      location: 'Mumbai, IN',
      manager: 'Executive Board',
      skills: ['SEO', 'Analytics', 'Lifecycle Campaigns', 'Copywriting'],
      notes: 'Drives organic acquisition and quarterly product launch campaigns.'
    },
    {
      id: 'e-6',
      empCode: 'EMP-1006',
      fullName: 'Meera Krishnan',
      email: 'meera.k@workpulse.io',
      phone: '+91 98406 66775',
      department: 'Human Resources',
      role: 'People Operations Lead',
      type: 'Full-Time',
      status: 'Active',
      salary: 78000,
      hireDate: '2021-11-22',
      location: 'Chennai, IN',
      manager: 'Executive Board',
      skills: ['Talent Acquisition', 'Onboarding', 'Policy', 'Employee Relations'],
      notes: 'Coordinates quarterly engagement surveys and compensation benchmarking.'
    },
    {
      id: 'e-7',
      empCode: 'EMP-1007',
      fullName: 'Siddharth Verma',
      email: 'siddharth.v@workpulse.io',
      phone: '+91 98407 77886',
      department: 'Finance',
      role: 'Finance Controller',
      type: 'Full-Time',
      status: 'Active',
      salary: 105000,
      hireDate: '2021-05-03',
      location: 'Delhi, IN',
      manager: 'Executive Board',
      skills: ['FP&A', 'Auditing', 'Payroll', 'Compliance'],
      notes: 'Manages departmental budget forecasting and vendor contracts.'
    },
    {
      id: 'e-8',
      empCode: 'EMP-1008',
      fullName: 'Sneha Patel',
      email: 'sneha.patel@workpulse.io',
      phone: '+91 98408 88997',
      department: 'Design',
      role: 'UI/UX Designer',
      type: 'Contract',
      status: 'Probation',
      salary: 64000,
      hireDate: '2026-10-14',
      location: 'Remote',
      manager: 'Ananya Iyer',
      skills: ['UI Design', 'Wireframing', 'Usability Testing'],
      notes: 'Leading the mobile onboarding redesign sprint during probation.'
    },
    {
      id: 'e-9',
      empCode: 'EMP-1009',
      fullName: 'Vikram Joshi',
      email: 'vikram.joshi@workpulse.io',
      phone: '+91 98409 99008',
      department: 'Marketing',
      role: 'Content Strategist',
      type: 'Part-Time',
      status: 'Active',
      salary: 48000,
      hireDate: '2024-02-05',
      location: 'Pune, IN',
      manager: 'Rohan Kapoor',
      skills: ['Content Strategy', 'Social Media', 'Video Scripts'],
      notes: 'Manages brand blog calendar and customer case study interviews.'
    },
    {
      id: 'e-10',
      empCode: 'EMP-1010',
      fullName: 'Niharika Das',
      email: 'niharika.das@workpulse.io',
      phone: '+91 98410 10119',
      department: 'Finance',
      role: 'Financial Analyst Intern',
      type: 'Intern',
      status: 'Probation',
      salary: 28000,
      hireDate: '2026-11-02',
      location: 'Kolkata, IN',
      manager: 'Siddharth Verma',
      skills: ['Excel', 'SQL', 'Reporting'],
      notes: 'Assisting with Q4 expense variance dashboards.'
    }
  ];

  const DEFAULT_ACTIVITY = [
    { id: 'act-1', type: 'add', message: 'Onboarded <strong>Niharika Das</strong> (EMP-1010) to Finance.', time: '2026-11-02T09:30:00' },
    { id: 'act-2', type: 'add', message: 'Onboarded <strong>Sneha Patel</strong> (EMP-1008) to Design.', time: '2026-10-14T10:15:00' },
    { id: 'act-3', type: 'edit', message: 'Updated status for <strong>Divya Sharma</strong> to On Leave.', time: '2026-12-20T14:40:00' },
    { id: 'act-4', type: 'system', message: 'Workspace initialized with sample SpireX HR records.', time: '2026-12-27T09:00:00' }
  ];

  const AVATAR_PALETTE = ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#0d9488', '#e11d48'];

  let state = loadState();
  let currentView = 'dashboard';
  let directoryLayout = 'table';
  let selectedDeptColor = '#4f46e5';
  let confirmCallback = null;

  const VIEW_META = {
    dashboard: { title: 'Dashboard', subtitle: 'Workforce overview, headcount metrics, and recent updates' },
    employees: { title: 'Employees', subtitle: 'Search, filter, inspect profiles, and manage employee records' },
    departments: { title: 'Departments', subtitle: 'Organize teams, assign leads, and monitor payroll budgets' },
    activity: { title: 'Activity Log', subtitle: 'Audit trail of every create, update, and delete operation' }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.employees) && Array.isArray(parsed.departments)) {
          return {
            employees: parsed.employees,
            departments: parsed.departments,
            activity: Array.isArray(parsed.activity) ? parsed.activity : []
          };
        }
      }
    } catch (_) {
      // Fall back to default data
    }
    return {
      employees: structuredCloneSafe(DEFAULT_EMPLOYEES),
      departments: structuredCloneSafe(DEFAULT_DEPARTMENTS),
      activity: structuredCloneSafe(DEFAULT_ACTIVITY)
    };
  }

  function structuredCloneSafe(val) {
    return JSON.parse(JSON.stringify(val));
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      showToast('Could not save to localStorage (storage may be full).', 'error');
    }
  }

  function logActivity(type, message) {
    state.activity.unshift({
      id: 'act-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      type,
      message,
      time: new Date().toISOString()
    });
    if (state.activity.length > 60) state.activity.length = 60;
    saveState();
  }

  // ===== Helpers =====
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatCurrency(num) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Number(num) || 0);
  }

  function formatDate(dateStr) {
    if (!dateStr) return '—';
    const d = new Date(dateStr + (dateStr.length === 10 ? 'T00:00:00' : ''));
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function formatDateTime(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  function getInitials(name) {
    return String(name || '?').trim().split(/\s+/).slice(0, 2).map((p) => p[0]).join('').toUpperCase();
  }

  function getAvatarColor(name) {
    let hash = 0;
    for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) | 0;
    return AVATAR_PALETTE[Math.abs(hash) % AVATAR_PALETTE.length];
  }

  function getDeptColor(deptName) {
    const d = state.departments.find((item) => item.name === deptName);
    return d ? d.color : '#64748b';
  }

  function statusBadgeClass(status) {
    switch (status) {
      case 'Active': return 'badge-active';
      case 'On Leave': return 'badge-leave';
      case 'Probation': return 'badge-probation';
      default: return 'badge-inactive';
    }
  }

  function nextEmpCode() {
    let max = 1000;
    state.employees.forEach((e) => {
      const m = String(e.empCode || '').match(/(\d+)$/);
      if (m) max = Math.max(max, Number(m[1]));
    });
    return `EMP-${max + 1}`;
  }

  function calcTenure(hireDate) {
    const start = new Date(hireDate + 'T00:00:00');
    if (Number.isNaN(start.getTime())) return '—';
    const months = Math.max(0, Math.floor((Date.now() - start.getTime()) / (1000 * 60 * 60 * 24 * 30.44)));
    if (months < 1) return 'Less than 1 mo';
    const yrs = Math.floor(months / 12);
    const rem = months % 12;
    if (yrs === 0) return `${rem} mo`;
    return rem ? `${yrs} yr ${rem} mo` : `${yrs} yr`;
  }

  function showToast(msg, type = 'success') {
    const container = $('#toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${type === 'success' ? '✓' : type === 'error' ? '!' : 'i'}</span><span>${esc(msg)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 3200);
  }

  // ===== Navigation =====
  function switchView(view) {
    currentView = view;
    $$('.nav-item').forEach((btn) => {
      const active = btn.dataset.view === view;
      btn.classList.toggle('active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    $$('.view').forEach((sec) => sec.classList.toggle('active', sec.id === `view-${view}`));
    $('#pageTitle').textContent = VIEW_META[view].title;
    $('#pageSubtitle').textContent = VIEW_META[view].subtitle;
    closeMobileSidebar();
    renderAll();
  }

  function openMobileSidebar() {
    $('#sidebar').classList.add('open');
    $('#sidebarBackdrop').classList.add('open');
    $('#menuToggleBtn').setAttribute('aria-expanded', 'true');
  }

  function closeMobileSidebar() {
    $('#sidebar').classList.remove('open');
    $('#sidebarBackdrop').classList.remove('open');
    $('#menuToggleBtn').setAttribute('aria-expanded', 'false');
  }

  // ===== Renderers =====
  function renderAll() {
    $('#navEmpCount').textContent = state.employees.length;
    $('#navDeptCount').textContent = state.departments.length;
    populateDepartmentSelects();
    renderDashboard();
    renderEmployees();
    renderDepartments();
    renderActivity();
  }

  function populateDepartmentSelects() {
    const filterDept = $('#filterDept');
    const currentFilter = filterDept.value || 'all';
    filterDept.innerHTML = '<option value="all">All Departments</option>' +
      state.departments.map((d) => `<option value="${esc(d.name)}">${esc(d.name)}</option>`).join('');
    filterDept.value = state.departments.some((d) => d.name === currentFilter) ? currentFilter : 'all';

    const empDept = $('#empDepartment');
    const currentEmpDept = empDept.value;
    empDept.innerHTML = state.departments.map((d) => `<option value="${esc(d.name)}">${esc(d.name)}</option>`).join('');
    if (currentEmpDept && state.departments.some((d) => d.name === currentEmpDept)) {
      empDept.value = currentEmpDept;
    }
  }

  function renderDashboard() {
    const total = state.employees.length;
    const active = state.employees.filter((e) => e.status === 'Active').length;
    const onLeave = state.employees.filter((e) => e.status === 'On Leave').length;
    const probation = state.employees.filter((e) => e.status === 'Probation').length;
    const totalPayroll = state.employees.reduce((sum, e) => sum + (Number(e.salary) || 0), 0);
    const avgSalary = total ? Math.round(totalPayroll / total) : 0;
    const activePct = total ? Math.round((active / total) * 100) : 0;

    $('#kpiGrid').innerHTML = `
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Total Employees</div>
          <div class="kpi-value">${total}</div>
          <div class="kpi-foot positive">${activePct}% currently active</div>
        </div>
        <div class="kpi-icon" style="background:#eef2ff;color:#4f46e5">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Active Staff</div>
          <div class="kpi-value">${active}</div>
          <div class="kpi-foot">${onLeave} on leave · ${probation} probation</div>
        </div>
        <div class="kpi-icon" style="background:#ecfdf5;color:#10b981">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        </div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Departments</div>
          <div class="kpi-value">${state.departments.length}</div>
          <div class="kpi-foot">Avg ${state.departments.length ? (total / state.departments.length).toFixed(1) : 0} staff per team</div>
        </div>
        <div class="kpi-icon" style="background:#f0f9ff;color:#0ea5e9">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
        </div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Annual Payroll</div>
          <div class="kpi-value">${formatCurrency(totalPayroll)}</div>
          <div class="kpi-foot">Avg ${formatCurrency(avgSalary)} / employee</div>
        </div>
        <div class="kpi-icon" style="background:#fffbeb;color:#d97706">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        </div>
      </div>
    `;

    // Department bar chart
    const counts = state.departments.map((d) => ({
      ...d,
      count: state.employees.filter((e) => e.department === d.name).length
    }));
    const maxCount = Math.max(1, ...counts.map((c) => c.count));
    $('#deptChart').innerHTML = counts.length ? counts.map((c) => `
      <div class="dept-bar-item">
        <div class="dept-bar-head">
          <span class="dept-bar-name"><span class="color-dot" style="background:${esc(c.color)}"></span>${esc(c.name)}</span>
          <span class="dept-bar-count">${c.count} ${c.count === 1 ? 'employee' : 'employees'} (${total ? Math.round((c.count / total) * 100) : 0}%)</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${(c.count / maxCount) * 100}%;background:${esc(c.color)}"></div>
        </div>
      </div>
    `).join('') : '<p class="card-desc">No departments configured yet.</p>';

    // Donut chart for status
    const statusData = [
      { label: 'Active', value: active, color: '#10b981' },
      { label: 'Probation', value: probation, color: '#0ea5e9' },
      { label: 'On Leave', value: onLeave, color: '#f59e0b' },
      { label: 'Inactive', value: state.employees.filter((e) => e.status === 'Inactive').length, color: '#94a3b8' }
    ];
    const radius = 58;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;
    const segments = statusData.map((s) => {
      const len = total ? (s.value / total) * circumference : 0;
      const seg = `<circle cx="82" cy="82" r="${radius}" fill="none" stroke="${s.color}" stroke-width="20" stroke-dasharray="${len} ${circumference}" stroke-dashoffset="${-offset}" transform="rotate(-90 82 82)"/>`;
      offset += len;
      return seg;
    }).join('');

    $('#statusChart').innerHTML = `
      <div class="donut-svg-wrap">
        <svg viewBox="0 0 164 164" width="164" height="164" role="img" aria-label="Employee status breakdown chart">
          <circle cx="82" cy="82" r="${radius}" fill="none" stroke="#e2e8f0" stroke-width="20"/>
          ${segments}
        </svg>
        <div class="donut-center">
          <strong>${total}</strong>
          <span>Total Staff</span>
        </div>
      </div>
      <div class="donut-legend">
        ${statusData.map((s) => `
          <div class="legend-item">
            <span class="legend-left"><span class="color-dot" style="background:${s.color}"></span>${s.label}</span>
            <span class="legend-val">${s.value}</span>
          </div>
        `).join('')}
      </div>
    `;

    // Recent hires
    const recent = [...state.employees].sort((a, b) => (b.hireDate || '').localeCompare(a.hireDate || '')).slice(0, 5);
    $('#recentEmployeesList').innerHTML = recent.length ? recent.map((e) => `
      <div class="recent-item" data-view-emp="${esc(e.id)}" role="button" tabindex="0">
        <div class="avatar" style="background:${getAvatarColor(e.fullName)}">${esc(getInitials(e.fullName))}</div>
        <div class="recent-info">
          <div class="recent-name">${esc(e.fullName)}</div>
          <div class="recent-sub">${esc(e.role)} · ${esc(e.department)}</div>
        </div>
        <span class="badge ${statusBadgeClass(e.status)}">${esc(e.status)}</span>
      </div>
    `).join('') : '<p class="card-desc">No employees added yet.</p>';

    // Dashboard activity
    $('#dashboardActivityList').innerHTML = renderActivityItems(state.activity.slice(0, 4));
  }

  function getFilteredEmployees() {
    const query = ($('#empSearchInput').value || '').trim().toLowerCase();
    const dept = $('#filterDept').value;
    const status = $('#filterStatus').value;
    const type = $('#filterType').value;
    const sort = $('#sortEmployees').value;

    const filtered = state.employees.filter((e) => {
      if (dept !== 'all' && e.department !== dept) return false;
      if (status !== 'all' && e.status !== status) return false;
      if (type !== 'all' && e.type !== type) return false;
      if (query) {
        const haystack = [
          e.fullName, e.empCode, e.email, e.role, e.department, e.location,
          Array.isArray(e.skills) ? e.skills.join(' ') : ''
        ].join(' ').toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      switch (sort) {
        case 'name-desc': return b.fullName.localeCompare(a.fullName);
        case 'salary-desc': return Number(b.salary) - Number(a.salary);
        case 'salary-asc': return Number(a.salary) - Number(b.salary);
        case 'hire-desc': return (b.hireDate || '').localeCompare(a.hireDate || '');
        case 'hire-asc': return (a.hireDate || '').localeCompare(b.hireDate || '');
        default: return a.fullName.localeCompare(b.fullName);
      }
    });

    return filtered;
  }

  function hasActiveFilters() {
    return Boolean(
      $('#empSearchInput').value.trim() ||
      $('#filterDept').value !== 'all' ||
      $('#filterStatus').value !== 'all' ||
      $('#filterType').value !== 'all'
    );
  }

  function renderEmployees() {
    const list = getFilteredEmployees();
    const total = state.employees.length;
    $('#resultsCount').textContent = hasActiveFilters()
      ? `Showing ${list.length} of ${total} employees`
      : `Showing ${list.length} ${list.length === 1 ? 'employee' : 'employees'}`;
    $('#clearFiltersBtn').hidden = !hasActiveFilters();

    const isEmpty = list.length === 0;
    $('#employeesEmptyState').hidden = !isEmpty;
    $('#employeeTableWrapper').hidden = isEmpty || directoryLayout !== 'table';
    $('#employeeGridWrapper').hidden = isEmpty || directoryLayout !== 'grid';

    if (isEmpty) return;

    // Table rows
    $('#employeeTableBody').innerHTML = list.map((e) => `
      <tr>
        <td>
          <div class="emp-cell" data-view-emp="${esc(e.id)}" role="button" tabindex="0">
            <div class="avatar" style="background:${getAvatarColor(e.fullName)}">${esc(getInitials(e.fullName))}</div>
            <div>
              <div class="emp-name">${esc(e.fullName)}</div>
              <div class="emp-email">${esc(e.email)}</div>
            </div>
          </div>
        </td>
        <td class="mono">${esc(e.empCode)}</td>
        <td><span class="dept-pill"><span class="color-dot" style="background:${esc(getDeptColor(e.department))}"></span>${esc(e.department)}</span></td>
        <td>${esc(e.role)}</td>
        <td>${esc(e.type)}</td>
        <td><span class="badge ${statusBadgeClass(e.status)}">${esc(e.status)}</span></td>
        <td class="text-right mono">${formatCurrency(e.salary)}</td>
        <td class="text-right">
          <div class="row-actions">
            <button class="icon-btn" data-view-emp="${esc(e.id)}" title="View profile" aria-label="View ${esc(e.fullName)}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
            <button class="icon-btn" data-edit-emp="${esc(e.id)}" title="Edit employee" aria-label="Edit ${esc(e.fullName)}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button class="icon-btn danger" data-delete-emp="${esc(e.id)}" title="Delete employee" aria-label="Delete ${esc(e.fullName)}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
            </button>
          </div>
        </td>
      </tr>
    `).join('');

    // Grid cards
    $('#employeeGridWrapper').innerHTML = list.map((e) => `
      <article class="emp-card">
        <div class="emp-card-top">
          <div class="emp-card-identity" data-view-emp="${esc(e.id)}" role="button" tabindex="0">
            <div class="avatar" style="background:${getAvatarColor(e.fullName)}">${esc(getInitials(e.fullName))}</div>
            <div style="min-width:0">
              <h3>${esc(e.fullName)}</h3>
              <p>${esc(e.role)}</p>
            </div>
          </div>
          <span class="badge ${statusBadgeClass(e.status)}">${esc(e.status)}</span>
        </div>
        <div class="emp-card-meta">
          <div><div class="meta-label">ID</div><div class="meta-val mono">${esc(e.empCode)}</div></div>
          <div><div class="meta-label">Department</div><div class="meta-val">${esc(e.department)}</div></div>
          <div><div class="meta-label">Type</div><div class="meta-val">${esc(e.type)}</div></div>
          <div><div class="meta-label">Salary</div><div class="meta-val mono">${formatCurrency(e.salary)}</div></div>
        </div>
        <div class="emp-card-foot">
          <span class="emp-email" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(e.email)}</span>
          <div class="row-actions">
            <button class="icon-btn" data-edit-emp="${esc(e.id)}" title="Edit" aria-label="Edit ${esc(e.fullName)}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button class="icon-btn danger" data-delete-emp="${esc(e.id)}" title="Delete" aria-label="Delete ${esc(e.fullName)}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
            </button>
          </div>
        </div>
      </article>
    `).join('');
  }

  function renderDepartments() {
    $('#departmentsGrid').innerHTML = state.departments.map((d) => {
      const members = state.employees.filter((e) => e.department === d.name);
      const payroll = members.reduce((sum, e) => sum + (Number(e.salary) || 0), 0);
      const util = d.budget > 0 ? Math.min(100, Math.round((payroll / d.budget) * 100)) : 0;
      const over = payroll > d.budget;
      return `
        <article class="dept-card">
          <div class="dept-card-accent" style="background:${esc(d.color)}"></div>
          <div class="dept-card-body">
            <div class="dept-card-head">
              <div>
                <h3>${esc(d.name)}</h3>
                <p>Lead: ${esc(d.lead)}</p>
              </div>
              <div class="row-actions">
                <button class="icon-btn" data-edit-dept="${esc(d.id)}" title="Edit department" aria-label="Edit ${esc(d.name)}">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                </button>
                <button class="icon-btn danger" data-delete-dept="${esc(d.id)}" title="Delete department" aria-label="Delete ${esc(d.name)}">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
                </button>
              </div>
            </div>
            <div class="dept-stats-row">
              <div class="dept-stat-box">
                <span>Headcount</span>
                <strong>${members.length}</strong>
              </div>
              <div class="dept-stat-box">
                <span>Annual Payroll</span>
                <strong>${formatCurrency(payroll)}</strong>
              </div>
            </div>
            <div>
              <div class="budget-label">
                <span>Budget Utilization</span>
                <strong style="color:${over ? '#ef4444' : 'inherit'}">${over ? Math.round((payroll / d.budget) * 100) : util}% of ${formatCurrency(d.budget)}</strong>
              </div>
              <div class="bar-track">
                <div class="bar-fill" style="width:${util}%;background:${over ? '#ef4444' : esc(d.color)}"></div>
              </div>
            </div>
            <button class="btn btn-secondary" data-filter-dept-go="${esc(d.name)}">View Team Members →</button>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderActivityItems(items) {
    if (!items.length) {
      return '<p class="card-desc">No activity recorded yet.</p>';
    }
    const icons = { add: '+', edit: '✎', delete: '×', system: '★' };
    return items.map((a) => `
      <div class="activity-item">
        <div class="activity-badge ${esc(a.type)}">${icons[a.type] || '•'}</div>
        <div class="activity-body">
          <p>${a.message}</p>
          <div class="activity-time">${esc(formatDateTime(a.time))}</div>
        </div>
      </div>
    `).join('');
  }

  function renderActivity() {
    $('#fullActivityList').innerHTML = renderActivityItems(state.activity);
  }

  // ===== Modals =====
  function openModal(id) {
    const el = $('#' + id);
    el.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    $('#' + id).hidden = true;
    const anyOpen = $$('.modal-backdrop').some((m) => !m.hidden);
    if (!anyOpen) document.body.style.overflow = '';
  }

  function openConfirm({ title, message, okLabel = 'Delete', onConfirm }) {
    $('#confirmTitle').textContent = title;
    $('#confirmMessage').textContent = message;
    $('#confirmOkBtn').textContent = okLabel;
    confirmCallback = onConfirm;
    openModal('confirmModal');
  }

  // ===== Employee CRUD =====
  function clearFormErrors(form) {
    form.querySelectorAll('.field-error').forEach((el) => (el.textContent = ''));
    form.querySelectorAll('.invalid').forEach((el) => el.classList.remove('invalid'));
  }

  function setFieldError(form, key, msg) {
    const err = form.querySelector(`[data-error="${key}"]`);
    if (err) err.textContent = msg;
    const input = form.querySelector(`[name="${key}"], #${key}`);
    if (input) input.classList.add('invalid');
  }

  function openEmployeeModal(empId = null) {
    const form = $('#employeeForm');
    form.reset();
    clearFormErrors(form);
    populateDepartmentSelects();

    if (empId) {
      const emp = state.employees.find((e) => e.id === empId);
      if (!emp) return;
      $('#employeeModalTitle').textContent = 'Edit Employee';
      $('#saveEmployeeBtn').textContent = 'Update Employee';
      $('#empEditId').value = emp.id;
      $('#empFullName').value = emp.fullName;
      $('#empCode').value = emp.empCode;
      $('#empEmail').value = emp.email;
      $('#empPhone').value = emp.phone;
      $('#empDepartment').value = emp.department;
      $('#empRole').value = emp.role;
      $('#empType').value = emp.type;
      $('#empStatus').value = emp.status;
      $('#empSalary').value = emp.salary;
      $('#empHireDate').value = emp.hireDate;
      $('#empLocation').value = emp.location || '';
      $('#empManager').value = emp.manager || '';
      $('#empSkills').value = (emp.skills || []).join(', ');
      $('#empNotes').value = emp.notes || '';
    } else {
      $('#employeeModalTitle').textContent = 'Add New Employee';
      $('#saveEmployeeBtn').textContent = 'Save Employee';
      $('#empEditId').value = '';
      $('#empCode').value = nextEmpCode();
      $('#empHireDate').value = new Date().toISOString().slice(0, 10);
    }
    openModal('employeeModal');
    setTimeout(() => $('#empFullName').focus(), 40);
  }

  function handleEmployeeSubmit(e) {
    e.preventDefault();
    const form = e.target;
    clearFormErrors(form);

    const editId = $('#empEditId').value;
    const fullName = $('#empFullName').value.trim();
    const empCode = $('#empCode').value.trim().toUpperCase();
    const email = $('#empEmail').value.trim().toLowerCase();
    const phone = $('#empPhone').value.trim();
    const department = $('#empDepartment').value;
    const role = $('#empRole').value.trim();
    const type = $('#empType').value;
    const status = $('#empStatus').value;
    const salary = Number($('#empSalary').value);
    const hireDate = $('#empHireDate').value;
    const location = $('#empLocation').value.trim() || 'Remote';
    const manager = $('#empManager').value.trim() || '—';
    const skills = $('#empSkills').value.split(',').map((s) => s.trim()).filter(Boolean);
    const notes = $('#empNotes').value.trim();

    let valid = true;
    if (fullName.length < 2) { setFieldError(form, 'fullName', 'Please enter full name (min 2 characters).'); valid = false; }
    if (!empCode) { setFieldError(form, 'empCode', 'Employee ID is required.'); valid = false; }
    else if (state.employees.some((x) => x.empCode.toUpperCase() === empCode && x.id !== editId)) {
      setFieldError(form, 'empCode', 'This Employee ID already exists.'); valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setFieldError(form, 'email', 'Enter a valid work email address.'); valid = false; }
    else if (state.employees.some((x) => x.email.toLowerCase() === email && x.id !== editId)) {
      setFieldError(form, 'email', 'An employee with this email already exists.'); valid = false;
    }
    if (phone.replace(/\D/g, '').length < 7) { setFieldError(form, 'phone', 'Enter a valid phone number.'); valid = false; }
    if (!department) { setFieldError(form, 'department', 'Select a department.'); valid = false; }
    if (role.length < 2) { setFieldError(form, 'role', 'Job title is required.'); valid = false; }
    if (!Number.isFinite(salary) || salary < 1000) { setFieldError(form, 'salary', 'Enter a valid annual salary (≥ $1,000).'); valid = false; }
    if (!hireDate) { setFieldError(form, 'hireDate', 'Hire date is required.'); valid = false; }

    if (!valid) {
      showToast('Please fix the highlighted form errors.', 'error');
      return;
    }

    const record = { id: editId || ('e-' + Date.now()), empCode, fullName, email, phone, department, role, type, status, salary, hireDate, location, manager, skills, notes };

    if (editId) {
      const idx = state.employees.findIndex((x) => x.id === editId);
      if (idx !== -1) state.employees[idx] = record;
      logActivity('edit', `Updated profile for <strong>${esc(fullName)}</strong> (${esc(empCode)}).`);
      showToast(`Updated ${fullName}.`);
    } else {
      state.employees.unshift(record);
      logActivity('add', `Added <strong>${esc(fullName)}</strong> (${esc(empCode)}) to ${esc(department)}.`);
      showToast(`Added ${fullName} to ${department}.`);
    }

    saveState();
    closeModal('employeeModal');
    renderAll();
  }

  function openEmployeeProfile(empId) {
    const e = state.employees.find((x) => x.id === empId);
    if (!e) return;
    $('#profileBody').innerHTML = `
      <div class="profile-hero">
        <div class="avatar avatar-lg" style="background:${getAvatarColor(e.fullName)}">${esc(getInitials(e.fullName))}</div>
        <div>
          <h2 id="profileName">${esc(e.fullName)}</h2>
          <p>${esc(e.role)} · ${esc(e.empCode)}</p>
          <span class="badge ${statusBadgeClass(e.status)}">${esc(e.status)}</span>
        </div>
      </div>

      <div class="profile-section">
        <h3>Contact & Employment</h3>
        <div class="detail-grid">
          <div class="detail-box"><label>Email</label><strong>${esc(e.email)}</strong></div>
          <div class="detail-box"><label>Phone</label><strong>${esc(e.phone)}</strong></div>
          <div class="detail-box"><label>Department</label><strong>${esc(e.department)}</strong></div>
          <div class="detail-box"><label>Employment Type</label><strong>${esc(e.type)}</strong></div>
          <div class="detail-box"><label>Annual Salary</label><strong class="mono">${formatCurrency(e.salary)}</strong></div>
          <div class="detail-box"><label>Monthly Equivalent</label><strong class="mono">${formatCurrency(Math.round(e.salary / 12))}</strong></div>
          <div class="detail-box"><label>Hire Date</label><strong>${formatDate(e.hireDate)}</strong></div>
          <div class="detail-box"><label>Tenure</label><strong>${calcTenure(e.hireDate)}</strong></div>
          <div class="detail-box"><label>Location</label><strong>${esc(e.location || 'Remote')}</strong></div>
          <div class="detail-box"><label>Manager</label><strong>${esc(e.manager || '—')}</strong></div>
        </div>
      </div>

      <div class="profile-section">
        <h3>Skills & Competencies</h3>
        <div class="skills-wrap">
          ${(e.skills && e.skills.length)
            ? e.skills.map((s) => `<span class="skill-tag">${esc(s)}</span>`).join('')
            : '<span class="card-desc">No skills listed yet.</span>'}
        </div>
      </div>

      <div class="profile-section">
        <h3>Profile Notes</h3>
        <p class="profile-notes">${esc(e.notes || 'No notes recorded for this employee.')}</p>
      </div>
    `;

    $('#profileFooter').innerHTML = `
      <button type="button" class="btn btn-secondary" style="color:var(--danger);border-color:#fecaca" id="profileDeleteBtn">Delete</button>
      <div style="display:flex;gap:8px">
        <button type="button" class="btn btn-secondary" data-close-modal="profileModal">Close</button>
        <button type="button" class="btn btn-primary" id="profileEditBtn">Edit Profile</button>
      </div>
    `;
    $('#profileEditBtn').onclick = () => { closeModal('profileModal'); openEmployeeModal(e.id); };
    $('#profileDeleteBtn').onclick = () => { closeModal('profileModal'); confirmDeleteEmployee(e.id); };
    openModal('profileModal');
  }

  function confirmDeleteEmployee(empId) {
    const e = state.employees.find((x) => x.id === empId);
    if (!e) return;
    openConfirm({
      title: 'Delete Employee?',
      message: `Are you sure you want to permanently remove ${e.fullName} (${e.empCode}) from the directory? This action cannot be undone.`,
      okLabel: 'Delete Employee',
      onConfirm: () => {
        state.employees = state.employees.filter((x) => x.id !== empId);
        logActivity('delete', `Removed employee <strong>${esc(e.fullName)}</strong> (${esc(e.empCode)}).`);
        saveState();
        renderAll();
        showToast(`Deleted ${e.fullName}.`, 'info');
      }
    });
  }

  // ===== Department CRUD =====
  function openDeptModal(deptId = null) {
    const form = $('#deptForm');
    form.reset();
    clearFormErrors(form);
    selectedDeptColor = '#4f46e5';

    if (deptId) {
      const d = state.departments.find((x) => x.id === deptId);
      if (!d) return;
      $('#deptModalTitle').textContent = 'Edit Department';
      $('#saveDeptBtn').textContent = 'Update Department';
      $('#deptEditId').value = d.id;
      $('#deptName').value = d.name;
      $('#deptLead').value = d.lead;
      $('#deptBudget').value = d.budget;
      selectedDeptColor = d.color;
    } else {
      $('#deptModalTitle').textContent = 'Add Department';
      $('#saveDeptBtn').textContent = 'Save Department';
      $('#deptEditId').value = '';
    }

    $$('#deptColorSwatches .swatch-pick').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.color === selectedDeptColor);
    });
    openModal('deptModal');
    setTimeout(() => $('#deptName').focus(), 40);
  }

  function handleDeptSubmit(e) {
    e.preventDefault();
    const form = e.target;
    clearFormErrors(form);

    const editId = $('#deptEditId').value;
    const name = $('#deptName').value.trim();
    const lead = $('#deptLead').value.trim();
    const budget = Number($('#deptBudget').value);

    let valid = true;
    if (name.length < 2) { setFieldError(form, 'deptName', 'Department name is required.'); valid = false; }
    else if (state.departments.some((d) => d.name.toLowerCase() === name.toLowerCase() && d.id !== editId)) {
      setFieldError(form, 'deptName', 'A department with this name already exists.'); valid = false;
    }
    if (lead.length < 2) { setFieldError(form, 'deptLead', 'Department lead is required.'); valid = false; }
    if (!Number.isFinite(budget) || budget < 10000) { setFieldError(form, 'deptBudget', 'Enter a valid budget (≥ $10,000).'); valid = false; }
    if (!valid) return;

    if (editId) {
      const d = state.departments.find((x) => x.id === editId);
      if (d) {
        const oldName = d.name;
        d.name = name;
        d.lead = lead;
        d.budget = budget;
        d.color = selectedDeptColor;
        if (oldName !== name) {
          state.employees.forEach((emp) => { if (emp.department === oldName) emp.department = name; });
        }
        logActivity('edit', `Updated department <strong>${esc(name)}</strong>.`);
        showToast(`Updated ${name} department.`);
      }
    } else {
      state.departments.push({ id: 'dept-' + Date.now(), name, lead, budget, color: selectedDeptColor });
      logActivity('add', `Created new department <strong>${esc(name)}</strong>.`);
      showToast(`Added ${name} department.`);
    }

    saveState();
    closeModal('deptModal');
    renderAll();
  }

  function confirmDeleteDept(deptId) {
    const d = state.departments.find((x) => x.id === deptId);
    if (!d) return;
    const assigned = state.employees.filter((e) => e.department === d.name).length;
    if (assigned > 0) {
      showToast(`Cannot delete "${d.name}": ${assigned} employee(s) are still assigned. Reassign them first.`, 'error');
      return;
    }
    openConfirm({
      title: 'Delete Department?',
      message: `Remove the "${d.name}" department? No employees are currently assigned to it.`,
      okLabel: 'Delete Department',
      onConfirm: () => {
        state.departments = state.departments.filter((x) => x.id !== deptId);
        logActivity('delete', `Deleted department <strong>${esc(d.name)}</strong>.`);
        saveState();
        renderAll();
        showToast(`Deleted ${d.name} department.`, 'info');
      }
    });
  }

  // ===== CSV Export =====
  function exportCsv() {
    if (!state.employees.length) {
      showToast('No employees to export.', 'info');
      return;
    }
    const headers = ['Employee ID', 'Full Name', 'Email', 'Phone', 'Department', 'Role', 'Type', 'Status', 'Salary (USD)', 'Hire Date', 'Location', 'Manager', 'Skills'];
    const csvCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = state.employees.map((e) => [
      e.empCode, e.fullName, e.email, e.phone, e.department, e.role, e.type, e.status, e.salary, e.hireDate, e.location, e.manager, (e.skills || []).join('; ')
    ].map(csvCell).join(','));
    const csv = [headers.map(csvCell).join(','), ...rows].join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `workpulse-employees-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${state.employees.length} employee records to CSV.`);
  }

  function clearFilters() {
    $('#empSearchInput').value = '';
    $('#globalSearchInput').value = '';
    $('#filterDept').value = 'all';
    $('#filterStatus').value = 'all';
    $('#filterType').value = 'all';
    $('#sortEmployees').value = 'name-asc';
    renderEmployees();
  }

  // ===== Event Wiring =====
  function bindEvents() {
    $$('.nav-item').forEach((btn) => btn.addEventListener('click', () => switchView(btn.dataset.view)));
    document.body.addEventListener('click', (e) => {
      const goto = e.target.closest('[data-goto]');
      if (goto) switchView(goto.dataset.goto);

      const viewEmp = e.target.closest('[data-view-emp]');
      if (viewEmp) openEmployeeProfile(viewEmp.dataset.viewEmp);

      const editEmp = e.target.closest('[data-edit-emp]');
      if (editEmp) openEmployeeModal(editEmp.dataset.editEmp);

      const delEmp = e.target.closest('[data-delete-emp]');
      if (delEmp) confirmDeleteEmployee(delEmp.dataset.deleteEmp);

      const editDept = e.target.closest('[data-edit-dept]');
      if (editDept) openDeptModal(editDept.dataset.editDept);

      const delDept = e.target.closest('[data-delete-dept]');
      if (delDept) confirmDeleteDept(delDept.dataset.deleteDept);

      const filterDeptGo = e.target.closest('[data-filter-dept-go]');
      if (filterDeptGo) {
        $('#filterDept').value = filterDeptGo.dataset.filterDeptGo;
        switchView('employees');
      }

      const closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) closeModal(closeBtn.dataset.closeModal);
    });

    // Backdrop clicks
    $$('.modal-backdrop').forEach((bd) => {
      bd.addEventListener('click', (e) => {
        if (e.target === bd) closeModal(bd.id);
      });
    });

    // Escape key closes topmost modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const open = $$('.modal-backdrop').filter((m) => !m.hidden);
        if (open.length) closeModal(open[open.length - 1].id);
        else closeMobileSidebar();
      }
    });

    // Mobile sidebar
    $('#menuToggleBtn').addEventListener('click', openMobileSidebar);
    $('#sidebarCloseBtn').addEventListener('click', closeMobileSidebar);
    $('#sidebarBackdrop').addEventListener('click', closeMobileSidebar);

    // Topbar actions
    $('#addEmployeeBtn').addEventListener('click', () => openEmployeeModal());
    $('#emptyAddEmpBtn').addEventListener('click', () => openEmployeeModal());
    $('#addDeptBtn').addEventListener('click', () => openDeptModal());
    $('#exportCsvBtn').addEventListener('click', exportCsv);

    // Global search jumps to employees
    $('#globalSearchInput').addEventListener('input', (e) => {
      $('#empSearchInput').value = e.target.value;
      if (currentView !== 'employees') switchView('employees');
      else renderEmployees();
    });

    // Directory search & filters
    $('#empSearchInput').addEventListener('input', (e) => {
      $('#globalSearchInput').value = e.target.value;
      renderEmployees();
    });
    ['#filterDept', '#filterStatus', '#filterType', '#sortEmployees'].forEach((sel) => {
      $(sel).addEventListener('change', renderEmployees);
    });
    $('#clearFiltersBtn').addEventListener('click', clearFilters);
    $('#emptyClearFiltersBtn').addEventListener('click', clearFilters);

    // Layout toggle
    $('#viewTableBtn').addEventListener('click', () => {
      directoryLayout = 'table';
      $('#viewTableBtn').classList.add('active');
      $('#viewTableBtn').setAttribute('aria-pressed', 'true');
      $('#viewGridBtn').classList.remove('active');
      $('#viewGridBtn').setAttribute('aria-pressed', 'false');
      renderEmployees();
    });
    $('#viewGridBtn').addEventListener('click', () => {
      directoryLayout = 'grid';
      $('#viewGridBtn').classList.add('active');
      $('#viewGridBtn').setAttribute('aria-pressed', 'true');
      $('#viewTableBtn').classList.remove('active');
      $('#viewTableBtn').setAttribute('aria-pressed', 'false');
      renderEmployees();
    });

    // Forms
    $('#employeeForm').addEventListener('submit', handleEmployeeSubmit);
    $('#deptForm').addEventListener('submit', handleDeptSubmit);

    // Color picker
    $$('#deptColorSwatches .swatch-pick').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedDeptColor = btn.dataset.color;
        $$('#deptColorSwatches .swatch-pick').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    // Confirmation dialog
    $('#confirmCancelBtn').addEventListener('click', () => { confirmCallback = null; closeModal('confirmModal'); });
    $('#confirmOkBtn').addEventListener('click', () => {
      const fn = confirmCallback;
      confirmCallback = null;
      closeModal('confirmModal');
      if (typeof fn === 'function') fn();
    });

    // Clear activity
    $('#clearActivityBtn').addEventListener('click', () => {
      if (!state.activity.length) return;
      openConfirm({
        title: 'Clear Activity Log?',
        message: 'This will clear all recorded audit log entries from localStorage.',
        okLabel: 'Clear Log',
        onConfirm: () => {
          state.activity = [];
          saveState();
          renderActivity();
          renderDashboard();
          showToast('Activity log cleared.', 'info');
        }
      });
    });

    // Reset demo data
    $('#resetDataBtn').addEventListener('click', () => {
      openConfirm({
        title: 'Reset Demo Data?',
        message: 'This will restore the default 10 sample employees and 5 departments, replacing any edits stored in localStorage.',
        okLabel: 'Reset Data',
        onConfirm: () => {
          state = {
            employees: structuredCloneSafe(DEFAULT_EMPLOYEES),
            departments: structuredCloneSafe(DEFAULT_DEPARTMENTS),
            activity: [{ id: 'act-' + Date.now(), type: 'system', message: 'Demo data restored to defaults.', time: new Date().toISOString() }]
          };
          saveState();
          clearFilters();
          renderAll();
          showToast('Demo data restored.');
        }
      });
    });
  }

  bindEvents();
  renderAll();
})();
