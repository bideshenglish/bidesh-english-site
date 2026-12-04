window.LESSON = {
  "id": "cp-plans",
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
    "নতুন কার্পেন্টার",
    "দক্ষ কার্পেন্টার",
    "ভরসার কার্পেন্টার"
  ],
  "who": "কার্পেন্টার",
  "title": "Plans, Measuring & Marking",
  "titleBn": "নকশা পড়া, মাপা ও দাগ দেওয়া",
  "scene": "নকশা দেখে মাপ নেওয়া, চিহ্ন দেওয়া, লেভেল ও প্লাম্ব দেখা। দুবার মাপুন, একবার কাটুন।",
  "hook": {
    "en": "Measure twice, cut once.",
    "bn": "দুবার মাপো, একবার কাটো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Can you show me the drawing?",
      "bn": "আমাকে নকশাটা দেখাবেন?",
      "pr": "ক্যান ইউ শো মি দ্য ড্রয়িং?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How long is this board?",
      "bn": "এই তক্তা কত লম্বা?",
      "pr": "হাউ লং ইজ দিস বোর্ড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Let me measure it again.",
      "bn": "আমি আবার মাপি।",
      "pr": "লেট মি মেজার ইট অ্যাগেইন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where do I mark?",
      "bn": "আমি কোথায় দাগ দেব?",
      "pr": "হোয়ার ডু আই মার্ক?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is this level?",
      "bn": "এটা কি লেভেল?",
      "pr": "ইজ দিস লেভেল?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is it square?",
      "bn": "এটা কি ঠিক ৯০ ডিগ্রি কোণে?",
      "pr": "ইজ ইট স্কোয়ার?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Cut the board to this length.",
      "bn": "এই মাপে তক্তা কাটো।",
      "pr": "কাট দ্য বোর্ড টু দিস লেংথ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Mark the line with a pencil.",
      "bn": "পেনসিল দিয়ে দাগ দাও।",
      "pr": "মার্ক দ্য লাইন উইথ আ পেনসিল।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Check the level and the plumb.",
      "bn": "লেভেল ও প্লাম্ব দেখো।",
      "pr": "চেক দ্য লেভেল অ্যান্ড দ্য প্লাম।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Write down the measurements.",
      "bn": "মাপগুলো লিখে রাখো।",
      "pr": "রাইট ডাউন দ্য মেজারমেন্টস।"
    }
  ],
  "traps": [
    {
      "title": "Measure, Pleasure, Treasure",
      "intro": "শেষ অংশ কাছাকাছি।",
      "items": [
        {
          "en": "Measure",
          "note": "মাপা",
          "say": "Measure"
        },
        {
          "en": "Pleasure",
          "note": "আনন্দ",
          "say": "Pleasure"
        },
        {
          "en": "Treasure",
          "note": "ধন",
          "say": "Treasure"
        }
      ],
      "tip": "\"measure\" মানে মাপা।"
    },
    {
      "title": "Level, Lever, Label",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Level",
          "note": "সমতল",
          "say": "Level"
        },
        {
          "en": "Lever",
          "note": "লিভার",
          "say": "Lever"
        },
        {
          "en": "Label",
          "note": "লেবেল",
          "say": "Label"
        }
      ],
      "tip": "\"level\" মানে সমতল।"
    },
    {
      "title": "Square, Scare, Squirrel",
      "intro": "শুরুটা কাছাকাছি।",
      "items": [
        {
          "en": "Square",
          "note": "ঠিক কোণ, বর্গ",
          "say": "Square"
        },
        {
          "en": "Scare",
          "note": "ভয়",
          "say": "Scare"
        },
        {
          "en": "Squirrel",
          "note": "কাঠবিড়ালি",
          "say": "Squirrel"
        }
      ],
      "tip": "\"square\" মানে ঠিক ৯০ ডিগ্রি কোণ।"
    }
  ],
  "listening": [
    {
      "say": "Cut the board to this length.",
      "options": [
        {
          "t": "এই মাপে তক্তা কাটো",
          "ok": true
        },
        {
          "t": "তক্তা ফেলে দাও",
          "ok": false
        },
        {
          "t": "তক্তা জোড়ো",
          "ok": false
        }
      ],
      "why": "length মানে দৈর্ঘ্য।"
    },
    {
      "say": "Mark the line with a pencil.",
      "options": [
        {
          "t": "পেনসিল দিয়ে দাগ দাও",
          "ok": true
        },
        {
          "t": "পেনসিল ভেঙে ফেলো",
          "ok": false
        },
        {
          "t": "দাগ মুছে ফেলো",
          "ok": false
        }
      ],
      "why": "mark মানে দাগ।"
    },
    {
      "say": "Check the level and the plumb.",
      "options": [
        {
          "t": "লেভেল ও প্লাম্ব দেখো",
          "ok": true
        },
        {
          "t": "লেভেল ভেঙে ফেলো",
          "ok": false
        },
        {
          "t": "না দেখেই এগোও",
          "ok": false
        }
      ],
      "why": "check মানে দেখা।"
    },
    {
      "say": "Write down the measurements.",
      "options": [
        {
          "t": "মাপগুলো লিখে রাখো",
          "ok": true
        },
        {
          "t": "মাপ ভুলে যাও",
          "ok": false
        },
        {
          "t": "মাপ মুছে ফেলো",
          "ok": false
        }
      ],
      "why": "write down মানে লিখে রাখা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"মাপা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "measure"
      ],
      "show": "Measure",
      "why": "Measure = মাপা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Let me measure it again.",
      "answers": [
        "let me measure it again"
      ],
      "show": "Let me measure it again.",
      "why": "again = আবার।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Check the ___ and the plumb.",
      "answers": [
        "level"
      ],
      "show": "level",
      "why": "level = সমতল।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "একটা তক্তা কাটার আগে কোন ক্রমে?",
      "steps": [
        {
          "en": "Look at the drawing",
          "bn": "নকশা দেখুন"
        },
        {
          "en": "Measure the length",
          "bn": "দৈর্ঘ্য মাপুন"
        },
        {
          "en": "Mark with a pencil",
          "bn": "পেনসিলে দাগ দিন"
        },
        {
          "en": "Measure again before you cut",
          "bn": "কাটার আগে আবার মাপুন"
        }
      ],
      "why": "O*NET: কাঠ নির্দিষ্ট মাপে কাটা কার্পেন্টারের কাজ।"
    },
    {
      "ask": "নকশা আর জায়গার মাপ মিলছে না। কী করবেন?",
      "steps": [
        {
          "en": "Stop",
          "bn": "থামুন"
        },
        {
          "en": "Do not cut yet",
          "bn": "এখনই কাটবেন না"
        },
        {
          "en": "Tell the foreman",
          "bn": "ফোরম্যানকে জানান"
        },
        {
          "en": "Wait for the answer",
          "bn": "উত্তরের অপেক্ষা করুন"
        }
      ],
      "why": "ভুল কাটলে কাঠ নষ্ট ও টাকার ক্ষতি।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "মাপ নিয়ে সন্দেহ, কাটতে ইচ্ছে করছে।",
      "options": [
        {
          "t": "I cut. (কাটি)",
          "ok": true
        },
        {
          "t": "I measure again. (আবার মাপি)",
          "ok": false
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "ভুল কাটলে কাঠ নষ্ট।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "নকশা মিলছে না, নিজে মাপ বদলে নিতে চান।",
      "options": [
        {
          "t": "I change it. (বদলাই)",
          "ok": true
        },
        {
          "t": "I tell the foreman. (জানাই)",
          "ok": false
        },
        {
          "t": "I wait. (অপেক্ষা করি)",
          "ok": false
        }
      ],
      "why": "জিজ্ঞেস না করে বদলাবেন না।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "লেভেল না দেখেই ফ্রেম বসাতে চান।",
      "options": [
        {
          "t": "I fix it. (বসাই)",
          "ok": true
        },
        {
          "t": "I check the level first. (আগে লেভেল দেখি)",
          "ok": false
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "বাঁকা ফ্রেম পরে সমস্যা করে।"
    }
  ],
  "speak": [
    0,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "How long is the board?",
      "bn": "তক্তা কত লম্বা?",
      "choices": [
        {
          "stars": 3,
          "en": "Two meters, sir. I measured it twice.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "About two meters.",
          "reply": "Exactly?",
          "replyBn": "ঠিক ঠিক?",
          "tip": "ঠিক মাপ বলুন।"
        },
        {
          "stars": 1,
          "en": "No idea.",
          "reply": "Measure.",
          "replyBn": "মাপো।",
          "tip": "মেপে জানান।"
        }
      ]
    },
    {
      "boss": "Is the frame level?",
      "bn": "ফ্রেম কি লেভেল?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I checked with the level.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I think so.",
          "reply": "Check.",
          "replyBn": "দেখো।",
          "tip": "লেভেল দিয়ে দেখে বলুন।"
        },
        {
          "stars": 1,
          "en": "Don't know.",
          "reply": "Check now.",
          "replyBn": "এখনই দেখো।",
          "tip": "দেখে জানান।"
        }
      ]
    },
    {
      "boss": "Do you understand the drawing?",
      "bn": "নকশাটা কি বুঝেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Not fully, sir. Can you show me where to mark?",
          "reply": "Yes. Here.",
          "replyBn": "হ্যাঁ। এখানে।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "না বুঝলে বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Ask me.",
          "replyBn": "আমাকে জিজ্ঞেস করো।",
          "tip": "\"Can you show me?\" বলুন।"
        }
      ]
    },
    {
      "boss": "The drawing is different from the room.",
      "bn": "নকশা ঘরের সাথে মিলছে না।",
      "choices": [
        {
          "stars": 3,
          "en": "I will wait, sir. Please tell me what to do.",
          "reply": "Okay. I will check.",
          "replyBn": "ঠিক আছে। আমি দেখছি।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I will change it.",
          "reply": "No! Ask me.",
          "replyBn": "না! আমাকে জিজ্ঞেস করো।",
          "tip": "জিজ্ঞেস না করে নয়।"
        },
        {
          "stars": 1,
          "en": "Don't care.",
          "reply": "What?",
          "replyBn": "কী?",
          "tip": "দায়িত্বশীল হোন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "মাপ নিয়ে সন্দেহ থাকলে আবার মাপা ভালো।",
      "a": true,
      "why": "দুবার মাপুন।"
    },
    {
      "q": "নকশা না মিললে নিজে বদলে নেওয়া ঠিক।",
      "a": false,
      "why": "ফোরম্যানকে জানান।"
    },
    {
      "q": "\"Level\" মানে সমতল।",
      "a": true,
      "why": "level = সমতল।"
    },
    {
      "q": "O*NET: কার্পেন্টার নকশা পড়ে মালপত্র ঠিক করে।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "মাপ লিখে রাখা ভালো।",
      "a": true,
      "why": "ভুল কমে।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Can you show me the drawing?",
        "bn": "আমাকে নকশাটা দেখাবেন?"
      },
      {
        "en": "Let me measure it again.",
        "bn": "আমি আবার মাপি।"
      },
      {
        "en": "Is this level?",
        "bn": "এটা কি লেভেল?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Saws & Kickback Safety",
    "id": "cp-saws"
  }
};
