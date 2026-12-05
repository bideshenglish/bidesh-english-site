window.LESSON = {
  "id": "sf-plans",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    2,
    3,
    4
  ],
  "ranks": [
    "নতুন স্টিল ফিক্সার",
    "দক্ষ স্টিল ফিক্সার",
    "ভরসার স্টিল ফিক্সার"
  ],
  "who": "স্টিল ফিক্সার",
  "title": "Bar Schedules, Spacing, Cover & Quantities",
  "titleBn": "বার শিডিউল, ফাঁক, কভার ও সংখ্যা",
  "scene": "O*NET: নকশা দেখে রডের মাপ, আকার ও সংখ্যা বের করতে হয়। একটা সংখ্যা ভুল হলে পুরো স্ল্যাব ভুল।",
  "hook": {
    "en": "How many bars? What spacing?",
    "bn": "কয়টা রড? কত ফাঁক?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "How many bars do I need?",
      "bn": "আমার কয়টা রড লাগবে?",
      "pr": "হাউ মেনি বারস ডু আই নিড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "What is the spacing?",
      "bn": "ফাঁক কত?",
      "pr": "হোয়াট ইজ দ্য স্পেইসিং?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How long is this bar?",
      "bn": "এই রড কত লম্বা?",
      "pr": "হাউ লং ইজ দিস বার?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the drawing?",
      "bn": "নকশা কোথায়?",
      "pr": "হোয়ার ইজ দ্য ড্রয়িং?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "What is the cover?",
      "bn": "কভার কত?",
      "pr": "হোয়াট ইজ দ্য কভার?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I do not understand this number.",
      "bn": "এই সংখ্যাটা বুঝছি না।",
      "pr": "আই ডু নট আন্ডারস্ট্যান্ড দিস নাম্বার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Cut ten bars, each three metres.",
      "bn": "দশটা রড কাটো, প্রতিটা তিন মিটার।",
      "pr": "কাট টেন বারস, ইচ থ্রি মিটারস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Keep the same spacing.",
      "bn": "একই ফাঁক রাখো।",
      "pr": "কিপ দ্য সেম স্পেইসিং।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Check the drawing first.",
      "bn": "আগে নকশা দেখো।",
      "pr": "চেক দ্য ড্রয়িং ফার্স্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Count again before you cut.",
      "bn": "কাটার আগে আবার গুনে নাও।",
      "pr": "কাউন্ট অ্যাগেইন বিফোর ইউ কাট।"
    }
  ],
  "traps": [
    {
      "title": "Spacing, Spicing, Spacious",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Spacing",
          "note": "দূরত্ব, ফাঁক",
          "say": "Spacing"
        },
        {
          "en": "Spicing",
          "note": "মশলা দেওয়া",
          "say": "Spicing"
        },
        {
          "en": "Spacious",
          "note": "প্রশস্ত",
          "say": "Spacious"
        }
      ],
      "tip": "\"spacing\" মানে রডের মাঝের ফাঁক।"
    },
    {
      "title": "Cover, Cave, Cove",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Cover",
          "note": "ঢাকনা, রডের বাইরের কংক্রিট স্তর",
          "say": "Cover"
        },
        {
          "en": "Cave",
          "note": "গুহা",
          "say": "Cave"
        },
        {
          "en": "Cove",
          "note": "খাঁড়ি",
          "say": "Cove"
        }
      ],
      "tip": "\"cover\" মানে রডের ওপরের কংক্রিটের স্তর।"
    },
    {
      "title": "Count, Cut, Cost",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Count",
          "note": "গোনা",
          "say": "Count"
        },
        {
          "en": "Cut",
          "note": "কাটা",
          "say": "Cut"
        },
        {
          "en": "Cost",
          "note": "দাম",
          "say": "Cost"
        }
      ],
      "tip": "\"count\" মানে গোনা।"
    }
  ],
  "listening": [
    {
      "say": "Cut ten bars, each three metres.",
      "options": [
        {
          "t": "দশটা রড কাটো, প্রতিটা তিন মিটার",
          "ok": true
        },
        {
          "t": "তিনটা রড কাটো, প্রতিটা দশ মিটার",
          "ok": false
        },
        {
          "t": "রড ফেলো",
          "ok": false
        }
      ],
      "why": "ten আর three আলাদা।"
    },
    {
      "say": "Keep the same spacing.",
      "options": [
        {
          "t": "একই ফাঁক রাখো",
          "ok": true
        },
        {
          "t": "ফাঁক বদলাও",
          "ok": false
        },
        {
          "t": "রড সরাও",
          "ok": false
        }
      ],
      "why": "same মানে একই।"
    },
    {
      "say": "Check the drawing first.",
      "options": [
        {
          "t": "আগে নকশা দেখো",
          "ok": true
        },
        {
          "t": "নকশা ছিঁড়ে ফেলো",
          "ok": false
        },
        {
          "t": "নকশা পরে দেখো",
          "ok": false
        }
      ],
      "why": "first মানে আগে।"
    },
    {
      "say": "Count again before you cut.",
      "options": [
        {
          "t": "কাটার আগে আবার গুনে নাও",
          "ok": true
        },
        {
          "t": "না গুনে কাটো",
          "ok": false
        },
        {
          "t": "কাটা শুরু করো",
          "ok": false
        }
      ],
      "why": "before মানে আগে।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"নকশা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "drawing",
        "plan"
      ],
      "show": "Drawing",
      "why": "Drawing = নকশা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "What is the spacing?",
      "answers": [
        "what is the spacing"
      ],
      "show": "What is the spacing?",
      "why": "spacing = ফাঁক।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Count again ___ you cut.",
      "answers": [
        "before"
      ],
      "show": "before",
      "why": "before = আগে।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "রড কাটার আগে কোন ক্রমে?",
      "steps": [
        {
          "en": "Look at the drawing",
          "bn": "নকশা দেখুন"
        },
        {
          "en": "Find the size and number",
          "bn": "মাপ ও সংখ্যা বের করুন"
        },
        {
          "en": "Count again",
          "bn": "আবার গুনুন"
        },
        {
          "en": "Then cut",
          "bn": "তারপর কাটুন"
        }
      ],
      "why": "O*NET: নকশা থেকে মাপ ও সংখ্যা নির্ধারণ।"
    },
    {
      "ask": "নকশার সংখ্যা বুঝছেন না। কী করবেন?",
      "steps": [
        {
          "en": "Stop",
          "bn": "থামুন"
        },
        {
          "en": "Ask the foreman",
          "bn": "ফোরম্যানকে জিজ্ঞেস করুন"
        },
        {
          "en": "Repeat the number",
          "bn": "সংখ্যাটা আবার বলুন"
        },
        {
          "en": "Then cut",
          "bn": "তারপর কাটুন"
        }
      ],
      "why": "আন্দাজে কাটলে রড নষ্ট।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "সংখ্যা অস্পষ্ট, আপনি আন্দাজে কাটতে চান।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I check the drawing. (নকশা দেখি)",
          "ok": false
        }
      ],
      "why": "ভুল কাটা রড ফেরানো যায় না।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ফাঁক ১৫ সেমি, আপনি ২০ সেমি ধরেছেন।",
      "options": [
        {
          "t": "I continue. (চালাই)",
          "ok": true
        },
        {
          "t": "I stop and check. (থেমে দেখি)",
          "ok": false
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "ভুল ফাঁকে স্ল্যাব দুর্বল হতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "কভারের ব্লক কম।",
      "options": [
        {
          "t": "I skip it. (বাদ দিই)",
          "ok": true
        },
        {
          "t": "I tell the foreman. (জানাই)",
          "ok": false
        },
        {
          "t": "I get more blocks. (আরও আনি)",
          "ok": false
        }
      ],
      "why": "কভার ঠিক না হলে রড ঠিক জায়গায় থাকে না।"
    }
  ],
  "speak": [
    0,
    1,
    4
  ],
  "dialogue": [
    {
      "boss": "How many bars do you need?",
      "bn": "কয়টা রড লাগবে?",
      "choices": [
        {
          "stars": 3,
          "en": "Twenty, sir. I counted twice.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "About twenty.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "No idea.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "What is the spacing?",
      "bn": "ফাঁক কত?",
      "choices": [
        {
          "stars": 3,
          "en": "Fifteen centimetres, sir. It is on the drawing.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I think fifteen.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Not sure.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Do you understand the drawing?",
      "bn": "নকশা বুঝেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Not this part, sir. Please show me.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Cut them now.",
      "bn": "এখনই কাটো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will check the length first.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Later.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "না জেনে আন্দাজে রড কাটা ঠিক।",
      "a": false,
      "why": "আগে নকশা।"
    },
    {
      "q": "\"Spacing\" মানে দূরত্ব।",
      "a": true,
      "why": "spacing।"
    },
    {
      "q": "O*NET: নকশা দেখে রডের মাপ ও সংখ্যা ঠিক করতে হয়।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "কাটার আগে আবার গোনা ভালো।",
      "a": true,
      "why": "ভুল কমে।"
    },
    {
      "q": "ভুল ফাঁক দিলে কোনো ক্ষতি নেই।",
      "a": false,
      "why": "স্ল্যাব দুর্বল হতে পারে।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "How many bars do I need?",
        "bn": "আমার কয়টা রড লাগবে?"
      },
      {
        "en": "What is the spacing?",
        "bn": "ফাঁক কত?"
      },
      {
        "en": "Where is the drawing?",
        "bn": "নকশা কোথায়?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Cutting & Bending Bars",
    "id": "sf-cut"
  }
};
