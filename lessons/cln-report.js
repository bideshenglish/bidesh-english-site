window.LESSON = {
  "id": "cln-report",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    3,
    4,
    6
  ],
  "ranks": [
    "নতুন ক্লিনার",
    "দক্ষ ক্লিনার",
    "ভরসার ক্লিনার"
  ],
  "who": "ক্লিনার",
  "title": "Reporting Problems & Lost Items",
  "titleBn": "সমস্যা জানানো ও হারানো জিনিস",
  "scene": "কিছু ভাঙা, নষ্ট বা হারানো জিনিস পেলে সঙ্গে সঙ্গে জানানোই সৎ কর্মীর কাজ।",
  "hook": {
    "en": "I found a wallet in the room.",
    "bn": "আমি ঘরে একটা মানিব্যাগ পেয়েছি।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "I found a wallet in the room.",
      "bn": "আমি ঘরে একটা মানিব্যাগ পেয়েছি।",
      "pr": "আই ফাউন্ড আ ওয়ালেট ইন দ্য রুম।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I did not touch anything.",
      "bn": "আমি কিছু ছুঁইনি।",
      "pr": "আই ডিড নট টাচ এনিথিং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Something is broken in this room.",
      "bn": "এই ঘরে কিছু একটা ভাঙা।",
      "pr": "সামথিং ইজ ব্রোকেন ইন দিস রুম।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The light is not working.",
      "bn": "লাইট জ্বলছে না।",
      "pr": "দ্য লাইট ইজ নট ওয়ার্কিং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "There is a water leak.",
      "bn": "পানি লিক করছে।",
      "pr": "দেয়ার ইজ আ ওয়াটার লিক।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please come and check.",
      "bn": "দয়া করে এসে দেখুন।",
      "pr": "প্লিজ কাম অ্যান্ড চেক।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Give it to the supervisor.",
      "bn": "এটা সুপারভাইজারকে দাও।",
      "pr": "গিভ ইট টু দ্য সুপারভাইজার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Write it in the report.",
      "bn": "রিপোর্টে লিখে রাখো।",
      "pr": "রাইট ইট ইন দ্য রিপোর্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell me at once.",
      "bn": "সঙ্গে সঙ্গে আমাকে জানাও।",
      "pr": "টেল মি অ্যাট ওয়ান্স।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not use that room.",
      "bn": "ওই ঘর ব্যবহার করো না।",
      "pr": "ডু নট ইউজ দ্যাট রুম।"
    }
  ],
  "traps": [
    {
      "title": "Found, Fund, Find",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Found",
          "note": "পেয়েছি (Find-এর অতীত)",
          "say": "Found"
        },
        {
          "en": "Fund",
          "note": "তহবিল",
          "say": "Fund"
        },
        {
          "en": "Find",
          "note": "খুঁজে পাওয়া",
          "say": "Find"
        }
      ],
      "tip": "\"I found a wallet\" মানে আমি একটা মানিব্যাগ পেয়েছি।"
    },
    {
      "title": "Leak, Lick, Lake",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Leak",
          "note": "পানি বা গ্যাস চুঁইয়ে পড়া",
          "say": "Leak"
        },
        {
          "en": "Lick",
          "note": "চাটা",
          "say": "Lick"
        },
        {
          "en": "Lake",
          "note": "হ্রদ",
          "say": "Lake"
        }
      ],
      "tip": "\"Water leak\" মানে পানি চুঁইয়ে পড়ছে। জানাতে হবে।"
    },
    {
      "title": "Broken, Brocken, Broke",
      "intro": "বিভ্রান্তিকর।",
      "items": [
        {
          "en": "Broken",
          "note": "ভাঙা",
          "say": "Broken"
        },
        {
          "en": "Broke",
          "note": "ভাঙল (অতীত)",
          "say": "Broke"
        },
        {
          "en": "Break",
          "note": "ভাঙা, বিরতি",
          "say": "Break"
        }
      ],
      "tip": "\"The glass is broken\" মানে গ্লাস ভাঙা।"
    }
  ],
  "listening": [
    {
      "say": "Give it to the supervisor.",
      "options": [
        {
          "t": "এটা সুপারভাইজারকে দাও",
          "ok": true
        },
        {
          "t": "এটা পকেটে রাখো",
          "ok": false
        },
        {
          "t": "এটা ফেলে দাও",
          "ok": false
        }
      ],
      "why": "give মানে দেওয়া। supervisor মানে সুপারভাইজার।"
    },
    {
      "say": "Write it in the report.",
      "options": [
        {
          "t": "রিপোর্টে লিখে রাখো",
          "ok": true
        },
        {
          "t": "রিপোর্ট ছিঁড়ে ফেলো",
          "ok": false
        },
        {
          "t": "রিপোর্ট লুকাও",
          "ok": false
        }
      ],
      "why": "write মানে লেখা।"
    },
    {
      "say": "Tell me at once.",
      "options": [
        {
          "t": "সঙ্গে সঙ্গে আমাকে জানাও",
          "ok": true
        },
        {
          "t": "পরে জানিও",
          "ok": false
        },
        {
          "t": "কাউকে বলো না",
          "ok": false
        }
      ],
      "why": "at once মানে সঙ্গে সঙ্গে।"
    },
    {
      "say": "Do not use that room.",
      "options": [
        {
          "t": "ওই ঘর ব্যবহার করো না",
          "ok": true
        },
        {
          "t": "ওই ঘর ব্যবহার করো",
          "ok": false
        },
        {
          "t": "ওই ঘর পরিষ্কার করো না",
          "ok": false
        }
      ],
      "why": "do not use মানে ব্যবহার করবে না।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"পানি লিক\" (ইংরেজিতে লিখুন)",
      "answers": [
        "water leak",
        "leak"
      ],
      "show": "Leak",
      "why": "Leak = চুঁইয়ে পড়া। সঙ্গে সঙ্গে জানান।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "I found a wallet in the room.",
      "answers": [
        "i found a wallet in the room"
      ],
      "show": "I found a wallet in the room.",
      "why": "found = পেয়েছি। wallet = মানিব্যাগ।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Give it to the ___.",
      "answers": [
        "supervisor"
      ],
      "show": "supervisor",
      "why": "supervisor = সুপারভাইজার।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "ঘরে মানিব্যাগ পেলেন। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Do not open it or take anything",
          "bn": "খুলবেন না, কিছু নেবেন না"
        },
        {
          "en": "Tell your supervisor at once",
          "bn": "সঙ্গে সঙ্গে সুপারভাইজারকে জানান"
        },
        {
          "en": "Give it to the supervisor",
          "bn": "সুপারভাইজারকে দিন"
        },
        {
          "en": "Write it in the report",
          "bn": "রিপোর্টে লিখুন"
        }
      ],
      "why": "সততা ও কোম্পানির নিয়ম। রিপোর্টে লিখলে আপনি নিরাপদ।"
    },
    {
      "ask": "ঘরে পানি লিক করছে। কী করবেন?",
      "steps": [
        {
          "en": "Move things away from the water",
          "bn": "পানি থেকে জিনিস সরান"
        },
        {
          "en": "Put a sign",
          "bn": "সাইন রাখুন"
        },
        {
          "en": "Tell the supervisor: There is a water leak",
          "bn": "সুপারভাইজারকে জানান"
        },
        {
          "en": "Wait for the repair team",
          "bn": "মেরামতের লোকের অপেক্ষা করুন"
        }
      ],
      "why": "নিজে মেরামতের চেষ্টা করবেন না।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "ঘরে একটা দামি ঘড়ি পেলেন।",
      "options": [
        {
          "t": "I keep it. (রেখে দিই)",
          "ok": true
        },
        {
          "t": "I give it to the supervisor. (সুপারভাইজারকে দিই)",
          "ok": false
        },
        {
          "t": "I write it in the report. (রিপোর্টে লিখি)",
          "ok": false
        }
      ],
      "why": "পাওয়া জিনিস রেখে দেওয়া অসৎ ও বিপদজনক।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "একটা কাপ ভেঙে ফেলেছেন।",
      "options": [
        {
          "t": "I hide the pieces. (টুকরো লুকাই)",
          "ok": true
        },
        {
          "t": "I tell my supervisor. (সুপারভাইজারকে বলি)",
          "ok": false
        },
        {
          "t": "I clean it carefully. (সাবধানে পরিষ্কার করি)",
          "ok": false
        }
      ],
      "why": "ভুল লুকালে বিশ্বাস নষ্ট হয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "বাথরুমের কল দিয়ে পানি পড়ছে।",
      "options": [
        {
          "t": "I ignore it. (অগ্রাহ্য করি)",
          "ok": true
        },
        {
          "t": "I report it. (জানাই)",
          "ok": false
        },
        {
          "t": "I put a sign. (সাইন রাখি)",
          "ok": false
        }
      ],
      "why": "ছোট লিকও বড় ক্ষতি করে।"
    }
  ],
  "speak": [
    0,
    1,
    5
  ],
  "dialogue": [
    {
      "boss": "What did you find?",
      "bn": "তুমি কী পেয়েছ?",
      "choices": [
        {
          "stars": 3,
          "en": "I found a wallet in room 204, sir. I did not touch it.",
          "reply": "Good. Give it to me.",
          "replyBn": "ভালো। আমাকে দাও।",
          "tip": "দারুণ! ঘরের নম্বরসহ জানালেন।"
        },
        {
          "stars": 2,
          "en": "A bag.",
          "reply": "Where?",
          "replyBn": "কোথায়?",
          "tip": "জায়গা বলুন।"
        },
        {
          "stars": 1,
          "en": "Nothing.",
          "reply": "Are you sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "কিছু পেলে লুকাবেন না।"
        }
      ]
    },
    {
      "boss": "Who broke this?",
      "bn": "এটা কে ভেঙেছে?",
      "choices": [
        {
          "stars": 3,
          "en": "I did, sir. Sorry. I will clean it.",
          "reply": "Thank you for telling me.",
          "replyBn": "বলার জন্য ধন্যবাদ।",
          "tip": "দারুণ! সৎ উত্তর।"
        },
        {
          "stars": 2,
          "en": "I don't know.",
          "reply": "Please tell me.",
          "replyBn": "আমাকে বলো।",
          "tip": "না জানলেও সততা দেখান।"
        },
        {
          "stars": 1,
          "en": "Not me.",
          "reply": "Who then?",
          "replyBn": "তাহলে কে?",
          "tip": "অস্বীকার করলে সন্দেহ বাড়ে।"
        }
      ]
    },
    {
      "boss": "What is the problem in this room?",
      "bn": "এই ঘরে সমস্যা কী?",
      "choices": [
        {
          "stars": 3,
          "en": "There is a water leak in the bathroom. Please come and check.",
          "reply": "Okay. I am coming.",
          "replyBn": "ঠিক আছে। আমি আসছি।",
          "tip": "দারুণ! সমস্যা আর অনুরোধ।"
        },
        {
          "stars": 2,
          "en": "Water.",
          "reply": "Where?",
          "replyBn": "কোথায়?",
          "tip": "কোথায় সেটা বলুন।"
        },
        {
          "stars": 1,
          "en": "Everything.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট করে বলো।",
          "tip": "নির্দিষ্ট করে বলুন।"
        }
      ]
    },
    {
      "boss": "Why didn't you report it earlier?",
      "bn": "আগে জানাওনি কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. Next time I will tell you at once.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! ভুল স্বীকার ও প্রতিশ্রুতি।"
        },
        {
          "stars": 2,
          "en": "I was afraid.",
          "reply": "Don't be afraid. Tell me.",
          "replyBn": "ভয় পেও না। আমাকে বলো।",
          "tip": "ভয় না পেয়ে জানান।"
        },
        {
          "stars": 1,
          "en": "I thought it was okay.",
          "reply": "It is not.",
          "replyBn": "এটা ঠিক না।",
          "tip": "অনুমান নয়, জানান।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "হারানো জিনিস পেলে সুপারভাইজারকে দিতে হয়।",
      "a": true,
      "why": "সততা ও কোম্পানির নিয়ম।"
    },
    {
      "q": "ভাঙা জিনিস লুকিয়ে ফেলা ভালো।",
      "a": false,
      "why": "জানালে বিশ্বাস বাড়ে।"
    },
    {
      "q": "পানি লিক হলে নিজে মেরামত করার চেষ্টা করা উচিত।",
      "a": false,
      "why": "সুপারভাইজারকে জানান।"
    },
    {
      "q": "\"Found\" মানে পেয়েছি।",
      "a": true,
      "why": "found = find-এর অতীত রূপ।"
    },
    {
      "q": "সমস্যা পেলে সঙ্গে সঙ্গে জানানো ভালো।",
      "a": true,
      "why": "\"Tell me at once.\""
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "I found a wallet in the room.",
        "bn": "আমি ঘরে একটা মানিব্যাগ পেয়েছি।"
      },
      {
        "en": "There is a water leak.",
        "bn": "পানি লিক করছে।"
      },
      {
        "en": "Please come and check.",
        "bn": "দয়া করে এসে দেখুন।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কোম্পানির নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Shifts, Supervisor & Checklist",
    "id": "cln-shift"
  }
};
