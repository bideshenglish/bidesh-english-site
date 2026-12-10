window.LESSON = {
  "id": "nr-lift",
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
    "নতুন নার্স",
    "দক্ষ নার্স",
    "ভরসার নার্স"
  ],
  "who": "নার্স",
  "title": "Moving Patients, Beds & Preventing Falls",
  "titleBn": "রোগী সরানো, বিছানা ও পড়ে যাওয়া ঠেকানো",
  "scene": "CDC/NIOSH: রোগী তোলা ও সরানো স্বাস্থ্যকর্মীর পেশির আঘাতের সবচেয়ে বড় ঝুঁকি। একা ভারী রোগী তুলবেন না। লিফট যন্ত্র ও সহকর্মীর সাহায্য নিন, প্রশিক্ষণ মানুন।",
  "hook": {
    "en": "I need help to move this patient.",
    "bn": "এই রোগীকে সরাতে আমার সাহায্য দরকার।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "I need help to move this patient.",
      "bn": "এই রোগীকে সরাতে আমার সাহায্য দরকার।",
      "pr": "আই নিড হেল্প টু মুভ দিস পেশেন্ট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can you help me turn him, please?",
      "bn": "দয়া করে তাকে ঘোরাতে সাহায্য করবেন?",
      "pr": "ক্যান ইউ হেল্প মি টার্ন হিম, প্লিজ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the lifting machine?",
      "bn": "লিফট যন্ত্র কোথায়?",
      "pr": "হোয়ার ইজ দ্য লিফটিং মেশিন?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will tell you before we move.",
      "bn": "সরানোর আগে আমি বলব।",
      "pr": "আই উইল টেল ইউ বিফোর উই মুভ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please hold the rail.",
      "bn": "দয়া করে হাতল ধরুন।",
      "pr": "প্লিজ হোল্ড দ্য রেইল।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please do not get up alone.",
      "bn": "দয়া করে একা উঠবেন না।",
      "pr": "প্লিজ ডু নট গেট আপ অ্যালোন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not lift a heavy patient alone.",
      "bn": "ভারী রোগীকে একা তুলবেন না।",
      "pr": "ডু নট লিফট আ হেভি পেশেন্ট অ্যালোন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Use the lifting machine.",
      "bn": "লিফট যন্ত্র ব্যবহার করুন।",
      "pr": "ইউজ দ্য লিফটিং মেশিন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the bed rail up.",
      "bn": "বিছানার পাশের রেইল তুলে দিন।",
      "pr": "পুট দ্য বেড রেইল আপ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "This patient may fall.",
      "bn": "এই রোগী পড়ে যেতে পারেন।",
      "pr": "দিস পেশেন্ট মে ফল।"
    }
  ],
  "traps": [
    {
      "title": "Lift, Left, Lip",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Lift",
          "note": "তোলা",
          "say": "Lift"
        },
        {
          "en": "Left",
          "note": "বাঁ দিক",
          "say": "Left"
        },
        {
          "en": "Lip",
          "note": "ঠোঁট",
          "say": "Lip"
        }
      ],
      "tip": "\"lift\" মানে তোলা।"
    },
    {
      "title": "Turn, Torn, Tune",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Turn",
          "note": "ঘোরানো",
          "say": "Turn"
        },
        {
          "en": "Torn",
          "note": "ছেঁড়া",
          "say": "Torn"
        },
        {
          "en": "Tune",
          "note": "সুর",
          "say": "Tune"
        }
      ],
      "tip": "\"turn\" মানে ঘোরানো।"
    },
    {
      "title": "Rail, Real, Rain",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Rail",
          "note": "রেইল",
          "say": "Rail"
        },
        {
          "en": "Real",
          "note": "আসল",
          "say": "Real"
        },
        {
          "en": "Rain",
          "note": "বৃষ্টি",
          "say": "Rain"
        }
      ],
      "tip": "\"a rail\" মানে রেইল।"
    }
  ],
  "listening": [
    {
      "say": "Do not lift a heavy patient alone.",
      "options": [
        {
          "t": "ভারী রোগীকে একা তুলবেন না",
          "ok": true
        },
        {
          "t": "একাই তুলুন",
          "ok": false
        },
        {
          "t": "দৌড়ে তুলুন",
          "ok": false
        }
      ],
      "why": "alone মানে একা।"
    },
    {
      "say": "Use the lifting machine.",
      "options": [
        {
          "t": "লিফট যন্ত্র ব্যবহার করুন",
          "ok": true
        },
        {
          "t": "লিফট যন্ত্র ভাঙুন",
          "ok": false
        },
        {
          "t": "লিফট যন্ত্র লুকান",
          "ok": false
        }
      ],
      "why": "use মানে ব্যবহার।"
    },
    {
      "say": "Put the bed rail up.",
      "options": [
        {
          "t": "বিছানার পাশের রেইল তুলে দিন",
          "ok": true
        },
        {
          "t": "রেইল নামান",
          "ok": false
        },
        {
          "t": "রেইল ভাঙুন",
          "ok": false
        }
      ],
      "why": "up মানে ওপরে।"
    },
    {
      "say": "This patient may fall.",
      "options": [
        {
          "t": "এই রোগী পড়ে যেতে পারেন",
          "ok": true
        },
        {
          "t": "এই রোগী ঘুমাচ্ছেন",
          "ok": false
        },
        {
          "t": "এই রোগী ভালো",
          "ok": false
        }
      ],
      "why": "fall মানে পড়ে যাওয়া।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"তোলা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "lift"
      ],
      "show": "Lift",
      "why": "Lift = তোলা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Do not lift a heavy patient alone.",
      "answers": [
        "do not lift a heavy patient alone"
      ],
      "show": "Do not lift a heavy patient alone.",
      "why": "alone = একা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Put the bed ___ up.",
      "answers": [
        "rail"
      ],
      "show": "rail",
      "why": "rail = রেইল।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "রোগী সরানোর ধাপ কোন ক্রমে?",
      "steps": [
        {
          "en": "Ask for help",
          "bn": "সাহায্য ডাকুন"
        },
        {
          "en": "Get the lifting machine",
          "bn": "লিফট যন্ত্র আনুন"
        },
        {
          "en": "Tell the patient",
          "bn": "রোগীকে বলুন"
        },
        {
          "en": "Move together",
          "bn": "একসাথে সরান"
        }
      ],
      "why": "NIOSH: লিফট যন্ত্র ব্যবহার করুন।"
    },
    {
      "ask": "রোগী পড়ে যাওয়ার ঝুঁকিতে। কী করবেন?",
      "steps": [
        {
          "en": "Put the rail up",
          "bn": "রেইল তুলুন"
        },
        {
          "en": "Keep the call bell near",
          "bn": "ডাকার বেল কাছে রাখুন"
        },
        {
          "en": "Tell them not to get up alone",
          "bn": "একা উঠতে মানা করুন"
        },
        {
          "en": "Tell the team",
          "bn": "টিমকে জানান"
        }
      ],
      "why": "পড়ার ঝুঁকি আগে ঠেকান।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "ভারী রোগী, কাছে কেউ নেই, একা তুলছেন।",
      "options": [
        {
          "t": "I lift alone. (একা তুলি)",
          "ok": true
        },
        {
          "t": "I call for help. (সাহায্য ডাকি)",
          "ok": false
        },
        {
          "t": "I get the machine. (যন্ত্র আনি)",
          "ok": false
        }
      ],
      "why": "NIOSH: পেশির আঘাতের বড় কারণ।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "লিফট যন্ত্র আছে কিন্তু সময় বাঁচাতে ব্যবহার করছেন না।",
      "options": [
        {
          "t": "I skip it. (বাদ দিই)",
          "ok": true
        },
        {
          "t": "I use it. (ব্যবহার করি)",
          "ok": false
        },
        {
          "t": "I ask for training. (প্রশিক্ষণ চাই)",
          "ok": false
        }
      ],
      "why": "NIOSH: যন্ত্র ব্যবহার করুন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "পড়ে যাওয়ার ঝুঁকির রোগী, বেড রেইল নামানো।",
      "options": [
        {
          "t": "I leave it. (রেখে দিই)",
          "ok": true
        },
        {
          "t": "I put it up. (তুলে দিই)",
          "ok": false
        },
        {
          "t": "I tell the team. (টিমকে জানাই)",
          "ok": false
        }
      ],
      "why": "পড়ে যাওয়া ঠেকান।"
    }
  ],
  "speak": [
    0,
    1,
    5
  ],
  "dialogue": [
    {
      "boss": "Can you lift her?",
      "bn": "তুমি কি তাকে তুলতে পারবে?",
      "choices": [
        {
          "stars": 3,
          "en": "No, I cannot lift her alone. Please help me or bring the machine.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Maybe.",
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
      "boss": "Please get me up.",
      "bn": "আমাকে তোলো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will get help first so it is safe.",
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
      "boss": "I am afraid of falling.",
      "bn": "আমি পড়ে যাওয়ার ভয় পাচ্ছি।",
      "choices": [
        {
          "stars": 3,
          "en": "I understand, madam. I will stay with you and hold you.",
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
      "boss": "Use the machine, nurse.",
      "bn": "মেশিন ব্যবহার করুন, নার্স।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, doctor. I will get it now.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "No.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Later.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "ভারী রোগীকে একা তোলা ঠিক।",
      "a": false,
      "why": "সাহায্য বা যন্ত্র ব্যবহার করুন।"
    },
    {
      "q": "\"Lift\" মানে তোলা।",
      "a": true,
      "why": "lift।"
    },
    {
      "q": "NIOSH: রোগী তোলা পেশির আঘাতের সবচেয়ে বড় ঝুঁকি।",
      "a": true,
      "why": "সূত্র: CDC/NIOSH।"
    },
    {
      "q": "পড়ার ঝুঁকিতে রেইল তুলে দিন।",
      "a": true,
      "why": "নিরাপত্তা।"
    },
    {
      "q": "প্রশিক্ষণ ছাড়া যন্ত্র চালানো ঠিক।",
      "a": false,
      "why": "প্রশিক্ষণ নিন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "I need help to move this patient.",
        "bn": "এই রোগীকে সরাতে আমার সাহায্য দরকার।"
      },
      {
        "en": "Where is the lifting machine?",
        "bn": "লিফট যন্ত্র কোথায়?"
      },
      {
        "en": "Please do not get up alone.",
        "bn": "দয়া করে একা উঠবেন না।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার হাসপাতালের নিয়ম, প্রশিক্ষণ ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Talking with Patients & Families",
    "id": "nr-talk"
  }
};
