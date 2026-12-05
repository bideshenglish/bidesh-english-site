window.LESSON = {
  "id": "sf-spike",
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
    "নতুন স্টিল ফিক্সার",
    "দক্ষ স্টিল ফিক্সার",
    "ভরসার স্টিল ফিক্সার"
  ],
  "who": "স্টিল ফিক্সার",
  "title": "Sharp Ends, Caps & Walking on Rebar",
  "titleBn": "রডের খোলা মাথা, ক্যাপ ও রডের ওপর হাঁটা",
  "scene": "OSHA অনুযায়ী যেকোনো মাপের রডের খোলা মাথা ঢেকে রাখতে হয়। SafeWork SA: রডের জালে অস্থির পায়ে মচকানো ও পড়া ঘটে।",
  "hook": {
    "en": "Cover the sharp ends. Do not walk on the bars.",
    "bn": "খোলা মাথা ঢাকো। রডের ওপর হেঁটো না।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "This bar end is not covered.",
      "bn": "এই রডের মাথা ঢাকা নেই।",
      "pr": "দিস বার এন্ড ইজ নট কাভার্ড।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "We need more caps.",
      "bn": "আরও ক্যাপ লাগবে।",
      "pr": "উই নিড মোর ক্যাপস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is there a walkway?",
      "bn": "হাঁটার পথ আছে কি?",
      "pr": "ইজ দেয়ার আ ওয়াকওয়ে?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Be careful! Sharp end!",
      "bn": "সাবধান! ধারালো মাথা!",
      "pr": "বি কেয়ারফুল! শার্প এন্ড!"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need a plank to walk on.",
      "bn": "হাঁটার জন্য একটা তক্তা লাগবে।",
      "pr": "আই নিড আ প্ল্যাংক টু ওয়াক অন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I slipped on the bars.",
      "bn": "আমি রডের ওপর পিছলে গেছি।",
      "pr": "আই স্লিপ্ড অন দ্য বারস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put a cap on every sharp end.",
      "bn": "প্রতিটা ধারালো মাথায় ক্যাপ দাও।",
      "pr": "পুট আ ক্যাপ অন এভরি শার্প এন্ড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Use the planks. Do not walk on the bars.",
      "bn": "তক্তা ব্যবহার করো। রডের ওপর হেঁটো না।",
      "pr": "ইউজ দ্য প্ল্যাংকস। ডু নট ওয়াক অন দ্য বারস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Watch your step.",
      "bn": "পা দেখে ফেলো।",
      "pr": "ওয়াচ ইওর স্টেপ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell the others about the sharp ends.",
      "bn": "অন্যদের ধারালো মাথার কথা বলো।",
      "pr": "টেল দ্য আদার্স অ্যাবাউট দ্য শার্প এন্ডস।"
    }
  ],
  "traps": [
    {
      "title": "Cap, Cup, Cab",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Cap",
          "note": "ঢাকনা, ক্যাপ",
          "say": "Cap"
        },
        {
          "en": "Cup",
          "note": "কাপ",
          "say": "Cup"
        },
        {
          "en": "Cab",
          "note": "গাড়ির কেবিন",
          "say": "Cab"
        }
      ],
      "tip": "\"a cap\" মানে রডের মাথার ঢাকনা।"
    },
    {
      "title": "Sharp, Shop, Shape",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Sharp",
          "note": "ধারালো",
          "say": "Sharp"
        },
        {
          "en": "Shop",
          "note": "দোকান",
          "say": "Shop"
        },
        {
          "en": "Shape",
          "note": "আকার",
          "say": "Shape"
        }
      ],
      "tip": "\"sharp\" মানে ধারালো।"
    },
    {
      "title": "Plank, Plan, Blank",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Plank",
          "note": "তক্তা",
          "say": "Plank"
        },
        {
          "en": "Plan",
          "note": "পরিকল্পনা",
          "say": "Plan"
        },
        {
          "en": "Blank",
          "note": "ফাঁকা",
          "say": "Blank"
        }
      ],
      "tip": "\"a plank\" মানে তক্তা।"
    }
  ],
  "listening": [
    {
      "say": "Put a cap on every sharp end.",
      "options": [
        {
          "t": "প্রতিটা ধারালো মাথায় ক্যাপ দাও",
          "ok": true
        },
        {
          "t": "মাথা খোলা রাখো",
          "ok": false
        },
        {
          "t": "ক্যাপ খুলে ফেলো",
          "ok": false
        }
      ],
      "why": "every মানে প্রতিটা।"
    },
    {
      "say": "Use the planks. Do not walk on the bars.",
      "options": [
        {
          "t": "তক্তা ব্যবহার করো। রডের ওপর হেঁটো না",
          "ok": true
        },
        {
          "t": "রডের ওপর হাঁটো",
          "ok": false
        },
        {
          "t": "তক্তা সরাও",
          "ok": false
        }
      ],
      "why": "do not মানে করবে না।"
    },
    {
      "say": "Watch your step.",
      "options": [
        {
          "t": "পা দেখে ফেলো",
          "ok": true
        },
        {
          "t": "দৌড়াও",
          "ok": false
        },
        {
          "t": "চোখ বন্ধ করো",
          "ok": false
        }
      ],
      "why": "watch মানে খেয়াল করা।"
    },
    {
      "say": "Tell the others about the sharp ends.",
      "options": [
        {
          "t": "অন্যদের ধারালো মাথার কথা বলো",
          "ok": true
        },
        {
          "t": "কাউকে বোলো না",
          "ok": false
        },
        {
          "t": "মাথা খুলে দাও",
          "ok": false
        }
      ],
      "why": "tell মানে বলা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ধারালো\" (ইংরেজিতে লিখুন)",
      "answers": [
        "sharp"
      ],
      "show": "Sharp",
      "why": "Sharp = ধারালো।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Put a cap on every sharp end.",
      "answers": [
        "put a cap on every sharp end"
      ],
      "show": "Put a cap on every sharp end.",
      "why": "cap = ঢাকনা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Watch your ___.",
      "answers": [
        "step"
      ],
      "show": "step",
      "why": "step = পদক্ষেপ।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "খোলা রডের মাথা দেখলে কোন ক্রমে?",
      "steps": [
        {
          "en": "Stop",
          "bn": "থামুন"
        },
        {
          "en": "Warn the others",
          "bn": "অন্যদের সাবধান করুন"
        },
        {
          "en": "Put a cap on it",
          "bn": "ক্যাপ লাগান"
        },
        {
          "en": "Tell the foreman if no caps",
          "bn": "ক্যাপ না থাকলে ফোরম্যানকে জানান"
        }
      ],
      "why": "OSHA: রডের মাথা ঢেকে রাখতে হয়।"
    },
    {
      "ask": "রডের জালের ওপর দিয়ে যেতে হবে। কী করবেন?",
      "steps": [
        {
          "en": "Look for a walkway",
          "bn": "হাঁটার পথ খুঁজুন"
        },
        {
          "en": "Ask for planks",
          "bn": "তক্তা চান"
        },
        {
          "en": "Lay the planks",
          "bn": "তক্তা পাতুন"
        },
        {
          "en": "Walk slowly",
          "bn": "ধীরে হাঁটুন"
        }
      ],
      "why": "SafeWork SA: তক্তা বা প্লাইউড পাতলে পা নিরাপদ।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "রডের মাথা ঢাকা নেই, আপনি পাশ দিয়ে যাচ্ছেন।",
      "options": [
        {
          "t": "I walk past. (পাশ দিয়ে যাই)",
          "ok": true
        },
        {
          "t": "I put a cap on. (ক্যাপ দিই)",
          "ok": false
        },
        {
          "t": "I warn others. (সাবধান করি)",
          "ok": false
        }
      ],
      "why": "খোলা মাথায় আঘাত লাগতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "তক্তা নেই, জালের ওপর দিয়ে যেতে হবে।",
      "options": [
        {
          "t": "I walk on it. (ওপর দিয়ে হাঁটি)",
          "ok": true
        },
        {
          "t": "I ask for planks. (তক্তা চাই)",
          "ok": false
        },
        {
          "t": "I tell the foreman. (জানাই)",
          "ok": false
        }
      ],
      "why": "অস্থির পায়ে পা মচকায়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "সহকর্মী খোলা মাথা খেয়াল করেনি।",
      "options": [
        {
          "t": "I say nothing. (কিছু বলি না)",
          "ok": true
        },
        {
          "t": "I warn him. (বলে দিই)",
          "ok": false
        },
        {
          "t": "I cap it. (ঢেকে দিই)",
          "ok": false
        }
      ],
      "why": "একে অপরকে সাবধান করুন।"
    }
  ],
  "speak": [
    0,
    3,
    4
  ],
  "dialogue": [
    {
      "boss": "Why is this end not covered?",
      "bn": "এই মাথা ঢাকা নেই কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. We need more caps. I will cover it now.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I forgot.",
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
      "boss": "How will you cross the rebar?",
      "bn": "রডের ওপর দিয়ে কীভাবে যাবে?",
      "choices": [
        {
          "stars": 3,
          "en": "I need a plank, sir. Please give me one.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I will walk.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Jump.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Are you hurt?",
      "bn": "তুমি কি ব্যথা পেয়েছ?",
      "choices": [
        {
          "stars": 3,
          "en": "My ankle hurts, sir. I slipped on the bars.",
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
          "en": "No.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Tell the new worker.",
      "bn": "নতুন কর্মীকে বলো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will show him the sharp ends.",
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
      "q": "খোলা রডের মাথা ঢাকা না থাকলেও চলে।",
      "a": false,
      "why": "OSHA: ঢেকে রাখতে হয়।"
    },
    {
      "q": "\"Plank\" মানে তক্তা।",
      "a": true,
      "why": "plank।"
    },
    {
      "q": "OSHA: যেকোনো মাপের রডের খোলা মাথা ঢাকা থাকতে হবে।",
      "a": true,
      "why": "সূত্র: OSHA।"
    },
    {
      "q": "রডের জালের ওপর তক্তা পাতলে নিরাপদ।",
      "a": true,
      "why": "সূত্র: SafeWork SA।"
    },
    {
      "q": "ধারালো মাথার কথা অন্যদের জানানো ভালো।",
      "a": true,
      "why": "সবার নিরাপত্তা।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "This bar end is not covered.",
        "bn": "এই রডের মাথা ঢাকা নেই।"
      },
      {
        "en": "I need a plank to walk on.",
        "bn": "হাঁটার জন্য একটা তক্তা লাগবে।"
      },
      {
        "en": "Be careful! Sharp end!",
        "bn": "সাবধান! ধারালো মাথা!"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Unloading, Carrying, Cranes & Signals",
    "id": "sf-lift"
  }
};
