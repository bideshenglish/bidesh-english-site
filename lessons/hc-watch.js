window.LESSON = {
  "id": "hc-watch",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    2,
    3,
    4
  ],
  "ranks": [
    "নতুন সহায়ক",
    "দক্ষ সহায়ক",
    "ভরসার সহায়ক"
  ],
  "who": "হেলথকেয়ার সহায়ক",
  "title": "Watching, Vital Signs & Reporting",
  "titleBn": "নজর রাখা, ভাইটাল সাইন ও রিপোর্ট",
  "scene": "O*NET: রোগীর আচরণ ও লক্ষণ নার্সকে জানানো, ভাইটাল সাইন লেখা, চিকিৎসা দরকার এমন লক্ষণ নজরে রাখা সহায়কের কাজ। স্বাভাবিক মান আন্দাজ নয়, হাসপাতালের নিয়ম দেখুন।",
  "hook": {
    "en": "Nurse, he looks worse.",
    "bn": "নার্স, তাকে আরও খারাপ দেখাচ্ছে।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Nurse, he looks worse.",
      "bn": "নার্স, তাকে আরও খারাপ দেখাচ্ছে।",
      "pr": "নার্স, হি লুকস ওয়ার্স।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "She is breathing fast.",
      "bn": "সে দ্রুত শ্বাস নিচ্ছে।",
      "pr": "শি ইজ ব্রিদিং ফাস্ট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "He says he has pain.",
      "bn": "সে বলছে তার ব্যথা।",
      "pr": "হি সেজ হি হ্যাজ পেইন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "She is very hot.",
      "bn": "সে খুব গরম।",
      "pr": "শি ইজ ভেরি হট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can you come and see her now?",
      "bn": "আপনি কি এখনই এসে দেখতে পারেন?",
      "pr": "ক্যান ইউ কাম অ্যান্ড সি হার নাউ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will check again in a few minutes.",
      "bn": "আমি কয়েক মিনিট পরে আবার দেখব।",
      "pr": "আই উইল চেক অগেইন ইন আ ফিউ মিনিটস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Write the numbers on the chart straight away.",
      "bn": "সংখ্যাগুলো সাথে সাথে চার্টে লিখুন।",
      "pr": "রাইট দ্য নাম্বারস অন দ্য চার্ট স্ট্রেইট অওয়ে।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Take his temperature and pulse.",
      "bn": "তার তাপমাত্রা ও নাড়ি মাপুন।",
      "pr": "টেক হিজ টেম্পারেচার অ্যান্ড পালস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell the nurse if anything changes.",
      "bn": "কিছু বদলালে নার্সকে বলুন।",
      "pr": "টেল দ্য নার্স ইফ এনিথিং চেঞ্জেস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Weigh the patient and write it down.",
      "bn": "রোগীর ওজন মেপে লিখুন।",
      "pr": "ওয়ে দ্য পেশেন্ট অ্যান্ড রাইট ইট ডাউন।"
    }
  ],
  "traps": [
    {
      "title": "Pain, Pane, Paint",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Pain",
          "note": "ব্যথা",
          "say": "Pain"
        },
        {
          "en": "Pane",
          "note": "জানালার কাচ",
          "say": "Pane"
        },
        {
          "en": "Paint",
          "note": "রং",
          "say": "Paint"
        }
      ],
      "tip": "\"pain\" মানে ব্যথা।"
    },
    {
      "title": "Breathe, Bread, Brother",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Breathe",
          "note": "শ্বাস নেওয়া",
          "say": "Breathe"
        },
        {
          "en": "Bread",
          "note": "রুটি",
          "say": "Bread"
        },
        {
          "en": "Brother",
          "note": "ভাই",
          "say": "Brother"
        }
      ],
      "tip": "\"breathe\" মানে শ্বাস নেওয়া।"
    },
    {
      "title": "Weigh, Way, Wear",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Weigh",
          "note": "ওজন করা",
          "say": "Weigh"
        },
        {
          "en": "Way",
          "note": "পথ",
          "say": "Way"
        },
        {
          "en": "Wear",
          "note": "পরা",
          "say": "Wear"
        }
      ],
      "tip": "\"weigh\" মানে ওজন করা।"
    }
  ],
  "listening": [
    {
      "say": "She is breathing fast.",
      "options": [
        {
          "t": "সে দ্রুত শ্বাস নিচ্ছে",
          "ok": true
        },
        {
          "t": "সে ধীরে হাঁটছে",
          "ok": false
        },
        {
          "t": "সে ঘুমাচ্ছে",
          "ok": false
        }
      ],
      "why": "fast মানে দ্রুত।"
    },
    {
      "say": "He says he has pain.",
      "options": [
        {
          "t": "সে বলছে তার ব্যথা",
          "ok": true
        },
        {
          "t": "সে বলছে সে ভালো",
          "ok": false
        },
        {
          "t": "সে বলছে সে ক্ষুধার্ত",
          "ok": false
        }
      ],
      "why": "pain মানে ব্যথা।"
    },
    {
      "say": "Write the numbers on the chart straight away.",
      "options": [
        {
          "t": "সংখ্যাগুলো সাথে সাথে চার্টে লিখুন",
          "ok": true
        },
        {
          "t": "পরে লিখবেন",
          "ok": false
        },
        {
          "t": "লিখবেন না",
          "ok": false
        }
      ],
      "why": "straight away মানে সাথে সাথে।"
    },
    {
      "say": "Tell the nurse if anything changes.",
      "options": [
        {
          "t": "কিছু বদলালে নার্সকে বলুন",
          "ok": true
        },
        {
          "t": "কাউকে বলবেন না",
          "ok": false
        },
        {
          "t": "পরে বলুন",
          "ok": false
        }
      ],
      "why": "changes মানে বদলায়।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ব্যথা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "pain"
      ],
      "show": "Pain",
      "why": "Pain = ব্যথা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Nurse, he looks worse.",
      "answers": [
        "nurse he looks worse"
      ],
      "show": "Nurse, he looks worse.",
      "why": "worse = আরও খারাপ।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Tell the nurse if anything ___.",
      "answers": [
        "changes"
      ],
      "show": "changes",
      "why": "changes = বদলায়।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "রোগীকে খারাপ দেখাচ্ছে। কোন ক্রমে?",
      "steps": [
        {
          "en": "Stay with the patient",
          "bn": "রোগীর সাথে থাকুন"
        },
        {
          "en": "Call the nurse",
          "bn": "নার্সকে ডাকুন"
        },
        {
          "en": "Say what you see",
          "bn": "যা দেখছেন বলুন"
        },
        {
          "en": "Write the time",
          "bn": "সময় লিখুন"
        }
      ],
      "why": "O*NET: লক্ষণ নার্সকে জানানো।"
    },
    {
      "ask": "ভাইটাল সাইন নেওয়ার পরে কী?",
      "steps": [
        {
          "en": "Write the numbers",
          "bn": "সংখ্যা লিখুন"
        },
        {
          "en": "Check them again if odd",
          "bn": "অদ্ভুত লাগলে আবার মাপুন"
        },
        {
          "en": "Tell the nurse",
          "bn": "নার্সকে জানান"
        },
        {
          "en": "Wash your hands",
          "bn": "হাত ধুন"
        }
      ],
      "why": "সঠিক তথ্য জরুরি।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "রোগীর ব্যথা বাড়ছে, আপনি ভাবছেন ঠিক হয়ে যাবে।",
      "options": [
        {
          "t": "I wait. (অপেক্ষা করি)",
          "ok": true
        },
        {
          "t": "I tell the nurse. (নার্সকে বলি)",
          "ok": false
        },
        {
          "t": "I stay with them. (সাথে থাকি)",
          "ok": false
        }
      ],
      "why": "পরিবর্তন জানানো কাজ।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "মাপ নিয়ে পরে লিখব ভাবছেন।",
      "options": [
        {
          "t": "I write later. (পরে লিখি)",
          "ok": true
        },
        {
          "t": "I write now. (এখনই লিখি)",
          "ok": false
        },
        {
          "t": "I write it on the chart. (চার্টে লিখি)",
          "ok": false
        }
      ],
      "why": "ভুলে যেতে পারেন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "মাপ অদ্ভুত লাগছে, ভাবছেন কেউ দেখবে না।",
      "options": [
        {
          "t": "I write it. (লিখে দিই)",
          "ok": true
        },
        {
          "t": "I check again. (আবার মাপি)",
          "ok": false
        },
        {
          "t": "I tell the nurse. (নার্সকে জানাই)",
          "ok": false
        }
      ],
      "why": "ভুল সংখ্যা ক্ষতি করে।"
    }
  ],
  "speak": [
    0,
    1,
    4
  ],
  "dialogue": [
    {
      "boss": "What is wrong?",
      "bn": "কী হয়েছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Nurse, Mr Khan looks worse. He is breathing fast.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Problem.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Bad.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "When did it start?",
      "bn": "কখন শুরু হয়েছে?",
      "choices": [
        {
          "stars": 3,
          "en": "About ten minutes ago, nurse. I wrote the time.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Don't know.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Now.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Did you check his temperature?",
      "bn": "তাপমাত্রা মেপেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes. I wrote it on the chart. I will check again.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Thank you for telling me.",
      "bn": "আমাকে জানানোর জন্য ধন্যবাদ।",
      "choices": [
        {
          "stars": 3,
          "en": "You are welcome, nurse. I will stay with him.",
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
    }
  ],
  "quiz": [
    {
      "q": "লক্ষণ দেখে চুপ থাকা ঠিক।",
      "a": false,
      "why": "নার্সকে জানান।"
    },
    {
      "q": "\"Pain\" মানে ব্যথা।",
      "a": true,
      "why": "pain।"
    },
    {
      "q": "O*NET: লক্ষণ নার্সকে জানানো সহায়কের কাজ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "মাপ সাথে সাথে লিখুন।",
      "a": true,
      "why": "ভুল কমে।"
    },
    {
      "q": "স্বাভাবিক মান আন্দাজ করা ঠিক।",
      "a": false,
      "why": "নিয়ম দেখুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Nurse, he looks worse.",
        "bn": "নার্স, তাকে আরও খারাপ দেখাচ্ছে।"
      },
      {
        "en": "He says he has pain.",
        "bn": "সে বলছে তার ব্যথা।"
      },
      {
        "en": "Can you come and see her now?",
        "bn": "আপনি কি এখনই এসে দেখতে পারেন?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার হাসপাতালের নিয়ম, প্রশিক্ষণ ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Slips, Aggressive Patients & Emergencies",
    "id": "hc-safe"
  }
};
