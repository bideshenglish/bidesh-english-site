window.LESSON = {
  "id": "hc-move",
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
    "নতুন সহায়ক",
    "দক্ষ সহায়ক",
    "ভরসার সহায়ক"
  ],
  "who": "হেলথকেয়ার সহায়ক",
  "title": "Turning, Lifting & Moving Patients",
  "titleBn": "রোগী ঘোরানো, তোলা ও সরানো",
  "scene": "CDC রিপোর্ট: নার্সিং সহায়কদের রোগী তোলায় আঘাত নার্সদের দ্বিগুণের বেশি। আঘাতের ৮২% ক্ষেত্রে লিফট যন্ত্র ব্যবহার হয়নি। যন্ত্র ও সহকর্মীর সাহায্য নিন, প্রশিক্ষণ মানুন।",
  "hook": {
    "en": "I need help to turn this patient.",
    "bn": "এই রোগীকে ঘোরাতে আমার সাহায্য দরকার।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "I need help to turn this patient.",
      "bn": "এই রোগীকে ঘোরাতে আমার সাহায্য দরকার।",
      "pr": "আই নিড হেল্প টু টার্ন দিস পেশেন্ট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can you help me lift him, please?",
      "bn": "দয়া করে তাকে তুলতে সাহায্য করবেন?",
      "pr": "ক্যান ইউ হেল্প মি লিফট হিম, প্লিজ?"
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
      "en": "Please tell me if it hurts.",
      "bn": "ব্যথা হলে আমাকে বলুন।",
      "pr": "প্লিজ টেল মি ইফ ইট হার্টস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Let us move on three.",
      "bn": "তিন বললে সরাব।",
      "pr": "লেট আস মুভ অন থ্রি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Turn the patient when the nurse says.",
      "bn": "নার্স বললে রোগীকে ঘোরান।",
      "pr": "টার্ন দ্য পেশেন্ট হোয়েন দ্য নার্স সেজ।"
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
      "bn": "বিছানার রেইল তুলে দিন।",
      "pr": "পুট দ্য বেড রেইল আপ।"
    }
  ],
  "traps": [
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
      "title": "Heavy, Hairy, Heaven",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Heavy",
          "note": "ভারী",
          "say": "Heavy"
        },
        {
          "en": "Hairy",
          "note": "লোমশ",
          "say": "Hairy"
        },
        {
          "en": "Heaven",
          "note": "স্বর্গ",
          "say": "Heaven"
        }
      ],
      "tip": "\"heavy\" মানে ভারী।"
    }
  ],
  "listening": [
    {
      "say": "Can you help me lift him, please?",
      "options": [
        {
          "t": "দয়া করে তাকে তুলতে সাহায্য করবেন",
          "ok": true
        },
        {
          "t": "দয়া করে চলে যাবেন",
          "ok": false
        },
        {
          "t": "দয়া করে বসবেন",
          "ok": false
        }
      ],
      "why": "lift মানে তোলা।"
    },
    {
      "say": "Do not lift a heavy patient alone.",
      "options": [
        {
          "t": "ভারী রোগীকে একা তুলবেন না",
          "ok": true
        },
        {
          "t": "একা তুলুন",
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
          "t": "যন্ত্র ভাঙুন",
          "ok": false
        },
        {
          "t": "যন্ত্র লুকান",
          "ok": false
        }
      ],
      "why": "use মানে ব্যবহার।"
    },
    {
      "say": "Put the bed rail up.",
      "options": [
        {
          "t": "বিছানার রেইল তুলে দিন",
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
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ভারী\" (ইংরেজিতে লিখুন)",
      "answers": [
        "heavy"
      ],
      "show": "Heavy",
      "why": "Heavy = ভারী।",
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
      "en": "Use the lifting ___.",
      "answers": [
        "machine"
      ],
      "show": "machine",
      "why": "machine = যন্ত্র।",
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
      "why": "CDC: যন্ত্র ও লিফটিং টিম ব্যবহার করুন।"
    },
    {
      "ask": "রোগী বিছানা থেকে পড়ে যাওয়ার ঝুঁকিতে। কী করবেন?",
      "steps": [
        {
          "en": "Put the rail up",
          "bn": "রেইল তুলুন"
        },
        {
          "en": "Keep the bell near",
          "bn": "বেল কাছে রাখুন"
        },
        {
          "en": "Tell them not to get up alone",
          "bn": "একা উঠতে মানা করুন"
        },
        {
          "en": "Tell the nurse",
          "bn": "নার্সকে জানান"
        }
      ],
      "why": "পড়া ঠেকান।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "ভারী রোগী, কেউ নেই, একা তুলছেন।",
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
      "why": "CDC: তোলায় আঘাত সবচেয়ে বেশি।"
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
      "why": "CDC: ৮২% আঘাতে যন্ত্র ব্যবহার হয়নি।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "বেড রেইল নামানো, রোগী ছটফট করছেন।",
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
          "t": "I tell the nurse. (নার্সকে বলি)",
          "ok": false
        }
      ],
      "why": "পড়ে যাওয়া ঠেকান।"
    }
  ],
  "speak": [
    0,
    1,
    2
  ],
  "dialogue": [
    {
      "boss": "Can you lift him alone?",
      "bn": "একা তুলতে পারবে?",
      "choices": [
        {
          "stars": 3,
          "en": "No. I need help. Please bring the machine or call a colleague.",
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
      "boss": "Please move me.",
      "bn": "আমাকে সরাও।",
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
      "boss": "It hurts when you turn me.",
      "bn": "ঘোরালে ব্যথা করে।",
      "choices": [
        {
          "stars": 3,
          "en": "I am sorry, madam. I will stop and tell the nurse.",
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
          "en": "Sorry.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Why do you use the machine?",
      "bn": "মেশিন ব্যবহার করছ কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "It is safer for you and for me, madam.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Rule.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Just.",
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
      "why": "সাহায্য বা যন্ত্র।"
    },
    {
      "q": "\"Heavy\" মানে ভারী।",
      "a": true,
      "why": "heavy।"
    },
    {
      "q": "CDC: ৮২% আঘাতে লিফট যন্ত্র ব্যবহার হয়নি।",
      "a": true,
      "why": "সূত্র: CDC।"
    },
    {
      "q": "ব্যথার কথা শুনলে থামুন।",
      "a": true,
      "why": "নার্সকে জানান।"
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
        "en": "I need help to turn this patient.",
        "bn": "এই রোগীকে ঘোরাতে আমার সাহায্য দরকার।"
      },
      {
        "en": "Where is the lifting machine?",
        "bn": "লিফট যন্ত্র কোথায়?"
      },
      {
        "en": "Please tell me if it hurts.",
        "bn": "ব্যথা হলে আমাকে বলুন।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার হাসপাতালের নিয়ম, প্রশিক্ষণ ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Wheelchairs, Stretchers & Transport",
    "id": "hc-trans"
  }
};
