/* where-did-i-put-it — keyword rules for things that are not in the item list.
 *
 * When someone types a name the engine has never seen ("무선충전거치대",
 * "unicorn night light"), these rules guess what kind of thing it is from the
 * words inside it. First match wins, so order matters: specific before general.
 *
 * Row: [category id, korean pattern, english pattern]
 *   korean pattern  — tested against the name with spaces removed
 *   english pattern — tested against the lowercased name, word by word */
(function (W) {
  'use strict';
  W.KEYWORDS = [
    /* food first: 쿠키, 위스키, 티백 must not be read as 키 (key) or 백 (bag) */
    ['kitchen.food', '쿠키|과자|라면|국수|빵$|떡$|쌀$|소금|설탕|간장|된장|고추장|참기름|식용유|커피|원두|티백|녹차|홍차|주스|음료|우유|사탕|초콜릿|초콜렛|젤리|껌$|김$|소스|양념|통조림|참치|위스키|맥주|소주|와인$|막걸리|술$|간식|반찬|김치|시리얼|견과|아몬드|꿀$|잼$|케첩|마요네즈|식초|후추|밀가루|분유|이유식',
      'cookie|snack|chips|crisps|ramen|noodle|bread|rice|salt|sugar|sauce|oil|coffee|tea|juice|milk|candy|sweets|chocolate|gum|jelly|cereal|nuts|honey|jam|ketchup|mayo|vinegar|pepper|flour|wine|beer|whisky|whiskey|soda|food|spice|seasoning'],

    ['elec.remote', '리모컨|리모콘|리모트', 'remote|clicker'],
    ['carry.earbuds', '이어폰|이어버드|버즈|에어팟|워치$|스마트밴드', 'earbud|earbuds|earphone|earphones|airpod|airpods|smartwatch|fitbit'],
    ['elec.charger', '충전기|충전선|충전케이블|케이블|어댑터|아답터|젠더|보조배터리|멀티탭|연장선|전원선|코드$|허브$|거치대', 'charger|cable|cord|adapter|adaptor|dongle|hub|power bank|power strip|extension'],
    ['carry.keys', '열쇠|키$|키링|카드키', 'key|keys|fob|keychain|keyring|keycard'],
    ['carry.wallet', '지갑|카드$|신분증|면허증|회원증|멤버십', 'wallet|card|cards|license|licence|membership|badge'],
    ['carry.phone', '휴대폰|핸드폰|스마트폰|폰$', 'phone|iphone|smartphone|mobile'],
    ['carry.glasses', '안경|선글라스|글라스$|고글', 'glasses|sunglasses|spectacles|goggles|shades'],
    ['carry.umbrella', '우산|양산', 'umbrella|parasol'],
    ['carry.smoke', '담배|라이터|전자담배|재떨이', 'cigarette|cigarettes|lighter|vape|ashtray|cigar'],

    ['elec.game', '게임기|게임팩|게임칩|닌텐도|플스|플레이스테이션|엑스박스|조이콘|컨트롤러|vr', 'console|nintendo|playstation|xbox|controller|gamepad|cartridge|joystick|vr'],
    ['elec.camera', '카메라|삼각대|캠$|드론|짐벌|셀카봉|필름', 'camera|tripod|gopro|drone|gimbal|selfie|film|lens cap'],
    ['elec.audio', '스피커|마이크|헤드폰|헤드셋|라디오|녹음기|턴테이블|엠피쓰리|mp3|cd$|lp$', 'speaker|microphone|mic|headphone|headphones|headset|radio|recorder|turntable|vinyl|mp3|cd'],
    ['elec.media', 'usb|유에스비|메모리|sd카드|외장하드|유심|otp|하드디스크|ssd', 'usb|flash drive|memory card|sd card|sim|hard drive|ssd|otp'],
    ['elec.computer', '노트북|태블릿|아이패드|키보드|마우스|모니터|공유기|웹캠|프린터|잉크|토너|전자책|이북|터치펜|펜슬$', 'laptop|tablet|ipad|keyboard|mouse|monitor|router|webcam|printer|ink|toner|kindle|ereader|stylus|modem'],

    ['tool.power', '전동|드릴|그라인더|직소|샌더|인두|컴프레서|임팩|비트$', 'drill|grinder|jigsaw|sander|soldering|compressor|impact driver|power tool|drill bit'],
    ['tool.hardware', '못$|나사|볼트|너트|와셔|앙카|경첩|케이블타이|본드|접착제|실리콘|윤활|자물쇠|체인$|철사|밧줄|로프|바퀴$|청테이프|절연테이프|양면테이프', 'nail|nails|screw|screws|bolt|nut|washer|anchor|hinge|zip tie|glue|adhesive|silicone|lubricant|padlock|chain|wire|rope|caster|duct tape|electrical tape'],
    ['tool.paint', '페인트|롤러|사포|퍼티|니스|스프레이페인트|벽지|도배', 'paint|roller|sandpaper|putty|varnish|primer|wallpaper|paintbrush'],
    ['tool.garden', '화분|모종삽|호미|비료|씨앗|모종|물조리개|물뿌리개|호스|전지가위|갈퀴|흙$|상토|원예|텃밭|잔디', 'plant|pot|planter|trowel|fertilizer|seeds|seedling|watering can|hose|pruner|shears|rake|soil|garden|gardening|lawn'],
    ['tool.car', '차량용|자동차|세차|블랙박스|하이패스|주차|타이어|와이퍼|점프선|햇빛가리개', 'car|vehicle|dash cam|dashcam|parking|tire|tyre|wiper|jumper|windshield|toll'],
    ['tool.bike', '자전거|킥보드|헬멧|스쿠터|안장|펌프$', 'bike|bicycle|scooter|helmet|saddle|pump'],
    ['tool.hand', '드라이버|렌치|스패너|망치|톱$|펜치|니퍼|플라이어|줄자|수평계|공구|사다리|클램프|끌$|대패|작업장갑|보안경', 'hammer|wrench|spanner|pliers|screwdriver|saw|tape measure|level|tool|tools|toolbox|ladder|clamp|chisel|crowbar|mallet'],

    ['office.docs', '서류|증명서|확인서|계약서|보증서|영수증|고지서|통장|도장|인감|신청서|등본|초본|보험|청구서|명세서|설명서|매뉴얼|티켓|승차권|탑승권|진단서|처방전|증서|증$', 'document|documents|certificate|contract|warranty|receipt|bill|invoice|statement|passport|manual|ticket|policy|prescription|deed|papers|form|visa'],
    ['office.book', '책$|북$|잡지|만화|사전|교과서|문제집|참고서|소설|동화|그림책|신문', 'book|books|magazine|comic|dictionary|textbook|workbook|novel|newspaper'],
    ['office.paper', '공책|노트$|수첩|메모|봉투|파일$|바인더|종이|a4|스티커|라벨|엽서|포장지|편지지|색인', 'notebook|notepad|memo|envelope|folder|binder|paper|sticker|label|postcard|wrapping|index card'],
    ['office.pen', '펜$|연필|마커|샤프|매직|사인펜|형광펜|만년필|분필|수정테이프|수정액|심$', 'pen|pencil|marker|highlighter|sharpie|crayon pen|chalk|lead'],
    ['office.cut', '가위|풀$|테이프|자$|클립|집게$|스테이플|호치키스|펀치|압정|자석|포스트잇|계산기|고무줄|각도기|컴퍼스|돋보기', 'scissors|glue|tape|ruler|clip|clips|stapler|staples|punch|thumbtack|magnet|sticky note|post-it|calculator|rubber band|protractor|magnifying'],
    ['art.supplies', '물감|크레파스|크레용|색연필|스케치북|도화지|색종이|점토|찰흙|팔레트|이젤|파스텔|붓$|먹$|벼루|화선지|비즈|반짝이', 'paint set|watercolor|crayon|crayons|colored pencil|sketchbook|clay|palette|easel|pastel|origami|beads|glitter|canvas'],
    ['craft.sewing', '바늘|실$|실타래|원단|천$|지퍼|뜨개|코바늘|대바늘|털실|자수|재봉|골무|시침핀|옷핀', 'needle|thread|fabric|zipper|knitting|crochet|yarn|embroidery|sewing|thimble|bobbin|safety pin'],

    ['wear.season', '수영복|래시가드|우비|우의|한복|교복|도복|스키복|체육복|코스튬|유니폼', 'swimsuit|swimwear|raincoat|poncho|uniform|costume|ski jacket|snow pants|wetsuit|hanbok'],
    ['wear.shoes', '신발|운동화|구두|슬리퍼|부츠|샌들|장화|로퍼|힐$|깔창|신발끈|축구화|등산화|크록스', 'shoe|shoes|sneaker|sneakers|trainers|slipper|slippers|boot|boots|sandal|sandals|heels|loafer|loafers|insole|shoelace|cleats|crocs'],
    ['wear.under', '양말|속옷|팬티|브라$|브래지어|스타킹|내복|러닝$|런닝|레깅스$', 'sock|socks|underwear|panties|bra|stockings|tights|boxers|briefs|undershirt'],
    ['wear.acc', '모자|장갑|목도리|스카프|벨트|넥타이|손수건|머플러|비니|귀마개|토시', 'hat|cap|beanie|glove|gloves|mitten|mittens|scarf|belt|tie|handkerchief|bandana|earmuffs'],
    ['wear.clothes', '옷$|셔츠|바지|치마|원피스|자켓|재킷|코트|점퍼|패딩|니트|스웨터|조끼|잠옷|후드|청바지|블라우스|가디건|카디건|정장|반바지|티$|티셔츠|맨투맨|바람막이', 'shirt|pants|trousers|skirt|dress|jacket|coat|sweater|jumper|vest|pajamas|pyjamas|hoodie|jeans|blouse|cardigan|suit|shorts|tee|sweatshirt|clothes|leggings'],
    ['acc.jewelry', '반지|귀걸이|귀고리|목걸이|팔찌|발찌|시계$|브로치|펜던트|보석|진주|커프스', 'ring|earring|earrings|necklace|bracelet|anklet|watch|brooch|pendant|jewelry|jewellery|cufflink|cufflinks'],
    ['acc.hair', '머리끈|머리핀|머리띠|헤어밴드|빗$|집게핀|곱창|가발|고무줄', 'hair tie|hair clip|hairpin|headband|comb|hairbrush|scrunchie|wig|barrette'],
    ['carry.bag', '가방|백팩|배낭|파우치|백$|쇼핑백|보따리', 'bag|backpack|purse|pouch|handbag|tote|satchel|briefcase'],

    ['groom.appliance', '드라이기|드라이어|고데기|전기면도기|바리깡|이발기|제모기|전동칫솔|구강세정기', 'hair dryer|hairdryer|straightener|curling iron|electric shaver|trimmer|epilator|electric toothbrush|water flosser'],
    ['groom.tools', '면도|손톱|족집게|눈썹칼|손거울|귀이개|각질', 'razor|nail clipper|tweezers|nail file|shaving|pumice'],
    ['bath.supplies', '칫솔|치약|샴푸|린스|컨디셔너|비누|바디워시|수건|타월|타올|샤워|치실|가글|때수건|목욕', 'toothbrush|toothpaste|shampoo|conditioner|soap|body wash|towel|shower|floss|mouthwash|loofah|bath'],
    ['beauty.makeup', '크림$|로션|스킨$|토너|에센스|세럼|앰플|팩$|립$|립스틱|틴트|섀도|파운데이션|쿠션팩트|마스카라|화장|향수|매니큐어|클렌징|아이라이너|퍼프|왁스|스프레이$|염색', 'cream|lotion|toner|serum|essence|lipstick|lip gloss|tint|eyeshadow|foundation|mascara|makeup|perfume|cologne|nail polish|cleanser|eyeliner|concealer|blush|deodorant|moisturizer'],
    ['health.device', '체온계|혈압계|체중계|혈당|찜질|마사지|안마|보호대|지팡이|목발|교정기|보청기|틀니', 'thermometer|blood pressure|scale|glucose|massager|massage gun|heating pad|brace|cane|crutch|crutches|retainer|hearing aid|dentures|inhaler'],
    ['health.daily', '마스크|렌즈|생리대|탐폰|면봉|손소독|소독제|핫팩|모기기피|패치$', 'mask|contact lens|contacts|pads|tampon|tampons|cotton swab|q-tip|sanitizer|earplugs|repellent|patch'],
    ['health.medicine', '약$|연고|파스|밴드$|반창고|영양제|비타민|시럽|알약|진통제|해열제|소독약|안약|유산균|오메가|홍삼', 'medicine|medication|pill|pills|ointment|bandage|band-aid|vitamin|vitamins|syrup|painkiller|aspirin|ibuprofen|eye drops|probiotic|supplement|antacid'],

    ['kitchen.appliance', '믹서|블렌더|전기포트|커피포트|토스터|밥솥|에어프라이어|커피머신|전자레인지|오븐|착즙기|와플|인덕션|핫플레이트', 'blender|kettle|toaster|rice cooker|air fryer|coffee maker|coffee machine|microwave|juicer|waffle|mixer|food processor'],
    ['kitchen.storage', '반찬통|밀폐용기|락앤락|뚜껑|랩$|호일|지퍼백|비닐|봉지|봉투$|통$', 'container|tupperware|lid|plastic wrap|cling film|foil|zipper bag|ziploc|plastic bag|jar'],
    ['kitchen.cookware', '냄비|프라이팬|후라이팬|팬$|솥|국자|도마|식칼|칼$|주걱|뒤집개|웍', 'pot|pan|skillet|wok|ladle|cutting board|knife|spatula|turner|saucepan'],
    ['kitchen.tableware', '컵$|잔$|그릇|접시|숟가락|젓가락|수저|포크|텀블러|물병|보온병|도시락|머그|공기$|쟁반', 'cup|mug|glass|bowl|plate|dish|spoon|fork|chopsticks|tumbler|bottle|thermos|lunch box|lunchbox|tray'],
    ['kitchen.tool', '따개|오프너|필러|강판|집게|계량|타이머|행주|앞치마|채반|체$|거품기|밀대|수세미|고무장갑', 'opener|peeler|grater|tongs|measuring|timer|apron|strainer|colander|whisk|rolling pin|oven mitt|corkscrew'],

    ['laundry.tools', '빨래|옷걸이|다리미|건조대|세탁망|보풀', 'laundry|hanger|hangers|iron|ironing|clothespin|clothespins|drying rack|lint'],
    ['clean.supplies', '세제|락스|휴지|물티슈|티슈|화장지|키친타월|쓰레기봉투|종량제|탈취|방향제|유연제|제습제|표백', 'detergent|bleach|tissue|tissues|toilet paper|wet wipes|wipes|paper towel|trash bag|bin bag|garbage bag|air freshener|softener|cleaner'],
    ['clean.tools', '빗자루|쓰레받기|걸레|청소기|밀대|먼지떨이|돌돌이|솔$|청소포|스퀴지', 'broom|dustpan|mop|vacuum|duster|lint roller|scrub brush|squeegee|sponge'],
    ['home.appliance', '선풍기|가습기|제습기|히터|난로|전기장판|전기요|청정기|스탠드|서큘레이터|알람시계|온풍기', 'fan|humidifier|dehumidifier|heater|electric blanket|air purifier|lamp|alarm clock'],
    ['home.bedding', '이불|베개|담요|쿠션|방석|매트$|시트$|요$|침낭커버|안대', 'blanket|pillow|duvet|comforter|cushion|sheet|sheets|quilt|mattress pad|sleep mask|throw'],
    ['home.supplies', '건전지|배터리|전구|양초|초$|손전등|모기|살충|파리채|부채|구급|소화기|성냥', 'battery|batteries|bulb|light bulb|candle|flashlight|torch|mosquito|insecticide|bug spray|fly swatter|first aid|matches|extinguisher'],
    ['home.travel', '캐리어|여행|여권지갑|목베개|러기지', 'suitcase|luggage|travel|carry-on|neck pillow'],
    ['home.decor', '장식|트리$|액자|꽃병|달력|포스터|디퓨저|향초|인센스|오너먼트|전구줄|화환', 'decoration|decorations|ornament|ornaments|frame|vase|calendar|poster|diffuser|wreath|string lights|christmas'],

    ['kids.baby', '젖병|기저귀|아기|유아|턱받이|유모차|아기띠|이유식|치발기|딸랑이|쪽쪽이', 'baby|bottle nipple|diaper|nappy|bib|stroller|pram|pacifier|teether|rattle|sippy'],
    ['kids.school', '실내화|알림장|준비물|숙제|통신문|학교|학원|수험표|성적표|이름표|독서록', 'homework|school|permission slip|report card|name tag|lunch money'],
    ['pet.supplies', '강아지|고양이|애견|반려|사료|목줄|하네스|배변|캣|펫|햄스터|어항|개껌', 'dog|cat|pet|puppy|kitten|leash|harness|collar|litter|kibble|hamster|aquarium|catnip'],
    ['kids.toy', '장난감|인형|로봇|블록|레고|퍼즐조각|피규어|딱지|팽이|공룡|미니카|슬라임|풍선|비눗방울|요요|큐브', 'toy|toys|doll|plush|teddy|robot|blocks|lego|action figure|dinosaur|slime|balloon|bubbles|yo-yo|cube|stuffed'],

    ['leisure.camping', '텐트|캠핑|침낭|낚시|낚싯대|아이스박스|돗자리|랜턴|버너|코펠|타프|해먹|튜브|구명조끼', 'tent|camping|sleeping bag|fishing|rod|reel|cooler|lantern|camp stove|hammock|tarp|life jacket|picnic'],
    ['sport.gear', '공$|라켓|채$|요가|아령|덤벨|수영|수경|스케이트|글러브|골프|축구|농구|야구|배드민턴|탁구|등산|셔틀콕|보호대|운동|폼롤러|밴드$', 'ball|racket|racquet|bat|yoga|dumbbell|weights|swim|goggles|skate|skates|golf|soccer|football|basketball|baseball|tennis|badminton|hiking|shuttlecock|gym|foam roller'],
    ['hobby.music', '기타$|피아노|바이올린|악보|우쿨렐레|하모니카|드럼|피크$|튜너|메트로놈|플루트|오카리나|단소|악기', 'guitar|piano|violin|sheet music|ukulele|harmonica|drum|drumsticks|pick|capo|tuner|metronome|flute|instrument'],
    ['hobby.game', '보드게임|카드게임|화투|바둑|장기|체스|주사위|퍼즐|트럼프|프라모델|다트|마작|윷', 'board game|card game|playing cards|chess|dice|puzzle|jigsaw|model kit|darts|mahjong|trading cards'],
    ['memory.keepsake', '사진|앨범|편지|상장|트로피|메달|기념품|졸업|추억|청첩장', 'photo|photos|album|letter|letters|trophy|medal|souvenir|yearbook|keepsake|memento'],
    ['money.valuables', '현금|돈$|상품권|복권|쿠폰|금$|비상금|기프트|세뱃돈|외화|달러|저금통|수표', 'cash|money|gift card|voucher|lottery|coupon|gold|savings|piggy bank|cheque|check|coins'],
    ['tiny.parts', '조각|부품|핀$|캡$|마개|꼭지|고무패킹|나사캡|팁$', 'piece|part|pin|cap|tip|stopper|tiny']
  ];
})(globalThis.WDIPI);
