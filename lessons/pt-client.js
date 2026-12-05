window.LESSON = {
  "id": "pt-client",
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
    "নতুন পেইন্টার",
    "দক্ষ পেইন্টার",
    "ভরসার পেইন্টার"
  ],
  "who": "পেইন্টার",
  "title": "Customers, Furniture, Mistakes & Handover",
  "titleBn": "গ্রাহক, আসবাব, ভুল ও হস্তান্তর",
  "scene": "O*NET: পেইন্টার প্রায়ই গ্রাহকের সাথে মুখোমুখি কথা বলে, ভুল হলে মারাত্মক ক্ষতি হতে পারে। আসবাবে রং পড়লে বা দাগ থাকলে ভদ্রভাবে জানাতে হবে।",
  "hook": {
    "en": "Sorry, sir. I will fix it now.",
    "bn": "দুঃখিত, স্যার। আমি এখনই ঠিক করছি।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "May I move this table?",
      "bn": "আমি কি এই টেবিলটা সরাতে পারি?",
      "pr": "মে আই মুভ দিস টেবল?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Sorry. Paint fell on the sofa.",
      "bn": "দুঃখিত। সোফায় রং পড়েছে।",
      "pr": "সরি। পেইন্ট ফেল অন দ্য সোফা।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will clean it right away.",
      "bn": "আমি এখনই পরিষ্কার করছি।",
      "pr": "আই উইল ক্লিন ইট রাইট অ্যাওয়ে।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please check this wall.",
      "bn": "দয়া করে এই দেয়ালটা দেখুন।",
      "pr": "প্লিজ চেক দিস ওয়াল।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "There are two spots to fix.",
      "bn": "দুটো জায়গা ঠিক করতে হবে।",
      "pr": "দেয়ার আর টু স্পটস টু ফিক্স।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The work is finished.",
      "bn": "কাজ শেষ।",
      "pr": "দ্য ওয়ার্ক ইজ ফিনিশ্ড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Cover the sofa before you start.",
      "bn": "শুরুর আগে সোফা ঢেকে দাও।",
      "pr": "কভার দ্য সোফা বিফোর ইউ স্টার্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell the customer if something is wrong.",
      "bn": "কিছু ভুল হলে গ্রাহককে বলো।",
      "pr": "টেল দ্য কাস্টমার ইফ সামথিং ইজ রং।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Walk around with the customer.",
      "bn": "গ্রাহকের সাথে ঘুরে দেখো।",
      "pr": "ওয়াক অ্যারাউন্ড উইথ দ্য কাস্টমার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Clean the room before you leave.",
      "bn": "যাওয়ার আগে ঘর পরিষ্কার করো।",
      "pr": "ক্লিন দ্য রুম বিফোর ইউ লিভ।"
    }
  ],
  "traps": [
    {
      "title": "Customer, Custom, Costume",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Customer",
          "note": "গ্রাহক",
          "say": "Customer"
        },
        {
          "en": "Custom",
          "note": "প্রথা",
          "say": "Custom"
        },
        {
          "en": "Costume",
          "note": "পোশাক",
          "say": "Costume"
        }
      ],
      "tip": "\"a customer\" মানে গ্রাহক।"
    },
    {
      "title": "Sofa, Soap, Soft",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Sofa",
          "note": "সোফা",
          "say": "Sofa"
        },
        {
          "en": "Soap",
          "note": "সাবান",
          "say": "Soap"
        },
        {
          "en": "Soft",
          "note": "নরম",
          "say": "Soft"
        }
      ],
      "tip": "\"a sofa\" মানে সোফা।"
    },
    {
      "title": "Spot, Stop, Spoil",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Spot",
          "note": "দাগ, জায়গা",
          "say": "Spot"
        },
        {
          "en": "Stop",
          "note": "থামা",
          "say": "Stop"
        },
        {
          "en": "Spoil",
          "note": "নষ্ট করা",
          "say": "Spoil"
        }
      ],
      "tip": "\"a spot\" মানে দাগ বা জায়গা।"
    }
  ],
  "listening": [
    {
      "say": "Cover the sofa before you start.",
      "options": [
        {
          "t": "শুরুর আগে সোফা ঢেকে দাও",
          "ok": true
        },
        {
          "t": "সোফা খোলা রাখো",
          "ok": false
        },
        {
          "t": "সোফা সরিয়ে ফেলো",
          "ok": false
        }
      ],
      "why": "cover মানে ঢাকা।"
    },
    {
      "say": "Tell the customer if something is wrong.",
      "options": [
        {
          "t": "কিছু ভুল হলে গ্রাহককে বলো",
          "ok": true
        },
        {
          "t": "ভুল লুকাও",
          "ok": false
        },
        {
          "t": "চুপ থাকো",
          "ok": false
        }
      ],
      "why": "wrong মানে ভুল।"
    },
    {
      "say": "Walk around with the customer.",
      "options": [
        {
          "t": "গ্রাহকের সাথে ঘুরে দেখো",
          "ok": true
        },
        {
          "t": "একা চলে যাও",
          "ok": false
        },
        {
          "t": "গ্রাহককে এড়াও",
          "ok": false
        }
      ],
      "why": "around মানে চারপাশে।"
    },
    {
      "say": "Clean the room before you leave.",
      "options": [
        {
          "t": "যাওয়ার আগে ঘর পরিষ্কার করো",
          "ok": true
        },
        {
          "t": "ঘর নোংরা রাখো",
          "ok": false
        },
        {
          "t": "রং ফেলে যাও",
          "ok": false
        }
      ],
      "why": "leave মানে ছেড়ে যাওয়া।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"গ্রাহক\" (ইংরেজিতে লিখুন)",
      "answers": [
        "customer"
      ],
      "show": "Customer",
      "why": "Customer = গ্রাহক।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Paint fell on the sofa.",
      "answers": [
        "paint fell on the sofa"
      ],
      "show": "Paint fell on the sofa.",
      "why": "sofa = সোফা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "I will clean it right ___.",
      "answers": [
        "away"
      ],
      "show": "away",
      "why": "right away = এখনই।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "সোফায় রং পড়লে কোন ক্রমে?",
      "steps": [
        {
          "en": "Stop",
          "bn": "থামুন"
        },
        {
          "en": "Say sorry",
          "bn": "দুঃখিত বলুন"
        },
        {
          "en": "Clean at once",
          "bn": "সাথে সাথে পরিষ্কার করুন"
        },
        {
          "en": "Tell the foreman",
          "bn": "ফোরম্যানকে জানান"
        }
      ],
      "why": "লুকালে সমস্যা বাড়ে।"
    },
    {
      "ask": "কাজ শেষ। কোন ক্রমে হস্তান্তর?",
      "steps": [
        {
          "en": "Clean the room",
          "bn": "ঘর পরিষ্কার করুন"
        },
        {
          "en": "Remove the tape",
          "bn": "টেপ তুলুন"
        },
        {
          "en": "Walk around with the customer",
          "bn": "গ্রাহকের সাথে ঘুরে দেখুন"
        },
        {
          "en": "Fix any spots",
          "bn": "দাগ ঠিক করুন"
        }
      ],
      "why": "গ্রাহকের সামনে দেখিয়ে দিন।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "সোফায় রং পড়েছে, কেউ দেখেনি।",
      "options": [
        {
          "t": "I hide it. (লুকাই)",
          "ok": true
        },
        {
          "t": "I tell the foreman. (জানাই)",
          "ok": false
        },
        {
          "t": "I clean it now. (এখনই পরিষ্কার করি)",
          "ok": false
        }
      ],
      "why": "লুকালে বিশ্বাস নষ্ট হয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "গ্রাহক দাগ দেখালেন, আপনি অস্বীকার করছেন।",
      "options": [
        {
          "t": "I argue. (তর্ক করি)",
          "ok": true
        },
        {
          "t": "I say sorry and fix it. (দুঃখিত বলে ঠিক করি)",
          "ok": false
        },
        {
          "t": "I ask politely. (ভদ্রভাবে জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "ভদ্র থাকুন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "যাওয়ার সময় ঘর নোংরা।",
      "options": [
        {
          "t": "I leave. (চলে যাই)",
          "ok": true
        },
        {
          "t": "I clean up. (পরিষ্কার করি)",
          "ok": false
        },
        {
          "t": "I check again. (আবার দেখি)",
          "ok": false
        }
      ],
      "why": "পরিষ্কার ঘরে গ্রাহক খুশি।"
    }
  ],
  "speak": [
    1,
    2,
    4
  ],
  "dialogue": [
    {
      "boss": "Paint fell on my sofa!",
      "bn": "আমার সোফায় রং পড়েছে!",
      "choices": [
        {
          "stars": 3,
          "en": "I am very sorry, sir. I will clean it right away.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Not me.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "It is old.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Is the work finished?",
      "bn": "কাজ কি শেষ?",
      "choices": [
        {
          "stars": 3,
          "en": "Two spots are left, sir. I will fix them now.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Almost.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Yes.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Can you move my table?",
      "bn": "আমার টেবিল সরাবে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. May I ask where I should put it?",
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
      "boss": "Look at this wall.",
      "bn": "এই দেয়ালটা দেখুন।",
      "choices": [
        {
          "stars": 3,
          "en": "Thank you for telling me, sir. I will fix it.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "It is fine.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "No problem.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "ভুল হলে লুকানো ভালো।",
      "a": false,
      "why": "বলুন ও ঠিক করুন।"
    },
    {
      "q": "\"Customer\" মানে গ্রাহক।",
      "a": true,
      "why": "customer।"
    },
    {
      "q": "O*NET: পেইন্টারকে প্রায়ই গ্রাহকের সাথে কথা বলতে হয়।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "কাজ শেষে গ্রাহকের সাথে ঘুরে দেখানো ভালো।",
      "a": true,
      "why": "ভুল ধরা পড়ে।"
    },
    {
      "q": "যাওয়ার আগে ঘর পরিষ্কার করা উচিত।",
      "a": true,
      "why": "ভালো অভ্যাস।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Sorry. Paint fell on the sofa.",
        "bn": "দুঃখিত। সোফায় রং পড়েছে।"
      },
      {
        "en": "I will clean it right away.",
        "bn": "আমি এখনই পরিষ্কার করছি।"
      },
      {
        "en": "The work is finished.",
        "bn": "কাজ শেষ।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Painter Team, Foreman & Pay",
    "id": "pt-team"
  }
};
