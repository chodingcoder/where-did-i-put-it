<h1 align="center">🏠 Where did I put it?</h1>

<p align="center">
  <b>Type what you lost. Get the rooms of <i>your</i> home ranked from most to least likely,<br>and the exact spots to check first.</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/dependencies-0-success" alt="zero dependencies">
  <img src="https://img.shields.io/badge/works-offline-f5a03c" alt="works offline">
  <img src="https://img.shields.io/badge/tracking-none-4e9a06" alt="no tracking">
  <img src="https://img.shields.io/badge/languages-한국어%20%7C%20English-blue" alt="Korean and English">
  <img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT">
</p>

<p align="center"><a href="README.ko.md">한국어</a></p>

<p align="center">
  <img src="docs/demo.gif" alt="The app in action: pick the rooms of your home, type a lost hammer, and get the rooms ranked with the exact spots to check first" width="430">
</p>

<p align="center"><b>Try it:</b> <a href="https://chodingcoder.github.io/where-did-i-put-it/">chodingcoder.github.io/where-did-i-put-it</a></p>

## Quick start

| | |
|---|---|
| **Use it now** | Open https://chodingcoder.github.io/where-did-i-put-it/ in any browser. No install, no sign-up. |
| **Put it on your phone** | Open that link, then **Chrome → Install app** (Android) or **Share → Add to Home Screen** (iPhone). It opens offline afterwards. |
| **Run it yourself** | `git clone https://github.com/chodingcoder/where-did-i-put-it.git && cd where-did-i-put-it && npm start` → http://127.0.0.1:8080/. No build step, no dependencies, Node 20+. |
| **Check it works** | `npm test` — 46 tests. |

Then: tap the rooms you have → type what you lost → check the spots in order.

![Three phone screens: choosing the rooms of your home, the answer for a lost hammer with the workshop ranked first, and the red "this guess may be wrong" note above the green privacy promise](docs/demo.png)

## How it works

1. **Tell it your rooms, once.** Tap the common ones or type your own: `study`, `mudroom`, `upstairs bathroom`, `공부방`, `뒷베란다`.
2. **Type what you lost.** `hammer`, `tv remot`, `where are my car keys?`
3. **Check the spots in order.** Every room you have is ranked, each with the places to look first.
   Found it? Tap **Found it here!** and the app remembers that about *your* home for next time.

If your home has a workshop and you lost a hammer, it says *workshop → toolbox*. If you have no workshop, it moves on to the next sensible places you do have: the balcony cabinet, the utility room, the shoe cabinet by the door.

## It knows a lot

| | |
|---|---|
| Things | **2,600+**, from car keys to the lid of that one food container |
| Names | about **20,000**: nicknames, abbreviations, brand names used as words, common misspellings |
| Kinds of things | 68, each with its own habits (where tools live is not where earrings live) |
| Spots | 175 concrete places: "between the sofa cushions", "still in the front door lock" |
| Kinds of rooms | 21, recognised from whatever you call them |

And it is forgiving about how you type:

| You type | It understands | How |
|---|---|---|
| `tv remot`, `scisors`, `망티` | remote, scissors, 망치 | typos |
| `Where are my car keys?`, `내 안경 어디있지?` | car keys, 안경 | whole sentences |
| `flahzjs` | 리모컨 (remote) | Korean typed with the keyboard still in English |
| `ㅗ므ㅡㄷㄱ` | hammer | English typed with the keyboard still in Korean |
| `blue ipad charger` | a charger | the thing inside a longer description |
| `무선충전거치대` | "some kind of charger" | never listed, placed by what kind of thing it is |
| `mudroom`, `뒷베란다`, `다락`, `2층 화장실` | entrance, balcony, storage, bathroom | any room name |

There is no AI model and no server behind this. It is a hand-built knowledge base plus matching rules, about 0.6 MB of plain JavaScript, so it answers instantly and works in airplane mode.

## Your information is protected

The first screen says so in green, and the code keeps the promise:

