window.LESSON = {
  "id": "cln-shift",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    2,
    3,
    6
  ],
  "ranks": [
    "নতুন ক্লিনার",
    "দক্ষ ক্লিনার",
    "ভরসার ক্লিনার"
  ],
  "who": "ক্লিনার",
  "title": "Shifts, Supervisor & Checklist",
  "titleBn": "শিফট, সুপারভাইজার ও চেকলিস্ট",
  "scene": "কাজের সময়, ছুটি আর চেকলিস্ট বোঝা না গেলে ভুল হয়। না বুঝলে জিজ্ঞেস করাই বুদ্ধিমানের কাজ।",
  "hook": {
    "en": "What time does my shift start?",
    "bn": "আমার শিফট কটায় শুরু?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "What time does my shift start?",
      "bn": "আমার শিফট কটায় শুরু?",
      "pr": "হোয়াট টাইম ডাজ মাই শিফট স্টার্ট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "When is my day off?",
      "bn": "আমার ছুটি কবে?",
      "pr": "হোয়েন ইজ মাই ডে অফ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I do not understand. Please show me.",
      "bn": "আমি বুঝিনি। দয়া করে দেখিয়ে দিন।",
      "pr": "আই ডু নট আন্ডারস্ট্যান্ড। প্লিজ শো মি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please say it again, slowly.",
      "bn": "দয়া করে ধীরে আবার বলুন।",
      "pr": "প্লিজ সে ইট অ্যাগেইন, স্লোলি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I have finished my checklist.",
      "bn": "আমি আমার চেকলিস্ট শেষ করেছি।",
      "pr": "আই হ্যাভ ফিনিশড মাই চেকলিস্ট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can I take a short break?",
      "bn": "আমি কি একটু বিরতি নিতে পারি?",
      "pr": "ক্যান আই টেক আ শর্ট ব্রেক?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Your shift starts at seven.",
      "bn": "তোমার শিফট সাতটায় শুরু।",
      "pr": "ইওর শিফট স্টার্টস অ্যাট সেভেন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Follow the checklist.",
      "bn": "চেকলিস্ট মেনে কাজ করো।",
      "pr": "ফলো দ্য চেকলিস্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Work with your team.",
      "bn": "দলের সাথে কাজ করো।",
      "pr": "ওয়ার্ক উইথ ইওর টিম।"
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
      "title": "Shift, Sheet, Short",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Shift",
          "note": "কাজের পালা",
          "say": "Shift"
        },
        {
          "en": "Sheet",
          "note": "চাদর, কাগজ",
          "say": "Sheet"
        },
        {
          "en": "Short",
          "note": "ছোট",
          "say": "Short"
        }
      ],
      "tip": "\"My shift\" মানে আমার কাজের পালা।"
    },
    {
      "title": "Break, Brake, Brick",
      "intro": "শুনতে এক।",
      "items": [
        {
          "en": "Break",
          "note": "বিরতি, ভাঙা",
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
      "tip": "\"Take a break\" মানে বিরতি নিন।"
    },
    {
      "title": "Checklist, Check, Chicken",
      "intro": "শুরুটা এক।",
      "items": [
        {
          "en": "Checklist",
          "note": "কাজের তালিকা",
          "say": "Checklist"
        },
        {
          "en": "Check",
          "note": "দেখা, যাচাই",
          "say": "Check"
        },
        {
          "en": "Chicken",
          "note": "মুরগি",
          "say": "Chicken"
        }
      ],
      "tip": "\"Follow the checklist\" মানে তালিকা মেনে কাজ করুন।"
    }
  ],
  "listening": [
    {
      "say": "Your shift starts at seven.",
      "options": [
        {
          "t": "তোমার শিফট সাতটায় শুরু",
          "ok": true
        },
        {
          "t": "তোমার শিফট শেষ",
          "ok": false
        },
        {
          "t": "তুমি ছুটিতে",
          "ok": false
        }
      ],
      "why": "starts at seven মানে সাতটায় শুরু।"
    },
    {
      "say": "Follow the checklist.",
      "options": [
        {
          "t": "চেকলিস্ট মেনে কাজ করো",
          "ok": true
        },
        {
          "t": "চেকলিস্ট ছিঁড়ে ফেলো",
          "ok": false
        },
        {
          "t": "চেকলিস্ট লুকাও",
          "ok": false
        }
      ],
      "why": "follow মানে মেনে চলা।"
    },
    {
      "say": "Work with your team.",
      "options": [
        {
          "t": "দলের সাথে কাজ করো",
          "ok": true
        },
        {
          "t": "একা কাজ করো",
          "ok": false
        },
        {
          "t": "বাড়ি যাও",
          "ok": false
        }
      ],
      "why": "team মানে দল।"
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
      "ask": "Write in English: \"ছুটি\" (ইংরেজিতে লিখুন)",
      "answers": [
        "day off",
        "off",
        "holiday",
        "leave"
      ],
      "show": "Day off",
      "why": "Day off = ছুটির দিন।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Please say it again, slowly.",
      "answers": [
        "please say it again slowly"
      ],
      "show": "Please say it again, slowly.",
      "why": "slowly = ধীরে।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "I have finished my ___.",
      "answers": [
        "checklist"
      ],
      "show": "checklist",
      "why": "checklist = চেকলিস্ট।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "সুপারভাইজার নতুন কাজ দিলেন, বুঝতে পারেননি। কী করবেন?",
      "steps": [
        {
          "en": "Listen carefully",
          "bn": "মন দিয়ে শুনুন"
        },
        {
          "en": "Say: I do not understand",
          "bn": "বলুন: আমি বুঝিনি"
        },
        {
          "en": "Ask: Please show me",
          "bn": "বলুন: দেখিয়ে দিন"
        },
        {
          "en": "Repeat the task to confirm",
          "bn": "কাজটা দোহরে নিশ্চিত হন"
        }
      ],
      "why": "OSHA (যুক্তরাষ্ট্র): কর্মীকে এমন ভাষায় প্রশিক্ষণ দেওয়া উচিত যা তিনি বোঝেন। না বুঝলে জিজ্ঞেস করা ঠিক।"
    },
    {
      "ask": "শিফট শেষ। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Finish the checklist",
          "bn": "চেকলিস্ট শেষ করুন"
        },
        {
          "en": "Put the tools back",
          "bn": "যন্ত্র জায়গায় রাখুন"
        },
        {
          "en": "Tell the supervisor",
          "bn": "সুপারভাইজারকে জানান"
        },
        {
          "en": "Leave on time",
          "bn": "সময়মতো বের হন"
        }
      ],
      "why": "কিছু বাকি থাকলে বলে যান।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "কাজ বুঝতে পারেননি।",
      "options": [
        {
          "t": "I guess and start. (আন্দাজে শুরু করি)",
          "ok": true
        },
        {
          "t": "I ask the supervisor. (সুপারভাইজারকে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I ask a teammate. (সহকর্মীকে জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "না বুঝে কাজ করলে ভুল হয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "চেকলিস্টে একটা কাজ বাকি, কিন্তু সময় শেষ।",
      "options": [
        {
          "t": "I tick it without doing. (না করে টিক দিই)",
          "ok": true
        },
        {
          "t": "I tell the supervisor. (সুপারভাইজারকে জানাই)",
          "ok": false
        },
        {
          "t": "I finish it quickly if possible. (সম্ভব হলে তাড়াতাড়ি শেষ করি)",
          "ok": false
        }
      ],
      "why": "না করে টিক দেওয়া মিথ্যা।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "শিফটে দেরি হবে।",
      "options": [
        {
          "t": "I come late and say nothing. (দেরিতে এসে কিছু বলি না)",
          "ok": true
        },
        {
          "t": "I call and tell. (আগে ফোনে জানাই)",
          "ok": false
        },
        {
          "t": "I send a message. (মেসেজ পাঠাই)",
          "ok": false
        }
      ],
      "why": "আগে জানালে কাজ সামলানো যায়।"
    }
  ],
  "speak": [
    0,
    2,
    3
  ],
  "dialogue": [
    {
      "boss": "Do you understand the checklist?",
      "bn": "তুমি কি চেকলিস্ট বুঝেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Not fully, sir. Please show me the first part.",
          "reply": "Okay. Come here.",
          "replyBn": "ঠিক আছে। এখানে এসো।",
          "tip": "দারুণ! সৎভাবে সাহায্য চাইলেন।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Show me.",
          "replyBn": "দেখাও।",
          "tip": "না বুঝে \"yes\" বলবেন না।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Why not?",
          "replyBn": "কেন না?",
          "tip": "\"No\" বলে থামবেন না। সাহায্য চান।"
        }
      ]
    },
    {
      "boss": "You are late. Why?",
      "bn": "তুমি দেরি করেছ। কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. The bus was late. I will come early tomorrow.",
          "reply": "Okay. Do not be late again.",
          "replyBn": "ঠিক আছে। আর দেরি করো না।",
          "tip": "দারুণ! ক্ষমা, কারণ, প্রতিশ্রুতি।"
        },
        {
          "stars": 2,
          "en": "Traffic.",
          "reply": "Call me next time.",
          "replyBn": "পরের বার ফোন করো।",
          "tip": "আগে ফোনে জানান।"
        },
        {
          "stars": 1,
          "en": "It is not my fault.",
          "reply": "It is your job.",
          "replyBn": "এটা তোমার দায়িত্ব।",
          "tip": "দোষ চাপাবেন না।"
        }
      ]
    },
    {
      "boss": "Can you work extra today?",
      "bn": "আজ কি বাড়তি কাজ করতে পারবে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. How many hours? Is it paid?",
          "reply": "Two hours. Yes, paid.",
          "replyBn": "দুই ঘণ্টা। হ্যাঁ, বেতনসহ।",
          "tip": "দারুণ! সময় ও টাকার কথা জিজ্ঞেস করলেন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "সময় আর বেতনের কথাও জিজ্ঞেস করুন।"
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
      "boss": "Is everything finished?",
      "bn": "সব কি শেষ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I have finished the checklist and put the tools back.",
          "reply": "Good. You can go.",
          "replyBn": "ভালো। তুমি যেতে পারো।",
          "tip": "দারুণ! পরিষ্কার রিপোর্ট।"
        },
        {
          "stars": 2,
          "en": "Almost.",
          "reply": "Finish it.",
          "replyBn": "শেষ করো।",
          "tip": "বাকি কী তা বলুন।"
        },
        {
          "stars": 1,
          "en": "I am tired.",
          "reply": "Finish first.",
          "replyBn": "আগে শেষ করো।",
          "tip": "আগে কাজ শেষ করুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "কাজ না বুঝলে আন্দাজে করা ভালো।",
      "a": false,
      "why": "জিজ্ঞেস করুন: \"Please show me.\""
    },
    {
      "q": "OSHA বলছে, কেমিক্যালের প্রশিক্ষণ কর্মীর বোঝা ভাষায় হওয়া উচিত।",
      "a": true,
      "why": "OSHA ক্লিনিং সূত্র: প্রশিক্ষণ এমন ভাষায় যা কর্মী বোঝেন।"
    },
    {
      "q": "\"Shift\" মানে কাজের পালা।",
      "a": true,
      "why": "shift = শিফট।"
    },
    {
      "q": "না করে চেকলিস্টে টিক দেওয়া ঠিক।",
      "a": false,
      "why": "সৎভাবে জানান।"
    },
    {
      "q": "দেরি হলে আগে জানানো ভালো।",
      "a": true,
      "why": "আগে জানালে কাজ সামলানো যায়।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Please say it again, slowly.",
        "bn": "দয়া করে ধীরে আবার বলুন।"
      },
      {
        "en": "I do not understand. Please show me.",
        "bn": "আমি বুঝিনি। দয়া করে দেখিয়ে দিন।"
      },
      {
        "en": "I have finished my checklist.",
        "bn": "আমি আমার চেকলিস্ট শেষ করেছি।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কোম্পানির নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  }
};
