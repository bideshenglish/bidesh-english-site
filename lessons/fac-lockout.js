window.LESSON = {
  "id": "fac-lockout",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    5,
    6,
    7
  ],
  "ranks": [
    "নতুন অপারেটর",
    "দক্ষ অপারেটর",
    "ভরসার অপারেটর"
  ],
  "who": "মেশিন অপারেটর",
  "title": "Lockout/Tagout & Repairs",
  "titleBn": "লকআউট/ট্যাগআউট ও মেরামত",
  "scene": "মেরামতের সময় মেশিন হঠাৎ চালু হলে প্রাণ যেতে পারে। তাই তালা আর ট্যাগ। \"Locked out\" লেখা দেখলে কখনো চালু করবেন না।",
  "hook": {
    "en": "Do not start. The machine is locked out.",
    "bn": "চালু করো না। মেশিনে তালা দেওয়া।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Is the machine locked out?",
      "bn": "মেশিনে কি তালা দেওয়া?",
      "pr": "ইজ দ্য মেশিন লকড আউট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please do not start the machine.",
      "bn": "দয়া করে মেশিন চালু করবেন না।",
      "pr": "প্লিজ ডু নট স্টার্ট দ্য মেশিন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I am working on the machine.",
      "bn": "আমি মেশিনে কাজ করছি।",
      "pr": "আই অ্যাম ওয়ার্কিং অন দ্য মেশিন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Who put this lock here?",
      "bn": "এই তালা কে লাগিয়েছে?",
      "pr": "হু পুট দিস লক হিয়ার?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I am finished. Please remove the lock.",
      "bn": "আমার কাজ শেষ। দয়া করে তালা খুলুন।",
      "pr": "আই অ্যাম ফিনিশড। প্লিজ রিমুভ দ্য লক।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please teach me the lockout steps.",
      "bn": "দয়া করে আমাকে লকআউটের ধাপ শিখিয়ে দিন।",
      "pr": "প্লিজ টিচ মি দ্য লকআউট স্টেপস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not start. The machine is locked out.",
      "bn": "চালু করো না। মেশিনে তালা দেওয়া।",
      "pr": "ডু নট স্টার্ট। দ্য মেশিন ইজ লকড আউট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Never remove another person's lock.",
      "bn": "অন্যের তালা কখনো খুলবে না।",
      "pr": "নেভার রিমুভ অ্যানাদার পার্সনস লক।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Shut down the machine first.",
      "bn": "আগে মেশিন বন্ধ করো।",
      "pr": "শাট ডাউন দ্য মেশিন ফার্স্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Check that it cannot start.",
      "bn": "দেখো যেন চালু না হতে পারে।",
      "pr": "চেক দ্যাট ইট ক্যানট স্টার্ট।"
    }
  ],
  "traps": [
    {
      "title": "Lock, Look, Luck",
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
          "en": "Luck",
          "note": "ভাগ্য",
          "say": "Luck"
        }
      ],
      "tip": "\"Lock\" মানে তালা।"
    },
    {
      "title": "Tag, Tug, Bag",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Tag",
          "note": "ট্যাগ, লেবেল",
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
      "tip": "\"Tag\" মানে ট্যাগ বা সতর্ক লেবেল।"
    },
    {
      "title": "Shut down, Slow down, Sit down",
      "intro": "শুরুটা কাছাকাছি।",
      "items": [
        {
          "en": "Shut down",
          "note": "বন্ধ করা",
          "say": "Shut down"
        },
        {
          "en": "Slow down",
          "note": "গতি কমানো",
          "say": "Slow down"
        },
        {
          "en": "Sit down",
          "note": "বসা",
          "say": "Sit down"
        }
      ],
      "tip": "\"Shut down the machine\" মানে মেশিন বন্ধ করো।"
    }
  ],
  "listening": [
    {
      "say": "Do not start. The machine is locked out.",
      "options": [
        {
          "t": "চালু করো না। মেশিনে তালা দেওয়া",
          "ok": true
        },
        {
          "t": "চালু করো। তালা নেই",
          "ok": false
        },
        {
          "t": "মেশিন কিনে নাও",
          "ok": false
        }
      ],
      "why": "locked out মানে তালা দেওয়া।"
    },
    {
      "say": "Never remove another person's lock.",
      "options": [
        {
          "t": "অন্যের তালা কখনো খুলবে না",
          "ok": true
        },
        {
          "t": "অন্যের তালা খুলে দাও",
          "ok": false
        },
        {
          "t": "তালা ভেঙে ফেলো",
          "ok": false
        }
      ],
      "why": "another person's মানে অন্যের।"
    },
    {
      "say": "Shut down the machine first.",
      "options": [
        {
          "t": "আগে মেশিন বন্ধ করো",
          "ok": true
        },
        {
          "t": "আগে মেশিন চালু করো",
          "ok": false
        },
        {
          "t": "মেশিন ভাঙো",
          "ok": false
        }
      ],
      "why": "shut down মানে বন্ধ করা।"
    },
    {
      "say": "Check that it cannot start.",
      "options": [
        {
          "t": "দেখো যেন চালু না হতে পারে",
          "ok": true
        },
        {
          "t": "চালু করে দেখো",
          "ok": false
        },
        {
          "t": "মেশিন ফেলে যাও",
          "ok": false
        }
      ],
      "why": "cannot start মানে চালু হতে পারে না।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"তালা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "lock"
      ],
      "show": "Lock",
      "why": "Lock = তালা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Do not start. The machine is locked out.",
      "answers": [
        "do not start the machine is locked out"
      ],
      "show": "Do not start. The machine is locked out.",
      "why": "locked out = তালা দেওয়া।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Never ___ another person's lock.",
      "answers": [
        "remove"
      ],
      "show": "remove",
      "why": "remove = খোলা বা সরানো।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "OSHA-র ছয় ধাপ। মেরামতের আগে কোন ক্রমে?",
      "steps": [
        {
          "en": "Prepare and tell everyone",
          "bn": "প্রস্তুতি নিন ও সবাইকে জানান"
        },
        {
          "en": "Shut down and isolate the machine",
          "bn": "মেশিন বন্ধ ও শক্তির উৎস থেকে আলাদা করুন"
        },
        {
          "en": "Put on your lock and tag",
          "bn": "নিজের তালা ও ট্যাগ লাগান"
        },
        {
          "en": "Release stored energy, then check it cannot start",
          "bn": "জমে থাকা শক্তি ছেড়ে দিন, তারপর যাচাই করুন"
        }
      ],
      "why": "OSHA ধাপ: প্রস্তুতি, বন্ধ, আলাদা করা, তালা-ট্যাগ, শক্তি ছাড়া, যাচাই।"
    },
    {
      "ask": "মেরামত শেষ। তালা খুলবেন। কোন ক্রমে?",
      "steps": [
        {
          "en": "Check the machine",
          "bn": "মেশিন পরীক্ষা করুন"
        },
        {
          "en": "Tell everyone to stand safe",
          "bn": "সবাইকে নিরাপদ জায়গায় থাকতে বলুন"
        },
        {
          "en": "Remove your own lock",
          "bn": "শুধু নিজের তালা খুলুন"
        },
        {
          "en": "Start the machine",
          "bn": "মেশিন চালু করুন"
        }
      ],
      "why": "OSHA: তালা খোলার আগে পরীক্ষা ও সবাইকে জানাতে হয়।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "মেশিনে তালা ও ট্যাগ ঝুলছে, কাজ তাড়া আছে।",
      "options": [
        {
          "t": "I remove the lock and start. (তালা খুলে চালু করি)",
          "ok": true
        },
        {
          "t": "I wait. (অপেক্ষা করি)",
          "ok": false
        },
        {
          "t": "I ask the leader. (লিডারকে জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "অন্যের তালা খুলবেন না। কেউ মেশিনে কাজ করছে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "মেরামত করবেন, শুধু সুইচ বন্ধ করেছেন।",
      "options": [
        {
          "t": "I start work now. (এখনই কাজ শুরু)",
          "ok": true
        },
        {
          "t": "I lock out the machine first. (আগে তালা দিই)",
          "ok": false
        },
        {
          "t": "I check it cannot start. (দেখি চালু হয় কি না)",
          "ok": false
        }
      ],
      "why": "শুধু সুইচ যথেষ্ট নয়। তালা দিন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "মেরামতের পর মেশিনের পাশে সহকর্মী আছে।",
      "options": [
        {
          "t": "I start the machine. (চালু করি)",
          "ok": true
        },
        {
          "t": "I tell everyone to stand back. (সরতে বলি)",
          "ok": false
        },
        {
          "t": "I check first. (আগে দেখি)",
          "ok": false
        }
      ],
      "why": "চালুর আগে সবাইকে জানান।"
    }
  ],
  "speak": [
    0,
    1,
    6
  ],
  "dialogue": [
    {
      "boss": "Why is there a lock on this machine?",
      "bn": "এই মেশিনে তালা কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "Someone is repairing it, sir. I will not start it.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! কারণ বুঝে বললেন।"
        },
        {
          "stars": 2,
          "en": "I don't know.",
          "reply": "It is a lockout.",
          "replyBn": "এটা লকআউট।",
          "tip": "জিজ্ঞেস করুন।"
        },
        {
          "stars": 1,
          "en": "I want to use it.",
          "reply": "No. Never.",
          "replyBn": "না। কখনো না।",
          "tip": "তালা দেওয়া মেশিন চালাবেন না।"
        }
      ]
    },
    {
      "boss": "Can you remove this lock?",
      "bn": "তুমি কি এই তালা খুলতে পারো?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. Only the person who put it can remove it.",
          "reply": "Correct.",
          "replyBn": "ঠিক।",
          "tip": "দারুণ! নিয়ম জানেন।"
        },
        {
          "stars": 2,
          "en": "Maybe.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "\"Maybe\" নয়।"
        },
        {
          "stars": 1,
          "en": "Yes.",
          "reply": "No! Never.",
          "replyBn": "না! কখনো না।",
          "tip": "অন্যের তালা খুলবেন না।"
        }
      ]
    },
    {
      "boss": "Do you know the lockout steps?",
      "bn": "লকআউটের ধাপ জানো?",
      "choices": [
        {
          "stars": 3,
          "en": "Not fully, sir. Please teach me.",
          "reply": "Okay. Come.",
          "replyBn": "ঠিক আছে। এসো।",
          "tip": "দারুণ! সৎ উত্তর।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Tell me.",
          "replyBn": "বলো।",
          "tip": "না জানলে \"yes\" বলবেন না।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Learn now.",
          "replyBn": "এখন শেখো।",
          "tip": "\"Please teach me\" বলুন।"
        }
      ]
    },
    {
      "boss": "I have finished the repair.",
      "bn": "আমি মেরামত শেষ করেছি।",
      "choices": [
        {
          "stars": 3,
          "en": "Thank you, sir. I will stand back. Please check the machine.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! নিরাপদ জায়গায় সরলেন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Stand back.",
          "replyBn": "সরো।",
          "tip": "নিজেও সরুন।"
        },
        {
          "stars": 1,
          "en": "Start now.",
          "reply": "Wait.",
          "replyBn": "অপেক্ষা করো।",
          "tip": "আগে পরীক্ষা হোক।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "OSHA: মেরামতের আগে মেশিন শক্তির উৎস থেকে আলাদা করতে হয়।",
      "a": true,
      "why": "লকআউট/ট্যাগআউট।"
    },
    {
      "q": "অন্যের তালা সুবিধামতো খুলে দেওয়া যায়।",
      "a": false,
      "why": "শুধু যে তালা লাগিয়েছে সে খুলবে।"
    },
    {
      "q": "শুধু সুইচ বন্ধ করাই মেরামতের জন্য যথেষ্ট।",
      "a": false,
      "why": "তালা ও যাচাই দরকার।"
    },
    {
      "q": "\"Lock\" মানে তালা।",
      "a": true,
      "why": "lock = তালা।"
    },
    {
      "q": "OSHA-র ধাপে শেষে যাচাই করা হয় যে মেশিন চালু হতে পারে না।",
      "a": true,
      "why": "ষষ্ঠ ধাপ: যাচাই।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Is the machine locked out?",
        "bn": "মেশিনে কি তালা দেওয়া?"
      },
      {
        "en": "Please do not start the machine.",
        "bn": "দয়া করে মেশিন চালু করবেন না।"
      },
      {
        "en": "Please teach me the lockout steps.",
        "bn": "দয়া করে আমাকে লকআউটের ধাপ শিখিয়ে দিন।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কারখানার লিখিত লকআউট নিয়ম ও প্রশিক্ষণ সবার আগে।"
  },
  "next": {
    "title": "Noise, Eyes & Safety Gear",
    "id": "fac-ppe"
  }
};
