window.LESSON = {
  "id": "sf-check",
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
  "title": "Checking Before the Pour",
  "titleBn": "কংক্রিট ঢালার আগে পরীক্ষা",
  "scene": "O*NET: এই কাজে নির্ভুলতা জরুরি, ভুল গুরুতর হতে পারে। ঢালার আগে রড ঠিক আছে কি না ফোরম্যান ও দলের সাথে দেখে নিন।",
  "hook": {
    "en": "Do not pour yet. Check the steel.",
    "bn": "এখনই ঢালবেন না। রড দেখুন।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Is the steel ready for the pour?",
      "bn": "রড কি ঢালার জন্য তৈরি?",
      "pr": "ইজ দ্য স্টিল রেডি ফর দ্য পোর?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "One bar is missing here.",
      "bn": "এখানে একটা রড কম।",
      "pr": "ওয়ান বার ইজ মিসিং হিয়ার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please check my work.",
      "bn": "দয়া করে আমার কাজ দেখুন।",
      "pr": "প্লিজ চেক মাই ওয়ার্ক।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Some ties are loose.",
      "bn": "কিছু বাঁধন ঢিলা।",
      "pr": "সাম টাইস আর লুস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please wait. I am not finished.",
      "bn": "দয়া করে অপেক্ষা করুন। আমার কাজ শেষ হয়নি।",
      "pr": "প্লিজ ওয়েট। আই অ্যাম নট ফিনিশ্ড।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The forms are dirty.",
      "bn": "ফর্ম নোংরা।",
      "pr": "দ্য ফর্মস আর ডার্টি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Check the spacing again.",
      "bn": "ফাঁক আবার দেখো।",
      "pr": "চেক দ্য স্পেইসিং অ্যাগেইন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Fix it before the pour.",
      "bn": "ঢালার আগে ঠিক করো।",
      "pr": "ফিক্স ইট বিফোর দ্য পোর।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Clean out the forms.",
      "bn": "ফর্ম পরিষ্কার করো।",
      "pr": "ক্লিন আউট দ্য ফর্মস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wait for the foreman to check.",
      "bn": "ফোরম্যানের পরীক্ষার অপেক্ষা করো।",
      "pr": "ওয়েট ফর দ্য ফোরম্যান টু চেক।"
    }
  ],
  "traps": [
    {
      "title": "Pour, Poor, Power",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Pour",
          "note": "ঢালা",
          "say": "Pour"
        },
        {
          "en": "Poor",
          "note": "গরিব",
          "say": "Poor"
        },
        {
          "en": "Power",
          "note": "শক্তি",
          "say": "Power"
        }
      ],
      "tip": "\"the pour\" মানে কংক্রিট ঢালা।"
    },
    {
      "title": "Missing, Mixing, Messing",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Missing",
          "note": "কম, নেই",
          "say": "Missing"
        },
        {
          "en": "Mixing",
          "note": "মেশানো",
          "say": "Mixing"
        },
        {
          "en": "Messing",
          "note": "এলোমেলো করা",
          "say": "Messing"
        }
      ],
      "tip": "\"missing\" মানে নেই বা কম।"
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
          "note": "হারানো গেছে",
          "say": "Lost"
        }
      ],
      "tip": "\"loose\" মানে ঢিলা।"
    }
  ],
  "listening": [
    {
      "say": "Check the spacing again.",
      "options": [
        {
          "t": "ফাঁক আবার দেখো",
          "ok": true
        },
        {
          "t": "ফাঁক বদলে ফেলো",
          "ok": false
        },
        {
          "t": "ফাঁক ভুলে যাও",
          "ok": false
        }
      ],
      "why": "again মানে আবার।"
    },
    {
      "say": "Fix it before the pour.",
      "options": [
        {
          "t": "ঢালার আগে ঠিক করো",
          "ok": true
        },
        {
          "t": "ঢালার পরে ঠিক করো",
          "ok": false
        },
        {
          "t": "ঠিক করো না",
          "ok": false
        }
      ],
      "why": "before মানে আগে।"
    },
    {
      "say": "Clean out the forms.",
      "options": [
        {
          "t": "ফর্ম পরিষ্কার করো",
          "ok": true
        },
        {
          "t": "ফর্ম নোংরা রাখো",
          "ok": false
        },
        {
          "t": "ফর্ম ভাঙো",
          "ok": false
        }
      ],
      "why": "clean মানে পরিষ্কার।"
    },
    {
      "say": "Wait for the foreman to check.",
      "options": [
        {
          "t": "ফোরম্যানের পরীক্ষার অপেক্ষা করো",
          "ok": true
        },
        {
          "t": "না দেখে ঢালো",
          "ok": false
        },
        {
          "t": "চলে যাও",
          "ok": false
        }
      ],
      "why": "wait মানে অপেক্ষা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ঢালা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "pour"
      ],
      "show": "Pour",
      "why": "Pour = ঢালা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "One bar is missing here.",
      "answers": [
        "one bar is missing here"
      ],
      "show": "One bar is missing here.",
      "why": "missing = কম।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Fix it ___ the pour.",
      "answers": [
        "before"
      ],
      "show": "before",
      "why": "before = আগে।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "ঢালার আগে কোন ক্রমে দেখবেন?",
      "steps": [
        {
          "en": "Check the number of bars",
          "bn": "রডের সংখ্যা দেখুন"
        },
        {
          "en": "Check the spacing and ties",
          "bn": "ফাঁক ও বাঁধন দেখুন"
        },
        {
          "en": "Check the sharp ends are covered",
          "bn": "খোলা মাথা ঢাকা কি না দেখুন"
        },
        {
          "en": "Ask the foreman to check",
          "bn": "ফোরম্যানকে দেখতে বলুন"
        }
      ],
      "why": "O*NET: নির্ভুলতা জরুরি, ভুল গুরুতর।"
    },
    {
      "ask": "ফোরম্যান ঢালতে চাইছেন, কিন্তু একটা রড কম। কী করবেন?",
      "steps": [
        {
          "en": "Say: Please wait",
          "bn": "বলুন: অপেক্ষা করুন"
        },
        {
          "en": "Show the problem",
          "bn": "সমস্যাটা দেখান"
        },
        {
          "en": "Fix it",
          "bn": "ঠিক করুন"
        },
        {
          "en": "Say: It is ready",
          "bn": "বলুন: তৈরি"
        }
      ],
      "why": "ঢালার পর ভুল ফেরানো কঠিন।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "একটা রড কম, ঢালার সময় চলে এসেছে।",
      "options": [
        {
          "t": "I stay quiet. (চুপ থাকি)",
          "ok": true
        },
        {
          "t": "I say: please wait. (অপেক্ষা করতে বলি)",
          "ok": false
        },
        {
          "t": "I show the missing bar. (কম রড দেখাই)",
          "ok": false
        }
      ],
      "why": "ঢালার পর ঠিক করা কঠিন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ফর্মে ময়লা পড়ে আছে।",
      "options": [
        {
          "t": "I leave it. (রেখে দিই)",
          "ok": true
        },
        {
          "t": "I clean it. (পরিষ্কার করি)",
          "ok": false
        },
        {
          "t": "I tell the foreman. (জানাই)",
          "ok": false
        }
      ],
      "why": "পরিষ্কার ফর্ম ভালো কাজের জন্য।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "কাজ শেষ হয়নি, বলছেন শেষ।",
      "options": [
        {
          "t": "I say it is done. (শেষ বলি)",
          "ok": true
        },
        {
          "t": "I say the truth. (সত্য বলি)",
          "ok": false
        },
        {
          "t": "I say how long. (কত সময় লাগবে বলি)",
          "ok": false
        }
      ],
      "why": "ভুল তথ্য বিপদ ডাকে।"
    }
  ],
  "speak": [
    0,
    2,
    4
  ],
  "dialogue": [
    {
      "boss": "Is the steel ready?",
      "bn": "রড কি তৈরি?",
      "choices": [
        {
          "stars": 3,
          "en": "Not yet, sir. One bar is missing. Please wait.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Almost.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Yes.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Did you check the ties?",
      "bn": "বাঁধন কি দেখেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Two were loose. I fixed them.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I think so.",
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
      "boss": "Pour now. We are late.",
      "bn": "এখনই ঢালো। দেরি হচ্ছে।",
      "choices": [
        {
          "stars": 3,
          "en": "Sir, please let me fix this first. It is important.",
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
      "boss": "Are the forms clean?",
      "bn": "ফর্ম কি পরিষ্কার?",
      "choices": [
        {
          "stars": 3,
          "en": "Not yet, sir. I will clean them now.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Maybe.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Yes.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "একটা রড কম থাকলেও ঢালা যায়।",
      "a": false,
      "why": "আগে ঠিক করুন।"
    },
    {
      "q": "\"Pour\" মানে ঢালা।",
      "a": true,
      "why": "pour।"
    },
    {
      "q": "O*NET: এই কাজে নির্ভুলতা জরুরি।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "ঢালার আগে ফোরম্যানকে দেখতে বলা ভালো।",
      "a": true,
      "why": "ভুল কমে।"
    },
    {
      "q": "তাড়া থাকলে ভুল লুকানো ঠিক।",
      "a": false,
      "why": "সত্য বলুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Is the steel ready for the pour?",
        "bn": "রড কি ঢালার জন্য তৈরি?"
      },
      {
        "en": "One bar is missing here.",
        "bn": "এখানে একটা রড কম।"
      },
      {
        "en": "Please wait. I am not finished.",
        "bn": "দয়া করে অপেক্ষা করুন। আমার কাজ শেষ হয়নি।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Steel Fixer Team, Foreman & Pay",
    "id": "sf-team"
  }
};
