/* =====================================================================
   《瑪奇 Mobile》生活採購與週常備料工具模組 (life-planners.js)
   1. 🍳 料理 NPC 採購分單規劃器（支援 1～6 角色、週限購 30/NPC 拆分、金幣估算、中間加工與自採清單）
   2. 📋 每週任務佈告欄備料＆獎勵彙整器（支援 1～6 角色、117 張卷軸原料展開、16 項加工細項與獎勵總計）
   資料來源：星月酒館（starmoon.game-db.tw）與本站 crafting-data.js
   ===================================================================== */
(function () {
  const COOK_PLAN_KEY = 'mabi_s1_cooking_plan_v1';
  const MISSION_KEY = 'mabi_s1_mission_board_v1';
  const norm = s => String(s || '').replace(/＋/g, '+').trim();

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function ico(name, sizeCls) {
    return typeof window.MABI_ITEM_ICON === 'function' ? window.MABI_ITEM_ICON(name, sizeCls) : '';
  }

  function fmtNum(n) {
    return Number(n || 0).toLocaleString('zh-TW');
  }

  // NPC 食材商店清單（每帳號每週每 NPC 單項限購 30；依城鎮標記對應色系）
  const NPC_COOKING_SHOPS = [
    { town: '堤爾克那', cls: 'town-tir', npc: '凱琳', item: '肉', price: 250, cap: 30, gatherable: true },
    { town: '堤爾克那', cls: 'town-tir', npc: '凱琳', item: '鹽', price: 1000, cap: 30 },
    { town: '堤爾克那', cls: 'town-tir', npc: '凱琳', item: '糖', price: 1200, cap: 30 },
    { town: '堤爾克那', cls: 'town-tir', npc: '凱琳', item: '高麗菜', price: 800, cap: 30, gatherable: true },
    { town: '堤爾克那', cls: 'town-tir', npc: '凱琳', item: '食用油', price: 1200, cap: 30 },

    { town: '杜巴頓', cls: 'town-dunbarton', npc: '格莉娜', item: '肉', price: 250, cap: 30, gatherable: true },
    { town: '杜巴頓', cls: 'town-dunbarton', npc: '格莉娜', item: '鹽', price: 1000, cap: 30 },
    { town: '杜巴頓', cls: 'town-dunbarton', npc: '格莉娜', item: '糖', price: 1200, cap: 30 },
    { town: '杜巴頓', cls: 'town-dunbarton', npc: '格莉娜', item: '高麗菜', price: 800, cap: 30, gatherable: true },
    { town: '杜巴頓', cls: 'town-dunbarton', npc: '格莉娜', item: '食用油', price: 1200, cap: 30 },
    { town: '杜巴頓', cls: 'town-dunbarton', npc: '格莉娜', item: '大蒜', price: 1200, cap: 30 },
    { town: '杜巴頓', cls: 'town-dunbarton', npc: '格莉娜', item: '胡椒', price: 2000, cap: 30 },
    { town: '杜巴頓', cls: 'town-dunbarton', npc: '格莉娜', item: '檸檬', price: 3000, cap: 30 },
    { town: '杜巴頓', cls: 'town-dunbarton', npc: '格莉娜', item: '番茄', price: 6800, cap: 30 },
    { town: '杜巴頓', cls: 'town-dunbarton', npc: '格莉娜', item: '蘆筍', price: 10000, cap: 30 },
    { town: '杜巴頓', cls: 'town-dunbarton', npc: '格莉娜', item: '豌豆', price: 10000, cap: 30 },

    { town: '庫漢', cls: 'town-colhen', npc: '康納', item: '肉', price: 250, cap: 30, gatherable: true },
    { town: '庫漢', cls: 'town-colhen', npc: '康納', item: '草莓', price: 1200, cap: 30 },
    { town: '庫漢', cls: 'town-colhen', npc: '康納', item: '胡椒', price: 2000, cap: 30 },
    { town: '庫漢', cls: 'town-colhen', npc: '康納', item: '番茄', price: 6800, cap: 30 },
    { town: '庫漢', cls: 'town-colhen', npc: '康納', item: '蘆筍', price: 10000, cap: 30 },
    { town: '庫漢', cls: 'town-colhen', npc: '康納', item: '豌豆', price: 10000, cap: 30 },

    { town: '班克爾', cls: 'town-bangor', npc: '珍妮佛', item: '肉', price: 250, cap: 30, gatherable: true },
    { town: '班克爾', cls: 'town-bangor', npc: '珍妮佛', item: '清淡的肉', price: 400, cap: 30, gatherable: true },
    { town: '班克爾', cls: 'town-bangor', npc: '珍妮佛', item: '貝類', price: 600, cap: 30, gatherable: true },
    { town: '班克爾', cls: 'town-bangor', npc: '珍妮佛', item: '鹽', price: 1000, cap: 30 },
    { town: '班克爾', cls: 'town-bangor', npc: '珍妮佛', item: '辣椒粉', price: 3000, cap: 30 },
    { town: '班克爾', cls: 'town-bangor', npc: '珍妮佛', item: '大蒜', price: 1200, cap: 30 },
    { town: '班克爾', cls: 'town-bangor', npc: '珍妮佛', item: '檸檬', price: 3000, cap: 30 },
    { town: '班克爾', cls: 'town-bangor', npc: '珍妮佛', item: '白蘿蔔', price: 10000, cap: 30 },

    { town: '艾明馬夏', cls: 'town-emain', npc: '佛瑞哲', item: '鹽', price: 1000, cap: 30 },
    { town: '艾明馬夏', cls: 'town-emain', npc: '佛瑞哲', item: '糖', price: 1200, cap: 30 },
    { town: '艾明馬夏', cls: 'town-emain', npc: '佛瑞哲', item: '食用油', price: 1200, cap: 30 },
    { town: '艾明馬夏', cls: 'town-emain', npc: '佛瑞哲', item: '辣椒粉', price: 3000, cap: 30 },
    { town: '艾明馬夏', cls: 'town-emain', npc: '佛瑞哲', item: '胡椒', price: 2000, cap: 30 },
    { town: '艾明馬夏', cls: 'town-emain', npc: '佛瑞哲', item: '咖哩粉', price: 3500, cap: 30, note: '生活分數 7,000+' },
    { town: '艾明馬夏', cls: 'town-emain', npc: '佛瑞哲', item: '麵粉', price: 600, cap: 30, intermediate: true, note: '生活分數 7,000+' },
    { town: '艾明馬夏', cls: 'town-emain', npc: '佛瑞哲', item: '鮮奶油', price: 1100, cap: 30, intermediate: true, note: '生活分數 7,000+' },

    { town: '艾明馬夏', cls: 'town-emain', npc: '高登', item: '肉', price: 250, cap: 30, gatherable: true },
    { town: '艾明馬夏', cls: 'town-emain', npc: '高登', item: '清淡的肉', price: 400, cap: 30, gatherable: true },
    { town: '艾明馬夏', cls: 'town-emain', npc: '高登', item: '大蒜', price: 1200, cap: 30 },
    { town: '艾明馬夏', cls: 'town-emain', npc: '高登', item: '草莓', price: 1200, cap: 30 },
    { town: '艾明馬夏', cls: 'town-emain', npc: '高登', item: '檸檬', price: 3000, cap: 30 },
    { town: '艾明馬夏', cls: 'town-emain', npc: '高登', item: '白蘿蔔', price: 10000, cap: 30 },
    { town: '艾明馬夏', cls: 'town-emain', npc: '高登', item: '番茄', price: 6800, cap: 30 },
    { town: '艾明馬夏', cls: 'town-emain', npc: '高登', item: '胡蘿蔔', price: 4200, cap: 30 },
    { town: '艾明馬夏', cls: 'town-emain', npc: '高登', item: '生薑', price: 7300, cap: 30 }
  ];

  // 別名對照（碗豆 / 豌豆、貝殼 / 貝類）
  const ITEM_ALIAS = { '碗豆': '豌豆', '貝殼': '貝類' };
  const canonName = s => {
    const n = norm(s);
    return ITEM_ALIAS[n] || n;
  };

  // 每週任務佈告欄（1 角色完整基準：117 張卷軸）
  const MISSION_BOARD_DATA = {
    scrollsPerChar: 117,
    rawGroups: [
      { cat: '日常採集', items: [['雞蛋', 45], ['蜘蛛網', 30], ['裝水的瓶子', 90], ['牛奶', 30], ['蘋果', 60]] },
      { cat: '伐木', items: [['樹枝', 45], ['高級原木+', 96]] },
      { cat: '採礦', items: [['鐵礦石', 60]] },
      { cat: '採藥', items: [['藥草', 105], ['血紅藥草', 60], ['箭花', 60], ['魔力藥草', 60], ['咻咻蘑菇', 60]] },
      { cat: '剪羊毛', items: [['羊毛', 60]] },
      { cat: '收割', items: [['小麥', 30], ['玉米', 30], ['黃豆', 30], ['稻米', 30]] },
      { cat: '鋤地', items: [['石塊', 90], ['馬鈴薯', 90], ['洋蔥', 30], ['貝類', 180], ['防風草', 30], ['高麗菜', 15], ['南瓜', 30]] },
      { cat: '加工半成品', items: [['合金鋼錠', 18], ['鋼錠', 84], ['木材+', 24], ['皮革+', 42], ['高級皮革', 18], ['布料+', 12], ['高級布料', 18], ['美乃滋', 15]] },
      { cat: 'NPC／其他', items: [['分解的裝備零件', 300], ['鍊金術碎屑', 300], ['肉', 60], ['糖', 60], ['檸檬', 60], ['鹽', 15], ['峽谷的魔力石', 6]] }
    ],
    craftSteps: [
      { cat: '鍛造', name: '新月佩劍', qty: 6, ings: [['鋼錠', 12], ['皮革+', 12]] },
      { cat: '木工', name: '重型弩', qty: 6, ings: [['木材+', 12], ['鋼錠', 12]] },
      { cat: '魔法工藝', name: '蓮華治癒魔杖', qty: 6, ings: [['木材+', 12], ['鋼錠', 12]] },
      { cat: '重甲', name: '鎖甲靴', qty: 6, ings: [['鋼錠', 12], ['皮革+', 6]] },
      { cat: '重甲', name: '鱗甲靴S', qty: 6, ings: [['合金鋼錠', 18], ['皮革+', 12]] },
      { cat: '輕甲', name: '厚皮甲靴', qty: 6, ings: [['皮革+', 12], ['鋼錠', 6]] },
      { cat: '輕甲', name: '皮甲靴S', qty: 6, ings: [['高級皮革', 18], ['鋼錠', 12]] },
      { cat: '布衣', name: '厚布戰鬥服鞋子', qty: 6, ings: [['布料+', 12], ['鋼錠', 6]] },
      { cat: '布衣', name: '戰鬥服鞋子S', qty: 6, ings: [['高級布料', 18], ['鋼錠', 12]] },
      { cat: '料理', name: '煎蛋', qty: 15, ings: [['雞蛋', 15], ['鹽', 15]] },
      { cat: '料理', name: '蘋果汁', qty: 15, ings: [['蘋果', 60], ['藥草', 30], ['裝水的瓶子', 15], ['糖', 30]] },
      { cat: '料理', name: '蒸蛤蜊', qty: 15, ings: [['貝類', 150], ['裝水的瓶子', 75], ['檸檬', 60], ['藥草', 45]] },
      { cat: '料理', name: '烤整顆馬鈴薯', qty: 15, ings: [['馬鈴薯', 60], ['藥草', 30], ['糖', 30]] },
      { cat: '料理', name: '美乃滋炒肉', qty: 15, ings: [['肉', 60], ['高麗菜', 15], ['美乃滋', 15]] },
      { cat: '手工藝', name: '專業營火套組', qty: 9, ings: [['樹枝', 45], ['高級原木+', 36], ['石塊', 90]] },
      { cat: '手工藝', name: '魔法榴彈部件', qty: 30, ings: [['分解的裝備零件', 300], ['魔力藥草', 60], ['峽谷的魔力石', 6], ['鍊金術碎屑', 300]] }
    ],
    rewards: {
      charExp: 244014,
      gold: 39300,
      lifeExps: [
        ['料理經驗', 3381], ['鋤地經驗', 2772], ['收割經驗', 2259], ['手工藝經驗', 1710],
        ['日常採集經驗', 1701], ['採集藥草經驗', 1701], ['重甲製作經驗', 1635], ['輕甲製作經驗', 1635],
        ['布衣製作經驗', 1635], ['鍛造技術經驗', 1023], ['木工經驗', 1023], ['魔法工藝經驗', 1023],
        ['伐木經驗', 843], ['剪羊毛經驗', 675], ['採礦經驗', 513]
      ],
      boxes: [
        ['杜巴頓改良型材料箱', 21], ['庫漢改良型材料箱', 18], ['堤爾克那普及型材料箱', 18],
        ['艾明馬夏普及型材料箱', 12], ['艾明馬夏改良型材料箱', 9], ['杜巴頓普及型材料箱', 9],
        ['庫漢普及型材料箱', 9], ['班克爾普及型材料箱', 9], ['堤爾克那改良型材料箱', 9],
        ['班克爾改良型材料箱', 3]
      ]
    }
  };

  // =====================================================================
  // 1. 🍳 料理 NPC 採購分單規劃器
  // =====================================================================
  function initCookingPlanner() {
    const root = document.getElementById('cookingPlannerRoot');
    if (!root) return;

    const allRecipes = Array.isArray(window.MABI_RECIPES) ? window.MABI_RECIPES : [];
    const cookRecipes = allRecipes.filter(r => r.cat === 'cooking');
    const recipeByNorm = {};
    allRecipes.forEach(r => {
      const k = canonName(r.name);
      if (!recipeByNorm[k]) recipeByNorm[k] = r;
    });

    // Build NPC lookup by canonical item name
    const shopsByItem = {};
    NPC_COOKING_SHOPS.forEach(s => {
      const k = canonName(s.item);
      (shopsByItem[k] = shopsByItem[k] || []).push(s);
    });

    let state = {
      chars: 1,
      buyIntermediates: true, // 優先向佛瑞哲買麵粉、鮮奶油
      ignoreGatherable: true, // 忽略可自採食材（肉、高麗菜、貝類、清淡的肉）
      search: '',
      plan: {} // recipeId -> batches
    };
    try {
      const saved = JSON.parse(localStorage.getItem(COOK_PLAN_KEY) || 'null');
      if (saved && typeof saved === 'object') {
        state = { ...state, ...saved, plan: (saved.plan && typeof saved.plan === 'object') ? saved.plan : {} };
      }
    } catch (e) {}

    function persist() {
      try { localStorage.setItem(COOK_PLAN_KEY, JSON.stringify(state)); } catch (e) {}
    }

    function applyBarterPreset() {
      // 高 CP 料理以物易物 7 日份常用組合
      const presets = [
        ['炒蔬菜', 14],
        ['奶油醬牛排', 7],
        ['蘋果鮮奶油蛋糕', 7],
        ['鱸魚辣魚湯', 1],
        ['沙威瑪', 21]
      ];
      state.plan = {};
      presets.forEach(([name, qty]) => {
        const hit = cookRecipes.find(r => canonName(r.name) === canonName(name));
        if (hit) state.plan[hit.id] = qty;
      });
      persist();
      render();
    }

    function computePlan() {
      const npcNeed = {};      // canonItem -> total qty needed from NPC
      const interCraft = {};   // canonItem -> { name, needQty, batches, produced, fac }
      const gatherRaw = {};    // canonItem -> { name, qty }
      const plannedList = [];

      function walkIng(rawName, needQty, visited) {
        const k = canonName(rawName);
        const shops = shopsByItem[k] || [];
        const hasNpc = shops.length > 0;
        const isGatherNpc = hasNpc && shops.every(s => s.gatherable);
        const isInterNpc = hasNpc && shops.every(s => s.intermediate);
        const subRcp = recipeByNorm[k];

        // 1. 可向 NPC 購買且符合設定
        if (hasNpc) {
          if (isInterNpc) {
            if (state.buyIntermediates) {
              npcNeed[k] = (npcNeed[k] || 0) + needQty;
              return;
            }
          } else if (isGatherNpc) {
            if (!state.ignoreGatherable) {
              npcNeed[k] = (npcNeed[k] || 0) + needQty;
              return;
            }
          } else {
            npcNeed[k] = (npcNeed[k] || 0) + needQty;
            return;
          }
        }

        // 2. 若為可加工半成品（如麵粉、鮮奶油未勾選購買，或美乃滋／起司等）
        if (subRcp && !visited.has(k)) {
          const nextV = new Set(visited);
          nextV.add(k);
          const batches = Math.ceil(needQty / Math.max(1, subRcp.out || 1));
          if (!interCraft[k]) {
            interCraft[k] = { name: subRcp.name, needQty: 0, batches: 0, produced: 0, fac: subRcp.fac || subRcp.sub };
          }
          interCraft[k].needQty += needQty;
          interCraft[k].batches += batches;
          interCraft[k].produced += batches * (subRcp.out || 1);
          (subRcp.ings || []).forEach(ing => walkIng(ing.n, ing.q * batches, nextV));
          return;
        }

        // 3. 最底層需自採／非 NPC 購買原料
        if (!gatherRaw[k]) gatherRaw[k] = { name: rawName, qty: 0 };
        gatherRaw[k].qty += needQty;
      }

      Object.entries(state.plan).forEach(([rid, bRaw]) => {
        const batches = Math.max(0, Math.floor(Number(bRaw) || 0));
        if (!batches) return;
        const rcp = cookRecipes.find(r => r.id === rid);
        if (!rcp) return;
        plannedList.push({ rcp, batches, outTotal: batches * (rcp.out || 1) });
        const visited = new Set([canonName(rcp.name)]);
        (rcp.ings || []).forEach(ing => walkIng(ing.n, ing.q * batches, visited));
      });

      // Allocate NPC purchases respecting 30 * chars per NPC per item
      const npcOrders = {}; // npcKey -> { town, cls, npc, rows: [], subGold: 0 }
      const overflowList = [];
      let totalGold = 0;

      Object.entries(npcNeed).forEach(([k, qty]) => {
        const shops = shopsByItem[k] || [];
        let rem = qty;
        shops.forEach(s => {
          if (rem <= 0) return;
          const capTotal = s.cap * state.chars;
          const take = Math.min(rem, capTotal);
          if (take > 0) {
            const key = s.town + '｜' + s.npc;
            if (!npcOrders[key]) npcOrders[key] = { town: s.town, cls: s.cls, npc: s.npc, rows: [], subGold: 0 };
            const cost = take * s.price;
            npcOrders[key].rows.push({
              item: s.item, qty: take, capTotal, price: s.price, cost, note: s.note || ''
            });
            npcOrders[key].subGold += cost;
            totalGold += cost;
            rem -= take;
          }
        });
        if (rem > 0) {
          overflowList.push({ item: k, shortage: rem });
        }
      });

      return {
        plannedList,
        npcOrders: Object.values(npcOrders),
        overflowList,
        totalGold,
        interList: Object.values(interCraft),
        gatherList: Object.values(gatherRaw).sort((a, b) => b.qty - a.qty)
      };
    }

    function render() {
      const res = computePlan();
      const kw = norm(state.search).toLowerCase();
      const filteredCook = cookRecipes.filter(r => {
        if (!kw) return true;
        return norm(r.name + ' ' + r.ings.map(i => i.n).join(' ')).toLowerCase().includes(kw);
      });

      const plannedSummaryHtml = res.plannedList.length
        ? '<div class="lp-planned-chips">' +
            res.plannedList.map(p =>
              '<span class="lp-plan-chip">' +
                ico(p.rcp.name, 'sm') + '<strong>' + esc(p.rcp.name) + '</strong> ×' + p.outTotal + '（' + p.batches + '批）' +
                '<button type="button" class="lp-chip-x" data-cp-set="' + esc(p.rcp.id) + '" data-cp-val="0" aria-label="移除">✕</button>' +
              '</span>'
            ).join('') +
          '</div>'
        : '<div style="font-size:0.81rem;color:var(--text-muted);margin:6px 0;">尚未挑選任何料理；點選下方料理「＋1 / ＋7」，或點擊「🔥 套用以物易物一週套組」快速試算。</div>';

      const npcSectionHtml = res.npcOrders.length
        ? '<div class="lp-npc-grid">' +
            res.npcOrders.map(g =>
              '<div class="lp-npc-card">' +
                '<div class="lp-npc-head">' +
                  '<strong class="' + g.cls + '">' + esc(g.town) + '｜' + esc(g.npc) + '</strong>' +
                  '<span class="hl-gold" style="font-size:0.8rem;font-weight:800;">' + fmtNum(g.subGold) + ' G</span>' +
                '</div>' +
                '<ul class="clean-list" style="margin-top:5px;">' +
                  g.rows.map(rw =>
                    '<li>' + ico(rw.item) + '<strong>' + esc(rw.item) + '</strong> ×' + rw.qty + ' <span style="color:var(--text-muted);font-size:0.75rem;">（上限 ' + rw.capTotal + '｜' + fmtNum(rw.cost) + ' G' + (rw.note ? '・' + esc(rw.note) : '') + '）</span></li>'
                  ).join('') +
                '</ul>' +
              '</div>'
            ).join('') +
          '</div>' +
          (res.overflowList.length
            ? '<div class="callout warn" style="margin-top:8px;margin-bottom:0;padding:8px 11px;"><strong>⚠️ 超出 ' + state.chars + ' 角色全區 NPC 週限購額度：</strong>' +
                res.overflowList.map(o => esc(o.item) + ' 尚缺 ×' + o.shortage).join('、') + '（可增加分身採購數或分週分批製作）。</div>'
            : '')
        : '<div style="font-size:0.8rem;color:var(--text-muted);">目前計畫不需向 NPC 採購食材。</div>';

      const interHtml = res.interList.length
        ? '<div class="cx-base-grid">' +
            res.interList.map(x =>
              '<div class="cx-base-chip">' +
                '<span>' + ico(x.name) + '<strong>' + esc(x.name) + '</strong> <span class="hl-cyan">×' + x.needQty + '</span> <span style="font-size:0.72rem;color:var(--text-muted);">(' + x.batches + '批)</span></span>' +
                '<button type="button" class="cx-mini-link craft" style="padding:1px 6px;min-height:22px;font-size:0.7rem;" data-lp-codex="' + esc(x.name) + '">📖</button>' +
              '</div>'
            ).join('') +
          '</div>'
        : '<div style="font-size:0.8rem;color:var(--text-muted);">無需額外前置加工半成品。</div>';

      const gatherHtml = res.gatherList.length
        ? '<div class="cx-base-grid">' +
            res.gatherList.map(g =>
              '<div class="cx-base-chip">' +
                '<span>' + ico(g.name) + '<strong>' + esc(g.name) + '</strong> <span class="hl-gold">×' + g.qty + '</span></span>' +
                '<button type="button" class="cx-mini-link rev" style="padding:1px 6px;min-height:22px;font-size:0.7rem;" data-lp-mat="' + esc(g.name) + '">📖</button>' +
              '</div>'
            ).join('') +
          '</div>'
        : '<div style="font-size:0.8rem;color:var(--text-muted);">無需額外自採原物料。</div>';

      root.innerHTML =
        '<div class="lp-toolbar">' +
          '<div class="pill-group" style="margin:0;">' +
            '<span class="pill-group-lbl">👥 採購角色數：</span>' +
            [1, 2, 3, 4, 5, 6].map(n =>
              '<button type="button" class="mini-pill-btn' + (state.chars === n ? ' active' : '') + '" data-cp-chars="' + n + '">' + n + ' 角</button>'
            ).join('') +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">' +
            '<label class="lp-chk-lbl"><input type="checkbox" id="cpBuyInterChk"' + (state.buyIntermediates ? ' checked' : '') + ' /> 優先買佛瑞哲麵粉／鮮奶油</label>' +
            '<label class="lp-chk-lbl"><input type="checkbox" id="cpIgnGatherChk"' + (state.ignoreGatherable ? ' checked' : '') + ' /> 肉／高麗菜／貝類改自採</label>' +
            '<button type="button" class="mini-pill-btn active" id="cpPresetBarterBtn">🔥 套用以物易物一週套組</button>' +
            '<button type="button" class="mini-pill-btn" id="cpClearBtn">🗑️ 清空</button>' +
          '</div>' +
        '</div>' +
        plannedSummaryHtml +
        (res.plannedList.length
          ? '<div class="lp-result-grid">' +
              '<div class="cx-sub-box">' +
                '<div class="cx-sub-title">🛒 ① NPC 週限購分單（合計預估 <span class="hl-gold">' + fmtNum(res.totalGold) + ' G</span>）</div>' +
                npcSectionHtml +
              '</div>' +
              '<div class="lp-side-col">' +
                '<div class="cx-sub-box" style="margin-bottom:10px;">' +
                  '<div class="cx-sub-title">⚒️ ② 需先加工的中間半成品</div>' +
                  interHtml +
                '</div>' +
                '<div class="cx-sub-box">' +
                  '<div class="cx-sub-title">🌿 ③ 需自採／非 NPC 購買原料</div>' +
                  gatherHtml +
                '</div>' +
              '</div>' +
            '</div>'
          : '') +
        '<div style="display:flex;gap:6px;align-items:center;margin:12px 0 8px;">' +
          '<input type="text" id="cpSearchInp" class="search-box" style="margin-bottom:0;font-size:16px;flex:1 1 auto;" value="' + esc(state.search) + '" placeholder="🔍 篩選 45 道料理名稱或食材（例：牛排、炒蔬菜、蛋糕、鱸魚）..." aria-label="篩選料理配方" />' +
        '</div>' +
        '<div class="lp-recipe-grid">' +
          filteredCook.map(r => {
            const cur = Number(state.plan[r.id] || 0);
            return '<div class="lp-rcp-row' + (cur > 0 ? ' active' : '') + '">' +
              '<div class="lp-rcp-info">' +
                ico(r.name) + '<strong>' + esc(r.name) + '</strong> <span style="font-size:0.74rem;color:var(--text-muted);">(' + esc(r.fac || '料理台') + ')</span>' +
                '<div style="font-size:0.74rem;color:var(--text-muted);">' + r.ings.map(i => ico(i.n, 'sm') + esc(i.n) + '×' + i.q).join('、') + '</div>' +
              '</div>' +
              '<div class="lp-qty-ctrl">' +
                '<button type="button" class="p675-qbtn" data-cp-delta="' + esc(r.id) + '" data-cp-d="-1">－</button>' +
                '<span class="lp-qty-val">' + cur + '</span>' +
                '<button type="button" class="p675-qbtn" data-cp-delta="' + esc(r.id) + '" data-cp-d="1">＋1</button>' +
                '<button type="button" class="p675-qbtn" data-cp-delta="' + esc(r.id) + '" data-cp-d="7">＋7</button>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>';

      // Bind events
      root.querySelectorAll('[data-cp-chars]').forEach(b => {
        b.addEventListener('click', () => {
          state.chars = Number(b.getAttribute('data-cp-chars')) || 1;
          persist();
          render();
        });
      });
      const buyChk = document.getElementById('cpBuyInterChk');
      if (buyChk) buyChk.addEventListener('change', () => { state.buyIntermediates = buyChk.checked; persist(); render(); });
      const ignChk = document.getElementById('cpIgnGatherChk');
      if (ignChk) ignChk.addEventListener('change', () => { state.ignoreGatherable = ignChk.checked; persist(); render(); });
      const preBtn = document.getElementById('cpPresetBarterBtn');
      if (preBtn) preBtn.addEventListener('click', applyBarterPreset);
      const clrBtn = document.getElementById('cpClearBtn');
      if (clrBtn) clrBtn.addEventListener('click', () => { state.plan = {}; persist(); render(); });

      root.querySelectorAll('[data-cp-set]').forEach(b => {
        b.addEventListener('click', () => {
          const rid = b.getAttribute('data-cp-set');
          const v = Number(b.getAttribute('data-cp-val')) || 0;
          if (v <= 0) delete state.plan[rid];
          else state.plan[rid] = v;
          persist();
          render();
        });
      });
      root.querySelectorAll('[data-cp-delta]').forEach(b => {
        b.addEventListener('click', () => {
          const rid = b.getAttribute('data-cp-delta');
          const d = Number(b.getAttribute('data-cp-d')) || 0;
          const next = Math.max(0, Math.min(999, (Number(state.plan[rid]) || 0) + d));
          if (next <= 0) delete state.plan[rid];
          else state.plan[rid] = next;
          persist();
          render();
        });
      });

      const sInp = document.getElementById('cpSearchInp');
      if (sInp) {
        let comp = false;
        sInp.addEventListener('compositionstart', () => { comp = true; });
        sInp.addEventListener('compositionend', () => { comp = false; state.search = sInp.value; render(); });
        sInp.addEventListener('input', () => {
          if (comp) return;
          state.search = sInp.value;
          const pos = sInp.selectionStart;
          render();
          const newInp = document.getElementById('cpSearchInp');
          if (newInp) { newInp.focus(); try { newInp.setSelectionRange(pos, pos); } catch (e) {} }
        });
      }

      root.querySelectorAll('[data-lp-codex]').forEach(b => {
        b.addEventListener('click', () => {
          if (window.MABI_JUMP_CODEX) window.MABI_JUMP_CODEX(b.getAttribute('data-lp-codex'), 'product');
        });
      });
      root.querySelectorAll('[data-lp-mat]').forEach(b => {
        b.addEventListener('click', () => {
          if (window.MABI_JUMP_CODEX) window.MABI_JUMP_CODEX(b.getAttribute('data-lp-mat'), 'material');
        });
      });
    }

    render();
  }

  // =====================================================================
  // 2. 📋 每週任務佈告欄備料＆獎勵彙整器（支援 1～6 角色）
  // =====================================================================
  function initMissionBoardPlanner() {
    const root = document.getElementById('missionBoardRoot');
    if (!root) return;

    let state = { chars: 1, tab: 'raw', doneItems: [] };
    try {
      const saved = JSON.parse(localStorage.getItem(MISSION_KEY) || 'null');
      if (saved && typeof saved === 'object') {
        state = {
          chars: Math.max(1, Math.min(6, Number(saved.chars) || 1)),
          tab: saved.tab || 'raw',
          doneItems: Array.isArray(saved.doneItems) ? saved.doneItems : []
        };
      }
    } catch (e) {}

    function persist() {
      try { localStorage.setItem(MISSION_KEY, JSON.stringify(state)); } catch (e) {}
    }

    function render() {
      const c = state.chars;
      const doneSet = new Set(state.doneItems);
      const totalScrolls = MISSION_BOARD_DATA.scrollsPerChar * c;
      const totalGold = MISSION_BOARD_DATA.rewards.gold * c;
      const totalCharExp = MISSION_BOARD_DATA.rewards.charExp * c;
      const totalBoxes = MISSION_BOARD_DATA.rewards.boxes.reduce((a, b) => a + b[1], 0) * c;

      let bodyHtml = '';
      if (state.tab === 'raw') {
        bodyHtml = '<div class="lp-mb-grid">' +
          MISSION_BOARD_DATA.rawGroups.map(g =>
            '<div class="cx-sub-box">' +
              '<div class="cx-sub-title">' + esc(g.cat) + '</div>' +
              '<div class="lp-mb-items">' +
                g.items.map(([name, qty]) => {
                  const key = g.cat + '::' + name;
                  const checked = doneSet.has(key);
                  return '<label class="lp-mb-chip' + (checked ? ' done' : '') + '">' +
                    '<input type="checkbox" data-mb-done="' + esc(key) + '"' + (checked ? ' checked' : '') + ' />' +
                    '<span>' + ico(name, 'sm') + esc(name) + '</span>' +
                    '<strong class="hl-gold">×' + fmtNum(qty * c) + '</strong>' +
                  '</label>';
                }).join('') +
              '</div>' +
            '</div>'
          ).join('') +
        '</div>';
      } else if (state.tab === 'craft') {
        bodyHtml = '<div class="table-wrap"><table>' +
          '<thead><tr><th>生活領域</th><th>製作項目</th><th>需求數量</th><th>耗材明細（×' + c + ' 角色）</th></tr></thead>' +
          '<tbody>' +
            MISSION_BOARD_DATA.craftSteps.map(st =>
              '<tr>' +
                '<td><span class="r-tag">' + esc(st.cat) + '</span></td>' +
                '<td>' + ico(st.name) + '<strong>' + esc(st.name) + '</strong></td>' +
                '<td><strong class="hl-gold">×' + fmtNum(st.qty * c) + '</strong></td>' +
                '<td style="font-size:0.81rem;">' + st.ings.map(([n, q]) => ico(n, 'sm') + esc(n) + ' ×' + fmtNum(q * c)).join('、') + '</td>' +
              '</tr>'
            ).join('') +
          '</tbody></table></div>';
      } else {
        bodyHtml =
          '<div class="cx-detail-cols">' +
            '<div class="cx-sub-box">' +
              '<div class="cx-sub-title">⭐ 生活技能總經驗（×' + c + ' 角色）</div>' +
              '<div class="cx-base-grid">' +
                MISSION_BOARD_DATA.rewards.lifeExps.map(([n, v]) =>
                  '<div class="cx-base-chip"><span>' + esc(n) + '</span><strong class="hl-emerald">+' + fmtNum(v * c) + '</strong></div>'
                ).join('') +
              '</div>' +
            '</div>' +
            '<div class="cx-sub-box">' +
              '<div class="cx-sub-title">🎁 各區域材料箱合計（共 ' + fmtNum(totalBoxes) + ' 箱）</div>' +
              '<div class="cx-base-grid">' +
                MISSION_BOARD_DATA.rewards.boxes.map(([n, v]) =>
                  '<div class="cx-base-chip"><span>' + ico(n, 'sm') + esc(n) + '</span><strong class="hl-cyan">×' + fmtNum(v * c) + '</strong></div>'
                ).join('') +
              '</div>' +
            '</div>' +
          '</div>';
      }

      root.innerHTML =
        '<div class="lp-toolbar">' +
          '<div class="pill-group" style="margin:0;">' +
            '<span class="pill-group-lbl">👥 統計角色數：</span>' +
            [1, 2, 3, 4, 5, 6].map(n =>
              '<button type="button" class="mini-pill-btn' + (c === n ? ' active' : '') + '" data-mb-chars="' + n + '">' + n + ' 角</button>'
            ).join('') +
          '</div>' +
          '<div class="pill-group" style="margin:0;">' +
            '<button type="button" class="mini-pill-btn' + (state.tab === 'raw' ? ' active' : '') + '" data-mb-tab="raw">📦 備料總清單</button>' +
            '<button type="button" class="mini-pill-btn' + (state.tab === 'craft' ? ' active' : '') + '" data-mb-tab="craft">⚒️ 16 項加工細項</button>' +
            '<button type="button" class="mini-pill-btn' + (state.tab === 'reward' ? ' active' : '') + '" data-mb-tab="reward">🎁 經驗／金幣／材料箱</button>' +
            (state.doneItems.length ? '<button type="button" class="mini-pill-btn" id="mbResetDoneBtn">↺ 清除已備勾選</button>' : '') +
          '</div>' +
        '</div>' +
        '<div class="lp-mb-kpi-row">' +
          '<div class="lp-kpi"><span>總卷軸數</span><strong>' + fmtNum(totalScrolls) + ' 張</strong></div>' +
          '<div class="lp-kpi"><span>合計角色經驗</span><strong class="hl-cyan">' + fmtNum(totalCharExp) + '</strong></div>' +
          '<div class="lp-kpi"><span>合計金幣獎勵</span><strong class="hl-gold">' + fmtNum(totalGold) + ' G</strong></div>' +
          '<div class="lp-kpi"><span>合計材料箱</span><strong class="hl-emerald">' + fmtNum(totalBoxes) + ' 箱</strong></div>' +
        '</div>' +
        bodyHtml;

      root.querySelectorAll('[data-mb-chars]').forEach(b => {
        b.addEventListener('click', () => {
          state.chars = Number(b.getAttribute('data-mb-chars')) || 1;
          persist();
          render();
        });
      });
      root.querySelectorAll('[data-mb-tab]').forEach(b => {
        b.addEventListener('click', () => {
          state.tab = b.getAttribute('data-mb-tab') || 'raw';
          persist();
          render();
        });
      });
      root.querySelectorAll('[data-mb-done]').forEach(chk => {
        chk.addEventListener('change', () => {
          const k = chk.getAttribute('data-mb-done');
          if (chk.checked) {
            if (!state.doneItems.includes(k)) state.doneItems.push(k);
          } else {
            state.doneItems = state.doneItems.filter(x => x !== k);
          }
          persist();
          render();
        });
      });
      const rBtn = document.getElementById('mbResetDoneBtn');
      if (rBtn) {
        rBtn.addEventListener('click', () => {
          state.doneItems = [];
          persist();
          render();
        });
      }
    }

    render();
  }

  function initAll() {
    initCookingPlanner();
    initMissionBoardPlanner();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
