/**
 * ============================================================================
 * 港澳信義會慕德中學 — 國民教育全方位學習活動資料檔 (data.js)
 * ============================================================================
 * 【老師修改指南】
 * 如需日後修改文字或增刪內容，只需直接編輯本檔案內對應項目的文字，儲存後重新整理 index.html 即可生效：
 *   - title       ：活動名稱
 *   - date        ：活動日期（顯示文字）
 *   - sortDate    ：排序用標準日期（YYYY-MM-DD，用於按年度及時間先後排序）
 *   - academicYear：學年度（如「2026–2027年度」、「2025–2026年度」、「2024–2025年度」、「2023–2024年度」）
 *   - category    ：活動分類（用於第二部分篩選按鈕）
 *   - intro       ：活動介紹（可按需要增刪段落）
 *   - photos      ：照片路徑清單（每項 2–6 張，對應 images/ 資料夾內的 .jpg 檔案）
 *   - reflections ：學生反思與感想（僅「交流團」部分設有此欄，每位同學只出現一次）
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
   * 第一部分：內地交流及考察團（共 10 項；設活動照片、活動介紹、學生反思與感想）
   * ========================================================================== */
  tours: [
    {
      id: "tour-zhaoqing-2026",
      sortDate: "2026-11-12",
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
            "七星岩喀斯特峰林與千年摩崖石刻令我最難忘，當地透過科學監測、修繕加固及規範遊覽路線，成功落實「合理利用、加強管理」；而在肇慶鼎湖中學的「粵港同心，西江潤情」交流與紫荊西堤文創街區參訪中，我既感受到內地高中生的熱情與傳統非遺活力，亦體會到「保留特色＋創新營運」如何讓老城區煥發新生命。實地考察讓我跳出書本，親眼見證保育與發展並非零和遊戲，文化傳承與生態保護更是每位公民應有的責任。"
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
      id: "tour-gba-career-2026",
      sortDate: "2026-07-09",
      date: "2026年7月9日–11日",
      academicYear: "2025–2026年度",
      tag: "職涯探索及創科",
      title: "大灣區職涯探索之旅",
      location: "廣東深圳、廣州 · 高中同學",
      intro:
        "本校師生於試後展開為期三日兩夜的大灣區職涯探索之旅，由現代化的深圳蛇口郵輪碼頭出發，深入廣州與深圳兩大創科及文化樞紐。同學先後參觀廣汽科技館了解新能源汽車與智能駕駛突破、走進百度廣州算力中心認識人工智能運算基建，並於大疆無人機未來科創營地近距離體驗無人機應用；行程同時走訪西關永慶坊及羊城晚報印務中心博物館，感受傳統嶺南文化與現代傳媒科技如何交融轉型，啟發同學多元職涯規劃與大灣區發展視野。",
      photos: [
        "images/tour-gba-career-2026/01.jpg",
        "images/tour-gba-career-2026/02.jpg",
        "images/tour-gba-career-2026/03.jpg",
        "images/tour-gba-career-2026/04.jpg",
        "images/tour-gba-career-2026/05.jpg",
        "images/tour-gba-career-2026/06.jpg"
      ],
      reflections: [
        {
          student: "5P 伍思聰",
          topic: "見證灣區創科飛躍，拓寬未來職涯視野",
          excerpt:
            "從深圳蛇口郵輪碼頭出發，在廣汽科技館看到新能源汽車與智能駕駛突破、在百度廣州算力中心感受人工智能背後的強大基建，並於大疆無人機未來科創營地接觸飛行應用，徹底拓寬了我對未來職業的想像。大灣區創科生態蓬勃多元，讓我明白必須保持對新科技的敏銳度與終身學習態度，積極裝備跨學科知識。"
        },
        {
          student: "5P 王嘉樂",
          topic: "傳統與創新交融，啟發多元發展思維",
          excerpt:
            "在西關永慶坊見證嶺南騎樓透過「微改造」吸引青年創業，並在羊城晚報印務中心博物館體會傳媒由鉛字排版到現代數碼印刷的蛻變。對照百度算力中心與大疆無人機基地，我領悟到真正的創新是在傳統根基上融入現代技術，懂得結合「科技賦能」與「文化價值」的人才最具競爭力。"
        },
        {
          student: "4P 鄧俊一",
          topic: "打破地域界限，確立灣區青年的定位與擔當",
          excerpt:
            "短短三天穿梭於廣汽科技館、百度算力中心、永慶坊及羊城晚報博物館，讓我真實感受到「大灣區一小時生活圈」的便捷與協同活力。香港青年擁有國際視野與兩文三語優勢，若能主動走出舒適圈認識內地產業趨勢，定能發揮所長、互補不足，將個人志向融入時代脈動。"
        }
      ]
    },
    {
      id: "tour-xiamen-2026",
      sortDate: "2026-03-30",
      date: "2026年3月30日–4月1日",
      academicYear: "2025–2026年度",
      tag: "姊妹學校交流",
      title: "廈門姊妹學校交流團（2026）",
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
      sortDate: "2026-03-28",
      date: "2026年3月28日–4月2日",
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
      sortDate: "2025-11-06",
      date: "2025年11月6日–7日",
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
    },
    {
      id: "tour-xiamen-2025",
      sortDate: "2025-06-28",
      date: "2025年6月28日–30日",
      academicYear: "2024–2025年度",
      tag: "姊妹學校交流",
      title: "廈門姊妹學校交流團（2025）",
      location: "福建廈門、漳州 · 各級同學",
      intro:
        "本校師生於試後前往福建廈門展開姊妹學校交流與閩南文化考察之旅。同學走進世界文化遺產華安大地土樓群二宜樓，感受客家人世代聚居的建築智慧；到訪姊妹學校福建省同安第一中學參與課堂體驗、書法交流及籃球友誼賽，增進兩地學子情誼；並走訪集美學村緬懷陳嘉庚先生傾資興學的愛國「誠毅」精神、參觀校友曹師兄工廠了解實業營運，以及漫步鼓浪嶼細味中西合璧的歷史人文風貌。",
      photos: [
        "images/tour-xiamen-2025/01.jpg",
        "images/tour-xiamen-2025/02.jpg",
        "images/tour-xiamen-2025/03.jpg",
        "images/tour-xiamen-2025/04.jpg",
        "images/tour-xiamen-2025/05.jpg",
        "images/tour-xiamen-2025/06.jpg"
      ],
      reflections: [
        {
          student: "3K 符國逸",
          topic: "行走於時光與智慧的課堂",
          excerpt:
            "在同安一中並肩交流拉近了兩校學子的距離；踏入雄渾的土樓仰望天圓地方構造，客家人「和貴」的祖訓令人起敬；而集美學村紅瓦飛簷的嘉庚建築，更讓陳嘉庚先生傾資興學的赤誠觸手可及，將兩校情誼與多元文化理解深植心田。"
        },
        {
          student: "4W 林睿祈",
          topic: "古蹟與青春、傳統與創新",
          excerpt:
            "在同安一中與當地同學進行籃球友誼賽，場上揮灑汗水、互道加油，充分體會「友誼第一，比賽第二」的精神。由百年二宜樓、中西合璧的集美學村，到聽曹師兄分享創業故事，讓我深深感受到廈門守護傳統又擁抱創新的活力。"
        },
        {
          student: "3W 黃懿霖",
          topic: "讓文化的種子在心田生根",
          excerpt:
            "從世界遺產土樓的家族凝聚力、鼓浪嶼的萬國建築，到集美學村體現「教育興國」理想的嘉庚風格建築，這趟旅程讓我深刻體悟學習不止於課堂內，親身體驗與感受所獲得的知識與啟發，遠比書本更為深刻難忘。"
        }
      ]
    },
    {
      id: "tour-suhang-2025",
      sortDate: "2025-04-22",
      date: "2025年4月22日–26日",
      academicYear: "2024–2025年度",
      tag: "江南文化考察",
      title: "蘇杭歷史文化交流團",
      location: "浙江杭州、江蘇蘇州 · 高中同學",
      intro:
        "「上有天堂，下有蘇杭。」本校師生前往江南文化名城杭州與蘇州，展開為期五日四夜的歷史文化深度探索之旅。同學於杭州乘船泛舟西湖、走訪花港觀魚、胡雪岩故居及河坊街，並踏足見證中華五千年文明實證的良渚古城遺址公園；轉赴蘇州後，則細賞拙政園與蘇州博物館的古典園林與建築美學，漫步平江路歷史街區、七里山塘古街、楓橋景區與京杭大運河，並遠眺金雞湖現代夜景，全方位感受江南水鄉的詩意底蘊與古今交融。",
      photos: [
        "images/tour-suhang-2025/01.jpg",
        "images/tour-suhang-2025/02.jpg",
        "images/tour-suhang-2025/03.jpg",
        "images/tour-suhang-2025/04.jpg",
        "images/tour-suhang-2025/05.jpg",
        "images/tour-suhang-2025/06.jpg"
      ],
      reflections: [
        {
          student: "5P 莊鈺鎣",
          topic: "西湖光影與古韻匠心",
          excerpt:
            "乘坐觀光船暢遊西湖時，陽光灑落湖面、樹影婆娑，彷彿置身世外桃源。而走進蘇州博物館更令我大開眼界，其古色古香的建築設計別具一格，館內陳列的歷代珍貴文物與精細木雕工藝，讓我由衷讚嘆中華傳統藝術的巧奪天工。"
        },
        {
          student: "5W 陳天晴",
          topic: "觸摸五千年文明根基",
          excerpt:
            "杭州西湖與花港觀魚如詩如畫，展現自然與歷史的完美交融；而走進良渚古城遺址公園，更讓我真切感受到五千年中華文明的厚重與長江流域在文明發源中的重要地位。加上江南園林的精緻美學，讓我對中華歷史文化有了更立體的理解。"
        },
        {
          student: "5W 王炫尹",
          topic: "走出課本看良渚智慧",
          excerpt:
            "過往在公民科課堂聽聞良渚文化仍覺抽象，今次能夠親身踏足良渚遺址公園，親眼看見通往城中的古水路與遺址結構，倍感震撼，充分體會到中國先民在數千年前已擁有非凡的規劃與建築智慧。"
        }
      ]
    },
    {
      id: "tour-zhuhai-2024",
      sortDate: "2024-11-02",
      date: "2024年11月2日–3日",
      academicYear: "2024–2025年度",
      tag: "公民科內地考察",
      title: "中五級公民科珠海考察團",
      location: "廣東珠海 · 中五級同學",
      intro:
        "本校中五級同學前往珠海展開公民與社會發展科內地考察，聚焦國家航天航空成就、現代智慧農業與生物科技創新。同學參觀珠海太空中心，近距離認識探月工程、運載火箭、空間站生活設施及國產民航科技；走訪粵港澳現代農業示範園水培科普基地，品嚐智能溫室栽培的鮮甜蔬果，認識現代農業對保障糧食安全與生態安全的重要作用；並到訪湯臣倍健生物科技有限公司及大灣區院校交流，親手體驗健康飲品製作及認識人工智能發展，深化對國情與大灣區機遇的了解。",
      photos: [
        "images/tour-zhuhai-2024/01.jpg",
        "images/tour-zhuhai-2024/02.jpg",
        "images/tour-zhuhai-2024/03.jpg",
        "images/tour-zhuhai-2024/04.jpg",
        "images/tour-zhuhai-2024/05.jpg",
        "images/tour-zhuhai-2024/06.jpg"
      ],
      reflections: [
        {
          student: "5K 許小桐",
          topic: "親歷航天與科研一日千里",
          excerpt:
            "在珠海太空中心親身認識各代飛行器與太空人艙內生活設施，遠比新聞畫面更為震撼，深切感受到國家航空航天技術一日千里。在水培科普基地品嚐溫室種植的爽脆蔬果後，我亦更明白自給自足的糧食儲備對國家發展與人民福祉的重要意義。"
        },
        {
          student: "5K 鄭柏賢",
          topic: "科技創新推動可持續發展",
          excerpt:
            "透過模擬飛行體驗與垂直水培農場參觀，我見證了國家在航空科技、智慧農業與生物科技上的最新成就。水培技術既節水又減少農藥，讓我體會到糧食安全不僅是數量的保障，更是生態平衡與科技創新的結合，也增強了我的國民身份認同。"
        },
        {
          student: "5T 陳芷榣",
          topic: "大灣區創科與升學新視野",
          excerpt:
            "珠海太空中心的巨型環形螢幕與三層高航空展覽令我猶如置身浩瀚宇宙；此外，透過了解智能溫室有機種植與人工智能前沿應用，以及參觀大灣區大學校園，我對國家科研實力感到自豪，也對未來升學與就業出路有了更清晰的認識。"
        }
      ]
    },
    {
      id: "tour-xiamen-2024",
      sortDate: "2024-06-27",
      date: "2024年6月27日–29日",
      academicYear: "2023–2024年度",
      tag: "職涯探索及姊妹學校",
      title: "廈門職涯探索及姊妹學校交流團（2024）",
      location: "福建廈門、漳州 · 各級同學",
      intro:
        "本校師生前往廈門展開三天兩夜的職涯探索及文化考察之旅。行程涵蓋世界文化遺產華安大地土樓群與鼓浪嶼、夜觀集美學村，以及到訪姊妹學校福建省同安第一中學進行書法學習與籃球交流。是次行程更特別結合職涯探索元素，在校友曹師兄熱心安排下，同學不但深入參觀其現代化製造廠房、聆聽創業奮鬥心得，更有幸進入 HAECO 廈門太古飛機工程有限公司，近距離觀摩大型客機維修與改裝工程，大大拓闊生涯規劃視野。",
      photos: [
        "images/tour-xiamen-2024/01.jpg",
        "images/tour-xiamen-2024/02.jpg",
        "images/tour-xiamen-2024/03.jpg",
        "images/tour-xiamen-2024/04.jpg",
        "images/tour-xiamen-2024/05.jpg",
        "images/tour-xiamen-2024/06.jpg"
      ],
      reflections: [
        {
          student: "5W 呂悠",
          topic: "土樓智慧、校友情懷與航空工藝",
          excerpt:
            "參觀二宜樓讓我深切體會客家傳統建築的陰陽調和與聚族智慧；曹師兄畢業四十餘年仍心繫母校、提攜師弟妹的情懷令我深受感動。最後走進 HAECO 太古飛機工程公司，親眼見識航空維修的嚴謹與專業，更有助我反思個人長處與職涯目標。"
        },
        {
          student: "5K 刁文海",
          topic: "從閩南古蹟到現代航空產業",
          excerpt:
            "三天行程貫穿客家土樓、同安一中校園交流、校友現代化廠房、鼓浪嶼人文風貌及廈門太古飛機工程公司，讓我從歷史文化、教育發展到高新航空維修產業全方位認識廈門，對國家經濟發展與個人未來出路都有莫大啟發。"
        },
        {
          student: "5P 張梓鏗",
          topic: "打好基礎，裝備自己",
          excerpt:
            "在華安土樓看見古人巧用傳聲洞與厚實基石的智慧，讓我明白萬丈高樓從地起；聆聽曹師兄白手興家的故事及對提升 IQ 與 EQ 的寄語後，我更決心腳踏實地裝備自己，期望將來也能成為回饋母校與社會的校友。"
        }
      ]
    },
    {
      id: "tour-xian-2024",
      sortDate: "2024-04-02",
      date: "2024年4月2日–6日",
      academicYear: "2023–2024年度",
      tag: "中史及國情探知",
      title: "西安中史及國情探知考察團",
      location: "陝西西安、華山 · 高中同學",
      intro:
        "本校師生遠赴十三朝古都西安，展開五天中史及國情探知考察之旅。同學先後參觀被譽為「世界第八大奇蹟」的秦始皇兵馬俑博物館、大明宮國家遺址公園、大慈恩寺與大雁塔、鐘鼓樓、回民街、明城牆及大唐不夜城，從秦漢雄風到盛唐氣象，立體感受中華文明的恢宏格局；亦走訪華清宮兵諫亭與西安事變紀念館，實地回顧近代抗日救亡歷史；更勇攀西嶽華山至最高南峰，在飽覽祖國壯麗山河的同時，鍛鍊堅毅不屈的意志。",
      photos: [
        "images/tour-xian-2024/01.jpg",
        "images/tour-xian-2024/02.jpg",
        "images/tour-xian-2024/03.jpg",
        "images/tour-xian-2024/04.jpg",
        "images/tour-xian-2024/05.jpg",
        "images/tour-xian-2024/06.jpg"
      ],
      reflections: [
        {
          student: "5P 楊宗禧",
          topic: "行萬里路觸摸千年歷史",
          excerpt:
            "親眼目睹秦始皇兵馬俑的宏偉軍陣、走進大雁塔與華清池感受盛唐餘韻，再於兵諫亭與張學良公館實地認識西安事變的來龍去脈，讓我深深體會相較書本文字與圖片，唯有親身「行萬里路」，才能真正觸摸到歷史的溫度與厚重。"
        },
        {
          student: "5T 鄭依琪",
          topic: "從秦俑氣勢到華山雲海",
          excerpt:
            "佇立在千年兵馬俑前，每一尊陶俑的盔甲紋路與神態皆精細無比，令人驚嘆二千多年前中國精湛的陶藝技術與保家衛國氣勢。登上西嶽華山俯瞰雲霧繚繞的險峻群峰，更讓我親眼領略祖國壯麗山河的震撼之美。"
        },
        {
          student: "4K 劉子翔",
          topic: "立體認識秦唐與近代史",
          excerpt:
            "此行最難忘的是秦始皇陵博物館巧奪天工的雕刻工藝，以及在華清宮兵諫亭與西安事變紀念館透過實地遺跡、歷史照片與導賞解說，深入理解抗日戰爭前夕的關鍵歷史轉折，讓課堂上抽象的歷史文字變得生動鮮活。"
        }
      ]
    },
    {
      id: "tour-csd-jan-2024",
      sortDate: "2024-01-25",
      date: "2024年1月25日–26日",
      academicYear: "2023–2024年度",
      tag: "公民科內地考察",
      title: "中五級南沙及前海經濟發展與文化保育內地考察團",
      location: "廣東廣州南沙、深圳前海 · 中五級同學",
      intro:
        "本校中五級同學參加公民與社會發展科內地考察，深入走訪深圳前海國際會議中心、前海深港青年夢工場、廣州南沙明珠灣開發展覽中心與南沙天后宮，並參訪廣州市藝術中學、粵劇藝術博物館及永慶坊。行程緊扣粵港澳大灣區經濟協作與嶺南文化保育兩大主題，讓同學實地了解香港青年北上創業的政策支援與深港互補優勢，同時親睹永慶坊「微改造」與博物館活化傳統藝術的成果，思考經濟發展與文化傳承的相輔相成。",
      photos: [
        "images/tour-csd-jan-2024/01.jpg",
        "images/tour-csd-jan-2024/02.jpg",
        "images/tour-csd-jan-2024/03.jpg",
        "images/tour-csd-jan-2024/04.jpg",
        "images/tour-csd-jan-2024/05.jpg",
        "images/tour-csd-jan-2024/06.jpg"
      ],
      reflections: [
        {
          student: "5T 林穎儀",
          topic: "深港互補與文化保育共贏",
          excerpt:
            "前海深港青年夢工場的租金減免與支援政策為香港青年創業提供廣闊舞台，而南沙天后宮與永慶坊則透過文旅結合讓傳統文化得以永續維護。此行讓我明白深港合作能優勢互補，亦應建立在互相尊重與多作交流的基礎上。"
        },
        {
          student: "5W 鄭裕騫",
          topic: "見證前海活力與永慶坊微改造",
          excerpt:
            "走訪前海與南沙讓我親眼見證大灣區高速發展與對港青創業的一條龍支援；而在粵劇藝術博物館與永慶坊，我看到「微改造」如何在保留騎樓雕花記憶的同時注入現代文創活力，體會到國家經濟實力提升對文物保育與文化傳承的龐大推動力。"
        }
      ]
    }
  ],

  /* ==========================================================================
   * 第二部分：校本活動、工作坊、參觀及專題講座（共 31 項；設活動照片、活動介紹）
   * ========================================================================== */
  activities: [
    /* ---------- 2026–2027年度 ---------- */
    {
      id: "act-martial-arts-2026",
      sortDate: "2026-11-16",
      date: "2026年11月16日",
      academicYear: "2026–2027年度",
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
      sortDate: "2026-10-08",
      date: "2026年10月8日",
      academicYear: "2026–2027年度",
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
      sortDate: "2026-09-29",
      date: "2026年9月29日",
      academicYear: "2026–2027年度",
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
      sortDate: "2026-09-24",
      date: "2026年9月24日",
      academicYear: "2026–2027年度",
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
      sortDate: "2026-09-24",
      date: "2026年9月24日",
      academicYear: "2026–2027年度",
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

    /* ---------- 2025–2026年度 ---------- */
    {
      id: "act-ns-gallery-jul-2026",
      sortDate: "2026-07-09",
      date: "2026年7月9日",
      academicYear: "2025–2026年度",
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
      sortDate: "2026-04-24",
      date: "2026年4月24日",
      academicYear: "2025–2026年度",
      category: "工作坊與體驗",
      title: "全方位學習日——非物質文化遺產工作坊（2026）",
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
      id: "act-chinese-music-2025",
      sortDate: "2026-04-20",
      date: "2026年4月20日",
      academicYear: "2025–2026年度",
      category: "專題講座與分享",
      title: "週會——到校中樂推廣音樂會",
      intro:
        "本校於週會時段舉辦「到校中樂推廣音樂會」，邀請專業中樂演奏家蒞校作專題導賞及現場演出，深入淺出地介紹「吹、拉、彈、打」四大類中國傳統樂器（如琵琶、古箏、二胡、嗩吶、笛子及中式敲擊樂）的構造特色與音色韻味，帶領全校師生走進絲竹管弦的藝術殿堂，細賞中華音樂之美。",
      photos: [
        "images/act-chinese-music-2025/01.jpg",
        "images/act-chinese-music-2025/02.jpg",
        "images/act-chinese-music-2025/03.jpg",
        "images/act-chinese-music-2025/04.jpg",
        "images/act-chinese-music-2025/05.jpg",
        "images/act-chinese-music-2025/06.jpg"
      ]
    },
    {
      id: "act-life-death-2026",
      sortDate: "2026-04-18",
      date: "2026年4月18日",
      academicYear: "2025–2026年度",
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
      sortDate: "2026-03-13",
      date: "2026年3月13日",
      academicYear: "2025–2026年度",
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
      sortDate: "2026-02-13",
      date: "2026年2月13日",
      academicYear: "2025–2026年度",
      category: "中華文化與節慶",
      title: "2026 年宵義賣及華服日",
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
      sortDate: "2026-02-09",
      date: "2026年2月9日",
      academicYear: "2025–2026年度",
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
      sortDate: "2026-01-23",
      date: "2026年1月23日",
      academicYear: "2025–2026年度",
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
      id: "act-tour-sharing-2025",
      sortDate: "2025-10-09",
      date: "2025年10月9日",
      academicYear: "2025–2026年度",
      category: "專題講座與分享",
      title: "內地交流團學習成果分享會",
      intro:
        "本校於禮堂舉行「交流團分享」週會活動，由曾參與內地考察及姊妹學校交流團的同學代表站上舞台，配合精彩相片與簡報，向全校師生娓娓道來在內地參訪歷史名勝、科技場館及姊妹學校的點滴見聞與個人反思。透過朋輩間的真摯分享，把境外考察的學習成果輻射至整個校園，激發更多同學主動認識國情、勇於探索。",
      photos: [
        "images/act-tour-sharing-2025/01.jpg",
        "images/act-tour-sharing-2025/02.jpg",
        "images/act-tour-sharing-2025/03.jpg",
        "images/act-tour-sharing-2025/04.jpg",
        "images/act-tour-sharing-2025/05.jpg",
        "images/act-tour-sharing-2025/06.jpg"
      ]
    },
    {
      id: "act-midautumn-2025",
      sortDate: "2025-10-06",
      date: "2025年10月6日",
      academicYear: "2025–2026年度",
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
      sortDate: "2025-09-03",
      date: "2025年9月3日",
      academicYear: "2025–2026年度",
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
      id: "act-flag-training-2025",
      sortDate: "2025-08-28",
      date: "2025年8月28–29日",
      academicYear: "2025–2026年度",
      category: "國安、守法與歷史",
      title: "香港青少年軍總會升旗訓練——訓練國情推廣大使",
      intro:
        "開學前夕，本校安排國情推廣大使前往香港青少年軍總會參加為期兩日的專業升旗及中式步操訓練。同學在教官嚴謹指導下，認真學習中式步操動作、護旗與升掛國旗禮儀，鍛鍊紀律精神與團隊默契，為新學年在校內莊嚴主持升國旗儀式及推廣國情教育做好充分準備。",
      photos: [
        "images/act-flag-training-2025/01.jpg",
        "images/act-flag-training-2025/02.jpg",
        "images/act-flag-training-2025/03.jpg",
        "images/act-flag-training-2025/04.jpg",
        "images/act-flag-training-2025/05.jpg"
      ]
    },

    /* ---------- 2024–2025年度 ---------- */
    {
      id: "act-shaolin-2025",
      sortDate: "2025-06-30",
      date: "2025年6月30日",
      academicYear: "2024–2025年度",
      category: "專題講座與分享",
      title: "中華文化講座：少林十八般武藝",
      intro:
        "本校於試後活動期間舉辦「少林十八般武藝」中華文化專題講座，邀請專業武術導師闡述少林武術的歷史傳承、兵器文化與「禪武合一」精神。導師現場演練剛猛矯健的拳腳及傳統兵器套路，並指導同學體驗基本招式，讓全場師生在喝采聲中領略中華武學的博大精深。",
      photos: [
        "images/act-shaolin-2025/01.jpg",
        "images/act-shaolin-2025/02.jpg",
        "images/act-shaolin-2025/03.jpg",
        "images/act-shaolin-2025/04.jpg",
        "images/act-shaolin-2025/05.jpg",
        "images/act-shaolin-2025/06.jpg"
      ]
    },
    {
      id: "act-ich-workshop-2025",
      sortDate: "2025-06-30",
      date: "2025年6月30日",
      academicYear: "2024–2025年度",
      category: "工作坊與體驗",
      title: "非物質文化體驗工作坊（2025）",
      intro:
        "為讓同學親身接觸中華民間手工藝精粹，本校於試後活動舉辦非物質文化體驗工作坊。同學在工藝師傅指導下動手嘗試傳統手作技藝，由構思紋樣到細心雕琢成品，過程中既體會工匠一絲不苟的專注態度，亦深化對保育非物質文化遺產的認同與興趣。",
      photos: [
        "images/act-ich-workshop-2025/01.jpg",
        "images/act-ich-workshop-2025/02.jpg",
        "images/act-ich-workshop-2025/03.jpg",
        "images/act-ich-workshop-2025/04.jpg",
        "images/act-ich-workshop-2025/05.jpg",
        "images/act-ich-workshop-2025/06.jpg"
      ]
    },
    {
      id: "act-tangram-2025",
      sortDate: "2025-03-17",
      date: "2025年3月17日",
      academicYear: "2024–2025年度",
      category: "工作坊與體驗",
      title: "數學科學術週活動——中國傳統七巧板攤位",
      intro:
        "數學科於學術週舉辦「七巧板」互動攤位活動，將中國古代益智玩具與現代幾何思維巧妙結合。同學踴躍挑戰以七塊巧板拼出各式動物、器物與文字圖案，在緊張有趣的限時解謎中激發空間想像力與邏輯推理能力，同時欣賞古人寓學於樂的數學智慧。",
      photos: [
        "images/act-tangram-2025/01.jpg",
        "images/act-tangram-2025/02.jpg",
        "images/act-tangram-2025/03.jpg",
        "images/act-tangram-2025/04.jpg",
        "images/act-tangram-2025/05.jpg",
        "images/act-tangram-2025/06.jpg"
      ]
    },
    {
      id: "act-cny-hanfu-2025",
      sortDate: "2025-01-24",
      date: "2025年1月24日",
      academicYear: "2024–2025年度",
      category: "中華文化與節慶",
      title: "2025 年宵義賣及華服日",
      intro:
        "迎春接福之際，本校舉行「2025 年宵義賣及華服日」。師生紛紛換上漢服、長衫及賀年華服回校共慶新歲，校園瞬間化作喜氣洋洋的年宵市集。同學用心經營各類賀年文創及小食義賣攤位，在傳承中華衣冠禮儀與農曆年俗之餘，齊心行善籌款，為社區送上新春暖意。",
      photos: [
        "images/act-cny-hanfu-2025/01.jpg",
        "images/act-cny-hanfu-2025/02.jpg",
        "images/act-cny-hanfu-2025/03.jpg",
        "images/act-cny-hanfu-2025/04.jpg",
        "images/act-cny-hanfu-2025/05.jpg",
        "images/act-cny-hanfu-2025/06.jpg"
      ]
    },
    {
      id: "act-midautumn-2024",
      sortDate: "2024-09-17",
      date: "2024年9月17日",
      academicYear: "2024–2025年度",
      category: "中華文化與節慶",
      title: "2024 慕德家好月圓慶中秋",
      intro:
        "「但願人長久，千里共嬋娟。」本校於2024年中秋佳節舉辦「慕德家好月圓慶中秋」校園同樂活動，設有燈謎競猜、花燈展示及多元節慶互動攤位。師生聚首校園共賞佳節雅韻，在溫馨歡樂的氣氛中認識中秋傳統習俗，培養對中華文化與校園群體的歸屬感。",
      photos: [
        "images/act-midautumn-2024/01.jpg",
        "images/act-midautumn-2024/02.jpg",
        "images/act-midautumn-2024/03.jpg",
        "images/act-midautumn-2024/04.jpg",
        "images/act-midautumn-2024/05.jpg",
        "images/act-midautumn-2024/06.jpg"
      ]
    },

    /* ---------- 2023–2024年度 ---------- */
    {
      id: "act-cantonese-opera-2024",
      sortDate: "2024-06-27",
      date: "2024年6月27日",
      academicYear: "2023–2024年度",
      category: "專題講座與分享",
      title: "大鑼大鼓粵劇進校園",
      intro:
        "粵劇乃聯合國人類非物質文化遺產瑰寶。本校特別舉辦「大鑼大鼓粵劇進校園」導賞演出，邀請專業粵劇演員及鑼鼓樂師到校示範「唱、做、唸、打」四功與生旦淨丑行當特色，並讓同學近距離欣賞華麗戲服與體驗基本身段及敲擊樂，加深新一代對嶺南戲曲藝術的欣賞與傳承意識。",
      photos: [
        "images/act-cantonese-opera-2024/01.jpg",
        "images/act-cantonese-opera-2024/02.jpg",
        "images/act-cantonese-opera-2024/03.jpg",
        "images/act-cantonese-opera-2024/04.jpg",
        "images/act-cantonese-opera-2024/05.jpg",
        "images/act-cantonese-opera-2024/06.jpg"
      ]
    },
    {
      id: "act-face-changing-2024",
      sortDate: "2024-05-14",
      date: "2024年5月14日",
      academicYear: "2023–2024年度",
      category: "專題講座與分享",
      title: "川劇變臉藝術表演",
      intro:
        "配合校園中華文化推廣活動，本校邀請專業川劇藝術家到校呈獻精彩的「川劇變臉」表演。表演者舉手投足間瞬息變換多款色彩斑斕的傳統臉譜，更走入觀眾席與師生近距離互動，贏得全場驚嘆與雷動掌聲，讓同學親眼見證國家級非物質文化遺產的獨特魅力。",
      photos: [
        "images/act-face-changing-2024/01.jpg",
        "images/act-face-changing-2024/02.jpg",
        "images/act-face-changing-2024/03.jpg",
        "images/act-face-changing-2024/04.jpg",
        "images/act-face-changing-2024/05.jpg",
        "images/act-face-changing-2024/06.jpg"
      ]
    },
    {
      id: "act-chinese-week-2024",
      sortDate: "2024-05-14",
      date: "2024年5月14日",
      academicYear: "2023–2024年度",
      category: "工作坊與體驗",
      title: "中國語文學科週（茶道文化、傳統手作）",
      intro:
        "中國語文科舉辦豐富多彩的學科週活動，把語文學習延伸至生活美學之中。現場設有中華茶道文化體驗及傳統手作攤位，同學細心學習溫壺泡茶、品茗奉茶禮儀，並親手製作古風工藝飾品，在茶香墨韻間體味中華文人雅士「和、敬、清、寂」的精神氣度。",
      photos: [
        "images/act-chinese-week-2024/01.jpg",
        "images/act-chinese-week-2024/02.jpg",
        "images/act-chinese-week-2024/03.jpg",
        "images/act-chinese-week-2024/04.jpg",
        "images/act-chinese-week-2024/05.jpg",
        "images/act-chinese-week-2024/06.jpg"
      ]
    },
    {
      id: "act-chinese-chess-2024",
      sortDate: "2024-04-18",
      date: "2024年4月18日",
      academicYear: "2023–2024年度",
      category: "中華文化與節慶",
      title: "校園中國象棋比賽",
      intro:
        "楚河漢界，以棋會友。本校舉辦校園中國象棋比賽，吸引各級棋藝愛好者踴躍參與。賽場上同學凝神對弈、運籌帷幄，在方寸棋盤間切磋謀略、鍛鍊專注與冷靜思維，同時實踐「觀棋不語真君子」的傳統棋德與君子風度。",
      photos: [
        "images/act-chinese-chess-2024/01.jpg",
        "images/act-chinese-chess-2024/02.jpg",
        "images/act-chinese-chess-2024/03.jpg",
        "images/act-chinese-chess-2024/04.jpg",
        "images/act-chinese-chess-2024/05.jpg",
        "images/act-chinese-chess-2024/06.jpg"
      ]
    },
    {
      id: "act-cny-hanfu-2024",
      sortDate: "2024-02-07",
      date: "2024年2月7日",
      academicYear: "2023–2024年度",
      category: "中華文化與節慶",
      title: "2024 華服便服日及年宵義賣",
      intro:
        "農曆新年前夕，本校舉辦「華服便服日及年宵義賣」，全校師生穿上典雅華服及應節服飾共迎新歲，校園內張燈結綵、歡笑不斷。各班與學會悉心籌辦年宵義賣攤位，讓同學在體驗傳統歲晚市集文化與團隊協作之餘，匯聚愛心支持慈善公益。",
      photos: [
        "images/act-cny-hanfu-2024/01.jpg",
        "images/act-cny-hanfu-2024/02.jpg",
        "images/act-cny-hanfu-2024/03.jpg",
        "images/act-cny-hanfu-2024/04.jpg",
        "images/act-cny-hanfu-2024/05.jpg"
      ]
    },
    {
      id: "act-fai-chun-2024",
      sortDate: "2024-02-05",
      date: "2024年2月5日",
      academicYear: "2023–2024年度",
      category: "工作坊與體驗",
      title: "藝文社新春寫揮春活動",
      intro:
        "墨香迎新歲！本校藝文社於歲晚舉辦寫揮春活動，由師生齊齊提筆揮毫，在紅紙上書寫「學業進步」、「萬事勝意」、「龍馬精神」等吉祥賀詞。活動讓同學親身感受中國書法藝術的筆墨韻味，並將滿載祝福的手寫揮春帶回家中，傳承農曆新年雅致習俗。",
      photos: [
        "images/act-fai-chun-2024/01.jpg",
        "images/act-fai-chun-2024/02.jpg",
        "images/act-fai-chun-2024/03.jpg",
        "images/act-fai-chun-2024/04.jpg",
        "images/act-fai-chun-2024/05.jpg"
      ]
    },
    {
      id: "act-ns-assembly-2023",
      sortDate: "2023-11-16",
      date: "2023年11月16日",
      academicYear: "2023–2024年度",
      category: "國安、守法與歷史",
      title: "週會專題講座——國家安全教育",
      intro:
        "本校於全校週會舉辦國家安全專題講座，透過生活化案例與淺白解說，向同學介紹《憲法》、《基本法》與維護國家安全法律的關係，以及涵蓋國土、經濟、文化、網絡及生態等範疇的「總體國家安全觀」，協助同學建立守法意識與維護國家安全的公民責任感。",
      photos: [
        "images/act-ns-assembly-2023/01.jpg",
        "images/act-ns-assembly-2023/02.jpg",
        "images/act-ns-assembly-2023/03.jpg",
        "images/act-ns-assembly-2023/04.jpg",
        "images/act-ns-assembly-2023/05.jpg"
      ]
    },
    {
      id: "act-midautumn-2023",
      sortDate: "2023-09-28",
      date: "2023年9月28日",
      academicYear: "2023–2024年度",
      category: "中華文化與節慶",
      title: "2023 家好月圓慶中秋",
      intro:
        "本校於2023年中秋佳節舉辦「家好月圓慶中秋」校園文化活動，透過趣味猜燈謎、手作花燈及傳統遊戲攤位，讓師生在濃厚的節慶氛圍中體驗中秋團圓文化、欣賞古典詩詞意境，留下溫馨愉快的校園回憶。",
      photos: [
        "images/act-midautumn-2023/01.jpg",
        "images/act-midautumn-2023/02.jpg",
        "images/act-midautumn-2023/03.jpg",
        "images/act-midautumn-2023/04.jpg",
        "images/act-midautumn-2023/05.jpg",
        "images/act-midautumn-2023/06.jpg"
      ]
    },
    {
      id: "act-918-2023",
      sortDate: "2023-09-22",
      date: "2023年9月22日",
      academicYear: "2023–2024年度",
      category: "國安、守法與歷史",
      title: "「九一八事變」教育活動——無情的戰爭展板及午間問答",
      intro:
        "為讓同學銘記近代歷史、珍愛來之不易的和平，本校於九一八事變紀念期間舉辦「無情的戰爭」專題展覽及午間問答活動。同學駐足細閱珍貴歷史圖文展板，並踴躍參與午間歷史知識問答，從中認識抗日戰爭的歷史背景與先民保家衛國的堅毅精神，做到以史為鑑、自強不息。",
      photos: [
        "images/act-918-2023/01.jpg",
        "images/act-918-2023/02.jpg",
        "images/act-918-2023/03.jpg",
        "images/act-918-2023/04.jpg",
        "images/act-918-2023/05.jpg",
        "images/act-918-2023/06.jpg"
      ]
    }
  ]
};
