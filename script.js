/* ==========================================================================
   2026 — A YEAR OF LOVING YOU
   EASY CUSTOMIZATION GUIDE:
   Everything you may want to edit (names, dates, password, song, photos,
   captions, 12 monthly letters, stats, reasons, scrapbook, and wishlist)
   lives right inside `STORY_CONFIG` below.

   To add your own photos:
     1. Create a folder named `images` next to `index.html`
     2. Drop your photos inside it (e.g., `jan-1.jpg`, `feb-1.jpg`, `cover.jpg`)
     3. Paste the path into any `src: ""` field below (e.g., `src: "images/jan-1.jpg"`)
     Leaving `src: ""` displays our custom romantic illustrated placeholder art!

   To add your own song:
     1. Create a folder named `audio` next to `index.html`
     2. Put your MP3 inside it (e.g., `audio/our-song.mp3`)
     3. Set `audioSrc: "audio/our-song.mp3"` below.
     Leaving `audioSrc: ""` plays a warm built-in romantic piano lullaby!
   ========================================================================== */

const STORY_CONFIG = {
  // === PERSONALIZE NAMES & DATES ===
  herName: "Dhanya D",              // Recipient's name
  myName: "Makizh N",               // Your name
  specialDate: "[Our Special Date]",// e.g., "February 14, 2026" or anniversary date
  year: "2026",

  // === OPTIONAL PASSWORD LOCK SCREEN ===
  // Set `enabled: true` to require the secret code on page load.
  // Even when `false`, you can preview the lock screen via the lock icon at top-left.
  password: {
    enabled: false,
    code: "2026",                   // Replace with your secret word/date (case-insensitive)
    hint: "Hint: The year that belonged to us (default: 2026)"
  },

  // === OUR SOUNDTRACK ===
  soundtrack: {
    title: "Perfect",               // Song title
    artist: "Ed Sheeran · Our 2026 Anthem", // Artist & subtitle
    coverSrc: "images/dec-2.jpg",   // Sharing earbuds photo as album cover!
    youtubeUrl: "https://youtu.be/kPhpHvnnn0Q",
    audioSrc: "",                   // Drop your MP3 as "audio/perfect.mp3" & set path here!
    lyrics: [
      "“Two earbuds, one song, and every ordinary ride feeling effortlessly ours.”",
      "“Not a flawless year — yet right beside you, the moment still feels completely right.”",
      "“If 2026 had a soundtrack, it would be playing right here with you.”",
      "“Save this song for every slow dance waiting for us in 2027 and beyond.”"
    ]
  },

  // === FINAL SECRET LETTER — "A LETTER TO MY SOUL FIGHTING GIRL" ===
  soulFightingLetter: {
    title: "A Letter to My Soul Fighting Girl",
    greeting: "Hiii d thangameee,",
    body: "Entha year eppidi pochu nu nama rendu perukum nalaveyy therium neraiya fights konjam love konjam romance neraiyaa kisses and hugs nu ellame experience panitom ellarum love ahh stages ahh piripanga apadi patha nama irukura fighting stage but enaa porutha varaikum enthu nama rendu perodaa original understanding phase unoda emotions eppidi iruku enoda emotions eppidi Iruku nu ellame nama rendu perume experience panitom epoo namaku therium na eppidi atheyy ni eppidi nuu soo entha namaloda oru lifee lesson na eduthu nama next year raa start panalam because next year la irunthu nama wrk pogaporom oru family build pana start panaporom nama rendumee full involvement kamikanum entha message unaku epomee mind la irukum nu na namburen entha complete website unaku pudikum nu na namburen ethoo unoda kirukan nala mudichaa chinna 2026 wrap",
    sign: "AS ALWAYS LOVE YOU MY DEAR QUEEN😘😘😘😘😘💞👑"
  },

  // === 12 MONTHS TIMELINE & 12 MONTHLY LETTERS (38 photo slots total) ===
  months: [
    {
      id: "jan",
      num: "01",
      name: "January",
      short: "Jan",
      date: "January 2026",
      subtitle: "A Soft New Beginning",
      tint: "rgba(214, 224, 240, 0.42)",
      tintPos: "82% 18%",
      artTheme: { bg1: "#2d1828", bg2: "#703c55", accent: "#f6d8cc", glow: "#b9c8e6", motif: "moon" },
      caption: "Starting a brand-new year felt gentler because it began with you.",
      description: "Cold evenings, warm conversations that stretched past midnight, and that quiet certainty that 2026 was going to be unforgettable simply because you were in it.",
      photos: [
        { src: "images/jan-1.jpg", caption: "Hackathon 2026 win together", date: "January 2026", motif: "sparklers", pos: "26% 32%" },
        { src: "images/jan-2.jpg", caption: "That shy smile in burgundy & gold", date: "January 2026", motif: "hearts", pos: "50% 24%" },
        { src: "images/jan-3.jpg", caption: "A quiet candid I couldn’t skip", date: "January 2026", motif: "moon", pos: "50% 35%" }
      ],
      letterTitle: "The Beginning of Our Reality",
      letterMeaning: "The beginning of understanding each other beyond romance.",
      letterMemory: "[Insert one early-year memory, photo, or small difference you noticed in January]",
      letterClosing: "I didn’t need a flawless start to know you were worth paying attention to.",
      letterParagraphs: [
        "Most people begin a new year with loud promises about how smooth everything is going to be. With us, January felt quieter and far more honest than that. It wasn’t spotless, and honestly, I’m glad it wasn’t. Somewhere between ordinary days and the small frictions we didn’t bother hiding, I started noticing the parts of you that never show up in polite introductions.",
        "I noticed how differently the two of us move through a single moment — what makes you pause, what makes me react too fast, what kind of silence feels comfortable to one of us and heavy to the other. None of it looked dramatic from the outside. Still, it mattered. Those tiny differences were the first real glimpse past the easy version of falling for someone.",
        "If I’m being honest, part of me used to think loving someone meant reading each other’s minds naturally. January quietly retired that idea. You have your own history, your own pace, your own way of protecting yourself when something feels off. And I have mine. We weren’t two matching puzzle pieces clicking together without friction — we were two real people standing in the same year, figuring out how close we actually wanted to stand.",
        "Even when a small disagreement left me thinking for hours afterward, I never felt like walking away from the truth of who you were. If anything, those first uneven edges made you feel more solid to me — less like a dream I had invented in my head and more like a real human being I could actually learn.",
        "So when I look back at the opening page of 2026, I don’t remember it as a movie scene. I remember it as the month the curtain lifted slightly, and instead of pulling back, I stayed curious about the person standing behind it."
      ]
    },
    {
      id: "feb",
      num: "02",
      name: "February",
      short: "Feb",
      date: "February 2026",
      subtitle: "Written in Blush & Roses",
      tint: "rgba(242, 189, 205, 0.5)",
      tintPos: "18% 22%",
      artTheme: { bg1: "#4a1528", bg2: "#a84463", accent: "#fde1d8", glow: "#f2a6b8", motif: "roses" },
      caption: "You turned the shortest month into the sweetest feeling.",
      description: "Little notes, roses, stolen glances, and realizing I don’t just love the big celebrations with you — I love how deeply ordinary days glow around you.",
      photos: [
        { src: "images/feb-1.jpg", caption: "On stage together at Adividya 2026", date: "February 2026", motif: "sparklers", pos: "42% 45%" },
        { src: "images/feb-2.jpg", caption: "Bikes, squad & us side by side", date: "February 2026", motif: "road", pos: "34% 34%" }
      ],
      letterTitle: "The Love That Wasn’t Always Soft",
      letterMeaning: "Love beyond the romantic illusion.",
      letterMemory: "[Insert a February moment or photo where things felt real rather than posed]",
      letterClosing: "Even when we weren’t gentle, caring about you never switched off.",
      letterParagraphs: [
        "February loves to sell a very clean version of affection — soft captions, easy smiles, flowers that hide everything awkward. Our February didn’t always look like that. There were moments when care lived right beside confusion, when I knew how deeply I valued you and still had no idea how to talk to you without making things heavier.",
        "That is a strange kind of tension nobody really warns you about. You expect frustration to cancel out love, as if caring should automatically make every word come out gently. It doesn’t. Sometimes two people care a lot and still talk past each other, still get defensive, still sit in the quiet wondering why something so important feels so hard to hold calmly.",
        "This month made me drop the habit of judging us only by how smooth we looked on good days. Anyone can be affectionate when moods match and expectations line up. The harder, truer question shows up when one of us feels let down and the other doesn’t immediately know how to fix it. I realized how much I wanted to stop performing “perfect” and just be truthful with you — even when truth made a conversation uncomfortable.",
        "At the same time, I don’t want to dress up tense moments as cute or romantic. They weren’t cute. Being misunderstood stings, and sharper tones leave marks that take time to cool. Still, sitting inside the honesty of that month taught me something steadier than roses ever could: caring about someone in real life means staying willing to look closely, not just sweetly.",
        "You weren’t always easy to read in February, and I know I wasn’t always easy to deal with either. Yet somewhere underneath the friction, the care stayed intact — quieter, less polished, and far more believable than anything borrowed from a greeting card."
      ]
    },
    {
      id: "mar",
      num: "03",
      name: "March",
      short: "Mar",
      date: "March 2026",
      subtitle: "First Signs of Bloom",
      tint: "rgba(247, 212, 208, 0.48)",
      tintPos: "86% 24%",
      artTheme: { bg1: "#582438", bg2: "#c97b8a", accent: "#fff0e6", glow: "#f7c9c2", motif: "petals" },
      caption: "Everything started blooming again — especially us.",
      description: "Breezy afternoons, unplanned detours, golden-hour walks, and songs played twice in a row because neither of us wanted the moment to end.",
      photos: [
        { src: "images/mar-1.jpg", caption: "A soft little frame of us", date: "March 2026", motif: "hearts", pos: "50% 28%" },
        { src: "images/mar-2.jpg", caption: "Caught peeking behind the drama", date: "March 2026", motif: "camera", pos: "58% 24%" },
        { src: "images/mar-3.jpg", caption: "Unfiltered lab chaos mode", date: "March 2026", motif: "sparklers", pos: "46% 24%" },
        { src: "images/mar-4.jpg", caption: "Zero filter, all laughter", date: "March 2026", motif: "petals", pos: "56% 32%" }
      ],
      letterTitle: "The First Versions of Our Real Characters",
      letterMeaning: "Discovering who we truly are.",
      letterMemory: "[Insert a March memory or photo from a moment that showed our unfiltered sides]",
      letterClosing: "Seeing you unfiltered made everything feel less fragile and more honest.",
      letterParagraphs: [
        "Early on in any relationship, both people naturally offer the edited version — patient answers, carefully measured reactions, good intentions polished until they shine. March was when the editing ran out. Disagreements don’t care about charm; they go straight for habits, pride, ego, and the reflex responses we’ve carried for years.",
        "I saw parts of your character that only appear under pressure, and you saw parts of mine I’m not always proud to admit exist. Stubbornness showed up. Unspoken expectations surfaced sideways. The instinct to protect ourselves sometimes spoke much louder than the instinct to ask what the other person actually meant.",
        "It would have been easy to panic at that — to think, maybe we’re too different, maybe this isn’t how it’s supposed to feel. Instead, something slower happened. Once the frustration cooled, I realized I was finally meeting the actual Dhanya, not just the easy mood version, and you were finally dealing with the actual Makizh — flaws, impatience, overthinking, and all.",
        "Knowing someone’s original character is unsettling because it forces you to trade imagination for reality. You stop asking whether the person is impressive and start asking whether you can genuinely respect and work with who they are on an ordinary Tuesday when both of you are tired.",
        "I didn’t like every reaction either of us had in March, and I wouldn’t pretend I did. Still, there is a strange relief in finally having both people fully on the table — no costumes, no guessing, just the raw material we actually have to build with if we choose to."
      ]
    },
    {
      id: "apr",
      num: "04",
      name: "April",
      short: "Apr",
      date: "April 2026",
      subtitle: "Raindrops & Daydreams",
      tint: "rgba(218, 205, 224, 0.44)",
      tintPos: "20% 80%",
      artTheme: { bg1: "#2d1d34", bg2: "#7d4f6e", accent: "#f6dfd6", glow: "#d7c2e2", motif: "rain" },
      caption: "Even rainy days felt like scenes from my favorite movie.",
      description: "Rain tapping on the window, shared playlists, silly debates over nothing serious, and the kind of comfort that makes silence feel just as warm as laughter.",
      photos: [
        { src: "images/apr-1.jpg", caption: "Side by side on the ride home", date: "April 2026", motif: "hearts", pos: "50% 34%" }
      ],
      letterTitle: "The Things We Couldn’t Understand About Each Other",
      letterMeaning: "Two different minds trying to understand one another.",
      letterMemory: "[Insert an April conversation or memory where seeing each other’s side felt hard]",
      letterClosing: "Understanding you turned out to be a skill, not a lucky accident.",
      letterParagraphs: [
        "Have you ever noticed how two people can stand inside the exact same moment and leave with two completely different stories about what happened? That felt like our April. I would say something believing my intent was obvious, and you would hear something else entirely. You would react from a place that made total sense inside your head, and I would stand there baffled by why it hit so hard.",
        "Feeling misunderstood by someone you actually care about carries its own quiet exhaustion. It makes you repeat yourself louder, or shut down completely, because explaining your heart feels like translating a language neither of you fully speaks yet. I remember how heavy it felt when we kept missing each other by inches — close enough to hurt, too far apart in perspective to feel heard.",
        "What humbled me most this month was realizing I wasn’t automatically the neutral judge in our disagreements. My logic felt airtight only because I lived inside my own assumptions. Seeing a situation from your angle required something I hadn’t practiced enough: slowing down, putting my defense aside, and genuinely wondering how the same sentence landed on your nervous system.",
        "There were still things I walked away from in April without completely cracking. Maybe that’s part of loving another whole human being — you never get full access to every corner of their mind, and patience sometimes has to fill the gap before clarity arrives.",
        "Even when we didn’t understand each other well, I started learning the right question to ask. Not “how do I prove I’m right?” — just “what am I missing about what this felt like to you?”"
      ]
    },
    {
      id: "may",
      num: "05",
      name: "May",
      short: "May",
      date: "May 1, 2026 · Your Birthday",
      subtitle: "The Happiest Day I Couldn’t Fully Explain",
      isBirthday: true,
      tint: "rgba(247, 214, 158, 0.58)",
      tintPos: "50% 18%",
      artTheme: { bg1: "#4c1428", bg2: "#c27a66", accent: "#fff3df", glow: "#f7d49e", motif: "finale" },
      caption: "Of every day in 2026, May 1 holds a happiness I still don’t know how to explain.",
      description: "Even inside a year filled with real disagreements and honest struggles, May 1 stood completely apart — a quiet, overwhelming joy simply because Dhanya exists.",
      photos: [
        { src: "images/may-1.jpg", caption: "May 1 — simply grateful you were born", date: "May 01, 2026", motif: "finale", pos: "50% 34%" },
        { src: "images/may-2.jpg", caption: "A little chaos & a whole lot of us", date: "May 2026", motif: "hearts", pos: "50% 24%" }
      ],
      letterTitle: "The Happiest Day I Couldn’t Fully Explain",
      letterMeaning: "The overwhelming, quiet happiness of simply being glad that you were born.",
      letterMemory: "[Insert your favorite May 1 birthday photo, tiny moment, or quiet detail that stayed with you]",
      letterClosing: "May 1 wasn’t just the day I celebrated your birthday. It was the day I felt a happiness that I still don’t know how to put into words.",
      letterParagraphs: [
        "If I had to choose a single day out of all of 2026 that belongs to a completely different corner of my heart, it wouldn’t even be a close contest — it would be May 1. Not because of big plans, gifts, or anything loud enough for other people to notice, but because of the quiet, almost overwhelming happiness I felt simply because you were born on that day.",
        "I tried more than once to explain it to you, and every time I started, the words came out far smaller than what was actually sitting inside my chest. How do you explain feeling genuinely, helplessly happy about someone’s existence? Not just grateful for what they do for you, or how they fit into your life — just deeply, sincerely glad that this world has Dhanya in it, breathing, laughing, taking up space, being completely herself.",
        "May 1 felt emotionally different from every other date on the calendar. Ordinary days carry schedules, moods, worries, and small distractions. That day felt lighter, like everything else stepped politely out of the way so I could just celebrate you. [Insert the little birthday moments, emotions, or memories from May 1 that stayed with you.] Every tiny detail connected to your birthday mattered more than I probably let on, and even now, remembering how my heart felt that day brings back a warmth I can’t imitate on command.",
        "What makes May 1 stand out even more is the contrast against the rest of our year. We didn’t have a spotless 2026 — we had disagreements, misunderstandings, stubborn days, and stretches where both of us felt stretched thin. Yet none of that weight could touch the purity of what I felt on your birthday. On May 1, the noise quieted completely. There was no keeping score, no tension left to solve — just the plain, unfiltered happiness of celebrating the person I love.",
        "I don’t think you always realize how deeply a single day like that stays with someone. If this letter tells you only one thing, let it be this: your birthday meant far more to me than candles or dates on a phone. It gave my heart one of its brightest memories of the entire year, simply because it was yours."
      ]
    },
    {
      id: "jun",
      num: "06",
      name: "June",
      short: "Jun",
      date: "June 2026",
      subtitle: "Halfway Through Magic",
      tint: "rgba(242, 204, 196, 0.48)",
      tintPos: "18% 20%",
      artTheme: { bg1: "#3c1a2a", bg2: "#9d5061", accent: "#fae2d2", glow: "#f2c3b4", motif: "stars" },
      caption: "Half a year down, and my heart was still choosing you harder.",
      description: "Six months of inside jokes piling up, late-night stargazing wishes, and realizing the best part of every single week was simply talking to you.",
      photos: [
        { src: "images/jun-1.jpg", caption: "Halfway through the year, still my favorite company", date: "June 2026", motif: "hearts", pos: "50% 34%" }
      ],
      letterTitle: "What Our Future Might Actually Look Like",
      letterMeaning: "Looking beyond the dream of marriage into its reality.",
      letterMemory: "[Insert a June conversation, thought, or photo about building a real future]",
      letterClosing: "Marriage stopped feeling like a photo album and started feeling like a real home to build.",
      letterParagraphs: [
        "June was the month I stopped daydreaming about marriage like an aesthetic event and started thinking about what an actual lifetime beside someone demands. It’s easy to picture weddings, matching photos, and festival mornings. It takes a much steadier mind to picture tired evenings, family expectations, financial decisions, disagreements over priorities, and days when neither of us has extra energy to spare.",
        "Because of everything we had already faced this year, imagining a future with you felt far more grounded than fantasy. I caught myself asking real questions: How do we handle conflict when we can’t just hang up a call and sleep it off? How do we protect each other’s dignity when both of us are stressed? How do we divide responsibility without keeping silent scoreboards?",
        "Those questions didn’t scare me away from you — actually, they made me take you more seriously. Anyone can fall in love with a daydream. Choosing a partner for decades means looking directly at the unglamorous parts of shared life and asking honestly whether you can build fair systems, steady trust, and genuine teamwork with the person across from you.",
        "I don’t picture our future as two people who never disagree again. I picture two people who know how to sit at the same table when money is tight, when families disagree, when routines grow heavy — and still treat each other like allies instead of opponents.",
        "June taught me that wanting to marry someone isn’t just about how good the highs feel. It’s about respecting how real the ordinary days will be — and still wanting to face them side by side."
      ]
    },
    {
      id: "jul",
      num: "07",
      name: "July",
      short: "Jul",
      date: "July 2026",
      subtitle: "Slow Sunsets & Salt Air",
      tint: "rgba(245, 214, 190, 0.48)",
      tintPos: "84% 72%",
      artTheme: { bg1: "#2a1d31", bg2: "#8f5162", accent: "#fce5cf", glow: "#f1be9e", motif: "waves" },
      caption: "Every horizon looks prettier when I imagine sharing it with you.",
      description: "Dreaming of ocean waves, sunset horizons, playlists humming softly in the background, and capturing the unhurried joy of just being us.",
      photos: [
        { src: "images/jul-1.jpg", caption: "Wearing it way better than I do", date: "July 2026", motif: "stars", pos: "50% 18%" },
        { src: "images/jul-2.jpg", caption: "Those shy peeking eyes right beside me", date: "July 2026", motif: "hearts", pos: "50% 34%" }
      ],
      letterTitle: "The Parts of Us That Needed Growth",
      letterMeaning: "Becoming better partners, not perfect people.",
      letterMemory: "[Insert a July lesson, personal realization, or photo]",
      letterClosing: "I don’t expect us to arrive finished — only willing to keep growing up.",
      letterParagraphs: [
        "Midway through the year, it became pretty obvious that wishing for less friction without changing our own habits was pointless. If the same patterns kept hurting us, then blaming the moment or the other person wasn’t going to fix anything. July was the quiet mirror month — the one that asked both of us to grow up in the spots where we were still reacting like wounded kids.",
        "Starting with myself, I know I have real work to do. Learning when to pause instead of answering from irritation. Saying what I need directly instead of expecting you to guess and getting upset when you don’t. Accepting feedback without treating every concern like a personal attack. Owning my part quickly instead of hiding behind pride.",
        "And I think growth asks something real from you too — keeping patience without swallowing your voice, setting clear boundaries before resentment builds, communicating clearly instead of going distant when something weighs on you. None of those shifts happen overnight, and expecting flawlessness from either of us would only set us both up to fail.",
        "What actually encourages me is watching willingness replace stubbornness. A relationship becomes fragile when people hide behind “that’s just how I am.” It gets stronger when both people can say, “I see how that landed, and I’m trying to handle it better.”",
        "July reminded me that we don’t have to become completely different people to build something healthy. We just have to stay humble enough to notice where our edges cut — and mature enough to soften them on purpose."
      ]
    },
    {
      id: "aug",
      num: "08",
      name: "August",
      short: "Aug",
      date: "August 2026",
      subtitle: "Late Nights & Sweet Chaos",
      tint: "rgba(235, 196, 198, 0.48)",
      tintPos: "22% 18%",
      artTheme: { bg1: "#3e1629", bg2: "#8e3a56", accent: "#f8dfd4", glow: "#e7b2be", motif: "music" },
      caption: "Late-night laughter and music that still reminds me of you.",
      description: "Midnight check-ins, hilarious tangents, trading songs that reminded us of each other, and feeling wildly lucky that out of billions of lives, ours crossed.",
      photos: [
        { src: "images/aug-1.jpg", caption: "Mid-story, laughing straight at you", date: "August 2026", motif: "hearts", pos: "50% 34%" },
        { src: "images/aug-2.jpg", caption: "Festive flags & our easiest smiles", date: "August 2026", motif: "sparklers", pos: "50% 30%" }
      ],
      letterTitle: "The Person Behind Every Reaction",
      letterMeaning: "Holding empathy and accountability together.",
      letterMemory: "[Insert an August memory where understanding context mattered]",
      letterClosing: "Understanding your heart matters — and so does owning how we treat each other.",
      letterParagraphs: [
        "August made me sit with a truth that took me a long time to learn properly: every reaction has a backstory, yet a backstory never erases responsibility. Whenever either of us snapped, shut down, or turned sharp, there was usually exhaustion, fear, or stress sitting quietly underneath it. Remembering that helps stop me from painting you as the enemy on a hard day.",
        "At the same time, empathy can’t turn into an excuse for crossing lines. Knowing why someone got hurt doesn’t mean the other person has to absorb unfair words quietly. Both things have to remain true at once: I want to understand what pressed on your nerves, and I still expect both of us to take accountability for how we choose to speak and act when we’re upset.",
        "That balance is tricky. Without empathy, conversations turn cold and courtroom-like — everybody keeping proof, nobody feeling safe. Without accountability, patterns quietly repeat until trust wears thin. August taught me to hold both hands open: softness for the human being behind the reaction, firmness for the standard of respect between us.",
        "When I think of you now on tense days, I try harder to see past the tone to the person underneath — the fears you carry, the pressure you don’t always share out loud. And when I fall short myself, I don’t want my stress to become my shield. Saying “I had a rough day” explains the weather; it still takes an honest “I’m sorry I brought that storm onto you” to rebuild warmth.",
        "Knowing the person behind the reaction made me gentler with you — and clearer about what real responsibility looks like."
      ]
    },
    {
      id: "sep",
      num: "09",
      name: "September",
      short: "Sep",
      date: "September 2026",
      subtitle: "Soft Gold & Stillness",
      tint: "rgba(240, 212, 186, 0.5)",
      tintPos: "82% 22%",
      artTheme: { bg1: "#421e25", bg2: "#9d574c", accent: "#fae7d2", glow: "#e8b893", motif: "leaves" },
      caption: "As the seasons shifted gently, my love for you stayed steady.",
      description: "Crisper breezes, warm amber light, honest talks about dreams and future plans, and discovering that peace actually feels like holding your hand.",
      photos: [
        { src: "images/sep-1.jpg", caption: "Sunset waves & your quiet glow", date: "September 2026", motif: "waves", pos: "50% 24%" },
        { src: "images/sep-2.jpg", caption: "Peeking right past the balcony", date: "September 2026", motif: "hearts", pos: "50% 34%" },
        { src: "images/sep-3.jpg", caption: "Green hills & your brightest grin", date: "September 2026", motif: "sun", pos: "50% 32%" },
        { src: "images/sep-4.jpg", caption: "Late-night ride under red lights", date: "September 2026", motif: "moon", pos: "50% 42%" },
        { src: "images/sep-5.jpg", caption: "Double thumbs-up in the waves", date: "September 2026", motif: "waves", pos: "50% 34%" },
        { src: "images/sep-6.jpg", caption: "Golden window-seat calm", date: "September 2026", motif: "sunset", pos: "50% 26%" },
        { src: "images/sep-7.jpg", caption: "Bus-ride dual-cam memories", date: "September 2026", motif: "camera", pos: "50% 22%" },
        { src: "images/sep-8.jpg", caption: "Mid-laugh candid I love keeping", date: "September 2026", motif: "sparklers", pos: "50% 22%" }
      ],
      letterTitle: "Staying Is Not the Only Proof of Love",
      letterMeaning: "Healthy commitment built on respect and mutual effort.",
      letterMemory: "[Insert a September moment or photo that reflects healthy effort between us]",
      letterClosing: "Choosing you should feel steady and safe — never like losing myself.",
      letterParagraphs: [
        "We grow up hearing a lot of dramatic ideas about loyalty — that love means enduring everything, absorbing whatever comes, never stepping back no matter how heavy it gets. September pushed me to question that. Simply refusing to leave isn’t automatically a sign of deep love. Sometimes staying without honesty, repair, or mutual effort only builds quiet exhaustion.",
        "Real commitment has to look healthy from the inside, not just stubborn from the outside. It asks for emotional safety — knowing I can bring up something painful without being ridiculed, brushed off, or punished with silence. It asks for respect that survives anger. It asks for two people who both show up to repair things, instead of one person always chasing peace alone.",
        "I care about you enough not to confuse endurance with devotion. I want you to feel safe enough with me to speak honestly, keep your individuality, and tell me straight when something isn’t working. And I want the exact same freedom beside you. Two people shrinking themselves just to keep a relationship alive aren’t building a partnership — they’re just postponing honesty.",
        "That’s what makes choosing someone in a healthy way so much braver than clinging out of habit or fear. When effort flows in both directions, when apologies come with actual change, when boundaries are respected instead of resented — that’s when staying actually means something real.",
        "September reminded me that love shouldn’t only be measured by how much storm we can survive. It should be measured by how safe, respected, and genuinely cared for both of us feel while walking through it."
      ]
    },
    {
      id: "oct",
      num: "10",
      name: "October",
      short: "Oct",
      date: "October 2026",
      subtitle: "Lantern Glow & Cozy Nights",
      tint: "rgba(232, 190, 174, 0.52)",
      tintPos: "18% 76%",
      artTheme: { bg1: "#3d141d", bg2: "#9a433d", accent: "#fae0cc", glow: "#f0b48a", motif: "lanterns" },
      caption: "Every glowing light reminded me how bright you make my life.",
      description: "Warm sweaters, glowing lanterns, festive evenings, sweet treats, and feeling grateful for every little story we got to write together this fall.",
      photos: [
        { src: "images/oct-1.jpg", caption: "Masked up & still smiling right next to you", date: "October 2026", motif: "hearts", pos: "50% 42%" }
      ],
      letterTitle: "The Future We Must Build, Not Just Dream About",
      letterMeaning: "Building a realistic future through teamwork and daily care.",
      letterMemory: "[Insert an October goal, memory, or photo of us looking ahead]",
      letterClosing: "Hope opens the door — daily respect is what keeps the house standing.",
      letterParagraphs: [
        "By October, I started noticing how different it feels to dream about a future versus actively build the habits required to live inside it. Dreaming costs nothing. Building asks for consistency on days when you’re tired, busy, and uninspired.",
        "If we really do build a marriage together, I know what I want its bones to look like. Honest conversations held before resentment turns sharp. Shared responsibility, so neither of us quietly feels alone while carrying the invisible weight of daily life. Emotional security where bad moods don’t make either person wonder if they’re still wanted. Real teamwork — the kind where you look at a problem side by side instead of keeping score on who caused it.",
        "None of those pillars arrive wrapped in gift paper the day a wedding happens. Whatever patterns we practice right now — how we disagree, how we listen, how we apologize, how we show up — are the exact habits we carry into the future. October made me want to invest in those skills deliberately instead of just crossing my fingers and hoping time fixes everything.",
        "I also know I can’t build that alone, and neither can you. One person carrying all the patience, repair, or communication eventually runs dry. A solid home only stands when both people pick up their share of the tools and care enough about what they’re constructing to stay consistent.",
        "I still love imagining good days ahead with you. I just care even more about making sure we’re building a foundation strong enough to hold real life when it finally arrives."
      ]
    },
    {
      id: "nov",
      num: "11",
      name: "November",
      short: "Nov",
      date: "November 2026",
      subtitle: "All My Gratitude",
      tint: "rgba(226, 192, 196, 0.48)",
      tintPos: "82% 26%",
      artTheme: { bg1: "#321120", bg2: "#7c324a", accent: "#f6dfd4", glow: "#dfa4a8", motif: "botanical" },
      caption: "Of everything I was grateful for in 2026, you topped every list.",
      description: "Quiet reflection, thankful prayers, celebrating small wins side by side, and counting down the days until we turn all our plans into real-life memories.",
      photos: [
        { src: "images/nov-1.jpg", caption: "Cloudy skies & quiet comfort", date: "November 2026", motif: "botanical", pos: "50% 34%" },
        { src: "images/nov-2.jpg", caption: "Caught mid-story across the table", date: "November 2026", motif: "coffee", pos: "50% 28%" },
        { src: "images/nov-3.jpg", caption: "Above the city, feeling right at home", date: "November 2026", motif: "hearts", pos: "50% 34%" }
      ],
      letterTitle: "What 2026 Taught Me About Us",
      letterMeaning: "Acceptance and clear-eyed understanding of the whole year.",
      letterMemory: "[Insert a favorite candid November memory or photo that captures the real us]",
      letterClosing: "I wouldn’t erase the rough chapters — I just appreciate how clearly they showed us to each other.",
      letterParagraphs: [
        "November feels like sitting down on a quiet evening and looking across the entire table of the year without trying to tidy it up first. Looking at 2026 honestly, there is a little bit of everything spread out here: funny moments that came out of nowhere, genuinely warm days, frustrating loops that tested our patience, stubborn silences, and conversations I know I’ll carry for a long time.",
        "What surprises me most is how little desire I have to airbrush any of it. Earlier in life, I might have thought a good relationship had to look effortless from start to finish. This year taught me better. It showed me two ordinary, imperfect people figuring out how to navigate closeness, friction, expectations, and care — sometimes clumsily, sometimes surprisingly well.",
        "I learned that acceptance doesn’t mean lowering standards or pretending everything hurt less than it did. Acceptance simply means seeing the full picture clearly instead of only keeping the flattering snapshots. You have strengths I deeply admire and flaws I now know up close. I have qualities worth appreciating and patterns I still need to tighten up.",
        "Somewhere in the middle of the funny, the exhausting, the tender, and the unforgettable, 2026 replaced illusion with familiarity. I no longer have to invent who you might be when things get difficult — I’ve seen hints of it already, and I respect the honesty of knowing what’s actually real.",
        "So November isn’t about claiming we figured everything out. It’s simply about looking back without pretending, feeling grateful for the light we shared, and acknowledging every truth the harder months left behind."
      ]
    },
    {
      id: "dec",
      num: "12",
      name: "December",
      short: "Dec",
      date: "December 2026",
      subtitle: "Our Favorite Finale",
      tint: "rgba(242, 210, 200, 0.56)",
      tintPos: "50% 20%",
      artTheme: { bg1: "#260b16", bg2: "#792442", accent: "#fff2e0", glow: "#f3cb9d", motif: "finale" },
      caption: "Closing 2026 with a full heart — and saving every tomorrow for you.",
      description: "Twinkling lights, year-end reflections, warm wishes whispered for 2027, and a heart overflowing with certainty that my favorite chapter is still every one ahead of us.",
      photos: [
        { src: "images/dec-1.jpg", caption: "My favorite sound closing out 2026", date: "December 2026", motif: "sparklers", pos: "46% 30%" },
        { src: "images/dec-2.jpg", caption: "One song, two earbuds, zero rush", date: "December 2026", motif: "music", pos: "50% 34%" },
        { src: "images/dec-3.jpg", caption: "A quiet ride home remembering the year", date: "December 2026", motif: "finale", pos: "50% 32%" },
        { src: "images/dec-4.jpg", caption: "Ending 2026 right across from you", date: "December 2026", motif: "hearts", pos: "50% 30%" }
      ],
      letterTitle: "My Letter to the Woman I May Spend My Life With",
      letterMeaning: "Choosing reality, growth, and a shared life over a flawless story.",
      letterMemory: "[Insert your favorite photo or quiet memory from the end of 2026]",
      letterClosing: "I don’t want a polished fairy tale with you — I want an honest, lived-in life.",
      letterParagraphs: [
        "Dhanya, if I’m closing this year truthfully, I don’t want to sum up 2026 by counting the days we argued or pretending those weeks didn’t wear us down. I’d rather keep this year for what it actually gave us: our first real look at the weight, honesty, and care a shared lifetime quietly asks for.",
        "You ran into the unedited version of me this year — not just the thoughtful parts, the stubborn and flawed ones too. And I got to meet the real you, past every smooth moment and careful mood. There were stretches where we misunderstood each other, clashed, and had to sit with uncomfortable truths. I wouldn’t call those days pretty, and I wouldn’t ever pretend we handled every one of them perfectly.",
        "Yet looking back across all twelve months, one conviction sits steady inside me: a lasting life isn’t put together by two flawless people who never rub each other the wrong way. It’s assembled slowly by two honest people who keep taking ownership of their own shortcomings, protecting each other’s dignity, listening when it’s hard, and choosing to mature alongside each other instead of staying stuck.",
        "I don’t promise you a future with zero arguments, zero tired evenings, or zero differences in opinion. What I genuinely hope for — and what I want to keep showing up to build — is a future where we communicate more cleanly than we used to, repair things faster, guard each other’s peace, cheer loudly for each other’s growth, and stay kind even on the hard days.",
        "Maybe that sounds less cinematic than the usual promises people write in December. To me, it feels infinitely better. I don’t want an impressive love story staged for anyone else to admire. I want a real, steady, honest life with you — one we actually earn, protect, and grow into together."
      ]
    }
  ],

  // === SECTION 4: LOVE STATISTICS (Spotify Wrapped Style) ===
  stats: {
    counters: [
      { value: 365, suffix: "", label: "Days Loving You" },
      { value: 12, suffix: "", label: "Unforgettable Months" },
      { value: 1000, suffix: "+", label: "Times I Thought of You" },
      { special: "∞", countTo: 999, label: "Smiles Caused by You" }
    ],
    cards: [
      {
        tag: "Top #1 · Unbeatable",
        value: "You",
        title: "Favorite Person of 2026",
        note: "Held the #1 spot from January 1st through December 31st without a single close second.",
        style: "stat-card-accent"
      },
      {
        tag: "Most Missed",
        value: "Always You",
        title: "Most Missed Person",
        note: "Even five minutes after saying goodbye, a tiny part of me already wishes you were back.",
        style: ""
      },
      {
        tag: "Smiles Metric",
        value: "Countless ∞",
        title: "Number of Smiles Caused by You",
        note: "Too many grins at my phone, soft giggles, and full-heart laughs to ever fit on a chart.",
        style: "stat-card-gold"
      },
      {
        tag: "Core Highlight",
        value: "[Insert your favorite memory here]",
        title: "Best Memory of 2026",
        note: "Replace this text in STORY_CONFIG.stats.cards with the one moment you never want to forget.",
        style: ""
      },
      {
        tag: "On Repeat",
        value: "“I wish you were here.”",
        title: "Most Repeated Thought",
        note: "Whispered during every sunset, every great meal, every good song, and every quiet night.",
        style: "stat-card-accent"
      },
      {
        tag: "Favorite Alert",
        value: "Your Name",
        title: "My Favorite Notification",
        note: "Nothing flips my mood faster than seeing your message light up my screen.",
        style: "",
        isNotification: true
      }
    ],
    bars: [
      { label: "Thinking about you", value: 99, display: "99%" },
      { label: "Smiling at our old messages", value: 94, display: "94%" },
      { label: "Daydreaming about our future", value: 97, display: "97%" },
      { label: "Choosing you all over again", value: 100, display: "100%" }
    ]
  },

  // === SECTION 5: 16 REASONS I LOVE YOU ===
  reasons: [
    { icon: "♥", text: "The way your voice instantly makes even my hardest days feel calm." },
    { icon: "✦", text: "How you remember the tiniest details I casually mentioned weeks ago." },
    { icon: "☕", text: "Your gentle patience whenever I overthink everything at once." },
    { icon: "♪", text: "The sound of your real, unfiltered laugh — still my favorite melody." },
    { icon: "☾", text: "Late-night check-ins that make me feel completely safe and cherished." },
    { icon: "❀", text: "How softly and respectfully you treat the people around you." },
    { icon: "✧", text: "Your silly side that always rescues me from taking life too seriously." },
    { icon: "♡", text: "The way you believe in my dreams even louder than I do sometimes." },
    { icon: "☼", text: "How effortless and warm silence feels whenever it’s just us two." },
    { icon: "✉", text: "Every sweet random message that turns my whole day around in a second." },
    { icon: "❖", text: "Your honesty — knowing I can always trust what lives inside your heart." },
    { icon: "✿", text: "The little habits that are uniquely, unmistakably, adorably you." },
    { icon: "★", text: "How you celebrate my smallest wins like they’re the biggest victories." },
    { icon: "❥", text: "The way loving you makes me want to be kinder and softer every day." },
    { icon: "∞", text: "Knowing that building a future with you feels like coming home." },
    { icon: "♥", text: "Simply being you — never needing to pretend, always more than enough." }
  ],

  // === SECTION 7: UNFILTERED US (Private Scrapbook) ===
  unfiltered: [
    {
      type: "photo",
      category: "funny",
      tag: "Funny Moment",
      src: "images/mar-3.jpg",
      caption: "Full dupatta-wings drama in the lab",
      date: "March 2026",
      motif: "sparklers",
      pos: "46% 24%",
      rot: "-2.4deg"
    },
    {
      type: "chat",
      category: "screenshot",
      tag: "Silly Screenshot",
      headerTitle: "Dhanya D",
      headerSub: "Online · typing way too fast",
      messages: [
        { from: "her", text: "okay serious question before I sleep..." },
        { from: "me", text: "uh oh, should I be worried? 😂" },
        { from: "her", text: "how did I get this lucky finding you?" },
        { from: "me", text: "brb crying into my pillow forever 🥹" }
      ],
      rot: "1.8deg"
    },
    {
      type: "photo",
      category: "selfie",
      tag: "Cute Selfie",
      src: "images/may-2.jpg",
      caption: "Devil horns & the softest hug",
      date: "May 2026",
      motif: "hearts",
      pos: "50% 24%",
      rot: "-1.6deg"
    },
    {
      type: "sticky",
      category: "joke",
      tag: "Inside Joke #01",
      quote: "“Just five more minutes” — the biggest lie we both told every single night in 2026.",
      sub: "Spoiler: it was always at least two more hours.",
      style: "",
      rot: "2.2deg"
    },
    {
      type: "photo",
      category: "random",
      tag: "Random Memory",
      src: "images/mar-2.jpg",
      caption: "Hiding her face while I photobomb behind",
      date: "March 2026",
      motif: "camera",
      pos: "58% 24%",
      rot: "-2deg"
    },
    {
      type: "sticky",
      category: "joke",
      tag: "Inside Joke #02",
      quote: "Wearing my blazer better than me, dramatic dupatta poses in lab, and still acting totally innocent.",
      sub: "Only we know how fast a serious day turns chaotic.",
      style: "scrap-sticky-gold",
      rot: "-1.8deg"
    },
    {
      type: "photo",
      category: "funny",
      tag: "Funny Moment",
      src: "images/dec-1.jpg",
      caption: "Zero composure, 100% pure laughter",
      date: "December 2026",
      motif: "sparklers",
      pos: "46% 30%",
      rot: "2deg"
    },
    {
      type: "photo",
      category: "selfie",
      tag: "Cute Selfie",
      src: "images/jul-2.jpg",
      caption: "Those shy peeking eyes beside the blazer",
      date: "July 2026",
      motif: "hearts",
      pos: "50% 34%",
      rot: "-1.4deg"
    },
    {
      type: "photo",
      category: "random",
      tag: "Random Memory",
      src: "images/sep-5.jpg",
      caption: "Double thumbs-up straight into the waves",
      date: "September 2026",
      motif: "waves",
      pos: "50% 34%",
      rot: "1.6deg"
    }
  ],

  // === SECTION 9: OUR 2027 WISHLIST ===
  wishlist: [
    {
      key: "places",
      icon: "✈",
      title: "Places to Visit",
      items: [
        "Watch a sunrise together by a quiet beach",
        "Take a cozy hill-station weekend getaway",
        "Get lost in a charming old town with street coffee",
        "Stargaze somewhere far from city lights"
      ]
    },
    {
      key: "memories",
      icon: "📷",
      title: "Memories to Create",
      items: [
        "Capture a real printed photo album of 2027",
        "Slow-dance in the kitchen to our favorite song",
        "Celebrate every small milestone like a festival",
        "Take a golden-hour film roll just for us"
      ]
    },
    {
      key: "together",
      icon: "♡",
      title: "Things to Do Together",
      items: [
        "Cook our favorite comfort meal from scratch",
        "Have a screen-free picnic under the trees",
        "Build a midnight movie marathon blanket fort",
        "Write future-us letters to open next December"
      ]
    },
    {
      key: "promises",
      icon: "∞",
      title: "Promises for 2027",
      items: [
        "Always choose kindness and patience on hard days",
        "Never stop making time for silly laughter",
        "Celebrate your dreams as fiercely as my own",
        "Keep choosing you, softly and proudly, every day"
      ]
    }
  ]
};

