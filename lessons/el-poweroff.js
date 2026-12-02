window.LESSON = {
  "id": "el-poweroff",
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
    "নতুন ইলেকট্রিশিয়ান",
    "দক্ষ ইলেকট্রিশিয়ান",
    "ভরসার ইলেকট্রিশিয়ান"
  ],
  "who": "ইলেকট্রিশিয়ান",
  "title": "Power Off First: Test & Lock",
  "titleBn": "আগে পাওয়ার বন্ধ: পরীক্ষা ও তালা",
  "scene": "কাজের আগে লাইন বন্ধ, টেস্টারে নিশ্চিত, তালা-ট্যাগ। এই তিন ধাপ জীবন বাঁচায়।",
  "hook": {
    "en": "Is the power off? Did you test it?",
    "bn": "পাওয়ার কি বন্ধ? তুমি কি পরীক্ষা করেছ?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Is the power off?",
      "bn": "পাওয়ার কি বন্ধ?",
      "pr": "ইজ দ্য পাওয়ার অফ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will switch off the power first.",
      "bn": "আমি আগে পাওয়ার বন্ধ করব।",
      "pr": "আই উইল সুইচ অফ দ্য পাওয়ার ফার্স্ট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will test it with the tester.",
      "bn": "আমি টেস্টার দিয়ে পরীক্ষা করব।",
      "pr": "আই উইল টেস্ট ইট উইথ দ্য টেস্টার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please lock the breaker.",
      "bn": "দয়া করে ব্রেকারে তালা দিন।",
      "pr": "প্লিজ লক দ্য ব্রেকার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please put a tag. Do not switch on.",
      "bn": "দয়া করে ট্যাগ লাগান। চালু করবেন না।",
      "pr": "প্লিজ পুট আ ট্যাগ। ডু নট সুইচ অন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Someone is working here. Do not switch on.",
      "bn": "এখানে কেউ কাজ করছে। চালু করবেন না।",
      "pr": "সামওয়ান ইজ ওয়ার্কিং হিয়ার। ডু নট সুইচ অন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Switch off the power.",
      "bn": "পাওয়ার বন্ধ করো।",
      "pr": "সুইচ অফ দ্য পাওয়ার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Test before you touch.",
      "bn": "ছোঁয়ার আগে পরীক্ষা করো।",
      "pr": "টেস্ট বিফোর ইউ টাচ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Lock it and take the key.",
      "bn": "তালা দাও ও চাবি নিয়ে নাও।",
      "pr": "লক ইট অ্যান্ড টেক দ্য কি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not switch it on until I say.",
      "bn": "আমি না বলা পর্যন্ত চালু করো না।",
      "pr": "ডু নট সুইচ ইট অন আনটিল আই সে।"
    }
  ],
  "traps": [
    {
      "title": "Off, Of, Up",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Off",
          "note": "বন্ধ",
          "say": "Off"
        },
        {
          "en": "Of",
          "note": "এর",
          "say": "Of"
        },
        {
          "en": "Up",
          "note": "উপরে",
          "say": "Up"
        }
      ],
      "tip": "\"power off\" মানে বন্ধ।"
    },
    {
      "title": "Lock, Look, Lack",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Lock",
          "note": "তালা",
          "say": "Lock"
        },
        {
          "en": "Look",
          "note": "দেখা",
          "say": "Look"
        },
        {
          "en": "Lack",
          "note": "অভাব",
          "say": "Lack"
        }
      ],
      "tip": "\"Lock the breaker\" মানে ব্রেকারে তালা।"
    },
    {
      "title": "Tag, Tug, Bag",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Tag",
          "note": "ট্যাগ",
          "say": "Tag"
        },
        {
          "en": "Tug",
          "note": "টান",
          "say": "Tug"
        },
        {
          "en": "Bag",
          "note": "ব্যাগ",
          "say": "Bag"
        }
      ],
      "tip": "\"a tag\" মানে সতর্ক ট্যাগ।"
    }
  ],
  "listening": [
    {
      "say": "Switch off the power.",
      "options": [
        {
          "t": "পাওয়ার বন্ধ করো",
          "ok": true
        },
        {
          "t": "পাওয়ার চালু করো",
          "ok": false
        },
        {
          "t": "পাওয়ার ছোঁয়ো না",
          "ok": false
        }
      ],
      "why": "off মানে বন্ধ।"
    },
    {
      "say": "Test before you touch.",
      "options": [
        {
          "t": "ছোঁয়ার আগে পরীক্ষা করো",
          "ok": true
        },
        {
          "t": "আগে ছোঁও",
          "ok": false
        },
        {
          "t": "পরীক্ষা করো না",
          "ok": false
        }
      ],
      "why": "before মানে আগে।"
    },
    {
      "say": "Lock it and take the key.",
      "options": [
        {
          "t": "তালা দাও ও চাবি নিয়ে নাও",
          "ok": true
        },
        {
          "t": "তালা খোলো",
          "ok": false
        },
        {
          "t": "চাবি ফেলে দাও",
          "ok": false
        }
      ],
      "why": "key মানে চাবি।"
    },
    {
      "say": "Do not switch it on until I say.",
      "options": [
        {
          "t": "আমি না বলা পর্যন্ত চালু করো না",
          "ok": true
        },
        {
          "t": "এখনই চালু করো",
          "ok": false
        },
        {
          "t": "চালু করে চলে যাও",
          "ok": false
        }
      ],
      "why": "until মানে পর্যন্ত।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"বন্ধ\" (ইংরেজিতে লিখুন)",
      "answers": [
        "off"
      ],
      "show": "Off",
      "why": "Off = বন্ধ।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Is the power off?",
      "answers": [
        "is the power off"
      ],
      "show": "Is the power off?",
      "why": "off = বন্ধ।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Test ___ you touch.",
      "answers": [
        "before"
      ],
      "show": "before",
      "why": "before = আগে।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "পুরনো লাইনে কাজ করতে হবে। সঠিক ক্রম কোনটা?",
      "steps": [
        {
          "en": "Tell the team: I will switch off the power",
          "bn": "দলকে বলুন: পাওয়ার বন্ধ করছি"
        },
        {
          "en": "Switch off the power",
          "bn": "পাওয়ার বন্ধ করুন"
        },
        {
          "en": "Lock and tag the breaker",
          "bn": "ব্রেকারে তালা ও ট্যাগ দিন"
        },
        {
          "en": "Test with the tester, then start",
          "bn": "টেস্টারে পরীক্ষা করে কাজ শুরু করুন"
        }
      ],
      "why": "NIOSH: সার্কিট বন্ধ করুন, টেস্টারে নিশ্চিত হন, তালা দিন।"
    },
    {
      "ask": "কাজের মাঝে কেউ বলল \"আমি ব্রেকার চালু করে দিচ্ছি\"। কী করবেন?",
      "steps": [
        {
          "en": "Shout: Stop! Do not switch on!",
          "bn": "চিৎকার করুন: থামো! চালু করো না!"
        },
        {
          "en": "Move away from the wires",
          "bn": "তার থেকে সরে যান"
        },
        {
          "en": "Tell him someone is working",
          "bn": "বলুন: কেউ কাজ করছে"
        },
        {
          "en": "Put a lock and tag",
          "bn": "তালা ও ট্যাগ দিন"
        }
      ],
      "why": "তালা-ট্যাগ এ কারণেই।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "তাড়া আছে, ব্রেকার বন্ধ করে টেস্ট না করেই কাজ শুরু করতে চান।",
      "options": [
        {
          "t": "I start work. (কাজ শুরু করি)",
          "ok": true
        },
        {
          "t": "I test first. (আগে টেস্ট করি)",
          "ok": false
        },
        {
          "t": "I lock and tag. (তালা ও ট্যাগ দিই)",
          "ok": false
        }
      ],
      "why": "NIOSH: টেস্টারে নিশ্চিত না হলে ছোঁবেন না।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ডেডলাইনের চাপে সুপারভাইজার বলছেন \"চালু অবস্থায় কাজ করো\"।",
      "options": [
        {
          "t": "I do it. (করি)",
          "ok": true
        },
        {
          "t": "I say: I cannot. It is not safe. (বলি: নিরাপদ নয়)",
          "ok": false
        },
        {
          "t": "I ask for a qualified person. (যোগ্য ব্যক্তি চাই)",
          "ok": false
        }
      ],
      "why": "NIOSH: সময়ের চাপে সার্কিট বন্ধ না করে বহু বিপদ।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ব্রেকারে তালা নেই, পাশে একজন সুইচ দিতে পারে।",
      "options": [
        {
          "t": "I trust him. (বিশ্বাস করি)",
          "ok": true
        },
        {
          "t": "I put a lock and tag. (তালা ও ট্যাগ দিই)",
          "ok": false
        },
        {
          "t": "I tell him. (তাকে বলি)",
          "ok": false
        }
      ],
      "why": "তালা ছাড়া বিশ্বাস নয়।"
    }
  ],
  "speak": [
    0,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "Is the power off?",
      "bn": "পাওয়ার কি বন্ধ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I switched it off, tested it and locked the breaker.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! তিন ধাপ।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Tested?",
          "replyBn": "পরীক্ষা করেছ?",
          "tip": "পরীক্ষা ও তালার কথা বলুন।"
        },
        {
          "stars": 1,
          "en": "I think so.",
          "reply": "Check!",
          "replyBn": "দেখো!",
          "tip": "আন্দাজ নয়।"
        }
      ]
    },
    {
      "boss": "Start now. We are late.",
      "bn": "এখনই শুরু করো। আমরা দেরি করছি।",
      "choices": [
        {
          "stars": 3,
          "en": "Sir, I must test first. It is not safe if I do not.",
          "reply": "Okay. Be quick.",
          "replyBn": "ঠিক আছে। তাড়াতাড়ি করো।",
          "tip": "দারুণ! ভদ্র ও দৃঢ়।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Go.",
          "replyBn": "যাও।",
          "tip": "আগে পরীক্ষা করুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Why?",
          "replyBn": "কেন?",
          "tip": "কারণ ভদ্রভাবে বলুন।"
        }
      ]
    },
    {
      "boss": "Can I switch it on?",
      "bn": "আমি কি চালু করব?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir! Someone is working here. Please wait.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! সময়মতো থামিয়েছেন।"
        },
        {
          "stars": 2,
          "en": "Wait.",
          "reply": "Why?",
          "replyBn": "কেন?",
          "tip": "কারণ বলুন।"
        },
        {
          "stars": 1,
          "en": "Yes.",
          "reply": "Thanks.",
          "replyBn": "ধন্যবাদ।",
          "tip": "কখনো নয়।"
        }
      ]
    },
    {
      "boss": "Did you put a tag?",
      "bn": "তুমি কি ট্যাগ লাগিয়েছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. A lock and a tag. I have the key.",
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
          "en": "What tag?",
          "reply": "Learn it.",
          "replyBn": "শিখে নাও।",
          "tip": "জিজ্ঞেস করুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "পাওয়ার বন্ধ করার পর টেস্টারে নিশ্চিত হওয়া দরকার।",
      "a": true,
      "why": "NIOSH পরামর্শ।"
    },
    {
      "q": "তাড়া থাকলে টেস্ট না করে কাজ করা ঠিক।",
      "a": false,
      "why": "আগে নিরাপত্তা।"
    },
    {
      "q": "তালা-ট্যাগ অন্যকে ভুলে চালু করা থেকে আটকায়।",
      "a": true,
      "why": "NIOSH পরামর্শ।"
    },
    {
      "q": "\"Off\" মানে বন্ধ।",
      "a": true,
      "why": "off = বন্ধ।"
    },
    {
      "q": "সময়ের চাপে সার্কিট বন্ধ না করা মৃত্যুর কারণ হতে পারে।",
      "a": true,
      "why": "NIOSH প্রতিবেদন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Is the power off?",
        "bn": "পাওয়ার কি বন্ধ?"
      },
      {
        "en": "I will test it with the tester.",
        "bn": "আমি টেস্টার দিয়ে পরীক্ষা করব।"
      },
      {
        "en": "Someone is working here. Do not switch on.",
        "bn": "এখানে কেউ কাজ করছে। চালু করবেন না।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। যোগ্য ব্যক্তি ছাড়া বিদ্যুতের কাজ নয়। আপনার সাইটের নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Reading Plans & Instructions",
    "id": "el-plans"
  }
};