- Your rooms, your searches and what you found where are saved **only in your browser** (`localStorage`). There is no account, no server, no analytics, no ads, no outside fonts or scripts.
- The page carries a Content-Security-Policy with `connect-src 'none'`: even a bug could not send your data anywhere, because the browser itself refuses the connection.
- This is tested, not just promised. [`test/privacy.test.js`](test/privacy.test.js) fails the build if any network call, outside address or inline script ever appears.
- **Erase all my data** at the bottom of the page wipes everything after you confirm with **Erase everything**.

One honest footnote: when the app is opened from a website, that site's host sees an ordinary page request, as with any website. Nothing you type is part of it. After the first visit the app runs from your device and needs no network at all.

## It can be wrong

Under every answer there is a line in red: **This guess may be wrong.** The app knows where things *usually* end up, not where yours is. Treat the ranking as an order to search in, and teach it with **Found it here!** when your home is different.

## Install it as an app

Open the site, then:

- **Android (Chrome):** menu → *Install app* or *Add to Home screen*
- **iPhone (Safari):** Share → *Add to Home Screen*
- **Computer (Chrome, Edge):** the install icon at the right of the address bar

It then opens like any other app, with no internet.

## Built with

HTML, CSS and plain JavaScript, with no libraries or frameworks. The local server and tests use Node.js built-ins.

## Run it yourself

No build step and nothing to install. Use Node 20+ for the local server and development commands.

```bash
git clone https://github.com/chodingcoder/where-did-i-put-it.git
cd where-did-i-put-it
npm start          # http://127.0.0.1:8080/
```

The server listens only on `127.0.0.1`. Set the `PORT` environment variable to change the default port of `8080`.

Or just double-click `index.html`; it works straight from the disk. (Installing as an app and offline caching need the `npm start` address or a real website.)

### Development

```bash
npm test           # 46 tests, Node 20+, no dependencies
npm run stats      # how much the app knows
```

The stats command reports:

```text
things      2,672
names       20,006
categories  68
spots       175
room kinds  21
tips        58
```

## Teach it something

Everything the app knows is plain text in [`js/data/`](js/data). One line is one thing:

```js
['망치|장도리|해머', 'hammer|claw hammer', 'tool.hand'],
```

Korean names, English names, and the kind of thing it is. The first name is the one shown; the rest are other ways people say it, typos included. When a thing does not behave like the rest of its kind, say where it lives:

```js
['교정기|유지장치', 'retainer|aligner', 'health.device', { rooms: { bathroom: 9, master: 8, kitchen: 7 } }],
```

`npm test` checks that every room, spot and category you mention exists and that no name points at two things. See [CONTRIBUTING.md](CONTRIBUTING.md) for the details, including how to add rooms, spots and whole new kinds of things. If the app guessed wrong for you, an issue saying "I typed X, I have rooms Y, it was actually in Z" is a great contribution too.

## How the guess is made

1. **Understand the words.** Exact name → cleaned-up sentence → spelling slip → part of a longer phrase → keyword for the kind of thing → wrong keyboard language. The answer explains spelling slips, partial matches, category guesses and wrong keyboard language.
2. **Score your rooms.** Each kind of thing has a weight from 0 to 10 for each kind of room, and individual things can override it. Two rooms of the same kind share that kind's odds.
3. **Add what you taught it.** A room where you found this thing before jumps ahead, and the spot you found it in is listed first. Other things of the same kind get a small nudge too.
4. **Pick the spots.** The thing's own habits, then its kind's habits in that room, then the room's usual hiding places.

## Project layout

| Path | What it is |
|---|---|
| `index.html`, `css/style.css` | the one page and its look |
| `js/app.js` | the screens: rooms, search, answer |
| `js/engine.js` | understanding what was typed and ranking the rooms |
| `js/store.js` | the only file that touches storage |
| `js/i18n.js` | every sentence, in Korean and English |
| `js/data/places.js` | kinds of rooms, spots, tips |
| `js/data/categories.js` | kinds of things and where each kind tends to be |
| `js/data/items-*.js` | the things themselves |
| `js/data/keywords.js` | clues for placing things nobody listed |
| `sw.js`, `manifest.webmanifest` | offline use and installing |
| `test/` | data checks, engine behaviour, 260+ reviewed answers, the privacy promise |

## License

[MIT](LICENSE)