/* ==========================================================================
   ROMANTIC SVG ART GENERATOR (Zero Broken Images Offline!)
   Automatically used whenever `src` is empty or fails to load.
   ========================================================================== */
function createArtDataURI({ bg1 = "#3d1628", bg2 = "#9a4461", accent = "#f7ddd2", glow = "#f2b8c4", motif = "hearts", label = "2026 Memory" }) {
  const motifMap = {
    moon: `<circle cx="300" cy="185" r="64" fill="${accent}" opacity="0.92"/><circle cx="326" cy="170" r="56" fill="${bg2}" opacity="0.94"/><circle cx="145" cy="120" r="3" fill="${accent}" opacity="0.8"/><circle cx="465" cy="140" r="4" fill="${accent}" opacity="0.75"/><circle cx="410" cy="240" r="2.5" fill="${accent}" opacity="0.7"/>`,
    roses: `<g fill="${glow}" opacity="0.78"><circle cx="240" cy="220" r="46"/><circle cx="360" cy="230" r="38"/><circle cx="300" cy="175" r="52" fill="${accent}" opacity="0.86"/></g><g fill="none" stroke="${bg1}" stroke-width="4" opacity="0.32"><path d="M274 175c0-20 46-24 46 4 0 24-38 28-44 4"/><path d="M222 220c0-16 36-18 36 2"/></g><path d="M300 228v115" stroke="${accent}" stroke-width="3" opacity="0.55"/>`,
    hearts: `<path d="M300 290s-82-50-98-100c-12-38 16-74 52-74 22 0 38 12 46 28 8-16 24-28 46-28 36 0 64 36 52 74-16 50-98 100-98 100z" fill="${accent}" opacity="0.88"/><path d="M300 250s-44-27-53-54c-7-20 9-40 28-40 12 0 21 6 25 15 4-9 13-15 25-15 19 0 35 20 28 40-9 27-53 54-53 54z" fill="${glow}" opacity="0.65"/>`,
    coffee: `<path d="M210 215h145v62a64 64 0 0 1-64 64h-17a64 64 0 0 1-64-64v-62z" fill="${accent}" opacity="0.9"/><path d="M355 232h18a28 28 0 0 1 0 56h-18" fill="none" stroke="${accent}" stroke-width="10" stroke-linecap="round" opacity="0.85"/><path d="M188 352h192" stroke="${accent}" stroke-width="8" stroke-linecap="round" opacity="0.65"/><path d="M250 185c-14-18 14-34 0-52M288 182c-14-18 14-34 0-52M325 186c-12-16 12-30 0-46" fill="none" stroke="${glow}" stroke-width="5" stroke-linecap="round" opacity="0.72"/>`,
    candle: `<rect x="258" y="218" width="84" height="128" rx="14" fill="${accent}" opacity="0.9"/><ellipse cx="300" cy="218" rx="42" ry="9" fill="#fff8f0" opacity="0.85"/><path d="M300 132c22 32 24 62 0 74-24-12-22-42 0-74z" fill="#ffe7b6" opacity="0.95"/><circle cx="300" cy="168" r="56" fill="#ffe4b5" opacity="0.22"/>`,
    petals: `<g fill="${accent}" opacity="0.78"><ellipse cx="220" cy="190" rx="28" ry="14" transform="rotate(-32 220 190)"/><ellipse cx="320" cy="160" rx="34" ry="16" transform="rotate(24 320 160)"/><ellipse cx="388" cy="238" rx="26" ry="13" transform="rotate(-18 388 238)"/><ellipse cx="275" cy="272" rx="30" ry="14" transform="rotate(42 275 272)"/><ellipse cx="180" cy="285" rx="22" ry="11" transform="rotate(14 180 285)"/></g>`,
    sunset: `<circle cx="300" cy="245" r="78" fill="${accent}" opacity="0.88"/><path d="M0 285q150-35 300 0t300 0v220H0z" fill="${bg1}" opacity="0.62"/><path d="M0 322q150-24 300 0t300 0v180H0z" fill="${bg1}" opacity="0.78"/>`,
    rain: `<path d="M188 182a54 54 0 0 1 102-22 46 46 0 0 1 82 28c0 24-18 42-42 42H214c-24 0-42-16-42-36 0-6 6-12 16-12z" fill="${accent}" opacity="0.82"/><g stroke="${glow}" stroke-width="4" stroke-linecap="round" opacity="0.75"><path d="M225 262l-16 42M272 268l-16 42M318 262l-16 42M364 268l-16 42M250 318l-12 30M340 318l-12 30"/></g>`,
    clouds: `<g fill="${accent}" opacity="0.76"><circle cx="240" cy="215" r="52"/><circle cx="305" cy="195" r="64"/><circle cx="372" cy="222" r="46"/><rect x="195" y="218" width="215" height="50" rx="25"/></g>`,
    sun: `<circle cx="300" cy="210" r="62" fill="${accent}" opacity="0.92"/><g stroke="${glow}" stroke-width="5" stroke-linecap="round" opacity="0.7"><path d="M300 108v24M300 288v24M198 210h24M378 210h24M228 138l17 17M355 265l17 17M372 138l-17 17M245 265l-17 17"/></g>`,
    road: `<circle cx="300" cy="200" r="62" fill="${accent}" opacity="0.72"/><path d="M0 280h600v220H0z" fill="${bg1}" opacity="0.55"/><path d="M255 280L90 500h420L345 280z" fill="${bg1}" opacity="0.78"/><path d="M300 300v32M300 356v36M300 416v42" stroke="${accent}" stroke-width="6" stroke-linecap="round" opacity="0.8"/>`,
    polaroids: `<rect x="190" y="148" width="142" height="172" rx="6" fill="${accent}" transform="rotate(-10 261 234)" opacity="0.9"/><rect x="206" y="164" width="110" height="106" fill="${bg2}" transform="rotate(-10 261 234)" opacity="0.75"/><rect x="268" y="162" width="142" height="172" rx="6" fill="#fff8f4" transform="rotate(8 339 248)" opacity="0.95"/><rect x="284" y="178" width="110" height="106" fill="${glow}" transform="rotate(8 339 248)" opacity="0.72"/>`,
    stars: `<g fill="${accent}" opacity="0.92"><path d="M300 120l16 54 54 16-54 16-16 54-16-54-54-16 54-16z"/><path d="M185 210l8 26 26 8-26 8-8 26-8-26-26-8 26-8z" opacity="0.75"/><path d="M415 235l10 30 30 10-30 10-10 30-10-30-30-10 30-10z" opacity="0.8"/></g>`,
    waves: `<circle cx="300" cy="188" r="64" fill="${accent}" opacity="0.85"/><path d="M0 280c80-32 140 32 220 0s140 32 220 0 140 32 220 0v220H0z" fill="${glow}" opacity="0.4"/><path d="M0 326c80-26 140 26 220 0s140 26 220 0 140 26 220 0v180H0z" fill="${bg1}" opacity="0.72"/>`,
    horizon: `<circle cx="300" cy="250" r="96" fill="${accent}" opacity="0.28"/><circle cx="300" cy="250" r="56" fill="${accent}" opacity="0.9"/><path d="M0 296h600v204H0z" fill="${bg1}" opacity="0.68"/>`,
    music: `<circle cx="300" cy="224" r="92" fill="${bg1}" opacity="0.72"/><circle cx="300" cy="224" r="76" fill="none" stroke="${accent}" stroke-width="2" opacity="0.32"/><circle cx="300" cy="224" r="54" fill="none" stroke="${accent}" stroke-width="2" opacity="0.28"/><circle cx="300" cy="224" r="32" fill="${glow}" opacity="0.9"/><circle cx="300" cy="224" r="8" fill="${bg1}"/>`,
    sparklers: `<g stroke="${accent}" stroke-width="4" stroke-linecap="round" opacity="0.86"><path d="M300 130v170M215 215h170M240 155l120 120M360 155L240 275"/></g><circle cx="300" cy="215" r="24" fill="#fff6e0" opacity="0.9"/>`,
    leaves: `<path d="M300 125c72 48 82 146 0 198-82-52-72-150 0-198z" fill="${accent}" opacity="0.82"/><path d="M300 145v205M300 200l36-26M300 245l-38-28M300 280l30-22" stroke="${bg1}" stroke-width="4" stroke-linecap="round" opacity="0.45"/>`,
    lanterns: `<g><rect x="266" y="152" width="68" height="90" rx="28" fill="${accent}" opacity="0.92"/><rect x="166" y="218" width="44" height="58" rx="18" fill="${glow}" opacity="0.72"/><rect x="392" y="198" width="48" height="62" rx="20" fill="${glow}" opacity="0.76"/><circle cx="300" cy="197" r="78" fill="#ffe0ad" opacity="0.2"/></g>`,
    botanical: `<path d="M300 350c0-80 28-140 80-195M300 300c-54-12-86-56-92-112 52 8 88 52 92 112zM312 248c44-4 78-36 90-82-46 6-82 36-90 82z" fill="${accent}" opacity="0.78" stroke="${accent}" stroke-width="3"/>`,
    letter: `<rect x="176" y="156" width="248" height="162" rx="14" fill="${accent}" opacity="0.9"/><path d="M180 162l120 96 120-96" fill="none" stroke="${bg2}" stroke-width="6" stroke-linejoin="round" opacity="0.5"/><circle cx="300" cy="248" r="22" fill="${bg2}" opacity="0.9"/>`,
    camera: `<rect x="174" y="168" width="252" height="162" rx="24" fill="${accent}" opacity="0.88"/><rect x="248" y="138" width="104" height="36" rx="10" fill="${accent}" opacity="0.88"/><circle cx="300" cy="250" r="54" fill="${bg1}" opacity="0.8"/><circle cx="300" cy="250" r="34" fill="${glow}" opacity="0.78"/><circle cx="386" cy="202" r="10" fill="${bg2}" opacity="0.8"/>`,
    finale: `<g fill="${accent}" opacity="0.9"><path d="M300 112l15 48 48 15-48 15-15 48-15-48-48-15 48-15z"/><circle cx="195" cy="185" r="5"/><circle cx="408" cy="175" r="6"/><circle cx="165" cy="295" r="4"/><circle cx="435" cy="288" r="5"/></g><path d="M300 326s-48-30-58-60c-7-22 10-44 31-44 13 0 23 7 27 17 4-10 14-17 27-17 21 0 38 22 31 44-10 30-58 60-58 60z" fill="${glow}" opacity="0.88"/>`
  };

  const art = motifMap[motif] || motifMap.hearts;
  const safeLabel = String(label).replace(/[<>&"']/g, "");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 560" width="600" height="560">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
      <radialGradient id="halo" cx="50%" cy="42%" r="54%">
        <stop offset="0%" stop-color="${glow}" stop-opacity="0.46"/>
        <stop offset="100%" stop-color="${glow}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="600" height="560" fill="url(#bg)"/>
    <circle cx="300" cy="225" r="240" fill="url(#halo)"/>
    ${art}
    <rect x="44" y="44" width="512" height="472" rx="18" fill="none" stroke="${accent}" stroke-opacity="0.22" stroke-width="1.5"/>
    <text x="300" y="438" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="23" fill="${accent}" opacity="0.9">${safeLabel}</text>
    <text x="300" y="472" text-anchor="middle" font-family="sans-serif" font-size="11" letter-spacing="3.5" fill="${accent}" opacity="0.54">REPLACE WITH YOUR PHOTO</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/* ==========================================================================
   ROMANTIC BUILT-IN SYNTH LULLABY (Plays when audioSrc is empty!)
   Warm filtered Rhodes/Music-box arpeggio in Fmaj7 -> Em7 -> Dm7 -> Cmaj7
   ========================================================================== */
class RomanticAudioEngine {
  constructor(audioEl, audioSrc) {
    this.audioEl = audioEl;
    this.audioSrc = audioSrc;
    this.useFile = Boolean(audioSrc && audioSrc.trim());
    this.isPlaying = false;
    this.isMuted = false;
    this.volume = 0.7;
    this.duration = 96; // 1:36 ambient loop for built-in lullaby
    this.currentTime = 0;

    this.ctx = null;
    this.masterGain = null;
    this.noteTimer = null;
    this.progressTimer = null;
    this.step = 0;

    // Original dreamy 6/8 romantic ballad chords (G - Em - C - D)
    this.chords = [
      [196.00, 246.94, 293.66, 392.00, 493.88], // G
      [164.81, 196.00, 246.94, 329.63, 392.00], // Em
      [130.81, 196.00, 261.63, 329.63, 392.00], // C
      [146.83, 220.00, 293.66, 369.99, 440.00]  // D
    ];

    if (this.useFile) {
      this.audioEl.src = audioSrc;
      this.audioEl.volume = this.volume;
    }
  }

  ensureCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : this.volume * 0.24;

      // Soft warm low-pass filter
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 1850;

      // Dreamy echo delay
      const delay = this.ctx.createDelay();
      delay.delayTime.value = 0.42;
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.28;

      this.masterGain.connect(filter);
      filter.connect(this.ctx.destination);
      filter.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  playTone(freq, dur = 2.4, gainAmt = 0.35, type = "sine") {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(gainAmt, now + 0.045);
    env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + dur + 0.05);
  }

  playNextArpNote() {
    // Gentle 6/8 waltz sway (1-2-3-4-5-6)
    const chordIdx = Math.floor(this.step / 6) % this.chords.length;
    const chord = this.chords[chordIdx];
    const pattern = [0, 2, 3, 4, 3, 2];
    const beat = this.step % 6;
    const freq = chord[pattern[beat]];

    // Soft warm bass & glow on beat 1
    if (beat === 0) {
      this.playTone(chord[0] * 0.5, 3.8, 0.28, "triangle");
      this.playTone(chord[1], 3.1, 0.1, "sine");
    }
    // Delicate acoustic/music-box arpeggio note
    this.playTone(freq, 1.9, beat === 3 ? 0.22 : 0.16, "sine");
    if (beat === 3) {
      this.playTone(freq * 0.5, 1.8, 0.08, "triangle");
    }
    this.step++;
  }

  async play() {
    if (this.useFile) {
      try {
        await this.audioEl.play();
        this.isPlaying = true;
        return true;
      } catch {
        return false;
      }
    }
    if (!this.ensureCtx()) return false;
    this.isPlaying = true;
    this.playNextArpNote();
    clearInterval(this.noteTimer);
    this.noteTimer = setInterval(() => this.playNextArpNote(), 470);
    clearInterval(this.progressTimer);
    this.progressTimer = setInterval(() => {
      this.currentTime = (this.currentTime + 0.25) % this.duration;
      if (this.onTick) this.onTick(this.currentTime, this.duration);
    }, 250);
    return true;
  }

  pause() {
    this.isPlaying = false;
    if (this.useFile) {
      this.audioEl.pause();
      return;
    }
    clearInterval(this.noteTimer);
    clearInterval(this.progressTimer);
  }

  restart() {
    if (this.useFile) {
      this.audioEl.currentTime = 0;
    } else {
      this.currentTime = 0;
      this.step = 0;
      if (this.onTick) this.onTick(0, this.duration);
    }
  }

  seek(ratio) {
    if (this.useFile && this.audioEl.duration) {
      this.audioEl.currentTime = this.audioEl.duration * ratio;
    } else {
      this.currentTime = this.duration * ratio;
      if (this.onTick) this.onTick(this.currentTime, this.duration);
    }
  }

  setVolume(vol) {
    this.volume = vol;
    if (this.useFile) {
      this.audioEl.volume = this.isMuted ? 0 : vol;
    } else if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : vol * 0.24, this.ctx.currentTime, 0.06);
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    this.setVolume(this.volume);
    return this.isMuted;
  }
}

/* ==========================================================================
   STATE & LOCALSTORAGE HELPERS
   ========================================================================== */
const STORAGE_KEYS = {
  openedLetters: "love2026_opened_letters",
  lovedPhotos: "love2026_loved_photos",
  checkedWishes: "love2026_checked_wishes",
  customWishes: "love2026_custom_wishes"
};

function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

const appState = {
  openedLetters: new Set(readStore(STORAGE_KEYS.openedLetters, [])),
  lovedPhotos: new Set(readStore(STORAGE_KEYS.lovedPhotos, [])),
  checkedWishes: new Set(readStore(STORAGE_KEYS.checkedWishes, [])),
  customWishes: readStore(STORAGE_KEYS.customWishes, []),
  flippedReasons: new Set(),
  currentReasonsOrder: [...STORY_CONFIG.reasons],
  lightboxGallery: [],
  lightboxIndex: 0,
  activeLetterIndex: 0,
  unlockedByPassword: false
};

/* ==========================================================================
   TOAST FEEDBACK
   ========================================================================== */
let toastTimeout = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-shown");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => el.classList.remove("is-shown"), 2500);
}

/* ==========================================================================
   AMBIENT PARTICLE CANVAS (Petals, Hearts, Sparkles & Cursor Stardust)
   ========================================================================== */
const ParticleEngine = (() => {
  const canvas = document.getElementById("ambient-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let w = 0, h = 0, dpr = 1;
  const ambient = [];
  const bursts = [];
  const palette = ["#f7d6c8", "#e7aeb8", "#f2bdc7", "#fae8de", "#d98d9d", "#f4dec4"];
  let lastTrail = 0;

  let rafId = null;

  function resize() {
    if (!canvas || !ctx) return;
    dpr = window.innerWidth < 768 ? 1.25 : Math.min(window.devicePixelRatio || 1, 1.75);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makeAmbient(randomY = true) {
    const isHeart = Math.random() < 0.36;
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : h + 20,
      size: isHeart ? 5 + Math.random() * 8 : 1.5 + Math.random() * 3.4,
      vy: -(0.22 + Math.random() * 0.55),
      vx: (Math.random() - 0.5) * 0.35,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.008 + Math.random() * 0.015,
      alpha: 0.16 + Math.random() * 0.38,
      twinkle: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.016,
      color: palette[Math.floor(Math.random() * palette.length)],
      kind: isHeart ? "heart" : "spark"
    };
  }

  function drawHeartPath(c, size) {
    c.beginPath();
    c.moveTo(0, size * 0.35);
    c.bezierCurveTo(-size, -size * 0.45, -size * 0.55, -size * 1.15, 0, -size * 0.4);
    c.bezierCurveTo(size * 0.55, -size * 1.15, size, -size * 0.45, 0, size * 0.35);
    c.closePath();
  }

  function burst(x, y, count = 22) {
    if (!ctx) return;
    const cap = Math.min(count, 110);
    for (let i = 0; i < cap; i++) {
      const angle = (Math.PI * 2 * i) / cap + (Math.random() - 0.5) * 0.4;
      const speed = 1.6 + Math.random() * 5.2;
      bursts.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.8,
        size: 4 + Math.random() * 7.5,
        life: 1,
        decay: 0.012 + Math.random() * 0.016,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.12,
        color: palette[Math.floor(Math.random() * palette.length)],
        kind: Math.random() < 0.72 ? "heart" : "spark"
      });
    }
    if (bursts.length > 280) bursts.splice(0, bursts.length - 280);
  }

  function trail(x, y) {
    const now = performance.now();
    if (now - lastTrail < 38) return;
    lastTrail = now;
    bursts.push({
      x: x + (Math.random() - 0.5) * 8,
      y: y + (Math.random() - 0.5) * 8,
      vx: (Math.random() - 0.5) * 0.9,
      vy: -(0.5 + Math.random() * 1.1),
      size: 2.5 + Math.random() * 4.2,
      life: 0.85,
      decay: 0.024,
      rot: Math.random() * Math.PI,
      vrot: 0.04,
      color: palette[Math.floor(Math.random() * palette.length)],
      kind: Math.random() < 0.42 ? "heart" : "spark"
    });
  }

  function shower() {
    for (let i = 0; i < 4; i++) {
      setTimeout(() => {
        burst(w * (0.18 + i * 0.22), h * (0.38 + Math.random() * 0.24), 28);
      }, i * 160);
    }
  }

  function tick() {
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);

    // Ambient rising hearts & stars
    for (let i = 0; i < ambient.length; i++) {
      const p = ambient[i];
      p.sway += p.swaySpeed;
      p.twinkle += 0.03;
      p.x += p.vx + Math.sin(p.sway) * 0.32;
      p.y += p.vy;
      p.rot += p.vrot;

      if (p.y < -28 || p.x < -30 || p.x > w + 30) {
        ambient[i] = makeAmbient(false);
        continue;
      }

      const a = p.alpha * (0.65 + 0.35 * Math.sin(p.twinkle));
      ctx.save();
      ctx.globalAlpha = a;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.kind === "heart") {
        drawHeartPath(ctx, p.size);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Burst / Trail particles
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += 0.075; // gentle float gravity
      b.vx *= 0.985;
      b.rot += b.vrot;
      b.life -= b.decay;

      if (b.life <= 0) {
        bursts.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, b.life);
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      ctx.fillStyle = b.color;
      if (b.kind === "heart") {
        drawHeartPath(ctx, b.size * (0.7 + b.life * 0.4));
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, b.size * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (!document.hidden) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  }

  function init() {
    if (!ctx) return;
    resize();
    const count = window.innerWidth < 768 ? 14 : 28;
    for (let i = 0; i < count; i++) ambient.push(makeAmbient(true));
    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    }, { passive: true });
    // Pointer trail only on mouse devices so mobile touch scrolling stays lag-free
    window.addEventListener("pointermove", (e) => {
      if (e.pointerType === "mouse") trail(e.clientX, e.clientY);
    }, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    });
    rafId = requestAnimationFrame(tick);
  }

  return { init, burst, shower };
})();

