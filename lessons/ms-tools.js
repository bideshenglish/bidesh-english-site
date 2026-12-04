window.LESSON = {
  "id": "ms-tools",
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
    "নতুন মেসন",
    "দক্ষ মেসন",
    "ভরসার মেসন"
  ],
  "who": "মেসন",
  "title": "Bricks, Blocks, Mortar & Mason Tools",
  "titleBn": "ইট, ব্লক, মর্টার ও মেসনের যন্ত্র",
  "scene": "ইট, ব্লক, মর্টার, কর্নি, লেভেল। নাম জানলে সুপারভাইজারের নির্দেশ ঠিক বুঝবেন।",
  "hook": {
    "en": "Bring the trowel and ten more bricks.",
    "bn": "কর্নি আর আরও দশটা ইট আনো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Please give me the trowel.",
      "bn": "আমাকে কর্নিটা দিন, প্লিজ।",
      "pr": "প্লিজ গিভ মি দ্য ট্রাওয়েল।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the level?",
      "bn": "লেভেল কোথায়?",
      "pr": "হোয়ার ইজ দ্য লেভেল?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need more bricks.",
      "bn": "আমার আরও ইট দরকার।",
      "pr": "আই নিড মোর ব্রিকস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is this a brick or a block?",
      "bn": "এটা ইট না ব্লক?",
      "pr": "ইজ দিস আ ব্রিক অর আ ব্লক?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please bring the bucket and the string.",
      "bn": "বালতি আর সুতা আনুন, প্লিজ।",
      "pr": "প্লিজ ব্রিং দ্য বাকেট অ্যান্ড দ্য স্ট্রিং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "This brick is broken.",
      "bn": "এই ইট ভাঙা।",
      "pr": "দিস ব্রিক ইজ ব্রোকেন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Bring the mortar here.",
      "bn": "মর্টার এখানে আনো।",
      "pr": "ব্রিং দ্য মর্টার হিয়ার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Use the big blocks for the wall.",
      "bn": "দেয়ালে বড় ব্লক ব্যবহার করো।",
      "pr": "ইউজ দ্য বিগ ব্লকস ফর দ্য ওয়াল।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not use broken bricks.",
      "bn": "ভাঙা ইট ব্যবহার করো না।",
      "pr": "ডু নট ইউজ ব্রোকেন ব্রিকস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the tools back in the box.",
      "bn": "যন্ত্রগুলো বাক্সে রাখো।",
      "pr": "পুট দ্য টুলস ব্যাক ইন দ্য বক্স।"
    }
  ],
  "traps": [
    {
      "title": "Brick, Break, Black",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Brick",
          "note": "ইট",
          "say": "Brick"
        },
        {
          "en": "Break",
          "note": "ভাঙা, বিরতি",
          "say": "Break"
        },
        {
          "en": "Black",
          "note": "কালো",
          "say": "Black"
        }
      ],
      "tip": "\"a brick\" মানে ইট।"
    },
    {
      "title": "Block, Black, Lock",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Block",
          "note": "ব্লক",
          "say": "Block"
        },
        {
          "en": "Black",
          "note": "কালো",
          "say": "Black"
        },
        {
          "en": "Lock",
          "note": "তালা",
          "say": "Lock"
        }
      ],
      "tip": "\"a block\" মানে ব্লক।"
    },
    {
      "title": "Trowel, Towel, Travel",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Trowel",
          "note": "কর্নি",
          "say": "Trowel"
        },
        {
          "en": "Towel",
          "note": "তোয়ালে",
          "say": "Towel"
        },
        {
          "en": "Travel",
          "note": "ভ্রমণ",
          "say": "Travel"
        }
      ],
      "tip": "\"trowel\" রাজমিস্ত্রির কর্নি।"
    }
  ],
  "listening": [
    {
      "say": "Bring the mortar here.",
      "options": [
        {
          "t": "মর্টার এখানে আনো",
          "ok": true
        },
        {
          "t": "মর্টার ফেলে দাও",
          "ok": false
        },
        {
          "t": "মর্টার খাও",
          "ok": false
        }
      ],
      "why": "bring মানে আনা।"
    },
    {
      "say": "Use the big blocks for the wall.",
      "options": [
        {
          "t": "দেয়ালে বড় ব্লক ব্যবহার করো",
          "ok": true
        },
        {
          "t": "দেয়ালে ছোট ইট",
          "ok": false
        },
        {
          "t": "ব্লক ভেঙে ফেলো",
          "ok": false
        }
      ],
      "why": "big মানে বড়।"
    },
    {
      "say": "Do not use broken bricks.",
      "options": [
        {
          "t": "ভাঙা ইট ব্যবহার করো না",
          "ok": true
        },
        {
          "t": "ভাঙা ইট ব্যবহার করো",
          "ok": false
        },
        {
          "t": "ইট কিনে আনো",
          "ok": false
        }
      ],
      "why": "broken মানে ভাঙা।"
    },
    {
      "say": "Put the tools back in the box.",
      "options": [
        {
          "t": "যন্ত্রগুলো বাক্সে রাখো",
          "ok": true
        },
        {
          "t": "যন্ত্র বাইরে ফেলো",
          "ok": false
        },
        {
          "t": "বাক্স ভাঙো",
          "ok": false
        }
      ],
      "why": "put back মানে ফিরিয়ে রাখা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ইট\" (ইংরেজিতে লিখুন)",
      "answers": [
        "brick"
      ],
      "show": "Brick",
      "why": "Brick = ইট।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Where is the level?",
      "answers": [
        "where is the level"
      ],
      "show": "Where is the level?",
      "why": "level = সমতল মাপার যন্ত্র।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "This brick is ___.",
      "answers": [
        "broken"
      ],
      "show": "broken",
      "why": "broken = ভাঙা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "কাজের আগে সরঞ্জাম কোন ক্রমে দেখবেন?",
      "steps": [
        {
          "en": "Look at the tools",
          "bn": "যন্ত্র দেখুন"
        },
        {
          "en": "Check the bricks and blocks",
          "bn": "ইট ও ব্লক দেখুন"
        },
        {
          "en": "Check the mortar and the bucket",
          "bn": "মর্টার ও বালতি দেখুন"
        },
        {
          "en": "Tell your supervisor what is missing",
          "bn": "কী কম আছে জানান"
        }
      ],
      "why": "আগে দেখে নিলে কাজ থামে না।"
    },
    {
      "ask": "একটা ইট ভাঙা পেলেন। কী করবেন?",
      "steps": [
        {
          "en": "Do not use it",
          "bn": "ব্যবহার করবেন না"
        },
        {
          "en": "Say: This brick is broken",
          "bn": "বলুন: এই ইট ভাঙা"
        },
        {
          "en": "Put it aside",
          "bn": "আলাদা রাখুন"
        },
        {
          "en": "Take another",
          "bn": "আরেকটা নিন"
        }
      ],
      "why": "ভাঙা ইটে দেয়াল দুর্বল হয়।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "ইট ভাঙা, কাজ জরুরি।",
      "options": [
        {
          "t": "I use it. (ব্যবহার করি)",
          "ok": true
        },
        {
          "t": "I put it aside and take another. (আলাদা রেখে আরেকটা নিই)",
          "ok": false
        },
        {
          "t": "I tell my supervisor. (জানাই)",
          "ok": false
        }
      ],
      "why": "ভাঙা ইটে দেয়াল দুর্বল।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ইট না ব্লক, গুলিয়ে ফেলছেন।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I ask: Brick or block? (জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I ask him to show me. (দেখাতে বলি)",
          "ok": false
        }
      ],
      "why": "ভুল জিনিসে ভুল দেয়াল।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "লেভেল নেই, আন্দাজে গাঁথতে বলা হলো।",
      "options": [
        {
          "t": "I build by eye. (চোখে আন্দাজে গাঁথি)",
          "ok": true
        },
        {
          "t": "I ask for a level. (লেভেল চাই)",
          "ok": false
        },
        {
          "t": "I tell my supervisor. (জানাই)",
          "ok": false
        }
      ],
      "why": "লেভেল ছাড়া দেয়াল বাঁকা হয়।"
    }
  ],
  "speak": [
    0,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "Bring me the trowel.",
      "bn": "কর্নিটা আনো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Here is the trowel.",
          "reply": "Thanks.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Which one?",
          "reply": "The small one.",
          "replyBn": "ছোটটা।",
          "tip": "জিজ্ঞেস করা ভালো।"
        },
        {
          "stars": 1,
          "en": "Don't know.",
          "reply": "It is there.",
          "replyBn": "ওটা ওখানে।",
          "tip": "জানতে চেষ্টা করুন।"
        }
      ]
    },
    {
      "boss": "Is this brick okay?",
      "bn": "এই ইট কি ঠিক আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. It is broken. I will not use it.",
          "reply": "Good. Take another.",
          "replyBn": "ভালো। আরেকটা নাও।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I think so.",
          "reply": "Check again.",
          "replyBn": "আবার দেখো।",
          "tip": "আন্দাজ নয়।"
        },
        {
          "stars": 1,
          "en": "Yes.",
          "reply": "Sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "না দেখে বলবেন না।"
        }
      ]
    },
    {
      "boss": "Do we have a level?",
      "bn": "আমাদের কি লেভেল আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. It is in the box. I will bring it.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Maybe.",
          "reply": "Check.",
          "replyBn": "দেখো।",
          "tip": "দেখে বলুন।"
        },
        {
          "stars": 1,
          "en": "No idea.",
          "reply": "Find it.",
          "replyBn": "খুঁজে নাও।",
          "tip": "খুঁজে বলুন।"
        }
      ]
    },
    {
      "boss": "Put the tools back.",
      "bn": "যন্ত্রগুলো ফিরিয়ে রাখো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will put them back in the box.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Later.",
          "reply": "Now.",
          "replyBn": "এখনই।",
          "tip": "এখনই করুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Why not?",
          "replyBn": "কেন না?",
          "tip": "ভদ্রভাবে কারণ বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "ভাঙা ইটে দেয়াল গাঁথা ঠিক।",
      "a": false,
      "why": "আলাদা রাখুন।"
    },
    {
      "q": "\"Brick\" মানে ইট।",
      "a": true,
      "why": "brick = ইট।"
    },
    {
      "q": "লেভেল দিয়ে দেয়াল সোজা আছে কি না দেখা যায়।",
      "a": true,
      "why": "O*NET: লেভেল ও প্লাম্ব।"
    },
    {
      "q": "যন্ত্রের নাম না জানলে আন্দাজ করা ভালো।",
      "a": false,
      "why": "জিজ্ঞেস করুন।"
    },
    {
      "q": "\"Trowel\" মানে কর্নি।",
      "a": true,
      "why": "trowel = কর্নি।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Please give me the trowel.",
        "bn": "আমাকে কর্নিটা দিন, প্লিজ।"
      },
      {
        "en": "I need more bricks.",
        "bn": "আমার আরও ইট দরকার।"
      },
      {
        "en": "This brick is broken.",
        "bn": "এই ইট ভাঙা।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Mixing Mortar & Protecting Your Skin",
    "id": "ms-mortar"
  }
};
