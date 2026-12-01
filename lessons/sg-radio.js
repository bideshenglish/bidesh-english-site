window.LESSON = {
  "id": "sg-radio",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    3,
    4,
    5
  ],
  "ranks": [
    "নতুন গার্ড",
    "দক্ষ গার্ড",
    "ভরসার গার্ড"
  ],
  "who": "সেফটি গার্ড",
  "title": "Radio, Phone & Clear Messages",
  "titleBn": "রেডিও, ফোন ও পরিষ্কার খবর",
  "scene": "রেডিও বা ফোনে ছোট, পরিষ্কার খবর দেওয়া জরুরি। না বুঝলে আবার বলতে বলুন, আন্দাজ নয়।",
  "hook": {
    "en": "Say again, please. I did not understand.",
    "bn": "আবার বলুন, প্লিজ। আমি বুঝিনি।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "This is Gate One. Do you copy?",
      "bn": "এটা গেট ওয়ান। শুনতে পাচ্ছেন?",
      "pr": "দিস ইজ গেট ওয়ান। ডু ইউ কপি?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Say again, please.",
      "bn": "আবার বলুন, প্লিজ।",
      "pr": "সে অ্যাগেইন, প্লিজ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please speak slowly.",
      "bn": "দয়া করে ধীরে বলুন।",
      "pr": "প্লিজ স্পিক স্লোলি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Copy that. I understand.",
      "bn": "বুঝেছি। আমি বুঝতে পেরেছি।",
      "pr": "কপি দ্যাট। আই আন্ডারস্ট্যান্ড।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please stand by. I will check.",
      "bn": "একটু অপেক্ষা করুন। আমি দেখছি।",
      "pr": "প্লিজ স্ট্যান্ড বাই। আই উইল চেক।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How do you spell that?",
      "bn": "এটার বানান কী?",
      "pr": "হাউ ডু ইউ স্পেল দ্যাট?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Come to Gate Two now.",
      "bn": "এখনই দুই নম্বর গেটে এসো।",
      "pr": "কাম টু গেট টু নাউ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Report to the main office.",
      "bn": "মূল অফিসে এসে জানাও।",
      "pr": "রিপোর্ট টু দ্য মেইন অফিস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Check the north door.",
      "bn": "উত্তর দরজাটা দেখো।",
      "pr": "চেক দ্য নর্থ ডোর।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Let me know when you are done.",
      "bn": "শেষ হলে আমাকে জানাও।",
      "pr": "লেট মি নো হোয়েন ইউ আর ডান।"
    }
  ],
  "traps": [
    {
      "title": "Copy, Coffee, Cap",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Copy",
          "note": "বুঝেছি (রেডিওতে)",
          "say": "Copy"
        },
        {
          "en": "Coffee",
          "note": "কফি",
          "say": "Coffee"
        },
        {
          "en": "Cap",
          "note": "টুপি",
          "say": "Cap"
        }
      ],
      "tip": "রেডিওতে \"Copy\" মানে বুঝেছি।"
    },
    {
      "title": "Spell, Smell, Spill",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Spell",
          "note": "বানান করা",
          "say": "Spell"
        },
        {
          "en": "Smell",
          "note": "গন্ধ",
          "say": "Smell"
        },
        {
          "en": "Spill",
          "note": "ছলকে পড়া",
          "say": "Spill"
        }
      ],
      "tip": "\"How do you spell that?\" মানে বানান কী?"
    },
    {
      "title": "North, Nose, Worth",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "North",
          "note": "উত্তর",
          "say": "North"
        },
        {
          "en": "Nose",
          "note": "নাক",
          "say": "Nose"
        },
        {
          "en": "Worth",
          "note": "মূল্য",
          "say": "Worth"
        }
      ],
      "tip": "\"north\" মানে উত্তর।"
    }
  ],
  "listening": [
    {
      "say": "Come to Gate Two now.",
      "options": [
        {
          "t": "এখনই দুই নম্বর গেটে এসো",
          "ok": true
        },
        {
          "t": "দুই নম্বর গেট বন্ধ করো",
          "ok": false
        },
        {
          "t": "কাল আসো",
          "ok": false
        }
      ],
      "why": "now মানে এখনই।"
    },
    {
      "say": "Report to the main office.",
      "options": [
        {
          "t": "মূল অফিসে এসে জানাও",
          "ok": true
        },
        {
          "t": "বাড়ি যাও",
          "ok": false
        },
        {
          "t": "গেটে থাকো",
          "ok": false
        }
      ],
      "why": "report to মানে এসে জানানো।"
    },
    {
      "say": "Check the north door.",
      "options": [
        {
          "t": "উত্তর দরজাটা দেখো",
          "ok": true
        },
        {
          "t": "দক্ষিণ দরজা বন্ধ করো",
          "ok": false
        },
        {
          "t": "দরজা ভাঙো",
          "ok": false
        }
      ],
      "why": "north মানে উত্তর।"
    },
    {
      "say": "Let me know when you are done.",
      "options": [
        {
          "t": "শেষ হলে আমাকে জানাও",
          "ok": true
        },
        {
          "t": "এখনই চলে যাও",
          "ok": false
        },
        {
          "t": "আর কাজ করো না",
          "ok": false
        }
      ],
      "why": "done মানে শেষ।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"আবার বলুন\" (ইংরেজিতে লিখুন)",
      "answers": [
        "say again",
        "repeat"
      ],
      "show": "Say again",
      "why": "Say again = আবার বলুন।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Please speak slowly.",
      "answers": [
        "please speak slowly"
      ],
      "show": "Please speak slowly.",
      "why": "slowly = ধীরে।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "How do you ___ that?",
      "answers": [
        "spell"
      ],
      "show": "spell",
      "why": "spell = বানান করা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "রেডিওতে নির্দেশ এলো, আপনি পুরো বোঝেননি। কোন ক্রমে?",
      "steps": [
        {
          "en": "Do not guess",
          "bn": "আন্দাজ করবেন না"
        },
        {
          "en": "Say: Say again, please",
          "bn": "বলুন: আবার বলুন, প্লিজ"
        },
        {
          "en": "Repeat what you heard",
          "bn": "যা শুনেছেন তা আবার বলুন"
        },
        {
          "en": "Then act",
          "bn": "তারপর কাজ করুন"
        }
      ],
      "why": "ভুল বুঝে কাজ করার চেয়ে আবার জিজ্ঞেস করা ভালো।"
    },
    {
      "ask": "নাম বা নম্বর রেডিওতে জানাতে হবে। কী করবেন?",
      "steps": [
        {
          "en": "Speak slowly",
          "bn": "ধীরে বলুন"
        },
        {
          "en": "Say each number clearly",
          "bn": "প্রতিটি সংখ্যা আলাদা করে বলুন"
        },
        {
          "en": "Spell the name",
          "bn": "নামের বানান বলুন"
        },
        {
          "en": "Ask: Did you copy?",
          "bn": "জিজ্ঞেস করুন: বুঝেছেন?"
        }
      ],
      "why": "ধীরে ও পরিষ্কার বললে ভুল কম হয়।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "রেডিওর কথা অস্পষ্ট ছিল, \"হ্যাঁ\" বলে দিলেন।",
      "options": [
        {
          "t": "I say yes. (হ্যাঁ বলি)",
          "ok": true
        },
        {
          "t": "I say: Say again, please. (আবার বলতে বলি)",
          "ok": false
        },
        {
          "t": "I repeat what I heard. (যা শুনলাম বলি)",
          "ok": false
        }
      ],
      "why": "না বুঝে \"yes\" ভুল কাজ করায়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "খবর দেওয়ার সময় খুব তাড়াতাড়ি বলছেন।",
      "options": [
        {
          "t": "I speak fast. (তাড়াতাড়ি বলি)",
          "ok": true
        },
        {
          "t": "I speak slowly and clearly. (ধীরে পরিষ্কার বলি)",
          "ok": false
        },
        {
          "t": "I say it short. (ছোট করে বলি)",
          "ok": false
        }
      ],
      "why": "ধীরে বললে বোঝা যায়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "নামের বানান জানেন না।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I ask: How do you spell that? (বানান জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I ask him to write it. (লিখে দিতে বলি)",
          "ok": false
        }
      ],
      "why": "আন্দাজ নয়।"
    }
  ],
  "speak": [
    1,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "Gate One, do you copy?",
      "bn": "গেট ওয়ান, শুনতে পাচ্ছেন?",
      "choices": [
        {
          "stars": 3,
          "en": "Copy. This is Gate One. I can hear you.",
          "reply": "Good. Check the north door.",
          "replyBn": "ভালো। উত্তর দরজা দেখো।",
          "tip": "দারুণ! পরিষ্কার উত্তর।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "\"Copy\" বলুন।"
        },
        {
          "stars": 1,
          "en": "What?",
          "reply": "Do you copy?",
          "replyBn": "শুনতে পাচ্ছ?",
          "tip": "\"Say again, please\" বলুন।"
        }
      ]
    },
    {
      "boss": "Check the north door and report.",
      "bn": "উত্তর দরজা দেখে জানাও।",
      "choices": [
        {
          "stars": 3,
          "en": "Copy. I will check the north door and report.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! আবার বলে নিশ্চিত করেছেন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Report fast.",
          "replyBn": "তাড়াতাড়ি জানাও।",
          "tip": "কাজটা আবার বলুন।"
        },
        {
          "stars": 1,
          "en": "Which door?",
          "reply": "North.",
          "replyBn": "উত্তর।",
          "tip": "আবার শুনে নিন।"
        }
      ]
    },
    {
      "boss": "Spell your name for the log.",
      "bn": "খাতার জন্য তোমার নামের বানান বলো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will spell it slowly.",
          "reply": "Go ahead.",
          "replyBn": "বলো।",
          "tip": "দারুণ! ধীরে বলবেন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Go.",
          "replyBn": "বলো।",
          "tip": "ধীরে ও পরিষ্কার বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Why?",
          "replyBn": "কেন?",
          "tip": "ভদ্রভাবে করুন।"
        }
      ]
    },
    {
      "boss": "Did you understand?",
      "bn": "তুমি কি বুঝেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Not fully, sir. Say again, please.",
          "reply": "Okay. Listen.",
          "replyBn": "ঠিক আছে। শোনো।",
          "tip": "দারুণ! সৎ থেকেছেন।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "না বুঝে \"yes\" বলবেন না।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Ask me.",
          "replyBn": "আমাকে জিজ্ঞেস করো।",
          "tip": "\"Say again, please\" বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "না বুঝলে \"yes\" বলে দেওয়া ভালো।",
      "a": false,
      "why": "আবার বলতে বলুন।"
    },
    {
      "q": "\"Copy\" রেডিওতে মানে বুঝেছি।",
      "a": true,
      "why": "copy = বুঝেছি।"
    },
    {
      "q": "ধীরে ও পরিষ্কার বললে ভুল কমে।",
      "a": true,
      "why": "সংখ্যা আলাদা করে বলুন।"
    },
    {
      "q": "\"Say again\" বলা অভদ্রতা।",
      "a": false,
      "why": "এটা সঠিক পেশাদার কথা।"
    },
    {
      "q": "Ontario সিলেবাস: সক্রিয় শোনা ও নোট নেওয়া গার্ডের দক্ষতা।",
      "a": true,
      "why": "সূত্র: Ontario।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Say again, please.",
        "bn": "আবার বলুন, প্লিজ।"
      },
      {
        "en": "Please speak slowly.",
        "bn": "দয়া করে ধীরে বলুন।"
      },
      {
        "en": "How do you spell that?",
        "bn": "এটার বানান কী?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কোম্পানি ও সাইটের নিয়ম এবং সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Difficult People & Saying No Politely",
    "id": "sg-people"
  }
};
