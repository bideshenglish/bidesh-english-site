window.LESSON = {
  "id": "tl-cut",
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
    "নতুন টাইলস ফিটার",
    "দক্ষ টাইলস ফিটার",
    "ভরসার টাইলস ফিটার"
  ],
  "who": "টাইলস ফিটার",
  "title": "Cutting Tiles & Dust",
  "titleBn": "টাইল কাটা ও ধুলো",
  "scene": "NJ Health ও eLCOSH: শুকনো কাটলে সিলিকা ধুলো ওঠে, যা ফুসফুসের অপূরণীয় রোগ ঘটাতে পারে। পানি দিয়ে কাটুন, শুকনো ঝাড়ু বা কম্প্রেসড এয়ার নয়।",
  "hook": {
    "en": "Cut it wet. Do not make dust.",
    "bn": "ভিজিয়ে কাটো। ধুলো ওড়াবে না।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Is there water for the saw?",
      "bn": "করাতের জন্য পানি আছে?",
      "pr": "ইজ দেয়ার ওয়াটার ফর দ্য সো?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "There is too much dust.",
      "bn": "অনেক ধুলো।",
      "pr": "দেয়ার ইজ টু মাচ ডাস্ট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need a mask and glasses.",
      "bn": "আমার মাস্ক ও চশমা লাগবে।",
      "pr": "আই নিড আ মাস্ক অ্যান্ড গ্লাসেস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "This blade is not for wet cutting.",
      "bn": "এই ব্লেড ভেজা কাটার জন্য নয়।",
      "pr": "দিস ব্লেড ইজ নট ফর ওয়েট কাটিং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The dust collector is not working.",
      "bn": "ডাস্ট কালেক্টর কাজ করছে না।",
      "pr": "দ্য ডাস্ট কালেক্টর ইজ নট ওয়ার্কিং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need to cut a corner.",
      "bn": "আমাকে একটা কোণ কাটতে হবে।",
      "pr": "আই নিড টু কাট আ কর্নার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Cut the tile wet.",
      "bn": "টাইল ভিজিয়ে কাটো।",
      "pr": "কাট দ্য টাইল ওয়েট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not cut it dry.",
      "bn": "শুকনো কেটো না।",
      "pr": "ডু নট কাট ইট ড্রাই।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not sweep the dust dry.",
      "bn": "ধুলো শুকনো ঝাড়ু দিও না।",
      "pr": "ডু নট সুইপ দ্য ডাস্ট ড্রাই।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wipe it wet. Wash before you leave.",
      "bn": "ভেজা কাপড়ে মোছো। যাওয়ার আগে ধোও।",
      "pr": "ওয়াইপ ইট ওয়েট। ওয়াশ বিফোর ইউ লিভ।"
    }
  ],
  "traps": [
    {
      "title": "Blade, Blame, Blend",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Blade",
          "note": "ধারালো পাত",
          "say": "Blade"
        },
        {
          "en": "Blame",
          "note": "দোষ দেওয়া",
          "say": "Blame"
        },
        {
          "en": "Blend",
          "note": "মেশানো",
          "say": "Blend"
        }
      ],
      "tip": "\"a blade\" মানে করাতের পাত।"
    },
    {
      "title": "Dust, Dusk, Duck",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Dust",
          "note": "ধুলো",
          "say": "Dust"
        },
        {
          "en": "Dusk",
          "note": "গোধূলি",
          "say": "Dusk"
        },
        {
          "en": "Duck",
          "note": "হাঁস",
          "say": "Duck"
        }
      ],
      "tip": "\"dust\" মানে ধুলো।"
    },
    {
      "title": "Wet, Wait, What",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Wet",
          "note": "ভেজা",
          "say": "Wet"
        },
        {
          "en": "Wait",
          "note": "অপেক্ষা",
          "say": "Wait"
        },
        {
          "en": "What",
          "note": "কী",
          "say": "What"
        }
      ],
      "tip": "\"wet\" মানে ভেজা।"
    }
  ],
  "listening": [
    {
      "say": "Cut the tile wet.",
      "options": [
        {
          "t": "টাইল ভিজিয়ে কাটো",
          "ok": true
        },
        {
          "t": "শুকনো কাটো",
          "ok": false
        },
        {
          "t": "টাইল ফেলে দাও",
          "ok": false
        }
      ],
      "why": "wet মানে ভেজা।"
    },
    {
      "say": "Do not cut it dry.",
      "options": [
        {
          "t": "শুকনো কেটো না",
          "ok": true
        },
        {
          "t": "শুকনো কাটো",
          "ok": false
        },
        {
          "t": "পানি বন্ধ করো",
          "ok": false
        }
      ],
      "why": "dry মানে শুকনো।"
    },
    {
      "say": "Do not sweep the dust dry.",
      "options": [
        {
          "t": "ধুলো শুকনো ঝাড়ু দিও না",
          "ok": true
        },
        {
          "t": "ধুলো ঝাড়ু দাও",
          "ok": false
        },
        {
          "t": "ধুলো ফুঁ দাও",
          "ok": false
        }
      ],
      "why": "sweep মানে ঝাড়ু।"
    },
    {
      "say": "Wipe it wet. Wash before you leave.",
      "options": [
        {
          "t": "ভেজা কাপড়ে মোছো। যাওয়ার আগে ধোও",
          "ok": true
        },
        {
          "t": "শুকনো ঝাড়ো",
          "ok": false
        },
        {
          "t": "ধুলো রেখে যাও",
          "ok": false
        }
      ],
      "why": "wash মানে ধোওয়া।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ধুলো\" (ইংরেজিতে লিখুন)",
      "answers": [
        "dust"
      ],
      "show": "Dust",
      "why": "Dust = ধুলো।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "There is too much dust.",
      "answers": [
        "there is too much dust"
      ],
      "show": "There is too much dust.",
      "why": "too much = অনেক বেশি।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Do not cut it ___.",
      "answers": [
        "dry"
      ],
      "show": "dry",
      "why": "dry = শুকনো।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "টাইল কাটার আগে কোন ক্রমে?",
      "steps": [
        {
          "en": "Check the blade is for wet use",
          "bn": "ব্লেড ভেজা কাটার কি না দেখুন"
        },
        {
          "en": "Check the water works",
          "bn": "পানি আসছে কি না দেখুন"
        },
        {
          "en": "Put on mask and glasses",
          "bn": "মাস্ক ও চশমা পরুন"
        },
        {
          "en": "Cut the tile wet",
          "bn": "ভিজিয়ে কাটুন"
        }
      ],
      "why": "eLCOSH: শুধু ভেজা কাটার ব্লেড ব্যবহার করুন।"
    },
    {
      "ask": "কাটার পর ধুলো কীভাবে পরিষ্কার করবেন?",
      "steps": [
        {
          "en": "Do not sweep dry",
          "bn": "শুকনো ঝাড়ু দেবেন না"
        },
        {
          "en": "Do not blow with air",
          "bn": "বাতাসে ফুঁ দেবেন না"
        },
        {
          "en": "Wipe wet or use a proper vacuum",
          "bn": "ভেজা মুছুন বা সঠিক ভ্যাকুয়াম ব্যবহার করুন"
        },
        {
          "en": "Wash and change before you leave",
          "bn": "ধুয়ে কাপড় বদলে যান"
        }
      ],
      "why": "NJ Health: শুকনো ঝাড়ু বা কম্প্রেসড এয়ার নয়।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "পানি শেষ, কয়েকটা টাইল বাকি, শুকনো কাটতে চান।",
      "options": [
        {
          "t": "I cut dry. (শুকনো কাটি)",
          "ok": true
        },
        {
          "t": "I get water first. (আগে পানি আনি)",
          "ok": false
        },
        {
          "t": "I tell the foreman. (জানাই)",
          "ok": false
        }
      ],
      "why": "শুকনো কাটলে সিলিকা ধুলো ওড়ে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ধুলো জমেছে, ফুঁ দিয়ে সরাতে চান।",
      "options": [
        {
          "t": "I blow it. (ফুঁ দিই)",
          "ok": true
        },
        {
          "t": "I wipe it wet. (ভেজা মুছি)",
          "ok": false
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "ধুলো শ্বাসে যায়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ডাস্ট কালেক্টর বন্ধ, তবু মেশিন চালাতে বলা হলো।",
      "options": [
        {
          "t": "I run it. (চালাই)",
          "ok": true
        },
        {
          "t": "I tell the foreman. (জানাই)",
          "ok": false
        },
        {
          "t": "I stop. (থামি)",
          "ok": false
        }
      ],
      "why": "NJ Health: ধুলো নিয়ন্ত্রণ না থাকলে চালাবেন না।"
    }
  ],
  "speak": [
    0,
    1,
    3
  ],
  "dialogue": [
    {
      "boss": "Cut these tiles fast.",
      "bn": "এই টাইলগুলো তাড়াতাড়ি কাটো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will cut them wet to stay safe.",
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
          "en": "Dry is faster.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Why do you wear a mask?",
      "bn": "মাস্ক পরেছ কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "The dust is bad for the lungs, sir.",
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
          "en": "Just because.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "There is dust on the floor.",
      "bn": "মেঝেতে ধুলো।",
      "choices": [
        {
          "stars": 3,
          "en": "I will wipe it wet, sir. I will not sweep dry.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I will sweep.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "I will blow it.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "The water is finished.",
      "bn": "পানি শেষ।",
      "choices": [
        {
          "stars": 3,
          "en": "I will stop until we get water, sir.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I will cut dry.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Who cares.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "শুকনো টাইল কাটা নিরাপদ।",
      "a": false,
      "why": "পানি দিয়ে কাটুন।"
    },
    {
      "q": "\"Dust\" মানে ধুলো।",
      "a": true,
      "why": "dust।"
    },
    {
      "q": "NJ Health: কাটার ধুলোয় সিলিকা থাকে।",
      "a": true,
      "why": "সূত্র: NJ Health।"
    },
    {
      "q": "কম্প্রেসড এয়ার দিয়ে ধুলো ওড়ানো উচিত নয়।",
      "a": true,
      "why": "সূত্র: eLCOSH।"
    },
    {
      "q": "মাস্কই একমাত্র সুরক্ষা।",
      "a": false,
      "why": "পানি ও ধুলো নিয়ন্ত্রণ আগে।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Is there water for the saw?",
        "bn": "করাতের জন্য পানি আছে?"
      },
      {
        "en": "There is too much dust.",
        "bn": "অনেক ধুলো।"
      },
      {
        "en": "I need a mask and glasses.",
        "bn": "আমার মাস্ক ও চশমা লাগবে।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Grout, Joints, Sealing & Cleaning",
    "id": "tl-grout"
  }
};
