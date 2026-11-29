window.LESSON = {
  "id": "hsm-elder",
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
    "নতুন গৃহকর্মী",
    "দক্ষ গৃহকর্মী",
    "ভরসার গৃহকর্মী"
  ],
  "who": "গৃহকর্মী",
  "title": "Elder Care at Home",
  "titleBn": "বাড়িতে বয়স্কের সেবা",
  "scene": "বয়স্ক মানুষকে সাহায্য করার সময় নিজের ও তাঁর নিরাপত্তা, দুটোই দেখতে হয়। বলতে শিখুন কী লাগবে।",
  "hook": {
    "en": "I cannot lift him alone. I need help.",
    "bn": "আমি তাকে একা তুলতে পারব না। আমার সাহায্য লাগবে।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Do you need water?",
      "bn": "আপনার কি পানি লাগবে?",
      "pr": "ডু ইউ নিড ওয়াটার?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please hold my arm.",
      "bn": "দয়া করে আমার হাত ধরুন।",
      "pr": "প্লিজ হোল্ড মাই আর্ম।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Are you in pain?",
      "bn": "আপনার কি ব্যথা আছে?",
      "pr": "আর ইউ ইন পেইন?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I cannot lift him alone.",
      "bn": "আমি তাকে একা তুলতে পারব না।",
      "pr": "আই ক্যানট লিফট হিম অ্যালোন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please help me, madam.",
      "bn": "ম্যাডাম, দয়া করে সাহায্য করুন।",
      "pr": "প্লিজ হেল্প মি, ম্যাডাম।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is it time for his medicine?",
      "bn": "এখন কি তার ওষুধের সময়?",
      "pr": "ইজ ইট টাইম ফর হিজ মেডিসিন?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Help him walk slowly.",
      "bn": "তাকে ধীরে হাঁটতে সাহায্য করো।",
      "pr": "হেল্প হিম ওয়াক স্লোলি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not lift him alone.",
      "bn": "তাকে একা তুলো না।",
      "pr": "ডু নট লিফট হিম অ্যালোন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Give him his medicine at nine.",
      "bn": "নয়টায় তার ওষুধ দাও।",
      "pr": "গিভ হিম হিজ মেডিসিন অ্যাট নাইন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Call the doctor if he falls.",
      "bn": "সে পড়ে গেলে ডাক্তার ডাকো।",
      "pr": "কল দ্য ডক্টর ইফ হি ফলস।"
    }
  ],
  "traps": [
    {
      "title": "Pain, Pen, Pan",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Pain",
          "note": "ব্যথা",
          "say": "Pain"
        },
        {
          "en": "Pen",
          "note": "কলম",
          "say": "Pen"
        },
        {
          "en": "Pan",
          "note": "কড়াই",
          "say": "Pan"
        }
      ],
      "tip": "\"I have pain\" মানে আমার ব্যথা।"
    },
    {
      "title": "Lift, Left, Lip",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Lift",
          "note": "তোলা",
          "say": "Lift"
        },
        {
          "en": "Left",
          "note": "বাঁ",
          "say": "Left"
        },
        {
          "en": "Lip",
          "note": "ঠোঁট",
          "say": "Lip"
        }
      ],
      "tip": "\"Do not lift\" মানে তুলো না।"
    },
    {
      "title": "Fall, Fell, Fail",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Fall",
          "note": "পড়ে যাওয়া",
          "say": "Fall"
        },
        {
          "en": "Fell",
          "note": "পড়ে গিয়েছিল",
          "say": "Fell"
        },
        {
          "en": "Fail",
          "note": "ব্যর্থ",
          "say": "Fail"
        }
      ],
      "tip": "\"He fell\" মানে সে পড়ে গেছে।"
    }
  ],
  "listening": [
    {
      "say": "Help him walk slowly.",
      "options": [
        {
          "t": "তাকে ধীরে হাঁটতে সাহায্য করো",
          "ok": true
        },
        {
          "t": "তাকে দৌড়াতে বলো",
          "ok": false
        },
        {
          "t": "তাকে বসিয়ে দাও",
          "ok": false
        }
      ],
      "why": "help মানে সাহায্য। slowly মানে ধীরে।"
    },
    {
      "say": "Do not lift him alone.",
      "options": [
        {
          "t": "তাকে একা তুলো না",
          "ok": true
        },
        {
          "t": "তাকে একা তোলো",
          "ok": false
        },
        {
          "t": "তাকে ফেলে দাও",
          "ok": false
        }
      ],
      "why": "alone মানে একা।"
    },
    {
      "say": "Give him his medicine at nine.",
      "options": [
        {
          "t": "নয়টায় তার ওষুধ দাও",
          "ok": true
        },
        {
          "t": "নয়টায় তাকে ঘুম পাড়াও",
          "ok": false
        },
        {
          "t": "নয়টায় বাইরে নিয়ে যাও",
          "ok": false
        }
      ],
      "why": "medicine মানে ওষুধ।"
    },
    {
      "say": "Call the doctor if he falls.",
      "options": [
        {
          "t": "সে পড়ে গেলে ডাক্তার ডাকো",
          "ok": true
        },
        {
          "t": "সে পড়ে গেলে চুপ থাকো",
          "ok": false
        },
        {
          "t": "সে পড়ে গেলে ঘুমাও",
          "ok": false
        }
      ],
      "why": "falls মানে পড়ে যায়।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ব্যথা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "pain"
      ],
      "show": "Pain",
      "why": "Pain = ব্যথা। \"Are you in pain?\"",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Do not lift him alone.",
      "answers": [
        "do not lift him alone"
      ],
      "show": "Do not lift him alone.",
      "why": "lift = তোলা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Please ___ my arm.",
      "answers": [
        "hold"
      ],
      "show": "hold",
      "why": "hold = ধরা। Please hold my arm.",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "বয়স্ক মানুষ বিছানা থেকে উঠবেন। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Say: Good morning. Are you okay?",
          "bn": "বলুন: সুপ্রভাত। ঠিক আছেন?"
        },
        {
          "en": "Say: I will help you sit up slowly",
          "bn": "বলুন: ধীরে বসতে সাহায্য করব"
        },
        {
          "en": "Check the floor is dry",
          "bn": "মেঝে শুকনো কি না দেখুন"
        },
        {
          "en": "Help him stand and walk slowly",
          "bn": "দাঁড়াতে ও ধীরে হাঁটতে সাহায্য করুন"
        }
      ],
      "why": "গৃহকর্মী গাইড: বড় মানুষকে প্রায় সব ক্ষেত্রে একা তুলবেন না।"
    },
    {
      "ask": "তিনি পড়ে গেছেন। কী করবেন?",
      "steps": [
        {
          "en": "Stay calm and stay with him",
          "bn": "শান্ত থেকে কাছে থাকুন"
        },
        {
          "en": "Do not lift him alone",
          "bn": "একা তুলবেন না"
        },
        {
          "en": "Call madam or sir at once",
          "bn": "সঙ্গে সঙ্গে ম্যাডাম বা স্যারকে ডাকুন"
        },
        {
          "en": "Call for help if needed",
          "bn": "দরকারে সাহায্য ডাকুন"
        }
      ],
      "why": "ভুল ভাবে তুললে দুজনেরই আঘাত লাগতে পারে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "বয়স্ক মানুষ পড়ে গেছেন, আপনি একা।",
      "options": [
        {
          "t": "I lift him alone quickly. (একা দ্রুত তুলি)",
          "ok": true
        },
        {
          "t": "I stay with him and call for help. (কাছে থেকে সাহায্য ডাকি)",
          "ok": false
        },
        {
          "t": "I call madam. (ম্যাডামকে ডাকি)",
          "ok": false
        }
      ],
      "why": "একা তুললে দুজনেরই আঘাত লাগতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "তাঁর ওষুধের সময়, কিন্তু আপনি জানেন না কোনটা।",
      "options": [
        {
          "t": "I give any medicine. (যেকোনো ওষুধ দিই)",
          "ok": true
        },
        {
          "t": "I ask madam. (ম্যাডামকে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I wait for instructions. (নির্দেশের অপেক্ষা করি)",
          "ok": false
        }
      ],
      "why": "ওষুধ নিয়ে আন্দাজ নয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "মেঝে ভেজা, তিনি হাঁটতে চাইছেন।",
      "options": [
        {
          "t": "I let him walk. (হাঁটতে দিই)",
          "ok": true
        },
        {
          "t": "I dry the floor first. (আগে মেঝে শুকাই)",
          "ok": false
        },
        {
          "t": "I say: Please wait. (অপেক্ষা করতে বলি)",
          "ok": false
        }
      ],
      "why": "ভেজা মেঝেতে পিছলে পড়ার ভয়।"
    }
  ],
  "speak": [
    0,
    3,
    4
  ],
  "dialogue": [
    {
      "boss": "Please help me stand up.",
      "bn": "আমাকে উঠে দাঁড়াতে সাহায্য করো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Please hold my arm. We will go slowly.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ! ধীরে ও নিরাপদে।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Quick.",
          "replyBn": "তাড়াতাড়ি।",
          "tip": "\"slowly\" বলুন।"
        },
        {
          "stars": 1,
          "en": "I cannot.",
          "reply": "Please try.",
          "replyBn": "চেষ্টা করো।",
          "tip": "\"I need help\" বলে সাহায্য ডাকুন।"
        }
      ]
    },
    {
      "boss": "I have pain in my leg.",
      "bn": "আমার পায়ে ব্যথা।",
      "choices": [
        {
          "stars": 3,
          "en": "I am sorry, sir. I will call madam. Please sit down.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ! সহানুভূতি ও পদক্ষেপ।"
        },
        {
          "stars": 2,
          "en": "Where?",
          "reply": "Here.",
          "replyBn": "এখানে।",
          "tip": "\"Where is the pain?\" বলুন।"
        },
        {
          "stars": 1,
          "en": "It is okay.",
          "reply": "It is not.",
          "replyBn": "ঠিক না।",
          "tip": "উড়িয়ে দেবেন না।"
        }
      ]
    },
    {
      "boss": "Did I take my medicine?",
      "bn": "আমি কি ওষুধ খেয়েছি?",
      "choices": [
        {
          "stars": 3,
          "en": "I will check with madam, sir. Please wait a moment.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! আন্দাজ নয়, জেনে বললেন।"
        },
        {
          "stars": 2,
          "en": "I think so.",
          "reply": "Check.",
          "replyBn": "দেখো।",
          "tip": "ওষুধে আন্দাজ নয়।"
        },
        {
          "stars": 1,
          "en": "Yes.",
          "reply": "Are you sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "না জেনে \"yes\" বলবেন না।"
        }
      ]
    },
    {
      "boss": "I want to go to the bathroom.",
      "bn": "আমি বাথরুমে যেতে চাই।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will help you. The floor is dry. Please hold my arm.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ! মেঝের কথাও বললেন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Come.",
          "replyBn": "এসো।",
          "tip": "ধীরে ও সাবধানে সাহায্য করুন।"
        },
        {
          "stars": 1,
          "en": "Wait.",
          "reply": "I cannot wait.",
          "replyBn": "আমি অপেক্ষা করতে পারি না।",
          "tip": "দেরি করবেন না।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "বড় মানুষকে প্রায় সব ক্ষেত্রে একা তুলবেন না।",
      "a": true,
      "why": "গৃহকর্মী গাইড: বড় মানুষকে একা তুলবেন না। সাহায্য ও যন্ত্র চান।"
    },
    {
      "q": "ওষুধ নিয়ে আন্দাজে দেওয়া যায়।",
      "a": false,
      "why": "ম্যাডাম বা ডাক্তারকে জিজ্ঞেস করুন।"
    },
    {
      "q": "হাঁটার আগে মেঝে শুকনো কি না দেখা উচিত।",
      "a": true,
      "why": "পিছলে পড়া ঠেকাতে।"
    },
    {
      "q": "\"Pain\" মানে ব্যথা।",
      "a": true,
      "why": "pain = ব্যথা।"
    },
    {
      "q": "পড়ে গেলে একা দ্রুত তুলে ফেলা ভালো।",
      "a": false,
      "why": "কাছে থেকে সাহায্য ডাকুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Are you in pain?",
        "bn": "আপনার কি ব্যথা আছে?"
      },
      {
        "en": "I cannot lift him alone.",
        "bn": "আমি তাকে একা তুলতে পারব না।"
      },
      {
        "en": "Please help me, madam.",
        "bn": "ম্যাডাম, দয়া করে সাহায্য করুন।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার চাকরির চুক্তি, পরিবারের নিয়ম ও দেশের আইন সবার আগে।"
  },
  "next": {
    "title": "Talking to Madam & Sir",
    "id": "hsm-family"
  }
};