/* ==========================================================================
   HELPERS: IMAGE RESOLVER, CONFIG TEXT BINDING, FORMAT TIME
   ========================================================================== */
function resolvePhoto(src, artTheme, motif, label) {
  const fallback = createArtDataURI({
    bg1: artTheme?.bg1 || "#3d1628",
    bg2: artTheme?.bg2 || "#9a4461",
    accent: artTheme?.accent || "#f7ddd2",
    glow: artTheme?.glow || "#f2b8c4",
    motif: motif || artTheme?.motif || "hearts",
    label: label || "2026 Memory"
  });
  return {
    src: src && src.trim() ? src : fallback,
    fallback
  };
}

function attachFallback(imgEl, fallbackUri) {
  imgEl.addEventListener("error", () => {
    if (imgEl.dataset.fallbackApplied) return;
    imgEl.dataset.fallbackApplied = "1";
    imgEl.src = fallbackUri;
  });
}

function formatTime(secs) {
  if (!Number.isFinite(secs) || secs < 0) return "0:00";
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function applyPersonalConfig() {
  document.querySelectorAll("[data-config='herName']").forEach((el) => el.textContent = STORY_CONFIG.herName);
  document.querySelectorAll("[data-config='myName']").forEach((el) => el.textContent = STORY_CONFIG.myName);
  document.querySelectorAll("[data-config='specialDate']").forEach((el) => el.textContent = STORY_CONFIG.specialDate);
  const totalMoments = STORY_CONFIG.months.reduce((sum, m) => sum + m.photos.length, 0);
  const momentsPill = document.getElementById("intro-moments-pill");
  if (momentsPill) momentsPill.textContent = `${totalMoments} Moments`;
}

/* ==========================================================================
   PRELOADER
   ========================================================================== */
function runPreloader(onComplete) {
  const preloader = document.getElementById("preloader");
  const bar = document.getElementById("preloader-bar");
  const pct = document.getElementById("preloader-percent");
  const ring = document.getElementById("preloader-circle");
  const msg = document.getElementById("preloader-message");

  const messages = [
    "Gathering our 2026 memories…",
    "Pressing flowers between every page…",
    "Sealing 12 handwritten letters…",
    "Tuning our favorite song…"
  ];

  let progress = 0;
  let lastMsgIdx = 0;
  const circumference = 427;

  const timer = setInterval(() => {
    progress += Math.random() * 6 + 3.8;
    if (progress >= 100) progress = 100;

    bar.style.width = `${progress}%`;
    pct.textContent = `${Math.round(progress)}%`;
    ring.style.strokeDashoffset = String(circumference - (circumference * progress) / 100);

    const idx = Math.min(messages.length - 1, Math.floor((progress / 100) * messages.length));
    if (idx !== lastMsgIdx) {
      lastMsgIdx = idx;
      msg.style.opacity = "0";
      setTimeout(() => {
        msg.textContent = messages[idx];
        msg.style.opacity = "1";
      }, 180);
    }

    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(() => {
        preloader.classList.add("is-done");
        document.body.classList.remove("is-loading");
        document.body.classList.add("is-ready");
        if (onComplete) onComplete();
      }, 420);
    }
  }, 65);
}

