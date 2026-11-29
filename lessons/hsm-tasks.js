window.LESSON = {
  "id": "hsm-tasks",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    3,
    5,
    6
  ],
  "ranks": [
    "নতুন গৃহকর্মী",
    "দক্ষ গৃহকর্মী",
    "ভরসার গৃহকর্মী"
  ],
  "who": "গৃহকর্মী",
  "title": "Daily Tasks & Instructions",
  "titleBn": "প্রতিদিনের কাজ ও নির্দেশ",
  "scene": "নতুন বাড়িতে প্রথম দিনেই কাজের নির্দেশ বুঝে নেওয়া সবচেয়ে জরুরি। না বুঝলে \"Please show me\" বলতে শিখুন।",
  "hook": {
    "en": "Please show me how to do it.",
    "bn": "দয়া করে দেখিয়ে দিন কীভাবে করতে হয়।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "What should I do first?",
      "bn": "আমি আগে কী করব?",
      "pr": "হোয়াট শুড আই ডু ফার্স্ট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please show me how to do it.",
      "bn": "দয়া করে দেখিয়ে দিন কীভাবে করতে হয়।",
      "pr": "প্লিজ শো মি হাউ টু ডু ইট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I have finished the bedroom.",
      "bn": "আমি শোবার ঘর শেষ করেছি।",
      "pr": "আই হ্যাভ ফিনিশড দ্য বেডরুম।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "What should I do next?",
      "bn": "এরপর কী করব?",
      "pr": "হোয়াট শুড আই ডু নেক্সট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the vacuum cleaner?",
      "bn": "ভ্যাকুয়াম ক্লিনার কোথায়?",
      "pr": "হোয়্যার ইজ দ্য ভ্যাকুয়াম ক্লিনার?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please write it down for me.",
      "bn": "দয়া করে আমার জন্য লিখে দিন।",
      "pr": "প্লিজ রাইট ইট ডাউন ফর মি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Clean the living room first.",
      "bn": "আগে বসার ঘর পরিষ্কার করো।",
      "pr": "ক্লিন দ্য লিভিং রুম ফার্স্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wash the dishes after lunch.",
      "bn": "দুপুরের খাবারের পর বাসন ধুয়ো।",
      "pr": "ওয়াশ দ্য ডিশেস আফটার লাঞ্চ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not touch this.",
      "bn": "এটা ছুঁয়ো না।",
      "pr": "ডু নট টাচ দিস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell me when you finish.",
      "bn": "শেষ হলে আমাকে বলো।",
      "pr": "টেল মি হোয়েন ইউ ফিনিশ।"
    }
  ],
  "traps": [
    {
      "title": "First, Then, Next",
      "intro": "কাজের ক্রম বোঝার শব্দ।",
      "items": [
        {
          "en": "First",
          "note": "প্রথমে",
          "say": "First"
        },
        {
          "en": "Then",
          "note": "তারপর",
          "say": "Then"
        },
        {
          "en": "Next",
          "note": "এরপর",
          "say": "Next"
        }
      ],
      "tip": "\"First clean, then mop\" মানে আগে পরিষ্কার, তারপর মোছা।"
    },
    {
      "title": "Show, Shoe, Sure",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Show",
          "note": "দেখানো",
          "say": "Show"
        },
        {
          "en": "Shoe",
          "note": "জুতা",
          "say": "Shoe"
        },
        {
          "en": "Sure",
          "note": "নিশ্চিত",
          "say": "Sure"
        }
      ],
      "tip": "\"Please show me\" মানে দেখিয়ে দিন।"
    },
    {
      "title": "Dish, Dash, Dishes",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Dish",
          "note": "থালা, বাসন",
          "say": "Dish"
        },
        {
          "en": "Dash",
          "note": "দৌড়",
          "say": "Dash"
        },
        {
          "en": "Dishes",
          "note": "বাসনপত্র",
          "say": "Dishes"
        }
      ],
      "tip": "\"Wash the dishes\" মানে বাসন ধোও।"
    }
  ],
  "listening": [
    {
      "say": "Clean the living room first.",
      "options": [
        {
          "t": "আগে বসার ঘর পরিষ্কার করো",
          "ok": true
        },
        {
          "t": "আগে রান্নাঘর বন্ধ করো",
          "ok": false
        },
        {
          "t": "বসার ঘর বিক্রি করো",
          "ok": false
        }
      ],
      "why": "first মানে আগে। living room মানে বসার ঘর।"
    },
    {
      "say": "Wash the dishes after lunch.",
      "options": [
        {
          "t": "দুপুরের খাবারের পর বাসন ধুয়ো",
          "ok": true
        },
        {
          "t": "সকালে বাসন ফেলো",
          "ok": false
        },
        {
          "t": "রাতে বাসন কেনো",
          "ok": false
        }
      ],
      "why": "wash মানে ধোয়া। after lunch মানে দুপুরের পর।"
    },
    {
      "say": "Do not touch this.",
      "options": [
        {
          "t": "এটা ছুঁয়ো না",
          "ok": true
        },
        {
          "t": "এটা ধরো",
          "ok": false
        },
        {
          "t": "এটা তুলে নাও",
          "ok": false
        }
      ],
      "why": "do not touch মানে ছুঁয়ো না।"
    },
    {
      "say": "Tell me when you finish.",
      "options": [
        {
          "t": "শেষ হলে আমাকে বলো",
          "ok": true
        },
        {
          "t": "শেষ করে বাড়ি যাও",
          "ok": false
        },
        {
          "t": "আমাকে বলো না",
          "ok": false
        }
      ],
      "why": "tell মানে বলা। finish মানে শেষ।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"বাসন\" (ইংরেজিতে লিখুন)",
      "answers": [
        "dishes",
        "dish"
      ],
      "show": "Dishes",
      "why": "Dishes = বাসনপত্র।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Please show me how to do it.",
      "answers": [
        "please show me how to do it"
      ],
      "show": "Please show me how to do it.",
      "why": "show me = দেখিয়ে দিন।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "What should I do ___?",
      "answers": [
        "next"
      ],
      "show": "next",
      "why": "next = এরপর। What should I do next?",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "সকালে নতুন বাড়িতে কাজ শুরু। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Greet: Good morning, madam",
          "bn": "সম্ভাষণ: সুপ্রভাত ম্যাডাম"
        },
        {
          "en": "Ask: What should I do first?",
          "bn": "জিজ্ঞেস করুন: আগে কী করব?"
        },
        {
          "en": "Ask: Please show me how",
          "bn": "বলুন: দেখিয়ে দিন"
        },
        {
          "en": "Start the work",
          "bn": "কাজ শুরু করুন"
        }
      ],
      "why": "প্রথমে ভালো করে বুঝে নিলে পরে ভুল কম হয়।"
    },
    {
      "ask": "একটা কাজ বুঝতে পারছেন না। কী করবেন?",
      "steps": [
        {
          "en": "Do not guess",
          "bn": "আন্দাজ করবেন না"
        },
        {
          "en": "Say: I do not understand",
          "bn": "বলুন: আমি বুঝিনি"
        },
        {
          "en": "Ask: Please show me",
          "bn": "বলুন: দেখিয়ে দিন"
        },
        {
          "en": "Ask: Please write it down",
          "bn": "বলুন: লিখে দিন"
        }
      ],
      "why": "ILO: ভাষা দক্ষতা কর্মীর দরকষাকষি ও অধিকার বোঝার ক্ষমতা বাড়ায়। না বুঝলে জিজ্ঞেস করুন।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "কাজ বুঝতে পারেননি।",
      "options": [
        {
          "t": "I guess and start. (আন্দাজে শুরু করি)",
          "ok": true
        },
        {
          "t": "I ask madam. (ম্যাডামকে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I say: Please show me. (দেখিয়ে দিতে বলি)",
          "ok": false
        }
      ],
      "why": "আন্দাজে করলে ভুল হয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "একটা জিনিস সম্পর্কে বলা হয়েছিল \"Do not touch.\"",
      "options": [
        {
          "t": "I touch it. (ছুঁই)",
          "ok": true
        },
        {
          "t": "I leave it. (রেখে দিই)",
          "ok": false
        },
        {
          "t": "I ask why. (কারণ জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "নিষেধ মানুন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "কাজ শেষ, ম্যাডাম নিচে।",
      "options": [
        {
          "t": "I sit and do nothing. (বসে থাকি)",
          "ok": true
        },
        {
          "t": "I tell madam. (ম্যাডামকে বলি)",
          "ok": false
        },
        {
          "t": "I ask what next. (এরপর কী জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "শেষ হলে জানিয়ে দিন।"
    }
  ],
  "speak": [
    0,
    1,
    5
  ],
  "dialogue": [
    {
      "boss": "Good morning. Today clean the living room first.",
      "bn": "সুপ্রভাত। আজ আগে বসার ঘর পরিষ্কার করো।",
      "choices": [
        {
          "stars": 3,
          "en": "Good morning, madam. Yes. What should I do next?",
          "reply": "Then clean the kitchen.",
          "replyBn": "তারপর রান্নাঘর পরিষ্কার করো।",
          "tip": "দারুণ! বুঝে নিয়ে পরের কাজ জানতে চাইলেন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Do it.",
          "replyBn": "করো।",
          "tip": "\"Okay\" ঠিক আছে, তবে প্রশ্ন করতে ভুলবেন না।"
        },
        {
          "stars": 1,
          "en": "I don't know how.",
          "reply": "I will show you.",
          "replyBn": "আমি দেখিয়ে দেব।",
          "tip": "আগেই বলে দিন \"Please show me\"।"
        }
      ]
    },
    {
      "boss": "Do you understand?",
      "bn": "তুমি কি বুঝেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Not fully, madam. Please show me once.",
          "reply": "Okay. Watch me.",
          "replyBn": "ঠিক আছে। দেখো।",
          "tip": "দারুণ! সৎ উত্তর।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Do it.",
          "replyBn": "করো।",
          "tip": "না বুঝে \"yes\" বলবেন না।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Why?",
          "replyBn": "কেন?",
          "tip": "\"No\" বলে থামবেন না।"
        }
      ]
    },
    {
      "boss": "Have you finished?",
      "bn": "শেষ করেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, madam. I have finished the bedroom. What should I do next?",
          "reply": "Wash the dishes.",
          "replyBn": "বাসন ধোও।",
          "tip": "দারুণ! শেষ কাজ আর পরের প্রশ্ন।"
        },
        {
          "stars": 2,
          "en": "Almost.",
          "reply": "Finish it.",
          "replyBn": "শেষ করো।",
          "tip": "কত সময় লাগবে বলুন।"
        },
        {
          "stars": 1,
          "en": "Tomorrow.",
          "reply": "No. Now.",
          "replyBn": "না। এখন।",
          "tip": "আজ কী বাকি তা বলুন।"
        }
      ]
    },
    {
      "boss": "Do not touch this vase.",
      "bn": "এই ফুলদানি ছুঁয়ো না।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, madam. I will not touch it.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ! নিয়ম মেনে নিলেন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "বাক্য দোহরালে ভুল কমে।"
        },
        {
          "stars": 1,
          "en": "Why?",
          "reply": "It is expensive.",
          "replyBn": "এটা দামি।",
          "tip": "কারণ পরে জিজ্ঞেস করুন, আগে মেনে নিন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "কাজ না বুঝলে আন্দাজে করা ভালো।",
      "a": false,
      "why": "\"Please show me\" বলুন।"
    },
    {
      "q": "\"First\" মানে প্রথমে।",
      "a": true,
      "why": "first = প্রথমে।"
    },
    {
      "q": "শেষ হলে ম্যাডামকে জানানো ভালো।",
      "a": true,
      "why": "জানালে পরের কাজ পাবেন।"
    },
    {
      "q": "\"Do not touch\" মানে ছুঁয়ো না।",
      "a": true,
      "why": "do not touch = ছুঁয়ো না।"
    },
    {
      "q": "ভাষা না বুঝলে নিজের অধিকার বোঝাও কঠিন হয়।",
      "a": true,
      "why": "ILO ও দৈনিক স্টার: ভাষার দক্ষতা কম হলে দরকষাকষি ও অভিযোগ জানানো কঠিন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "What should I do first?",
        "bn": "আমি আগে কী করব?"
      },
      {
        "en": "Please show me how to do it.",
        "bn": "দয়া করে দেখিয়ে দিন কীভাবে করতে হয়।"
      },
      {
        "en": "What should I do next?",
        "bn": "এরপর কী করব?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার চাকরির চুক্তি, পরিবারের নিয়ম ও দেশের আইন সবার আগে।"
  },
  "next": {
    "title": "Kitchen & Food Safety",
    "id": "hsm-kitchen"
  }
};
