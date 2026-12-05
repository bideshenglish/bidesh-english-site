window.LESSON = {
  "id": "tl-lay",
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
    "নতুন টাইলস ফিটার",
    "দক্ষ টাইলস ফিটার",
    "ভরসার টাইলস ফিটার"
  ],
  "who": "টাইলস ফিটার",
  "title": "Mixing Adhesive & Laying Tiles",
  "titleBn": "আঠা মেশানো ও টাইল বসানো",
  "scene": "O*NET: মর্টার বা আঠা মেশানো ও ছড়ানো, টাইলের পিছনে মাখিয়ে চেপে বসানো, লেভেল ও স্কোয়ার দিয়ে সোজা রাখা।",
  "hook": {
    "en": "Spread a little. Press the tile. Check the level.",
    "bn": "অল্প ছড়াও। টাইল চেপে বসাও। লেভেল দেখো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "How much water do I add?",
      "bn": "কতটা পানি মেশাব?",
      "pr": "হাউ মাচ ওয়াটার ডু আই অ্যাড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The adhesive is too thick.",
      "bn": "আঠা খুব ঘন।",
      "pr": "দ্য অ্যাডহেসিভ ইজ টু থিক।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The adhesive is drying.",
      "bn": "আঠা শুকিয়ে যাচ্ছে।",
      "pr": "দ্য অ্যাডহেসিভ ইজ ড্রাইং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "This tile is not level.",
      "bn": "এই টাইল সমান নয়।",
      "pr": "দিস টাইল ইজ নট লেভেল।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "There is a hollow sound.",
      "bn": "ফাঁপা শব্দ হচ্ছে।",
      "pr": "দেয়ার ইজ আ হলো সাউন্ড।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please check the line.",
      "bn": "রেখাটা দেখুন, প্লিজ।",
      "pr": "প্লিজ চেক দ্য লাইন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Mix it as the bag says.",
      "bn": "বস্তার নির্দেশমতো মেশাও।",
      "pr": "মিক্স ইট অ্যাজ দ্য ব্যাগ সেজ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Spread a little at a time.",
      "bn": "একবারে অল্প ছড়াও।",
      "pr": "স্প্রেড আ লিটল অ্যাট আ টাইম।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Press the tile and check the level.",
      "bn": "টাইল চেপে লেভেল দেখো।",
      "pr": "প্রেস দ্য টাইল অ্যান্ড চেক দ্য লেভেল।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Use spacers between the tiles.",
      "bn": "টাইলের মাঝে স্পেসার দাও।",
      "pr": "ইউজ স্পেইসারস বিটুইন দ্য টাইলস।"
    }
  ],
  "traps": [
    {
      "title": "Adhesive, Advice, Address",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Adhesive",
          "note": "আঠা",
          "say": "Adhesive"
        },
        {
          "en": "Advice",
          "note": "পরামর্শ",
          "say": "Advice"
        },
        {
          "en": "Address",
          "note": "ঠিকানা",
          "say": "Address"
        }
      ],
      "tip": "\"adhesive\" মানে আঠা।"
    },
    {
      "title": "Hollow, Hello, Hill",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Hollow",
          "note": "ফাঁপা",
          "say": "Hollow"
        },
        {
          "en": "Hello",
          "note": "হ্যালো",
          "say": "Hello"
        },
        {
          "en": "Hill",
          "note": "পাহাড়",
          "say": "Hill"
        }
      ],
      "tip": "\"hollow\" মানে ফাঁপা।"
    },
    {
      "title": "Press, Pass, Price",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Press",
          "note": "চাপ দেওয়া",
          "say": "Press"
        },
        {
          "en": "Pass",
          "note": "পার হওয়া",
          "say": "Pass"
        },
        {
          "en": "Price",
          "note": "দাম",
          "say": "Price"
        }
      ],
      "tip": "\"to press\" মানে চাপ দেওয়া।"
    }
  ],
  "listening": [
    {
      "say": "Mix it as the bag says.",
      "options": [
        {
          "t": "বস্তার নির্দেশমতো মেশাও",
          "ok": true
        },
        {
          "t": "আন্দাজে মেশাও",
          "ok": false
        },
        {
          "t": "বস্তা ফেলো",
          "ok": false
        }
      ],
      "why": "as the bag says মানে বস্তায় যেমন লেখা।"
    },
    {
      "say": "Spread a little at a time.",
      "options": [
        {
          "t": "একবারে অল্প ছড়াও",
          "ok": true
        },
        {
          "t": "সব একসাথে ছড়াও",
          "ok": false
        },
        {
          "t": "কিছুই ছড়িও না",
          "ok": false
        }
      ],
      "why": "a little মানে অল্প।"
    },
    {
      "say": "Press the tile and check the level.",
      "options": [
        {
          "t": "টাইল চেপে লেভেল দেখো",
          "ok": true
        },
        {
          "t": "টাইল ছুড়ে ফেলো",
          "ok": false
        },
        {
          "t": "লেভেল ভুলে যাও",
          "ok": false
        }
      ],
      "why": "press মানে চাপ দেওয়া।"
    },
    {
      "say": "Use spacers between the tiles.",
      "options": [
        {
          "t": "টাইলের মাঝে স্পেসার দাও",
          "ok": true
        },
        {
          "t": "স্পেসার ফেলো",
          "ok": false
        },
        {
          "t": "টাইল লাগিয়ে দাও",
          "ok": false
        }
      ],
      "why": "between মানে মাঝে।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"আঠা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "adhesive",
        "glue"
      ],
      "show": "Adhesive",
      "why": "Adhesive = আঠা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "The adhesive is drying.",
      "answers": [
        "the adhesive is drying"
      ],
      "show": "The adhesive is drying.",
      "why": "drying = শুকিয়ে যাচ্ছে।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Spread a ___ at a time.",
      "answers": [
        "little"
      ],
      "show": "little",
      "why": "little = অল্প।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "টাইল বসানোর ধাপ কোন ক্রমে?",
      "steps": [
        {
          "en": "Mix the adhesive",
          "bn": "আঠা মেশান"
        },
        {
          "en": "Spread a little",
          "bn": "অল্প ছড়ান"
        },
        {
          "en": "Press the tile",
          "bn": "টাইল চাপুন"
        },
        {
          "en": "Check level and spacers",
          "bn": "লেভেল ও স্পেসার দেখুন"
        }
      ],
      "why": "O*NET: আঠা ছড়িয়ে টাইল চেপে বসানো।"
    },
    {
      "ask": "টাইলের নিচে ফাঁপা শব্দ। কী করবেন?",
      "steps": [
        {
          "en": "Lift the tile",
          "bn": "টাইল তুলুন"
        },
        {
          "en": "Add more adhesive",
          "bn": "আরও আঠা দিন"
        },
        {
          "en": "Press it again",
          "bn": "আবার চাপুন"
        },
        {
          "en": "Check the level",
          "bn": "লেভেল দেখুন"
        }
      ],
      "why": "ফাঁপা টাইল পরে ভাঙে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "আঠা শুকাতে শুরু করেছে, তবু টাইল বসাতে চান।",
      "options": [
        {
          "t": "I press the tile. (বসাই)",
          "ok": true
        },
        {
          "t": "I scrape it and spread new. (তুলে নতুন দিই)",
          "ok": false
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "শুকানো আঠায় টাইল লাগে না।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "বস্তার নির্দেশ না পড়েই পানি দিচ্ছেন।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I read the bag. (বস্তা পড়ি)",
          "ok": false
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "ভুল মিশ্রণে টাইল খুলে যায়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "টাইল উঁচু-নিচু।",
      "options": [
        {
          "t": "I leave it. (রেখে দিই)",
          "ok": true
        },
        {
          "t": "I fix it now. (এখনই ঠিক করি)",
          "ok": false
        },
        {
          "t": "I use the level. (লেভেল দিই)",
          "ok": false
        }
      ],
      "why": "আঠা শুকানোর আগে ঠিক করুন।"
    }
  ],
  "speak": [
    0,
    1,
    4
  ],
  "dialogue": [
    {
      "boss": "Why is this tile high?",
      "bn": "এই টাইল উঁচু কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. I will fix it now.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Don't know.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Not me.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "How much water did you add?",
      "bn": "কতটা পানি দিয়েছ?",
      "choices": [
        {
          "stars": 3,
          "en": "I followed the bag, sir.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "A little.",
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
      "boss": "Does it sound hollow?",
      "bn": "শব্দ কি ফাঁপা?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will lift it and fix it.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Maybe.",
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
      "boss": "Is the adhesive still good?",
      "bn": "আঠা কি ভালো?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. It is drying. I will mix new.",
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
    }
  ],
  "quiz": [
    {
      "q": "শুকানো আঠায় টাইল বসানো ভালো।",
      "a": false,
      "why": "নতুন আঠা দিন।"
    },
    {
      "q": "\"Adhesive\" মানে আঠা।",
      "a": true,
      "why": "adhesive।"
    },
    {
      "q": "O*NET: আঠা মেশানো ও ছড়ানো টাইল ফিটারের কাজ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "বস্তার নির্দেশমতো মেশানো ভালো।",
      "a": true,
      "why": "ভুল কমে।"
    },
    {
      "q": "ফাঁপা শব্দ মানে ঠিক আছে।",
      "a": false,
      "why": "টাইল তুলে ঠিক করুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "How much water do I add?",
        "bn": "কতটা পানি মেশাব?"
      },
      {
        "en": "The adhesive is drying.",
        "bn": "আঠা শুকিয়ে যাচ্ছে।"
      },
      {
        "en": "This tile is not level.",
        "bn": "এই টাইল সমান নয়।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Cutting Tiles & Dust",
    "id": "tl-cut"
  }
};
