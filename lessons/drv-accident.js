window.LESSON = {
  "id": "drv-accident",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    2,
    6,
    8
  ],
  "ranks": [
    "নতুন ড্রাইভার",
    "দক্ষ ড্রাইভার",
    "ভরসার ড্রাইভার"
  ],
  "who": "ড্রাইভার",
  "title": "Accidents & Breakdowns",
  "titleBn": "দুর্ঘটনা ও গাড়ি নষ্ট",
  "scene": "দুর্ঘটনায় সবার আগে মানুষ। কেউ আহত কি না জানুন, সাহায্য ডাকুন, তারপর বাকি কাজ।",
  "hook": {
    "en": "Is anyone hurt? Call for help!",
    "bn": "কেউ কি আহত? সাহায্য ডাকুন!"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Is anyone hurt?",
      "bn": "কেউ কি আহত?",
      "pr": "ইজ এনিওয়ান হার্ট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please call for help.",
      "bn": "দয়া করে সাহায্য ডাকুন।",
      "pr": "প্লিজ কল ফর হেল্প।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please call an ambulance.",
      "bn": "দয়া করে অ্যাম্বুলেন্স ডাকুন।",
      "pr": "প্লিজ কল অ্যান অ্যাম্বুলেন্স।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please call the police.",
      "bn": "দয়া করে পুলিশ ডাকুন।",
      "pr": "প্লিজ কল দ্য পুলিশ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I am okay. My car is damaged.",
      "bn": "আমি ঠিক আছি। আমার গাড়ি ক্ষতিগ্রস্ত।",
      "pr": "আই অ্যাম ওকে। মাই কার ইজ ড্যামেজড।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will call my boss.",
      "bn": "আমি আমার বসকে ফোন করছি।",
      "pr": "আই উইল কল মাই বস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not move the car.",
      "bn": "গাড়ি সরাবেন না।",
      "pr": "ডু নট মুভ দ্য কার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Please move your car to the side.",
      "bn": "দয়া করে গাড়ি সাইডে সরান।",
      "pr": "প্লিজ মুভ ইওর কার টু দ্য সাইড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wait here for the police.",
      "bn": "এখানে পুলিশের জন্য অপেক্ষা করুন।",
      "pr": "ওয়েট হিয়ার ফর দ্য পুলিশ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Show me your licence and papers.",
      "bn": "আপনার লাইসেন্স ও কাগজ দেখান।",
      "pr": "শো মি ইওর লাইসেন্স অ্যান্ড পেপারস।"
    }
  ],
  "traps": [
    {
      "title": "Hurt, Heart, Hut",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Hurt",
          "note": "আহত, ব্যথা পাওয়া",
          "say": "Hurt"
        },
        {
          "en": "Heart",
          "note": "হৃদয়",
          "say": "Heart"
        },
        {
          "en": "Hut",
          "note": "কুঁড়েঘর",
          "say": "Hut"
        }
      ],
      "tip": "\"Is anyone hurt?\" মানে কেউ কি আহত?"
    },
    {
      "title": "Danger, Damage, Dinner",
      "intro": "শুরুটা এক রকম।",
      "items": [
        {
          "en": "Danger",
          "note": "বিপদ",
          "say": "Danger"
        },
        {
          "en": "Damage",
          "note": "ক্ষতি",
          "say": "Damage"
        },
        {
          "en": "Dinner",
          "note": "রাতের খাবার",
          "say": "Dinner"
        }
      ],
      "tip": "\"Danger!\" মানে বিপদ। \"Damage\" মানে ক্ষতি।"
    },
    {
      "title": "Call, Cool, Cold",
      "intro": "মুখে বলতে গুলিয়ে যায়।",
      "items": [
        {
          "en": "Call",
          "note": "ডাকা, ফোন করা",
          "say": "Call"
        },
        {
          "en": "Cool",
          "note": "মনোরম ঠান্ডা",
          "say": "Cool"
        },
        {
          "en": "Cold",
          "note": "ঠান্ডা",
          "say": "Cold"
        }
      ],
      "tip": "\"Please call the police\" মানে পুলিশ ডাকুন।"
    }
  ],
  "listening": [
    {
      "say": "Do not move the car.",
      "options": [
        {
          "t": "গাড়ি সরাবেন না",
          "ok": true
        },
        {
          "t": "গাড়ি সরান",
          "ok": false
        },
        {
          "t": "গাড়ি ধুয়ে দিন",
          "ok": false
        }
      ],
      "why": "do not মানে করবেন না। move মানে সরানো।"
    },
    {
      "say": "Please move your car to the side.",
      "options": [
        {
          "t": "দয়া করে গাড়ি সাইডে সরান",
          "ok": true
        },
        {
          "t": "গাড়ি মাঝখানে রাখুন",
          "ok": false
        },
        {
          "t": "গাড়ি পিছনে নিন",
          "ok": false
        }
      ],
      "why": "side মানে পাশ।"
    },
    {
      "say": "Wait here for the police.",
      "options": [
        {
          "t": "এখানে পুলিশের জন্য অপেক্ষা করুন",
          "ok": true
        },
        {
          "t": "পুলিশের কাছে যান",
          "ok": false
        },
        {
          "t": "এখান থেকে চলে যান",
          "ok": false
        }
      ],
      "why": "wait মানে অপেক্ষা। for the police মানে পুলিশের জন্য।"
    },
    {
      "say": "Show me your licence and papers.",
      "options": [
        {
          "t": "আপনার লাইসেন্স ও কাগজ দেখান",
          "ok": true
        },
        {
          "t": "আমার কাগজ নিন",
          "ok": false
        },
        {
          "t": "লাইসেন্স ফেলে দিন",
          "ok": false
        }
      ],
      "why": "show মানে দেখানো। papers মানে কাগজপত্র।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"আহত\" (ইংরেজিতে লিখুন)",
      "answers": [
        "hurt",
        "injured"
      ],
      "show": "Hurt",
      "why": "Hurt (বা injured) = আহত। \"Is anyone hurt?\"",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Please call an ambulance.",
      "answers": [
        "please call an ambulance"
      ],
      "show": "Please call an ambulance.",
      "why": "ambulance = অ্যাম্বুলেন্স।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Do not ___ the car.",
      "answers": [
        "move"
      ],
      "show": "move",
      "why": "move = সরানো। Do not move the car.",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "ছোট দুর্ঘটনা, কেউ আহত নয়। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Check: Is anyone hurt?",
          "bn": "দেখুন: কেউ আহত কি না"
        },
        {
          "en": "Move the car to the side if it is safe",
          "bn": "নিরাপদ হলে গাড়ি সাইডে সরান"
        },
        {
          "en": "Call for help and the boss",
          "bn": "সাহায্য ও বসকে ডাকুন"
        },
        {
          "en": "Wait away from the car",
          "bn": "গাড়ি থেকে দূরে অপেক্ষা করুন"
        }
      ],
      "why": "UAE সরকারি পাতা: ছোট দুর্ঘটনায় গাড়ি পাশে সরানো যায় ও গাড়ি থেকে দূরে অপেক্ষা করতে হয়। নিয়ম দেশভেদে আলাদা।"
    },
    {
      "ask": "কেউ আহত হয়েছে। কী করবেন?",
      "steps": [
        {
          "en": "Call for an ambulance",
          "bn": "অ্যাম্বুলেন্স ডাকুন"
        },
        {
          "en": "Do not move the vehicles",
          "bn": "গাড়ি সরাবেন না"
        },
        {
          "en": "Stay calm and stay nearby",
          "bn": "শান্ত থেকে কাছাকাছি থাকুন"
        },
        {
          "en": "Tell the police where you are",
          "bn": "পুলিশকে আপনার জায়গা জানান"
        }
      ],
      "why": "UAE সরকারি পাতা: আহত থাকলে গাড়ি যেখানে আছে সেখানেই রাখাই ভালো ও অ্যাম্বুলেন্সের অপেক্ষা করতে হয়।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "দুর্ঘটনায় একজন আহত হয়েছে।",
      "options": [
        {
          "t": "I drive away fast. (জোরে পালাই)",
          "ok": true
        },
        {
          "t": "I call for help. (সাহায্য ডাকি)",
          "ok": false
        },
        {
          "t": "I stay and wait for the ambulance. (অ্যাম্বুলেন্সের অপেক্ষা করি)",
          "ok": false
        }
      ],
      "why": "আহতকে ফেলে পালানো গুরুতর অপরাধ। সাহায্য ডাকুন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ছোট ঘটনা, গাড়ি রাস্তার মাঝে আটকে আছে, কেউ আহত নয়।",
      "options": [
        {
          "t": "I leave it in the middle and go. (ফেলে চলে যাই)",
          "ok": true
        },
        {
          "t": "I move it to the side if safe. (নিরাপদ হলে সাইডে সরাই)",
          "ok": false
        },
        {
          "t": "I call my boss. (বসকে ফোন করি)",
          "ok": false
        }
      ],
      "why": "আটকে থাকলে আরও দুর্ঘটনা হতে পারে। নিরাপদ হলে সরান।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "পুলিশ আসার আগে অন্য চালক ঝগড়া করছে।",
      "options": [
        {
          "t": "I shout back. (চিৎকার করি)",
          "ok": true
        },
        {
          "t": "I stay calm and wait for the police. (শান্ত থেকে অপেক্ষা করি)",
          "ok": false
        },
        {
          "t": "I take photos. (ছবি তুলি)",
          "ok": false
        }
      ],
      "why": "ঝগড়ায় লাভ নেই। পুলিশ এলে বলুন।"
    }
  ],
  "speak": [
    0,
    1,
    4
  ],
  "dialogue": [
    {
      "boss": "What happened?",
      "bn": "কী হয়েছে?",
      "choices": [
        {
          "stars": 3,
          "en": "We had an accident, sir. I am okay. Please call for help.",
          "reply": "Okay. Stay there.",
          "replyBn": "ঠিক আছে। ওখানেই থাকো।",
          "tip": "দারুণ! পরিষ্কার আর সংক্ষিপ্ত।"
        },
        {
          "stars": 2,
          "en": "A problem.",
          "reply": "What problem?",
          "replyBn": "কী সমস্যা?",
          "tip": "\"accident\" শব্দটা বলুন।"
        },
        {
          "stars": 1,
          "en": "It is not my fault.",
          "reply": "Tell me what happened.",
          "replyBn": "কী হয়েছে বলো।",
          "tip": "আগে ঘটনা বলুন, দোষ পরে।"
        }
      ]
    },
    {
      "boss": "Is anyone hurt?",
      "bn": "কেউ কি আহত?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. Nobody is hurt. My car is damaged.",
          "reply": "Good. Wait for the police.",
          "replyBn": "ভালো। পুলিশের অপেক্ষা করো।",
          "tip": "দারুণ! পরিষ্কার জানালেন।"
        },
        {
          "stars": 2,
          "en": "I think no.",
          "reply": "Please check.",
          "replyBn": "দেখে নাও।",
          "tip": "\"I think\" নয়। দেখে নিশ্চিত হয়ে বলুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Go and check now!",
          "replyBn": "এখনই গিয়ে দেখো!",
          "tip": "আগে দেখুন কেউ আহত কি না।"
        }
      ]
    },
    {
      "boss": "Where is your car? Where are you?",
      "bn": "তোমার গাড়ি কোথায়? তুমি কোথায়?",
      "choices": [
        {
          "stars": 3,
          "en": "I am on the main road near the bridge, sir.",
          "reply": "Okay. I am coming.",
          "replyBn": "ঠিক আছে। আমি আসছি।",
          "tip": "দারুণ! জায়গা স্পষ্ট বললেন।"
        },
        {
          "stars": 2,
          "en": "On the road.",
          "reply": "Which road?",
          "replyBn": "কোন রাস্তা?",
          "tip": "কোন রাস্তা তা বলুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Look at a sign.",
          "replyBn": "সাইন দেখো।",
          "tip": "আশেপাশের সাইন বা ভবন দেখে জায়গা বলুন।"
        }
      ]
    },
    {
      "boss": "The car will not start. What happened?",
      "bn": "গাড়ি স্টার্ট হচ্ছে না। কী হয়েছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Sir, the car broke down. I am on the side of the road. Please send help.",
          "reply": "Okay. Wait there.",
          "replyBn": "ঠিক আছে। ওখানেই অপেক্ষা করো।",
          "tip": "দারুণ! জায়গা আর অনুরোধ।"
        },
        {
          "stars": 2,
          "en": "It stopped.",
          "reply": "Why?",
          "replyBn": "কেন?",
          "tip": "\"broke down\" বলুন: গাড়ি নষ্ট হয়েছে।"
        },
        {
          "stars": 1,
          "en": "It is old.",
          "reply": "Where are you?",
          "replyBn": "তুমি কোথায়?",
          "tip": "আগে জায়গা বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "দুর্ঘটনায় আগে দেখুন কেউ আহত কি না।",
      "a": true,
      "why": "মানুষের নিরাপত্তা সবার আগে।"
    },
    {
      "q": "কেউ আহত হলে গাড়ি দ্রুত সরিয়ে ফেলাই ভালো।",
      "a": false,
      "why": "UAE সরকারি পাতা: আহত থাকলে গাড়ি যেখানে আছে সেখানেই রাখা ভালো। নিয়ম দেশভেদে আলাদা।"
    },
    {
      "q": "ছোট দুর্ঘটনায় নিরাপদ হলে গাড়ি পাশে সরানো যায়।",
      "a": true,
      "why": "UAE সরকারি পাতায় শোল্ডার লেনে সরানোর কথা আছে।"
    },
    {
      "q": "দুর্ঘটনার পর আহতকে ফেলে চলে যাওয়া যায়।",
      "a": false,
      "why": "সাহায্য ডাকুন ও থাকুন।"
    },
    {
      "q": "\"Hurt\" মানে আহত।",
      "a": true,
      "why": "hurt = আহত, ব্যথা পাওয়া।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Is anyone hurt?",
        "bn": "কেউ কি আহত?"
      },
      {
        "en": "Please call for help.",
        "bn": "দয়া করে সাহায্য ডাকুন।"
      },
      {
        "en": "I will call my boss.",
        "bn": "আমি আমার বসকে ফোন করছি।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। নিয়ম দেশভেদে আলাদা ও বদলায়। আইনি পরামর্শ নয়।"
  },
  "next": {
    "title": "Fines, Parking & Tolls",
    "id": "drv-fines"
  }
};
