window.LESSON = {
  "id": "hsm-help",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    2,
    3,
    4,
    6
  ],
  "ranks": [
    "নতুন গৃহকর্মী",
    "দক্ষ গৃহকর্মী",
    "ভরসার গৃহকর্মী"
  ],
  "who": "গৃহকর্মী",
  "title": "Problems, Rest & Asking for Help",
  "titleBn": "সমস্যা, বিশ্রাম ও সাহায্য চাওয়া",
  "scene": "অসুস্থ হলে, ক্লান্ত হলে বা সমস্যা হলে কীভাবে ভদ্র কিন্তু স্পষ্টভাবে বলবেন, এই লেসনে শিখুন। চুপ থাকা সমাধান নয়।",
  "hook": {
    "en": "I am not feeling well. May I rest?",
    "bn": "আমার শরীর ভালো না। আমি কি বিশ্রাম নিতে পারি?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "I am not feeling well.",
      "bn": "আমার শরীর ভালো না।",
      "pr": "আই অ্যাম নট ফিলিং ওয়েল।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "May I rest for a few minutes?",
      "bn": "আমি কি কয়েক মিনিট বিশ্রাম নিতে পারি?",
      "pr": "মে আই রেস্ট ফর আ ফিউ মিনিটস?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need to see a doctor.",
      "bn": "আমার ডাক্তার দেখানো দরকার।",
      "pr": "আই নিড টু সি আ ডক্টর।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "When is my day off?",
      "bn": "আমার ছুটির দিন কবে?",
      "pr": "হোয়েন ইজ মাই ডে অফ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "When do I get my salary?",
      "bn": "আমি বেতন কবে পাব?",
      "pr": "হোয়েন ডু আই গেট মাই স্যালারি?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need help. Please call someone.",
      "bn": "আমার সাহায্য দরকার। দয়া করে কাউকে ডাকুন।",
      "pr": "আই নিড হেল্প। প্লিজ কল সামওয়ান।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Take a rest. Drink some water.",
      "bn": "বিশ্রাম নাও। একটু পানি খাও।",
      "pr": "টেক আ রেস্ট। ড্রিংক সাম ওয়াটার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Your day off is Friday.",
      "bn": "তোমার ছুটির দিন শুক্রবার।",
      "pr": "ইওর ডে অফ ইজ ফ্রাইডে।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "You will get your salary at the end of the month.",
      "bn": "মাসের শেষে বেতন পাবে।",
      "pr": "ইউ উইল গেট ইওর স্যালারি অ্যাট দি এন্ড অফ দ্য মান্থ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell me if you have a problem.",
      "bn": "কোনো সমস্যা হলে আমাকে বলো।",
      "pr": "টেল মি ইফ ইউ হ্যাভ আ প্রবলেম।"
    }
  ],
  "traps": [
    {
      "title": "Rest, Rust, Roast",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Rest",
          "note": "বিশ্রাম",
          "say": "Rest"
        },
        {
          "en": "Rust",
          "note": "মরচে",
          "say": "Rust"
        },
        {
          "en": "Roast",
          "note": "ভাজা",
          "say": "Roast"
        }
      ],
      "tip": "\"Take a rest\" মানে বিশ্রাম নাও।"
    },
    {
      "title": "Salary, Celery, Salad",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Salary",
          "note": "বেতন",
          "say": "Salary"
        },
        {
          "en": "Celery",
          "note": "সেলারি শাক",
          "say": "Celery"
        },
        {
          "en": "Salad",
          "note": "সালাদ",
          "say": "Salad"
        }
      ],
      "tip": "\"Salary\" মানে মাসিক বেতন।"
    },
    {
      "title": "Doctor, Daughter, Dollar",
      "intro": "শুরুর অক্ষর এক।",
      "items": [
        {
          "en": "Doctor",
          "note": "ডাক্তার",
          "say": "Doctor"
        },
        {
          "en": "Daughter",
          "note": "মেয়ে",
          "say": "Daughter"
        },
        {
          "en": "Dollar",
          "note": "ডলার",
          "say": "Dollar"
        }
      ],
      "tip": "\"I need a doctor\" মানে আমার ডাক্তার দরকার।"
    }
  ],
  "listening": [
    {
      "say": "Take a rest. Drink some water.",
      "options": [
        {
          "t": "বিশ্রাম নাও। একটু পানি খাও",
          "ok": true
        },
        {
          "t": "কাজ করো। পানি ফেলে দাও",
          "ok": false
        },
        {
          "t": "বাইরে যাও",
          "ok": false
        }
      ],
      "why": "rest মানে বিশ্রাম। drink মানে পান করা।"
    },
    {
      "say": "Your day off is Friday.",
      "options": [
        {
          "t": "তোমার ছুটির দিন শুক্রবার",
          "ok": true
        },
        {
          "t": "তোমার ছুটি নেই",
          "ok": false
        },
        {
          "t": "তোমার কাজের দিন শুক্রবার",
          "ok": false
        }
      ],
      "why": "day off মানে ছুটি।"
    },
    {
      "say": "You will get your salary at the end of the month.",
      "options": [
        {
          "t": "মাসের শেষে বেতন পাবে",
          "ok": true
        },
        {
          "t": "বেতন নেই",
          "ok": false
        },
        {
          "t": "বেতন কাল",
          "ok": false
        }
      ],
      "why": "salary মানে বেতন।"
    },
    {
      "say": "Tell me if you have a problem.",
      "options": [
        {
          "t": "কোনো সমস্যা হলে আমাকে বলো",
          "ok": true
        },
        {
          "t": "সমস্যা হলে চুপ থাকো",
          "ok": false
        },
        {
          "t": "সমস্যা হলে চলে যাও",
          "ok": false
        }
      ],
      "why": "problem মানে সমস্যা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"বেতন\" (ইংরেজিতে লিখুন)",
      "answers": [
        "salary",
        "wage",
        "wages",
        "pay"
      ],
      "show": "Salary",
      "why": "Salary = বেতন।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "I need to see a doctor.",
      "answers": [
        "i need to see a doctor"
      ],
      "show": "I need to see a doctor.",
      "why": "doctor = ডাক্তার।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "I am not feeling ___.",
      "answers": [
        "well"
      ],
      "show": "well",
      "why": "well = ভালো। I am not feeling well.",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "শরীর খারাপ লাগছে। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Stop the work",
          "bn": "কাজ থামান"
        },
        {
          "en": "Say: I am not feeling well",
          "bn": "বলুন: শরীর ভালো না"
        },
        {
          "en": "Ask: May I rest?",
          "bn": "জিজ্ঞেস করুন: বিশ্রাম নিতে পারি?"
        },
        {
          "en": "Say: I need to see a doctor if it is serious",
          "bn": "গুরুতর হলে বলুন: ডাক্তার দেখানো দরকার"
        }
      ],
      "why": "ILO গৃহকর্মীর নিরাপদ ও সুস্থ কাজের পরিবেশের অধিকারের কথা বলে। নিয়ম দেশভেদে আলাদা।"
    },
    {
      "ask": "বেতন সময়মতো আসছে না। কী করবেন?",
      "steps": [
        {
          "en": "Stay calm and polite",
          "bn": "শান্ত ও ভদ্র থাকুন"
        },
        {
          "en": "Ask: When do I get my salary?",
          "bn": "জিজ্ঞেস করুন: বেতন কবে পাব?"
        },
        {
          "en": "Check your contract paper",
          "bn": "চুক্তির কাগজ দেখুন"
        },
        {
          "en": "If it is still a problem, ask your agency or embassy for help",
          "bn": "তবুও সমস্যা হলে এজেন্সি বা দূতাবাসের সাহায্য চান"
        }
      ],
      "why": "আইনি পরামর্শ নয়। দেশভেদে নিয়ম আলাদা। চুক্তির কাগজ সবার আগে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "খুব অসুস্থ বোধ করছেন, তবুও কাজ চালিয়ে যাচ্ছেন।",
      "options": [
        {
          "t": "I keep working and say nothing. (চুপ করে কাজ করি)",
          "ok": true
        },
        {
          "t": "I tell madam. (ম্যাডামকে বলি)",
          "ok": false
        },
        {
          "t": "I ask to rest. (বিশ্রাম চাই)",
          "ok": false
        }
      ],
      "why": "চুপ থাকলে অসুস্থতা বাড়তে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "বেতনের তারিখ চলে গেছে।",
      "options": [
        {
          "t": "I stay silent forever. (চুপ থাকি)",
          "ok": true
        },
        {
          "t": "I ask politely. (ভদ্রভাবে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I check my contract. (চুক্তি দেখি)",
          "ok": false
        }
      ],
      "why": "ভদ্রভাবে জিজ্ঞেস করা অধিকার।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "বড় সমস্যা হয়েছে, ম্যাডামকে বলতে ভয় লাগছে।",
      "options": [
        {
          "t": "I keep it hidden. (লুকিয়ে রাখি)",
          "ok": true
        },
        {
          "t": "I ask my agency or embassy for help. (এজেন্সি বা দূতাবাসের সাহায্য চাই)",
          "ok": false
        },
        {
          "t": "I tell a trusted person. (বিশ্বস্ত কাউকে জানাই)",
          "ok": false
        }
      ],
      "why": "লুকিয়ে রাখলে সমস্যা বাড়ে। সাহায্য চান।"
    }
  ],
  "speak": [
    0,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "Why are you sitting?",
      "bn": "তুমি বসে আছ কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "I am not feeling well, madam. May I rest for a few minutes?",
          "reply": "Okay. Rest.",
          "replyBn": "ঠিক আছে। বিশ্রাম নাও।",
          "tip": "দারুণ! ভদ্র ও স্পষ্ট।"
        },
        {
          "stars": 2,
          "en": "I am tired.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "\"May I rest?\" যোগ করুন।"
        },
        {
          "stars": 1,
          "en": "Nothing.",
          "reply": "Then work.",
          "replyBn": "তাহলে কাজ করো।",
          "tip": "সত্যি বলুন।"
        }
      ]
    },
    {
      "boss": "Do you need a doctor?",
      "bn": "তোমার কি ডাক্তার লাগবে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, madam. I have pain in my stomach. I need to see a doctor.",
          "reply": "Okay. We will go.",
          "replyBn": "ঠিক আছে। আমরা যাব।",
          "tip": "দারুণ! লক্ষণ স্পষ্ট বললেন।"
        },
        {
          "stars": 2,
          "en": "Maybe.",
          "reply": "Please tell me.",
          "replyBn": "আমাকে বলো।",
          "tip": "স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Are you sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "কষ্ট চেপে রাখবেন না।"
        }
      ]
    },
    {
      "boss": "Do you have any problem?",
      "bn": "তোমার কি কোনো সমস্যা আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, madam. My salary is late. When do I get my salary?",
          "reply": "I will check. Tomorrow.",
          "replyBn": "আমি দেখছি। কাল।",
          "tip": "দারুণ! ভদ্র ও স্পষ্ট।"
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
    },
    {
      "boss": "When is your day off?",
      "bn": "তোমার ছুটি কবে?",
      "choices": [
        {
          "stars": 3,
          "en": "I do not know, madam. When is my day off, please?",
          "reply": "Friday.",
          "replyBn": "শুক্রবার।",
          "tip": "দারুণ! না জানার কথা সৎভাবে বললেন।"
        },
        {
          "stars": 2,
          "en": "Anytime.",
          "reply": "No. Friday.",
          "replyBn": "না। শুক্রবার।",
          "tip": "স্পষ্ট দিন জেনে নিন।"
        },
        {
          "stars": 1,
          "en": "Never.",
          "reply": "Why?",
          "replyBn": "কেন?",
          "tip": "ভদ্রভাবে জিজ্ঞেস করুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "অসুস্থ হলে ভদ্রভাবে বলে বিশ্রাম চাওয়া উচিত।",
      "a": true,
      "why": "চুপ থাকলে অসুস্থতা বাড়ে।"
    },
    {
      "q": "বেতন নিয়ে ভদ্রভাবে জিজ্ঞেস করা অনুচিত।",
      "a": false,
      "why": "\"When do I get my salary?\" বলা ঠিক।"
    },
    {
      "q": "ILO কনভেনশন ১৮৯ গৃহকর্মীর নিরাপদ কাজের পরিবেশের অধিকারের কথা বলে।",
      "a": true,
      "why": "ধারা ১৩। প্রয়োগ দেশভেদে আলাদা।"
    },
    {
      "q": "বড় সমস্যা হলে লুকিয়ে রাখা ভালো।",
      "a": false,
      "why": "এজেন্সি, দূতাবাস বা বিশ্বস্ত কারও সাহায্য চান।"
    },
    {
      "q": "\"Salary\" মানে বেতন।",
      "a": true,
      "why": "salary = বেতন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "I am not feeling well.",
        "bn": "আমার শরীর ভালো না।"
      },
      {
        "en": "When is my day off?",
        "bn": "আমার ছুটির দিন কবে?"
      },
      {
        "en": "I need help. Please call someone.",
        "bn": "আমার সাহায্য দরকার। দয়া করে কাউকে ডাকুন।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আইনি পরামর্শ নয়। নিয়ম দেশভেদে আলাদা ও বদলায়। বিপদে সাহায্য চাইতে দ্বিধা করবেন না।"
  }
};
