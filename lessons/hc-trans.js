window.LESSON = {
  "id": "hc-trans",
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
    "নতুন সহায়ক",
    "দক্ষ সহায়ক",
    "ভরসার সহায়ক"
  ],
  "who": "হেলথকেয়ার সহায়ক",
  "title": "Wheelchairs, Stretchers & Transport",
  "titleBn": "হুইলচেয়ার, স্ট্রেচার ও রোগী পরিবহন",
  "scene": "O*NET: অর্ডারলির কাজ রোগীকে চিকিৎসা, পরীক্ষা বা অপারেশনের জায়গায় নেওয়া, ও যন্ত্রপাতি বহন। ৭০% সময় হাঁটা বা দৌড়ানো। রোগীর নাম মিলিয়ে নিন, ধীরে চালান।",
  "hook": {
    "en": "I will take you to the X-ray room.",
    "bn": "আমি আপনাকে এক্স-রে রুমে নিয়ে যাব।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "I will take you to the X-ray room.",
      "bn": "আমি আপনাকে এক্স-রে রুমে নিয়ে যাব।",
      "pr": "আই উইল টেক ইউ টু দ্য এক্স-রে রুম।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please sit in the wheelchair.",
      "bn": "দয়া করে হুইলচেয়ারে বসুন।",
      "pr": "প্লিজ সিট ইন দ্য হুইলচেয়ার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please hold on. We are going.",
      "bn": "শক্ত করে ধরুন। আমরা যাচ্ছি।",
      "pr": "প্লিজ হোল্ড অন। উই আর গোয়িং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Excuse me. Patient coming through.",
      "bn": "মাফ করবেন। রোগী আসছে।",
      "pr": "এক্সকিউজ মি। পেশেন্ট কামিং থ্রু।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Which room is it?",
      "bn": "কোন ঘর?",
      "pr": "হুইচ রুম ইজ ইট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Are you comfortable?",
      "bn": "আপনি কি আরামে আছেন?",
      "pr": "আর ইউ কমফর্টেবল?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Check the patient's name before you go.",
      "bn": "যাওয়ার আগে রোগীর নাম মিলিয়ে নিন।",
      "pr": "চেক দ্য পেশেন্টস নেম বিফোর ইউ গো।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the brakes on.",
      "bn": "ব্রেক লাগান।",
      "pr": "পুট দ্য ব্রেকস অন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Take the notes with the patient.",
      "bn": "রোগীর সাথে নোট নিয়ে যান।",
      "pr": "টেক দ্য নোটস উইথ দ্য পেশেন্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Hand the patient to the nurse.",
      "bn": "রোগীকে নার্সের হাতে দিন।",
      "pr": "হ্যান্ড দ্য পেশেন্ট টু দ্য নার্স।"
    }
  ],
  "traps": [
    {
      "title": "Wheelchair, Wheat, Wheel",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Wheelchair",
          "note": "হুইলচেয়ার",
          "say": "Wheelchair"
        },
        {
          "en": "Wheat",
          "note": "গম",
          "say": "Wheat"
        },
        {
          "en": "Wheel",
          "note": "চাকা",
          "say": "Wheel"
        }
      ],
      "tip": "\"a wheelchair\" মানে হুইলচেয়ার।"
    },
    {
      "title": "Brake, Break, Bake",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Brake",
          "note": "ব্রেক",
          "say": "Brake"
        },
        {
          "en": "Break",
          "note": "ভাঙা বা বিরতি",
          "say": "Break"
        },
        {
          "en": "Bake",
          "note": "সেঁকা",
          "say": "Bake"
        }
      ],
      "tip": "\"brake\" মানে ব্রেক।"
    },
    {
      "title": "Stretcher, Stretch, Straighter",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Stretcher",
          "note": "স্ট্রেচার",
          "say": "Stretcher"
        },
        {
          "en": "Stretch",
          "note": "টানা",
          "say": "Stretch"
        },
        {
          "en": "Straighter",
          "note": "আরও সোজা",
          "say": "Straighter"
        }
      ],
      "tip": "\"a stretcher\" মানে স্ট্রেচার।"
    }
  ],
  "listening": [
    {
      "say": "Please sit in the wheelchair.",
      "options": [
        {
          "t": "দয়া করে হুইলচেয়ারে বসুন",
          "ok": true
        },
        {
          "t": "দয়া করে দাঁড়ান",
          "ok": false
        },
        {
          "t": "দয়া করে ঘুমান",
          "ok": false
        }
      ],
      "why": "sit মানে বসা।"
    },
    {
      "say": "Excuse me. Patient coming through.",
      "options": [
        {
          "t": "মাফ করবেন। রোগী আসছে",
          "ok": true
        },
        {
          "t": "মাফ করবেন। আমি যাচ্ছি",
          "ok": false
        },
        {
          "t": "মাফ করবেন। দরজা বন্ধ",
          "ok": false
        }
      ],
      "why": "coming মানে আসছে।"
    },
    {
      "say": "Put the brakes on.",
      "options": [
        {
          "t": "ব্রেক লাগান",
          "ok": true
        },
        {
          "t": "ব্রেক খুলুন",
          "ok": false
        },
        {
          "t": "চাকা ঘোরান",
          "ok": false
        }
      ],
      "why": "brakes মানে ব্রেক।"
    },
    {
      "say": "Hand the patient to the nurse.",
      "options": [
        {
          "t": "রোগীকে নার্সের হাতে দিন",
          "ok": true
        },
        {
          "t": "রোগীকে একা রাখুন",
          "ok": false
        },
        {
          "t": "রোগীকে ফেলে যান",
          "ok": false
        }
      ],
      "why": "hand মানে হাতে দেওয়া।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"হুইলচেয়ার\" (ইংরেজিতে লিখুন)",
      "answers": [
        "wheelchair"
      ],
      "show": "Wheelchair",
      "why": "Wheelchair = হুইলচেয়ার।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Put the brakes on.",
      "answers": [
        "put the brakes on"
      ],
      "show": "Put the brakes on.",
      "why": "brakes = ব্রেক।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Are you ___?",
      "answers": [
        "comfortable"
      ],
      "show": "comfortable",
      "why": "comfortable = আরামে।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "রোগী নিয়ে যাওয়ার ধাপ কোন ক্রমে?",
      "steps": [
        {
          "en": "Check the name",
          "bn": "নাম মেলান"
        },
        {
          "en": "Tell the patient where you go",
          "bn": "কোথায় যাচ্ছেন বলুন"
        },
        {
          "en": "Brakes off, go slowly",
          "bn": "ব্রেক খুলুন, ধীরে চালান"
        },
        {
          "en": "Hand over to the nurse",
          "bn": "নার্সের হাতে দিন"
        }
      ],
      "why": "আগে নাম, শেষে হ্যান্ডওভার।"
    },
    {
      "ask": "চেয়ারে তোলার সময়? কোন ক্রমে?",
      "steps": [
        {
          "en": "Put the brakes on",
          "bn": "ব্রেক লাগান"
        },
        {
          "en": "Help the patient sit",
          "bn": "বসতে সাহায্য করুন"
        },
        {
          "en": "Check they are comfortable",
          "bn": "আরাম আছে কিনা দেখুন"
        },
        {
          "en": "Brakes off and go",
          "bn": "ব্রেক খুলে চলুন"
        }
      ],
      "why": "ব্রেক আগে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "চেয়ারে তোলার সময় ব্রেক লাগাননি।",
      "options": [
        {
          "t": "I go on. (এগিয়ে যাই)",
          "ok": true
        },
        {
          "t": "I put the brakes on. (ব্রেক লাগাই)",
          "ok": false
        },
        {
          "t": "I check it. (দেখে নিই)",
          "ok": false
        }
      ],
      "why": "চেয়ার সরে গেলে রোগী পড়বেন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "রোগীর নাম না দেখে নিয়ে যাচ্ছেন।",
      "options": [
        {
          "t": "I go. (যাই)",
          "ok": true
        },
        {
          "t": "I check the name. (নাম মেলাই)",
          "ok": false
        },
        {
          "t": "I ask the nurse. (নার্সকে জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "ভুল রোগী ভুল পরীক্ষায় যেতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "করিডোরে ভিড়, আপনি দ্রুত চালাচ্ছেন।",
      "options": [
        {
          "t": "I rush. (দ্রুত যাই)",
          "ok": true
        },
        {
          "t": "I go slowly. (ধীরে যাই)",
          "ok": false
        },
        {
          "t": "I say: Excuse me. (বলি: মাফ করবেন)",
          "ok": false
        }
      ],
      "why": "রোগীর নিরাপত্তা আগে।"
    }
  ],
  "speak": [
    0,
    1,
    5
  ],
  "dialogue": [
    {
      "boss": "Where are you taking me?",
      "bn": "আমাকে কোথায় নিচ্ছেন?",
      "choices": [
        {
          "stars": 3,
          "en": "To the X-ray room, madam. I will go slowly.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "There.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Wait.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "I feel dizzy.",
      "bn": "আমার মাথা ঘুরছে।",
      "choices": [
        {
          "stars": 3,
          "en": "I will stop now, sir. I will call the nurse.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Wait.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Okay.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Are you the right person?",
      "bn": "আপনিই কি সঠিক লোক?",
      "choices": [
        {
          "stars": 3,
          "en": "Let me check your name first, sir.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Maybe.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Thank you.",
      "bn": "ধন্যবাদ।",
      "choices": [
        {
          "stars": 3,
          "en": "You are welcome, madam. The nurse will look after you now.",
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
          "en": "Fine.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "ব্রেক না লাগিয়ে রোগীকে তোলা ঠিক।",
      "a": false,
      "why": "ব্রেক লাগান।"
    },
    {
      "q": "\"Brake\" মানে ব্রেক।",
      "a": true,
      "why": "brake।"
    },
    {
      "q": "O*NET: রোগী পরিবহন অর্ডারলির কাজ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "নাম মিলিয়ে নেওয়া ভালো।",
      "a": true,
      "why": "ভুল ঠেকায়।"
    },
    {
      "q": "ভিড়ে দ্রুত চালানো ঠিক।",
      "a": false,
      "why": "ধীরে যান।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "I will take you to the X-ray room.",
        "bn": "আমি আপনাকে এক্স-রে রুমে নিয়ে যাব।"
      },
      {
        "en": "Please sit in the wheelchair.",
        "bn": "দয়া করে হুইলচেয়ারে বসুন।"
      },
      {
        "en": "Are you comfortable?",
        "bn": "আপনি কি আরামে আছেন?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার হাসপাতালের নিয়ম, প্রশিক্ষণ ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Cleaning, Linen, Waste & Disinfecting",
    "id": "hc-clean"
  }
};
