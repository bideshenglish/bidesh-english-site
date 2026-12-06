window.LESSON = {
  "id": "sh-greet",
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
    "নতুন সেলসম্যান",
    "দক্ষ সেলসম্যান",
    "ভরসার সেলসম্যান"
  ],
  "who": "সেলসম্যান / ক্যাশিয়ার / শপ অ্যাসিস্ট্যান্ট",
  "title": "Greeting Customers & Finding What They Need",
  "titleBn": "গ্রাহককে স্বাগত ও প্রয়োজন জানা",
  "scene": "O*NET: গ্রাহককে স্বাগত জানানো, কী চান বুঝে নেওয়া, পণ্য খুঁজে দেওয়া। ক্যাশিয়ারের ৯৬% সময় অন্যের সাথে যোগাযোগ।",
  "hook": {
    "en": "Hello. Can I help you?",
    "bn": "হ্যালো। আমি কি সাহায্য করতে পারি?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Hello. Can I help you?",
      "bn": "হ্যালো। আমি কি সাহায্য করতে পারি?",
      "pr": "হ্যালো। ক্যান আই হেল্প ইউ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "What are you looking for?",
      "bn": "আপনি কী খুঁজছেন?",
      "pr": "হোয়াট আর ইউ লুকিং ফর?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "It is on this shelf.",
      "bn": "এটা এই তাকে আছে।",
      "pr": "ইট ইজ অন দিস শেলফ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please come with me.",
      "bn": "দয়া করে আমার সাথে আসুন।",
      "pr": "প্লিজ কাম উইথ মি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Sorry, we do not have it.",
      "bn": "দুঃখিত, আমাদের কাছে নেই।",
      "pr": "সরি, উই ডু নট হ্যাভ ইট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Thank you. Have a nice day.",
      "bn": "ধন্যবাদ। আপনার দিনটি ভালো কাটুক।",
      "pr": "থ্যাঙ্ক ইউ। হ্যাভ আ নাইস ডে।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Where is the milk?",
      "bn": "দুধ কোথায়?",
      "pr": "হোয়ার ইজ দ্য মিল্ক?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do you have this in black?",
      "bn": "এটা কি কালো রঙে আছে?",
      "pr": "ডু ইউ হ্যাভ দিস ইন ব্ল্যাক?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "I am just looking.",
      "bn": "আমি শুধু দেখছি।",
      "pr": "আই অ্যাম জাস্ট লুকিং।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Can you help me, please?",
      "bn": "আপনি কি আমাকে সাহায্য করতে পারেন?",
      "pr": "ক্যান ইউ হেল্প মি, প্লিজ?"
    }
  ],
  "traps": [
    {
      "title": "Shelf, Self, Shell",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Shelf",
          "note": "তাক",
          "say": "Shelf"
        },
        {
          "en": "Self",
          "note": "নিজে",
          "say": "Self"
        },
        {
          "en": "Shell",
          "note": "খোলস",
          "say": "Shell"
        }
      ],
      "tip": "\"a shelf\" মানে তাক।"
    },
    {
      "title": "Help, Hope, Hello",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Help",
          "note": "সাহায্য",
          "say": "Help"
        },
        {
          "en": "Hope",
          "note": "আশা",
          "say": "Hope"
        },
        {
          "en": "Hello",
          "note": "হ্যালো",
          "say": "Hello"
        }
      ],
      "tip": "\"help\" মানে সাহায্য।"
    },
    {
      "title": "Looking, Cooking, Locking",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Looking",
          "note": "খুঁজছি, দেখছি",
          "say": "Looking"
        },
        {
          "en": "Cooking",
          "note": "রান্না",
          "say": "Cooking"
        },
        {
          "en": "Locking",
          "note": "তালা দেওয়া",
          "say": "Locking"
        }
      ],
      "tip": "\"looking for\" মানে খোঁজা।"
    }
  ],
  "listening": [
    {
      "say": "Hello. Can I help you?",
      "options": [
        {
          "t": "হ্যালো। আমি কি সাহায্য করতে পারি",
          "ok": true
        },
        {
          "t": "বিদায়",
          "ok": false
        },
        {
          "t": "আপনি কে",
          "ok": false
        }
      ],
      "why": "help মানে সাহায্য।"
    },
    {
      "say": "It is on this shelf.",
      "options": [
        {
          "t": "এটা এই তাকে আছে",
          "ok": true
        },
        {
          "t": "এটা নেই",
          "ok": false
        },
        {
          "t": "এটা বিক্রি হয়েছে",
          "ok": false
        }
      ],
      "why": "shelf মানে তাক।"
    },
    {
      "say": "Please come with me.",
      "options": [
        {
          "t": "দয়া করে আমার সাথে আসুন",
          "ok": true
        },
        {
          "t": "দয়া করে চলে যান",
          "ok": false
        },
        {
          "t": "এখানে থাকুন",
          "ok": false
        }
      ],
      "why": "with মানে সাথে।"
    },
    {
      "say": "Sorry, we do not have it.",
      "options": [
        {
          "t": "দুঃখিত, আমাদের কাছে নেই",
          "ok": true
        },
        {
          "t": "আমাদের কাছে আছে",
          "ok": false
        },
        {
          "t": "কাল আসবে",
          "ok": false
        }
      ],
      "why": "do not have মানে নেই।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"সাহায্য\" (ইংরেজিতে লিখুন)",
      "answers": [
        "help"
      ],
      "show": "Help",
      "why": "Help = সাহায্য।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Hello. Can I help you?",
      "answers": [
        "hello can i help you"
      ],
      "show": "Hello. Can I help you?",
      "why": "help = সাহায্য।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "It is on this ___.",
      "answers": [
        "shelf"
      ],
      "show": "shelf",
      "why": "shelf = তাক।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "গ্রাহক ঢুকলে কোন ক্রমে?",
      "steps": [
        {
          "en": "Smile and say hello",
          "bn": "হাসুন ও হ্যালো বলুন"
        },
        {
          "en": "Ask what they need",
          "bn": "কী চান জিজ্ঞেস করুন"
        },
        {
          "en": "Take them to the item",
          "bn": "পণ্যের কাছে নিয়ে যান"
        },
        {
          "en": "Say thank you",
          "bn": "ধন্যবাদ বলুন"
        }
      ],
      "why": "O*NET: স্বাগত, প্রয়োজন জানা, পণ্য দেখানো।"
    },
    {
      "ask": "পণ্য নেই। কী বলবেন?",
      "steps": [
        {
          "en": "Say sorry",
          "bn": "দুঃখিত বলুন"
        },
        {
          "en": "Say we do not have it",
          "bn": "নেই বলুন"
        },
        {
          "en": "Offer another item",
          "bn": "অন্য কিছু দেখান"
        },
        {
          "en": "Say thank you",
          "bn": "ধন্যবাদ বলুন"
        }
      ],
      "why": "ভদ্রভাবে বিকল্প দিন।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "গ্রাহক এসেছেন, আপনি ফোনে ব্যস্ত।",
      "options": [
        {
          "t": "I keep talking. (ফোনে কথা বলি)",
          "ok": true
        },
        {
          "t": "I say hello. (হ্যালো বলি)",
          "ok": false
        },
        {
          "t": "I finish quickly. (তাড়াতাড়ি শেষ করি)",
          "ok": false
        }
      ],
      "why": "গ্রাহক আগে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "গ্রাহক কিছু খুঁজছেন, আপনি আঙুল তুলে দেখালেন।",
      "options": [
        {
          "t": "I point. (আঙুল দেখাই)",
          "ok": true
        },
        {
          "t": "I walk with them. (সাথে নিয়ে যাই)",
          "ok": false
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "সাথে গেলে গ্রাহক খুশি।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "পণ্য নেই, আপনি চুপ।",
      "options": [
        {
          "t": "I say nothing. (কিছু বলি না)",
          "ok": true
        },
        {
          "t": "I say sorry. (দুঃখিত বলি)",
          "ok": false
        },
        {
          "t": "I offer another. (অন্য দেখাই)",
          "ok": false
        }
      ],
      "why": "স্পষ্ট বলুন।"
    }
  ],
  "speak": [
    0,
    1,
    4
  ],
  "dialogue": [
    {
      "boss": "Excuse me, where is the rice?",
      "bn": "মাফ করবেন, চাল কোথায়?",
      "choices": [
        {
          "stars": 3,
          "en": "It is on this shelf, sir. Please come with me.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "There.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Don't know.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Do you have this in blue?",
      "bn": "এটা কি নীল রঙে আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, we do not have blue. We have black. Would you like to see it?",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "No.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "No blue.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "I am just looking.",
      "bn": "আমি শুধু দেখছি।",
      "choices": [
        {
          "stars": 3,
          "en": "Okay, sir. Please call me if you need help.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Fine.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Okay.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Thank you for your help.",
      "bn": "আপনার সাহায্যের জন্য ধন্যবাদ।",
      "choices": [
        {
          "stars": 3,
          "en": "You are welcome. Have a nice day.",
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
          "en": "Bye.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "গ্রাহক এলে ফোন চালিয়ে যাওয়া ঠিক।",
      "a": false,
      "why": "আগে গ্রাহক।"
    },
    {
      "q": "\"Shelf\" মানে তাক।",
      "a": true,
      "why": "shelf।"
    },
    {
      "q": "O*NET: গ্রাহককে স্বাগত জানানো সেলসপার্সনের কাজ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "পণ্য না থাকলে ভদ্রভাবে বলা উচিত।",
      "a": true,
      "why": "দুঃখিত বলুন।"
    },
    {
      "q": "সাথে গিয়ে পণ্য দেখানো ভালো।",
      "a": true,
      "why": "গ্রাহক খুশি হয়।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Hello. Can I help you?",
        "bn": "হ্যালো। আমি কি সাহায্য করতে পারি?"
      },
      {
        "en": "It is on this shelf.",
        "bn": "এটা এই তাকে আছে।"
      },
      {
        "en": "Sorry, we do not have it.",
        "bn": "দুঃখিত, আমাদের কাছে নেই।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Products, Sizes, Colours & Showing Items",
    "id": "sh-goods"
  }
};
