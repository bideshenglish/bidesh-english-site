window.LESSON = {
  "id": "el-install",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    2,
    3,
    5
  ],
  "ranks": [
    "নতুন ইলেকট্রিশিয়ান",
    "দক্ষ ইলেকট্রিশিয়ান",
    "ভরসার ইলেকট্রিশিয়ান"
  ],
  "who": "ইলেকট্রিশিয়ান",
  "title": "Installing Sockets, Switches & Lights",
  "titleBn": "সকেট, সুইচ ও বাতি বসানো",
  "scene": "বসানোর সময় ধাপে ধাপে কথা: আটকাও, জোড়ো, ঢেকে দাও। পাওয়ার বন্ধ থাকলেই শুরু।",
  "hook": {
    "en": "Fix the box, connect the wires, then cover it.",
    "bn": "বাক্স আটকাও, তার জোড়ো, তারপর ঢেকে দাও।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "I will fix the box to the wall.",
      "bn": "আমি বাক্সটা দেয়ালে আটকাব।",
      "pr": "আই উইল ফিক্স দ্য বক্স টু দ্য ওয়াল।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will connect the wires.",
      "bn": "আমি তারগুলো জোড়ব।",
      "pr": "আই উইল কানেক্ট দ্য ওয়ার্স।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is the connection tight?",
      "bn": "জোড়া কি শক্ত হয়েছে?",
      "pr": "ইজ দ্য কানেকশন টাইট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will put the cover on.",
      "bn": "আমি ঢাকনা লাগাব।",
      "pr": "আই উইল পুট দ্য কাভার অন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where do I fix the light?",
      "bn": "বাতি কোথায় লাগাব?",
      "pr": "হোয়ার ডু আই ফিক্স দ্য লাইট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The power is still off. I am working.",
      "bn": "পাওয়ার এখনো বন্ধ। আমি কাজ করছি।",
      "pr": "দ্য পাওয়ার ইজ স্টিল অফ। আই অ্যাম ওয়ার্কিং।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Strip the wire here.",
      "bn": "এখানে তারের ঢাকনা ছাড়াও।",
      "pr": "স্ট্রিপ দ্য ওয়ার হিয়ার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tighten the screw.",
      "bn": "স্ক্রু শক্ত করো।",
      "pr": "টাইটেন দ্য স্ক্রু।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Cover the loose end with tape.",
      "bn": "খোলা মাথা টেপ দিয়ে ঢাকো।",
      "pr": "কভার দ্য লুজ এন্ড উইথ টেপ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not leave wires open.",
      "bn": "তার খোলা রেখো না।",
      "pr": "ডু নট লিভ ওয়ার্স ওপেন।"
    }
  ],
  "traps": [
    {
      "title": "Fix, Six, Fits",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Fix",
          "note": "আটকানো, ঠিক করা",
          "say": "Fix"
        },
        {
          "en": "Six",
          "note": "ছয়",
          "say": "Six"
        },
        {
          "en": "Fits",
          "note": "মানায়",
          "say": "Fits"
        }
      ],
      "tip": "\"fix\" মানে আটকানো বা ঠিক করা।"
    },
    {
      "title": "Tight, Light, Right",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Tight",
          "note": "শক্ত",
          "say": "Tight"
        },
        {
          "en": "Light",
          "note": "বাতি, হালকা",
          "say": "Light"
        },
        {
          "en": "Right",
          "note": "ডান, ঠিক",
          "say": "Right"
        }
      ],
      "tip": "\"tight\" মানে শক্ত।"
    },
    {
      "title": "Cover, Cover up, Over",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Cover",
          "note": "ঢাকনা, ঢাকা",
          "say": "Cover"
        },
        {
          "en": "Cover up",
          "note": "লুকানো",
          "say": "Cover up"
        },
        {
          "en": "Over",
          "note": "উপর",
          "say": "Over"
        }
      ],
      "tip": "\"cover\" মানে ঢাকনা।"
    }
  ],
  "listening": [
    {
      "say": "Tighten the screw.",
      "options": [
        {
          "t": "স্ক্রু শক্ত করো",
          "ok": true
        },
        {
          "t": "স্ক্রু খোলো",
          "ok": false
        },
        {
          "t": "স্ক্রু ফেলো",
          "ok": false
        }
      ],
      "why": "tighten মানে শক্ত করা।"
    },
    {
      "say": "Strip the wire here.",
      "options": [
        {
          "t": "এখানে তারের ঢাকনা ছাড়াও",
          "ok": true
        },
        {
          "t": "তার কেটে ফেলো",
          "ok": false
        },
        {
          "t": "তার জোড়ো",
          "ok": false
        }
      ],
      "why": "strip মানে ঢাকনা ছাড়ানো।"
    },
    {
      "say": "Cover the loose end with tape.",
      "options": [
        {
          "t": "খোলা মাথা টেপ দিয়ে ঢাকো",
          "ok": true
        },
        {
          "t": "মাথা কেটে ফেলো",
          "ok": false
        },
        {
          "t": "টেপ ফেলে দাও",
          "ok": false
        }
      ],
      "why": "loose end মানে খোলা মাথা।"
    },
    {
      "say": "Do not leave wires open.",
      "options": [
        {
          "t": "তার খোলা রেখো না",
          "ok": true
        },
        {
          "t": "তার খোলা রাখো",
          "ok": false
        },
        {
          "t": "তার ফেলে দাও",
          "ok": false
        }
      ],
      "why": "open মানে খোলা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"শক্ত\" (ইংরেজিতে লিখুন)",
      "answers": [
        "tight"
      ],
      "show": "Tight",
      "why": "Tight = শক্ত।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "I will connect the wires.",
      "answers": [
        "i will connect the wires"
      ],
      "show": "I will connect the wires.",
      "why": "connect = জোড়া।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "I will put the ___ on.",
      "answers": [
        "cover"
      ],
      "show": "cover",
      "why": "cover = ঢাকনা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "একটা সকেট বসাবেন। কোন ক্রমে?",
      "steps": [
        {
          "en": "Check the power is off",
          "bn": "পাওয়ার বন্ধ কি না দেখুন"
        },
        {
          "en": "Fix the box to the wall",
          "bn": "বাক্স দেয়ালে আটকান"
        },
        {
          "en": "Connect the wires and tighten",
          "bn": "তার জোড়ুন ও শক্ত করুন"
        },
        {
          "en": "Put the cover on",
          "bn": "ঢাকনা লাগান"
        }
      ],
      "why": "আগে পাওয়ার বন্ধ, শেষে ঢাকনা।"
    },
    {
      "ask": "বসানোর পরে কোন ক্রমে দেখবেন?",
      "steps": [
        {
          "en": "Look at all the connections",
          "bn": "সব জোড়া দেখুন"
        },
        {
          "en": "Check no wire is open",
          "bn": "কোনো তার খোলা নেই দেখুন"
        },
        {
          "en": "Tell your supervisor",
          "bn": "সুপারভাইজারকে জানান"
        },
        {
          "en": "Ask to switch on the power",
          "bn": "পাওয়ার চালুর অনুরোধ করুন"
        }
      ],
      "why": "চালুর আগে আরেকবার দেখুন।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "তার জোড়া ঢিলা, কাজ শেষ করতে চান।",
      "options": [
        {
          "t": "I leave it. (রেখে দিই)",
          "ok": true
        },
        {
          "t": "I tighten it. (শক্ত করি)",
          "ok": false
        },
        {
          "t": "I check again. (আবার দেখি)",
          "ok": false
        }
      ],
      "why": "ঢিলা জোড়া গরম হয়ে আগুন ধরাতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "একটা তারের মাথা খোলা রয়ে গেছে।",
      "options": [
        {
          "t": "I leave it open. (খোলা রাখি)",
          "ok": true
        },
        {
          "t": "I cover it and report it. (ঢেকে জানাই)",
          "ok": false
        },
        {
          "t": "I ask my supervisor. (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "খোলা তার বিপজ্জনক।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "কেউ বলল \"পাওয়ার চালুই থাক, দ্রুত লাগিয়ে নাও\"।",
      "options": [
        {
          "t": "I do it. (করি)",
          "ok": true
        },
        {
          "t": "I say: I must switch off first. (বলি: আগে বন্ধ করব)",
          "ok": false
        },
        {
          "t": "I ask for a qualified person. (যোগ্য ব্যক্তি চাই)",
          "ok": false
        }
      ],
      "why": "চালু লাইনে কাজ নয়।"
    }
  ],
  "speak": [
    0,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "Is the connection tight?",
      "bn": "জোড়া কি শক্ত হয়েছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I tightened every screw.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I think so.",
          "reply": "Check.",
          "replyBn": "দেখো।",
          "tip": "আবার দেখে বলুন।"
        },
        {
          "stars": 1,
          "en": "Not sure.",
          "reply": "Check again.",
          "replyBn": "আবার দেখো।",
          "tip": "নিশ্চিত হোন।"
        }
      ]
    },
    {
      "boss": "Is the power off while you work?",
      "bn": "কাজের সময় পাওয়ার কি বন্ধ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. It is off and locked.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I think so.",
          "reply": "Test it!",
          "replyBn": "টেস্ট করো!",
          "tip": "টেস্ট করে বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Stop!",
          "replyBn": "থামো!",
          "tip": "কাজ বন্ধ করুন।"
        }
      ]
    },
    {
      "boss": "Is any wire left open?",
      "bn": "কোনো তার কি খোলা আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. I covered everything.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Maybe one.",
          "reply": "Check.",
          "replyBn": "দেখো।",
          "tip": "গিয়ে দেখে ঢেকে দিন।"
        },
        {
          "stars": 1,
          "en": "Yes.",
          "reply": "Cover it now.",
          "replyBn": "এখনই ঢাকো।",
          "tip": "এখনই ঢাকুন।"
        }
      ]
    },
    {
      "boss": "Fix the light in the middle of the room.",
      "bn": "বাতি ঘরের মাঝখানে লাগাও।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will fix it in the middle.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Where?",
          "reply": "Middle.",
          "replyBn": "মাঝখানে।",
          "tip": "আবার বলে নিন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Why?",
          "replyBn": "কেন?",
          "tip": "ভদ্রভাবে কারণ বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "ঢিলা জোড়া রেখে কাজ শেষ করা ঠিক।",
      "a": false,
      "why": "শক্ত করুন।"
    },
    {
      "q": "\"Tighten\" মানে শক্ত করা।",
      "a": true,
      "why": "tighten = শক্ত করা।"
    },
    {
      "q": "খোলা তার ঢেকে রাখা ভালো।",
      "a": true,
      "why": "OSHA: ইনসুলেশন ও গার্ডিং।"
    },
    {
      "q": "চালু লাইনে তাড়াতাড়ি কাজ করা ঠিক।",
      "a": false,
      "why": "পাওয়ার বন্ধ।"
    },
    {
      "q": "বসানোর পরে সব জোড়া আবার দেখা ভালো।",
      "a": true,
      "why": "নিরাপত্তা।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "I will fix the box to the wall.",
        "bn": "আমি বাক্সটা দেয়ালে আটকাব।"
      },
      {
        "en": "Is the connection tight?",
        "bn": "জোড়া কি শক্ত হয়েছে?"
      },
      {
        "en": "The power is still off. I am working.",
        "bn": "পাওয়ার এখনো বন্ধ। আমি কাজ করছি।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। যোগ্য ব্যক্তি ছাড়া বিদ্যুতের কাজ নয়। আপনার সাইটের নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Testing & Finding Faults",
    "id": "el-test"
  }
};
