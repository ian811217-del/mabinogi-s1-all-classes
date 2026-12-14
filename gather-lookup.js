// Interactive 2-Level Cascading Gathering Material Lookup (Category -> Specific Material)
// Synthesized from Bahamut snA=600 (耶比TM, 85F + 216 comments), snA=3797, sn=13796, and player tests.
(function () {
  const GATHER_CATEGORIES = [
    {
      id: 'wood',
      label: '🪵 伐木／木材類（原木・硬軟木・雷擊木）',
      items: [
        {
          id: 'wood_normal',
          name: '普通原木',
          tool: '伐木斧（沒重量直接買 30～50 把備著，壞了用修的更省）',
          locations: '杜巴頓周邊、堤爾克那周邊一般樹林',
          tracking: '🩷 圖鑑直用「黃金金龜子」（Lv.11 庫漢寶物材料箱，免先打到）',
          tips: '先走到目標樹林再開追蹤，角色才不會跑回新手點。拿到黃金材料後長掛可直接用雜貨店白斧頭省維修費。'
        },
        {
          id: 'wood_high',
          name: '高級原木（樹液大宗）',
          tool: '伐木斧（刷黃金期用綠／藍斧；長掛用多把白斧＋修理）',
          locations: '杜加德走廊「東側伐木場」（成材樹／闊葉樹）',
          tracking: '純砍成材樹：追蹤「獨角仙（圖鑑）」、「幼蟲」或「堅硬原木」；連兩種樹一起砍多拿樹液：追蹤「黃金金龜子」；過渡可用 4 級 MY HOME「溫馨書架(B) ×10」＝450 個',
          tips: '⚠️ 社群實測修正：杜加德走廊只產「高級原木」，不產「高級原木+」；且切勿用「柔軟原木」追蹤，否則會跳過成材樹去砍尖葉樹！'
        },
        {
          id: 'wood_high_plus',
          name: '高級原木+（甲冑樹）',
          tool: '伐木斧（建議綠／藍斧配採集數量詞條）',
          locations: '庫漢周邊（甲冑樹・針葉樹區）',
          tracking: '4 級 MY HOME「優雅衣櫃(A)裝飾箱 ×10」（一次掛 450 個！）／「柔軟原木」／「強擊強化秘藥 ×10」（100 隻獨角仙，可過濾尖葉樹只砍甲冑與粗壯樹）',
          tips: '高級原木+ 僅能砍庫漢的甲冑樹！其中粗壯樹掉的木頭較多；使用製作台 ×10 追蹤前，記得先把身上已有的高木+ 存進倉庫免得扣額度。'
        },
        {
          id: 'wood_hard',
          name: '堅硬原木（硬木）',
          tool: '伐木斧（或搭配分身 NPC 保底換取）',
          locations: '① 杜巴頓下方「紅圈成材樹區」（實測 5 小時約 140+ 個）\n② 山米爾平原「臨時營地兩側」（全為成材樹不亂跑）',
          tracking: '直接追蹤背包內的「堅硬原木」',
          tips: '🔥 巴哈 82 樓保底密技：找山米爾平原臨時營地常駐 NPC「伊萊恩（棉花糖帥哥）」，可用 100 個最高級原木+(雷擊木) 換 3 個堅硬或柔軟原木，且「每日每角色分開計算」，多開分身每天穩換超爽！'
        },
        {
          id: 'wood_soft',
          name: '柔軟原木（軟木）',
          tool: '伐木斧（或搭配分身 NPC 保底換取）',
          locations: '庫漢周邊、杜加德走廊針葉／尖葉樹區',
          tracking: '直接追蹤「柔軟原木」',
          tips: '雷擊木推測不會掉堅硬／柔軟原木；最穩定的來源一樣是讓本尊＋分身每天找山米爾臨時營地 NPC「伊萊恩」，以 100 雷擊木換 3 個柔軟原木！'
        },
        {
          id: 'wood_thunder_tea',
          name: '雷擊木（最高級原木+）＆茶葉',
          tool: '伐木斧（山米爾野區務必設定自動喝高級恢復藥水防怪！）',
          locations: '艾明馬夏「茶樹園」（採茶）／山米爾平原 6～7 區「雷擊樹（Lv.30）」',
          tracking: '核心目標：「黃金樹枝」\n尚未拿到黃金樹枝前：① 用好友 1,500 合作任務掛「茶樹園」洗出；② 藥品加工台 Lv.5「幻影粉末」追蹤「遭雷擊的樹枝」掛出',
          tips: '茶樹與雷擊樹屬於特殊樹木，無法用黃金金龜子取代；一旦刷出第 1 根「黃金樹枝」立刻上鎖，之後茶葉跟雷擊木都能無限掛！'
        }
      ]
    },
    {
      id: 'mine',
      label: '🪨 採礦／礦石類（鐵・煤・銅・白銅・銀・隕鐵）',
      items: [
        {
          id: 'mine_iron',
          name: '鐵礦石／一般礦石／石塊',
          tool: '鎬頭（沒重量各買 30～50 把備著，壞了回鐵匠修更便宜）',
          locations: '① 狼之森林 2 區「東邊礦區」（實測 鐵4 : 礦2 : 石1 效率極佳）\n② 萊爾特丘陵（萊茵阿爾特荒地・離杜巴頓工作台＆月之門超近，且聊天室無廣告洗頻！）',
          tracking: '核心：「黃金碎屑」；過渡：製作台「熟練營火套組 ×10」（100 石塊）、4 級 MY HOME「材料傳送裝器 ×10」（500 鐵礦）或「出色壁爐(B) ×10」（400 石塊）',
          tips: '女神庭園礦種太雜不推薦；日常也別忘了每日必做找堤爾克那「佛格斯」用分解裝備零件 ×20 直接換滿鐵礦石 ×10 與煤炭 ×30 省挖礦時間！'
        },
        {
          id: 'mine_coal',
          name: '煤炭（純煤礦脈）',
          tool: '鎬頭',
          locations: '① 女神庭園 3 區「東南入口」（一圈純煤）\n② 狼之森林「嚎叫原野下方礦脈」（純煤）\n③ 萊爾特丘陵「中間最上方礦脈」（純煤）',
          tracking: '「黃金碎屑」或先走到純煤點再開「熟練營火套組 ×10」（100 石塊）',
          tips: '務必先人走到純煤礦脈旁邊再啟動追蹤，否則系統可能會把你導去混雜低等礦點。'
        },
        {
          id: 'mine_copper',
          name: '銅礦石',
          tool: '鎬頭',
          locations: '雲海曠野 3 區「右側礦脈」（靠近營區）',
          tracking: '「黃金碎屑」、4 級 MY HOME「傳送信標裝飾箱 ×10」（一次掛 500 銅礦！）',
          tips: '⚠️ S1 改版除錯提醒（留言 B213-215）：雲海曠野在「非常困難」難度下 3 區銅礦自動引導疑似有 Bug 會卡住，直接切換成「一般」或「困難」難度即可正常自動掛礦！'
        },
        {
          id: 'mine_nickel_silver',
          name: '白銅礦石／銀礦石／蘊含魔力的石頭',
          tool: '鎬頭（冰霜峽谷有主動怪，必設自動喝水！）',
          locations: '白銅礦：冰霜峽谷礦脈\n純銀礦：雲海曠野 5 區「右下角礦脈」',
          tracking: '🔥 神級專用追蹤：「蘊含魔力的石頭」（×50 個）！亦可用「黃金碎屑」或 4 級 MY HOME「精巧音樂盒 ×10」（500 白銅）',
          tips: '巴哈實測「蘊含魔力的石頭」只會對應白銅礦與銀礦（挖鐵／煤／銅會跑走），因此極適合拿來在冰霜峽谷純挖白銅＋石塊＋魔力石，完全不會亂跑去挖雜礦！'
        },
        {
          id: 'mine_meteor',
          name: '隕鐵礦石',
          tool: '鎬頭（備妥自動喝水）',
          locations: '山米爾平原「6 區與 7 區中間」隕石坑',
          tracking: '坑右側用「黃金碎屑」；坑左側用「蘊含魔力的礦」',
          tips: '實測在坑左側開黃金碎屑會把角色導去坑右側並混一半白銅礦；想專挖左側隕鐵請改追「蘊含魔力的礦」（較快挖滿需留意補充）。'
        }
      ]
    },
    {
      id: 'herb',
      label: '🌿 藥草／蘑菇類（生命草・紅藥草・淨淨菇）',
      items: [
        {
          id: 'herb_life',
          name: '生命藥草（一般藥草）',
          tool: '徒手／藥草採集工具（備多把綠藍或白工具）',
          locations: '① 堤爾克那「南邊傳點」（純生命藥草不混雜）\n② 萊爾特丘陵（無廣告洗頻、離杜巴頓近）',
          tracking: '核心：「黃金四葉草」；未入手前用製作台「暴擊秘藥 ×10」（100 個四葉草）先掛兼刷',
          tips: '杜巴頓兩區會混血紅／魔力藥草，想純採一般生命藥草直接去提村南邊傳點最乾淨！'
        },
        {
          id: 'herb_red',
          name: '紅藥草（血紅藥草）',
          tool: '藥草採集工具',
          locations: '堤爾克那「灰色谷地左側」藥草區',
          tracking: '「黃金四葉草」',
          tips: '巴哈 60／74 樓實測確認為純紅藥草點；記得先走到灰色谷地左側點位旁邊再點黃金四葉草追蹤。'
        },
        {
          id: 'herb_mushroom',
          name: '蘑菇（淨淨菇・壯壯菇・新芽蘑菇）',
          tool: '藥草採集工具（冰霜峽谷務必開啟自動喝高級水！）',
          locations: '冰霜峽谷「8 區右上」蘑菇群（僅 1 隻主動小王，右邊另一區主動怪太多不推薦）；新手前期可去 Lv.1～10 蘑菇叢',
          tracking: '核心：「黃金苔蘚」（僅菌菇類掉落）；過渡：班克爾「閃閃發亮的苔蘚」（可放公倉！）、圖鑑粉色框「新芽蘑菇孢子」、或製作台「最高級回復藥水 ×10」（60 淨淨菇）',
          tips: '⚠️ 重要觀念：「黃金四葉草」只採藥草、不會採蘑菇！另外冰霜 8 區淨淨菇與壯壯菇約 1:1 混出，目前無長掛純淨淨菇點，多餘壯壯菇可直接賣掉或加工。'
        }
      ]
    },
    {
      id: 'farm',
      label: '🌾 農作收割／鋤地類（小麥・玉米・黃豆・馬鈴薯・貝殼）',
      items: [
        {
          id: 'farm_crop',
          name: '小麥／玉米／黃豆（收割）',
          tool: '鐮刀（沒重量直接買幾十把常備，壞了用修最便宜）',
          locations: '堤爾克那學校南邊農田（小麥田、玉米田）＆各地對應農田',
          tracking: '核心：「黃金莖稈（梗莖）」；未入手前用 2 級食物製作台「起司玉米 ×10」（100 玉米）或「好友 1,500 合作任務」',
          tips: '💡 39 樓神級防亂跑密技：用好友 1,500 合作在農田割小麥容易亂跑去砍旁邊的樹，只要「把斧頭移出背包」角色就會乖乖只割農作！另「黃豆」生活圖示同收割，也能共用黃金莖稈。'
        },
        {
          id: 'farm_hoe',
          name: '馬鈴薯／土／蔬菜／海邊貝殼（鋤地）',
          tool: '鋤頭（沒重量直接多買幾十把常備）',
          locations: '農田鋤地點（馬鈴薯／蔬菜）、海邊沙灘（貝殼）',
          tracking: '核心：「黃金碎屑」（採礦＆鋤地＆貝殼全共用！）；過渡：熟練營火套組 ×10（100 石塊）、「厚實的馬鈴薯 ×10」（240 綠馬鈴薯，出貨極低超耐掛！）或 4 級家具「出色壁爐 ×10」（400 石塊）',
          tips: '只要看素材獲得方法的生活圖示，貝殼圖示與鋤地相同，拿到一顆「黃金碎屑」就能採礦＋鋤地＋挖貝殼全包！'
        }
      ]
    },
    {
      id: 'daily',
      label: '🧺 日常採集／羊毛類（雞蛋・蜘蛛網・牛奶・蘋果・水・羊毛）',
      items: [
        {
          id: 'daily_egg',
          name: '雞蛋（鳥巢・日常採集）',
          tool: '徒手免工具！（注意：日常徒手採集上限為 Lv.20）',
          locations: '🔥 唯一首推：杜巴頓「東邊巢穴」（實測掛 1.5 小時以上完全不被公雞踢飛！）',
          tracking: '🩷 圖鑑免農直用：「黃金雞蛋」（Lv.3 堤爾克那寶物材料箱／Lv.42 馬努斯任務杜巴頓箱，別開箱！）',
          tips: '避雷提醒：堤爾克那教會旁鳥巢約每 4～5 分鐘就會被公雞踢飛中斷掛機，想穩掛請直接改去杜巴頓東邊巢穴！'
        },
        {
          id: 'daily_web',
          name: '蜘蛛網（日常採集）',
          tool: '徒手免工具！（零耗材最穩掛點）',
          locations: '堤爾克那墓地周邊等蜘蛛網區',
          tracking: '🩷 圖鑑免農直用：「黃金蜘蛛網」（Lv.3 堤爾克那寶物材料箱）；另可搭白花蝶／蜉蝣',
          tips: '免工具也不怕被公雞撞，完全零成本，最適合掛日常採集等級（上限 Lv.20）兼囤絲線布料。'
        },
        {
          id: 'daily_milk',
          name: '牛奶（乳牛・每日換聖水必備！）',
          tool: '空瓶（務必買滿大量空瓶放包包）',
          locations: '堤爾克那牧場乳牛區（食物加工台附近，順路解每日牛奶換聖水！）',
          tracking: '核心：「黃金牛奶」；🔥 最推刷法：趁「採集活動」點進行不打斷無限擠！平時過渡用料理「馬鈴薯湯 ×10」（50 瓶）或「牛奶燉豬肉 ×10」（40 瓶）',
          tips: '💡 省瓶子循環招（B92）：用「牛奶燉豬肉 ×10」擠完 40 瓶若沒出金牛奶，把牛奶分解會退還空瓶，可原地循環直到噴出黃金牛奶；多的牛奶也能做起司／鮮奶油。'
        },
        {
          id: 'daily_apple',
          name: '蘋果（蘋果樹・日常採集）',
          tool: '徒手免工具',
          locations: '堤爾克那／各村莊蘋果樹群',
          tracking: '核心：「黃金蘋果」（圖鑑箱沒有）；過渡：料理「蘋果鮮奶油蛋糕」（單次 120 顆！）、「蘋果舒芙蕾 ×10」（40 顆）或好友 1,500 合作',
          tips: '圖鑑寶物箱內沒有黃金蘋果，新手先用蘋果鮮奶油蛋糕一次掛 120 顆兼洗出黃金蘋果最快。'
        },
        {
          id: 'daily_water',
          name: '裝水（裝滿水的瓶子）',
          tool: '空瓶（備足大量空瓶）',
          locations: '堤爾克那溪邊（地圖「水」字樣處）或各村莊水井旁',
          tracking: '「黃金四葉草」或「好友 1,500 合作任務」（固定點掛裝水極穩！）',
          tips: '親友實測用黃金四葉草站在提村溪邊「水」字處可穩定長掛裝水；在水井掛記得點選水井選項。'
        },
        {
          id: 'daily_wool',
          name: '羊毛／厚實羊毛（剪羊毛）',
          tool: '羊毛剪（沒重量直接買幾十把備著，壞了用修最便宜）',
          locations: '艾明馬夏「雲絮羊群」、堤爾克那／草地牧場羊群',
          tracking: '🩷 圖鑑免農直用：「黃金羊毛」（Lv.3 堤爾克那寶物材料箱）或追蹤「厚實羊毛」',
          tips: '剪羊毛安全無怪又升生活超快，非常適合吃飯或短暫離開時放著自動掛網囤紡織布料。'
        }
      ]
    },
    {
      id: 'bug',
      label: '🦋 昆蟲／光群採集類（依光群等級精準鎖定！）',
      items: [
        {
          id: 'bug_lv1_lv5',
          name: 'Lv.1 光群 ／ Lv.5 寧靜的光群',
          tool: '捕蟲網（沒重量多備幾十把，壞了用修最省）',
          locations: '各地 Lv.1 光群、Lv.5 寧靜的光群區域',
          tracking: '🩷 「黃金蝴蝶」（Lv.42 馬努斯任務「杜巴頓寶物材料箱」切勿開箱！）、白花蝶、錢幣瓢蟲',
          tips: '黃金蝴蝶對應普通光群、寧靜光群與溫暖光群；產出滴答螢火蟲、幽靈螢火蟲、白花蝶、蜉蝣等。'
        },
        {
          id: 'bug_warm',
          name: 'Lv.10 溫暖的光群（夕陽蝴蝶等）',
          tool: '捕蟲網',
          locations: 'Lv.10 溫暖的光群區域',
          tracking: '🔥 強烈推薦追蹤「錢幣瓢蟲」（圖鑑直查／暴擊秘藥 ×10＝60 隻），比用黃金蝴蝶／金龜子更不會亂跑去別的點！',
          tips: '可穩定產出夕陽蝴蝶、白花蝶、滴答螢火蟲、蜉蝣與錢幣瓢蟲。'
        },
        {
          id: 'bug_cold',
          name: 'Lv.20 冰冷的光群（冬蛾等）',
          tool: '捕蟲網（冰霜峽谷留意主動怪，備妥自動喝水）',
          locations: '冰霜峽谷 Lv.20 冰冷的光群',
          tracking: '🩷 專鎖冰冷不亂跑：「白霜金龜子」（圖鑑直接有！）；或圖鑑 Lv.11「黃金金龜子」、錢幣瓢蟲',
          tips: '若同時想刷雪原光群／一般昆蟲群，也共用黃金金龜子與獨角仙。'
        },
        {
          id: 'bug_barren',
          name: 'Lv.20 荒蕪的昆蟲群（雲海曠野 5 區）',
          tool: '⚠️ 建議用「普通白捕蟲網」（避開帶重抓詞條的進階網！）',
          locations: '雲海曠野「5 區右上角」Lv.20 荒蕪的昆蟲群（5 點迴圈）',
          tracking: '🩷 圖鑑「落葉蛾」（掉落範圍最小最集中！）／「黃金金龜子」／獨角仙',
          tips: '🔥 60 樓＆防跑區迴圈秘技：先手動抓 1 號點，抓 2 號時開追蹤確認順走 3→4→5→1 迴圈；千萬別裝會跳「要不要再試一次」詞條的進階捕蟲網，且「下坐騎用跑的」拉長移動時間更穩不亂序！'
        },
        {
          id: 'bug_desolate',
          name: 'Lv.25 荒涼的昆蟲群（S1 艾明馬夏區）',
          tool: '捕蟲網（野區留意血量喝水）',
          locations: 'Lv.25 荒涼的昆蟲群（山米爾平原／艾明馬夏周邊）',
          tracking: '🩷 圖鑑免農直用：「黃金蜻蜓」（冒險日誌 → 圖鑑支援品 → Lv.18 艾明馬夏寶物材料箱，別開箱！）',
          tips: '⚠️ 別搞混字！雲海 5 區是「荒蕪（Lv.20）」，這裡是「荒涼（Lv.25）」，兩者對應的黃金昆蟲不同！'
        }
      ]
    },
    {
      id: 'fish',
      label: '🎣 釣魚／水產類（彩虹鱒魚・黃金鱒魚・悠閒掛釣）',
      items: [
        {
          id: 'fish_afk',
          name: '全魚種／彩虹鱒魚／黃金鱒魚（睡覺掛釣）',
          tool: '釣竿（沒重量多備幾十把，壞了用修；2 把藍竿＋1 把綠竿可穩掛 7 小時+！）＋魚餌（1 小時約 40～80 個，見下方換算表）',
          locations: '杜巴頓南／東側水邊；黃金鱒魚推薦「艾明馬夏東側／西側湖邊釣魚場」或各釣魚洞',
          tracking: '免用黃金道具！直接到水邊切換內建「悠閒釣魚」模式即可 100% 不失敗自動長掛',
          tips: '藍釣竿必洗「悠閒釣魚等待時間減少（-30～-45 秒）」效率直接翻倍；不裝魚餌也能釣但幾乎只出垃圾，想拿好魚務必備足魚餌（一般竿 8 小時約需 350 個）。'
        }
      ]
    },
    {
      id: 'hunt',
      label: '🥩 狩獵補充（生皮・生肉・非生活採集）',
      items: [
        {
          id: 'hunt_hide',
          name: '生皮／生肉（裝備製作剛需）',
          tool: '戰鬥武器＋銀幣（體力）',
          locations: '堤爾克那「狼之森林【一般】」狩獵場；平時路過雜貨商（如瓦爾特、麥爾坎）同步掃光限購生皮',
          tracking: '花銀幣進狼之森林【一般】刷到懲罰時間再出來（解支線可先不交任務刷滿）',
          tips: '生皮屬於狩獵掉落而非生活採集，中後期做高級皮革極缺，記得每天掃雜貨商限購＋有空掛狼森！'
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

    function fmtMultiline(s) {
      return esc(s).replace(/\n/g, '<br>');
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

      resultEl.innerHTML =
        '<div class="gl-res-head">' +
          '<span class="gl-res-cat">' + esc(cat.label.split('（')[0]) + '</span>' +
          '<strong class="gl-res-name">' + esc(item.name) + '</strong>' +
        '</div>' +
        '<div class="gl-res-grid">' +
          '<div class="gl-res-box border-gold">' +
            '<div class="gl-res-lbl">🛠️ 所需工具／備品</div>' +
            '<div class="gl-res-val">' + fmtMultiline(item.tool) + '</div>' +
          '</div>' +
          '<div class="gl-res-box border-cyan">' +
            '<div class="gl-res-lbl">📍 網友推薦採集地點＆目標物</div>' +
            '<div class="gl-res-val">' + fmtMultiline(item.locations) + '</div>' +
          '</div>' +
          '<div class="gl-res-box border-emerald">' +
            '<div class="gl-res-lbl">🔁 掛機追蹤方式（黃金／圖鑑／卡次數）</div>' +
            '<div class="gl-res-val">' + fmtMultiline(item.tracking) + '</div>' +
          '</div>' +
          '<div class="gl-res-box border-purple">' +
            '<div class="gl-res-lbl">💡 巴哈實測避坑＆進階秘技</div>' +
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
            const blob = (cat.label + ' ' + it.name + ' ' + it.locations + ' ' + it.tracking + ' ' + it.tips).toLowerCase();
            if (blob.includes(kw)) hits.push({ catId: cat.id, item: it });
          });
        });
        if (!hits.length) {
          searchHits.style.display = 'block';
          searchHits.innerHTML = '<span style="font-size:0.78rem;color:var(--text-muted);">找不到符合「' + esc(searchInp.value) + '」的材料，請試其他關鍵字（如：白銅、硬木、荒蕪、牛奶、雞蛋）。</span>';
          return;
        }
        searchHits.style.display = 'flex';
        searchHits.innerHTML = hits.slice(0, 8).map(h =>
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
