window.LESSON = {
  "id": "sh-price",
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
    "নতুন সেলসম্যান",
    "দক্ষ সেলসম্যান",
    "ভরসার সেলসম্যান"
  ],
  "who": "সেলসম্যান / ক্যাশিয়ার / শপ অ্যাসিস্ট্যান্ট",
  "title": "Prices, Totals, Change & Receipts",
  "titleBn": "দাম, মোট, ভাংতি ও রসিদ",
  "scene": "O*NET: দাম ও মোট হিসাব, ভাংতি ও রসিদ। ১৩ ও ৩০, ১৫ ও ৫০ — ভুল শুনলে টাকা কম-বেশি হয়।",
  "hook": {
    "en": "That is fifteen dollars, not fifty.",
    "bn": "এটা পনেরো ডলার, পঞ্চাশ নয়।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "That is five dollars.",
      "bn": "এটা পাঁচ ডলার।",
      "pr": "দ্যাট ইজ ফাইভ ডলার্স।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The total is fifteen dollars.",
      "bn": "মোট পনেরো ডলার।",
      "pr": "দ্য টোটাল ইজ ফিফটিন ডলার্স।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Here is your change.",
      "bn": "এই নিন আপনার ভাংতি।",
      "pr": "হিয়ার ইজ ইওর চেঞ্জ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Do you want a receipt?",
      "bn": "আপনি কি রসিদ চান?",
      "pr": "ডু ইউ ওয়ান্ট আ রিসিট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How much is this?",
      "bn": "এটার দাম কত?",
      "pr": "হাউ মাচ ইজ দিস?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Sorry, the price is wrong.",
      "bn": "দুঃখিত, দাম ভুল।",
      "pr": "সরি, দ্য প্রাইস ইজ রং।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Thirteen or thirty?",
      "bn": "তেরো না ত্রিশ?",
      "pr": "থার্টিন অর থার্টি?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Fifteen or fifty?",
      "bn": "পনেরো না পঞ্চাশ?",
      "pr": "ফিফটিন অর ফিফটি?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Count the change again.",
      "bn": "ভাংতি আবার গোনো।",
      "pr": "কাউন্ট দ্য চেঞ্জ অ্যাগেইন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Please say the price again.",
      "bn": "দাম আবার বলুন।",
      "pr": "প্লিজ সে দ্য প্রাইস অ্যাগেইন।"
    }
  ],
  "traps": [
    {
      "title": "Thirteen, Thirty, Thirsty",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Thirteen",
          "note": "তেরো",
          "say": "Thirteen"
        },
        {
          "en": "Thirty",
          "note": "ত্রিশ",
          "say": "Thirty"
        },
        {
          "en": "Thirsty",
          "note": "তৃষ্ণার্ত",
          "say": "Thirsty"
        }
      ],
      "tip": "13 = thirteen, 30 = thirty।"
    },
    {
      "title": "Fifteen, Fifty, Fifth",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Fifteen",
          "note": "পনেরো",
          "say": "Fifteen"
        },
        {
          "en": "Fifty",
          "note": "পঞ্চাশ",
          "say": "Fifty"
        },
        {
          "en": "Fifth",
          "note": "পঞ্চম",
          "say": "Fifth"
        }
      ],
      "tip": "15 = fifteen, 50 = fifty।"
    },
    {
      "title": "Change, Chance, Charge",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Change",
          "note": "ভাংতি",
          "say": "Change"
        },
        {
          "en": "Chance",
          "note": "সুযোগ",
          "say": "Chance"
        },
        {
          "en": "Charge",
          "note": "খরচ",
          "say": "Charge"
        }
      ],
      "tip": "\"change\" মানে ভাংতি।"
    }
  ],
  "listening": [
    {
      "say": "The total is fifteen dollars.",
      "options": [
        {
          "t": "মোট পনেরো ডলার",
          "ok": true
        },
        {
          "t": "মোট পঞ্চাশ ডলার",
          "ok": false
        },
        {
          "t": "মোট পাঁচ ডলার",
          "ok": false
        }
      ],
      "why": "fifteen = ১৫।"
    },
    {
      "say": "Here is your change.",
      "options": [
        {
          "t": "এই নিন আপনার ভাংতি",
          "ok": true
        },
        {
          "t": "এটা আপনার রসিদ",
          "ok": false
        },
        {
          "t": "আপনি টাকা দিন",
          "ok": false
        }
      ],
      "why": "change মানে ভাংতি।"
    },
    {
      "say": "Thirteen or thirty?",
      "options": [
        {
          "t": "তেরো না ত্রিশ",
          "ok": true
        },
        {
          "t": "পনেরো না পঞ্চাশ",
          "ok": false
        },
        {
          "t": "তিন না ত্রিশ",
          "ok": false
        }
      ],
      "why": "thirteen আর thirty আলাদা।"
    },
    {
      "say": "Count the change again.",
      "options": [
        {
          "t": "ভাংতি আবার গোনো",
          "ok": true
        },
        {
          "t": "ভাংতি ফেলো",
          "ok": false
        },
        {
          "t": "ভাংতি দিও না",
          "ok": false
        }
      ],
      "why": "again মানে আবার।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ভাংতি\" (ইংরেজিতে লিখুন)",
      "answers": [
        "change"
      ],
      "show": "Change",
      "why": "Change = ভাংতি।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "The total is fifteen dollars.",
      "answers": [
        "the total is fifteen dollars"
      ],
      "show": "The total is fifteen dollars.",
      "why": "dollars = ডলার।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Do you want a ___?",
      "answers": [
        "receipt"
      ],
      "show": "receipt",
      "why": "receipt = রসিদ।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "বিল করার ধাপ কোন ক্রমে?",
      "steps": [
        {
          "en": "Scan the items",
          "bn": "পণ্য স্ক্যান করুন"
        },
        {
          "en": "Say the total",
          "bn": "মোট বলুন"
        },
        {
          "en": "Take the money",
          "bn": "টাকা নিন"
        },
        {
          "en": "Give the change and the receipt",
          "bn": "ভাংতি ও রসিদ দিন"
        }
      ],
      "why": "O*NET: মোট হিসাব, ভাংতি ও রসিদ।"
    },
    {
      "ask": "দাম নিয়ে সন্দেহ। কী করবেন?",
      "steps": [
        {
          "en": "Stop",
          "bn": "থামুন"
        },
        {
          "en": "Check the tag",
          "bn": "ট্যাগ দেখুন"
        },
        {
          "en": "Ask the manager",
          "bn": "ম্যানেজারকে জিজ্ঞেস করুন"
        },
        {
          "en": "Tell the customer",
          "bn": "গ্রাহককে বলুন"
        }
      ],
      "why": "ভুল দামে ক্ষতি।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "গ্রাহক বললেন 'fifty', আপনি 'fifteen' শুনেছেন।",
      "options": [
        {
          "t": "I take fifteen. (পনেরো নিই)",
          "ok": true
        },
        {
          "t": "I ask again. (আবার জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I show the number. (সংখ্যা দেখাই)",
          "ok": false
        }
      ],
      "why": "১৫ ও ৫০ গুলিয়ে ফেলবেন না।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ভাংতি গুনতে ভুল করেছেন।",
      "options": [
        {
          "t": "I give it. (দিই)",
          "ok": true
        },
        {
          "t": "I count again. (আবার গুনি)",
          "ok": false
        },
        {
          "t": "I ask a friend. (সহকর্মীকে জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "ভুল ভাংতিতে ক্ষতি।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "দামের ট্যাগ নেই।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I ask the manager. (ম্যানেজারকে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I check. (দেখি)",
          "ok": false
        }
      ],
      "why": "আন্দাজে দাম নয়।"
    }
  ],
  "speak": [
    1,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "How much is this?",
      "bn": "এটার দাম কত?",
      "choices": [
        {
          "stars": 3,
          "en": "It is fifteen dollars, madam. One five, not five zero.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Fifteen.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Fifty?",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Is my change right?",
      "bn": "আমার ভাংতি কি ঠিক?",
      "choices": [
        {
          "stars": 3,
          "en": "Let me count again, sir. Here you are.",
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
          "en": "Maybe.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "I want a receipt.",
      "bn": "আমি রসিদ চাই।",
      "choices": [
        {
          "stars": 3,
          "en": "Of course, sir. Here is your receipt.",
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
          "en": "No.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "The price is wrong.",
      "bn": "দাম ভুল।",
      "choices": [
        {
          "stars": 3,
          "en": "I am sorry, madam. I will check with the manager.",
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
          "en": "It is right.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "১৫ আর ৫০ একই শোনায়, কাজেই গুলিয়ে ফেললে ক্ষতি নেই।",
      "a": false,
      "why": "আবার জিজ্ঞেস করুন।"
    },
    {
      "q": "\"Thirteen\" মানে ১৩।",
      "a": true,
      "why": "thirteen=13।"
    },
    {
      "q": "O*NET: দাম ও মোট হিসাব সেলসপার্সনের কাজ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "ভাংতি দেওয়ার আগে আবার গোনা ভালো।",
      "a": true,
      "why": "ভুল কমে।"
    },
    {
      "q": "দাম জানা না থাকলে আন্দাজে বলা ঠিক।",
      "a": false,
      "why": "ম্যানেজারকে জিজ্ঞেস করুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "The total is fifteen dollars.",
        "bn": "মোট পনেরো ডলার।"
      },
      {
        "en": "Here is your change.",
        "bn": "এই নিন আপনার ভাংতি।"
      },
      {
        "en": "Do you want a receipt?",
        "bn": "আপনি কি রসিদ চান?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Cash, Cards & Counting the Drawer",
    "id": "sh-pay"
  }
};
