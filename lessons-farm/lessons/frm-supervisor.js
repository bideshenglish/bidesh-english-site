window.LESSON = {
  "id": "frm-supervisor",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    2,
    4,
    6
  ],
  "ranks": [
    "নতুন কৃষিকর্মী",
    "দক্ষ কৃষিকর্মী",
    "ভরসার কৃষিকর্মী"
  ],
  "who": "কৃষিকর্মী",
  "title": "Supervisor, Hours & Pay",
  "titleBn": "সুপারভাইজার, কাজের সময় ও বেতন",
  "scene": "কাজের সময়, বেতন আর ক্রেট প্রতি দাম নিয়ে ভুল বোঝাবুঝি হলে ক্ষতি আপনারই। ভদ্রভাবে স্পষ্ট জেনে নিতে শিখুন।",
  "hook": {
    "en": "How much do I get for each crate?",
    "bn": "প্রতি ক্রেটে আমি কত পাব?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "What time do I start and finish?",
      "bn": "আমি কটায় শুরু ও শেষ করব?",
      "pr": "হোয়াট টাইম ডু আই স্টার্ট অ্যান্ড ফিনিশ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How much do I get for each crate?",
      "bn": "প্রতি ক্রেটে আমি কত পাব?",
      "pr": "হাউ মাচ ডু আই গেট ফর ইচ ক্রেট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "When is payday?",
      "bn": "বেতনের দিন কবে?",
      "pr": "হোয়েন ইজ পেডে?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "When is my day off?",
      "bn": "আমার ছুটি কবে?",
      "pr": "হোয়েন ইজ মাই ডে অফ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I do not understand. Please say it again.",
      "bn": "আমি বুঝিনি। দয়া করে আবার বলুন।",
      "pr": "আই ডু নট আন্ডারস্ট্যান্ড। প্লিজ সে ইট অ্যাগেইন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can you write it down for me?",
      "bn": "আমার জন্য লিখে দিতে পারেন?",
      "pr": "ক্যান ইউ রাইট ইট ডাউন ফর মি?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "You start at six in the morning.",
      "bn": "তুমি সকাল ছয়টায় শুরু করবে।",
      "pr": "ইউ স্টার্ট অ্যাট সিক্স ইন দ্য মর্নিং।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Lunch break is one hour.",
      "bn": "দুপুরের বিরতি এক ঘণ্টা।",
      "pr": "লাঞ্চ ব্রেক ইজ ওয়ান আওয়ার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "You will get paid at the end of the month.",
      "bn": "মাসের শেষে বেতন পাবে।",
      "pr": "ইউ উইল গেট পেইড অ্যাট দি এন্ড অফ দ্য মান্থ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Come to me if you have a problem.",
      "bn": "সমস্যা হলে আমার কাছে এসো।",
      "pr": "কাম টু মি ইফ ইউ হ্যাভ আ প্রবলেম।"
    }
  ],
  "traps": [
    {
      "title": "Payday, Pay, Play",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Payday",
          "note": "বেতনের দিন",
          "say": "Payday"
        },
        {
          "en": "Pay",
          "note": "বেতন, টাকা দেওয়া",
          "say": "Pay"
        },
        {
          "en": "Play",
          "note": "খেলা",
          "say": "Play"
        }
      ],
      "tip": "\"When is payday?\" মানে বেতন কবে?"
    },
    {
      "title": "Hour, Our, Out",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Hour",
          "note": "ঘণ্টা",
          "say": "Hour"
        },
        {
          "en": "Our",
          "note": "আমাদের",
          "say": "Our"
        },
        {
          "en": "Out",
          "note": "বাইরে",
          "say": "Out"
        }
      ],
      "tip": "\"One hour\" মানে এক ঘণ্টা। H নীরব।"
    },
    {
      "title": "Break, Brake, Brick",
      "intro": "শুনতে এক।",
      "items": [
        {
          "en": "Break",
          "note": "বিরতি",
          "say": "Break"
        },
        {
          "en": "Brake",
          "note": "গাড়ির ব্রেক",
          "say": "Brake"
        },
        {
          "en": "Brick",
          "note": "ইট",
          "say": "Brick"
        }
      ],
      "tip": "\"Lunch break\" মানে দুপুরের বিরতি।"
    }
  ],
  "listening": [
    {
      "say": "You start at six in the morning.",
      "options": [
        {
          "t": "তুমি সকাল ছয়টায় শুরু করবে",
          "ok": true
        },
        {
          "t": "তুমি রাত ছয়টায় শেষ করবে",
          "ok": false
        },
        {
          "t": "তুমি ছয়টায় ঘুমাবে",
          "ok": false
        }
      ],
      "why": "start মানে শুরু।"
    },
    {
      "say": "Lunch break is one hour.",
      "options": [
        {
          "t": "দুপুরের বিরতি এক ঘণ্টা",
          "ok": true
        },
        {
          "t": "দুপুরের কাজ এক ঘণ্টা",
          "ok": false
        },
        {
          "t": "দুপুরে বিরতি নেই",
          "ok": false
        }
      ],
      "why": "break মানে বিরতি।"
    },
    {
      "say": "You will get paid at the end of the month.",
      "options": [
        {
          "t": "মাসের শেষে বেতন পাবে",
          "ok": true
        },
        {
          "t": "বেতন নেই",
          "ok": false
        },
        {
          "t": "বেতন কাল",
          "ok": false
        }
      ],
      "why": "paid মানে বেতন পাওয়া।"
    },
    {
      "say": "Come to me if you have a problem.",
      "options": [
        {
          "t": "সমস্যা হলে আমার কাছে এসো",
          "ok": true
        },
        {
          "t": "সমস্যা হলে চুপ থাকো",
          "ok": false
        },
        {
          "t": "সমস্যা হলে বাড়ি যাও",
          "ok": false
        }
      ],
      "why": "problem মানে সমস্যা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"বেতন\" (ইংরেজিতে লিখুন)",
      "answers": [
        "salary",
        "pay",
        "wage",
        "wages"
      ],
      "show": "Pay",
      "why": "Pay = বেতন বা টাকা দেওয়া।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "When is payday?",
      "answers": [
        "when is payday"
      ],
      "show": "When is payday?",
      "why": "payday = বেতনের দিন।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "How much do I get for each ___?",
      "answers": [
        "crate"
      ],
      "show": "crate",
      "why": "crate = ক্রেট।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "নতুন খামারে কাজ শুরুর আগে কী কী জেনে নেবেন?",
      "steps": [
        {
          "en": "Ask the working hours",
          "bn": "কাজের সময় জিজ্ঞেস করুন"
        },
        {
          "en": "Ask the pay for each crate or day",
          "bn": "ক্রেট বা দিন প্রতি বেতন জিজ্ঞেস করুন"
        },
        {
          "en": "Ask when payday is",
          "bn": "বেতনের দিন জিজ্ঞেস করুন"
        },
        {
          "en": "Ask when the day off is",
          "bn": "ছুটির দিন জিজ্ঞেস করুন"
        }
      ],
      "why": "ভাষা দক্ষতার অভাবে দরকষাকষি কঠিন হয় (ILO)। তাই আগে জেনে নিন।"
    },
    {
      "ask": "সুপারভাইজারের কথা বুঝতে পারেননি। কী করবেন?",
      "steps": [
        {
          "en": "Do not guess",
          "bn": "আন্দাজ করবেন না"
        },
        {
          "en": "Say: I do not understand",
          "bn": "বলুন: আমি বুঝিনি"
        },
        {
          "en": "Say: Please say it again",
          "bn": "বলুন: আবার বলুন"
        },
        {
          "en": "Ask: Can you write it down?",
          "bn": "বলুন: লিখে দিন"
        }
      ],
      "why": "না বুঝে \"yes\" বললে ভুল হয়।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "বেতন কত বুঝতে পারেননি।",
      "options": [
        {
          "t": "I say yes and start. (হ্যাঁ বলে শুরু করি)",
          "ok": true
        },
        {
          "t": "I ask politely. (ভদ্রভাবে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I ask him to write it. (লিখে দিতে বলি)",
          "ok": false
        }
      ],
      "why": "না জেনে শুরু করলে পরে ঝামেলা হয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ক্রেটের সংখ্যা নিয়ে মতভেদ।",
      "options": [
        {
          "t": "I shout. (চিৎকার করি)",
          "ok": true
        },
        {
          "t": "I count again with him. (আবার একসাথে গুনি)",
          "ok": false
        },
        {
          "t": "I ask politely. (ভদ্রভাবে জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "শান্তভাবে মিলিয়ে নিন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "সুপারভাইজার ডাকছেন, আপনি বুঝলেন না।",
      "options": [
        {
          "t": "I pretend to understand. (বোঝার ভান করি)",
          "ok": true
        },
        {
          "t": "I say: Please say it again. (আবার বলতে বলি)",
          "ok": false
        },
        {
          "t": "I say: Can you show me? (দেখাতে বলি)",
          "ok": false
        }
      ],
      "why": "না বুঝে ভান করলে ভুল হয়।"
    }
  ],
  "speak": [
    0,
    1,
    4
  ],
  "dialogue": [
    {
      "boss": "Do you have any questions?",
      "bn": "তোমার কি কোনো প্রশ্ন আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. How much do I get for each crate? And when is payday?",
          "reply": "Twenty cents. End of the month.",
          "replyBn": "বিশ সেন্ট। মাসের শেষে।",
          "tip": "দারুণ! দরকারি দুটো প্রশ্ন।"
        },
        {
          "stars": 2,
          "en": "No.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "বেতন জেনে নিন।"
        },
        {
          "stars": 1,
          "en": "Many.",
          "reply": "Ask one by one.",
          "replyBn": "একটা একটা জিজ্ঞেস করো।",
          "tip": "একে একে জিজ্ঞেস করুন।"
        }
      ]
    },
    {
      "boss": "You start at six tomorrow.",
      "bn": "কাল ছয়টায় শুরু।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Six o'clock. What time do I finish?",
          "reply": "Four in the afternoon.",
          "replyBn": "বিকেল চারটায়।",
          "tip": "দারুণ! সময় দোহরালেন ও শেষের সময় জানলেন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "শেষের সময়ও জানুন।"
        },
        {
          "stars": 1,
          "en": "Too early.",
          "reply": "It is the rule.",
          "replyBn": "এটাই নিয়ম।",
          "tip": "ভদ্রভাবে প্রশ্ন করুন।"
        }
      ]
    },
    {
      "boss": "Did you understand?",
      "bn": "তুমি কি বুঝেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Not fully, sir. Can you say it again, slowly?",
          "reply": "Okay. Listen.",
          "replyBn": "ঠিক আছে। শোনো।",
          "tip": "দারুণ! সৎ উত্তর।"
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
          "reply": "Why?",
          "replyBn": "কেন?",
          "tip": "\"Please say again\" বলুন।"
        }
      ]
    },
    {
      "boss": "Do you have a problem?",
      "bn": "তোমার কি কোনো সমস্যা আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. My pay is late. When do I get my pay?",
          "reply": "I will check. Tomorrow.",
          "replyBn": "আমি দেখছি। কাল।",
          "tip": "দারুণ! ভদ্র ও স্পষ্ট।"
        },
        {
          "stars": 2,
          "en": "A little.",
          "reply": "What?",
          "replyBn": "কী?",
          "tip": "কী সমস্যা বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "সমস্যা থাকলে বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "কাজ শুরুর আগে কাজের সময় ও বেতন জেনে নেওয়া ভালো।",
      "a": true,
      "why": "পরে ঝামেলা কমে।"
    },
    {
      "q": "না বুঝলে \"yes\" বলে দেওয়া ভালো।",
      "a": false,
      "why": "আবার বলতে বলুন।"
    },
    {
      "q": "দৈনিক স্টার: ভাষা না জানলে অভিবাসী শ্রমিকরা দরকষাকষি ও অভিযোগ জানাতে পারেন না।",
      "a": true,
      "why": "সম্পাদকীয় ও ILO।"
    },
    {
      "q": "\"Payday\" মানে বেতনের দিন।",
      "a": true,
      "why": "payday = বেতনের দিন।"
    },
    {
      "q": "বেতন নিয়ে ভদ্রভাবে জিজ্ঞেস করা অনুচিত।",
      "a": false,
      "why": "স্পষ্ট জেনে নেওয়া ঠিক।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "How much do I get for each crate?",
        "bn": "প্রতি ক্রেটে আমি কত পাব?"
      },
      {
        "en": "When is payday?",
        "bn": "বেতনের দিন কবে?"
      },
      {
        "en": "I do not understand. Please say it again.",
        "bn": "আমি বুঝিনি। দয়া করে আবার বলুন।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আইনি পরামর্শ নয়। নিয়ম দেশভেদে আলাদা ও বদলায়। চুক্তির কাগজ সবার আগে।"
  }
};
