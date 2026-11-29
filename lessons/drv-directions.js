window.LESSON = {
  "id": "drv-directions",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    1,
    3,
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
  "title": "Directions & GPS",
  "titleBn": "দিক-নির্দেশ ও GPS",
  "scene": "\"Left\" আর \"Right\" গুলিয়ে ফেললে পথ হারাবেন। পথের ইংরেজি শব্দগুলো ভালো করে চিনে নিন।",
  "hook": {
    "en": "Turn left at the next signal.",
    "bn": "পরের সিগন্যালে বাঁয়ে ঘোরো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Is this the right way?",
      "bn": "এটাই কি সঠিক পথ?",
      "pr": "ইজ দিস দ্য রাইট ওয়ে?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Should I turn left here?",
      "bn": "এখানে কি বাঁয়ে ঘুরব?",
      "pr": "শুড আই টার্ন লেফট হিয়ার?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Which exit, please?",
      "bn": "কোন এক্সিট, প্লিজ?",
      "pr": "হুইচ এক্সিট, প্লিজ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will use the GPS.",
      "bn": "আমি GPS ব্যবহার করব।",
      "pr": "আই উইল ইউজ দ্য জিপিএস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The road is closed.",
      "bn": "রাস্তা বন্ধ।",
      "pr": "দ্য রোড ইজ ক্লোজড।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will take another road.",
      "bn": "আমি অন্য রাস্তা ধরব।",
      "pr": "আই উইল টেক অ্যানাদার রোড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Turn right at the signal.",
      "bn": "সিগন্যালে ডানে ঘোরো।",
      "pr": "টার্ন রাইট অ্যাট দ্য সিগন্যাল।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Go straight.",
      "bn": "সোজা যাও।",
      "pr": "গো স্ট্রেইট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Take the next exit.",
      "bn": "পরের এক্সিটে ওঠো।",
      "pr": "টেক দ্য নেক্সট এক্সিট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Stop at the next corner.",
      "bn": "পরের মোড়ে থামো।",
      "pr": "স্টপ অ্যাট দ্য নেক্সট কর্নার।"
    }
  ],
  "traps": [
    {
      "title": "Left, Right, Light",
      "intro": "L আর R ভুল হলে উল্টো পথে যাবেন।",
      "items": [
        {
          "en": "Left",
          "note": "বাঁ, বা চলে গেছে",
          "say": "Left"
        },
        {
          "en": "Right",
          "note": "ডান, বা ঠিক",
          "say": "Right"
        },
        {
          "en": "Light",
          "note": "আলো",
          "say": "Light"
        }
      ],
      "tip": "\"Turn left\" বাঁয়ে। \"Turn right\" ডানে। না বুঝলে জিজ্ঞেস করুন: \"Left or right?\""
    },
    {
      "title": "Straight, Street, Stop",
      "intro": "শুরুটা এক, মানে আলাদা।",
      "items": [
        {
          "en": "Straight",
          "note": "সোজা",
          "say": "Straight"
        },
        {
          "en": "Street",
          "note": "রাস্তা, গলি",
          "say": "Street"
        },
        {
          "en": "Stop",
          "note": "থামুন",
          "say": "Stop"
        }
      ],
      "tip": "\"Go straight\" মানে সোজা চলুন। \"Stop\" মানে থামুন।"
    },
    {
      "title": "Near, Next, Never",
      "intro": "তিনটাই N দিয়ে শুরু।",
      "items": [
        {
          "en": "Near",
          "note": "কাছে",
          "say": "Near"
        },
        {
          "en": "Next",
          "note": "পরের",
          "say": "Next"
        },
        {
          "en": "Never",
          "note": "কখনো না",
          "say": "Never"
        }
      ],
      "tip": "\"Next exit\" মানে পরের এক্সিট। \"Near\" মানে কাছে।"
    }
  ],
  "listening": [
    {
      "say": "Turn right at the signal.",
      "options": [
        {
          "t": "সিগন্যালে ডানে ঘোরো",
          "ok": true
        },
        {
          "t": "সিগন্যালে বাঁয়ে ঘোরো",
          "ok": false
        },
        {
          "t": "সিগন্যালে থামো",
          "ok": false
        }
      ],
      "why": "turn right মানে ডানে ঘোরা। signal মানে সিগন্যাল।"
    },
    {
      "say": "Go straight.",
      "options": [
        {
          "t": "সোজা যাও",
          "ok": true
        },
        {
          "t": "পিছনে যাও",
          "ok": false
        },
        {
          "t": "ডানে ঘোরো",
          "ok": false
        }
      ],
      "why": "straight মানে সোজা।"
    },
    {
      "say": "Take the next exit.",
      "options": [
        {
          "t": "পরের এক্সিটে ওঠো",
          "ok": true
        },
        {
          "t": "এখানে থামো",
          "ok": false
        },
        {
          "t": "পিছনে ফেরো",
          "ok": false
        }
      ],
      "why": "next মানে পরের। exit মানে বের হওয়ার পথ।"
    },
    {
      "say": "Stop at the next corner.",
      "options": [
        {
          "t": "পরের মোড়ে থামো",
          "ok": true
        },
        {
          "t": "আরও জোরে চালাও",
          "ok": false
        },
        {
          "t": "সোজা যাও",
          "ok": false
        }
      ],
      "why": "corner মানে মোড়। stop মানে থামা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"বাঁ\" (ইংরেজিতে লিখুন)",
      "answers": [
        "left"
      ],
      "show": "Left",
      "why": "Left = বাঁ। Right = ডান।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Turn right at the signal.",
      "answers": [
        "turn right at the signal"
      ],
      "show": "Turn right at the signal.",
      "why": "turn right = ডানে ঘোরা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Go ___.",
      "answers": [
        "straight"
      ],
      "show": "straight",
      "why": "straight = সোজা। Go straight.",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "GPS দেখে নতুন জায়গায় যাচ্ছেন। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Set the destination in GPS",
          "bn": "GPS-এ গন্তব্য দিন"
        },
        {
          "en": "Listen to the instruction",
          "bn": "নির্দেশ মন দিয়ে শুনুন"
        },
        {
          "en": "Check the road signs",
          "bn": "রাস্তার সাইন দেখুন"
        },
        {
          "en": "Ask the passenger if you are unsure",
          "bn": "সন্দেহ হলে যাত্রীকে জিজ্ঞেস করুন"
        }
      ],
      "why": "চালাতে চালাতে ফোন নাড়বেন না। আগে গন্তব্য ঠিক করুন।"
    },
    {
      "ask": "রাস্তা বন্ধ পেলেন। কী করবেন?",
      "steps": [
        {
          "en": "Stop safely",
          "bn": "নিরাপদে থামুন"
        },
        {
          "en": "Tell the passenger: The road is closed",
          "bn": "যাত্রীকে বলুন: রাস্তা বন্ধ"
        },
        {
          "en": "Check GPS for another road",
          "bn": "GPS-এ অন্য রাস্তা দেখুন"
        },
        {
          "en": "Say: I will take another road",
          "bn": "বলুন: আমি অন্য রাস্তা ধরব"
        }
      ],
      "why": "যাত্রীকে জানালে সে বুঝবে দেরি কেন।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "GPS ঘুরতে বলছে, কিন্তু আপনি ডান-বাঁ বোঝেননি।",
      "options": [
        {
          "t": "I turn quickly without thinking. (না ভেবে ঘুরি)",
          "ok": true
        },
        {
          "t": "I slow down and check. (ধীরে চালিয়ে দেখি)",
          "ok": false
        },
        {
          "t": "I ask: Left or right? (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "না বুঝে ঘুরলে ভুল পথে যাবেন বা বিপদ হবে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "চালাতে চালাতে ফোনে ঠিকানা লিখছেন।",
      "options": [
        {
          "t": "I type while driving. (চালাতে চালাতে লিখি)",
          "ok": true
        },
        {
          "t": "I stop in a safe place. (নিরাপদ জায়গায় থেমে লিখি)",
          "ok": false
        },
        {
          "t": "I ask the passenger to type. (যাত্রীকে লিখতে বলি)",
          "ok": false
        }
      ],
      "why": "চালানোর সময় ফোন ব্যবহার বিপজ্জনক। অনেক দেশে এতে জরিমানা হয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "যাত্রী বলছে \"Turn left\" কিন্তু বাঁয়ে ঘোরা নিষেধ।",
      "options": [
        {
          "t": "I turn anyway. (তবুও ঘুরি)",
          "ok": true
        },
        {
          "t": "I say: Sorry, I cannot turn here. (এখানে ঘুরতে পারব না বলি)",
          "ok": false
        },
        {
          "t": "I take the next turn. (পরের মোড়ে ঘুরি)",
          "ok": false
        }
      ],
      "why": "রাস্তার নিয়ম যাত্রীর কথার আগে।"
    }
  ],
  "speak": [
    0,
    3,
    5
  ],
  "dialogue": [
    {
      "boss": "Turn left here!",
      "bn": "এখানে বাঁয়ে ঘোরো!",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. I cannot turn left here. I will take the next turn.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! কারণ আর সমাধান দুটোই বললেন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Quick!",
          "replyBn": "তাড়াতাড়ি!",
          "tip": "নিষেধ থাকলে \"Okay\" বলে ঘুরবেন না।"
        },
        {
          "stars": 1,
          "en": "No!",
          "reply": "Why not?",
          "replyBn": "কেন না?",
          "tip": "\"No\" বলার সাথে কারণ বলুন।"
        }
      ]
    },
    {
      "boss": "Do you know the way?",
      "bn": "তুমি কি পথ চেনো?",
      "choices": [
        {
          "stars": 3,
          "en": "I will use the GPS, sir. Please wait a moment.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! সৎ উত্তর।"
        },
        {
          "stars": 2,
          "en": "Maybe.",
          "reply": "Please check.",
          "replyBn": "দেখে নাও।",
          "tip": "\"Maybe\" নয়। GPS দেখুন।"
        },
        {
          "stars": 1,
          "en": "Yes yes.",
          "reply": "Are you sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "না জেনে \"yes\" বলবেন না।"
        }
      ]
    },
    {
      "boss": "The road is closed ahead.",
      "bn": "সামনে রাস্তা বন্ধ।",
      "choices": [
        {
          "stars": 3,
          "en": "Thank you, sir. I will take another road.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! ধন্যবাদ দিয়ে সমাধান দিলেন।"
        },
        {
          "stars": 2,
          "en": "What now?",
          "reply": "Find another way.",
          "replyBn": "অন্য পথ দেখো।",
          "tip": "প্রশ্ন নয়, সমাধান বলুন।"
        },
        {
          "stars": 1,
          "en": "I cannot go.",
          "reply": "Then find a way.",
          "replyBn": "তাহলে পথ বের করো।",
          "tip": "\"পারব না\" নয়, \"অন্য পথে যাব\" বলুন।"
        }
      ]
    },
    {
      "boss": "Stop at the next corner, please.",
      "bn": "পরের মোড়ে থামুন, প্লিজ।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will stop at the next corner.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ! বাক্য দোহরালে ভুল কমে।"
        },
        {
          "stars": 2,
          "en": "Here?",
          "reply": "No, the next one.",
          "replyBn": "না, পরেরটা।",
          "tip": "\"Next\" শব্দটা ধরুন।"
        },
        {
          "stars": 1,
          "en": "Okay okay.",
          "reply": "Not here!",
          "replyBn": "এখানে না!",
          "tip": "না বুঝে \"okay\" বলবেন না।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "\"Turn left\" মানে বাঁয়ে ঘোরা।",
      "a": true,
      "why": "left = বাঁ। right = ডান।"
    },
    {
      "q": "চালাতে চালাতে ফোনে ঠিকানা লেখা নিরাপদ।",
      "a": false,
      "why": "UAE সরকারি পাতায় ফোন ব্যবহারে জরিমানা ও পয়েন্টের কথা আছে। নিয়ম দেশভেদে আলাদা। নিরাপদ জায়গায় থেমে লিখুন।"
    },
    {
      "q": "\"Next exit\" মানে পরের এক্সিট।",
      "a": true,
      "why": "next = পরের। exit = বের হওয়ার পথ।"
    },
    {
      "q": "যাত্রী বললেই নিষিদ্ধ জায়গায় ঘোরা যায়।",
      "a": false,
      "why": "রাস্তার নিয়ম আগে। বলুন: \"Sorry, I cannot turn here.\""
    },
    {
      "q": "\"Go straight\" মানে সোজা যাও।",
      "a": true,
      "why": "straight = সোজা।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Is this the right way?",
        "bn": "এটাই কি সঠিক পথ?"
      },
      {
        "en": "I will take another road.",
        "bn": "আমি অন্য রাস্তা ধরব।"
      },
      {
        "en": "Left or right, please?",
        "bn": "বাঁয়ে না ডানে, প্লিজ?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কোম্পানি ও দেশের নিয়ম সবার আগে।"
  },
  "next": {
    "title": "Talking to Passengers",
    "id": "drv-passengers"
  }
};
