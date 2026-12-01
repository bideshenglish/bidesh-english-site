window.LESSON = {
  "id": "gar-machines",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    2,
    3,
    4,
    8
  ],
  "ranks": [
    "নতুন সেলাই কর্মী",
    "দক্ষ সেলাই কর্মী",
    "ভরসার সেলাই কর্মী"
  ],
  "who": "গার্মেন্টস কর্মী",
  "title": "Sewing Machines, Needles & Thread",
  "titleBn": "সেলাই মেশিন, সুই ও সুতা",
  "scene": "মেশিন, সুই, সুতা, বোবিন। জিনিসের নাম জানলে মেকানিক আর সুপারভাইজারকে সহজে বোঝাতে পারবেন।",
  "hook": {
    "en": "The needle is broken. I need a new one.",
    "bn": "সুই ভেঙে গেছে। আমার নতুন একটা লাগবে।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "The needle is broken.",
      "bn": "সুই ভেঙে গেছে।",
      "pr": "দ্য নিডল ইজ ব্রোকেন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need a new needle, please.",
      "bn": "আমার নতুন সুই লাগবে, প্লিজ।",
      "pr": "আই নিড আ নিউ নিডল, প্লিজ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The thread keeps breaking.",
      "bn": "সুতা বারবার ছিঁড়ে যাচ্ছে।",
      "pr": "দ্য থ্রেড কিপস ব্রেকিং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The machine is not working.",
      "bn": "মেশিন কাজ করছে না।",
      "pr": "দ্য মেশিন ইজ নট ওয়ার্কিং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please call the mechanic.",
      "bn": "দয়া করে মেকানিক ডাকুন।",
      "pr": "প্লিজ কল দ্য মেকানিক।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need a full bobbin.",
      "bn": "আমার ভরা বোবিন লাগবে।",
      "pr": "আই নিড আ ফুল বোবিন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Change the needle.",
      "bn": "সুই বদলাও।",
      "pr": "চেঞ্জ দ্য নিডল।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Use the white thread.",
      "bn": "সাদা সুতা ব্যবহার করো।",
      "pr": "ইউজ দ্য হোয়াইট থ্রেড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Switch off the machine before you change the needle.",
      "bn": "সুই বদলানোর আগে মেশিন বন্ধ করো।",
      "pr": "সুইচ অফ দ্য মেশিন বিফোর ইউ চেঞ্জ দ্য নিডল।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Clean the machine at the end of the day.",
      "bn": "দিন শেষে মেশিন পরিষ্কার করো।",
      "pr": "ক্লিন দ্য মেশিন অ্যাট দি এন্ড অফ দ্য ডে।"
    }
  ],
  "traps": [
    {
      "title": "Needle, Noodle, Nibble",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Needle",
          "note": "সুই",
          "say": "Needle"
        },
        {
          "en": "Noodle",
          "note": "নুডলস",
          "say": "Noodle"
        },
        {
          "en": "Nibble",
          "note": "কুটকুট করে খাওয়া",
          "say": "Nibble"
        }
      ],
      "tip": "\"The needle is broken\" মানে সুই ভাঙা।"
    },
    {
      "title": "Thread, Three, Third",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Thread",
          "note": "সুতা",
          "say": "Thread"
        },
        {
          "en": "Three",
          "note": "তিন",
          "say": "Three"
        },
        {
          "en": "Third",
          "note": "তৃতীয়",
          "say": "Third"
        }
      ],
      "tip": "\"The thread breaks\" মানে সুতা ছিঁড়ে যায়।"
    },
    {
      "title": "Bobbin, Bobby, Robin",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Bobbin",
          "note": "বোবিন, সুতার ছোট ঘূর্ণি",
          "say": "Bobbin"
        },
        {
          "en": "Bobby",
          "note": "পুলিশ (ইংরেজি ডাক)",
          "say": "Bobby"
        },
        {
          "en": "Robin",
          "note": "একটা পাখি",
          "say": "Robin"
        }
      ],
      "tip": "\"bobbin\" মানে মেশিনের নিচের সুতার রিল।"
    }
  ],
  "listening": [
    {
      "say": "Change the needle.",
      "options": [
        {
          "t": "সুই বদলাও",
          "ok": true
        },
        {
          "t": "সুতা কাটো",
          "ok": false
        },
        {
          "t": "মেশিন ফেলে দাও",
          "ok": false
        }
      ],
      "why": "needle মানে সুই। change মানে বদলানো।"
    },
    {
      "say": "Use the white thread.",
      "options": [
        {
          "t": "সাদা সুতা ব্যবহার করো",
          "ok": true
        },
        {
          "t": "কালো সুতা ব্যবহার করো",
          "ok": false
        },
        {
          "t": "সুতা ফেলে দাও",
          "ok": false
        }
      ],
      "why": "white মানে সাদা।"
    },
    {
      "say": "Switch off the machine before you change the needle.",
      "options": [
        {
          "t": "সুই বদলানোর আগে মেশিন বন্ধ করো",
          "ok": true
        },
        {
          "t": "মেশিন চালু রেখে সুই বদলাও",
          "ok": false
        },
        {
          "t": "সুই ফেলে দাও",
          "ok": false
        }
      ],
      "why": "switch off মানে বন্ধ করা।"
    },
    {
      "say": "Clean the machine at the end of the day.",
      "options": [
        {
          "t": "দিন শেষে মেশিন পরিষ্কার করো",
          "ok": true
        },
        {
          "t": "সকালে মেশিন ভাঙো",
          "ok": false
        },
        {
          "t": "মেশিন ঢেকে দিও না",
          "ok": false
        }
      ],
      "why": "end of the day মানে দিন শেষে।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"সুই\" (ইংরেজিতে লিখুন)",
      "answers": [
        "needle"
      ],
      "show": "Needle",
      "why": "Needle = সুই।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "The thread keeps breaking.",
      "answers": [
        "the thread keeps breaking"
      ],
      "show": "The thread keeps breaking.",
      "why": "thread = সুতা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Please call the ___.",
      "answers": [
        "mechanic"
      ],
      "show": "mechanic",
      "why": "mechanic = মেকানিক।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "সুই ভেঙে গেছে। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Switch off the machine",
          "bn": "মেশিন বন্ধ করুন"
        },
        {
          "en": "Find all the broken pieces",
          "bn": "ভাঙা টুকরোগুলো খুঁজে নিন"
        },
        {
          "en": "Put in a new needle",
          "bn": "নতুন সুই লাগান"
        },
        {
          "en": "Test on a small piece of cloth",
          "bn": "ছোট কাপড়ে পরীক্ষা করুন"
        }
      ],
      "why": "ভাঙা সুইয়ের টুকরো চোখে বা কাপড়ে থেকে যেতে পারে। সুই চোখে উড়ে যেতে পারে (Hesperian)।"
    },
    {
      "ask": "মেশিন কাজ করছে না। কী করবেন?",
      "steps": [
        {
          "en": "Stop and switch off",
          "bn": "থামিয়ে বন্ধ করুন"
        },
        {
          "en": "Do not open it yourself",
          "bn": "নিজে খুলবেন না"
        },
        {
          "en": "Say: The machine is not working",
          "bn": "বলুন: মেশিন কাজ করছে না"
        },
        {
          "en": "Call the mechanic",
          "bn": "মেকানিক ডাকুন"
        }
      ],
      "why": "মেশিন নিজে মেরামত করবেন না।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "সুই ভেঙে গেছে, মেশিন চালু।",
      "options": [
        {
          "t": "I change it with the machine on. (চালু মেশিনেই বদলাই)",
          "ok": true
        },
        {
          "t": "I switch off first. (আগে বন্ধ করি)",
          "ok": false
        },
        {
          "t": "I find the pieces. (টুকরো খুঁজি)",
          "ok": false
        }
      ],
      "why": "চালু মেশিনে সুই বদলানো বিপজ্জনক।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "সুতা বারবার ছিঁড়ছে।",
      "options": [
        {
          "t": "I keep going. (চালিয়ে যাই)",
          "ok": true
        },
        {
          "t": "I tell the supervisor. (সুপারভাইজারকে জানাই)",
          "ok": false
        },
        {
          "t": "I call the mechanic. (মেকানিক ডাকি)",
          "ok": false
        }
      ],
      "why": "কারণ না খুঁজলে কাজ নষ্ট হয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ভাঙা সুইয়ের টুকরো মেঝেতে পড়েছে।",
      "options": [
        {
          "t": "I leave it. (ফেলে রাখি)",
          "ok": true
        },
        {
          "t": "I pick it up carefully. (সাবধানে তুলি)",
          "ok": false
        },
        {
          "t": "I put it in the box. (বাক্সে ফেলি)",
          "ok": false
        }
      ],
      "why": "মেঝের সুই পায়ে বিঁধতে পারে।"
    }
  ],
  "speak": [
    0,
    2,
    4
  ],
  "dialogue": [
    {
      "boss": "What is wrong with your machine?",
      "bn": "তোমার মেশিনে সমস্যা কী?",
      "choices": [
        {
          "stars": 3,
          "en": "The thread keeps breaking, sir. Please call the mechanic.",
          "reply": "Okay. I will call him.",
          "replyBn": "ঠিক আছে। আমি ডাকছি।",
          "tip": "দারুণ! সমস্যা ও অনুরোধ।"
        },
        {
          "stars": 2,
          "en": "It is bad.",
          "reply": "How?",
          "replyBn": "কীভাবে?",
          "tip": "সমস্যা বলুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Check it.",
          "replyBn": "দেখো।",
          "tip": "\"Thread breaking\" বলুন।"
        }
      ]
    },
    {
      "boss": "Where is the broken needle?",
      "bn": "ভাঙা সুইটা কোথায়?",
      "choices": [
        {
          "stars": 3,
          "en": "I have it here, sir. I found all the pieces.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! সব টুকরো পাওয়া গেছে।"
        },
        {
          "stars": 2,
          "en": "On the floor.",
          "reply": "Pick it up.",
          "replyBn": "তোলো।",
          "tip": "তুলে ফেলুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Look for it.",
          "replyBn": "খুঁজে দেখো।",
          "tip": "খুঁজে বের করুন।"
        }
      ]
    },
    {
      "boss": "Do you need anything?",
      "bn": "তোমার কি কিছু লাগবে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I need a new needle and a full bobbin.",
          "reply": "Take these.",
          "replyBn": "এগুলো নাও।",
          "tip": "দারুণ! স্পষ্ট চাওয়া।"
        },
        {
          "stars": 2,
          "en": "Some things.",
          "reply": "What?",
          "replyBn": "কী?",
          "tip": "নাম বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দরকার হলে চান।"
        }
      ]
    },
    {
      "boss": "Is your machine clean?",
      "bn": "তোমার মেশিন কি পরিষ্কার?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I switched it off and cleaned it.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! বন্ধ করে পরিষ্কার।"
        },
        {
          "stars": 2,
          "en": "Almost.",
          "reply": "Finish it.",
          "replyBn": "শেষ করো।",
          "tip": "কত সময় লাগবে বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Why not?",
          "replyBn": "কেন না?",
          "tip": "কারণ বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "সুই বদলানোর আগে মেশিন বন্ধ করা উচিত।",
      "a": true,
      "why": "চালু মেশিনে আঘাত লাগতে পারে।"
    },
    {
      "q": "Hesperian: সুই ভেঙে চোখে উড়ে যেতে পারে।",
      "a": true,
      "why": "সেলাই কর্মীর গাইড।"
    },
    {
      "q": "মেশিন নিজে খুলে মেরামত করা ভালো।",
      "a": false,
      "why": "মেকানিক ডাকুন।"
    },
    {
      "q": "\"Thread\" মানে সুতা।",
      "a": true,
      "why": "thread = সুতা।"
    },
    {
      "q": "ভাঙা সুইয়ের টুকরো মেঝেতে ফেলে রাখা যায়।",
      "a": false,
      "why": "তুলে বাক্সে ফেলুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "The needle is broken.",
        "bn": "সুই ভেঙে গেছে।"
      },
      {
        "en": "The thread keeps breaking.",
        "bn": "সুতা বারবার ছিঁড়ে যাচ্ছে।"
      },
      {
        "en": "Please call the mechanic.",
        "bn": "দয়া করে মেকানিক ডাকুন।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কারখানার নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Fabric, Parts & Operations",
    "id": "gar-fabric"
  }
};
