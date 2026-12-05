window.LESSON = {
  "id": "pt-tools",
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
    "নতুন পেইন্টার",
    "দক্ষ পেইন্টার",
    "ভরসার পেইন্টার"
  ],
  "who": "পেইন্টার",
  "title": "Paint, Brushes, Rollers & Tools",
  "titleBn": "রং, ব্রাশ, রোলার ও যন্ত্র",
  "scene": "O*NET: পেইন্টার ব্রাশ, রোলার, পুটি নাইফ, স্ক্র্যাপার, স্যান্ডপেপার, কল্কিং গান ও স্প্রে গান ব্যবহার করে। আগে নাম জানুন।",
  "hook": {
    "en": "Bring the brush and the roller.",
    "bn": "ব্রাশ আর রোলার আনো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "I need a bigger brush.",
      "bn": "আমার আরও বড় ব্রাশ লাগবে।",
      "pr": "আই নিড আ বিগার ব্রাশ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the roller?",
      "bn": "রোলার কোথায়?",
      "pr": "হোয়ার ইজ দ্য রোলার?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please give me the putty knife.",
      "bn": "পুটি নাইফটা দিন।",
      "pr": "প্লিজ গিভ মি দ্য পুটি নাইফ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The brush is hard. It is dry.",
      "bn": "ব্রাশ শক্ত হয়ে গেছে। শুকিয়ে গেছে।",
      "pr": "দ্য ব্রাশ ইজ হার্ড। ইট ইজ ড্রাই।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need sandpaper.",
      "bn": "আমার স্যান্ডপেপার লাগবে।",
      "pr": "আই নিড স্যান্ডপেপার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the paint tray?",
      "bn": "রঙের ট্রে কোথায়?",
      "pr": "হোয়ার ইজ দ্য পেইন্ট ট্রে?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Bring the brush and the roller.",
      "bn": "ব্রাশ আর রোলার আনো।",
      "pr": "ব্রিং দ্য ব্রাশ অ্যান্ড দ্য রোলার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Use the small brush for the corners.",
      "bn": "কোণের জন্য ছোট ব্রাশ ব্যবহার করো।",
      "pr": "ইউজ দ্য স্মল ব্রাশ ফর দ্য কর্নারস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the lid back on the tin.",
      "bn": "টিনের ঢাকনা আবার লাগাও।",
      "pr": "পুট দ্য লিড ব্যাক অন দ্য টিন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Clean the tools after work.",
      "bn": "কাজের পর যন্ত্র পরিষ্কার করো।",
      "pr": "ক্লিন দ্য টুলস আফটার ওয়ার্ক।"
    }
  ],
  "traps": [
    {
      "title": "Brush, Crush, Bush",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Brush",
          "note": "ব্রাশ",
          "say": "Brush"
        },
        {
          "en": "Crush",
          "note": "পিষে ফেলা",
          "say": "Crush"
        },
        {
          "en": "Bush",
          "note": "ঝোপ",
          "say": "Bush"
        }
      ],
      "tip": "\"a brush\" মানে ব্রাশ।"
    },
    {
      "title": "Roller, Rolling, Ruler",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Roller",
          "note": "রোলার",
          "say": "Roller"
        },
        {
          "en": "Rolling",
          "note": "গড়ানো",
          "say": "Rolling"
        },
        {
          "en": "Ruler",
          "note": "স্কেল",
          "say": "Ruler"
        }
      ],
      "tip": "\"a roller\" মানে দেয়ালে রং লাগানোর রোলার।"
    },
    {
      "title": "Tin, Ten, Thin",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Tin",
          "note": "টিন",
          "say": "Tin"
        },
        {
          "en": "Ten",
          "note": "দশ",
          "say": "Ten"
        },
        {
          "en": "Thin",
          "note": "পাতলা",
          "say": "Thin"
        }
      ],
      "tip": "\"a tin\" মানে রঙের টিন।"
    }
  ],
  "listening": [
    {
      "say": "Bring the brush and the roller.",
      "options": [
        {
          "t": "ব্রাশ আর রোলার আনো",
          "ok": true
        },
        {
          "t": "ব্রাশ ফেলে দাও",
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
      "say": "Use the small brush for the corners.",
      "options": [
        {
          "t": "কোণের জন্য ছোট ব্রাশ ব্যবহার করো",
          "ok": true
        },
        {
          "t": "বড় ব্রাশ ফেলো",
          "ok": false
        },
        {
          "t": "কোণ বাদ দাও",
          "ok": false
        }
      ],
      "why": "corners মানে কোণ।"
    },
    {
      "say": "Put the lid back on the tin.",
      "options": [
        {
          "t": "টিনের ঢাকনা আবার লাগাও",
          "ok": true
        },
        {
          "t": "ঢাকনা খুলে রাখো",
          "ok": false
        },
        {
          "t": "টিন উল্টে দাও",
          "ok": false
        }
      ],
      "why": "lid মানে ঢাকনা।"
    },
    {
      "say": "Clean the tools after work.",
      "options": [
        {
          "t": "কাজের পর যন্ত্র পরিষ্কার করো",
          "ok": true
        },
        {
          "t": "যন্ত্র নোংরা রাখো",
          "ok": false
        },
        {
          "t": "যন্ত্র ফেলে দাও",
          "ok": false
        }
      ],
      "why": "after মানে পরে।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ব্রাশ\" (ইংরেজিতে লিখুন)",
      "answers": [
        "brush"
      ],
      "show": "Brush",
      "why": "Brush = ব্রাশ।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "I need sandpaper.",
      "answers": [
        "i need sandpaper"
      ],
      "show": "I need sandpaper.",
      "why": "sandpaper = স্যান্ডপেপার।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Put the ___ back on the tin.",
      "answers": [
        "lid"
      ],
      "show": "lid",
      "why": "lid = ঢাকনা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "কাজ শেষে যন্ত্রের ধাপ কোন ক্রমে?",
      "steps": [
        {
          "en": "Finish painting",
          "bn": "রং করা শেষ করুন"
        },
        {
          "en": "Put the lid on the tin",
          "bn": "টিনে ঢাকনা দিন"
        },
        {
          "en": "Clean the brush and roller",
          "bn": "ব্রাশ ও রোলার পরিষ্কার করুন"
        },
        {
          "en": "Put the tools in place",
          "bn": "যন্ত্র জায়গামতো রাখুন"
        }
      ],
      "why": "O*NET: যন্ত্র পরিষ্কার করা কাজের অংশ।"
    },
    {
      "ask": "ব্রাশ শুকিয়ে শক্ত। কী করবেন?",
      "steps": [
        {
          "en": "Do not use it",
          "bn": "ব্যবহার করবেন না"
        },
        {
          "en": "Tell the foreman",
          "bn": "ফোরম্যানকে জানান"
        },
        {
          "en": "Ask for a new one",
          "bn": "নতুন চান"
        },
        {
          "en": "Start again",
          "bn": "আবার শুরু করুন"
        }
      ],
      "why": "শক্ত ব্রাশে দাগ পড়ে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "টিনের ঢাকনা খোলা, কাজ শেষ।",
      "options": [
        {
          "t": "I leave it. (রেখে যাই)",
          "ok": true
        },
        {
          "t": "I close the lid. (ঢাকনা লাগাই)",
          "ok": false
        },
        {
          "t": "I put it away. (জায়গায় রাখি)",
          "ok": false
        }
      ],
      "why": "খোলা টিনে রং শুকায় ও গন্ধ ছড়ায়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ব্রাশ ধোওয়া হয়নি, ছুটির সময়।",
      "options": [
        {
          "t": "I leave it. (রেখে যাই)",
          "ok": true
        },
        {
          "t": "I clean it. (ধুই)",
          "ok": false
        },
        {
          "t": "I ask how. (কীভাবে জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "ধোওয়া না হলে ব্রাশ নষ্ট।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ছোট কোণে বড় রোলার চালাতে চান।",
      "options": [
        {
          "t": "I use the roller. (রোলার চালাই)",
          "ok": true
        },
        {
          "t": "I use a small brush. (ছোট ব্রাশ নিই)",
          "ok": false
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "কোণে ছোট ব্রাশ ঠিক।"
    }
  ],
  "speak": [
    0,
    1,
    2
  ],
  "dialogue": [
    {
      "boss": "Where is the roller?",
      "bn": "রোলার কোথায়?",
      "choices": [
        {
          "stars": 3,
          "en": "It is here, sir. I will bring a tray too.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Not sure.",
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
      "boss": "Why is the brush hard?",
      "bn": "ব্রাশ শক্ত কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "I did not clean it, sir. Sorry. I will get a new one.",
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
          "en": "Not mine.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Close the tin.",
      "bn": "টিন বন্ধ করো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will put the lid on now.",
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
    },
    {
      "boss": "What do you need?",
      "bn": "তোমার কী লাগবে?",
      "choices": [
        {
          "stars": 3,
          "en": "I need sandpaper and a small brush, sir.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Some tools.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Everything.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "কাজ শেষে টিন খোলা রাখা ঠিক।",
      "a": false,
      "why": "ঢাকনা লাগান।"
    },
    {
      "q": "\"Brush\" মানে ব্রাশ।",
      "a": true,
      "why": "brush।"
    },
    {
      "q": "O*NET: ব্রাশ, রোলার ও স্ক্র্যাপার পেইন্টারের যন্ত্র।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "কাজের পর যন্ত্র পরিষ্কার করা উচিত।",
      "a": true,
      "why": "O*NET: কাজের অংশ।"
    },
    {
      "q": "শক্ত ব্রাশ দিয়েও ভালো কাজ হয়।",
      "a": false,
      "why": "নতুন চান।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "I need a bigger brush.",
        "bn": "আমার আরও বড় ব্রাশ লাগবে।"
      },
      {
        "en": "Where is the roller?",
        "bn": "রোলার কোথায়?"
      },
      {
        "en": "I need sandpaper.",
        "bn": "আমার স্যান্ডপেপার লাগবে।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Work Orders, Colours & Quantities",
    "id": "pt-order"
  }
};
