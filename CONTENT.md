# What to gather for Rose's birthday game

All the words (quiz questions, letters, character names, gift text) live in `js/content.js`. Pictures just need to be dropped into the right folder with the right name. Anything missing falls back to a drawn icon or a soft pink placeholder, so the game always works.

## How the game flows
1. **Secret code** → "Welcome to adulthood. Nothing comes for free." Happy Birthday plays.
2. **Choose your player:** Warrior, It Girl, Princess or Passenger Princess. Each one has a perk that changes one game.
3. **The map:** three levels of nodes she unlocks one at a time.
   - **Level 1 · Little Rose:** memory → paint by numbers (**wins her dog**, which she names) → quiz → video → **boss: memory match, 60s → shoes**
   - **Level 2 · Growing up:** snakes & ladders vs her dog → memory → word scramble, 75s → quiz → **boss: catch the good stuff, dodge the bills → dress**
   - **Level 3 · Officially an adult:** copy-the-pattern → memory → quiz → your letter → **boss: passport control (she must say Vietnam) → the trip**
4. Most nodes give her a **clue** (9 in total) that points to Vietnam. They collect in her backpack.
5. If she fails a timed game, she just tries again.

## 1. Character caricatures → `photos/characters/`
Square images, ideally 600×600 or larger, with the face centred:
- `warrior.png`
- `itgirl.png`
- `princess.png`
- `passenger.png`

Until these exist, each character shows a glossy pink icon (sword, sunglasses, crown, car).

## 2. Memory photos → `photos/`
| Node | Files |
|---|---|
| Level 1 · "Day one" | `age-00-1.jpg`, `age-01-1.jpg`, `age-02-1.jpg` |
| Level 2 · "The in-between years" | `age-08-1.jpg`, `age-11-1.jpg`, `age-13-1.jpg`, `age-15-1.jpg` |
| Level 3 · "Look at you now" | `age-18-1.jpg`, `age-20-1.jpg`, `age-21-1.jpg` |

Want different photos or more of them? Change the `photos: [...]` list on that node. Any file names work.

**Optional:** 6 photos for the memory-match cards (`photos/match-1.jpg` … `match-6.jpg`). Add them to the match node's `photos` list. Without them, the cards use icons.

## 3. Prize pictures → `photos/gifts/`
- `shoes.jpg`: the Puma ballerina flats
- `dress.jpg`: the Tommy Hilfiger dress
- `vietnam.jpg`: optional, a Phu Quoc beach photo

## 4. Videos → `videos/`
- `age-03.mp4` (optional cover image: `age-03.jpg`)

Keep it under a minute and about 30 MB. To add more videos, add another `{ type: "video", ... }` node.

## 5. Audio (optional)
- `audio/happy-birthday.mp3`: the family singing. Set `song.file` to it.

## 6. Words to write in `js/content.js`
- **Quiz questions:** there are three quizzes of three questions each. The ones there now are fun and answerable, but real inside jokes will land better.
- **Memory captions** (`text` on each memory node).
- **The letter** in Level 3.
- **Dog default name** (`dog.defaultName`). She can type her own.
- **Trip details:** dates and hotel, once you know them.

## Handy while editing
- `?skip`: skip the secret code
- `?reset`: wipe her progress and start fresh
- `?unlock`: open every level so you can jump around
- Combine them: `index.html?skip&reset&unlock`
- The secret code is `Rose at 21`. Change it in `codes`.
- **Before sending:** set `countdown.enabled: true`. The code box then stays locked until midnight on 3 January, India time.
