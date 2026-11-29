window.LESSON = {
  "id": "drv-fines",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    2,
    3,
    4,
    8
  ],
  "ranks": [
    "নতুন ড্রাইভার",
    "দক্ষ ড্রাইভার",
    "ভরসার ড্রাইভার"
  ],
  "who": "ড্রাইভার",
  "title": "Fines, Parking & Tolls",
  "titleBn": "জরিমানা, পার্কিং ও টোল",
  "scene": "পার্কিং আর জরিমানা ড্রাইভারের মাথাব্যথা। ইংরেজিতে জিজ্ঞেস করতে শিখলে আগে থেকেই বাঁচতে পারবেন।",
  "hook": {
    "en": "Sir, there is a fine on the car.",
    "bn": "স্যার, গাড়িতে একটা জরিমানা এসেছে।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Where can I park?",
      "bn": "আমি কোথায় পার্ক করতে পারি?",
      "pr": "হোয়্যার ক্যান আই পার্ক?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is parking free here?",
      "bn": "এখানে কি পার্কিং ফ্রি?",
      "pr": "ইজ পার্কিং ফ্রি হিয়ার?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How much is the parking?",
      "bn": "পার্কিং কত?",
      "pr": "হাউ মাচ ইজ দ্য পার্কিং?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I got a fine.",
      "bn": "আমি একটা জরিমানা পেয়েছি।",
      "pr": "আই গট আ ফাইন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will tell my company.",
      "bn": "আমি আমার কোম্পানিকে জানাব।",
      "pr": "আই উইল টেল মাই কোম্পানি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "This is a toll road.",
      "bn": "এটা টোল রাস্তা।",
      "pr": "দিস ইজ আ টোল রোড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Pay at the machine.",
      "bn": "মেশিনে টাকা দাও।",
      "pr": "পে অ্যাট দ্য মেশিন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Take a ticket.",
      "bn": "একটা টিকিট নাও।",
      "pr": "টেক আ টিকেট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not park here.",
      "bn": "এখানে পার্ক করবে না।",
      "pr": "ডু নট পার্ক হিয়ার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Your car will be towed.",
      "bn": "আপনার গাড়ি টেনে নেওয়া হবে।",
      "pr": "ইওর কার উইল বি টোড।"
    }
  ],
  "traps": [
    {
      "title": "Fine, Find, Fan",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Fine",
          "note": "জরিমানা, বা ভালো",
          "say": "Fine"
        },
        {
          "en": "Find",
          "note": "খুঁজে পাওয়া",
          "say": "Find"
        },
        {
          "en": "Fan",
          "note": "পাখা",
          "say": "Fan"
        }
      ],
      "tip": "\"I got a fine\" মানে জরিমানা পেয়েছি। \"I am fine\" মানে আমি ভালো আছি।"
    },
    {
      "title": "Toll, Tall, Tool",
      "intro": "স্বরে সামান্য ফারাক।",
      "items": [
        {
          "en": "Toll",
          "note": "রাস্তার টোল",
          "say": "Toll"
        },
        {
          "en": "Tall",
          "note": "লম্বা",
          "say": "Tall"
        },
        {
          "en": "Tool",
          "note": "যন্ত্র",
          "say": "Tool"
        }
      ],
      "tip": "\"toll road\" মানে টোল রাস্তা।"
    },
    {
      "title": "Park, Part, Pack",
      "intro": "মুখে বলার সময় গুলিয়ে যায়।",
      "items": [
        {
          "en": "Park",
          "note": "গাড়ি রাখা",
          "say": "Park"
        },
        {
          "en": "Part",
          "note": "অংশ",
          "say": "Part"
        },
        {
          "en": "Pack",
          "note": "ব্যাগ গোছানো",
          "say": "Pack"
        }
      ],
      "tip": "\"Do not park here\" মানে এখানে গাড়ি রাখবেন না।"
    }
  ],
  "listening": [
    {
      "say": "Pay at the machine.",
      "options": [
        {
          "t": "মেশিনে টাকা দাও",
          "ok": true
        },
        {
          "t": "মেশিন বন্ধ করো",
          "ok": false
        },
        {
          "t": "মেশিন নিয়ে যাও",
          "ok": false
        }
      ],
      "why": "pay মানে টাকা দেওয়া। machine মানে মেশিন।"
    },
    {
      "say": "Take a ticket.",
      "options": [
        {
          "t": "একটা টিকিট নাও",
          "ok": true
        },
        {
          "t": "টিকিট ছিঁড়ে ফেলো",
          "ok": false
        },
        {
          "t": "টিকিট দাও",
          "ok": false
        }
      ],
      "why": "take মানে নেওয়া। ticket মানে টিকিট।"
    },
    {
      "say": "Do not park here.",
      "options": [
        {
          "t": "এখানে পার্ক করবে না",
          "ok": true
        },
        {
          "t": "এখানে পার্ক করো",
          "ok": false
        },
        {
          "t": "এখানে থামো",
          "ok": false
        }
      ],
      "why": "do not মানে করবে না।"
    },
    {
      "say": "Your car will be towed.",
      "options": [
        {
          "t": "আপনার গাড়ি টেনে নেওয়া হবে",
          "ok": true
        },
        {
          "t": "আপনার গাড়ি ধুয়ে দেওয়া হবে",
          "ok": false
        },
        {
          "t": "আপনার গাড়ি বিক্রি হবে",
          "ok": false
        }
      ],
      "why": "towed মানে গাড়ি টেনে নেওয়া।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"জরিমানা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "fine"
      ],
      "show": "Fine",
      "why": "Fine = জরিমানা। \"I am fine\" মানে আমি ভালো আছি।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Do not park here.",
      "answers": [
        "do not park here"
      ],
      "show": "Do not park here.",
      "why": "park = গাড়ি রাখা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Is parking ___ here?",
      "answers": [
        "free"
      ],
      "show": "free",
      "why": "free = বিনামূল্যে। Is parking free here?",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "পার্কিং খুঁজছেন। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Look for a parking sign",
          "bn": "পার্কিং সাইন দেখুন"
        },
        {
          "en": "Check: Is parking free here?",
          "bn": "দেখুন: ফ্রি কি না"
        },
        {
          "en": "Pay at the machine if needed",
          "bn": "দরকার হলে মেশিনে দিন"
        },
        {
          "en": "Keep the ticket safe",
          "bn": "টিকিট সাবধানে রাখুন"
        }
      ],
      "why": "জরিমানা এড়াতে সাইন আর পেমেন্ট দুটোই দেখুন।"
    },
    {
      "ask": "গাড়িতে জরিমানার কাগজ পেলেন। কী করবেন?",
      "steps": [
        {
          "en": "Do not hide it",
          "bn": "লুকাবেন না"
        },
        {
          "en": "Take a photo of it",
          "bn": "ছবি তুলে রাখুন"
        },
        {
          "en": "Tell your boss or company",
          "bn": "বস বা কোম্পানিকে জানান"
        },
        {
          "en": "Ask: How do I pay?",
          "bn": "জিজ্ঞেস করুন: কীভাবে দেব?"
        }
      ],
      "why": "জরিমানা লুকালে সমস্যা বাড়ে। কে দেবে তা কোম্পানির নিয়মে ঠিক হয়।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "পার্কিং জায়গায় \"No parking\" সাইন আছে।",
      "options": [
        {
          "t": "I park anyway. (তবুও রাখি)",
          "ok": true
        },
        {
          "t": "I find another place. (অন্য জায়গা খুঁজি)",
          "ok": false
        },
        {
          "t": "I ask a guard. (গার্ডকে জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "সাইন মানলে জরিমানা ও গাড়ি টেনে নেওয়া এড়ানো যায়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "গাড়িতে জরিমানা পেয়েছেন।",
      "options": [
        {
          "t": "I hide it and say nothing. (লুকাই)",
          "ok": true
        },
        {
          "t": "I tell my boss. (বসকে জানাই)",
          "ok": false
        },
        {
          "t": "I take a photo. (ছবি তুলি)",
          "ok": false
        }
      ],
      "why": "লুকালে পরে বড় সমস্যা হতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "টোল রাস্তায় ঢুকলেন, টাকা দিতে ভুলে গেলেন।",
      "options": [
        {
          "t": "I do not care. (পাত্তা দিই না)",
          "ok": true
        },
        {
          "t": "I ask the boss how to pay. (কীভাবে দেব জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I check the toll account. (টোল অ্যাকাউন্ট দেখি)",
          "ok": false
        }
      ],
      "why": "টোল না দিলে জরিমানা হতে পারে। জেনে নিন।"
    }
  ],
  "speak": [
    0,
    3,
    4
  ],
  "dialogue": [
    {
      "boss": "Sir, there is a fine on the car.",
      "bn": "স্যার, গাড়িতে জরিমানা এসেছে।",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. I will check it and tell you at once.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! সঙ্গে সঙ্গে দায়িত্ব নিলেন।"
        },
        {
          "stars": 2,
          "en": "It is not my fault.",
          "reply": "Who parked?",
          "replyBn": "কে পার্ক করেছিল?",
          "tip": "দোষ খোঁজার আগে হিসাব দেখুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Check the paper.",
          "replyBn": "কাগজ দেখো।",
          "tip": "আগে কাগজটা পড়ুন।"
        }
      ]
    },
    {
      "boss": "Why did you park here?",
      "bn": "তুমি এখানে কেন পার্ক করলে?",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. I did not see the sign. Next time I will check.",
          "reply": "Okay. Be careful.",
          "replyBn": "ঠিক আছে। সাবধান থেকো।",
          "tip": "দারুণ! স্বীকার করলেন।"
        },
        {
          "stars": 2,
          "en": "No other place.",
          "reply": "Find one next time.",
          "replyBn": "পরের বার খুঁজে নিও।",
          "tip": "কারণ বলুন, তারপর সমাধান।"
        },
        {
          "stars": 1,
          "en": "Everyone parks here.",
          "reply": "That is not an answer.",
          "replyBn": "এটা উত্তর নয়।",
          "tip": "অন্যের ভুল দেখিয়ে লাভ নেই।"
        }
      ]
    },
    {
      "boss": "Do you have the parking ticket?",
      "bn": "তোমার কাছে পার্কিং টিকিট আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Here it is.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! পরিষ্কার।"
        },
        {
          "stars": 2,
          "en": "I lost it.",
          "reply": "Please find it.",
          "replyBn": "খুঁজে দেখো।",
          "tip": "হারালে সোজা বলুন: \"Sorry, I lost it.\""
        },
        {
          "stars": 1,
          "en": "No ticket.",
          "reply": "Why not?",
          "replyBn": "কেন না?",
          "tip": "না থাকলে কারণ বলুন।"
        }
      ]
    },
    {
      "boss": "Is this a toll road?",
      "bn": "এটা কি টোল রাস্তা?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. There is a toll. I will pay.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! জানালেন আর দায়িত্ব নিলেন।"
        },
        {
          "stars": 2,
          "en": "I think so.",
          "reply": "Please check.",
          "replyBn": "দেখে নাও।",
          "tip": "\"I think\" নয়। সাইন বা GPS দেখুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Are you sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "না দেখে \"No\" বলবেন না।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "গাড়িতে জরিমানা পেলে লুকিয়ে রাখা উচিত।",
      "a": false,
      "why": "বসকে জানান, ছবি তুলে রাখুন।"
    },
    {
      "q": "\"I got a fine\" মানে আমি জরিমানা পেয়েছি।",
      "a": true,
      "why": "fine = জরিমানা।"
    },
    {
      "q": "\"No parking\" সাইনেও ইচ্ছেমতো গাড়ি রাখা যায়।",
      "a": false,
      "why": "সাইন মানুন, নইলে জরিমানা বা গাড়ি টেনে নেওয়া হতে পারে।"
    },
    {
      "q": "\"Toll\" মানে রাস্তার টোল।",
      "a": true,
      "why": "toll road = টোল রাস্তা।"
    },
    {
      "q": "জরিমানা কে দেবে তা কোম্পানির নিয়মে ঠিক হয়।",
      "a": true,
      "why": "কোম্পানি ও দেশভেদে আলাদা। বসকে জিজ্ঞেস করুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Where can I park?",
        "bn": "আমি কোথায় পার্ক করতে পারি?"
      },
      {
        "en": "Is parking free here?",
        "bn": "এখানে কি পার্কিং ফ্রি?"
      },
      {
        "en": "I will tell my company.",
        "bn": "আমি আমার কোম্পানিকে জানাব।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। নিয়ম দেশভেদে আলাদা ও বদলায়। আইনি পরামর্শ নয়।"
  },
  "next": {
    "title": "Late, Complaints & End of Day",
    "id": "drv-complaints"
  }
};
