window.LESSON = {
  "id": "wl-tools",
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
    "নতুন ওয়েল্ডার",
    "দক্ষ ওয়েল্ডার",
    "ভরসার ওয়েল্ডার"
  ],
  "who": "ওয়েল্ডার",
  "title": "Welding Tools, Machines & Metal",
  "titleBn": "ওয়েল্ডিং যন্ত্র, মেশিন ও ধাতু",
  "scene": "ওয়েল্ডিং মেশিন, ইলেকট্রোড, গ্রাইন্ডার, ধাতুর পাত। নাম জানলে নির্দেশ ঠিক বুঝবেন।",
  "hook": {
    "en": "Bring the welding machine and the helmet.",
    "bn": "ওয়েল্ডিং মেশিন আর হেলমেট আনো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Please give me the grinder.",
      "bn": "আমাকে গ্রাইন্ডারটা দিন, প্লিজ।",
      "pr": "প্লিজ গিভ মি দ্য গ্রাইন্ডার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the welding machine?",
      "bn": "ওয়েল্ডিং মেশিন কোথায়?",
      "pr": "হোয়ার ইজ দ্য ওয়েল্ডিং মেশিন?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need more electrodes.",
      "bn": "আমার আরও ইলেকট্রোড দরকার।",
      "pr": "আই নিড মোর ইলেক্ট্রোডস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Which metal is this?",
      "bn": "এটা কোন ধাতু?",
      "pr": "হুইচ মেটাল ইজ দিস?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please bring the clamp and the hammer.",
      "bn": "ক্ল্যাম্প আর হাতুড়ি আনুন, প্লিজ।",
      "pr": "প্লিজ ব্রিং দ্য ক্ল্যাম্প অ্যান্ড দ্য হ্যামার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "This cable is damaged.",
      "bn": "এই তার নষ্ট।",
      "pr": "দিস কেবল ইজ ড্যামেজড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Bring the steel plate here.",
      "bn": "স্টিলের পাত এখানে আনো।",
      "pr": "ব্রিং দ্য স্টিল প্লেট হিয়ার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Check the machine before you start.",
      "bn": "শুরুর আগে মেশিন দেখো।",
      "pr": "চেক দ্য মেশিন বিফোর ইউ স্টার্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not use a damaged cable.",
      "bn": "নষ্ট তার ব্যবহার করো না।",
      "pr": "ডু নট ইউজ আ ড্যামেজড কেবল।"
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
      "title": "Plate, Plane, Plant",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Plate",
          "note": "ধাতুর পাত",
          "say": "Plate"
        },
        {
          "en": "Plane",
          "note": "বিমান",
          "say": "Plane"
        },
        {
          "en": "Plant",
          "note": "গাছ",
          "say": "Plant"
        }
      ],
      "tip": "\"steel plate\" মানে স্টিলের পাত।"
    },
    {
      "title": "Clamp, Clap, Cramp",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Clamp",
          "note": "আটকানোর যন্ত্র",
          "say": "Clamp"
        },
        {
          "en": "Clap",
          "note": "হাততালি",
          "say": "Clap"
        },
        {
          "en": "Cramp",
          "note": "খিঁচুনি",
          "say": "Cramp"
        }
      ],
      "tip": "\"clamp\" ধাতু ধরে রাখে।"
    },
    {
      "title": "Steel, Steal, Still",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Steel",
          "note": "ইস্পাত",
          "say": "Steel"
        },
        {
          "en": "Steal",
          "note": "চুরি করা",
          "say": "Steal"
        },
        {
          "en": "Still",
          "note": "এখনো",
          "say": "Still"
        }
      ],
      "tip": "\"steel\" মানে ইস্পাত।"
    }
  ],
  "listening": [
    {
      "say": "Bring the steel plate here.",
      "options": [
        {
          "t": "স্টিলের পাত এখানে আনো",
          "ok": true
        },
        {
          "t": "স্টিলের পাত ফেলে দাও",
          "ok": false
        },
        {
          "t": "পাত কাটো",
          "ok": false
        }
      ],
      "why": "bring মানে আনা।"
    },
    {
      "say": "Check the machine before you start.",
      "options": [
        {
          "t": "শুরুর আগে মেশিন দেখো",
          "ok": true
        },
        {
          "t": "মেশিন না দেখেই শুরু করো",
          "ok": false
        },
        {
          "t": "মেশিন বন্ধ করে চলে যাও",
          "ok": false
        }
      ],
      "why": "before মানে আগে।"
    },
    {
      "say": "Do not use a damaged cable.",
      "options": [
        {
          "t": "নষ্ট তার ব্যবহার করো না",
          "ok": true
        },
        {
          "t": "নষ্ট তার ব্যবহার করো",
          "ok": false
        },
        {
          "t": "তার কিনে আনো",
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
      "ask": "Write in English: \"ধাতু\" (ইংরেজিতে লিখুন)",
      "answers": [
        "metal"
      ],
      "show": "Metal",
      "why": "Metal = ধাতু।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Where is the welding machine?",
      "answers": [
        "where is the welding machine"
      ],
      "show": "Where is the welding machine?",
      "why": "machine = মেশিন।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Do not use a ___ cable.",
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
      "ask": "কাজের আগে মেশিন কোন ক্রমে দেখবেন?",
      "steps": [
        {
          "en": "Look at the machine",
          "bn": "মেশিন দেখুন"
        },
        {
          "en": "Check the cables",
          "bn": "তার দেখুন"
        },
        {
          "en": "Check the helmet and gloves",
          "bn": "হেলমেট ও গ্লাভস দেখুন"
        },
        {
          "en": "Tell your supervisor if anything is wrong",
          "bn": "কিছু ঠিক না থাকলে জানান"
        }
      ],
      "why": "নষ্ট তার বা মেশিন শক ও আগুনের ঝুঁকি।"
    },
    {
      "ask": "একটা তারের ইনসুলেশন ফেটে গেছে। কী করবেন?",
      "steps": [
        {
          "en": "Do not use it",
          "bn": "ব্যবহার করবেন না"
        },
        {
          "en": "Say: This cable is damaged",
          "bn": "বলুন: তার নষ্ট"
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
      "why": "নষ্ট তার বিপজ্জনক।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "তার ফাটা, কাজ জরুরি।",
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
      "why": "ফাটা তারে শক ও আগুনের ঝুঁকি।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "মেশিনের নাম বুঝলেন না।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I ask: Which one? (জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I ask him to show me. (দেখাতে বলি)",
          "ok": false
        }
      ],
      "why": "ভুল যন্ত্র আনলে বিপদ।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "গ্রাইন্ডারের গার্ড খোলা।",
      "options": [
        {
          "t": "I use it. (ব্যবহার করি)",
          "ok": true
        },
        {
          "t": "I do not use it. I tell my supervisor. (ব্যবহার করি না, জানাই)",
          "ok": false
        },
        {
          "t": "I ask for a guard. (গার্ড চাই)",
          "ok": false
        }
      ],
      "why": "গার্ড ছাড়া যন্ত্র বিপজ্জনক।"
    }
  ],
  "speak": [
    0,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "Bring me the grinder.",
      "bn": "গ্রাইন্ডারটা আনো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Here is the grinder.",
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
      "boss": "Is this cable okay?",
      "bn": "এই তার কি ঠিক আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. It is damaged. I will not use it.",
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
      "boss": "Which metal is this?",
      "bn": "এটা কোন ধাতু?",
      "choices": [
        {
          "stars": 3,
          "en": "I will check, sir. I do not want to guess.",
          "reply": "Good. Ask the supervisor.",
          "replyBn": "ভালো। সুপারভাইজারকে জিজ্ঞেস করো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Steel.",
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
      "q": "ফাটা তার টেপ দিয়ে ব্যবহার করা ঠিক।",
      "a": false,
      "why": "নষ্ট তার ব্যবহার করবেন না।"
    },
    {
      "q": "\"Steel\" মানে ইস্পাত।",
      "a": true,
      "why": "steel = ইস্পাত।"
    },
    {
      "q": "কাজের আগে মেশিন ও তার দেখা উচিত।",
      "a": true,
      "why": "নিরাপত্তা।"
    },
    {
      "q": "গার্ড খোলা গ্রাইন্ডার ব্যবহার করা যায়।",
      "a": false,
      "why": "ব্যবহার করবেন না।"
    },
    {
      "q": "ধাতুর নাম না জানলে আন্দাজ করা ভালো।",
      "a": false,
      "why": "জিজ্ঞেস করুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Please give me the grinder.",
        "bn": "আমাকে গ্রাইন্ডারটা দিন, প্লিজ।"
      },
      {
        "en": "I need more electrodes.",
        "bn": "আমার আরও ইলেকট্রোড দরকার।"
      },
      {
        "en": "This cable is damaged.",
        "bn": "এই তার নষ্ট।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Drawings, Measuring, Fit-up & Checking",
    "id": "wl-plans"
  }
};
