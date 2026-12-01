window.LESSON = {
  "id": "sg-patrol",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    2,
    3,
    4,
    5
  ],
  "ranks": [
    "নতুন গার্ড",
    "দক্ষ গার্ড",
    "ভরসার গার্ড"
  ],
  "who": "সেফটি গার্ড",
  "title": "Patrol & Suspicious Things",
  "titleBn": "টহল ও সন্দেহজনক কিছু",
  "scene": "টহলে দেখা, শোনা ও জানানো আপনার কাজ। নিজে ঝুঁকি না নিয়ে কী দেখলেন, কোথায়, কখন, পরিষ্কার জানান।",
  "hook": {
    "en": "I saw something strange near gate two.",
    "bn": "আমি দুই নম্বর গেটের কাছে অদ্ভুত কিছু দেখেছি।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "I am doing my patrol.",
      "bn": "আমি টহল দিচ্ছি।",
      "pr": "আই অ্যাম ডুইং মাই প্যাট্রোল।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I saw something strange.",
      "bn": "আমি অদ্ভুত কিছু দেখেছি।",
      "pr": "আই সো সামথিং স্ট্রেঞ্জ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "There is an unlocked door here.",
      "bn": "এখানে একটা দরজা খোলা আছে।",
      "pr": "দেয়ার ইজ অ্যান আনলকড ডোর হিয়ার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The light is not working.",
      "bn": "বাতি জ্বলছে না।",
      "pr": "দ্য লাইট ইজ নট ওয়ার্কিং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "There is an unknown bag here.",
      "bn": "এখানে একটা অজানা ব্যাগ আছে।",
      "pr": "দেয়ার ইজ অ্যান আননোন ব্যাগ হিয়ার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please do not touch it. I will call my supervisor.",
      "bn": "ওটা ছোঁবেন না। আমি সুপারভাইজারকে ডাকছি।",
      "pr": "প্লিজ ডু নট টাচ ইট। আই উইল কল মাই সুপারভাইজার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Can I help you? This area is closed.",
      "bn": "আমি কি সাহায্য করতে পারি? এই এলাকা বন্ধ।",
      "pr": "ক্যান আই হেল্প ইউ? দিস এরিয়া ইজ ক্লোজড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Are you lost?",
      "bn": "আপনি কি পথ হারিয়েছেন?",
      "pr": "আর ইউ লস্ট?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "I am looking for the exit.",
      "bn": "আমি বের হওয়ার পথ খুঁজছি।",
      "pr": "আই অ্যাম লুকিং ফর দি এক্সিট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Please go back to the main area.",
      "bn": "দয়া করে মূল এলাকায় ফিরে যান।",
      "pr": "প্লিজ গো ব্যাক টু দ্য মেইন এরিয়া।"
    }
  ],
  "traps": [
    {
      "title": "Patrol, Petrol, Control",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Patrol",
          "note": "টহল",
          "say": "Patrol"
        },
        {
          "en": "Petrol",
          "note": "জ্বালানি",
          "say": "Petrol"
        },
        {
          "en": "Control",
          "note": "নিয়ন্ত্রণ",
          "say": "Control"
        }
      ],
      "tip": "\"patrol\" মানে টহল।"
    },
    {
      "title": "Lock, Look, Lack",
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
          "en": "Lack",
          "note": "অভাব",
          "say": "Lack"
        }
      ],
      "tip": "\"unlocked\" মানে তালা খোলা।"
    },
    {
      "title": "Strange, Strong, Stranger",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Strange",
          "note": "অদ্ভুত",
          "say": "Strange"
        },
        {
          "en": "Strong",
          "note": "শক্ত",
          "say": "Strong"
        },
        {
          "en": "Stranger",
          "note": "অচেনা মানুষ",
          "say": "Stranger"
        }
      ],
      "tip": "\"something strange\" মানে অদ্ভুত কিছু।"
    }
  ],
  "listening": [
    {
      "say": "Can I help you? This area is closed.",
      "options": [
        {
          "t": "আমি কি সাহায্য করতে পারি? এই এলাকা বন্ধ",
          "ok": true
        },
        {
          "t": "এই এলাকা খোলা",
          "ok": false
        },
        {
          "t": "আমি পথ জানি না",
          "ok": false
        }
      ],
      "why": "closed মানে বন্ধ।"
    },
    {
      "say": "Are you lost?",
      "options": [
        {
          "t": "আপনি কি পথ হারিয়েছেন",
          "ok": true
        },
        {
          "t": "আপনি কি ক্ষুধার্ত",
          "ok": false
        },
        {
          "t": "আপনি কি চলে যাবেন",
          "ok": false
        }
      ],
      "why": "lost মানে পথ হারানো।"
    },
    {
      "say": "I am looking for the exit.",
      "options": [
        {
          "t": "আমি বের হওয়ার পথ খুঁজছি",
          "ok": true
        },
        {
          "t": "আমি ভেতরে ঢুকব",
          "ok": false
        },
        {
          "t": "আমি গাড়ি খুঁজছি",
          "ok": false
        }
      ],
      "why": "exit মানে বের হওয়ার পথ।"
    },
    {
      "say": "Please go back to the main area.",
      "options": [
        {
          "t": "দয়া করে মূল এলাকায় ফিরে যান",
          "ok": true
        },
        {
          "t": "দয়া করে এখানে থাকুন",
          "ok": false
        },
        {
          "t": "দয়া করে দৌড়ান",
          "ok": false
        }
      ],
      "why": "go back মানে ফিরে যাওয়া।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"টহল\" (ইংরেজিতে লিখুন)",
      "answers": [
        "patrol"
      ],
      "show": "Patrol",
      "why": "Patrol = টহল।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "There is an unknown bag here.",
      "answers": [
        "there is an unknown bag here"
      ],
      "show": "There is an unknown bag here.",
      "why": "unknown = অজানা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Please do not ___ it.",
      "answers": [
        "touch"
      ],
      "show": "touch",
      "why": "touch = ছোঁয়া।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "টহলে একটা অজানা ব্যাগ দেখলেন। কোন ক্রমে?",
      "steps": [
        {
          "en": "Stay away and do not touch it",
          "bn": "দূরে থাকুন, ছোঁবেন না"
        },
        {
          "en": "Look at where it is",
          "bn": "কোথায় আছে দেখে নিন"
        },
        {
          "en": "Tell people to stay back",
          "bn": "মানুষকে পিছনে থাকতে বলুন"
        },
        {
          "en": "Call your supervisor and report",
          "bn": "সুপারভাইজারকে ডেকে জানান"
        }
      ],
      "why": "নিজে খুলে দেখার ঝুঁকি নেবেন না।"
    },
    {
      "ask": "এক অচেনা মানুষ বন্ধ এলাকায় ঘুরছেন। কী করবেন?",
      "steps": [
        {
          "en": "Stay calm",
          "bn": "শান্ত থাকুন"
        },
        {
          "en": "Ask politely: Can I help you?",
          "bn": "ভদ্রভাবে জিজ্ঞেস করুন: সাহায্য করব?"
        },
        {
          "en": "Show the way to the main area",
          "bn": "মূল এলাকার পথ দেখান"
        },
        {
          "en": "Report if he refuses",
          "bn": "না মানলে জানান"
        }
      ],
      "why": "ভদ্রভাবে জিজ্ঞেস, না মানলে জানানো।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "একটা দরজা খোলা পেলেন, ভেতরে কেউ নেই।",
      "options": [
        {
          "t": "I go in alone. (একা ঢুকি)",
          "ok": true
        },
        {
          "t": "I report it and stay careful. (জানাই ও সাবধানে থাকি)",
          "ok": false
        },
        {
          "t": "I check if it is safe from the door. (দরজা থেকে দেখি)",
          "ok": false
        }
      ],
      "why": "নিজে ঝুঁকি নেবেন না, জানান।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "একটা অজানা ব্যাগ পড়ে আছে।",
      "options": [
        {
          "t": "I open it. (খুলি)",
          "ok": true
        },
        {
          "t": "I stay back and call my supervisor. (দূরে থেকে ডাকি)",
          "ok": false
        },
        {
          "t": "I tell people to stay away. (সরে থাকতে বলি)",
          "ok": false
        }
      ],
      "why": "ছোঁবেন না।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "কিছু দেখলেন, কিন্তু নিশ্চিত নন।",
      "options": [
        {
          "t": "I say nothing. (চুপ থাকি)",
          "ok": true
        },
        {
          "t": "I report what I saw. (যা দেখেছি জানাই)",
          "ok": false
        },
        {
          "t": "I write the time and place. (সময় ও জায়গা লিখি)",
          "ok": false
        }
      ],
      "why": "সন্দেহ হলেও জানানো ভালো।"
    }
  ],
  "speak": [
    0,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "What are you doing here?",
      "bn": "আপনি এখানে কী করছেন? (একজন কর্মী জিজ্ঞেস করছেন)",
      "choices": [
        {
          "stars": 3,
          "en": "I am doing my patrol, sir. This area is closed now.",
          "reply": "Okay. Thanks.",
          "replyBn": "ঠিক আছে। ধন্যবাদ।",
          "tip": "দারুণ! শান্ত ও পরিষ্কার।"
        },
        {
          "stars": 2,
          "en": "Patrol.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "একটু পরিষ্কার করে বলুন।"
        },
        {
          "stars": 1,
          "en": "Nothing.",
          "reply": "What?",
          "replyBn": "কী?",
          "tip": "নিজের কাজ ঠিকভাবে বলুন।"
        }
      ]
    },
    {
      "boss": "Did you see anything strange?",
      "bn": "তুমি কি অদ্ভুত কিছু দেখেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. There is an unknown bag near gate two. I did not touch it.",
          "reply": "Good. Show me.",
          "replyBn": "ভালো। দেখাও।",
          "tip": "দারুণ! কোথায় ও স্পর্শ করেননি।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "What?",
          "replyBn": "কী?",
          "tip": "কী ও কোথায় বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "সব জানান।"
        }
      ]
    },
    {
      "boss": "Is the back door locked?",
      "bn": "পেছনের দরজা কি তালা দেওয়া?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. It is unlocked. I will call my supervisor now.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! জানিয়েছেন।"
        },
        {
          "stars": 2,
          "en": "I think so.",
          "reply": "Check.",
          "replyBn": "দেখো।",
          "tip": "আন্দাজ নয়, দেখে বলুন।"
        },
        {
          "stars": 1,
          "en": "Yes.",
          "reply": "Sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "না দেখে বলবেন না।"
        }
      ]
    },
    {
      "boss": "I am lost. Where is the exit?",
      "bn": "আমি পথ হারিয়েছি। বের হওয়ার পথ কোথায়?",
      "choices": [
        {
          "stars": 3,
          "en": "No problem, sir. Please come with me. The exit is over there.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ! সাহায্য করেছেন।"
        },
        {
          "stars": 2,
          "en": "That way.",
          "reply": "Where?",
          "replyBn": "কোথায়?",
          "tip": "সাথে নিয়ে যান বা পরিষ্কার দেখান।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "জানতে চেষ্টা করুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "অজানা ব্যাগ দেখলে নিজে খুলে দেখা ভালো।",
      "a": false,
      "why": "দূরে থাকুন, জানান।"
    },
    {
      "q": "\"Patrol\" মানে টহল।",
      "a": true,
      "why": "patrol = টহল।"
    },
    {
      "q": "কিছু দেখলে সময় ও জায়গা মনে রাখা ভালো।",
      "a": true,
      "why": "রিপোর্টে লাগে।"
    },
    {
      "q": "সন্দেহ হলে চুপ থাকাই ঠিক।",
      "a": false,
      "why": "জানানোই কাজ।"
    },
    {
      "q": "Garda: টহল ও সরঞ্জাম পরিদর্শন গার্ডের কাজ।",
      "a": true,
      "why": "সূত্র: Garda।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "I saw something strange.",
        "bn": "আমি অদ্ভুত কিছু দেখেছি।"
      },
      {
        "en": "Please do not touch it.",
        "bn": "ওটা ছোঁবেন না।"
      },
      {
        "en": "I will call my supervisor.",
        "bn": "আমি সুপারভাইজারকে ডাকছি।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কোম্পানি ও সাইটের নিয়ম এবং সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Radio, Phone & Clear Messages",
    "id": "sg-radio"
  }
};
