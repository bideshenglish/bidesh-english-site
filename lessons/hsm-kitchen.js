window.LESSON = {
  "id": "hsm-kitchen",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    1,
    3,
    5,
    6,
    8
  ],
  "ranks": [
    "নতুন গৃহকর্মী",
    "দক্ষ গৃহকর্মী",
    "ভরসার গৃহকর্মী"
  ],
  "who": "গৃহকর্মী",
  "title": "Kitchen & Food Safety",
  "titleBn": "রান্নাঘর ও খাবারের নিরাপত্তা",
  "scene": "রান্নাঘরে হাত পোড়া, কাটা আর নোংরা খাবার সবচেয়ে সাধারণ সমস্যা। জিনিসের নাম ও নিরাপদ কাজ শিখুন।",
  "hook": {
    "en": "Careful! The pot is hot.",
    "bn": "সাবধান! হাঁড়ি গরম।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the knife?",
      "bn": "ছুরিটা কোথায়?",
      "pr": "হোয়্যার ইজ দ্য নাইফ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How do I turn on the stove?",
      "bn": "চুলা কীভাবে জ্বালাব?",
      "pr": "হাউ ডু আই টার্ন অন দ্য স্টোভ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How do you like it cooked?",
      "bn": "আপনি কীভাবে রান্না চান?",
      "pr": "হাউ ডু ইউ লাইক ইট কুকড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is this food still good?",
      "bn": "এই খাবার কি এখনো ভালো?",
      "pr": "ইজ দিস ফুড স্টিল গুড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I washed my hands first.",
      "bn": "আমি আগে হাত ধুয়েছি।",
      "pr": "আই ওয়াশড মাই হ্যান্ডস ফার্স্ট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The pot is very hot.",
      "bn": "হাঁড়ি খুব গরম।",
      "pr": "দ্য পট ইজ ভেরি হট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wash your hands before you cook.",
      "bn": "রান্নার আগে হাত ধোও।",
      "pr": "ওয়াশ ইওর হ্যান্ডস বিফোর ইউ কুক।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the food in the fridge.",
      "bn": "খাবার ফ্রিজে রাখো।",
      "pr": "পুট দ্য ফুড ইন দ্য ফ্রিজ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Turn off the stove.",
      "bn": "চুলা বন্ধ করো।",
      "pr": "টার্ন অফ দ্য স্টোভ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not leave the pot alone.",
      "bn": "হাঁড়ি একা ফেলে যেও না।",
      "pr": "ডু নট লিভ দ্য পট অ্যালোন।"
    }
  ],
  "traps": [
    {
      "title": "Cook, Cool, Cut",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Cook",
          "note": "রান্না করা",
          "say": "Cook"
        },
        {
          "en": "Cool",
          "note": "ঠান্ডা",
          "say": "Cool"
        },
        {
          "en": "Cut",
          "note": "কাটা",
          "say": "Cut"
        }
      ],
      "tip": "\"Cook the rice\" মানে ভাত রান্না করো।"
    },
    {
      "title": "Hot, Heart, Hurt",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Hot",
          "note": "গরম",
          "say": "Hot"
        },
        {
          "en": "Heart",
          "note": "হৃদয়",
          "say": "Heart"
        },
        {
          "en": "Hurt",
          "note": "আঘাত পাওয়া",
          "say": "Hurt"
        }
      ],
      "tip": "\"The pot is hot\" মানে হাঁড়ি গরম।"
    },
    {
      "title": "Knife, Nice, Night",
      "intro": "K নীরব।",
      "items": [
        {
          "en": "Knife",
          "note": "ছুরি",
          "say": "Knife"
        },
        {
          "en": "Nice",
          "note": "সুন্দর",
          "say": "Nice"
        },
        {
          "en": "Night",
          "note": "রাত",
          "say": "Night"
        }
      ],
      "tip": "Knife উচ্চারণ \"নাইফ\"। K বলা হয় না।"
    }
  ],
  "listening": [
    {
      "say": "Wash your hands before you cook.",
      "options": [
        {
          "t": "রান্নার আগে হাত ধোও",
          "ok": true
        },
        {
          "t": "রান্নার পরে হাত ধোও না",
          "ok": false
        },
        {
          "t": "রান্না বন্ধ করো",
          "ok": false
        }
      ],
      "why": "before you cook মানে রান্নার আগে।"
    },
    {
      "say": "Put the food in the fridge.",
      "options": [
        {
          "t": "খাবার ফ্রিজে রাখো",
          "ok": true
        },
        {
          "t": "খাবার ফেলে দাও",
          "ok": false
        },
        {
          "t": "খাবার মেঝেতে রাখো",
          "ok": false
        }
      ],
      "why": "fridge মানে ফ্রিজ।"
    },
    {
      "say": "Turn off the stove.",
      "options": [
        {
          "t": "চুলা বন্ধ করো",
          "ok": true
        },
        {
          "t": "চুলা জ্বালাও",
          "ok": false
        },
        {
          "t": "চুলা সরাও",
          "ok": false
        }
      ],
      "why": "turn off মানে বন্ধ করা।"
    },
    {
      "say": "Do not leave the pot alone.",
      "options": [
        {
          "t": "হাঁড়ি একা ফেলে যেও না",
          "ok": true
        },
        {
          "t": "হাঁড়ি ফেলে দাও",
          "ok": false
        },
        {
          "t": "হাঁড়ি ধরো না",
          "ok": false
        }
      ],
      "why": "alone মানে একা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ছুরি\" (ইংরেজিতে লিখুন)",
      "answers": [
        "knife"
      ],
      "show": "Knife",
      "why": "Knife = ছুরি। শুরুর K উচ্চারণ হয় না।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Turn off the stove.",
      "answers": [
        "turn off the stove"
      ],
      "show": "Turn off the stove.",
      "why": "stove = চুলা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Wash your hands ___ you cook.",
      "answers": [
        "before"
      ],
      "show": "before",
      "why": "before = আগে।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "রান্না শুরু করবেন। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Wash your hands",
          "bn": "হাত ধুয়ে নিন"
        },
        {
          "en": "Wash the vegetables",
          "bn": "সবজি ধুন"
        },
        {
          "en": "Cut carefully",
          "bn": "সাবধানে কাটুন"
        },
        {
          "en": "Cook and watch the pot",
          "bn": "রান্না করুন, হাঁড়ির দিকে নজর রাখুন"
        }
      ],
      "why": "কাঁচা আর রান্না করা খাবারের জন্য আলাদা ছুরি-বোর্ড রাখা ভালো।"
    },
    {
      "ask": "রান্না শেষ। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Turn off the stove",
          "bn": "চুলা বন্ধ করুন"
        },
        {
          "en": "Let the pot cool",
          "bn": "হাঁড়ি ঠান্ডা হতে দিন"
        },
        {
          "en": "Put the food in the fridge",
          "bn": "বাকি খাবার ফ্রিজে রাখুন"
        },
        {
          "en": "Wash the dishes",
          "bn": "বাসন ধুন"
        }
      ],
      "why": "চুলা বন্ধ করা সবার আগে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "রান্না চলছে, ফোন এলো।",
      "options": [
        {
          "t": "I go away and leave the pot. (হাঁড়ি রেখে চলে যাই)",
          "ok": true
        },
        {
          "t": "I turn off the stove first. (আগে চুলা বন্ধ করি)",
          "ok": false
        },
        {
          "t": "I ask someone to watch. (কাউকে নজর রাখতে বলি)",
          "ok": false
        }
      ],
      "why": "চলতি চুলা একা ফেলে যাওয়া বিপজ্জনক।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "কাঁচা মাংস কাটার পর সবজি কাটবেন।",
      "options": [
        {
          "t": "I use the same knife without washing. (না ধুয়ে একই ছুরি)",
          "ok": true
        },
        {
          "t": "I wash the knife and board. (ছুরি-বোর্ড ধুই)",
          "ok": false
        },
        {
          "t": "I use a different knife. (আলাদা ছুরি নিই)",
          "ok": false
        }
      ],
      "why": "না ধুলে জীবাণু ছড়ায়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ফ্রিজের খাবারে গন্ধ আছে।",
      "options": [
        {
          "t": "I serve it. (পরিবেশন করি)",
          "ok": true
        },
        {
          "t": "I ask: Is this food still good? (জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I do not serve it. (দিই না)",
          "ok": false
        }
      ],
      "why": "সন্দেহ হলে না দিয়ে জিজ্ঞেস করুন।"
    }
  ],
  "speak": [
    1,
    3,
    4
  ],
  "dialogue": [
    {
      "boss": "Please cook rice and vegetables.",
      "bn": "ভাত আর সবজি রান্না করো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, madam. How do you like it cooked?",
          "reply": "Not too spicy.",
          "replyBn": "বেশি ঝাল না।",
          "tip": "দারুণ! পছন্দ জিজ্ঞেস করলেন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Go.",
          "replyBn": "যাও।",
          "tip": "পছন্দ জিজ্ঞেস করুন।"
        },
        {
          "stars": 1,
          "en": "I don't know how.",
          "reply": "I will show you.",
          "replyBn": "আমি দেখাব।",
          "tip": "\"Please show me\" বললে ভালো।"
        }
      ]
    },
    {
      "boss": "The pot is on the stove. Be careful!",
      "bn": "হাঁড়ি চুলায়। সাবধান!",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, madam. I will be careful. The pot is hot.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! সতর্কতা বুঝেছেন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Be careful.",
          "replyBn": "সাবধান।",
          "tip": "বুঝেছেন বললে ভালো।"
        },
        {
          "stars": 1,
          "en": "I know.",
          "reply": "Still be careful.",
          "replyBn": "তবুও সাবধান।",
          "tip": "আত্মবিশ্বাস ভালো, সাবধানতাও দরকার।"
        }
      ]
    },
    {
      "boss": "Is the milk still good?",
      "bn": "দুধ কি এখনো ভালো?",
      "choices": [
        {
          "stars": 3,
          "en": "Madam, it smells bad. I think we should not use it.",
          "reply": "Okay. Throw it away.",
          "replyBn": "ঠিক আছে। ফেলে দাও।",
          "tip": "দারুণ! নিজের মত জানালেন।"
        },
        {
          "stars": 2,
          "en": "I don't know.",
          "reply": "Check it.",
          "replyBn": "দেখো।",
          "tip": "গন্ধ বা তারিখ দেখে বলুন।"
        },
        {
          "stars": 1,
          "en": "It is fine.",
          "reply": "Smell it.",
          "replyBn": "গন্ধ নাও।",
          "tip": "না দেখে \"fine\" বলবেন না।"
        }
      ]
    },
    {
      "boss": "Did you wash your hands?",
      "bn": "তুমি কি হাত ধুয়েছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, madam. I washed my hands with soap and water.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! সাবান ও পানির কথা বললেন।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "বিস্তারিত বললে ভালো।"
        },
        {
          "stars": 1,
          "en": "Not yet.",
          "reply": "Wash now.",
          "replyBn": "এখন ধোও।",
          "tip": "আগে ধুয়ে নিন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "রান্নার আগে সাবান ও পানি দিয়ে হাত ধুতে হয়।",
      "a": true,
      "why": "গৃহকর্মী গাইডে হাত ধোয়ার পরামর্শ আছে।"
    },
    {
      "q": "চলতি চুলা ফেলে চলে যাওয়া নিরাপদ।",
      "a": false,
      "why": "চুলায় নজর রাখুন বা বন্ধ করুন।"
    },
    {
      "q": "\"Knife\" শব্দের K উচ্চারণ হয় না।",
      "a": true,
      "why": "Knife = নাইফ।"
    },
    {
      "q": "সন্দেহজনক খাবার না জিজ্ঞেস করে পরিবেশন করা ঠিক।",
      "a": false,
      "why": "আগে জিজ্ঞেস করুন।"
    },
    {
      "q": "\"Hot\" মানে গরম।",
      "a": true,
      "why": "hot = গরম।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Is this food still good?",
        "bn": "এই খাবার কি এখনো ভালো?"
      },
      {
        "en": "How do you like it cooked?",
        "bn": "আপনি কীভাবে রান্না চান?"
      },
      {
        "en": "The pot is very hot.",
        "bn": "হাঁড়ি খুব গরম।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার চাকরির চুক্তি, পরিবারের নিয়ম ও দেশের আইন সবার আগে।"
  },
  "next": {
    "title": "Laundry & Ironing",
    "id": "hsm-laundry"
  }
};
