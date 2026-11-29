window.LESSON = {
  "id": "drv-orders",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    5,
    7,
    8
  ],
  "ranks": [
    "নতুন ড্রাইভার",
    "দক্ষ ড্রাইভার",
    "ভরসার ড্রাইভার"
  ],
  "who": "ড্রাইভার",
  "title": "Trip Orders & Addresses",
  "titleBn": "ট্রিপের অর্ডার ও ঠিকানা",
  "scene": "ঠিকানা ভুল বুঝলে পুরো ট্রিপ নষ্ট। আগে নিশ্চিত হয়ে নিন, তারপর গাড়ি চালান।",
  "hook": {
    "en": "Pick up two guests from the airport.",
    "bn": "এয়ারপোর্ট থেকে দুজন অতিথিকে তুলে নাও।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the pickup point?",
      "bn": "পিকআপের জায়গা কোথায়?",
      "pr": "হোয়্যার ইজ দ্য পিকআপ পয়েন্ট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "What is the address, please?",
      "bn": "ঠিকানাটা কী, প্লিজ?",
      "pr": "হোয়াট ইজ দ্য অ্যাড্রেস, প্লিজ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can you send me the location?",
      "bn": "লোকেশনটা পাঠাতে পারবেন?",
      "pr": "ক্যান ইউ সেন্ড মি দ্য লোকেশন?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Which gate or building?",
      "bn": "কোন গেট বা কোন বিল্ডিং?",
      "pr": "হুইচ গেট অর বিল্ডিং?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "What time is the pickup?",
      "bn": "কটায় পিকআপ?",
      "pr": "হোয়াট টাইম ইজ দ্য পিকআপ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I am five minutes away.",
      "bn": "আমি পাঁচ মিনিট দূরে।",
      "pr": "আই অ্যাম ফাইভ মিনিটস অ্যাওয়ে।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Pick up two guests from the airport.",
      "bn": "এয়ারপোর্ট থেকে দুজন অতিথিকে তুলে নাও।",
      "pr": "পিক আপ টু গেস্টস ফ্রম দ্য এয়ারপোর্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wait at Gate three.",
      "bn": "তিন নম্বর গেটে অপেক্ষা করো।",
      "pr": "ওয়েট অ্যাট গেট থ্রি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Drop me at the hotel.",
      "bn": "আমাকে হোটেলে নামিয়ে দাও।",
      "pr": "ড্রপ মি অ্যাট দ্য হোটেল।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Stop here, please.",
      "bn": "এখানে থামুন, প্লিজ।",
      "pr": "স্টপ হিয়ার, প্লিজ।"
    }
  ],
  "traps": [
    {
      "title": "Pick up, Drop, Wait",
      "intro": "তিনটাই ট্রিপের মূল কথা।",
      "items": [
        {
          "en": "Pick up",
          "note": "তুলে নেওয়া",
          "say": "Pick up"
        },
        {
          "en": "Drop",
          "note": "নামিয়ে দেওয়া",
          "say": "Drop"
        },
        {
          "en": "Wait",
          "note": "অপেক্ষা করা",
          "say": "Wait"
        }
      ],
      "tip": "\"Pick up\" মানে যাত্রী তোলা। \"Drop\" মানে নামানো।"
    },
    {
      "title": "Here, Hear, Hire",
      "intro": "শুনতে একই রকম।",
      "items": [
        {
          "en": "Here",
          "note": "এখানে",
          "say": "Here"
        },
        {
          "en": "Hear",
          "note": "শোনা",
          "say": "Hear"
        },
        {
          "en": "Hire",
          "note": "ভাড়া করা",
          "say": "Hire"
        }
      ],
      "tip": "\"Stop here\" মানে এখানে থামুন। \"Hire\" মানে ভাড়া।"
    },
    {
      "title": "Fifteen, Fifty, Five",
      "intro": "সংখ্যা গুলিয়ে ফেলা খুব সহজ।",
      "items": [
        {
          "en": "Fifteen",
          "note": "পনেরো (শেষে জোর: ফিফটিন)",
          "say": "Fifteen"
        },
        {
          "en": "Fifty",
          "note": "পঞ্চাশ (শুরুতে জোর: ফিফটি)",
          "say": "Fifty"
        },
        {
          "en": "Five",
          "note": "পাঁচ",
          "say": "Five"
        }
      ],
      "tip": "সংখ্যা বুঝতে না পারলে বলুন: \"Please say the number again.\""
    }
  ],
  "listening": [
    {
      "say": "Pick up two guests from the airport.",
      "options": [
        {
          "t": "এয়ারপোর্ট থেকে দুজন অতিথিকে তুলে নাও",
          "ok": true
        },
        {
          "t": "দুজনকে এয়ারপোর্টে নামিয়ে দাও",
          "ok": false
        },
        {
          "t": "এয়ারপোর্ট বন্ধ",
          "ok": false
        }
      ],
      "why": "pick up মানে তুলে নেওয়া। two guests মানে দুজন অতিথি।"
    },
    {
      "say": "Wait at Gate three.",
      "options": [
        {
          "t": "তিন নম্বর গেটে অপেক্ষা করো",
          "ok": true
        },
        {
          "t": "তিন মিনিট পরে যাও",
          "ok": false
        },
        {
          "t": "গেট বন্ধ করো",
          "ok": false
        }
      ],
      "why": "wait মানে অপেক্ষা। Gate three মানে তিন নম্বর গেট।"
    },
    {
      "say": "Drop me at the hotel.",
      "options": [
        {
          "t": "আমাকে হোটেলে নামিয়ে দাও",
          "ok": true
        },
        {
          "t": "আমাকে হোটেল থেকে তোলো",
          "ok": false
        },
        {
          "t": "হোটেল বন্ধ",
          "ok": false
        }
      ],
      "why": "drop মানে নামিয়ে দেওয়া।"
    },
    {
      "say": "Stop here, please.",
      "options": [
        {
          "t": "এখানে থামুন, প্লিজ",
          "ok": true
        },
        {
          "t": "আরও জোরে চালান",
          "ok": false
        },
        {
          "t": "ডানে ঘুরুন",
          "ok": false
        }
      ],
      "why": "stop মানে থামা। here মানে এখানে।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ঠিকানা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "address"
      ],
      "show": "Address",
      "why": "Address = ঠিকানা। \"What is the address?\" সবচেয়ে দরকারি প্রশ্ন।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Wait at Gate three.",
      "answers": [
        "wait at gate three"
      ],
      "show": "Wait at Gate three.",
      "why": "wait = অপেক্ষা। gate = গেট।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "I am five minutes ___.",
      "answers": [
        "away"
      ],
      "show": "away",
      "why": "away = দূরে। I am five minutes away.",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "নতুন ট্রিপের অর্ডার এসেছে। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Read the order",
          "bn": "অর্ডার পড়ুন"
        },
        {
          "en": "Check the pickup address",
          "bn": "পিকআপের ঠিকানা দেখুন"
        },
        {
          "en": "Tell the customer: I am on my way",
          "bn": "যাত্রীকে জানান: আমি আসছি"
        },
        {
          "en": "Go to the pickup point",
          "bn": "পিকআপের জায়গায় যান"
        }
      ],
      "why": "যাত্রীকে জানিয়ে রাখলে সে অপেক্ষা করবে। ঠিকানা না দেখে রওনা দেবেন না।"
    },
    {
      "ask": "ঠিকানা বুঝতে পারছেন না। কী করবেন?",
      "steps": [
        {
          "en": "Do not guess",
          "bn": "আন্দাজ করবেন না"
        },
        {
          "en": "Ask: What is the address, please?",
          "bn": "জিজ্ঞেস করুন: ঠিকানাটা কী?"
        },
        {
          "en": "Ask: Can you send the location?",
          "bn": "জিজ্ঞেস করুন: লোকেশন পাঠাবেন?"
        },
        {
          "en": "Confirm: Is this the place?",
          "bn": "নিশ্চিত হন: এই জায়গাটাই?"
        }
      ],
      "why": "ভুল জায়গায় গেলে সময় ও তেল দুটোই নষ্ট। জেনে নিয়ে রওনা দিন।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "ঠিকানা স্পষ্ট বুঝতে পারেননি।",
      "options": [
        {
          "t": "I guess and start driving. (আন্দাজে চালাই)",
          "ok": true
        },
        {
          "t": "I ask for the address again. (আবার ঠিকানা চাই)",
          "ok": false
        },
        {
          "t": "I ask for the location. (লোকেশন চাই)",
          "ok": false
        }
      ],
      "why": "আন্দাজে গেলে ভুল জায়গায় পৌঁছাবেন। জিজ্ঞেস করুন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "যাত্রীর ফোন আসছে না।",
      "options": [
        {
          "t": "I leave without telling anyone. (কাউকে না জানিয়ে চলে যাই)",
          "ok": true
        },
        {
          "t": "I wait a few minutes. (কয়েক মিনিট অপেক্ষা করি)",
          "ok": false
        },
        {
          "t": "I tell my boss. (বসকে জানাই)",
          "ok": false
        }
      ],
      "why": "না জানিয়ে চলে গেলে অভিযোগ হতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "\"Fifteen\" না \"Fifty\" শুনলেন বুঝতে পারছেন না।",
      "options": [
        {
          "t": "I choose one and go. (একটা ধরে নিই)",
          "ok": true
        },
        {
          "t": "I say: Please say the number again. (আবার বলতে বলি)",
          "ok": false
        },
        {
          "t": "I ask them to write it. (লিখে দিতে বলি)",
          "ok": false
        }
      ],
      "why": "সংখ্যা ভুল হলে ভুল জায়গায় যাবেন। আবার জিজ্ঞেস করুন।"
    }
  ],
  "speak": [
    1,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "Where are you? I am at Gate three.",
      "bn": "তুমি কোথায়? আমি তিন নম্বর গেটে।",
      "choices": [
        {
          "stars": 3,
          "en": "I am five minutes away, sir. I will be at Gate three.",
          "reply": "Okay. I will wait.",
          "replyBn": "ঠিক আছে। আমি অপেক্ষা করছি।",
          "tip": "দারুণ! সময় আর জায়গা দুটোই বললেন।"
        },
        {
          "stars": 2,
          "en": "Coming.",
          "reply": "How long?",
          "replyBn": "কতক্ষণ?",
          "tip": "\"Coming\" নয়। কত মিনিট লাগবে বলুন।"
        },
        {
          "stars": 1,
          "en": "Where is Gate three?",
          "reply": "Please check the map.",
          "replyBn": "ম্যাপ দেখো।",
          "tip": "আগে ম্যাপ দেখে নিন, তারপর প্রশ্ন করুন।"
        }
      ]
    },
    {
      "boss": "Pick me up at 5 o'clock.",
      "bn": "আমাকে পাঁচটায় তুলো।",
      "choices": [
        {
          "stars": 3,
          "en": "Okay, sir. Five o'clock. Which gate, please?",
          "reply": "Gate two.",
          "replyBn": "দুই নম্বর গেট।",
          "tip": "দারুণ! সময় দোহরালেন, গেটও জিজ্ঞেস করলেন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Do you know the place?",
          "replyBn": "জায়গা চেনো?",
          "tip": "\"Okay\" বলার পর জায়গাও জেনে নিন।"
        },
        {
          "stars": 1,
          "en": "What?",
          "reply": "Five. Five o'clock.",
          "replyBn": "পাঁচ। পাঁচটা।",
          "tip": "না বুঝলে \"Please say it again\" বলুন।"
        }
      ]
    },
    {
      "boss": "This is not the right place.",
      "bn": "এটা ঠিক জায়গা না।",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. Can you send me the location again?",
          "reply": "Yes. Wait.",
          "replyBn": "হ্যাঁ। অপেক্ষা করো।",
          "tip": "দারুণ! ক্ষমা চেয়ে সমাধান চাইলেন।"
        },
        {
          "stars": 2,
          "en": "The GPS is wrong.",
          "reply": "Check again.",
          "replyBn": "আবার দেখো।",
          "tip": "GPS-কে দোষ না দিয়ে আবার জিজ্ঞেস করুন।"
        },
        {
          "stars": 1,
          "en": "You gave the wrong address.",
          "reply": "I did not.",
          "replyBn": "আমি দিইনি।",
          "tip": "যাত্রীকে দোষ দিলে ঝগড়া বাড়ে।"
        }
      ]
    },
    {
      "boss": "Please drop me at the hotel entrance.",
      "bn": "আমাকে হোটেলের প্রবেশদ্বারে নামাও।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Here is the entrance. Please take your bag.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ! নামার সময় ব্যাগের কথাও মনে করালেন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "\"Okay\" ঠিক আছে, তবে ভদ্র শব্দ যোগ করুন।"
        },
        {
          "stars": 1,
          "en": "I cannot stop here.",
          "reply": "Then where?",
          "replyBn": "তাহলে কোথায়?",
          "tip": "না পারলে কারণ বলুন আর বিকল্প জায়গা দেখান।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "\"Pick up\" মানে যাত্রীকে তুলে নেওয়া।",
      "a": true,
      "why": "pick up = তুলে নেওয়া। drop = নামিয়ে দেওয়া।"
    },
    {
      "q": "ঠিকানা না বুঝলে আন্দাজে চালানো ভালো।",
      "a": false,
      "why": "না বুঝলে জিজ্ঞেস করুন: \"What is the address, please?\""
    },
    {
      "q": "\"Fifteen\" আর \"Fifty\" একই সংখ্যা।",
      "a": false,
      "why": "Fifteen = ১৫, Fifty = ৫০। জোর কোথায় পড়ছে শুনুন।"
    },
    {
      "q": "যাত্রীকে \"I am five minutes away\" বললে সে জানে আপনি কত দূরে।",
      "a": true,
      "why": "সময় জানালে যাত্রী অপেক্ষা করতে পারে।"
    },
    {
      "q": "\"Drop me here\" মানে আমাকে এখানে নামিয়ে দাও।",
      "a": true,
      "why": "drop = নামিয়ে দেওয়া।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "What is the address, please?",
        "bn": "ঠিকানাটা কী, প্লিজ?"
      },
      {
        "en": "I am five minutes away.",
        "bn": "আমি পাঁচ মিনিট দূরে।"
      },
      {
        "en": "Which gate or building?",
        "bn": "কোন গেট বা বিল্ডিং?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কোম্পানি ও দেশের নিয়ম সবার আগে।"
  },
  "next": {
    "title": "Directions & GPS",
    "id": "drv-directions"
  }
};
