// Bidirectional Crafting & Material Codex
// Forward: Product -> Direct Materials + Recursive Base Tree + Stacked Time + Timer Bridge
// Reverse: Material -> Direct Recipes (All 7 Categories) + Multi-Stage Derived Products + All-10-Region Barter + Gathering Spot
(function () {
  const norm = s => String(s || '').replace(/＋/g, '+').trim();

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const REGION_LABELS = {
    tir: '堤爾克那',
    dugald: '杜加德走廊',
    dunbarton: '杜巴頓',
    colhen: '庫漢',
    lairt: '萊爾特丘陵',
    bangor: '班克爾',
    frost: '冰霜峽谷',
    samil: '山米爾臨時營地',
    emain: '艾明馬夏',
    cat: '地下城・貓商人'
  };

  // Map raw material names to matching gather-lookup entries in window.MABI_GATHER_CATEGORIES
  const GATHER_KEYWORD_OVERRIDES = {
    '原木': 'wood_normal',
    '高級原木': 'wood_high',
    '高級原木+': 'wood_high_plus',
    '最高級原木': 'wood_dusk',
    '最高級原木+': 'wood_thunder',
    '堅硬原木': 'wood_hard_soft',
    '柔軟原木': 'wood_hard_soft',
    '樹液': 'wood_high',
    '遭雷擊的樹枝': 'wood_thunder',
    '礦石': 'mine_iron',
    '鐵礦石': 'mine_iron',
    '石塊': 'mine_iron',
    '石頭': 'mine_iron',
    '冰': 'mine_ice',
    '煤炭': 'mine_coal',
    '銅礦石': 'mine_copper',
    '白銅礦石': 'mine_nickel',
    '銀礦石': 'mine_silver',
    '蘊含魔力的石頭': 'mine_nickel',
    '隕鐵礦石': 'mine_meteor',
    '四葉草': 'herb_life',
    '生命藥草': 'herb_life',
    '藥草': 'herb_life',
    '紅藥草': 'herb_red',
    '血紅藥草': 'herb_red',
    '箭花': 'herb_arrow',
    '魔力藥草': 'herb_mana',
    '毅力草': 'herb_grit',
    '躲躲花': 'herb_hide',
    '傷痕花': 'herb_scar',
    '鎮靜草': 'herb_calm',
    '新芽蘑菇': 'mush_sprout',
    '壯壯蘑菇': 'mush_strong',
    '咻咻蘑菇': 'mush_whoosh',
    '淨淨蘑菇': 'mush_clean',
    '增幅蘑菇': 'mush_amp',
    '柔柔蘑菇': 'mush_soft',
    '小麥': 'farm_wheat',
    '玉米': 'farm_corn',
    '黃豆': 'farm_soy',
    '稻米': 'farm_rice',
    '馬鈴薯': 'hoe_potato',
    '厚實的馬鈴薯': 'hoe_potato',
    '厚皮馬鈴薯': 'hoe_potato',
    '黏土': 'hoe_potato',
    '洋蔥': 'hoe_onion',
    '貝殼': 'hoe_shell',
    '貝類': 'hoe_shell',
    '防風草': 'hoe_parsnip',
    '高麗菜': 'hoe_cabbage',
    '南瓜': 'hoe_pumpkin',
    '羊毛': 'wool_normal',
    '高級羊毛': 'wool_curly',
    '高級羊毛+': 'wool_curly',
    '最高級羊毛': 'wool_cloud',
    '厚實羊毛': 'wool_curly',
    '雞蛋': 'daily_egg',
    '蜘蛛網': 'daily_web',
    '牛奶': 'daily_milk',
    '蘋果': 'daily_apple',
    '裝水的瓶子': 'daily_water',
    '茶葉': 'daily_tea',
    '白花蝶': 'bug_lv1',
    '幽靈螢火蟲': 'bug_lv1',
    '滴答螢火蟲': 'bug_cold',
    '錢幣瓢蟲': 'bug_warm',
    '夕陽蝴蝶': 'bug_warm',
    '冬蛾': 'bug_cold',
    '獨角仙': 'wood_thick',
    '落葉蛾': 'bug_barren',
    '黃昏蜻蜓': 'bug_desolate',
    '布雷夫尼鯉魚': 'fish_tir',
    '銀鯽魚': 'fish_tir',
    '鱸魚': 'fish_bass',
    '香魚': 'fish_bass',
    '彩虹鱒魚': 'fish_dun_old',
    '鯰魚': 'fish_dun_old',
    '鯖魚': 'fish_sea',
    '鮭魚': 'fish_sea',
    '黃金鱒魚': 'fish_emain_east',
    '棕鱒魚': 'fish_emain_west',
    '生皮': 'hunt_hide',
    '優質生皮': 'hunt_hide',
    '高級生皮': 'hunt_hide',
    '肉': 'hunt_hide'
  };

  // 使用者口語／別名自動對應到正式材料鍵
  const SEARCH_ALIASES = {
    '奶油': '鮮奶油',
    '飯': '白飯',
    '泡水的米': '泡水米',
    '壯壯蘑菇汁': '壯壯蘑菇汁液',
    '厚皮馬鈴薯': '厚實的馬鈴薯'
  };

  const REV_GROUP_DEFS = [
    { k: 'processing', title: '⚒️ 可加工成半成品', short: '⚒️ 加工' },
    { k: 'cooking',    title: '🍳 可製作料理',     short: '🍳 料理' },
    { k: 'pharmacy',   title: '🧪 可調製藥水／染色', short: '🧪 製藥' },
    { k: 'handicraft', title: '🛠️ 可製作工具／飾品道具', short: '🛠️ 工具道具' },
    { k: 'weapon',     title: '⚔️ 可打造武器（鍛造／木工／魔工）', short: '⚔️ 武器製作' },
    { k: 'armor',      title: '🛡️ 可製作防具（重甲／輕甲／布衣）', short: '🛡️ 防具製作' },
    { k: 'decor',      title: '🪑 可製作裝飾家具箱', short: '🪑 裝飾家具' }
  ];

  function findGatherInfo(matName) {
    const cats = Array.isArray(window.MABI_GATHER_CATEGORIES) ? window.MABI_GATHER_CATEGORIES : [];
    const targetId = GATHER_KEYWORD_OVERRIDES[norm(matName)];
    if (targetId) {
      for (const c of cats) {
        const hit = c.items.find(it => it.id === targetId);
        if (hit) return { catId: c.id, item: hit };
      }
    }
    const n = norm(matName);
    if (n.length >= 2) {
      for (const c of cats) {
        const hit = c.items.find(it => norm(it.name).includes(n));
        if (hit) return { catId: c.id, item: hit };
      }
    }
    return null;
  }

  const FAV_RECIPES_KEY = 'mabi_s1_fav_recipes_v1';

  function parseTimeSec(str) {
    const s = String(str || '').trim();
    if (!s) return 0;
    let total = 0;
    const h = s.match(/(\d+(?:\.\d+)?)\s*小時/);
    const m = s.match(/(\d+(?:\.\d+)?)\s*分/);
    const sec = s.match(/(\d+(?:\.\d+)?)\s*秒/);
    if (h) total += Number(h[1]) * 3600;
    if (m) total += Number(m[1]) * 60;
    if (sec) total += Number(sec[1]);
    return Math.round(total);
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.round(Number(sec) || 0));
    if (s <= 0) return '即時（無加工倒數）';
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    const parts = [];
    if (d > 0) parts.push(d + ' 天');
    if (h > 0) parts.push(h + ' 小時');
    if (m > 0) parts.push(m + ' 分');
    if (r > 0 && d === 0) parts.push(r + ' 秒');
    return parts.join(' ') || '0 秒';
  }

  function parseBarterPay(payStr) {
    const raw = String(payStr || '').trim();
    const m = raw.match(/^(.+?)\s*[×xX]\s*([0-9～~-]+)$/);
    if (!m) return { mat: raw, qty: '1' };
    return { mat: m[1].trim(), qty: m[2].trim() };
  }

  function initCraftingCodex() {
    const root = document.getElementById('craftingCodexRoot');
    if (!root) return;

    const recipes = Array.isArray(window.MABI_RECIPES) ? window.MABI_RECIPES : [];
    const legacyBarterUses = Array.isArray(window.MABI_BARTER_USES) ? window.MABI_BARTER_USES : [];
    const allRegionBarters = Array.isArray(window.MABI_ALL_BARTERS) ? window.MABI_ALL_BARTERS : [];

    // Build normalized indexes
    const recipeById = {};
    const recipesByNormProd = {};
    const recipesByNormIng = {};
    const displayNameByNorm = {};
    const barterByNormMat = {};
    const barterDedup = new Set();

    recipes.forEach(r => {
      recipeById[r.id] = r;
      const pn = norm(r.name);
      if (!displayNameByNorm[pn]) displayNameByNorm[pn] = r.name;
      (recipesByNormProd[pn] = recipesByNormProd[pn] || []).push(r);
      (r.ings || []).forEach(ing => {
        const inorm = norm(ing.n);
        if (!displayNameByNorm[inorm]) displayNameByNorm[inorm] = ing.n;
        (recipesByNormIng[inorm] = recipesByNormIng[inorm] || []).push({ recipe: r, qty: ing.q });
      });
    });

    function addBarterEntry(matName, entry) {
      const bn = norm(matName);
      if (!bn) return;
      const sig = bn + '|' + norm(entry.npc) + '|' + norm(entry.get);
      if (barterDedup.has(sig)) return;
      barterDedup.add(sig);
      if (!displayNameByNorm[bn]) displayNameByNorm[bn] = matName;
      (barterByNormMat[bn] = barterByNormMat[bn] || []).push(entry);
    }

    // 優先使用全 10 區 133 筆以物易物總表（barter-codex.js）；僅當總表未載入時才回退傳統 20 筆清單，避免同 NPC 重複顯示
    if (allRegionBarters.length) {
      allRegionBarters.forEach(b => {
        const { mat, qty } = parseBarterPay(b.pay);
        const town = REGION_LABELS[b.r] || b.r || '';
        const npcDisp = town ? (town + '・' + b.npc) : b.npc;
        addBarterEntry(mat, {
          mat,
          npc: npcDisp,
          qty,
          get: b.get,
          limit: b.limit || '',
          star: Number(b.star) || 0,
          bp: !!b.bp
        });
      });
    } else {
      legacyBarterUses.forEach(b => {
        addBarterEntry(b.mat, {
          mat: b.mat,
          npc: b.npc,
          qty: String(b.qty),
          get: b.get,
          limit: '',
          star: 1,
          bp: false
        });
      });
    }

    // 依推薦星等排序以物易物項目
    Object.keys(barterByNormMat).forEach(k => {
      barterByNormMat[k].sort((a, b) => (b.star || 0) - (a.star || 0));
    });

    // Prefer cleaner primary recipe when expanding (e.g., for 鐵錠 prefer 鐵礦石×10 over 礦石×20)
    function pickPrimaryRecipe(normProd) {
      const list = recipesByNormProd[normProd];
      if (!list || !list.length) return null;
      if (normProd === '鐵錠') {
        return list.find(r => r.ings.some(i => i.n === '鐵礦石')) || list[0];
      }
      return list[0];
    }

    // Recursive base raw-material & stacked crafting-time calculator
    function expandBaseMaterials(recipe, batches) {
      const baseTotals = {};
      const interSteps = [];

      function walk(rcp, mult, visited) {
        const rNorm = norm(rcp.name);
        const nextVisited = new Set(visited);
        nextVisited.add(rNorm);

        (rcp.ings || []).forEach(ing => {
          const inorm = norm(ing.n);
          const needQty = ing.q * mult;
          const subRcp = pickPrimaryRecipe(inorm);
          if (subRcp && !nextVisited.has(inorm)) {
            const subBatches = Math.ceil(needQty / Math.max(1, subRcp.out || 1));
            interSteps.push({
              name: subRcp.name,
              needQty,
              batches: subBatches,
              produced: subBatches * (subRcp.out || 1),
              fac: subRcp.fac,
              unitTime: subRcp.time || '',
              unitSec: parseTimeSec(subRcp.time)
            });
            walk(subRcp, subBatches, nextVisited);
          } else {
            if (!baseTotals[inorm]) baseTotals[inorm] = { name: ing.n, qty: 0 };
            baseTotals[inorm].qty += needQty;
          }
        });
      }

      const safeBatches = Math.max(1, batches);
      walk(recipe, safeBatches, new Set());

      const mergedInter = {};
      interSteps.forEach(st => {
        const k = norm(st.name);
        if (!mergedInter[k]) {
          mergedInter[k] = { ...st, totalSec: st.unitSec * st.batches };
        } else {
          mergedInter[k].needQty += st.needQty;
          mergedInter[k].batches += st.batches;
          mergedInter[k].produced += st.produced;
          mergedInter[k].totalSec += st.unitSec * st.batches;
        }
      });

      const interList = Object.values(mergedInter);
      const selfUnitSec = parseTimeSec(recipe.time);
      const selfSec = selfUnitSec * safeBatches;
      const interSec = interList.reduce((acc, x) => acc + (x.totalSec || 0), 0);
      const totalSec = selfSec + interSec;

      const timeSteps = [];
      interList.forEach(x => {
        if (x.totalSec > 0) {
          timeSteps.push({ name: x.name, fac: x.fac, batches: x.batches, unitTime: x.unitTime, totalSec: x.totalSec, isSelf: false });
        }
      });
      if (selfSec > 0) {
        timeSteps.push({ name: recipe.name, fac: recipe.fac || recipe.sub, batches: safeBatches, unitTime: recipe.time, totalSec: selfSec, isSelf: true });
      }

      return {
        baseList: Object.values(baseTotals).sort((a, b) => b.qty - a.qty),
        interList,
        selfSec,
        interSec,
        totalSec,
        timeSteps
      };
    }

    // BFS 多階下游反查：找出某材料經由半成品延伸可做出的全部進階成品（含最短路徑與中介半成品統計）
    const downstreamCache = {};
    function getDownstreamUses(startNorm) {
      if (downstreamCache[startNorm]) return downstreamCache[startNorm];
      const directList = recipesByNormIng[startNorm] || [];
      const directIds = new Set(directList.map(u => u.recipe.id));
      const seenDerivedIds = new Set();
      const derivedList = []; // { recipe, viaChain: string[], depth: number }
      const visitedMats = new Set([startNorm]);
      const queue = [];

      // 第一層：把直接產出的半成品推入佇列（僅當該半成品本身也能當作其他配方的材料時）
      directList.forEach(u => {
        const pn = norm(u.recipe.name);
        if (!visitedMats.has(pn) && recipesByNormIng[pn] && recipesByNormIng[pn].length) {
          visitedMats.add(pn);
          queue.push({ matNorm: pn, viaChain: [u.recipe.name] });
        }
      });

      while (queue.length > 0) {
        const cur = queue.shift();
        if (cur.viaChain.length > 4) continue;
        const nextUses = recipesByNormIng[cur.matNorm] || [];
        for (const u of nextUses) {
          const r = u.recipe;
          if (!directIds.has(r.id) && !seenDerivedIds.has(r.id)) {
            seenDerivedIds.add(r.id);
            derivedList.push({
              recipe: r,
              viaChain: cur.viaChain,
              depth: cur.viaChain.length
            });
          }
          const pn = norm(r.name);
          if (cur.viaChain.length < 4 && !visitedMats.has(pn) && recipesByNormIng[pn] && recipesByNormIng[pn].length) {
            visitedMats.add(pn);
            queue.push({ matNorm: pn, viaChain: cur.viaChain.concat([r.name]) });
          }
        }
      }

      // 依「生活實用度（料理→製藥→工具道具→加工→武器→防具→家具）」與階層深度排序
      const catRank = { cooking: 0, pharmacy: 1, handicraft: 2, processing: 3, weapon: 4, armor: 5, decor: 6 };
      derivedList.sort((a, b) =>
        a.depth - b.depth ||
        (catRank[a.recipe.cat] ?? 9) - (catRank[b.recipe.cat] ?? 9) ||
        a.recipe.name.localeCompare(b.recipe.name, 'zh-Hant')
      );

      // 統計第一層半成品分別延伸出多少進階成品
      const viaSummaryMap = {};
      derivedList.forEach(d => {
        const firstInter = d.viaChain[0];
        viaSummaryMap[firstInter] = (viaSummaryMap[firstInter] || 0) + 1;
      });
      const viaSummary = Object.entries(viaSummaryMap)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count);

      const res = { derivedList, viaSummary };
      downstreamCache[startNorm] = res;
      return res;
    }

    // All unique materials sorted by practical usage (direct + barter)
    const allMaterials = Object.keys(recipesByNormIng)
      .concat(Object.keys(barterByNormMat))
      .filter((v, i, a) => a.indexOf(v) === i)
      .map(nKey => ({
        normKey: nKey,
        name: displayNameByNorm[nKey] || nKey,
        useCount: (recipesByNormIng[nKey] || []).length,
        barterCount: (barterByNormMat[nKey] || []).length,
        isCraftable: !!(recipesByNormProd[nKey] && recipesByNormProd[nKey].length),
        hasGather: !!findGatherInfo(displayNameByNorm[nKey] || nKey)
      }))
      .sort((a, b) => (b.useCount + b.barterCount * 2) - (a.useCount + a.barterCount * 2) || a.name.localeCompare(b.name, 'zh-Hant'));

    // UI State + Favorites
    let mode = 'product'; // 'product' | 'material'
    let catFilter = 'all';
    let subFilter = 'all';
    let searchKw = '';
    let selectedRecipeId = (recipes.find(r => r.name === '合金鋼錠') || recipes[0] || {}).id || null;
    let selectedMatNorm = '鮮奶油';
    if (!recipesByNormIng[selectedMatNorm] && allMaterials[0]) selectedMatNorm = allMaterials[0].normKey;
    let craftBatches = 1;
    let visibleLimit = 36;
    let derivedCatFilter = 'all';
    let derivedVisibleLimit = 18;
    const expandedDirectCats = new Set();
    let timerToastMsg = '';
    const favIds = new Set();
    try {
      const savedFavs = JSON.parse(localStorage.getItem(FAV_RECIPES_KEY) || '[]');
      if (Array.isArray(savedFavs)) savedFavs.forEach(id => favIds.add(String(id)));
    } catch (e) {}

    function persistFavs() {
      try { localStorage.setItem(FAV_RECIPES_KEY, JSON.stringify([...favIds])); } catch (e) {}
    }

    function getCatDefs() {
      return [
        { k: 'all',        lbl: '全部配方',      count: recipes.length },
        { k: 'fav',        lbl: '⭐ 我的最愛',   count: favIds.size },
        { k: 'processing', lbl: '⚒️ 加工',       count: recipes.filter(r => r.cat === 'processing').length },
        { k: 'cooking',    lbl: '🍳 料理',       count: recipes.filter(r => r.cat === 'cooking').length },
        { k: 'pharmacy',   lbl: '🧪 製藥',       count: recipes.filter(r => r.cat === 'pharmacy').length },
        { k: 'handicraft', lbl: '🛠️ 工具＆道具', count: recipes.filter(r => r.cat === 'handicraft').length },
        { k: 'weapon',     lbl: '⚔️ 武器製作',   count: recipes.filter(r => r.cat === 'weapon').length },
        { k: 'armor',      lbl: '🛡️ 防具製作',   count: recipes.filter(r => r.cat === 'armor').length },
        { k: 'decor',      lbl: '🪑 裝飾家具',   count: recipes.filter(r => r.cat === 'decor').length }
      ];
    }

    const QUICK_PRODUCTS = ['蘋果鮮奶油蛋糕', '奶油醬牛排', '合金鋼錠', '銀合金錠', '高級木材＋', '鱸魚辣魚湯', '沙威瑪', '暴擊秘藥', '熟練營火套組'];
    const QUICK_MATERIALS = ['鮮奶油', '牛奶', '麵粉', '雞蛋', '鐵礦石', '鐵錠', '煤炭', '原木', '木材', '皮革', '布料', '裝飾製作零件', '裝水的瓶子', '四葉草'];

    // Static shell (keeps search input outside dynamic re-renders so Zhuyin IME never breaks)
    root.innerHTML =
      '<div class="cx-mode-bar" role="tablist" aria-label="雙向查詢模式">' +
        '<button type="button" class="cx-mode-btn active" data-cx-mode="product">📦 查成品：這東西需要什麼材料？</button>' +
        '<button type="button" class="cx-mode-btn" data-cx-mode="material">🔄 查材料：我這材料能做什麼？</button>' +
      '</div>' +
      '<div class="cx-search-row" style="display:flex;gap:6px;align-items:center;">' +
        '<input type="text" id="cxSearchInput" class="search-box" style="margin-bottom:0;font-size:16px;flex:1 1 auto;" placeholder="🔍 輸入成品或材料即時顯示詳情（例：鮮奶油、奶油、牛奶、蘋果鮮奶油蛋糕、鐵礦石、木材）..." aria-label="搜尋配方或材料" />' +
        '<button type="button" id="cxClearSearchBtn" class="reset-btn" style="display:none;min-height:38px;padding:0 11px;white-space:nowrap;" aria-label="清除搜尋">✕ 清除</button>' +
      '</div>' +
      '<div id="cxQuickPills" class="alt-quick-chips" style="margin-top:8px;"></div>' +
      '<div id="cxDynamicBody"></div>';

    const modeBtns = root.querySelectorAll('[data-cx-mode]');
    const searchInp = document.getElementById('cxSearchInput');
    const clearSearchBtn = document.getElementById('cxClearSearchBtn');
    const quickPillsEl = document.getElementById('cxQuickPills');
    const dynBody = document.getElementById('cxDynamicBody');
    let autoSelectBestOnSearch = false;
    let isComposing = false;

    function jumpToGatherItem(catId, itemId) {
      if (typeof window.switchSection === 'function') {
        window.switchSection('life', true, true);
      } else {
        const lifeNav = document.querySelector('.nav-btn[data-section="life"]');
        if (lifeNav) lifeNav.click();
      }
      setTimeout(() => {
        const catSel = document.getElementById('gatherCatSelect');
        const itemSel = document.getElementById('gatherItemSelect');
        if (catSel && itemSel) {
          catSel.value = catId;
          catSel.dispatchEvent(new Event('change'));
          itemSel.value = itemId;
          itemSel.dispatchEvent(new Event('change'));
          const card = document.getElementById('lifeLookupCard');
          if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    }

    function clearSearchState() {
      searchKw = '';
      if (searchInp) searchInp.value = '';
      if (clearSearchBtn) clearSearchBtn.style.display = 'none';
    }

    function selectProductById(rcpId) {
      const rcp = recipeById[rcpId];
      if (!rcp) return;
      if (searchKw && !norm(rcp.name).toLowerCase().includes(norm(searchKw).toLowerCase())) {
        clearSearchState();
      }
      mode = 'product';
      selectedRecipeId = rcp.id;
      craftBatches = 1;
      timerToastMsg = '';
      modeBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-cx-mode') === 'product'));
      renderAll();
      const box = document.getElementById('cxDetailCard');
      if (box) box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function selectProductByNorm(nKey) {
      const rcp = pickPrimaryRecipe(nKey);
      if (!rcp) return;
      selectProductById(rcp.id);
    }

    function selectMaterialByNorm(nKey) {
      const mDisp = displayNameByNorm[nKey] || nKey;
      if (searchKw && !norm(mDisp).toLowerCase().includes(norm(searchKw).toLowerCase())) {
        clearSearchState();
      }
      mode = 'material';
      selectedMatNorm = nKey;
      derivedCatFilter = 'all';
      derivedVisibleLimit = 18;
      expandedDirectCats.clear();
      modeBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-cx-mode') === 'material'));
      renderAll();
      const box = document.getElementById('cxDetailCard');
      if (box) box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function renderQuickPills() {
      const list = mode === 'product' ? QUICK_PRODUCTS : QUICK_MATERIALS;
      const lbl = mode === 'product' ? '🔥 熱門成品：' : '🔥 熱門材料：';
      quickPillsEl.innerHTML =
        '<span class="pill-group-lbl" style="align-self:center;">' + lbl + '</span>' +
        list.map(name =>
          '<button type="button" class="alt-quick-btn' + (mode === 'material' && norm(name) === selectedMatNorm ? ' active' : '') + '" data-cx-quick="' + esc(norm(name)) + '">' + esc(name) + '</button>'
        ).join('');
      quickPillsEl.querySelectorAll('[data-cx-quick]').forEach(btn => {
        btn.addEventListener('click', () => {
          const nk = btn.getAttribute('data-cx-quick');
          if (mode === 'product') selectProductByNorm(nk);
          else selectMaterialByNorm(nk);
        });
      });
    }

    function renderProductMode() {
      const kw = norm(searchKw).toLowerCase();
      const catPool = catFilter === 'fav'
        ? recipes.filter(r => favIds.has(r.id))
        : recipes.filter(r => catFilter === 'all' || r.cat === catFilter);
      const subNames = [...new Set(catPool.map(r => r.sub))];
      if (subFilter !== 'all' && !subNames.includes(subFilter)) subFilter = 'all';

      let filtered = catPool.filter(r => {
        if (subFilter !== 'all' && r.sub !== subFilter) return false;
        if (kw) {
          const blob = norm(r.name + ' ' + r.catLabel + ' ' + r.sub + ' ' + r.fac + ' ' + r.ings.map(i => i.n).join(' ')).toLowerCase();
          if (!blob.includes(kw)) return false;
        }
        return true;
      });

      if (kw && filtered.length > 1) {
        const rankScore = r => {
          const rn = norm(r.name).toLowerCase();
          if (rn === kw) return 0;
          if (rn.startsWith(kw)) return 1;
          if (rn.includes(kw)) return 2;
          return 3;
        };
        filtered = filtered.slice().sort((a, b) => rankScore(a) - rankScore(b));
      }

      let selRcp = null;
      if (kw) {
        if (filtered.length > 0) {
          const curInFiltered = filtered.find(r => r.id === selectedRecipeId);
          if (autoSelectBestOnSearch || !curInFiltered) {
            if (selectedRecipeId !== filtered[0].id) craftBatches = 1;
            selectedRecipeId = filtered[0].id;
            selRcp = filtered[0];
          } else {
            selRcp = curInFiltered;
          }
        }
      } else {
        selRcp = recipeById[selectedRecipeId] || recipes[0];
      }
      autoSelectBestOnSearch = false;

      const selNorm = selRcp ? norm(selRcp.name) : '';
      const altRecipes = selRcp ? (recipesByNormProd[selNorm] || []) : [];
      const barterHits = selRcp ? (barterByNormMat[selNorm] || []) : [];

      const searchMatchBar = (kw && filtered.length > 1)
        ? '<div class="alt-quick-chips" style="margin-top:8px;">' +
            '<span class="pill-group-lbl" style="align-self:center;">搜尋結果（' + filtered.length + ' 筆，點擊切換）：</span>' +
            filtered.slice(0, 10).map(r =>
              '<button type="button" class="alt-quick-btn' + (selRcp && r.id === selRcp.id ? ' active' : '') + '" data-cx-pick-rcp="' + esc(r.id) + '">' + esc(r.name) + '</button>'
            ).join('') +
            (filtered.length > 10 ? '<span style="font-size:0.75rem;color:var(--text-muted);align-self:center;">…其餘見下方清單</span>' : '') +
          '</div>'
        : '';

      let detailHtml = '';
      if (selRcp) {
        const totalOut = (selRcp.out || 1) * craftBatches;
        const { baseList, interList, selfSec, interSec, totalSec, timeSteps } = expandBaseMaterials(selRcp, craftBatches);
        const isFav = favIds.has(selRcp.id);
        const usedAsIngCount = (recipesByNormIng[selNorm] || []).length;

        const directRows = (selRcp.ings || []).map(ing => {
          const inorm = norm(ing.n);
          const isCraftable = !!(recipesByNormProd[inorm] && recipesByNormProd[inorm].length);
          const gInfo = findGatherInfo(ing.n);
          const need = ing.q * craftBatches;
          return '<div class="cx-ing-row">' +
            '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
              '<strong style="color:var(--text-main);">' + esc(ing.n) + '</strong>' +
              '<span class="cx-qty-badge">× ' + need + '</span>' +
            '</div>' +
            '<div style="display:flex;gap:5px;flex-wrap:wrap;">' +
              (isCraftable ? '<button type="button" class="cx-mini-link craft" data-cx-go-prod="' + esc(inorm) + '">📦 看怎麼做</button>' : '') +
              (gInfo ? '<button type="button" class="cx-mini-link gather" data-cx-go-gather="' + esc(gInfo.catId) + '::' + esc(gInfo.item.id) + '">📍 去哪採集</button>' : '') +
              '<button type="button" class="cx-mini-link rev" data-cx-go-mat="' + esc(inorm) + '">🔄 還能做什麼</button>' +
            '</div>' +
          '</div>';
        }).join('');

        const baseRows = baseList.map(b => {
          const gInfo = findGatherInfo(b.name);
          return '<div class="cx-base-chip">' +
            '<span><strong>' + esc(b.name) + '</strong> <span class="hl-gold">×' + b.qty + '</span></span>' +
            (gInfo ? '<button type="button" class="cx-mini-link gather" style="padding:1px 6px;min-height:22px;font-size:0.7rem;" data-cx-go-gather="' + esc(gInfo.catId) + '::' + esc(gInfo.item.id) + '">📍 採集點</button>' : '') +
          '</div>';
        }).join('');

        const interSummary = interList.length
          ? '<div style="font-size:0.77rem;color:var(--text-muted);margin-bottom:6px;">需先製作中間半成品：' +
              interList.map(x => '<strong style="color:var(--accent-cyan);">' + esc(x.name) + '</strong> ×' + x.needQty + '（' + x.batches + '批' + (x.totalSec > 0 ? '・' + formatSec(x.totalSec) : '') + '）').join('、') +
            '</div>'
          : '<div style="font-size:0.77rem;color:var(--text-muted);margin-bottom:6px;">此配方直接消耗最底層材料，無需前置加工。</div>';

        const timeStackHtml = totalSec > 0
          ? '<div class="cx-time-stack">' +
              '<div class="cx-time-head">' +
                '<div>' +
                  '<strong style="color:var(--accent-gold);">⏱️ 加工總耗時堆疊：' + formatSec(totalSec) + '</strong>' +
                  (interSec > 0 && selfSec > 0
                    ? ' <span style="font-size:0.76rem;color:var(--text-muted);">（本步驟 ' + formatSec(selfSec) + ' ＋ 前置加工 ' + formatSec(interSec) + '）</span>'
                    : (interSec > 0 ? ' <span style="font-size:0.76rem;color:var(--text-muted);">（含前置半成品加工耗時）</span>' : '')) +
                '</div>' +
                '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
                  (selfSec > 0
                    ? '<button type="button" class="cx-mini-link craft" id="cxTimerSelfBtn" data-cx-tmins="' + Math.max(1, Math.ceil(selfSec / 60)) + '" data-cx-tlabel="' + esc(selRcp.name + '×' + totalOut) + '">⏳ 排入本步驟計時（' + Math.max(1, Math.ceil(selfSec / 60)) + '分）</button>'
                    : '') +
                  (interSec > 0
                    ? '<button type="button" class="cx-mini-link gather" id="cxTimerAllBtn" data-cx-tmins="' + Math.max(1, Math.ceil(totalSec / 60)) + '" data-cx-tlabel="' + esc(selRcp.name + '含前置') + '">⏳ 排入全程計時（' + Math.max(1, Math.ceil(totalSec / 60)) + '分）</button>'
                    : '') +
                '</div>' +
              '</div>' +
              '<div class="cx-time-steps">' +
                timeSteps.map(st =>
                  '<span class="cx-time-chip' + (st.isSelf ? ' self' : '') + '">' +
                    (st.isSelf ? '🏁 ' : '↳ ') + esc(st.name) + '（' + st.batches + '批・' + formatSec(st.totalSec) + '）' +
                  '</span>'
                ).join('') +
              '</div>' +
              (timerToastMsg ? '<div style="margin-top:6px;font-size:0.77rem;color:var(--accent-emerald);font-weight:700;">' + esc(timerToastMsg) + '</div>' : '') +
            '</div>'
          : '';

        const altSwitcher = altRecipes.length > 1
          ? '<div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;align-items:center;">' +
              '<span style="font-size:0.76rem;color:var(--text-muted);font-weight:700;">此成品有多種配方：</span>' +
              altRecipes.map((ar, idx) =>
                '<button type="button" class="mini-pill-btn' + (ar.id === selRcp.id ? ' active' : '') + '" data-cx-pick-rcp="' + esc(ar.id) + '">配方 ' + (idx + 1) + '（' + esc(ar.ings[0] ? ar.ings[0].n : ar.fac) + '）</button>'
              ).join('') +
            '</div>'
          : '';

        const barterBanner = barterHits.length
          ? '<div class="callout tip" style="margin-top:9px;margin-bottom:0;padding:8px 11px;">' +
              '<strong>🔄 此成品可用於 NPC 以物易物（' + barterHits.length + ' 處）：</strong>' +
              barterHits.map(b =>
                '<span style="display:inline-block;margin-right:10px;">' +
                  (b.star === 2 ? '★★ ' : (b.star === 1 ? '★ ' : '')) +
                  '<strong>' + esc(b.npc) + '</strong>：交 ×' + esc(b.qty) + ' → ' + esc(b.get) +
                  (b.limit ? '（' + esc(b.limit) + '）' : '') +
                '</span>'
              ).join('') +
            '</div>'
          : '';

        detailHtml =
          searchMatchBar +
          '<div class="cx-detail-card" id="cxDetailCard">' +
            '<div class="cx-detail-head">' +
              '<div>' +
                '<span class="r-tag" style="margin-right:6px;">' + esc(selRcp.catLabel + '・' + selRcp.sub) + '</span>' +
                '<strong style="color:var(--text-main);font-size:1.06rem;">' + esc(selRcp.name) + '</strong> ' +
                '<span class="hl-gold" style="font-size:0.9rem;">× ' + totalOut + '</span> ' +
                '<button type="button" class="mini-pill-btn' + (isFav ? ' active' : '') + '" id="cxToggleFavBtn" data-cx-fav="' + esc(selRcp.id) + '" style="margin-left:4px;min-height:26px;padding:2px 9px;font-size:0.74rem;">' + (isFav ? '⭐ 已收藏' : '☆ 收藏常用') + '</button>' +
                (usedAsIngCount > 0 ? ' <button type="button" class="cx-mini-link rev" style="margin-left:4px;" data-cx-go-mat="' + esc(selNorm) + '">🔄 反查此物能做什麼（' + usedAsIngCount + '）</button>' : '') +
                '<div style="font-size:0.78rem;color:var(--text-muted);margin-top:3px;">' +
                  '設施：' + esc(selRcp.fac || selRcp.sub) +
                  (selRcp.skillLv ? ' ｜ ' + esc(selRcp.skillLv) : '') +
                  (selRcp.time ? ' ｜ 單批時間：' + esc(selRcp.time) : '') +
                  '（每批產出 ×' + (selRcp.out || 1) + '）' +
                '</div>' +
              '</div>' +
              '<div class="cx-batch-ctrl">' +
                '<span style="font-size:0.78rem;color:var(--text-sub);font-weight:700;">製作批數：</span>' +
                [1, 5, 10].map(v =>
                  '<button type="button" class="p675-qbtn' + (craftBatches === v ? ' active' : '') + '" data-cx-batch="' + v + '">×' + v + '</button>'
                ).join('') +
                '<input type="number" id="cxBatchInput" class="p675-lvl-input" style="width:58px;" min="1" max="999" value="' + craftBatches + '" aria-label="自訂批數" />' +
              '</div>' +
            '</div>' +
            altSwitcher +
            timeStackHtml +
            '<div class="cx-detail-cols">' +
              '<div class="cx-sub-box">' +
                '<div class="cx-sub-title">📋 直接所需材料（共 ' + craftBatches + ' 批 → 產出 ' + totalOut + ' 個）</div>' +
                '<div class="cx-ing-list">' + directRows + '</div>' +
              '</div>' +
              '<div class="cx-sub-box">' +
                '<div class="cx-sub-title">🌳 自動展開：最底層原物料總計</div>' +
                interSummary +
                '<div class="cx-base-grid">' + baseRows + '</div>' +
              '</div>' +
            '</div>' +
            barterBanner +
          '</div>';
      } else if (kw) {
        detailHtml =
          '<div class="cx-detail-card" id="cxDetailCard" style="text-align:center;color:var(--text-muted);font-size:0.86rem;">' +
            '找不到名稱或原料符合「<strong style="color:var(--text-main);">' + esc(searchKw) + '</strong>」的配方；若此項為基礎採集材料，請切換上方「🔄 查材料」模式查詢用途。' +
          '</div>';
      }

      const shown = filtered.slice(0, visibleLimit);
      const remaining = filtered.length - shown.length;

      const catTabsHtml =
        '<div class="filter-tabs" style="margin:12px 0 8px;">' +
          getCatDefs().map(c =>
            '<button type="button" class="tab-btn' + (catFilter === c.k ? ' active' : '') + '" data-cx-cat="' + c.k + '">' + c.lbl + ' (' + c.count + ')</button>'
          ).join('') +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:10px;">' +
          '<select id="cxSubSelect" class="sim-select" style="min-height:36px;padding:6px 10px;font-size:0.84rem;">' +
            '<option value="all">全部設施／工作台（' + catPool.length + ' 筆）</option>' +
            subNames.map(sn => '<option value="' + esc(sn) + '"' + (subFilter === sn ? ' selected' : '') + '>' + esc(sn) + '</option>').join('') +
          '</select>' +
          '<span style="font-size:0.8rem;color:var(--accent-cyan);font-weight:700;">符合 ' + filtered.length + ' 筆配方（點擊卡片展開詳情＆底層材料）</span>' +
        '</div>';

      const gridHtml = shown.length
        ? '<div class="cx-card-grid">' +
            shown.map(r => {
              const isSel = selRcp && r.id === selRcp.id;
              const rFav = favIds.has(r.id);
              return '<button type="button" class="cx-rcp-card' + (isSel ? ' active' : '') + '" data-cx-pick-rcp="' + esc(r.id) + '">' +
                '<div class="cx-rcp-top">' +
                  '<strong style="color:var(--text-main);font-size:0.9rem;">' + (rFav ? '⭐ ' : '') + esc(r.name) + ' <span class="hl-gold" style="font-size:0.78rem;">×' + (r.out || 1) + '</span></strong>' +
                  '<span class="r-tag">' + esc(r.catLabel) + '</span>' +
                '</div>' +
                '<div class="cx-rcp-meta">' + esc(r.sub || r.fac) + (r.time ? '・⏱️ ' + esc(r.time) : '') + '</div>' +
                '<div class="cx-rcp-ings">' + r.ings.map(i => esc(i.n) + '×' + i.q).join('、') + '</div>' +
              '</button>';
            }).join('') +
          '</div>'
        : '<div class="empty-state visible" style="margin-top:8px;">' +
            (catFilter === 'fav'
              ? '尚未收藏任何常用配方；點選任一配方後按上方「☆ 收藏常用」即可加入此清單。'
              : '找不到符合條件的配方，請換個關鍵字或切換「🔄 查材料」模式。') +
          '</div>';

      const moreHtml = remaining > 0
        ? '<div class="load-more-wrap"><button type="button" class="load-more-btn" id="cxLoadMoreBtn">顯示更多配方（還有 ' + remaining + ' 筆）</button></div>'
        : '';

      dynBody.innerHTML = detailHtml + catTabsHtml + gridHtml + moreHtml;

      dynBody.querySelectorAll('[data-cx-cat]').forEach(btn => {
        btn.addEventListener('click', () => {
          catFilter = btn.getAttribute('data-cx-cat');
          subFilter = 'all';
          visibleLimit = 36;
          renderAll();
        });
      });

      const subSel = document.getElementById('cxSubSelect');
      if (subSel) {
        subSel.addEventListener('change', () => {
          subFilter = subSel.value;
          visibleLimit = 36;
          renderAll();
        });
      }

      dynBody.querySelectorAll('[data-cx-pick-rcp]').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedRecipeId = btn.getAttribute('data-cx-pick-rcp');
          craftBatches = 1;
          timerToastMsg = '';
          renderAll();
          const box = document.getElementById('cxDetailCard');
          if (box) box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      });

      const favBtn = document.getElementById('cxToggleFavBtn');
      if (favBtn) {
        favBtn.addEventListener('click', () => {
          const id = favBtn.getAttribute('data-cx-fav');
          if (!id) return;
          if (favIds.has(id)) favIds.delete(id);
          else favIds.add(id);
          persistFavs();
          renderAll();
        });
      }

      ['cxTimerSelfBtn', 'cxTimerAllBtn'].forEach(btnId => {
        const tb = document.getElementById(btnId);
        if (tb) {
          tb.addEventListener('click', () => {
            const mins = Number(tb.getAttribute('data-cx-tmins')) || 1;
            const lbl = tb.getAttribute('data-cx-tlabel') || '加工倒數';
            if (typeof window.MABI_ADD_TIMER === 'function') {
              window.MABI_ADD_TIMER(lbl, mins, false);
              timerToastMsg = '✓ 已加入「⏳ 計時」：' + lbl + '（' + mins + ' 分鐘），可點擊頁首計時按鈕查看進度。';
              renderAll();
            }
          });
        }
      });

      dynBody.querySelectorAll('[data-cx-batch]').forEach(btn => {
        btn.addEventListener('click', () => {
          craftBatches = Number(btn.getAttribute('data-cx-batch')) || 1;
          renderAll();
        });
      });

      const bInp = document.getElementById('cxBatchInput');
      if (bInp) {
        bInp.addEventListener('change', () => {
          const v = parseInt(bInp.value, 10);
          craftBatches = isNaN(v) ? 1 : Math.max(1, Math.min(999, v));
          renderAll();
        });
      }

      const moreBtn = document.getElementById('cxLoadMoreBtn');
      if (moreBtn) {
        moreBtn.addEventListener('click', () => {
          visibleLimit += 36;
          renderAll();
        });
      }

      bindCrossLinks();
    }

    function renderMaterialMode() {
      const rawKw = norm(searchKw);
      const aliasTarget = SEARCH_ALIASES[rawKw] || '';
      const kw = rawKw.toLowerCase();
      const aliasLow = aliasTarget.toLowerCase();

      let filteredMats = allMaterials.filter(m => {
        if (!kw) return true;
        const mn = norm(m.name).toLowerCase();
        return mn.includes(kw) || (aliasLow && mn.includes(aliasLow));
      });

      if (kw && filteredMats.length > 1) {
        const rankMat = m => {
          const mn = norm(m.name).toLowerCase();
          if (mn === kw || (aliasLow && mn === aliasLow)) return 0;
          if (mn.startsWith(kw) || (aliasLow && mn.startsWith(aliasLow))) return 1;
          return 2;
        };
        filteredMats = filteredMats.slice().sort((a, b) => rankMat(a) - rankMat(b) || (b.useCount - a.useCount));
      }

      let hasMatResult = true;
      if (kw) {
        if (filteredMats.length > 0) {
          const curInFiltered = filteredMats.some(m => m.normKey === selectedMatNorm);
          if (autoSelectBestOnSearch || !curInFiltered) {
            selectedMatNorm = filteredMats[0].normKey;
            derivedCatFilter = 'all';
            derivedVisibleLimit = 18;
            expandedDirectCats.clear();
          }
        } else {
          hasMatResult = false;
        }
      } else if (!selectedMatNorm || (!recipesByNormIng[selectedMatNorm] && !barterByNormMat[selectedMatNorm])) {
        selectedMatNorm = allMaterials[0] ? allMaterials[0].normKey : '';
      }
      autoSelectBestOnSearch = false;

      const matMatchBar = (kw && filteredMats.length > 1)
        ? '<div class="alt-quick-chips" style="margin-top:8px;">' +
            '<span class="pill-group-lbl" style="align-self:center;">符合材料（' + filteredMats.length + ' 種，點擊切換）：</span>' +
            filteredMats.slice(0, 10).map(m =>
              '<button type="button" class="alt-quick-btn' + (m.normKey === selectedMatNorm ? ' active' : '') + '" data-cx-pick-mat="' + esc(m.normKey) + '">' + esc(m.name) + ' (' + m.useCount + ')</button>'
            ).join('') +
          '</div>'
        : '';

      const matName = displayNameByNorm[selectedMatNorm] || selectedMatNorm;
      const uses = recipesByNormIng[selectedMatNorm] || [];
      const bUses = barterByNormMat[selectedMatNorm] || [];
      const gInfo = findGatherInfo(matName);
      const isCraftable = !!(recipesByNormProd[selectedMatNorm] && recipesByNormProd[selectedMatNorm].length);
      const { derivedList, viaSummary } = hasMatResult ? getDownstreamUses(selectedMatNorm) : { derivedList: [], viaSummary: [] };

      // 依 7 大製作分類整理「直接使用此材料」清單
      const groups = { processing: [], cooking: [], pharmacy: [], handicraft: [], weapon: [], armor: [], decor: [] };
      uses.forEach(u => {
        if (groups[u.recipe.cat]) groups[u.recipe.cat].push(u);
      });

      function colorizeTowns(htmlStr) {
        return htmlStr
          .replace(/山米爾臨時營地|山米爾平原|山米爾/g, m => '<span class="town-samil">' + m + '</span>')
          .replace(/堤爾克那|提爾克那/g, m => '<span class="town-tir">' + m + '</span>')
          .replace(/杜加德走廊/g, m => '<span class="town-dugald">' + m + '</span>')
          .replace(/杜巴頓/g, m => '<span class="town-dunbarton">' + m + '</span>')
          .replace(/庫漢/g, m => '<span class="town-colhen">' + m + '</span>')
          .replace(/班克爾/g, m => '<span class="town-bangor">' + m + '</span>')
          .replace(/萊爾特丘陵/g, m => '<span class="town-lairt">' + m + '</span>')
          .replace(/艾明馬夏/g, m => '<span class="town-emain">' + m + '</span>');
      }

      const gatherBanner = gInfo
        ? '<div class="cx-gather-banner">' +
            '<div>' +
              '<strong style="color:var(--accent-cyan);">📍 推薦採集點（' + esc(gInfo.item.name) + '）：</strong>' +
              '<span style="color:var(--text-sub);">' + colorizeTowns(esc(gInfo.item.locations.replace(/\n/g, ' ／ '))) + '</span>' +
              '<div style="font-size:0.77rem;color:var(--text-muted);margin-top:2px;">掛機追蹤：' + colorizeTowns(esc(gInfo.item.tracking.replace(/\n/g, ' ／ '))) + '</div>' +
            '</div>' +
            '<button type="button" class="cx-mini-link gather" data-cx-go-gather="' + esc(gInfo.catId) + '::' + esc(gInfo.item.id) + '">👉 看完整採集教學</button>' +
          '</div>'
        : '';

      const barterHtml = bUses.length
        ? '<div class="cx-sub-box" style="margin-bottom:10px;border-left:3px solid var(--accent-gold);">' +
            '<div class="cx-sub-title" style="color:var(--accent-gold);">🔄 NPC 以物易物直接收購（全 10 區共 ' + bUses.length + ' 處）</div>' +
            '<ul class="clean-list">' +
              bUses.map(b =>
                '<li>' +
                  (b.star === 2 ? '<span class="hl-gold">★★</span> ' : (b.star === 1 ? '<span class="hl-gold">★</span> ' : (b.bp ? '☆ ' : ''))) +
                  '<strong>' + colorizeTowns(esc(b.npc)) + '</strong>：交付 <strong>×' + esc(b.qty) + '</strong> → 換取 <strong class="hl-emerald">' + colorizeTowns(esc(b.get)) + '</strong>' +
                  (b.limit ? ' <span style="font-size:0.75rem;color:var(--text-muted);">（' + esc(b.limit) + '）</span>' : '') +
                '</li>'
              ).join('') +
            '</ul>' +
          '</div>'
        : '';

      const directGroupsHtml = REV_GROUP_DEFS
        .filter(g => groups[g.k] && groups[g.k].length > 0)
        .map(g => {
          const list = groups[g.k];
          const isExp = expandedDirectCats.has(g.k);
          const cap = isExp ? list.length : 12;
          const shownList = list.slice(0, cap);
          const rem = list.length - shownList.length;
          return '<div class="cx-sub-box" style="margin-bottom:10px;">' +
            '<div class="cx-sub-title">' + g.title + '（' + list.length + ' 項・點擊成品看完整配方）</div>' +
            '<div class="cx-rev-grid">' +
              shownList.map(u => {
                const r = u.recipe;
                const hasBarter = !!(barterByNormMat[norm(r.name)] && barterByNormMat[norm(r.name)].length);
                return '<button type="button" class="cx-rev-item" data-cx-go-prod-id="' + esc(r.id) + '">' +
                  '<div style="display:flex;justify-content:space-between;gap:6px;align-items:baseline;">' +
                    '<strong style="color:var(--text-main);font-size:0.86rem;">' + esc(r.name) + ' <span class="hl-gold">×' + (r.out || 1) + '</span></strong>' +
                    '<span class="cx-qty-badge">耗此料 ×' + u.qty + '</span>' +
                  '</div>' +
                  '<div style="display:flex;justify-content:space-between;align-items:center;gap:4px;margin-top:3px;">' +
                    '<span style="font-size:0.73rem;color:var(--text-muted);">' + esc(r.sub || r.fac) + '</span>' +
                    (hasBarter ? '<span class="cx-barter-mini-tag">🔄 可換物</span>' : '') +
                  '</div>' +
                '</button>';
              }).join('') +
            '</div>' +
            (rem > 0
              ? '<div style="margin-top:8px;"><button type="button" class="cx-inline-more-btn" data-cx-exp-direct="' + g.k + '">展開全部 ' + list.length + ' 項（還有 ' + rem + ' 項）</button></div>'
              : (isExp && list.length > 12 ? '<div style="margin-top:8px;"><button type="button" class="cx-inline-more-btn" data-cx-exp-direct="' + g.k + '">收合此分類</button></div>' : '')) +
          '</div>';
        }).join('');

      // Section 2：透過半成品多階延伸可做出的進階成品（例：牛奶 → 鮮奶油 → 蘋果鮮奶油蛋糕、奶油醬牛排…）
      let derivedHtml = '';
      if (derivedList.length > 0) {
        const dCounts = {};
        derivedList.forEach(d => { dCounts[d.recipe.cat] = (dCounts[d.recipe.cat] || 0) + 1; });
        if (derivedCatFilter !== 'all' && !dCounts[derivedCatFilter]) derivedCatFilter = 'all';
        const filteredDerived = derivedCatFilter === 'all'
          ? derivedList
          : derivedList.filter(d => d.recipe.cat === derivedCatFilter);
        const shownDerived = filteredDerived.slice(0, derivedVisibleLimit);
        const remDerived = filteredDerived.length - shownDerived.length;

        const dTabs =
          '<div class="pill-group" style="margin:6px 0 9px;">' +
            '<button type="button" class="mini-pill-btn' + (derivedCatFilter === 'all' ? ' active' : '') + '" data-cx-dcat="all">全部延伸 (' + derivedList.length + ')</button>' +
            REV_GROUP_DEFS.filter(g => dCounts[g.k] > 0).map(g =>
              '<button type="button" class="mini-pill-btn' + (derivedCatFilter === g.k ? ' active' : '') + '" data-cx-dcat="' + g.k + '">' + g.short + ' (' + dCounts[g.k] + ')</button>'
            ).join('') +
          '</div>';

        const viaLine = viaSummary.length
          ? '<div style="font-size:0.77rem;color:var(--text-muted);margin-bottom:6px;">主要經由半成品：' +
              viaSummary.slice(0, 6).map(v =>
                '<button type="button" class="cx-mini-link rev" style="margin:2px 4px 2px 0;min-height:22px;padding:1px 7px;font-size:0.72rem;" data-cx-go-mat="' + esc(norm(v.name)) + '">' + esc(v.name) + '（' + v.count + '）</button>'
              ).join('') +
              (viaSummary.length > 6 ? ' 等 ' + viaSummary.length + ' 項半成品' : '') +
            '</div>'
          : '';

        derivedHtml =
          '<div class="cx-sub-box cx-derived-box" style="margin-bottom:10px;">' +
            '<div class="cx-sub-title" style="color:var(--accent-emerald);">🌿 加工後可延伸做出的進階成品（共 ' + derivedList.length + ' 項・點成品看完整材料樹）</div>' +
            viaLine +
            dTabs +
            '<div class="cx-rev-grid">' +
              shownDerived.map(d => {
                const r = d.recipe;
                const hasBarter = !!(barterByNormMat[norm(r.name)] && barterByNormMat[norm(r.name)].length);
                return '<button type="button" class="cx-rev-item" data-cx-go-prod-id="' + esc(r.id) + '">' +
                  '<div style="display:flex;justify-content:space-between;gap:6px;align-items:baseline;">' +
                    '<strong style="color:var(--text-main);font-size:0.86rem;">' + esc(r.name) + ' <span class="hl-gold">×' + (r.out || 1) + '</span></strong>' +
                    '<span class="r-tag">' + esc(r.catLabel) + '</span>' +
                  '</div>' +
                  '<div style="margin-top:3px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px;">' +
                    '<span class="cx-via-tag">↳ 經由：' + esc(d.viaChain.join(' → ')) + '</span>' +
                    (hasBarter ? '<span class="cx-barter-mini-tag">🔄 可換物</span>' : '') +
                  '</div>' +
                '</button>';
              }).join('') +
            '</div>' +
            (remDerived > 0
              ? '<div style="margin-top:8px;"><button type="button" class="cx-inline-more-btn" id="cxMoreDerivedBtn">顯示更多延伸成品（還有 ' + remDerived + ' 項）</button></div>'
              : '') +
          '</div>';
      }

      const aliasNote = (aliasTarget && rawKw !== aliasTarget)
        ? '<div style="font-size:0.76rem;color:var(--accent-gold);margin-top:3px;">💡 遊戲內正式材料名稱為「' + esc(aliasTarget) + '」，已自動為您對齊全部成品。</div>'
        : '';

      const detailHtml = hasMatResult
        ? matMatchBar +
          '<div class="cx-detail-card" id="cxDetailCard">' +
            '<div class="cx-detail-head">' +
              '<div>' +
                '<span class="r-tag" style="margin-right:6px;">🔄 材料反向查詢</span>' +
                '<strong style="color:var(--text-main);font-size:1.06rem;">' + esc(matName) + '</strong> ' +
                '<span style="font-size:0.82rem;color:var(--accent-emerald);font-weight:700;">' +
                  '直接用於 ' + uses.length + ' 項配方' +
                  (derivedList.length ? ' ＋ 延伸可做 ' + derivedList.length + ' 項進階成品' : '') +
                  (bUses.length ? ' ＋ ' + bUses.length + ' 處以物易物' : '') +
                '</span>' +
                aliasNote +
              '</div>' +
              (isCraftable ? '<button type="button" class="sim-btn primary" style="min-height:34px;padding:5px 11px;font-size:0.78rem;" data-cx-go-prod="' + esc(selectedMatNorm) + '">📦 看「' + esc(matName) + '」怎麼製作 →</button>' : '') +
            '</div>' +
            gatherBanner +
            barterHtml +
            (directGroupsHtml || '') +
            derivedHtml +
            (!directGroupsHtml && !derivedHtml && !bUses.length ? '<div style="font-size:0.82rem;color:var(--text-muted);">此材料目前主要用於活動或任務用途。</div>' : '') +
          '</div>'
        : '<div class="cx-detail-card" id="cxDetailCard" style="text-align:center;color:var(--text-muted);font-size:0.86rem;">' +
            '找不到名稱符合「<strong style="color:var(--text-main);">' + esc(searchKw) + '</strong>」的製作材料；若要查成品需要什麼原料，請切換上方「📦 查成品」模式。' +
          '</div>';

      const shownMats = filteredMats.slice(0, visibleLimit * 2);
      const remMats = filteredMats.length - shownMats.length;
      const matPickerHtml =
        '<div style="margin:12px 0 6px;font-size:0.82rem;color:var(--accent-cyan);font-weight:700;">' +
          '點選任一材料反查直接＋多階延伸用途（共 ' + filteredMats.length + ' 種材料，依直接實用度排序）：' +
        '</div>' +
        '<div class="cx-mat-cloud">' +
          shownMats.map(m => {
            const act = m.normKey === selectedMatNorm ? ' active' : '';
            return '<button type="button" class="cx-mat-pill' + act + '" data-cx-pick-mat="' + esc(m.normKey) + '">' +
              esc(m.name) + ' <span style="opacity:0.75;font-size:0.72rem;">(' + (m.useCount + m.barterCount) + ')</span>' +
            '</button>';
          }).join('') +
        '</div>' +
        (remMats > 0 ? '<div class="load-more-wrap"><button type="button" class="load-more-btn" id="cxLoadMoreMatBtn">顯示更多材料（還有 ' + remMats + ' 種）</button></div>' : '');

      dynBody.innerHTML = detailHtml + matPickerHtml;

      dynBody.querySelectorAll('[data-cx-pick-mat]').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedMatNorm = btn.getAttribute('data-cx-pick-mat');
          derivedCatFilter = 'all';
          derivedVisibleLimit = 18;
          expandedDirectCats.clear();
          renderAll();
          const box = document.getElementById('cxDetailCard');
          if (box) box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      });

      dynBody.querySelectorAll('[data-cx-exp-direct]').forEach(btn => {
        btn.addEventListener('click', () => {
          const k = btn.getAttribute('data-cx-exp-direct');
          if (expandedDirectCats.has(k)) expandedDirectCats.delete(k);
          else expandedDirectCats.add(k);
          renderAll();
        });
      });

      dynBody.querySelectorAll('[data-cx-dcat]').forEach(btn => {
        btn.addEventListener('click', () => {
          derivedCatFilter = btn.getAttribute('data-cx-dcat');
          derivedVisibleLimit = 18;
          renderAll();
        });
      });

      const moreDerivedBtn = document.getElementById('cxMoreDerivedBtn');
      if (moreDerivedBtn) {
        moreDerivedBtn.addEventListener('click', () => {
          derivedVisibleLimit += 36;
          renderAll();
        });
      }

      const moreMatBtn = document.getElementById('cxLoadMoreMatBtn');
      if (moreMatBtn) {
        moreMatBtn.addEventListener('click', () => {
          visibleLimit += 36;
          renderAll();
        });
      }

      bindCrossLinks();
    }

    function bindCrossLinks() {
      dynBody.querySelectorAll('[data-cx-go-prod-id]').forEach(btn => {
        btn.addEventListener('click', () => selectProductById(btn.getAttribute('data-cx-go-prod-id')));
      });
      dynBody.querySelectorAll('[data-cx-go-prod]').forEach(btn => {
        btn.addEventListener('click', () => selectProductByNorm(btn.getAttribute('data-cx-go-prod')));
      });
      dynBody.querySelectorAll('[data-cx-go-mat]').forEach(btn => {
        btn.addEventListener('click', () => selectMaterialByNorm(btn.getAttribute('data-cx-go-mat')));
      });
      dynBody.querySelectorAll('[data-cx-go-gather]').forEach(btn => {
        btn.addEventListener('click', () => {
          const [cid, iid] = btn.getAttribute('data-cx-go-gather').split('::');
          if (cid && iid) jumpToGatherItem(cid, iid);
        });
      });
    }

    function renderAll() {
      renderQuickPills();
      if (mode === 'product') renderProductMode();
      else renderMaterialMode();
    }

    modeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        mode = btn.getAttribute('data-cx-mode') === 'material' ? 'material' : 'product';
        visibleLimit = 36;
        if (norm(searchKw)) autoSelectBestOnSearch = true;
        modeBtns.forEach(b => b.classList.toggle('active', b === btn));
        renderAll();
      });
    });

    function syncSearchFromInput() {
      searchKw = searchInp.value;
      if (clearSearchBtn) clearSearchBtn.style.display = searchKw ? 'inline-flex' : 'none';
      visibleLimit = 36;
      autoSelectBestOnSearch = true;
      renderAll();
    }

    if (searchInp) {
      searchInp.addEventListener('compositionstart', () => { isComposing = true; });
      searchInp.addEventListener('compositionend', () => { isComposing = false; syncSearchFromInput(); });
      searchInp.addEventListener('input', () => {
        if (!isComposing) syncSearchFromInput();
      });
    }

    if (clearSearchBtn && searchInp) {
      clearSearchBtn.addEventListener('click', () => {
        searchInp.value = '';
        syncSearchFromInput();
        searchInp.focus();
      });
    }

    renderAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCraftingCodex);
  } else {
    initCraftingCodex();
  }
})();
