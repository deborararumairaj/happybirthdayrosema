# What to gather for Rose's site

All the text lives in `js/content.js`. Photos and videos just need to be dropped into the right folder with the right name. Anything that's missing shows a soft pink placeholder with the file name it's waiting for, so you can see at a glance what's left.

Use `.jpg` for photos (convert any HEIC from your iPhone first). Portrait photos look best, around 1200px on the long side.

## 1. Photos of Rose, age 0 to 21 → `photos/`

| Age | Layout | Files |
|---|---|---|
| 0 | single | `age-00-1.jpg` |
| 1 | pair | `age-01-1.jpg`, `age-01-2.jpg` |
| 2 | single | `age-02-1.jpg` |
| 3 | single + video | `age-03-1.jpg` |
| 4 | pair | `age-04-1.jpg`, `age-04-2.jpg` |
| 5 | single | `age-05-1.jpg` |
| 6 | single | `age-06-1.jpg` |
| 7 | collage | `age-07-1.jpg` … `age-07-4.jpg` |
| 8 | pair | `age-08-1.jpg`, `age-08-2.jpg` |
| 9 | single | `age-09-1.jpg` |
| 10 | single (**the hidden key sits on this photo**) | `age-10-1.jpg` |
| 11 | pair | `age-11-1.jpg`, `age-11-2.jpg` |
| 12 | single | `age-12-1.jpg` |
| 13 | collage | `age-13-1.jpg` … `age-13-3.jpg` |
| 14 | single + video | `age-14-1.jpg` |
| 15 | pair | `age-15-1.jpg`, `age-15-2.jpg` |
| 16 | single + letter | `age-16-1.jpg` |
| 17 | single | `age-17-1.jpg` |
| 18 | collage | `age-18-1.jpg` … `age-18-4.jpg` |
| 19 | pair | `age-19-1.jpg`, `age-19-2.jpg` |
| 20 | single | `age-20-1.jpg` |
| 21 | single | `age-21-1.jpg` |

**Missing a year?** Change that age's `layout` and `photos` number in `content.js`, or point it at any photo you do have, e.g. `photos: ["photos/beach-day.jpg"]`. You can use fun photos of the two of you to fill gaps.

Also:
- `photos/hero.jpg`: a lovely recent photo of her. It sits in the arch at the top.

## 2. Gift photos → `photos/gifts/`
- `shoes.jpg`: the Puma ballerina flats (a product photo or your own photo of them)
- `dress.jpg`: the Tommy Hilfiger dress

## 3. Home videos → `videos/`
- `age-03.mp4` (and optionally `age-03.jpg` as its still cover)
- `age-14.mp4` (and optionally `age-14.jpg`)

Keep them short (under a minute) and under about 30 MB each. Want more videos? Add a `{ type: "video", ... }` moment to any age in `content.js`.

## 4. Audio (optional, but it would be really special)
- `audio/happy-birthday.mp3`: the family singing Happy Birthday. Set `song.file` to it in `content.js`. Without a recording, a built-in music box plays the tune.

## 5. Words to write in `js/content.js`
- **`title` and `text` for each age.** Right now these are general placeholders. Swap in real memories, inside jokes and nicknames.
- **`firstLetter`**: the "Open me first" card at the top.
- **The age-16 letter** (inside the age 16 entry).
- **`closingLetter`**: your final note.
- **`trip`**: dates once you know them, the hotel once it's booked, and the activities you've planned.

## Handy while editing
- `index.html?skip` skips the secret word.
- `index.html?reset` clears her saved progress (found items, key, opened gifts, the guess).
- Add both to open fresh with no gate: `index.html?skip&reset`
- The secret word is `Rose at 21` (capitals and spaces don't matter). Change it in `codes`.
- **Before you send it:** set `countdown.enabled` to `true`. The code box then stays locked until midnight on 3 January, India time.

## How the game works (so you can tweak it)
- There are 9 collectibles (lotus, hat, coffee filter, lantern, phở, snorkel mask, shell, passport, ticket stub), spread through the years. For the first two, the site says nothing about what they mean. At the third, it tells her they're clues to her big present and offers guessing.
- She can guess any time from the collection tray, at the "any guesses?" pauses at ages 9 and 15, or at the locked final gift. Only an answer with "Vietnam" or "Phu Quoc" in it works. Near misses get teasing replies (Thailand, Hanoi, "a trip", "a phone" …), and after several wrong guesses she gets a big hint.
- The golden key is tucked on the corner of her age-10 photo. The chest says so if she gets there without it.
- Her progress is saved in her browser, so a refresh doesn't lose anything.
