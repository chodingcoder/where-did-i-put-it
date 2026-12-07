/* where-did-i-put-it — every sentence the page shows, in Korean and English. */
(function (W) {
  'use strict';

  W.I18N = {
    ko: {
      appName: '어디 뒀더라?',
      tagline: '잃어버린 물건이 어디 있을지 같이 짚어 봐요.',
      otherLang: 'English',
      otherLangLabel: 'Switch to English',
      skip: '본문으로 건너뛰기',

      roomsTitle: '우리 집에는 어떤 방이 있나요?',
      roomsEditTitle: '우리 집 방 고치기',
      roomsSub: '있는 방을 모두 눌러 주세요. 목록에 없는 방은 아래에 직접 적으면 돼요.',
      roomsPresets: '자주 있는 방',
      roomsCustomLabel: '직접 적기',
      roomsCustomPlaceholder: '예: 공부방, 뒷베란다, 2층 화장실',
      roomsAdd: '추가',
      roomsMine: '우리 집 방',
      roomsCount: '{n}곳',
      roomsNone: '아직 고른 방이 없어요.',
      roomsRemove: '{name} 빼기',
      roomsLike: '{type}처럼 볼게요',
      roomsUnknown: '처음 듣는 방이지만 후보에 넣을게요',
      roomsDuplicate: '이미 넣은 방이에요.',
      roomsAdded: '{name} 추가했어요.',
      roomsRemoved: '{name} 뺐어요.',
      roomsStart: '다 넣었어요. 물건 찾으러 가기',
      roomsSave: '저장하고 돌아가기',
      roomsNeedOne: '방을 하나 이상 넣어야 시작할 수 있어요.',
      roomsMore: '방을 많이 넣을수록 답이 더 정확해져요.',

      privacyHeadline: '안심하세요! 당신의 정보는 보호받습니다!',
      privacyDetail: '방 이름과 검색한 물건은 이 기기 안에만 저장되고, 어디로도 보내지 않습니다.',

      searchTitle: '무엇을 잃어버렸나요?',
      searchLabel: '잃어버린 물건 이름',
      searchPlaceholder: '예: 리모컨, 차 키, 손톱깎이',
      searchButton: '찾기',
      searchPopular: '자주 잃어버리는 것',
      searchRecent: '최근에 찾아본 것',
      searchClearRecent: '기록 지우기',
      searchHome: '우리 집',
      searchEditRooms: '방 고치기',
      searchEmpty: '물건 이름을 적어 주세요.',

      resultHeading: '{name}, 여기부터 찾아보세요',
      resultTypo: '‘{typed}’{을} ‘{name}’{으로} 알아들었어요.',
      resultPart: '‘{typed}’{은} 목록에 없어서 가장 가까운 ‘{name}’{으로} 답했어요.',
      resultSlipEn: '한/영 키가 영어로 되어 있었나 봐요. ‘{typed}’{으로} 읽었어요.',
      resultSlipKo: '한/영 키가 한글로 되어 있었나 봐요. ‘{typed}’{으로} 읽었어요.',
      resultCategory: '‘{typed}’{은} 처음 듣는 물건이에요. ‘{cat}’ 종류로 짐작해서 답했어요.',
      resultNone: '‘{typed}’{은} 처음 듣는 물건이에요. 물건이 흔히 놓이는 자리로 답했어요.',
      levelTop: '가장 유력',
      levelHigh: '유력',
      levelMid: '있을 만함',
      levelLow: '혹시 모르니',
      resultRank: '{n}순위',
      resultSpots: '이 순서로 보세요',
      resultFoundHere: '여기서 찾았어요!',
      resultFoundBefore: '전에 여기서 {n}번 찾았어요',
      resultSpotBefore: '지난번 그 자리',
      resultMore: '다른 방도 보기 ({n}곳)',
      resultLess: '접기',
      resultTips: '그래도 안 보이면',
      resultDisclaimer: '틀릴 확률도 있습니다',
      resultWhichSpot: '어느 자리였나요? 고르지 않아도 돼요.',
      resultOtherSpot: '다른 자리',
      resultSaved: '다행이에요! 다음에는 {room}부터 알려 드릴게요.',
      resultAgain: '다른 물건 찾기',

      footerKnow: '물건 {items}가지, 이름 {names}개를 알고 있어요.',
      footerClear: '내 정보 모두 지우기',
      footerClearAsk: '방 목록, 검색 기록, 찾은 곳 기억을 이 기기에서 모두 지울까요?',
      footerClearYes: '모두 지우기',
      footerClearNo: '그만두기',
      footerCleared: '모두 지웠어요.',
      footerNoStorage: '이 브라우저는 저장을 막아 두어서, 창을 닫으면 방 목록이 사라져요.'
    },

    en: {
      appName: 'Where did I put it?',
      tagline: 'Tell me what you lost. I will guess where it is.',
      otherLang: '한국어',
      otherLangLabel: '한국어로 바꾸기',
      skip: 'Skip to content',

      roomsTitle: 'Which rooms does your home have?',
      roomsEditTitle: 'Edit your rooms',
      roomsSub: 'Tap every room you have. If one is missing, type it in below.',
      roomsPresets: 'Common rooms',
      roomsCustomLabel: 'Type your own',
      roomsCustomPlaceholder: 'e.g. mudroom, sewing room, upstairs bathroom',
      roomsAdd: 'Add',
      roomsMine: 'Your rooms',
      roomsCount: '{n}',
      roomsNone: 'No rooms yet.',
      roomsRemove: 'Remove {name}',
      roomsLike: 'treated like a {type}',
      roomsUnknown: 'new to me, but it is on the list',
      roomsDuplicate: 'That room is already on the list.',
      roomsAdded: 'Added {name}.',
      roomsRemoved: 'Removed {name}.',
      roomsStart: 'That is all of them. Start finding things',
      roomsSave: 'Save and go back',
      roomsNeedOne: 'Add at least one room to begin.',
      roomsMore: 'The more rooms you add, the better the guesses.',

      privacyHeadline: "Don't worry! Your information is protected!",
      privacyDetail: 'Your rooms and searches are stored only on this device. Nothing is sent anywhere.',

      searchTitle: 'What did you lose?',
      searchLabel: 'Name of the lost thing',
      searchPlaceholder: 'e.g. remote, car keys, nail clipper',
      searchButton: 'Find',
      searchPopular: 'Often lost',
      searchRecent: 'Recently looked for',
      searchClearRecent: 'Clear history',
      searchHome: 'Your home',
      searchEditRooms: 'Edit rooms',
      searchEmpty: 'Type the name of the thing first.',

      resultHeading: '{name}: start looking here',
      resultTypo: 'I read “{typed}” as “{name}”.',
      resultPart: '“{typed}” is not on my list, so I answered for the closest thing: “{name}”.',
      resultSlipEn: 'Your keyboard seems to have been in English mode. I read it as “{typed}”.',
      resultSlipKo: 'Your keyboard seems to have been in Korean mode. I read it as “{typed}”.',
      resultCategory: '“{typed}” is new to me. I guessed it is a kind of “{cat}”.',
      resultNone: '“{typed}” is new to me. I answered with the places things usually end up.',
      levelTop: 'Most likely',
      levelHigh: 'Likely',
      levelMid: 'Possible',
      levelLow: 'Just in case',
      resultRank: 'No. {n}',
      resultSpots: 'Look in this order',
      resultFoundHere: 'Found it here!',
      resultFoundBefore: 'Found here {n} time(s) before',
      resultSpotBefore: 'last time',
      resultMore: 'Show the other rooms ({n})',
      resultLess: 'Show fewer',
      resultTips: 'Still not there?',
      resultDisclaimer: 'This guess may be wrong.',
      resultWhichSpot: 'Which spot was it? You can skip this.',
      resultOtherSpot: 'Somewhere else',
      resultSaved: 'Glad you found it! Next time I will start with {room}.',
      resultAgain: 'Look for something else',

      footerKnow: 'I know {items} things by {names} names.',
      footerClear: 'Erase all my data',
      footerClearAsk: 'Erase your rooms, search history and found-it memory from this device?',
      footerClearYes: 'Erase everything',
      footerClearNo: 'Keep it',
      footerCleared: 'Everything is erased.',
      footerNoStorage: 'This browser blocks storage, so your rooms are forgotten when you close the tab.'
    }
  };

  /* Korean particles depend on whether the word ends in a consonant sound. */
  function endsWithBatchim(word) {
    var last = String(word).trim().slice(-1), code = last.charCodeAt(0);
    if (code >= 0xac00 && code <= 0xd7a3) return (code - 0xac00) % 28;       /* 0 = none, 8 = ㄹ */
    if (/[0-9]/.test(last)) return '013678'.indexOf(last) >= 0 ? (last === '1' || last === '7' || last === '8' ? 8 : 1) : 0;
    if (/[a-z]/i.test(last)) return /[lmnr]/i.test(last) ? (/[lr]/i.test(last) ? 8 : 1) : 0;
    return 0;
  }
  var PARTICLES = { '을': ['을', '를'], '은': ['은', '는'], '이': ['이', '가'], '과': ['과', '와'], '으로': ['으로', '로'] };
  W.particle = function (word, kind) {
    var b = endsWithBatchim(word), pair = PARTICLES[kind];
    if (kind === '으로') return b && b !== 8 ? pair[0] : pair[1];
    return b ? pair[0] : pair[1];
  };

  /* t('resultTypo', {typed: '리모콘', name: '리모컨'}) — {을}/{은}/{으로} attach to the value just before them. */
  W.t = function (lang, key, vars) {
    var text = (W.I18N[lang] && W.I18N[lang][key]) || W.I18N.en[key] || key, last = '';
    return text.replace(/\{([^}]+)\}/g, function (whole, name) {
      if (PARTICLES[name]) return W.particle(last, name);
      if (vars && vars[name] != null) { last = String(vars[name]); return last; }
      return whole;
    });
  };
})(typeof globalThis !== 'undefined' ? globalThis.WDIPI : this.WDIPI);
