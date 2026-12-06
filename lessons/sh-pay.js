window.LESSON = {
  "id": "sh-pay",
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
    "নতুন সেলসম্যান",
    "দক্ষ সেলসম্যান",
    "ভরসার সেলসম্যান"
  ],
  "who": "সেলসম্যান / ক্যাশিয়ার / শপ অ্যাসিস্ট্যান্ট",
  "title": "Cash, Cards & Counting the Drawer",
  "titleBn": "নগদ, কার্ড ও ক্যাশ ড্রয়ার গোনা",
  "scene": "O*NET ক্যাশিয়ার: নগদ, চেক, কার্ড ও ভাউচার নেওয়া; শিফটের শুরুতে ড্রয়ার গোনা; দিনের শেষে বিক্রির সাথে হিসাব মেলানো।",
  "hook": {
    "en": "Cash or card? Please enter your PIN.",
    "bn": "নগদ না কার্ড? দয়া করে পিন দিন।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Cash or card?",
      "bn": "নগদ না কার্ড?",
      "pr": "ক্যাশ অর কার্ড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please tap or insert your card.",
      "bn": "দয়া করে কার্ড ট্যাপ বা ঢোকান।",
      "pr": "প্লিজ ট্যাপ অর ইনসার্ট ইওর কার্ড।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please enter your PIN.",
      "bn": "দয়া করে পিন দিন।",
      "pr": "প্লিজ এন্টার ইওর পিন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The card was declined.",
      "bn": "কার্ড গ্রহণ হয়নি।",
      "pr": "দ্য কার্ড ওয়াজ ডিক্লাইন্ড।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Do you have another card?",
      "bn": "আপনার কাছে অন্য কার্ড আছে?",
      "pr": "ডু ইউ হ্যাভ অ্যানাদার কার্ড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The drawer is short by ten dollars.",
      "bn": "ড্রয়ারে দশ ডলার কম।",
      "pr": "দ্য ড্রয়ার ইজ শর্ট বাই টেন ডলার্স।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Count the drawer at the start of your shift.",
      "bn": "শিফটের শুরুতে ড্রয়ার গোনো।",
      "pr": "কাউন্ট দ্য ড্রয়ার অ্যাট দ্য স্টার্ট অব ইওর শিফট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Count the money in front of the customer.",
      "bn": "গ্রাহকের সামনে টাকা গোনো।",
      "pr": "কাউন্ট দ্য মানি ইন ফ্রন্ট অব দ্য কাস্টমার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Close the register and count the cash.",
      "bn": "রেজিস্টার বন্ধ করে নগদ গোনো।",
      "pr": "ক্লোজ দ্য রেজিস্টার অ্যান্ড কাউন্ট দ্য ক্যাশ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell the manager if the money does not match.",
      "bn": "টাকা না মিললে ম্যানেজারকে বলো।",
      "pr": "টেল দ্য ম্যানেজার ইফ দ্য মানি ডাজ নট ম্যাচ।"
    }
  ],
  "traps": [
    {
      "title": "Cash, Catch, Case",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Cash",
          "note": "নগদ টাকা",
          "say": "Cash"
        },
        {
          "en": "Catch",
          "note": "ধরা",
          "say": "Catch"
        },
        {
          "en": "Case",
          "note": "কেস",
          "say": "Case"
        }
      ],
      "tip": "\"cash\" মানে নগদ।"
    },
    {
      "title": "Card, Cord, Cart",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Card",
          "note": "কার্ড",
          "say": "Card"
        },
        {
          "en": "Cord",
          "note": "দড়ি",
          "say": "Cord"
        },
        {
          "en": "Cart",
          "note": "ট্রলি",
          "say": "Cart"
        }
      ],
      "tip": "\"a card\" মানে কার্ড।"
    },
    {
      "title": "Drawer, Draw, Dryer",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Drawer",
          "note": "ড্রয়ার",
          "say": "Drawer"
        },
        {
          "en": "Draw",
          "note": "আঁকা",
          "say": "Draw"
        },
        {
          "en": "Dryer",
          "note": "শুকানোর যন্ত্র",
          "say": "Dryer"
        }
      ],
      "tip": "\"a drawer\" মানে ক্যাশ রাখার ড্রয়ার।"
    }
  ],
  "listening": [
    {
      "say": "Cash or card?",
      "options": [
        {
          "t": "নগদ না কার্ড",
          "ok": true
        },
        {
          "t": "দাম কত",
          "ok": false
        },
        {
          "t": "রসিদ চাই",
          "ok": false
        }
      ],
      "why": "cash মানে নগদ।"
    },
    {
      "say": "Please enter your PIN.",
      "options": [
        {
          "t": "দয়া করে পিন দিন",
          "ok": true
        },
        {
          "t": "দয়া করে কার্ড ফেলুন",
          "ok": false
        },
        {
          "t": "দয়া করে বাইরে যান",
          "ok": false
        }
      ],
      "why": "enter মানে দেওয়া।"
    },
    {
      "say": "The card was declined.",
      "options": [
        {
          "t": "কার্ড গ্রহণ হয়নি",
          "ok": true
        },
        {
          "t": "কার্ড গ্রহণ হয়েছে",
          "ok": false
        },
        {
          "t": "কার্ড হারিয়েছে",
          "ok": false
        }
      ],
      "why": "declined মানে গ্রহণ হয়নি।"
    },
    {
      "say": "Tell the manager if the money does not match.",
      "options": [
        {
          "t": "টাকা না মিললে ম্যানেজারকে বলো",
          "ok": true
        },
        {
          "t": "চুপ থাকো",
          "ok": false
        },
        {
          "t": "টাকা লুকাও",
          "ok": false
        }
      ],
      "why": "match মানে মেলা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"নগদ\" (ইংরেজিতে লিখুন)",
      "answers": [
        "cash"
      ],
      "show": "Cash",
      "why": "Cash = নগদ।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Please enter your PIN.",
      "answers": [
        "please enter your pin"
      ],
      "show": "Please enter your PIN.",
      "why": "enter = দেওয়া।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "The card was ___.",
      "answers": [
        "declined"
      ],
      "show": "declined",
      "why": "declined = গ্রহণ হয়নি।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "দিন শুরুর ধাপ কোন ক্রমে?",
      "steps": [
        {
          "en": "Open the register",
          "bn": "রেজিস্টার খুলুন"
        },
        {
          "en": "Count the drawer",
          "bn": "ড্রয়ার গুনুন"
        },
        {
          "en": "Write the amount",
          "bn": "পরিমাণ লিখুন"
        },
        {
          "en": "Start serving",
          "bn": "বিক্রি শুরু করুন"
        }
      ],
      "why": "O*NET: শিফটের শুরুতে ড্রয়ার গোনা।"
    },
    {
      "ask": "দিন শেষে টাকা মিলছে না। কী করবেন?",
      "steps": [
        {
          "en": "Count again",
          "bn": "আবার গুনুন"
        },
        {
          "en": "Check the receipts",
          "bn": "রসিদ দেখুন"
        },
        {
          "en": "Tell the manager",
          "bn": "ম্যানেজারকে জানান"
        },
        {
          "en": "Do not hide it",
          "bn": "লুকাবেন না"
        }
      ],
      "why": "O*NET: বিক্রির সাথে হিসাব মেলানো।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "ড্রয়ারে দশ ডলার কম, কেউ জানে না।",
      "options": [
        {
          "t": "I hide it. (লুকাই)",
          "ok": true
        },
        {
          "t": "I tell the manager. (জানাই)",
          "ok": false
        },
        {
          "t": "I count again. (আবার গুনি)",
          "ok": false
        }
      ],
      "why": "লুকালে সন্দেহ হবে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "কার্ড গ্রহণ হয়নি, গ্রাহক লজ্জিত।",
      "options": [
        {
          "t": "I shout. (চিৎকার করি)",
          "ok": true
        },
        {
          "t": "I say politely. (ভদ্রভাবে বলি)",
          "ok": false
        },
        {
          "t": "I offer cash or another card. (নগদ বা অন্য কার্ড বলি)",
          "ok": false
        }
      ],
      "why": "ভদ্র থাকুন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "গ্রাহকের সামনে টাকা না গুনেই ড্রয়ারে ফেললেন।",
      "options": [
        {
          "t": "I put it. (রাখি)",
          "ok": true
        },
        {
          "t": "I count in front of them. (সামনে গুনি)",
          "ok": false
        },
        {
          "t": "I say the amount. (পরিমাণ বলি)",
          "ok": false
        }
      ],
      "why": "ভুল এড়াতে সামনে গুনুন।"
    }
  ],
  "speak": [
    0,
    3,
    5
  ],
  "dialogue": [
    {
      "boss": "Can I pay by card?",
      "bn": "আমি কি কার্ডে দিতে পারি?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Please tap or insert your card.",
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
      "boss": "The card was declined.",
      "bn": "কার্ড গ্রহণ হয়নি।",
      "choices": [
        {
          "stars": 3,
          "en": "I am sorry, madam. Do you have another card or cash?",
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
          "en": "Not my problem.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "The drawer is short.",
      "bn": "ড্রয়ারে কম।",
      "choices": [
        {
          "stars": 3,
          "en": "I will count again and tell you, sir.",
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
          "en": "Not me.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Here is a hundred dollars.",
      "bn": "এই নিন একশো ডলার।",
      "choices": [
        {
          "stars": 3,
          "en": "Thank you, sir. Let me count your change in front of you.",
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
          "en": "Wait.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "ড্রয়ারে টাকা কম হলে লুকানো ঠিক।",
      "a": false,
      "why": "ম্যানেজারকে জানান।"
    },
    {
      "q": "\"Cash\" মানে নগদ।",
      "a": true,
      "why": "cash।"
    },
    {
      "q": "O*NET: শিফটের শুরুতে ড্রয়ার গোনা ক্যাশিয়ারের কাজ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "গ্রাহকের সামনে টাকা গোনা ভালো।",
      "a": true,
      "why": "ভুল ও বিতর্ক এড়ায়।"
    },
    {
      "q": "কার্ড গ্রহণ না হলে গ্রাহককে দোষ দেওয়া ঠিক।",
      "a": false,
      "why": "ভদ্র থাকুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Cash or card?",
        "bn": "নগদ না কার্ড?"
      },
      {
        "en": "The card was declined.",
        "bn": "কার্ড গ্রহণ হয়নি।"
      },
      {
        "en": "The drawer is short by ten dollars.",
        "bn": "ড্রয়ারে দশ ডলার কম।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Returns, Exchanges & Complaints",
    "id": "sh-return"
  }
};
