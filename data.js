/**
 * ============================================================================
 * 港澳信義會慕德中學 — 國民教育全方位學習活動資料檔 (data.js)
 * ============================================================================
 * 【老師修改指南】
 * 如需日後修改文字或增刪內容，只需直接編輯本檔案內對應項目的文字，儲存後重新整理 index.html 即可生效：
 *   - title      ：活動名稱
 *   - date       ：活動日期
 *   - category   ：活動分類（用於篩選按鈕）
 *   - location   ：地點／對象（可自由增改）
 *   - intro      ：活動介紹（可按需要增刪段落）
 *   - photos     ：照片路徑清單（每項 2–6 張，對應 images/ 資料夾內的 .jpg 檔案）
 *   - reflections：學生反思與感想（僅「交流團」部分設有此欄，可增刪或微調文字）
 * ============================================================================
 */

window.NE_ACTIVITIES_DATA = {
  schoolName: "港澳信義會慕德中學",
  schoolNameEn: "HKMLC Queen Maud Secondary School",
  pageTitle: "國民教育全方位學習活動記錄",
  heroSubtitle: "知行合一 · 情繫家國",
  heroIntro:
    "本校致力透過多元化的全方位學習經歷，把國民教育與中華文化傳承融入日常校園生活與境內外實地考察。由內地姊妹學校交流、公民科實地考察，以至校本傳統節慶、非物質文化遺產工作坊、國家安全展覽廳參觀及專題講座，讓同學在親身體驗中擴闊視野、厚植家國情懷，培養正向價值觀與國民身份認同。",

  /* ==========================================================================
   * 第一部分：內地交流及考察團（設活動照片、活動介紹、學生反思與感想）
   * ========================================================================== */
  tours: [
    {
      id: "tour-zhaoqing-2026",
      date: "2026年11月12–13日",
      academicYear: "2026–2027年度",
      tag: "公民科內地考察",
      title: "中五級肇慶自然生態及文化保育內地考察團",
      location: "廣東肇慶 · 中五級同學",
      intro:
        "本校中五級同學前往粵港澳大灣區西岸名城肇慶，展開為期兩日的自然生態與文化保育考察。同學先後走訪七星岩景區與千年摩崖石刻、宋城牆遺址、肇慶市博物館及紫荊西堤文創街區，實地探究當地如何在推動文旅融合與老城活化的同時，嚴格守護自然生態與歷史文物。行程亦安排到訪肇慶鼎湖中學，參與「粵港同心，西江潤情」歡迎儀式及醒獅交流，深化兩地青年情誼，讓同學從實踐中認識大灣區綠色轉型與國家文化安全的重要性。",
      photos: [
        "images/tour-zhaoqing-2026/01.jpg",
        "images/tour-zhaoqing-2026/02.jpg",
        "images/tour-zhaoqing-2026/03.jpg",
        "images/tour-zhaoqing-2026/04.jpg",
        "images/tour-zhaoqing-2026/05.jpg",
        "images/tour-zhaoqing-2026/06.jpg"
      ],
      reflections: [
        {
          student: "5K 周君麟",
          topic: "保育與發展並行不悖",
          excerpt:
            "七星岩喀斯特峰林與千年摩崖石刻令我最難忘，當地透過科學監測、修繕加固及規範遊覽路線，成功落實「合理利用、加強管理」；而在紫荊西堤文創街區，我亦體會到「保留特色＋創新營運」如何讓老城區煥發新生命。實地考察讓我跳出書本，親眼見證保育與發展並非零和遊戲，文化傳承與生態保護更是每位公民應有的責任。"
        },
        {
          student: "5W 洪曉鋒",
          topic: "漫步宋城牆，感受古城新生",
          excerpt:
            "踏上保存完好的肇慶宋城牆，青磚古道與現代城景交相輝映，讓我真切感受到千年歷史與當代生活的和諧共存。城牆旁結合「宋韻市集」與文旅活動，既完整保留古城風貌，又為社區注入新活力。這次考察讓我明白，歷史保育不應只把古蹟封存，而是要透過妥善規劃讓市民和年輕一代走近歷史、承傳文化。"
        },
        {
          student: "5W 石晞程",
          topic: "千年石刻與粵港情誼",
          excerpt:
            "在七星岩景區近距離欣賞歷代文人留下的摩崖石刻，石壁上蒼勁的題刻與湖光山色融為一體，令我深感中華文化的深厚底蘊，亦佩服當地在推動生態旅遊與文物保護上的細心平衡。此外，在肇慶鼎湖中學與當地同學交流互動、欣賞精彩醒獅表演，更拉近了粵港青年的距離，是一次非常難忘的學習體驗。"
        }
      ]
    },
    {
      id: "tour-xiamen-2026",
      date: "2026年3月30日",
      academicYear: "2025–2026年度",
      tag: "姊妹學校交流",
      title: "廈門姊妹學校交流團",
      location: "福建廈門、漳州 · 各級同學",
      intro:
        "本校師生遠赴福建展開三天兩夜的文化考察與姊妹學校交流之旅。同學先後踏足世界文化遺產漳州大地土樓群（二宜樓、南陽樓、東陽樓），驚嘆客家人聚族而居的建築智慧；隨後到訪姊妹學校福建省同安第一中學，參觀百年校史館、體驗傳統書法課，並進行熱血沸騰的籃球友誼賽，以球會友、增進情誼。此外，同學更獲安排參觀校友曹師兄在當地創辦的現代化廠房，近距離了解製造業流水線運作與企業家奮鬥歷程，並漫步鼓浪嶼、環島路及沙坡尾文創區，全方位領略閩南歷史底蘊與海濱城市活力。",
      photos: [
        "images/tour-xiamen-2026/01.jpg",
        "images/tour-xiamen-2026/02.jpg",
        "images/tour-xiamen-2026/03.jpg",
        "images/tour-xiamen-2026/04.jpg",
        "images/tour-xiamen-2026/05.jpg",
        "images/tour-xiamen-2026/06.jpg"
      ],
      reflections: [
        {
          student: "4K 鄭以晴",
          topic: "閩南古韻與校際友誼",
          excerpt:
            "參訪大地土樓群時，我親身見證古代建築「天人合一」的智慧，對客家文化有了立體認知。在同安一中與師生一同體驗書法、切磋球技，讓我感受到比輸贏更珍貴的友誼；隨後踏足鼓浪嶼與沙坡尾，更體會到中西文化交融與海濱城市的規劃巧思，大大拓寬了我的視野。"
        },
        {
          student: "4T 何茵蕎",
          topic: "踏實創業的啟發",
          excerpt:
            "除了土樓的厚重歷史與同安一中的學術氛圍外，最令我震撼的是參觀校友曹師兄的工廠。看著一件看似日常的產品背後蘊含如此嚴謹的品質管控與技術投入，我深深佩服師兄創業的決心，亦激勵我在未來學習與工作上要腳踏實地、勇往直前。"
        },
        {
          student: "5T 劉紫瀅",
          topic: "看到的是風景，記住的是人情",
          excerpt:
            "幾日行程中最深刻的不單是壯觀的土樓與熱鬧的鼓浪嶼夜市，更是與大家並肩經歷的時刻。在同安一中籃球賽場邊，打氣聲此起彼落，賽後當地女同學熱情主動與我們暢談兩地校園生活，真摯的笑容拉近了彼此距離，成為此行最溫暖的回憶。"
        }
      ]
    },
    {
      id: "tour-chengdu-2026",
      date: "2026年3月28日",
      academicYear: "2025–2026年度",
      tag: "語言及文化研習",
      title: "成都普通話研習及中華文化探索之旅",
      location: "四川成都、都江堰 · 各級同學",
      intro:
        "是次四川成都研習團將沉浸式普通話學習與巴蜀文化探索深度融合。同學走進都江堰市青城山高級中學與當地師生對談交流，並在中國大熊貓保護研究中心擔任一日志工，在真實語境中自信運用普通話溝通。文化考察方面，同學先後參訪千年水利奇蹟都江堰、武侯祠、杜甫草堂、錦里古街及寬窄巷子，又於成都川菜博物館親手烹調傳統川菜，並在蜀風雅韻觀賞川劇變臉、體驗臉譜繪畫與手影等非物質文化遺產技藝，切身感受「天府之國」的深厚底蘊。",
      photos: [
        "images/tour-chengdu-2026/01.jpg",
        "images/tour-chengdu-2026/02.jpg",
        "images/tour-chengdu-2026/03.jpg",
        "images/tour-chengdu-2026/04.jpg",
        "images/tour-chengdu-2026/05.jpg",
        "images/tour-chengdu-2026/06.jpg"
      ],
      reflections: [
        {
          student: "5W 黃彥熹",
          topic: "語言是探索文化的鑰匙",
          excerpt:
            "無論在青城山高級中學與當地同學熱烈討論，還是在川菜博物館向師傅請教烹調竅門，我都克服了膽怯，普通話成了我探索成都的鑰匙。在大熊貓基地清理竹葉讓我明白保育的嚴謹，走過都江堰魚嘴更驚嘆古人「道法自然」的智慧，令中華文化不再只是書本文字，而是可觸可感的溫度。"
        },
        {
          student: "4K 張景泓",
          topic: "讀萬卷書不如行萬里路",
          excerpt:
            "沉浸式的普通話環境將課堂發音練習轉化為生動的日常實踐，從最初緊張結巴到後來流暢表達，我明白語言正是拉近人與人距離的橋樑。走訪武侯祠、杜甫草堂與錦里古街，感受巴蜀歷史厚重與成都人從容包容的生活哲學，讓我深刻體會語言與文化密不可分。"
        },
        {
          student: "4P 吳穎恩",
          topic: "雙向交流拓闊視野",
          excerpt:
            "在青城山高級中學交流時，我們互相分享上課時間、選科方式與校園生活，既鍛鍊了普通話聽說與即時反應能力，也讓我認識到兩地教育文化異同並結交了新朋友。親手繪製臉譜、欣賞川劇變臉與製作川菜的體驗，更讓我深深著迷於中華傳統藝粹。"
        }
      ]
    },
    {
      id: "tour-guangzhou-2025",
      date: "2025年11月6日",
      academicYear: "2025–2026年度",
      tag: "公民科內地考察",
      title: "中五級廣州歷史文化保育內地考察團",
      location: "廣東廣州 · 中五級同學",
      intro:
        "本校中五級同學前赴嶺南文化重鎮廣州，圍繞歷史文化保育與鄉村振興展開深度考察。同學先後走進鄉豐·耕讀里研學實踐教育基地，赤腳下田體驗挖蓮藕及認識科技化藍莓種植，體悟糧食安全與耕讀文化內涵；走訪增城瓜嶺古村與增城區規劃館，了解古建築修復、非遺傳承與現代產業如何協同推動鄉村振興；並參觀孫中山大元帥府紀念館及沙面建築群，緬懷近代革命先賢「天下為公」的精神，反思國家由弱轉強的歷史變遷與大灣區青年發展機遇。",
      photos: [
        "images/tour-guangzhou-2025/01.jpg",
        "images/tour-guangzhou-2025/02.jpg",
        "images/tour-guangzhou-2025/03.jpg",
        "images/tour-guangzhou-2025/04.jpg",
        "images/tour-guangzhou-2025/05.jpg",
        "images/tour-guangzhou-2025/06.jpg"
      ],
      reflections: [
        {
          student: "5K 李婕妤",
          topic: "傳統與現代和諧共融",
          excerpt:
            "瓜嶺村將明清古建築、非遺工坊與現代文旅空間巧妙融合，讓我明白鄉村振興不單是硬件建設，更是文化傳承與產業升級的雙贏。在孫中山大元帥府紀念館，我深刻感受到先賢無私奉獻、以民為本的愛國情懷，體會到發展與保育相輔相成，青年一代應積極為社會可持續發展出力。"
        },
        {
          student: "5T 李晉祺",
          topic: "守正創新的嶺南畫卷",
          excerpt:
            "在耕讀里赤腳踏進泥濘親手挖掘蓮藕，真切體會到「汗滴禾下土」與盤中餐的來之不易。而在增城，千年荔枝林與5G智慧農場相映成趣，傳統絲苗米與現代汽車製造並行不悖，生動展現了中華文化「守正創新」的生命力。"
        },
        {
          student: "5W 張凱喬",
          topic: "放下偏見，把握大灣區舞台",
          excerpt:
            "走過沙面修舊如舊的歷史建築，見證國家日趨強大並把昔日歷史轉化為文化資產，讓我更體會維護國家安全的重要。這次考察徹底打破了我對內地的刻板印象，促使我主動精進普通話、了解國家發展理念，裝備自己把握大灣區的廣闊機遇。"
        }
      ]
    }
  ],

  /* ==========================================================================
   * 第二部分：校本活動、工作坊、參觀及專題講座（設活動照片、活動介紹）
   * ========================================================================== */
  activities: [
    {
      id: "act-martial-arts-2026",
      date: "2026年11月16日",
      category: "專題講座與分享",
      title: "中國武術分享講座",
      intro:
        "本校邀請資深武術導師蒞校主講中國武術文化，從傳統武術的歷史淵源、流派特色談到「止戈為武、尊師重道」的武德修養。嘉賓於禮堂即席示範剛柔並濟的拳術與套路，並邀請同學上台互動體驗基本功架，讓師生近距離領略中華武術的力與美，領會強身健體與修心養性並重的傳統智慧。",
      photos: [
        "images/act-martial-arts-2026/01.jpg",
        "images/act-martial-arts-2026/02.jpg",
        "images/act-martial-arts-2026/03.jpg",
        "images/act-martial-arts-2026/04.jpg",
        "images/act-martial-arts-2026/05.jpg",
        "images/act-martial-arts-2026/06.jpg"
      ]
    },
    {
      id: "act-cyber-law-2026",
      date: "2026年10月8日",
      category: "國安、守法與歷史",
      title: "週會講座——網絡審判與守法意識",
      intro:
        "面對資訊發達的數碼時代，本校舉辦「網絡審判與守法意識」週會專題講座，剖析網上言論、起底行為、資訊查證及網絡欺凌等常見情境的法律責任。講座引導同學建立理性批判思維與數碼素養，明白網絡世界並非「法外之地」，從日常做起尊重他人私隱、維護網絡安全與法治精神。",
      photos: [
        "images/act-cyber-law-2026/01.jpg",
        "images/act-cyber-law-2026/02.jpg",
        "images/act-cyber-law-2026/03.jpg"
      ]
    },
    {
      id: "act-lion-dance-2026",
      date: "2026年9月29日",
      category: "中華文化與節慶",
      title: "中華文化週會——醒獅藝術欣賞與體驗",
      intro:
        "鑼鼓聲起，瑞獅騰躍！本校舉辦以醒獅為主題的中華文化週會，由專業龍獅團隊介紹南獅文化歷史、獅頭工藝、採青寓意及鼓樂節奏，並獻上精彩絕倫的醒獅表演。同學更獲邀親身嘗試舞動獅頭及敲擊大鼓，在熱烈掌聲中感受嶺南傳統民俗的昂揚氣勢與團隊默契。",
      photos: [
        "images/act-lion-dance-2026/01.jpg",
        "images/act-lion-dance-2026/02.jpg",
        "images/act-lion-dance-2026/03.jpg",
        "images/act-lion-dance-2026/04.jpg",
        "images/act-lion-dance-2026/05.jpg",
        "images/act-lion-dance-2026/06.jpg"
      ]
    },
    {
      id: "act-ns-gallery-sep-2026",
      date: "2026年9月24日",
      category: "國安、守法與歷史",
      title: "參觀國家安全展覽廳（2026–2027年度）",
      intro:
        "新學年伊始，本校再度組織同學前往位於尖沙咀香港歷史博物館的國家安全展覽廳參觀學習。透過專業導賞、歷史文物及互動多媒體展區，同學深入認識「總體國家安全觀」的二十個重點領域、香港維護國家安全的憲制責任，以及國家在航天與科技領域的卓越成就，進一步鞏固國安意識。",
      photos: [
        "images/act-ns-gallery-sep-2026/01.jpg",
        "images/act-ns-gallery-sep-2026/02.jpg",
        "images/act-ns-gallery-sep-2026/03.jpg"
      ]
    },
    {
      id: "act-midautumn-2026",
      date: "2026年9月24日",
      category: "中華文化與節慶",
      title: "2026 家好月圓慶中秋",
      intro:
        "花好月圓人團圓。本校於中秋佳節前夕舉辦「家好月圓慶中秋」校園節慶活動，校園張燈結綵、洋溢濃厚節日氣氛。活動設有猜燈謎、傳統花燈製作、節慶攤位遊戲及美食品嚐等環節，讓師生在歡聲笑語中感受中華傳統佳節的團圓意涵與文化雅趣，凝聚慕德大家庭情誼。",
      photos: [
        "images/act-midautumn-2026/01.jpg",
        "images/act-midautumn-2026/02.jpg",
        "images/act-midautumn-2026/03.jpg",
        "images/act-midautumn-2026/04.jpg",
        "images/act-midautumn-2026/05.jpg",
        "images/act-midautumn-2026/06.jpg"
      ]
    },
    {
      id: "act-ns-gallery-jul-2026",
      date: "2026年7月9日",
      category: "國安、守法與歷史",
      title: "參觀國家安全展覽廳（試後活動）",
      intro:
        "本校於試後活動期間安排同學參觀香港特區首個常設國家安全專題展覽廳。同學細心觀賞開國大典油畫複製品、月球土壤樣本及長征火箭模型等珍貴展品，並積極參與互動問答與影院體驗，從歷史、法制與科技多角度理解維護國家安全與香港繁榮穩定的密不可分。",
      photos: [
        "images/act-ns-gallery-jul-2026/01.jpg",
        "images/act-ns-gallery-jul-2026/02.jpg",
        "images/act-ns-gallery-jul-2026/03.jpg",
        "images/act-ns-gallery-jul-2026/04.jpg",
        "images/act-ns-gallery-jul-2026/05.jpg"
      ]
    },
    {
      id: "act-ich-workshop-2026",
      date: "2026年4月24日",
      category: "工作坊與體驗",
      title: "全方位學習日——非物質文化遺產工作坊",
      intro:
        "配合全方位學習日，本校舉辦多項非物質文化遺產體驗工作坊，包括傳統麵塑（捏麵人）及紙藝手工製作等。在導師細心指導下，同學全情投入揉捏塑形、巧手剪貼，創作出栩栩如生的傳統人物造型與吉祥飾品，透過雙手觸摸民間工藝溫度，培養欣賞與傳承非遺文化的自覺。",
      photos: [
        "images/act-ich-workshop-2026/01.jpg",
        "images/act-ich-workshop-2026/02.jpg",
        "images/act-ich-workshop-2026/03.jpg",
        "images/act-ich-workshop-2026/04.jpg",
        "images/act-ich-workshop-2026/05.jpg",
        "images/act-ich-workshop-2026/06.jpg"
      ]
    },
    {
      id: "act-life-death-2026",
      date: "2026年4月18日",
      category: "工作坊與體驗",
      title: "宗教科「吾生．悟死」生死探索之旅",
      intro:
        "宗教科帶領同學走出課室，展開「吾生．悟死」本地歷史文化與生命教育探索之旅。透過實地走訪傳統廟宇與本地歷史古蹟，聆聽導賞員講解中國民間對生死禮俗、慎終追遠及行善積德的文化觀念，引導同學以開放而敬畏的心態思考生命價值，學會珍惜當下、關愛身邊人。",
      photos: [
        "images/act-life-death-2026/01.jpg",
        "images/act-life-death-2026/02.jpg",
        "images/act-life-death-2026/03.jpg",
        "images/act-life-death-2026/04.jpg",
        "images/act-life-death-2026/05.jpg"
      ]
    },
    {
      id: "act-wedding-2026",
      date: "2026年3月13日",
      category: "中華文化與節慶",
      title: "學術週週會——中國傳統婚禮文化",
      intro:
        "本校於學術週週會中呈獻「中國傳統婚禮」專題分享與情境展演，生動介紹「三書六禮」、過大禮、上頭、敬茶及鳳冠霞帔等傳統婚嫁儀軌與吉祥寓意。師生一同細味禮儀背後敬重長輩、珍視婚姻與重視家庭倫理的中華文化核心價值，現場氣氛熱鬧而富教育意義。",
      photos: [
        "images/act-wedding-2026/01.jpg",
        "images/act-wedding-2026/02.jpg",
        "images/act-wedding-2026/03.jpg",
        "images/act-wedding-2026/04.jpg",
        "images/act-wedding-2026/05.jpg",
        "images/act-wedding-2026/06.jpg"
      ]
    },
    {
      id: "act-cny-hanfu-2026",
      date: "2026年2月13日",
      category: "中華文化與節慶",
      title: "年宵義賣及華服日",
      intro:
        "歲晚迎春之際，本校舉辦「年宵義賣及華服日」，鼓勵師生身穿典雅華服及傳統賀年服飾回校，展現中華服飾之美。校園內同時設有多個由同學策劃的年宵義賣攤位，售賣手寫揮春、賀年文創及特色小食，既弘揚傳統農曆新年習俗，亦將籌得善款回饋社會，實踐關愛共融。",
      photos: [
        "images/act-cny-hanfu-2026/01.jpg",
        "images/act-cny-hanfu-2026/02.jpg",
        "images/act-cny-hanfu-2026/03.jpg",
        "images/act-cny-hanfu-2026/04.jpg",
        "images/act-cny-hanfu-2026/05.jpg",
        "images/act-cny-hanfu-2026/06.jpg"
      ]
    },
    {
      id: "act-masterchef-2026",
      date: "2026年2月9日",
      category: "中華文化與節慶",
      title: "學生會 QM 廚神大賽——弘揚孝道",
      intro:
        "「百善孝為先。」學生會以「弘揚孝道」為主題舉辦 QM 廚神大賽，參賽隊伍用心構思並親手烹調滿載心意的家常與創意菜式，向摯愛家人致意。同學在切磋廚藝、發揮團隊協作的同時，切身體會長輩日常持家煮食的辛勞，以行動傳承敬老愛親的中華傳統美德。",
      photos: [
        "images/act-masterchef-2026/01.jpg",
        "images/act-masterchef-2026/02.jpg",
        "images/act-masterchef-2026/03.jpg",
        "images/act-masterchef-2026/04.jpg",
        "images/act-masterchef-2026/05.jpg",
        "images/act-masterchef-2026/06.jpg"
      ]
    },
    {
      id: "act-narcissus-2026",
      date: "2026年1月23日",
      category: "工作坊與體驗",
      title: "家教會賀年水仙雕刻工作坊",
      intro:
        "農曆新年前夕，家長教師會舉辦「賀年水仙工作坊」，讓家長、同學與老師聚首一堂，學習中國傳統水仙雕刻與養護技藝。在導師講解下，參加者細心為水仙球莖去皮開鱗、修葉塑形，期盼新春佳節花開富貴、清香滿室，既傳承歲朝清供的嶺南年俗，亦增進家校與親子情誼。",
      photos: [
        "images/act-narcissus-2026/01.jpg",
        "images/act-narcissus-2026/02.jpg",
        "images/act-narcissus-2026/03.jpg",
        "images/act-narcissus-2026/04.jpg",
        "images/act-narcissus-2026/05.jpg"
      ]
    },
    {
      id: "act-midautumn-2025",
      date: "2025年10月6日",
      category: "中華文化與節慶",
      title: "2025 家好月圓慶中秋",
      intro:
        "本校於2025年中秋節舉行「家好月圓慶中秋」文化活動，透過趣味猜燈謎、手作花燈及傳統遊戲，讓同學在輕鬆愉快的校園氛圍中重溫中秋典故與詩詞雅韻，加深對中國傳統節慶文化的認識與熱愛，共度溫馨難忘的佳節時光。",
      photos: [
        "images/act-midautumn-2025/01.jpg",
        "images/act-midautumn-2025/02.jpg",
        "images/act-midautumn-2025/03.jpg",
        "images/act-midautumn-2025/04.jpg",
        "images/act-midautumn-2025/05.jpg",
        "images/act-midautumn-2025/06.jpg"
      ]
    },
    {
      id: "act-parade-80th-2025",
      date: "2025年9月3日",
      category: "國安、守法與歷史",
      title: "觀看「紀念中國人民抗日戰爭暨世界反法西斯戰爭勝利80周年大會」閱兵儀式",
      intro:
        "2025年9月3日乃中國人民抗日戰爭暨世界反法西斯戰爭勝利80周年紀念日。本校安排師生同步觀看紀念大會及盛大閱兵儀式直播，讓同學緬懷先烈保家衛國的犧牲奉獻，深刻體會和平得來不易，同時見證國家現代化國防建設的威武風采，激發民族自豪感與維護和平的使命擔當。",
      photos: [
        "images/act-parade-80th-2025/01.jpg",
        "images/act-parade-80th-2025/02.jpg",
        "images/act-parade-80th-2025/03.jpg",
        "images/act-parade-80th-2025/04.jpg",
        "images/act-parade-80th-2025/05.jpg",
        "images/act-parade-80th-2025/06.jpg"
      ]
    },
    {
      id: "act-chinese-music-2025",
      date: "2025年度",
      category: "專題講座與分享",
      title: "中樂分享及導賞活動",
      intro:
        "本校邀請中樂演奏家蒞校主持「中樂分享」導賞活動，深入淺出地介紹「吹、拉、彈、打」四大類中國傳統樂器（如琵琶、古箏、二胡、嗩吶、笛子及中式敲擊樂）的構造特色與音色韻味，並結合現場演奏示範，帶領同學走進絲竹管弦的藝術殿堂，細賞中華音樂之美。",
      photos: [
        "images/act-chinese-music-2025/01.jpg",
        "images/act-chinese-music-2025/02.jpg",
        "images/act-chinese-music-2025/03.jpg",
        "images/act-chinese-music-2025/04.jpg",
        "images/act-chinese-music-2025/05.jpg",
        "images/act-chinese-music-2025/06.jpg"
      ]
    }
  ]
};
