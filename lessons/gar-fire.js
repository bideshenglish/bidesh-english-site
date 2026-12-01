window.LESSON = {
  "id": "gar-fire",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    3,
    6,
    9
  ],
  "ranks": [
    "নতুন সেলাই কর্মী",
    "দক্ষ সেলাই কর্মী",
    "ভরসার সেলাই কর্মী"
  ],
  "who": "গার্মেন্টস কর্মী",
  "title": "Fire Exits & Emergency",
  "titleBn": "আগুন, বের হওয়ার পথ ও জরুরি অবস্থা",
  "scene": "গার্মেন্টস কারখানার আগুনে সবচেয়ে বড় বিপদ বন্ধ বা আটকে থাকা বের হওয়ার পথ। পথ জানা আর সাহায্য ডাকা প্রাণ বাঁচায়।",
  "hook": {
    "en": "Fire! Everyone out! Use the exit!",
    "bn": "আগুন! সবাই বাইরে! বের হওয়ার পথ ব্যবহার করো!"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the fire exit?",
      "bn": "আগুন লাগলে বের হওয়ার পথ কোথায়?",
      "pr": "হোয়্যার ইজ দ্য ফায়ার এক্সিট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The exit is blocked.",
      "bn": "বের হওয়ার পথ আটকে আছে।",
      "pr": "দি এক্সিট ইজ ব্লকড।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The door is locked.",
      "bn": "দরজা তালা দেওয়া।",
      "pr": "দ্য ডোর ইজ লকড।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Fire! Call for help!",
      "bn": "আগুন! সাহায্য ডাকুন!",
      "pr": "ফায়ার! কল ফর হেল্প!"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the fire extinguisher?",
      "bn": "অগ্নিনির্বাপক কোথায়?",
      "pr": "হোয়্যার ইজ দ্য ফায়ার এক্সটিঙ্গুইশার?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is everyone out?",
      "bn": "সবাই কি বাইরে?",
      "pr": "ইজ এভরিওয়ান আউট?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Leave at once. Use the exit.",
      "bn": "সঙ্গে সঙ্গে বের হও। এক্সিট ব্যবহার করো।",
      "pr": "লিভ অ্যাট ওয়ান্স। ইউজ দি এক্সিট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not run. Walk quickly.",
      "bn": "দৌড়ে না। দ্রুত হাঁটো।",
      "pr": "ডু নট রান। ওয়াক কুইকলি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not take your bag. Go out now.",
      "bn": "ব্যাগ নিও না। এখনই বের হও।",
      "pr": "ডু নট টেক ইওর ব্যাগ। গো আউট নাউ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Keep the exit clear.",
      "bn": "বের হওয়ার পথ ফাঁকা রাখো।",
      "pr": "কিপ দি এক্সিট ক্লিয়ার।"
    }
  ],
  "traps": [
    {
      "title": "Exit, Exist, Excuse",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Exit",
          "note": "বের হওয়ার পথ",
          "say": "Exit"
        },
        {
          "en": "Exist",
          "note": "অস্তিত্ব থাকা",
          "say": "Exist"
        },
        {
          "en": "Excuse",
          "note": "মাফ করা",
          "say": "Excuse"
        }
      ],
      "tip": "\"Fire exit\" মানে আগুনে বের হওয়ার পথ।"
    },
    {
      "title": "Fire, Fair, Far",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Fire",
          "note": "আগুন",
          "say": "Fire"
        },
        {
          "en": "Fair",
          "note": "ন্যায্য, মেলা",
          "say": "Fair"
        },
        {
          "en": "Far",
          "note": "দূরে",
          "say": "Far"
        }
      ],
      "tip": "\"Fire!\" মানে আগুন!"
    },
    {
      "title": "Blocked, Locked, Looked",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Blocked",
          "note": "আটকে আছে",
          "say": "Blocked"
        },
        {
          "en": "Locked",
          "note": "তালা দেওয়া",
          "say": "Locked"
        },
        {
          "en": "Looked",
          "note": "দেখেছে",
          "say": "Looked"
        }
      ],
      "tip": "\"The exit is blocked\" মানে পথ আটকে আছে।"
    }
  ],
  "listening": [
    {
      "say": "Leave at once. Use the exit.",
      "options": [
        {
          "t": "সঙ্গে সঙ্গে বের হও। এক্সিট ব্যবহার করো",
          "ok": true
        },
        {
          "t": "কাজ চালিয়ে যাও",
          "ok": false
        },
        {
          "t": "ভেতরে ঢোকো",
          "ok": false
        }
      ],
      "why": "leave মানে বের হওয়া। at once মানে সঙ্গে সঙ্গে।"
    },
    {
      "say": "Do not run. Walk quickly.",
      "options": [
        {
          "t": "দৌড়ে না। দ্রুত হাঁটো",
          "ok": true
        },
        {
          "t": "জোরে দৌড়াও",
          "ok": false
        },
        {
          "t": "ঘুমাও",
          "ok": false
        }
      ],
      "why": "walk quickly মানে দ্রুত হাঁটা।"
    },
    {
      "say": "Do not take your bag. Go out now.",
      "options": [
        {
          "t": "ব্যাগ নিও না। এখনই বের হও",
          "ok": true
        },
        {
          "t": "ব্যাগ নাও। পরে বের হও",
          "ok": false
        },
        {
          "t": "ব্যাগে বসো",
          "ok": false
        }
      ],
      "why": "go out now মানে এখনই বের হও।"
    },
    {
      "say": "Keep the exit clear.",
      "options": [
        {
          "t": "বের হওয়ার পথ ফাঁকা রাখো",
          "ok": true
        },
        {
          "t": "পথে বাক্স রাখো",
          "ok": false
        },
        {
          "t": "পথ বন্ধ করো",
          "ok": false
        }
      ],
      "why": "clear মানে ফাঁকা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"আগুন\" (ইংরেজিতে লিখুন)",
      "answers": [
        "fire"
      ],
      "show": "Fire",
      "why": "Fire = আগুন।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Where is the fire exit?",
      "answers": [
        "where is the fire exit"
      ],
      "show": "Where is the fire exit?",
      "why": "exit = বের হওয়ার পথ।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Keep the exit ___.",
      "answers": [
        "clear"
      ],
      "show": "clear",
      "why": "clear = ফাঁকা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "আগুনের অ্যালার্ম বাজছে। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Stop work and switch off the machine",
          "bn": "কাজ থামিয়ে মেশিন বন্ধ করুন"
        },
        {
          "en": "Leave your things",
          "bn": "নিজের জিনিস রেখে দিন"
        },
        {
          "en": "Walk to the nearest exit",
          "bn": "কাছের এক্সিটে হেঁটে যান"
        },
        {
          "en": "Go to the safe meeting place",
          "bn": "নিরাপদ জমায়েতের জায়গায় যান"
        }
      ],
      "why": "আপনার কারখানার জরুরি পরিকল্পনা মানুন। ঘরে ফেরত যাবেন না।"
    },
    {
      "ask": "এক্সিটের সামনে বাক্স জমে আছে। কী করবেন?",
      "steps": [
        {
          "en": "Do not leave it",
          "bn": "ফেলে রাখবেন না"
        },
        {
          "en": "Move the boxes if it is safe",
          "bn": "নিরাপদ হলে বাক্স সরান"
        },
        {
          "en": "Tell the supervisor",
          "bn": "সুপারভাইজারকে জানান"
        },
        {
          "en": "Keep the exit clear every day",
          "bn": "প্রতিদিন পথ ফাঁকা রাখুন"
        }
      ],
      "why": "Hesperian: তালা বা আটকে থাকা এক্সিটে আগুন মারাত্মক হয়ে ওঠে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "এক্সিটের সামনে বাক্স জমে আছে।",
      "options": [
        {
          "t": "I leave it. (ফেলে রাখি)",
          "ok": true
        },
        {
          "t": "I tell the supervisor. (জানাই)",
          "ok": false
        },
        {
          "t": "I move them if safe. (নিরাপদ হলে সরাই)",
          "ok": false
        }
      ],
      "why": "আটকানো এক্সিট বিপজ্জনক।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "অ্যালার্ম বাজছে, আপনার ব্যাগ ড্রয়ারে।",
      "options": [
        {
          "t": "I go back for my bag. (ব্যাগ আনতে ফিরি)",
          "ok": true
        },
        {
          "t": "I leave at once. (সঙ্গে সঙ্গে বের হই)",
          "ok": false
        },
        {
          "t": "I help others go out. (অন্যদের বের হতে সাহায্য করি)",
          "ok": false
        }
      ],
      "why": "ব্যাগের চেয়ে জীবন দামি।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "এক্সিটের দরজা তালা দেওয়া দেখলেন।",
      "options": [
        {
          "t": "I say nothing. (কিছু বলি না)",
          "ok": true
        },
        {
          "t": "I tell the supervisor at once. (সঙ্গে সঙ্গে জানাই)",
          "ok": false
        },
        {
          "t": "I ask why. (কারণ জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "তালা দেওয়া এক্সিট বিপদ ডেকে আনে।"
    }
  ],
  "speak": [
    0,
    1,
    3
  ],
  "dialogue": [
    {
      "boss": "Where is the nearest fire exit?",
      "bn": "কাছের ফায়ার এক্সিট কোথায়?",
      "choices": [
        {
          "stars": 3,
          "en": "It is there on the left, sir. I know it.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! জানেন।"
        },
        {
          "stars": 2,
          "en": "I think there.",
          "reply": "Show me.",
          "replyBn": "দেখাও।",
          "tip": "\"I think\" নয়।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Learn it now.",
          "replyBn": "এখনই শেখো।",
          "tip": "আজই জেনে নিন।"
        }
      ]
    },
    {
      "boss": "The alarm is ringing! What do you do?",
      "bn": "অ্যালার্ম বাজছে! তুমি কী করবে?",
      "choices": [
        {
          "stars": 3,
          "en": "I will switch off the machine and leave at once by the exit.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! ধাপে ধাপে।"
        },
        {
          "stars": 2,
          "en": "I will wait.",
          "reply": "No!",
          "replyBn": "না!",
          "tip": "অপেক্ষা নয়।"
        },
        {
          "stars": 1,
          "en": "I will take my bag.",
          "reply": "No. Leave it.",
          "replyBn": "না। রেখে দাও।",
          "tip": "জিনিস রেখে বের হোন।"
        }
      ]
    },
    {
      "boss": "Why is this door locked?",
      "bn": "এই দরজা তালা কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "I do not know, sir. It is an exit. Please unlock it.",
          "reply": "I will check.",
          "replyBn": "আমি দেখছি।",
          "tip": "দারুণ! বিপদ বুঝে জানালেন।"
        },
        {
          "stars": 2,
          "en": "Always locked.",
          "reply": "That is wrong.",
          "replyBn": "এটা ভুল।",
          "tip": "জানিয়ে দিন।"
        },
        {
          "stars": 1,
          "en": "Not my business.",
          "reply": "It is everyone's safety.",
          "replyBn": "এটা সবার নিরাপত্তা।",
          "tip": "জানানো সবার দায়িত্ব।"
        }
      ]
    },
    {
      "boss": "Is everyone out?",
      "bn": "সবাই কি বাইরে?",
      "choices": [
        {
          "stars": 3,
          "en": "I think my team is out, sir. I will count.",
          "reply": "Good. Count now.",
          "replyBn": "ভালো। এখনই গুনো।",
          "tip": "দারুণ! গুনে বলার কথা।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Are you sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "গুনে বলুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Check!",
          "replyBn": "দেখো!",
          "tip": "এখনই দেখুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "Hesperian: আটকে থাকা বা তালা দেওয়া এক্সিটে আগুন প্রাণঘাতী হয়।",
      "a": true,
      "why": "গার্মেন্টস আগুনের বড় কারণ।"
    },
    {
      "q": "অ্যালার্ম বাজলে ব্যাগ আনতে ফিরে যাওয়া ভালো।",
      "a": false,
      "why": "জীবন আগে।"
    },
    {
      "q": "এক্সিট ফাঁকা রাখা সবার দায়িত্ব।",
      "a": true,
      "why": "প্রতিদিন পথ ফাঁকা রাখুন।"
    },
    {
      "q": "\"Exit\" মানে বের হওয়ার পথ।",
      "a": true,
      "why": "exit = বের হওয়ার পথ।"
    },
    {
      "q": "আগুন লাগলে দৌড়ে ধাক্কা দিয়ে যাওয়া ভালো।",
      "a": false,
      "why": "দ্রুত হাঁটুন, ধাক্কা দেবেন না।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Where is the fire exit?",
        "bn": "আগুন লাগলে বের হওয়ার পথ কোথায়?"
      },
      {
        "en": "The exit is blocked.",
        "bn": "বের হওয়ার পথ আটকে আছে।"
      },
      {
        "en": "Where is the fire extinguisher?",
        "bn": "অগ্নিনির্বাপক কোথায়?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কারখানার জরুরি পরিকল্পনা ও ড্রিল সবার আগে। বিপদে সাহায্য ডাকুন।"
  },
  "next": {
    "title": "Stitch Quality & Measurements",
    "id": "gar-quality"
  }
};
