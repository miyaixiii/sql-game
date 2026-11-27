// 《SQL 冒險日常：數據打工人的生活模擬》全 24 道階梯題目 + 無限動態高階出題引擎
// 難度曲線：入門 (⭐) ➔ 進階 (⭐⭐) ➔ 中高階 (⭐⭐⭐) ➔ 專家 (⭐⭐⭐⭐)

window.GAME_LEVELS = [
    // ==========================================
    // 第一章：晨間生活基石（難度：⭐ 入門基礎）
    // 著重：SELECT 欄位選取、WHERE 數值與字串比對、ORDER BY 排序、LIMIT
    // 骨架特點：提供關鍵字結構引導，絕不洩漏實際條件與答案！
    // ==========================================
    {
        id: 'cafe_01',
        chapter: 1,
        difficulty: 1,
        time: '07:15',
        dayPhase: '清晨早晨',
        icon: '☕',
        sceneIcon: '☕',
        sceneName: '巷口轉角 · 職人咖啡店',
        environmentDesc: '早晨陽光斜照，磨豆機傳來沙沙聲，空氣中飄散著耶加雪菲香氣',
        stageBorderColor: '#d97706',
        isEmergency: false,
        npcName: '阿哲店長',
        npcTitle: '精品咖啡烘豆師',
        npcMoods: {
            idle: { avatar: '☕🧑‍🍳', status: '沖煮義式濃縮中...', dialog: '早安！今天出門趕時間吧？挑杯不超過 150 元的咖啡提神，幫你開啟活力滿滿的一天！' },
            success: { avatar: '✨😃', status: '燦笑遞上熱咖啡', dialog: '品味真好！這杯手沖溫度剛好，喝完精力回充！' },
            fail: { avatar: '🧐🤔', status: '摸摸後腦勺困惑', dialog: '咦？選出的咖啡好像超出了預算，或者不是咖啡類別喔？' }
        },
        sceneTags: [{ icon: '🪵', label: '原木吧檯' }, { icon: '🐱', label: '店貓花花' }],
        realWorldMemo: {
            icon: '📝',
            title: '晨間咖啡隨手便簽',
            sourceTag: '皮夾即時記帳',
            narrativeContext: '「今天出門皮夾只帶了有限零錢，等等上班前需要一杯能提神但又不能太貴的咖啡，而且不能花超過 150 元...」',
            demands: [
                '從咖啡菜單表 (cafe_menu) 查詢',
                '篩選條件：category 等於 "咖啡"，且 price 小於或等於 150',
                '呈現欄位：name, price, calories',
                '依照「價格由低到高 (升冪 ASC)」排列'
            ]
        },
        tableNameDisplay: 'cafe_menu (咖啡店菜單)',
        columnsDetailed: [
            { name: 'item_id', type: 'INTEGER', desc: '商品識別序號', example: '1, 2, 3' },
            { name: 'name', type: 'TEXT', desc: '餐點或飲品名稱', example: '美式黑咖啡, 燕麥奶拿鐵' },
            { name: 'category', type: 'TEXT', desc: '商品所屬分類', example: '咖啡, 輕食, 甜點' },
            { name: 'price', type: 'INTEGER', desc: '單價金額 (元)', example: '85, 145, 180' },
            { name: 'calories', type: 'INTEGER', desc: '卡路里熱量 (kcal)', example: '15, 180, 380' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS cafe_menu;
            CREATE TABLE cafe_menu (item_id INTEGER PRIMARY KEY, name TEXT, category TEXT, price INTEGER, calories INTEGER);
            INSERT INTO cafe_menu VALUES 
            (1, '美式黑咖啡', '咖啡', 85, 15),
            (2, '燕麥奶拿鐵', '咖啡', 145, 180),
            (3, '莊園手沖藝伎', '咖啡', 180, 10),
            (4, '焦糖瑪奇朵', '咖啡', 160, 240),
            (5, '經典牛肉起司可頌', '輕食', 130, 380),
            (6, '藍莓貝果佐乳酪', '輕食', 95, 290);
        `,
        initialSql: "-- 【入門題】請填入篩選條件 (WHERE) 與排序 (ORDER BY)：\nSELECT name, price, calories \nFROM cafe_menu \nWHERE \nORDER BY ;",
        solution: "SELECT name, price, calories FROM cafe_menu WHERE category = '咖啡' AND price <= 150 ORDER BY price ASC;",
        hintKey: "WHERE 條件使用 category = '咖啡' AND price <= 150，排序用 ORDER BY price ASC。",
        successNarrative: '買到了划算又提神的美式黑咖啡，精力值回充 15%！'
    },
    {
        id: 'convenience_02',
        chapter: 1,
        difficulty: 1,
        time: '07:45',
        dayPhase: '便利超商',
        icon: '🏪',
        sceneIcon: '🏪',
        sceneName: '街道旁 · 24H 綠白超商',
        environmentDesc: '叮咚開門聲響起，冷藏便當櫃貼滿了晨間 7 折促銷貼紙',
        stageBorderColor: '#10b981',
        isEmergency: false,
        npcName: '店員阿凱',
        npcTitle: '早班資深店員',
        npcMoods: {
            idle: { avatar: '🏪👦', status: '條碼刷卡機待命中', dialog: '早安！冷藏架上今早有貼 7 折即期貼紙的輕食便當喔，熱量又低，超受上班族歡迎！' },
            success: { avatar: '🥪🎉', status: '俐落微波加熱中', dialog: '叮！熱騰騰的健康便當好了，省荷包又健康！' },
            fail: { avatar: '🤔💭', status: '看著收銀機抓抓頭', dialog: '這款好像沒有 7 折優惠，或是熱量超過 500 卡了喔？' }
        },
        sceneTags: [{ icon: '🏷️', label: '晨間7折標籤' }, { icon: '🥪', label: '低卡輕食' }],
        realWorldMemo: {
            icon: '🍱',
            title: '超商晨間折價尋寶便簽',
            sourceTag: '小資省錢筆記',
            narrativeContext: '「正在進行飲食控制，想在超商挑選有 7 折折扣 (discount = 0.7) 且熱量低於 500 卡的輕食便當當早餐！」',
            demands: [
                '從超商便當表 (convenience_meals) 進行查詢',
                '篩選條件：discount 等於 0.7 且 calories < 500',
                '呈現欄位：meal_name, original_price, calories, discount',
                '依照「卡路里由低到高 (ASC)」排序'
            ]
        },
        tableNameDisplay: 'convenience_meals (超商餐點即時表)',
        columnsDetailed: [
            { name: 'meal_id', type: 'INTEGER', desc: '餐盒序號', example: '1, 2' },
            { name: 'meal_name', type: 'TEXT', desc: '便當品名', example: '舒肥雞胸彩蔬餐, 炙燒牛丼便當' },
            { name: 'original_price', type: 'INTEGER', desc: '原價 (元)', example: '89, 119' },
            { name: 'calories', type: 'INTEGER', desc: '卡路里', example: '350, 680' },
            { name: 'discount', type: 'REAL', desc: '折數折扣 (0.7代表7折, 1.0無折)', example: '0.7, 1.0' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS convenience_meals;
            CREATE TABLE convenience_meals (meal_id INTEGER PRIMARY KEY, meal_name TEXT, original_price INTEGER, calories INTEGER, discount REAL);
            INSERT INTO convenience_meals VALUES 
            (1, '舒肥雞胸彩蔬餐', 89, 360, 0.7),
            (2, '炙燒牛丼超值便當', 119, 720, 0.7),
            (3, '和風蕎麥涼麵', 59, 280, 0.7),
            (4, '黃金炸豬排咖哩', 109, 850, 1.0),
            (5, '雙拼起司鮮蔬貝果', 65, 420, 0.7);
        `,
        initialSql: "-- 【入門題】請篩選 discount = 0.7 且 calories < 500 的折價便當：\nSELECT meal_name, original_price, calories, discount \nFROM convenience_meals \nWHERE \nORDER BY ;",
        solution: "SELECT meal_name, original_price, calories, discount FROM convenience_meals WHERE discount = 0.7 AND calories < 500 ORDER BY calories ASC;",
        hintKey: "WHERE 條件寫 discount = 0.7 AND calories < 500，以 ORDER BY calories ASC 排序。",
        successNarrative: '順利買到 7 折且僅 280 卡的和風蕎麥涼麵，元氣充沛！'
    },
    {
        id: 'mrt_03',
        chapter: 1,
        difficulty: 1,
        time: '08:15',
        dayPhase: '通勤地鐵',
        icon: '🚇',
        sceneIcon: '🚇',
        sceneName: '捷運市政府站 · B1 閘門口',
        environmentDesc: '人潮洶湧的上班尖峰，閘門嗶嗶作響，站務人員神情嚴肅',
        stageBorderColor: '#0284c7',
        isEmergency: false,
        npcName: '站務林大哥',
        npcTitle: '資深站務巡查員',
        npcMoods: {
            idle: { avatar: '👮‍♂️📋', status: '持檢測儀監看閘門', dialog: '早峰尖峰有幾張卡片刷進站後漏刷出站，閘門閃起黃燈，幫我把 status 為 pending 的卡片調出來吧！' },
            success: { avatar: '👍😄', status: '滿意豎起大拇指', dialog: '太神速了！立刻找出這幾張卡片，閘門通報順利排除！' },
            fail: { avatar: '🤨🧐', status: '歪頭看著報表', dialog: '調出來的卡號似乎有點出入？確認一下 status 條件是否完全等於 pending！' }
        },
        sceneTags: [{ icon: '💳', label: '悠遊卡閘門' }, { icon: '🚶‍♂️', label: '尖峰人流' }],
        realWorldMemo: {
            icon: '📟',
            title: '站務值班異常通報台',
            sourceTag: '捷運內部公文',
            narrativeContext: '「早峰尖峰有多位乘客刷卡進站後未正常刷出（status 欄位非 completed），需要將這些 status 等於 pending 的卡片調出。」',
            demands: [
                '從捷運出入站表 (mrt_logs) 中查詢',
                '篩選出目前 status = "pending" 的異常紀錄',
                '呈現欄位：card_id, station, tap_in_time, status',
                '依進站時間先後 (tap_in_time ASC) 排序'
            ]
        },
        tableNameDisplay: 'mrt_logs (捷運刷卡流水日誌)',
        columnsDetailed: [
            { name: 'log_id', type: 'INTEGER', desc: '紀錄流水號', example: '1001, 1002' },
            { name: 'card_id', type: 'TEXT', desc: '票證識別碼', example: 'CARD_101, CARD_999' },
            { name: 'station', type: 'TEXT', desc: '車站名', example: '市政府站, 台北車站' },
            { name: 'tap_in_time', type: 'TEXT', desc: '刷卡進站時間', example: '08:12:15, 08:14:40' },
            { name: 'status', type: 'TEXT', desc: '出站狀態', example: 'completed, pending' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS mrt_logs;
            CREATE TABLE mrt_logs (log_id INTEGER PRIMARY KEY, card_id TEXT, station TEXT, tap_in_time TEXT, status TEXT);
            INSERT INTO mrt_logs VALUES 
            (1001, 'CARD_101', '市政府站', '08:10:05', 'completed'),
            (1002, 'CARD_999', '市政府站', '08:12:15', 'pending'),
            (1003, 'CARD_204', '台北車站', '08:13:40', 'completed'),
            (1004, 'CARD_888', '市政府站', '08:14:10', 'pending'),
            (1005, 'CARD_555', '忠孝復興站', '08:15:20', 'completed');
        `,
        initialSql: "-- 【入門題】找出 status = 'pending' 的未刷出卡號：\nSELECT card_id, station, tap_in_time, status \nFROM mrt_logs \nWHERE \nORDER BY ;",
        solution: "SELECT card_id, station, tap_in_time, status FROM mrt_logs WHERE status = 'pending' ORDER BY tap_in_time ASC;",
        hintKey: "在 WHERE 中加上 status = 'pending'，並以 ORDER BY tap_in_time ASC 排序。",
        successNarrative: '迅速排查出 CARD_999 與 CARD_888，閘門黃燈恢復正常綠燈！'
    },
    {
        id: 'youbike_04',
        chapter: 1,
        difficulty: 1,
        time: '08:45',
        dayPhase: '最後一哩路',
        icon: '🚲',
        sceneIcon: '🚲',
        sceneName: '捷運出口 · 共享單車站',
        environmentDesc: '微風徐徐，上班族快步走出捷運站，尋找可租借的微笑單車',
        stageBorderColor: '#eab308',
        isEmergency: false,
        npcName: '調度員小莫',
        npcTitle: '單車站點調度工程師',
        npcMoods: {
            idle: { avatar: '🚲🔧', status: '檢查車柱感應器', dialog: '趕著打卡嗎？幫你看一下附近 300 公尺內還有車可借的單車站點，騎過去只要 3 分鐘！' },
            success: { avatar: '🚴‍♂️💨', status: '解鎖車柱綠燈亮起', dialog: '嗶！車輛已解鎖，路口騎車注意安全喔！' },
            fail: { avatar: '😅🚲', status: '拍了拍空空的車架', dialog: '這站目前沒有車輛可借，或者距離太遠囉！再確認條件吧！' }
        },
        sceneTags: [{ icon: '📍', label: '距離300m內' }, { icon: '⚡', label: '有車可借' }],
        realWorldMemo: {
            icon: '🗺️',
            title: '租車雷達快找便簽',
            sourceTag: '通勤即時定位',
            narrativeContext: '「離上班打卡只剩 10 分鐘，必須找到剩餘可借車輛大於 0 (bikes_available > 0) 且距離在 300 公尺以內 (distance_m <= 300) 的站點！」',
            demands: [
                '從單車站點表 (youbike_stations) 查詢',
                '條件：bikes_available > 0 且 distance_m <= 300',
                '呈現欄位：station_name, bikes_available, distance_m',
                '依照「距離由近到遠 (distance_m ASC)」排序'
            ]
        },
        tableNameDisplay: 'youbike_stations (周邊單車站點表)',
        columnsDetailed: [
            { name: 'station_id', type: 'INTEGER', desc: '站點代號', example: '1, 2' },
            { name: 'station_name', type: 'TEXT', desc: '站點名稱', example: '捷運出口1號站, 興雅國中站' },
            { name: 'bikes_available', type: 'INTEGER', desc: '目前剩餘可借車輛', example: '5, 0, 12' },
            { name: 'distance_m', type: 'INTEGER', desc: '離當前位置距離 (公尺)', example: '120, 280, 500' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS youbike_stations;
            CREATE TABLE youbike_stations (station_id INTEGER PRIMARY KEY, station_name TEXT, bikes_available INTEGER, distance_m INTEGER);
            INSERT INTO youbike_stations VALUES 
            (1, '捷運出口1號站', 0, 80),
            (2, '松高路人行道站', 6, 150),
            (3, '興雅國中門口站', 12, 280),
            (4, '市民廣場大站', 20, 450),
            (5, '永吉路巷口站', 0, 200);
        `,
        initialSql: "-- 【入門題】找出 bikes_available > 0 且 distance_m <= 300 的站點：\nSELECT station_name, bikes_available, distance_m \nFROM youbike_stations \nWHERE \nORDER BY ;",
        solution: "SELECT station_name, bikes_available, distance_m FROM youbike_stations WHERE bikes_available > 0 AND distance_m <= 300 ORDER BY distance_m ASC;",
        hintKey: "WHERE 條件設定 bikes_available > 0 AND distance_m <= 300，以 ORDER BY distance_m ASC 排序。",
        successNarrative: '在松高路站順利借到車，踩上踏板直奔辦公大樓！'
    },
    {
        id: 'punch_05',
        chapter: 1,
        difficulty: 1,
        time: '09:00',
        dayPhase: '公司大廳',
        icon: '⏰',
        sceneIcon: '⏰',
        sceneName: '總部 1F 大廳 · 臉部辨識考勤機',
        environmentDesc: '時鐘剛跳過 9 點整，人資主管正在統計今早準時抵達的同仁名單',
        stageBorderColor: '#6366f1',
        isEmergency: false,
        npcName: '人資 Tracy',
        npcTitle: 'HR 考勤管理師',
        npcMoods: {
            idle: { avatar: '👩‍💼📱', status: '核對考勤打卡紀錄', dialog: '早安！今天 09:00 前刷卡進門的同仁都可以登記一杯迎賓現磨咖啡，幫我把這份準時清單調出來吧！' },
            success: { avatar: '☕🎉', status: '發送咖啡兌換券', dialog: '精準無誤！咖啡券發送完畢，大家今天幹勁十足！' },
            fail: { avatar: '🧐📋', status: '對著打卡時間深思', dialog: '這幾筆紀錄好像是 09:00 以後才打卡的喔？檢查一下時間比對符號吧！' }
        },
        sceneTags: [{ icon: '⏱️', label: '9點前準時' }, { icon: '☕', label: '迎賓咖啡' }],
        realWorldMemo: {
            icon: '📋',
            title: '全勤迎賓咖啡發放清單',
            sourceTag: '人資考勤通知',
            narrativeContext: '「公司實施 9 點準時到公獎勵。請從今天早上的打卡紀錄中，找出在 09:00:00 之前 (含 9 點整，check_in_time <= \'09:00:00\') 完成打卡的員工！」',
            demands: [
                '從考勤紀錄表 (attendance_logs) 查詢',
                '篩選條件：check_in_time <= "09:00:00"',
                '呈現欄位：emp_id, emp_name, department, check_in_time',
                '依打卡時間 (check_in_time ASC) 排序'
            ]
        },
        tableNameDisplay: 'attendance_logs (當日打卡簽到表)',
        columnsDetailed: [
            { name: 'log_id', type: 'INTEGER', desc: '紀錄序號', example: '1, 2' },
            { name: 'emp_id', type: 'TEXT', desc: '員工工號', example: 'E001, E005' },
            { name: 'emp_name', type: 'TEXT', desc: '姓名', example: '小安, 小晴' },
            { name: 'department', type: 'TEXT', desc: '所屬部門', example: '數據部, 行銷部' },
            { name: 'check_in_time', type: 'TEXT', desc: '打卡時間戳記', example: '08:52:10, 09:04:15' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS attendance_logs;
            CREATE TABLE attendance_logs (log_id INTEGER PRIMARY KEY, emp_id TEXT, emp_name TEXT, department TEXT, check_in_time TEXT);
            INSERT INTO attendance_logs VALUES 
            (1, 'E001', '小安', '數據分析部', '08:54:12'),
            (2, 'E002', '阿豪', '營運部', '09:05:30'),
            (3, 'E003', '小晴', '行銷部', '08:48:20'),
            (4, 'E004', '張副總', '高層辦公室', '08:30:00'),
            (5, 'E005', '阿凱', '技術研發部', '09:02:15');
        `,
        initialSql: "-- 【入門題】找出 check_in_time <= '09:00:00' 的同仁：\nSELECT emp_id, emp_name, department, check_in_time \nFROM attendance_logs \nWHERE \nORDER BY ;",
        solution: "SELECT emp_id, emp_name, department, check_in_time FROM attendance_logs WHERE check_in_time <= '09:00:00' ORDER BY check_in_time ASC;",
        hintKey: "時間字串可直接比對：WHERE check_in_time <= '09:00:00'，並 ORDER BY check_in_time ASC。",
        successNarrative: '成功產出準時抵達同仁清單，小安也順利領到一杯迎賓拿鐵！'
    },
    {
        id: 'email_06',
        chapter: 1,
        difficulty: 1,
        time: '09:30',
        dayPhase: '收件匣清理',
        icon: '📧',
        sceneIcon: '📧',
        sceneName: '個人工位 · 電子郵件收件匣',
        environmentDesc: '開機坐定，收件匣躺著滿滿郵件，主管囑咐先處理最重要的 2 封',
        stageBorderColor: '#8b5cf6',
        isEmergency: false,
        npcName: '小安的內心',
        npcTitle: '專注模式助理',
        npcMoods: {
            idle: { avatar: '💻🧘', status: '開啟防干擾工作模式', dialog: '收件匣有 30 封信！深呼吸，先找出標記為重要且尚未閱讀的前 2 封急件處理！' },
            success: { avatar: '✉️✨', status: '標記信件已回覆', dialog: '搞定最重要的兩封主管信件，今天工作節奏超順暢！' },
            fail: { avatar: '😵‍💫📬', status: '被海量雜信淹沒', dialog: '這幾封好像不是重要信件，或是超過 2 封囉？加上 LIMIT 限制吧！' }
        },
        sceneTags: [{ icon: '⭐', label: '重要信件' }, { icon: '🔒', label: '限制前2封' }],
        realWorldMemo: {
            icon: '📩',
            title: '收件匣極速批次處理解題便簽',
            sourceTag: '晨間效率準則',
            narrativeContext: '「先過濾出重要標記 (is_important = 1) 且尚未閱讀 (is_read = 0) 的郵件，並依照收到時間由新到舊排序，只取前 2 封 (LIMIT 2)！」',
            demands: [
                '從郵件表 (inbox_emails) 進行查詢',
                '篩選條件：is_important = 1 AND is_read = 0',
                '呈現欄位：email_id, sender, subject, received_time',
                '排序與筆數：依 received_time DESC 排序，只取前 2 筆 (LIMIT 2)'
            ]
        },
        tableNameDisplay: 'inbox_emails (員工收件匣表)',
        columnsDetailed: [
            { name: 'email_id', type: 'INTEGER', desc: '信件代號', example: '101, 102' },
            { name: 'sender', type: 'TEXT', desc: '寄件人', example: '經理 Mark, 系統廣播' },
            { name: 'subject', type: 'TEXT', desc: '郵件主旨', example: '緊急：下午開會準備, 咖啡豆團購' },
            { name: 'is_important', type: 'INTEGER', desc: '重要標籤 (1=重要, 0=一般)', example: '1, 0' },
            { name: 'is_read', type: 'INTEGER', desc: '是否已讀 (1=已讀, 0=未讀)', example: '1, 0' },
            { name: 'received_time', type: 'TEXT', desc: '收件時間', example: '09:15, 08:30' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS inbox_emails;
            CREATE TABLE inbox_emails (email_id INTEGER PRIMARY KEY, sender TEXT, subject TEXT, is_important INTEGER, is_read INTEGER, received_time TEXT);
            INSERT INTO inbox_emails VALUES 
            (101, '經理 Mark', '緊急：下午 Q3 營收會議提綱', 1, 0, '09:20'),
            (102, '福委會', '本週五下午茶投票開始囉', 0, 0, '09:10'),
            (103, '資安長 Leo', '全體同仁密碼重設提醒通知', 1, 0, '09:15'),
            (104, '行銷 Kelly', '報表初稿已送審核', 1, 1, '08:40'),
            (105, 'HR Tracy', '新人破冰午餐名單', 1, 0, '08:10');
        `,
        initialSql: "-- 【入門題】篩選 is_important = 1 AND is_read = 0，並取前 2 筆最新郵件：\nSELECT email_id, sender, subject, received_time \nFROM inbox_emails \nWHERE \nORDER BY \nLIMIT ;",
        solution: "SELECT email_id, sender, subject, received_time FROM inbox_emails WHERE is_important = 1 AND is_read = 0 ORDER BY received_time DESC LIMIT 2;",
        hintKey: "利用 WHERE is_important = 1 AND is_read = 0，搭配 ORDER BY received_time DESC LIMIT 2。",
        successNarrative: '迅速掌握了經理 Mark 與資安長 Leo 的兩封關鍵信件，工作先馳得點！'
    },

    // ==========================================
    // 第二章：日間職場與商業運作（難度：⭐⭐ 實戰進階）
    // 著重：IN, LIKE, BETWEEN, COUNT, DISTINCT
    // 骨架特點：僅給予基本 SELECT 欄位，條件完全自行編寫
    // ==========================================
    {
        id: 'hr_dept_07',
        chapter: 2,
        difficulty: 2,
        time: '10:15',
        dayPhase: '跨部門協作',
        icon: '🗂️',
        sceneIcon: '🗂️',
        sceneName: '人資檔案室 · 企業名冊系統',
        environmentDesc: '各部門即將開展跨領域 AI 專案，需要盤點指定核心部門的員工',
        stageBorderColor: '#0ea5e9',
        isEmergency: false,
        npcName: '人資長 Kevin',
        npcTitle: '企業人資副總裁',
        npcMoods: {
            idle: { avatar: '👨‍💼📑', status: '整理組織架構圖', dialog: '我們要抽調「數據分析部」和「技術研發部」的同仁組成專案小組，幫我用 IN 語法調出名冊！' },
            success: { avatar: '🤝💡', status: '成立專案名冊', dialog: '完美！名單整理好了，跨部門專案今天正式啟動！' },
            fail: { avatar: '🧐❌', status: '推了推老花眼鏡', dialog: '名單裡似乎漏掉了某些部門，或者多抓了行銷部同仁喔？' }
        },
        sceneTags: [{ icon: '👥', label: 'IN 多值包含' }, { icon: '💼', label: '雙部門聯組' }],
        realWorldMemo: {
            icon: '📋',
            title: '跨部門專案小組調派令',
            sourceTag: '高層行政通知',
            narrativeContext: '「為支援新產品研發，請自員工資料表中，找出部門 (department) 屬於「數據分析部」或「技術研發部」的在職員工名冊！」',
            demands: [
                '從員工資料表 (company_employees) 進行查詢',
                '篩選條件：department IN ("數據分析部", "技術研發部")',
                '呈現欄位：emp_id, name, department, title',
                '依照「員工編號 (emp_id ASC)」排列'
            ]
        },
        tableNameDisplay: 'company_employees (公司全員名冊)',
        columnsDetailed: [
            { name: 'emp_id', type: 'INTEGER', desc: '工號序號', example: '1001, 1002' },
            { name: 'name', type: 'TEXT', desc: '員工姓名', example: '小安, 阿凱' },
            { name: 'department', type: 'TEXT', desc: '所屬部門', example: '數據分析部, 技術研發部, 財務部' },
            { name: 'title', type: 'TEXT', desc: '職稱', example: '資深工程師, 架構師' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS company_employees;
            CREATE TABLE company_employees (emp_id INTEGER PRIMARY KEY, name TEXT, department TEXT, title TEXT);
            INSERT INTO company_employees VALUES 
            (1001, '小安', '數據分析部', '資深分析師'),
            (1002, '阿凱', '技術研發部', '後端架構師'),
            (1003, '美玲', '財務部', '會計專員'),
            (1004, '大為', '技術研發部', '演算法工程師'),
            (1005, '小晴', '行銷部', '活動企劃'),
            (1006, '宗翰', '數據分析部', 'BI工程師');
        `,
        initialSql: "-- 【進階題】請使用 IN 運算子篩選部門在 ('數據分析部', '技術研發部')：\nSELECT emp_id, name, department, title \nFROM company_employees \nWHERE \nORDER BY ;",
        solution: "SELECT emp_id, name, department, title FROM company_employees WHERE department IN ('數據分析部', '技術研發部') ORDER BY emp_id ASC;",
        hintKey: "WHERE 條件撰寫 department IN ('數據分析部', '技術研發部')，並 ORDER BY emp_id ASC。",
        successNarrative: '順利調出 4 位核心技術骨幹名單，跨部門小組正式成軍！'
    },
    {
        id: 'search_doc_08',
        chapter: 2,
        difficulty: 2,
        time: '11:00',
        dayPhase: '內網檢索',
        icon: '🔍',
        sceneIcon: '🔍',
        sceneName: '企業知識庫 · 雲端技術文檔',
        environmentDesc: '主管要求調出所有與「資安」防護有關的內部 SOP 文件',
        stageBorderColor: '#6366f1',
        isEmergency: false,
        npcName: '資安長 Leo',
        npcTitle: '資訊安全長 CISO',
        npcMoods: {
            idle: { avatar: '🛡️👨‍💻', status: '檢查防火牆日誌', dialog: '我們要進行年度稽核，幫我用模糊比對，把標題中含有「資安」關鍵字的文件全部撈出來！' },
            success: { avatar: '🔒✅', status: '審核文檔通過', dialog: '幹得漂亮！這 3 份規範手冊正是稽核委員要看的文件！' },
            fail: { avatar: '🧐📂', status: '看著空白資料夾搖頭', dialog: '好像多查了其他文件，或是沒用 LIKE 模糊比對萬用字元 % 喔？' }
        },
        sceneTags: [{ icon: '🔎', label: 'LIKE模糊比對' }, { icon: '🛡️', label: '資安規範' }],
        realWorldMemo: {
            icon: '📄',
            title: '資安稽核文檔調閱便簽',
            sourceTag: '資安稽核要求',
            narrativeContext: '「稽核委員即將抵達，請在知識庫文檔表 (kb_documents) 中，利用 LIKE 運算子找出標題 (title) 含有「資安」兩個字的文件！」',
            demands: [
                '從知識庫文件表 (kb_documents) 查詢',
                '條件：title 包含 "資安" (LIKE "%資安%")',
                '呈現欄位：doc_id, title, author, update_date',
                '依更新日期由新到舊 (update_date DESC) 排序'
            ]
        },
        tableNameDisplay: 'kb_documents (內部知識庫文檔)',
        columnsDetailed: [
            { name: 'doc_id', type: 'INTEGER', desc: '文檔編號', example: '1, 2' },
            { name: 'title', type: 'TEXT', desc: '文件標題', example: '企業資安應變SOP, 團購下午茶指南' },
            { name: 'author', type: 'TEXT', desc: '撰寫人', example: 'Leo, Tracy' },
            { name: 'update_date', type: 'TEXT', desc: '最後更新日期', example: '2026-10-15' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS kb_documents;
            CREATE TABLE kb_documents (doc_id INTEGER PRIMARY KEY, title TEXT, author TEXT, update_date TEXT);
            INSERT INTO kb_documents VALUES 
            (1, '2026 企業雲端資安防護規範', 'Leo', '2026-10-15'),
            (2, '新進員工筆電設定須知', '阿凱', '2026-09-01'),
            (3, '突發網路資安事件緊急處置SOP', 'Leo', '2026-11-05'),
            (4, '員工福委會年度福利規章', 'Tracy', '2026-08-20'),
            (5, '伺服器機房資安巡檢作業表', '阿凱', '2026-10-30');
        `,
        initialSql: "-- 【進階題】請使用 LIKE '%關鍵字%' 篩選出標題含有「資安」的文檔：\nSELECT doc_id, title, author, update_date \nFROM kb_documents \nWHERE \nORDER BY ;",
        solution: "SELECT doc_id, title, author, update_date FROM kb_documents WHERE title LIKE '%資安%' ORDER BY update_date DESC;",
        hintKey: "WHERE title LIKE '%資安%' 搭配 ORDER BY update_date DESC。",
        successNarrative: '順利調出 3 份資安核心文件，稽核會議順利過關！'
    },
    {
        id: 'drink_count_09',
        chapter: 2,
        difficulty: 2,
        time: '11:45',
        dayPhase: '午餐前團購',
        icon: '🧋',
        sceneIcon: '🧋',
        sceneName: '茶水間 · 手搖飲團購外送單',
        environmentDesc: '全辦公室訂單匯整完畢，總務正拿著清單計算微糖微冰的總杯數',
        stageBorderColor: '#f59e0b',
        isEmergency: false,
        npcName: '總務小美',
        npcTitle: '福利社團購團長',
        npcMoods: {
            idle: { avatar: '🧋📋', status: '核對外送杯數', dialog: '飲料店老闆打電話來問：微糖微冰（sugar = "微糖" AND ice = "微冰"）的飲料總共有幾杯？幫我算一下總數！' },
            success: { avatar: '🥤🎉', status: '送出正確外送訂單', dialog: '太棒了！精準無誤，飲料店開始製作，中午有冰涼手搖可以喝囉！' },
            fail: { avatar: '😵‍💫📐', status: '扳手指算錯杯數', dialog: '計算出來的杯數好像跟登記的人數不一致喔？檢查一下 COUNT() 函式與條件吧！' }
        },
        sceneTags: [{ icon: '🔢', label: 'COUNT計數' }, { icon: '🧊', label: '多欄位過濾' }],
        realWorldMemo: {
            icon: '🥤',
            title: '手搖飲微糖微冰總杯數統計',
            sourceTag: '茶水間白板',
            narrativeContext: '「飲料店要提前調配茶湯。請計算訂購清單 (drink_orders) 中，甜度為「微糖」且冰塊為「微冰」的訂購杯數總和 (使用 COUNT(*))！」',
            demands: [
                '從飲料訂單表 (drink_orders) 統計',
                '篩選條件：sugar = "微糖" AND ice = "微冰"',
                '呈現欄位：計算總筆數並命名為 total_cups (COUNT(*) AS total_cups)'
            ]
        },
        tableNameDisplay: 'drink_orders (手搖飲今日訂單)',
        columnsDetailed: [
            { name: 'order_id', type: 'INTEGER', desc: '訂單編號', example: '1, 2' },
            { name: 'emp_name', type: 'TEXT', desc: '訂購員工', example: '小安, Mark' },
            { name: 'drink_name', type: 'TEXT', desc: '飲料品名', example: '四季春青茶, 珍珠奶茶' },
            { name: 'sugar', type: 'TEXT', desc: '甜度設定', example: '微糖, 無糖, 半糖' },
            { name: 'ice', type: 'TEXT', desc: '冰塊設定', example: '微冰, 去冰, 正常冰' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS drink_orders;
            CREATE TABLE drink_orders (order_id INTEGER PRIMARY KEY, emp_name TEXT, drink_name TEXT, sugar TEXT, ice TEXT);
            INSERT INTO drink_orders VALUES 
            (1, '小安', '四季春青茶', '微糖', '微冰'),
            (2, 'Mark', '黑糖珍珠鮮奶', '全糖', '正常冰'),
            (3, 'Kelly', '燕麥烏龍拿鐵', '微糖', '微冰'),
            (4, 'Tracy', '翡翠檸檬綠', '微糖', '少冰'),
            (5, '阿凱', '經典鍚蘭紅茶', '微糖', '微冰');
        `,
        initialSql: "-- 【進階題】請使用 COUNT(*) 計算微糖微冰杯數，並命名為 total_cups：\nSELECT \nFROM drink_orders \nWHERE ;",
        solution: "SELECT COUNT(*) AS total_cups FROM drink_orders WHERE sugar = '微糖' AND ice = '微冰';",
        hintKey: "利用 SELECT COUNT(*) AS total_cups FROM drink_orders WHERE sugar = '微糖' AND ice = '微冰'。",
        successNarrative: '精準統計出 3 杯微糖微冰飲料，店長讚賞你們團隊效率極高！'
    },
    {
        id: 'lunch_between_10',
        chapter: 2,
        difficulty: 2,
        time: '12:30',
        dayPhase: '午餐記帳',
        icon: '🍱',
        sceneIcon: '🍱',
        sceneName: '公司附近美食街 · 個人記帳本',
        environmentDesc: '吃著美味午餐，拿出記帳 App 查看這週介於 100 到 200 元間的消費',
        stageBorderColor: '#84cc16',
        isEmergency: false,
        npcName: '小安的理財腦',
        npcTitle: '小資財務管家',
        npcMoods: {
            idle: { avatar: '💳📊', status: '開啟皮夾收據明細', dialog: '午餐預算控管！幫我把這週金額落在 100 到 200 元區間（包含100與200）的午餐紀錄抓出來！' },
            success: { avatar: '💰✨', status: '點頭認可記帳', dialog: '紀錄清楚明白！伙食費在控制範圍內，月底可以存下一筆投資基金！' },
            fail: { avatar: '🧐🧾', status: '對照發票數字', dialog: '金額範圍好像不太對？記得使用 BETWEEN 100 AND 200 來精確涵蓋邊界值！' }
        },
        sceneTags: [{ icon: '⚖️', label: 'BETWEEN範圍' }, { icon: '🍱', label: '百元午餐' }],
        realWorldMemo: {
            icon: '🧾',
            title: '午餐百元區間消費稽核便簽',
            sourceTag: '個人記帳本',
            narrativeContext: '「檢討每週外食開銷。請從消費紀錄表 (expense_records) 中，使用 BETWEEN 找出類別是「午餐」且花費 (amount) 在 100 到 200 元之間的紀錄！」',
            demands: [
                '從消費紀錄表 (expense_records) 查詢',
                '條件：category = "午餐" AND amount BETWEEN 100 AND 200',
                '呈現欄位：record_id, item_desc, amount, record_date',
                '依花費金額由大到小 (amount DESC) 排序'
            ]
        },
        tableNameDisplay: 'expense_records (個人支出明細表)',
        columnsDetailed: [
            { name: 'record_id', type: 'INTEGER', desc: '支出流水號', example: '1, 2' },
            { name: 'category', type: 'TEXT', desc: '消費類別', example: '午餐, 交通, 娛樂' },
            { name: 'item_desc', type: 'TEXT', desc: '消費項目明細', example: '日式豚骨拉麵, 豪華海陸便當' },
            { name: 'amount', type: 'INTEGER', desc: '金額 (元)', example: '180, 250, 90' },
            { name: 'record_date', type: 'TEXT', desc: '記帳日期', example: '2026-11-20' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS expense_records;
            CREATE TABLE expense_records (record_id INTEGER PRIMARY KEY, category TEXT, item_desc TEXT, amount INTEGER, record_date TEXT);
            INSERT INTO expense_records VALUES 
            (1, '午餐', '日式豚骨叉燒拉麵', 180, '2026-11-18'),
            (2, '午餐', '超商關東煮特惠餐', 85, '2026-11-19'),
            (3, '午餐', '韓式泡菜炙燒烤肉飯', 160, '2026-11-20'),
            (4, '午餐', '頂級黑毛和牛定食', 380, '2026-11-21'),
            (5, '午餐', '健康低卡雙拼便當', 120, '2026-11-22');
        `,
        initialSql: "-- 【進階題】請使用 BETWEEN 篩選介於 100 到 200 元的午餐消費：\nSELECT record_id, item_desc, amount, record_date \nFROM expense_records \nWHERE \nORDER BY ;",
        solution: "SELECT record_id, item_desc, amount, record_date FROM expense_records WHERE category = '午餐' AND amount BETWEEN 100 AND 200 ORDER BY amount DESC;",
        hintKey: "利用 category = '午餐' AND amount BETWEEN 100 AND 200，搭配 ORDER BY amount DESC。",
        successNarrative: '拉麵、烤肉飯與健康便當一目了然，午餐預算控制得非常健康！'
    },
    {
        id: 'stock_alert_11',
        chapter: 2,
        difficulty: 2,
        time: '13:15',
        dayPhase: '庫存盤點',
        icon: '📦',
        sceneIcon: '📦',
        sceneName: '辦公大樓 B1 · 物資儲藏庫存區',
        environmentDesc: '下午開工，倉庫管理員正在檢查常備印表機紙張與各項耗材存量',
        stageBorderColor: '#e11d48',
        isEmergency: false,
        npcName: '倉管老胡',
        npcTitle: '資深倉儲主管',
        npcMoods: {
            idle: { avatar: '📦👴', status: '手持盤點掃描槍', dialog: '下午採購單要出去了！幫我把目前庫存量 (current_stock) 低於或等於安全存量 (min_safe_stock) 的耗材抓出來！' },
            success: { avatar: '🛒📋', status: '印出緊急補貨單', dialog: '太及時了！補貨清單立刻送出，明天紙張就不會斷貨了！' },
            fail: { avatar: '🧐📦', status: '對照架上箱子', dialog: '清單裡好像混進了庫存還很充足的品項喔？比較欄位應該是 current_stock <= min_safe_stock！' }
        },
        sceneTags: [{ icon: '⚠️', label: '庫存低於安全量' }, { icon: '📦', label: '欄位間比較' }],
        realWorldMemo: {
            icon: '📋',
            title: '辦公耗材即時低水位告警單',
            sourceTag: '倉管物資系統',
            narrativeContext: '「盤點耗材避免斷貨。請比對庫存表 (office_supplies)，找出目前庫存 current_stock 小於或等於安全水位 min_safe_stock 的耗材品項！」',
            demands: [
                '從耗材庫存表 (office_supplies) 查詢',
                '條件：current_stock <= min_safe_stock',
                '呈現欄位：supply_id, item_name, current_stock, min_safe_stock',
                '依照目前庫存 (current_stock ASC) 排序'
            ]
        },
        tableNameDisplay: 'office_supplies (辦公耗材庫存表)',
        columnsDetailed: [
            { name: 'supply_id', type: 'INTEGER', desc: '耗材序號', example: '1, 2' },
            { name: 'item_name', type: 'TEXT', desc: '品名', example: 'A4影印紙, 黑色原子筆' },
            { name: 'current_stock', type: 'INTEGER', desc: '現有庫存數量', example: '4, 150' },
            { name: 'min_safe_stock', type: 'INTEGER', desc: '最低安全儲備量', example: '10, 50' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS office_supplies;
            CREATE TABLE office_supplies (supply_id INTEGER PRIMARY KEY, item_name TEXT, current_stock INTEGER, min_safe_stock INTEGER);
            INSERT INTO office_supplies VALUES 
            (1, 'A4多功能影印紙 (箱)', 3, 10),
            (2, '極細黑色中性筆 (盒)', 45, 20),
            (3, '高黏性黃色便利貼 (包)', 5, 15),
            (4, '無線滑鼠專用電池 (組)', 2, 8),
            (5, '環保碎紙機潤滑油 (瓶)', 12, 5);
        `,
        initialSql: "-- 【進階題】請比對兩欄位：current_stock <= min_safe_stock：\nSELECT supply_id, item_name, current_stock, min_safe_stock \nFROM office_supplies \nWHERE \nORDER BY ;",
        solution: "SELECT supply_id, item_name, current_stock, min_safe_stock FROM office_supplies WHERE current_stock <= min_safe_stock ORDER BY current_stock ASC;",
        hintKey: "利用 WHERE current_stock <= min_safe_stock 進行兩欄位數值比對，並 ORDER BY current_stock ASC。",
        successNarrative: '及時抓出影印紙、便利貼與電池告急，老胡火速完成下單採購！'
    },
    {
        id: 'distinct_city_12',
        chapter: 2,
        difficulty: 2,
        time: '13:45',
        dayPhase: '客戶分析',
        icon: '👥',
        sceneIcon: '👥',
        sceneName: '業務大辦公室 · 全國客戶分佈圖',
        environmentDesc: '大白板上插滿了客戶圖釘，業務副總需要一份不重複的城市清單',
        stageBorderColor: '#6366f1',
        isEmergency: false,
        npcName: '業務副總 Nelson',
        npcTitle: '全國業務大總管',
        npcMoods: {
            idle: { avatar: '🗺️👔', status: '手拿各縣市名片', dialog: '我們要規劃 Q4 全國巡迴說明會，幫我用 DISTINCT 調出目前成交客戶所在的獨立城市名單！' },
            success: { avatar: '🎯✨', status: '畫出巡迴路線圖', dialog: '漂亮！重複的城市過濾得一乾二淨，巡迴站點立刻敲定！' },
            fail: { avatar: '🧐🗺️', status: '指著重複的城市名', dialog: '台北出現了三次耶？請記得使用 DISTINCT 關鍵字來移除重複值喔！' }
        },
        sceneTags: [{ icon: '✨', label: 'DISTINCT去重' }, { icon: '🏙️', label: '獨立城市' }],
        realWorldMemo: {
            icon: '🏙️',
            title: '全台客戶所在城市去重便簽',
            sourceTag: '業務大會公告',
            narrativeContext: '「規劃全省巡迴說明會站點。請從客戶表 (client_profiles) 中，選取不重複 (DISTINCT) 的城市名稱 (city)，並依筆畫字母排序！」',
            demands: [
                '從客戶資料表 (client_profiles) 查詢',
                '使用 DISTINCT 移除重複的 city 欄位',
                '只呈現 city 欄位',
                '依照城市名稱 (city ASC) 排序'
            ]
        },
        tableNameDisplay: 'client_profiles (客戶檔案資料表)',
        columnsDetailed: [
            { name: 'client_id', type: 'INTEGER', desc: '客戶代碼', example: '1, 2' },
            { name: 'client_name', type: 'TEXT', desc: '企業名稱', example: '宏盛科技, 聯興資訊' },
            { name: 'city', type: 'TEXT', desc: '所在城市', example: '台北市, 台中市, 高雄市' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS client_profiles;
            CREATE TABLE client_profiles (client_id INTEGER PRIMARY KEY, client_name TEXT, city TEXT);
            INSERT INTO client_profiles VALUES 
            (1, '宏盛科技股份有限公司', '台北市'),
            (2, '聯興資訊系統', '新竹市'),
            (3, '大同電信工程', '台北市'),
            (4, '高屏生技研發', '高雄市'),
            (5, '中台灣精機工業', '台中市'),
            (6, '首都金融理財', '台北市'),
            (7, '矽谷新創台灣分部', '新竹市');
        `,
        initialSql: "-- 【進階題】請使用 DISTINCT 關鍵字移除重複城市：\nSELECT DISTINCT \nFROM client_profiles \nORDER BY ;",
        solution: "SELECT DISTINCT city FROM client_profiles ORDER BY city ASC;",
        hintKey: "利用 SELECT DISTINCT city FROM client_profiles ORDER BY city ASC 即可達成去重排序。",
        successNarrative: '乾淨篩選出台北市、台南市、新竹市等重點站點，巡迴會議完美成形！'
    },

    // ==========================================
    // 第三章：午後衝刺與數據分析（難度：⭐⭐⭐ 中高階）
    // 著重：SUM, AVG, GROUP BY, HAVING, 多表關聯 INNER JOIN
    // 骨架特點：僅提供提示註解，欄位與條件完全由玩家構建
    // ==========================================
    {
        id: 'war_room_13',
        chapter: 3,
        difficulty: 3,
        time: '14:15',
        dayPhase: '戰情室危機',
        icon: '🚨',
        sceneIcon: '🚨',
        sceneName: '總部 18F · 電商伺服器戰情室',
        environmentDesc: '紅光劇烈閃爍！促銷批次腳本欄位出錯，部分商品標成 0 元或 10 元被瘋搶！',
        stageBorderColor: '#dc2626',
        isEmergency: true,
        npcName: '經理 Mark',
        npcTitle: '電商營運處副總',
        npcMoods: {
            idle: { avatar: '😱👔', status: '手握咖啡杯冷汗直流', dialog: '大事不妙！外面羊毛黨秒殺中，快找出定價小於 50 元 (price < 50) 的全部商品，依價格從小到大排好緊急下架！' },
            success: { avatar: '🤩🙌', status: '激動拍桌歡呼', dialog: '太棒了！抓出 0 元人體工學升降桌，立刻強制下架，為公司保住了幾百萬！' },
            fail: { avatar: '😰💥', status: '指著螢幕心急如焚', dialog: '查出來的商品好像漏掉了！還有其他異常標價的商品在被秒殺，快再修正 SQL！' }
        },
        sceneTags: [{ icon: '🚨', label: 'P0級異常' }, { icon: '📉', label: '秒殺下架' }],
        realWorldMemo: {
            icon: '📑',
            title: '【緊急 P0 事故】商品標價異常稽核令',
            sourceTag: '戰情室廣播',
            narrativeContext: '「標價腳本欄位偏移，部分升降桌、人體工學椅被寫成 0 元。請在 1 分鐘內列出 price < 50 的商品清單！」',
            demands: [
                '從商品表 (products) 進行篩選',
                '條件：price < 50',
                '呈現欄位：product_id, name, original_price, price',
                '依照價格由低到高 (price ASC) 排序 (0 元排在最前面)'
            ]
        },
        tableNameDisplay: 'products (線上電商商品資料表)',
        columnsDetailed: [
            { name: 'product_id', type: 'INTEGER', desc: '商品編號', example: '101, 102' },
            { name: 'name', type: 'TEXT', desc: '品名', example: '人體工學升降桌, 護脊透氣辦公椅' },
            { name: 'original_price', type: 'INTEGER', desc: '建議售價', example: '8990, 4990' },
            { name: 'price', type: 'INTEGER', desc: '當前線上銷售售價', example: '0, 10, 8990' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS products;
            CREATE TABLE products (product_id INTEGER PRIMARY KEY, name TEXT, original_price INTEGER, price INTEGER);
            INSERT INTO products VALUES 
            (101, '人體工學升降桌', 8990, 0),
            (102, '無線靜音機械鍵盤', 2490, 2490),
            (103, '4K護眼曲面螢幕', 11900, 11900),
            (104, '人體工學垂直滑鼠', 1290, 1290),
            (105, '護脊透氣辦公椅', 4990, 10);
        `,
        initialSql: "-- 【中高階題】緊急排查 price < 50 元的標錯價商品：\nSELECT \nFROM products \nWHERE \nORDER BY ;",
        solution: "SELECT product_id, name, original_price, price FROM products WHERE price < 50 ORDER BY price ASC;",
        hintKey: "WHERE 條件撰寫 price < 50，再利用 ORDER BY price ASC 讓 0 元的商品排在最上方。",
        successNarrative: '成功揪出 0 元升降桌與 10 元護脊椅！即時下架止血，Mark 經理為你記大功！'
    },
    {
        id: 'office_bi_14',
        chapter: 3,
        difficulty: 3,
        time: '15:00',
        dayPhase: '營收統計',
        icon: '📊',
        sceneIcon: '📊',
        sceneName: '開放式辦公室 · 行銷總監工作站',
        environmentDesc: '雙螢幕工作站上開啟著龐大的銷售流水，準備生成 Q3 類別營收報表',
        stageBorderColor: '#3b82f6',
        isEmergency: false,
        npcName: 'Kelly 總監',
        npcTitle: '資深行銷總監',
        npcMoods: {
            idle: { avatar: '👩‍💼📊', status: '輕敲手錶示意時間', dialog: '小安！下午高層要看品類營收。幫我統計各類別總銷售額 (units_sold * unit_price)，只列出總額大於 5 萬元的品類！' },
            success: { avatar: '✨🤩', status: '推了推眼鏡讚許', dialog: '太有效率了！這份報表數據漂亮，下午開會穩了，請你喝下午茶！' },
            fail: { avatar: '🧐📝', status: '深思對照數字', dialog: '總額好像對不上耶？有沒有記得用 GROUP BY 依類別分組，並用 HAVING 過濾 5 萬元以上呢？' }
        },
        sceneTags: [{ icon: '📊', label: 'GROUP BY分組' }, { icon: '🎯', label: 'HAVING篩選' }],
        realWorldMemo: {
            icon: '📋',
            title: '行銷處 Q3 品類銷售營收匯報單',
            sourceTag: '行銷總監晨會委託',
            narrativeContext: '「高層檢視品類表現。請按 category 分組聚合，計算總銷售額 (SUM(units_sold * unit_price))，並過濾出大於 50,000 元的重點品類！」',
            demands: [
                '資料來源：商品銷售表 (product_sales)',
                '依 category 分組統計總營收 (SUM(units_sold * unit_price) AS total_revenue)',
                '篩選條件：總營收必須「大於 50000」 (HAVING total_revenue > 50000)',
                '依照「總營收由大到小 (total_revenue DESC)」排列'
            ]
        },
        tableNameDisplay: 'product_sales (商品銷售明細紀錄表)',
        columnsDetailed: [
            { name: 'sale_id', type: 'INTEGER', desc: '銷售編號', example: '1, 2' },
            { name: 'product_name', type: 'TEXT', desc: '商品品名', example: '4K護眼曲面螢幕, 人體工學升降桌' },
            { name: 'category', type: 'TEXT', desc: '商品所屬類別', example: '3C周邊, 辦公家具, 燈具家飾' },
            { name: 'units_sold', type: 'INTEGER', desc: '銷售件數', example: '10, 5, 20' },
            { name: 'unit_price', type: 'INTEGER', desc: '商品單價 (元)', example: '11900, 8990' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS product_sales;
            CREATE TABLE product_sales (sale_id INTEGER PRIMARY KEY, product_name TEXT, category TEXT, units_sold INTEGER, unit_price INTEGER);
            INSERT INTO product_sales VALUES 
            (1, '4K護眼曲面螢幕', '3C周邊', 10, 11900),
            (2, '人體工學升降桌', '辦公家具', 5, 8990),
            (3, '無線靜音機械鍵盤', '3C周邊', 20, 2490),
            (4, '護脊透氣辦公椅', '辦公家具', 4, 4990),
            (5, '極簡金屬立燈', '燈具家飾', 8, 1200),
            (6, '人體工學垂直滑鼠', '3C周邊', 8, 1290),
            (7, '木質桌上收納盒', '文具生活', 15, 650);
        `,
        initialSql: "-- 【中高階題】依 category 分組統計總營收，並篩選 total_revenue > 50000：\nSELECT \nFROM product_sales \nGROUP BY \nHAVING \nORDER BY ;",
        solution: "SELECT category, SUM(units_sold * unit_price) AS total_revenue FROM product_sales GROUP BY category HAVING total_revenue > 50000 ORDER BY total_revenue DESC;",
        hintKey: "使用 GROUP BY category，搭配 HAVING total_revenue > 50000，最後 ORDER BY total_revenue DESC 排序。",
        successNarrative: '產出了 3C周邊 ($178,000) 與 辦公家具 ($64,000) 的漂亮報表，Kelly 總監十分滿意！'
    },
    {
        id: 'sales_rep_15',
        chapter: 3,
        difficulty: 3,
        time: '15:45',
        dayPhase: '業績排行',
        icon: '🏆',
        sceneIcon: '🏆',
        sceneName: '業務戰略室 · 金牌業務英雄榜',
        environmentDesc: '大螢幕正計算本季每位業務員的平均成交單價，爭奪年度銷售王',
        stageBorderColor: '#eab308',
        isEmergency: false,
        npcName: '大隊長 Victor',
        npcTitle: '資深業務督導',
        npcMoods: {
            idle: { avatar: '🏆👔', status: '手握獎盃頒獎狀', dialog: '我們要選出本月平均訂單金額 (AVG(deal_amount)) 最高的業務員，幫我依平均金額由大到小排序，只取前 3 名！' },
            success: { avatar: '🥇🎉', status: '頒發金牌獎盃', dialog: '實至名歸！前三名業務員實力堅強，業績獎金直接入袋！' },
            fail: { avatar: '🧐📈', status: '對著排名深思', dialog: '記得依業務員名字 (rep_name) 進行 GROUP BY，並用 AVG() 計算平均單價喔！' }
        },
        sceneTags: [{ icon: '🥇', label: 'AVG平均計算' }, { icon: '📊', label: '前三名排行' }],
        realWorldMemo: {
            icon: '🏅',
            title: '金牌業務平均成交客單價前三名',
            sourceTag: '業務月會評比',
            narrativeContext: '「選拔季度菁英。請從成交紀錄表 (deals) 中，依業務員 (rep_name) 分組計算平均成交金額 (AVG(deal_amount) AS avg_deal)，並依高到低取出前 3 名！」',
            demands: [
                '從成交紀錄表 (deals) 查詢',
                '依 rep_name 分組，計算平均金額：AVG(deal_amount) AS avg_deal',
                '呈現欄位：rep_name, avg_deal',
                '依照平均成交金額由大到小排序 (avg_deal DESC)，取前 3 名 (LIMIT 3)'
            ]
        },
        tableNameDisplay: 'deals (業務成交合約紀錄)',
        columnsDetailed: [
            { name: 'deal_id', type: 'INTEGER', desc: '訂單代號', example: '1, 2' },
            { name: 'rep_name', type: 'TEXT', desc: '業務員姓名', example: '小安, 子豪, 雅婷' },
            { name: 'deal_amount', type: 'INTEGER', desc: '成交合約金額 (元)', example: '50000, 120000' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS deals;
            CREATE TABLE deals (deal_id INTEGER PRIMARY KEY, rep_name TEXT, deal_amount INTEGER);
            INSERT INTO deals VALUES 
            (1, '子豪', 120000),
            (2, '雅婷', 85000),
            (3, '子豪', 95000),
            (4, '小安', 150000),
            (5, '雅婷', 45000),
            (6, '冠宇', 60000),
            (7, '小安', 130000);
        `,
        initialSql: "-- 【中高階題】依 rep_name 分組計算 AVG(deal_amount) 並取前 3 名：\nSELECT \nFROM deals \nGROUP BY \nORDER BY \nLIMIT ;",
        solution: "SELECT rep_name, AVG(deal_amount) AS avg_deal FROM deals GROUP BY rep_name ORDER BY avg_deal DESC LIMIT 3;",
        hintKey: "利用 GROUP BY rep_name，計算 AVG(deal_amount) AS avg_deal，搭配 ORDER BY avg_deal DESC LIMIT 3。",
        successNarrative: '小安以平均 14 萬元的超高單價勇奪第一名，全場響起熱烈掌聲！'
    },
    {
        id: 'join_cafe_16',
        chapter: 3,
        difficulty: 3,
        time: '16:30',
        dayPhase: '下午集點',
        icon: '🔗',
        sceneIcon: '🔗',
        sceneName: '咖啡店會員系統 · 雙表關聯作業台',
        environmentDesc: '咖啡店阿哲傳來兩張資料表，需要將會員資料與兌換紀錄透過 member_id 關聯起來',
        stageBorderColor: '#d97706',
        isEmergency: false,
        npcName: '阿哲店長',
        npcTitle: '咖啡店系統顧問',
        npcMoods: {
            idle: { avatar: '☕💻', status: '連結會員資料庫', dialog: '我們店裡有會員表 (members) 跟兌換紀錄 (redemptions)，幫我用 INNER JOIN 把兌換過「莊園手沖」的會員名字找出來！' },
            success: { avatar: '✨😃', status: '成功兌換咖啡豆', dialog: '太神了！雙表資料順利對齊，老客戶專屬手沖券兌換成功！' },
            fail: { avatar: '🧐🔗', status: '看著斷開的關聯線', dialog: '兩張表的關聯條件記得寫 ON m.member_id = r.member_id 喔！' }
        },
        sceneTags: [{ icon: '🔗', label: 'INNER JOIN' }, { icon: '☕', label: '雙表關聯' }],
        realWorldMemo: {
            icon: '🎟️',
            title: '會員集點兌換跨表關聯便簽',
            sourceTag: '咖啡店會員後台',
            narrativeContext: '「核對貴賓名冊。請利用 INNER JOIN 關聯會員表 (members m) 與兌換表 (redemptions r)，找出兌換過 item_name 等於「莊園手沖」的會員姓名 (name) 與電話 (phone)！」',
            demands: [
                '從 members m INNER JOIN redemptions r ON m.member_id = r.member_id',
                '篩選條件：r.item_name = "莊園手沖"',
                '呈現欄位：m.name, m.phone, r.item_name, r.points_used',
                '依會員名稱 (m.name ASC) 排序'
            ]
        },
        tableNameDisplay: 'members (會員表) & redemptions (兌換紀錄表)',
        columnsDetailed: [
            { name: 'm.member_id', type: 'INTEGER', desc: '會員唯一代號', example: '1, 2' },
            { name: 'm.name', type: 'TEXT', desc: '會員姓名', example: '小安, 小晴' },
            { name: 'm.phone', type: 'TEXT', desc: '手機號碼', example: '0912-345678' },
            { name: 'r.item_name', type: 'TEXT', desc: '兌換商品品名', example: '莊園手沖, 拿鐵咖啡' },
            { name: 'r.points_used', type: 'INTEGER', desc: '扣抵點數', example: '50, 30' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS members;
            CREATE TABLE members (member_id INTEGER PRIMARY KEY, name TEXT, phone TEXT);
            INSERT INTO members VALUES 
            (1, '小安', '0912-111222'),
            (2, '小晴', '0922-333444'),
            (3, 'Mark', '0933-555666');

            DROP TABLE IF EXISTS redemptions;
            CREATE TABLE redemptions (redemption_id INTEGER PRIMARY KEY, member_id INTEGER, item_name TEXT, points_used INTEGER);
            INSERT INTO redemptions VALUES 
            (101, 1, '莊園手沖', 50),
            (102, 2, '美式黑咖啡', 30),
            (103, 3, '莊園手沖', 50);
        `,
        initialSql: "-- 【中高階題】使用 INNER JOIN 關聯 members m 與 redemptions r：\nSELECT m.name, m.phone, r.item_name, r.points_used \nFROM members m \nINNER JOIN redemptions r ON \nWHERE \nORDER BY ;",
        solution: "SELECT m.name, m.phone, r.item_name, r.points_used FROM members m INNER JOIN redemptions r ON m.member_id = r.member_id WHERE r.item_name = '莊園手沖' ORDER BY m.name ASC;",
        hintKey: "利用 INNER JOIN redemptions r ON m.member_id = r.member_id，並在 WHERE 加上 r.item_name = '莊園手沖'。",
        successNarrative: '成功透過 JOIN 撈出小安與 Mark，阿哲店長立刻熱情送上現沖手沖藝伎！'
    },
    {
        id: 'stock_calc_17',
        chapter: 3,
        difficulty: 3,
        time: '17:15',
        dayPhase: '盤後投資',
        icon: '📈',
        sceneIcon: '📈',
        sceneName: '個人電腦 · 股票證券庫存儀表',
        environmentDesc: '台股下午盤後結算，打開證券持股明細，計算獲利為正且獲利率 > 5% 的標的',
        stageBorderColor: '#10b981',
        isEmergency: false,
        npcName: '理財達人股神哥',
        npcTitle: '量化投資顧問',
        npcMoods: {
            idle: { avatar: '📈🧐', status: '分析盤後 K 線圖', dialog: '盤後檢視！幫我計算每檔持股的獲利金額 (current_price - buy_price)，篩選獲利大於 0 的賺錢標的！' },
            success: { avatar: '💰🤩', status: '獲利入袋開懷大笑', dialog: '綠燈全開！這幾檔核心持股表現穩健，投資報酬率相當亮眼！' },
            fail: { avatar: '📉🤔', status: '比對損益計算式', dialog: '獲利計算是 current_price - buy_price，記得篩選大於 0 喔！' }
        },
        sceneTags: [{ icon: '💹', label: '動態計算式' }, { icon: '🟢', label: '正報酬標的' }],
        realWorldMemo: {
            icon: '📊',
            title: '持股正報酬與價差計算便簽',
            sourceTag: '證券庫存損益',
            narrativeContext: '「盤後檢視投資組合。請自持股表 (stock_portfolio) 中，計算每股價差 (current_price - buy_price AS profit)，並篩選價差大於 0 的獲利股票！」',
            demands: [
                '從持股表 (stock_portfolio) 查詢',
                '計算欄位：(current_price - buy_price) AS profit',
                '篩選條件：(current_price - buy_price) > 0',
                '呈現欄位：stock_symbol, stock_name, buy_price, current_price, (current_price - buy_price) AS profit',
                '依照獲利價差由高到低 (profit DESC) 排序'
            ]
        },
        tableNameDisplay: 'stock_portfolio (個人持股明細表)',
        columnsDetailed: [
            { name: 'stock_symbol', type: 'TEXT', desc: '股票代號', example: '2330, 2454' },
            { name: 'stock_name', type: 'TEXT', desc: '公司簡稱', example: '台積電, 聯發科' },
            { name: 'buy_price', type: 'INTEGER', desc: '平均買進成本 (元)', example: '950, 1150' },
            { name: 'current_price', type: 'INTEGER', desc: '今日收盤現價 (元)', example: '1050, 1300' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS stock_portfolio;
            CREATE TABLE stock_portfolio (stock_symbol TEXT PRIMARY KEY, stock_name TEXT, buy_price INTEGER, current_price INTEGER);
            INSERT INTO stock_portfolio VALUES 
            ('2330', '台積電', 950, 1050),
            ('2454', '聯發科', 1150, 1300),
            ('2317', '鴻海', 210, 205),
            ('2382', '廣達', 280, 310),
            ('2603', '長榮', 190, 185);
        `,
        initialSql: "-- 【中高階題】計算 (current_price - buy_price) AS profit 並篩選 profit > 0：\nSELECT \nFROM stock_portfolio \nWHERE \nORDER BY ;",
        solution: "SELECT stock_symbol, stock_name, buy_price, current_price, (current_price - buy_price) AS profit FROM stock_portfolio WHERE (current_price - buy_price) > 0 ORDER BY profit DESC;",
        hintKey: "在 SELECT 與 WHERE 寫入計算式 (current_price - buy_price)，並以 ORDER BY profit DESC 排序。",
        successNarrative: '精準抓出台積電、聯發科與廣達的亮眼獲利，投資績效傲視大盤！'
    },
    {
        id: 'cs_ticket_18',
        chapter: 3,
        difficulty: 3,
        time: '18:00',
        dayPhase: '下班前客訴',
        icon: '🛑',
        sceneIcon: '🛑',
        sceneName: '客服中心 · 嚴重客訴排查台',
        environmentDesc: '即將下班，主管要求將評價只有 1 星或處理超過 48 小時的警報工單全數抓出',
        stageBorderColor: '#ef4444',
        isEmergency: false,
        npcName: '客服主管 Eva',
        npcTitle: '客戶服務處協理',
        npcMoods: {
            idle: { avatar: '👩‍💼🎧', status: '聆聽客服錄音電話', dialog: '下班前最後一項任務！幫我用 OR 找出評分是 1 星 (rating = 1) 或是處理耗時大於 48 小時 (handle_hours > 48) 的急件！' },
            success: { avatar: '📞✅', status: '指派專人優先處理', dialog: '太棒了！及時攔截這幾筆嚴重個案，明天一早專人親自電訪致歉！' },
            fail: { avatar: '🧐🎧', status: '對照客訴單號', dialog: '條件應該是 OR 邏輯（只要滿足 1 星或是大於 48 小時任一項即可）喔！' }
        },
        sceneTags: [{ icon: '⚡', label: 'OR邏輯運算' }, { icon: '🎧', label: '客訴優先處置' }],
        realWorldMemo: {
            icon: '🛑',
            title: '嚴重客訴與超時工單急救便簽',
            sourceTag: '客服主管下班交接',
            narrativeContext: '「避免公關危機。請從工單表 (support_tickets) 中，找出客戶評分 rating = 1 或者處理時數 handle_hours > 48 的待辦工單！」',
            demands: [
                '從客服工單表 (support_tickets) 查詢',
                '條件：rating = 1 OR handle_hours > 48',
                '呈現欄位：ticket_id, customer_name, issue_desc, handle_hours, rating',
                '依處理時數由長到短 (handle_hours DESC) 排序'
            ]
        },
        tableNameDisplay: 'support_tickets (客服支援工單表)',
        columnsDetailed: [
            { name: 'ticket_id', type: 'INTEGER', desc: '工單編號', example: '1, 2' },
            { name: 'customer_name', type: 'TEXT', desc: '客戶稱呼', example: '陳先生, 林小姐' },
            { name: 'issue_desc', type: 'TEXT', desc: '問題簡述', example: '商品缺件未補, 刷卡重複扣款' },
            { name: 'handle_hours', type: 'INTEGER', desc: '已累積處理時數 (小時)', example: '52, 12, 70' },
            { name: 'rating', type: 'INTEGER', desc: '滿意度星等 (1~5)', example: '1, 4, 1' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS support_tickets;
            CREATE TABLE support_tickets (ticket_id INTEGER PRIMARY KEY, customer_name TEXT, issue_desc TEXT, handle_hours INTEGER, rating INTEGER);
            INSERT INTO support_tickets VALUES 
            (1, '陳先生', '物流配送延誤 3 天', 52, 2),
            (2, '林小姐', '商品規格寄錯嚴重不符', 15, 1),
            (3, '王小姐', '發票開立統編錯誤', 8, 4),
            (4, '張先生', '退款流程卡關未到帳', 70, 1),
            (5, '李先生', '操作說明諮詢', 4, 5);
        `,
        initialSql: "-- 【中高階題】使用 OR 條件：rating = 1 OR handle_hours > 48：\nSELECT ticket_id, customer_name, issue_desc, handle_hours, rating \nFROM support_tickets \nWHERE \nORDER BY ;",
        solution: "SELECT ticket_id, customer_name, issue_desc, handle_hours, rating FROM support_tickets WHERE rating = 1 OR handle_hours > 48 ORDER BY handle_hours DESC;",
        hintKey: "利用 WHERE rating = 1 OR handle_hours > 48，並以 ORDER BY handle_hours DESC 排序。",
        successNarrative: '及時挑出陳先生、林小姐與張先生的 3 件火急工單，避免公關客訴延燒！'
    },

    // ==========================================
    // 第四章：夜幕降臨與高階生活挑戰（難度：⭐⭐⭐⭐ 專家級）
    // 著重：Subquery 子查詢、LEFT JOIN 排除、CASE WHEN 條件分支
    // 骨架特點：無骨架引導，完全由玩家依便簽需求自行編寫
    // ==========================================
    {
        id: 'night_market_19',
        chapter: 4,
        difficulty: 4,
        time: '19:30',
        dayPhase: '夜市宵夜',
        icon: '🛵',
        sceneIcon: '🛵',
        sceneName: '通化夜市口 · 外送取餐熱區',
        environmentDesc: '夜市招牌燈火通明，鹹酥雞香氣四溢，外送員正在篩選評價 4.6 以上的名店',
        stageBorderColor: '#d97706',
        isEmergency: false,
        npcName: '阿豪車隊長',
        npcTitle: '外送平台金牌車手',
        npcMoods: {
            idle: { avatar: '🛵😎', status: '滑著派單手機等單', dialog: '下班辛苦了！夜市幾百家攤販，幫我找出營業中 (is_open = 1)、免運費 (delivery_free = 1) 且評分 >= 4.6 的口碑名店！' },
            success: { avatar: '✨🍔', status: '比出 OK 帥氣發車', dialog: '收到！這幾家鹹酥雞跟黑糖珍奶超讚，我立刻去取餐，保證熱騰騰送到！' },
            fail: { avatar: '🤨🥡', status: '搔頭看著外送單', dialog: '這幾家好像沒免運，或是評價低於 4.6 喔？檢查一下 AND 條件吧！' }
        },
        sceneTags: [{ icon: '🍗', label: '香酥鹹酥雞' }, { icon: '🛵', label: '三重條件' }],
        realWorldMemo: {
            icon: '🥡',
            title: '下班宵夜外送篩選便利貼',
            sourceTag: '飢餓外送隨手單',
            narrativeContext: '「加班結束走回家的路上。必須挑選目前營業中 (is_open = 1)、免收外送費 (delivery_free = 1) 且顧客評分在 4.6 星以上的良心店家！」',
            demands: [
                '資料來源：夜市攤位表 (night_market_food)',
                '條件：is_open = 1 AND delivery_free = 1 AND rating >= 4.6',
                '呈現欄位：stall_name, item_name, price, rating',
                '依照「評分由高到低 (rating DESC)」排列'
            ]
        },
        tableNameDisplay: 'night_market_food (夜市攤位美食資料表)',
        columnsDetailed: [
            { name: 'food_id', type: 'INTEGER', desc: '餐點流水號', example: '1, 2' },
            { name: 'stall_name', type: 'TEXT', desc: '攤位招牌名', example: '師大第一鹹酥雞, 黑糖波霸鮮奶茶' },
            { name: 'item_name', type: 'TEXT', desc: '招牌餐點', example: '無骨鹹酥雞, 珍珠鮮奶' },
            { name: 'price', type: 'INTEGER', desc: '單價金額', example: '70, 65' },
            { name: 'is_open', type: 'INTEGER', desc: '是否營業 (1=是, 0=否)', example: '1, 0' },
            { name: 'delivery_free', type: 'INTEGER', desc: '是否免運 (1=免運, 0=需運費)', example: '1, 0' },
            { name: 'rating', type: 'REAL', desc: '顧客評分星星數', example: '4.8, 4.7' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS night_market_food;
            CREATE TABLE night_market_food (food_id INTEGER PRIMARY KEY, stall_name TEXT, item_name TEXT, price INTEGER, is_open INTEGER, delivery_free INTEGER, rating REAL);
            INSERT INTO night_market_food VALUES 
            (1, '師大第一鹹酥雞', '無骨鹹酥雞', 70, 1, 1, 4.8),
            (2, '黑糖波霸鮮奶茶', '手炒黑糖珍奶', 65, 1, 1, 4.7),
            (3, '廟口老牌蚵仔煎', '脆皮蚵仔煎', 85, 1, 0, 4.6),
            (4, '深夜深坑臭豆腐', '麻辣雙拼豆腐', 90, 0, 1, 4.8),
            (5, '阿明古早味花生豆花', '招牌綜合豆花', 50, 1, 1, 4.4),
            (6, '正宗士林大香腸', '炭烤大腸包小腸', 75, 1, 1, 4.9);
        `,
        initialSql: "-- 【專家題：無骨架提示】請根據上方便簽需求自行撰寫完整 SQL 語法：\n",
        solution: "SELECT stall_name, item_name, price, rating FROM night_market_food WHERE is_open = 1 AND delivery_free = 1 AND rating >= 4.6 ORDER BY rating DESC;",
        hintKey: "在 WHERE 串聯：is_open = 1 AND delivery_free = 1 AND rating >= 4.6，以 ORDER BY rating DESC 排序。",
        successNarrative: '外送車隊迅速取回了鹹酥雞、珍奶與大腸包小腸，體力大幅回充 20%！'
    },
    {
        id: 'netflix_subquery_20',
        chapter: 4,
        difficulty: 4,
        time: '20:15',
        dayPhase: '客廳追劇',
        icon: '🎬',
        sceneIcon: '🎬',
        sceneName: '客廳沙發 · 串流影音推薦演算法',
        environmentDesc: '洗好澡坐在沙發上打開電視，需要找出評分高於「全平台平均評分」的優質神劇',
        stageBorderColor: '#dc2626',
        isEmergency: false,
        npcName: '小安的品味',
        npcTitle: '資深影評雷達',
        npcMoods: {
            idle: { avatar: '🍿📺', status: '瀏覽熱門推薦榜', dialog: '晚上時間寶貴，拒絕踩雷！幫我用子查詢 (Subquery)，找出評分高於「全平台平均評分」的所有影集！' },
            success: { avatar: '🎬✨', status: '投屏播放 4K 畫質', dialog: '眼光獨到！這部高於平均評分的經典神作，今晚太享受了！' },
            fail: { avatar: '🥱📽️', status: '看到了爛片開頭', dialog: '記得在 WHERE 裡嵌套子查詢：WHERE rating > (SELECT AVG(rating) FROM streaming_shows) 喔！' }
        },
        sceneTags: [{ icon: '🧠', label: 'Subquery子查詢' }, { icon: '⭐', label: '高於全站平均' }],
        realWorldMemo: {
            icon: '🍿',
            title: '高於全站平均評分之神作篩選便簽',
            sourceTag: '客廳休閒推薦',
            narrativeContext: '「避免踩雷看爛片。請利用子查詢，從串流片單 (streaming_shows) 中，找出評分 (rating) 高於全平台平均評分 (SELECT AVG(rating) FROM streaming_shows) 的影集！」',
            demands: [
                '從串流片單表 (streaming_shows) 查詢',
                '條件：rating > (SELECT AVG(rating) FROM streaming_shows)',
                '呈現欄位：show_id, title, genre, rating',
                '依照評分由大到小 (rating DESC) 排序'
            ]
        },
        tableNameDisplay: 'streaming_shows (串流平台影集資料表)',
        columnsDetailed: [
            { name: 'show_id', type: 'INTEGER', desc: '影集代碼', example: '1, 2' },
            { name: 'title', type: 'TEXT', desc: '影集片名', example: '絕命毒師, 怪奇物語' },
            { name: 'genre', type: 'TEXT', desc: '類型風格', example: '懸疑犯罪, 科幻冒險' },
            { name: 'rating', type: 'REAL', desc: 'IMDb 評分', example: '9.5, 8.7, 7.2' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS streaming_shows;
            CREATE TABLE streaming_shows (show_id INTEGER PRIMARY KEY, title TEXT, genre TEXT, rating REAL);
            INSERT INTO streaming_shows VALUES 
            (1, '絕命律師 (Better Call Saul)', '懸疑犯罪', 9.0),
            (2, '怪奇物語 (Stranger Things)', '科幻冒險', 8.7),
            (3, '某個平庸肥皂劇', '都市愛情', 6.2),
            (4, '黑鏡 (Black Mirror)', '科幻驚悚', 8.8),
            (5, '爆米花速食電影', '無腦搞笑', 5.8);
        `,
        initialSql: "-- 【專家題：子查詢】請找出 rating 高於全站平均 (SELECT AVG(rating)...) 的影集：\n",
        solution: "SELECT show_id, title, genre, rating FROM streaming_shows WHERE rating > (SELECT AVG(rating) FROM streaming_shows) ORDER BY rating DESC;",
        hintKey: "利用子查詢：WHERE rating > (SELECT AVG(rating) FROM streaming_shows)，並以 ORDER BY rating DESC 排序。",
        successNarrative: '精準挑出評分 9.0 與 8.8 的頂級口碑神劇，爆米花配劇太過癮！'
    },
    {
        id: 'cart_left_join_21',
        chapter: 4,
        difficulty: 4,
        time: '21:00',
        dayPhase: '電商促銷',
        icon: '🛒',
        sceneIcon: '🛒',
        sceneName: '手機購物 App · 購物車挽回分析',
        environmentDesc: '行銷部發來緊急任務，需要找出「已加購物車但尚未成立訂單」的潛在顧客名單',
        stageBorderColor: '#8b5cf6',
        isEmergency: false,
        npcName: 'Kelly 總監',
        npcTitle: '行銷總監 (線上會議)',
        npcMoods: {
            idle: { avatar: '👩‍💼💬', status: '線上敲敲 Slack', dialog: '晚上最後衝刺！幫我用 LEFT JOIN 找出有加購物車 (cart_items)，但從未在訂單表 (orders) 出現過 (order_id IS NULL) 的顧客！' },
            success: { avatar: '📲💌', status: '推播九折優惠券', dialog: '太神了！挽回推播一發出，馬上成交了 15 單！' },
            fail: { avatar: '🧐🛒', status: '看著錯誤的交集', dialog: '要找出未購買者，請用 c LEFT JOIN orders o ON ... 並在 WHERE 加上 o.order_id IS NULL！' }
        },
        sceneTags: [{ icon: '🔗', label: 'LEFT JOIN排除' }, { icon: '🎯', label: 'IS NULL找缺值' }],
        realWorldMemo: {
            icon: '🛍️',
            title: '未結帳潛在客戶精準挽回便簽',
            sourceTag: '深夜行銷推播',
            narrativeContext: '「精準行銷推播。請使用 LEFT JOIN 關聯購物車表 (cart_items c) 與訂單表 (orders o)，找出有加購物車但 o.order_id 為空 (IS NULL) 的顧客名稱！」',
            demands: [
                '從 cart_items c LEFT JOIN orders o ON c.user_id = o.user_id',
                '篩選條件：o.order_id IS NULL',
                '呈現欄位：c.user_id, c.user_name, c.item_name',
                '依照用戶編號 (c.user_id ASC) 排序'
            ]
        },
        tableNameDisplay: 'cart_items (購物車) & orders (已成立訂單)',
        columnsDetailed: [
            { name: 'c.user_id', type: 'INTEGER', desc: '用戶代號', example: '101, 102' },
            { name: 'c.user_name', type: 'TEXT', desc: '用戶稱呼', example: '冠宇, 欣怡' },
            { name: 'c.item_name', type: 'TEXT', desc: '購物車內商品', example: '抗噪藍牙耳機' },
            { name: 'o.order_id', type: 'INTEGER', desc: '訂單編號 (未購買則為NULL)', example: '5001, NULL' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS cart_items;
            CREATE TABLE cart_items (cart_id INTEGER PRIMARY KEY, user_id INTEGER, user_name TEXT, item_name TEXT);
            INSERT INTO cart_items VALUES 
            (1, 101, '冠宇', '降噪藍牙耳機'),
            (2, 102, '欣怡', '人體工學滑鼠墊'),
            (3, 103, '家豪', '4K 高畫質視訊鏡頭');

            DROP TABLE IF EXISTS orders;
            CREATE TABLE orders (order_id INTEGER PRIMARY KEY, user_id INTEGER, pay_status TEXT);
            INSERT INTO orders VALUES 
            (5001, 102, 'PAID');
        `,
        initialSql: "-- 【專家題：LEFT JOIN 找出未購買者 (IS NULL)】請自行編寫完整查詢：\n",
        solution: "SELECT c.user_id, c.user_name, c.item_name FROM cart_items c LEFT JOIN orders o ON c.user_id = o.user_id WHERE o.order_id IS NULL ORDER BY c.user_id ASC;",
        hintKey: "利用 c LEFT JOIN orders o ON c.user_id = o.user_id WHERE o.order_id IS NULL，搭配 ORDER BY c.user_id ASC。",
        successNarrative: '精準抓出冠宇與家豪尚未結帳，行銷部即時發送限時 9 折券促成下單！'
    },
    {
        id: 'credit_case_when_22',
        chapter: 4,
        difficulty: 4,
        time: '21:45',
        dayPhase: '理財風控',
        icon: '💳',
        sceneIcon: '💳',
        sceneName: '個人網銀 App · 信用卡交易風險分級',
        environmentDesc: '網銀發來今日帳單通知，利用 CASE WHEN 為每筆刷卡金額貼上風險標籤',
        stageBorderColor: '#6366f1',
        isEmergency: false,
        npcName: '網銀安全守護精靈',
        npcTitle: '智能風控演算法',
        npcMoods: {
            idle: { avatar: '💳🤖', status: '掃描每筆交易紀錄', dialog: '晚上風控巡檢！幫我用 CASE WHEN 將金額 >= 5000 標為「高額消費」，其他標為「常規消費」！' },
            success: { avatar: '🛡️✨', status: '完成即時風險分級', dialog: '守護完畢！帳單分類一清二楚，大筆交易立即推播提醒！' },
            fail: { avatar: '🧐⚠️', status: '比對條件分支', dialog: '記得語法是 CASE WHEN amount >= 5000 THEN "高額消費" ELSE "常規消費" END 喔！' }
        },
        sceneTags: [{ icon: '🔀', label: 'CASE WHEN條件' }, { icon: '🛡️', label: '風險分類' }],
        realWorldMemo: {
            icon: '💳',
            title: '信用卡消費金額分級標註便簽',
            sourceTag: '網銀資安風控',
            narrativeContext: '「個人財務風控。請從刷卡紀錄 (card_transactions) 中，使用 CASE WHEN 將金額 (amount) 大於等於 5000 標註為「高額消費」，否則標註為「常規消費」，並命名為 risk_level！」',
            demands: [
                '從刷卡明細表 (card_transactions) 查詢',
                '條件分支：CASE WHEN amount >= 5000 THEN "高額消費" ELSE "常規消費" END AS risk_level',
                '呈現欄位：tx_id, merchant, amount, risk_level',
                '依照金額由大到小 (amount DESC) 排序'
            ]
        },
        tableNameDisplay: 'card_transactions (信用卡交易紀錄)',
        columnsDetailed: [
            { name: 'tx_id', type: 'INTEGER', desc: '交易序號', example: '1, 2' },
            { name: 'merchant', type: 'TEXT', desc: '消費特店名稱', example: '新光三越, 台灣大車隊' },
            { name: 'amount', type: 'INTEGER', desc: '交易金額 (元)', example: '8500, 220' },
            { name: 'risk_level', type: 'TEXT', desc: '風險分級 (動態產出)', example: '高額消費, 常規消費' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS card_transactions;
            CREATE TABLE card_transactions (tx_id INTEGER PRIMARY KEY, merchant TEXT, amount INTEGER);
            INSERT INTO card_transactions VALUES 
            (1, '新光三越百貨專櫃', 8900),
            (2, '全家便利商店', 125),
            (3, '燦坤3C電器旗艦店', 15800),
            (4, 'Uber 搭乘扣款', 240),
            (5, '誠品書店生活館', 680);
        `,
        initialSql: "-- 【專家題：CASE WHEN 條件分級】請自行編寫完整 CASE WHEN 語法：\n",
        solution: "SELECT tx_id, merchant, amount, CASE WHEN amount >= 5000 THEN '高額消費' ELSE '常規消費' END AS risk_level FROM card_transactions ORDER BY amount DESC;",
        hintKey: "利用 SELECT tx_id, merchant, amount, CASE WHEN amount >= 5000 THEN '高額消費' ELSE '常規消費' END AS risk_level ... ORDER BY amount DESC。",
        successNarrative: '精準標註出兩筆大額消費，並開啟單筆刷卡簡訊提醒，資安防護滿分！'
    },
    {
        id: 'gym_join_23',
        chapter: 4,
        difficulty: 4,
        time: '22:30',
        dayPhase: '運動健康',
        icon: '🏋️',
        sceneIcon: '🏋️',
        sceneName: '全天候健身中心 · 門禁刷卡系統',
        environmentDesc: '深夜 10 點半，健身房系統正在檢查有哪些過期會員 (is_expired = 1) 仍在入場',
        stageBorderColor: '#0ea5e9',
        isEmergency: false,
        npcName: '教練 Rocky',
        npcTitle: '健身俱樂部店長',
        npcMoods: {
            idle: { avatar: '🏋️‍♂️📋', status: '檢查門禁刷卡流水', dialog: '晚上門禁巡檢！幫我用 INNER JOIN 把會籍已經過期 (is_expired = 1) 但今晚仍有進場紀錄的會員抓出來！' },
            success: { avatar: '💪🎉', status: '通知櫃檯協助續約', dialog: '太棒了！順利找出這幾位熱愛運動的熟客，明天引導他們辦理續約優惠！' },
            fail: { avatar: '🧐🏋️', status: '查看門禁閘門日誌', dialog: '記得關聯條件是 gym_members m INNER JOIN gym_checkins c ON m.member_id = c.member_id 喔！' }
        },
        sceneTags: [{ icon: '💪', label: '多表關聯比對' }, { icon: '🚨', label: '過期名單' }],
        realWorldMemo: {
            icon: '📋',
            title: '會籍到期異常進場排查便簽',
            sourceTag: '健身俱樂部門禁',
            narrativeContext: '「俱樂部門禁巡查。請透過 INNER JOIN 關聯會員表 (gym_members m) 與進場紀錄 (gym_checkins c)，找出會籍狀態 is_expired = 1 的會員姓名與入場時間！」',
            demands: [
                '從 gym_members m INNER JOIN gym_checkins c ON m.member_id = c.member_id',
                '篩選條件：m.is_expired = 1',
                '呈現欄位：m.name, m.phone, c.checkin_time',
                '依入場時間由新到舊 (c.checkin_time DESC) 排序'
            ]
        },
        tableNameDisplay: 'gym_members (會員) & gym_checkins (入場刷卡紀錄)',
        columnsDetailed: [
            { name: 'm.name', type: 'TEXT', desc: '會員姓名', example: '大衛, 佳玲' },
            { name: 'm.phone', type: 'TEXT', desc: '聯絡電話', example: '0988-123456' },
            { name: 'm.is_expired', type: 'INTEGER', desc: '是否到期 (1=過期, 0=正常)', example: '1, 0' },
            { name: 'c.checkin_time', type: 'TEXT', desc: '刷卡進場時間', example: '22:15, 21:40' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS gym_members;
            CREATE TABLE gym_members (member_id INTEGER PRIMARY KEY, name TEXT, phone TEXT, is_expired INTEGER);
            INSERT INTO gym_members VALUES 
            (1, '大衛', '0911-222333', 1),
            (2, '佳玲', '0922-444555', 0),
            (3, '志強', '0933-666777', 1);

            DROP TABLE IF EXISTS gym_checkins;
            CREATE TABLE gym_checkins (checkin_id INTEGER PRIMARY KEY, member_id INTEGER, checkin_time TEXT);
            INSERT INTO gym_checkins VALUES 
            (101, 1, '22:15'),
            (102, 2, '21:30'),
            (103, 3, '22:05');
        `,
        initialSql: "-- 【專家題：多表關聯過期會員排查】請自行編寫完整 INNER JOIN 查詢：\n",
        solution: "SELECT m.name, m.phone, c.checkin_time FROM gym_members m INNER JOIN gym_checkins c ON m.member_id = c.member_id WHERE m.is_expired = 1 ORDER BY c.checkin_time DESC;",
        hintKey: "利用 m INNER JOIN gym_checkins c ON m.member_id = c.member_id WHERE m.is_expired = 1 ORDER BY c.checkin_time DESC。",
        successNarrative: '精準抓出大衛與志強兩位老學員，教練 Rocky 明天準備提供續會大禮包！'
    },
    {
        id: 'vet_emergency_24',
        chapter: 4,
        difficulty: 4,
        time: '23:30',
        dayPhase: '深夜急診',
        icon: '🐱',
        sceneIcon: '🐱',
        sceneName: '夜間靜巷 · 24H 綠十字伴侶動物醫院',
        environmentDesc: '深夜安靜的手術室外，心電圖滴滴作響，小貓咪咪虛弱地縮在提籠裡等待急救',
        stageBorderColor: '#6366f1',
        isEmergency: false,
        npcName: '陳獸醫師',
        npcTitle: '夜間急診專科主治醫師',
        npcMoods: {
            idle: { avatar: '👩‍⚕️🩺', status: '手握聽診器專注檢診', dialog: '別擔心，咪咪送來得很及時！血液生化檢驗指數已經匯入系統。幫我找出檢驗結果標記異常 (is_abnormal = 1) 的項目，我好立刻配藥！' },
            success: { avatar: '😸💖', status: '溫柔摸摸咪咪', dialog: '配藥完成！咪咪已經開始打點滴，心跳平穩下來了，今晚好好休息就能回家囉！' },
            fail: { avatar: '👩‍⚕️🤔', status: '反覆比對檢驗單', dialog: '這個數值好像不是異常項目耶？再確認一下是否篩選出 is_abnormal = 1 的危急項目！' }
        },
        sceneTags: [{ icon: '💉', label: '夜間生化檢驗' }, { icon: '💓', label: '搶救小貓' }],
        realWorldMemo: {
            icon: '🐾',
            title: '伴侶動物血液生化急診報告單',
            sourceTag: '綠十字夜間病歷',
            narrativeContext: '「家裡的橘白貓咪咪晚上突然嘔吐虛弱，緊急送到 24 小時急診。檢驗儀器剛吐出生化指數，獸醫師需要立刻掌握所有「標記為異常 (is_abnormal = 1)」的項目，以決定點滴用藥劑量。」',
            demands: [
                '從血液檢驗紀錄表 (blood_tests) 進行查詢',
                '篩選出「異常標記 (is_abnormal)」等於 1 的指標',
                '呈現欄位：test_name (項目名稱), measured_val (實測值), ref_range (參考安全值)',
                '依檢驗序號 test_id (test_id ASC) 排序'
            ]
        },
        tableNameDisplay: 'blood_tests (貓咪夜間急診生化檢驗紀錄)',
        columnsDetailed: [
            { name: 'test_id', type: 'INTEGER', desc: '檢驗項目編號', example: '1, 2' },
            { name: 'test_name', type: 'TEXT', desc: '醫學檢驗指標名稱', example: 'BUN (尿素氮), ALT (肝指數)' },
            { name: 'measured_val', type: 'REAL', desc: '本院儀器實測數值', example: '58.5, 32.0, 160.0' },
            { name: 'ref_range', type: 'TEXT', desc: '健康貓咪正常參考區間', example: '16.0 - 36.0, 20.0 - 100.0' },
            { name: 'is_abnormal', type: 'INTEGER', desc: '是否異常標記 (1=異常超標, 0=正常)', example: '1, 0' }
        ],
        tableInitSql: `
            DROP TABLE IF EXISTS blood_tests;
            CREATE TABLE blood_tests (test_id INTEGER PRIMARY KEY, test_name TEXT, measured_val REAL, ref_range TEXT, is_abnormal INTEGER);
            INSERT INTO blood_tests VALUES 
            (1, 'BUN (尿素氮)', 58.5, '16.0 - 36.0', 1),
            (2, 'CREA (肌酸酐)', 1.4, '0.8 - 2.4', 0),
            (3, 'ALT (肝指數)', 45.0, '20.0 - 100.0', 0),
            (4, 'GLU (血糖)', 160.0, '70.0 - 150.0', 1),
            (5, 'ALB (白蛋白)', 3.2, '2.5 - 4.0', 0);
        `,
        initialSql: "-- 【專家挑戰題】請根據上方便簽需求自行編寫完整 SQL 語法：\n",
        solution: "SELECT test_name, measured_val, ref_range FROM blood_tests WHERE is_abnormal = 1 ORDER BY test_id ASC;",
        hintKey: "在 WHERE 條件填寫 is_abnormal = 1，並用 ORDER BY test_id ASC 排序。",
        successNarrative: '順利抓出 BUN 與血糖指數異常，及時給予保護點滴，咪咪發出安心的呼嚕嚕聲！全日冒險圓滿達成！'
    }
];

// =========================================================================
// ⚡ 無限動態高階題目生成引擎 (Endless Procedural Question Generator)
// 隨機動態生成真實測試數據、業務情境、動態題目、資料字典與標準解答！
// =========================================================================
window.generateEndlessLevel = function() {
    const generatorTypes = ['group_by_having', 'subquery_avg', 'case_when_pricing', 'multi_join_null'];
    const chosenType = generatorTypes[Math.floor(Math.random() * generatorTypes.length)];
    const randomTicketNum = Math.floor(1000 + Math.random() * 9000);
    const hour = String(Math.floor(Math.random() * 24)).padStart(2, '0');
    const minute = String(Math.floor(Math.random() * 60)).padStart(2, '0');
    const timeStr = `${hour}:${minute}`;

    if (chosenType === 'group_by_having') {
        // 題型 1：動態分組營收聚合 (GROUP BY + HAVING)
        const categories = ['3C數位', '居家生活', '美食生鮮', '戶外運動', '美妝保養'];
        const targetThreshold = (Math.floor(Math.random() * 3) + 3) * 10000; // 30000, 40000, 50000
        const items = [
            { name: '機械鍵盤', cat: '3C數位', qty: 15, price: 2500 },
            { name: '4K電競螢幕', cat: '3C數位', qty: 6, price: 12000 },
            { name: '人體工學椅', cat: '居家生活', qty: 8, price: 4500 },
            { name: '日式香氛機', cat: '居家生活', qty: 10, price: 1200 },
            { name: '生食級干貝', cat: '美食生鮮', qty: 25, price: 800 },
            { name: '高山冷泡烏龍', cat: '美食生鮮', qty: 30, price: 450 },
            { name: '輕量登山帳篷', cat: '戶外運動', qty: 4, price: 8500 },
            { name: '極輕量碳纖維登山杖', cat: '戶外運動', qty: 12, price: 1800 }
        ];

        let insertSql = items.map((it, idx) => `(${idx + 1}, '${it.name}', '${it.cat}', ${it.qty}, ${it.price})`).join(',\n            ');

        return {
            id: `endless_${randomTicketNum}`,
            chapter: 5,
            difficulty: 4,
            isEndless: true,
            time: timeStr,
            dayPhase: '無限高階挑戰',
            icon: '⚡',
            sceneIcon: '📊',
            sceneName: `全域商業智慧戰情台 · 副本 #${randomTicketNum}`,
            environmentDesc: '資料流滾滾而過，伺服器正在即時計算各品類的最新銷售數據',
            stageBorderColor: '#8b5cf6',
            isEmergency: false,
            npcName: '演算法總監 AI-7',
            npcTitle: '量子數據決策模組',
            npcMoods: {
                idle: { avatar: '🤖💡', status: '即時串流數據監控中...', dialog: `挑戰者！目前系統收到大量即時訂單。請幫我統計各商品分類 (category) 的總營收 (SUM(sales_qty * unit_price))，並篩選出總營收大於 ${targetThreshold} 元的品類！` },
                success: { avatar: '✨🚀', status: '聚合報表生成成功！', dialog: '完美通過！這份動態聚合數據已經同步更新到大盤決策儀表！' },
                fail: { avatar: '⚠️🧐', status: '數值校驗失敗', dialog: `請檢查 GROUP BY category 與 HAVING total_revenue > ${targetThreshold}，並依 total_revenue 降冪排序！` }
            },
            sceneTags: [{ icon: '⚡', label: '動態無限題' }, { icon: '📊', label: 'GROUP BY & HAVING' }],
            realWorldMemo: {
                icon: '📋',
                title: `【動態挑戰 #${randomTicketNum}】品類累積總營收統計單`,
                sourceTag: '演算法動態即時生成',
                narrativeContext: `「即時數據分析需求。請自即時銷售表 (live_sales) 中，依照商品類別 (category) 進行分組，計算各品類總銷售額 (SUM(sales_qty * unit_price) AS total_revenue)，並只保留總營收大於 ${targetThreshold} 元的品類！」`,
                demands: [
                    '資料來源：live_sales 表',
                    '依 category 分組統計總營收：SUM(sales_qty * unit_price) AS total_revenue',
                    `篩選條件：HAVING total_revenue > ${targetThreshold}`,
                    '依照「總營收由大到小 (total_revenue DESC)」排列'
                ]
            },
            tableNameDisplay: 'live_sales (動態即時銷售流水表)',
            columnsDetailed: [
                { name: 'record_id', type: 'INTEGER', desc: '銷售流水號', example: '1, 2, 3' },
                { name: 'product_name', type: 'TEXT', desc: '商品品名', example: '機械鍵盤, 4K電競螢幕' },
                { name: 'category', type: 'TEXT', desc: '商品分類', example: '3C數位, 居家生活' },
                { name: 'sales_qty', type: 'INTEGER', desc: '銷售數量 (件)', example: '15, 6, 8' },
                { name: 'unit_price', type: 'INTEGER', desc: '商品單價 (元)', example: '2500, 12000' }
            ],
            tableInitSql: `
                DROP TABLE IF EXISTS live_sales;
                CREATE TABLE live_sales (record_id INTEGER PRIMARY KEY, product_name TEXT, category TEXT, sales_qty INTEGER, unit_price INTEGER);
                INSERT INTO live_sales VALUES 
                ${insertSql};
            `,
            initialSql: "-- 【無限高階挑戰：GROUP BY + HAVING】請自行編寫完整 SQL 查詢：\n",
            solution: `SELECT category, SUM(sales_qty * unit_price) AS total_revenue FROM live_sales GROUP BY category HAVING total_revenue > ${targetThreshold} ORDER BY total_revenue DESC;`,
            hintKey: `利用 GROUP BY category 搭配 HAVING total_revenue > ${targetThreshold}，並以 ORDER BY total_revenue DESC 排序。`,
            successNarrative: `成功解決動態挑戰 #${randomTicketNum}！累積數據直覺大幅飆升！`
        };
    } else if (chosenType === 'subquery_avg') {
        // 題型 2：子查詢大於平均 (Subquery > AVG)
        const metrics = [
            { name: '支付網關服務 (Payment-Gateway)', latency: Math.floor(Math.random() * 200 + 400) },
            { name: '使用者認證服務 (Auth-Center)', latency: Math.floor(Math.random() * 150 + 100) },
            { name: '商品搜尋微服務 (Search-Core)', latency: Math.floor(Math.random() * 300 + 500) },
            { name: '簡訊推播服務 (SMS-Relay)', latency: Math.floor(Math.random() * 100 + 50) },
            { name: '購物車即時結算 (Cart-Worker)', latency: Math.floor(Math.random() * 250 + 350) }
        ];

        let insertSql = metrics.map((m, idx) => `(${idx + 1}, '${m.name}', ${m.latency})`).join(',\n            ');

        return {
            id: `endless_${randomTicketNum}`,
            chapter: 5,
            difficulty: 4,
            isEndless: true,
            time: timeStr,
            dayPhase: '無限高階挑戰',
            icon: '⚡',
            sceneIcon: '🚨',
            sceneName: `微服務叢集監控中心 · 警報 #${randomTicketNum}`,
            environmentDesc: '分散式微服務叢集負載告警，需要找出回應延遲大於全站平均的慢服務',
            stageBorderColor: '#dc2626',
            isEmergency: true,
            npcName: '架構師 Alex',
            npcTitle: 'SRE 首席工程師',
            npcMoods: {
                idle: { avatar: '👨‍💻⚡', status: '延遲波形圖監控中', dialog: '突發流量衝擊！幫我用子查詢 (Subquery) 撈出回應時間 (latency_ms) 高於「所有微服務平均回應時間」的高延遲服務！' },
                success: { avatar: '🟢🛡️', status: '成功隔離高延遲服務', dialog: '太神速了！高負載服務已自動彈性擴容，系統響應時間恢復正常！' },
                fail: { avatar: '💥😱', status: '叢集吞吐量下滑', dialog: '記得在 WHERE 裡嵌套子查詢：WHERE latency_ms > (SELECT AVG(latency_ms) FROM service_metrics)！' }
            },
            sceneTags: [{ icon: '⚡', label: '動態無限題' }, { icon: '🧠', label: '子查詢 Subquery' }],
            realWorldMemo: {
                icon: '📟',
                title: `【動態挑戰 #${randomTicketNum}】高於平均延遲之慢服務排查單`,
                sourceTag: 'SRE 自動監控系統',
                narrativeContext: '「分散式伺服器效能調優。請從服務監控表 (service_metrics) 中，找出回應延遲 (latency_ms) 高於所有服務平均值 (SELECT AVG(latency_ms) FROM service_metrics) 的紀錄！」',
                demands: [
                    '從 service_metrics 查詢',
                    '篩選條件：latency_ms > (SELECT AVG(latency_ms) FROM service_metrics)',
                    '呈現欄位：service_id, service_name, latency_ms',
                    '依照「延遲由高到低 (latency_ms DESC)」排列'
                ]
            },
            tableNameDisplay: 'service_metrics (微服務延遲監控表)',
            columnsDetailed: [
                { name: 'service_id', type: 'INTEGER', desc: '服務編號', example: '1, 2' },
                { name: 'service_name', type: 'TEXT', desc: '微服務名稱', example: '支付網關服務, 使用者認證服務' },
                { name: 'latency_ms', type: 'INTEGER', desc: '回應延遲 (毫秒)', example: '520, 110, 680' }
            ],
            tableInitSql: `
                DROP TABLE IF EXISTS service_metrics;
                CREATE TABLE service_metrics (service_id INTEGER PRIMARY KEY, service_name TEXT, latency_ms INTEGER);
                INSERT INTO service_metrics VALUES 
                ${insertSql};
            `,
            initialSql: "-- 【無限高階挑戰：子查詢 Subquery】請自行編寫完整查詢：\n",
            solution: "SELECT service_id, service_name, latency_ms FROM service_metrics WHERE latency_ms > (SELECT AVG(latency_ms) FROM service_metrics) ORDER BY latency_ms DESC;",
            hintKey: "利用 WHERE latency_ms > (SELECT AVG(latency_ms) FROM service_metrics)，搭配 ORDER BY latency_ms DESC。",
            successNarrative: `成功解決動態挑戰 #${randomTicketNum}！精準防禦突發流量！`
        };
    } else if (chosenType === 'case_when_pricing') {
        // 題型 3：CASE WHEN 動態標籤分級
        const threshold = (Math.floor(Math.random() * 4) + 5) * 1000; // 5000, 6000, 7000, 8000
        const clients = [
            { name: '台積供應鏈科技', total: 12500 },
            { name: '新創光電工作室', total: 3200 },
            { name: '聯發智能開發', total: 18000 },
            { name: '巷口創意手作', total: 850 },
            { name: '全台連鎖餐飲企業', total: 6800 }
        ];

        let insertSql = clients.map((c, idx) => `(${idx + 1}, '${c.name}', ${c.total})`).join(',\n            ');

        return {
            id: `endless_${randomTicketNum}`,
            chapter: 5,
            difficulty: 4,
            isEndless: true,
            time: timeStr,
            dayPhase: '無限高階挑戰',
            icon: '⚡',
            sceneIcon: '💳',
            sceneName: `VIP 會員風控系統 · 任務 #${randomTicketNum}`,
            environmentDesc: '大數據風控模組正在為各特約企業標註會員等級',
            stageBorderColor: '#0ea5e9',
            isEmergency: false,
            npcName: '風控主管 Rachel',
            npcTitle: 'CRM 策略總監',
            npcMoods: {
                idle: { avatar: '👩‍💼💎', status: '審查客戶消費等級', dialog: `挑戰者！幫我使用 CASE WHEN 將消費總額 (total_spent) 大於等於 ${threshold} 的企業標註為「VIP大客戶」，其餘標註為「一般客戶」，並命名為 client_tier！` },
                success: { avatar: '💎🎉', status: '會員階級判定完成', dialog: '判定精確！VIP 客戶名單已自動同步給大戶專屬客服！' },
                fail: { avatar: '🧐❌', status: '等級標籤判定有誤', dialog: `請確認語法：CASE WHEN total_spent >= ${threshold} THEN 'VIP大客戶' ELSE '一般客戶' END AS client_tier！` }
            },
            sceneTags: [{ icon: '⚡', label: '動態無限題' }, { icon: '🔀', label: 'CASE WHEN' }],
            realWorldMemo: {
                icon: '💼',
                title: `【動態挑戰 #${randomTicketNum}】客戶階級智能分級便簽`,
                sourceTag: 'CRM 自動分群規範',
                narrativeContext: `「客戶滿意度專案。請使用 CASE WHEN 將消費金額 (total_spent) >= ${threshold} 標記為「VIP大客戶」，否則標記為「一般客戶」，並命名欄位為 client_tier！」`,
                demands: [
                    '從客戶消費表 (client_spending) 查詢',
                    `條件分支：CASE WHEN total_spent >= ${threshold} THEN 'VIP大客戶' ELSE '一般客戶' END AS client_tier`,
                    '呈現欄位：client_id, company_name, total_spent, client_tier',
                    '依照「消費額由高到低 (total_spent DESC)」排序'
                ]
            },
            tableNameDisplay: 'client_spending (企業客戶年度消費表)',
            columnsDetailed: [
                { name: 'client_id', type: 'INTEGER', desc: '客戶代號', example: '1, 2' },
                { name: 'company_name', type: 'TEXT', desc: '企業名稱', example: '台積供應鏈科技, 新創光電工作室' },
                { name: 'total_spent', type: 'INTEGER', desc: '累積消費總額 (元)', example: '12500, 3200' },
                { name: 'client_tier', type: 'TEXT', desc: '動態分級標籤', example: 'VIP大客戶, 一般客戶' }
            ],
            tableInitSql: `
                DROP TABLE IF EXISTS client_spending;
                CREATE TABLE client_spending (client_id INTEGER PRIMARY KEY, company_name TEXT, total_spent INTEGER);
                INSERT INTO client_spending VALUES 
                ${insertSql};
            `,
            initialSql: "-- 【無限高階挑戰：CASE WHEN 條件分支】請自行編寫完整查詢：\n",
            solution: `SELECT client_id, company_name, total_spent, CASE WHEN total_spent >= ${threshold} THEN 'VIP大客戶' ELSE '一般客戶' END AS client_tier FROM client_spending ORDER BY total_spent DESC;`,
            hintKey: `利用 CASE WHEN total_spent >= ${threshold} THEN 'VIP大客戶' ELSE '一般客戶' END AS client_tier，並 ORDER BY total_spent DESC。`,
            successNarrative: `成功解決動態挑戰 #${randomTicketNum}！CRM 策略分群圓滿達成！`
        };
    } else {
        // 題型 4：LEFT JOIN 找出未下單者 (IS NULL)
        const users = [
            { uid: 201, name: '冠宇', item: '4K外接螢幕', ordered: false },
            { uid: 202, name: '欣怡', item: '升降桌配件包', ordered: true },
            { uid: 203, name: '家豪', item: '無線充電滑鼠墊', ordered: false },
            { uid: 204, name: '雅婷', item: '人體工學靠墊', ordered: true },
            { uid: 205, name: '建宏', item: '機械鍵盤靜音軸', ordered: false }
        ];

        let cartSql = users.map(u => `(${u.uid}, '${u.name}', '${u.item}')`).join(',\n            ');
        let orderSql = users.filter(u => u.ordered).map((u, idx) => `(${8001 + idx}, ${u.uid}, 'PAID')`).join(',\n            ');

        return {
            id: `endless_${randomTicketNum}`,
            chapter: 5,
            difficulty: 4,
            isEndless: true,
            time: timeStr,
            dayPhase: '無限高階挑戰',
            icon: '⚡',
            sceneIcon: '🛒',
            sceneName: `購物車挽回雷達 · 任務 #${randomTicketNum}`,
            environmentDesc: '未付費購物車掃描中，需要找出有加入購物車但尚未成立訂單的潛在名單',
            stageBorderColor: '#6366f1',
            isEmergency: false,
            npcName: '行銷總監 Kelly',
            npcTitle: '成長黑客 Growth Hacker',
            npcMoods: {
                idle: { avatar: '👩‍💼🛒', status: '漏斗轉化率分析中', dialog: '晚上推播衝刺！幫我使用 c LEFT JOIN orders o ON c.user_id = o.user_id，找出有加車但 order_id 為 NULL 的流失名單！' },
                success: { avatar: '🎁📲', status: '限時優惠券推播完畢', dialog: '幹得漂亮！未下單名單精準抓出，召回優惠券已一鍵發送！' },
                fail: { avatar: '🧐🛒', status: '關聯比對有誤', dialog: '記得要用 LEFT JOIN 並且在 WHERE 加上 o.order_id IS NULL 來排除已下單的用戶喔！' }
            },
            sceneTags: [{ icon: '⚡', label: '動態無限題' }, { icon: '🔗', label: 'LEFT JOIN & IS NULL' }],
            realWorldMemo: {
                icon: '🛍️',
                title: `【動態挑戰 #${randomTicketNum}】未下單購物車顧客精準召回單`,
                sourceTag: '行銷自動化腳本',
                narrativeContext: '「購物車挽回計劃。請使用 LEFT JOIN 關聯購物車 (cart_records c) 與訂單 (completed_orders o)，篩選出尚未完成訂單 (o.order_id IS NULL) 的顧客清單！」',
                demands: [
                    '從 cart_records c LEFT JOIN completed_orders o ON c.user_id = o.user_id',
                    '篩選條件：o.order_id IS NULL',
                    '呈現欄位：c.user_id, c.user_name, c.item_name',
                    '依照「用戶編號由小到大 (c.user_id ASC)」排序'
                ]
            },
            tableNameDisplay: 'cart_records (購物車) & completed_orders (已下單)',
            columnsDetailed: [
                { name: 'c.user_id', type: 'INTEGER', desc: '用戶編號', example: '201, 202' },
                { name: 'c.user_name', type: 'TEXT', desc: '用戶姓名', example: '冠宇, 欣怡' },
                { name: 'c.item_name', type: 'TEXT', desc: '商品品名', example: '4K外接螢幕, 人體工學靠墊' },
                { name: 'o.order_id', type: 'INTEGER', desc: '訂單代號 (未下單為NULL)', example: '8001, NULL' }
            ],
            tableInitSql: `
                DROP TABLE IF EXISTS cart_records;
                CREATE TABLE cart_records (user_id INTEGER PRIMARY KEY, user_name TEXT, item_name TEXT);
                INSERT INTO cart_records VALUES 
                ${cartSql};

                DROP TABLE IF EXISTS completed_orders;
                CREATE TABLE completed_orders (order_id INTEGER PRIMARY KEY, user_id INTEGER, status TEXT);
                INSERT INTO completed_orders VALUES 
                ${orderSql};
            `,
            initialSql: "-- 【無限高階挑戰：LEFT JOIN 找出缺漏 (IS NULL)】請自行編寫完整查詢：\n",
            solution: "SELECT c.user_id, c.user_name, c.item_name FROM cart_records c LEFT JOIN completed_orders o ON c.user_id = o.user_id WHERE o.order_id IS NULL ORDER BY c.user_id ASC;",
            hintKey: "利用 c LEFT JOIN completed_orders o ON c.user_id = o.user_id WHERE o.order_id IS NULL，搭配 ORDER BY c.user_id ASC。",
            successNarrative: `成功解決動態挑戰 #${randomTicketNum}！挽回流失客戶超有成就感！`
        };
    }
};


// =========================================================================
// 🤖 Google Gemini 官方生成式 AI 即時出題引擎 (100% 宇宙無限情境)
// =========================================================================
window.callGeminiToGenerateLevel = async function(apiKey, options = {}) {
    if (!apiKey || !apiKey.trim()) {
        throw new Error("請先輸入您的 Google Gemini API Key 才能啟動 AI 智能出題喔！");
    }

    const difficulty = options.difficulty || 3;
    const customPrompt = options.theme || "日常生活或職場數據分析";

    let difficultyGuide = "";
    if (difficulty === 1) {
        difficultyGuide = "難度 ⭐ (入門)：單一資料表查詢，著重 SELECT 欄位、WHERE 數值或字串條件篩選、ORDER BY 排序與 LIMIT。";
    } else if (difficulty === 2) {
        difficultyGuide = "難度 ⭐⭐ (進階)：單表或雙表查詢，著重 IN、BETWEEN、LIKE 模糊搜尋、COUNT(*) 計數、DISTINCT 去重。";
    } else if (difficulty === 3) {
        difficultyGuide = "難度 ⭐⭐⭐ (中高階)：著重 SUM、AVG、GROUP BY 分組與 HAVING 條件過濾，或兩張表格的 INNER JOIN 關聯。";
    } else {
        difficultyGuide = "難度 ⭐⭐⭐⭐ (專家級)：著重子查詢 Subquery (例如 > (SELECT AVG...))、LEFT JOIN 排除找缺漏 (IS NULL)、或是 CASE WHEN 條件分級標註。";
    }

    const systemPrompt = `
你是一位世界級的「SQL 互動學習 RPG 遊戲關卡總策劃師」。
請根據玩家提供的主題與難度，動態構思一個「完全原創、真實有趣、充滿細節」的日常生活或職場情境題目！

【玩家指定需求】：
- 難度等級：${difficultyGuide}
- 情境主題靈感：${customPrompt}

【嚴格的設計規範】：
1. 嚴格遵守 SQLite 3 語法：
   - 產出的 SQL DDL (tableInitSql) 必須完全相容 SQLite（DROP TABLE IF EXISTS ...; CREATE TABLE ...; INSERT INTO ...;）。
   - 請插入 5~10 筆生動的真實測試資料。
2. 自然語言交辦便簽 (realWorldMemo)：
   - narrativeContext 與 demands 必須使用「真實人類的生活/職場自然語言」（如主管或朋友口頭交辦的語氣）。
   - 絕對禁止直接洩漏任何 SQL 代碼或語法關鍵字（嚴禁出現 SELECT、WHERE、JOIN、GROUP BY 等字眼）！讓玩家自行思考轉化為 SQL！
3. 標準答案 (solution)：
   - 必須是簡潔、標準、可被 SQLite 成功執行的 SQL 查詢語法。
   - 執行的結果必須能撈出 1 筆以上的有效資料列。
4. 欄位定義 (columnsDetailed)：
   - 提供表格中各欄位的名稱、SQLite型態 (TEXT/INTEGER/REAL)、中文意義與範例值。
5. 角色與情境：
   - 請創作一位生動的 NPC（姓名、職稱、待機對話、成功對話、失敗對話）。
   - 請提供符合情境的 Emoji (sceneIcon) 與氛圍描述。

請直接回傳純 JSON 格式（不要包含任何 markdown 標籤或反引號），結構如下：
{
  "sceneName": "場景名稱 (如: 台北市立動物園 · 大貓熊保育館)",
  "sceneIcon": "🐼",
  "time": "14:30",
  "dayPhase": "午後巡檢",
  "environmentDesc": "生動的環境氛圍描述 (如: 展場傳來遊客歡呼聲，保育員正在秤量今日箭竹消耗量)",
  "stageBorderColor": "#10b981",
  "isEmergency": false,
  "npcName": "陳保育長",
  "npcTitle": "大貓熊專任營養師",
  "npcMoods": {
    "idle": { "avatar": "🐼🧑‍🔬", "status": "記錄飲食攝取量中...", "dialog": "早安小安！今天的營養報表幫我整理一下吧！" },
    "success": { "avatar": "✨🥰", "status": "圓寶開心啃竹子", dialog: "太精準了！這份數據完全符合生長指標！" },
    "fail": { "avatar": "🧐🌿", "status": "檢查秤重表抓頭", dialog: "數據好像有點出入喔？檢查一下篩選條件吧！" }
  },
  "sceneTags": [
    { "icon": "🎋", "label": "箭竹重量" },
    { "icon": "📊", "label": "營養指標" }
  ],
  "realWorldMemo": {
    "icon": "📝",
    "title": "大貓熊主食攝取即時稽核便簽",
    "sourceTag": "動物園即時手帳",
    "narrativeContext": "完全自然語言的生活委託說明（不洩漏 SQL 代碼）",
    "demands": [
      "自然語言需求點 1",
      "自然語言需求點 2",
      "排序或篩選規則"
    ]
  },
  "tableNameDisplay": "表格名稱與中文說明 (如: panda_meals (大貓熊進食紀錄表))",
  "columnsDetailed": [
    { "name": "meal_id", "type": "INTEGER", "desc": "紀錄流水編號", "example": "1, 2" },
    { "name": "food_name", "type": "TEXT", "desc": "飼料或竹種品名", "example": "特選黃金箭竹" }
  ],
  "tableInitSql": "DROP TABLE IF EXISTS panda_meals; CREATE TABLE panda_meals (...); INSERT INTO panda_meals VALUES (...);",
  "initialSql": "-- 請根據上方便簽需求自行撰寫完整 SQL 語法：\\n",
  "solution": "SELECT ... FROM ...;",
  "hintKey": "解題思路概念說明 (如: 使用 WHERE 搭配 ORDER BY DESC)",
  "successNarrative": "通關後的生活成功回饋描述"
}
`;

    // 呼叫 Google 官方 Gemini 1.5 Flash API
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${encodeURIComponent(apiKey.trim())}`;
    
    const requestPayload = {
        contents: [{
            parts: [{ text: systemPrompt }]
        }],
        generationConfig: {
            temperature: 0.85,
            responseMimeType: "application/json"
        }
    };

    const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestPayload)
    });

    if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        const errMsg = errJson.error ? errJson.error.message : response.statusText;
        throw new Error(`Gemini API 呼叫失敗 (${response.status}): ${errMsg}`);
    }

    const data = await response.json();
    const candidate = data.candidates && data.candidates[0];
    if (!candidate || !candidate.content || !candidate.content.parts || !candidate.content.parts[0]) {
        throw new Error("Gemini 回傳格式異常，未收到文字內容。");
    }

    let rawJsonText = candidate.content.parts[0].text.trim();
    // 容錯防護：去除可能包裹的 markdown 三反引號
    if (rawJsonText.startsWith("```json")) {
        rawJsonText = rawJsonText.substring(7);
    } else if (rawJsonText.startsWith("```")) {
        rawJsonText = rawJsonText.substring(3);
    }
    if (rawJsonText.endsWith("```")) {
        rawJsonText = rawJsonText.substring(0, rawJsonText.length - 3);
    }
    rawJsonText = rawJsonText.trim();

    const parsedLevel = JSON.parse(rawJsonText);

    // 賦予唯一識別 ID 與 AI 標籤
    const randomUid = Math.floor(1000 + Math.random() * 9000);
    parsedLevel.id = `ai_gen_${randomUid}`;
    parsedLevel.chapter = 99;
    parsedLevel.difficulty = difficulty;
    parsedLevel.isAiGenerated = true;
    parsedLevel.isEndless = true;

    return parsedLevel;
};
