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
    { id: "queen",    name: "The Queen",        image: "photos/characters/queen.png",    motion: "twirl",
      tagline: "Lehenga on, crown implied. Bow accordingly.",
      perk: "A royal sneak peek in the memory match" },
    { id: "crafty",   name: "The Crafty Queen", image: "photos/characters/crafty.png",   motion: "power",
      tagline: "Glue gun in one hand, glitter in the other. Somehow finishes on time.",
      perk: "+5 seconds on every timed challenge" },
    { id: "original", name: "The Original",     image: "photos/characters/original.png", motion: "hop",
      tagline: "Carrot in each hand. Iconic since day one.",
      perk: "Free answer options in Name that Song and Name that Trend" }
  ],


  /* ----------------------------------------------------------
     The Vault: funny clips she unlocks as she plays.
     Every finished game and every golden egg unlocks the next 2.
     Files live in videos/clips/<id>.mp4 (+ .jpg cover).
     Change any title or note below. The order is the unlock order.
     ---------------------------------------------------------- */
  vault: {
    title: "The Vault",
    perUnlock: 2,
    clips: [
      { id: "20181209_144158", title: "Palace day", year: "2018", note: "Tourist mode: activated." },
      { id: "20181209_164407", title: "Palace day, the director's cut", year: "2018", note: "Nearly two minutes of pure tour-guide energy." },
      { id: "20190822_104619", title: "Cap on, attitude on", year: "2019", note: "Backwards cap. No notes." },
      { id: "img_8589", title: "Selfie o'clock", year: "2019", note: "The light was good. That's the whole story." },
      { id: "img_8762", title: "Sightseeing, sort of", year: "2019", note: "The landmark is back there somewhere." },
      { id: "img_2530", title: "New Year's Day cameo", year: "2020", note: "Window seat, best seat." },
      { id: "img_3518", title: "Family interview", year: "2020", note: "The hard-hitting questions nobody asked for." },
      { id: "img_6164", title: "Lockdown selfie chaos", year: "2020", note: "Stuck indoors, zero chill." },
      { id: "img_1151", title: "Lockdown faces", year: "2020", note: "Bored? Us? Never." },
      { id: "img_1155", title: "Chapati factory, part 1", year: "2020", note: "Quality control was… flexible." },
      { id: "img_1159", title: "Chapati factory, part 2", year: "2020", note: "The rolling pin has seen things." },
      { id: "img_5618", title: "Debsther Studios: take 1", year: "2020", note: "The set was ready. The stars were not." },
      { id: "img_5714", title: "Debsther Studios: the show", year: "2020", note: "Live, unscripted and very serious." },
      { id: "img_6089", title: "Exhibit A", year: "2020", note: "We will not be explaining this one." },
      { id: "img_4587", title: "Captain Rose", year: "2020", note: "Paddle, splash, complain, repeat." },
      { id: "5eb96c54", title: "The snack thief", year: "2020", note: "Caught red-handed. Still chewing." },
      { id: "rpreplay_final1586956608", title: "Centre stage", year: "2020", note: "Born for the spotlight." },
      { id: "img_1329", title: "Birthday night, 2021", year: "2021", note: "Birthday energy: 100%." },
      { id: "img_1624", title: "The birthday dinner review", year: "2021", note: "Five stars, would eat again." },
      { id: "img_0835", title: "The Crafty Queen at work", year: "2021", note: "Two whole minutes of concentration. A record." },
      { id: "img_0752", title: "Hair appointment at home", year: "2022", note: "The salon is open. Tips appreciated." },
      { id: "img_4777", title: "Study break", year: "2022", note: "Studying was happening. Just not right now." },
      { id: "img_2268", title: "Art class chaos", year: "2022", note: "Picasso could never." },
      { id: "img_3159", title: "The pink hair era", year: "2022", note: "Bold choice. Correct choice." },
      { id: "img_3447", title: "Midnight masterpiece", year: "2022", note: "The artist at work. Do not disturb." },
      { id: "img_3976", title: "Confetti everywhere", year: "2022", note: "Someone has to clean that up. Not us." },
      { id: "img_4688", title: "Upside-down interview", year: "2022", note: "The camera angle is a choice." },
      { id: "img_5037", title: "Living room laughing fit", year: "2022", note: "Nobody can remember what was funny. Still laughing." },
      { id: "img_5059", title: "The dramatic exit", year: "2022", note: "She came, she spoke, she left." },
      { id: "img_6461", title: "The froyo run", year: "2022", note: "Toppings: all of them." },
      { id: "img_6965", title: "Caught snacking", year: "2022", note: "It's not stealing if it's family." },
      { id: "img_7100", title: "Car karaoke", year: "2022", note: "The neighbours heard. Everyone heard." },
      { id: "img_7129", title: "Caught on camera", year: "2022", note: "Act natural. Too late." },
      { id: "img_8883", title: "The school run", year: "2022", note: "Half awake, fully iconic." },
      { id: "img_0143", title: "Under the spotlights", year: "2022", note: "Lighting: professional. Poses: questionable." },
      { id: "img_0293", title: "Beach day", year: "2022", note: "Sand everywhere. Worth it." },
      { id: "1c5cb9aa", title: "Face-off", year: "", note: "Who pulled the better face? Discuss." },
      { id: "clip-75a6", title: "Who's more likely to…", year: "", note: "The filter knows the truth." },
      { id: "septentrio_export", title: "The ad campaign", year: "", note: "Would you buy it? She'd make you." },
      { id: "img_4125", title: "Mirror, mirror", year: "2023", note: "Outfit check: passed." },
      { id: "img_4462", title: "Storytime, part 1", year: "2023", note: "Grab a snack. This takes a while." },
      { id: "img_4463", title: "Storytime, part 2", year: "2023", note: "It gets better. Probably." },
      { id: "img_4565", title: "The pose", year: "2023", note: "Three seconds. That's all it took." },
      { id: "img_4808", title: "The Queen's entrance", year: "2023", note: "Lehenga, bangles, a rose in the hair. Bow." },
      { id: "img_7110", title: "Hug attack", year: "2023", note: "Resistance is futile." },
      { id: "img_7189", title: "Stationery shop spree", year: "2023", note: "Needed? No. Bought? Yes." },
      { id: "img_7392", title: "Back-seat vibes", year: "2023", note: "Aux cord privileges: revoked." },
      { id: "img_7411", title: "Kitchen inspector", year: "2023", note: "Inspecting. Definitely not eating." },
      { id: "img_7448", title: "Snack delivery", year: "2023", note: "Service with a smile (and crumbs)." },
      { id: "img_7555", title: "House tour", year: "2023", note: "MTV Cribs, but make it ours." },
      { id: "img_7935", title: "Pyjama dance party", year: "2023", note: "Choreography: improvised." },
      { id: "img_9886", title: "Road trip warm-up", year: "2024", note: "The calm before the singalong." },
      { id: "img_9884", title: "The great road-trip singalong", year: "2024", note: "Three and a half minutes. Every word. Every note. Kind of." }
    ]
  },

  /* The dog she wins after her first game. She names it herself. */
  dog: { defaultName: "Mochi" },

  /* ----------------------------------------------------------
     Golden eggs. 12 are hidden: 6 in the garden, 6 inside games.
     Each one she finds opens the next note below, in order.
     ---------------------------------------------------------- */
  eggs: {
    from: "Debi Debi",
    title: "Notes from Debi Debi",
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
      title: "Level 1",
      subtitle: "Level 1 · The pink garden",
      cleared: "Wow, look at you growing so fast.",
      question: "Five challenges stand between you and your first prize. Let's see what you've got.",
      gift: "dress",
      nodes: [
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

        { type: "match", title: "Memory match", time: 60,
          text: "Find all the pairs before the clock runs out.",
          photos: ["photos/memories/img_7683.jpg", "photos/memories/img_1435.jpg", "photos/memories/img_0887.jpg", "photos/memories/2.jpg", "photos/memories/img_7231.jpg", "photos/memories/img_4905.jpg"] },

        { type: "whatwas", title: "Guess the memory", clip: "img_5714",
          text: "A clip from the vault. Watch it, then tell me: what was this about?",
          question: "What was this about?",
          /* PLACEHOLDER: Debi Debi will supply the real story + options */
          options: ["A very serious news broadcast", "Our own talk show", "Practising for a school play", "Selling something on TV"], answer: 1,
          story: "The Debsther show! (Replace this with the real story.)" },

        { type: "quiz", title: "Pop quiz: tiny you", clue: "hat", egg: true,
          questions: [
            { q: "What have you asked for on almost every single birthday?",
              options: ["A pony", "A dog", "A castle", "A drum kit"], answer: 1 },
            { q: "Who is your favourite sibling?",
              options: ["Debora", "Debora", "Debora", "All of the above"], answer: "any" },
            { q: "What colour has always been your colour?",
              options: ["Black", "Pink", "Neon green", "Beige"], answer: 1 }
          ] },

        { type: "memory", title: "Day one",
          text: "The day you arrived and instantly became everyone's favourite person. Mine included.",
          photos: ["photos/memories/img_4522.jpg", "photos/memories/img_4221.jpg", "photos/memories/img_7856.jpg", "photos/memories/img_6773.jpg", "photos/memories/img_5984.jpg", "photos/memories/img_5990.jpg", "photos/memories/img_6298.jpg", "photos/memories/img_0022.jpg", "photos/memories/img_0021.jpg", "photos/memories/img_5980.jpg"] },

        { type: "cakes", title: "Cake Palace", boss: true, gift: "dress", time: 90, need: 4,
          text: "The palace bakery is open. Bake 4 cakes exactly like the orders. Pan, sponge, icing, topping." }
      ]
    },
    {
      title: "Level 2",
      subtitle: "Level 2 · Deeper into the garden",
      cleared: "Okay, show-off. Who taught you to play like that?",
      question: "Five more challenges. You know what happens when you finish them.",
      gift: "shoes",
      nodes: [
        { type: "origami", title: "Grandma's paper boat",
          text: "Remember how Grandma taught us? Crease the paper, then fold it, one step at a time, until it's a boat." },

        { type: "solitaire", title: "Solitaire", clue: "mask", need: 12,
          text: "The classic. Get 12 cards up onto the aces. Tap the deck to draw, tap a card to move it." },

        { type: "snakes", title: "Snakes & ladders", clue: "phin", egg: true,
          text: "First to square 25 wins. You versus your dog." },

        { type: "farm", title: "Garden Town", clue: "lantern", egg: true, time: 110,
          text: "Plant, grow, harvest and fill 3 orders before the clock runs out." },

        { type: "sus", title: "Sus on the ship", clue: "pho", time: 120,
          text: "Do your tasks, then call a meeting. One of the crew is the impostor. Find them." },

        { type: "blocks", title: "Block Quest", time: 90, need: 3,
          text: "Dig down through the blocks and find 3 diamonds. Mind the lava. TNT goes boom." },

        { type: "shooter", title: "Firing range", boss: true, gift: "shoes", time: 35, shots: 7, hits: 4,
          text: "Operation Birthday. Drop 4 targets before you run out of ammo or time." }
      ]
    },
    {
      title: "Level 3",
      subtitle: "Level 3 · Somewhere warm…",
      cleared: "Every single one. Of course you did.",
      question: "The last stretch, and the biggest prize. Have you worked it out yet?",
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

        { type: "diner", title: "Rosie's Diner", time: 100, goal: 120,
          text: "Lunch rush! Seat the guests, take their orders, serve the food and collect $120 in tips before closing." },

        { type: "race", title: "Rose Rally", time: 70, length: 7000,
          text: "Four cars, one finish line. Beat Debi Debi, the dog and the boys to win." },

        { type: "catch", title: "Adult life", clue: "passport", time: 30, target: 15,
          text: "Catch the good things. Dodge the bills. Score 15 before time runs out." },

        { type: "memory", title: "Look at you now",
          text: "Somewhere along the way you became this incredible person.",
          photos: ["photos/memories/img_7028.jpg", "photos/memories/img_0335.jpg", "photos/memories/img_3422.jpg", "photos/memories/img_5442.jpg", "photos/memories/img_0928.jpg", "photos/memories/img_1431.jpg", "photos/memories/img_5966.jpg", "photos/memories/img_3239.jpg", "photos/memories/img_6053.jpg", "photos/memories/img_3519.jpg", "photos/memories/img_7231.jpg", "photos/memories/img_0737.jpg", "photos/memories/img_3921.jpg", "photos/memories/img_5794.jpg", "photos/memories/img_7614.jpg"] },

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
    dress: { level: "Level 1 prize", title: "Your birthday dress",
             name: "Your birthday dress", reveal: "It's yours.",
             text: "", image: "photos/gifts/dress.png" },
    shoes: { level: "Level 2 prize", title: "Your birthday shoes",
             name: "Puma Speedcat ballet flats", reveal: "These too.",
             text: "", image: "photos/gifts/shoes.png" },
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
