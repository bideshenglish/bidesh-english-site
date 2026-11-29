window.LESSON = {
  "id": "frm-machines",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    1,
    2,
    4,
    6,
    9
  ],
  "ranks": [
    "নতুন কৃষিকর্মী",
    "দক্ষ কৃষিকর্মী",
    "ভরসার কৃষিকর্মী"
  ],
  "who": "কৃষিকর্মী",
  "title": "Tractors & Machines Safely",
  "titleBn": "ট্রাক্টর ও যন্ত্র নিরাপদে",
  "scene": "খামারের যন্ত্রে ঢিলে কাপড় আটকে বা উল্টে গিয়ে বড় আঘাত হয়। নিয়ম জানা ও প্রশ্ন করা শিখুন।",
  "hook": {
    "en": "Switch off the engine first.",
    "bn": "আগে ইঞ্জিন বন্ধ করো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "I have not used this machine before.",
      "bn": "আমি আগে এই যন্ত্র চালাইনি।",
      "pr": "আই হ্যাভ নট ইউজড দিস মেশিন বিফোর।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please show me the safety guard.",
      "bn": "দয়া করে সেফটি গার্ডটা দেখিয়ে দিন।",
      "pr": "প্লিজ শো মি দ্য সেফটি গার্ড।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is the seat belt working?",
      "bn": "সিটবেল্ট কি ঠিক আছে?",
      "pr": "ইজ দ্য সিট বেল্ট ওয়ার্কিং?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The guard is missing.",
      "bn": "গার্ড নেই।",
      "pr": "দ্য গার্ড ইজ মিসিং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please turn off the machine.",
      "bn": "দয়া করে যন্ত্র বন্ধ করুন।",
      "pr": "প্লিজ টার্ন অফ দ্য মেশিন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Stop! Someone is too close!",
      "bn": "থামুন! কেউ খুব কাছে!",
      "pr": "স্টপ! সামওয়ান ইজ টু ক্লোজ!"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Switch off the engine first.",
      "bn": "আগে ইঞ্জিন বন্ধ করো।",
      "pr": "সুইচ অফ দ্য ইঞ্জিন ফার্স্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wear your seat belt.",
      "bn": "সিটবেল্ট পরো।",
      "pr": "ওয়ার ইওর সিট বেল্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Keep away from the moving parts.",
      "bn": "চলন্ত অংশ থেকে দূরে থাকো।",
      "pr": "কিপ অ্যাওয়ে ফ্রম দ্য মুভিং পার্টস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not wear loose clothes near the machine.",
      "bn": "যন্ত্রের কাছে ঢিলা কাপড় পরো না।",
      "pr": "ডু নট ওয়ার লুজ ক্লোদস নিয়ার দ্য মেশিন।"
    }
  ],
  "traps": [
    {
      "title": "Guard, Guest, Guide",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Guard",
          "note": "সুরক্ষা আবরণ, প্রহরী",
          "say": "Guard"
        },
        {
          "en": "Guest",
          "note": "অতিথি",
          "say": "Guest"
        },
        {
          "en": "Guide",
          "note": "গাইড",
          "say": "Guide"
        }
      ],
      "tip": "\"safety guard\" মানে যন্ত্রের সুরক্ষা আবরণ।"
    },
    {
      "title": "Loose, Lose, Lost",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Loose",
          "note": "ঢিলা",
          "say": "Loose"
        },
        {
          "en": "Lose",
          "note": "হারানো",
          "say": "Lose"
        },
        {
          "en": "Lost",
          "note": "হারিয়ে গেছে",
          "say": "Lost"
        }
      ],
      "tip": "\"loose clothes\" মানে ঢিলা কাপড়।"
    },
    {
      "title": "Engine, Engineer, Energy",
      "intro": "শুরুটা এক।",
      "items": [
        {
          "en": "Engine",
          "note": "ইঞ্জিন",
          "say": "Engine"
        },
        {
          "en": "Engineer",
          "note": "প্রকৌশলী",
          "say": "Engineer"
        },
        {
          "en": "Energy",
          "note": "শক্তি",
          "say": "Energy"
        }
      ],
      "tip": "\"Switch off the engine\" মানে ইঞ্জিন বন্ধ করো।"
    }
  ],
  "listening": [
    {
      "say": "Switch off the engine first.",
      "options": [
        {
          "t": "আগে ইঞ্জিন বন্ধ করো",
          "ok": true
        },
        {
          "t": "আগে ইঞ্জিন চালু করো",
          "ok": false
        },
        {
          "t": "ইঞ্জিন বিক্রি করো",
          "ok": false
        }
      ],
      "why": "switch off মানে বন্ধ করা।"
    },
    {
      "say": "Wear your seat belt.",
      "options": [
        {
          "t": "সিটবেল্ট পরো",
          "ok": true
        },
        {
          "t": "সিটবেল্ট খুলো",
          "ok": false
        },
        {
          "t": "সিট সরাও",
          "ok": false
        }
      ],
      "why": "seat belt মানে সিটবেল্ট।"
    },
    {
      "say": "Keep away from the moving parts.",
      "options": [
        {
          "t": "চলন্ত অংশ থেকে দূরে থাকো",
          "ok": true
        },
        {
          "t": "চলন্ত অংশ ধরো",
          "ok": false
        },
        {
          "t": "চলন্ত অংশে হাত দাও",
          "ok": false
        }
      ],
      "why": "moving parts মানে চলন্ত অংশ।"
    },
    {
      "say": "Do not wear loose clothes near the machine.",
      "options": [
        {
          "t": "যন্ত্রের কাছে ঢিলা কাপড় পরো না",
          "ok": true
        },
        {
          "t": "যন্ত্রের কাছে ঢিলা কাপড় পরো",
          "ok": false
        },
        {
          "t": "যন্ত্র খুলে ফেলো",
          "ok": false
        }
      ],
      "why": "loose clothes মানে ঢিলা কাপড়।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ইঞ্জিন\" (ইংরেজিতে লিখুন)",
      "answers": [
        "engine"
      ],
      "show": "Engine",
      "why": "Engine = ইঞ্জিন।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Wear your seat belt.",
      "answers": [
        "wear your seat belt"
      ],
      "show": "Wear your seat belt.",
      "why": "seat belt = সিটবেল্ট।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Switch ___ the engine first.",
      "answers": [
        "off"
      ],
      "show": "off",
      "why": "switch off = বন্ধ করা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "ট্রাক্টর চালানোর আগে। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Ask for training or instructions",
          "bn": "প্রশিক্ষণ বা নির্দেশ চান"
        },
        {
          "en": "Check the machine and the guards",
          "bn": "যন্ত্র ও গার্ড দেখুন"
        },
        {
          "en": "Sit down and wear the seat belt",
          "bn": "বসে সিটবেল্ট পরুন"
        },
        {
          "en": "Start the engine",
          "bn": "ইঞ্জিন চালু করুন"
        }
      ],
      "why": "OSHA: সিটবেল্ট পরুন, গার্ড লাগিয়ে রাখুন, নিয়মিত যন্ত্র পরীক্ষা করুন।"
    },
    {
      "ask": "যন্ত্রে সমস্যা। কী করবেন?",
      "steps": [
        {
          "en": "Stop the machine",
          "bn": "যন্ত্র থামান"
        },
        {
          "en": "Switch off the engine",
          "bn": "ইঞ্জিন বন্ধ করুন"
        },
        {
          "en": "Tell the supervisor",
          "bn": "সুপারভাইজারকে জানান"
        },
        {
          "en": "Do not fix it yourself",
          "bn": "নিজে ঠিক করবেন না"
        }
      ],
      "why": "চলতি যন্ত্রে হাত দেবেন না।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "যন্ত্রের গার্ড খুলে রাখা আছে।",
      "options": [
        {
          "t": "I use it anyway. (তবুও চালাই)",
          "ok": true
        },
        {
          "t": "I tell the supervisor. (সুপারভাইজারকে জানাই)",
          "ok": false
        },
        {
          "t": "I do not use it. (চালাই না)",
          "ok": false
        }
      ],
      "why": "OSHA: গার্ড জায়গায় রাখতে হবে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "আপনি ঢিলা জামা পরে আছেন, যন্ত্র চলছে।",
      "options": [
        {
          "t": "I go near it. (কাছে যাই)",
          "ok": true
        },
        {
          "t": "I wear tight clothes. (আঁটসাঁট কাপড় পরি)",
          "ok": false
        },
        {
          "t": "I stay away. (দূরে থাকি)",
          "ok": false
        }
      ],
      "why": "ঢিলা কাপড় যন্ত্রে আটকে যায়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ট্রাক্টরে উঠলেন, সিটবেল্ট আছে।",
      "options": [
        {
          "t": "I do not wear it. (পরি না)",
          "ok": true
        },
        {
          "t": "I wear the seat belt. (পরি)",
          "ok": false
        },
        {
          "t": "I check it first. (আগে দেখি)",
          "ok": false
        }
      ],
      "why": "OSHA: ট্রাক্টর চালানোর সময় সিটবেল্ট পরুন।"
    }
  ],
  "speak": [
    0,
    3,
    5
  ],
  "dialogue": [
    {
      "boss": "Can you drive the tractor?",
      "bn": "তুমি কি ট্রাক্টর চালাতে পারো?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. I have not used it before. Please teach me.",
          "reply": "Okay. I will teach you.",
          "replyBn": "ঠিক আছে। আমি শেখাব।",
          "tip": "দারুণ! সৎ উত্তর।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Show me.",
          "replyBn": "দেখাও।",
          "tip": "না জেনে \"yes\" বলবেন না।"
        },
        {
          "stars": 1,
          "en": "I will try.",
          "reply": "No. Wait.",
          "replyBn": "না। অপেক্ষা করো।",
          "tip": "চেষ্টা নয়, শিখে নিন।"
        }
      ]
    },
    {
      "boss": "The guard is missing. Who removed it?",
      "bn": "গার্ড নেই। কে খুলেছে?",
      "choices": [
        {
          "stars": 3,
          "en": "I do not know, sir. I did not use the machine. Please check it.",
          "reply": "Okay. I will fix it.",
          "replyBn": "ঠিক আছে। আমি ঠিক করব।",
          "tip": "দারুণ! সৎ ও নিরাপদ।"
        },
        {
          "stars": 2,
          "en": "Not me.",
          "reply": "Who then?",
          "replyBn": "তাহলে কে?",
          "tip": "শুধু \"Not me\" নয়।"
        },
        {
          "stars": 1,
          "en": "It was like that.",
          "reply": "Do not use it.",
          "replyBn": "এটা ব্যবহার করো না।",
          "tip": "জানিয়ে ব্যবহার বন্ধ রাখুন।"
        }
      ]
    },
    {
      "boss": "Why are you not wearing your seat belt?",
      "bn": "সিটবেল্ট পরোনি কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. I will wear it now.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! সঙ্গে সঙ্গে ঠিক করলেন।"
        },
        {
          "stars": 2,
          "en": "It is short.",
          "reply": "Wear it.",
          "replyBn": "পরো।",
          "tip": "পরে নিন।"
        },
        {
          "stars": 1,
          "en": "I don't need.",
          "reply": "You need.",
          "replyBn": "দরকার আছে।",
          "tip": "নিরাপত্তা জরুরি।"
        }
      ]
    },
    {
      "boss": "Someone is near the machine. What will you do?",
      "bn": "কেউ যন্ত্রের কাছে। তুমি কী করবে?",
      "choices": [
        {
          "stars": 3,
          "en": "I will stop the machine and switch off the engine at once.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! সঙ্গে সঙ্গে থামানো।"
        },
        {
          "stars": 2,
          "en": "Shout.",
          "reply": "Stop it!",
          "replyBn": "থামাও!",
          "tip": "শুধু চিৎকার নয়, থামান।"
        },
        {
          "stars": 1,
          "en": "Keep working.",
          "reply": "No!",
          "replyBn": "না!",
          "tip": "থামাতেই হবে।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "OSHA: ট্রাক্টর চালানোর সময় সিটবেল্ট পরা উচিত।",
      "a": true,
      "why": "OSHA কৃষি নিরাপত্তা।"
    },
    {
      "q": "OSHA: যন্ত্রের গার্ড জায়গায় রাখতে হয়।",
      "a": true,
      "why": "খোলা গার্ডে আঘাতের ঝুঁকি।"
    },
    {
      "q": "ঢিলা কাপড় পরে চলতি যন্ত্রের কাছে যাওয়া ঠিক।",
      "a": false,
      "why": "ঢিলা কাপড় আটকে যায়।"
    },
    {
      "q": "চলতি যন্ত্র নিজে ঠিক করার চেষ্টা করা উচিত।",
      "a": false,
      "why": "বন্ধ করে জানান।"
    },
    {
      "q": "\"Engine\" মানে ইঞ্জিন।",
      "a": true,
      "why": "engine = ইঞ্জিন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "I have not used this machine before.",
        "bn": "আমি আগে এই যন্ত্র চালাইনি।"
      },
      {
        "en": "The guard is missing.",
        "bn": "গার্ড নেই।"
      },
      {
        "en": "Please turn off the machine.",
        "bn": "দয়া করে যন্ত্র বন্ধ করুন।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার খামারের নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Animals & Livestock",
    "id": "frm-animals"
  }
};
