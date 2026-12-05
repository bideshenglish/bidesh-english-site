window.LESSON = {
  "id": "tl-prep",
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
    "নতুন টাইলস ফিটার",
    "দক্ষ টাইলস ফিটার",
    "ভরসার টাইলস ফিটার"
  ],
  "who": "টাইলস ফিটার",
  "title": "Preparing Floors & Walls",
  "titleBn": "মেঝে ও দেয়াল তৈরি",
  "scene": "O*NET: পুরনো টাইল, গ্রাউট ও আঠা তুলে পরিষ্কার, ওয়াটারপ্রুফ কাগজ বা সিমেন্ট কোট দেওয়া, কংক্রিট সমান করে শুকাতে দেওয়া। ভালো টাইলের ভিত্তি এখানে।",
  "hook": {
    "en": "The floor is not level. Fix it first.",
    "bn": "মেঝে সমান নয়। আগে ঠিক করো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "The floor is not level.",
      "bn": "মেঝে সমান নয়।",
      "pr": "দ্য ফ্লোর ইজ নট লেভেল।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is the floor dry?",
      "bn": "মেঝে কি শুকনো?",
      "pr": "ইজ দ্য ফ্লোর ড্রাই?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will remove the old tiles.",
      "bn": "আমি পুরনো টাইল তুলব।",
      "pr": "আই উইল রিমুভ দ্য ওল্ড টাইলস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "There is water on the floor.",
      "bn": "মেঝেতে পানি আছে।",
      "pr": "দেয়ার ইজ ওয়াটার অন দ্য ফ্লোর।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "We need waterproofing here.",
      "bn": "এখানে ওয়াটারপ্রুফিং লাগবে।",
      "pr": "উই নিড ওয়াটারপ্রুফিং হিয়ার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The surface is dusty.",
      "bn": "জায়গা ধুলোময়।",
      "pr": "দ্য সারফেস ইজ ডাস্টি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Remove the old tiles and the old glue.",
      "bn": "পুরনো টাইল ও আঠা তোলো।",
      "pr": "রিমুভ দ্য ওল্ড টাইলস অ্যান্ড দ্য ওল্ড গ্লু।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Clean the surface well.",
      "bn": "জায়গা ভালো করে পরিষ্কার করো।",
      "pr": "ক্লিন দ্য সারফেস ওয়েল।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Level the floor and let it dry.",
      "bn": "মেঝে সমান করো ও শুকাতে দাও।",
      "pr": "লেভেল দ্য ফ্লোর অ্যান্ড লেট ইট ড্রাই।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put waterproofing in the bathroom.",
      "bn": "বাথরুমে ওয়াটারপ্রুফিং দাও।",
      "pr": "পুট ওয়াটারপ্রুফিং ইন দ্য বাথরুম।"
    }
  ],
  "traps": [
    {
      "title": "Floor, Flow, Flour",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Floor",
          "note": "মেঝে",
          "say": "Floor"
        },
        {
          "en": "Flow",
          "note": "প্রবাহ",
          "say": "Flow"
        },
        {
          "en": "Flour",
          "note": "আটা",
          "say": "Flour"
        }
      ],
      "tip": "\"the floor\" মানে মেঝে।"
    },
    {
      "title": "Remove, Move, Improve",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Remove",
          "note": "সরানো, তোলা",
          "say": "Remove"
        },
        {
          "en": "Move",
          "note": "নড়া",
          "say": "Move"
        },
        {
          "en": "Improve",
          "note": "উন্নত করা",
          "say": "Improve"
        }
      ],
      "tip": "\"remove\" মানে সরানো বা তুলে ফেলা।"
    },
    {
      "title": "Surface, Service, Surprise",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Surface",
          "note": "উপরিতল",
          "say": "Surface"
        },
        {
          "en": "Service",
          "note": "সেবা",
          "say": "Service"
        },
        {
          "en": "Surprise",
          "note": "চমক",
          "say": "Surprise"
        }
      ],
      "tip": "\"a surface\" মানে উপরিতল।"
    }
  ],
  "listening": [
    {
      "say": "Remove the old tiles and the old glue.",
      "options": [
        {
          "t": "পুরনো টাইল ও আঠা তোলো",
          "ok": true
        },
        {
          "t": "নতুন টাইল ভাঙো",
          "ok": false
        },
        {
          "t": "আঠা আরও লাগাও",
          "ok": false
        }
      ],
      "why": "remove মানে তোলা।"
    },
    {
      "say": "Clean the surface well.",
      "options": [
        {
          "t": "জায়গা ভালো করে পরিষ্কার করো",
          "ok": true
        },
        {
          "t": "জায়গা নোংরা রাখো",
          "ok": false
        },
        {
          "t": "জায়গা ভাঙো",
          "ok": false
        }
      ],
      "why": "well মানে ভালো করে।"
    },
    {
      "say": "Level the floor and let it dry.",
      "options": [
        {
          "t": "মেঝে সমান করো ও শুকাতে দাও",
          "ok": true
        },
        {
          "t": "মেঝে ভেজা রাখো",
          "ok": false
        },
        {
          "t": "মেঝে বাঁকা করো",
          "ok": false
        }
      ],
      "why": "dry মানে শুকনো।"
    },
    {
      "say": "Put waterproofing in the bathroom.",
      "options": [
        {
          "t": "বাথরুমে ওয়াটারপ্রুফিং দাও",
          "ok": true
        },
        {
          "t": "বাথরুমে পানি ঢালো",
          "ok": false
        },
        {
          "t": "বাথরুম খালি রাখো",
          "ok": false
        }
      ],
      "why": "bathroom মানে বাথরুম।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"মেঝে\" (ইংরেজিতে লিখুন)",
      "answers": [
        "floor"
      ],
      "show": "Floor",
      "why": "Floor = মেঝে।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Is the floor dry?",
      "answers": [
        "is the floor dry"
      ],
      "show": "Is the floor dry?",
      "why": "dry = শুকনো।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "We need ___ here.",
      "answers": [
        "waterproofing"
      ],
      "show": "waterproofing",
      "why": "waterproofing = ওয়াটারপ্রুফিং।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "মেঝে তৈরির ধাপ কোন ক্রমে?",
      "steps": [
        {
          "en": "Remove old tiles and glue",
          "bn": "পুরনো টাইল ও আঠা তুলুন"
        },
        {
          "en": "Clean the surface",
          "bn": "পরিষ্কার করুন"
        },
        {
          "en": "Level it",
          "bn": "সমান করুন"
        },
        {
          "en": "Let it dry",
          "bn": "শুকাতে দিন"
        }
      ],
      "why": "O*NET: পুরনো টাইল তুলে পরিষ্কার, সমান করা, শুকাতে দেওয়া।"
    },
    {
      "ask": "মেঝে ভেজা। কী করবেন?",
      "steps": [
        {
          "en": "Do not lay tiles",
          "bn": "টাইল বসাবেন না"
        },
        {
          "en": "Tell the foreman",
          "bn": "ফোরম্যানকে জানান"
        },
        {
          "en": "Wait for it to dry",
          "bn": "শুকানোর অপেক্ষা করুন"
        },
        {
          "en": "Check again",
          "bn": "আবার দেখুন"
        }
      ],
      "why": "ভেজা মেঝেতে টাইল টেকে না।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "মেঝে অসমান, তবু টাইল বসাতে চান।",
      "options": [
        {
          "t": "I lay tiles. (বসাই)",
          "ok": true
        },
        {
          "t": "I level first. (আগে সমান করি)",
          "ok": false
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "অসমান মেঝে টাইল ভাঙে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "পুরনো আঠা পরিষ্কার হয়নি।",
      "options": [
        {
          "t": "I cover it. (ঢেকে দিই)",
          "ok": true
        },
        {
          "t": "I remove it. (তুলে ফেলি)",
          "ok": false
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "পুরনো আঠায় নতুন টাইল ওঠে না।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "বাথরুম, ওয়াটারপ্রুফিং নেই।",
      "options": [
        {
          "t": "I skip it. (বাদ দিই)",
          "ok": true
        },
        {
          "t": "I tell the foreman. (জানাই)",
          "ok": false
        },
        {
          "t": "I ask for it. (চাই)",
          "ok": false
        }
      ],
      "why": "পানি চুইয়ে নিচে যাবে।"
    }
  ],
  "speak": [
    0,
    1,
    4
  ],
  "dialogue": [
    {
      "boss": "Is the floor ready?",
      "bn": "মেঝে কি তৈরি?",
      "choices": [
        {
          "stars": 3,
          "en": "Not yet, sir. It is not level. I will fix it.",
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
      "boss": "Is the floor dry?",
      "bn": "মেঝে কি শুকনো?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. We must wait before we lay tiles.",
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
    },
    {
      "boss": "Remove the old tiles today.",
      "bn": "আজ পুরনো টাইল তোলো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will clean the glue too.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Is there waterproofing?",
      "bn": "ওয়াটারপ্রুফিং আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. Please check the bathroom.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Don't know.",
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
      "q": "অসমান মেঝেতে টাইল বসানো ঠিক।",
      "a": false,
      "why": "আগে সমান করুন।"
    },
    {
      "q": "\"Floor\" মানে মেঝে।",
      "a": true,
      "why": "floor।"
    },
    {
      "q": "O*NET: পুরনো টাইল ও আঠা তোলা টাইল ফিটারের কাজ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "ভেজা মেঝেতে টাইল বসানো ভালো।",
      "a": false,
      "why": "শুকাতে দিন।"
    },
    {
      "q": "বাথরুমে ওয়াটারপ্রুফিং দরকার হতে পারে।",
      "a": true,
      "why": "ফোরম্যানকে জিজ্ঞেস করুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "The floor is not level.",
        "bn": "মেঝে সমান নয়।"
      },
      {
        "en": "Is the floor dry?",
        "bn": "মেঝে কি শুকনো?"
      },
      {
        "en": "We need waterproofing here.",
        "bn": "এখানে ওয়াটারপ্রুফিং লাগবে।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Mixing Adhesive & Laying Tiles",
    "id": "tl-lay"
  }
};
