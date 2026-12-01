window.LESSON = {
  "id": "fac-guards",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    2,
    3,
    6,
    7
  ],
  "ranks": [
    "নতুন অপারেটর",
    "দক্ষ অপারেটর",
    "ভরসার অপারেটর"
  ],
  "who": "মেশিন অপারেটর",
  "title": "Machine Guards & Moving Parts",
  "titleBn": "মেশিনের গার্ড ও চলন্ত অংশ",
  "scene": "চলন্ত বেল্ট, গিয়ার আর রোলারে হাত বা কাপড় আটকে গেলে ভয়ংকর আঘাত হয়। গার্ড আপনার বন্ধু।",
  "hook": {
    "en": "Keep your hands away from moving parts.",
    "bn": "চলন্ত অংশ থেকে হাত দূরে রাখো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "The guard is missing.",
      "bn": "গার্ড নেই।",
      "pr": "দ্য গার্ড ইজ মিসিং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The guard is loose.",
      "bn": "গার্ড ঢিলা।",
      "pr": "দ্য গার্ড ইজ লুজ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please fix the guard.",
      "bn": "দয়া করে গার্ড ঠিক করে দিন।",
      "pr": "প্লিজ ফিক্স দ্য গার্ড।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will not use this machine.",
      "bn": "আমি এই মেশিন ব্যবহার করব না।",
      "pr": "আই উইল নট ইউজ দিস মেশিন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "My sleeve is loose. I will fix it.",
      "bn": "আমার হাতা ঢিলা। আমি ঠিক করছি।",
      "pr": "মাই স্লিভ ইজ লুজ। আই উইল ফিক্স ইট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please tie my hair back.",
      "bn": "আমার চুল বেঁধে নিচ্ছি।",
      "pr": "প্লিজ টাই মাই হেয়ার ব্যাক।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Keep your hands away from moving parts.",
      "bn": "চলন্ত অংশ থেকে হাত দূরে রাখো।",
      "pr": "কিপ ইওর হ্যান্ডস অ্যাওয়ে ফ্রম মুভিং পার্টস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not remove the guard.",
      "bn": "গার্ড খুলবে না।",
      "pr": "ডু নট রিমুভ দ্য গার্ড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "No loose clothes or jewellery.",
      "bn": "ঢিলা কাপড় বা গয়না নয়।",
      "pr": "নো লুজ ক্লোদস অর জুয়েলারি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Never reach into a running machine.",
      "bn": "চলতি মেশিনে কখনো হাত ঢোকাবে না।",
      "pr": "নেভার রিচ ইনটু আ রানিং মেশিন।"
    }
  ],
  "traps": [
    {
      "title": "Guard, Guest, Gear",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Guard",
          "note": "সুরক্ষা আবরণ",
          "say": "Guard"
        },
        {
          "en": "Guest",
          "note": "অতিথি",
          "say": "Guest"
        },
        {
          "en": "Gear",
          "note": "গিয়ার, যন্ত্রাংশ",
          "say": "Gear"
        }
      ],
      "tip": "\"guard\" মানে মেশিনের সুরক্ষা আবরণ।"
    },
    {
      "title": "Reach, Rich, Rice",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Reach",
          "note": "হাত বাড়ানো, পৌঁছানো",
          "say": "Reach"
        },
        {
          "en": "Rich",
          "note": "ধনী",
          "say": "Rich"
        },
        {
          "en": "Rice",
          "note": "ভাত",
          "say": "Rice"
        }
      ],
      "tip": "\"Never reach into\" মানে হাত ঢোকাবে না।"
    },
    {
      "title": "Loose, Lose, Lost",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Loose",
          "note": "ঢিলা",
          "say": "Loose"
        },
        {
          "en": "Lose",
          "note": "হারানো",
          "say": "Lose"
        },
        {
          "en": "Lost",
          "note": "হারিয়ে গেছে",
          "say": "Lost"
        }
      ],
      "tip": "\"loose clothes\" মানে ঢিলা কাপড়।"
    }
  ],
  "listening": [
    {
      "say": "Keep your hands away from moving parts.",
      "options": [
        {
          "t": "চলন্ত অংশ থেকে হাত দূরে রাখো",
          "ok": true
        },
        {
          "t": "চলন্ত অংশে হাত রাখো",
          "ok": false
        },
        {
          "t": "হাত ধুয়ে ফেলো",
          "ok": false
        }
      ],
      "why": "away from মানে দূরে।"
    },
    {
      "say": "Do not remove the guard.",
      "options": [
        {
          "t": "গার্ড খুলবে না",
          "ok": true
        },
        {
          "t": "গার্ড খুলে ফেলো",
          "ok": false
        },
        {
          "t": "গার্ড বিক্রি করো",
          "ok": false
        }
      ],
      "why": "remove মানে খোলা।"
    },
    {
      "say": "No loose clothes or jewellery.",
      "options": [
        {
          "t": "ঢিলা কাপড় বা গয়না নয়",
          "ok": true
        },
        {
          "t": "ঢিলা কাপড় পরো",
          "ok": false
        },
        {
          "t": "গয়না পরো",
          "ok": false
        }
      ],
      "why": "jewellery মানে গয়না।"
    },
    {
      "say": "Never reach into a running machine.",
      "options": [
        {
          "t": "চলতি মেশিনে কখনো হাত ঢোকাবে না",
          "ok": true
        },
        {
          "t": "চলতি মেশিনে হাত ঢোকাও",
          "ok": false
        },
        {
          "t": "মেশিন চালিয়ে যাও",
          "ok": false
        }
      ],
      "why": "running machine মানে চলতি মেশিন।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"গার্ড\" (ইংরেজিতে লিখুন)",
      "answers": [
        "guard"
      ],
      "show": "Guard",
      "why": "Guard = সুরক্ষা আবরণ।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Do not remove the guard.",
      "answers": [
        "do not remove the guard"
      ],
      "show": "Do not remove the guard.",
      "why": "remove = খোলা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "The guard is ___.",
      "answers": [
        "missing"
      ],
      "show": "missing",
      "why": "missing = নেই, হারিয়ে গেছে।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "কাজের আগে নিজেকে প্রস্তুত করুন। কোন ক্রমে?",
      "steps": [
        {
          "en": "Tie back long hair",
          "bn": "লম্বা চুল বেঁধে নিন"
        },
        {
          "en": "Check clothes are not loose",
          "bn": "কাপড় ঢিলা নয় তো দেখুন"
        },
        {
          "en": "Remove jewellery",
          "bn": "গয়না খুলে রাখুন"
        },
        {
          "en": "Check the guard is in place",
          "bn": "গার্ড জায়গায় আছে কি দেখুন"
        }
      ],
      "why": "চুল, ঢিলা কাপড় আর গয়না চলন্ত অংশে আটকাতে পারে।"
    },
    {
      "ask": "গার্ড নেই দেখলেন। কী করবেন?",
      "steps": [
        {
          "en": "Do not use the machine",
          "bn": "মেশিন ব্যবহার করবেন না"
        },
        {
          "en": "Switch it off",
          "bn": "বন্ধ করুন"
        },
        {
          "en": "Tell the leader: The guard is missing",
          "bn": "লিডারকে জানান"
        },
        {
          "en": "Wait until it is fixed",
          "bn": "ঠিক হওয়া পর্যন্ত অপেক্ষা করুন"
        }
      ],
      "why": "OSHA: যে মেশিনে আঘাতের ঝুঁকি, তাতে গার্ড থাকতে হবে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "গার্ডটা কাজে বাধা দিচ্ছে, কাজ ধীর হচ্ছে।",
      "options": [
        {
          "t": "I remove it. (খুলে ফেলি)",
          "ok": true
        },
        {
          "t": "I keep it on. (লাগিয়ে রাখি)",
          "ok": false
        },
        {
          "t": "I tell the leader. (লিডারকে জানাই)",
          "ok": false
        }
      ],
      "why": "গার্ড খুলে চালানো বিপজ্জনক।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "চলতি বেল্টে একটা জিনিস আটকে গেছে।",
      "options": [
        {
          "t": "I reach in to pull it. (হাত ঢুকিয়ে টানি)",
          "ok": true
        },
        {
          "t": "I stop the machine first. (আগে মেশিন থামাই)",
          "ok": false
        },
        {
          "t": "I call the leader. (লিডারকে ডাকি)",
          "ok": false
        }
      ],
      "why": "চলতি মেশিনে হাত ঢোকাবেন না।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "আপনার জামার হাতা ঢিলা।",
      "options": [
        {
          "t": "I keep working. (কাজ চালাই)",
          "ok": true
        },
        {
          "t": "I fix it first. (আগে ঠিক করি)",
          "ok": false
        },
        {
          "t": "I roll it up. (গুটিয়ে নিই)",
          "ok": false
        }
      ],
      "why": "ঢিলা কাপড় আটকে যায়।"
    }
  ],
  "speak": [
    0,
    3,
    5
  ],
  "dialogue": [
    {
      "boss": "Why is the guard off?",
      "bn": "গার্ড খোলা কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "I do not know, sir. It was like that. I did not use the machine.",
          "reply": "Good. I will fix it.",
          "replyBn": "ভালো। আমি ঠিক করছি।",
          "tip": "দারুণ! সৎ ও নিরাপদ।"
        },
        {
          "stars": 2,
          "en": "Not me.",
          "reply": "Who then?",
          "replyBn": "তাহলে কে?",
          "tip": "শুধু \"not me\" নয়।"
        },
        {
          "stars": 1,
          "en": "It is slow with the guard.",
          "reply": "Never remove it.",
          "replyBn": "কখনো খুলবে না।",
          "tip": "গার্ড ছাড়া চালানো যাবে না।"
        }
      ]
    },
    {
      "boss": "Your sleeve is loose. Fix it.",
      "bn": "তোমার হাতা ঢিলা। ঠিক করো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Sorry. I will fix it now.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! সঙ্গে সঙ্গে ঠিক করলেন।"
        },
        {
          "stars": 2,
          "en": "It is okay.",
          "reply": "It is not.",
          "replyBn": "ঠিক না।",
          "tip": "ঢিলা কাপড় বিপজ্জনক।"
        },
        {
          "stars": 1,
          "en": "I don't care.",
          "reply": "Go home.",
          "replyBn": "বাড়ি যাও।",
          "tip": "নিরাপত্তা উপেক্ষা করবেন না।"
        }
      ]
    },
    {
      "boss": "Something is stuck in the belt.",
      "bn": "বেল্টে কিছু আটকে গেছে।",
      "choices": [
        {
          "stars": 3,
          "en": "I will stop the machine first, sir. Please come.",
          "reply": "Good. Wait for me.",
          "replyBn": "ভালো। অপেক্ষা করো।",
          "tip": "দারুণ! আগে থামালেন।"
        },
        {
          "stars": 2,
          "en": "I will pull it.",
          "reply": "No!",
          "replyBn": "না!",
          "tip": "চলতি মেশিনে হাত নয়।"
        },
        {
          "stars": 1,
          "en": "Leave it.",
          "reply": "Stop it!",
          "replyBn": "থামাও!",
          "tip": "থামিয়ে জানান।"
        }
      ]
    },
    {
      "boss": "Do you understand the safety rules?",
      "bn": "নিরাপত্তার নিয়ম বুঝেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. No loose clothes, keep the guard on, never reach into a running machine.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! তিনটা নিয়মই বললেন।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Tell me one.",
          "replyBn": "একটা বলো।",
          "tip": "একটা নিয়ম বলুন।"
        },
        {
          "stars": 1,
          "en": "Not all.",
          "reply": "Ask me.",
          "replyBn": "আমাকে জিজ্ঞেস করো।",
          "tip": "জিজ্ঞেস করে নিন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "OSHA: যে মেশিনে আঘাতের ঝুঁকি আছে, তাতে গার্ড থাকতে হবে।",
      "a": true,
      "why": "OSHA মেশিন গার্ডিং।"
    },
    {
      "q": "OSHA: মেশিনে নিপ পয়েন্ট ও ঘূর্ণায়মান অংশ বিপজ্জনক।",
      "a": true,
      "why": "OSHA মেশিন গার্ডিং।"
    },
    {
      "q": "কাজ দ্রুত করতে গার্ড খুলে ফেলা ভালো।",
      "a": false,
      "why": "কখনো নয়।"
    },
    {
      "q": "চলতি মেশিনে আটকে যাওয়া জিনিস হাত দিয়ে টানা উচিত।",
      "a": false,
      "why": "আগে মেশিন থামান।"
    },
    {
      "q": "ঢিলা কাপড় ও গয়না চলন্ত অংশে আটকে যেতে পারে।",
      "a": true,
      "why": "সাধারণ নিরাপত্তা নিয়ম।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "The guard is missing.",
        "bn": "গার্ড নেই।"
      },
      {
        "en": "Please fix the guard.",
        "bn": "দয়া করে গার্ড ঠিক করে দিন।"
      },
      {
        "en": "I will not use this machine.",
        "bn": "আমি এই মেশিন ব্যবহার করব না।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কারখানার নিয়ম ও লাইন লিডারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Lockout/Tagout & Repairs",
    "id": "fac-lockout"
  }
};
