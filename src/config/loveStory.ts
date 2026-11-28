/**
 * ==============================================================================
 * VELVET & SPARK — THE BIRTHDAY SURPRISE CONFIGURATION
 * ==============================================================================
 * Palette: Velvet Berry, Deep Burgundy, Sparkling Rosewood & Warm Cream
 * Theme: Emotional, Sincere, Respectful & Celebratory
 * Core Truth: She has not accepted his romantic feelings yet — celebrated with warmth,
 *             zero pressure, unconditional admiration, and total emotional security!
 */

export interface NostalgiaCard {
  id: string;
  frontTitle: string;
  frontSubtitle: string;
  frontTag: string;
  backTitle: string;
  backContent: string;
  iconName: 'book' | 'graduation' | 'laugh' | 'shield';
}

export interface JoyTruthItem {
  id: string;
  emoji: string;
  title: string;
  text: string;
}

export interface MilestoneItem {
  year: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface DailyQuoteItem {
  id: string;
  dayNumber: number;
  date: string;
  quote: string;
  reflection: string;
}

export interface BirthdayWebsiteConfig {
  projectName: string;
  lovedOneName: string;
  senderName: string;
  birthdayDateFormatted: string; // "December 21"
  startDateFormatted: string; // "December 20, 2021"
  startDate: string; // "2021-12-20"

  audio: {
    enabled: boolean;
    customAudioUrl: string;
  };

  // 1. Cinematic Intro
  intro: {
    eyebrow: string;
    line1: string;
    line2: string;
    line3: string;
    respectPill: string;
    buttonText: string;
  };

  // 2. Precious Existence & Honest Story
  preciousExistence: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    respectCallout: string;
  };

  // 3. 25-Day Countdown Quotes (Nov 27 to Dec 21: Pure Emotion & Appreciation)
  dailyQuotes: DailyQuoteItem[];

  // 4. Nostalgia Flip Cards (Memories)
  nostalgiaHeading: string;
  nostalgiaSubheading: string;
  nostalgiaCards: NostalgiaCard[];

  // 5. Polaroids & Photo Gallery
  polaroids: {
    heading: string;
    subheading: string;
    items: {
      id: string;
      image: string;
      caption: string;
      handwrittenNote: string;
      tag: string;
      rotation: number;
    }[];
  };

  // 6. Joy Dispenser
  joyDispenser: {
    heading: string;
    subheading: string;
    buttonLabel: string;
    truths: JoyTruthItem[];
  };

  // 7. Inner Feelings (Editorial quotations)
  innerFeelings: {
    eyebrow: string;
    heading: string;
    subheading: string;
    quotations: {
      id: string;
      quote: string;
      reflection: string;
    }[];
  };

  // 8. Journey & Day Counter
  journey: {
    sinceText: string;
    tagline: string;
    timelineHeading: string;
    timelineSubheading: string;
    milestones: MilestoneItem[];
  };

  // 9. Interactive Birthday Candle Blow
  candleSection: {
    heading: string;
    instruction: string;
    celebrationTitle: string;
    celebrationText: string;
  };

  // 10. Birthday Celebration
  birthday: {
    date: string;
    heading: string;
    messageParagraphs: string[];
    wishesButtonText: string;
  };

  // 11. The Letter
  letter: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    closing: string;
  };

  // 12. Final Surprise
  finalSurprise: {
    teaserHeading: string;
    quoteLines: string[];
    finalHeading: string;
    optionalNoteHeading: string;
    optionalNoteSubtitle: string;
  };
}

