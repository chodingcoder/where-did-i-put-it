/* where-did-i-put-it — item knowledge: the things people lose most.
 * Row: [korean names, english names, category id, optional overrides]
 * The first name in each list is the display name; the rest are aliases and common typos.
 *
 * These rows are hand-tuned. Overrides:
 *   e       emoji shown next to the item
 *   adjust  { roomType: 0..10 }  like its category, except in these rooms
 *   rooms   { roomType: 0..10 }  "this item lives in these rooms": a room that is
 *           not listed can never outrank one that is
 *   spots   { roomType: 'spot spot' }  where to look, in order ('*' = any room, 'beds' = bedrooms)
 *   tips    'tip tip'  replaces the category's tips */
(function (W) {
  'use strict';
  W.addItems([
    /* ── keys ── */
    ['열쇠|키|열쇄|열쇠 꾸러미|열쇠뭉치', 'key|keys|bunch of keys|set of keys', 'carry.keys', { e: '🔑' }],
    ['집 열쇠|집키|현관 열쇠|현관키|대문 열쇠', 'house key|house keys|door key|front door key|home key', 'carry.keys', { e: '🔑' }],
    ['차 키|자동차 키|자동차 열쇠|스마트키|차 열쇠|차량 키', 'car key|car keys|key fob|car fob|smart key', 'carry.keys', { e: '🚗', adjust: { car: 8, garage: 5 } }],
    ['자전거 열쇠|자전거 키|자물쇠 열쇠', 'bike key|bicycle key|bike lock key', 'carry.keys', { adjust: { garage: 7, balcony: 5, car: 2 } }],
    ['사물함 열쇠|사물함 키|락커 키|로커 키', 'locker key', 'carry.keys', { adjust: { work: 8, gym: 7, kids: 6 }, tips: 'bag_all pockets_yesterday school_left' }],
    ['카드키|출입카드|출입증|현관 카드키|도어락 카드|공동현관 카드', 'key card|access card|door card|entry card', 'carry.keys', { e: '💳' }],
    ['열쇠고리|키링|키홀더', 'keychain|key ring|key holder', 'carry.keys'],

    /* ── wallet, cards, cash ── */
    ['지갑|지값|장지갑|반지갑|월렛', 'wallet|billfold', 'carry.wallet', { e: '👛' }],
    ['카드지갑|카드 케이스|카드홀더|명함지갑', 'card wallet|card holder|card case', 'carry.wallet'],
    ['동전지갑|코인 지갑|동전 주머니', 'coin purse|coin wallet|change purse', 'carry.wallet'],
    ['신용카드|카드|체크카드|법인카드|크레딧카드', 'credit card|debit card|bank card|card', 'carry.wallet', { e: '💳', tips: 'last_paid pockets_yesterday bag_all' }],
    ['교통카드|버스카드|티머니|지하철 카드', 'transit card|bus card|metro card|travel card', 'carry.wallet', { e: '💳', adjust: { entrance: 8 } }],
    ['신분증|주민등록증|민증|주민증', 'id card|id|identity card|national id', 'carry.wallet', { e: '🪪' }],
    ['운전면허증|면허증|운전 면허', 'driver license|drivers license|driving licence|license', 'carry.wallet', { e: '🪪', adjust: { car: 7 } }],
    ['학생증', 'student id|student card', 'carry.wallet', { e: '🪪', adjust: { kids: 7, study: 6 }, tips: 'bag_all school_left pockets_yesterday' }],
    ['사원증|사원 카드|회사 출입증|목걸이 사원증', 'employee badge|work badge|staff id|work id', 'carry.wallet', { e: '🪪', adjust: { work: 8, entrance: 8 } }],
    ['명함', 'business card|business cards', 'carry.wallet', { adjust: { study: 8, work: 7 } }],
    ['현금|돈|지폐|용돈', 'cash|money|bills|banknotes', 'money.valuables', { e: '💵', adjust: { dressing: 7, entrance: 4 }, spots: { '*': 'coat_pockets pants_pockets bag_inside' } }],

    /* ── phone ── */
    ['휴대폰|핸드폰|폰|스마트폰|전화기|휴대전화|아이폰|갤럭시|헨드폰|핸폰', 'phone|cell phone|mobile|mobile phone|smartphone|iphone', 'carry.phone', { e: '📱' }],

    /* ── glasses ── */
    ['안경|안겅|뿔테 안경|도수 안경', 'glasses|eyeglasses|spectacles|specs', 'carry.glasses', { e: '👓' }],
    ['선글라스|썬글라스|선그라스|색안경', 'sunglasses|shades|sunnies', 'carry.glasses', { e: '🕶️', adjust: { car: 9, entrance: 6, dressing: 6 }, tips: 'on_your_head car_check bag_all' }],
    ['돋보기|돋보기안경|노안경', 'reading glasses|readers', 'carry.glasses', { e: '👓', adjust: { living: 9, kitchen: 5 } }],
    ['안경집|안경 케이스|안경통', 'glasses case|eyeglass case|spectacle case', 'carry.glasses', { tips: 'bag_all other_things_under' }],
    ['안경닦이|안경 닦는 천|안경 수건|안경천', 'glasses cloth|lens cloth|microfiber cloth', 'carry.glasses', { tips: 'bag_all other_things_under' }],

    /* ── earbuds and wearables ── */
    ['이어폰|이어펀|유선 이어폰|줄 이어폰', 'earphones|earbuds|wired earphones', 'carry.earbuds', { e: '🎧' }],
    ['무선 이어폰|에어팟|버즈|블루투스 이어폰|에어팟 프로|갤럭시 버즈', 'wireless earbuds|airpods|bluetooth earbuds|galaxy buds|pods', 'carry.earbuds', { e: '🎧' }],
    ['이어폰 케이스|에어팟 케이스|충전 케이스|버즈 케이스', 'earbud case|airpods case|charging case', 'carry.earbuds'],
    ['이어폰 한쪽|에어팟 한쪽|이어폰 한 짝|버즈 한쪽', 'one earbud|single earbud|one airpod', 'carry.earbuds', {
      spots: { beds: 'bed_covers bed_gap nightstand', living: 'sofa_gap rug_edge sofa_under', utility: 'washer_gasket laundry_pockets', '*': 'coat_pockets bag_inside floor_where_dropped' },
      tips: 'bluetooth_ping flashlight_floor laundry_check'
    }],
    ['스마트워치|애플워치|갤럭시 워치|워치|스마트밴드|미밴드', 'smartwatch|apple watch|fitness band|fitness tracker', 'carry.earbuds', {
      e: '⌚', adjust: { bathroom: 6, master: 9 },
      spots: { beds: 'charging_spot nightstand bed_covers', bathroom: 'sink_ledge', '*': 'charging_spot bag_inside' },
      tips: 'wearing_it charging find_my'
    }],
    ['헤드폰|헤드셋|해드폰', 'headphones|headset|over-ear headphones', 'elec.audio', { e: '🎧' }],

    /* ── remotes ── */
    ['리모컨|리모콘|티비 리모컨|TV 리모컨|리모트|티비리모콘|텔레비전 리모컨', 'remote|tv remote|remote control|clicker', 'elec.remote', { e: '📺' }],
    ['에어컨 리모컨|에어콘 리모컨|에어컨 리모콘|냉방기 리모컨', 'air conditioner remote|ac remote|aircon remote', 'elec.remote', {
      e: '❄️', adjust: { living: 10, master: 8, bedroom: 7, storage: 3 },
      spots: { living: 'tv_stand living_shelf sofa_gap coffee_table', beds: 'nightstand bed_covers dresser_top' },
      tips: 'season_storage other_things_under kids_pets'
    }],
    ['선풍기 리모컨|선풍기 리모콘|서큘레이터 리모컨', 'fan remote', 'elec.remote', { tips: 'season_storage other_things_under kids_pets' }],
    ['셋톱박스 리모컨|셋탑 리모컨|인터넷TV 리모컨|IPTV 리모컨|케이블 리모컨', 'set-top box remote|cable remote|streaming remote|fire stick remote|roku remote|apple tv remote', 'elec.remote', { e: '📺' }],
    ['조명 리모컨|전등 리모컨|불 리모컨|무드등 리모컨', 'light remote|lamp remote|ceiling light remote', 'elec.remote', { adjust: { master: 9, bedroom: 9, living: 8 } }],

    /* ── chargers ── */
    ['충전기|충전 어댑터|충전기 머리|아답터', 'charger|charging adapter|wall charger|power adapter|charging brick', 'elec.charger', { e: '🔌' }],
    ['휴대폰 충전기|핸드폰 충전기|폰 충전기|고속 충전기', 'phone charger', 'elec.charger', { e: '🔌' }],
    ['충전 케이블|충전선|충전기 선|케이블|충전 줄|USB 케이블', 'charging cable|usb cable|charger cable|cable|cord', 'elec.charger', { e: '🔌' }],
    ['보조배터리|보조 밧데리|파워뱅크|외장 배터리', 'power bank|portable charger|battery pack', 'elec.charger', { e: '🔋', adjust: { dressing: 6, entrance: 5 }, spots: { '*': 'bag_inside charging_spot drawers' } }],
    ['노트북 충전기|노트북 어댑터|노트북 아답터|맥북 충전기', 'laptop charger|laptop adapter|laptop power brick|macbook charger', 'elec.charger', { adjust: { study: 10, living: 6, work: 7 }, spots: { '*': 'bag_inside under_desk charging_spot' } }],
    ['무선 충전기|무선충전 패드|충전 패드|맥세이프', 'wireless charger|charging pad|magsafe charger', 'elec.charger'],

    /* ── umbrellas and bags ── */
    ['우산|장우산|긴 우산', 'umbrella|brolly', 'carry.umbrella', { e: '☂️' }],
    ['접이식 우산|3단 우산|접는 우산|삼단 우산', 'folding umbrella|compact umbrella|travel umbrella', 'carry.umbrella', { e: '🌂', adjust: { dressing: 6 }, spots: { '*': 'bag_inside car_door_pocket door_hook' } }],
    ['양산|우양산', 'parasol|sun umbrella', 'carry.umbrella', { e: '⛱️' }],
    ['가방|빽', 'bag', 'carry.bag', { e: '👜' }],
    ['백팩|배낭|등가방|백펙', 'backpack|rucksack|knapsack', 'carry.bag', { e: '🎒' }],
    ['핸드백|손가방|숄더백', 'handbag|purse|shoulder bag', 'carry.bag', { e: '👜' }],
    ['에코백|장바구니|천가방|시장가방', 'eco bag|reusable bag|shopping bag|canvas bag', 'carry.bag', {
      adjust: { entrance: 9, kitchen: 7, car: 6 },
      spots: { kitchen: 'lower_cabinet fridge_side', entrance: 'entrance_hook shoe_cabinet', car: 'car_trunk' }
    }],
    ['파우치|화장품 파우치|작은 주머니 가방', 'pouch|makeup bag|cosmetic bag', 'carry.bag', { spots: { '*': 'bag_inside vanity sink_ledge' } }],

    /* ── jewelry and hair ── */
    ['반지|결혼반지|커플링|가락지', 'ring|wedding ring|engagement ring|wedding band', 'acc.jewelry', {
      e: '💍', spots: { bathroom: 'sink_ledge soap_dish sink_drain', kitchen: 'sink_window counter' }
    }],
    ['귀걸이|귀고리|이어링|귀걸이 한 짝|귀거리', 'earring|earrings|ear stud|hoop earrings', 'acc.jewelry', {
      spots: { beds: 'vanity accessory_tray bed_covers floor_where_dropped' },
      tips: 'flashlight_floor took_off_wash vacuum_check'
    }],
    ['목걸이|목거리|체인 목걸이', 'necklace|chain necklace', 'acc.jewelry', { e: '📿' }],
    ['팔찌|브레이슬릿', 'bracelet|bangle', 'acc.jewelry'],
    ['손목시계|시계|메탈 시계', 'watch|wristwatch', 'acc.jewelry', {
      e: '⌚', spots: { bathroom: 'sink_ledge', beds: 'nightstand vanity accessory_tray', '*': 'coat_pockets bag_inside' },
      tips: 'wearing_it took_off_wash pockets_yesterday'
    }],
    ['머리끈|머리 고무줄|헤어끈|머리 묶는 끈', 'hair tie|hair elastic|ponytail holder|hair bobble', 'acc.hair', { e: '🎀' }],
    ['머리핀|실핀|똑딱핀|헤어핀|삔', 'hair pin|hair clip', 'acc.hair'],
    ['빗|머리빗|꼬리빗', 'comb|hair comb', 'acc.hair', { adjust: { bathroom: 9, master: 8 } }],

    /* ── grooming ── */
    ['손톱깎이|손톱깍이|손톱깎기|손톱깍기|네일 클리퍼|쓰메끼리', 'nail clipper|nail clippers|nail cutter|toenail clipper', 'groom.tools', {
      e: '💅', adjust: { living: 9, bathroom: 8, master: 8 },
      spots: { living: 'tv_stand living_basket coffee_table sofa_gap' }
    }],
    ['족집게|쪽집게|핀셋|족찝게', 'tweezers|tweezer', 'groom.tools'],
    ['면도기|면도칼|일회용 면도기', 'razor|shaver|safety razor|disposable razor', 'groom.tools', { e: '🪒', adjust: { bathroom: 10 } }],
    ['귀이개|귀파개|귀후비개', 'ear pick|ear cleaner|ear spoon', 'groom.tools', { adjust: { living: 8, bathroom: 8, master: 8 } }],

    /* ── desk things ── */
    ['볼펜|펜|볼팬|젤펜', 'pen|ballpoint pen|ballpoint|biro|gel pen', 'office.pen', { e: '🖊️' }],
    ['연필|몽당연필', 'pencil|wooden pencil', 'office.pen', { e: '✏️' }],
    ['지우개|지우게|고무 지우개', 'eraser|rubber', 'office.pen', { tips: 'flashlight_floor other_things_under' }],
    ['가위|가새|문구 가위', 'scissors|pair of scissors', 'office.cut', { e: '✂️', adjust: { kitchen: 8, living: 7 } }],
    ['테이프|스카치테이프|투명 테이프|셀로판테이프|박스테이프|택배 테이프', 'tape|scotch tape|sticky tape|sellotape|clear tape|packing tape', 'office.cut', { adjust: { entrance: 5, storage: 5 } }],
    ['풀|딱풀|물풀', 'glue|school glue|paste', 'office.cut'],
    ['자|30cm 자|플라스틱 자|쇠자|눈금자', 'ruler|straightedge', 'office.cut', { e: '📏' }],
    ['커터칼|카터칼|문구용 칼|커터', 'box cutter|utility knife|cutter|stanley knife', 'office.cut', { adjust: { workshop: 8, entrance: 5, storage: 5 } }],
    ['스테이플러|호치키스|스템플러|스테플러', 'stapler', 'office.cut'],
    ['책|도서|읽던 책', 'book|the book i was reading|paperback|hardcover', 'office.book', { e: '📖' }],
    ['공책|노트|연습장|필기 노트', 'notebook|exercise book|notepad', 'office.paper', { e: '📓' }],
    ['다이어리|플래너|수첩|일기장|스케줄러', 'diary|planner|journal|agenda', 'office.paper', { e: '📔' }],
    ['필통|연필통|펜슬케이스', 'pencil case|pencil box|pencil pouch', 'office.pen', {
      adjust: { kids: 10 }, spots: { kids: 'kids_bag kids_desk kids_bed', '*': 'bag_inside desk_top' }, tips: 'school_left bag_all'
    }],

    /* ── papers that matter ── */
    ['도장|인감|인감도장|막도장', 'seal|name stamp|personal seal|signature stamp', 'office.docs', {
      e: '🔏', adjust: { master: 9, study: 9 },
      spots: { master: 'dresser_drawer wardrobe_safe vanity', study: 'desk_drawer doc_folder' },
      tips: 'safe_place bag_all'
    }],
    ['여권|패스포트', 'passport', 'office.docs', {
      e: '🛂', adjust: { master: 9, dressing: 6, storage: 5 },
      spots: { master: 'dresser_drawer wardrobe_safe nightstand', '*': 'suitcase_inside doc_folder bag_inside drawers' },
      tips: 'suitcase_tip safe_place bag_all'
    }],
    ['통장|은행 통장|적금 통장|예금 통장', 'bankbook|passbook', 'office.docs', { e: '🏦', adjust: { master: 10 }, tips: 'safe_place docs_pile' }],
    ['비밀번호 메모|비밀번호 적은 종이|비번 메모|와이파이 비밀번호', 'password note|password list|wifi password', 'office.docs', {
      adjust: { study: 10, living: 7 }, spots: { '*': 'desk_drawer under_papers fridge_door bookshelf_between' }, tips: 'safe_place docs_pile'
    }],

    /* ── medicine and health ── */
    ['약|상비약|먹는 약|알약|약봉지|처방약', 'medicine|medication|pills|meds|tablets', 'health.medicine', { e: '💊' }],
    ['감기약|종합감기약|기침약|콧물약', 'cold medicine|flu medicine|cough medicine', 'health.medicine'],
    ['진통제|두통약|타이레놀|해열제|해열진통제', 'painkiller|pain reliever|headache medicine|tylenol|aspirin|ibuprofen|paracetamol', 'health.medicine'],
    ['소화제|소화약|속쓰림약', 'digestive medicine|antacid|indigestion medicine', 'health.medicine'],
    ['반창고|밴드|대일밴드|일회용 밴드|상처 밴드', 'band-aid|bandage|plaster|adhesive bandage|sticking plaster', 'health.medicine', { e: '🩹', adjust: { bathroom: 7 } }],
    ['연고|상처 연고|후시딘|마데카솔|바르는 약', 'ointment|antibiotic ointment|first aid cream', 'health.medicine'],
    ['체온계|귀 체온계|비접촉 체온계|체온게', 'thermometer|fever thermometer|ear thermometer', 'health.device', { e: '🌡️', adjust: { kitchen: 6, kids: 6 }, spots: { '*': 'medicine_box drawers nightstand' } }],
    ['영양제|비타민|종합비타민|건강기능식품', 'vitamins|supplements|multivitamin|vitamin', 'health.medicine', {
      adjust: { kitchen: 10, dining: 8 },
      spots: { kitchen: 'counter dining_table upper_cabinet fridge_top', dining: 'dining_table sideboard' }
    }],
    ['마스크|KF94|일회용 마스크|면 마스크', 'mask|face mask|kf94 mask|n95|surgical mask', 'health.daily', {
      e: '😷', adjust: { entrance: 10, car: 6, dressing: 5 },
      spots: { entrance: 'key_tray shoe_cabinet_top shoe_cabinet entrance_hook', '*': 'coat_pockets bag_inside car_console' },
      tips: 'pockets_yesterday spare_stock'
    }],
    ['콘택트렌즈|렌즈|컨택트렌즈|소프트렌즈|하드렌즈|일회용 렌즈', 'contact lens|contact lenses|contacts', 'health.daily', {
      e: '👁️', adjust: { bathroom: 10, master: 7, bedroom: 7, entrance: 1 },
      spots: { bathroom: 'sink_ledge mirror_cabinet sink_drain bath_floor', beds: 'nightstand vanity floor_where_dropped' },
      tips: 'flashlight_floor spare_stock'
    }],
    ['렌즈통|렌즈 케이스|렌즈 보관통', 'lens case|contact lens case', 'health.daily', {
      adjust: { bathroom: 10, master: 7, entrance: 1 },
      spots: { bathroom: 'sink_ledge mirror_cabinet', '*': 'bag_inside makeup_pouch nightstand' }
    }],
    ['교정기|유지장치|치아 교정기|리테이너|투명 교정기', 'retainer|dental retainer|aligner|invisalign', 'health.device', {
      e: '🦷', adjust: { bathroom: 9, kitchen: 7, dining: 7, master: 8, bedroom: 8, kids: 7 },
      spots: { kitchen: 'dining_table counter', dining: 'dining_table', bathroom: 'sink_ledge mirror_cabinet', beds: 'nightstand bed_covers', '*': 'bag_inside coat_pockets' },
      tips: 'napkin_trash bag_all school_left'
    }],
    ['보청기|보청기 한쪽', 'hearing aid|hearing aids', 'health.device', {
      adjust: { master: 10, bathroom: 7, living: 8 },
      spots: { beds: 'nightstand bed_covers', bathroom: 'sink_ledge', '*': 'coat_pockets floor_where_dropped' },
      tips: 'flashlight_floor kids_pets laundry_check'
    }],
    ['틀니|의치', 'dentures|false teeth|denture', 'health.device', {
      e: '🦷', adjust: { bathroom: 10, master: 9, kitchen: 5 },
      spots: { bathroom: 'sink_ledge mirror_cabinet', beds: 'nightstand', kitchen: 'dining_table counter' },
      tips: 'napkin_trash ask_family'
    }],

    /* ── beauty ── */
    ['립밤|립밥|입술 보호제|챕스틱|립케어', 'lip balm|chapstick|lip salve', 'beauty.makeup', {
      adjust: { living: 6, entrance: 4, car: 5, dressing: 8 },
      spots: { '*': 'coat_pockets bag_inside makeup_pouch nightstand' },
      tips: 'pockets_yesterday laundry_check rolled_under'
    }],
    ['립스틱|루즈', 'lipstick', 'beauty.makeup', { e: '💄', spots: { '*': 'makeup_pouch bag_inside vanity' } }],
    ['핸드크림|손크림|핸드 로션', 'hand cream|hand lotion', 'beauty.makeup', {
      adjust: { living: 7, study: 6, car: 5, work: 5, kitchen: 4 },
      spots: { '*': 'bag_inside coat_pockets desk_top nightstand' }
    }],
    ['선크림|썬크림|자외선 차단제|선블록|선로션|썬블럭', 'sunscreen|sunblock|sun cream', 'beauty.makeup', { e: '🧴', adjust: { entrance: 6, car: 4 }, tips: 'bag_all season_storage' }],
    ['향수|퍼퓸|미니 향수', 'perfume|cologne|fragrance', 'beauty.makeup'],

    /* ── tools ── */
    ['망치|장도리|해머|함마|쇠망치', 'hammer|claw hammer', 'tool.hand', { e: '🔨' }],
    ['드라이버|스크루드라이버|도라이바|드라이바', 'screwdriver', 'tool.hand', { e: '🪛' }],
    ['십자드라이버|십자 도라이바|플러스 드라이버', 'phillips screwdriver|cross screwdriver|cross-head screwdriver', 'tool.hand', { e: '🪛' }],
    ['일자드라이버|일자 도라이바|마이너스 드라이버', 'flathead screwdriver|flat screwdriver|slotted screwdriver', 'tool.hand', { e: '🪛' }],
    ['펜치|뻰찌|플라이어|뺀치', 'pliers|combination pliers', 'tool.hand'],
    ['니퍼|닛빠|니빠|전선 니퍼', 'wire cutters|nippers|side cutters|diagonal cutters', 'tool.hand'],
    ['스패너|렌치|스파나|스페너', 'wrench|spanner', 'tool.hand', { e: '🔧' }],
    ['몽키스패너|몽키|멍키스패너|몽키렌치', 'adjustable wrench|adjustable spanner|monkey wrench|crescent wrench', 'tool.hand', { e: '🔧' }],
    ['줄자|쥴자|메저', 'tape measure|measuring tape|tape rule', 'tool.hand', { e: '📏', adjust: { living: 5, study: 4 }, spots: { '*': 'toolbox junk_drawer last_project' } }],
    ['전동드릴|드릴|전동 드라이버|충전 드릴|임팩 드릴', 'drill|power drill|cordless drill|electric drill|drill driver', 'tool.power', { e: '🪛' }],
    ['육각렌치|육각 랜치|L렌치|엘렌치|이케아 렌치', 'allen key|hex key|allen wrench|hex wrench', 'tool.hand', {
      adjust: { living: 5, study: 5, kitchen: 4 },
      spots: { '*': 'junk_drawer toolbox last_project' },
      tips: 'last_project_tip tidy_spot flashlight_floor'
    }],
    ['톱|쇠톱|목공톱|실톱', 'saw|hand saw|hacksaw', 'tool.hand', { e: '🪚' }],
    ['못|쇠못|콘크리트 못', 'nail|nails', 'tool.hardware'],
    ['나사|나사못|피스|스크류', 'screw|screws', 'tool.hardware', { e: '🔩' }],
    ['손전등|후레쉬|후레시|플래시|플래쉬', 'flashlight|torch', 'home.supplies', {
      e: '🔦', adjust: { entrance: 9, master: 5, car: 4 },
      spots: { entrance: 'shoe_cabinet shoe_cabinet_top', '*': 'junk_drawer drawers nightstand' }
    }],
    ['건전지|배터리|밧데리|AA 건전지|AAA 건전지', 'battery|batteries|aa battery|aaa battery', 'home.supplies', { e: '🔋', spots: { '*': 'junk_drawer drawers tv_stand' } }],

    /* ── kitchen things that wander ── */
    ['병따개|오프너|병뚜껑 따개', 'bottle opener|opener', 'kitchen.tool', { spots: { kitchen: 'kitchen_drawer fridge_door junk_drawer utensil_holder' } }],
    ['와인오프너|와인 따개|코르크 따개|코르크스크류', 'corkscrew|wine opener|wine key', 'kitchen.tool', { e: '🍷' }],
    ['텀블러|텀블라|보온컵', 'tumbler|travel mug|insulated cup', 'kitchen.tableware', {
      e: '🥤', adjust: { car: 6, work: 6, study: 5, entrance: 3 },
      spots: { car: 'car_console car_door_pocket', work: 'work_desk work_bag', '*': 'bag_inside surfaces' },
      tips: 'rooms_cups car_check store_borrowed'
    }],
    ['물병|물통|보틀|생수병|수통', 'water bottle|bottle|drink bottle|flask', 'kitchen.tableware', {
      adjust: { car: 6, kids: 5, gym: 6, work: 5, entrance: 4 },
      spots: { car: 'car_console car_door_pocket', kids: 'kids_bag kids_desk', gym: 'gym_bag', '*': 'bag_inside surfaces' },
      tips: 'bag_all school_left car_check'
    }],
    ['라이터|라이타|가스 라이터|점화기', 'lighter|cigarette lighter|gas lighter', 'carry.smoke', {
      e: '🔥', adjust: { kitchen: 7, living: 5 }, spots: { kitchen: 'junk_drawer kitchen_drawer stove_top' }
    }],

    /* ── tech ── */
    ['USB 메모리|USB|유에스비|USB 스틱|메모리 스틱|이동식 디스크', 'usb drive|flash drive|usb stick|thumb drive|memory stick|pen drive', 'elec.media', { e: '💾' }],
    ['SD카드|메모리카드|마이크로 SD|마이크로SD 카드', 'sd card|memory card|micro sd card|microsd', 'elec.media', {
      spots: { '*': 'device_plugged desk_drawer camera_bag' }, tips: 'device_still_in flashlight_floor'
    }],
    ['마우스|무선 마우스|블루투스 마우스', 'mouse|computer mouse|wireless mouse', 'elec.computer', { e: '🖱️', spots: { '*': 'bag_inside desk_top under_papers' } }],
    ['태블릿|아이패드|갤럭시 탭|탭|패드|테블릿|타블렛', 'tablet|ipad|galaxy tab', 'elec.computer', {
      e: '📱', adjust: { living: 9, master: 9, bedroom: 9, kids: 7, kitchen: 5 },
      spots: { living: 'sofa_gap blanket_under coffee_table', beds: 'bed_covers bed_gap nightstand', '*': 'bag_inside under_papers charging_spot' },
      tips: 'find_my other_things_under kids_pets'
    }],
    ['노트북|랩탑|맥북|놋북|노트북 컴퓨터', 'laptop|notebook computer|macbook', 'elec.computer', { e: '💻' }],
    ['게임기|닌텐도|스위치|닌텐도 스위치|플스|플레이스테이션|휴대용 게임기', 'game console|nintendo switch|switch|playstation|handheld console|xbox', 'elec.game', { e: '🎮' }],
    ['게임 컨트롤러|조이콘|게임패드|조이스틱|듀얼센스|컨트롤러', 'game controller|controller|joy-con|gamepad|joystick', 'elec.game', { e: '🎮' }],

    /* ── kids ── */
    ['장난감|완구|장남감|놀잇감', 'toy|toys|plaything', 'kids.toy', { e: '🧸' }],
    ['레고|블록|레고 조각|레고 블럭|블럭', 'lego|legos|lego piece|building blocks|bricks', 'kids.toy', { e: '🧱', tips: 'flashlight_floor vacuum_check kids_pets' }],
    ['인형|곰인형|봉제인형', 'doll|stuffed animal|plush toy|teddy bear|plushie|soft toy', 'kids.toy', { e: '🧸' }],
    ['애착인형|애착 토끼|잠잘 때 안는 인형', 'comfort toy|lovey|security toy|favorite stuffed animal', 'kids.toy', {
      e: '🐰', adjust: { kids: 10, living: 8, master: 7, car: 7 },
      spots: { kids: 'kids_bed bed_gap toy_box', car: 'car_backseat car_seat_gap', '*': 'bed_covers stroller_basket diaper_bag' },
      tips: 'kids_pets wash_day car_check'
    }],
    ['쪽쪽이|공갈젖꼭지|공갈|노리개 젖꼭지|쭉쭉이', 'pacifier|dummy|binky|soother', 'kids.baby', {
      e: '🍼', spots: { kids: 'kids_bed under_furniture diaper_bag', '*': 'bed_covers sofa_gap diaper_bag stroller_basket' },
      tips: 'flashlight_floor bag_all kids_pets'
    }],
    ['책가방|학교 가방|초등 가방', 'school bag|book bag|school backpack', 'kids.school', {
      e: '🎒', spots: { kids: 'kids_desk kids_bed door_hook', entrance: 'entrance_floor entrance_hook', living: 'sofa_side' },
      tips: 'school_left car_check ask_family'
    }],
    ['실내화|실내화 한 짝|학교 실내화', 'indoor shoes|school slippers|indoor school shoes', 'kids.school', {
      e: '👟', adjust: { entrance: 10, kids: 7, utility: 6, balcony: 6, bathroom: 5 },
      spots: { entrance: 'shoe_cabinet entrance_floor', balcony: 'drying_rack', bathroom: 'bath_floor', '*': 'kids_bag' },
      tips: 'dried_shoes school_left'
    }],
    ['줄넘기|줄넘기 줄|음악 줄넘기', 'jump rope|skipping rope', 'sport.gear', {
      adjust: { kids: 8, entrance: 9 }, spots: { entrance: 'shoe_cabinet entrance_hook', kids: 'kids_bag toy_box' }, tips: 'school_left bag_all'
    }],
    ['리코더|피리|리코오더|소프라노 리코더', 'recorder|school recorder', 'hobby.music', {
      adjust: { kids: 10 }, spots: { kids: 'kids_bag kids_desk kids_shelf' }, tips: 'school_left bag_all'
    }],

    /* ── clothes that go missing ── */
    ['양말|양말 한 짝|양발|짝짝이 양말', 'sock|socks|one sock|missing sock', 'wear.under', { e: '🧦', tips: 'pair_inside wash_day' }],
    ['장갑|장갑 한 짝|겨울 장갑|털장갑|가죽장갑', 'gloves|glove|winter gloves|one glove', 'wear.acc', { e: '🧤', spots: { '*': 'coat_pockets bag_inside car_door_pocket' } }],
    ['모자|캡모자|야구모자|볼캡', 'hat|cap|baseball cap', 'wear.acc', { e: '🧢' }],
    ['목도리|머플러|목두리', 'scarf|muffler|winter scarf', 'wear.acc', { e: '🧣' }],
    ['벨트|허리띠|혁대|밸트', 'belt|waist belt', 'wear.acc', {
      adjust: { dressing: 10, master: 8, bedroom: 8, entrance: 2 },
      spots: { '*': 'pants_loops wardrobe hanger_rail' }, tips: 'wash_day'
    }],
    ['넥타이|타이', 'tie|necktie', 'wear.acc', { e: '👔', adjust: { dressing: 10, master: 8, bedroom: 8, entrance: 2, car: 4 } }],

    /* ── pets and tiny things ── */
    ['강아지 목줄|목줄|리드줄|산책줄|개줄', 'dog leash|leash|dog lead', 'pet.supplies', { e: '🦮', rooms: { entrance: 10, living: 6, hallway: 5, car: 4, balcony: 4 } }],
    ['킥보드|전동 킥보드|씽씽카|퀵보드', 'kick scooter|scooter|electric scooter|e-scooter', 'sport.gear', {
      e: '🛴', rooms: { entrance: 10, balcony: 8, garage: 8, yard: 7, hallway: 6, storage: 6, kids: 3 },
      spots: { entrance: 'door_outside entrance_floor', balcony: 'balcony_corner', yard: 'porch yard_shed', '*': 'door_behind' }
    }],
    ['단추|떨어진 단추', 'button|buttons|loose button', 'tiny.parts', { adjust: { utility: 6, dressing: 7 } }],
    ['귀걸이 뒷마개|귀걸이 침|귀걸이 캐치|귀걸이 고무', 'earring back|earring backs|earring stopper|butterfly back', 'tiny.parts']
  ]);
})(globalThis.WDIPI);
