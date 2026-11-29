window.LESSON = {
  "id": "cln-guests",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    3,
    7,
    8
  ],
  "ranks": [
    "নতুন ক্লিনার",
    "দক্ষ ক্লিনার",
    "ভরসার ক্লিনার"
  ],
  "who": "ক্লিনার",
  "title": "Hotel Rooms & Guests",
  "titleBn": "হোটেলের ঘর ও অতিথি",
  "scene": "অতিথির ঘরে ঢোকার আগে নক করা আর ভদ্র কথা বলা হাউসকিপিংয়ের প্রথম নিয়ম।",
  "hook": {
    "en": "Housekeeping! May I come in?",
    "bn": "হাউসকিপিং! আমি কি ভেতরে আসতে পারি?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Housekeeping! May I come in?",
      "bn": "হাউসকিপিং! আমি কি ভেতরে আসতে পারি?",
      "pr": "হাউসকিপিং! মে আই কাম ইন?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Good morning. Shall I clean your room now?",
      "bn": "সুপ্রভাত। এখন কি আপনার ঘর পরিষ্কার করব?",
      "pr": "গুড মর্নিং। শ্যাল আই ক্লিন ইওর রুম নাউ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I can come back later.",
      "bn": "আমি পরে আবার আসতে পারি।",
      "pr": "আই ক্যান কাম ব্যাক লেটার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Do you need anything else?",
      "bn": "আর কিছু লাগবে কি?",
      "pr": "ডু ইউ নিড এনিথিং এলস?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will bring more towels.",
      "bn": "আমি আরও তোয়ালে আনছি।",
      "pr": "আই উইল ব্রিং মোর টাওয়েলস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Have a nice day.",
      "bn": "আপনার দিনটা ভালো কাটুক।",
      "pr": "হ্যাভ আ নাইস ডে।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Please clean my room.",
      "bn": "আমার ঘর পরিষ্কার করুন।",
      "pr": "প্লিজ ক্লিন মাই রুম।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not disturb.",
      "bn": "বিরক্ত করবেন না।",
      "pr": "ডু নট ডিসটার্ব।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Can I have extra towels?",
      "bn": "আমি কি বাড়তি তোয়ালে পেতে পারি?",
      "pr": "ক্যান আই হ্যাভ এক্সট্রা টাওয়েলস?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "The air conditioner is not working.",
      "bn": "এসি কাজ করছে না।",
      "pr": "দি এয়ার কন্ডিশনার ইজ নট ওয়ার্কিং।"
    }
  ],
  "traps": [
    {
      "title": "Knock, Know, Now",
      "intro": "K নীরব।",
      "items": [
        {
          "en": "Knock",
          "note": "দরজায় টোকা দেওয়া",
          "say": "Knock"
        },
        {
          "en": "Know",
          "note": "জানা",
          "say": "Know"
        },
        {
          "en": "Now",
          "note": "এখন",
          "say": "Now"
        }
      ],
      "tip": "Knock উচিত \"নক\"। শুরুর K বলা হয় না।"
    },
    {
      "title": "Guest, Guess, Gust",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Guest",
          "note": "অতিথি",
          "say": "Guest"
        },
        {
          "en": "Guess",
          "note": "আন্দাজ",
          "say": "Guess"
        },
        {
          "en": "Gust",
          "note": "দমকা হাওয়া",
          "say": "Gust"
        }
      ],
      "tip": "\"Hotel guest\" মানে হোটেলের অতিথি।"
    },
    {
      "title": "Disturb, Distant, Distance",
      "intro": "শুরুটা এক।",
      "items": [
        {
          "en": "Disturb",
          "note": "বিরক্ত করা",
          "say": "Disturb"
        },
        {
          "en": "Distant",
          "note": "দূরের",
          "say": "Distant"
        },
        {
          "en": "Distance",
          "note": "দূরত্ব",
          "say": "Distance"
        }
      ],
      "tip": "\"Do not disturb\" সাইন থাকলে দরজায় নক করবেন না।"
    }
  ],
  "listening": [
    {
      "say": "Do not disturb.",
      "options": [
        {
          "t": "বিরক্ত করবেন না",
          "ok": true
        },
        {
          "t": "ভেতরে আসুন",
          "ok": false
        },
        {
          "t": "ঘর পরিষ্কার করুন",
          "ok": false
        }
      ],
      "why": "disturb মানে বিরক্ত করা।"
    },
    {
      "say": "Please clean my room.",
      "options": [
        {
          "t": "আমার ঘর পরিষ্কার করুন",
          "ok": true
        },
        {
          "t": "আমার ঘর বন্ধ করুন",
          "ok": false
        },
        {
          "t": "আমার ঘর বিক্রি হবে",
          "ok": false
        }
      ],
      "why": "clean মানে পরিষ্কার।"
    },
    {
      "say": "Can I have extra towels?",
      "options": [
        {
          "t": "আমি কি বাড়তি তোয়ালে পেতে পারি?",
          "ok": true
        },
        {
          "t": "তোয়ালে নিয়ে যাও",
          "ok": false
        },
        {
          "t": "তোয়ালে ফেলে দাও",
          "ok": false
        }
      ],
      "why": "extra মানে বাড়তি।"
    },
    {
      "say": "The air conditioner is not working.",
      "options": [
        {
          "t": "এসি কাজ করছে না",
          "ok": true
        },
        {
          "t": "এসি খুব ভালো",
          "ok": false
        },
        {
          "t": "এসি বিক্রি হবে",
          "ok": false
        }
      ],
      "why": "not working মানে কাজ করছে না।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"অতিথি\" (ইংরেজিতে লিখুন)",
      "answers": [
        "guest"
      ],
      "show": "Guest",
      "why": "Guest = অতিথি। Guess লিখলে হবে আন্দাজ।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Housekeeping! May I come in?",
      "answers": [
        "housekeeping may i come in"
      ],
      "show": "Housekeeping! May I come in?",
      "why": "may I = আমি কি পারি? ভদ্র অনুমতি চাওয়া।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Do you need ___ else?",
      "answers": [
        "anything"
      ],
      "show": "anything",
      "why": "anything else = আর কিছু।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "অতিথির ঘরে ঢুকবেন। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Check for a Do Not Disturb sign",
          "bn": "\"Do Not Disturb\" সাইন দেখুন"
        },
        {
          "en": "Knock and say: Housekeeping",
          "bn": "নক করে বলুন: হাউসকিপিং"
        },
        {
          "en": "Wait for an answer",
          "bn": "উত্তরের অপেক্ষা করুন"
        },
        {
          "en": "Enter only if there is no answer or the guest allows",
          "bn": "উত্তর না এলে বা অনুমতি পেলে ঢুকুন"
        }
      ],
      "why": "হোটেলের নিয়ম ভিন্ন হতে পারে। আপনার ম্যানেজারের নিয়ম মানুন।"
    },
    {
      "ask": "অতিথি ঘরে আছেন। কী করবেন?",
      "steps": [
        {
          "en": "Say: Good morning",
          "bn": "বলুন: সুপ্রভাত"
        },
        {
          "en": "Ask: Shall I clean your room now?",
          "bn": "জিজ্ঞেস করুন: এখন পরিষ্কার করব?"
        },
        {
          "en": "If no, say: I can come back later",
          "bn": "না বললে: পরে আসব"
        },
        {
          "en": "Thank the guest",
          "bn": "অতিথিকে ধন্যবাদ দিন"
        }
      ],
      "why": "অতিথির ইচ্ছাকে সম্মান করুন।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "দরজায় \"Do Not Disturb\" সাইন ঝুলছে।",
      "options": [
        {
          "t": "I knock loudly and enter. (জোরে নক করে ঢুকি)",
          "ok": true
        },
        {
          "t": "I skip this room. (এই ঘর বাদ দিই)",
          "ok": false
        },
        {
          "t": "I tell my supervisor. (সুপারভাইজারকে জানাই)",
          "ok": false
        }
      ],
      "why": "সাইন মানুন। পরে ম্যানেজারকে জানান।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ঘরে অতিথির ব্যাগ ও টাকা পড়ে আছে।",
      "options": [
        {
          "t": "I touch and look at the money. (টাকা ঘাঁটি)",
          "ok": true
        },
        {
          "t": "I do not touch their things. (ওঁদের জিনিস ছুঁই না)",
          "ok": false
        },
        {
          "t": "I clean around their things. (জিনিস বাঁচিয়ে পরিষ্কার করি)",
          "ok": false
        }
      ],
      "why": "অতিথির জিনিস ছোঁয়া ঠিক নয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "অতিথি একটা প্রশ্ন করলেন, বুঝতে পারেননি।",
      "options": [
        {
          "t": "I say yes and walk away. (হ্যাঁ বলে চলে যাই)",
          "ok": true
        },
        {
          "t": "I say: Sorry, please say it again. (আবার বলতে বলি)",
          "ok": false
        },
        {
          "t": "I call my supervisor. (সুপারভাইজারকে ডাকি)",
          "ok": false
        }
      ],
      "why": "না বুঝে \"yes\" বললে ভুল হতে পারে।"
    }
  ],
  "speak": [
    0,
    1,
    3
  ],
  "dialogue": [
    {
      "boss": "Who is it?",
      "bn": "কে?",
      "choices": [
        {
          "stars": 3,
          "en": "Housekeeping, sir. May I come in?",
          "reply": "Please come back later.",
          "replyBn": "পরে এসো।",
          "tip": "দারুণ! ভদ্র পরিচয়।"
        },
        {
          "stars": 2,
          "en": "Me.",
          "reply": "Who?",
          "replyBn": "কে?",
          "tip": "\"Housekeeping\" বলুন।"
        },
        {
          "stars": 1,
          "en": "Open the door.",
          "reply": "Excuse me?",
          "replyBn": "কী বললে?",
          "tip": "দরজা খুলতে বলবেন না। অনুমতি চান।"
        }
      ]
    },
    {
      "boss": "Can you clean my room now?",
      "bn": "এখন আমার ঘর পরিষ্কার করতে পারবে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. It will take twenty minutes.",
          "reply": "Okay. Thank you.",
          "replyBn": "ঠিক আছে। ধন্যবাদ।",
          "tip": "দারুণ! সময়ও জানালেন।"
        },
        {
          "stars": 2,
          "en": "Maybe.",
          "reply": "Please tell me.",
          "replyBn": "বলে দাও।",
          "tip": "\"Maybe\" নয়। হ্যাঁ বা না বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Why not?",
          "replyBn": "কেন না?",
          "tip": "না পারলে ভদ্রভাবে কারণ বলুন।"
        }
      ]
    },
    {
      "boss": "I need extra towels.",
      "bn": "আমার বাড়তি তোয়ালে লাগবে।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will bring them in five minutes.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ! সময় জানালেন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "সময়ও বলুন।"
        },
        {
          "stars": 1,
          "en": "Ask reception.",
          "reply": "Why?",
          "replyBn": "কেন?",
          "tip": "\"I will tell reception\" বলুন।"
        }
      ]
    },
    {
      "boss": "The AC is not working.",
      "bn": "এসি কাজ করছে না।",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. I will tell the supervisor now.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ! ক্ষমা ও পদক্ষেপ।"
        },
        {
          "stars": 2,
          "en": "I don't know.",
          "reply": "Please check.",
          "replyBn": "দেখো।",
          "tip": "আগে সুপারভাইজারকে জানান।"
        },
        {
          "stars": 1,
          "en": "Not my job.",
          "reply": "I will complain.",
          "replyBn": "আমি অভিযোগ করব।",
          "tip": "অতিথির সমস্যা শুনে সাহায্য করুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "অতিথির ঘরে ঢোকার আগে নক করতে হয়।",
      "a": true,
      "why": "নক করে নিজের পরিচয় দিন।"
    },
    {
      "q": "\"Do Not Disturb\" সাইন থাকলে নক না করাই ভালো।",
      "a": true,
      "why": "সাইন মানুন। ম্যানেজারকে জানান।"
    },
    {
      "q": "অতিথির টাকা বা জিনিসে হাত দেওয়া যায়।",
      "a": false,
      "why": "অতিথির জিনিস ছোঁবেন না।"
    },
    {
      "q": "\"Knock\" শব্দের K উচ্চারণ হয় না।",
      "a": true,
      "why": "Knock = নক।"
    },
    {
      "q": "না বুঝলে \"yes\" বলে চলে যাওয়া উচিত।",
      "a": false,
      "why": "আবার বলতে বলুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Housekeeping! May I come in?",
        "bn": "হাউসকিপিং! আমি কি ভেতরে আসতে পারি?"
      },
      {
        "en": "Do you need anything else?",
        "bn": "আর কিছু লাগবে কি?"
      },
      {
        "en": "I can come back later.",
        "bn": "আমি পরে আবার আসতে পারি।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কোম্পানির নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Trash, Laundry & Supplies",
    "id": "cln-trash"
  }
};
