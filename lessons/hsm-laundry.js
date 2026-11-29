window.LESSON = {
  "id": "hsm-laundry",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    6,
    8,
    9
  ],
  "ranks": [
    "নতুন গৃহকর্মী",
    "দক্ষ গৃহকর্মী",
    "ভরসার গৃহকর্মী"
  ],
  "who": "গৃহকর্মী",
  "title": "Laundry & Ironing",
  "titleBn": "কাপড় ধোয়া ও ইস্ত্রি",
  "scene": "কোন কাপড় কীভাবে ধোবেন, ইস্ত্রি কীভাবে করবেন, ভুল হলে কী বলবেন, সবই এখানে।",
  "hook": {
    "en": "Please do not iron this. Wash it gently.",
    "bn": "এটা ইস্ত্রি করো না। আস্তে ধোও।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Which clothes should I wash?",
      "bn": "কোন কাপড় ধোব?",
      "pr": "হুইচ ক্লোদস শুড আই ওয়াশ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can I wash this with the others?",
      "bn": "এটা কি অন্যগুলোর সাথে ধোয়া যায়?",
      "pr": "ক্যান আই ওয়াশ দিস উইথ দ্য আদারস?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How hot should the water be?",
      "bn": "পানি কত গরম হবে?",
      "pr": "হাউ হট শুড দ্য ওয়াটার বি?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I am sorry. The shirt has a mark.",
      "bn": "দুঃখিত। শার্টে দাগ পড়েছে।",
      "pr": "আই অ্যাম সরি। দ্য শার্ট হ্যাজ আ মার্ক।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please check the iron.",
      "bn": "দয়া করে ইস্ত্রি দেখে নিন।",
      "pr": "প্লিজ চেক দ্য আয়রন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where should I hang these?",
      "bn": "এগুলো কোথায় ঝুলাব?",
      "pr": "হোয়্যার শুড আই হ্যাং দিজ?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Separate the white and dark clothes.",
      "bn": "সাদা আর গাঢ় কাপড় আলাদা করো।",
      "pr": "সেপারেট দ্য হোয়াইট অ্যান্ড ডার্ক ক্লোদস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wash this by hand.",
      "bn": "এটা হাতে ধোও।",
      "pr": "ওয়াশ দিস বাই হ্যান্ড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not iron this one.",
      "bn": "এটা ইস্ত্রি করো না।",
      "pr": "ডু নট আয়রন দিস ওয়ান।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Unplug the iron when you finish.",
      "bn": "শেষে ইস্ত্রির প্লাগ খুলে রাখো।",
      "pr": "আনপ্লাগ দ্য আয়রন হোয়েন ইউ ফিনিশ।"
    }
  ],
  "traps": [
    {
      "title": "Wash, Watch, Wish",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Wash",
          "note": "ধোয়া",
          "say": "Wash"
        },
        {
          "en": "Watch",
          "note": "দেখা, ঘড়ি",
          "say": "Watch"
        },
        {
          "en": "Wish",
          "note": "ইচ্ছা",
          "say": "Wish"
        }
      ],
      "tip": "\"Wash the clothes\" মানে কাপড় ধোও।"
    },
    {
      "title": "Iron, Ion, Line",
      "intro": "শুনতে অন্যরকম।",
      "items": [
        {
          "en": "Iron",
          "note": "ইস্ত্রি, লোহা",
          "say": "Iron"
        },
        {
          "en": "Ion",
          "note": "আয়ন",
          "say": "Ion"
        },
        {
          "en": "Line",
          "note": "দড়ি, লাইন",
          "say": "Line"
        }
      ],
      "tip": "Iron উচ্চারণ \"আয়রন\"।"
    },
    {
      "title": "Hang, Hand, Hung",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Hang",
          "note": "ঝুলানো",
          "say": "Hang"
        },
        {
          "en": "Hand",
          "note": "হাত",
          "say": "Hand"
        },
        {
          "en": "Hung",
          "note": "ঝুলিয়েছে",
          "say": "Hung"
        }
      ],
      "tip": "\"Hang the clothes\" মানে কাপড় ঝুলাও।"
    }
  ],
  "listening": [
    {
      "say": "Separate the white and dark clothes.",
      "options": [
        {
          "t": "সাদা আর গাঢ় কাপড় আলাদা করো",
          "ok": true
        },
        {
          "t": "সব কাপড় মেশাও",
          "ok": false
        },
        {
          "t": "কাপড় ফেলে দাও",
          "ok": false
        }
      ],
      "why": "separate মানে আলাদা করা।"
    },
    {
      "say": "Wash this by hand.",
      "options": [
        {
          "t": "এটা হাতে ধোও",
          "ok": true
        },
        {
          "t": "এটা মেশিনে ধোও",
          "ok": false
        },
        {
          "t": "এটা ফেলে দাও",
          "ok": false
        }
      ],
      "why": "by hand মানে হাতে।"
    },
    {
      "say": "Do not iron this one.",
      "options": [
        {
          "t": "এটা ইস্ত্রি করো না",
          "ok": true
        },
        {
          "t": "এটা ইস্ত্রি করো",
          "ok": false
        },
        {
          "t": "এটা ধুয়ে ফেলো",
          "ok": false
        }
      ],
      "why": "do not iron মানে ইস্ত্রি করবে না।"
    },
    {
      "say": "Unplug the iron when you finish.",
      "options": [
        {
          "t": "শেষে ইস্ত্রির প্লাগ খুলে রাখো",
          "ok": true
        },
        {
          "t": "ইস্ত্রি চালু রাখো",
          "ok": false
        },
        {
          "t": "ইস্ত্রি ধুয়ে দাও",
          "ok": false
        }
      ],
      "why": "unplug মানে প্লাগ খোলা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ইস্ত্রি\" (ইংরেজিতে লিখুন)",
      "answers": [
        "iron",
        "ironing"
      ],
      "show": "Iron",
      "why": "Iron = ইস্ত্রি বা ইস্ত্রি করা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Do not iron this one.",
      "answers": [
        "do not iron this one"
      ],
      "show": "Do not iron this one.",
      "why": "iron = ইস্ত্রি করা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "___ the iron when you finish.",
      "answers": [
        "unplug"
      ],
      "show": "unplug",
      "why": "unplug = প্লাগ খোলা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "কাপড় ধুতে হবে। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Separate the clothes",
          "bn": "কাপড় আলাদা করুন"
        },
        {
          "en": "Wash",
          "bn": "ধুন"
        },
        {
          "en": "Hang to dry",
          "bn": "শুকাতে ঝুলান"
        },
        {
          "en": "Fold and put away",
          "bn": "ভাঁজ করে রাখুন"
        }
      ],
      "why": "সাদা আর গাঢ় কাপড় আলাদা না করলে রং লেগে যায়।"
    },
    {
      "ask": "ইস্ত্রি করবেন। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Check the cord and the plug",
          "bn": "তার ও প্লাগ দেখুন"
        },
        {
          "en": "Iron carefully",
          "bn": "সাবধানে ইস্ত্রি করুন"
        },
        {
          "en": "Turn off the iron",
          "bn": "ইস্ত্রি বন্ধ করুন"
        },
        {
          "en": "Unplug it",
          "bn": "প্লাগ খুলে রাখুন"
        }
      ],
      "why": "গৃহকর্মী গাইড: ছেঁড়া তারের যন্ত্র ব্যবহার করবেন না।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "ইস্ত্রির তার ছেঁড়া।",
      "options": [
        {
          "t": "I use it anyway. (তবুও ব্যবহার করি)",
          "ok": true
        },
        {
          "t": "I tell madam. (ম্যাডামকে বলি)",
          "ok": false
        },
        {
          "t": "I do not use it. (ব্যবহার করি না)",
          "ok": false
        }
      ],
      "why": "ছেঁড়া তারে শক বা আগুন লাগতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ইস্ত্রি চালু রেখে অন্য ঘরে যাচ্ছেন।",
      "options": [
        {
          "t": "I leave it on. (চালু রেখে যাই)",
          "ok": true
        },
        {
          "t": "I turn it off first. (আগে বন্ধ করি)",
          "ok": false
        },
        {
          "t": "I unplug it. (প্লাগ খুলি)",
          "ok": false
        }
      ],
      "why": "চালু ইস্ত্রি ফেলে গেলে আগুন লাগতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "শার্টে দাগ পড়ে গেছে।",
      "options": [
        {
          "t": "I hide it. (লুকাই)",
          "ok": true
        },
        {
          "t": "I tell madam. (ম্যাডামকে বলি)",
          "ok": false
        },
        {
          "t": "I say sorry. (দুঃখিত বলি)",
          "ok": false
        }
      ],
      "why": "লুকালে সমস্যা বাড়ে।"
    }
  ],
  "speak": [
    0,
    3,
    9
  ],
  "dialogue": [
    {
      "boss": "Please wash these clothes. Separate the white ones.",
      "bn": "এই কাপড় ধোও। সাদাগুলো আলাদা করো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, madam. Can I wash the dark ones together?",
          "reply": "Yes.",
          "replyBn": "হ্যাঁ।",
          "tip": "দারুণ! বুঝে নিয়ে প্রশ্ন করলেন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Go.",
          "replyBn": "যাও।",
          "tip": "প্রশ্ন করে নিশ্চিত হোন।"
        },
        {
          "stars": 1,
          "en": "All together?",
          "reply": "No!",
          "replyBn": "না!",
          "tip": "\"separate\" শব্দটা মন দিয়ে শুনুন।"
        }
      ]
    },
    {
      "boss": "This shirt has a mark. What happened?",
      "bn": "এই শার্টে দাগ। কী হয়েছে?",
      "choices": [
        {
          "stars": 3,
          "en": "I am sorry, madam. The iron was too hot. I will be more careful.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! স্বীকার ও প্রতিশ্রুতি।"
        },
        {
          "stars": 2,
          "en": "It was like that.",
          "reply": "I don't think so.",
          "replyBn": "আমার মনে হয় না।",
          "tip": "দোষ দেবেন না।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Please tell me.",
          "replyBn": "আমাকে বলো।",
          "tip": "সৎ উত্তর দিন।"
        }
      ]
    },
    {
      "boss": "Is the iron off?",
      "bn": "ইস্ত্রি কি বন্ধ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, madam. I turned it off and unplugged it.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! বন্ধ ও প্লাগ খোলা দুটোই।"
        },
        {
          "stars": 2,
          "en": "I think so.",
          "reply": "Check.",
          "replyBn": "দেখো।",
          "tip": "না দেখে বলবেন না।"
        },
        {
          "stars": 1,
          "en": "Not yet.",
          "reply": "Go now!",
          "replyBn": "এখনই যাও!",
          "tip": "আগে বন্ধ করে আসুন।"
        }
      ]
    },
    {
      "boss": "Where are the clean clothes?",
      "bn": "পরিষ্কার কাপড় কোথায়?",
      "choices": [
        {
          "stars": 3,
          "en": "They are on the line, madam. I will bring them in ten minutes.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! জায়গা ও সময়।"
        },
        {
          "stars": 2,
          "en": "Outside.",
          "reply": "Where?",
          "replyBn": "কোথায়?",
          "tip": "জায়গা স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "I forgot.",
          "reply": "Go and check.",
          "replyBn": "গিয়ে দেখো।",
          "tip": "সঙ্গে সঙ্গে দেখে আসুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "ইস্ত্রি শেষে প্লাগ খুলে রাখা উচিত।",
      "a": true,
      "why": "আগুন ও শকের ঝুঁকি কমে।"
    },
    {
      "q": "ছেঁড়া তারের যন্ত্র ব্যবহার করা যায়।",
      "a": false,
      "why": "গৃহকর্মী গাইড: ছেঁড়া তারের যন্ত্র ব্যবহার করবেন না।"
    },
    {
      "q": "সাদা আর গাঢ় কাপড় আলাদা করে ধুতে হয়।",
      "a": true,
      "why": "রং লাগা এড়াতে।"
    },
    {
      "q": "কাপড়ে দাগ পড়লে লুকানো ভালো।",
      "a": false,
      "why": "বলে দিন।"
    },
    {
      "q": "\"Iron\" মানে ইস্ত্রি।",
      "a": true,
      "why": "iron = ইস্ত্রি।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Can I wash this with the others?",
        "bn": "এটা কি অন্যগুলোর সাথে ধোয়া যায়?"
      },
      {
        "en": "How hot should the water be?",
        "bn": "পানি কত গরম হবে?"
      },
      {
        "en": "Please check the iron.",
        "bn": "দয়া করে ইস্ত্রি দেখে নিন।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার চাকরির চুক্তি, পরিবারের নিয়ম ও দেশের আইন সবার আগে।"
  },
  "next": {
    "title": "Cleaning Safely at Home",
    "id": "hsm-cleansafe"
  }
};
