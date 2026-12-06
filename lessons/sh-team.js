window.LESSON = {
  "id": "sh-team",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    2,
    4,
    5
  ],
  "ranks": [
    "নতুন সেলসম্যান",
    "দক্ষ সেলসম্যান",
    "ভরসার সেলসম্যান"
  ],
  "who": "সেলসম্যান / ক্যাশিয়ার / শপ অ্যাসিস্ট্যান্ট",
  "title": "Shop Team, Manager, Shifts & Pay",
  "titleBn": "দোকানের দল, ম্যানেজার, শিফট ও বেতন",
  "scene": "O*NET: দলে কাজ, সময়ের চাপ, ম্যানেজারের নির্দেশ। ILO ও BHRRC: ভাষা জানলে ভালো কাজ ও বেতনের সুযোগ বাড়ে।",
  "hook": {
    "en": "What time is my shift?",
    "bn": "আমার শিফট কখন?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "What time is my shift?",
      "bn": "আমার শিফট কখন?",
      "pr": "হোয়াট টাইম ইজ মাই শিফট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please say it again, slowly.",
      "bn": "আবার বলুন, ধীরে।",
      "pr": "প্লিজ সে ইট অ্যাগেইন, স্লোলি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I finished the shelf.",
      "bn": "আমি তাক শেষ করেছি।",
      "pr": "আই ফিনিশ্ড দ্য শেলফ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need a day off.",
      "bn": "আমার একদিন ছুটি লাগবে।",
      "pr": "আই নিড আ ডে অফ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How many hours this week?",
      "bn": "এই সপ্তাহে কত ঘণ্টা?",
      "pr": "হাউ মেনি আওয়ার্স দিস উইক?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "When is payday?",
      "bn": "বেতন কবে?",
      "pr": "হোয়েন ইজ পেডে?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Come at nine. Finish at six.",
      "bn": "নয়টায় এসো। ছয়টায় শেষ।",
      "pr": "কাম অ্যাট নাইন। ফিনিশ অ্যাট সিক্স।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Work at the counter today.",
      "bn": "আজ কাউন্টারে কাজ করো।",
      "pr": "ওয়ার্ক অ্যাট দ্য কাউন্টার টুডে।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell me when you are done.",
      "bn": "শেষ হলে আমাকে বলো।",
      "pr": "টেল মি হোয়েন ইউ আর ডান।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Overtime is extra pay.",
      "bn": "ওভারটাইমে বাড়তি বেতন।",
      "pr": "ওভারটাইম ইজ এক্সট্রা পে।"
    }
  ],
  "traps": [
    {
      "title": "Shift, Shop, Ship",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Shift",
          "note": "কাজের পালা",
          "say": "Shift"
        },
        {
          "en": "Shop",
          "note": "দোকান",
          "say": "Shop"
        },
        {
          "en": "Ship",
          "note": "জাহাজ",
          "say": "Ship"
        }
      ],
      "tip": "\"a shift\" মানে কাজের পালা।"
    },
    {
      "title": "Hours, Ours, Hairs",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Hours",
          "note": "ঘণ্টা",
          "say": "Hours"
        },
        {
          "en": "Ours",
          "note": "আমাদের",
          "say": "Ours"
        },
        {
          "en": "Hairs",
          "note": "চুল",
          "say": "Hairs"
        }
      ],
      "tip": "\"hours\" মানে ঘণ্টা।"
    },
    {
      "title": "Pay, Pie, Play",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Pay",
          "note": "বেতন",
          "say": "Pay"
        },
        {
          "en": "Pie",
          "note": "পিঠা",
          "say": "Pie"
        },
        {
          "en": "Play",
          "note": "খেলা",
          "say": "Play"
        }
      ],
      "tip": "\"pay\" মানে বেতন।"
    }
  ],
  "listening": [
    {
      "say": "Come at nine. Finish at six.",
      "options": [
        {
          "t": "নয়টায় এসো। ছয়টায় শেষ",
          "ok": true
        },
        {
          "t": "ছয়টায় এসো। নয়টায় শেষ",
          "ok": false
        },
        {
          "t": "কাল এসো",
          "ok": false
        }
      ],
      "why": "nine আর six আলাদা।"
    },
    {
      "say": "Work at the counter today.",
      "options": [
        {
          "t": "আজ কাউন্টারে কাজ করো",
          "ok": true
        },
        {
          "t": "আজ ছুটি",
          "ok": false
        },
        {
          "t": "আজ বাড়ি যাও",
          "ok": false
        }
      ],
      "why": "counter মানে কাউন্টার।"
    },
    {
      "say": "Tell me when you are done.",
      "options": [
        {
          "t": "শেষ হলে আমাকে বলো",
          "ok": true
        },
        {
          "t": "না বলে চলে যাও",
          "ok": false
        },
        {
          "t": "কাজ শুরু করো",
          "ok": false
        }
      ],
      "why": "done মানে শেষ।"
    },
    {
      "say": "Overtime is extra pay.",
      "options": [
        {
          "t": "ওভারটাইমে বাড়তি বেতন",
          "ok": true
        },
        {
          "t": "ওভারটাইম বিনা বেতনে",
          "ok": false
        },
        {
          "t": "ছুটি আছে",
          "ok": false
        }
      ],
      "why": "extra মানে বাড়তি।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"বেতন\" (ইংরেজিতে লিখুন)",
      "answers": [
        "pay"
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
      "en": "What time is my ___?",
      "answers": [
        "shift"
      ],
      "show": "shift",
      "why": "shift = কাজের পালা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "ম্যানেজারের নির্দেশ না বুঝলে কোন ক্রমে?",
      "steps": [
        {
          "en": "Stay calm",
          "bn": "শান্ত থাকুন"
        },
        {
          "en": "Say: Please say it again, slowly",
          "bn": "বলুন: আবার বলুন, ধীরে"
        },
        {
          "en": "Repeat what you understood",
          "bn": "যা বুঝেছেন আবার বলুন"
        },
        {
          "en": "Start the work",
          "bn": "কাজ শুরু করুন"
        }
      ],
      "why": "ILO: ভাষা দক্ষতা কর্মীর ক্ষমতা বাড়ায়।"
    },
    {
      "ask": "ছুটি দরকার। কোন ক্রমে বলবেন?",
      "steps": [
        {
          "en": "Ask politely",
          "bn": "ভদ্রভাবে জিজ্ঞেস করুন"
        },
        {
          "en": "Say the day",
          "bn": "দিন বলুন"
        },
        {
          "en": "Say the reason",
          "bn": "কারণ বলুন"
        },
        {
          "en": "Say thank you",
          "bn": "ধন্যবাদ বলুন"
        }
      ],
      "why": "আগে জানালে ভালো।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "নির্দেশ বোঝেননি, লজ্জায় চুপ।",
      "options": [
        {
          "t": "I stay quiet. (চুপ থাকি)",
          "ok": true
        },
        {
          "t": "I ask again. (আবার জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I ask slowly. (ধীরে বলতে বলি)",
          "ok": false
        }
      ],
      "why": "না বুঝে কাজ করলে ভুল।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "শিফটে দেরি হবে, কাউকে বলেননি।",
      "options": [
        {
          "t": "I come late. (দেরিতে আসি)",
          "ok": true
        },
        {
          "t": "I tell the manager early. (আগে জানাই)",
          "ok": false
        },
        {
          "t": "I send a message. (বার্তা পাঠাই)",
          "ok": false
        }
      ],
      "why": "আগে জানালে সমস্যা কম।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "বেতনের হিসাব নিয়ে সন্দেহ।",
      "options": [
        {
          "t": "I stay quiet. (চুপ থাকি)",
          "ok": true
        },
        {
          "t": "I ask politely. (ভদ্রভাবে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I keep a note. (নোট রাখি)",
          "ok": false
        }
      ],
      "why": "নিজের ঘণ্টা লিখে রাখুন।"
    }
  ],
  "speak": [
    0,
    1,
    5
  ],
  "dialogue": [
    {
      "boss": "What time is your shift?",
      "bn": "তোমার শিফট কখন?",
      "choices": [
        {
          "stars": 3,
          "en": "From nine to six, sir. I will be on time.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Morning.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Don't know.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Can you work overtime today?",
      "bn": "আজ ওভারটাইম করতে পারবে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Is it extra pay?",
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
          "en": "No pay no work.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Can you work at the counter?",
      "bn": "কাউন্টারে কাজ করতে পারবে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Please show me the machine first.",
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
          "en": "No.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Any problem?",
      "bn": "কোনো সমস্যা?",
      "choices": [
        {
          "stars": 3,
          "en": "The back door was open, sir. I locked it.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "No problem.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Everything bad.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "নির্দেশ না বুঝলে চুপ থাকা ভালো।",
      "a": false,
      "why": "আবার জিজ্ঞেস করুন।"
    },
    {
      "q": "\"Overtime\" মানে অতিরিক্ত সময়ের কাজ।",
      "a": true,
      "why": "overtime।"
    },
    {
      "q": "দেরি হলে আগে ম্যানেজারকে জানানো ভালো।",
      "a": true,
      "why": "সমস্যা কমে।"
    },
    {
      "q": "ILO: ভাষা দক্ষতা অভিবাসী কর্মীর সুযোগ বাড়ায়।",
      "a": true,
      "why": "সূত্র: ILO।"
    },
    {
      "q": "নিজের কাজের ঘণ্টা লিখে রাখা ভালো।",
      "a": true,
      "why": "বেতনের হিসাবে সাহায্য।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "What time is my shift?",
        "bn": "আমার শিফট কখন?"
      },
      {
        "en": "I finished the shelf.",
        "bn": "আমি তাক শেষ করেছি।"
      },
      {
        "en": "When is payday?",
        "bn": "বেতন কবে?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  }
};
