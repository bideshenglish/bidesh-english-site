window.LESSON = {
  "id": "cg-emerg",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    2,
    3,
    4
  ],
  "ranks": [
    "নতুন কেয়ারগিভার",
    "দক্ষ কেয়ারগিভার",
    "ভরসার কেয়ারগিভার"
  ],
  "who": "কেয়ারগিভার (বয়স্ক ও শিশুর যত্ন)",
  "title": "Feeling Unwell, Accidents & Calling for Help",
  "titleBn": "অসুস্থতা, দুর্ঘটনা ও সাহায্য ডাকা",
  "scene": "O*NET: ৬০% কাজে ভুলের পরিণতি খুব গুরুতর। জরুরি অবস্থায় শান্ত থাকুন, সাহায্য ডাকুন, ঠিকানা বলুন, ব্যক্তির সাথে থাকুন। নম্বর সাইটের নির্দেশ বা পরিবারের কাছ থেকে জেনে রাখুন।",
  "hook": {
    "en": "Help! Please come quickly.",
    "bn": "সাহায্য! দয়া করে তাড়াতাড়ি আসুন।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Help! Please come quickly.",
      "bn": "সাহায্য! দয়া করে তাড়াতাড়ি আসুন।",
      "pr": "হেল্প! প্লিজ কাম কুইকলি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "She fell down.",
      "bn": "সে পড়ে গেছে।",
      "pr": "শি ফেল ডাউন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "He cannot breathe well.",
      "bn": "সে ভালো শ্বাস নিতে পারছে না।",
      "pr": "হি ক্যান্ট ব্রিদ ওয়েল।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "He does not answer me.",
      "bn": "সে আমার কথার জবাব দিচ্ছে না।",
      "pr": "হি ডাজ নট আন্সার মি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "This is the address.",
      "bn": "এই হলো ঠিকানা।",
      "pr": "দিস ইজ দ্য অ্যাড্রেস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please stay on the phone.",
      "bn": "দয়া করে ফোনে থাকুন।",
      "pr": "প্লিজ স্টে অন দ্য ফোন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Stay calm. Call for help.",
      "bn": "শান্ত থাকো। সাহায্য ডাকো।",
      "pr": "স্টে কাম। কল ফর হেল্প।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell them where you are.",
      "bn": "তাদের বলো তুমি কোথায়।",
      "pr": "টেল দেম হোয়ার ইউ আর।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Stay with the person.",
      "bn": "ব্যক্তির সাথে থাকো।",
      "pr": "স্টে উইথ দ্য পারসন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Call the family after you call for help.",
      "bn": "সাহায্য ডাকার পর পরিবারকে ডাকো।",
      "pr": "কল দ্য ফ্যামিলি আফটার ইউ কল ফর হেল্প।"
    }
  ],
  "traps": [
    {
      "title": "Help, Held, Hill",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Help",
          "note": "সাহায্য",
          "say": "Help"
        },
        {
          "en": "Held",
          "note": "ধরা হলো",
          "say": "Held"
        },
        {
          "en": "Hill",
          "note": "পাহাড়",
          "say": "Hill"
        }
      ],
      "tip": "\"help\" মানে সাহায্য।"
    },
    {
      "title": "Breathe, Bread, Brush",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Breathe",
          "note": "শ্বাস নেওয়া",
          "say": "Breathe"
        },
        {
          "en": "Bread",
          "note": "রুটি",
          "say": "Bread"
        },
        {
          "en": "Brush",
          "note": "ব্রাশ",
          "say": "Brush"
        }
      ],
      "tip": "\"to breathe\" মানে শ্বাস নেওয়া।"
    },
    {
      "title": "Address, Dress, Adjust",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Address",
          "note": "ঠিকানা",
          "say": "Address"
        },
        {
          "en": "Dress",
          "note": "পোশাক",
          "say": "Dress"
        },
        {
          "en": "Adjust",
          "note": "ঠিক করা",
          "say": "Adjust"
        }
      ],
      "tip": "\"an address\" মানে ঠিকানা।"
    }
  ],
  "listening": [
    {
      "say": "Stay calm. Call for help.",
      "options": [
        {
          "t": "শান্ত থাকো। সাহায্য ডাকো",
          "ok": true
        },
        {
          "t": "দৌড়ে পালাও",
          "ok": false
        },
        {
          "t": "চুপ থাকো",
          "ok": false
        }
      ],
      "why": "calm মানে শান্ত।"
    },
    {
      "say": "Tell them where you are.",
      "options": [
        {
          "t": "তাদের বলো তুমি কোথায়",
          "ok": true
        },
        {
          "t": "তাদের বলো তুমি কে",
          "ok": false
        },
        {
          "t": "তাদের কিছু বোলো না",
          "ok": false
        }
      ],
      "why": "where মানে কোথায়।"
    },
    {
      "say": "Stay with the person.",
      "options": [
        {
          "t": "ব্যক্তির সাথে থাকো",
          "ok": true
        },
        {
          "t": "ব্যক্তিকে ফেলে যাও",
          "ok": false
        },
        {
          "t": "দূরে যাও",
          "ok": false
        }
      ],
      "why": "stay মানে থাকা।"
    },
    {
      "say": "Call the family after you call for help.",
      "options": [
        {
          "t": "সাহায্য ডাকার পর পরিবারকে ডাকো",
          "ok": true
        },
        {
          "t": "পরিবারকে বোলো না",
          "ok": false
        },
        {
          "t": "পরিবারকে আগে ডাকো",
          "ok": false
        }
      ],
      "why": "after মানে পরে।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"সাহায্য\" (ইংরেজিতে লিখুন)",
      "answers": [
        "help"
      ],
      "show": "Help",
      "why": "Help = সাহায্য।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "She fell down.",
      "answers": [
        "she fell down"
      ],
      "show": "She fell down.",
      "why": "fell = পড়ে গেল।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "This is the ___.",
      "answers": [
        "address"
      ],
      "show": "address",
      "why": "address = ঠিকানা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "জরুরি অবস্থায় কোন ক্রমে?",
      "steps": [
        {
          "en": "Stay calm",
          "bn": "শান্ত থাকুন"
        },
        {
          "en": "Call for help",
          "bn": "সাহায্য ডাকুন"
        },
        {
          "en": "Say your address",
          "bn": "ঠিকানা বলুন"
        },
        {
          "en": "Stay with the person",
          "bn": "ব্যক্তির সাথে থাকুন"
        }
      ],
      "why": "আগে সাহায্য ডাকা।"
    },
    {
      "ask": "সাহায্যকারী ফোনে প্রশ্ন করছে। কী করবেন?",
      "steps": [
        {
          "en": "Listen carefully",
          "bn": "মন দিয়ে শুনুন"
        },
        {
          "en": "Answer slowly",
          "bn": "ধীরে উত্তর দিন"
        },
        {
          "en": "Say: I do not understand",
          "bn": "বলুন: আমি বুঝিনি"
        },
        {
          "en": "Repeat the address",
          "bn": "ঠিকানা আবার বলুন"
        }
      ],
      "why": "না বুঝলে বলুন।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "তিনি জবাব দিচ্ছেন না, আপনি ভয়ে চুপ।",
      "options": [
        {
          "t": "I wait. (অপেক্ষা করি)",
          "ok": true
        },
        {
          "t": "I call for help. (সাহায্য ডাকি)",
          "ok": false
        },
        {
          "t": "I stay with them. (সাথে থাকি)",
          "ok": false
        }
      ],
      "why": "দেরি করবেন না।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ঠিকানা ইংরেজিতে বলতে পারছেন না।",
      "options": [
        {
          "t": "I hang up. (কেটে দিই)",
          "ok": true
        },
        {
          "t": "I read it from a note. (নোট থেকে পড়ি)",
          "ok": false
        },
        {
          "t": "I ask someone. (কাউকে জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "ঠিকানা আগে লিখে রাখুন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "সাহায্যের আগে নিজে কিছু খাওয়াতে চান।",
      "options": [
        {
          "t": "I give food. (খাবার দিই)",
          "ok": true
        },
        {
          "t": "I wait for instructions. (নির্দেশের অপেক্ষা করি)",
          "ok": false
        },
        {
          "t": "I ask the helper. (সাহায্যকারীকে জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "নির্দেশ ছাড়া নিজে কিছু করবেন না।"
    }
  ],
  "speak": [
    0,
    1,
    4
  ],
  "dialogue": [
    {
      "boss": "What is the emergency?",
      "bn": "জরুরি অবস্থা কী?",
      "choices": [
        {
          "stars": 3,
          "en": "She fell down and cannot get up. Please come quickly.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Help.",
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
      "boss": "What is your address?",
      "bn": "আপনার ঠিকানা কী?",
      "choices": [
        {
          "stars": 3,
          "en": "It is on this paper. I will read it slowly.",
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
          "en": "I don't know.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Is he breathing?",
      "bn": "সে কি শ্বাস নিচ্ছে?",
      "choices": [
        {
          "stars": 3,
          "en": "I am checking. I will tell you now.",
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
          "en": "Yes.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Stay on the phone.",
      "bn": "ফোনে থাকুন।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, I am staying with him.",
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
    }
  ],
  "quiz": [
    {
      "q": "জরুরি অবস্থায় আগে চুপ করে অপেক্ষা করা ভালো।",
      "a": false,
      "why": "সাহায্য ডাকুন।"
    },
    {
      "q": "\"Address\" মানে ঠিকানা।",
      "a": true,
      "why": "address।"
    },
    {
      "q": "ঠিকানা আগে থেকে লিখে রাখা ভালো।",
      "a": true,
      "why": "তাড়াতে কাজে লাগে।"
    },
    {
      "q": "ব্যক্তির সাথে থাকা উচিত।",
      "a": true,
      "why": "একা ফেলবেন না।"
    },
    {
      "q": "নির্দেশ ছাড়া নিজে ওষুধ দেওয়া ভালো।",
      "a": false,
      "why": "নির্দেশ মানুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Help! Please come quickly.",
        "bn": "সাহায্য! দয়া করে তাড়াতাড়ি আসুন।"
      },
      {
        "en": "She fell down.",
        "bn": "সে পড়ে গেছে।"
      },
      {
        "en": "This is the address.",
        "bn": "এই হলো ঠিকানা।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Caregiver Hours, Family Rules & Pay",
    "id": "cg-team"
  }
};
