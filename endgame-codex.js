/* =====================================================================
   《瑪奇 Mobile》中後期高頻查表資料庫 (endgame-codex.js)
   1. ✨ 附魔卷軸圖鑑（全 24 種：S1 ★8 ＆ S0 ★6，支援部位／賽季篩選與增幅 +1/+2 切換）
   2. 🎲 秘術骰階級數值區間表（1940～3983・S0～S2）＆ 最高紀錄解鎖推算器
   資料來源：星月酒館（starmoon.game-db.tw）與巴哈姆特實測機制
   ===================================================================== */
(function () {
  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const ENCHANT_LIST = [
    // S1 ★8 防具
    { name: '藤蔓', slot: '防具', season: 'S1', star: 8, e1: ['攻擊力 +170', '攻擊力 +187', '攻擊力 +204'], e2: '暴擊 +40' },
    { name: '強風', slot: '防具', season: 'S1', star: 8, e1: ['攻擊力 +170', '攻擊力 +187', '攻擊力 +204'], e2: '絕招 +40' },
    { name: '貓頭鷹', slot: '防具', season: 'S1', star: 8, e1: ['攻擊力 +170', '攻擊力 +187', '攻擊力 +204'], e2: '快速技能 +40' },
    // S1 ★8 飾品
    { name: '獵狐者', slot: '飾品', season: 'S1', star: 8, e1: ['攻擊力 +1.50%', '攻擊力 +1.60%', '攻擊力 +1.70%'], e2: '技能威力 +40' },
    { name: '恢復', slot: '飾品', season: 'S1', star: 8, e1: ['攻擊力 +1.50%', '攻擊力 +1.60%', '攻擊力 +1.70%'], e2: '恢復力 +40' },
    { name: '紅寶石', slot: '飾品', season: 'S1', star: 8, e1: ['攻擊力 +1.50%', '攻擊力 +1.60%', '攻擊力 +1.70%'], e2: '傷害減少 +40' },
    // S1 ★8 徽章
    { name: '席捲', slot: '徽章', season: 'S1', star: 8, e1: ['攻擊力 +170', '攻擊力 +187', '攻擊力 +204'], e2: '連擊傷害 +1.00%' },
    { name: '粉碎', slot: '徽章', season: 'S1', star: 8, e1: ['攻擊力 +170', '攻擊力 +187', '攻擊力 +204'], e2: '強擊傷害 +1.00%' },
    { name: '擴散', slot: '徽章', season: 'S1', star: 8, e1: ['攻擊力 +170', '攻擊力 +187', '攻擊力 +204'], e2: '多重打擊傷害 +1.00%' },
    { name: '漸強', slot: '徽章', season: 'S1', star: 8, e1: ['攻擊力 +170', '攻擊力 +187', '攻擊力 +204'], e2: '使用技能 3 次時，直到戰鬥結束前造成的傷害增加 1%（最多疊加 3 次）' },
    // S1 ★8 武器
    { name: '充能', slot: '武器', season: 'S1', star: 8, e1: ['攻擊力 +1.50%', '攻擊力 +1.60%', '攻擊力 +1.70%'], e2: '戰鬥中，每 1 秒獲得 5 點充能。' },
    { name: '直覺', slot: '武器', season: 'S1', star: 8, e1: ['攻擊力 +1.50%', '攻擊力 +1.60%', '攻擊力 +1.70%'], e2: '戰鬥中每秒 +5 充能；使用蓄力／施法技能時獲得 10 點充能（每 10 秒上限 40 點）。' },
    { name: '衝動', slot: '武器', season: 'S1', star: 8, e1: ['攻擊力 +1.50%', '攻擊力 +1.60%', '攻擊力 +1.70%'], e2: '戰鬥中每秒 +5 充能；每移動 1m 獲得 4 點充能（每 10 秒上限 40 點）。' },
    { name: '忍耐', slot: '武器', season: 'S1', star: 8, e1: ['攻擊力 +1.50%', '攻擊力 +1.60%', '攻擊力 +1.70%'], e2: '戰鬥中每秒 +5 充能；恢復友軍時獲得 5 點充能（每 10 秒上限 40 點）。' },
    { name: '調和', slot: '武器', season: 'S1', star: 8, e1: ['攻擊力 +1.50%', '攻擊力 +1.60%', '攻擊力 +1.70%'], e2: '戰鬥中每秒 +5 充能；施加元素持續傷害時獲得 10 點充能（每 10 秒上限 40 點）。' },
    { name: '活力', slot: '武器', season: 'S1', star: 8, e1: ['攻擊力 +1.50%', '攻擊力 +1.60%', '攻擊力 +1.70%'], e2: '戰鬥中每秒 +5 充能；透過自身技能對自己賦予有益效果時獲得 5 點充能（每 10 秒上限 40 點）。' },
    { name: '平靜', slot: '武器', season: 'S1', star: 8, e1: ['攻擊力 +1.50%', '攻擊力 +1.60%', '攻擊力 +1.70%'], e2: '戰鬥中每秒 +5 充能；每秒獲得 1 層靜電，疊至 2 層時額外獲得 5 點充能。' },
    // S0 ★6
    { name: '白薔薇', slot: '防具', season: 'S0', star: 6, e1: ['攻擊力 +100', '攻擊力 +110', '攻擊力 +120'], e2: '（無副效果）' },
    { name: '狐狸', slot: '飾品', season: 'S0', star: 6, e1: ['攻擊力 +1.00%', '攻擊力 +1.10%', '攻擊力 +1.20%'], e2: '（無副效果）' },
    { name: '火焰', slot: '武器', season: 'S0', star: 6, e1: ['攻擊力 +1.00%', '攻擊力 +1.10%', '攻擊力 +1.20%'], e2: '攻擊命中時 35% 機率造成 1.2 倍基準傷害之持續傷害：灼傷（冷卻 12 秒）。' },
    { name: '寒氣', slot: '武器', season: 'S0', star: 6, e1: ['攻擊力 +1.00%', '攻擊力 +1.10%', '攻擊力 +1.20%'], e2: '攻擊命中時 35% 機率造成 1.2 倍基準傷害之持續傷害：冰凍（冷卻 12 秒）。' },
    { name: '血流', slot: '武器', season: 'S0', star: 6, e1: ['攻擊力 +1.00%', '攻擊力 +1.10%', '攻擊力 +1.20%'], e2: '攻擊命中時 35% 機率造成 1.2 倍基準傷害之持續傷害：創傷（冷卻 12 秒）。' },
    { name: '無意識', slot: '武器', season: 'S0', star: 6, e1: ['攻擊力 +1.00%', '攻擊力 +1.10%', '攻擊力 +1.20%'], e2: '攻擊命中時 35% 機率造成 1.2 倍基準傷害之持續傷害：恐懼（冷卻 12 秒）。' },
    { name: '毒性', slot: '武器', season: 'S0', star: 6, e1: ['攻擊力 +1.00%', '攻擊力 +1.10%', '攻擊力 +1.20%'], e2: '攻擊命中時 35% 機率造成 1.2 倍基準傷害之持續傷害：中毒（冷卻 12 秒）。' }
  ];

  const MYSTIC_DICE_TIERS = [
    { tier: 1940, weapon: [1697, 1940], armor: [435, 498], ring: [229, 262], neck: [255, 292], season: 'S0', tag: 'S0 台服已開放' },
    { tier: 2232, weapon: [1940, 2232], armor: [498, 572], ring: [262, 301], neck: [292, 336], season: 'S1', tag: 'S1 台服現行' },
    { tier: 2524, weapon: [2232, 2524], armor: [572, 647], ring: [301, 341], neck: [336, 380], season: 'S1', tag: 'S1 台服現行' },
    { tier: 2864, weapon: [2524, 2864], armor: [647, 734], ring: [341, 387], neck: [380, 431], season: 'S1', tag: 'S1 台服現行' },
    { tier: 3205, weapon: [2865, 3205], armor: [734, 822], ring: [387, 432], neck: [431, 482], season: 'S1', tag: 'S1 頂階（下限待複核）' },
    { tier: 3594, weapon: [3205, 3594], armor: [822, 921], ring: [432, 485], neck: [482, 540], season: 'S2', tag: 'S2 韓服預告' },
    { tier: 3983, weapon: [3594, 3983], armor: [921, 1021], ring: [485, 537], neck: [540, 599], season: 'S2', tag: 'S2 韓服預告' }
  ];

  // 供全站快搜使用
  window.MABI_ENCHANTS = ENCHANT_LIST;

  function initEnchantCodex() {
    const root = document.getElementById('enchantCodexRoot');
    if (!root) return;

    let slotFilter = 'all';
    let seasonFilter = 'all';
    let ampLv = 0; // 0: 基礎, 1: +1, 2: +2
    let kw = '';

    const SLOT_OPTS = ['all', '武器', '防具', '飾品', '徽章'];

    function render() {
      const q = kw.trim().toLowerCase();
      const list = ENCHANT_LIST.filter(x => {
        if (slotFilter !== 'all' && x.slot !== slotFilter) return false;
        if (seasonFilter !== 'all' && x.season !== seasonFilter) return false;
        if (q && !(x.name + ' ' + x.slot + ' ' + x.e1.join(' ') + ' ' + x.e2).toLowerCase().includes(q)) return false;
        return true;
      });

      const ampLabel = ampLv === 0 ? '基礎數值' : ('增幅 +' + ampLv);

      root.innerHTML =
        '<div class="eg-controls">' +
          '<div class="pill-group" style="margin:0;">' +
            '<span class="pill-group-lbl">部位：</span>' +
            SLOT_OPTS.map(s =>
              '<button type="button" class="mini-pill-btn' + (slotFilter === s ? ' active' : '') + '" data-eg-slot="' + s + '">' + (s === 'all' ? '全部 (' + ENCHANT_LIST.length + ')' : s) + '</button>'
            ).join('') +
          '</div>' +
          '<div class="pill-group" style="margin:0;">' +
            '<span class="pill-group-lbl">賽季：</span>' +
            [['all', '全部'], ['S1', 'S1 ★8'], ['S0', 'S0 ★6']].map(([k, l]) =>
              '<button type="button" class="mini-pill-btn' + (seasonFilter === k ? ' active' : '') + '" data-eg-season="' + k + '">' + l + '</button>'
            ).join('') +
          '</div>' +
          '<div class="pill-group" style="margin:0;">' +
            '<span class="pill-group-lbl">附魔增幅：</span>' +
            [[0, '基礎'], [1, '增幅 +1'], [2, '增幅 +2']].map(([lv, l]) =>
              '<button type="button" class="mini-pill-btn' + (ampLv === lv ? ' active' : '') + '" data-eg-amp="' + lv + '">' + l + '</button>'
            ).join('') +
          '</div>' +
        '</div>' +
        '<input type="text" id="egSearchInp" class="search-box" style="margin:8px 0 10px;font-size:16px;" value="' + esc(kw) + '" placeholder="🔍 搜尋附魔名稱或效果（例：藤蔓、獵狐者、席捲、充能、暴擊、連擊）..." aria-label="搜尋附魔卷軸" />' +
        '<div class="table-wrap">' +
          '<table>' +
            '<thead><tr>' +
              '<th style="width:16%;">附魔名稱</th>' +
              '<th style="width:12%;">部位／賽季</th>' +
              '<th style="width:20%;">主效果（' + ampLabel + '）</th>' +
              '<th style="width:52%;">附帶效果／觸發機制</th>' +
            '</tr></thead>' +
            '<tbody>' +
              (list.length
                ? list.map(x =>
                    '<tr>' +
                      '<td><strong class="' + (x.star === 8 ? 'rune-s8-legend-txt' : 'rune-s6-legend-txt') + '">' + esc(x.name) + '</strong></td>' +
                      '<td><span class="r-tag">' + esc(x.slot) + '</span> <span class="ver-badge ' + (x.season === 'S1' ? 's1' : 's0') + '">' + esc(x.season) + ' ★' + x.star + '</span></td>' +
                      '<td><strong class="hl-gold">' + esc(x.e1[ampLv]) + '</strong><div style="font-size:0.72rem;color:var(--text-muted);">' + esc(x.e1[0]) + ' → ' + esc(x.e1[2]) + '</div></td>' +
                      '<td style="font-size:0.82rem;line-height:1.5;">' + esc(x.e2) + '</td>' +
                    '</tr>'
                  ).join('')
                : '<tr><td colspan="4" style="text-align:center;color:var(--text-muted);">找不到符合條件的附魔卷軸。</td></tr>') +
            '</tbody>' +
          '</table>' +
        '</div>';

      root.querySelectorAll('[data-eg-slot]').forEach(b => {
        b.addEventListener('click', () => { slotFilter = b.getAttribute('data-eg-slot'); render(); });
      });
      root.querySelectorAll('[data-eg-season]').forEach(b => {
        b.addEventListener('click', () => { seasonFilter = b.getAttribute('data-eg-season'); render(); });
      });
      root.querySelectorAll('[data-eg-amp]').forEach(b => {
        b.addEventListener('click', () => { ampLv = Number(b.getAttribute('data-eg-amp')) || 0; render(); });
      });
      const inp = document.getElementById('egSearchInp');
      if (inp) {
        let comp = false;
        inp.addEventListener('compositionstart', () => { comp = true; });
        inp.addEventListener('compositionend', () => { comp = false; kw = inp.value; render(); });
        inp.addEventListener('input', () => {
          if (comp) return;
          kw = inp.value;
          const pos = inp.selectionStart;
          render();
          const ni = document.getElementById('egSearchInp');
          if (ni) { ni.focus(); try { ni.setSelectionRange(pos, pos); } catch (e) {} }
        });
      }
    }

    render();
  }

  const MYSTIC_DICE_STORAGE_KEY = 'mabi_s1_mystic_dice_v1';

  function initMysticDiceTable() {
    const root = document.getElementById('mysticDiceRoot');
    if (!root) return;

    const SLOT_META = {
      weapon: { label: '武器攻擊力', key: 'weapon', defVal: 2100 },
      armor:  { label: '防具防禦力', key: 'armor',  defVal: 550 },
      ring:   { label: '戒指防禦力', key: 'ring',   defVal: 290 },
      neck:   { label: '項鍊攻擊力', key: 'neck',   defVal: 320 }
    };

    function getDefaultState() {
      return {
        slot: 'weapon',
        recs: {
          weapon: SLOT_META.weapon.defVal,
          armor: SLOT_META.armor.defVal,
          ring: SLOT_META.ring.defVal,
          neck: SLOT_META.neck.defVal
        }
      };
    }

    function loadState() {
      const def = getDefaultState();
      try {
        const raw = localStorage.getItem(MYSTIC_DICE_STORAGE_KEY);
        if (!raw) return def;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return def;
        const slot = SLOT_META[parsed.slot] ? parsed.slot : def.slot;
        const recs = { ...def.recs };
        if (parsed.recs && typeof parsed.recs === 'object') {
          Object.keys(SLOT_META).forEach(k => {
            const v = Number(parsed.recs[k]);
            if (Number.isFinite(v) && v >= 0 && v <= 5000) recs[k] = Math.round(v);
          });
        }
        return { slot, recs };
      } catch (e) {
        return def;
      }
    }

    let state = loadState();

    function saveState() {
      try {
        localStorage.setItem(MYSTIC_DICE_STORAGE_KEY, JSON.stringify(state));
      } catch (e) {}
    }

    function getMatchedInfo(slotKey, recVal) {
      const sm = SLOT_META[slotKey] || SLOT_META.weapon;
      let matchedTier = MYSTIC_DICE_TIERS[0];
      for (let i = 0; i < MYSTIC_DICE_TIERS.length; i++) {
        const range = MYSTIC_DICE_TIERS[i][sm.key];
        if (recVal >= range[0]) matchedTier = MYSTIC_DICE_TIERS[i];
      }
      const nextIdx = MYSTIC_DICE_TIERS.indexOf(matchedTier) + 1;
      const nextTier = MYSTIC_DICE_TIERS[nextIdx] || null;
      const gap = nextTier ? Math.max(0, nextTier[sm.key][0] - recVal) : 0;
      return { sm, matchedTier, nextTier, gap };
    }

    function buildSummaryHtml(sm, matchedTier, nextTier, gap) {
      return (
        '目前約落於 <strong class="hl-gold">' + matchedTier.tier + ' 階秘術骰</strong> 區間（' + sm.label + ' <strong>' + matchedTier[sm.key][0] + '～' + matchedTier[sm.key][1] + '</strong>｜' + esc(matchedTier.tag) + '）' +
        (nextTier
          ? (gap > 0
            ? '；距離解鎖下一階 <strong>' + nextTier.tier + ' 階</strong>（下限 ' + nextTier[sm.key][0] + '）尚需再拉高約 <strong class="hl-cyan">+' + gap + '</strong>。'
            : '；已達 <strong>' + nextTier.tier + ' 階</strong> 下限門檻，開骰前請確認遊戲內「內容物資訊」。')
          : '；已達目前收錄之最高區間。')
      );
    }

    function syncLiveOutput() {
      const curRec = Number(state.recs[state.slot]) || 0;
      const { sm, matchedTier, nextTier, gap } = getMatchedInfo(state.slot, curRec);
      const sumEl = document.getElementById('mdSummaryBox');
      if (sumEl) sumEl.innerHTML = buildSummaryHtml(sm, matchedTier, nextTier, gap);

      const activeBtn = root.querySelector('[data-md-slot="' + state.slot + '"]');
      if (activeBtn) activeBtn.textContent = sm.label + ' (' + curRec + ')';

      root.querySelectorAll('tbody tr[data-md-tier]').forEach(tr => {
        const tierNum = Number(tr.getAttribute('data-md-tier'));
        const isCur = tierNum === matchedTier.tier;
        tr.classList.toggle('eg-row-hl', isCur);
        const firstTd = tr.querySelector('td');
        if (firstTd) {
          firstTd.innerHTML = '<strong>' + tierNum + '</strong>' + (isCur ? ' <span class="ver-badge s1">目前區間</span>' : '');
        }
      });
    }

    function render() {
      const slotType = state.slot;
      const curRec = Number(state.recs[slotType]) || 0;
      const { sm, matchedTier, nextTier, gap } = getMatchedInfo(slotType, curRec);

      root.innerHTML =
        '<div class="eg-dice-calc">' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
            '<span class="pill-group-lbl">🎲 區間速查：選擇部位</span>' +
            Object.entries(SLOT_META).map(([k, v]) =>
              '<button type="button" class="mini-pill-btn' + (slotType === k ? ' active' : '') + '" data-md-slot="' + k + '">' + v.label + ' (' + (Number(state.recs[k]) || 0) + ')</button>'
            ).join('') +
            '<label style="display:inline-flex;align-items:center;gap:6px;font-size:0.8rem;color:var(--text-sub);font-weight:700;">' +
              '最高紀錄：<input type="number" id="mdRecInp" class="p675-lvl-input" style="width:82px;" min="0" max="5000" value="' + curRec + '" aria-label="該部位歷史最高數值" />' +
            '</label>' +
            '<button type="button" class="reset-btn" id="mdResetBtn" style="min-height:30px;padding:3px 9px;font-size:0.75rem;" title="重設各部位最高紀錄為預設值">↺ 重設預設</button>' +
          '</div>' +
          '<div id="mdSummaryBox" style="margin-top:8px;font-size:0.83rem;line-height:1.55;">' +
            buildSummaryHtml(sm, matchedTier, nextTier, gap) +
          '</div>' +
        '</div>' +
        '<div class="table-wrap" style="margin-top:10px;">' +
          '<table>' +
            '<thead><tr>' +
              '<th>骰子階級</th><th>武器攻擊力</th><th>防具防禦力</th><th>戒指防禦力</th><th>項鍊攻擊力</th><th>賽季狀態</th>' +
            '</tr></thead>' +
            '<tbody>' +
              MYSTIC_DICE_TIERS.map(t => {
                const isCur = t.tier === matchedTier.tier;
                return '<tr data-md-tier="' + t.tier + '"' + (isCur ? ' class="eg-row-hl"' : '') + '>' +
                  '<td><strong>' + t.tier + '</strong>' + (isCur ? ' <span class="ver-badge s1">目前區間</span>' : '') + '</td>' +
                  '<td>' + t.weapon[0] + '～' + t.weapon[1] + '</td>' +
                  '<td>' + t.armor[0] + '～' + t.armor[1] + '</td>' +
                  '<td>' + t.ring[0] + '～' + t.ring[1] + '</td>' +
                  '<td>' + t.neck[0] + '～' + t.neck[1] + '</td>' +
                  '<td><span class="ver-badge ' + (t.season === 'S2' ? 'kr' : (t.season === 'S1' ? 's1' : 's0')) + '">' + esc(t.tag) + '</span></td>' +
                '</tr>';
              }).join('') +
            '</tbody>' +
          '</table>' +
        '</div>' +
        '<div class="callout tip" style="margin-top:10px;margin-bottom:0;">' +
          '<strong>🎲 秘術骰開骰 5 大避坑規則（實測機制）：</strong>' +
          '<ul class="clean-list" style="margin-top:5px;">' +
            '<li><strong>1. 骰子階級是「上限」而非保底：</strong>實際產出受該部位歷史最高紀錄門檻限制（例如武器紀錄僅 1400 時開 2232 骰，仍只會出低階區段）。</li>' +
            '<li><strong>2. 開骰前必看「內容物資訊」：</strong>直接檢視該顆骰子的內容物資訊，可確認目前真正解鎖的數值上下限，避免浪費高階深淵骰。</li>' +
            '<li><strong>3. 8 個部位紀錄完全獨立：</strong>武器（跨職業共用）、頭、上衣、下裝、手、鞋、項鍊、戒指各自計算歷史最高裝備數值。</li>' +
            '<li><strong>4. 取得即刷新紀錄：</strong>副本掉落、製作或開骰只要「取得」就會更新紀錄，不需穿戴、不需強化、分解掉也照算。</li>' +
            '<li><strong>5. 一律「由低階往高階」開：</strong>先開低階骰墊高該部位紀錄，確認區段跨過門檻後再開高階骰；同階一次多開會逐顆推進紀錄。</li>' +
          '</ul>' +
        '</div>';

      root.querySelectorAll('[data-md-slot]').forEach(b => {
        b.addEventListener('click', () => {
          const nextSlot = b.getAttribute('data-md-slot');
          if (!SLOT_META[nextSlot]) return;
          state.slot = nextSlot;
          saveState();
          render();
        });
      });

      const recInp = document.getElementById('mdRecInp');
      if (recInp) {
        recInp.addEventListener('input', () => {
          const raw = recInp.value.trim();
          if (raw === '') return;
          const val = Math.max(0, Math.min(5000, Math.round(Number(raw) || 0)));
          state.recs[state.slot] = val;
          saveState();
          syncLiveOutput();
        });
        recInp.addEventListener('change', () => {
          const val = Math.max(0, Math.min(5000, Math.round(Number(recInp.value) || 0)));
          state.recs[state.slot] = val;
          recInp.value = String(val);
          saveState();
          syncLiveOutput();
        });
      }

      const resetBtn = document.getElementById('mdResetBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state = getDefaultState();
          saveState();
          render();
        });
      }
    }

    render();
  }

  function initAll() {
    initEnchantCodex();
    initMysticDiceTable();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
