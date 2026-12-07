/* where-did-i-put-it — rooms, spots inside rooms, and search tips.
 *
 * ROOM_TYPES : the kinds of room the engine understands. People type any name
 *              ("공부방", "큰방", "mudroom"); the engine maps it to one of these.
 * SPOTS      : concrete places inside a room, [korean, english].
 * TIPS       : short pieces of advice shown under the answer, [korean, english]. */
(function (W) {
  'use strict';

  /* names: every way people write this kind of room, Korean and English mixed.
   * spots: fallback spots when a category has nothing more specific for the room. */
  W.ROOM_TYPES = {
    living: {
      e: '🛋️', ko: '거실', en: 'Living room',
      names: '거실|응접실|리빙룸|마루|대청|티비방|tv방|거실방|living room|livingroom|lounge|family room|sitting room|front room|tv room|den|great room',
      spots: 'sofa_gap coffee_table tv_stand living_shelf'
    },
    master: {
      e: '🛏️', ko: '안방', en: 'Main bedroom',
      names: '안방|큰방|부부방|부부침실|엄마아빠방|엄마방|아빠방|부모님방|메인침실|안방침실|master bedroom|master|main bedroom|primary bedroom|parents room|parents bedroom|our bedroom',
      spots: 'nightstand vanity bed_covers wardrobe'
    },
    bedroom: {
      e: '🚪', ko: '침실', en: 'Bedroom',
      names: '침실|작은방|내방|방|손님방|게스트룸|할머니방|할아버지방|형방|누나방|오빠방|언니방|동생방|문간방|건넌방|사랑방|옥탑방|원룸|자는방|중간방|끝방|bedroom|guest room|guest bedroom|spare room|spare bedroom|my room|room|second bedroom|third bedroom|small room',
      spots: 'nightstand room_desk bed_covers wardrobe'
    },
    kids: {
      e: '🧸', ko: '아이방', en: "Kids' room",
      names: '아이방|아이들방|애기방|아기방|아들방|딸방|어린이방|애들방|자녀방|놀이방|키즈룸|유아방|첫째방|둘째방|막내방|kids room|kid room|childs room|childrens room|nursery|playroom|play room|baby room|sons room|daughters room|toy room',
      spots: 'toy_box kids_desk kids_bed kids_shelf'
    },
    study: {
      e: '📚', ko: '서재', en: 'Study',
      names: '서재|공부방|책방|컴퓨터방|컴방|홈오피스|사무실|사무공간|독서실|게임방|피씨방|pc방|study|office|home office|library|computer room|reading room|gaming room|game room',
      spots: 'desk_top desk_drawer bookshelf under_papers'
    },
    workshop: {
      e: '🔨', ko: '작업실', en: 'Workshop',
      names: '작업실|공방|공작실|작업방|공구방|취미방|화실|스튜디오|음악실|피아노방|악기방|작업장|workshop|studio|craft room|hobby room|maker space|shop|tool room|art room|music room|sewing room',
      spots: 'workbench workbench_drawer toolbox shelf_boxes'
    },
    kitchen: {
      e: '🍳', ko: '주방', en: 'Kitchen',
      names: '주방|부엌|키친|주방겸식당|부억|kitchen|kitchenette|galley',
      spots: 'counter junk_drawer upper_cabinet dining_table'
    },
    dining: {
      e: '🍽️', ko: '식당', en: 'Dining room',
      names: '식당|다이닝룸|다이닝|식사실|식탁|밥먹는곳|dining room|dining area|dining|breakfast nook',
      spots: 'dining_table dining_chair sideboard'
    },
    bathroom: {
      e: '🛁', ko: '화장실', en: 'Bathroom',
      names: '화장실|욕실|샤워실|목욕탕|세면실|안방화장실|거실화장실|공용화장실|파우더룸|변소|bathroom|restroom|toilet|washroom|shower room|shower|powder room|ensuite|en suite|loo|wc|half bath|bath',
      spots: 'sink_ledge mirror_cabinet bath_drawer'
    },
    entrance: {
      e: '👟', ko: '현관', en: 'Entrance',
      names: '현관|신발장|현관문|입구|중문|전실|현관앞|entrance|entryway|entry|foyer|mudroom|mud room|front door|shoe rack|shoe cabinet|vestibule|lobby|porch',
      spots: 'shoe_cabinet_top shoe_cabinet key_tray entrance_hook'
    },
    balcony: {
      e: '🪴', ko: '베란다', en: 'Balcony',
      names: '베란다|발코니|테라스|앞베란다|뒷베란다|확장베란다|베란다창고|balcony|veranda|verandah|terrace|patio|deck|sunroom|lanai',
      spots: 'balcony_cabinet balcony_shelf balcony_boxes'
    },
    utility: {
      e: '🧺', ko: '다용도실', en: 'Utility room',
      names: '다용도실|세탁실|보일러실|빨래방|세탁방|utility room|utility|laundry room|laundry|boiler room|scullery',
      spots: 'utility_shelf washer_top laundry_basket'
    },
    storage: {
      e: '📦', ko: '창고', en: 'Storage',
      names: '창고|광|수납방|팬트리|펜트리|벽장|붙박이장|다락|다락방|지하실|지하창고|지하|헛간|수납장|짐방|잡동사니방|storage|storage room|store room|storeroom|hall closet|coat closet|linen closet|pantry|attic|basement|cellar|shed|loft|cupboard|box room|junk room|crawl space',
      spots: 'storage_shelf storage_boxes storage_deep'
    },
    dressing: {
      e: '👗', ko: '옷방', en: 'Dressing room',
      names: '옷방|드레스룸|옷장|의상실|워크인클로젯|드레스방|화장방|dressing room|walk in closet|closet|wardrobe|closet room|changing room',
      spots: 'wardrobe coat_pockets bag_inside dresser_drawer'
    },
    garage: {
      e: '🅿️', ko: '차고', en: 'Garage',
      names: '차고|주차장|지하주차장|카포트|garage|carport|parking|parking lot|car park',
      spots: 'garage_shelf garage_wall toolbox'
    },
    car: {
      e: '🚗', ko: '차', en: 'Car',
      names: '차|자동차|차안|승용차|내차|우리차|트럭|아빠차|엄마차|car|my car|vehicle|truck|van|suv',
      spots: 'car_console car_seat_gap car_glovebox car_trunk'
    },
    yard: {
      e: '🌳', ko: '마당', en: 'Yard',
      names: '마당|정원|뜰|텃밭|옥상|앞마당|뒷마당|화단|yard|garden|backyard|back yard|front yard|lawn|rooftop|roof',
      spots: 'yard_shed yard_table porch'
    },
    hallway: {
      e: '🚶', ko: '복도', en: 'Hallway',
      names: '복도|계단|통로|계단실|홀|2층복도|hallway|hall|corridor|stairs|staircase|landing|stairway',
      spots: 'hall_closet hall_table stairs_steps'
    },
    gym: {
      e: '🏋️', ko: '운동방', en: 'Home gym',
      names: '운동방|헬스방|홈짐|운동실|요가방|헬스장|gym|home gym|exercise room|workout room|fitness room|yoga room',
      spots: 'gym_bag gym_rack gym_shelf'
    },
    work: {
      e: '🏢', ko: '회사·학교', en: 'Work / school',
      names: '회사|직장|가게|매장|학교|학원|일터|교실|workplace|work|school|store|classroom|company',
      spots: 'work_desk work_drawer work_bag work_lostfound'
    },
    other: {
      e: '🏠', ko: '기타', en: 'Other',
      names: '',
      spots: 'surfaces drawers under_furniture boxes'
    }
  };

  /* Chips offered on the first screen: [type, korean label, english label]. */
  W.ROOM_PRESETS = [
    ['living', '거실', 'Living room'],
    ['master', '안방', 'Main bedroom'],
    ['bedroom', '작은방', 'Bedroom'],
    ['kids', '아이방', "Kids' room"],
    ['study', '서재', 'Study'],
    ['kitchen', '주방', 'Kitchen'],
    ['bathroom', '화장실', 'Bathroom'],
    ['entrance', '현관', 'Entrance'],
    ['balcony', '베란다', 'Balcony'],
    ['utility', '다용도실', 'Utility room'],
    ['dressing', '옷방', 'Dressing room'],
    ['storage', '창고', 'Storage'],
    ['workshop', '작업실', 'Workshop'],
    ['dining', '식당', 'Dining room'],
    ['garage', '차고', 'Garage'],
    ['car', '차', 'Car'],
    ['yard', '마당', 'Yard']
  ];

  W.SPOTS = {
    /* living room */
    sofa_gap: ['소파 쿠션 틈', 'Between the sofa cushions'],
    sofa_under: ['소파 밑', 'Under the sofa'],
    sofa_side: ['소파 위·팔걸이 옆', 'On the sofa or its armrest'],
    coffee_table: ['소파 테이블 위와 아래 선반', 'On and under the coffee table'],
    tv_stand: ['TV장 서랍', 'TV stand drawers'],
    living_shelf: ['거실 수납장·선반', 'Living room shelves and cabinet'],
    living_basket: ['잡동사니 바구니', 'The catch-all basket'],
    living_corner: ['거실 구석·커튼 뒤', 'Corners and behind the curtains'],
    blanket_under: ['담요·쿠션 밑', 'Under blankets and cushions'],
    side_table: ['사이드 테이블', 'Side table'],
    charging_spot: ['늘 충전하는 콘센트 근처', 'By the outlet where things get charged'],
    window_sill: ['창틀', 'Window sill'],
    rug_edge: ['러그·카펫 가장자리', 'Along the edge of the rug'],
    play_mat: ['놀이매트 주변', 'Around the play mat'],
    folded_laundry: ['개어 둔 빨래 사이', 'Inside the folded laundry pile'],
    piano_top: ['피아노 위·의자 안', 'On the piano or inside its bench'],

    /* bedrooms */
    bed_covers: ['이불 속·베개 밑', 'In the bedding and under the pillow'],
    bed_under: ['침대 밑', 'Under the bed'],
    bed_gap: ['침대와 벽 사이 틈', 'The gap between bed and wall'],
    nightstand: ['침대 옆 협탁·서랍', 'Nightstand and its drawer'],
    vanity: ['화장대 위·서랍', 'Vanity top and drawers'],
    dresser_top: ['서랍장 위', 'Top of the dresser'],
    dresser_drawer: ['서랍장 서랍 안', 'Dresser drawers'],
    wardrobe: ['옷장 안', 'Inside the wardrobe'],
    wardrobe_top: ['옷장 위·맨 윗칸', 'Top shelf of the wardrobe'],
    wardrobe_safe: ['옷장 깊숙한 곳·금고', 'Deep in the wardrobe or the safe'],
    room_desk: ['방 책상 위·서랍', 'The desk in the room'],
    room_chair: ['의자에 걸쳐 둔 옷 더미', 'The clothes pile on the chair'],
    door_hook: ['방문 뒤 옷걸이', 'Hooks behind the door'],
    coat_pockets: ['겉옷 주머니', 'Coat and jacket pockets'],
    pants_pockets: ['어제 입은 바지 주머니', "Yesterday's trouser pockets"],
    pants_loops: ['벗어 둔 바지에 끼워진 채', 'Still in the loops of trousers you took off'],
    bag_inside: ['가방 안쪽 주머니와 바닥', 'Inside your bags, pockets and bottom'],
    makeup_pouch: ['화장품 파우치 안', 'Inside the makeup pouch'],
    accessory_tray: ['액세서리함·트레이', 'Jewelry box or tray'],

    /* kids */
    toy_box: ['장난감 상자·정리함', 'Toy box and bins'],
    kids_desk: ['아이 책상 위·서랍', "The child's desk and drawers"],
    kids_bed: ['아이 침대 이불 속·밑', "In and under the child's bed"],
    kids_bag: ['책가방 안', 'Inside the school bag'],
    kids_shelf: ['책장·교구장', 'Bookshelf and toy shelf'],
    under_furniture: ['가구 밑·틈새', 'Under and between furniture'],
    pencil_case: ['필통 안', 'Inside the pencil case'],

    /* study */
    desk_top: ['책상 위', 'On the desk'],
    desk_drawer: ['책상 서랍', 'Desk drawers'],
    bookshelf: ['책장', 'Bookshelf'],
    bookshelf_between: ['책 사이·책장 뒤쪽', 'Between books or behind them'],
    pen_holder: ['연필꽂이', 'Pen holder'],
    monitor_around: ['모니터·본체 주변', 'Around the monitor and computer'],
    doc_folder: ['서류철·파일함', 'Document folders and file box'],
    under_desk: ['책상 밑', 'Under the desk'],
    cable_box: ['전선 정리함', 'Cable box'],
    under_papers: ['쌓인 종이·책 밑', 'Under stacked papers and books'],
    device_plugged: ['기기에 꽂힌 채', 'Still plugged into a device'],
    camera_bag: ['카메라 가방 안', 'Inside the camera bag'],

    /* workshop */
    toolbox: ['공구함', 'Toolbox'],
    workbench: ['작업대 위', 'On the workbench'],
    workbench_drawer: ['작업대 서랍', 'Workbench drawers'],
    pegboard: ['벽 공구걸이', 'Wall tool rack'],
    parts_bin: ['부품 정리함', 'Parts organizer'],
    shelf_boxes: ['선반 위 상자', 'Boxes on the shelves'],
    last_project: ['마지막으로 작업한 자리', 'Where you last worked on something'],
    sewing_box: ['반짇고리', 'Sewing box'],

    /* kitchen and dining */
    counter: ['조리대·싱크대 위', 'Kitchen counter'],
    kitchen_drawer: ['주방 서랍', 'Kitchen drawers'],
    junk_drawer: ['잡동사니 서랍', 'The junk drawer'],
    upper_cabinet: ['상부장', 'Upper cabinets'],
    lower_cabinet: ['하부장', 'Lower cabinets'],
    sink_under: ['싱크대 아래', 'Under the sink'],
    sink_basin: ['싱크대 안·설거지통', 'In the sink'],
    sink_window: ['싱크대 옆 창틀', 'Window ledge by the sink'],
    fridge_top: ['냉장고 위', 'On top of the fridge'],
    fridge_inside: ['냉장고 안', 'Inside the fridge'],
    fridge_door: ['냉장고 문·옆면', 'Fridge door and side'],
    fridge_side: ['냉장고 옆 틈', 'The gap beside the fridge'],
    dish_rack: ['식기 건조대', 'Dish rack'],
    dishwasher: ['식기세척기 안', 'Inside the dishwasher'],
    microwave_around: ['전자레인지 위·옆', 'On or beside the microwave'],
    pantry_shelf: ['식품 수납장', 'Pantry shelves'],
    dining_table: ['식탁 위', 'On the dining table'],
    dining_chair: ['식탁 의자 위·밑', 'On and under the dining chairs'],
    sideboard: ['그릇장·수납장', 'Sideboard'],
    utensil_holder: ['수저통·조리도구 꽂이', 'Utensil holder'],
    stove_top: ['가스레인지 위', 'On the stove'],
    medicine_box: ['약상자', 'Medicine box'],

    /* bathroom */
    sink_ledge: ['세면대 위·선반', 'Sink ledge and shelf'],
    mirror_cabinet: ['욕실 거울장 안', 'Mirror cabinet'],
    shower_shelf: ['샤워 선반', 'Shower shelf'],
    bath_drawer: ['욕실 수납함', 'Bathroom drawers'],
    toilet_top: ['변기 물탱크 위', 'On the toilet tank'],
    towel_rack: ['수건걸이·수건장', 'Towel rack and shelf'],
    bath_floor: ['욕실 바닥', 'Bathroom floor'],
    bath_corner: ['욕실 구석·문 뒤', 'Bathroom corner, behind the door'],
    sink_under_bath: ['세면대 아래', 'Under the bathroom sink'],
    sink_drain: ['세면대·배수구 거름망', 'Sink drain and strainer'],
    soap_dish: ['비누 받침 옆', 'Next to the soap dish'],
    laundry_basket: ['빨래 바구니 속', 'In the laundry basket'],
    bath_toy_net: ['목욕 장난감 바구니', 'Bath toy basket'],

    /* entrance */
    key_tray: ['현관 선반·열쇠 걸이', 'Entry shelf and key hooks'],
    shoe_cabinet: ['신발장 안', 'Inside the shoe cabinet'],
    shoe_cabinet_top: ['신발장 위', 'On top of the shoe cabinet'],
    umbrella_stand: ['우산꽂이', 'Umbrella stand'],
    entrance_hook: ['현관 옷걸이·걸어 둔 가방', 'Entry hooks and bags hanging there'],
    entrance_floor: ['현관 바닥', 'Entry floor'],
    door_lock: ['현관문에 꽂힌 채', 'Still in the front door lock'],
    door_outside: ['현관문 밖', 'Outside the front door'],
    parcel_pile: ['택배·우편물 더미', 'The parcel and mail pile'],
    coat_pockets_hung: ['걸어 둔 겉옷 주머니', 'Pockets of the coats hanging there'],
    shoe_box: ['신발 상자', 'Shoe boxes'],
    stroller_basket: ['유모차 바구니', 'Stroller basket'],

    /* balcony */
    balcony_cabinet: ['베란다 수납장', 'Balcony cabinet'],
    balcony_shelf: ['베란다 선반', 'Balcony shelves'],
    balcony_boxes: ['쌓아 둔 상자', 'Stacked boxes'],
    balcony_corner: ['베란다 구석', 'Balcony corner'],
    drying_rack: ['빨래 건조대 주변', 'Around the drying rack'],
    plant_area: ['화분 주변', 'Around the plants'],

    /* utility */
    washer_inside: ['세탁기·건조기 안', 'Inside the washer and dryer'],
    washer_top: ['세탁기 위·옆', 'On or beside the washer'],
    washer_gasket: ['세탁기 고무 패킹 안쪽', 'Inside the washer door seal'],
    laundry_pockets: ['빨랫감 주머니', 'Pockets of the dirty laundry'],
    utility_shelf: ['다용도실 선반', 'Utility room shelves'],
    utility_corner: ['다용도실 구석', 'Utility room corner'],
    detergent_shelf: ['세제 선반', 'Detergent shelf'],

    /* storage */
    storage_shelf: ['창고 선반', 'Storage shelves'],
    storage_boxes: ['보관 상자', 'Storage boxes'],
    storage_deep: ['맨 안쪽 깊숙한 곳', 'All the way at the back'],
    season_box: ['계절 용품 상자', 'Seasonal storage box'],
    original_box: ['제품 원래 상자', "The product's original box"],
    suitcase_inside: ['캐리어·여행 가방 안', 'Inside the suitcase'],
    camp_box: ['캠핑 박스·가방 안', 'Inside the camping box or bag'],

    /* dressing room */
    hanger_rail: ['행거', 'Clothes rail'],
    bag_shelf: ['가방 선반', 'Bag shelf'],
    drawer_socks: ['양말·속옷 서랍', 'Sock and underwear drawer'],
    hat_shelf: ['모자·소품 선반', 'Hat and accessory shelf'],

    /* garage, car, yard */
    garage_shelf: ['차고 선반', 'Garage shelves'],
    garage_wall: ['차고 벽걸이', 'Garage wall hooks'],
    car_console: ['콘솔박스·컵홀더', 'Center console and cup holders'],
    car_glovebox: ['글러브박스', 'Glove box'],
    car_seat_gap: ['좌석 틈·좌석 밑', 'Between and under the seats'],
    car_door_pocket: ['문 수납칸', 'Door pockets'],
    car_trunk: ['트렁크', 'Trunk'],
    car_visor: ['선바이저', 'Sun visor'],
    car_backseat: ['뒷좌석·시트 포켓', 'Back seat and seat pockets'],
    car_floor: ['바닥 매트 밑', 'Under the floor mats'],
    car_ignition: ['시동 버튼 근처·꽂힌 채', 'Near or still in the ignition'],
    yard_shed: ['마당 창고', 'Garden shed'],
    yard_table: ['야외 테이블·의자', 'Outdoor table and chairs'],
    garden_bed: ['화단·텃밭 주변', 'Around the garden beds'],
    yard_faucet: ['수돗가', 'By the outdoor tap'],
    yard_grass: ['잔디·풀숲', 'In the grass and bushes'],
    porch: ['현관 앞·데크', 'Porch and deck'],
    bike_itself: ['자전거에 달린 채', 'Still attached to the bike'],

    /* hallway, gym, work */
    hall_closet: ['복도 수납장', 'Hall closet'],
    hall_table: ['복도 선반·콘솔', 'Hall table'],
    stairs_steps: ['계단에 올려 둔 것', 'Left on the stairs'],
    gym_bag: ['운동 가방 안', 'Inside the gym bag'],
    gym_rack: ['운동기구 주변', 'Around the equipment'],
    gym_shelf: ['운동방 선반', 'Gym shelf'],
    gym_mat: ['매트 주변', 'Around the mat'],
    work_desk: ['자리 책상 위', 'On your desk there'],
    work_drawer: ['자리 서랍', 'Your desk drawer there'],
    work_locker: ['사물함', 'Locker'],
    work_bag: ['출퇴근·등하교 가방', 'The bag you carry there'],
    work_lostfound: ['분실물 보관함', 'Lost and found'],
    work_umbrella: ['건물 우산꽂이', "The building's umbrella stand"],

    /* anywhere */
    surfaces: ['선반·탁자 위', 'Shelves and table tops'],
    drawers: ['서랍 안', 'Inside the drawers'],
    boxes: ['상자·바구니 안', 'Inside boxes and baskets'],
    floor_corners: ['바닥 구석', 'Floor corners'],
    floor_where_dropped: ['떨어뜨린 자리에서 한 걸음 안', 'Within one step of where it dropped'],
    vacuum_bin: ['청소기 먼지통', 'The vacuum dust bin'],
    door_behind: ['문 뒤', 'Behind the door'],
    pet_bed: ['반려동물 방석·집 주변', "Around the pet's bed"],
    diaper_bag: ['기저귀 가방 안', 'Inside the diaper bag'],
    instrument_case: ['악기 케이스 안', 'Inside the instrument case'],
    game_box: ['게임 상자 안', 'Inside the game box']
  };

  /* Which room types a spot can belong to. Spots not listed here fit any room.
   * Only used to filter the generic ('*') spot lists; a category that names a
   * spot for a specific room is trusted as written. */
  var BEDS = 'master bedroom kids';
  var SPOT_HOMES = [
    ['living', 'sofa_gap sofa_under sofa_side coffee_table tv_stand living_shelf living_basket living_corner blanket_under side_table rug_edge piano_top'],
    ['living kids', 'play_mat'],
    ['living dressing utility ' + BEDS, 'folded_laundry'],
    [BEDS, 'bed_covers bed_under bed_gap nightstand room_desk'],
    [BEDS + ' dressing', 'vanity dresser_top dresser_drawer wardrobe wardrobe_top wardrobe_safe accessory_tray hanger_rail bag_shelf drawer_socks hat_shelf pants_loops room_chair door_hook'],
    ['kids', 'toy_box kids_desk kids_bed kids_bag kids_shelf'],
    ['study work workshop ' + BEDS, 'desk_top desk_drawer bookshelf bookshelf_between pen_holder monitor_around doc_folder under_desk cable_box under_papers'],
    ['workshop garage', 'workbench workbench_drawer pegboard parts_bin shelf_boxes'],
    ['kitchen', 'counter kitchen_drawer upper_cabinet lower_cabinet sink_under sink_basin sink_window fridge_top fridge_inside fridge_door fridge_side dish_rack dishwasher microwave_around pantry_shelf utensil_holder stove_top'],
    ['kitchen dining living', 'dining_table dining_chair sideboard'],
    ['bathroom', 'sink_ledge mirror_cabinet shower_shelf bath_drawer toilet_top towel_rack bath_floor bath_corner sink_under_bath sink_drain soap_dish bath_toy_net'],
    ['entrance hallway', 'key_tray shoe_cabinet shoe_cabinet_top umbrella_stand entrance_hook entrance_floor door_lock door_outside coat_pockets_hung'],
    ['entrance hallway living', 'parcel_pile'],
    ['entrance dressing storage balcony ' + BEDS, 'shoe_box'],
    ['entrance garage hallway car', 'stroller_basket'],
    ['balcony', 'balcony_cabinet balcony_shelf balcony_boxes balcony_corner'],
    ['balcony yard', 'plant_area'],
    ['balcony utility yard living ' + BEDS, 'drying_rack'],
    ['utility balcony bathroom', 'washer_inside washer_top washer_gasket'],
    ['utility', 'utility_shelf utility_corner detergent_shelf'],
    ['utility bathroom dressing balcony ' + BEDS, 'laundry_pockets laundry_basket'],
    ['storage garage', 'storage_shelf storage_boxes storage_deep'],
    ['storage dressing balcony garage ' + BEDS, 'season_box suitcase_inside'],
    ['storage garage balcony car utility', 'camp_box'],
    ['garage', 'garage_shelf garage_wall'],
    ['car', 'car_console car_glovebox car_seat_gap car_door_pocket car_trunk car_visor car_backseat car_floor car_ignition'],
    ['yard', 'yard_shed yard_table garden_bed yard_faucet yard_grass porch'],
    ['garage entrance balcony yard hallway storage', 'bike_itself'],
    ['hallway', 'hall_closet hall_table stairs_steps'],
    ['gym', 'gym_rack gym_shelf gym_mat'],
    ['work', 'work_desk work_drawer work_locker work_bag work_lostfound work_umbrella'],
    ['kitchen living bathroom dining study storage utility hallway ' + BEDS, 'medicine_box'],
    ['workshop garage storage balcony utility entrance yard car hallway living study kitchen', 'toolbox'],
    ['kitchen living study entrance dining hallway utility master bedroom', 'junk_drawer'],
    ['living master bedroom dressing utility workshop storage study', 'sewing_box'],
    ['living study kitchen dining work workshop ' + BEDS, 'charging_spot device_plugged'],
    ['living utility balcony hallway ' + BEDS, 'pet_bed'],
    ['dressing entrance living utility car work hallway ' + BEDS, 'coat_pockets'],
    ['dressing utility bathroom ' + BEDS, 'pants_pockets'],
    ['dressing entrance living study car work hallway gym ' + BEDS, 'bag_inside'],
    ['bathroom dressing car ' + BEDS, 'makeup_pouch'],
    ['living study work ' + BEDS, 'pencil_case'],
    ['living car entrance ' + BEDS, 'diaper_bag'],
    ['living study workshop storage ' + BEDS, 'instrument_case game_box camera_bag']
  ];
  W.SPOT_ROOMS = {};
  SPOT_HOMES.forEach(function (pair) {
    var rooms = pair[0].split(/\s+/);
    pair[1].split(/\s+/).forEach(function (spot) { W.SPOT_ROOMS[spot] = rooms; });
  });

  W.TIPS = {
    retrace: ['마지막으로 쓴 순간을 떠올리고, 그때 지나온 길을 거꾸로 따라가 보세요.', 'Picture the last time you used it and walk that path backwards.'],
    pockets_yesterday: ['어제 입은 옷과 겉옷 주머니를 전부 확인해 보세요.', 'Check every pocket of what you wore yesterday, coats included.'],
    bag_all: ['최근에 든 가방을 모두, 안주머니와 바닥까지 확인해 보세요.', 'Go through every bag you used lately, inner pockets and bottom too.'],
    door_lock_check: ['현관문 바깥쪽에 꽂아 둔 채는 아닌지 확인하세요.', 'Make sure it is not still hanging in the outside of the door.'],
    last_paid: ['마지막으로 계산한 곳(가게, 택시, 배달)을 떠올려 보세요.', 'Think of the last place you paid: a shop, a taxi, a delivery at the door.'],
    call_it: ['다른 전화로 걸어 보세요. 무음이면 진동 소리에 귀를 기울이세요.', 'Call it from another phone. If it is on silent, listen for the buzz.'],
    find_my: ['「나의 찾기」나 「내 기기 찾기」로 소리를 울리거나 마지막 위치를 볼 수 있어요.', 'Find My / Find My Device can ring it or show its last location.'],
    on_you: ['주머니나 손에 이미 들고 있지는 않은지 먼저 확인하세요.', 'First check it is not already in your pocket or your hand.'],
    on_your_head: ['머리 위나 옷깃에 걸쳐 두지 않았는지 먼저 만져 보세요.', 'Feel the top of your head and your collar first.'],
    last_took_off: ['마지막으로 벗은 순간(세수, 낮잠, 샤워 전)을 떠올려 보세요.', 'Think of when you last took them off: washing your face, a nap, before a shower.'],
    other_things_under: ['책, 옷, 신문, 택배 상자 같은 다른 물건 밑에 깔려 있는 경우가 많아요.', 'It is often hiding under something else: a book, clothes, mail, a box.'],
    bluetooth_ping: ['블루투스에 연결되면 근처에 있다는 뜻이에요. 방마다 다니며 연결되는지 보세요.', 'If Bluetooth connects, it is nearby. Walk room to room and watch for it.'],
    laundry_check: ['세탁기·건조기 안과 빨랫감 주머니를 확인해 보세요.', 'Look inside the washer and dryer and in the pockets of dirty clothes.'],
    store_borrowed: ['밖(회사, 학교, 가게, 차)에 두고 왔거나 누가 빌려 간 건 아닌지 떠올려 보세요.', 'Did you leave it somewhere outside, or did someone borrow it?'],
    ask_family: ['가족이 치웠거나 쓰고 있을 수 있어요. 한번 물어보세요.', 'Someone at home may have tidied it away or be using it. Ask around.'],
    dried_open: ['말리려고 펴 둔 곳(베란다, 욕실, 복도)을 확인해 보세요.', 'Check where it may have been left open to dry.'],
    kids_pets: ['아이나 반려동물이 가져갔을 수 있어요. 장난감 상자와 방석 밑을 보세요.', 'A child or a pet may have carried it off. Check the toy box and the pet bed.'],
    fridge_odd: ['무심코 엉뚱한 곳(냉장고, 신발장, 욕실)에 둔 경우도 있어요.', 'Sometimes it ends up somewhere odd: the fridge, the shoe rack, the bathroom.'],
    charging: ['집 안에서 충전하는 콘센트 근처를 모두 확인해 보세요.', 'Check every outlet in the house where things get charged.'],
    original_case: ['케이스만 있고 속이 빈 경우가 많아요. 다른 케이스 안이나 기기에 꽂혀 있는지 보세요.', 'The case may be empty. Look inside other cases and in the device itself.'],
    season_storage: ['계절이 지나 정리해 넣은 상자나 옷장 위쪽을 확인하세요.', 'Check the boxes and top shelves where off-season things get put away.'],
    device_still_in: ['컴퓨터, 카메라, 프린터 같은 기기에 꽂아 둔 채는 아닌지 확인하세요.', 'It may still be plugged into a computer, camera or printer.'],
    flashlight_floor: ['손전등을 바닥에 눕혀 비추면 작은 물건의 그림자가 잘 보여요.', 'Lay a flashlight on the floor: small things cast long shadows.'],
    vacuum_check: ['청소기를 돌렸다면 먼지통을 확인해 보세요.', 'If the vacuum has been run, check its dust bin.'],
    sock_trick: ['청소기 흡입구에 스타킹을 씌우고 훑으면 작은 물건만 걸려요.', 'Stretch a stocking over the vacuum nozzle and sweep: small things get caught on it.'],
    last_project_tip: ['마지막으로 고치거나 조립한 자리 근처에 그대로 있을 때가 많아요.', 'It is often still lying where you last fixed or assembled something.'],
    lent_out: ['이웃이나 가족에게 빌려준 건 아닌지 떠올려 보세요.', 'Did you lend it to a neighbor or a relative?'],
    tidy_spot: ['급히 치울 때 한꺼번에 넣어 두는 서랍이나 상자를 확인하세요.', 'Check the drawer or box where things get swept into during a quick tidy.'],
    left_outside: ['밖에서 쓰고 그 자리에 두고 왔을 수 있어요. 화단, 수돗가, 현관 앞을 보세요.', 'It may still be outside where you used it: garden bed, tap, front step.'],
    car_check: ['차 안(좌석 틈, 컵홀더, 트렁크)도 잊지 말고 확인하세요.', 'Do not forget the car: between the seats, cup holders, trunk.'],
    last_used_spot: ['마지막으로 쓴 자리에서 한 걸음 안을 다시 천천히 보세요.', 'Look again, slowly, within one step of where you last used it.'],
    parcel_opened: ['택배를 뜯은 자리(현관, 거실 바닥)에 그대로 있을 수 있어요.', 'It may be right where the last parcel was opened.'],
    docs_pile: ['우편물이나 다른 서류 사이에 끼어 있을 수 있어요. 한 장씩 넘겨 보세요.', 'It may be tucked between other papers or mail. Go through them one by one.'],
    safe_place: ['"잘 둔다"고 따로 챙겨 둔 곳(서랍 깊숙한 곳, 책 사이, 금고)을 떠올려 보세요.', 'Think of the "safe place" you chose for it: a deep drawer, between books, the safe.'],
    school_left: ['학교나 학원에 두고 왔을 수 있어요. 가방을 먼저 보고 선생님께 물어보세요.', 'It may still be at school. Check the bag first, then ask the teacher.'],
    wash_day: ['빨래한 날이라면 건조대, 개어 둔 빨래 사이, 세탁기 안을 확인하세요.', 'If laundry was done, check the drying rack, the folded pile and the washer.'],
    pair_inside: ['다른 빨래(이불 커버, 바지 속, 소매 안)에 들어가 있는 경우가 많아요.', 'It often hides inside other laundry: a duvet cover, a trouser leg, a sleeve.'],
    dried_shoes: ['빨아서 말리던 곳(베란다, 욕실, 보일러실)을 확인해 보세요.', 'Check where they may have been left to dry after washing.'],
    took_off_wash: ['손 씻거나 설거지, 샤워하려고 빼 둔 자리(세면대, 싱크대 옆)를 떠올려 보세요.', 'Think of where you took it off to wash hands, do dishes or shower.'],
    wearing_it: ['이미 손목이나 머리에 하고 있지는 않은지 확인하세요.', 'Check that it is not already on your wrist or in your hair.'],
    rolled_under: ['굴러서 가구 밑이나 틈으로 들어갔을 수 있어요. 화장대와 세면대 아래를 보세요.', 'It may have rolled under furniture. Look beneath the vanity and the sink.'],
    spare_stock: ['새것은 여분을 쌓아 두는 수납장(욕실장, 다용도실, 창고)에 있을 수 있어요.', 'A fresh one may be in the cupboard where spares are kept.'],
    original_place: ['원래 두던 자리를 물건을 하나씩 들어내며 한 번 더 확인하세요.', 'Check its usual place once more, lifting things out one at a time.'],
    dishwasher_check: ['식기세척기 안이나 건조대에 그대로 있는지 확인하세요.', 'It may still be in the dishwasher or on the drying rack.'],
    lent_out_dish: ['음식을 담아 이웃이나 가족에게 보냈다가 못 돌려받은 건 아닌지 떠올려 보세요.', 'Did it leave the house with food for someone and never come back?'],
    rooms_cups: ['방마다 책상과 협탁 위에 두고 온 컵이나 그릇이 없는지 돌아보세요.', 'Walk the rooms: cups and bowls get left on desks and nightstands.'],
    parts_separate: ['본체와 부품(뚜껑, 칼날, 받침)을 따로 씻어 말리다 떨어져 있을 수 있어요.', 'Loose parts get washed and dried apart from the main unit. Check the rack and drawers.'],
    someone_ate: ['가족이 이미 먹었을 수도 있어요. 물어보세요.', 'Someone may have already eaten it. Ask.'],
    grocery_bag: ['장 봐 온 봉지나 택배 상자 안에 그대로 있을 수 있어요.', 'It may still be in the shopping bag or delivery box.'],
    fridge_leftover: ['음식이 담긴 채 냉장고나 냉동실 안쪽에 있을 수 있어요.', 'It may be at the back of the fridge or freezer with food still in it.'],
    suitcase_tip: ['지난 여행 때 쓴 캐리어나 가방 안에 그대로 들어 있는 경우가 많아요.', 'It is often still inside the suitcase from your last trip.'],
    walk_pockets: ['산책 때 입은 옷 주머니와 산책 가방을 확인하세요.', 'Check the pockets of the jacket you wear for walks, and the walk bag.'],
    camp_box_tip: ['지난번 다녀와서 풀지 않은 가방이나 박스 안에 그대로 있을 수 있어요.', 'It may still be in a bag or box you never unpacked after the last trip.'],
    case_inside: ['케이스 안쪽 주머니를 확인하세요.', 'Check the pockets inside the case.'],
    other_box: ['다른 상자에 섞여 들어갔을 수 있어요.', 'It may have been put back in the wrong box.'],
    moved_house: ['이사나 대청소 때 옮긴 상자 안에 있을 수 있어요.', 'It may be in a box that was moved during a big clean-up or a move.'],
    napkin_trash: ['밥 먹을 때 휴지에 싸 두었다면 휴지통에 들어갔을 수 있어요.', 'If it was wrapped in a napkin at a meal, it may have gone into the trash.'],
    eye_level: ['눈높이보다 높거나 낮은 곳을 놓치기 쉬워요. 선반 위와 바닥을 따로 훑어보세요.', 'We miss what is above or below eye level. Scan high shelves and the floor separately.']
  };
})(globalThis.WDIPI);
