// Complete All-Region NPC Barter Codex & Custom Optional Checklist Bridge
// Data compiled from Mabinogi Mobile TW community references (以物易物記事本 / MabiRoutine / 巴哈姆特).
(function () {
  const CUSTOM_BARTER_KEY = 'mabi_s1_custom_barter_opt_v1';

  const REGIONS = [
    { key: 'all',       label: '全部地區',       cls: '' },
    { key: 'tir',       label: '堤爾克那',       cls: 'town-tir' },
    { key: 'dugald',    label: '杜加德走廊',     cls: 'town-dugald' },
    { key: 'dunbarton', label: '杜巴頓',         cls: 'town-dunbarton' },
    { key: 'colhen',    label: '庫漢',           cls: 'town-colhen' },
    { key: 'lairt',     label: '萊爾特丘陵',     cls: 'town-lairt' },
    { key: 'bangor',    label: '班克爾',         cls: 'town-bangor' },
    { key: 'frost',     label: '冰霜峽谷',       cls: 'town-frost' },
    { key: 'samil',     label: '山米爾臨時營地', cls: 'town-samil' },
    { key: 'emain',     label: '艾明馬夏',       cls: 'town-emain' },
    { key: 'cat',       label: '地下城・貓商人', cls: 'town-cat' }
  ];

  const REGION_MAP = {};
  REGIONS.forEach(r => { REGION_MAP[r.key] = r; });

  // star: 2 = ★★ 必換推薦, 1 = ★ 推薦, 0 = 視需求 (bp: true = ☆ 首次設計圖)
  // cycle: 'daily' | 'weekly' | 'unlimited'
  // token: true if paid with 愛心幣 / 魔物討伐證明 / 深淵的化石 / 赤紅深淵的化石 / 喵幣 / 映夢的鏡子碎片 / 職業大師勳章
  const RAW_BARTERS = [
    // ===== 1. 堤爾克那 (Tir Chonaill) =====
    { id: 'tir_andali_holy', r: 'tir', npc: '安黛莉', pay: '凱琳特製全麥麵包 ×10', get: '聖水 ×10', limit: '每日 1 次（伺服器）', cycle: 'daily', star: 2, note: '裝備解咒與淨化黑塊剛需，搭配凱琳麵包換取。' },
    { id: 'tir_kelyn_bread', r: 'tir', npc: '凱琳', pay: '牛奶 ×10', get: '凱琳特製全麥麵包 ×3', limit: '每日 1 次', cycle: 'daily', star: 2, note: '梅文／安黛莉兌換聖水之前置必換項目。' },
    { id: 'tir_kelyn_bp3', r: 'tir', npc: '凱琳', pay: '麵粉 ×10', get: '食材加工設備設計圖（3級）×1', limit: '首次一次性（日 1）', cycle: 'daily', star: 0, bp: true, note: '首次學會即完成，不需重複兌換。' },
    { id: 'tir_meven_holy', r: 'tir', npc: '梅文', pay: '凱琳特製全麥麵包 ×1', get: '聖水 ×1', limit: '每日 1 次（伺服器）', cycle: 'daily', star: 1, note: '每日 1 麵包穩換 1 聖水，剩餘 2 麵包囤給安黛莉。' },
    { id: 'tir_fergus_alloy', r: 'tir', npc: '佛格斯', pay: '鋼錠 ×2', get: '合金鋼錠 ×1', limit: '每日 4 次', cycle: 'daily', star: 2, note: '金屬加工核心跳階；換完可帶去杜巴頓找奈麗絲升特殊鋼錠。' },
    { id: 'tir_fergus_iron', r: 'tir', npc: '佛格斯', pay: '分解的裝備零件 ×1', get: '鐵礦石 ×1', limit: '每日 10 次', cycle: 'daily', star: 1, note: '以舊裝零件直換鐵礦，省下日常挖礦時間。' },
    { id: 'tir_fergus_coal', r: 'tir', npc: '佛格斯', pay: '分解的裝備零件 ×1', get: '煤炭 ×3', limit: '每日 10 次', cycle: 'daily', star: 1, note: '以舊裝零件直換煤炭，前期金屬冶煉省時。' },
    { id: 'tir_fergus_parts', r: 'tir', npc: '佛格斯', pay: '礦石 ×100', get: '分解的裝備零件 ×10', limit: '每日 1 次', cycle: 'daily', star: 0, note: '礦石過剩但急缺分解零件時再換。' },
    { id: 'tir_lasa_cat1', r: 'tir', npc: '麗莎', pay: '蘋果汁 ×1', get: '高級鍊金術再燃燒催化劑 ×1', limit: '每日 1 次（伺服器）', cycle: 'daily', star: 2, note: '成本極低，穩定取得煉金再燃燒催化劑。' },
    { id: 'tir_lasa_cat2', r: 'tir', npc: '麗莎', pay: '鍊金術碎屑 ×3', get: '高級鍊金術再燃燒催化劑 ×1', limit: '每日 1 次（伺服器）', cycle: 'daily', star: 2, note: '搭配愛麗沙每日換碎屑，穩定囤積催化劑。' },
    { id: 'tir_lasa_rarecat', r: 'tir', npc: '麗莎', pay: '高級鍊金術再燃燒催化劑 ×15', get: '稀有鍊金術再燃燒催化劑 ×1', limit: '每日 1 次（伺服器）', cycle: 'daily', star: 0, note: '成本較高，依高階符文再燃燒需求決定。' },
    { id: 'tir_lasa_emul', r: 'tir', npc: '麗莎', pay: '愛心幣 ×5', get: '強化秘藥乳化劑 ×1', limit: '每週 10 次（伺服器）', cycle: 'weekly', star: 0, token: true, note: '愛心幣兌換項目。' },
    { id: 'tir_dilys_clover', r: 'tir', npc: '迪莉絲', pay: '咻咻蘑菇 ×3', get: '四葉草 ×1', limit: '每日 1 次', cycle: 'daily', star: 1, note: '藥品製作與高階交換常用素材。' },
    { id: 'tir_alissa_dust1', r: 'tir', npc: '愛麗沙', pay: '雞蛋 ×10', get: '鍊金術碎屑 ×1', limit: '每日 1 次', cycle: 'daily', star: 1, note: '低成本每日換碎屑，供麗莎換催化劑。' },
    { id: 'tir_alissa_dust2', r: 'tir', npc: '愛麗沙', pay: '薰衣草花 ×1', get: '鍊金術碎屑 ×1', limit: '每日 1 次', cycle: 'daily', star: 1, note: '路邊順手採花即可換取碎屑。' },
    { id: 'tir_alissa_flour1', r: 'tir', npc: '愛麗沙', pay: '雞蛋 ×3', get: '麵粉 ×1', limit: '每日 1 次', cycle: 'daily', star: 0, note: '缺麵粉時可順手兌換。' },
    { id: 'tir_alissa_flour2', r: 'tir', npc: '愛麗沙', pay: '薰衣草花 ×1', get: '麵粉 ×1', limit: '每日 1 次', cycle: 'daily', star: 0, note: '缺麵粉時可順手兌換。' },
    { id: 'tir_ranald_crit', r: 'tir', npc: '雷納德', pay: '美乃滋炒肉 ×2', get: '暴擊秘藥 ×1', limit: '每日 1 次', cycle: 'daily', star: 1, note: '實戰副本常用戰鬥增益秘藥。' },
    { id: 'tir_malcolm_pillow', r: 'tir', npc: '麥爾坎', pay: '蜘蛛網 ×5', get: '麥爾坎的鬆軟羊毛枕頭 ×1', limit: '每日 1 次', cycle: 'daily', star: 1, note: '可接續向蘿拉兌換旅行者點心。' },
    { id: 'tir_malcolm_bp3', r: 'tir', npc: '麥爾坎', pay: '專業營火套組 ×1', get: '多用途製作台設計圖（3級）×1', limit: '首次一次性（日 1）', cycle: 'daily', star: 0, bp: true, note: '首次學會即完成，不需重複兌換。' },
    { id: 'tir_malcolm_score', r: 'tir', npc: '麥爾坎', pay: '羊毛 ×50', get: '空白樂譜 ×1', limit: '每日 1 次', cycle: 'daily', star: 0, note: '演奏或編寫 MML 樂譜需求時再換。' },
    { id: 'tir_malcolm_parts', r: 'tir', npc: '麥爾坎', pay: '愛心幣 ×2', get: '基礎設施零件（耐火黏土／圓形鋸片／壓板／製革刷等 11 種）×1', limit: '不限次數', cycle: 'unlimited', star: 0, token: true, note: '升級各類加工與製作設備專用愛心幣零件。' },
    { id: 'tir_deian_wool', r: 'tir', npc: '迪恩', pay: '寵物飼料 ×1', get: '高級羊毛 ×4', limit: '每日 10 次', cycle: 'daily', star: 0, note: '寵物飼料較珍貴，一般不建議兌換。' },
    { id: 'tir_nora_snack', r: 'tir', npc: '蘿拉', pay: '麥爾坎的鬆軟羊毛枕頭 ×1', get: '旅行者點心 ×1', limit: '每日 3 次', cycle: 'daily', star: 0, note: '需先向麥爾坎以蜘蛛網換羊毛枕頭。' },

    // ===== 2. 杜加德走廊 (Dugald Aisle) =====
    { id: 'dug_elvin_wood', r: 'dugald', npc: '艾爾文', pay: '炒蔬菜 ×1', get: '高級木材 ×4', limit: '每日 2 次', cycle: 'daily', star: 2, note: '高麗菜與洋蔥可於食材店購得量產，省去伐木與加工時間。' },
    { id: 'dug_elvin_bp3', r: 'dugald', npc: '艾爾文', pay: '布料+ ×5', get: '皮革加工設備設計圖（3級）×1', limit: '首次一次性（日 1）', cycle: 'daily', star: 0, bp: true, note: '首次學會即完成。' },
    { id: 'dug_elvin_tannin', r: 'dugald', npc: '艾爾文', pay: '生皮 ×5', get: '單寧粉末 ×5', limit: '每日 10 次', cycle: 'daily', star: 0, note: '單寧粉末可由樹枝分解取得，不建議耗生皮換。' },
    { id: 'dug_elvin_log', r: 'dugald', npc: '艾爾文', pay: '高級皮革 ×1', get: '高級原木 ×1', limit: '每日 10 次', cycle: 'daily', star: 0, note: '會消耗較珍貴的高級皮革，不建議兌換。' },
    { id: 'dug_tracy_hide', r: 'dugald', npc: '特蕾西', pay: '原木 ×1', get: '生皮 ×1', limit: '每日 10 次', cycle: 'daily', star: 2, note: '原木 1:1 換生皮，皮革加工剛需建議換滿。' },
    { id: 'dug_tracy_hihide', r: 'dugald', npc: '特蕾西', pay: '原木 ×10', get: '高級生皮 ×1', limit: '每日 10 次', cycle: 'daily', star: 2, note: '後期高級皮革與高階交換之重要來源。' },
    { id: 'dug_tracy_sap', r: 'dugald', npc: '特蕾西', pay: '高級原木 ×1', get: '樹液 ×4', limit: '每日 5 次', cycle: 'daily', star: 1, note: '樹液採集掉落率偏低，以高級原木直換大幅省時。' },
    { id: 'dug_tracy_musicbox', r: 'dugald', npc: '特蕾西', pay: '蒸蛤蜊 ×2', get: '特蕾西的原木音樂盒 ×1', limit: '每日 1 次', cycle: 'daily', star: 1, note: '可帶至杜巴頓向瓦爾特兌換皮革 ×6。' },
    { id: 'dug_tracy_bp3', r: 'dugald', npc: '特蕾西', pay: '幼蟲 ×5', get: '木材加工設備設計圖（3級）×1', limit: '首次一次性（日 1）', cycle: 'daily', star: 0, bp: true, note: '首次學會即完成。' },

    // ===== 3. 杜巴頓 (Dunbarton) =====
    { id: 'dun_nerys_hihide', r: 'dunbarton', npc: '奈麗絲', pay: '銅礦石 ×1', get: '高級生皮 ×1', limit: '每日 10 次', cycle: 'daily', star: 2, note: '銅礦 1:1 換高級生皮性價比極高，每日必報到！' },
    { id: 'dun_nerys_spsteel', r: 'dunbarton', npc: '奈麗絲', pay: '合金鋼錠 ×2', get: '特殊鋼錠 ×1', limit: '每日 4 次', cycle: 'daily', star: 2, note: '接續佛格斯合金鋼錠一條龍跳階升級，省下大量熔煉時間。' },
    { id: 'dun_jerome_hisilk', r: 'dunbarton', npc: '傑羅姆', pay: '奶油醬牛排 ×1', get: '高級絲綢 ×4', limit: '每日 1 次', cycle: 'daily', star: 2, note: '交易所高需求加工品，自用或換德卡皆極具效益。' },
    { id: 'dun_jerome_silk', r: 'dunbarton', npc: '傑羅姆', pay: '瑞可塔起司沙拉 ×1', get: '絲綢 ×4', limit: '每日 2 次', cycle: 'daily', star: 1, note: '穩定補充布料／絲綢加工素材。' },
    { id: 'dun_jamie_hiclothp', r: 'dunbarton', npc: '潔米', pay: '蘋果鮮奶油蛋糕 ×1', get: '高級布料+ ×4', limit: '每日 1 次', cycle: 'daily', star: 2, note: '省去大量紡織加工流程，原料容易備齊。' },
    { id: 'dun_jamie_hicloth', r: 'dunbarton', npc: '潔米', pay: '蘋果舒芙蕾 ×1', get: '高級布料 ×4', limit: '每日 2 次', cycle: 'daily', star: 1, note: '高階防具與生活製作常用素材。' },
    { id: 'dun_glenis_tea', r: 'dunbarton', npc: '格莉娜', pay: '鮮奶油 ×4', get: '格莉娜的蘋果奶茶 ×1', limit: '每日 1 次', cycle: 'daily', star: 2, note: '可接續向卡利克斯換「皮革+ ×10」。' },
    { id: 'dun_glenis_cake', r: 'dunbarton', npc: '格莉娜', pay: '牛奶燉豬肉 ×1', get: '格莉娜手工蛋糕 ×1', limit: '每日 1 次', cycle: 'daily', star: 0, note: '可接續向芙蘿拉換無主的小說書 → 蕾拉換紙。' },
    { id: 'dun_glenis_bp3', r: 'dunbarton', npc: '格莉娜', pay: '蘋果舒芙蕾 ×1', get: '食物製作台設計圖（3級）×1', limit: '首次一次性（日 1）', cycle: 'daily', star: 0, bp: true, note: '首次學會即完成。' },
    { id: 'dun_calix_leatherp', r: 'dunbarton', npc: '卡利克斯', pay: '格莉娜的蘋果奶茶 ×2', get: '皮革+ ×10', limit: '每日 1 次', cycle: 'daily', star: 2, note: '配合格莉娜每日蘋果奶茶連鎖兌換，一次入手 10 張皮革+。' },
    { id: 'dun_calix_lemon', r: 'dunbarton', npc: '卡利克斯', pay: '不死粉末 ×5', get: '檸檬 ×3', limit: '每日 1 次', cycle: 'daily', star: 0, note: '缺料理檸檬時視需求兌換。' },
    { id: 'dun_calix_pepper', r: 'dunbarton', npc: '卡利克斯', pay: '不死粉末 ×1～5', get: '胡椒 ×2', limit: '每日 1 次', cycle: 'daily', star: 0, note: '依當季遊戲內數量顯示為準，缺調味料時再換。' },
    { id: 'dun_walter_leather', r: 'dunbarton', npc: '瓦爾特', pay: '特蕾西的原木音樂盒 ×1', get: '皮革 ×6', limit: '每日 2 次', cycle: 'daily', star: 1, note: '跨區連鎖交換（杜加德走廊特蕾西 → 杜巴頓瓦爾特）。' },
    { id: 'dun_walter_heart', r: 'dunbarton', npc: '瓦爾特', pay: '真愛魚 ×5', get: '愛心幣 ×1', limit: '每日 2 次', cycle: 'daily', star: 1, note: '釣魚有多餘真愛魚時推薦兌換愛心幣。' },
    { id: 'dun_walter_grenade', r: 'dunbarton', npc: '瓦爾特', pay: '暗影幽靈魚 ×5', get: '火焰／閃電／風／酸蝕魔法榴彈 ×1', limit: '每日各 3 次', cycle: 'daily', star: 0, note: '依副本破防或屬性需求選換。' },
    { id: 'dun_walter_deco', r: 'dunbarton', npc: '瓦爾特', pay: '牛奶燉豬肉 ×1', get: '裝飾製作零件 ×2', limit: '每日 1 次（伺服器）', cycle: 'daily', star: 0, note: '家園／裝飾製作需求時再換。' },
    { id: 'dun_walter_parts', r: 'dunbarton', npc: '瓦爾特', pay: '愛心幣 ×2（高級弓鋸 ×15）', get: '設施升級零件（13 種含作業用弓鋸）×1', limit: '不限次數', cycle: 'unlimited', star: 0, token: true, note: '升級各類加工與製作設備專用愛心幣零件。' },
    { id: 'dun_aranwen_ult', r: 'dunbarton', npc: '阿蘭雯', pay: '馬鈴薯沙拉 ×2', get: '絕招秘藥 ×1', limit: '每日 1 次', cycle: 'daily', star: 1, note: '高難副本與團本實用爆發秘藥。' },
    { id: 'dun_aranwen_spirit', r: 'dunbarton', npc: '阿蘭雯', pay: '職業大師勳章 ×1', get: '精靈痕跡 ×20', limit: '不限次數', cycle: 'unlimited', star: 0, token: true, note: '有多餘職業大師勳章時再換。' },
    { id: 'dun_simon_bp_cloth', r: 'dunbarton', npc: '西蒙', pay: '幽靈螢火蟲 ×2', get: '布料加工設備設計圖（3級）×1', limit: '首次一次性（日 1）', cycle: 'daily', star: 0, bp: true, note: '首次學會即完成。' },
    { id: 'dun_simon_bp_armor', r: 'dunbarton', npc: '西蒙', pay: '雕琢橄欖石 S ×1', get: '防具製作台設計圖（3級）×1', limit: '首次一次性（日 1）', cycle: 'daily', star: 0, bp: true, note: '首次學會即完成。' },
    { id: 'dun_simon_clothp', r: 'dunbarton', npc: '西蒙', pay: '完美繃帶（卓越繃帶）×100', get: '布料+ ×10', limit: '每日 10 次', cycle: 'daily', star: 0, note: '可搭配萊爾特丘陵休馬斯累積繃帶兌換，單純自製成本較高。' },
    { id: 'dun_simon_dye', r: 'dunbarton', npc: '西蒙', pay: '高級絲綢 ×10', get: '染色劑基底 ×1', limit: '每日 1 次', cycle: 'daily', star: 0, note: '外觀染色需求時再換。' },
    { id: 'dun_simon_gold', r: 'dunbarton', npc: '西蒙', pay: '映夢的鏡子碎片 ×1', get: '黃金錠堆 ×2', limit: '不限次數', cycle: 'unlimited', star: 0, token: true, note: '4 人白魅魔碎片兌換（建議先確認是否要換蝕影時裝）。' },
    { id: 'dun_stewart_cryst', r: 'dunbarton', npc: '史帝華', pay: '鍊金術碎屑 ×1', get: '火苗／冰霜／電氣／光輝／封印結晶 ×1', limit: '每日各 5 次', cycle: 'daily', star: 0, note: '屬性結晶缺料時依屬性換取。' },
    { id: 'dun_stewart_gold1', r: 'dunbarton', npc: '史帝華', pay: '強化再燃燒催化劑 ×5', get: '未加工黃金原石 ×7', limit: '每日 1 次', cycle: 'daily', star: 0, note: '催化劑取得不易，一般玩家不建議兌換。' },
    { id: 'dun_stewart_gold2', r: 'dunbarton', npc: '史帝華', pay: '稀有鍊金術再燃燒催化劑 ×50', get: '未加工黃金原石 ×7', limit: '每日 1 次', cycle: 'daily', star: 0, note: '成本極高，一般玩家不建議兌換。' },
    { id: 'dun_stewart_emul', r: 'dunbarton', npc: '史帝華', pay: '愛心幣 ×5', get: '強化秘藥乳化劑 ×1', limit: '每週 10 次（伺服器）', cycle: 'weekly', star: 0, token: true, note: '愛心幣兌換項目。' },
    { id: 'dun_stewart_abyss', r: 'dunbarton', npc: '史帝華', pay: '深淵的化石／赤紅深淵的化石', get: '深淵許願壺（各職業飾品／武器／防具）／★6 附魔卷軸：狐狸', limit: '不限次數', cycle: 'unlimited', star: 0, token: true, note: '舊深淵化石兌換所（與茉莉共通）。' },
    { id: 'dun_flora_book', r: 'dunbarton', npc: '芙蘿拉', pay: '格莉娜手工蛋糕 ×2', get: '無主的小說書 ×1', limit: '每日 1 次', cycle: 'daily', star: 0, note: '可接續向蕾拉兌換紙 ×10。' },
    { id: 'dun_aeira_paper', r: 'dunbarton', npc: '蕾拉', pay: '無主的小說書 ×1', get: '紙 ×10', limit: '每日 1 次', cycle: 'daily', star: 0, note: '需先由格莉娜蛋糕 → 芙蘿拉換小說書。' },
    { id: 'dun_manus_stone', r: 'dunbarton', npc: '馬努斯', pay: '寵物飼料 ×10', get: '生命的魔力石 ×1', limit: '每日 2 次', cycle: 'daily', star: 0, note: '寵物飼料消耗量大，依魔力石需求決定。' },
    { id: 'dun_evan_star', r: 'dunbarton', npc: '伊文', pay: '魔物討伐證明 ×200', get: '遙遠的星辰印章 ×1', limit: '每週 1 次（與克雷格共用）', cycle: 'weekly', star: 2, token: true, note: '每週必換核心道具（與艾明馬夏克雷格共用額度）。' },
    { id: 'dun_evan_enhcat', r: 'dunbarton', npc: '伊文', pay: '魔物討伐證明 ×300', get: '強化再燃燒催化劑 ×1', limit: '每週 1 次（與克雷格共用）', cycle: 'weekly', star: 1, token: true, note: '打野外王累積討伐證明後推薦每週換滿。' },
    { id: 'dun_evan_elcat', r: 'dunbarton', npc: '伊文', pay: '魔物討伐證明 ×400', get: '菁英鍊金術再燃燒催化劑 ×1', limit: '每週 1 次（與克雷格共用）', cycle: 'weekly', star: 1, token: true, note: '每週推薦催化劑來源。' },
    { id: 'dun_evan_misc', r: 'dunbarton', npc: '伊文', pay: '魔物討伐證明 ×20～150', get: '召喚結界／黑洞戰利品、符文碎片、不死粉末、解咒藥水、大塊肉', limit: '每週 1～20 次（與克雷格共用）', cycle: 'weekly', star: 0, token: true, note: '有多餘討伐證明時再依缺料選換。' },
    { id: 'dun_molly_red', r: 'dunbarton', npc: '茉莉', pay: '深淵的化石 ×100', get: '赤紅深淵的化石 ×60', limit: '每週 2 次', cycle: 'weekly', star: 2, token: true, note: '舊深淵化石每週高效率升階必換。' },
    { id: 'dun_molly_abyss', r: 'dunbarton', npc: '茉莉', pay: '深淵的化石／赤紅深淵的化石', get: '深淵許願壺系列／★6 附魔卷軸：狐狸', limit: '不限次數', cycle: 'unlimited', star: 0, token: true, note: '深淵遺物交換所（注意新幣「深淵的魔石」勿誤換舊化石）。' },

    // ===== 4. 庫漢 (Colhen) =====
    { id: 'col_armis_silver', r: 'colhen', npc: '阿爾米斯', pay: '特殊鋼錠 ×2', get: '銀合金錠 ×1', limit: '每日 1 次（伺服器）', cycle: 'daily', star: 1, note: '若當季版本有開放則極具價值（部分版本曾暫時調整，以遊戲內為準）。' },
    { id: 'col_armis_bp_metal', r: 'colhen', npc: '阿爾米斯', pay: '煤炭 ×20', get: '金屬加工設備設計圖（3級）×1', limit: '首次一次性（日 1）', cycle: 'daily', star: 0, bp: true, note: '首次學會即完成。' },
    { id: 'col_armis_bp_wep', r: 'colhen', npc: '阿爾米斯', pay: '耐熱繃帶 ×5', get: '武器製作台設計圖（3級）×1', limit: '首次一次性（日 1）', cycle: 'daily', star: 0, bp: true, note: '首次學會即完成。' },
    { id: 'col_armis_copper', r: 'colhen', npc: '阿爾米斯', pay: '白銅礦石 ×1', get: '銅礦石 ×10', limit: '每日 1 次', cycle: 'daily', star: 0, note: '銅礦取得容易，無特別缺料不建議換。' },
    { id: 'col_armis_holy', r: 'colhen', npc: '阿爾米斯', pay: '解除詛咒藥水 ×100', get: '聖水 ×10', limit: '每日 1 次', cycle: 'daily', star: 0, note: '解除詛咒藥水成本高，依需求兌換。' },
    { id: 'col_killian_clover', r: 'colhen', npc: '基利安', pay: '蒜香橄欖油義大利麵 ×1', get: '四葉草 ×8', limit: '每日 1 次', cycle: 'daily', star: 1, note: '一次入手 8 個四葉草，省去大量採藥時間。' },
    { id: 'col_killian_drink', r: 'colhen', npc: '基利安', pay: '淨淨蘑菇孢子 ×5', get: '健康飲料 ×1', limit: '每日 5 次', cycle: 'daily', star: 1, note: '可接續找同城鎮「康納」換四葉草 ×3。' },
    { id: 'col_killian_bp_p1', r: 'colhen', npc: '基利安', pay: '毒囊 ×3', get: '藥品加工設備設計圖（3級）×1', limit: '首次一次性（日 1）', cycle: 'daily', star: 0, bp: true, note: '首次學會即完成。' },
    { id: 'col_killian_bp_p2', r: 'colhen', npc: '基利安', pay: '夕陽蝴蝶 ×2', get: '藥品製作台設計圖（3級）×1', limit: '首次一次性（日 1）', cycle: 'daily', star: 0, bp: true, note: '首次學會即完成。' },
    { id: 'col_connor_clover', r: 'colhen', npc: '康納', pay: '健康飲料 ×1', get: '四葉草 ×3', limit: '每日 3 次', cycle: 'daily', star: 1, note: '配合基利安健康飲料每日穩拿 9 株四葉草。' },
    { id: 'col_connor_heart', r: 'colhen', npc: '康納', pay: '燈籠鮟鱇魚 ×5', get: '愛心幣 ×1', limit: '每日 3 次', cycle: 'daily', star: 1, note: '釣魚有燈籠鮟鱇魚時推薦換愛心幣。' },
    { id: 'col_connor_ruin', r: 'colhen', npc: '康納', pay: '生命的魔力石 ×1', get: '廢墟的魔力石 ×1', limit: '每日 5 次（伺服器）', cycle: 'daily', star: 0, note: '依裝備製作需求交換。' },
    { id: 'col_connor_canyon', r: 'colhen', npc: '康納', pay: '生命的魔力石 ×1', get: '峽谷的魔力石 ×1', limit: '每日 10 次（伺服器）', cycle: 'daily', star: 0, note: '依裝備製作需求交換。' },
    { id: 'col_kiara_crit', r: 'colhen', npc: '凱雅拉', pay: '冰草莓飲 ×2', get: '高級暴擊秘藥 ×1', limit: '每日 1 次', cycle: 'daily', star: 1, note: '高階戰鬥暴擊增益秘藥。' },
    { id: 'col_kiara_wind', r: 'colhen', npc: '凱雅拉', pay: '高級木材+ ×10', get: '凝聚的風 ×3', limit: '每日 3 次', cycle: 'daily', star: 0, note: '耗高級木材+，缺凝聚的風時再換。' },
    { id: 'col_kiara_venom', r: 'colhen', npc: '凱雅拉', pay: '高級木材+ ×10', get: '毒囊 ×3', limit: '每日 3 次', cycle: 'daily', star: 0, note: '耗高級木材+，急缺毒囊時再換。' },
    { id: 'col_kiara_water', r: 'colhen', npc: '凱雅拉', pay: '聖水 ×10', get: '裝水的瓶子 ×50', limit: '每日 1 次', cycle: 'daily', star: 0, note: '⚠️ 極不推薦！千萬別把珍貴聖水拿去換水瓶。' },

    // ===== 5. 萊爾特丘陵 (Lairt Hills) =====
    { id: 'lai_shumas_band', r: 'lairt', npc: '休馬斯', pay: '沙威瑪 ×1', get: '卓越繃帶 ×5', limit: '每日 3 次', cycle: 'daily', star: 1, note: '高難副本自用，或集滿 100 個找杜巴頓西蒙換布料+ ×10。' },
    { id: 'lai_shumas_paper', r: 'lairt', npc: '休馬斯', pay: '裝水的瓶子 ×10', get: '古樸的包裝紙 ×1', limit: '每日 3 次', cycle: 'daily', star: 1, note: '可帶去班克爾找「尚」包花束 → 找「伊比」換落葉蛾。' },

    // ===== 6. 班克爾 (Bangor) =====
    { id: 'ban_eidern_silver', r: 'bangor', npc: '艾頓', pay: '鱸魚辣魚湯 ×1', get: '銀合金錠 ×10', limit: '每週 1 次（需食物台 Lv.4）', cycle: 'weekly', star: 2, note: '一次穩拿 10 顆高階金屬錠！不釣魚可向貓商人買鱸魚製作。' },
    { id: 'ban_jennifer_meat', r: 'bangor', npc: '珍妮佛', pay: '黃豆 ×10', get: '清淡的肉 ×15', limit: '每日 1 次', cycle: 'daily', star: 2, note: '免費採黃豆直接換 15 塊肉，料理玩家每日必換！' },
    { id: 'ban_eileen_silver1', r: 'bangor', npc: '艾琳', pay: '特殊鋼錠 ×3', get: '銀合金錠 ×1', limit: '每日 1 次', cycle: 'daily', star: 1, note: '有多餘特殊鋼錠時可穩定往銀合金錠推進。' },
    { id: 'ban_eileen_silver2', r: 'bangor', npc: '艾琳', pay: '合金鋼錠 ×30', get: '銀合金錠 ×1', limit: '每日 1 次', cycle: 'daily', star: 0, note: '消耗 30 顆合金鋼錠比例較差，較不建議。' },
    { id: 'ban_sean_bouquet', r: 'bangor', npc: '尚', pay: '古樸的包裝紙 ×1', get: '用心準備的花束 ×1', limit: '每日 1 次', cycle: 'daily', star: 1, note: '接續萊爾特丘陵休馬斯包裝紙，再交給班克爾「伊比」換落葉蛾。' },
    { id: 'ban_sean_water', r: 'bangor', npc: '尚', pay: '傷痕花 ×10', get: '裝水的瓶子 ×10', limit: '每日 1 次', cycle: 'daily', star: 0, note: '水瓶可直接水井裝取，視需求。' },
    { id: 'ban_ibby_moth', r: 'bangor', npc: '伊比', pay: '用心準備的花束 ×1', get: '落葉蛾 ×10', limit: '每日 1 次', cycle: 'daily', star: 1, note: '休馬斯 → 尚 → 伊比三段連鎖終點，穩定拿落葉蛾。' },
    { id: 'ban_gilmore_silk', r: 'bangor', npc: '吉爾摩', pay: '最高級木材 ×10', get: '最高級絲綢 ×5', limit: '每日 1 次', cycle: 'daily', star: 0, note: '消耗 10 個最高級木材，僅急缺最高級絲綢時考慮。' },
    { id: 'ban_gilmore_mine', r: 'bangor', npc: '吉爾摩', pay: '生命的魔力石 ×1', get: '礦山的魔力石 ×1', limit: '每日 5 次（伺服器）', cycle: 'daily', star: 0, note: '依裝備製作需求交換。' },
    { id: 'ban_gilmore_wild', r: 'bangor', npc: '吉爾摩', pay: '生命的魔力石 ×1', get: '曠野的魔力石 ×1', limit: '每日 5～10 次（伺服器）', cycle: 'daily', star: 0, note: '依裝備製作需求交換。' },
    { id: 'ban_kang_pot', r: 'bangor', npc: '康格', pay: '豆乳防風草蛋糕 ×1', get: '卓越恢復藥水 ×6', limit: '每日 1 次', cycle: 'daily', star: 0, note: '缺高階補水時可換。' },
    { id: 'ban_jennifer_heart', r: 'bangor', npc: '珍妮佛', pay: '愛心幣 ×5～40', get: '聖水、寵物飼料、各類料理、料理材料／支配圖樣／染色劑選擇箱', limit: '每週 1～20 次（伺服器）', cycle: 'weekly', star: 0, token: true, note: '班克爾愛心幣每週雜貨兌換（缺聖水可優先考量）。' },

    // ===== 7. 冰霜峽谷臨時哨所 =====
    { id: 'frs_karin_feed', r: 'frost', npc: '卡琳', pay: '馬鈴薯湯 ×3', get: '寵物飼料 ×10', limit: '每日 1 次', cycle: 'daily', star: 1, note: '穩定取得大量寵物飼料的少見途徑。' },

    // ===== 8. 山米爾臨時營地（山米爾平原） =====
    { id: 'sam_elaine_hard', r: 'samil', npc: '伊萊恩', pay: '最高級原木+（雷擊木）×100', get: '堅硬原木 ×3', limit: '每日 1 次（每角色獨立！）', cycle: 'daily', star: 2, note: '硬木極難刷，老手必換保底；分身每角每日皆可獨立換一次！' },
    { id: 'sam_elaine_soft', r: 'samil', npc: '伊萊恩', pay: '最高級原木+（雷擊木）×100', get: '柔軟原木 ×3', limit: '每日 1 次（每角色獨立！）', cycle: 'daily', star: 2, note: '軟木極難刷，老手必換保底；分身每角每日皆可獨立換一次！' },
    { id: 'sam_elaine_lthp', r: 'samil', npc: '伊萊恩', pay: '隕鐵礦石 ×100', get: '皮革+ ×3', limit: '每日 1 次', cycle: 'daily', star: 0, note: '隕鐵礦石較稀缺，一般較不建議拿去換皮革+。' },

    // ===== 9. 艾明馬夏 (Emain Macha) =====
    { id: 'ema_osla_meteor', r: 'emain', npc: '歐絲拉', pay: '咖哩飯 ×2', get: '隕鐵錠 ×1', limit: '每週 2 次', cycle: 'weekly', star: 2, note: '隕鐵極難採，料理直換超划算！（⚠️ 別誤選成普通鐵錠）' },
    { id: 'ema_osla_iron', r: 'emain', npc: '歐絲拉', pay: '咖哩飯 ×1', get: '鐵錠 ×5', limit: '每週 2 次', cycle: 'weekly', star: 0, note: '普通鐵錠不建議浪費咖哩飯。' },
    { id: 'ema_donna_holybox', r: 'emain', npc: '唐娜', pay: '南瓜派 ×3', get: '聖水組合箱（含 10 聖水）×1', limit: '每週 1 次（伺服器）', cycle: 'weekly', star: 2, note: '每週穩定多拿 10 罐聖水，後期解咒剛需必換！' },
    { id: 'ema_donna_holy1', r: 'emain', npc: '唐娜', pay: '禮物用花束 ×1', get: '聖水 ×1', limit: '每週 1 次（伺服器）', cycle: 'weekly', star: 0, note: '可用黛兒以黏土換的禮物用花束來兌換。' },
    { id: 'ema_galvin_rope', r: 'emain', npc: '蓋維', pay: '分解的裝備零件 ×1,000', get: '結實的繩索 ×1', limit: '每週 1 次（伺服器）', cycle: 'weekly', star: 2, note: '分解零件過剩時每週必換稀有加工品。' },
    { id: 'ema_dalian_lth', r: 'emain', npc: '黛蓮', pay: '南瓜湯 ×2', get: '最高級皮革+ ×1', limit: '每週 2 次', cycle: 'weekly', star: 1, note: '低成本料理直換頂級「+」階加工材，大幅省時！' },
    { id: 'ema_dalian_wood', r: 'emain', npc: '黛蓮', pay: '南瓜湯 ×2', get: '最高級木材+ ×1', limit: '每週 2 次', cycle: 'weekly', star: 1, note: '低成本料理直換頂級「+」階加工材，大幅省時！' },
    { id: 'ema_elena_cloth', r: 'emain', npc: '艾莉娜', pay: '綠茶可麗餅蛋糕 ×2', get: '最高級布料+ ×1', limit: '每週 2 次', cycle: 'weekly', star: 1, note: '料理直換頂級最高級布料+，大幅縮短紡織週期！' },
    { id: 'ema_dalian_stone', r: 'emain', npc: '黛蓮', pay: '生命的魔力石 ×7', get: '變形的魔力石 ×7', limit: '每週 5 次（伺服器）', cycle: 'weekly', star: 0, note: '依高階裝備魔力石需求兌換。' },
    { id: 'ema_dalian_deco1', r: 'emain', npc: '黛蓮', pay: '南瓜湯 ×1', get: '裝飾製作零件+ ×3', limit: '每週 2 次（伺服器）', cycle: 'weekly', star: 0, note: '裝飾製作需求時再換。' },
    { id: 'ema_dalian_deco2', r: 'emain', npc: '黛蓮', pay: '綠茶可麗餅蛋糕 ×2', get: '高級裝飾製作零件 ×3', limit: '每週 1 次（伺服器）', cycle: 'weekly', star: 0, note: '裝飾製作需求時再換。' },
    { id: 'ema_dalian_parts', r: 'emain', npc: '黛蓮', pay: '愛心幣 ×27（高級弓鋸 ×15）', get: '高級設施零件（風箱／滑輪／平刀／織布框架等 12 種）×1', limit: '不限次數', cycle: 'unlimited', star: 0, token: true, note: '高階加工設備與製作台升級專用愛心幣零件。' },
    { id: 'ema_dell_flowers', r: 'emain', npc: '黛兒', pay: '藍色繡球花 ×10', get: '箭花／躲躲花／傷痕花／鎮靜草 ×10', limit: '每日各 3 次', cycle: 'daily', star: 0, note: '有大量藍色繡球花時可依缺的藥草互換。' },
    { id: 'ema_dell_bouquet', r: 'emain', npc: '黛兒', pay: '黏土 ×100', get: '禮物用花束 ×1', limit: '每日 1 次', cycle: 'daily', star: 0, note: '可拿去向唐娜換每週 1 次聖水 ×1。' },
    { id: 'ema_gordon_flour', r: 'emain', npc: '高登', pay: '稻米 ×30', get: '麵粉 ×10', limit: '每週 5 次', cycle: 'weekly', star: 0, note: '稻米過剩時可轉換為麵粉。' },
    { id: 'ema_gordon_potato', r: 'emain', npc: '高登', pay: '發酵茶葉 ×10', get: '厚實的馬鈴薯 ×5', limit: '每週 1 次（伺服器）', cycle: 'weekly', star: 0, note: '料理缺馬鈴薯時視需求換取。' },
    { id: 'ema_bryce_heart', r: 'emain', npc: '布萊斯', pay: '愛心幣 ×10～30', get: '閃電火烤奶油玉米／堤爾克那＆艾明馬夏改良型材料箱', limit: '每週 1～3 次（伺服器）', cycle: 'weekly', star: 0, token: true, note: '愛心幣每週材料箱兌換。' },
    { id: 'ema_neri_drum', r: 'emain', npc: '納里', pay: '愛心幣 ×1,000', get: '海岸祭典大鼓 ×1', limit: '不限次數', cycle: 'unlimited', star: 0, token: true, note: '收藏／樂器外觀愛好者專用。' },
    { id: 'ema_craig_band', r: 'emain', npc: '克雷格', pay: '金銀辣魚湯 ×1', get: '最高級耐熱／防寒／絕緣／祝福／封印繃帶 ×3', limit: '每日各 1 次（伺服器）', cycle: 'daily', star: 0, note: '高難副本依特定異常狀態抗性選換。' },
    { id: 'ema_craig_shared', r: 'emain', npc: '克雷格', pay: '魔物討伐證明 ×20～400', get: '遙遠的星辰印章／強化＆菁英催化劑／結界與黑洞戰利品等', limit: '每週（與杜巴頓伊文共用上限）', cycle: 'weekly', star: 0, token: true, note: '與杜巴頓「伊文」完全共用每週討伐證明額度，擇一城鎮兌換即可。' },

    // ===== 10. 地下城・狩獵場（貓商人） =====
    { id: 'cat_heart', r: 'cat', npc: '貓商人', pay: '擠著吃的點心 ×1', get: '愛心幣 ×1', limit: '每日 3 次', cycle: 'daily', star: 1, note: '手上有點心時每日換滿愛心幣。' },
    { id: 'cat_sugar', r: 'cat', npc: '貓商人', pay: '繃帶 ×100', get: '糖 ×2', limit: '每日 1 次', cycle: 'daily', star: 1, note: '基礎繃帶幾乎無痛製作，料理玩家建議順手換糖。' },
    { id: 'cat_cabbage', r: 'cat', npc: '貓商人', pay: '恢復藥水 ×100', get: '高麗菜 ×2', limit: '每日 1 次', cycle: 'daily', star: 1, note: '基礎藥水製作成本低，可換高麗菜供炒蔬菜量產。' },
    { id: 'cat_bass', r: 'cat', npc: '貓商人', pay: '喵幣 ×20,000', get: '鱸魚 ×1', limit: '每週 10 次', cycle: 'weekly', star: 1, token: true, note: '懶得釣魚可直接買鱸魚做「鱸魚辣魚湯」，找班克爾艾頓換 10 顆銀合金錠！' },
    { id: 'cat_mush', r: 'cat', npc: '貓商人', pay: '血紅藥草 ×1', get: '新芽蘑菇 ×1', limit: '每日 3 次', cycle: 'daily', star: 0, note: '缺新芽蘑菇時可順手兌換。' },
    { id: 'cat_salt', r: 'cat', npc: '貓商人', pay: '旅行者點心 ×100', get: '鹽 ×2', limit: '每日 1 次', cycle: 'daily', star: 0, note: '消耗 100 份點心成本過高，不建議兌換。' },
    { id: 'cat_meow_misc', r: 'cat', npc: '貓商人', pay: '喵幣 ×20,000～50,000', get: '毒囊 ×2（週 1）／曠野＆礦山的魔力石 ×10（週各 3）', limit: '每週 1～3 次', cycle: 'weekly', star: 0, token: true, note: '有多餘喵幣時可依需求選換。' }
  ];

  const BARTER_BY_ID = {};
  RAW_BARTERS.forEach(item => { BARTER_BY_ID[item.id] = item; });

  window.MABI_ALL_BARTERS = RAW_BARTERS;

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function ico(name, sizeCls) {
    return typeof window.MABI_ITEM_ICON === 'function' ? window.MABI_ITEM_ICON(name, sizeCls) : '';
  }

  function richItem(txt, sizeCls) {
    return typeof window.MABI_ITEM_RICH === 'function' ? window.MABI_ITEM_RICH(txt, sizeCls) : esc(txt);
  }

  let selectedIds = []; // Default empty: 選做項目預設不含任何以物易物
  let activeRegion = 'all';
  let activeStar = 'all'; // 'all' | 'rec' | '2' | '1' | 'bp' | 'picked'
  let activeCycle = 'all'; // 'all' | 'daily' | 'weekly' | 'unlimited'
  let searchKw = '';
  let hideTokens = false;
  let hideBlueprints = false;
  let visibleLimit = 36;

  function loadSelectedIds() {
    try {
      const raw = localStorage.getItem(CUSTOM_BARTER_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          selectedIds = arr.filter(id => !!BARTER_BY_ID[id]);
          return;
        }
      }
    } catch (e) {}
    selectedIds = [];
  }

  function saveSelectedIds() {
    try {
      localStorage.setItem(CUSTOM_BARTER_KEY, JSON.stringify(selectedIds));
    } catch (e) {}
  }

  function isSelected(id) {
    return selectedIds.includes(id);
  }

  function renderStarBadge(item) {
    if (item.star === 2) {
      return '<span class="bt-star bt-star-2" title="高性價比必換推薦">★★ 必換</span>';
    }
    if (item.star === 1) {
      return '<span class="bt-star bt-star-1" title="實用推薦">★ 推薦</span>';
    }
    if (item.bp) {
      return '<span class="bt-star bt-star-bp" title="首次必學設計圖">☆ 設計圖</span>';
    }
    return '<span class="bt-star bt-star-0">視需求</span>';
  }

  let shoppingMode = 'max'; // 'max' (換滿上限) | 'once' (各換 1 次)

  function parsePayItems(payStr) {
    const out = [];
    const parts = String(payStr || '').split(/[+＋、／]/).map(s => s.trim()).filter(Boolean);
    parts.forEach(p => {
      const m = p.match(/^(.+?)\s*[×xX*]\s*(\d+)$/);
      if (m) out.push({ name: m[1].trim(), qty: Number(m[2]) || 1 });
      else out.push({ name: p, qty: 1 });
    });
    return out;
  }

  function parseLimitTimes(limitStr) {
    const m = String(limitStr || '').match(/(?:每日|每週|日|週)\s*(\d+)\s*次?/);
    if (m) return Math.min(50, Math.max(1, Number(m[1]) || 1));
    return 1;
  }

  function expandToRawMaterials(directMap) {
    const recipes = Array.isArray(window.MABI_RECIPES) ? window.MABI_RECIPES : [];
    const normName = s => String(s || '').replace(/＋/g, '+').trim();
    const byNorm = {};
    recipes.forEach(r => {
      const k = normName(r.name);
      if (!byNorm[k]) byNorm[k] = r;
    });

    const rawTotals = {};
    let expandedAny = false;

    function expand(name, qty, depth, visiting) {
      const k = normName(name);
      const rec = byNorm[k];
      if (!rec || !Array.isArray(rec.ings) || !rec.ings.length || depth > 5 || visiting.has(k)) {
        rawTotals[name] = (rawTotals[name] || 0) + qty;
        return;
      }
      expandedAny = true;
      const batches = Math.ceil(qty / Math.max(1, Number(rec.out) || 1));
      const nextSet = new Set(visiting);
      nextSet.add(k);
      rec.ings.forEach(ing => {
        expand(ing.n, (Number(ing.q) || 1) * batches, depth + 1, nextSet);
      });
    }

    Object.entries(directMap).forEach(([name, qty]) => expand(name, qty, 0, new Set()));
    return { rawTotals, expandedAny, byNorm, normName };
  }

  function buildShoppingListHtml() {
    const directMap = {};
    selectedIds.forEach(id => {
      const item = BARTER_BY_ID[id];
      if (!item) return;
      const mult = shoppingMode === 'max' ? parseLimitTimes(item.limit) : 1;
      parsePayItems(item.pay).forEach(pi => {
        directMap[pi.name] = (directMap[pi.name] || 0) + pi.qty * mult;
      });
    });

    const directEntries = Object.entries(directMap).sort((a, b) => b[1] - a[1]);
    if (!directEntries.length) return '';

    const { rawTotals, expandedAny, byNorm, normName } = expandToRawMaterials(directMap);
    const rawEntries = Object.entries(rawTotals).sort((a, b) => b[1] - a[1]);

    const directHtml = directEntries.map(([name, qty]) => {
      const craftable = !!byNorm[normName(name)];
      return '<span class="bt-shop-pill">' +
        ico(name, 'sm') + '<strong>' + esc(name) + '</strong> <span class="bt-shop-qty">×' + qty + '</span>' +
        (craftable ? ' <button type="button" class="bt-shop-go" data-bt-codex="' + esc(name) + '" title="查看配方">📖</button>' : '') +
      '</span>';
    }).join('');

    const rawHtml = expandedAny
      ? '<div class="bt-shop-sub">' +
          '<div class="bt-shop-sub-hd">🌿 自動展開最底層原物料總計（含料理／加工前置）：</div>' +
          '<div class="bt-shop-pills">' +
            rawEntries.map(([name, qty]) =>
              '<span class="bt-shop-pill raw">' + ico(name, 'sm') + esc(name) + ' <strong>×' + qty + '</strong></span>'
            ).join('') +
          '</div>' +
        '</div>'
      : '';

    return '<div class="bt-shop-box" id="barterShoppingSummary">' +
      '<div class="bt-shop-head">' +
        '<strong>🧺 今日以物易物材料總採購清單（已彙總 ' + selectedIds.length + ' 項）</strong>' +
        '<div class="bt-shop-modes">' +
          '<button type="button" class="mini-pill-btn' + (shoppingMode === 'max' ? ' active' : '') + '" data-bt-shopmode="max">換滿上限</button>' +
          '<button type="button" class="mini-pill-btn' + (shoppingMode === 'once' ? ' active' : '') + '" data-bt-shopmode="once">各換 1 次</button>' +
        '</div>' +
      '</div>' +
      '<div class="bt-shop-pills">' + directHtml + '</div>' +
      rawHtml +
    '</div>';
  }

  function renderCustomOptionalList() {
    const host = document.getElementById('customBarterOptionalList');
    if (!host) return;

    // Preserve currently checked states before re-rendering dynamic rows
    const prevChecked = new Set();
    host.querySelectorAll('input[type="checkbox"]:checked').forEach(inp => {
      prevChecked.add(inp.getAttribute('data-id'));
    });

    if (selectedIds.length === 0) {
      host.innerHTML =
        '<div class="bt-opt-empty">' +
          '<span>💡 目前尚未加入任何自訂以物易物（選做區預設清空）。請於下方「全區域 NPC 以物易物總表」點選 <strong>「＋ 加入選做」</strong> 自由挑選！</span>' +
          '<button type="button" class="reset-btn" id="btJumpToTableBtn" style="min-height:30px;padding:3px 10px;white-space:nowrap;">前往挑選 ↓</button>' +
        '</div>';
      const jumpBtn = document.getElementById('btJumpToTableBtn');
      if (jumpBtn) {
        jumpBtn.addEventListener('click', () => {
          const card = document.getElementById('highCpBarterCard');
          if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
      if (typeof window.syncDailyChecklistState === 'function') {
        window.syncDailyChecklistState();
      }
      return;
    }

    const rowsHtml = selectedIds.map(id => {
      const item = BARTER_BY_ID[id];
      if (!item) return '';
      const reg = REGION_MAP[item.r] || { label: item.r, cls: '' };
      const dataId = 'barter_' + item.id;
      const starPrefix = item.star === 2 ? '★★ ' : (item.star === 1 ? '★ ' : (item.bp ? '☆ ' : ''));
      const checkedAttr = prevChecked.has(dataId) ? ' checked' : '';
      return '<div class="check-row bt-opt-row">' +
        '<label class="bt-opt-label">' +
          '<input type="checkbox" data-id="' + esc(dataId) + '"' + checkedAttr + ' />' +
          '<div class="check-body">' +
            '<div class="check-title">' +
              '［自訂以物易物］' +
              (starPrefix ? '<span class="' + (item.star === 2 ? 'bt-star-inline-2' : (item.star === 1 ? 'bt-star-inline-1' : 'bt-star-inline-bp')) + '">' + starPrefix + '</span>' : '') +
              '<span class="' + reg.cls + '">' + esc(reg.label) + '</span>｜' + esc(item.npc) + '：' + richItem(item.get, 'sm') +
            '</div>' +
            '<div class="check-desc">付出：<strong>' + richItem(item.pay, 'sm') + '</strong>（' + esc(item.limit) + '）' + (item.note ? '｜' + esc(item.note) : '') + '</div>' +
          '</div>' +
        '</label>' +
        '<button type="button" class="bt-opt-remove" data-bt-remove="' + esc(item.id) + '" title="從選做清單移除">✕ 移除</button>' +
      '</div>';
    }).join('');

    host.innerHTML = rowsHtml + buildShoppingListHtml();

    host.querySelectorAll('[data-bt-shopmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        shoppingMode = btn.getAttribute('data-bt-shopmode') === 'once' ? 'once' : 'max';
        renderCustomOptionalList();
      });
    });

    host.querySelectorAll('[data-bt-codex]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nm = btn.getAttribute('data-bt-codex');
        if (typeof window.MABI_JUMP_CODEX === 'function') {
          window.MABI_JUMP_CODEX(nm, 'product');
        }
      });
    });

    if (typeof window.syncDailyChecklistState === 'function') {
      window.syncDailyChecklistState();
    }
  }

  function toggleSelectBarter(id) {
    if (!BARTER_BY_ID[id]) return;
    const idx = selectedIds.indexOf(id);
    if (idx >= 0) selectedIds.splice(idx, 1);
    else selectedIds.push(id);
    saveSelectedIds();
    renderCustomOptionalList();
    renderBarterTable();
  }

  function getFilteredItems() {
    const kw = searchKw.trim().toLowerCase();
    const list = RAW_BARTERS.filter(item => {
      if (activeRegion !== 'all' && item.r !== activeRegion) return false;
      if (activeCycle !== 'all' && item.cycle !== activeCycle) return false;
      if (hideTokens && item.token) return false;
      if (hideBlueprints && item.bp) return false;
      if (activeStar === 'rec' && item.star < 1) return false;
      if (activeStar === '2' && item.star !== 2) return false;
      if (activeStar === '1' && item.star !== 1) return false;
      if (activeStar === 'bp' && !item.bp) return false;
      if (activeStar === 'picked' && !isSelected(item.id)) return false;
      if (kw) {
        const reg = REGION_MAP[item.r] || { label: '' };
        const blob = (reg.label + ' ' + item.npc + ' ' + item.pay + ' ' + item.get + ' ' + item.limit + ' ' + (item.note || '')).toLowerCase();
        if (!blob.includes(kw)) return false;
      }
      return true;
    });

    // Sort: ★★ first, ★ second, ☆ blueprint third, regular fourth; keep original region/NPC order within same tier
    const rank = item => item.star === 2 ? 3 : (item.star === 1 ? 2 : (item.bp ? 1 : 0));
    return list.slice().sort((a, b) => rank(b) - rank(a));
  }

  function renderBarterTable() {
    const root = document.getElementById('barterCodexRoot');
    if (!root) return;

    const pickedCountEl = root.querySelector('#btPickedCount');
    const clearPickedBtn = root.querySelector('#btClearPickedBtn');
    const starPickedBtn = root.querySelector('[data-bt-star="picked"]');
    const countEl = root.querySelector('#btMatchCount');
    const tbody = root.querySelector('#btTableBody');
    const emptyEl = root.querySelector('#btEmptyState');
    const moreWrap = root.querySelector('#btMoreWrap');
    const moreBtn = root.querySelector('#btMoreBtn');
    const allBtn = root.querySelector('#btShowAllBtn');

    if (pickedCountEl) pickedCountEl.textContent = String(selectedIds.length);
    if (clearPickedBtn) clearPickedBtn.style.display = selectedIds.length > 0 ? 'inline-flex' : 'none';
    if (starPickedBtn) starPickedBtn.textContent = '✓ 已加入選做 (' + selectedIds.length + ')';

    const filtered = getFilteredItems();
    const showAllDirectly = (activeRegion !== 'all' || searchKw.trim() !== '' || activeStar !== 'all');
    const limit = showAllDirectly ? filtered.length : visibleLimit;
    const shown = filtered.slice(0, limit);
    const remaining = filtered.length - shown.length;

    if (countEl) {
      const recInFiltered = filtered.filter(i => i.star >= 1).length;
      countEl.textContent = '顯示 ' + shown.length + ' / 共 ' + filtered.length + ' 筆（含 ' + recInFiltered + ' 筆推薦星標）';
    }

    if (emptyEl) emptyEl.classList.toggle('visible', filtered.length === 0);

    if (tbody) {
      tbody.innerHTML = shown.map(item => {
        const reg = REGION_MAP[item.r] || { label: item.r, cls: '' };
        const picked = isSelected(item.id);
        const rowCls = (item.star === 2 ? 'bt-row-star2' : (item.star === 1 ? 'bt-row-star1' : '')) + (picked ? ' bt-row-picked' : '');
        return '<tr class="' + rowCls.trim() + '">' +
          '<td class="bt-col-star">' + renderStarBadge(item) + '</td>' +
          '<td><strong class="' + reg.cls + '">' + esc(reg.label) + '</strong><br><span class="bt-npc-name">' + esc(item.npc) + '</span></td>' +
          '<td>' + richItem(item.pay) + '</td>' +
          '<td><strong>' + richItem(item.get) + '</strong><br><span class="bt-limit-txt">' + esc(item.limit) + '</span>' +
            (item.note ? '<div class="bt-note-txt">' + esc(item.note) + '</div>' : '') +
          '</td>' +
          '<td class="bt-col-act">' +
            '<button type="button" class="bt-pick-btn' + (picked ? ' active' : '') + '" data-bt-toggle="' + esc(item.id) + '">' +
              (picked ? '✓ 已在選做' : '＋ 加入選做') +
            '</button>' +
          '</td>' +
        '</tr>';
      }).join('');
    }

    if (moreWrap) {
      if (remaining > 0) {
        moreWrap.style.display = 'flex';
        if (moreBtn) moreBtn.textContent = '顯示更多（還有 ' + remaining + ' 筆）';
        if (allBtn) allBtn.textContent = '全部展開 (' + filtered.length + ' 筆)';
      } else {
        moreWrap.style.display = 'none';
      }
    }
  }

  function initBarterCodex() {
    const root = document.getElementById('barterCodexRoot');
    if (!root) return;
    loadSelectedIds();

    // Count items per region for region filter pills
    const regCounts = { all: RAW_BARTERS.length };
    RAW_BARTERS.forEach(item => {
      regCounts[item.r] = (regCounts[item.r] || 0) + 1;
    });

    const regionBtnsHtml = REGIONS.map(reg => {
      const cnt = regCounts[reg.key] || 0;
      const dot = reg.cls ? '<span class="' + reg.cls + '">●</span> ' : '';
      return '<button type="button" class="mini-pill-btn bt-reg-btn' + (reg.key === activeRegion ? ' active' : '') + '" data-bt-region="' + reg.key + '">' +
        dot + esc(reg.label) + ' (' + cnt + ')' +
      '</button>';
    }).join('');

    root.innerHTML =
      '<div class="bt-legend-bar">' +
        '<span><span class="bt-star bt-star-2">★★ 必換</span> 高 CP 每日／每週核心必換</span>' +
        '<span><span class="bt-star bt-star-1">★ 推薦</span> 省時加工／實戰實用推薦</span>' +
        '<span><span class="bt-star bt-star-bp">☆ 設計圖</span> 首次必學（一次性）</span>' +
        '<span style="margin-left:auto;color:var(--accent-cyan);font-weight:800;">已加入選做：<strong id="btPickedCount">0</strong> 項</span>' +
      '</div>' +

      '<div class="bt-region-bar" id="btRegionBar" role="group" aria-label="依城鎮篩選以物易物">' +
        regionBtnsHtml +
      '</div>' +

      '<div class="bt-controls-box">' +
        '<div class="bt-search-row">' +
          '<input type="text" id="btSearchInput" class="search-box" style="margin-bottom:0;flex:1 1 220px;min-height:38px;padding:7px 11px;font-size:16px;" placeholder="🔍 搜尋 NPC、付出材料或換取物品（如：佛格斯、聖水、鋼錠、蘋果、愛心幣）..." aria-label="搜尋以物易物項目" />' +
          '<button type="button" class="reset-btn" id="btResetFiltersBtn" style="min-height:36px;padding:5px 11px;">清除篩選</button>' +
        '</div>' +

        '<div class="sub-filter-bar" style="margin-bottom:8px;">' +
          '<div class="pill-group" id="btStarBar">' +
            '<span class="pill-group-lbl">推薦：</span>' +
            '<button type="button" class="mini-pill-btn active" data-bt-star="all">全部</button>' +
            '<button type="button" class="mini-pill-btn" data-bt-star="rec">⭐ 有星推薦（★★＋★）</button>' +
            '<button type="button" class="mini-pill-btn" data-bt-star="2">★★ 必換</button>' +
            '<button type="button" class="mini-pill-btn" data-bt-star="1">★ 推薦</button>' +
            '<button type="button" class="mini-pill-btn" data-bt-star="bp">☆ 設計圖</button>' +
            '<button type="button" class="mini-pill-btn" data-bt-star="picked">✓ 已加入選做 (0)</button>' +
          '</div>' +
          '<div class="pill-group" id="btCycleBar">' +
            '<span class="pill-group-lbl">週期：</span>' +
            '<button type="button" class="mini-pill-btn active" data-bt-cycle="all">全部</button>' +
            '<button type="button" class="mini-pill-btn" data-bt-cycle="daily">每日</button>' +
            '<button type="button" class="mini-pill-btn" data-bt-cycle="weekly">每週</button>' +
            '<button type="button" class="mini-pill-btn" data-bt-cycle="unlimited">不限次數</button>' +
          '</div>' +
        '</div>' +

        '<div class="bt-action-row">' +
          '<label class="bt-chk-lbl"><input type="checkbox" id="btHideTokensChk" /> 隱藏愛心幣／代幣兌換</label>' +
          '<label class="bt-chk-lbl"><input type="checkbox" id="btHideBpChk" /> 隱藏 3 級設計圖</label>' +
          '<span id="btMatchCount" style="color:var(--accent-cyan);font-weight:700;font-size:0.8rem;"></span>' +
          '<div class="bt-quick-actions">' +
            '<button type="button" class="sim-btn" id="btAddMustBtn" style="min-height:32px;padding:4px 10px;font-size:0.76rem;">⭐ 一鍵加入全部 ★★ 必換</button>' +
            '<button type="button" class="reset-btn" id="btJumpOptBtn" style="min-height:32px;padding:4px 10px;font-size:0.76rem;">↑ 看選做清單</button>' +
            '<button type="button" class="sim-btn danger" id="btClearPickedBtn" style="display:none;min-height:32px;padding:4px 10px;font-size:0.76rem;">🗑️ 清空自訂選做</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="table-wrap">' +
        '<table class="bt-table">' +
          '<thead>' +
            '<tr>' +
              '<th style="width:11%;">推薦</th>' +
              '<th style="width:17%;">城鎮 ／ NPC</th>' +
              '<th style="width:22%;">付出材料</th>' +
              '<th style="width:36%;">換取物品（上限＆說明）</th>' +
              '<th style="width:14%;text-align:center;">選做清單</th>' +
            '</tr>' +
          '</thead>' +
          '<tbody id="btTableBody"></tbody>' +
        '</table>' +
      '</div>' +

      '<div class="empty-state" id="btEmptyState" style="margin-top:10px;margin-bottom:0;">沒有符合目前條件的以物易物項目，請清除篩選或切換地區。</div>' +
      '<div class="bt-more-wrap" id="btMoreWrap" style="display:none;">' +
        '<button type="button" class="load-more-btn" id="btMoreBtn">顯示更多</button>' +
        '<button type="button" class="reset-btn" id="btShowAllBtn" style="min-height:40px;padding:8px 14px;">全部展開</button>' +
      '</div>';

    // Delegated click handlers inside barterCodexRoot
    root.addEventListener('click', e => {
      const regBtn = e.target.closest('[data-bt-region]');
      if (regBtn) {
        activeRegion = regBtn.getAttribute('data-bt-region');
        visibleLimit = 36;
        root.querySelectorAll('[data-bt-region]').forEach(b => b.classList.toggle('active', b === regBtn));
        renderBarterTable();
        return;
      }
      const starBtn = e.target.closest('[data-bt-star]');
      if (starBtn) {
        activeStar = starBtn.getAttribute('data-bt-star');
        visibleLimit = 36;
        root.querySelectorAll('[data-bt-star]').forEach(b => b.classList.toggle('active', b === starBtn));
        renderBarterTable();
        return;
      }
      const cycBtn = e.target.closest('[data-bt-cycle]');
      if (cycBtn) {
        activeCycle = cycBtn.getAttribute('data-bt-cycle');
        visibleLimit = 36;
        root.querySelectorAll('[data-bt-cycle]').forEach(b => b.classList.toggle('active', b === cycBtn));
        renderBarterTable();
        return;
      }
      const toggleBtn = e.target.closest('[data-bt-toggle]');
      if (toggleBtn) {
        toggleSelectBarter(toggleBtn.getAttribute('data-bt-toggle'));
        return;
      }
      if (e.target.closest('#btResetFiltersBtn')) {
        activeRegion = 'all';
        activeStar = 'all';
        activeCycle = 'all';
        searchKw = '';
        hideTokens = false;
        hideBlueprints = false;
        visibleLimit = 36;
        const si = root.querySelector('#btSearchInput');
        if (si) si.value = '';
        const ht = root.querySelector('#btHideTokensChk');
        if (ht) ht.checked = false;
        const hb = root.querySelector('#btHideBpChk');
        if (hb) hb.checked = false;
        root.querySelectorAll('[data-bt-region]').forEach(b => b.classList.toggle('active', b.getAttribute('data-bt-region') === 'all'));
        root.querySelectorAll('[data-bt-star]').forEach(b => b.classList.toggle('active', b.getAttribute('data-bt-star') === 'all'));
        root.querySelectorAll('[data-bt-cycle]').forEach(b => b.classList.toggle('active', b.getAttribute('data-bt-cycle') === 'all'));
        renderBarterTable();
        return;
      }
      if (e.target.closest('#btAddMustBtn')) {
        RAW_BARTERS.forEach(item => {
          if (item.star === 2 && !selectedIds.includes(item.id)) {
            selectedIds.push(item.id);
          }
        });
        saveSelectedIds();
        renderCustomOptionalList();
        renderBarterTable();
        return;
      }
      if (e.target.closest('#btClearPickedBtn')) {
        selectedIds = [];
        saveSelectedIds();
        renderCustomOptionalList();
        renderBarterTable();
        return;
      }
      if (e.target.closest('#btJumpOptBtn')) {
        const optWrap = document.getElementById('optionalChecklistSection');
        if (optWrap) optWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (e.target.closest('#btMoreBtn')) {
        visibleLimit += 36;
        renderBarterTable();
        return;
      }
      if (e.target.closest('#btShowAllBtn')) {
        visibleLimit = RAW_BARTERS.length;
        renderBarterTable();
      }
    });

    const searchInput = root.querySelector('#btSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        searchKw = searchInput.value;
        visibleLimit = 36;
        renderBarterTable();
      });
    }

    const hideTokensChk = root.querySelector('#btHideTokensChk');
    if (hideTokensChk) {
      hideTokensChk.addEventListener('change', () => {
        hideTokens = hideTokensChk.checked;
        renderBarterTable();
      });
    }

    const hideBpChk = root.querySelector('#btHideBpChk');
    if (hideBpChk) {
      hideBpChk.addEventListener('change', () => {
        hideBlueprints = hideBpChk.checked;
        renderBarterTable();
      });
    }

    // Delegated remove button inside #customBarterOptionalList
    const optHost = document.getElementById('customBarterOptionalList');
    if (optHost) {
      optHost.addEventListener('click', e => {
        const rmBtn = e.target.closest('[data-bt-remove]');
        if (rmBtn) {
          e.preventDefault();
          e.stopPropagation();
          toggleSelectBarter(rmBtn.getAttribute('data-bt-remove'));
        }
      });
    }

    renderCustomOptionalList();
    renderBarterTable();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBarterCodex);
  } else {
    initBarterCodex();
  }
})();
