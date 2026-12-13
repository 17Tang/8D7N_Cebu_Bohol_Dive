// 2026 宿霧・薄荷島 8 天 7 夜團員專用行程資料（去識別化公開安全版）

window.TRIP_DATA = {
  meta: {
    title: "2026 宿霧・薄荷島 8 天 7 夜",
    subtitle: "熱帶潛水・跳島・陸地探險・海島度假全攻略",
    dateRange: "2026/12/15（二）— 12/22（二）",
    startDate: "2026-12-15",
    travelers: 4,
    guideName: "Jhonrey Mejos（JHON GUIDE）",
    transportNote: "全程 4 人私人包車 VAN（12/15–12/22）",
    groups: {
      ow: {
        id: "ow",
        label: "OW 深潛組（2 人）",
        shortLabel: "OW 深潛組",
        count: 2,
        tourTotalPhp: 33950,
        balancePhp: 26200,
        diffNote: "12/18 巴里卡薩島含 2 支深潛（PHP 3,500／人），比浮潛組多 PHP 2,900"
      },
      snorkel: {
        id: "snorkel",
        label: "浮潛組（2 人）",
        shortLabel: "浮潛組",
        count: 2,
        tourTotalPhp: 31050,
        balancePhp: 23300,
        diffNote: "12/18 巴里卡薩島同船浮潛（PHP 600／人）"
      }
    }
  },

  flights: [
    {
      direction: "去程",
      code: "JX783",
      airline: "星宇航空 STARLUX AIRLINES",
      cabin: "經濟艙",
      date: "2026/12/15（二）",
      duration: "2 小時 55 分",
      from: { code: "TPE", city: "台北桃園", terminal: "第 2 航廈", time: "15:40" },
      to: { code: "CEB", city: "菲律賓宿霧", terminal: "第 2 航廈", time: "18:35" },
      tip: "建議 13:10 前抵達桃園機場 T2 辦理報到；抵達宿霧後導遊於 T2 接機。"
    },
    {
      direction: "回程",
      code: "JX784",
      airline: "星宇航空 STARLUX AIRLINES",
      cabin: "經濟艙",
      date: "2026/12/22（二）",
      duration: "2 小時 50 分",
      from: { code: "CEB", city: "菲律賓宿霧", terminal: "第 2 航廈", time: "19:35" },
      to: { code: "TPE", city: "台北桃園", terminal: "第 2 航廈", time: "22:25" },
      tip: "當日 15:30 由市區出發前往宿霧機場 T2，預留充裕時間辦退稅與登機。"
    }
  ],

  hotels: [
    {
      id: "appleton",
      name: "Appleton Boutique Hotel Cebu",
      region: "麥丹島（宿霧機場旁）",
      nights: 1,
      checkIn: "2026/12/15（二）",
      checkOut: "2026/12/16（三）",
      rooms: "Deluxe Twin × 2 間（4 成人｜禁菸雙床）",
      perks: ["含早餐", "免費 Wi-Fi", "飲用水", "咖啡／茶"],
      address: "Maximo V. Patalinghug Jr. Avenue, Lapu-Lapu City, Mactan Island, Cebu 6015, Philippines",
      phone: "+639566019058",
      policy: "2026/12/14 前可免費取消",
      policyType: "safe",
      costTwd: 2018,
      costNote: "刷卡 NT$ 1,988 ＋ 預估 1.5% 國外交易手續費約 NT$ 30",
      mapQuery: "Appleton Boutique Hotel Cebu Mactan"
    },
    {
      id: "henann",
      name: "Henann Premier Coast Resort",
      region: "薄荷島・邦勞島（Alona Beach）",
      nights: 4,
      checkIn: "2026/12/16（三）",
      checkOut: "2026/12/20（日）",
      rooms: "豪華房 × 2 間（4 成人｜禁菸雙床・備註相連房）",
      perks: ["含雙人早餐", "健身中心", "免費 Wi-Fi", "Alona 海灘度假村"],
      address: "Ester A. Lim Drive, Alona Beach, Brgy. Tawala, Panglao Island, Bohol 6340, Philippines",
      phone: "+639171264196",
      policy: "不可退款訂單",
      policyType: "locked",
      costTwd: 30122,
      costNote: "帳單 NT$ 29,677 ＋ 國外交易手續費 NT$ 445",
      mapQuery: "Henann Premier Coast Resort Alona Beach Bohol"
    },
    {
      id: "bayfront",
      name: "Bayfront Hotel Cebu - North Reclamation",
      region: "宿霧市區（緊鄰 SM City Cebu）",
      nights: 2,
      checkIn: "2026/12/20（日）",
      checkOut: "2026/12/22（二）",
      rooms: "Superior Room × 2 間（4 成人｜禁菸雙床）",
      perks: ["含早餐", "健身中心", "免費 Wi-Fi", "飲用水"],
      address: "Kaohsiung Street, North Reclamation Area, Cebu City, Cebu 6000, Philippines",
      phone: "+63322306777",
      policy: "不可退款訂單（12/21 凌晨 3 點出發，建議提前洽詢早餐盒）",
      policyType: "locked",
      costTwd: 5907,
      costNote: "帳單 NT$ 5,820 ＋ 國外交易手續費 NT$ 87",
      mapQuery: "Bayfront Hotel Cebu North Reclamation Kaohsiung Street"
    }
  ],

  esim: {
    region: "菲律賓",
    days: "8 天",
    quota: "不限流量（每日流量型）",
    carriers: "SMART 5G ｜ Globe 5G",
    costTwd: 277,
    note: "個人自理項目，未使用流量前可免費取消"
  },

  days: [
    {
      day: 1,
      date: "12/15",
      weekday: "週二",
      region: "台北 → 麥丹島",
      title: "抵達宿霧・換匯採買・入住麥丹島",
      theme: "arrival",
      hotelId: "appleton",
      meals: { breakfast: "—", lunch: "—", dinner: "當地餐廳（自理）" },
      paymentSuggestionPhp: 2000,
      events: [
        {
          time: "15:40 – 18:35",
          title: "搭乘星宇航空 JX783 前往宿霧",
          desc: "桃園機場第 2 航廈出發，飛行約 2 小時 55 分抵達宿霧麥丹機場第 2 航廈（CEB T2）。",
          tags: ["星宇航空", "T2 → T2"]
        },
        {
          time: "18:35",
          title: "導遊專車接機・換匯・晚餐",
          desc: "與導遊 Jhon 會合後搭私人包車前往換匯所兌換披索、採買生活用品，並享用抵達後第一頓晚餐（餐費自理）。",
          tags: ["私人包車", "換匯建議帶新版 US$100"]
        },
        {
          time: "晚間",
          title: "入住 Appleton Boutique Hotel Cebu",
          desc: "辦理入住麥丹島飯店（2 間雙床房），好好休息為明天跳島儲備體力。",
          tags: ["宿霧第 1 晚"]
        }
      ],
      notes: [
        "菲律賓換匯所對美金鈔票要求嚴格，務必準備 2013 年後新版藍色防偽線 US$100，無折痕、無塗鴉、無破損。"
      ]
    },
    {
      day: 2,
      date: "12/16",
      weekday: "週三",
      region: "宿霧 → 薄荷島",
      title: "西勞花園・市區觀光・商務艙登薄荷島・Ubeco 與按摩",
      theme: "ferry",
      hotelId: "henann",
      meals: { breakfast: "飯店早餐", lunch: "Top of Cebu（自理）", dinner: "Ubeco（導遊代訂／自理）" },
      paymentSuggestionPhp: 10000,
      events: [
        {
          time: "上午（確切時間待導遊確認）",
          title: "退房出發 → 西勞花園（Sirao Garden）",
          desc: "宿霧人氣空中花園拍照打卡，欣賞山谷花海景緻。",
          tags: ["私人包車", "小額門票 PHP 50–100 自付"]
        },
        {
          time: "中午",
          title: "Top of Cebu 景觀午餐＋宿霧市區觀光",
          desc: "於山景餐廳 Top of Cebu 用餐（自理），隨後走訪宿霧經典古蹟：聖嬰教堂（Santo Niño Church）、麥哲倫十字架（Magellan's Cross）。",
          tags: ["市區文化", "門票小額自付"]
        },
        {
          time: "15:20 – 17:30",
          title: "OceanJet 商務艙快艇（宿霧 → 塔比拉蘭）",
          desc: "搭商務艙前往薄荷島，座位寬敞舒適（船票已含於包套，碼頭稅與大件行李托運費現場自理）。",
          tags: ["商務艙船票已含", "航程約 2 小時"]
        },
        {
          time: "19:00",
          title: "Ubeco Restaurant 晚餐",
          desc: "抵達薄荷島後直奔高人氣韓式融合創意餐廳 Ubeco（已請導遊協助訂位，餐費自理）。",
          tags: ["薄荷島必吃", "建議再次確認訂位"]
        },
        {
          time: "20:30",
          title: "Massage de Bohol 按摩放鬆 → 入住 Henann",
          desc: "餐後享受薄荷島口碑按摩（自費，約 PHP 800–1,200／人），結束後專車送回 Henann Premier Coast Resort 辦理 4 晚入住。",
          tags: ["自費按摩", "Henann 第 1 晚"]
        }
      ],
      notes: [
        "12/16 當天包套已含專車交通，但西勞花園等景點小額門票（約 PHP 50–100）依約需現場自付。",
        "OceanJet 船艙冷氣偏強，建議隨身帶件薄外套；上船前需繳交碼頭稅（約 PHP 25–30）與大件行李費（約 PHP 50–100／件）。"
      ]
    },
    {
      day: 3,
      date: "12/17",
      weekday: "週四",
      region: "薄荷島・帕米拉坎島",
      title: "帕米拉坎島包船 DSD 體驗潛水（4 人全員下水）",
      theme: "diving",
      hotelId: "henann",
      meals: { breakfast: "飯店早餐", lunch: "自理", dinner: "Alona Beach 自理" },
      paymentSuggestionPhp: 20000,
      events: [
        {
          time: "上午（建議早出發，待確認時間）",
          title: "帕米拉坎島（Pamilacan Island）包船出海",
          desc: "若提早出發，沿途有機會遇見野生海豚！2 位 OW 證照團員也可藉今天作為久違下水的熱身練習。",
          tags: ["私人包船", "海豚碰運氣"]
        },
        {
          time: "上午 – 中午",
          title: "4 人全員 DSD 體驗潛水（1 對 1 教練）",
          desc: "探索海龜點（Turtle Point）、珊瑚花園（Coral Garden）與魚群保護區。包含全套潛水裝備、氣瓶、環境費、入場費、1 對 1 潛水教練，以及導遊 Jhon 親自下水 GoPro 攝影。",
          tags: ["4 人 DSD", "1 對 1 教練", "含 GoPro 攝影"]
        },
        {
          time: "下午",
          title: "返回 Alona Beach 自由度假時光",
          desc: "行程節奏輕鬆，回 Henann 泳池或 Alona 海灘放空、淺水戲水、喝杯芒果冰沙看夕陽。",
          tags: ["度假村放空", "Henann 第 2 晚"]
        }
      ],
      notes: [
        "⚠️ 潛水安全重要規定（導遊特別提醒）：若想玩浮潛或自由潛水，務必安排在「深潛之前」進行，不可在深潛結束後馬上進行自由潛水！"
      ]
    },
    {
      day: 4,
      date: "12/18",
      weekday: "週五",
      region: "薄荷島・巴里卡薩島＋納帕林",
      title: "巴里卡薩大斷層（2 潛 2 浮同船）＋納帕林礁 1 潛",
      theme: "diving",
      hotelId: "henann",
      meals: { breakfast: "飯店早餐", lunch: "巴里卡薩輕食午餐（已含）", dinner: "Alona Beach 自理" },
      paymentSuggestionPhp: 20000,
      events: [
        {
          time: "06:30 – 12:30",
          title: "巴里卡薩島（Balicasag Island）經典跳島",
          desc: "4 人同船出發：追海豚、巴里卡薩島、處女島（Virgin Island）、海龜點、魚群保護區與抓海膽體驗，含輕食午餐。\n• OW 深潛組（2 人）：深潛 2 支氣瓶（1 對 1 教練＋攝影）\n• 浮潛組（2 人）：同船浮潛（含裝備與救生衣）",
          tags: ["4 人同船", "2 潛 2 浮", "含輕食午餐"]
        },
        {
          time: "下午",
          title: "納帕林礁（Napaling Reef）1 支氣瓶潛水",
          desc: "私人專車接送至納帕林礁潛點：2 人 DSD＋2 人 Fun Dive（皆配 1 對 1 教練與免費 GoPro 攝影）。導遊提醒近期納帕林以傑克魚群（Jackfish）為主，生態依然精彩！",
          tags: ["私人專車", "1 對 1 教練", "免費 GoPro"]
        }
      ],
      notes: [
        "請 2 位有證照的團員隨身攜帶或準備好 PADI OW 電子證照畫面。",
        "本日為全趟分帳差額來源：OW 深潛組 2 人每人比浮潛組多 PHP 2,900（已精算於費用與換匯頁）。"
      ]
    },
    {
      day: 5,
      date: "12/19",
      weekday: "週六",
      region: "薄荷島・陸地一日遊",
      title: "巧克力山・ATV・眼鏡猴・高空滑索・羅博河午餐",
      theme: "land",
      hotelId: "henann",
      meals: { breakfast: "飯店早餐", lunch: "Rio Verde 漂流餐廳自助餐（已含）", dinner: "薄荷島自理" },
      paymentSuggestionPhp: 12000,
      events: [
        {
          time: "上午（待確認接送時間）",
          title: "巧克力山（Chocolate Hills）＋ATV 越野車 1 小時",
          desc: "搭乘私人包車前往薄荷島地標巧克力山，並體驗 1 小時 ATV 越野車泥地探險！",
          tags: ["ATV 1 小時", "建議穿不怕髒衣物"]
        },
        {
          time: "中午",
          title: "眼鏡猴保護區＋Rio Verde 羅博河漂流自助午餐",
          desc: "近距離探訪世界最小靈長類「眼鏡猴」（請勿開閃光燈與喧嘩），中午於 Rio Verde 漂流船餐廳一邊遊河一邊享用菲式自助午餐。",
          tags: ["含遊船午餐", "人造森林順遊"]
        },
        {
          time: "下午",
          title: "羅博生態探險高空滑索（Zipline Loboc Adventure）",
          desc: "橫跨羅博河谷的高空滑索體驗，俯瞰整片熱帶雨林與河景，結束後專車返回 Henann 度假村。",
          tags: ["暫納協議項目", "⚠️ 待導遊最終再確認"]
        }
      ],
      notes: [
        "導遊建議騎 ATV 時可穿淺色或不怕噴到泥巴的舊衣物／涼鞋。",
        "導遊已於 11/20 LINE 承諾 ₱130,000 全含門票無額外收費；Zipline 目前暫列行程中，出發前請依確認清單與導遊完成最後對口。"
      ]
    },
    {
      day: 6,
      date: "12/20",
      weekday: "週日",
      region: "薄荷島 → 宿霧市區",
      title: "11:40 商務艙返宿霧・商場逛街・入住 Bayfront",
      theme: "ferry",
      hotelId: "bayfront",
      meals: { breakfast: "飯店早餐", lunch: "宿霧商場自理", dinner: "宿霧市區自理" },
      paymentSuggestionPhp: 10000,
      events: [
        {
          time: "10:00",
          title: "Henann Premier 退房・專車接送至碼頭",
          desc: "享用完薄荷島最後一頓度假村早餐後準時退房出發。",
          tags: ["10:00 準時上車"]
        },
        {
          time: "11:40 – 13:40",
          title: "OceanJet 商務艙快艇（塔比拉蘭 → 宿霧）",
          desc: "搭商務艙返回宿霧本島，航程約 2 小時。",
          tags: ["商務艙船票已含"]
        },
        {
          time: "13:40 – 傍晚",
          title: "直奔 Shopping Mall 逛街用餐（行李放包車）",
          desc: "抵達宿霧後免拉行李，直接把大行李放私人包車上，輕鬆去商場吃午餐、吹冷氣逛街採買。",
          tags: ["行李放包車", "輕鬆逛街"]
        },
        {
          time: "晚間",
          title: "入住 Bayfront Hotel Cebu - North Reclamation",
          desc: "飯店對面就是 SM City Cebu，機能超方便！建議向櫃檯預訂隔天外帶早餐餐盒，並早點入睡準備迎接凌晨 3 點大冒險。",
          tags: ["Bayfront 第 1 晚", "建議早睡"]
        }
      ],
      notes: [
        "提醒：明天（12/21）凌晨 03:00 就要出發去歐斯陸，今晚請務必充飽手機／GoPro 電量並提早休息！"
      ]
    },
    {
      day: 7,
      date: "12/21",
      weekday: "週一",
      region: "宿霧南部（歐斯陸・墨寶・嘉華山）",
      title: "凌晨 03:00 超硬派熱血一日：鯨鯊＋沙丁魚風暴＋嘉華山瀑布",
      theme: "adventure",
      hotelId: "bayfront",
      meals: { breakfast: "飯店外帶／歐斯陸自理", lunch: "嘉華山溯溪含午餐", dinner: "宿霧市區自理" },
      paymentSuggestionPhp: 20000,
      events: [
        {
          time: "03:00",
          title: "Bayfront 飯店準時出發（私人包車全天）",
          desc: "凌晨由宿霧市區南下歐斯陸（車程約 3 小時），可在寬敞包車上補眠。",
          tags: ["03:00 出發", "帶頸枕與薄外套"]
        },
        {
          time: "06:00 – 09:00",
          title: "歐斯陸（Oslob）與鯨鯊共游浮潛",
          desc: "4 人下水近距離與溫柔巨人鯨鯊共游！含門票、浮潛裝備、救生衣與水下導遊攝影，結束後享用早餐。",
          tags: ["4 人浮潛", "不可擦防曬下水"]
        },
        {
          time: "11:00 – 12:40",
          title: "墨寶（Moalboal）百萬沙丁魚風暴浮潛",
          desc: "4 人下水感受震撼的沙丁魚風暴與珊瑚礁海龜，含環境費、門票、裝備、救生衣與水下攝影師。",
          tags: ["沙丁魚風暴", "含水下攝影"]
        },
        {
          time: "13:30 – 17:00",
          title: "嘉華山瀑布（Kawasan Falls）溯溪冒險＋午餐",
          desc: "體驗蒂芬妮藍天然瀑布溯溪、跳水與滑水道，行程含午餐與入場費。（※ 導遊同意若覺得太累，現場可彈性改為「只去瀑布跳水拍照＋多留墨寶」。）",
          tags: ["含午餐", "可彈性調整強度"]
        },
        {
          time: "20:00 – 21:00",
          title: "專車返回 Bayfront Hotel Cebu",
          desc: "視返程塞車狀況約晚上 8–9 點回到宿霧市區飯店，好好洗個熱水澡休息！",
          tags: ["Bayfront 第 2 晚"]
        }
      ],
      notes: [
        "歐斯陸鯨鯊區嚴禁塗抹任何防曬乳或乳液下水，請保持素顏／物理防曬（水母衣）。",
        "請準備 1–2 套乾淨換洗衣物、速乾毛巾、防水袋與包覆性佳的溯溪鞋／涼鞋。"
      ]
    },
    {
      day: 8,
      date: "12/22",
      weekday: "週二",
      region: "宿霧市區 → 台北桃園",
      title: "09:30 商場最後採買・15:30 前往機場・滿載而歸",
      theme: "departure",
      hotelId: null,
      meals: { breakfast: "飯店早餐", lunch: "SM Mall 自理", dinner: "星宇機上餐" },
      paymentSuggestionPhp: 5000,
      events: [
        {
          time: "09:30",
          title: "Bayfront 飯店退房・專車接送至 Mall",
          desc: "睡飽吃完飯店早餐後退房，行李上車，前往 SM Mall 吹冷氣逛街、吃午餐、補齊宿霧芒果乾、香蕉片與紀念品。",
          tags: ["09:30 上車", "最後採買"]
        },
        {
          time: "15:30",
          title: "專車前往宿霧機場第 2 航廈（CEB T2）",
          desc: "抵達機場卸下行李後，與導遊 Jhon 結清最後一筆尾款（PHP 5,000）並道別合影！",
          tags: ["機場結清尾款", "預留報到時間"]
        },
        {
          time: "19:35 – 22:25",
          title: "搭乘星宇航空 JX784 返回台灣",
          desc: "22:25 抵達桃園國際機場第 2 航廈，平安結束 8 天 7 夜宿霧薄荷島夢幻旅程！",
          tags: ["星宇航空", "平安返家"]
        }
      ],
      notes: [
        "托運行李請注意液體與果乾包裝，剩餘披索可於機場免稅店花完或留作紀念。"
      ]
    }
  ],

  budget: {
    sharedTwd: [
      { category: "住宿", name: "Appleton Boutique Hotel（12/15–16｜1 晚 2 房）", totalTwd: 2018, note: "刷卡 1,988 ＋ 預估 1.5% 手續費 30" },
      { category: "住宿", name: "Henann Premier Coast（12/16–20｜4 晚 2 房）", totalTwd: 30122, note: "帳單 29,677 ＋ 國外交易手續費 445" },
      { category: "住宿", name: "Bayfront Hotel Cebu（12/20–22｜2 晚 2 房）", totalTwd: 5907, note: "帳單 5,820 ＋ 國外交易手續費 87" },
      { category: "行程訂金", name: "當地導遊行程已付訂金（11/20）", totalTwd: 17815, note: "折抵 PHP 31,000（每人均分折抵 PHP 7,750）" }
    ],
    personalTwdRef: [
      { name: "星宇航空來回機票（個人實付參考）", amountTwd: 7627, note: "原價 NT$ 8,163，使用 3,200 哩折抵 NT$ 536（各人依實際購票為準）" },
      { name: "菲律賓 8 天不限流量 eSIM", amountTwd: 277, note: "SMART 5G / Globe 5G，個人自理不列入公費" }
    ],
    localSpendingPresets: {
      budget: {
        label: "精簡實惠",
        desc: "一般在地餐飲＋必要小費與碼頭稅，商場多刷卡",
        perPersonPhp: 9500,
        emergencyUsd: 40,
        breakdown: [
          { label: "未含餐飲（10–11 餐）", php: 5500 },
          { label: "按摩、小費、碼頭稅與 12/16 門票", php: 2500 },
          { label: "飲料零食與少量現金購物", php: 1500 }
        ]
      },
      standard: {
        label: "標準舒適（推薦）",
        desc: "含 Ubeco、Top of Cebu、按摩、精算小費與伴手禮現金",
        perPersonPhp: 15500,
        emergencyUsd: 60,
        breakdown: [
          { label: "未含餐飲（10–11 餐，含 Ubeco 等）", php: 8000 },
          { label: "精算小費（約 PHP 2,650–2,850／人）", php: 2800 },
          { label: "12/16 按摩、碼頭稅行李費與小額門票", php: 1700 },
          { label: "酒吧、飲料與 SM Mall 伴手禮", php: 3000 }
        ]
      },
      relaxed: {
        label: "寬鬆享受",
        desc: "海鮮大餐、多次按摩、酒吧小酌與伴手禮全現金",
        perPersonPhp: 21000,
        emergencyUsd: 80,
        breakdown: [
          { label: "餐廳美食與海鮮大餐（10–11 餐）", php: 11500 },
          { label: "按摩、海灘酒吧與慷慨小費", php: 5000 },
          { label: "伴手禮與自由購物現金", php: 4500 }
        ]
      }
    }
  },

  tips: {
    summary: {
      sharedTotalPhp: 5800,
      sharedPerPersonPhp: 1450,
      owTotalPhp: 2850,
      snorkelTotalPhp: 2650,
      groupTotalPhp: 11000
    },
    smallBillsGuide: [
      { denom: "PHP 50", count: "約 16–20 張（全團）", use: "飯店房務床頭小費、行李員、碼頭搬運" },
      { denom: "PHP 100", count: "約 40–45 張（全團）", use: "按摩師、浮潛船夫、ATV 領隊、歐斯陸／墨寶攝影、船員" },
      { denom: "PHP 200 / 500", count: "約 10–15 張（全團）", use: "1 對 1 潛水教練、嘉華山溯溪教練、包車司機、導遊總小費" }
    ],
    items: [
      { day: 1, date: "12/15", target: "Appleton 飯店行李員（2 房）", type: "shared", totalPhp: 100, owPhp: 25, snorkelPhp: 25, note: "PHP 50／房（有幫忙搬大行李才給）" },
      { day: 2, date: "12/16", target: "宿霧包車司機（Day 1–2）", type: "shared", totalPhp: 400, owPhp: 100, snorkelPhp: 100, note: "接機＋西勞花園＋市區＋送碼頭" },
      { day: 2, date: "12/16", target: "碼頭行李搬運＋Henann 行李員", type: "shared", totalPhp: 300, owPhp: 75, snorkelPhp: 75, note: "碼頭 porter 50／件（選用）＋飯店 50／房" },
      { day: 2, date: "12/16", target: "Massage de Bohol 按摩師", type: "personal", totalPhp: 400, owPhp: 100, snorkelPhp: 100, note: "標準 PHP 100–200／人，直接給本人" },
      { day: 3, date: "12/17", target: "帕米拉坎 1 對 1 潛水教練（4 位）", type: "personal", totalPhp: 800, owPhp: 200, snorkelPhp: 200, note: "PHP 200／人（4 人皆參加 DSD）" },
      { day: 3, date: "12/17", target: "帕米拉坎包船船夫＋Henann 房務", type: "shared", totalPhp: 500, owPhp: 125, snorkelPhp: 125, note: "船夫全團 400＋床頭小費 50／房" },
      { day: 4, date: "12/18", target: "巴里卡薩 1 對 1 教練（OW 2 人）／小船夫（浮潛 2 人）", type: "split", totalPhp: 800, owPhp: 300, snorkelPhp: 100, note: "OW 2 支氣瓶 300／人；浮潛組小船夫 100／人" },
      { day: 4, date: "12/18", target: "納帕林礁 1 對 1 潛水教練（4 位）", type: "personal", totalPhp: 800, owPhp: 200, snorkelPhp: 200, note: "PHP 200／人（2 DSD＋2 Fun Dive）" },
      { day: 4, date: "12/18", target: "巴里卡薩大船船夫＋Henann 房務", type: "shared", totalPhp: 500, owPhp: 125, snorkelPhp: 125, note: "船夫全團 400＋床頭小費 50／房" },
      { day: 5, date: "12/19", target: "ATV 領隊攝影＋羅博河樂手＋房務", type: "mixed", totalPhp: 600, owPhp: 150, snorkelPhp: 150, note: "ATV 100／人＋樂手 100／團＋房務 100／團" },
      { day: 6, date: "12/20", target: "薄荷島包車司機（Day 2–6 共 5 天）", type: "shared", totalPhp: 800, owPhp: 200, snorkelPhp: 200, note: "薄荷島全程接送，搭船前給予" },
      { day: 6, date: "12/20", target: "碼頭搬運＋Bayfront 行李員", type: "shared", totalPhp: 300, owPhp: 75, snorkelPhp: 75, note: "碼頭 porter 50／件（選用）＋飯店 50／房" },
      { day: 7, date: "12/21", target: "歐斯陸鯨鯊＋墨寶沙丁魚攝影導遊", type: "personal", totalPhp: 800, owPhp: 200, snorkelPhp: 200, note: "兩點各 PHP 100／人" },
      { day: 7, date: "12/21", target: "嘉華山瀑布溯溪教練（4 位）", type: "personal", totalPhp: 1200, owPhp: 300, snorkelPhp: 300, note: "全程護送拍照最辛苦，標準 PHP 300–500／人" },
      { day: 7, date: "12/21", target: "南宿霧 18 小時長途司機＋房務", type: "shared", totalPhp: 700, owPhp: 175, snorkelPhp: 175, note: "凌晨 3 點開到晚間 9 點（司機 600＋房務 100）" },
      { day: 8, date: "12/22", target: "宿霧送機司機（Day 6 & 8）", type: "shared", totalPhp: 400, owPhp: 100, snorkelPhp: 100, note: "接船＋逛 Mall＋送機" },
      { day: 8, date: "12/22", target: "主導遊 Jhonrey Mejos（8 天總小費）", type: "shared", totalPhp: 1600, owPhp: 400, snorkelPhp: 400, note: "8 天統籌＋多日親自下水免費 GoPro 攝影（服務超讚可給至 2,000）" }
    ]
  },

  checklists: {
    guideConfirm: [
      {
        id: "gc-1",
        title: "確認 Day 2–5 各天確切上車／出發時間",
        detail: "11/27 已提供三間更新後飯店，請導遊回覆 12/16、12/17、12/18、12/19 確切接送時間，方便安排飯店早餐。"
      },
      {
        id: "gc-2",
        title: "確認 12/16 19:00 Ubeco 4 人訂位與 20:30 按摩",
        detail: "確認導遊是否已代訂 12/16 晚上 7 點 Ubeco 餐廳座位，以及 8 點半 Massage de Bohol 是否需事先預約。"
      },
      {
        id: "gc-3",
        title: "最終對口 12/19 Zipline Loboc Adventure",
        detail: "依 11/20 20:49 LINE 對話截圖確認高空滑索仍包含在 ₱130,000 全包價內，且無額外 Local Guide 800 費用。"
      },
      {
        id: "gc-4",
        title: "決定 12/21 嘉華山瀑布強度＋預訂外帶早餐",
        detail: "確認走完整溯溪（約 20:00–21:00 回飯店）或改為瀑布跳水拍照＋多留墨寶；12/20 入住 Bayfront 時向櫃檯洽詢隔天早餐盒。"
      }
    ],
    packing: [
      {
        group: "證件、金錢與通訊",
        items: [
          { id: "pk-1", label: "護照（效期需 6 個月以上）＋菲律賓電子簽證 / eTravel QR Code" },
          { id: "pk-2", label: "新版藍色防偽線 US$100 大鈔（無折痕破損：OW 組約 USD 780／浮潛組約 USD 730）" },
          { id: "pk-3", label: "信用卡（商場／飯店備用）＋少量台幣" },
          { id: "pk-4", label: "PADI OW 潛水證照電子檔或實體卡（2 位深潛組團員）" },
          { id: "pk-5", label: "菲律賓 8 天 eSIM 安裝與開通說明（出發前先截圖備份）" }
        ]
      },
      {
        group: "潛水、跳島與溯溪必備",
        items: [
          { id: "pk-6", label: "泳衣／比基尼 2–3 套＋長袖水母衣（防曬兼防海蜇，歐斯陸鯨鯊必備）" },
          { id: "pk-7", label: "快乾大毛巾或斗篷浴巾（出海與溯溪後防風保暖）" },
          { id: "pk-8", label: "防水袋（10L–20L）＋手機防水殼（附掛繩）" },
          { id: "pk-9", label: "溯溪鞋或包覆性佳的涼鞋（12/21 嘉華山瀑布與出海防礁石）" },
          { id: "pk-10", label: "個人習慣之度數面鏡／咬嘴（如有需要）" }
        ]
      },
      {
        group: "衣物、防曬與藥品",
        items: [
          { id: "pk-11", label: "12/19 騎 ATV 專用不怕髒的輕便衣物" },
          { id: "pk-12", label: "薄外套（搭 OceanJet 商務艙與凌晨 3 點包車冷氣用）＋頸枕" },
          { id: "pk-13", label: "海洋友善防曬乳（歐斯陸鯨鯊區不可擦）、墨鏡、帽子、蘆薈凝膠" },
          { id: "pk-14", label: "暈船藥（搭船與帕米拉坎／巴里卡薩出海必備）、腸胃藥、個人常備藥、防蚊液" },
          { id: "pk-15", label: "行動電源、充電線（菲律賓電壓 220V，雙扁插頭與台灣相容但建議確認充電器支援 100–240V）" }
        ]
      }
    ]
  }
};