/* ==========================================================================
   DECORATIVE BACKGROUNDS: WELCOME FLOATING HEARTS & FINAL SPARKLES
   ========================================================================== */
function populateAmbientDOM() {
  const welcomeHearts = document.getElementById("welcome-hearts-bg");
  if (welcomeHearts) {
    const heartPath = "M12 21s-8-5-9.8-9.8C1 7.6 3.4 4 7.2 4c2.2 0 3.9 1.2 4.8 2.9C12.9 5.2 14.6 4 16.8 4c3.8 0 6.2 3.6 5 7.2C20 16 12 21 12 21z";
    for (let i = 0; i < 18; i++) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("class", "bg-float-heart");
      const size = 14 + Math.random() * 26;
      svg.style.width = `${size}px`;
      svg.style.height = `${size}px`;
      svg.style.left = `${Math.random() * 98}%`;
      svg.style.setProperty("--dur", `${12 + Math.random() * 14}s`);
      svg.style.setProperty("--delay", `${-Math.random() * 18}s`);
      svg.style.setProperty("--sway", `${(Math.random() - 0.5) * 80}px`);
      svg.style.setProperty("--op", `${0.12 + Math.random() * 0.24}`);
      svg.style.setProperty("--s", `${0.7 + Math.random() * 0.6}`);
      svg.style.filter = size > 28 ? "blur(1.2px)" : "none";
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", heartPath);
      svg.appendChild(path);
      welcomeHearts.appendChild(svg);
    }
  }

  const finalSparkles = document.getElementById("final-sparkles");
  if (finalSparkles) {
    for (let i = 0; i < 42; i++) {
      const dot = document.createElement("span");
      dot.className = "star-twinkle";
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 100}%`;
      dot.style.setProperty("--td", `${2 + Math.random() * 3.8}s`);
      dot.style.setProperty("--tdelay", `${Math.random() * 3}s`);
      finalSparkles.appendChild(dot);
    }
  }

  // Split Intro quote into kinetic masked words
  const introQuote = document.getElementById("intro-quote");
  if (introQuote) {
    const words = introQuote.textContent.trim().split(/\s+/);
    introQuote.innerHTML = words
      .map((w, i) => `<span class="kinetic-word" style="transition-delay:${(0.08 * i).toFixed(2)}s">${w}</span>`)
      .join("");
  }
}

/* ==========================================================================
   PASSWORD GATE MODAL
   ========================================================================== */
function initPasswordGate() {
  const gate = document.getElementById("password-gate");
  const card = document.getElementById("pw-card");
  const form = document.getElementById("pw-form");
  const input = document.getElementById("pw-input");
  const hint = document.getElementById("pw-hint");
  const error = document.getElementById("pw-error");
  const closeBtn = document.getElementById("pw-close-btn");
  const visBtn = document.getElementById("pw-toggle-vis");
  const openBtn = document.getElementById("hud-lock-btn");

  hint.textContent = STORY_CONFIG.password.hint || "";

  function openGate(mandatory = false) {
    gate.hidden = false;
    document.body.classList.add("modal-open");
    closeBtn.style.display = mandatory ? "none" : "grid";
    error.textContent = "";
    input.value = "";
    setTimeout(() => input.focus(), 180);
  }

  function closeGate() {
    gate.hidden = true;
    document.body.classList.remove("modal-open");
  }

  openBtn.addEventListener("click", () => openGate(false));
  closeBtn.addEventListener("click", closeGate);

  visBtn.addEventListener("click", () => {
    const isPw = input.type === "password";
    input.type = isPw ? "text" : "password";
    visBtn.textContent = isPw ? "Hide" : "Show";
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = input.value.trim().toLowerCase();
    const expected = String(STORY_CONFIG.password.code || "").trim().toLowerCase();
    if (entered === expected) {
      appState.unlockedByPassword = true;
      error.textContent = "";
      const rect = card.getBoundingClientRect();
      ParticleEngine.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 42);
      showToast("Unlocked with love ♥");
      closeGate();
    } else {
      error.textContent = "Not quite our secret code — try again, love.";
      card.classList.remove("is-shaking");
      void card.offsetWidth;
      card.classList.add("is-shaking");
    }
  });

  return { openGate };
}

/* ==========================================================================
   SECTION 3: 12 MONTHS TIMELINE & INTERACTIVE POLAROID DECKS
   ========================================================================== */
function renderTimeline() {
  const nav = document.getElementById("month-nav");
  const wrap = document.getElementById("timeline-months");
  if (!nav || !wrap) return;

  nav.innerHTML = "";
  wrap.innerHTML = "";

  STORY_CONFIG.months.forEach((m, idx) => {
    // Quick-jump pill
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = `month-pill${idx === 0 ? " is-active" : ""}${m.isBirthday ? " is-birthday" : ""}`;
    pill.textContent = m.isBirthday ? `${m.short} ★` : m.short;
    pill.dataset.target = `month-${m.id}`;
    pill.addEventListener("click", () => {
      const target = document.getElementById(`month-${m.id}`);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    nav.appendChild(pill);

    // Month article
    const section = document.createElement("article");
    section.id = `month-${m.id}`;
    section.className = `month-chapter reveal-up ${idx % 2 === 1 ? "is-even" : ""}${m.isBirthday ? " is-birthday" : ""}`;
    section.style.setProperty("--month-tint", m.tint);
    section.style.setProperty("--tint-pos", m.tintPos);
    section.dataset.monthId = m.id;

    // Prepare gallery list for lightbox
    const galleryItems = m.photos.map((p, pIdx) => {
      const resolved = resolvePhoto(p.src, m.artTheme, p.motif || m.artTheme.motif, `${m.name} · 0${pIdx + 1}`);
      return {
        id: `${m.id}-${pIdx}`,
        src: resolved.src,
        fallback: resolved.fallback,
        caption: p.caption,
        date: p.date || m.date,
        context: `${m.name} 2026`,
        pos: p.pos || "center 22%"
      };
    });

    const tapes = ["", "tape-gold", "tape-cream"];
    const polaroidsHTML = galleryItems
      .map((item, pIdx) => {
        const tilt = (pIdx % 2 === 0 ? -1.8 : 2.1) + (idx % 2 === 0 ? -0.4 : 0.4);
        const tapeRot = pIdx % 2 === 0 ? "-3deg" : "3.5deg";
        return `
          <div class="polaroid-card ${tapes[pIdx % tapes.length]}"
               data-pos="${pIdx}"
               data-index="${pIdx}"
               style="--tilt:${tilt}deg; --tape-rot:${tapeRot};"
               role="button"
               tabindex="0"
               aria-label="Open photo: ${item.caption}">
            <div class="polaroid-media">
              <img src="${item.src}" alt="${item.caption}" loading="lazy" decoding="async" style="object-position:${item.pos};" data-gallery-fallback="${pIdx}">
              <span class="polaroid-zoom-hint">Tap to zoom ↗</span>
            </div>
            <p class="polaroid-hand-cap">${item.caption}</p>
          </div>
        `;
      })
      .join("");

    const dotsHTML = galleryItems
      .map((_, pIdx) => `<button type="button" class="deck-dot${pIdx === 0 ? " is-active" : ""}" data-dot="${pIdx}" aria-label="Show photo ${pIdx + 1}"></button>`)
      .join("");

    section.innerHTML = `
      <span class="month-watermark" aria-hidden="true">${m.num}</span>
      <div class="month-layout">
        <div class="month-copy">
          <div class="month-meta-row">
            <span class="month-index-badge">${m.isBirthday ? "★ Centerpiece · Month " + m.num : "Month " + m.num}</span>
            <span class="month-date-pill">${m.date}</span>
          </div>
          <h3 class="month-name">${m.name}</h3>
          <p class="month-subtitle">${m.subtitle}</p>
          <p class="month-caption">“${m.caption}”</p>
          <p class="month-description">${m.description}</p>
          <div class="month-footer-actions">
            <button type="button" class="chip-btn month-open-gallery">${m.photos.length === 1 ? "View Photo" : `View All ${m.photos.length} Photos`}</button>
            <button type="button" class="chip-btn month-read-letter">Read ${m.short} Letter ✉</button>
          </div>
        </div>

        <div class="polaroid-stage">
          <div class="polaroid-deck" data-deck="${m.id}">
            ${polaroidsHTML}
          </div>
          <div class="deck-controls"${m.photos.length <= 1 ? ' style="display:none;"' : ""}>
            <button type="button" class="deck-btn deck-prev" aria-label="Previous ${m.name} photo">‹</button>
            <div class="deck-dots">${dotsHTML}</div>
            <button type="button" class="deck-btn deck-next" aria-label="Next ${m.name} photo">›</button>
          </div>
        </div>
      </div>
    `;

    wrap.appendChild(section);

    // Attach image error fallbacks
    section.querySelectorAll("img[data-gallery-fallback]").forEach((img) => {
      const fIdx = Number(img.dataset.galleryFallback);
      attachFallback(img, galleryItems[fIdx].fallback);
    });

    // Deck shuffling state
    let currentFront = 0;
    const cards = Array.from(section.querySelectorAll(".polaroid-card"));
    const dots = Array.from(section.querySelectorAll(".deck-dot"));
    const total = cards.length;

    function updateDeck(nextIndex) {
      currentFront = (nextIndex + total) % total;
      cards.forEach((card, i) => {
        const pos = (i - currentFront + total) % total;
        card.dataset.pos = String(pos);
      });
      dots.forEach((dot, i) => dot.classList.toggle("is-active", i === currentFront));
    }

    cards.forEach((card, i) => {
      card.addEventListener("click", () => {
        const pos = Number(card.dataset.pos);
        if (pos === 0) {
          openLightbox(galleryItems, i);
        } else {
          updateDeck(i);
        }
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(galleryItems, i);
        }
      });
    });

    dots.forEach((dot, i) => dot.addEventListener("click", () => updateDeck(i)));
    section.querySelector(".deck-prev").addEventListener("click", () => updateDeck(currentFront - 1));
    section.querySelector(".deck-next").addEventListener("click", () => updateDeck(currentFront + 1));

    // Touch swipe on mobile polaroid stack
    const deckEl = section.querySelector(".polaroid-deck");
    let startX = 0;
    deckEl.addEventListener("touchstart", (e) => { startX = e.changedTouches[0].clientX; }, { passive: true });
    deckEl.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 42) updateDeck(dx < 0 ? currentFront + 1 : currentFront - 1);
    }, { passive: true });

    // Footer action buttons
    section.querySelector(".month-open-gallery").addEventListener("click", () => openLightbox(galleryItems, currentFront));
    section.querySelector(".month-read-letter").addEventListener("click", () => openLetterModal(idx));
  });
}

/* ==========================================================================
   SECTION 4: LOVE STATISTICS (Animated Counters, Tilt Cards & Bars)
   ========================================================================== */
function renderStats() {
  const countersEl = document.getElementById("stats-counters");
  const bentoEl = document.getElementById("stats-bento");
  const barsEl = document.getElementById("stats-bars");
  if (!countersEl || !bentoEl || !barsEl) return;

  countersEl.innerHTML = STORY_CONFIG.stats.counters
    .map((c, i) => `
      <div class="counter-tile reveal-up" style="transition-delay:${i * 0.08}s">
        <span class="counter-num rose-shimmer"
              data-count-target="${c.special ? c.countTo : c.value}"
              data-count-suffix="${c.suffix || ""}"
              data-count-special="${c.special || ""}">0</span>
        <span class="counter-label">${c.label}</span>
      </div>
    `)
    .join("");

  bentoEl.innerHTML = STORY_CONFIG.stats.cards
    .map((card, i) => `
      <div class="stat-card ${card.style} reveal-up" style="transition-delay:${i * 0.07}s">
        <span class="stat-tag">${card.tag}</span>
        <h3 class="stat-value">${card.value}</h3>
        <p class="stat-note"><strong>${card.title}:</strong> ${card.note}</p>
        ${card.isNotification ? `
          <div class="mock-notif" aria-hidden="true">
            <div class="mock-notif-avatar">♥</div>
            <div class="mock-notif-text">
              <strong>${STORY_CONFIG.herName}</strong>
              <span>Just now · “Thinking about you ❤️”</span>
            </div>
          </div>
        ` : ""}
      </div>
    `)
    .join("");

  barsEl.innerHTML = STORY_CONFIG.stats.bars
    .map((b) => `
      <div class="stat-bar-item">
        <div class="stat-bar-top">
          <span>${b.label}</span>
          <strong>${b.display}</strong>
        </div>
        <div class="stat-bar-track">
          <div class="stat-bar-fill" data-bar-width="${b.value}"></div>
        </div>
      </div>
    `)
    .join("");

  // 3D pointer tilt & glowing spotlight on Stat cards
  bentoEl.querySelectorAll(".stat-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 10;
      const ry = (px - 0.5) * 12;
      card.style.setProperty("--mx", `${px * 100}%`);
      card.style.setProperty("--my", `${py * 100}%`);
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });

  document.getElementById("btn-celebrate-stats")?.addEventListener("click", () => {
    ParticleEngine.shower();
    showToast("You’re my favorite stat of every year ♥");
  });
}

let statsAnimated = false;
function animateStatsOnEnter() {
  if (statsAnimated) return;
  statsAnimated = true;

  document.querySelectorAll("[data-count-target]").forEach((el) => {
    const target = Number(el.dataset.countTarget);
    const suffix = el.dataset.countSuffix || "";
    const special = el.dataset.countSpecial || "";
    const dur = 1650;
    const start = performance.now();

    function step(now) {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.floor(eased * target);
      if (t < 1) {
        el.textContent = current.toLocaleString() + (special ? "+" : suffix);
        requestAnimationFrame(step);
      } else {
        el.textContent = special ? special : target.toLocaleString() + suffix;
      }
    }
    requestAnimationFrame(step);
  });

  document.querySelectorAll(".stat-bar-fill").forEach((bar, i) => {
    setTimeout(() => {
      bar.style.width = `${bar.dataset.barWidth}%`;
    }, 180 + i * 160);
  });
}

/* ==========================================================================
   SECTION 5: 16 REASONS I LOVE YOU (Interactive 3D Flip Cards)
   ========================================================================== */
function renderReasons() {
  const grid = document.getElementById("reasons-grid");
  if (!grid) return;

  grid.innerHTML = appState.currentReasonsOrder
    .map((item, i) => {
      const numStr = String(i + 1).padStart(2, "0");
      const isFlipped = appState.flippedReasons.has(i);
      return `
        <div class="reason-card reveal-up ${isFlipped ? "is-flipped" : ""}"
             data-reason-idx="${i}"
             role="button"
             tabindex="0"
             aria-label="Reason ${i + 1}: tap to flip">
          <div class="reason-card-inner">
            <div class="reason-face reason-front">
              <span class="reason-num">${numStr}</span>
              <span class="reason-icon" aria-hidden="true">${item.icon}</span>
              <span class="reason-front-hint">Tap to unwrap</span>
            </div>
            <div class="reason-face reason-back">
              <span class="reason-back-tag">Reason #${numStr}</span>
              <p class="reason-back-text">${item.text}</p>
              <span class="reason-back-heart" aria-hidden="true">♥</span>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  grid.querySelectorAll(".reason-card").forEach((card) => {
    card.classList.add("is-visible");
    const toggle = () => {
      const idx = Number(card.dataset.reasonIdx);
      const willFlip = !card.classList.contains("is-flipped");
      card.classList.toggle("is-flipped", willFlip);
      if (willFlip) {
        appState.flippedReasons.add(idx);
        const r = card.getBoundingClientRect();
        ParticleEngine.burst(r.left + r.width / 2, r.top + r.height / 2, 16);
      } else {
        appState.flippedReasons.delete(idx);
      }
      updateReasonsProgress();
    };
    card.addEventListener("click", toggle);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });
  });

  updateReasonsProgress();
}

