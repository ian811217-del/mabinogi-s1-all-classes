window.MABI_STAT_LABELS = {
  atk: "攻擊力",
  dmg: "對敵傷害",
  critRate: "暴擊率",
  critDmg: "暴擊傷害",
  comboDmg: "連擊傷害",
  heavyDmg: "強擊傷害",
  atkSpd: "攻擊速度",
  skillSpd: "技能速度",
  basicExtra: "普攻追加打擊",
  skillExtra: "技能追加打擊",
  breakSkillDmg: "破防技能傷害",
  unarmedDmg: "無防備傷害",
  cdRec: "冷卻恢復"
};

window.MABI_RUNE_FILTER_GROUPS = [
  { group: "輸出", tags: ["攻擊力", "增傷", "暴擊率", "暴擊傷害", "持續傷害"] },
  { group: "攻擊類型", tags: ["連擊", "強擊", "追擊", "無防備"] },
  { group: "速度・冷卻", tags: ["攻速", "技能速度", "冷卻"] },
  { group: "特殊・生存", tags: ["覺醒", "生存", "恢復輔助"] }
];

window.MABI_RUNES = [
  // ==================== 武器符文 (Weapon) ====================
  {
    id: "w_infinite",
    name: "無限",
    slot: "weapon",
    rarity: "神話",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["攻擊力", "攻速", "冷卻"],
    effect: "使用普攻時，所有技能的冷卻 −9%。攻擊力 +20%，使用技能時 5 秒內攻速 +12%。",
    baseStats: { atk: 20 },
    maxStats: { atk: 20, atkSpd: 12 },
    special: "使用普攻時全技能冷卻 −9%"
  },
  {
    id: "w_myriad_streams",
    name: "萬道水流",
    slot: "weapon",
    rarity: "神話",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["攻擊力"],
    effect: "攻擊力基礎 +15%。角色每達成 1 個職業等級 50 級，攻擊力額外 +1%（最多疊加 20 次，滿層總計 +35%）。",
    baseStats: { atk: 15 },
    maxStats: { atk: 35 },
    special: "依全帳號達成 Lv.50 職業數量累積，滿 20 職上限 +35% 攻擊力"
  },
  {
    id: "w_oblivion",
    name: "遺忘+",
    slot: "weapon",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["攻擊力", "冷卻"],
    effect: "攻擊力 +19%。基本攻擊（普攻）命中時，所有技能的冷卻時間 −9%。",
    baseStats: { atk: 19 },
    maxStats: { atk: 19 },
    special: "普攻命中時所有技能冷卻 −9%"
  },
  {
    id: "w_sword_dance",
    name: "劍舞+",
    slot: "weapon",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["攻擊力", "暴擊率"],
    effect: "攻擊命中時，10 秒內攻擊力 +2%、暴擊率 +1%（最多疊加 10 層，滿層 +20% 攻擊力、+10% 暴擊率）。",
    baseStats: {},
    maxStats: { atk: 20, critRate: 10 },
    special: "命中自動疊層，高頻攻擊職業幾乎常駐滿層"
  },
  {
    id: "w_wonder",
    name: "驚異+",
    slot: "weapon",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["冷卻"],
    effect: "基本攻擊（普攻）命中時，所有技能的冷卻時間減少 8%（修道士「因果+」奔襲視為普攻之核心連動）。",
    baseStats: {},
    maxStats: {},
    special: "普攻命中時所有技能冷卻 −8%（修道士必備引擎）"
  },
  {
    id: "w_thousand_swords",
    name: "千把劍",
    slot: "weapon",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["攻擊力"],
    effect: "依角色已達成 40 級之對應劍類職業數量疊加攻擊力（每層 +4%，最多疊 6 次，最高 +24% 攻擊力）。",
    baseStats: { atk: 12 },
    maxStats: { atk: 24 },
    special: "多練劍類近戰職至 40 等可吃滿 6 層全域增攻"
  },
  {
    id: "w_sweeping_gale",
    name: "席捲狂風",
    slot: "weapon",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["攻擊力"],
    effect: "基本攻擊（普攻）時，6 秒內攻擊力 +4%（最多疊加 6 次，滿層 +24% 攻擊力）。",
    baseStats: {},
    maxStats: { atk: 24 },
    special: "普攻疊攻型，適合弓手等高頻普攻職業"
  },
  {
    id: "w_endless_tracks",
    name: "無數軌跡（韓服）",
    slot: "weapon",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["攻擊力", "攻速", "追擊"],
    effect: "韓服暗黑術士首選（무수한 궤적）：提升攻擊力，並提供基本攻擊速度 +30%、基本攻擊追加打擊機率 +30%。",
    baseStats: { atkSpd: 30, basicExtra: 30 },
    maxStats: { atkSpd: 30, basicExtra: 30 },
    special: "極大幅拉高召喚／暗黑術士被動打擊頻率"
  },
  {
    id: "w_ancient_mage",
    name: "古代魔法師",
    slot: "weapon",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: true,
    tags: ["冷卻"],
    effect: "冷卻恢復 +29%。【缺陷】對敵人造成的傷害 −10%。",
    baseStats: { cdRec: 29, dmg: -10 },
    maxStats: { cdRec: 29, dmg: -10 },
    special: "有缺陷：傷害 −10%，換取極高額冷卻恢復"
  },

  // ==================== 徽章符文 (Emblem) ====================
  {
    id: "e_distant_light",
    name: "遙遠之光",
    slot: "emblem",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["增傷", "暴擊率", "暴擊傷害", "覺醒"],
    effect: "攻擊時 50% 機率覺醒：20 秒內暴擊率 +20%、暴擊傷害 +50%（冷卻 90 秒）。常駐：暴擊率 +5%、暴擊傷害 +10%、對敵傷害 +5%。",
    baseStats: { critRate: 5, critDmg: 10, dmg: 5 },
    maxStats: { critRate: 25, critDmg: 60, dmg: 5 },
    special: "S1 絕大多數輸出與坦克畢業首選，可觸發覺醒防具翻倍"
  },
  {
    id: "e_mountain_lord",
    name: "山脈君主",
    slot: "emblem",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["強擊", "技能速度", "覺醒"],
    effect: "攻擊時 50% 機率覺醒：20 秒內強擊傷害 +60%，命中對 3m 範圍造成 1550 額外傷（每 3 秒一次，冷卻 90 秒）。常駐：強擊傷害 +8%、技能速度 +8%。",
    baseStats: { heavyDmg: 8, skillSpd: 8 },
    maxStats: { heavyDmg: 68, skillSpd: 8 },
    special: "強擊重擊流（大劍／戰士等）專屬爆發徽章"
  },
  {
    id: "e_archmage",
    name: "大魔法師（韓服）",
    slot: "emblem",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["增傷", "技能速度", "覺醒"],
    effect: "韓服法系／暗黑術士首選（대마법사）：大幅提升技能施放速度、蓄力與詠唱類技能傷害量。",
    baseStats: { skillSpd: 10, dmg: 8 },
    maxStats: { skillSpd: 15, dmg: 20 },
    special: "施法與引導技能占比高的法系核心（數值依版本微調）"
  },
  {
    id: "e_wisdom",
    name: "睿智／智慧",
    slot: "emblem",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["冷卻", "恢復輔助", "覺醒"],
    effect: "治療輔助向核心徽章：偏向技能冷卻刷新、魔力與治療覆蓋率強化（純補祭司／治癒師團本常用）。",
    baseStats: { cdRec: 12 },
    maxStats: { cdRec: 25 },
    special: "純補與技能刷新輔助向（實際數值依遊戲內星級為準）"
  },
  {
    id: "e_radiant",
    name: "燦爛徽章（過渡）",
    slot: "emblem",
    rarity: "史詩",
    stars: "★7",
    season: "S1",
    hasDefect: false,
    tags: ["暴擊率", "攻擊力", "覺醒"],
    effect: "未取得 8 星傳說「遙遠之光」前的全職業通用過渡覺醒徽章，提供穩定覺醒與面板增傷。",
    baseStats: { atk: 5, critRate: 3 },
    maxStats: { atk: 12, critRate: 12 },
    special: "新手過渡期通用覺醒徽章，刷到遙遠之光後直接替換"
  },

  // ==================== 防具符文 (Armor) ====================
  {
    id: "a_overwhelming",
    name: "壓倒性力量",
    slot: "armor",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["攻擊力", "強擊", "暴擊率", "覺醒"],
    effect: "強擊傷害 +6%、攻擊力 +6%、暴擊率 +4%。徽章覺醒啟動時，20 秒內數值變為 2 倍（+12% 強擊、+12% 攻、+8% 暴率）。",
    baseStats: { heavyDmg: 6, atk: 6, critRate: 4 },
    maxStats: { heavyDmg: 12, atk: 12, critRate: 8 },
    special: "S1 覺醒防具必備三件套核心之一"
  },
  {
    id: "a_delicate_touch",
    name: "細膩手法+",
    slot: "armor",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["攻擊力", "連擊", "追擊", "覺醒"],
    effect: "連擊傷害 +6%、攻擊力 +6%、追加打擊機率 +4%。徽章覺醒啟動時，20 秒內數值變為 2 倍。",
    baseStats: { comboDmg: 6, atk: 6, basicExtra: 4, skillExtra: 4 },
    maxStats: { comboDmg: 12, atk: 12, basicExtra: 8, skillExtra: 8 },
    special: "與「壓倒性力量」並列 S1 最泛用防具核心"
  },
  {
    id: "a_blind_prophet",
    name: "盲眼預言者",
    slot: "armor",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["冷卻", "覺醒"],
    effect: "使徽章「覺醒」效果的冷卻時間大幅縮短 38 秒，大幅提升遙遠之光與覺醒防具套的爆發覆蓋率。",
    baseStats: {},
    maxStats: {},
    special: "徽章覺醒冷卻時間 −38 秒（爆發覆蓋核心）"
  },
  {
    id: "a_fixer",
    name: "解決者+",
    slot: "armor",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["增傷", "攻速", "追擊"],
    effect: "對敵人造成的傷害 +7%、攻擊速度 +30%、基本攻擊的追加打擊機率 +30%。",
    baseStats: { dmg: 7, atkSpd: 30, basicExtra: 30 },
    maxStats: { dmg: 7, atkSpd: 30, basicExtra: 30 },
    special: "盜賊、暗黑術士、修道士等攻速／普攻追擊流核心"
  },
  {
    id: "a_undying",
    name: "不死",
    slot: "armor",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["增傷", "生存"],
    effect: "對敵傷害 +18%。阻擋 1 次使角色無法行動的攻擊並大量恢復體力，此後 3 秒內受到傷害 −80%（冷卻 180 秒）。",
    baseStats: { dmg: 18 },
    maxStats: { dmg: 18 },
    special: "防暴斃神符：免控大量回血＋3 秒減傷 80%（CD 180 秒）"
  },
  {
    id: "a_claw",
    name: "鉤爪+",
    slot: "armor",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["無防備", "增傷"],
    effect: "破防技能造成的傷害 +24%、對敵人造成的破防傷害 +24%、無防備傷害 +24%。",
    baseStats: { breakSkillDmg: 24, unarmedDmg: 24 },
    maxStats: { breakSkillDmg: 24, unarmedDmg: 24 },
    special: "冰霜術士、戰士、破防流弩手高倍率增傷神符"
  },
  {
    id: "a_assault_leader",
    name: "突擊隊長+",
    slot: "armor",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["攻擊力", "增傷"],
    effect: "挑釁敵人時，賦予 10 秒「防具破壞（目標受傷害 +10%）」並使自身 15 秒內攻擊力 +20%。",
    baseStats: {},
    maxStats: { atk: 20 },
    special: "挑釁觸發全隊受益「目標易傷 +10%」（冰霜術士／戰士核心）"
  },
  {
    id: "a_pale_flash",
    name: "蒼白閃光",
    slot: "armor",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["暴擊率", "暴擊傷害", "覺醒"],
    effect: "團本防具核心：攻擊時 15 秒內暴擊率 +8%，並消耗充電依比例額外加暴率；高電力開覺醒／大招進入過載大幅提升暴傷。",
    baseStats: { critRate: 8 },
    maxStats: { critRate: 20, critDmg: 32 },
    special: "團隊副本開放後多數輸出必換的高上限暴擊防具"
  },
  {
    id: "a_snow_mountain",
    name: "雪山",
    slot: "armor",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["追擊"],
    effect: "攻擊處於冰凍狀態的敵人時，5 秒內追加打擊機率 +16%（冷卻 3 秒）。團本前冰霜術士常用過渡。",
    baseStats: {},
    maxStats: { basicExtra: 16, skillExtra: 16 },
    special: "冰凍對象觸發追擊 +16%，團本開放後可改換蒼白閃光"
  },
  {
    id: "a_nameless_chaos",
    name: "無名混沌",
    slot: "armor",
    rarity: "神話",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["攻擊力"],
    effect: "戰鬥中每 5 秒隨機賦予 5 秒內攻擊力 +10%～30% 波動；裝備強化至 +15 時上限提升至最高 +40%！",
    baseStats: { atk: 20 },
    maxStats: { atk: 40 },
    special: "強化 +15 後上限達 +40% 攻擊力的頂級神話防具"
  },
  {
    id: "a_world_malice",
    name: "吞噬世界惡意",
    slot: "armor",
    rarity: "神話",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["持續傷害", "無防備", "增傷"],
    effect: "對擁有元素持續傷害的敵人傷害 +16%、無防備傷害 +16%。裝備強化至 +10、+15 時傷害各額外 +3%（最高 +22%）。",
    baseStats: { dmg: 16, unarmedDmg: 16 },
    maxStats: { dmg: 22, unarmedDmg: 16 },
    special: "火法／電法／元素持續傷職業神話畢業首選"
  },
  {
    id: "a_blackened_aura",
    name: "染黑光環",
    slot: "armor",
    rarity: "神話",
    stars: "★8",
    season: "S1",
    hasDefect: true,
    tags: ["增傷", "恢復輔助"],
    effect: "對敵人傷害 +15%、【缺陷】受到傷害 +15%（治療隊友或喝藥水 15 秒內消除負面）；強化 +10/+15 時傷害各額外 +6%（最高 +27%）。",
    baseStats: { dmg: 15 },
    maxStats: { dmg: 27 },
    special: "有缺陷：受傷 +15%（喝水／治療可消除 15 秒）"
  },
  {
    id: "a_shadow_corridor",
    name: "暗影交織迴廊",
    slot: "armor",
    rarity: "神話",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["增傷"],
    effect: "戰鬥中每 2 秒、3 秒、4 秒發射魔力鎖鏈對前方敵人造成 2.5 倍基準傷害；強化 +15 追加每 5 秒再發射一次。",
    baseStats: {},
    maxStats: {},
    special: "全自動定時發射魔力鎖鏈補高額額外直傷"
  },
  {
    id: "a_seal_master",
    name: "封印術士（韓服）",
    slot: "armor",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["增傷", "技能速度"],
    effect: "韓服暗黑術士／詠唱系核心（봉인술사）：大幅提升詠唱與施法類技能的傷害量。",
    baseStats: { dmg: 14 },
    maxStats: { dmg: 14 },
    special: "詠唱／引導技能主力輸出職業必帶"
  },
  {
    id: "a_plunderer",
    name: "掠奪者（韓服）",
    slot: "armor",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["追擊", "生存", "恢復輔助"],
    effect: "韓服續航防具（약탈자）：追加打擊命中時恢復自身體力，大幅彌補暗黑術士等壓血職業的血線風險。",
    baseStats: {},
    maxStats: {},
    special: "追擊命中自動吸血，大幅提升壓血輸出容錯"
  },
  {
    id: "a_rock_giant",
    name: "岩石巨人",
    slot: "armor",
    rarity: "傳說",
    stars: "★8",
    season: "S1",
    hasDefect: false,
    tags: ["攻擊力", "強擊", "生存"],
    effect: "提供攻擊力與防禦減傷增益，與全技能帶強擊判定的戰士／大劍系契合度極高。",
    baseStats: { atk: 10, heavyDmg: 8 },
    maxStats: { atk: 14, heavyDmg: 12 },
    special: "近戰前排兼顧強擊輸出與站樁生存"
  }
];

