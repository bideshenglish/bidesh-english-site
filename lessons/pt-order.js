window.LESSON = {
  "id": "pt-order",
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
  "title": "Work Orders, Colours & Quantities",
  "titleBn": "কাজের নির্দেশ, রং ও পরিমাণ",
  "scene": "O*NET: কাজের নির্দেশ পড়া, রং মেশানো-মেলানো, কত রং লাগবে হিসাব করা। ভুল রং হলে পুরো দেয়াল আবার করতে হয়।",
  "hook": {
    "en": "Which colour? Which room?",
    "bn": "কোন রং? কোন ঘর?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Which colour is this room?",
      "bn": "এই ঘরের রং কোনটা?",
      "pr": "হুইচ কালার ইজ দিস রুম?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How many coats?",
      "bn": "কয় কোট?",
      "pr": "হাউ মেনি কোটস?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How much paint do we need?",
      "bn": "কত রং লাগবে?",
      "pr": "হাউ মাচ পেইন্ট ডু উই নিড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is this the right colour?",
      "bn": "এটা কি ঠিক রং?",
      "pr": "ইজ দিস দ্য রাইট কালার?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "It is darker than the sample.",
      "bn": "এটা নমুনার চেয়ে গাঢ়।",
      "pr": "ইট ইজ ডার্কার দ্যান দ্য স্যাম্পল।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the work order?",
      "bn": "কাজের নির্দেশ কোথায়?",
      "pr": "হোয়ার ইজ দ্য ওয়ার্ক অর্ডার?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Paint the living room white.",
      "bn": "বসার ঘর সাদা করো।",
      "pr": "পেইন্ট দ্য লিভিং রুম হোয়াইট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Two coats on the walls.",
      "bn": "দেয়ালে দুই কোট।",
      "pr": "টু কোটস অন দ্য ওয়ালস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Match this colour.",
      "bn": "এই রংয়ের সাথে মেলাও।",
      "pr": "ম্যাচ দিস কালার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Check the colour code on the tin.",
      "bn": "টিনের রং কোড দেখো।",
      "pr": "চেক দ্য কালার কোড অন দ্য টিন।"
    }
  ],
  "traps": [
    {
      "title": "Coat, Cat, Code",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Coat",
          "note": "রংয়ের স্তর",
          "say": "Coat"
        },
        {
          "en": "Cat",
          "note": "বিড়াল",
          "say": "Cat"
        },
        {
          "en": "Code",
          "note": "কোড",
          "say": "Code"
        }
      ],
      "tip": "\"a coat\" মানে রংয়ের একটা স্তর।"
    },
    {
      "title": "Colour, Collar, Cooler",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Colour",
          "note": "রং",
          "say": "Colour"
        },
        {
          "en": "Collar",
          "note": "কলার",
          "say": "Collar"
        },
        {
          "en": "Cooler",
          "note": "শীতল",
          "say": "Cooler"
        }
      ],
      "tip": "\"colour\" মানে রং।"
    },
    {
      "title": "White, Wait, Light",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "White",
          "note": "সাদা",
          "say": "White"
        },
        {
          "en": "Wait",
          "note": "অপেক্ষা",
          "say": "Wait"
        },
        {
          "en": "Light",
          "note": "হালকা",
          "say": "Light"
        }
      ],
      "tip": "\"white\" মানে সাদা।"
    }
  ],
  "listening": [
    {
      "say": "Paint the living room white.",
      "options": [
        {
          "t": "বসার ঘর সাদা করো",
          "ok": true
        },
        {
          "t": "রান্নাঘর নীল করো",
          "ok": false
        },
        {
          "t": "রং তুলে ফেলো",
          "ok": false
        }
      ],
      "why": "white মানে সাদা।"
    },
    {
      "say": "Two coats on the walls.",
      "options": [
        {
          "t": "দেয়ালে দুই কোট",
          "ok": true
        },
        {
          "t": "দেয়ালে দশ কোট",
          "ok": false
        },
        {
          "t": "দেয়ালে কোট নয়",
          "ok": false
        }
      ],
      "why": "two মানে দুই।"
    },
    {
      "say": "Match this colour.",
      "options": [
        {
          "t": "এই রংয়ের সাথে মেলাও",
          "ok": true
        },
        {
          "t": "রং বদলাও",
          "ok": false
        },
        {
          "t": "রং ফেলে দাও",
          "ok": false
        }
      ],
      "why": "match মানে মেলানো।"
    },
    {
      "say": "Check the colour code on the tin.",
      "options": [
        {
          "t": "টিনের রং কোড দেখো",
          "ok": true
        },
        {
          "t": "টিন ফেলে দাও",
          "ok": false
        },
        {
          "t": "কোড মুছে ফেলো",
          "ok": false
        }
      ],
      "why": "code মানে কোড।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"রং\" (ইংরেজিতে লিখুন)",
      "answers": [
        "colour",
        "color",
        "paint"
      ],
      "show": "Colour",
      "why": "Colour = রং।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "How many coats?",
      "answers": [
        "how many coats"
      ],
      "show": "How many coats?",
      "why": "coats = রংয়ের স্তর।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Paint the living room ___.",
      "answers": [
        "white"
      ],
      "show": "white",
      "why": "white = সাদা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "রং করার আগে কোন ক্রমে?",
      "steps": [
        {
          "en": "Read the work order",
          "bn": "কাজের নির্দেশ পড়ুন"
        },
        {
          "en": "Check the colour code",
          "bn": "রং কোড দেখুন"
        },
        {
          "en": "Count how much paint you need",
          "bn": "কত রং লাগবে গুনুন"
        },
        {
          "en": "Ask the foreman if unsure",
          "bn": "সন্দেহ হলে জিজ্ঞেস করুন"
        }
      ],
      "why": "O*NET: নির্দেশ পড়া ও পরিমাণ হিসাব।"
    },
    {
      "ask": "রং নমুনার চেয়ে গাঢ় দেখাচ্ছে। কী করবেন?",
      "steps": [
        {
          "en": "Stop",
          "bn": "থামুন"
        },
        {
          "en": "Show the foreman",
          "bn": "ফোরম্যানকে দেখান"
        },
        {
          "en": "Compare with the sample",
          "bn": "নমুনার সাথে মেলান"
        },
        {
          "en": "Wait for an answer",
          "bn": "উত্তরের অপেক্ষা করুন"
        }
      ],
      "why": "ভুল রংয়ে কাজ করলে সব নষ্ট।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "টিনের রং কোড নমুনার সাথে মেলে না।",
      "options": [
        {
          "t": "I paint. (রং করি)",
          "ok": true
        },
        {
          "t": "I stop and ask. (থেমে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I check again. (আবার দেখি)",
          "ok": false
        }
      ],
      "why": "ভুল রং হলে দেয়াল আবার করতে হবে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "কত রং লাগবে আন্দাজ নেই।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I ask the foreman. (জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I measure first. (আগে মাপি)",
          "ok": false
        }
      ],
      "why": "O*NET: পরিমাণ হিসাব কাজের অংশ।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "কাজের নির্দেশ বুঝছেন না।",
      "options": [
        {
          "t": "I start. (শুরু করি)",
          "ok": true
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I read again. (আবার পড়ি)",
          "ok": false
        }
      ],
      "why": "না বুঝে কাজ করলে ভুল হয়।"
    }
  ],
  "speak": [
    0,
    1,
    2
  ],
  "dialogue": [
    {
      "boss": "What colour is this room?",
      "bn": "এই ঘরের রং কী?",
      "choices": [
        {
          "stars": 3,
          "en": "White, sir. The work order says white.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I think white.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "No idea.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "How many coats?",
      "bn": "কয় কোট?",
      "choices": [
        {
          "stars": 3,
          "en": "Two coats, sir. It is on the order.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Maybe two.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Is the colour right?",
      "bn": "রং কি ঠিক?",
      "choices": [
        {
          "stars": 3,
          "en": "It looks darker, sir. Please check the sample.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Looks fine.",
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
      "boss": "How much paint do we need?",
      "bn": "কত রং লাগবে?",
      "choices": [
        {
          "stars": 3,
          "en": "I will measure the room first, sir.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "A lot.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Enough.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "রং কোড না দেখে রং করা ঠিক।",
      "a": false,
      "why": "আগে কোড দেখুন।"
    },
    {
      "q": "\"Coat\" মানে রংয়ের স্তর।",
      "a": true,
      "why": "coat।"
    },
    {
      "q": "O*NET: কত রং লাগবে হিসাব করা পেইন্টারের কাজ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "নির্দেশ না বুঝলে জিজ্ঞেস করা উচিত।",
      "a": true,
      "why": "ভুল কমে।"
    },
    {
      "q": "রং গাঢ় দেখালেও কিছু বলার দরকার নেই।",
      "a": false,
      "why": "জানান।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Which colour is this room?",
        "bn": "এই ঘরের রং কোনটা?"
      },
      {
        "en": "How many coats?",
        "bn": "কয় কোট?"
      },
      {
        "en": "It is darker than the sample.",
        "bn": "এটা নমুনার চেয়ে গাঢ়।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Preparing Surfaces: Cover, Fill, Sand & Prime",
    "id": "pt-prep"
  }
};
