window.LESSON = {
  "id": "pl-tools",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    2,
    3,
    5,
    7
  ],
  "ranks": [
    "নতুন প্লাম্বার",
    "দক্ষ প্লাম্বার",
    "ভরসার প্লাম্বার"
  ],
  "who": "প্লাম্বার",
  "title": "Pipes, Fittings & Plumbing Tools",
  "titleBn": "পাইপ, ফিটিং ও প্লাম্বিং যন্ত্র",
  "scene": "পাইপের ধরন, ফিটিং ও যন্ত্রের নাম। কোনটা আনতে বলছে, কোনটা কাজে লাগবে, বুঝুন।",
  "hook": {
    "en": "Please bring the wrench and two elbows.",
    "bn": "রেঞ্চ আর দুটো এলবো আনুন, প্লিজ।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Please give me the wrench.",
      "bn": "আমাকে রেঞ্চটা দিন, প্লিজ।",
      "pr": "প্লিজ গিভ মি দ্য রেঞ্চ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the pipe cutter?",
      "bn": "পাইপ কাটার কোথায়?",
      "pr": "হোয়ার ইজ দ্য পাইপ কাটার?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need two elbows and one tee.",
      "bn": "আমার দুটো এলবো ও একটা টি লাগবে।",
      "pr": "আই নিড টু এলবোজ অ্যান্ড ওয়ান টি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Which size pipe is this?",
      "bn": "এটা কত সাইজের পাইপ?",
      "pr": "হুইচ সাইজ পাইপ ইজ দিস?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please bring the tape and the valve.",
      "bn": "টেপ আর ভাল্ভ আনুন, প্লিজ।",
      "pr": "প্লিজ ব্রিং দ্য টেপ অ্যান্ড দ্য ভাল্ভ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "This pipe is cracked.",
      "bn": "এই পাইপ ফেটে গেছে।",
      "pr": "দিস পাইপ ইজ ক্র্যাক্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Bring the pipe wrench.",
      "bn": "পাইপ রেঞ্চ আনো।",
      "pr": "ব্রিং দ্য পাইপ রেঞ্চ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Use the plastic pipe here.",
      "bn": "এখানে প্লাস্টিকের পাইপ ব্যবহার করো।",
      "pr": "ইউজ দ্য প্লাস্টিক পাইপ হিয়ার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Close the valve.",
      "bn": "ভাল্ভ বন্ধ করো।",
      "pr": "ক্লোজ দ্য ভাল্ভ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the tools back in the bag.",
      "bn": "যন্ত্রগুলো ব্যাগে রাখো।",
      "pr": "পুট দ্য টুলস ব্যাক ইন দ্য ব্যাগ।"
    }
  ],
  "traps": [
    {
      "title": "Pipe, Pipe, Ripe",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Pipe",
          "note": "পাইপ",
          "say": "Pipe"
        },
        {
          "en": "Ripe",
          "note": "পাকা",
          "say": "Ripe"
        },
        {
          "en": "Pie",
          "note": "পিঠা",
          "say": "Pie"
        }
      ],
      "tip": "\"pipe\" মানে পাইপ।"
    },
    {
      "title": "Valve, Value, Vale",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Valve",
          "note": "ভাল্ভ",
          "say": "Valve"
        },
        {
          "en": "Value",
          "note": "মূল্য",
          "say": "Value"
        },
        {
          "en": "Vale",
          "note": "উপত্যকা",
          "say": "Vale"
        }
      ],
      "tip": "\"valve\" পানি বন্ধ বা চালু করে।"
    },
    {
      "title": "Wrench, Rich, Rinse",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Wrench",
          "note": "রেঞ্চ",
          "say": "Wrench"
        },
        {
          "en": "Rich",
          "note": "ধনী",
          "say": "Rich"
        },
        {
          "en": "Rinse",
          "note": "ধোয়া",
          "say": "Rinse"
        }
      ],
      "tip": "\"wrench\" একটা যন্ত্র।"
    }
  ],
  "listening": [
    {
      "say": "Bring the pipe wrench.",
      "options": [
        {
          "t": "পাইপ রেঞ্চ আনো",
          "ok": true
        },
        {
          "t": "পাইপ কেটে ফেলো",
          "ok": false
        },
        {
          "t": "রেঞ্চ ফেলে দাও",
          "ok": false
        }
      ],
      "why": "bring মানে আনা।"
    },
    {
      "say": "Use the plastic pipe here.",
      "options": [
        {
          "t": "এখানে প্লাস্টিকের পাইপ ব্যবহার করো",
          "ok": true
        },
        {
          "t": "এখানে লোহার পাইপ",
          "ok": false
        },
        {
          "t": "পাইপ ভেঙে ফেলো",
          "ok": false
        }
      ],
      "why": "plastic মানে প্লাস্টিক।"
    },
    {
      "say": "Close the valve.",
      "options": [
        {
          "t": "ভাল্ভ বন্ধ করো",
          "ok": true
        },
        {
          "t": "ভাল্ভ খোলো",
          "ok": false
        },
        {
          "t": "ভাল্ভ ফেলে দাও",
          "ok": false
        }
      ],
      "why": "close মানে বন্ধ।"
    },
    {
      "say": "Put the tools back in the bag.",
      "options": [
        {
          "t": "যন্ত্রগুলো ব্যাগে রাখো",
          "ok": true
        },
        {
          "t": "যন্ত্র বাইরে ফেলো",
          "ok": false
        },
        {
          "t": "ব্যাগ খুলে ফেলো",
          "ok": false
        }
      ],
      "why": "put back মানে ফিরিয়ে রাখা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"পাইপ\" (ইংরেজিতে লিখুন)",
      "answers": [
        "pipe"
      ],
      "show": "Pipe",
      "why": "Pipe = পাইপ।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Close the valve.",
      "answers": [
        "close the valve"
      ],
      "show": "Close the valve.",
      "why": "valve = ভাল্ভ।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Please give me the ___.",
      "answers": [
        "wrench"
      ],
      "show": "wrench",
      "why": "wrench = রেঞ্চ।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "কাজে যাওয়ার আগে যন্ত্র কোন ক্রমে দেখবেন?",
      "steps": [
        {
          "en": "Open the tool bag",
          "bn": "ব্যাগ খুলুন"
        },
        {
          "en": "Check each tool",
          "bn": "প্রতিটা যন্ত্র দেখুন"
        },
        {
          "en": "Check the pipes and fittings",
          "bn": "পাইপ ও ফিটিং দেখুন"
        },
        {
          "en": "Tell your supervisor what is missing",
          "bn": "কী কম আছে জানান"
        }
      ],
      "why": "আগে দেখে নিলে কাজ থামে না।"
    },
    {
      "ask": "একটা পাইপ ফাটা পেলেন। কী করবেন?",
      "steps": [
        {
          "en": "Do not use it",
          "bn": "ব্যবহার করবেন না"
        },
        {
          "en": "Say: This pipe is cracked",
          "bn": "বলুন: পাইপ ফেটে গেছে"
        },
        {
          "en": "Tell your supervisor",
          "bn": "সুপারভাইজারকে জানান"
        },
        {
          "en": "Ask for a new one",
          "bn": "নতুন চান"
        }
      ],
      "why": "ফাটা পাইপ লিক করবে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "পাইপ ফাটা, কাজ জরুরি।",
      "options": [
        {
          "t": "I use it with tape. (টেপ দিয়ে ব্যবহার করি)",
          "ok": true
        },
        {
          "t": "I do not use it. (ব্যবহার করি না)",
          "ok": false
        },
        {
          "t": "I ask for a new one. (নতুন চাই)",
          "ok": false
        }
      ],
      "why": "ফাটা পাইপ লিক ও ক্ষতি করে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "টি আর এলবো গুলিয়ে ফেলছেন।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I ask: Which one is this? (জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I ask him to show me. (দেখাতে বলি)",
          "ok": false
        }
      ],
      "why": "ভুল ফিটিং লিক করে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "যন্ত্র ধারালো হাতে কাটা পড়তে পারে।",
      "options": [
        {
          "t": "I cut towards my body. (শরীরের দিকে কাটি)",
          "ok": true
        },
        {
          "t": "I cut away from my body. (শরীর থেকে দূরে কাটি)",
          "ok": false
        },
        {
          "t": "I keep tools sharp. (যন্ত্র ধারালো রাখি)",
          "ok": false
        }
      ],
      "why": "Safe at Work: শরীর ও মুখ থেকে দূরে কাটুন।"
    }
  ],
  "speak": [
    0,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "Bring me the wrench.",
      "bn": "রেঞ্চটা আনো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Here is the wrench.",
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
      "boss": "Is this pipe okay?",
      "bn": "এই পাইপ কি ঠিক আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. It is cracked. I will not use it.",
          "reply": "Good. Get another.",
          "replyBn": "ভালো। আরেকটা আনো।",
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
      "boss": "Which size is this pipe?",
      "bn": "এই পাইপ কত সাইজের?",
      "choices": [
        {
          "stars": 3,
          "en": "I will check, sir. I will tell you in a minute.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! আন্দাজ নয়।"
        },
        {
          "stars": 2,
          "en": "Big.",
          "reply": "How big?",
          "replyBn": "কত বড়?",
          "tip": "সাইজ মেপে বলুন।"
        },
        {
          "stars": 1,
          "en": "No idea.",
          "reply": "Measure it.",
          "replyBn": "মেপে দেখো।",
          "tip": "মাপতে শিখুন।"
        }
      ]
    },
    {
      "boss": "Close the valve now.",
      "bn": "এখনই ভাল্ভ বন্ধ করো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. The valve is closed.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Which valve?",
          "reply": "This one.",
          "replyBn": "এইটা।",
          "tip": "জিজ্ঞেস করা ভালো।"
        },
        {
          "stars": 1,
          "en": "Later.",
          "reply": "Now!",
          "replyBn": "এখনই!",
          "tip": "এখনই করুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "ফাটা পাইপ টেপ দিয়ে ব্যবহার করা ঠিক।",
      "a": false,
      "why": "ব্যবহার করবেন না।"
    },
    {
      "q": "\"Valve\" পানি বন্ধ বা চালু করে।",
      "a": true,
      "why": "valve = ভাল্ভ।"
    },
    {
      "q": "যন্ত্র কাটার সময় শরীর থেকে দূরে কাটা ভালো।",
      "a": true,
      "why": "Safe at Work।"
    },
    {
      "q": "ফিটিংয়ের নাম না জানলে আন্দাজ করা ভালো।",
      "a": false,
      "why": "জিজ্ঞেস করুন।"
    },
    {
      "q": "\"Pipe\" মানে পাইপ।",
      "a": true,
      "why": "pipe = পাইপ।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Please give me the wrench.",
        "bn": "আমাকে রেঞ্চটা দিন, প্লিজ।"
      },
      {
        "en": "I need two elbows and one tee.",
        "bn": "আমার দুটো এলবো ও একটা টি লাগবে।"
      },
      {
        "en": "This pipe is cracked.",
        "bn": "এই পাইপ ফেটে গেছে।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Plans, Measuring, Cutting & Joining",
    "id": "pl-pipework"
  }
};
