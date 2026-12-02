window.LESSON = {
  "id": "el-team",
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
    "নতুন ইলেকট্রিশিয়ান",
    "দক্ষ ইলেকট্রিশিয়ান",
    "ভরসার ইলেকট্রিশিয়ান"
  ],
  "who": "ইলেকট্রিশিয়ান",
  "title": "Team, Supervisor, Hours & Pay",
  "titleBn": "টিম, সুপারভাইজার, কাজের সময় ও বেতন",
  "scene": "দলে কাজ, নির্দেশ বুঝে নেওয়া, ঘণ্টা ও বেতন জেনে নেওয়া। না বুঝে \"yes\" বলবেন না।",
  "hook": {
    "en": "Do not do electrical work alone if you are not qualified.",
    "bn": "যোগ্য না হলে একা বিদ্যুতের কাজ করবেন না।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "I do not understand. Please show me.",
      "bn": "আমি বুঝিনি। দয়া করে দেখিয়ে দিন।",
      "pr": "আই ডু নট আন্ডারস্ট্যান্ড। প্লিজ শো মি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I am not trained for this job.",
      "bn": "এই কাজের প্রশিক্ষণ আমার নেই।",
      "pr": "আই অ্যাম নট ট্রেইন্ড ফর দিস জব।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need a qualified electrician.",
      "bn": "একজন যোগ্য ইলেকট্রিশিয়ান দরকার।",
      "pr": "আই নিড আ কোয়ালিফাইড ইলেকট্রিশিয়ান।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "What time does my shift start and finish?",
      "bn": "আমার শিফট কটায় শুরু ও শেষ?",
      "pr": "হোয়াট টাইম ডাজ মাই শিফট স্টার্ট অ্যান্ড ফিনিশ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is overtime paid?",
      "bn": "ওভারটাইমে কি আলাদা বেতন আছে?",
      "pr": "ইজ ওভারটাইম পেইড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "When is payday?",
      "bn": "বেতনের দিন কবে?",
      "pr": "হোয়েন ইজ পেডে?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Work with a partner on this job.",
      "bn": "এই কাজে একজন সঙ্গী নিয়ে কাজ করো।",
      "pr": "ওয়ার্ক উইথ আ পার্টনার অন দিস জব।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell me before you start.",
      "bn": "শুরুর আগে আমাকে বলো।",
      "pr": "টেল মি বিফোর ইউ স্টার্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell me if you have a problem.",
      "bn": "সমস্যা হলে আমাকে বলো।",
      "pr": "টেল মি ইফ ইউ হ্যাভ আ প্রবলেম।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wear your safety shoes and helmet.",
      "bn": "সেফটি জুতা ও হেলমেট পরো।",
      "pr": "ওয়্যার ইওর সেফটি শুজ অ্যান্ড হেলমেট।"
    }
  ],
  "traps": [
    {
      "title": "Qualified, Quality, Quantity",
      "intro": "শুরুটা কাছাকাছি।",
      "items": [
        {
          "en": "Qualified",
          "note": "যোগ্য",
          "say": "Qualified"
        },
        {
          "en": "Quality",
          "note": "মান",
          "say": "Quality"
        },
        {
          "en": "Quantity",
          "note": "পরিমাণ",
          "say": "Quantity"
        }
      ],
      "tip": "\"qualified\" মানে যোগ্য বা সনদপ্রাপ্ত।"
    },
    {
      "title": "Partner, Pardon, Parent",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Partner",
          "note": "সঙ্গী",
          "say": "Partner"
        },
        {
          "en": "Pardon",
          "note": "ক্ষমা",
          "say": "Pardon"
        },
        {
          "en": "Parent",
          "note": "মা বা বাবা",
          "say": "Parent"
        }
      ],
      "tip": "\"partner\" মানে কাজের সঙ্গী।"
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
      "tip": "\"shift\" মানে কাজের পালা।"
    }
  ],
  "listening": [
    {
      "say": "Work with a partner on this job.",
      "options": [
        {
          "t": "এই কাজে একজন সঙ্গী নিয়ে কাজ করো",
          "ok": true
        },
        {
          "t": "একা কাজ করো",
          "ok": false
        },
        {
          "t": "কাজ ফেলে যাও",
          "ok": false
        }
      ],
      "why": "partner মানে সঙ্গী।"
    },
    {
      "say": "Tell me before you start.",
      "options": [
        {
          "t": "শুরুর আগে আমাকে বলো",
          "ok": true
        },
        {
          "t": "শুরু করে বলো",
          "ok": false
        },
        {
          "t": "আমাকে বলো না",
          "ok": false
        }
      ],
      "why": "before মানে আগে।"
    },
    {
      "say": "Tell me if you have a problem.",
      "options": [
        {
          "t": "সমস্যা হলে আমাকে বলো",
          "ok": true
        },
        {
          "t": "সমস্যা লুকাও",
          "ok": false
        },
        {
          "t": "সমস্যা ভুলে যাও",
          "ok": false
        }
      ],
      "why": "problem মানে সমস্যা।"
    },
    {
      "say": "Wear your safety shoes and helmet.",
      "options": [
        {
          "t": "সেফটি জুতা ও হেলমেট পরো",
          "ok": true
        },
        {
          "t": "জুতা খুলে ফেলো",
          "ok": false
        },
        {
          "t": "হেলমেট ফেলে দাও",
          "ok": false
        }
      ],
      "why": "wear মানে পরা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"যোগ্য\" (ইংরেজিতে লিখুন)",
      "answers": [
        "qualified"
      ],
      "show": "Qualified",
      "why": "Qualified = যোগ্য।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "I do not understand.",
      "answers": [
        "i do not understand"
      ],
      "show": "I do not understand.",
      "why": "understand = বোঝা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "When is ___?",
      "answers": [
        "payday"
      ],
      "show": "payday",
      "why": "payday = বেতনের দিন।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "নতুন কাজ, আপনি পুরো জানেন না। কোন ক্রমে?",
      "steps": [
        {
          "en": "Say: I do not understand",
          "bn": "বলুন: আমি বুঝিনি"
        },
        {
          "en": "Ask them to show you",
          "bn": "দেখিয়ে দিতে বলুন"
        },
        {
          "en": "Say if you are not trained",
          "bn": "প্রশিক্ষণ না থাকলে বলুন"
        },
        {
          "en": "Start only when you understand",
          "bn": "বুঝে তবেই শুরু করুন"
        }
      ],
      "why": "না বুঝে বিদ্যুতের কাজ বিপজ্জনক।"
    },
    {
      "ask": "পে-স্লিপে বেতন কম মনে হচ্ছে। কী করবেন?",
      "steps": [
        {
          "en": "Stay calm",
          "bn": "শান্ত থাকুন"
        },
        {
          "en": "Check the payslip",
          "bn": "পে-স্লিপ দেখুন"
        },
        {
          "en": "Ask politely: Can you explain this?",
          "bn": "ভদ্রভাবে জিজ্ঞেস করুন: বুঝিয়ে দেবেন?"
        },
        {
          "en": "Ask your office for help",
          "bn": "অফিসের সাহায্য চান"
        }
      ],
      "why": "চুপ না থেকে ভদ্রভাবে জিজ্ঞেস করুন।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "আপনাকে একা এমন কাজ দেওয়া হলো যার প্রশিক্ষণ নেই।",
      "options": [
        {
          "t": "I do it. (করি)",
          "ok": true
        },
        {
          "t": "I say: I am not trained. (বলি: প্রশিক্ষণ নেই)",
          "ok": false
        },
        {
          "t": "I ask for a qualified person. (যোগ্য ব্যক্তি চাই)",
          "ok": false
        }
      ],
      "why": "NIOSH: বিদ্যুতের কাজ কেবল যোগ্য ব্যক্তির।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ওভারটাইম বেতন আছে কি না জানেন না।",
      "options": [
        {
          "t": "I say yes and work. (হ্যাঁ বলে কাজ করি)",
          "ok": true
        },
        {
          "t": "I ask: Is overtime paid? (জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I check my contract. (চুক্তি দেখি)",
          "ok": false
        }
      ],
      "why": "আগে জেনে নিন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "সুপারভাইজারের কথা না বুঝে \"yes\" বললেন।",
      "options": [
        {
          "t": "I say yes. (yes বলি)",
          "ok": true
        },
        {
          "t": "I say: Please say again. (আবার বলতে বলি)",
          "ok": false
        },
        {
          "t": "I ask him to show me. (দেখাতে বলি)",
          "ok": false
        }
      ],
      "why": "না বুঝে yes নয়।"
    }
  ],
  "speak": [
    0,
    1,
    4
  ],
  "dialogue": [
    {
      "boss": "Can you do this wiring alone?",
      "bn": "তুমি কি একা এই তারের কাজ করতে পারবে?",
      "choices": [
        {
          "stars": 3,
          "en": "Sir, I am not trained for this. I need a qualified electrician.",
          "reply": "Okay. I will send one.",
          "replyBn": "ঠিক আছে। আমি একজন পাঠাচ্ছি।",
          "tip": "দারুণ! সৎ ও নিরাপদ।"
        },
        {
          "stars": 2,
          "en": "I will try.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "না পারলে বলুন।"
        },
        {
          "stars": 1,
          "en": "Yes.",
          "reply": "Sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "না জেনে yes নয়।"
        }
      ]
    },
    {
      "boss": "Do you understand the job?",
      "bn": "তুমি কি কাজটা বুঝেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Not fully, sir. Please show me.",
          "reply": "Okay. Look.",
          "replyBn": "ঠিক আছে। দেখো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "না বুঝলে বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Ask me.",
          "replyBn": "আমাকে জিজ্ঞেস করো।",
          "tip": "\"Please show me\" বলুন।"
        }
      ]
    },
    {
      "boss": "We need overtime today. Can you stay?",
      "bn": "আজ ওভারটাইম লাগবে। থাকতে পারবে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. How many hours? Is overtime paid?",
          "reply": "Two hours. Yes, paid.",
          "replyBn": "দুই ঘণ্টা। হ্যাঁ, বেতনসহ।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "ঘণ্টা ও বেতন জিজ্ঞেস করুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Why not?",
          "replyBn": "কেন না?",
          "tip": "ভদ্রভাবে কারণ বলুন।"
        }
      ]
    },
    {
      "boss": "Do you have any problem?",
      "bn": "তোমার কি কোনো সমস্যা আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. My pay is late. When do I get it?",
          "reply": "I will check. Tomorrow.",
          "replyBn": "আমি দেখছি। কাল।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "A little.",
          "reply": "What?",
          "replyBn": "কী?",
          "tip": "কী সমস্যা বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "সমস্যা থাকলে বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "না বুঝে \"yes\" বলে কাজ শুরু করা ভালো।",
      "a": false,
      "why": "জিজ্ঞেস করুন।"
    },
    {
      "q": "NIOSH: বিদ্যুতের কাজ কেবল যোগ্য ব্যক্তিকে দেওয়া উচিত।",
      "a": true,
      "why": "সূত্র: NIOSH।"
    },
    {
      "q": "NIOSH: নিরাপত্তা প্রশিক্ষণ শ্রমিকের নিজের ভাষায় হওয়া উচিত।",
      "a": true,
      "why": "সূত্র: NIOSH।"
    },
    {
      "q": "ওভারটাইমে বেতন আছে কি না আগে জিজ্ঞেস করা ভালো।",
      "a": true,
      "why": "আগে জেনে নিন।"
    },
    {
      "q": "BHRRC: ভাষা না জানলে গালফে বাংলাদেশি শ্রমিকদের ন্যায্য বেতন পাওয়া কঠিন।",
      "a": true,
      "why": "সূত্র: BHRRC।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "I am not trained for this job.",
        "bn": "এই কাজের প্রশিক্ষণ আমার নেই।"
      },
      {
        "en": "I need a qualified electrician.",
        "bn": "একজন যোগ্য ইলেকট্রিশিয়ান দরকার।"
      },
      {
        "en": "Is overtime paid?",
        "bn": "ওভারটাইমে কি আলাদা বেতন আছে?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আইনি পরামর্শ নয়। নিয়ম দেশভেদে আলাদা ও বদলায়। চুক্তি ও সাইটের নিয়ম সবার আগে।"
  }
};
