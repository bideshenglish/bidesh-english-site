window.LESSON = {
  "id": "fac-floor",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    1,
    2,
    3,
    6,
    7
  ],
  "ranks": [
    "নতুন অপারেটর",
    "দক্ষ অপারেটর",
    "ভরসার অপারেটর"
  ],
  "who": "মেশিন অপারেটর",
  "title": "Factory Floor, Machines & Parts",
  "titleBn": "কারখানার ফ্লোর, মেশিন ও যন্ত্রাংশ",
  "scene": "মেশিনের নাম, বোতাম আর লাইনের শব্দ জানলে লিডারের নির্দেশ প্রথম দিনেই বুঝবেন।",
  "hook": {
    "en": "Press the green button to start.",
    "bn": "চালু করতে সবুজ বোতাম চাপো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Which machine should I use?",
      "bn": "আমি কোন মেশিন ব্যবহার করব?",
      "pr": "হুইচ মেশিন শুড আই ইউজ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the switch?",
      "bn": "সুইচ কোথায়?",
      "pr": "হোয়্যার ইজ দ্য সুইচ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Which button is for stop?",
      "bn": "কোন বোতামটা থামানোর?",
      "pr": "হুইচ বাটন ইজ ফর স্টপ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please show me how it works.",
      "bn": "দয়া করে দেখিয়ে দিন এটা কীভাবে কাজ করে।",
      "pr": "প্লিজ শো মি হাউ ইট ওয়ার্কস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where do I put the finished parts?",
      "bn": "তৈরি যন্ত্রাংশ কোথায় রাখব?",
      "pr": "হোয়্যার ডু আই পুট দ্য ফিনিশড পার্টস?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I have not used this machine before.",
      "bn": "আমি আগে এই মেশিন চালাইনি।",
      "pr": "আই হ্যাভ নট ইউজড দিস মেশিন বিফোর।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Press the green button to start.",
      "bn": "চালু করতে সবুজ বোতাম চাপো।",
      "pr": "প্রেস দ্য গ্রিন বাটন টু স্টার্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Press the red button to stop.",
      "bn": "থামাতে লাল বোতাম চাপো।",
      "pr": "প্রেস দ্য রেড বাটন টু স্টপ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the parts on the belt.",
      "bn": "যন্ত্রাংশ বেল্টে রাখো।",
      "pr": "পুট দ্য পার্টস অন দ্য বেল্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Keep your station clean.",
      "bn": "তোমার জায়গা পরিষ্কার রাখো।",
      "pr": "কিপ ইওর স্টেশন ক্লিন।"
    }
  ],
  "traps": [
    {
      "title": "Button, Butter, Better",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Button",
          "note": "বোতাম",
          "say": "Button"
        },
        {
          "en": "Butter",
          "note": "মাখন",
          "say": "Butter"
        },
        {
          "en": "Better",
          "note": "ভালো",
          "say": "Better"
        }
      ],
      "tip": "\"Press the button\" মানে বোতাম চাপো।"
    },
    {
      "title": "Belt, Bell, Built",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Belt",
          "note": "বেল্ট, ফিতা",
          "say": "Belt"
        },
        {
          "en": "Bell",
          "note": "ঘণ্টা",
          "say": "Bell"
        },
        {
          "en": "Built",
          "note": "তৈরি",
          "say": "Built"
        }
      ],
      "tip": "\"conveyor belt\" মানে চলন্ত বেল্ট।"
    },
    {
      "title": "Part, Park, Pack",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Part",
          "note": "যন্ত্রাংশ, অংশ",
          "say": "Part"
        },
        {
          "en": "Park",
          "note": "গাড়ি রাখা",
          "say": "Park"
        },
        {
          "en": "Pack",
          "note": "মোড়ক করা",
          "say": "Pack"
        }
      ],
      "tip": "\"parts\" মানে যন্ত্রাংশ।"
    }
  ],
  "listening": [
    {
      "say": "Press the green button to start.",
      "options": [
        {
          "t": "চালু করতে সবুজ বোতাম চাপো",
          "ok": true
        },
        {
          "t": "থামাতে সবুজ বোতাম চাপো",
          "ok": false
        },
        {
          "t": "বোতাম ভেঙে ফেলো",
          "ok": false
        }
      ],
      "why": "green মানে সবুজ। start মানে চালু।"
    },
    {
      "say": "Press the red button to stop.",
      "options": [
        {
          "t": "থামাতে লাল বোতাম চাপো",
          "ok": true
        },
        {
          "t": "চালু করতে লাল বোতাম চাপো",
          "ok": false
        },
        {
          "t": "লাল বোতাম ছুঁয়ো না",
          "ok": false
        }
      ],
      "why": "red মানে লাল। stop মানে থামা।"
    },
    {
      "say": "Put the parts on the belt.",
      "options": [
        {
          "t": "যন্ত্রাংশ বেল্টে রাখো",
          "ok": true
        },
        {
          "t": "যন্ত্রাংশ ফেলে দাও",
          "ok": false
        },
        {
          "t": "বেল্ট খুলে ফেলো",
          "ok": false
        }
      ],
      "why": "parts মানে যন্ত্রাংশ।"
    },
    {
      "say": "Keep your station clean.",
      "options": [
        {
          "t": "তোমার জায়গা পরিষ্কার রাখো",
          "ok": true
        },
        {
          "t": "তোমার জায়গা নোংরা রাখো",
          "ok": false
        },
        {
          "t": "জায়গা ছেড়ে যাও",
          "ok": false
        }
      ],
      "why": "station মানে কাজের জায়গা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"বোতাম\" (ইংরেজিতে লিখুন)",
      "answers": [
        "button"
      ],
      "show": "Button",
      "why": "Button = বোতাম।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Press the red button to stop.",
      "answers": [
        "press the red button to stop"
      ],
      "show": "Press the red button to stop.",
      "why": "stop = থামা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Where is the ___?",
      "answers": [
        "switch"
      ],
      "show": "switch",
      "why": "switch = সুইচ।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "নতুন মেশিনে প্রথম দিন। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Say: I have not used this machine before",
          "bn": "বলুন: আমি আগে চালাইনি"
        },
        {
          "en": "Ask: Please show me",
          "bn": "বলুন: দেখিয়ে দিন"
        },
        {
          "en": "Learn the stop button first",
          "bn": "আগে থামানোর বোতাম শিখুন"
        },
        {
          "en": "Start only when the leader says",
          "bn": "লিডার বললে তবেই চালু করুন"
        }
      ],
      "why": "থামানোর বোতাম আগে শেখা জরুরি।"
    },
    {
      "ask": "কাজ শেষ। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Stop the machine",
          "bn": "মেশিন থামান"
        },
        {
          "en": "Put the finished parts in the box",
          "bn": "তৈরি যন্ত্রাংশ বাক্সে রাখুন"
        },
        {
          "en": "Clean your station",
          "bn": "জায়গা পরিষ্কার করুন"
        },
        {
          "en": "Tell the leader: I have finished",
          "bn": "লিডারকে জানান: শেষ করেছি"
        }
      ],
      "why": "পরিষ্কার জায়গা পরের শিফটকে সাহায্য করে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "মেশিন কীভাবে চালাতে হয় জানেন না।",
      "options": [
        {
          "t": "I press buttons and try. (বোতাম টিপে দেখি)",
          "ok": true
        },
        {
          "t": "I ask the leader. (লিডারকে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I watch first. (আগে দেখি)",
          "ok": false
        }
      ],
      "why": "না জেনে চালালে আঘাত হতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "কোন বোতাম থামানোর বুঝতে পারছেন না।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I ask: Which button is for stop? (জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I do not start. (চালু করি না)",
          "ok": false
        }
      ],
      "why": "আগে জেনে নিন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "কাজ শেষ, জায়গা নোংরা।",
      "options": [
        {
          "t": "I leave it. (রেখে যাই)",
          "ok": true
        },
        {
          "t": "I clean it. (পরিষ্কার করি)",
          "ok": false
        },
        {
          "t": "I put parts in the box. (যন্ত্রাংশ বাক্সে রাখি)",
          "ok": false
        }
      ],
      "why": "পরিষ্কার জায়গা নিরাপদ।"
    }
  ],
  "speak": [
    0,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "Can you use this machine?",
      "bn": "তুমি কি এই মেশিন চালাতে পারো?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. I have not used it before. Please show me.",
          "reply": "Okay. Watch me.",
          "replyBn": "ঠিক আছে। দেখো।",
          "tip": "দারুণ! সৎ উত্তর।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Show me.",
          "replyBn": "দেখাও।",
          "tip": "না জেনে \"yes\" বলবেন না।"
        },
        {
          "stars": 1,
          "en": "I will try.",
          "reply": "No. Wait.",
          "replyBn": "না। অপেক্ষা করো।",
          "tip": "না শিখে চেষ্টা বিপজ্জনক।"
        }
      ]
    },
    {
      "boss": "Press the green button.",
      "bn": "সবুজ বোতাম চাপো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Green button. Which one is for stop?",
          "reply": "The red one.",
          "replyBn": "লালটা।",
          "tip": "দারুণ! থামানোর বোতামও জেনে নিলেন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Go.",
          "replyBn": "যাও।",
          "tip": "থামানোর বোতামও জিজ্ঞেস করুন।"
        },
        {
          "stars": 1,
          "en": "Which one?",
          "reply": "Green.",
          "replyBn": "সবুজ।",
          "tip": "\"Which one is green?\" বলে দেখে নিন।"
        }
      ]
    },
    {
      "boss": "Where do the finished parts go?",
      "bn": "তৈরি যন্ত্রাংশ কোথায় যায়?",
      "choices": [
        {
          "stars": 3,
          "en": "In the blue box, sir. I put them there.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! জায়গা বললেন।"
        },
        {
          "stars": 2,
          "en": "In the box.",
          "reply": "Which box?",
          "replyBn": "কোন বাক্স?",
          "tip": "বাক্সের রঙ বলুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Ask me.",
          "replyBn": "আমাকে জিজ্ঞেস করো।",
          "tip": "জিজ্ঞেস করে নিন।"
        }
      ]
    },
    {
      "boss": "Is your station clean?",
      "bn": "তোমার জায়গা কি পরিষ্কার?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I cleaned it and put the parts away.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! পরিষ্কার উত্তর।"
        },
        {
          "stars": 2,
          "en": "Almost.",
          "reply": "Finish it.",
          "replyBn": "শেষ করো।",
          "tip": "কত সময় লাগবে বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Why not?",
          "replyBn": "কেন না?",
          "tip": "কারণ বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "না জানলে মেশিন আন্দাজে চালানো ঠিক।",
      "a": false,
      "why": "জিজ্ঞেস করুন ও শিখে নিন।"
    },
    {
      "q": "থামানোর বোতাম আগে চিনে নেওয়া উচিত।",
      "a": true,
      "why": "বিপদে সঙ্গে সঙ্গে থামানো যায়।"
    },
    {
      "q": "\"Press\" মানে চাপা।",
      "a": true,
      "why": "press = চাপা।"
    },
    {
      "q": "কাজ শেষে জায়গা পরিষ্কার রাখা ভালো।",
      "a": true,
      "why": "পরের শিফটকে সাহায্য করে।"
    },
    {
      "q": "\"Belt\" মানে বেল্ট।",
      "a": true,
      "why": "belt = বেল্ট।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Which button is for stop?",
        "bn": "কোন বোতামটা থামানোর?"
      },
      {
        "en": "Please show me how it works.",
        "bn": "দয়া করে দেখিয়ে দিন এটা কীভাবে কাজ করে।"
      },
      {
        "en": "I have not used this machine before.",
        "bn": "আমি আগে এই মেশিন চালাইনি।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কারখানার নিয়ম ও লাইন লিডারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Starting & Stopping Machines Safely",
    "id": "fac-start"
  }
};
