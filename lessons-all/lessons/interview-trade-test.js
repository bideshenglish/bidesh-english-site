window.LESSON = {
  "id": "interview-trade-test",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    2,
    4,
    5,
    6
  ],
  "who": "ইন্টারভিউয়ার",
  "title": "Job Interview & Trade Test",
  "titleBn": "ইন্টারভিউ ও কাজের পরীক্ষা, না বুঝে \"Yes\" বলবেন না",
  "next": {
    "title": "Understanding Your Job Contract",
    "id": "job-contract"
  },
  "scene": "না বুঝে \"Yes, sir\" বললে ইন্টারভিউ বা ট্রেড টেস্টে ভুল হয়। আজ শিখবেন কীভাবে বুঝে নেবেন আর জিজ্ঞেস করবেন।",
  "hook": {
    "en": "Could you speak slowly, please?",
    "bn": "আস্তে বলবেন, দয়া করে?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "I can start immediately.",
      "bn": "আমি এখনই কাজ শুরু করতে পারি।",
      "pr": "আই ক্যান স্টার্ট ইমিডিয়েটলি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I want to work hard and support my family.",
      "bn": "আমি কঠোর পরিশ্রম করে পরিবারকে সাহায্য করতে চাই।",
      "pr": "আই ওয়ান্ট টু ওয়ার্ক হার্ড অ্যান্ড সাপোর্ট মাই ফ্যামিলি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Could you speak slowly, please?",
      "bn": "আস্তে বলবেন, দয়া করে?",
      "pr": "কুড ইউ স্পিক স্লোলি, প্লিজ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can you show me what to do?",
      "bn": "কী করতে হবে, একটু দেখিয়ে দেবেন?",
      "pr": "ক্যান ইউ শো মি হোয়াট টু ডু?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is this okay, sir?",
      "bn": "স্যার, এটা কি ঠিক আছে?",
      "pr": "ইজ দিস ওকে, স্যার?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Why do you want this job?",
      "bn": "আপনি এই কাজ কেন চান?",
      "pr": "হোয়াই ডু ইউ ওয়ান্ট দিস জব?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "When can you start?",
      "bn": "আপনি কবে শুরু করতে পারবেন?",
      "pr": "হোয়েন ক্যান ইউ স্টার্ট?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Please show me how you do this work.",
      "bn": "এই কাজটা কীভাবে করেন, করে দেখান।",
      "pr": "প্লিজ শো মি হাউ ইউ ডু দিস ওয়ার্ক।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "You have thirty minutes for the test.",
      "bn": "টেস্টের জন্য আপনার ত্রিশ মিনিট সময়।",
      "pr": "ইউ হ্যাভ থার্টি মিনিটস ফর দ্য টেস্ট।"
    }
  ],
  "traps": [
    {
      "title": "না বুঝে \"Yes, sir\" বলবেন না",
      "intro": "ভদ্রতা করে \"Yes\" বললে ভুল কাজ করে বসবেন।",
      "items": [
        {
          "en": "Yes, sir.",
          "say": "Yes, sir.",
          "note": "\"আমি বুঝেছি আর রাজি\""
        },
        {
          "en": "Sorry, I didn't understand.",
          "say": "Sorry, I didn't understand.",
          "note": "না বুঝলে এটাই বলুন"
        }
      ],
      "tip": "না বুঝে \"Yes\" মানে ভুল কাজ বা ভুল রাজি হওয়া। জিজ্ঞেস করা লজ্জার নয়।"
    },
    {
      "title": "can আর can't",
      "intro": "দ্রুত বললে প্রায় এক শোনায়।",
      "items": [
        {
          "en": "I can work.",
          "say": "I can work.",
          "note": "আমি পারি"
        },
        {
          "en": "I can't work.",
          "say": "I can't work.",
          "note": "আমি পারি না (শেষে t)"
        }
      ],
      "tip": "সন্দেহ হলে জিজ্ঞেস করুন: \"Can or can't?\""
    },
    {
      "title": "show আর tell",
      "intro": "ট্রেড টেস্টে এই দুই শব্দের তফাত জানা জরুরি।",
      "items": [
        {
          "en": "Show me how you work.",
          "say": "Show me how you work.",
          "note": "করে দেখান"
        },
        {
          "en": "Tell me how you work.",
          "say": "Tell me how you work.",
          "note": "মুখে বলুন"
        }
      ],
      "tip": "show = হাতে করে দেখান। tell = মুখে বলুন।"
    }
  ],
  "listening": [
    {
      "say": "Why do you want this job?",
      "options": [
        {
          "t": "আপনি এই কাজ কেন চান?",
          "ok": true
        },
        {
          "t": "আপনি কবে শুরু করবেন?",
          "ok": false
        },
        {
          "t": "আপনি আগে কোথায় ছিলেন?",
          "ok": false
        }
      ],
      "why": "why = কেন। want = চাওয়া।"
    },
    {
      "say": "Please show me how you do this work.",
      "options": [
        {
          "t": "কাজটা কীভাবে করেন, মুখে বলুন",
          "ok": false
        },
        {
          "t": "কাজটা কীভাবে করেন, করে দেখান",
          "ok": true
        },
        {
          "t": "আজ এই কাজ বন্ধ",
          "ok": false
        }
      ],
      "why": "show = করে দেখান। মুখে বলতে হলে \"tell\" বলত।"
    },
    {
      "say": "You have thirty minutes for the test.",
      "options": [
        {
          "t": "টেস্টের জন্য ১৩ মিনিট",
          "ok": false
        },
        {
          "t": "টেস্টের জন্য ৩০ মিনিট",
          "ok": true
        },
        {
          "t": "টেস্টের জন্য ৩ মিনিট",
          "ok": false
        }
      ],
      "why": "thirty = ৩০ (শুরুতে জোর)। thirteen = ১৩।"
    },
    {
      "say": "You can't start on Monday.",
      "options": [
        {
          "t": "আপনি সোমবার শুরু করতে পারবেন",
          "ok": false
        },
        {
          "t": "আপনি সোমবার শুরু করতে পারবেন না",
          "ok": true
        },
        {
          "t": "সোমবার আপনার ছুটি",
          "ok": false
        }
      ],
      "why": "can't = পারবেন না। শেষে t-টা খেয়াল করুন।"
    }
  ],
  "typing": [
    {
      "ask": "যা শুনলেন, কত মিনিট? সংখ্যা লিখুন",
      "say": "You have forty minutes.",
      "num": true,
      "answers": [
        "40"
      ],
      "show": "40",
      "why": "forty = ৪০ (শুরুতে জোর)। fourteen = ১৪",
      "ph": "সংখ্যা লিখুন"
    },
    {
      "ask": "আস্তে বলতে বলছেন। ফাঁকা ঘরে কী বসবে?",
      "en": "Could you ___ slowly, please?",
      "answers": [
        "speak"
      ],
      "show": "speak",
      "why": "speak = কথা বলা",
      "ph": "ইংরেজি শব্দ"
    },
    {
      "ask": "করে দেখাতে বলছেন। ফাঁকা ঘরে কী বসবে?",
      "en": "___ me how you do this work.",
      "answers": [
        "show"
      ],
      "show": "show",
      "why": "show = করে দেখান। tell = মুখে বলুন",
      "ph": "ইংরেজি শব্দ"
    }
  ],
  "speak": [
    0,
    2,
    3
  ],
  "dialogue": [
    {
      "boss": "Why do you want this job?",
      "bn": "আপনি এই কাজ কেন চান?",
      "choices": [
        {
          "stars": 3,
          "en": "I want to work hard and support my family.",
          "reply": "Good. We need hard workers.",
          "replyBn": "ভালো। আমাদের পরিশ্রমী লোক দরকার।",
          "tip": "সৎ, সহজ আর ইতিবাচক উত্তর।"
        },
        {
          "stars": 2,
          "en": "I need money.",
          "reply": "Everyone needs money. Why this job?",
          "replyBn": "সবারই টাকা দরকার। এই কাজ কেন?",
          "tip": "সৎ, কিন্তু এই কাজ বা পরিবারের কথাও যোগ করুন।"
        },
        {
          "stars": 1,
          "en": "Anything is okay.",
          "reply": "This job is very specific. Are you sure?",
          "replyBn": "এই কাজ নির্দিষ্ট। আপনি নিশ্চিত?",
          "tip": "\"যেকোনো কাজ চলবে\" শুনলে ভাবে আপনি এই কাজ নিয়ে গুরুত্বপূর্ণ নন।"
        }
      ]
    },
    {
      "boss": "Please mark a straight line on the wall with this tool. Quickly.",
      "bn": "এই যন্ত্র দিয়ে দেয়ালে সোজা দাগ দিন। তাড়াতাড়ি। (ধরুন আপনি বুঝতে পারেননি)",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. Could you speak slowly? Can you show me what to do?",
          "reply": "Sure. Look, like this.",
          "replyBn": "অবশ্যই। দেখুন, এভাবে।",
          "tip": "আস্তে বলতে বলেছেন আর করে দেখাতে বলেছেন। ট্রেড টেস্টে এটা ভালো লক্ষণ।"
        },
        {
          "stars": 2,
          "en": "Sorry. What?",
          "reply": "Please make a straight line.",
          "replyBn": "একটা সোজা দাগ দিন।",
          "tip": "জিজ্ঞেস করেছেন, ভালো। কিন্তু বলুন কী চান: \"Could you speak slowly?\""
        },
        {
          "stars": 1,
          "en": "Yes, yes, I know.",
          "reply": "Good. Please start.",
          "replyBn": "ভালো। শুরু করুন।",
          "tip": "না বুঝে \"Yes\" বললে ভুল করবেন, আর টেস্টে ফেল হতে পারেন।"
        }
      ]
    },
    {
      "boss": "When can you start?",
      "bn": "আপনি কবে শুরু করতে পারবেন?",
      "choices": [
        {
          "stars": 3,
          "en": "I can start immediately, sir.",
          "reply": "Good. We will call you.",
          "replyBn": "ভালো। আমরা ফোন করব।",
          "tip": "সরাসরি ও স্পষ্ট উত্তর।"
        },
        {
          "stars": 2,
          "en": "Sometime.",
          "reply": "Please give me a date.",
          "replyBn": "একটা তারিখ বলুন।",
          "tip": "\"কোনো সময়\" বললে অস্পষ্ট। তারিখ বা \"immediately\" বলুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Please think and tell me.",
          "replyBn": "ভেবে আমাকে বলুন।",
          "tip": "\"I don't know\" শুনলে ভাবে আপনি প্রস্তুত নন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "না বুঝে \"Yes, sir\" বলা কি নিরাপদ?",
      "a": false,
      "why": "না। ভুল কাজ বা ভুল রাজি হতে পারেন। বলুন: \"Sorry, I didn't understand.\""
    },
    {
      "q": "\"Show me\" মানে কি করে দেখান?",
      "a": true,
      "why": "ঠিক। show = করে দেখান। tell = মুখে বলুন।"
    },
    {
      "q": "\"You can't start Monday\" মানে কি সোমবার শুরু করতে পারবেন?",
      "a": false,
      "why": "না। can't মানে পারবেন না। শেষে t খেয়াল করুন।"
    },
    {
      "q": "ইন্টারভিউয়ে \"যেকোনো কাজ চলবে\" বলা কি ভালো উত্তর?",
      "a": false,
      "why": "না। বলুন: \"I want to work hard and support my family.\""
    },
    {
      "q": "ট্রেড টেস্টে নির্দেশ বুঝতে না পারলে আস্তে বলতে বলা কি ঠিক?",
      "a": true,
      "why": "ঠিক। \"Could you speak slowly, please?\" বলা স্বাভাবিক।"
    }
  ],
  "mission": {
    "title": "আজ বলুন",
    "intro": "আজ বাস্তবে অন্তত একবার এই বাক্যগুলোর একটা বলে দেখুন।",
    "items": [
      {
        "en": "I can start immediately.",
        "bn": "আমি এখনই কাজ শুরু করতে পারি।"
      },
      {
        "en": "Could you speak slowly, please?",
        "bn": "আস্তে বলবেন, দয়া করে?"
      },
      {
        "en": "Can you show me what to do?",
        "bn": "কী করতে হবে, একটু দেখিয়ে দেবেন?"
      }
    ],
    "tip": "শেখা বাক্য বাস্তবে একবার বললেই মনে থাকে। সাধারণ সচেতনতার জন্য।"
  },
  "spot": [
    {
      "q": "কোন উত্তরটা সবচেয়ে ভুল?",
      "scene": "Why do you want this job? — আপনি এই কাজ কেন চান?",
      "options": [
        {
          "t": "Anything is okay.",
          "ok": true
        },
        {
          "t": "I want to work hard and support my family.",
          "ok": false
        },
        {
          "t": "I need money.",
          "ok": false
        }
      ],
      "why": "\"যেকোনো কাজ চলবে\" শুনলে ভাবে আপনি এই কাজ নিয়ে গুরুত্বপূর্ণ নন।"
    },
    {
      "q": "কোন উত্তরটা সবচেয়ে ভুল?",
      "scene": "When can you start? — আপনি কবে শুরু করতে পারবেন?",
      "options": [
        {
          "t": "I don't know.",
          "ok": true
        },
        {
          "t": "I can start immediately, sir.",
          "ok": false
        },
        {
          "t": "Sometime.",
          "ok": false
        }
      ],
      "why": "\"I don't know\" শুনলে ভাবে আপনি প্রস্তুত নন।"
    }
  ],
  "order": [
    {
      "ask": "ট্রেড টেস্ট শুরু। কোন ক্রমে?",
      "steps": [
        {
          "en": "Listen to the instructions",
          "bn": "নির্দেশ শুনুন"
        },
        {
          "en": "Ask if you don't understand",
          "bn": "না বুঝলে জিজ্ঞেস করুন"
        },
        {
          "en": "Check your tool",
          "bn": "যন্ত্র দেখে নিন"
        },
        {
          "en": "Start the test",
          "bn": "টেস্ট শুরু করুন"
        }
      ],
      "why": "না বুঝে শুরু করলে সময় নষ্ট হয়। আগে জিজ্ঞেস করুন: \"Can you show me what to do?\""
    },
    {
      "ask": "ইন্টারভিউয়ের প্রশ্ন \"Why do you want this job?\"। কোন ক্রমে বলবেন?",
      "steps": [
        {
          "en": "Listen to the question",
          "bn": "প্রশ্ন শুনুন"
        },
        {
          "en": "Answer in one short sentence",
          "bn": "ছোট একটা বাক্যে উত্তর দিন"
        },
        {
          "en": "Say: I can start immediately",
          "bn": "বলুন: এখনই শুরু করতে পারি"
        },
        {
          "en": "Say: Thank you, sir",
          "bn": "বলুন: ধন্যবাদ স্যার"
        }
      ],
      "why": "ছোট, পরিষ্কার উত্তরই ভালো। শেষে ধন্যবাদ বলুন।"
    }
  ]
};
