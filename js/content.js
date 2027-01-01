/* ============================================================
   EVERYTHING YOU'LL WANT TO EDIT LIVES IN THIS FILE.
   Words, quiz questions, songs, trends, characters, gifts,
   Debi Debi's golden-egg notes and the secret word.

   Images: drop files into /photos with the names below. Anything
   missing falls back to a drawn version, so the game always works.
   ============================================================ */

window.SITE = {
  name: "Rose",
  age: 21,
  from: "Debora",

  /* The secret word. Capitals, spaces and symbols are ignored. */
  codes: ["Rose at 21"],

  /* Switch on before sending: the code box stays locked until
     midnight on her birthday, India time (+05:30). */
  countdown: { enabled: false, unlockAt: "2027-01-03T00:00:00+05:30" },

  /* Leave file empty for the built-in music box, or record the family
     singing and put it at audio/happy-birthday.mp3 */
  song: { file: "", lineTimes: [0, 4, 8, 12.5] },

  /* The first screen after the code. No levels, no spoilers. */
  intro: {
    kicker: "Player 1 · Rose · Age 21",
    title: "Are you ready to take on the challenge?",
    text: "You're a grown-up now, and grown-ups know one thing: nothing comes for free. Somewhere in this garden, your birthday presents are waiting. You'll have to earn every one of them.",
    button: "I'm ready"
  },

  /* ----------------------------------------------------------
     Characters. Full-body caricatures (from Gemini) go at the
     image paths below: transparent PNGs, standing, head to toe.
     You said you'll pick 3 once the pictures are ready: just
     delete the one you don't want.
     motion: what she does when picked. twirl · strut · power · drive · hop
     ---------------------------------------------------------- */
  characters: [
    { id: "warrior",   name: "The Warrior",            image: "photos/characters/warrior.png",   motion: "power",
      tagline: "Fights for the last slice of cake. Wins.",
      perk: "+5 seconds on every timed challenge" },
    { id: "itgirl",    name: "The It Girl",            image: "photos/characters/itgirl.png",    motion: "strut",
      tagline: "Main character energy. Always.",
      perk: "Free answer options in Name that Song and Name that Trend" },
    { id: "princess",  name: "The Princess",           image: "photos/characters/princess.png",  motion: "twirl",
      tagline: "Born royal. Acts accordingly.",
      perk: "A royal sneak peek in the memory match" },
    { id: "passenger", name: "The Passenger Princess", image: "photos/characters/passenger.png", motion: "drive",
      tagline: "Controls the aux. Never the wheel.",
      perk: "Snakes can't bite you in Snakes & Ladders" }
  ],

  /* The dog she wins after her first game. She names it herself. */
  dog: { defaultName: "Mochi" },

  /* ----------------------------------------------------------
     Golden eggs. 12 are hidden: 6 in the garden, 6 inside games.
     Each one she finds opens the next note below, in order.
     ---------------------------------------------------------- */
  eggs: {
    from: "Debi Debi",
    points: 150,
    notes: [
      "You found one! Little tip: every clue in your backpack points to the same place.",
      "Remember following me everywhere when you were tiny? Look at you now, leading the way.",
      "Debi Debi hint: the garden is changing as you play. Keep your eyes open.",
      "I'm so proud of you. That's it, that's the note.",
      "Hint: the clues are all things you'd find in one country. Which one?",
      "Fun fact: you still owe me for that time I covered for you. This egg doesn't count as payment.",
      "You've always been braver than you think. Now go and win something.",
      "Hint from Debi Debi: it's warm, it's by the sea, and you won't need a coat.",
      "If you're reading this, you're officially better at hide and seek than me.",
      "Twenty-one years of you. Best thing that ever happened to this family.",
      "Nearly there. Keep going, you're doing amazing.",
      "You found every single egg. Of course you did. Love you, little one."
    ]
  },

  /* ----------------------------------------------------------
     The adventure. She only finds out about levels as she goes.
     Each level asks one question, and the prize answers it.

     Node types:
       memory   photos to look through      photos: [...]
       video    a home video                src, poster
       letter   a note from you             greeting, paragraphs, signoff
       paint    paint by numbers (wins the dog)
       guess    name the song / trend       items: [{ emoji, hint, answer, accept, options }]
       quiz     questions                   questions: [{ q, options, answer }]
                answer = index of the right option (0 = first), or "any"
       farm     Garden Town: plant, harvest, fill the orders in time
       snakes   snakes & ladders against the dog
       shooter  target range: hit the targets before you run out
       match    memory card match against the clock
       catch    catch the good stuff, dodge the bills
       scramble unscramble words   ·   simon  repeat the pattern
       final    passport control: guess the big present
     clue: which clue she earns · gift: which prize a boss unlocks
     egg: true hides a golden egg somewhere inside that game
     ---------------------------------------------------------- */
  levels: [
    {
      title: "What will you wear?",
      subtitle: "Level 1 · The pink garden",
      question: "Your first prize is something to wear. Beat this part of the garden to find out what.",
      gift: "dress",
      nodes: [
        { type: "memory", title: "Day one",
          text: "The day you arrived and instantly became everyone's favourite person. Mine included.",
          photos: ["photos/age-00-1.jpg", "photos/age-01-1.jpg", "photos/age-02-1.jpg"] },

        { type: "paint", title: "Paint by numbers", egg: true,
          text: "Pick a colour, then paint every patch with its number. Something's waiting in the picture." },

        { type: "guess", title: "Name that song", kind: "song", clue: "lotus", egg: true, time: 100, need: 4,
          text: "Emojis and a clue. Type the song's name. Get 4 right before the clock runs out.",
          items: [
            { emoji: "📞 🌃 💃", hint: "Drake, 2015. That phone only rings late at night.", answer: "Hotline Bling",
              accept: ["hotline bling", "hotline"], options: ["One Dance", "Hotline Bling", "Passionfruit", "Toosie Slide"] },
            { emoji: "🙏 🗺️ 💸", hint: "Drake gave away the entire video budget.", answer: "God's Plan",
              accept: ["gods plan"], options: ["God's Plan", "Started From the Bottom", "Nice for What", "Hold On"] },
            { emoji: "☝️ 💃 🌍", hint: "Drake, 2016. You only need one.", answer: "One Dance",
              accept: ["one dance"], options: ["Controlla", "Work", "One Dance", "Hotline Bling"] },
            { emoji: "☕ ⚡ 👱‍♀️", hint: "Sabrina Carpenter's caffeinated summer of 2024.", answer: "Espresso",
              accept: ["espresso"], options: ["Please Please Please", "Espresso", "Feather", "Nonsense"] },
            { emoji: "🥭 ❤️ 🌴", hint: "Drake. A tropical fruit with a lot of feelings.", answer: "Passionfruit",
              accept: ["passionfruit", "passion fruit"], options: ["Passionfruit", "Mango", "Fake Love", "Too Good"] },
            { emoji: "💐 🫶 🪞", hint: "Miley buys them for herself.", answer: "Flowers",
              accept: ["flowers"], options: ["Wrecking Ball", "Flowers", "Party in the USA", "Used to Be Young"] },
            { emoji: "👟 ⬅️ ➡️", hint: "Drake made a TikTok dance, and the dance is the title.", answer: "Toosie Slide",
              accept: ["toosie slide", "toosie"], options: ["Toosie Slide", "In My Feelings", "Nonstop", "Laugh Now Cry Later"] }
          ] },

        { type: "quiz", title: "Pop quiz: tiny you", clue: "hat", egg: true,
          questions: [
            { q: "What have you asked for on almost every single birthday?",
              options: ["A pony", "A dog", "A castle", "A drum kit"], answer: 1 },
            { q: "Who is your favourite sibling?",
              options: ["Debora", "Debora", "Debora", "All of the above"], answer: "any" },
            { q: "What colour has always been your colour?",
              options: ["Black", "Pink", "Neon green", "Beige"], answer: 1 }
          ] },

        { type: "match", title: "Memory match", boss: true, gift: "dress", time: 60,
          text: "Find all the pairs before the clock runs out.",
          photos: [] /* optional: 6 photos, e.g. "photos/match-1.jpg" … "photos/match-6.jpg" */ }
      ]
    },
    {
      title: "What will you walk in?",
      subtitle: "Level 2 · Deeper into the garden",
      question: "A dress needs the right shoes. Get through this part of the garden to win them.",
      gift: "shoes",
      nodes: [
        { type: "snakes", title: "Snakes & ladders", clue: "phin", egg: true,
          text: "First to square 25 wins. You versus your dog." },

        { type: "farm", title: "Garden Town", clue: "lantern", egg: true, time: 110,
          text: "Plant, grow, harvest and fill 3 orders before the clock runs out." },

        { type: "memory", title: "The in-between years", clue: "pho",
          text: "Braces, phases and at least one questionable haircut. Still iconic.",
          photos: ["photos/age-08-1.jpg", "photos/age-11-1.jpg", "photos/age-13-1.jpg", "photos/age-15-1.jpg"] },

        { type: "video", title: "Press play", clue: "mask",
          text: "Tiny you, causing chaos.",
          src: "videos/age-03.mp4", poster: "videos/age-03.jpg" },

        { type: "shooter", title: "Target range", boss: true, gift: "shoes", time: 35, shots: 7, hits: 4,
          text: "You're on the run. Hit 4 targets before you run out of shots or time." }
      ]
    },
    {
      title: "Where will you wear it?",
      subtitle: "Level 3 · Somewhere warm…",
      question: "You've got the outfit. Now you need somewhere to wear it. Have you worked it out yet?",
      gift: "trip",
      nodes: [
        { type: "guess", title: "Name that trend", kind: "trend", clue: "shell", egg: true, time: 100, need: 4,
          text: "Emojis and a clue. Name the trend. Get 4 right before the clock runs out.",
          items: [
            { emoji: "🧊 🪣 🥶", hint: "2014. Everyone got soaked for a good cause.", answer: "The Ice Bucket Challenge",
              accept: ["ice bucket"], options: ["The Ice Bucket Challenge", "Cold Plunge", "The Bottle Flip", "Polar Bear Swim"] },
            { emoji: "🧍‍♀️ ⏸️ 📸", hint: "Everyone freezes mid-moment while the camera moves around.", answer: "The Mannequin Challenge",
              accept: ["mannequin"], options: ["Planking", "The Mannequin Challenge", "Statue Mode", "Freeze Frame"] },
            { emoji: "🩷 🎀 💣 🎬", hint: "Summer 2023: two films, one outfit change in between.", answer: "Barbenheimer",
              accept: ["barbenheimer", "barbie oppenheimer"], options: ["Barbiecore", "Barbenheimer", "Girl Math", "Pink Summer"] },
            { emoji: "💚 😈 ☀️", hint: "A lime-green album cover became 2024's whole personality.", answer: "Brat summer",
              accept: ["brat"], options: ["Hot girl summer", "Brat summer", "Slime season", "Lemon era"] },
            { emoji: "🤫 💅 🧘‍♀️", hint: "A TikTok phrase about being classy at work.", answer: "Very demure, very mindful",
              accept: ["demure"], options: ["Quiet luxury", "Very demure, very mindful", "Clean girl", "Soft life"] },
            { emoji: "👧 🧀 🫒 🍇", hint: "A plate of random snacks is officially a meal.", answer: "Girl dinner",
              accept: ["girl dinner"], options: ["Girl math", "Snack plate", "Girl dinner", "Butter board"] }
          ] },

        { type: "catch", title: "Adult life", clue: "passport", time: 30, target: 15,
          text: "Catch the good things. Dodge the bills. Score 15 before time runs out." },

        { type: "memory", title: "Look at you now",
          text: "Somewhere along the way you became this incredible person.",
          photos: ["photos/age-18-1.jpg", "photos/age-20-1.jpg", "photos/age-21-1.jpg"] },

        { type: "letter", title: "A note from me", clue: "ticket",
          greeting: "Rose,",
          paragraphs: [
            "I've known you since the very first day you were here, and watching you grow up has been one of the best parts of my life.",
            "You're funny, you're kind, and you're braver than you think. Twenty-one looks really good on you.",
            "Now go and win your last present. You've earned it (almost)."
          ],
          signoff: "Love always," },

        { type: "final", title: "Passport control", boss: true, gift: "trip",
          text: "One question stands between you and your biggest present." }
      ]
    }
  ],

  /* The clues she collects. Each one also makes something new
     appear in the garden, slowly turning it Vietnamese. */
  clues: {
    lotus:    { name: "A lotus flower",  clue: "It blooms clean out of muddy water, and a whole country calls it its national flower." },
    hat:      { name: "A woven hat",     clue: "Palm leaves, a perfect cone, made for long days under a bright sun." },
    phin:     { name: "A coffee filter", clue: "Drip… drip… drip. Strong, slow, sweetened with condensed milk over ice." },
    lantern:  { name: "A silk lantern",  clue: "Picture an old river town where silk lanterns glow every night." },
    pho:      { name: "A steaming bowl", clue: "Broth, rice noodles, a pile of fresh herbs. Slurping is a compliment here." },
    mask:     { name: "A snorkel mask",  clue: "You'll want to see what's under the water. It's very, very blue." },
    shell:    { name: "A seashell",      clue: "An island of white sand, warm sea and pink sunsets." },
    passport: { name: "A passport",      clue: "You'll need this. The visa? Already sorted." },
    ticket:   { name: "A ticket stub",   clue: "Three letters: P · Q · C. Already paid for." }
  },

  /* A guess must mention one of these to count. */
  answers: ["vietnam", "phu quoc", "phuquoc"],

  gifts: {
    dress: { level: "Level 1 prize", title: "Something to wear",
             name: "A Tommy Hilfiger dress",
             text: "Something beautiful. You'll need the right shoes… and somewhere beautiful to wear it.",
             image: "photos/gifts/dress.jpg" },
    shoes: { level: "Level 2 prize", title: "Something to walk in",
             name: "Puma ballerina flats",
             text: "The ones you've had your eye on. Now, where will you walk in them?",
             image: "photos/gifts/shoes.jpg" },
    trip:  { level: "Level 3 prize", title: "Somewhere to wear them",
             name: "A trip to Vietnam",
             text: "Flights, visa, hotel, every plan: all taken care of.",
             image: "photos/gifts/vietnam.jpg" }
  },

  trip: {
    destination: "Vietnam",
    place: "Phu Quoc, Vietnam",
    code: "PQC",
    date: "Coming soon",
    checklist: [
      ["Flights", "Booked"],
      ["Visa", "Handled"],
      ["Hotel", "Hand-picked, reveal soon"],
      ["Every day", "Planned"],
      ["What you pay", "Absolutely nothing"]
    ],
    experiences: [
      { icon: "mask",    title: "Snorkelling",        text: "Coral reefs and clear blue water around the islands." },
      { icon: "shell",   title: "White-sand beaches", text: "Long, lazy days on the softest sand." },
      { icon: "hat",     title: "Island hopping",     text: "Boat days with nothing to do but swim." },
      { icon: "lantern", title: "Pink sunsets",       text: "Evening walks as the sky turns pink." },
      { icon: "pho",     title: "Night markets",      text: "Street food and far too many snacks." },
      { icon: "phin",    title: "Vietnamese coffee",  text: "Slow mornings with iced coffee by the sea." }
    ],
    note: "Happy 21st, Rose. You played the game, you won the prize. I can't wait to hear about every second of it."
  }
};
