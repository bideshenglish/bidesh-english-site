window.LESSON = {
  "id": "gar-fabric",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    2,
    6,
    9
  ],
  "ranks": [
    "নতুন সেলাই কর্মী",
    "দক্ষ সেলাই কর্মী",
    "ভরসার সেলাই কর্মী"
  ],
  "who": "গার্মেন্টস কর্মী",
  "title": "Fabric, Parts & Operations",
  "titleBn": "কাপড়, অংশ ও সেলাইয়ের কাজ",
  "scene": "কলার, হাতা, হেম, সিম। অংশের নাম আর কাজের নির্দেশ ঠিকভাবে বুঝলে ভুল সেলাই কমে।",
  "hook": {
    "en": "Sew the collar to the neck.",
    "bn": "কলারটা গলায় সেলাই করো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Which part should I sew?",
      "bn": "আমি কোন অংশ সেলাই করব?",
      "pr": "হুইচ পার্ট শুড আই সো?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Which side is the front?",
      "bn": "কোন দিকটা সামনের?",
      "pr": "হুইচ সাইড ইজ দ্য ফ্রন্ট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How wide is the seam?",
      "bn": "সিম কত চওড়া?",
      "pr": "হাউ ওয়াইড ইজ দ্য সিম?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please show me a sample.",
      "bn": "দয়া করে একটা নমুনা দেখান।",
      "pr": "প্লিজ শো মি আ স্যাম্পল।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I have finished this bundle.",
      "bn": "আমি এই বান্ডিল শেষ করেছি।",
      "pr": "আই হ্যাভ ফিনিশড দিস বান্ডল।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where do I put the finished pieces?",
      "bn": "তৈরি টুকরো কোথায় রাখব?",
      "pr": "হোয়্যার ডু আই পুট দ্য ফিনিশড পিসেস?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Sew the collar to the neck.",
      "bn": "কলারটা গলায় সেলাই করো।",
      "pr": "সো দ্য কলার টু দ্য নেক।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Sew the sleeve to the body.",
      "bn": "হাতা শরীরের অংশে সেলাই করো।",
      "pr": "সো দ্য স্লিভ টু দ্য বডি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Fold the hem and sew it.",
      "bn": "হেম ভাঁজ করে সেলাই করো।",
      "pr": "ফোল্ড দ্য হেম অ্যান্ড সো ইট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Match the same colour and size.",
      "bn": "একই রং ও মাপ মেলাও।",
      "pr": "ম্যাচ দ্য সেম কালার অ্যান্ড সাইজ।"
    }
  ],
  "traps": [
    {
      "title": "Collar, Color, Caller",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Collar",
          "note": "কলার",
          "say": "Collar"
        },
        {
          "en": "Color",
          "note": "রং",
          "say": "Color"
        },
        {
          "en": "Caller",
          "note": "যে ফোন করে",
          "say": "Caller"
        }
      ],
      "tip": "\"the collar\" মানে কলার।"
    },
    {
      "title": "Sleeve, Sleep, Slip",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Sleeve",
          "note": "হাতা",
          "say": "Sleeve"
        },
        {
          "en": "Sleep",
          "note": "ঘুম",
          "say": "Sleep"
        },
        {
          "en": "Slip",
          "note": "পিছলে যাওয়া",
          "say": "Slip"
        }
      ],
      "tip": "\"the sleeve\" মানে জামার হাতা।"
    },
    {
      "title": "Hem, Him, Hen",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Hem",
          "note": "কাপড়ের কিনারা, হেম",
          "say": "Hem"
        },
        {
          "en": "Him",
          "note": "তাকে",
          "say": "Him"
        },
        {
          "en": "Hen",
          "note": "মুরগি",
          "say": "Hen"
        }
      ],
      "tip": "\"the hem\" মানে কাপড়ের ধার ভাঁজ করা অংশ।"
    }
  ],
  "listening": [
    {
      "say": "Sew the collar to the neck.",
      "options": [
        {
          "t": "কলারটা গলায় সেলাই করো",
          "ok": true
        },
        {
          "t": "কলার কেটে ফেলো",
          "ok": false
        },
        {
          "t": "গলা বন্ধ করো",
          "ok": false
        }
      ],
      "why": "sew মানে সেলাই করা।"
    },
    {
      "say": "Sew the sleeve to the body.",
      "options": [
        {
          "t": "হাতা শরীরের অংশে সেলাই করো",
          "ok": true
        },
        {
          "t": "হাতা কেটে ফেলো",
          "ok": false
        },
        {
          "t": "হাতা ফেলে দাও",
          "ok": false
        }
      ],
      "why": "sleeve মানে হাতা।"
    },
    {
      "say": "Fold the hem and sew it.",
      "options": [
        {
          "t": "হেম ভাঁজ করে সেলাই করো",
          "ok": true
        },
        {
          "t": "হেম কেটে ফেলো",
          "ok": false
        },
        {
          "t": "হেম ইস্ত্রি করো না",
          "ok": false
        }
      ],
      "why": "fold মানে ভাঁজ করা।"
    },
    {
      "say": "Match the same colour and size.",
      "options": [
        {
          "t": "একই রং ও মাপ মেলাও",
          "ok": true
        },
        {
          "t": "আলাদা রং মেলাও",
          "ok": false
        },
        {
          "t": "মাপ ভুলে যাও",
          "ok": false
        }
      ],
      "why": "match মানে মেলানো।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"হাতা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "sleeve"
      ],
      "show": "Sleeve",
      "why": "Sleeve = জামার হাতা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Fold the hem and sew it.",
      "answers": [
        "fold the hem and sew it"
      ],
      "show": "Fold the hem and sew it.",
      "why": "fold = ভাঁজ করা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Sew the ___ to the neck.",
      "answers": [
        "collar"
      ],
      "show": "collar",
      "why": "collar = কলার।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "একটা শার্ট সেলাই। সাধারণ ক্রম কোনটা?",
      "steps": [
        {
          "en": "Sew the shoulder seams",
          "bn": "কাঁধের সিম সেলাই করুন"
        },
        {
          "en": "Sew the collar to the neck",
          "bn": "কলার গলায় সেলাই করুন"
        },
        {
          "en": "Sew the sleeves to the body",
          "bn": "হাতা শরীরে সেলাই করুন"
        },
        {
          "en": "Fold and sew the hem",
          "bn": "হেম ভাঁজ করে সেলাই করুন"
        }
      ],
      "why": "কারখানাভেদে ক্রম আলাদা হতে পারে। আপনার সুপারভাইজারের ক্রম মানুন।"
    },
    {
      "ask": "নতুন স্টাইলের কাজ। কী করবেন?",
      "steps": [
        {
          "en": "Ask for a sample",
          "bn": "নমুনা চান"
        },
        {
          "en": "Look at the sample carefully",
          "bn": "নমুনা মন দিয়ে দেখুন"
        },
        {
          "en": "Ask: Which side is the front?",
          "bn": "জিজ্ঞেস করুন: সামনে কোনটা?"
        },
        {
          "en": "Sew one piece and ask them to check",
          "bn": "একটা সেলাই করে দেখিয়ে নিন"
        }
      ],
      "why": "আগে একটা দেখিয়ে নিলে পুরো বান্ডিল নষ্ট হয় না।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "কোন দিক সামনের বুঝতে পারছেন না।",
      "options": [
        {
          "t": "I guess and sew. (আন্দাজে সেলাই করি)",
          "ok": true
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I look at the sample. (নমুনা দেখি)",
          "ok": false
        }
      ],
      "why": "ভুল সেলাই খুলতে অনেক সময় লাগে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "দুটো টুকরোর মাপ আলাদা।",
      "options": [
        {
          "t": "I sew them together. (সেলাই করে ফেলি)",
          "ok": true
        },
        {
          "t": "I stop and tell the supervisor. (থেমে জানাই)",
          "ok": false
        },
        {
          "t": "I check the size label. (সাইজ লেবেল দেখি)",
          "ok": false
        }
      ],
      "why": "মাপ না মিললে পোশাক নষ্ট।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "বান্ডিল শেষ।",
      "options": [
        {
          "t": "I leave it on the table. (টেবিলে রেখে যাই)",
          "ok": true
        },
        {
          "t": "I put it in the right place. (ঠিক জায়গায় রাখি)",
          "ok": false
        },
        {
          "t": "I tell the supervisor. (জানাই)",
          "ok": false
        }
      ],
      "why": "ঠিক জায়গায় না রাখলে অন্যের কাজে গোলমাল।"
    }
  ],
  "speak": [
    0,
    3,
    5
  ],
  "dialogue": [
    {
      "boss": "Sew the collar to the neck.",
      "bn": "কলারটা গলায় সেলাই করো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Which side is the front? Please show me a sample.",
          "reply": "Here. Look.",
          "replyBn": "এই যে। দেখো।",
          "tip": "দারুণ! নমুনা চাইলেন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Go.",
          "replyBn": "যাও।",
          "tip": "সামনে কোনটা জিজ্ঞেস করুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "I will show you.",
          "replyBn": "আমি দেখাব।",
          "tip": "\"Please show me\" বলুন।"
        }
      ]
    },
    {
      "boss": "Is this bundle finished?",
      "bn": "এই বান্ডিল কি শেষ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I have finished this bundle. Where do I put it?",
          "reply": "On the trolley.",
          "replyBn": "ট্রলিতে।",
          "tip": "দারুণ! শেষ ও পরের প্রশ্ন।"
        },
        {
          "stars": 2,
          "en": "Almost.",
          "reply": "Hurry.",
          "replyBn": "তাড়াতাড়ি।",
          "tip": "কত বাকি বলুন।"
        },
        {
          "stars": 1,
          "en": "Tomorrow.",
          "reply": "No. Today.",
          "replyBn": "না। আজ।",
          "tip": "আজ কত শেষ হবে বলুন।"
        }
      ]
    },
    {
      "boss": "Why is this sleeve too short?",
      "bn": "এই হাতা ছোট কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. I will check the size and fix it.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! ক্ষমা ও সমাধান।"
        },
        {
          "stars": 2,
          "en": "It was cut short.",
          "reply": "Check.",
          "replyBn": "দেখো।",
          "tip": "নিজেও দেখুন।"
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
      "boss": "Do you understand the instruction?",
      "bn": "নির্দেশ বুঝেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Sew the sleeve to the body, same colour and size.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! দোহরে নিশ্চিত।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Tell me.",
          "replyBn": "বলো।",
          "tip": "দোহরে বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Ask me.",
          "replyBn": "আমাকে জিজ্ঞেস করো।",
          "tip": "জিজ্ঞেস করুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "নির্দেশ দোহরে নিলে ভুল কমে।",
      "a": true,
      "why": "নিশ্চিত হওয়া যায়।"
    },
    {
      "q": "কোন দিক সামনের না জানলে আন্দাজে সেলাই করা ঠিক।",
      "a": false,
      "why": "জিজ্ঞেস করুন।"
    },
    {
      "q": "\"Sleeve\" মানে জামার হাতা।",
      "a": true,
      "why": "sleeve = হাতা।"
    },
    {
      "q": "\"Hem\" মানে কাপড়ের কিনারা ভাঁজ করা অংশ।",
      "a": true,
      "why": "hem = হেম।"
    },
    {
      "q": "বান্ডিল শেষে যেখানে-সেখানে রেখে যাওয়া যায়।",
      "a": false,
      "why": "ঠিক জায়গায় রাখুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Which part should I sew?",
        "bn": "আমি কোন অংশ সেলাই করব?"
      },
      {
        "en": "Which side is the front?",
        "bn": "কোন দিকটা সামনের?"
      },
      {
        "en": "Please show me a sample.",
        "bn": "দয়া করে একটা নমুনা দেখান।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কারখানার নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Needle, Machine & Posture Safety",
    "id": "gar-safety"
  }
};
