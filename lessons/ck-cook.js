window.LESSON = {
  "id": "ck-cook",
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
  "title": "Cooking, Recipes & Tasting",
  "titleBn": "রান্না, রেসিপি ও স্বাদ দেখা",
  "scene": "O*NET: রেসিপি অনুযায়ী মশলা দিয়ে রান্না, ওভেন-গ্রিলের তাপ ঠিক রাখা কুকের কাজ। WHO: মাংস, হাঁস-মুরগি, ডিম, সামুদ্রিক খাবার ভালো করে সেদ্ধ বা রান্না করুন। আপনার সাইটের রেসিপি ও শেফের নির্দেশ আগে।",
  "hook": {
    "en": "Is it cooked all the way through?",
    "bn": "এটা কি ভেতর পর্যন্ত রান্না হয়েছে?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Is the oven hot enough?",
      "bn": "ওভেন কি যথেষ্ট গরম?",
      "pr": "ইজ দ্য ওভেন হট ইনাফ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How long should I cook this?",
      "bn": "এটা কতক্ষণ রান্না করব?",
      "pr": "হাউ লং শুড আই কুক দিস?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is this enough salt?",
      "bn": "লবণ কি যথেষ্ট?",
      "pr": "ইজ দিস ইনাফ সল্ট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can you taste it, chef?",
      "bn": "শেফ, আপনি কি স্বাদ দেখবেন?",
      "pr": "ক্যান ইউ টেস্ট ইট, শেফ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "It is not ready yet.",
      "bn": "এটা এখনো তৈরি নয়।",
      "pr": "ইট ইজ নট রেডি ইয়েট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Should I turn the heat down?",
      "bn": "আঁচ কমাব?",
      "pr": "শুড আই টার্ন দ্য হিট ডাউন?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Stir the soup slowly.",
      "bn": "স্যুপ ধীরে নাড়ুন।",
      "pr": "স্টির দ্য সুপ স্লোলি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Cook the chicken thoroughly.",
      "bn": "মুরগি ভালো করে রান্না করুন।",
      "pr": "কুক দ্য চিকেন থরোলি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Bring the soup to the boil.",
      "bn": "স্যুপ ফুটিয়ে নিন।",
      "pr": "ব্রিং দ্য সুপ টু দ্য বয়েল।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Use a clean spoon each time you taste.",
      "bn": "প্রতিবার স্বাদ দেখতে পরিষ্কার চামচ নিন।",
      "pr": "ইউজ আ ক্লিন স্পুন ইচ টাইম ইউ টেস্ট।"
    }
  ],
  "traps": [
    {
      "title": "Boil, Bowl, Ball",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Boil",
          "note": "ফোটানো",
          "say": "Boil"
        },
        {
          "en": "Bowl",
          "note": "বাটি",
          "say": "Bowl"
        },
        {
          "en": "Ball",
          "note": "বল",
          "say": "Ball"
        }
      ],
      "tip": "\"boil\" মানে ফোটানো।"
    },
    {
      "title": "Stir, Star, Stare",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Stir",
          "note": "নাড়া",
          "say": "Stir"
        },
        {
          "en": "Star",
          "note": "তারা",
          "say": "Star"
        },
        {
          "en": "Stare",
          "note": "তাকিয়ে থাকা",
          "say": "Stare"
        }
      ],
      "tip": "\"stir\" মানে নাড়া।"
    },
    {
      "title": "Taste, Test, Toast",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Taste",
          "note": "স্বাদ",
          "say": "Taste"
        },
        {
          "en": "Test",
          "note": "পরীক্ষা",
          "say": "Test"
        },
        {
          "en": "Toast",
          "note": "টোস্ট",
          "say": "Toast"
        }
      ],
      "tip": "\"taste\" মানে স্বাদ।"
    }
  ],
  "listening": [
    {
      "say": "Is the oven hot enough?",
      "options": [
        {
          "t": "ওভেন কি যথেষ্ট গরম",
          "ok": true
        },
        {
          "t": "ওভেন কি বন্ধ",
          "ok": false
        },
        {
          "t": "ওভেন কি ভাঙা",
          "ok": false
        }
      ],
      "why": "hot মানে গরম।"
    },
    {
      "say": "Stir the soup slowly.",
      "options": [
        {
          "t": "স্যুপ ধীরে নাড়ুন",
          "ok": true
        },
        {
          "t": "স্যুপ ফেলুন",
          "ok": false
        },
        {
          "t": "স্যুপ ঠান্ডা করুন",
          "ok": false
        }
      ],
      "why": "stir মানে নাড়া।"
    },
    {
      "say": "Cook the chicken thoroughly.",
      "options": [
        {
          "t": "মুরগি ভালো করে রান্না করুন",
          "ok": true
        },
        {
          "t": "মুরগি কাঁচা রাখুন",
          "ok": false
        },
        {
          "t": "মুরগি ছুঁড়ে ফেলুন",
          "ok": false
        }
      ],
      "why": "thoroughly মানে ভালো করে।"
    },
    {
      "say": "Use a clean spoon each time you taste.",
      "options": [
        {
          "t": "প্রতিবার স্বাদ দেখতে পরিষ্কার চামচ নিন",
          "ok": true
        },
        {
          "t": "একই চামচ বারবার নিন",
          "ok": false
        },
        {
          "t": "চামচ ফেলে দিন",
          "ok": false
        }
      ],
      "why": "clean মানে পরিষ্কার।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ফোটানো\" (ইংরেজিতে লিখুন)",
      "answers": [
        "boil"
      ],
      "show": "Boil",
      "why": "Boil = ফোটানো।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Stir the soup slowly.",
      "answers": [
        "stir the soup slowly"
      ],
      "show": "Stir the soup slowly.",
      "why": "slowly = ধীরে।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Cook the chicken ___.",
      "answers": [
        "thoroughly"
      ],
      "show": "thoroughly",
      "why": "thoroughly = ভালো করে।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "স্যুপ বানানোর ধাপ কোন ক্রমে?",
      "steps": [
        {
          "en": "Prepare the vegetables",
          "bn": "সবজি প্রস্তুত করুন"
        },
        {
          "en": "Add water and cook",
          "bn": "পানি দিয়ে রান্না করুন"
        },
        {
          "en": "Bring to the boil",
          "bn": "ফুটিয়ে নিন"
        },
        {
          "en": "Taste with a clean spoon",
          "bn": "পরিষ্কার চামচে স্বাদ দেখুন"
        }
      ],
      "why": "WHO: স্যুপ ফুটিয়ে নিন।"
    },
    {
      "ask": "মুরগি ভেতরে কাঁচা মনে হচ্ছে। কী করবেন?",
      "steps": [
        {
          "en": "Do not serve it",
          "bn": "পরিবেশন করবেন না"
        },
        {
          "en": "Cook it more",
          "bn": "আরও রান্না করুন"
        },
        {
          "en": "Check again",
          "bn": "আবার দেখুন"
        },
        {
          "en": "Tell the chef",
          "bn": "শেফকে জানান"
        }
      ],
      "why": "WHO: ভালো করে রান্না করুন।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "মুরগির ভেতরটা কাঁচা, অর্ডার দেরি হচ্ছে, তবু পাঠাচ্ছেন।",
      "options": [
        {
          "t": "I send it. (পাঠাই)",
          "ok": true
        },
        {
          "t": "I cook it more. (আরও রান্না করি)",
          "ok": false
        },
        {
          "t": "I tell the chef. (শেফকে জানাই)",
          "ok": false
        }
      ],
      "why": "WHO: ভালো করে রান্না জরুরি।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "একই চামচে বারবার স্বাদ দেখছেন।",
      "options": [
        {
          "t": "I continue. (চালাই)",
          "ok": true
        },
        {
          "t": "I use a clean spoon. (পরিষ্কার চামচ নিই)",
          "ok": false
        },
        {
          "t": "I wash it. (ধুয়ে নিই)",
          "ok": false
        }
      ],
      "why": "জীবাণু ছড়ায়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "রেসিপির পরিমাপ বুঝেননি, আন্দাজে ঢালছেন।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I ask the chef. (শেফকে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I check the recipe. (রেসিপি দেখি)",
          "ok": false
        }
      ],
      "why": "ভুল মাপে খাবার নষ্ট।"
    }
  ],
  "speak": [
    0,
    1,
    5
  ],
  "dialogue": [
    {
      "boss": "Is it cooked?",
      "bn": "এটা কি রান্না হয়েছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Not yet, chef. I will cook it more. I want it safe.",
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
      "boss": "Taste it.",
      "bn": "স্বাদ দেখো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, chef. I will use a clean spoon.",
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
      "boss": "Turn the heat down.",
      "bn": "আঁচ কমাও।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, chef. It is down now.",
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
      "boss": "Is the soup ready?",
      "bn": "স্যুপ তৈরি?",
      "choices": [
        {
          "stars": 3,
          "en": "It is boiling, chef. Two more minutes.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Soon.",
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
      "q": "মুরগি কাঁচা থাকলেও পরিবেশন করা যায়।",
      "a": false,
      "why": "ভালো করে রান্না করুন।"
    },
    {
      "q": "\"Boil\" মানে ফোটানো।",
      "a": true,
      "why": "boil।"
    },
    {
      "q": "WHO: স্যুপ-স্টু ফুটিয়ে নিন।",
      "a": true,
      "why": "সূত্র: WHO।"
    },
    {
      "q": "একই চামচে স্বাদ দেখা ভালো।",
      "a": false,
      "why": "পরিষ্কার চামচ নিন।"
    },
    {
      "q": "না বুঝলে শেফকে জিজ্ঞেস করুন।",
      "a": true,
      "why": "ভুল কমে।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Is the oven hot enough?",
        "bn": "ওভেন কি যথেষ্ট গরম?"
      },
      {
        "en": "How long should I cook this?",
        "bn": "এটা কতক্ষণ রান্না করব?"
      },
      {
        "en": "It is not ready yet.",
        "bn": "এটা এখনো তৈরি নয়।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Hot Oil, Steam, Burns & Fire",
    "id": "ck-heat"
  }
};
