/* =====================================================================
   《瑪奇 Mobile》符文適用職業反查器（查這顆符文給誰用最好）
   支援 8★／7★／6★ 全量 625 顆符文：
   1. 直接比對 20 職業推薦流派（8★ 畢業 / 6★ 過渡）
   2. 自動對應同系列進階／過渡版本（例：7★ 解決者 ↔ 8★ 解決者+）
   3. 針對所有泛用／非主流符文，依效果標籤、屬性與缺陷衝突計算 20 職業契合度
   4. 與 10 槽配裝模擬器、職業攻略彈窗及全量符文圖鑑雙向連動
   ===================================================================== */
(function () {
  const norm = s => String(s || '').replace(/＋/g, '+').trim();
  const baseSeriesName = name => norm(name).replace(/\+$/, '');

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const SLOT_LABEL = {
    weapon: '🗡️ 武器',
    emblem: '🏅 徽章',
    armor: '🛡️ 防具',
    accessory: '💍 飾品'
  };

  function getRuneColorTier(r) {
    if (!r) return 'rune-s6-legend';
    if (r.star === 8) return r.rarity === '神話' ? 'rune-s8-mythic' : 'rune-s8-legend';
    if (r.star === 7 || r.rarity === '史詩') return 'rune-s7-epic';
    if (r.rarity === '獨特') return 'rune-s6-unique';
    if (r.rarity === '精英') return 'rune-s6-elite';
    return 'rune-s6-legend';
  }

  function getRarityClass(r) {
    if (!r) return 'rar-legend-6';
    if (r.star === 8 && r.rarity === '神話') return 'rar-mythic';
    if (r.star === 8) return 'rar-legend-8';
    if (r.star === 7 || r.rarity === '史詩') return 'rar-epic-7';
    if (r.rarity === '獨特') return 'rar-unique';
    if (r.rarity === '精英') return 'rar-elite';
    return 'rar-legend-6';
  }

  // 全 20 職業戰鬥特性權重（對齊 classes-data.js、MABI_BUILDS 與 rune-affix-guide.js）
  const CLASS_PROFILES = {
    warrior:       { roleShort: '劍盾坦／頂尖破防', dps: 2, strongHit: 3, multiHit: 1, followUp: 1, attackSpeed: 1, castSpeed: 1, cooldown: 2, crit: 2, breakGuard: 3, healSupport: 0, tank: 3, aoe: 1, ultimate: 1, lowResource: 0, fireDot: 0, shockDot: 0, iceDot: 0, poisonBleedDot: 1, darkMindDot: 0, genericDot: 0 },
    greatsword:    { roleShort: '雙手蓄力強擊',     dps: 3, strongHit: 3, multiHit: 0, followUp: 1, attackSpeed: 1, castSpeed: 1, cooldown: 1, crit: 3, breakGuard: 3, healSupport: 0, tank: 2, aoe: 2, ultimate: 2, lowResource: 1, fireDot: 0, shockDot: 0, iceDot: 0, poisonBleedDot: 1, darkMindDot: 0, genericDot: 0 },
    swordmaster:   { roleShort: '單手劍氣爆發',     dps: 3, strongHit: 2, multiHit: 2, followUp: 2, attackSpeed: 2, castSpeed: 1, cooldown: 1, crit: 3, breakGuard: 1, healSupport: 0, tank: 1, aoe: 1, ultimate: 3, lowResource: 1, fireDot: 0, shockDot: 0, iceDot: 0, poisonBleedDot: 1, darkMindDot: 0, genericDot: 0 },
    archer:        { roleShort: '短弓機動多段',     dps: 3, strongHit: 0, multiHit: 3, followUp: 3, attackSpeed: 2, castSpeed: 1, cooldown: 1, crit: 3, breakGuard: 1, healSupport: 0, tank: 0, aoe: 0, ultimate: 1, lowResource: 1, fireDot: 0, shockDot: 0, iceDot: 0, poisonBleedDot: 2, darkMindDot: 0, genericDot: 1 },
    crossbowman:   { roleShort: '連弩高頻單體爆發', dps: 3, strongHit: 1, multiHit: 3, followUp: 3, attackSpeed: 2, castSpeed: 1, cooldown: 1, crit: 3, breakGuard: 2, healSupport: 0, tank: 0, aoe: 1, ultimate: 2, lowResource: 1, fireDot: 1, shockDot: 1, iceDot: 0, poisonBleedDot: 1, darkMindDot: 0, genericDot: 1 },
    longbowman:    { roleShort: '長弓定點蓄力狙擊', dps: 3, strongHit: 3, multiHit: 0, followUp: 2, attackSpeed: 0, castSpeed: 2, cooldown: 1, crit: 3, breakGuard: 2, healSupport: 0, tank: 0, aoe: 1, ultimate: 2, lowResource: 0, fireDot: 0, shockDot: 0, iceDot: 0, poisonBleedDot: 1, darkMindDot: 0, genericDot: 0 },
    mage:          { roleShort: '三元素循環法師',   dps: 3, strongHit: 2, multiHit: 1, followUp: 1, attackSpeed: 0, castSpeed: 3, cooldown: 2, crit: 2, breakGuard: 2, healSupport: 0, tank: 0, aoe: 3, ultimate: 2, lowResource: 1, fireDot: 2, shockDot: 2, iceDot: 2, poisonBleedDot: 0, darkMindDot: 0, genericDot: 2 },
    firemage:      { roleShort: '火系範圍核爆',     dps: 3, strongHit: 2, multiHit: 1, followUp: 1, attackSpeed: 0, castSpeed: 3, cooldown: 2, crit: 3, breakGuard: 1, healSupport: 0, tank: 0, aoe: 3, ultimate: 3, lowResource: 2, fireDot: 3, shockDot: 0, iceDot: 0, poisonBleedDot: 0, darkMindDot: 0, genericDot: 2 },
    icemage:       { roleShort: '冰法控場法坦',     dps: 2, strongHit: 1, multiHit: 1, followUp: 0, attackSpeed: 0, castSpeed: 3, cooldown: 3, crit: 1, breakGuard: 1, healSupport: 2, tank: 3, aoe: 2, ultimate: 1, lowResource: 0, fireDot: 0, shockDot: 0, iceDot: 3, poisonBleedDot: 0, darkMindDot: 0, genericDot: 2 },
    lightningmage: { roleShort: '高頻過充電法傷',   dps: 3, strongHit: 1, multiHit: 2, followUp: 1, attackSpeed: 0, castSpeed: 3, cooldown: 3, crit: 3, breakGuard: 1, healSupport: 0, tank: 0, aoe: 2, ultimate: 2, lowResource: 2, fireDot: 0, shockDot: 3, iceDot: 0, poisonBleedDot: 0, darkMindDot: 0, genericDot: 2 },
    healer:        { roleShort: '全隊擴散補／溢補', dps: 1, strongHit: 0, multiHit: 1, followUp: 0, attackSpeed: 0, castSpeed: 3, cooldown: 3, crit: 1, breakGuard: 0, healSupport: 3, tank: 1, aoe: 1, ultimate: 1, lowResource: 0, fireDot: 0, shockDot: 0, iceDot: 0, poisonBleedDot: 0, darkMindDot: 1, genericDot: 1 },
    priest:        { roleShort: '純補／神聖護盾',   dps: 1, strongHit: 0, multiHit: 0, followUp: 0, attackSpeed: 0, castSpeed: 3, cooldown: 3, crit: 1, breakGuard: 0, healSupport: 3, tank: 1, aoe: 2, ultimate: 1, lowResource: 0, fireDot: 0, shockDot: 0, iceDot: 0, poisonBleedDot: 0, darkMindDot: 1, genericDot: 1 },
    monk:          { roleShort: '近戰武僧能打能補', dps: 2, strongHit: 1, multiHit: 3, followUp: 2, attackSpeed: 2, castSpeed: 2, cooldown: 2, crit: 2, breakGuard: 2, healSupport: 2, tank: 2, aoe: 1, ultimate: 2, lowResource: 1, fireDot: 0, shockDot: 0, iceDot: 0, poisonBleedDot: 0, darkMindDot: 0, genericDot: 1 },
    'dark-wizard': { roleShort: '暗黑侵蝕追擊法傷', dps: 3, strongHit: 1, multiHit: 2, followUp: 3, attackSpeed: 3, castSpeed: 3, cooldown: 2, crit: 3, breakGuard: 1, healSupport: 0, tank: 0, aoe: 2, ultimate: 3, lowResource: 3, fireDot: 0, shockDot: 0, iceDot: 0, poisonBleedDot: 0, darkMindDot: 3, genericDot: 3 },
    bard:          { roleShort: '旋律輔助全隊增益', dps: 1, strongHit: 0, multiHit: 1, followUp: 1, attackSpeed: 1, castSpeed: 3, cooldown: 3, crit: 2, breakGuard: 0, healSupport: 3, tank: 1, aoe: 1, ultimate: 1, lowResource: 0, fireDot: 0, shockDot: 0, iceDot: 0, poisonBleedDot: 0, darkMindDot: 2, genericDot: 1 },
    musician:      { roleShort: '豎琴弱化法傷輸出', dps: 3, strongHit: 1, multiHit: 2, followUp: 1, attackSpeed: 1, castSpeed: 2, cooldown: 2, crit: 3, breakGuard: 1, healSupport: 1, tank: 0, aoe: 1, ultimate: 2, lowResource: 1, fireDot: 0, shockDot: 0, iceDot: 0, poisonBleedDot: 0, darkMindDot: 3, genericDot: 2 },
    dancer:        { roleShort: '高速連段舞步輸出', dps: 3, strongHit: 0, multiHit: 3, followUp: 2, attackSpeed: 3, castSpeed: 1, cooldown: 2, crit: 3, breakGuard: 1, healSupport: 0, tank: 0, aoe: 1, ultimate: 2, lowResource: 1, fireDot: 0, shockDot: 0, iceDot: 0, poisonBleedDot: 1, darkMindDot: 0, genericDot: 1 },
    thief:         { roleShort: '匕首暗殺劇毒連擊', dps: 3, strongHit: 1, multiHit: 3, followUp: 2, attackSpeed: 2, castSpeed: 1, cooldown: 2, crit: 3, breakGuard: 1, healSupport: 0, tank: 0, aoe: 0, ultimate: 2, lowResource: 1, fireDot: 0, shockDot: 0, iceDot: 0, poisonBleedDot: 3, darkMindDot: 0, genericDot: 3 },
    fighter:       { roleShort: '拳套冷卻強擊連打', dps: 3, strongHit: 3, multiHit: 2, followUp: 1, attackSpeed: 1, castSpeed: 2, cooldown: 3, crit: 2, breakGuard: 2, healSupport: 0, tank: 2, aoe: 0, ultimate: 2, lowResource: 2, fireDot: 0, shockDot: 0, iceDot: 0, poisonBleedDot: 0, darkMindDot: 0, genericDot: 0 },
    dualblades:    { roleShort: '雙刀極限攻速連斬', dps: 3, strongHit: 0, multiHit: 3, followUp: 2, attackSpeed: 3, castSpeed: 1, cooldown: 1, crit: 3, breakGuard: 1, healSupport: 0, tank: 0, aoe: 1, ultimate: 2, lowResource: 2, fireDot: 0, shockDot: 0, iceDot: 0, poisonBleedDot: 2, darkMindDot: 0, genericDot: 1 }
  };

  // 熱門常查符文範例（無搜尋字時作為快速點選列）
  const HOT_PICK_NAMES = [
    '解決者+', '解決者', '無數軌跡', '大魔法師', '壓倒性力量', '執念+',
    '束縛+', '地獄', '粉碎', '角鬥士', '共鳴水晶', '細膩手法'
  ];

  function extractRuneSignals(r) {
    const eff = String(r.effect || '') + ' ' + String(r.fullText || '');
    const tags = new Set(r.tags || []);
    const stKeys = Object.keys(r.st || {}).concat(Object.keys(r.mx || {}));
    const flKeys = Object.keys(r.fl || {});
    const defectIdx = eff.indexOf('缺陷');
    const posTextRaw = defectIdx >= 0 ? eff.slice(0, defectIdx) : eff;
    // 移除符文自身的觸發冷卻註記（如「(冷卻:10秒)」「（冷卻時間:90秒）」），避免誤判為「減冷卻」效果
    const posText = posTextRaw.replace(/[（(][^）)]*冷卻[^）)]*[）)]/g, '');
    const negText = defectIdx >= 0 ? eff.slice(defectIdx) : '';

    const signals = []; // { trait, weight, reason }
    const addSig = (trait, weight, reason) => {
      const existing = signals.find(s => s.trait === trait);
      if (existing) {
        if (weight > existing.weight) { existing.weight = weight; existing.reason = reason; }
      } else {
        signals.push({ trait, weight, reason });
      }
    };

    // 特定元素／持續傷害細分
    let hasSpecificDot = false;
    if (/灼傷|火焰|燃燒/.test(posText)) { addSig('fireDot', 4.5, '灼傷／火系持續傷相性高'); hasSpecificDot = true; }
    if (/感電|閃電|雷電|觸電/.test(posText)) { addSig('shockDot', 4.5, '感電／雷系循環相性高'); hasSpecificDot = true; }
    if (/冰結|凍傷|冰霜|寒氣|冰凍/.test(posText)) { addSig('iceDot', 4.5, '冰結／冰霜控場相性高'); hasSpecificDot = true; }
    if (/劇毒|中毒|毒素|出血|流血/.test(posText)) { addSig('poisonBleedDot', 4.2, '毒傷／出血持續傷相性高'); hasSpecificDot = true; }
    if (/恐懼|精神|詛咒|侵蝕|暗黑/.test(posText)) { addSig('darkMindDot', 4.2, '恐懼／精神持續傷相性高'); hasSpecificDot = true; }
    if (!hasSpecificDot && (/持續傷害/.test(posText) || (!r.hasDefect && tags.has('持續傷害')))) {
      addSig('genericDot', 3.4, '持續傷害（DoT）覆蓋率高');
    }

    // 核心戰鬥機制（有缺陷符文時以正向文案與正向屬性為準，不吃入缺陷觸發之誤標籤）
    if (/強擊|蓄力/.test(posText) || stKeys.some(k => k.includes('強擊')) || (!r.hasDefect && tags.has('強擊'))) {
      addSig('strongHit', 3.8, '單發高倍率吃滿強擊加成');
    }
    if (/連擊|多段攻擊|連段/.test(posText) || stKeys.some(k => k.includes('連擊')) || (!r.hasDefect && tags.has('連擊'))) {
      addSig('multiHit', 3.8, '高頻多段攻擊易觸發連擊');
    }
    if (/追擊|追加打擊/.test(posText) || stKeys.some(k => k.includes('追加')) || (!r.hasDefect && tags.has('追加打擊'))) {
      addSig('followUp', 4.0, '高頻輸出吃滿追擊連鎖');
    }
    if (/攻擊速度|基本攻擊|普通攻擊/.test(posText) || stKeys.some(k => k.includes('攻速')) || (!r.hasDefect && tags.has('攻擊速度'))) {
      addSig('attackSpeed', 3.4, '吃重攻速與普攻節奏');
    }
    if (/施法|詠唱|快速技能|技能使用速度|蓄力速度/.test(posText) || stKeys.some(k => k.includes('技能速度')) || (!r.hasDefect && tags.has('技能速度'))) {
      addSig('castSpeed', 3.5, '縮短施法／蓄力與技能循環');
    }
    if (/冷卻時間.*(?:減少|縮短|恢復|重設)|重設冷卻|冷卻恢復速度/.test(posText) || stKeys.some(k => k.includes('冷卻'))) {
      addSig('cooldown', 3.5, '仰賴冷卻縮減維持技能循環');
    }
    if (/無防備|破防/.test(posText) || stKeys.some(k => k.includes('無防備') || k.includes('破防')) || (!r.hasDefect && tags.has('無防備'))) {
      addSig('breakGuard', 3.8, '擅長破防與無防備窗口爆發');
    }
    if (/隊友|治療|護盾|保護膜|恢復隊友|全隊|友軍/.test(posText) || (!r.hasDefect && tags.has('恢復輔助') && !/體力恢復|生命.*恢復/.test(posText))) {
      addSig('healSupport', 4.2, '治療／護盾與團隊輔助契合');
    }
    if (/傷害減少|防禦力增加|挑釁|承受傷害減少|最大生命.*增加/.test(posText) || (!r.hasDefect && tags.has('生存') && !/恢復/.test(posText))) {
      addSig('tank', 3.0, '前線承傷與生存續航需求高');
    }
    if (/範圍|廣域|周圍敵人|多名敵人/.test(posText)) {
      addSig('aoe', 2.8, '大範圍／多目標清場輸出佳');
    }
    if (tags.has('絕招') || tags.has('覺醒') || /絕招|覺醒/.test(posText)) {
      addSig('ultimate', 2.6, '覺醒／絕招窗口爆發增幅佳');
    }
    if (/持有資源低於|資源低於|消耗資源|資源恢復/.test(posText)) {
      addSig('lowResource', 3.2, '高耗能循環易觸發低資源條件');
    }
    if (tags.has('暴擊率') || tags.has('暴擊傷害') || /暴擊/.test(posText)) {
      addSig('crit', 2.4, '暴擊期望增幅顯著');
    }

    const isPureUniversalDps =
      signals.length === 0 ||
      signals.every(s => s.trait === 'crit' || s.trait === 'ultimate');

    if (tags.has('攻擊力') || tags.has('增傷') || /攻擊力|傷害增加|造成.*傷害/.test(posText)) {
      addSig('dps', isPureUniversalDps ? 3.0 : 1.5, '泛用攻擊／增傷面板收益高');
    }

    // 缺陷衝突檢查
    const conflicts = []; // { trait, minTraitLevel, warnText }
    if (r.hasDefect || negText) {
      if (/多段攻擊.*減少|連擊.*減少/.test(negText) || flKeys.some(k => k.includes('連擊'))) {
        conflicts.push({ trait: 'multiHit', minTraitLevel: 3, warnText: '缺陷會降低多段／連擊傷害' });
      }
      if (/強擊.*減少/.test(negText) || flKeys.some(k => k.includes('強擊'))) {
        conflicts.push({ trait: 'strongHit', minTraitLevel: 3, warnText: '缺陷會降低強擊傷害' });
      }
      if (/攻擊速度.*減少/.test(negText) || flKeys.some(k => k.includes('攻速'))) {
        conflicts.push({ trait: 'attackSpeed', minTraitLevel: 3, warnText: '缺陷會降低攻速節奏' });
      }
      if (/技能.*速度.*減少|冷卻.*增加/.test(negText)) {
        conflicts.push({ trait: 'castSpeed', minTraitLevel: 3, warnText: '缺陷拖慢技能施放／循環' });
      }
      if (/承受.*傷害增加|防禦力.*減少|最大生命.*減少/.test(negText)) {
        conflicts.push({ trait: 'tank', minTraitLevel: 3, warnText: '缺陷降低承傷容錯，坦克慎用' });
      }
      if (/恢復.*減少|治療.*減少/.test(negText)) {
        conflicts.push({ trait: 'healSupport', minTraitLevel: 3, warnText: '缺陷會影響補量／恢復效益' });
      }
    }

    // 判定定位標籤
    let archetypeTag = '✨ 特定機制相性推薦';
    if (signals.some(s => s.trait === 'healSupport') && !signals.some(s => s.trait === 'dps' && s.weight >= 3)) {
      archetypeTag = '💚 輔助／治療與護盾向';
    } else if (signals.some(s => s.trait === 'tank') && signals.length <= 2 && !signals.some(s => s.trait === 'strongHit' || s.trait === 'multiHit' || s.trait === 'followUp')) {
      archetypeTag = '🛡️ 前線坦度／生存續航向';
    } else if (isPureUniversalDps && conflicts.length === 0) {
      archetypeTag = '🌐 全輸出職業泛用';
    } else if (conflicts.length > 0) {
      archetypeTag = '⚖️ 高效益但具特定缺陷（需避開衝突流派）';
    }

    return { signals, conflicts, isPureUniversalDps, archetypeTag };
  }

  function initRuneReverseLookup() {
    const root = document.getElementById('runeReverseLookupRoot');
    if (!root) return;

    const runes = Array.isArray(window.MABI_RUNES) ? window.MABI_RUNES : [];
    const classes = Array.isArray(window.MABI_CLASSES) ? window.MABI_CLASSES : [];
    const builds = window.MABI_BUILDS || {};
    if (!runes.length || !classes.length) return;

    const runeById = {};
    const classById = {};
    classes.forEach(c => { classById[c.id] = c; });
    runes.forEach(r => { runeById[r.id] = r; });

    // 建立索引：直接採用、同系列採用、同系列星級兄弟
    const directUsesByRuneId = {};
    const seriesUsesByKey = {};
    const siblingsByKey = {};

    const rarRank = { '神話': 5, '傳說': 4, '史詩': 3, '獨特': 2, '精英': 1 };

    runes.forEach(r => {
      const sk = r.slot + '::' + baseSeriesName(r.name);
      (siblingsByKey[sk] = siblingsByKey[sk] || []).push(r);
    });
    Object.values(siblingsByKey).forEach(arr => {
      arr.sort((a, b) => (b.star - a.star) || ((rarRank[b.rarity] || 0) - (rarRank[a.rarity] || 0)) || (a.season === 'S1' ? -1 : 1));
    });

    Object.entries(builds).forEach(([cid, list]) => {
      (list || []).forEach(b => {
        const ids = [b.weaponId, b.emblemId, ...(b.armorIds || []), ...(b.accessoryIds || [])].filter(Boolean);
        ids.forEach(id => {
          const r = runeById[id];
          if (!r) return;
          const entry = { cid, tier: b.tier || 8, title: b.title || '', styleTag: b.styleTag || '', refRune: r };
          (directUsesByRuneId[id] = directUsesByRuneId[id] || []).push(entry);
          const sk = r.slot + '::' + baseSeriesName(r.name);
          (seriesUsesByKey[sk] = seriesUsesByKey[sk] || []).push(entry);
        });
      });
    });

    // 為每顆符文計算熱門排序權重（供瀏覽雲端使用）
    const usageCountOf = r => {
      const d = (directUsesByRuneId[r.id] || []).length;
      const s = (seriesUsesByKey[r.slot + '::' + baseSeriesName(r.name)] || []).length;
      return d * 3 + s;
    };

    function analyzeRune(r) {
      const sk = r.slot + '::' + baseSeriesName(r.name);
      const siblings = (siblingsByKey[sk] || []).filter(x => x.id !== r.id);

      // Case A: 職業專屬飾品符文
      if (r.jobId) {
        const cls = classById[r.jobId];
        const directList = (directUsesByRuneId[r.id] || []).filter(u => u.cid === r.jobId);
        const seriesList = (seriesUsesByKey[sk] || []).filter(u => u.cid === r.jobId && u.refRune.id !== r.id);
        return {
          isExclusive: true,
          exclusiveClass: cls || { id: r.jobId, name: r.job || r.jobId },
          directList,
          seriesList,
          siblings,
          archetypeTag: '🎯 職業專屬限定（僅 ' + (cls ? cls.name : (r.job || r.jobId)) + ' 可裝備）'
        };
      }

      // Case B: 泛用符文（武器／徽章／防具／共通飾品）
      const directByClass = new Map();
      (directUsesByRuneId[r.id] || []).forEach(u => {
        if (!directByClass.has(u.cid)) directByClass.set(u.cid, []);
        directByClass.get(u.cid).push(u);
      });
      const directClasses = Array.from(directByClass.entries()).map(([cid, uses]) => {
        uses.sort((a, b) => (b.tier - a.tier));
        return { cid, cls: classById[cid], uses, has8: uses.some(u => u.tier === 8), has6: uses.some(u => u.tier === 6) };
      }).filter(x => x.cls).sort((a, b) => (b.has8 - a.has8) || (b.uses.length - a.uses.length));

      const seriesByClass = new Map();
      (seriesUsesByKey[sk] || []).forEach(u => {
        if (directByClass.has(u.cid)) return;
        if (u.refRune.id === r.id) return;
        if (!seriesByClass.has(u.cid)) seriesByClass.set(u.cid, []);
        seriesByClass.get(u.cid).push(u);
      });
      const seriesClasses = Array.from(seriesByClass.entries()).map(([cid, uses]) => {
        uses.sort((a, b) => (b.refRune.star - a.refRune.star) || (b.tier - a.tier));
        return { cid, cls: classById[cid], uses, refRune: uses[0].refRune };
      }).filter(x => x.cls).sort((a, b) => (b.refRune.star - a.refRune.star) || (b.uses.length - a.uses.length));

      const { signals, conflicts, isPureUniversalDps, archetypeTag } = extractRuneSignals(r);

      const alreadySet = new Set([...directByClass.keys(), ...seriesByClass.keys()]);
      const synergyList = [];
      const cautionList = [];

      classes.forEach(cls => {
        const prof = CLASS_PROFILES[cls.id];
        if (!prof) return;

        // 先檢查缺陷衝突
        const hitConflicts = conflicts.filter(cf => (prof[cf.trait] || 0) >= cf.minTraitLevel);
        if (hitConflicts.length > 0) {
          if (!alreadySet.has(cls.id)) {
            cautionList.push({
              cid: cls.id,
              cls,
              roleShort: prof.roleShort,
              warns: hitConflicts.map(cf => cf.warnText)
            });
          }
          return;
        }

        if (alreadySet.has(cls.id)) return;

        // 計算機制契合分
        let score = 0;
        const reasons = [];
        signals.forEach(sig => {
          const val = prof[sig.trait] || 0;
          if (val > 0) {
            score += val * sig.weight;
            if (val >= 2) reasons.push({ score: val * sig.weight, text: sig.reason });
          }
        });
        // 若帶有高缺陷減少多段傷害（如角鬥士），額外加分給不吃多段的單發強擊職
        if (conflicts.some(c => c.trait === 'multiHit') && (prof.multiHit || 0) === 0 && (prof.strongHit || 0) >= 2) {
          score += 6;
          reasons.unshift({ score: 99, text: '單發蓄力型不受多段缺陷影響' });
        }
        if (conflicts.some(c => c.trait === 'strongHit') && (prof.strongHit || 0) === 0 && (prof.multiHit || 0) >= 2) {
          score += 5;
          reasons.unshift({ score: 99, text: '高頻多段型不受強擊缺陷影響' });
        }

        reasons.sort((a, b) => b.score - a.score);
        if (score > 0) {
          synergyList.push({
            cid: cls.id,
            cls,
            roleShort: prof.roleShort,
            score,
            reasons: reasons.slice(0, 2).map(x => x.text)
          });
        }
      });

      synergyList.sort((a, b) => b.score - a.score);
      // 保留明顯高契合的前 6 職（至少達最高分 68%）
      const topScore = synergyList[0] ? synergyList[0].score : 0;
      const synergyTop = synergyList
        .filter((x, idx) => idx < 6 && x.score >= topScore * 0.68)
        .slice(0, directClasses.length + seriesClasses.length >= 6 ? 4 : 6);

      return {
        isExclusive: false,
        directClasses,
        seriesClasses,
        synergyTop,
        cautionList: cautionList.slice(0, 5),
        siblings,
        isPureUniversalDps,
        archetypeTag
      };
    }

    // UI 狀態
    let searchKw = '';
    let filterStar = 'all';
    let filterSlot = 'all';
    let selectedRuneId = '';
    let autoSelectBestOnSearch = false;
    let isComposing = false;
    let cloudLimit = 28;

    // 預設挑選一顆最具代表性的符文（解決者+）
    const defaultRune = runes.find(r => r.name === '解決者+' && r.star === 8) || runes[0];
    if (defaultRune) selectedRuneId = defaultRune.id;

    // 熱門快捷符文 IDs
    const hotRuneIds = HOT_PICK_NAMES
      .map(nm => runes.find(r => r.name === nm))
      .filter(Boolean)
      .map(r => r.id);

    // 固定外殼（輸入框不重建，中文輸入法不中斷）
    root.innerHTML =
      '<div class="rl-controls">' +
        '<div class="cx-search-row">' +
          '<input type="text" id="rlSearchInput" class="search-box" style="margin-bottom:0;flex:1 1 260px;" placeholder="🔍 輸入剛打到的符文名稱（如：解決者、粉碎、角鬥士、無數軌跡、束縛、壓倒性力量）..." aria-label="反查符文適合哪些職業" />' +
          '<button type="button" id="rlClearBtn" class="reset-btn" style="display:none;min-height:42px;padding:0 12px;flex-shrink:0;" aria-label="清除符文搜尋">✕ 清除</button>' +
        '</div>' +
        '<div class="sub-filter-bar" style="margin-top:8px;margin-bottom:0;">' +
          '<div class="pill-group" id="rlStarBtns">' +
            '<span class="pill-group-lbl">星級：</span>' +
            '<button type="button" class="mini-pill-btn active" data-rl-star="all">全部</button>' +
            '<button type="button" class="mini-pill-btn" data-rl-star="8" data-rstar="8">★8</button>' +
            '<button type="button" class="mini-pill-btn" data-rl-star="7" data-rstar="7">★7 粉</button>' +
            '<button type="button" class="mini-pill-btn" data-rl-star="6" data-rstar="6">★6</button>' +
          '</div>' +
          '<div class="pill-group" id="rlSlotBtns">' +
            '<span class="pill-group-lbl">部位：</span>' +
            '<button type="button" class="mini-pill-btn active" data-rl-slot="all">全部部位</button>' +
            '<button type="button" class="mini-pill-btn" data-rl-slot="weapon">🗡️ 武器</button>' +
            '<button type="button" class="mini-pill-btn" data-rl-slot="emblem">🏅 徽章</button>' +
            '<button type="button" class="mini-pill-btn" data-rl-slot="armor">🛡️ 防具</button>' +
            '<button type="button" class="mini-pill-btn" data-rl-slot="accessory">💍 飾品</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div id="rlDynBody"></div>';

    const searchInput = document.getElementById('rlSearchInput');
    const clearBtn = document.getElementById('rlClearBtn');
    const dynBody = document.getElementById('rlDynBody');

    function syncClearBtn() {
      if (clearBtn) clearBtn.style.display = searchKw.trim() ? 'inline-flex' : 'none';
    }

    function getFilteredRunes() {
      const kw = norm(searchKw).toLowerCase();
      let list = runes.filter(r => {
        if (filterStar !== 'all' && String(r.star) !== filterStar) return false;
        if (filterSlot !== 'all' && r.slot !== filterSlot) return false;
        if (!kw) return true;
        const blob = (r.name + ' ' + (r.orig || '') + ' ' + (r.job || '') + ' ' + (r.effect || '') + ' ' + (r.tags || []).join(' ')).toLowerCase();
        return blob.includes(kw);
      });

      if (kw) {
        const rankMatch = r => {
          const rn = norm(r.name).toLowerCase();
          const bn = baseSeriesName(r.name).toLowerCase();
          if (rn === kw || bn === kw) return 0;
          if (rn.startsWith(kw)) return 1;
          if (rn.includes(kw)) return 2;
          if ((r.job || '').toLowerCase().includes(kw)) return 3;
          return 4;
        };
        list = list.slice().sort((a, b) =>
          (rankMatch(a) - rankMatch(b)) ||
          (b.star - a.star) ||
          ((rarRank[b.rarity] || 0) - (rarRank[a.rarity] || 0)) ||
          (usageCountOf(b) - usageCountOf(a))
        );
      } else {
        list = list.slice().sort((a, b) =>
          (usageCountOf(b) - usageCountOf(a)) ||
          (b.star - a.star) ||
          ((rarRank[b.rarity] || 0) - (rarRank[a.rarity] || 0))
        );
      }
      return list;
    }

    function renderClassCard(cid, cls, badgeHtml, subLine, runeId, tone) {
      const toneCls = tone ? (' rl-cls-' + tone) : '';
      return '<div class="rl-class-item' + toneCls + '">' +
        '<div class="rl-class-top">' +
          '<div>' +
            '<strong class="rl-class-name">' + esc(cls.name) + '</strong> ' +
            '<span class="rl-class-fam">' + esc((CLASS_PROFILES[cid] && CLASS_PROFILES[cid].roleShort) || cls.famLabel || '') + '</span>' +
          '</div>' +
          '<div class="rl-class-badges">' + badgeHtml + '</div>' +
        '</div>' +
        (subLine ? '<div class="rl-class-reason">' + subLine + '</div>' : '') +
        '<div class="rl-class-actions">' +
          '<button type="button" class="rl-act-btn primary" data-rl-equip-cid="' + esc(cid) + '" data-rl-equip-rid="' + esc(runeId) + '">🧪 裝入此職模擬器</button>' +
          '<button type="button" class="rl-act-btn" data-rl-open-cls="' + esc(cid) + '">📖 職業攻略</button>' +
        '</div>' +
      '</div>';
    }

    function render() {
      syncClearBtn();
      const filtered = getFilteredRunes();
      const kw = norm(searchKw).toLowerCase();

      let hasSelection = true;
      if (kw) {
        if (filtered.length > 0) {
          const curIn = filtered.some(r => r.id === selectedRuneId);
          if (autoSelectBestOnSearch || !curIn) {
            selectedRuneId = filtered[0].id;
          }
        } else {
          hasSelection = false;
        }
      } else if (!selectedRuneId || !runeById[selectedRuneId]) {
        selectedRuneId = filtered[0] ? filtered[0].id : '';
        if (!selectedRuneId) hasSelection = false;
      } else if (!filtered.some(r => r.id === selectedRuneId) && filtered.length > 0) {
        selectedRuneId = filtered[0].id;
      }
      autoSelectBestOnSearch = false;

      // 符合候選切換條（打字有多顆結果時，或同系列有多星級時一眼切換）
      const candBarHtml = (kw && filtered.length > 1)
        ? '<div class="alt-quick-chips" style="margin-top:10px;">' +
            '<span class="pill-group-lbl" style="align-self:center;">符合符文（' + filtered.length + ' 顆，點擊切換）：</span>' +
            filtered.slice(0, 10).map(r => {
              const act = r.id === selectedRuneId ? ' active' : '';
              const tierTxt = getRuneColorTier(r) + '-txt';
              return '<button type="button" class="rl-cand-pill' + act + '" data-rl-pick="' + esc(r.id) + '">' +
                '<span class="' + tierTxt + '">' + esc(r.name) + ' ★' + r.star + '</span>' +
                '<span class="rl-cand-slot">' + (r.slot === 'weapon' ? '武' : r.slot === 'emblem' ? '徽' : r.slot === 'armor' ? '防' : '飾') + '</span>' +
              '</button>';
            }).join('') +
          '</div>'
        : '';

      let detailHtml = '';
      if (!hasSelection || !runeById[selectedRuneId]) {
        detailHtml =
          '<div class="cx-detail-card" id="rlDetailCard" style="text-align:center;color:var(--text-muted);font-size:0.86rem;">' +
            '找不到符合「<strong style="color:var(--text-main);">' + esc(searchKw) + '</strong>」的符文，請確認名稱或放寬星級／部位篩選。' +
          '</div>';
      } else {
        const r = runeById[selectedRuneId];
        const res = analyzeRune(r);
        const tierCls = getRuneColorTier(r);
        const rarCls = getRarityClass(r);
        const defectBadge = r.hasDefect ? '<span class="rar-tag rar-defect">有缺陷</span>' : '';

        // 同系列其他星級快速切換（例如 7★ 解決者 ↔ 8★ 解決者+）
        const siblingHtml = res.siblings.length
          ? '<div class="rl-sibling-bar">' +
              '<span class="rl-sib-lbl">同系列其他星級：</span>' +
              res.siblings.map(s =>
                '<button type="button" class="rl-cand-pill" data-rl-pick="' + esc(s.id) + '">' +
                  '<span class="' + getRuneColorTier(s) + '-txt">' + esc(s.name) + ' ★' + s.star + '</span>' +
                  '<span class="rl-cand-slot">' + esc(s.rarity + ' ' + s.season) + '</span>' +
                '</button>'
              ).join('') +
            '</div>'
          : '';

        let bodySections = '';

        if (res.isExclusive) {
          const cid = res.exclusiveClass.id;
          const cls = classById[cid] || res.exclusiveClass;
          let statusBadges = '<span class="rl-tier-pill direct">專屬限定</span>';
          let reasonLines = [];
          if (r.skillSlot) reasonLines.push('強化技能槽：<strong>' + esc(r.skillSlot) + '</strong>');
          if (res.directList.length) {
            statusBadges += res.directList.map(u => '<span class="rl-tier-pill t' + u.tier + '">★' + u.tier + ' 推薦流派採用</span>').join('');
            reasonLines.push('直接收錄於推薦配裝：' + res.directList.map(u => '「' + esc(u.title) + '」').join('、'));
          } else if (res.seriesList.length) {
            const ref = res.seriesList[0].refRune;
            statusBadges += '<span class="rl-tier-pill series">同系列 ★' + ref.star + ' 推薦流派</span>';
            reasonLines.push('同系列「' + esc(ref.name) + ' ★' + ref.star + '」為推薦流派採用，此顆可作該流派對應星級版本使用。');
          } else {
            statusBadges += '<span class="rl-tier-pill alt">支線技能流派</span>';
            reasonLines.push('屬於「' + esc(cls.name) + '」之專屬支線技能符文，若欲特化該技能可自由於模擬器替換測試。');
          }

          bodySections =
            '<div class="cx-sub-box rl-group-direct">' +
              '<div class="cx-sub-title" style="color:var(--accent-gold);">🎯 專屬限定職業（僅此職業可裝備）</div>' +
              '<div class="rl-class-grid">' +
                renderClassCard(cid, cls, statusBadges, reasonLines.join('<br>'), r.id, 'direct') +
              '</div>' +
            '</div>';
        } else {
          // 1. 直接採用
          if (res.directClasses.length) {
            bodySections +=
              '<div class="cx-sub-box rl-group-direct">' +
                '<div class="cx-sub-title" style="color:var(--accent-gold);">🏆 流派核心推薦・直接採用（' + res.directClasses.length + ' 職）</div>' +
                '<div class="rl-class-grid">' +
                  res.directClasses.map(item => {
                    const badges = [];
                    if (item.has8) badges.push('<span class="rl-tier-pill t8">★8 畢業流派</span>');
                    if (item.has6) badges.push('<span class="rl-tier-pill t6">★6 過渡流派</span>');
                    const titles = [...new Set(item.uses.map(u => '「' + esc(u.title) + '」'))].slice(0, 2).join('、');
                    return renderClassCard(item.cid, item.cls, badges.join(''), '採用流派：' + titles, r.id, 'direct');
                  }).join('') +
                '</div>' +
              '</div>';
          }

          // 2. 同系列進階／過渡適用
          if (res.seriesClasses.length) {
            bodySections +=
              '<div class="cx-sub-box rl-group-series">' +
                '<div class="cx-sub-title" style="color:var(--accent-cyan);">🔄 同系列進階／過渡適用（' + res.seriesClasses.length + ' 職）</div>' +
                '<div class="rl-class-grid">' +
                  res.seriesClasses.map(item => {
                    const ref = item.refRune;
                    const relation = r.star < ref.star
                      ? '可作 <strong>' + esc(ref.name) + ' ★' + ref.star + '</strong> 之 ★' + r.star + ' 過渡平替'
                      : (r.star > ref.star
                        ? '為 <strong>' + esc(ref.name) + ' ★' + ref.star + '</strong> 之 ★' + r.star + ' 進階升級版'
                        : '同系列「' + esc(ref.name) + ' ★' + ref.star + '」版本替換');
                    const badge = '<span class="rl-tier-pill series">對應 ★' + ref.star + ' ' + esc(ref.name) + '</span>';
                    return renderClassCard(item.cid, item.cls, badge, relation, r.id, 'series');
                  }).join('') +
                '</div>' +
              '</div>';
          }

          // 3. 機制高度契合
          if (res.synergyTop.length) {
            const synTitle = (res.directClasses.length || res.seriesClasses.length)
              ? '✨ 其他機制契合職業（可用作替代／備選，' + res.synergyTop.length + ' 職）'
              : (res.isPureUniversalDps
                ? '✨ 泛用輸出契合職業（全輸出職皆可用，優先推薦以下 ' + res.synergyTop.length + ' 職）'
                : '✨ 機制高度契合推薦職業（' + res.synergyTop.length + ' 職）');
            bodySections +=
              '<div class="cx-sub-box rl-group-synergy">' +
                '<div class="cx-sub-title" style="color:var(--accent-emerald);">' + synTitle + '</div>' +
                '<div class="rl-class-grid">' +
                  res.synergyTop.map(item => {
                    const badge = '<span class="rl-tier-pill synergy">機制高契合</span>';
                    const reason = item.reasons.length ? item.reasons.join(' ・ ') : '數值與定位相性良好';
                    return renderClassCard(item.cid, item.cls, badge, esc(reason), r.id, 'synergy');
                  }).join('') +
                '</div>' +
              '</div>';
          }

          // 4. 缺陷衝突提醒
          if (res.cautionList.length) {
            bodySections +=
              '<div class="cx-sub-box rl-group-caution">' +
                '<div class="cx-sub-title" style="color:var(--accent-rose);">⚠️ 缺陷衝突提醒（以下職業不建議優先裝備）</div>' +
                '<div class="rl-caution-row">' +
                  res.cautionList.map(c =>
                    '<span class="rl-caution-chip"><strong>' + esc(c.cls.name) + '</strong>：' + esc(c.warns[0]) + '</span>'
                  ).join('') +
                '</div>' +
              '</div>';
          }
        }

        // 總結一句話 ＋ 本尊職業快速判斷
        let mainBadgeHtml = '';
        try {
          const pinnedMain = localStorage.getItem('mabi_s1_main_class_v1') || '';
          if (pinnedMain && classById[pinnedMain]) {
            const mCls = classById[pinnedMain];
            const inDirect = (res.directClasses || []).some(x => x.cid === pinnedMain) || (res.isExclusive && res.exclusiveClass && res.exclusiveClass.id === pinnedMain);
            const inSeries = (res.seriesClasses || []).some(x => x.cid === pinnedMain);
            const inSyn = (res.synergyTop || []).some(x => x.cid === pinnedMain);
            const inWarn = (res.cautionList || []).some(x => x.cls && x.cls.id === pinnedMain);
            if (inDirect) {
              mainBadgeHtml = '<div class="rl-main-verdict ok">⭐ <strong>本尊（' + esc(mCls.name) + '）直接採用此符文！</strong>可直接點下方按鈕帶入模擬器。</div>';
            } else if (inSeries) {
              mainBadgeHtml = '<div class="rl-main-verdict ok">⭐ <strong>本尊（' + esc(mCls.name) + '）同系列過渡／進階適用！</strong></div>';
            } else if (inWarn) {
              mainBadgeHtml = '<div class="rl-main-verdict warn">⚠️ <strong>本尊（' + esc(mCls.name) + '）有缺陷衝突提醒</strong>，不建議優先裝備。</div>';
            } else if (inSyn) {
              mainBadgeHtml = '<div class="rl-main-verdict mid">⭐ <strong>本尊（' + esc(mCls.name) + '）機制契合</strong>，可作為替代備選。</div>';
            }
          }
        } catch (e) {}

        let summaryTxt = '';
        if (res.isExclusive) {
          summaryTxt = '此符文為「' + esc(res.exclusiveClass.name) + '」專屬飾品符文，僅限該職業裝備。';
        } else {
          const parts = [];
          if (res.directClasses.length) parts.push('<strong>' + res.directClasses.length + ' 個職業</strong>推薦流派直接採用');
          if (res.seriesClasses.length) parts.push('<strong>' + res.seriesClasses.length + ' 個職業</strong>同系列過渡／進階適用');
          if (res.synergyTop.length) parts.push('<strong>' + res.synergyTop.length + ' 個職業</strong>機制高度契合');
          summaryTxt = parts.length ? ('綜合分析：' + parts.join('，') + '。') : '屬於通用機能型符文，可依實際關卡需求補位。';
        }

        detailHtml =
          candBarHtml +
          '<div class="cx-detail-card rl-detail-card" id="rlDetailCard">' +
            '<div class="rl-rune-banner ' + tierCls + '">' +
              '<div class="rl-banner-top">' +
                '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:7px;">' +
                  '<strong class="' + tierCls + '-txt" style="font-size:1.08rem;">' + esc(r.name) + ' ★' + r.star + '</strong>' +
                  '<span class="rar-tag ' + rarCls + '">' + esc(r.rarity + ' ' + r.season) + '</span>' +
                  '<span class="r-tag">' + (SLOT_LABEL[r.slot] || r.slot) + '</span>' +
                  defectBadge +
                '</div>' +
                '<span class="rl-archetype-badge">' + esc(res.archetypeTag) + '</span>' +
              '</div>' +
              '<div class="rl-banner-effect">' + esc(r.effect) + '</div>' +
              '<div class="rl-banner-summary">' + summaryTxt + '</div>' +
              mainBadgeHtml +
              siblingHtml +
            '</div>' +
            bodySections +
          '</div>';
      }

      // 下方快捷符文雲（未搜尋時顯示熱門常查＋依採用度排序；搜尋時顯示全部符合結果）
      const cloudList = (!kw && filterStar === 'all' && filterSlot === 'all')
        ? hotRuneIds.map(id => runeById[id]).filter(Boolean).concat(
            filtered.filter(r => !hotRuneIds.includes(r.id))
          )
        : filtered;
      const shownCloud = cloudList.slice(0, cloudLimit);
      const remCloud = cloudList.length - shownCloud.length;

      const cloudTitle = kw
        ? '符合搜尋之符文（共 ' + filtered.length + ' 顆，點擊切換反查）：'
        : '熱門常查＆推薦常用符文（共 ' + filtered.length + ' 顆，點擊直接反查適用職業）：';

      const cloudHtml =
        '<div style="margin:12px 0 6px;font-size:0.82rem;color:var(--accent-cyan);font-weight:700;">' + cloudTitle + '</div>' +
        '<div class="rl-cloud">' +
          shownCloud.map(r => {
            const act = r.id === selectedRuneId ? ' active' : '';
            const tierTxt = getRuneColorTier(r) + '-txt';
            return '<button type="button" class="rl-cand-pill' + act + '" data-rl-pick="' + esc(r.id) + '">' +
              '<span class="' + tierTxt + '">' + esc(r.name) + ' ★' + r.star + '</span>' +
              '<span class="rl-cand-slot">' + (r.slot === 'weapon' ? '武' : r.slot === 'emblem' ? '徽' : r.slot === 'armor' ? '防' : '飾') + '</span>' +
            '</button>';
          }).join('') +
        '</div>' +
        (remCloud > 0
          ? '<div class="load-more-wrap"><button type="button" class="load-more-btn" id="rlLoadMoreBtn">顯示更多符文（還有 ' + remCloud + ' 顆）</button></div>'
          : '');

      dynBody.innerHTML = detailHtml + cloudHtml;

      // 綁定動態互動
      dynBody.querySelectorAll('[data-rl-pick]').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedRuneId = btn.getAttribute('data-rl-pick');
          render();
          const box = document.getElementById('rlDetailCard');
          if (box) box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      });

      dynBody.querySelectorAll('[data-rl-equip-cid]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cid = btn.getAttribute('data-rl-equip-cid');
          const rid = btn.getAttribute('data-rl-equip-rid');
          if (typeof window.MABI_EQUIP_RUNE_TO_CLASS_SIM === 'function') {
            window.MABI_EQUIP_RUNE_TO_CLASS_SIM(cid, rid);
          }
        });
      });

      dynBody.querySelectorAll('[data-rl-open-cls]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cid = btn.getAttribute('data-rl-open-cls');
          if (typeof window.MABI_OPEN_CLASS_BY_ID === 'function') {
            window.MABI_OPEN_CLASS_BY_ID(cid);
          }
        });
      });

      const moreBtn = document.getElementById('rlLoadMoreBtn');
      if (moreBtn) {
        moreBtn.addEventListener('click', () => {
          cloudLimit += 36;
          render();
        });
      }
    }

    // 綁定輸入框（含中文組字保護）
    searchInput.addEventListener('compositionstart', () => { isComposing = true; });
    searchInput.addEventListener('compositionend', () => {
      isComposing = false;
      searchKw = searchInput.value;
      autoSelectBestOnSearch = true;
      cloudLimit = 28;
      render();
    });
    searchInput.addEventListener('input', () => {
      if (isComposing) return;
      searchKw = searchInput.value;
      autoSelectBestOnSearch = true;
      cloudLimit = 28;
      render();
    });

    clearBtn.addEventListener('click', () => {
      searchKw = '';
      searchInput.value = '';
      autoSelectBestOnSearch = false;
      cloudLimit = 28;
      render();
      searchInput.focus();
    });

    root.querySelectorAll('#rlStarBtns button').forEach(btn => {
      btn.addEventListener('click', () => {
        filterStar = btn.getAttribute('data-rl-star');
        root.querySelectorAll('#rlStarBtns button').forEach(b => b.classList.toggle('active', b === btn));
        cloudLimit = 28;
        render();
      });
    });

    root.querySelectorAll('#rlSlotBtns button').forEach(btn => {
      btn.addEventListener('click', () => {
        filterSlot = btn.getAttribute('data-rl-slot');
        root.querySelectorAll('#rlSlotBtns button').forEach(b => b.classList.toggle('active', b === btn));
        cloudLimit = 28;
        render();
      });
    });

    // 提供外部呼叫（從全量符文圖鑑任一卡片一鍵跳轉反查）
    window.MABI_REVERSE_LOOKUP_RUNE = function (runeId) {
      if (!runeById[runeId]) return;
      searchKw = '';
      searchInput.value = '';
      filterStar = 'all';
      filterSlot = 'all';
      root.querySelectorAll('#rlStarBtns button').forEach(b => b.classList.toggle('active', b.getAttribute('data-rl-star') === 'all'));
      root.querySelectorAll('#rlSlotBtns button').forEach(b => b.classList.toggle('active', b.getAttribute('data-rl-slot') === 'all'));
      selectedRuneId = runeId;
      render();
      const card = document.getElementById('runeReverseLookupCard') || document.getElementById('rlDetailCard');
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    // 供測試驗證匯出
    window.__MABI_ANALYZE_RUNE = analyzeRune;

    window.addEventListener('mabi:mainclass-change', () => render());

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRuneReverseLookup);
  } else {
    initRuneReverseLookup();
  }
})();
