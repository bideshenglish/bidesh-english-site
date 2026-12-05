window.LESSON = {
  "id": "sf-tools",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    2,
    3,
    5
  ],
  "ranks": [
    "নতুন স্টিল ফিক্সার",
    "দক্ষ স্টিল ফিক্সার",
    "ভরসার স্টিল ফিক্সার"
  ],
  "who": "স্টিল ফিক্সার",
  "title": "Rebar, Bar Sizes & Hand Tools",
  "titleBn": "রড, রডের মাপ ও হাতের যন্ত্র",
  "scene": "রড, তার, প্লায়ার্স, কাটার, হুক। O*NET অনুযায়ী স্টিল ফিক্সার রড ও জাল বসায়। আগে নাম জানুন, তারপর কাজ।",
  "hook": {
    "en": "Bring the tie wire and the pliers.",
    "bn": "বাঁধার তার আর প্লায়ার্স আনো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "I need more tie wire.",
      "bn": "আমার আরও বাঁধার তার লাগবে।",
      "pr": "আই নিড মোর টাই ওয়্যার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the bar cutter?",
      "bn": "বার কাটার কোথায়?",
      "pr": "হোয়ার ইজ দ্য বার কাটার?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Which bar size is this?",
      "bn": "এই রডের মাপ কত?",
      "pr": "হুইচ বার সাইজ ইজ দিস?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please give me the pliers.",
      "bn": "প্লায়ার্সটা দিন।",
      "pr": "প্লিজ গিভ মি দ্য প্লায়ার্স।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The bars are rusty.",
      "bn": "রডে মরচে আছে।",
      "pr": "দ্য বারস আর রাস্টি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where do I put the bundle?",
      "bn": "বান্ডিল কোথায় রাখব?",
      "pr": "হোয়ার ডু আই পুট দ্য বান্ডল?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Bring the tie wire and the hook.",
      "bn": "বাঁধার তার আর হুক আনো।",
      "pr": "ব্রিং দ্য টাই ওয়্যার অ্যান্ড দ্য হুক।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the bars on the blocks.",
      "bn": "রডগুলো ব্লকের ওপর রাখো।",
      "pr": "পুট দ্য বারস অন দ্য ব্লকস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wear your gloves.",
      "bn": "গ্লাভস পরো।",
      "pr": "ওয়্যার ইওর গ্লাভস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Keep the cutter in its place.",
      "bn": "কাটার জায়গামতো রাখো।",
      "pr": "কিপ দ্য কাটার ইন ইটস প্লেস।"
    }
  ],
  "traps": [
    {
      "title": "Wire, Wise, Wild",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Wire",
          "note": "তার",
          "say": "Wire"
        },
        {
          "en": "Wise",
          "note": "বুদ্ধিমান",
          "say": "Wise"
        },
        {
          "en": "Wild",
          "note": "বুনো",
          "say": "Wild"
        }
      ],
      "tip": "\"wire\" মানে তার।"
    },
    {
      "title": "Bar, Bear, Bare",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Bar",
          "note": "রড",
          "say": "Bar"
        },
        {
          "en": "Bear",
          "note": "ভালুক",
          "say": "Bear"
        },
        {
          "en": "Bare",
          "note": "খালি",
          "say": "Bare"
        }
      ],
      "tip": "\"a bar\" মানে রড।"
    },
    {
      "title": "Pliers, Players, Plans",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Pliers",
          "note": "প্লায়ার্স",
          "say": "Pliers"
        },
        {
          "en": "Players",
          "note": "খেলোয়াড়",
          "say": "Players"
        },
        {
          "en": "Plans",
          "note": "নকশা",
          "say": "Plans"
        }
      ],
      "tip": "\"pliers\" মানে চিমটার মতো যন্ত্র।"
    }
  ],
  "listening": [
    {
      "say": "Bring the tie wire and the hook.",
      "options": [
        {
          "t": "বাঁধার তার আর হুক আনো",
          "ok": true
        },
        {
          "t": "রড ফেলে দাও",
          "ok": false
        },
        {
          "t": "বাড়ি যাও",
          "ok": false
        }
      ],
      "why": "bring মানে আনা।"
    },
    {
      "say": "Put the bars on the blocks.",
      "options": [
        {
          "t": "রডগুলো ব্লকের ওপর রাখো",
          "ok": true
        },
        {
          "t": "রড মাটিতে ফেলো",
          "ok": false
        },
        {
          "t": "ব্লক ভাঙো",
          "ok": false
        }
      ],
      "why": "on মানে ওপরে।"
    },
    {
      "say": "Wear your gloves.",
      "options": [
        {
          "t": "গ্লাভস পরো",
          "ok": true
        },
        {
          "t": "গ্লাভস খোলো",
          "ok": false
        },
        {
          "t": "গ্লাভস হারাও",
          "ok": false
        }
      ],
      "why": "wear মানে পরা।"
    },
    {
      "say": "Keep the cutter in its place.",
      "options": [
        {
          "t": "কাটার জায়গামতো রাখো",
          "ok": true
        },
        {
          "t": "কাটার ছুড়ে ফেলো",
          "ok": false
        },
        {
          "t": "কাটার লুকাও",
          "ok": false
        }
      ],
      "why": "place মানে জায়গা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"রড\" (ইংরেজিতে লিখুন)",
      "answers": [
        "bar",
        "rebar"
      ],
      "show": "Bar",
      "why": "Bar = রড।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "I need more tie wire.",
      "answers": [
        "i need more tie wire"
      ],
      "show": "I need more tie wire.",
      "why": "tie wire = বাঁধার তার।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Wear your ___.",
      "answers": [
        "gloves"
      ],
      "show": "gloves",
      "why": "gloves = গ্লাভস।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "রডের কাজ শুরুর আগে কোন ক্রমে?",
      "steps": [
        {
          "en": "Get the gloves and tools",
          "bn": "গ্লাভস ও যন্ত্র নিন"
        },
        {
          "en": "Check the tools",
          "bn": "যন্ত্র দেখুন"
        },
        {
          "en": "Find the bars",
          "bn": "রড খুঁজুন"
        },
        {
          "en": "Ask the foreman",
          "bn": "ফোরম্যানকে জিজ্ঞেস করুন"
        }
      ],
      "why": "O*NET: প্লায়ার্স, কাটার, তার কাজের যন্ত্র।"
    },
    {
      "ask": "কাটার খুঁজে পাচ্ছেন না। কী করবেন?",
      "steps": [
        {
          "en": "Look around",
          "bn": "আশেপাশে দেখুন"
        },
        {
          "en": "Ask a friend",
          "bn": "সহকর্মীকে জিজ্ঞেস করুন"
        },
        {
          "en": "Ask the foreman",
          "bn": "ফোরম্যানকে জিজ্ঞেস করুন"
        },
        {
          "en": "Do not use a broken one",
          "bn": "ভাঙা যন্ত্র ব্যবহার করবেন না"
        }
      ],
      "why": "ভাঙা যন্ত্রে ক্ষতি হয়।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "কাটারের হাতল ভাঙা, তবু কাজ বাকি।",
      "options": [
        {
          "t": "I use it. (ব্যবহার করি)",
          "ok": true
        },
        {
          "t": "I tell the foreman. (জানাই)",
          "ok": false
        },
        {
          "t": "I ask for another. (অন্যটা চাই)",
          "ok": false
        }
      ],
      "why": "ভাঙা যন্ত্রে হাত কাটতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "রডে মরচে আর তেল।",
      "options": [
        {
          "t": "I tie it. (বাঁধি)",
          "ok": true
        },
        {
          "t": "I ask the foreman. (জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I clean it if told. (বললে পরিষ্কার করি)",
          "ok": false
        }
      ],
      "why": "নিয়ম ফোরম্যান জানেন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "গ্লাভস ছিঁড়ে গেছে।",
      "options": [
        {
          "t": "I work. (কাজ করি)",
          "ok": true
        },
        {
          "t": "I ask for new gloves. (নতুন চাই)",
          "ok": false
        },
        {
          "t": "I stop. (থামি)",
          "ok": false
        }
      ],
      "why": "রডের ধার হাত কাটে।"
    }
  ],
  "speak": [
    0,
    2,
    3
  ],
  "dialogue": [
    {
      "boss": "Where is the tie wire?",
      "bn": "বাঁধার তার কোথায়?",
      "choices": [
        {
          "stars": 3,
          "en": "It is here, sir. I will bring more.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Here.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Don't know.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Are the gloves okay?",
      "bn": "গ্লাভস কি ঠিক আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. They are torn. May I get new ones?",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Fine.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Who cares.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Is the cutter okay?",
      "bn": "কাটার কি ঠিক আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "The handle is broken, sir. I will not use it.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I think so.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Yes.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Put the bundle over there.",
      "bn": "বান্ডিলটা ওখানে রাখো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will put it on the blocks.",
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
      "q": "ভাঙা কাটার ব্যবহার করা ঠিক।",
      "a": false,
      "why": "জানান।"
    },
    {
      "q": "\"Wire\" মানে তার।",
      "a": true,
      "why": "wire।"
    },
    {
      "q": "O*NET: প্লায়ার্স ও কাটার স্টিল ফিক্সারের যন্ত্র।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "গ্লাভস ছিঁড়লে নতুন চাওয়া উচিত।",
      "a": true,
      "why": "হাত বাঁচান।"
    },
    {
      "q": "রড মাটিতে ছড়িয়ে রাখা ভালো।",
      "a": false,
      "why": "ব্লকের ওপর রাখুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "I need more tie wire.",
        "bn": "আমার আরও বাঁধার তার লাগবে।"
      },
      {
        "en": "Which bar size is this?",
        "bn": "এই রডের মাপ কত?"
      },
      {
        "en": "Please give me the pliers.",
        "bn": "প্লায়ার্সটা দিন।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Bar Schedules, Spacing, Cover & Quantities",
    "id": "sf-plans"
  }
};
