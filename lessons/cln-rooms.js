window.LESSON = {
  "id": "cln-rooms",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    4,
    6,
    9
  ],
  "ranks": [
    "নতুন ক্লিনার",
    "দক্ষ ক্লিনার",
    "ভরসার ক্লিনার"
  ],
  "who": "ক্লিনার",
  "title": "Cleaning Rooms & Bathrooms",
  "titleBn": "ঘর ও বাথরুম পরিষ্কার",
  "scene": "কোন ঘরে কী কাজ, সেটা ইংরেজিতে জানলে সুপারভাইজারের তালিকা সহজে বুঝবেন।",
  "hook": {
    "en": "Clean the bathroom, then the bedroom.",
    "bn": "আগে বাথরুম, তারপর শোবার ঘর পরিষ্কার করো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Which room should I clean first?",
      "bn": "কোন ঘর আগে পরিষ্কার করব?",
      "pr": "হুইচ রুম শুড আই ক্লিন ফার্স্ট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I have cleaned the bathroom.",
      "bn": "আমি বাথরুম পরিষ্কার করেছি।",
      "pr": "আই হ্যাভ ক্লিন্ড দ্য বাথরুম।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The toilet needs more cleaning.",
      "bn": "টয়লেট আরও পরিষ্কার করতে হবে।",
      "pr": "দ্য টয়লেট নিডস মোর ক্লিনিং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can I start with the kitchen?",
      "bn": "রান্নাঘর দিয়ে শুরু করব?",
      "pr": "ক্যান আই স্টার্ট উইথ দ্য কিচেন?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need more towels and soap.",
      "bn": "আমার আরও তোয়ালে আর সাবান লাগবে।",
      "pr": "আই নিড মোর টাওয়েলস অ্যান্ড সোপ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is this room finished?",
      "bn": "এই ঘর কি শেষ?",
      "pr": "ইজ দিস রুম ফিনিশড?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Clean the bathroom, then the bedroom.",
      "bn": "আগে বাথরুম, তারপর শোবার ঘর পরিষ্কার করো।",
      "pr": "ক্লিন দ্য বাথরুম, দেন দ্য বেডরুম।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wipe the table and the windows.",
      "bn": "টেবিল আর জানালা মোছো।",
      "pr": "ওয়াইপ দ্য টেবল অ্যান্ড দ্য উইন্ডোজ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Change the sheets.",
      "bn": "বিছানার চাদর বদলাও।",
      "pr": "চেঞ্জ দ্য শিটস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Sweep and mop the floor.",
      "bn": "মেঝে ঝাড়ু দাও আর মোছো।",
      "pr": "সুইপ অ্যান্ড মপ দ্য ফ্লোর।"
    }
  ],
  "traps": [
    {
      "title": "Sweep, Sleep, Sheep",
      "intro": "শুরুর শব্দ কাছাকাছি।",
      "items": [
        {
          "en": "Sweep",
          "note": "ঝাড়ু দেওয়া",
          "say": "Sweep"
        },
        {
          "en": "Sleep",
          "note": "ঘুমানো",
          "say": "Sleep"
        },
        {
          "en": "Sheep",
          "note": "ভেড়া",
          "say": "Sheep"
        }
      ],
      "tip": "\"Sweep the floor\" মানে মেঝে ঝাড়ু দাও।"
    },
    {
      "title": "Wipe, Wife, Wipes",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Wipe",
          "note": "মোছা",
          "say": "Wipe"
        },
        {
          "en": "Wife",
          "note": "স্ত্রী",
          "say": "Wife"
        },
        {
          "en": "Wipes",
          "note": "ভেজা টিস্যু",
          "say": "Wipes"
        }
      ],
      "tip": "\"Wipe the table\" মানে টেবিল মোছো।"
    },
    {
      "title": "Sheet, Seat, Shed",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Sheet",
          "note": "বিছানার চাদর",
          "say": "Sheet"
        },
        {
          "en": "Seat",
          "note": "বসার জায়গা",
          "say": "Seat"
        },
        {
          "en": "Shed",
          "note": "চালাঘর",
          "say": "Shed"
        }
      ],
      "tip": "\"Change the sheets\" মানে চাদর বদলাও।"
    }
  ],
  "listening": [
    {
      "say": "Clean the bathroom, then the bedroom.",
      "options": [
        {
          "t": "আগে বাথরুম, তারপর শোবার ঘর পরিষ্কার করো",
          "ok": true
        },
        {
          "t": "আগে শোবার ঘর, তারপর রান্নাঘর",
          "ok": false
        },
        {
          "t": "বাথরুম বন্ধ করো",
          "ok": false
        }
      ],
      "why": "then মানে তারপর। bathroom মানে বাথরুম।"
    },
    {
      "say": "Wipe the table and the windows.",
      "options": [
        {
          "t": "টেবিল আর জানালা মোছো",
          "ok": true
        },
        {
          "t": "টেবিল সরাও",
          "ok": false
        },
        {
          "t": "জানালা বন্ধ করো",
          "ok": false
        }
      ],
      "why": "wipe মানে মোছা।"
    },
    {
      "say": "Change the sheets.",
      "options": [
        {
          "t": "বিছানার চাদর বদলাও",
          "ok": true
        },
        {
          "t": "বিছানা সরাও",
          "ok": false
        },
        {
          "t": "চাদর ফেলে দাও",
          "ok": false
        }
      ],
      "why": "change মানে বদলানো। sheets মানে চাদর।"
    },
    {
      "say": "Sweep and mop the floor.",
      "options": [
        {
          "t": "মেঝে ঝাড়ু দাও আর মোছো",
          "ok": true
        },
        {
          "t": "মেঝে খুঁড়ে ফেলো",
          "ok": false
        },
        {
          "t": "মেঝে রং করো",
          "ok": false
        }
      ],
      "why": "sweep মানে ঝাড়ু। mop মানে মোছা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"বাথরুম\" (ইংরেজিতে লিখুন)",
      "answers": [
        "bathroom"
      ],
      "show": "Bathroom",
      "why": "Bathroom = বাথরুম। Bedroom = শোবার ঘর।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Change the sheets.",
      "answers": [
        "change the sheets"
      ],
      "show": "Change the sheets.",
      "why": "sheets = বিছানার চাদর।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Sweep and ___ the floor.",
      "answers": [
        "mop"
      ],
      "show": "mop",
      "why": "mop = মোছা। Sweep and mop the floor.",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "একটা ঘর পরিষ্কার করবেন। সাধারণত কোন ক্রমে?",
      "steps": [
        {
          "en": "Collect the trash",
          "bn": "ময়লা জড়ো করুন"
        },
        {
          "en": "Dust and wipe the surfaces",
          "bn": "ধুলা ঝেড়ে তল মুছুন"
        },
        {
          "en": "Sweep the floor",
          "bn": "ঝাড়ু দিন"
        },
        {
          "en": "Mop the floor",
          "bn": "মেঝে মুছুন"
        }
      ],
      "why": "সাধারণ নিয়ম: উপর থেকে নিচে, আর মেঝে সবার শেষে। আপনার কোম্পানির ক্রম ভিন্ন হতে পারে।"
    },
    {
      "ask": "বাথরুম পরিষ্কারে কোন ক্রমে?",
      "steps": [
        {
          "en": "Wear gloves",
          "bn": "গ্লাভস পরুন"
        },
        {
          "en": "Clean the sink and the mirror",
          "bn": "বেসিন ও আয়না পরিষ্কার করুন"
        },
        {
          "en": "Clean the toilet",
          "bn": "টয়লেট পরিষ্কার করুন"
        },
        {
          "en": "Mop the floor last",
          "bn": "মেঝে সবার শেষে মুছুন"
        }
      ],
      "why": "টয়লেটের ব্রাশ বা কাপড় অন্য জায়গায় ব্যবহার করবেন না।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "টয়লেট মোছা কাপড় দিয়ে বেসিন মুছছেন।",
      "options": [
        {
          "t": "I use the same cloth. (একই কাপড় ব্যবহার করি)",
          "ok": true
        },
        {
          "t": "I use a different cloth. (আলাদা কাপড় নিই)",
          "ok": false
        },
        {
          "t": "I ask which cloth to use. (কোন কাপড় জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "একই কাপড়ে জীবাণু ছড়ায়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ঘরে ময়লা ফেলার ঝুড়ি ভরা।",
      "options": [
        {
          "t": "I leave it. (রেখে দিই)",
          "ok": true
        },
        {
          "t": "I empty it. (খালি করি)",
          "ok": false
        },
        {
          "t": "I put a new bag in. (নতুন ব্যাগ লাগাই)",
          "ok": false
        }
      ],
      "why": "ভরা ঝুড়ি পরিষ্কার কাজের অংশ।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ঘর শেষ, কিন্তু আয়নায় দাগ আছে।",
      "options": [
        {
          "t": "I say it is finished. (শেষ বলি)",
          "ok": true
        },
        {
          "t": "I wipe the mirror again. (আবার মুছি)",
          "ok": false
        },
        {
          "t": "I check once more. (আরেকবার দেখি)",
          "ok": false
        }
      ],
      "why": "শেষ বলার আগে নিজে দেখে নিন।"
    }
  ],
  "speak": [
    0,
    1,
    4
  ],
  "dialogue": [
    {
      "boss": "Which room did you clean?",
      "bn": "তুমি কোন ঘর পরিষ্কার করেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "I cleaned the bathroom and the bedroom, sir. The kitchen is next.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! স্পষ্ট হিসাব।"
        },
        {
          "stars": 2,
          "en": "Two rooms.",
          "reply": "Which rooms?",
          "replyBn": "কোন ঘর?",
          "tip": "ঘরের নাম বলুন।"
        },
        {
          "stars": 1,
          "en": "I don't remember.",
          "reply": "Check the list.",
          "replyBn": "তালিকা দেখো।",
          "tip": "তালিকা দেখে কাজ করুন।"
        }
      ]
    },
    {
      "boss": "The bathroom is still dirty.",
      "bn": "বাথরুম এখনো নোংরা।",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. I will clean it again now.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ! ক্ষমা ও সমাধান।"
        },
        {
          "stars": 2,
          "en": "I cleaned it.",
          "reply": "Look again.",
          "replyBn": "আবার দেখো।",
          "tip": "তর্ক নয়, আবার দেখে নিন।"
        },
        {
          "stars": 1,
          "en": "It was dirty before.",
          "reply": "Clean it now.",
          "replyBn": "এখনই পরিষ্কার করো।",
          "tip": "আগের কথা বলে লাভ নেই।"
        }
      ]
    },
    {
      "boss": "Do you need anything?",
      "bn": "তোমার কি কিছু লাগবে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I need more towels and soap, please.",
          "reply": "Okay. I will bring them.",
          "replyBn": "ঠিক আছে। আমি আনছি।",
          "tip": "দারুণ! স্পষ্ট চাওয়া।"
        },
        {
          "stars": 2,
          "en": "Some things.",
          "reply": "What things?",
          "replyBn": "কী কী জিনিস?",
          "tip": "জিনিসের নাম বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Are you sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "দরকার হলে চেয়ে নিন।"
        }
      ]
    },
    {
      "boss": "Is this room finished?",
      "bn": "এই ঘর কি শেষ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Please check it.",
          "reply": "Good job.",
          "replyBn": "ভালো কাজ।",
          "tip": "দারুণ! আত্মবিশ্বাসী উত্তর।"
        },
        {
          "stars": 2,
          "en": "Almost.",
          "reply": "How long?",
          "replyBn": "কতক্ষণ?",
          "tip": "কতক্ষণ লাগবে বলুন।"
        },
        {
          "stars": 1,
          "en": "I think so.",
          "reply": "Please check.",
          "replyBn": "দেখে নাও।",
          "tip": "না দেখে \"I think\" বলবেন না।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "ঘর পরিষ্কারে সাধারণত উপর থেকে নিচে কাজ করা হয়।",
      "a": true,
      "why": "মেঝে সবার শেষে মোছাই সাধারণ নিয়ম।"
    },
    {
      "q": "টয়লেটের কাপড় দিয়ে বেসিন মোছা যায়।",
      "a": false,
      "why": "আলাদা কাপড় ব্যবহার করুন।"
    },
    {
      "q": "\"Sweep\" মানে ঝাড়ু দেওয়া।",
      "a": true,
      "why": "sweep = ঝাড়ু দেওয়া।"
    },
    {
      "q": "\"Sheets\" মানে বিছানার চাদর।",
      "a": true,
      "why": "sheet = চাদর বা কাগজ।"
    },
    {
      "q": "ঘর শেষ বলার আগে নিজে দেখে নেওয়া ভালো।",
      "a": true,
      "why": "দেখে নিলে দ্বিতীয়বার করতে হয় না।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Which room should I clean first?",
        "bn": "কোন ঘর আগে পরিষ্কার করব?"
      },
      {
        "en": "I have cleaned the bathroom.",
        "bn": "আমি বাথরুম পরিষ্কার করেছি।"
      },
      {
        "en": "I need more towels and soap.",
        "bn": "আমার আরও তোয়ালে আর সাবান লাগবে।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কোম্পানির নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Hotel Rooms & Guests",
    "id": "cln-guests"
  }
};
