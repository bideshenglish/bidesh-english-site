window.LESSON = {
  "id": "sf-place",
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
    "নতুন স্টিল ফিক্সার",
    "দক্ষ স্টিল ফিক্সার",
    "ভরসার স্টিল ফিক্সার"
  ],
  "who": "স্টিল ফিক্সার",
  "title": "Placing, Tying, Chairs & Mesh",
  "titleBn": "রড বসানো, বাঁধা, চেয়ার ও জাল",
  "scene": "O*NET: ফর্মে রড বসানো, নকশা অনুযায়ী ফাঁক রেখে তার দিয়ে বাঁধা, ফ্লোরে রডের নিচে ব্লক দেওয়া, তারের জাল কেটে বসানো।",
  "hook": {
    "en": "Place the bars. Tie every crossing.",
    "bn": "রড বসাও। প্রতিটা কাটাকাটিতে বাঁধো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Where do these bars go?",
      "bn": "এই রডগুলো কোথায় বসবে?",
      "pr": "হোয়ার ডু দিজ বারস গো?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will tie the crossings.",
      "bn": "আমি কাটাকাটির জায়গাগুলো বাঁধব।",
      "pr": "আই উইল টাই দ্য ক্রসিংস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is the bar loose?",
      "bn": "রড কি ঢিলা?",
      "pr": "ইজ দ্য বার লুস?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "We need more blocks under the bars.",
      "bn": "রডের নিচে আরও ব্লক লাগবে।",
      "pr": "উই নিড মোর ব্লকস আন্ডার দ্য বারস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where does the mesh go?",
      "bn": "জাল কোথায় বসবে?",
      "pr": "হোয়ার ডাজ দ্য মেশ গো?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The spacing is wrong here.",
      "bn": "এখানে ফাঁক ভুল।",
      "pr": "দ্য স্পেইসিং ইজ রং হিয়ার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Place the bars on the blocks.",
      "bn": "রডগুলো ব্লকের ওপর বসাও।",
      "pr": "প্লেস দ্য বারস অন দ্য ব্লকস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tie every crossing tight.",
      "bn": "প্রতিটা কাটাকাটি শক্ত করে বাঁধো।",
      "pr": "টাই এভরি ক্রসিং টাইট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Keep the bars off the deck.",
      "bn": "রড মেঝে থেকে উঁচুতে রাখো।",
      "pr": "কিপ দ্য বারস অফ দ্য ডেক।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Cut the mesh to fit.",
      "bn": "জাল মাপমতো কাটো।",
      "pr": "কাট দ্য মেশ টু ফিট।"
    }
  ],
  "traps": [
    {
      "title": "Tie, Tea, Tight",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Tie",
          "note": "বাঁধা",
          "say": "Tie"
        },
        {
          "en": "Tea",
          "note": "চা",
          "say": "Tea"
        },
        {
          "en": "Tight",
          "note": "শক্ত",
          "say": "Tight"
        }
      ],
      "tip": "\"tie\" মানে বাঁধা।"
    },
    {
      "title": "Mesh, Mess, Mash",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Mesh",
          "note": "রডের জাল",
          "say": "Mesh"
        },
        {
          "en": "Mess",
          "note": "অগোছালো অবস্থা",
          "say": "Mess"
        },
        {
          "en": "Mash",
          "note": "থেঁতো করা",
          "say": "Mash"
        }
      ],
      "tip": "\"mesh\" মানে জাল।"
    },
    {
      "title": "Block, Black, Lock",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Block",
          "note": "ব্লক",
          "say": "Block"
        },
        {
          "en": "Black",
          "note": "কালো",
          "say": "Black"
        },
        {
          "en": "Lock",
          "note": "তালা",
          "say": "Lock"
        }
      ],
      "tip": "\"a block\" মানে রড তুলে রাখার ব্লক।"
    }
  ],
  "listening": [
    {
      "say": "Place the bars on the blocks.",
      "options": [
        {
          "t": "রডগুলো ব্লকের ওপর বসাও",
          "ok": true
        },
        {
          "t": "রড মাটিতে ফেলো",
          "ok": false
        },
        {
          "t": "ব্লক সরাও",
          "ok": false
        }
      ],
      "why": "on মানে ওপরে।"
    },
    {
      "say": "Tie every crossing tight.",
      "options": [
        {
          "t": "প্রতিটা কাটাকাটি শক্ত করে বাঁধো",
          "ok": true
        },
        {
          "t": "ঢিলা করে বাঁধো",
          "ok": false
        },
        {
          "t": "কিছু বাঁধো না",
          "ok": false
        }
      ],
      "why": "every মানে প্রতিটা।"
    },
    {
      "say": "Keep the bars off the deck.",
      "options": [
        {
          "t": "রড মেঝে থেকে উঁচুতে রাখো",
          "ok": true
        },
        {
          "t": "রড মেঝেতে ফেলো",
          "ok": false
        },
        {
          "t": "রড ছুঁড়ো",
          "ok": false
        }
      ],
      "why": "off মানে থেকে দূরে।"
    },
    {
      "say": "Cut the mesh to fit.",
      "options": [
        {
          "t": "জাল মাপমতো কাটো",
          "ok": true
        },
        {
          "t": "জাল ফেলে দাও",
          "ok": false
        },
        {
          "t": "জাল লুকাও",
          "ok": false
        }
      ],
      "why": "fit মানে মাপমতো।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"জাল\" (ইংরেজিতে লিখুন)",
      "answers": [
        "mesh"
      ],
      "show": "Mesh",
      "why": "Mesh = জাল।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Tie every crossing tight.",
      "answers": [
        "tie every crossing tight"
      ],
      "show": "Tie every crossing tight.",
      "why": "tight = শক্ত।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Place the bars on the ___.",
      "answers": [
        "blocks"
      ],
      "show": "blocks",
      "why": "blocks = ব্লক।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "রড বসানোর ধাপ কোন ক্রমে?",
      "steps": [
        {
          "en": "Check the drawing",
          "bn": "নকশা দেখুন"
        },
        {
          "en": "Put blocks down",
          "bn": "ব্লক রাখুন"
        },
        {
          "en": "Place the bars",
          "bn": "রড বসান"
        },
        {
          "en": "Tie the crossings",
          "bn": "কাটাকাটি বাঁধুন"
        }
      ],
      "why": "O*NET: ফাঁক রেখে রড বসিয়ে বাঁধা কাজের অংশ।"
    },
    {
      "ask": "একটা রড ঢিলা। কী করবেন?",
      "steps": [
        {
          "en": "Find it",
          "bn": "খুঁজুন"
        },
        {
          "en": "Tie it tight",
          "bn": "শক্ত করে বাঁধুন"
        },
        {
          "en": "Check the spacing",
          "bn": "ফাঁক দেখুন"
        },
        {
          "en": "Tell the foreman if needed",
          "bn": "দরকারে ফোরম্যানকে জানান"
        }
      ],
      "why": "ঢিলা রড সরে যেতে পারে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "ব্লক কম, রড মেঝেতে ঠেকছে।",
      "options": [
        {
          "t": "I leave it. (রেখে দিই)",
          "ok": true
        },
        {
          "t": "I get blocks. (ব্লক আনি)",
          "ok": false
        },
        {
          "t": "I tell the foreman. (জানাই)",
          "ok": false
        }
      ],
      "why": "O*NET: রডের নিচে ব্লক দিতে হয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "কিছু কাটাকাটি বাঁধা হয়নি।",
      "options": [
        {
          "t": "I skip them. (বাদ দিই)",
          "ok": true
        },
        {
          "t": "I tie them. (বাঁধি)",
          "ok": false
        },
        {
          "t": "I check all. (সব দেখি)",
          "ok": false
        }
      ],
      "why": "না বাঁধলে রড সরে যায়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "জাল বড়, মাপে মিলছে না।",
      "options": [
        {
          "t": "I force it. (জোর করি)",
          "ok": true
        },
        {
          "t": "I cut it to fit. (কেটে মেলাই)",
          "ok": false
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "O*NET: জাল কেটে বসানো হয়।"
    }
  ],
  "speak": [
    1,
    3,
    5
  ],
  "dialogue": [
    {
      "boss": "Is everything tied?",
      "bn": "সব কি বাঁধা?",
      "choices": [
        {
          "stars": 3,
          "en": "Not yet, sir. Two places are left. I will tie them now.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I think so.",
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
      "boss": "Why are the bars on the floor?",
      "bn": "রড মেঝেতে কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "We need more blocks, sir. I will get them.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "No blocks.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Not me.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Does the mesh fit?",
      "bn": "জাল কি মাপে মিলছে?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. I will cut it to fit.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Almost.",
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
      "boss": "Is the spacing right?",
      "bn": "ফাঁক কি ঠিক?",
      "choices": [
        {
          "stars": 3,
          "en": "One place is wrong, sir. I will fix it.",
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
    }
  ],
  "quiz": [
    {
      "q": "রড মেঝেতে ঠেকিয়ে রাখা ঠিক।",
      "a": false,
      "why": "ব্লকের ওপর রাখুন।"
    },
    {
      "q": "\"Tie\" মানে বাঁধা।",
      "a": true,
      "why": "tie।"
    },
    {
      "q": "O*NET: রডের নিচে ব্লক দেওয়া স্টিল ফিক্সারের কাজ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "ঢিলা রড শক্ত করে বাঁধা উচিত।",
      "a": true,
      "why": "সরে যাওয়া ঠেকায়।"
    },
    {
      "q": "SafeWork SA: বারবার বাঁধায় শরীরে চাপ পড়ে।",
      "a": true,
      "why": "সূত্র: SafeWork SA।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Where do these bars go?",
        "bn": "এই রডগুলো কোথায় বসবে?"
      },
      {
        "en": "We need more blocks under the bars.",
        "bn": "রডের নিচে আরও ব্লক লাগবে।"
      },
      {
        "en": "The spacing is wrong here.",
        "bn": "এখানে ফাঁক ভুল।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Sharp Ends, Caps & Walking on Rebar",
    "id": "sf-spike"
  }
};
