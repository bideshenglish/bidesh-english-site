window.LESSON = {
  "id": "sh-return",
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
  "title": "Returns, Exchanges & Complaints",
  "titleBn": "ফেরত, বদল ও অভিযোগ",
  "scene": "O*NET: রিটার্ন ও এক্সচেঞ্জ সামলানো, অভিযোগ শোনা। ক্যাশিয়ারদের ৫৮% সপ্তাহে একবার রাগী গ্রাহক সামলাতে হয়।",
  "hook": {
    "en": "I am sorry. Let me help you.",
    "bn": "আমি দুঃখিত। আমি সাহায্য করছি।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Do you have the receipt?",
      "bn": "আপনার কাছে রসিদ আছে?",
      "pr": "ডু ইউ হ্যাভ দ্য রিসিট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "What is the problem?",
      "bn": "সমস্যা কী?",
      "pr": "হোয়াট ইজ দ্য প্রবলেম?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I am sorry about that.",
      "bn": "এ জন্য আমি দুঃখিত।",
      "pr": "আই অ্যাম সরি অ্যাবাউট দ্যাট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Would you like a refund or an exchange?",
      "bn": "আপনি কি টাকা ফেরত নেবেন না বদল?",
      "pr": "উড ইউ লাইক আ রিফান্ড অর অ্যান এক্সচেঞ্জ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Let me call the manager.",
      "bn": "আমি ম্যানেজারকে ডাকছি।",
      "pr": "লেট মি কল দ্য ম্যানেজার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please wait a moment.",
      "bn": "দয়া করে এক মুহূর্ত অপেক্ষা করুন।",
      "pr": "প্লিজ ওয়েট আ মোমেন্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "I want to return this.",
      "bn": "আমি এটা ফেরত দিতে চাই।",
      "pr": "আই ওয়ান্ট টু রিটার্ন দিস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "It is broken.",
      "bn": "এটা ভাঙা।",
      "pr": "ইট ইজ ব্রোকেন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "I want my money back.",
      "bn": "আমি আমার টাকা ফেরত চাই।",
      "pr": "আই ওয়ান্ট মাই মানি ব্যাক।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "The store policy is seven days.",
      "bn": "দোকানের নিয়ম সাত দিন।",
      "pr": "দ্য স্টোর পলিসি ইজ সেভেন ডেইজ।"
    }
  ],
  "traps": [
    {
      "title": "Refund, Return, Remind",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Refund",
          "note": "টাকা ফেরত",
          "say": "Refund"
        },
        {
          "en": "Return",
          "note": "ফেরত দেওয়া",
          "say": "Return"
        },
        {
          "en": "Remind",
          "note": "মনে করানো",
          "say": "Remind"
        }
      ],
      "tip": "\"a refund\" মানে টাকা ফেরত।"
    },
    {
      "title": "Exchange, Change, Excuse",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Exchange",
          "note": "বদল",
          "say": "Exchange"
        },
        {
          "en": "Change",
          "note": "ভাংতি",
          "say": "Change"
        },
        {
          "en": "Excuse",
          "note": "অজুহাত",
          "say": "Excuse"
        }
      ],
      "tip": "\"an exchange\" মানে বদলে অন্য পণ্য নেওয়া।"
    },
    {
      "title": "Complaint, Complete, Compare",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Complaint",
          "note": "অভিযোগ",
          "say": "Complaint"
        },
        {
          "en": "Complete",
          "note": "সম্পূর্ণ",
          "say": "Complete"
        },
        {
          "en": "Compare",
          "note": "তুলনা",
          "say": "Compare"
        }
      ],
      "tip": "\"a complaint\" মানে অভিযোগ।"
    }
  ],
  "listening": [
    {
      "say": "Do you have the receipt?",
      "options": [
        {
          "t": "আপনার কাছে রসিদ আছে",
          "ok": true
        },
        {
          "t": "আপনার কাছে টাকা আছে",
          "ok": false
        },
        {
          "t": "আপনার কাছে কার্ড আছে",
          "ok": false
        }
      ],
      "why": "receipt মানে রসিদ।"
    },
    {
      "say": "I am sorry about that.",
      "options": [
        {
          "t": "এ জন্য আমি দুঃখিত",
          "ok": true
        },
        {
          "t": "এটা আপনার দোষ",
          "ok": false
        },
        {
          "t": "আমি জানি না",
          "ok": false
        }
      ],
      "why": "sorry মানে দুঃখিত।"
    },
    {
      "say": "Would you like a refund or an exchange?",
      "options": [
        {
          "t": "আপনি কি টাকা ফেরত নেবেন না বদল",
          "ok": true
        },
        {
          "t": "আপনি কি কিনবেন",
          "ok": false
        },
        {
          "t": "আপনি কি চলে যাবেন",
          "ok": false
        }
      ],
      "why": "or মানে না/অথবা।"
    },
    {
      "say": "Let me call the manager.",
      "options": [
        {
          "t": "আমি ম্যানেজারকে ডাকছি",
          "ok": true
        },
        {
          "t": "ম্যানেজার নেই",
          "ok": false
        },
        {
          "t": "আপনি চলে যান",
          "ok": false
        }
      ],
      "why": "call মানে ডাকা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ফেরত\" (ইংরেজিতে লিখুন)",
      "answers": [
        "refund",
        "return"
      ],
      "show": "Refund",
      "why": "Refund = টাকা ফেরত।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "I am sorry about that.",
      "answers": [
        "i am sorry about that"
      ],
      "show": "I am sorry about that.",
      "why": "sorry = দুঃখিত।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Let me call the ___.",
      "answers": [
        "manager"
      ],
      "show": "manager",
      "why": "manager = ম্যানেজার।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "অভিযোগ এলে কোন ক্রমে?",
      "steps": [
        {
          "en": "Listen calmly",
          "bn": "শান্ত হয়ে শুনুন"
        },
        {
          "en": "Say sorry",
          "bn": "দুঃখিত বলুন"
        },
        {
          "en": "Offer a solution",
          "bn": "সমাধান দিন"
        },
        {
          "en": "Call the manager if needed",
          "bn": "দরকারে ম্যানেজার ডাকুন"
        }
      ],
      "why": "আগে শুনুন।"
    },
    {
      "ask": "রসিদ নেই, ফেরত চান। কী করবেন?",
      "steps": [
        {
          "en": "Stay polite",
          "bn": "ভদ্র থাকুন"
        },
        {
          "en": "Say the policy",
          "bn": "নিয়ম বলুন"
        },
        {
          "en": "Ask the manager",
          "bn": "ম্যানেজারকে জিজ্ঞেস করুন"
        },
        {
          "en": "Tell the customer the answer",
          "bn": "গ্রাহককে উত্তর জানান"
        }
      ],
      "why": "নিজে সিদ্ধান্ত নেবেন না।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "গ্রাহক রেগে চিৎকার করছেন, আপনিও চিৎকার করতে চান।",
      "options": [
        {
          "t": "I shout back. (চিৎকার করি)",
          "ok": true
        },
        {
          "t": "I stay calm. (শান্ত থাকি)",
          "ok": false
        },
        {
          "t": "I call the manager. (ম্যানেজার ডাকি)",
          "ok": false
        }
      ],
      "why": "রাগে রাগ বাড়ে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "রসিদ নেই, আপনি নিজেই টাকা ফেরত দিতে চান।",
      "options": [
        {
          "t": "I give money. (টাকা দিই)",
          "ok": true
        },
        {
          "t": "I ask the manager. (ম্যানেজারকে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I say the policy. (নিয়ম বলি)",
          "ok": false
        }
      ],
      "why": "নিয়ম মানুন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "পণ্য সত্যিই ভাঙা, আপনি 'আমাদের দোষ নয়' বলছেন।",
      "options": [
        {
          "t": "I argue. (তর্ক করি)",
          "ok": true
        },
        {
          "t": "I say sorry. (দুঃখিত বলি)",
          "ok": false
        },
        {
          "t": "I offer an exchange. (বদল দিই)",
          "ok": false
        }
      ],
      "why": "সমাধান দিন।"
    }
  ],
  "speak": [
    2,
    3,
    4
  ],
  "dialogue": [
    {
      "boss": "This is broken. I want my money back.",
      "bn": "এটা ভাঙা। আমি টাকা ফেরত চাই।",
      "choices": [
        {
          "stars": 3,
          "en": "I am very sorry, sir. Do you have the receipt?",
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
          "en": "Not my fault.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "I have no receipt.",
      "bn": "আমার রসিদ নেই।",
      "choices": [
        {
          "stars": 3,
          "en": "Please wait, madam. Let me ask the manager.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "No refund.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Sorry.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "This is the third time!",
      "bn": "এ নিয়ে তিনবার হলো!",
      "choices": [
        {
          "stars": 3,
          "en": "I understand, sir. I am sorry. Let me call the manager now.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Calm down.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Not me.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Can I exchange it?",
      "bn": "আমি কি বদলে নিতে পারি?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, madam. Please choose another one.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Maybe.",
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
    }
  ],
  "quiz": [
    {
      "q": "রাগী গ্রাহককে উল্টো চিৎকার করা ঠিক।",
      "a": false,
      "why": "শান্ত থাকুন।"
    },
    {
      "q": "\"Refund\" মানে টাকা ফেরত।",
      "a": true,
      "why": "refund।"
    },
    {
      "q": "O*NET: রিটার্ন ও এক্সচেঞ্জ সামলানো সেলসপার্সনের কাজ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "নিয়মের বাইরে সিদ্ধান্ত ম্যানেজারকে জিজ্ঞেস করা উচিত।",
      "a": true,
      "why": "নিয়ম মানুন।"
    },
    {
      "q": "দুঃখিত বলা দুর্বলতা।",
      "a": false,
      "why": "ভদ্রতা।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "I am sorry about that.",
        "bn": "এ জন্য আমি দুঃখিত।"
      },
      {
        "en": "Would you like a refund or an exchange?",
        "bn": "আপনি কি টাকা ফেরত নেবেন না বদল?"
      },
      {
        "en": "Let me call the manager.",
        "bn": "আমি ম্যানেজারকে ডাকছি।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Stock, Shelves, Displays & Inventory",
    "id": "sh-stock"
  }
};