function updateReasonsProgress() {
  const total = appState.currentReasonsOrder.length;
  const count = appState.flippedReasons.size;
  const label = document.getElementById("reasons-count-label");
  const fill = document.getElementById("reasons-meter-fill");
  if (label) label.textContent = `${count} of ${total} unwrapped`;
  if (fill) fill.style.width = `${(count / total) * 100}%`;
}

function initReasonsControls() {
  document.getElementById("btn-reasons-reveal-all")?.addEventListener("click", () => {
    appState.currentReasonsOrder.forEach((_, i) => appState.flippedReasons.add(i));
    document.querySelectorAll(".reason-card").forEach((c, i) => {
      setTimeout(() => c.classList.add("is-flipped"), i * 45);
    });
    updateReasonsProgress();
    ParticleEngine.shower();
  });

  document.getElementById("btn-reasons-reset")?.addEventListener("click", () => {
    appState.flippedReasons.clear();
    document.querySelectorAll(".reason-card").forEach((c) => c.classList.remove("is-flipped"));
    updateReasonsProgress();
  });

  document.getElementById("btn-reasons-shuffle")?.addEventListener("click", () => {
    appState.flippedReasons.clear();
    const arr = [...appState.currentReasonsOrder];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    appState.currentReasonsOrder = arr;
    renderReasons();
    showToast("Notes shuffled for another peek ✨");
  });
}

