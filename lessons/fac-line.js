window.LESSON = {
  "id": "fac-line",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    2,
    4,
    6
  ],
  "ranks": [
    "নতুন অপারেটর",
    "দক্ষ অপারেটর",
    "ভরসার অপারেটর"
  ],
  "who": "মেশিন অপারেটর",
  "title": "Line Leader, Teamwork & Handover",
  "titleBn": "লাইন লিডার, টিমওয়ার্ক ও শিফট হস্তান্তর",
  "scene": "লাইনে সবাই একে অপরের ওপর নির্ভরশীল। নির্দেশ দোহরানো ও হস্তান্তরে স্পষ্ট বলা ভুল কমায়।",
  "hook": {
    "en": "Let me repeat. I will check each part.",
    "bn": "আমি দোহরাচ্ছি। আমি প্রতিটা যন্ত্রাংশ দেখব।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Let me repeat what you said.",
      "bn": "আপনি যা বললেন আমি দোহরাই।",
      "pr": "লেট মি রিপিট হোয়াট ইউ সেড।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I do not understand. Please show me.",
      "bn": "আমি বুঝিনি। দয়া করে দেখিয়ে দিন।",
      "pr": "আই ডু নট আন্ডারস্ট্যান্ড। প্লিজ শো মি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can you help me, please?",
      "bn": "আপনি কি আমাকে সাহায্য করতে পারেন?",
      "pr": "ক্যান ইউ হেল্প মি, প্লিজ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I am ready for the next job.",
      "bn": "আমি পরের কাজের জন্য তৈরি।",
      "pr": "আই অ্যাম রেডি ফর দ্য নেক্সট জব।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The last shift left ten boxes.",
      "bn": "আগের শিফট দশটা বাক্স রেখে গেছে।",
      "pr": "দ্য লাস্ট শিফট লেফট টেন বক্সেস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Thank you for your help.",
      "bn": "আপনার সাহায্যের জন্য ধন্যবাদ।",
      "pr": "থ্যাংক ইউ ফর ইওর হেল্প।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Come to the line quickly.",
      "bn": "তাড়াতাড়ি লাইনে এসো।",
      "pr": "কাম টু দ্য লাইন কুইকলি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Work with your team.",
      "bn": "দলের সাথে কাজ করো।",
      "pr": "ওয়ার্ক উইথ ইওর টিম।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell the next shift what you did.",
      "bn": "পরের শিফটকে বলো তুমি কী করেছ।",
      "pr": "টেল দ্য নেক্সট শিফট হোয়াট ইউ ডিড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Ask me if you have a question.",
      "bn": "প্রশ্ন থাকলে আমাকে জিজ্ঞেস করো।",
      "pr": "আস্ক মি ইফ ইউ হ্যাভ আ কোয়েশ্চন।"
    }
  ],
  "traps": [
    {
      "title": "Repeat, Report, Replace",
      "intro": "শুরুটা এক।",
      "items": [
        {
          "en": "Repeat",
          "note": "দোহরানো",
          "say": "Repeat"
        },
        {
          "en": "Report",
          "note": "রিপোর্ট করা",
          "say": "Report"
        },
        {
          "en": "Replace",
          "note": "বদলানো",
          "say": "Replace"
        }
      ],
      "tip": "\"Let me repeat\" মানে দোহরাই।"
    },
    {
      "title": "Team, Tin, Time",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Team",
          "note": "দল",
          "say": "Team"
        },
        {
          "en": "Tin",
          "note": "টিন",
          "say": "Tin"
        },
        {
          "en": "Time",
          "note": "সময়",
          "say": "Time"
        }
      ],
      "tip": "\"your team\" মানে তোমার দল।"
    },
    {
      "title": "Shift, Sheet, Ship",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Shift",
          "note": "কাজের পালা",
          "say": "Shift"
        },
        {
          "en": "Sheet",
          "note": "চাদর, কাগজ",
          "say": "Sheet"
        },
        {
          "en": "Ship",
          "note": "জাহাজ",
          "say": "Ship"
        }
      ],
      "tip": "\"next shift\" মানে পরের পালা।"
    }
  ],
  "listening": [
    {
      "say": "Come to the line quickly.",
      "options": [
        {
          "t": "তাড়াতাড়ি লাইনে এসো",
          "ok": true
        },
        {
          "t": "আস্তে লাইন থেকে যাও",
          "ok": false
        },
        {
          "t": "লাইন ভেঙে ফেলো",
          "ok": false
        }
      ],
      "why": "line মানে লাইন। quickly মানে তাড়াতাড়ি।"
    },
    {
      "say": "Work with your team.",
      "options": [
        {
          "t": "দলের সাথে কাজ করো",
          "ok": true
        },
        {
          "t": "একা কাজ করো",
          "ok": false
        },
        {
          "t": "কাজ বন্ধ করো",
          "ok": false
        }
      ],
      "why": "team মানে দল।"
    },
    {
      "say": "Tell the next shift what you did.",
      "options": [
        {
          "t": "পরের শিফটকে বলো তুমি কী করেছ",
          "ok": true
        },
        {
          "t": "কিছু বলো না",
          "ok": false
        },
        {
          "t": "পরের শিফট বাতিল",
          "ok": false
        }
      ],
      "why": "next shift মানে পরের শিফট।"
    },
    {
      "say": "Ask me if you have a question.",
      "options": [
        {
          "t": "প্রশ্ন থাকলে আমাকে জিজ্ঞেস করো",
          "ok": true
        },
        {
          "t": "প্রশ্ন করো না",
          "ok": false
        },
        {
          "t": "চুপ থাকো",
          "ok": false
        }
      ],
      "why": "question মানে প্রশ্ন।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"দল\" (ইংরেজিতে লিখুন)",
      "answers": [
        "team"
      ],
      "show": "Team",
      "why": "Team = দল।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Let me repeat what you said.",
      "answers": [
        "let me repeat what you said"
      ],
      "show": "Let me repeat what you said.",
      "why": "repeat = দোহরানো।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Tell the next ___ what you did.",
      "answers": [
        "shift"
      ],
      "show": "shift",
      "why": "shift = পালা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "লিডার নতুন কাজ দিলেন। কোন ক্রমে?",
      "steps": [
        {
          "en": "Listen carefully",
          "bn": "মন দিয়ে শুনুন"
        },
        {
          "en": "Repeat the instruction to confirm",
          "bn": "নির্দেশ দোহরে নিশ্চিত হন"
        },
        {
          "en": "Ask if you do not understand",
          "bn": "না বুঝলে জিজ্ঞেস করুন"
        },
        {
          "en": "Start the work",
          "bn": "কাজ শুরু করুন"
        }
      ],
      "why": "ILO ও দৈনিক স্টার: ভাষা না বুঝলে ক্ষতি হয়। দোহরালে ভুল কমে।"
    },
    {
      "ask": "শিফট বদল। কোন ক্রমে হস্তান্তর?",
      "steps": [
        {
          "en": "Tell what you finished",
          "bn": "কী শেষ করেছেন বলুন"
        },
        {
          "en": "Tell what is left",
          "bn": "কী বাকি বলুন"
        },
        {
          "en": "Tell about any machine problem",
          "bn": "মেশিনের সমস্যা বলুন"
        },
        {
          "en": "Say: Thank you",
          "bn": "বলুন: ধন্যবাদ"
        }
      ],
      "why": "স্পষ্ট হস্তান্তরে পরের শিফটের কাজ সহজ হয়।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "লিডার কিছু বললেন, বুঝতে পারেননি।",
      "options": [
        {
          "t": "I say yes. (হ্যাঁ বলি)",
          "ok": true
        },
        {
          "t": "I say: Please show me. (দেখাতে বলি)",
          "ok": false
        },
        {
          "t": "I repeat what I heard. (যা শুনেছি দোহরাই)",
          "ok": false
        }
      ],
      "why": "না বুঝে \"yes\" বললে ভুল হয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "শিফট শেষ, মেশিনে সমস্যা ছিল।",
      "options": [
        {
          "t": "I say nothing. (কিছু বলি না)",
          "ok": true
        },
        {
          "t": "I tell the next shift. (পরের শিফটকে বলি)",
          "ok": false
        },
        {
          "t": "I write it down. (লিখে রাখি)",
          "ok": false
        }
      ],
      "why": "না জানালে পরের জন বিপদে পড়ে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "সহকর্মী সাহায্য চাইছে, আপনার কাজ আছে।",
      "options": [
        {
          "t": "I ignore him. (অগ্রাহ্য করি)",
          "ok": true
        },
        {
          "t": "I say: Wait a minute. (এক মিনিট বলি)",
          "ok": false
        },
        {
          "t": "I ask the leader. (লিডারকে জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "টিমে সবাই সাহায্য করে।"
    }
  ],
  "speak": [
    0,
    1,
    4
  ],
  "dialogue": [
    {
      "boss": "Do you understand the new job?",
      "bn": "নতুন কাজটা বুঝেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Let me repeat, sir. I will check each part and put the bad ones in the red box.",
          "reply": "Correct.",
          "replyBn": "ঠিক।",
          "tip": "দারুণ! দোহরে নিশ্চিত হলেন।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Tell me.",
          "replyBn": "বলো।",
          "tip": "দোহরে বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Why not?",
          "replyBn": "কেন না?",
          "tip": "\"Please show me\" বলুন।"
        }
      ]
    },
    {
      "boss": "Where is your helper?",
      "bn": "তোমার সহযোগী কোথায়?",
      "choices": [
        {
          "stars": 3,
          "en": "He is at the next station, sir. I will call him.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! জায়গা ও কাজ।"
        },
        {
          "stars": 2,
          "en": "I don't know.",
          "reply": "Find him.",
          "replyBn": "খুঁজে আনো।",
          "tip": "খুঁজে বলুন।"
        },
        {
          "stars": 1,
          "en": "Not my job.",
          "reply": "It is your team.",
          "replyBn": "এটা তোমার দল।",
          "tip": "দলের কাজ।"
        }
      ]
    },
    {
      "boss": "What did the last shift do?",
      "bn": "আগের শিফট কী করেছে?",
      "choices": [
        {
          "stars": 3,
          "en": "They finished two hundred parts and left ten boxes, sir.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ! স্পষ্ট হস্তান্তর।"
        },
        {
          "stars": 2,
          "en": "Some parts.",
          "reply": "How many?",
          "replyBn": "কয়টা?",
          "tip": "সংখ্যা বলুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Please check.",
          "replyBn": "দেখো।",
          "tip": "জিজ্ঞেস করে জানুন।"
        }
      ]
    },
    {
      "boss": "Do you have a question?",
      "bn": "তোমার কি কোনো প্রশ্ন আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Where is the green box?",
          "reply": "Over there.",
          "replyBn": "ওখানে।",
          "tip": "দারুণ! দরকারি প্রশ্ন।"
        },
        {
          "stars": 2,
          "en": "No.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "প্রশ্ন থাকলে করুন।"
        },
        {
          "stars": 1,
          "en": "Many.",
          "reply": "One by one.",
          "replyBn": "একে একে।",
          "tip": "একটা একটা করে জিজ্ঞেস করুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "নির্দেশ দোহরে নিলে ভুল কমে।",
      "a": true,
      "why": "ইংরেজি না বুঝলে এটা বড় সুরক্ষা।"
    },
    {
      "q": "না বুঝলে \"yes\" বলা ভালো।",
      "a": false,
      "why": "আবার বলতে বলুন।"
    },
    {
      "q": "শিফট বদলের সময় মেশিনের সমস্যা জানানো উচিত।",
      "a": true,
      "why": "পরের শিফটের নিরাপত্তার জন্য।"
    },
    {
      "q": "\"Team\" মানে দল।",
      "a": true,
      "why": "team = দল।"
    },
    {
      "q": "ILO: ভাষা দক্ষতা কর্মীর দরকষাকষি ও অধিকার বোঝার ক্ষমতা বাড়ায়।",
      "a": true,
      "why": "ILO।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Let me repeat what you said.",
        "bn": "আপনি যা বললেন আমি দোহরাই।"
      },
      {
        "en": "Can you help me, please?",
        "bn": "আপনি কি আমাকে সাহায্য করতে পারেন?"
      },
      {
        "en": "I do not understand. Please show me.",
        "bn": "আমি বুঝিনি। দয়া করে দেখিয়ে দিন।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কারখানার নিয়ম ও লাইন লিডারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Shifts, Overtime & Pay",
    "id": "fac-shift"
  }
};
