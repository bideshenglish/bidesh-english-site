window.LESSON = {
  "id": "pt-chem",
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
    "নতুন পেইন্টার",
    "দক্ষ পেইন্টার",
    "ভরসার পেইন্টার"
  ],
  "who": "পেইন্টার",
  "title": "Paint, Thinners, Labels & Fumes",
  "titleBn": "রং, থিনার, লেবেল ও গ্যাস",
  "scene": "OSHA: তেল-রং ও থিনার থেকে গ্যাস মাথাব্যথা, বমিভাব, মাথা ঘোরা ঘটাতে পারে; অনেক থিনারে সহজে আগুন ধরে। লেবেল ও SDS পড়ুন।",
  "hook": {
    "en": "Read the label. Open the windows.",
    "bn": "লেবেল পড়ো। জানালা খোলো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "I cannot read this label.",
      "bn": "আমি এই লেবেল পড়তে পারছি না।",
      "pr": "আই ক্যান নট রিড দিস লেবেল।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The smell is too strong.",
      "bn": "গন্ধ খুব তীব্র।",
      "pr": "দ্য স্মেল ইজ টু স্ট্রং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I have a headache. I feel dizzy.",
      "bn": "আমার মাথাব্যথা। মাথা ঘুরছে।",
      "pr": "আই হ্যাভ আ হেডেক। আই ফিল ডিজি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can we open the windows?",
      "bn": "জানালা খুলতে পারি?",
      "pr": "ক্যান উই ওপেন দ্য উইন্ডোজ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the safety data sheet?",
      "bn": "নিরাপত্তা তথ্যপত্র (SDS) কোথায়?",
      "pr": "হোয়ার ইজ দ্য সেইফটি ডেটা শিট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The paint got on my skin.",
      "bn": "রং আমার চামড়ায় লেগেছে।",
      "pr": "দ্য পেইন্ট গট অন মাই স্কিন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Read the label before you use it.",
      "bn": "ব্যবহারের আগে লেবেল পড়ো।",
      "pr": "রিড দ্য লেবেল বিফোর ইউ ইউজ ইট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Open the windows. Use a fan.",
      "bn": "জানালা খোলো। ফ্যান চালাও।",
      "pr": "ওপেন দ্য উইন্ডোজ। ইউজ আ ফ্যান।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Keep the tin closed. Keep it away from fire.",
      "bn": "টিন বন্ধ রাখো। আগুন থেকে দূরে রাখো।",
      "pr": "কিপ দ্য টিন ক্লোজড। কিপ ইট অ্যাওয়ে ফ্রম ফায়ার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Go out to the fresh air.",
      "bn": "খোলা বাতাসে যাও।",
      "pr": "গো আউট টু দ্য ফ্রেশ এয়ার।"
    }
  ],
  "traps": [
    {
      "title": "Label, Table, Cable",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Label",
          "note": "লেবেল",
          "say": "Label"
        },
        {
          "en": "Table",
          "note": "টেবিল",
          "say": "Table"
        },
        {
          "en": "Cable",
          "note": "তার",
          "say": "Cable"
        }
      ],
      "tip": "\"a label\" মানে টিনের গায়ের লেবেল।"
    },
    {
      "title": "Fumes, Fuse, Fun",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Fumes",
          "note": "ক্ষতিকর গ্যাস",
          "say": "Fumes"
        },
        {
          "en": "Fuse",
          "note": "ফিউজ",
          "say": "Fuse"
        },
        {
          "en": "Fun",
          "note": "মজা",
          "say": "Fun"
        }
      ],
      "tip": "\"fumes\" মানে ক্ষতিকর গ্যাস।"
    },
    {
      "title": "Dizzy, Busy, Easy",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Dizzy",
          "note": "মাথা ঘোরা",
          "say": "Dizzy"
        },
        {
          "en": "Busy",
          "note": "ব্যস্ত",
          "say": "Busy"
        },
        {
          "en": "Easy",
          "note": "সহজ",
          "say": "Easy"
        }
      ],
      "tip": "\"dizzy\" মানে মাথা ঘোরা।"
    }
  ],
  "listening": [
    {
      "say": "Read the label before you use it.",
      "options": [
        {
          "t": "ব্যবহারের আগে লেবেল পড়ো",
          "ok": true
        },
        {
          "t": "না পড়েই ব্যবহার করো",
          "ok": false
        },
        {
          "t": "লেবেল ছিঁড়ে ফেলো",
          "ok": false
        }
      ],
      "why": "before মানে আগে।"
    },
    {
      "say": "Open the windows. Use a fan.",
      "options": [
        {
          "t": "জানালা খোলো। ফ্যান চালাও",
          "ok": true
        },
        {
          "t": "জানালা বন্ধ করো",
          "ok": false
        },
        {
          "t": "ফ্যান বন্ধ করো",
          "ok": false
        }
      ],
      "why": "open মানে খোলা।"
    },
    {
      "say": "Keep the tin closed. Keep it away from fire.",
      "options": [
        {
          "t": "টিন বন্ধ রাখো। আগুন থেকে দূরে রাখো",
          "ok": true
        },
        {
          "t": "টিন আগুনের কাছে রাখো",
          "ok": false
        },
        {
          "t": "টিন খোলা রাখো",
          "ok": false
        }
      ],
      "why": "away মানে দূরে।"
    },
    {
      "say": "Go out to the fresh air.",
      "options": [
        {
          "t": "খোলা বাতাসে যাও",
          "ok": true
        },
        {
          "t": "ভেতরে থাকো",
          "ok": false
        },
        {
          "t": "আরও গন্ধ নাও",
          "ok": false
        }
      ],
      "why": "fresh air মানে খোলা বাতাস।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"লেবেল\" (ইংরেজিতে লিখুন)",
      "answers": [
        "label"
      ],
      "show": "Label",
      "why": "Label = লেবেল।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Can we open the windows?",
      "answers": [
        "can we open the windows"
      ],
      "show": "Can we open the windows?",
      "why": "windows = জানালা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Keep the tin ___.",
      "answers": [
        "closed"
      ],
      "show": "closed",
      "why": "closed = বন্ধ।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "মাথা ঘুরলে কোন ক্রমে?",
      "steps": [
        {
          "en": "Stop work",
          "bn": "কাজ থামুন"
        },
        {
          "en": "Go to the fresh air",
          "bn": "খোলা বাতাসে যান"
        },
        {
          "en": "Tell the foreman",
          "bn": "ফোরম্যানকে জানান"
        },
        {
          "en": "Do not go back until safe",
          "bn": "নিরাপদ না হলে ফিরবেন না"
        }
      ],
      "why": "OSHA: গ্যাসে মাথা ঘোরা ও বমিভাব ঘটতে পারে।"
    },
    {
      "ask": "নতুন রংয়ের টিন হাতে এসেছে। কী করবেন?",
      "steps": [
        {
          "en": "Look at the label",
          "bn": "লেবেল দেখুন"
        },
        {
          "en": "Read the signal word",
          "bn": "সাবধানবাণী পড়ুন"
        },
        {
          "en": "Ask about the data sheet",
          "bn": "SDS-এর কথা জিজ্ঞেস করুন"
        },
        {
          "en": "Then open the tin",
          "bn": "তারপর টিন খুলুন"
        }
      ],
      "why": "OSHA: প্রতিবার লেবেল পড়ুন।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "ঘর বন্ধ, গন্ধ তীব্র, মাথা ঘুরছে।",
      "options": [
        {
          "t": "I continue. (চালিয়ে যাই)",
          "ok": true
        },
        {
          "t": "I go to fresh air. (খোলা বাতাসে যাই)",
          "ok": false
        },
        {
          "t": "I tell the foreman. (জানাই)",
          "ok": false
        }
      ],
      "why": "Safework Victoria: বদ্ধ ঘরে গ্যাস জমে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "হাতে রং লেগেছে, থিনার দিয়ে ধোবেন।",
      "options": [
        {
          "t": "I use thinner. (থিনার দিই)",
          "ok": true
        },
        {
          "t": "I ask the foreman. (জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I read the label. (লেবেল পড়ি)",
          "ok": false
        }
      ],
      "why": "Safework Victoria: থিনার দিয়ে হাত ধোবেন না।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "টিন খোলা, পাশে কেউ ধূমপান করছে।",
      "options": [
        {
          "t": "I ignore. (উপেক্ষা করি)",
          "ok": true
        },
        {
          "t": "I tell him to stop. (থামাতে বলি)",
          "ok": false
        },
        {
          "t": "I close the tin. (টিন বন্ধ করি)",
          "ok": false
        }
      ],
      "why": "অনেক থিনারে সহজে আগুন ধরে।"
    }
  ],
  "speak": [
    1,
    2,
    3
  ],
  "dialogue": [
    {
      "boss": "Can you read this label?",
      "bn": "তুমি কি এই লেবেল পড়তে পারো?",
      "choices": [
        {
          "stars": 3,
          "en": "Not all of it, sir. Please help me.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "A little.",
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
      "boss": "Why are you outside?",
      "bn": "তুমি বাইরে কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "I feel dizzy, sir. The smell is too strong.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Tired.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "No reason.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Use thinner to clean your hands.",
      "bn": "থিনার দিয়ে হাত ধোও।",
      "choices": [
        {
          "stars": 3,
          "en": "Sir, may I ask first? I think it is not safe.",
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
    },
    {
      "boss": "Close the windows. It is cold.",
      "bn": "জানালা বন্ধ করো। ঠান্ডা।",
      "choices": [
        {
          "stars": 3,
          "en": "Sir, the smell is strong. Can we open one?",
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
      "q": "থিনার দিয়ে হাত ধোওয়া ঠিক।",
      "a": false,
      "why": "Safework Victoria: ধোবেন না।"
    },
    {
      "q": "\"Fumes\" মানে ক্ষতিকর গ্যাস।",
      "a": true,
      "why": "fumes।"
    },
    {
      "q": "OSHA: প্রতিবার লেবেল পড়া উচিত।",
      "a": true,
      "why": "সূত্র: OSHA।"
    },
    {
      "q": "মাথা ঘুরলে খোলা বাতাসে যেতে হবে।",
      "a": true,
      "why": "জানান।"
    },
    {
      "q": "শ্বাসযন্ত্র (রেসপিরেটর) প্রশিক্ষণ ছাড়াই পরলে চলে।",
      "a": false,
      "why": "OSHA: ফিট টেস্ট ও প্রশিক্ষণ লাগে।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "I cannot read this label.",
        "bn": "আমি এই লেবেল পড়তে পারছি না।"
      },
      {
        "en": "Can we open the windows?",
        "bn": "জানালা খুলতে পারি?"
      },
      {
        "en": "I have a headache. I feel dizzy.",
        "bn": "আমার মাথাব্যথা। মাথা ঘুরছে।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Sanding, Old Paint & Dust",
    "id": "pt-dust"
  }
};
