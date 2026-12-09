window.LESSON = {
  "id": "cg-body",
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
  "title": "Bathing, Dressing, Toilet & Dignity",
  "titleBn": "স্নান, পোশাক, টয়লেট ও মর্যাদা",
  "scene": "O*NET: বিছানায় বা ব্যক্তিগত যত্ন, স্বাস্থ্যবিধিতে সাহায্য। এই কাজে খুব কাছে থাকতে হয়, তাই অনুমতি চেয়ে ও গোপনীয়তা রেখে করুন।",
  "hook": {
    "en": "May I help you? I will close the door.",
    "bn": "আমি কি সাহায্য করতে পারি? আমি দরজা বন্ধ করছি।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "May I help you?",
      "bn": "আমি কি আপনাকে সাহায্য করতে পারি?",
      "pr": "মে আই হেল্প ইউ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will close the door.",
      "bn": "আমি দরজা বন্ধ করছি।",
      "pr": "আই উইল ক্লোজ দ্য ডোর।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is the water too hot?",
      "bn": "পানি কি খুব গরম?",
      "pr": "ইজ দ্য ওয়াটার টু হট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please tell me if it hurts.",
      "bn": "ব্যথা হলে আমাকে বলুন।",
      "pr": "প্লিজ টেল মি ইফ ইট হার্টস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Do you want to use the toilet?",
      "bn": "আপনি কি টয়লেটে যাবেন?",
      "pr": "ডু ইউ ওয়ান্ট টু ইউজ দ্য টয়লেট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Which clothes do you want?",
      "bn": "আপনি কোন কাপড় পরবেন?",
      "pr": "হুইচ ক্লোদস ডু ইউ ওয়ান্ট?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Test the water with your hand first.",
      "bn": "আগে হাতে পানি পরীক্ষা করো।",
      "pr": "টেস্ট দ্য ওয়াটার উইথ ইওর হ্যান্ড ফার্স্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Let her do what she can herself.",
      "bn": "সে যা নিজে পারে তাকে করতে দাও।",
      "pr": "লেট হার ডু হোয়াট শি ক্যান হারসেলফ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Dry him well and put on clean clothes.",
      "bn": "তাকে ভালো করে মুছে পরিষ্কার কাপড় পরাও।",
      "pr": "ড্রাই হিম ওয়েল অ্যান্ড পুট অন ক্লিন ক্লোদস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Always knock and ask first.",
      "bn": "সবসময় আগে নক করে জিজ্ঞেস করো।",
      "pr": "অলওয়েজ নক অ্যান্ড আস্ক ফার্স্ট।"
    }
  ],
  "traps": [
    {
      "title": "Bath, Bat, Both",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Bath",
          "note": "স্নান",
          "say": "Bath"
        },
        {
          "en": "Bat",
          "note": "ব্যাট",
          "say": "Bat"
        },
        {
          "en": "Both",
          "note": "দুটোই",
          "say": "Both"
        }
      ],
      "tip": "\"a bath\" মানে স্নান।"
    },
    {
      "title": "Towel, Tower, Tell",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Towel",
          "note": "তোয়ালে",
          "say": "Towel"
        },
        {
          "en": "Tower",
          "note": "মিনার",
          "say": "Tower"
        },
        {
          "en": "Tail",
          "note": "লেজ",
          "say": "Tail"
        }
      ],
      "tip": "\"a towel\" মানে তোয়ালে।"
    },
    {
      "title": "Dignity, Digging, Design",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Dignity",
          "note": "মর্যাদা",
          "say": "Dignity"
        },
        {
          "en": "Digging",
          "note": "খোঁড়া",
          "say": "Digging"
        },
        {
          "en": "Design",
          "note": "নকশা",
          "say": "Design"
        }
      ],
      "tip": "\"dignity\" মানে মর্যাদা।"
    }
  ],
  "listening": [
    {
      "say": "Test the water with your hand first.",
      "options": [
        {
          "t": "আগে হাতে পানি পরীক্ষা করো",
          "ok": true
        },
        {
          "t": "আগে পানি ঢালো",
          "ok": false
        },
        {
          "t": "পানি ফেলে দাও",
          "ok": false
        }
      ],
      "why": "test মানে পরীক্ষা।"
    },
    {
      "say": "Let her do what she can herself.",
      "options": [
        {
          "t": "সে যা নিজে পারে তাকে করতে দাও",
          "ok": true
        },
        {
          "t": "সব নিজে করে দাও",
          "ok": false
        },
        {
          "t": "তাকে কিছু করতে দিও না",
          "ok": false
        }
      ],
      "why": "herself মানে নিজে।"
    },
    {
      "say": "Dry him well and put on clean clothes.",
      "options": [
        {
          "t": "তাকে ভালো করে মুছে পরিষ্কার কাপড় পরাও",
          "ok": true
        },
        {
          "t": "ভেজা রাখো",
          "ok": false
        },
        {
          "t": "পুরনো কাপড় পরাও",
          "ok": false
        }
      ],
      "why": "clean মানে পরিষ্কার।"
    },
    {
      "say": "Always knock and ask first.",
      "options": [
        {
          "t": "সবসময় আগে নক করে জিজ্ঞেস করো",
          "ok": true
        },
        {
          "t": "না বলে ঢুকে পড়ো",
          "ok": false
        },
        {
          "t": "দরজা ভাঙো",
          "ok": false
        }
      ],
      "why": "knock মানে নক করা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"স্নান\" (ইংরেজিতে লিখুন)",
      "answers": [
        "bath"
      ],
      "show": "Bath",
      "why": "Bath = স্নান।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Is the water too hot?",
      "answers": [
        "is the water too hot"
      ],
      "show": "Is the water too hot?",
      "why": "hot = গরম।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Always ___ and ask first.",
      "answers": [
        "knock"
      ],
      "show": "knock",
      "why": "knock = নক করা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "স্নানে সাহায্যের ধাপ কোন ক্রমে?",
      "steps": [
        {
          "en": "Ask permission",
          "bn": "অনুমতি চান"
        },
        {
          "en": "Close the door",
          "bn": "দরজা বন্ধ করুন"
        },
        {
          "en": "Test the water",
          "bn": "পানি পরীক্ষা করুন"
        },
        {
          "en": "Help gently",
          "bn": "আলতো সাহায্য করুন"
        }
      ],
      "why": "মর্যাদা ও গোপনীয়তা আগে।"
    },
    {
      "ask": "তিনি লজ্জা পাচ্ছেন। কী করবেন?",
      "steps": [
        {
          "en": "Stay calm and kind",
          "bn": "শান্ত ও কোমল থাকুন"
        },
        {
          "en": "Cover them with a towel",
          "bn": "তোয়ালে দিয়ে ঢাকুন"
        },
        {
          "en": "Explain each step",
          "bn": "প্রতিটা ধাপ বলুন"
        },
        {
          "en": "Respect their wish",
          "bn": "তাঁর ইচ্ছা মানুন"
        }
      ],
      "why": "ভদ্রতা।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "অনুমতি না নিয়ে ঘরে ঢুকলেন।",
      "options": [
        {
          "t": "I go in. (ঢুকি)",
          "ok": true
        },
        {
          "t": "I knock and ask. (নক করে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I wait. (অপেক্ষা করি)",
          "ok": false
        }
      ],
      "why": "গোপনীয়তা সম্মান করুন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "পানি কতটা গরম না দেখেই ঢালছেন।",
      "options": [
        {
          "t": "I pour. (ঢালি)",
          "ok": true
        },
        {
          "t": "I test with my hand. (হাতে পরীক্ষা করি)",
          "ok": false
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "গরম পানিতে পুড়তে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "তিনি নিজে জামা পরতে পারেন, আপনি সব করে দিচ্ছেন।",
      "options": [
        {
          "t": "I do all. (সব করি)",
          "ok": true
        },
        {
          "t": "I let them try. (চেষ্টা করতে দিই)",
          "ok": false
        },
        {
          "t": "I help only if needed. (দরকারে সাহায্য করি)",
          "ok": false
        }
      ],
      "why": "নিজে করা মর্যাদা বাড়ায়।"
    }
  ],
  "speak": [
    0,
    1,
    3
  ],
  "dialogue": [
    {
      "boss": "I need to use the toilet.",
      "bn": "আমি টয়লেটে যাব।",
      "choices": [
        {
          "stars": 3,
          "en": "Of course, madam. I will help you. Take your time.",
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
          "en": "Later.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "The water is too hot!",
      "bn": "পানি খুব গরম!",
      "choices": [
        {
          "stars": 3,
          "en": "I am sorry, sir. I will make it cooler now.",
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
          "en": "It is fine.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "I can do it myself.",
      "bn": "আমি নিজে করতে পারি।",
      "choices": [
        {
          "stars": 3,
          "en": "Okay, sir. I am here if you need me.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Fine.",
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
    },
    {
      "boss": "Please close the door.",
      "bn": "দরজা বন্ধ করো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, madam. I will close it now.",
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
      "q": "অনুমতি না নিয়ে ঘরে ঢোকা ঠিক।",
      "a": false,
      "why": "নক করুন।"
    },
    {
      "q": "\"Bath\" মানে স্নান।",
      "a": true,
      "why": "bath।"
    },
    {
      "q": "O*NET: ব্যক্তিগত যত্ন যত্নকর্মীর কাজ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "পানি হাতে পরীক্ষা করে নেওয়া ভালো।",
      "a": true,
      "why": "পুড়ে যাওয়া ঠেকায়।"
    },
    {
      "q": "যা নিজে পারেন তা করতে দেওয়া ভালো।",
      "a": true,
      "why": "মর্যাদা বজায় থাকে।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "May I help you?",
        "bn": "আমি কি আপনাকে সাহায্য করতে পারি?"
      },
      {
        "en": "I will close the door.",
        "bn": "আমি দরজা বন্ধ করছি।"
      },
      {
        "en": "Is the water too hot?",
        "bn": "পানি কি খুব গরম?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Walking, Getting Up & Preventing Falls",
    "id": "cg-move"
  }
};
