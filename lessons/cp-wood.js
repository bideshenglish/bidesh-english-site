window.LESSON = {
  "id": "cp-wood",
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
    "নতুন কার্পেন্টার",
    "দক্ষ কার্পেন্টার",
    "ভরসার কার্পেন্টার"
  ],
  "who": "কার্পেন্টার",
  "title": "Wood, Boards & Hand Tools",
  "titleBn": "কাঠ, তক্তা ও হাতের যন্ত্র",
  "scene": "কাঠের ধরন, তক্তা, হাতুড়ি, করাত, বাটালি। নাম জানলে ফোরম্যানের নির্দেশ ঠিক বুঝবেন।",
  "hook": {
    "en": "Bring the hammer and two long boards.",
    "bn": "হাতুড়ি আর দুটো লম্বা তক্তা আনো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Please give me the hammer.",
      "bn": "আমাকে হাতুড়িটা দিন, প্লিজ।",
      "pr": "প্লিজ গিভ মি দ্য হ্যামার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the hand saw?",
      "bn": "হাতের করাত কোথায়?",
      "pr": "হোয়ার ইজ দ্য হ্যান্ড সো?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need two boards and one plank.",
      "bn": "আমার দুটো তক্তা ও একটা মোটা তক্তা লাগবে।",
      "pr": "আই নিড টু বোর্ডস অ্যান্ড ওয়ান প্ল্যাঙ্ক।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Which wood is this?",
      "bn": "এটা কোন কাঠ?",
      "pr": "হুইচ উড ইজ দিস?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please bring the chisel and the pencil.",
      "bn": "বাটালি আর পেনসিল আনুন, প্লিজ।",
      "pr": "প্লিজ ব্রিং দ্য চিজেল অ্যান্ড দ্য পেনসিল।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "This board is cracked.",
      "bn": "এই তক্তা ফাটা।",
      "pr": "দিস বোর্ড ইজ ক্র্যাক্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Bring the long boards here.",
      "bn": "লম্বা তক্তাগুলো এখানে আনো।",
      "pr": "ব্রিং দ্য লং বোর্ডস হিয়ার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Use dry wood for the door.",
      "bn": "দরজার জন্য শুকনো কাঠ ব্যবহার করো।",
      "pr": "ইউজ ড্রাই উড ফর দ্য ডোর।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not use cracked wood.",
      "bn": "ফাটা কাঠ ব্যবহার করো না।",
      "pr": "ডু নট ইউজ ক্র্যাক্ট উড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Keep the tools sharp and put them back.",
      "bn": "যন্ত্র ধারালো রাখো ও ফিরিয়ে রাখো।",
      "pr": "কিপ দ্য টুলস শার্প অ্যান্ড পুট দেম ব্যাক।"
    }
  ],
  "traps": [
    {
      "title": "Board, Bored, Bird",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Board",
          "note": "তক্তা",
          "say": "Board"
        },
        {
          "en": "Bored",
          "note": "বিরক্ত",
          "say": "Bored"
        },
        {
          "en": "Bird",
          "note": "পাখি",
          "say": "Bird"
        }
      ],
      "tip": "\"a board\" মানে তক্তা।"
    },
    {
      "title": "Saw, Sore, Sew",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Saw",
          "note": "করাত",
          "say": "Saw"
        },
        {
          "en": "Sore",
          "note": "ব্যথা",
          "say": "Sore"
        },
        {
          "en": "Sew",
          "note": "সেলাই",
          "say": "Sew"
        }
      ],
      "tip": "\"a saw\" মানে করাত।"
    },
    {
      "title": "Chisel, Chicken, Kitchen",
      "intro": "শুরুটা কাছাকাছি।",
      "items": [
        {
          "en": "Chisel",
          "note": "বাটালি",
          "say": "Chisel"
        },
        {
          "en": "Chicken",
          "note": "মুরগি",
          "say": "Chicken"
        },
        {
          "en": "Kitchen",
          "note": "রান্নাঘর",
          "say": "Kitchen"
        }
      ],
      "tip": "\"chisel\" কাঠ কাটার বাটালি।"
    }
  ],
  "listening": [
    {
      "say": "Bring the long boards here.",
      "options": [
        {
          "t": "লম্বা তক্তাগুলো এখানে আনো",
          "ok": true
        },
        {
          "t": "তক্তা ফেলে দাও",
          "ok": false
        },
        {
          "t": "তক্তা কেটে ফেলো",
          "ok": false
        }
      ],
      "why": "bring মানে আনা।"
    },
    {
      "say": "Use dry wood for the door.",
      "options": [
        {
          "t": "দরজার জন্য শুকনো কাঠ ব্যবহার করো",
          "ok": true
        },
        {
          "t": "ভেজা কাঠ ব্যবহার করো",
          "ok": false
        },
        {
          "t": "কাঠ ফেলে দাও",
          "ok": false
        }
      ],
      "why": "dry মানে শুকনো।"
    },
    {
      "say": "Do not use cracked wood.",
      "options": [
        {
          "t": "ফাটা কাঠ ব্যবহার করো না",
          "ok": true
        },
        {
          "t": "ফাটা কাঠ ব্যবহার করো",
          "ok": false
        },
        {
          "t": "কাঠ কিনে আনো",
          "ok": false
        }
      ],
      "why": "do not মানে করো না।"
    },
    {
      "say": "Keep the tools sharp and put them back.",
      "options": [
        {
          "t": "যন্ত্র ধারালো রাখো ও ফিরিয়ে রাখো",
          "ok": true
        },
        {
          "t": "যন্ত্র ভোঁতা রাখো",
          "ok": false
        },
        {
          "t": "যন্ত্র ছড়িয়ে রাখো",
          "ok": false
        }
      ],
      "why": "sharp মানে ধারালো।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"হাতুড়ি\" (ইংরেজিতে লিখুন)",
      "answers": [
        "hammer"
      ],
      "show": "Hammer",
      "why": "Hammer = হাতুড়ি।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Where is the hand saw?",
      "answers": [
        "where is the hand saw"
      ],
      "show": "Where is the hand saw?",
      "why": "saw = করাত।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "This board is ___.",
      "answers": [
        "cracked"
      ],
      "show": "cracked",
      "why": "cracked = ফাটা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "কাজের আগে যন্ত্র ও কাঠ কোন ক্রমে দেখবেন?",
      "steps": [
        {
          "en": "Look at the tools",
          "bn": "যন্ত্র দেখুন"
        },
        {
          "en": "Check the saw and the chisel are sharp",
          "bn": "করাত ও বাটালি ধারালো কি না দেখুন"
        },
        {
          "en": "Check the boards for cracks",
          "bn": "তক্তায় ফাটল আছে কি না দেখুন"
        },
        {
          "en": "Tell the foreman what is missing",
          "bn": "ফোরম্যানকে কী কম আছে জানান"
        }
      ],
      "why": "আগে দেখে নিলে কাজ থামে না।"
    },
    {
      "ask": "একটা তক্তা ফাটা পেলেন। কী করবেন?",
      "steps": [
        {
          "en": "Do not use it",
          "bn": "ব্যবহার করবেন না"
        },
        {
          "en": "Say: This board is cracked",
          "bn": "বলুন: এই তক্তা ফাটা"
        },
        {
          "en": "Put it aside",
          "bn": "আলাদা রাখুন"
        },
        {
          "en": "Take another",
          "bn": "আরেকটা নিন"
        }
      ],
      "why": "ফাটা কাঠ কাজে ভেঙে যেতে পারে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "তক্তা ফাটা, কাজ জরুরি।",
      "options": [
        {
          "t": "I use it. (ব্যবহার করি)",
          "ok": true
        },
        {
          "t": "I put it aside and take another. (আলাদা রেখে আরেকটা নিই)",
          "ok": false
        },
        {
          "t": "I tell the foreman. (ফোরম্যানকে জানাই)",
          "ok": false
        }
      ],
      "why": "ফাটা কাঠ ভেঙে আঘাত করতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "বাটালি ভোঁতা, জোর করে কাঠ কাটতে চান।",
      "options": [
        {
          "t": "I push hard. (জোরে চাপ দিই)",
          "ok": true
        },
        {
          "t": "I ask for a sharp one. (ধারালো চাই)",
          "ok": false
        },
        {
          "t": "I sharpen it. (ধার দিই)",
          "ok": false
        }
      ],
      "why": "ভোঁতা যন্ত্র হাত ফসকে আঘাত করে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "কাঠের নাম বুঝলেন না।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I ask: Which wood is this? (জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I ask him to show me. (দেখাতে বলি)",
          "ok": false
        }
      ],
      "why": "ভুল কাঠে কাজ নষ্ট।"
    }
  ],
  "speak": [
    0,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "Bring me the hammer.",
      "bn": "হাতুড়িটা আনো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Here is the hammer.",
          "reply": "Thanks.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Which one?",
          "reply": "The big one.",
          "replyBn": "বড়টা।",
          "tip": "জিজ্ঞেস করা ভালো।"
        },
        {
          "stars": 1,
          "en": "Don't know.",
          "reply": "It is there.",
          "replyBn": "ওটা ওখানে।",
          "tip": "জানতে চেষ্টা করুন।"
        }
      ]
    },
    {
      "boss": "Is this board okay?",
      "bn": "এই তক্তা কি ঠিক আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. It is cracked. I will not use it.",
          "reply": "Good. Take another.",
          "replyBn": "ভালো। আরেকটা নাও।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I think so.",
          "reply": "Check again.",
          "replyBn": "আবার দেখো।",
          "tip": "আন্দাজ নয়।"
        },
        {
          "stars": 1,
          "en": "Yes.",
          "reply": "Sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "না দেখে বলবেন না।"
        }
      ]
    },
    {
      "boss": "Which wood is this?",
      "bn": "এটা কোন কাঠ?",
      "choices": [
        {
          "stars": 3,
          "en": "I will check, sir. I do not want to guess.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Hard wood.",
          "reply": "Sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "নিশ্চিত হয়ে বলুন।"
        },
        {
          "stars": 1,
          "en": "No idea.",
          "reply": "Find out.",
          "replyBn": "জেনে নাও।",
          "tip": "জানতে চেষ্টা করুন।"
        }
      ]
    },
    {
      "boss": "Put the tools back.",
      "bn": "যন্ত্রগুলো ফিরিয়ে রাখো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will put them back in the box.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Later.",
          "reply": "Now.",
          "replyBn": "এখনই।",
          "tip": "এখনই করুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Why not?",
          "replyBn": "কেন না?",
          "tip": "ভদ্রভাবে কারণ বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "ফাটা তক্তা ব্যবহার করা ঠিক।",
      "a": false,
      "why": "আলাদা রাখুন।"
    },
    {
      "q": "\"Saw\" মানে করাত।",
      "a": true,
      "why": "saw = করাত।"
    },
    {
      "q": "ভোঁতা যন্ত্রে জোরে চাপ দেওয়া নিরাপদ।",
      "a": false,
      "why": "ধারালো চান।"
    },
    {
      "q": "কাঠের নাম না জানলে আন্দাজ করা ভালো।",
      "a": false,
      "why": "জিজ্ঞেস করুন।"
    },
    {
      "q": "\"Board\" মানে তক্তা।",
      "a": true,
      "why": "board = তক্তা।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Please give me the hammer.",
        "bn": "আমাকে হাতুড়িটা দিন, প্লিজ।"
      },
      {
        "en": "I need two boards and one plank.",
        "bn": "আমার দুটো তক্তা ও একটা মোটা তক্তা লাগবে।"
      },
      {
        "en": "This board is cracked.",
        "bn": "এই তক্তা ফাটা।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Plans, Measuring & Marking",
    "id": "cp-plans"
  }
};
