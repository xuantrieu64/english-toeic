(function () {
  const STORAGE_KEY = 'toeic_master_progress_v2';
  const LOCAL_LOGS_KEY = 'toeic_local_access_logs_v1';
  const SESSION_LOGGED_KEY = 'toeic_visit_logged_v1';
  const ADMIN_SESSION_KEY = 'toeic_admin_auth_v1';
  const FALLBACK_ADMIN_USER = 'trieu-admin';
  const FALLBACK_ADMIN_PASS = 'Trieu@1234';
  const parts = window.TOEIC_DATA.parts;

  const state = {
    view: 'dashboard', // 'dashboard' | 'practice' | 'login' | 'devices'
    activePartNumber: 5,
    activePracticeId: 'part5-practice-1',
    openParts: { 1: true, 3: true, 4: true, 5: true },
    mode: 'practice', // 'practice' | 'memorize'
    hideAnswersInMemorize: false,
    revealedInMemorize: {}, // { [qid]: boolean }
    openExplanations: {}, // { [qid]: boolean } - mặc định ẩn giải thích
    filter: 'all', // 'all' | 'unanswered' | 'wrong' | 'flagged' | 'mastered'
    progress: loadProgress(),
    mobileMenuOpen: false,
    adminAuth: loadAdminAuth(), // { username, token } | null
    loginError: '',
    loginLoading: false,
    showPassword: false,
    devicesLogs: [],
    devicesLoading: false,
    devicesError: '',
    devicesSearch: '',
    devicesSource: 'local', // 'vercel-persistent' | 'vercel-memory' | 'local'
    devicesFetchedOnce: false
  };

  function loadAdminAuth() {
    try {
      const raw = sessionStorage.getItem(ADMIN_SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveAdminAuth(auth) {
    try {
      if (auth) sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(auth));
      else sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  function detectDeviceName() {
    const ua = navigator.userAgent || '';
    let device = 'Desktop / PC';
    if (/iPhone/i.test(ua)) device = 'iPhone';
    else if (/iPad/i.test(ua)) device = 'iPad';
    else if (/Android/i.test(ua)) {
      const m = ua.match(/Android[^;]*;\s*([^)]+?)(?:\s+Build|\))/i);
      device = m && m[1] ? `Android (${m[1].trim()})` : 'Điện thoại Android';
    } else if (/Windows NT/i.test(ua)) device = 'Windows PC';
    else if (/Macintosh|Mac OS X/i.test(ua)) device = 'MacBook / macOS';
    else if (/Linux/i.test(ua)) device = 'Linux PC';

    let browser = '';
    if (/Edg\//i.test(ua)) browser = 'Edge';
    else if (/OPR\//i.test(ua) || /Opera/i.test(ua)) browser = 'Opera';
    else if (/Chrome\//i.test(ua) && !/Chromium/i.test(ua)) browser = 'Chrome';
    else if (/Safari\//i.test(ua) && !/Chrome/i.test(ua)) browser = 'Safari';
    else if (/Firefox\//i.test(ua)) browser = 'Firefox';

    return browser ? `${device} • ${browser}` : device;
  }

  function loadLocalLogs() {
    try {
      const raw = localStorage.getItem(LOCAL_LOGS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveLocalLog(entry) {
    try {
      const logs = loadLocalLogs();
      logs.unshift(entry);
      localStorage.setItem(LOCAL_LOGS_KEY, JSON.stringify(logs.slice(0, 200)));
    } catch {
      // Ignore storage quota errors
    }
  }

  function formatDateTime(isoStr) {
    try {
      const d = new Date(isoStr);
      return d.toLocaleString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
    } catch {
      return isoStr || '';
    }
  }

  async function recordVisitOncePerSession() {
    try {
      if (sessionStorage.getItem(SESSION_LOGGED_KEY)) return;
      sessionStorage.setItem(SESSION_LOGGED_KEY, '1');
    } catch {
      // Continue even if sessionStorage is unavailable
    }

    const deviceName = detectDeviceName();
    const userAgent = navigator.userAgent || '';

    // Nếu chạy trên Vercel/HTTP server có /api/visits -> ghi lên server để lấy IP thật
    if (window.location.protocol.startsWith('http')) {
      try {
        const res = await fetch('/api/visits', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ deviceName })
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.entry) saveLocalLog(data.entry);
          return;
        }
      } catch {
        // Fallback bên dưới nếu chạy static thuần không có /api/visits
      }
    }

    let fallbackIp = '127.0.0.1 (Local)';
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 2500);
      const ipRes = await fetch('https://api.ipify.org?format=json', { signal: controller.signal });
      clearTimeout(timer);
      if (ipRes.ok) {
        const ipData = await ipRes.json();
        if (ipData && ipData.ip) fallbackIp = ipData.ip;
      }
    } catch {
      // Keep local IP fallback
    }

    saveLocalLog({
      id: `${Date.now()}`,
      ip: fallbackIp,
      deviceName,
      userAgent,
      visitedAt: new Date().toISOString()
    });
  }

  async function fetchDeviceLogs() {
    if (!state.adminAuth) return;
    state.devicesLoading = true;
    state.devicesError = '';
    renderDevicesView();

    if (window.location.protocol.startsWith('http')) {
      try {
        const res = await fetch('/api/visits', {
          method: 'GET',
          headers: { Authorization: `Basic ${state.adminAuth.token}` }
        });
        if (res.status === 401) {
          state.adminAuth = null;
          saveAdminAuth(null);
          state.view = 'login';
          state.loginError = 'Phiên đăng nhập không hợp lệ, vui lòng đăng nhập lại.';
          state.devicesLoading = false;
          render();
          return;
        }
        if (res.ok) {
          const data = await res.json();
          state.devicesLogs = Array.isArray(data.logs) ? data.logs : [];
          state.devicesSource = data.persistent ? 'vercel-persistent' : 'vercel-memory';
          state.devicesLoading = false;
          state.devicesFetchedOnce = true;
          renderDevicesView();
          return;
        }
      } catch {
        // Fallback to localStorage logs
      }
    }

    state.devicesLogs = loadLocalLogs();
    state.devicesSource = 'local';
    state.devicesLoading = false;
    state.devicesFetchedOnce = true;
    renderDevicesView();
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getPracticeProgress(practiceId) {
    if (!state.progress[practiceId]) {
      state.progress[practiceId] = {
        answers: {},
        flagged: [],
        mastered: []
      };
    }
    if (!Array.isArray(state.progress[practiceId].flagged)) {
      state.progress[practiceId].flagged = [];
    }
    if (!Array.isArray(state.progress[practiceId].mastered)) {
      state.progress[practiceId].mastered = [];
    }
    return state.progress[practiceId];
  }

  function findPartAndPractice(practiceId) {
    for (const part of parts) {
      const found = part.practices.find((p) => p.id === practiceId);
      if (found) return { part, practice: found };
    }
    return null;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function speakSentence(q) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const completed = q.spokenText
      ? q.spokenText
      : q.question.replace('-------', q.options[q.correctAnswer]);
    const utter = new SpeechSynthesisUtterance(completed);
    utter.lang = 'en-US';
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  }

  function formatStemBlank(q, mode, isAnswered) {
    const safe = escapeHtml(q.question);
    if (!safe.includes('-------')) {
      return safe;
    }
    const correctWord = q.options[q.correctAnswer];

    if (mode === 'memorize') {
      const isHidden = state.hideAnswersInMemorize && !state.revealedInMemorize[q.id];
      const replacement = isHidden
        ? `<button type="button" class="q-blank-hidden" data-action="reveal-memorize" data-qid="${q.id}">Nhấn xem đáp án</button>`
        : `<span class="q-blank-filled">${escapeHtml(correctWord)}</span>`;
      return safe.replace('-------', replacement);
    }

    // Practice mode: chỉ điền đáp án đúng sau khi đã chọn để ghi nhớ cụm chuẩn
    if (isAnswered) {
      return safe.replace('-------', `<span class="q-blank-filled">${escapeHtml(correctWord)}</span>`);
    }
    return safe.replace('-------', `<span class="q-blank">-------</span>`);
  }

  // DOM Elements
  const appShellEl = document.querySelector('.app-shell');
  const sidebarEl = document.getElementById('sidebar');
  const brandEl = document.querySelector('.brand');
  const backdropEl = document.getElementById('sidebar-backdrop');
  const sidebarNavEl = document.getElementById('sidebar-nav');
  const breadcrumbEl = document.getElementById('breadcrumb');
  const topbarActionsEl = document.getElementById('topbar-actions');
  const mainContentEl = document.getElementById('main-content');
  const menuBtnEl = document.getElementById('menu-btn');
  const closeSidebarBtnEl = document.getElementById('sidebar-close-btn');

  function isAdminRoute() {
    const p = window.location.pathname.replace(/\/+$/, '');
    return p === '/admin' || window.location.hash === '#admin';
  }

  function exitAdminUrl() {
    if (window.location.protocol.startsWith('http') && window.location.pathname === '/admin') {
      window.history.replaceState(null, '', '/');
    } else if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  function openAdminPortal() {
    state.view = state.adminAuth ? 'devices' : 'login';
    state.loginError = '';
    toggleMobileMenu(false);
    if (!isAdminRoute() && window.location.protocol.startsWith('http')) {
      window.history.replaceState(null, '', '#admin');
    }
    render();
    if (state.view === 'devices') fetchDeviceLogs();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Trigger bí mật: chạm 5 lần liên tiếp vào logo hoặc thanh tiêu đề (dùng được trên cả điện thoại & PC)
  let secretTapCount = 0;
  let secretTapTimer = null;
  function handleSecretTap() {
    secretTapCount += 1;
    clearTimeout(secretTapTimer);
    secretTapTimer = setTimeout(() => {
      secretTapCount = 0;
    }, 1800);
    if (secretTapCount >= 5) {
      secretTapCount = 0;
      openAdminPortal();
    }
  }

  if (brandEl) brandEl.addEventListener('click', handleSecretTap);
  if (breadcrumbEl) breadcrumbEl.addEventListener('click', handleSecretTap);

  // Phím tắt bí mật trên máy tính: Ctrl + Shift + A
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      openAdminPortal();
    }
  });

  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#admin') {
      openAdminPortal();
    }
  });

  function toggleMobileMenu(force) {
    state.mobileMenuOpen = typeof force === 'boolean' ? force : !state.mobileMenuOpen;
    sidebarEl.classList.toggle('open', state.mobileMenuOpen);
    backdropEl.classList.toggle('show', state.mobileMenuOpen);
  }

  menuBtnEl.addEventListener('click', () => toggleMobileMenu(true));
  closeSidebarBtnEl.addEventListener('click', () => toggleMobileMenu(false));
  backdropEl.addEventListener('click', () => toggleMobileMenu(false));

  function renderSidebar() {
    const listeningParts = parts.filter((p) => p.category === 'listening');
    const readingParts = parts.filter((p) => p.category === 'reading');

    const renderPartGroup = (part) => {
      const isOpen = !!state.openParts[part.partNumber];
      const hasActive =
        state.view === 'practice' &&
        part.practices.some((pr) => pr.id === state.activePracticeId);

      const submenuHtml = part.practices
        .map((pr) => {
          const isActive = state.view === 'practice' && state.activePracticeId === pr.id;
          return `
            <button
              type="button"
              class="submenu-item ${isActive ? 'active' : ''} ${pr.isAvailable ? '' : 'locked'}"
              data-action="select-practice"
              data-part="${part.partNumber}"
              data-practice="${pr.id}"
            >
              <span>
                <span class="status-dot ${pr.isAvailable ? '' : 'soon'}"></span>
                ${escapeHtml(pr.title)}
              </span>
              <span class="submenu-range">${escapeHtml(pr.rangeLabel)}</span>
            </button>
          `;
        })
        .join('');

      return `
        <div class="part-group ${isOpen ? 'open' : ''}">
          <button
            type="button"
            class="part-toggle ${hasActive ? 'has-active' : ''}"
            data-action="toggle-part"
            data-part="${part.partNumber}"
          >
            <div class="part-toggle-left">
              <span class="part-badge">P${part.partNumber}</span>
              <div class="part-title-wrap">
                <div class="part-name">
                  ${escapeHtml(part.name)}
                  <span class="part-count-pill">${part.practices.length} bài</span>
                </div>
                <div class="part-sub">${escapeHtml(part.vietnameseName)}</div>
              </div>
            </div>
            <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
          <div class="submenu">${submenuHtml}</div>
        </div>
      `;
    };

    sidebarNavEl.innerHTML = `
      <button type="button" class="nav-home-btn ${state.view === 'dashboard' ? 'active' : ''}" data-action="go-home">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
        Tổng quan 7 Parts
      </button>

      <div class="nav-category-label">Listening (Nghe hiểu)</div>
      ${listeningParts.map(renderPartGroup).join('')}

      <div class="nav-category-label">Reading (Đọc hiểu)</div>
      ${readingParts.map(renderPartGroup).join('')}
    `;
  }

  function renderTopbarActions() {
    if (!topbarActionsEl) return;
    const isAdminView = state.view === 'login' || state.view === 'devices';
    // Trang ôn tiếng Anh công khai hoàn toàn không hiện nút Login
    if (!isAdminView) {
      topbarActionsEl.innerHTML = '';
      return;
    }

    if (state.view === 'devices' && state.adminAuth) {
      topbarActionsEl.innerHTML = `
        <button type="button" class="btn btn-warning-soft btn-sm" data-action="logout">
          Đăng xuất
        </button>
      `;
    } else {
      topbarActionsEl.innerHTML = `
        <button type="button" class="btn btn-outline btn-sm" data-action="go-home">
          ← Trang ôn TOEIC
        </button>
      `;
    }
  }

  function renderBreadcrumb() {
    if (state.view === 'dashboard') {
      breadcrumbEl.innerHTML = `<span>Danh mục</span> <span>/</span> <strong>Ôn đáp án TOEIC 7 Parts</strong>`;
      return;
    }
    if (state.view === 'login') {
      breadcrumbEl.innerHTML = `
        <span class="admin-brand-badge">
          <span class="brand-icon" style="width:28px;height:28px;font-size:0.82rem;border-radius:8px;">T</span>
          Admin Portal
          <span class="admin-brand-tag">Đăng nhập</span>
        </span>
      `;
      return;
    }
    if (state.view === 'devices') {
      breadcrumbEl.innerHTML = `
        <span class="admin-brand-badge">
          <span class="brand-icon" style="width:28px;height:28px;font-size:0.82rem;border-radius:8px;">T</span>
          Admin Portal
          <span class="admin-brand-tag">Thiết bị truy cập</span>
        </span>
      `;
      return;
    }
    const found = findPartAndPractice(state.activePracticeId);
    if (!found) return;
    const catLabel = found.part.category === 'listening' ? 'Listening' : 'Reading';
    breadcrumbEl.innerHTML = `
      <span>${catLabel}</span>
      <span>/</span>
      <span>${escapeHtml(found.part.name)}</span>
      <span>/</span>
      <strong>${escapeHtml(found.practice.title)} (${escapeHtml(found.practice.rangeLabel)})</strong>
    `;
  }

  function renderDashboard() {
    const availablePractices = parts.flatMap((part) =>
      part.practices.filter((pr) => pr.isAvailable).map((pr) => ({ part, pr }))
    );
    const totalQuestions = availablePractices.reduce((sum, item) => sum + item.pr.questions.length, 0);
    const answeredCount = availablePractices.reduce(
      (sum, item) => sum + Object.keys(getPracticeProgress(item.pr.id).answers).length,
      0
    );
    const masteredCount = availablePractices.reduce(
      (sum, item) => sum + getPracticeProgress(item.pr.id).mastered.length,
      0
    );
    const listeningParts = parts.filter((p) => p.category === 'listening');
    const readingParts = parts.filter((p) => p.category === 'reading');

    const renderCards = (list) =>
      list
        .map((part) => {
          const availableCount = part.practices.filter((p) => p.isAvailable).length;
          const chips = part.practices
            .map(
              (pr) => `
              <button
                type="button"
                class="practice-chip ${pr.isAvailable ? 'available' : ''}"
                data-action="select-practice"
                data-part="${part.partNumber}"
                data-practice="${pr.id}"
              >
                ${escapeHtml(pr.title)} (${escapeHtml(pr.rangeLabel)})
              </button>
            `
            )
            .join('');

          return `
            <div class="part-card">
              <div>
                <div class="part-card-top">
                  <span class="tag primary">${escapeHtml(part.name)} • Câu ${escapeHtml(part.questionRange)}</span>
                  <span class="tag ${availableCount > 0 ? 'ready' : ''}">
                    ${availableCount > 0 ? `${availableCount}/${part.practices.length} sẵn sàng` : `${part.practices.length} Practice`}
                  </span>
                </div>
                <h3>${escapeHtml(part.vietnameseName)}</h3>
                <p>${escapeHtml(part.description)}</p>
              </div>
              <div class="part-card-practices">${chips}</div>
            </div>
          `;
        })
        .join('');

    mainContentEl.innerHTML = `
      <div class="hero-card">
        <div>
          <span class="hero-badge">Chuyên đề ôn & học thuộc đáp án TOEIC</span>
          <h1>Nhìn câu nhớ đáp án — Luyện chắc từng Part</h1>
          <p>
            Thiết kế tối giản để bạn tập trung ghi nhớ đáp án đúng và cụm từ ăn điểm. Hiện đã có <strong>Part 1 (P1–P5 • 30 câu)</strong>, <strong>Part 3 (P1–P3 • 117 câu)</strong>, <strong>Part 4 (P1–P2 • 60 câu)</strong> và <strong>Part 5 (P1–P5 • 150 câu)</strong>.
            ${answeredCount > 0 || masteredCount > 0 ? `<br><small>Tổng tiến độ: Đã làm <strong>${answeredCount}/${totalQuestions}</strong> câu • Đã thuộc <strong>${masteredCount}/${totalQuestions}</strong> câu.</small>` : ''}
          </p>
        </div>
        <div class="hero-actions">
          <button type="button" class="hero-cta" data-action="start-mode" data-part="4" data-practice="part4-practice-2" data-mode="practice">
            Học Part 4 — Practice 2 →
          </button>
          <button type="button" class="hero-cta-secondary" data-action="start-mode" data-part="3" data-practice="part3-practice-3" data-mode="practice">
            Part 3 (P1–P3)
          </button>
          <button type="button" class="hero-cta-secondary" data-action="start-mode" data-part="1" data-practice="part1-practice-5" data-mode="practice">
            Part 1 (P1–P5)
          </button>
          <button type="button" class="hero-cta-secondary" data-action="start-mode" data-part="5" data-practice="part5-practice-1" data-mode="practice">
            Part 5 (P1–P5)
          </button>
        </div>
      </div>

      <div class="pillars-grid">
        <div class="pillar-card">
          <strong>1. Chọn là biết đáp án ngay</strong>
          <span>Click đáp án sẽ khóa câu đó lại và hiện ngay đúng/sai để ghi nhớ tức thì, tránh chọn mò nhiều lần.</span>
        </div>
        <div class="pillar-card">
          <strong>2. Giải thích ẩn gọn gàng</strong>
          <span>Chỉ hiện nút "Xem giải thích" khi bạn cần tra ngữ pháp và dịch nghĩa, giữ màn hình thoáng để ôn nhanh.</span>
        </div>
        <div class="pillar-card">
          <strong>3. Chế độ Học thuộc & Nghe câu</strong>
          <span>Tô sáng từ khóa trong câu, che đáp án để tự nhẩm, nghe phát âm tiếng Anh và đánh dấu "Đã thuộc".</span>
        </div>
      </div>

      <h2 class="section-heading">🎧 Danh mục 1: Listening Comprehension (Part 1 – Part 4)</h2>
      <div class="parts-grid">${renderCards(listeningParts)}</div>

      <h2 class="section-heading">📖 Danh mục 2: Reading Comprehension (Part 5 – Part 7)</h2>
      <div class="parts-grid">${renderCards(readingParts)}</div>
    `;
  }

  function renderPracticeView() {
    const found = findPartAndPractice(state.activePracticeId);
    if (!found) return;
    const { part, practice } = found;

    if (!practice.isAvailable || practice.questions.length === 0) {
      mainContentEl.innerHTML = `
        <div class="coming-soon-card">
          <span class="tag primary">${escapeHtml(part.name)} • ${escapeHtml(practice.title)} (${escapeHtml(practice.rangeLabel)})</span>
          <h2>Nội dung đang được cập nhật</h2>
          <p>Bộ câu hỏi cho <strong>${escapeHtml(part.name)} — ${escapeHtml(practice.title)}</strong> chưa có dữ liệu. Bạn có thể vào <strong>Part 5 — Practice 1 (101–130)</strong> để ôn học thuộc đáp án ngay.</p>
          <button type="button" class="btn btn-primary" data-action="select-practice" data-part="5" data-practice="part5-practice-1">
            Mở Part 5 — Practice 1 (101–130)
          </button>
        </div>
      `;
      return;
    }

    const prog = getPracticeProgress(practice.id);
    const questions = practice.questions;
    const total = questions.length;
    const answeredCount = Object.keys(prog.answers).length;
    const correctCount = questions.filter((q) => prog.answers[q.id] === q.correctAnswer).length;
    const wrongCount = answeredCount - correctCount;
    const masteredCount = prog.mastered.length;
    const isMemorize = state.mode === 'memorize';

    const progressPercent = isMemorize
      ? Math.round((masteredCount / total) * 100)
      : Math.round((answeredCount / total) * 100);

    const filteredQuestions = questions.filter((q) => {
      const userAns = prog.answers[q.id];
      if (state.filter === 'unanswered') return !userAns;
      if (state.filter === 'wrong') return !!userAns && userAns !== q.correctAnswer;
      if (state.filter === 'flagged') return prog.flagged.includes(q.id);
      if (state.filter === 'mastered') return prog.mastered.includes(q.id);
      return true;
    });

    const questionsHtml =
      filteredQuestions.length === 0
        ? `<div class="q-card" style="text-align:center; color:var(--text-muted);">
             Không có câu hỏi nào trong bộ lọc này.
             <div style="margin-top:10px;">
               <button type="button" class="btn btn-outline btn-sm" data-action="set-filter" data-filter="all">Xem tất cả ${total} câu</button>
             </div>
           </div>`
        : filteredQuestions
            .map((q) => {
              const userAns = prog.answers[q.id];
              const isAnswered = !!userAns;
              const isCorrect = isAnswered && userAns === q.correctAnswer;
              const isWrong = isAnswered && userAns !== q.correctAnswer;
              const isFlagged = prog.flagged.includes(q.id);
              const isMastered = prog.mastered.includes(q.id);
              const isExpOpen = !!state.openExplanations[q.id];

              let cardStateClass = '';
              if (!isMemorize && isAnswered) {
                cardStateClass = isCorrect ? 'is-correct' : 'is-wrong';
              }
              if (isMastered) cardStateClass += ' is-mastered';

              let bodyHtml = '';

              if (isMemorize) {
                const isHidden = state.hideAnswersInMemorize && !state.revealedInMemorize[q.id];
                const keyBadge = isHidden
                  ? `<button type="button" class="q-blank-hidden" data-action="reveal-memorize" data-qid="${q.id}">Nhấn xem đáp án</button>`
                  : `<span class="memory-key-chip">(${q.correctAnswer}) ${escapeHtml(q.options[q.correctAnswer])}</span>`;
                bodyHtml = `
                  <div class="memory-answer-row">
                    ${keyBadge}
                    <span class="memory-tip-text">💡 ${isHidden ? 'Tự nhẩm đáp án rồi nhấn để kiểm tra' : escapeHtml(q.memoryTip)}</span>
                  </div>
                `;
              } else {
                const optionsHtml = ['A', 'B', 'C', 'D']
                  .map((key) => {
                    const isSelected = userAns === key;
                    const isCorrectOpt = q.correctAnswer === key;
                    let cls = 'option-btn';
                    let statusTag = '';

                    if (isAnswered) {
                      if (isCorrectOpt) {
                        cls += ' correct';
                        statusTag = `<span class="option-tag">✓ Đáp án đúng</span>`;
                      } else if (isSelected && !isCorrectOpt) {
                        cls += ' wrong';
                        statusTag = `<span class="option-tag">✗ Bạn chọn</span>`;
                      } else {
                        cls += ' muted-locked';
                      }
                    }

                    return `
                      <button
                        type="button"
                        class="${cls}"
                        data-action="choose-option"
                        data-qid="${q.id}"
                        data-opt="${key}"
                        ${isAnswered ? 'disabled' : ''}
                      >
                        <span class="option-letter">${key}</span>
                        <span>${escapeHtml(q.options[key])}</span>
                        ${statusTag}
                      </button>
                    `;
                  })
                  .join('');

                bodyHtml = `<div class="options-grid ${q.image ? 'options-grid-photo' : ''}">${optionsHtml}</div>`;
              }

              // Nút xem giải thích chỉ hiện khi đã chọn (ở Practice) hoặc luôn có trong Memorize
              const showActionBar = isMemorize || isAnswered;
              const actionBarHtml = showActionBar
                ? `
                  <div class="q-actions-bar">
                    <div class="q-actions-left">
                      <button
                        type="button"
                        class="explain-toggle-btn ${isExpOpen ? 'open' : ''}"
                        data-action="toggle-explanation"
                        data-qid="${q.id}"
                      >
                        ${isExpOpen ? '▲ Ẩn giải thích' : '📖 Xem giải thích'}
                      </button>
                      <button
                        type="button"
                        class="icon-chip-btn"
                        data-action="speak-question"
                        data-qid="${q.id}"
                        title="Đọc to câu tiếng Anh hoàn chỉnh"
                      >
                        🔊 Nghe câu
                      </button>
                    </div>

                    <div class="q-actions-right">
                      <button
                        type="button"
                        class="icon-chip-btn ${isMastered ? 'mastered' : ''}"
                        data-action="toggle-mastered"
                        data-qid="${q.id}"
                      >
                        ${isMastered ? '✓ Đã thuộc' : '○ Đánh dấu đã thuộc'}
                      </button>
                    </div>
                  </div>
                `
                : '';

              const explanationHtml =
                showActionBar && isExpOpen
                  ? `
                    <div class="explanation-box">
                      <div class="exp-row">
                        <span class="memory-highlight">💡 Mẹo nhớ: ${escapeHtml(q.memoryTip)}</span>
                      </div>
                      <div class="exp-row"><strong>Dịch nghĩa:</strong> ${escapeHtml(q.translation)}</div>
                      <div class="exp-row"><strong>Giải thích:</strong> ${escapeHtml(q.explanation)}</div>
                    </div>
                  `
                  : '';

              const statusBadge =
                !isMemorize && isAnswered
                  ? isCorrect
                    ? `<span class="q-status-badge ok">Đúng • Đã khóa</span>`
                    : `<span class="q-status-badge err">Sai • Đáp án (${q.correctAnswer})</span>`
                  : '';

              return `
                <article class="q-card ${cardStateClass}" id="question-${q.id}">
                  <div class="q-card-header">
                    <div class="q-num-wrap">
                      <span class="q-num">Câu ${q.id}</span>
                      <span class="tag">${escapeHtml(q.grammarTag)}</span>
                      ${statusBadge}
                    </div>
                    <div class="q-card-header-right">
                      <button
                        type="button"
                        class="icon-chip-btn ${isFlagged ? 'flagged' : ''}"
                        data-action="toggle-flag"
                        data-qid="${q.id}"
                      >
                        ⚑ ${isFlagged ? 'Cần ôn' : 'Đánh dấu'}
                      </button>
                    </div>
                  </div>
                  <p class="q-stem">${formatStemBlank(q, state.mode, isAnswered)}</p>
                  ${q.graphicHtml ? `<div class="q-graphic-box">${q.graphicHtml}</div>` : ''}
                  ${
                    q.image
                      ? `<div class="q-image-wrap">
                           <img src="${escapeHtml(q.image)}" alt="Part 1 - Câu ${q.id}" class="q-photo" loading="lazy" data-action="zoom-image" data-src="${escapeHtml(q.image)}" />
                           <span class="q-zoom-hint">Nhấn ảnh để phóng to</span>
                         </div>`
                      : ''
                  }
                  ${bodyHtml}
                  ${actionBarHtml}
                  ${explanationHtml}
                </article>
              `;
            })
            .join('');

    const navGridHtml = questions
      .map((q) => {
        const userAns = prog.answers[q.id];
        const isFlagged = prog.flagged.includes(q.id);
        const isMastered = prog.mastered.includes(q.id);

        let cls = 'q-dot';
        if (userAns) {
          cls += userAns === q.correctAnswer ? ' correct' : ' wrong';
        }
        if (isMastered) cls += ' mastered-ring';
        if (isFlagged) cls += ' flagged';

        return `<button type="button" class="${cls}" data-action="jump-question" data-qid="${q.id}">${q.id}</button>`;
      })
      .join('');

    mainContentEl.innerHTML = `
      <div class="practice-header-card">
        <div class="practice-toolbar-top">
          <div class="practice-title">
            <h2>${escapeHtml(part.name)} — ${escapeHtml(practice.title)} (${escapeHtml(practice.rangeLabel)})</h2>
            <p>${escapeHtml(part.vietnameseName)} • Chọn đáp án là khóa & chấm ngay để học thuộc nhanh</p>
          </div>

          <div class="mode-tabs">
            <button type="button" class="mode-tab ${!isMemorize ? 'active' : ''}" data-action="set-mode" data-mode="practice">
              Luyện chọn đáp án
            </button>
            <button type="button" class="mode-tab ${isMemorize ? 'active' : ''}" data-action="set-mode" data-mode="memorize">
              Học thuộc đáp án
            </button>
          </div>
        </div>

        <div class="practice-stats-bar">
          <div class="stat-pills">
            <span class="stat-pill">Đã chọn: ${answeredCount}/${total}</span>
            <span class="stat-pill good">Đúng: ${correctCount}</span>
            <span class="stat-pill bad">Sai: ${wrongCount}</span>
            <span class="stat-pill mastered">Đã thuộc: ${masteredCount}/${total}</span>
          </div>

          <div class="toolbar-controls">
            ${
              isMemorize
                ? `<button type="button" class="btn ${state.hideAnswersInMemorize ? 'btn-primary' : 'btn-outline'} btn-sm" data-action="toggle-hide-memorize">
                     ${state.hideAnswersInMemorize ? '👁 Hiện tất cả đáp án' : '🙈 Che đáp án để tự nhẩm'}
                   </button>`
                : ''
            }
            ${
              !isMemorize && wrongCount > 0
                ? `<button type="button" class="btn btn-warning-soft btn-sm" data-action="retry-wrong">
                     ↺ Ôn lại ${wrongCount} câu sai
                   </button>`
                : ''
            }
            ${
              answeredCount > 0
                ? `<button type="button" class="btn btn-outline btn-sm" data-action="reset-answers">
                     Làm lại từ đầu
                   </button>`
                : ''
            }
          </div>
        </div>

        <div class="progress-track" title="Tiến độ: ${progressPercent}%">
          <div class="progress-fill" style="width: ${progressPercent}%"></div>
        </div>
      </div>

      <div class="practice-layout">
        <div class="questions-column">
          ${questionsHtml}
        </div>

        <aside class="navigator-panel">
          <div class="nav-panel-title">
            <span>Bảng câu (${practice.rangeLabel})</span>
            <span style="font-size:0.78rem; color:var(--text-light);">${masteredCount}/${total} thuộc</span>
          </div>

          <div class="filter-pills">
            <button type="button" class="filter-pill ${state.filter === 'all' ? 'active' : ''}" data-action="set-filter" data-filter="all">Tất cả</button>
            <button type="button" class="filter-pill ${state.filter === 'unanswered' ? 'active' : ''}" data-action="set-filter" data-filter="unanswered">Chưa làm</button>
            <button type="button" class="filter-pill ${state.filter === 'wrong' ? 'active' : ''}" data-action="set-filter" data-filter="wrong">Câu sai</button>
            <button type="button" class="filter-pill ${state.filter === 'flagged' ? 'active' : ''}" data-action="set-filter" data-filter="flagged">Cần ôn</button>
            <button type="button" class="filter-pill ${state.filter === 'mastered' ? 'active' : ''}" data-action="set-filter" data-filter="mastered">Đã thuộc</button>
          </div>

          <div class="q-grid">${navGridHtml}</div>

          <div class="legend">
            <div class="legend-item"><span class="legend-swatch" style="background:var(--success-soft);border-color:var(--success-border)"></span>Đúng</div>
            <div class="legend-item"><span class="legend-swatch" style="background:var(--danger-soft);border-color:var(--danger-border)"></span>Sai</div>
            <div class="legend-item"><span class="legend-swatch" style="box-shadow:inset 0 0 0 1.5px var(--primary)"></span>Đã thuộc</div>
            <div class="legend-item"><span class="legend-swatch" style="background:var(--warning);border-radius:50%"></span>Cần ôn</div>
          </div>
        </aside>
      </div>
    `;
  }

  function renderLoginView() {
    mainContentEl.innerHTML = `
      <div class="auth-wrapper">
        <div class="auth-card">
          <div class="auth-header">
            <div class="auth-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
            </div>
            <h2>Đăng nhập Quản trị</h2>
            <p>Đăng nhập để xem danh sách thiết bị đã truy cập ứng dụng</p>
          </div>

          ${state.loginError ? `<div class="auth-error">${escapeHtml(state.loginError)}</div>` : ''}

          <form id="admin-login-form">
            <div class="form-group">
              <label class="form-label" for="login-username">Tên đăng nhập</label>
              <input
                type="text"
                id="login-username"
                name="username"
                class="form-input"
                placeholder="Nhập tên đăng nhập"
                autocomplete="username"
                required
              />
            </div>

            <div class="form-group">
              <label class="form-label" for="login-password">Mật khẩu</label>
              <div class="form-input-wrap">
                <input
                  type="${state.showPassword ? 'text' : 'password'}"
                  id="login-password"
                  name="password"
                  class="form-input"
                  placeholder="Nhập mật khẩu"
                  autocomplete="current-password"
                  style="padding-right: 58px;"
                  required
                />
                <button type="button" class="password-toggle-btn" data-action="toggle-password">
                  ${state.showPassword ? 'Ẩn' : 'Hiện'}
                </button>
              </div>
            </div>

            <button type="submit" class="btn btn-primary auth-submit-btn" ${state.loginLoading ? 'disabled' : ''}>
              ${state.loginLoading ? 'Đang kiểm tra...' : 'Đăng nhập'}
            </button>
          </form>

          <div class="auth-footer">
            <button type="button" class="btn btn-outline btn-sm" data-action="go-home">
              ← Quay lại trang ôn luyện
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderDevicesView() {
    if (!state.adminAuth) {
      state.view = 'login';
      renderLoginView();
      return;
    }

    const q = state.devicesSearch.trim().toLowerCase();
    const filtered = state.devicesLogs.filter((item) => {
      if (!q) return true;
      return (
        (item.ip || '').toLowerCase().includes(q) ||
        (item.deviceName || '').toLowerCase().includes(q) ||
        (item.userAgent || '').toLowerCase().includes(q)
      );
    });

    const uniqueIps = new Set(state.devicesLogs.map((l) => l.ip)).size;
    const latestTime = state.devicesLogs[0] ? formatDateTime(state.devicesLogs[0].visitedAt) : 'Chưa có';

    const sourceBadge =
      state.devicesSource === 'vercel-persistent'
        ? `<span class="tag ready">Lưu bền vững (Redis/KV)</span>`
        : state.devicesSource === 'vercel-memory'
        ? `<span class="tag warning">Vercel Memory (tạm thời)</span>`
        : `<span class="tag">Local Browser</span>`;

    const noticeHtml =
      state.devicesSource === 'vercel-memory'
        ? `<div class="devices-notice">
             <strong>Lưu ý lưu trữ trên Vercel:</strong> Hệ thống đang ghi nhận IP &amp; thiết bị trực tiếp trên Serverless Function. Để lịch sử truy cập không bị reset khi Vercel tự ngủ sau thời gian không hoạt động, bạn có thể gắn thêm <strong>Upstash Redis / Vercel KV</strong> miễn phí (<code>KV_REST_API_URL</code> &amp; <code>KV_REST_API_TOKEN</code>) trong Environment Variables của Vercel.
           </div>`
        : '';

    const rowsHtml = state.devicesLoading
      ? `<tr><td colspan="4" style="text-align:center; padding:28px; color:var(--text-light);">Đang tải danh sách thiết bị...</td></tr>`
      : filtered.length === 0
      ? `<tr><td colspan="4" style="text-align:center; padding:28px; color:var(--text-light);">Chưa có dữ liệu thiết bị phù hợp.</td></tr>`
      : filtered
          .map(
            (item, idx) => `
              <tr>
                <td style="width:60px; color:var(--text-light); font-weight:600;">${idx + 1}</td>
                <td><span class="ip-badge">${escapeHtml(item.ip || 'Unknown')}</span></td>
                <td>
                  <div class="device-name-cell">${escapeHtml(item.deviceName || 'Thiết bị không xác định')}</div>
                  ${item.userAgent ? `<span class="device-ua-sub" title="${escapeHtml(item.userAgent)}">${escapeHtml(item.userAgent)}</span>` : ''}
                </td>
                <td class="time-cell">${escapeHtml(formatDateTime(item.visitedAt))}</td>
              </tr>
            `
          )
          .join('');

    mainContentEl.innerHTML = `
      <div class="devices-header-card">
        <div class="devices-toolbar">
          <div class="practice-title">
            <h2>Danh sách thiết bị đã truy cập</h2>
            <p>Tài khoản quản trị: <strong>${escapeHtml(state.adminAuth.username)}</strong> • Theo dõi IP, tên thiết bị và thời gian truy cập</p>
          </div>
          <div class="stat-pills">
            <span class="stat-pill mastered">Tổng lượt: ${state.devicesLogs.length}</span>
            <span class="stat-pill good">Số IP khác nhau: ${uniqueIps}</span>
            ${sourceBadge}
          </div>
        </div>

        <div class="devices-search-row">
          <input
            type="text"
            id="devices-search-input"
            class="form-input devices-search-input"
            placeholder="Tìm theo IP hoặc tên thiết bị..."
            value="${escapeHtml(state.devicesSearch)}"
          />
          <div class="toolbar-controls">
            <span style="font-size:0.8rem; color:var(--text-light);">Gần nhất: ${escapeHtml(latestTime)}</span>
            <button type="button" class="btn btn-outline btn-sm" data-action="refresh-devices">
              ↻ Làm mới
            </button>
            <button type="button" class="btn btn-warning-soft btn-sm" data-action="clear-devices">
              🗑 Xóa lịch sử
            </button>
          </div>
        </div>
      </div>

      ${noticeHtml}

      <div class="devices-table-card">
        <div class="devices-table-scroll">
          <table class="devices-table">
            <thead>
              <tr>
                <th>#</th>
                <th>IP Address</th>
                <th>Tên thiết bị</th>
                <th>Thời gian truy cập</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function render() {
    const isAdminView = state.view === 'login' || state.view === 'devices';
    if (appShellEl) {
      appShellEl.classList.toggle('admin-mode', isAdminView);
    }

    if (!isAdminView) {
      renderSidebar();
    }
    renderTopbarActions();
    renderBreadcrumb();
    if (state.view === 'dashboard') {
      renderDashboard();
    } else if (state.view === 'login') {
      renderLoginView();
    } else if (state.view === 'devices') {
      renderDevicesView();
    } else {
      renderPracticeView();
    }
  }

  // Event delegation
  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;

    const action = target.dataset.action;

    if (action === 'go-home') {
      state.view = 'dashboard';
      exitAdminUrl();
      toggleMobileMenu(false);
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (action === 'logout') {
      state.adminAuth = null;
      state.devicesLogs = [];
      state.devicesFetchedOnce = false;
      saveAdminAuth(null);
      state.view = 'login';
      render();
      return;
    }

    if (action === 'toggle-password') {
      const pwdInput = document.getElementById('login-password');
      const currentVal = pwdInput ? pwdInput.value : '';
      const userInput = document.getElementById('login-username');
      const currentUser = userInput ? userInput.value : '';
      state.showPassword = !state.showPassword;
      renderLoginView();
      const nextUser = document.getElementById('login-username');
      const nextPwd = document.getElementById('login-password');
      if (nextUser) nextUser.value = currentUser;
      if (nextPwd) {
        nextPwd.value = currentVal;
        nextPwd.focus();
      }
      return;
    }

    if (action === 'refresh-devices') {
      fetchDeviceLogs();
      return;
    }

    if (action === 'clear-devices') {
      if (!state.adminAuth) return;
      (async () => {
        if (window.location.protocol.startsWith('http')) {
          try {
            await fetch('/api/visits', {
              method: 'DELETE',
              headers: { Authorization: `Basic ${state.adminAuth.token}` }
            });
          } catch {
            // Ignore network error
          }
        }
        try {
          localStorage.removeItem(LOCAL_LOGS_KEY);
        } catch {
          // Ignore storage error
        }
        state.devicesLogs = [];
        renderDevicesView();
      })();
      return;
    }

    if (action === 'toggle-part') {
      const partNum = Number(target.dataset.part);
      state.openParts[partNum] = !state.openParts[partNum];
      renderSidebar();
      return;
    }

    if (action === 'select-practice' || action === 'start-mode') {
      const partNum = Number(target.dataset.part);
      const practiceId = target.dataset.practice;
      state.view = 'practice';
      state.activePartNumber = partNum;
      state.activePracticeId = practiceId;
      state.openParts[partNum] = true;
      state.filter = 'all';
      state.openExplanations = {};
      state.revealedInMemorize = {};
      if (target.dataset.mode) {
        state.mode = target.dataset.mode;
      }
      toggleMobileMenu(false);
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (action === 'set-mode') {
      state.mode = target.dataset.mode;
      state.filter = 'all';
      renderPracticeView();
      return;
    }

    if (action === 'choose-option') {
      const qid = Number(target.dataset.qid);
      const opt = target.dataset.opt;
      const prog = getPracticeProgress(state.activePracticeId);
      // Khóa câu đã chọn: không cho chọn lại sau khi đã chọn 1 đáp án
      if (prog.answers[qid] || state.mode === 'memorize') return;
      prog.answers[qid] = opt;
      saveProgress();
      renderPracticeView();
      return;
    }

    if (action === 'toggle-explanation') {
      const qid = Number(target.dataset.qid);
      state.openExplanations[qid] = !state.openExplanations[qid];
      renderPracticeView();
      return;
    }

    if (action === 'speak-question') {
      const qid = Number(target.dataset.qid);
      const found = findPartAndPractice(state.activePracticeId);
      if (!found) return;
      const q = found.practice.questions.find((item) => item.id === qid);
      if (q) speakSentence(q);
      return;
    }

    if (action === 'toggle-flag') {
      const qid = Number(target.dataset.qid);
      const prog = getPracticeProgress(state.activePracticeId);
      const idx = prog.flagged.indexOf(qid);
      if (idx >= 0) prog.flagged.splice(idx, 1);
      else prog.flagged.push(qid);
      saveProgress();
      renderPracticeView();
      return;
    }

    if (action === 'toggle-mastered') {
      const qid = Number(target.dataset.qid);
      const prog = getPracticeProgress(state.activePracticeId);
      const idx = prog.mastered.indexOf(qid);
      if (idx >= 0) prog.mastered.splice(idx, 1);
      else prog.mastered.push(qid);
      saveProgress();
      renderPracticeView();
      return;
    }

    if (action === 'toggle-hide-memorize') {
      state.hideAnswersInMemorize = !state.hideAnswersInMemorize;
      state.revealedInMemorize = {};
      renderPracticeView();
      return;
    }

    if (action === 'reveal-memorize') {
      const qid = Number(target.dataset.qid);
      state.revealedInMemorize[qid] = true;
      renderPracticeView();
      return;
    }

    if (action === 'zoom-image') {
      const src = target.dataset.src;
      if (!src) return;
      const overlay = document.createElement('div');
      overlay.className = 'image-lightbox';
      overlay.innerHTML = `<img src="${escapeHtml(src)}" alt="Phóng to hình ảnh" />`;
      overlay.addEventListener('click', () => overlay.remove());
      document.body.appendChild(overlay);
      return;
    }

    if (action === 'retry-wrong') {
      const found = findPartAndPractice(state.activePracticeId);
      if (!found) return;
      const prog = getPracticeProgress(state.activePracticeId);
      found.practice.questions.forEach((q) => {
        if (prog.answers[q.id] && prog.answers[q.id] !== q.correctAnswer) {
          delete prog.answers[q.id];
          delete state.openExplanations[q.id];
        }
      });
      state.filter = 'unanswered';
      saveProgress();
      renderPracticeView();
      return;
    }

    if (action === 'reset-answers') {
      const prog = getPracticeProgress(state.activePracticeId);
      prog.answers = {};
      state.openExplanations = {};
      state.filter = 'all';
      saveProgress();
      renderPracticeView();
      return;
    }

    if (action === 'set-filter') {
      state.filter = target.dataset.filter;
      renderPracticeView();
      return;
    }

    if (action === 'jump-question') {
      const qid = Number(target.dataset.qid);
      const el = document.getElementById(`question-${qid}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        state.filter = 'all';
        renderPracticeView();
        setTimeout(() => {
          const retryEl = document.getElementById(`question-${qid}`);
          if (retryEl) retryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 50);
      }
    }
  });

  document.addEventListener('submit', async (e) => {
    if (!e.target || e.target.id !== 'admin-login-form') return;
    e.preventDefault();
    const form = e.target;
    const username = (form.username.value || '').trim();
    const password = form.password.value || '';

    state.loginLoading = true;
    state.loginError = '';
    renderLoginView();

    let loggedInOk = false;

    if (window.location.protocol.startsWith('http')) {
      try {
        const res = await fetch('/api/visits', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'login', username, password })
        });
        if (res.ok) {
          loggedInOk = true;
        } else if (res.status === 401) {
          state.loginLoading = false;
          state.loginError = 'Tên đăng nhập hoặc mật khẩu không đúng.';
          renderLoginView();
          return;
        }
      } catch {
        // Fallback check bên dưới khi chạy static thuần không có API
      }
    }

    if (!loggedInOk) {
      loggedInOk = username === FALLBACK_ADMIN_USER && password === FALLBACK_ADMIN_PASS;
    }

    state.loginLoading = false;
    if (!loggedInOk) {
      state.loginError = 'Tên đăng nhập hoặc mật khẩu không đúng.';
      renderLoginView();
      return;
    }

    const token = btoa(unescape(encodeURIComponent(`${username}:${password}`)));
    state.adminAuth = { username, token };
    saveAdminAuth(state.adminAuth);
    state.view = 'devices';
    render();
    fetchDeviceLogs();
  });

  document.addEventListener('input', (e) => {
    if (e.target && e.target.id === 'devices-search-input') {
      state.devicesSearch = e.target.value;
      const cursorPos = e.target.selectionStart;
      renderDevicesView();
      const inputEl = document.getElementById('devices-search-input');
      if (inputEl) {
        inputEl.focus();
        inputEl.setSelectionRange(cursorPos, cursorPos);
      }
    }
  });

  // Initial render & ghi nhận thiết bị truy cập
  if (isAdminRoute()) {
    state.view = state.adminAuth ? 'devices' : 'login';
    render();
    if (state.view === 'devices') fetchDeviceLogs();
  } else {
    render();
    recordVisitOncePerSession();
  }
})();
