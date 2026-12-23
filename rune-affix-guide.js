/* =====================================================================
   《瑪奇 Mobile》符文詞條推薦＆重設稜鏡指南（全 20 職速查＋模擬器連動）
   資料整理自巴哈姆特、Namuwiki、韓服實測攻略與台版實裝詞條名稱
   ===================================================================== */
(function () {
  const FAM_TABS = [
    { key: 'all',     label: '全部 20 職' },
    { key: 'warrior', label: '⚔️ 戰士系 (3)' },
    { key: 'archer',  label: '🏹 弓手系 (3)' },
    { key: 'mage',    label: '🔥 魔法師系 (4)' },
    { key: 'healer',  label: '✨ 治癒師系 (4)' },
    { key: 'bard',    label: '🎵 吟遊系 (3)' },
    { key: 'thief',   label: '🗡️ 盜賊系 (3)' }
  ];

  // 全 20 職業符文重設稜鏡詞條優先推薦
  const AFFIX_LIST = [
    // 戰士系
    {
      id: 'warrior', fam: 'warrior', famTag: '⚔️ 戰士系', name: '戰士（劍盾）', mainStat: '力量',
      primary: ['暴擊', '強擊強化'],
      secondary: ['破防', '技能威力', '連擊強化'],
      defense: '傷害減少 ＞ 要害迴避',
      reason: '劍刃重擊與蓄力突擊吃滿強擊與破防倍率，暴擊＋強擊是首選雙詞條，防具選傷害減少扛前線最穩。'
    },
    {
      id: 'greatsword', fam: 'warrior', famTag: '⚔️ 戰士系', name: '大劍戰士', mainStat: '力量',
      primary: ['強擊強化', '暴擊'],
      secondary: ['技能威力', '破防', '追擊'],
      defense: '傷害減少 ＞ 恢復力',
      reason: '單發倍率極高、刀刀觸發強擊門檻（≥面板 40%），強擊強化＋暴擊效益最大；防具傷害減少配自回近乎不死。'
    },
    {
      id: 'swordmaster', fam: 'warrior', famTag: '⚔️ 戰士系', name: '劍術士', mainStat: '力量',
      primary: ['暴擊', '技能威力'],
      secondary: ['連擊強化', '強擊強化', '追擊'],
      defense: '傷害減少 ＞ 要害迴避',
      reason: '10 層劍氣秘劍爆發極吃暴擊期望與技能倍率，次選可依秘劍連段節奏補連擊或強擊。'
    },

    // 弓手系
    {
      id: 'archer', fam: 'archer', famTag: '🏹 弓手系', name: '弓手（短弓）', mainStat: '技巧',
      primary: ['暴擊', '連擊強化'],
      secondary: ['追擊', '技能威力', '快速攻擊'],
      defense: '傷害減少 ＞ 要害迴避',
      reason: '高機動多段射擊頻率極高，暴擊配連擊強化能穩定吃滿段數增傷，S1 追擊連鎖也極契合。'
    },
    {
      id: 'crossbowman', fam: 'archer', famTag: '🏹 弓手系', name: '弩手', mainStat: '技巧',
      primary: ['暴擊', '追擊／連擊強化'],
      secondary: ['技能威力', '破防', '快速技能'],
      defense: '傷害減少 ＞ 要害迴避',
      reason: '單體高頻連射輸出表現頂尖，暴擊為首選，第二詞條搭配追擊或連擊強化可進一步提升秒傷。'
    },
    {
      id: 'longbowman', fam: 'archer', famTag: '🏹 弓手系', name: '長弓兵', mainStat: '技巧',
      primary: ['暴擊', '強擊強化'],
      secondary: ['追擊', '技能威力', '廣域強化'],
      defense: '傷害減少 ＞ 要害迴避',
      reason: '長距離蓄力狙擊單發倍率超高，社群實測優先撐高「暴擊＋強擊強化」收益遠勝快速技能。'
    },

    // 魔法師系
    {
      id: 'mage', fam: 'mage', famTag: '🔥 魔法師系', name: '魔法師', mainStat: '智力',
      primary: ['技能威力', '暴擊'],
      secondary: ['快速技能', '廣域強化', '追擊'],
      defense: '傷害減少 ＞ 要害迴避',
      reason: '三元素循環全靠技能倍率打傷害，技能威力＋暴擊最穩，缺施法手感可補快速技能。'
    },
    {
      id: 'firemage', fam: 'mage', famTag: '🔥 魔法師系', name: '火焰術士', mainStat: '智力',
      primary: ['暴擊', '技能威力／廣域強化'],
      secondary: ['快速技能', '強擊強化'],
      defense: '傷害減少 ＞ 要害迴避',
      reason: '核心為大範圍火系核爆與過熱循環，暴擊搭配技能威力或廣域強化能最大化清場與王戰爆發。'
    },
    {
      id: 'icemage', fam: 'mage', famTag: '🔥 魔法師系', name: '冰霜術士', mainStat: '智力',
      primary: ['快速技能', '技能威力'],
      secondary: ['暴擊', '廣域強化'],
      defense: '傷害減少 ＞ 恢復力',
      reason: '兼顧法坦護盾、控場與持續循環，快速技能讓護盾與冰控無縫銜接，再補技能威力與減傷最安逸。'
    },
    {
      id: 'lightningmage', fam: 'mage', famTag: '🔥 魔法師系', name: '電擊術士', mainStat: '智力',
      primary: ['快速技能', '暴擊'],
      secondary: ['技能威力', '連擊強化'],
      defense: '傷害減少 ＞ 要害迴避',
      reason: '仰賴高頻技能節奏與過載循環，快速技能顯著改善施法與冷卻流暢度，搭配暴擊爆發亮眼。'
    },

    // 治癒師系
    {
      id: 'healer', fam: 'healer', famTag: '✨ 治癒師系', name: '治癒師', mainStat: '智力',
      primary: ['快速技能', '技能威力'],
      secondary: ['暴擊', '連擊強化'],
      defense: '恢復力 ／ 傷害減少',
      reason: '本作補量高度吃攻擊力與技能循環，武器／飾品洗快速技能＋技能威力可兼顧補量與溢補傷害，防具可搭恢復力。'
    },
    {
      id: 'priest', fam: 'healer', famTag: '✨ 治癒師系', name: '祭司', mainStat: '智力',
      primary: ['快速技能', '技能威力'],
      secondary: ['暴擊', '廣域強化'],
      defense: '恢復力 ／ 傷害減少',
      reason: '純補與神聖輔助最怕關鍵時刻斷補，快速技能優先縮短循環，技能威力同時拉升治療與神聖輸出。'
    },
    {
      id: 'monk', fam: 'healer', famTag: '✨ 治癒師系', name: '修道士', mainStat: '智力',
      primary: ['暴擊', '連擊強化'],
      secondary: ['技能威力', '快速攻擊', '快速技能'],
      defense: '傷害減少 ＞ 恢復力',
      reason: '近戰武僧能打能補、攻擊頻率高，暴擊＋連擊強化最大化近身連段輸出，防具選傷害減少站樁更穩。'
    },
    {
      id: 'dark-wizard', fam: 'healer', famTag: '✨ 治癒師系', name: '暗黑術士 (NEW)', mainStat: '智力',
      primary: ['暴擊', '追擊／技能威力'],
      secondary: ['連擊強化', '快速攻擊', '快速技能'],
      defense: '傷害減少 ＞ 恢復力',
      reason: 'S1 新職屬高輸出暗黑儀式系，核心吃追擊（S1 連鎖強化）、暴擊與技能威力，攻速／連擊亦可補位。'
    },

    // 吟遊系
    {
      id: 'bard', fam: 'bard', famTag: '🎵 吟遊系', name: '吟遊詩人', mainStat: '技巧',
      primary: ['快速技能', '暴擊'],
      secondary: ['技能威力', '連擊強化'],
      defense: '傷害減少 ＞ 恢復力',
      reason: '全隊 Buff 覆蓋率第一優先，快速技能縮短演奏循環，暴擊與技能威力同步補自身輸出。'
    },
    {
      id: 'musician', fam: 'bard', famTag: '🎵 吟遊系', name: '樂師', mainStat: '技巧',
      primary: ['暴擊', '技能威力'],
      secondary: ['快速技能', '連擊強化'],
      defense: '傷害減少 ＞ 要害迴避',
      reason: '偏向遠程豎琴輸出定位，暴擊＋技能威力提供最穩定 DPS，次選補快速技能改善手感。'
    },
    {
      id: 'dancer', fam: 'bard', famTag: '🎵 吟遊系', name: '舞者', mainStat: '技巧',
      primary: ['暴擊', '連擊強化'],
      secondary: ['追擊', '快速技能', '技能威力'],
      defense: '傷害減少 ＞ 要害迴避',
      reason: '高速近戰舞步段數極密，暴擊配連擊強化最能放大多段傷害，追擊作次選補上限。'
    },

    // 盜賊系
    {
      id: 'thief', fam: 'thief', famTag: '🗡️ 盜賊系', name: '盜賊', mainStat: '技巧',
      primary: ['暴擊', '連擊強化'],
      secondary: ['追擊', '技能威力', '快速技能'],
      defense: '傷害減少 ＞ 要害迴避',
      reason: '匕首高頻背刺與持續毒傷極易觸發連擊，暴擊＋連擊強化是暗殺輸出最穩雙有效詞條。'
    },
    {
      id: 'fighter', fam: 'thief', famTag: '🗡️ 盜賊系', name: '格鬥家', mainStat: '技巧',
      primary: ['快速技能', '暴擊'],
      secondary: ['強擊強化', '連擊強化', '技能威力'],
      defense: '傷害減少 ＞ 要害迴避',
      reason: '極度依賴連招不斷檔，快速技能（與冷卻）優先度極高；第二條配暴擊或強擊強化拉高重拳爆發。'
    },
    {
      id: 'dualblades', fam: 'thief', famTag: '🗡️ 盜賊系', name: '雙刀客', mainStat: '技巧',
      primary: ['暴擊', '連擊強化'],
      secondary: ['追擊', '快速攻擊', '快速技能'],
      defense: '傷害減少 ＞ 要害迴避',
      reason: '全遊戲最高攻速與多段斬擊代表，連擊強化幾乎全程常駐，配暴擊與追擊打滿極限秒傷。'
    }
  ];

  const AFFIX_MAP = {};
  AFFIX_LIST.forEach(item => { AFFIX_MAP[item.id] = item; });
  window.MABI_RUNE_AFFIX_BY_CLASS = AFFIX_MAP;

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Render 1-line synced affix recommendation banner inside the 10-slot Rune Simulator
  window.renderSimAffixHint = function (classId) {
    const box = document.getElementById('simAffixHint');
    if (!box) return;
    const item = AFFIX_MAP[classId];
    if (!item) {
      box.style.display = 'none';
      return;
    }
    box.style.display = 'flex';
    box.innerHTML =
      '<div style="flex:1 1 280px;line-height:1.55;">' +
        '<strong class="hl-gold">✨【' + esc(item.name) + '】符文重設稜鏡詞條推薦：</strong>' +
        '武器／飾品雙有效首選 <strong class="hl-cyan">' + esc(item.primary.join(' ＋ ')) + '</strong>' +
        '（次選：' + esc(item.secondary.join('、')) + '）｜防具／徽章生存詞條：<strong class="hl-emerald">' + esc(item.defense) + '</strong>' +
      '</div>' +
      '<a href="#runeAffixGuide" class="jump-btn" style="font-size:0.74rem;padding:4px 9px;min-height:28px;text-decoration:none;white-space:nowrap;">查看詞條詳解 ↑</a>';
  };

  function initAffixGuideUI() {
    const root = document.getElementById('runeAffixClassRoot');
    if (!root) return;

    let activeFam = 'all';

    function getPinnedId() {
      try { return localStorage.getItem('mabi_s1_main_class_v1') || ''; } catch (e) { return ''; }
    }

    function render() {
      const pinnedId = getPinnedId();
      const filtered = activeFam === 'main' && pinnedId
        ? AFFIX_LIST.filter(x => x.id === pinnedId)
        : (activeFam === 'all' ? AFFIX_LIST : AFFIX_LIST.filter(x => x.fam === activeFam));

      const tabsHtml =
        '<div class="pill-group" style="margin-bottom:10px;">' +
          '<span class="pill-group-lbl">篩選職業系：</span>' +
          (pinnedId ? '<button type="button" class="mini-pill-btn' + (activeFam === 'main' ? ' active' : '') + '" data-affix-fam="main">⭐ 只看本尊</button>' : '') +
          FAM_TABS.map(t =>
            '<button type="button" class="mini-pill-btn' + (activeFam === t.key ? ' active' : '') + '" data-affix-fam="' + t.key + '">' + esc(t.label) + '</button>'
          ).join('') +
        '</div>';

      const rowsHtml = filtered.map(item =>
        '<tr' + (pinnedId && item.id === pinnedId ? ' class="eg-row-hl"' : '') + '>' +
          '<td>' +
            '<strong style="color:var(--text-main);">' + (pinnedId && item.id === pinnedId ? '⭐ ' : '') + esc(item.name) + '</strong>' +
            (pinnedId && item.id === pinnedId ? ' <span class="ver-badge s1">本尊</span>' : '') + '<br>' +
            '<span style="font-size:0.73rem;color:var(--text-muted);">' + esc(item.famTag) + '・主屬 ' + esc(item.mainStat) + '</span>' +
          '</td>' +
          '<td>' +
            '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:4px;">' +
              item.primary.map(p => '<span class="affix-pill top">' + esc(p) + '</span>').join('') +
            '</div>' +
            '<div style="font-size:0.74rem;color:var(--text-muted);">次選：' + esc(item.secondary.join(' ／ ')) + '</div>' +
          '</td>' +
          '<td><strong class="hl-emerald" style="font-size:0.82rem;">' + esc(item.defense) + '</strong></td>' +
          '<td>' +
            '<div style="font-size:0.81rem;line-height:1.5;margin-bottom:5px;">' + esc(item.reason) + '</div>' +
            '<button type="button" class="cx-mini-link" data-affix-sim="' + esc(item.id) + '">🧪 帶入配裝模擬器 →</button>' +
          '</td>' +
        '</tr>'
      ).join('');

      root.innerHTML =
        tabsHtml +
        '<div class="table-wrap">' +
          '<table>' +
            '<thead>' +
              '<tr>' +
                '<th style="width:19%;">職業（主屬性）</th>' +
                '<th style="width:27%;">武器／飾品 畢業雙詞條</th>' +
                '<th style="width:17%;">防具／徽章生存</th>' +
                '<th style="width:37%;">推薦原因＆快速帶入</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table>' +
        '</div>';

      root.querySelectorAll('[data-affix-fam]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeFam = btn.getAttribute('data-affix-fam') || 'all';
          render();
        });
      });

      root.querySelectorAll('[data-affix-sim]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cid = btn.getAttribute('data-affix-sim');
          const sel = document.getElementById('simClassSelect');
          if (sel && cid) {
            sel.value = cid;
            sel.dispatchEvent(new Event('change'));
          }
          const simCard = document.getElementById('runeSimulatorCard');
          if (simCard) simCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    }

    window.addEventListener('mabi:mainclass-change', () => {
      if (activeFam === 'main' && !getPinnedId()) activeFam = 'all';
      render();
    });

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAffixGuideUI);
  } else {
    initAffixGuideUI();
  }
})();
