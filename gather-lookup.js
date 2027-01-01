// Interactive 2-Level Cascading Gathering Material Lookup (11 Categories -> 64 Level-Classified Nodes)
// Data verified against starmoon.game-db.tw/life/gathering/ (TW official live tiers) + Bahamut snA=600 community tests.
(function () {
  const GATHER_CATEGORIES = [
    {
      id: 'wood',
      label: '🪵 伐木（Lv.1 ～ Lv.30・7 項）',
      items: [
        {
          id: 'wood_normal',
          level: 'Lv.1',
          name: 'Lv.1 樹木／尖葉樹（普通原木）',
          drops: '原木、樹液、樹枝、堅硬原木（樹木）／柔軟原木（尖葉樹）、黃金金龜子',
          tool: '伐木斧（零負重可預備 30～50 把，耐久歸零後修理較省費）',
          locations: '杜巴頓周邊、堤爾克那周邊一般林區',
          tracking: '圖鑑直用「黃金金龜子」（Lv.11 庫漢寶物材料箱，切勿開箱）',
          tips: '先移動至目標樹林再啟動追蹤，避免角色折返低等區。取得黃金材料後長掛可改用雜貨店白斧節省維修費。'
        },
        {
          id: 'wood_thick',
          level: 'Lv.5',
          name: 'Lv.5 粗壯樹（原木・幼蟲・獨角仙・堅硬原木）',
          drops: '原木、樹液、樹枝、幼蟲、獨角仙、堅硬原木、黃金金龜子',
          tool: '伐木斧',
          locations: '杜巴頓周邊、庫漢林區（與甲冑樹混生，原木產量較一般樹木多）',
          tracking: '「黃金金龜子」或「幼蟲／獨角仙」（可過濾尖葉樹）',
          tips: '粗壯樹為前期兼顧原木與昆蟲副產物（獨角仙、幼蟲）的穩定目標。'
        },
        {
          id: 'wood_high',
          level: 'Lv.10',
          name: 'Lv.10 成材樹（高級原木・樹液大宗）',
          drops: '高級原木、樹液、樹枝、幼蟲、獨角仙、堅硬原木、黃金金龜子',
          tool: '伐木斧（刷黃金期用綠／藍斧；長掛改白斧＋修理）',
          locations: '杜加德走廊「東側伐木場」（成材樹／闊葉樹密集區）',
          tracking: '純砍成材樹：追蹤「獨角仙」、「幼蟲」或「堅硬原木」；兼拿樹液：追蹤「黃金金龜子」；過渡可用 4 級 MY HOME「溫馨書架(B) ×10」（450 個）',
          tips: '杜加德走廊僅產「高級原木」，不產「高級原木+」；請勿以「柔軟原木」追蹤以免跳過成材樹。可同步找杜加德走廊艾爾文（炒蔬菜換高級木材）與特蕾西（高木換樹液）。'
        },
        {
          id: 'wood_high_plus',
          level: 'Lv.20',
          name: 'Lv.20 甲冑樹（高級原木+・柔軟原木）',
          drops: '高級原木+、樹液、樹枝、幼蟲、獨角仙、柔軟原木、黃金金龜子',
          tool: '伐木斧（建議綠／藍斧配採集數量詞條）',
          locations: '庫漢周邊（甲冑樹・針葉樹區）',
          tracking: '4 級 MY HOME「優雅衣櫃(A)裝飾箱 ×10」（450 個）／「柔軟原木」／「強擊強化秘藥 ×10」（100 隻獨角仙，可過濾尖葉樹）',
          tips: '高級原木+ 僅產於庫漢甲冑樹。使用製作台 ×10 追蹤前，請先將背包現有庫存存入倉庫以免扣減追蹤數量。'
        },
        {
          id: 'wood_dusk',
          level: 'Lv.25',
          name: 'Lv.25 幽暮樹（最高級原木・堅硬原木）',
          drops: '最高級原木、樹液、樹枝、獨角仙、堅硬原木、黃金金龜子',
          tool: '伐木斧（野區留意主動怪並設定自動喝水）',
          locations: '雲海曠野（幽暮樹林區）',
          tracking: '「黃金金龜子」或「堅硬原木／獨角仙」',
          tips: '雲海曠野部分「非常困難」難度自動尋路曾有異常，若遇卡點切回「一般」或「困難」難度即可正常掛採。'
        },
        {
          id: 'wood_thunder',
          level: 'Lv.30',
          name: 'Lv.30 雷擊樹（最高級原木+・遭雷擊的樹枝）',
          drops: '最高級原木+、樹枝、遭雷擊的樹枝、黃金樹枝',
          tool: '伐木斧（山米爾平原主動怪多，必設自動飲用高級恢復藥水）',
          locations: '山米爾平原 6～7 區「雷擊樹」',
          tracking: '核心：「黃金樹枝」；未取得前可用好友 1,500 合作掛艾明馬夏茶樹園，或透過藥品加工台 Lv.5「幻影粉末」追蹤「遭雷擊的樹枝」',
          tips: '雷擊樹無法使用黃金金龜子追蹤，必須搭配「黃金樹枝」。雷擊木亦可每日交予山米爾臨時營地伊萊恩兌換硬／軟原木。'
        },
        {
          id: 'wood_hard_soft',
          level: '副產',
          name: '副產專項｜堅硬原木（硬木）／柔軟原木（軟木）',
          drops: '堅硬原木（樹木／粗壯樹／成材樹／幽暮樹）、柔軟原木（尖葉樹／甲冑樹）',
          tool: '伐木斧（或搭配分身 NPC 保底兌換）',
          locations: '硬木：杜巴頓下方成材樹區、山米爾臨時營地兩側\n軟木：庫漢周邊、杜加德走廊尖葉樹區',
          tracking: '直接追蹤背包內之「堅硬原木」或「柔軟原木」',
          tips: '山米爾臨時營地常駐 NPC「伊萊恩」可用 100 個最高級原木+（雷擊木）兌換 3 個堅硬或柔軟原木，每日各角色獨立計算，多角色保底最穩定。'
        }
      ]
    },
    {
      id: 'mine',
      label: '⛏️ 採礦（Lv.1 ～ Lv.30・7 項）',
      items: [
        {
          id: 'mine_iron',
          level: 'Lv.1',
          name: 'Lv.1 礦脈／鐵礦脈（鐵礦石・礦石・石頭）',
          drops: '鐵礦石、礦石、石頭、黃金碎屑',
          tool: '鎬頭（零負重預備 30～50 把，修理較重買划算）',
          locations: '① 狼之森林 2 區「東邊礦區」（鐵4 : 礦2 : 石1 高密度）\n② 萊爾特丘陵（離杜巴頓工作台與月之門近、低干擾）',
          tracking: '核心：「黃金碎屑」；過渡：「熟練營火套組 ×10」（100 石）、4 級 MY HOME「材料傳送裝器 ×10」（500 鐵礦）或「出色壁爐(B) ×10」（400 石）',
          tips: '日常建議先找堤爾克那佛格斯，以分解裝備零件 ×20 換滿每日鐵礦石 ×10 與煤炭 ×30，大幅減少基礎挖礦耗時。'
        },
        {
          id: 'mine_ice',
          level: 'Lv.1',
          name: 'Lv.1 冰（冰塊）',
          drops: '冰',
          tool: '鎬頭',
          locations: '冰霜峽谷等冰塊分布區域',
          tracking: '直接透過含冰塊的料理配方（如冰草莓汁）或圖鑑定位採集',
          tips: '冰塊為特定冷飲與料理製作原料，不產黃金碎屑，依需求量適度採集即可。'
        },
        {
          id: 'mine_coal',
          level: 'Lv.5',
          name: 'Lv.5 煤炭礦脈（煤炭・石頭）',
          drops: '煤炭、石頭、黃金碎屑',
          tool: '鎬頭',
          locations: '① 女神庭園 3 區「東南入口」（純煤礦圈）\n② 狼之森林「嚎叫原野下方礦脈」\n③ 萊爾特丘陵「中上方純煤礦脈」',
          tracking: '「黃金碎屑」或移動至純煤點後開啟「熟練營火套組 ×10」（100 石）',
          tips: '務必先站到純煤礦脈旁再啟動追蹤，避免自動引導至混雜礦區。'
        },
        {
          id: 'mine_copper',
          level: 'Lv.10',
          name: 'Lv.10 銅礦脈（銅礦石）',
          drops: '銅礦石、石頭、黃金碎屑',
          tool: '鎬頭',
          locations: '雲海曠野 3 區「右側礦脈」（靠近營區）',
          tracking: '「黃金碎屑」或 4 級 MY HOME「傳送信標裝飾箱 ×10」（500 銅礦）',
          tips: '雲海曠野「非常困難」難度下 3 區自動引導可能卡點，切換至「一般」或「困難」即可正常掛採。多餘銅礦可每日至杜巴頓找奈麗絲 1:1 兌換高級生皮（日 10 次）。'
        },
        {
          id: 'mine_nickel',
          level: 'Lv.20',
          name: 'Lv.20 白銅礦脈（白銅礦石・蘊含魔力的石頭）',
          drops: '白銅礦石、石頭、蘊含魔力的石頭、黃金碎屑',
          tool: '鎬頭（冰霜峽谷含主動怪，必設自動喝水）',
          locations: '冰霜峽谷白銅礦脈群',
          tracking: '專鎖推薦：「蘊含魔力的石頭」（×50 個）；另可用「黃金碎屑」或 4 級 MY HOME「精巧音樂盒 ×10」（500 白銅）',
          tips: '「蘊含魔力的石頭」僅對應白銅／銀／隕鐵高階礦脈，用於冰霜峽谷可穩定鎖定白銅礦不偏移至低階礦。'
        },
        {
          id: 'mine_silver',
          level: 'Lv.25',
          name: 'Lv.25 銀礦脈（銀礦石・蘊含魔力的石頭）',
          drops: '銀礦石、石頭、蘊含魔力的石頭、黃金碎屑',
          tool: '鎬頭（留意野區主動怪）',
          locations: '雲海曠野 5 區「右下角礦脈」',
          tracking: '「蘊含魔力的石頭」或「黃金碎屑」',
          tips: '若目標為銀合金錠，除採礦外每週必至班克爾找艾頓以「鱸魚辣魚湯 ×1」直接兌換「銀合金錠 ×10」。'
        },
        {
          id: 'mine_meteor',
          level: 'Lv.30',
          name: 'Lv.30 隕鐵礦脈（隕鐵礦石・蘊含魔力的石頭）',
          drops: '隕鐵礦石、蘊含魔力的石頭、黃金碎屑',
          tool: '鎬頭（主動怪密集，必設自動喝水並建議換慢速坐騎）',
          locations: '山米爾平原「6 區與 7 區中間・災厄之坑左側」（約 6 點）',
          tracking: '坑右側用「黃金碎屑」；坑左側建議用「蘊含魔力的石頭」避免拉往混雜白銅點',
          tips: '災厄之坑左側礦點較散，高速坐騎易在礦未重生時被拉去白銅點；換用移速較慢坐騎（如 +35% 退休的斯波特）可配合重生週期。另艾明馬夏歐絲拉每週可用咖哩飯 ×2 換隕鐵錠 ×1（限 2 次）。'
        }
      ]
    },
    {
      id: 'herb',
      label: '🌿 藥草／花卉類（Lv.1 ～ Lv.25・8 項）',
      items: [
        {
          id: 'herb_life',
          level: 'Lv.1',
          name: 'Lv.1 藥草（一般生命藥草・四葉草）',
          drops: '藥草、風鈴草、四葉草、黃金四葉草',
          tool: '藥草鋤／採藥工具（多備數十把＋修理）',
          locations: '① 堤爾克那「南邊傳點」（純一般藥草不混雜）\n② 萊爾特丘陵（離杜巴頓近、低干擾）',
          tracking: '核心：「黃金四葉草」；未取得前可用製作台「暴擊秘藥 ×10」（100 四葉草）邊掛邊刷',
          tips: '杜巴頓周邊會混雜血紅與魔力藥草；純採一般藥草請優先前往堤爾克那南邊傳點。注意黃金四葉草僅採花草、不採蘑菇。'
        },
        {
          id: 'herb_red',
          level: 'Lv.1',
          name: 'Lv.1 血紅藥草（紅藥草）',
          drops: '血紅藥草、風鈴草、四葉草、黃金四葉草',
          tool: '藥草鋤／採藥工具',
          locations: '① 堤爾克那「灰色谷地左側」（安全純血紅藥草點）\n② 山米爾平原（需防主動怪）',
          tracking: '「黃金四葉草」',
          tips: '先站至堤爾克那灰色谷地左側點位再開黃金四葉草追蹤，即可穩定純採血紅藥草。'
        },
        {
          id: 'herb_arrow',
          level: 'Lv.1',
          name: 'Lv.1 箭花',
          drops: '箭花、風鈴草、四葉草、黃金四葉草',
          tool: '藥草鋤／採藥工具',
          locations: '野外與狩獵場草叢區（亦可透過圖鑑／製作配方「獲得方法」直接定位附近密集點）',
          tracking: '「黃金四葉草」或以需箭花的藥水配方 ×10 追蹤',
          tips: '箭花為製藥與部分強化藥水基礎素材，與所有藥草／花卉共用「黃金四葉草」。'
        },
        {
          id: 'herb_mana',
          level: 'Lv.1',
          name: 'Lv.1 魔力藥草',
          drops: '魔力藥草、風鈴草、四葉草、黃金四葉草',
          tool: '藥草鋤／採藥工具（山米爾野區必設自動喝水）',
          locations: '山米爾平原一帶（與血紅藥草混生）；杜巴頓周邊亦有少量混出',
          tracking: '「黃金四葉草」或先用生活「尋找附近位置」鎖定密集區後開啟追蹤',
          tips: '山米爾平原主動怪易打斷掛機，長掛請備足高級恢復藥水並挑選較偏邊角區域。'
        },
        {
          id: 'herb_grit',
          level: 'Lv.5',
          name: 'Lv.5 毅力草',
          drops: '毅力草、風鈴草、四葉草、黃金四葉草',
          tool: '藥草鋤／採藥工具',
          locations: '中低階原野／狩獵場（如女神庭園等區域，可透過「獲得方法」快速引導）',
          tracking: '「黃金四葉草」',
          tips: '需求採藥 Lv.5 解鎖，常作為中階製藥與抗性／回復類藥水素材。'
        },
        {
          id: 'herb_hide',
          level: 'Lv.15',
          name: 'Lv.15 躲躲花（冰霜峽谷）',
          drops: '躲躲花、風鈴草、四葉草、黃金四葉草',
          tool: '藥草鋤／採藥工具（冰霜峽谷必設自動喝水）',
          locations: '冰霜峽谷各區草叢點',
          tracking: '「黃金四葉草」（到達冰霜峽谷目標花叢旁再開啟追蹤）',
          tips: '需求採藥 Lv.15，為中高階秘藥與煉金藥水關鍵素材。'
        },
        {
          id: 'herb_scar',
          level: 'Lv.20',
          name: 'Lv.20 傷痕花（雲海曠野）',
          drops: '傷痕花、風鈴草、四葉草、黃金四葉草',
          tool: '藥草鋤／採藥工具（留意主動怪）',
          locations: '雲海曠野花草點',
          tracking: '「黃金四葉草」',
          tips: '需求採藥 Lv.20；若於雲海曠野「非常困難」難度自動引導異常，切回「一般」或「困難」即可。'
        },
        {
          id: 'herb_calm',
          level: 'Lv.25',
          name: 'Lv.25 鎮靜草（山米爾平原）',
          drops: '鎮靜草、風鈴草、四葉草、黃金四葉草',
          tool: '藥草鋤／採藥工具（山米爾主動怪密集，必開自動喝水）',
          locations: '山米爾平原草叢區',
          tracking: '「黃金四葉草」',
          tips: '現行版本高階藥草（Lv.25），高難度藥水與煉金常用素材。'
        }
      ]
    },
    {
      id: 'mushroom',
      label: '🍄 蘑菇類（Lv.1 ～ Lv.30・6 項）',
      items: [
        {
          id: 'mush_sprout',
          level: 'Lv.1',
          name: 'Lv.1 新芽蘑菇（圖鑑孢子直用）',
          drops: '新芽蘑菇、新芽蘑菇孢子、閃閃發亮的苔蘚、黃金苔蘚',
          tool: '藥草鋤／採藥工具',
          locations: '新手區與低階狩獵場蘑菇叢（堤爾克那／狼之森林周邊）',
          tracking: '核心：「黃金苔蘚」；未取得前可直接從圖鑑追蹤粉色框「新芽蘑菇孢子」或班克爾「閃閃發亮的苔蘚」',
          tips: '所有蘑菇類皆對應「黃金苔蘚」（黃金四葉草無法採蘑菇）。前期可用此點兼刷第一顆黃金苔蘚。'
        },
        {
          id: 'mush_strong',
          level: 'Lv.1',
          name: 'Lv.1 壯壯蘑菇（壯壯菇）',
          drops: '壯壯蘑菇、壯壯蘑菇孢子、閃閃發亮的苔蘚、黃金苔蘚',
          tool: '藥草鋤／採藥工具',
          locations: '低階蘑菇叢；冰霜峽谷 8 區右上亦會與淨淨蘑菇約 1:1 混出',
          tracking: '「黃金苔蘚」或「閃閃發亮的苔蘚」',
          tips: '刷淨淨蘑菇時會大量伴生，多餘庫存可直接加工或出售。'
        },
        {
          id: 'mush_whoosh',
          level: 'Lv.10',
          name: 'Lv.10 咻咻蘑菇',
          drops: '咻咻蘑菇、咻咻蘑菇孢子、閃閃發亮的苔蘚、黃金苔蘚',
          tool: '藥草鋤／採藥工具',
          locations: '女神庭園狩獵場（3 區南邊等蘑菇點）',
          tracking: '「黃金苔蘚」或「閃閃發亮的苔蘚」',
          tips: '需求採藥 Lv.10，常作為中階速度／增益類秘藥素材。'
        },
        {
          id: 'mush_clean',
          level: 'Lv.20',
          name: 'Lv.20 淨淨蘑菇（冰霜峽谷・高階藥水核心）',
          drops: '淨淨蘑菇、淨淨蘑菇孢子、閃閃發亮的苔蘚、黃金苔蘚',
          tool: '藥草鋤／採藥工具（冰霜峽谷必開自動喝高級恢復藥水）',
          locations: '冰霜峽谷「8 區右上」蘑菇群（僅 1 隻主動小王；另一側主動怪過多不推薦）',
          tracking: '核心：「黃金苔蘚」；過渡：班克爾「閃閃發亮的苔蘚」（可放公倉）或製作台「最高級回復藥水 ×10」（60 淨淨菇）',
          tips: '目前無純淨淨蘑菇長掛點，冰霜 8 區約為淨淨菇與壯壯菇 1:1 混出；為最高級回復藥水與多種秘藥剛需材料。'
        },
        {
          id: 'mush_amp',
          level: 'Lv.25',
          name: 'Lv.25 增幅蘑菇（雲海曠野）',
          drops: '增幅蘑菇、增幅蘑菇孢子、閃閃發亮的苔蘚、黃金苔蘚',
          tool: '藥草鋤／採藥工具（留意野區主動怪）',
          locations: '雲海曠野蘑菇群',
          tracking: '「黃金苔蘚」或「閃閃發亮的苔蘚」',
          tips: '需求採藥 Lv.25，高階增益秘藥材料；若雲海「非常困難」尋路異常請切回「一般／困難」。'
        },
        {
          id: 'mush_soft',
          level: 'Lv.30',
          name: 'Lv.30 柔柔蘑菇（高階蘑菇）',
          drops: '柔柔蘑菇、柔柔蘑菇孢子、閃閃發亮的苔蘚、黃金苔蘚',
          tool: '藥草鋤／採藥工具（野區必備自動喝水）',
          locations: '高階野外區域（採藥 Lv.30 解鎖；依版本開放進度以遊戲內「獲得方法」定位）',
          tracking: '「黃金苔蘚」',
          tips: '頂階採藥蘑菇節點，需求採藥滿等 Lv.30。'
        }
      ]
    },
    {
      id: 'harvest',
      label: '🌾 收割（Lv.1 ～ Lv.20・4 項）',
      items: [
        {
          id: 'farm_wheat',
          level: 'Lv.1',
          name: 'Lv.1 小麥',
          drops: '小麥、黃金莖桿',
          tool: '鐮刀（零負重預備數十把，修理較省費）',
          locations: '堤爾克那學校南邊農田（小麥田）、杜巴頓周邊農田',
          tracking: '核心：「黃金莖桿」；未取得前可用「好友 1,500 合作任務」或 2 級食物台「起司玉米 ×10」先刷黃金莖桿',
          tips: '以好友 1,500 合作掛小麥田時，將「伐木斧」移出背包可防止角色跑去砍周圍樹木。'
        },
        {
          id: 'farm_corn',
          level: 'Lv.1',
          name: 'Lv.1 玉米（杜巴頓）',
          drops: '玉米、黃金莖桿',
          tool: '鐮刀',
          locations: '杜巴頓農田區、堤爾克那學校南邊玉米田',
          tracking: '「黃金莖桿」或 2 級食物製作台「起司玉米 ×10」（單次掛 100 玉米，極適合順刷第一根黃金莖桿）',
          tips: '前期未持有黃金莖桿時，利用「起司玉米 ×10」追蹤為最快取得管道。'
        },
        {
          id: 'farm_soy',
          level: 'Lv.10',
          name: 'Lv.10 黃豆（班克爾）',
          drops: '黃豆、黃金莖桿',
          tool: '鐮刀',
          locations: '班克爾農作區',
          tracking: '「黃金莖桿」（生活類型同屬收割，可直接共用）',
          tips: '需求收割 Lv.10，為豆腐、醬油與多種中階料理關鍵原料。'
        },
        {
          id: 'farm_rice',
          level: 'Lv.20',
          name: 'Lv.20 稻米（艾明馬夏）',
          drops: '稻米',
          tool: '鐮刀',
          locations: '艾明馬夏稻田區',
          tracking: '利用料理配方（如咖哩飯、各式飯類 ×10）或好友 1,500 合作任務長掛',
          tips: '需求收割 Lv.20，為 S1 艾明馬夏咖哩飯（可找歐絲拉換隕鐵錠）等高階料理原料。'
        }
      ]
    },
    {
      id: 'hoe',
      label: '🥔 鋤地（Lv.1 ～ Lv.20・6 項）',
      items: [
        {
          id: 'hoe_potato',
          level: 'Lv.1',
          name: 'Lv.1 馬鈴薯（厚實的馬鈴薯・黏土）',
          drops: '馬鈴薯、黏土、石頭、厚實的馬鈴薯、黃金碎屑',
          tool: '鋤頭（零負重預備數十把，掛前清空背包防副產物滿倉）',
          locations: '杜巴頓「田野區」（面積大於堤爾克那，適合長時間掛機）',
          tracking: '核心：「黃金碎屑」；專刷厚實的馬鈴薯可透過料理台「厚實的馬鈴薯 ×10」（240 個）或「大盛宴 ×10」鎖定',
          tips: '鋤地會伴生黏土與石頭，長掛前務必清空負重；厚實的馬鈴薯為紅酒燉牛肉等高階料理剛需。'
        },
        {
          id: 'hoe_onion',
          level: 'Lv.1',
          name: 'Lv.1 洋蔥（黏土・石頭）',
          drops: '洋蔥、黏土、石頭、黃金碎屑',
          tool: '鋤頭',
          locations: '杜巴頓周邊田野、堤爾克那農田',
          tracking: '「黃金碎屑」',
          tips: '洋蔥亦可直接向食材商購買以量產炒蔬菜（杜加德走廊艾爾文換高級木材）。'
        },
        {
          id: 'hoe_shell',
          level: 'Lv.1',
          name: 'Lv.1 貝類（海邊貝殼・庫漢）',
          drops: '貝類、石頭、黃金碎屑',
          tool: '鋤頭',
          locations: '庫漢海邊沙灘',
          tracking: '「黃金碎屑」（貝類屬鋤地分類，可直接共用黃金碎屑）',
          tips: '抵達庫漢海邊沙灘後開啟黃金碎屑追蹤即可長時間掛採，無需另找專用黃金道具。'
        },
        {
          id: 'hoe_parsnip',
          level: 'Lv.10',
          name: 'Lv.10 防風草',
          drops: '防風草、黏土、石頭、黃金碎屑',
          tool: '鋤頭',
          locations: '中階農田／原野區（透過圖鑑或「獲得方法」定位）',
          tracking: '「黃金碎屑」',
          tips: '需求鋤地 Lv.10，為多道中階湯品與燉菜料理素材。'
        },
        {
          id: 'hoe_cabbage',
          level: 'Lv.15',
          name: 'Lv.15 高麗菜',
          drops: '高麗菜、黏土、石頭、黃金碎屑',
          tool: '鋤頭',
          locations: '中高階農田區（亦常可向城鎮食材商限購）',
          tracking: '「黃金碎屑」',
          tips: '需求鋤地 Lv.15，為炒蔬菜（換高級木材）與沙拉類料理常用素材。'
        },
        {
          id: 'hoe_pumpkin',
          level: 'Lv.20',
          name: 'Lv.20 南瓜（艾明馬夏・換聖水＆高材剛需）',
          drops: '南瓜、黏土、石頭、黃金碎屑',
          tool: '鋤頭',
          locations: '艾明馬夏南瓜田區',
          tracking: '「黃金碎屑」',
          tips: '需求鋤地 Lv.20；南瓜為製作「南瓜派」（艾明馬夏唐娜換 10 聖水）與「南瓜湯」（黛蓮換最高級皮革+／木材+）核心原料。'
        }
      ]
    },
    {
      id: 'wool',
      label: '🐑 剪羊毛（Lv.1 ～ Lv.25・3 項）',
      items: [
        {
          id: 'wool_normal',
          level: 'Lv.1',
          name: 'Lv.1 羊（羊毛・高級羊毛）',
          drops: '羊毛、高級羊毛、黃金羊毛',
          tool: '羊毛剪（零負重預備數十把＋修理）',
          locations: '堤爾克那牧場、一般草地牧場羊群',
          tracking: '圖鑑直用「黃金羊毛」（Lv.3 堤爾克那寶物材料箱，切勿開箱）',
          tips: '安全無主動怪且生活經驗累積快，適合空檔掛機練剪羊毛等級。'
        },
        {
          id: 'wool_curly',
          level: 'Lv.15',
          name: 'Lv.15 捲毛羊（高級羊毛・高級羊毛+・厚實羊毛）',
          drops: '高級羊毛、高級羊毛+、厚實羊毛、黃金羊毛',
          tool: '羊毛剪',
          locations: '中高階牧場區域（剪羊毛 Lv.15 解鎖）',
          tracking: '「黃金羊毛」或「厚實羊毛」',
          tips: '穩定產出高級羊毛+ 與厚實羊毛，大幅減少中後期紡織布料合成壓力。'
        },
        {
          id: 'wool_cloud',
          level: 'Lv.25',
          name: 'Lv.25 烏雲羊（高級羊毛+・最高級羊毛・厚實羊毛）',
          drops: '高級羊毛+、最高級羊毛、厚實羊毛、黃金羊毛',
          tool: '羊毛剪',
          locations: '艾明馬夏「雲絮／烏雲羊群」',
          tracking: '「黃金羊毛」或「厚實羊毛」',
          tips: '需求剪羊毛 Lv.25，現行版本最高階羊毛來源；若急缺高級絲綢／布料+ 可同步跑杜巴頓傑羅姆與潔米以物易物。'
        }
      ]
    },
    {
      id: 'daily',
      label: '🧺 日常採集（Lv.1 ～ Lv.10・6 項・免生活工具）',
      items: [
        {
          id: 'daily_egg',
          level: 'Lv.1',
          name: 'Lv.1 巢穴（雞蛋・金雞蛋）',
          drops: '雞蛋、金雞蛋',
          tool: '徒手（免工具；日常採集上限 Lv.20）',
          locations: '杜巴頓「東邊巢穴」（實測長時間掛機不受公雞撞擊中斷）',
          tracking: '圖鑑直用「金雞蛋／黃金雞蛋」（Lv.3 堤爾克那箱／Lv.42 馬努斯杜巴頓箱，切勿開箱）',
          tips: '堤爾克那教會旁鳥巢約每 4～5 分鐘會被公雞撞擊打斷，請直接前往杜巴頓東邊巢穴。'
        },
        {
          id: 'daily_web',
          level: 'Lv.1',
          name: 'Lv.1 蜘蛛網（蜘蛛網・白花蝶・蜉蝣）',
          drops: '蜘蛛網、白花蝶、蜉蝣、黃金蜘蛛網',
          tool: '徒手（免工具）',
          locations: '堤爾克那墓地周邊蜘蛛網區',
          tracking: '圖鑑直用「黃金蜘蛛網」（Lv.3 堤爾克那寶物材料箱）',
          tips: '零工具耗材且無干擾，為練日常採集等級（上限 Lv.20）與囤絲線的穩定地點。'
        },
        {
          id: 'daily_water',
          level: 'Lv.1',
          name: 'Lv.1 水／水井（裝水的瓶子）',
          drops: '裝水的瓶子、瓶中的紙條（水井）、黃金四葉草',
          tool: '空瓶（大量預備）',
          locations: '堤爾克那溪邊（地圖「水」標示處）或各城鎮水井',
          tracking: '「黃金四葉草」或「好友 1,500 合作任務」',
          tips: '站於堤爾克那溪邊「水」字點開啟黃金四葉草可穩定連續裝水；於水井採集時需點選水井互動項目。'
        },
        {
          id: 'daily_milk',
          level: 'Lv.1',
          name: 'Lv.1 乳牛（牛奶・黃金牛奶）',
          drops: '牛奶、黃金牛奶',
          tool: '空瓶（備足空瓶）',
          locations: '堤爾克那牧場乳牛區（鄰近食物加工台，便於每日換聖水）',
          tracking: '核心：「黃金牛奶」；建議於採集活動點「進行」不打斷連續擠奶，平時過渡用「馬鈴薯湯 ×10」（50 瓶）或「牛奶燉豬肉 ×10」（40 瓶）',
          tips: '以「牛奶燉豬肉 ×10」循環刷黃金牛奶時，分解多餘牛奶可退還空瓶；過剩牛奶可加工起司／鮮奶油。'
        },
        {
          id: 'daily_apple',
          level: 'Lv.1',
          name: 'Lv.1 蘋果樹（蘋果・金蘋果）',
          drops: '蘋果、金蘋果',
          tool: '徒手（免工具）',
          locations: '杜巴頓、堤爾克那及各村莊蘋果樹群',
          tracking: '核心：「金蘋果／黃金蘋果」（圖鑑箱無收錄）；過渡用料理「蘋果鮮奶油蛋糕」（120 顆）、「蘋果舒芙蕾 ×10」（40 顆）或好友 1,500 合作',
          tips: '製成的蘋果鮮奶油蛋糕可每日至杜巴頓潔米兌換高級布料+ ×4。'
        },
        {
          id: 'daily_tea',
          level: 'Lv.10',
          name: 'Lv.10 茶樹（艾明馬夏・茶葉・黃金樹枝）',
          drops: '茶葉、黃金樹枝',
          tool: '徒手／日常採集（需求日常採集 Lv.10）',
          locations: '艾明馬夏「茶樹園」',
          tracking: '核心：「黃金樹枝」；未取得前可用好友 1,500 合作任務於茶樹園掛機刷出',
          tips: '一旦在茶樹園取得首根「黃金樹枝」並鎖定，往後茶葉與山米爾 Lv.30 雷擊樹皆可共用長掛。'
        }
      ]
    },
    {
      id: 'bug',
      label: '🦋 捕蟲／光群（Lv.1 ～ Lv.25・7 項）',
      items: [
        {
          id: 'bug_lv1',
          level: 'Lv.1',
          name: 'Lv.1 光群（蜉蝣・白花蝶・幽靈螢火蟲）',
          drops: '蜉蝣、白花蝶、幽靈螢火蟲、黃金蝴蝶、黃金金龜子（共同掉落：凝聚的風）',
          tool: '捕蟲網（零負重預備數十把＋修理）',
          locations: '各地 Lv.1 普通光群區域',
          tracking: '圖鑑直用「黃金蝴蝶」（Lv.42 馬努斯任務杜巴頓箱，切勿開箱）或白花蝶',
          tips: '幽靈螢火蟲為兌換杜巴頓西蒙 3 級布料台設計圖之關鍵材料。'
        },
        {
          id: 'bug_snow',
          level: 'Lv.1',
          name: 'Lv.1 雪原光群（蜉蝣・落葉蛾・黃金金龜子）',
          drops: '蜉蝣、落葉蛾、黃金金龜子（共同掉落：凝聚的風）',
          tool: '捕蟲網',
          locations: '雪原區域光群點',
          tracking: '「黃金金龜子」（Lv.11 庫漢箱直用）或「落葉蛾」',
          tips: '前期可穩定兼收落葉蛾與凝聚的風。'
        },
        {
          id: 'bug_calm',
          level: 'Lv.5',
          name: 'Lv.5 寧靜的光群（蜉蝣・黃金蝴蝶）',
          drops: '蜉蝣、白花蝶、滴答螢火蟲、黃金蝴蝶（共同掉落：凝聚的風）',
          tool: '捕蟲網',
          locations: '各地 Lv.5 寧靜的光群區域',
          tracking: '圖鑑直用「黃金蝴蝶」或「白花蝶／錢幣瓢蟲」',
          tips: '需求捕蟲 Lv.5，與普通光群、溫暖光群共用「黃金蝴蝶」。'
        },
        {
          id: 'bug_warm',
          level: 'Lv.10',
          name: 'Lv.10 溫暖的光群（夕陽蝴蝶・錢幣瓢蟲）',
          drops: '蜉蝣、夕陽蝴蝶、錢幣瓢蟲、滴答螢火蟲、黃金蝴蝶',
          tool: '捕蟲網',
          locations: 'Lv.10 溫暖的光群區域',
          tracking: '建議追蹤「錢幣瓢蟲」（圖鑑直查／暴擊秘藥 ×10＝60 隻），較不易偏移至其他光群',
          tips: '穩定產出夕陽蝴蝶、錢幣瓢蟲與滴答螢火蟲。'
        },
        {
          id: 'bug_cold',
          level: 'Lv.20',
          name: 'Lv.20 冰冷的光群（滴答螢火蟲・白霜金龜子・冬蛾）',
          drops: '滴答螢火蟲、白霜金龜子、錢幣瓢蟲、冬蛾、黃金金龜子',
          tool: '捕蟲網（冰霜峽谷留意主動怪，備妥自動喝水）',
          locations: '冰霜峽谷 Lv.20 冰冷的光群',
          tracking: '專鎖推薦：「白霜金龜子」（圖鑑直接可查）；另可用「黃金金龜子」或「錢幣瓢蟲」',
          tips: '使用白霜金龜子追蹤可避免角色跨區移動至低階光群。'
        },
        {
          id: 'bug_barren',
          level: 'Lv.20',
          name: 'Lv.20 荒蕪的昆蟲群（雲海曠野 5 區・落葉蛾・果蠅）',
          drops: '果蠅、落葉蛾、黃金金龜子',
          tool: '建議使用「普通白捕蟲網」（避開會觸發重抓提示的進階網）',
          locations: '雲海曠野「5 區右上角」Lv.20 荒蕪的昆蟲群（5 點迴圈）',
          tracking: '圖鑑「落葉蛾」（目標範圍最集中）／「黃金金龜子」／獨角仙',
          tips: '手動抓完 1 號點、抓 2 號點時開啟追蹤可形成 3→4→5→1 穩定迴圈；徒步不騎坐騎能配合點位重生節奏避免亂序。'
        },
        {
          id: 'bug_desolate',
          level: 'Lv.25',
          name: 'Lv.25 荒涼的昆蟲群（艾明馬夏／山米爾・黃昏蜻蜓）',
          drops: '黃昏蜻蜓、蝶蜻蜓、黃金蜻蜓',
          tool: '捕蟲網（野區留意血量與自動喝水）',
          locations: '山米爾平原／艾明馬夏周邊 Lv.25 荒涼的昆蟲群',
          tracking: '圖鑑直用「黃金蜻蜓」（Lv.18 艾明馬夏寶物材料箱，切勿開箱）',
          tips: '請區分名稱：雲海 5 區為「荒蕪（Lv.20）」，此處為「荒涼（Lv.25）」，兩者對應的黃金昆蟲不同。'
        }
      ]
    },
    {
      id: 'fish',
      label: '🎣 釣魚／漁場（Lv.1 ～ Lv.30・9 項）',
      items: [
        {
          id: 'fish_tir',
          level: 'Lv.1',
          name: 'Lv.1 小釣魚場（堤爾克那・銀鯽魚・布雷夫尼鯉魚）',
          drops: '布雷夫尼鯉魚、銀鯽魚、黃金鯉魚、真愛魚、小長嘴大頭魚、各式元素結晶',
          tool: '釣竿（零負重預備數十把）＋魚餌（1 小時約 40～80 個）',
          locations: '堤爾克那池塘（小釣魚場）',
          tracking: '水邊切換內建「悠閒釣魚」模式（100% 不失敗自動長掛）',
          tips: '新手起步釣點，可同步產出裝備分解零件、元素結晶與回聲海螺。'
        },
        {
          id: 'fish_dun_south',
          level: 'Lv.1',
          name: 'Lv.1 南側城牆釣魚場（杜巴頓・香魚・彩虹鱒魚・暗影幽靈魚）',
          drops: '香魚、彩虹鱒魚、暗影幽靈魚、黃金鯉魚、真愛魚、魔力藥草',
          tool: '釣竿＋魚餌',
          locations: '杜巴頓「南側城牆釣魚場」',
          tracking: '內建「悠閒釣魚」模式',
          tips: 'Lv.1 即可取得彩虹鱒魚、香魚與暗影幽靈魚，適合前期就近掛釣。'
        },
        {
          id: 'fish_dun_east',
          level: 'Lv.10',
          name: 'Lv.10 東側城牆釣魚場（杜巴頓・香魚・彩虹鱒魚・長嘴大頭魚）',
          drops: '香魚、彩虹鱒魚、黃金鯉魚、真愛魚、長嘴大頭魚、血紅藥草',
          tool: '釣竿＋魚餌',
          locations: '杜巴頓「東側城牆釣魚場」',
          tracking: '內建「悠閒釣魚」模式',
          tips: '需求釣魚 Lv.10，新增長嘴大頭魚掉落。'
        },
        {
          id: 'fish_emain_east',
          level: 'Lv.15',
          name: 'Lv.15 東側湖邊釣魚場（艾明馬夏・黃金鱒魚・金鱗魚）',
          drops: '黃金鱒魚、銀鯽魚、彩虹鱒魚、金鱗魚、黃金工具箱（小鋤頭）',
          tool: '釣竿＋魚餌',
          locations: '艾明馬夏「東側湖邊釣魚場」',
          tracking: '內建「悠閒釣魚」模式',
          tips: '需求釣魚 Lv.15，可產出黃金鱒魚、金鱗魚與稀有的黃金工具箱（小鋤頭）。'
        },
        {
          id: 'fish_sea',
          level: 'Lv.20',
          name: 'Lv.20 海濱釣魚場（庫漢・鯖魚・鮭魚・黃金鮭魚・貝類）',
          drops: '鯖魚、鮭魚、黃金鮭魚、燈籠鮟鱇、貝類、真愛魚',
          tool: '釣竿＋魚餌',
          locations: '庫漢「海濱釣魚場（東南海岸）」',
          tracking: '內建「悠閒釣魚」模式',
          tips: '需求釣魚 Lv.20，海魚料理（鯖魚、鮭魚）與燈籠鮟鱇主要來源。'
        },
        {
          id: 'fish_dun_old',
          level: 'Lv.25',
          name: 'Lv.25 舊釣魚場（杜巴頓・鯰魚・彩虹鱒魚・黃金鯰魚）',
          drops: '鯰魚、黃金鯰魚、彩虹鱒魚、暗影幽靈魚、大長嘴大頭魚',
          tool: '藍釣竿建議洗「悠閒釣魚等待 -30～-45 秒」＋魚餌（8 小時約備 350～650 個）',
          locations: '杜巴頓「舊釣魚場」',
          tracking: '內建「悠閒釣魚」模式長時間掛機',
          tips: '需求釣魚 Lv.25，穩定產出鯰魚、黃金鯰魚與彩虹鱒魚；務必裝配魚餌以減少雜物比例。'
        },
        {
          id: 'fish_bass',
          level: 'Lv.25',
          name: 'Lv.25 河口釣魚場（萊爾特丘陵・鱸魚・黃金鱸魚・香魚）',
          drops: '鱸魚、黃金鱸魚、香魚、彩虹鱒魚、真愛魚、鐵礦石',
          tool: '釣竿（2 藍＋1 綠可掛 7 小時以上）＋魚餌',
          locations: '萊爾特丘陵「河口釣魚場」',
          tracking: '內建「悠閒釣魚」模式',
          tips: '班克爾艾頓每週「鱸魚辣魚湯 ×1 換銀合金錠 ×10」所需鱸魚之主要釣點；若省時亦可用貓幣向貓商人購買鱸魚。'
        },
        {
          id: 'fish_emain_west',
          level: 'Lv.30',
          name: 'Lv.30 西側湖邊釣魚場（艾明馬夏・棕鱒魚・黃金鱒魚・金鱗魚）',
          drops: '棕鱒魚、黃金鱒魚、金鱗魚、銀鯽魚、黃金工具箱（鐮刀）',
          tool: '釣竿＋魚餌',
          locations: '艾明馬夏「西側湖邊釣魚場」',
          tracking: '內建「悠閒釣魚」模式',
          tips: '需求釣魚 Lv.30（現行最高等漁場），額外產出棕鱒魚與黃金工具箱（鐮刀）。'
        },
        {
          id: 'fish_unknown',
          level: 'Lv.1 特殊',
          name: '特殊｜未知的釣魚場（黑色坑洞・限時 15 分鐘高經驗）',
          drops: '奇異黑色魚（高釣魚經驗）、古老的爪化石、礦石／鐵礦石、黃金工具箱（鶴嘴鋤／鐮刀）',
          tool: '釣竿＋魚餌（坑洞內自動套用特殊釣竿）',
          locations: '野外／狩獵場隨機出現之黑色坑洞「未知的釣魚場」（雲海曠野／山米爾平原等）',
          tracking: '進入後務必先關閉「智慧羅盤」，手動釣滿 15 分鐘',
          tips: '單次可獲得 200+ 釣魚經驗，為提升釣魚生活等級最快途徑。'
        }
      ]
    },
    {
      id: 'hunt',
      label: '🥩 狩獵補充（非生活採集・1 項）',
      items: [
        {
          id: 'hunt_hide',
          level: '戰鬥掉落',
          name: '狩獵｜生皮／生肉（裝備與皮革製作基礎素材）',
          drops: '生皮、優質生皮、高級生皮、生肉',
          tool: '戰鬥武器＋銀幣（體力）',
          locations: '堤爾克那「狼之森林【一般】」狩獵場；城鎮雜貨商（瓦爾特、麥爾坎）每日限購生皮',
          tracking: '消耗銀幣於狼之森林【一般】刷至懲罰時間；中期建議每日至杜巴頓「奈麗絲（武器店）」以銅礦石 ×1 兌換高級生皮 ×1（每日 10 次）',
          tips: '生皮屬狩獵掉落而非生活採集，中後期需求量大，建議每日固定掃貨雜貨商與奈麗絲以物易物。'
        }
      ]
    }
  ];

  function initGatherLookup() {
    const catSel = document.getElementById('gatherCatSelect');
    const itemSel = document.getElementById('gatherItemSelect');
    const searchInp = document.getElementById('gatherQuickSearch');
    const searchHits = document.getElementById('gatherSearchHits');
    const resultEl = document.getElementById('gatherLookupResult');
    if (!catSel || !itemSel || !resultEl) return;

    function esc(s) {
      return String(s || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function colorizeTowns(htmlStr) {
      return htmlStr
        .replace(/山米爾臨時營地|山米爾平原|山米爾/g, m => '<span class="town-samil">' + m + '</span>')
        .replace(/堤爾克那|提爾克那/g, m => '<span class="town-tir">' + m + '</span>')
        .replace(/杜加德走廊/g, m => '<span class="town-dugald">' + m + '</span>')
        .replace(/杜巴頓/g, m => '<span class="town-dunbarton">' + m + '</span>')
        .replace(/班克爾/g, m => '<span class="town-bangor">' + m + '</span>')
        .replace(/萊爾特丘陵/g, m => '<span class="town-lairt">' + m + '</span>')
        .replace(/艾明馬夏/g, m => '<span class="town-emain">' + m + '</span>');
    }

    function fmtMultiline(s) {
      return colorizeTowns(esc(s)).replace(/\n/g, '<br>');
    }

    catSel.innerHTML = GATHER_CATEGORIES.map(c =>
      '<option value="' + esc(c.id) + '">' + esc(c.label) + '</option>'
    ).join('');

    function populateItems(catId, preferredItemId) {
      const cat = GATHER_CATEGORIES.find(c => c.id === catId) || GATHER_CATEGORIES[0];
      itemSel.innerHTML = cat.items.map(it =>
        '<option value="' + esc(it.id) + '">' + esc(it.name) + '</option>'
      ).join('');
      if (preferredItemId && cat.items.some(it => it.id === preferredItemId)) {
        itemSel.value = preferredItemId;
      }
      renderResult();
    }

    function renderResult() {
      const cat = GATHER_CATEGORIES.find(c => c.id === catSel.value) || GATHER_CATEGORIES[0];
      const item = cat.items.find(it => it.id === itemSel.value) || cat.items[0];
      if (!item) return;

      const lvlPill = item.level
        ? '<span class="ver-pill latest" style="font-size:0.73rem;">需求 ' + esc(item.level) + '</span>'
        : '';

      const dropsHtml = typeof window.MABI_ITEM_RICH === 'function'
        ? window.MABI_ITEM_RICH(item.drops, 'sm')
        : esc(item.drops);

      const dropsBar = item.drops
        ? '<div class="gl-res-box border-gold" style="margin-bottom:8px;">' +
            '<div class="gl-res-lbl">📦 可獲得物品（主要與副產物）</div>' +
            '<div class="gl-res-val">' + dropsHtml + '</div>' +
          '</div>'
        : '';

      resultEl.innerHTML =
        '<div class="gl-res-head">' +
          '<span class="gl-res-cat">' + esc(cat.label.split('（')[0]) + '</span>' +
          lvlPill +
          '<strong class="gl-res-name">' + esc(item.name) + '</strong>' +
        '</div>' +
        dropsBar +
        '<div class="gl-res-grid">' +
          '<div class="gl-res-box border-gold">' +
            '<div class="gl-res-lbl">🛠️ 所需工具／備品</div>' +
            '<div class="gl-res-val">' + fmtMultiline(item.tool) + '</div>' +
          '</div>' +
          '<div class="gl-res-box border-cyan">' +
            '<div class="gl-res-lbl">📍 推薦採集地點</div>' +
            '<div class="gl-res-val">' + fmtMultiline(item.locations) + '</div>' +
          '</div>' +
          '<div class="gl-res-box border-emerald">' +
            '<div class="gl-res-lbl">🔁 自動採集追蹤方式</div>' +
            '<div class="gl-res-val">' + fmtMultiline(item.tracking) + '</div>' +
          '</div>' +
          '<div class="gl-res-box border-purple">' +
            '<div class="gl-res-lbl">💡 注意事項與進階技巧</div>' +
            '<div class="gl-res-val">' + fmtMultiline(item.tips) + '</div>' +
          '</div>' +
        '</div>';
    }

    catSel.addEventListener('change', () => populateItems(catSel.value));
    itemSel.addEventListener('change', renderResult);

    if (searchInp && searchHits) {
      searchInp.addEventListener('input', () => {
        const kw = searchInp.value.trim().toLowerCase();
        if (!kw) {
          searchHits.innerHTML = '';
          searchHits.style.display = 'none';
          return;
        }
        const hits = [];
        GATHER_CATEGORIES.forEach(cat => {
          cat.items.forEach(it => {
            const blob = (cat.label + ' ' + (it.level || '') + ' ' + it.name + ' ' + (it.drops || '') + ' ' + it.locations + ' ' + it.tracking + ' ' + it.tips).toLowerCase();
            if (blob.includes(kw)) hits.push({ catId: cat.id, item: it });
          });
        });
        if (!hits.length) {
          searchHits.style.display = 'block';
          searchHits.innerHTML = '<span style="font-size:0.78rem;color:var(--text-muted);">找不到符合「' + esc(searchInp.value) + '」的採集項目，請嘗試其他關鍵字（如：躲躲花、增幅蘑菇、幽暮樹、隕鐵、南瓜、烏雲羊、Lv.20）。</span>';
          return;
        }
        searchHits.style.display = 'flex';
        searchHits.innerHTML = hits.slice(0, 10).map(h =>
          '<button type="button" class="alt-quick-btn" data-gl-cat="' + esc(h.catId) + '" data-gl-item="' + esc(h.item.id) + '">' + esc(h.item.name) + '</button>'
        ).join('');
        searchHits.querySelectorAll('[data-gl-item]').forEach(btn => {
          btn.addEventListener('click', () => {
            catSel.value = btn.getAttribute('data-gl-cat');
            populateItems(catSel.value, btn.getAttribute('data-gl-item'));
            searchHits.style.display = 'none';
            searchInp.value = '';
          });
        });
      });
    }

    populateItems(GATHER_CATEGORIES[0].id);
  }

  window.MABI_GATHER_CATEGORIES = GATHER_CATEGORIES;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGatherLookup);
  } else {
    initGatherLookup();
  }
})();
