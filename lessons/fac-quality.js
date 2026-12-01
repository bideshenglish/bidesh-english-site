window.LESSON = {
  "id": "fac-quality",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    2,
    3,
    6,
    9
  ],
  "ranks": [
    "নতুন অপারেটর",
    "দক্ষ অপারেটর",
    "ভরসার অপারেটর"
  ],
  "who": "মেশিন অপারেটর",
  "title": "Quality Checks & Defects",
  "titleBn": "মান পরীক্ষা ও ত্রুটি",
  "scene": "ত্রুটিপূর্ণ পণ্য ধরতে পারাই ভালো অপারেটরের পরিচয়। গোনা, মাপা আর জানানো শিখুন।",
  "hook": {
    "en": "This part is defective. I will put it aside.",
    "bn": "এই অংশটা ত্রুটিপূর্ণ। আমি আলাদা করে রাখছি।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "This part is defective.",
      "bn": "এই অংশটা ত্রুটিপূর্ণ।",
      "pr": "দিস পার্ট ইজ ডিফেক্টিভ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "There is a crack here.",
      "bn": "এখানে ফাটল আছে।",
      "pr": "দেয়ার ইজ আ ক্র্যাক হিয়ার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The size is wrong.",
      "bn": "মাপ ভুল।",
      "pr": "দ্য সাইজ ইজ রং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where do I put the bad parts?",
      "bn": "খারাপ যন্ত্রাংশ কোথায় রাখব?",
      "pr": "হোয়্যার ডু আই পুট দ্য ব্যাড পার্টস?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I have made two hundred parts.",
      "bn": "আমি দুইশো যন্ত্রাংশ বানিয়েছি।",
      "pr": "আই হ্যাভ মেড টু হান্ড্রেড পার্টস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please check this one.",
      "bn": "দয়া করে এটা দেখুন।",
      "pr": "প্লিজ চেক দিস ওয়ান।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Check every part before you pack it.",
      "bn": "প্যাক করার আগে প্রতিটা যন্ত্রাংশ দেখো।",
      "pr": "চেক এভরি পার্ট বিফোর ইউ প্যাক ইট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the good parts in the green box.",
      "bn": "ভালোগুলো সবুজ বাক্সে রাখো।",
      "pr": "পুট দ্য গুড পার্টস ইন দ্য গ্রিন বক্স।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the bad parts in the red box.",
      "bn": "খারাপগুলো লাল বাক্সে রাখো।",
      "pr": "পুট দ্য ব্যাড পার্টস ইন দ্য রেড বক্স।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Our target is five hundred parts today.",
      "bn": "আজ আমাদের লক্ষ্য পাঁচশো যন্ত্রাংশ।",
      "pr": "আওয়ার টার্গেট ইজ ফাইভ হান্ড্রেড পার্টস টুডে।"
    }
  ],
  "traps": [
    {
      "title": "Defect, Detect, Defend",
      "intro": "শুরুটা এক।",
      "items": [
        {
          "en": "Defect",
          "note": "ত্রুটি",
          "say": "Defect"
        },
        {
          "en": "Detect",
          "note": "শনাক্ত করা",
          "say": "Detect"
        },
        {
          "en": "Defend",
          "note": "রক্ষা করা",
          "say": "Defend"
        }
      ],
      "tip": "\"defective\" মানে ত্রুটিপূর্ণ।"
    },
    {
      "title": "Crack, Crock, Track",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Crack",
          "note": "ফাটল",
          "say": "Crack"
        },
        {
          "en": "Crock",
          "note": "মাটির হাঁড়ি",
          "say": "Crock"
        },
        {
          "en": "Track",
          "note": "পথ, ট্র্যাক",
          "say": "Track"
        }
      ],
      "tip": "\"a crack\" মানে ফাটল।"
    },
    {
      "title": "Hundred, Hunger, Handed",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Hundred",
          "note": "একশো",
          "say": "Hundred"
        },
        {
          "en": "Hunger",
          "note": "ক্ষুধা",
          "say": "Hunger"
        },
        {
          "en": "Handed",
          "note": "হাতে দেওয়া",
          "say": "Handed"
        }
      ],
      "tip": "\"two hundred\" মানে দুইশো।"
    }
  ],
  "listening": [
    {
      "say": "Check every part before you pack it.",
      "options": [
        {
          "t": "প্যাক করার আগে প্রতিটা যন্ত্রাংশ দেখো",
          "ok": true
        },
        {
          "t": "না দেখে প্যাক করো",
          "ok": false
        },
        {
          "t": "যন্ত্রাংশ ফেলে দাও",
          "ok": false
        }
      ],
      "why": "check মানে দেখা। every মানে প্রতিটা।"
    },
    {
      "say": "Put the good parts in the green box.",
      "options": [
        {
          "t": "ভালোগুলো সবুজ বাক্সে রাখো",
          "ok": true
        },
        {
          "t": "ভালোগুলো লাল বাক্সে রাখো",
          "ok": false
        },
        {
          "t": "ভালোগুলো ফেলে দাও",
          "ok": false
        }
      ],
      "why": "good মানে ভালো। green box মানে সবুজ বাক্স।"
    },
    {
      "say": "Put the bad parts in the red box.",
      "options": [
        {
          "t": "খারাপগুলো লাল বাক্সে রাখো",
          "ok": true
        },
        {
          "t": "খারাপগুলো সবুজ বাক্সে রাখো",
          "ok": false
        },
        {
          "t": "খারাপগুলো প্যাক করো",
          "ok": false
        }
      ],
      "why": "bad মানে খারাপ।"
    },
    {
      "say": "Our target is five hundred parts today.",
      "options": [
        {
          "t": "আজ আমাদের লক্ষ্য পাঁচশো যন্ত্রাংশ",
          "ok": true
        },
        {
          "t": "আজ আমাদের লক্ষ্য একশো",
          "ok": false
        },
        {
          "t": "আজ ছুটি",
          "ok": false
        }
      ],
      "why": "target মানে লক্ষ্য।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ত্রুটি\" (ইংরেজিতে লিখুন)",
      "answers": [
        "defect",
        "fault",
        "error"
      ],
      "show": "Defect",
      "why": "Defect = ত্রুটি।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "The size is wrong.",
      "answers": [
        "the size is wrong"
      ],
      "show": "The size is wrong.",
      "why": "wrong = ভুল।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "I have made two ___ parts.",
      "answers": [
        "hundred"
      ],
      "show": "hundred",
      "why": "hundred = একশো।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "পণ্য যাচাই। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Look at the part carefully",
          "bn": "যন্ত্রাংশ ভালো করে দেখুন"
        },
        {
          "en": "Measure if needed",
          "bn": "দরকারে মাপুন"
        },
        {
          "en": "Put good parts in the green box",
          "bn": "ভালো সবুজ বাক্সে রাখুন"
        },
        {
          "en": "Put bad parts in the red box",
          "bn": "খারাপ লাল বাক্সে রাখুন"
        }
      ],
      "why": "ভালো ও খারাপ মিশে গেলে গ্রাহকের কাছে ত্রুটিপূর্ণ জিনিস যায়।"
    },
    {
      "ask": "একই ত্রুটি বারবার আসছে। কী করবেন?",
      "steps": [
        {
          "en": "Stop the machine",
          "bn": "মেশিন থামান"
        },
        {
          "en": "Tell the leader: Many parts are defective",
          "bn": "লিডারকে জানান: অনেক ত্রুটিপূর্ণ"
        },
        {
          "en": "Show the bad parts",
          "bn": "খারাপ যন্ত্রাংশ দেখান"
        },
        {
          "en": "Wait for instructions",
          "bn": "নির্দেশের অপেক্ষা করুন"
        }
      ],
      "why": "একটা সমস্যার কারণ খুঁজে বের করলে পুরো লাইন বাঁচে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "একটা যন্ত্রাংশে ফাটল, কিন্তু টার্গেট বাকি।",
      "options": [
        {
          "t": "I put it in the good box. (ভালোর বাক্সে রাখি)",
          "ok": true
        },
        {
          "t": "I put it in the bad box. (খারাপের বাক্সে রাখি)",
          "ok": false
        },
        {
          "t": "I tell the leader. (লিডারকে জানাই)",
          "ok": false
        }
      ],
      "why": "ত্রুটিপূর্ণ জিনিস পাঠালে সুনাম নষ্ট হয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "টার্গেট ধরতে গিয়ে না দেখেই প্যাক করছেন।",
      "options": [
        {
          "t": "I pack fast without checking. (না দেখে প্যাক করি)",
          "ok": true
        },
        {
          "t": "I check each part. (প্রতিটা দেখি)",
          "ok": false
        },
        {
          "t": "I tell the leader I am slow. (ধীর বলে জানাই)",
          "ok": false
        }
      ],
      "why": "মান আগে, গতি পরে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "মাপ ভুল বুঝতে পারছেন না।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I ask the leader. (লিডারকে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I measure again. (আবার মাপি)",
          "ok": false
        }
      ],
      "why": "আন্দাজে ভুল হয়।"
    }
  ],
  "speak": [
    0,
    3,
    5
  ],
  "dialogue": [
    {
      "boss": "How many good parts did you make?",
      "bn": "কয়টা ভালো যন্ত্রাংশ বানিয়েছ?",
      "choices": [
        {
          "stars": 3,
          "en": "I made two hundred good parts and five bad parts, sir.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! ভালো ও খারাপ দুটোরই হিসাব।"
        },
        {
          "stars": 2,
          "en": "Two hundred.",
          "reply": "And bad ones?",
          "replyBn": "খারাপগুলো?",
          "tip": "খারাপের সংখ্যাও বলুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Count now.",
          "replyBn": "এখন গুনো।",
          "tip": "গুনে রাখুন।"
        }
      ]
    },
    {
      "boss": "Why is this part in the good box?",
      "bn": "এই যন্ত্রাংশ ভালোর বাক্সে কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. It was my mistake. I will check again.",
          "reply": "Be careful.",
          "replyBn": "সাবধান থেকো।",
          "tip": "দারুণ! স্বীকার করলেন।"
        },
        {
          "stars": 2,
          "en": "It looks good.",
          "reply": "It has a crack.",
          "replyBn": "এতে ফাটল।",
          "tip": "আরও ভালো করে দেখুন।"
        },
        {
          "stars": 1,
          "en": "Not me.",
          "reply": "Who then?",
          "replyBn": "তাহলে কে?",
          "tip": "দোষ দেবেন না।"
        }
      ]
    },
    {
      "boss": "Can you reach the target today?",
      "bn": "আজ কি টার্গেট ছুঁতে পারবে?",
      "choices": [
        {
          "stars": 3,
          "en": "I will try, sir. But I will not pack bad parts.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! মান ঠিক রাখার কথা বললেন।"
        },
        {
          "stars": 2,
          "en": "Maybe.",
          "reply": "Please try.",
          "replyBn": "চেষ্টা করো।",
          "tip": "স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Why not?",
          "replyBn": "কেন না?",
          "tip": "কারণ বলুন।"
        }
      ]
    },
    {
      "boss": "What is wrong with this part?",
      "bn": "এই যন্ত্রাংশে কী সমস্যা?",
      "choices": [
        {
          "stars": 3,
          "en": "There is a crack here, sir, and the size is wrong.",
          "reply": "Thank you. I will check.",
          "replyBn": "ধন্যবাদ। আমি দেখছি।",
          "tip": "দারুণ! স্পষ্ট বললেন।"
        },
        {
          "stars": 2,
          "en": "It is bad.",
          "reply": "How?",
          "replyBn": "কীভাবে?",
          "tip": "সমস্যা বলুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Look again.",
          "replyBn": "আবার দেখো।",
          "tip": "ভালো করে দেখে বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "ত্রুটিপূর্ণ যন্ত্রাংশ ভালোর সাথে মেশানো উচিত নয়।",
      "a": true,
      "why": "আলাদা বাক্সে রাখুন।"
    },
    {
      "q": "টার্গেট ছুঁতে না দেখেই প্যাক করা ভালো।",
      "a": false,
      "why": "আগে মান।"
    },
    {
      "q": "\"Defective\" মানে ত্রুটিপূর্ণ।",
      "a": true,
      "why": "defective = ত্রুটিপূর্ণ।"
    },
    {
      "q": "\"Two hundred\" মানে দুইশো।",
      "a": true,
      "why": "hundred = একশো।"
    },
    {
      "q": "একই ত্রুটি বারবার হলে লিডারকে জানানো উচিত।",
      "a": true,
      "why": "কারণ খুঁজে বের করতে।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "This part is defective.",
        "bn": "এই অংশটা ত্রুটিপূর্ণ।"
      },
      {
        "en": "Where do I put the bad parts?",
        "bn": "খারাপ যন্ত্রাংশ কোথায় রাখব?"
      },
      {
        "en": "Please check this one.",
        "bn": "দয়া করে এটা দেখুন।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কারখানার নিয়ম ও লাইন লিডারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Line Leader, Teamwork & Handover",
    "id": "fac-line"
  }
};
