/* ============================================================
   EVERYTHING YOU'LL WANT TO EDIT LIVES IN THIS FILE.
   Text, captions, clues, gifts, the secret word and the countdown.

   Photos don't need to be listed: drop them into /photos using the
   names in CONTENT.md (e.g. photos/age-07-2.jpg) and they appear.
   Anything missing shows a soft placeholder with the file name it wants.
   ============================================================ */

window.SITE = {
  name: "Rose",
  age: 21,
  from: "Debora",

  /* The secret word that opens the site. Capitals, spaces and symbols are
     ignored, so "Rose at 21", "roseat21" and "ROSE @ 21" all work.
     Add more to the list if you like. */
  codes: ["Rose at 21"],

  /* The countdown. While it's switched off, the code box is always open.
     Switch it on and the code box stays locked until midnight in India
     (IST, +05:30) on her birthday. */
  countdown: {
    enabled: false,
    unlockAt: "2027-01-03T00:00:00+05:30"
  },

  /* Happy Birthday. Leave file empty to use the built-in music box.
     Even better: record the family singing it and put it at
     audio/happy-birthday.mp3, then set file to that path.
     lineTimes (seconds) syncs the on-screen lyrics to your recording. */
  song: {
    file: "",
    lineTimes: [0, 4, 8, 12.5]
  },

  /* The "Open me first" card at the very top */
  firstLetter: {
    label: "Open me first",
    greeting: "My dearest Rose,",
    paragraphs: [
      "Happy twenty-first birthday! I've been planning this for a long time, so get comfortable and take it slowly.",
      "I've known you since the very first day you were here, and I wanted to walk back through all of it with you: every year, every phase, every slightly questionable haircut.",
      "Scroll gently. Keep your eyes open. You never know what might turn up along the way."
    ],
    signoff: "With all my love,"
  },

  journeyIntro: {
    eyebrow: "Twenty-one years of you",
    title: "I've known you since day one",
    text: "So let's start right at the beginning."
  },

  /* ----------------------------------------------------------
     The journey, one entry per age.
     layout:  "single" (one photo), "pair" (two) or "collage" (3–4)
     photos:  how many photos you have for that age (photos/age-NN-1.jpg …)
              or a list of exact paths, e.g. ["photos/beach.jpg"]
     moments: the interactive bits that live in that year.
       { type: "collectible", item: "lotus" }   a clue she can pick up
       { type: "key" }                          the hidden chest key (on the first photo)
       { type: "video", src, poster, label, date }
       { type: "envelope", label, greeting, paragraphs, signoff }
       { type: "guess" }                        a "any guesses yet?" pause
     ---------------------------------------------------------- */
  ages: [
    { age: 0,  title: "Hello, world",          layout: "single",  photos: 1,
      text: "The day you arrived. Tiny, loud, and instantly the centre of everyone's world, mine included." },

    { age: 1,  title: "First steps",           layout: "pair",    photos: 2,
      text: "Wobbly, determined, and always heading straight for whatever you weren't allowed to touch." },

    { age: 2,  title: "The little explorer",   layout: "single",  photos: 1,
      text: "Everything was a discovery. Everything was also, briefly, a snack.",
      moments: [{ type: "collectible", item: "lotus" }] },

    { age: 3,  title: "Three and fearless",    layout: "single",  photos: 1,
      text: "No fear, lots of opinions, and a laugh you could hear from the next room.",
      moments: [{ type: "video", src: "videos/age-03.mp4", poster: "videos/age-03.jpg",
                  label: "Press play", date: "03 · 01 · 2009" }] },

    { age: 4,  title: "The year of 'why?'",    layout: "pair",    photos: 2,
      text: "Why is the sky blue? Why do I have to sleep? Why can't I have another biscuit? Why, why, why." },

    { age: 5,  title: "Big school",            layout: "single",  photos: 1,
      text: "New shoes, a bag nearly as big as you, and the bravest little face at the gate.",
      moments: [{ type: "collectible", item: "hat" }] },

    { age: 6,  title: "Gap-toothed and glorious", layout: "single", photos: 1,
      text: "Missing teeth, scraped knees and absolutely no regrets." },

    { age: 7,  title: "Seven",                 layout: "collage", photos: 4,
      text: "A whole year of adventures, one photo at a time." },

    { age: 8,  title: "Eight",                 layout: "pair",    photos: 2,
      text: "Old enough to have hobbies, young enough to change them every week.",
      moments: [{ type: "collectible", item: "phin" }] },

    { age: 9,  title: "Nine",                  layout: "single",  photos: 1,
      text: "The last year of single digits, and you made the most of it.",
      moments: [{ type: "guess" }] },

    { age: 10, title: "Double digits",         layout: "single",  photos: 1,
      text: "Ten whole years. You were so proud of that second number.",
      moments: [{ type: "key" }] },

    { age: 11, title: "Eleven",                layout: "pair",    photos: 2,
      text: "Secrets with friends, big plans and even bigger dreams.",
      moments: [{ type: "collectible", item: "lantern" }] },

    { age: 12, title: "Twelve",                layout: "single",  photos: 1,
      text: "Almost a teenager, and making sure everyone knew it." },

    { age: 13, title: "Officially a teenager", layout: "collage", photos: 3,
      text: "Eye-rolls, music on loud, and a door that was suddenly always closed.",
      moments: [{ type: "collectible", item: "pho" }] },

    { age: 14, title: "Fourteen",              layout: "single",  photos: 1,
      text: "Some of my favourite memories of us are from around now.",
      moments: [{ type: "video", src: "videos/age-14.mp4", poster: "videos/age-14.jpg",
                  label: "Us, being us", date: "2020" }] },

    { age: 15, title: "Fifteen",               layout: "pair",    photos: 2,
      text: "Finding your style, your people, and your voice.",
      moments: [{ type: "guess" }] },

    { age: 16, title: "Sweet sixteen",         layout: "single",  photos: 1,
      text: "The year you started becoming exactly who you are.",
      moments: [{ type: "envelope", label: "A note for sixteen-year-old you",
                  greeting: "Dear sixteen-year-old Rose,",
                  paragraphs: [
                    "You're going to worry about a lot of things that won't matter at all.",
                    "And the things that really matter? You're going to get those exactly right. I'm so proud of the person you turned out to be."
                  ],
                  signoff: "From the future, with love," }] },

    { age: 17, title: "Seventeen",             layout: "single",  photos: 1,
      text: "Big exams, big decisions and big feelings. You handled all of it.",
      moments: [{ type: "collectible", item: "mask" }] },

    { age: 18, title: "Eighteen",              layout: "collage", photos: 4,
      text: "All grown up. Apparently." },

    { age: 19, title: "Nineteen",              layout: "pair",    photos: 2,
      text: "New places, new people, and the same old you underneath.",
      moments: [{ type: "collectible", item: "shell" }] },

    { age: 20, title: "Twenty",                layout: "single",  photos: 1,
      text: "The last year of being 'not quite'.",
      moments: [{ type: "collectible", item: "passport" }] },

    { age: 21, title: "Twenty-one",            layout: "single",  photos: 1,
      text: "And here you are. Twenty-one, and still one of my favourite people in the whole world.",
      moments: [{ type: "collectible", item: "ticket" }] }
  ],

  /* ----------------------------------------------------------
     The collectibles. Each one is a clue to the big gift.
     She doesn't know they're clues until she's found three.
     (The pictures for each id are drawn in main.js.)
     ---------------------------------------------------------- */
  items: {
    lotus:    { name: "A lotus flower",
                clue: "It blooms clean out of muddy water, and a whole country calls it its national flower." },
    hat:      { name: "A woven hat",
                clue: "Palm leaves, a perfect cone, made for long days under a bright sun." },
    phin:     { name: "A tiny coffee filter",
                clue: "Drip… drip… drip. Strong, slow, and sweetened with condensed milk over ice." },
    lantern:  { name: "A silk lantern",
                clue: "Picture an old river town where silk lanterns glow every night." },
    pho:      { name: "A steaming bowl",
                clue: "Broth, rice noodles, a pile of fresh herbs. Slurping here is a compliment." },
    mask:     { name: "A snorkel mask",
                clue: "You'll want to see what's under the water. It's very, very blue." },
    shell:    { name: "A seashell",
                clue: "An island of white sand, warm sea and pink sunsets." },
    passport: { name: "A passport",
                clue: "You'll need this. The visa? Already sorted. Don't lift a finger." },
    ticket:   { name: "A ticket stub",
                clue: "Three letters: P · Q · C. Already paid for. All you have to do is say yes." }
  },

  /* What counts as the right answer: the guess has to mention one of these.
     (So "trip to Vietnam", "a holiday in Vietnam" and "Phu Quoc" all work.) */
  answers: ["vietnam", "phu quoc", "phuquoc"],

  /* ---------------------------------------------------------- */
  presentsIntro: {
    eyebrow: "Now, about your presents",
    title: "There are three",
    text: "The first one is locked away. I hope you were paying attention."
  },

  gifts: {
    shoes: {
      eyebrow: "Gift one",
      title: "The ballerina flats",
      text: "The Puma ballerina flats you've had your eye on. They're yours. Go and twirl.",
      image: "photos/gifts/shoes.jpg"
    },
    dress: {
      eyebrow: "Gift two",
      title: "A Tommy Hilfiger dress",
      text: "Something beautiful to wear somewhere beautiful. (That's a hint, by the way.)",
      image: "photos/gifts/dress.jpg"
    }
  },

  /* ----------------------------------------------------------
     The big one
     ---------------------------------------------------------- */
  trip: {
    lead: "Rose, you're going to",
    destination: "Vietnam",
    place: "Phu Quoc, Vietnam",
    code: "PQC",
    date: "Coming soon",
    checklist: [
      ["Flights", "booked"],
      ["Visa", "handled"],
      ["Hotel", "hand-picked (reveal soon)"],
      ["Every day", "planned"],
      ["What you pay", "absolutely nothing"]
    ],
    experiences: [
      { icon: "mask",    title: "Snorkelling",          text: "Coral reefs and clear water around the islands off the south coast." },
      { icon: "shell",   title: "White-sand beaches",    text: "Long, lazy days on the softest sand you've ever stood on." },
      { icon: "hat",     title: "Island hopping",        text: "Boat days between little islands, with nothing to do but swim." },
      { icon: "lantern", title: "Pink sunsets",          text: "Evening walks as the sky turns the exact colour of this website." },
      { icon: "pho",     title: "Night markets",         text: "Fresh seafood, street food and far too many snacks." },
      { icon: "phin",    title: "Vietnamese coffee",     text: "Slow mornings with iced coffee and a sea view." }
    ]
  },

  closingLetter: {
    eyebrow: "One last thing",
    greeting: "Rose,",
    paragraphs: [
      "Thank you for twenty-one years of laughing, arguing, sharing and growing up alongside each other.",
      "I can't wait to see what you do next, and I can't wait to hear every single detail of this trip.",
      "Happy birthday. I love you more than words (or websites) can say."
    ],
    signoff: "Always,"
  }
};
