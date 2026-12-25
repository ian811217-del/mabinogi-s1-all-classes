// Mabinogi Mobile S1 Complete Rune Library (8★ Mythic/Legendary + 7★ Epic + 6★ Legendary/Unique/Elite) & 20-Class 8★/6★ Presets
// Official Taiwan translations & 7★ Epic dataset synced from starmoon.game-db.tw
window.MABI_RUNE_FILTER_GROUPS = [
  {
    "group": "輸出",
    "tags": [
      "攻擊力",
      "增傷",
      "暴擊率",
      "暴擊傷害",
      "持續傷害"
    ]
  },
  {
    "group": "攻擊類型",
    "tags": [
      "連擊",
      "強擊",
      "追加打擊",
      "無防備"
    ]
  },
  {
    "group": "速度・冷卻",
    "tags": [
      "攻擊速度",
      "技能速度",
      "冷卻"
    ]
  },
  {
    "group": "特殊・生存",
    "tags": [
      "絕招",
      "覺醒",
      "恢復輔助",
      "生存"
    ]
  }
];

window.MABI_RUNES = [{"id":"r_8_s1_accessory_1","name":"月影獵狐","orig":"月影獵狐的刻印","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"騎士","jobId":"knight","skillSlot":"騎士主動技能：3","hasDefect":false,"tags":["攻擊力","增傷"],"effect":"【衝鋒】 命中時5秒內攻擊力 +7%，下一次技能傷害 +12%。超越：每階段最終傷害 +1.5%","fullText":"對騎士的衝鋒技能進行變化。\n衝鋒命中時，在5秒內攻擊力提升7%，並在目標身後留下月光足跡，下一次技能傷害量增加12%。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{"攻擊力":7},"fl":{},"nc":["下一次技能傷害 +12%"]},{"id":"r_6_s0_accessory_2","name":"殷紅迷霧之環","orig":"殷紅迷霧之環","slot":"accessory","star":6,"rarity":"獨特","season":"S0","job":null,"jobId":null,"skillSlot":"獨特裝備","hasDefect":false,"tags":["攻擊力","冷卻","恢復輔助"],"effect":"護盾期間攻擊力 +15%。命中時製造可吸收 15% 體力傷害的護盾（冷卻60秒）","fullText":"護盾類效果持續期間內攻擊力增加15%。\n攻擊命中時，製造可吸收 15% 體力傷害的護盾。(冷卻時間:60秒)","st":{},"mx":{"攻擊力":15},"fl":{},"nc":["產生護盾"]},{"id":"r_6_s0_accessory_3","name":"墮落生命之環","orig":"墮落生命之環","slot":"accessory","star":6,"rarity":"獨特","season":"S0","job":null,"jobId":null,"skillSlot":"獨特裝備","hasDefect":false,"tags":["攻擊力","恢復輔助"],"effect":"使用恢復藥水時，20秒內攻擊力 +20%","fullText":"使用恢復藥水時，20秒期間內攻擊力增加20%。","st":{},"mx":{"攻擊力":20},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_4","name":"扭曲的生命之環","orig":"扭曲的生命之環","slot":"accessory","star":6,"rarity":"獨特","season":"S0","job":null,"jobId":null,"skillSlot":"獨特裝備","hasDefect":false,"tags":["攻擊力","恢復輔助"],"effect":"使用恢復藥水時，20秒內攻擊力 +25%","fullText":"使用恢復藥水時，20秒期間內攻擊力增加25%。","st":{},"mx":{"攻擊力":25},"fl":{},"nc":[]},{"id":"r_8_s1_weapon_5","name":"劍舞+","orig":"劍舞的刻印+","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","暴擊率"],"effect":"累積：每次命中時，10秒內攻擊力 +2%，暴擊率 +1%。最多10層（各層獨立計時）","fullText":"累積:每次攻擊命中時，在10秒內攻擊力增加2%，暴擊率增加1%。該效果最多可疊加10次，持續時間各層獨立計算。","st":{},"mx":{"攻擊力":20,"暴擊率":10},"fl":{},"nc":[]},{"id":"r_8_s1_weapon_6","name":"古代魔法師","orig":"遠古魔法師刻印","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":true,"tags":["增傷","冷卻","恢復輔助"],"effect":"冷卻恢復 +29%。缺陷：傷害 −10%","fullText":"冷卻時間恢復速度增加29%。\n缺陷:對敵人造成的傷害減少10%。","st":{"冷卻恢復速度":29},"mx":{},"fl":{"對敵傷害":-10},"nc":[]},{"id":"r_8_s1_weapon_7","name":"執行者","orig":"執行者的刻印","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","持續傷害","冷卻","恢復輔助"],"effect":"治癒量 +20%，傷害 +10%。命中時，造成5330的審判。（冷卻10秒）","fullText":"治癒量增加20%，對敵人造成的傷害增加10%。\n攻擊命中時，造成5330的持續傷害：審判。（冷卻時間:10秒）","st":{"對敵傷害":10,"治癒量":20},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_weapon_8","name":"夜晚+","orig":"夜之刻印+","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","持續傷害","冷卻"],"effect":"攻擊力 +20%。命中時，造成3560的恐懼。（冷卻10秒）","fullText":"攻擊力增加20%。\n攻擊命中時，造成3560的持續傷害：恐懼。（冷卻時間:10秒）","st":{"攻擊力":20},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_weapon_9","name":"天體排列","orig":"天體排列的刻印","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"累積：戰鬥中獲得天體排列效果，每10秒攻擊力和傷害 +3%。最多6層。疊滿時，每次攻擊追加20%傷害，20秒後清空。開戰即有2層","fullText":"累積:戰鬥時，獲得天體排列效果，每10秒攻擊力和對敵人造成的傷害增加3%。此效果最多可疊加6次。\n達到最大疊加時，每次攻擊時額外產生造成前一擊20%傷害的追加攻擊，並在20秒後失去所有疊加。\n戰鬥開始時，立即獲得2層疊加。","st":{},"mx":{},"fl":{},"nc":["攻擊力與增傷隨時間疊加，最多 18%"]},{"id":"r_8_s1_weapon_10","name":"恐怖","orig":"恐怖的刻印","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","暴擊傷害","持續傷害","冷卻"],"effect":"暴擊傷害 +18%。命中時，造成3560的絕望。（冷卻10秒）","fullText":"暴擊傷害增加18%。\n攻擊命中時，造成3560的持續傷害：絕望。（冷卻時間:10秒）","st":{"暴擊傷害":18},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_weapon_11","name":"暴君","orig":"暴君的刻印","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":true,"tags":["增傷","暴擊傷害"],"effect":"戰鬥中，每秒暴擊傷害 +3.5%。最多10層。缺陷：暴擊命中時，失去1層。開戰即有10層","fullText":"戰鬥中，每秒暴擊傷害增加3.5%。此效果最多可疊加10次。\n缺陷:暴擊命中時，失去1層效果疊加。\n戰鬥開始時，立即獲得10層疊加。","st":{},"mx":{"暴擊傷害":35},"fl":{},"nc":[]},{"id":"r_8_s1_weapon_12","name":"最後慈悲","orig":"最後慈悲的刻印","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"攻擊力 +20%。攻擊剩餘體力在50%以下的敵人時，10秒內攻擊力額外 +20%","fullText":"攻擊力增加20%。\n攻擊剩餘體力在50%以下的敵人時，在10秒期間內攻擊力額外增加20%。","st":{"攻擊力":20},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_weapon_13","name":"毒蛇+","orig":"毒蛇刻印+","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","持續傷害","連擊","冷卻"],"effect":"連擊傷害 +20%。命中時，造成3560的中毒。（冷卻10秒）","fullText":"連擊傷害增加20%。\n攻擊命中時，造成3560的持續傷害：中毒。（冷卻時間:10秒）","st":{"連擊傷害":20},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_weapon_14","name":"結晶","orig":"決定刻印","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","追加打擊","冷卻"],"effect":"追加打擊 +18%。命中時，造成3560的冰凍。（冷卻10秒）","fullText":"追加打擊機率增加18%。\n攻擊命中時，造成3560的持續傷害：冰凍。（冷卻時間:10秒）","st":{"技能追加打擊":18,"普攻追加打擊":18},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_weapon_15","name":"波動之刃","orig":"波濤之日的刻印","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊速度"],"effect":"使用技能時，下次普攻命中時造成額外1520的傷害，並且下一次攻擊的攻速 +10%","fullText":"使用技能時，下次基本攻擊命中時對目標造成額外1520的傷害，並且下一次攻擊的攻擊速度增加10%。","st":{},"mx":{"攻擊速度":10},"fl":{},"nc":[]},{"id":"r_8_s1_weapon_16","name":"烈焰","orig":"火焰刻印","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["暴擊率","持續傷害","冷卻"],"effect":"暴擊率 +18%。命中時，造成3560的灼燒。（冷卻10秒）","fullText":"暴擊率增加18%。\n攻擊命中時，造成3560的持續傷害：灼傷。（冷卻時間:10秒）","st":{"暴擊率":18},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_weapon_17","name":"無數軌跡","orig":"無數軌跡的刻印","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","追加打擊","攻擊速度"],"effect":"攻擊力 +17%，攻速 +30%，普攻追加打擊 +30%","fullText":"攻擊力增加17%，攻擊速度增加30%，基本攻擊追加打擊機率增加30%。","st":{"攻擊力":17,"攻擊速度":30,"普攻追加打擊":30},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_weapon_18","name":"無盡循環","orig":"無盡循環刻印","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["恢復輔助"],"effect":"累積：在恢復我方20次後，下次命中時在目標位置展開魔法陣，每0.5秒對9m範圍內的敵人造成210的黑暗傷害，4.5秒。累積：在攻擊敵人20次後，下次恢復我方時在目標位置展開魔法陣，每0.5秒恢復9m範圍內我方0.01體力，4.5秒。累積效果每0.5秒只能獲得一次","fullText":"累積:在恢復我方20次後，下次攻擊命中時在目標位置展開魔法陣，每0.5秒對9m範圍內的敵人造成210的黑暗傷害，持續4.5秒。\n累積:在攻擊敵人20次後，下次恢復我方時在目標位置展開魔法陣，每0.5秒恢復9m範圍內我方0.01體力，持續4.5秒。\n累積效果每0.5秒只能獲得一次。","st":{},"mx":{},"fl":{},"nc":["累積後展開魔法陣恢復範圍內隊友"]},{"id":"r_8_s1_weapon_19","name":"無限","orig":"無限的刻印","slot":"weapon","star":8,"rarity":"神話","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","攻擊速度","冷卻"],"effect":"使用普攻時，所有技能的冷卻 −9%。攻擊力 +20%，使用技能時5秒內攻速 +12%","fullText":"使用基本攻擊時，所有技能的冷卻時間減少9%。\n攻擊力增加20%，使用技能時在5秒期間內攻擊速度增加12%。","st":{"攻擊力":20},"mx":{"攻擊速度":12},"fl":{},"nc":["普攻時減少技能冷卻 9%"]},{"id":"r_8_s1_weapon_20","name":"白烏鴉","orig":"白烏鴉刻印","slot":"weapon","star":8,"rarity":"神話","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","增傷","攻擊速度","技能速度","冷卻","恢復輔助"],"effect":"攻擊、移動、技能速度、施法蓄力、冷卻恢復 +10%。+10：傷害 +7%。+15：攻擊力 +7%","fullText":"攻擊、移動、技能使用速度、施法及蓄力速度、冷卻時間恢復速度增加10%。 裝備強化至+10時，對敵人造成的傷害增加7%。 裝備強化至+15時，攻擊力增加7%。","st":{"冷卻恢復速度":10,"技能使用速度":10,"攻擊速度":10,"施法蓄力速度":10,"移動速度":10},"mx":{"對敵傷害":7,"攻擊力":7},"fl":{},"nc":[]},{"id":"r_8_s1_weapon_21","name":"破壞者+","orig":"破壞者的刻印+","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","增傷","無防備"],"effect":"攻擊力 +18%，無防備傷害 +48%","fullText":"攻擊力增加18%，無防備傷害增加48%。","st":{"攻擊力":18,"無防備傷害":48},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_weapon_22","name":"終焉+","orig":"終焉的刻印+","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"累積：當與自己戰鬥中的敵人被擊殺時，攻擊力20秒內 +2%。最多10層（各層獨立計時）。攻擊力 +24%","fullText":"累積:當與自己戰鬥中的敵人被擊殺時，攻擊力在20秒期間內增加2%。該效果最多可疊加10次，持續時間各層獨立計算。\n攻擊力增加24%。","st":{"攻擊力":24},"mx":{"攻擊力":20},"fl":{},"nc":[]},{"id":"r_8_s1_emblem_23","name":"大魔法師","orig":"大魔法師的刻印","slot":"emblem","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","增傷","技能速度","冷卻","覺醒"],"effect":"攻擊時50%覺醒，20秒內攻擊力 +45%，技能速度、施法蓄力 +25%。（冷卻90秒） 常駐：技能速度、施法蓄力 +14%，施法及蓄力技能的傷害量提升14%","fullText":"攻擊時有50%機率覺醒，在20秒內攻擊力提升45%，技能使用速度、施法及蓄力速度提升25%。（冷卻時間:90秒）\n常駐效果:技能使用速度、施法及蓄力速度提升14%，施法及蓄力技能的傷害量提升14%。","st":{"技能使用速度":14,"施法蓄力技能傷害":14,"施法蓄力速度":14},"mx":{"技能使用速度":25,"攻擊力":45,"施法蓄力速度":25},"fl":{},"nc":[]},{"id":"r_8_s1_emblem_24","name":"山脈君主","orig":"山脈君主的刻印","slot":"emblem","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","強擊","技能速度","冷卻","覺醒"],"effect":"攻擊時50%覺醒，20秒內強擊傷害 +60%。在持續時間內命中時及3m範圍內的敵人造成1550的額外傷害，此效果每3秒只能觸發一次。（冷卻90秒） 常駐：強擊傷害 +8%，技能速度 +8%","fullText":"攻擊時以50%機率覺醒，在20秒期間內強擊傷害增加60%。此外在持續時間內攻擊命中時對目標及3m範圍內的敵人造成1550的額外傷害，此效果每3秒只能觸發一次。（冷卻時間:90秒）\n常駐效果:強擊傷害增加8%，技能使用速度增加8%。","st":{"強擊傷害":8,"技能使用速度":8},"mx":{"強擊傷害":60},"fl":{},"nc":[]},{"id":"r_8_s1_emblem_25","name":"引導之光","orig":"引導之光的刻印","slot":"emblem","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","絕招","恢復輔助"],"effect":"使用絕招時，對自身和周圍15m內的友軍賦予15秒的攻擊力 +8%效果。恢復友軍時，自身攻擊力15秒內 +20%","fullText":"使用絕招時，對自身和周圍15m內的友軍賦予持續15秒的攻擊力增加8%效果。\n恢復友軍時，自身攻擊力在15秒內增加20%。","st":{},"mx":{"攻擊力":28},"fl":{},"nc":[]},{"id":"r_8_s1_emblem_26","name":"無情掠食者","orig":"無情掠食者的刻印","slot":"emblem","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","無防備","冷卻","覺醒"],"effect":"無防備攻擊時覺醒，20秒內技能傷害 +55%，所有技能冷卻重置。（冷卻90秒） 常駐：傷害 +21%","fullText":"無防備攻擊時覺醒，在20秒期間內對敵人造成的技能傷害增加55%，並且所有技能的冷卻時間都會重置。（冷卻時間:90秒）\n常駐效果:對敵人造成的傷害增加21%。","st":{"對敵傷害":21},"mx":{"技能傷害":55},"fl":{},"nc":["覺醒時重置所有技能冷卻"]},{"id":"r_8_s1_emblem_27","name":"破碎天空","orig":"破碎天空的刻印","slot":"emblem","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","連擊","冷卻","覺醒","恢復輔助"],"effect":"攻擊時50%覺醒，20秒內連擊傷害 +60%。持續時間內命中時造成290的額外傷害，此效果每0.5秒只能觸發一次。（冷卻90秒） 常駐：連擊傷害 +8%，冷卻恢復 +8%","fullText":"攻擊時以50%機率覺醒，在20秒期間內連擊傷害增加60%。此外，持續時間內攻擊命中時造成290的額外傷害，此效果每0.5秒只能觸發一次。（冷卻時間:90秒）\n常駐效果:連擊傷害增加8%，冷卻時間恢復速度增加8%。","st":{"冷卻恢復速度":8,"連擊傷害":8},"mx":{"連擊傷害":60},"fl":{},"nc":[]},{"id":"r_8_s1_emblem_28","name":"純粹之力","orig":"純粹力量的刻印","slot":"emblem","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","絕招"],"effect":"使用絕招時，30秒 內傷害 +30%。絕招量條獲得 +20%","fullText":"使用絕招時，30秒 內對敵人造成的傷害增加 30%。\n絕招量條獲得量增加 20%。","st":{"絕招量條獲得":20},"mx":{"對敵傷害":30},"fl":{},"nc":[]},{"id":"r_8_s1_emblem_29","name":"熔化大地","orig":"融化大地的刻印","slot":"emblem","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["冷卻","覺醒"],"effect":"攻擊時50%機率覺醒，20秒內常駐效果的發動週期變為1秒，對範圍內的所有敵人造成傷害。（冷卻90秒） 常駐：戰鬥中，每5秒對5m範圍內最近的目標造成1180的傷害","fullText":"攻擊時50%機率覺醒，在20秒期間內常駐效果的發動週期變為1秒，對範圍內的所有敵人造成傷害。（冷卻時間:90秒）\n常駐效果:戰鬥中，每5秒對5m範圍內最近的目標造成1180的傷害。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_emblem_30","name":"龜裂之地","orig":"裂地的刻印","slot":"emblem","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["追加打擊","冷卻","覺醒"],"effect":"攻擊時50%覺醒，35秒內追加打擊 +30%，追加打擊命中時下次攻擊會發生造成前一擊18%傷害的追加攻擊。（冷卻90秒） 常駐：追加打擊 +12%","fullText":"攻擊時以50%機率覺醒，在35秒期間內追加打擊機率增加30%，追加打擊命中時下次攻擊會發生造成前一擊18%傷害的追加攻擊。（冷卻時間:90秒）\n常駐效果:追加打擊機率增加12%。","st":{"技能追加打擊":12,"普攻追加打擊":12},"mx":{"技能追加打擊":30,"普攻追加打擊":30},"fl":{},"nc":[]},{"id":"r_8_s1_emblem_31","name":"遙遠之光","orig":"遙遠光芒的刻印","slot":"emblem","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","暴擊率","暴擊傷害","冷卻","覺醒"],"effect":"攻擊時50%覺醒，20秒內暴擊率 +20%，暴擊傷害 +50%。（冷卻90秒） 常駐：暴擊率 +5%，暴擊傷害 +10%，傷害 +5%","fullText":"攻擊時有50%機率覺醒，持續20秒期間暴擊率增加20%，暴擊傷害增加50%。（冷卻時間:90秒）\n常駐效果:暴擊率增加5%，暴擊傷害增加10%，對敵人造成的傷害增加5%。","st":{"對敵傷害":5,"暴擊傷害":10,"暴擊率":5},"mx":{"暴擊傷害":50,"暴擊率":20},"fl":{},"nc":[]},{"id":"r_8_s1_emblem_32","name":"飛舞之劍","orig":"飛舞之劍的刻印","slot":"emblem","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","追加打擊","攻擊速度","冷卻","覺醒"],"effect":"攻擊時50%覺醒，35秒內攻擊力 +55%，攻速 +20%，普攻追加打擊 +20%。（冷卻90秒） 常駐：攻速 +24%，普攻追加打擊 +24%","fullText":"攻擊時以50%機率覺醒，在35秒期間內攻擊力增加55%，攻擊速度增加20%，基本攻擊的追加打擊機率增加20%。（冷卻時間:90秒）\n常駐效果:攻擊速度增加24%，基本攻擊追加打擊機率增加24%。","st":{"攻擊速度":24,"普攻追加打擊":24},"mx":{"攻擊力":55,"攻擊速度":20,"普攻追加打擊":20},"fl":{},"nc":[]},{"id":"r_8_s1_weapon_33","name":"英雄","orig":"英雄的刻印","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","增傷","暴擊傷害","連擊","強擊"],"effect":"攻擊力 +4.3%，連擊傷害、強擊傷害、連段傷害、技能傷害、暴擊傷害、多重打擊傷害各自 +4.3%","fullText":"攻擊力提升4.3%，連擊傷害、強擊傷害、連段傷害、技能傷害、暴擊傷害、多重打擊傷害各自增加4.3%。","st":{"多段攻擊傷害":4.3,"強擊傷害":4.3,"技能傷害":4.3,"攻擊力":4.3,"暴擊傷害":4.3,"連擊傷害":4.3,"連段傷害":4.3},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_weapon_34","name":"萬道水流","orig":"萬流水路的刻印","slot":"weapon","star":8,"rarity":"神話","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"攻擊力 +15%。每達成職業等級50時，攻擊力額外 +1%，最多20層。(所有職業皆可使用，根據角色達成的職業等級資訊來套用效果)","fullText":"攻擊力增加15%。每達成職業等級50時，攻擊力額外增加1%，該效果最多可疊加20次。\n(所有職業皆可使用，根據角色達成的職業等級資訊來套用效果)","st":{"攻擊力":15},"mx":{"攻擊力":20},"fl":{},"nc":[]},{"id":"r_8_s1_weapon_35","name":"迴盪震怒","orig":"迴響憤怒的刻印","slot":"weapon","star":8,"rarity":"神話","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","持續傷害","連擊","強擊","冷卻"],"effect":"連擊命中時，前方廣範圍造成1100傷害＋350的冰凍。強擊命中時，前方廣範圍造成1100傷害＋350的灼燒。攻擊力 +5%。+10／+15 各：攻擊力額外 +3%。（各冷卻8秒）","fullText":"連擊命中時，對前方廣範圍的敵人造成1100的傷害和350的持續傷害：冰凍。\n強擊命中時，對前方廣範圍的敵人造成1100的傷害和350的持續傷害：灼傷。\n此外，攻擊力增加5%。\n裝備強化至+10、+15時，攻擊力各自額外增加3%。\n（ 冷卻時間:各8秒 ）","st":{"攻擊力":5},"mx":{"攻擊力":6},"fl":{},"nc":[]},{"id":"r_8_s1_weapon_36","name":"遺忘+","orig":"遺忘的刻印+","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","冷卻"],"effect":"攻擊力 +19%。普攻命中時，所有技能的冷卻 −9%","fullText":"攻擊力增加19%。\n基本攻擊命中時，所有技能的冷卻時間減少9%。","st":{"攻擊力":19},"mx":{},"fl":{},"nc":["普攻命中時減少技能冷卻 9%"]},{"id":"r_8_s1_weapon_37","name":"野獸+","orig":"野獸的刻印+","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","持續傷害","冷卻"],"effect":"傷害 +20%。命中時，造成3560的創傷。（冷卻10秒）","fullText":"對敵人造成的傷害增加20%。\n攻擊命中時，造成3560的持續傷害：創傷。（冷卻時間:10秒）","st":{"對敵傷害":20},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_weapon_38","name":"隱士+","orig":"隱居者的刻印+","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":true,"tags":["增傷","冷卻","恢復輔助"],"effect":"技能傷害 +30%。缺陷：冷卻恢復 −9%","fullText":"技能傷害增加30%。\n缺陷:冷卻時間恢復速度減少9%。","st":{"技能傷害":30},"mx":{},"fl":{"冷卻恢復速度":-9},"nc":[]},{"id":"r_8_s1_weapon_39","name":"雷響","orig":"雷鳴的刻印","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","持續傷害","強擊","冷卻"],"effect":"強擊傷害 +20%。命中時，造成3560的觸電。（冷卻10秒）","fullText":"強擊傷害增加20%。\n攻擊命中時，造成3560的持續傷害：觸電。（冷卻時間:10秒）","st":{"強擊傷害":20},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_weapon_40","name":"霜風+","orig":"霜風的刻印+","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","技能速度"],"effect":"攻擊力 +20%，施法蓄力 +25%","fullText":"攻擊力增加20%，施法及蓄力速度增加25%。","st":{"攻擊力":20,"施法蓄力速度":25},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_weapon_41","name":"角鬥士+","orig":"鬥士的刻印+","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":true,"tags":["增傷","連擊"],"effect":"傷害 +33%。缺陷：多重打擊傷害 −10%","fullText":"對敵人造成的傷害增加33%。\n缺陷:多重打擊傷害減少10%。","st":{"對敵傷害":33},"mx":{},"fl":{"多段攻擊傷害":-10},"nc":[]},{"id":"r_8_s1_weapon_42","name":"金色紋章","orig":"金色紋章的刻印","slot":"weapon","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","增傷"],"effect":"傷害 +20%。裝備金色聖騎士神器時，攻擊力額外 +10%","fullText":"對敵人造成的傷害增加20%。\n裝備金色聖騎士神器時，攻擊力額外增加10%。","st":{"對敵傷害":20},"mx":{"攻擊力":10},"fl":{},"nc":[]},{"id":"r_8_s1_armor_43","name":"不死","orig":"不死的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","冷卻","恢復輔助","生存"],"effect":"傷害 +18%。阻擋1次使角色無法行動的攻擊並大量恢復體力。此後3秒內受到的傷害 −80%。與相同的動作不能抵抗效果共享冷卻。（冷卻180秒）","fullText":"對敵人造成的傷害增加18%。\n阻擋1次使角色無法行動的攻擊並大量恢復體力。此後3秒期間內受到的傷害減少80%。與其他同類「抵抗無法行動」效果共用冷卻時間。（冷卻時間:180秒）","st":{"對敵傷害":18},"mx":{},"fl":{},"nc":["抵抗無法行動並大量恢復體力，發動後 3 秒受到傷害減少 80%"]},{"id":"r_8_s1_armor_44","name":"不羈之力","orig":"不穩之力的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","無防備"],"effect":"戰鬥開始時，傷害 +22%。受到破防時效果消失，30秒後重新啟用","fullText":"戰鬥開始時，對敵人造成的傷害增加22%。受到破防時效果消失，30秒後重新啟用。","st":{"對敵傷害":22},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_armor_45","name":"元素調和","orig":"元素調和的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["冷卻"],"effect":"命中時，向前方10m範圍內的敵人發射3種屬性的投射物，分別造成420的火焰、寒氣、電擊屬性傷害。（冷卻5秒）","fullText":"攻擊命中時，向前方10m範圍內的敵人發射3種屬性的投射物，分別造成420的火焰、寒氣、電擊屬性傷害。（冷卻時間:5秒）","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_armor_46","name":"迫近的死亡","orig":"即將到來的死亡刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["冷卻"],"effect":"向敵人發射緩慢飛行的黑暗球體。黑暗球體飛行距離越遠，造成的傷害越高，最少造成1443.25傷害，在最大18m距離時造成3117.42傷害。（冷卻10秒）","fullText":"向敵人發射緩慢飛行的黑暗球體。黑暗球體飛行距離越遠，造成的傷害越高，最少造成1443.25傷害，在最大18m距離時造成3117.42傷害。（冷卻時間:10秒）","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_armor_47","name":"古代守護者","orig":"古代守護者的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":true,"tags":["攻擊力"],"effect":"攻擊力 +23%。缺陷：移動速度 −8%","fullText":"攻擊力增加23%。\n缺陷:移動速度減少8%。","st":{"攻擊力":23},"mx":{},"fl":{"移動速度":-8},"nc":[]},{"id":"r_8_s1_armor_48","name":"吞噬世界惡意","orig":"吞噬世界的惡意刻印","slot":"armor","star":8,"rarity":"神話","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","持續傷害","無防備"],"effect":"對擁有元素持續傷害的敵人傷害 +16%，無防備傷害 +16%。裝備分別強化至+10、+15時，傷害各額外 +3%","fullText":"對擁有元素持續傷害的敵人造成的傷害增加16%，對敵人造成的無防備傷害增加16%。\n裝備分別強化至+10、+15時，對敵人造成的傷害各額外增加3%。","st":{"無防備傷害":16},"mx":{"對敵傷害":22},"fl":{},"nc":[]},{"id":"r_8_s1_armor_49","name":"地鳴","orig":"大地轟鳴的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"攻擊力 +8%。戰鬥開始時，攻擊力 +30%。增加的攻擊力每3秒 −2%","fullText":"攻擊力增加8%。戰鬥開始時，攻擊力增加30%。增加的攻擊力每3秒減少2%。","st":{"攻擊力":8},"mx":{"攻擊力":30},"fl":{},"nc":[]},{"id":"r_8_s1_armor_50","name":"執念+","orig":"執念刻印+","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","技能速度"],"effect":"施法蓄力 +25%，傷害 +10%","fullText":"施法及蓄力速度提升25%，對敵人造成的傷害提升10%。","st":{"對敵傷害":10,"施法蓄力速度":25},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_armor_51","name":"執政官","orig":"執政官的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":true,"tags":["增傷","技能速度"],"effect":"傷害 +23%。缺陷：技能速度與施法蓄力 −8%","fullText":"對敵人造成的傷害增加23%。\n缺陷:技能使用速度與施法及蓄力速度減少8%。","st":{"對敵傷害":23},"mx":{},"fl":{"技能使用速度":-8,"施法蓄力速度":-8},"nc":[]},{"id":"r_8_s1_armor_52","name":"基本技","orig":"基本技刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"攻擊力 +15%","fullText":"攻擊力增加15%","st":{"攻擊力":15},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_armor_53","name":"壓倒性力量","orig":"壓倒性力量刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","增傷","暴擊率","強擊","覺醒"],"effect":"強擊傷害 +6%，攻擊力 +6%，暴擊率 +4%。徽章覺醒時20秒內數值加倍","fullText":"強擊傷害增加6%，攻擊力增加6%，暴擊率增加4%。當徽章的覺醒效果啟用時，在20秒內，此符文增加的能力值變為兩倍。","st":{"強擊傷害":6,"攻擊力":6,"暴擊率":4},"mx":{"強擊傷害":6,"攻擊力":6,"暴擊率":4},"fl":{},"nc":[]},{"id":"r_8_s1_armor_54","name":"天穹熔爐","orig":"天空熔爐的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","增傷","絕招"],"effect":"攻擊力 +10%。累積：戰鬥中每5秒獲得天空烈焰效果。最多8層。使用絕招時，消耗所有天空烈焰，15秒內傷害每消耗一層疊加 +3.5%。開戰即有2層","fullText":"攻擊力增加10%。\n累積:戰鬥時，每5秒獲得天空烈焰效果。此效果最多可疊加8次。\n使用絕招時，消耗所有天空烈焰，在15秒內對敵人造成的傷害每消耗一層疊加增加3.5%。\n戰鬥開始時，立即獲得2層疊加。","st":{"攻擊力":10},"mx":{"對敵傷害":28},"fl":{},"nc":[]},{"id":"r_8_s1_armor_55","name":"妖精群","orig":"妖精群體的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["冷卻"],"effect":"累積：技能使用7次時，所有技能冷卻縮短2.1秒。（冷卻3秒）","fullText":"累積:技能使用7次時，所有技能的冷卻時間減少2.1秒。（冷卻時間:3秒）","st":{},"mx":{},"fl":{},"nc":["使用技能 7 次減少冷卻 2.1 秒"]},{"id":"r_8_s1_armor_56","name":"封閉命運","orig":"封閉命運的刻印","slot":"armor","star":8,"rarity":"神話","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","無防備","冷卻"],"effect":"命中時，生成結界造成680的傷害，並賦予護甲破壞，10秒內受到傷害 +10%。結界會以1、2、4層疊加，達到最大值後會重新回到1層。（冷卻5秒） 護甲破壞不重複","fullText":"攻擊命中時，生成結界對目標及其周圍造成680的傷害，並賦予弱化效果:護甲破壞，在10秒期間內使受到的傷害增加10%。結界會以1、2、4層疊加，達到最大值後會重新回到1層。（冷卻時間:5秒） 護甲破壞不會重複適用。","st":{},"mx":{},"fl":{},"nc":["敵人受到傷害 +10%（護甲破壞）"]},{"id":"r_8_s1_armor_57","name":"岩石監視者","orig":"岩石監視者的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","強擊"],"effect":"累積：強擊 7次命中時，6秒內攻擊力 +22%","fullText":"累積: 強擊 7次命中時，6秒 期間內攻擊力增加 22%。","st":{},"mx":{"攻擊力":22},"fl":{},"nc":[]},{"id":"r_8_s1_armor_58","name":"坍縮之星","orig":"崩壞之星的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"自身攻擊命中敵人時會累積層數。當層數累積至3次時，消耗全部層數造成510的傷害，並10秒內將自身攻擊力 +10%。此效果對每個目標3秒內只能觸發一次","fullText":"自身攻擊命中敵人時會累積層數。當層數累積至3次時，消耗全部層數造成510的傷害，並在10秒內將自身攻擊力提升10%。此效果對每個目標在3秒內只能觸發一次。","st":{},"mx":{"攻擊力":10},"fl":{},"nc":[]},{"id":"r_8_s1_armor_59","name":"幻影+","orig":"幻影刻印+","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","增傷","持續傷害","無防備","冷卻"],"effect":"攻擊力 +18%。攻擊擁有恐懼的敵人時，賦予護甲破壞，10秒內受到傷害 +10%。（冷卻3秒） 護甲破壞不重複","fullText":"攻擊力增加18%。\n攻擊擁有持續傷害：恐懼的敵人時，賦予弱化效果：護甲破壞，在10秒期間內使其受到的傷害增加10%。（冷卻時間:3秒）\n護甲破壞不會重複適用。","st":{"攻擊力":18},"mx":{},"fl":{},"nc":["敵人受到傷害 +10%（護甲破壞）"]},{"id":"r_8_s1_armor_60","name":"懲戒+","orig":"懲罰刻印+","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","恢復輔助"],"effect":"攻擊力 +12%。與自己戰鬥中的敵人被擊敗時，恢復自己的體力14.1%最大生命值","fullText":"攻擊力增加12%。與自己戰鬥中的敵人被擊敗時，恢復自己的體力14.1%最大生命值。","st":{"攻擊力":12},"mx":{},"fl":{},"nc":["恢復體力"]},{"id":"r_8_s1_armor_61","name":"細膩手法","orig":"精巧手法的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","增傷","連擊","追加打擊","覺醒"],"effect":"連擊傷害 +6%，攻擊力 +6%，追加打擊 +4%。徽章覺醒時20秒內數值加倍","fullText":"連擊傷害增加6%，攻擊力增加6%，追加打擊機率增加4%。當徽章的覺醒效果啟用時，在20秒內，此符文增加的能力值變為兩倍。","st":{"技能追加打擊":4,"攻擊力":6,"普攻追加打擊":4,"連擊傷害":6},"mx":{"技能追加打擊":4,"攻擊力":6,"普攻追加打擊":4,"連擊傷害":6},"fl":{},"nc":[]},{"id":"r_8_s1_armor_62","name":"拚死+","orig":"必死的刻印+","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","冷卻"],"effect":"攻擊力 +10%。當體力減少至50%以下時，20秒內攻擊力額外 +20%。（冷卻15秒）","fullText":"攻擊力增加10%。當體力減少至50%以下時，在20秒期間內攻擊力額外增加20%。（冷卻時間:15秒）","st":{"攻擊力":10},"mx":{"攻擊力":20},"fl":{},"nc":[]},{"id":"r_8_s1_armor_63","name":"指揮官","orig":"指揮官的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","連擊","強擊","追加打擊","無防備"],"effect":"強擊、連擊、無防備、暴擊、追加打擊攻擊時，8秒內攻擊力 +4.5%，最多5層。（各層獨立計時）","fullText":"強擊、連擊、無防備、暴擊、追加打擊攻擊時，8秒 期間內攻擊力增加 4.5%，該效果最多可疊加 5 次。每個攻擊力增加效果都有各自的持續時間。","st":{},"mx":{"攻擊力":22.5},"fl":{},"nc":[]},{"id":"r_8_s1_armor_64","name":"掠奪者","orig":"掠奪者的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["追加打擊","冷卻","恢復輔助"],"effect":"追加打擊命中時，體力恢復1.4%最大生命值。（冷卻1秒） 追加打擊 +10%","fullText":"追加打擊命中時，體力恢復1.4%最大生命值。（冷卻時間:1秒）\n追加打擊機率增加10%。","st":{"技能追加打擊":10,"普攻追加打擊":10},"mx":{},"fl":{},"nc":["恢復體力"]},{"id":"r_8_s1_armor_65","name":"搖曳火焰","orig":"搖曳火花刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["追加打擊","冷卻","絕招","覺醒"],"effect":"攻擊時，追加打擊15秒內 +8%。將持有的所有充電轉換為電力，並根據轉換的電力數值 × 0.09%額外增加追加打擊。（冷卻15秒） 在持有50以上電力的狀態下使用覺醒或絕招時，進入過載狀態。命中時會發生造成前一擊30%傷害的追加攻擊，每秒消耗50電力。當電力低於50時，立即結束過載","fullText":"攻擊時，追加打擊機率在15秒期間內增加8%。將持有的所有充電轉換為電力，並根據轉換的電力數值 × 0.09%額外增加追加打擊機率。（冷卻時間:15秒）\n在持有50以上電力的狀態下使用覺醒或絕招時，進入過載狀態。攻擊命中時會發生造成前一擊30%傷害的追加攻擊，每秒消耗50電力。當電力低於50時，立即結束過載。","st":{},"mx":{"技能追加打擊":8,"普攻追加打擊":8},"fl":{},"nc":[]},{"id":"r_8_s1_armor_66","name":"晨星","orig":"晨星的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["冷卻","恢復輔助"],"effect":"累積：每次使用技能時，8秒內冷卻恢復 +3%。最多6層（各層獨立計時）","fullText":"累積:每次使用技能時，在8秒內技能冷卻時間恢復速度提升3%。該效果最多可疊加6次，每層持續時間獨立計算。","st":{},"mx":{"冷卻恢復速度":18},"fl":{},"nc":[]},{"id":"r_8_s1_armor_67","name":"準備萬全者","orig":"準備者的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","恢復輔助"],"effect":"使用快捷欄道具時，15秒內傷害 +20%。快捷欄的恢復藥水數量增加2個，繃帶數量增加2個","fullText":"使用快捷欄道具時，在15秒期間內對敵人造成的傷害增加20%。快捷欄的恢復藥水數量增加2個，繃帶數量增加2個。","st":{},"mx":{"對敵傷害":20},"fl":{},"nc":["快捷欄道具數量增加"]},{"id":"r_8_s1_armor_68","name":"染黑光環","orig":"染黑光環的刻印","slot":"armor","star":8,"rarity":"神話","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","恢復輔助"],"effect":"受到的傷害 +15%，傷害 +15%。治療隊友／喝藥時，15秒內，受傷增加無效。+10／+15 各：傷害額外 +6%","fullText":"受到的傷害增加15%，對敵人造成的傷害增加15%。\n恢復友軍或使用恢復藥水時，在15秒期間內，受到傷害增加的效果會被無效化。\n裝備強化至+10、+15時，對敵人造成的傷害分別額外增加6%。","st":{"受到傷害增加":15,"對敵傷害":15},"mx":{"受到傷害增加":-15,"對敵傷害":12},"fl":{},"nc":[]},{"id":"r_8_s1_armor_69","name":"楔子","orig":"楔石的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","無防備","冷卻"],"effect":"攻擊時造成2540的傷害。目標無防備時，施加護甲破壞，10秒內受到傷害 +10%。（冷卻10秒） 護甲破壞不重複","fullText":"攻擊時，對目標造成2540的傷害。此外，當目標處於無防備狀態時，對目標施加弱化效果:護甲破壞，在10秒期間內使其受到的傷害增加10%。（冷卻時間:10秒）\n護甲破壞不會重複施加。","st":{},"mx":{},"fl":{},"nc":["敵人受到傷害 +10%（護甲破壞）"]},{"id":"r_8_s1_armor_70","name":"木鹿","orig":"樹木鹿的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","追加打擊","冷卻"],"effect":"累積：追加打擊攻擊命中6次時，下次命中時造成560的傷害，並且自身攻擊力10秒內 +12%。（冷卻4秒）","fullText":"累積:追加打擊攻擊命中6次時，下次攻擊命中時造成560的傷害，並且自身攻擊力在10秒內增加12%。（冷卻時間:4秒）","st":{},"mx":{"攻擊力":12},"fl":{},"nc":[]},{"id":"r_8_s1_armor_71","name":"武術家+","orig":"武道家刻印+","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","絕招"],"effect":"攻擊力 +15%，絕招量條獲得 +20%","fullText":"攻擊力增加15%，絕招量條獲得量增加20%。","st":{"攻擊力":15,"絕招量條獲得":20},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_armor_72","name":"毀滅+","orig":"毀滅刻印+","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","絕招"],"effect":"使用絕招時，20秒內攻擊力 +25%","fullText":"使用絕招時，20秒 期間內攻擊力增加 25%。","st":{},"mx":{"攻擊力":25},"fl":{},"nc":[]},{"id":"r_8_s1_armor_73","name":"水晶花瓣","orig":"水晶花瓣的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","冷卻"],"effect":"累積：暴擊攻擊命中6次時，下次命中時造成450的傷害，自身攻擊力10秒內 +12%。（冷卻3秒）","fullText":"累積:暴擊攻擊命中6次時，下次攻擊命中時造成450的傷害，自身攻擊力在10秒期間內增加12%。（冷卻時間:3秒）","st":{},"mx":{"攻擊力":12},"fl":{},"nc":[]},{"id":"r_8_s1_armor_74","name":"永恆","orig":"永恆的刻印","slot":"armor","star":8,"rarity":"神話","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"移除所有缺陷效果。技能傷害量和普攻傷害量 +15%","fullText":"移除所有缺陷效果。\n技能傷害量和基本攻擊傷害量增加15%。","st":{"技能傷害":15,"普攻傷害":15},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_armor_75","name":"沙塵暴","orig":"沙塵暴風刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["無防備","攻擊速度","技能速度"],"effect":"技能速度及攻速 +10%。無防備命中時，10秒內技能速度及攻速額外 +24%","fullText":"技能使用速度及攻擊速度增加10%。無防備攻擊命中時，在10秒期間內技能使用速度及攻擊速度額外增加24%。","st":{"技能使用速度":10,"攻擊速度":10},"mx":{"技能使用速度":24,"攻擊速度":24},"fl":{},"nc":[]},{"id":"r_8_s1_armor_76","name":"流星","orig":"流星的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","冷卻","絕招","覺醒"],"effect":"攻擊時，對敵人造成 1706.88的傷害。將持有的所有充電轉換為電力，並額外造成轉換的電力數值 × 17.78的傷害。（冷卻15秒） 持有100以上的電力狀態下使用覺醒或絕招時，進入過載狀態。每1秒對自己當前目標周圍3.5m範圍內的敵人發射造成760傷害的魔力砲，並消耗100電力。電力低於100時立即結束過載","fullText":"攻擊時，對敵人造成 1706.88的傷害。將持有的所有充電轉換為電力，並額外造成轉換的電力數值 × 17.78的傷害。( 冷卻時間 : 15秒 ) 持有100以上的電力狀態下使用覺醒或絕招時，進入過載狀態。每1秒對自己當前目標周圍3.5m範圍內的敵人發射造成760傷害的魔力砲，並消耗100電力。電力低於100時立即結束過載。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_armor_77","name":"傾瀉之星","orig":"流星刻印","slot":"armor","star":8,"rarity":"神話","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["絕招"],"effect":"戰鬥中每15秒用閃光攻擊自身周圍15m範圍內的隨機敵人，造成3150的傷害，並周圍2m範圍內的目標造成450的傷害。使用絕招時，用閃光攻擊自身周圍15m範圍內的所有敵人","fullText":"戰鬥中每15秒用閃光攻擊自身周圍15m範圍內的隨機敵人，對目標造成3150的傷害，並對目標周圍2m範圍內的目標造成450的傷害。使用絕招時，用閃光攻擊自身周圍15m範圍內的所有敵人。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_armor_78","name":"混沌","orig":"混沌的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害"],"effect":"被自身攻擊命中的目標從自身受到灼燒、冰凍、觸電、創傷、中毒、絕望、恐懼、審判效果時，每次都會累積層數。當層數累積至3次時，消耗全部層數造成1020的傷害。此效果對每個目標4秒內只能發動一次","fullText":"被自身攻擊命中的目標從自身受到持續傷害：灼傷、持續傷害：冰凍、持續傷害：觸電、持續傷害：創傷、持續傷害：中毒、持續傷害：絕望、持續傷害：恐懼、持續傷害：審判效果時，每次都會累積層數。當層數累積至3次時，消耗全部層數造成1020的傷害。此效果對每個目標在4秒內只能發動一次。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_armor_79","name":"無名混沌","orig":"無名混沌的刻印","slot":"armor","star":8,"rarity":"神話","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"戰鬥中，每5秒攻擊力 +10% ~ 30%，5秒。+15：攻擊力提升上限變更為40%","fullText":"戰鬥中，每5秒攻擊力提升10% ~ 30%，持續5秒。\n裝備強化至+15時，攻擊力提升上限變更為40%。","st":{},"mx":{"攻擊力":40},"fl":{},"nc":[]},{"id":"r_8_s1_armor_80","name":"無法者","orig":"無法者的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":true,"tags":["增傷","暴擊率"],"effect":"戰鬥中，每5秒有75%機率5秒內傷害 +20%，暴擊率 +10%。缺陷：如果沒有上升，則會相應減少","fullText":"戰鬥中，每5秒有75%機率在5秒內對敵人造成的傷害增加20%，暴擊率增加10%。\n缺陷：如果沒有上升，則會相應減少。","st":{},"mx":{"對敵傷害":20,"暴擊率":10},"fl":{},"nc":["缺陷：沒觸發時傷害與暴擊率反向減少"]},{"id":"r_8_s1_armor_81","name":"獵人","orig":"獵人的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"傷害 +10%。攻擊時，若目標體力在80%以上或30%以下時，10秒內傷害 +15%","fullText":"對敵人造成的傷害增加10%。 攻擊時，若目標體力在80%以上或30%以下時，在10秒期間內對敵人造成的傷害增加15%。","st":{"對敵傷害":10},"mx":{"對敵傷害":15},"fl":{},"nc":[]},{"id":"r_8_s1_armor_82","name":"暗影交織迴廊","orig":"影織迴廊的刻印","slot":"armor","star":8,"rarity":"神話","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":[],"effect":"戰鬥中每2秒、3秒、4秒發射魔力鎖鏈，對前方敵人造成250的傷害。+15：會額外增加每5秒發射的魔力鎖鏈","fullText":"戰鬥中每2秒、3秒、4秒發射魔力鎖鏈，對前方敵人造成250的傷害。\n裝備強化至+15時，會額外增加每5秒發射的魔力鎖鏈。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_armor_83","name":"橫掃之風","orig":"疾風掃蕩的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["冷卻"],"effect":"命中時，在目標位置召喚龍捲風。召喚的龍捲風會將周圍5m範圍內的敵人向中央拉拽3秒，每0.5秒造成380的傷害。（冷卻10秒）","fullText":"攻擊命中時，在目標位置召喚龍捲風。召喚的龍捲風會將周圍5m範圍內的敵人向中央拉拽3秒，每0.5秒造成380的傷害。（冷卻時間:10秒）","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_armor_84","name":"盲眼預言者","orig":"盲眼預言者的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["冷卻","覺醒"],"effect":"覺醒冷卻縮短38秒（90秒→52秒）","fullText":"覺醒的冷卻時間減少38秒（90秒縮至52秒）。","st":{},"mx":{},"fl":{},"nc":["覺醒冷卻減少 38 秒"]},{"id":"r_8_s1_armor_85","name":"碎裂之光","orig":"破碎光芒的刻印","slot":"armor","star":8,"rarity":"神話","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"每次使用技能時，攻擊力8秒內 +5.5%。最多5層。+15：有50%機率發生額外疊加","fullText":"每次使用技能時，攻擊力在8秒期間內增加5.5%。該效果最多可疊加5次。\n裝備強化至+15時，有50%機率發生額外疊加。","st":{},"mx":{"攻擊力":27.5},"fl":{},"nc":[]},{"id":"r_8_s1_armor_86","name":"翡翠森林","orig":"祖母綠森林的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"累積：累積效果所需次數時，額外累積1次。傷害 +10%","fullText":"累積:累積效果所需次數時，額外累積1次。 對敵人造成的傷害增加10%。","st":{"對敵傷害":10},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_armor_87","name":"神聖敕令","orig":"神聖敕令的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","恢復輔助"],"effect":"恢復友軍體力時，5秒內攻擊力 +15%，恢復量 +9%","fullText":"恢復友軍體力時，在5秒期間內攻擊力增加15%，恢復量增加9%。","st":{},"mx":{"攻擊力":15,"治癒量":9},"fl":{},"nc":[]},{"id":"r_8_s1_armor_88","name":"粉碎+","orig":"粉碎刻印+","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","增傷","無防備"],"effect":"攻擊力 +6%。無防備命中時，傷害10秒內 +28%","fullText":"攻擊力增加6%。無防備攻擊命中時，對敵人造成的傷害在10秒內增加28%。","st":{"攻擊力":6},"mx":{"對敵傷害":28},"fl":{},"nc":[]},{"id":"r_8_s1_armor_89","name":"聖域+","orig":"聖域刻印+","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","恢復輔助"],"effect":"護盾系列效果持續期間，攻擊力 +17%。使用恢復藥水或每經過30秒時，會生成護盾","fullText":"護盾系列效果持續期間，攻擊力增加17%。使用恢復藥水或每經過30秒時，會生成護盾。","st":{},"mx":{"攻擊力":17},"fl":{},"nc":["產生護盾"]},{"id":"r_8_s1_armor_90","name":"神殿騎士","orig":"聖殿騎士的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":true,"tags":["增傷","暴擊率","連擊"],"effect":"連擊傷害 +23%。缺陷：暴擊率 −8%","fullText":"連擊傷害增加23%。\n缺陷:暴擊率減少8%。","st":{"連擊傷害":23},"mx":{},"fl":{"暴擊率":-8},"nc":[]},{"id":"r_8_s1_armor_91","name":"荒蕪+","orig":"荒廢的刻印+","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","追加打擊"],"effect":"當持有資源低於50%時，傷害 +12%，追加打擊 +7%","fullText":"當持有資源低於50%時，對敵人造成的傷害增加12%，追加打擊機率增加7%。","st":{},"mx":{"對敵傷害":12,"技能追加打擊":7,"普攻追加打擊":7},"fl":{},"nc":[]},{"id":"r_8_s1_armor_92","name":"西沉之月","orig":"落月的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","生存"],"effect":"累積：攻擊力和防禦力 +6%。戰鬥開始時，直到戰鬥結束為止，每30秒攻擊力和防禦力額外 +2%，最多10層","fullText":"累積:攻擊力和防禦力增加6%。戰鬥開始時，直到戰鬥結束為止，每30秒攻擊力和防禦力額外增加2%，該效果最多可疊加10次。","st":{"攻擊力":6,"防禦力":6},"mx":{"攻擊力":20,"防禦力":20},"fl":{},"nc":[]},{"id":"r_8_s1_armor_93","name":"蒼白閃光","orig":"蒼白閃光的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","暴擊率","暴擊傷害","冷卻","絕招","覺醒"],"effect":"攻擊時，暴擊率15秒內 +8%。將持有的所有充電轉換為電力，並根據轉換的電力數值 × 0.09%額外增加暴擊率。（冷卻15秒） 在持有50以上電力的狀態下使用覺醒或絕招時，進入過載狀態。暴擊傷害 +32%，每秒消耗50電力。當電力低於50時，立即結束過載狀態","fullText":"攻擊時，暴擊率在15秒期間內增加8%。將持有的所有充電轉換為電力，並根據轉換的電力數值 × 0.09%額外增加暴擊率。（冷卻時間:15秒）\n在持有50以上電力的狀態下使用覺醒或絕招時，進入過載狀態。暴擊傷害增加32%，每秒消耗50電力。當電力低於50時，立即結束過載狀態。","st":{},"mx":{"暴擊傷害":32,"暴擊率":8},"fl":{},"nc":[]},{"id":"r_8_s1_armor_94","name":"蒼翠巨木","orig":"蒼藍巨木的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"累積：技能使用5次時，直到戰鬥結束為止技能傷害量 +2.2%。最多10層","fullText":"累積:技能使用5次時，直到戰鬥結束為止技能傷害量增加2.2%。此效果最多可疊加10次。","st":{},"mx":{"技能傷害":22},"fl":{},"nc":[]},{"id":"r_8_s1_armor_95","name":"奔流+","orig":"衝擊刻印+","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["技能速度"],"effect":"使用技能時，有25%機率5秒內，施法蓄力與技能速度 +20%","fullText":"使用技能時，有25%機率在5秒期間內，施法及蓄力速度與技能使用速度增加20%。","st":{},"mx":{"技能使用速度":20,"施法蓄力速度":20},"fl":{},"nc":[]},{"id":"r_8_s1_armor_96","name":"突擊隊長+","orig":"衝鋒隊長的刻印+","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","增傷","無防備","生存"],"effect":"挑釁敵人時，賦予護甲破壞，10秒內受到傷害 +10%，並15秒內使自身攻擊力 +20%。護甲破壞不重複","fullText":"挑釁敵人時，賦予弱化效果:護甲破壞，在10秒期間內使受到的傷害增加10%，並在15秒期間內使自身攻擊力增加20%。\n護甲破壞不會重複適用。","st":{},"mx":{"攻擊力":20},"fl":{},"nc":["敵人受到傷害 +10%（護甲破壞）"]},{"id":"r_8_s1_armor_97","name":"被遺忘的聖所","orig":"被遺忘聖所的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":[],"effect":"累積：技能或普攻使用60次時，以火焰、閃電或冰霜之力包圍自身，在周圍2.5m範圍內5秒，每0.1秒對1.5m範圍進行150傷害的元素箭矢亂射攻擊","fullText":"累積:技能或基本攻擊使用60次時，以火焰、閃電或冰霜之力包圍自身，在周圍2.5m範圍內持續5秒，每0.1秒對1.5m範圍進行150傷害的元素箭矢亂射攻擊。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_armor_98","name":"解決者+","orig":"解決師的刻印+","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","追加打擊","攻擊速度"],"effect":"傷害 +7%。攻速 +30%，普攻追加打擊 +30%","fullText":"對敵人造成的傷害增加 7%。\n攻擊速度增加 30%，基本攻擊的追加打擊機率增加 30%。","st":{"對敵傷害":7,"攻擊速度":30,"普攻追加打擊":30},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_armor_99","name":"超新星","orig":"超新星刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","增傷","冷卻","絕招","覺醒"],"effect":"攻擊時，對敵人造成 762 的傷害，並15秒內攻擊力 +5%。將持有的所有充電轉換為電力，每轉換1點電力額外造成 10.16 的傷害，攻擊力額外 +0.04%。（ 冷卻:15秒 ） 覺醒或使用絕招時，消耗所有電力對周圍10m範圍內的敵人造成電力數值 × 7.62 的傷害","fullText":"攻擊時，對敵人造成 762 的傷害，並在 15秒 期間內攻擊力增加 5%。將持有的所有充電轉換為電力，每轉換1點電力額外造成 10.16 的傷害，攻擊力額外增加 0.04%。（ 冷卻時間:15秒 ）\n覺醒或使用絕招時，消耗所有電力對周圍10m範圍內的敵人造成電力數值 × 7.62 的傷害。","st":{},"mx":{"攻擊力":5},"fl":{},"nc":[]},{"id":"r_8_s1_armor_100","name":"近衛兵+","orig":"近衛兵的刻印+","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":true,"tags":["攻擊力","冷卻","恢復輔助"],"effect":"攻擊力 +23%。缺陷：冷卻恢復 −7%","fullText":"攻擊力增加23%。\n缺陷:冷卻時間恢復速度減少7%。","st":{"攻擊力":23},"mx":{},"fl":{"冷卻恢復速度":-7},"nc":[]},{"id":"r_8_s1_armor_101","name":"野火","orig":"野火的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["暴擊率","持續傷害","冷卻"],"effect":"攻擊擁有灼燒的敵人時，暴擊率5秒內 +14%。（冷卻3秒）","fullText":"攻擊擁有持續傷害：灼傷的敵人時，暴擊率在5秒內增加14%。（冷卻時間:3秒）","st":{},"mx":{"暴擊率":14},"fl":{},"nc":[]},{"id":"r_8_s1_armor_102","name":"鉤爪+","orig":"鉤爪的刻印+","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","無防備"],"effect":"破防技能傷害 +24%。破防傷害 +24%，無防備傷害 +24%","fullText":"破防技能造成的傷害增加24%。此外，對敵人造成的破防傷害增加24%，無防備傷害增加24%。","st":{"中斷傷害":24,"無防備傷害":24,"破防技能傷害":24},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_armor_103","name":"閃電鞭","orig":"雷電鞭子的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","冷卻","絕招","覺醒"],"effect":"攻擊時，傷害15秒內 +9%。將持有的所有充電轉換為電力，並根據轉換的電力數值 × 0.09%，傷害額外增加。（冷卻15秒） 在持有100以上電力的狀態下使用覺醒或絕招時，進入過載狀態。命中時，朝目標方向揮舞鎖鏈造成760的傷害並消耗100電力。當電力低於100時，過載狀態立即結束","fullText":"攻擊時，對敵人造成的傷害在15秒期間內增加9%。將持有的所有充電轉換為電力，並根據轉換的電力數值 × 0.09%，對敵人造成的傷害額外增加。（冷卻時間:15秒）\n在持有100以上電力的狀態下使用覺醒或絕招時，進入過載狀態。攻擊命中時，朝目標方向揮舞鎖鏈造成760的傷害並消耗100電力。當電力低於100時，過載狀態立即結束。","st":{},"mx":{"對敵傷害":9},"fl":{},"nc":[]},{"id":"r_8_s1_armor_104","name":"雙子星","orig":"雙子星的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["技能速度"],"effect":"累積效果發生時，額外再發生一次。施法蓄力、技能速度 +7%","fullText":"累積效果發生時，額外再發生一次。\n施法及蓄力速度、技能使用速度增加7%。","st":{"技能使用速度":7,"施法蓄力速度":7},"mx":{},"fl":{},"nc":["其他符文的累積效果額外多觸發一次"]},{"id":"r_8_s1_armor_105","name":"響徹雲霄的雷鳴","orig":"響徹雷鳴的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊速度","技能速度","冷卻","絕招","覺醒"],"effect":"攻擊時技能速度、攻速、施法蓄力15秒內 +6%。將持有的所有充電轉換為電力，並根據轉換的電力數值 × 0.06%額外增加技能速度、攻速、施法蓄力。（冷卻15秒） 在持有100以上電力的狀態下使用覺醒或絕招時，進入過載狀態。命中時，向目標方向釋放電力造成760的傷害並消耗100電力。當電力低於100時立即結束過載","fullText":"攻擊時技能使用速度、攻擊速度、施法及蓄力速度在15秒期間內增加6%。將持有的所有充電轉換為電力，並根據轉換的電力數值 × 0.06%額外增加技能使用速度、攻擊速度、施法及蓄力速度。（冷卻時間:15秒）\n在持有100以上電力的狀態下使用覺醒或絕招時，進入過載狀態。攻擊命中時，向目標方向釋放電力造成760的傷害並消耗100電力。當電力低於100時立即結束過載。","st":{},"mx":{"技能使用速度":6,"攻擊速度":6,"施法蓄力速度":6},"fl":{},"nc":[]},{"id":"r_8_s1_armor_106","name":"風之箭","orig":"風箭的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":[],"effect":"移動10m時，下次攻擊會向目標發射風箭，造成1270的傷害，並10秒內移動速度 +20%。此效果每10秒最多可發動2次","fullText":"移動10m時，下次攻擊會向目標發射風箭，造成1270的傷害，並在10秒內移動速度增加20%。\n此效果每10秒最多可發動2次。","st":{},"mx":{"移動速度":20},"fl":{},"nc":[]},{"id":"r_8_s1_armor_107","name":"鬥士","orig":"鬥士的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","生存"],"effect":"自身周圍 6m 範圍內的敵人數量越多，傷害從最少 12% 到最多 16% 增加。受到敵人的傷害從最少 8% 到最多 12% 減少。敵人為3名時擁有最大效果","fullText":"自身周圍 6m 範圍內的敵人數量越多，對敵人造成的傷害從最少 12% 到最多 16% 增加。受到敵人的傷害從最少 8% 到最多 12% 減少。敵人為3名時擁有最大效果。","st":{"受到傷害減少":8,"對敵傷害":12},"mx":{"受到傷害減少":4,"對敵傷害":4},"fl":{},"nc":[]},{"id":"r_8_s1_armor_108","name":"黃昏","orig":"黃昏的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"累積：每次命中時，8秒內傷害 +1.4%。最多16層（各層獨立計時）","fullText":"累積:每次攻擊命中時，在8秒內對敵人造成的傷害增加1.4%。該效果最多可疊加16次，每層持續時間獨立計算。","st":{},"mx":{"對敵傷害":22.4},"fl":{},"nc":[]},{"id":"r_8_s1_armor_109","name":"黃金原野","orig":"黃金田野的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"體力在75%以上時，攻擊力 +20%","fullText":"體力在75%以上時，攻擊力增加20%。","st":{},"mx":{"攻擊力":20},"fl":{},"nc":[]},{"id":"r_8_s1_armor_110","name":"黎明+","orig":"黎明的刻印+","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"累積：每次使用技能時，攻擊力10秒內 +3.5%。最多6層（各層獨立計時）","fullText":"累積:每次使用技能時，攻擊力在10秒內增加3.5%。該效果最多可疊加6次，持續時間各層獨立計算。","st":{},"mx":{"攻擊力":21},"fl":{},"nc":[]},{"id":"r_8_s1_armor_111","name":"黑暗預兆","orig":"黑暗徵兆的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","增傷","暴擊率","絕招"],"effect":"累積：使用絕招時，直到戰鬥結束攻擊力 +0.6%，暴擊率 +0.6%，傷害 +0.6%。最多30層","fullText":"累積:使用絕招時，直到戰鬥結束攻擊力增加0.6%，暴擊率增加0.6%，對敵人造成的傷害增加0.6%。此效果最多可疊加30次。","st":{},"mx":{"對敵傷害":18,"攻擊力":18,"暴擊率":18},"fl":{},"nc":[]},{"id":"r_8_s1_armor_112","name":"雪山","orig":"雪山的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","追加打擊","冷卻"],"effect":"攻擊擁有冰凍的敵人時，普攻與技能追加打擊5秒內 +16%。（冷卻3秒）","fullText":"攻擊擁有持續傷害：冰凍的敵人時，追加打擊機率（普攻與技能）在5秒內增加16%。（冷卻時間:3秒）","st":{},"mx":{"技能追加打擊":16,"普攻追加打擊":16},"fl":{},"nc":[]},{"id":"r_8_s1_armor_113","name":"太陽","orig":"太陽的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":[],"effect":"每3.5秒對自身周圍3m範圍內的敵人造成890的傷害","fullText":"每3.5秒對自身周圍3m範圍內的敵人造成890的傷害。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_armor_114","name":"沉默之山","orig":"沉默之山的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"4秒內沒有移動時，攻擊力 +22%","fullText":"4秒內沒有移動時，攻擊力增加22%。","st":{},"mx":{"攻擊力":22},"fl":{},"nc":[]},{"id":"r_8_s1_armor_115","name":"切割+","orig":"切開刻印+","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","持續傷害","冷卻"],"effect":"攻擊擁有創傷的敵人時，攻擊力5秒內 +20%。（冷卻3秒）","fullText":"攻擊擁有持續傷害：創傷的敵人時，攻擊力在5秒內增加20%。（冷卻時間:3秒）","st":{},"mx":{"攻擊力":20},"fl":{},"nc":[]},{"id":"r_8_s1_armor_116","name":"鍛造之光","orig":"鍛造之光的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":true,"tags":["增傷","無防備"],"effect":"傷害 +24%。缺陷：無防備傷害 −15%","fullText":"對敵人造成的傷害增加24%。\n無防備傷害減少15%。","st":{"對敵傷害":24},"mx":{},"fl":{"無防備傷害":-15},"nc":[]},{"id":"r_8_s1_armor_117","name":"傾瀉烈焰","orig":"傾瀉烈焰的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","強擊","冷卻"],"effect":"強擊傷害 +5%。命中時在目標位置召喚火焰，8秒內每秒對周圍3m的敵人造成3130傷害。（冷卻8秒）","fullText":"強擊傷害增加5%。\n攻擊命中時，在目標位置召喚火焰。召喚出的火焰會在8秒內每1秒對周圍3m範圍內的敵人造成3130的傷害。（冷卻時間：8秒）","st":{"強擊傷害":5},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_armor_118","name":"咒文纏結","orig":"咒文纏結的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":true,"tags":["攻擊力","絕招"],"effect":"攻擊力 +24%。缺陷：絕招量條獲得 −15%","fullText":"攻擊力增加24%。\n絕招量條獲得量減少15%。","st":{"攻擊力":24},"mx":{},"fl":{"絕招量條獲得":-15},"nc":[]},{"id":"r_8_s1_armor_119","name":"微風","orig":"微風的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","連擊"],"effect":"戰鬥開始或使用移動技能時獲得4層加速（16秒），每層連擊傷害 +5.5%，每4秒少1層","fullText":"戰鬥開始時或使用移動技能時，獲得4層持續16秒的加速效果。每層加速效果使連擊傷害增加5.5%。\n每4秒失去1層加速效果疊加。","st":{},"mx":{"連擊傷害":22},"fl":{},"nc":[]},{"id":"r_8_s1_armor_120","name":"樹皮","orig":"樹皮的刻印","slot":"armor","star":8,"rarity":"傳說","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","持續傷害","冷卻","生存"],"effect":"傷害 +20%。使用快捷欄道具時，10秒內受到傷害 −10%。受到持續傷害時自動使用繃帶。（冷卻20秒）","fullText":"對敵人造成的傷害增加20%，使用快捷欄道具時，10秒內受到的傷害減少10%。\n戰鬥中受到持續傷害時，會自動使用繃帶。（冷卻時間：20秒）","st":{"對敵傷害":20},"mx":{"受到傷害減少":10},"fl":{},"nc":["自動使用道具"]},{"id":"r_6_s1_emblem_121","name":"一擊","orig":"一擊刻印","slot":"emblem","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":true,"tags":["攻擊力","增傷","暴擊傷害"],"effect":"攻擊力 −5%，但暴擊傷害 +25%","fullText":"攻擊力減少5%，但暴擊傷害增加25%。","st":{"暴擊傷害":25},"mx":{},"fl":{"攻擊力":-5},"nc":[]},{"id":"r_6_s1_emblem_122","name":"堅毅+","orig":"堅毅刻印+","slot":"emblem","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","生存"],"effect":"命中時，直到戰鬥結束為止每5秒攻擊力和防禦力 +1%，最多10層","fullText":"攻擊命中時，直到戰鬥結束為止每5秒攻擊力和防禦力增加1%，該效果最多可疊加10次。","st":{},"mx":{"攻擊力":10,"防禦力":10},"fl":{},"nc":[]},{"id":"r_6_s1_emblem_123","name":"手藝","orig":"手藝的刻印","slot":"emblem","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"使用快捷欄道具時，攻擊力15秒內 +18%","fullText":"使用快捷欄道具時，攻擊力在15秒期間內增加18%。","st":{},"mx":{"攻擊力":18},"fl":{},"nc":[]},{"id":"r_6_s1_emblem_124","name":"技術","orig":"技術刻印","slot":"emblem","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","絕招"],"effect":"無法獲得絕招量條，攻擊力 +20%","fullText":"無法獲得絕招量條，攻擊力增加20%。","st":{"攻擊力":20,"絕招量條獲得":-100},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_emblem_125","name":"流動","orig":"流動刻印","slot":"emblem","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["技能速度"],"effect":"每16秒8秒內技能速度 +35%","fullText":"每16秒在8秒期間內技能使用速度增加35%。","st":{},"mx":{"技能使用速度":35},"fl":{},"nc":[]},{"id":"r_6_s1_emblem_126","name":"風","orig":"風之刻印","slot":"emblem","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊速度"],"effect":"技能命中時，攻速5秒內 +54%","fullText":"技能命中時，攻擊速度在5秒內增加54%。","st":{},"mx":{"攻擊速度":54},"fl":{},"nc":[]},{"id":"r_6_s1_weapon_127","name":"儀式+","orig":"意識刻印+","slot":"weapon","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","持續傷害","冷卻"],"effect":"攻擊力 +9%，命中時有35%機率造成1450的恐懼。（冷卻10秒）","fullText":"攻擊力增加9%，攻擊命中時有35%機率造成1450的持續傷害：恐懼。（冷卻時間:10秒）","st":{"攻擊力":9},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_weapon_128","name":"對決+","orig":"對決刻印+","slot":"weapon","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":true,"tags":["攻擊力","增傷","連擊"],"effect":"攻擊力 +18%，多重打擊傷害 −6%","fullText":"攻擊力增加18%，多重打擊傷害減少6%。","st":{"攻擊力":18},"mx":{},"fl":{"多段攻擊傷害":-6},"nc":[]},{"id":"r_6_s1_weapon_129","name":"恩寵","orig":"恩寵的刻印","slot":"weapon","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","持續傷害","冷卻"],"effect":"攻擊力 +9%，命中時有35%機率造成1450的審判。（冷卻10秒）","fullText":"攻擊力增加9%，攻擊命中時有35%機率造成1450的持續傷害：審判。（冷卻時間:10秒）","st":{"攻擊力":9},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_weapon_130","name":"朔風+","orig":"朔風刻印+","slot":"weapon","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["冷卻"],"effect":"每攻擊目標三次就會產生衝擊波，周圍的敵人造成430的傷害。（冷卻1秒）","fullText":"每攻擊目標三次就會產生衝擊波，對目標周圍的敵人造成430的傷害。（冷卻時間：1秒）","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_weapon_131","name":"重擊","orig":"重擊的刻印","slot":"weapon","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["強擊"],"effect":"受到敵人直接傷害時，強擊傷害5秒內 +18%","fullText":"受到敵人直接傷害時，強擊傷害在5秒內增加18%。","st":{},"mx":{"強擊傷害":18},"fl":{},"nc":[]},{"id":"r_6_s1_weapon_132","name":"亂打","orig":"難陀的刻印","slot":"weapon","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","連擊"],"effect":"體力在75%以下時，連擊傷害 +18%","fullText":"體力在75%以下時，連擊傷害增加18%。","st":{},"mx":{"連擊傷害":18},"fl":{},"nc":[]},{"id":"r_6_s1_weapon_133","name":"鮮血+","orig":"鮮血刻印+","slot":"weapon","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","持續傷害","冷卻"],"effect":"攻擊力 +9%，命中時有35%機率造成1450的創傷。（冷卻10秒）","fullText":"攻擊力增加9%，攻擊命中時有35%機率造成1450的持續傷害：創傷。（冷卻時間:10秒）","st":{"攻擊力":9},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_weapon_134","name":"黑月","orig":"黑月的刻印","slot":"weapon","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","持續傷害","冷卻"],"effect":"攻擊力 +9%，命中時有35%機率造成1450的絕望。（冷卻10秒）","fullText":"攻擊力增加9%，攻擊命中時有35%機率造成1450的持續傷害：絕望。（冷卻時間:10秒）","st":{"攻擊力":9},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_armor_135","name":"吸收+","orig":"吸收刻印+","slot":"armor","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","持續傷害","冷卻"],"effect":"攻擊擁有創傷的敵人時，攻擊力8秒內 +15%。（冷卻12秒）","fullText":"攻擊擁有持續傷害：創傷的敵人時，攻擊力在8秒內增加15%。（冷卻時間:12秒）","st":{},"mx":{"攻擊力":15},"fl":{},"nc":[]},{"id":"r_6_s1_armor_136","name":"奇妙+","orig":"奇妙刻印+","slot":"armor","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["技能速度"],"effect":"使用技能或普攻時，有55%機率5秒內施法蓄力 +25%","fullText":"使用技能或基本攻擊時，有55%機率在5秒內施法及蓄力速度增加25%。","st":{},"mx":{"施法蓄力速度":25},"fl":{},"nc":[]},{"id":"r_6_s1_armor_137","name":"安心+","orig":"安心刻印+","slot":"armor","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"體力在75%以上時，攻擊力 +10%","fullText":"體力在75%以上時，攻擊力增加10%。","st":{},"mx":{"攻擊力":10},"fl":{},"nc":[]},{"id":"r_6_s1_armor_138","name":"激流+","orig":"激流刻印+","slot":"armor","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["無防備","攻擊速度","技能速度"],"effect":"無防備命中時，5秒內技能速度及攻速 +40%","fullText":"無防備攻擊命中時，5秒 期間內技能使用速度及攻擊速度增加 40%。","st":{},"mx":{"技能使用速度":40,"攻擊速度":40},"fl":{},"nc":[]},{"id":"r_6_s1_armor_139","name":"利爪","orig":"利爪的刻印","slot":"armor","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","連擊","冷卻"],"effect":"攻擊擁有觸電的敵人時，連擊傷害5秒內 +12%。（冷卻3秒）","fullText":"攻擊擁有持續傷害：觸電的敵人時，連擊傷害在5秒內增加12%。（冷卻時間:3秒）","st":{},"mx":{"連擊傷害":12},"fl":{},"nc":[]},{"id":"r_6_s1_armor_140","name":"獠牙","orig":"獠牙的刻印","slot":"armor","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","強擊","冷卻"],"effect":"攻擊擁有審判的敵人時，強擊傷害5秒內 +12%。（冷卻3秒）","fullText":"攻擊擁有持續傷害：審判的敵人時，強擊傷害在5秒內增加12%。（冷卻時間:3秒）","st":{},"mx":{"強擊傷害":12},"fl":{},"nc":[]},{"id":"r_6_s1_armor_141","name":"生死攸關+","orig":"存亡刻印+","slot":"armor","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"體力在70%以下時，攻擊力 +17%","fullText":"體力在70%以下時，攻擊力增加17%。","st":{},"mx":{"攻擊力":17},"fl":{},"nc":[]},{"id":"r_6_s1_armor_142","name":"耙子","orig":"耙子的刻印","slot":"armor","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["追加打擊"],"effect":"當資源達到50%以上時，追加打擊 +12%","fullText":"當資源達到50%以上時，追加打擊機率增加12%。","st":{},"mx":{"技能追加打擊":12,"普攻追加打擊":12},"fl":{},"nc":[]},{"id":"r_6_s1_armor_143","name":"警戒+","orig":"邊界刻印+","slot":"armor","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["生存"],"effect":"體力在70%以下時，受到敵人的傷害 −10%","fullText":"體力在70%以下時，受到敵人的傷害減少10%。","st":{},"mx":{"受到傷害減少":10},"fl":{},"nc":[]},{"id":"r_6_s1_armor_144","name":"起始+","orig":"起始刻印+","slot":"armor","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"戰鬥開始時，30秒內攻擊力 +20%","fullText":"戰鬥開始時，在30秒期間內攻擊力增加20%。","st":{},"mx":{"攻擊力":20},"fl":{},"nc":[]},{"id":"r_6_s1_armor_145","name":"連攜","orig":"連續刻印","slot":"armor","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","連擊","冷卻"],"effect":"攻擊擁有中毒的敵人時，連段傷害5秒內 +12%。（冷卻3秒）","fullText":"攻擊擁有持續傷害：中毒的敵人時，連擊傷害在5秒內增加12%。(冷卻時間:3秒)","st":{},"mx":{"連擊傷害":12},"fl":{},"nc":[]},{"id":"r_6_s1_armor_146","name":"飽足","orig":"飽滿的刻印","slot":"armor","star":6,"rarity":"精英","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"擁有食物效果時，攻擊力 +12%","fullText":"擁有食物效果時，攻擊力增加12%。","st":{},"mx":{"攻擊力":12},"fl":{},"nc":[]},{"id":"r_6_s0_emblem_147","name":"冷酷","orig":"冷酷的刻印","slot":"emblem","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["暴擊率"],"effect":"攻擊未造成暴擊時，暴擊機率 +12%。增加的暴擊機率會在暴擊命中時重置","fullText":"攻擊未造成暴擊時，暴擊機率增加12%。增加的暴擊機率會在暴擊命中時重置。","st":{},"mx":{"暴擊率":12},"fl":{},"nc":[]},{"id":"r_6_s0_emblem_148","name":"加護","orig":"加護的刻印","slot":"emblem","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","絕招"],"effect":"戰鬥開始時及使用絕招時，30秒內傷害 +25%","fullText":"戰鬥開始時及使用絕招時，30秒期間對敵人造成的傷害增加25%。","st":{},"mx":{"對敵傷害":25},"fl":{},"nc":[]},{"id":"r_6_s0_emblem_149","name":"堅實+","orig":"堅實的刻印+","slot":"emblem","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","生存"],"effect":"命中時，直到戰鬥結束為止，每15秒攻擊力和防禦力各 +1%，最多10層","fullText":"攻擊命中時，直到戰鬥結束為止，每15秒攻擊力和防禦力各增加1%，該效果最多可疊加10次。","st":{},"mx":{"攻擊力":10,"防禦力":10},"fl":{},"nc":[]},{"id":"r_6_s0_emblem_150","name":"強烈+","orig":"強烈的刻印+","slot":"emblem","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","連擊","強擊","冷卻"],"effect":"連擊命中時，5秒內強擊傷害 +18%。（冷卻10秒）","fullText":"連擊命中時，5秒期間對敵人造成的強擊傷害增加18%。(冷卻時間:10秒)","st":{},"mx":{"強擊傷害":18},"fl":{},"nc":[]},{"id":"r_6_s0_emblem_151","name":"權能","orig":"權能的刻印","slot":"emblem","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","冷卻","恢復輔助"],"effect":"恢復隊友體力時，目標和自身的攻擊力12秒內 +13%。同時恢復兩名以上時，該效果僅對其中一名恢復對象生效。（冷卻9秒）","fullText":"恢復隊友體力時，目標和自身的攻擊力12秒期間增加13%。\n同時恢復兩名以上時，該效果僅對其中一名恢復對象生效。(冷卻時間:9秒)","st":{},"mx":{"攻擊力":13},"fl":{},"nc":[]},{"id":"r_6_s0_emblem_152","name":"狂暴+","orig":"狂暴的刻印+","slot":"emblem","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","無防備"],"effect":"破防傷害 +30%，無防備傷害 +18%","fullText":"對敵人造成的破防傷害增加30%，無防備傷害增加18%。","st":{"中斷傷害":30,"無防備傷害":18},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_emblem_153","name":"睿智","orig":"睿智的刻印","slot":"emblem","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["冷卻"],"effect":"所有技能的冷卻 −18%","fullText":"所有技能的冷卻時間減少18%。","st":{"冷卻時間減少":18},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_emblem_154","name":"俐落+","orig":"矯健的刻印+","slot":"emblem","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","連擊","強擊","冷卻"],"effect":"強擊命中時，5秒內連擊傷害 +18%。（冷卻10秒）","fullText":"強擊命中時，5秒期間對敵人造成的連擊傷害增加18%。(冷卻時間:10秒)","st":{},"mx":{"連擊傷害":18},"fl":{},"nc":[]},{"id":"r_6_s0_emblem_155","name":"絢爛","orig":"絢爛的刻印","slot":"emblem","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","暴擊率","暴擊傷害"],"effect":"暴擊機率 +10%，暴擊傷害 +30%","fullText":"暴擊機率增加10%，對敵人造成的暴擊傷害增加30%。","st":{"暴擊傷害":30,"暴擊率":10},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_156","name":"凜冽寒冬","orig":"凜冽寒冬的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","強擊","冷卻"],"effect":"強擊命中時造成420的冰凍，10秒內移動速度 −50%，攻擊力 −10%。（冷卻3秒）","fullText":"強擊命中時造成420的持續傷害：冰凍，10秒期間移動速度減少50%，攻擊力減少10%。(冷卻時間:3秒)","st":{},"mx":{},"fl":{},"nc":["敵人攻擊力 −10%、緩速"]},{"id":"r_6_s0_weapon_157","name":"千把劍","orig":"千把劍的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"使用劍類職業達成職業等級40 時，攻擊力每次 +4%，最多6層。(所有職業皆可使用，根據角色達成的職業等級資訊適用效果)","fullText":"使用劍類職業達成職業等級40 時，攻擊力每次增加4%，該效果最多可疊加6 次。(所有職業皆可使用，根據角色達成的職業等級資訊適用效果)","st":{},"mx":{"攻擊力":24},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_158","name":"千錘百鍊","orig":"千錘百鍊的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"裝備強化至 +10 時，攻擊力 +12%。強化至 +15 時額外 +8%","fullText":"裝備強化至 +10 時，攻擊力增加12%。強化至 +15 時額外增加8%。","st":{},"mx":{"攻擊力":20},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_159","name":"千錘百鍊（原型）","orig":"原型：千錘百鍊的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"裝備強化至 +10 時，攻擊力 +12%。強化至 +15 時額外 +8%","fullText":"裝備強化至 +10 時，攻擊力增加12%。強化至 +15 時額外增加8%。","st":{},"mx":{"攻擊力":20},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_160","name":"古劍鬥士","orig":"古劍鬥士的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"受到敵人傷害時，6秒內攻擊力每次 +4%，最多6層","fullText":"受到敵人傷害時，6秒期間攻擊力每次增加4%，該效果最多可疊加6 次。","st":{},"mx":{"攻擊力":24},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_161","name":"席捲狂風","orig":"席捲狂風的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"普攻時，6秒內攻擊力每次 +4%，最多6層","fullText":"基本攻擊時，6秒期間攻擊力每次增加4%，該效果最多可疊加6 次。","st":{},"mx":{"攻擊力":24},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_162","name":"席捲狂風（原型）","orig":"原型：席捲狂風的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"普攻時，6秒內攻擊力每次 +4%，最多6層","fullText":"基本攻擊時，6秒期間攻擊力每次增加4%，該效果最多可疊加6 次。","st":{},"mx":{"攻擊力":24},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_163","name":"扭曲之刃","orig":"扭曲之刃的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","持續傷害"],"effect":"使用技能時，下次普攻對敵人周圍 3m 範圍內的所有敵人造成760的絕望","fullText":"使用技能時，下次基本攻擊對敵人周圍 3m 範圍內的所有敵人造成760的持續傷害：絕望。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_164","name":"扭曲之刃（原型）","orig":"原型：扭曲之刃的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","持續傷害"],"effect":"使用技能時，下次普攻對敵人周圍 3m 範圍內的所有敵人造成760的絕望","fullText":"使用技能時，下次基本攻擊對敵人周圍 3m 範圍內的所有敵人造成760的持續傷害：絕望。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_165","name":"明暗","orig":"明暗的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","冷卻"],"effect":"命中時，35% 機率造成940的審判或絕望。(冷卻:各10秒)","fullText":"攻擊命中時，35% 機率造成940的持續傷害：審判或絕望。(冷卻時間:各10秒)","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_166","name":"決鬥+","orig":"決鬥的刻印+","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":true,"tags":["攻擊力","增傷","連擊"],"effect":"攻擊力 +18%，多重打擊傷害 −6%","fullText":"攻擊力增加18%，多重打擊傷害減少6%。","st":{"攻擊力":18},"mx":{},"fl":{"多段攻擊傷害":-6},"nc":[]},{"id":"r_6_s0_weapon_167","name":"活體雷霆","orig":"活體雷霆的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","強擊","冷卻"],"effect":"使用強擊技能時，6秒內普攻額外造成170的觸電。（冷卻10秒）","fullText":"使用強擊技能時，6秒期間基本攻擊額外造成170的持續傷害：觸電。(冷卻時間:10秒)","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_168","name":"激怒+","orig":"激怒的刻印+","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"每10秒，3秒內攻擊力 +36%","fullText":"每10秒，3秒期間內攻擊力增加36%。","st":{},"mx":{"攻擊力":36},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_169","name":"激戰+","orig":"激戰的刻印+","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"自身周圍 5m 範圍內敵人數量越多，傷害最多 +18%","fullText":"自身周圍 5m 範圍內敵人數量越多，對敵人造成的傷害最多增加18%。","st":{},"mx":{"對敵傷害":18},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_170","name":"燃燒餘燼","orig":"燃燒餘燼的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","連擊","冷卻"],"effect":"使用連擊技能時，6秒內普攻額外周圍最多 4 名敵人造成130的灼傷。（冷卻10秒）","fullText":"使用連擊技能時，6秒期間基本攻擊額外對目標周圍最多 4 名敵人造成130的持續傷害：灼傷。(冷卻時間:10秒)","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_171","name":"爆裂","orig":"爆裂的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","持續傷害","無防備","冷卻"],"effect":"暴擊命中時，造成560的創傷，並賦予護甲破壞，10秒內受到傷害 +10%。護甲破壞效果不重複適用。（冷卻3秒）","fullText":"暴擊命中時，對目標造成560的持續傷害：創傷，並賦予弱化效果：護甲破壞，10秒期間受到傷害增加10%。護甲破壞效果不重複適用。(冷卻時間:3秒)","st":{},"mx":{},"fl":{},"nc":["敵人受到傷害 +10%（護甲破壞）"]},{"id":"r_6_s0_weapon_172","name":"爆裂（原型）","orig":"原型：爆裂的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","持續傷害","無防備","冷卻"],"effect":"暴擊命中時，造成560的創傷，並賦予護甲破壞，10秒內受到傷害 +10%。護甲破壞效果不重複適用。（冷卻3秒）","fullText":"暴擊命中時，對目標造成560的持續傷害：創傷，並賦予弱化效果：護甲破壞，10秒期間受到傷害增加10%。護甲破壞效果不重複適用。(冷卻時間:3秒)","st":{},"mx":{},"fl":{},"nc":["敵人受到傷害 +10%（護甲破壞）"]},{"id":"r_6_s0_weapon_173","name":"疫病+","orig":"疫病的刻印+","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害"],"effect":"命中時，賦予5秒的腐敗。持有該效果的敵人死亡時，對周圍所有敵人造成1160的中毒","fullText":"攻擊命中時，對目標賦予5秒的弱化效果：腐敗。持有該效果的敵人死亡時，對周圍所有敵人造成1160的持續傷害：中毒。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_174","name":"疾風+","orig":"疾風的刻印+","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["冷卻"],"effect":"每對同一目標攻擊3次時，產生衝擊波，周圍的敵人造成580的傷害。（冷卻1秒）","fullText":"每對同一目標攻擊3次時，產生衝擊波，對目標周圍的敵人造成580的傷害。(冷卻時間：1秒)","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_175","name":"盲目憤怒","orig":"盲目憤怒的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","連擊"],"effect":"連擊命中時，造成的傷害 +2%，最多12層。非連擊命中時，效果立即解除","fullText":"連擊命中時，造成的傷害增加2%，該效果最多可疊加12次。非連擊攻擊命中時，效果立即解除。","st":{},"mx":{"對敵傷害":24},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_176","name":"盲目憤怒（原型）","orig":"原型：盲目憤怒的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","連擊"],"effect":"連擊命中時，造成的傷害 +2%，最多12層。非連擊命中時，效果立即解除","fullText":"連擊命中時，造成的傷害增加2%，該效果最多可疊加12次。非連擊攻擊命中時，效果立即解除。","st":{},"mx":{"對敵傷害":24},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_177","name":"緋紅水晶","orig":"緋紅水晶","slot":"weapon","star":6,"rarity":"獨特","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害"],"effect":"使用水晶之刃技能的最後攻擊時，噴出紅色霜氣對前方敵人造成2530的冰凍","fullText":"使用水晶之刃技能的最後攻擊時，噴出紅色霜氣對前方敵人造成2530的持續傷害：冰凍。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_178","name":"翻湧迷霧","orig":"翻湧迷霧的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"戰鬥中，每2秒攻擊力每次 +6%，最多4層。受到傷害時效果重置","fullText":"戰鬥中，每2秒攻擊力每次增加6%，該效果最多可疊加4次。受到傷害時效果重置。","st":{},"mx":{"攻擊力":24},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_179","name":"苦惱","orig":"苦惱的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","冷卻"],"effect":"命中時，35% 機率造成630的中毒、創傷或恐懼。(冷卻:各10秒)","fullText":"攻擊命中時，35% 機率造成630的持續傷害：中毒、創傷或恐懼。(冷卻時間:各10秒)","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_180","name":"荊棘藤蔓","orig":"荊棘藤蔓的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"受到傷害和造成的傷害都 +25%","fullText":"受到傷害和造成的傷害都增加25%。","st":{"受到傷害增加":25,"對敵傷害":25},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_181","name":"荊棘藤蔓（原型）","orig":"原型：荊棘藤蔓的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"受到傷害和造成的傷害都 +25%","fullText":"受到傷害和造成的傷害都增加25%。","st":{"受到傷害增加":25,"對敵傷害":25},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_182","name":"調和","orig":"調和的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","冷卻"],"effect":"命中時，35% 機率造成630的灼傷、冰凍或觸電。(冷卻:各10秒)","fullText":"攻擊命中時，35% 機率造成630的持續傷害：灼傷、冰凍或觸電。(冷卻時間:各10秒)","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_183","name":"遺忘時代","orig":"遺忘時代的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","冷卻"],"effect":"【傷害 +25%，所有】的冷卻 +6%","fullText":"對敵人造成的傷害增加25%，所有技能的冷卻時間增加 6%。","st":{"冷卻時間減少":-6,"對敵傷害":25},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_184","name":"遺忘時代（原型）","orig":"原型：遺忘時代的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","冷卻"],"effect":"【傷害 +25%，所有】的冷卻 +6%","fullText":"對敵人造成的傷害增加25%，所有技能的冷卻時間增加 6%。","st":{"冷卻時間減少":-6,"對敵傷害":25},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_185","name":"靈魂收割者","orig":"靈魂收割者的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","增傷","持續傷害","無防備"],"effect":"攻擊持有恐懼的敵人時，賦予護甲破壞，10秒內受到傷害 +10%。10秒內攻擊力 +10%，最多2層。護甲破壞效果不重複適用","fullText":"攻擊持有持續傷害：恐懼的敵人時，對目標賦予弱化效果：護甲破壞，10秒期間受到傷害增加10%。此外，10秒期間內攻擊力增加10%，該效果最多可疊加2次。護甲破壞效果不重複適用。","st":{},"mx":{"攻擊力":20},"fl":{},"nc":["敵人受到傷害 +10%（護甲破壞）"]},{"id":"r_6_s0_weapon_186","name":"驚異+","orig":"驚異的刻印+","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["冷卻"],"effect":"普攻命中時，所有技能的冷卻 −8%","fullText":"基本攻擊命中時，所有技能的冷卻時間減少8%。","st":{},"mx":{},"fl":{},"nc":["普攻命中時減少技能冷卻 8%"]},{"id":"r_6_s0_weapon_187","name":"驚異+（原型）","orig":"原型：驚異的刻印+","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["冷卻"],"effect":"普攻命中時，所有技能的冷卻 −8%","fullText":"基本攻擊命中時，所有技能的冷卻時間減少8%。","st":{},"mx":{},"fl":{},"nc":["普攻命中時減少技能冷卻 8%"]},{"id":"r_6_s0_weapon_188","name":"魔法探究者","orig":"魔法探究者的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"使用輔助、生存技能時，7秒內傷害 +7%。最多3層。輔助、生存技能的傷害量 +5%","fullText":"使用輔助、生存技能時，7秒期間對敵人造成的傷害增加7%。該效果最多可疊加3次。此外，輔助、生存技能的傷害量增加 5%。","st":{"輔助生存技能傷害":5},"mx":{"對敵傷害":21},"fl":{},"nc":[]},{"id":"r_6_s0_weapon_189","name":"魔法探究者（原型）","orig":"原型：魔法探究者的刻印","slot":"weapon","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"使用輔助、生存技能時，7秒內傷害 +7%。最多3層。輔助、生存技能的傷害量 +5%","fullText":"使用輔助、生存技能時，7秒期間對敵人造成的傷害增加7%。該效果最多可疊加3次。此外，輔助、生存技能的傷害量增加 5%。","st":{"輔助生存技能傷害":5},"mx":{"對敵傷害":21},"fl":{},"nc":[]},{"id":"r_6_s0_armor_190","name":"不穩之力","orig":"不穩之力的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"使用強化消耗品時，20秒內傷害 +30%","fullText":"使用強化消耗品時，20秒內對敵人造成的傷害增加 30%。","st":{},"mx":{"對敵傷害":30},"fl":{},"nc":[]},{"id":"r_6_s0_armor_191","name":"乾涸之地","orig":"乾涸之地的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","追加打擊"],"effect":"持有資源低於 50% 時，傷害 +9%，追加打擊機率 +6%","fullText":"持有資源低於 50% 時，對敵人造成的傷害增加9%，追加打擊機率增加6%。","st":{},"mx":{"對敵傷害":9,"技能追加打擊":6,"普攻追加打擊":6},"fl":{},"nc":[]},{"id":"r_6_s0_armor_192","name":"亂鬥+","orig":"亂鬥的刻印+","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["生存"],"effect":"自身周圍 5m 範圍內敵人數量越多，受到敵人的傷害最多 −15%","fullText":"自身周圍 5m 範圍內敵人數量越多，受到敵人的傷害最多減少15%。","st":{},"mx":{"受到傷害減少":15},"fl":{},"nc":[]},{"id":"r_6_s0_armor_193","name":"侵蝕+","orig":"侵蝕的刻印+","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","冷卻"],"effect":"攻擊持有絕望的敵人時，根據自身賦予的弱化效果數量造成416/520/780的傷害。（冷卻5秒）","fullText":"攻擊持有持續傷害：絕望的敵人時，根據自身賦予的弱化效果數量造成416/520/780的傷害。(冷卻時間:5秒)","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_armor_194","name":"傭兵王","orig":"傭兵王的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","生存"],"effect":"自身周圍 5m 範圍內敵人數量越多，傷害最多 +12%，受到傷害最多 −6%","fullText":"自身周圍 5m 範圍內敵人數量越多，對敵人造成的傷害最多增加12%，受到傷害最多減少6%。","st":{},"mx":{"受到傷害減少":6,"對敵傷害":12},"fl":{},"nc":[]},{"id":"r_6_s0_armor_195","name":"傭兵王（原型）","orig":"原型：傭兵王的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","生存"],"effect":"自身周圍 5m 範圍內敵人數量越多，傷害最多 +12%，受到傷害最多 −6%","fullText":"自身周圍 5m 範圍內敵人數量越多，對敵人造成的傷害最多增加12%，受到傷害最多減少6%。","st":{},"mx":{"受到傷害減少":6,"對敵傷害":12},"fl":{},"nc":[]},{"id":"r_6_s0_armor_196","name":"傾盆烈焰","orig":"傾盆烈焰的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["冷卻"],"effect":"命中時，向目標發射火球，造成320的傷害，並生成5秒的火焰區域。火焰區域每1秒造成175的傷害。持有燃燒之心的刻印時，將發射共3顆火球。（冷卻10秒）","fullText":"攻擊命中時，向目標發射火球，造成320的傷害，並生成持續5秒的火焰區域。火焰區域每1秒造成175的傷害。持有燃燒之心的刻印時，將發射共3顆火球。(冷卻時間:10秒)","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_armor_197","name":"元素術士","orig":"元素術士的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","持續傷害","冷卻"],"effect":"攻擊持有灼傷、冰凍、觸電的敵人時，9秒內攻擊力 +3.5%。(冷卻:各10秒)","fullText":"攻擊持有持續傷害：灼傷、冰凍、觸電的敵人時，9秒期間內攻擊力增加 3.5%。(冷卻時間:各10秒)","st":{},"mx":{"攻擊力":10.5},"fl":{},"nc":[]},{"id":"r_6_s0_armor_198","name":"元素術士（原型）","orig":"原型：元素術士的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","持續傷害","冷卻"],"effect":"攻擊持有灼傷、冰凍、觸電的敵人時，9秒內攻擊力 +3.5%。(冷卻:各10秒)","fullText":"攻擊持有持續傷害：灼傷、冰凍、觸電的敵人時，9秒期間內攻擊力增加 3.5%。(冷卻時間:各10秒)","st":{},"mx":{"攻擊力":10.5},"fl":{},"nc":[]},{"id":"r_6_s0_armor_199","name":"兇暴意志","orig":"兇暴意志的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["冷卻","絕招"],"effect":"受到敵人傷害時，35% 機率獲得9點絕招量條。（冷卻3秒）","fullText":"受到敵人傷害時，35% 機率獲得9點絕招量條。(冷卻時間:3秒)","st":{},"mx":{},"fl":{},"nc":["受擊時獲得絕招量條"]},{"id":"r_6_s0_armor_200","name":"共鳴水晶","orig":"共鳴水晶的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"戰鬥中，每1秒獲得共鳴，傷害 +2%。最多12層，疊加至12次時，疊加數會逐漸減少直至全部失去。若存在持有毀滅烙印的敵人，每層疊加傷害額外 +0.6%","fullText":"戰鬥中，每1秒獲得強化效果:共鳴，對敵人造成的傷害增加2%。該效果最多可疊加12次，疊加至12次時，疊加數會逐漸減少直至全部失去。若存在持有弱化效果:毀滅烙印的敵人，每層疊加傷害額外增加 0.6%。","st":{},"mx":{"對敵傷害":24},"fl":{},"nc":["敵人有毀滅烙印時每層額外 +0.6%"]},{"id":"r_6_s0_armor_201","name":"冰封+","orig":"冰封的刻印+","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","冷卻"],"effect":"攻擊持有冰凍的敵人時，5秒後造成520的追加傷害。（冷卻5秒）","fullText":"攻擊持有持續傷害：冰凍的敵人時，5秒後造成520的追加傷害。(冷卻時間:5秒)","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_armor_202","name":"冰封火苗","orig":"冰封火苗的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","冷卻"],"effect":"刻印於上衣時，普攻 30% 機率造成1250的灼傷。刻印於下著時，技能攻擊 30% 機率造成1250的冰凍。（冷卻10秒）","fullText":"刻印於上衣時，基本攻擊 30% 機率對目標造成1250的持續傷害：灼傷。\n刻印於下著時，技能攻擊 30% 機率對目標造成1250的持續傷害：冰凍。(冷卻時間:10秒)","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_armor_203","name":"冷酷勝負師","orig":"冷酷勝負師的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","持續傷害","無防備"],"effect":"對持有中毒、創傷的敵人傷害 +12%，對無防備的敵人造成的傷害 +5%。(盜賊系職業專用)","fullText":"對持有持續傷害：中毒、創傷的敵人造成的傷害增加12%，對無防備的敵人造成的傷害增加5%。(盜賊系職業專用)","st":{},"mx":{"對敵傷害":12,"無防備傷害":5},"fl":{},"nc":[]},{"id":"r_6_s0_armor_204","name":"冷酷勝負師（原型）","orig":"原型：冷酷勝負師的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","持續傷害","無防備"],"effect":"對持有中毒、創傷的敵人傷害 +12%，對無防備的敵人造成的傷害 +5%。(盜賊系職業專用)","fullText":"對持有持續傷害：中毒、創傷的敵人造成的傷害增加12%，對無防備的敵人造成的傷害增加5%。(盜賊系職業專用)","st":{},"mx":{"對敵傷害":12,"無防備傷害":5},"fl":{},"nc":[]},{"id":"r_6_s0_armor_205","name":"刀刃堡壘","orig":"刀刃堡壘的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","強擊"],"effect":"強擊命中時，造成該技能威力 20% 的創傷。(戰士系職業專用)","fullText":"強擊命中時，造成該技能威力 20% 的持續傷害：創傷。(戰士系職業專用)","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_armor_206","name":"刀刃堡壘（原型）","orig":"原型：刀刃堡壘的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","強擊"],"effect":"強擊命中時，造成該技能威力 20% 的創傷。(戰士系職業專用)","fullText":"強擊命中時，造成該技能威力 20% 的持續傷害：創傷。(戰士系職業專用)","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_armor_207","name":"初期+","orig":"初期的刻印+","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"戰鬥開始時，30秒內攻擊力 +20%","fullText":"戰鬥開始時，30秒期間內攻擊力增加20%。","st":{},"mx":{"攻擊力":20},"fl":{},"nc":[]},{"id":"r_6_s0_armor_208","name":"利斯塔的實戰用戰鬥靴","orig":"利斯塔的實戰用戰鬥靴","slot":"armor","star":6,"rarity":"獨特","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"移動開始時，4秒內攻擊力 +20%","fullText":"移動開始時，在4秒內攻擊力增加20%。","st":{},"mx":{"攻擊力":20},"fl":{},"nc":[]},{"id":"r_6_s0_armor_209","name":"劇痛+","orig":"劇痛的刻印+","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","持續傷害","冷卻"],"effect":"攻擊持有恐懼的敵人時，對敵人周圍 6m 內的敵人造成400的恐懼。（冷卻5秒）","fullText":"攻擊持有持續傷害：恐懼的敵人時，對敵人周圍 6m 內的敵人造成400的持續傷害：恐懼。(冷卻時間:5秒)","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_armor_210","name":"反作用","orig":"反作用的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["冷卻"],"effect":"受到傷害時，50% 機率對周圍 4m 半徑內所有敵人造成160傷害的衝擊波。（冷卻0.5秒）","fullText":"受到傷害時，50% 機率對周圍 4m 半徑內所有敵人造成160傷害的衝擊波。(冷卻時間:0.5秒)","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_armor_211","name":"吸血+","orig":"吸血的刻印+","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","持續傷害","冷卻"],"effect":"攻擊持有創傷的敵人時，8秒內攻擊力 +15%。（冷卻12秒）","fullText":"攻擊持有持續傷害：創傷的敵人時，8秒期間內攻擊力增加15%。(冷卻時間:12秒)","st":{},"mx":{"攻擊力":15},"fl":{},"nc":[]},{"id":"r_6_s0_armor_212","name":"均衡的守護者","orig":"均衡的守護者","slot":"armor","star":6,"rarity":"獨特","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","生存"],"effect":"攻擊力與防禦力 +12%","fullText":"攻擊力與防禦力增加12%。","st":{"攻擊力":12,"防禦力":12},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_armor_213","name":"寂靜之風","orig":"寂靜之風的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"周圍 3m 範圍內沒有敵人時，傷害 +13%。(弓手系職業專用)","fullText":"周圍 3m 範圍內沒有敵人時，對敵人造成的傷害增加13%。(弓手系職業專用)","st":{},"mx":{"對敵傷害":13},"fl":{},"nc":[]},{"id":"r_6_s0_armor_214","name":"寂靜之風（原型）","orig":"原型：寂靜之風的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"周圍 3m 範圍內沒有敵人時，傷害 +13%。(弓手系職業專用)","fullText":"周圍 3m 範圍內沒有敵人時，對敵人造成的傷害增加13%。(弓手系職業專用)","st":{},"mx":{"對敵傷害":13},"fl":{},"nc":[]},{"id":"r_6_s0_armor_215","name":"岩石巨人","orig":"岩石巨人的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","強擊"],"effect":"強擊命中時，攻擊力 +3%，最多3層。達到3 層時，消耗所有層數，5秒內攻擊力 +20%","fullText":"強擊命中時，攻擊力增加3%，該效果最多可疊加3次。達到3 層時，消耗所有層數，5秒期間內攻擊力增加20%。","st":{},"mx":{"攻擊力":20},"fl":{},"nc":[]},{"id":"r_6_s0_armor_216","name":"巨人之臂","orig":"巨人之臂的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","無防備","冷卻"],"effect":"命中時，及周圍 2.5m 內的敵人造成1040的傷害，並賦予護甲破壞，10秒內受到傷害 +10%，同時賦予破碎護甲。當破碎護甲效果結束時，若敵人身上有束縛之刃，則造成350的傷害。護甲破壞效果不可重複疊加。（冷卻10秒）","fullText":"攻擊命中時，對目標及周圍 2.5m 內的敵人造成1040的傷害，並賦予弱化效果:護甲破壞，在10秒內受到傷害增加10%，同時賦予破碎護甲。當破碎護甲效果結束時，若敵人身上有弱化效果:束縛之刃，則造成350的傷害。護甲破壞效果不可重複疊加。(冷卻時間:10秒)","st":{},"mx":{},"fl":{},"nc":["敵人受到傷害 +10%（護甲破壞）"]},{"id":"r_6_s0_armor_217","name":"平原流浪者","orig":"平原流浪者的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"使用移動技能時，10秒內傷害 +12%，移動速度 +30%","fullText":"使用移動技能時，10秒期間對敵人造成的傷害增加12%，移動速度增加30%。","st":{},"mx":{"對敵傷害":12,"移動速度":30},"fl":{},"nc":[]},{"id":"r_6_s0_armor_218","name":"惡夢的撫觸","orig":"惡夢的撫觸","slot":"armor","star":6,"rarity":"獨特","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["無防備","冷卻"],"effect":"命中無防備狀態的攻擊時，於目標位置生成花瓣旋風，於2秒內每0.5秒造成200的傷害。（冷卻2秒）","fullText":"命中無防備狀態的攻擊時，於目標位置生成花瓣旋風，於2秒內每0.5秒造成200的傷害。(冷卻時間：2秒)","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_armor_219","name":"戰慄樂想","orig":"戰慄樂想的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"組隊遊戲時攻擊力 +12%。(吟遊詩人系職業專用)","fullText":"組隊遊戲時攻擊力增加12%。(吟遊詩人系職業專用)","st":{},"mx":{"攻擊力":12},"fl":{},"nc":[]},{"id":"r_6_s0_armor_220","name":"戰慄樂想（原型）","orig":"原型：戰慄樂想的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"組隊遊戲時攻擊力 +12%。(吟遊詩人系職業專用)","fullText":"組隊遊戲時攻擊力增加12%。(吟遊詩人系職業專用)","st":{},"mx":{"攻擊力":12},"fl":{},"nc":[]},{"id":"r_6_s0_armor_221","name":"暴風雲","orig":"暴風雲的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":[],"effect":"戰鬥中，每15秒對周圍半徑 8m 範圍內最多6名敵人降下雷擊，造成1610的傷害，並對各自周圍小範圍內的敵人造成200的傷害","fullText":"戰鬥中，每15秒對周圍半徑 8m 範圍內最多6名敵人降下雷擊，造成1610的傷害，並對各自周圍小範圍內的敵人造成200的傷害。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_armor_222","name":"極夜","orig":"極夜的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","冷卻"],"effect":"攻擊持有審判的敵人時，額外造成310的絕望。（冷卻3秒）","fullText":"攻擊持有持續傷害：審判的敵人時，額外造成310的持續傷害：絕望。(冷卻時間:3秒)","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_armor_223","name":"毀滅烙印","orig":"毀滅烙印的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"命中時，賦予目標毀滅烙印，每1秒造成90的闇影傷害，8秒。毀滅烙印只能賦予給單一目標。每當毀滅烙印結束時，下一個毀滅烙印的傷害量 +10%，最多10層。持有共鳴水晶的刻印時，將獲得初始5層疊加","fullText":"攻擊命中時，賦予目標弱化效果:毀滅烙印，每1秒造成90的闇影傷害，持續8秒。毀滅烙印只能賦予給單一目標。每當毀滅烙印結束時，下一個毀滅烙印的傷害量增加 10%，該效果最多可疊加10次。持有共鳴水晶的刻印時，將獲得初始5層疊加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_armor_224","name":"毒瘴","orig":"毒瘴的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","冷卻"],"effect":"命中時，在目標位置製造4秒的毒霧。毒霧每秒對 3m 範圍內的敵人造成100的中毒。（冷卻4秒）","fullText":"攻擊命中時，在目標位置製造持續4秒的毒霧。毒霧每秒對 3m 範圍內的敵人造成100的持續傷害：中毒。(冷卻時間:4秒)","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_armor_225","name":"永久凍土","orig":"永久凍土的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害"],"effect":"戰鬥中，每秒對周圍 4m 半徑內的敵人造成120的冰凍","fullText":"戰鬥中，每秒對周圍 4m 半徑內的敵人造成120的持續傷害：冰凍。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_armor_226","name":"流浪騎士","orig":"流浪騎士的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","恢復輔助","生存"],"effect":"挑釁敵人時，製造可吸收 5% 體力傷害的護盾，並對被挑釁的敵人造成380的恐懼和380的創傷","fullText":"挑釁敵人時，製造可吸收 5% 體力傷害的護盾，並對被挑釁的敵人造成380的持續傷害：恐懼和380的持續傷害：創傷。","st":{},"mx":{},"fl":{},"nc":["產生護盾"]},{"id":"r_6_s0_armor_227","name":"流浪騎士（原型）","orig":"原型：流浪騎士的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","恢復輔助","生存"],"effect":"挑釁敵人時，製造可吸收 5% 體力傷害的護盾，並對被挑釁的敵人造成380的恐懼和380的創傷","fullText":"挑釁敵人時，製造可吸收 5% 體力傷害的護盾，並對被挑釁的敵人造成380的持續傷害：恐懼和380的持續傷害：創傷。","st":{},"mx":{},"fl":{},"nc":["產生護盾"]},{"id":"r_6_s0_armor_228","name":"潛伏者的外殼","orig":"潛伏者的外殼","slot":"armor","star":6,"rarity":"獨特","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","持續傷害","生存"],"effect":"受到中毒的傷害 −75%，造成中毒的傷害 +30%","fullText":"受到持續傷害：中毒的傷害減少75%，造成持續傷害：中毒的傷害增加30%。","st":{"中毒傷害":30,"受到中毒傷害減少":75},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_armor_229","name":"濃縮魔力","orig":"濃縮魔力的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"持有資源低於50%時，攻擊力 +15%。(魔法師系職業專用)","fullText":"持有資源低於50%時，攻擊力增加15%。(魔法師系職業專用)","st":{},"mx":{"攻擊力":15},"fl":{},"nc":[]},{"id":"r_6_s0_armor_230","name":"濃縮魔力（原型）","orig":"原型：濃縮魔力的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"持有資源低於50%時，攻擊力 +15%。(魔法師系職業專用)","fullText":"持有資源低於50%時，攻擊力增加15%。(魔法師系職業專用)","st":{},"mx":{"攻擊力":15},"fl":{},"nc":[]},{"id":"r_6_s0_armor_231","name":"火炬","orig":"火炬的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["暴擊率","持續傷害","冷卻"],"effect":"攻擊持有灼傷的敵人時，5秒內暴擊機率 +10%。（冷卻3秒）","fullText":"攻擊持有持續傷害：灼傷的敵人時，5秒期間暴擊機率增加10%。(冷卻時間:3秒)","st":{},"mx":{"暴擊率":10},"fl":{},"nc":[]},{"id":"r_6_s0_armor_232","name":"火炬（原型）","orig":"原型：火炬的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["暴擊率","持續傷害","冷卻"],"effect":"攻擊持有灼傷的敵人時，5秒內暴擊機率 +10%。（冷卻3秒）","fullText":"攻擊持有持續傷害：灼傷的敵人時，5秒期間暴擊機率增加10%。(冷卻時間:3秒)","st":{},"mx":{"暴擊率":10},"fl":{},"nc":[]},{"id":"r_6_s0_armor_233","name":"無盡活力","orig":"無盡活力的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["追加打擊","冷卻","恢復輔助"],"effect":"追加命中時，恢復自身 1.3% 體力。（冷卻0.5秒）","fullText":"追加打擊命中時，恢復自身 1.3% 體力。(冷卻時間：0.5秒)","st":{},"mx":{},"fl":{},"nc":["恢復體力"]},{"id":"r_6_s0_armor_234","name":"燃燒之心","orig":"燃燒之心的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"戰鬥中，每5秒傷害 +1.2%，受到傷害 +0.4%。最多10層，持有傾盆烈焰的刻印時，受到傷害增加效果將轉換為受到傷害減少效果","fullText":"戰鬥中，每5秒對敵人造成的傷害增加1.2%，受到傷害增加0.4%。\n該效果最多可疊加10次，持有傾盆烈焰的刻印時，受到傷害增加效果將轉換為受到傷害減少效果。","st":{},"mx":{"受到傷害增加":4,"對敵傷害":12},"fl":{},"nc":["持有傾盆烈焰時受傷增加改為受傷減少"]},{"id":"r_6_s0_armor_235","name":"狂戰士的面甲","orig":"狂戰士的面甲","slot":"armor","star":6,"rarity":"獨特","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","攻擊速度","技能速度"],"effect":"體力在50%以上時，每3秒受到最大體力3%的傷害，並使傷害、移動速度、攻速、施法及蓄力速度、技能使用速度 +15%","fullText":"體力在50%以上時，每3秒受到最大體力3%的傷害，並使對敵人造成的傷害、移動速度、攻擊速度、施法及蓄力速度、技能使用速度增加15%。","st":{},"mx":{"對敵傷害":15,"技能使用速度":15,"攻擊速度":15,"施法蓄力速度":15,"移動速度":15},"fl":{},"nc":[]},{"id":"r_6_s0_armor_236","name":"狙擊+","orig":"狙擊的刻印+","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"3秒內若未移動，攻擊力 +15%","fullText":"3秒期間若未移動，攻擊力增加15%。","st":{},"mx":{"攻擊力":15},"fl":{},"nc":[]},{"id":"r_6_s0_armor_237","name":"狙擊+（原型）","orig":"原型：狙擊的刻印+","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"3秒內若未移動，攻擊力 +15%","fullText":"3秒期間若未移動，攻擊力增加15%。","st":{},"mx":{"攻擊力":15},"fl":{},"nc":[]},{"id":"r_6_s0_armor_238","name":"猛烈驟雨","orig":"猛烈驟雨的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","絕招"],"effect":"使用絕招時，15秒內傷害 +30%","fullText":"使用絕招時，15秒期間對敵人造成的傷害增加30%。","st":{},"mx":{"對敵傷害":30},"fl":{},"nc":[]},{"id":"r_6_s0_armor_239","name":"生命+","orig":"生命的刻印+","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["恢復輔助","生存"],"effect":"受到敵人傷害時，10秒內防禦力 +0.5%，並總共恢復0.4%體力。最多10層","fullText":"受到敵人傷害時，10秒內防禦力增加0.5%，並總共恢復0.4%體力。該效果最多可疊加10次。","st":{},"mx":{"防禦力":5},"fl":{},"nc":["恢復體力"]},{"id":"r_6_s0_armor_240","name":"生存本能","orig":"生存本能的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["無防備","生存"],"effect":"被敵人攻擊破防時，6秒內受到傷害 −30%","fullText":"被敵人攻擊破防時，6秒期間受到傷害減少30%。","st":{},"mx":{"受到傷害減少":30},"fl":{},"nc":[]},{"id":"r_6_s0_armor_241","name":"碎冰","orig":"碎冰的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","追加打擊","冷卻"],"effect":"攻擊持有冰凍的敵人時，5秒內追加打擊機率 +10%。（冷卻3秒）","fullText":"攻擊持有持續傷害：冰凍的敵人時，5秒期間追加打擊機率增加10%。(冷卻時間:3秒)","st":{},"mx":{"技能追加打擊":10},"fl":{},"nc":[]},{"id":"r_6_s0_armor_242","name":"碎冰（原型）","orig":"原型：碎冰的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","追加打擊","冷卻"],"effect":"攻擊持有冰凍的敵人時，5秒內追加打擊機率 +10%。（冷卻3秒）","fullText":"攻擊持有持續傷害：冰凍的敵人時，5秒期間追加打擊機率增加10%。(冷卻時間:3秒)","st":{},"mx":{"技能追加打擊":10},"fl":{},"nc":[]},{"id":"r_6_s0_armor_243","name":"神聖修養","orig":"神聖修養的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","恢復輔助"],"effect":"使用輔助技能時，10秒內攻擊力和對隊友的治癒量各 +4%，最多3層。(治癒師系職業專用)","fullText":"使用輔助技能時，10秒期間攻擊力和對隊友的治癒量各增加4%，該效果最多可疊加3次。(治癒師系職業專用)","st":{},"mx":{"攻擊力":12,"治癒量":12},"fl":{},"nc":[]},{"id":"r_6_s0_armor_244","name":"神聖修養（原型）","orig":"原型：神聖修養的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","恢復輔助"],"effect":"使用輔助技能時，10秒內攻擊力和對隊友的治癒量各 +4%，最多3層。(治癒師系職業專用)","fullText":"使用輔助技能時，10秒期間攻擊力和對隊友的治癒量各增加4%，該效果最多可疊加3次。(治癒師系職業專用)","st":{},"mx":{"攻擊力":12,"治癒量":12},"fl":{},"nc":[]},{"id":"r_6_s0_armor_245","name":"祭品+","orig":"祭品的刻印+","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","冷卻","恢復輔助"],"effect":"攻擊持有審判的敵人時，恢復1.8%最大生命值體力。（冷卻5秒）","fullText":"攻擊持有持續傷害：審判的敵人時，恢復1.8%最大生命值體力。(冷卻時間:5秒)","st":{},"mx":{},"fl":{},"nc":["恢復體力"]},{"id":"r_6_s0_armor_246","name":"穩定+","orig":"穩定的刻印+","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"體力在75%以上時，攻擊力 +11%","fullText":"體力在75%以上時，攻擊力增加11%。","st":{},"mx":{"攻擊力":11},"fl":{},"nc":[]},{"id":"r_6_s0_armor_247","name":"穩定+（原型）","orig":"原型：穩定的刻印+","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"體力在75%以上時，攻擊力 +11%","fullText":"體力在75%以上時，攻擊力增加11%。","st":{},"mx":{"攻擊力":11},"fl":{},"nc":[]},{"id":"r_6_s0_armor_248","name":"紅色盟約","orig":"紅色盟約的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","冷卻"],"effect":"命中時，在自身位置製造10秒的魔力符文。站在符文上時攻擊力 +18%。（冷卻15秒）","fullText":"攻擊命中時，在自身位置製造持續10秒的魔力符文。站在符文上時攻擊力增加18%。(冷卻時間:15秒)","st":{},"mx":{"攻擊力":18},"fl":{},"nc":[]},{"id":"r_6_s0_armor_249","name":"茉麗安的恩寵","orig":"茉麗安的恩寵","slot":"armor","star":6,"rarity":"獨特","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","冷卻","恢復輔助","生存"],"effect":"攻擊力 +12% 可抵擋1次使角色陷入無法行動的攻擊，並大量恢復體力。（冷卻180秒） 無法防止超過最大體力2倍的傷害","fullText":"攻擊力 +12%\n可抵擋1次使角色陷入無法行動的攻擊，並大量恢復體力。(冷卻時間:180秒)\n無法防止超過最大體力2倍的傷害。","st":{"攻擊力":12},"mx":{},"fl":{},"nc":["抵抗一次無法行動並大量恢復體力"]},{"id":"r_6_s0_armor_250","name":"衰弱+","orig":"衰弱的刻印+","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","冷卻"],"effect":"攻擊持有中毒的敵人時，造成520的追加傷害。（冷卻5秒）","fullText":"攻擊持有持續傷害：中毒的敵人時，造成520的追加傷害。(冷卻時間:5秒)","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_armor_251","name":"要塞+","orig":"要塞的刻印+","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["生存"],"effect":"體力在75%以上時，受到敵人的傷害 −10%","fullText":"體力在75%以上時，受到敵人的傷害減少10%。","st":{},"mx":{"受到傷害減少":10},"fl":{},"nc":[]},{"id":"r_6_s0_armor_252","name":"超自然+","orig":"超自然的刻印+","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["技能速度"],"effect":"使用技能或普攻時，55%機率5秒內施法蓄力 +25%","fullText":"使用技能或基本攻擊時，55%機率5秒期間施法及蓄力速度增加25%。","st":{},"mx":{"施法蓄力速度":25},"fl":{},"nc":[]},{"id":"r_6_s0_armor_253","name":"超自然+（原型）","orig":"原型：超自然的刻印+","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["技能速度"],"effect":"使用技能或普攻時，55%機率5秒內施法蓄力 +25%","fullText":"使用技能或基本攻擊時，55%機率5秒期間施法及蓄力速度增加25%。","st":{},"mx":{"施法蓄力速度":25},"fl":{},"nc":[]},{"id":"r_6_s0_armor_254","name":"連勝","orig":"連勝的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","冷卻"],"effect":"終結命中時，下次攻擊周圍 3m 範圍內的敵人造成傷害量 30% 的創傷。（冷卻1秒）","fullText":"終結攻擊命中時，下次攻擊對目標周圍 3m 範圍內的敵人造成傷害量 30% 的持續傷害：創傷。(冷卻時間:1秒)","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_armor_255","name":"過載","orig":"過載的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","絕招"],"effect":"使用絕招時，10秒內每秒對周圍敵人造成480的觸電","fullText":"使用絕招時，10秒期間每秒對周圍敵人造成480的持續傷害：觸電。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_armor_256","name":"銀色尖塔","orig":"銀色尖塔的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","冷卻","恢復輔助"],"effect":"恢復隊友體力時，15秒內傷害 +5%。最多3層。（冷卻5秒）","fullText":"恢復隊友體力時，15秒期間對敵人造成的傷害增加5%。該效果最多可疊加3次。(冷卻時間:5秒)","st":{},"mx":{"對敵傷害":15},"fl":{},"nc":[]},{"id":"r_6_s0_armor_257","name":"防護+","orig":"防護的刻印+","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","生存"],"effect":"受到的持續傷害 −20%","fullText":"受到的持續傷害減少20%。","st":{"受到持續傷害減少":20},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_armor_258","name":"陰影逼近","orig":"陰影逼近的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","持續傷害","連擊","冷卻"],"effect":"連擊命中時，造成55的絕望，10秒內傷害 +3%。最多3層。（冷卻0.5秒）","fullText":"連擊命中時，對目標造成55的持續傷害：絕望，10秒期間對敵人造成的傷害增加3%。該效果最多可疊加3次。(冷卻時間:0.5秒)","st":{},"mx":{"對敵傷害":9},"fl":{},"nc":[]},{"id":"r_6_s0_armor_259","name":"陰影逼近（原型）","orig":"原型：陰影逼近的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","持續傷害","連擊","冷卻"],"effect":"連擊命中時，造成55的絕望，10秒內傷害 +3%。最多3層。（冷卻0.5秒）","fullText":"連擊命中時，對目標造成55的持續傷害：絕望，10秒期間對敵人造成的傷害增加3%。該效果最多可疊加3次。(冷卻時間:0.5秒)","st":{},"mx":{"對敵傷害":9},"fl":{},"nc":[]},{"id":"r_6_s0_armor_260","name":"陰險一擊","orig":"陰險一擊的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"迎擊命中時，4秒內攻擊力 +24%","fullText":"迎擊攻擊命中時，4秒期間內攻擊力增加24%。","st":{},"mx":{"攻擊力":24},"fl":{},"nc":[]},{"id":"r_6_s0_armor_261","name":"陰險一擊（原型）","orig":"原型：陰險一擊的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"迎擊命中時，4秒內攻擊力 +24%","fullText":"迎擊攻擊命中時，4秒期間內攻擊力增加24%。","st":{},"mx":{"攻擊力":24},"fl":{},"nc":[]},{"id":"r_6_s0_armor_262","name":"領悟","orig":"領悟的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"職業等級達到40以上時攻擊力 +6%，職業等級達到65以上時額外 +4%","fullText":"職業等級達到40以上時攻擊力增加6%，職業等級達到65以上時額外增加4%。","st":{},"mx":{"攻擊力":10},"fl":{},"nc":[]},{"id":"r_6_s0_armor_263","name":"領悟（原型）","orig":"原型：領悟的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"職業等級達到40以上時攻擊力 +6%，職業等級達到65以上時額外 +4%","fullText":"職業等級達到40以上時攻擊力增加6%，職業等級達到65以上時額外增加4%。","st":{},"mx":{"攻擊力":10},"fl":{},"nc":[]},{"id":"r_6_s0_armor_264","name":"風暴+","orig":"風暴的刻印+","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["無防備","攻擊速度","技能速度"],"effect":"命中無防備狀態的敵人時，5秒內技能使用速度和攻速 +40%","fullText":"命中無防備狀態的敵人時，5秒期間技能使用速度和攻擊速度增加40%。","st":{},"mx":{"技能使用速度":40,"攻擊速度":40},"fl":{},"nc":[]},{"id":"r_6_s0_armor_265","name":"飢渴之刃","orig":"飢渴之刃的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","冷卻"],"effect":"攻擊時對前方敵人造成380的傷害及350的創傷，並賦予束縛之刃，使移動速度 −30%。對持有破碎護甲的目標造成兩倍的直接傷害。（冷卻8秒）","fullText":"攻擊時對前方敵人造成380的傷害及350的持續傷害：創傷，並賦予弱化效果：束縛之刃，使移動速度降低30%。\n對持有弱化效果：破碎護甲的目標造成兩倍的直接傷害。\n(冷卻時間:8秒)","st":{},"mx":{},"fl":{},"nc":["敵人緩速"]},{"id":"r_6_s0_armor_266","name":"魔力激流","orig":"魔力激流的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"每次使用技能時，5秒內攻擊力 +3.5%，最多4層","fullText":"每次使用技能時，5秒期間內攻擊力增加 3.5%，該效果最多可疊加4次。","st":{},"mx":{"攻擊力":14},"fl":{},"nc":[]},{"id":"r_6_s0_armor_267","name":"黑色火焰","orig":"黑色火焰的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["持續傷害","冷卻"],"effect":"交叉迎擊命中時，對 3m 範圍內的敵人造成680的灼傷。迎擊攻擊時造成870的恐懼。(冷卻:各3秒)","fullText":"交叉迎擊命中時，對 3m 範圍內的敵人造成680的持續傷害：灼傷。迎擊攻擊時，對目標造成870的持續傷害：恐懼。(冷卻時間:各3秒)","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_armor_268","name":"黑色誓約","orig":"黑色誓約的刻印","slot":"armor","star":6,"rarity":"傳說","season":"S0","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["冷卻","生存"],"effect":"命中時，在自身位置製造10秒的保護符文。站在符文上時受到傷害 −18%。（冷卻15秒）","fullText":"攻擊命中時，在自身位置製造持續10秒的保護符文。站在符文上時受到傷害減少18%。(冷卻時間:15秒)","st":{},"mx":{"受到傷害減少":18},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_269","name":"一閃+","orig":"日閃的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"劍術士","jobId":"swordmaster","skillSlot":"劍術士主動技能：5","hasDefect":false,"tags":["增傷","冷卻"],"effect":"【看破】 使用看破時，不再受到對手動作的影響，立即攻擊對手。進入集中狀態時，看破的冷卻立即重置。超越：每階段最終傷害 +1.5%","fullText":"對劍術士的看破技能進行變化。\n使用看破時，不再受到對手動作的影響，立即攻擊對手。\n此外，進入集中狀態時，看破的冷卻時間立即重置。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_270","name":"二重奏+","orig":"二重奏的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"樂師","jobId":"musician","skillSlot":"樂師主動技能：4","hasDefect":false,"tags":["增傷","冷卻"],"effect":"【技巧：漸強】 冷卻小幅增加，但最大疊層數增加1。超越：每階段最終傷害 +1.5%","fullText":"對樂師的技巧：漸強技能進行變化。\n冷卻時間小幅增加，但最大疊層數增加1。\n超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_271","name":"來臨+","orig":"來臨的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"舞者","jobId":"dancer","skillSlot":"舞者主動技能：3","hasDefect":false,"tags":["增傷","冷卻"],"effect":"【前進步】 根據前進步移動的距離，按比例減少冷卻。超越：每階段最終傷害 +1.5%","fullText":"對舞者的前進步技能產生變化。\n根據前進步移動的距離，按比例減少冷卻時間。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_272","name":"凶星+","orig":"兇星的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"樂師","jobId":"musician","skillSlot":"樂師主動技能：3","hasDefect":false,"tags":["增傷"],"effect":"【演奏：星之奏鳴曲→演奏：混沌夜曲】 超越：每階段最終傷害 +1.5%","fullText":"將樂師的演奏：星之奏鳴曲技能替換為演奏：混沌夜曲。 超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_273","name":"光暈+","orig":"光暈的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"治癒師","jobId":"healer","skillSlot":"治癒師主動技能：5","hasDefect":false,"tags":["增傷","恢復輔助"],"effect":"【召喚輝光】 在與治癒師透過生命連結連接的目標位置召喚光之結晶體，一段時間內支援戰鬥。超越：每階段最終傷害 +1.5%","fullText":"對治癒師的召喚輝光技能進行變化。 在與治癒師透過生命連結連接的目標位置召喚光之結晶體，在一定時間內支援戰鬥。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_274","name":"光束+","orig":"光束的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"祭司","jobId":"priest","skillSlot":"祭司主動技能：5","hasDefect":false,"tags":["增傷"],"effect":"【聖矛→穿刺之光】 射出小型光之矛，貫穿直線上的所有敵人。超越：每階段最終傷害 +1.5%","fullText":"將祭司的聖矛技能替換為穿刺之光。 射出小型光之矛，貫穿直線上的所有敵人。 超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_275","name":"光輝+","orig":"光輝的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"修道士","jobId":"monk","skillSlot":"修道士主動技能：5","hasDefect":false,"tags":["增傷","冷卻"],"effect":"對修道士的化身技能進行變化。冷卻和持續時間大幅減少，化身啟用時會從修道士身上噴出強烈光芒，對周圍所有敵人造成傷害。超越：每階段最終傷害 +1.5%","fullText":"對修道士的化身技能進行變化。\n冷卻時間和持續時間大幅減少，化身啟用時會從修道士身上噴出強烈光芒，對周圍所有敵人造成傷害。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_276","name":"光輪+","orig":"光輪刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"治癒師","jobId":"healer","skillSlot":"治癒師主動技能：4","hasDefect":false,"tags":["增傷","恢復輔助"],"effect":"【防護】 使用技能時，圓形波動擴散開來，對周圍廣範圍的目標造成傷害或進行恢復，並賦予護盾和虛弱。超越：每階段最終傷害 +1.5%","fullText":"對治癒師的防護技能進行變化。\n使用技能時，圓形波動擴散開來，對周圍廣範圍的目標造成傷害或進行恢復，並賦予護盾和弱化效果：衰弱。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_277","name":"內傷+","orig":"內傷的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"長弓兵","jobId":"longbowman","skillSlot":"長弓兵主動技能：1","hasDefect":false,"tags":["增傷","持續傷害"],"effect":"【破殼者】 技能攻擊時追加造成創傷的內傷效果。超越：每階段最終傷害 +1.5%","fullText":"對長弓兵的破殼者技能進行變化。\n技能攻擊時額外施加會造成持續傷害：創傷的弱化效果：內傷。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_278","name":"共鳴+","orig":"共鳴的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"樂師","jobId":"musician","skillSlot":"樂師主動技能：1","hasDefect":false,"tags":["增傷","持續傷害"],"effect":"【演奏：琶音】 迷惑的持續傷害最多8層。超越：每階段最終傷害 +1.5%","fullText":"對樂師的演奏：琶音技能產生變化。\n弱化效果：迷惑的持續傷害最多可疊加8次。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_279","name":"冬+","orig":"冬的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"冰霜術士","jobId":"icemage","skillSlot":"冰霜術士主動技能：4","hasDefect":false,"tags":["增傷"],"effect":"【冰封領域】 一段時間內每秒傷害量都會增加。超越：每階段最終傷害 +1.5%","fullText":"對冰霜術士的冰封領域技能進行變化。\n在一定時間內每秒傷害量都會增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_280","name":"冰劍+","orig":"冰劍的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"冰霜術士","jobId":"icemage","skillSlot":"冰霜術士主動技能：1","hasDefect":false,"tags":["增傷"],"effect":"【水晶之刃】 每生成一定量的冰霜時獲得冰霜劍，當冰霜劍收集到一定數量以上時強化為水晶之劍。超越：每階段最終傷害 +1.5%","fullText":"對冰霜術士的水晶之刃技能進行變化。\n每生成一定量的冰霜時獲得冰霜劍，當冰霜劍收集到一定數量以上時強化為水晶之劍。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_281","name":"冰柱+","orig":"冰柱的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"冰霜術士","jobId":"icemage","skillSlot":"冰霜術士主動技能：3","hasDefect":false,"tags":["增傷","冷卻"],"effect":"【冰棘】 體力降至一定程度以下時，無需消耗資源和冷卻自動發動冰棘。超越：每階段最終傷害 +1.5%","fullText":"對冰霜術士的冰棘技能產生變化。\n體力降至一定程度以下時，無需消耗資源和冷卻時間自動發動冰棘。\n超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_282","name":"冰川+","orig":"冰河刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"冰霜術士","jobId":"icemage","skillSlot":"冰霜術士主動技能：4","hasDefect":false,"tags":["增傷","持續傷害"],"effect":"【冰封領域】 對受到冰封領域影響的目標，命中一定次數的冰霜術士技能或賦予冰結時，造成額外傷害並使其凍結。超越：每階段最終傷害 +1.5%","fullText":"對冰霜術士的冰封領域技能進行變化。\n對受到冰封領域影響的目標，命中一定次數的冰霜術士技能或賦予持續傷害：冰凍時，造成額外傷害並使其凍結。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_283","name":"前進+","orig":"前進的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"格鬥家","jobId":"fighter","skillSlot":"格鬥家主動技能：2","hasDefect":false,"tags":["增傷","連擊"],"effect":"【衝擊踢】 變更為突進技能，最後使用的連續技、連段技能傷害量增加。超越：每階段最終傷害 +1.5%","fullText":"對格鬥家的衝擊踢技能進行變化。\n變更為突進技能，最後使用的連續技、連段技能傷害量增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_284","name":"力場+","orig":"力場的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"電擊術士","jobId":"lightningmage","skillSlot":"電擊術士主動技能：2","hasDefect":false,"tags":["增傷"],"effect":"【電磁風暴】 魔力爆發攻擊發動時，電磁風暴消失的地方會短暫生成造成傷害並吸引敵人的力場。超越：每階段最終傷害 +1.5%","fullText":"對電擊術士的電磁風暴技能進行變化。\n魔力爆發攻擊發動時，電磁風暴消失的地方會短暫生成造成傷害並吸引敵人的力場。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_285","name":"包覆+","orig":"包覆的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"治癒師","jobId":"healer","skillSlot":"治癒師主動技能：4","hasDefect":false,"tags":["增傷","恢復輔助"],"effect":"【防護】 短時間內受到的傷害額外減少。超越：每階段最終傷害 +1.5%","fullText":"對治癒師的防護技能進行變化。\n短時間內受到的傷害額外減少。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_286","name":"北風+","orig":"北風的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"冰霜術士","jobId":"icemage","skillSlot":"冰霜術士主動技能：2","hasDefect":false,"tags":["增傷","技能速度","冷卻"],"effect":"【冰川裂刃】 冰川裂刃的技能速度和可使用次數增加，冷卻減少。超越：每階段最終傷害 +1.5%","fullText":"對冰霜術士的冰川裂刃技能進行變化。\n冰川裂刃的技能使用速度和可使用次數增加，冷卻時間減少。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_287","name":"博愛+","orig":"博愛的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"樂師","jobId":"musician","skillSlot":"樂師主動技能：2","hasDefect":false,"tags":["增傷"],"effect":"【演奏：小夜曲】 魅惑前方的所有敵人。以漸強強化時，威力大幅增加。超越：每階段最終傷害 +1.5%","fullText":"對樂師的演奏：小夜曲技能產生變化。\n魅惑前方的所有敵人。以漸強強化時，威力大幅增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_288","name":"即興+","orig":"即興的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"吟遊詩人","jobId":"bard","skillSlot":"吟遊詩人主動技能：4","hasDefect":false,"tags":["增傷"],"effect":"【吟遊詩歌】 若沒有構思的樂想，則以發出不協和音的變則演奏對周圍所有敵人造成強力傷害。超越：每階段最終傷害 +1.5%","fullText":"對吟遊詩人的吟遊詩歌技能產生變化。\n若沒有構思的樂想，則以發出不協和音的變則演奏對周圍所有敵人造成強力傷害。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_289","name":"反擊+","orig":"反擊的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"大劍戰士","jobId":"greatsword","skillSlot":"大劍戰士主動技能：2","hasDefect":false,"tags":["增傷","強擊","無防備"],"effect":"【上升重擊】 技能可以蓄力，造成更大的傷害。蓄力中受到傷害時蓄力階段會升至最大，受到破防傷害時會以更強的破防傷害進行反擊。還會獲得雙倍增加的不屈。超越：每階段最終傷害 +1.5%","fullText":"對大劍戰士的上升重擊技能進行變化。\n技能可以蓄力，造成更大的傷害。\n蓄力中受到傷害時蓄力階段會升至最大，受到破防傷害時會以更強的破防傷害進行反擊。\n此外還會獲得雙倍增加的強化效果：不屈。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_290","name":"反轉+","orig":"反轉的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"弩手","jobId":"crossbowman","skillSlot":"弩手主動技能：3","hasDefect":false,"tags":["增傷"],"effect":"【滑步】 向前滑行並一次裝填2個強化弩箭彈匣。超越：每階段最終傷害 +1.5%","fullText":"對弩手的滑步技能進行變化。 向前滑行並一次裝填2個強化弩箭彈匣。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_291","name":"咆哮+","orig":"咆哮的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"戰士","jobId":"warrior","skillSlot":"戰士主動技能：5","hasDefect":false,"tags":["增傷"],"effect":"【戰場怒吼】 當鬥志達到頂峰時，會產生極其強力的衝擊波，擊倒周圍所有敵人。超越：每階段最終傷害 +1.5%","fullText":"對戰士的戰場怒吼技能進行變化。\n當鬥志達到頂峰時，會產生極其強力的衝擊波，擊倒周圍所有敵人。\n超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_292","name":"和弦+","orig":"和弦的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"吟遊詩人","jobId":"bard","skillSlot":"吟遊詩人主動技能：3","hasDefect":false,"tags":["增傷"],"effect":"【三連音】 根據構思的樂想演奏三首曲子中的一首，獲得額外效果。超越：每階段最終傷害 +1.5%","fullText":"對吟遊詩人的三連音技能進行變化。\n根據構思的樂想演奏三首曲子中的一首，獲得額外效果。\n超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_293","name":"喝采+","orig":"喝采的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"舞者","jobId":"dancer","skillSlot":"舞者主動技能：5","hasDefect":false,"tags":["增傷"],"effect":"【即興演出】 【友軍賦予】攻擊時的追加攻擊效果。超越：每階段最終傷害 +1.5%","fullText":"對舞者的即興演出技能進行變化。\n對一定範圍內的友軍賦予技能攻擊時的追加攻擊效果。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_294","name":"嘲弄+","orig":"嘲弄的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"吟遊詩人","jobId":"bard","skillSlot":"吟遊詩人主動技能：2","hasDefect":false,"tags":["增傷"],"effect":"【旋律衝擊】 使用旋律衝擊時，可以使用1次進行勝戰演奏的凱旋表演技能。超越：每階段最終傷害 +1.5%","fullText":"對吟遊詩人的旋律衝擊技能進行變化。\n使用旋律衝擊時，可以使用1次進行勝戰演奏的凱旋表演技能。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_295","name":"噴發+","orig":"噴發的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"火焰術士","jobId":"firemage","skillSlot":"火焰術士主動技能：4","hasDefect":false,"tags":["增傷"],"effect":"【閃燃】 技能啟用期間，每消耗30點熱氣時，技能持續時間增加1秒並產生火焰波動。超越：每階段最終傷害 +1.5%","fullText":"對火焰術士的閃燃技能進行變化。\n技能啟用期間，每消耗30點熱氣時，技能持續時間增加1秒並產生火焰波動。\n超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_296","name":"因果+","orig":"因果的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"修道士","jobId":"monk","skillSlot":"修道士主動技能：1","hasDefect":false,"tags":["增傷","連擊"],"effect":"【奔襲】 啟用的真言越多，連擊次數越增加。超越：每階段最終傷害 +1.5%","fullText":"對修道士的奔襲技能進行變化。\n啟用的真言越多，連擊次數越增加。\n超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_297","name":"基本+","orig":"基本刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"雙刀客","jobId":"dualblades","skillSlot":"雙刀客主動技能：3","hasDefect":false,"tags":["增傷","冷卻"],"effect":"【旋轉突襲、螺旋突襲】 移動效果消失，旋轉突襲、螺旋突襲傷害判定適用為普攻。旋轉突襲冷卻增加。超越：每階段最終傷害 +1.5%","fullText":"對雙刀客的旋轉突襲、螺旋突襲技能產生變化。\n移動效果消失，旋轉突襲、螺旋突襲的傷害判定視為基本攻擊。\n旋轉突襲冷卻時間增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_298","name":"頑強+","orig":"堅持刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"長弓兵","jobId":"longbowman","skillSlot":"長弓兵主動技能：2","hasDefect":false,"tags":["增傷"],"effect":"【翼之穿刺】 標槍支援攻擊會以目標為中心分3次落下，總傷害量小幅增加。超越：每階段最終傷害 +1.5%","fullText":"對長弓兵的翼之穿刺技能進行變化。\n標槍支援攻擊會以目標為中心分3次落下，總傷害量小幅增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_299","name":"報應+","orig":"報應的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"修道士","jobId":"monk","skillSlot":"修道士主動技能：2","hasDefect":false,"tags":["增傷"],"effect":"【霹靂擊】 啟用力量、光明、淨化的真言後，可10秒內使用1次霹靂掌。超越：每階段最終傷害 +1.5%","fullText":"對修道士的霹靂擊技能進行變化。\n啟用力量、光明、淨化的真言後，可在10秒內使用1次霹靂掌。\n超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_300","name":"增幅+","orig":"增幅的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"魔法師","jobId":"mage","skillSlot":"魔法師主動技能：5","hasDefect":false,"tags":["增傷","持續傷害"],"effect":"【魔力風暴】 元素和諧會一段時間內發動，元素持續傷害量增加。超越：每階段最終傷害 +1.5%","fullText":"對魔法師的魔力風暴技能進行變化。\n元素和諧會在一定時間內發動，元素持續傷害量增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_301","name":"壓抑+","orig":"壓抑的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"治癒師","jobId":"healer","skillSlot":"治癒師主動技能：2","hasDefect":false,"tags":["增傷","恢復輔助"],"effect":"【幻痛】 凝聚生命力的魔力球體在敵人與我方之間移動，並引發多次爆炸。超越：每階段最終傷害 +1.5%","fullText":"對治癒師的幻痛技能進行變化。\n凝聚生命力的魔力球體在敵人與我方之間移動，並引發多次爆炸。\n超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_302","name":"壓迫+","orig":"壓迫的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"劍術士","jobId":"swordmaster","skillSlot":"劍術士主動技能：2","hasDefect":false,"tags":["增傷"],"effect":"【鞘擊】 鞘擊或秘劍：鞘擊技能的攻擊強化為對敵人周圍產生影響的範圍傷害。超越：每階段最終傷害 +1.5%","fullText":"對劍術士的鞘擊技能進行變化。\n鞘擊或秘劍：鞘擊技能的攻擊強化為對敵人周圍產生影響的範圍傷害。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_303","name":"千針+","orig":"天針的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"雙刀客","jobId":"dualblades","skillSlot":"雙刀客主動技能：1","hasDefect":false,"tags":["增傷"],"effect":"雙刀客的分裂斬、分裂下劈技能替換為千針。對前方敵人進行快速連續攻擊造成範圍傷害，使用時千針的傷害量會逐漸增加。超越：每階段最終傷害 +1.5%","fullText":"雙刀客的分裂斬、分裂下劈技能替換為千針。 對前方敵人進行快速連續攻擊造成範圍傷害，使用時千針的傷害量會逐漸增加。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_304","name":"審判+","orig":"審判的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"祭司","jobId":"priest","skillSlot":"祭司主動技能：3","hasDefect":false,"tags":["增傷","強擊","無防備","恢復輔助"],"effect":"【凱爾特十字】 以巨大紋章強擊敵人，周圍狹窄範圍的敵人造成傷害，並恢復友軍。對被破防的敵人造成額外傷害。超越：每階段最終傷害 +1.5%","fullText":"對祭司的凱爾特十字技能進行變化。\n以巨大紋章強擊敵人，對目標周圍狹窄範圍的敵人造成傷害，並恢復友軍。\n對被破防的敵人造成額外傷害。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_305","name":"封鎖+","orig":"封鎖刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"大劍戰士","jobId":"greatsword","skillSlot":"大劍戰士主動技能：3","hasDefect":false,"tags":["增傷","冷卻","恢復輔助","生存"],"effect":"【跺腳和肩撞】 無論姿勢如何都能使用肩撞，使用肩撞時，提高戰鬥節奏，衝刺期間防禦力增加，不會倒下並生成護盾。肩撞冷卻縮短。超越：每階段最終傷害 +1.5%","fullText":"對大劍戰士的跺腳和肩撞技能進行變化。\n無論姿勢如何都能使用肩撞，使用肩撞時，提高戰鬥節奏，衝刺期間防禦力增加，不會倒下並生成護盾。\n此外肩撞的冷卻時間減少。\n超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_306","name":"導管+","orig":"導管的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"電擊術士","jobId":"lightningmage","skillSlot":"電擊術士主動技能：3","hasDefect":false,"tags":["增傷","恢復輔助"],"effect":"【分岔閃電→閃電導管】 對單一目標造成傷害並賦予閃電導管。攻擊被賦予閃電導管的敵人時，造成額外範圍傷害，並少量恢復魔力。超越：每階段最終傷害 +1.5%","fullText":"將電擊術士的分岔閃電技能替換為閃電導管。\n對單一目標造成傷害並賦予弱化效果：閃電導管。\n攻擊被賦予閃電導管的敵人時，造成額外範圍傷害，並少量恢復魔力。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_307","name":"山崩+","orig":"山崩的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"魔法師","jobId":"mage","skillSlot":"魔法師主動技能：4","hasDefect":false,"tags":["增傷"],"effect":"【念動力】 如狂風般向目標連續發射大量岩石碎片造成傷害，並一段時間內增加元素傷害。超越：每階段最終傷害 +1.5%","fullText":"對魔法師的念動力技能進行變化。\n如狂風般向目標連續發射大量岩石碎片造成傷害，並在一定時間內增加對敵人造成的元素傷害。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_308","name":"岩石+","orig":"岩石刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"魔法師","jobId":"mage","skillSlot":"魔法師主動技能：4","hasDefect":false,"tags":["增傷"],"effect":"【念動力】 生成的岩石環繞身體後朝目標飛去造成範圍傷害。超越：每階段最終傷害 +1.5%","fullText":"對魔法師的念動力技能進行變化。\n生成的岩石環繞身體後朝目標飛去造成範圍傷害。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_309","name":"崩落+","orig":"崩塌刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"長弓兵","jobId":"longbowman","skillSlot":"長弓兵主動技能：4","hasDefect":false,"tags":["增傷","無防備"],"effect":"【震盪射擊】 技能傷害量和虛弱的持續時間增加，以迎擊命中時，使目標進入破防狀態。超越：每階段最終傷害 +1.5%","fullText":"對長弓兵的震盪射擊技能進行變化。 技能傷害量和弱化效果：衰弱的持續時間增加，以迎擊命中時，使目標進入破防狀態。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_310","name":"崩壞+","orig":"崩壞刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"戰士","jobId":"warrior","skillSlot":"戰士主動技能：2","hasDefect":false,"tags":["增傷","強擊"],"effect":"【劍刃重擊】 攻擊範圍減少但威力大幅增加，對一定體力以下的敵人使用時獲得壓制，短時間內最終傷害增加。鬥志達到頂峰時傷害增加，目標體力越低獲得的鬥志越多。超越：每階段最終傷害 +1.5%","fullText":"對戰士的劍刃重擊技能產生變化。 攻擊範圍減少但威力大幅增加，對一定體力以下的敵人使用時獲得強化效果：壓制，短時間內對敵人造成的最終傷害增加。 鬥志達到頂峰時傷害增加，目標體力越低獲得的鬥志越多。 超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_311","name":"席捲+","orig":"席捲的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"弓手","jobId":"archer","skillSlot":"弓手主動技能：2","hasDefect":false,"tags":["增傷","冷卻"],"effect":"【強力射擊】 風補滿，冷卻 24 秒。施放後短時間內提高對敵傷害。超越：每階段最終傷害 +1.5%","fullText":"對弓手的強力射擊技能產生變化。\n將風補滿，冷卻時間 24 秒。施放後短時間內提高對敵傷害。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_312","name":"帷幕+","orig":"帷幕的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"電擊術士","jobId":"lightningmage","skillSlot":"電擊術士主動技能：4","hasDefect":false,"tags":["增傷","追加打擊","生存"],"effect":"【閃電球】 效果持續期間，技能追加打擊和要害迴避機率增加，要害迴避時釋放雷電波動對周圍敵人造成傷害。超越：每階段最終傷害 +1.5%","fullText":"對電擊術士的閃電球技能進行變化。\n效果持續期間，技能追加打擊機率和要害迴避機率增加，要害迴避時釋放雷電波動對周圍敵人造成傷害。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_313","name":"干擾+","orig":"干擾的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"弩手","jobId":"crossbowman","skillSlot":"弩手主動技能：3","hasDefect":false,"tags":["增傷"],"effect":"【滑步】 向前方廣闊範圍如散射般發射弩箭，對多數敵人造成更大傷害。超越：每階段最終傷害 +1.5%","fullText":"對弩手的滑步技能進行變化。 向前方廣闊範圍如散射般發射弩箭，對多數敵人造成更大傷害。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_314","name":"平靜+","orig":"平靜的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"劍術士","jobId":"swordmaster","skillSlot":"劍術士主動技能：4","hasDefect":false,"tags":["增傷"],"effect":"【秘劍】 使用秘劍時，消耗集中力一段時間內增加自身造成的傷害。超越：每階段最終傷害 +1.5%","fullText":"對劍術士的秘劍技能產生變化。\n使用秘劍時，消耗集中力在一定時間內增加自身造成的傷害。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_315","name":"喚起+","orig":"換氣的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"電擊術士","jobId":"lightningmage","skillSlot":"電擊術士主動技能：5","hasDefect":false,"tags":["增傷"],"effect":"【過載】 在引導過載期間獲得過載效果疊加，每次使用技能時失去一層疊加。超越：每階段最終傷害 +1.5%","fullText":"對電擊術士的過載技能進行變化。\n在引導過載期間獲得過載效果疊加，每次使用技能時失去一層疊加。\n超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_316","name":"弱點+","orig":"弱點刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"格鬥家","jobId":"fighter","skillSlot":"格鬥家主動技能：1","hasDefect":false,"tags":["增傷","暴擊率","連擊","生存"],"effect":"【蓄力拳】 蓄力動作消失，迎擊時留下弱點暴露。對被賦予弱點暴露的敵人造成的下一次連段技能會無視部分防禦力並增加暴擊率。超越：每階段最終傷害 +1.5%","fullText":"對格鬥家的蓄力拳技能進行變化。\n蓄力動作消失，迎擊時留下弱化效果：弱點暴露。\n對被賦予弱點暴露的敵人造成的下一次連段技能會無視部分防禦力並增加暴擊率。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_317","name":"強化+","orig":"強化的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"雙刀客","jobId":"dualblades","skillSlot":"雙刀客主動技能：4","hasDefect":false,"tags":["增傷"],"effect":"【怒號疾風】 使用強化技能時怒號疾風技能傷害量增加。超越：每階段最終傷害 +1.5%","fullText":"對雙刀客的怒號疾風技能進行變化。\n使用強化技能時怒號疾風技能傷害量增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_318","name":"強擊+","orig":"強擊刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"格鬥家","jobId":"fighter","skillSlot":"格鬥家主動技能：5","hasDefect":false,"tags":["增傷","冷卻"],"effect":"【空翻踢】 連續技動作取消，空翻踢以迎擊命中時，冷卻減少。超越刻印時，最終傷害量每階段增加 1.5％","fullText":"變更格鬥家的空翻踢技能。\n連續技動作取消，空翻踢以迎擊命中時，冷卻時間減少。\n超越刻印時，對敵人造成的最終傷害量每階段增加 1.5％。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_319","name":"彈力+","orig":"彈力的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"大劍戰士","jobId":"greatsword","skillSlot":"大劍戰士主動技能：4","hasDefect":false,"tags":["增傷"],"effect":"【劈斬】 技能可以蓄力，造成更大的傷害。使用劈斬時，根據蓄力階段獲得彈力效果。使用除劈斬以外的蓄力技能時，消耗彈力效果來增加蓄力階段。超越：每階段最終傷害 +1.5%","fullText":"對大劍戰士的劈斬技能進行變化。\n技能可以蓄力，造成更大的傷害。\n使用劈斬時，根據蓄力階段獲得彈力效果。\n使用除劈斬以外的蓄力技能時，消耗彈力效果來增加蓄力階段。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_320","name":"急襲+","orig":"急襲的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"吟遊詩人","jobId":"bard","skillSlot":"吟遊詩人主動技能：1","hasDefect":false,"tags":["增傷"],"effect":"【弦音射擊】 在演奏技能之後使用時，發射更加迅速。超越：每階段最終傷害 +1.5%","fullText":"對吟遊詩人的弦音射擊技能產生變化。 在演奏技能之後使用時，發射更加迅速。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_321","name":"悸動+","orig":"悸動的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"治癒師","jobId":"healer","skillSlot":"治癒師主動技能：3","hasDefect":false,"tags":["增傷","恢復輔助"],"effect":"【生命脈動】 精神集中時間和攻擊週期減少。超越：每階段最終傷害 +1.5%","fullText":"對治癒師的生命脈動技能產生變化。 精神集中時間和攻擊週期減少。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_322","name":"憤怒+","orig":"憤怒的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"大劍戰士","jobId":"greatsword","skillSlot":"大劍戰士主動技能：3","hasDefect":false,"tags":["增傷","無防備"],"effect":"大劍戰士的跺腳與肩撞技能產生變化。使用肩撞時，戰鬥節奏提升。使用跺腳時，追加破防傷害。超越：每階段最終傷害 +1.5%","fullText":"大劍戰士的跺腳與肩撞技能產生變化。\n使用肩撞時，戰鬥節奏提升。\n使用跺腳時，追加破防傷害。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_323","name":"截斷+","orig":"截斷的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"大劍戰士","jobId":"greatsword","skillSlot":"大劍戰士主動技能：1","hasDefect":false,"tags":["增傷","冷卻"],"effect":"【迴旋斬】 可存 2 次、冷卻 5 秒、免準備。超越：每階段最終傷害 +1.5%","fullText":"對大劍戰士的迴旋斬技能產生變化。\n迴旋斬最多可存 2 次，冷卻時間 5 秒，免準備。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_324","name":"投擲+","orig":"投擲的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"盜賊","jobId":"thief","skillSlot":"盜賊主動技能：1","hasDefect":false,"tags":["增傷","冷卻"],"effect":"【投擲炸彈】 當盜賊技能以暴擊命中時，投擲炸彈冷卻縮短。超越：每階段最終傷害 +1.5%","fullText":"對盜賊的投擲炸彈技能進行變化。 當盜賊技能以暴擊命中時，投擲炸彈的冷卻時間減少。 超越刻印時，對敵人造成的最終傷害每階段增加1.5%。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_325","name":"擊破+","orig":"擊破的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"格鬥家","jobId":"fighter","skillSlot":"格鬥家主動技能：4","hasDefect":false,"tags":["增傷"],"effect":"【爆裂拳】 爆裂拳命中時，若周圍沒有其他敵人，則進行追加攻擊。超越：每階段最終傷害 +1.5%","fullText":"對格鬥家的爆裂拳技能進行變化。\n爆裂拳命中時，若周圍沒有其他敵人，則對目標進行追加攻擊。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_326","name":"放電+","orig":"放電的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"電擊術士","jobId":"lightningmage","skillSlot":"電擊術士主動技能：5","hasDefect":false,"tags":["增傷"],"effect":"使電擊術士的過載技能產生變化。過載持續期間，會向周圍敵人放出閃電束造成週期性傷害。依過載效果的疊加數，閃電束的數量與威力會增加，但作為交換，增加其他技能傷害量的效果將會消失。將破壞的閃光技能替換為可對周圍造成範圍傷害的閃電風暴。超越：每階段最終傷害 +1.5%","fullText":"使電擊術士的過載技能產生變化。\n過載持續期間，會向周圍敵人放出閃電束造成週期性傷害。依過載效果的疊加數，閃電束的數量與威力會增加，但作為交換，增加其他技能傷害量的效果將會消失。\n此外，將破壞的閃光技能替換為可對周圍造成範圍傷害的閃電風暴。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_327","name":"散彈+","orig":"散彈刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"弩手","jobId":"crossbowman","skillSlot":"弩手主動技能：5","hasDefect":false,"tags":["增傷","冷卻","絕招"],"effect":"【擴散弩箭】 獲得大量絕招量條並造成強力傷害，但會套用技能冷卻。超越：每階段最終傷害 +1.5%","fullText":"對弩手的擴散弩箭技能進行變化。\n獲得大量絕招量條並造成強力傷害，但會套用技能冷卻時間。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_328","name":"斬擊+","orig":"斬擊的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"戰士","jobId":"warrior","skillSlot":"戰士主動技能：2","hasDefect":false,"tags":["增傷","持續傷害","強擊"],"effect":"【劍刃重擊】 總是快速攻擊周圍圓形範圍內的敵人，並額外造成灼燒狀態。超越：每階段最終傷害 +1.5%","fullText":"對戰士的劍刃重擊技能產生變化。\n總是快速攻擊周圍圓形範圍內的敵人，並額外造成持續傷害：灼傷狀態。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_329","name":"旋轉+","orig":"旋轉的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"大劍戰士","jobId":"greatsword","skillSlot":"大劍戰士主動技能：1","hasDefect":false,"tags":["增傷","冷卻"],"effect":"【迴旋斬】 增加旋轉次數，斬擊更多敵人。使用時間和冷卻大幅增加。超越：每階段最終傷害 +1.5%","fullText":"對大劍戰士的迴旋斬技能進行變化。\n增加旋轉次數，斬擊更多敵人。\n使用時間和冷卻時間大幅增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_330","name":"颶風+","orig":"旋風刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"長弓兵","jobId":"longbowman","skillSlot":"長弓兵主動技能：4","hasDefect":false,"tags":["增傷"],"effect":"【震盪射擊→龍捲射擊】 發射製造旋風的特殊箭矢，以目標周圍敵人為中心將其吸入並造成傷害。超越：每階段最終傷害 +1.5%","fullText":"將長弓兵的震盪射擊技能替換為龍捲射擊。\n發射製造旋風的特殊箭矢，以目標周圍敵人為中心將其吸入並造成傷害。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_331","name":"暮色+","orig":"暮色的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"盜賊","jobId":"thief","skillSlot":"盜賊主動技能：5","hasDefect":false,"tags":["增傷","冷卻"],"effect":"【隱身】 使用隱身技能時，除隱身技能外的技能冷卻減少。超越：每階段最終傷害 +1.5%","fullText":"對盜賊的隱身技能產生變化。\n使用隱身技能時，除隱身技能外的技能冷卻時間減少。\n超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_332","name":"會心+","orig":"會心的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"大劍戰士","jobId":"greatsword","skillSlot":"大劍戰士主動技能：5","hasDefect":false,"tags":["增傷","暴擊率"],"effect":"【大劍術】 使用大劍術時，根據蓄力階段獲得增加的暴擊率，當敵人體力在一定數值以下時，暴擊率會增加兩倍。超越：每階段最終傷害 +1.5%","fullText":"對大劍戰士的大劍術技能產生變化。\n使用大劍術時，根據蓄力階段獲得增加的暴擊率，當敵人體力在一定數值以下時，暴擊率會增加兩倍。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_333","name":"業火+","orig":"業火的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"修道士","jobId":"monk","skillSlot":"修道士主動技能：4","hasDefect":false,"tags":["增傷","恢復輔助"],"effect":"【治癒→業火】 消耗所有神聖力造成傷害並恢復周圍友軍。超越：每階段最終傷害 +1.5%","fullText":"將修道士的治癒技能替換為業火。\n消耗所有神聖力對目標造成傷害並恢復周圍友軍。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_334","name":"極點+","orig":"極點的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"戰士","jobId":"warrior","skillSlot":"戰士主動技能：4","hasDefect":false,"tags":["增傷","持續傷害","冷卻"],"effect":"【突刺】 變更為單一目標技能，在擁有把握時機效果期間威力大幅增加。鬥志達到頂峰時會額外造成創傷並減少其他技能的剩餘冷卻。超越：每階段最終傷害 +1.5%","fullText":"對戰士的突刺技能進行變化。\n變更為單一目標技能，在擁有把握時機效果期間威力大幅增加。\n鬥志達到頂峰時會額外造成持續傷害：創傷並減少其他技能的剩餘冷卻時間。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_335","name":"機智+","orig":"機智的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"吟遊詩人","jobId":"bard","skillSlot":"吟遊詩人主動技能：5","hasDefect":false,"tags":["增傷"],"effect":"【上升風車→假裝被打】 向後退卻並突襲攻擊敵人，構思樂想：反擊。超越：每階段最終傷害 +1.5%","fullText":"將吟遊詩人的上升風車技能替換為假裝被打。 向後退卻並突襲攻擊敵人，構思樂想：反擊。 超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_336","name":"欺瞞+","orig":"欺瞞的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"吟遊詩人","jobId":"bard","skillSlot":"吟遊詩人主動技能：5","hasDefect":false,"tags":["增傷"],"effect":"【上升風車→裝死】 倒地狀態時，立即起身並向周圍敵人發射特殊彈進行攻擊和削弱。超越：每階段最終傷害 +1.5%","fullText":"將吟遊詩人的上升風車技能替換為裝死。 倒地狀態時，立即起身並向周圍敵人發射特殊彈進行攻擊和削弱。 超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_337","name":"毒性+","orig":"毒性的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"盜賊","jobId":"thief","skillSlot":"盜賊主動技能：1","hasDefect":false,"tags":["增傷","持續傷害"],"effect":"【投擲炸彈】 爆炸屬性變更為毒屬性，並造成中毒。超越：每階段最終傷害 +1.5%","fullText":"對盜賊的投擲炸彈技能進行變化。 爆炸屬性變更為毒屬性，並造成持續傷害：中毒。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_338","name":"毒霧+","orig":"毒霧的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"盜賊","jobId":"thief","skillSlot":"盜賊主動技能：4","hasDefect":false,"tags":["增傷","持續傷害","生存"],"effect":"【毒陷阱】 毒霧會一段時間內跟隨自身移動，對範圍內的敵人造成中毒。在毒霧範圍內，自身的要害迴避會增加。超越：每階段最終傷害 +1.5%","fullText":"對盜賊的毒陷阱技能進行變化。\n毒霧會在一定時間內跟隨自身移動，對範圍內的敵人造成持續傷害：中毒。\n在毒霧範圍內，自身的要害迴避會增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_339","name":"水晶+","orig":"水晶刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"冰霜術士","jobId":"icemage","skillSlot":"冰霜術士主動技能：1","hasDefect":false,"tags":["增傷","暴擊率","持續傷害"],"effect":"【水晶之刃】 使用水晶之刃時，對受到冰凍影響的目標命中時暴擊率增加，且暴擊命中時施加冰凍。超越：每階段最終傷害 +1.5%","fullText":"對冰霜術士的水晶之刃技能進行變化。 使用水晶之刃時，對受到持續傷害：冰凍影響的目標命中時暴擊率增加，且暴擊命中時施加持續傷害：冰凍。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_340","name":"波浪+","orig":"波浪的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"治癒師","jobId":"healer","skillSlot":"治癒師主動技能：3","hasDefect":false,"tags":["增傷","恢復輔助"],"effect":"【生命脈動】 最大疊層數增加，對更多友軍和敵方目標分別造成治癒或傷害。透過生命脈動轉移生命連結的效果時，賦予周圍友軍的強化效果威力提升。超越：每階段最終傷害 +1.5%","fullText":"對治癒師的生命脈動技能進行變化。\n最大疊層數增加，對更多友軍和敵方目標分別造成治癒或傷害。\n此外，透過生命脈動轉移生命連結的效果時，賦予周圍友軍的強化效果威力提升。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_341","name":"注入+","orig":"注入刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"盜賊","jobId":"thief","skillSlot":"盜賊主動技能：5","hasDefect":false,"tags":["增傷"],"effect":"【隱身】 一段時間內毒爆傷害提高。超越：每階段最終傷害 +1.5%","fullText":"對盜賊的隱身技能進行變化。\n在一定時間內，毒爆造成的傷害增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_342","name":"海嘯+","orig":"海嘯的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"修道士","jobId":"monk","skillSlot":"修道士主動技能：1","hasDefect":false,"tags":["增傷"],"effect":"【奔襲】 覺悟效果適用時，奔襲的威力大幅強化。超越：每階段最終傷害 +1.5%","fullText":"對修道士的奔襲技能進行變化。\n覺悟效果適用時，奔襲的威力大幅強化。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_343","name":"淨化+","orig":"淨化的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"修道士","jobId":"monk","skillSlot":"修道士主動技能：3","hasDefect":false,"tags":["增傷","持續傷害","恢復輔助"],"effect":"【守護陣】 製造護盾時，解除友軍的所有屬性持續傷害。超越：每階段最終傷害 +1.5%","fullText":"對修道士的守護陣技能進行變化。\n製造護盾時，解除友軍的所有屬性持續傷害。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_344","name":"清爽+","orig":"清爽的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"舞者","jobId":"dancer","skillSlot":"舞者主動技能：4","hasDefect":false,"tags":["增傷","攻擊速度"],"effect":"【旋轉步】 透過旋轉步強化的遠距攻擊傷害量在一定次數內增加，且在擁有該效果期間攻速變快。被強化普攻命中的敵人一段時間內會受到更大的傷害。超越：每階段最終傷害 +1.5%","fullText":"對舞者的旋轉步技能進行變化。\n透過旋轉步強化的遠距攻擊傷害量在一定次數內增加，且在擁有該效果期間攻擊速度變快。此外，被強化基本攻擊命中的敵人在一定時間內會受到更大的傷害。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_345","name":"滿月+","orig":"滿月的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"雙刀客","jobId":"dualblades","skillSlot":"雙刀客主動技能：2","hasDefect":false,"tags":["增傷","無防備","冷卻"],"effect":"【雙重新月】 對被破防的敵人使用時，雙重新月的冷卻完全減少。減少冷卻效果每隔一定時間只能發動一次。超越：每階段最終傷害 +1.5%","fullText":"對雙刀客的雙重新月技能產生變化。 對被破防的敵人使用時，雙重新月的冷卻時間完全減少。 減少冷卻時間效果每隔一定時間只能發動一次。 超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_346","name":"旋風+","orig":"漩渦的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"雙刀客","jobId":"dualblades","skillSlot":"雙刀客主動技能：3","hasDefect":false,"tags":["增傷"],"effect":"【旋轉突襲→颶風】 超越：每階段最終傷害 +1.5%","fullText":"將雙刀客的旋轉突襲技能替換為3960颶風。 超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_347","name":"火力+","orig":"火力的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"火焰術士","jobId":"firemage","skillSlot":"火焰術士主動技能：3","hasDefect":false,"tags":["增傷"],"effect":"【烈焰火炮】 熱氣達到50以上時，消耗5點熱氣以強化形態使用。超越：每階段最終傷害 +1.5%","fullText":"對火焰術士的烈焰火炮技能產生變化。 熱氣達到50以上時，消耗5點熱氣以強化形態使用。 超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_348","name":"火柱+","orig":"火柱的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"火焰術士","jobId":"firemage","skillSlot":"火焰術士主動技能：2","hasDefect":false,"tags":["增傷","冷卻"],"effect":"【火焰風暴】 技能啟用的瞬間造成爆炸傷害，準備技能中的敵人會高高浮到空中。威力減少的同時，技能連續使用次數增加，冷卻減少。超越：每階段最終傷害 +1.5%","fullText":"對火焰術士的火焰風暴技能進行變化。\n技能啟用的瞬間造成爆炸傷害，準備技能中的敵人會高高浮到空中。\n威力減少的同時，技能連續使用次數增加，冷卻時間減少。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_349","name":"火種+","orig":"火種的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"火焰術士","jobId":"firemage","skillSlot":"火焰術士主動技能：1","hasDefect":false,"tags":["增傷","冷卻"],"effect":"【疾火連彈】 同時發射多個火球，對前方所有敵人造成傷害。冷卻會增加，但攻擊範圍和熱氣生成量會增加。超越：每階段最終傷害 +1.5%","fullText":"對火焰術士的疾火連彈技能進行變化。\n同時發射多個火球，對前方所有敵人造成傷害。\n冷卻時間會增加，但攻擊範圍和熱氣生成量會增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_350","name":"火藥+","orig":"火藥的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"弩手","jobId":"crossbowman","skillSlot":"弩手主動技能：1","hasDefect":false,"tags":["增傷"],"effect":"【爆裂射擊】 爆裂射擊攻擊命中最多5名敵人時，賦予粉塵。擁有粉塵的敵人受到火焰屬性攻擊時會引發爆炸，對周圍造成範圍傷害。超越：每階段最終傷害 +1.5%","fullText":"對弩手的爆裂射擊技能進行變化。\n爆裂射擊攻擊命中最多5名敵人時，賦予弱化效果：粉塵。\n擁有弱化效果：粉塵的敵人受到火焰屬性攻擊時會引發爆炸，對周圍造成範圍傷害。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_351","name":"灰燼+","orig":"灰燼的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"火焰術士","jobId":"firemage","skillSlot":"火焰術士主動技能：5","hasDefect":false,"tags":["增傷"],"effect":"【爆炸→交叉火力】 不直接引爆周圍的火焰，而是將其凝聚成火焰球的形態向目標發射。超越：每階段最終傷害 +1.5%","fullText":"將火焰術士的爆炸技能替換為交叉火力。\n不直接引爆周圍的火焰，而是將其凝聚成火焰球的形態向目標發射。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_352","name":"忘我+","orig":"無我的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"吟遊詩人","jobId":"bard","skillSlot":"吟遊詩人主動技能：4","hasDefect":false,"tags":["增傷"],"effect":"【吟遊詩歌】 使用戰鬥交響曲或構思樂想時，低機率獲得究極樂想。獲得究極樂想時可以演奏一次傳說的舞曲。超越：每階段最終傷害 +1.5%","fullText":"對吟遊詩人的吟遊詩歌技能產生變化。\n使用戰鬥交響曲或構思樂想時，低機率獲得究極樂想。\n獲得究極樂想時可以演奏一次傳說的舞曲。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_353","name":"熱情+","orig":"熱情的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"舞者","jobId":"dancer","skillSlot":"舞者主動技能：2","hasDefect":false,"tags":["增傷","持續傷害"],"effect":"【風車】 使用風車時對敵人造成持續傷害，該效果會被熱情類型的技能延長持續時間。超越：每階段最終傷害 +1.5%","fullText":"對舞者的風車技能產生變化。\n使用風車時對敵人造成持續傷害，該效果會被熱情類型的技能延長持續時間。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_354","name":"熱血+","orig":"熱血的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"格鬥家","jobId":"fighter","skillSlot":"格鬥家主動技能：5","hasDefect":false,"tags":["增傷"],"effect":"【空翻踢】 將腳上蓄積的火焰之力以劍刃形態釋放，對前方敵人造成範圍傷害。超越刻印時，最終傷害量每階段增加 1.5％","fullText":"變更格鬥家的空翻踢技能。\n將腳上蓄積的火焰之力以劍刃形態釋放，對前方敵人造成範圍傷害。\n超越刻印時，對敵人造成的最終傷害量每階段增加 1.5％。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_355","name":"熱風+","orig":"熱風的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"火焰術士","jobId":"firemage","skillSlot":"火焰術士主動技能：2","hasDefect":false,"tags":["增傷"],"effect":"【火焰風暴】 火焰漩渦持續時間和傷害大幅增加。超越：每階段最終傷害 +1.5%","fullText":"對火焰術士的火焰風暴技能產生變化。 火焰漩渦持續時間和傷害大幅增加。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_356","name":"爆炸+","orig":"爆炸刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"盜賊","jobId":"thief","skillSlot":"盜賊主動技能：3","hasDefect":false,"tags":["增傷","持續傷害"],"effect":"【奇襲】 透過奇襲發動毒性爆炸時，賦予中毒後引起毒性爆炸，對周圍廣範圍的敵人也造成傷害。超越：每階段最終傷害 +1.5%","fullText":"對盜賊的奇襲技能進行變化。\n透過奇襲發動毒性爆炸時，對目標賦予持續傷害：中毒後引起毒性爆炸，對周圍廣範圍的敵人也造成傷害。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_357","name":"爆發力+","orig":"爆發力的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"格鬥家","jobId":"fighter","skillSlot":"格鬥家主動技能：3","hasDefect":false,"tags":["增傷"],"effect":"【後退步】 使用後退步對敵人造成傷害時，敵人的移動速度會變慢。超越：每階段最終傷害 +1.5%","fullText":"對格鬥家的後退步技能進行變化。 使用後退步對敵人造成傷害時，敵人的移動速度會變慢。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_358","name":"犧牲+","orig":"犧牲的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"祭司","jobId":"priest","skillSlot":"祭司主動技能：4","hasDefect":false,"tags":["增傷","恢復輔助"],"effect":"【聖域】 消耗兩倍體力，創造出提供兩倍神聖力持續恢復效果和更強恢復效果的強化聖域。超越：每階段最終傷害 +1.5%","fullText":"對祭司的聖域技能進行變化。\n消耗兩倍體力，創造出提供兩倍神聖力持續恢復效果和更強恢復效果的強化聖域。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_359","name":"狂戰士+","orig":"狂戰士的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"大劍戰士","jobId":"greatsword","skillSlot":"大劍戰士主動技能：5","hasDefect":false,"tags":["增傷"],"effect":"【大劍術】 戰鬥節奏為0時，可以使用獲得自身多項能力值和戰鬥節奏以及猛攻的生機爆發。超越：每階段最終傷害 +1.5%","fullText":"對大劍戰士的大劍術技能進行變化。\n戰鬥節奏為0時，可以使用獲得自身多項能力值和戰鬥節奏以及強化效果：猛攻的生機爆發。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_360","name":"狡猾+","orig":"狡猾的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"盜賊","jobId":"thief","skillSlot":"盜賊主動技能：2","hasDefect":false,"tags":["增傷"],"effect":"【螺旋匕首】 螺旋匕首目標體力在一定比例以上時會造成額外傷害。超越：每階段最終傷害 +1.5%","fullText":"對盜賊的螺旋匕首技能產生變化。\n螺旋匕首目標體力在一定比例以上時會造成額外傷害。\n超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_361","name":"猛攻+","orig":"猛攻的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"戰士","jobId":"warrior","skillSlot":"戰士主動技能：1","hasDefect":false,"tags":["增傷"],"effect":"【連續斬】 處於格擋狀態時，技能轉為制壓：對敵人發動猛烈的連續攻擊，並短時間內增加攻擊力。超越：每階段最終傷害 +1.5%","fullText":"對戰士的連續斬技能產生變化。\n處於格擋狀態時，技能轉為制壓：對敵人發動猛烈的連續攻擊，並短時間內增加攻擊力。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_362","name":"猛烈+","orig":"猛烈的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"劍術士","jobId":"swordmaster","skillSlot":"劍術士主動技能：5","hasDefect":false,"tags":["增傷"],"effect":"【看破】 看破成功時，一段時間內劍術士對敵人造成額外傷害。超越：每階段最終傷害 +1.5%","fullText":"對劍術士的看破技能進行變化。\n看破成功時，在一定時間內劍術士對敵人造成額外傷害。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_363","name":"疾馳+","orig":"疾馳的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"雙刀客","jobId":"dualblades","skillSlot":"雙刀客主動技能：5","hasDefect":false,"tags":["增傷","冷卻"],"effect":"【滑行狂怒】 使用雷電狂怒時重置滑行狂怒的冷卻，並有34%機率額外獲得1個疾風資源。超越：每階段最終傷害 +1.5%","fullText":"對雙刀客的滑行狂怒技能產生變化。 使用雷電狂怒時重置滑行狂怒的冷卻時間，並有34%機率額外獲得1個疾風資源。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_364","name":"點火+","orig":"發火刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"火焰術士","jobId":"firemage","skillSlot":"火焰術士主動技能：5","hasDefect":false,"tags":["增傷"],"effect":"【爆炸】 使用技能時，根據爆炸的敵人和火焰數量成比例地一段時間內生成熱氣。超越：每階段最終傷害 +1.5%","fullText":"對火焰術士的爆炸技能產生變化。\n使用技能時，根據爆炸的敵人和火焰數量成比例地在一定時間內生成熱氣。\n超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_365","name":"矯捷+","orig":"矯捷的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"弓手","jobId":"archer","skillSlot":"弓手主動技能：2","hasDefect":false,"tags":["增傷","冷卻"],"effect":"【強力射擊】 立即躍起發射，使目標周圍的敵人昏厥。可存 2 次，冷卻 12 秒。超越：每階段最終傷害 +1.5%","fullText":"對弓手的強力射擊技能產生變化。\n強力射擊改為立即躍起發射，使目標周圍的敵人昏厥。可存 2 次，冷卻時間 12 秒。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_366","name":"破碎+","orig":"破碎的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"長弓兵","jobId":"longbowman","skillSlot":"長弓兵主動技能：1","hasDefect":false,"tags":["增傷"],"effect":"【破殼者】 被破殼者擊中的目標周圍會產生衝擊波，造成範圍傷害。被範圍傷害擊中的敵人受到的傷害會增加。超越：每階段最終傷害 +1.5%","fullText":"對長弓兵的破殼者技能進行變化。\n被破殼者擊中的目標周圍會產生衝擊波，造成範圍傷害。\n被範圍傷害擊中的敵人受到的傷害會增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_367","name":"碎片+","orig":"碎片的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"冰霜術士","jobId":"icemage","skillSlot":"冰霜術士主動技能：3","hasDefect":false,"tags":["增傷"],"effect":"【冰棘】 在冰棘啟用狀態下每次受到攻擊時，反擊傷害和效果結束時的爆炸傷害都會增加。超越：每階段最終傷害 +1.5%","fullText":"對冰霜術士的冰棘技能產生變化。\n在冰棘啟用狀態下每次受到攻擊時，反擊傷害和效果結束時的爆炸傷害都會增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_368","name":"祝福+","orig":"祝福的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"祭司","jobId":"priest","skillSlot":"祭司主動技能：1","hasDefect":false,"tags":["增傷"],"effect":"【召喚連結者】 將連結者與友軍目標連接時，追加攻擊效果變更為造成範圍傷害，發動機率提升至100%，但發動週期增加。超越：每階段最終傷害 +1.5%","fullText":"對祭司的召喚連結者技能進行變化。\n將連結者與友軍目標連接時，追加攻擊效果變更為造成範圍傷害，發動機率提升至100%，但發動週期增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_369","name":"祝聖+","orig":"祝聖的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"修道士","jobId":"monk","skillSlot":"修道士主動技能：5","hasDefect":false,"tags":["增傷","恢復輔助"],"effect":"【化身】 化身效果持續期間恢復力增加。超越：每階段最終傷害 +1.5%","fullText":"對修道士的化身技能產生變化。\n化身效果持續期間恢復力增加。\n超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_370","name":"突擊+","orig":"突擊的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"戰士","jobId":"warrior","skillSlot":"戰士主動技能：4","hasDefect":false,"tags":["增傷","無防備","冷卻"],"effect":"【突刺→貫穿】 蓄力突進，冷卻 9 秒。打準備出招或破防的目標時，傷害提高、冷卻減 4 秒。超越：每階段最終傷害 +1.5%","fullText":"將戰士的突刺技能替換為貫穿。\n可蓄力的突進攻擊，冷卻時間 9 秒。目標準備出招或破防時，傷害提高、冷卻時間減少 4 秒。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_371","name":"突進+","orig":"突進的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"戰士","jobId":"warrior","skillSlot":"戰士主動技能：3","hasDefect":false,"tags":["增傷","無防備"],"effect":"【盾牌猛擊】 短距離衝刺攻擊敵人。即使在破防狀態下也能使用。超越：每階段最終傷害 +1.5%","fullText":"對戰士的盾牌猛擊技能進行變化。 短距離衝刺攻擊敵人。 即使在破防狀態下也能使用。 超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_372","name":"簡潔+","orig":"簡潔的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"舞者","jobId":"dancer","skillSlot":"舞者主動技能：4","hasDefect":false,"tags":["增傷"],"effect":"【旋轉步】 使用旋轉步後，下一個技能傷害提高。超越：每階段最終傷害 +1.5%","fullText":"對舞者的旋轉步技能進行變化。\n使用旋轉步後，下一個技能造成的傷害增加。\n超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_373","name":"終章+","orig":"終章的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"樂師","jobId":"musician","skillSlot":"樂師主動技能：5","hasDefect":false,"tags":["增傷"],"effect":"【技巧：高潮】 變更為單一目標技能，目標身上的弱化效果越多，傷害量越高。超越：每階段最終傷害 +1.5%","fullText":"對樂師的技巧：高潮技能產生變化。\n變更為單一目標技能，目標身上的弱化效果越多，傷害量越高。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_374","name":"縝密+","orig":"縝密的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"盜賊","jobId":"thief","skillSlot":"盜賊主動技能：3","hasDefect":false,"tags":["增傷","暴擊率"],"effect":"【奇襲】 依過載階段，奇襲暴擊率提高。超越：每階段最終傷害 +1.5%","fullText":"對盜賊的奇襲技能產生變化。 根據過載階段，奇襲技能的暴擊率會增加。 超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_375","name":"羽翼+","orig":"羽翼的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"祭司","jobId":"priest","skillSlot":"祭司主動技能：2","hasDefect":false,"tags":["增傷","恢復輔助"],"effect":"【神聖之翼→天堂之門】 召喚會週期性散發鳥形光芒的魔法陣。根據目標給予恢復和傷害，消耗神聖力時恢復量會增加。超越：每階段最終傷害 +1.5%","fullText":"將祭司的神聖之翼技能替換為天堂之門。\n召喚會週期性散發鳥形光芒的魔法陣。\n根據目標給予恢復和傷害，消耗神聖力時恢復量會增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_376","name":"聖戰+","orig":"聖戰的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"祭司","jobId":"priest","skillSlot":"祭司主動技能：4","hasDefect":false,"tags":["增傷"],"effect":"【聖域】 在聖域內時，祭司所有消耗神聖力的技能傷害量增加。超越：每階段最終傷害 +1.5%","fullText":"對祭司的聖域技能產生變化。\n在聖域內時，祭司所有消耗神聖力的技能傷害量增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_377","name":"脫身+","orig":"脫身的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"弓手","jobId":"archer","skillSlot":"弓手主動技能：5","hasDefect":false,"tags":["增傷","無防備"],"effect":"【脫離步】 即使在破防狀態下也可以使用脫離步，並解除自身的破防狀態。超越：每階段最終傷害 +1.5%","fullText":"對弓手的脫離步技能進行變化。\n即使在破防狀態下也可以使用脫離步，並解除自身的破防狀態。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_378","name":"腳步+","orig":"步伐的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"舞者","jobId":"dancer","skillSlot":"舞者主動技能：3","hasDefect":false,"tags":["增傷"],"effect":"【前進步】 進入熱情狀態時，可以使用1次造成更強力範圍傷害的強化：前進步。超越：每階段最終傷害 +1.5%","fullText":"對舞者的前進步技能進行變化。\n進入熱情狀態時，可以使用1次造成更強力範圍傷害的強化：前進步。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_379","name":"致命性+","orig":"致命性的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"弓手","jobId":"archer","skillSlot":"弓手主動技能：1","hasDefect":false,"tags":["增傷"],"effect":"【連珠箭】 在疾馳之風狀態下運用時，可以使用致命射擊技能。超越：每階段最終傷害 +1.5%","fullText":"對弓手的連珠箭技能進行變化。 在疾馳之風狀態下運用時，可以使用致命射擊技能。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_380","name":"舞者+","orig":"舞者的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"劍術士","jobId":"swordmaster","skillSlot":"劍術士主動技能：3","hasDefect":false,"tags":["增傷","技能速度"],"effect":"【疾風斬】 每次使用疾風斬和秘劍：疾風斬時，根據集中狀態與否，技能速度會變得更快。超越：每階段最終傷害 +1.5%","fullText":"對劍術士的疾風斬技能進行變化。\n每次使用疾風斬和秘劍：疾風斬時，根據集中狀態與否，技能使用速度會變得更快。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_381","name":"落花+","orig":"落花的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"劍術士","jobId":"swordmaster","skillSlot":"劍術士主動技能：4","hasDefect":false,"tags":["增傷"],"effect":"【秘劍：落花】 當使用了所有不同的秘劍：落花技能後，可以使用傷害更高的秘劍：落花：落花。超越：每階段最終傷害 +1.5%","fullText":"對劍術士的秘劍：落花技能產生變化。 當使用了所有不同的秘劍：落花技能後，可以使用傷害更高的秘劍：落花：落花。 超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_382","name":"落雷+","orig":"落雷的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"魔法師","jobId":"mage","skillSlot":"魔法師主動技能：1","hasDefect":false,"tags":["增傷","持續傷害"],"effect":"【雷電】 對被連鎖雷電擊中的敵人頭頂降下雷電，對周圍敵人造成範圍傷害並附加感電。雷電可以對同一敵人造成重複傷害。超越：每階段最終傷害 +1.5%","fullText":"對魔法師的雷電技能進行變化。\n對被連鎖雷電擊中的敵人頭頂降下雷電，對周圍敵人造成範圍傷害並附加持續傷害：觸電。\n雷電可以對同一敵人造成重複傷害。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_383","name":"蝴蝶+","orig":"蝴蝶的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"舞者","jobId":"dancer","skillSlot":"舞者主動技能：1","hasDefect":false,"tags":["增傷"],"effect":"【右轉步】 使用右轉步時，會飛出3隻追蹤敵人的蝴蝶。超越：每階段最終傷害 +1.5%","fullText":"對舞者的右轉步技能產生變化。\n使用右轉步時，會飛出3隻追蹤敵人的蝴蝶。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_384","name":"血風+","orig":"血風的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"劍術士","jobId":"swordmaster","skillSlot":"劍術士主動技能：3","hasDefect":false,"tags":["增傷","持續傷害"],"effect":"【疾風斬】 技能使用時，額外給予創傷。超越：每階段最終傷害 +1.5%","fullText":"對劍術士的疾風斬技能進行變化。\n技能使用時，額外給予持續傷害：創傷。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_385","name":"衝撞+","orig":"衝撞的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"格鬥家","jobId":"fighter","skillSlot":"格鬥家主動技能：1","hasDefect":false,"tags":["增傷"],"effect":"【蓄力拳】 將擊中的敵人擊飛至遠處，被擊飛的敵人撞擊地點周圍的敵人會受到範圍傷害。超越：每階段最終傷害 +1.5%","fullText":"對格鬥家的蓄力拳技能產生變化。\n將擊中的敵人擊飛至遠處，被擊飛的敵人撞擊地點周圍的敵人會受到範圍傷害。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_386","name":"裂傷+","orig":"裂傷的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"雙刀客","jobId":"dualblades","skillSlot":"雙刀客主動技能：1","hasDefect":false,"tags":["增傷","冷卻"],"effect":"【分裂斬】 攻擊時發出劍氣對前方造成範圍傷害。技能冷卻減少。超越：每階段最終傷害 +1.5%","fullText":"對雙刀客的分裂斬技能產生變化。 攻擊時發出劍氣對前方造成範圍傷害。 技能冷卻時間減少。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_387","name":"裂隙+","orig":"裂隙刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"弩手","jobId":"crossbowman","skillSlot":"弩手主動技能：2","hasDefect":false,"tags":["增傷"],"effect":"【震撼爆裂→空尖射擊】 額外行動發動時，額外發射威力更加強大的爆炸型弩箭。不再裝填強化弩箭彈匣。超越：每階段最終傷害 +1.5%","fullText":"將弩手的震撼爆裂技能替換為空尖射擊。\n額外行動發動時，額外發射威力更加強大的爆炸型弩箭。\n不再裝填強化弩箭彈匣。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_388","name":"觸電+","orig":"觸電的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"弩手","jobId":"crossbowman","skillSlot":"弩手主動技能：2","hasDefect":false,"tags":["增傷","暴擊率","持續傷害"],"effect":"【震撼爆裂】 以注入電氣屬性的弩箭對敵人造成感電，並一段時間內增加暴擊率。超越：每階段最終傷害 +1.5%","fullText":"對弩手的震撼爆裂技能產生變化。\n以注入電氣屬性的弩箭對敵人造成持續傷害：觸電，並在一定時間內增加暴擊率。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_389","name":"誓約+","orig":"誓約的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"治癒師","jobId":"healer","skillSlot":"治癒師主動技能：1","hasDefect":false,"tags":["增傷","持續傷害","恢復輔助"],"effect":"【生命連結】 根據連結對象是敵人還是友軍，給予持續恢復效果並增加移動速度，或給予持續傷害並減少移動速度。與友軍連結時產生的光之波動威力增加。超越：每階段最終傷害 +1.5%","fullText":"對治癒師的生命連結技能進行變化。\n根據連結對象是敵人還是友軍，給予持續恢復效果並增加移動速度，或給予持續傷害並減少移動速度。\n此外，與友軍連結時產生的光之波動威力增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_390","name":"調律+","orig":"調律刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"樂師","jobId":"musician","skillSlot":"樂師主動技能：1","hasDefect":false,"tags":["增傷"],"effect":"【演奏：琶音】 使用技能時情緒會根據指定機率增加，並根據增加的情緒量一段時間內強化技巧技能的威力。超越：每階段最終傷害 +1.5%","fullText":"對樂師的演奏：琶音技能產生變化。\n使用技能時情緒會根據指定機率增加，並根據增加的情緒量在一定時間內強化技巧技能的威力。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_391","name":"變奏+","orig":"變奏刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"吟遊詩人","jobId":"bard","skillSlot":"吟遊詩人主動技能：1","hasDefect":false,"tags":["增傷"],"effect":"【弦音射擊】 啟用樂想時傷害量增加，將弦音射擊視為演奏兼攻擊技能。超越：每階段最終傷害 +1.5%","fullText":"對吟遊詩人的弦音射擊技能進行變化。\n啟用樂想時傷害量增加，將弦音射擊視為演奏兼攻擊技能。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_392","name":"貫通+","orig":"貫通的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"劍術士","jobId":"swordmaster","skillSlot":"劍術士主動技能：1","hasDefect":false,"tags":["增傷"],"effect":"【鋼楔】 使用1次鋼楔或秘劍：鋼楔時，可以使用造成範圍傷害的快劍。超越：每階段最終傷害 +1.5%","fullText":"對劍術士的鋼楔技能進行變化。\n使用1次鋼楔或秘劍：鋼楔時，可以使用造成範圍傷害的快劍。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_393","name":"超音波+","orig":"超音波的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"長弓兵","jobId":"longbowman","skillSlot":"長弓兵主動技能：3","hasDefect":false,"tags":["增傷"],"effect":"【尋心者】 每個蓄力階段都會朝目標方向發射半月形衝擊波。半月形衝擊波會造成傷害並將敵人擊退。超越：每階段最終傷害 +1.5%","fullText":"對長弓兵的尋心者技能進行變化。\n每個蓄力階段都會朝目標方向發射半月形衝擊波。\n半月形衝擊波會造成傷害並將敵人擊退。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_394","name":"跳躍+","orig":"跳躍的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"格鬥家","jobId":"fighter","skillSlot":"格鬥家主動技能：2","hasDefect":false,"tags":["增傷"],"effect":"【衝擊踢】 著地時，攻擊範圍變大，並根據技能的移動距離，距離越遠傷害越大。超越：每階段最終傷害 +1.5%","fullText":"對格鬥家的衝擊踢技能產生變化。\n著地時，攻擊範圍變大，並根據技能的移動距離，距離越遠對敵人造成的傷害越大。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_395","name":"車輪+","orig":"車輪的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"祭司","jobId":"priest","skillSlot":"祭司主動技能：3","hasDefect":false,"tags":["增傷"],"effect":"【凱爾特十字】 凱爾特十字攻擊成功時，紋章的移動速度變慢且持續時間增加。超越：每階段最終傷害 +1.5%","fullText":"對祭司的凱爾特十字技能進行變化。\n凱爾特十字攻擊成功時，紋章的移動速度變慢且持續時間增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_396","name":"轉換+","orig":"轉換刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"舞者","jobId":"dancer","skillSlot":"舞者主動技能：1","hasDefect":false,"tags":["增傷","持續傷害"],"effect":"【右轉步】 使用右轉步技能時，根據當前靈感狀態施加灼燒或冰結並轉換狀態。超越：每階段最終傷害 +1.5%","fullText":"對舞者的右轉步技能進行變化。\n使用右轉步技能時，根據當前靈感狀態施加持續傷害：灼傷或持續傷害：冰凍並轉換狀態。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_397","name":"追蹤+","orig":"追蹤刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"弓手","jobId":"archer","skillSlot":"轉職弓手主動技能：4","hasDefect":false,"tags":["增傷","冷卻"],"effect":"【鷹式射擊】 當受到鷹式射擊影響的敵人死亡時，鷹式射擊的冷卻會重置。超越：每階段最終傷害 +1.5%","fullText":"對弓手的鷹式射擊技能產生變化。\n當受到鷹式射擊影響的敵人死亡時，鷹式射擊的冷卻時間會重置。\n超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_398","name":"速奏+","orig":"速奏的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"樂師","jobId":"musician","skillSlot":"樂師主動技能：4","hasDefect":false,"tags":["增傷","冷卻"],"effect":"【技巧：漸強】 使用技巧：漸強時，演奏技能冷卻縮短。超越：每階段最終傷害 +1.5%","fullText":"對樂師的技巧：漸強技能產生變化。\n使用技巧：漸強時，演奏技能的冷卻時間減少。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_399","name":"速行+","orig":"速行的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"雙刀客","jobId":"dualblades","skillSlot":"雙刀客主動技能：4","hasDefect":false,"tags":["增傷","冷卻","絕招","恢復輔助"],"effect":"【怒號疾風】 技能使用中，除絕招以外的主動冷卻恢復加快。超越：每階段最終傷害 +1.5%","fullText":"對雙刀客的怒號疾風技能產生變化。\n技能使用中，除絕招以外的主動技能冷卻時間恢復速度加快。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_400","name":"連結+","orig":"連結的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"祭司","jobId":"priest","skillSlot":"祭司主動技能：1","hasDefect":false,"tags":["增傷","恢復輔助"],"effect":"【召喚連結者】 連結者根據連結對象給予恢復和傷害時，恢復部分神聖力。使用召喚連結者以外的其他技能時，有20%機率重新發動連結者。超越：每階段最終傷害 +1.5%","fullText":"對祭司的召喚連結者技能進行變化。\n連結者根據連結對象給予恢復和傷害時，恢復部分神聖力。\n使用召喚連結者以外的其他技能時，有20%機率重新發動連結者。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_401","name":"連鎖+","orig":"連鎖的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"弩手","jobId":"crossbowman","skillSlot":"弩手主動技能：4","hasDefect":false,"tags":["增傷"],"effect":"【狂風弩箭】 狂風弩箭會附加電氣屬性，暴擊命中時會放出連鎖閃電，及其近距敵人造成傷害。超越：每階段最終傷害 +1.5%","fullText":"對弩手的狂風弩箭技能進行變化。 狂風弩箭會附加電氣屬性，暴擊命中時會放出連鎖閃電，對目標及其近距敵人造成傷害。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_402","name":"錨+","orig":"錨之刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"弓手","jobId":"archer","skillSlot":"轉職弓手主動技能：5","hasDefect":false,"tags":["增傷"],"effect":"【脫離步→錨射擊】 使用錨射擊時，不再造成傷害，但一段時間內自身造成傷害＋射程會增加。之後可以使用回到原位並攻擊敵人的鋼絲射擊技能。超越：每階段最終傷害 +1.5%","fullText":"將弓手的脫離步技能替換為錨射擊。 使用錨射擊時，不再造成傷害，但在一定時間內自身造成的傷害和射程會增加。 之後可以使用回到原位並攻擊敵人的鋼絲射擊技能。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_403","name":"閃光+","orig":"閃光的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"電擊術士","jobId":"lightningmage","skillSlot":"電擊術士主動技能：2","hasDefect":false,"tags":["增傷"],"effect":"【電磁風暴】 平時也能使用超越狀態的電磁風暴，但需要些許精神集中。電磁風暴的最大疊層數增加1。超越：每階段最終傷害 +1.5%","fullText":"對電擊術士的電磁風暴技能進行變化。\n平時也能使用超越狀態的電磁風暴，但需要些許精神集中。\n電磁風暴的最大疊層數增加1。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_404","name":"閃爍+","orig":"閃爍的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"魔法師","jobId":"mage","skillSlot":"魔法師主動技能：5","hasDefect":false,"tags":["增傷","恢復輔助"],"effect":"【魔力風暴】 瞬間移動到目標位置，以強勁的魔力風暴對周圍敵人造成範圍傷害，同時立即恢復一定量的魔力並獲得魔力護盾。再次使用技能時，引發魔力護盾爆炸對周圍敵人造成範圍傷害並立即向後方移動。超越：每階段最終傷害 +1.5%","fullText":"對魔法師的魔力風暴技能進行變化。\n瞬間移動到目標位置，以強勁的魔力風暴對周圍敵人造成範圍傷害，同時立即恢復一定量的魔力並獲得魔力護盾。\n再次使用技能時，引發魔力護盾爆炸對周圍敵人造成範圍傷害並立即向後方移動。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_405","name":"開花+","orig":"開花的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"治癒師","jobId":"healer","skillSlot":"治癒師主動技能：1","hasDefect":false,"tags":["增傷","冷卻","恢復輔助"],"effect":"【生命連結】 使用技能時，根據指定機率重置生命脈動技能的冷卻，並在短時間內增加生命脈動和防護的威力。超越：每階段最終傷害 +1.5%","fullText":"對治癒師的召喚光靈技能進行變化。 使用技能時，根據指定機率重置生命脈動技能的冷卻時間，並在短時間內增加生命脈動和防護的威力。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_406","name":"隕石+","orig":"隕石的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"魔法師","jobId":"mage","skillSlot":"魔法師主動技能：2","hasDefect":false,"tags":["增傷"],"effect":"【火焰球→流星打擊】 超越：每階段最終傷害 +1.5%","fullText":"將魔法師的火焰球技能替換為流星打擊。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_407","name":"隼+","orig":"隼的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"弓手","jobId":"archer","skillSlot":"弓手主動技能：4","hasDefect":false,"tags":["增傷"],"effect":"【鷹式射擊】 對被鷹式射擊弱化效果影響的目標發動風勢的跳彈效果時，若周圍沒有其他敵人，跳彈的箭矢會返回並再次攻擊目標。超越：每階段最終傷害 +1.5%","fullText":"對弓手的鷹式射擊技能產生變化。\n對被鷹式射擊弱化效果影響的目標發動風勢的跳彈效果時，若周圍沒有其他敵人，跳彈的箭矢會返回並再次攻擊目標。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_408","name":"集中+","orig":"集中的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"長弓兵","jobId":"longbowman","skillSlot":"長弓兵主動技能：5","hasDefect":false,"tags":["增傷"],"effect":"【烈焰箭】 技能可以進行蓄力，根據蓄力階段打擊範圍會向目標集中。超越：每階段最終傷害 +1.5%","fullText":"對長弓兵的烈焰箭技能進行變化。\n技能可以進行蓄力，根據蓄力階段打擊範圍會向目標集中。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_409","name":"雷霆+","orig":"雷霆的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"電擊術士","jobId":"lightningmage","skillSlot":"電擊術士主動技能：1","hasDefect":false,"tags":["增傷"],"effect":"【落雷】 充能階段減少，閃電數量增加。閃電集中於單一目標時的威力會小幅減少。超越：每階段最終傷害 +1.5%","fullText":"對電擊術士的落雷技能進行變化。 充能階段減少，閃電數量增加。此外，閃電集中於單一目標時的威力會小幅減少。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_410","name":"雷震+","orig":"雷霆的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"修道士","jobId":"monk","skillSlot":"修道士主動技能：2","hasDefect":false,"tags":["增傷"],"effect":"【霹靂擊】 使用霹靂擊時，立即發動覺悟效果。超越：每階段最終傷害 +1.5%","fullText":"對修道士的霹靂擊技能產生變化。\n使用霹靂擊時，立即發動覺悟效果。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_411","name":"雷鳴+","orig":"雷鳴的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"魔法師","jobId":"mage","skillSlot":"魔法師主動技能：1","hasDefect":false,"tags":["增傷"],"effect":"【雷電→雷霆】 召喚雷雲對範圍內的敵人一段時間內持續降下雷擊。變更為超載技能，傷害量和攻擊次數增加。超越：每階段最終傷害 +1.5%","fullText":"將魔法師的雷電技能替換為雷霆。 召喚雷雲對範圍內的敵人在一定時間內持續降下雷擊。 變更為超載技能，傷害量和攻擊次數增加。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_412","name":"電流+","orig":"電流的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"弩手","jobId":"crossbowman","skillSlot":"弩手主動技能：5","hasDefect":false,"tags":["增傷","持續傷害"],"effect":"【擴散弩箭】 34%機率過充電，無需消耗強化弩箭彈匣即可對周圍敵人造成感電的雷霆擴散弩箭。超越：每階段最終傷害 +1.5%","fullText":"對弩手的擴散弩箭技能產生變化。\n34%機率過充電，無需消耗強化弩箭彈匣即可對周圍敵人造成持續傷害：觸電的雷霆擴散弩箭。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_413","name":"霜刺+","orig":"霜刺的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"魔法師","jobId":"mage","skillSlot":"魔法師主動技能：3","hasDefect":false,"tags":["增傷"],"effect":"【冰晶匕首】 召喚的冰塊碎片數量增加至十二個，召喚後立即朝目標連續發射冰塊碎片。超越：每階段最終傷害 +1.5%","fullText":"對魔法師的冰晶匕首技能進行變化。\n召喚的冰塊碎片數量增加至十二個，召喚後立即朝目標連續發射冰塊碎片。\n超越刻印時，對敵人造成的最終傷害每階段增加1.5%。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_414","name":"霸氣+","orig":"霸氣的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"戰士","jobId":"warrior","skillSlot":"戰士主動技能：5","hasDefect":false,"tags":["增傷"],"effect":"【戰場怒吼】 吶喊傷害大幅增加，技能使用時鬥志上升效果消失。超越：每階段最終傷害 +1.5%","fullText":"對戰士的戰場怒吼技能進行變化。\n吶喊傷害大幅增加，技能使用時鬥志上升效果消失。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_415","name":"霹靂+","orig":"霹靂的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"電擊術士","jobId":"lightningmage","skillSlot":"電擊術士主動技能：1","hasDefect":false,"tags":["增傷"],"effect":"【落雷】 充能時間和魔力消耗量增加，對單一目標進行攻擊時威力大幅增加。超越：每階段最終傷害 +1.5%","fullText":"對電擊術士的落雷技能進行變化。\n充能時間和魔力消耗量增加，對單一目標進行攻擊時威力大幅增加。\n超越刻印時，對敵人造成的最終傷害每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_416","name":"靈巧+","orig":"靈巧的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"弓手","jobId":"archer","skillSlot":"弓手主動技能：3","hasDefect":false,"tags":["增傷","生存"],"effect":"【側步】 使用側步技能時，獲得要害迴避及移動速度增加效果。超越：每階段最終傷害 +1.5%","fullText":"對弓手的側步技能產生變化。\n使用側步技能時，獲得要害迴避及移動速度增加效果。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_417","name":"青焰+","orig":"青焰的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"火焰術士","jobId":"firemage","skillSlot":"火焰術士主動技能：3","hasDefect":false,"tags":["增傷"],"effect":"【烈焰火炮】 消耗所有熱氣向目標發射爆炸的火焰球。火焰球周圍敵人造成與消耗熱氣量成正比的傷害，並根據燃燒之魂階段額外增幅傷害量。超越：每階段最終傷害 +1.5%","fullText":"對火焰術士的烈焰火炮技能進行變化。 消耗所有熱氣向目標發射爆炸的火焰球。 火焰球對目標周圍敵人造成與消耗熱氣量成正比的傷害，並根據燃燒之魂階段額外增幅傷害量。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_418","name":"飛燕+","orig":"飛燕的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"長弓兵","jobId":"longbowman","skillSlot":"長弓兵主動技能：3","hasDefect":false,"tags":["增傷","持續傷害"],"effect":"【尋心者】 蓄力動作消失，可快速使用技能，命中時造成創傷。使用技能時，發動狙擊術。超越：每階段最終傷害 +1.5%","fullText":"對長弓兵的尋心者技能進行變化。\n蓄力動作消失，可快速使用技能，命中時造成持續傷害：創傷。\n使用技能時，發動狙擊術。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_419","name":"魅惑+","orig":"魅惑的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"樂師","jobId":"musician","skillSlot":"樂師主動技能：2","hasDefect":false,"tags":["增傷"],"effect":"【演奏：小夜曲】 變更為單一目標技能，施加餘韻，使其每次受到樂師攻擊時承受額外傷害。超越：每階段最終傷害 +1.5%","fullText":"對樂師的演奏：小夜曲技能進行變化。\n變更為單一目標技能，對目標施加弱化效果：餘韻，使其每次受到樂師攻擊時承受額外傷害。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_8_s1_accessory_420","name":"極光+","orig":"極光的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"冰霜術士","jobId":"icemage","skillSlot":"冰霜術士主動技能：5","hasDefect":false,"tags":["增傷"],"effect":"【霜凍法球→霜凍天球】 引爆霜凍球體造成範圍傷害，並製造冰幕保護隊友。超越：每階段最終傷害 +1.5%","fullText":"將冰霜術士的霜凍法球技能替換為霜凍天球。\n引爆霜凍球體造成範圍傷害，並製造冰幕保護隊友。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_accessory_421","name":"基本","orig":"基本的刻印","slot":"accessory","star":6,"rarity":"精英","season":"S1","job":"雙刀客","jobId":"dualblades","skillSlot":"雙刀客主動技能：3","hasDefect":false,"tags":["冷卻"],"effect":"【旋轉突襲、螺旋突襲】 移動效果消失，旋轉突襲、螺旋突襲傷害判定視為普攻。旋轉突襲冷卻增加","fullText":"變更雙刀客的旋轉突襲、螺旋突襲技能。\n移動效果消失，旋轉突襲、螺旋突襲傷害判定視為基本攻擊。旋轉突襲冷卻時間增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_accessory_422","name":"封鎖","orig":"封鎖的刻印","slot":"accessory","star":6,"rarity":"精英","season":"S1","job":"大劍戰士","jobId":"greatsword","skillSlot":"大劍戰士主動技能：3","hasDefect":false,"tags":["冷卻","恢復輔助","生存"],"effect":"【跺腳和肩撞】 無論姿勢如何都能使用肩撞。施放肩撞時，提高戰鬥節奏；突進期間防禦力增加，不會倒地並產生護盾。肩撞技能冷卻減少","fullText":"變更大劍戰士的跺腳和肩撞技能。\n無論姿勢如何都能使用肩撞。施放肩撞時，提高戰鬥節奏；突進期間防禦力增加，不會倒地並產生護盾。\n此外，肩撞技能冷卻時間減少。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_accessory_423","name":"岩石","orig":"岩石的刻印","slot":"accessory","star":6,"rarity":"精英","season":"S1","job":"魔法師","jobId":"mage","skillSlot":"魔法師主動技能：4","hasDefect":false,"tags":[],"effect":"【念動力】 生成的岩石環繞身體並向目標飛去造成範圍傷害","fullText":"變更魔法師的念動力技能。\n生成的岩石環繞身體並向目標飛去造成範圍傷害。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_accessory_424","name":"平靜","orig":"平靜的刻印","slot":"accessory","star":6,"rarity":"精英","season":"S1","job":"劍術士","jobId":"swordmaster","skillSlot":"劍術士主動技能：4","hasDefect":false,"tags":[],"effect":"【秘劍】 使用秘劍時，消耗集中，使自己造成的傷害一段時間內增加","fullText":"變更劍術士的秘劍技能。\n使用秘劍時，消耗集中，使自己造成的傷害在一定時間內增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_accessory_425","name":"喚起","orig":"換氣的刻印","slot":"accessory","star":6,"rarity":"精英","season":"S1","job":"電擊術士","jobId":"lightningmage","skillSlot":"電擊術士主動技能：5","hasDefect":false,"tags":[],"effect":"為電擊術士的過載技能帶來變化。引導過載期間，將獲得過載效果疊加，每次使用技能時將失去一層疊加","fullText":"為電擊術士的過載技能帶來變化。\n引導過載期間，將獲得過載效果疊加，每次使用技能時將失去一層疊加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_accessory_426","name":"弱點","orig":"弱點的刻印","slot":"accessory","star":6,"rarity":"精英","season":"S1","job":"格鬥家","jobId":"fighter","skillSlot":"格鬥家主動技能：1","hasDefect":false,"tags":["連擊","生存"],"effect":"【蓄力拳】 蓄力動作消失，迎擊時留下弱點暴露\n【敵人施展的下一次連段】將部分無視防禦力並增加暴擊機率","fullText":"變更格鬥家的蓄力拳技能。\n蓄力動作消失，迎擊時留下弱化效果：弱點暴露。\n對擁有弱點暴露的敵人施展的下一次連段技能將部分無視防禦力並增加暴擊機率。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_accessory_427","name":"散彈","orig":"散彈的刻印","slot":"accessory","star":6,"rarity":"精英","season":"S1","job":"弩手","jobId":"crossbowman","skillSlot":"弩手主動技能：5","hasDefect":false,"tags":["冷卻","絕招"],"effect":"【擴散弩箭】 獲得大量絕招量條並造成強力傷害，但技能會進入冷卻","fullText":"變更弩手的擴散弩箭技能。\n獲得大量絕招量條並造成強力傷害，但技能會進入冷卻。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_accessory_428","name":"極點","orig":"極點的刻印","slot":"accessory","star":6,"rarity":"精英","season":"S1","job":"戰士","jobId":"warrior","skillSlot":"戰士主動技能：4","hasDefect":false,"tags":["持續傷害","冷卻"],"effect":"【突刺】 變更為單一目標技能，持有把握時機效果期間威力大幅增加。鬥志達到頂峰時，額外造成創傷，並減少其他技能的剩餘冷卻","fullText":"變更戰士的突刺技能。\n變更為單一目標技能，持有把握時機效果期間威力大幅增加。\n鬥志達到頂峰時，額外造成持續傷害：創傷，並減少其他技能的剩餘冷卻時間。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_accessory_429","name":"水晶","orig":"水晶的刻印","slot":"accessory","star":6,"rarity":"精英","season":"S1","job":"冰霜術士","jobId":"icemage","skillSlot":"冰霜術士主動技能：1","hasDefect":false,"tags":["持續傷害"],"effect":"【水晶之刃】 使用水晶之刃時，命中受冰凍影響的對象時暴擊機率增加，暴擊命中時對其套用冰凍","fullText":"變更冰霜術士的水晶之刃技能。\n使用水晶之刃時，命中受持續傷害：冰凍影響的對象時暴擊機率增加，暴擊命中時對其套用持續傷害：冰凍。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_accessory_430","name":"注入","orig":"注入的刻印","slot":"accessory","star":6,"rarity":"精英","season":"S1","job":"盜賊","jobId":"thief","skillSlot":"盜賊主動技能：5","hasDefect":false,"tags":[],"effect":"【隱身】 一定時間內，毒爆傷害提高","fullText":"變更盜賊的隱身技能。\n一定時間內，毒爆造成的傷害增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_accessory_431","name":"點火","orig":"發火刻印","slot":"accessory","star":6,"rarity":"精英","season":"S1","job":"火焰術士","jobId":"firemage","skillSlot":"火焰術士主動技能：5","hasDefect":false,"tags":[],"effect":"為火焰術士的爆炸技能帶來變化。使用技能時，將依引爆的敵人與火焰數量成正比生成熱氣一段時間","fullText":"為火焰術士的爆炸技能帶來變化。\n使用技能時，將依引爆的敵人與火焰數量成正比生成熱氣一段時間。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_accessory_432","name":"祝福","orig":"祝福的刻印","slot":"accessory","star":6,"rarity":"精英","season":"S1","job":"祭司","jobId":"priest","skillSlot":"祭司主動技能：1","hasDefect":false,"tags":["增傷"],"effect":"【召喚連結者】 當連結者連接到友軍目標時，自己與連結對象傷害會大幅增加。追加攻擊效果變更為造成範圍傷害，且發動機率增加為100%，但發動週期增加","fullText":"變更祭司的召喚連結者技能。\n當連結者連接到友軍目標時，自己與連結對象對敵人造成的傷害會大幅增加。\n此外，追加攻擊效果變更為造成範圍傷害，且發動機率增加為100%，但發動週期增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_accessory_433","name":"調律","orig":"調律刻印","slot":"accessory","star":6,"rarity":"精英","season":"S1","job":"樂師","jobId":"musician","skillSlot":"樂師主動技能：1","hasDefect":false,"tags":[],"effect":"【演奏：琶音】 使用技能時，情緒依指定機率增加，依情緒增加的量，於一定時間內強化技巧技能的威力","fullText":"變更樂師的演奏：琶音技能。\n使用技能時，情緒依指定機率增加，依情緒增加的量，於一定時間內強化技巧技能的威力。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_accessory_434","name":"變奏","orig":"變奏的刻印","slot":"accessory","star":6,"rarity":"精英","season":"S1","job":"吟遊詩人","jobId":"bard","skillSlot":"吟遊詩人主動技能：1","hasDefect":false,"tags":[],"effect":"為吟遊詩人的弦音射擊技能帶來變化。若有啟動的樂想，傷害量將會增加，且弦音射擊將被視為演奏與打擊技能","fullText":"為吟遊詩人的弦音射擊技能帶來變化。\n若有啟動的樂想，傷害量將會增加，且弦音射擊將被視為演奏與打擊技能。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_accessory_435","name":"轉換","orig":"轉換的刻印","slot":"accessory","star":6,"rarity":"精英","season":"S1","job":"舞者","jobId":"dancer","skillSlot":"舞者主動技能：1","hasDefect":false,"tags":["持續傷害"],"effect":"【右轉步】 使用右轉步技能時，依目前靈感狀態套用灼傷或冰凍，並切換狀態","fullText":"變更舞者的右轉步技能。\n使用右轉步技能時，依目前靈感狀態套用持續傷害：灼傷或持續傷害：冰凍，並切換狀態。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_accessory_436","name":"追蹤","orig":"追蹤的刻印","slot":"accessory","star":6,"rarity":"精英","season":"S1","job":"弓手","jobId":"archer","skillSlot":"轉職弓手主動技能：4","hasDefect":false,"tags":["冷卻"],"effect":"【鷹式射擊】 受鷹式射擊影響的敵人死亡時，鷹式射擊的冷卻將重置","fullText":"變更弓手的鷹式射擊技能。\n受鷹式射擊影響的敵人死亡時，鷹式射擊的冷卻時間將重置。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_accessory_437","name":"開花","orig":"開花的刻印","slot":"accessory","star":6,"rarity":"精英","season":"S1","job":"治癒師","jobId":"healer","skillSlot":"治癒師主動技能：1","hasDefect":false,"tags":["冷卻","恢復輔助"],"effect":"為治癒師的召喚光靈技能帶來變化。使用技能時，將依指定機率重置生命脈動技能的冷卻，並使生命脈動與防護的威力短暫增加","fullText":"為治癒師的召喚光靈技能帶來變化。\n使用技能時，將依指定機率重置生命脈動技能的冷卻時間，並使生命脈動與防護的威力短暫增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_accessory_438","name":"雷震","orig":"雷霆的刻印","slot":"accessory","star":6,"rarity":"精英","season":"S1","job":"修道士","jobId":"monk","skillSlot":"修道士主動技能：2","hasDefect":false,"tags":[],"effect":"為修道士的霹靂擊技能帶來變化。使用霹靂擊時，將立即發動覺悟效果","fullText":"為修道士的霹靂擊技能帶來變化。\n使用霹靂擊時，將立即發動覺悟效果。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s1_accessory_439","name":"飛燕","orig":"飛燕的刻印","slot":"accessory","star":6,"rarity":"精英","season":"S1","job":"長弓兵","jobId":"longbowman","skillSlot":"長弓兵主動技能：3","hasDefect":false,"tags":["持續傷害"],"effect":"【尋心者】 蓄力動作消失使技能快速使用，命中時造成創傷。使用技能時發動狙擊術","fullText":"變更長弓兵的尋心者技能。\n蓄力動作消失使技能快速使用，命中時造成持續傷害：創傷。\n使用技能時發動狙擊術。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_440","name":"二重奏+","orig":"二重奏的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"樂師","jobId":"musician","skillSlot":"樂師主動技能：4","hasDefect":false,"tags":["冷卻"],"effect":"【技巧：漸強】 冷卻小幅增加，但最大疊層數增加 1","fullText":"變更樂師的技巧：漸強技能。\n冷卻時間小幅增加，但最大疊層數增加 1。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_441","name":"來臨+","orig":"來臨的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"舞者","jobId":"dancer","skillSlot":"舞者主動技能：3","hasDefect":false,"tags":["冷卻"],"effect":"【前進步】 根據前進步移動的距離按比例減少冷卻","fullText":"變更舞者的前進步技能。\n根據前進步移動的距離按比例減少冷卻時間。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_442","name":"兇星+","orig":"兇星的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"樂師","jobId":"musician","skillSlot":"樂師主動技能：3","hasDefect":false,"tags":[],"effect":"【演奏：星之奏鳴曲→演奏：混沌夜曲】","fullText":"將樂師的演奏：星之奏鳴曲技能替換為演奏：混沌夜曲。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_443","name":"光暈+","orig":"光暈的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"治癒師","jobId":"healer","skillSlot":"治癒師主動技能：5","hasDefect":false,"tags":["恢復輔助"],"effect":"【召喚輝光】 在治癒師和以生命連結連結的目標位置召喚支援戰鬥的光之結晶，持續一定時間","fullText":"變更治癒師的召喚輝光技能。\n在治癒師和以生命連結連結的目標位置召喚支援戰鬥的光之結晶，持續一定時間。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_444","name":"光束+","orig":"光束的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"祭司","jobId":"priest","skillSlot":"祭司主動技能：5","hasDefect":false,"tags":[],"effect":"【聖矛→穿刺之光】 發射小型光之矛，貫穿直線路徑上的所有敵人","fullText":"將祭司的聖矛技能替換為穿刺之光。\n發射小型光之矛，貫穿直線路徑上的所有敵人。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_445","name":"光輝+","orig":"光輝的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"修道士","jobId":"monk","skillSlot":"修道士主動技能：5","hasDefect":false,"tags":["冷卻"],"effect":"【化身】 冷卻與持續時間大幅減少，化身啟動時，從修道士身上迸發強烈光芒，對周圍所有敵人造成傷害","fullText":"變更修道士的化身技能。\n冷卻時間與持續時間大幅減少，化身啟動時，從修道士身上迸發強烈光芒，對周圍所有敵人造成傷害。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_446","name":"內傷+","orig":"內傷的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"長弓兵","jobId":"longbowman","skillSlot":"長弓兵主動技能：1","hasDefect":false,"tags":["持續傷害"],"effect":"【破殼者】 技能攻擊時追加造成創傷的內傷效果","fullText":"變更長弓兵的破殼者技能。\n技能攻擊時額外施加會造成持續傷害：創傷的弱化效果：內傷。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_447","name":"共鳴+","orig":"共鳴的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"樂師","jobId":"musician","skillSlot":"樂師主動技能：1","hasDefect":false,"tags":["持續傷害"],"effect":"【演奏：琶音】 迷惑的持續傷害最多8層","fullText":"變更樂師的演奏：琶音技能。\n弱化效果：迷惑的持續傷害最多可疊加8次。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_448","name":"冬的+","orig":"冬的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"冰霜術士","jobId":"icemage","skillSlot":"冰霜術士主動技能：4","hasDefect":false,"tags":[],"effect":"【冰封領域】 一段時間內每秒傷害量增加","fullText":"變更冰霜術士的冰封領域技能。\n在一定時間內每秒傷害量增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_449","name":"冰劍+","orig":"冰劍的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"冰霜術士","jobId":"icemage","skillSlot":"冰霜術士主動技能：1","hasDefect":false,"tags":[],"effect":"【水晶之刃】 每生成一定量的冰霜就獲得冰霜劍，冰霜劍累積到一定數量以上時強化為水晶之劍","fullText":"變更冰霜術士的水晶之刃技能。\n每生成一定量的冰霜就獲得冰霜劍，冰霜劍累積到一定數量以上時強化為水晶之劍。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_450","name":"冰柱+","orig":"冰柱的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"冰霜術士","jobId":"icemage","skillSlot":"冰霜術士主動技能：3","hasDefect":false,"tags":["冷卻"],"effect":"【冰棘】 體力降至一定以下時，自動發動冰棘且不消耗資源和冷卻","fullText":"變更冰霜術士的冰棘技能。\n體力降至一定以下時，自動發動冰棘且不消耗資源和冷卻時間。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_451","name":"前進+","orig":"前進的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"格鬥家","jobId":"fighter","skillSlot":"格鬥家主動技能：2","hasDefect":false,"tags":["連擊"],"effect":"【衝擊踢】 變更為突進技能，最後的連續技、連段技能傷害量增加","fullText":"變更格鬥家的衝擊踢技能。\n變更為突進技能，最後的連續技、連段技能傷害量增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_452","name":"力場+","orig":"力場的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"電擊術士","jobId":"lightningmage","skillSlot":"電擊術士主動技能：2","hasDefect":false,"tags":[],"effect":"【電磁風暴】進行變更。發動魔力爆發攻擊時，電磁風暴消失之處會短暫生成一個造成傷害並吸引敵人的力場","fullText":"對電擊術士的電磁風暴技能進行變更。\n發動魔力爆發攻擊時，電磁風暴消失之處會短暫生成一個造成傷害並吸引敵人的力場。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_453","name":"包覆+","orig":"包覆的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"治癒師","jobId":"healer","skillSlot":"治癒師主動技能：4","hasDefect":false,"tags":["恢復輔助"],"effect":"【防護】 短暫時間內受到傷害額外減少","fullText":"變更治癒師的防護技能。\n短暫時間內受到傷害額外減少。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_454","name":"北風+","orig":"北風的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"冰霜術士","jobId":"icemage","skillSlot":"冰霜術士主動技能：2","hasDefect":false,"tags":["冷卻"],"effect":"【冰川裂刃】 冰川裂刃的技能使用速度和可使用次數增加，冷卻減少","fullText":"變更冰霜術士的冰川裂刃技能。\n冰川裂刃的技能使用速度和可使用次數增加，冷卻時間減少。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_455","name":"博愛+","orig":"博愛的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"樂師","jobId":"musician","skillSlot":"樂師主動技能：2","hasDefect":false,"tags":[],"effect":"【演奏：小夜曲】 魅惑前方所有敵人。以漸強強化時威力大幅增加","fullText":"變更樂師的演奏：小夜曲技能。\n魅惑前方所有敵人。以漸強強化時威力大幅增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_456","name":"即興+","orig":"即興的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"吟遊詩人","jobId":"bard","skillSlot":"吟遊詩人主動技能：4","hasDefect":false,"tags":[],"effect":"【吟遊詩歌】 沒有構思的樂想時，以不協調的變奏演奏對周圍所有敵人造成強力傷害","fullText":"變更吟遊詩人的吟遊詩歌技能。\n沒有構思的樂想時，以不協調的變奏演奏對周圍所有敵人造成強力傷害。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_457","name":"反擊+","orig":"反擊的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"大劍戰士","jobId":"greatsword","skillSlot":"大劍戰士主動技能：2","hasDefect":false,"tags":["強擊","無防備"],"effect":"【上升重擊】 可以進行技能蓄力造成更大傷害。蓄力中若受到傷害，蓄力階段會立刻達到最大。若受到破防傷害，則以更強的破防傷害反擊。獲得雙倍的不屈","fullText":"變更大劍戰士的上升重擊技能。\n可以進行技能蓄力造成更大傷害。\n蓄力中若受到傷害，蓄力階段會立刻達到最大。若受到破防傷害，則以更強的破防傷害反擊。此外，獲得雙倍的強化效果：不屈。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_458","name":"反轉+","orig":"反轉的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"弩手","jobId":"crossbowman","skillSlot":null,"hasDefect":true,"tags":[],"effect":"【滑步】 向前滑行並一次裝填2個強化弩箭彈匣","fullText":"變更弩手的滑步技能。\n向前滑行並一次裝填2個強化弩箭彈匣。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_459","name":"咆哮+","orig":"咆哮的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"戰士","jobId":"warrior","skillSlot":null,"hasDefect":true,"tags":[],"effect":"【戰場怒吼】 鬥志達到頂峰時，賦予我方的傷害增加效果會強化，並引發極為強力的衝擊波擊倒周圍所有敵人","fullText":"變更戰士的戰場怒吼技能。\n鬥志達到頂峰時，賦予我方的傷害增加效果會強化，並引發極為強力的衝擊波擊倒周圍所有敵人。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_460","name":"和弦+","orig":"和弦的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"吟遊詩人","jobId":"bard","skillSlot":null,"hasDefect":true,"tags":[],"effect":"【三連音】 根據構思的樂想演奏三首曲子之一來獲得額外效果","fullText":"變更吟遊詩人的三連音技能。\n根據構思的樂想演奏三首曲子之一來獲得額外效果。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_461","name":"喝采+","orig":"喝采的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"舞者","jobId":"dancer","skillSlot":null,"hasDefect":true,"tags":[],"effect":"【即興演出】 【隊友賦予】攻擊時的追加攻擊效果","fullText":"變更舞者的即興演出技能。\n對一定範圍內的隊友賦予技能攻擊時的追加攻擊效果。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_462","name":"嘲弄+","orig":"嘲弄的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"吟遊詩人","jobId":"bard","skillSlot":null,"hasDefect":true,"tags":[],"effect":"【旋律衝擊】 使用旋律衝擊時，可以使用一次進行勝利演奏的凱旋表演技能","fullText":"變更吟遊詩人的旋律衝擊技能。\n使用旋律衝擊時，可以使用一次進行勝利演奏的凱旋表演技能。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_463","name":"噴發+","orig":"噴發的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"火焰術士","jobId":"firemage","skillSlot":null,"hasDefect":true,"tags":[],"effect":"【閃燃】 技能啟動期間，每消耗30點熱氣，技能持續時間增加1秒。持續時間增加時會額外釋放火焰波動，且追加火焰波動不受持續時間增加量影響，只會發生1次","fullText":"變更火焰術士的閃燃技能。\n技能啟動期間，每消耗30點熱氣，技能持續時間增加1秒。\n持續時間增加時會額外釋放火焰波動，且追加火焰波動不受持續時間增加量影響，只會發生1次。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_464","name":"因果+","orig":"因果的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"修道士","jobId":"monk","skillSlot":null,"hasDefect":true,"tags":["連擊","攻擊速度"],"effect":"【奔襲】 啟動的真言越多，連擊次數越多。奔襲會改為也視為普攻，並受到攻速影響","fullText":"變更修道士的奔襲技能。\n啟動的真言越多，連擊次數越多。\n此外，奔襲會改為也視為基本攻擊，並受到攻擊速度影響。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_465","name":"堅韌+","orig":"堅韌的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"長弓兵","jobId":"longbowman","skillSlot":null,"hasDefect":true,"tags":[],"effect":"【翼之穿刺】 標槍支援攻擊以目標為中心落下3次，總傷害量小幅增加","fullText":"變更長弓兵的翼之穿刺技能。\n標槍支援攻擊以目標為中心落下3次，總傷害量小幅增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_466","name":"報應+","orig":"報應的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"修道士","jobId":"monk","skillSlot":null,"hasDefect":true,"tags":[],"effect":"【霹靂擊】 同時啟動力量、光、淨化真言時，可10秒內使用一次霹靂掌","fullText":"變更修道士的霹靂擊技能。\n同時啟動力量、光、淨化真言時，可在 10 秒內使用一次霹靂掌。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_467","name":"增幅+","orig":"增幅的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"魔法師","jobId":"mage","skillSlot":null,"hasDefect":true,"tags":["持續傷害"],"effect":"【魔力風暴】 元素和諧一段時間內發動，元素持續傷害量增加","fullText":"變更魔法師的魔力風暴技能。\n元素和諧在一定時間內發動，元素持續傷害量增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_468","name":"壓抑+","orig":"壓抑的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"治癒師","jobId":"healer","skillSlot":null,"hasDefect":true,"tags":["恢復輔助"],"effect":"【幻痛】 凝聚生命力的魔力球體在敵人和隊友之間移動，引發多次爆炸","fullText":"變更治癒師的幻痛技能。\n凝聚生命力的魔力球體在敵人和隊友之間移動，引發多次爆炸。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_469","name":"壓迫+","orig":"壓迫的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"劍術士","jobId":"swordmaster","skillSlot":null,"hasDefect":true,"tags":[],"effect":"【鞘擊】 鞘擊或秘劍：鞘擊技能的攻擊強化為影響敵人周圍的範圍傷害","fullText":"變更劍術士的鞘擊技能。\n鞘擊或秘劍：鞘擊技能的攻擊強化為影響敵人周圍的範圍傷害。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_470","name":"導管+","orig":"導管的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"電擊術士","jobId":"lightningmage","skillSlot":null,"hasDefect":true,"tags":["恢復輔助"],"effect":"【分岔閃電→閃電導管】 對單一目標造成傷害並施加閃電導管。攻擊被施加閃電導管的敵人時，造成額外範圍傷害並少量恢復魔力","fullText":"將電擊術士的分岔閃電技能替換為閃電導管。\n對單一目標造成傷害並施加弱化效果：閃電導管。\n攻擊被施加閃電導管的敵人時，造成額外範圍傷害並少量恢復魔力。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_471","name":"山崩+","orig":"山崩的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"魔法師","jobId":"mage","skillSlot":null,"hasDefect":true,"tags":["增傷"],"effect":"【念動力】 將大量岩石碎片連續射向目標造成傷害，並一段時間內提高元素傷害","fullText":"變更魔法師的念動力技能。\n將大量岩石碎片連續射向目標造成傷害，並在一定時間內提高對敵人造成的元素傷害。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_472","name":"崩塌+","orig":"崩塌的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"長弓兵","jobId":"longbowman","skillSlot":null,"hasDefect":true,"tags":["無防備"],"effect":"【震盪射擊】 技能傷害量增加，以迎擊命中時，使目標進入破防狀態","fullText":"變更長弓兵的震盪射擊技能。\n技能傷害量增加，以迎擊命中時，使目標進入破防狀態。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_473","name":"席捲+","orig":"席捲的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"弓手","jobId":"archer","skillSlot":null,"hasDefect":true,"tags":["增傷","冷卻"],"effect":"【強力射擊】 將風力生成至最大值，並在短時間內增加傷害。冷卻增加","fullText":"變更弓手的強力射擊技能。\n將風力生成至最大值，並在短時間內增加對敵人造成的傷害。\n冷卻時間增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_474","name":"帷幕+","orig":"帷幕的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"電擊術士","jobId":"lightningmage","skillSlot":null,"hasDefect":true,"tags":["追加打擊","生存"],"effect":"【閃電球】進行變更。效果持續期間，技能追加打擊機率與要害迴避機率增加，要害迴避時會釋放閃電波，對周圍敵人造成傷害","fullText":"對電擊術士的閃電球技能進行變更。\n效果持續期間，技能追加打擊機率與要害迴避機率增加，要害迴避時會釋放閃電波，對周圍敵人造成傷害。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_475","name":"干擾+","orig":"干擾的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"弩手","jobId":"crossbowman","skillSlot":null,"hasDefect":true,"tags":[],"effect":"【滑步】 向前方廣範圍發射擴散弩箭，對多數敵人造成更大傷害","fullText":"變更弩手的滑步技能。\n向前方廣範圍發射擴散弩箭，對多數敵人造成更大傷害。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_476","name":"強化+","orig":"強化的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"雙刀客","jobId":"dualblades","skillSlot":null,"hasDefect":true,"tags":[],"effect":"【怒號疾風】 使用強化技能時，怒號疾風技能傷害量增加","fullText":"變更雙刀客的怒號疾風技能。\n使用強化技能時，怒號疾風技能傷害量增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_477","name":"彈力+","orig":"彈力的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"大劍戰士","jobId":"greatsword","skillSlot":null,"hasDefect":true,"tags":[],"effect":"【劈斬】 可以進行技能蓄力造成更大傷害。使用劈斬時，根據蓄力階段獲得彈力效果。使用劈斬以外的蓄力技能時，消耗彈力效果來增加蓄力階段","fullText":"變更大劍戰士的劈斬技能。\n可以進行技能蓄力造成更大傷害。\n使用劈斬時，根據蓄力階段獲得彈力效果。\n使用劈斬以外的蓄力技能時，消耗彈力效果來增加蓄力階段。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_478","name":"急襲+","orig":"急襲的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"吟遊詩人","jobId":"bard","skillSlot":null,"hasDefect":true,"tags":["冷卻"],"effect":"【弦音射擊】 使用弦音射擊時，短時間內技能使用速度增加；接續演奏技能使用時，弦音射擊的冷卻會依狂熱效果階段額外減少","fullText":"變更吟遊詩人的弦音射擊技能。\n使用弦音射擊時，短時間內技能使用速度增加；接續演奏技能使用時，弦音射擊的冷卻時間會依狂熱效果階段額外減少。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_479","name":"悸動+","orig":"悸動的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"治癒師","jobId":"healer","skillSlot":null,"hasDefect":true,"tags":["無防備","冷卻","恢復輔助"],"effect":"【生命脈動】 冷卻減少，且即使對未處於破防狀態的敵人，也會始終造成增加後的傷害","fullText":"變更治癒師的生命脈動技能。\n冷卻時間減少，且即使對未處於破防狀態的敵人，也會始終造成增加後的傷害。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_480","name":"憤怒+","orig":"憤怒的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"大劍戰士","jobId":"greatsword","skillSlot":null,"hasDefect":true,"tags":["無防備"],"effect":"【跺腳和肩撞】 使用肩撞時，戰鬥節奏上升。跺腳的話會追加破防傷害","fullText":"變更大劍戰士的跺腳和肩撞技能。\n使用肩撞時，戰鬥節奏上升。\n使用跺腳時，追加破防傷害。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_481","name":"截斷+","orig":"截斷的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"大劍戰士","jobId":"greatsword","skillSlot":null,"hasDefect":true,"tags":["冷卻"],"effect":"【迴旋斬】 技能的冷卻與傷害量增加，且最大疊層數增加","fullText":"變更大劍戰士的迴旋斬技能。\n技能的冷卻時間與傷害量增加，且最大疊層數增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_482","name":"投擲+","orig":"投擲的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"盜賊","jobId":"thief","skillSlot":null,"hasDefect":true,"tags":["冷卻"],"effect":"【投擲炸彈】 盜賊技能造成暴擊時，投擲炸彈冷卻縮短","fullText":"變更盜賊的投擲炸彈技能。\n盜賊技能造成暴擊時，投擲炸彈的冷卻時間減少。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_483","name":"擊破+","orig":"擊破的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"格鬥家","jobId":"fighter","skillSlot":null,"hasDefect":true,"tags":[],"effect":"【爆裂拳】 爆裂拳命中時，如果周圍沒有其他敵人，則發動追加攻擊","fullText":"變更格鬥家的爆裂拳技能。\n爆裂拳命中時，如果周圍沒有其他敵人，則對目標發動追加攻擊。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_484","name":"放電+","orig":"放電的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"電擊術士","jobId":"lightningmage","skillSlot":null,"hasDefect":true,"tags":[],"effect":"【過載】進行變更。過載效果持續期間，會對周圍敵人釋放閃電束造成週期性傷害，依過載疊加數，閃電束的數量與威力會增加，但作為交換，其他技能傷害逐漸增加的效果將會消失。將破壞的閃光技能替換為對周圍造成範圍傷害的閃電風暴","fullText":"對電擊術士的過載技能進行變更。\n過載效果持續期間，會對周圍敵人釋放閃電束造成週期性傷害，依過載疊加數，閃電束的數量與威力會增加，但作為交換，其他技能傷害逐漸增加的效果將會消失。\n此外，將破壞的閃光技能替換為對周圍造成範圍傷害的閃電風暴。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_485","name":"斬擊+","orig":"斬擊的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"戰士","jobId":"warrior","skillSlot":null,"hasDefect":true,"tags":["持續傷害","強擊"],"effect":"【劍刃重擊】 總是快速攻擊周圍圓形範圍內的敵人，並額外使其陷入灼傷狀態。依命中的敵人數量，傷害量會增加","fullText":"變更戰士的劍刃重擊技能。\n總是快速攻擊周圍圓形範圍內的敵人，並額外使其陷入持續傷害：灼傷狀態。\n依命中的敵人數量，傷害量會增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_486","name":"旋轉+","orig":"旋轉的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"大劍戰士","jobId":"greatsword","skillSlot":null,"hasDefect":true,"tags":["冷卻"],"effect":"【迴旋斬】 增加旋轉次數，斬擊更多敵人。使用時間和冷卻大幅增加","fullText":"變更大劍戰士的迴旋斬技能。\n增加旋轉次數，斬擊更多敵人。\n使用時間和冷卻時間大幅增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_487","name":"暮色+","orig":"暮色的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"盜賊","jobId":"thief","skillSlot":null,"hasDefect":true,"tags":["冷卻"],"effect":"【隱身】 使用隱身技能時，除隱身以外冷卻縮短","fullText":"變更盜賊的隱身技能。\n使用隱身技能時，除隱身以外的冷卻時間減少。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_488","name":"會心+","orig":"會心的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"大劍戰士","jobId":"greatsword","skillSlot":null,"hasDefect":true,"tags":[],"effect":"【大劍術】 使用大劍術時，根據蓄力階段獲得增加的暴擊機率，敵人體力低於一定比例時，暴擊機率加倍","fullText":"變更大劍戰士的大劍術技能。\n使用大劍術時，根據蓄力階段獲得增加的暴擊機率，敵人體力低於一定比例時，暴擊機率加倍。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_489","name":"業火+","orig":"業火的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"修道士","jobId":"monk","skillSlot":null,"hasDefect":true,"tags":["恢復輔助"],"effect":"【治癒→業火】 消耗所有神聖力造成傷害並恢復周圍隊友","fullText":"將修道士的治癒技能替換為業火。\n消耗所有神聖力對目標造成傷害並恢復周圍隊友。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_490","name":"極光+","orig":"極光的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"冰霜術士","jobId":"icemage","skillSlot":null,"hasDefect":true,"tags":[],"effect":"【霜凍法球→霜凍天球】 引爆霜凍球體造成範圍傷害，並製造冰幕保護隊友","fullText":"將冰霜術士的霜凍法球技能替換為霜凍天球。\n引爆霜凍球體造成範圍傷害，並製造冰幕保護隊友。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_491","name":"機智+","orig":"機智的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"吟遊詩人","jobId":"bard","skillSlot":null,"hasDefect":true,"tags":[],"effect":"【上升風車→假裝被打】 向後退開並奇襲敵人，並構思樂想：反擊","fullText":"將吟遊詩人的上升風車技能替換為假裝被打。\n向後退開並奇襲敵人，並構思樂想：反擊。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_492","name":"欺瞞+","orig":"欺瞞的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"吟遊詩人","jobId":"bard","skillSlot":null,"hasDefect":true,"tags":["絕招"],"effect":"【上升風車→裝死】 倒地狀態時，立即起身並向周圍敵人發射特殊彈進行攻擊和弱化。微調技能的傷害量與絕招量條獲得量增加","fullText":"將吟遊詩人的上升風車技能替換為裝死。\n倒地狀態時，立即起身並向周圍敵人發射特殊彈進行攻擊和弱化。\n此外，微調技能的傷害量與絕招量條獲得量增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_493","name":"毒性+","orig":"毒性的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"盜賊","jobId":"thief","skillSlot":null,"hasDefect":true,"tags":["持續傷害"],"effect":"【投擲炸彈】 爆炸屬性變更為毒屬性，造成中毒","fullText":"變更盜賊的投擲炸彈技能。\n爆炸屬性變更為毒屬性，造成持續傷害：中毒。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_494","name":"毒霧+","orig":"毒霧的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"盜賊","jobId":"thief","skillSlot":null,"hasDefect":false,"tags":["持續傷害","生存"],"effect":"【毒陷阱】 毒霧一段時間內跟隨自身移動，對範圍內的敵人造成中毒。在毒霧範圍內時，自身的要害迴避增加","fullText":"變更盜賊的毒陷阱技能。\n毒霧在一定時間內跟隨自身移動，對範圍內的敵人造成持續傷害：中毒。在毒霧範圍內時，自身的要害迴避增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_495","name":"波浪+","orig":"波浪的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"治癒師","jobId":"healer","skillSlot":null,"hasDefect":false,"tags":["恢復輔助"],"effect":"【生命脈動】 最大疊層數增加，對更多隊友和敵人目標分別給予治療或傷害。透過生命脈動傳遞生命連結效果時，賦予周圍隊友的強化效果威力提升","fullText":"變更治癒師的生命脈動技能。\n最大疊層數增加，對更多隊友和敵人目標分別給予治療或傷害。\n此外，透過生命脈動傳遞生命連結效果時，賦予周圍隊友的強化效果威力提升。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_496","name":"淨化+","orig":"淨化的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"修道士","jobId":"monk","skillSlot":null,"hasDefect":false,"tags":["持續傷害","恢復輔助"],"effect":"【守護陣】 製造護盾時，解除隊友的所有屬性持續傷害","fullText":"變更修道士的守護陣技能。\n製造護盾時，解除隊友的所有屬性持續傷害。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_497","name":"清爽+","orig":"清爽的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"舞者","jobId":"dancer","skillSlot":null,"hasDefect":false,"tags":["攻擊速度"],"effect":"【旋轉步】 以旋轉步強化的遠程攻擊傷害量在一定次數內增加，持有該效果期間攻速加快。被強化的普攻命中的敵人一段時間內受到自身更大傷害","fullText":"變更舞者的旋轉步技能。\n以旋轉步強化的遠程攻擊傷害量在一定次數內增加，持有該效果期間攻擊速度加快。此外，被強化的基本攻擊命中的敵人在一定時間內受到自身更大傷害。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_498","name":"滿月+","orig":"滿月的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"雙刀客","jobId":"dualblades","skillSlot":null,"hasDefect":false,"tags":["無防備","冷卻"],"effect":"【雙重新月】 對被破防的敵人使用時，雙重新月冷卻完全減少。冷卻減少效果每隔一定時間只能發動一次","fullText":"變更雙刀客的雙重新月技能。\n對被破防的敵人使用時，雙重新月冷卻時間完全減少。冷卻時間減少效果每隔一定時間只能發動一次。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_499","name":"漩渦+","orig":"漩渦的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"雙刀客","jobId":"dualblades","skillSlot":null,"hasDefect":false,"tags":[],"effect":"將雙刀客的螺旋突襲技能替換為3960颶風","fullText":"將雙刀客的螺旋突襲技能替換為3960颶風。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_500","name":"火力+","orig":"火力的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"火焰術士","jobId":"firemage","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【烈焰火炮】 熱氣在50以上時，消耗5點熱氣，以強化形態施放","fullText":"變更火焰術士的烈焰火炮技能。\n熱氣在50以上時，消耗5點熱氣，以強化形態施放。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_501","name":"火柱+","orig":"火柱的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"火焰術士","jobId":"firemage","skillSlot":null,"hasDefect":false,"tags":["冷卻"],"effect":"【火焰風暴】 技能啟動時立即造成爆炸傷害，正在施放技能的敵人會被高高拋向空中。威力減少，但技能連續使用次數增加且冷卻減少","fullText":"變更火焰術士的火焰風暴技能。\n技能啟動時立即造成爆炸傷害，正在施放技能的敵人會被高高拋向空中。\n威力減少，但技能連續使用次數增加且冷卻時間減少。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_502","name":"火種+","orig":"火種的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"火焰術士","jobId":"firemage","skillSlot":null,"hasDefect":false,"tags":["冷卻"],"effect":"【疾火連彈】 同時發射多顆火球，對前方所有敵人造成傷害。冷卻增加，但攻擊範圍與熱氣生成量增加","fullText":"變更火焰術士的疾火連彈技能。\n同時發射多顆火球，對前方所有敵人造成傷害。\n冷卻時間增加，但攻擊範圍與熱氣生成量增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_503","name":"火藥+","orig":"火藥的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"弩手","jobId":"crossbowman","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【爆裂射擊】 使用技能時，於一定時間內自身造成的火焰屬性傷害增加","fullText":"變更弩手的爆裂射擊技能。\n使用技能時，於一定時間內自身造成的火焰屬性傷害增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_504","name":"灰燼+","orig":"灰燼的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"火焰術士","jobId":"firemage","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【爆炸→交叉火力】 不立即引爆周圍的火焰，而是將其凝聚成火球形態向目標發射","fullText":"將火焰術士的爆炸技能替換為交叉火力。\n不立即引爆周圍的火焰，而是將其凝聚成火球形態向目標發射。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_505","name":"熱情+","orig":"熱情的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"舞者","jobId":"dancer","skillSlot":null,"hasDefect":false,"tags":["增傷","持續傷害"],"effect":"【風車】 使用風車時對敵人造成持續傷害，該效果可透過熱情類型的技能延長持續時間","fullText":"變更舞者的風車技能。\n使用風車時對敵人造成持續傷害，該效果可透過熱情類型的技能延長持續時間。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_506","name":"熱血+","orig":"熱血的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"格鬥家","jobId":"fighter","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【空翻踢】 將腳上蓄積的火焰之力以劍刃形態釋放，對前方敵人造成範圍傷害","fullText":"變更格鬥家的空翻踢技能。\n將腳上蓄積的火焰之力以劍刃形態釋放，對前方敵人造成範圍傷害。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_507","name":"熱風+","orig":"熱風的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"火焰術士","jobId":"firemage","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【火焰風暴】 火焰漩渦持續時間和傷害大幅增加，並依造成傷害的敵人數量生成熱氣","fullText":"變更火焰術士的火焰風暴技能。\n火焰漩渦持續時間和傷害大幅增加，並依造成傷害的敵人數量生成熱氣。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_508","name":"爆發力+","orig":"爆發力的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"格鬥家","jobId":"fighter","skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"【後退步】 以後退步對敵人造成傷害時，敵人的移動速度減慢","fullText":"變更格鬥家的後退步技能。\n以後退步對敵人造成傷害時，敵人的移動速度減慢。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_509","name":"犧牲+","orig":"犧牲的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"祭司","jobId":"priest","skillSlot":null,"hasDefect":false,"tags":["恢復輔助"],"effect":"【聖域】 消耗雙倍體力，製造提供雙倍神聖力持續恢復效果和更強力恢復效果的強化聖域","fullText":"變更祭司的聖域技能。\n消耗雙倍體力，製造提供雙倍神聖力持續恢復效果和更強力恢復效果的強化聖域。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_510","name":"狡猾+","orig":"狡猾的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"盜賊","jobId":"thief","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【螺旋匕首】 攻擊範圍增加，且過載階段上限提升至 3 階段","fullText":"變更盜賊的螺旋匕首技能。\n攻擊範圍增加，且過載階段上限提升至 3 階段。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_511","name":"猛攻+","orig":"猛攻的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"戰士","jobId":"warrior","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【連續斬】 在格擋狀態下，技能將轉化為制壓，對敵人發動猛烈的連續攻擊，並短暫增加攻擊力","fullText":"變更戰士的連續斬技能。\n在格擋狀態下，技能將轉化為制壓，對敵人發動猛烈的連續攻擊，並短暫增加攻擊力。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_512","name":"猛烈+","orig":"猛烈的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"劍術士","jobId":"swordmaster","skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"【看破】 看破成功時，一定時間內劍術士對敵人造成追加傷害","fullText":"變更劍術士的看破技能。\n看破成功時，一定時間內劍術士對敵人造成追加傷害。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_513","name":"疾馳+","orig":"疾馳的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"雙刀客","jobId":"dualblades","skillSlot":null,"hasDefect":false,"tags":["冷卻"],"effect":"【滑行狂怒】 使用雷電狂怒時重置滑行狂怒的冷卻，34% 機率額外獲得1個疾風資源","fullText":"變更雙刀客的滑行狂怒技能。\n使用雷電狂怒時重置滑行狂怒的冷卻時間，34% 機率額外獲得1個疾風資源。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_514","name":"矯捷+","orig":"矯捷的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"弓手","jobId":"archer","skillSlot":null,"hasDefect":false,"tags":["冷卻"],"effect":"【強力射擊】 無論是否發動疾馳之風，施法時間都會縮短。可使用次數增加1次，冷卻減少","fullText":"變更弓手的強力射擊技能。\n無論是否發動疾馳之風，施法時間都會縮短。\n此外可使用次數增加1次，冷卻時間減少。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_515","name":"破碎+","orig":"破碎的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"長弓兵","jobId":"longbowman","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【破殼者】 破殼者命中目標時，在其周圍產生衝擊波造成範圍傷害。被範圍傷害命中的敵人，所受到傷害增加","fullText":"變更長弓兵的破殼者技能。\n破殼者命中目標時，在其周圍產生衝擊波造成範圍傷害。\n被範圍傷害命中的敵人，所受到傷害增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_516","name":"碎片+","orig":"碎片的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"冰霜術士","jobId":"icemage","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【冰棘】 冰棘啟動狀態下每次被攻擊時，反擊傷害和效果結束時的爆炸傷害增加","fullText":"變更冰霜術士的冰棘技能。\n冰棘啟動狀態下每次被攻擊時，反擊傷害和效果結束時的爆炸傷害增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_517","name":"祝聖+","orig":"祝聖的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"修道士","jobId":"monk","skillSlot":null,"hasDefect":false,"tags":["恢復輔助"],"effect":"【化身】 化身效果持續期間恢復力增加","fullText":"變更修道士的化身技能。\n化身效果持續期間恢復力增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_518","name":"突擊+","orig":"突擊的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"戰士","jobId":"warrior","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【突刺→貫穿】 將全力集中於劍尖，發動強力突進攻擊","fullText":"將戰士的突刺技能替換為貫穿。\n將全力集中於劍尖，對目標發動強力突進攻擊。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_519","name":"突進+","orig":"突進的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"戰士","jobId":"warrior","skillSlot":null,"hasDefect":false,"tags":["無防備"],"effect":"【盾牌猛擊】 短距離突進攻擊敵人，若敵人正在準備技能，則造成2倍傷害。被破防狀態下也可以使用","fullText":"變更戰士的盾牌猛擊技能。\n短距離突進攻擊敵人，若敵人正在準備技能，則造成2倍傷害。\n處於破防狀態下也可以使用。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_520","name":"簡潔+","orig":"簡潔的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"舞者","jobId":"dancer","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【旋轉步】 使用旋轉步後，下一個技能傷害提高","fullText":"變更舞者的旋轉步技能。\n使用旋轉步後，下一個技能造成的傷害增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_521","name":"終章+","orig":"終章的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"樂師","jobId":"musician","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【技巧：高潮】 變更為單一目標技能，目標身上的弱化效果越多傷害量越高","fullText":"變更樂師的技巧：高潮技能。\n變更為單一目標技能，目標身上的弱化效果越多傷害量越高。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_522","name":"縝密+","orig":"縝密的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"盜賊","jobId":"thief","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【奇襲】 根據過載階段，奇襲技能的暴擊機率增加","fullText":"變更盜賊的奇襲技能。\n根據過載階段，奇襲技能的暴擊機率增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_523","name":"羽翼+","orig":"羽翼的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"祭司","jobId":"priest","skillSlot":null,"hasDefect":false,"tags":["恢復輔助"],"effect":"【神聖之翼→天堂之門】 召喚週期性散發鳥形光團的魔法陣。根據對象給予恢復或傷害，消耗神聖力時恢復量增加","fullText":"將祭司的神聖之翼技能替換為天堂之門。\n召喚週期性散發鳥形光團的魔法陣。\n根據對象給予恢復或傷害，消耗神聖力時恢復量增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_524","name":"聖戰+","orig":"聖戰的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"祭司","jobId":"priest","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【聖域】 在聖域內時，祭司所有消耗神聖力技能的傷害量增加","fullText":"變更祭司的聖域技能。\n在聖域內時，祭司所有消耗神聖力技能的傷害量增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_525","name":"脫身+","orig":"脫身的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"弓手","jobId":"archer","skillSlot":null,"hasDefect":false,"tags":["無防備"],"effect":"【脫離步】 即使在破防狀態下也能使用脫離步，並解除自身的破防狀態","fullText":"變更弓手的脫離步技能。\n即使在破防狀態下也能使用脫離步，並解除自身的破防狀態。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_526","name":"致命性+","orig":"致命性的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"弓手","jobId":"archer","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【連珠箭】 在疾馳之風狀態下運用時，可以使用致命射擊技能","fullText":"變更弓手的連珠箭技能。\n在疾馳之風狀態下運用時，可以使用致命射擊技能。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_527","name":"舞者+","orig":"舞者的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"劍術士","jobId":"swordmaster","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【疾風斬】 每次使用疾風斬和秘劍：疾風斬時，根據集中狀態與否，技能使用速度更加加快","fullText":"變更劍術士的疾風斬技能。\n每次使用疾風斬和秘劍：疾風斬時，根據是否處於集中狀態，技能使用速度更快。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_528","name":"落花+","orig":"落花的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"劍術士","jobId":"swordmaster","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【秘劍：落花】 使用所有不同的秘劍：落花技能後，可以使用傷害量高的秘劍：落花：落花","fullText":"變更劍術士的秘劍：落花技能。\n使用所有不同的秘劍：落花技能後，可以使用傷害量高的秘劍：落花：落花。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_529","name":"落雷+","orig":"落雷的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"魔法師","jobId":"mage","skillSlot":null,"hasDefect":false,"tags":["持續傷害"],"effect":"【雷電】 對被連鎖雷擊命中的敵人頭頂降下閃電，對周圍敵人造成範圍傷害，並施加觸電。雷霆可對同一敵人造成重複傷害","fullText":"變更魔法師的雷電技能。\n對被連鎖雷擊命中的敵人頭頂降下閃電，對周圍敵人造成範圍傷害，並施加持續傷害：觸電。\n雷霆可對同一敵人造成重複傷害","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_530","name":"蝴蝶+","orig":"蝴蝶的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"舞者","jobId":"dancer","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【右轉步】 使用右轉步時，會飛出3隻追蹤敵人的蝴蝶。技能會始終以朝目標突進的形式使用","fullText":"變更舞者的右轉步技能。\n使用右轉步時，會飛出3隻追蹤敵人的蝴蝶。\n此外，技能會始終以朝目標突進的形式使用。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_531","name":"血風+","orig":"血風的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"劍術士","jobId":"swordmaster","skillSlot":null,"hasDefect":false,"tags":["持續傷害"],"effect":"【疾風斬】 使用技能時，額外造成創傷","fullText":"變更劍術士的疾風斬技能。\n使用技能時，額外造成持續傷害：創傷。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_532","name":"衝撞+","orig":"衝撞的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"格鬥家","jobId":"fighter","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【蓄力拳】 將擊中的敵人擊飛遠處，被擊飛的敵人撞擊地點周圍的敵人受到範圍傷害","fullText":"變更格鬥家的蓄力拳技能。\n將擊中的敵人擊飛遠處，被擊飛的敵人撞擊地點周圍的敵人受到範圍傷害。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_533","name":"裂傷+","orig":"裂傷的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"雙刀客","jobId":"dualblades","skillSlot":null,"hasDefect":false,"tags":["冷卻"],"effect":"【分裂斬】 攻擊時釋放劍氣，對前方造成範圍傷害。冷卻減少","fullText":"變更雙刀客的分裂斬技能。\n攻擊時釋放劍氣，對前方造成範圍傷害。冷卻時間減少。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_534","name":"觸電+","orig":"觸電的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"弩手","jobId":"crossbowman","skillSlot":null,"hasDefect":false,"tags":["增傷","持續傷害"],"effect":"【震撼爆裂】 使用注入電氣屬性的弩箭對敵人造成觸電，一定時間內暴擊機率增加","fullText":"變更弩手的震撼爆裂技能。\n使用注入電氣屬性的弩箭對敵人造成持續傷害：觸電，一定時間內暴擊機率增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_535","name":"誓約+","orig":"誓約的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"治癒師","jobId":"healer","skillSlot":null,"hasDefect":false,"tags":["持續傷害","恢復輔助"],"effect":"【生命連結】 根據連結對象是敵人還是隊友，給予持續恢復效果並增加移動速度，或造成持續傷害並減少移動速度。與隊友連結時產生的光之波動威力增加","fullText":"變更治癒師的生命連結技能。\n根據連結對象是敵人還是隊友，給予持續恢復效果並增加移動速度，或造成持續傷害並減少移動速度。\n此外，與隊友連結時產生的光之波動威力增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_536","name":"貫通+","orig":"貫通的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"劍術士","jobId":"swordmaster","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【鋼楔】 使用鋼楔或秘劍：鋼楔1次後，可以使用造成範圍傷害的快劍","fullText":"變更劍術士的鋼楔技能。\n使用鋼楔或秘劍：鋼楔1次後，可以使用造成範圍傷害的快劍。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_537","name":"超音波+","orig":"超音波的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"長弓兵","jobId":"longbowman","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【尋心者】 每個蓄力階段向目標方向發射半月形衝擊波。半月形衝擊波造成傷害並向後擊退","fullText":"變更長弓兵的尋心者技能。\n每個蓄力階段向目標方向發射半月形衝擊波。\n半月形衝擊波造成傷害並向後擊退。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_538","name":"跳躍+","orig":"跳躍的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"格鬥家","jobId":"fighter","skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"【衝擊踢】 著地時攻擊範圍變大，根據技能的移動距離，距離越遠對敵人造成越大傷害","fullText":"變更格鬥家的衝擊踢技能。\n著地時攻擊範圍變大，根據技能的移動距離，距離越遠對敵人造成越大傷害。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_539","name":"車輪+","orig":"車輪的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"祭司","jobId":"priest","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【凱爾特十字】 凱爾特十字攻擊成功時，紋章的移動速度變慢，持續時間增加","fullText":"變更祭司的凱爾特十字技能。\n凱爾特十字攻擊成功時，紋章的移動速度變慢，持續時間增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_540","name":"速奏+","orig":"速奏的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"樂師","jobId":"musician","skillSlot":null,"hasDefect":false,"tags":["冷卻"],"effect":"【技巧：漸強】 使用技巧：漸強時，演奏技能冷卻縮短","fullText":"變更樂師的技巧：漸強技能。\n使用技巧：漸強時，演奏技能的冷卻時間減少。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_541","name":"速行+","orig":"速行的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"雙刀客","jobId":"dualblades","skillSlot":null,"hasDefect":false,"tags":["冷卻","絕招","恢復輔助"],"effect":"【怒號疾風】 使用技能期間，除絕招外的主動冷卻恢復加快","fullText":"變更雙刀客的怒號疾風技能。\n使用技能期間，除絕招外的主動技能冷卻時間恢復速度加快。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_542","name":"連結+","orig":"連結的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"祭司","jobId":"priest","skillSlot":null,"hasDefect":false,"tags":["恢復輔助"],"effect":"【召喚連結者】 連結者根據連結對象進行恢復和傷害時，部分恢復神聖力。使用召喚連結者以外的其他技能時，20% 機率重新發動連結者","fullText":"變更祭司的召喚連結者技能。\n連結者根據連結對象進行恢復和傷害時，部分恢復神聖力。\n使用召喚連結者以外的其他技能時，20% 機率重新發動連結者。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_543","name":"連鎖+","orig":"連鎖的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"弩手","jobId":"crossbowman","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【狂風弩箭】 狂風弩箭附加電氣屬性，暴擊命中時釋放連鎖閃電，和鄰近敵人也造成傷害","fullText":"變更弩手的狂風弩箭技能。\n狂風弩箭附加電氣屬性，暴擊命中時釋放連鎖閃電，對目標和鄰近敵人也造成傷害。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_544","name":"閃爍+","orig":"閃爍的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"魔法師","jobId":"mage","skillSlot":null,"hasDefect":false,"tags":["恢復輔助"],"effect":"【魔力風暴】 瞬間移動到目標位置，以猛烈的魔力風暴對周圍敵人造成範圍傷害，同時立即恢復一定量的魔力並獲得魔力護盾。再次施放技能時，引發魔力護盾爆炸，對周圍敵人造成範圍傷害，並立即向後方移動","fullText":"變更魔法師的魔力風暴技能。\n瞬間移動到目標位置，以猛烈的魔力風暴對周圍敵人造成範圍傷害，同時立即恢復一定量的魔力並獲得魔力護盾。\n再次施放技能時，引發魔力護盾爆炸，對周圍敵人造成範圍傷害，並立即向後方移動。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_545","name":"隕石+","orig":"隕石的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"魔法師","jobId":"mage","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【火焰球→流星打擊】","fullText":"將魔法師的火焰球技能替換為流星打擊。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_546","name":"隼的+","orig":"隼的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"弓手","jobId":"archer","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【鷹式射擊】 若對帶有鷹式射擊弱化效果的目標觸發風勢的跳彈效果，但附近沒有其他敵人，跳彈的箭矢將折返並再次攻擊該目標","fullText":"變更弓手的鷹式射擊技能。\n若對帶有鷹式射擊弱化效果的目標觸發風勢的跳彈效果，但附近沒有其他敵人，跳彈的箭矢將折返並再次攻擊該目標","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_547","name":"集中+","orig":"集中的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"長弓兵","jobId":"longbowman","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【烈焰箭】 可以進行技能蓄力，根據蓄力階段攻擊範圍向目標集中","fullText":"變更長弓兵的烈焰箭技能。\n可以進行技能蓄力，根據蓄力階段攻擊範圍向目標集中。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_548","name":"雷霆+","orig":"雷霆的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"電擊術士","jobId":"lightningmage","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【落雷】進行變更。蓄力階段減少，雷電的數量增加。雷電集中於單一目標時的威力小幅減少","fullText":"對電擊術士的落雷技能進行變更。\n蓄力階段減少，雷電的數量增加。此外，雷電集中於單一目標時的威力小幅減少。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_549","name":"電流+","orig":"電流的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"弩手","jobId":"crossbowman","skillSlot":null,"hasDefect":false,"tags":["持續傷害"],"effect":"【擴散弩箭】 34% 機率過充電，可以在不消耗強化弩箭彈匣的情況下對周圍敵人造成觸電的雷霆擴散弩箭","fullText":"變更弩手的擴散弩箭技能。\n34% 機率過充電，可以在不消耗強化弩箭彈匣的情況下對周圍敵人造成持續傷害：觸電的雷霆擴散弩箭。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_550","name":"霜刺+","orig":"霜刺的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"魔法師","jobId":"mage","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【冰晶匕首】 召喚的冰塊碎片數量增加到十二個，召喚後立即向目標連續發射冰塊碎片","fullText":"變更魔法師的冰晶匕首技能。\n召喚的冰塊碎片數量增加到十二個，召喚後立即向目標連續發射冰塊碎片。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_551","name":"霸氣+","orig":"霸氣的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"戰士","jobId":"warrior","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【戰場怒吼】 怒吼傷害大幅增加，下一次使用的技能傷害量僅限1次大幅增強。使用技能時，鬥志提升效果會消失","fullText":"變更戰士的戰場怒吼技能。\n怒吼傷害大幅增加，下一次使用的技能傷害量僅限1次大幅增強。使用技能時，鬥志提升效果會消失。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_552","name":"霹靂+","orig":"霹靂的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"電擊術士","jobId":"lightningmage","skillSlot":null,"hasDefect":false,"tags":[],"effect":"【落雷】進行變更。蓄力時間與魔力消耗量增加，攻擊集中於單一目標時的威力大幅增加","fullText":"對電擊術士的落雷技能進行變更。\n蓄力時間與魔力消耗量增加，攻擊集中於單一目標時的威力大幅增加。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_6_s0_accessory_553","name":"靈巧+","orig":"靈巧的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"弓手","jobId":"archer","skillSlot":null,"hasDefect":false,"tags":["生存"],"effect":"【側步】 使用側步技能時，獲得要害迴避和移動速度增加效果","fullText":"變更弓手的側步技能。\n使用側步技能時，獲得要害迴避和移動速度增加效果。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"kr_acc_dw_bind","name":"束縛+","orig":"束縛的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"暗黑術士","jobId":"dark-wizard","skillSlot":"暗黑術士主動技能：2","hasDefect":false,"tags":["增傷"],"effect":"變更暗黑術士的黑暗之握技能。 對一定範圍內的所有敵人套用效果，越接近中心位置造成的傷害越大。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%。","fullText":"變更暗黑術士的黑暗之握技能。\n對一定範圍內的所有敵人套用效果，越接近中心位置造成的傷害越大。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%。","st":{},"mx":{},"fl":{},"nc":["變更暗黑術士的黑暗之握技能。"]},{"id":"kr_acc_dw_corrupt","name":"墮落+","orig":"墮落的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"暗黑術士","jobId":"dark-wizard","skillSlot":"暗黑術士主動技能：4","hasDefect":false,"tags":["增傷"],"effect":"變更暗黑術士的扭曲的聖域技能。 引導結束時，聖域將依引導時間成正比，額外維持一段時間。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%。","fullText":"變更暗黑術士的扭曲的聖域技能。\n引導結束時，聖域將依引導時間成正比，額外維持一段時間。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%。","st":{},"mx":{},"fl":{},"nc":["變更暗黑術士的扭曲的聖域技能。"]},{"id":"kr_acc_dw_madness","name":"狂氣+","orig":"狂氣的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"暗黑術士","jobId":"dark-wizard","skillSlot":"暗黑術士主動技能：5","hasDefect":false,"tags":["攻擊力","增傷","無防備"],"effect":"變更暗黑術士的混沌的祭禮技能。 所有儀式技能各使用一次後，可使用一次儀式：黃昏時刻。 立即進入附身狀態並使攻擊力增加，被侵蝕至極限後數值固定。在被破防或施放黑暗之前，黃昏時刻將無限持續。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%。","fullText":"變更暗黑術士的混沌的祭禮技能。\n所有儀式技能各使用一次後，可使用一次儀式：黃昏時刻。\n立即進入附身狀態並使攻擊力增加，被侵蝕至極限後數值固定。在被破防或施放黑暗之前，黃昏時刻將無限持續。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%。","st":{},"mx":{},"fl":{},"nc":["變更暗黑術士的混沌的祭禮技能。"]},{"id":"kr_acc_dw_abyss","name":"深淵+","orig":"深淵的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"暗黑術士","jobId":"dark-wizard","skillSlot":"暗黑術士主動技能：3","hasDefect":false,"tags":["增傷","生存"],"effect":"變更暗黑術士的黑色長槍技能。 於附身狀態下，將消耗部分剩餘體力，變化為造成龐大傷害的深淵之槍。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%。","fullText":"變更暗黑術士的黑色長槍技能。\n於附身狀態下，將消耗部分剩餘體力，變化為造成龐大傷害的深淵之槍。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%。","st":{},"mx":{},"fl":{},"nc":["變更暗黑術士的黑色長槍技能。","於附身狀態下，將消耗部分剩餘體力，變化為造成龐大傷害的深淵之槍。"]},{"id":"kr_acc_dw_extract","name":"榨取+","orig":"榨取的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"暗黑術士","jobId":"dark-wizard","skillSlot":"暗黑術士主動技能：1","hasDefect":false,"tags":["增傷","生存"],"effect":"變更暗黑術士的生命力吸收技能。 暗黑術士剩餘體力越少，威力越增加。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%。","fullText":"變更暗黑術士的生命力吸收技能。\n暗黑術士剩餘體力越少，威力越增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%。","st":{},"mx":{},"fl":{},"nc":["變更暗黑術士的生命力吸收技能。"]},{"id":"kr_acc_dw_narak","name":"地獄+","orig":"地獄的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"暗黑術士","jobId":"dark-wizard","skillSlot":"暗黑術士主動技能：4","hasDefect":false,"tags":["增傷","持續傷害"],"effect":"將暗黑術士的扭曲的聖域技能替換為扭曲的誓約。 對敵人刻下不祥紋章，造成強力的持續傷害。施放時暗黑術士被侵蝕至極限，依此時生成的侵蝕值成正比增加威力。 攻擊被刻上紋章的敵人時，持續傷害量會逐漸增加。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%。","fullText":"將暗黑術士的扭曲的聖域技能替換為扭曲的誓約。\n對敵人刻下不祥紋章，造成強力的持續傷害。施放時暗黑術士被侵蝕至極限，依此時生成的侵蝕值成正比增加威力。\n攻擊被刻上紋章的敵人時，持續傷害量會逐漸增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%。","st":{},"mx":{},"fl":{},"nc":["將暗黑術士的扭曲的聖域技能替換為扭曲的誓約。"]},{"id":"r_8_s1_accessory_dw_priest","name":"祭司長+","orig":"祭司長的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"暗黑術士","jobId":"dark-wizard","skillSlot":"暗黑術士主動技能：5","hasDefect":false,"tags":["攻擊力","增傷","技能速度"],"effect":"變更暗黑術士的混沌的祭禮技能。 使用儀式技能時，短暫期間內攻擊力、技能使用速度、施法速度增加。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%。","fullText":"變更暗黑術士的混沌的祭禮技能。\n使用儀式技能時，短暫期間內攻擊力、技能使用速度、施法速度增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%。","st":{},"mx":{},"fl":{},"nc":["變更暗黑術士的混沌的祭禮技能。"]},{"id":"r_8_s1_accessory_dw_temper","name":"節制+","orig":"節制的刻印+","slot":"accessory","star":8,"rarity":"傳說","season":"S1","job":"暗黑術士","jobId":"dark-wizard","skillSlot":"暗黑術士主動技能：1","hasDefect":false,"tags":["增傷","恢復輔助","生存"],"effect":"變更暗黑術士的生命力吸收技能。 冷卻時間與傷害量大幅增加，侵蝕減少效果消失。 處於附身狀態下施放時，體力恢復量不再增加，但傷害量大幅增加。 超越刻印時，對敵人造成的最終傷害量每階段增加1.5%。","fullText":"變更暗黑術士的生命力吸收技能。\n冷卻時間與傷害量大幅增加，侵蝕減少效果消失。\n處於附身狀態下施放時，體力恢復量不再增加，但傷害量大幅增加。\n超越刻印時，對敵人造成的最終傷害量每階段增加1.5%。","st":{},"mx":{},"fl":{},"nc":["變更暗黑術士的生命力吸收技能。"]},{"id":"r_6_s1_accessory_dw_priest","name":"祭司長","orig":"祭司長的刻印","slot":"accessory","star":6,"rarity":"精英","season":"S1","job":"暗黑術士","jobId":"dark-wizard","skillSlot":"暗黑術士主動技能：5","hasDefect":false,"tags":["攻擊力","技能速度"],"effect":"變更暗黑術士的混沌的祭禮技能。 使用儀式技能時，短暫期間內攻擊力、技能使用速度、施法速度增加。","fullText":"變更暗黑術士的混沌的祭禮技能。\n使用儀式技能時，短暫期間內攻擊力、技能使用速度、施法速度增加。","st":{},"mx":{},"fl":{},"nc":["變更暗黑術士的混沌的祭禮技能。"]},{"id":"r_6_s0_accessory_dw_bind","name":"束縛+","orig":"束縛的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"暗黑術士","jobId":"dark-wizard","skillSlot":"暗黑術士主動技能：2","hasDefect":false,"tags":["增傷"],"effect":"變更暗黑術士的黑暗之握技能。 對一定範圍內的所有敵人套用效果，越接近中心位置造成的傷害越大。","fullText":"變更暗黑術士的黑暗之握技能。\n對一定範圍內的所有敵人套用效果，越接近中心位置造成的傷害越大。","st":{},"mx":{},"fl":{},"nc":["變更暗黑術士的黑暗之握技能。"]},{"id":"r_6_s0_accessory_dw_corrupt","name":"墮落+","orig":"墮落的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"暗黑術士","jobId":"dark-wizard","skillSlot":"暗黑術士主動技能：4","hasDefect":false,"tags":[],"effect":"為暗黑術士的扭曲的聖域技能帶來變化。 引導結束時，聖域將依引導時間成正比，額外維持一段時間。","fullText":"為暗黑術士的扭曲的聖域技能帶來變化。\n引導結束時，聖域將依引導時間成正比，額外維持一段時間。","st":{},"mx":{},"fl":{},"nc":["為暗黑術士的扭曲的聖域技能帶來變化。"]},{"id":"r_6_s0_accessory_dw_madness","name":"狂氣+","orig":"狂氣的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"暗黑術士","jobId":"dark-wizard","skillSlot":"暗黑術士主動技能：5","hasDefect":false,"tags":["攻擊力","無防備"],"effect":"變更暗黑術士的混沌的祭禮技能。 所有儀式技能各使用一次後，可使用一次儀式：黃昏時刻。 立即進入附身狀態並使攻擊力增加，被侵蝕至極限後數值固定。在被破防或施放黑暗之前，黃昏時刻將無限持續。","fullText":"變更暗黑術士的混沌的祭禮技能。\n所有儀式技能各使用一次後，可使用一次儀式：黃昏時刻。\n立即進入附身狀態並使攻擊力增加，被侵蝕至極限後數值固定。在被破防或施放黑暗之前，黃昏時刻將無限持續。","st":{},"mx":{},"fl":{},"nc":["變更暗黑術士的混沌的祭禮技能。"]},{"id":"r_6_s0_accessory_dw_abyss","name":"深淵+","orig":"深淵的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"暗黑術士","jobId":"dark-wizard","skillSlot":"暗黑術士主動技能：3","hasDefect":false,"tags":["生存"],"effect":"為暗黑術士的黑色長槍技能帶來變化。 於附身狀態下，將消耗部分剩餘體力，變化為造成龐大傷害的深淵之槍。","fullText":"為暗黑術士的黑色長槍技能帶來變化。\n於附身狀態下，將消耗部分剩餘體力，變化為造成龐大傷害的深淵之槍。","st":{},"mx":{},"fl":{},"nc":["為暗黑術士的黑色長槍技能帶來變化。","於附身狀態下，將消耗部分剩餘體力，變化為造成龐大傷害的深淵之槍。"]},{"id":"r_6_s0_accessory_dw_extract","name":"榨取+","orig":"榨取的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"暗黑術士","jobId":"dark-wizard","skillSlot":"暗黑術士主動技能：1","hasDefect":false,"tags":["增傷","生存"],"effect":"變更暗黑術士的生命力吸收技能。 暗黑術士剩餘體力越少，威力越增加。","fullText":"變更暗黑術士的生命力吸收技能。\n暗黑術士剩餘體力越少，威力越增加。","st":{},"mx":{},"fl":{},"nc":["變更暗黑術士的生命力吸收技能。"]},{"id":"r_6_s0_accessory_dw_temper","name":"節制+","orig":"節制的刻印+","slot":"accessory","star":6,"rarity":"傳說","season":"S0","job":"暗黑術士","jobId":"dark-wizard","skillSlot":"暗黑術士主動技能：1","hasDefect":false,"tags":["恢復輔助","生存"],"effect":"變更暗黑術士的生命力吸收技能。 冷卻時間與傷害量大幅增加，侵蝕減少效果消失。 處於附身狀態下施放時，體力恢復量不再增加，但傷害量大幅增加。","fullText":"變更暗黑術士的生命力吸收技能。\n冷卻時間與傷害量大幅增加，侵蝕減少效果消失。\n處於附身狀態下施放時，體力恢復量不再增加，但傷害量大幅增加。","st":{},"mx":{},"fl":{},"nc":["變更暗黑術士的生命力吸收技能。"]},{"id":"r_7_s1_armor_1","name":"荒蕪","orig":"荒蕪的刻印","slot":"armor","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","追加打擊"],"effect":"持有資源低於50%時，對敵人造成的傷害增加8%，追擊機率增加5%。","fullText":"持有資源低於50%時，對敵人造成的傷害增加8%，追擊機率增加5%。","st":{},"mx":{"對敵傷害":8,"追加打擊":5},"fl":{},"nc":[]},{"id":"r_7_s1_accessory_2","name":"閃光","orig":"閃光的刻印","slot":"accessory","star":7,"rarity":"史詩","season":"S1","job":"電擊術士","jobId":"lightningmage","skillSlot":"電擊術士主動技能：2","hasDefect":false,"tags":[],"effect":"為電擊術士的電磁風暴技能帶來變化。 超越狀態的電磁風暴於平時也可使用，但需要少量的精神集中。 電磁風暴的最大疊層數增加 1。","fullText":"為電擊術士的電磁風暴技能帶來變化。\n超越狀態的電磁風暴於平時也可使用，但需要少量的精神集中。\n電磁風暴的最大疊層數增加 1。","st":{},"mx":{},"fl":{},"nc":["為電擊術士的電磁風暴技能帶來變化。"]},{"id":"r_7_s1_accessory_3","name":"青焰","orig":"青焰的刻印","slot":"accessory","star":7,"rarity":"史詩","season":"S1","job":"火焰術士","jobId":"firemage","skillSlot":"火焰術士主動技能：3","hasDefect":false,"tags":[],"effect":"變更火焰術士的烈焰火炮技能。 消耗所有熱氣，向目標發射爆炸的火焰球。 火焰球會對目標周圍的敵人造成與消耗熱氣量成比例的傷害。","fullText":"變更火焰術士的烈焰火炮技能。\n消耗所有熱氣，向目標發射爆炸的火焰球。\n火焰球會對目標周圍的敵人造成與消耗熱氣量成比例的傷害。","st":{},"mx":{},"fl":{},"nc":["變更火焰術士的烈焰火炮技能。"]},{"id":"r_7_s1_accessory_4","name":"地獄","orig":"地獄的刻印","slot":"accessory","star":7,"rarity":"史詩","season":"S1","job":"暗黑術士","jobId":"dark-wizard","skillSlot":"暗黑術士主動技能：4","hasDefect":false,"tags":["持續傷害"],"effect":"將暗黑術士的扭曲聖域技能替換為扭曲誓言。 對敵人刻下不祥紋章，造成強力的持續傷害。施放時暗黑術士被侵蝕至極限，依此時生成的侵蝕值成正比增加威力。 攻擊被刻上紋章的敵人時，持續傷害量會逐漸增加。","fullText":"將暗黑術士的扭曲聖域技能替換為扭曲誓言。\n對敵人刻下不祥紋章，造成強力的持續傷害。施放時暗黑術士被侵蝕至極限，依此時生成的侵蝕值成正比增加威力。\n攻擊被刻上紋章的敵人時，持續傷害量會逐漸增加。","st":{},"mx":{},"fl":{},"nc":["將暗黑術士的扭曲聖域技能替換為扭曲誓言。"]},{"id":"r_7_s1_accessory_5","name":"颶風","orig":"颶風的刻印","slot":"accessory","star":7,"rarity":"史詩","season":"S1","job":"長弓兵","jobId":"longbowman","skillSlot":"長弓兵主動技能：4","hasDefect":false,"tags":[],"effect":"將長弓兵的震盪射擊技能替換為龍捲射擊。 發射製造旋風的特殊箭矢，將目標周圍的敵人吸向中心並造成傷害。","fullText":"將長弓兵的震盪射擊技能替換為龍捲射擊。\n發射製造旋風的特殊箭矢，將目標周圍的敵人吸向中心並造成傷害。","st":{},"mx":{},"fl":{},"nc":["將長弓兵的震盪射擊技能替換為龍捲射擊。"]},{"id":"r_7_s1_armor_6","name":"奔流","orig":"奔流的刻印","slot":"armor","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["技能速度"],"effect":"使用技能時，20%機率5秒期間施法與蓄力速度及技能使用速度增加14%。","fullText":"使用技能時，20%機率5秒期間施法與蓄力速度及技能使用速度增加14%。","st":{},"mx":{"技能速度":14},"fl":{},"nc":[]},{"id":"r_7_s1_weapon_7","name":"角鬥士","orig":"角鬥士的刻印","slot":"weapon","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":true,"tags":["增傷","連擊","生存"],"effect":"對敵人造成的傷害增加24%。 缺陷:多段攻擊傷害減少7%。","fullText":"對敵人造成的傷害增加24%。\n缺陷:多段攻擊傷害減少7%。","st":{"對敵傷害":24},"mx":{},"fl":{"連擊傷害":-7},"nc":[]},{"id":"r_7_s1_armor_8","name":"鉤爪","orig":"鉤爪的刻印","slot":"armor","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","無防備"],"effect":"破防技能造成的傷害增加24%。此外，對敵人造成的破防傷害增加24%。","fullText":"破防技能造成的傷害增加24%。此外，對敵人造成的破防傷害增加24%。","st":{"對敵傷害":48,"破防傷害":48},"mx":{},"fl":{},"nc":[]},{"id":"r_7_s1_accessory_9","name":"雷鳴","orig":"雷鳴的刻印","slot":"accessory","star":7,"rarity":"史詩","season":"S1","job":"魔法師","jobId":"mage","skillSlot":"魔法師主動技能：1","hasDefect":false,"tags":[],"effect":"將魔法師的雷電技能替換為閃電。 召喚雷雲，在一定時間內持續對範圍內的敵人降下雷擊。 變更為超載技能，傷害量和攻擊次數增加。","fullText":"將魔法師的雷電技能替換為閃電。\n召喚雷雲，在一定時間內持續對範圍內的敵人降下雷擊。\n變更為超載技能，傷害量和攻擊次數增加。","st":{},"mx":{},"fl":{},"nc":["將魔法師的雷電技能替換為閃電。","變更為超載技能，傷害量和攻擊次數增加。"]},{"id":"r_7_s1_armor_10","name":"武術家","orig":"武術家的刻印","slot":"armor","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","絕招"],"effect":"攻擊力增加8%，絕招量條獲得量增加15%。","fullText":"攻擊力增加8%，絕招量條獲得量增加15%。","st":{"攻擊力":8},"mx":{},"fl":{},"nc":[]},{"id":"r_7_s1_accessory_11","name":"腳步","orig":"腳步的刻印","slot":"accessory","star":7,"rarity":"史詩","season":"S1","job":"舞者","jobId":"dancer","skillSlot":"舞者主動技能：3","hasDefect":false,"tags":[],"effect":"變更舞者的前進步技能。 進入熱情狀態時，可使用1次造成更強範圍傷害的強化：前進步。","fullText":"變更舞者的前進步技能。\n進入熱情狀態時，可使用1次造成更強範圍傷害的強化：前進步。","st":{},"mx":{},"fl":{},"nc":["變更舞者的前進步技能。"]},{"id":"r_7_s1_armor_12","name":"幻影","orig":"幻影的刻印","slot":"armor","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","增傷","持續傷害"],"effect":"攻擊力增加13%。 攻擊擁有持續傷害：恐懼的敵人時，賦予弱化效果：防具破壞，在10秒期間內使受到的傷害增加10%。（冷卻時間:3秒） 防具破壞不會重複適用。","fullText":"攻擊力增加13%。\n攻擊擁有持續傷害：恐懼的敵人時，賦予弱化效果：防具破壞，在10秒期間內使受到的傷害增加10%。（冷卻時間:3秒）\n防具破壞不會重複適用。","st":{"攻擊力":13},"mx":{"對敵傷害":10},"fl":{},"nc":[]},{"id":"r_7_s1_emblem_13","name":"祈願","orig":"祈願的刻印","slot":"emblem","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","絕招","恢復輔助"],"effect":"使用絕招時，15秒期間攻擊力增加8%。 恢復隊友時，15秒期間自身攻擊力增加18%。","fullText":"使用絕招時，15秒期間攻擊力增加8%。\n恢復隊友時，15秒期間自身攻擊力增加18%。","st":{},"mx":{"攻擊力":26},"fl":{},"nc":[]},{"id":"r_7_s1_armor_14","name":"解決者","orig":"解決者的刻印","slot":"armor","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["追加打擊","攻擊速度"],"effect":"攻擊速度增加21%，基本攻擊的追擊機率增加21%。","fullText":"攻擊速度增加21%，基本攻擊的追擊機率增加21%。","st":{},"mx":{"攻擊速度":21,"追加打擊":21},"fl":{},"nc":[]},{"id":"r_7_s1_weapon_15","name":"霜風","orig":"霜風的刻印","slot":"weapon","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","技能速度"],"effect":"攻擊力增加16%，施法與蓄力速度增加15%。","fullText":"攻擊力增加16%，施法與蓄力速度增加15%。","st":{"攻擊力":16,"技能速度":15},"mx":{},"fl":{},"nc":[]},{"id":"r_7_s1_armor_16","name":"毀滅","orig":"毀滅的刻印","slot":"armor","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","絕招"],"effect":"使用絕招時，20秒期間攻擊力增加18%。","fullText":"使用絕招時，20秒期間攻擊力增加18%。","st":{},"mx":{"攻擊力":18},"fl":{},"nc":[]},{"id":"r_7_s1_armor_17","name":"粉碎","orig":"粉碎的刻印","slot":"armor","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","無防備"],"effect":"命中無防備狀態的敵人時，15秒期間對敵人造成的傷害增加28%。","fullText":"命中無防備狀態的敵人時，15秒期間對敵人造成的傷害增加28%。","st":{},"mx":{"對敵傷害":28},"fl":{},"nc":[]},{"id":"r_7_s1_accessory_18","name":"冰川","orig":"冰川的刻印","slot":"accessory","star":7,"rarity":"史詩","season":"S1","job":"冰霜術士","jobId":"icemage","skillSlot":"冰霜術士主動技能：4","hasDefect":false,"tags":["持續傷害"],"effect":"變更冰霜術士的冰封領域技能。 對受冰封領域影響的目標，命中冰霜術士的技能達到一定次數，或施加持續傷害：冰凍時，造成額外傷害並使其冰凍。","fullText":"變更冰霜術士的冰封領域技能。\n對受冰封領域影響的目標，命中冰霜術士的技能達到一定次數，或施加持續傷害：冰凍時，造成額外傷害並使其冰凍。","st":{},"mx":{},"fl":{},"nc":["變更冰霜術士的冰封領域技能。"]},{"id":"r_7_s1_accessory_19","name":"狂戰士","orig":"狂戰士的刻印","slot":"accessory","star":7,"rarity":"史詩","season":"S1","job":"大劍戰士","jobId":"greatsword","skillSlot":"大劍戰士主動技能：5","hasDefect":false,"tags":["恢復輔助"],"effect":"變更大劍戰士的大劍術技能。 當戰鬥節奏為0 時，可使用生機爆發，獲得多項能力值加成、恢復戰鬥節奏，並獲得強化效果：猛攻。","fullText":"變更大劍戰士的大劍術技能。\n當戰鬥節奏為0 時，可使用生機爆發，獲得多項能力值加成、恢復戰鬥節奏，並獲得強化效果：猛攻。","st":{},"mx":{},"fl":{},"nc":["變更大劍戰士的大劍術技能。"]},{"id":"r_7_s1_accessory_20","name":"千針","orig":"千針的刻印","slot":"accessory","star":7,"rarity":"史詩","season":"S1","job":"雙刀客","jobId":"dualblades","skillSlot":"雙刀客主動技能：1","hasDefect":false,"tags":[],"effect":"將雙刀客的分裂斬、分裂下劈技能替換為千針。 快速連續攻擊前方敵人造成範圍傷害，施放期間，千針的傷害量逐漸增加。","fullText":"將雙刀客的分裂斬、分裂下劈技能替換為千針。\n快速連續攻擊前方敵人造成範圍傷害，施放期間，千針的傷害量逐漸增加。","st":{},"mx":{},"fl":{},"nc":["將雙刀客的分裂斬、分裂下劈技能替換為千針。"]},{"id":"r_7_s1_accessory_21","name":"崩壞","orig":"崩壞的刻印","slot":"accessory","star":7,"rarity":"史詩","season":"S1","job":"戰士","jobId":"warrior","skillSlot":"戰士主動技能：2","hasDefect":false,"tags":["增傷","強擊","生存"],"effect":"變更戰士的劍刃重擊技能。 攻擊範圍縮小但威力大幅增加，對體力低於一定值的敵人使用時，獲得強化效果：壓制，短暫提升對敵人造成的最終傷害量。 鬥志達到最高峰時傷害量增加，目標體力越低獲得的鬥志越多。","fullText":"變更戰士的劍刃重擊技能。\n攻擊範圍縮小但威力大幅增加，對體力低於一定值的敵人使用時，獲得強化效果：壓制，短暫提升對敵人造成的最終傷害量。\n鬥志達到最高峰時傷害量增加，目標體力越低獲得的鬥志越多。","st":{},"mx":{},"fl":{},"nc":["變更戰士的劍刃重擊技能。"]},{"id":"r_7_s1_weapon_22","name":"劍舞","orig":"劍舞的刻印","slot":"weapon","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","暴擊率"],"effect":"累積:每次攻擊命中時，在10秒內攻擊力增加1.7%，暴擊率增加0.5%。該效果最多可疊加10次，持續時間各層獨立計算。","fullText":"累積:每次攻擊命中時，在10秒內攻擊力增加1.7%，暴擊率增加0.5%。該效果最多可疊加10次，持續時間各層獨立計算。","st":{},"mx":{"攻擊力":17,"暴擊率":5},"fl":{},"nc":[]},{"id":"r_7_s1_armor_23","name":"突擊隊長","orig":"突擊隊長的刻印","slot":"armor","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","增傷","生存"],"effect":"挑釁敵人時，賦予弱化效果：防具破壞，在10秒期間內使受到的傷害增加10%，並在15秒期間內使自身攻擊力增加14%。 防具破壞不會重複適用。","fullText":"挑釁敵人時，賦予弱化效果：防具破壞，在10秒期間內使受到的傷害增加10%，並在15秒期間內使自身攻擊力增加14%。\n防具破壞不會重複適用。","st":{},"mx":{"攻擊力":14,"對敵傷害":10},"fl":{},"nc":[]},{"id":"r_7_s1_emblem_24","name":"追蹤者","orig":"追蹤者的刻印","slot":"emblem","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","無防備","覺醒"],"effect":"無防備攻擊時覺醒，在20秒期間內對敵人造成的技能傷害增加55%。（冷卻時間:90秒） 常駐效果:對敵人造成的傷害增加10%。","fullText":"無防備攻擊時覺醒，在20秒期間內對敵人造成的技能傷害增加55%。（冷卻時間:90秒）\n常駐效果:對敵人造成的傷害增加10%。","st":{"對敵傷害":10},"mx":{"對敵傷害":55,"技能傷害":55},"fl":{},"nc":[]},{"id":"r_7_s1_accessory_25","name":"忘我","orig":"忘我的刻印","slot":"accessory","star":7,"rarity":"史詩","season":"S1","job":"吟遊詩人","jobId":"bard","skillSlot":"吟遊詩人主動技能：4","hasDefect":false,"tags":[],"effect":"變更吟遊詩人的吟遊詩歌技能。 使用戰鬥交響曲或想起樂想時，有低機率獲得終極樂想。 獲得終極樂想時，可演奏一次傳說的舞曲。","fullText":"變更吟遊詩人的吟遊詩歌技能。\n使用戰鬥交響曲或想起樂想時，有低機率獲得終極樂想。\n獲得終極樂想時，可演奏一次傳說的舞曲。","st":{},"mx":{},"fl":{},"nc":["變更吟遊詩人的吟遊詩歌技能。"]},{"id":"r_7_s1_accessory_26","name":"魅惑","orig":"魅惑的刻印","slot":"accessory","star":7,"rarity":"史詩","season":"S1","job":"樂師","jobId":"musician","skillSlot":"樂師主動技能：2","hasDefect":false,"tags":[],"effect":"為樂師的演奏：小夜曲技能帶來變化。 變更為單一目標技能，將為對象賦予弱化效果：餘韻，使其每次受到樂師攻擊時都受到額外傷害。","fullText":"為樂師的演奏：小夜曲技能帶來變化。\n變更為單一目標技能，將為對象賦予弱化效果：餘韻，使其每次受到樂師攻擊時都受到額外傷害。","st":{},"mx":{},"fl":{},"nc":["為樂師的演奏：小夜曲技能帶來變化。","變更為單一目標技能，將為對象賦予弱化效果：餘韻，使其每次受到樂師攻擊時都受到額外傷害。"]},{"id":"r_7_s1_weapon_27","name":"野獸","orig":"野獸的刻印","slot":"weapon","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","持續傷害"],"effect":"對敵人造成的傷害增加16%。 攻擊命中時，造成16.2倍基準傷害的持續傷害：創傷。（冷卻時間:10秒）","fullText":"對敵人造成的傷害增加16%。\n攻擊命中時，造成16.2倍基準傷害的持續傷害：創傷。（冷卻時間:10秒）","st":{"對敵傷害":16},"mx":{},"fl":{},"nc":[]},{"id":"r_7_s1_weapon_28","name":"破壞者","orig":"破壞者的刻印","slot":"weapon","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","增傷","無防備"],"effect":"攻擊力增加12%，無防備傷害增加40%。","fullText":"攻擊力增加12%，無防備傷害增加40%。","st":{"攻擊力":12,"對敵傷害":40},"mx":{},"fl":{},"nc":[]},{"id":"r_7_s1_weapon_29","name":"夜晚","orig":"夜晚的刻印","slot":"weapon","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","持續傷害"],"effect":"攻擊力增加16%。 攻擊命中時，造成16.2倍基準傷害的持續傷害：恐懼。（冷卻時間:10秒）","fullText":"攻擊力增加16%。\n攻擊命中時，造成16.2倍基準傷害的持續傷害：恐懼。（冷卻時間:10秒）","st":{"攻擊力":16},"mx":{},"fl":{},"nc":[]},{"id":"r_7_s1_accessory_30","name":"一閃","orig":"一閃的刻印","slot":"accessory","star":7,"rarity":"史詩","season":"S1","job":"劍術士","jobId":"swordmaster","skillSlot":"劍術士主動技能：5","hasDefect":false,"tags":[],"effect":"變更劍術士的看破技能。 使用看破時，不再受對手行動影響，立即攻擊對手。 此外，進入集中狀態時，看破的冷卻時間立即重置。","fullText":"變更劍術士的看破技能。\n使用看破時，不再受對手行動影響，立即攻擊對手。\n此外，進入集中狀態時，看破的冷卻時間立即重置。","st":{},"mx":{},"fl":{},"nc":["變更劍術士的看破技能。"]},{"id":"r_7_s1_armor_31","name":"靈藥","orig":"靈藥的刻印","slot":"armor","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷"],"effect":"使用快捷欄道具時，15秒期間對敵人造成的傷害增加14%。","fullText":"使用快捷欄道具時，15秒期間對敵人造成的傷害增加14%。","st":{},"mx":{"對敵傷害":14},"fl":{},"nc":[]},{"id":"r_7_s1_weapon_32","name":"終焉","orig":"終焉的刻印","slot":"weapon","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"累積:當與自己戰鬥中的敵人被擊殺時，攻擊力在20秒期間內增加2%。該效果最多可疊加10次，持續時間各層獨立計算。 攻擊力增加16%。","fullText":"累積:當與自己戰鬥中的敵人被擊殺時，攻擊力在20秒期間內增加2%。該效果最多可疊加10次，持續時間各層獨立計算。\n攻擊力增加16%。","st":{"攻擊力":16},"mx":{},"fl":{},"nc":[]},{"id":"r_7_s1_emblem_33","name":"快劍","orig":"快劍的刻印","slot":"emblem","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","攻擊速度","覺醒"],"effect":"攻擊時以50%機率覺醒，攻擊力在20秒期間內增加30%，攻擊速度增加30%。（冷卻時間:90秒） 常時效果:攻擊速度增加15%。","fullText":"攻擊時以50%機率覺醒，攻擊力在20秒期間內增加30%，攻擊速度增加30%。（冷卻時間:90秒）\n常時效果:攻擊速度增加15%。","st":{"攻擊速度":15},"mx":{"攻擊速度":30},"fl":{},"nc":[]},{"id":"r_7_s1_accessory_34","name":"爆炸","orig":"爆炸的刻印","slot":"accessory","star":7,"rarity":"史詩","season":"S1","job":"盜賊","jobId":"thief","skillSlot":"盜賊主動技能：3","hasDefect":false,"tags":["持續傷害"],"effect":"變更盜賊的奇襲技能。 透過奇襲發動毒爆時，對目標賦予持續傷害：中毒後引發毒爆，對周圍廣範圍的敵人也造成傷害。","fullText":"變更盜賊的奇襲技能。\n透過奇襲發動毒爆時，對目標賦予持續傷害：中毒後引發毒爆，對周圍廣範圍的敵人也造成傷害。","st":{},"mx":{},"fl":{},"nc":["變更盜賊的奇襲技能。"]},{"id":"r_7_s1_armor_35","name":"執念","orig":"執念的刻印","slot":"armor","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","技能速度"],"effect":"施法與蓄力速度增加15%，對敵人造成的傷害增加8%。","fullText":"施法與蓄力速度增加15%，對敵人造成的傷害增加8%。","st":{"對敵傷害":8,"技能速度":15},"mx":{},"fl":{},"nc":[]},{"id":"r_7_s1_weapon_36","name":"隱士","orig":"隱士的刻印","slot":"weapon","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":true,"tags":["增傷","冷卻","恢復輔助"],"effect":"技能傷害增加22%。 缺陷:冷卻時間恢復速度減少6%。","fullText":"技能傷害增加22%。\n缺陷:冷卻時間恢復速度減少6%。","st":{"對敵傷害":22,"技能傷害":22},"mx":{},"fl":{},"nc":[]},{"id":"r_7_s1_accessory_37","name":"海嘯","orig":"海嘯的刻印","slot":"accessory","star":7,"rarity":"史詩","season":"S1","job":"修道士","jobId":"monk","skillSlot":"修道士主動技能：1","hasDefect":false,"tags":[],"effect":"變更修道士的奔襲技能。 施加覺悟效果時，奔襲的威力大幅強化。","fullText":"變更修道士的奔襲技能。\n施加覺悟效果時，奔襲的威力大幅強化。","st":{},"mx":{},"fl":{},"nc":["變更修道士的奔襲技能。"]},{"id":"r_7_s1_weapon_38","name":"遺忘","orig":"遺忘的刻印","slot":"weapon","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","冷卻"],"effect":"攻擊力增加11%。 基本攻擊命中時，所有技能的冷卻時間減少8%。","fullText":"攻擊力增加11%。\n基本攻擊命中時，所有技能的冷卻時間減少8%。","st":{"攻擊力":11},"mx":{},"fl":{},"nc":[]},{"id":"r_7_s1_accessory_39","name":"光輪","orig":"光輪的刻印","slot":"accessory","star":7,"rarity":"史詩","season":"S1","job":"治癒師","jobId":"healer","skillSlot":"治癒師主動技能：4","hasDefect":false,"tags":["恢復輔助"],"effect":"為治癒師的防護技能帶來變化。 使用技能時，將擴散圓形波動，對周圍廣大範圍的對象造成傷害或進行恢復，並賦予護盾與弱化效果：衰弱。","fullText":"為治癒師的防護技能帶來變化。\n使用技能時，將擴散圓形波動，對周圍廣大範圍的對象造成傷害或進行恢復，並賦予護盾與弱化效果：衰弱。","st":{},"mx":{},"fl":{},"nc":["為治癒師的防護技能帶來變化。"]},{"id":"r_7_s1_armor_40","name":"懲戒","orig":"懲戒的刻印","slot":"armor","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","恢復輔助","生存"],"effect":"攻擊力增加10%。與自己戰鬥中的敵人被擊殺時，恢復自身0.054的體力。","fullText":"攻擊力增加10%。與自己戰鬥中的敵人被擊殺時，恢復自身0.054的體力。","st":{"攻擊力":10},"mx":{},"fl":{},"nc":[]},{"id":"r_7_s1_emblem_41","name":"氣力","orig":"氣力的刻印","slot":"emblem","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","絕招"],"effect":"使用絕招時，30秒期間對敵人造成的傷害增加22%。","fullText":"使用絕招時，30秒期間對敵人造成的傷害增加22%。","st":{},"mx":{"對敵傷害":22},"fl":{},"nc":[]},{"id":"r_7_s1_accessory_42","name":"激烈","orig":"激烈的刻印","slot":"accessory","star":7,"rarity":"史詩","season":"S1","job":"騎士","jobId":"knight","skillSlot":"騎士主動技能：4","hasDefect":false,"tags":[],"effect":"變更騎士的橫掃技能。 可以進行技能蓄力，造成更大傷害。強化的橫掃一律視為以最大值蓄力。","fullText":"變更騎士的橫掃技能。\n可以進行技能蓄力，造成更大傷害。強化的橫掃一律視為以最大值蓄力。","st":{},"mx":{},"fl":{},"nc":["變更騎士的橫掃技能。"]},{"id":"r_7_s1_armor_43","name":"近衛兵","orig":"近衛兵的刻印","slot":"armor","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":true,"tags":["攻擊力","冷卻","恢復輔助"],"effect":"攻擊力增加17%。 缺陷:冷卻時間恢復速度減少7%。","fullText":"攻擊力增加17%。\n缺陷:冷卻時間恢復速度減少7%。","st":{"攻擊力":17},"mx":{},"fl":{},"nc":[]},{"id":"r_7_s1_accessory_44","name":"審判","orig":"審判的刻印","slot":"accessory","star":7,"rarity":"史詩","season":"S1","job":"祭司","jobId":"priest","skillSlot":"祭司主動技能：3","hasDefect":false,"tags":["強擊","無防備","恢復輔助"],"effect":"為祭司的凱爾特十字技能帶來變化。 以巨大徽記強擊敵人，對目標周圍狹小範圍的敵人造成傷害，並使隊友恢復。 對被破防的敵人造成額外傷害。","fullText":"為祭司的凱爾特十字技能帶來變化。\n以巨大徽記強擊敵人，對目標周圍狹小範圍的敵人造成傷害，並使隊友恢復。\n對被破防的敵人造成額外傷害。","st":{},"mx":{},"fl":{},"nc":["為祭司的凱爾特十字技能帶來變化。"]},{"id":"r_7_s1_weapon_45","name":"毒蛇","orig":"毒蛇的刻印","slot":"weapon","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","持續傷害","連擊"],"effect":"連擊傷害增加16%。 攻擊命中時，造成16.2倍基準傷害的持續傷害：中毒。（冷卻時間:10秒）","fullText":"連擊傷害增加16%。\n攻擊命中時，造成16.2倍基準傷害的持續傷害：中毒。（冷卻時間:10秒）","st":{"對敵傷害":16,"連擊傷害":16},"mx":{},"fl":{},"nc":[]},{"id":"r_7_s1_armor_46","name":"切割","orig":"切割的刻印","slot":"armor","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","持續傷害"],"effect":"攻擊擁有持續傷害：創傷的敵人時，攻擊力在5秒內增加14%。（冷卻時間:3秒）","fullText":"攻擊擁有持續傷害：創傷的敵人時，攻擊力在5秒內增加14%。（冷卻時間:3秒）","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_7_s1_armor_47","name":"聖域","orig":"聖域的刻印","slot":"armor","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","恢復輔助","生存"],"effect":"護盾類效果持續期間內攻擊力增加10%。每經過30秒，會生成吸收最大體力 8%傷害的護盾。","fullText":"護盾類效果持續期間內攻擊力增加10%。每經過30秒，會生成吸收最大體力 8%傷害的護盾。","st":{"攻擊力":10},"mx":{},"fl":{},"nc":[]},{"id":"r_7_s1_armor_48","name":"拚死","orig":"拚死的刻印","slot":"armor","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力","生存"],"effect":"攻擊力增加7%。當體力減少至50%以下時，在20秒期間內攻擊力額外增加14%。（冷卻時間:15秒）","fullText":"攻擊力增加7%。當體力減少至50%以下時，在20秒期間內攻擊力額外增加14%。（冷卻時間:15秒）","st":{},"mx":{"攻擊力":7},"fl":{},"nc":[]},{"id":"r_7_s1_accessory_49","name":"錨","orig":"錨的刻印","slot":"accessory","star":7,"rarity":"史詩","season":"S1","job":"弓手","jobId":"archer","skillSlot":"弓手主動技能：5","hasDefect":false,"tags":["增傷"],"effect":"將弓手的脫離步技能替換為錨射擊技能。 使用錨射擊時，不再造成傷害，但在一定時間內自己造成的傷害和射程增加。 之後可使用回到原位並攻擊敵人的鋼絲射擊技能。","fullText":"將弓手的脫離步技能替換為錨射擊技能。\n使用錨射擊時，不再造成傷害，但在一定時間內自己造成的傷害和射程增加。\n之後可使用回到原位並攻擊敵人的鋼絲射擊技能。","st":{},"mx":{},"fl":{},"nc":["將弓手的脫離步技能替換為錨射擊技能。"]},{"id":"r_7_s1_armor_50","name":"黎明","orig":"黎明的刻印","slot":"armor","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["攻擊力"],"effect":"累積:每次使用技能時，攻擊力在8秒內增加3.5%。該效果最多可疊加4次，持續時間各層獨立計算。","fullText":"累積:每次使用技能時，攻擊力在8秒內增加3.5%。該效果最多可疊加4次，持續時間各層獨立計算。","st":{},"mx":{},"fl":{},"nc":[]},{"id":"r_7_s1_accessory_51","name":"強擊","orig":"強擊的刻印","slot":"accessory","star":7,"rarity":"史詩","season":"S1","job":"格鬥家","jobId":"fighter","skillSlot":"格鬥家主動技能：5","hasDefect":false,"tags":["冷卻"],"effect":"變更格鬥家的空翻踢技能。 連續技動作取消，空翻踢以迎擊命中時，冷卻時間減少。","fullText":"變更格鬥家的空翻踢技能。\n連續技動作取消，空翻踢以迎擊命中時，冷卻時間減少。","st":{},"mx":{},"fl":{},"nc":["變更格鬥家的空翻踢技能。"]},{"id":"r_7_s1_accessory_52","name":"裂隙","orig":"裂隙的刻印","slot":"accessory","star":7,"rarity":"史詩","season":"S1","job":"弩手","jobId":"crossbowman","skillSlot":"弩手主動技能：2","hasDefect":false,"tags":["追加打擊"],"effect":"將弩手的震撼爆裂技能替換為空尖射擊。 發動額外行動時，額外發射更強力的爆炸型弩箭。 不再裝填強化弩箭彈匣。","fullText":"將弩手的震撼爆裂技能替換為空尖射擊。\n發動額外行動時，額外發射更強力的爆炸型弩箭。\n不再裝填強化弩箭彈匣。","st":{},"mx":{},"fl":{},"nc":["將弩手的震撼爆裂技能替換為空尖射擊。"]},{"id":"r_7_s1_emblem_53","name":"首領","orig":"首領的刻印","slot":"emblem","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","強擊","覺醒"],"effect":"攻擊時50%機率覺醒，20秒期間內重擊傷害增加55%。（冷卻時間:90秒） 常時效果:重擊傷害增加10%。","fullText":"攻擊時50%機率覺醒，20秒期間內重擊傷害增加55%。（冷卻時間:90秒）\n常時效果:重擊傷害增加10%。","st":{"對敵傷害":10,"強擊傷害":10},"mx":{"對敵傷害":55,"強擊傷害":55},"fl":{},"nc":[]},{"id":"r_7_s1_emblem_54","name":"雨雲","orig":"雨雲的刻印","slot":"emblem","star":7,"rarity":"史詩","season":"S1","job":null,"jobId":null,"skillSlot":null,"hasDefect":false,"tags":["增傷","連擊","覺醒"],"effect":"攻擊時以50%機率覺醒，在20秒期間內連擊傷害增加55%。（冷卻時間:90秒） 常時效果:連擊傷害增加10%。","fullText":"攻擊時以50%機率覺醒，在20秒期間內連擊傷害增加55%。（冷卻時間:90秒）\n常時效果:連擊傷害增加10%。","st":{"對敵傷害":10,"連擊傷害":10},"mx":{"對敵傷害":55,"連擊傷害":55},"fl":{},"nc":[]}];

window.MABI_BUILDS = {
  "warrior": [
    {
      "tier": 8,
      "playstyle": "semi",
      "playstyleNote": "日常可開自動坦怪，打高難王需手動抓格擋反擊與破防爆發窗口。",
      "title": "崩壞破防反擊流",
      "styleTag": "單體打王・前線破防",
      "rating": "★★★★☆",
      "weaponId": "r_8_s1_weapon_34",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_102",
        "r_8_s1_armor_96",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_310",
        "r_8_s1_accessory_370",
        "r_8_s1_accessory_414"
      ],
      "statPriority": "暴擊率 › 強擊傷害 › 連擊傷害 › 破防",
      "upgradeNote": "優先湊齊「崩壞+」「突擊+」並強化破防窗口爆發；防具「鉤爪+」與「突擊隊長+」可替全隊帶來易傷。",
      "bossTip": "把盾擊與突擊（貫穿）扣在王進入 Break（破防）或反擊瞬間施放，倍率直跳 2.5 倍！"
    },
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "全程開自動也不怕暴斃！聖域自動產盾＋鬥士近戰減傷＋黃金原野滿血增攻＋不死免死，日常深淵掛機最安逸。",
      "title": "全自動聖域霸氣不動坦流",
      "styleTag": "全自動輪椅・高坦度免操心",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_20",
      "emblemId": "r_8_s1_emblem_26",
      "armorIds": [
        "r_8_s1_armor_89",
        "r_8_s1_armor_109",
        "r_8_s1_armor_107",
        "r_8_s1_armor_43",
        "r_8_s1_armor_96"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_310",
        "r_8_s1_accessory_370",
        "r_8_s1_accessory_414"
      ],
      "statPriority": "防禦力／減傷 › 攻擊力 › 暴擊率",
      "upgradeNote": "白烏鴉五速＋冷卻恢復讓霸氣減傷全程無縫；聖域+每 30 秒自動給盾配黃金原野（HP≥75% +20% 攻），免按藥水也能站樁全自動。",
      "bossTip": "開全自動放前排即可穩吸仇恨，突擊隊長+挑釁自動掛全隊 10% 破甲，隊友輸出更痛。"
    },
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "神話「永恆」直接消除角鬥士+／鍛造之光／執政官全部缺陷！手操抓格擋反擊與破防窗口砸突擊＋絕招衝極限數字。",
      "title": "永恆角鬥士破防核爆流（手操畢業）",
      "styleTag": "永恆無缺陷・極限破防輸出",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_41",
      "emblemId": "r_8_s1_emblem_26",
      "armorIds": [
        "r_8_s1_armor_74",
        "r_8_s1_armor_116",
        "r_8_s1_armor_51",
        "r_8_s1_armor_102",
        "r_8_s1_armor_88"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_310",
        "r_8_s1_accessory_334",
        "r_8_s1_accessory_371"
      ],
      "statPriority": "暴擊率 › 破防／無防備傷害 › 攻擊力",
      "upgradeNote": "必先入手神話防具「永恆」才穿這套！消除全部負面後白賺角鬥士+ 33%、鍛造之光 24%、執政官 23% 頂級乘區。",
      "bossTip": "無情掠食者於王破防瞬間重置全技能冷卻，手操連續打出兩套極點+與崩壞+吃滿粉碎+ +28% 破防增傷！"
    },
    {
      "tier": 6,
      "playstyle": "auto",
      "playstyleNote": "6★ 過渡坦度高、操作簡單，日常推圖與掛機開自動即可穩過。",
      "title": "全6★過渡：前排破防反擊流",
      "styleTag": "全6★白字過渡・近戰強擊扛傷",
      "rating": "★★★★☆",
      "weaponId": "r_6_s0_weapon_158",
      "emblemId": "r_6_s0_emblem_155",
      "armorIds": [
        "r_6_s0_armor_215",
        "r_6_s0_armor_266",
        "r_6_s0_armor_205",
        "r_6_s0_armor_226",
        "r_6_s0_armor_249"
      ],
      "accessoryIds": [
        "r_6_s0_accessory_511",
        "r_6_s0_accessory_519",
        "r_6_s0_accessory_459"
      ],
      "statPriority": "暴擊率 › 強擊傷害 › 攻擊力 › 防禦／生命",
      "upgradeNote": "6★階段武器先用「千錘百鍊」（若已練多劍職 Lv.40 可改「千把劍」）；Lv.57「戈羅的呼喚」務必存 3 顆粉徽章保底換 6★ 傳說徽章（首選「絢爛」）。進 S1 後優先換 8★ 武器與防具。",
      "bossTip": "開戰挑釁觸發流浪騎士護盾，接盾牌猛擊打斷與連續斬循環，利用茉麗安的恩寵提高深淵開荒容錯。"
    }
  ],
  "greatsword": [
    {
      "tier": 8,
      "playstyle": "semi",
      "playstyleNote": "日常清怪開自動很順，打王建議半自動適時手動接 4 彈力與躲紅圈。",
      "title": "彈力狂戰重擊流",
      "styleTag": "單體／清怪萬用",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_34",
      "emblemId": "r_8_s1_emblem_24",
      "armorIds": [
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_79",
        "r_8_s1_armor_43",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_319",
        "r_8_s1_accessory_359",
        "r_8_s1_accessory_323"
      ],
      "statPriority": "強擊傷害 › 暴擊率 › 暴擊傷害",
      "upgradeNote": "徽章首選強擊特化「山脈君主」或通用「遙遠之光」；神話防具拿到無名混沌優先衝 +15。",
      "bossTip": "旋轉斬(1)→劈裂(4)切換前握架勢後再砸大劍術(5)，善用霸體減傷硬扛小招不斷循環。"
    },
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "玩家公認「輪椅大劍」終極掛機配裝！掠奪者追擊吸血＋鬥士減傷＋樹皮自動繃帶＋迴盪震怒範圍冰火，開全自動刷本幾乎零失誤。",
      "title": "全自動輪椅大劍吸血掛機流",
      "styleTag": "全自動輪椅・吸血霸體掛機",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_35",
      "emblemId": "r_8_s1_emblem_24",
      "armorIds": [
        "r_8_s1_armor_64",
        "r_8_s1_armor_107",
        "r_8_s1_armor_109",
        "r_8_s1_armor_43",
        "r_8_s1_armor_120"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_319",
        "r_8_s1_accessory_329",
        "r_8_s1_accessory_359"
      ],
      "statPriority": "強擊傷害 › 攻擊力 › 追加打擊",
      "upgradeNote": "核心靠大劍霸體硬吃＋「掠奪者」每秒回血與「樹皮」20% 增傷兼自動用繃帶穩血，武器若暫無神話迴盪震怒可先用「英雄」或「雷響」。",
      "bossTip": "日常清體力、刷深淵或半掛看劇直接開全自動即可，只有 8 人團本秒殺紅圈再拉一下走位。"
    },
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "零神話門檻的 8★ 傳說全自動方案！聖域護盾＋反擊貼身換血＋岩石監視者強擊增攻，開荒期成型最快。",
      "title": "平民8★無神話・全自動彈力反擊流",
      "styleTag": "免神話成型・全自動反擊強擊",
      "rating": "★★★★☆",
      "weaponId": "r_8_s1_weapon_39",
      "emblemId": "r_8_s1_emblem_24",
      "armorIds": [
        "r_8_s1_armor_89",
        "r_8_s1_armor_57",
        "r_8_s1_armor_110",
        "r_8_s1_armor_43",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_319",
        "r_8_s1_accessory_289",
        "r_8_s1_accessory_359"
      ],
      "statPriority": "強擊傷害 › 暴擊率 › 攻擊力",
      "upgradeNote": "全套皆為 8★ 傳說符文無需神話即可畢業；雷響強擊 +20% 搭山脈君主與岩石監視者完美契合大劍重擊。",
      "bossTip": "全自動狀態下自動反擊與強擊覆蓋極高，後續抽到神話萬道水流或永恆再平滑升級。"
    },
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "追求單發全職最高核爆的純手操天花板！永恆消除隱士+／鍛造之光／咒文纏結缺陷，手操 4 彈力蓄滿 5 大劍術毀天滅地。",
      "title": "永恆隱士極限蓄力核爆流（手操畢業）",
      "styleTag": "永恆無缺陷・單發核爆天花板",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_38",
      "emblemId": "r_8_s1_emblem_24",
      "armorIds": [
        "r_8_s1_armor_74",
        "r_8_s1_armor_116",
        "r_8_s1_armor_118",
        "r_8_s1_armor_50",
        "r_8_s1_armor_53"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_319",
        "r_8_s1_accessory_359",
        "r_8_s1_accessory_323"
      ],
      "statPriority": "暴擊率 › 強擊傷害 › 蓄力速度",
      "upgradeNote": "「永恆」直接拿掉隱士+（-9%冷卻）、鍛造之光（-15%無防備）、咒文纏結（-15%絕招）全部負面，執念+再補 25% 蓄力速度。",
      "bossTip": "手操切前握抓王破防或山脈君主覺醒 20 秒內蓄滿大劍術，單發數字遠超常規自動流！"
    },
    {
      "tier": 6,
      "playstyle": "auto",
      "playstyleNote": "6★ 過渡配茉麗安防暴斃，靠霸體換血日常可放心全自動。",
      "title": "全6★過渡：彈力蓄力重擊流",
      "styleTag": "全6★白字過渡・蓄力強擊爆發",
      "rating": "★★★★★",
      "weaponId": "r_6_s0_weapon_166",
      "emblemId": "r_6_s0_emblem_155",
      "armorIds": [
        "r_6_s0_armor_215",
        "r_6_s0_armor_252",
        "r_6_s0_armor_200",
        "r_6_s0_armor_223",
        "r_6_s0_armor_249"
      ],
      "accessoryIds": [
        "r_6_s0_accessory_477",
        "r_6_s0_accessory_457",
        "r_6_s0_accessory_488"
      ],
      "statPriority": "強擊傷害 › 暴擊率 › 施法／蓄力速度",
      "upgradeNote": "大劍單發係數高，「決鬥+」或「千錘百鍊」在 6★ 階段極穩；「超自然+」大幅改善蓄力手感。有 3 顆粉徽章優先在戈羅任務合出「絢爛」或「強烈+」。",
      "bossTip": "先用彈力劈斬存層數再接蓄力大劍術，看到紅圈用反擊+吃傷瞬滿蓄力反砸。"
    }
  ],
  "swordmaster": [
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "需手操 1→4→4→5 精控 10 層劍氣與一閃斬殺時機，手操與自動傷害落差明顯。",
      "title": "平靜十層劍氣爆發流",
      "styleTag": "單體打王・高操作上限",
      "rating": "★★★★★",
      "weaponId": "r_6_s0_weapon_157",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_93",
        "r_8_s1_armor_43",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_392",
        "r_8_s1_accessory_314",
        "r_8_s1_accessory_269"
      ],
      "statPriority": "暴擊率 › 暴擊傷害 › 連擊傷害",
      "upgradeNote": "4/5/6 技特化優先洗滿 30 等；武器後期可換 8★「萬道水流」或「劍舞+」，團本前「蒼白閃光」可暫用無名混沌替代。",
      "bossTip": "務必維持「平靜+」疊滿 10 層劍氣（+110% 增傷），再開遙遠之光覺醒爆發一閃收尾。"
    },
    {
      "tier": 8,
      "playstyle": "semi",
      "playstyleNote": "劍術士最舒適的日常半自動配裝：白烏鴉全面提速＋掠奪者回血＋黃昏／黎明自動疊滿，刷日常免累手。",
      "title": "白烏鴉貫通一閃半自動流",
      "styleTag": "半自動順滑・高速回血續航",
      "rating": "★★★★☆",
      "weaponId": "r_8_s1_weapon_20",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_108",
        "r_8_s1_armor_110",
        "r_8_s1_armor_64",
        "r_8_s1_armor_43",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_392",
        "r_8_s1_accessory_314",
        "r_8_s1_accessory_269"
      ],
      "statPriority": "暴擊率 › 攻擊速度 › 連擊傷害",
      "upgradeNote": "劍術士純開全自動容易亂交劍氣，這套改以白烏鴉＋黃昏＋黎明保底傷害下限，日常掛機與刷深淵輕鬆許多。",
      "bossTip": "小怪與一般深淵直接自動即可，進王房再半自動手點一閃與絕招收割。"
    },
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "頂配手操競速流：神話永恆直接移除暴君「暴擊掉層」缺陷，常駐白嫖 +35% 暴擊傷害，搭配猛烈+一閃核爆！",
      "title": "永恆暴君極限一閃手操流（手操畢業）",
      "styleTag": "永恆無缺陷・常駐滿層暴傷",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_11",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_74",
        "r_8_s1_armor_116",
        "r_8_s1_armor_118",
        "r_8_s1_armor_51",
        "r_8_s1_armor_93"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_392",
        "r_8_s1_accessory_314",
        "r_8_s1_accessory_362"
      ],
      "statPriority": "暴擊率 › 暴擊傷害 › 技能威力",
      "upgradeNote": "暴君原缺陷為暴擊扣層，搭「永恆」後開戰即永久鎖死 10 層 +35% 暴傷！高暴率劍術士收益爆炸。",
      "bossTip": "手操穩定控 10 層劍氣進遙遠之光覺醒爆發，注意走位免吃高傷地板技。"
    },
    {
      "tier": 6,
      "playstyle": "semi",
      "playstyleNote": "6★ 過渡期日常可半自動，高難王仍建議手操壓劍氣循環。",
      "title": "全6★過渡：千把劍落花連斬流",
      "styleTag": "全6★白字過渡・高速居合劍氣",
      "rating": "★★★★★",
      "weaponId": "r_6_s0_weapon_157",
      "emblemId": "r_6_s0_emblem_155",
      "armorIds": [
        "r_6_s0_armor_200",
        "r_6_s0_armor_223",
        "r_6_s0_armor_266",
        "r_6_s0_armor_217",
        "r_6_s0_armor_248"
      ],
      "accessoryIds": [
        "r_6_s0_accessory_536",
        "r_6_s0_accessory_527",
        "r_6_s0_accessory_528"
      ],
      "statPriority": "暴擊率 › 攻擊力 › 技能速度",
      "upgradeNote": "6★ 神武「千把劍」一路用到 S1 依然頂尖（尚未練滿劍職 Lv.40 前可先用「千錘百鍊」代替）；「貫通+／舞者+／落花+」三槽互不衝突，過渡手感極佳。",
      "bossTip": "維持舞者+攻速層數並快速打完秘劍循環收尾落花：落花，注意貼身閃避紅圈。"
    }
  ],
  "archer": [
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "短弓吃走位維持移速轉攻與席捲連射節奏，手操風箏輸出上限最高。",
      "title": "席捲機動連射流",
      "styleTag": "單體打王・高機動風箏",
      "rating": "★★★★☆",
      "weaponId": "r_8_s1_weapon_34",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_98",
        "r_8_s1_armor_93",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_407",
        "r_8_s1_accessory_402",
        "r_8_s1_accessory_311"
      ],
      "statPriority": "暴擊率 › 追擊機率 › 連擊傷害",
      "upgradeNote": "武器 6★ 過渡可用「席捲狂風」，後期換 8★「萬道水流」；手操熟練可將飾品微調「致命性+」。",
      "bossTip": "用「錨+」兼顧拉開距離與續輸出，善用高移速邊躲紅圈邊保持疾馳之風不斷層。"
    },
    {
      "tier": 8,
      "playstyle": "semi",
      "playstyleNote": "日常推圖與深淵最省心的半自動配裝！無數軌跡＋飛舞之劍瘋狂觸發普攻追擊與掠奪者回血，隼自動追蹤補刀。",
      "title": "無數軌跡追蹤隼半自動流",
      "styleTag": "半自動順滑・極速普攻吸血",
      "rating": "★★★★☆",
      "weaponId": "r_8_s1_weapon_17",
      "emblemId": "r_8_s1_emblem_32",
      "armorIds": [
        "r_8_s1_armor_98",
        "r_8_s1_armor_64",
        "r_8_s1_armor_109",
        "r_8_s1_armor_108",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_407",
        "r_8_s1_accessory_402",
        "r_8_s1_accessory_379"
      ],
      "statPriority": "攻擊速度 › 追加打擊 › 暴擊率",
      "upgradeNote": "無數軌跡＋飛舞之劍＋解決者+讓普攻追擊幾乎必觸發，完美帶動掠奪者每秒回血並常駐黃金原野 +20% 攻！",
      "bossTip": "日常直接開自動清圖，打高難團本只需半自動拉距離躲王大招即可穩定輸出。"
    },
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "高階短弓手操天花板：永恆消除角鬥士+／神殿騎士／鍛造之光缺陷，手操位移不斷觸發微風與連擊增傷。",
      "title": "永恆神殿騎士極限連射流（手操畢業）",
      "styleTag": "永恆無缺陷・位移連擊極限",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_41",
      "emblemId": "r_8_s1_emblem_27",
      "armorIds": [
        "r_8_s1_armor_74",
        "r_8_s1_armor_90",
        "r_8_s1_armor_116",
        "r_8_s1_armor_118",
        "r_8_s1_armor_119"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_407",
        "r_8_s1_accessory_402",
        "r_8_s1_accessory_311"
      ],
      "statPriority": "暴擊率 › 連擊傷害 › 移動速度",
      "upgradeNote": "神殿騎士提供 23% 連擊傷、微風位移再加 22% 連擊傷，搭永恆完全免去負面懲罰，是短弓高配單體極限。",
      "bossTip": "手操利用錨+與短位移持續刷新微風 4 層加速，全程吃滿破碎天空連擊覺醒。"
    },
    {
      "tier": 6,
      "playstyle": "semi",
      "playstyleNote": "6★ 過渡期靠隼自動追蹤日常可半自動，王戰建議拉距走位。",
      "title": "全6★過渡：席捲風勢連射流",
      "styleTag": "全6★白字過渡・高機動遠程連擊",
      "rating": "★★★★★",
      "weaponId": "r_6_s0_weapon_161",
      "emblemId": "r_6_s0_emblem_155",
      "armorIds": [
        "r_6_s0_armor_213",
        "r_6_s0_armor_217",
        "r_6_s0_armor_258",
        "r_6_s0_armor_266",
        "r_6_s0_armor_246"
      ],
      "accessoryIds": [
        "r_6_s0_accessory_473",
        "r_6_s0_accessory_526",
        "r_6_s0_accessory_546"
      ],
      "statPriority": "暴擊率 › 連擊傷害 › 攻擊速度",
      "upgradeNote": "弓手穿插普攻頻率高，「席捲狂風」與「千錘百鍊」都是 6★ 極優選；防具「寂靜之風」＋「平原流浪者」完美契合弓手遠程風箏特性。",
      "bossTip": "保持與王 3m 以上距離常駐寂靜之風，善用側步／脫離步躲招並觸發平原流浪者增傷。"
    }
  ],
  "crossbowman": [
    {
      "tier": 8,
      "playstyle": "semi",
      "playstyleNote": "平時站定開自動即可高頻連弩，團本只需半自動走位避開地板技。",
      "title": "火藥連弩砲台流（主流）",
      "styleTag": "BOSS 單體天花板",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_34",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_93",
        "r_8_s1_armor_79",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_401",
        "r_8_s1_accessory_327",
        "r_8_s1_accessory_350"
      ],
      "statPriority": "暴擊率 › 連擊傷害 › 暴擊傷害",
      "upgradeNote": "S1 韓服最主流三件套為「連鎖＋散彈＋火藥」，武器無萬道水流前可用劍舞+過渡。",
      "bossTip": "1/2/3 技輪流裝填強化弩箭，抓王硬直瞬間開啟狂風連弩像機槍般打空彈匣！"
    },
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "反轉＋觸電自動滑步感電破防超順手，是弩手最無腦的全自動掛機流。",
      "title": "鉤爪破防電弩流（變體）",
      "styleTag": "破防特化・感電持續傷",
      "rating": "★★★★☆",
      "weaponId": "r_8_s1_weapon_5",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_102",
        "r_8_s1_armor_48",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_290",
        "r_8_s1_accessory_401",
        "r_8_s1_accessory_388"
      ],
      "statPriority": "暴擊率 › 無防備／破防傷害 › 連擊傷害",
      "upgradeNote": "配合防具「鉤爪+」與神話「吞噬世界惡意」，把感電與破防雙乘區吃滿。",
      "bossTip": "觸電掛上元素持續傷後，專門趁王破防期灌進滿額無防備增傷。"
    },
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "弩手最穩的全自動掛機畢業流！白烏鴉加速循環＋黃金原野／黃昏／黎明自動疊滿＋掠奪者自動回血，不看螢幕也能高輸出。",
      "title": "全自動白烏鴉散彈連弩流",
      "styleTag": "全自動首選・高頻安逸連射",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_20",
      "emblemId": "r_8_s1_emblem_27",
      "armorIds": [
        "r_8_s1_armor_109",
        "r_8_s1_armor_108",
        "r_8_s1_armor_110",
        "r_8_s1_armor_64",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_401",
        "r_8_s1_accessory_327",
        "r_8_s1_accessory_350"
      ],
      "statPriority": "暴擊率 › 連擊傷害 › 攻擊速度",
      "upgradeNote": "不吃站樁、不吃特定爆發窗口，所有防具皆為命中或施放即自動疊滿，是日常與深淵最穩的全自動遠程主 C。",
      "bossTip": "開全自動即可打出 90% 以上實力，僅 8 人團本點名機制再手動閃一下即可。"
    },
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "手操團本定點打樁極限流：挑安全位站定 4 秒觸發沉默之山 +22% 攻，搭配永恆零缺陷四件套衝刺全服木樁天花板。",
      "title": "永恆角鬥士站樁砲台核爆流（手操畢業）",
      "styleTag": "永恆無缺陷・站樁單體天花板",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_41",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_74",
        "r_8_s1_armor_116",
        "r_8_s1_armor_118",
        "r_8_s1_armor_114",
        "r_8_s1_armor_93"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_401",
        "r_8_s1_accessory_327",
        "r_8_s1_accessory_350"
      ],
      "statPriority": "暴擊率 › 暴擊傷害 › 連擊傷害",
      "upgradeNote": "手操熟練王的地板範圍後站在安全區不動即可常駐沉默之山 +22% 攻，搭永恆解除全部缺陷打出恐怖砲台秒傷。",
      "bossTip": "避免無意義碎步移動斷掉沉默之山，利用滑步精準躲完紅圈後立刻定點傾瀉火藥連弩！"
    },
    {
      "tier": 6,
      "playstyle": "auto",
      "playstyleNote": "6★ 過渡連射節奏平滑，日常與刷本開全自動表現即非常亮眼。",
      "title": "全6★過渡：火藥連鎖連弩流",
      "styleTag": "全6★白字過渡・高頻連射＆電火連動",
      "rating": "★★★★★",
      "weaponId": "r_6_s0_weapon_161",
      "emblemId": "r_6_s0_emblem_155",
      "armorIds": [
        "r_6_s0_armor_213",
        "r_6_s0_armor_200",
        "r_6_s0_armor_223",
        "r_6_s0_armor_236",
        "r_6_s0_armor_266"
      ],
      "accessoryIds": [
        "r_6_s0_accessory_503",
        "r_6_s0_accessory_543",
        "r_6_s0_accessory_458"
      ],
      "statPriority": "暴擊率 › 攻擊力 › 連擊傷害",
      "upgradeNote": "6★ 飾品「反轉+」一次裝填 2 個強化彈匣大幅減少空窗；防具走共鳴水晶＋毀滅烙印＋寂靜之風＋狙擊+，站穩輸出即有極高秒傷。",
      "bossTip": "滑步反轉補滿彈匣後站樁輸出吃滿狙擊+與寂靜之風，靠高暴率觸發連鎖閃電清雜兵。"
    }
  ],
  "longbowman": [
    {
      "tier": 8,
      "playstyle": "semi",
      "playstyleNote": "需保持最遠射程吃滿強擊與高昂感，日常可自動、王戰建議半自動拉距。",
      "title": "颶風內傷定點狙擊流",
      "styleTag": "超遠程狙擊・全隊暴率",
      "rating": "★★★★☆",
      "weaponId": "r_8_s1_weapon_34",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_93",
        "r_8_s1_armor_43",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_393",
        "r_8_s1_accessory_330",
        "r_8_s1_accessory_277"
      ],
      "statPriority": "暴擊率 › 追擊機率 › 強擊傷害",
      "upgradeNote": "S1 用「颶風+」取代舊版集中；防具可依需求改搭狙擊／吸血系防具符文。",
      "bossTip": "提前挑好最遠安全位站滿 3 秒觸發「狙擊術」常駐，別做無意義走位打斷被動。"
    },
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "長弓最省心的全自動站樁絕招流！霜風+與執念+雙加速蓄力、沉默之山與黃金原野常駐 +42% 攻、純粹之力自動狂刷絕招。",
      "title": "全自動站樁絕招狙擊流",
      "styleTag": "全自動遠程・極速蓄力絕招",
      "rating": "★★★★☆",
      "weaponId": "r_8_s1_weapon_40",
      "emblemId": "r_8_s1_emblem_28",
      "armorIds": [
        "r_8_s1_armor_114",
        "r_8_s1_armor_109",
        "r_8_s1_armor_50",
        "r_8_s1_armor_54",
        "r_8_s1_armor_43"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_393",
        "r_8_s1_accessory_330",
        "r_8_s1_accessory_408"
      ],
      "statPriority": "蓄力速度 › 絕招充能 › 強擊傷害",
      "upgradeNote": "完全不需神話裝備即可成型！天穹熔爐疊滿後開絕招再炸 28% 增傷，搭配長弓極快絕招充能與全隊集中暴率非常實用。",
      "bossTip": "開自動站在遠程安全區幾乎不會移動，自動吃滿沉默之山與黃金原野雙滿額加攻。"
    },
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "長弓純手操一箭核爆極限：永恆解除隱士+／鍛造之光／咒文纏結全部負面，手操維持極限射程與山脈君主強擊爆發。",
      "title": "永恆隱士極限蓄力狙擊流（手操畢業）",
      "styleTag": "永恆無缺陷・超遠強擊核爆",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_38",
      "emblemId": "r_8_s1_emblem_24",
      "armorIds": [
        "r_8_s1_armor_74",
        "r_8_s1_armor_116",
        "r_8_s1_armor_118",
        "r_8_s1_armor_50",
        "r_8_s1_armor_93"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_393",
        "r_8_s1_accessory_330",
        "r_8_s1_accessory_277"
      ],
      "statPriority": "暴擊率 › 強擊傷害 › 蓄力速度",
      "upgradeNote": "永恆直接拿掉隱士+與鍛造之光負面，執念+補回 25% 蓄力速度讓超音波蓄力快如閃電。",
      "bossTip": "手操保持最遠距離吃滿強擊與高昂感，絕招後立刻手打 2→2→2→3 狙擊爆發軸！"
    },
    {
      "tier": 6,
      "playstyle": "semi",
      "playstyleNote": "6★ 過渡遠程安全度高，王戰半自動拉開距離即可穩定輸出。",
      "title": "全6★過渡：定點蓄力狙擊流",
      "styleTag": "全6★白字過渡・超遠程強擊單點",
      "rating": "★★★★☆",
      "weaponId": "r_6_s0_weapon_178",
      "emblemId": "r_6_s0_emblem_155",
      "armorIds": [
        "r_6_s0_armor_213",
        "r_6_s0_armor_236",
        "r_6_s0_armor_215",
        "r_6_s0_armor_252",
        "r_6_s0_armor_248"
      ],
      "accessoryIds": [
        "r_6_s0_accessory_446",
        "r_6_s0_accessory_537",
        "r_6_s0_accessory_547"
      ],
      "statPriority": "強擊傷害 › 暴擊率 › 施法／蓄力速度",
      "upgradeNote": "長弓站最遠幾乎不吃傷，「翻湧迷霧」（或穩定的「千錘百鍊」／「決鬥+」）＋「狙擊+」＋「寂靜之風」＋「紅色盟約」四重站樁增傷極誇張！",
      "bossTip": "找好安全點站在紅色盟約符文上拉滿蓄力，若常需要走位閃紅圈，武器可改「決鬥+」或「千錘百鍊」。"
    }
  ],
  "mage": [
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "火冰雷三元素自動輪轉覆蓋率高、無複雜資源條，非常適合全自動刷圖與打本。",
      "title": "三元素強化矢循環流",
      "styleTag": "範圍群傷・元素破防",
      "rating": "★★★★☆",
      "weaponId": "r_8_s1_weapon_34",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_48",
        "r_8_s1_armor_79",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_411",
        "r_8_s1_accessory_406",
        "r_8_s1_accessory_413"
      ],
      "statPriority": "暴擊率 › 技能威力 › 快速技能",
      "upgradeNote": "優先取得「隕石+」強化主力火海，神話防具「吞噬世界惡意」對元素持續傷加成極佳。",
      "bossTip": "養成火→冰→雷交替施放習慣，頻繁觸發 S1 大師徽章無視部分防禦的強化元素箭。"
    },
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "法師最爽快全自動刷圖掛機配置！迴盪震怒自動廣範圍冰火＋元素調和三屬性投射物＋聖域自動護盾，清怪效率頂尖。",
      "title": "全自動迴盪震怒元素掛機流",
      "styleTag": "全自動清場・冰火雷彈幕護盾",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_35",
      "emblemId": "r_8_s1_emblem_23",
      "armorIds": [
        "r_8_s1_armor_48",
        "r_8_s1_armor_45",
        "r_8_s1_armor_109",
        "r_8_s1_armor_89",
        "r_8_s1_armor_43"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_411",
        "r_8_s1_accessory_406",
        "r_8_s1_accessory_413"
      ],
      "statPriority": "暴擊率 › 技能速度 › 元素持續傷害",
      "upgradeNote": "迴盪震怒與元素調和保證所有敵人常駐元素異常，100% 吃滿吞噬世界惡意增傷，聖域+與不死則讓脆皮法師全自動也不易倒地。",
      "bossTip": "日常推圖、深淵清群怪全程開全自動非常爽快，完全不挑環境。"
    },
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "手操破防爆發流：永恆鎖死暴君 35% 暴傷不掉層，手操山崩+打進破防觸發無情掠食者全技能重置，連續砸兩輪隕石雷鳴！",
      "title": "永恆暴君山崩破防核爆流（手操畢業）",
      "styleTag": "永恆無缺陷・破防雙輪爆發",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_11",
      "emblemId": "r_8_s1_emblem_26",
      "armorIds": [
        "r_8_s1_armor_74",
        "r_8_s1_armor_48",
        "r_8_s1_armor_116",
        "r_8_s1_armor_118",
        "r_8_s1_armor_50"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_411",
        "r_8_s1_accessory_406",
        "r_8_s1_accessory_307"
      ],
      "statPriority": "暴擊率 › 暴擊傷害 › 破防傷害",
      "upgradeNote": "缺破防的深淵與高難本必備變體！暴君搭永恆常駐 +35% 暴傷，吞噬世界惡意兼顧元素傷與無防備增傷。",
      "bossTip": "手操留好 1、2、4 號在王破防線前壓出無情掠食者重置，一口氣轟出雙倍元素技能！"
    },
    {
      "tier": 6,
      "playstyle": "auto",
      "playstyleNote": "6★ 過渡三元素循環簡單直觀，開全自動即可穩定掛機清場。",
      "title": "全6★過渡：三元素高頻施法流",
      "styleTag": "全6★白字過渡・火冰雷全屬性覆蓋",
      "rating": "★★★★☆",
      "weaponId": "r_6_s0_weapon_158",
      "emblemId": "r_6_s0_emblem_155",
      "armorIds": [
        "r_6_s0_armor_229",
        "r_6_s0_armor_200",
        "r_6_s0_armor_223",
        "r_6_s0_armor_197",
        "r_6_s0_armor_266"
      ],
      "accessoryIds": [
        "r_6_s0_accessory_545",
        "r_6_s0_accessory_529",
        "r_6_s0_accessory_550"
      ],
      "statPriority": "暴擊率 › 施法速度 › 強擊／連擊傷害",
      "upgradeNote": "魔法師同時具備火／冰／雷三元素，是全遊戲最容易把 6★「元素術士」三層吃滿的職業！武器用「千錘百鍊」或「翻湧迷霧」皆可。",
      "bossTip": "輪流掛上灼傷、冰凍、觸電維持元素術士與共鳴水晶層數，魔力降到 50% 以下時自動吃滿濃縮魔力爆發。"
    }
  ],
  "firemage": [
    {
      "tier": 8,
      "playstyle": "semi",
      "playstyleNote": "清怪開全自動極快；打王建議半自動留意過熱層數與青焰／灰燼爆發軸。",
      "title": "過熱青焰核爆流",
      "styleTag": "AoE 清場第一・王戰雙強",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_34",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_48",
        "r_8_s1_armor_93",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_295",
        "r_8_s1_accessory_417",
        "r_8_s1_accessory_351"
      ],
      "statPriority": "暴擊率 › 範圍強化 › 技能速度",
      "upgradeNote": "「吞噬世界惡意」完美吃滿灼傷元素持續傷增幅；群怪場合可將灰燼+換成火柱+。",
      "bossTip": "維持高熱量吃滿過熱 20% 減 CD，並在滿熱消耗後疊滿 5 層 +30% 攻擊力。"
    },
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "火法最強全自動清怪＆掛機流！烈焰武器穩定掛灼傷，自動觸發野火 +14% 暴率、傾瀉烈焰火柱與惡意增傷，免控灰燼層數照樣燒穿全場。",
      "title": "全自動烈焰灼傷火海掛機流",
      "styleTag": "全自動火海・免神話高暴擊",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_16",
      "emblemId": "r_8_s1_emblem_23",
      "armorIds": [
        "r_8_s1_armor_101",
        "r_8_s1_armor_117",
        "r_8_s1_armor_48",
        "r_8_s1_armor_109",
        "r_8_s1_armor_43"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_295",
        "r_8_s1_accessory_417",
        "r_8_s1_accessory_349"
      ],
      "statPriority": "暴擊率 › 施法速度 › 灼傷／強擊",
      "upgradeNote": "零神話武器需求！烈焰自帶 18% 暴率＋穩定灼傷，完美連動野火與惡意，搭大魔法師提速讓全自動施法不卡頓。",
      "bossTip": "日常掛機、深淵群怪全程開全自動就能輕鬆拿全場輸出前段班。"
    },
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "火法極限王戰手操天花板：永恆移除隱士+／鍛造之光負面，手操精控過熱減 CD 與灰燼點火雙核爆！",
      "title": "永恆隱士灰燼過熱核爆流（手操畢業）",
      "styleTag": "永恆無缺陷・過熱王戰天花板",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_38",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_74",
        "r_8_s1_armor_48",
        "r_8_s1_armor_116",
        "r_8_s1_armor_50",
        "r_8_s1_armor_93"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_295",
        "r_8_s1_accessory_417",
        "r_8_s1_accessory_351"
      ],
      "statPriority": "暴擊率 › 暴擊傷害 › 施法速度",
      "upgradeNote": "執念+彌補手操施法節奏，永恆把隱士+ 30% 技傷與鍛造之光 24% 增傷完整解放。",
      "bossTip": "手操控管過熱窗口連砸青焰與灰燼，切忌把 5 號灰燼浪費在王無敵轉場前。"
    },
    {
      "tier": 6,
      "playstyle": "auto",
      "playstyleNote": "6★ 過渡灼傷站樁直觀，日常開全自動清怪非常暢快。",
      "title": "全6★過渡：燃燒烈焰火球核爆流",
      "styleTag": "全6★白字過渡・灼傷高暴擊站樁",
      "rating": "★★★★★",
      "weaponId": "r_6_s0_weapon_178",
      "emblemId": "r_6_s0_emblem_155",
      "armorIds": [
        "r_6_s0_armor_231",
        "r_6_s0_armor_234",
        "r_6_s0_armor_196",
        "r_6_s0_armor_229",
        "r_6_s0_armor_252"
      ],
      "accessoryIds": [
        "r_6_s0_accessory_500",
        "r_6_s0_accessory_507",
        "r_6_s0_accessory_463"
      ],
      "statPriority": "暴擊率 › 施法速度 › 強擊傷害",
      "upgradeNote": "火法 6★ 必配「火炬（+10%暴率）」＋「燃燒之心＋傾盆烈焰」經典火球套組，兼顧輸出與減傷！戈羅任務優先保底出 6★「絢爛」徽章。",
      "bossTip": "先掛灼傷常駐火炬暴率，維持熱氣 50 以上轟強化烈焰火炮；進 S1 後再把防具逐步轉成覺醒增傷套。"
    }
  ],
  "icemage": [
    {
      "tier": 8,
      "playstyle": "semi",
      "playstyleNote": "日常掛機全自動無壓力；高難團本扛坦時建議半自動抓冰川護盾與破防時機。",
      "title": "水晶之劍循環流（法坦增傷）",
      "styleTag": "單體打王・團本熱門坦",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_5",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_102",
        "r_8_s1_armor_96",
        "r_8_s1_armor_112"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_286",
        "r_8_s1_accessory_282",
        "r_8_s1_accessory_280"
      ],
      "statPriority": "暴擊率 › 連擊傷害 › 強擊傷害",
      "upgradeNote": "團本開放後建議將「雪山」升級換成「蒼白閃光」；突擊隊長+挑釁可替全隊上易傷 +10%。",
      "bossTip": "用北風多放冰川裂刃頻繁挑釁，冰川+把王凍在領域內，存夠冰霜再用冰劍打出水晶之劍！"
    },
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "全遊戲最穩「全自動輪椅法坦」！極光＋冰川常駐厚盾完美觸發聖域+ 17% 攻，搭鬥士減傷＋西沉之月越打越硬＋不死免死，開全自動單刷深淵不倒！",
      "title": "全自動極光聖域永動法坦流",
      "styleTag": "全自動輪椅T0・護盾減傷不死",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_20",
      "emblemId": "r_8_s1_emblem_23",
      "armorIds": [
        "r_8_s1_armor_89",
        "r_8_s1_armor_112",
        "r_8_s1_armor_107",
        "r_8_s1_armor_43",
        "r_8_s1_armor_92"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_286",
        "r_8_s1_accessory_282",
        "r_8_s1_accessory_420"
      ],
      "statPriority": "冷卻縮減 › 技能威力 › 追加打擊",
      "upgradeNote": "冰法之所以被譽為「掛機神職」正是這套！白烏鴉加速冰川與極光循環讓護盾永不斷檔，無白烏鴉可先用 8★「結晶」或「英雄」。",
      "bossTip": "日常掛機、深淵推層、8 人團本扛坦全程開全自動都極為穩健，新手與手殘黨首選！"
    },
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "免神話武器即可成型的全自動冰凍追擊流！結晶穩定掛冰凍觸發雪山＋吞噬世界惡意＋龜裂之地連鎖追擊，掠奪者補滿續航。",
      "title": "全自動結晶冰凍追擊清場流",
      "styleTag": "免神話全自動・冰凍連鎖追擊",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_14",
      "emblemId": "r_8_s1_emblem_30",
      "armorIds": [
        "r_8_s1_armor_112",
        "r_8_s1_armor_48",
        "r_8_s1_armor_64",
        "r_8_s1_armor_89",
        "r_8_s1_armor_43"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_286",
        "r_8_s1_accessory_282",
        "r_8_s1_accessory_280"
      ],
      "statPriority": "追加打擊 › 暴擊率 › 技能威力",
      "upgradeNote": "結晶（+18% 追擊＋冰凍）＋龜裂之地（覺醒 +30% 追擊＋追加攻擊）＋雪山（+16% 追擊）疊出超高追擊率，同時帶動掠奪者自動回血！",
      "bossTip": "全自動打怪與單刷效率極高，冰凍覆蓋率近乎 100%，資源投入性價比超高。"
    },
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "隊伍已有主坦時的冰法純輸出手操流：永恆消除全部缺陷，手操高頻冰劍刷霜氣狂開 6 號極寒絕招！",
      "title": "永恆角鬥士冰劍純輸出手操流（手操畢業）",
      "styleTag": "永恆無缺陷・冰劍高頻極寒輸出",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_41",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_74",
        "r_8_s1_armor_116",
        "r_8_s1_armor_118",
        "r_8_s1_armor_48",
        "r_8_s1_armor_93"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_280",
        "r_8_s1_accessory_286",
        "r_8_s1_accessory_282"
      ],
      "statPriority": "暴擊率 › 暴擊傷害 › 冷卻縮減",
      "upgradeNote": "把坦度槽位轉為永恆＋缺陷純增傷，冰法照樣能打出 T1 等級單體輸出。",
      "bossTip": "手操優先卡 4 冰川＋2 北風疊霜氣，一亮 6 號絕招立刻砸出並穿插 1 號冰劍連斬！"
    },
    {
      "tier": 6,
      "playstyle": "auto",
      "playstyleNote": "6★ 永凍碎冰自帶高控場與護盾，新手開全自動推圖最不易翻車。",
      "title": "全6★過渡：永凍碎冰法坦流",
      "styleTag": "全6★白字過渡・冰凍追擊＋護盾控場",
      "rating": "★★★★★",
      "weaponId": "r_6_s0_weapon_158",
      "emblemId": "r_6_s0_emblem_155",
      "armorIds": [
        "r_6_s0_armor_225",
        "r_6_s0_armor_241",
        "r_6_s0_armor_212",
        "r_6_s0_armor_266",
        "r_6_s0_armor_249"
      ],
      "accessoryIds": [
        "r_6_s0_accessory_449",
        "r_6_s0_accessory_454",
        "r_6_s0_accessory_490"
      ],
      "statPriority": "攻擊力 › 技能追加打擊 › 暴擊率 › 防禦力",
      "upgradeNote": "6★「永久凍土＋碎冰」是冰法最經典開荒連動，光靠走近就自動掛冰凍觸發追擊！搭配「均衡的守護者」攻防雙修，單刷／當分身極安逸。",
      "bossTip": "貼近王維持永久凍土與冰劍層數，高壓紅圈開極光護盾硬扛或協助隊友吃招。"
    }
  ],
  "lightningmage": [
    {
      "tier": 8,
      "playstyle": "semi",
      "playstyleNote": "日常自動清怪流暢，但王戰需半自動留意過充電亮燈與蓄力節奏以免斷檔。",
      "title": "導管過充電高速引導流",
      "styleTag": "高頻雷擊・瞬蓄爆發",
      "rating": "★★★★☆",
      "weaponId": "r_8_s1_weapon_34",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_48",
        "r_8_s1_armor_93",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_306",
        "r_8_s1_accessory_403",
        "r_8_s1_accessory_409"
      ],
      "statPriority": "快速技能 › 暴擊率 › 技能威力",
      "upgradeNote": "「導管+」務必最先取得以解決缺魔問題；雷霆+亦可依習慣改帶霹靂+。",
      "bossTip": "利用滿蓄力減引導 CD 8 秒，觸發免費 +100% 瞬蓄時立刻砸出雷霆／霹靂！"
    },
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "電法最省心的全自動連鎖觸電流！雷響穩定掛觸電，閃電鞭＋超新星自動消耗充電轉化為增傷與爆發，聖域＋不死保生存。",
      "title": "全自動雷響充能連鎖電場流",
      "styleTag": "全自動電法・充能直傷不卡手",
      "rating": "★★★★☆",
      "weaponId": "r_8_s1_weapon_39",
      "emblemId": "r_8_s1_emblem_23",
      "armorIds": [
        "r_8_s1_armor_48",
        "r_8_s1_armor_103",
        "r_8_s1_armor_99",
        "r_8_s1_armor_89",
        "r_8_s1_armor_43"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_306",
        "r_8_s1_accessory_403",
        "r_8_s1_accessory_312"
      ],
      "statPriority": "暴擊率 › 施法速度 › 強擊傷害",
      "upgradeNote": "針對電法自動容易亂放招設計：改帶帷幕+與閃電鞭／超新星，不用手動盯充電也能把電力穩定轉成高額傷害。",
      "bossTip": "日常清怪與一般深淵直接全自動即可，聖域+護盾能有效防止電法讀條時吃招倒地。"
    },
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "電法手操單體極限核爆：永恆解放隱士+與鍛造之光，手操精準抓過充電亮燈砸 1 號雷霆與 5 號放電，同步觸發流星過載！",
      "title": "永恆隱士放電覺醒核爆流（手操畢業）",
      "styleTag": "永恆無缺陷・過充電極限核爆",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_38",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_74",
        "r_8_s1_armor_48",
        "r_8_s1_armor_116",
        "r_8_s1_armor_50",
        "r_8_s1_armor_76"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_306",
        "r_8_s1_accessory_326",
        "r_8_s1_accessory_409"
      ],
      "statPriority": "暴擊率 › 暴擊傷害 › 施法速度",
      "upgradeNote": "流星於滿電開覺醒／絕招時砸出大量過載額外傷，搭永恆零缺陷讓電法短軸爆發拉到極限。",
      "bossTip": "手操先以 4 號多段充能進過充電，務必等技能亮燈再按 1 號雷霆與 5 號放電。"
    },
    {
      "tier": 6,
      "playstyle": "semi",
      "playstyleNote": "6★ 過渡感電蓄力節奏明確，王戰適度半自動走位即可。",
      "title": "全6★過渡：導管霹靂高頻感電流",
      "styleTag": "全6★白字過渡・單體蓄力雷爆",
      "rating": "★★★★☆",
      "weaponId": "r_6_s0_weapon_178",
      "emblemId": "r_6_s0_emblem_155",
      "armorIds": [
        "r_6_s0_armor_229",
        "r_6_s0_armor_252",
        "r_6_s0_armor_200",
        "r_6_s0_armor_223",
        "r_6_s0_armor_236"
      ],
      "accessoryIds": [
        "r_6_s0_accessory_470",
        "r_6_s0_accessory_552",
        "r_6_s0_accessory_452"
      ],
      "statPriority": "施法／蓄力速度 › 暴擊率 › 強擊傷害",
      "upgradeNote": "「導管+」解決魔力消耗並補額外範圍傷，「超自然+」大幅縮短霹靂落雷蓄力時間；若怕吃傷斷翻湧迷霧，武器改「千錘百鍊」。",
      "bossTip": "先掛閃電導管再轟蓄力霹靂落雷，站在安全位吃滿狙擊+與共鳴水晶高層數。"
    }
  ],
  "healer": [
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "全隊擴散補＋溢補轉傷完全不吃複雜微操，公認頂級全自動掛機與團本輔助。",
      "title": "溢補轉傷萬能輔助流",
      "styleTag": "全隊擴散補・單刷組隊兩宜",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_36",
      "emblemId": "r_6_s0_emblem_153",
      "armorIds": [
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_68",
        "r_8_s1_armor_43",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_340",
        "r_8_s1_accessory_276",
        "r_8_s1_accessory_389"
      ],
      "statPriority": "智力（攻擊力）› 快速技能 › 暴擊率",
      "upgradeNote": "武器帶「遺忘+」可將波浪換成「悸動+」；「染黑光環」靠持續治療隊友直接抵銷受傷缺陷！偏輸出徽章換「遙遠之光」。",
      "bossTip": "升級獎勵卡選智力不選純恢復；多餘補量會自動打成傷害，進團本補血輸出兼顧。"
    },
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "8 人團本最穩全自動奶媽！執行者 +20% 治癒量＋神聖敕令補血同時加攻加補＋引導之光全隊加攻＋晨星減 CD，全自動穩保團血。",
      "title": "全自動執行者聖域團本穩補流",
      "styleTag": "全自動團補T0・全隊增攻穩血",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_7",
      "emblemId": "r_8_s1_emblem_25",
      "armorIds": [
        "r_8_s1_armor_89",
        "r_8_s1_armor_87",
        "r_8_s1_armor_66",
        "r_8_s1_armor_68",
        "r_8_s1_armor_43"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_340",
        "r_8_s1_accessory_276",
        "r_8_s1_accessory_389"
      ],
      "statPriority": "冷卻縮減 › 攻擊力 › 治癒量",
      "upgradeNote": "治癒師補血會自動解除染黑光環的受傷增加副作用，等於白嫖最高 +27% 增傷！再配執行者與聖域+，開荒高難團本最安心。",
      "bossTip": "開全自動即能維持極高團血與護盾覆蓋率，僅滅團全場大招時手按 6 號聖光絕招救場即可。"
    },
    {
      "tier": 8,
      "playstyle": "semi",
      "playstyleNote": "單刷深淵與日常速刷專用溢補輸出流！神話無限普攻減全冷卻＋光暈+範圍增傷，半自動把奶媽玩成輸出法師。",
      "title": "光暈無限溢補副輸出流",
      "styleTag": "半自動單刷・溢補轉傷輸出",
      "rating": "★★★★☆",
      "weaponId": "r_8_s1_weapon_19",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_68",
        "r_8_s1_armor_87",
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_340",
        "r_8_s1_accessory_389",
        "r_8_s1_accessory_273"
      ],
      "statPriority": "暴擊率 › 冷卻縮減 › 攻擊力",
      "upgradeNote": "武器可用「無限」或「白烏鴉」，在隊伍不缺補量或單人刷圖時一鍵切換，靠高頻波浪＋光暈把溢補傷害拉滿。",
      "bossTip": "確保自身滿血狀態持續觸發溢補轉傷，並將光暈+準確覆蓋在隊友與王之間。"
    },
    {
      "tier": 6,
      "playstyle": "auto",
      "playstyleNote": "6★ 過渡即具備優異自動補血與溢補循環，日常掛全自動超輕鬆。",
      "title": "全6★過渡：睿智減CD全能治癒流",
      "styleTag": "全6★白字過渡・高頻補血＆溢補轉傷",
      "rating": "★★★★★",
      "weaponId": "r_6_s0_weapon_186",
      "emblemId": "r_6_s0_emblem_153",
      "armorIds": [
        "r_6_s0_armor_243",
        "r_6_s0_armor_256",
        "r_6_s0_armor_266",
        "r_6_s0_armor_246",
        "r_6_s0_armor_249"
      ],
      "accessoryIds": [
        "r_6_s0_accessory_495",
        "r_6_s0_accessory_535",
        "r_6_s0_accessory_443"
      ],
      "statPriority": "冷卻縮減 › 攻擊力（直接拉高奶量與傷害） › 暴擊率",
      "upgradeNote": "6★ 徽章「睿智（CD -18%）」超級保值，一路用到 S1 畢業都不用換！搭配「驚異+」普攻減 CD 與「神聖修養＋銀色尖塔」，開荒團本最搶手。",
      "bossTip": "隨時維持生命連結與波浪+，空檔穿插普攻刷驚異+冷卻，補血同時疊滿神聖修養與銀色尖塔！"
    }
  ],
  "priest": [
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "連結＋羽翼＋犧牲自動施放覆蓋率穩，日常與多數團本開全自動就能穩保隊友。",
      "title": "團本純補守護流",
      "styleTag": "高難深淵／8人團本必備",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_36",
      "emblemId": "r_6_s0_emblem_153",
      "armorIds": [
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_68",
        "r_8_s1_armor_43",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_358",
        "r_8_s1_accessory_375",
        "r_8_s1_accessory_400"
      ],
      "statPriority": "智力（攻擊力）› 快速技能 › 意志",
      "upgradeNote": "透過「遺忘+」與「睿智」大幅提高聖域與神聖之翼覆蓋率，染黑光環補血即消除缺陷。",
      "bossTip": "長按召喚連結者牽住主力輸出或坦克，幫補血同時替隊友附加額外追傷！"
    },
    {
      "tier": 8,
      "playstyle": "semi",
      "playstyleNote": "單刷審判輸出流建議半自動掌握光束連發與走位，刷本速度大幅提升。",
      "title": "神聖審判輸出流（單刷切換）",
      "styleTag": "記憶符文一鍵切輸出",
      "rating": "★★★★☆",
      "weaponId": "r_8_s1_weapon_34",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_93",
        "r_8_s1_armor_79",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_400",
        "r_8_s1_accessory_304",
        "r_8_s1_accessory_376"
      ],
      "statPriority": "智力 › 暴擊率 › 技能威力",
      "upgradeNote": "利用 S1 記憶符文系統，打完團本一鍵換這套就能自己愉快單刷每日與深層。",
      "bossTip": "短按召喚連結者先幫目標掛易傷，再砸下聖戰+聖域與審判打爆發。"
    },
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "高壓團本全自動鐵壁輔助！執行者 20% 治癒量＋引導之光全隊加攻＋羽翼護盾完美連動聖域+與神聖敕令，開自動即穩護全隊。",
      "title": "全自動執行者羽翼護盾團輔流",
      "styleTag": "全自動高壓團本・厚盾增傷雙全",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_7",
      "emblemId": "r_8_s1_emblem_25",
      "armorIds": [
        "r_8_s1_armor_89",
        "r_8_s1_armor_87",
        "r_8_s1_armor_66",
        "r_8_s1_armor_68",
        "r_8_s1_armor_43"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_400",
        "r_8_s1_accessory_375",
        "r_8_s1_accessory_376"
      ],
      "statPriority": "冷卻縮減 › 治癒量 › 攻擊力",
      "upgradeNote": "執行者兼顧審判持續傷與 +20% 治癒量，搭聖戰+團隊增傷與染黑光環零代價增傷，是 8 人困難格里斯貝恩與白魅魔最搶手配置。",
      "bossTip": "平時全自動覆蓋連結與護盾，王出全場分攤或點名前可手動預補 2 號羽翼拉高容錯。"
    },
    {
      "tier": 6,
      "playstyle": "auto",
      "playstyleNote": "6★ 過渡純補容錯極高，自動掛機與組隊都能安心跟團。",
      "title": "全6★過渡：團本睿智純補守護流",
      "styleTag": "全6★白字過渡・高壓深淵／團本專精",
      "rating": "★★★★★",
      "weaponId": "r_6_s0_weapon_186",
      "emblemId": "r_6_s0_emblem_153",
      "armorIds": [
        "r_6_s0_armor_243",
        "r_6_s0_armor_256",
        "r_6_s0_armor_266",
        "r_6_s0_armor_246",
        "r_6_s0_armor_249"
      ],
      "accessoryIds": [
        "r_6_s0_accessory_542",
        "r_6_s0_accessory_523",
        "r_6_s0_accessory_509"
      ],
      "statPriority": "冷卻縮減 › 攻擊力 › 治癒量 › 生存容錯",
      "upgradeNote": "6★ 祭司徽章首選「睿智」（偏團隊增傷也可選「權能」），武器用「驚異+」（或「魔法探究者」）；「茉麗安的恩寵」避免補師吃招暴斃導致滅團。",
      "bossTip": "開打先放召喚連結者與強化聖域穩住神聖力，王開大招全場掉血時交天堂之門拉滿血線。"
    }
  ],
  "monk": [
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "能打能補又能淨化上盾，遺忘+普攻自動刷冷卻，深淵與日常全自動表現極佳。",
      "title": "驚異因果無限重置流",
      "styleTag": "能打能補能淨化 T1",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_36",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_98",
        "r_8_s1_armor_43",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_296",
        "r_8_s1_accessory_410",
        "r_8_s1_accessory_343"
      ],
      "statPriority": "智力（攻擊優先）› 暴擊率 › 攻速／追擊",
      "upgradeNote": "6★ 武器「驚異+」或 8★「遺忘+／無限」皆為普攻減 CD 核心！防具搭「解決者+」拉高攻速手感起飛。",
      "bossTip": "「因果+」讓奔襲判定為普攻，邊瘋狂刷普攻減 CD 邊靠淨化守護陣保住全隊血線！"
    },
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "韓台服一致推崇的「全自動最強輪椅單刷神裝」！神話無限瘋狂減 CD、淨化盾觸發聖域+、鬥士減傷＋掠奪者吸血＋不死免死，真正放著掛機永不翻車！",
      "title": "全自動無限聖域不死坦補流",
      "styleTag": "全自動輪椅T0・無限CD永動不死",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_19",
      "emblemId": "r_8_s1_emblem_25",
      "armorIds": [
        "r_8_s1_armor_89",
        "r_8_s1_armor_87",
        "r_8_s1_armor_107",
        "r_8_s1_armor_64",
        "r_8_s1_armor_43"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_296",
        "r_8_s1_accessory_410",
        "r_8_s1_accessory_343"
      ],
      "statPriority": "冷卻縮減 › 攻擊速度 › 防禦／攻擊力",
      "upgradeNote": "武器若尚未入手神話「無限」，直接用 8★ 傳說「遺忘+」也有同樣普攻減 9% 全技能 CD 效果！這套單刷深淵、日常掛機與團本全自動都超神。",
      "bossTip": "全自動就能高頻刷新 1、2、3 號技能兼顧輸出、自補、淨化與全隊護盾，是上班族掛機首選！"
    },
    {
      "tier": 8,
      "playstyle": "semi",
      "playstyleNote": "雙補隊或追求更快清怪速度的半自動武僧：換帶業火+搭配白烏鴉＋碎裂之光＋晨星，半自動高速覺悟連打。",
      "title": "白烏鴉業火光輝近戰半自動流",
      "styleTag": "半自動近戰副C・高速覺悟連打",
      "rating": "★★★★☆",
      "weaponId": "r_8_s1_weapon_20",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_85",
        "r_8_s1_armor_66",
        "r_8_s1_armor_98",
        "r_8_s1_armor_107",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_296",
        "r_8_s1_accessory_410",
        "r_8_s1_accessory_333"
      ],
      "statPriority": "冷卻縮減 › 暴擊率 › 攻擊速度",
      "upgradeNote": "隊伍裡已有治癒師／祭司時，將淨化+換成業火+，靠碎裂之光放技疊攻與晨星減冷卻打出流暢近戰輸出。",
      "bossTip": "日常可全自動，打王時偶爾手動把 3 號淨化留給團隊異常狀態解場。"
    },
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "重甲武僧純手操極限輸出流：永恆消除角鬥士+／鍛造之光／近衛兵+全部負面，手操抓覺悟重置打 4→2→1 貼身狂轟！",
      "title": "永恆角鬥士業火極限武僧流（手操畢業）",
      "styleTag": "永恆無缺陷・貼身爆發主C武僧",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_41",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_74",
        "r_8_s1_armor_116",
        "r_8_s1_armor_100",
        "r_8_s1_armor_98",
        "r_8_s1_armor_93"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_296",
        "r_8_s1_accessory_410",
        "r_8_s1_accessory_333"
      ],
      "statPriority": "暴擊率 › 暴擊傷害 › 冷卻縮減",
      "upgradeNote": "永恆直接拿掉近衛兵+（-7%冷卻）、鍛造之光與角鬥士+負面，把重甲修道士瞬間轉型為頂級近戰輸出位！",
      "bossTip": "手操精準銜接覺悟冷卻重置，切忌空揮普攻浪費遙遠之光 20 秒爆發窗口。"
    },
    {
      "tier": 6,
      "playstyle": "auto",
      "playstyleNote": "6★ 過渡搭驚異+普攻減冷卻，新手開全自動就能輕鬆單刷多數關卡。",
      "title": "全6★過渡：驚異因果高速真言流",
      "styleTag": "全6★白字過渡・普攻刷新無限循環",
      "rating": "★★★★★",
      "weaponId": "r_6_s0_weapon_186",
      "emblemId": "r_6_s0_emblem_155",
      "armorIds": [
        "r_6_s0_armor_243",
        "r_6_s0_armor_215",
        "r_6_s0_armor_256",
        "r_6_s0_armor_266",
        "r_6_s0_armor_249"
      ],
      "accessoryIds": [
        "r_6_s0_accessory_464",
        "r_6_s0_accessory_445",
        "r_6_s0_accessory_466"
      ],
      "statPriority": "攻擊速度 › 暴擊率 › 冷卻縮減",
      "upgradeNote": "6★ 修道士的核心靈魂就是「武器驚異+ × 飾品因果+」：因果+讓奔襲也視為普攻，狂刷全技能 -8% CD，一路暢通無阻過渡到 S1 遺忘+！",
      "bossTip": "先點亮三真言打因果奔襲瘋狂刷新冷卻，觸發報應霹靂掌與光輝化身貼臉連段。"
    }
  ],
  "dark-wizard": [
    {
      "tier": 8,
      "playstyle": "semi",
      "playstyleNote": "黃昏附身自動輸出很強，但需半自動留意血線與掠奪者吸血節奏、躲避王大招。",
      "title": "黃昏時刻侵蝕主流（束縛＋墮落＋狂氣）",
      "styleTag": "韓服主流・長駐附身法傷",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_17",
      "emblemId": "r_8_s1_emblem_23",
      "armorIds": [
        "r_8_s1_armor_50",
        "r_8_s1_armor_98",
        "r_8_s1_armor_64",
        "r_8_s1_armor_53",
        "r_8_s1_armor_61"
      ],
      "accessoryIds": [
        "kr_acc_dw_bind",
        "kr_acc_dw_corrupt",
        "kr_acc_dw_madness"
      ],
      "statPriority": "智力 › 攻速＆追擊（추가타）› 暴擊率 › 連擊",
      "upgradeNote": "台服過渡武器可用「萬道水流／無限」，徽章可用「遙遠之光」；「掠奪者」追擊吸血大幅改善壓血風險。",
      "bossTip": "快速輪完儀式技能啟動「儀式：黃昏時刻」長駐滿侵蝕附身，務必留走位別被破防打斷狀態！"
    },
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "深淵榨取主動壓低血線換極限爆發，必須純手操精準走位避開地板紅圈。",
      "title": "深淵榨取壓血核爆流（高風險變體）",
      "styleTag": "單體高上限・建議搭補師",
      "rating": "★★★★☆",
      "weaponId": "r_8_s1_weapon_19",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_50",
        "r_8_s1_armor_98",
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_43"
      ],
      "accessoryIds": [
        "kr_acc_dw_abyss",
        "kr_acc_dw_madness",
        "kr_acc_dw_extract"
      ],
      "statPriority": "智力 › 暴擊率 › 追擊 › 暴擊傷害",
      "upgradeNote": "「榨取+」剩餘 HP 越低傷害越高，強烈建議搭配「不死」防具避免壓血時意外暴斃。",
      "bossTip": "有隊友祭司／治癒師保命時發揮最大威力，靠深淵之槍在附身期打出爆炸數字。"
    },
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "專為暗法打造的全自動安心掛機流！換上「節制+」穩控侵蝕不亂掉血，搭配掠奪者每秒吸血＋聖域護盾＋不死免死，開全自動也能爽刷深淵！",
      "title": "全自動節制束縛吸血續航流",
      "styleTag": "全自動暗法・穩血控侵蝕掛機",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_20",
      "emblemId": "r_8_s1_emblem_23",
      "armorIds": [
        "r_8_s1_armor_64",
        "r_8_s1_armor_89",
        "r_8_s1_armor_43",
        "r_8_s1_armor_50",
        "r_8_s1_armor_108"
      ],
      "accessoryIds": [
        "kr_acc_dw_bind",
        "r_8_s1_accessory_dw_temper",
        "kr_acc_dw_madness"
      ],
      "statPriority": "施法速度 › 追加打擊 › 暴擊率",
      "upgradeNote": "暗黑術士一般配裝開全自動最怕壓血暴斃；改用「節制+」取代墮落／榨取（同時提前對齊 S2 主流飾品！），搭掠奪者＋聖域+全自動續航滿分。",
      "bossTip": "日常與深淵直接開全自動無壓力，白烏鴉＋執念+讓附身期束縛連發手感極順！"
    },
    {
      "tier": 6,
      "playstyle": "semi",
      "playstyleNote": "6★ 過渡期無高吸血時需半自動控侵蝕與喝水避免殘血暴斃。",
      "title": "全6★過渡：通用雙攻＋共鳴過渡流",
      "styleTag": "全6★白字過渡・無S0專屬飾品之過渡配法",
      "rating": "★★★★☆",
      "weaponId": "r_6_s0_weapon_158",
      "emblemId": "r_6_s0_emblem_155",
      "armorIds": [
        "r_6_s0_armor_200",
        "r_6_s0_armor_223",
        "r_6_s0_armor_266",
        "r_6_s0_armor_248",
        "r_6_s0_armor_249"
      ],
      "accessoryIds": [
        "r_6_s0_accessory_dw_bind",
        "r_6_s0_accessory_dw_corrupt",
        "r_6_s0_accessory_dw_madness"
      ],
      "statPriority": "暴擊率 › 攻擊力 › 連擊／持續傷害",
      "upgradeNote": "台版暗黑術士已實裝 6★ 專屬飾品（束縛+／墮落+／狂氣+／深淵+ 等）並可透過成長支援活動取得核心飾品；先以全 6★ 成型循環，再逐步升級為 8★ 畢業套裝。",
      "bossTip": "暗黑術士偏壓血爆發，6★ 過渡期務必帶「茉麗安的恩寵」防自傷暴斃，盡快刷出 S1 8★ 三件專屬飾品即可質變。"
    }
  ],
  "bard": [
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "和弦與忘我自動續奏覆蓋穩定，開全自動即可穩定提供全隊暴率暴傷增益。",
      "title": "和弦忘我全能增益流",
      "styleTag": "全隊暴率暴傷 Buff",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_34",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_93",
        "r_8_s1_armor_43",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_292",
        "r_8_s1_accessory_352",
        "r_8_s1_accessory_391"
      ],
      "statPriority": "暴擊率 › 快速技能 › 暴擊傷害",
      "upgradeNote": "S1 用「忘我+」取代舊版嘲弄／機智之一，變奏+亦可依場合改帶欺瞞+。",
      "bossTip": "盯緊紅藍綠樂想顏色觸發對應和弦曲，並常駐幫王掛「弱點暴露」放大全隊傷害。"
    },
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "8 人高難團本最受歡迎的全自動純拐！晨星＋妖精群雙減 CD 確保 Buff 100% 覆蓋，封閉命運自動常駐全隊 10% 破甲增傷！",
      "title": "全自動白烏鴉破甲團輔增傷流",
      "styleTag": "全自動團本神拐・常駐破甲全覆蓋",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_20",
      "emblemId": "r_8_s1_emblem_25",
      "armorIds": [
        "r_8_s1_armor_66",
        "r_8_s1_armor_55",
        "r_8_s1_armor_56",
        "r_8_s1_armor_109",
        "r_8_s1_armor_43"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_292",
        "r_8_s1_accessory_352",
        "r_8_s1_accessory_336"
      ],
      "statPriority": "冷卻縮減 › 技能速度 › 暴擊率",
      "upgradeNote": "神話防具「封閉命運」與白烏鴉讓詩人成為團本必帶大腿；無神話時可先將封閉命運換成「聖域+」或「天穹熔爐」。",
      "bossTip": "開全自動即可穩定維持全隊攻／暴／破甲三層增益，團本零失誤貢獻度拉滿。"
    },
    {
      "tier": 8,
      "playstyle": "semi",
      "playstyleNote": "永恆消除古代魔法師 -10% 傷負面，直接白嫖 +29% 冷卻恢復速度！搭配純粹之力與天穹熔爐高速輪轉 6 號終極樂章！",
      "title": "永恆古代魔法師高速樂章流",
      "styleTag": "永恆無缺陷・+29%冷卻極速大招",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_6",
      "emblemId": "r_8_s1_emblem_28",
      "armorIds": [
        "r_8_s1_armor_74",
        "r_8_s1_armor_116",
        "r_8_s1_armor_118",
        "r_8_s1_armor_94",
        "r_8_s1_armor_54"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_292",
        "r_8_s1_accessory_352",
        "r_8_s1_accessory_391"
      ],
      "statPriority": "冷卻縮減 › 絕招充能 › 暴擊率",
      "upgradeNote": "古代魔法師（+29% 冷卻恢復）與永恆是詩人專屬絕配，把大招與全隊 Buff 真空期壓到趨近於零！",
      "bossTip": "半自動留意隊友破防與覺醒時間軸，卡點開出 6 號終極樂章一口氣拉高全隊峰值。"
    },
    {
      "tier": 6,
      "playstyle": "auto",
      "playstyleNote": "6★ 過渡團輔極友善，開全自動就能穩定幫隊友掛滿增益。",
      "title": "全6★過渡：和弦急襲團隊增益流",
      "styleTag": "全6★白字過渡・全隊 Buff＋穩定副輸出",
      "rating": "★★★★★",
      "weaponId": "r_6_s0_weapon_188",
      "emblemId": "r_6_s0_emblem_153",
      "armorIds": [
        "r_6_s0_armor_219",
        "r_6_s0_armor_266",
        "r_6_s0_armor_200",
        "r_6_s0_armor_223",
        "r_6_s0_armor_246"
      ],
      "accessoryIds": [
        "r_6_s0_accessory_460",
        "r_6_s0_accessory_478",
        "r_6_s0_accessory_462"
      ],
      "statPriority": "冷卻縮減 › 暴擊率 › 技能速度",
      "upgradeNote": "6★ 吟遊詩人組隊必穿專屬防具「戰慄樂想（+12%攻）」；徽章選「睿智」保 Buff 覆蓋（偏純輸出可換「絢爛」），武器「魔法探究者」或「千錘百鍊」都很順。",
      "bossTip": "保持三連音和弦增益不斷，靠急襲+加速弦音射擊循環，團本與雙人組隊都非常搶手。"
    }
  ],
  "musician": [
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "樂師核心上限來自「技能→普攻」手操取消後搖與疊滿弱化砸終章，手操差距大。",
      "title": "終章調律豎琴爆發流",
      "styleTag": "遠程音樂主 C・高頻連擊",
      "rating": "★★★★★",
      "weaponId": "r_6_s0_weapon_157",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_93",
        "r_8_s1_armor_79",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_373",
        "r_8_s1_accessory_390",
        "r_8_s1_accessory_398"
      ],
      "statPriority": "暴擊率 › 技能威力 › 連擊傷害",
      "upgradeNote": "武器後期可升 8★「萬道水流／激怒+」；S1「調律+」讓氛圍循環流暢許多。",
      "bossTip": "疊滿弱化層數後卡進覺醒爆發期施放「終章+」技 5，打出樂師最高單體數字。"
    },
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "免手操取消後搖也能爽玩的樂師全自動流！白烏鴉五速＋破碎天空連擊覺醒＋黃昏／黎明自動疊層＋掠奪者回血，日常掛機舒適滿分。",
      "title": "全自動白烏鴉連擊豎琴流",
      "styleTag": "全自動樂師・免取消後搖穩傷",
      "rating": "★★★★☆",
      "weaponId": "r_8_s1_weapon_20",
      "emblemId": "r_8_s1_emblem_27",
      "armorIds": [
        "r_8_s1_armor_108",
        "r_8_s1_armor_110",
        "r_8_s1_armor_64",
        "r_8_s1_armor_109",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_373",
        "r_8_s1_accessory_390",
        "r_8_s1_accessory_398"
      ],
      "statPriority": "連擊傷害 › 攻擊速度 › 暴擊率",
      "upgradeNote": "針對不愛手動普攻取消後搖的玩家設計：靠白烏鴉與速奏+自然提速，搭配全自動觸發型防具拉高日常下限。",
      "bossTip": "刷日常與深淵直接全自動即可，打 8 人團本若想衝榜再切回手操取消後搖流。"
    },
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "樂師純手操單體核爆頂點：永恆鎖死暴君 +35% 暴傷並解除神殿騎士／鍛造之光負面，手操疊滿魅惑與凶星弱化一發終章秒殺！",
      "title": "永恆暴君魅惑凶星核爆流（手操畢業）",
      "styleTag": "永恆無缺陷・弱化終章單體天花板",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_11",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_74",
        "r_8_s1_armor_116",
        "r_8_s1_armor_118",
        "r_8_s1_armor_90",
        "r_8_s1_armor_93"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_373",
        "r_8_s1_accessory_272",
        "r_8_s1_accessory_419"
      ],
      "statPriority": "暴擊率 › 暴擊傷害 › 連擊傷害",
      "upgradeNote": "永恆同時消除暴君、鍛造之光、咒文纏結與神殿騎士四重缺陷，讓終章單體倍率徹底爆發。",
      "bossTip": "手操嚴格執行「技能→普攻」取消演奏後搖，疊滿弱化瞬間在遙遠之光覺醒內砸出終章！"
    },
    {
      "tier": 6,
      "playstyle": "semi",
      "playstyleNote": "6★ 過渡期日常可半自動，王戰手動補普攻取消後搖可明顯提傷。",
      "title": "全6★過渡：終章速奏豎琴爆發流",
      "styleTag": "全6★白字過渡・弱化疊層單體核爆",
      "rating": "★★★★★",
      "weaponId": "r_6_s0_weapon_158",
      "emblemId": "r_6_s0_emblem_155",
      "armorIds": [
        "r_6_s0_armor_219",
        "r_6_s0_armor_200",
        "r_6_s0_armor_223",
        "r_6_s0_armor_236",
        "r_6_s0_armor_266"
      ],
      "accessoryIds": [
        "r_6_s0_accessory_521",
        "r_6_s0_accessory_455",
        "r_6_s0_accessory_540"
      ],
      "statPriority": "暴擊率 › 攻擊力 › 技能速度",
      "upgradeNote": "「毀滅烙印」不只觸發共鳴水晶，還能幫「終章+」多掛一層弱化效果！若本尊已練多劍職 Lv.40，6★ 武器直接上「千把劍」最頂。",
      "bossTip": "用速奏漸強縮短演奏 CD，先鋪滿弱化狀態再用終章高潮打王單體爆發。"
    }
  ],
  "dancer": [
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "舞者需在優雅與熱情狀態間頻繁切換並用腳步位移閃招，手操體驗與上限最高。",
      "title": "喝采轉換高速連舞流",
      "styleTag": "高機動近戰・越打越快",
      "rating": "★★★★☆",
      "weaponId": "r_8_s1_weapon_34",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_98",
        "r_8_s1_armor_43",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_293",
        "r_8_s1_accessory_396",
        "r_8_s1_accessory_378"
      ],
      "statPriority": "暴擊率 › 連擊傷害 › 攻擊速度",
      "upgradeNote": "S1 必換新飾品「轉換+」「腳步+」；防具搭「解決者+」與「不死」兼顧攻速與近戰容錯。",
      "bossTip": "在「優雅」與「熱情」間無縫切換保持層數不斷，利用腳步位移繞開王的正面扇形招。"
    },
    {
      "tier": 8,
      "playstyle": "semi",
      "playstyleNote": "近戰舞者最舒適的半自動推圖流！白烏鴉加速＋掠奪者每秒回血＋不死免死＋微風位移連擊增傷，日常大幅降低操作疲勞。",
      "title": "白烏鴉掠奪者連舞續航流",
      "styleTag": "半自動舞者・位移吸血高容錯",
      "rating": "★★★★☆",
      "weaponId": "r_8_s1_weapon_20",
      "emblemId": "r_8_s1_emblem_27",
      "armorIds": [
        "r_8_s1_armor_64",
        "r_8_s1_armor_119",
        "r_8_s1_armor_108",
        "r_8_s1_armor_43",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_293",
        "r_8_s1_accessory_396",
        "r_8_s1_accessory_378"
      ],
      "statPriority": "連擊傷害 › 攻擊速度 › 追加打擊",
      "upgradeNote": "腳步+位移自動刷新微風 4 層連擊增傷，掠奪者＋不死解決舞者貼臉易暴斃痛點，日常可半自動輕鬆推圖。",
      "bossTip": "刷本半自動即可，王出大範圍紅圈時手動點腳步無敵位移順便續微風！"
    },
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "高操作舞者極限競速配置：永恆解除角鬥士+／神殿騎士／鍛造之光負面，手操優雅熱情無縫切換打出近戰頂尖連段！",
      "title": "永恆角鬥士極限連舞爆發流（手操畢業）",
      "styleTag": "永恆無缺陷・極限連段攻速峰值",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_41",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_74",
        "r_8_s1_armor_90",
        "r_8_s1_armor_116",
        "r_8_s1_armor_98",
        "r_8_s1_armor_119"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_293",
        "r_8_s1_accessory_396",
        "r_8_s1_accessory_378"
      ],
      "statPriority": "暴擊率 › 連擊傷害 › 攻擊速度",
      "upgradeNote": "神殿騎士 +23% 連擊傷＋微風 +22% 連擊傷＋解決者+ +30% 攻速，搭永恆零負面輸出曲線極為暴力。",
      "bossTip": "純手操保持優雅／熱情無縫切換，確保喝采+滿層爆發全部打在覺醒與破防窗口內。"
    },
    {
      "tier": 6,
      "playstyle": "semi",
      "playstyleNote": "6★ 過渡日常可半自動，打王需手動拉腳步閃正面扇形招。",
      "title": "全6★過渡：喝采清爽高速連舞流",
      "styleTag": "全6★白字過渡・隊友追擊＋高機動連擊",
      "rating": "★★★★☆",
      "weaponId": "r_6_s0_weapon_161",
      "emblemId": "r_6_s0_emblem_155",
      "armorIds": [
        "r_6_s0_armor_219",
        "r_6_s0_armor_217",
        "r_6_s0_armor_258",
        "r_6_s0_armor_266",
        "r_6_s0_armor_249"
      ],
      "accessoryIds": [
        "r_6_s0_accessory_461",
        "r_6_s0_accessory_505",
        "r_6_s0_accessory_497"
      ],
      "statPriority": "暴擊率 › 連擊傷害 › 攻擊速度",
      "upgradeNote": "6★「清爽+」強化旋轉步後的普攻與攻速，跟「席捲狂風」與「平原流浪者」極度契合；「喝采+」讓隊友一起觸發追加攻擊，組隊貢獻度超高！",
      "bossTip": "進場開喝采+幫全隊掛追擊，用移動舞步觸發平原流浪者繞背輸出，保持熱情風車不斷。"
    }
  ],
  "thief": [
    {
      "tier": 8,
      "playstyle": "semi",
      "playstyleNote": "日常可半自動掛毒引爆；打王建議手動閃開紅圈再按奇襲貼背避免隱身吃招。",
      "title": "毒霧爆炸流（韓服主流）",
      "styleTag": "單體打王・減 CD 劇毒引爆",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_36",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_98",
        "r_8_s1_armor_43",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_331",
        "r_8_s1_accessory_356",
        "r_8_s1_accessory_338"
      ],
      "statPriority": "暴擊率 › 連擊傷害 › 強擊傷害",
      "upgradeNote": "武器「遺忘+」與「解決者+」攻速追擊連動極順，配合「暮色+」隱身減冷卻達成無空窗循環。",
      "bossTip": "先掛中毒再用「爆炸+」奇襲引爆；毒霧會跟著自己移動，王亂跑也照樣持續掉血！"
    },
    {
      "tier": 8,
      "playstyle": "auto",
      "playstyleNote": "讓近戰脆皮盜賊也能安心開全自動刷圖！無限普攻減 CD 搭暮色無縫毒霧，掠奪者吸血＋不死免死＋樹皮自動解異常防暴斃。",
      "title": "全自動無限毒蛇劇毒吸血流",
      "styleTag": "全自動盜賊・吸血解異常穩掛",
      "rating": "★★★★☆",
      "weaponId": "r_8_s1_weapon_19",
      "emblemId": "r_8_s1_emblem_27",
      "armorIds": [
        "r_8_s1_armor_64",
        "r_8_s1_armor_108",
        "r_8_s1_armor_48",
        "r_8_s1_armor_43",
        "r_8_s1_armor_120"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_331",
        "r_8_s1_accessory_356",
        "r_8_s1_accessory_338"
      ],
      "statPriority": "連擊傷害 › 攻擊速度 › 追加打擊",
      "upgradeNote": "武器若無神話「無限」可先用「毒蛇+」或「遺忘+」；樹皮 +20% 增傷又自動繃帶，配掠奪者讓盜賊掛自動生存力翻倍。",
      "bossTip": "日常與深淵可放心開全自動，毒霧會跟著角色移動自動持續疊毒引爆！"
    },
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "盜賊手操近身背刺直傷流：永恆消除角鬥士+／神殿騎士／鍛造之光負面，手操繞背狂刺 2 號狡猾＋3 號爆炸奇襲！",
      "title": "永恆角鬥士狡猾背刺手操流（手操畢業）",
      "styleTag": "永恆無缺陷・近身繞背直傷極限",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_41",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_74",
        "r_8_s1_armor_90",
        "r_8_s1_armor_116",
        "r_8_s1_armor_98",
        "r_8_s1_armor_93"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_360",
        "r_8_s1_accessory_356",
        "r_8_s1_accessory_338"
      ],
      "statPriority": "暴擊率 › 暴擊傷害 › 連擊傷害",
      "upgradeNote": "特化改走 2-3-4 配合狡猾+近身直傷，搭永恆解除全部缺陷後單體背刺爆發高於傳統毒爆流。",
      "bossTip": "純手操緊盯 BOSS 地板紅圈，閃招後立刻瞬移貼背打滿狡猾＋爆炸連段。"
    },
    {
      "tier": 6,
      "playstyle": "semi",
      "playstyleNote": "6★ 過渡近戰血量較薄，建議半自動閃躲地板技。",
      "title": "全6★過渡：毒霧暮色劇毒流",
      "styleTag": "全6★白字過渡・貼身掛毒減CD循環",
      "rating": "★★★★★",
      "weaponId": "r_6_s0_weapon_186",
      "emblemId": "r_6_s0_emblem_155",
      "armorIds": [
        "r_6_s0_armor_203",
        "r_6_s0_armor_228",
        "r_6_s0_armor_258",
        "r_6_s0_armor_266",
        "r_6_s0_armor_249"
      ],
      "accessoryIds": [
        "r_6_s0_accessory_494",
        "r_6_s0_accessory_487",
        "r_6_s0_accessory_493"
      ],
      "statPriority": "暴擊率 › 中毒／連擊傷害 › 冷卻縮減",
      "upgradeNote": "盜賊 6★ 必穿「冷酷勝負師（盜賊專屬）」與「潛伏者的外殼（中毒傷+30%）」；武器用「驚異+」搭「暮色+」隱身減 CD，過渡期就能打出超順手劇毒循環！",
      "bossTip": "開毒霧貼著王走位疊毒，善用暮色隱身縮短冷卻兼規避仇恨，進 S1 後優先換 8★「爆炸+」質變。"
    }
  ],
  "fighter": [
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "格鬥家極吃會心一擊對軸與大招期 5-4-4 手操派生連拳，純手操爆發力驚人。",
      "title": "遺忘無間連拳爆發流",
      "styleTag": "貼身硬派連招・極吃冷卻",
      "rating": "★★★★☆",
      "weaponId": "r_8_s1_weapon_36",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_98",
        "r_8_s1_armor_43",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_283",
        "r_8_s1_accessory_318",
        "r_8_s1_accessory_316"
      ],
      "statPriority": "冷卻縮減 › 暴擊率 › 強擊傷害",
      "upgradeNote": "武器幾乎綁定「遺忘+」（或神話「無限」）；強擊+可依流派替換熱血+。",
      "bossTip": "善用後撤步閃招，開大招期打出高密度 5-4-4 或 5-5-5-4 連拳把弱點爆發打滿。"
    },
    {
      "tier": 8,
      "playstyle": "semi",
      "playstyleNote": "格鬥家最友善的半自動貼身續航流！無限＋晨星補滿冷卻防斷招、鬥士近戰減傷＋掠奪者吸血＋不死免死，日常刷圖超順手。",
      "title": "無限熱血鬥士貼身續航流",
      "styleTag": "半自動格鬥・減傷吸血不斷招",
      "rating": "★★★★☆",
      "weaponId": "r_8_s1_weapon_19",
      "emblemId": "r_8_s1_emblem_24",
      "armorIds": [
        "r_8_s1_armor_107",
        "r_8_s1_armor_64",
        "r_8_s1_armor_66",
        "r_8_s1_armor_43",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_283",
        "r_8_s1_accessory_354",
        "r_8_s1_accessory_316"
      ],
      "statPriority": "冷卻縮減 › 強擊傷害 › 追加打擊",
      "upgradeNote": "熱血+讓空翻強擊循環更平穩，搭配神話無限（或遺忘+）與晨星不再因副詞條缺冷卻而卡空窗。",
      "bossTip": "日常半自動貼臉硬打毫無壓力，高難王只需手動後撤步閃開致命紅圈即可。"
    },
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "硬核手操重拳核爆天花板：永恆消除角鬥士+／鍛造之光／近衛兵+負面，手操精準把會心一擊灌在 5-4-4 重拳段！",
      "title": "永恆角鬥士擊破極限重拳流（手操畢業）",
      "styleTag": "永恆無缺陷・5-4-4手操極限重拳",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_41",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_74",
        "r_8_s1_armor_116",
        "r_8_s1_armor_100",
        "r_8_s1_armor_98",
        "r_8_s1_armor_93"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_318",
        "r_8_s1_accessory_325",
        "r_8_s1_accessory_316"
      ],
      "statPriority": "冷卻縮減 › 暴擊率 › 強擊傷害",
      "upgradeNote": "特化走 1-4-5 兼顧未來 S2 保值，永恆消除近衛兵+的 -7% 冷卻缺陷後白賺 +23% 攻與滿滿增傷！",
      "bossTip": "純手操熟練「2→3→5→4→4」取消派生，讓每一下擊破與弱點都精準吃到會心一擊。"
    },
    {
      "tier": 6,
      "playstyle": "semi",
      "playstyleNote": "6★ 過渡日常可半自動，但打王手操對準會心段數傷害會差一截。",
      "title": "全6★過渡：驚異熱血無間連拳流",
      "styleTag": "全6★白字過渡・極速減CD貼身連招",
      "rating": "★★★★☆",
      "weaponId": "r_6_s0_weapon_186",
      "emblemId": "r_6_s0_emblem_155",
      "armorIds": [
        "r_6_s0_armor_215",
        "r_6_s0_armor_217",
        "r_6_s0_armor_266",
        "r_6_s0_armor_238",
        "r_6_s0_armor_249"
      ],
      "accessoryIds": [
        "r_6_s0_accessory_451",
        "r_6_s0_accessory_483",
        "r_6_s0_accessory_506"
      ],
      "statPriority": "冷卻縮減 › 暴擊率 › 強擊傷害",
      "upgradeNote": "格鬥家最怕斷技能空窗，6★ 武器優先鎖定「驚異+」（普攻減全技能 CD，或先用「千錘百鍊」過渡）；防具「岩石巨人＋平原流浪者＋猛烈驟雨」把大招期爆發拉滿。",
      "bossTip": "利用前進+突進觸發平原流浪者，大招期間吃滿猛烈驟雨 +30% 傷害狂打爆裂拳與熱血空翻踢！"
    }
  ],
  "dualblades": [
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "需控 4 層疾風氣泡給強化技並避開長動畫吃紅圈，純手操才能發揮極限攻速上限。",
      "title": "千針疾馳無呼吸連斬流",
      "styleTag": "極限攻速・4層氣泡強化",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_34",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_53",
        "r_8_s1_armor_61",
        "r_8_s1_armor_98",
        "r_8_s1_armor_93",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_303",
        "r_8_s1_accessory_363",
        "r_8_s1_accessory_317"
      ],
      "statPriority": "暴擊率 › 連擊傷害 › 攻擊速度",
      "upgradeNote": "S1 以「千針+」替換舊版業傷，配合「解決者+」攻速把疾風氣息疊滿速度拉到極致。",
      "bossTip": "1～5 技疊滿 4 層疾風氣息即放強化爆發，注意長動畫連斬前先確認王沒有要出地板紅圈。"
    },
    {
      "tier": 8,
      "playstyle": "semi",
      "playstyleNote": "雙刀客日常最安逸的半自動吸血連斬流！無數軌跡＋飛舞之劍＋解決者+極致攻速狂觸發掠奪者回血，配鬥士與不死不怕長動畫吃傷。",
      "title": "無數軌跡掠奪者吸血連斬流",
      "styleTag": "半自動雙刀・極速追擊吸血續航",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_17",
      "emblemId": "r_8_s1_emblem_32",
      "armorIds": [
        "r_8_s1_armor_98",
        "r_8_s1_armor_64",
        "r_8_s1_armor_107",
        "r_8_s1_armor_43",
        "r_8_s1_armor_84"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_303",
        "r_8_s1_accessory_363",
        "r_8_s1_accessory_317"
      ],
      "statPriority": "攻擊速度 › 追加打擊 › 連擊傷害",
      "upgradeNote": "免神話武器即可成型！超高速普攻追擊讓掠奪者幾乎每秒跳回血，大幅解決雙刀開自動容易在千針硬直中暴斃的問題。",
      "bossTip": "刷圖半自動非常順滑，打王時利用韓服 11/13 技改後的千針可移動特性邊走邊斬！"
    },
    {
      "tier": 8,
      "playstyle": "manual",
      "playstyleNote": "雙刀客頂配手操輸出天花板：永恆一次解除角鬥士+／神殿騎士／鍛造之光／咒文纏結四重缺陷，手操 4 層氣泡連灌千針＋強化！",
      "title": "永恆角鬥士千針強化核爆流（手操畢業）",
      "styleTag": "永恆無缺陷・四缺陷全解放天花板",
      "rating": "★★★★★",
      "weaponId": "r_8_s1_weapon_41",
      "emblemId": "r_8_s1_emblem_31",
      "armorIds": [
        "r_8_s1_armor_74",
        "r_8_s1_armor_90",
        "r_8_s1_armor_116",
        "r_8_s1_armor_118",
        "r_8_s1_armor_98"
      ],
      "accessoryIds": [
        "r_8_s1_accessory_303",
        "r_8_s1_accessory_363",
        "r_8_s1_accessory_317"
      ],
      "statPriority": "暴擊率 › 連擊傷害 › 攻擊速度",
      "upgradeNote": "特化推薦 1-4-5（同時直通 S2 保值），四顆頂級缺陷符文配永恆疊出極端誇張的雙刀秒傷。",
      "bossTip": "純手操精控血條下方 4 層疾風氣泡全給千針+與強化+，切忌在王出紅圈前貪刀。"
    },
    {
      "tier": 6,
      "playstyle": "semi",
      "playstyleNote": "6★ 過渡期日常清怪可半自動，高難王務必留意千針／連斬收招時機。",
      "title": "全6★過渡：席捲疾馳高速連斬流",
      "styleTag": "全6★白字過渡・高速攻速＆疾風資源循環",
      "rating": "★★★★★",
      "weaponId": "r_6_s0_weapon_161",
      "emblemId": "r_6_s0_emblem_155",
      "armorIds": [
        "r_6_s0_armor_203",
        "r_6_s0_armor_217",
        "r_6_s0_armor_258",
        "r_6_s0_armor_266",
        "r_6_s0_armor_249"
      ],
      "accessoryIds": [
        "r_6_s0_accessory_513",
        "r_6_s0_accessory_533",
        "r_6_s0_accessory_541"
      ],
      "statPriority": "暴擊率 › 連擊傷害 › 攻擊速度",
      "upgradeNote": "雙刀 6★「席捲狂風」與「千錘百鍊」都很強，配「速行+」與「疾馳+」大幅加快疾風資源與冷卻循環；帶「茉麗安的恩寵」彌補長動畫連斬的近戰風險。",
      "bossTip": "滑行狂怒觸發平原流浪者與疾馳+資源，疊滿氣泡後開怒號疾風加速全技能冷卻不斷斬！"
    }
  ]
};
