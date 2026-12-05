window.LESSON = {
  "id": "pt-dust",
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
    "নতুন পেইন্টার",
    "দক্ষ পেইন্টার",
    "ভরসার পেইন্টার"
  ],
  "who": "পেইন্টার",
  "title": "Sanding, Old Paint & Dust",
  "titleBn": "ঘষা, পুরনো রং ও ধুলো",
  "scene": "OSHA: পুরনো রং ঘষলে বা গরম করলে সীসার ধুলো হতে পারে। Safework Victoria: ডাস্ট ব্যাগযুক্ত স্যান্ডার, মাস্ক ও চোখের সুরক্ষা, ময়লা সিল করা ব্যাগে ফেলা।",
  "hook": {
    "en": "Old paint. Ask before you sand.",
    "bn": "পুরনো রং। ঘষার আগে জিজ্ঞেস করো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "This is old paint. Is it safe to sand?",
      "bn": "এটা পুরনো রং। ঘষা কি নিরাপদ?",
      "pr": "দিস ইজ ওল্ড পেইন্ট। ইজ ইট সেইফ টু স্যান্ড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need a mask and eye protection.",
      "bn": "আমার মাস্ক ও চোখের সুরক্ষা লাগবে।",
      "pr": "আই নিড আ মাস্ক অ্যান্ড আই প্রটেকশন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "There is too much dust.",
      "bn": "অনেক ধুলো।",
      "pr": "দেয়ার ইজ টু মাচ ডাস্ট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where do I put the dust?",
      "bn": "ধুলো কোথায় ফেলব?",
      "pr": "হোয়ার ডু আই পুট দ্য ডাস্ট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The sander has a dust bag.",
      "bn": "স্যান্ডারে ডাস্ট ব্যাগ আছে।",
      "pr": "দ্য স্যান্ডার হ্যাজ আ ডাস্ট ব্যাগ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I am coughing.",
      "bn": "আমি কাশছি।",
      "pr": "আই অ্যাম কাফিং।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Ask before you sand old paint.",
      "bn": "পুরনো রং ঘষার আগে জিজ্ঞেস করো।",
      "pr": "আস্ক বিফোর ইউ স্যান্ড ওল্ড পেইন্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wear your mask and glasses.",
      "bn": "মাস্ক ও চশমা পরো।",
      "pr": "ওয়্যার ইওর মাস্ক অ্যান্ড গ্লাসেস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the dust in a sealed bag.",
      "bn": "ধুলো সিল করা ব্যাগে রাখো।",
      "pr": "পুট দ্য ডাস্ট ইন আ সিল্ড ব্যাগ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not blow the dust. Wipe it.",
      "bn": "ধুলো ফুঁ দিও না। মুছে নাও।",
      "pr": "ডু নট ব্লো দ্য ডাস্ট। ওয়াইপ ইট।"
    }
  ],
  "traps": [
    {
      "title": "Dust, Dusk, Duck",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Dust",
          "note": "ধুলো",
          "say": "Dust"
        },
        {
          "en": "Dusk",
          "note": "গোধূলি",
          "say": "Dusk"
        },
        {
          "en": "Duck",
          "note": "হাঁস",
          "say": "Duck"
        }
      ],
      "tip": "\"dust\" মানে ধুলো।"
    },
    {
      "title": "Mask, Mark, Task",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Mask",
          "note": "মাস্ক",
          "say": "Mask"
        },
        {
          "en": "Mark",
          "note": "দাগ",
          "say": "Mark"
        },
        {
          "en": "Task",
          "note": "কাজ",
          "say": "Task"
        }
      ],
      "tip": "\"a mask\" মানে মুখ ঢাকার মাস্ক।"
    },
    {
      "title": "Sand, Send, Sound",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Sand",
          "note": "ঘষা, বালি",
          "say": "Sand"
        },
        {
          "en": "Send",
          "note": "পাঠানো",
          "say": "Send"
        },
        {
          "en": "Sound",
          "note": "শব্দ",
          "say": "Sound"
        }
      ],
      "tip": "\"to sand\" মানে ঘষা।"
    }
  ],
  "listening": [
    {
      "say": "Ask before you sand old paint.",
      "options": [
        {
          "t": "পুরনো রং ঘষার আগে জিজ্ঞেস করো",
          "ok": true
        },
        {
          "t": "না জিজ্ঞেস করে ঘষো",
          "ok": false
        },
        {
          "t": "রং ফেলে দাও",
          "ok": false
        }
      ],
      "why": "before মানে আগে।"
    },
    {
      "say": "Wear your mask and glasses.",
      "options": [
        {
          "t": "মাস্ক ও চশমা পরো",
          "ok": true
        },
        {
          "t": "মাস্ক খুলে ফেলো",
          "ok": false
        },
        {
          "t": "চশমা ভাঙো",
          "ok": false
        }
      ],
      "why": "wear মানে পরা।"
    },
    {
      "say": "Put the dust in a sealed bag.",
      "options": [
        {
          "t": "ধুলো সিল করা ব্যাগে রাখো",
          "ok": true
        },
        {
          "t": "ধুলো মেঝেতে ফেলো",
          "ok": false
        },
        {
          "t": "ধুলো ফুঁ দাও",
          "ok": false
        }
      ],
      "why": "sealed মানে সিল করা।"
    },
    {
      "say": "Do not blow the dust. Wipe it.",
      "options": [
        {
          "t": "ধুলো ফুঁ দিও না। মুছে নাও",
          "ok": true
        },
        {
          "t": "ধুলো ফুঁ দাও",
          "ok": false
        },
        {
          "t": "ধুলো ছড়াও",
          "ok": false
        }
      ],
      "why": "wipe মানে মোছা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ধুলো\" (ইংরেজিতে লিখুন)",
      "answers": [
        "dust"
      ],
      "show": "Dust",
      "why": "Dust = ধুলো।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "I need a mask and eye protection.",
      "answers": [
        "i need a mask and eye protection"
      ],
      "show": "I need a mask and eye protection.",
      "why": "mask = মাস্ক।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Put the dust in a sealed ___.",
      "answers": [
        "bag"
      ],
      "show": "bag",
      "why": "bag = ব্যাগ।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "পুরনো রং ঘষার আগে কোন ক্রমে?",
      "steps": [
        {
          "en": "Stop",
          "bn": "থামুন"
        },
        {
          "en": "Ask the foreman about the old paint",
          "bn": "ফোরম্যানকে পুরনো রংয়ের কথা জিজ্ঞেস করুন"
        },
        {
          "en": "Get mask and glasses",
          "bn": "মাস্ক ও চশমা নিন"
        },
        {
          "en": "Use a sander with a dust bag",
          "bn": "ডাস্ট ব্যাগযুক্ত স্যান্ডার ব্যবহার করুন"
        }
      ],
      "why": "OSHA: পুরনো রং ঘষলে সীসার ধুলো হতে পারে।"
    },
    {
      "ask": "ঘষার পর ধুলো কীভাবে সরাবেন?",
      "steps": [
        {
          "en": "Do not blow it",
          "bn": "ফুঁ দেবেন না"
        },
        {
          "en": "Wipe or sweep gently",
          "bn": "আলতো মুছুন বা ঝাড়ু দিন"
        },
        {
          "en": "Put it in a bag",
          "bn": "ব্যাগে রাখুন"
        },
        {
          "en": "Seal the bag",
          "bn": "ব্যাগ সিল করুন"
        }
      ],
      "why": "Safework Victoria: সিল করা ব্যাগে ফেলুন।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "পুরনো বাড়ি, রং চটা, ঘষতে বলা হয়েছে।",
      "options": [
        {
          "t": "I start. (শুরু করি)",
          "ok": true
        },
        {
          "t": "I ask first. (আগে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I get a mask. (মাস্ক নিই)",
          "ok": false
        }
      ],
      "why": "পুরনো রংয়ে সীসা থাকতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ধুলো জমেছে, দ্রুত পরিষ্কার করতে ফুঁ দিতে চান।",
      "options": [
        {
          "t": "I blow it. (ফুঁ দিই)",
          "ok": true
        },
        {
          "t": "I wipe it. (মুছি)",
          "ok": false
        },
        {
          "t": "I bag it. (ব্যাগে রাখি)",
          "ok": false
        }
      ],
      "why": "ফুঁ দিলে ধুলো শ্বাসে যায়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "মাস্ক নেই, কাজ জরুরি।",
      "options": [
        {
          "t": "I sand. (ঘষি)",
          "ok": true
        },
        {
          "t": "I ask for a mask. (মাস্ক চাই)",
          "ok": false
        },
        {
          "t": "I stop. (থামি)",
          "ok": false
        }
      ],
      "why": "ধুলো ফুসফুসে ক্ষতি করে।"
    }
  ],
  "speak": [
    0,
    1,
    5
  ],
  "dialogue": [
    {
      "boss": "Sand this wall now.",
      "bn": "এখনই এই দেয়াল ঘষো।",
      "choices": [
        {
          "stars": 3,
          "en": "Sir, this is old paint. Is it safe to sand?",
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
          "en": "Fine.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Where is your mask?",
      "bn": "তোমার মাস্ক কোথায়?",
      "choices": [
        {
          "stars": 3,
          "en": "I do not have one, sir. May I get one?",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Lost it.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Don't need.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Clean the dust quickly.",
      "bn": "ধুলো তাড়াতাড়ি পরিষ্কার করো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will wipe it and put it in a bag.",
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
          "en": "I will blow it.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Why are you coughing?",
      "bn": "কাশছ কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "There is too much dust, sir. I need a mask.",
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
          "en": "No reason.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "পুরনো রং ঘষার আগে জিজ্ঞেস না করলেও চলে।",
      "a": false,
      "why": "সীসার ঝুঁকি থাকতে পারে।"
    },
    {
      "q": "\"Dust\" মানে ধুলো।",
      "a": true,
      "why": "dust।"
    },
    {
      "q": "OSHA: পুরনো রং ঘষলে সীসার ধুলো হতে পারে।",
      "a": true,
      "why": "সূত্র: OSHA।"
    },
    {
      "q": "ধুলো ফুঁ দিয়ে সরানো ভালো।",
      "a": false,
      "why": "মুছে ব্যাগে রাখুন।"
    },
    {
      "q": "Safework Victoria: ডাস্ট ব্যাগযুক্ত স্যান্ডার ভালো।",
      "a": true,
      "why": "সূত্র: Safework Victoria।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "This is old paint. Is it safe to sand?",
        "bn": "এটা পুরনো রং। ঘষা কি নিরাপদ?"
      },
      {
        "en": "I need a mask and eye protection.",
        "bn": "আমার মাস্ক ও চোখের সুরক্ষা লাগবে।"
      },
      {
        "en": "There is too much dust.",
        "bn": "অনেক ধুলো।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Ladders, Scaffolds & Working at Height",
    "id": "pt-height"
  }
};
