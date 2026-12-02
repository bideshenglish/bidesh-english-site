window.LESSON = {
  "id": "pl-hot",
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
    "নতুন প্লাম্বার",
    "দক্ষ প্লাম্বার",
    "ভরসার প্লাম্বার"
  ],
  "who": "প্লাম্বার",
  "title": "Hot Water, Steam & Burns",
  "titleBn": "গরম পানি, বাষ্প ও পোড়া",
  "scene": "গরম পাইপ ও বাষ্পে পোড়ার ঝুঁকি। খোলার আগে পানি নিষ্কাশন, গ্লাভস, আর সাবধানবাণী শেখা।",
  "hook": {
    "en": "Careful! The pipe is hot. Drain it first.",
    "bn": "সাবধান! পাইপ গরম। আগে পানি বের করো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Careful! The pipe is hot.",
      "bn": "সাবধান! পাইপ গরম।",
      "pr": "কেয়ারফুল! দ্য পাইপ ইজ হট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Do not touch it. It is very hot.",
      "bn": "ছুঁয়ো না। খুব গরম।",
      "pr": "ডু নট টাচ ইট। ইট ইজ ভেরি হট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will drain the hot water first.",
      "bn": "আমি আগে গরম পানি বের করব।",
      "pr": "আই উইল ড্রেন দ্য হট ওয়াটার ফার্স্ট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need heat-proof gloves.",
      "bn": "আমার তাপরোধী গ্লাভস দরকার।",
      "pr": "আই নিড হিট-প্রুফ গ্লাভস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I got a burn. I need help.",
      "bn": "আমি পুড়ে গেছি। সাহায্য দরকার।",
      "pr": "আই গট আ বার্ন। আই নিড হেল্প।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Let the pipe cool down first.",
      "bn": "আগে পাইপ ঠান্ডা হতে দিন।",
      "pr": "লেট দ্য পাইপ কুল ডাউন ফার্স্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wait. The water is still hot.",
      "bn": "অপেক্ষা করো। পানি এখনো গরম।",
      "pr": "ওয়েট। দ্য ওয়াটার ইজ স্টিল হট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Turn off the heater first.",
      "bn": "আগে হিটার বন্ধ করো।",
      "pr": "টার্ন অফ দ্য হিটার ফার্স্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Open the valve slowly. Steam may come out.",
      "bn": "ভাল্ভ ধীরে খোলো। বাষ্প বের হতে পারে।",
      "pr": "ওপেন দ্য ভাল্ভ স্লোলি। স্টিম মে কাম আউট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wear gloves and eye protection.",
      "bn": "গ্লাভস ও চোখের সুরক্ষা পরো।",
      "pr": "ওয়্যার গ্লাভস অ্যান্ড আই প্রটেকশন।"
    }
  ],
  "traps": [
    {
      "title": "Hot, Hurt, Hat",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Hot",
          "note": "গরম",
          "say": "Hot"
        },
        {
          "en": "Hurt",
          "note": "আহত",
          "say": "Hurt"
        },
        {
          "en": "Hat",
          "note": "টুপি",
          "say": "Hat"
        }
      ],
      "tip": "\"hot\" মানে গরম।"
    },
    {
      "title": "Steam, Stream, Stem",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Steam",
          "note": "বাষ্প",
          "say": "Steam"
        },
        {
          "en": "Stream",
          "note": "স্রোত",
          "say": "Stream"
        },
        {
          "en": "Stem",
          "note": "কাণ্ড",
          "say": "Stem"
        }
      ],
      "tip": "\"steam\" মানে বাষ্প।"
    },
    {
      "title": "Burn, Born, Barn",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Burn",
          "note": "পোড়া",
          "say": "Burn"
        },
        {
          "en": "Born",
          "note": "জন্ম",
          "say": "Born"
        },
        {
          "en": "Barn",
          "note": "গোলাঘর",
          "say": "Barn"
        }
      ],
      "tip": "\"a burn\" মানে পোড়া ক্ষত।"
    }
  ],
  "listening": [
    {
      "say": "Wait. The water is still hot.",
      "options": [
        {
          "t": "অপেক্ষা করো। পানি এখনো গরম",
          "ok": true
        },
        {
          "t": "পানি ঠান্ডা",
          "ok": false
        },
        {
          "t": "পানি নেই",
          "ok": false
        }
      ],
      "why": "still মানে এখনো।"
    },
    {
      "say": "Turn off the heater first.",
      "options": [
        {
          "t": "আগে হিটার বন্ধ করো",
          "ok": true
        },
        {
          "t": "হিটার চালু করো",
          "ok": false
        },
        {
          "t": "হিটার ভাঙো",
          "ok": false
        }
      ],
      "why": "turn off মানে বন্ধ।"
    },
    {
      "say": "Open the valve slowly. Steam may come out.",
      "options": [
        {
          "t": "ভাল্ভ ধীরে খোলো। বাষ্প বের হতে পারে",
          "ok": true
        },
        {
          "t": "ভাল্ভ জোরে খোলো",
          "ok": false
        },
        {
          "t": "ভাল্ভ বন্ধ করো",
          "ok": false
        }
      ],
      "why": "slowly মানে ধীরে।"
    },
    {
      "say": "Wear gloves and eye protection.",
      "options": [
        {
          "t": "গ্লাভস ও চোখের সুরক্ষা পরো",
          "ok": true
        },
        {
          "t": "গ্লাভস খুলে ফেলো",
          "ok": false
        },
        {
          "t": "চোখ বন্ধ করো",
          "ok": false
        }
      ],
      "why": "wear মানে পরা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"গরম\" (ইংরেজিতে লিখুন)",
      "answers": [
        "hot"
      ],
      "show": "Hot",
      "why": "Hot = গরম।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Careful! The pipe is hot.",
      "answers": [
        "careful the pipe is hot"
      ],
      "show": "Careful! The pipe is hot.",
      "why": "careful = সাবধান।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Let the pipe ___ down.",
      "answers": [
        "cool"
      ],
      "show": "cool",
      "why": "cool = ঠান্ডা হওয়া।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "গরম পানির পাইপ খুলতে হবে। কোন ক্রমে?",
      "steps": [
        {
          "en": "Turn off the heater",
          "bn": "হিটার বন্ধ করুন"
        },
        {
          "en": "Let the pipe cool",
          "bn": "পাইপ ঠান্ডা হতে দিন"
        },
        {
          "en": "Drain the hot water",
          "bn": "গরম পানি বের করুন"
        },
        {
          "en": "Open slowly with gloves",
          "bn": "গ্লাভস পরে ধীরে খুলুন"
        }
      ],
      "why": "Safe at Work: খোলার আগে গরম পানি ও বাষ্প নিষ্কাশন করুন।"
    },
    {
      "ask": "হাতে গরম পানি পড়ে পুড়ে গেল। কী করবেন?",
      "steps": [
        {
          "en": "Move away from the hot source",
          "bn": "গরম উৎস থেকে সরে যান"
        },
        {
          "en": "Tell your supervisor",
          "bn": "সুপারভাইজারকে জানান"
        },
        {
          "en": "Ask for first aid or call for help",
          "bn": "ফার্স্ট এইড চান বা সাহায্য ডাকুন"
        },
        {
          "en": "Go to a doctor if it is serious",
          "bn": "গুরুতর হলে ডাক্তারের কাছে যান"
        }
      ],
      "why": "নিজে ওষুধ ব্যবহার না করে সাহায্য চান।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "পাইপ গরম, কিন্তু তাড়া আছে।",
      "options": [
        {
          "t": "I open it now. (এখনই খুলি)",
          "ok": true
        },
        {
          "t": "I wait and drain first. (অপেক্ষা করে আগে নিষ্কাশন করি)",
          "ok": false
        },
        {
          "t": "I wear gloves. (গ্লাভস পরি)",
          "ok": false
        }
      ],
      "why": "Safe at Work: গরম পানি আগে বের করুন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "বাষ্প বের হচ্ছে।",
      "options": [
        {
          "t": "I look closely. (কাছে গিয়ে দেখি)",
          "ok": true
        },
        {
          "t": "I step back. (পিছনে সরি)",
          "ok": false
        },
        {
          "t": "I tell others. (অন্যদের বলি)",
          "ok": false
        }
      ],
      "why": "বাষ্পে পুড়তে পারেন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "গ্লাভস নেই, খালি হাতে ধরতে চান।",
      "options": [
        {
          "t": "I use my bare hand. (খালি হাতে ধরি)",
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
      "why": "তাপরোধী গ্লাভস দরকার।"
    }
  ],
  "speak": [
    0,
    2,
    4
  ],
  "dialogue": [
    {
      "boss": "Is the pipe hot?",
      "bn": "পাইপ কি গরম?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. It is hot. I will drain it first.",
          "reply": "Good. Wear gloves.",
          "replyBn": "ভালো। গ্লাভস পরো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Maybe.",
          "reply": "Careful.",
          "replyBn": "সাবধান।",
          "tip": "আন্দাজ নয়।"
        },
        {
          "stars": 1,
          "en": "I will touch it.",
          "reply": "No!",
          "replyBn": "না!",
          "tip": "ছুঁয়ে দেখবেন না।"
        }
      ]
    },
    {
      "boss": "Did you turn off the heater?",
      "bn": "হিটার কি বন্ধ করেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I turned it off and waited.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Not yet.",
          "reply": "Do it.",
          "replyBn": "করো।",
          "tip": "এখনই করুন।"
        },
        {
          "stars": 1,
          "en": "What heater?",
          "reply": "Ask.",
          "replyBn": "জিজ্ঞেস করো।",
          "tip": "জানতে চান।"
        }
      ]
    },
    {
      "boss": "Do you have gloves?",
      "bn": "তোমার কি গ্লাভস আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. I need heat-proof gloves, please.",
          "reply": "I will get them.",
          "replyBn": "আমি আনছি।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Maybe.",
          "reply": "Check.",
          "replyBn": "দেখো।",
          "tip": "দেখে বলুন।"
        },
        {
          "stars": 1,
          "en": "I don't need them.",
          "reply": "You do.",
          "replyBn": "দরকার আছে।",
          "tip": "নিরাপত্তা আগে।"
        }
      ]
    },
    {
      "boss": "What happened to your hand?",
      "bn": "তোমার হাতে কী হয়েছে?",
      "choices": [
        {
          "stars": 3,
          "en": "I got a burn, sir. I need first aid.",
          "reply": "Come. I will help.",
          "replyBn": "এসো। আমি সাহায্য করছি।",
          "tip": "দারুণ! দ্রুত জানিয়েছেন।"
        },
        {
          "stars": 2,
          "en": "Nothing.",
          "reply": "Show me.",
          "replyBn": "দেখাও।",
          "tip": "ক্ষত লুকাবেন না।"
        },
        {
          "stars": 1,
          "en": "It is okay.",
          "reply": "Show me.",
          "replyBn": "দেখাও।",
          "tip": "জানানো ভালো।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "গরম পাইপ খোলার আগে পানি বের করা উচিত।",
      "a": true,
      "why": "Safe at Work।"
    },
    {
      "q": "গরম পাইপ খালি হাতে ধরে দেখা ভালো।",
      "a": false,
      "why": "গ্লাভস দরকার।"
    },
    {
      "q": "\"Steam\" মানে বাষ্প।",
      "a": true,
      "why": "steam = বাষ্প।"
    },
    {
      "q": "পুড়লে লুকিয়ে রাখা ভালো।",
      "a": false,
      "why": "জানান ও সাহায্য চান।"
    },
    {
      "q": "ভাল্ভ ধীরে খুললে বাষ্পে ঝুঁকি কমে।",
      "a": true,
      "why": "ধীরে খুলুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Careful! The pipe is hot.",
        "bn": "সাবধান! পাইপ গরম।"
      },
      {
        "en": "I will drain the hot water first.",
        "bn": "আমি আগে গরম পানি বের করব।"
      },
      {
        "en": "I got a burn. I need help.",
        "bn": "আমি পুড়ে গেছি। সাহায্য দরকার।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Sewage, Gas Smells & Confined Spaces",
    "id": "pl-sewer"
  }
};
