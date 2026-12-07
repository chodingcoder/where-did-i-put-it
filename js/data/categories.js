/* where-did-i-put-it — categories: what kind of thing lives in what kind of room.
 *
 * C(id, emoji, korean, english, roomWeights, spots, tips)
 *   roomWeights  'workshop:10 garage:9 *:1'  — how likely each room type is, 0..10.
 *                '*' is every room type not listed. 'beds' means master + bedroom
 *                (and the kids' room at 70%).
 *   spots        { roomType: 'spot spot spot' } in the order to check them.
 *                '*' applies to any room without its own list.
 *   tips         'tip tip' — ids from W.TIPS.
 * An item may override any of this (see items-core.js). */
(function (W) {
  'use strict';

  var BEDS = ['master', 'bedroom', 'kids'];

  function parseWeights(text) {
    var out = {}, explicit = {}, def = 0.5;
    text.split(/\s+/).forEach(function (tok) {
      if (!tok) return;
      var p = tok.split(':'), key = p[0], w = parseFloat(p[1]);
      if (key === '*') def = w;
      else if (key === 'beds') {
        BEDS.forEach(function (b) {
          if (!explicit[b]) out[b] = b === 'kids' ? Math.round(w * 7) / 10 : w;
        });
      } else {
        out[key] = w;
        explicit[key] = true;
      }
    });
    out['*'] = def;
    return out;
  }

  function parseSpots(obj) {
    var out = {};
    Object.keys(obj || {}).forEach(function (key) {
      var list = obj[key].split(/\s+/).filter(Boolean);
      if (key === 'beds') BEDS.forEach(function (b) { if (!out[b]) out[b] = list; });
      else out[key] = list;
    });
    return out;
  }

  W.parseWeights = parseWeights;
  W.parseSpots = parseSpots;
  W.CATEGORIES = {};

  function C(id, e, ko, en, weights, spots, tips) {
    W.CATEGORIES[id] = {
      id: id, e: e, ko: ko, en: en,
      rooms: parseWeights(weights),
      spots: parseSpots(spots),
      tips: (tips || '').split(/\s+/).filter(Boolean)
    };
  }

  /* ───── things you carry ───── */
  C('carry.keys', '🔑', '열쇠', 'Keys',
    'entrance:10 living:7 beds:6 dressing:6 car:6 kitchen:5 dining:4 study:4 work:4 utility:3 hallway:3 garage:3 bathroom:2 *:1',
    {
      entrance: 'door_lock key_tray shoe_cabinet_top entrance_hook',
      living: 'coffee_table sofa_gap tv_stand living_basket',
      beds: 'coat_pockets pants_pockets nightstand bag_inside',
      dressing: 'coat_pockets pants_pockets bag_inside',
      car: 'car_ignition car_console car_seat_gap car_door_pocket',
      kitchen: 'counter dining_table junk_drawer',
      dining: 'dining_table dining_chair',
      study: 'desk_top desk_drawer bag_inside',
      utility: 'laundry_pockets washer_inside washer_top',
      work: 'work_desk work_drawer work_bag',
      '*': 'coat_pockets bag_inside'
    },
    'pockets_yesterday bag_all door_lock_check');

  C('carry.wallet', '👛', '지갑·카드', 'Wallet and cards',
    'beds:8 living:7 entrance:7 dressing:7 car:6 study:5 work:5 kitchen:4 dining:4 utility:3 bathroom:2 *:1',
    {
      beds: 'coat_pockets pants_pockets bag_inside nightstand',
      living: 'sofa_gap coffee_table tv_stand',
      entrance: 'key_tray entrance_hook shoe_cabinet_top',
      dressing: 'pants_pockets coat_pockets bag_inside',
      car: 'car_console car_seat_gap car_door_pocket car_glovebox',
      study: 'desk_top desk_drawer bag_inside',
      kitchen: 'counter dining_table',
      utility: 'laundry_pockets washer_inside',
      work: 'work_desk work_drawer work_bag',
      '*': 'coat_pockets bag_inside'
    },
    'pockets_yesterday bag_all last_paid');

  C('carry.phone', '📱', '휴대폰', 'Phone',
    'living:9 beds:9 bathroom:6 kitchen:6 car:6 study:6 entrance:4 dining:4 dressing:4 work:4 utility:2 balcony:2 *:1',
    {
      living: 'sofa_gap blanket_under coffee_table charging_spot',
      beds: 'bed_covers bed_gap nightstand charging_spot',
      bathroom: 'sink_ledge toilet_top shower_shelf',
      kitchen: 'counter dining_table fridge_top microwave_around',
      car: 'car_seat_gap car_console car_door_pocket',
      study: 'desk_top under_papers charging_spot',
      entrance: 'shoe_cabinet_top coat_pockets_hung',
      dressing: 'coat_pockets pants_pockets bag_inside',
      '*': 'coat_pockets bag_inside'
    },
    'call_it find_my on_you');

  C('carry.glasses', '👓', '안경', 'Glasses',
    'beds:9 living:8 bathroom:7 study:6 car:5 kitchen:4 entrance:3 dining:3 dressing:3 work:3 *:1',
    {
      beds: 'nightstand bed_covers bed_gap vanity',
      living: 'coffee_table sofa_gap tv_stand side_table',
      bathroom: 'sink_ledge mirror_cabinet toilet_top',
      study: 'desk_top bookshelf under_papers',
      kitchen: 'counter dining_table',
      car: 'car_visor car_console car_glovebox',
      '*': 'bag_inside coat_pockets'
    },
    'on_your_head last_took_off other_things_under');

  C('carry.earbuds', '🎧', '이어폰·작은 기기', 'Earbuds and wearables',
    'beds:8 living:7 study:7 dressing:6 entrance:5 car:5 gym:5 work:5 utility:4 bathroom:3 kitchen:3 *:1',
    {
      beds: 'bed_covers nightstand coat_pockets bag_inside',
      living: 'sofa_gap coffee_table charging_spot',
      study: 'desk_top desk_drawer charging_spot',
      dressing: 'coat_pockets pants_pockets bag_inside',
      entrance: 'key_tray entrance_hook',
      car: 'car_console car_seat_gap',
      utility: 'laundry_pockets washer_inside',
      gym: 'gym_bag',
      '*': 'coat_pockets bag_inside'
    },
    'bluetooth_ping pockets_yesterday laundry_check');

  C('carry.bag', '👜', '가방', 'Bags',
    'dressing:9 beds:8 entrance:8 living:7 car:6 study:5 storage:4 work:4 dining:3 *:1',
    {
      dressing: 'bag_shelf hanger_rail wardrobe',
      beds: 'wardrobe room_chair bed_under door_hook',
      entrance: 'entrance_hook shoe_cabinet_top entrance_floor',
      living: 'sofa_side living_shelf',
      dining: 'dining_chair',
      car: 'car_backseat car_trunk',
      '*': 'door_hook room_chair'
    },
    'store_borrowed ask_family');

  C('carry.umbrella', '☂️', '우산', 'Umbrellas',
    'entrance:10 car:7 work:6 balcony:5 storage:4 garage:4 hallway:4 dressing:3 utility:3 living:2 *:1',
    {
      entrance: 'umbrella_stand shoe_cabinet entrance_hook door_outside',
      car: 'car_door_pocket car_trunk car_backseat',
      balcony: 'drying_rack balcony_cabinet',
      work: 'work_umbrella work_desk',
      '*': 'bag_inside door_hook'
    },
    'store_borrowed dried_open');

  C('carry.smoke', '🚬', '담배·라이터', 'Smoking things',
    'balcony:8 car:7 entrance:6 yard:6 living:5 beds:5 dressing:5 study:4 work:4 garage:4 kitchen:3 *:1',
    {
      balcony: 'balcony_shelf window_sill',
      car: 'car_console car_door_pocket',
      '*': 'coat_pockets pants_pockets bag_inside'
    },
    'pockets_yesterday');

  /* ───── electronics ───── */
  C('elec.remote', '📺', '리모컨', 'Remote controls',
    'living:10 master:7 bedroom:6 kids:4 kitchen:3 dining:3 study:3 *:1',
    {
      living: 'sofa_gap blanket_under coffee_table tv_stand sofa_under',
      beds: 'bed_covers bed_gap nightstand bed_under',
      kitchen: 'dining_table counter fridge_inside',
      dining: 'dining_table dining_chair',
      '*': 'under_furniture surfaces'
    },
    'kids_pets other_things_under fridge_odd');

  C('elec.charger', '🔌', '충전기·케이블', 'Chargers and cables',
    'beds:8 living:8 study:8 car:5 work:5 kitchen:4 dressing:3 dining:3 storage:3 entrance:2 *:1',
    {
      beds: 'charging_spot nightstand bed_gap bag_inside',
      living: 'charging_spot tv_stand sofa_gap living_basket',
      study: 'charging_spot desk_drawer cable_box under_desk',
      kitchen: 'counter junk_drawer',
      car: 'car_console car_glovebox',
      work: 'work_desk work_drawer work_bag',
      storage: 'original_box storage_boxes',
      '*': 'charging_spot bag_inside drawers'
    },
    'charging ask_family bag_all');

  C('elec.computer', '💻', '컴퓨터·태블릿', 'Computers and tablets',
    'study:10 living:7 beds:7 work:6 kids:5 dining:4 kitchen:3 storage:3 car:2 *:1',
    {
      study: 'desk_top desk_drawer monitor_around bookshelf under_desk',
      living: 'sofa_gap coffee_table tv_stand',
      beds: 'bed_covers room_desk nightstand bag_inside',
      work: 'work_desk work_bag work_locker',
      '*': 'bag_inside surfaces'
    },
    'other_things_under bag_all');

  C('elec.game', '🎮', '게임기', 'Game consoles',
    'living:10 kids:8 bedroom:7 study:6 master:4 storage:3 *:1',
    {
      living: 'tv_stand sofa_gap coffee_table living_basket',
      kids: 'toy_box kids_desk kids_bed kids_shelf',
      beds: 'bed_covers room_desk nightstand',
      study: 'desk_top desk_drawer bookshelf',
      '*': 'drawers boxes'
    },
    'kids_pets ask_family original_case');

  C('elec.camera', '📷', '카메라', 'Cameras',
    'study:8 storage:7 beds:6 living:6 dressing:5 workshop:4 car:3 work:3 *:1',
    {
      study: 'desk_drawer bookshelf camera_bag',
      storage: 'storage_boxes original_box storage_shelf',
      beds: 'wardrobe dresser_drawer camera_bag',
      living: 'tv_stand living_shelf',
      dressing: 'bag_shelf camera_bag',
      '*': 'camera_bag drawers'
    },
    'bag_all season_storage');

  C('elec.audio', '🔊', '음향 기기', 'Audio gear',
    'living:8 study:8 beds:7 kids:4 workshop:4 storage:4 car:3 gym:3 work:3 *:1',
    {
      living: 'tv_stand living_shelf coffee_table',
      study: 'desk_top desk_drawer bookshelf monitor_around',
      beds: 'nightstand room_desk bed_covers',
      '*': 'drawers boxes bag_inside'
    },
    'ask_family bag_all');

  C('elec.media', '💾', '저장 장치', 'Storage media',
    'study:10 beds:6 living:6 work:6 workshop:3 storage:3 dressing:2 car:2 *:1',
    {
      study: 'device_plugged desk_drawer pen_holder monitor_around',
      beds: 'room_desk nightstand bag_inside',
      living: 'tv_stand living_basket',
      work: 'work_desk work_drawer work_bag',
      '*': 'device_plugged bag_inside coat_pockets drawers'
    },
    'device_still_in pockets_yesterday flashlight_floor');

  /* ───── tools ───── */
  C('tool.hand', '🔨', '수공구', 'Hand tools',
    'workshop:10 garage:9 storage:8 balcony:7 utility:7 entrance:6 yard:5 study:3 living:3 kitchen:3 car:3 hallway:3 *:1',
    {
      workshop: 'toolbox workbench workbench_drawer pegboard',
      garage: 'toolbox garage_shelf garage_wall',
      storage: 'toolbox storage_shelf storage_boxes',
      balcony: 'balcony_cabinet toolbox balcony_shelf',
      utility: 'utility_shelf toolbox washer_top',
      entrance: 'shoe_cabinet shoe_cabinet_top',
      yard: 'yard_shed yard_table',
      kitchen: 'junk_drawer sink_under',
      living: 'last_project tv_stand living_shelf',
      car: 'car_trunk',
      '*': 'toolbox last_project drawers'
    },
    'last_project_tip ask_family lent_out');

  C('tool.power', '🪛', '전동 공구', 'Power tools',
    'workshop:10 garage:9 storage:8 balcony:7 utility:6 entrance:4 yard:4 study:2 car:2 *:1',
    {
      workshop: 'workbench shelf_boxes original_box pegboard',
      garage: 'garage_shelf original_box toolbox',
      storage: 'original_box storage_shelf storage_boxes',
      balcony: 'balcony_cabinet original_box',
      utility: 'utility_shelf original_box',
      '*': 'original_box toolbox last_project'
    },
    'last_project_tip lent_out');

  C('tool.hardware', '🔩', '못·나사·접착제', 'Hardware and glue',
    'workshop:10 garage:9 storage:8 balcony:7 utility:7 entrance:6 kitchen:4 study:4 living:3 hallway:3 *:1',
    {
      workshop: 'parts_bin workbench_drawer toolbox',
      garage: 'parts_bin garage_shelf toolbox',
      storage: 'storage_boxes toolbox',
      balcony: 'balcony_cabinet toolbox',
      utility: 'utility_shelf toolbox',
      entrance: 'shoe_cabinet',
      kitchen: 'junk_drawer',
      study: 'desk_drawer',
      '*': 'junk_drawer toolbox drawers'
    },
    'last_project_tip tidy_spot');

  C('tool.paint', '🎨', '페인트 용품', 'Painting supplies',
    'workshop:9 garage:9 storage:9 balcony:8 utility:6 yard:4 entrance:3 *:1',
    {
      storage: 'storage_shelf storage_boxes storage_deep',
      balcony: 'balcony_cabinet balcony_shelf',
      garage: 'garage_shelf',
      workshop: 'shelf_boxes workbench',
      '*': 'boxes'
    },
    'last_project_tip season_storage');

  C('tool.garden', '🌱', '원예 용품', 'Gardening',
    'yard:10 balcony:9 garage:8 storage:8 utility:5 workshop:5 entrance:4 *:1',
    {
      yard: 'yard_shed garden_bed yard_faucet',
      balcony: 'plant_area balcony_cabinet balcony_shelf',
      garage: 'garage_shelf garage_wall',
      storage: 'storage_shelf storage_boxes',
      '*': 'boxes'
    },
    'last_used_spot left_outside');

  C('tool.car', '🚗', '자동차 용품', 'Car things',
    'car:10 garage:9 storage:5 entrance:5 balcony:4 workshop:4 utility:3 living:2 study:2 *:1',
    {
      car: 'car_glovebox car_trunk car_console car_door_pocket car_visor',
      garage: 'garage_shelf garage_wall',
      entrance: 'shoe_cabinet key_tray',
      storage: 'storage_shelf storage_boxes',
      '*': 'boxes drawers'
    },
    'car_check');

  C('tool.bike', '🚲', '자전거 용품', 'Bike gear',
    'garage:9 entrance:8 balcony:7 storage:7 yard:6 hallway:5 workshop:5 utility:4 car:3 *:1',
    {
      garage: 'garage_wall garage_shelf bike_itself',
      entrance: 'shoe_cabinet entrance_hook bike_itself',
      balcony: 'balcony_cabinet bike_itself',
      storage: 'storage_shelf',
      yard: 'bike_itself yard_shed',
      hallway: 'bike_itself',
      '*': 'bag_inside bike_itself'
    },
    'bag_all');

  /* ───── desk, paper, hobbies ───── */
  C('office.pen', '🖊️', '필기구', 'Pens and pencils',
    'study:10 kids:8 living:6 work:6 beds:5 kitchen:4 dining:4 workshop:4 entrance:2 car:2 *:1',
    {
      study: 'pen_holder desk_drawer desk_top under_papers',
      kids: 'pencil_case kids_desk kids_bag',
      living: 'coffee_table tv_stand living_basket sofa_gap',
      kitchen: 'junk_drawer fridge_door counter',
      beds: 'room_desk nightstand bag_inside',
      work: 'work_desk work_drawer',
      '*': 'pencil_case bag_inside drawers'
    },
    'other_things_under ask_family');

  C('office.cut', '✂️', '사무 도구', 'Desk tools',
    'study:10 kids:7 living:6 workshop:6 kitchen:5 work:5 beds:4 dining:3 storage:3 entrance:2 utility:2 *:1',
    {
      study: 'desk_drawer pen_holder desk_top',
      kids: 'kids_desk pencil_case kids_shelf',
      living: 'tv_stand living_basket coffee_table',
      kitchen: 'junk_drawer kitchen_drawer',
      workshop: 'workbench workbench_drawer',
      '*': 'junk_drawer drawers last_project'
    },
    'ask_family last_used_spot parcel_opened');

  C('office.paper', '📓', '공책·종이류', 'Notebooks and paper',
    'study:10 kids:7 beds:5 living:5 work:5 dining:3 storage:3 kitchen:2 *:1',
    {
      study: 'desk_top desk_drawer bookshelf doc_folder',
      kids: 'kids_bag kids_desk kids_shelf',
      beds: 'room_desk nightstand bag_inside',
      living: 'coffee_table living_shelf',
      work: 'work_desk work_bag',
      '*': 'bag_inside bookshelf'
    },
    'other_things_under bag_all');

  C('office.book', '📖', '책', 'Books',
    'study:10 kids:8 living:7 beds:7 work:4 storage:4 dining:3 bathroom:2 car:2 *:1',
    {
      study: 'bookshelf desk_top under_papers',
      living: 'coffee_table sofa_gap living_shelf',
      beds: 'nightstand bed_covers bed_gap',
      kids: 'kids_shelf kids_bag kids_bed',
      bathroom: 'toilet_top',
      car: 'car_backseat',
      '*': 'bag_inside bookshelf'
    },
    'lent_out other_things_under');

  C('office.docs', '📄', '중요 서류', 'Important papers',
    'study:10 master:8 living:6 bedroom:5 storage:5 dressing:4 work:4 kitchen:3 dining:3 car:3 entrance:3 kids:1 *:1',
    {
      study: 'doc_folder desk_drawer bookshelf under_papers',
      master: 'dresser_drawer wardrobe_safe nightstand',
      bedroom: 'dresser_drawer room_desk',
      living: 'tv_stand living_shelf parcel_pile',
      storage: 'storage_boxes doc_folder',
      kitchen: 'fridge_door junk_drawer dining_table',
      car: 'car_glovebox',
      entrance: 'parcel_pile shoe_cabinet_top',
      '*': 'doc_folder drawers bag_inside'
    },
    'safe_place docs_pile bag_all');

  C('art.supplies', '🖍️', '미술 용품', 'Art supplies',
    'kids:10 study:8 workshop:8 living:5 storage:5 beds:3 dining:3 balcony:2 *:1',
    {
      kids: 'kids_desk kids_shelf toy_box kids_bag',
      study: 'desk_drawer bookshelf',
      workshop: 'workbench shelf_boxes parts_bin',
      living: 'tv_stand living_basket coffee_table',
      storage: 'storage_boxes',
      '*': 'drawers boxes'
    },
    'school_left kids_pets');

  C('craft.sewing', '🧵', '바느질 용품', 'Sewing and knitting',
    'master:7 living:7 dressing:7 workshop:7 utility:6 storage:6 bedroom:5 study:4 *:1',
    {
      master: 'sewing_box dresser_drawer vanity',
      living: 'sewing_box tv_stand living_shelf',
      dressing: 'sewing_box accessory_tray',
      utility: 'utility_shelf sewing_box',
      workshop: 'workbench_drawer sewing_box',
      storage: 'storage_boxes sewing_box',
      '*': 'sewing_box drawers'
    },
    'flashlight_floor last_used_spot');

  /* ───── clothing ───── */
  C('wear.clothes', '👕', '옷', 'Clothes',
    'dressing:10 beds:9 utility:7 balcony:5 living:4 bathroom:4 storage:4 entrance:3 gym:3 car:2 *:1',
    {
      dressing: 'hanger_rail wardrobe dresser_drawer laundry_basket',
      beds: 'wardrobe room_chair dresser_drawer bed_under',
      utility: 'washer_inside laundry_basket washer_top',
      balcony: 'drying_rack',
      living: 'sofa_side folded_laundry',
      bathroom: 'laundry_basket towel_rack',
      storage: 'season_box',
      '*': 'laundry_basket room_chair'
    },
    'wash_day season_storage ask_family');

  C('wear.under', '🧦', '속옷·양말', 'Underwear and socks',
    'dressing:9 beds:9 utility:8 balcony:6 bathroom:5 living:3 gym:2 *:1',
    {
      dressing: 'drawer_socks laundry_basket',
      beds: 'drawer_socks bed_under bed_covers',
      utility: 'washer_inside washer_gasket laundry_basket',
      balcony: 'drying_rack',
      bathroom: 'laundry_basket',
      living: 'folded_laundry sofa_gap',
      '*': 'laundry_basket folded_laundry'
    },
    'wash_day pair_inside');

  C('wear.acc', '🧢', '모자·장갑·목도리', 'Hats, gloves, scarves',
    'dressing:9 entrance:8 beds:7 living:4 car:4 storage:4 utility:3 work:3 hallway:3 *:1',
    {
      dressing: 'hat_shelf accessory_tray coat_pockets hanger_rail',
      entrance: 'entrance_hook shoe_cabinet_top shoe_cabinet',
      beds: 'wardrobe coat_pockets door_hook room_chair',
      car: 'car_backseat car_door_pocket',
      living: 'sofa_side sofa_gap',
      storage: 'season_box',
      '*': 'coat_pockets bag_inside door_hook'
    },
    'pockets_yesterday season_storage store_borrowed');

  C('wear.shoes', '👟', '신발', 'Shoes',
    'entrance:10 dressing:5 balcony:5 storage:5 garage:4 yard:4 gym:4 hallway:4 beds:3 car:3 utility:3 *:1',
    {
      entrance: 'shoe_cabinet entrance_floor shoe_cabinet_top',
      dressing: 'shoe_box wardrobe',
      balcony: 'drying_rack balcony_cabinet',
      storage: 'shoe_box season_box',
      car: 'car_trunk',
      yard: 'porch',
      '*': 'shoe_box bed_under'
    },
    'season_storage dried_shoes');

  C('wear.season', '🩱', '계절·특수 의류', 'Seasonal clothing',
    'dressing:9 storage:9 beds:7 balcony:5 utility:5 entrance:3 gym:3 *:1',
    {
      dressing: 'wardrobe season_box hanger_rail',
      storage: 'season_box storage_boxes storage_deep',
      beds: 'wardrobe wardrobe_top bed_under',
      balcony: 'drying_rack balcony_cabinet',
      '*': 'season_box bag_inside'
    },
    'season_storage bag_all');

  C('acc.jewelry', '💍', '귀금속·시계', 'Jewelry and watches',
    'master:10 dressing:9 bedroom:8 bathroom:7 living:4 kitchen:4 entrance:3 kids:3 utility:3 *:1',
    {
      master: 'vanity accessory_tray nightstand dresser_top',
      bedroom: 'vanity accessory_tray nightstand',
      dressing: 'accessory_tray coat_pockets bag_inside',
      bathroom: 'sink_ledge soap_dish mirror_cabinet',
      kitchen: 'sink_window counter',
      living: 'coffee_table sofa_gap',
      '*': 'accessory_tray coat_pockets bag_inside'
    },
    'took_off_wash flashlight_floor pockets_yesterday');

  C('acc.hair', '🎀', '머리 소품', 'Hair accessories',
    'bathroom:9 beds:8 dressing:7 kids:7 living:5 entrance:3 car:3 kitchen:2 *:1',
    {
      bathroom: 'sink_ledge mirror_cabinet bath_drawer',
      beds: 'vanity nightstand bed_covers',
      dressing: 'accessory_tray vanity',
      living: 'sofa_gap coffee_table',
      '*': 'bag_inside coat_pockets'
    },
    'wearing_it flashlight_floor');

  /* ───── beauty, grooming, health ───── */
  C('beauty.makeup', '💄', '화장품', 'Cosmetics',
    'master:9 bathroom:9 dressing:9 bedroom:8 living:3 car:3 entrance:2 kids:2 *:1',
    {
      master: 'vanity dresser_top makeup_pouch',
      bedroom: 'vanity room_desk makeup_pouch',
      bathroom: 'mirror_cabinet sink_ledge bath_drawer',
      dressing: 'vanity makeup_pouch bag_inside',
      car: 'car_console car_glovebox',
      '*': 'makeup_pouch bag_inside'
    },
    'bag_all rolled_under');

  C('groom.tools', '💅', '손질 도구', 'Grooming tools',
    'bathroom:9 master:8 living:7 bedroom:6 dressing:5 study:3 kitchen:2 kids:2 *:1',
    {
      bathroom: 'mirror_cabinet sink_ledge bath_drawer',
      master: 'vanity nightstand dresser_drawer',
      living: 'tv_stand living_basket coffee_table',
      bedroom: 'room_desk nightstand',
      '*': 'drawers makeup_pouch'
    },
    'ask_family last_used_spot');

  C('groom.appliance', '💇', '미용 기기', 'Grooming appliances',
    'bathroom:9 master:8 dressing:8 bedroom:7 storage:3 living:2 *:1',
    {
      bathroom: 'bath_drawer mirror_cabinet sink_ledge',
      master: 'vanity dresser_drawer',
      dressing: 'vanity dresser_drawer',
      bedroom: 'vanity room_desk',
      '*': 'drawers suitcase_inside'
    },
    'ask_family suitcase_tip');

  C('bath.supplies', '🧼', '욕실 용품', 'Bathroom supplies',
    'bathroom:10 utility:5 storage:4 beds:3 balcony:3 gym:3 dressing:2 *:1',
    {
      bathroom: 'sink_ledge shower_shelf mirror_cabinet bath_drawer',
      utility: 'utility_shelf detergent_shelf',
      storage: 'storage_shelf',
      gym: 'gym_bag',
      '*': 'boxes suitcase_inside'
    },
    'spare_stock suitcase_tip');

  C('health.medicine', '💊', '약', 'Medicine',
    'kitchen:9 living:8 master:8 bathroom:6 bedroom:6 dining:5 study:3 work:3 kids:3 storage:3 car:2 *:1',
    {
      kitchen: 'medicine_box upper_cabinet fridge_inside junk_drawer',
      living: 'medicine_box tv_stand living_shelf',
      master: 'medicine_box nightstand vanity',
      bedroom: 'nightstand room_desk',
      bathroom: 'mirror_cabinet',
      '*': 'medicine_box bag_inside'
    },
    'bag_all ask_family');

  C('health.device', '🩺', '건강 기기', 'Health devices',
    'master:8 living:8 bathroom:6 bedroom:6 storage:5 gym:4 kitchen:3 study:3 kids:3 *:1',
    {
      master: 'nightstand dresser_drawer wardrobe',
      living: 'tv_stand living_shelf medicine_box',
      bathroom: 'mirror_cabinet bath_drawer bath_floor',
      storage: 'storage_boxes original_box',
      '*': 'medicine_box drawers original_box'
    },
    'ask_family original_place');

  C('health.daily', '😷', '위생 용품', 'Hygiene items',
    'bathroom:8 master:7 entrance:6 bedroom:6 living:6 car:4 dressing:4 kitchen:3 work:3 kids:3 *:1',
    {
      bathroom: 'mirror_cabinet sink_ledge bath_drawer',
      entrance: 'key_tray shoe_cabinet_top shoe_cabinet',
      master: 'vanity nightstand dresser_drawer',
      living: 'tv_stand living_basket',
      car: 'car_console car_glovebox',
      '*': 'bag_inside coat_pockets drawers'
    },
    'spare_stock bag_all');

  /* ───── kitchen ───── */
  C('kitchen.cookware', '🍳', '조리 도구', 'Cookware',
    'kitchen:10 dining:4 utility:4 storage:4 balcony:3 *:0.5',
    {
      kitchen: 'lower_cabinet sink_under dish_rack stove_top dishwasher',
      dining: 'dining_table',
      utility: 'utility_shelf',
      storage: 'storage_shelf',
      balcony: 'balcony_cabinet',
      '*': 'boxes'
    },
    'dishwasher_check lent_out_dish');

  C('kitchen.tableware', '🥣', '식기·컵', 'Dishes and cups',
    'kitchen:10 dining:7 living:5 study:4 beds:3 car:3 work:3 utility:2 *:1',
    {
      kitchen: 'upper_cabinet dish_rack dishwasher sink_basin',
      dining: 'dining_table sideboard',
      living: 'coffee_table tv_stand',
      beds: 'nightstand room_desk',
      study: 'desk_top',
      car: 'car_console',
      work: 'work_desk work_bag',
      '*': 'surfaces bag_inside'
    },
    'rooms_cups dishwasher_check lent_out_dish');

  C('kitchen.tool', '🥄', '작은 주방 도구', 'Kitchen gadgets',
    'kitchen:10 dining:5 utility:4 living:3 storage:3 balcony:2 *:0.5',
    {
      kitchen: 'kitchen_drawer utensil_holder junk_drawer dish_rack',
      dining: 'dining_table sideboard',
      utility: 'utility_shelf',
      '*': 'drawers'
    },
    'dishwasher_check tidy_spot');

  C('kitchen.appliance', '🫖', '주방 가전', 'Kitchen appliances',
    'kitchen:10 utility:6 storage:6 balcony:5 dining:5 *:0.5',
    {
      kitchen: 'counter lower_cabinet upper_cabinet',
      utility: 'utility_shelf',
      storage: 'original_box storage_shelf',
      balcony: 'balcony_cabinet',
      '*': 'original_box'
    },
    'parts_separate season_storage');

  C('kitchen.food', '🍪', '먹을거리', 'Food and drink',
    'kitchen:10 dining:6 storage:6 utility:5 living:4 balcony:4 kids:2 study:2 car:2 *:0.5',
    {
      kitchen: 'pantry_shelf upper_cabinet fridge_inside counter',
      dining: 'dining_table sideboard',
      utility: 'utility_shelf',
      storage: 'storage_shelf',
      living: 'coffee_table tv_stand',
      balcony: 'balcony_cabinet',
      '*': 'bag_inside'
    },
    'someone_ate grocery_bag');

  C('kitchen.storage', '🥡', '밀폐용기·포장재', 'Containers and wraps',
    'kitchen:10 utility:6 storage:5 dining:4 balcony:4 *:0.5',
    {
      kitchen: 'lower_cabinet kitchen_drawer dish_rack fridge_inside',
      utility: 'utility_shelf',
      '*': 'boxes'
    },
    'dishwasher_check lent_out_dish fridge_leftover');

  /* ───── cleaning, laundry, household ───── */
  C('clean.tools', '🧹', '청소 도구', 'Cleaning tools',
    'utility:10 balcony:9 storage:7 bathroom:6 kitchen:5 entrance:4 garage:4 living:3 hallway:3 *:1',
    {
      utility: 'utility_shelf washer_top utility_corner',
      balcony: 'balcony_cabinet balcony_corner',
      bathroom: 'bath_corner sink_under_bath',
      storage: 'storage_shelf',
      kitchen: 'sink_under fridge_side',
      entrance: 'shoe_cabinet',
      '*': 'door_behind'
    },
    'last_used_spot ask_family');

  C('clean.supplies', '🧴', '세제·소모품', 'Cleaning supplies',
    'utility:10 bathroom:8 kitchen:8 balcony:7 storage:7 garage:3 entrance:2 *:1',
    {
      utility: 'detergent_shelf utility_shelf',
      bathroom: 'sink_under_bath bath_drawer',
      kitchen: 'sink_under',
      balcony: 'balcony_cabinet',
      storage: 'storage_shelf',
      '*': 'boxes'
    },
    'spare_stock grocery_bag');

  C('laundry.tools', '🧺', '빨래 용품', 'Laundry things',
    'utility:10 balcony:10 dressing:7 storage:4 beds:3 bathroom:3 *:0.5',
    {
      utility: 'washer_top utility_shelf laundry_basket',
      balcony: 'drying_rack balcony_cabinet',
      dressing: 'hanger_rail wardrobe',
      '*': 'boxes'
    },
    'last_used_spot');

  C('home.supplies', '🔦', '생활 소모품', 'Household supplies',
    'storage:8 utility:8 living:7 entrance:7 kitchen:7 balcony:6 workshop:6 garage:6 study:4 hallway:4 master:3 *:1',
    {
      storage: 'storage_boxes storage_shelf',
      utility: 'utility_shelf',
      living: 'tv_stand living_shelf living_basket',
      entrance: 'shoe_cabinet shoe_cabinet_top',
      kitchen: 'junk_drawer upper_cabinet',
      balcony: 'balcony_cabinet',
      '*': 'junk_drawer drawers'
    },
    'spare_stock tidy_spot');

  C('home.appliance', '🌀', '생활 가전', 'Home appliances',
    'storage:9 balcony:7 living:7 beds:6 utility:5 garage:4 study:3 *:1',
    {
      storage: 'original_box storage_deep storage_shelf',
      balcony: 'balcony_cabinet balcony_boxes',
      living: 'living_corner living_shelf',
      beds: 'wardrobe_top bed_under',
      utility: 'utility_shelf',
      '*': 'original_box'
    },
    'season_storage');

  C('home.bedding', '🛌', '침구', 'Bedding',
    'beds:10 dressing:7 storage:7 living:6 utility:4 balcony:3 car:1 *:0.5',
    {
      beds: 'wardrobe wardrobe_top bed_under bed_covers',
      dressing: 'wardrobe season_box',
      storage: 'season_box storage_shelf',
      living: 'sofa_side sofa_gap',
      utility: 'washer_inside',
      balcony: 'drying_rack',
      '*': 'season_box'
    },
    'wash_day season_storage');

  C('home.decor', '🎄', '장식·계절 소품', 'Decorations',
    'storage:10 living:7 balcony:6 garage:5 beds:3 hallway:3 study:3 utility:3 *:1',
    {
      storage: 'season_box storage_deep storage_shelf',
      living: 'living_shelf tv_stand',
      balcony: 'balcony_boxes balcony_cabinet',
      garage: 'garage_shelf',
      '*': 'boxes'
    },
    'season_storage moved_house');

  C('home.travel', '🧳', '여행 용품', 'Travel gear',
    'storage:9 dressing:9 beds:6 balcony:5 entrance:4 garage:3 car:2 *:1',
    {
      storage: 'suitcase_inside storage_deep storage_shelf',
      dressing: 'suitcase_inside wardrobe_top wardrobe',
      beds: 'suitcase_inside wardrobe_top bed_under',
      balcony: 'balcony_cabinet',
      '*': 'suitcase_inside'
    },
    'suitcase_tip season_storage');

  /* ───── family ───── */
  C('kids.toy', '🧸', '장난감', 'Toys',
    'kids:10 living:9 bedroom:5 car:4 storage:4 master:3 bathroom:3 balcony:3 yard:3 dining:2 *:1',
    {
      kids: 'toy_box kids_bed under_furniture kids_shelf',
      living: 'sofa_under sofa_gap living_basket play_mat',
      bedroom: 'bed_under toy_box',
      car: 'car_backseat car_seat_gap car_floor',
      bathroom: 'bath_toy_net',
      '*': 'under_furniture bag_inside'
    },
    'kids_pets flashlight_floor other_things_under');

  C('kids.baby', '🍼', '아기 용품', 'Baby things',
    'kids:9 master:9 living:8 kitchen:6 car:5 bathroom:4 bedroom:4 entrance:3 dining:3 *:1',
    {
      kids: 'kids_shelf kids_bed diaper_bag',
      master: 'nightstand bed_covers diaper_bag',
      living: 'diaper_bag play_mat coffee_table sofa_gap',
      kitchen: 'dish_rack counter upper_cabinet',
      car: 'car_backseat stroller_basket',
      entrance: 'stroller_basket',
      '*': 'diaper_bag stroller_basket'
    },
    'bag_all kids_pets');

  C('kids.school', '🎒', '학교 준비물', 'School things',
    'kids:10 entrance:7 living:7 work:6 study:5 car:4 dining:3 kitchen:3 bedroom:3 *:1',
    {
      kids: 'kids_bag kids_desk kids_shelf kids_bed',
      entrance: 'entrance_floor entrance_hook shoe_cabinet',
      living: 'sofa_side coffee_table',
      dining: 'dining_table',
      work: 'work_locker work_desk work_lostfound',
      car: 'car_backseat',
      '*': 'kids_bag'
    },
    'school_left bag_all ask_family');

  C('pet.supplies', '🐶', '반려동물 용품', 'Pet supplies',
    'living:9 utility:7 balcony:7 kitchen:6 entrance:6 yard:5 storage:5 beds:4 car:3 hallway:3 *:1',
    {
      entrance: 'entrance_hook shoe_cabinet key_tray',
      living: 'pet_bed living_basket sofa_under',
      beds: 'bed_under pet_bed',
      utility: 'utility_shelf',
      balcony: 'balcony_cabinet',
      kitchen: 'lower_cabinet pantry_shelf',
      car: 'car_backseat car_trunk',
      '*': 'pet_bed bag_inside'
    },
    'walk_pockets kids_pets');

  /* ───── sport, leisure, hobbies ───── */
  C('sport.gear', '⚽', '운동 용품', 'Sports gear',
    'gym:10 garage:8 entrance:7 balcony:7 storage:7 dressing:5 kids:5 car:5 beds:4 yard:4 living:3 utility:3 *:1',
    {
      gym: 'gym_rack gym_bag gym_shelf',
      entrance: 'shoe_cabinet entrance_hook',
      balcony: 'balcony_cabinet balcony_boxes',
      storage: 'storage_shelf storage_boxes',
      garage: 'garage_shelf garage_wall',
      car: 'car_trunk',
      kids: 'toy_box kids_bag',
      dressing: 'gym_bag wardrobe',
      yard: 'yard_grass yard_shed',
      '*': 'gym_bag'
    },
    'bag_all car_check school_left');

  C('leisure.camping', '⛺', '캠핑·낚시 용품', 'Camping and fishing',
    'storage:10 garage:10 balcony:8 car:7 yard:5 utility:4 entrance:3 *:0.5',
    {
      storage: 'camp_box storage_deep storage_shelf',
      garage: 'camp_box garage_shelf',
      balcony: 'camp_box balcony_boxes balcony_cabinet',
      car: 'car_trunk',
      '*': 'camp_box'
    },
    'camp_box_tip car_check season_storage');

  C('hobby.music', '🎸', '악기', 'Instruments',
    'living:7 study:7 kids:7 bedroom:7 workshop:6 storage:4 master:3 *:1',
    {
      living: 'instrument_case living_shelf piano_top',
      study: 'instrument_case desk_drawer bookshelf',
      kids: 'instrument_case kids_bag kids_desk',
      bedroom: 'instrument_case room_desk',
      '*': 'instrument_case'
    },
    'case_inside school_left');

  C('hobby.game', '🎲', '보드게임·수집품', 'Games and collectibles',
    'living:9 kids:8 study:6 bedroom:5 storage:5 dining:3 *:1',
    {
      living: 'tv_stand living_shelf coffee_table sofa_under',
      kids: 'toy_box kids_shelf',
      study: 'bookshelf desk_drawer',
      storage: 'storage_boxes',
      '*': 'game_box boxes'
    },
    'other_box kids_pets');

  C('memory.keepsake', '🖼️', '추억이 담긴 것', 'Keepsakes',
    'study:8 master:8 storage:8 living:7 bedroom:5 dressing:4 kids:4 *:1',
    {
      study: 'bookshelf desk_drawer doc_folder',
      master: 'wardrobe_top dresser_drawer nightstand',
      living: 'living_shelf tv_stand',
      storage: 'storage_boxes storage_deep',
      '*': 'boxes bookshelf'
    },
    'safe_place moved_house');

  C('money.valuables', '💰', '귀중품', 'Valuables',
    'master:10 study:8 dressing:6 bedroom:5 living:5 kitchen:4 storage:3 car:2 entrance:2 *:1',
    {
      master: 'wardrobe_safe dresser_drawer vanity nightstand',
      study: 'desk_drawer bookshelf_between doc_folder',
      dressing: 'coat_pockets bag_inside wardrobe_safe',
      bedroom: 'dresser_drawer room_desk',
      living: 'tv_stand living_shelf',
      kitchen: 'junk_drawer upper_cabinet',
      '*': 'coat_pockets bag_inside drawers'
    },
    'safe_place pockets_yesterday');

  C('tiny.parts', '🔎', '아주 작은 것', 'Tiny things',
    'living:7 beds:7 bathroom:6 kids:6 study:5 dressing:5 kitchen:4 utility:4 entrance:3 car:2 *:1',
    {
      living: 'floor_where_dropped sofa_gap sofa_under rug_edge',
      beds: 'floor_where_dropped bed_under bed_covers',
      bathroom: 'bath_floor sink_drain sink_ledge',
      utility: 'washer_gasket laundry_pockets',
      '*': 'floor_where_dropped under_furniture vacuum_bin'
    },
    'flashlight_floor vacuum_check sock_trick');

  /* ───── fallback when nothing else fits ───── */
  C('misc.generic', '❓', '잘 모르는 물건', 'Something else',
    'living:7 beds:6 kitchen:5 study:5 entrance:5 dressing:4 storage:4 utility:3 bathroom:3 car:3 balcony:3 work:3 *:2',
    {
      living: 'sofa_gap coffee_table tv_stand living_shelf',
      beds: 'nightstand bed_under room_desk wardrobe',
      kitchen: 'counter junk_drawer dining_table',
      study: 'desk_top desk_drawer bookshelf',
      entrance: 'shoe_cabinet_top shoe_cabinet key_tray',
      '*': 'surfaces drawers bag_inside'
    },
    'retrace other_things_under ask_family');
})(globalThis.WDIPI);
