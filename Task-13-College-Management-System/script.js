(() => {
  'use strict';

  const STORAGE_KEY = 'academiacore_cms_v1';

  const DEFAULT_COURSES = [
    { id: 'c1', code: 'CS301', title: 'Data Structures & Algorithms', dept: 'Computer Science', faculty: 'Dr. S. Subramanian', credits: 4 },
    { id: 'c2', code: 'CS305', title: 'Database Management Systems', dept: 'Computer Science', faculty: 'Prof. R. Meenakshi', credits: 4 },
    { id: 'c3', code: 'EC204', title: 'Digital Signal Processing', dept: 'Electronics', faculty: 'Dr. V. Raghavan', credits: 4 },
    { id: 'c4', code: 'ME210', title: 'Thermodynamics & Fluids', dept: 'Mechanical', faculty: 'Prof. K. Anand', credits: 3 },
    { id: 'c5', code: 'BA108', title: 'Organizational Behavior', dept: 'Business Admin', faculty: 'Dr. N. Kapoor', credits: 3 },
    { id: 'c6', code: 'GE102', title: 'Applied Statistics & AI', dept: 'Computer Science', faculty: 'Dr. P. Lakshmi', credits: 3 }
  ];

  const TIMETABLE = [
    { time: '09:00 – 10:00', mon: 'CS301 (Room 201)', tue: 'EC204 (Lab A)', wed: 'CS301 (Room 201)', thu: 'BA108 (Hall 2)', fri: 'GE102 (Room 104)' },
    { time: '10:15 – 11:15', mon: 'CS305 (Room 204)', tue: 'ME210 (Block C)', wed: 'GE102 (Room 104)', thu: 'CS305 (Room 204)', fri: 'EC204 (Room 302)' },
    { time: '11:30 – 12:30', mon: 'BA108 (Hall 2)', tue: 'CS301 Lab', wed: 'ME210 (Block C)', thu: 'EC204 (Room 302)', fri: 'CS305 Lab' },
    { time: '02:00 – 03:30', mon: 'Department Seminar', tue: 'Project Mentoring', wed: 'CS305 Practical', thu: 'Sports / Club Hour', fri: 'Assessment Review' }
  ];

  const DEFAULT_STUDENTS = [
    { id: 's1', roll: 'CS-2026-001', name: 'Aishwarya Sundaram', email: 'aishwarya@academiacore.edu', phone: '+91 98401 10001', dept: 'Computer Science', year: 'Year 3', attended: 42, totalClasses: 45, marks: [92, 88, 95, 90] },
    { id: 's2', roll: 'CS-2026-002', name: 'Karthik Venkat', email: 'karthik.v@academiacore.edu', phone: '+91 98401 10002', dept: 'Computer Science', year: 'Year 3', attended: 39, totalClasses: 45, marks: [84, 80, 86, 82] },
    { id: 's3', roll: 'EC-2026-003', name: 'Neha Kulkarni', email: 'neha.k@academiacore.edu', phone: '+91 98401 10003', dept: 'Electronics', year: 'Year 2', attended: 40, totalClasses: 44, marks: [88, 91, 89, 85] },
    { id: 's4', roll: 'ME-2026-004', name: 'Rohan Deshpande', email: 'rohan.d@academiacore.edu', phone: '+91 98401 10004', dept: 'Mechanical', year: 'Year 4', attended: 30, totalClasses: 45, marks: [68, 72, 74, 70] },
    { id: 's5', roll: 'BA-2026-005', name: 'Meera Nair', email: 'meera.n@academiacore.edu', phone: '+91 98401 10005', dept: 'Business Admin', year: 'Year 2', attended: 43, totalClasses: 45, marks: [94, 90, 89, 93] },
    { id: 's6', roll: 'EC-2026-006', name: 'Siddharth Menon', email: 'siddharth@academiacore.edu', phone: '+91 98401 10006', dept: 'Electronics', year: 'Year 1', attended: 31, totalClasses: 44, marks: [61, 58, 66, 64] },
    { id: 's7', roll: 'CS-2026-007', name: 'Tanvi Joshi', email: 'tanvi.j@academiacore.edu', phone: '+91 98401 10007', dept: 'Computer Science', year: 'Year 1', attended: 41, totalClasses: 44, marks: [79, 83, 85, 81] },
    { id: 's8', roll: 'BA-2026-008', name: 'Aditya Verma', email: 'aditya.v@academiacore.edu', phone: '+91 98401 10008', dept: 'Business Admin', year: 'Year 3', attended: 36, totalClasses: 45, marks: [75, 78, 74, 77] }
  ];

  const DEPT_COLORS = {
    'Computer Science': '#9f1239',
    'Electronics': '#0284c7',
    'Mechanical': '#d97706',
    'Business Admin': '#059669'
  };

  let state = loadState();
  let currentView = 'dashboard';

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
        if (Array.isArray(p.students) && Array.isArray(p.courses)) {
          return {
            students: p.students,
            courses: p.courses,
            attendanceLog: p.attendanceLog && typeof p.attendanceLog === 'object' ? p.attendanceLog : {}
          };
        }
      }
    } catch (_) {}
    return {
      students: JSON.parse(JSON.stringify(DEFAULT_STUDENTS)),
      courses: JSON.parse(JSON.stringify(DEFAULT_COURSES)),
      attendanceLog: {}
    };
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function toast(msg) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    $('#toastWrap').appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 220); }, 2400);
  }

  function attPct(s) {
    return s.totalClasses > 0 ? Math.round((s.attended / s.totalClasses) * 100) : 100;
  }

  function avgMarks(s) {
    const m = s.marks || [0, 0, 0, 0];
    return Math.round(m.reduce((a, b) => a + Number(b), 0) / m.length);
  }

  function calcGpa(avg) {
    return (avg / 25).toFixed(2);
  }

  function gradeOf(avg) {
    if (avg >= 90) return 'A+';
    if (avg >= 80) return 'A';
    if (avg >= 70) return 'B';
    if (avg >= 60) return 'C';
    if (avg >= 40) return 'D';
    return 'F';
  }

  const VIEW_META = {
    dashboard: ['Dashboard', 'Campus enrollment, attendance averages, and academic analytics'],
    students: ['Students Directory', 'Enroll, search, filter, and manage student profiles'],
    attendance: ['Attendance Tracker', 'Daily session attendance marking and threshold monitoring'],
    marks: ['Marks & Results', 'Inspect and update subject marks, averages, and GPA grades'],
    courses: ['Courses & Timetable', 'Department courses, credits, faculty, and weekly class schedule']
  };

  function switchView(view) {
    currentView = view;
    $$('.nav-item').forEach((b) => b.classList.toggle('active', b.dataset.view === view));
    $$('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${view}`));
    $('#viewTitle').textContent = VIEW_META[view][0];
    $('#viewSub').textContent = VIEW_META[view][1];
    $('#sidebar').classList.remove('open');
    $('#sidebarBackdrop').classList.remove('open');
    renderAll();
  }

  function renderAll() {
    $('#navStuCount').textContent = state.students.length;
    renderDashboard();
    renderStudents();
    renderAttendance();
    renderMarks();
    renderCourses();
  }

  function renderDashboard() {
    const n = state.students.length;
    const avgAtt = n ? Math.round(state.students.reduce((s, x) => s + attPct(x), 0) / n) : 0;
    const avgGpa = n ? (state.students.reduce((s, x) => s + Number(calcGpa(avgMarks(x))), 0) / n).toFixed(2) : '0.00';
    const lowAtt = state.students.filter((x) => attPct(x) < 75);

    $('#kpiGrid').innerHTML = `
      <div class="kpi"><span>Total Students</span><strong>${n}</strong><small>Across 4 departments</small></div>
      <div class="kpi"><span>Avg Attendance</span><strong>${avgAtt}%</strong><small>${lowAtt.length} student(s) below 75%</small></div>
      <div class="kpi"><span>Campus Mean GPA</span><strong>${avgGpa}</strong><small>Out of 4.00 scale</small></div>
      <div class="kpi"><span>Active Courses</span><strong>${state.courses.length}</strong><small>Spring/Fall Curriculum</small></div>
    `;

    // Dept bars
    const depts = ['Computer Science', 'Electronics', 'Mechanical', 'Business Admin'];
    const maxD = Math.max(1, ...depts.map((d) => state.students.filter((s) => s.dept === d).length));
    $('#deptChart').innerHTML = depts.map((d) => {
      const c = state.students.filter((s) => s.dept === d).length;
      return `
        <div>
          <div class="bar-row-head"><span>${d}</span><span>${c} students</span></div>
          <div class="track"><div class="fill" style="width:${(c / maxD) * 100}%;background:${DEPT_COLORS[d]}"></div></div>
        </div>
      `;
    }).join('');

    // Grade distribution SVG donut
    const tiers = [
      { label: 'A+ / A (80–100%)', count: state.students.filter((s) => avgMarks(s) >= 80).length, color: '#15803d' },
      { label: 'B (70–79%)', count: state.students.filter((s) => { const a = avgMarks(s); return a >= 70 && a < 80; }).length, color: '#0284c7' },
      { label: 'C / D (40–69%)', count: state.students.filter((s) => { const a = avgMarks(s); return a >= 40 && a < 70; }).length, color: '#d97706' },
      { label: 'Below 40% (F)', count: state.students.filter((s) => avgMarks(s) < 40).length, color: '#b91c1c' }
    ];
    const r = 52, circ = 2 * Math.PI * r;
    let off = 0;
    const arcs = tiers.map((t) => {
      const len = n ? (t.count / n) * circ : 0;
      const seg = `<circle cx="70" cy="70" r="${r}" fill="none" stroke="${t.color}" stroke-width="18" stroke-dasharray="${len} ${circ}" stroke-dashoffset="${-off}" transform="rotate(-90 70 70)"/>`;
      off += len;
      return seg;
    }).join('');

    $('#gradeChart').innerHTML = `
      <svg width="140" height="140" viewBox="0 0 140 140" role="img" aria-label="Grade distribution chart">
        <circle cx="70" cy="70" r="${r}" fill="none" stroke="#e5e0d8" stroke-width="18"/>
        ${arcs}
        <text x="70" y="75" text-anchor="middle" font-size="22" font-weight="800" fill="#1c1917">${n}</text>
      </svg>
      <div class="legend">
        ${tiers.map((t) => `<div class="legend-row"><span><span class="dot" style="background:${t.color}"></span>${t.label}</span><strong>${t.count}</strong></div>`).join('')}
      </div>
    `;

    // Top students
    const top = [...state.students].sort((a, b) => avgMarks(b) - avgMarks(a)).slice(0, 4);
    $('#topStudentsList').innerHTML = top.map((s) => `
      <div class="list-item">
        <div><strong>${esc(s.name)}</strong><div class="muted" style="font-size:12px">${esc(s.roll)} · ${esc(s.dept)}</div></div>
        <span class="badge b-ok">${calcGpa(avgMarks(s))} GPA (${gradeOf(avgMarks(s))})</span>
      </div>
    `).join('');

    // Low attendance
    $('#lowAttendanceList').innerHTML = lowAtt.length ? lowAtt.map((s) => `
      <div class="list-item">
        <div><strong>${esc(s.name)}</strong><div class="muted" style="font-size:12px">${esc(s.roll)} · ${esc(s.dept)}</div></div>
        <span class="badge b-bad">${attPct(s)}%</span>
      </div>
    `).join('') : '<p class="muted">All students meet the 75% minimum attendance threshold.</p>';
  }

  function renderStudents() {
    const q = ($('#stuSearch').value || '').trim().toLowerCase();
    const dept = $('#stuDeptFilter').value;
    const yr = $('#stuYearFilter').value;

    const list = state.students.filter((s) => {
      if (dept !== 'all' && s.dept !== dept) return false;
      if (yr !== 'all' && s.year !== yr) return false;
      if (q && !`${s.name} ${s.roll} ${s.email} ${s.dept}`.toLowerCase().includes(q)) return false;
      return true;
    });

    $('#stuCountMsg').textContent = `Showing ${list.length} of ${state.students.length} students`;
    $('#stuEmpty').hidden = list.length > 0;
    $('#stuTableCard').hidden = list.length === 0;

    $('#stuTableBody').innerHTML = list.map((s) => {
      const att = attPct(s);
      const avg = avgMarks(s);
      return `
        <tr>
          <td><strong>${esc(s.name)}</strong><div class="muted" style="font-size:12px">${esc(s.email)}</div></td>
          <td style="font-family:monospace">${esc(s.roll)}</td>
          <td>${esc(s.dept)}</td>
          <td>${esc(s.year)}</td>
          <td><span class="badge ${att >= 75 ? 'b-ok' : 'b-bad'}">${att}%</span></td>
          <td><strong>${calcGpa(avg)}</strong> (${gradeOf(avg)})</td>
          <td class="right">
            <button class="ico-btn" data-prof="${s.id}">View</button>
            <button class="ico-btn" data-edit-stu="${s.id}">Edit</button>
            <button class="ico-btn del" data-del-stu="${s.id}">Delete</button>
          </td>
        </tr>
      `;
    }).join('');
  }

  function renderAttendance() {
    const date = $('#attDate').value;
    const dept = $('#attDeptFilter').value;
    const dayMap = state.attendanceLog[date] || {};
    const list = state.students.filter((s) => dept === 'all' || s.dept === dept);

    $('#attTableBody').innerHTML = list.map((s) => {
      const st = dayMap[s.id] || '';
      const pct = attPct(s);
      return `
        <tr>
          <td><strong>${esc(s.name)}</strong></td>
          <td style="font-family:monospace">${esc(s.roll)}</td>
          <td>${esc(s.dept)}</td>
          <td><span class="badge ${pct >= 75 ? 'b-ok' : 'b-bad'}">${pct}% (${s.attended}/${s.totalClasses})</span></td>
          <td>
            <div class="att-btns">
              <button class="att-btn p ${st === 'Present' ? 'on' : ''}" data-mark-att="${s.id}" data-status="Present">Present</button>
              <button class="att-btn l ${st === 'Late' ? 'on' : ''}" data-mark-att="${s.id}" data-status="Late">Late</button>
              <button class="att-btn a ${st === 'Absent' ? 'on' : ''}" data-mark-att="${s.id}" data-status="Absent">Absent</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  function setAttendance(stuId, status) {
    const date = $('#attDate').value;
    if (!date) return;
    if (!state.attendanceLog[date]) state.attendanceLog[date] = {};
    const prev = state.attendanceLog[date][stuId];
    if (prev === status) return;

    const stu = state.students.find((s) => s.id === stuId);
    if (!stu) return;

    if (!prev) {
      stu.totalClasses += 1;
      if (status === 'Present' || status === 'Late') stu.attended += 1;
    } else {
      const wasAttended = prev === 'Present' || prev === 'Late';
      const nowAttended = status === 'Present' || status === 'Late';
      if (!wasAttended && nowAttended) stu.attended += 1;
      if (wasAttended && !nowAttended) stu.attended = Math.max(0, stu.attended - 1);
    }

    state.attendanceLog[date][stuId] = status;
    saveState();
    renderAttendance();
    renderDashboard();
  }

  function renderMarks() {
    const q = ($('#marksSearch').value || '').trim().toLowerCase();
    const dept = $('#marksDeptFilter').value;
    const list = state.students.filter((s) => {
      if (dept !== 'all' && s.dept !== dept) return false;
      if (q && !`${s.name} ${s.roll}`.toLowerCase().includes(q)) return false;
      return true;
    });

    $('#marksTableBody').innerHTML = list.map((s) => {
      const m = s.marks || [0, 0, 0, 0];
      const avg = avgMarks(s);
      const pass = avg >= 40;
      return `
        <tr>
          <td><strong>${esc(s.name)}</strong><div class="muted" style="font-size:12px">${esc(s.roll)} · ${esc(s.dept)}</div></td>
          <td>${m[0]}</td>
          <td>${m[1]}</td>
          <td>${m[2]}</td>
          <td>${m[3]}</td>
          <td><strong>${avg}%</strong></td>
          <td><span class="badge ${pass ? 'b-ok' : 'b-bad'}">${calcGpa(avg)} · ${gradeOf(avg)}</span></td>
          <td class="right"><button class="ico-btn" data-edit-marks="${s.id}">Edit Marks</button></td>
        </tr>
      `;
    }).join('');
  }

  function renderCourses() {
    $('#coursesGrid').innerHTML = state.courses.map((c) => `
      <article class="course-card">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="course-code">${esc(c.code)}</span>
          <span class="badge b-warn">${c.credits} Credits</span>
        </div>
        <h3>${esc(c.title)}</h3>
        <div class="muted" style="font-size:12.5px">${esc(c.dept)} · ${esc(c.faculty)}</div>
      </article>
    `).join('');

    $('#timetableBody').innerHTML = TIMETABLE.map((r) => `
      <tr>
        <td><strong>${esc(r.time)}</strong></td>
        <td>${esc(r.mon)}</td>
        <td>${esc(r.tue)}</td>
        <td>${esc(r.wed)}</td>
        <td>${esc(r.thu)}</td>
        <td>${esc(r.fri)}</td>
      </tr>
    `).join('');
  }

  function openStudentModal(id = null) {
    $('#studentForm').reset();
    ['#eStuName', '#eStuRoll', '#eStuEmail', '#eStuPhone'].forEach((s) => ($(s).textContent = ''));
    if (id) {
      const s = state.students.find((x) => x.id === id);
      if (!s) return;
      $('#stuModalTitle').textContent = 'Edit Student';
      $('#stuEditId').value = s.id;
      $('#fStuName').value = s.name;
      $('#fStuRoll').value = s.roll;
      $('#fStuEmail').value = s.email;
      $('#fStuPhone').value = s.phone;
      $('#fStuDept').value = s.dept;
      $('#fStuYear').value = s.year;
    } else {
      $('#stuModalTitle').textContent = 'Enroll Student';
      $('#stuEditId').value = '';
    }
    $('#studentModal').hidden = false;
  }

  function openProfileModal(id) {
    const s = state.students.find((x) => x.id === id);
    if (!s) return;
    const avg = avgMarks(s);
    $('#profileBody').innerHTML = `
      <h3 style="margin:0 0 4px">${esc(s.name)}</h3>
      <p class="muted" style="margin:0 0 14px">${esc(s.roll)} · ${esc(s.dept)} · ${esc(s.year)}</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px">
        <div class="kpi"><span>Email</span><strong style="font-size:13.5px">${esc(s.email)}</strong></div>
        <div class="kpi"><span>Phone</span><strong style="font-size:13.5px">${esc(s.phone)}</strong></div>
        <div class="kpi"><span>Attendance</span><strong>${attPct(s)}%</strong><small>${s.attended}/${s.totalClasses} classes</small></div>
        <div class="kpi"><span>Academic GPA</span><strong>${calcGpa(avg)}</strong><small>Average ${avg}% (Grade ${gradeOf(avg)})</small></div>
      </div>
      <div class="muted" style="font-size:12.5px">Subject Scores: ${(s.marks || []).join(' / ')}</div>
    `;
    $('#profileModal').hidden = false;
  }

  // Events
  $$('.nav-item').forEach((b) => b.addEventListener('click', () => switchView(b.dataset.view)));
  $('#openSidebarBtn').addEventListener('click', () => { $('#sidebar').classList.add('open'); $('#sidebarBackdrop').classList.add('open'); });
  $('#closeSidebarBtn').addEventListener('click', () => { $('#sidebar').classList.remove('open'); $('#sidebarBackdrop').classList.remove('open'); });
  $('#sidebarBackdrop').addEventListener('click', () => { $('#sidebar').classList.remove('open'); $('#sidebarBackdrop').classList.remove('open'); });

  $('#addStudentBtn').addEventListener('click', () => openStudentModal());
  $('#addCourseBtn').addEventListener('click', () => { $('#courseForm').reset(); $('#courseModal').hidden = false; });

  document.body.addEventListener('click', (e) => {
    const go = e.target.closest('[data-goto]');
    if (go) switchView(go.dataset.goto);

    const prof = e.target.closest('[data-prof]');
    if (prof) openProfileModal(prof.dataset.prof);

    const editStu = e.target.closest('[data-edit-stu]');
    if (editStu) openStudentModal(editStu.dataset.editStu);

    const delStu = e.target.closest('[data-del-stu]');
    if (delStu) {
      const s = state.students.find((x) => x.id === delStu.dataset.delStu);
      if (s && window.confirm(`Remove student ${s.name} (${s.roll})?`)) {
        state.students = state.students.filter((x) => x.id !== s.id);
        saveState();
        renderAll();
        toast(`Removed ${s.name}`);
      }
    }

    const markAtt = e.target.closest('[data-mark-att]');
    if (markAtt) setAttendance(markAtt.dataset.markAtt, markAtt.dataset.status);

    const editMarks = e.target.closest('[data-edit-marks]');
    if (editMarks) {
      const s = state.students.find((x) => x.id === editMarks.dataset.editMarks);
      if (!s) return;
      $('#marksStuId').value = s.id;
      $('#marksStuLabel').textContent = `${s.name} (${s.roll})`;
      $('#m1').value = s.marks[0];
      $('#m2').value = s.marks[1];
      $('#m3').value = s.marks[2];
      $('#m4').value = s.marks[3];
      $('#eMarks').textContent = '';
      $('#marksModal').hidden = false;
    }

    const cl = e.target.closest('[data-close]');
    if (cl) $('#' + cl.dataset.close).hidden = true;
  });

  $$('.modal-backdrop').forEach((bd) => bd.addEventListener('click', (e) => { if (e.target === bd) bd.hidden = true; }));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') $$('.modal-backdrop').forEach((m) => (m.hidden = true));
  });

  $('#studentForm').addEventListener('submit', (e) => {
    e.preventDefault();
    ['#eStuName', '#eStuRoll', '#eStuEmail', '#eStuPhone'].forEach((s) => ($(s).textContent = ''));
    const editId = $('#stuEditId').value;
    const name = $('#fStuName').value.trim();
    const roll = $('#fStuRoll').value.trim().toUpperCase();
    const email = $('#fStuEmail').value.trim().toLowerCase();
    const phone = $('#fStuPhone').value.trim();
    const dept = $('#fStuDept').value;
    const year = $('#fStuYear').value;

    let ok = true;
    if (name.length < 2) { $('#eStuName').textContent = 'Enter full name.'; ok = false; }
    if (!roll) { $('#eStuRoll').textContent = 'Roll number required.'; ok = false; }
    else if (state.students.some((s) => s.roll.toUpperCase() === roll && s.id !== editId)) {
      $('#eStuRoll').textContent = 'Roll number already exists.'; ok = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $('#eStuEmail').textContent = 'Enter valid email.'; ok = false; }
    if (phone.replace(/\D/g, '').length < 7) { $('#eStuPhone').textContent = 'Enter valid phone.'; ok = false; }
    if (!ok) return;

    if (editId) {
      const s = state.students.find((x) => x.id === editId);
      if (s) Object.assign(s, { name, roll, email, phone, dept, year });
      toast(`Updated ${name}`);
    } else {
      state.students.unshift({ id: 's-' + Date.now(), roll, name, email, phone, dept, year, attended: 20, totalClasses: 22, marks: [80, 82, 84, 78] });
      toast(`Enrolled ${name}`);
    }
    saveState();
    $('#studentModal').hidden = true;
    renderAll();
  });

  $('#marksForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const vals = [$('#m1').value, $('#m2').value, $('#m3').value, $('#m4').value].map(Number);
    if (vals.some((v) => !Number.isFinite(v) || v < 0 || v > 100)) {
      $('#eMarks').textContent = 'All marks must be between 0 and 100.';
      return;
    }
    const s = state.students.find((x) => x.id === $('#marksStuId').value);
    if (s) {
      s.marks = vals;
      saveState();
      renderAll();
      toast(`Updated marks for ${s.name}`);
    }
    $('#marksModal').hidden = true;
  });

  $('#courseForm').addEventListener('submit', (e) => {
    e.preventDefault();
    ['#ecCode', '#ecTitle', '#ecFaculty'].forEach((s) => ($(s).textContent = ''));
    const code = $('#cCode').value.trim().toUpperCase();
    const title = $('#cTitle').value.trim();
    const dept = $('#cDept').value;
    const faculty = $('#cFaculty').value.trim();
    const credits = Number($('#cCredits').value) || 3;

    let ok = true;
    if (!code) { $('#ecCode').textContent = 'Course code required.'; ok = false; }
    if (title.length < 3) { $('#ecTitle').textContent = 'Course title required.'; ok = false; }
    if (faculty.length < 3) { $('#ecFaculty').textContent = 'Instructor name required.'; ok = false; }
    if (!ok) return;

    state.courses.push({ id: 'c-' + Date.now(), code, title, dept, faculty, credits });
    saveState();
    $('#courseModal').hidden = true;
    renderAll();
    toast(`Added course ${code}`);
  });

  $('#markAllPresentBtn').addEventListener('click', () => {
    const dept = $('#attDeptFilter').value;
    state.students.filter((s) => dept === 'all' || s.dept === dept).forEach((s) => setAttendance(s.id, 'Present'));
    toast('Marked filtered students Present');
  });

  ['#stuSearch', '#stuDeptFilter', '#stuYearFilter'].forEach((s) => $(s).addEventListener('input', renderStudents));
  $('#clearStuFilters').addEventListener('click', () => {
    $('#stuSearch').value = '';
    $('#stuDeptFilter').value = 'all';
    $('#stuYearFilter').value = 'all';
    renderStudents();
  });

  ['#attDate', '#attDeptFilter'].forEach((s) => $(s).addEventListener('change', renderAttendance));
  ['#marksSearch', '#marksDeptFilter'].forEach((s) => $(s).addEventListener('input', renderMarks));

  $('#resetDemoBtn').addEventListener('click', () => {
    if (window.confirm('Restore default sample students, courses, and attendance?')) {
      state = {
        students: JSON.parse(JSON.stringify(DEFAULT_STUDENTS)),
        courses: JSON.parse(JSON.stringify(DEFAULT_COURSES)),
        attendanceLog: {}
      };
      saveState();
      renderAll();
      toast('Demo campus data restored');
    }
  });

  $('#attDate').value = new Date().toISOString().slice(0, 10);
  renderAll();
})();
