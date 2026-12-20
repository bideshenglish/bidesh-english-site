window.LESSON = {
  "id": "ck-team",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    2,
    3,
    5
  ],
  "ranks": [
    "নতুন কুক",
    "দক্ষ কুক",
    "ভরসার কুক"
  ],
  "who": "কুক / বাবুর্চি",
  "title": "Chef, Kitchen Team, Hours & Pay",
  "titleBn": "শেফ, রান্নাঘর টিম, সময় ও বেতন",
  "scene": "O*NET: ৮১% কুক প্রায় সারাক্ষণ দাঁড়িয়ে কাজ করেন। শিফট, ওভারটাইম, খাবারের বিরতি ও বেতন আগে জানুন। চুক্তি না পড়ে সই করবেন না। নিয়ম দেশভেদে আলাদা, আইনি পরামর্শ নয়।",
  "hook": {
    "en": "What time does my shift start?",
    "bn": "আমার শিফট কখন শুরু?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "What time does my shift start?",
      "bn": "আমার শিফট কখন শুরু?",
      "pr": "হোয়াট টাইম ডাজ মাই শিফট স্টার্ট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "When is my day off?",
      "bn": "আমার ছুটির দিন কবে?",
      "pr": "হোয়েন ইজ মাই ডে অফ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is this overtime? How is it paid?",
      "bn": "এটা কি ওভারটাইম? কীভাবে বেতন?",
      "pr": "ইজ দিস ওভারটাইম? হাউ ইজ ইট পেইড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "When do we have our meal break?",
      "bn": "খাবারের বিরতি কখন?",
      "pr": "হোয়েন ডু উই হ্যাভ আওয়ার মিল ব্রেক?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I do not understand this paper.",
      "bn": "আমি এই কাগজ বুঝছি না।",
      "pr": "আই ডু নট আন্ডারস্ট্যান্ড দিস পেপার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can I have a copy of my contract?",
      "bn": "আমার চুক্তির একটা কপি পাব?",
      "pr": "ক্যান আই হ্যাভ আ কপি অব মাই কনট্র্যাক্ট?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "The kitchen opens at ten.",
      "bn": "রান্নাঘর দশটায় খোলে।",
      "pr": "দ্য কিচেন ওপেনস অ্যাট টেন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "We work together as a team.",
      "bn": "আমরা একসাথে টিম হিসেবে কাজ করি।",
      "pr": "উই ওয়ার্ক টুগেদার অ্যাজ আ টিম।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Please read your contract and pay slip.",
      "bn": "চুক্তি ও বেতনের স্লিপ পড়ুন।",
      "pr": "প্লিজ রিড ইওর কনট্র্যাক্ট অ্যান্ড পে স্লিপ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "The chef is the boss in the kitchen.",
      "bn": "রান্নাঘরে শেফই প্রধান।",
      "pr": "দ্য শেফ ইজ দ্য বস ইন দ্য কিচেন।"
    }
  ],
  "traps": [
    {
      "title": "Shift, Shaft, Sheet",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Shift",
          "note": "কাজের পালা",
          "say": "Shift"
        },
        {
          "en": "Shaft",
          "note": "দণ্ড",
          "say": "Shaft"
        },
        {
          "en": "Sheet",
          "note": "চাদর",
          "say": "Sheet"
        }
      ],
      "tip": "\"a shift\" মানে কাজের পালা।"
    },
    {
      "title": "Contract, Contact, Control",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Contract",
          "note": "চুক্তি",
          "say": "Contract"
        },
        {
          "en": "Contact",
          "note": "যোগাযোগ",
          "say": "Contact"
        },
        {
          "en": "Control",
          "note": "নিয়ন্ত্রণ",
          "say": "Control"
        }
      ],
      "tip": "\"a contract\" মানে চুক্তি।"
    },
    {
      "title": "Break, Brake, Bread",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Break",
          "note": "বিরতি",
          "say": "Break"
        },
        {
          "en": "Brake",
          "note": "ব্রেক",
          "say": "Brake"
        },
        {
          "en": "Bread",
          "note": "রুটি",
          "say": "Bread"
        }
      ],
      "tip": "\"a break\" মানে বিরতি।"
    }
  ],
  "listening": [
    {
      "say": "What time does my shift start?",
      "options": [
        {
          "t": "আমার শিফট কখন শুরু",
          "ok": true
        },
        {
          "t": "আমি কোথায় যাব",
          "ok": false
        },
        {
          "t": "আমি কী খাব",
          "ok": false
        }
      ],
      "why": "shift মানে কাজের পালা।"
    },
    {
      "say": "When do we have our meal break?",
      "options": [
        {
          "t": "খাবারের বিরতি কখন",
          "ok": true
        },
        {
          "t": "খাবার কোথায়",
          "ok": false
        },
        {
          "t": "খাবার কে রাঁধবে",
          "ok": false
        }
      ],
      "why": "break মানে বিরতি।"
    },
    {
      "say": "Is this overtime? How is it paid?",
      "options": [
        {
          "t": "এটা কি ওভারটাইম? কীভাবে বেতন",
          "ok": true
        },
        {
          "t": "এটা কি ছুটি? কে আসবে",
          "ok": false
        },
        {
          "t": "এটা কি শেষ? কখন যাব",
          "ok": false
        }
      ],
      "why": "paid মানে বেতন পাওয়া।"
    },
    {
      "say": "Please read your contract and pay slip.",
      "options": [
        {
          "t": "চুক্তি ও বেতনের স্লিপ পড়ুন",
          "ok": true
        },
        {
          "t": "চুক্তি ছিঁড়ুন",
          "ok": false
        },
        {
          "t": "না পড়ে সই করুন",
          "ok": false
        }
      ],
      "why": "contract মানে চুক্তি।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"চুক্তি\" (ইংরেজিতে লিখুন)",
      "answers": [
        "contract"
      ],
      "show": "Contract",
      "why": "Contract = চুক্তি।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "What time does my shift start?",
      "answers": [
        "what time does my shift start"
      ],
      "show": "What time does my shift start?",
      "why": "shift = কাজের পালা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "When is my day ___?",
      "answers": [
        "off"
      ],
      "show": "off",
      "why": "off = ছুটি।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "চুক্তি বোঝার ক্রম কোনটা?",
      "steps": [
        {
          "en": "Read the contract",
          "bn": "চুক্তি পড়ুন"
        },
        {
          "en": "Check hours and pay",
          "bn": "সময় ও বেতন দেখুন"
        },
        {
          "en": "Ask what you do not understand",
          "bn": "যা বুঝেননি জিজ্ঞেস করুন"
        },
        {
          "en": "Keep a copy",
          "bn": "একটা কপি রাখুন"
        }
      ],
      "why": "সই করার আগে বুঝুন।"
    },
    {
      "ask": "বাড়তি শিফটের অনুরোধ এলে কী করবেন?",
      "steps": [
        {
          "en": "Stay polite",
          "bn": "ভদ্র থাকুন"
        },
        {
          "en": "Ask about the pay",
          "bn": "বেতন জিজ্ঞেস করুন"
        },
        {
          "en": "Ask about the rest time",
          "bn": "বিশ্রামের সময় জিজ্ঞেস করুন"
        },
        {
          "en": "Then decide",
          "bn": "তারপর সিদ্ধান্ত নিন"
        }
      ],
      "why": "আগে জানুন, পরে হ্যাঁ।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "ম্যানেজার বললেন বাড়তি কাজ করো, বেতনের কথা বলেননি।",
      "options": [
        {
          "t": "I say yes. (হ্যাঁ বলি)",
          "ok": true
        },
        {
          "t": "I ask about the pay. (বেতন জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I ask for it in writing. (লিখিত চাই)",
          "ok": false
        }
      ],
      "why": "আগে বেতন জানুন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "চুক্তি না পড়েই সই করতে বলা হচ্ছে।",
      "options": [
        {
          "t": "I sign. (সই করি)",
          "ok": true
        },
        {
          "t": "I read first. (আগে পড়ি)",
          "ok": false
        },
        {
          "t": "I ask questions. (প্রশ্ন করি)",
          "ok": false
        }
      ],
      "why": "সই করলে বাধ্য হবেন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "টানা দাঁড়িয়ে কাজ, পা ব্যথা, তবু বিরতি নিচ্ছেন না।",
      "options": [
        {
          "t": "I skip it. (বাদ দিই)",
          "ok": true
        },
        {
          "t": "I take my break. (বিরতি নিই)",
          "ok": false
        },
        {
          "t": "I ask the rule. (নিয়ম জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "OSHA: পা ও কোমরের জন্য বিরতি ভালো।"
    }
  ],
  "speak": [
    0,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "Be here at nine tomorrow.",
      "bn": "কাল নয়টায় এসো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, chef. What time do we finish?",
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
          "en": "Maybe.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Work extra today.",
      "bn": "আজ বাড়তি কাজ করো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, chef. How will the extra hours be paid?",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Yes.",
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
      "boss": "Did you read your contract?",
      "bn": "চুক্তি পড়েছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes. I checked the hours and pay. I have one question.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Yes.",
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
      "boss": "Good work today.",
      "bn": "আজ ভালো কাজ করেছ।",
      "choices": [
        {
          "stars": 3,
          "en": "Thank you, chef. We worked as a team.",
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
    }
  ],
  "quiz": [
    {
      "q": "চুক্তি না পড়ে সই করা ঠিক।",
      "a": false,
      "why": "আগে পড়ুন।"
    },
    {
      "q": "\"Shift\" মানে কাজের পালা।",
      "a": true,
      "why": "shift।"
    },
    {
      "q": "O*NET: ৮১% কুক প্রায় সারাক্ষণ দাঁড়িয়ে কাজ করেন।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "বাড়তি কাজের বেতন আগে জিজ্ঞেস করা ভালো।",
      "a": true,
      "why": "আগে জানুন।"
    },
    {
      "q": "না বুঝলে কাগজে সই করা ঠিক।",
      "a": false,
      "why": "জিজ্ঞেস করুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "What time does my shift start?",
        "bn": "আমার শিফট কখন শুরু?"
      },
      {
        "en": "Is this overtime? How is it paid?",
        "bn": "এটা কি ওভারটাইম? কীভাবে বেতন?"
      },
      {
        "en": "Can I have a copy of my contract?",
        "bn": "আমার চুক্তির একটা কপি পাব?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও সুপারভাইজারের নির্দেশ সবার আগে।"
  }
};
