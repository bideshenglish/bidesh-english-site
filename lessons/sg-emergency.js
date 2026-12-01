window.LESSON = {
  "id": "sg-emergency",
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
    "নতুন গার্ড",
    "দক্ষ গার্ড",
    "ভরসার গার্ড"
  ],
  "who": "সেফটি গার্ড",
  "title": "Emergencies: Fire, Injury & Calling Help",
  "titleBn": "জরুরি অবস্থা: আগুন, আঘাত ও সাহায্য ডাকা",
  "scene": "আগুন বা কেউ আহত হলে দ্রুত, পরিষ্কার বলা জরুরি। আপনার কাজ মানুষকে সরানো ও সাহায্য ডাকা।",
  "hook": {
    "en": "Fire! Everyone out! Use the stairs!",
    "bn": "আগুন! সবাই বের হন! সিঁড়ি ব্যবহার করুন!"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Fire! Please leave the building now!",
      "bn": "আগুন! এখনই ভবন ছেড়ে বের হন!",
      "pr": "ফায়ার! প্লিজ লিভ দ্য বিল্ডিং নাউ!"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Use the stairs. Do not use the lift.",
      "bn": "সিঁড়ি ব্যবহার করুন। লিফট নয়।",
      "pr": "ইউজ দ্য স্টেয়ার্স। ডু নট ইউজ দ্য লিফট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The exit is this way.",
      "bn": "বের হওয়ার পথ এদিকে।",
      "pr": "দি এক্সিট ইজ দিস ওয়ে।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please stay calm and walk.",
      "bn": "দয়া করে শান্ত থাকুন ও হেঁটে যান।",
      "pr": "প্লিজ স্টে কাম অ্যান্ড ওয়াক।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Someone is hurt. We need help.",
      "bn": "কেউ আহত। আমাদের সাহায্য দরকার।",
      "pr": "সামওয়ান ইজ হার্ট। উই নিড হেল্প।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please call an ambulance.",
      "bn": "দয়া করে অ্যাম্বুলেন্স ডাকুন।",
      "pr": "প্লিজ কল অ্যান অ্যাম্বুলেন্স।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Where is the fire?",
      "bn": "আগুন কোথায়?",
      "pr": "হোয়ার ইজ দ্য ফায়ার?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Is everyone out?",
      "bn": "সবাই কি বেরিয়েছে?",
      "pr": "ইজ এভরিওয়ান আউট?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Stay outside. Do not go back in.",
      "bn": "বাইরে থাকো। ভেতরে ফিরে যেও না।",
      "pr": "স্টে আউটসাইড। ডু নট গো ব্যাক ইন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "The fire truck is here.",
      "bn": "দমকল গাড়ি এসেছে।",
      "pr": "দ্য ফায়ার ট্রাক ইজ হিয়ার।"
    }
  ],
  "traps": [
    {
      "title": "Fire, Fair, Fear",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Fire",
          "note": "আগুন",
          "say": "Fire"
        },
        {
          "en": "Fair",
          "note": "মেলা, ন্যায্য",
          "say": "Fair"
        },
        {
          "en": "Fear",
          "note": "ভয়",
          "say": "Fear"
        }
      ],
      "tip": "\"Fire!\" মানে আগুন!"
    },
    {
      "title": "Hurt, Heart, Hat",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Hurt",
          "note": "আহত, ব্যথা",
          "say": "Hurt"
        },
        {
          "en": "Heart",
          "note": "হৃদয়",
          "say": "Heart"
        },
        {
          "en": "Hat",
          "note": "টুপি",
          "say": "Hat"
        }
      ],
      "tip": "\"Someone is hurt\" মানে কেউ আহত।"
    },
    {
      "title": "Stairs, Stars, Stares",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Stairs",
          "note": "সিঁড়ি",
          "say": "Stairs"
        },
        {
          "en": "Stars",
          "note": "তারা",
          "say": "Stars"
        },
        {
          "en": "Stares",
          "note": "তাকানো",
          "say": "Stares"
        }
      ],
      "tip": "\"the stairs\" মানে সিঁড়ি।"
    }
  ],
  "listening": [
    {
      "say": "Where is the fire?",
      "options": [
        {
          "t": "আগুন কোথায়",
          "ok": true
        },
        {
          "t": "আগুন নেই",
          "ok": false
        },
        {
          "t": "আগুন নিভেছে",
          "ok": false
        }
      ],
      "why": "where মানে কোথায়।"
    },
    {
      "say": "Is everyone out?",
      "options": [
        {
          "t": "সবাই কি বেরিয়েছে",
          "ok": true
        },
        {
          "t": "সবাই কি ভেতরে",
          "ok": false
        },
        {
          "t": "কেউ কি আছে",
          "ok": false
        }
      ],
      "why": "out মানে বাইরে।"
    },
    {
      "say": "Stay outside. Do not go back in.",
      "options": [
        {
          "t": "বাইরে থাকো। ভেতরে ফিরে যেও না",
          "ok": true
        },
        {
          "t": "ভেতরে যাও",
          "ok": false
        },
        {
          "t": "দৌড়াও",
          "ok": false
        }
      ],
      "why": "do not মানে করো না।"
    },
    {
      "say": "The fire truck is here.",
      "options": [
        {
          "t": "দমকল গাড়ি এসেছে",
          "ok": true
        },
        {
          "t": "দমকল গাড়ি যায়নি",
          "ok": false
        },
        {
          "t": "আগুন নেই",
          "ok": false
        }
      ],
      "why": "truck মানে ট্রাক বা গাড়ি।"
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
      "say": "Use the stairs.",
      "answers": [
        "use the stairs"
      ],
      "show": "Use the stairs.",
      "why": "stairs = সিঁড়ি।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Please call an ___.",
      "answers": [
        "ambulance"
      ],
      "show": "ambulance",
      "why": "ambulance = অ্যাম্বুলেন্স।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "ভবনে আগুন লেগেছে। আপনার প্রথম কাজ কোন ক্রমে?",
      "steps": [
        {
          "en": "Raise the alarm and shout: Fire!",
          "bn": "অ্যালার্ম বাজান ও বলুন: আগুন!"
        },
        {
          "en": "Help people leave by the exit",
          "bn": "মানুষকে বের হতে সাহায্য করুন"
        },
        {
          "en": "Call for help (fire service)",
          "bn": "সাহায্য ডাকুন (দমকল)"
        },
        {
          "en": "Count people outside and tell the firefighters",
          "bn": "বাইরে লোক গুনুন ও দমকলকে জানান"
        }
      ],
      "why": "নিজে আগুন নেভাতে ঢুকবেন না। মানুষকে বের করুন ও সাহায্য ডাকুন।"
    },
    {
      "ask": "কেউ পড়ে গিয়ে আহত। কী করবেন?",
      "steps": [
        {
          "en": "Check the area is safe",
          "bn": "জায়গা নিরাপদ কি না দেখুন"
        },
        {
          "en": "Say: Stay still. Help is coming.",
          "bn": "বলুন: নড়বেন না। সাহায্য আসছে"
        },
        {
          "en": "Call for an ambulance",
          "bn": "অ্যাম্বুলেন্স ডাকুন"
        },
        {
          "en": "Stay with the person",
          "bn": "ব্যক্তির সাথে থাকুন"
        }
      ],
      "why": "আপনি ডাক্তার নন। সাহায্য ডাকুন ও সাথে থাকুন।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "আগুন লেগেছে, লিফট কাছেই।",
      "options": [
        {
          "t": "I use the lift. (লিফট ব্যবহার করি)",
          "ok": true
        },
        {
          "t": "I use the stairs. (সিঁড়ি ব্যবহার করি)",
          "ok": false
        },
        {
          "t": "I tell others to use the stairs. (অন্যদের সিঁড়ি দেখাই)",
          "ok": false
        }
      ],
      "why": "আগুনে লিফট বিপজ্জনক।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "আগুনে ভেতরে একটা ব্যাগ রয়ে গেছে।",
      "options": [
        {
          "t": "I go back for it. (ফিরে যাই)",
          "ok": true
        },
        {
          "t": "I stay outside. (বাইরে থাকি)",
          "ok": false
        },
        {
          "t": "I tell the firefighters. (দমকলকে জানাই)",
          "ok": false
        }
      ],
      "why": "জীবন আগে, জিনিস নয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "একজন আহত, আপনি ঘাবড়ে গেছেন।",
      "options": [
        {
          "t": "I run away. (পালাই)",
          "ok": true
        },
        {
          "t": "I call for help and stay with him. (সাহায্য ডেকে পাশে থাকি)",
          "ok": false
        },
        {
          "t": "I stay calm. (শান্ত থাকি)",
          "ok": false
        }
      ],
      "why": "সাহায্য ডাকাই প্রথম কাজ।"
    }
  ],
  "speak": [
    0,
    2,
    4
  ],
  "dialogue": [
    {
      "boss": "Where is the fire?",
      "bn": "আগুন কোথায়? (সুপারভাইজার জিজ্ঞেস করছেন)",
      "choices": [
        {
          "stars": 3,
          "en": "On the second floor, sir. I called the fire service. People are leaving by the stairs.",
          "reply": "Good work.",
          "replyBn": "ভালো কাজ।",
          "tip": "দারুণ! কোথায়, কী করেছেন।"
        },
        {
          "stars": 2,
          "en": "Upstairs.",
          "reply": "Which floor?",
          "replyBn": "কোন তলা?",
          "tip": "তলা বলুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Check!",
          "replyBn": "দেখো!",
          "tip": "দেখে জানান।"
        }
      ]
    },
    {
      "boss": "Is everyone out of the building?",
      "bn": "সবাই কি ভবন থেকে বেরিয়েছে?",
      "choices": [
        {
          "stars": 3,
          "en": "I think so, sir. I am checking. Please stay outside.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! সৎ ও পরিষ্কার।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "না দেখে বলবেন না।"
        },
        {
          "stars": 1,
          "en": "No idea.",
          "reply": "Check now.",
          "replyBn": "এখনই দেখো।",
          "tip": "দেখে জানান।"
        }
      ]
    },
    {
      "boss": "Somebody fell. What happened?",
      "bn": "কেউ পড়ে গেছেন। কী হয়েছে?",
      "choices": [
        {
          "stars": 3,
          "en": "A man is hurt, sir. I called an ambulance. I am staying with him.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! পরিষ্কার ও দ্রুত।"
        },
        {
          "stars": 2,
          "en": "He is hurt.",
          "reply": "Where?",
          "replyBn": "কোথায়?",
          "tip": "কোথায় বলুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Go and see.",
          "replyBn": "গিয়ে দেখো।",
          "tip": "দেখে জানান।"
        }
      ]
    },
    {
      "boss": "Can I go back inside for my laptop?",
      "bn": "আমি কি ল্যাপটপ আনতে ভেতরে যেতে পারি?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. Please stay outside. It is not safe.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! নিরাপত্তা আগে।"
        },
        {
          "stars": 2,
          "en": "Wait.",
          "reply": "Please.",
          "replyBn": "প্লিজ।",
          "tip": "কারণ বলুন।"
        },
        {
          "stars": 1,
          "en": "Go.",
          "reply": "Thanks.",
          "replyBn": "ধন্যবাদ।",
          "tip": "বিপদে ঢুকতে দেবেন না।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "আগুনে লিফট ব্যবহার করা ভালো।",
      "a": false,
      "why": "সিঁড়ি ব্যবহার করুন।"
    },
    {
      "q": "জিনিস আনতে আগুনে ভবনে ফিরে যাওয়া ঠিক।",
      "a": false,
      "why": "জীবন আগে।"
    },
    {
      "q": "\"Fire!\" মানে আগুন!",
      "a": true,
      "why": "fire = আগুন।"
    },
    {
      "q": "আহত কাউকে দেখলে সাহায্য ডেকে পাশে থাকা ভালো।",
      "a": true,
      "why": "আপনার কাজ সাহায্য ডাকা।"
    },
    {
      "q": "Garda: জরুরি অবস্থায় সাড়া দেওয়া গার্ডের কাজ।",
      "a": true,
      "why": "সূত্র: Garda।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Fire! Please leave the building now!",
        "bn": "আগুন! এখনই ভবন ছেড়ে বের হন!"
      },
      {
        "en": "Use the stairs.",
        "bn": "সিঁড়ি ব্যবহার করুন।"
      },
      {
        "en": "Someone is hurt. We need help.",
        "bn": "কেউ আহত। আমাদের সাহায্য দরকার।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের জরুরি নিয়ম, অ্যালার্ম ও প্রশিক্ষণ সবার আগে। জরুরি নম্বর দেশভেদে আলাদা, তাই সাইটের নম্বর শিখে নিন।"
  },
  "next": {
    "title": "Reports, Handover & Pay",
    "id": "sg-report"
  }
};
