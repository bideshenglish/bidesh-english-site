window.LESSON = {
  "id": "cln-wetfloor",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    5,
    6,
    8
  ],
  "ranks": [
    "নতুন ক্লিনার",
    "দক্ষ ক্লিনার",
    "ভরসার ক্লিনার"
  ],
  "who": "ক্লিনার",
  "title": "Wet Floors & Safe Cleaning",
  "titleBn": "ভেজা মেঝে ও নিরাপদ পরিষ্কার",
  "scene": "ভেজা মেঝেতে পিছলে পড়া সবচেয়ে সাধারণ দুর্ঘটনা। সাইন লাগানো আর সতর্ক করা শিখুন।",
  "hook": {
    "en": "Careful! The floor is wet.",
    "bn": "সাবধান! মেঝে ভেজা।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Careful! The floor is wet.",
      "bn": "সাবধান! মেঝে ভেজা।",
      "pr": "কেয়ারফুল! দ্য ফ্লোর ইজ ওয়েট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please walk slowly.",
      "bn": "দয়া করে ধীরে হাঁটুন।",
      "pr": "প্লিজ ওয়াক স্লোলি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please use the other way.",
      "bn": "দয়া করে অন্য পথে যান।",
      "pr": "প্লিজ ইউজ দ্য আদার ওয়ে।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "It will be dry in ten minutes.",
      "bn": "দশ মিনিটে শুকিয়ে যাবে।",
      "pr": "ইট উইল বি ড্রাই ইন টেন মিনিটস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "There is water on the floor.",
      "bn": "মেঝেতে পানি আছে।",
      "pr": "দেয়ার ইজ ওয়াটার অন দ্য ফ্লোর।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need a wet floor sign.",
      "bn": "আমার একটা ওয়েট ফ্লোর সাইন লাগবে।",
      "pr": "আই নিড আ ওয়েট ফ্লোর সাইন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the wet floor sign here.",
      "bn": "এখানে ওয়েট ফ্লোর সাইন রাখো।",
      "pr": "পুট দ্য ওয়েট ফ্লোর সাইন হিয়ার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Clean up the spill now.",
      "bn": "ছড়িয়ে পড়া তরল এখনই মোছো।",
      "pr": "ক্লিন আপ দ্য স্পিল নাউ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Dry the floor.",
      "bn": "মেঝে শুকিয়ে ফেলো।",
      "pr": "ড্রাই দ্য ফ্লোর।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not leave the cart in the walkway.",
      "bn": "ট্রলি হাঁটার পথে রেখো না।",
      "pr": "ডু নট লিভ দ্য কার্ট ইন দ্য ওয়াকওয়ে।"
    }
  ],
  "traps": [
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
      "tip": "\"The floor is wet\" মানে মেঝে ভেজা।"
    },
    {
      "title": "Slip, Sleep, Slap",
      "intro": "শুরুর শব্দ এক।",
      "items": [
        {
          "en": "Slip",
          "note": "পিছলে যাওয়া",
          "say": "Slip"
        },
        {
          "en": "Sleep",
          "note": "ঘুম",
          "say": "Sleep"
        },
        {
          "en": "Slap",
          "note": "চড়",
          "say": "Slap"
        }
      ],
      "tip": "\"Slip\" মানে পিছলে পড়া। ভেজা মেঝেতে এটাই ঝুঁকি।"
    },
    {
      "title": "Floor, Flower, Flour",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Floor",
          "note": "মেঝে",
          "say": "Floor"
        },
        {
          "en": "Flower",
          "note": "ফুল",
          "say": "Flower"
        },
        {
          "en": "Flour",
          "note": "ময়দা",
          "say": "Flour"
        }
      ],
      "tip": "\"Clean the floor\" মানে মেঝে পরিষ্কার করুন।"
    }
  ],
  "listening": [
    {
      "say": "Put the wet floor sign here.",
      "options": [
        {
          "t": "এখানে ওয়েট ফ্লোর সাইন রাখো",
          "ok": true
        },
        {
          "t": "সাইন ফেলে দাও",
          "ok": false
        },
        {
          "t": "সাইন সরিয়ে নাও",
          "ok": false
        }
      ],
      "why": "sign মানে সাইন। here মানে এখানে।"
    },
    {
      "say": "Clean up the spill now.",
      "options": [
        {
          "t": "ছড়িয়ে পড়া তরল এখনই মোছো",
          "ok": true
        },
        {
          "t": "কাল মুছো",
          "ok": false
        },
        {
          "t": "তরল আরও ঢালো",
          "ok": false
        }
      ],
      "why": "spill মানে ছড়িয়ে পড়া তরল।"
    },
    {
      "say": "Dry the floor.",
      "options": [
        {
          "t": "মেঝে শুকিয়ে ফেলো",
          "ok": true
        },
        {
          "t": "মেঝে ভিজিয়ে দাও",
          "ok": false
        },
        {
          "t": "মেঝে ধুয়ে দাও",
          "ok": false
        }
      ],
      "why": "dry মানে শুকানো।"
    },
    {
      "say": "Do not leave the cart in the walkway.",
      "options": [
        {
          "t": "ট্রলি হাঁটার পথে রেখো না",
          "ok": true
        },
        {
          "t": "ট্রলি হাঁটার পথে রাখো",
          "ok": false
        },
        {
          "t": "ট্রলি ফেলে দাও",
          "ok": false
        }
      ],
      "why": "walkway মানে হাঁটার পথ।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ভেজা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "wet"
      ],
      "show": "Wet",
      "why": "Wet = ভেজা। Wait লিখলে হবে অপেক্ষা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Careful! The floor is wet.",
      "answers": [
        "careful the floor is wet"
      ],
      "show": "Careful! The floor is wet.",
      "why": "careful = সাবধান।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Put the wet floor ___ here.",
      "answers": [
        "sign"
      ],
      "show": "sign",
      "why": "sign = সাইন। Put the wet floor sign here.",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "মেঝে মুছবেন। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Put the wet floor sign",
          "bn": "ওয়েট ফ্লোর সাইন রাখুন"
        },
        {
          "en": "Mop the floor",
          "bn": "মেঝে মুছুন"
        },
        {
          "en": "Dry the floor if needed",
          "bn": "দরকারে শুকিয়ে নিন"
        },
        {
          "en": "Take the sign away after it is dry",
          "bn": "শুকালে সাইন সরান"
        }
      ],
      "why": "সাইন আগে রাখুন। শুকিয়ে যাওয়ার আগে সাইন সরাবেন না।"
    },
    {
      "ask": "কেউ জুস ফেলে দিয়েছে। কী করবেন?",
      "steps": [
        {
          "en": "Stop people from walking there",
          "bn": "ওখানে হাঁটতে বারণ করুন"
        },
        {
          "en": "Put a sign",
          "bn": "সাইন রাখুন"
        },
        {
          "en": "Clean up the spill",
          "bn": "মুছে ফেলুন"
        },
        {
          "en": "Dry it and remove the sign",
          "bn": "শুকিয়ে সাইন সরান"
        }
      ],
      "why": "তাড়াতাড়ি মুছুন, কিন্তু আগে সতর্ক করুন।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "মেঝে মুছেছেন, লোক হেঁটে যাচ্ছে।",
      "options": [
        {
          "t": "I leave without a sign. (সাইন ছাড়া চলে যাই)",
          "ok": true
        },
        {
          "t": "I put a wet floor sign. (সাইন রাখি)",
          "ok": false
        },
        {
          "t": "I say: Careful! (সাবধান বলি)",
          "ok": false
        }
      ],
      "why": "সাইন না রাখলে কেউ পিছলে পড়তে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ট্রলি দিয়ে পথ আটকে গেছে।",
      "options": [
        {
          "t": "I leave it there. (ওখানেই রাখি)",
          "ok": true
        },
        {
          "t": "I move it to the side. (পাশে সরাই)",
          "ok": false
        },
        {
          "t": "I park it near the wall. (দেয়ালের ধারে রাখি)",
          "ok": false
        }
      ],
      "why": "পথে ট্রলি থাকলে লোক হোঁচট খেতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "মেঝে ভেজা, একজন দৌড়াচ্ছে।",
      "options": [
        {
          "t": "I say nothing. (কিছু বলি না)",
          "ok": true
        },
        {
          "t": "I say: Please walk slowly. (ধীরে হাঁটতে বলি)",
          "ok": false
        },
        {
          "t": "I say: Careful! (সাবধান বলি)",
          "ok": false
        }
      ],
      "why": "সতর্ক করা আপনার কাজের অংশ।"
    }
  ],
  "speak": [
    0,
    1,
    5
  ],
  "dialogue": [
    {
      "boss": "Why is there water on the floor?",
      "bn": "মেঝেতে পানি কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. I am cleaning. I will put a sign and dry it now.",
          "reply": "Okay. Be quick.",
          "replyBn": "ঠিক আছে। তাড়াতাড়ি করো।",
          "tip": "দারুণ! কারণ আর সমাধান।"
        },
        {
          "stars": 2,
          "en": "Someone spilled it.",
          "reply": "Clean it.",
          "replyBn": "মুছো।",
          "tip": "কারণ বলার সাথে মুছে ফেলুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Clean it now.",
          "replyBn": "এখনই মুছো।",
          "tip": "না জানলেও মোছাটা আপনারই কাজ।"
        }
      ]
    },
    {
      "boss": "Where is the wet floor sign?",
      "bn": "ওয়েট ফ্লোর সাইন কোথায়?",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. I will put it now.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! সঙ্গে সঙ্গে কাজ।"
        },
        {
          "stars": 2,
          "en": "In the store.",
          "reply": "Bring it.",
          "replyBn": "নিয়ে এসো।",
          "tip": "বলার সাথে নিয়ে আসুন।"
        },
        {
          "stars": 1,
          "en": "No sign.",
          "reply": "Get one now.",
          "replyBn": "এখনই একটা আনো।",
          "tip": "না থাকলে চেয়ে নিন।"
        }
      ]
    },
    {
      "boss": "Can I walk here?",
      "bn": "আমি কি এখানে হাঁটতে পারি?",
      "choices": [
        {
          "stars": 3,
          "en": "Please wait, sir. The floor is wet. It will be dry in ten minutes.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! ভদ্র আর স্পষ্ট।"
        },
        {
          "stars": 2,
          "en": "No.",
          "reply": "Why?",
          "replyBn": "কেন?",
          "tip": "কারণ বলুন: \"The floor is wet.\""
        },
        {
          "stars": 1,
          "en": "Yes yes.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "ভেজা মেঝেতে \"yes\" বলবেন না।"
        }
      ]
    },
    {
      "boss": "Someone fell down!",
      "bn": "কেউ পড়ে গেছে!",
      "choices": [
        {
          "stars": 3,
          "en": "Is anyone hurt? I will call my supervisor now.",
          "reply": "Yes. Call quickly.",
          "replyBn": "হ্যাঁ। তাড়াতাড়ি ডাকো।",
          "tip": "দারুণ! আগে মানুষ, তারপর রিপোর্ট।"
        },
        {
          "stars": 2,
          "en": "Not my fault.",
          "reply": "Call help!",
          "replyBn": "সাহায্য ডাকো!",
          "tip": "দোষ নয়, আগে সাহায্য ডাকুন।"
        },
        {
          "stars": 1,
          "en": "I did not see.",
          "reply": "Call help!",
          "replyBn": "সাহায্য ডাকো!",
          "tip": "দেখেননি তো কী, সাহায্য ডাকুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "মেঝে মোছার পর সাইন রাখা উচিত।",
      "a": true,
      "why": "ভেজা মেঝেতে পিছলে পড়ার ঝুঁকি থাকে।"
    },
    {
      "q": "শুকিয়ে যাওয়ার আগেই সাইন সরিয়ে ফেলা ভালো।",
      "a": false,
      "why": "শুকানোর পর সাইন সরান।"
    },
    {
      "q": "\"Wet\" মানে ভেজা।",
      "a": true,
      "why": "wet = ভেজা। wait = অপেক্ষা।"
    },
    {
      "q": "ট্রলি হাঁটার পথে রাখলে সমস্যা নেই।",
      "a": false,
      "why": "পথে বাধা থাকলে লোক হোঁচট খেতে পারে।"
    },
    {
      "q": "কেউ পড়ে গেলে আগে সাহায্য ডাকা উচিত।",
      "a": true,
      "why": "মানুষের নিরাপত্তা আগে।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Careful! The floor is wet.",
        "bn": "সাবধান! মেঝে ভেজা।"
      },
      {
        "en": "Please walk slowly.",
        "bn": "দয়া করে ধীরে হাঁটুন।"
      },
      {
        "en": "I need a wet floor sign.",
        "bn": "আমার একটা ওয়েট ফ্লোর সাইন লাগবে।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কোম্পানির নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Cleaning Rooms & Bathrooms",
    "id": "cln-rooms"
  }
};
