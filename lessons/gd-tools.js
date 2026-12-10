window.LESSON = {
  "id": "gd-tools",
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
    "নতুন গার্ডেনার",
    "দক্ষ গার্ডেনার",
    "ভরসার গার্ডেনার"
  ],
  "who": "গার্ডেনার",
  "title": "Hand Tools: Check Before You Use",
  "titleBn": "হাতের যন্ত্র: ব্যবহারের আগে দেখুন",
  "scene": "O*NET: বেলচা, রেক, ছাঁটার করাত, হেজ ট্রিমার, কুড়াল সহ হাতের যন্ত্র ব্যবহার গার্ডেনারের কাজ। OSHA: ব্যবহারের আগে যন্ত্র পরীক্ষা করুন, ব্লেডে নিরাপত্তা-আবরণ ঠিক রাখুন।",
  "hook": {
    "en": "I check the tool before I use it.",
    "bn": "আমি যন্ত্র ব্যবহারের আগে দেখে নিই।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Where are the tools?",
      "bn": "যন্ত্রগুলো কোথায়?",
      "pr": "হোয়ার আর দ্য টুলস?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can I use this shovel?",
      "bn": "আমি কি এই বেলচা ব্যবহার করতে পারি?",
      "pr": "ক্যান আই ইউজ দিস শোভেল?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "This handle is broken.",
      "bn": "এই হাতল ভাঙা।",
      "pr": "দিস হ্যান্ডল ইজ ব্রোকেন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "This blade is not sharp.",
      "bn": "এই ব্লেড ধারালো নয়।",
      "pr": "দিস ব্লেড ইজ নট শার্প।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need a new pair of gloves.",
      "bn": "আমার এক জোড়া নতুন দস্তানা দরকার।",
      "pr": "আই নিড আ নিউ পেয়ার অব গ্লাভস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please show me how to use it.",
      "bn": "দয়া করে ব্যবহার দেখিয়ে দিন।",
      "pr": "প্লিজ শো মি হাউ টু ইউজ ইট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Check the tool before you use it.",
      "bn": "ব্যবহারের আগে যন্ত্র দেখুন।",
      "pr": "চেক দ্য টুল বিফোর ইউ ইউজ ইট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not use a broken tool.",
      "bn": "ভাঙা যন্ত্র ব্যবহার করবেন না।",
      "pr": "ডু নট ইউজ আ ব্রোকেন টুল।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the tools away after work.",
      "bn": "কাজের পর যন্ত্র গুছিয়ে রাখুন।",
      "pr": "পুট দ্য টুলস অওয়ে আফটার ওয়ার্ক।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wear gloves and strong boots.",
      "bn": "দস্তানা ও শক্ত বুট পরুন।",
      "pr": "ওয়্যার গ্লাভস অ্যান্ড স্ট্রং বুটস।"
    }
  ],
  "traps": [
    {
      "title": "Shovel, Shuffle, Shower",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Shovel",
          "note": "বেলচা",
          "say": "Shovel"
        },
        {
          "en": "Shuffle",
          "note": "পা ঘষে চলা",
          "say": "Shuffle"
        },
        {
          "en": "Shower",
          "note": "ঝরনা",
          "say": "Shower"
        }
      ],
      "tip": "\"a shovel\" মানে বেলচা।"
    },
    {
      "title": "Rake, Rack, Rock",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Rake",
          "note": "রেক",
          "say": "Rake"
        },
        {
          "en": "Rack",
          "note": "তাক",
          "say": "Rack"
        },
        {
          "en": "Rock",
          "note": "পাথর",
          "say": "Rock"
        }
      ],
      "tip": "\"a rake\" মানে রেক।"
    },
    {
      "title": "Sharp, Shark, Share",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Sharp",
          "note": "ধারালো",
          "say": "Sharp"
        },
        {
          "en": "Shark",
          "note": "হাঙর",
          "say": "Shark"
        },
        {
          "en": "Share",
          "note": "ভাগ করা",
          "say": "Share"
        }
      ],
      "tip": "\"sharp\" মানে ধারালো।"
    }
  ],
  "listening": [
    {
      "say": "This handle is broken.",
      "options": [
        {
          "t": "এই হাতল ভাঙা",
          "ok": true
        },
        {
          "t": "এই হাতল নতুন",
          "ok": false
        },
        {
          "t": "এই হাতল পরিষ্কার",
          "ok": false
        }
      ],
      "why": "broken মানে ভাঙা।"
    },
    {
      "say": "This blade is not sharp.",
      "options": [
        {
          "t": "এই ব্লেড ধারালো নয়",
          "ok": true
        },
        {
          "t": "এই ব্লেড ধারালো",
          "ok": false
        },
        {
          "t": "এই ব্লেড হারিয়ে গেছে",
          "ok": false
        }
      ],
      "why": "sharp মানে ধারালো।"
    },
    {
      "say": "Check the tool before you use it.",
      "options": [
        {
          "t": "ব্যবহারের আগে যন্ত্র দেখুন",
          "ok": true
        },
        {
          "t": "না দেখেই ব্যবহার করুন",
          "ok": false
        },
        {
          "t": "যন্ত্র ফেলে দিন",
          "ok": false
        }
      ],
      "why": "before মানে আগে।"
    },
    {
      "say": "Wear gloves.",
      "options": [
        {
          "t": "দস্তানা পরুন",
          "ok": true
        },
        {
          "t": "দস্তানা খুলুন",
          "ok": false
        },
        {
          "t": "দস্তানা ফেলুন",
          "ok": false
        }
      ],
      "why": "gloves মানে দস্তানা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"বেলচা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "shovel"
      ],
      "show": "Shovel",
      "why": "Shovel = বেলচা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "This handle is broken.",
      "answers": [
        "this handle is broken"
      ],
      "show": "This handle is broken.",
      "why": "broken = ভাঙা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "This blade is not ___.",
      "answers": [
        "sharp"
      ],
      "show": "sharp",
      "why": "sharp = ধারালো।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "যন্ত্র নেওয়ার আগে কোন ক্রমে?",
      "steps": [
        {
          "en": "Look at the handle",
          "bn": "হাতল দেখুন"
        },
        {
          "en": "Look at the blade",
          "bn": "ব্লেড দেখুন"
        },
        {
          "en": "Put on gloves",
          "bn": "দস্তানা পরুন"
        },
        {
          "en": "Start the work",
          "bn": "কাজ শুরু করুন"
        }
      ],
      "why": "OSHA: ব্যবহারের আগে পরীক্ষা।"
    },
    {
      "ask": "যন্ত্র ভাঙা পেলে কী করবেন?",
      "steps": [
        {
          "en": "Stop",
          "bn": "থামুন"
        },
        {
          "en": "Do not use it",
          "bn": "ব্যবহার করবেন না"
        },
        {
          "en": "Tell the supervisor",
          "bn": "সুপারভাইজারকে জানান"
        },
        {
          "en": "Ask for another",
          "bn": "অন্য যন্ত্র চান"
        }
      ],
      "why": "ভাঙা যন্ত্রে আঘাত লাগে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "হাতল ফাটা বেলচা দিয়ে কাজ করছেন।",
      "options": [
        {
          "t": "I use it. (ব্যবহার করি)",
          "ok": true
        },
        {
          "t": "I stop and tell. (থেমে জানাই)",
          "ok": false
        },
        {
          "t": "I ask for another. (অন্য চাই)",
          "ok": false
        }
      ],
      "why": "ভাঙা যন্ত্র আঘাতের কারণ।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "দস্তানা নেই, কাঁটাঝোপ কাটছেন।",
      "options": [
        {
          "t": "I cut. (কাটি)",
          "ok": true
        },
        {
          "t": "I ask for gloves. (দস্তানা চাই)",
          "ok": false
        },
        {
          "t": "I wait. (অপেক্ষা করি)",
          "ok": false
        }
      ],
      "why": "O*NET: ৭৩% প্রতিদিন সুরক্ষা সরঞ্জাম পরেন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ব্লেড ভোঁতা, জোর দিয়ে কাটছেন।",
      "options": [
        {
          "t": "I push hard. (জোরে চাপি)",
          "ok": true
        },
        {
          "t": "I tell the supervisor. (সুপারভাইজারকে জানাই)",
          "ok": false
        },
        {
          "t": "I ask for a sharp one. (ধারালো চাই)",
          "ok": false
        }
      ],
      "why": "ভোঁতা যন্ত্রে হাত ফসকায়।"
    }
  ],
  "speak": [
    1,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "Use this shovel.",
      "bn": "এই বেলচা ব্যবহার করো।",
      "choices": [
        {
          "stars": 3,
          "en": "The handle is broken, madam. May I have another one?",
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
          "en": "Yes.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Why do you check the tool?",
      "bn": "যন্ত্র দেখছ কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "I check it before I use it, sir. It keeps me safe.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Rule.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Just.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Do you have gloves?",
      "bn": "তোমার দস্তানা আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "No, madam. I need a pair, please.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "No.",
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
      "boss": "Be careful with the blade.",
      "bn": "ব্লেডে সাবধান।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will keep my hands clear.",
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
      "q": "ভাঙা যন্ত্র দিয়ে কাজ চালানো ঠিক।",
      "a": false,
      "why": "থামুন ও জানান।"
    },
    {
      "q": "\"Sharp\" মানে ধারালো।",
      "a": true,
      "why": "sharp।"
    },
    {
      "q": "OSHA: ব্যবহারের আগে যন্ত্র পরীক্ষা করুন।",
      "a": true,
      "why": "সূত্র: OSHA।"
    },
    {
      "q": "দস্তানা পরা ভালো।",
      "a": true,
      "why": "O*NET: ৭৩% প্রতিদিন পরেন।"
    },
    {
      "q": "ভোঁতা ব্লেডে জোর খাটানো ঠিক।",
      "a": false,
      "why": "ধারালো চান।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "This handle is broken.",
        "bn": "এই হাতল ভাঙা।"
      },
      {
        "en": "I need a new pair of gloves.",
        "bn": "আমার এক জোড়া নতুন দস্তানা দরকার।"
      },
      {
        "en": "Please show me how to use it.",
        "bn": "দয়া করে ব্যবহার দেখিয়ে দিন।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Mowers, Trimmers & Power Equipment",
    "id": "gd-mow"
  }
};
