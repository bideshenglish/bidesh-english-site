window.LESSON = {
  "id": "el-tools",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    2,
    3,
    5,
    8
  ],
  "ranks": [
    "নতুন ইলেকট্রিশিয়ান",
    "দক্ষ ইলেকট্রিশিয়ান",
    "ভরসার ইলেকট্রিশিয়ান"
  ],
  "who": "ইলেকট্রিশিয়ান",
  "title": "Electrician Tools & Materials",
  "titleBn": "ইলেকট্রিশিয়ানের যন্ত্র ও মালপত্র",
  "scene": "কাজের শুরুতে যন্ত্র ও মাল চেনা। কোনটা চাইলে কী আনবেন, ইংরেজিতে বলুন ও বুঝুন।",
  "hook": {
    "en": "Please bring the pliers and the tester.",
    "bn": "প্লায়ার্স আর টেস্টারটা আনুন, প্লিজ।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Please give me the pliers.",
      "bn": "আমাকে প্লায়ার্সটা দিন, প্লিজ।",
      "pr": "প্লিজ গিভ মি দ্য প্লায়ার্স।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the screwdriver?",
      "bn": "স্ক্রু ড্রাইভার কোথায়?",
      "pr": "হোয়ার ইজ দ্য স্ক্রুড্রাইভার?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need a tester.",
      "bn": "আমার একটা টেস্টার দরকার।",
      "pr": "আই নিড আ টেস্টার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need insulated tools.",
      "bn": "আমার ইনসুলেটেড (অপরিবাহী) যন্ত্র দরকার।",
      "pr": "আই নিড ইনসুলেটেড টুলস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please bring the wire and the tape.",
      "bn": "তার আর টেপ আনুন, প্লিজ।",
      "pr": "প্লিজ ব্রিং দ্য ওয়ার অ্যান্ড দ্য টেপ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "This tool is damaged.",
      "bn": "এই যন্ত্রটা নষ্ট।",
      "pr": "দিস টুল ইজ ড্যামেজড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Bring the extension cord.",
      "bn": "এক্সটেনশন কর্ড আনো।",
      "pr": "ব্রিং দি এক্সটেনশন কর্ড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Check the tools before use.",
      "bn": "ব্যবহারের আগে যন্ত্র দেখো।",
      "pr": "চেক দ্য টুলস বিফোর ইউজ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not use a damaged cord.",
      "bn": "নষ্ট কর্ড ব্যবহার করো না।",
      "pr": "ডু নট ইউজ আ ড্যামেজড কর্ড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the tools back in the box.",
      "bn": "যন্ত্রগুলো বাক্সে রাখো।",
      "pr": "পুট দ্য টুলস ব্যাক ইন দ্য বক্স।"
    }
  ],
  "traps": [
    {
      "title": "Pliers, Players, Plays",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Pliers",
          "note": "প্লায়ার্স",
          "say": "Pliers"
        },
        {
          "en": "Players",
          "note": "খেলোয়াড়",
          "say": "Players"
        },
        {
          "en": "Plays",
          "note": "খেলে",
          "say": "Plays"
        }
      ],
      "tip": "\"pliers\" একটা যন্ত্র।"
    },
    {
      "title": "Wire, Wipe, Wear",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Wire",
          "note": "তার",
          "say": "Wire"
        },
        {
          "en": "Wipe",
          "note": "মোছা",
          "say": "Wipe"
        },
        {
          "en": "Wear",
          "note": "পরা",
          "say": "Wear"
        }
      ],
      "tip": "\"the wire\" মানে তার।"
    },
    {
      "title": "Tape, Tap, Tip",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Tape",
          "note": "টেপ",
          "say": "Tape"
        },
        {
          "en": "Tap",
          "note": "কল",
          "say": "Tap"
        },
        {
          "en": "Tip",
          "note": "মাথা",
          "say": "Tip"
        }
      ],
      "tip": "\"tape\" মানে টেপ।"
    }
  ],
  "listening": [
    {
      "say": "Bring the extension cord.",
      "options": [
        {
          "t": "এক্সটেনশন কর্ড আনো",
          "ok": true
        },
        {
          "t": "কর্ড কেটে ফেলো",
          "ok": false
        },
        {
          "t": "কর্ড ফেলে দাও",
          "ok": false
        }
      ],
      "why": "bring মানে আনা।"
    },
    {
      "say": "Check the tools before use.",
      "options": [
        {
          "t": "ব্যবহারের আগে যন্ত্র দেখো",
          "ok": true
        },
        {
          "t": "যন্ত্র ফেলে দাও",
          "ok": false
        },
        {
          "t": "যন্ত্র লুকাও",
          "ok": false
        }
      ],
      "why": "check মানে দেখা।"
    },
    {
      "say": "Do not use a damaged cord.",
      "options": [
        {
          "t": "নষ্ট কর্ড ব্যবহার করো না",
          "ok": true
        },
        {
          "t": "নষ্ট কর্ড ব্যবহার করো",
          "ok": false
        },
        {
          "t": "কর্ড কিনে আনো",
          "ok": false
        }
      ],
      "why": "do not মানে করো না।"
    },
    {
      "say": "Put the tools back in the box.",
      "options": [
        {
          "t": "যন্ত্রগুলো বাক্সে রাখো",
          "ok": true
        },
        {
          "t": "যন্ত্র বাইরে ফেলো",
          "ok": false
        },
        {
          "t": "বাক্স ভাঙো",
          "ok": false
        }
      ],
      "why": "put back মানে ফিরিয়ে রাখা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"তার\" (ইংরেজিতে লিখুন)",
      "answers": [
        "wire"
      ],
      "show": "Wire",
      "why": "Wire = তার।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "I need a tester.",
      "answers": [
        "i need a tester"
      ],
      "show": "I need a tester.",
      "why": "tester = পরীক্ষার যন্ত্র।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Do not use a ___ cord.",
      "answers": [
        "damaged"
      ],
      "show": "damaged",
      "why": "damaged = নষ্ট।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "কাজ শুরুর আগে যন্ত্র কোন ক্রমে দেখবেন?",
      "steps": [
        {
          "en": "Take the tools out",
          "bn": "যন্ত্র বের করুন"
        },
        {
          "en": "Look at each tool",
          "bn": "প্রতিটা যন্ত্র দেখুন"
        },
        {
          "en": "Check cords and handles",
          "bn": "কর্ড ও হাতল দেখুন"
        },
        {
          "en": "Report damaged tools",
          "bn": "নষ্ট যন্ত্র জানান"
        }
      ],
      "why": "NIOSH: যন্ত্র ও এক্সটেনশন কর্ড ব্যবহারের আগে পরীক্ষা করুন।"
    },
    {
      "ask": "একটা কর্ডের ইনসুলেশন ফেটে গেছে। কী করবেন?",
      "steps": [
        {
          "en": "Do not use it",
          "bn": "ব্যবহার করবেন না"
        },
        {
          "en": "Say: This cord is damaged",
          "bn": "বলুন: কর্ডটা নষ্ট"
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
      "why": "নষ্ট কর্ড বিপজ্জনক।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "একটা কর্ড ফাটা, কাজ জরুরি।",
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
      "why": "ফাটা কর্ড শক ও আগুনের ঝুঁকি।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ইনসুলেটেড যন্ত্র নেই, সাধারণ যন্ত্রে কাজ চালাতে বলা হলো।",
      "options": [
        {
          "t": "I use it. (ব্যবহার করি)",
          "ok": true
        },
        {
          "t": "I ask for insulated tools. (ইনসুলেটেড চাই)",
          "ok": false
        },
        {
          "t": "I tell my supervisor. (জানাই)",
          "ok": false
        }
      ],
      "why": "NIOSH: ইনসুলেটেড যন্ত্র ব্যবহার করুন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "যন্ত্রের নাম বুঝলেন না।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I ask: Which one? (কোনটা জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I ask him to show me. (দেখাতে বলি)",
          "ok": false
        }
      ],
      "why": "ভুল যন্ত্র আনলে সময় ও বিপদ।"
    }
  ],
  "speak": [
    0,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "Bring me the tester.",
      "bn": "টেস্টারটা আনো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Here is the tester.",
          "reply": "Thanks.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ! পরিষ্কার উত্তর।"
        },
        {
          "stars": 2,
          "en": "Which one?",
          "reply": "The yellow one.",
          "replyBn": "হলুদটা।",
          "tip": "ঠিক, জিজ্ঞেস করা ভালো।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "It is there.",
          "replyBn": "ওটা ওখানে।",
          "tip": "জানতে চেষ্টা করুন।"
        }
      ]
    },
    {
      "boss": "Is this cord okay?",
      "bn": "এই কর্ডটা কি ঠিক আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. It is damaged. I will not use it.",
          "reply": "Good. Get another.",
          "replyBn": "ভালো। আরেকটা আনো।",
          "tip": "দারুণ! নিরাপত্তা আগে।"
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
      "boss": "Do we have insulated pliers?",
      "bn": "আমাদের কি ইনসুলেটেড প্লায়ার্স আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. They are in the box. I will bring them.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Maybe.",
          "reply": "Check.",
          "replyBn": "দেখো।",
          "tip": "গিয়ে দেখে বলুন।"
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
      "q": "ফাটা কর্ড টেপ দিয়ে ব্যবহার করা ঠিক।",
      "a": false,
      "why": "নষ্ট কর্ড ব্যবহার করবেন না।"
    },
    {
      "q": "\"Wire\" মানে তার।",
      "a": true,
      "why": "wire = তার।"
    },
    {
      "q": "ব্যবহারের আগে যন্ত্র দেখা উচিত।",
      "a": true,
      "why": "NIOSH পরামর্শ।"
    },
    {
      "q": "ইনসুলেটেড যন্ত্র বিদ্যুতের কাজে নিরাপদ।",
      "a": true,
      "why": "NIOSH পরামর্শ।"
    },
    {
      "q": "যন্ত্রের নাম না বুঝলে আন্দাজ করা ভালো।",
      "a": false,
      "why": "জিজ্ঞেস করুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Please give me the pliers.",
        "bn": "আমাকে প্লায়ার্সটা দিন, প্লিজ।"
      },
      {
        "en": "I need a tester.",
        "bn": "আমার একটা টেস্টার দরকার।"
      },
      {
        "en": "This tool is damaged.",
        "bn": "এই যন্ত্রটা নষ্ট।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। যোগ্য ব্যক্তি ছাড়া বিদ্যুতের কাজ নয়। আপনার সাইটের নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Wires, Cables, Breakers & Parts",
    "id": "el-parts"
  }
};
