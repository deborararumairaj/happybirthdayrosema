/* ============================================================
   EVERYTHING YOU'LL WANT TO EDIT LIVES IN THIS FILE.
   Words, quiz questions, characters, gifts, the secret word.

   Images: drop files into /photos with the names below. Anything
   missing falls back to a drawn icon or a soft placeholder.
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

  intro: {
    kicker: "Level 21 unlocked",
    title: "Welcome to adulthood, Rose.",
    text: "You're officially a grown-up now, and grown-ups know one thing: nothing comes for free. Your birthday presents are hidden somewhere in this game. If you want them, you'll have to earn them.",
    button: "Choose your player"
  },

  /* ----------------------------------------------------------
     Characters. Add caricature images at the paths below
     (square PNGs with a transparent or plain background work best).
     Each one has a small perk that changes one of the games.
     ---------------------------------------------------------- */
  characters: [
    { id: "warrior",   name: "The Warrior",            image: "photos/characters/warrior.png",
      tagline: "Fights for the last slice of cake. Wins.",
      perk: "+5 seconds on every timed challenge" },
    { id: "itgirl",    name: "The It Girl",            image: "photos/characters/itgirl.png",
      tagline: "Main character energy. Always.",
      perk: "Hearts are worth double in the catch game" },
    { id: "princess",  name: "The Princess",           image: "photos/characters/princess.png",
      tagline: "Born royal. Acts accordingly.",
      perk: "A free sneak peek in the memory game" },
    { id: "passenger", name: "The Passenger Princess", image: "photos/characters/passenger.png",
      tagline: "Controls the aux. Never the wheel.",
      perk: "Snakes can't bite you in Snakes & Ladders" }
  ],

  /* The dog she wins after her first game. She gets to name it;
     this is the name used if she leaves it blank. */
  dog: { defaultName: "Mochi" },

  /* ----------------------------------------------------------
     The adventure. Three levels, played in order.
     Node types:
       memory   photos to look through      photos: [...]
       video    a home video                src, poster
       letter   a note from you             greeting, paragraphs, signoff
       paint    paint by numbers (wins the dog)
       quiz     questions                   questions: [{ q, options, answer }]
                answer is the index of the right option (0 = first), or
                "any" if every option is right
       scramble unscramble words against the clock
       snakes   snakes & ladders against the dog
       simon    repeat the pattern
       match    memory card match against the clock  (photos optional)
       catch    catch the good stuff, dodge the bills
       final    passport control: guess the big present
     clue: which clue she earns (see "clues" below)
     gift: which gift a boss unlocks
     ---------------------------------------------------------- */
  levels: [
    {
      title: "Little Rose",
      subtitle: "Ages 0 to 7",
      gift: "shoes",
      nodes: [
        { type: "memory", title: "Day one",
          text: "The day you arrived and instantly became everyone's favourite person. Mine included.",
          photos: ["photos/age-00-1.jpg", "photos/age-01-1.jpg", "photos/age-02-1.jpg"] },

        { type: "paint", title: "Paint by numbers",
          text: "Pick a colour, then tap every square with its number. Something's waiting underneath." },

        { type: "quiz", title: "Pop quiz: tiny you", clue: "lotus",
          questions: [
            { q: "What have you asked for on almost every single birthday?",
              options: ["A pony", "A dog", "A castle", "A drum kit"], answer: 1 },
            { q: "Who is your favourite sibling?",
              options: ["Debora", "Debora", "Debora", "All of the above"], answer: "any" },
            { q: "What colour has always been your colour?",
              options: ["Black", "Pink", "Neon green", "Beige"], answer: 1 }
          ] },

        { type: "video", title: "Press play", clue: "hat",
          text: "Tiny you, causing chaos.",
          src: "videos/age-03.mp4", poster: "videos/age-03.jpg" },

        { type: "match", title: "Boss: memory match", boss: true, gift: "shoes", time: 60,
          text: "Find all the pairs before the clock runs out.",
          photos: [] /* optional: 6 photos, e.g. "photos/match-1.jpg" … "photos/match-6.jpg" */ }
      ]
    },
    {
      title: "Growing up",
      subtitle: "Ages 8 to 15",
      gift: "dress",
      nodes: [
        { type: "snakes", title: "Snakes & ladders", clue: "phin",
          text: "First to square 25 wins. You versus your dog." },

        { type: "memory", title: "The in-between years", clue: "lantern",
          text: "Braces, phases and at least one questionable haircut. Still iconic.",
          photos: ["photos/age-08-1.jpg", "photos/age-11-1.jpg", "photos/age-13-1.jpg", "photos/age-15-1.jpg"] },

        { type: "scramble", title: "Word scramble", clue: "pho", time: 75,
          text: "Unscramble all four words before time's up.",
          words: ["CAKE", "PUPPY", "SISTER", "ISLAND"] },

        { type: "quiz", title: "Pop quiz: the teenage years", clue: "mask",
          questions: [
            { q: "How long does it take to get ready?",
              options: ["5 minutes", "20 minutes", "As long as it takes", "Whatever Debora says"], answer: 2 },
            { q: "What does a teenager say when asked to tidy their room?",
              options: ["Sure!", "In a minute", "Already done", "I love cleaning"], answer: 1 },
            { q: "How many selfies is too many?",
              options: ["One", "Ten", "A hundred", "There's no such thing"], answer: 3 }
          ] },

        { type: "catch", title: "Boss: adult life", boss: true, gift: "dress", time: 30, target: 15,
          text: "Catch the good things. Dodge the bills. Score 15 before time runs out." }
      ]
    },
    {
      title: "Officially an adult",
      subtitle: "Ages 16 to 21",
      gift: "trip",
      nodes: [
        { type: "simon", title: "Copy me", clue: "shell", length: 5,
          text: "Watch the pattern, then repeat it. Five in a row wins." },

        { type: "memory", title: "Look at you now",
          text: "Somewhere along the way you became this incredible person.",
          photos: ["photos/age-18-1.jpg", "photos/age-20-1.jpg", "photos/age-21-1.jpg"] },

        { type: "quiz", title: "Adulting 101", clue: "passport",
          questions: [
            { q: "What is rent?",
              options: ["A fun surprise", "Money that leaves you every month", "A type of pasta", "Optional"], answer: 1 },
            { q: "Who pays for dinner when you're out with your older sibling?",
              options: ["You", "Split it", "The sibling, obviously", "The dog"], answer: 2 },
            { q: "What's the best thing about being 21?",
              options: ["Taxes", "Early nights", "Everything", "Back pain"], answer: 2 }
          ] },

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

  /* The clues she collects. Each one points at the big present. */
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
    shoes: { level: "Level 1 prize", title: "Something to walk in",
             name: "Puma ballerina flats",
             text: "The ones you've had your eye on. They're yours.",
             image: "photos/gifts/shoes.jpg" },
    dress: { level: "Level 2 prize", title: "Something to wear",
             name: "A Tommy Hilfiger dress",
             text: "Something beautiful. You'll need somewhere beautiful to wear it…",
             image: "photos/gifts/dress.jpg" },
    trip:  { level: "Level 3 prize", title: "Somewhere to wear it",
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
