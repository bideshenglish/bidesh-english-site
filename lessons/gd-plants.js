window.LESSON = {
  "id": "gd-plants",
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
    "নতুন গার্ডেনার",
    "দক্ষ গার্ডেনার",
    "ভরসার গার্ডেনার"
  ],
  "who": "গার্ডেনার",
  "title": "Plants, Soil, Watering & Planting",
  "titleBn": "গাছ, মাটি, পানি দেওয়া ও লাগানো",
  "scene": "O*NET: ঘাস, গাছ, ঝোপ লাগানো ও পরিচর্যা, আবর্জনা সরানো গার্ডেনারের কাজ। কোন গাছে কতটা পানি, কোথায় লাগাবেন, ক্লায়েন্টকে জিজ্ঞেস করে নিন।",
  "hook": {
    "en": "Where do you want this plant?",
    "bn": "এই গাছ কোথায় লাগাব?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Where do you want this plant?",
      "bn": "এই গাছ কোথায় চান?",
      "pr": "হোয়ার ডু ইউ ওয়ান্ট দিস প্ল্যান্ট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How often should I water it?",
      "bn": "কতবার পানি দেব?",
      "pr": "হাউ অফেন শুড আই ওয়াটার ইট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Does it need sun or shade?",
      "bn": "এতে রোদ লাগবে না ছায়া?",
      "pr": "ডাজ ইট নিড সান অর শেড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The soil is very dry.",
      "bn": "মাটি খুব শুকনো।",
      "pr": "দ্য সয়েল ইজ ভেরি ড্রাই।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "This plant is sick.",
      "bn": "এই গাছ অসুস্থ।",
      "pr": "দিস প্ল্যান্ট ইজ সিক।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I dug a hole for the plant.",
      "bn": "আমি গাছের জন্য গর্ত খুঁড়েছি।",
      "pr": "আই ডাগ আ হোল ফর দ্য প্ল্যান্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Water the plants in the early morning.",
      "bn": "সকালের দিকে গাছে পানি দিন।",
      "pr": "ওয়াটার দ্য প্ল্যান্টস ইন দ্য আর্লি মর্নিং।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Pull out the weeds.",
      "bn": "আগাছা তুলে ফেলুন।",
      "pr": "পুল আউট দ্য উইডস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not water too much.",
      "bn": "বেশি পানি দেবেন না।",
      "pr": "ডু নট ওয়াটার টু মাচ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the dead leaves in the compost.",
      "bn": "শুকনো পাতা কম্পোস্টে ফেলুন।",
      "pr": "পুট দ্য ডেড লিভস ইন দ্য কম্পোস্ট।"
    }
  ],
  "traps": [
    {
      "title": "Plant, Plan, Plane",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Plant",
          "note": "গাছ",
          "say": "Plant"
        },
        {
          "en": "Plan",
          "note": "পরিকল্পনা",
          "say": "Plan"
        },
        {
          "en": "Plane",
          "note": "উড়োজাহাজ",
          "say": "Plane"
        }
      ],
      "tip": "\"a plant\" মানে গাছ।"
    },
    {
      "title": "Soil, Soul, Sail",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Soil",
          "note": "মাটি",
          "say": "Soil"
        },
        {
          "en": "Soul",
          "note": "আত্মা",
          "say": "Soul"
        },
        {
          "en": "Sail",
          "note": "পাল",
          "say": "Sail"
        }
      ],
      "tip": "\"soil\" মানে মাটি।"
    },
    {
      "title": "Weed, Wheat, Week",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Weed",
          "note": "আগাছা",
          "say": "Weed"
        },
        {
          "en": "Wheat",
          "note": "গম",
          "say": "Wheat"
        },
        {
          "en": "Week",
          "note": "সপ্তাহ",
          "say": "Week"
        }
      ],
      "tip": "\"a weed\" মানে আগাছা।"
    }
  ],
  "listening": [
    {
      "say": "How often should I water it?",
      "options": [
        {
          "t": "কতবার পানি দেব",
          "ok": true
        },
        {
          "t": "কোথায় রোদ",
          "ok": false
        },
        {
          "t": "কেন ছায়া",
          "ok": false
        }
      ],
      "why": "water মানে পানি দেওয়া।"
    },
    {
      "say": "The soil is very dry.",
      "options": [
        {
          "t": "মাটি খুব শুকনো",
          "ok": true
        },
        {
          "t": "মাটি খুব ভেজা",
          "ok": false
        },
        {
          "t": "মাটি লাল",
          "ok": false
        }
      ],
      "why": "dry মানে শুকনো।"
    },
    {
      "say": "Pull out the weeds.",
      "options": [
        {
          "t": "আগাছা তুলে ফেলুন",
          "ok": true
        },
        {
          "t": "ফুল তুলে ফেলুন",
          "ok": false
        },
        {
          "t": "গাছ কাটুন",
          "ok": false
        }
      ],
      "why": "weeds মানে আগাছা।"
    },
    {
      "say": "Do not water too much.",
      "options": [
        {
          "t": "বেশি পানি দেবেন না",
          "ok": true
        },
        {
          "t": "আরও পানি দিন",
          "ok": false
        },
        {
          "t": "পানি ফেলুন",
          "ok": false
        }
      ],
      "why": "too much মানে বেশি।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"মাটি\" (ইংরেজিতে লিখুন)",
      "answers": [
        "soil"
      ],
      "show": "Soil",
      "why": "Soil = মাটি।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "How often should I water it?",
      "answers": [
        "how often should i water it"
      ],
      "show": "How often should I water it?",
      "why": "often = কতবার।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Pull out the ___.",
      "answers": [
        "weeds"
      ],
      "show": "weeds",
      "why": "weeds = আগাছা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "নতুন গাছ লাগানোর ধাপ কোন ক্রমে?",
      "steps": [
        {
          "en": "Ask where to plant",
          "bn": "কোথায় লাগাবেন জিজ্ঞেস করুন"
        },
        {
          "en": "Dig the hole",
          "bn": "গর্ত খুঁড়ুন"
        },
        {
          "en": "Put the plant in",
          "bn": "গাছ বসান"
        },
        {
          "en": "Water it",
          "bn": "পানি দিন"
        }
      ],
      "why": "আগে জায়গা ঠিক করুন।"
    },
    {
      "ask": "গাছ অসুস্থ দেখাচ্ছে। কী করবেন?",
      "steps": [
        {
          "en": "Look at the leaves and soil",
          "bn": "পাতা ও মাটি দেখুন"
        },
        {
          "en": "Do not guess",
          "bn": "আন্দাজ করবেন না"
        },
        {
          "en": "Tell the client",
          "bn": "ক্লায়েন্টকে জানান"
        },
        {
          "en": "Ask the supervisor",
          "bn": "সুপারভাইজারকে জিজ্ঞেস করুন"
        }
      ],
      "why": "গাছ হারালে ক্ষতি।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "গাছ কোথায় লাগাবেন জিজ্ঞেস না করেই খুঁড়ছেন।",
      "options": [
        {
          "t": "I dig. (খুঁড়ি)",
          "ok": true
        },
        {
          "t": "I ask first. (আগে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I check pipes. (পাইপ দেখি)",
          "ok": false
        }
      ],
      "why": "মাটির নিচে পাইপ বা তার থাকতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "গাছ শুকনো দেখে অনেক পানি ঢালছেন।",
      "options": [
        {
          "t": "I pour a lot. (অনেক ঢালি)",
          "ok": true
        },
        {
          "t": "I check the soil first. (আগে মাটি দেখি)",
          "ok": false
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "বেশি পানিতে শিকড় পচে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "সব সবুজ জিনিস আগাছা ভেবে তুলছেন।",
      "options": [
        {
          "t": "I pull all. (সব তুলি)",
          "ok": true
        },
        {
          "t": "I ask which is a weed. (কোনটা আগাছা জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I check first. (আগে দেখি)",
          "ok": false
        }
      ],
      "why": "দামি চারা নষ্ট হতে পারে।"
    }
  ],
  "speak": [
    0,
    1,
    4
  ],
  "dialogue": [
    {
      "boss": "Where should we plant it?",
      "bn": "এটা কোথায় লাগাব?",
      "choices": [
        {
          "stars": 3,
          "en": "Near the wall, madam? It gets sun there.",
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
          "en": "Anywhere.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "How much water?",
      "bn": "কতটা পানি?",
      "choices": [
        {
          "stars": 3,
          "en": "I will check the soil first, madam. I do not want too much.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Much.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Little.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "My plant looks sick.",
      "bn": "আমার গাছ অসুস্থ দেখাচ্ছে।",
      "choices": [
        {
          "stars": 3,
          "en": "I see yellow leaves, madam. I will ask my supervisor.",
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
          "en": "Maybe.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Remove all weeds.",
      "bn": "সব আগাছা তোলো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, madam. Please show me which plants to keep.",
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
      "q": "না জিজ্ঞেস করে যেকোনো জায়গায় খোঁড়া ঠিক।",
      "a": false,
      "why": "আগে জিজ্ঞেস করুন।"
    },
    {
      "q": "\"Soil\" মানে মাটি।",
      "a": true,
      "why": "soil।"
    },
    {
      "q": "O*NET: গাছ লাগানো ও পরিচর্যা গার্ডেনারের কাজ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "বেশি পানি সবসময় ভালো।",
      "a": false,
      "why": "মাটি দেখে দিন।"
    },
    {
      "q": "কোন গাছ রাখবেন জেনে নিন।",
      "a": true,
      "why": "ভুল কমে।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Where do you want this plant?",
        "bn": "এই গাছ কোথায় চান?"
      },
      {
        "en": "How often should I water it?",
        "bn": "কতবার পানি দেব?"
      },
      {
        "en": "This plant is sick.",
        "bn": "এই গাছ অসুস্থ।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Chemicals, Labels & Safety Data Sheets",
    "id": "gd-chem"
  }
};
