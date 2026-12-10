window.LESSON = {
  "id": "hc-eat",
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
    "নতুন সহায়ক",
    "দক্ষ সহায়ক",
    "ভরসার সহায়ক"
  ],
  "who": "হেলথকেয়ার সহায়ক",
  "title": "Meals, Diet Limits & Records",
  "titleBn": "খাবার, খাদ্য-সীমা ও রেকর্ড",
  "scene": "O*NET: রোগীকে খাওয়ানো, খাদ্য-সীমা ও অ্যালার্জি দেখা, খাবার-পানি ও বর্জ্যের পরিমাণ লিখে রাখা সহায়কের কাজ। ট্রে দেওয়ার আগে নাম ও ট্রে মেলান।",
  "hook": {
    "en": "Is this your tray?",
    "bn": "এটা কি আপনার ট্রে?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Is this your tray?",
      "bn": "এটা কি আপনার ট্রে?",
      "pr": "ইজ দিস ইওর ট্রে?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Do you have any allergies?",
      "bn": "আপনার কি কোনো অ্যালার্জি আছে?",
      "pr": "ডু ইউ হ্যাভ এনি অ্যালার্জিজ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is there food you cannot eat?",
      "bn": "এমন খাবার আছে যা আপনি খেতে পারেন না?",
      "pr": "ইজ দেয়ার ফুড ইউ ক্যান্ট ইট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Shall I help you eat?",
      "bn": "আমি কি খেতে সাহায্য করব?",
      "pr": "শ্যাল আই হেল্প ইউ ইট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please eat slowly.",
      "bn": "ধীরে খান।",
      "pr": "প্লিজ ইট স্লোলি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Would you like some water?",
      "bn": "একটু পানি খাবেন?",
      "pr": "উড ইউ লাইক সাম ওয়াটার?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Check the name on the tray.",
      "bn": "ট্রের নাম মিলিয়ে নিন।",
      "pr": "চেক দ্য নেম অন দ্য ট্রে।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "He has a special diet.",
      "bn": "তার বিশেষ খাদ্যতালিকা আছে।",
      "pr": "হি হ্যাজ আ স্পেশাল ডায়েট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Write down how much she drank.",
      "bn": "সে কতটা পান করেছে লিখে রাখুন।",
      "pr": "রাইট ডাউন হাউ মাচ শি ড্রাঙ্ক।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell the nurse if he cannot swallow.",
      "bn": "গিলতে না পারলে নার্সকে বলুন।",
      "pr": "টেল দ্য নার্স ইফ হি ক্যানট সোয়ালো।"
    }
  ],
  "traps": [
    {
      "title": "Tray, Try, Train",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Tray",
          "note": "ট্রে",
          "say": "Tray"
        },
        {
          "en": "Try",
          "note": "চেষ্টা",
          "say": "Try"
        },
        {
          "en": "Train",
          "note": "ট্রেন",
          "say": "Train"
        }
      ],
      "tip": "\"a tray\" মানে ট্রে।"
    },
    {
      "title": "Diet, Dirt, Debt",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Diet",
          "note": "খাদ্যতালিকা",
          "say": "Diet"
        },
        {
          "en": "Dirt",
          "note": "ময়লা",
          "say": "Dirt"
        },
        {
          "en": "Debt",
          "note": "ঋণ",
          "say": "Debt"
        }
      ],
      "tip": "\"a diet\" মানে খাদ্যতালিকা।"
    },
    {
      "title": "Swallow, Shallow, Follow",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Swallow",
          "note": "গেলা",
          "say": "Swallow"
        },
        {
          "en": "Shallow",
          "note": "অগভীর",
          "say": "Shallow"
        },
        {
          "en": "Follow",
          "note": "অনুসরণ",
          "say": "Follow"
        }
      ],
      "tip": "\"swallow\" মানে গেলা।"
    }
  ],
  "listening": [
    {
      "say": "Do you have any allergies?",
      "options": [
        {
          "t": "আপনার কি কোনো অ্যালার্জি আছে",
          "ok": true
        },
        {
          "t": "আপনি কি ক্লান্ত",
          "ok": false
        },
        {
          "t": "আপনি কি রাগী",
          "ok": false
        }
      ],
      "why": "allergies মানে অ্যালার্জি।"
    },
    {
      "say": "Please eat slowly.",
      "options": [
        {
          "t": "ধীরে খান",
          "ok": true
        },
        {
          "t": "দ্রুত খান",
          "ok": false
        },
        {
          "t": "খাবেন না",
          "ok": false
        }
      ],
      "why": "slowly মানে ধীরে।"
    },
    {
      "say": "Write down how much she drank.",
      "options": [
        {
          "t": "সে কতটা পান করেছে লিখে রাখুন",
          "ok": true
        },
        {
          "t": "পানি ফেলে দিন",
          "ok": false
        },
        {
          "t": "কিছু লিখবেন না",
          "ok": false
        }
      ],
      "why": "drank মানে পান করেছে।"
    },
    {
      "say": "Tell the nurse if he cannot swallow.",
      "options": [
        {
          "t": "গিলতে না পারলে নার্সকে বলুন",
          "ok": true
        },
        {
          "t": "গিলতে জোর করুন",
          "ok": false
        },
        {
          "t": "চুপ থাকুন",
          "ok": false
        }
      ],
      "why": "swallow মানে গেলা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"খাদ্যতালিকা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "diet"
      ],
      "show": "Diet",
      "why": "Diet = খাদ্যতালিকা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Is this your tray?",
      "answers": [
        "is this your tray"
      ],
      "show": "Is this your tray?",
      "why": "tray = ট্রে।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Check the ___ on the tray.",
      "answers": [
        "name"
      ],
      "show": "name",
      "why": "name = নাম।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "ট্রে দেওয়ার ধাপ কোন ক্রমে?",
      "steps": [
        {
          "en": "Check the name on the tray",
          "bn": "ট্রের নাম মেলান"
        },
        {
          "en": "Check the diet and allergies",
          "bn": "খাদ্য-সীমা ও অ্যালার্জি দেখুন"
        },
        {
          "en": "Help the patient sit up",
          "bn": "বসতে সাহায্য করুন"
        },
        {
          "en": "Write how much they ate",
          "bn": "কতটা খেলেন লিখুন"
        }
      ],
      "why": "O*NET: খাদ্য-সীমা ও অ্যালার্জি দেখা।"
    },
    {
      "ask": "রোগী খেতে গিয়ে কাশছেন, গিলতে কষ্ট। কী করবেন?",
      "steps": [
        {
          "en": "Stop feeding",
          "bn": "খাওয়ানো থামান"
        },
        {
          "en": "Stay with them",
          "bn": "সাথে থাকুন"
        },
        {
          "en": "Call the nurse",
          "bn": "নার্সকে ডাকুন"
        },
        {
          "en": "Write what happened",
          "bn": "কী ঘটল লিখুন"
        }
      ],
      "why": "লক্ষণ নার্সকে জানান।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "ট্রে অন্য রোগীর নামে, তবু দিয়ে দিচ্ছেন।",
      "options": [
        {
          "t": "I give it. (দিই)",
          "ok": true
        },
        {
          "t": "I check the name. (নাম মেলাই)",
          "ok": false
        },
        {
          "t": "I ask the nurse. (নার্সকে জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "ভুল খাবার ক্ষতি করতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "রোগী বললেন তাঁর অ্যালার্জি আছে, আপনি খেয়াল করছেন না।",
      "options": [
        {
          "t": "I ignore. (উপেক্ষা করি)",
          "ok": true
        },
        {
          "t": "I tell the nurse. (নার্সকে জানাই)",
          "ok": false
        },
        {
          "t": "I check the tray. (ট্রে দেখি)",
          "ok": false
        }
      ],
      "why": "O*NET: অ্যালার্জি দেখা কাজ।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "কতটা পান করলেন লিখে রাখেননি।",
      "options": [
        {
          "t": "I forget. (ভুলে যাই)",
          "ok": true
        },
        {
          "t": "I write it. (লিখি)",
          "ok": false
        },
        {
          "t": "I write it now. (এখনই লিখি)",
          "ok": false
        }
      ],
      "why": "O*NET: পরিমাণ লিখে রাখা কাজ।"
    }
  ],
  "speak": [
    0,
    1,
    3
  ],
  "dialogue": [
    {
      "boss": "Is this my food?",
      "bn": "এটা কি আমার খাবার?",
      "choices": [
        {
          "stars": 3,
          "en": "Let me check your name on the tray, sir. Yes, it is yours.",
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
      "boss": "I cannot eat this.",
      "bn": "আমি এটা খেতে পারি না।",
      "choices": [
        {
          "stars": 3,
          "en": "I am sorry, madam. I will ask the nurse about your diet.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Eat.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Okay.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "I feel I will choke.",
      "bn": "আমার দম আটকে যাচ্ছে মনে হচ্ছে।",
      "choices": [
        {
          "stars": 3,
          "en": "Please stop, sir. I am here. I will call the nurse now.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Wait.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Okay.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "I am not hungry.",
      "bn": "আমার ক্ষুধা নেই।",
      "choices": [
        {
          "stars": 3,
          "en": "That is okay, madam. I will write it down and tell the nurse.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Eat.",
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
    }
  ],
  "quiz": [
    {
      "q": "নাম না মিলিয়ে ট্রে দেওয়া ঠিক।",
      "a": false,
      "why": "আগে নাম মেলান।"
    },
    {
      "q": "\"Diet\" মানে খাদ্যতালিকা।",
      "a": true,
      "why": "diet।"
    },
    {
      "q": "O*NET: খাবার-পানির পরিমাণ লিখে রাখা সহায়কের কাজ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "গিলতে কষ্ট হলে নার্সকে জানান।",
      "a": true,
      "why": "নিরাপত্তা।"
    },
    {
      "q": "অ্যালার্জির কথা উপেক্ষা করা ঠিক।",
      "a": false,
      "why": "নার্সকে জানান।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Is this your tray?",
        "bn": "এটা কি আপনার ট্রে?"
      },
      {
        "en": "Do you have any allergies?",
        "bn": "আপনার কি কোনো অ্যালার্জি আছে?"
      },
      {
        "en": "Tell the nurse if he cannot swallow.",
        "bn": "গিলতে না পারলে নার্সকে বলুন।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার হাসপাতালের নিয়ম, প্রশিক্ষণ ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Turning, Lifting & Moving Patients",
    "id": "hc-move"
  }
};
