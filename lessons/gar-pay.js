window.LESSON = {
  "id": "gar-pay",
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
    "নতুন সেলাই কর্মী",
    "দক্ষ সেলাই কর্মী",
    "ভরসার সেলাই কর্মী"
  ],
  "who": "গার্মেন্টস কর্মী",
  "title": "Overtime, Pay & Breaks",
  "titleBn": "ওভারটাইম, বেতন ও বিরতি",
  "scene": "কত ঘণ্টা কাজ, ওভারটাইম কখন, বেতন কত। স্পষ্ট জানতে না পারলে ক্ষতি আপনারই।",
  "hook": {
    "en": "Is overtime paid? How many hours?",
    "bn": "ওভারটাইমে কি আলাদা বেতন? কত ঘণ্টা?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "What time does my shift start and finish?",
      "bn": "আমার শিফট কটায় শুরু ও শেষ?",
      "pr": "হোয়াট টাইম ডাজ মাই শিফট স্টার্ট অ্যান্ড ফিনিশ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is there overtime today?",
      "bn": "আজ কি ওভারটাইম আছে?",
      "pr": "ইজ দেয়ার ওভারটাইম টুডে?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is overtime paid?",
      "bn": "ওভারটাইমে কি আলাদা বেতন আছে?",
      "pr": "ইজ ওভারটাইম পেইড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "When is payday?",
      "bn": "বেতনের দিন কবে?",
      "pr": "হোয়েন ইজ পেডে?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can you explain my payslip?",
      "bn": "আমার পে-স্লিপ বুঝিয়ে দেবেন?",
      "pr": "ক্যান ইউ এক্সপ্লেন মাই পেস্লিপ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "May I take a break?",
      "bn": "আমি কি বিরতি নিতে পারি?",
      "pr": "মে আই টেক আ ব্রেক?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Overtime starts at five.",
      "bn": "ওভারটাইম পাঁচটায় শুরু।",
      "pr": "ওভারটাইম স্টার্টস অ্যাট ফাইভ।"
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
      "en": "Check your payslip every month.",
      "bn": "প্রতি মাসে তোমার পে-স্লিপ দেখো।",
      "pr": "চেক ইওর পেস্লিপ এভরি মান্থ।"
    }
  ],
  "traps": [
    {
      "title": "Overtime, Overdue, Overseas",
      "intro": "শুরুটা এক।",
      "items": [
        {
          "en": "Overtime",
          "note": "বাড়তি সময়ের কাজ",
          "say": "Overtime"
        },
        {
          "en": "Overdue",
          "note": "পাওনা দেরি",
          "say": "Overdue"
        },
        {
          "en": "Overseas",
          "note": "বিদেশে",
          "say": "Overseas"
        }
      ],
      "tip": "\"overtime\" মানে বাড়তি সময়ের কাজ।"
    },
    {
      "title": "Payslip, Pay, Play",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Payslip",
          "note": "বেতনের স্লিপ",
          "say": "Payslip"
        },
        {
          "en": "Pay",
          "note": "বেতন",
          "say": "Pay"
        },
        {
          "en": "Play",
          "note": "খেলা",
          "say": "Play"
        }
      ],
      "tip": "\"payslip\" মানে বেতনের হিসাব-কাগজ।"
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
      "tip": "\"one hour\" মানে এক ঘণ্টা। H নীরব।"
    }
  ],
  "listening": [
    {
      "say": "Overtime starts at five.",
      "options": [
        {
          "t": "ওভারটাইম পাঁচটায় শুরু",
          "ok": true
        },
        {
          "t": "ওভারটাইম পাঁচটায় শেষ",
          "ok": false
        },
        {
          "t": "আজ ওভারটাইম নেই",
          "ok": false
        }
      ],
      "why": "starts at five মানে পাঁচটায় শুরু।"
    },
    {
      "say": "Lunch break is one hour.",
      "options": [
        {
          "t": "দুপুরের বিরতি এক ঘণ্টা",
          "ok": true
        },
        {
          "t": "দুপুরে বিরতি নেই",
          "ok": false
        },
        {
          "t": "বিরতি দশ মিনিট",
          "ok": false
        }
      ],
      "why": "one hour মানে এক ঘণ্টা।"
    },
    {
      "say": "You will get paid at the end of the month.",
      "options": [
        {
          "t": "মাসের শেষে বেতন পাবে",
          "ok": true
        },
        {
          "t": "বেতন কাল",
          "ok": false
        },
        {
          "t": "বেতন নেই",
          "ok": false
        }
      ],
      "why": "paid মানে বেতন পাওয়া।"
    },
    {
      "say": "Check your payslip every month.",
      "options": [
        {
          "t": "প্রতি মাসে তোমার পে-স্লিপ দেখো",
          "ok": true
        },
        {
          "t": "পে-স্লিপ ছিঁড়ে ফেলো",
          "ok": false
        },
        {
          "t": "পে-স্লিপ লুকাও",
          "ok": false
        }
      ],
      "why": "payslip মানে বেতনের স্লিপ।"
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
      "why": "Pay = বেতন।",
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
      "en": "Is ___ paid?",
      "answers": [
        "overtime"
      ],
      "show": "overtime",
      "why": "overtime = বাড়তি সময়ের কাজ।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "ওভারটাইমের কথা বলা হলো। কোন ক্রমে জেনে নেবেন?",
      "steps": [
        {
          "en": "Ask: How many hours?",
          "bn": "জিজ্ঞেস করুন: কত ঘণ্টা?"
        },
        {
          "en": "Ask: Is overtime paid?",
          "bn": "জিজ্ঞেস করুন: আলাদা বেতন আছে?"
        },
        {
          "en": "Ask about the end time",
          "bn": "শেষের সময় জিজ্ঞেস করুন"
        },
        {
          "en": "Decide and answer politely",
          "bn": "ভেবে ভদ্রভাবে উত্তর দিন"
        }
      ],
      "why": "আইনি পরামর্শ নয়। নিয়ম দেশভেদে আলাদা। চুক্তি দেখুন।"
    },
    {
      "ask": "পে-স্লিপে বেতন কম মনে হচ্ছে। কী করবেন?",
      "steps": [
        {
          "en": "Stay calm",
          "bn": "শান্ত থাকুন"
        },
        {
          "en": "Check your payslip carefully",
          "bn": "পে-স্লিপ ভালো করে দেখুন"
        },
        {
          "en": "Ask politely: Can you explain this?",
          "bn": "ভদ্রভাবে জিজ্ঞেস করুন: বুঝিয়ে দেবেন?"
        },
        {
          "en": "Ask your supervisor or office for help",
          "bn": "সুপারভাইজার বা অফিসের সাহায্য চান"
        }
      ],
      "why": "চুপ না থেকে ভদ্রভাবে জিজ্ঞেস করা ঠিক।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "ওভারটাইম বেতন আছে কি না জানেন না।",
      "options": [
        {
          "t": "I say yes and work. (হ্যাঁ বলে কাজ করি)",
          "ok": true
        },
        {
          "t": "I ask: Is overtime paid? (জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I check my contract. (চুক্তি দেখি)",
          "ok": false
        }
      ],
      "why": "আগে জেনে নিন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "পে-স্লিপের কিছু বুঝতে পারছেন না।",
      "options": [
        {
          "t": "I ignore it. (অগ্রাহ্য করি)",
          "ok": true
        },
        {
          "t": "I ask politely. (ভদ্রভাবে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I keep the payslip. (পে-স্লিপ রাখি)",
          "ok": false
        }
      ],
      "why": "পে-স্লিপ রেখে জিজ্ঞেস করুন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "অনেকক্ষণ কাজ, ক্লান্ত।",
      "options": [
        {
          "t": "I never rest. (কখনো বিশ্রাম নিই না)",
          "ok": true
        },
        {
          "t": "I ask for a break. (বিরতি চাই)",
          "ok": false
        },
        {
          "t": "I drink water. (পানি খাই)",
          "ok": false
        }
      ],
      "why": "Hesperian: নিয়মিত বিরতি দরকার।"
    }
  ],
  "speak": [
    1,
    2,
    3
  ],
  "dialogue": [
    {
      "boss": "We need overtime today. Can you stay?",
      "bn": "আজ ওভারটাইম লাগবে। থাকতে পারবে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. How many hours? Is overtime paid?",
          "reply": "Two hours. Yes, paid.",
          "replyBn": "দুই ঘণ্টা। হ্যাঁ, বেতনসহ।",
          "tip": "দারুণ! ঘণ্টা ও বেতনের প্রশ্ন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "ঘণ্টা ও বেতন জিজ্ঞেস করুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Why not?",
          "replyBn": "কেন না?",
          "tip": "ভদ্রভাবে কারণ বলুন।"
        }
      ]
    },
    {
      "boss": "Do you understand your payslip?",
      "bn": "তুমি কি তোমার পে-স্লিপ বুঝেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Not fully, sir. Can you explain it, please?",
          "reply": "Yes. Look here.",
          "replyBn": "হ্যাঁ। এখানে দেখো।",
          "tip": "দারুণ! সৎ ও ভদ্র।"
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
          "reply": "Ask me.",
          "replyBn": "আমাকে জিজ্ঞেস করো।",
          "tip": "\"Can you explain?\" বলুন।"
        }
      ]
    },
    {
      "boss": "You are late. Why?",
      "bn": "তুমি দেরি করেছ। কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. The bus was late. I will leave earlier tomorrow.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! ক্ষমা, কারণ ও প্রতিশ্রুতি।"
        },
        {
          "stars": 2,
          "en": "Traffic.",
          "reply": "Call next time.",
          "replyBn": "পরের বার ফোন করো।",
          "tip": "আগে ফোন করুন।"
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
      "boss": "Do you have any problem?",
      "bn": "তোমার কি কোনো সমস্যা আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. My pay is late. When do I get it?",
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
      "q": "ওভারটাইমে আলাদা বেতন আছে কি না আগে জিজ্ঞেস করা ভালো।",
      "a": true,
      "why": "আগে জেনে নিন।"
    },
    {
      "q": "পে-স্লিপ না বুঝলে চুপ থাকা উচিত।",
      "a": false,
      "why": "ভদ্রভাবে জিজ্ঞেস করুন।"
    },
    {
      "q": "দৈনিক স্টার: ভাষা না জানলে অভিবাসী শ্রমিকরা দরকষাকষি ও অভিযোগ জানাতে পারেন না।",
      "a": true,
      "why": "সম্পাদকীয়।"
    },
    {
      "q": "\"Overtime\" মানে বাড়তি সময়ের কাজ।",
      "a": true,
      "why": "overtime = বাড়তি সময়।"
    },
    {
      "q": "নিয়মিত বিরতি সেলাই কর্মীর স্বাস্থ্যের জন্য ভালো।",
      "a": true,
      "why": "Hesperian।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Is overtime paid?",
        "bn": "ওভারটাইমে কি আলাদা বেতন আছে?"
      },
      {
        "en": "When is payday?",
        "bn": "বেতনের দিন কবে?"
      },
      {
        "en": "Can you explain my payslip?",
        "bn": "আমার পে-স্লিপ বুঝিয়ে দেবেন?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আইনি পরামর্শ নয়। নিয়ম দেশভেদে আলাদা ও বদলায়। চুক্তি ও পে-স্লিপ সবার আগে।"
  }
};