/* ==========================================================================
   SECTION 6: OUR SOUNDTRACK (Turntable, Equalizer, Rotating Lyrics & HUD Sync)
   ========================================================================== */
let audioEngine = null;
function initSoundtrack() {
  const audioEl = document.getElementById("bg-audio");
  const card = document.getElementById("turntable-card");
  const hudBtn = document.getElementById("hud-music-btn");
  const playBtn = document.getElementById("audio-play-btn");
  const restartBtn = document.getElementById("audio-restart-btn");
  const muteBtn = document.getElementById("audio-mute-btn");
  const seek = document.getElementById("audio-seek");
  const vol = document.getElementById("audio-volume");
  const curTimeEl = document.getElementById("audio-current-time");
  const durEl = document.getElementById("audio-duration");
  const statusText = document.getElementById("np-status-text");
  const coverImg = document.getElementById("album-cover-img");
  const eq = document.getElementById("equalizer");
  const lyricLine = document.getElementById("lyric-line");
  const trackNote = document.getElementById("track-note");

  document.getElementById("track-title").textContent = STORY_CONFIG.soundtrack.title;
  document.getElementById("track-artist").textContent = STORY_CONFIG.soundtrack.artist;
  const firstLyric = STORY_CONFIG.soundtrack.lyrics?.[0];
  if (firstLyric) lyricLine.textContent = firstLyric;

  const cover = resolvePhoto(
    STORY_CONFIG.soundtrack.coverSrc,
    { bg1: "#2a0c18", bg2: "#8f3050", accent: "#fce0d5", glow: "#f2aebc" },
    "music",
    STORY_CONFIG.soundtrack.title
  );
  coverImg.src = cover.src;
  attachFallback(coverImg, cover.fallback);

  // Randomize equalizer animations cleanly
  eq.querySelectorAll("span").forEach((bar) => {
    bar.style.setProperty("--eqd", `${0.48 + Math.random() * 0.56}s`);
    bar.style.setProperty("--eqdelay", `${Math.random() * 0.4}s`);
    bar.style.setProperty("--eqh", `${12 + Math.random() * 22}px`);
  });

  audioEngine = new RomanticAudioEngine(audioEl, STORY_CONFIG.soundtrack.audioSrc);

  let lyricIdx = 0;
  let lyricTimer = null;

  function syncLyricRotation(active) {
    clearInterval(lyricTimer);
    if (!active) return;
    const lyrics = STORY_CONFIG.soundtrack.lyrics || [];
    if (lyrics.length < 2) return;
    lyricTimer = setInterval(() => {
      lyricLine.classList.add("is-fading");
      setTimeout(() => {
        lyricIdx = (lyricIdx + 1) % lyrics.length;
        lyricLine.textContent = lyrics[lyricIdx];
        lyricLine.classList.remove("is-fading");
      }, 420);
    }, 5200);
  }

  function setPlayingUI(playing) {
    card.classList.toggle("is-playing", playing);
    hudBtn.classList.toggle("is-playing", playing);
    statusText.textContent = playing ? "Now Playing" : "Paused";
    playBtn.setAttribute("aria-label", playing ? "Pause song" : "Play song");
    syncLyricRotation(playing);
  }

  if (audioEngine.useFile) {
    trackNote.innerHTML = `Playing your local soundtrack · <a href="${STORY_CONFIG.soundtrack.youtubeUrl}" target="_blank" rel="noopener noreferrer">Open on YouTube ↗</a>`;
  } else {
    trackNote.innerHTML = `Soft background ballad ready (starts when you tap Begin Our Story). Drop <code>audio/perfect.mp3</code> into <code>STORY_CONFIG.soundtrack.audioSrc</code> for the exact MP3 · <a href="${STORY_CONFIG.soundtrack.youtubeUrl}" target="_blank" rel="noopener noreferrer">Listen on YouTube ↗</a>`;
  }

  async function togglePlayback() {
    if (audioEngine.isPlaying) {
      audioEngine.pause();
      setPlayingUI(false);
    } else {
      const ok = await audioEngine.play();
      if (ok) {
        setPlayingUI(true);
      } else {
        showToast("Tap Play again to enable audio.");
      }
    }
  }

  // Expose helper so "Begin Our Story" can gently start background music on first click
  window.__startBackgroundMusic = async () => {
    if (audioEngine.isPlaying) return;
    const ok = await audioEngine.play();
    if (ok) setPlayingUI(true);
  };

  durEl.textContent = formatTime(audioEngine.duration);

  audioEngine.onTick = (curr, dur) => {
    curTimeEl.textContent = formatTime(curr);
    durEl.textContent = formatTime(dur);
    seek.value = dur > 0 ? String((curr / dur) * 100) : "0";
  };

  audioEl.addEventListener("loadedmetadata", () => {
    if (audioEngine.useFile) durEl.textContent = formatTime(audioEl.duration);
  });
  audioEl.addEventListener("timeupdate", () => {
    if (audioEngine.useFile && audioEl.duration) {
      curTimeEl.textContent = formatTime(audioEl.currentTime);
      seek.value = String((audioEl.currentTime / audioEl.duration) * 100);
    }
  });

  playBtn.addEventListener("click", () => {
    togglePlayback();
    const r = playBtn.getBoundingClientRect();
    ParticleEngine.burst(r.left + r.width / 2, r.top + r.height / 2, 18);
  });
  hudBtn.addEventListener("click", togglePlayback);

  restartBtn.addEventListener("click", () => {
    audioEngine.restart();
    showToast("Restarted our music ♪");
  });

  muteBtn.addEventListener("click", () => {
    const muted = audioEngine.toggleMute();
    muteBtn.classList.toggle("is-muted", muted);
  });

  seek.addEventListener("input", () => {
    audioEngine.seek(Number(seek.value) / 100);
  });

  vol.addEventListener("input", () => {
    const v = Number(vol.value);
    audioEngine.setVolume(v);
    muteBtn.classList.toggle("is-muted", v === 0);
  });
}

