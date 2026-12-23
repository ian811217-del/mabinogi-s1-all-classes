/* =====================================================================
   《瑪奇 Mobile》全 20 職業技能特化（Lv.30）＆ 實戰接技 ＋ 10 部位特化輔助器
   機制說明：
   - 主動技能共 6 招（1～5 號主動技 ＋ 6 號絕招），最高上限 Lv.30
   - 關鍵門檻節點：Lv.10 / Lv.15 / Lv.20 / Lv.30（超過 Lv.30 溢出無效益）
   - 全身 10 個裝備部位（武器、徽章、頭／上衣／下裝／手／鞋、項鍊、戒1、戒2）
     每件部位可於鐵匠鋪「特化」指定 3 個技能欄位（預設全技能 +1，3 格特化各 +2）
   ===================================================================== */
(function () {
  const STORAGE_KEY = 'mabi_s1_skill_spec_v1';

  const EQUIP_SLOTS = [
    { key: 'weapon',  icon: '🗡️', name: '武器' },
    { key: 'emblem',  icon: '🏅', name: '徽章' },
    { key: 'head',    icon: '🪖', name: '頭盔' },
    { key: 'body',    icon: '👕', name: '上衣' },
    { key: 'legs',    icon: '👖', name: '下裝' },
    { key: 'hands',   icon: '🧤', name: '手套' },
    { key: 'feet',    icon: '👢', name: '鞋子' },
    { key: 'neck',    icon: '📿', name: '項鍊' },
    { key: 'ring1',   icon: '💍', name: '戒指 1' },
    { key: 'ring2',   icon: '💍', name: '戒指 2' }
  ];

  const FAM_TABS = [
    { key: 'all',     label: '全部 20 職' },
    { key: 'warrior', label: '⚔️ 戰士系 (3)' },
    { key: 'archer',  label: '🏹 弓手系 (3)' },
    { key: 'mage',    label: '🔥 魔法師系 (4)' },
    { key: 'healer',  label: '✨ 治癒師系 (4)' },
    { key: 'bard',    label: '🎵 吟遊系 (3)' },
    { key: 'thief',   label: '🗡️ 盜賊系 (3)' }
  ];

  // 全部 C(6,3) = 20 組 3 技能組合（0-based index: 0..5 代表技能 1..6）
  const ALL_TRIPLES = [];
  for (let a = 0; a < 6; a++) {
    for (let b = a + 1; b < 6; b++) {
      for (let c = b + 1; c < 6; c++) {
        ALL_TRIPLES.push([a, b, c]);
      }
    }
  }

  // 全 20 職業技能槽位名稱（對齊台版官方譯名與 classes-data.js / runes-data.js）、
  // Lv.30 主流／變體特化推薦、實戰起手與循環接技公式
  const CLASS_SPEC_DATA = [
    // ==================== 戰士系 ====================
    {
      id: 'warrior', fam: 'warrior', famLabel: '⚔️ 戰士系', name: '戰士（劍盾）',
      skills: [
        { num: 1, name: '連斬（猛攻+）', role: '鬥志起手／增益' },
        { num: 2, name: '劍刃重擊（崩壞+）', role: '核心強擊／破防' },
        { num: 3, name: '盾牌重擊（突進+）', role: '反擊破防／控場' },
        { num: 4, name: '突擊貫穿（極點+）', role: '蓄力破防爆發' },
        { num: 5, name: '咆哮／挑釁（霸氣+）', role: '吸怪減傷／生存' },
        { num: 6, name: '終結奧義（絕招）', role: '破防期大招' }
      ],
      primary: [1, 2, 4],
      primaryLabel: '1-2-4（猛攻＋崩壞＋突擊）',
      altPresets: [
        {
          label: '2-3-4 破防重擊流',
          nums: [2, 3, 4],
          opener: ['5 挑釁吸仇', '3 盾牌重擊破防', '2 劍刃重擊', '格擋反擊觸發', '4 突擊貫穿爆發'],
          loop: '專職高難副本主坦破防位：以 3 盾擊與 2 劍刃重擊輪替快速削空破防條，BOSS 破防或格擋反擊瞬間集中打出 4（極點+）與 2（崩壞+），1 號僅用來維持鬥志不斷檔。',
          tip: '放棄 1 號傷害，改將 3 號盾牌重擊拉滿 Lv.30，最大化破防效率與反擊期單段爆發。'
        }
      ],
      priorityOrder: [2, 4, 1, 3, 6, 5],
      opener: ['1 連斬起手', '5 挑釁穩仇', '2 劍刃重擊', '3 盾牌重擊破防', '4 突擊貫穿'],
      loop: '常駐以 1 維持鬥志與猛攻增益，2 與 3 輪流削破防條；BOSS 進入無防備或格擋反擊瞬間，立即砸 4（極點+）與 2（崩壞+）吃滿 2.5 倍破防增傷。',
      tip: '5 號挑釁與減傷吃基礎機制即可，特化優先全給 2、4、1（或 2、3、4）放大破防爆發倍率。'
    },
    {
      id: 'greatsword', fam: 'warrior', famLabel: '⚔️ 戰士系', name: '大劍戰士',
      skills: [
        { num: 1, name: '旋轉斬（旋轉+／截斷+）', role: '後握起手／範圍清怪' },
        { num: 2, name: '上挑重擊（反擊+）', role: '前握疊節奏／反擊' },
        { num: 3, name: '踐踏（封鎖+／憤怒+）', role: '前握控場／減傷' },
        { num: 4, name: '劈裂（彈力+）', role: '架勢切換／蓄力加速' },
        { num: 5, name: '大劍術（狂戰士+）', role: '招牌核爆重擊' },
        { num: 6, name: '絕招重斬（絕招）', role: '滿節奏斬殺大招' }
      ],
      primary: [1, 4, 5],
      primaryLabel: '1-4-5（旋轉＋彈力＋大劍術）',
      altPresets: [
        {
          label: '1-5-6 核爆絕招流',
          nums: [1, 5, 6],
          opener: ['1 旋轉斬起手', '4 劈裂切前握', '2／3 疊滿節奏', '5 大劍術核爆', '開 6 絕招重斬收尾'],
          loop: '圍繞短軸高爆發運作：先以 1、4、2／3 快速集滿節奏與覺醒窗口，於 BOSS 破防或隊友增傷期間連續砸出 Lv.30 的 5 大劍術與 6 號絕招重斬，追求最高單輪爆發上限。',
          tip: '將 4 號改為僅吃架勢切換機能，把 6 號絕招衝滿 Lv.30，特別適合深淵與短軸團本王戰。'
        },
        {
          label: '1-2-5 反擊架勢流',
          nums: [1, 2, 5],
          opener: ['1 旋轉斬（後握）', '4 劈裂切前握', '2 上挑重擊（反擊+）', '3 踐踏霸體硬吃', '5 大劍術反打核爆'],
          loop: '搭配飾品「反擊+」走貼身換血反打節奏：前握期間高頻使用 2 號上挑重擊觸發反擊增傷並高速疊節奏，接 5 號大劍術收割，後握階段用 1 號旋轉斬補範圍傷害與清雜。',
          tip: '有裝「反擊+」時 2 號輸出佔比顯著上升，優先 1-2-5 滿 Lv.30，4 號留作加速工具技即可。'
        }
      ],
      priorityOrder: [5, 1, 4, 6, 2, 3],
      opener: ['3 踐踏霸體', '1 旋轉斬（後握）', '4 劈裂切前握', '5 大劍術（蓄滿）', '5 二段收尾'],
      loop: '依「後握 1 → 4 彈力切前握並加速蓄力 → 2／3 補滿節奏 → 5 大劍術核爆」循環；切忌未切架勢硬憋蓄力，善用 4 號彈力大幅縮短前後搖。',
      tip: '5 號「大劍術」為全職最高單發倍率核心，無論哪套流派必最優先滿 30 級。'
    },
    {
      id: 'swordmaster', fam: 'warrior', famLabel: '⚔️ 戰士系', name: '劍術士',
      skills: [
        { num: 1, name: '貫通連擊（貫通+）', role: '高速起手／銜接秘劍' },
        { num: 2, name: '壓迫斬（壓迫+）', role: '近身壓制／補劍氣' },
        { num: 3, name: '劍舞（舞者+／血風+）', role: '範圍連段／疊層' },
        { num: 4, name: '秘劍（平靜+／落花+）', role: '10 層劍氣核心增傷' },
        { num: 5, name: '看破／一閃（一閃+）', role: '反擊斬殺爆發' },
        { num: 6, name: '終結奧義（絕招）', role: '滿層劍氣爆發大招' }
      ],
      primary: [3, 4, 5],
      primaryLabel: '3-4-5（劍舞＋秘劍＋一閃）',
      altPresets: [
        {
          label: '1-4-5 貫通平靜流',
          nums: [1, 4, 5],
          opener: ['1 貫通連擊起手', '4 秘劍（平靜+）', '1 貫通刷新銜接', '4 秘劍二連疊劍氣', '5 一閃斬殺收尾'],
          loop: '標準 S1 飾品「貫通+／平靜+／一閃+」專用短循環：捨棄長動畫劍舞，直接以「1 → 4 → 4 → 5」高頻起手並靠「平靜+」快速堆滿 10 層劍氣，專注亮起時持續穿插 1 與 4 維持高密度單體輸出。',
          tip: '飾品裝「貫通+」而非血風／舞者時，1 號使用率遠高於 3 號，固定 1-4-5 滿 Lv.30 手感最滑順。'
        }
      ],
      priorityOrder: [4, 5, 3, 1, 6, 2],
      opener: ['1 貫通起手', '3 劍舞疊層', '4 秘劍（平靜）', '4 秘劍二連', '5 一閃收尾'],
      loop: '專注亮起時打「1 → 3 → 4 → 4 → 5」，專注不足則打「1 → 4 → 4 → 5」；透過「平靜+」快速疊滿 10 層劍氣後開 6 絕招與 5 一閃爆發。',
      tip: '4 號「秘劍」與 5 號「一閃」佔比最高，兩者必先滿 30；第 3 招依飾品選 3（血風/舞者）或 1（貫通）。'
    },

    // ==================== 弓手系 ====================
    {
      id: 'archer', fam: 'archer', famLabel: '🏹 弓手系', name: '弓手（短弓）',
      skills: [
        { num: 1, name: '穿心箭／連射（致命性+）', role: '核心主力輸出' },
        { num: 2, name: '席捲連射（席捲+／矯捷+）', role: '高頻連段／王戰核心' },
        { num: 3, name: '箭雨靈巧（靈巧+）', role: '累積疾馳之風' },
        { num: 4, name: '老鷹射擊（隼+／追蹤+）', role: '彈射補刀／追蹤' },
        { num: 5, name: '脫逃步／錨箭（錨+）', role: '位移拉距／累積風能' },
        { num: 6, name: '絕招箭雨（絕招）', role: '爆發收尾大招' }
      ],
      primary: [1, 3, 5],
      primaryLabel: '1-3-5（致命性＋靈巧＋錨箭）',
      altPresets: [
        {
          label: '1-2-5 席捲手操流',
          nums: [1, 2, 5],
          opener: ['5 錨箭＋走位拉距', '2 席捲連射起手', '1 → 1 穿心連射', '4 老鷹補刀', '5 補風能 → 2 → 1 循環'],
          loop: '搭配「席捲+」專打高難王戰手操循環：靠 5 號錨箭維持安全距離與疾馳之風，進爆發期以 2 號席捲連射銜接 1 號穿心箭打出無斷檔單體連射，3 號退居補能副位。',
          tip: '手操王戰裝「席捲+」時，2 號實戰佔比高於 3 號，優先 1-2-5 滿 Lv.30 單體秒傷更高。'
        }
      ],
      priorityOrder: [1, 5, 3, 2, 4, 6],
      opener: ['5 錨箭＋走位', '1 → 1 連射', '4 老鷹射擊', '5 補風能', '3 → 3 → 1 → 1 傾瀉'],
      loop: '靠 3、5 號技持續累積「疾馳之風」，同時穿插走位保持移速轉攻擊增益，風能到位即以 1 號箭雨連射高頻傾瀉，空檔補 4 與普攻。',
      tip: '1 號為絕對輸出核心必先 Lv.30；注意天賦覆蓋規則，避免把特化浪費在未裝飾品強化的副技能上。'
    },
    {
      id: 'crossbowman', fam: 'archer', famLabel: '🏹 弓手系', name: '弩手',
      skills: [
        { num: 1, name: '爆裂射擊（火藥+）', role: '裝填強化弩箭' },
        { num: 2, name: '電擊爆破（觸電+／裂隙+）', role: '屬性掛傷／高頻核心' },
        { num: 3, name: '滑步反轉（反轉+／干擾+）', role: '位移裝填／刷新節奏' },
        { num: 4, name: '狂風連弩（連鎖+）', role: '核心連射爆發引擎' },
        { num: 5, name: '散彈電流（散彈+／電流+）', role: '範圍補傷／感電' },
        { num: 6, name: '絕招齊射（絕招）', role: '高倍率單體爆發' }
      ],
      primary: [2, 3, 4],
      primaryLabel: '2-3-4（電擊爆破＋反轉＋連鎖連弩）',
      altPresets: [
        {
          label: '1-4-6 絕招砲台流',
          nums: [1, 4, 6],
          opener: ['1 爆裂射擊（火藥+）裝填', '4 狂風連弩連射', '2 補觸發印記', '4 再發傾瀉', '覺醒同步開 6 絕招齊射'],
          loop: '高覺醒／高冷卻組態走定點砲台爆發：以 1（火藥+）強化彈藥起手，緊接 4 狂風連弩傾瀉並快速充能絕招，配合 8★ 徽章覺醒窗口砸出 Lv.30 的 6 號絕招齊射壓縮爆發時間軸。',
          tip: '將 1、4、6 拉滿 Lv.30 強化單體裝填爆發與大招上限，適合隊友能穩定控場的團本環境。'
        },
        {
          label: '3-4-6 滑步爆發流',
          nums: [3, 4, 6],
          opener: ['3 滑步反轉裝填', '4 狂風連弩', '2 補段數', '3 滑步閃招兼補彈', '4 → 6 絕招收尾'],
          loop: '強調靈活走位與爆發並重：利用 3 號滑步反轉一邊躲 BOSS 地板技能、一邊瞬間補彈刷新 4 號狂風連弩，大招亮起直接砸 Lv.30 的 6 號絕招收割。',
          tip: '兼顧滑步高頻位移傷害與大招倍率，適合需要頻繁走位的深淵與高難王戰。'
        }
      ],
      priorityOrder: [4, 2, 3, 6, 1, 5],
      opener: ['4 狂風連弩', '2 電擊爆破', '4 連鎖再發', '2 續接', '3 滑步反轉 → 1 裝填'],
      loop: '以「4 → 2 → 4 → 2 → 4 → 3 → 1」穿插連射為骨架，依冷卻節奏高速交錯 4 與 2 疊滿 3 層印記，再用 3（反轉+）與 1 無縫補彈。',
      tip: '4 號「狂風連弩」為弩手靈魂必滿 30；若走電弩流（觸電+）務必將 2 號一併特化至 30。'
    },
    {
      id: 'longbowman', fam: 'archer', famLabel: '🏹 弓手系', name: '長弓兵',
      skills: [
        { num: 1, name: '狙擊貫穿（內傷+／破碎+）', role: '掛內傷持續增傷' },
        { num: 2, name: '頑強箭矢（頑強+）', role: '連發補刀／大招後連射' },
        { num: 3, name: '超音波射擊（超音波+／飛燕+）', role: '核心蓄力狙擊' },
        { num: 4, name: '震盪射擊（崩落+／颶風+）', role: '強擊範圍狙擊' },
        { num: 5, name: '集中瞄準（集中+）', role: '團隊暴率增益／蓄力增傷' },
        { num: 6, name: '長弓絕招（絕招）', role: '高昂感高速充能大招' }
      ],
      primary: [3, 4, 6],
      primaryLabel: '3-4-6（超音波＋震盪＋高頻絕招）',
      altPresets: [
        {
          label: '3-5-6 團隊暴率流',
          nums: [3, 5, 6],
          opener: ['5 集中瞄準上全隊暴率', '3 超音波蓄力狙擊', '1 內傷掛標', '4 震盪補高昂感', '6 絕招 → 2 → 2 → 3'],
          loop: '團本增傷兼狙擊打法：優先卡 CD 開啟 5 號「集中+」確保全隊吃滿暴率與自身蓄力加成，蓄力狙擊集中打 3 號超音波，並透過高昂感高頻開出 Lv.30 的 6 號絕招。',
          tip: '將 4 號讓位給 5 號集中，特化 3-5-6 滿 Lv.30，同時拉高團隊暴擊收益與個人大招爆發。'
        }
      ],
      priorityOrder: [3, 4, 6, 5, 1, 2],
      opener: ['4 震盪起手', '3 超音波蓄力', '2 補射', '1 內傷掛標', '5 集中 → 3 → 4'],
      loop: '保持最遠安全射程穩定吃滿強擊判定，快速累積「高昂感」；絕招亮起即打「6 絕招 → 2 → 2 → 2 → 3」的高密度狙擊爆發窗口。',
      tip: '長弓兵絕招充能極快且倍率頂尖，6 號大招與 3、4 號蓄力狙擊為必滿 30 首選。'
    },

    // ==================== 魔法師系 ====================
    {
      id: 'mage', fam: 'mage', famLabel: '🔥 魔法師系', name: '魔法師',
      skills: [
        { num: 1, name: '雷電／超載（落雷+／雷鳴+）', role: '高頻雷系主輸出' },
        { num: 2, name: '隕石火球（隕石+）', role: '火系範圍爆發' },
        { num: 3, name: '霜刺冰槍（霜刺+）', role: '冰系控場／元素觸發' },
        { num: 4, name: '山崩岩擊（山崩+／岩石+）', role: '破防／三元素起手' },
        { num: 5, name: '元素增幅（增幅+／閃爍+）', role: '法力護盾／增傷位移' },
        { num: 6, name: '元素奧義（絕招）', role: '全元素爆發大招' }
      ],
      primary: [1, 2, 3],
      primaryLabel: '1-2-3（雷電＋隕石＋霜刺三元素）',
      altPresets: [
        {
          label: '1-2-4 隕石山崩破防流',
          nums: [1, 2, 4],
          opener: ['4 山崩岩擊破防起手', '1 雷電超載觸發強化矢', '2 隕石範圍轟炸', '3 霜刺補冰元素', '4 冷卻轉好即續砸'],
          loop: '搭配「山崩+」主打高破防與範圍爆發：以 Lv.30 的 4 號山崩作為主軸頻繁削破防條，緊接 1 雷電與 2 隕石吃滿元素傷害，3 號霜刺僅作觸發三元素循環之過渡技。',
          tip: '裝備「山崩+」打深淵群怪或需要法師補破防時，1-2-4 滿 Lv.30 的破防與清場效率優於 1-2-3。'
        }
      ],
      priorityOrder: [1, 2, 3, 4, 6, 5],
      opener: ['4 山崩起手', '1 雷電超載', '2 隕石轟炸', '3 霜刺接續', '5 增幅循環'],
      loop: '起手「4 → 1」觸發大師徽章強化矢，接著依冷卻順序交替施放 1、2、3 維持灼傷／冰結／感電覆蓋，4、5 依破防與魔力護盾需求補位。',
      tip: '三元素循環全靠 1、2、3 號技能倍率撐起傷害，標準固定 1-2-3 滿 30 最穩。'
    },
    {
      id: 'firemage', fam: 'mage', famLabel: '🔥 魔法師系', name: '火焰術士',
      skills: [
        { num: 1, name: '火種投擲（火種+）', role: '高頻疊灼傷／過熱主力' },
        { num: 2, name: '火柱熱風（火柱+／熱風+）', role: '範圍灼傷／過渡技' },
        { num: 3, name: '烈焰火炮（青焰+／火力+）', role: '青焰核爆核心' },
        { num: 4, name: '熔岩噴發（噴發+）', role: '大範圍引爆／疊過熱' },
        { num: 5, name: '灰燼點火（灰燼+／點火+）', role: '過熱減 CD／爆發核心' },
        { num: 6, name: '煉獄絕招（絕招）', role: '過熱期大範圍核爆' }
      ],
      primary: [1, 3, 5],
      primaryLabel: '1-3-5（火種＋青焰火炮＋灰燼）',
      altPresets: [
        {
          label: '1-5-6 灰燼絕招流',
          nums: [1, 5, 6],
          opener: ['4 熔岩噴發鋪灼傷', '5 灰燼點火進過熱', '1 → 1 → 1 火種連發減 CD', '5 灰燼二連引爆', '滿過熱開 6 煉獄絕招'],
          loop: '走「灰燼+」雙爆發軸：減少 3 號火炮佔比，透過 4 與 5 快速點燃過熱，期間狂按 Lv.30 的 1 號火種刷新 5 號灰燼，並把 6 號煉獄絕招精準卡在過熱＋覺醒窗口砸出極限核爆。',
          tip: '1、5、6 全滿 Lv.30 專攻 BOSS 爆發窗口，特別契合 8★ 覺醒徽章與團本短軸輸出。'
        }
      ],
      priorityOrder: [1, 5, 3, 6, 4, 2],
      opener: ['3 烈焰火炮', '4 熔岩噴發', '5 灰燼點火', '2 熱風續疊', '1 → 1 → 5 過熱傾瀉'],
      loop: '控管「過熱（Burning）」層數為核心：先用 3、4、5 堆起過熱減 CD 窗口，再高頻穿插 1 號與 3 號打出持續高爆發，過熱滿層時砸 5 與 6 號大招。',
      tip: '青焰流選 1-3-5、灰燼核爆流選 1-5-6；1 號與 5 號在兩套流派皆為必滿 30 核心。'
    },
    {
      id: 'icemage', fam: 'mage', famLabel: '🔥 魔法師系', name: '冰霜術士',
      skills: [
        { num: 1, name: '冰劍斬擊（冰劍+／水晶+）', role: '高頻冰劍疊層' },
        { num: 2, name: '北風寒潮（北風+）', role: '雙發冰控／疊霜氣' },
        { num: 3, name: '冰柱碎片（冰柱+／碎片+）', role: '範圍凍結／破防' },
        { num: 4, name: '凜冬冰川（冬+／冰川+）', role: '核心大範圍冰傷／護盾' },
        { num: 5, name: '極光領域（極光+）', role: '法坦減傷／霜氣循環' },
        { num: 6, name: '極寒絕招（絕招）', role: '高頻刷新爆發大招' }
      ],
      primary: [4, 5, 6],
      primaryLabel: '4-5-6（凜冬冰川＋極光＋極寒絕招）',
      altPresets: [
        {
          label: '1-4-6 冰劍輸出流',
          nums: [1, 4, 6],
          opener: ['4 凜冬起手掛盾', '2 → 2 北風疊霜氣', '1 → 1 → 1 冰劍（冰劍+）連斬', '5 極光續盾', '6 極寒絕招收尾'],
          loop: '偏重個人秒傷的輸出冰法：裝備「冰劍+」後以 1 號高頻冰劍斬擊作為常駐主力輸出，4 號凜冬兼顧大範圍冰傷與護盾，5 號極光維持基本減傷即可，快速把 6 號大招刷出來連砸。',
          tip: '隊伍不缺坦度、想拉高冰法個人輸出時，把 5 號特化改投資給 1 號冰劍至 Lv.30。'
        }
      ],
      priorityOrder: [4, 5, 6, 1, 2, 3],
      opener: ['4 凜冬起手掛盾', '2 → 2 北風疊霜', '1 → 1 → 1 冰劍旋轉', '5 極光開領域', '6 極寒絕招'],
      loop: '先開 4 與 5 穩住護盾與霜氣循環，接著用 2、1 高速周轉冰劍與減 CD，藉霜氣機制不斷把 6 號絕招提前轉好砸出。',
      tip: 'S1 冰法核心火力與法坦護盾高度集中於後半段 4、5、6 號技能，主流固定 4-5-6 滿 30。'
    },
    {
      id: 'lightningmage', fam: 'mage', famLabel: '🔥 魔法師系', name: '電擊術士',
      skills: [
        { num: 1, name: '雷霆霹靂（雷霆+／霹靂+）', role: '過充電主力核爆' },
        { num: 2, name: '閃光力場（力場+／閃光+）', role: '蓄力引導／範圍感電' },
        { num: 3, name: '雷電導管（導管+）', role: '感電連鎖／過充電循環' },
        { num: 4, name: '電擊帷幕（帷幕+）', role: '多段充能／高速疊電' },
        { num: 5, name: '雷電放電（放電+／喚起+）', role: '核心放電爆發' },
        { num: 6, name: '天雷絕招（絕招）', role: '滿充能終極爆發' }
      ],
      primary: [1, 5, 6],
      primaryLabel: '1-5-6（雷霆＋放電＋天雷絕招）',
      altPresets: [
        {
          label: '1-3-5 導管循環流',
          nums: [1, 3, 5],
          opener: ['3 雷電導管起手掛感電', '4 → 4 → 4 快速充能', '5 放電引爆', '3 導管連鎖續電', '1 雷霆霹靂亮燈砸出'],
          loop: '追求極致平穩長軸秒傷：以「導管+」強化 3 號連鎖感電與過充電覆蓋率，常駐維持 3 → 4 → 5 → 1 高頻順暢循環，不依賴大招 CD 也能打滿穩定持續火力。',
          tip: '適合長軸團本與自動／半自動戰鬥，將 6 號大招讓位給 3 號導管滿 Lv.30，循環下限更穩。'
        }
      ],
      priorityOrder: [1, 5, 6, 3, 4, 2],
      opener: ['5 放電起手', '4 → 4 → 4 疊充能', '2 閃光力場', '3 導管連鎖', '1 雷霆霹靂引爆'],
      loop: '以 4 號多段連按與 2、3 號快速進入「過充電」狀態；技能亮燈觸發強化瞬間，精準砸出 1 號雷霆與 5 號放電，大招轉好即開 6 號。',
      tip: '1 號與 5 號為電法爆發雙核心必滿 30，第 3 招在 6 號絕招（高上限）與 3 號導管（穩循環）間擇一。'
    },

    // ==================== 治癒師系 ====================
    {
      id: 'healer', fam: 'healer', famLabel: '✨ 治癒師系', name: '治癒師',
      skills: [
        { num: 1, name: '生命誓約（誓約+／開花+）', role: '核心單群擴散治療' },
        { num: 2, name: '壓抑衝擊（壓抑+）', role: '補位輸出／干擾' },
        { num: 3, name: '生命波浪（波浪+／悸動+）', role: '全隊擴散補＋溢補傷' },
        { num: 4, name: '守護光輪（光輪+／包覆+）', role: '持續回血／減傷護盾' },
        { num: 5, name: '神聖光暈（光暈+）', role: '範圍增益／溢補輸出' },
        { num: 6, name: '聖光絕招（絕招）', role: '團血緊急拉滿大招' }
      ],
      primary: [1, 3, 4],
      primaryLabel: '1-3-4（誓約＋波浪＋光輪）',
      altPresets: [
        {
          label: '1-3-5 溢補輸出流',
          nums: [1, 3, 5],
          opener: ['1 誓約連攜隊友', '3 生命波浪觸發溢補傷', '5 神聖光暈（光暈+）範圍輸出', '4 光輪補 HOT', '常駐 3 → 5 → 1 溢補循環'],
          loop: '團隊生存壓力低或單人日常／深淵時使用：裝備「光暈+」讓 5 號轉為範圍增益兼溢補輸出，高頻輪轉 1、3、5 在維持滿血的同時把溢補轉化為可觀副輸出。',
          tip: '1、3 號維持滿 Lv.30 確保補量基礎，將 4 號改換為 5 號光暈滿 Lv.30 拉高推圖與副輸出效率。'
        }
      ],
      priorityOrder: [1, 3, 4, 5, 6, 2],
      opener: ['4 光輪開盾掛 HOT', '3 波浪擴散治療', '1 誓約連攜隊友', '5 光暈補增益', '常駐 4 → 3 循環'],
      loop: '確保隊友連結不斷線，優先卡 CD 施放「4 → 3」維持高覆蓋率擴散治療與溢補傷害，1 號補單體與團隊銜接，關鍵滅團點留 6 號絕招救場。',
      tip: '1 號與 3 號同時決定團隊補量與溢補傷害上限，雙必滿 30；第 3 招依副本壓力選 4（穩盾）或 5（輸出）。'
    },
    {
      id: 'priest', fam: 'healer', famLabel: '✨ 治癒師系', name: '祭司',
      skills: [
        { num: 1, name: '神聖祝福（祝福+／連結+）', role: '核心連結治療／增益' },
        { num: 2, name: '守護羽翼（羽翼+）', role: '護盾減傷／機動輔助' },
        { num: 3, name: '神聖審判（審判+／車輪+）', role: '神聖輸出／團隊輔助' },
        { num: 4, name: '神聖犧牲（犧牲+／聖戰+）', role: '團隊增傷／淨化補血' },
        { num: 5, name: '神聖光束（光束+）', role: '輸出祭司連射核心' },
        { num: 6, name: '神聖庇護（絕招）', role: '全隊大盾／救場大招' }
      ],
      primary: [1, 3, 5],
      primaryLabel: '1-3-5（連結＋審判＋光束雙棲流）',
      altPresets: [
        {
          label: '2-3-5 羽翼護盾流',
          nums: [2, 3, 5],
          opener: ['2 守護羽翼（羽翼+）上盾', '4 聖戰／犧牲增益', '3 神聖審判', '5 → 5 → 5 光束連發', '機制前預開 2 羽翼扛傷'],
          loop: '高難團本高壓機制特化打法：在 BOSS 全場 AOE 或點名前預先施放 Lv.30 的 2 號「羽翼+」拉起厚實護盾，空檔穿插 3 號審判與 5 號光束維持團隊輔助與神聖輸出。',
          tip: '裝備「羽翼+」開荒高難深淵／團本時，把 1 號讓位給 2 號羽翼滿 Lv.30，團隊容錯大幅提升。'
        }
      ],
      priorityOrder: [1, 5, 3, 2, 4, 6],
      opener: ['4 聖戰／犧牲起手', '1 連結隊友', '3 審判掛效果', '5 → 5 → 5 光束連發', '2 羽翼補盾'],
      loop: '純補向維持 1 連結與 4、2 團隊盾覆蓋；輸出光束流則打「4 → 1 → 3 → 5 → 5 → 5」，確保護隊與 5 號增傷光束不斷檔。',
      tip: '祭司補量與光束輸出皆高度吃技能等級，3 與 5 號幾乎必點，剩餘 1 格在 1（連結）與 2（羽翼）間擇一。'
    },
    {
      id: 'monk', fam: 'healer', famLabel: '✨ 治癒師系', name: '修道士',
      skills: [
        { num: 1, name: '奔襲（因果+／海嘯+）', role: '核心突進連打／破防' },
        { num: 2, name: '霹靂雷震（報應+／雷震+）', role: '高頻雷擊核心輸出' },
        { num: 3, name: '守護淨化（淨化+）', role: '團隊淨化護盾／治療' },
        { num: 4, name: '業火連擊（業火+）', role: '覺悟疊層／範圍火傷' },
        { num: 5, name: '光輝祝聖（光輝+／祝聖+）', role: '增益領域／覺悟發動' },
        { num: 6, name: '武僧奧義（絕招）', role: '爆發兼團輔大招' }
      ],
      primary: [1, 2, 3],
      primaryLabel: '1-2-3（因果奔襲＋雷震＋淨化護盾）',
      altPresets: [
        {
          label: '1-2-4 業火純輸出流',
          nums: [1, 2, 4],
          opener: ['5 光輝開領域', '4 業火連擊（業火+）疊覺悟', '2 雷震 → 1 奔襲', '覺悟重置續打 4 → 2 → 1', '3 號僅於淨化剛需時按'],
          loop: '雙補隊伍或單刷追求極限近戰 DPS：以 4 號「業火+」取代 3 號淨化作為第三輸出主力，靠覺悟刷新冷卻打出高密度「4 → 2 → 1」連擊循環，3 號保留在隊友吃異常狀態時救場即可。',
          tip: '不需扛主淨化職責時選 1-2-4 滿 Lv.30，近戰爆發與範圍清怪速度顯著優於 1-2-3。'
        }
      ],
      priorityOrder: [1, 2, 3, 4, 5, 6],
      opener: ['5 光輝起手', '2 雷震', '1 奔襲', '2 再接雷震', '4 業火 → 3 淨化盾'],
      loop: '依「5 → 2 → 1 → 2 → 4 → 2 → 1 → 3 → 4」貼身連打，善用「覺悟」重置冷卻機制讓 1、2 號高頻輸出，同時以 3 號即時幫隊友淨化上盾。',
      tip: '修道士核心強度高度集中在前三招，1-2-3 為韓台服公認最穩正統滿 30 配置。'
    },
    {
      id: 'dark-wizard', fam: 'healer', famLabel: '✨ 治癒師系', name: '暗黑術士 (NEW)',
      skills: [
        { num: 1, name: '生命力吸收（榨取+／節制+）', role: '補血／控侵蝕／壓血核爆' },
        { num: 2, name: '黑暗之握（束縛+）', role: '中心高倍率範圍主輸出' },
        { num: 3, name: '黑色長槍／深淵之槍（深淵+）', role: '遠程穿刺／壓血連射' },
        { num: 4, name: '扭曲的聖域／誓約（墮落+／地獄+）', role: '侵蝕領域／高傷持續 DoT' },
        { num: 5, name: '混沌的祭禮／黃昏時刻（狂氣+／祭司長+）', role: '滿侵蝕附身核心引擎' },
        { num: 6, name: '黑暗（絕招）', role: '附身期高倍率收尾大招' }
      ],
      primary: [2, 4, 5],
      primaryLabel: '2-4-5（束縛＋墮落＋狂氣黃昏主流）',
      altPresets: [
        {
          label: '1-3-5 深淵榨取壓血流',
          nums: [1, 3, 5],
          opener: ['3 深淵之槍（深淵+）遠程壓血', '4 扭曲聖域補侵蝕', '5 儀式：黃昏時刻進附身', '3 深淵之槍連射', '1 生命力吸收（榨取+）壓血引爆兼控血'],
          loop: '高風險高報酬壓血核爆變體：裝備「榨取+／深淵+／狂氣+」，主動壓低自身血線吃滿深淵之槍高倍率連射，並以 Lv.30 的 1 號「榨取+」在極限血量間完成高傷爆發與回血平衡；務必避開無預警範圍地板技。',
          tip: '改走 1-3-5 滿 Lv.30 最大化深淵之槍與榨取倍率；建議防具搭配「掠奪者」追擊吸血提高容錯。'
        }
      ],
      priorityOrder: [5, 2, 4, 3, 1, 6],
      opener: ['4 扭曲聖域鋪場', '2 黑暗之握', '3 黑色長槍堆侵蝕', '5 儀式：黃昏時刻（啟動附身）', '亮燈即按 2／4 連發'],
      loop: '開局快速輪完 4 → 2 → 3 → 5 進入「儀式：黃昏時刻」長駐附身狀態；附身期間優先按亮燈強化後的 2（束縛+）與 4（墮落+），血線偏低時穿插 1 號吸收與防具「掠奪者」追擊吸血穩血。',
      tip: '走主流黃昏侵蝕流（束縛+／墮落+／狂氣+）直接 2-4-5 滿 30；若走壓血核爆流則切 1-3-5。'
    },

    // ==================== 吟遊系 ====================
    {
      id: 'bard', fam: 'bard', famLabel: '🎵 吟遊系', name: '吟遊詩人',
      skills: [
        { num: 1, name: '急襲變奏（急襲+／變奏+）', role: '起手連奏／節奏疊層' },
        { num: 2, name: '嘲弄旋律（嘲弄+）', role: '敵方弱化／干擾' },
        { num: 3, name: '共鳴和弦（和弦+）', role: '全隊攻擊／暴率核心 Buff' },
        { num: 4, name: '即興忘我（即興+／忘我+）', role: '續奏增幅／冷卻加速' },
        { num: 5, name: '機智欺瞞（機智+／欺瞞+）', role: '團隊機能／干擾補傷' },
        { num: 6, name: '終極樂章（絕招）', role: '全隊大爆發增益大招' }
      ],
      primary: [3, 4, 6],
      primaryLabel: '3-4-6（和弦＋即興＋終極樂章）',
      altPresets: [
        {
          label: '2-3-4 弱化干擾流',
          nums: [2, 3, 4],
          opener: ['3 和弦上全隊 Buff', '2 嘲弄旋律（嘲弄+）掛弱化', '4 即興延長增益＆加速', '1 急襲補連奏', '常駐維持 3／4／2 全覆蓋'],
          loop: '長軸高難副本偏重全場覆蓋：不賭 6 號大招單波窗口，而是卡 CD 常駐維持 3 和弦、4 即興雙增益與 Lv.30 的 2 號嘲弄弱化，穩定拉高全隊整場 DPS 與減輕前排壓力。',
          tip: '適合多段轉場或長軸拉鋸戰，把 6 號改為 2 號滿 Lv.30 確保全程弱化收益不中斷。'
        }
      ],
      priorityOrder: [3, 4, 6, 2, 1, 5],
      opener: ['3 和弦上全隊 Buff', '4 即興延長增益', '2 嘲弄掛弱化', '1 急襲補傷', '王爆發窗口開 6 樂章'],
      loop: '第一優先維持 3 號與 4 號全隊增益覆蓋不斷檔，穿插 2 號弱化 BOSS 與 1 號補自身輸出，隊友開覺醒或破防窗口同步開 6 號大招。',
      tip: '3 號與 4 號為團隊增傷核心必先滿 30，6 號大招則直接拉高團隊爆發上限。'
    },
    {
      id: 'musician', fam: 'bard', famLabel: '🎵 吟遊系', name: '樂師',
      skills: [
        { num: 1, name: '共鳴調律（調律+／共鳴+）', role: '氛圍起手／循環潤滑' },
        { num: 2, name: '魅惑博愛（魅惑+／博愛+）', role: '弱化疊層／持續法傷' },
        { num: 3, name: '凶星奏鳴（凶星+）', role: '高頻核心疊層輸出' },
        { num: 4, name: '二重速奏（速奏+／二重奏+）', role: '高頻連擊／施法加速' },
        { num: 5, name: '終章獨奏（終章+）', role: '單體超高倍率核爆收尾' },
        { num: 6, name: '豎琴奧義（絕招）', role: '滿弱化爆發大招' }
      ],
      primary: [2, 3, 5],
      primaryLabel: '2-3-5（凶星＋魅惑＋終章）',
      altPresets: [
        {
          label: '3-4-5 調律速奏流',
          nums: [3, 4, 5],
          opener: ['1 調律（調律+）開氛圍', '4 速奏（速奏+）提速連擊', '3 凶星 → 普攻 → 3', '4 續接連擊疊層', '5 終章獨奏核爆收尾'],
          loop: '裝備「調律+／速奏+／終章+」主打高速連擊循環：透過 1 號調律與 4 號速奏大幅加快施法與連擊段數，穿插普攻取消 3 號凶星後搖，更快輪出 5 號「終章+」單體收尾核爆。',
          tip: '不帶魅惑改走速奏連擊體系時，直接將 2 號改換為 4 號滿 Lv.30，循環速度與手感明顯提升。'
        }
      ],
      priorityOrder: [5, 3, 2, 4, 1, 6],
      opener: ['1 調律起手', '普攻取消後搖', '3 凶星 → 普攻 → 3', '4 速奏／2 魅惑疊弱化', '5 終章收尾核爆'],
      loop: '善用「技能 → 普攻」取消演奏後搖（如 1 → 普 → 3 → 普 → 3 → 普 → 4 → 3 → 普 → 5），把敵人弱化疊滿後砸出 5 號「終章+」單體核爆。',
      tip: '5 號「終章+」與 3 號「凶星+」必滿 30；第 3 招依飾品選 2（魅惑+）或 4（速奏+）。'
    },
    {
      id: 'dancer', fam: 'bard', famLabel: '🎵 吟遊系', name: '舞者',
      skills: [
        { num: 1, name: '蝶舞轉換（轉換+／蝴蝶+）', role: '優雅／熱情切換核心' },
        { num: 2, name: '熱情步法（熱情+）', role: '攻速疊層／近身輸出' },
        { num: 3, name: '優雅腳步（腳步+／來臨+）', role: '位移閃招＋高頻連擊' },
        { num: 4, name: '清爽簡潔（清爽+／簡潔+）', role: '節奏銜接／收尾增幅' },
        { num: 5, name: '喝采終舞（喝采+）', role: '滿層節奏核心爆發' },
        { num: 6, name: '華麗絕招（絕招）', role: '高速連段終極收尾' }
      ],
      primary: [1, 3, 5],
      primaryLabel: '1-3-5（轉換＋腳步＋喝采）',
      altPresets: [
        {
          label: '3-5-6 高上限絕招流',
          nums: [3, 5, 6],
          opener: ['1 轉換切入起手', '3 腳步貼身連段', '2 → 4 快速滿節奏', '5 喝采滿層爆發', '吃滿覺醒開 6 華麗絕招'],
          loop: '搭配大師徽章的高上限爆發變體：1 號「轉換+」只作切換優雅／熱情狀態之起手，將特化點數轉給 6 號華麗絕招，配合 3 號腳步與 5 號喝采在覺醒期打出整套極限連段收割。',
          tip: '適合熟練掌握狀態切換與爆發軸的進階舞者，3-5-6 滿 Lv.30 的王戰峰值高於 1-3-5。'
        }
      ],
      priorityOrder: [5, 3, 1, 6, 2, 4],
      opener: ['1 轉換切入起手', '3 腳步貼身連擊', '2 熱情疊攻速', '4 銜接換狀態', '5 喝采滿層爆發'],
      loop: '在「優雅」與「熱情」雙狀態間交替施放 1、3、2、4 快速疊滿節奏層數，滿層即以 5 號「喝采+」砸出高頻爆發，善用 3 號腳步無敵與位移躲地板紅圈。',
      tip: 'S1 飾品全面換成「轉換+／腳步+／喝采+」，直接對應 1-3-5 滿 30 效益最直觀。'
    },

    // ==================== 盜賊系 ====================
    {
      id: 'thief', fam: 'thief', famLabel: '🗡️ 盜賊系', name: '盜賊',
      skills: [
        { num: 1, name: '毒刃投擲（毒性+／投擲+）', role: '高頻疊毒／遠近銜接' },
        { num: 2, name: '狡猾背刺（狡猾+）', role: '技能直傷／連擊核心' },
        { num: 3, name: '奇襲引爆（爆炸+／縝密+）', role: '瞬移背刺＋引爆劇毒' },
        { num: 4, name: '毒霧陷阱（毒霧+）', role: '範圍疊毒／減速＋迴避' },
        { num: 5, name: '暗影潛行（暮色+／注入+）', role: '全技能減 CD 靈魂技' },
        { num: 6, name: '暗殺奧義（絕招）', role: '破隱爆發收尾大招' }
      ],
      primary: [1, 3, 4],
      primaryLabel: '1-3-4（毒性＋爆炸奇襲＋毒霧）',
      altPresets: [
        {
          label: '2-3-4 技能直傷流',
          nums: [2, 3, 4],
          opener: ['5 潛行（暮色+）減 CD', '4 毒霧陷阱降防掛毒', '2 狡猾背刺（狡猾+）直傷', '3 奇襲（爆炸+）貼背爆發', '2 冷卻一好立刻續刺'],
          loop: '偏重匕首近身直傷與短軸連刺：減少 1 號遠程毒刃比重，靠 5 號潛行刷新冷卻後，連續打出 Lv.30 的 2 號狡猾背刺與 3 號爆炸奇襲，配合 4 號毒霧迴避增益貼背猛攻。',
          tip: '裝備「狡猾+」且主打近身背刺直傷時，選 2-3-4 滿 Lv.30 單體直傷爆發更高。'
        }
      ],
      priorityOrder: [3, 4, 1, 2, 5, 6],
      opener: ['5 潛行（暮色+）', '4 毒霧陷阱掛毒', '1 毒刃補滿層數', '3 奇襲（爆炸+）引爆', '2 背刺補傷'],
      loop: '圍繞「5 潛行刷新 CD → 4 毒霧＋1 疊滿中毒創傷 → 3 奇襲一次引爆」三部曲循環；注意潛行不會免疫 BOSS 範圍地板技，務必閃開紅圈再瞬移背刺。',
      tip: '5 號「暮色+」主要吃刷新冷卻機制不必硬上 30；把 3 號爆炸奇襲與 4 號毒霧優先滿 30 傷害差距最大。'
    },
    {
      id: 'fighter', fam: 'thief', famLabel: '🗡️ 盜賊系', name: '格鬥家',
      skills: [
        { num: 1, name: '弱點連拳（弱點+／衝撞+）', role: '高倍率破綻爆發' },
        { num: 2, name: '前進突進踢（前進+／跳躍+）', role: '高速貼臉起手派生' },
        { num: 3, name: '爆發踏擊（爆發力+）', role: '連續技過渡／增益' },
        { num: 4, name: '爆裂擊破拳（擊破+）', role: '貼身重拳破防收尾' },
        { num: 5, name: '空翻強擊（強擊+／熱血+）', role: '核心重擊派生引擎' },
        { num: 6, name: '武術奧義（絕招）', role: '開啟 5-4-4 高密度爆發' }
      ],
      primary: [1, 5, 6],
      primaryLabel: '1-5-6（弱點＋空翻強擊＋絕招）',
      altPresets: [
        {
          label: '1-4-5 貼身重拳流',
          nums: [1, 4, 5],
          opener: ['2 前進突進貼臉', '5 空翻強擊派生', '4 爆裂擊破拳重擊', '1 弱點連拳吃滿會心', '常駐 5 → 4 → 4 → 1 連打'],
          loop: '高冷卻縮減專用常駐連打流：裝備冷卻達標後不依賴 6 號絕招冷卻，全程貼身無縫循環「5 → 4 → 4 → 1」，讓 Lv.30 的 4 號擊破重拳與 5、1 號全程維持高壓破防與輸出。',
          tip: '副詞條「快速技能」疊高、能順暢常駐 5-4-4 連打時，1-4-5 滿 Lv.30 的長軸總傷更穩。'
        }
      ],
      priorityOrder: [5, 1, 6, 4, 2, 3],
      opener: ['2 前進突進貼臉', '3 踏擊派生', '5 空翻強擊', '1 弱點爆裂重拳', '開 6 絕招打 5 → 4 → 4'],
      loop: '標準起手為「2 → 3 → 5 → 1／4」無縫派生，確保被動「會心一擊」精準卡在 5、1 主力段；大招期間切換高密度「5 → 4 → 4」或「5 → 5 → 5 → 4」貼身連打。',
      tip: '5 號空翻與 1 號弱點為必滿 30 雙核心；裝備副詞條務必兼顧快速技能／冷卻，否則連招易出現空窗。'
    },
    {
      id: 'dualblades', fam: 'thief', famLabel: '🗡️ 盜賊系', name: '雙刀客',
      skills: [
        { num: 1, name: '千針連刺（千針+／裂傷+）', role: 'S1 極限攻速核心主傷' },
        { num: 2, name: '滿月雙斬（滿月+）', role: '快速疊疾風氣息' },
        { num: 3, name: '旋風連斬（旋風+／基本+）', role: '範圍連擊／補氣泡' },
        { num: 4, name: '嚎叫疾風（強化+／速行+）', role: '4 層氣息強化收尾' },
        { num: 5, name: '滑翔狂怒（疾馳+）', role: '鎖定追擊＋核心爆發' },
        { num: 6, name: '雙劍奧義（絕招）', role: '攻速滿載爆發大招' }
      ],
      primary: [1, 5, 6],
      primaryLabel: '1-5-6（千針＋滑翔疾馳＋絕招）',
      altPresets: [
        {
          label: '1-4-5 強化疾風流',
          nums: [1, 4, 5],
          opener: ['5 滑翔疾馳貼臉', '2 滿月 → 3 旋風疊 4 層氣泡', '4 嚎叫疾風（強化+）核爆', '1 千針連刺刷新 CD', '再次 4 層強化砸 4／1 循環'],
          loop: '圍繞 4 層疾風氣息「強化嚎叫疾風」打穩定循環：2、3、5 快速疊滿 4 層後優先將強化留給 Lv.30 的 4 號「強化+」或 1 號「千針+」，不仰賴 6 號大招週期即可全程高頻爆發。',
          tip: '走強化 4 號循環或偏重常駐推圖／長軸王戰時，把 6 號換為 4 號滿 Lv.30 整體覆蓋率更佳。'
        }
      ],
      priorityOrder: [1, 5, 6, 4, 2, 3],
      opener: ['5 滑翔疾馳貼臉', '2 滿月疊氣泡', '3 旋風補滿 4 層', '1 千針（強化版）連刺', '4 嚎叫疾風／6 絕招'],
      loop: '透過 2、3、5 快速累積血條下方的 4 層「疾風氣息」，疊滿 4 層務必把強化狀態交給 1 號「千針+」或 4 號「強化+」，並靠普攻觸發再充能無縫刷新冷卻。',
      tip: '1 號「千針+」與 5 號「疾馳+」為 S1 雙刀核心必滿 30，第 3 招依是否主走大招軸在 6 與 4 之間選擇。'
    }
  ];

  const SPEC_BY_ID = {};
  CLASS_SPEC_DATA.forEach(c => { SPEC_BY_ID[c.id] = c; });

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ==================== 10 部位最佳化核心演算法 ====================
  // 真實反映 Lv.10 / 15 / 20 / 30 關鍵門檻跳升與 >30 溢等懲罰
  function milestoneValue(effLv) {
    let v = effLv * 1.0;
    if (effLv >= 10) v += 1.5;
    if (effLv >= 15) v += 2.0;
    if (effLv >= 20) v += 4.0;
    if (effLv >= 30) v += 8.5;
    return v;
  }

  function computeTotals(slots) {
    const raw = [0, 0, 0, 0, 0, 0];
    slots.forEach(sl => {
      const a = Number(sl.allBonus) || 0;
      const p = Number(sl.pickBonus) || 0;
      for (let i = 0; i < 6; i++) raw[i] += a;
      (sl.picks || []).forEach(idx => {
        if (idx >= 0 && idx < 6) raw[idx] += p;
      });
    });
    const eff = raw.map(v => Math.min(30, v));
    const overflow = raw.map(v => Math.max(0, v - 30));
    return { raw, eff, overflow, totalOverflow: overflow.reduce((a, b) => a + b, 0) };
  }

  function buildSkillWeights(spec, targetNums, mode) {
    // 依職業優先權排序目標 3 招（避免按技能編號排序導致第 5 招核心排在後面）
    const order0 = (spec.priorityOrder || [1, 2, 3, 4, 5, 6]).map(n => n - 1);
    const rankOf = idx => {
      const p = order0.indexOf(idx);
      return p >= 0 ? p : 99;
    };
    const targets0 = targetNums.map(n => n - 1).sort((a, b) => rankOf(a) - rankOf(b));
    const nonTargets0 = order0.filter(i => !targets0.includes(i));
    const weights = [1, 1, 1, 1, 1, 1];
    const caps = [30, 30, 30, 30, 30, 30];

    if (mode === 'top3') {
      // 主力 3 招優先衝滿 30，餘數自動補第 4、5 優先技（零溢出）
      weights[targets0[0]] = 12.0;
      weights[targets0[1]] = 11.4;
      weights[targets0[2]] = 10.8;
      if (nonTargets0[0] !== undefined) weights[nonTargets0[0]] = 5.0;
      if (nonTargets0[1] !== undefined) weights[nonTargets0[1]] = 3.2;
      if (nonTargets0[2] !== undefined) weights[nonTargets0[2]] = 1.6;
    } else if (mode === 'bal4') {
      // 4 招門檻均衡：主力前 2 招滿 30，第 3 與第 4 優先招精準踩中 Lv.20 門檻
      weights[targets0[0]] = 13.0;
      weights[targets0[1]] = 12.2;
      weights[targets0[2]] = 9.2;
      caps[targets0[2]] = 20;
      if (nonTargets0[0] !== undefined) {
        weights[nonTargets0[0]] = 8.8;
        caps[nonTargets0[0]] = 20;
      }
      if (nonTargets0[1] !== undefined) weights[nonTargets0[1]] = 3.2;
      if (nonTargets0[2] !== undefined) weights[nonTargets0[2]] = 1.5;
    } else if (mode === 'bal5') {
      // 5 招門檻分攤：第 1 主力滿 30，其餘 4 招盡量均分踩中 Lv.20 門檻
      weights[targets0[0]] = 13.5;
      const quad = [targets0[1], targets0[2], nonTargets0[0], nonTargets0[1]].filter(x => x !== undefined);
      quad.forEach((idx, i) => {
        weights[idx] = 9.0 - i * 0.25;
        caps[idx] = 20;
      });
      if (nonTargets0[2] !== undefined) weights[nonTargets0[2]] = 1.5;
    }
    return { weights, caps };
  }

  function evaluateObjective(slots, weights, caps) {
    const { eff, overflow } = computeTotals(slots);
    let score = 0;
    for (let s = 0; s < 6; s++) {
      const cap = caps[s];
      const capped = Math.min(cap, eff[s]);
      const extraAboveCap = Math.max(0, eff[s] - cap);
      // 達標指定門檻給予高權重；溢等給適度重罰（允許 +3 單件從 28→31 跨過 Lv.30 大門檻，但嚴懲無意義多餘溢出）
      score += weights[s] * milestoneValue(capped) + (weights[s] * 0.18) * extraAboveCap - 24 * overflow[s];
    }
    return score;
  }

  function optimizeSlots(inputSlots, spec, targetNums, mode) {
    const slots = inputSlots.map(sl => ({
      ...sl,
      picks: sl.locked ? sl.picks.slice(0, 3) : []
    }));
    const { weights, caps } = buildSkillWeights(spec, targetNums, mode);

    const unlockedIdxs = slots
      .map((sl, idx) => ({ idx, locked: sl.locked, pb: sl.pickBonus }))
      .filter(x => !x.locked)
      .sort((a, b) => b.pb - a.pb)
      .map(x => x.idx);

    // Stage 1: Greedy assignment for each unlocked slot
    unlockedIdxs.forEach(idx => {
      let bestTriple = ALL_TRIPLES[0];
      let bestScore = -Infinity;
      for (let t = 0; t < ALL_TRIPLES.length; t++) {
        slots[idx].picks = ALL_TRIPLES[t];
        const sc = evaluateObjective(slots, weights, caps);
        if (sc > bestScore) {
          bestScore = sc;
          bestTriple = ALL_TRIPLES[t];
        }
      }
      slots[idx].picks = bestTriple.slice();
    });

    // Stage 2: Coordinate-descent local search (guarantees exact threshold alignment & zero avoidable overflow)
    for (let pass = 0; pass < 6; pass++) {
      let improved = false;
      for (let u = 0; u < unlockedIdxs.length; u++) {
        const idx = unlockedIdxs[u];
        let curScore = evaluateObjective(slots, weights, caps);
        let bestTriple = slots[idx].picks;
        for (let t = 0; t < ALL_TRIPLES.length; t++) {
          slots[idx].picks = ALL_TRIPLES[t];
          const sc = evaluateObjective(slots, weights, caps);
          if (sc > curScore + 1e-6) {
            curScore = sc;
            bestTriple = ALL_TRIPLES[t];
            improved = true;
          }
        }
        slots[idx].picks = bestTriple.slice();
      }
      if (!improved) break;
    }

    return slots;
  }

  function makeDefaultSlots(targetNums, allBonus = 1, pickBonus = 2) {
    const picks0 = targetNums.map(n => n - 1).sort((a, b) => a - b);
    return EQUIP_SLOTS.map(eq => ({
      key: eq.key,
      allBonus,
      pickBonus,
      locked: false,
      picks: picks0.slice()
    }));
  }

  function initSkillSpecTool() {
    const root = document.getElementById('skillSpecRoot');
    if (!root) return;

    let selectedClassId = 'dark-wizard';
    try {
      const pinned = localStorage.getItem('mabi_s1_main_class_v1') || '';
      if (pinned && SPEC_BY_ID[pinned]) selectedClassId = pinned;
    } catch (e) {}
    let famFilter = 'all';
    let savedByClass = {};
    let toastMsg = '';

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) savedByClass = JSON.parse(raw) || {};
    } catch (e) {}

    function persist() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(savedByClass)); } catch (e) {}
    }

    function getClassState(cid) {
      const spec = SPEC_BY_ID[cid] || CLASS_SPEC_DATA[0];
      if (!savedByClass[cid] || !Array.isArray(savedByClass[cid].slots) || savedByClass[cid].slots.length !== 10) {
        savedByClass[cid] = {
          targetNums: spec.primary.slice(),
          optMode: 'top3',
          gearPreset: 'std',
          slots: makeDefaultSlots(spec.primary, 1, 2)
        };
      }
      return savedByClass[cid];
    }

    function computeEfficacyIndex(spec, eff) {
      // 以該職業 6 招權重計算實戰期望效益（滿分 100 = 該職理想 30/30/30/10/10/10 基準以上）
      const order0 = spec.priorityOrder.map(n => n - 1);
      const w = [0, 0, 0, 0, 0, 0];
      const scale = [12, 11, 10, 5.5, 3.5, 2];
      order0.forEach((sIdx, rank) => { w[sIdx] = scale[rank] || 2; });
      const cur = eff.reduce((sum, lv, idx) => sum + w[idx] * milestoneValue(lv), 0);
      const refEff = [10, 10, 10, 10, 10, 10];
      spec.primary.forEach(n => { refEff[n - 1] = 30; });
      const ref = refEff.reduce((sum, lv, idx) => sum + w[idx] * milestoneValue(lv), 0);
      return Math.round((cur / Math.max(1, ref)) * 100);
    }

    function render() {
      const spec = SPEC_BY_ID[selectedClassId] || CLASS_SPEC_DATA[0];
      const st = getClassState(spec.id);
      const totals = computeTotals(st.slots);
      const effIdx = computeEfficacyIndex(spec, totals.eff);
      const lv30Count = totals.eff.filter(v => v >= 30).length;
      const lv20Count = totals.eff.filter(v => v >= 20).length;
      const lockedCount = st.slots.filter(s => s.locked).length;

      // 1. 職業切換列
      const classSelectHtml =
        '<div class="sp-top-select-bar">' +
          '<label for="spClassSelect" style="font-size:0.84rem;font-weight:800;color:var(--accent-gold);">🎯 選擇職業：</label>' +
          '<select id="spClassSelect" class="sim-select" style="flex:1 1 220px;max-width:340px;" aria-label="選擇特化與接技職業">' +
            CLASS_SPEC_DATA.map(c =>
              '<option value="' + esc(c.id) + '"' + (c.id === spec.id ? ' selected' : '') + '>' + esc(c.famLabel + '｜' + c.name + '（推 ' + c.primary.join('-') + '）') + '</option>'
            ).join('') +
          '</select>' +
          '<button type="button" class="sim-btn primary" style="min-height:36px;padding:5px 12px;font-size:0.8rem;" data-sp-open-modal="' + esc(spec.id) + '">📖 看此職完整攻略</button>' +
        '</div>';

      // 2. 該職 Lv.30 特化推薦 ＋ 實戰接技卡（依所選主流／變體動態切換右側接技與打法）
      const targetKey = st.targetNums.join('-');
      const isPrimaryMatch = targetKey === spec.primary.join('-');
      const matchedAlt = !isPrimaryMatch
        ? (spec.altPresets || []).find(ap => ap.nums.join('-') === targetKey)
        : null;

      const activeOpener = matchedAlt ? matchedAlt.opener : spec.opener;
      const activeLoop = matchedAlt ? matchedAlt.loop : spec.loop;
      const activeTip = matchedAlt ? matchedAlt.tip : spec.tip;
      const activeModeBadge = matchedAlt
        ? '<span class="sp-mode-tag alt">🔄 變體：' + esc(matchedAlt.label) + '</span>'
        : (isPrimaryMatch
          ? '<span class="sp-mode-tag main">🏆 主流：' + esc(spec.primaryLabel) + '</span>'
          : '<span class="sp-mode-tag custom">✨ 自訂目標 ' + esc(targetKey) + '（顯示主流參考）</span>');

      const presetBtnsHtml =
        '<button type="button" class="sp-preset-btn' + (isPrimaryMatch ? ' active' : '') + '" data-sp-target="' + spec.primary.join(',') + '">' +
          '🏆 主流：' + esc(spec.primaryLabel) +
        '</button>' +
        (spec.altPresets || []).map(ap =>
          '<button type="button" class="sp-preset-btn' + (targetKey === ap.nums.join('-') ? ' active' : '') + '" data-sp-target="' + ap.nums.join(',') + '">' +
            '🔄 變體：' + esc(ap.label) +
          '</button>'
        ).join('');

      const skillChipsHtml = spec.skills.map(sk => {
        const isTarget = st.targetNums.includes(sk.num);
        return '<div class="sp-skill-mini' + (isTarget ? ' is-target' : '') + '">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
            '<span class="sp-skill-num">技 ' + sk.num + '</span>' +
            (isTarget ? '<span class="sp-lv30-tag">推 Lv.30</span>' : '<span class="sp-lv10-tag">副技</span>') +
          '</div>' +
          '<div class="sp-skill-name">' + esc(sk.name) + '</div>' +
          '<div class="sp-skill-role">' + esc(sk.role) + '</div>' +
        '</div>';
      }).join('');

      const comboStepsHtml = activeOpener.map((step, i) =>
        '<span class="sp-combo-step">' + esc(step) + '</span>' +
        (i < activeOpener.length - 1 ? '<span class="sp-combo-arrow">→</span>' : '')
      ).join('');

      const guideCardHtml =
        '<div class="card" id="specClassGuideCard">' +
          '<h2>⚔️ ' + esc(spec.name) + ' — Lv.30 技能特化推薦＆實戰接技</h2>' +
          classSelectHtml +
          '<div class="sp-guide-split">' +
            '<div class="cx-sub-box sp-box-gold">' +
              '<div class="cx-sub-title" style="color:var(--accent-gold);">🏆 推薦特化 3 招（點擊套用目標至下方輔助器）</div>' +
              '<div class="sp-preset-row">' + presetBtnsHtml + '</div>' +
              '<div class="sp-skill-mini-grid">' + skillChipsHtml + '</div>' +
            '</div>' +
            '<div class="cx-sub-box sp-box-cyan">' +
              '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;">' +
                '<div class="cx-sub-title" style="color:var(--accent-cyan);margin-bottom:0;">🎮 實戰起手連段＆輸出循環</div>' +
                activeModeBadge +
              '</div>' +
              '<div class="sp-combo-bar">' + comboStepsHtml + '</div>' +
              '<div class="sp-loop-txt"><strong>實戰循環：</strong>' + esc(activeLoop) + '</div>' +
              '<div class="sp-tip-txt"><strong>特化重點：</strong>' + esc(activeTip) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      // 3. 10 部位技能特化輔助器
      const targetToggleHtml = spec.skills.map(sk => {
        const active = st.targetNums.includes(sk.num);
        return '<button type="button" class="sp-target-chip' + (active ? ' active' : '') + '" data-sp-toggle-target="' + sk.num + '">' +
          '技 ' + sk.num + '・' + esc(sk.name.replace(/（.*?）/g, '')) +
        '</button>';
      }).join('');

      const summaryStatsHtml =
        '<div class="sp-kpi-grid">' +
          '<div class="sp-kpi-card"><span class="sp-kpi-lbl">滿等 Lv.30 招數</span><strong class="sp-kpi-val hl-gold">' + lv30Count + ' 招</strong></div>' +
          '<div class="sp-kpi-card"><span class="sp-kpi-lbl">達 Lv.20+ 門檻</span><strong class="sp-kpi-val hl-cyan">' + lv20Count + ' 招</strong></div>' +
          '<div class="sp-kpi-card"><span class="sp-kpi-lbl">溢等浪費（超過 30）</span><strong class="sp-kpi-val ' + (totals.totalOverflow > 0 ? 'hl-rose' : 'hl-emerald') + '">' +
            (totals.totalOverflow > 0 ? ('⚠️ +' + totals.totalOverflow + ' 級浪費') : '0 級（零浪費）') +
          '</strong></div>' +
          '<div class="sp-kpi-card"><span class="sp-kpi-lbl">特化效益指數</span><strong class="sp-kpi-val hl-emerald">' + effIdx + ' 分</strong></div>' +
        '</div>';

      const skillBarsHtml = spec.skills.map((sk, idx) => {
        const effLv = totals.eff[idx];
        const ov = totals.overflow[idx];
        const pct = Math.min(100, Math.round((effLv / 30) * 100));
        let badge = '<span class="sp-ms-pill base">未達 10</span>';
        let barCls = 'base';
        if (effLv >= 30) { badge = '<span class="sp-ms-pill m30">🏆 Lv.30 滿等</span>'; barCls = 'm30'; }
        else if (effLv >= 20) { badge = '<span class="sp-ms-pill m20">✨ Lv.20 門檻</span>'; barCls = 'm20'; }
        else if (effLv >= 15) { badge = '<span class="sp-ms-pill m15">🔹 Lv.15 門檻</span>'; barCls = 'm15'; }
        else if (effLv >= 10) { badge = '<span class="sp-ms-pill m10">Lv.10 基礎</span>'; barCls = 'm10'; }

        const ovHtml = ov > 0 ? ' <span class="sp-ov-pill">溢出 +' + ov + '</span>' : '';
        const pickCount = st.slots.filter(sl => sl.picks.includes(idx)).length;

        return '<div class="sp-bar-row">' +
          '<div class="sp-bar-head">' +
            '<div><strong class="sp-bar-title">技 ' + sk.num + '｜' + esc(sk.name) + '</strong> <span class="sp-bar-cnt">（' + pickCount + ' / 10 部位特化）</span></div>' +
            '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' + badge + ovHtml + '<strong class="sp-bar-lv">Lv.' + effLv + '</strong></div>' +
          '</div>' +
          '<div class="sp-bar-track">' +
            '<div class="sp-bar-fill ' + barCls + '" style="width:' + pct + '%;"></div>' +
            '<span class="sp-bar-mark" style="left:33.3%;" title="Lv.10"></span>' +
            '<span class="sp-bar-mark" style="left:50%;" title="Lv.15"></span>' +
            '<span class="sp-bar-mark" style="left:66.6%;" title="Lv.20"></span>' +
          '</div>' +
        '</div>';
      }).join('');

      const slotRowsHtml = st.slots.map((sl, sIdx) => {
        const eq = EQUIP_SLOTS[sIdx];
        const tierKey = sl.allBonus + '_' + sl.pickBonus;
        const skillBtns = [0, 1, 2, 3, 4, 5].map(k => {
          const picked = sl.picks.includes(k);
          const isTarget = st.targetNums.includes(k + 1);
          return '<button type="button" class="sp-slot-skill-btn' + (picked ? ' picked' : '') + (isTarget ? ' rec' : '') + '" data-sp-slot="' + sIdx + '" data-sp-sk="' + k + '" title="技 ' + (k + 1) + '：' + esc(spec.skills[k].name) + '">' +
            '<span>' + (k + 1) + '</span>' +
          '</button>';
        }).join('');

        return '<div class="sp-slot-row' + (sl.locked ? ' locked' : '') + '">' +
          '<div class="sp-slot-meta">' +
            '<span class="sp-slot-name">' + eq.icon + ' ' + esc(eq.name) + '</span>' +
            '<select class="sp-tier-sel" data-sp-tier="' + sIdx + '" aria-label="' + esc(eq.name) + '裝備技能加成">' +
              '<option value="1_2"' + (tierKey === '1_2' ? ' selected' : '') + '>標準（全+1 / 3格+2）</option>' +
              '<option value="1_3"' + (tierKey === '1_3' ? ' selected' : '') + '>高階（全+1 / 3格+3）</option>' +
              '<option value="0_2"' + (tierKey === '0_2' ? ' selected' : '') + '>過渡（全+0 / 3格+2）</option>' +
              '<option value="1_1"' + (tierKey === '1_1' ? ' selected' : '') + '>低階（全+1 / 3格+1）</option>' +
            '</select>' +
          '</div>' +
          '<div class="sp-slot-picks">' +
            skillBtns +
            '<span class="sp-pick-cnt' + (sl.picks.length === 3 ? ' ok' : ' warn') + '">' + sl.picks.length + '/3</span>' +
          '</div>' +
          '<div class="sp-slot-lock-wrap">' +
            '<button type="button" class="sp-lock-btn' + (sl.locked ? ' active' : '') + '" data-sp-lock="' + sIdx + '">' +
              (sl.locked ? '🔒 已鎖定' : '🔓 可優化') +
            '</button>' +
          '</div>' +
        '</div>';
      }).join('');

      const simCardHtml =
        '<div class="card" id="specOptimizerCard">' +
          '<h2>🧮 10 部位「技能特化」一鍵最佳化輔助器</h2>' +
          '<p class="lead">選擇目標方案即可一鍵演算 10 個裝備部位各自該選哪 3 個技能位置（零溢等浪費）；若身上已有洗好的部位，可先手動點選並按「🔒 鎖定」，再一鍵最佳化剩餘部位。</p>' +

          '<div class="sp-opt-panel">' +
            '<div class="sp-opt-row">' +
              '<span class="pill-group-lbl">1️⃣ 自訂主力 3 招（已選 ' + st.targetNums.length + '/3）：</span>' +
              '<div class="sp-target-chips">' + targetToggleHtml + '</div>' +
            '</div>' +
            '<div class="sp-opt-row">' +
              '<span class="pill-group-lbl">2️⃣ 全身 10 部位階級快捷設定：</span>' +
              '<div class="sp-btn-row">' +
                '<button type="button" class="mini-pill-btn' + (st.gearPreset === 'std' ? ' active' : '') + '" data-sp-gear="std">標準 6★/7★/8★（全+1 / 3格+2）</button>' +
                '<button type="button" class="mini-pill-btn' + (st.gearPreset === 'high' ? ' active' : '') + '" data-sp-gear="high">高階溢出模擬（全+1 / 3格+3）</button>' +
                '<button type="button" class="mini-pill-btn' + (st.gearPreset === 'purple' ? ' active' : '') + '" data-sp-gear="purple">過渡紫裝（全+0 / 3格+2）</button>' +
              '</div>' +
            '</div>' +
            '<div class="sp-opt-row">' +
              '<span class="pill-group-lbl">3️⃣ 一鍵模擬最佳分配：</span>' +
              '<div class="sp-btn-row">' +
                '<button type="button" class="sp-run-btn primary" data-sp-opt="top3">🔥 3 招極限滿等（30/30/30）</button>' +
                '<button type="button" class="sp-run-btn cyan" data-sp-opt="bal4">⚖️ 4 招門檻均衡（30/30/20/20）</button>' +
                '<button type="button" class="sp-run-btn emerald" data-sp-opt="bal5">🎯 5 招門檻分攤（30/20/20/20/20）</button>' +
                '<button type="button" class="sp-run-btn" id="spUnlockAllBtn">🔓 解除全部鎖定' + (lockedCount ? '（目前鎖 ' + lockedCount + ' 件）' : '') + '</button>' +
                '<button type="button" class="sp-run-btn" id="spCopyPlanBtn">📋 複製 10 部位清單</button>' +
              '</div>' +
            '</div>' +
            (toastMsg ? '<div class="sp-toast">' + esc(toastMsg) + '</div>' : '') +
          '</div>' +

          summaryStatsHtml +
          '<div class="sp-bars-box">' + skillBarsHtml + '</div>' +

          '<div class="sp-slots-wrap">' +
            '<div class="sp-slots-head">' +
              '<span>裝備部位（共 10 件）</span>' +
              '<span>點選該部位要特化的 3 個技能位置（1～6；金框為主力目標）</span>' +
              '<span>鎖定狀態</span>' +
            '</div>' +
            slotRowsHtml +
          '</div>' +
        '</div>';

      // 4. 全 20 職業「Lv.30 特化推薦＆接技」總表
      const filteredTable = CLASS_SPEC_DATA.filter(c => famFilter === 'all' || c.fam === famFilter);
      const tableHtml =
        '<div class="card" id="specAllTableCard">' +
          '<h2>📋 全 20 職業「Lv.30 技能特化」一覽總表</h2>' +
          '<p class="lead">點擊任一職業列即可一鍵切換上方接技詳解，並自動帶入 10 部位特化輔助器模擬最佳配置。</p>' +
          '<div class="pill-group" style="margin-bottom:10px;" id="spFamTabs">' +
            FAM_TABS.map(t =>
              '<button type="button" class="mini-pill-btn' + (famFilter === t.key ? ' active' : '') + '" data-sp-fam="' + t.key + '">' + esc(t.label) + '</button>'
            ).join('') +
          '</div>' +
          '<div class="table-wrap">' +
            '<table>' +
              '<thead><tr>' +
                '<th style="width:17%;">職業</th>' +
                '<th style="width:23%;">主流 Lv.30 特化 3 招</th>' +
                '<th style="width:20%;">替代／變體</th>' +
                '<th style="width:28%;">起手接技速記</th>' +
                '<th style="width:12%;">操作</th>' +
              '</tr></thead>' +
              '<tbody>' +
                filteredTable.map(c =>
                  '<tr' + (c.id === spec.id ? ' class="sp-row-active"' : '') + '>' +
                    '<td><strong>' + esc(c.name) + '</strong><br><span style="font-size:0.73rem;color:var(--text-muted);">' + esc(c.famLabel) + '</span></td>' +
                    '<td><span class="sp-lv30-tag">' + c.primary.join('-') + '</span> <span style="font-size:0.8rem;">' + esc(c.primaryLabel.replace(/^[0-9-]+/, '')) + '</span></td>' +
                    '<td style="font-size:0.79rem;color:var(--text-sub);">' + ((c.altPresets || []).map(a => esc(a.label)).join(' ／ ') || '固定主流') + '</td>' +
                    '<td style="font-size:0.78rem;color:var(--text-sub);">' + esc(c.opener.join(' → ')) + '</td>' +
                    '<td><button type="button" class="rl-act-btn primary" data-sp-pick-cls="' + esc(c.id) + '">🧮 模擬</button></td>' +
                  '</tr>'
                ).join('') +
              '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>';

      root.innerHTML = guideCardHtml + simCardHtml + tableHtml;
      bindEvents(spec, st);
    }

    function bindEvents(spec, st) {
      const sel = document.getElementById('spClassSelect');
      if (sel) {
        sel.addEventListener('change', () => {
          selectedClassId = sel.value;
          toastMsg = '';
          render();
        });
      }

      root.querySelectorAll('[data-sp-open-modal]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (typeof window.MABI_OPEN_CLASS_BY_ID === 'function') {
            window.MABI_OPEN_CLASS_BY_ID(btn.getAttribute('data-sp-open-modal'));
          }
        });
      });

      // 套用主流／變體 3 招目標並立即重算未鎖定部位
      root.querySelectorAll('[data-sp-target]').forEach(btn => {
        btn.addEventListener('click', () => {
          const nums = btn.getAttribute('data-sp-target').split(',').map(Number);
          st.targetNums = nums;
          st.slots = optimizeSlots(st.slots, spec, st.targetNums, st.optMode || 'top3');
          toastMsg = '✓ 已套用目標「' + nums.join('-') + '」並完成 10 部位最佳化分配！';
          persist();
          render();
        });
      });

      // 自訂主力 3 招（點選切換）
      root.querySelectorAll('[data-sp-toggle-target]').forEach(btn => {
        btn.addEventListener('click', () => {
          const num = Number(btn.getAttribute('data-sp-toggle-target'));
          if (st.targetNums.includes(num)) {
            if (st.targetNums.length > 1) st.targetNums = st.targetNums.filter(n => n !== num);
          } else {
            if (st.targetNums.length >= 3) st.targetNums = st.targetNums.slice(1).concat([num]);
            else st.targetNums = st.targetNums.concat([num]);
          }
          st.targetNums.sort((a, b) => a - b);
          if (st.targetNums.length === 3) {
            st.slots = optimizeSlots(st.slots, spec, st.targetNums, st.optMode || 'top3');
            toastMsg = '✓ 已更新自訂目標「' + st.targetNums.join('-') + '」並自動重算未鎖定部位。';
          } else {
            toastMsg = '請再選滿 3 個目標技能以自動最佳化（目前已選 ' + st.targetNums.length + '/3）。';
          }
          persist();
          render();
        });
      });

      // 全身 10 部位階級快捷套用
      root.querySelectorAll('[data-sp-gear]').forEach(btn => {
        btn.addEventListener('click', () => {
          const g = btn.getAttribute('data-sp-gear');
          st.gearPreset = g;
          const [ab, pb] = g === 'high' ? [1, 3] : (g === 'purple' ? [0, 2] : [1, 2]);
          st.slots.forEach(sl => { sl.allBonus = ab; sl.pickBonus = pb; });
          if (st.targetNums.length === 3) {
            st.slots = optimizeSlots(st.slots, spec, st.targetNums, st.optMode || 'top3');
          }
          toastMsg = g === 'high'
            ? '✓ 已套用高階（全+1／3格+3）並自動分散溢等，精準避開 >Lv.30 浪費！'
            : (g === 'purple' ? '✓ 已套用過渡紫裝（全+0／3格+2）並完成重算。' : '✓ 已套用標準 6★/7★/8★（全+1／3格+2）並完成重算。');
          persist();
          render();
        });
      });

      // 一鍵模擬最佳分配按鈕
      root.querySelectorAll('[data-sp-opt]').forEach(btn => {
        btn.addEventListener('click', () => {
          const mode = btn.getAttribute('data-sp-opt');
          if (st.targetNums.length !== 3) st.targetNums = spec.primary.slice();
          st.optMode = mode;
          st.slots = optimizeSlots(st.slots, spec, st.targetNums, mode);
          const lockedCnt = st.slots.filter(s => s.locked).length;
          const modeName = mode === 'top3' ? '3 招極限滿等（30/30/30）' : (mode === 'bal4' ? '4 招門檻均衡（30/30/20/20）' : '5 招門檻分攤（30/20/20/20/20）');
          toastMsg = '✓ 已依「' + modeName + '」完成' + (lockedCnt ? '剩餘 ' + (10 - lockedCnt) + ' 個未鎖定部位' : '全部 10 部位') + '最佳化模擬！';
          persist();
          render();
        });
      });

      // 解除全部鎖定
      const unlockBtn = document.getElementById('spUnlockAllBtn');
      if (unlockBtn) {
        unlockBtn.addEventListener('click', () => {
          st.slots.forEach(sl => { sl.locked = false; });
          toastMsg = '✓ 已解除全部 10 部位鎖定。';
          persist();
          render();
        });
      }

      // 複製 10 部位特化清單
      const copyBtn = document.getElementById('spCopyPlanBtn');
      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          const totals = computeTotals(st.slots);
          const lines = [
            '【瑪奇 Mobile｜' + spec.name + ' 10 部位技能特化清單】',
            '目標主力：' + st.targetNums.join('-') + '｜最終等級：' + spec.skills.map((sk, i) => '技' + sk.num + ':Lv.' + totals.eff[i]).join(' / '),
            ...st.slots.map((sl, i) => EQUIP_SLOTS[i].name + '：選 [' + sl.picks.map(k => k + 1).join('、') + ']' + (sl.locked ? ' (已鎖)' : ''))
          ].join('\n');
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(lines).then(() => {
              toastMsg = '📋 已複製 10 部位特化清單至剪貼簿！';
              render();
            }).catch(() => {
              toastMsg = '📋 清單已產生（瀏覽器限制剪貼簿存取）。';
              render();
            });
          } else {
            toastMsg = '📋 清單已就緒，可依下方表格對照鐵匠鋪特化。';
            render();
          }
        });
      }

      // 單部位點選 3 格技能
      root.querySelectorAll('[data-sp-slot]').forEach(btn => {
        btn.addEventListener('click', () => {
          const sIdx = Number(btn.getAttribute('data-sp-slot'));
          const skIdx = Number(btn.getAttribute('data-sp-sk'));
          const sl = st.slots[sIdx];
          if (!sl) return;
          if (sl.picks.includes(skIdx)) {
            sl.picks = sl.picks.filter(x => x !== skIdx);
          } else {
            if (sl.picks.length >= 3) {
              sl.picks = sl.picks.slice(1).concat([skIdx]);
            } else {
              sl.picks = sl.picks.concat([skIdx]);
            }
            sl.picks.sort((a, b) => a - b);
          }
          toastMsg = '';
          persist();
          render();
        });
      });

      // 單部位階級調整
      root.querySelectorAll('[data-sp-tier]').forEach(selEl => {
        selEl.addEventListener('change', () => {
          const sIdx = Number(selEl.getAttribute('data-sp-tier'));
          const [ab, pb] = selEl.value.split('_').map(Number);
          if (st.slots[sIdx]) {
            st.slots[sIdx].allBonus = ab;
            st.slots[sIdx].pickBonus = pb;
            st.gearPreset = 'custom';
            persist();
            render();
          }
        });
      });

      // 單部位鎖定切換
      root.querySelectorAll('[data-sp-lock]').forEach(btn => {
        btn.addEventListener('click', () => {
          const sIdx = Number(btn.getAttribute('data-sp-lock'));
          if (st.slots[sIdx]) {
            st.slots[sIdx].locked = !st.slots[sIdx].locked;
            persist();
            render();
          }
        });
      });

      // 總表系別篩選與一鍵切換
      root.querySelectorAll('[data-sp-fam]').forEach(btn => {
        btn.addEventListener('click', () => {
          famFilter = btn.getAttribute('data-sp-fam');
          render();
        });
      });

      root.querySelectorAll('[data-sp-pick-cls]').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedClassId = btn.getAttribute('data-sp-pick-cls');
          toastMsg = '';
          render();
          const topCard = document.getElementById('specClassGuideCard');
          if (topCard) topCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    }

    // 外部連動介面：從「全20職」或職業彈窗直接跳轉至指定職業特化模擬
    window.MABI_OPEN_SKILL_SPEC = function (cid) {
      if (SPEC_BY_ID[cid]) selectedClassId = cid;
      toastMsg = '';
      if (typeof window.MABI_SWITCH_SECTION === 'function') {
        window.MABI_SWITCH_SECTION('spec');
      }
      render();
      const topCard = document.getElementById('specClassGuideCard');
      if (topCard) topCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    window.__MABI_SPEC_OPTIMIZE = optimizeSlots;
    window.__MABI_SPEC_COMPUTE = computeTotals;
    window.__MABI_SPEC_DATA = CLASS_SPEC_DATA;

    window.addEventListener('mabi:mainclass-change', e => {
      const cid = e && e.detail ? e.detail.classId : '';
      if (cid && SPEC_BY_ID[cid]) {
        selectedClassId = cid;
        toastMsg = '';
        render();
      }
    });

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSkillSpecTool);
  } else {
    initSkillSpecTool();
  }
})();
