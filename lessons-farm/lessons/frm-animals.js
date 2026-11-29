window.LESSON = {
  "id": "frm-animals",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    2,
    3,
    6,
    9
  ],
  "ranks": [
    "নতুন কৃষিকর্মী",
    "দক্ষ কৃষিকর্মী",
    "ভরসার কৃষিকর্মী"
  ],
  "who": "কৃষিকর্মী",
  "title": "Animals & Livestock",
  "titleBn": "পশুপালন",
  "scene": "গরু, ছাগল, মুরগি। খাওয়ানো, পরিষ্কার আর অসুস্থ পশুর কথা সুপারভাইজারকে বলতে শিখুন।",
  "hook": {
    "en": "The cow looks sick. Please check.",
    "bn": "গরুটাকে অসুস্থ মনে হচ্ছে। দয়া করে দেখুন।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "What time do I feed the animals?",
      "bn": "পশুদের কটায় খাওয়াব?",
      "pr": "হোয়াট টাইম ডু আই ফিড দ্য অ্যানিমালস?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How much food should I give?",
      "bn": "কতটা খাবার দেব?",
      "pr": "হাউ মাচ ফুড শুড আই গিভ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The cow looks sick.",
      "bn": "গরুটাকে অসুস্থ মনে হচ্ছে।",
      "pr": "দ্য কাউ লুকস সিক।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "It is not eating.",
      "bn": "সে খাচ্ছে না।",
      "pr": "ইট ইজ নট ইটিং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where can I wash my hands?",
      "bn": "আমি কোথায় হাত ধুতে পারি?",
      "pr": "হোয়্যার ক্যান আই ওয়াশ মাই হ্যান্ডস?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please tell me what to do.",
      "bn": "দয়া করে বলুন আমি কী করব।",
      "pr": "প্লিজ টেল মি হোয়াট টু ডু।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Feed the animals at six.",
      "bn": "ছয়টায় পশুদের খাওয়াও।",
      "pr": "ফিড দ্য অ্যানিমালস অ্যাট সিক্স।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Clean the barn every day.",
      "bn": "প্রতিদিন গোয়ালঘর পরিষ্কার করো।",
      "pr": "ক্লিন দ্য বার্ন এভরি ডে।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Keep the sick animal away from the others.",
      "bn": "অসুস্থ পশুকে অন্যদের থেকে আলাদা রাখো।",
      "pr": "কিপ দ্য সিক অ্যানিমাল অ্যাওয়ে ফ্রম দ্য আদারস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wash your hands after touching animals.",
      "bn": "পশু ছোঁয়ার পর হাত ধোও।",
      "pr": "ওয়াশ ইওর হ্যান্ডস আফটার টাচিং অ্যানিমালস।"
    }
  ],
  "traps": [
    {
      "title": "Cow, Cough, Cold",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Cow",
          "note": "গরু",
          "say": "Cow"
        },
        {
          "en": "Cough",
          "note": "কাশি",
          "say": "Cough"
        },
        {
          "en": "Cold",
          "note": "ঠান্ডা",
          "say": "Cold"
        }
      ],
      "tip": "\"The cow\" মানে গরু।"
    },
    {
      "title": "Feed, Fit, Feet",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Feed",
          "note": "খাওয়ানো",
          "say": "Feed"
        },
        {
          "en": "Fit",
          "note": "ঠিকমতো বসা, সুস্থ",
          "say": "Fit"
        },
        {
          "en": "Feet",
          "note": "পা",
          "say": "Feet"
        }
      ],
      "tip": "\"Feed the animals\" মানে পশুদের খাওয়াও।"
    },
    {
      "title": "Barn, Burn, Bone",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Barn",
          "note": "গোয়ালঘর, গোলাঘর",
          "say": "Barn"
        },
        {
          "en": "Burn",
          "note": "পোড়া",
          "say": "Burn"
        },
        {
          "en": "Bone",
          "note": "হাড়",
          "say": "Bone"
        }
      ],
      "tip": "\"Clean the barn\" মানে গোয়ালঘর পরিষ্কার করো।"
    }
  ],
  "listening": [
    {
      "say": "Feed the animals at six.",
      "options": [
        {
          "t": "ছয়টায় পশুদের খাওয়াও",
          "ok": true
        },
        {
          "t": "ছয়টায় পশুদের বিক্রি করো",
          "ok": false
        },
        {
          "t": "ছয়টায় ঘুমাও",
          "ok": false
        }
      ],
      "why": "feed মানে খাওয়ানো।"
    },
    {
      "say": "Clean the barn every day.",
      "options": [
        {
          "t": "প্রতিদিন গোয়ালঘর পরিষ্কার করো",
          "ok": true
        },
        {
          "t": "গোয়ালঘর নোংরা রাখো",
          "ok": false
        },
        {
          "t": "গোয়ালঘর ভেঙে ফেলো",
          "ok": false
        }
      ],
      "why": "barn মানে গোয়ালঘর।"
    },
    {
      "say": "Keep the sick animal away from the others.",
      "options": [
        {
          "t": "অসুস্থ পশুকে অন্যদের থেকে আলাদা রাখো",
          "ok": true
        },
        {
          "t": "অসুস্থ পশুকে অন্যদের সাথে রাখো",
          "ok": false
        },
        {
          "t": "অসুস্থ পশুকে বিক্রি করো",
          "ok": false
        }
      ],
      "why": "away from মানে দূরে।"
    },
    {
      "say": "Wash your hands after touching animals.",
      "options": [
        {
          "t": "পশু ছোঁয়ার পর হাত ধোও",
          "ok": true
        },
        {
          "t": "পশু ছুঁয়ে খাও",
          "ok": false
        },
        {
          "t": "হাত ধুও না",
          "ok": false
        }
      ],
      "why": "after touching মানে ছোঁয়ার পর।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"গরু\" (ইংরেজিতে লিখুন)",
      "answers": [
        "cow"
      ],
      "show": "Cow",
      "why": "Cow = গরু।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Wash your hands after touching animals.",
      "answers": [
        "wash your hands after touching animals"
      ],
      "show": "Wash your hands after touching animals.",
      "why": "touching = ছোঁয়া।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Feed the ___ at six.",
      "answers": [
        "animals"
      ],
      "show": "animals",
      "why": "animals = পশুরা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "সকালে পশুদের খাওয়াবেন। কোন ক্রমে?",
      "steps": [
        {
          "en": "Wash your hands",
          "bn": "হাত ধুন"
        },
        {
          "en": "Check the animals",
          "bn": "পশুদের দেখুন"
        },
        {
          "en": "Feed them",
          "bn": "খাওয়ান"
        },
        {
          "en": "Clean the barn",
          "bn": "গোয়ালঘর পরিষ্কার করুন"
        }
      ],
      "why": "OSHA: পশুর সংস্পর্শে হাত পরিষ্কার রাখুন ও প্রয়োজনে গ্লাভস পরুন।"
    },
    {
      "ask": "একটা পশুকে অসুস্থ লাগছে। কী করবেন?",
      "steps": [
        {
          "en": "Do not touch it with bare hands",
          "bn": "খালি হাতে ছুঁবেন না"
        },
        {
          "en": "Tell the supervisor: The cow looks sick",
          "bn": "জানান: গরু অসুস্থ"
        },
        {
          "en": "Keep it away from the others if told",
          "bn": "বললে আলাদা রাখুন"
        },
        {
          "en": "Wash your hands",
          "bn": "হাত ধুন"
        }
      ],
      "why": "OSHA: অসুস্থ পশু আলাদা রাখা ও হাত ধোয়া জরুরি। ওষুধ নিজে দেবেন না।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "গরু খাচ্ছে না, সন্দেহ হচ্ছে।",
      "options": [
        {
          "t": "I do nothing. (কিছু করি না)",
          "ok": true
        },
        {
          "t": "I tell the supervisor. (সুপারভাইজারকে জানাই)",
          "ok": false
        },
        {
          "t": "I watch and note. (নজর রাখি)",
          "ok": false
        }
      ],
      "why": "দেরি করলে অন্য পশুর ক্ষতি হতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "পশু ছুঁয়ে হাত না ধুয়ে খাবার খেতে বসেছেন।",
      "options": [
        {
          "t": "I eat. (খাই)",
          "ok": true
        },
        {
          "t": "I wash my hands first. (আগে হাত ধুই)",
          "ok": false
        },
        {
          "t": "I use soap. (সাবান ব্যবহার করি)",
          "ok": false
        }
      ],
      "why": "OSHA: পশু থেকে সংক্রমণ এড়াতে হাত ধুতে হয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "অসুস্থ পশুকে ওষুধ দিতে ইচ্ছে করছে।",
      "options": [
        {
          "t": "I give it medicine myself. (নিজে ওষুধ দিই)",
          "ok": true
        },
        {
          "t": "I ask the supervisor. (সুপারভাইজারকে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I wait for the vet. (পশু ডাক্তারের অপেক্ষা করি)",
          "ok": false
        }
      ],
      "why": "ওষুধ নিয়ে আন্দাজ নয়।"
    }
  ],
  "speak": [
    0,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "How are the animals today?",
      "bn": "আজ পশুগুলো কেমন?",
      "choices": [
        {
          "stars": 3,
          "en": "Good, sir. But the cow looks sick. It is not eating.",
          "reply": "Okay. I will call the vet.",
          "replyBn": "ঠিক আছে। আমি পশু ডাক্তারকে ডাকছি।",
          "tip": "দারুণ! সমস্যা সঙ্গে সঙ্গে জানালেন।"
        },
        {
          "stars": 2,
          "en": "Good.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "গরুর কথাও বলুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Check them.",
          "replyBn": "দেখো।",
          "tip": "আগে দেখে নিন।"
        }
      ]
    },
    {
      "boss": "Did you feed them?",
      "bn": "তুমি কি ওদের খাইয়েছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I fed them at six.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! সময়সহ উত্তর।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "সময়ও বলুন।"
        },
        {
          "stars": 1,
          "en": "Not yet.",
          "reply": "Do it now.",
          "replyBn": "এখনই করো।",
          "tip": "দেরি করবেন না।"
        }
      ]
    },
    {
      "boss": "Did you wash your hands?",
      "bn": "হাত ধুয়েছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I washed my hands with soap.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! সাবানের কথাও বললেন।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "বিস্তারিত বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Wash now.",
          "replyBn": "এখন ধোও।",
          "tip": "আগে ধুয়ে নিন।"
        }
      ]
    },
    {
      "boss": "Is the barn clean?",
      "bn": "গোয়ালঘর কি পরিষ্কার?",
      "choices": [
        {
          "stars": 3,
          "en": "Almost, sir. I need ten more minutes.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! সৎ উত্তর।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Let me check.",
          "replyBn": "আমি দেখি।",
          "tip": "না দেখে \"yes\" বলবেন না।"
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
      "q": "পশু ছোঁয়ার পর হাত ধোয়া উচিত।",
      "a": true,
      "why": "OSHA: হাত পরিষ্কার রাখুন।"
    },
    {
      "q": "অসুস্থ পশুকে অন্যদের থেকে আলাদা রাখা ভালো।",
      "a": true,
      "why": "OSHA: অসুস্থ পশুকে আলাদা রাখুন।"
    },
    {
      "q": "অসুস্থ পশুকে নিজে ওষুধ দেওয়া ঠিক।",
      "a": false,
      "why": "সুপারভাইজার বা পশু ডাক্তারকে জানান।"
    },
    {
      "q": "\"Feed\" মানে খাওয়ানো।",
      "a": true,
      "why": "feed = খাওয়ানো।"
    },
    {
      "q": "পশু ছুঁয়ে হাত না ধুয়েই খাওয়া নিরাপদ।",
      "a": false,
      "why": "আগে হাত ধুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "The cow looks sick.",
        "bn": "গরুটাকে অসুস্থ মনে হচ্ছে।"
      },
      {
        "en": "It is not eating.",
        "bn": "সে খাচ্ছে না।"
      },
      {
        "en": "What time do I feed the animals?",
        "bn": "পশুদের কটায় খাওয়াব?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার খামারের নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Supervisor, Hours & Pay",
    "id": "frm-supervisor"
  }
};
