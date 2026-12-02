window.LESSON = {
  "id": "el-test",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    2,
    4,
    5
  ],
  "ranks": [
    "নতুন ইলেকট্রিশিয়ান",
    "দক্ষ ইলেকট্রিশিয়ান",
    "ভরসার ইলেকট্রিশিয়ান"
  ],
  "who": "ইলেকট্রিশিয়ান",
  "title": "Testing & Finding Faults",
  "titleBn": "পরীক্ষা ও ত্রুটি খোঁজা",
  "scene": "বাতি জ্বলছে না, ব্রেকার ট্রিপ করছে। কী হয়েছে, কোথায়, জানাতে ও বুঝতে শিখুন।",
  "hook": {
    "en": "The light is not working. The breaker keeps tripping.",
    "bn": "বাতি জ্বলছে না। ব্রেকার বারবার ট্রিপ করছে।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "The light is not working.",
      "bn": "বাতি জ্বলছে না।",
      "pr": "দ্য লাইট ইজ নট ওয়ার্কিং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The breaker keeps tripping.",
      "bn": "ব্রেকার বারবার ট্রিপ করছে।",
      "pr": "দ্য ব্রেকার কিপস ট্রিপিং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "There is a burning smell.",
      "bn": "পোড়া গন্ধ আসছে।",
      "pr": "দেয়ার ইজ আ বার্নিং স্মেল।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The wire is hot.",
      "bn": "তারটা গরম।",
      "pr": "দ্য ওয়ার ইজ হট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please switch off the power now.",
      "bn": "এখনই পাওয়ার বন্ধ করুন, প্লিজ।",
      "pr": "প্লিজ সুইচ অফ দ্য পাওয়ার নাউ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will find the fault.",
      "bn": "আমি ত্রুটিটা খুঁজব।",
      "pr": "আই উইল ফাইন্ড দ্য ফল্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "When did it stop?",
      "bn": "কখন বন্ধ হলো?",
      "pr": "হোয়েন ডিড ইট স্টপ?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Is it the whole room or one light?",
      "bn": "পুরো ঘর না একটা বাতি?",
      "pr": "ইজ ইট দ্য হোল রুম অর ওয়ান লাইট?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Check the bulb first.",
      "bn": "আগে বাল্ব দেখো।",
      "pr": "চেক দ্য বাল্ব ফার্স্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not reset the breaker again and again.",
      "bn": "বারবার ব্রেকার চালু করো না।",
      "pr": "ডু নট রিসেট দ্য ব্রেকার অ্যাগেইন অ্যান্ড অ্যাগেইন।"
    }
  ],
  "traps": [
    {
      "title": "Trip, Drip, Tip",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Trip",
          "note": "ট্রিপ (ব্রেকার বন্ধ হওয়া)",
          "say": "Trip"
        },
        {
          "en": "Drip",
          "note": "ফোঁটা ফোঁটা পড়া",
          "say": "Drip"
        },
        {
          "en": "Tip",
          "note": "মাথা",
          "say": "Tip"
        }
      ],
      "tip": "ব্রেকারে \"trip\" মানে নিজে বন্ধ হয়ে যাওয়া।"
    },
    {
      "title": "Fault, Fall, Fold",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Fault",
          "note": "ত্রুটি",
          "say": "Fault"
        },
        {
          "en": "Fall",
          "note": "পড়া",
          "say": "Fall"
        },
        {
          "en": "Fold",
          "note": "ভাঁজ",
          "say": "Fold"
        }
      ],
      "tip": "\"a fault\" মানে ত্রুটি।"
    },
    {
      "title": "Smell, Small, Spell",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Smell",
          "note": "গন্ধ",
          "say": "Smell"
        },
        {
          "en": "Small",
          "note": "ছোট",
          "say": "Small"
        },
        {
          "en": "Spell",
          "note": "বানান",
          "say": "Spell"
        }
      ],
      "tip": "\"a burning smell\" মানে পোড়া গন্ধ।"
    }
  ],
  "listening": [
    {
      "say": "When did it stop?",
      "options": [
        {
          "t": "কখন বন্ধ হলো",
          "ok": true
        },
        {
          "t": "কেন বন্ধ করলে",
          "ok": false
        },
        {
          "t": "কোথায় যাবে",
          "ok": false
        }
      ],
      "why": "when মানে কখন।"
    },
    {
      "say": "Is it the whole room or one light?",
      "options": [
        {
          "t": "পুরো ঘর না একটা বাতি",
          "ok": true
        },
        {
          "t": "ঘর ছোট না বড়",
          "ok": false
        },
        {
          "t": "বাতি কিনেছ কি",
          "ok": false
        }
      ],
      "why": "whole মানে পুরো।"
    },
    {
      "say": "Check the bulb first.",
      "options": [
        {
          "t": "আগে বাল্ব দেখো",
          "ok": true
        },
        {
          "t": "আগে ব্রেকার কাটো",
          "ok": false
        },
        {
          "t": "বাল্ব ভাঙো",
          "ok": false
        }
      ],
      "why": "bulb মানে বাল্ব।"
    },
    {
      "say": "Do not reset the breaker again and again.",
      "options": [
        {
          "t": "বারবার ব্রেকার চালু করো না",
          "ok": true
        },
        {
          "t": "বারবার ব্রেকার চালু করো",
          "ok": false
        },
        {
          "t": "ব্রেকার ভেঙে ফেলো",
          "ok": false
        }
      ],
      "why": "again and again মানে বারবার।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ত্রুটি\" (ইংরেজিতে লিখুন)",
      "answers": [
        "fault",
        "problem"
      ],
      "show": "Fault",
      "why": "Fault = ত্রুটি।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "There is a burning smell.",
      "answers": [
        "there is a burning smell"
      ],
      "show": "There is a burning smell.",
      "why": "burning = পোড়া।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "The breaker keeps ___.",
      "answers": [
        "tripping"
      ],
      "show": "tripping",
      "why": "tripping = ট্রিপ করা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "ঘরে পোড়া গন্ধ পেলেন। কোন ক্রমে?",
      "steps": [
        {
          "en": "Do not touch the wires",
          "bn": "তার ছোঁবেন না"
        },
        {
          "en": "Switch off the power if it is safe",
          "bn": "নিরাপদ হলে পাওয়ার বন্ধ করুন"
        },
        {
          "en": "Tell people to move away",
          "bn": "মানুষকে সরে যেতে বলুন"
        },
        {
          "en": "Tell your supervisor and call for help if there is fire",
          "bn": "সুপারভাইজারকে জানান, আগুন থাকলে সাহায্য ডাকুন"
        }
      ],
      "why": "আগুনের ঝুঁকি। নিজে ঝুঁকি নেবেন না।"
    },
    {
      "ask": "ব্রেকার ট্রিপ করছে। কী করবেন?",
      "steps": [
        {
          "en": "Do not reset again and again",
          "bn": "বারবার চালু করবেন না"
        },
        {
          "en": "Switch off and lock the breaker",
          "bn": "বন্ধ করে তালা দিন"
        },
        {
          "en": "Look for the fault",
          "bn": "ত্রুটি খুঁজুন"
        },
        {
          "en": "Tell your supervisor",
          "bn": "সুপারভাইজারকে জানান"
        }
      ],
      "why": "ব্রেকার ট্রিপ মানে কোথাও সমস্যা আছে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "ব্রেকার ট্রিপ করছে, আপনি বারবার চালু করছেন।",
      "options": [
        {
          "t": "I keep resetting. (চালুই করে যাই)",
          "ok": true
        },
        {
          "t": "I stop and find the fault. (থেমে ত্রুটি খুঁজি)",
          "ok": false
        },
        {
          "t": "I tell my supervisor. (জানাই)",
          "ok": false
        }
      ],
      "why": "ট্রিপ মানে সতর্কতা।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "তারটা গরম।",
      "options": [
        {
          "t": "I touch it again. (আবার ছুঁই)",
          "ok": true
        },
        {
          "t": "I switch off the power. (পাওয়ার বন্ধ করি)",
          "ok": false
        },
        {
          "t": "I tell my supervisor. (জানাই)",
          "ok": false
        }
      ],
      "why": "গরম তার আগুনের সংকেত।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "পোড়া গন্ধ, কিন্তু কাজ বাকি।",
      "options": [
        {
          "t": "I continue. (চালিয়ে যাই)",
          "ok": true
        },
        {
          "t": "I stop and report. (থেমে জানাই)",
          "ok": false
        },
        {
          "t": "I tell people. (সবাইকে সরাই)",
          "ok": false
        }
      ],
      "why": "গন্ধ সংকেত।"
    }
  ],
  "speak": [
    1,
    2,
    4
  ],
  "dialogue": [
    {
      "boss": "What is the problem?",
      "bn": "সমস্যা কী?",
      "choices": [
        {
          "stars": 3,
          "en": "The light is not working, sir. I will check the bulb first.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Light problem.",
          "reply": "Which one?",
          "replyBn": "কোনটা?",
          "tip": "পরিষ্কার বলুন।"
        },
        {
          "stars": 1,
          "en": "Don't know.",
          "reply": "Check!",
          "replyBn": "দেখো!",
          "tip": "দেখে জানান।"
        }
      ]
    },
    {
      "boss": "Why is the breaker tripping?",
      "bn": "ব্রেকার কেন ট্রিপ করছে?",
      "choices": [
        {
          "stars": 3,
          "en": "I do not know yet, sir. I will switch it off and find the fault.",
          "reply": "Good. Be careful.",
          "replyBn": "ভালো। সাবধান।",
          "tip": "দারুণ! সৎ ও নিরাপদ।"
        },
        {
          "stars": 2,
          "en": "Maybe the heater.",
          "reply": "Check.",
          "replyBn": "দেখো।",
          "tip": "আন্দাজ নয়।"
        },
        {
          "stars": 1,
          "en": "I will switch it on.",
          "reply": "No!",
          "replyBn": "না!",
          "tip": "বারবার চালু করবেন না।"
        }
      ]
    },
    {
      "boss": "Do you smell something?",
      "bn": "তুমি কি কিছুর গন্ধ পাচ্ছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. A burning smell. I will switch off the power.",
          "reply": "Good. Move away.",
          "replyBn": "ভালো। সরে যাও।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "A little.",
          "reply": "Check.",
          "replyBn": "দেখো।",
          "tip": "সাথে সাথে জানান।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Smell again.",
          "replyBn": "আবার দেখো।",
          "tip": "সচেতন থাকুন।"
        }
      ]
    },
    {
      "boss": "Is the wire hot?",
      "bn": "তারটা কি গরম?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will not touch it. I am switching off the power.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I think so.",
          "reply": "Careful.",
          "replyBn": "সাবধান।",
          "tip": "না ছুঁয়ে বলুন।"
        },
        {
          "stars": 1,
          "en": "I touched it.",
          "reply": "Stop!",
          "replyBn": "থামো!",
          "tip": "ছোঁবেন না।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "ব্রেকার ট্রিপ করলে বারবার চালু করা উচিত।",
      "a": false,
      "why": "ত্রুটি খুঁজুন।"
    },
    {
      "q": "পোড়া গন্ধ পেলে জানানো উচিত।",
      "a": true,
      "why": "আগুনের ঝুঁকি।"
    },
    {
      "q": "গরম তার ছুঁয়ে দেখা ভালো।",
      "a": false,
      "why": "ছোঁবেন না।"
    },
    {
      "q": "\"Fault\" মানে ত্রুটি।",
      "a": true,
      "why": "fault = ত্রুটি।"
    },
    {
      "q": "NIOSH: বিদ্যুতে ত্রুটি থেকে আগুন লাগতে পারে।",
      "a": true,
      "why": "সূত্র: NIOSH।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "The breaker keeps tripping.",
        "bn": "ব্রেকার বারবার ট্রিপ করছে।"
      },
      {
        "en": "There is a burning smell.",
        "bn": "পোড়া গন্ধ আসছে।"
      },
      {
        "en": "Please switch off the power now.",
        "bn": "এখনই পাওয়ার বন্ধ করুন, প্লিজ।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। যোগ্য ব্যক্তি ছাড়া বিদ্যুতের কাজ নয়। আপনার সাইটের নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Ladders, Wet Places, Power Lines & Shock",
    "id": "el-hazards"
  }
};
