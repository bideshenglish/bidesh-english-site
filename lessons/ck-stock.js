window.LESSON = {
  "id": "ck-stock",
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
    "নতুন কুক",
    "দক্ষ কুক",
    "ভরসার কুক"
  ],
  "who": "কুক / বাবুর্চি",
  "title": "Stock, Fridge, Dates & Deliveries",
  "titleBn": "স্টক, ফ্রিজ, তারিখ ও ডেলিভারি",
  "scene": "O*NET: পুরনো ও নতুন মাল ট্র্যাক করে পুরনোটা আগে ব্যবহার করা কুকের কাজ। WHO: ফ্রিজ ৫°C-এর নিচে, জমানো খাবার ঘরের তাপমাত্রায় গলাবেন না, মেয়াদ দেখুন।",
  "hook": {
    "en": "Old stock goes to the front.",
    "bn": "পুরনো মাল সামনে রাখুন।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "The delivery is here.",
      "bn": "ডেলিভারি এসেছে।",
      "pr": "দ্য ডেলিভারি ইজ হিয়ার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "This box is damaged.",
      "bn": "এই বাক্স ক্ষতিগ্রস্ত।",
      "pr": "দিস বক্স ইজ ড্যামেজড।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is the fridge cold enough?",
      "bn": "ফ্রিজ কি যথেষ্ট ঠান্ডা?",
      "pr": "ইজ দ্য ফ্রিজ কোল্ড ইনাফ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where does this go?",
      "bn": "এটা কোথায় যাবে?",
      "pr": "হোয়ার ডাজ দিস গো?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "We are running out of rice.",
      "bn": "আমাদের চাল ফুরিয়ে আসছে।",
      "pr": "উই আর রানিং আউট অব রাইস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can I write the date on it?",
      "bn": "আমি কি এতে তারিখ লিখব?",
      "pr": "ক্যান আই রাইট দ্য ডেট অন ইট?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the old stock at the front.",
      "bn": "পুরনো মাল সামনে রাখুন।",
      "pr": "পুট দ্য ওল্ড স্টক অ্যাট দ্য ফ্রন্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Label every box with the date.",
      "bn": "প্রতিটা বাক্সে তারিখ লিখুন।",
      "pr": "লেবেল এভরি বক্স উইথ দ্য ডেট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not thaw frozen food on the table.",
      "bn": "জমানো খাবার টেবিলে গলাবেন না।",
      "pr": "ডু নট থ মফ্রোজেন ফুড অন দ্য টেবিল।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Keep the fridge door closed.",
      "bn": "ফ্রিজের দরজা বন্ধ রাখুন।",
      "pr": "কিপ দ্য ফ্রিজ ডোর ক্লোজড।"
    }
  ],
  "traps": [
    {
      "title": "Delivery, Deliver, Delicate",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Delivery",
          "note": "ডেলিভারি",
          "say": "Delivery"
        },
        {
          "en": "Deliver",
          "note": "পৌঁছে দেওয়া",
          "say": "Deliver"
        },
        {
          "en": "Delicate",
          "note": "নাজুক",
          "say": "Delicate"
        }
      ],
      "tip": "\"a delivery\" মানে ডেলিভারি।"
    },
    {
      "title": "Fridge, Bridge, Fringe",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Fridge",
          "note": "ফ্রিজ",
          "say": "Fridge"
        },
        {
          "en": "Bridge",
          "note": "সেতু",
          "say": "Bridge"
        },
        {
          "en": "Fringe",
          "note": "ঝালর",
          "say": "Fringe"
        }
      ],
      "tip": "\"a fridge\" মানে ফ্রিজ।"
    },
    {
      "title": "Frozen, Fresh, Fried",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Frozen",
          "note": "জমানো",
          "say": "Frozen"
        },
        {
          "en": "Fresh",
          "note": "তাজা",
          "say": "Fresh"
        },
        {
          "en": "Fried",
          "note": "ভাজা",
          "say": "Fried"
        }
      ],
      "tip": "\"frozen\" মানে জমানো।"
    }
  ],
  "listening": [
    {
      "say": "The delivery is here.",
      "options": [
        {
          "t": "ডেলিভারি এসেছে",
          "ok": true
        },
        {
          "t": "ডেলিভারি যাচ্ছে",
          "ok": false
        },
        {
          "t": "ডেলিভারি নেই",
          "ok": false
        }
      ],
      "why": "here মানে এখানে।"
    },
    {
      "say": "This box is damaged.",
      "options": [
        {
          "t": "এই বাক্স ক্ষতিগ্রস্ত",
          "ok": true
        },
        {
          "t": "এই বাক্স নতুন",
          "ok": false
        },
        {
          "t": "এই বাক্স ভারী",
          "ok": false
        }
      ],
      "why": "damaged মানে ক্ষতিগ্রস্ত।"
    },
    {
      "say": "Put the old stock at the front.",
      "options": [
        {
          "t": "পুরনো মাল সামনে রাখুন",
          "ok": true
        },
        {
          "t": "পুরনো মাল পিছনে লুকান",
          "ok": false
        },
        {
          "t": "পুরনো মাল ফেলুন",
          "ok": false
        }
      ],
      "why": "front মানে সামনে।"
    },
    {
      "say": "Keep the fridge door closed.",
      "options": [
        {
          "t": "ফ্রিজের দরজা বন্ধ রাখুন",
          "ok": true
        },
        {
          "t": "ফ্রিজের দরজা খোলা রাখুন",
          "ok": false
        },
        {
          "t": "ফ্রিজ ভাঙুন",
          "ok": false
        }
      ],
      "why": "closed মানে বন্ধ।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ফ্রিজ\" (ইংরেজিতে লিখুন)",
      "answers": [
        "fridge"
      ],
      "show": "Fridge",
      "why": "Fridge = ফ্রিজ।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "The delivery is here.",
      "answers": [
        "the delivery is here"
      ],
      "show": "The delivery is here.",
      "why": "delivery = ডেলিভারি।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Put the old stock at the ___.",
      "answers": [
        "front"
      ],
      "show": "front",
      "why": "front = সামনে।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "ডেলিভারি নেওয়ার ধাপ কোন ক্রমে?",
      "steps": [
        {
          "en": "Check the box",
          "bn": "বাক্স দেখুন"
        },
        {
          "en": "Check the date",
          "bn": "তারিখ দেখুন"
        },
        {
          "en": "Check the cold items are cold",
          "bn": "ঠান্ডা জিনিস ঠান্ডা কিনা দেখুন"
        },
        {
          "en": "Put away quickly",
          "bn": "দ্রুত গুছিয়ে রাখুন"
        }
      ],
      "why": "ঠান্ডা মাল বেশি সময় বাইরে নয়।"
    },
    {
      "ask": "গুছিয়ে রাখার ক্রম কোনটা?",
      "steps": [
        {
          "en": "Label with the date",
          "bn": "তারিখ লিখুন"
        },
        {
          "en": "Put the old stock in front",
          "bn": "পুরনো মাল সামনে রাখুন"
        },
        {
          "en": "Put the new stock behind",
          "bn": "নতুন মাল পিছনে রাখুন"
        },
        {
          "en": "Close the door",
          "bn": "দরজা বন্ধ করুন"
        }
      ],
      "why": "O*NET: পুরনোটা আগে ব্যবহার।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "ডেলিভারির মাছের বাক্স ভেজা ও গলে যাওয়া, আপনি নিয়ে নিচ্ছেন।",
      "options": [
        {
          "t": "I take it. (নিই)",
          "ok": true
        },
        {
          "t": "I tell the chef. (শেফকে জানাই)",
          "ok": false
        },
        {
          "t": "I do not accept it. (গ্রহণ করি না)",
          "ok": false
        }
      ],
      "why": "গলা মাল নিরাপদ নয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ফ্রিজের দরজা খুলে রেখে চলে গেছেন।",
      "options": [
        {
          "t": "I leave it. (রেখে যাই)",
          "ok": true
        },
        {
          "t": "I close it. (বন্ধ করি)",
          "ok": false
        },
        {
          "t": "I tell the team. (টিমকে বলি)",
          "ok": false
        }
      ],
      "why": "ফ্রিজ ঠান্ডা না থাকলে খাবার নষ্ট।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "নতুন মাল সামনে ও পুরনো মাল পিছনে রাখছেন।",
      "options": [
        {
          "t": "I do it. (করি)",
          "ok": true
        },
        {
          "t": "I swap them. (বদলে দিই)",
          "ok": false
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "O*NET: পুরনোটা আগে ব্যবহার।"
    }
  ],
  "speak": [
    0,
    1,
    5
  ],
  "dialogue": [
    {
      "boss": "The delivery is here.",
      "bn": "ডেলিভারি এসেছে।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, chef. I will check the boxes and dates.",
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
    },
    {
      "boss": "This box is wet.",
      "bn": "এই বাক্স ভেজা।",
      "choices": [
        {
          "stars": 3,
          "en": "It was frozen before, chef. I think it melted. Shall we refuse it?",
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
      "boss": "Label everything.",
      "bn": "সবকিছুতে লেবেল দাও।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, chef. I will write the date on each one.",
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
          "en": "Yes.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "We are low on rice.",
      "bn": "চাল কম।",
      "choices": [
        {
          "stars": 3,
          "en": "I will tell the manager now, chef.",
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
          "en": "Maybe.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "গলে যাওয়া জমানো মাল নিয়ে নেওয়া ঠিক।",
      "a": false,
      "why": "জানান ও ফেরত দিন।"
    },
    {
      "q": "\"Fridge\" মানে ফ্রিজ।",
      "a": true,
      "why": "fridge।"
    },
    {
      "q": "O*NET: পুরনো মাল আগে ব্যবহার করুন।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "ফ্রিজের দরজা খোলা রাখা ঠিক।",
      "a": false,
      "why": "বন্ধ রাখুন।"
    },
    {
      "q": "প্রতিটা বাক্সে তারিখ লিখুন।",
      "a": true,
      "why": "মেয়াদ বোঝা যায়।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "The delivery is here.",
        "bn": "ডেলিভারি এসেছে।"
      },
      {
        "en": "This box is damaged.",
        "bn": "এই বাক্স ক্ষতিগ্রস্ত।"
      },
      {
        "en": "Can I write the date on it?",
        "bn": "আমি কি এতে তারিখ লিখব?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Rush Hour, Plating & Special Requests",
    "id": "ck-rush"
  }
};