// Per-class 10-slot recommended S1 builds (supports multiple build variants per class!)
window.MABI_BUILDS = {
  warrior: [
    {
      title: "崩壞破防反擊流",
      styleTag: "單體打王・前線破防",
      rating: "★★★★☆",
      weaponId: "w_myriad_streams",
      emblemId: "e_distant_light",
      armorIds: ["a_overwhelming", "a_delicate_touch", "a_claw", "a_assault_leader", "a_blind_prophet"],
      accessories: ["崩壞+", "突擊+", "霸氣+"],
      statPriority: "暴擊率 › 強擊傷害 › 連擊傷害 › 破防",
      upgradeNote: "優先湊齊「崩壞+」「突擊+」並強化破防窗口爆發；防具「鉤爪+」與「突擊隊長+」可替全隊帶來易傷。",
      bossTip: "把盾擊與突擊（貫穿）扣在王進入 Break（破防）或反擊瞬間施放，倍率直跳 2.5 倍！"
    }
  ],
  greatsword: [
    {
      title: "彈力狂戰重擊流",
      styleTag: "單體／清怪萬用",
      rating: "★★★★★",
      weaponId: "w_myriad_streams",
      emblemId: "e_mountain_lord",
      armorIds: ["a_overwhelming", "a_delicate_touch", "a_nameless_chaos", "a_rock_giant", "a_blind_prophet"],
      accessories: ["彈力+", "狂戰士+", "截斷+"],
      statPriority: "強擊傷害 › 暴擊率 › 暴擊傷害",
      upgradeNote: "徽章首選強擊特化「山脈君主」或通用「遙遠之光」；神話防具拿到無名混沌優先衝 +15。",
      bossTip: "旋轉斬(1)→劈裂(4)切換前握架勢後再砸大劍術(5)，善用霸體減傷硬扛小招不斷循環。"
    }
  ],
  swordmaster: [
    {
      title: "平靜十層劍氣爆發流",
      styleTag: "單體打王・高操作上限",
      rating: "★★★★★",
      weaponId: "w_thousand_swords",
      emblemId: "e_distant_light",
      armorIds: ["a_overwhelming", "a_delicate_touch", "a_pale_flash", "a_undying", "a_blind_prophet"],
      accessories: ["貫通+ (技1)", "平靜+ (技4)", "一閃+ (技5)"],
      statPriority: "暴擊率 › 暴擊傷害 › 連擊傷害",
      upgradeNote: "4/5/6 技特化優先洗滿 30 等；團本前「蒼白閃光」可暫用無名混沌或解決者+替代。",
      bossTip: "務必維持「平靜+」疊滿 10 層劍氣（+110% 增傷），再開遙遠之光覺醒爆發一閃收尾。"
    }
  ],
  archer: [
    {
      title: "席捲機動連射流",
      styleTag: "單體打王・高機動風箏",
      rating: "★★★★☆",
      weaponId: "w_sweeping_gale",
      emblemId: "e_distant_light",
      armorIds: ["a_overwhelming", "a_delicate_touch", "a_fixer", "a_pale_flash", "a_blind_prophet"],
      accessories: ["隼+", "錨+", "席捲+"],
      statPriority: "暴擊率 › 追擊機率 › 連擊傷害",
      upgradeNote: "武器「席捲狂風」與「萬道水流」皆強，若走極限手操可搭配「致命性+」刷新箭雨。",
      bossTip: "用「錨+」兼顧拉開距離與續輸出，善用高移速邊躲紅圈邊保持疾馳之風不斷層。"
    }
  ],
  crossbowman: [
    {
      title: "火藥連弩砲台流（主流）",
      styleTag: "BOSS 單體天花板",
      rating: "★★★★★",
      weaponId: "w_myriad_streams",
      emblemId: "e_distant_light",
      armorIds: ["a_overwhelming", "a_delicate_touch", "a_pale_flash", "a_nameless_chaos", "a_blind_prophet"],
      accessories: ["連鎖+", "散彈+", "火藥+"],
      statPriority: "暴擊率 › 連擊傷害 › 暴擊傷害",
      upgradeNote: "S1 韓服最主流三件套為「連鎖＋散彈＋火藥」，武器無萬道水流前可用劍舞+過渡。",
      bossTip: "1/2/3 技輪流裝填強化弩箭，抓王硬直瞬間開啟狂風連弩像機槍般打空彈匣！"
    },
    {
      title: "鉤爪破防電弩流（變體）",
      styleTag: "破防特化・感電持續傷",
      rating: "★★★★☆",
      weaponId: "w_sword_dance",
      emblemId: "e_distant_light",
      armorIds: ["a_overwhelming", "a_delicate_touch", "a_claw", "a_world_malice", "a_blind_prophet"],
      accessories: ["反轉+", "連鎖+", "觸電+"],
      statPriority: "暴擊率 › 無防備／破防傷害 › 連擊傷害",
      upgradeNote: "配合防具「鉤爪+」與神話「吞噬世界惡意」，把感電與破防雙乘區吃滿。",
      bossTip: "觸電掛上元素持續傷後，專門趁王破防期灌進滿額無防備增傷。"
    }
  ],
  longbowman: [
    {
      title: "颶風內傷定點狙擊流",
      styleTag: "超遠程狙擊・全隊暴率",
      rating: "★★★★☆",
      weaponId: "w_myriad_streams",
      emblemId: "e_distant_light",
      armorIds: ["a_overwhelming", "a_delicate_touch", "a_pale_flash", "a_undying", "a_blind_prophet"],
      accessories: ["超音波+", "颶風+", "內傷+"],
      statPriority: "暴擊率 › 追擊機率 › 強擊傷害",
      upgradeNote: "S1 用「颶風+」取代舊版集中；防具若缺續航可將不死改換「吸血+」或「狙擊+」。",
      bossTip: "提前挑好最遠安全位站滿 3 秒觸發「狙擊術」常駐，別做無意義走位打斷被動。"
    }
  ],
  mage: [
    {
      title: "三元素強化矢循環流",
      styleTag: "範圍群傷・元素破防",
      rating: "★★★★☆",
      weaponId: "w_myriad_streams",
      emblemId: "e_distant_light",
      armorIds: ["a_overwhelming", "a_delicate_touch", "a_world_malice", "a_nameless_chaos", "a_blind_prophet"],
      accessories: ["雷鳴+", "隕石+", "霜刺+"],
      statPriority: "暴擊率 › 技能威力 › 快速技能",
      upgradeNote: "優先取得「隕石+」強化主力火海，神話防具「吞噬世界惡意」對元素持續傷加成極佳。",
      bossTip: "養成火→冰→雷交替施放習慣，頻繁觸發 S1 大師徽章無視部分防禦的強化元素箭。"
    }
  ],
  firemage: [
    {
      title: "過熱青焰核爆流",
      styleTag: "AoE 清場第一・王戰雙強",
      rating: "★★★★★",
      weaponId: "w_myriad_streams",
      emblemId: "e_distant_light",
      armorIds: ["a_overwhelming", "a_delicate_touch", "a_world_malice", "a_pale_flash", "a_blind_prophet"],
      accessories: ["噴發+", "青焰+", "灰燼+ 或 火柱+"],
      statPriority: "暴擊率 › 範圍強化 › 技能速度",
      upgradeNote: "「吞噬世界惡意」完美吃滿灼傷元素持續傷增幅；單體王戰偏灰燼+、群怪偏火柱+。",
      bossTip: "維持高熱量吃滿過熱 20% 減 CD，並在滿熱消耗後疊滿 5 層 +30% 攻擊力。"
    }
  ],
  icemage: [
    {
      title: "水晶之劍循環流（法坦增傷）",
      styleTag: "單體打王・團本熱門坦",
      rating: "★★★★★",
      weaponId: "w_sword_dance",
      emblemId: "e_distant_light",
      armorIds: ["a_overwhelming", "a_delicate_touch", "a_claw", "a_assault_leader", "a_snow_mountain"],
      accessories: ["北風+", "冰川+", "冰劍+"],
      statPriority: "暴擊率 › 連擊傷害 › 強擊傷害",
      upgradeNote: "團本開放後建議將「雪山」升級換成「蒼白閃光」；突擊隊長+挑釁可替全隊上易傷 +10%。",
      bossTip: "用北風多放冰川裂刃頻繁挑釁，冰川+把王凍在領域內，存夠冰霜再用冰劍打出水晶之劍！"
    }
  ],
  lightningmage: [
    {
      title: "導管過充電高速引導流",
      styleTag: "高頻雷擊・瞬蓄爆發",
      rating: "★★★★☆",
      weaponId: "w_myriad_streams",
      emblemId: "e_distant_light",
      armorIds: ["a_overwhelming", "a_delicate_touch", "a_world_malice", "a_pale_flash", "a_blind_prophet"],
      accessories: ["導管+", "閃光+", "雷霆+ 或 霹靂+"],
      statPriority: "快速技能 › 暴擊率 › 技能威力",
      upgradeNote: "「導管+」務必最先取得以解決缺魔問題；感電常駐完美觸發「吞噬世界惡意」。",
      bossTip: "利用滿蓄力減引導 CD 8 秒，觸發免費 +100% 瞬蓄時立刻砸出雷霆／霹靂！"
    }
  ],
  healer: [
    {
      title: "溢補轉傷萬能輔助流",
      styleTag: "全隊擴散補・單刷組隊兩宜",
      rating: "★★★★★",
      weaponId: "w_oblivion",
      emblemId: "e_wisdom",
      armorIds: ["a_overwhelming", "a_delicate_touch", "a_blackened_aura", "a_undying", "a_blind_prophet"],
      accessories: ["波浪+", "光輪+", "誓約+ 或 開花+"],
      statPriority: "智力（攻擊力）› 快速技能 › 暴擊率",
      upgradeNote: "武器帶「遺忘+」可將波浪換成「悸動+」；「染黑光環」靠持續治療隊友直接抵銷負面缺陷！",
      bossTip: "升級獎勵卡選智力不選純恢復；多餘補量會自動打成傷害，進團本補血輸出兼顧。"
    }
  ],
  priest: [
    {
      title: "團本純補守護流",
      styleTag: "高難深淵／8人團本必備",
      rating: "★★★★★",
      weaponId: "w_oblivion",
      emblemId: "e_wisdom",
      armorIds: ["a_overwhelming", "a_delicate_touch", "a_blackened_aura", "a_undying", "a_blind_prophet"],
      accessories: ["犧牲+", "羽翼+", "連結+"],
      statPriority: "智力（攻擊力）› 快速技能 › 意志",
      upgradeNote: "透過「遺忘+」與「睿智」大幅提高聖域與神聖之翼覆蓋率，染黑光環補血即消除缺陷。",
      bossTip: "長按召喚連結者牽住主力輸出或坦克，幫補血同時替隊友附加額外追傷！"
    },
    {
      title: "神聖審判輸出流（單刷切換）",
      styleTag: "記憶符文一鍵切輸出",
      rating: "★★★★☆",
      weaponId: "w_myriad_streams",
      emblemId: "e_distant_light",
      armorIds: ["a_overwhelming", "a_delicate_touch", "a_pale_flash", "a_nameless_chaos", "a_blind_prophet"],
      accessories: ["連結+", "審判+", "聖戰+"],
      statPriority: "智力 › 暴擊率 › 技能威力",
      upgradeNote: "利用 S1 記憶符文系統，打完團本一鍵換這套就能自己愉快單刷每日與深層。",
      bossTip: "短按召喚連結者先幫目標掛易傷，再砸下聖戰+聖域與審判打爆發。"
    }
  ],
  monk: [
    {
      title: "驚異因果無限重置流",
      styleTag: "能打能補能淨化 T1",
      rating: "★★★★★",
      weaponId: "w_wonder",
      emblemId: "e_distant_light",
      armorIds: ["a_overwhelming", "a_delicate_touch", "a_fixer", "a_undying", "a_blind_prophet"],
      accessories: ["因果+ (奔襲)", "雷震+ (霹靂)", "淨化+ (守護陣)"],
      statPriority: "智力（攻擊優先）› 暴擊率 › 攻速／追擊",
      upgradeNote: "武器「驚異+」＋飾品「因果+」為鐵板連動！防具搭「解決者+」拉高攻速與普攻追擊手感起飛。",
      bossTip: "「因果+」讓奔襲判定為普攻，邊瘋狂刷驚異減 CD 邊靠淨化守護陣保住全隊血線！"
    }
  ],
  "dark-wizard": [
    {
      title: "黃昏時刻侵蝕主流（拘束＋墮落＋狂氣）",
      styleTag: "韓服主流・長駐附身法傷",
      rating: "★★★★★",
      weaponId: "w_endless_tracks",
      emblemId: "e_archmage",
      armorIds: ["a_seal_master", "a_fixer", "a_plunderer", "a_overwhelming", "a_delicate_touch"],
      accessories: ["拘束+ (구속/技2)", "墮落+ (타락/技4)", "狂氣+ (광기/技5)"],
      statPriority: "智力 › 攻速＆追擊（추가타）› 暴擊率 › 連擊",
      upgradeNote: "台服過渡武器可用「萬道水流／千把劍」，徽章可用「遙遠之光」；「掠奪者」追擊吸血大幅改善壓血風險。",
      bossTip: "快速輪完儀式技能啟動「儀式：黃昏時刻」長駐滿侵蝕附身，務必留走位別被破防打斷狀態！"
    },
    {
      title: "深淵榨取壓血核爆流（高風險變體）",
      styleTag: "單體高上限・建議搭補師",
      rating: "★★★★☆",
      weaponId: "w_infinite",
      emblemId: "e_distant_light",
      armorIds: ["a_seal_master", "a_fixer", "a_overwhelming", "a_delicate_touch", "a_undying"],
      accessories: ["深淵+ (심연/技3)", "狂氣+ (광기/技5)", "榨取+ (착취/技1)"],
      statPriority: "智力 › 暴擊率 › 追擊 › 暴擊傷害",
      upgradeNote: "「榨取+」剩餘 HP 越低傷害越高，強烈建議搭配「不死」防具避免壓血時意外暴斃。",
      bossTip: "有隊友祭司／治癒師保命時發揮最大威力，靠深淵之槍在附身期打出爆炸數字。"
    }
  ],
  bard: [
    {
      title: "和弦忘我全能增益流",
      styleTag: "全隊暴率暴傷 Buff",
      rating: "★★★★★",
      weaponId: "w_myriad_streams",
      emblemId: "e_distant_light",
      armorIds: ["a_overwhelming", "a_delicate_touch", "a_pale_flash", "a_undying", "a_blind_prophet"],
      accessories: ["和弦+", "忘我+", "變奏+ 或 欺瞞+"],
      statPriority: "暴擊率 › 快速技能 › 暴擊傷害",
      upgradeNote: "S1 用「忘我+」取代舊版嘲弄／機智之一；自帶高暴率暴傷，配「遙遠之光」收益極高。",
      bossTip: "盯緊紅藍綠樂想顏色觸發對應和弦曲，並常駐幫王掛「弱點暴露」放大全隊傷害。"
    }
  ],
  musician: [
    {
      title: "終章調律豎琴爆發流",
      styleTag: "遠程音樂主 C・高頻連擊",
      rating: "★★★★★",
      weaponId: "w_thousand_swords",
      emblemId: "e_distant_light",
      armorIds: ["a_overwhelming", "a_delicate_touch", "a_pale_flash", "a_nameless_chaos", "a_blind_prophet"],
      accessories: ["終章+", "調律+", "速奏+"],
      statPriority: "暴擊率 › 技能威力 › 連擊傷害",
      upgradeNote: "武器也可用「激怒+」或「萬道水流」；S1「調律+」讓氛圍循環流暢許多。",
      bossTip: "疊滿弱化層數後卡進覺醒爆發期施放「終章+」技 5，打出樂師最高單體數字。"
    }
  ],
  dancer: [
    {
      title: "喝采轉換高速連舞流",
      styleTag: "高機動近戰・越打越快",
      rating: "★★★★☆",
      weaponId: "w_myriad_streams",
      emblemId: "e_distant_light",
      armorIds: ["a_overwhelming", "a_delicate_touch", "a_fixer", "a_undying", "a_blind_prophet"],
      accessories: ["喝采+", "轉換+", "腳步+"],
      statPriority: "暴擊率 › 連擊傷害 › 攻擊速度",
      upgradeNote: "S1 必換新飾品「轉換+」「腳步+」；防具搭「解決者+」與「不死」兼顧攻速與近戰容錯。",
      bossTip: "在「優雅」與「熱情」間無縫切換保持層數不斷，利用腳步位移繞開王的正面扇形招。"
    }
  ],
  thief: [
    {
      title: "毒霧爆炸流（韓服主流）",
      styleTag: "單體打王・減 CD 劇毒引爆",
      rating: "★★★★★",
      weaponId: "w_oblivion",
      emblemId: "e_distant_light",
      armorIds: ["a_overwhelming", "a_delicate_touch", "a_fixer", "a_undying", "a_blind_prophet"],
      accessories: ["暮色+", "爆炸+", "毒霧+"],
      statPriority: "暴擊率 › 連擊傷害 › 強擊傷害",
      upgradeNote: "武器「遺忘+」與「解決者+」攻速追擊連動極順，配合「暮色+」隱身減冷卻達成無空窗循環。",
      bossTip: "先掛中毒再用「爆炸+」奇襲引爆；毒霧會跟著自己移動，王亂跑也照樣持續掉血！"
    }
  ],
  fighter: [
    {
      title: "遺忘無間連拳爆發流",
      styleTag: "貼身硬派連招・極吃冷卻",
      rating: "★★★★☆",
      weaponId: "w_oblivion",
      emblemId: "e_distant_light",
      armorIds: ["a_overwhelming", "a_delicate_touch", "a_fixer", "a_undying", "a_blind_prophet"],
      accessories: ["前進+", "強擊+ 或 熱血+", "弱點+"],
      statPriority: "冷卻縮減 › 暴擊率 › 強擊傷害",
      upgradeNote: "武器幾乎綁定「遺忘+」（或神話「無限」）；未取得前防具務必先補誠心／妖精群減 CD。",
      bossTip: "善用後撤步閃招，開大招期打出高密度 5-4-4 或 5-5-5-4 連拳把弱點爆發打滿。"
    }
  ],
  dualblades: [
    {
      title: "千針疾馳無呼吸連斬流",
      styleTag: "極限攻速・4層氣泡強化",
      rating: "★★★★★",
      weaponId: "w_myriad_streams",
      emblemId: "e_distant_light",
      armorIds: ["a_overwhelming", "a_delicate_touch", "a_fixer", "a_pale_flash", "a_blind_prophet"],
      accessories: ["千針+", "疾馳+", "強化+"],
      statPriority: "暴擊率 › 連擊傷害 › 攻擊速度",
      upgradeNote: "S1 以「千針+」替換舊版業傷，配合「解決者+」攻速把疾風氣息疊滿速度拉到極致。",
      bossTip: "1～5 技疊滿 4 層疾風氣息即放強化爆發，注意長動畫連斬前先確認王沒有要出地板紅圈。"
    }
  ]
};
