window.LESSON = {
  "id": "ms-mortar",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    3,
    4,
    5
  ],
  "ranks": [
    "নতুন মেসন",
    "দক্ষ মেসন",
    "ভরসার মেসন"
  ],
  "who": "মেসন",
  "title": "Mixing Mortar & Protecting Your Skin",
  "titleBn": "মর্টার মেশানো ও ত্বকের সুরক্ষা",
  "scene": "মর্টার ও সিমেন্ট ত্বকে লাগলে ক্ষতি হয়। কীভাবে মেশাবেন জানা না থাকলে জিজ্ঞেস করুন, আন্দাজ নয়।",
  "hook": {
    "en": "How do I mix this? Please show me.",
    "bn": "এটা কীভাবে মেশাব? দেখিয়ে দিন।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "How do I mix this mortar?",
      "bn": "এই মর্টার কীভাবে মেশাব?",
      "pr": "হাউ ডু আই মিক্স দিস মর্টার?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How much water do I add?",
      "bn": "কতটা পানি দেব?",
      "pr": "হাউ মাচ ওয়াটার ডু আই অ্যাড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is the mix too wet?",
      "bn": "মিশ্রণ কি বেশি ভেজা?",
      "pr": "ইজ দ্য মিক্স টু ওয়েট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need gloves. Cement burns my skin.",
      "bn": "আমার গ্লাভস দরকার। সিমেন্ট আমার ত্বক জ্বালায়।",
      "pr": "আই নিড গ্লাভস। সিমেন্ট বার্নস মাই স্কিন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need to wash my hands.",
      "bn": "আমার হাত ধুতে হবে।",
      "pr": "আই নিড টু ওয়াশ মাই হ্যান্ডস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "My skin is red. I need help.",
      "bn": "আমার ত্বক লাল। সাহায্য দরকার।",
      "pr": "মাই স্কিন ইজ রেড। আই নিড হেল্প।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Mix the cement and sand first.",
      "bn": "আগে সিমেন্ট ও বালি মেশাও।",
      "pr": "মিক্স দ্য সিমেন্ট অ্যান্ড স্যান্ড ফার্স্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Add water slowly.",
      "bn": "ধীরে ধীরে পানি দাও।",
      "pr": "অ্যাড ওয়াটার স্লোলি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wear gloves. Do not touch wet cement.",
      "bn": "গ্লাভস পরো। ভেজা সিমেন্ট ছুঁয়ো না।",
      "pr": "ওয়্যার গ্লাভস। ডু নট টাচ ওয়েট সিমেন্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wash your skin if cement gets on it.",
      "bn": "সিমেন্ট লাগলে ত্বক ধুয়ে ফেলো।",
      "pr": "ওয়াশ ইওর স্কিন ইফ সিমেন্ট গেটস অন ইট।"
    }
  ],
  "traps": [
    {
      "title": "Mix, Max, Mess",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Mix",
          "note": "মেশানো",
          "say": "Mix"
        },
        {
          "en": "Max",
          "note": "সর্বোচ্চ",
          "say": "Max"
        },
        {
          "en": "Mess",
          "note": "এলোমেলো",
          "say": "Mess"
        }
      ],
      "tip": "\"mix\" মানে মেশানো।"
    },
    {
      "title": "Cement, Sentiment, Segment",
      "intro": "শুরুটা কাছাকাছি।",
      "items": [
        {
          "en": "Cement",
          "note": "সিমেন্ট",
          "say": "Cement"
        },
        {
          "en": "Sentiment",
          "note": "অনুভূতি",
          "say": "Sentiment"
        },
        {
          "en": "Segment",
          "note": "অংশ",
          "say": "Segment"
        }
      ],
      "tip": "\"cement\" মানে সিমেন্ট।"
    },
    {
      "title": "Sand, Sound, Send",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Sand",
          "note": "বালি",
          "say": "Sand"
        },
        {
          "en": "Sound",
          "note": "শব্দ",
          "say": "Sound"
        },
        {
          "en": "Send",
          "note": "পাঠানো",
          "say": "Send"
        }
      ],
      "tip": "\"sand\" মানে বালি।"
    }
  ],
  "listening": [
    {
      "say": "Mix the cement and sand first.",
      "options": [
        {
          "t": "আগে সিমেন্ট ও বালি মেশাও",
          "ok": true
        },
        {
          "t": "আগে পানি ঢালো",
          "ok": false
        },
        {
          "t": "সিমেন্ট ফেলে দাও",
          "ok": false
        }
      ],
      "why": "first মানে আগে।"
    },
    {
      "say": "Add water slowly.",
      "options": [
        {
          "t": "ধীরে ধীরে পানি দাও",
          "ok": true
        },
        {
          "t": "একসাথে সব পানি ঢালো",
          "ok": false
        },
        {
          "t": "পানি সরাও",
          "ok": false
        }
      ],
      "why": "slowly মানে ধীরে।"
    },
    {
      "say": "Wear gloves. Do not touch wet cement.",
      "options": [
        {
          "t": "গ্লাভস পরো। ভেজা সিমেন্ট ছুঁয়ো না",
          "ok": true
        },
        {
          "t": "খালি হাতে ধরো",
          "ok": false
        },
        {
          "t": "গ্লাভস ফেলো",
          "ok": false
        }
      ],
      "why": "wear মানে পরা।"
    },
    {
      "say": "Wash your skin if cement gets on it.",
      "options": [
        {
          "t": "সিমেন্ট লাগলে ত্বক ধুয়ে ফেলো",
          "ok": true
        },
        {
          "t": "সিমেন্ট রেখে দাও",
          "ok": false
        },
        {
          "t": "ত্বকে ঘষো না",
          "ok": false
        }
      ],
      "why": "wash মানে ধোয়া।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"সিমেন্ট\" (ইংরেজিতে লিখুন)",
      "answers": [
        "cement"
      ],
      "show": "Cement",
      "why": "Cement = সিমেন্ট।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Add water slowly.",
      "answers": [
        "add water slowly"
      ],
      "show": "Add water slowly.",
      "why": "slowly = ধীরে।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "I need to ___ my hands.",
      "answers": [
        "wash"
      ],
      "show": "wash",
      "why": "wash = ধোয়া।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "মর্টার মেশানো কোন ক্রমে?",
      "steps": [
        {
          "en": "Ask your supervisor for the mix",
          "bn": "মিশ্রণ কেমন হবে সুপারভাইজারকে জিজ্ঞেস করুন"
        },
        {
          "en": "Put on gloves",
          "bn": "গ্লাভস পরুন"
        },
        {
          "en": "Mix the dry cement and sand",
          "bn": "শুকনো সিমেন্ট ও বালি মেশান"
        },
        {
          "en": "Add water slowly",
          "bn": "ধীরে ধীরে পানি দিন"
        }
      ],
      "why": "অনুপাত প্রকল্পভেদে আলাদা। সুপারভাইজারকে জিজ্ঞেস করুন।"
    },
    {
      "ask": "হাতে সিমেন্ট লেগে জ্বালা করছে। কী করবেন?",
      "steps": [
        {
          "en": "Stop work",
          "bn": "কাজ থামান"
        },
        {
          "en": "Wash the skin with clean water",
          "bn": "পরিষ্কার পানিতে ধুয়ে ফেলুন"
        },
        {
          "en": "Tell your supervisor",
          "bn": "সুপারভাইজারকে জানান"
        },
        {
          "en": "Ask for help if it is serious",
          "bn": "গুরুতর হলে সাহায্য চান"
        }
      ],
      "why": "NC DOL: ভেজা কংক্রিট/সিমেন্ট ত্বকের স্বাস্থ্যঝুঁকি।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "মিশ্রণের অনুপাত জানেন না, আন্দাজে মেশাতে চান।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I ask my supervisor. (সুপারভাইজারকে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I ask him to show me. (দেখাতে বলি)",
          "ok": false
        }
      ],
      "why": "ভুল মিশ্রণে দেয়াল দুর্বল।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "গ্লাভস নেই, খালি হাতে মর্টার মাখতে চান।",
      "options": [
        {
          "t": "I use my bare hands. (খালি হাতে মাখি)",
          "ok": true
        },
        {
          "t": "I ask for gloves. (গ্লাভস চাই)",
          "ok": false
        },
        {
          "t": "I wait. (অপেক্ষা করি)",
          "ok": false
        }
      ],
      "why": "সিমেন্ট ত্বক জ্বালায়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "হাতে সিমেন্ট লেগেছে, লাঞ্চে বসছেন।",
      "options": [
        {
          "t": "I eat. (খাই)",
          "ok": true
        },
        {
          "t": "I wash my hands first. (আগে হাত ধুই)",
          "ok": false
        },
        {
          "t": "I clean my gloves. (গ্লাভস পরিষ্কার করি)",
          "ok": false
        }
      ],
      "why": "ধুয়ে নিন।"
    }
  ],
  "speak": [
    0,
    3,
    5
  ],
  "dialogue": [
    {
      "boss": "Mix the mortar.",
      "bn": "মর্টার মেশাও।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. How much water? Please show me the mix.",
          "reply": "Look. Like this.",
          "replyBn": "দেখো। এভাবে।",
          "tip": "দারুণ! জিজ্ঞেস করেছেন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Go.",
          "replyBn": "যাও।",
          "tip": "না বুঝলে জিজ্ঞেস করুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Ask.",
          "replyBn": "জিজ্ঞেস করো।",
          "tip": "জানতে চেষ্টা করুন।"
        }
      ]
    },
    {
      "boss": "Is the mix too wet?",
      "bn": "মিশ্রণ কি বেশি ভেজা?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will add more sand and mix again.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Maybe.",
          "reply": "Look.",
          "replyBn": "দেখো।",
          "tip": "ভালো করে দেখে বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Check.",
          "replyBn": "দেখো।",
          "tip": "দেখে বলুন।"
        }
      ]
    },
    {
      "boss": "Where are your gloves?",
      "bn": "তোমার গ্লাভস কোথায়?",
      "choices": [
        {
          "stars": 3,
          "en": "I need gloves, sir. Cement burns my skin.",
          "reply": "I will get them.",
          "replyBn": "আমি আনছি।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "In the bag.",
          "reply": "Wear them.",
          "replyBn": "পরো।",
          "tip": "এখনই পরুন।"
        },
        {
          "stars": 1,
          "en": "I don't need them.",
          "reply": "You do.",
          "replyBn": "দরকার আছে।",
          "tip": "স্বাস্থ্য আগে।"
        }
      ]
    },
    {
      "boss": "Your hands are red.",
      "bn": "তোমার হাত লাল।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will wash them. I need help.",
          "reply": "Go. Wash now.",
          "replyBn": "যাও। এখনই ধোও।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "It is okay.",
          "reply": "Wash.",
          "replyBn": "ধোও।",
          "tip": "ধুয়ে ফেলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Look!",
          "replyBn": "দেখো!",
          "tip": "লুকাবেন না।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "মিশ্রণের অনুপাত না জানলে আন্দাজ করা ঠিক।",
      "a": false,
      "why": "জিজ্ঞেস করুন।"
    },
    {
      "q": "ভেজা সিমেন্ট ত্বকের ক্ষতি করতে পারে।",
      "a": true,
      "why": "NC DOL।"
    },
    {
      "q": "সিমেন্ট লাগলে ত্বক ধুয়ে ফেলা ভালো।",
      "a": true,
      "why": "পরিষ্কার পানি।"
    },
    {
      "q": "\"Mix\" মানে মেশানো।",
      "a": true,
      "why": "mix = মেশানো।"
    },
    {
      "q": "খালি হাতে মর্টার মাখা নিরাপদ।",
      "a": false,
      "why": "গ্লাভস পরুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "How do I mix this mortar?",
        "bn": "এই মর্টার কীভাবে মেশাব?"
      },
      {
        "en": "I need gloves. Cement burns my skin.",
        "bn": "আমার গ্লাভস দরকার। সিমেন্ট আমার ত্বক জ্বালায়।"
      },
      {
        "en": "I need to wash my hands.",
        "bn": "আমার হাত ধুতে হবে।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Laying, Level, Plumb & Measuring",
    "id": "ms-laying"
  }
};