export const siteConfig: BirthdayWebsiteConfig = {
  projectName: "Velvet & Spark · The Birthday Edition",
  lovedOneName: "A Truly Precious Soul",
  senderName: "Always in your corner, with sincere love & respect",
  birthdayDateFormatted: "December 21",
  startDateFormatted: "December 20, 2021",
  startDate: "2021-12-20",

  audio: {
    enabled: false,
    customAudioUrl: ''
  },

  // 1. Cinematic Intro
  intro: {
    eyebrow: "December 21 · Dedicated to a Remarkable Journey",
    line1: "Some people leave a lasting impression without ever intending to.",
    line2: "Sometimes, someone simply needs to be reminded how much they matter.",
    line3: "Today, this little world is for you.",
    respectPill: "No Pressure · No Demands · Only Genuine Regard",
    buttonText: "Discover Your Birthday Surprise"
  },

  // 2. Precious Existence & Honest Story
  preciousExistence: {
    eyebrow: "An Appreciation of You",
    heading: "The Gentle Reality of What You Mean to Me",
    paragraphs: [
      "There are people in this world who brighten life not through grand gestures, but simply by being who they are. You have always been one of those rare people.",
      "Across all the shared moments, laughter, and difficult days we walked through, my admiration for you only deepened.",
      "Somewhere along the way, my heart realized something quiet and profound: you became the most precious person in my life.",
      "Now, here is the honest truth: I know you have not accepted my romantic feelings yet. And I want to say this with complete sincerity: that takes nothing away from how much I appreciate, honor, and care for you.",
      "This website is not a demand. It is not an expectation. It is a genuine birthday gift to celebrate who you are, the kindness you carry, and how much you truly matter."
    ],
    respectCallout: "Your comfort, feelings, and peace of mind will always matter more to me than any expectations."
  },

  // 3. 25-Day Countdown Quotes (Pure Emotion & Sincere Appreciation)
  dailyQuotes: [
    {
      id: "day-1",
      dayNumber: 1,
      date: "Nov 27",
      quote: "Some people walk into your life and quietly make the world feel a little less heavy. You have always been that calm for me.",
      reflection: "Your presence brings a quiet peace that is impossible to replace."
    },
    {
      id: "day-2",
      dayNumber: 2,
      date: "Nov 28",
      quote: "You don't need to do anything extraordinary to be valued. The simple, honest way you exist is already extraordinary.",
      reflection: "Never forget that your inherent worth doesn't depend on pleasing anyone."
    },
    {
      id: "day-3",
      dayNumber: 3,
      date: "Nov 29",
      quote: "There is an unspoken grace in the way you carry yourself through life. It reminds me that genuine goodness still exists.",
      reflection: "You navigate life with a dignity that I have always admired."
    },
    {
      id: "day-4",
      dayNumber: 4,
      date: "Nov 30",
      quote: "Whenever I see you smile, it feels like the noise of the entire world fades away for just a moment.",
      reflection: "Your joy has a warmth that reaches deeper than you realize."
    },
    {
      id: "day-5",
      dayNumber: 5,
      date: "Dec 1",
      quote: "A new month begins, but one thing stays unchanged: my gratitude for having you in this world.",
      reflection: "December belongs to you, and today is a reminder of how much you are cherished."
    },
    {
      id: "day-6",
      dayNumber: 6,
      date: "Dec 2",
      quote: "You are precious not because of what you offer or give, but simply because of the gentle heart you carry.",
      reflection: "Your kindness is effortless and rare."
    },
    {
      id: "day-7",
      dayNumber: 7,
      date: "Dec 3",
      quote: "Sometimes the most meaningful moments are the quiet ones—when just knowing you are around makes everything feel steady.",
      reflection: "Safety and comfort are feelings you naturally bring to those who know you."
    },
    {
      id: "day-8",
      dayNumber: 8,
      date: "Dec 4",
      quote: "Your happiness matters to me in a way words rarely manage to explain—quietly, deeply, and without any demands.",
      reflection: "Seeing you at peace is all my heart ever wishes for."
    },
    {
      id: "day-9",
      dayNumber: 9,
      date: "Dec 5",
      quote: "You have a rare ability to bring light into a space just by being in it. Never doubt the warmth you bring to others.",
      reflection: "You change the atmosphere around you without even trying."
    },
    {
      id: "day-10",
      dayNumber: 10,
      date: "Dec 6",
      quote: "Even on days when you feel exhausted or unseen, remember that to someone, your existence is an irreplaceable blessing.",
      reflection: "You are always noticed, always respected, and always valued."
    },
    {
      id: "day-11",
      dayNumber: 11,
      date: "Dec 7",
      quote: "The world often pushes people to be loud. What I cherish most about you is the calm sincerity of your soul.",
      reflection: "Your quiet authenticity is more powerful than any noise."
    },
    {
      id: "day-12",
      dayNumber: 12,
      date: "Dec 8",
      quote: "There are so many kind things I wish life would whisper to you every single morning. You deserve to hear how special you are.",
      reflection: "May life be as gentle with you as your heart is with others."
    },
    {
      id: "day-13",
      dayNumber: 13,
      date: "Dec 9",
      quote: "True strength isn't never feeling tired; it is carrying on with kindness like you always do. I admire that about you.",
      reflection: "Your resilience and gentleness are a rare combination."
    },
    {
      id: "day-14",
      dayNumber: 14,
      date: "Dec 10",
      quote: "Meeting someone whose spirit feels so genuine is rare. I never take for granted that our paths crossed.",
      reflection: "Some encounters quietly reshape your entire perspective on life."
    },
    {
      id: "day-15",
      dayNumber: 15,
      date: "Dec 11",
      quote: "Ten days until your birthday. Today, I just hope you pause for a moment and feel proud of the person you are.",
      reflection: "You have grown through so much, and you carry yourself with so much grace."
    },
    {
      id: "day-16",
      dayNumber: 16,
      date: "Dec 12",
      quote: "You don't have to seek perfection. The honest, genuine human you are is what makes you truly precious.",
      reflection: "You are enough, exactly as you are, every single day."
    },
    {
      id: "day-17",
      dayNumber: 17,
      date: "Dec 13",
      quote: "If I could gift you one thing, it would be the ability to see yourself through my eyes—just so you'd see how remarkable you really are.",
      reflection: "You underestimate how much light you bring into the world."
    },
    {
      id: "day-18",
      dayNumber: 18,
      date: "Dec 14",
      quote: "My respect and care for you don't come with conditions or expectations. They exist simply because you matter to me.",
      reflection: "Unconditional care asks for nothing other than your happiness."
    },
    {
      id: "day-19",
      dayNumber: 19,
      date: "Dec 15",
      quote: "The smallest conversations with you often stay in my thoughts long after they end, leaving behind a quiet warmth.",
      reflection: "Talking to you has always been one of my favorite parts of life."
    },
    {
      id: "day-20",
      dayNumber: 20,
      date: "Dec 16",
      quote: "You carry a gentle magic in the way you listen and care. Please never let this busy world harden that softness.",
      reflection: "Your empathy is a gift to everyone fortunate enough to know you."
    },
    {
      id: "day-21",
      dayNumber: 21,
      date: "Dec 17",
      quote: "Four days until the day the world was gifted your arrival. I hope life treats your heart with extra tenderness today.",
      reflection: "You deserve all the gentleness life has to offer."
    },
    {
      id: "day-22",
      dayNumber: 22,
      date: "Dec 18",
      quote: "No matter where our paths lead, you will always hold a space of honor and deep affection in my heart.",
      reflection: "Some bonds transcend circumstances and remain pure forever."
    },
    {
      id: "day-23",
      dayNumber: 23,
      date: "Dec 19",
      quote: "Two days to go. I hope you know that somewhere in this world, someone is silently rooting for every single one of your dreams.",
      reflection: "May every goal you quietly wish for find its way to you."
    },
    {
      id: "day-24",
      dayNumber: 24,
      date: "Dec 20",
      quote: "December 20, 2021—the day our story began. Dates come and go, but the moment you entered my life remains one of its greatest blessings.",
      reflection: "Years have passed, but my gratitude for you only continues to grow."
    },
    {
      id: "day-25",
      dayNumber: 25,
      date: "Dec 21",
      quote: "Happy Birthday to a Truly Precious Soul. Today is entirely yours. May your year be filled with effortless joy, deep peace, and boundless light.",
      reflection: "You deserve the most beautiful chapter of your life yet."
    }
  ],

  // 4. Nostalgia Flip Cards (Shared Years)
  nostalgiaHeading: "Moments We Shared Along The Way",
  nostalgiaSubheading: "Tap any card to flip it and revisit the shared moments that built our trust.",
  nostalgiaCards: [
    {
      id: "card-1",
      iconName: "book",
      frontTag: "Student Years",
      frontTitle: "Where It Began",
      frontSubtitle: "Quiet desks & shared laughter...",
      backTitle: "The Desk In The Back Row",
      backContent: "Sharing notebooks, making silent jokes across the room, and realizing you were the easiest, most comforting person to talk to in the world."
    },
    {
      id: "card-2",
      iconName: "graduation",
      frontTag: "Growing Up",
      frontTitle: "Surviving Challenges",
      frontSubtitle: "Years of shared chaos...",
      backTitle: "Late Talks & Big Dreams",
      backContent: "Frantic deadlines, nervous exams, and sitting together for hours just talking about life, what scared us, and what we hoped for."
    },
    {
      id: "card-3",
      iconName: "laugh",
      frontTag: "Zero Filters",
      frontTitle: "Laughter & Real Tears",
      frontSubtitle: "Sharing every single detail...",
      backTitle: "The Highs and The Lows",
      backContent: "We laughed until our stomachs cramped, and we held space when life got heavy and sad. We never had to pretend or wear a fake smile with each other."
    },
    {
      id: "card-4",
      iconName: "shield",
      frontTag: "Unbreakable Bond",
      frontTitle: "Standing By Each Other",
      frontSubtitle: "Through every tough situation...",
      backTitle: "No One Left Behind",
      backContent: "Whenever personal stress or unexpected challenges hit, neither of us ever walked away. We stood by each other through thick and thin."
    }
  ],

  // 5. Polaroids & Photo Gallery
  polaroids: {
    heading: "Visual Memories · The Two Sides of You",
    subheading: "Tap either polaroid to flip it and read the handwritten memory on the back!",
    items: [
      {
        id: "pol-1",
        image: "/images/portrait-saree.jpg",
        caption: "The Traditional Grace",
        tag: "Silk & Gold Edition",
        handwrittenNote: "Dressed in rich magenta silk with that warm, knowing smile. Looking at this, I remember why my heart chose you—you carry grace effortlessly.",
        rotation: -2
      },
      {
        id: "pol-2",
        image: "/images/outdoor-candid.jpg",
        caption: "Natural & Unfiltered",
        tag: "Candid in Nature",
        handwrittenNote: "Standing among the green palms, completely authentic and real. The person I shared so much of my life with, and will always cherish deeply.",
        rotation: 2
      }
    ]
  },

  // 6. Joy Dispenser
  joyDispenser: {
    heading: "The Joy Dispenser",
    subheading: "Tap the button below to dispense genuine, fun reasons why having you around makes life brighter!",
    buttonLabel: "Dispense Another Truth ✨",
    truths: [
      {
        id: "t-1",
        emoji: "🌟",
        title: "Your Contagious Laugh",
        text: "When you actually find something hilarious, your laugh is impossible not to join in on. It has saved so many gloomy days."
      },
      {
        id: "t-2",
        emoji: "🛡️",
        title: "Your Silent Loyalty",
        text: "You don't make loud promises; you just show up when things are difficult. Standing by each other through different situations showed me how rare you are."
      },
      {
        id: "t-3",
        emoji: "🧠",
        title: "The Way Your Mind Works",
        text: "You observe things others completely miss. Talking to you has always given me a fresh perspective on life."
      },
      {
        id: "t-4",
        emoji: "☕",
        title: "The Zero-Filter Zone",
        text: "With you, I never had to calculate what to say. We shared all details without fear of judgment."
      },
      {
        id: "t-5",
        emoji: "💪",
        title: "Your Understated Strength",
        text: "You faced so many pressures, but you always carried yourself with poise and quiet determination."
      },
      {
        id: "t-6",
        emoji: "💖",
        title: "Just Being Yourself",
        text: "In a world where everyone tries to copy someone else, you remain entirely, wonderfully yourself. Never lose that."
      }
    ]
  },

  // 7. Inner Feelings
  innerFeelings: {
    eyebrow: "Things I Carry In My Heart",
    heading: "Words Kept Close",
    subheading: "Thoughts that ask for nothing in return, spoken simply with honesty and gratitude.",
    quotations: [
      {
        id: "quote-1",
        quote: "Some people leave a lasting impression without ever intending to. You are one of those rare people.",
        reflection: "Your natural sincerity has always been more powerful than you realize."
      },
      {
        id: "quote-2",
        quote: "Your presence has a quiet way of making ordinary moments memorable.",
        reflection: "From simple conversations to long walks, everything became brighter when you were there."
      },
      {
        id: "quote-3",
        quote: "There is something admirable about the way you remain entirely yourself.",
        reflection: "In a world full of pretense, your authenticity is pure gold."
      },
      {
        id: "quote-4",
        quote: "Standing by each other through different situations showed me what true loyalty looks like.",
        reflection: "Through laughter and real sadness, you never left my side."
      },
      {
        id: "quote-5",
        quote: "Not every feeling needs an answer. Some are simply worth expressing with an open heart.",
        reflection: "My respect and affection for you are unconditional and demand nothing."
      },
      {
        id: "quote-6",
        quote: "Today is an opportunity to celebrate the person you are and all the beautiful possibilities ahead of you.",
        reflection: "I hope you feel truly celebrated, respected, and cherished today."
      }
    ]
  },

  // 8. Journey & Day Counter
  journey: {
    sinceText: "Since December 20, 2021",
    tagline: "Some dates become more than calendar markings. They become memories we carry quietly.",
    timelineHeading: "A Journey Worth Remembering",
    timelineSubheading: "A bond built on trust, laughter, sadness, and standing firm through every season.",
    milestones: [
      {
        year: "The Beginning",
        title: "Where Our Bond Took Root",
        subtitle: "Classrooms & Shared Conversations",
        description: "Shared notes, endless talks, and discovering someone who understood me without effort."
      },
      {
        year: "Dec 20, 2021",
        title: "The Defining Moment",
        subtitle: "When A Bond Became An Anchor",
        description: "The day our story took its permanent place in my heart—the start of a continuous journey of mutual trust."
      },
      {
        year: "Shared Years",
        title: "Adulthood & Real Life",
        subtitle: "Laughter, Sadness & Standing Firm",
        description: "Sharing all details of our days, navigating life anxiety, and standing by each other through personal storms."
      },
      {
        year: "Present Day",
        title: "Your Birthday · Dec 21",
        subtitle: "Honoring You With Deep Respect",
        description: "Celebrating the incredible person you are today. With no pressure, no demands, and unconditional admiration."
      }
    ]
  },

  // 9. Interactive Birthday Candle Blow
  candleSection: {
    heading: "Make a Birthday Wish!",
    instruction: "Tap the glowing candle to blow out the flame and unleash your birthday fireworks!",
    celebrationTitle: "WISH LOCKED INTO THE UNIVERSE! 🎆",
    celebrationText: "May this year bring you wild adventures, deep peace, career breakthroughs, and reasons to smile every single day!"
  },

  // 10. Birthday Celebration
  birthday: {
    date: "December 21",
    heading: "Happy Birthday to Someone Truly Precious",
    messageParagraphs: [
      "On your birthday, I hope life gives you the same warmth and happiness that your existence has quietly brought into mine.",
      "May your dreams find their way to you, may your smile remain effortless and bright, and may this new chapter of your life be filled with wonderful opportunities you haven't even thought to wish for.",
      "Today, I simply wanted to celebrate you."
    ],
    wishesButtonText: "Celebrate Your Day ✨"
  },

  // 11. The Letter
  letter: {
    eyebrow: "From My Heart To Yours",
    title: "A Letter I Wanted You To Have",
    paragraphs: [
      "I wanted to write this to you today because birthdays are meant for honest appreciation, not holding things back.",
      "We spent years side-by-side—growing up together, sharing every single detail of our lives.",
      "We laughed until our eyes teared up, and we stood by each other through real sadness, heartbreak, and unexpected challenges.",
      "Through all of it, standing by you was the easiest, most natural choice I ever made.",
      "Somewhere along the way, my heart fell for you. Quietly, deeply, and completely.",
      "I know you haven't accepted my feelings yet. I promise you with all my heart: this letter is not to pressure you, guilt you, or make anything between us awkward.",
      "Your comfort, your feelings, and our bond will always matter more to me than any expectations.",
      "I just wanted to be honest with the person who matters most. You are special to me, and nothing changes how much I care for you.",
      "Happy Birthday. You deserve the absolute best that life has to offer."
    ],
    closing: "Always in your corner, with sincere love & respect,"
  },

  // 12. Final Surprise
  finalSurprise: {
    teaserHeading: "Before You Leave This Little World...",
    quoteLines: [
      "If the world ever makes you doubt how special you are,",
      "I hope you remember this little birthday surprise.",
      "Somewhere in this world, there is someone who knows your journey,",
      "Someone who has seen your tears, celebrated your laughter,",
      "And someone who will always wish you the happiest, brightest life."
    ],
    finalHeading: "Happy Birthday, Beautiful Soul.",
    optionalNoteHeading: "Leave A Note (Completely Optional)",
    optionalNoteSubtitle: "Feel free to share a thought, tease me, or say hi. No pressure whatsoever!"
  }
};

// Backwards compatibility alias
export const loveStoryConfig = siteConfig;
