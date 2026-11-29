window.LESSON = {
  "id": "frm-harvest",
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
  "title": "Harvest, Picking & Packing",
  "titleBn": "ফসল তোলা ও প্যাকিং",
  "scene": "কোনটা পাকা, কোনটা কাঁচা, কত ক্রেট ভরেছেন। ফসল তোলার সময় এই কথাগুলো সবচেয়ে বেশি লাগে।",
  "hook": {
    "en": "Pick only the ripe ones.",
    "bn": "শুধু পাকাগুলো তোলো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Is this one ripe?",
      "bn": "এটা কি পাকা?",
      "pr": "ইজ দিস ওয়ান রাইপ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Which ones should I pick?",
      "bn": "কোনগুলো তুলব?",
      "pr": "হুইচ ওয়ানস শুড আই পিক?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where do I put the full crate?",
      "bn": "ভরা ক্রেট কোথায় রাখব?",
      "pr": "হোয়্যার ডু আই পুট দ্য ফুল ক্রেট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I have filled ten crates.",
      "bn": "আমি দশটা ক্রেট ভরেছি।",
      "pr": "আই হ্যাভ ফিল্ড টেন ক্রেটস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "This one is damaged.",
      "bn": "এটা নষ্ট।",
      "pr": "দিস ওয়ান ইজ ড্যামেজড।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can I take a short break?",
      "bn": "আমি কি একটু বিরতি নিতে পারি?",
      "pr": "ক্যান আই টেক আ শর্ট ব্রেক?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Pick only the ripe ones.",
      "bn": "শুধু পাকাগুলো তোলো।",
      "pr": "পিক ওনলি দ্য রাইপ ওয়ানস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not pick the green ones.",
      "bn": "কাঁচাগুলো তুলো না।",
      "pr": "ডু নট পিক দ্য গ্রিন ওয়ানস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the good ones in the crate.",
      "bn": "ভালোগুলো ক্রেটে রাখো।",
      "pr": "পুট দ্য গুড ওয়ানস ইন দ্য ক্রেট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Be gentle. Do not throw them.",
      "bn": "আস্তে। ছুঁড়ে ফেলো না।",
      "pr": "বি জেন্টল। ডু নট থ্রো দেম।"
    }
  ],
  "traps": [
    {
      "title": "Ripe, Right, Rip",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Ripe",
          "note": "পাকা",
          "say": "Ripe"
        },
        {
          "en": "Right",
          "note": "ঠিক, ডান",
          "say": "Right"
        },
        {
          "en": "Rip",
          "note": "ছিঁড়ে ফেলা",
          "say": "Rip"
        }
      ],
      "tip": "\"Pick the ripe ones\" মানে পাকাগুলো তোলো।"
    },
    {
      "title": "Pick, Peak, Pack",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Pick",
          "note": "তোলা, বাছা",
          "say": "Pick"
        },
        {
          "en": "Peak",
          "note": "চূড়া",
          "say": "Peak"
        },
        {
          "en": "Pack",
          "note": "মোড়ক করা",
          "say": "Pack"
        }
      ],
      "tip": "\"Pick\" তোলা। \"Pack\" প্যাকিং করা।"
    },
    {
      "title": "Crate, Great, Create",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Crate",
          "note": "ক্রেট, বাক্স",
          "say": "Crate"
        },
        {
          "en": "Great",
          "note": "দারুণ",
          "say": "Great"
        },
        {
          "en": "Create",
          "note": "তৈরি করা",
          "say": "Create"
        }
      ],
      "tip": "\"Fill the crate\" মানে ক্রেট ভরো।"
    }
  ],
  "listening": [
    {
      "say": "Pick only the ripe ones.",
      "options": [
        {
          "t": "শুধু পাকাগুলো তোলো",
          "ok": true
        },
        {
          "t": "সব তোলো",
          "ok": false
        },
        {
          "t": "কিছু তুলো না",
          "ok": false
        }
      ],
      "why": "only মানে শুধু। ripe মানে পাকা।"
    },
    {
      "say": "Do not pick the green ones.",
      "options": [
        {
          "t": "কাঁচাগুলো তুলো না",
          "ok": true
        },
        {
          "t": "কাঁচাগুলো তোলো",
          "ok": false
        },
        {
          "t": "সব ফেলে দাও",
          "ok": false
        }
      ],
      "why": "green ones মানে কাঁচাগুলো।"
    },
    {
      "say": "Put the good ones in the crate.",
      "options": [
        {
          "t": "ভালোগুলো ক্রেটে রাখো",
          "ok": true
        },
        {
          "t": "ভালোগুলো ফেলে দাও",
          "ok": false
        },
        {
          "t": "ক্রেট ভেঙে ফেলো",
          "ok": false
        }
      ],
      "why": "good ones মানে ভালোগুলো।"
    },
    {
      "say": "Be gentle. Do not throw them.",
      "options": [
        {
          "t": "আস্তে। ছুঁড়ে ফেলো না",
          "ok": true
        },
        {
          "t": "জোরে ছোঁড়ো",
          "ok": false
        },
        {
          "t": "ফেলে দাও",
          "ok": false
        }
      ],
      "why": "gentle মানে নরমভাবে।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"পাকা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "ripe"
      ],
      "show": "Ripe",
      "why": "Ripe = পাকা। Green = কাঁচা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Pick only the ripe ones.",
      "answers": [
        "pick only the ripe ones"
      ],
      "show": "Pick only the ripe ones.",
      "why": "pick = তোলা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "I have filled ten ___.",
      "answers": [
        "crates"
      ],
      "show": "crates",
      "why": "crates = ক্রেট।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "ফসল তুলবেন। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Check if it is ripe",
          "bn": "পাকা কি না দেখুন"
        },
        {
          "en": "Pick gently",
          "bn": "আস্তে তুলুন"
        },
        {
          "en": "Put it in the crate",
          "bn": "ক্রেটে রাখুন"
        },
        {
          "en": "Carry the full crate to the truck",
          "bn": "ভরা ক্রেট ট্রাকে নিন"
        }
      ],
      "why": "ছুঁড়ে ফেললে ফল নষ্ট হয়।"
    },
    {
      "ask": "ক্রেট ভরা শেষ। কী করবেন?",
      "steps": [
        {
          "en": "Count the crates",
          "bn": "ক্রেট গুনুন"
        },
        {
          "en": "Tell the supervisor the number",
          "bn": "সংখ্যা জানান"
        },
        {
          "en": "Ask: Is it correct?",
          "bn": "জিজ্ঞেস করুন: ঠিক আছে?"
        },
        {
          "en": "Write the number if needed",
          "bn": "দরকারে সংখ্যা লিখুন"
        }
      ],
      "why": "গোনা ঠিক থাকলে বেতনেও ভুল হয় না।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "কাঁচা ফল দেখছেন, বেশি ক্রেট ভরতে চান।",
      "options": [
        {
          "t": "I pick green ones too. (কাঁচাও তুলি)",
          "ok": true
        },
        {
          "t": "I pick only ripe ones. (শুধু পাকা তুলি)",
          "ok": false
        },
        {
          "t": "I ask the supervisor. (সুপারভাইজারকে জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "কাঁচা তুললে মান কমে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ফল নিচে পড়ে গেছে।",
      "options": [
        {
          "t": "I put it back in the crate. (ক্রেটে রেখে দিই)",
          "ok": true
        },
        {
          "t": "I put it in the waste. (নষ্টে রাখি)",
          "ok": false
        },
        {
          "t": "I ask if it is okay. (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "নষ্ট ফল ভালোগুলোর সাথে মিশালে মান কমে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "অনেক রোদ, কাজ চলছে।",
      "options": [
        {
          "t": "I never rest. (কখনো বিশ্রাম নিই না)",
          "ok": true
        },
        {
          "t": "I ask for a short break. (বিরতি চাই)",
          "ok": false
        },
        {
          "t": "I drink water. (পানি খাই)",
          "ok": false
        }
      ],
      "why": "বিরতি ও পানি জরুরি। পরের লেসনে আরও শিখবেন।"
    }
  ],
  "speak": [
    0,
    3,
    5
  ],
  "dialogue": [
    {
      "boss": "Is this one ripe?",
      "bn": "এটা কি পাকা?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. It is still green. I will pick the ripe ones.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! দেখে বলেছেন।"
        },
        {
          "stars": 2,
          "en": "I think so.",
          "reply": "Check.",
          "replyBn": "দেখো।",
          "tip": "\"I think\" নয়। রং দেখুন।"
        },
        {
          "stars": 1,
          "en": "Yes.",
          "reply": "Are you sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "না দেখে বলবেন না।"
        }
      ]
    },
    {
      "boss": "How many crates did you fill?",
      "bn": "কয়টা ক্রেট ভরেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "I filled ten crates, sir. Please check.",
          "reply": "Okay. Good.",
          "replyBn": "ঠিক আছে। ভালো।",
          "tip": "দারুণ! সংখ্যা স্পষ্ট বললেন।"
        },
        {
          "stars": 2,
          "en": "Many.",
          "reply": "How many?",
          "replyBn": "কয়টা?",
          "tip": "সংখ্যা বলুন।"
        },
        {
          "stars": 1,
          "en": "I forgot.",
          "reply": "Count now.",
          "replyBn": "এখন গুনো।",
          "tip": "আগেই গুনে রাখুন।"
        }
      ]
    },
    {
      "boss": "Why is this fruit damaged?",
      "bn": "এই ফল নষ্ট কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. It fell. I will be more careful.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! সৎ ও দায়িত্বশীল।"
        },
        {
          "stars": 2,
          "en": "It was damaged.",
          "reply": "Check next time.",
          "replyBn": "পরের বার দেখো।",
          "tip": "সৎ উত্তর দিন।"
        },
        {
          "stars": 1,
          "en": "Not me.",
          "reply": "Who then?",
          "replyBn": "তাহলে কে?",
          "tip": "অস্বীকার করবেন না।"
        }
      ]
    },
    {
      "boss": "Do you need a break?",
      "bn": "তোমার কি বিরতি লাগবে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. May I take a short break and drink water?",
          "reply": "Okay. Ten minutes.",
          "replyBn": "ঠিক আছে। দশ মিনিট।",
          "tip": "দারুণ! ভদ্র ও স্পষ্ট।"
        },
        {
          "stars": 2,
          "en": "No.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "ক্লান্ত হলে বলুন।"
        },
        {
          "stars": 1,
          "en": "I am tired.",
          "reply": "Take a rest.",
          "replyBn": "বিশ্রাম নাও।",
          "tip": "\"May I\" যোগ করুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "ফসল তোলার সময় পাকাগুলো আলাদা করে তুলতে হয়।",
      "a": true,
      "why": "মান ঠিক রাখতে।"
    },
    {
      "q": "ফল ছুঁড়ে ক্রেটে ফেললে সমস্যা নেই।",
      "a": false,
      "why": "আস্তে রাখুন।"
    },
    {
      "q": "\"Ripe\" মানে পাকা।",
      "a": true,
      "why": "ripe = পাকা।"
    },
    {
      "q": "কত ক্রেট ভরলেন তা সুপারভাইজারকে জানানো ভালো।",
      "a": true,
      "why": "বেতনের হিসাবে ভুল এড়াতে।"
    },
    {
      "q": "\"Crate\" মানে ক্রেট।",
      "a": true,
      "why": "crate = ক্রেট, বাক্স।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Is this one ripe?",
        "bn": "এটা কি পাকা?"
      },
      {
        "en": "I have filled ten crates.",
        "bn": "আমি দশটা ক্রেট ভরেছি।"
      },
      {
        "en": "Where do I put the full crate?",
        "bn": "ভরা ক্রেট কোথায় রাখব?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার খামারের নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Heat, Water & Sun Safety",
    "id": "frm-heat"
  }
};
