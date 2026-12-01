window.LESSON = {
  "id": "sg-gate",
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
    "নতুন গার্ড",
    "দক্ষ গার্ড",
    "ভরসার গার্ড"
  ],
  "who": "সেফটি গার্ড",
  "title": "Gate, ID & Visitor Log",
  "titleBn": "গেট, আইডি ও দর্শনার্থীর খাতা",
  "scene": "গেটে সবার আগে আপনার সাথে দেখা। কে এসেছে, কার কাছে, কেন, ভদ্রভাবে জিজ্ঞেস করা শিখুন।",
  "hook": {
    "en": "Good morning. May I see your ID, please?",
    "bn": "সুপ্রভাত। আপনার আইডি দেখতে পারি?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Good morning. May I help you?",
      "bn": "সুপ্রভাত। আমি কি সাহায্য করতে পারি?",
      "pr": "গুড মর্নিং। মে আই হেল্প ইউ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "May I see your ID, please?",
      "bn": "আপনার আইডি দেখতে পারি, প্লিজ?",
      "pr": "মে আই সি ইওর আইডি, প্লিজ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Who are you here to see?",
      "bn": "আপনি কার সাথে দেখা করতে এসেছেন?",
      "pr": "হু আর ইউ হিয়ার টু সি?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "What is the reason for your visit?",
      "bn": "আপনার আসার কারণ কী?",
      "pr": "হোয়াট ইজ দ্য রিজন ফর ইওর ভিজিট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please sign the visitor log.",
      "bn": "দয়া করে দর্শনার্থীর খাতায় সই করুন।",
      "pr": "প্লিজ সাইন দ্য ভিজিটর লগ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please wait. I will call him.",
      "bn": "একটু অপেক্ষা করুন। আমি তাঁকে ডাকছি।",
      "pr": "প্লিজ ওয়েট। আই উইল কল হিম।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "I have an appointment at ten.",
      "bn": "দশটায় আমার অ্যাপয়েন্টমেন্ট আছে।",
      "pr": "আই হ্যাভ অ্যান অ্যাপয়েন্টমেন্ট অ্যাট টেন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "I forgot my ID card.",
      "bn": "আমি আইডি কার্ড ভুলে গেছি।",
      "pr": "আই ফরগট মাই আইডি কার্ড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "I work here. This is my pass.",
      "bn": "আমি এখানে কাজ করি। এই আমার পাস।",
      "pr": "আই ওয়ার্ক হিয়ার। দিস ইজ মাই পাস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Where is the reception?",
      "bn": "রিসেপশন কোথায়?",
      "pr": "হোয়ার ইজ দ্য রিসেপশন?"
    }
  ],
  "traps": [
    {
      "title": "Visitor, Visit, Vision",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Visitor",
          "note": "দর্শনার্থী",
          "say": "Visitor"
        },
        {
          "en": "Visit",
          "note": "দেখা করতে যাওয়া",
          "say": "Visit"
        },
        {
          "en": "Vision",
          "note": "দৃষ্টি",
          "say": "Vision"
        }
      ],
      "tip": "\"a visitor\" মানে যিনি দেখা করতে আসেন।"
    },
    {
      "title": "Sign, Sing, Sin",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Sign",
          "note": "সই করা",
          "say": "Sign"
        },
        {
          "en": "Sing",
          "note": "গান গাওয়া",
          "say": "Sing"
        },
        {
          "en": "Sin",
          "note": "পাপ",
          "say": "Sin"
        }
      ],
      "tip": "\"Please sign\" মানে সই করুন।"
    },
    {
      "title": "Pass, Pace, Pause",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Pass",
          "note": "প্রবেশের কার্ড",
          "say": "Pass"
        },
        {
          "en": "Pace",
          "note": "গতি",
          "say": "Pace"
        },
        {
          "en": "Pause",
          "note": "বিরতি",
          "say": "Pause"
        }
      ],
      "tip": "\"my pass\" মানে প্রবেশের কার্ড।"
    }
  ],
  "listening": [
    {
      "say": "I have an appointment at ten.",
      "options": [
        {
          "t": "দশটায় আমার অ্যাপয়েন্টমেন্ট আছে",
          "ok": true
        },
        {
          "t": "দশটায় আমি চলে যাব",
          "ok": false
        },
        {
          "t": "আমার অ্যাপয়েন্টমেন্ট নেই",
          "ok": false
        }
      ],
      "why": "appointment মানে সময় ঠিক করা দেখা।"
    },
    {
      "say": "I forgot my ID card.",
      "options": [
        {
          "t": "আমি আইডি কার্ড ভুলে গেছি",
          "ok": true
        },
        {
          "t": "আমার আইডি কার্ড আছে",
          "ok": false
        },
        {
          "t": "আমি আইডি দেব না",
          "ok": false
        }
      ],
      "why": "forgot মানে ভুলে গেছি।"
    },
    {
      "say": "I work here. This is my pass.",
      "options": [
        {
          "t": "আমি এখানে কাজ করি। এই আমার পাস",
          "ok": true
        },
        {
          "t": "আমি এখানে প্রথম এসেছি",
          "ok": false
        },
        {
          "t": "আমার পাস নেই",
          "ok": false
        }
      ],
      "why": "pass মানে প্রবেশের কার্ড।"
    },
    {
      "say": "Where is the reception?",
      "options": [
        {
          "t": "রিসেপশন কোথায়",
          "ok": true
        },
        {
          "t": "রিসেপশন বন্ধ",
          "ok": false
        },
        {
          "t": "আমি রিসেপশনে কাজ করি",
          "ok": false
        }
      ],
      "why": "where মানে কোথায়।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"সই করা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "sign"
      ],
      "show": "Sign",
      "why": "Sign = সই করা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "May I see your ID, please?",
      "answers": [
        "may i see your id please"
      ],
      "show": "May I see your ID, please?",
      "why": "ID = পরিচয়পত্র।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Please sign the visitor ___.",
      "answers": [
        "log"
      ],
      "show": "log",
      "why": "log = খাতা বা তালিকা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "একজন অচেনা লোক গেটে এলেন। কোন ক্রমে?",
      "steps": [
        {
          "en": "Greet politely",
          "bn": "ভদ্রভাবে সালাম দিন"
        },
        {
          "en": "Ask: Who are you here to see?",
          "bn": "জিজ্ঞেস করুন: কার সাথে দেখা?"
        },
        {
          "en": "Ask to see ID",
          "bn": "আইডি দেখতে চান"
        },
        {
          "en": "Write in the log and call the person",
          "bn": "খাতায় লিখে সংশ্লিষ্ট জনকে ডাকুন"
        }
      ],
      "why": "আগে ভদ্রতা, তারপর যাচাই, তারপর খাতা।"
    },
    {
      "ask": "দর্শনার্থী আইডি আনেননি। কী করবেন?",
      "steps": [
        {
          "en": "Stay polite and calm",
          "bn": "ভদ্র ও শান্ত থাকুন"
        },
        {
          "en": "Say: I need to check first",
          "bn": "বলুন: আগে যাচাই করতে হবে"
        },
        {
          "en": "Call your supervisor or the person",
          "bn": "সুপারভাইজার বা সংশ্লিষ্ট জনকে ডাকুন"
        },
        {
          "en": "Follow the site rule",
          "bn": "সাইটের নিয়ম মানুন"
        }
      ],
      "why": "নিজে সিদ্ধান্ত না নিয়ে নিয়ম ও সুপারভাইজারের কথা অনুযায়ী চলুন।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "পরিচিত চেহারার একজন আইডি ছাড়া ঢুকতে চান।",
      "options": [
        {
          "t": "I let him in. (ঢুকতে দিই)",
          "ok": true
        },
        {
          "t": "I ask for ID like everyone. (সবার মতো আইডি চাই)",
          "ok": false
        },
        {
          "t": "I call the supervisor. (সুপারভাইজারকে ডাকি)",
          "ok": false
        }
      ],
      "why": "সবার জন্য একই নিয়ম।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "কেউ বলছেন তাড়া আছে, খাতায় সই করবেন না।",
      "options": [
        {
          "t": "I skip the log. (খাতা বাদ দিই)",
          "ok": true
        },
        {
          "t": "I explain politely: it is the rule. (ভদ্রভাবে বলি: এটা নিয়ম)",
          "ok": false
        },
        {
          "t": "I call my supervisor. (সুপারভাইজারকে জানাই)",
          "ok": false
        }
      ],
      "why": "নিয়ম সবার জন্য।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "নাম বুঝতে পারেননি।",
      "options": [
        {
          "t": "I guess the name. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I ask: Please spell it. (বানান বলতে বলি)",
          "ok": false
        },
        {
          "t": "I ask him to write it. (লিখে দিতে বলি)",
          "ok": false
        }
      ],
      "why": "ভুল নাম খাতায় বিপদ।"
    }
  ],
  "speak": [
    1,
    2,
    4
  ],
  "dialogue": [
    {
      "boss": "I am here to see Mr. Khan.",
      "bn": "আমি মিস্টার খানের সাথে দেখা করতে এসেছি।",
      "choices": [
        {
          "stars": 3,
          "en": "Good morning, sir. May I see your ID, please?",
          "reply": "Here it is.",
          "replyBn": "এই যে।",
          "tip": "দারুণ! ভদ্র ও পরিষ্কার।"
        },
        {
          "stars": 2,
          "en": "ID.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "\"please\" যোগ করুন।"
        },
        {
          "stars": 1,
          "en": "Go in.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "যাচাই না করে ঢুকতে দেবেন না।"
        }
      ]
    },
    {
      "boss": "I forgot my ID. I am in a hurry.",
      "bn": "আমি আইডি ভুলে গেছি। আমার তাড়া আছে।",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. I need to check first. Please wait. I will call my supervisor.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! নম্র কিন্তু দৃঢ়।"
        },
        {
          "stars": 2,
          "en": "No ID, no entry.",
          "reply": "Please.",
          "replyBn": "দয়া করুন।",
          "tip": "ঠিক, তবে নরম করে বলুন।"
        },
        {
          "stars": 1,
          "en": "Go ahead.",
          "reply": "Thanks.",
          "replyBn": "ধন্যবাদ।",
          "tip": "নিয়ম ভাঙবেন না।"
        }
      ]
    },
    {
      "boss": "What do I write in the log?",
      "bn": "খাতায় আমি কী লিখব?",
      "choices": [
        {
          "stars": 3,
          "en": "Please write your name, the time and the person you will meet.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! কী লিখবেন পরিষ্কার।"
        },
        {
          "stars": 2,
          "en": "Write here.",
          "reply": "Where?",
          "replyBn": "কোথায়?",
          "tip": "কী লিখবেন বলে দিন।"
        },
        {
          "stars": 1,
          "en": "Just sign.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "নাম ও সময়ও দরকার।"
        }
      ]
    },
    {
      "boss": "Can you call Mr. Khan for me?",
      "bn": "আপনি কি আমার জন্য মিস্টার খানকে ডাকতে পারেন?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Please wait here. I will call him now.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ! ভদ্র ও পরিষ্কার।"
        },
        {
          "stars": 2,
          "en": "Wait.",
          "reply": "How long?",
          "replyBn": "কতক্ষণ?",
          "tip": "\"please\" ও কারণ বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Why?",
          "replyBn": "কেন?",
          "tip": "এটা আপনার কাজ। ভদ্রভাবে করুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "পরিচিত লোকের আইডি না দেখলেও চলে।",
      "a": false,
      "why": "সবার জন্য একই নিয়ম।"
    },
    {
      "q": "\"Visitor log\" মানে দর্শনার্থীর খাতা।",
      "a": true,
      "why": "log = খাতা।"
    },
    {
      "q": "আইডি না থাকলে নিজে নিজে সিদ্ধান্ত নেওয়ার চেয়ে সুপারভাইজারকে জানানো ভালো।",
      "a": true,
      "why": "নিয়ম ও সুপারভাইজার আগে।"
    },
    {
      "q": "গেটে রূঢ়ভাবে কথা বলা ভালো।",
      "a": false,
      "why": "ভদ্রতা কাজের অংশ।"
    },
    {
      "q": "Garda: গার্ডের কাজে আইডি যাচাই ও প্রবেশপথ নিয়ন্ত্রণ আছে।",
      "a": true,
      "why": "সূত্র: Garda।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "May I see your ID, please?",
        "bn": "আপনার আইডি দেখতে পারি, প্লিজ?"
      },
      {
        "en": "Who are you here to see?",
        "bn": "আপনি কার সাথে দেখা করতে এসেছেন?"
      },
      {
        "en": "Please sign the visitor log.",
        "bn": "দয়া করে দর্শনার্থীর খাতায় সই করুন।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কোম্পানি ও সাইটের নিয়ম এবং সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Vehicles, Parcels & Deliveries",
    "id": "sg-vehicles"
  }
};
