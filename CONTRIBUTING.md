# Contributing

Thank you for helping! The most useful contributions are the simplest ones: **things the app does not know yet, names it does not recognise, and guesses that were wrong.** None of that needs programming, only editing a line of text.

[한국어 안내는 아래에 있습니다.](#한국어)

## Setup

There is nothing to install.

```bash
git clone <your fork>
cd where-did-i-put-it
npm test        # everything must pass
npm start       # http://127.0.0.1:8080/
```

## Add a thing

Open the file in `js/data/` that fits best and add one line:

```js
['줄자|메저|쇠자', 'tape measure|measuring tape', 'tool.hand'],
```

1. **Korean names**, separated by `|`. The first is the name shown on screen; the rest are other things people call it, common typos included.
2. **English names**, same idea.
3. **The kind of thing** — one of the ids in `js/data/categories.js`. The kind decides which rooms and spots are likely.

A name may belong to only one thing. `npm test` tells you if yours is already taken; `npm run dedupe` shows where.

### When a thing does not behave like its kind

Add a fourth part:

```js
['사다리|접이식 사다리', 'ladder|folding ladder', 'tool.hand', {
  rooms: { storage: 8, balcony: 7, garage: 7, utility: 5 },
  spots: { balcony: 'balcony_corner balcony_cabinet', '*': 'door_behind' },
  tips: 'lent_out ask_family'
}],
```

| Option | Meaning |
|---|---|
| `rooms` | "This thing lives in these rooms", 0 to 10. A room you do not list keeps its kind's weight but can never outrank a room you did list. |
| `adjust` | "Like its kind, except in these rooms." Everything else stays as the kind says. Use `rooms` **or** `adjust`, not both. |
| `spots` | Where to look, in order, per kind of room. `'*'` means any room, `beds` means bedrooms. |
| `tips` | Advice shown under the answer. |
| `e` | An emoji for the thing. |

Room kinds, spot ids and tip ids are all listed in `js/data/places.js`.

## Add a room name, a spot, or a kind of thing

- **A room name** ("sunroom", "뒷방"): add it to the `names` of the right kind of room in `js/data/places.js`.
- **A spot** ("behind the piano"): add it to `SPOTS` in the same file with its Korean and English text. If it only makes sense in some rooms, list them in `SPOT_HOMES`.
- **A kind of thing**: add a `C(...)` entry in `js/data/categories.js` with a weight for each kind of room, and a rule in `js/data/keywords.js` so unlisted things of that kind are recognised.

## The reviewed answers

`test/golden.test.js` holds the first guess for 260+ commonly lost things in three homes. Every one was read by a person and judged sensible. If your change moves one of them, the test shows you which; decide whether the new answer is better, and update that line if it is.

## Rules that are not negotiable

- **Nothing a person types may leave their device.** No network calls, no outside scripts, fonts or images, no analytics. `test/privacy.test.js` fails if any appear.
- **No dependencies and no build step.** The app is plain files that open from the disk.
- **Both languages.** Every thing, spot, tip and sentence needs Korean and English.
- **The red line stays.** The app guesses; it must keep saying so.

---

## 한국어

고맙습니다! 가장 큰 도움은 가장 쉬운 것들입니다. **앱이 아직 모르는 물건, 못 알아듣는 이름, 틀린 답.** 코딩을 몰라도 글자 한 줄만 고치면 됩니다.

### 물건 추가하기

`js/data/` 에서 가장 어울리는 파일을 열어 한 줄을 넣습니다.

```js
['줄자|메저|쇠자', 'tape measure|measuring tape', 'tool.hand'],
```

1. **한국어 이름들** — `|` 로 나눕니다. 맨 앞이 화면에 보이는 이름이고, 나머지는 사람들이 부르는 다른 이름(자주 틀리는 오타 포함)입니다.
2. **영어 이름들** — 같은 방식입니다.
3. **물건 종류** — `js/data/categories.js` 에 있는 것 중 하나. 종류에 따라 어느 방, 어느 자리가 유력한지 정해집니다.

이름 하나는 물건 하나에만 붙을 수 있습니다. 겹치면 `npm test` 가 알려 주고, `npm run dedupe` 가 어디서 겹쳤는지 보여 줍니다.

### 같은 종류와 사는 곳이 다를 때

넷째 칸에 적습니다. `rooms` 는 "이 물건은 이 방들에 산다"(적지 않은 방은 적은 방보다 앞설 수 없음), `adjust` 는 "종류와 같되 이 방만 다르다", `spots` 는 방 종류별로 볼 자리 순서, `tips` 는 답 아래 도움말입니다. 방 종류·자리·도움말의 이름은 모두 `js/data/places.js` 에 있습니다.

### 꼭 지킬 것

- **사람이 적은 것은 그 기기 밖으로 나가면 안 됩니다.** 바깥으로 보내는 코드, 바깥 글꼴·그림·분석 도구 금지. 들어오면 `test/privacy.test.js` 가 떨어집니다.
- **의존성과 빌드 과정을 만들지 않습니다.** 파일을 그대로 열면 돌아가야 합니다.
- **두 언어 모두.** 물건·자리·도움말·문장은 한국어와 영어를 같이 넣습니다.
- **빨간 글씨는 남깁니다.** 이 앱은 짐작을 하고, 짐작이라고 계속 말해야 합니다.
