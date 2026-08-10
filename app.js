// ── STORAGE ──
const KEY = 'na_data_v1';
function load() {
  try { const r = localStorage.getItem(KEY); if (r) return JSON.parse(r); } catch(e){}
  return { meals:{}, moves:{}, scenario:{ answered:[], streak:0, byDate:{}, lastStreakDate:null } };
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(db)); return true; }
  catch(e) { return false; }
}
let db = load();
if (!db.scenario.byDate) db.scenario.byDate = {};

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function dateStr(d) { return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
const TODAY = todayStr();
const WEEKDAY_VN = ['Chủ Nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];

// ── TOAST ──
let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

// ── NAV ──
function goto(tab, btn) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('pg-' + tab).classList.add('active');
  if (btn) btn.classList.add('active');
  else document.querySelectorAll('.tab-btn')[['home','meal','move','scenario','dashboard'].indexOf(tab)].classList.add('active');
  if (tab === 'home') renderHome();
  if (tab === 'meal') { mealTab = pickDefaultMealTab(); renderMealScreen(); }
  if (tab === 'move') renderMoveScreen();
  if (tab === 'scenario') renderScenario();
  if (tab === 'dashboard') renderDashboard();
}

// ── MEAL GROUPS CONFIG ──
const GROUPS = [
  { k:'rice', label:'Cơm / tinh bột', icon:'🍚' },
  { k:'veg', label:'Rau', icon:'🥦' },
  { k:'protein', label:'Đạm (thịt/cá/trứng)', icon:'🍖' },
  { k:'soup', label:'Canh', icon:'🍲' },
  { k:'snack', label:'Có ăn vặt thêm', icon:'🍪' },
];
const MEAL_NAMES = ['Sáng','Trưa','Tối'];
const CTX_WHERE = ['Ở nhà','Ăn ngoài'];
const CTX_WHY = ['Đói thật','Vì thèm/cảm xúc'];
const CTX_FULL = ['Vẫn còn đói','Vừa đủ','No căng'];

let mealTab = 'Trưa';
let mealPicked = { rice:false, veg:false, protein:false, soup:false, snack:false };
let mealCtx = { where:null, why:null, full:null };
let currentPhoto = null;

function pickDefaultMealTab() {
  const todayMeals = db.meals[TODAY] || {};
  for (const m of MEAL_NAMES) if (!todayMeals[m]) return m;
  return 'Trưa';
}

function computeMealScore(groups) {
  let s = 0;
  if (groups.rice) s += 20;
  if (groups.veg) s += 35;
  if (groups.protein) s += 30;
  if (groups.soup) s += 15;
  if (groups.snack) s -= 20;
  return Math.max(0, Math.min(100, s));
}
function buildFeedback(groups) {
  return [
    { ok: groups.veg, label: groups.veg ? 'Có rau' : 'Chưa có rau' },
    { ok: groups.protein, label: groups.protein ? 'Có đạm' : 'Chưa có đạm' },
    { ok: groups.rice, label: groups.rice ? 'Có tinh bột' : 'Không có tinh bột' },
    { ok: groups.soup, label: groups.soup ? 'Có canh' : null },
    { ok: !groups.snack, label: groups.snack ? 'Có ăn vặt thêm ngoài bữa' : null },
  ].filter(l => l.label);
}

// ── PHOTO ──
function onPhotoSelected(e) {
  const file = e.target.files[0];
  if (!file) return;
  document.getElementById('photo-preview-wrap').innerHTML = '<div class="photo-loading">Đang xử lý ảnh…</div>';
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const maxW = 640;
      const scale = Math.min(1, maxW / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      currentPhoto = canvas.toDataURL('image/jpeg', 0.55);
      renderPhotoPreview();
    };
    img.onerror = () => { currentPhoto = null; renderPhotoPreview(); showToast('Không đọc được ảnh này, thử lại nhé'); };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
  e.target.value = '';
}
function removePhoto() { currentPhoto = null; renderPhotoPreview(); }
function renderPhotoPreview() {
  const wrap = document.getElementById('photo-preview-wrap');
  const addBtn = document.getElementById('btn-photo-add');
  if (currentPhoto) {
    wrap.innerHTML = `<div class="photo-thumb"><img src="${currentPhoto}"><div class="rm" onclick="removePhoto()">✕</div></div>`;
    addBtn.style.display = 'none';
  } else {
    wrap.innerHTML = '';
    addBtn.style.display = 'inline-block';
  }
}

function renderMealScreen() {
  const tabsEl = document.getElementById('meal-tabs');
  tabsEl.innerHTML = MEAL_NAMES.map(m => {
    const done = (db.meals[TODAY] || {})[m];
    return `<div class="chip ${mealTab===m?'active food-c':''}" onclick="selectMealTab('${m}')">${m}${done?' ✓':''}</div>`;
  }).join('');

  const saved = (db.meals[TODAY] || {})[mealTab];
  mealPicked = saved ? {...saved.groups} : { rice:false, veg:false, protein:false, soup:false, snack:false };
  mealCtx = saved && saved.ctx ? {...saved.ctx} : { where:null, why:null, full:null };
  currentPhoto = saved && saved.photo ? saved.photo : null;
  renderGroupList();
  renderCtxChips();
  renderPhotoPreview();

  document.getElementById('meal-feedback').style.display = 'none';
  renderMealHistory();
}
function selectMealTab(m) { mealTab = m; renderMealScreen(); }
function renderGroupList() {
  const el = document.getElementById('group-list');
  el.innerHTML = GROUPS.map(g => `
    <div class="group-item ${mealPicked[g.k]?'picked':''}" onclick="toggleGroup('${g.k}')">
      <span class="gi-icon">${g.icon}</span>
      <span class="gi-label">${g.label}</span>
      <span class="gi-dot"></span>
    </div>`).join('');
}
function toggleGroup(k) { mealPicked[k] = !mealPicked[k]; renderGroupList(); }

function renderCtxChips() {
  const mk = (id, opts, key) => {
    document.getElementById(id).innerHTML = opts.map(o =>
      `<div class="ctx-chip ${mealCtx[key]===o?'active':''}" onclick="setCtx('${key}','${o}')">${o}</div>`
    ).join('');
  };
  mk('ctx-where', CTX_WHERE, 'where');
  mk('ctx-why', CTX_WHY, 'why');
  mk('ctx-full', CTX_FULL, 'full');
}
function setCtx(key, val) { mealCtx[key] = (mealCtx[key] === val ? null : val); renderCtxChips(); }

function saveMeal() {
  if (!db.meals[TODAY]) db.meals[TODAY] = {};
  const score = computeMealScore(mealPicked);
  const entry = { groups: {...mealPicked}, ctx: {...mealCtx}, score, time: Date.now() };
  if (currentPhoto) entry.photo = currentPhoto;
  db.meals[TODAY][mealTab] = entry;
  const ok = save();
  const fb = document.getElementById('meal-feedback');
  fb.style.display = 'block';
  if (!ok) {
    delete entry.photo;
    db.meals[TODAY][mealTab] = entry;
    save();
    fb.innerHTML = `<div class="error-banner">⚠️ Bộ nhớ trình duyệt gần đầy nên ảnh chưa lưu được lần này. Phần chấm điểm vẫn đã lưu bình thường.</div>`;
  } else {
    const lines = buildFeedback(mealPicked);
    fb.innerHTML = `
      <div class="fb-score"><span>${score}</span><span class="fs-label">điểm</span></div>
      ${lines.map(l => `<div class="fb-line ${l.ok?'ok':'no'}"><span class="fi">${l.ok?'✓':'✗'}</span>${l.label}</div>`).join('')}`;
  }
  renderMealScreenKeepFeedback();
  renderHome();
  showToast('✓ Đã lưu bữa ' + mealTab.toLowerCase());
}
function renderMealScreenKeepFeedback() {
  const tabsEl = document.getElementById('meal-tabs');
  tabsEl.innerHTML = MEAL_NAMES.map(m => {
    const done = (db.meals[TODAY] || {})[m];
    return `<div class="chip ${mealTab===m?'active food-c':''}" onclick="selectMealTab('${m}')">${m}${done?' ✓':''}</div>`;
  }).join('');
  renderGroupList();
  renderCtxChips();
  renderPhotoPreview();
  renderMealHistory();
}
function renderMealHistory() {
  const el = document.getElementById('meal-history');
  const todayMeals = db.meals[TODAY] || {};
  const keys = Object.keys(todayMeals);
  if (!keys.length) { el.innerHTML = '<div class="hist-empty">Chưa có bữa nào được lưu hôm nay. Chọn nhóm món ở trên rồi bấm Lưu.</div>'; return; }
  el.innerHTML = keys.map(m => {
    const e = todayMeals[m];
    return `<div class="hist-item"><span>${e.photo ? '📷 ' : ''}${m}</span><span>${e.score} điểm</span></div>`;
  }).join('');
}

// ── MOVE ──
const MOVE_TABS = ['Đi bộ','Chạy','Tạ'];
const EXERCISES = ['Goblet Squat','Floor Press','Dumbbell Row','Lunge','Shoulder Press','Romanian Deadlift'];
const WALK_PURPOSE = ['Giải lao giữa giờ','Đi bộ có chủ đích'];
const RUN_TYPE = ['Chạy nhẹ','Chạy dài'];
let moveTab = 'Tạ';
let exNotes = { 'Goblet Squat':'', 'Floor Press':'', 'Dumbbell Row':'', 'Lunge':'', 'Shoulder Press':'', 'Romanian Deadlift':'' };
let rirVal = null;
let cardioVal = ''; let fastedVal = false;
let walkPurpose = null; let runType = null;

function renderMoveScreen() {
  document.getElementById('move-day-sub').textContent = WEEKDAY_VN[new Date().getDay()];
  renderMoveTabsChips();
  document.getElementById('move-feedback').style.display = 'none';
  renderMoveBody();
  renderMoveHistory();
}
function renderMoveTabsChips() {
  const tabsEl = document.getElementById('move-tabs');
  tabsEl.innerHTML = MOVE_TABS.map(t => `<div class="chip ${moveTab===t?'active move-c':''}" onclick="selectMoveTab('${t}')">${t}</div>`).join('');
}
function selectMoveTab(t) { moveTab = t; renderMoveTabsChips(); renderMoveBody(); }
function renderMoveBody() {
  const el = document.getElementById('move-body');
  if (moveTab === 'Tạ') {
    el.innerHTML = EXERCISES.map(ex => `
      <div class="ex-card">
        <div class="ex-name">${ex}</div>
        <input class="ex-input" placeholder="VD: 6kg × 3 hiệp" value="${exNotes[ex]}" oninput="exNotes['${ex}']=this.value">
      </div>`).join('') + `
      <div class="rir-box">
        <div class="rt">Hôm nay còn sức không?</div>
        <div class="rir-row">
          ${['😫','😮‍💨','🙂','😌'].map((e,i) => `<div class="rir-opt ${rirVal===i?'active':''}" onclick="setRir(${i})">${e}</div>`).join('')}
        </div>
      </div>`;
  } else if (moveTab === 'Đi bộ') {
    el.innerHTML = `
      <div class="cardio-box">
        <div class="ct">Quãng đường hoặc thời gian</div>
        <input class="cardio-input" placeholder="VD: 20 phút hoặc 2km" value="${cardioVal}" oninput="cardioVal=this.value">
      </div>
      <div class="context-block" style="padding:0 20px; margin-top:0">
        <div class="ctx-row">
          <div class="ctx-label">Mục đích đi bộ</div>
          <div class="ctx-chips">
            ${WALK_PURPOSE.map(p => `<div class="ctx-chip ${walkPurpose===p?'active':''}" onclick="setWalkPurpose('${p}')">${p}</div>`).join('')}
          </div>
        </div>
      </div>`;
  } else {
    el.innerHTML = `
      <div class="cardio-box">
        <div class="ct">Quãng đường hoặc thời gian</div>
        <input class="cardio-input" placeholder="VD: 3km hoặc 25 phút" value="${cardioVal}" oninput="cardioVal=this.value">
      </div>
      <div class="context-block" style="padding:0 20px; margin-top:0">
        <div class="ctx-row">
          <div class="ctx-label">Loại buổi chạy</div>
          <div class="ctx-chips">
            ${RUN_TYPE.map(r => `<div class="ctx-chip ${runType===r?'active':''}" onclick="setRunType('${r}')">${r}</div>`).join('')}
          </div>
        </div>
      </div>
      <div class="fasted-row" onclick="toggleFasted()">
        <span class="fasted-dot ${fastedVal?'on':''}"></span>
        <span class="ft">Chạy lúc bụng đói (fasted)?</span>
      </div>`;
  }
}
function setWalkPurpose(p) { walkPurpose = (walkPurpose === p ? null : p); renderMoveBody(); }
function setRunType(r) { runType = (runType === r ? null : r); renderMoveBody(); }
function setRir(i) { rirVal = (rirVal === i ? null : i); renderMoveBody(); }
function toggleFasted() { fastedVal = !fastedVal; renderMoveBody(); }

function saveMove() {
  if (!db.moves[TODAY]) db.moves[TODAY] = [];
  let entry, fbHtml;
  if (moveTab === 'Tạ') {
    const doneEx = EXERCISES.filter(ex => exNotes[ex].trim());
    entry = { type:'Tạ', notes: {...exNotes}, rir: rirVal, time: Date.now() };
    fbHtml = `<div class="fb-line ok"><span class="fi">✓</span>Đã ghi ${doneEx.length}/${EXERCISES.length} bài${rirVal!=null?` · RIR ${rirVal}`:''}</div>`;
  } else if (moveTab === 'Đi bộ') {
    entry = { type: 'Đi bộ', detail: cardioVal, purpose: walkPurpose, time: Date.now() };
    fbHtml = `<div class="fb-line ok"><span class="fi">✓</span>Đã ghi đi bộ${cardioVal?': '+cardioVal:''}${walkPurpose?' · '+walkPurpose:''}</div>`;
  } else {
    entry = { type: 'Chạy', detail: cardioVal, fasted: fastedVal, runType: runType, time: Date.now() };
    fbHtml = `<div class="fb-line ok"><span class="fi">✓</span>Đã ghi chạy${cardioVal?': '+cardioVal:''}${runType?' · '+runType:''}</div>`;
  }
  db.moves[TODAY].push(entry);
  save();
  const fb = document.getElementById('move-feedback');
  fb.style.display = 'block';
  fb.innerHTML = fbHtml;
  renderMoveHistory();
  renderHome();
  showToast('✓ Đã lưu buổi tập');
}
function renderMoveHistory() {
  const el = document.getElementById('move-history');
  const list = db.moves[TODAY] || [];
  if (!list.length) { el.innerHTML = '<div class="hist-empty">Chưa có buổi tập nào được lưu hôm nay.</div>'; return; }
  el.innerHTML = list.map(e => {
    if (e.type === 'Tạ') {
      const notes = EXERCISES.filter(ex => e.notes && e.notes[ex]).map(ex => `${ex}: ${e.notes[ex]}`);
      return `<div class="hist-item hist-item-col">
        <div class="hist-item-top"><span>🏋️ Tập tạ</span><span>RIR ${e.rir ?? '—'}</span></div>
        <div class="hist-item-sub">${notes.length ? notes.join(' · ') : 'Không ghi chi tiết bài tập'}</div>
      </div>`;
    }
    const extra = e.type === 'Đi bộ' ? (e.purpose || '') : (e.runType || '');
    return `<div class="hist-item"><span>${e.type==='Chạy'?'🏃':'🚶'} ${e.type}</span><span>${[e.detail, extra].filter(Boolean).join(' · ') || '—'}</span></div>`;
  }).join('');
}

// ── HOME — phân cấp ưu tiên rõ ràng ──
function renderHome() {
  const hour = new Date().getHours();
  document.getElementById('home-title').textContent = hour < 11 ? 'Chào buổi sáng' : hour < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
  document.getElementById('home-sub').textContent = WEEKDAY_VN[new Date().getDay()] + ' · Hôm nay';

  const todayMeals = db.meals[TODAY] || {};
  const scores = Object.values(todayMeals).map(m => m.score);
  const avgScore = scores.length ? Math.round(scores.reduce((a,b)=>a+b,0)/scores.length) : 0;
  renderPlateRing(avgScore);

  const mealCount = Object.keys(todayMeals).length;
  const mealDone = mealCount >= 1;
  const moveDone = !!(db.moves[TODAY] && db.moves[TODAY].length);
  const scenarioDone = db.scenario.answeredToday === TODAY;

  const items = [
    { key:'meal', cls:'food', icon:'🍽️', title:'Chấm bữa ăn', done:mealDone,
      sub: mealCount ? `Đã chấm ${mealCount}/3 bữa hôm nay` : 'Chưa chấm bữa nào hôm nay' },
    { key:'move', cls:'move', icon:'🏃‍♀️', title:'Ghi vận động', done:moveDone,
      sub: moveDone ? `Đã ghi ${db.moves[TODAY].length} buổi hôm nay` : 'Chưa ghi buổi tập nào hôm nay' },
    { key:'scenario', cls:'scenario', icon:'🎯', title:'Tình huống hôm nay', done:scenarioDone,
      sub: scenarioDone ? 'Đã học tình huống hôm nay' : 'Có 1 tình huống mới, chưa xem' },
  ];
  const priority = items.find(i => !i.done);
  const container = document.getElementById('home-cards');

  if (!priority) {
    container.innerHTML = `
      <div class="all-done-card">
        <div class="adc-icon">🌿</div>
        <div class="adc-title">Hôm nay bạn đã hoàn thành đủ 3 việc</div>
        <div class="adc-sub">Chấm bữa ăn · Ghi vận động · Tình huống — hẹn gặp lại ngày mai!</div>
      </div>`;
    renderWeek();
    return;
  }

  let html = `
    <button class="home-card ${priority.cls} priority" onclick="goto('${priority.key}')">
      <span class="hc-icon">${priority.icon}</span>
      <div class="hc-text">
        <div class="priority-badge">Tiếp theo</div>
        <div class="hc-title">${priority.title}</div>
        <div class="hc-sub">${priority.sub}</div>
      </div>
    </button>`;
  items.filter(i => i.key !== priority.key).forEach(i => {
    html += `
      <button class="home-card ${i.cls} ${i.done?'completed':''}" onclick="goto('${i.key}')">
        <span class="hc-icon">${i.icon}</span>
        <div class="hc-text">
          <div class="hc-title">${i.title}</div>
          <div class="hc-sub">${i.sub}</div>
        </div>
        ${i.done ? '<span class="hc-check">✓</span>' : ''}
      </button>`;
  });
  container.innerHTML = html;
  renderWeek();
}
function renderPlateRing(pct) {
  const svg = document.getElementById('plate-ring');
  const size = 140, r = (size-12)/2, c = 2*Math.PI*r;
  const color = pct >= 70 ? '#E8935C' : pct >= 40 ? '#D9B25C' : '#C4694F';
  svg.innerHTML = `
    <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="#EFE8D8" stroke-width="10"/>
    <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="10"
      stroke-dasharray="${c}" stroke-dashoffset="${c - (pct/100)*c}" stroke-linecap="round"
      transform="rotate(-90 ${size/2} ${size/2})"/>
    <text x="50%" y="47%" text-anchor="middle" font-family="Fraunces,serif" font-size="22" font-weight="600" fill="#2F4B3C">${pct}</text>
    <text x="50%" y="63%" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="#5C6E63">điểm hôm nay</text>`;
}
function renderWeek() {
  const el = document.getElementById('week-grid');
  const now = new Date();
  const monday = new Date(now); monday.setDate(now.getDate() - ((now.getDay()+6)%7));
  let html = '';
  for (let i=0;i<7;i++){
    const d = new Date(monday); d.setDate(monday.getDate()+i);
    const ds = dateStr(d);
    const hasMeal = !!db.meals[ds]; const hasMove = !!db.moves[ds] && db.moves[ds].length;
    const isToday = ds === TODAY;
    html += `<div class="week-cell ${isToday?'active':''}">
      <div class="wd">${['T2','T3','T4','T5','T6','T7','CN'][i]}</div>
      <div class="wi">${hasMeal||hasMove ? (hasMeal&&hasMove?'🌿🏃':hasMeal?'🌿':'🏃') : '·'}</div>
    </div>`;
  }
  el.innerHTML = html;
}

// ── SCENARIO — học 1 điều hữu ích, không phải quiz ──
let currentScenario = null;
let scenarioChosen = null;

function pickTodayScenario() {
  const remaining = SCENARIOS.filter(s => !db.scenario.answered.includes(s.id));
  const pool = remaining.length ? remaining : SCENARIOS;
  if (db.scenario.lastPickDate === TODAY && db.scenario.todayId != null) {
    return SCENARIOS.find(s => s.id === db.scenario.todayId) || pool[0];
  }
  const pick = pool[Math.floor(Math.random()*pool.length)];
  db.scenario.todayId = pick.id;
  db.scenario.lastPickDate = TODAY;
  save();
  return pick;
}

function renderScenario() {
  const alreadyAnsweredToday = db.scenario.answeredToday === TODAY;
  currentScenario = pickTodayScenario();
  scenarioChosen = null;
  const body = document.getElementById('scenario-body');

  if (alreadyAnsweredToday) {
    const log = db.scenario.byDate[TODAY];
    body.innerHTML = `
      <div class="scn-done">
        <span class="sd-icon">🌱</span>
        Bạn đã học tình huống hôm nay rồi.<br>Quay lại vào ngày mai để học thêm điều mới nhé.
      </div>
      ${log ? `<div class="scn-learn-card" style="margin:0 20px">
        <div class="scn-learn-head">💡 Điều bạn học hôm nay</div>
        <div class="scn-learn-body">${log.learn}</div>
      </div>` : ''}`;
  } else {
    renderScenarioCard();
  }
  renderScenarioStats();
}
function renderScenarioCard() {
  const s = currentScenario;
  const body = document.getElementById('scenario-body');
  body.innerHTML = `
    <div class="scn-card">
      <div class="scn-tag">${s.cat === 'food' ? '🍽️ ĂN UỐNG' : '🏃 VẬN ĐỘNG'}</div>
      <div class="scn-text">${s.text}</div>
    </div>
    <div class="scn-opts" id="scn-opts">
      ${s.options.map((o,i) => `<div class="scn-opt" onclick="chooseOption(${i})" id="opt-${i}">${o.t}</div>`).join('')}
    </div>
    <div id="scn-learn-wrap"></div>`;
}
function chooseOption(i) {
  if (scenarioChosen !== null) return;
  scenarioChosen = i;
  const s = currentScenario;
  s.options.forEach((o,idx) => {
    const el = document.getElementById('opt-'+idx);
    if (idx === i) {
      el.classList.add(o.ok ? 'ok' : 'no');
      el.innerHTML += `<div class="scn-why">${o.why}</div>`;
    }
  });
  document.getElementById('scn-learn-wrap').innerHTML = `
    <div class="scn-learn-card">
      <div class="scn-learn-head">💡 Điều bạn học được</div>
      <div class="scn-learn-body">${s.learn}</div>
      <div class="scn-when"><span>🕐</span><span><b>Áp dụng khi:</b> ${s.when}</span></div>
    </div>`;

  if (!db.scenario.answered.includes(s.id)) db.scenario.answered.push(s.id);
  db.scenario.answeredToday = TODAY;
  db.scenario.byDate[TODAY] = { id: s.id, text: s.text, chosenOk: s.options[i].ok, learn: s.learn };

  const y = new Date(); y.setDate(y.getDate()-1);
  const yesterday = dateStr(y);
  if (db.scenario.lastStreakDate === yesterday) db.scenario.streak += 1;
  else if (db.scenario.lastStreakDate !== TODAY) db.scenario.streak = 1;
  db.scenario.lastStreakDate = TODAY;

  save();
  renderScenarioStats();
  renderHome();
  showToast('✓ Đã học 1 tình huống mới');
}
function renderScenarioStats() {
  const el = document.getElementById('scenario-stats');
  el.innerHTML = `
    <div class="stat-box"><div class="sn">${db.scenario.streak}</div><div class="sl">🔥 Chuỗi ngày</div></div>
    <div class="stat-box"><div class="sn">${db.scenario.answered.length}/${SCENARIOS.length}</div><div class="sl">Đã học</div></div>`;
}

// ── RECAP — cấu trúc rõ ràng, dễ để AI/chuyên gia đọc ──
function getRecapDates(days=7) {
  const arr = [];
  for (let i=days-1; i>=0; i--) {
    const d = new Date(); d.setDate(d.getDate()-i);
    arr.push(dateStr(d));
  }
  return arr;
}
function groupsLabel(g) {
  const has = [], missing = [];
  if (g.rice) has.push('tinh bột'); else missing.push('tinh bột');
  if (g.veg) has.push('rau'); else missing.push('rau');
  if (g.protein) has.push('đạm'); else missing.push('đạm');
  if (g.soup) has.push('canh');
  if (g.snack) has.push('ăn vặt thêm');
  return { has, missing };
}
function generateRecapText() {
  const dates = getRecapDates(7);
  let out = `RECAP ĂN UỐNG & VẬN ĐỘNG\n`;
  out += `Khoảng thời gian: ${dates[0]} đến ${dates[dates.length-1]}\n`;
  out += `Ghi chú: dữ liệu do người dùng tự chấm điểm định tính, không phải đo lường calo/macro chính xác.\n`;
  out += `${'='.repeat(44)}\n`;
  let anyData = false;
  dates.forEach(ds => {
    const meals = db.meals[ds]; const moves = db.moves[ds]; const scn = db.scenario.byDate[ds];
    if (!meals && !moves && !scn) return;
    anyData = true;
    const d = new Date(ds);
    out += `\n## ${ds} (${WEEKDAY_VN[d.getDay()]})\n`;

    out += `### Bữa ăn\n`;
    if (meals) {
      MEAL_NAMES.forEach(m => {
        if (!meals[m]) return;
        const e = meals[m]; const gl = groupsLabel(e.groups);
        out += `- ${m}: ${e.score} điểm | Có: ${gl.has.join(', ')||'—'} | Thiếu: ${gl.missing.join(', ')||'—'}`;
        if (e.ctx) {
          const c = [];
          if (e.ctx.where) c.push(e.ctx.where);
          if (e.ctx.why) c.push(e.ctx.why);
          if (e.ctx.full) c.push(e.ctx.full);
          if (c.length) out += ` | Ghi chú: ${c.join(', ')}`;
        }
        out += ` | Ảnh: ${e.photo ? 'có' : 'không'}\n`;
      });
    } else out += `- (không có dữ liệu)\n`;

    out += `### Vận động\n`;
    if (moves && moves.length) {
      moves.forEach(mv => {
        if (mv.type === 'Tạ') {
          const notes = EXERCISES.filter(ex => mv.notes && mv.notes[ex]).map(ex => `${ex}: ${mv.notes[ex]}`);
          out += `- Tập tạ | ${notes.length ? notes.join('; ') : 'không ghi chi tiết'} | RIR: ${mv.rir ?? 'không ghi'}\n`;
        } else {
          const extra = mv.type === 'Đi bộ' ? mv.purpose : mv.runType;
          out += `- ${mv.type}${mv.detail ? ' | ' + mv.detail : ''}${extra ? ' | ' + extra : ''}${mv.fasted ? ' | bụng đói' : ''}\n`;
        }
      });
    } else out += `- (không có dữ liệu)\n`;

    out += `### Tình huống\n`;
    out += scn ? `- Đã học: "${scn.text}" → ${scn.chosenOk ? 'chọn đúng theo gợi ý' : 'chọn khác gợi ý, đã xem giải thích'}\n` : `- (không có dữ liệu)\n`;

    out += `### Ghi chú\n- (trống)\n`;
  });
  if (!anyData) out += `\n(Chưa có dữ liệu nào trong khoảng thời gian này.)\n`;
  return out;
}
function generateRecapHTML(text) {
  const dates = getRecapDates(7);
  let photosHtml = '';
  dates.forEach(ds => {
    const meals = db.meals[ds];
    if (!meals) return;
    MEAL_NAMES.forEach(m => {
      if (meals[m] && meals[m].photo) {
        photosHtml += `<div style="display:inline-block;margin:6px;text-align:center;font-family:sans-serif;font-size:12px">
          <img src="${meals[m].photo}" style="width:160px;height:160px;object-fit:cover;border-radius:10px;display:block"/>
          <div>${ds} · ${m} (${meals[m].score}đ)</div>
        </div>`;
      }
    });
  });
  const escaped = text.replace(/&/g,'&amp;').replace(/</g,'&lt;');
  return `<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><title>Recap ăn uống & vận động</title></head>
  <body style="font-family:sans-serif; max-width:640px; margin:24px auto; color:#2F4B3C">
    <h2>Recap ăn uống &amp; vận động</h2>
    <pre style="white-space:pre-wrap; background:#FAF6EE; padding:16px; border-radius:10px; font-size:13px">${escaped}</pre>
    <h3>Ảnh bữa ăn đính kèm</h3>
    <div>${photosHtml || '<p>(Không có ảnh nào được đính kèm.)</p>'}</div>
  </body></html>`;
}
function openRecap() {
  const text = generateRecapText();
  document.getElementById('recap-text').value = text;
  const dates = getRecapDates(7);
  document.getElementById('recap-range').textContent = `${dates[0]} → ${dates[dates.length-1]}`;
  document.getElementById('modal-bg').classList.add('show');
  document.getElementById('modal-recap').classList.add('show');
}
function closeRecap() {
  document.getElementById('modal-bg').classList.remove('show');
  document.getElementById('modal-recap').classList.remove('show');
}

// ── LỊCH TẬP THAM KHẢO (tĩnh, chỉ để xem, không ảnh hưởng dữ liệu ghi nhận) ──
function openWorkoutRef() {
  document.getElementById('modal-bg').classList.add('show');
  document.getElementById('modal-workout-ref').classList.add('show');
}
function closeWorkoutRef() {
  document.getElementById('modal-bg').classList.remove('show');
  document.getElementById('modal-workout-ref').classList.remove('show');
}
function copyRecap() {
  const ta = document.getElementById('recap-text');
  ta.select();
  try {
    navigator.clipboard.writeText(ta.value).then(() => showToast('✓ Đã copy recap')).catch(() => { document.execCommand('copy'); showToast('✓ Đã copy recap'); });
  } catch(e) { document.execCommand('copy'); showToast('✓ Đã copy recap'); }
}
function downloadRecap() {
  const text = document.getElementById('recap-text').value;
  const html = generateRecapHTML(text);
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `recap-an-uong-${TODAY}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('✓ Đã tải file recap');
}

// ── DASHBOARD — thống kê tuần/tháng, gọn dù dữ liệu nhiều ──
let dashPeriod = 'week';

function dayMealAvg(ds) {
  const meals = db.meals[ds];
  if (!meals) return null;
  const scores = Object.values(meals).map(m => m.score);
  return scores.length ? Math.round(scores.reduce((a,b)=>a+b,0)/scores.length) : null;
}
function scoreColor(pct) {
  return pct >= 70 ? '#E8935C' : pct >= 40 ? '#D9B25C' : '#C4694F';
}

function renderDashboard() {
  const tabsEl = document.getElementById('dash-period-tabs');
  tabsEl.innerHTML = `
    <div class="chip ${dashPeriod==='week'?'active food-c':''}" onclick="setDashPeriod('week')">7 ngày qua</div>
    <div class="chip ${dashPeriod==='month'?'active food-c':''}" onclick="setDashPeriod('month')">30 ngày qua</div>`;

  const days = dashPeriod === 'week' ? getRecapDates(7) : getRecapDates(30);
  let mealDayCount = 0, moveDayCount = 0, scenarioDayCount = 0, scoreSum = 0, scoreCount = 0;
  days.forEach(ds => {
    const avg = dayMealAvg(ds);
    if (avg !== null) { mealDayCount++; scoreSum += avg; scoreCount++; }
    if (db.moves[ds] && db.moves[ds].length) moveDayCount++;
    if (db.scenario.byDate[ds]) scenarioDayCount++;
  });
  const overallAvg = scoreCount ? Math.round(scoreSum / scoreCount) : 0;

  document.getElementById('dash-stats').innerHTML = `
    <div class="stat-box"><div class="sn">${overallAvg || '—'}</div><div class="sl">Điểm ăn TB</div></div>
    <div class="stat-box"><div class="sn">${moveDayCount}/${days.length}</div><div class="sl">Ngày vận động</div></div>
    <div class="stat-box"><div class="sn">${scenarioDayCount}/${days.length}</div><div class="sl">Ngày học</div></div>`;

  if (dashPeriod === 'week') {
    renderWeekChart(days);
    document.getElementById('dash-cal-wrap').innerHTML = '';
  } else {
    document.getElementById('dash-chart-wrap').innerHTML = '';
    renderMonthCalendar(days);
  }
}
function setDashPeriod(p) { dashPeriod = p; renderDashboard(); }

function renderWeekChart(days) {
  const w = 300, h = 140, barW = 28, gap = (w - barW*7) / 8;
  let bars = '';
  days.forEach((ds, i) => {
    const avg = dayMealAvg(ds);
    const barH = avg ? Math.max(6, (avg/100) * 90) : 4;
    const x = gap + i*(barW+gap);
    const y = 100 - barH;
    const color = avg ? scoreColor(avg) : '#EFE8D8';
    const d = new Date(ds);
    const hasMove = db.moves[ds] && db.moves[ds].length;
    bars += `
      <rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="5" fill="${color}"/>
      ${avg ? `<text x="${x+barW/2}" y="${y-6}" text-anchor="middle" font-size="9" font-family="Inter,sans-serif" fill="#2F4B3C">${avg}</text>` : ''}
      ${hasMove ? `<circle cx="${x+barW/2}" cy="112" r="3" fill="#6B5570"/>` : ''}
      <text x="${x+barW/2}" y="128" text-anchor="middle" font-size="9" font-family="Inter,sans-serif" fill="#5C6E63">${['CN','T2','T3','T4','T5','T6','T7'][d.getDay()]}</text>`;
  });
  document.getElementById('dash-chart-wrap').innerHTML = `
    <div class="eyebrow" style="padding:0 20px 8px">Điểm ăn uống theo ngày</div>
    <div class="dash-chart-card">
      <svg viewBox="0 0 ${w} ${h}" width="100%">${bars}</svg>
      <div class="dash-legend"><span class="dl-dot"></span> Có vận động trong ngày</div>
    </div>`;
}

function renderMonthCalendar(days) {
  let cells = '';
  days.forEach(ds => {
    const d = new Date(ds);
    const avg = dayMealAvg(ds);
    const hasMove = db.moves[ds] && db.moves[ds].length;
    const isToday = ds === TODAY;
    const bg = avg !== null ? scoreColor(avg) + '33' : 'transparent';
    const border = isToday ? 'var(--ink)' : (avg !== null ? scoreColor(avg) : 'var(--border)');
    cells += `
      <div class="cal-cell" style="background:${bg}; border-color:${border}">
        <div class="cc-day">${d.getDate()}</div>
        ${hasMove ? '<div class="cc-dot"></div>' : ''}
      </div>`;
  });
  document.getElementById('dash-cal-wrap').innerHTML = `
    <div class="eyebrow" style="padding:0 20px 8px">Lịch 30 ngày</div>
    <div class="dash-cal-card">
      <div class="cal-grid-dash">${cells}</div>
      <div class="dash-legend"><span class="dl-dot"></span> Có vận động · Màu nền = điểm ăn uống trung bình ngày đó</div>
    </div>`;
}

// ── INIT ──
renderHome();
