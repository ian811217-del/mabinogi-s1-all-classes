/* =====================================================================
   《瑪奇 Mobile》v9.0 便利性強化套件 (ux-helper.js)
   完整相容 v8.16 全區域以物易物 (barter-codex.js) 與自訂選做清單：
   1. 頁首即時狀態列（UTC+8 台灣時間：每日 06:00 / 每週一 06:00 / 野外首領 / 今日週幾本）
   2. 全站快搜（Ctrl+K）：同步跨 6 大資料庫（20 職／特化／622 符文／262 配方／64 採集／全 10 區以物易物）
   3. 多角色每日作業矩陣（動態相容自訂選做項目）＋ 銀幣／魔族貢品「滿溢時間預測器」
   4. 字體縮放（100% / 110% / 120%）、個人紀錄 JSON 匯出匯入、回頂部懸浮鈕
   ===================================================================== */
(function () {
  const FONT_KEY = 'mabi_s1_font_scale_v1';
  const MULTI_DAILY_KEY = 'mabi_s1_multi_daily_v1';
  const LEGACY_DAILY_KEY = 'mabi_s1_daily_checklist_v2';
  const TIMERS_KEY = 'mabi_s1_timers_v1';
  const MAIN_CLASS_KEY = 'mabi_s1_main_class_v1';
  const BARRIER_ALERT_KEY = 'mabi_s1_barrier_alert_v1';
  const BH_ANCHOR_KEY = 'mabi_s1_bh_anchor_v1';
  const STATUS_COLLAPSED_KEY = 'mabi_s1_status_collapsed_v1';

  // 免密碼帳號雲端即時同步設定（Google Apps Script Web App → GitHub user-data 分支 users/<帳號>.json）
  // 站長完成 cloud-sync/google-apps-script.gs 部署後，將 https://script.google.com/macros/s/.../exec 貼入下方即可全站生效
  const CLOUD_SYNC_API_URL = 'https://script.google.com/macros/s/AKfycbwA5TLOvY6yQ6YM8EGyzLEfDmE97plzXDXEVulaXByKgJMAo0bIAkaGsxoS-ELxy5i3/exec';
  const CLOUD_ACCOUNT_KEY = 'mabi_s1_cloud_account_v1';
  const CLOUD_META_KEY = 'mabi_s1_cloud_meta_v1';
  const CLOUD_API_OVERRIDE_KEY = 'mabi_s1_cloud_api_v1';
  const CLOUD_EXCLUDED_KEYS = {
    mabi_s1_cloud_account_v1: true,
    mabi_s1_cloud_meta_v1: true,
    mabi_s1_cloud_api_v1: true
  };

  // 深淵黑色坑洞基準時間（星月酒館實測：2026/12/16 14:34 UTC+8，週期 36 小時 15 分，開放 15 分鐘）
  const DEFAULT_BH_ANCHOR_UTC = Date.UTC(2026, 11, 16, 14 - 8, 34, 0);
  const BH_CYCLE_MS = (36 * 60 + 15) * 60000;
  const BH_OPEN_MS = 15 * 60000;

  const BOSS_HOURS = [12, 18, 20, 22];
  const WEEKDAY_DUNGEON = [
    { day: '週日', label: '自選週幾地下城' },
    { day: '週一', label: '金幣地下城' },
    { day: '週二', label: '寶石地下城' },
    { day: '週三', label: '催化劑地下城' },
    { day: '週四', label: '金幣地下城' },
    { day: '週五', label: '寶石地下城' },
    { day: '週六', label: '催化劑地下城' }
  ];

  const REGION_NAMES = {
    tir: '堤爾克那', dugald: '杜加德走廊', dunbarton: '杜巴頓', colhen: '庫漢',
    lairt: '萊爾特丘陵', bangor: '班克爾', frost: '冰霜峽谷',
    samil: '山米爾臨時營地', emain: '艾明馬夏', cat: '地下城・貓商人'
  };

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getTaipeiParts(ms) {
    const shifted = new Date(ms + 8 * 3600000);
    return {
      y: shifted.getUTCFullYear(),
      m: shifted.getUTCMonth() + 1,
      d: shifted.getUTCDate(),
      dow: shifted.getUTCDay(),
      hh: shifted.getUTCHours(),
      mm: shifted.getUTCMinutes(),
      ss: shifted.getUTCSeconds()
    };
  }

  // 以台灣時間 06:00 為界線的遊戲日鍵值
  function getGameDayKey(ms) {
    const shifted = new Date(ms + (8 - 6) * 3600000);
    return shifted.getUTCFullYear() + '-' +
      String(shifted.getUTCMonth() + 1).padStart(2, '0') + '-' +
      String(shifted.getUTCDate()).padStart(2, '0');
  }

  function formatDuration(ms) {
    const totalMin = Math.max(0, Math.ceil(ms / 60000));
    const days = Math.floor(totalMin / 1440);
    const hrs = Math.floor((totalMin % 1440) / 60);
    const mins = totalMin % 60;
    if (days > 0) return days + ' 天 ' + hrs + ' 時';
    if (hrs > 0) return hrs + ' 時 ' + String(mins).padStart(2, '0') + ' 分';
    return mins + ' 分鐘';
  }

  function formatTaipeiClock(targetMs, nowMs) {
    const nowP = getTaipeiParts(nowMs);
    const tP = getTaipeiParts(targetMs);
    const pad = n => String(n).padStart(2, '0');
    const hm = pad(tP.hh) + ':' + pad(tP.mm);
    const dayDiff = Math.floor((Date.UTC(tP.y, tP.m - 1, tP.d) - Date.UTC(nowP.y, nowP.m - 1, nowP.d)) / 86400000);
    if (dayDiff <= 0) return '今天 ' + hm;
    if (dayDiff === 1) return '明天 ' + hm;
    if (dayDiff === 2) return '後天 ' + hm;
    return tP.m + '/' + tP.d + ' ' + hm;
  }

  // =====================================================================
  // 1. 頁首即時重置倒數、深淵黑洞預估時程、召喚結界整點提醒與週幾本（UTC+8）
  // =====================================================================
  function playUiChime() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const now = ctx.currentTime;
      [587.33, 880].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, now + i * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.14, now + i * 0.16 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.16 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.16);
        osc.stop(now + i * 0.16 + 0.38);
      });
    } catch (e) {}
  }

  function getBhAnchorMs() {
    try {
      const saved = Number(localStorage.getItem(BH_ANCHOR_KEY));
      if (Number.isFinite(saved) && saved > Date.UTC(2025, 0, 1)) return saved;
    } catch (e) {}
    return DEFAULT_BH_ANCHOR_UTC;
  }

  function computeBhSchedule(nowMs, count) {
    const anchor = getBhAnchorMs();
    // 找出第一個尚未結束（start + 15min > now）的場次
    let k = Math.floor((nowMs - BH_OPEN_MS - anchor) / BH_CYCLE_MS);
    while (anchor + k * BH_CYCLE_MS + BH_OPEN_MS <= nowMs) k++;
    const list = [];
    for (let i = 0; i < (count || 6); i++) {
      const start = anchor + (k + i) * BH_CYCLE_MS;
      const end = start + BH_OPEN_MS;
      const isOpen = nowMs >= start && nowMs < end;
      list.push({ start, end, isOpen });
    }
    return list;
  }

  function formatFullTaipei(ms) {
    const p = getTaipeiParts(ms);
    const pad = n => String(n).padStart(2, '0');
    const wdays = ['日', '一', '二', '三', '四', '五', '六'];
    return p.y + '/' + pad(p.m) + '/' + pad(p.d) + '（週' + wdays[p.dow] + '）' + pad(p.hh) + ':' + pad(p.mm);
  }

  function initLiveStatusBar() {
    const bar = document.getElementById('liveStatusBar');
    if (!bar) return;

    const bhModal = document.getElementById('uxBlackHoleModal');
    const bhBody = document.getElementById('uxBlackHoleBody');
    const bhClose = document.getElementById('uxBlackHoleClose');

    let barrierAlertOn = false;
    let lastNotifiedHourKey = '';
    try {
      barrierAlertOn = localStorage.getItem(BARRIER_ALERT_KEY) === '1';
    } catch (e) {}

    // 頁首狀態列精簡收合狀態（手機版預設精簡單行摘要，桌面預設展開；使用者點選後記憶）
    let statusCollapsed = window.innerWidth <= 640;
    try {
      const savedCol = localStorage.getItem(STATUS_COLLAPSED_KEY);
      if (savedCol === '1') statusCollapsed = true;
      else if (savedCol === '0') statusCollapsed = false;
    } catch (e) {}

    function closeBhModal() { if (bhModal) bhModal.classList.remove('open'); }
    if (bhClose) bhClose.addEventListener('click', closeBhModal);
    if (bhModal) bhModal.addEventListener('click', e => { if (e.target === bhModal) closeBhModal(); });

    function renderBhModal() {
      if (!bhBody) return;
      const now = Date.now();
      const sched = computeBhSchedule(now, 6);
      const anchor = getBhAnchorMs();
      const isCustom = anchor !== DEFAULT_BH_ANCHOR_UTC;
      const ap = getTaipeiParts(anchor);
      const pad = n => String(n).padStart(2, '0');
      const anchorLocalVal = ap.y + '-' + pad(ap.m) + '-' + pad(ap.d) + 'T' + pad(ap.hh) + ':' + pad(ap.mm);

      bhBody.innerHTML =
        '<div style="font-size:0.81rem;color:var(--text-sub);line-height:1.55;margin-bottom:10px;">' +
          '「通往深淵的黑色坑洞」約每 <strong>36 小時 15 分</strong> 開啟一次，每次開放 <strong>15 分鐘</strong>（顯示為 UTC+8 台灣時間）。' +
        '</div>' +
        '<div class="table-wrap">' +
          '<table>' +
            '<thead><tr><th>場次</th><th>預估開啟時間</th><th>預估關閉</th><th>狀態</th></tr></thead>' +
            '<tbody>' +
              sched.map((it, idx) =>
                '<tr' + (idx === 0 ? ' class="eg-row-hl"' : '') + '>' +
                  '<td><strong>#' + (idx + 1) + '</strong></td>' +
                  '<td><strong>' + formatFullTaipei(it.start) + '</strong></td>' +
                  '<td>' + formatTaipeiClock(it.end, now) + '</td>' +
                  '<td>' + (it.isOpen
                    ? '<span class="ver-badge s1">🔥 開啟中</span>'
                    : (idx === 0 ? '<span class="hl-gold" style="font-weight:800;">剩 ' + formatDuration(it.start - now) + '</span>' : '預估')) +
                  '</td>' +
                '</tr>'
              ).join('') +
            '</tbody>' +
          '</table>' +
        '</div>' +
        '<div class="callout warn" style="margin-top:10px;margin-bottom:10px;padding:8px 11px;font-size:0.78rem;">' +
          '⚠️ 此為依星月酒館社群回報基準推算之預估時程；若每週伺服器維護導致週期偏移，可於下方輸入最新一場實際開啟時間立即校準。' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:0.78rem;">' +
          '<label style="color:var(--text-muted);font-weight:700;">維修偏移校準（UTC+8）：</label>' +
          '<input type="datetime-local" id="uxBhAnchorInp" class="search-box" style="margin-bottom:0;width:auto;min-height:34px;padding:4px 8px;font-size:0.82rem;" value="' + anchorLocalVal + '" />' +
          '<button type="button" class="mini-pill-btn active" id="uxBhSaveAnchorBtn">套用校準</button>' +
          (isCustom ? '<button type="button" class="mini-pill-btn" id="uxBhResetAnchorBtn">恢復預設基準</button>' : '') +
        '</div>';

      const saveBtn = document.getElementById('uxBhSaveAnchorBtn');
      if (saveBtn) {
        saveBtn.addEventListener('click', () => {
          const inp = document.getElementById('uxBhAnchorInp');
          if (!inp || !inp.value) return;
          const m = inp.value.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/);
          if (!m) return;
          const utcMs = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]) - 8, Number(m[5]), 0);
          try { localStorage.setItem(BH_ANCHOR_KEY, String(utcMs)); } catch (e) {}
          renderBhModal();
          update();
        });
      }
      const rstBtn = document.getElementById('uxBhResetAnchorBtn');
      if (rstBtn) {
        rstBtn.addEventListener('click', () => {
          try { localStorage.removeItem(BH_ANCHOR_KEY); } catch (e) {}
          renderBhModal();
          update();
        });
      }
    }

    function openBhModal() {
      if (!bhModal) return;
      bhModal.classList.add('open');
      renderBhModal();
    }

    function checkBarrierNotify(nowMs) {
      if (!barrierAlertOn) return;
      const tp = getTaipeiParts(nowMs);
      // 每小時 :58 或 :00 提醒（同小時僅觸發一次）
      if (tp.mm === 58 || tp.mm === 59 || tp.mm === 0) {
        const nextHr = tp.mm === 0 ? tp.hh : (tp.hh + 1) % 24;
        const hKey = tp.y + '-' + tp.m + '-' + tp.d + '-' + nextHr;
        if (lastNotifiedHourKey !== hKey) {
          lastNotifiedHourKey = hKey;
          playUiChime();
          try {
            if ('Notification' in window && Notification.permission === 'granted') {
              new Notification('🔔 瑪奇 Mobile 召喚結界即將開啟', {
                body: '台灣時間 ' + String(nextHr).padStart(2, '0') + ':00 整點召喚結界，記得回遊戲入場！'
              });
            }
          } catch (e) {}
        }
      }
    }

    function update() {
      const now = Date.now();
      const tp = getTaipeiParts(now);

      let nextDailyUtc = Date.UTC(tp.y, tp.m - 1, tp.d, 6 - 8, 0, 0);
      if (nextDailyUtc <= now) nextDailyUtc += 86400000;
      const dailyRem = nextDailyUtc - now;

      const daysUntilMon = (1 - tp.dow + 7) % 7;
      let nextWeeklyUtc = Date.UTC(tp.y, tp.m - 1, tp.d + daysUntilMon, 6 - 8, 0, 0);
      if (nextWeeklyUtc <= now) nextWeeklyUtc += 7 * 86400000;
      const weeklyRem = nextWeeklyUtc - now;

      let nextBossUtc = null;
      let nextBossHour = BOSS_HOURS[0];
      for (let i = 0; i < BOSS_HOURS.length; i++) {
        const cand = Date.UTC(tp.y, tp.m - 1, tp.d, BOSS_HOURS[i] - 8, 0, 0);
        if (cand > now) {
          nextBossUtc = cand;
          nextBossHour = BOSS_HOURS[i];
          break;
        }
      }
      if (!nextBossUtc) {
        nextBossUtc = Date.UTC(tp.y, tp.m - 1, tp.d + 1, BOSS_HOURS[0] - 8, 0, 0);
        nextBossHour = BOSS_HOURS[0];
      }
      const bossRem = nextBossUtc - now;
      const bossSoon = bossRem <= 15 * 60000;

      // 深淵黑色坑洞
      const bhFirst = computeBhSchedule(now, 1)[0];
      const bhRem = bhFirst.isOpen ? (bhFirst.end - now) : (bhFirst.start - now);
      const bhSoon = bhFirst.isOpen || bhRem <= 30 * 60000;

      // 召喚結界整點倒數
      const nextHourUtc = Date.UTC(tp.y, tp.m - 1, tp.d, tp.hh - 8 + 1, 0, 0);
      const barrierRemMin = Math.max(1, Math.ceil((nextHourUtc - now) / 60000));
      checkBarrierNotify(now);

      const gameDayParts = getTaipeiParts(now - 6 * 3600000);
      const wdInfo = WEEKDAY_DUNGEON[gameDayParts.dow] || WEEKDAY_DUNGEON[0];

      bar.classList.toggle('is-collapsed', statusCollapsed);
      const summaryLineHtml =
        '<button type="button" class="ux-status-summary-btn" id="uxStatusToggleBtn" aria-expanded="' + (!statusCollapsed) + '" title="點擊展開或收合完整 6 項即時狀態列">' +
          '<span class="ux-status-sum-txt">' +
            '🌅 每日剩 <strong>' + formatDuration(dailyRem) + '</strong>' +
            ' · 👹 王 ' + String(nextBossHour).padStart(2, '0') + ':00（' + formatDuration(bossRem) + '）' +
            ' · 🕳️ 黑洞' + (bhFirst.isOpen ? '開啟中' : ' ' + formatDuration(bhRem)) +
          '</span>' +
          '<span class="ux-status-sum-act">' + (statusCollapsed ? '▾ 展開 6 項' : '▴ 收合') + '</span>' +
        '</button>';

      const chipsGridHtml =
        '<div class="ux-status-chips-wrap">' +
          '<span class="ux-stat-chip" title="台灣時間每日 06:00 重置">' +
            '<span class="ux-stat-lbl">🌅 每日重置</span>' +
            '<strong class="ux-stat-val">' + formatDuration(dailyRem) + '</strong>' +
          '</span>' +
          '<span class="ux-stat-chip" title="台灣時間每週一 06:00 重置">' +
            '<span class="ux-stat-lbl">📆 每週重置</span>' +
            '<strong class="ux-stat-val">' + formatDuration(weeklyRem) + '</strong>' +
          '</span>' +
          '<span class="ux-stat-chip' + (bossSoon ? ' warn' : '') + '" title="每日 12:00 / 18:00 / 20:00 / 22:00 出現">' +
            '<span class="ux-stat-lbl">👹 野外王 ' + String(nextBossHour).padStart(2, '0') + ':00</span>' +
            '<strong class="ux-stat-val">' + (bossSoon ? '即將 ' : '剩 ') + formatDuration(bossRem) + '</strong>' +
          '</span>' +
          '<button type="button" class="ux-stat-chip action' + (bhSoon ? ' warn' : '') + '" id="uxBlackHoleBtn" title="點擊查看深淵黑色坑洞近期 6 場預估時程（36h15m 週期）">' +
            '<span class="ux-stat-lbl">🕳️ 深淵黑洞</span>' +
            '<strong class="ux-stat-val">' + (bhFirst.isOpen ? '開啟中 ' + formatDuration(bhRem) : formatDuration(bhRem)) + '</strong>' +
          '</button>' +
          '<button type="button" class="ux-stat-chip action' + (barrierAlertOn ? ' active-bell' : '') + '" id="uxBarrierAlertBtn" title="開啟後將於每整點召喚結界前 2 分鐘響鈴／通知">' +
            '<span class="ux-stat-lbl">' + (barrierAlertOn ? '🔔 結界提醒開' : '🔕 整點結界') + '</span>' +
            '<strong class="ux-stat-val">剩 ' + barrierRemMin + ' 分</strong>' +
          '</button>' +
          '<button type="button" class="ux-stat-chip action" id="uxTodayDungeonBtn" title="前往每日必做與週幾地下城對照表">' +
            '<span class="ux-stat-lbl">📅 ' + wdInfo.day + '</span>' +
            '<strong class="ux-stat-val">' + wdInfo.label + '</strong>' +
          '</button>' +
          '<button type="button" class="ux-stat-chip action ux-stat-collapse-inline" id="uxStatusCollapseInlineBtn" title="收合狀態列為單行精簡模式">▴ 收合</button>' +
        '</div>';

      bar.innerHTML = summaryLineHtml + chipsGridHtml;

      const toggleStatus = () => {
        statusCollapsed = !statusCollapsed;
        try { localStorage.setItem(STATUS_COLLAPSED_KEY, statusCollapsed ? '1' : '0'); } catch (e) {}
        update();
      };
      const sumToggleBtn = document.getElementById('uxStatusToggleBtn');
      if (sumToggleBtn) sumToggleBtn.addEventListener('click', toggleStatus);
      const inlineColBtn = document.getElementById('uxStatusCollapseInlineBtn');
      if (inlineColBtn) inlineColBtn.addEventListener('click', toggleStatus);

      const bhBtn = document.getElementById('uxBlackHoleBtn');
      if (bhBtn) bhBtn.addEventListener('click', openBhModal);

      const baBtn = document.getElementById('uxBarrierAlertBtn');
      if (baBtn) {
        baBtn.addEventListener('click', () => {
          barrierAlertOn = !barrierAlertOn;
          try { localStorage.setItem(BARRIER_ALERT_KEY, barrierAlertOn ? '1' : '0'); } catch (e) {}
          if (barrierAlertOn) {
            playUiChime();
            if ('Notification' in window && Notification.permission === 'default') {
              try { Notification.requestPermission(); } catch (e) {}
            }
          }
          update();
        });
      }

      const btn = document.getElementById('uxTodayDungeonBtn');
      if (btn) {
        btn.addEventListener('click', () => {
          if (typeof window.MABI_SWITCH_SECTION === 'function') window.MABI_SWITCH_SECTION('daily');
        });
      }
    }

    update();
    setInterval(update, 30000);
  }

  // =====================================================================
  // 1B. 全站「⭐ 我的本尊職業」全域釘選與跨模組同步
  // =====================================================================
  function initMainClassPin() {
    const classes = Array.isArray(window.MABI_CLASSES) ? window.MABI_CLASSES : [];
    const deskSel = document.getElementById('uxMainClassSelect');
    const mobSel = document.getElementById('uxMobMainClassSelect');
    if (!classes.length || (!deskSel && !mobSel)) return;

    const optsHtml = '<option value="">⭐ 本尊：未設定</option>' +
      classes.map(c => '<option value="' + esc(c.id) + '">⭐ ' + esc(c.name) + '</option>').join('');
    if (deskSel) deskSel.innerHTML = optsHtml;
    if (mobSel) mobSel.innerHTML = optsHtml;

    let currentId = '';
    try {
      const saved = localStorage.getItem(MAIN_CLASS_KEY) || '';
      if (classes.some(c => c.id === saved)) currentId = saved;
    } catch (e) {}

    function setMainClass(cid, persist) {
      const valid = classes.some(c => c.id === cid) ? cid : '';
      currentId = valid;
      if (deskSel) deskSel.value = valid;
      if (mobSel) mobSel.value = valid;
      if (persist) {
        try {
          if (valid) localStorage.setItem(MAIN_CLASS_KEY, valid);
          else localStorage.removeItem(MAIN_CLASS_KEY);
        } catch (e) {}
      }
      window.dispatchEvent(new CustomEvent('mabi:mainclass-change', { detail: { classId: valid } }));
    }

    window.MABI_GET_MAIN_CLASS = () => currentId;
    window.MABI_SET_MAIN_CLASS = cid => setMainClass(cid, true);

    if (deskSel) deskSel.addEventListener('change', () => setMainClass(deskSel.value, true));
    if (mobSel) mobSel.addEventListener('change', () => setMainClass(mobSel.value, true));

    setMainClass(currentId, false);
  }

  // =====================================================================
  // 2. 字體大小縮放（100% / 110% / 120%）
  // =====================================================================
  function initFontScaler() {
    const btn = document.getElementById('uxFontScaleBtn');
    const scales = [100, 110, 120];
    let cur = 100;
    try {
      const saved = Number(localStorage.getItem(FONT_KEY));
      if (scales.includes(saved)) cur = saved;
    } catch (e) {}

    function apply(val, persist) {
      cur = val;
      document.documentElement.style.fontSize = val === 100 ? '' : (16 * val / 100) + 'px';
      if (btn) btn.textContent = '🔤 ' + val + '%';
      document.querySelectorAll('[data-ux-set-font]').forEach(b => {
        b.classList.toggle('active', Number(b.getAttribute('data-ux-set-font')) === val);
      });
      if (persist) {
        try { localStorage.setItem(FONT_KEY, String(val)); } catch (e) {}
      }
    }

    apply(cur, false);
    if (btn) {
      btn.addEventListener('click', () => {
        const next = scales[(scales.indexOf(cur) + 1) % scales.length];
        apply(next, true);
      });
    }
    document.querySelectorAll('[data-ux-set-font]').forEach(b => {
      b.addEventListener('click', () => apply(Number(b.getAttribute('data-ux-set-font')) || 100, true));
    });
  }

  // =====================================================================
  // 3. 免密碼簡易帳號註冊／登入 ＆ GitHub 雲端即時 JSON 同步（取代舊 JSON 備份）
  // =====================================================================
  function initCloudAccountSync() {
    const openBtn = document.getElementById('uxAccountBtn');
    const modal = document.getElementById('uxAccountModal');
    const bodyEl = document.getElementById('uxAccountBody');
    const closeBtn = document.getElementById('uxAccountClose');
    if (!openBtn || !modal || !bodyEl) return;

    const origSetItem = Storage.prototype.setItem;
    const origRemoveItem = Storage.prototype.removeItem;

    function rawGet(k) {
      try { return localStorage.getItem(k) || ''; } catch (e) { return ''; }
    }
    function rawSet(k, v) {
      try { origSetItem.call(localStorage, k, String(v)); } catch (e) {}
    }
    function rawRemove(k) {
      try { origRemoveItem.call(localStorage, k); } catch (e) {}
    }

    function getApiUrl() {
      const preset = String(CLOUD_SYNC_API_URL || '').trim();
      if (preset) return preset;
      return rawGet(CLOUD_API_OVERRIDE_KEY).trim();
    }

    function getMeta() {
      try { return JSON.parse(rawGet(CLOUD_META_KEY) || '{}') || {}; } catch (e) { return {}; }
    }
    function saveMeta(patch) {
      const next = Object.assign({}, getMeta(), patch);
      rawSet(CLOUD_META_KEY, JSON.stringify(next));
      return next;
    }

    function sanitizeAccountInput(raw) {
      const s = String(raw || '').trim();
      if (!s) return { ok: false, error: '請輸入帳號名稱（2～24 字，免密碼）。' };
      const normalized = s.replace(/[A-Z]/g, ch => ch.toLowerCase());
      if (normalized.length < 2 || normalized.length > 24) {
        return { ok: false, error: '帳號名稱長度需為 2～24 個字元。' };
      }
      if (!/^[a-z0-9_\-\u4e00-\u9fff]+$/.test(normalized)) {
        return { ok: false, error: '帳號僅支援中文、英文、數字、底線(_)與減號(-)。' };
      }
      return { ok: true, account: normalized };
    }

    function collectSyncPayload() {
      const data = {};
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.startsWith('mabi_s1_') && !CLOUD_EXCLUDED_KEYS[k]) {
            const v = localStorage.getItem(k);
            if (typeof v === 'string') data[k] = v;
          }
        }
      } catch (e) {}
      return data;
    }

    function formatLocalTime(iso) {
      if (!iso) return '尚未同步';
      const d = new Date(iso);
      if (isNaN(d.getTime())) return '尚未同步';
      try {
        return d.toLocaleString('zh-TW', {
          timeZone: 'Asia/Taipei',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        });
      } catch (e) {
        return d.toISOString().slice(5, 19).replace('T', ' ');
      }
    }

    let currentAccount = rawGet(CLOUD_ACCOUNT_KEY).trim();
    let tabMode = 'login'; // 'login' | 'register'
    let syncState = 'idle'; // 'idle' | 'syncing' | 'ok' | 'err'
    let modalMsg = '';
    let modalMsgType = 'info';
    let isBusy = false;
    let isApplyingCloud = false;
    let dirtyTimer = null;
    let hasPendingDirty = false;

    function applyCloudData(dataObj) {
      isApplyingCloud = true;
      try {
        const toRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.startsWith('mabi_s1_') && !CLOUD_EXCLUDED_KEYS[k]) {
            toRemove.push(k);
          }
        }
        toRemove.forEach(k => rawRemove(k));
        let restored = 0;
        if (dataObj && typeof dataObj === 'object') {
          Object.entries(dataObj).forEach(([k, v]) => {
            if (k.startsWith('mabi_s1_') && !CLOUD_EXCLUDED_KEYS[k] && typeof v === 'string') {
              rawSet(k, v);
              restored++;
            }
          });
        }
        return restored;
      } finally {
        isApplyingCloud = false;
      }
    }

    async function callCloudApi(payload, keepalive) {
      const apiUrl = getApiUrl();
      if (!apiUrl) {
        return { ok: false, code: 'NO_API', error: '尚未設定雲端同步服務網址（Google Apps Script 部署網址）。' };
      }
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
        keepalive: !!keepalive
      });
      if (!res.ok) {
        return { ok: false, error: '雲端連線失敗（HTTP ' + res.status + '）' };
      }
      const text = await res.text();
      try {
        return JSON.parse(text);
      } catch (e) {
        return { ok: false, error: '雲端回傳格式異常，請確認 Google Apps Script 已部署為「所有人可存取」。' };
      }
    }

    function updateHeaderButton() {
      const mobBtn = document.getElementById('uxMobOpenAccountBtn');
      if (!currentAccount) {
        openBtn.className = 'ux-tool-btn account-cta';
        openBtn.textContent = '👤 帳號登入';
        openBtn.title = '免密碼註冊／登入帳號，跨裝置即時同步個人資料庫';
        if (mobBtn) mobBtn.textContent = '👤 帳號註冊／登入（雲端即時同步）';
        return;
      }
      const shortName = currentAccount.length > 10 ? (currentAccount.slice(0, 9) + '…') : currentAccount;
      if (syncState === 'syncing') {
        openBtn.className = 'ux-tool-btn account-logged syncing';
        openBtn.textContent = '☁️ 同步中…';
        openBtn.title = '帳號：' + currentAccount + '｜正在同步至 GitHub 雲端…';
      } else if (syncState === 'err') {
        openBtn.className = 'ux-tool-btn account-logged err';
        openBtn.textContent = '⚠️ ' + shortName;
        openBtn.title = '帳號：' + currentAccount + '｜上次雲端同步失敗，點擊重試';
      } else {
        openBtn.className = 'ux-tool-btn account-logged';
        openBtn.textContent = '☁️ ' + shortName;
        openBtn.title = '已登入帳號：' + currentAccount + '｜上次同步：' + formatLocalTime(getMeta().lastSyncedAt);
      }
      if (mobBtn) mobBtn.textContent = '☁️ 已登入：' + currentAccount + '（管理雲端同步）';
    }

    async function pushToCloud(reason) {
      if (!currentAccount) return false;
      if (!getApiUrl()) {
        syncState = 'err';
        updateHeaderButton();
        return false;
      }
      if (dirtyTimer) { clearTimeout(dirtyTimer); dirtyTimer = null; }
      hasPendingDirty = false;
      syncState = 'syncing';
      updateHeaderButton();
      if (modal.classList.contains('open')) renderModal();
      try {
        const data = collectSyncPayload();
        const out = await callCloudApi({
          action: 'save',
          account: currentAccount,
          version: 'v11.0',
          data: data
        }, reason === 'unload');
        if (out && out.ok) {
          syncState = 'ok';
          saveMeta({
            lastSyncedAt: out.updatedAt || new Date().toISOString(),
            lastCount: typeof out.count === 'number' ? out.count : Object.keys(data).length
          });
          if (reason === 'manual') {
            modalMsg = '✓ 已將 ' + Object.keys(data).length + ' 項個人資料同步至 GitHub（user-data／users/' + currentAccount + '.json）！';
            modalMsgType = 'ok';
          }
          updateHeaderButton();
          if (modal.classList.contains('open')) renderModal();
          return true;
        }
        syncState = 'err';
        if (reason === 'manual') {
          modalMsg = (out && out.error) ? out.error : '雲端同步失敗，請稍後再試。';
          modalMsgType = 'err';
        }
        updateHeaderButton();
        if (modal.classList.contains('open')) renderModal();
        return false;
      } catch (err) {
        syncState = 'err';
        if (reason === 'manual') {
          modalMsg = '網路連線失敗：' + (err && err.message ? err.message : String(err));
          modalMsgType = 'err';
        }
        updateHeaderButton();
        if (modal.classList.contains('open')) renderModal();
        return false;
      }
    }

    function scheduleAutoSync() {
      if (!currentAccount || isApplyingCloud || !getApiUrl()) return;
      hasPendingDirty = true;
      syncState = 'syncing';
      updateHeaderButton();
      if (dirtyTimer) clearTimeout(dirtyTimer);
      dirtyTimer = setTimeout(() => {
        dirtyTimer = null;
        pushToCloud('auto');
      }, 2000);
    }

    // 攔截本站任何模組對 localStorage(mabi_s1_*) 的異動，自動於背景即時同步至 GitHub
    if (!window.__MABI_STORAGE_HOOKED) {
      window.__MABI_STORAGE_HOOKED = true;
      Storage.prototype.setItem = function (k, v) {
        origSetItem.call(this, k, v);
        if (this === window.localStorage && typeof k === 'string' && k.startsWith('mabi_s1_') && !CLOUD_EXCLUDED_KEYS[k]) {
          scheduleAutoSync();
        }
      };
      Storage.prototype.removeItem = function (k) {
        origRemoveItem.call(this, k);
        if (this === window.localStorage && typeof k === 'string' && k.startsWith('mabi_s1_') && !CLOUD_EXCLUDED_KEYS[k]) {
          scheduleAutoSync();
        }
      };
    }

    function flushOnExit() {
      if (!currentAccount || !hasPendingDirty || !getApiUrl()) return;
      if (dirtyTimer) { clearTimeout(dirtyTimer); dirtyTimer = null; }
      hasPendingDirty = false;
      try {
        fetch(getApiUrl(), {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'save',
            account: currentAccount,
            version: 'v11.0',
            data: collectSyncPayload()
          }),
          keepalive: true
        }).catch(() => {});
      } catch (e) {}
    }
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') flushOnExit();
    });
    window.addEventListener('pagehide', flushOnExit);

    async function handleAuthSubmit(mode, rawAccount) {
      const chk = sanitizeAccountInput(rawAccount);
      if (!chk.ok) {
        modalMsg = chk.error;
        modalMsgType = 'err';
        renderModal();
        return;
      }
      if (!getApiUrl()) {
        modalMsg = '尚未接通雲端同步網址，請先展開下方「站長設定雲端網址」填入 Google Apps Script 部署網址。';
        modalMsgType = 'err';
        renderModal();
        return;
      }
      isBusy = true;
      modalMsg = mode === 'register' ? '正在於 GitHub 建立專屬帳號資料庫…' : '正在讀取雲端個人資料庫…';
      modalMsgType = 'info';
      renderModal();

      try {
        if (mode === 'register') {
          const localData = collectSyncPayload();
          const out = await callCloudApi({
            action: 'register',
            account: chk.account,
            version: 'v11.0',
            data: localData
          });
          isBusy = false;
          if (!out || !out.ok) {
            modalMsg = (out && out.error) ? out.error : '註冊失敗，請稍後再試。';
            modalMsgType = 'err';
            renderModal();
            return;
          }
          currentAccount = out.account || chk.account;
          rawSet(CLOUD_ACCOUNT_KEY, currentAccount);
          saveMeta({
            lastSyncedAt: out.updatedAt || new Date().toISOString(),
            lastCount: typeof out.count === 'number' ? out.count : Object.keys(localData).length
          });
          syncState = 'ok';
          modalMsg = '✓ 註冊成功！已建立「' + currentAccount + '」並即時同步 ' + Object.keys(localData).length + ' 項個人資料，之後任何改動皆會自動存檔。';
          modalMsgType = 'ok';
          updateHeaderButton();
          renderModal();
          return;
        }

        // Login mode
        const out = await callCloudApi({ action: 'login', account: chk.account });
        isBusy = false;
        if (!out || !out.ok) {
          modalMsg = (out && out.error) ? out.error : '登入失敗，請稍後再試。';
          modalMsgType = 'err';
          renderModal();
          return;
        }
        currentAccount = out.account || chk.account;
        rawSet(CLOUD_ACCOUNT_KEY, currentAccount);
        const restored = applyCloudData(out.data || {});
        saveMeta({
          lastSyncedAt: out.updatedAt || new Date().toISOString(),
          lastCount: restored
        });
        syncState = 'ok';
        modalMsg = '✓ 登入「' + currentAccount + '」成功！已套用雲端 ' + restored + ' 項個人資料，正在更新畫面…';
        modalMsgType = 'ok';
        updateHeaderButton();
        renderModal();
        setTimeout(() => window.location.reload(), 550);
      } catch (err) {
        isBusy = false;
        modalMsg = '連線失敗：' + (err && err.message ? err.message : String(err));
        modalMsgType = 'err';
        renderModal();
      }
    }

    async function handlePullLatest() {
      if (!currentAccount) return;
      isBusy = true;
      modalMsg = '正在從 GitHub 重新拉取最新資料…';
      modalMsgType = 'info';
      renderModal();
      try {
        const out = await callCloudApi({ action: 'login', account: currentAccount });
        isBusy = false;
        if (!out || !out.ok) {
          modalMsg = (out && out.error) ? out.error : '拉取失敗，請稍後再試。';
          modalMsgType = 'err';
          renderModal();
          return;
        }
        const restored = applyCloudData(out.data || {});
        saveMeta({
          lastSyncedAt: out.updatedAt || new Date().toISOString(),
          lastCount: restored
        });
        syncState = 'ok';
        modalMsg = '✓ 已重新載入雲端 ' + restored + ' 項最新資料，正在刷新頁面…';
        modalMsgType = 'ok';
        updateHeaderButton();
        renderModal();
        setTimeout(() => window.location.reload(), 500);
      } catch (err) {
        isBusy = false;
        modalMsg = '拉取失敗：' + (err && err.message ? err.message : String(err));
        modalMsgType = 'err';
        renderModal();
      }
    }

    function renderModal() {
      const apiUrl = getApiUrl();
      const meta = getMeta();
      const localCount = Object.keys(collectSyncPayload()).length;

      let html = '';
      if (!currentAccount) {
        html +=
          '<div class="ux-acc-tabs" role="tablist">' +
            '<button type="button" class="ux-acc-tab' + (tabMode === 'login' ? ' active' : '') + '" data-acc-tab="login">🔑 登入帳號</button>' +
            '<button type="button" class="ux-acc-tab' + (tabMode === 'register' ? ' active' : '') + '" data-acc-tab="register">✨ 註冊新帳號</button>' +
          '</div>' +
          '<p style="font-size:0.82rem;color:var(--text-sub);line-height:1.58;margin-bottom:10px;">' +
            (tabMode === 'login'
              ? '輸入已註冊的帳號名稱（<strong>無需密碼</strong>），立即從雲端載入你的每日清單、本尊職業、符文配裝、技能特化、以物易物與常用配方。'
              : '輸入一個專屬帳號名稱（<strong>無需密碼</strong>），立即在 GitHub 建立你的個人 JSON 雲端資料庫並同步目前進度。') +
          '</p>' +
          '<form id="uxAccountForm" style="display:flex;flex-direction:column;gap:9px;">' +
            '<input type="text" id="uxAccountInput" class="search-box" style="margin-bottom:0;font-size:16px;" maxlength="24" autocomplete="username" placeholder="輸入帳號名稱（2～24 字，支援中英文／數字，例：ian811217）" aria-label="帳號名稱" ' + (isBusy ? 'disabled' : '') + ' />' +
            '<button type="submit" class="sp-run-btn ' + (tabMode === 'login' ? 'cyan' : 'emerald') + '" style="width:100%;min-height:40px;font-size:0.88rem;" ' + (isBusy ? 'disabled' : '') + '>' +
              (isBusy
                ? '⏳ 連線處理中…'
                : (tabMode === 'login' ? '🔑 登入並載入雲端資料庫' : '✨ 註冊帳號並開啟即時同步')) +
            '</button>' +
          '</form>' +
          '<div class="ux-acc-note">' +
            '💡 <strong>簡易免密碼模式</strong>：登入後所有勾選與配裝改動皆會自動即時存檔至 GitHub（<code>user-data</code> 分支），換手機或電腦輸入同一個帳號即可無縫銜接。建議取不容易撞名的專屬代號，勿存放個人私密資訊。' +
          '</div>';
      } else {
        const statusCls = syncState === 'syncing' ? 'syncing' : (syncState === 'err' ? 'err' : 'ok');
        const statusTxt = syncState === 'syncing' ? '⏳ 同步中…' : (syncState === 'err' ? '⚠️ 待重試同步' : '✓ 已開啟即時同步');
        html +=
          '<div class="ux-acc-card">' +
            '<div class="ux-acc-row">' +
              '<span><strong style="color:var(--text-main);font-size:0.96rem;">👤 ' + esc(currentAccount) + '</strong></span>' +
              '<span class="ux-acc-status ' + statusCls + '">' + statusTxt + '</span>' +
            '</div>' +
            '<div class="ux-acc-row" style="color:var(--text-sub);">' +
              '<span>上次雲端同步時間</span><strong>' + esc(formatLocalTime(meta.lastSyncedAt)) + '</strong>' +
            '</div>' +
            '<div class="ux-acc-row" style="color:var(--text-sub);">' +
              '<span>目前同步項目數</span><strong>' + localCount + ' 項個人資料</strong>' +
            '</div>' +
            '<div class="ux-acc-row" style="color:var(--text-muted);font-size:0.74rem;">' +
              '<span>GitHub 儲存路徑</span><code>user-data / users/' + esc(currentAccount) + '.json</code>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
            '<button type="button" class="sp-run-btn emerald" id="uxAccPushBtn" style="flex:1 1 150px;" ' + (isBusy ? 'disabled' : '') + '>🔄 立即同步至雲端</button>' +
            '<button type="button" class="sp-run-btn cyan" id="uxAccPullBtn" style="flex:1 1 150px;" ' + (isBusy ? 'disabled' : '') + '>⬇️ 從雲端重新載入</button>' +
            '<button type="button" class="reset-btn" id="uxAccLogoutBtn" style="width:100%;min-height:36px;">🚪 登出此裝置（雲端資料會保留）</button>' +
          '</div>' +
          '<div class="ux-acc-note">' +
            '✨ 已啟用自動即時同步：你在本網站勾選每日、改配裝、標記已持有符文、調整特化或收藏配方後約 2 秒就會自動存入雲端；換別台裝置登入 <strong>' + esc(currentAccount) + '</strong> 即可自動同步最新狀態。' +
          '</div>';
      }

      if (modalMsg) {
        html += '<div class="ux-acc-msg ' + modalMsgType + '">' + esc(modalMsg) + '</div>';
      }

      // 僅當站長尚未將部署網址寫死在程式碼內時，提供可收合的本機測試端點欄位
      if (!String(CLOUD_SYNC_API_URL || '').trim()) {
        html +=
          '<details style="margin-top:12px;font-size:0.76rem;color:var(--text-muted);"' + (!apiUrl ? ' open' : '') + '>' +
            '<summary style="cursor:pointer;font-weight:800;color:var(--accent-gold);">🔧 站長設定：填入 Google Apps Script 同步網址' + (apiUrl ? '（已於本機設定）' : '（尚未設定）') + '</summary>' +
            '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">' +
              '<input type="url" id="uxCloudApiInp" class="search-box" style="margin-bottom:0;font-size:14px;flex:1 1 220px;" placeholder="https://script.google.com/macros/s/.../exec" value="' + esc(apiUrl) + '" />' +
              '<button type="button" class="sp-run-btn primary" id="uxSaveApiBtn" style="min-height:36px;">套用網址</button>' +
            '</div>' +
          '</details>';
      }

      bodyEl.innerHTML = html;

      bodyEl.querySelectorAll('[data-acc-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          tabMode = btn.getAttribute('data-acc-tab') === 'register' ? 'register' : 'login';
          modalMsg = '';
          renderModal();
        });
      });

      const form = document.getElementById('uxAccountForm');
      const inp = document.getElementById('uxAccountInput');
      if (form && inp) {
        form.addEventListener('submit', e => {
          e.preventDefault();
          if (!isBusy) handleAuthSubmit(tabMode, inp.value);
        });
      }

      const pushBtn = document.getElementById('uxAccPushBtn');
      if (pushBtn) pushBtn.addEventListener('click', () => pushToCloud('manual'));

      const pullBtn = document.getElementById('uxAccPullBtn');
      if (pullBtn) pullBtn.addEventListener('click', () => handlePullLatest());

      const logoutBtn = document.getElementById('uxAccLogoutBtn');
      if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
          if (dirtyTimer) { clearTimeout(dirtyTimer); dirtyTimer = null; }
          hasPendingDirty = false;
          currentAccount = '';
          rawRemove(CLOUD_ACCOUNT_KEY);
          rawRemove(CLOUD_META_KEY);
          syncState = 'idle';
          modalMsg = '✓ 已從此裝置登出（GitHub 雲端檔案仍完整保留）。';
          modalMsgType = 'ok';
          updateHeaderButton();
          renderModal();
        });
      }

      const saveApiBtn = document.getElementById('uxSaveApiBtn');
      const apiInp = document.getElementById('uxCloudApiInp');
      if (saveApiBtn && apiInp) {
        saveApiBtn.addEventListener('click', () => {
          const u = apiInp.value.trim();
          if (u) rawSet(CLOUD_API_OVERRIDE_KEY, u);
          else rawRemove(CLOUD_API_OVERRIDE_KEY);
          modalMsg = u ? '✓ 已在本機套用雲端同步網址，現在可直接測試註冊與登入！' : '已清除本機測試網址。';
          modalMsgType = 'ok';
          renderModal();
        });
      }
    }

    function open() {
      modalMsg = '';
      renderModal();
      modal.classList.add('open');
      setTimeout(() => {
        const inp = document.getElementById('uxAccountInput');
        if (inp) inp.focus();
      }, 40);
    }
    function close() { modal.classList.remove('open'); }

    openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });

    updateHeaderButton();

    // 開啟網頁時若已登入且雲端有更新版本（別台裝置剛修改過），自動拉取並同步！
    if (currentAccount && getApiUrl()) {
      (async () => {
        try {
          const out = await callCloudApi({ action: 'login', account: currentAccount });
          if (out && out.ok && out.updatedAt) {
            const localSyncTs = Date.parse(getMeta().lastSyncedAt || '') || 0;
            const cloudTs = Date.parse(out.updatedAt) || 0;
            if (cloudTs > localSyncTs + 1500 && !hasPendingDirty) {
              const restored = applyCloudData(out.data || {});
              saveMeta({ lastSyncedAt: out.updatedAt, lastCount: restored });
              window.location.reload();
              return;
            }
            syncState = 'ok';
            updateHeaderButton();
          }
        } catch (e) {}
      })();
    }

    window.__MABI_CLOUD_SYNC = {
      getAccount: () => currentAccount,
      getApiUrl,
      collectSyncPayload,
      pushToCloud
    };
  }

  // =====================================================================
  // 4. 全站快速搜尋（Ctrl+K，同步跨 6 大資料庫含全 10 區以物易物）
  // =====================================================================
  function initGlobalSearch() {
    const openBtn = document.getElementById('uxGlobalSearchBtn');
    const modal = document.getElementById('uxSearchModal');
    const inp = document.getElementById('uxSearchInput');
    const resBox = document.getElementById('uxSearchResults');
    const closeBtn = document.getElementById('uxSearchClose');
    if (!modal || !inp || !resBox) return;

    let isComposing = false;

    function open() {
      modal.classList.add('open');
      renderResults(inp.value);
      setTimeout(() => inp.focus(), 40);
    }
    function close() {
      modal.classList.remove('open');
    }

    if (openBtn) openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });

    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (modal.classList.contains('open')) close();
        else open();
      } else if (e.key === 'Escape' && modal.classList.contains('open')) {
        close();
      }
    });

    function jumpToCodex(name, mode) {
      if (typeof window.MABI_SWITCH_SECTION === 'function') window.MABI_SWITCH_SECTION('codex');
      setTimeout(() => {
        const modeBtn = document.querySelector('#craftingCodexRoot button[data-cx-mode="' + (mode || 'product') + '"]');
        if (modeBtn) modeBtn.click();
        const cInp = document.getElementById('cxSearchInput');
        if (cInp) {
          cInp.value = name;
          cInp.dispatchEvent(new Event('input', { bubbles: true }));
        }
        const root = document.getElementById('craftingCodexRoot');
        if (root) root.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }

    function jumpToGather(catId, itemId) {
      if (typeof window.MABI_SWITCH_SECTION === 'function') window.MABI_SWITCH_SECTION('life');
      setTimeout(() => {
        const catSel = document.getElementById('glCatSelect');
        const itemSel = document.getElementById('glItemSelect');
        if (catSel) {
          catSel.value = catId;
          catSel.dispatchEvent(new Event('change'));
        }
        if (itemSel) {
          itemSel.value = itemId;
          itemSel.dispatchEvent(new Event('change'));
        }
        const box = document.getElementById('gatherLookupRoot');
        if (box) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }

    function jumpToBarter(searchTerm) {
      if (typeof window.MABI_SWITCH_SECTION === 'function') window.MABI_SWITCH_SECTION('daily');
      setTimeout(() => {
        const root = document.getElementById('barterCodexRoot');
        if (root) {
          const allRegBtn = root.querySelector('button[data-bt-region="all"]');
          if (allRegBtn) allRegBtn.click();
          const bInp = root.querySelector('input[type="text"], input.search-box');
          if (bInp) {
            bInp.value = searchTerm;
            bInp.dispatchEvent(new Event('input', { bubbles: true }));
          }
        }
        const card = document.getElementById('highCpBarterCard');
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }

    function renderResults(rawKw) {
      const kw = String(rawKw || '').trim().toLowerCase();
      if (!kw) {
        resBox.innerHTML =
          '<div class="ux-gs-empty">' +
            '輸入關鍵字即可同時搜尋 <strong>全 20 職攻略、Lv.30 技能特化、622 顆符文、262 筆配方、64 採集點、全 10 區以物易物 NPC</strong>。<br>' +
            '<div class="ux-gs-hints">' +
              ['暗黑術士', '解決者', '角鬥士', '奶油醬牛排', '高級原木', '聖水'].map(s =>
                '<button type="button" class="mini-pill-btn" data-gs-hint="' + esc(s) + '">' + esc(s) + '</button>'
              ).join('') +
            '</div>' +
          '</div>';
        resBox.querySelectorAll('[data-gs-hint]').forEach(b => {
          b.addEventListener('click', () => {
            inp.value = b.getAttribute('data-gs-hint');
            renderResults(inp.value);
            inp.focus();
          });
        });
        return;
      }

      const groups = [];

      // 1. 職業與技能特化
      const classes = Array.isArray(window.MABI_CLASSES) ? window.MABI_CLASSES : [];
      const specData = Array.isArray(window.__MABI_SPEC_DATA) ? window.__MABI_SPEC_DATA : [];
      const clsHits = classes.filter(c => {
        const sp = specData.find(x => x.id === c.id);
        const blob = (c.name + ' ' + (c.famLabel || '') + ' ' + (c.weapon || '') + ' ' + (c.roles || []).join(' ') + ' ' + (sp ? sp.primaryLabel + ' ' + sp.skills.map(s => s.name).join(' ') : '')).toLowerCase();
        return blob.includes(kw);
      }).slice(0, 5);
      if (clsHits.length) {
        groups.push({
          title: '⚔️ 職業攻略 ＆ 技能特化',
          items: clsHits.map(c => {
            const sp = specData.find(x => x.id === c.id);
            return {
              label: c.name,
              sub: (c.famLabel || '') + (sp ? '｜推 Lv.30：' + sp.primary.join('-') : ''),
              extraBtn: sp ? { text: '🎯 特化接技', run: () => { close(); if (window.MABI_OPEN_SKILL_SPEC) window.MABI_OPEN_SKILL_SPEC(c.id); } } : null,
              run: () => {
                close();
                if (window.MABI_SWITCH_SECTION) window.MABI_SWITCH_SECTION('classes');
                setTimeout(() => { if (window.MABI_OPEN_CLASS_BY_ID) window.MABI_OPEN_CLASS_BY_ID(c.id); }, 40);
              }
            };
          })
        });
      }

      // 2. 符文（622 顆）
      const runes = Array.isArray(window.MABI_RUNES) ? window.MABI_RUNES : [];
      const runeHits = runes.filter(r =>
        (r.name + ' ' + (r.effect || '') + ' ' + (r.job || '') + ' ' + (r.tags || []).join(' ')).toLowerCase().includes(kw)
      ).sort((a, b) => {
        const aEx = a.name.toLowerCase().includes(kw) ? 0 : 1;
        const bEx = b.name.toLowerCase().includes(kw) ? 0 : 1;
        return (aEx - bEx) || (b.star - a.star);
      }).slice(0, 6);
      if (runeHits.length) {
        groups.push({
          title: '🔮 符文圖鑑＆適用職業反查',
          items: runeHits.map(r => ({
            label: r.name + ' ★' + r.star + '（' + r.rarity + ' ' + r.season + '）',
            sub: (r.effect || '').slice(0, 58),
            run: () => {
              close();
              if (window.MABI_SWITCH_SECTION) window.MABI_SWITCH_SECTION('runes');
              setTimeout(() => { if (window.MABI_REVERSE_LOOKUP_RUNE) window.MABI_REVERSE_LOOKUP_RUNE(r.id); }, 50);
            }
          }))
        });
      }

      // 3. 配方＆材料（1,287 筆）
      const recipes = Array.isArray(window.MABI_RECIPES) ? window.MABI_RECIPES : [];
      const recHits = recipes.filter(r =>
        (r.name + ' ' + (r.sub || '') + ' ' + (r.ings || []).map(i => i.n).join(' ')).toLowerCase().includes(kw)
      ).sort((a, b) => (a.name.toLowerCase().includes(kw) ? 0 : 1) - (b.name.toLowerCase().includes(kw) ? 0 : 1)).slice(0, 6);
      if (recHits.length) {
        groups.push({
          title: '📖 雙向配方＆材料圖鑑',
          items: recHits.map(r => ({
            label: r.name + ' ×' + (r.out || 1),
            sub: (r.fac || r.sub || '') + '｜材料：' + (r.ings || []).map(i => i.n + '×' + i.q).join('、'),
            run: () => { close(); jumpToCodex(r.name, 'product'); }
          }))
        });
      }

      // 4. 採集點速查（64 項）
      const gCats = Array.isArray(window.MABI_GATHER_CATEGORIES) ? window.MABI_GATHER_CATEGORIES : [];
      const gHits = [];
      gCats.forEach(cat => {
        (cat.items || []).forEach(it => {
          const blob = (it.name + ' ' + (it.level || '') + ' ' + (it.drops || '') + ' ' + (it.locations || '')).toLowerCase();
          if (blob.includes(kw)) gHits.push({ cat, it });
        });
      });
      if (gHits.length) {
        groups.push({
          title: '🌿 生活採集點速查',
          items: gHits.slice(0, 5).map(({ cat, it }) => ({
            label: it.name + (it.level ? '（' + it.level + '）' : ''),
            sub: cat.label + '｜' + String(it.locations || '').replace(/\n/g, ' ／ ').slice(0, 54),
            run: () => { close(); jumpToGather(cat.id, it.id); }
          }))
        });
      }

      // 5. 全 10 區以物易物 NPC（直接使用 barter-codex.js 之 window.MABI_ALL_BARTERS）
      const allBarters = Array.isArray(window.MABI_ALL_BARTERS) ? window.MABI_ALL_BARTERS : [];
      const bHits = allBarters.filter(b => {
        const regName = REGION_NAMES[b.r] || b.r || '';
        return (regName + ' ' + b.npc + ' ' + b.pay + ' ' + b.get + ' ' + (b.note || '')).toLowerCase().includes(kw);
      }).sort((a, b) => (b.star || 0) - (a.star || 0)).slice(0, 6);
      if (bHits.length) {
        groups.push({
          title: '🔄 全區域 NPC 以物易物總表',
          items: bHits.map(b => ({
            label: (REGION_NAMES[b.r] || b.r) + '｜' + b.npc + (b.star === 2 ? ' ★★' : (b.star === 1 ? ' ★' : '')),
            sub: b.pay + ' → ' + b.get + '（' + b.limit + '）',
            run: () => { close(); jumpToBarter(b.npc); }
          }))
        });
      }

      // 6. 附魔卷軸圖鑑（24 種）
      const enchants = Array.isArray(window.MABI_ENCHANTS) ? window.MABI_ENCHANTS : [];
      const eHits = enchants.filter(x =>
        (x.name + ' ' + x.slot + ' ' + x.season + ' ' + x.e1.join(' ') + ' ' + x.e2).toLowerCase().includes(kw)
      ).slice(0, 5);
      if (eHits.length) {
        groups.push({
          title: '✨ 附魔卷軸圖鑑（S1 ★8 / S0 ★6）',
          items: eHits.map(x => ({
            label: x.name + '（' + x.slot + '・' + x.season + ' ★' + x.star + '）',
            sub: x.e1[0] + ' → ' + x.e1[2] + '｜' + String(x.e2 || '').slice(0, 46),
            run: () => {
              close();
              if (window.MABI_SWITCH_SECTION) window.MABI_SWITCH_SECTION('veteran');
              if (window.MABI_SET_SUBTAB) window.MABI_SET_SUBTAB('veteran', 'endgame');
              setTimeout(() => {
                const el = document.getElementById('enchantCodexCard');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                const eInp = document.getElementById('egSearchInp');
                if (eInp) { eInp.value = x.name; eInp.dispatchEvent(new Event('input', { bubbles: true })); }
              }, 60);
            }
          }))
        });
      }

      if (!groups.length) {
        resBox.innerHTML = '<div class="ux-gs-empty">找不到符合「<strong>' + esc(rawKw) + '</strong>」的資料，請嘗試簡短關鍵字（如：暗黑、解決者、原木、聖水）。</div>';
        return;
      }

      resBox.innerHTML = '';
      groups.forEach(g => {
        const wrap = document.createElement('div');
        wrap.className = 'ux-gs-group';
        wrap.innerHTML = '<div class="ux-gs-gtitle">' + esc(g.title) + '</div>';
        g.items.forEach(item => {
          const row = document.createElement('div');
          row.className = 'ux-gs-item';
          const mainBtn = document.createElement('button');
          mainBtn.type = 'button';
          mainBtn.className = 'ux-gs-main';
          mainBtn.innerHTML = '<strong>' + esc(item.label) + '</strong><span>' + esc(item.sub) + '</span>';
          mainBtn.addEventListener('click', item.run);
          row.appendChild(mainBtn);
          if (item.extraBtn) {
            const eb = document.createElement('button');
            eb.type = 'button';
            eb.className = 'rl-act-btn primary';
            eb.textContent = item.extraBtn.text;
            eb.addEventListener('click', item.extraBtn.run);
            row.appendChild(eb);
          }
          wrap.appendChild(row);
        });
        resBox.appendChild(wrap);
      });
    }

    inp.addEventListener('compositionstart', () => { isComposing = true; });
    inp.addEventListener('compositionend', () => { isComposing = false; renderResults(inp.value); });
    inp.addEventListener('input', () => { if (!isComposing) renderResults(inp.value); });

    window.MABI_JUMP_CODEX = jumpToCodex;
  }

  // =====================================================================
  // 5. 多角色每日作業矩陣（動態相容自訂選做）＋ 銀幣／魔族貢品滿溢預測器
  // =====================================================================
  function initMultiCharDaily() {
    const mount = document.getElementById('multiCharDailyRoot');
    const dailyList = document.getElementById('dailyChecklist');
    const optList = document.getElementById('optionalChecklist');
    if (!mount || !dailyList || !optList) return;

    const getDailyInputs = () => Array.from(dailyList.querySelectorAll('input[type="checkbox"]'));
    const getOptInputs = () => Array.from(optList.querySelectorAll('input[type="checkbox"]'));
    const getAllInputs = () => getDailyInputs().concat(getOptInputs());

    const progressEl = document.getElementById('checkProgress');
    const optProgressEl = document.getElementById('optionalProgress');
    const resetBtn = document.getElementById('resetChecklist');

    const todayKey = getGameDayKey(Date.now());
    const MAX_CHARS = 6;

    function createChar(id, name, note, checkedIds) {
      return {
        id,
        name,
        note: note || '',
        date: todayKey,
        checked: Array.isArray(checkedIds) ? checkedIds : [],
        silver: 0,
        silverCap: 100,
        silverAt: Date.now(),
        tribute: 0,
        tributeCap: 10,
        tributeAt: Date.now()
      };
    }

    let state = null;
    try {
      const raw = localStorage.getItem(MULTI_DAILY_KEY);
      if (raw) state = JSON.parse(raw);
    } catch (e) {}

    if (!state || !Array.isArray(state.chars) || !state.chars.length) {
      let legacyItems = [];
      try {
        const lRaw = localStorage.getItem(LEGACY_DAILY_KEY);
        if (lRaw) {
          const lp = JSON.parse(lRaw);
          if (lp && Array.isArray(lp.items)) legacyItems = lp.items;
        }
      } catch (e) {}
      state = {
        activeId: 'c1',
        showCalc: true,
        viewMode: 'single', // 'single' | 'matrix'
        chars: [createChar('c1', '本尊', '', legacyItems)]
      };
    }
    if (!state.viewMode) state.viewMode = 'single';

    state.chars.forEach(ch => {
      if (ch.date !== todayKey) {
        ch.date = todayKey;
        ch.checked = [];
      }
      if (typeof ch.silverCap !== 'number') ch.silverCap = 100;
      if (typeof ch.tributeCap !== 'number') ch.tributeCap = 10;
    });
    if (!state.chars.some(c => c.id === state.activeId)) {
      state.activeId = state.chars[0].id;
    }

    function getActiveChar() {
      return state.chars.find(c => c.id === state.activeId) || state.chars[0];
    }

    function persist() {
      try {
        localStorage.setItem(MULTI_DAILY_KEY, JSON.stringify(state));
        const main = state.chars[0];
        if (main) {
          localStorage.setItem(LEGACY_DAILY_KEY, JSON.stringify({ date: todayKey, items: main.checked }));
        }
      } catch (e) {}
    }

    function syncCheckboxesFromActive() {
      const ch = getActiveChar();
      const set = new Set(ch.checked || []);
      const dInputs = getDailyInputs();
      const oInputs = getOptInputs();
      let dDone = 0, oDone = 0;
      dInputs.forEach(inp => {
        inp.checked = set.has(inp.getAttribute('data-id'));
        const row = inp.closest('.check-row');
        if (row) row.classList.toggle('checked', inp.checked);
        if (inp.checked) dDone++;
      });
      oInputs.forEach(inp => {
        inp.checked = set.has(inp.getAttribute('data-id'));
        const row = inp.closest('.check-row');
        if (row) row.classList.toggle('checked', inp.checked);
        if (inp.checked) oDone++;
      });
      if (progressEl) progressEl.textContent = '今日必做（' + ch.name + '）：' + dDone + ' / ' + dInputs.length;
      if (optProgressEl) optProgressEl.textContent = '選做加分（' + ch.name + '）：' + oDone + ' / ' + oInputs.length;
    }

    function captureCheckboxesToActive() {
      const ch = getActiveChar();
      ch.date = todayKey;
      ch.checked = getAllInputs().filter(i => i.checked).map(i => i.getAttribute('data-id'));
      persist();
      syncCheckboxesFromActive();
      renderMount();
    }

    function calcRegen(curVal, cap, updatedAt, intervalMin) {
      const now = Date.now();
      const elapsedMin = Math.max(0, (now - (updatedAt || now)) / 60000);
      const gained = Math.floor(elapsedMin / intervalMin);
      const estNow = Math.min(cap, Math.max(0, (Number(curVal) || 0) + gained));
      if (estNow >= cap) {
        return { estNow, gained, full: true, soon: true, text: '⚠️ 已達上限（停止恢復）' };
      }
      const need = cap - estNow;
      const remMs = need * intervalMin * 60000 - ((elapsedMin % intervalMin) * 60000);
      const fullAt = now + Math.max(0, remMs);
      const soon = remMs <= 4 * 3600000;
      return {
        estNow,
        gained,
        full: false,
        soon,
        text: '約 ' + formatTaipeiClock(fullAt, now) + ' 補滿（剩 ' + formatDuration(remMs) + '）'
      };
    }

    function renderMount() {
      const ch = getActiveChar();
      const dInputs = getDailyInputs();
      const oInputs = getOptInputs();
      const dIds = dInputs.map(i => i.getAttribute('data-id'));
      const oIds = oInputs.map(i => i.getAttribute('data-id'));

      const sInfo = calcRegen(ch.silver, ch.silverCap, ch.silverAt, 30);
      const tInfo = calcRegen(ch.tribute, ch.tributeCap, ch.tributeAt, 720);

      const charTabsHtml = state.chars.map(c => {
        const dCnt = dIds.filter(id => (c.checked || []).includes(id)).length;
        const allDone = dIds.length > 0 && dCnt === dIds.length;
        const act = c.id === ch.id ? ' active' : '';
        return '<button type="button" class="ux-char-tab' + act + (allDone ? ' done' : '') + '" data-ux-char="' + esc(c.id) + '" title="' + esc(c.note || c.name) + '">' +
          '<span>' + esc(c.name) + '</span>' +
          '<span class="ux-char-cnt">' + dCnt + '/' + dIds.length + '</span>' +
        '</button>';
      }).join('');

      const addBtnHtml = state.chars.length < MAX_CHARS
        ? '<button type="button" class="ux-char-add" id="uxAddCharBtn">＋ 新增分身</button>'
        : '';

      const overviewHtml = state.chars.length > 1
        ? '<div class="ux-char-matrix">' +
            state.chars.map(c => {
              const dCnt = dIds.filter(id => (c.checked || []).includes(id)).length;
              const oCnt = oIds.filter(id => (c.checked || []).includes(id)).length;
              const cs = calcRegen(c.silver, c.silverCap, c.silverAt, 30);
              return '<span class="ux-mx-pill' + (c.id === ch.id ? ' active' : '') + '">' +
                '<strong>' + esc(c.name) + '</strong>：必做 ' + dCnt + '/' + dIds.length + '・選做 ' + oCnt + '/' + oIds.length + '・銀幣約 ' + cs.estNow + '/' + c.silverCap +
              '</span>';
            }).join('') +
          '</div>'
        : '';

      const MATRIX_COLS = [
        { id: 'd1', lbl: '商城免費' },
        { id: 'd2', lbl: '德卡銀幣' },
        { id: 'd4', lbl: '週幾本' },
        { id: 'd6', lbl: '每日6項' },
        { id: 'd7', lbl: '黑洞/王' },
        { id: 'd8', lbl: '深淵/塔' }
      ];

      const matrixHtml = state.viewMode === 'matrix'
        ? '<div class="table-wrap ux-mx-table-wrap">' +
            '<table class="ux-mx-table">' +
              '<thead><tr>' +
                '<th>角色</th>' +
                MATRIX_COLS.map(col => '<th>' + col.lbl + '</th>').join('') +
                '<th>銀幣</th><th>貢品</th>' +
              '</tr></thead>' +
              '<tbody>' +
                state.chars.map(c => {
                  const cs = calcRegen(c.silver, c.silverCap, c.silverAt, 30);
                  const ct = calcRegen(c.tribute, c.tributeCap, c.tributeAt, 720);
                  const cSet = new Set(c.checked || []);
                  return '<tr' + (c.id === ch.id ? ' class="ux-mx-cur"' : '') + '>' +
                    '<td><button type="button" class="ux-mx-name-btn" data-ux-char="' + esc(c.id) + '">' + esc(c.name) + '</button></td>' +
                    MATRIX_COLS.map(col =>
                      '<td style="text-align:center;"><input type="checkbox" class="ux-mx-chk" data-ux-mx-cid="' + esc(c.id) + '" data-ux-mx-did="' + col.id + '"' + (cSet.has(col.id) ? ' checked' : '') + ' aria-label="' + esc(c.name + ' ' + col.lbl) + '" /></td>'
                    ).join('') +
                    '<td class="ux-mx-num' + (cs.soon ? ' warn' : '') + '">' + cs.estNow + '/' + c.silverCap + '</td>' +
                    '<td class="ux-mx-num' + (ct.soon ? ' warn' : '') + '">' + ct.estNow + '/' + c.tributeCap + '</td>' +
                  '</tr>';
                }).join('') +
              '</tbody>' +
            '</table>' +
          '</div>'
        : overviewHtml;

      mount.innerHTML =
        '<div class="ux-daily-bar">' +
          '<div class="ux-char-row">' +
            '<span class="pill-group-lbl" style="align-self:center;">👥 角色切換：</span>' +
            charTabsHtml +
            addBtnHtml +
            '<button type="button" class="mini-pill-btn' + (state.viewMode === 'matrix' ? ' active' : '') + '" id="uxToggleMatrixBtn">' + (state.viewMode === 'matrix' ? '📋 回單角視圖' : '📊 多角矩陣') + '</button>' +
            '<button type="button" class="mini-pill-btn" id="uxEditCharBtn" title="修改目前角色名稱與備註">✎ 改名／備註</button>' +
            (state.chars.length > 1 ? '<button type="button" class="mini-pill-btn" id="uxDelCharBtn" title="刪除此分身">✕ 移除此角</button>' : '') +
            '<button type="button" class="mini-pill-btn" id="uxToggleCalcBtn">' + (state.showCalc ? '▾ 收合銀幣／貢品試算' : '▸ 展開銀幣／貢品滿溢試算') + '</button>' +
          '</div>' +
          (ch.note ? '<div class="ux-char-note">📝 角色備註：' + esc(ch.note) + '</div>' : '') +
          matrixHtml +
          (state.showCalc
            ? '<div class="ux-regen-grid">' +
                '<div class="ux-regen-card">' +
                  '<div class="ux-regen-top">' +
                    '<strong>🪙 銀幣滿溢試算（每 30 分 +1）</strong>' +
                    '<div class="ux-regen-inputs">' +
                      '<input type="number" id="uxSilverInp" min="0" max="' + ch.silverCap + '" value="' + ch.silver + '" aria-label="目前銀幣數量" />' +
                      '<span>/</span>' +
                      '<select id="uxSilverCapSel" aria-label="銀幣上限">' +
                        [100, 120, 140, 150].map(v => '<option value="' + v + '"' + (ch.silverCap === v ? ' selected' : '') + '>' + v + '</option>').join('') +
                      '</select>' +
                    '</div>' +
                  '</div>' +
                  '<div class="ux-regen-res' + (sInfo.soon ? ' warn' : '') + '">' +
                    (sInfo.gained > 0 ? '推估目前約 <strong>' + sInfo.estNow + '</strong>（含恢復 +' + sInfo.gained + '）｜' : '') +
                    sInfo.text +
                  '</div>' +
                '</div>' +
                '<div class="ux-regen-card">' +
                  '<div class="ux-regen-top">' +
                    '<strong>🔥 魔族貢品滿溢試算（每 12 時 +1）</strong>' +
                    '<div class="ux-regen-inputs">' +
                      '<input type="number" id="uxTributeInp" min="0" max="' + ch.tributeCap + '" value="' + ch.tribute + '" aria-label="目前魔族貢品數量" />' +
                      '<span>/</span>' +
                      '<select id="uxTributeCapSel" aria-label="魔族貢品上限">' +
                        [10, 12, 15].map(v => '<option value="' + v + '"' + (ch.tributeCap === v ? ' selected' : '') + '>' + v + '</option>').join('') +
                      '</select>' +
                    '</div>' +
                  '</div>' +
                  '<div class="ux-regen-res' + (tInfo.soon ? ' warn' : '') + '">' +
                    (tInfo.gained > 0 ? '推估目前約 <strong>' + tInfo.estNow + '</strong>（含恢復 +' + tInfo.gained + '）｜' : '') +
                    tInfo.text +
                  '</div>' +
                '</div>' +
              '</div>'
            : '') +
        '</div>';

      mount.querySelectorAll('[data-ux-char]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.activeId = btn.getAttribute('data-ux-char');
          persist();
          syncCheckboxesFromActive();
          renderMount();
        });
      });

      const addBtn = document.getElementById('uxAddCharBtn');
      if (addBtn) {
        addBtn.addEventListener('click', () => {
          const idx = state.chars.length;
          const id = 'c' + Date.now();
          state.chars.push(createChar(id, '分身 ' + idx, '', []));
          state.activeId = id;
          persist();
          syncCheckboxesFromActive();
          renderMount();
        });
      }

      const editBtn = document.getElementById('uxEditCharBtn');
      if (editBtn) {
        editBtn.addEventListener('click', () => {
          const newName = window.prompt('輸入角色名稱（如：本尊・暗黑術士）：', ch.name);
          if (newName !== null && newName.trim()) ch.name = newName.trim().slice(0, 16);
          const newNote = window.prompt('輸入角色備註（選填，如：主刷巴里深淵／採集分身）：', ch.note || '');
          if (newNote !== null) ch.note = newNote.trim().slice(0, 50);
          persist();
          syncCheckboxesFromActive();
          renderMount();
        });
      }

      const delBtn = document.getElementById('uxDelCharBtn');
      if (delBtn) {
        delBtn.addEventListener('click', () => {
          if (state.chars.length <= 1) return;
          state.chars = state.chars.filter(c => c.id !== ch.id);
          state.activeId = state.chars[0].id;
          persist();
          syncCheckboxesFromActive();
          renderMount();
        });
      }

      const toggleMatrix = document.getElementById('uxToggleMatrixBtn');
      if (toggleMatrix) {
        toggleMatrix.addEventListener('click', () => {
          state.viewMode = state.viewMode === 'matrix' ? 'single' : 'matrix';
          persist();
          renderMount();
        });
      }

      mount.querySelectorAll('.ux-mx-chk').forEach(chk => {
        chk.addEventListener('change', () => {
          const cid = chk.getAttribute('data-ux-mx-cid');
          const did = chk.getAttribute('data-ux-mx-did');
          const targetChar = state.chars.find(c => c.id === cid);
          if (!targetChar) return;
          targetChar.date = todayKey;
          if (chk.checked) {
            if (!targetChar.checked.includes(did)) targetChar.checked.push(did);
          } else {
            targetChar.checked = targetChar.checked.filter(x => x !== did);
          }
          persist();
          syncCheckboxesFromActive();
          renderMount();
        });
      });

      const toggleCalc = document.getElementById('uxToggleCalcBtn');
      if (toggleCalc) {
        toggleCalc.addEventListener('click', () => {
          state.showCalc = !state.showCalc;
          persist();
          renderMount();
        });
      }

      const sInp = document.getElementById('uxSilverInp');
      const sCap = document.getElementById('uxSilverCapSel');
      const tInp = document.getElementById('uxTributeInp');
      const tCap = document.getElementById('uxTributeCapSel');

      if (sInp) {
        sInp.addEventListener('change', () => {
          ch.silver = Math.max(0, Math.min(ch.silverCap, Number(sInp.value) || 0));
          ch.silverAt = Date.now();
          persist();
          renderMount();
        });
      }
      if (sCap) {
        sCap.addEventListener('change', () => {
          ch.silverCap = Number(sCap.value) || 100;
          ch.silver = Math.min(ch.silver, ch.silverCap);
          ch.silverAt = Date.now();
          persist();
          renderMount();
        });
      }
      if (tInp) {
        tInp.addEventListener('change', () => {
          ch.tribute = Math.max(0, Math.min(ch.tributeCap, Number(tInp.value) || 0));
          ch.tributeAt = Date.now();
          persist();
          renderMount();
        });
      }
      if (tCap) {
        tCap.addEventListener('change', () => {
          ch.tributeCap = Number(tCap.value) || 10;
          ch.tribute = Math.min(ch.tribute, ch.tributeCap);
          ch.tributeAt = Date.now();
          persist();
          renderMount();
        });
      }
    }

    // 事件委派：同時監聽靜態勾選與 barter-codex.js 動態加入之自訂選做項目
    [dailyList, optList].forEach(el => {
      el.addEventListener('change', e => {
        if (e.target && e.target.matches('input[type="checkbox"]')) {
          setTimeout(captureCheckboxesToActive, 0);
        }
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        setTimeout(() => {
          const ch = getActiveChar();
          ch.checked = [];
          persist();
          syncCheckboxesFromActive();
          renderMount();
        }, 0);
      });
    }

    // 橋接 barter-codex.js 的 window.syncDailyChecklistState
    window.syncDailyChecklistState = function () {
      syncCheckboxesFromActive();
      renderMount();
    };

    syncCheckboxesFromActive();
    renderMount();
  }

  // =====================================================================
  // 6. ⏳ 加工／排程倒數計時器（最多 6 組，含提示音＆系統通知）
  // =====================================================================
  function initTimersModal() {
    const openBtn = document.getElementById('uxTimerBtn');
    const modal = document.getElementById('uxTimerModal');
    const closeBtn = document.getElementById('uxTimerClose');
    const body = document.getElementById('uxTimerBody');
    if (!openBtn || !modal || !body) return;

    const MAX_TIMERS = 6;
    const PRESETS = [
      { label: '高級木材加工', mins: 30 },
      { label: '高階加工排程', mins: 60 },
      { label: '料理／藥水製作', mins: 15 },
      { label: '野外王前提醒', mins: 10 },
      { label: '銀幣補滿提醒', mins: 120 }
    ];

    let tState = { sound: true, timers: [] };
    try {
      const raw = localStorage.getItem(TIMERS_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && Array.isArray(p.timers)) tState = p;
      }
    } catch (e) {}

    function persist() {
      try { localStorage.setItem(TIMERS_KEY, JSON.stringify(tState)); } catch (e) {}
    }

    function playChime() {
      if (!tState.sound) return;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        const ctx = new AC();
        const now = ctx.currentTime;
        [587.33, 880].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0.001, now + i * 0.16);
          gain.gain.exponentialRampToValueAtTime(0.14, now + i * 0.16 + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.16 + 0.35);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + i * 0.16);
          osc.stop(now + i * 0.16 + 0.38);
        });
      } catch (e) {}
    }

    function notifyDone(label) {
      playChime();
      try {
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('瑪奇 Mobile 計時完成！', { body: '「' + label + '」時間已到，記得回遊戲收取！' });
        }
      } catch (e) {}
    }

    function formatClockSec(remMs) {
      const totalSec = Math.max(0, Math.ceil(remMs / 1000));
      const h = Math.floor(totalSec / 3600);
      const m = Math.floor((totalSec % 3600) / 60);
      const s = totalSec % 60;
      const pad = n => String(n).padStart(2, '0');
      return h > 0 ? (h + ':' + pad(m) + ':' + pad(s)) : (pad(m) + ':' + pad(s));
    }

    function addTimer(label, mins) {
      const m = Math.max(1, Math.min(1440, Math.round(Number(mins) || 30)));
      const now = Date.now();
      if (tState.timers.length >= MAX_TIMERS) {
        tState.timers.shift();
      }
      tState.timers.push({
        id: 't_' + now + '_' + Math.floor(Math.random() * 999),
        label: String(label || '加工倒數').trim().slice(0, 20) || '加工倒數',
        mins: m,
        startAt: now,
        endAt: now + m * 60000,
        notified: false
      });
      persist();
      updateBadgeAndCheck();
      renderModal();
    }

    function updateBadgeAndCheck() {
      const now = Date.now();
      let running = 0, done = 0;
      let changed = false;
      tState.timers.forEach(t => {
        if (t.endAt <= now) {
          done++;
          if (!t.notified) {
            t.notified = true;
            changed = true;
            notifyDone(t.label);
          }
        } else {
          running++;
        }
      });
      if (changed) persist();

      if (done > 0) {
        openBtn.textContent = '🔔 到點 (' + done + ')';
        openBtn.classList.add('timer-ring');
      } else if (running > 0) {
        openBtn.textContent = '⏳ 計時 (' + running + ')';
        openBtn.classList.remove('timer-ring');
      } else {
        openBtn.textContent = '⏳ 計時';
        openBtn.classList.remove('timer-ring');
      }
    }

    function renderModal() {
      const now = Date.now();
      const notifPerm = ('Notification' in window) ? Notification.permission : 'unsupported';
      const notifBtnHtml = notifPerm === 'default'
        ? '<button type="button" class="mini-pill-btn" id="uxNotifReqBtn">🔔 開啟系統通知</button>'
        : (notifPerm === 'granted' ? '<span class="mini-pill-btn active" style="cursor:default;">🔔 通知已開啟</span>' : '');

      const listHtml = tState.timers.length
        ? '<div class="ux-timer-list">' +
            tState.timers.map(t => {
              const rem = t.endAt - now;
              const isDone = rem <= 0;
              const pct = isDone ? 100 : Math.min(100, Math.max(0, Math.round(((now - t.startAt) / Math.max(1, t.endAt - t.startAt)) * 100)));
              return '<div class="ux-timer-item' + (isDone ? ' done' : '') + '">' +
                '<div class="ux-timer-row-top">' +
                  '<div><strong>' + esc(t.label) + '</strong> <span class="ux-timer-meta">（' + t.mins + ' 分｜' + (isDone ? '已完成' : '預計 ' + formatTaipeiClock(t.endAt, now)) + '）</span></div>' +
                  '<div class="ux-timer-right">' +
                    '<strong class="ux-timer-clock">' + (isDone ? '🔔 時間到！' : formatClockSec(rem)) + '</strong>' +
                    '<button type="button" class="rl-act-btn" data-ux-treset="' + esc(t.id) + '" title="重新倒數">🔄</button>' +
                    '<button type="button" class="rl-act-btn" data-ux-tdel="' + esc(t.id) + '" title="移除">✕</button>' +
                  '</div>' +
                '</div>' +
                '<div class="sp-bar-track"><div class="sp-bar-fill ' + (isDone ? 'm30' : 'm20') + '" style="width:' + pct + '%;"></div></div>' +
              '</div>';
            }).join('') +
          '</div>'
        : '<div class="ux-gs-empty" style="padding:12px 6px;">目前沒有進行中的計時器；點擊上方快捷項目或輸入分鐘數即可啟動（最多同時 6 組）。</div>';

      body.innerHTML =
        '<div class="ux-timer-presets">' +
          PRESETS.map(p =>
            '<button type="button" class="mini-pill-btn" data-ux-tpreset="' + esc(p.label) + '" data-ux-tmins="' + p.mins + '">＋ ' + esc(p.label) + ' (' + p.mins + '分)</button>'
          ).join('') +
        '</div>' +
        '<div class="ux-timer-add-row">' +
          '<input type="text" id="uxTimerLabelInp" class="search-box" style="margin-bottom:0;flex:1 1 160px;min-height:38px;padding:6px 10px;font-size:16px;" placeholder="自訂項目名稱（例：特殊鋼錠加工）" />' +
          '<input type="number" id="uxTimerMinsInp" min="1" max="1440" value="30" class="search-box" style="margin-bottom:0;width:86px;min-height:38px;padding:6px 8px;font-size:16px;" aria-label="倒數分鐘數" />' +
          '<button type="button" class="sp-run-btn cyan" id="uxTimerStartBtn" style="min-height:38px;">▶ 啟動</button>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:10px;">' +
          '<button type="button" class="mini-pill-btn' + (tState.sound ? ' active' : '') + '" id="uxTimerSoundBtn">' + (tState.sound ? '🔊 提示音：開' : '🔇 提示音：關') + '</button>' +
          notifBtnHtml +
          (tState.timers.length ? '<button type="button" class="mini-pill-btn" id="uxTimerClearBtn">清空全部</button>' : '') +
        '</div>' +
        listHtml;

      body.querySelectorAll('[data-ux-tpreset]').forEach(b => {
        b.addEventListener('click', () => addTimer(b.getAttribute('data-ux-tpreset'), Number(b.getAttribute('data-ux-tmins'))));
      });
      const startBtn = document.getElementById('uxTimerStartBtn');
      if (startBtn) {
        startBtn.addEventListener('click', () => {
          const lInp = document.getElementById('uxTimerLabelInp');
          const mInp = document.getElementById('uxTimerMinsInp');
          addTimer(lInp ? lInp.value : '加工倒數', mInp ? mInp.value : 30);
        });
      }
      const soundBtn = document.getElementById('uxTimerSoundBtn');
      if (soundBtn) {
        soundBtn.addEventListener('click', () => {
          tState.sound = !tState.sound;
          persist();
          renderModal();
        });
      }
      const notifBtn = document.getElementById('uxNotifReqBtn');
      if (notifBtn && 'Notification' in window) {
        notifBtn.addEventListener('click', () => Notification.requestPermission().then(() => renderModal()));
      }
      const clearBtn = document.getElementById('uxTimerClearBtn');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          tState.timers = [];
          persist();
          updateBadgeAndCheck();
          renderModal();
        });
      }
      body.querySelectorAll('[data-ux-tdel]').forEach(b => {
        b.addEventListener('click', () => {
          const id = b.getAttribute('data-ux-tdel');
          tState.timers = tState.timers.filter(t => t.id !== id);
          persist();
          updateBadgeAndCheck();
          renderModal();
        });
      });
      body.querySelectorAll('[data-ux-treset]').forEach(b => {
        b.addEventListener('click', () => {
          const id = b.getAttribute('data-ux-treset');
          const t = tState.timers.find(x => x.id === id);
          if (t) {
            const n = Date.now();
            t.startAt = n;
            t.endAt = n + t.mins * 60000;
            t.notified = false;
            persist();
            updateBadgeAndCheck();
            renderModal();
          }
        });
      });
    }

    function open() {
      modal.classList.add('open');
      renderModal();
    }
    function close() { modal.classList.remove('open'); }

    openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });

    // 提供雙向配方圖鑑等外部模組一鍵排入倒數計時
    window.MABI_ADD_TIMER = function (label, mins, shouldOpen) {
      addTimer(label, mins);
      if (shouldOpen) open();
    };

    updateBadgeAndCheck();
    setInterval(() => {
      updateBadgeAndCheck();
      if (modal.classList.contains('open')) renderModal();
    }, 1000);
  }

  // =====================================================================
  // 7. ⚙️ 手機版設定彈窗（整合本尊職業、風格、字體與帳號雲端同步）
  // =====================================================================
  function initMobileSettingsModal() {
    const openBtn = document.getElementById('uxSettingsBtn');
    const modal = document.getElementById('uxSettingsModal');
    const closeBtn = document.getElementById('uxSettingsClose');
    if (!openBtn || !modal) return;

    function open() { modal.classList.add('open'); }
    function close() { modal.classList.remove('open'); }

    openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });

    const mobAccBtn = document.getElementById('uxMobOpenAccountBtn');
    if (mobAccBtn) {
      mobAccBtn.addEventListener('click', () => {
        close();
        const aBtn = document.getElementById('uxAccountBtn');
        if (aBtn) aBtn.click();
      });
    }
  }

  // =====================================================================
  // 8. 懸浮「回到頂端」按鈕
  // =====================================================================
  function initBackToTop() {
    const btn = document.getElementById('uxBackToTop');
    if (!btn) return;
    const onScroll = () => {
      btn.classList.toggle('visible', window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // =====================================================================
  // 9. 全站二層子分頁（Sub-Tabs）＋ 說明規則智慧收合 ＋ 跨頁自動定位展開
  // =====================================================================
  function initSubTabsAndCollapsibles() {
    const sections = Array.from(document.querySelectorAll('.section-panel[data-subtabs="true"]'));

    function setSubTab(secEl, subKey) {
      if (!secEl || !subKey) return;
      const btns = Array.from(secEl.querySelectorAll('.sub-tab-bar [data-sub-target]'));
      if (!btns.some(b => b.getAttribute('data-sub-target') === subKey)) return;
      secEl.setAttribute('data-active-sub', subKey);
      btns.forEach(b => {
        const active = b.getAttribute('data-sub-target') === subKey;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      const taggedCards = secEl.querySelectorAll(':scope > .card[data-sub-tab]');
      taggedCards.forEach(card => {
        const match = card.getAttribute('data-sub-tab') === subKey;
        card.classList.toggle('sub-pane-hidden', !match);
      });
    }

    sections.forEach(secEl => {
      const defKey = secEl.getAttribute('data-default-sub') || '';
      const btns = secEl.querySelectorAll('.sub-tab-bar [data-sub-target]');
      btns.forEach(btn => {
        btn.addEventListener('click', () => {
          setSubTab(secEl, btn.getAttribute('data-sub-target'));
        });
      });
      if (defKey) setSubTab(secEl, defKey);
    });

    // 將標記 data-collapsible 的說明卡片轉為清爽可收合條
    document.querySelectorAll('.card[data-collapsible]').forEach(card => {
      if (card.dataset.colInited === '1') return;
      const h2 = card.querySelector(':scope > h2');
      if (!h2) return;
      card.dataset.colInited = '1';

      const bodyWrap = document.createElement('div');
      bodyWrap.className = 'card-collapse-body';
      while (h2.nextSibling) {
        bodyWrap.appendChild(h2.nextSibling);
      }
      card.appendChild(bodyWrap);

      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'card-collapse-toggle';
      h2.classList.add('card-collapse-hd');
      h2.appendChild(toggleBtn);

      function applyCollapsed(collapsed) {
        card.classList.toggle('is-collapsed', collapsed);
        toggleBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
        toggleBtn.textContent = collapsed ? '▸ 展開說明' : '▾ 收合';
      }

      applyCollapsed(card.getAttribute('data-collapsible') === 'collapsed');
      h2.addEventListener('click', e => {
        if (e.target.closest('a')) return;
        applyCollapsed(!card.classList.contains('is-collapsed'));
      });
    });

    function revealElement(elOrId) {
      const el = typeof elOrId === 'string' ? document.getElementById(elOrId) : elOrId;
      if (!el || !el.closest) return;
      const secEl = el.closest('.section-panel');
      if (secEl && secEl.getAttribute('data-subtabs') === 'true') {
        let targetSub = '';
        const taggedCard = el.closest('.card[data-sub-tab]');
        if (taggedCard) {
          targetSub = taggedCard.getAttribute('data-sub-tab');
        } else if (secEl.id === 'sec-spec') {
          if (el.id === 'specAllTableCard' || el.closest('#specAllTableCard')) targetSub = 'table';
          else targetSub = 'guide';
        }
        if (targetSub) setSubTab(secEl, targetSub);
      }
      const colCard = el.closest('.card.is-collapsed');
      if (colCard) {
        colCard.classList.remove('is-collapsed');
        const tBtn = colCard.querySelector(':scope > h2 .card-collapse-toggle');
        if (tBtn) {
          tBtn.setAttribute('aria-expanded', 'true');
          tBtn.textContent = '▾ 收合';
        }
      }
    }

    window.MABI_SET_SUBTAB = function (secKey, subKey) {
      const secEl = document.getElementById('sec-' + secKey);
      if (secEl) setSubTab(secEl, subKey);
    };
    window.MABI_REVEAL_ELEMENT = revealElement;

    // 攔截 scrollIntoView：任何模組（快搜、反查、雙向連動、採集、配方）捲動到目標前自動切子頁並展開收合卡
    if (!Element.prototype.__mabiRevealWrapped) {
      const origScroll = Element.prototype.scrollIntoView;
      Element.prototype.scrollIntoView = function (...args) {
        try { revealElement(this); } catch (e) {}
        return origScroll.apply(this, args);
      };
      Element.prototype.__mabiRevealWrapped = true;
    }

    // 攔截站內錨點連結（例如 <a href="#runeAffixGuide">）自動切換子頁並展開
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = (a.getAttribute('href') || '').slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      const secEl = target.closest('.section-panel');
      if (secEl && secEl.id && secEl.id.startsWith('sec-') && typeof window.MABI_SWITCH_SECTION === 'function') {
        if (!secEl.classList.contains('active')) {
          window.MABI_SWITCH_SECTION(secEl.id.slice(4));
        }
      }
      revealElement(target);
    });
  }

  function initAllUxHelpers() {
    initLiveStatusBar();
    initMainClassPin();
    initFontScaler();
    initCloudAccountSync();
    initGlobalSearch();
    initMultiCharDaily();
    initTimersModal();
    initMobileSettingsModal();
    initBackToTop();
    initSubTabsAndCollapsibles();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllUxHelpers);
  } else {
    initAllUxHelpers();
  }
})();
