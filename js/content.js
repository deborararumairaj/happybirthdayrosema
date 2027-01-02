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
    title: "Your birthday = game time",
    text: "After all, that's what adults do at the ripe age of 21, right?",
    text2: "We're going to adventure through a garden in the quest for some gifts for your 21st birthday.",
    button: "Born ready"
  },

  /* ----------------------------------------------------------
     Characters. Full-body caricatures (from Gemini) go at the
     image paths below: transparent PNGs, standing, head to toe.
     You said you'll pick 3 once the pictures are ready: just
     delete the one you don't want.
     motion: what she does when picked. twirl · strut · power · drive · hop
     ---------------------------------------------------------- */
  characters: [
    { id: "queen",    name: "The Dancer Extraordinaire", image: "photos/characters/queen.png",    motion: "flip",
      perk: "A royal sneak peek in the memory match" },
    { id: "crafty",   name: "The Climber",              image: "photos/characters/climber.png",  motion: "climb",
      perk: "+5 seconds on every timed challenge" },
    { id: "shades",   name: "I See Right Through You",  image: "photos/characters/shades.png",   motion: "shades",
      perk: "Snakes can't bite you" },
    { id: "speaker",  name: "Speaker of the House",     image: "photos/characters/speaker.png",  motion: "mic",
      perk: "Hearts count double when you catch them" },
    { id: "original", name: "The OG",                   image: "photos/characters/original.png", motion: "twirl",
      perk: "Answer options show up sooner in Name that Song and Name that Trend" }
  ],

  /* The story she reads when the adventure begins */
  story: {
    title: "Once upon a time…",
    text: "…on the morning she turned twenty-one, a birthday girl woke up to find that her presents had vanished. Not a bow, not a ribbon, not a single box in sight. All that was left was a trail of little notes, leading off into a garden she had never seen before.<br><br>So she did what she has always done. She didn't sit and wait for someone to bring them back. She laced up, took a deep breath, and set off to win back every single one.<br><br>Twenty-one challenges stand between her and her gifts: one for every year of her new age. Keep an eye out for the notes hanging around the garden. And watch the scenery as you go. It changes, little by little, and it might just be whispering clues about your birthday present.",
    button: "Let's get started",
    level1: "Level 1 is where you unlock your first treasure. Are you ready to take on all the challenges that come your way?",
    rules: {
      title: "How to play",
      items: [
        ["keys", "Use the arrow keys on your laptop to walk along the path. Press Enter to go in."],
        ["mouse", "Prefer your mouse or trackpad? That works too. Click on anything."],
        ["note", "Keep an eye out for the notes hanging around the garden."],
        ["bag", "Think you know what your big present is? Click the backpack at the top and type in your guess. (You probably won't get it until the very end. But go on, try.)"]
      ],
      button: "Got it"
    }
  },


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
      { id: "img_0752", year: "2022" },
      { id: "20181209_144158", year: "2018" },
      { id: "20181209_164407", year: "2018" },
      { id: "20190822_104619", year: "2019" },
      { id: "img_8589", year: "2019", endCaption: "But actually, we never did." },
      { id: "img_8762", year: "2019" },
      { id: "img_2530", year: "2020" },
      { id: "img_3518", year: "2020" },
      { id: "img_6164", year: "2020" },
      { id: "img_1151", year: "2020" },
      { id: "img_1155", year: "2020" },
      { id: "img_1159", year: "2020" },
      { id: "img_5618", year: "2020" },
      { id: "img_5714", year: "2020" },
      { id: "img_6089", year: "2020" },
      { id: "img_4587", year: "2020" },
      { id: "5eb96c54", year: "2020" },
      { id: "rpreplay_final1586956608", year: "2020" },
      { id: "img_1329", year: "2021" },
      { id: "img_1624", year: "2021" },
      { id: "img_0835", year: "2021" },
      { id: "img_4777", year: "2022" },
      { id: "img_2268", year: "2022" },
      { id: "img_3159", year: "2022" },
      { id: "img_3447", year: "2022" },
      { id: "img_3976", year: "2022" },
      { id: "img_4688", year: "2022" },
      { id: "img_5037", year: "2022" },
      { id: "img_5059", year: "2022" },
      { id: "img_6461", year: "2022" },
      { id: "img_6965", year: "2022" },
      { id: "img_7100", year: "2022" },
      { id: "img_7129", year: "2022" },
      { id: "img_8883", year: "2022" },
      { id: "img_0143", year: "2022" },
      { id: "img_0293", year: "2022" },
      { id: "1c5cb9aa", year: "" },
      { id: "clip-75a6", year: "" },
      { id: "septentrio_export", year: "" },
      { id: "img_4125", year: "2023" },
      { id: "img_4462", year: "2023" },
      { id: "img_4463", year: "2023" },
      { id: "img_4565", year: "2023" },
      { id: "img_4808", year: "2023" },
      { id: "img_7110", year: "2023" },
      { id: "img_7189", year: "2023" },
      { id: "img_7392", year: "2023" },
      { id: "img_7411", year: "2023" },
      { id: "img_7448", year: "2023" },
      { id: "img_7555", year: "2023" },
      { id: "img_7935", year: "2023" },
      { id: "img_9886", year: "2024" },
      { id: "img_9884", year: "2024" }
    ]
  },

  /* The dog she wins after her third game. She names it herself. */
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
      "You found one! Little tip: every clue in your backpack points to the same thing.",
      "Remember following me everywhere when you were tiny? Look at you now, leading the way.",
      "Debi Debi hint: the garden is changing as you play. Keep your eyes open.",
      "I'm so proud of you. That's it, that's the note.",
      "Hint: don't overthink the clues. Actually, do. Overthink them.",
      "Fun fact: you still owe me for that time I covered for you. This egg doesn't count as payment.",
      "You've always been braver than you think. Now go and win something.",
      "Hint from Debi Debi: it's bigger than a dress, and better than shoes.",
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
          text: "Pick a colour, then paint every patch with its number." },

        { type: "guess", title: "Name that song", kind: "song", clue: "lotus", egg: true, time: 100, need: 3,
          text: "Three emojis. Type the song's name.",
          items: [
            { emoji: "🦖 💜 🫶", answer: "I Love You (Barney)",
              accept: ["i love you", "barney", "you love me"], options: ["I Love You (Barney)", "Twinkle Twinkle Little Star", "The Wheels on the Bus", "If You're Happy and You Know It"] },
            { emoji: "❄️ 👸 🚪", answer: "Let It Go",
              accept: ["let it go"], options: ["Do You Want to Build a Snowman?", "Let It Go", "Into the Unknown", "Show Yourself"] },
            { emoji: "✝️ ❤️ 📖", answer: "Jesus Loves Me",
              accept: ["jesus loves me", "jesus loves you", "this i know", "jesus love"], options: ["This Little Light of Mine", "Father Abraham", "Jesus Loves Me", "Deep and Wide"] },
            { emoji: "📞 🌃 💃", answer: "Hotline Bling",
              accept: ["hotline bling", "hotline"], options: ["One Dance", "Hotline Bling", "God's Plan", "Passionfruit"] }
          ] },

        { type: "match", title: "Memory match", time: 60,
          text: "Find all the pairs before the clock runs out.",
          photos: ["photos/memories/img_7683.jpg", "photos/memories/img_1435.jpg", "photos/memories/img_0887.jpg", "photos/memories/2.jpg", "photos/memories/img_7231.jpg", "photos/memories/img_4905.jpg"] },

        { type: "whatwas", title: "Guess the memory", clip: "img_5714",
          accept: ["mask", "masks", "100 subscribers", "subscriber"],
          options: ["Our sister tag video", "Making 100 masks for our 100 subscribers", "Our first vlog", "A very serious news broadcast"], answer: 1,
          story: "Making 100 masks for our 100 subscribers." },

        { type: "quiz", title: "Pop quiz", clue: "red", egg: true,
          questions: [
            { q: "Who is your favourite family member?",
              options: ["Mummy", "Patty", "Debora"], answer: 2 },
            { q: "Who is your favourite sibling?",
              options: ["Debora", "Debi Debi", "Your big sister", "All of the above"], answer: "any" },
            { q: "Who do you look up to most in the whole entire world?",
              options: ["Beyoncé", "Taylor Swift", "Debora. Debora. Of course, Debora."], answer: 2 }
          ] },

        { type: "memory", title: "Day one", favourite: "photos/memories/img_0022.jpg",
          favAsk: "Which one is my favourite? Tap the one you think it is.",
          favTrick: "Trick question. They're all my favourites.",
          favReveal: "But if I really had to pick one… it's this one.",
          photos: [
            { src: "photos/memories/img_4221.jpg", caption: "Holding your hand is one of my favourite things to do. But now I'm pretty sure you hold my hand more than I hold yours." },
            { src: "photos/memories/img_7856.jpg", caption: "If one of us is smiling, the other one has to make sure everyone knows we are not here to play. Thank you for being that person." },
            { src: "photos/memories/img_6773.jpg", caption: "Matching tops. Proof we came as a set." },
            { src: "photos/memories/img_5984.jpg", caption: "Twinning before it was a trend." },
            { src: "photos/memories/img_5990.jpg", caption: "It's not too late to start modelling as a career." },
            { src: "photos/memories/img_6298.jpg", caption: "The one time you let me join the pink sister club. Proudly showing off our shells." },
            { src: "photos/memories/img_0022.jpg", caption: "Too cool for school. Too cool for sunscreen." },
            { src: "photos/memories/img_0021.jpg", caption: "You're the only person I'd share my chocolate spread with." },
            { src: "photos/memories/img_5980.jpg", caption: "Fan club: two members, zero chill." }
          ] },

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

        { type: "mines", title: "Bomb Squad", clue: "phin", size: 8, bombs: 10 },

        { type: "snakes", title: "Snakes & ladders", clue: "pho", egg: true,
          text: "First to square 25 wins. You versus your dog." },

        { type: "farm", title: "Garden Town", clue: "blue", egg: true, time: 110,
          text: "Plant, grow, harvest and fill 3 orders before the clock runs out." },

        { type: "sus", title: "Sus on the ship", clue: "shell", time: 120,
          text: "Do your tasks, then call a meeting. One of the crew is the impostor. Find them." },

        { type: "blocks", title: "Block Quest", time: 90, need: 3,
          text: "Dig down through the blocks and find 3 diamonds. Mind the lava. TNT goes boom." },

        { type: "shooter", title: "Firing range", boss: true, gift: "shoes", time: 35, shots: 7, hits: 4,
          text: "Operation Birthday. Drop 4 targets before you run out of ammo or time." }
      ]
    },
    {
      title: "Level 3",
      subtitle: "Level 3 · The last stretch",
      cleared: "Every single one. Of course you did.",
      question: "The last stretch, and the biggest prize. Have you worked it out yet?",
      gift: "trip",
      nodes: [
        { type: "guess", title: "Name that trend", kind: "trend", clue: "sun", egg: true, time: 100, need: 4,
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

        { type: "catch", title: "Adult life", clue: "star", time: 30, target: 15,
          text: "Catch the good things. Dodge the bills. Score 15 before time runs out." },

        { type: "memory", title: "Look at you now",
          photos: [
            { src: "photos/memories/img_7028.jpg", caption: "Dressed up and ready to steal the show. Again." },
            { src: "photos/memories/img_0335.jpg", caption: "You're the one I want on my team. Every time." },
            { src: "photos/memories/img_3422.jpg", caption: "No one makes me laugh like you do. No one." },
            { src: "photos/memories/img_5442.jpg", caption: "Sea-sters." },
            { src: "photos/memories/img_0928.jpg", caption: "I'd share my hoodie with you. I still want it back." },
            { src: "photos/memories/img_1431.jpg", caption: "Sweet tooth? We have thirty-two." },
            { src: "photos/memories/img_5966.jpg", caption: "Curls with a mind of their own." },
            { src: "photos/memories/img_3239.jpg", caption: "The laugh that gets everyone else going." },
            { src: "photos/memories/img_6053.jpg", caption: "Posing like the paparazzi are outside. They're not." },
            { src: "photos/memories/img_3519.jpg", caption: "Main character energy. The mirror agreed." },
            { src: "photos/memories/img_7231.jpg", caption: "Specs appeal." },
            { src: "photos/memories/img_0737.jpg", caption: "Choreography: improvised. Confidence: 100%." },
            { src: "photos/memories/img_3921.jpg", caption: "Grandma's favourite. Don't tell the others." },
            { src: "photos/memories/img_5794.jpg", caption: "Lighting up the room, as usual." },
            { src: "photos/memories/img_7614.jpg", caption: "Treat yourself. Then treat me." }
          ] },

        { type: "letter", title: "A note from me", clue: "plane",
          greeting: "Rose,",
          paragraphs: [
            "I've known you since the very first day you were here, and watching you grow up has been one of the best parts of my life.",
            "You're funny, you're kind, and you're braver than you think. Twenty-one looks really good on you.",
            "Now go and win your last present. You've earned it (almost)."
          ],
          signoff: "Love always," },

        { type: "final", title: "The big one", boss: true, gift: "trip",
          text: "One question stands between you and your biggest present." }
      ]
    }
  ],

  /* The clues she collects. Each one also makes something new
     appear in the garden, slowly turning it Vietnamese. */
  clues: {
    lotus: { name: "A lotus flower", clue: "It grows up out of the mud and still comes out beautiful." },
    red:   { name: "The colour red", clue: "Bold, bright and lucky. Hold on to it." },
    phin:  { name: "Drip, drip, drip", clue: "Slow, strong and very sweet." },
    pho:   { name: "Something steaming", clue: "Slurping is allowed. Encouraged, even." },
    blue:  { name: "Something blue", clue: "Very, very blue." },
    shell: { name: "A seashell", clue: "Hold it up to your ear." },
    sun:   { name: "Sunshine", clue: "Lots and lots of it." },
    star:  { name: "A yellow star", clue: "Put it next to the red." },
    plane: { name: "A plane", clue: "Yes, a plane. Where do you think it's going?" }
  },

  /* A guess must mention one of these to count. */
  answers: ["vietnam", "phu quoc", "phuquoc"],

  gifts: {
    dress: { level: "Level 1 prize", title: "Your birthday dress",
             name: "Your birthday dress", reveal: "You've unlocked a dress",
             text: "", image: "photos/gifts/dress.png" },
    shoes: { level: "Level 2 prize", title: "Your birthday shoes",
             name: "Puma Speedcat ballet flats", reveal: "You've unlocked new shoes",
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
