window.LESSON = {
  "id": "ac-plans",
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
    "নতুন এসি ও রেফ্রিজারেটর টেকনিশিয়ান",
    "দক্ষ এসি ও রেফ্রিজারেটর টেকনিশিয়ান",
    "ভরসার এসি ও রেফ্রিজারেটর টেকনিশিয়ান"
  ],
  "who": "এসি ও রেফ্রিজারেটর টেকনিশিয়ান",
  "title": "Work Orders, Faults & Customer Talk",
  "titleBn": "ওয়ার্ক অর্ডার, সমস্যা ও গ্রাহকের সাথে কথা",
  "scene": "O*NET: গ্রাহকের সাথে সমস্যা নিয়ে কথা বলা, ওয়ার্ক অর্ডারে সময়, মালপত্র ও সমস্যা লেখা। এই কাজে ৯৮% সময় মুখোমুখি কথা।",
  "hook": {
    "en": "What is the problem? When did it start?",
    "bn": "সমস্যা কী? কবে শুরু?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "What is the problem?",
      "bn": "সমস্যাটা কী?",
      "pr": "হোয়াট ইজ দ্য প্রবলেম?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "When did it start?",
      "bn": "কবে থেকে শুরু?",
      "pr": "হোয়েন ডিড ইট স্টার্ট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is there any noise?",
      "bn": "কোনো শব্দ হচ্ছে কি?",
      "pr": "ইজ দেয়ার এনি নয়েজ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will check it now.",
      "bn": "আমি এখনই দেখছি।",
      "pr": "আই উইল চেক ইট নাউ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need a new part.",
      "bn": "আমার একটা নতুন যন্ত্রাংশ লাগবে।",
      "pr": "আই নিড আ নিউ পার্ট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please sign the work order.",
      "bn": "দয়া করে ওয়ার্ক অর্ডারে সই করুন।",
      "pr": "প্লিজ সাইন দ্য ওয়ার্ক অর্ডার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "The AC is not cooling.",
      "bn": "এসি ঠান্ডা করছে না।",
      "pr": "দ্য এসি ইজ নট কুলিং।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "It started two days ago.",
      "bn": "দুই দিন আগে শুরু হয়েছে।",
      "pr": "ইট স্টার্টেড টু ডেইজ অ্যাগো।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "I will come back tomorrow with the part.",
      "bn": "আমি কাল যন্ত্রাংশ নিয়ে আসব।",
      "pr": "আই উইল কাম ব্যাক টুমরো উইথ দ্য পার্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Write the time and the fault on the order.",
      "bn": "অর্ডারে সময় ও সমস্যা লেখো।",
      "pr": "রাইট দ্য টাইম অ্যান্ড দ্য ফল্ট অন দ্য অর্ডার।"
    }
  ],
  "traps": [
    {
      "title": "Noise, Nose, Nice",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Noise",
          "note": "শব্দ",
          "say": "Noise"
        },
        {
          "en": "Nose",
          "note": "নাক",
          "say": "Nose"
        },
        {
          "en": "Nice",
          "note": "সুন্দর",
          "say": "Nice"
        }
      ],
      "tip": "\"noise\" মানে শব্দ।"
    },
    {
      "title": "Part, Park, Past",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Part",
          "note": "যন্ত্রাংশ",
          "say": "Part"
        },
        {
          "en": "Park",
          "note": "পার্ক",
          "say": "Park"
        },
        {
          "en": "Past",
          "note": "অতীত",
          "say": "Past"
        }
      ],
      "tip": "\"a part\" মানে যন্ত্রাংশ।"
    },
    {
      "title": "Fault, Fall, Fast",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Fault",
          "note": "ত্রুটি",
          "say": "Fault"
        },
        {
          "en": "Fall",
          "note": "পড়া",
          "say": "Fall"
        },
        {
          "en": "Fast",
          "note": "দ্রুত",
          "say": "Fast"
        }
      ],
      "tip": "\"a fault\" মানে ত্রুটি।"
    }
  ],
  "listening": [
    {
      "say": "The AC is not cooling.",
      "options": [
        {
          "t": "এসি ঠান্ডা করছে না",
          "ok": true
        },
        {
          "t": "এসি খুব ঠান্ডা",
          "ok": false
        },
        {
          "t": "এসি বন্ধ আছে",
          "ok": false
        }
      ],
      "why": "cooling মানে ঠান্ডা করা।"
    },
    {
      "say": "It started two days ago.",
      "options": [
        {
          "t": "দুই দিন আগে শুরু হয়েছে",
          "ok": true
        },
        {
          "t": "দুই দিন পরে হবে",
          "ok": false
        },
        {
          "t": "আজ শুরু",
          "ok": false
        }
      ],
      "why": "ago মানে আগে।"
    },
    {
      "say": "I will come back tomorrow with the part.",
      "options": [
        {
          "t": "আমি কাল যন্ত্রাংশ নিয়ে আসব",
          "ok": true
        },
        {
          "t": "আমি আর আসব না",
          "ok": false
        },
        {
          "t": "আমি আজ ফিরব",
          "ok": false
        }
      ],
      "why": "tomorrow মানে কাল।"
    },
    {
      "say": "Write the time and the fault on the order.",
      "options": [
        {
          "t": "অর্ডারে সময় ও সমস্যা লেখো",
          "ok": true
        },
        {
          "t": "অর্ডার ছিঁড়ে ফেলো",
          "ok": false
        },
        {
          "t": "কিছু লিখো না",
          "ok": false
        }
      ],
      "why": "write মানে লেখা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"সমস্যা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "problem"
      ],
      "show": "Problem",
      "why": "Problem = সমস্যা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "What is the problem?",
      "answers": [
        "what is the problem"
      ],
      "show": "What is the problem?",
      "why": "problem = সমস্যা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "I will come back ___.",
      "answers": [
        "tomorrow"
      ],
      "show": "tomorrow",
      "why": "tomorrow = কাল।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "গ্রাহকের বাড়ি গিয়ে কোন ক্রমে?",
      "steps": [
        {
          "en": "Greet the customer",
          "bn": "গ্রাহককে সালাম/হ্যালো বলুন"
        },
        {
          "en": "Ask about the problem",
          "bn": "সমস্যা জিজ্ঞেস করুন"
        },
        {
          "en": "Check the system",
          "bn": "সিস্টেম দেখুন"
        },
        {
          "en": "Write it on the order",
          "bn": "অর্ডারে লিখুন"
        }
      ],
      "why": "O*NET: গ্রাহকের সাথে কথা বলে সমস্যা বের করা।"
    },
    {
      "ask": "নতুন যন্ত্রাংশ লাগবে। গ্রাহককে কী বলবেন?",
      "steps": [
        {
          "en": "Say what is broken",
          "bn": "কী খারাপ বলুন"
        },
        {
          "en": "Say you need a new part",
          "bn": "নতুন যন্ত্রাংশ লাগবে বলুন"
        },
        {
          "en": "Say when you come back",
          "bn": "কবে ফিরবেন বলুন"
        },
        {
          "en": "Write it on the order",
          "bn": "অর্ডারে লিখুন"
        }
      ],
      "why": "স্পষ্ট বললে গ্রাহক খুশি।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "গ্রাহক সমস্যা বলছেন, আপনি না শুনে খুলতে চান।",
      "options": [
        {
          "t": "I open it. (খুলি)",
          "ok": true
        },
        {
          "t": "I listen first. (আগে শুনি)",
          "ok": false
        },
        {
          "t": "I ask questions. (প্রশ্ন করি)",
          "ok": false
        }
      ],
      "why": "গ্রাহকই সাহায্য করে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "যন্ত্রাংশ নেই, গ্রাহককে কিছু বলবেন না।",
      "options": [
        {
          "t": "I leave. (চলে যাই)",
          "ok": true
        },
        {
          "t": "I say I need a part. (যন্ত্রাংশ লাগবে বলি)",
          "ok": false
        },
        {
          "t": "I say when I return. (কবে ফিরব বলি)",
          "ok": false
        }
      ],
      "why": "না বলে গেলে গ্রাহক চিন্তায়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ওয়ার্ক অর্ডারে সময় লিখতে ভুলে গেছেন।",
      "options": [
        {
          "t": "I skip it. (বাদ দিই)",
          "ok": true
        },
        {
          "t": "I write it now. (এখনই লিখি)",
          "ok": false
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "O*NET: সময় ও মালপত্র লেখা কাজের অংশ।"
    }
  ],
  "speak": [
    0,
    1,
    3
  ],
  "dialogue": [
    {
      "boss": "The AC is not cooling.",
      "bn": "এসি ঠান্ডা করছে না।",
      "choices": [
        {
          "stars": 3,
          "en": "I understand, sir. When did it start?",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "OK.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Wait.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Is it broken?",
      "bn": "এটা কি নষ্ট?",
      "choices": [
        {
          "stars": 3,
          "en": "I need to check, sir. I will tell you soon.",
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
      "boss": "Can you fix it today?",
      "bn": "আজই ঠিক করতে পারবে?",
      "choices": [
        {
          "stars": 3,
          "en": "I need a new part, sir. I will come back tomorrow.",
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
          "en": "No.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Why is it making noise?",
      "bn": "শব্দ হচ্ছে কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "I will check it now, sir. I will explain.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Normal.",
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
    }
  ],
  "quiz": [
    {
      "q": "গ্রাহক কথা বলার সময় না শুনে কাজ শুরু করা ভালো।",
      "a": false,
      "why": "আগে শুনুন।"
    },
    {
      "q": "\"Fault\" মানে ত্রুটি।",
      "a": true,
      "why": "fault।"
    },
    {
      "q": "O*NET: ওয়ার্ক অর্ডারে সমস্যা ও সময় লেখা কাজের অংশ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "যন্ত্রাংশ না থাকলে গ্রাহককে জানানো উচিত।",
      "a": true,
      "why": "স্পষ্ট বলুন।"
    },
    {
      "q": "সব সময় চুপ থাকা ভালো।",
      "a": false,
      "why": "বলুন কী হচ্ছে।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "What is the problem?",
        "bn": "সমস্যাটা কী?"
      },
      {
        "en": "When did it start?",
        "bn": "কবে থেকে শুরু?"
      },
      {
        "en": "I need a new part.",
        "bn": "আমার একটা নতুন যন্ত্রাংশ লাগবে।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Installing Units, Brackets & Pipes",
    "id": "ac-install"
  }
};
