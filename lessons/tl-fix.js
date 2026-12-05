window.LESSON = {
  "id": "tl-fix",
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
    "নতুন টাইলস ফিটার",
    "দক্ষ টাইলস ফিটার",
    "ভরসার টাইলস ফিটার"
  ],
  "who": "টাইলস ফিটার",
  "title": "Repairs, Odd Spaces & Customer Handover",
  "titleBn": "মেরামত, বাঁকা জায়গা ও গ্রাহককে হস্তান্তর",
  "scene": "O*NET: ভাঙা টাইল বদলানো, কোণ ও বাধার জন্য টাইল কাটা, ফিক্সচার বসানো, গ্রাহককে টাইল বাছাইয়ে সাহায্য। ৭০% কাজ মুখোমুখি কথা।",
  "hook": {
    "en": "One tile is broken. I will replace it.",
    "bn": "একটা টাইল ভাঙা। আমি বদলে দেব।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "One tile is broken. I will replace it.",
      "bn": "একটা টাইল ভাঙা। আমি বদলে দেব।",
      "pr": "ওয়ান টাইল ইজ ব্রোকেন। আই উইল রিপ্লেস ইট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The tile does not fit this corner.",
      "bn": "টাইলটা এই কোণে বসছে না।",
      "pr": "দ্য টাইল ডাজ নট ফিট দিস কর্নার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need to cut around the pipe.",
      "bn": "পাইপের চারপাশে কাটতে হবে।",
      "pr": "আই নিড টু কাট অ্যারাউন্ড দ্য পাইপ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Which tile do you like?",
      "bn": "আপনার কোন টাইল পছন্দ?",
      "pr": "হুইচ টাইল ডু ইউ লাইক?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please look at the work.",
      "bn": "দয়া করে কাজটা দেখুন।",
      "pr": "প্লিজ লুক অ্যাট দ্য ওয়ার্ক।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will fix it today.",
      "bn": "আমি আজই ঠিক করে দেব।",
      "pr": "আই উইল ফিক্স ইট টুডে।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Take out the broken tile carefully.",
      "bn": "ভাঙা টাইল সাবধানে তোলো।",
      "pr": "টেক আউট দ্য ব্রোকেন টাইল কেয়ারফুলি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Fit the new tile and wipe it clean.",
      "bn": "নতুন টাইল বসিয়ে মুছে দাও।",
      "pr": "ফিট দ্য নিউ টাইল অ্যান্ড ওয়াইপ ইট ক্লিন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Show the customer the finished work.",
      "bn": "গ্রাহককে শেষ কাজ দেখাও।",
      "pr": "শো দ্য কাস্টমার দ্য ফিনিশ্ড ওয়ার্ক।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell the customer how to take care of it.",
      "bn": "গ্রাহককে যত্ন নেওয়া বলো।",
      "pr": "টেল দ্য কাস্টমার হাউ টু টেক কেয়ার অফ ইট।"
    }
  ],
  "traps": [
    {
      "title": "Broken, Brought, Brown",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Broken",
          "note": "ভাঙা",
          "say": "Broken"
        },
        {
          "en": "Brought",
          "note": "এনেছিল",
          "say": "Brought"
        },
        {
          "en": "Brown",
          "note": "বাদামি",
          "say": "Brown"
        }
      ],
      "tip": "\"broken\" মানে ভাঙা।"
    },
    {
      "title": "Replace, Place, Please",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Replace",
          "note": "বদলানো",
          "say": "Replace"
        },
        {
          "en": "Place",
          "note": "জায়গা",
          "say": "Place"
        },
        {
          "en": "Please",
          "note": "দয়া করে",
          "say": "Please"
        }
      ],
      "tip": "\"replace\" মানে বদলানো।"
    },
    {
      "title": "Corner, Coin, Course",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Corner",
          "note": "কোণ",
          "say": "Corner"
        },
        {
          "en": "Coin",
          "note": "মুদ্রা",
          "say": "Coin"
        },
        {
          "en": "Course",
          "note": "পথ",
          "say": "Course"
        }
      ],
      "tip": "\"a corner\" মানে কোণ।"
    }
  ],
  "listening": [
    {
      "say": "Take out the broken tile carefully.",
      "options": [
        {
          "t": "ভাঙা টাইল সাবধানে তোলো",
          "ok": true
        },
        {
          "t": "ভাঙা টাইল ছুড়ে ফেলো",
          "ok": false
        },
        {
          "t": "নতুন টাইল ভাঙো",
          "ok": false
        }
      ],
      "why": "carefully মানে সাবধানে।"
    },
    {
      "say": "Fit the new tile and wipe it clean.",
      "options": [
        {
          "t": "নতুন টাইল বসিয়ে মুছে দাও",
          "ok": true
        },
        {
          "t": "পুরনো টাইল রাখো",
          "ok": false
        },
        {
          "t": "টাইল ফেলে দাও",
          "ok": false
        }
      ],
      "why": "fit মানে বসানো।"
    },
    {
      "say": "Show the customer the finished work.",
      "options": [
        {
          "t": "গ্রাহককে শেষ কাজ দেখাও",
          "ok": true
        },
        {
          "t": "কাজ লুকাও",
          "ok": false
        },
        {
          "t": "গ্রাহককে এড়াও",
          "ok": false
        }
      ],
      "why": "show মানে দেখানো।"
    },
    {
      "say": "Tell the customer how to take care of it.",
      "options": [
        {
          "t": "গ্রাহককে যত্ন নেওয়া বলো",
          "ok": true
        },
        {
          "t": "কিছুই বোলো না",
          "ok": false
        },
        {
          "t": "চলে যাও",
          "ok": false
        }
      ],
      "why": "take care মানে যত্ন নেওয়া।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ভাঙা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "broken"
      ],
      "show": "Broken",
      "why": "Broken = ভাঙা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "One tile is broken.",
      "answers": [
        "one tile is broken"
      ],
      "show": "One tile is broken.",
      "why": "broken = ভাঙা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "I will ___ it today.",
      "answers": [
        "fix"
      ],
      "show": "fix",
      "why": "fix = ঠিক করা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "ভাঙা টাইল বদলানোর ধাপ কোন ক্রমে?",
      "steps": [
        {
          "en": "Take out the broken tile",
          "bn": "ভাঙা টাইল তুলুন"
        },
        {
          "en": "Clean the place",
          "bn": "জায়গা পরিষ্কার করুন"
        },
        {
          "en": "Fit the new tile",
          "bn": "নতুন টাইল বসান"
        },
        {
          "en": "Grout and wipe",
          "bn": "গ্রাউট দিয়ে মুছুন"
        }
      ],
      "why": "O*NET: ভাঙা টাইল তুলে বদলানো।"
    },
    {
      "ask": "কাজ শেষে গ্রাহকের সাথে কী করবেন?",
      "steps": [
        {
          "en": "Clean the room",
          "bn": "ঘর পরিষ্কার করুন"
        },
        {
          "en": "Walk around with the customer",
          "bn": "গ্রাহকের সাথে ঘুরে দেখুন"
        },
        {
          "en": "Fix any problem",
          "bn": "সমস্যা ঠিক করুন"
        },
        {
          "en": "Tell how to take care",
          "bn": "যত্ন নেওয়া বলুন"
        }
      ],
      "why": "শেষে গ্রাহককে দেখান।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "একটা টাইল ভাঙা, কেউ দেখেনি।",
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
          "t": "I replace it. (বদলাই)",
          "ok": false
        }
      ],
      "why": "লুকালে গ্রাহক পরে দেখবেন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "টাইল কোণে বসছে না, জোর করছেন।",
      "options": [
        {
          "t": "I force it. (জোর করি)",
          "ok": true
        },
        {
          "t": "I cut it to fit. (কেটে মেলাই)",
          "ok": false
        },
        {
          "t": "I measure again. (আবার মাপি)",
          "ok": false
        }
      ],
      "why": "জোর করলে ভেঙে যায়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "গ্রাহক দাগ দেখালেন, আপনি তর্ক করছেন।",
      "options": [
        {
          "t": "I argue. (তর্ক করি)",
          "ok": true
        },
        {
          "t": "I say sorry and fix. (দুঃখিত বলে ঠিক করি)",
          "ok": false
        },
        {
          "t": "I ask politely. (ভদ্রভাবে জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "ভদ্র থাকুন।"
    }
  ],
  "speak": [
    0,
    1,
    5
  ],
  "dialogue": [
    {
      "boss": "This tile is broken!",
      "bn": "এই টাইল ভাঙা!",
      "choices": [
        {
          "stars": 3,
          "en": "I am sorry, sir. I will replace it today.",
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
          "en": "It was broken.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Can you fix this corner?",
      "bn": "এই কোণ ঠিক করতে পারবে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will measure and cut it carefully.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I will try.",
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
      "boss": "Which tile is better?",
      "bn": "কোন টাইল ভালো?",
      "choices": [
        {
          "stars": 3,
          "en": "This one is easy to clean, sir. It is your choice.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Any.",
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
    },
    {
      "boss": "Is the work finished?",
      "bn": "কাজ কি শেষ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Please look around with me.",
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
    }
  ],
  "quiz": [
    {
      "q": "ভাঙা টাইল লুকিয়ে রাখা ঠিক।",
      "a": false,
      "why": "জানান ও বদলান।"
    },
    {
      "q": "\"Broken\" মানে ভাঙা।",
      "a": true,
      "why": "broken।"
    },
    {
      "q": "O*NET: ভাঙা টাইল বদলানো টাইল ফিটারের কাজ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "শেষে গ্রাহকের সাথে ঘুরে দেখানো ভালো।",
      "a": true,
      "why": "ভুল ধরা পড়ে।"
    },
    {
      "q": "কোণে জোর করে টাইল বসানো ভালো।",
      "a": false,
      "why": "কেটে মেলান।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "One tile is broken. I will replace it.",
        "bn": "একটা টাইল ভাঙা। আমি বদলে দেব।"
      },
      {
        "en": "The tile does not fit this corner.",
        "bn": "টাইলটা এই কোণে বসছে না।"
      },
      {
        "en": "I will fix it today.",
        "bn": "আমি আজই ঠিক করে দেব।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Tile Team, Foreman & Pay",
    "id": "tl-team"
  }
};
