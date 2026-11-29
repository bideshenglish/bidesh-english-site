window.LESSON = {
  "id": "frm-tools",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    2,
    4,
    6,
    9
  ],
  "ranks": [
    "নতুন কৃষিকর্মী",
    "দক্ষ কৃষিকর্মী",
    "ভরসার কৃষিকর্মী"
  ],
  "who": "কৃষিকর্মী",
  "title": "Farm Tools & Equipment",
  "titleBn": "খামারের যন্ত্রপাতি",
  "scene": "কোদাল, কাস্তে, বালতি, হোস। নাম জানলে সুপারভাইজারের কথা বুঝবেন আর দরকারি যন্ত্র চাইতে পারবেন।",
  "hook": {
    "en": "Bring the spade and the bucket.",
    "bn": "কোদাল আর বালতি নিয়ে এসো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the spade?",
      "bn": "কোদাল কোথায়?",
      "pr": "হোয়্যার ইজ দ্য স্পেড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need a wheelbarrow, please.",
      "bn": "আমার একটা হুইলবারো লাগবে, প্লিজ।",
      "pr": "আই নিড আ হুইলবারো, প্লিজ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The handle is broken.",
      "bn": "হাতলটা ভাঙা।",
      "pr": "দ্য হ্যান্ডল ইজ ব্রোকেন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where do I keep the tools?",
      "bn": "যন্ত্রগুলো কোথায় রাখব?",
      "pr": "হোয়্যার ডু আই কিপ দ্য টুলস?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can you show me how to use this?",
      "bn": "এটা কীভাবে ব্যবহার করতে হয় দেখিয়ে দেবেন?",
      "pr": "ক্যান ইউ শো মি হাউ টু ইউজ দিস?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need gloves and boots.",
      "bn": "আমার গ্লাভস আর বুট লাগবে।",
      "pr": "আই নিড গ্লাভস অ্যান্ড বুটস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Bring the spade and the bucket.",
      "bn": "কোদাল আর বালতি নিয়ে এসো।",
      "pr": "ব্রিং দ্য স্পেড অ্যান্ড দ্য বাকেট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Use the rake to clean the soil.",
      "bn": "মাটি পরিষ্কার করতে রেক ব্যবহার করো।",
      "pr": "ইউজ দ্য রেক টু ক্লিন দ্য সয়েল।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wash the tools after use.",
      "bn": "ব্যবহারের পর যন্ত্র ধুয়ে ফেলো।",
      "pr": "ওয়াশ দ্য টুলস আফটার ইউজ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the tools back in the shed.",
      "bn": "যন্ত্র চালাঘরে রেখে দাও।",
      "pr": "পুট দ্য টুলস ব্যাক ইন দ্য শেড।"
    }
  ],
  "traps": [
    {
      "title": "Spade, Spate, Space",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Spade",
          "note": "কোদাল, ছোট কোদাল",
          "say": "Spade"
        },
        {
          "en": "Spate",
          "note": "বন্যা, ঢল",
          "say": "Spate"
        },
        {
          "en": "Space",
          "note": "জায়গা",
          "say": "Space"
        }
      ],
      "tip": "\"Bring the spade\" মানে কোদাল আনো।"
    },
    {
      "title": "Rake, Rack, Rock",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Rake",
          "note": "রেক, মই-আঁচড়া",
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
      "tip": "\"Use the rake\" মানে রেক ব্যবহার করো।"
    },
    {
      "title": "Shed, Shade, Shred",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Shed",
          "note": "চালাঘর, গুদাম",
          "say": "Shed"
        },
        {
          "en": "Shade",
          "note": "ছায়া",
          "say": "Shade"
        },
        {
          "en": "Shred",
          "note": "ছিঁড়ে ফেলা",
          "say": "Shred"
        }
      ],
      "tip": "\"Tools in the shed\" মানে চালাঘরে যন্ত্র। \"Shade\" মানে ছায়া।"
    }
  ],
  "listening": [
    {
      "say": "Bring the spade and the bucket.",
      "options": [
        {
          "t": "কোদাল আর বালতি নিয়ে এসো",
          "ok": true
        },
        {
          "t": "কোদাল আর বালতি ফেলে দাও",
          "ok": false
        },
        {
          "t": "কোদাল বিক্রি করো",
          "ok": false
        }
      ],
      "why": "bring মানে আনা।"
    },
    {
      "say": "Use the rake to clean the soil.",
      "options": [
        {
          "t": "মাটি পরিষ্কার করতে রেক ব্যবহার করো",
          "ok": true
        },
        {
          "t": "মাটি খুঁড়ে ফেলো",
          "ok": false
        },
        {
          "t": "রেক ভেঙে ফেলো",
          "ok": false
        }
      ],
      "why": "soil মানে মাটি।"
    },
    {
      "say": "Wash the tools after use.",
      "options": [
        {
          "t": "ব্যবহারের পর যন্ত্র ধুয়ে ফেলো",
          "ok": true
        },
        {
          "t": "যন্ত্র মাটিতে ফেলো",
          "ok": false
        },
        {
          "t": "যন্ত্র বাড়ি নিয়ে যাও",
          "ok": false
        }
      ],
      "why": "wash মানে ধোয়া। after use মানে ব্যবহারের পর।"
    },
    {
      "say": "Put the tools back in the shed.",
      "options": [
        {
          "t": "যন্ত্র চালাঘরে রেখে দাও",
          "ok": true
        },
        {
          "t": "যন্ত্র মাঠে ফেলে রাখো",
          "ok": false
        },
        {
          "t": "যন্ত্র বিক্রি করো",
          "ok": false
        }
      ],
      "why": "shed মানে চালাঘর।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"কোদাল\" (ইংরেজিতে লিখুন)",
      "answers": [
        "spade",
        "shovel",
        "hoe"
      ],
      "show": "Spade",
      "why": "Spade = কোদাল।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Put the tools back in the shed.",
      "answers": [
        "put the tools back in the shed"
      ],
      "show": "Put the tools back in the shed.",
      "why": "shed = চালাঘর।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "The ___ is broken.",
      "answers": [
        "handle"
      ],
      "show": "handle",
      "why": "handle = হাতল। The handle is broken.",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "কাজ শুরুর আগে যন্ত্র নেবেন। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Take the tools from the shed",
          "bn": "চালাঘর থেকে যন্ত্র নিন"
        },
        {
          "en": "Check if the handle is strong",
          "bn": "হাতল শক্ত কি না দেখুন"
        },
        {
          "en": "Put on gloves and boots",
          "bn": "গ্লাভস ও বুট পরুন"
        },
        {
          "en": "Start work",
          "bn": "কাজ শুরু করুন"
        }
      ],
      "why": "OSHA: যন্ত্র নিয়মিত পরীক্ষা করা উচিত। ভাঙা হাতলে আঘাত লাগতে পারে।"
    },
    {
      "ask": "কাজ শেষ। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Clean the soil off the tools",
          "bn": "যন্ত্রের মাটি পরিষ্কার করুন"
        },
        {
          "en": "Wash the tools",
          "bn": "যন্ত্র ধুন"
        },
        {
          "en": "Put them back in the shed",
          "bn": "চালাঘরে রাখুন"
        },
        {
          "en": "Tell the supervisor: I have finished",
          "bn": "সুপারভাইজারকে জানান: শেষ করেছি"
        }
      ],
      "why": "পরিষ্কার যন্ত্র বেশিদিন টেকে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "কোদালের হাতল ভাঙা।",
      "options": [
        {
          "t": "I use it anyway. (তবুও ব্যবহার করি)",
          "ok": true
        },
        {
          "t": "I tell the supervisor. (সুপারভাইজারকে বলি)",
          "ok": false
        },
        {
          "t": "I ask for a new one. (নতুন চাই)",
          "ok": false
        }
      ],
      "why": "ভাঙা হাতলে হাতে আঘাত লাগতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "কাজ শেষ, যন্ত্র মাঠেই পড়ে আছে।",
      "options": [
        {
          "t": "I leave them in the field. (মাঠে ফেলে যাই)",
          "ok": true
        },
        {
          "t": "I put them in the shed. (চালাঘরে রাখি)",
          "ok": false
        },
        {
          "t": "I wash them first. (আগে ধুই)",
          "ok": false
        }
      ],
      "why": "মাঠে ফেলে রাখলে নষ্ট হয় বা কেউ আঘাত পায়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "নতুন যন্ত্র কীভাবে চালাতে হয় জানেন না।",
      "options": [
        {
          "t": "I guess and use it. (আন্দাজে চালাই)",
          "ok": true
        },
        {
          "t": "I ask: Can you show me? (দেখিয়ে দিতে বলি)",
          "ok": false
        },
        {
          "t": "I watch first. (আগে দেখি)",
          "ok": false
        }
      ],
      "why": "OSHA: যন্ত্র চালানোর নির্দেশিকা মানা উচিত।"
    }
  ],
  "speak": [
    0,
    2,
    4
  ],
  "dialogue": [
    {
      "boss": "Where is the spade?",
      "bn": "কোদাল কোথায়?",
      "choices": [
        {
          "stars": 3,
          "en": "It is in the shed, sir. I will bring it now.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ! জায়গা বললেন, কাজও করলেন।"
        },
        {
          "stars": 2,
          "en": "I don't know.",
          "reply": "Please check.",
          "replyBn": "দেখে এসো।",
          "tip": "\"I will check\" বলুন।"
        },
        {
          "stars": 1,
          "en": "Not my work.",
          "reply": "Please help.",
          "replyBn": "সাহায্য করো।",
          "tip": "সহযোগিতা করুন।"
        }
      ]
    },
    {
      "boss": "This handle is broken. What happened?",
      "bn": "এই হাতল ভাঙা। কী হয়েছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. It broke while I was working. I did not use it after that.",
          "reply": "Okay. Take a new one.",
          "replyBn": "ঠিক আছে। নতুন নাও।",
          "tip": "দারুণ! সৎ উত্তর ও নিরাপত্তা।"
        },
        {
          "stars": 2,
          "en": "It was broken.",
          "reply": "Tell me next time.",
          "replyBn": "পরের বার বলো।",
          "tip": "আগেই জানানো ভালো।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Please be careful.",
          "replyBn": "সাবধান থেকো।",
          "tip": "সৎ উত্তর দিন।"
        }
      ]
    },
    {
      "boss": "Do you know how to use this machine?",
      "bn": "তুমি কি জানো এই যন্ত্র কীভাবে চালাতে হয়?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. Please show me first.",
          "reply": "Okay. Watch.",
          "replyBn": "ঠিক আছে। দেখো।",
          "tip": "দারুণ! না জানলে বলাই ঠিক।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Show me.",
          "replyBn": "দেখাও।",
          "tip": "না জেনে \"yes\" বলবেন না।"
        },
        {
          "stars": 1,
          "en": "I will try.",
          "reply": "No. Wait.",
          "replyBn": "না। অপেক্ষা করো।",
          "tip": "না জেনে চেষ্টা বিপজ্জনক।"
        }
      ]
    },
    {
      "boss": "Are the tools clean?",
      "bn": "যন্ত্রগুলো কি পরিষ্কার?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I washed them and put them in the shed.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! পরিষ্কার উত্তর।"
        },
        {
          "stars": 2,
          "en": "Almost.",
          "reply": "Do it now.",
          "replyBn": "এখনই করো।",
          "tip": "কী বাকি তা বলুন।"
        },
        {
          "stars": 1,
          "en": "Tomorrow.",
          "reply": "No. Today.",
          "replyBn": "না। আজ।",
          "tip": "আজই শেষ করুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "ভাঙা হাতলের যন্ত্র ব্যবহার না করে জানানো উচিত।",
      "a": true,
      "why": "আঘাত এড়াতে।"
    },
    {
      "q": "OSHA: যন্ত্র নিয়মিত পরীক্ষা করা উচিত।",
      "a": true,
      "why": "OSHA কৃষি নিরাপত্তা তথ্য।"
    },
    {
      "q": "কাজ শেষে যন্ত্র মাঠেই ফেলে রাখা ভালো।",
      "a": false,
      "why": "চালাঘরে রাখুন।"
    },
    {
      "q": "\"Shed\" মানে চালাঘর।",
      "a": true,
      "why": "shed = চালাঘর। shade = ছায়া।"
    },
    {
      "q": "না জানলেও \"yes\" বলে যন্ত্র চালানো উচিত।",
      "a": false,
      "why": "আগে জিজ্ঞেস করুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Where is the spade?",
        "bn": "কোদাল কোথায়?"
      },
      {
        "en": "The handle is broken.",
        "bn": "হাতলটা ভাঙা।"
      },
      {
        "en": "Can you show me how to use this?",
        "bn": "এটা কীভাবে ব্যবহার করতে হয় দেখিয়ে দেবেন?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার খামারের নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Crops, Planting & Watering",
    "id": "frm-crops"
  }
};
