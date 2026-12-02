window.LESSON = {
  "id": "pl-leaks",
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
    "নতুন প্লাম্বার",
    "দক্ষ প্লাম্বার",
    "ভরসার প্লাম্বার"
  ],
  "who": "প্লাম্বার",
  "title": "Leaks, Taps, Drains & Customers",
  "titleBn": "লিক, কল, ড্রেন ও গ্রাহক",
  "scene": "কল টপটপ করছে, ড্রেন বন্ধ, পাইপ লিক। গ্রাহকের সাথে ভদ্রভাবে সমস্যা জিজ্ঞেস ও বোঝানো শিখুন।",
  "hook": {
    "en": "The tap is leaking. When did it start?",
    "bn": "কল লিক করছে। কখন থেকে শুরু?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Good morning. What is the problem?",
      "bn": "সুপ্রভাত। সমস্যা কী?",
      "pr": "গুড মর্নিং। হোয়াট ইজ দ্য প্রবলেম?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the leak?",
      "bn": "লিক কোথায়?",
      "pr": "হোয়ার ইজ দ্য লিক?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "When did it start?",
      "bn": "কখন থেকে শুরু?",
      "pr": "হোয়েন ডিড ইট স্টার্ট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need to close the main valve.",
      "bn": "আমাকে মেইন ভাল্ভ বন্ধ করতে হবে।",
      "pr": "আই নিড টু ক্লোজ দ্য মেইন ভাল্ভ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "It will take one hour.",
      "bn": "এক ঘণ্টা লাগবে।",
      "pr": "ইট উইল টেক ওয়ান আওয়ার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The drain is blocked.",
      "bn": "ড্রেন বন্ধ হয়ে গেছে।",
      "pr": "দ্য ড্রেন ইজ ব্লকড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "The tap is dripping all night.",
      "bn": "কল সারা রাত টপটপ করছে।",
      "pr": "দ্য ট্যাপ ইজ ড্রিপিং অল নাইট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Water is coming from the ceiling.",
      "bn": "ছাদ থেকে পানি আসছে।",
      "pr": "ওয়াটার ইজ কামিং ফ্রম দ্য সিলিং।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "The toilet is not flushing.",
      "bn": "টয়লেট ফ্লাশ হচ্ছে না।",
      "pr": "দ্য টয়লেট ইজ নট ফ্লাশিং।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "How much will it cost?",
      "bn": "কত খরচ হবে?",
      "pr": "হাউ মাচ উইল ইট কস্ট?"
    }
  ],
  "traps": [
    {
      "title": "Leak, Lake, Look",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Leak",
          "note": "লিক, চুঁইয়ে পড়া",
          "say": "Leak"
        },
        {
          "en": "Lake",
          "note": "হ্রদ",
          "say": "Lake"
        },
        {
          "en": "Look",
          "note": "দেখা",
          "say": "Look"
        }
      ],
      "tip": "\"a leak\" মানে লিক।"
    },
    {
      "title": "Drain, Train, Drawn",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Drain",
          "note": "ড্রেন",
          "say": "Drain"
        },
        {
          "en": "Train",
          "note": "ট্রেন",
          "say": "Train"
        },
        {
          "en": "Drawn",
          "note": "আঁকা",
          "say": "Drawn"
        }
      ],
      "tip": "\"the drain\" মানে ড্রেন।"
    },
    {
      "title": "Tap, Tape, Top",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Tap",
          "note": "কল",
          "say": "Tap"
        },
        {
          "en": "Tape",
          "note": "টেপ",
          "say": "Tape"
        },
        {
          "en": "Top",
          "note": "উপর",
          "say": "Top"
        }
      ],
      "tip": "\"tap\" মানে কল।"
    }
  ],
  "listening": [
    {
      "say": "The tap is dripping all night.",
      "options": [
        {
          "t": "কল সারা রাত টপটপ করছে",
          "ok": true
        },
        {
          "t": "কল চুরি হয়েছে",
          "ok": false
        },
        {
          "t": "কল ভেঙে গেছে",
          "ok": false
        }
      ],
      "why": "dripping মানে ফোঁটা ফোঁটা পড়া।"
    },
    {
      "say": "Water is coming from the ceiling.",
      "options": [
        {
          "t": "ছাদ থেকে পানি আসছে",
          "ok": true
        },
        {
          "t": "মেঝে থেকে পানি",
          "ok": false
        },
        {
          "t": "পানি নেই",
          "ok": false
        }
      ],
      "why": "ceiling মানে ছাদ।"
    },
    {
      "say": "The toilet is not flushing.",
      "options": [
        {
          "t": "টয়লেট ফ্লাশ হচ্ছে না",
          "ok": true
        },
        {
          "t": "টয়লেট নতুন",
          "ok": false
        },
        {
          "t": "টয়লেট পরিষ্কার",
          "ok": false
        }
      ],
      "why": "not flushing মানে ফ্লাশ হচ্ছে না।"
    },
    {
      "say": "How much will it cost?",
      "options": [
        {
          "t": "কত খরচ হবে",
          "ok": true
        },
        {
          "t": "কত সময় লাগবে",
          "ok": false
        },
        {
          "t": "কে করবে",
          "ok": false
        }
      ],
      "why": "cost মানে খরচ।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"লিক\" (ইংরেজিতে লিখুন)",
      "answers": [
        "leak"
      ],
      "show": "Leak",
      "why": "Leak = লিক।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "The drain is blocked.",
      "answers": [
        "the drain is blocked"
      ],
      "show": "The drain is blocked.",
      "why": "blocked = বন্ধ।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Where is the ___?",
      "answers": [
        "leak"
      ],
      "show": "leak",
      "why": "leak = লিক।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "গ্রাহকের বাড়িতে লিকের কাজ। কোন ক্রমে?",
      "steps": [
        {
          "en": "Greet and ask: What is the problem?",
          "bn": "সালাম দিয়ে জিজ্ঞেস করুন: সমস্যা কী?"
        },
        {
          "en": "Ask: Where is the leak?",
          "bn": "জিজ্ঞেস করুন: লিক কোথায়?"
        },
        {
          "en": "Close the valve",
          "bn": "ভাল্ভ বন্ধ করুন"
        },
        {
          "en": "Fix and test for leaks",
          "bn": "ঠিক করে লিক পরীক্ষা করুন"
        }
      ],
      "why": "আগে পানি বন্ধ, তারপর মেরামত।"
    },
    {
      "ask": "মেরামত শেষ। কোন ক্রমে?",
      "steps": [
        {
          "en": "Open the valve slowly",
          "bn": "ভাল্ভ ধীরে খুলুন"
        },
        {
          "en": "Look for leaks at the joints",
          "bn": "জোড়ায় লিক দেখুন"
        },
        {
          "en": "Dry and clean the area",
          "bn": "জায়গা মুছে পরিষ্কার করুন"
        },
        {
          "en": "Tell the customer it is done",
          "bn": "গ্রাহককে জানান"
        }
      ],
      "why": "মেরামতের পর লিক পরীক্ষা জরুরি।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "পানি বন্ধ না করেই কল খুলতে যাচ্ছেন।",
      "options": [
        {
          "t": "I open it. (খুলি)",
          "ok": true
        },
        {
          "t": "I close the valve first. (আগে ভাল্ভ বন্ধ করি)",
          "ok": false
        },
        {
          "t": "I tell the customer. (গ্রাহককে বলি)",
          "ok": false
        }
      ],
      "why": "পানি ছিটকে ক্ষতি হয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "গ্রাহক খরচ জানতে চান, আপনি জানেন না।",
      "options": [
        {
          "t": "I say any number. (যেকোনো সংখ্যা বলি)",
          "ok": true
        },
        {
          "t": "I say: I will ask my supervisor. (সুপারভাইজারকে জিজ্ঞেস করে বলব)",
          "ok": false
        },
        {
          "t": "I check first. (আগে দেখি)",
          "ok": false
        }
      ],
      "why": "আন্দাজ খরচ বলবেন না।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "লিকের কারণ বুঝতে পারছেন না।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I look carefully. (ভালো করে দেখি)",
          "ok": false
        },
        {
          "t": "I tell my supervisor. (জানাই)",
          "ok": false
        }
      ],
      "why": "না বুঝে মেরামত নয়।"
    }
  ],
  "speak": [
    1,
    3,
    5
  ],
  "dialogue": [
    {
      "boss": "The tap in the kitchen is leaking.",
      "bn": "রান্নাঘরের কল লিক করছে।",
      "choices": [
        {
          "stars": 3,
          "en": "Good morning, sir. When did it start? I will check it.",
          "reply": "Since last night.",
          "replyBn": "গত রাত থেকে।",
          "tip": "দারুণ! ভদ্র ও পরিষ্কার।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Fix it.",
          "replyBn": "ঠিক করো।",
          "tip": "সমস্যা জিজ্ঞেস করুন।"
        },
        {
          "stars": 1,
          "en": "Later.",
          "reply": "Now!",
          "replyBn": "এখনই!",
          "tip": "ভদ্রভাবে কাজ করুন।"
        }
      ]
    },
    {
      "boss": "How long will it take?",
      "bn": "কতক্ষণ লাগবে?",
      "choices": [
        {
          "stars": 3,
          "en": "About one hour, sir. I must close the main valve first.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Not long.",
          "reply": "How long?",
          "replyBn": "কতক্ষণ?",
          "tip": "সময় বলুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Ask your boss.",
          "replyBn": "বসকে জিজ্ঞেস করো।",
          "tip": "আন্দাজ করে বলুন।"
        }
      ]
    },
    {
      "boss": "How much will it cost?",
      "bn": "কত খরচ হবে?",
      "choices": [
        {
          "stars": 3,
          "en": "I will ask my supervisor, sir. I will tell you soon.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! আন্দাজ নয়।"
        },
        {
          "stars": 2,
          "en": "A little.",
          "reply": "How much?",
          "replyBn": "কত?",
          "tip": "আন্দাজ নয়।"
        },
        {
          "stars": 1,
          "en": "Ten dollars.",
          "reply": "Sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "না জেনে বলবেন না।"
        }
      ]
    },
    {
      "boss": "Is it fixed now?",
      "bn": "এখন কি ঠিক হয়েছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I tested it. There is no leak.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I think so.",
          "reply": "Check again.",
          "replyBn": "আবার দেখো।",
          "tip": "পরীক্ষা করে বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Why?",
          "replyBn": "কেন?",
          "tip": "কারণ বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "কল খোলার আগে পানি বন্ধ করা ভালো।",
      "a": true,
      "why": "আগে ভাল্ভ।"
    },
    {
      "q": "খরচ না জেনে যেকোনো সংখ্যা বলা ঠিক।",
      "a": false,
      "why": "সুপারভাইজারকে জিজ্ঞেস করুন।"
    },
    {
      "q": "\"Leak\" মানে লিক।",
      "a": true,
      "why": "leak = লিক।"
    },
    {
      "q": "মেরামতের পর লিক পরীক্ষা জরুরি।",
      "a": true,
      "why": "Job Bank: লিক পরীক্ষা কাজের অংশ।"
    },
    {
      "q": "গ্রাহকের সাথে ভদ্রভাবে কথা বলা কাজের অংশ।",
      "a": true,
      "why": "ভদ্রতা।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Where is the leak?",
        "bn": "লিক কোথায়?"
      },
      {
        "en": "I need to close the main valve.",
        "bn": "আমাকে মেইন ভাল্ভ বন্ধ করতে হবে।"
      },
      {
        "en": "The drain is blocked.",
        "bn": "ড্রেন বন্ধ হয়ে গেছে।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Hot Water, Steam & Burns",
    "id": "pl-hot"
  }
};
