window.LESSON = {
  "id": "cg-health",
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
    "নতুন কেয়ারগিভার",
    "দক্ষ কেয়ারগিভার",
    "ভরসার কেয়ারগিভার"
  ],
  "who": "কেয়ারগিভার (বয়স্ক ও শিশুর যত্ন)",
  "title": "Reporting Changes, Notes & Doctor Visits",
  "titleBn": "পরিবর্তন জানানো, নোট ও ডাক্তারের কাছে যাওয়া",
  "scene": "O*NET: অবস্থার পরিবর্তন সুপারভাইজারকে জানানো, সেবার রেকর্ড রাখা, নার্সের নির্দেশে দেখভাল, ডাক্তারের কাছে নেওয়া। ৬০% কাজে ভুলের পরিণতি খুব গুরুতর। ওষুধ বা ডোজ নিজে ঠিক করবেন না।",
  "hook": {
    "en": "He is different today. I must tell the nurse.",
    "bn": "সে আজ অন্যরকম। আমাকে নার্সকে বলতে হবে।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "She is different today.",
      "bn": "সে আজ অন্যরকম।",
      "pr": "শি ইজ ডিফারেন্ট টুডে।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "He did not eat today.",
      "bn": "সে আজ খায়নি।",
      "pr": "হি ডিড নট ইট টুডে।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "She has a fever.",
      "bn": "তার জ্বর।",
      "pr": "শি হ্যাজ আ ফিভার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I must tell the nurse.",
      "bn": "আমাকে নার্সকে বলতে হবে।",
      "pr": "আই মাস্ট টেল দ্য নার্স।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "It is time for the medicine.",
      "bn": "ওষুধের সময় হয়েছে।",
      "pr": "ইট ইজ টাইম ফর দ্য মেডিসিন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will take you to the doctor.",
      "bn": "আমি আপনাকে ডাক্তারের কাছে নিয়ে যাব।",
      "pr": "আই উইল টেক ইউ টু দ্য ডক্টর।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Write the time, the food and how he feels.",
      "bn": "সময়, খাবার ও সে কেমন আছে লেখো।",
      "pr": "রাইট দ্য টাইম, দ্য ফুড অ্যান্ড হাউ হি ফিলস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Follow the written instructions.",
      "bn": "লিখিত নির্দেশ মানো।",
      "pr": "ফলো দ্য রিটন ইনস্ট্রাকশনস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not change the medicine yourself.",
      "bn": "নিজে ওষুধ বদলিও না।",
      "pr": "ডু নট চেঞ্জ দ্য মেডিসিন ইওরসেলফ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell the nurse about any change.",
      "bn": "যেকোনো পরিবর্তন নার্সকে বলো।",
      "pr": "টেল দ্য নার্স অ্যাবাউট এনি চেঞ্জ।"
    }
  ],
  "traps": [
    {
      "title": "Nurse, Worse, Nose",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Nurse",
          "note": "নার্স",
          "say": "Nurse"
        },
        {
          "en": "Worse",
          "note": "আরও খারাপ",
          "say": "Worse"
        },
        {
          "en": "Nose",
          "note": "নাক",
          "say": "Nose"
        }
      ],
      "tip": "\"a nurse\" মানে নার্স।"
    },
    {
      "title": "Fever, Feeder, Favour",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Fever",
          "note": "জ্বর",
          "say": "Fever"
        },
        {
          "en": "Feeder",
          "note": "খাওয়ানোর পাত্র",
          "say": "Feeder"
        },
        {
          "en": "Favour",
          "note": "উপকার",
          "say": "Favour"
        }
      ],
      "tip": "\"a fever\" মানে জ্বর।"
    },
    {
      "title": "Doctor, Daughter, Dollar",
      "intro": "শুনতে কাছাকাছি।",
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
      "tip": "\"a doctor\" মানে ডাক্তার।"
    }
  ],
  "listening": [
    {
      "say": "She is different today.",
      "options": [
        {
          "t": "সে আজ অন্যরকম",
          "ok": true
        },
        {
          "t": "সে আজ ভালো",
          "ok": false
        },
        {
          "t": "সে আজ ঘুমাচ্ছে",
          "ok": false
        }
      ],
      "why": "different মানে অন্যরকম।"
    },
    {
      "say": "Write the time, the food and how he feels.",
      "options": [
        {
          "t": "সময়, খাবার ও সে কেমন আছে লেখো",
          "ok": true
        },
        {
          "t": "কিছু লিখো না",
          "ok": false
        },
        {
          "t": "শুধু সময় লেখো",
          "ok": false
        }
      ],
      "why": "write মানে লেখা।"
    },
    {
      "say": "Follow the written instructions.",
      "options": [
        {
          "t": "লিখিত নির্দেশ মানো",
          "ok": true
        },
        {
          "t": "নির্দেশ ছিঁড়ে ফেলো",
          "ok": false
        },
        {
          "t": "নিজের মতো করো",
          "ok": false
        }
      ],
      "why": "written মানে লিখিত।"
    },
    {
      "say": "Do not change the medicine yourself.",
      "options": [
        {
          "t": "নিজে ওষুধ বদলিও না",
          "ok": true
        },
        {
          "t": "নিজে ওষুধ বদলাও",
          "ok": false
        },
        {
          "t": "ওষুধ ফেলে দাও",
          "ok": false
        }
      ],
      "why": "yourself মানে নিজে।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"জ্বর\" (ইংরেজিতে লিখুন)",
      "answers": [
        "fever"
      ],
      "show": "Fever",
      "why": "Fever = জ্বর।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "I must tell the nurse.",
      "answers": [
        "i must tell the nurse"
      ],
      "show": "I must tell the nurse.",
      "why": "must = অবশ্যই।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Follow the ___ instructions.",
      "answers": [
        "written"
      ],
      "show": "written",
      "why": "written = লিখিত।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "কারো অবস্থা অন্যরকম দেখলে কোন ক্রমে?",
      "steps": [
        {
          "en": "Stay calm",
          "bn": "শান্ত থাকুন"
        },
        {
          "en": "Look and ask how they feel",
          "bn": "দেখুন ও জিজ্ঞেস করুন"
        },
        {
          "en": "Write what you see",
          "bn": "যা দেখলেন লিখুন"
        },
        {
          "en": "Tell the nurse or family",
          "bn": "নার্স বা পরিবারকে জানান"
        }
      ],
      "why": "O*NET: অবস্থার পরিবর্তন জানানো।"
    },
    {
      "ask": "ওষুধের সময়, কিন্তু নির্দেশ অস্পষ্ট। কী করবেন?",
      "steps": [
        {
          "en": "Do not guess",
          "bn": "আন্দাজ করবেন না"
        },
        {
          "en": "Read the written instructions",
          "bn": "লিখিত নির্দেশ পড়ুন"
        },
        {
          "en": "Ask the nurse or family",
          "bn": "নার্স বা পরিবারকে জিজ্ঞেস করুন"
        },
        {
          "en": "Write what you did",
          "bn": "কী করলেন লিখুন"
        }
      ],
      "why": "নিজে ঠিক করবেন না।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "তিনি আজ কিছু খাননি, আপনি কাউকে জানাননি।",
      "options": [
        {
          "t": "I wait. (অপেক্ষা করি)",
          "ok": true
        },
        {
          "t": "I tell the nurse. (নার্সকে জানাই)",
          "ok": false
        },
        {
          "t": "I write it down. (লিখে রাখি)",
          "ok": false
        }
      ],
      "why": "পরিবর্তন জানানো আপনার কাজ।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ওষুধ দেওয়ার নির্দেশ বুঝছেন না।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I ask the nurse. (নার্সকে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I read again. (আবার পড়ি)",
          "ok": false
        }
      ],
      "why": "ভুল গুরুতর হতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "তার জ্বর, বাড়ির লোক ঘুমাচ্ছে।",
      "options": [
        {
          "t": "I wait. (অপেক্ষা করি)",
          "ok": true
        },
        {
          "t": "I tell the family now. (এখনই জানাই)",
          "ok": false
        },
        {
          "t": "I write the time. (সময় লিখি)",
          "ok": false
        }
      ],
      "why": "জ্বর জানানো জরুরি।"
    }
  ],
  "speak": [
    0,
    3,
    5
  ],
  "dialogue": [
    {
      "boss": "How is she today?",
      "bn": "সে আজ কেমন?",
      "choices": [
        {
          "stars": 3,
          "en": "She did not eat, madam. She has a fever. I will tell the nurse.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Fine.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Same.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Give him the medicine now.",
      "bn": "তাকে এখনই ওষুধ দাও।",
      "choices": [
        {
          "stars": 3,
          "en": "Madam, please show me the written instruction first.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Fine.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Take her to the doctor.",
      "bn": "তাকে ডাক্তারের কাছে নিয়ে যাও।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will take the notes with me.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Later.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Did anything change?",
      "bn": "কিছু বদলেছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. He is more tired today. I wrote it down.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "No.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Don't know.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "ওষুধের নির্দেশ না বুঝলে আন্দাজে দেওয়া ঠিক।",
      "a": false,
      "why": "জিজ্ঞেস করুন।"
    },
    {
      "q": "\"Fever\" মানে জ্বর।",
      "a": true,
      "why": "fever।"
    },
    {
      "q": "O*NET: অবস্থার পরিবর্তন জানানো যত্নকর্মীর কাজ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "সেবার নোট লিখে রাখা ভালো।",
      "a": true,
      "why": "O*NET: রেকর্ড রাখা।"
    },
    {
      "q": "নিজে ওষুধ বদলে দেওয়া ঠিক।",
      "a": false,
      "why": "নার্সকে জিজ্ঞেস করুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "She is different today.",
        "bn": "সে আজ অন্যরকম।"
      },
      {
        "en": "She has a fever.",
        "bn": "তার জ্বর।"
      },
      {
        "en": "I must tell the nurse.",
        "bn": "আমাকে নার্সকে বলতে হবে।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Clean Hands, Infection & Staying Healthy",
    "id": "cg-clean"
  }
};
