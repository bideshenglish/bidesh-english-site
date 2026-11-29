window.LESSON = {
  "id": "cln-tools",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    2,
    6,
    7,
    9
  ],
  "ranks": [
    "নতুন ক্লিনার",
    "দক্ষ ক্লিনার",
    "ভরসার ক্লিনার"
  ],
  "who": "ক্লিনার",
  "title": "Cleaning Tools & Supplies",
  "titleBn": "পরিষ্কারের যন্ত্র ও সামগ্রী",
  "scene": "মপ, বালতি, গ্লাভস, ঝাড়ু। জিনিসের নাম জানলে সুপারভাইজারের কথা সহজে বুঝবেন আর দরকারি জিনিস চাইতে পারবেন।",
  "hook": {
    "en": "Please bring the mop and the bucket.",
    "bn": "মপ আর বালতিটা নিয়ে এসো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the mop?",
      "bn": "মপ কোথায়?",
      "pr": "হোয়্যার ইজ দ্য মপ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need a new bucket.",
      "bn": "আমার একটা নতুন বালতি লাগবে।",
      "pr": "আই নিড আ নিউ বাকেট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need gloves, please.",
      "bn": "আমার গ্লাভস লাগবে, প্লিজ।",
      "pr": "আই নিড গ্লাভস, প্লিজ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The broom is broken.",
      "bn": "ঝাড়ু ভাঙা।",
      "pr": "দ্য ব্রুম ইজ ব্রোকেন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "We have no more cloths.",
      "bn": "আর কাপড় নেই।",
      "pr": "উই হ্যাভ নো মোর ক্লথস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where do I keep this?",
      "bn": "এটা কোথায় রাখব?",
      "pr": "হোয়্যার ডু আই কিপ দিস?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Please bring the mop and the bucket.",
      "bn": "মপ আর বালতিটা নিয়ে এসো।",
      "pr": "প্লিজ ব্রিং দ্য মপ অ্যান্ড দ্য বাকেট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wear gloves.",
      "bn": "গ্লাভস পরো।",
      "pr": "ওয়ার গ্লাভস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Use a clean cloth.",
      "bn": "পরিষ্কার কাপড় ব্যবহার করো।",
      "pr": "ইউজ আ ক্লিন ক্লথ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the tools back after use.",
      "bn": "ব্যবহারের পর যন্ত্র জায়গায় রাখো।",
      "pr": "পুট দ্য টুলস ব্যাক আফটার ইউজ।"
    }
  ],
  "traps": [
    {
      "title": "Mop, Map, Mob",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Mop",
          "note": "মপ, মোছার যন্ত্র",
          "say": "Mop"
        },
        {
          "en": "Map",
          "note": "মানচিত্র",
          "say": "Map"
        },
        {
          "en": "Mob",
          "note": "ভিড়",
          "say": "Mob"
        }
      ],
      "tip": "\"Bring the mop\" মানে মপ আনো।"
    },
    {
      "title": "Broom, Room, Groom",
      "intro": "শুরুর শব্দে ভুল হয়।",
      "items": [
        {
          "en": "Broom",
          "note": "ঝাড়ু",
          "say": "Broom"
        },
        {
          "en": "Room",
          "note": "ঘর",
          "say": "Room"
        },
        {
          "en": "Groom",
          "note": "বর, সাজানো",
          "say": "Groom"
        }
      ],
      "tip": "\"Broom\" মানে ঝাড়ু। \"Room\" মানে ঘর।"
    },
    {
      "title": "Bucket, Basket, Bracket",
      "intro": "তিনটাই B দিয়ে শুরু।",
      "items": [
        {
          "en": "Bucket",
          "note": "বালতি",
          "say": "Bucket"
        },
        {
          "en": "Basket",
          "note": "ঝুড়ি",
          "say": "Basket"
        },
        {
          "en": "Bracket",
          "note": "ব্র্যাকেট",
          "say": "Bracket"
        }
      ],
      "tip": "\"Fill the bucket\" মানে বালতি ভরো।"
    }
  ],
  "listening": [
    {
      "say": "Please bring the mop and the bucket.",
      "options": [
        {
          "t": "মপ আর বালতিটা নিয়ে এসো",
          "ok": true
        },
        {
          "t": "মপ আর বালতি ফেলে দাও",
          "ok": false
        },
        {
          "t": "মপ ধার দাও",
          "ok": false
        }
      ],
      "why": "bring মানে আনা। mop মানে মপ।"
    },
    {
      "say": "Wear gloves.",
      "options": [
        {
          "t": "গ্লাভস পরো",
          "ok": true
        },
        {
          "t": "গ্লাভস খুলে ফেলো",
          "ok": false
        },
        {
          "t": "গ্লাভস ধুয়ে দাও",
          "ok": false
        }
      ],
      "why": "wear মানে পরা। gloves মানে গ্লাভস।"
    },
    {
      "say": "Use a clean cloth.",
      "options": [
        {
          "t": "পরিষ্কার কাপড় ব্যবহার করো",
          "ok": true
        },
        {
          "t": "নোংরা কাপড় ব্যবহার করো",
          "ok": false
        },
        {
          "t": "কাপড় ফেলে দাও",
          "ok": false
        }
      ],
      "why": "use মানে ব্যবহার। clean মানে পরিষ্কার।"
    },
    {
      "say": "Put the tools back after use.",
      "options": [
        {
          "t": "ব্যবহারের পর যন্ত্র জায়গায় রাখো",
          "ok": true
        },
        {
          "t": "যন্ত্র বাড়ি নিয়ে যাও",
          "ok": false
        },
        {
          "t": "যন্ত্র মেঝেতে ফেলো",
          "ok": false
        }
      ],
      "why": "put back মানে জায়গায় রাখা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"বালতি\" (ইংরেজিতে লিখুন)",
      "answers": [
        "bucket"
      ],
      "show": "Bucket",
      "why": "Bucket = বালতি। Basket লিখলে হবে ঝুড়ি।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Wear gloves.",
      "answers": [
        "wear gloves"
      ],
      "show": "Wear gloves.",
      "why": "wear = পরা। gloves = গ্লাভস।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "I need a new ___.",
      "answers": [
        "bucket"
      ],
      "show": "bucket",
      "why": "bucket = বালতি। I need a new bucket.",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "কাজ শুরুর আগে যন্ত্র গোছানো। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Take the cart and supplies",
          "bn": "ট্রলি ও সামগ্রী নিন"
        },
        {
          "en": "Check: Is the mop clean?",
          "bn": "দেখুন: মপ পরিষ্কার কি না"
        },
        {
          "en": "Put on gloves",
          "bn": "গ্লাভস পরুন"
        },
        {
          "en": "Start cleaning",
          "bn": "কাজ শুরু করুন"
        }
      ],
      "why": "আগে যন্ত্র ঠিক আছে কি না দেখুন। তারপর গ্লাভস পরে কাজে নামুন।"
    },
    {
      "ask": "কাজ শেষ। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Empty the bucket",
          "bn": "বালতি খালি করুন"
        },
        {
          "en": "Wash the mop and cloths",
          "bn": "মপ ও কাপড় ধুয়ে নিন"
        },
        {
          "en": "Put the tools back",
          "bn": "যন্ত্র জায়গায় রাখুন"
        },
        {
          "en": "Tell the supervisor: I have finished",
          "bn": "সুপারভাইজারকে জানান: আমার কাজ শেষ"
        }
      ],
      "why": "যন্ত্র গুছিয়ে না রাখলে পরের জন কাজ করতে পারবে না।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "মপ ভাঙা, কাজ করা যাচ্ছে না।",
      "options": [
        {
          "t": "I use it anyway and say nothing. (চুপ করে চালাই)",
          "ok": true
        },
        {
          "t": "I tell the supervisor. (সুপারভাইজারকে বলি)",
          "ok": false
        },
        {
          "t": "I ask for a new one. (নতুন চাই)",
          "ok": false
        }
      ],
      "why": "ভাঙা যন্ত্রে কাজ খারাপ হয় বা আঘাত লাগে। জানিয়ে দিন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "গ্লাভস ছিঁড়ে গেছে।",
      "options": [
        {
          "t": "I keep working. (কাজ চালিয়ে যাই)",
          "ok": true
        },
        {
          "t": "I ask for new gloves. (নতুন গ্লাভস চাই)",
          "ok": false
        },
        {
          "t": "I stop and tell my supervisor. (থেমে জানাই)",
          "ok": false
        }
      ],
      "why": "ছেঁড়া গ্লাভসে হাত বাঁচে না।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "কাজ শেষে যন্ত্র ভিজে পড়ে আছে।",
      "options": [
        {
          "t": "I leave the mop wet on the floor. (ভিজে মেঝেতে ফেলে যাই)",
          "ok": true
        },
        {
          "t": "I wash and put it back. (ধুয়ে জায়গায় রাখি)",
          "ok": false
        },
        {
          "t": "I hang it to dry. (শুকাতে ঝুলাই)",
          "ok": false
        }
      ],
      "why": "যন্ত্র পরিষ্কার না রাখলে গন্ধ ও জীবাণু হয়।"
    }
  ],
  "speak": [
    0,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "Where is the mop?",
      "bn": "মপ কোথায়?",
      "choices": [
        {
          "stars": 3,
          "en": "It is in the store room, sir. I will bring it now.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ! জায়গা বললেন, কাজও করলেন।"
        },
        {
          "stars": 2,
          "en": "I don't know.",
          "reply": "Please check.",
          "replyBn": "দেখে এসো।",
          "tip": "\"I will check\" বললে ভালো শোনায়।"
        },
        {
          "stars": 1,
          "en": "Not my work.",
          "reply": "Please help.",
          "replyBn": "সাহায্য করো।",
          "tip": "সবার কাজ ভাগাভাগি করেই হয়।"
        }
      ]
    },
    {
      "boss": "Do you have gloves?",
      "bn": "তোমার গ্লাভস আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. May I have a new pair, please?",
          "reply": "Yes. Take these.",
          "replyBn": "হ্যাঁ। এগুলো নাও।",
          "tip": "দারুণ! ভদ্রভাবে চাইলেন।"
        },
        {
          "stars": 2,
          "en": "No.",
          "reply": "Ask the supervisor.",
          "replyBn": "সুপারভাইজারকে বলো।",
          "tip": "\"No\" বলে থামবেন না। চেয়ে নিন।"
        },
        {
          "stars": 1,
          "en": "I do not need.",
          "reply": "You must wear gloves.",
          "replyBn": "তোমাকে গ্লাভস পরতেই হবে।",
          "tip": "গ্লাভস পরা নিরাপত্তার অংশ।"
        }
      ]
    },
    {
      "boss": "The bucket is dirty.",
      "bn": "বালতি নোংরা।",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. I will wash it now.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! ক্ষমা ও সমাধান।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Do it now.",
          "replyBn": "এখনই করো।",
          "tip": "বলার সাথে কাজ করুন।"
        },
        {
          "stars": 1,
          "en": "It was dirty before.",
          "reply": "Clean it now.",
          "replyBn": "এখন পরিষ্কার করো।",
          "tip": "পুরোনো ঘটনা বলে লাভ নেই।"
        }
      ]
    },
    {
      "boss": "Have you finished? Put the tools back.",
      "bn": "শেষ করেছ? যন্ত্র জায়গায় রাখো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I have put everything back.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! পরিষ্কার উত্তর।"
        },
        {
          "stars": 2,
          "en": "Almost.",
          "reply": "Finish quickly.",
          "replyBn": "তাড়াতাড়ি শেষ করো।",
          "tip": "\"Almost\" বললে কত সময় লাগবে বলুন।"
        },
        {
          "stars": 1,
          "en": "Tomorrow.",
          "reply": "No. Now.",
          "replyBn": "না। এখনই।",
          "tip": "যন্ত্র আজই গুছিয়ে রাখুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "গ্লাভস ছিঁড়ে গেলে নতুন গ্লাভস চাওয়া উচিত।",
      "a": true,
      "why": "সুরক্ষার জন্য ভালো গ্লাভস দরকার।"
    },
    {
      "q": "\"Broom\" মানে ঝাড়ু।",
      "a": true,
      "why": "broom = ঝাড়ু। room = ঘর।"
    },
    {
      "q": "কাজ শেষে যন্ত্র যেখানে-সেখানে ফেলে রাখা ভালো।",
      "a": false,
      "why": "পরিষ্কার করে জায়গায় রাখুন।"
    },
    {
      "q": "\"Bucket\" মানে বালতি।",
      "a": true,
      "why": "bucket = বালতি। basket = ঝুড়ি।"
    },
    {
      "q": "যন্ত্র ভাঙা হলে চুপ থাকাই ভালো।",
      "a": false,
      "why": "সুপারভাইজারকে জানান।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Where is the mop?",
        "bn": "মপ কোথায়?"
      },
      {
        "en": "I need gloves, please.",
        "bn": "আমার গ্লাভস লাগবে, প্লিজ।"
      },
      {
        "en": "The broom is broken.",
        "bn": "ঝাড়ু ভাঙা।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কোম্পানির নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Chemical Labels & Never Mix",
    "id": "cln-chemicals"
  }
};