/* ==========================================================================
   SECTION 7: UNFILTERED US (Private Scrapbook)
   ========================================================================== */
function renderScrapbook() {
  const board = document.getElementById("scrapbook-board");
  const filters = document.getElementById("scrapbook-filters");
  if (!board || !filters) return;

  const photoGallery = [];
  board.innerHTML = "";

  STORY_CONFIG.unfiltered.forEach((item, idx) => {
    const el = document.createElement("div");
    el.className = "scrap-item reveal-up";
    el.dataset.category = item.category;
    el.style.setProperty("--scrap-rot", item.rot || "0deg");
    el.style.transitionDelay = `${(idx % 3) * 0.08}s`;

    if (item.type === "photo") {
      const resolved = resolvePhoto(
        item.src,
        { bg1: "#4a1b2e", bg2: "#b25b70", accent: "#fae3d8", glow: "#f3c0ca" },
        item.motif,
        item.tag
      );
      const galIdx = photoGallery.push({
        id: `scrap-${idx}`,
        src: resolved.src,
        fallback: resolved.fallback,
        caption: item.caption,
        date: item.date,
        context: `Unfiltered Us · ${item.tag}`
      }) - 1;

      el.innerHTML = `
        <div class="scrap-polaroid" style="--tape-rot:${idx % 2 === 0 ? "-3deg" : "4deg"}">
          <div class="scrap-photo">
            <img src="${resolved.src}" alt="${item.caption}" loading="lazy" decoding="async" style="object-position:${item.pos || "center 22%"};">
          </div>
          <span class="scrap-label">${item.tag}</span>
          <p class="scrap-cap">${item.caption}</p>
        </div>
      `;
      attachFallback(el.querySelector("img"), resolved.fallback);
      el.querySelector(".scrap-polaroid").addEventListener("click", () => openLightbox(photoGallery, galIdx));
    } else if (item.type === "sticky") {
      el.innerHTML = `
        <div class="scrap-sticky ${item.style || ""}">
          <span class="sticky-pin" aria-hidden="true"></span>
          <span class="sticky-tag">${item.tag}</span>
          <p class="sticky-quote">${item.quote}</p>
          <p class="sticky-sub">${item.sub}</p>
        </div>
      `;
    } else if (item.type === "chat") {
      const bubbles = item.messages
        .map((m) => `<div class="bubble ${m.from === "her" ? "bubble-her" : "bubble-me"}">${m.text}</div>`)
        .join("");
      el.innerHTML = `
        <div class="scrap-chat">
          <div class="chat-header">
            <div class="chat-avatar">♥</div>
            <div>
              <strong>${item.headerTitle}</strong>
              <span>${item.headerSub}</span>
            </div>
          </div>
          <div class="chat-bubbles">
            ${bubbles}
            <div class="bubble bubble-her" aria-hidden="true">
              <span class="typing-dots"><i></i><i></i><i></i></span>
            </div>
          </div>
        </div>
      `;
    }

    board.appendChild(el);
  });

  // Category filter pills
  filters.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const filter = pill.dataset.filter;
      filters.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      board.querySelectorAll(".scrap-item").forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
        if (match) card.classList.add("is-visible");
      });
    });
  });
}

/* ==========================================================================
   SECTION 8: 12 MONTHS, 12 LETTERS (Envelope Animations + Reader Modal)
   ========================================================================== */
function renderEnvelopes() {
  const grid = document.getElementById("envelopes-grid");
  if (!grid) return;

  grid.innerHTML = STORY_CONFIG.months
    .map((m, idx) => {
      const isOpened = appState.openedLetters.has(m.id);
      return `
        <div class="envelope-card reveal-up ${isOpened ? "is-opened" : ""}${m.isBirthday ? " is-birthday" : ""}"
             data-letter-idx="${idx}"
             role="button"
             tabindex="0"
             aria-label="Open ${m.name} letter${m.isBirthday ? " — Birthday centerpiece" : ""}">
          ${m.isBirthday ? `<span class="env-birthday-ribbon">★ May 1 · Birthday</span>` : ""}
          <div class="envelope">
            <div class="env-letter-peek">
              <span>${m.letterTitle}</span>
            </div>
            <div class="env-pocket"></div>
            <div class="env-flap"></div>
            <div class="env-seal" aria-hidden="true">${m.isBirthday ? "★" : "♥"}</div>
            <span class="env-stamp">${m.short} · 26</span>
          </div>
          <div class="envelope-label">
            <span class="envelope-month">${m.name}${m.isBirthday ? " ★" : ""}</span>
            <span class="envelope-state">${isOpened ? "Read ♥" : (m.isBirthday ? "Special" : "Sealed")}</span>
          </div>
        </div>
      `;
    })
    .join("");

  grid.querySelectorAll(".envelope-card").forEach((card) => {
    const triggerOpen = () => {
      const idx = Number(card.dataset.letterIdx);
      const r = card.getBoundingClientRect();
      ParticleEngine.burst(r.left + r.width / 2, r.top + r.height / 2, 20);
      card.classList.add("is-opening");
      setTimeout(() => {
        openLetterModal(idx);
        card.classList.remove("is-opening");
        card.classList.add("is-opened");
        card.querySelector(".envelope-state").textContent = "Read ♥";
      }, 520);
    };
    card.addEventListener("click", triggerOpen);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerOpen();
      }
    });
  });

  updateLettersProgress();
}

function updateLettersProgress() {
  const count = appState.openedLetters.size;
  const text = document.getElementById("letters-progress-text");
  const fill = document.getElementById("letters-progress-fill");
  if (text) text.textContent = `${count} of 12 letters opened`;
  if (fill) fill.style.width = `${(count / 12) * 100}%`;
}

function openLetterModal(idx) {
  const modal = document.getElementById("letter-modal");
  const m = STORY_CONFIG.months[idx];
  if (!modal || !m) return;

  appState.activeLetterIndex = idx;
  appState.openedLetters.add(m.id);
  writeStore(STORAGE_KEYS.openedLetters, [...appState.openedLetters]);
  updateLettersProgress();

  const cardEl = document.querySelector(`.envelope-card[data-letter-idx="${idx}"]`);
  if (cardEl) {
    cardEl.classList.add("is-opened");
    cardEl.querySelector(".envelope-state").textContent = "Read ♥";
  }

  const sheet = document.getElementById("letter-sheet");
  if (sheet) sheet.classList.toggle("is-birthday", Boolean(m.isBirthday));

  document.getElementById("letter-postmark").textContent = m.isBirthday
    ? `★ MAY 1 · BIRTHDAY · ${STORY_CONFIG.year}`
    : `${m.short.toUpperCase()} · ${STORY_CONFIG.year}`;
  document.getElementById("letter-salutation").textContent = `My dearest ${STORY_CONFIG.herName},`;
  document.getElementById("letter-modal-title").textContent = `${m.name} — ${m.letterTitle}`;

  if (m.isBirthday) ParticleEngine.shower();

  const meaningEl = document.getElementById("letter-meaning");
  if (meaningEl) meaningEl.textContent = m.letterMeaning || "";

  const memEl = document.getElementById("letter-memory-text");
  if (memEl) memEl.textContent = m.letterMemory || "";

  const closingEl = document.getElementById("letter-closing-line");
  if (closingEl) closingEl.textContent = m.letterClosing || "";

  const body = document.getElementById("letter-body");
  body.innerHTML = m.letterParagraphs.map((p) => `<p>${p}</p>`).join("");

  modal.hidden = false;
  document.body.classList.add("modal-open");
}

function initLetterModal() {
  const modal = document.getElementById("letter-modal");
  const close = () => {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  };

  document.getElementById("letter-close-btn").addEventListener("click", close);
  document.getElementById("letter-seal-btn").addEventListener("click", () => {
    close();
    showToast("Letter sealed back in my heart ♥");
  });
  document.getElementById("letter-modal-backdrop").addEventListener("click", close);

  document.getElementById("letter-prev-btn").addEventListener("click", () => {
    openLetterModal((appState.activeLetterIndex - 1 + 12) % 12);
  });
  document.getElementById("letter-next-btn").addEventListener("click", () => {
    openLetterModal((appState.activeLetterIndex + 1) % 12);
  });

  document.addEventListener("keydown", (e) => {
    if (!modal.hidden && e.key === "Escape") close();
  });
}

/* ==========================================================================
   SECTION 9: OUR 2027 WISHLIST (Interactive Checkboxes + Add Your Own Wish)
   ========================================================================== */
