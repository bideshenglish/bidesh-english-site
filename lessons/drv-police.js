window.LESSON = {
  "id": "drv-police",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    1,
    2,
    4,
    6,
    7
  ],
  "ranks": [
    "নতুন ড্রাইভার",
    "দক্ষ ড্রাইভার",
    "ভরসার ড্রাইভার"
  ],
  "who": "ড্রাইভার",
  "title": "Police Stops & Papers",
  "titleBn": "পুলিশ থামালে ও কাগজপত্র",
  "scene": "পুলিশ থামালে ভয় পাবেন না। শান্ত থাকুন, ভদ্রভাবে কাগজ দেখান, না বুঝলে ধীরে বলতে বলুন।",
  "hook": {
    "en": "Good morning, officer. Here is my licence.",
    "bn": "সুপ্রভাত অফিসার। এই নিন আমার লাইসেন্স।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Good morning, officer.",
      "bn": "সুপ্রভাত অফিসার।",
      "pr": "গুড মর্নিং, অফিসার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Here is my licence.",
      "bn": "এই নিন আমার লাইসেন্স।",
      "pr": "হিয়ার ইজ মাই লাইসেন্স।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Here are the car papers.",
      "bn": "এই নিন গাড়ির কাগজ।",
      "pr": "হিয়ার আর দ্য কার পেপারস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I am a company driver.",
      "bn": "আমি কোম্পানির ড্রাইভার।",
      "pr": "আই অ্যাম আ কোম্পানি ড্রাইভার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I do not understand. Please speak slowly.",
      "bn": "আমি বুঝতে পারছি না। দয়া করে ধীরে বলুন।",
      "pr": "আই ডু নট আন্ডারস্ট্যান্ড। প্লিজ স্পিক স্লোলি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can I call my company?",
      "bn": "আমি কি আমার কোম্পানিকে ফোন করতে পারি?",
      "pr": "ক্যান আই কল মাই কোম্পানি?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Please pull over.",
      "bn": "দয়া করে গাড়ি সাইডে থামান।",
      "pr": "প্লিজ পুল ওভার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Show me your licence.",
      "bn": "আপনার লাইসেন্স দেখান।",
      "pr": "শো মি ইওর লাইসেন্স।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Turn off the engine.",
      "bn": "ইঞ্জিন বন্ধ করুন।",
      "pr": "টার্ন অফ দ্য ইঞ্জিন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Sign here, please.",
      "bn": "এখানে সই করুন, প্লিজ।",
      "pr": "সাইন হিয়ার, প্লিজ।"
    }
  ],
  "traps": [
    {
      "title": "Officer, Office, Offer",
      "intro": "শুরুটা এক, মানে আলাদা।",
      "items": [
        {
          "en": "Officer",
          "note": "কর্মকর্তা, পুলিশ অফিসার",
          "say": "Officer"
        },
        {
          "en": "Office",
          "note": "অফিস",
          "say": "Office"
        },
        {
          "en": "Offer",
          "note": "প্রস্তাব",
          "say": "Offer"
        }
      ],
      "tip": "পুলিশকে ডাকতে বলুন \"Officer\"।"
    },
    {
      "title": "Pull over, Pull out, Pull in",
      "intro": "তিনটাই গাড়ি টানার নির্দেশ।",
      "items": [
        {
          "en": "Pull over",
          "note": "পাশে থামা",
          "say": "Pull over"
        },
        {
          "en": "Pull out",
          "note": "রাস্তায় বের হওয়া",
          "say": "Pull out"
        },
        {
          "en": "Pull in",
          "note": "ভেতরে ঢোকা",
          "say": "Pull in"
        }
      ],
      "tip": "\"Pull over\" শুনলে গাড়ি নিরাপদে রাস্তার পাশে থামান।"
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
      "tip": "\"Show me your licence\" মানে লাইসেন্স দেখান।"
    }
  ],
  "listening": [
    {
      "say": "Please pull over.",
      "options": [
        {
          "t": "দয়া করে গাড়ি সাইডে থামান",
          "ok": true
        },
        {
          "t": "দয়া করে জোরে চালান",
          "ok": false
        },
        {
          "t": "দয়া করে ফিরে যান",
          "ok": false
        }
      ],
      "why": "pull over মানে পাশে থামা।"
    },
    {
      "say": "Show me your licence.",
      "options": [
        {
          "t": "আপনার লাইসেন্স দেখান",
          "ok": true
        },
        {
          "t": "আমার লাইসেন্স দেখো",
          "ok": false
        },
        {
          "t": "লাইসেন্স ফেলে দিন",
          "ok": false
        }
      ],
      "why": "show মানে দেখানো। licence মানে লাইসেন্স।"
    },
    {
      "say": "Turn off the engine.",
      "options": [
        {
          "t": "ইঞ্জিন বন্ধ করুন",
          "ok": true
        },
        {
          "t": "ইঞ্জিন চালু করুন",
          "ok": false
        },
        {
          "t": "গাড়ি ধোয়া",
          "ok": false
        }
      ],
      "why": "turn off মানে বন্ধ করা। engine মানে ইঞ্জিন।"
    },
    {
      "say": "Sign here, please.",
      "options": [
        {
          "t": "এখানে সই করুন, প্লিজ",
          "ok": true
        },
        {
          "t": "এখানে থামুন, প্লিজ",
          "ok": false
        },
        {
          "t": "এখানে ঢুকুন, প্লিজ",
          "ok": false
        }
      ],
      "why": "sign মানে সই করা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"লাইসেন্স\" (ইংরেজিতে লিখুন)",
      "answers": [
        "licence",
        "license"
      ],
      "show": "Licence",
      "why": "Licence (বা License) = লাইসেন্স। ব্রিটিশে licence, আমেরিকায় license।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Here is my licence.",
      "answers": [
        "here is my licence"
      ],
      "show": "Here is my licence.",
      "why": "licence = লাইসেন্স। Here is my licence.",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Please speak ___.",
      "answers": [
        "slowly"
      ],
      "show": "slowly",
      "why": "slowly = ধীরে। Please speak slowly.",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "পুলিশ থামাতে বলছে। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Slow down and stop safely",
          "bn": "গতি কমিয়ে নিরাপদে থামুন"
        },
        {
          "en": "Stay calm and greet: Good morning, officer",
          "bn": "শান্ত থেকে সম্ভাষণ করুন"
        },
        {
          "en": "Show the licence and papers",
          "bn": "লাইসেন্স ও কাগজ দেখান"
        },
        {
          "en": "Listen carefully to the officer",
          "bn": "অফিসারের কথা মন দিয়ে শুনুন"
        }
      ],
      "why": "শান্ত আর ভদ্র থাকলে সমস্যা কম হয়। নিয়ম দেশভেদে আলাদা। আইনি পরামর্শ নয়।"
    },
    {
      "ask": "অফিসারের কথা বুঝতে পারছেন না। কী করবেন?",
      "steps": [
        {
          "en": "Do not guess",
          "bn": "আন্দাজ করবেন না"
        },
        {
          "en": "Say: I do not understand",
          "bn": "বলুন: আমি বুঝতে পারছি না"
        },
        {
          "en": "Say: Please speak slowly",
          "bn": "বলুন: ধীরে বলুন"
        },
        {
          "en": "Ask: Can I call my company?",
          "bn": "জিজ্ঞেস করুন: কোম্পানিকে ফোন করতে পারি?"
        }
      ],
      "why": "না বুঝে \"yes\" বললে সমস্যা বাড়তে পারে। ধীরে বলতে বলুন।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "পুলিশ গাড়ি থামাতে বলছে।",
      "options": [
        {
          "t": "I drive away fast. (জোরে চালিয়ে পালাই)",
          "ok": true
        },
        {
          "t": "I stop safely. (নিরাপদে থামি)",
          "ok": false
        },
        {
          "t": "I turn on the indicator and pull over. (ইন্ডিকেটর দিয়ে পাশে থামি)",
          "ok": false
        }
      ],
      "why": "পুলিশের নির্দেশ অমান্য করলে বড় সমস্যা হয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "অফিসার কিছু জিজ্ঞেস করলেন, আপনি বোঝেননি।",
      "options": [
        {
          "t": "I say yes to everything. (সবকিছুতে হ্যাঁ বলি)",
          "ok": true
        },
        {
          "t": "I say: Please speak slowly. (ধীরে বলতে বলি)",
          "ok": false
        },
        {
          "t": "I say: Please say it again. (আবার বলতে বলি)",
          "ok": false
        }
      ],
      "why": "না বুঝে \"yes\" বললে ভুল বোঝাবুঝি হতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "অফিসার কাগজ চাইলেন।",
      "options": [
        {
          "t": "I argue and refuse. (তর্ক করি, দিই না)",
          "ok": true
        },
        {
          "t": "I give my licence and car papers politely. (ভদ্রভাবে দিই)",
          "ok": false
        },
        {
          "t": "I ask: Which paper? (কোন কাগজ জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "শান্তভাবে কাগজ দেখানোই ভালো।"
    }
  ],
  "speak": [
    0,
    1,
    4
  ],
  "dialogue": [
    {
      "boss": "Good morning. Please show me your licence.",
      "bn": "সুপ্রভাত। আপনার লাইসেন্স দেখান।",
      "choices": [
        {
          "stars": 3,
          "en": "Good morning, officer. Here is my licence and the car papers.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ! ভদ্রভাবে সব এগিয়ে দিলেন।"
        },
        {
          "stars": 2,
          "en": "Here.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "\"Good morning, officer\" যোগ করুন।"
        },
        {
          "stars": 1,
          "en": "Why?",
          "reply": "I am asking you.",
          "replyBn": "আমি তোমাকে জিজ্ঞেস করছি।",
          "tip": "আগে ভদ্রভাবে দিন, প্রশ্ন পরে।"
        }
      ]
    },
    {
      "boss": "Where are you going?",
      "bn": "আপনি কোথায় যাচ্ছেন?",
      "choices": [
        {
          "stars": 3,
          "en": "I am going to the airport, officer. I am a company driver.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! পরিষ্কার উত্তর।"
        },
        {
          "stars": 2,
          "en": "Airport.",
          "reply": "Which company?",
          "replyBn": "কোন কোম্পানি?",
          "tip": "একটু বিস্তারিত বলুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "You don't know?",
          "replyBn": "জানো না?",
          "tip": "জেনে উত্তর দিন।"
        }
      ]
    },
    {
      "boss": "Do you understand?",
      "bn": "আপনি কি বুঝেছেন?",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, officer. I do not understand. Please speak slowly.",
          "reply": "Okay. Listen.",
          "replyBn": "ঠিক আছে। শোনো।",
          "tip": "দারুণ! সৎ উত্তর।"
        },
        {
          "stars": 2,
          "en": "Yes yes.",
          "reply": "Are you sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "না বুঝে \"yes\" বলবেন না।"
        },
        {
          "stars": 1,
          "en": "No English.",
          "reply": "Okay. Wait.",
          "replyBn": "ঠিক আছে। অপেক্ষা করো।",
          "tip": "\"No English\" নয়। \"Please speak slowly\" বলুন।"
        }
      ]
    },
    {
      "boss": "Sign here, please.",
      "bn": "এখানে সই করুন, প্লিজ।",
      "choices": [
        {
          "stars": 3,
          "en": "Officer, can you explain what this is, please?",
          "reply": "Yes. It is your report.",
          "replyBn": "হ্যাঁ। এটা আপনার রিপোর্ট।",
          "tip": "দারুণ! না বুঝে সই করবেন না।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Sign here.",
          "replyBn": "এখানে সই করো।",
          "tip": "না বুঝে সই করা ঝুঁকিপূর্ণ।"
        },
        {
          "stars": 1,
          "en": "I will not sign.",
          "reply": "Then wait here.",
          "replyBn": "তাহলে এখানে অপেক্ষা করো।",
          "tip": "না করে আগে বুঝে নিন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "পুলিশ থামাতে বললে শান্ত থেকে নিরাপদে থামা উচিত।",
      "a": true,
      "why": "নির্দেশ মানা ও ভদ্র থাকা সমস্যা কমায়।"
    },
    {
      "q": "না বুঝলেও \"yes\" বলে দেওয়াই ভালো।",
      "a": false,
      "why": "না বুঝলে বলুন: \"Please speak slowly.\""
    },
    {
      "q": "\"Pull over\" মানে রাস্তার পাশে থামা।",
      "a": true,
      "why": "pull over = পাশে থামা।"
    },
    {
      "q": "পুলিশকে ভদ্রভাবে \"Officer\" বলে ডাকা যায়।",
      "a": true,
      "why": "Good morning, officer."
    },
    {
      "q": "না বুঝে কাগজে সই করে দেওয়া নিরাপদ।",
      "a": false,
      "why": "সই করার আগে জিজ্ঞেস করুন এটা কী।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Good morning, officer. Here is my licence.",
        "bn": "সুপ্রভাত অফিসার। এই নিন আমার লাইসেন্স।"
      },
      {
        "en": "I do not understand. Please speak slowly.",
        "bn": "আমি বুঝতে পারছি না। ধীরে বলুন।"
      },
      {
        "en": "Can I call my company?",
        "bn": "কোম্পানিকে ফোন করতে পারি?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। নিয়ম দেশভেদে আলাদা ও বদলায়। আইনি পরামর্শ নয়।"
  },
  "next": {
    "title": "Accidents & Breakdowns",
    "id": "drv-accident"
  }
};
