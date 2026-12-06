window.LESSON = {
  "id": "sh-theft",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    3,
    4,
    5
  ],
  "ranks": [
    "নতুন সেলসম্যান",
    "দক্ষ সেলসম্যান",
    "ভরসার সেলসম্যান"
  ],
  "who": "সেলসম্যান / ক্যাশিয়ার / শপ অ্যাসিস্ট্যান্ট",
  "title": "Security, Theft & Staying Safe",
  "titleBn": "নিরাপত্তা, চুরি ও নিজের সুরক্ষা",
  "scene": "O*NET: চুরি ও নিরাপত্তা ঝুঁকি চিনে সামলানো। NIOSH: দোকানে আলো, অ্যালার্ম, ক্যামেরা ও নিরাপত্তা পরিকল্পনা থাকা উচিত এবং কর্মীকে তা শেখানো উচিত।",
  "hook": {
    "en": "Stay calm. Tell the manager.",
    "bn": "শান্ত থাকুন। ম্যানেজারকে জানান।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "I think someone took it.",
      "bn": "আমার মনে হয় কেউ নিয়ে গেছে।",
      "pr": "আই থিংক সামওয়ান টুক ইট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Manager, please come here.",
      "bn": "ম্যানেজার, দয়া করে এখানে আসুন।",
      "pr": "ম্যানেজার, প্লিজ কাম হিয়ার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "There is a problem at the door.",
      "bn": "দরজায় একটা সমস্যা।",
      "pr": "দেয়ার ইজ আ প্রবলেম অ্যাট দ্য ডোর।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The camera is not working.",
      "bn": "ক্যামেরা কাজ করছে না।",
      "pr": "দ্য ক্যামেরা ইজ নট ওয়ার্কিং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The light is broken.",
      "bn": "বাতি নষ্ট।",
      "pr": "দ্য লাইট ইজ ব্রোকেন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is the back door locked?",
      "bn": "পিছনের দরজা কি বন্ধ?",
      "pr": "ইজ দ্য ব্যাক ডোর লকড?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Follow the store security plan.",
      "bn": "দোকানের নিরাপত্তা পরিকল্পনা মানো।",
      "pr": "ফলো দ্য স্টোর সিকিউরিটি প্ল্যান।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell the manager. Do not argue.",
      "bn": "ম্যানেজারকে বলো। তর্ক করো না।",
      "pr": "টেল দ্য ম্যানেজার। ডু নট আর্গিউ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Keep the doors locked.",
      "bn": "দরজা বন্ধ রাখো।",
      "pr": "কিপ দ্য ডোরস লকড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Report the broken camera and light.",
      "bn": "ভাঙা ক্যামেরা ও বাতির কথা জানাও।",
      "pr": "রিপোর্ট দ্য ব্রোকেন ক্যামেরা অ্যান্ড লাইট।"
    }
  ],
  "traps": [
    {
      "title": "Camera, Came, Cabin",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Camera",
          "note": "ক্যামেরা",
          "say": "Camera"
        },
        {
          "en": "Came",
          "note": "এল",
          "say": "Came"
        },
        {
          "en": "Cabin",
          "note": "কেবিন",
          "say": "Cabin"
        }
      ],
      "tip": "\"a camera\" মানে ক্যামেরা।"
    },
    {
      "title": "Alarm, Alone, Arm",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Alarm",
          "note": "বিপদের ঘণ্টা",
          "say": "Alarm"
        },
        {
          "en": "Alone",
          "note": "একা",
          "say": "Alone"
        },
        {
          "en": "Arm",
          "note": "বাহু",
          "say": "Arm"
        }
      ],
      "tip": "\"an alarm\" মানে বিপদ সংকেত।"
    },
    {
      "title": "Lock, Look, Luck",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Lock",
          "note": "তালা",
          "say": "Lock"
        },
        {
          "en": "Look",
          "note": "দেখা",
          "say": "Look"
        },
        {
          "en": "Luck",
          "note": "ভাগ্য",
          "say": "Luck"
        }
      ],
      "tip": "\"a lock\" মানে তালা।"
    }
  ],
  "listening": [
    {
      "say": "Follow the store security plan.",
      "options": [
        {
          "t": "দোকানের নিরাপত্তা পরিকল্পনা মানো",
          "ok": true
        },
        {
          "t": "পরিকল্পনা ছিঁড়ে ফেলো",
          "ok": false
        },
        {
          "t": "পরিকল্পনা ভুলে যাও",
          "ok": false
        }
      ],
      "why": "follow মানে মানা।"
    },
    {
      "say": "Tell the manager. Do not argue.",
      "options": [
        {
          "t": "ম্যানেজারকে বলো। তর্ক করো না",
          "ok": true
        },
        {
          "t": "তর্ক করো",
          "ok": false
        },
        {
          "t": "চুপ থাকো",
          "ok": false
        }
      ],
      "why": "argue মানে তর্ক।"
    },
    {
      "say": "Keep the doors locked.",
      "options": [
        {
          "t": "দরজা বন্ধ রাখো",
          "ok": true
        },
        {
          "t": "দরজা খুলে রাখো",
          "ok": false
        },
        {
          "t": "দরজা ভাঙো",
          "ok": false
        }
      ],
      "why": "locked মানে বন্ধ।"
    },
    {
      "say": "Report the broken camera and light.",
      "options": [
        {
          "t": "ভাঙা ক্যামেরা ও বাতির কথা জানাও",
          "ok": true
        },
        {
          "t": "ক্যামেরা ভাঙো",
          "ok": false
        },
        {
          "t": "বাতি নিভাও",
          "ok": false
        }
      ],
      "why": "report মানে জানানো।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ক্যামেরা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "camera"
      ],
      "show": "Camera",
      "why": "Camera = ক্যামেরা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "The camera is not working.",
      "answers": [
        "the camera is not working"
      ],
      "show": "The camera is not working.",
      "why": "working = কাজ করছে।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Keep the doors ___.",
      "answers": [
        "locked"
      ],
      "show": "locked",
      "why": "locked = বন্ধ।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "সন্দেহজনক কিছু দেখলে কোন ক্রমে?",
      "steps": [
        {
          "en": "Stay calm",
          "bn": "শান্ত থাকুন"
        },
        {
          "en": "Do not argue",
          "bn": "তর্ক করবেন না"
        },
        {
          "en": "Tell the manager",
          "bn": "ম্যানেজারকে জানান"
        },
        {
          "en": "Follow the store plan",
          "bn": "দোকানের পরিকল্পনা মানুন"
        }
      ],
      "why": "O*NET: নিরাপত্তা ঝুঁকি সামলানো।"
    },
    {
      "ask": "ক্যামেরা নষ্ট দেখলেন। কী করবেন?",
      "steps": [
        {
          "en": "Do not ignore",
          "bn": "উপেক্ষা করবেন না"
        },
        {
          "en": "Tell the manager",
          "bn": "ম্যানেজারকে জানান"
        },
        {
          "en": "Write it down",
          "bn": "লিখে রাখুন"
        },
        {
          "en": "Check again later",
          "bn": "পরে আবার দেখুন"
        }
      ],
      "why": "NIOSH: কাজ করা ক্যামেরা নিরাপত্তার অংশ।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "কাউকে চুরি করতে দেখলেন, নিজে ধরতে চান।",
      "options": [
        {
          "t": "I run after him. (পিছনে দৌড়াই)",
          "ok": true
        },
        {
          "t": "I tell the manager. (ম্যানেজারকে জানাই)",
          "ok": false
        },
        {
          "t": "I follow the plan. (পরিকল্পনা মানি)",
          "ok": false
        }
      ],
      "why": "নিজের নিরাপত্তা আগে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "পিছনের দরজা খোলা রেখে ঘুরে এসেছেন।",
      "options": [
        {
          "t": "I leave it. (রেখে দিই)",
          "ok": true
        },
        {
          "t": "I lock it. (বন্ধ করি)",
          "ok": false
        },
        {
          "t": "I tell the manager. (জানাই)",
          "ok": false
        }
      ],
      "why": "খোলা দরজা ঝুঁকি।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "বাতি নষ্ট, জায়গা অন্ধকার।",
      "options": [
        {
          "t": "I ignore. (উপেক্ষা করি)",
          "ok": true
        },
        {
          "t": "I report it. (জানাই)",
          "ok": false
        },
        {
          "t": "I ask for a new light. (নতুন বাতি চাই)",
          "ok": false
        }
      ],
      "why": "NIOSH: ভালো আলো জরুরি।"
    }
  ],
  "speak": [
    1,
    3,
    5
  ],
  "dialogue": [
    {
      "boss": "Did you see that man?",
      "bn": "ওই লোকটাকে দেখেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I think he took something. I did not follow him.",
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
          "en": "Not my job.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Is the camera working?",
      "bn": "ক্যামেরা কি কাজ করছে?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. I will tell the manager now.",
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
    },
    {
      "boss": "Is the back door locked?",
      "bn": "পিছনের দরজা কি বন্ধ?",
      "choices": [
        {
          "stars": 3,
          "en": "It was open, sir. I locked it just now.",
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
          "en": "Yes.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "What should you do?",
      "bn": "তোমার কী করা উচিত?",
      "choices": [
        {
          "stars": 3,
          "en": "I should stay calm and follow the store plan, sir.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Don't know.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Fight.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "চোর দেখলে নিজে তাড়া করা সবচেয়ে ভালো।",
      "a": false,
      "why": "ম্যানেজারকে জানান।"
    },
    {
      "q": "\"Lock\" মানে তালা।",
      "a": true,
      "why": "lock।"
    },
    {
      "q": "O*NET: চুরি ও নিরাপত্তা ঝুঁকি সামলানো কর্মীর কাজ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "NIOSH: আলো, ক্যামেরা ও অ্যালার্ম নিরাপত্তার অংশ।",
      "a": true,
      "why": "সূত্র: NIOSH।"
    },
    {
      "q": "ভাঙা ক্যামেরা উপেক্ষা করা ভালো।",
      "a": false,
      "why": "জানান।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "I think someone took it.",
        "bn": "আমার মনে হয় কেউ নিয়ে গেছে।"
      },
      {
        "en": "Manager, please come here.",
        "bn": "ম্যানেজার, দয়া করে এখানে আসুন।"
      },
      {
        "en": "The camera is not working.",
        "bn": "ক্যামেরা কাজ করছে না।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Lifting, Cuts, Slips & Long Standing",
    "id": "sh-body"
  }
};
