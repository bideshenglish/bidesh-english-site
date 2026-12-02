window.LESSON = {
  "id": "el-parts",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    2,
    4,
    5
  ],
  "ranks": [
    "নতুন ইলেকট্রিশিয়ান",
    "দক্ষ ইলেকট্রিশিয়ান",
    "ভরসার ইলেকট্রিশিয়ান"
  ],
  "who": "ইলেকট্রিশিয়ান",
  "title": "Wires, Cables, Breakers & Parts",
  "titleBn": "তার, ক্যাবল, ব্রেকার ও অংশ",
  "scene": "ব্রেকার, সুইচ, সকেট, ক্যাবল, কন্ডুইট। নাম জানলে নির্দেশ ঠিক বুঝবেন।",
  "hook": {
    "en": "Switch off the breaker for this room.",
    "bn": "এই ঘরের ব্রেকার বন্ধ করো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the main switch?",
      "bn": "মেইন সুইচ কোথায়?",
      "pr": "হোয়ার ইজ দ্য মেইন সুইচ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Which breaker is this?",
      "bn": "এটা কোন ব্রেকার?",
      "pr": "হুইচ ব্রেকার ইজ দিস?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where does this cable go?",
      "bn": "এই ক্যাবল কোথায় গেছে?",
      "pr": "হোয়ার ডাজ দিস কেবল গো?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "This wire is red. Which one is it?",
      "bn": "এই তার লাল। এটা কোনটা?",
      "pr": "দিস ওয়ার ইজ রেড। হুইচ ওয়ান ইজ ইট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is this a socket or a switch?",
      "bn": "এটা সকেট না সুইচ?",
      "pr": "ইজ দিস আ সকেট অর আ সুইচ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Which conduit do I use?",
      "bn": "আমি কোন কন্ডুইট ব্যবহার করব?",
      "pr": "হুইচ কন্ডুইট ডু আই ইউজ?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "This is the main breaker.",
      "bn": "এটা মেইন ব্রেকার।",
      "pr": "দিস ইজ দ্য মেইন ব্রেকার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "The cable goes to the distribution board.",
      "bn": "ক্যাবল ডিস্ট্রিবিউশন বোর্ডে গেছে।",
      "pr": "দ্য কেবল গোজ টু দ্য ডিস্ট্রিবিউশন বোর্ড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Use the thick wire here.",
      "bn": "এখানে মোটা তার ব্যবহার করো।",
      "pr": "ইউজ দ্য থিক ওয়ার হিয়ার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not touch the bare wire.",
      "bn": "খোলা তার ছুঁয়ো না।",
      "pr": "ডু নট টাচ দ্য বেয়ার ওয়ার।"
    }
  ],
  "traps": [
    {
      "title": "Breaker, Brake, Baker",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Breaker",
          "note": "ব্রেকার (সার্কিট বন্ধকারী)",
          "say": "Breaker"
        },
        {
          "en": "Brake",
          "note": "ব্রেক",
          "say": "Brake"
        },
        {
          "en": "Baker",
          "note": "রুটিওয়ালা",
          "say": "Baker"
        }
      ],
      "tip": "\"breaker\" বিদ্যুৎ বন্ধ করার সুইচ।"
    },
    {
      "title": "Cable, Table, Cabin",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Cable",
          "note": "ক্যাবল",
          "say": "Cable"
        },
        {
          "en": "Table",
          "note": "টেবিল",
          "say": "Table"
        },
        {
          "en": "Cabin",
          "note": "কেবিন",
          "say": "Cabin"
        }
      ],
      "tip": "\"cable\" মানে ক্যাবল।"
    },
    {
      "title": "Socket, Pocket, Rocket",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Socket",
          "note": "সকেট",
          "say": "Socket"
        },
        {
          "en": "Pocket",
          "note": "পকেট",
          "say": "Pocket"
        },
        {
          "en": "Rocket",
          "note": "রকেট",
          "say": "Rocket"
        }
      ],
      "tip": "\"socket\" মানে সকেট।"
    }
  ],
  "listening": [
    {
      "say": "This is the main breaker.",
      "options": [
        {
          "t": "এটা মেইন ব্রেকার",
          "ok": true
        },
        {
          "t": "এটা ছোট সুইচ",
          "ok": false
        },
        {
          "t": "এটা সকেট",
          "ok": false
        }
      ],
      "why": "main মানে প্রধান।"
    },
    {
      "say": "The cable goes to the distribution board.",
      "options": [
        {
          "t": "ক্যাবল ডিস্ট্রিবিউশন বোর্ডে গেছে",
          "ok": true
        },
        {
          "t": "ক্যাবল কাটা",
          "ok": false
        },
        {
          "t": "ক্যাবল নেই",
          "ok": false
        }
      ],
      "why": "goes to মানে যাচ্ছে।"
    },
    {
      "say": "Use the thick wire here.",
      "options": [
        {
          "t": "এখানে মোটা তার ব্যবহার করো",
          "ok": true
        },
        {
          "t": "এখানে সরু তার",
          "ok": false
        },
        {
          "t": "তার ফেলে দাও",
          "ok": false
        }
      ],
      "why": "thick মানে মোটা।"
    },
    {
      "say": "Do not touch the bare wire.",
      "options": [
        {
          "t": "খোলা তার ছুঁয়ো না",
          "ok": true
        },
        {
          "t": "খোলা তার ধরো",
          "ok": false
        },
        {
          "t": "তার কাটো",
          "ok": false
        }
      ],
      "why": "bare মানে খোলা, ঢাকা নয়।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"সুইচ\" (ইংরেজিতে লিখুন)",
      "answers": [
        "switch"
      ],
      "show": "Switch",
      "why": "Switch = সুইচ।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Where is the main switch?",
      "answers": [
        "where is the main switch"
      ],
      "show": "Where is the main switch?",
      "why": "main = প্রধান।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Do not touch the ___ wire.",
      "answers": [
        "bare"
      ],
      "show": "bare",
      "why": "bare = খোলা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "একটা নতুন ঘরের লাইন বুঝতে হবে। কোন ক্রমে?",
      "steps": [
        {
          "en": "Find the main switch",
          "bn": "মেইন সুইচ খুঁজুন"
        },
        {
          "en": "Find the distribution board",
          "bn": "ডিস্ট্রিবিউশন বোর্ড খুঁজুন"
        },
        {
          "en": "Read the breaker labels",
          "bn": "ব্রেকারের লেবেল পড়ুন"
        },
        {
          "en": "Ask if you do not understand",
          "bn": "না বুঝলে জিজ্ঞেস করুন"
        }
      ],
      "why": "আগে বড় থেকে ছোট। না বুঝলে জিজ্ঞেস করুন।"
    },
    {
      "ask": "লেবেলহীন একটা ব্রেকার পেলেন। কী করবেন?",
      "steps": [
        {
          "en": "Do not guess",
          "bn": "আন্দাজ করবেন না"
        },
        {
          "en": "Ask: Which breaker is this?",
          "bn": "জিজ্ঞেস করুন: কোন ব্রেকার?"
        },
        {
          "en": "Test to confirm",
          "bn": "টেস্ট করে নিশ্চিত হন"
        },
        {
          "en": "Write a label",
          "bn": "লেবেল লিখে রাখুন"
        }
      ],
      "why": "আন্দাজে ভুল ব্রেকার বন্ধ হলে বিপদ।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "একটা খোলা তার ঝুলছে।",
      "options": [
        {
          "t": "I touch it to check. (ছুঁয়ে দেখি)",
          "ok": true
        },
        {
          "t": "I do not touch it. (ছুঁই না)",
          "ok": false
        },
        {
          "t": "I tell my supervisor. (জানাই)",
          "ok": false
        }
      ],
      "why": "খোলা তার বিদ্যুৎবাহী হতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ব্রেকার চেনেন না, আন্দাজ করে বন্ধ করতে চান।",
      "options": [
        {
          "t": "I switch it off. (বন্ধ করি)",
          "ok": true
        },
        {
          "t": "I ask first. (আগে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I check the label. (লেবেল দেখি)",
          "ok": false
        }
      ],
      "why": "আন্দাজ নয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "তারের রং ভুলে গেছেন।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I ask: Which one is this? (জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I check the plan. (নকশা দেখি)",
          "ok": false
        }
      ],
      "why": "ভুল সংযোগ বিপজ্জনক।"
    }
  ],
  "speak": [
    0,
    1,
    4
  ],
  "dialogue": [
    {
      "boss": "Which breaker is for this room?",
      "bn": "এই ঘরের জন্য কোন ব্রেকার?",
      "choices": [
        {
          "stars": 3,
          "en": "This one, sir. It is labeled Room two.",
          "reply": "Good. Switch it off.",
          "replyBn": "ভালো। বন্ধ করো।",
          "tip": "দারুণ! লেবেল দেখেছেন।"
        },
        {
          "stars": 2,
          "en": "I think this one.",
          "reply": "Check the label.",
          "replyBn": "লেবেল দেখো।",
          "tip": "আন্দাজ নয়।"
        },
        {
          "stars": 1,
          "en": "Don't know.",
          "reply": "Ask.",
          "replyBn": "জিজ্ঞেস করো।",
          "tip": "জিজ্ঞেস করুন।"
        }
      ]
    },
    {
      "boss": "Where does this cable go?",
      "bn": "এই ক্যাবল কোথায় গেছে?",
      "choices": [
        {
          "stars": 3,
          "en": "It goes to the distribution board, sir.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "There.",
          "reply": "Where?",
          "replyBn": "কোথায়?",
          "tip": "নাম বলুন।"
        },
        {
          "stars": 1,
          "en": "No idea.",
          "reply": "Trace it.",
          "replyBn": "খুঁজে দেখো।",
          "tip": "জানার চেষ্টা করুন।"
        }
      ]
    },
    {
      "boss": "Is the wire bare?",
      "bn": "তারটা কি খোলা?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. It is bare. I will not touch it.",
          "reply": "Good. Tell me when you are done.",
          "replyBn": "ভালো। শেষ হলে জানাও।",
          "tip": "দারুণ! সাবধান।"
        },
        {
          "stars": 2,
          "en": "Maybe.",
          "reply": "Look.",
          "replyBn": "দেখো।",
          "tip": "না ছুঁয়ে দেখে বলুন।"
        },
        {
          "stars": 1,
          "en": "I touched it.",
          "reply": "Stop!",
          "replyBn": "থামো!",
          "tip": "কখনো ছোঁবেন না।"
        }
      ]
    },
    {
      "boss": "Use the thick wire for the heater.",
      "bn": "হিটারের জন্য মোটা তার ব্যবহার করো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will use the thick wire.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Which one?",
          "reply": "This one.",
          "replyBn": "এইটা।",
          "tip": "জিজ্ঞেস করা ভালো।"
        },
        {
          "stars": 1,
          "en": "Any wire.",
          "reply": "No!",
          "replyBn": "না!",
          "tip": "সঠিক তার ব্যবহার জরুরি।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "খোলা তার ছুঁয়ে দেখা ভালো।",
      "a": false,
      "why": "কখনো ছোঁবেন না।"
    },
    {
      "q": "\"Breaker\" বিদ্যুৎ বন্ধ করার একটা সুইচ।",
      "a": true,
      "why": "breaker = সার্কিট বন্ধকারী।"
    },
    {
      "q": "ব্রেকার না চিনলে আন্দাজ করে বন্ধ করা উচিত।",
      "a": false,
      "why": "জিজ্ঞেস করুন।"
    },
    {
      "q": "\"Thick\" মানে মোটা।",
      "a": true,
      "why": "thick = মোটা।"
    },
    {
      "q": "OSHA: বিদ্যুতের ঝুঁকিতে ইনসুলেশন ও গার্ডিং দরকার।",
      "a": true,
      "why": "সূত্র: OSHA।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Where is the main switch?",
        "bn": "মেইন সুইচ কোথায়?"
      },
      {
        "en": "Which breaker is this?",
        "bn": "এটা কোন ব্রেকার?"
      },
      {
        "en": "Do not touch the bare wire.",
        "bn": "খোলা তার ছুঁয়ো না।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। যোগ্য ব্যক্তি ছাড়া বিদ্যুতের কাজ নয়। আপনার সাইটের নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Power Off First: Test & Lock",
    "id": "el-poweroff"
  }
};
