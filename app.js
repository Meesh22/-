(() => {
  'use strict';

  const STORAGE_KEY = 'kid_reader_club_state_v1';
  const TOTAL_DAYS = 11;
  const AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  const ORDINALS = ['', 'الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر', 'الحادي عشر'];

  const DAY_TITLES = [
    'البداية الحلوة',
    'أصدقاء الكتاب',
    'رحلة الحكايات',
    'فرسان الكلمات',
    'مستكشفو الصفحات',
    'لغز الشخصية',
    'حكاية قصيرة',
    'تحدّي القراءة',
    'نؤلّف حكاية',
    'مكتبة الفريق',
    'يوم التتويج'
  ];

  const DEFAULT_SENTENCES = [
    { text: 'الكتاب صديق وفيّ', level: 'easy' },
    { text: 'نلعب معاً ونجمع النقاط', level: 'easy' },
    { text: 'الحكاية تبدأ بسطر واحد', level: 'easy' },
    { text: 'كل يوم نكتشف كلمة جديدة', level: 'easy' },
    { text: 'الطفل القارئ يحب الحكايات الجميلة', level: 'medium' },
    { text: 'في المكتبة نقرأ قصصاً ممتعة كل يوم', level: 'medium' },
    { text: 'أصدقاء القراءة يتشاركون القصص الجميلة', level: 'medium' },
    { text: 'نادي الطفل القارئ مكان ممتع للجميع', level: 'medium' },
    { text: 'عندما نفتح كتاباً جديداً نكتشف عالماً مليئاً بالمغامرات', level: 'hard' },
    { text: 'كل حكاية جميلة تبدأ بفكرة صغيرة ثم تكبر بخيالنا', level: 'hard' }
  ];
  const makeDefaultSentences = () => DEFAULT_SENTENCES.map((s) => ({ id: uid(), ...s }));

  const DEFAULT_WORDS = [
    { word: 'كتاب', clue: 'نقرأ فيه الحكايات والقصص', level: 'easy' },
    { word: 'قلم', clue: 'نكتب به على الورقة', level: 'easy' },
    { word: 'نجمة', clue: 'تلمع في السماء ليلاً', level: 'easy' },
    { word: 'صديق', clue: 'من يحبنا ويلعب معنا', level: 'easy' },
    { word: 'حكاية', clue: 'قصة جميلة ترويها لنا', level: 'medium' },
    { word: 'مكتبة', clue: 'مكان تجتمع فيه الكتب', level: 'medium' },
    { word: 'صفحة', clue: 'ورقة من داخل الكتاب', level: 'medium' },
    { word: 'خيال', clue: 'نطير به في عالم القصص', level: 'medium' },
    { word: 'مغامرة', clue: 'رحلة مليئة بالمفاجآت', level: 'hard' },
    { word: 'مؤلف', clue: 'من يكتب الكتب والحكايات', level: 'hard' },
    { word: 'قارئ', clue: 'من يحب القراءة ويتعلّم منها', level: 'hard' },
    { word: 'معرفة', clue: 'ما نكتسبه بالقراءة والتعلّم', level: 'hard' }
  ];
  const makeDefaultWords = () => DEFAULT_WORDS.map((w) => ({ id: uid(), ...w }));

  const BUILTIN_GAMES = [
    { id: 'sentence-builder', type: 'sentence', title: 'تركيب الجمل', description: 'رتّب الكلمات المبعثرة لتكوّن جملة صحيحة', points: 10 },
    { id: 'word-order', type: 'word-order', title: 'رتب الحروف لتكتمل الكلمة', description: 'اقرأ اللغز ورتّب الحروف لاكتمال الكلمة', points: 10 },
    { id: 'letter-catch', type: 'letter-catch', title: 'التقط الحروف الساقطة', description: 'التقط الحروف من السماء لتكتمل الكلمة الظاهرة', points: 10 }
  ];

  const $ = (sel) => document.querySelector(sel);
  const toAr = (n) => String(n).replace(/\d/g, (d) => AR_DIGITS[Number(d)]);
  const escapeHtml = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  const uid = () => Math.random().toString(36).slice(2, 10);

  function defaultDays() {
    const days = {};
    for (let i = 1; i <= TOTAL_DAYS; i++) {
      days[i] = { title: DAY_TITLES[i - 1], note: '' };
    }
    return days;
  }

  function defaultState() {
    return {
      version: 1,
      currentDay: 3,
      groups: [
        { id: uid(), name: 'رواد الحكايات', points: 130, members: ['أحمد', 'ليان', 'سارة', 'يوسف', 'نورة'] },
        { id: uid(), name: 'أصدقاء الكتب', points: 95, members: ['عمر', 'جنى', 'راشد', 'مريم', 'فيصل'] },
        { id: uid(), name: 'مستكشفو الصفحات', points: 80, members: ['خالد', 'دانة', 'سلطان', 'أمل', 'بدر'] },
        { id: uid(), name: 'فرسان الكلمات', points: 65, members: ['تركي', 'ريم', 'نايف', 'لينا', 'ماجد'] }
      ],
      days: defaultDays(),
      games: BUILTIN_GAMES.map((g) => ({ ...g, day: 3 })),
      sentences: makeDefaultSentences(),
      words: makeDefaultWords(),
      history: [],
      builtinDismissed: {},
      savedAt: 0
    };
  }

  function normalizeState(raw) {
    const base = defaultState();
    if (!raw || typeof raw !== 'object') return base;
    const currentDay = Number(raw.currentDay);
    const days = { ...base.days };
    if (raw.days && typeof raw.days === 'object') {
      for (let i = 1; i <= TOTAL_DAYS; i++) {
        if (raw.days[i]) {
          days[i] = {
            title: String(raw.days[i].title ?? days[i].title),
            note: String(raw.days[i].note ?? '')
          };
        }
      }
    }
    return {
      version: 1,
      currentDay: Number.isInteger(currentDay) && currentDay >= 1 && currentDay <= TOTAL_DAYS ? currentDay : 3,
      groups: Array.isArray(raw.groups) ? raw.groups.map((g) => ({
        id: String(g?.id || uid()),
        name: String(g?.name || 'مجموعة'),
        points: Math.max(0, Math.floor(Number(g?.points) || 0)),
        members: Array.isArray(g?.members) ? g.members.map((m) => String(m ?? '')) : []
      })) : base.groups,
      days,
      games: Array.isArray(raw.games) ? raw.games.map((g) => ({
        id: String(g?.id || uid()),
        type: ['sentence', 'word-order', 'letter-catch'].includes(g?.type) ? g.type : 'custom',
        day: Math.min(TOTAL_DAYS, Math.max(1, Math.floor(Number(g?.day) || 1))),
        title: String(g?.title || 'لعبة'),
        description: String(g?.description || ''),
        points: Math.max(0, Math.floor(Number(g?.points) || 0))
      })) : [],
      sentences: Array.isArray(raw.sentences) ? raw.sentences
        .map((s) => {
          const text = String(typeof s === 'string' ? s : s?.text || '').trim();
          const level = typeof s === 'object' && ['easy', 'medium', 'hard'].includes(s.level) ? s.level : '';
          return text ? { id: String(typeof s === 'object' ? s.id || uid() : uid()), text, ...(level ? { level } : {}) } : null;
        })
        .filter(Boolean) : [],
      words: Array.isArray(raw.words) ? raw.words
        .map((w) => {
          const word = String(typeof w === 'string' ? w : w?.word || '').trim();
          const clue = String(typeof w === 'object' ? w?.clue || '' : '').trim();
          const level = typeof w === 'object' && ['easy', 'medium', 'hard'].includes(w.level) ? w.level : '';
          return word ? { id: String(typeof w === 'object' ? w.id || uid() : uid()), word, clue, ...(level ? { level } : {}) } : null;
        })
        .filter(Boolean) : [],
      history: Array.isArray(raw.history) ? raw.history.slice(0, 60).map((h) => ({
        id: String(h?.id || uid()),
        groupId: String(h?.groupId || ''),
        groupName: String(h?.groupName || ''),
        delta: Math.floor(Number(h?.delta) || 0),
        reason: String(h?.reason || ''),
        at: Number(h?.at) || Date.now()
      })) : [],
      builtinDismissed: {
        ...(raw.sentenceGameDismissed ? { sentence: true } : {}),
        ...(raw.builtinDismissed && typeof raw.builtinDismissed === 'object' ? raw.builtinDismissed : {})
      },
      savedAt: Number(raw.savedAt) || 0
    };
  }

  function ensureBuiltin(s) {
    if (!s.sentences.length) s.sentences = makeDefaultSentences();
    if (!s.words.length) s.words = makeDefaultWords();
    BUILTIN_GAMES.forEach((b) => {
      if (!s.builtinDismissed[b.type] && !s.games.some((g) => g.type === b.type)) {
        s.games.push({ ...b, day: s.currentDay });
      }
    });
    return s;
  }

  function readEmbeddedState() {
    try {
      const tag = document.getElementById('club-embedded-data');
      return tag ? normalizeState(JSON.parse(tag.textContent)) : null;
    } catch (err) {
      console.warn('تعذّر قراءة البيانات المدمجة في الملف.', err);
      return null;
    }
  }

  function readStoredState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? normalizeState(JSON.parse(raw)) : null;
    } catch (err) {
      console.warn('تعذّر قراءة البيانات المحفوظة في المتصفح.', err);
      return null;
    }
  }

  function loadState() {
    const embedded = readEmbeddedState();
    const stored = readStoredState();
    const chosen = !embedded && !stored ? defaultState()
      : !embedded ? stored
      : !stored ? embedded
      : (Number(stored.savedAt) || 0) >= (Number(embedded.savedAt) || 0) ? stored : embedded;
    return ensureBuiltin(chosen);
  }

  let state = loadState();
  function detectDataSource() {
    const embedded = readEmbeddedState();
    const stored = readStoredState();
    if (!embedded) return 'ذاكرة المتصفح';
    if (stored && Number(stored.savedAt || 0) > Number(embedded.savedAt || 0)) return 'ذاكرة المتصفح (تعديلات أحدث)';
    return 'ملف دائم مدمج';
  }
  let dataSource = detectDataSource();
  let selectedDay = state.currentDay;
  let adminTab = 'groups';
  let adminDay = state.currentDay;
  let awardGameId = null;
  let gameSession = null;
  let linkedFileHandle = null;

  /* ربط ملف حقيقي على الجهاز للحفظ التلقائي (حين يدعمه المتصفح) */
  function openHandleDb() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open('kid_reader_club_files', 1);
      req.onupgradeneeded = () => req.result.createObjectStore('handles');
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function loadLinkedFileHandle() {
    try {
      const db = await openHandleDb();
      return await new Promise((resolve) => {
        const tx = db.transaction('handles', 'readonly');
        const req = tx.objectStore('handles').get('data');
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch (e) { return null; }
  }

  async function storeLinkedFileHandle(handle) {
    try {
      const db = await openHandleDb();
      await new Promise((resolve) => {
        const tx = db.transaction('handles', 'readwrite');
        tx.objectStore('handles').put(handle, 'data');
        tx.oncomplete = resolve;
        tx.onerror = resolve;
      });
    } catch (e) { /* تخزين المقبض اختياري */ }
  }

  async function writeLinkedFile() {
    if (!linkedFileHandle) return;
    try {
      const permission = await linkedFileHandle.queryPermission({ mode: 'readwrite' });
      if (permission !== 'granted') return;
      const writable = await linkedFileHandle.createWritable();
      await writable.write(JSON.stringify(state, null, 2));
      await writable.close();
    } catch (err) {
      console.warn('تعذّرت الكتابة إلى الملف المرتبط.', err);
    }
  }

  async function initLinkedFile() {
    const handle = await loadLinkedFileHandle();
    if (!handle) return;
    linkedFileHandle = handle;
    try {
      const permission = await handle.queryPermission({ mode: 'readwrite' });
      if (permission !== 'granted') return;
      const file = await handle.getFile();
      const parsed = normalizeState(JSON.parse(await file.text()));
      if ((Number(parsed.savedAt) || 0) > (Number(state.savedAt) || 0)) {
        state = ensureBuiltin(parsed);
        dataSource = 'ملف مرتبط على الجهاز';
        selectedDay = state.currentDay;
        renderPublic();
        if (!$('#adminOverlay').hidden) renderAdmin();
      }
    } catch (err) { /* نبقي البيانات الحالية */ }
  }

  function save() {
    state.savedAt = Date.now();
    if (dataSource === 'ملف دائم مدمج') dataSource = 'ذاكرة المتصفح (تعديلات أحدث)';
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      toast('تعذّر الحفظ في المتصفح، أنشئ ملفاً دائماً من تبويب البيانات');
      console.error(err);
    }
    writeLinkedFile();
  }

  function toast(msg) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    $('#toastWrap').appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  function getGroup(id) {
    return state.groups.find((g) => g.id === id);
  }

  function addPoints(groupId, delta, reason = '') {
    const group = getGroup(groupId);
    if (!group || !delta) return;
    const applied = Math.max(-group.points, delta);
    if (applied === 0) {
      toast('لا يمكن خصم أكثر من رصيد المجموعة');
      return;
    }
    group.points += applied;
    state.history.unshift({
      id: uid(), groupId, groupName: group.name,
      delta: applied, reason, at: Date.now()
    });
    state.history = state.history.slice(0, 60);
    save();
    renderPublic();
    if (!$('#adminOverlay').hidden) renderAdmin();
    toast(`${applied > 0 ? 'أُضيفت' : 'خُصمت'} ${toAr(Math.abs(applied))} نقطة ${applied > 0 ? 'إلى' : 'من'} «${group.name}»`);
  }

  function gameCardHtml(g) {
    const theme = GAME_THEMES[g.type];
    const actions = `
      <div class="game-card-actions">
        ${theme ? `<button type="button" class="game-play-btn" data-play-game="${escapeHtml(g.id)}">العب اللعبة</button>` : ''}
        <button type="button" class="game-award-btn" data-award-game="${escapeHtml(g.id)}">تسجيل النقاط لمجموعة</button>
      </div>`;

    if (!theme) {
      return `
        <div class="game-card">
          <div class="game-card-top">
            <span class="game-title">${escapeHtml(g.title)}</span>
            <span class="game-points">${toAr(g.points)} نقطة</span>
          </div>
          ${g.description ? `<p class="game-desc">${escapeHtml(g.description)}</p>` : ''}
          ${actions}
        </div>`;
    }

    return `
      <div class="game-theme-card" data-card-theme="${escapeHtml(theme.cardMood)}">
        <div class="game-card-sparks" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="game-theme-info">
          <div class="game-theme-top">
            <span class="game-world-tag">✦ ${escapeHtml(theme.cardTag)}</span>
            <span class="game-points">${toAr(g.points)} نقطة</span>
          </div>
          <h3 class="game-title">${escapeHtml(g.title)}</h3>
          ${g.description ? `<p class="game-desc">${escapeHtml(g.description)}</p>` : ''}
          ${actions}
        </div>
        <div class="game-theme-scene">${theme.cardScene}</div>
      </div>`;
  }

  function renderPublic() {
    $('#heroDaysCount').textContent = toAr(TOTAL_DAYS);
    $('#dayProgressPill').textContent = `اليوم ${toAr(state.currentDay)} من ${toAr(TOTAL_DAYS)}`;

    const dayInfo = state.days[selectedDay] || { title: '', note: '' };
    $('#journeySubtitle').textContent = selectedDay === state.currentDay
      ? `اليوم ${ORDINALS[selectedDay]} · ${dayInfo.title}`
      : `استعراض اليوم ${ORDINALS[selectedDay]} · ${dayInfo.title}`;

    // شريط الأيام: بترتيب ١١ ← ١ من اليمين إلى اليسار كما في التصميم
    const track = $('#daysTrack');
    let daysHtml = '';
    for (let d = TOTAL_DAYS; d >= 1; d--) {
      const cls = [
        'day-btn',
        d < state.currentDay ? 'is-past' : '',
        d === state.currentDay ? 'is-current' : '',
        d === selectedDay ? 'is-selected' : ''
      ].filter(Boolean).join(' ');
      daysHtml += `<button type="button" class="${cls}" data-day="${d}" role="tab" aria-selected="${d === selectedDay}" aria-label="اليوم ${toAr(d)}: ${escapeHtml(state.days[d]?.title || '')}">${toAr(d)}</button>`;
    }
    track.innerHTML = daysHtml;

    // ترتيب المجموعات (أسماء المجموعات والنقاط فقط)
    const sorted = [...state.groups].sort((a, b) => b.points - a.points || a.name.localeCompare(b.name, 'ar'));
    $('#rankingBadge').textContent = state.history.length ? 'ترتيب مباشر' : 'ترتيب تجريبي';
    $('#rankingList').innerHTML = sorted.length
      ? sorted.map((g, i) => `
        <div class="rank-row ${i === 0 ? 'is-first' : ''}">
          <span class="rank-num">${toAr(i + 1)}</span>
          <span class="rank-name">${escapeHtml(g.name)}</span>
          <span class="rank-points"><strong>${toAr(g.points)}</strong> نقطة</span>
        </div>`).join('')
      : '<div class="empty-state">لا توجد مجموعات بعد · أضفها من لوحة التحكم</div>';

    // الألعاب مشتركة وتظهر في كل أيام الرحلة
    $('#gamesDayBadge').textContent = `اليوم ${toAr(selectedDay)}`;
    const games = state.games;
    const gamesBody = $('#gamesBody');
    if (!games.length) {
      gamesBody.innerHTML = `
        <div class="games-placeholder-icon" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none"><rect x="4.5" y="4.5" width="10" height="10" rx="2.5" stroke="currentColor" stroke-width="1.8"/><rect x="17.5" y="4.5" width="10" height="10" rx="2.5" stroke="currentColor" stroke-width="1.8"/><rect x="4.5" y="17.5" width="10" height="10" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M22.5 19V27M18.5 23H26.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M8 8H11M8 21H11M20 8H23" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
        </div>
        <p class="games-placeholder-title">مساحة ألعاب القراءة</p>
        <p class="games-placeholder-desc">ستُضاف ألعاب النادي قريباً، وستكون جاهزة للعب في كل أيام الرحلة.</p>`;
    } else {
      gamesBody.innerHTML = `
        <div class="game-list">
          ${games.map(gameCardHtml).join('')}
        </div>`;
    }
  }

  /* ---------------- لوحة التحكم ---------------- */

  function renderAdmin() {
    document.querySelectorAll('.admin-tab').forEach((t) => {
      const active = t.dataset.tab === adminTab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    const content = $('#adminContent');
    if (adminTab === 'groups') content.innerHTML = renderGroupsTab();
    else if (adminTab === 'points') content.innerHTML = renderPointsTab();
    else if (adminTab === 'days') content.innerHTML = renderDaysTab();
    else content.innerHTML = renderDataTab();
  }

  function renderGroupsTab() {
    const totalStudents = state.groups.reduce((s, g) => s + g.members.length, 0);
    const totalPoints = state.groups.reduce((s, g) => s + g.points, 0);
    const groupsHtml = state.groups.map((g) => `
      <div class="group-card" data-group-id="${escapeHtml(g.id)}">
        <div class="group-card-head">
          <input class="input" type="text" value="${escapeHtml(g.name)}" data-field="group-name" data-id="${escapeHtml(g.id)}" aria-label="اسم المجموعة">
          <span class="group-score-tag">${toAr(g.points)} نقطة</span>
          <button type="button" class="btn btn-danger btn-sm" data-action="delete-group" data-id="${escapeHtml(g.id)}">حذف</button>
        </div>
        <div class="members-head">
          <span>الطلاب (${toAr(g.members.length)})</span>
          <button type="button" class="btn btn-outline btn-sm" data-action="add-member" data-id="${escapeHtml(g.id)}">+ إضافة طالب</button>
        </div>
        <div class="members-list">
          ${g.members.map((m, i) => `
            <div class="member-row">
              <input class="input" type="text" value="${escapeHtml(m)}" placeholder="اسم الطالب ${toAr(i + 1)}" data-field="member-name" data-id="${escapeHtml(g.id)}" data-index="${i}" aria-label="اسم الطالب ${toAr(i + 1)}">
              <button type="button" class="member-remove" data-action="remove-member" data-id="${escapeHtml(g.id)}" data-index="${i}" aria-label="حذف الطالب">×</button>
            </div>`).join('') || '<p class="muted" style="font-size:0.82rem">لا يوجد طلاب في هذه المجموعة</p>'}
        </div>
        <div class="add-member-row">
          <input class="input" type="text" placeholder="اكتب اسم الطالب ثم اضغط إضافة" data-field="new-member" data-id="${escapeHtml(g.id)}" aria-label="طالب جديد">
          <button type="button" class="btn btn-primary btn-sm" data-action="add-member-named" data-id="${escapeHtml(g.id)}">إضافة</button>
        </div>
        <div class="group-actions">
          <span class="muted" style="font-size:0.78rem">أسماء الطلاب لا تظهر في الترتيب العام</span>
          <button type="button" class="btn btn-outline btn-sm" data-action="go-points" data-id="${escapeHtml(g.id)}">النقاط</button>
        </div>
      </div>`).join('');

    return `
      <h3 class="admin-section-title">المجموعات وأعضاؤها</h3>
      <p class="admin-help">تحكّم بعدد المجموعات وأسمائها وأسماء الطلاب (٥ طلاب افتراضياً لكل مجموعة، وتقدر تزيد أو تنقّص).</p>
      <div class="admin-toolbar">
        <div class="stats-inline">
          <span class="stat-chip">المجموعات: ${toAr(state.groups.length)}</span>
          <span class="stat-chip">الطلاب: ${toAr(totalStudents)}</span>
          <span class="stat-chip">إجمالي النقاط: ${toAr(totalPoints)}</span>
        </div>
        <button type="button" class="btn btn-primary" data-action="add-group">+ إضافة مجموعة</button>
      </div>
      <div class="admin-groups">
        ${groupsHtml || '<div class="empty-state">لا توجد مجموعات · اضغط «+ إضافة مجموعة» للبدء</div>'}
      </div>`;
  }

  function renderPointsTab() {
    const rows = state.groups.map((g) => `
      <div class="point-row">
        <div class="point-row-info">
          <span class="point-row-name">${escapeHtml(g.name)}</span>
          <span class="point-current">الرصيد: <strong>${toAr(g.points)}</strong> نقطة</span>
        </div>
        <div class="point-controls">
          <div class="quick-chips">
            <button type="button" class="chip-btn" data-action="quick-points" data-id="${escapeHtml(g.id)}" data-delta="1">+١</button>
            <button type="button" class="chip-btn" data-action="quick-points" data-id="${escapeHtml(g.id)}" data-delta="5">+٥</button>
            <button type="button" class="chip-btn" data-action="quick-points" data-id="${escapeHtml(g.id)}" data-delta="10">+١٠</button>
            <button type="button" class="chip-btn" data-action="quick-points" data-id="${escapeHtml(g.id)}" data-delta="-1">−١</button>
            <button type="button" class="chip-btn" data-action="quick-points" data-id="${escapeHtml(g.id)}" data-delta="-5">−٥</button>
          </div>
          <input class="input" type="number" min="0" step="1" value="5" data-field="points-amount" data-id="${escapeHtml(g.id)}" aria-label="مقدار النقاط">
          <button type="button" class="btn btn-primary btn-sm" data-action="custom-points" data-id="${escapeHtml(g.id)}" data-sign="1">إضافة</button>
          <button type="button" class="btn btn-danger btn-sm" data-action="custom-points" data-id="${escapeHtml(g.id)}" data-sign="-1">خصم</button>
        </div>
      </div>`).join('');

    const history = state.history.slice(0, 20).map((h) => `
      <div class="history-row">
        <span><strong>${escapeHtml(h.groupName)}</strong> ${h.reason ? `· ${escapeHtml(h.reason)}` : ''}</span>
        <span style="display:flex;align-items:center;gap:0.5rem">
          <span class="history-delta ${h.delta > 0 ? 'plus' : 'minus'}">${h.delta > 0 ? '+' : '−'}${toAr(Math.abs(h.delta))}</span>
          <button type="button" class="btn btn-outline btn-sm" data-action="undo-history" data-id="${escapeHtml(h.id)}">تراجع</button>
        </span>
      </div>`).join('');

    return `
      <h3 class="admin-section-title">إضافة وخصم النقاط</h3>
      <p class="admin-help">أي تعديل ينعكس فوراً على ترتيب المجموعات في الصفحة الرئيسية، مع سجلّ للعمليات وإمكانية التراجع.</p>
      <div class="admin-toolbar">
        <span class="stat-chip">إجمالي النقاط: ${toAr(state.groups.reduce((s, g) => s + g.points, 0))}</span>
        <button type="button" class="btn btn-danger btn-sm" data-action="clear-points">تصفير جميع النقاط</button>
      </div>
      <div class="points-list">${rows || '<div class="empty-state">لا توجد مجموعات لإضافة نقاط</div>'}</div>
      <div class="history-box">
        <h4 class="admin-section-title">سجلّ النقاط الأخير</h4>
        <div class="history-list">${history || '<p class="muted" style="font-size:0.83rem">لا توجد عمليات بعد</p>'}</div>
      </div>`;
  }

  function renderDaysTab() {
    const day = state.days[adminDay] || { title: '', note: '' };
    const options = Array.from({ length: TOTAL_DAYS }, (_, i) => i + 1)
      .map((d) => `<option value="${d}" ${d === adminDay ? 'selected' : ''}>اليوم ${toAr(d)} · ${escapeHtml(state.days[d]?.title || '')}</option>`).join('');
    const missingBuiltins = BUILTIN_GAMES.filter((b) => !state.games.some((g) => g.type === b.type));

    return `
      <h3 class="admin-section-title">أيام الرحلة والألعاب</h3>
      <p class="admin-help">اختر اليوم لتعديل عنوانه وملاحظته، وإضافة الألعاب الخاصة به وتحديد نقاط كل لعبة.</p>

      <div class="day-editor">
        <div class="day-select-row">
          <select class="select" data-field="admin-day-select" aria-label="اختر اليوم">${options}</select>
          <button type="button" class="btn ${state.currentDay === adminDay ? 'btn-outline' : 'btn-gold'}" data-action="set-current-day">
            ${state.currentDay === adminDay ? '✓ اليوم الحالي' : 'تعيين كاليوم الحالي'}
          </button>
        </div>
        <div class="day-fields">
          <div class="field">
            <label>عنوان اليوم</label>
            <input class="input" type="text" value="${escapeHtml(day.title)}" data-field="day-title" data-day="${adminDay}">
          </div>
          <div class="field">
            <label>ملاحظة (اختياري)</label>
            <input class="input" type="text" value="${escapeHtml(day.note)}" placeholder="وصف قصير لنشاط اليوم" data-field="day-note" data-day="${adminDay}">
          </div>
        </div>
      </div>

      <h4 class="admin-section-title">ألعاب النادي (${toAr(state.games.length)}) · تظهر في كل الأيام</h4>
      <div class="game-editor-list">
        ${state.games.map((g) => `
          <div class="game-edit-card">
            <input class="input" type="text" value="${escapeHtml(g.title)}" placeholder="اسم اللعبة" data-field="game-title" data-id="${escapeHtml(g.id)}" aria-label="اسم اللعبة">
            <input class="input" type="text" value="${escapeHtml(g.description)}" placeholder="وصف مختصر" data-field="game-desc" data-id="${escapeHtml(g.id)}" aria-label="وصف اللعبة">
            <input class="input" type="number" min="0" step="1" value="${g.points}" data-field="game-points" data-id="${escapeHtml(g.id)}" aria-label="نقاط اللعبة">
            <button type="button" class="btn btn-danger btn-sm" data-action="delete-game" data-id="${escapeHtml(g.id)}">حذف</button>
          </div>`).join('') || '<p class="muted" style="font-size:0.85rem">لا توجد ألعاب بعد · أضف أول لعبة أدناه</p>'}
      </div>

      <form class="game-add-form" id="addGameForm">
        <div class="field">
          <label>اسم اللعبة</label>
          <input class="input" type="text" name="title" placeholder="مثال: صيد الكلمات" required>
        </div>
        <div class="field">
          <label>الوصف</label>
          <input class="input" type="text" name="description" placeholder="شرح مختصر للعبة">
        </div>
        <div class="field">
          <label>النقاط</label>
          <input class="input" type="number" name="points" min="0" step="1" value="10" required>
        </div>
        <button type="submit" class="btn btn-primary">+ إضافة لعبة</button>
      </form>

      <div class="sentences-box">
        <h4 class="admin-section-title">جمل لعبة «تركيب الجمل» (${toAr(state.sentences.length)})</h4>
        <p class="admin-help" style="margin-bottom:0.4rem">تُخلط كلمات كل جملة تلقائياً أثناء اللعب، وتُمنح النقاط عند تركيبها بشكل صحيح.</p>
        ${missingBuiltins.length ? `<div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.7rem">${missingBuiltins.map((b) => `<button type="button" class="btn btn-gold btn-sm" data-action="restore-builtin" data-type="${b.type}">إعادة تفعيل: ${escapeHtml(b.title)}</button>`).join('')}</div>` : ''}
        <div class="sentences-list">
          ${state.sentences.map((s, i) => `
            <div class="sentence-row">
              <span class="muted" style="font-size:0.82rem;min-width:28px">${toAr(i + 1)}</span>
              <input class="input" type="text" value="${escapeHtml(s.text)}" data-field="sentence-text" data-id="${escapeHtml(s.id)}" aria-label="الجملة ${toAr(i + 1)}">
              <select class="select" style="width:132px" data-field="sentence-level" data-id="${escapeHtml(s.id)}" aria-label="مستوى الجملة ${toAr(i + 1)}">
                <option value="" ${!s.level ? 'selected' : ''}>تلقائي</option>
                <option value="easy" ${s.level === 'easy' ? 'selected' : ''}>سهل (٣)</option>
                <option value="medium" ${s.level === 'medium' ? 'selected' : ''}>متوسط (٤–٥)</option>
                <option value="hard" ${s.level === 'hard' ? 'selected' : ''}>متقدم (٦)</option>
              </select>
              <button type="button" class="btn btn-danger btn-sm" data-action="delete-sentence" data-id="${escapeHtml(s.id)}">حذف</button>
            </div>`).join('') || '<p class="muted" style="font-size:0.85rem">لا توجد جمل بعد · أضف أول جملة أدناه</p>'}
        </div>
        <form class="sentence-add-form" id="addSentenceForm">
          <input class="input" type="text" name="text" placeholder="اكتب جملة جديدة (مثال: الكتاب صديق وفيّ للصغار)" required>
          <select class="select" name="level" style="width:150px" aria-label="مستوى الجملة الجديدة">
            <option value="">تلقائي حسب الطول</option>
            <option value="easy">سهل (صف ٣)</option>
            <option value="medium">متوسط (صف ٤–٥)</option>
            <option value="hard">متقدم (صف ٦)</option>
          </select>
          <button type="submit" class="btn btn-primary">+ إضافة جملة</button>
        </form>
      </div>

      <div class="sentences-box">
        <h4 class="admin-section-title">بنك الكلمات (${toAr(state.words.length)}) · لعبتا الحروف</h4>
        <p class="admin-help" style="margin-bottom:0.4rem">تُستخدم هذه الكلمات وألغازها في «رتب الحروف لتكتمل الكلمة» و«التقط الحروف الساقطة» معاً.</p>
        <div class="sentences-list">
          ${state.words.map((w, i) => `
            <div class="sentence-row">
              <span class="muted" style="font-size:0.82rem;min-width:28px">${toAr(i + 1)}</span>
              <input class="input" style="max-width:150px" type="text" value="${escapeHtml(w.word)}" data-field="word-text" data-id="${escapeHtml(w.id)}" aria-label="الكلمة ${toAr(i + 1)}">
              <input class="input" type="text" value="${escapeHtml(w.clue || '')}" placeholder="اللغز أو الوصف" data-field="word-clue" data-id="${escapeHtml(w.id)}" aria-label="لغز الكلمة ${toAr(i + 1)}">
              <select class="select" style="width:132px" data-field="word-level" data-id="${escapeHtml(w.id)}" aria-label="مستوى الكلمة ${toAr(i + 1)}">
                <option value="" ${!w.level ? 'selected' : ''}>تلقائي</option>
                <option value="easy" ${w.level === 'easy' ? 'selected' : ''}>سهل (٣)</option>
                <option value="medium" ${w.level === 'medium' ? 'selected' : ''}>متوسط (٤–٥)</option>
                <option value="hard" ${w.level === 'hard' ? 'selected' : ''}>متقدم (٦)</option>
              </select>
              <button type="button" class="btn btn-danger btn-sm" data-action="delete-word" data-id="${escapeHtml(w.id)}">حذف</button>
            </div>`).join('') || '<p class="muted" style="font-size:0.85rem">لا توجد كلمات بعد · أضف أول كلمة أدناه</p>'}
        </div>
        <form class="sentence-add-form" id="addWordForm">
          <input class="input" style="max-width:170px" type="text" name="word" placeholder="الكلمة (مثال: كتاب)" required>
          <input class="input" type="text" name="clue" placeholder="اللغز (مثال: نقرأ فيه الحكايات)">
          <select class="select" name="level" style="width:150px" aria-label="مستوى الكلمة الجديدة">
            <option value="">تلقائي حسب الطول</option>
            <option value="easy">سهل (صف ٣)</option>
            <option value="medium">متوسط (صف ٤–٥)</option>
            <option value="hard">متقدم (صف ٦)</option>
          </select>
          <button type="submit" class="btn btn-primary">+ إضافة كلمة</button>
        </form>
      </div>`;
  }

  function renderDataTab() {
    const lastSaved = state.savedAt ? new Date(state.savedAt).toLocaleString('ar') : 'لم تُحفظ تعديلات بعد';
    const canLink = typeof window.showSaveFilePicker === 'function';
    return `
      <h3 class="admin-section-title">الحفظ الدائم والبيانات</h3>
      <p class="admin-help">مصدر البيانات الحالي: <strong>${escapeHtml(dataSource)}</strong> · آخر حفظ: ${escapeHtml(lastSaved)}</p>
      <div class="data-grid">
        <div class="data-card" style="border-color:#C4A449;background:#FFFDF6">
          <h3>⭐ الملف الدائم (الحل الأفضل)</h3>
          <p>يُنشئ نسخة من الموقع جزءاً من ملفها بياناتك الحالية (المجموعات والطلاب والنقاط والجمل والكلمات). ضع مكان <code>index.html</code> أو افتحها مباشرة، فلا تضيع البيانات مهما تغيّر المتصفح أو الرابط أو مسحت ذاكرة التصفح.</p>
          <button type="button" class="btn btn-gold" data-action="save-permanent">تنزيل الملف الدائم الآن</button>
        </div>
        ${canLink ? `
        <div class="data-card">
          <h3>💾 ربط ملف حفظ تلقائي</h3>
          <p>${linkedFileHandle ? 'الملف المرتبط: <strong>' + escapeHtml(linkedFileHandle.name) + '</strong> · تُكتب التعديلات فيه تلقائياً.' : 'اختر ملفاً على جهازك مرة واحدة، وكل تعديل ينحفظ فيه تلقائياً بدون تنزيل متكرر.'}</p>
          <button type="button" class="btn btn-primary" data-action="link-file">${linkedFileHandle ? 'تغيير الملف المرتبط' : 'ربط ملف على الجهاز'}</button>
        </div>` : ''}
        <div class="data-card">
          <h3>تصدير نسخة JSON</h3>
          <p>تنزيل ملف بيانات فقط يضم المجموعات وأسماء الطلاب والنقاط والأيام والألعاب.</p>
          <button type="button" class="btn btn-outline" data-action="export">تنزيل JSON</button>
        </div>
        <div class="data-card">
          <h3>استيراد نسخة JSON</h3>
          <p>استعادة بياناتك من ملف JSON سبق تصديره من هذا الموقع.</p>
          <button type="button" class="btn btn-outline" data-action="import">اختيار ملف</button>
          <input type="file" id="importFileInput" accept="application/json,.json" hidden>
        </div>
        <div class="data-card">
          <h3>العودة للبيانات التجريبية</h3>
          <p>استعادة المجموعات والنقاط الافتراضية كما في التصميم الأولي.</p>
          <button type="button" class="btn btn-danger" data-action="reset-demo">استعادة الافتراضي</button>
        </div>
      </div>
      <div class="note-box">
        لماذا تضيع البيانات أحياناً؟ لأن المتصفح يحفظها لكل رابط على حدة (ملف مباشر ≠ رابط المعاينة)، وقد يمسحها عند تنظيف الذاكرة. <strong>الملف الدائم</strong> يثبّت بياناتك داخل صفحة الموقع نفسها فتبقى معك للأبد.
      </div>`;
  }

  /* ---------------- الأحداث ---------------- */

  $('#daysTrack').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-day]');
    if (!btn) return;
    selectedDay = Number(btn.dataset.day);
    renderPublic();
  });

  $('#gamesBody').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-award-game]');
    if (!btn) return;
    openAward(btn.dataset.awardGame);
  });

  function openAward(gameId) {
    const game = state.games.find((g) => g.id === gameId);
    if (!game) return;
    awardGameId = gameId;
    $('#awardTitle').textContent = `تسجيل نقاط: ${game.title}`;
    $('#awardDesc').textContent = `اختر المجموعة لتُضاف ${toAr(game.points)} نقطة`;
    $('#awardGroups').innerHTML = `<div class="award-groups-list">${state.groups.map((g) => `
      <button type="button" class="award-group-btn" data-award-group="${escapeHtml(g.id)}">
        <span>${escapeHtml(g.name)}</span>
        <small>${toAr(g.points)} نقطة</small>
      </button>`).join('') || '<p class="muted">لا توجد مجموعات</p>'}</div>`;
    $('#awardOverlay').hidden = false;
  }

  $('#awardGroups').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-award-group]');
    if (!btn) return;
    const game = state.games.find((g) => g.id === awardGameId);
    if (game) addPoints(btn.dataset.awardGroup, game.points, game.title);
    $('#awardOverlay').hidden = true;
  });

  /* ---------------- مسرح الألعاب: عوالم كاملة بهوية النادي ---------------- */

  // سجلّ أطابع الألعاب؛ كل لعبة جديدة تضيف طابعها الخاص هنا بنفس الهوية
  const GAME_THEMES = {
    sentence: {
      key: 'story-workshop',
      kicker: 'عالم الحكايات والكلمات',
      name: 'ورشة الحكايات',
      introTitle: 'ورشة الحكايات',
      story: 'في زاويةٍ دافئة من مكتبة «نادي الطفل القارئ»، انفتح كتابٌ قديم فتطايرت كلماته فوق الطاولة الخشبية... ساعد حكيم الكتاب على جمع الكلمات المبعثرة وترتيبها، لتعود كل حكاية إلى سطورها وتنال مجموعتك نجوماً ونقاطاً!',
      emblem: '<svg viewBox="0 0 32 32" fill="none"><path d="M4 8c4-1.5 8-1.2 12 1v17c-4-2.2-8-2.5-12-1V8Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M28 8c-4-1.5-8-1.2-12 1v17c4-2.2 8-2.5 12-1V8Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M16 9v17" stroke="currentColor" stroke-width="1.5"/></svg>',
      guide: 'حكيم الكتاب',
      cardTag: 'عالم ورشة الحكايات',
      cardMood: 'workshop',
      cardScene: `<svg viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="90" cy="62" r="48" fill="#C4A449" fill-opacity="0.12"/>
        <line x1="42" y1="0" x2="42" y2="34" stroke="#B99648" stroke-opacity="0.7"/>
        <path d="M34 34h16l-2 22H36l-2-22Z" fill="#E9C97E" fill-opacity="0.35" stroke="#C4A449"/>
        <circle cx="42" cy="46" r="4" fill="#F4D78D"/>
        <path d="M36 92c22-10 44-9 54 2v28c-10-11-32-12-54-2V92Z" fill="#FDF6E3" stroke="#D4B67C" stroke-width="1.4"/>
        <path d="M144 92c-22-10-44-9-54 2v28c10-11 32-12 54-2V92Z" fill="#F8EED5" stroke="#D4B67C" stroke-width="1.4"/>
        <path d="M32 96c22-10 46-9 58 2v30c-12-11-36-12-58-2V96Z" fill="#C8954E"/>
        <path d="M148 96c-22-10-46-9-58 2v30c12-11 36-12 58-2V96Z" fill="#B98541"/>
        <g stroke="#D6C39C" stroke-width="1.7" stroke-linecap="round">
          <path d="M44 104c12-5 25-5 35 1M44 112c12-5 25-5 35 1"/>
          <path d="M101 105c12-6 25-6 35-1M101 113c12-6 25-6 35-1"/>
        </g>
        <text x="104" y="34" font-family="Amiri, serif" font-size="17" font-weight="700" fill="#C4A449" transform="rotate(10 104 34)">حكاية</text>
        <text x="62" y="32" font-family="Amiri, serif" font-size="15" font-weight="700" fill="#35746C" transform="rotate(-10 62 32)">كلمة</text>
        <path d="M132 54l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5 2.5-7Z" fill="#E4C77B"/>
        <circle cx="150" cy="26" r="2" fill="#E4C77B"/>
        <circle cx="72" cy="16" r="1.8" fill="#E4C77B"/>
      </svg>`,
      scene: workshopSceneSvg()
    },

    'word-order': {
      key: 'letter-garden',
      kicker: 'عالم الحروف والبساتين',
      name: 'حديقة الحروف',
      introTitle: 'حديقة الحروف',
      story: 'في حديقة النادي الخضراء، تنمو الحروف مثل الأزهار الصغيرة... اقرأ اللغز بتمعن، ثم ازرع الحروف المبعثرة في أماكنها لتكتمل الكلمة ويتفتّح زهرٌ جديد في بستان القراءة!',
      emblem: '<svg viewBox="0 0 32 32" fill="none"><path d="M16 27V14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M16 16C16 9 21 5 27 5c0 6-4 11-11 11Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M16 19C16 14 12 10 6 10c0 5 4 9 10 9Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 27h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
      guide: 'بستاني الحروف',
      cardTag: 'عالم حديقة الحروف',
      cardMood: 'letter-garden',
      cardScene: `<svg viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="138" cy="30" r="16" fill="#E9D98A" fill-opacity="0.55"/>
        <path d="M16 108h148" stroke="#8EB274" stroke-width="3" stroke-linecap="round"/>
        <path d="M90 108V64" stroke="#4A7A46" stroke-width="3" stroke-linecap="round"/>
        <path d="M90 82C90 66 103 56 118 56c0 14-10 26-28 26Z" fill="#A5CC8C" stroke="#4A7A46" stroke-width="1.5"/>
        <path d="M90 90C90 77 80 67 66 67c0 12 8 23 24 23Z" fill="#C4DEAA" stroke="#4A7A46" stroke-width="1.5"/>
        <g font-family="Amiri, serif" font-weight="700" font-size="19" fill="#2E5B36">
          <text x="36" y="70" transform="rotate(-12 36 70)">ك</text>
          <text x="126" y="92" transform="rotate(10 126 92)">ت</text>
          <text x="66" y="38" transform="rotate(8 66 38)">ا</text>
          <text x="136" y="62" transform="rotate(-8 136 62)">ب</text>
        </g>
        <path d="M54 50l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="#E9D98A"/>
      </svg>`,
      scene: `<svg viewBox="0 0 420 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="330" cy="58" r="30" fill="#E9D98A" fill-opacity="0.35"/>
        <circle cx="330" cy="58" r="20" fill="#F0DF98"/>
        <path d="M30 250c60-18 120-18 180 0s120 18 180 0v50H30v-50Z" fill="#2C5B3E"/>
        <path d="M30 264c60-14 120-14 180 0s120 14 180 0" stroke="#4C8357" stroke-width="2"/>
        <!-- أزهار الحروف -->
        <g stroke="#8EC47A" stroke-width="3" stroke-linecap="round">
          <path d="M110 250V166M210 250V140M310 250V178"/>
        </g>
        <g fill="#E8F1D8" stroke="#8EC47A" stroke-width="2">
          <circle cx="110" cy="156" r="24"/><circle cx="210" cy="130" r="28"/><circle cx="310" cy="168" r="22"/>
        </g>
        <g font-family="Amiri, serif" font-size="28" font-weight="700" fill="#2E5B36" text-anchor="middle">
          <text x="110" y="166">ك</text><text x="210" y="140">ت</text><text x="310" y="178">ب</text>
        </g>
        <g font-family="Amiri, serif" font-size="20" font-weight="700" fill="#E3DD8A">
          <text x="66" y="100" transform="rotate(-12 66 100)">ا</text>
          <text x="168" y="74" transform="rotate(9 168 74)">ل</text>
          <text x="262" y="92" transform="rotate(-8 262 92)">ح</text>
          <text x="360" y="116" transform="rotate(12 360 116)">ر</text>
        </g>
        <path d="M70 58l3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8Z" fill="#E9D98A"/>
        <circle cx="250" cy="48" r="2.5" fill="#E9D98A"/>
      </svg>`
    },

    'letter-catch': {
      key: 'star-sky',
      kicker: 'عالم النجوم والحروف',
      name: 'سماء الحروف',
      introTitle: 'سماء الحروف',
      story: 'في سماء «نادي الطفل القارئ» الليلية، تتساقط حروفٌ مضيئة كالنجوم... انقر على الحرف الصحيح في اللحظة المناسبة لتكتمل الكلمة الظاهرة، وتضيء السماء بنجمٍ جديد!',
      emblem: '<svg viewBox="0 0 32 32" fill="none"><path d="M16 3l3.4 9.2L29 15l-9.6 2.8L16 27l-3.4-9.2L3 15l9.6-2.8L16 3Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="25" cy="25" r="2" fill="currentColor"/></svg>',
      guide: 'نجم الحكايات',
      cardTag: 'عالم سماء الحروف',
      cardMood: 'star-sky',
      cardScene: `<svg viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="128" cy="34" r="18" fill="#F0D794" fill-opacity="0.9"/>
        <circle cx="135" cy="30" r="15" fill="#1B4A5A"/>
        <path d="M44 16l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5 2.5-7Z" fill="#F0D794"/>
        <circle cx="88" cy="24" r="2" fill="#F0D794"/>
        <circle cx="158" cy="74" r="2" fill="#F0D794"/>
        <g font-family="Amiri, serif" font-weight="700" font-size="20" fill="#FFF9EA">
          <rect x="30" y="54" width="34" height="34" rx="9" fill="#F0D794" fill-opacity="0.25" stroke="#F0D794"/>
          <text x="47" y="79" text-anchor="middle">ك</text>
          <rect x="78" y="78" width="34" height="34" rx="9" fill="#F0D794" fill-opacity="0.25" stroke="#F0D794"/>
          <text x="95" y="103" text-anchor="middle">ت</text>
          <rect x="122" y="58" width="34" height="34" rx="9" fill="#F0D794" fill-opacity="0.25" stroke="#F0D794"/>
          <text x="139" y="83" text-anchor="middle">ا</text>
        </g>
      </svg>`,
      scene: `<svg viewBox="0 0 420 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="330" cy="62" r="34" fill="#F0D794" fill-opacity="0.9"/>
        <circle cx="344" cy="52" r="29" fill="#143B4A"/>
        <g fill="#F0D794">
          <path d="M80 44l3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9Z"/>
          <path d="M210 28l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5 2.5-7Z"/>
          <circle cx="145" cy="62" r="2.5"/><circle cx="268" cy="46" r="2.5"/><circle cx="380" cy="110" r="2"/>
        </g>
        <g font-family="Amiri, serif" font-weight="700" font-size="24" fill="#143B4A" text-anchor="middle">
          <rect x="68" y="120" width="46" height="46" rx="12" fill="#F0D794"/>
          <text x="91" y="152">ك</text>
          <rect x="176" y="168" width="46" height="46" rx="12" fill="#F0D794" fill-opacity="0.85"/>
          <text x="199" y="200">ت</text>
          <rect x="280" y="124" width="46" height="46" rx="12" fill="#F0D794" fill-opacity="0.9"/>
          <text x="303" y="156">ا</text>
          <rect x="128" y="212" width="42" height="42" rx="11" fill="#F0D794" fill-opacity="0.7"/>
          <text x="149" y="241">ب</text>
        </g>
        <path d="M40 268c40-14 80-14 120 0s80 14 120 0 80-14 100 0v32H40v-32Z" fill="#0C2632"/>
      </svg>`
    }
  };

  const LEVELS = {
    all: 'كل المستويات',
    easy: 'سهل · صف ٣',
    medium: 'متوسط · صف ٤–٥',
    hard: 'متقدم · صف ٦'
  };
  const LEVEL_NAMES = { easy: 'سهل', medium: 'متوسط', hard: 'متقدم' };
  const PRAISE = [
    'رائع يا أبطال القراءة!',
    'أحسنت! إجابة صحيحة ✨',
    'إجابة مذهلة، استمروا بالتألّق!',
    'عمل جميل! كل شيء في مكانه الصحيح',
    'ممتاز يا روّاد الحكايات! 🌟'
  ];

  let audioCtx = null;
  let soundOn = true;

  function playTone(freq, dur, type = 'sine', volume = 0.045, delay = 0) {
    if (!soundOn) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const t = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(volume, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    } catch (e) { /* الصوت اختياري */ }
  }

  function sfx(kind) {
    if (!soundOn) return;
    if (kind === 'tap') playTone(540, 0.08, 'triangle', 0.03);
    else if (kind === 'wrong') { playTone(320, 0.15, 'sine', 0.035); playTone(250, 0.18, 'sine', 0.03, 0.12); }
    else if (kind === 'correct') [523, 659, 784].forEach((f, i) => playTone(f, 0.22, 'sine', 0.045, i * 0.09));
    else if (kind === 'start') [392, 523, 659].forEach((f, i) => playTone(f, 0.24, 'triangle', 0.04, i * 0.08));
    else if (kind === 'finish') [523, 659, 784, 1046].forEach((f, i) => playTone(f, 0.3, 'sine', 0.05, i * 0.11));
  }

  function buildAmbient() {
    const ambient = $('#stageAmbient');
    let html = '<div class="stage-shelf"></div>';
    for (let i = 0; i < 20; i++) {
      const left = Math.round(Math.random() * 100);
      const size = 3 + Math.round(Math.random() * 5);
      const dur = 7 + Math.round(Math.random() * 8);
      const delay = -Math.round(Math.random() * 10);
      html += `<span class="mote" style="left:${left}%;bottom:${Math.round(Math.random() * 30)}%;--size:${size}px;--dur:${dur}s;--delay:${delay}s"></span>`;
    }
    ambient.innerHTML = html;
  }

  function celebrate() {
    const layer = $('#celebrationLayer');
    const glyphs = ['✦', '★', '✨', '✧', '🌟'];
    let html = '';
    for (let i = 0; i < 28; i++) {
      html += `<span class="sparkle" style="right:${Math.round(Math.random() * 100)}%;--sp-size:${14 + Math.round(Math.random() * 16)}px;--sp-dur:${1.8 + Math.random() * 1.4}s;--sp-delay:${Math.random() * 0.5}s">${glyphs[i % glyphs.length]}</span>`;
    }
    layer.innerHTML = html;
    setTimeout(() => { layer.innerHTML = ''; }, 3800);
  }

  function workshopSceneSvg() {
    return `
      <svg viewBox="0 0 420 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="210" cy="268" rx="165" ry="18" fill="#08231E" fill-opacity="0.6"/>
        <!-- فوانيس معلّقة -->
        <line x1="86" y1="0" x2="86" y2="62" stroke="#D8BF81" stroke-opacity="0.6"/>
        <path d="M72 62h28l-4 34H76l-4-34Z" fill="#E7C77C" fill-opacity="0.2" stroke="#E7C77C"/>
        <circle cx="86" cy="80" r="7" fill="#F6DA93"/>
        <line x1="334" y1="0" x2="334" y2="52" stroke="#D8BF81" stroke-opacity="0.6"/>
        <path d="M320 52h28l-4 34h-20l-4-34Z" fill="#E7C77C" fill-opacity="0.2" stroke="#E7C77C"/>
        <circle cx="334" cy="70" r="7" fill="#F6DA93"/>
        <!-- طاولة خشبية -->
        <path d="M40 220h340v16H40z" fill="#A37643"/>
        <path d="M40 236h340v10H40z" fill="#7B542D"/>
        <!-- كتاب مفتوح -->
        <path d="M95 190c38-18 82-17 115 4v54c-33-21-77-22-115-4v-54Z" fill="#FDF6E3"/>
        <path d="M325 190c-38-18-82-17-115 4v54c33-21 77-22 115-4v-54Z" fill="#F8EED5"/>
        <path d="M88 198c38-18 84-17 122 4v56c-38-21-84-22-122-4v-56Z" fill="#C8954E"/>
        <path d="M332 198c-38-18-84-17-122 4v56c38-21 84-22 122-4v-56Z" fill="#C8954E"/>
        <g stroke="#D6C39C" stroke-width="2.4" stroke-linecap="round">
          <path d="M118 208c22-8 46-8 68 1M118 220c22-8 46-8 68 1M118 232c22-8 46-8 68 1"/>
          <path d="M234 209c22-9 46-9 68-1M234 221c22-9 46-9 68-1M234 233c22-9 46-9 68-1"/>
        </g>
        <!-- كلمات طائرة -->
        <g fill="#F3D999" font-family="Amiri, serif" font-size="22" font-weight="700">
          <text x="128" y="96" transform="rotate(-12 128 96)">حكاية</text>
          <text x="250" y="82" transform="rotate(9 250 82)">كلمة</text>
          <text x="188" y="142" transform="rotate(-5 188 142)">سطر</text>
          <text x="296" y="146" transform="rotate(14 296 146)">كتاب</text>
        </g>
        <!-- ريشة -->
        <path d="M352 216c18-26 26-54 22-76-18 8-36 28-38 52l-4 18 20 6Z" fill="#F5E6C3" stroke="#D4B87B" stroke-width="1.5"/>
        <path d="M332 210l24-66" stroke="#B99351" stroke-width="2"/>
        <!-- نجوم -->
        <path d="M210 34l4 11 11 4-11 4-4 11-4-11-11-4 11-4 4-11Z" fill="#F4D88F"/>
        <circle cx="150" cy="54" r="2.5" fill="#F4D88F"/>
        <circle cx="272" cy="46" r="2.5" fill="#F4D88F"/>
        <circle cx="390" cy="120" r="2" fill="#F4D88F"/>
      </svg>`;
  }

  function wordsOf(text) {
    return String(text || '').trim().split(/\s+/).filter(Boolean);
  }

  function sentenceLevel(s) {
    if (s.level && LEVELS[s.level]) return s.level;
    const n = wordsOf(s.text).length;
    return n <= 5 ? 'easy' : n <= 7 ? 'medium' : 'hard';
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function filteredSentences(level) {
    return state.sentences.filter((s) => level === 'all' || sentenceLevel(s) === level);
  }

  function prepareSentenceRound() {
    const s = gameSession;
    if (s.index >= s.queue.length) s.index = 0;
    const sentence = state.sentences.find((x) => x.id === s.queue[s.index]);
    const words = wordsOf(sentence?.text);
    const base = words.map((text, i) => ({ key: `${s.index}-${i}-${uid()}`, text }));
    let pool = shuffle(base);
    if (words.length > 1 && pool.map((w) => w.text).join(' ') === words.join(' ')) {
      pool = shuffle(base);
    }
    s.pool = pool;
    s.chosen = [];
    s.checked = false;
  }

  function availableItems(level) {
    if (gameSession?.theme.type === 'sentence') return filteredSentences(level);
    return filteredWords(level);
  }

  function awardRound(s, itemKey) {
    const game = state.games.find((g) => g.id === s.gameId);
    const group = getGroup(s.groupId);
    let msg = PRAISE[s.solved.size % PRAISE.length];
    if (group && game && game.points > 0 && !s.awarded.has(itemKey)) {
      addPoints(s.groupId, game.points, game.title);
      s.awarded.add(itemKey);
      s.pointsEarned += game.points;
      msg += ` أُضيفت ${toAr(game.points)} نقطة إلى «${group.name}»!`;
    } else if (!group) {
      msg += ' اختر مجموعة لتسجيل النقاط.';
    }
    s.feedback = { type: 'success', text: msg };
    sfx('correct');
    celebrate();
  }

  function startGame(gameId) {
    const game = state.games.find((g) => g.id === gameId);
    const theme = game ? GAME_THEMES[game.type] : null;
    if (!game || !theme) return;
    const bank = theme.type === 'sentence' ? state.sentences : state.words;
    if (!bank.length) {
      toast('أضف بعض البيانات من لوحة التحكم أولاً');
      return;
    }
    stopCatchLoop();
    theme.type = game.type;
    const stage = $('#gameStage');
    stage.dataset.theme = theme.key;
    $('#stageEmblem').innerHTML = theme.emblem;
    $('#stageKicker').textContent = theme.kicker;
    $('#stageTitle').textContent = theme.name;
    buildAmbient();
    gameSession = {
      gameId: game.id,
      theme,
      phase: 'intro',
      groupId: state.groups[0]?.id || '',
      level: 'all',
      queue: [],
      index: 0,
      pool: [],
      chosen: [],
      solved: new Set(),
      awarded: new Set(),
      pointsEarned: 0,
      hints: 0,
      checked: false,
      feedback: { type: 'info', text: 'اختر المجموعة والمستوى، ثم ابدأ المغامرة!' }
    };
    stage.hidden = false;
    document.body.style.overflow = 'hidden';
    sfx('start');
    renderStage();
  }

  function renderStage() {
    const s = gameSession;
    if (!s) return;
    const group = getGroup(s.groupId);
    $('#stageGroupChip').textContent = group ? `المجموعة: ${group.name} · ${toAr(group.points)} نقطة` : 'اختر مجموعة';
    $('#stageSoundBtn').innerHTML = soundOn
      ? '<svg viewBox="0 0 24 24" fill="none"><path d="M4 9v6h4l5 4V5L8 9H4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M17 9a4 4 0 0 1 0 6M19.5 6.5a7.5 7.5 0 0 1 0 11" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none"><path d="M4 9v6h4l5 4V5L8 9H4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M17 9l5 6M22 9l-5 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
    $('#stageSoundBtn').setAttribute('aria-label', soundOn ? 'كتم الصوت' : 'تشغيل الصوت');

    if (s.phase === 'intro') $('#stageBody').innerHTML = renderWorldIntro();
    else if (s.phase === 'finish') $('#stageBody').innerHTML = renderFinish();
    else if (s.theme.type === 'sentence') $('#stageBody').innerHTML = renderSentencePlay();
    else if (s.theme.type === 'word-order') $('#stageBody').innerHTML = renderWordOrderPlay();
    else renderCatchPlay();
  }

  function renderWorldIntro() {
    const s = gameSession;
    const theme = s.theme;
    const count = availableItems(s.level).length;
    const unit = theme.type === 'sentence' ? 'جملة' : 'كلمة';
    return `
      <div class="stage-intro">
        <div class="stage-scene">
          ${theme.scene}
          <span class="scene-caption">✦ ${escapeHtml(theme.guide)} ينتظركم ✦</span>
        </div>
        <div class="stage-intro-card">
          <span class="stage-intro-tag">رحلة قرائية تفاعلية · من صف ٣ إلى صف ٦</span>
          <h1>${escapeHtml(theme.introTitle)}</h1>
          <p class="stage-story">${escapeHtml(theme.story)}</p>

          <span class="stage-choice-label">١ · اختر المجموعة اللاعبة</span>
          <div class="stage-picks">
            ${state.groups.map((g) => `
              <button type="button" class="stage-pick ${g.id === s.groupId ? 'is-active' : ''}" data-stage-action="pick-group" data-id="${escapeHtml(g.id)}">${escapeHtml(g.name)}</button>
            `).join('') || '<span style="font-size:0.85rem">لا توجد مجموعات · أضفها من لوحة التحكم</span>'}
          </div>

          <span class="stage-choice-label">٢ · اختر مستوى التحدي</span>
          <div class="stage-picks">
            ${Object.keys(LEVELS).map((lv) => `
              <button type="button" class="stage-pick ${s.level === lv ? 'is-active' : ''}" data-stage-action="pick-level" data-id="${lv}">${LEVELS[lv]}</button>
            `).join('')}
          </div>

          <p class="stage-tip" style="text-align:right;margin-top:0.7rem">${unit} متاحة في هذا المستوى: ${toAr(count)} · ${toAr(state.games.find((g) => g.id === s.gameId)?.points || 0)} نقطة لكل ${unit} صحيحة</p>
          <button type="button" class="stage-start-btn" data-stage-action="begin" ${!count || !state.groups.length ? 'disabled' : ''}>ابدأ المغامرة ✨</button>
        </div>
      </div>`;
  }

  function renderSentencePlay() {
    const s = gameSession;
    const game = state.games.find((g) => g.id === s.gameId);
    const sentence = state.sentences.find((x) => x.id === s.queue[s.index]);
    if (!sentence || !game) return '<div class="game-empty">لا توجد جمل متاحة لهذا المستوى.</div>';
    const level = sentenceLevel(sentence);
    const chosenKeys = new Set(s.chosen);
    const chosenWords = s.chosen.map((k) => s.pool.find((w) => w.key === k)).filter(Boolean);
    const remaining = s.pool.filter((w) => !chosenKeys.has(w.key));
    const allChosen = chosenWords.length === s.pool.length;

    return `
      <div class="stage-play">
        <div class="stage-progress-row">
          <div class="stage-stars" aria-label="تقدّم الجمل">
            ${s.queue.map((_, i) => `<span class="stage-star ${s.solved.has(s.queue[i]) ? 'is-done' : i === s.index ? 'is-current' : ''}">${s.solved.has(s.queue[i]) ? '★' : toAr(i + 1)}</span>`).join('')}
          </div>
          <div style="display:flex;gap:0.5rem;align-items:center;flex-wrap:wrap">
            <span class="stage-counter">الجملة ${toAr(s.index + 1)} من ${toAr(s.queue.length)}</span>
            <button type="button" class="stage-exit-btn" data-stage-action="to-intro">تغيير المجموعة / المستوى</button>
          </div>
        </div>

        <div class="stage-board">
          <div class="board-head">
            <span class="board-badge">بطاقة الحكاية ${toAr(s.index + 1)} · ${LEVEL_NAMES[level]}</span>
            <span class="board-guide"><span class="board-guide-icon">🦉</span> ${escapeHtml(s.theme.guide)} يقول: «رتّب الكلمات بهدوء، أنت قادر عليها!»</span>
          </div>

          <div class="answer-zone ${s.checked ? (s.feedback.type === 'success' ? 'is-correct' : 'is-wrong') : ''}">
            ${chosenWords.length
              ? chosenWords.map((w) => `<button type="button" class="word-tile in-answer" data-remove-word="${escapeHtml(w.key)}">${escapeHtml(w.text)}</button>`).join('')
              : '<span class="answer-hint">اضغط على الكلمات المبعثرة بالترتيب لتظهر الجملة هنا ✍️</span>'}
          </div>

          <div class="words-pool">
            ${remaining.map((w) => `<button type="button" class="word-tile" data-pick-word="${escapeHtml(w.key)}">${escapeHtml(w.text)}</button>`).join('')}
          </div>

          <div class="game-actions">
            <button type="button" class="stage-btn stage-btn-primary" data-stage-action="check" ${allChosen ? '' : 'disabled'}>تحقّق من الجملة ✓</button>
            <button type="button" class="stage-btn stage-btn-gold" data-stage-action="hint" ${allChosen || s.checked ? 'disabled' : ''}>تلميح 💡</button>
            <button type="button" class="stage-btn stage-btn-soft" data-stage-action="reshuffle">إعادة الخلط</button>
            ${s.solved.has(sentence.id)
              ? `<button type="button" class="stage-btn stage-btn-primary" data-stage-action="${s.index + 1 >= s.queue.length ? 'finish' : 'next'}">${s.index + 1 >= s.queue.length ? 'عرض النتيجة 🏆' : 'الجملة التالية ←'}</button>`
              : ''}
          </div>

          <div class="game-feedback ${escapeHtml(s.feedback.type)}">${escapeHtml(s.feedback.text)}</div>
        </div>
        <p class="stage-tip">تقدر تضغط على أي كلمة داخل الجملة لإعادتها إلى الكلمات المبعثرة · بالتوفيق يا أبطال!</p>
      </div>`;
  }

  function renderFinish() {
    const s = gameSession;
    const group = getGroup(s.groupId);
    const unit = s.theme.type === 'sentence' ? 'جملة مكتملة' : 'كلمة مكتملة';
    return `
      <div class="stage-finish">
        <div style="font-size:3rem;margin-bottom:0.3rem">🏆✨</div>
        <h1>أحسنتم يا ${escapeHtml(group?.name || 'أبطال القراءة')}!</h1>
        <p>أنهى فريقكم مغامرة «${escapeHtml(s.theme.name)}» بنجاح، وجمع كل النجوم والنقاط.</p>
        <div class="finish-stats">
          <div class="finish-stat"><strong>${toAr(s.solved.size)}</strong><span>${unit}</span></div>
          <div class="finish-stat"><strong>${toAr(s.pointsEarned)}</strong><span>نقطة مكتسبة</span></div>
          <div class="finish-stat"><strong>${toAr(s.hints)}</strong><span>تلميح مستخدم</span></div>
        </div>
        <div class="game-actions">
          <button type="button" class="stage-btn stage-btn-gold" data-stage-action="replay">جولة جديدة ↻</button>
          <button type="button" class="stage-btn stage-btn-soft" data-stage-action="to-intro">تغيير المجموعة أو المستوى</button>
          <button type="button" class="stage-btn stage-btn-soft" data-stage-action="exit">العودة إلى النادي</button>
        </div>
      </div>`;
  }

  function checkSentence() {
    const s = gameSession;
    const game = state.games.find((g) => g.id === s.gameId);
    const sentence = state.sentences.find((x) => x.id === s.queue[s.index]);
    if (!s || !game || !sentence) return;
    const answer = s.chosen.map((k) => s.pool.find((w) => w.key === k)?.text || '').join(' ');
    if (answer === wordsOf(sentence.text).join(' ')) {
      completeCurrentItem(s);
    } else {
      s.checked = false;
      s.feedback = { type: 'error', text: 'الترتيب ليس صحيحاً بعد · لا بأس! اضغط على كلمة لإعادتها وحاول مرة أخرى 💪' };
      sfx('wrong');
    }
    renderStage();
  }

  function giveHint() {
    const s = gameSession;
    const sentence = state.sentences.find((x) => x.id === s.queue[s.index]);
    if (!sentence) return;
    const correct = wordsOf(sentence.text);
    const chosenTexts = s.chosen.map((k) => s.pool.find((w) => w.key === k)?.text);
    const isPrefix = chosenTexts.every((w, i) => w === correct[i]);
    if (!isPrefix) {
      s.chosen = [];
      const first = s.pool.find((w) => w.text === correct[0]);
      if (first) s.chosen.push(first.key);
      s.hints++;
      s.feedback = { type: 'info', text: `بدأنا معاً بالكلمة الأولى «${correct[0]}»، أكمل أنت الباقي!` };
    } else {
      const needed = correct[chosenTexts.length];
      const tile = s.pool.find((w) => !s.chosen.includes(w.key) && w.text === needed);
      if (tile) {
        s.chosen.push(tile.key);
        s.hints++;
        s.feedback = { type: 'info', text: `تلميح: الكلمة التالية هي «${needed}» ✨` };
      }
    }
    s.checked = false;
    sfx('tap');
    renderStage();
  }

  /* ---- لعبة ٢: رتب الحروف لتكتمل الكلمة (حديقة الحروف) ---- */

  function wordLevel(w) {
    if (w.level && LEVELS[w.level]) return w.level;
    const len = Array.from(w.word.replace(/\s+/g, '')).length;
    return len <= 3 ? 'easy' : len <= 5 ? 'medium' : 'hard';
  }

  function filteredWords(level) {
    return state.words.filter((w) => level === 'all' || wordLevel(w) === level);
  }

  function prepareWordOrderRound() {
    const s = gameSession;
    if (s.index >= s.queue.length) s.index = 0;
    const item = state.words.find((x) => x.id === s.queue[s.index]);
    const letters = Array.from(item.word.replace(/\s+/g, ''));
    const base = letters.map((ch, i) => ({ key: `${s.index}-${i}-${uid()}`, ch }));
    let pool = shuffle(base);
    if (letters.length > 1 && pool.map((w) => w.ch).join('') === letters.join('')) pool = shuffle(base);
    s.pool = pool;
    s.chosen = [];
    s.checked = false;
  }

  function renderWordOrderPlay() {
    const s = gameSession;
    const game = state.games.find((g) => g.id === s.gameId);
    const item = state.words.find((x) => x.id === s.queue[s.index]);
    if (!item || !game) return '<div class="game-empty">لا توجد كلمات متاحة لهذا المستوى.</div>';
    const chosenKeys = new Set(s.chosen);
    const chosen = s.chosen.map((k) => s.pool.find((w) => w.key === k)).filter(Boolean);
    const remaining = s.pool.filter((w) => !chosenKeys.has(w.key));
    const allChosen = chosen.length === s.pool.length;

    return `
      <div class="stage-play">
        <div class="stage-progress-row">
          <div class="stage-stars" aria-label="تقدّم الكلمات">
            ${s.queue.map((_, i) => `<span class="stage-star ${s.solved.has(s.queue[i]) ? 'is-done' : i === s.index ? 'is-current' : ''}">${s.solved.has(s.queue[i]) ? '★' : toAr(i + 1)}</span>`).join('')}
          </div>
          <div style="display:flex;gap:0.5rem;align-items:center;flex-wrap:wrap">
            <span class="stage-counter">الكلمة ${toAr(s.index + 1)} من ${toAr(s.queue.length)}</span>
            <button type="button" class="stage-exit-btn" data-stage-action="to-intro">تغيير المجموعة / المستوى</button>
          </div>
        </div>

        <div class="stage-board">
          <div class="board-head">
            <span class="board-badge">زهرة الحروف ${toAr(s.index + 1)} · ${LEVEL_NAMES[wordLevel(item)]}</span>
            <span class="board-guide"><span class="board-guide-icon">🌱</span> ${escapeHtml(s.theme.guide)} يقول: «اقرأ اللغز ثم ازرع الحروف!»</span>
          </div>

          <div class="clue-card">
            <span class="clue-icon">🔍</span>
            <div><span>لغز الكلمة</span><strong>${escapeHtml(item.clue || 'رتّب الحروف لتكوّن كلمة صحيحة')}</strong></div>
          </div>

          <div class="letter-slots">
            ${s.pool.map((_, i) => chosen[i]
              ? `<button type="button" class="letter-slot is-filled" data-remove-letter="${escapeHtml(chosen[i].key)}">${escapeHtml(chosen[i].ch)}</button>`
              : `<span class="letter-slot"></span>`).join('')}
          </div>

          <div class="letter-pool">
            ${remaining.map((w) => `<button type="button" class="letter-tile" data-pick-letter="${escapeHtml(w.key)}">${escapeHtml(w.ch)}</button>`).join('')}
          </div>

          <div class="game-actions">
            <button type="button" class="stage-btn stage-btn-primary" data-stage-action="check" ${allChosen ? '' : 'disabled'}>تحقّق من الكلمة ✓</button>
            <button type="button" class="stage-btn stage-btn-gold" data-stage-action="hint" ${allChosen || s.checked ? 'disabled' : ''}>تلميح 💡</button>
            <button type="button" class="stage-btn stage-btn-soft" data-stage-action="reshuffle">إعادة الخلط</button>
            ${s.solved.has(item.id)
              ? `<button type="button" class="stage-btn stage-btn-primary" data-stage-action="${s.index + 1 >= s.queue.length ? 'finish' : 'next'}">${s.index + 1 >= s.queue.length ? 'عرض النتيجة 🏆' : 'الكلمة التالية ←'}</button>`
              : ''}
          </div>

          <div class="game-feedback ${escapeHtml(s.feedback.type)}">${escapeHtml(s.feedback.text)}</div>
        </div>
        <p class="stage-tip">اضغط على الحروف بالترتيب، وتقدر ترجع أي حرف بالضغط عليه في الخانة.</p>
      </div>`;
  }

  function completeCurrentItem(s) {
    const key = s.queue[s.index];
    s.solved.add(key);
    s.checked = true;
    stopCatchLoop();
    awardRound(s, key);
  }

  function checkWordOrder() {
    const s = gameSession;
    const item = state.words.find((x) => x.id === s.queue[s.index]);
    if (!item) return;
    const answer = s.chosen.map((k) => s.pool.find((w) => w.key === k)?.ch || '').join('');
    if (answer === item.word.replace(/\s+/g, '')) {
      completeCurrentItem(s);
    } else {
      s.checked = false;
      s.feedback = { type: 'error', text: 'الترتيب ليس صحيحاً بعد · اضغط على حرف لإعادته وحاول مجدداً 💪' };
      sfx('wrong');
    }
    renderStage();
  }

  function giveWordHint() {
    const s = gameSession;
    const item = state.words.find((x) => x.id === s.queue[s.index]);
    if (!item) return;
    const target = Array.from(item.word.replace(/\s+/g, ''));
    const chosenChars = s.chosen.map((k) => s.pool.find((w) => w.key === k)?.ch);
    const isPrefix = chosenChars.every((ch, i) => ch === target[i]);
    if (!isPrefix) {
      s.chosen = [];
      const first = s.pool.find((w) => w.ch === target[0]);
      if (first) s.chosen.push(first.key);
      s.feedback = { type: 'info', text: `بدأنا معاً بحرف «${target[0]}»، أكمل أنت الباقي 🌱` };
    } else {
      const needed = target[chosenChars.length];
      const tile = s.pool.find((w) => !s.chosen.includes(w.key) && w.ch === needed);
      if (tile) {
        s.chosen.push(tile.key);
        s.feedback = { type: 'info', text: `تلميح: الحرف التالي هو «${needed}» ✨` };
      }
    }
    s.hints++;
    s.checked = false;
    sfx('tap');
    renderStage();
  }

  /* ---- لعبة ٣: سقوط الحروف والتقاطها (سماء الحروف) ---- */

  function stopCatchLoop() {
    if (gameSession?.catchFrame) clearInterval(gameSession.catchFrame);
    if (gameSession) gameSession.catchFrame = null;
  }

  function spawnFallingLetter(pace) {
    const s = gameSession;
    if (!s || s.falling.length >= 5) return;
    const missing = s.currentWord.split('').filter((ch, i) => !s.filled[i] && ch);
    const arabic = 'أبتثجحخدذرزسشصضطظعغفقكلمنهوي';
    const wanted = missing.length && Math.random() < 0.72;
    const ch = wanted
      ? missing[Math.floor(Math.random() * missing.length)]
      : arabic[Math.floor(Math.random() * arabic.length)];
    if (s.falling.some((f) => f.ch === ch && f.y < 40)) return;
    s.falling.push({
      id: uid(),
      ch,
      x: 4 + Math.floor(Math.random() * 82),
      y: -48,
      speed: (0.045 + Math.random() * 0.025) * pace
    });
  }

  function syncFallingDom() {
    const arena = $('#catchArena');
    const s = gameSession;
    if (!arena || !s) return;
    const existing = new Map([...arena.querySelectorAll('[data-fall-id]')].map((el) => [el.dataset.fallId, el]));
    s.falling.forEach((f) => {
      let el = existing.get(f.id);
      if (!el) {
        el = document.createElement('button');
        el.type = 'button';
        el.className = 'falling-letter';
        el.dataset.fallId = f.id;
        el.textContent = f.ch;
        arena.appendChild(el);
      }
      el.style.right = f.x + '%';
      el.style.transform = `translateY(${f.y}px)`;
      existing.delete(f.id);
    });
    existing.forEach((el) => el.remove());
  }

  function startCatchLoop() {
    const s = gameSession;
    if (!s || s.phase !== 'play' || s.catchFrame) return;
    const pace = s.level === 'easy' ? 0.65 : s.level === 'hard' ? 1.45 : 1;
    s.lastFrame = performance.now();
    s.catchFrame = setInterval(() => {
      const now = performance.now();
      if (!gameSession || gameSession !== s || s.phase !== 'play') { stopCatchLoop(); return; }
      const dt = Math.min(60, now - s.lastFrame);
      s.lastFrame = now;
      s.spawnTimer += dt;
      if (s.spawnTimer >= Math.max(500, 1150 / pace)) {
        s.spawnTimer = 0;
        spawnFallingLetter(pace);
      }
      s.falling.forEach((f) => { f.y += f.speed * dt; });
      s.falling = s.falling.filter((f) => f.y < 330);
      syncFallingDom();
    }, 30);
  }

  function prepareCatchRound() {
    const s = gameSession;
    if (s.index >= s.queue.length) s.index = 0;
    const item = state.words.find((x) => x.id === s.queue[s.index]);
    s.currentWord = item.word.replace(/\s+/g, '');
    s.filled = new Array(s.currentWord.length).fill('');
    s.falling = [];
    s.spawnTimer = 0;
    s.checked = false;
    s.feedback = { type: 'info', text: 'التقط الحروف المضيئة بالترتيب لتكتمل الكلمة ✨' };
    renderStage();
    startCatchLoop();
  }

  function renderCatchPlay() {
    const s = gameSession;
    const item = state.words.find((x) => x.id === s.queue[s.index]);
    if (!item || !s.currentWord) return '<div class="game-empty">لا توجد كلمات متاحة لهذا المستوى.</div>';

    const html = `
      <div class="stage-play">
        <div class="stage-progress-row">
          <div class="stage-stars" aria-label="تقدّم الكلمات">
            ${s.queue.map((_, i) => `<span class="stage-star ${s.solved.has(s.queue[i]) ? 'is-done' : i === s.index ? 'is-current' : ''}">${s.solved.has(s.queue[i]) ? '★' : toAr(i + 1)}</span>`).join('')}
          </div>
          <div style="display:flex;gap:0.5rem;align-items:center;flex-wrap:wrap">
            <span class="stage-counter">الكلمة ${toAr(s.index + 1)} من ${toAr(s.queue.length)}</span>
            <button type="button" class="stage-exit-btn" data-stage-action="to-intro">تغيير المجموعة / المستوى</button>
          </div>
        </div>

        <div class="stage-board">
          <div class="board-head">
            <span class="board-badge">نجمة الحروف ${toAr(s.index + 1)} · ${LEVEL_NAMES[wordLevel(item)]}</span>
            <span class="board-guide"><span class="board-guide-icon">⭐</span> ${escapeHtml(s.theme.guide)} يقول: «التقط الحرف الصحيح قبل أن يفلت!»</span>
          </div>

          <div class="catch-target">
            <span class="catch-target-label">الكلمة الظاهرة: ${escapeHtml(item.clue || 'التقط الحروف لتكتمل الكلمة')}</span>
            <div class="catch-word">
              ${s.currentWord.split('').map((ch, i) => `<span class="catch-slot ${s.filled[i] ? 'is-filled' : ''}">${s.filled[i] || ''}</span>`).join('')}
            </div>
          </div>

          <div class="catch-arena" id="catchArena">
            <span class="catch-arena-hint">✨ الحروف تهطل من السماء… انقر عليها ✨</span>
          </div>

          <div class="game-actions">
            <button type="button" class="stage-btn stage-btn-gold" data-stage-action="hint" ${s.checked ? 'disabled' : ''}>تلميح 💡</button>
            <button type="button" class="stage-btn stage-btn-soft" data-stage-action="reshuffle">إعادة هطول الحروف</button>
            ${s.solved.has(item.id)
              ? `<button type="button" class="stage-btn stage-btn-primary" data-stage-action="${s.index + 1 >= s.queue.length ? 'finish' : 'next'}">${s.index + 1 >= s.queue.length ? 'عرض النتيجة 🏆' : 'الكلمة التالية ←'}</button>`
              : ''}
          </div>

          <div class="game-feedback ${escapeHtml(s.feedback.type)}">${escapeHtml(s.feedback.text)}</div>
        </div>
        <p class="stage-tip">لا تقلق إن فاتك حرف، سيهطل غيره قريباً · اضغط فقط على الحرف المطلوب!</p>
      </div>`;

    $('#stageBody').innerHTML = html;
    syncFallingDom();
  }

  function catchLetter(id) {
    const s = gameSession;
    const f = s.falling.find((x) => x.id === id);
    if (!f) return;
    const idx = s.currentWord.split('').findIndex((ch, i) => !s.filled[i] && ch === f.ch);
    s.falling = s.falling.filter((x) => x.id !== id);
    if (idx >= 0) {
      s.filled[idx] = f.ch;
      sfx('tap');
      if (s.filled.every(Boolean)) {
        completeCurrentItem(s);
        renderStage();
      } else {
        const left = s.filled.filter((x) => !x).length;
        s.feedback = { type: 'info', text: `أحسنت! التقطت «${f.ch}» · بقي ${toAr(left)} حروف ✨` };
        renderStage();
        startCatchLoop();
      }
    } else {
      s.feedback = { type: 'error', text: `«${f.ch}» ليس الحرف المطلوب الآن · انتظر الحرف الصحيح!` };
      sfx('wrong');
      renderStage();
      startCatchLoop();
    }
  }

  function giveCatchHint() {
    const s = gameSession;
    const idx = s.filled.findIndex((ch) => !ch);
    if (idx < 0) return;
    s.filled[idx] = s.currentWord[idx];
    s.hints++;
    sfx('tap');
    if (s.filled.every(Boolean)) {
      s.feedback = { type: 'info', text: `تلميح: «${s.currentWord[idx]}» ✨` };
      completeCurrentItem(s);
      renderStage();
    } else {
      s.feedback = { type: 'info', text: `تلميح: الحرف المطلوب هو «${s.currentWord[idx]}» ✨` };
      renderStage();
      startCatchLoop();
    }
  }

  $('#gamesBody').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-play-game]');
    if (btn) startGame(btn.dataset.playGame);
  });

  $('#stageBody').addEventListener('click', (e) => {
    const s = gameSession;
    if (!s) return;
    const type = s.theme.type;

    const pickWord = e.target.closest('[data-pick-word]');
    const removeWord = e.target.closest('[data-remove-word]');
    const pickLetter = e.target.closest('[data-pick-letter]');
    const removeLetter = e.target.closest('[data-remove-letter]');
    const fallEl = e.target.closest('[data-fall-id]');
    const actEl = e.target.closest('[data-stage-action]');

    if (pickWord && type === 'sentence') {
      s.chosen.push(pickWord.dataset.pickWord);
      s.checked = false; sfx('tap'); renderStage();
    } else if (removeWord && type === 'sentence') {
      s.chosen = s.chosen.filter((k) => k !== removeWord.dataset.removeWord);
      s.checked = false; sfx('tap'); renderStage();
    } else if (pickLetter && type === 'word-order') {
      s.chosen.push(pickLetter.dataset.pickLetter);
      s.checked = false; sfx('tap'); renderStage();
    } else if (removeLetter && type === 'word-order') {
      s.chosen = s.chosen.filter((k) => k !== removeLetter.dataset.removeLetter);
      s.checked = false; sfx('tap'); renderStage();
    } else if (fallEl && type === 'letter-catch') {
      catchLetter(fallEl.dataset.fallId);
    } else if (actEl) {
      const act = actEl.dataset.stageAction;
      const id = actEl.dataset.id;
      if (act === 'pick-group') { s.groupId = id; sfx('tap'); renderStage(); }
      else if (act === 'pick-level') { s.level = id; sfx('tap'); renderStage(); }
      else if (act === 'begin') {
        s.queue = availableItems(s.level).map((x) => x.id);
        s.index = 0;
        s.solved = new Set();
        s.awarded = new Set();
        s.pointsEarned = 0;
        s.hints = 0;
        s.phase = 'play';
        sfx('start');
        if (type === 'sentence') {
          prepareSentenceRound();
          s.feedback = { type: 'info', text: 'هيا نبدأ! اضغط الكلمات بالترتيب الصحيح لتتركيب الجملة.' };
          renderStage();
        } else if (type === 'word-order') {
          prepareWordOrderRound();
          s.feedback = { type: 'info', text: 'اقرأ اللغز ثم اضغط الحروف بالترتيب لتكتمل الكلمة 🌱' };
          renderStage();
        } else {
          prepareCatchRound();
        }
      } else if (act === 'check') {
        if (type === 'sentence') checkSentence();
        else checkWordOrder();
      } else if (act === 'hint') {
        if (type === 'sentence') giveHint();
        else if (type === 'word-order') giveWordHint();
        else giveCatchHint();
      } else if (act === 'reshuffle') {
        sfx('tap');
        if (type === 'sentence') {
          prepareSentenceRound();
          s.feedback = { type: 'info', text: 'خُلطت الكلمات من جديد · حاول ترتيبها!' };
          renderStage();
        } else if (type === 'word-order') {
          prepareWordOrderRound();
          s.feedback = { type: 'info', text: 'خُلطت الحروف من جديد · حاول ترتيبها!' };
          renderStage();
        } else {
          s.falling = [];
          s.spawnTimer = 0;
          s.feedback = { type: 'info', text: 'بدأت الحروف تهطل من جديد ✨' };
          renderStage();
          startCatchLoop();
        }
      } else if (act === 'next') {
        s.index += 1;
        sfx('tap');
        if (type === 'sentence') {
          prepareSentenceRound();
          s.feedback = { type: 'info', text: 'جملة جديدة في الورشة · بالتوفيق!' };
          renderStage();
        } else if (type === 'word-order') {
          prepareWordOrderRound();
          s.feedback = { type: 'info', text: 'كلمة جديدة في الحديقة · بالتوفيق!' };
          renderStage();
        } else {
          stopCatchLoop();
          prepareCatchRound();
        }
      } else if (act === 'finish') {
        stopCatchLoop();
        s.phase = 'finish';
        sfx('finish');
        celebrate();
        renderStage();
      } else if (act === 'replay' || act === 'to-intro') {
        stopCatchLoop();
        s.phase = 'intro';
        sfx('tap');
        renderStage();
      } else if (act === 'exit') closeGame();
    }
  });

  $('#stageSoundBtn').addEventListener('click', () => {
    soundOn = !soundOn;
    if (soundOn) sfx('tap');
    renderStage();
  });

  $('#exitStageBtn').addEventListener('click', closeGame);

  function closeGame() {
    stopCatchLoop();
    $('#gameStage').hidden = true;
    $('#celebrationLayer').innerHTML = '';
    gameSession = null;
    document.body.style.overflow = '';
  }

  function openAdmin() {
    adminDay = state.currentDay;
    renderAdmin();
    $('#adminOverlay').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeAdmin() {
    $('#adminOverlay').hidden = true;
    document.body.style.overflow = '';
  }

  $('#openAdminBtn').addEventListener('click', openAdmin);
  $('#closeAdminBtn').addEventListener('click', closeAdmin);
  $('#closeAwardBtn').addEventListener('click', () => { $('#awardOverlay').hidden = true; });
  $('#awardOverlay').addEventListener('click', (e) => {
    if (e.target === $('#awardOverlay')) $('#awardOverlay').hidden = true;
  });
  $('#adminOverlay').addEventListener('click', (e) => {
    if (e.target === $('#adminOverlay')) closeAdmin();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!$('#gameStage').hidden) closeGame();
      else if (!$('#awardOverlay').hidden) $('#awardOverlay').hidden = true;
      else if (!$('#adminOverlay').hidden) closeAdmin();
    }
  });

  document.querySelectorAll('.admin-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      adminTab = tab.dataset.tab;
      renderAdmin();
    });
  });

  $('#adminContent').addEventListener('change', (e) => {
    const el = e.target;
    const field = el.dataset.field;
    if (!field) return;

    if (field === 'group-name') {
      const g = getGroup(el.dataset.id);
      if (g) { g.name = el.value.trim() || 'مجموعة'; save(); renderPublic(); }
    } else if (field === 'member-name') {
      const g = getGroup(el.dataset.id);
      const i = Number(el.dataset.index);
      if (g && g.members[i] !== undefined) { g.members[i] = el.value.trim(); save(); }
    } else if (field === 'admin-day-select') {
      adminDay = Number(el.value);
      renderAdmin();
    } else if (field === 'day-title' || field === 'day-note') {
      const d = Number(el.dataset.day);
      if (state.days[d]) {
        state.days[d][field === 'day-title' ? 'title' : 'note'] = el.value.trim();
        save();
        renderPublic();
      }
    } else if (field === 'game-title' || field === 'game-desc' || field === 'game-points') {
      const g = state.games.find((x) => x.id === el.dataset.id);
      if (g) {
        if (field === 'game-points') g.points = Math.max(0, Math.floor(Number(el.value) || 0));
        else g[field === 'game-title' ? 'title' : 'description'] = el.value.trim();
        save();
        renderPublic();
        if (field === 'game-points') renderAdmin();
      }
    } else if (field === 'sentence-text') {
      const s = state.sentences.find((x) => x.id === el.dataset.id);
      if (s) {
        s.text = el.value.trim();
        save();
      }
    } else if (field === 'sentence-level') {
      const s = state.sentences.find((x) => x.id === el.dataset.id);
      if (s) {
        if (el.value) s.level = el.value;
        else delete s.level;
        save();
      }
    } else if (field === 'word-text' || field === 'word-clue' || field === 'word-level') {
      const w = state.words.find((x) => x.id === el.dataset.id);
      if (w) {
        if (field === 'word-text') w.word = el.value.trim() || w.word;
        else if (field === 'word-clue') w.clue = el.value.trim();
        else if (el.value) w.level = el.value;
        else delete w.level;
        save();
      }
    }
  });

  $('#adminContent').addEventListener('submit', (e) => {
    if (e.target.id === 'addGameForm') {
      e.preventDefault();
      const form = e.target;
      const title = form.elements.title.value.trim();
      if (!title) return;
      state.games.push({
        id: uid(),
        type: 'custom',
        day: adminDay,
        title,
        description: form.elements.description.value.trim(),
        points: Math.max(0, Math.floor(Number(form.elements.points.value) || 0))
      });
      save();
      renderPublic();
      renderAdmin();
      toast(`أُضيفت اللعبة «${title}» إلى ألعاب النادي (تظهر في كل الأيام)`);
    } else if (e.target.id === 'addSentenceForm') {
      e.preventDefault();
      const form = e.target;
      const text = form.elements.text.value.trim();
      if (!text) return;
      const level = form.elements.level.value;
      state.sentences.push({ id: uid(), text, ...(level ? { level } : {}) });
      save();
      renderAdmin();
      toast('أُضيفت الجملة إلى لعبة تركيب الجمل');
    } else if (e.target.id === 'addWordForm') {
      e.preventDefault();
      const form = e.target;
      const word = form.elements.word.value.trim();
      if (!word) return;
      const level = form.elements.level.value;
      state.words.push({ id: uid(), word, clue: form.elements.clue.value.trim(), ...(level ? { level } : {}) });
      save();
      renderAdmin();
      toast('أُضيفت الكلمة إلى بنك ألعاب الحروف');
    }
  });

  $('#adminContent').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const { action, id } = btn.dataset;

    if (action === 'add-group') {
      const n = state.groups.length + 1;
      state.groups.push({
        id: uid(),
        name: `مجموعة ${toAr(n)}`,
        points: 0,
        members: Array.from({ length: 5 }, () => '')
      });
      save(); renderPublic(); renderAdmin();
      toast('أُضيفت مجموعة جديدة بـ ٥ طلاب · تقدر تعدّل الأسماء والعدد');
    } else if (action === 'delete-group') {
      const g = getGroup(id);
      if (!g || !confirm(`هل تريد حذف مجموعة «${g.name}» وكل أعضائها؟`)) return;
      state.groups = state.groups.filter((x) => x.id !== id);
      save(); renderPublic(); renderAdmin();
      toast('حُذفت المجموعة');
    } else if (action === 'add-member') {
      const g = getGroup(id);
      if (g) { g.members.push(''); save(); renderAdmin(); }
    } else if (action === 'add-member-named') {
      const g = getGroup(id);
      if (!g) return;
      const input = btn.closest('.add-member-row').querySelector('[data-field="new-member"]');
      const name = input.value.trim();
      if (!name) { input.focus(); return; }
      g.members.push(name);
      save(); renderAdmin();
      toast(`أُضيف الطالب «${name}»`);
    } else if (action === 'remove-member') {
      const g = getGroup(id);
      const i = Number(btn.dataset.index);
      if (g && g.members[i] !== undefined) { g.members.splice(i, 1); save(); renderAdmin(); }
    } else if (action === 'go-points') {
      adminTab = 'points';
      renderAdmin();
    } else if (action === 'quick-points') {
      addPoints(id, Number(btn.dataset.delta), 'تعديل سريع');
    } else if (action === 'custom-points') {
      const row = btn.closest('.point-row');
      const amount = Math.abs(Math.floor(Number(row.querySelector('[data-field="points-amount"]').value) || 0));
      if (!amount) { toast('اكتب مقدار النقاط أولاً'); return; }
      addPoints(id, amount * Number(btn.dataset.sign), 'إضافة يدوية');
    } else if (action === 'undo-history') {
      const idx = state.history.findIndex((h) => h.id === id);
      if (idx < 0) return;
      const h = state.history[idx];
      const g = getGroup(h.groupId);
      if (g) g.points = Math.max(0, g.points - h.delta);
      state.history.splice(idx, 1);
      save(); renderPublic(); renderAdmin();
      toast('تم التراجع عن العملية');
    } else if (action === 'clear-points') {
      if (!confirm('هل تريد تصفير نقاط جميع المجموعات؟')) return;
      state.groups.forEach((g) => { g.points = 0; });
      state.history = [];
      save(); renderPublic(); renderAdmin();
      toast('صُفّرت جميع النقاط');
    } else if (action === 'set-current-day') {
      state.currentDay = adminDay;
      selectedDay = adminDay;
      save(); renderPublic(); renderAdmin();
      toast(`أصبح اليوم ${toAr(adminDay)} هو اليوم الحالي`);
    } else if (action === 'delete-game') {
      const g = state.games.find((x) => x.id === id);
      if (!g || !confirm(`هل تريد حذف لعبة «${g.title}»؟`)) return;
      state.games = state.games.filter((x) => x.id !== id);
      if (BUILTIN_GAMES.some((b) => b.type === g.type)) state.builtinDismissed[g.type] = true;
      save(); renderPublic(); renderAdmin();
      toast('حُذفت اللعبة');
    } else if (action === 'restore-builtin') {
      delete state.builtinDismissed[btn.dataset.type];
      ensureBuiltin(state);
      save(); renderPublic(); renderAdmin();
      toast('عادت اللعبة إلى ألعاب النادي');
    } else if (action === 'delete-sentence') {
      const s = state.sentences.find((x) => x.id === id);
      if (!s || !confirm(`هل تريد حذف الجملة: «${s.text}»؟`)) return;
      state.sentences = state.sentences.filter((x) => x.id !== id);
      save(); renderAdmin();
      toast('حُذفت الجملة');
    } else if (action === 'delete-word') {
      const w = state.words.find((x) => x.id === id);
      if (!w || !confirm(`هل تريد حذف كلمة «${w.word}»؟`)) return;
      state.words = state.words.filter((x) => x.id !== id);
      save(); renderAdmin();
      toast('حُذفت الكلمة');
    } else if (action === 'export') {
      exportBackup();
    } else if (action === 'import') {
      $('#importFileInput').click();
    } else if (action === 'save-permanent') {
      savePermanentHtml();
    } else if (action === 'link-file') {
      linkBackupFile();
    } else if (action === 'reset-demo') {
      if (!confirm('هل تريد استعادة البيانات التجريبية الافتراضية؟ سيتم استبدال بياناتك الحالية.')) return;
      state = defaultState();
      selectedDay = state.currentDay;
      adminDay = state.currentDay;
      save(); renderPublic(); renderAdmin();
      toast('استُعيدت البيانات الافتراضية');
    }
  });

  $('#adminContent').addEventListener('change', (e) => {
    if (e.target.id === 'importFileInput') importBackup(e.target.files?.[0]);
  });

  function downloadFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportBackup() {
    const date = new Date().toISOString().slice(0, 10);
    downloadFile(JSON.stringify(state, null, 2), `نادي-الطفل-القارئ-${date}.json`, 'application/json;charset=utf-8');
    toast('نُزّلت النسخة الاحتياطية');
  }

  function savePermanentHtml() {
    state.savedAt = Date.now();
    const doc = document.documentElement.cloneNode(true);
    ['#adminOverlay', '#awardOverlay', '#gameStage'].forEach((sel) => {
      const el = doc.querySelector(sel);
      if (el) el.setAttribute('hidden', '');
    });
    const toastWrap = doc.querySelector('#toastWrap');
    if (toastWrap) toastWrap.innerHTML = '';
    let tag = doc.querySelector('#club-embedded-data');
    if (!tag) {
      tag = document.createElement('script');
      tag.id = 'club-embedded-data';
      tag.type = 'application/json';
      doc.querySelector('body').appendChild(tag);
    }
    tag.textContent = JSON.stringify(state);
    downloadFile('<!DOCTYPE html>\n' + doc.outerHTML, 'نادي-الطفل-القارئ-دائم.html', 'text/html;charset=utf-8');
    dataSource = 'ملف دائم مدمج';
    toast('نُزّل الملف الدائم · استبدل به index.html لتبقى بياناتك للأبد');
    if (!$('#adminOverlay').hidden) renderAdmin();
  }

  async function linkBackupFile() {
    if (typeof window.showSaveFilePicker !== 'function') {
      toast('هذا المتصفح لا يدعم الربط التلقائي · استخدم «الملف الدائم»');
      return;
    }
    try {
      const handle = await window.showSaveFilePicker({
        suggestedName: 'بيانات-نادي-الطفل-القارئ.json',
        types: [{ description: 'ملف بيانات النادي', accept: { 'application/json': ['.json'] } }]
      });
      linkedFileHandle = handle;
      state.savedAt = Date.now();
      const writable = await handle.createWritable();
      await writable.write(JSON.stringify(state, null, 2));
      await writable.close();
      await storeLinkedFileHandle(handle);
      dataSource = 'ملف مرتبط على الجهاز';
      renderAdmin();
      toast(`تم الربط بـ «${handle.name}» · كل تعديل يُحفظ فيه تلقائياً`);
    } catch (err) {
      if (err?.name !== 'AbortError') toast('تعذّر ربط الملف، جرّب «الملف الدائم»');
    }
  }

  function importBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || !Array.isArray(parsed.groups)) throw new Error('صيغة غير صالحة');
        state = ensureBuiltin(normalizeState(parsed));
        selectedDay = state.currentDay;
        adminDay = state.currentDay;
        save(); renderPublic(); renderAdmin();
        toast('استُوردت النسخة بنجاح');
      } catch (err) {
        toast('تعذّر قراءة الملف، تأكد أنه نسخة JSON صادرة من الموقع');
        console.error(err);
      }
    };
    reader.readAsText(file, 'utf-8');
  }

  renderPublic();
  initLinkedFile();
})();
