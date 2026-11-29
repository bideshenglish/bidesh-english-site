window.LESSON = {
  "id": "hsm-children",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    2,
    3,
    6,
    9
  ],
  "ranks": [
    "নতুন গৃহকর্মী",
    "দক্ষ গৃহকর্মী",
    "ভরসার গৃহকর্মী"
  ],
  "who": "গৃহকর্মী",
  "title": "Looking After Children",
  "titleBn": "শিশুদের দেখাশোনা",
  "scene": "শিশুর নিরাপত্তা সবার আগে। স্নান, খেলা, ঘুম আর অসুস্থতার সময় কী বলবেন, শিখুন।",
  "hook": {
    "en": "Please do not leave the baby alone.",
    "bn": "শিশুকে একা ফেলে যেও না।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "What time does he sleep?",
      "bn": "সে কটায় ঘুমায়?",
      "pr": "হোয়াট টাইম ডাজ হি স্লিপ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "What does she eat?",
      "bn": "সে কী খায়?",
      "pr": "হোয়াট ডাজ শি ঈট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is she allergic to anything?",
      "bn": "তার কি কিছুতে অ্যালার্জি আছে?",
      "pr": "ইজ শি অ্যালার্জিক টু এনিথিং?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "He has a fever. Please come.",
      "bn": "তার জ্বর। দয়া করে আসুন।",
      "pr": "হি হ্যাজ আ ফিভার। প্লিজ কাম।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I washed my hands and the baby's hands.",
      "bn": "আমি আমার ও শিশুর হাত ধুয়েছি।",
      "pr": "আই ওয়াশড মাই হ্যান্ডস অ্যান্ড দ্য বেবিজ হ্যান্ডস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The baby is crying. What should I do?",
      "bn": "শিশু কাঁদছে। আমি কী করব?",
      "pr": "দ্য বেবি ইজ ক্রাইং। হোয়াট শুড আই ডু?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not leave the baby alone.",
      "bn": "শিশুকে একা ফেলে যাবে না।",
      "pr": "ডু নট লিভ দ্য বেবি অ্যালোন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Give him a bath at six.",
      "bn": "ছয়টায় তাকে স্নান করাও।",
      "pr": "গিভ হিম আ বাথ অ্যাট সিক্স।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Take her to the park for one hour.",
      "bn": "তাকে এক ঘণ্টা পার্কে নিয়ে যাও।",
      "pr": "টেক হার টু দ্য পার্ক ফর ওয়ান আওয়ার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Call me if she is sick.",
      "bn": "সে অসুস্থ হলে আমাকে ফোন করো।",
      "pr": "কল মি ইফ শি ইজ সিক।"
    }
  ],
  "traps": [
    {
      "title": "Baby, Body, Busy",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Baby",
          "note": "শিশু",
          "say": "Baby"
        },
        {
          "en": "Body",
          "note": "শরীর",
          "say": "Body"
        },
        {
          "en": "Busy",
          "note": "ব্যস্ত",
          "say": "Busy"
        }
      ],
      "tip": "\"The baby is sleeping\" মানে শিশু ঘুমাচ্ছে।"
    },
    {
      "title": "Sick, Sit, Sink",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Sick",
          "note": "অসুস্থ",
          "say": "Sick"
        },
        {
          "en": "Sit",
          "note": "বসা",
          "say": "Sit"
        },
        {
          "en": "Sink",
          "note": "বেসিন",
          "say": "Sink"
        }
      ],
      "tip": "\"She is sick\" মানে সে অসুস্থ।"
    },
    {
      "title": "Bath, Bat, Both",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Bath",
          "note": "স্নান",
          "say": "Bath"
        },
        {
          "en": "Bat",
          "note": "ব্যাট, বাদুড়",
          "say": "Bat"
        },
        {
          "en": "Both",
          "note": "দুটোই",
          "say": "Both"
        }
      ],
      "tip": "\"Give him a bath\" মানে তাকে স্নান করাও।"
    }
  ],
  "listening": [
    {
      "say": "Do not leave the baby alone.",
      "options": [
        {
          "t": "শিশুকে একা ফেলে যাবে না",
          "ok": true
        },
        {
          "t": "শিশুকে একা রাখো",
          "ok": false
        },
        {
          "t": "শিশুকে ঘরের বাইরে রাখো",
          "ok": false
        }
      ],
      "why": "alone মানে একা।"
    },
    {
      "say": "Give him a bath at six.",
      "options": [
        {
          "t": "ছয়টায় তাকে স্নান করাও",
          "ok": true
        },
        {
          "t": "ছয়টায় তাকে ঘুম পাড়াও",
          "ok": false
        },
        {
          "t": "ছয়টায় তাকে খাওয়াও",
          "ok": false
        }
      ],
      "why": "bath মানে স্নান।"
    },
    {
      "say": "Take her to the park for one hour.",
      "options": [
        {
          "t": "তাকে এক ঘণ্টা পার্কে নিয়ে যাও",
          "ok": true
        },
        {
          "t": "তাকে এক ঘণ্টা ঘরে রাখো",
          "ok": false
        },
        {
          "t": "তাকে স্কুলে দাও",
          "ok": false
        }
      ],
      "why": "park মানে পার্ক।"
    },
    {
      "say": "Call me if she is sick.",
      "options": [
        {
          "t": "সে অসুস্থ হলে আমাকে ফোন করো",
          "ok": true
        },
        {
          "t": "সে অসুস্থ হলে ফোন বন্ধ করো",
          "ok": false
        },
        {
          "t": "সে অসুস্থ হলে বাইরে যাও",
          "ok": false
        }
      ],
      "why": "sick মানে অসুস্থ।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"শিশু\" (ইংরেজিতে লিখুন)",
      "answers": [
        "baby",
        "child"
      ],
      "show": "Baby",
      "why": "Baby = শিশু। Child = বাচ্চা, সন্তান।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Do not leave the baby alone.",
      "answers": [
        "do not leave the baby alone"
      ],
      "show": "Do not leave the baby alone.",
      "why": "alone = একা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "He has a ___. Please come.",
      "answers": [
        "fever"
      ],
      "show": "fever",
      "why": "fever = জ্বর।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "শিশুকে স্নান করাবেন। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Put a towel or mat on the floor",
          "bn": "মেঝেতে তোয়ালে বা ম্যাট রাখুন"
        },
        {
          "en": "Check the water",
          "bn": "পানি পরীক্ষা করুন"
        },
        {
          "en": "Bathe the child, never leave alone",
          "bn": "স্নান করান, কখনো একা রাখবেন না"
        },
        {
          "en": "Dry and dress the child",
          "bn": "মুছে কাপড় পরান"
        }
      ],
      "why": "গৃহকর্মী গাইড: স্নানের সময় তোয়ালে বা ম্যাট রাখুন ও মেঝের পানি শুকান।"
    },
    {
      "ask": "শিশুর জ্বর। কী করবেন?",
      "steps": [
        {
          "en": "Stay with the child",
          "bn": "শিশুর কাছে থাকুন"
        },
        {
          "en": "Call madam at once",
          "bn": "সঙ্গে সঙ্গে ম্যাডামকে ডাকুন"
        },
        {
          "en": "Do not give medicine without asking",
          "bn": "না জিজ্ঞেস করে ওষুধ দেবেন না"
        },
        {
          "en": "Follow what the parents say",
          "bn": "বাবা-মা যা বলেন তা মানুন"
        }
      ],
      "why": "ওষুধ ও ডোজ বাবা-মা বা ডাক্তারের সিদ্ধান্ত। নিজে দেবেন না।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "শিশু ঘুমাচ্ছে, আপনি বাজারে যেতে চান।",
      "options": [
        {
          "t": "I leave the baby alone. (একা ফেলে যাই)",
          "ok": true
        },
        {
          "t": "I ask madam first. (আগে ম্যাডামকে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I wait for someone. (কারও অপেক্ষা করি)",
          "ok": false
        }
      ],
      "why": "শিশুকে একা রাখা বিপজ্জনক।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "শিশুর জ্বর, কেউ বাড়িতে নেই।",
      "options": [
        {
          "t": "I give medicine myself. (নিজে ওষুধ দিই)",
          "ok": true
        },
        {
          "t": "I call madam at once. (সঙ্গে সঙ্গে ফোন করি)",
          "ok": false
        },
        {
          "t": "I stay with the child. (শিশুর কাছে থাকি)",
          "ok": false
        }
      ],
      "why": "ডোজ ভুল হলে ক্ষতি। বাবা-মাকে জানান।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "শিশুর হাতের কাছে কেমিক্যালের বোতল।",
      "options": [
        {
          "t": "I leave it there. (রেখে দিই)",
          "ok": true
        },
        {
          "t": "I put it up high. (উঁচুতে রাখি)",
          "ok": false
        },
        {
          "t": "I put it in the cupboard. (আলমারিতে রাখি)",
          "ok": false
        }
      ],
      "why": "কেমিক্যাল শিশুদের নাগালের বাইরে রাখুন।"
    }
  ],
  "speak": [
    0,
    3,
    5
  ],
  "dialogue": [
    {
      "boss": "She sleeps at eight o'clock.",
      "bn": "সে আটটায় ঘুমায়।",
      "choices": [
        {
          "stars": 3,
          "en": "Okay, madam. She sleeps at eight. Does she eat before sleep?",
          "reply": "Yes. Milk.",
          "replyBn": "হ্যাঁ। দুধ।",
          "tip": "দারুণ! সময় দোহরালেন, আরও জানলেন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "সময় দোহরে নিলে ভুল কমে।"
        },
        {
          "stars": 1,
          "en": "What?",
          "reply": "At eight.",
          "replyBn": "আটটায়।",
          "tip": "না বুঝলে \"Please say again\" বলুন।"
        }
      ]
    },
    {
      "boss": "The baby is crying. Why?",
      "bn": "শিশু কাঁদছে। কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "I think she is hungry, madam. I will check her milk.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! কারণ আন্দাজ করে কাজ করলেন।"
        },
        {
          "stars": 2,
          "en": "I don't know.",
          "reply": "Please check.",
          "replyBn": "দেখো।",
          "tip": "\"I will check\" বলুন।"
        },
        {
          "stars": 1,
          "en": "She is bad.",
          "reply": "Do not say that.",
          "replyBn": "এ কথা বলো না।",
          "tip": "শিশুকে নিয়ে কখনো খারাপ কথা নয়।"
        }
      ]
    },
    {
      "boss": "Is she allergic to anything?",
      "bn": "তার কি কিছুতে অ্যালার্জি আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Please tell me, madam. I will be careful.",
          "reply": "Yes. Not peanuts.",
          "replyBn": "হ্যাঁ। চিনাবাদাম না।",
          "tip": "দারুণ! জেনে নিলেন।"
        },
        {
          "stars": 2,
          "en": "I don't know.",
          "reply": "Ask me.",
          "replyBn": "আমাকে জিজ্ঞেস করো।",
          "tip": "জিজ্ঞেস করুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Are you sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "না জেনে \"no\" বলবেন না।"
        }
      ]
    },
    {
      "boss": "She has a fever. Call me.",
      "bn": "তার জ্বর। আমাকে ডাকো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, madam. I will call you now. I am with her.",
          "reply": "Okay. I am coming.",
          "replyBn": "ঠিক আছে। আমি আসছি।",
          "tip": "দারুণ! শিশুর পাশে থেকে ডাকলেন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Quick!",
          "replyBn": "তাড়াতাড়ি!",
          "tip": "সঙ্গে সঙ্গে ডাকুন।"
        },
        {
          "stars": 1,
          "en": "I will wait.",
          "reply": "No. Call now.",
          "replyBn": "না। এখনই ডাকো।",
          "tip": "অপেক্ষা নয়, এখনই জানান।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "শিশুকে একা ফেলে যাওয়া উচিত নয়।",
      "a": true,
      "why": "নিরাপত্তার প্রথম নিয়ম।"
    },
    {
      "q": "শিশুর জ্বর হলে নিজে ওষুধ দেওয়া ভালো।",
      "a": false,
      "why": "বাবা-মা বা ডাক্তারকে জানান।"
    },
    {
      "q": "স্নানের সময় মেঝেতে ম্যাট রাখা ভালো।",
      "a": true,
      "why": "গৃহকর্মী গাইড: তোয়ালে বা ম্যাট রাখুন।"
    },
    {
      "q": "শিশুদের পরিষ্কারের কেমিক্যাল হাতের কাছে রাখা যায়।",
      "a": false,
      "why": "নাগালের বাইরে রাখুন।"
    },
    {
      "q": "\"Sick\" মানে অসুস্থ।",
      "a": true,
      "why": "sick = অসুস্থ।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Is she allergic to anything?",
        "bn": "তার কি কিছুতে অ্যালার্জি আছে?"
      },
      {
        "en": "He has a fever. Please come.",
        "bn": "তার জ্বর। দয়া করে আসুন।"
      },
      {
        "en": "What time does he sleep?",
        "bn": "সে কটায় ঘুমায়?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার চাকরির চুক্তি, পরিবারের নিয়ম ও দেশের আইন সবার আগে।"
  },
  "next": {
    "title": "Elder Care at Home",
    "id": "hsm-elder"
  }
};