function renderWishlist() {
  const grid = document.getElementById("wishlist-grid");
  if (!grid) return;

  grid.innerHTML = STORY_CONFIG.wishlist
    .map((cat) => {
      const extras = appState.customWishes.filter((w) => w.category === cat.key).map((w) => w.text);
      const allItems = [...cat.items, ...extras];
      const itemsHTML = allItems
        .map((txt, i) => {
          const id = `${cat.key}-${i}`;
          const checked = appState.checkedWishes.has(id);
          return `
            <li class="wish-item ${checked ? "is-checked" : ""}" data-wish-id="${id}" role="checkbox" aria-checked="${checked}" tabindex="0">
              <span class="wish-check" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7"/></svg>
              </span>
              <span class="wish-text">${txt}</span>
            </li>
          `;
        })
        .join("");

      return `
        <div class="wish-category-card reveal-up">
          <div class="wish-cat-head">
            <span class="wish-cat-icon" aria-hidden="true">${cat.icon}</span>
            <h3>${cat.title}</h3>
          </div>
          <ul class="wish-list">${itemsHTML}</ul>
        </div>
      `;
    })
    .join("");

  grid.querySelectorAll(".wish-category-card").forEach((c) => c.classList.add("is-visible"));

  grid.querySelectorAll(".wish-item").forEach((item) => {
    const toggle = () => {
      const id = item.dataset.wishId;
      const checked = !item.classList.contains("is-checked");
      item.classList.toggle("is-checked", checked);
      item.setAttribute("aria-checked", String(checked));
      if (checked) {
        appState.checkedWishes.add(id);
        const r = item.getBoundingClientRect();
        ParticleEngine.burst(r.left + 20, r.top + r.height / 2, 14);
      } else {
        appState.checkedWishes.delete(id);
      }
      writeStore(STORAGE_KEYS.checkedWishes, [...appState.checkedWishes]);
    };
    item.addEventListener("click", toggle);
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });
  });
}

function initWishComposer() {
  const form = document.getElementById("wish-form");
  const input = document.getElementById("wish-input");
  const select = document.getElementById("wish-category");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    appState.customWishes.push({ category: select.value, text });
    writeStore(STORAGE_KEYS.customWishes, appState.customWishes);
    input.value = "";
    renderWishlist();
    const r = form.getBoundingClientRect();
    ParticleEngine.burst(r.left + r.width / 2, r.top, 26);
    showToast("Wish pinned to our 2027 ✨");
  });
}

/* ==========================================================================
   LIGHTBOX MODAL (Shared across Timeline & Unfiltered Scrapbook)
   ========================================================================== */
function openLightbox(gallery, index) {
  appState.lightboxGallery = gallery;
  appState.lightboxIndex = index;
  const lb = document.getElementById("lightbox");
  lb.hidden = false;
  document.body.classList.add("modal-open");
  updateLightboxContent();
}

function updateLightboxContent() {
  const item = appState.lightboxGallery[appState.lightboxIndex];
  if (!item) return;

  const img = document.getElementById("lightbox-img");
  img.dataset.fallbackApplied = "";
  img.src = item.src;
  img.alt = item.caption;
  img.onerror = () => {
    if (!img.dataset.fallbackApplied) {
      img.dataset.fallbackApplied = "1";
      img.src = item.fallback;
    }
  };

  document.getElementById("lightbox-context").textContent = item.context;
  document.getElementById("lightbox-date").textContent = item.date;
  document.getElementById("lightbox-caption").textContent = item.caption;
  document.getElementById("lightbox-counter").textContent = `${appState.lightboxIndex + 1} / ${appState.lightboxGallery.length}`;

  const heartBtn = document.getElementById("lightbox-heart-btn");
  const heartLabel = document.getElementById("lightbox-heart-label");
  const loved = appState.lovedPhotos.has(item.id);
  heartBtn.classList.toggle("is-loved", loved);
  heartLabel.textContent = loved ? "Loved!" : "Save Love";
}

function initLightbox() {
  const lb = document.getElementById("lightbox");
  const close = () => {
    lb.hidden = true;
    document.body.classList.remove("modal-open");
  };
  const step = (delta) => {
    const len = appState.lightboxGallery.length;
    if (!len) return;
    appState.lightboxIndex = (appState.lightboxIndex + delta + len) % len;
    updateLightboxContent();
  };

  document.getElementById("lightbox-close").addEventListener("click", close);
  document.getElementById("lightbox-backdrop").addEventListener("click", close);
  document.getElementById("lightbox-prev").addEventListener("click", () => step(-1));
  document.getElementById("lightbox-next").addEventListener("click", () => step(1));

  document.getElementById("lightbox-heart-btn").addEventListener("click", (e) => {
    const item = appState.lightboxGallery[appState.lightboxIndex];
    if (!item) return;
    if (appState.lovedPhotos.has(item.id)) {
      appState.lovedPhotos.delete(item.id);
    } else {
      appState.lovedPhotos.add(item.id);
      const r = e.currentTarget.getBoundingClientRect();
      ParticleEngine.burst(r.left + r.width / 2, r.top, 22);
    }
    writeStore(STORAGE_KEYS.lovedPhotos, [...appState.lovedPhotos]);
    updateLightboxContent();
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  // Touch swipe inside lightbox
  let sx = 0;
  lb.addEventListener("touchstart", (e) => { sx = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  }, { passive: true });
}

/* ==========================================================================
   CHAPTER DOTS, SCROLL REVEALS, PROGRESS BAR & MAGNETIC BUTTONS
   ========================================================================== */
function initChapterNav() {
  const nav = document.getElementById("chapter-nav");
  const sections = Array.from(document.querySelectorAll(".story-section"));
  if (!nav) return;

  nav.innerHTML = sections
    .map((s, i) => `<button type="button" class="chapter-dot${i === 0 ? " is-active" : ""}" data-target="${s.id}" data-label="${s.dataset.chapter}" aria-label="Go to ${s.dataset.chapter}"></button>`)
    .join("");

  nav.querySelectorAll(".chapter-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      document.getElementById(dot.dataset.target)?.scrollIntoView({ behavior: "smooth" });
    });
  });

  const secObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          nav.querySelectorAll(".chapter-dot").forEach((d) => {
            d.classList.toggle("is-active", d.dataset.target === entry.target.id);
          });
        }
      });
    },
    { rootMargin: "-42% 0px -42% 0px" }
  );
  sections.forEach((s) => secObs.observe(s));

  // Sync sticky Month Strip active pill on scroll
  const monthObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          document.querySelectorAll(".month-pill").forEach((pill) => {
            const active = pill.dataset.target === id;
            pill.classList.toggle("is-active", active);
            if (active) {
              const nav = document.getElementById("month-nav");
              if (nav) {
                const targetLeft = pill.offsetLeft - nav.clientWidth / 2 + pill.clientWidth / 2;
                nav.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
              }
            }
          });
        }
      });
    },
    { rootMargin: "-30% 0px -55% 0px" }
  );
  document.querySelectorAll(".month-chapter").forEach((m) => monthObs.observe(m));
}

function initScrollReveals() {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          if (entry.target.id === "stats-counters" || entry.target.closest("#stats")) {
            animateStatsOnEnter();
          }
        }
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px -24px 0px" }
  );

  document.querySelectorAll(".reveal-up, .reveal-scale, .reveal-slow, .intro-frame, .stats-pulse-panel, #stats-counters").forEach((el) => {
    obs.observe(el);
  });

  // Top glowing scroll progress bar (rAF-throttled for 60/120fps)
  const bar = document.getElementById("scroll-progress-bar");
  let scrollTicking = false;
  window.addEventListener("scroll", () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      if (bar) bar.style.width = `${pct}%`;
      scrollTicking = false;
    });
  }, { passive: true });
}

function initMagneticButtons() {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  document.querySelectorAll(".btn-magnetic").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
    });
  });
}

/* ==========================================================================
   MAIN NAVIGATION BUTTONS & REPLAY STORY TRANSITION
   ========================================================================== */
function initStoryButtons() {
  document.getElementById("btn-begin")?.addEventListener("click", (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    ParticleEngine.burst(r.left + r.width / 2, r.top + r.height / 2, 34);
    if (typeof window.__startBackgroundMusic === "function") {
      window.__startBackgroundMusic();
    }
    document.getElementById("intro")?.scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("btn-lets-go")?.addEventListener("click", (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    ParticleEngine.burst(r.left + r.width / 2, r.top + r.height / 2, 30);
    document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" });
  });

  const fireHearts = () => {
    ParticleEngine.shower();
    showToast("Sending a thousand hearts to you ♥");
  };
  document.getElementById("final-heart-btn")?.addEventListener("click", fireHearts);
  document.getElementById("btn-thousand-hearts")?.addEventListener("click", fireHearts);

  // Replay Our Story with cinematic curtain wipe
  document.getElementById("btn-replay")?.addEventListener("click", () => {
    const curtain = document.getElementById("curtain-wipe");
    curtain.classList.add("is-active");
    ParticleEngine.shower();

    setTimeout(() => {
      try {
        window.scrollTo({ top: 0, behavior: "instant" });
      } catch {
        window.scrollTo(0, 0);
      }
      // Re-arm welcome kinetic word animation
      document.body.classList.remove("is-ready");
      void document.body.offsetWidth;

      setTimeout(() => {
        curtain.classList.remove("is-active");
        document.body.classList.add("is-ready");
        showToast("Reliving our favorite year ♥");
      }, 360);
    }, 780);
  });
}

/* ==========================================================================
   FINAL SECRET LETTER — "A LETTER TO MY SOUL FIGHTING GIRL"
   Live Fountain Pen Handwriting Animation
   ========================================================================== */
function initSoulFightingLetter() {
  const openBtn = document.getElementById("btn-soul-letter");
  const modal = document.getElementById("soul-letter-modal");
  const backdrop = document.getElementById("soul-modal-backdrop");
  const closeBtn = document.getElementById("soul-close-btn");
  const doneBtn = document.getElementById("soul-done-btn");
  const replayBtn = document.getElementById("soul-replay-btn");
  const skipBtn = document.getElementById("soul-skip-btn");
  const paper = document.getElementById("soul-paper");
  const badge = document.getElementById("soul-writing-badge");
  const statusEl = document.getElementById("soul-writing-status");
  const greetingEl = document.getElementById("soul-greeting");
  const bodyEl = document.getElementById("soul-body");
  const signEl = document.getElementById("soul-sign");
  const pen = document.getElementById("pen-cursor");

  if (!openBtn || !modal || !pen) return;

  const data = STORY_CONFIG.soulFightingLetter;
  let timerId = null;
  let runToken = 0;

  function stopWriting() {
    runToken++;
    clearTimeout(timerId);
    timerId = null;
  }

  function appendInstantText(targetEl, str) {
    targetEl.textContent = str;
  }

  function finishState(celebrate = true) {
    pen.classList.add("is-hidden");
    badge.classList.add("is-finished");
    statusEl.textContent = "Written with all my heart ♥";
    if (celebrate) {
      ParticleEngine.shower();
    }
  }

  function showFullInstant() {
    stopWriting();
    appendInstantText(greetingEl, data.greeting);
    appendInstantText(bodyEl, data.body);
    appendInstantText(signEl, data.sign);
    finishState(true);
    paper.scrollTo({ top: paper.scrollHeight, behavior: "smooth" });
  }

  function startWriting() {
    stopWriting();
    const myToken = runToken;

    greetingEl.innerHTML = "";
    bodyEl.innerHTML = "";
    signEl.innerHTML = "";
    badge.classList.remove("is-finished");
    statusEl.textContent = "Writing live…";
    pen.classList.remove("is-hidden");
    paper.scrollTop = 0;

    // Break into Unicode graphemes cleanly so emojis stay intact!
    const segments = [
      { el: greetingEl, chars: Array.from(data.greeting), baseDelay: 52, pauseAfter: 340 },
      { el: bodyEl, chars: Array.from(data.body), baseDelay: 30, pauseAfter: 440 },
      { el: signEl, chars: Array.from(data.sign), baseDelay: 56, pauseAfter: 0 }
    ];

    let sIdx = 0;
    let cIdx = 0;

    function typeNext() {
      if (myToken !== runToken) return;
      const seg = segments[sIdx];
      if (!seg) {
        finishState(true);
        return;
      }

      if (cIdx === 0) {
        seg.el.appendChild(pen);
      }

      if (cIdx < seg.chars.length) {
        const ch = seg.chars[cIdx++];
        const span = document.createElement("span");
        span.className = "ink-char";
        span.textContent = ch;
        seg.el.insertBefore(span, pen);

        // Batch scroll-follow check every 6 chars / spaces to prevent layout thrash
        if (cIdx % 6 === 0 || ch === " " || ch === ",") {
          const penTop = pen.offsetTop;
          const viewBottom = paper.scrollTop + paper.clientHeight - 130;
          if (penTop > viewBottom) {
            paper.scrollTop = penTop - paper.clientHeight * 0.58;
          }
        }

        // Organic human writing cadence
        let delay = seg.baseDelay + (Math.random() * 18 - 6);
        if (ch === "," || ch === ".") delay += 170;
        else if (ch === " ") delay += 12;

        timerId = setTimeout(typeNext, Math.max(14, delay));
      } else {
        sIdx++;
        cIdx = 0;
        timerId = setTimeout(typeNext, seg.pauseAfter);
      }
    }

    timerId = setTimeout(typeNext, 320);
  }

  function openModal() {
    const r = openBtn.getBoundingClientRect();
    ParticleEngine.burst(r.left + r.width / 2, r.top + r.height / 2, 34);
    modal.hidden = false;
    document.body.classList.add("modal-open");
    startWriting();
  }

  function closeModal() {
    stopWriting();
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    showToast("Always yours, Dhanya ♥👑");
  }

  openBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);
  doneBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", closeModal);
  replayBtn.addEventListener("click", startWriting);
  skipBtn.addEventListener("click", showFullInstant);

  document.addEventListener("keydown", (e) => {
    if (!modal.hidden && e.key === "Escape") closeModal();
  });
}

/* ==========================================================================
   BOOT SEQUENCE
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  applyPersonalConfig();
  populateAmbientDOM();
  ParticleEngine.init();

  renderTimeline();
  renderStats();
  renderReasons();
  initReasonsControls();
  initSoundtrack();
  renderScrapbook();
  renderEnvelopes();
  initLetterModal();
  renderWishlist();
  initWishComposer();
  initLightbox();
  initChapterNav();
  initScrollReveals();
  initMagneticButtons();
  initStoryButtons();
  initSoulFightingLetter();

  const pwGate = initPasswordGate();

  runPreloader(() => {
    if (STORY_CONFIG.password.enabled && !appState.unlockedByPassword) {
      pwGate.openGate(true);
    }
  });
});
