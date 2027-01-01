# What to gather for Rose's birthday game

All the words (songs, trends, quizzes, Debi Debi's egg notes, letters, gifts) live in `js/content.js`. Pictures just need to be dropped into the right folder with the right name. Anything missing falls back to a drawn version, so the game always works.

## How it plays
1. **Secret code** → "Are you ready to take on the challenge?" Happy Birthday plays. No levels shown yet.
2. **Choose your player.** Full-body characters, and each does a move when picked.
3. **The butterfly garden**, scrolling sideways. Every game whooshes into its own full-screen zone.
   - **Level 1 · What will you wear?** Memory → paint by numbers (a butterfly; **wins her dog**) → Name that Song → quiz → **boss: memory match → the dress**
   - **Level 2 · What will you walk in?** Snakes & ladders → Garden Town (farming) → memory → video → **boss: Target Range → the shoes**
   - **Level 3 · Where will you wear it?** Name that Trend → Adult Life (catch) → memory → your letter → **boss: Passport Control → Vietnam**
4. **Each clue makes something Vietnamese appear in the garden:** a lotus pond, a gardener in a conical hat, a cà phê stall, silk lanterns, a phở cart, a coral pond, a beach, a yellow house, and a plane trailing "PQC". The last level turns tropical.
5. **12 golden eggs:** 6 hidden in the garden and 6 that pop up inside games. Each one opens a note from Debi Debi and adds 150 points.
6. **Stars and high scores:** one star per level. Points for every win, a time bonus, and eggs. She can replay games to beat her best.
7. **Guessing early:** once she has 3 clues, she can guess from her backpack. If she says Vietnam, she chooses between unlocking it now and carrying on.

## 1. Character caricatures → `photos/characters/`
**Full-body, head to toe, standing, transparent background (PNG).** Tall, about 1000×1900.
- `warrior.png` · `itgirl.png` · `princess.png` · `passenger.png`

When you've picked your 3, delete the fourth from `characters` in `js/content.js`. The layout adjusts by itself.

**Prompt to try in Gemini** (attach a clear photo of her):
> Create a cute, polished 3D caricature of the woman in this photo as "[The Warrior / The It Girl / The Princess / The Passenger Princess]". Full body, head to toe, standing, facing forward, friendly expression, big expressive eyes, keep her face recognisable. Outfit: [warrior: plum outfit, gold belt, holding a small sword / it girl: hot pink mini dress, sunglasses, handbag / princess: soft pink ballgown, gold crown / passenger princess: lilac co-ord, headphones, phone in hand]. Soft pink pastel palette, Pixar-like style, plain transparent background, no text.

## 2. Memory photos → `photos/`
| Node | Files |
|---|---|
| Level 1 · "Day one" | `age-00-1.jpg`, `age-01-1.jpg`, `age-02-1.jpg` |
| Level 2 · "The in-between years" | `age-08-1.jpg`, `age-11-1.jpg`, `age-13-1.jpg`, `age-15-1.jpg` |
| Level 3 · "Look at you now" | `age-18-1.jpg`, `age-20-1.jpg`, `age-21-1.jpg` |

Optional: 6 photos for the memory-match cards (`photos/match-1.jpg` … `match-6.jpg`, added to the match node's `photos`).

## 3. Prize pictures → `photos/gifts/`
`dress.jpg` (Tommy Hilfiger) · `shoes.jpg` (Puma ballerina flats) · `vietnam.jpg` (optional, Phu Quoc)

## 4. Video → `videos/`
`age-03.mp4` (optional cover image: `age-03.jpg`). Under a minute, about 30 MB.

## 5. Words to check in `js/content.js`
- **Songs and trends:** emoji plus a hint, no lyrics. Swap in the ones she'd know best. Each needs `answer`, some `accept` spellings and 4 `options`.
- **Debi Debi's 12 egg notes** (`eggs.notes`). They're shown in the order she finds the eggs.
- **Quizzes, memory captions, the letter, trip details.**

## Handy while editing
- `?skip`: skip the secret code · `?reset`: wipe her progress · `?unlock`: open every level
- Combine them: `index.html?skip&reset&unlock`
- The secret code is `Rose at 21`.
- **Before sending:** set `countdown.enabled: true`. The code box then stays locked until midnight on 3 January, India time.
