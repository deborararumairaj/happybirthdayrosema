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
    /* The nine clips that play while the dog pees, in order */
    intermissions: ["1c5cb9aa", "img_6164", "img_0752", "img_8589", "img_1159", "img_2268", "img_7129", "img_3447", "img_4565"],
    clips: [
      { id: "img_0752", year: "2022", overlay: "photos/memories/img_3519.jpg" },
      { id: "20181209_144158", year: "2018" },
      { id: "20190822_104619", year: "2019" },
      { id: "img_8589", year: "2019", endCaption: "But guess who still stayed? To pick you up in the car." },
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
      "Lotus.",
      "icon:red",
      "Drip, drip.",
      "Slurp.",
      "icon:blue",
      "Sunshine.",
      "icon:shell",
      "A yellow star.",
      "Sand between your toes.",
      "icon:sun",
      "Pack light.",
      "Almost there."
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

        { type: "guess", title: "Name that song", kind: "song", clue: "lotus", egg: true, time: 100, need: 2,
          text: "Three emojis. Type the song's name.",
          items: [
            { emoji: "🦖 💜 🫶", answer: "I Love You (Barney)",
              accept: ["i love you", "barney", "you love me"], options: ["I Love You (Barney)", "Twinkle Twinkle Little Star", "The Wheels on the Bus", "If You're Happy and You Know It"] },
            { emoji: "❄️ 👸 🚪", answer: "Let It Go",
              accept: ["let it go"], options: ["Do You Want to Build a Snowman?", "Let It Go", "Into the Unknown", "Show Yourself"] },
            { emoji: "✝️ ❤️ 📖", answer: "Jesus Loves Me",
              accept: ["jesus loves me", "jesus loves you", "this i know", "jesus love"], options: ["This Little Light of Mine", "Father Abraham", "Jesus Loves Me", "Deep and Wide"] },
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
        { type: "guess", title: "Guess the meme", clue: "sun", kind: "meme", egg: true, time: 100, need: 4,
          text: "Name the meme.",
          items: [
            { image: "photos/memes/drake.jpg", answer: "Drake Hotline Bling", accept: ["drake", "hotline"], options: ["Drake Hotline Bling", "Distracted Boyfriend", "Two Buttons", "This Is Fine"] },
            { image: "photos/memes/boyfriend.jpg", answer: "Distracted Boyfriend", accept: ["distracted", "boyfriend"], options: ["Distracted Boyfriend", "Woman Yelling at a Cat", "Drake Hotline Bling", "Surprised Pikachu"] },
            { image: "photos/memes/buttons.jpg", answer: "Two Buttons", accept: ["button", "two buttons", "sweating"], options: ["This Is Fine", "Two Buttons", "Distracted Boyfriend", "Surprised Pikachu"] },
            { image: "photos/memes/cat.jpg", answer: "Woman Yelling at a Cat", accept: ["cat", "yelling"], options: ["Woman Yelling at a Cat", "Grumpy Cat", "Two Buttons", "Drake Hotline Bling"] },
            { image: "photos/memes/fine.jpg", answer: "This Is Fine", accept: ["this is fine", "fine", "dog fire"], options: ["Surprised Pikachu", "Distracted Boyfriend", "This Is Fine", "Two Buttons"] },
            { image: "photos/memes/pikachu.jpg", answer: "Surprised Pikachu", accept: ["pikachu", "surprised"], options: ["Surprised Pikachu", "This Is Fine", "Woman Yelling at a Cat", "Two Buttons"] }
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
            { src: "photos/memories/img_5442.jpg", caption: "I could listen to you yap for ages." },
            { src: "photos/memories/img_0928.jpg", caption: "You're the only monkey I'd let climb me." },
            { src: "photos/memories/img_5966.jpg", caption: "Back in the day when we used to use Samsung." },
            { src: "photos/memories/img_3239.jpg", caption: "I know, I know. I'm the best." },
            { src: "photos/memories/img_6053.jpg", caption: "Vogue was calling our name." },
            { src: "photos/memories/img_7231.jpg", caption: "I got 20/20 for both of us, sweetheart." },
            { src: "photos/memories/img_0737.jpg", caption: "But Deb… but D-E-E-E-E-B." },
            { src: "photos/memories/img_3921.jpg", caption: "Patty always had to put up with your shenanigans." },
            { src: "photos/memories/img_5794.jpg", caption: "Lighting up the room, as usual." },
            { src: "photos/memories/img_7614.jpg", caption: "We were the sweetest. You are the sweetest that ever could be." }
          ] },

        { type: "letter", title: "A note from me", clue: "plane",
          greeting: "Rose,",
          paragraphs: [
            "There's very little I can put into words to express how much you mean to me, and how much you've always meant to me. You are quite literally the reason I get out of bed with a spring in my step, and the person that gets me going on the days when I feel like I have the weight of the world on my shoulders.",
            "You are the best thing that's ever happened to me, and I'm so grateful to God that Mummy thought it wise to bless me with a sister. That is you. I'm so grateful for our friendship and our relationship, and for what God is doing in your life and what He will continue to do. The God that has started a good thing in your life, Rosema, will bring it to pass.",
            "I know this without a shred of doubt: you will go down in the history of histories as a vessel that God uses for His glory. I continue to be inspired by you, by your wisdom, by your tenacity. Watching you navigate India these past years, I can't help but tell you how much in awe I am of you and the person that you are.",
            "I pray, Rosema, that God continues to bless you, my dear little girl."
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
    plane: { name: "Almost there", clue: "Almost there." }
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
      { icon: "bag",     title: "Shopping",           text: "Clothes, bags, and far too many bargains." },
      { icon: "lantern", title: "Pink sunsets",       text: "Evening walks as the sky turns pink." },
      { icon: "pho",     title: "Night markets",      text: "Street food and far too many snacks." },
      { icon: "phin",    title: "Vietnamese coffee",  text: "Slow mornings with iced coffee by the sea." }
    ],
    note: "Happy 21st, Rose. You played the game, you won the prize. I can't wait to hear about every second of it."
  }
};
