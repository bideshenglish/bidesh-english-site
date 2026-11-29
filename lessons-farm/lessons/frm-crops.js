window.LESSON = {
  "id": "frm-crops",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    4,
    6,
    8
  ],
  "ranks": [
    "নতুন কৃষিকর্মী",
    "দক্ষ কৃষিকর্মী",
    "ভরসার কৃষিকর্মী"
  ],
  "who": "কৃষিকর্মী",
  "title": "Crops, Planting & Watering",
  "titleBn": "ফসল, রোপণ ও সেচ",
  "scene": "বীজ, মাটি, সার, পানি। ফসলের কাজের শব্দ জানলে নির্দেশ ঠিকভাবে বুঝবেন।",
  "hook": {
    "en": "Plant the seeds in straight rows.",
    "bn": "বীজ সোজা সারিতে লাগাও।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "How deep should I plant the seeds?",
      "bn": "বীজ কত গভীরে লাগাব?",
      "pr": "হাউ ডিপ শুড আই প্ল্যান্ট দ্য সিডস?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How much water does it need?",
      "bn": "এতে কতটা পানি লাগে?",
      "pr": "হাউ মাচ ওয়াটার ডাজ ইট নিড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Which field should I work in?",
      "bn": "আমি কোন জমিতে কাজ করব?",
      "pr": "হুইচ ফিল্ড শুড আই ওয়ার্ক ইন?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I have finished this row.",
      "bn": "আমি এই সারি শেষ করেছি।",
      "pr": "আই হ্যাভ ফিনিশড দিস রো।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The soil is too dry.",
      "bn": "মাটি খুব শুকনো।",
      "pr": "দ্য সয়েল ইজ টু ড্রাই।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "There are many weeds here.",
      "bn": "এখানে অনেক আগাছা।",
      "pr": "দেয়ার আর মেনি উইডস হিয়ার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Plant the seeds in straight rows.",
      "bn": "বীজ সোজা সারিতে লাগাও।",
      "pr": "প্ল্যান্ট দ্য সিডস ইন স্ট্রেইট রোজ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Water the plants every morning.",
      "bn": "প্রতি সকালে গাছে পানি দাও।",
      "pr": "ওয়াটার দ্য প্ল্যান্টস এভরি মর্নিং।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Pull out the weeds.",
      "bn": "আগাছা তুলে ফেলো।",
      "pr": "পুল আউট দ্য উইডস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not step on the young plants.",
      "bn": "চারা গাছে পা দিও না।",
      "pr": "ডু নট স্টেপ অন দ্য ইয়াং প্ল্যান্টস।"
    }
  ],
  "traps": [
    {
      "title": "Seed, See, Sit",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Seed",
          "note": "বীজ",
          "say": "Seed"
        },
        {
          "en": "See",
          "note": "দেখা",
          "say": "See"
        },
        {
          "en": "Sit",
          "note": "বসা",
          "say": "Sit"
        }
      ],
      "tip": "\"Plant the seeds\" মানে বীজ লাগাও।"
    },
    {
      "title": "Row, Raw, Road",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Row",
          "note": "সারি",
          "say": "Row"
        },
        {
          "en": "Raw",
          "note": "কাঁচা",
          "say": "Raw"
        },
        {
          "en": "Road",
          "note": "রাস্তা",
          "say": "Road"
        }
      ],
      "tip": "\"in rows\" মানে সারি করে।"
    },
    {
      "title": "Soil, Soul, Soap",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Soil",
          "note": "মাটি",
          "say": "Soil"
        },
        {
          "en": "Soul",
          "note": "আত্মা",
          "say": "Soul"
        },
        {
          "en": "Soap",
          "note": "সাবান",
          "say": "Soap"
        }
      ],
      "tip": "\"dry soil\" মানে শুকনো মাটি।"
    }
  ],
  "listening": [
    {
      "say": "Plant the seeds in straight rows.",
      "options": [
        {
          "t": "বীজ সোজা সারিতে লাগাও",
          "ok": true
        },
        {
          "t": "বীজ ফেলে দাও",
          "ok": false
        },
        {
          "t": "বীজ খাও",
          "ok": false
        }
      ],
      "why": "plant মানে লাগানো। rows মানে সারি।"
    },
    {
      "say": "Water the plants every morning.",
      "options": [
        {
          "t": "প্রতি সকালে গাছে পানি দাও",
          "ok": true
        },
        {
          "t": "প্রতি রাতে গাছ কাটো",
          "ok": false
        },
        {
          "t": "গাছে পানি দিও না",
          "ok": false
        }
      ],
      "why": "water মানে পানি দেওয়া। every মানে প্রতি।"
    },
    {
      "say": "Pull out the weeds.",
      "options": [
        {
          "t": "আগাছা তুলে ফেলো",
          "ok": true
        },
        {
          "t": "ফসল তুলে ফেলো",
          "ok": false
        },
        {
          "t": "পানি ঢালো",
          "ok": false
        }
      ],
      "why": "weeds মানে আগাছা।"
    },
    {
      "say": "Do not step on the young plants.",
      "options": [
        {
          "t": "চারা গাছে পা দিও না",
          "ok": true
        },
        {
          "t": "চারা গাছে পা দাও",
          "ok": false
        },
        {
          "t": "গাছ কেটে ফেলো",
          "ok": false
        }
      ],
      "why": "young plants মানে চারা গাছ।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"বীজ\" (ইংরেজিতে লিখুন)",
      "answers": [
        "seed",
        "seeds"
      ],
      "show": "Seed",
      "why": "Seed = বীজ।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Pull out the weeds.",
      "answers": [
        "pull out the weeds"
      ],
      "show": "Pull out the weeds.",
      "why": "weeds = আগাছা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "The ___ is too dry.",
      "answers": [
        "soil"
      ],
      "show": "soil",
      "why": "soil = মাটি।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "নতুন জমিতে চাষের কাজ। কোন ক্রমে?",
      "steps": [
        {
          "en": "Clear the weeds",
          "bn": "আগাছা পরিষ্কার করুন"
        },
        {
          "en": "Prepare the soil",
          "bn": "মাটি তৈরি করুন"
        },
        {
          "en": "Plant the seeds in rows",
          "bn": "সারিতে বীজ লাগান"
        },
        {
          "en": "Water the plants",
          "bn": "পানি দিন"
        }
      ],
      "why": "সাধারণ ক্রম। আপনার খামারের নির্দেশ আলাদা হতে পারে।"
    },
    {
      "ask": "মাটি শুকনো লাগছে। কী করবেন?",
      "steps": [
        {
          "en": "Check the soil",
          "bn": "মাটি দেখুন"
        },
        {
          "en": "Tell the supervisor: The soil is too dry",
          "bn": "জানান: মাটি খুব শুকনো"
        },
        {
          "en": "Ask: How much water?",
          "bn": "জিজ্ঞেস করুন: কত পানি?"
        },
        {
          "en": "Water the plants",
          "bn": "পানি দিন"
        }
      ],
      "why": "বেশি পানি দিলেও ক্ষতি হয়। আগে জিজ্ঞেস করুন।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "চারা গাছের সারির মধ্য দিয়ে শর্টকাট।",
      "options": [
        {
          "t": "I walk through the plants. (গাছের মধ্য দিয়ে হাঁটি)",
          "ok": true
        },
        {
          "t": "I walk around. (ঘুরে যাই)",
          "ok": false
        },
        {
          "t": "I use the path. (পথ ধরে যাই)",
          "ok": false
        }
      ],
      "why": "চারা পায়ে মাড়ালে ফসল নষ্ট হয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "কতটা পানি দিতে হবে জানেন না।",
      "options": [
        {
          "t": "I pour a lot. (অনেক ঢালি)",
          "ok": true
        },
        {
          "t": "I ask the supervisor. (সুপারভাইজারকে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I check the soil. (মাটি দেখি)",
          "ok": false
        }
      ],
      "why": "বেশি বা কম, দুটোই ক্ষতি।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "আগাছা তোলার নির্দেশ, চারা আর আগাছা চিনতে পারছেন না।",
      "options": [
        {
          "t": "I pull everything. (সব তুলি)",
          "ok": true
        },
        {
          "t": "I ask: Which one is the weed? (কোনটা আগাছা জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I wait and ask. (থেমে জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "না চিনে তুললে ফসল নষ্ট হয়।"
    }
  ],
  "speak": [
    0,
    1,
    5
  ],
  "dialogue": [
    {
      "boss": "Plant the seeds here, in straight rows.",
      "bn": "বীজ এখানে সোজা সারিতে লাগাও।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. How deep should I plant them?",
          "reply": "Two centimetres.",
          "replyBn": "দুই সেন্টিমিটার।",
          "tip": "দারুণ! গভীরতা জিজ্ঞেস করলেন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Go.",
          "replyBn": "যাও।",
          "tip": "গভীরতাও জেনে নিন।"
        },
        {
          "stars": 1,
          "en": "I don't know how.",
          "reply": "I will show you.",
          "replyBn": "আমি দেখাব।",
          "tip": "\"Please show me\" বলুন।"
        }
      ]
    },
    {
      "boss": "Is the soil dry?",
      "bn": "মাটি কি শুকনো?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. The soil is too dry. Shall I water it?",
          "reply": "Yes. Do it.",
          "replyBn": "হ্যাঁ। করো।",
          "tip": "দারুণ! সমস্যা ও সমাধান।"
        },
        {
          "stars": 2,
          "en": "A little.",
          "reply": "Check again.",
          "replyBn": "আবার দেখো।",
          "tip": "স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Are you sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "দেখে বলুন।"
        }
      ]
    },
    {
      "boss": "Why did you step on the plants?",
      "bn": "গাছে পা দিলে কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. I will walk around next time.",
          "reply": "Be careful.",
          "replyBn": "সাবধান থেকো।",
          "tip": "দারুণ! স্বীকার ও প্রতিশ্রুতি।"
        },
        {
          "stars": 2,
          "en": "It was a mistake.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "\"Sorry\" বলুন।"
        },
        {
          "stars": 1,
          "en": "No space.",
          "reply": "Use the path.",
          "replyBn": "পথ ধরো।",
          "tip": "পথ ধরুন।"
        }
      ]
    },
    {
      "boss": "Have you finished the row?",
      "bn": "সারি কি শেষ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I have finished this row. Which row next?",
          "reply": "Row five.",
          "replyBn": "পাঁচ নম্বর সারি।",
          "tip": "দারুণ! পরের কাজ জিজ্ঞেস করলেন।"
        },
        {
          "stars": 2,
          "en": "Almost.",
          "reply": "Hurry.",
          "replyBn": "তাড়াতাড়ি।",
          "tip": "কত সময় বলুন।"
        },
        {
          "stars": 1,
          "en": "Tomorrow.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "আজই শেষ করুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "চারা গাছে পা দেওয়া ঠিক নয়।",
      "a": true,
      "why": "ফসল নষ্ট হয়।"
    },
    {
      "q": "কত পানি দিতে হবে না জানলে বেশি ঢালাই ভালো।",
      "a": false,
      "why": "সুপারভাইজারকে জিজ্ঞেস করুন।"
    },
    {
      "q": "\"Seed\" মানে বীজ।",
      "a": true,
      "why": "seed = বীজ।"
    },
    {
      "q": "\"Weeds\" মানে আগাছা।",
      "a": true,
      "why": "weeds = আগাছা।"
    },
    {
      "q": "চারা চিনতে না পারলে সব তুলে ফেলা উচিত।",
      "a": false,
      "why": "জিজ্ঞেস করুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "How deep should I plant the seeds?",
        "bn": "বীজ কত গভীরে লাগাব?"
      },
      {
        "en": "How much water does it need?",
        "bn": "এতে কতটা পানি লাগে?"
      },
      {
        "en": "Which field should I work in?",
        "bn": "আমি কোন জমিতে কাজ করব?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার খামারের নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Harvest, Picking & Packing",
    "id": "frm-harvest"
  }
};
