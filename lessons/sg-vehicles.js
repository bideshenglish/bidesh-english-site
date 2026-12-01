window.LESSON = {
  "id": "sg-vehicles",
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
  "title": "Vehicles, Parcels & Deliveries",
  "titleBn": "গাড়ি, পার্সেল ও ডেলিভারি",
  "scene": "গেটে গাড়ি, ট্রাক, পার্সেল আসে। কোথায় যাবে, কার জন্য, কোন সময়, জিজ্ঞেস করা ও বলে দেওয়া শিখুন।",
  "hook": {
    "en": "Please stop here. Where are you going?",
    "bn": "দয়া করে এখানে থামুন। আপনি কোথায় যাচ্ছেন?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Please stop here.",
      "bn": "দয়া করে এখানে থামুন।",
      "pr": "প্লিজ স্টপ হিয়ার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "What is your delivery for?",
      "bn": "আপনার ডেলিভারি কিসের জন্য?",
      "pr": "হোয়াট ইজ ইওর ডেলিভারি ফর?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Who is it for?",
      "bn": "এটা কার জন্য?",
      "pr": "হু ইজ ইট ফর?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "May I check the vehicle number?",
      "bn": "আমি গাড়ির নম্বরটা দেখতে পারি?",
      "pr": "মে আই চেক দ্য ভেহিকল নাম্বার?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please park over there.",
      "bn": "দয়া করে ওখানে গাড়ি রাখুন।",
      "pr": "প্লিজ পার্ক ওভার দেয়ার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please leave the parcel at the desk.",
      "bn": "দয়া করে পার্সেলটা ডেস্কে রেখে যান।",
      "pr": "প্লিজ লিভ দ্য পার্সেল অ্যাট দ্য ডেস্ক।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "I have a delivery for Room twelve.",
      "bn": "বারো নম্বর রুমের জন্য আমার ডেলিভারি আছে।",
      "pr": "আই হ্যাভ আ ডেলিভারি ফর রুম টুয়েলভ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Where can I park?",
      "bn": "আমি কোথায় গাড়ি রাখতে পারি?",
      "pr": "হোয়ার ক্যান আই পার্ক?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Is this the main gate?",
      "bn": "এটা কি প্রধান গেট?",
      "pr": "ইজ দিস দ্য মেইন গেট?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "I will be five minutes only.",
      "bn": "আমি শুধু পাঁচ মিনিট থাকব।",
      "pr": "আই উইল বি ফাইভ মিনিটস ওনলি।"
    }
  ],
  "traps": [
    {
      "title": "Park, Pack, Pork",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Park",
          "note": "গাড়ি রাখা",
          "say": "Park"
        },
        {
          "en": "Pack",
          "note": "মোড়ানো",
          "say": "Pack"
        },
        {
          "en": "Pork",
          "note": "শূকরের মাংস",
          "say": "Pork"
        }
      ],
      "tip": "\"Park here\" মানে এখানে গাড়ি রাখুন।"
    },
    {
      "title": "Parcel, Parson, Pursue",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Parcel",
          "note": "পার্সেল",
          "say": "Parcel"
        },
        {
          "en": "Parson",
          "note": "পাদ্রি",
          "say": "Parson"
        },
        {
          "en": "Pursue",
          "note": "অনুসরণ করা",
          "say": "Pursue"
        }
      ],
      "tip": "\"a parcel\" মানে পার্সেল।"
    },
    {
      "title": "Gate, Get, Goat",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Gate",
          "note": "গেট",
          "say": "Gate"
        },
        {
          "en": "Get",
          "note": "পাওয়া",
          "say": "Get"
        },
        {
          "en": "Goat",
          "note": "ছাগল",
          "say": "Goat"
        }
      ],
      "tip": "\"the main gate\" মানে প্রধান গেট।"
    }
  ],
  "listening": [
    {
      "say": "I have a delivery for Room twelve.",
      "options": [
        {
          "t": "বারো নম্বর রুমের ডেলিভারি আছে",
          "ok": true
        },
        {
          "t": "বারো তলার ডেলিভারি",
          "ok": false
        },
        {
          "t": "রুম নেই",
          "ok": false
        }
      ],
      "why": "delivery মানে ডেলিভারি।"
    },
    {
      "say": "Where can I park?",
      "options": [
        {
          "t": "আমি কোথায় গাড়ি রাখতে পারি",
          "ok": true
        },
        {
          "t": "আমি কোথায় যাব",
          "ok": false
        },
        {
          "t": "গাড়ি কোথায়",
          "ok": false
        }
      ],
      "why": "park মানে গাড়ি রাখা।"
    },
    {
      "say": "Is this the main gate?",
      "options": [
        {
          "t": "এটা কি প্রধান গেট",
          "ok": true
        },
        {
          "t": "এটা কি বন্ধ গেট",
          "ok": false
        },
        {
          "t": "এটা কি আপনার গাড়ি",
          "ok": false
        }
      ],
      "why": "main মানে প্রধান।"
    },
    {
      "say": "I will be five minutes only.",
      "options": [
        {
          "t": "আমি শুধু পাঁচ মিনিট থাকব",
          "ok": true
        },
        {
          "t": "আমি পাঁচ ঘণ্টা থাকব",
          "ok": false
        },
        {
          "t": "আমি আসব না",
          "ok": false
        }
      ],
      "why": "five minutes মানে পাঁচ মিনিট।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"পার্সেল\" (ইংরেজিতে লিখুন)",
      "answers": [
        "parcel",
        "package"
      ],
      "show": "Parcel",
      "why": "Parcel = পার্সেল।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Please park over there.",
      "answers": [
        "please park over there"
      ],
      "show": "Please park over there.",
      "why": "park = গাড়ি রাখা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Please stop ___.",
      "answers": [
        "here"
      ],
      "show": "here",
      "why": "here = এখানে।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "একটা ভ্যান গেটে এলো। কোন ক্রমে?",
      "steps": [
        {
          "en": "Ask the driver to stop",
          "bn": "চালককে থামতে বলুন"
        },
        {
          "en": "Ask: What is your delivery for?",
          "bn": "জিজ্ঞেস করুন: কিসের ডেলিভারি?"
        },
        {
          "en": "Check the vehicle number and log it",
          "bn": "গাড়ির নম্বর দেখে খাতায় লিখুন"
        },
        {
          "en": "Show where to park",
          "bn": "কোথায় রাখবেন দেখিয়ে দিন"
        }
      ],
      "why": "থামানো, জিজ্ঞাসা, লেখা, তারপর দিকনির্দেশ।"
    },
    {
      "ask": "একজন বললেন পার্সেল ভেতরে নিয়ে যাবেন। কী করবেন?",
      "steps": [
        {
          "en": "Stay polite",
          "bn": "ভদ্র থাকুন"
        },
        {
          "en": "Ask: Who is it for?",
          "bn": "জিজ্ঞেস করুন: কার জন্য?"
        },
        {
          "en": "Call the person to collect it",
          "bn": "গ্রহীতাকে ডাকুন"
        },
        {
          "en": "Log the parcel",
          "bn": "পার্সেল খাতায় লিখুন"
        }
      ],
      "why": "কার জন্য জানা ও খাতায় লেখা জরুরি।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "একটা গাড়ি বলছে \"শুধু এক মিনিট\", গেটে নম্বর দেখতে চান না।",
      "options": [
        {
          "t": "I let it in. (ঢুকতে দিই)",
          "ok": true
        },
        {
          "t": "I check the number. (নম্বর দেখি)",
          "ok": false
        },
        {
          "t": "I follow the site rule. (সাইটের নিয়ম মানি)",
          "ok": false
        }
      ],
      "why": "\"এক মিনিট\" বলে নিয়ম ছাড়বেন না।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "একটা পার্সেল কার জন্য কেউ জানে না।",
      "options": [
        {
          "t": "I take it inside. (ভেতরে নিই)",
          "ok": true
        },
        {
          "t": "I do not accept it. I call my supervisor. (গ্রহণ করি না, সুপারভাইজারকে ডাকি)",
          "ok": false
        },
        {
          "t": "I write it in the log. (খাতায় লিখি)",
          "ok": false
        }
      ],
      "why": "অজানা পার্সেল নিজে নেবেন না।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "গাড়ি ভুল জায়গায় রাখা, পথ আটকাচ্ছে।",
      "options": [
        {
          "t": "I shout. (চিৎকার করি)",
          "ok": true
        },
        {
          "t": "I say: Please move the car. (বলি: গাড়িটা সরান)",
          "ok": false
        },
        {
          "t": "I point to the parking area. (পার্কিং দেখাই)",
          "ok": false
        }
      ],
      "why": "ভদ্রভাবে বলুন।"
    }
  ],
  "speak": [
    0,
    2,
    4
  ],
  "dialogue": [
    {
      "boss": "I have a delivery.",
      "bn": "আমার একটা ডেলিভারি আছে।",
      "choices": [
        {
          "stars": 3,
          "en": "Good morning. Who is it for, please?",
          "reply": "Mr. Khan, Room twelve.",
          "replyBn": "মিস্টার খান, রুম বারো।",
          "tip": "দারুণ! কার জন্য জিজ্ঞেস করেছেন।"
        },
        {
          "stars": 2,
          "en": "Where?",
          "reply": "Room twelve.",
          "replyBn": "রুম বারো।",
          "tip": "\"Who is it for?\" বলুন।"
        },
        {
          "stars": 1,
          "en": "Go in.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "যাচাই ছাড়া ঢুকতে দেবেন না।"
        }
      ]
    },
    {
      "boss": "Where can I park the van?",
      "bn": "ভ্যান কোথায় রাখব?",
      "choices": [
        {
          "stars": 3,
          "en": "Please park over there, near the white line.",
          "reply": "Okay. Thanks.",
          "replyBn": "ঠিক আছে। ধন্যবাদ।",
          "tip": "দারুণ! জায়গা দেখিয়ে দিয়েছেন।"
        },
        {
          "stars": 2,
          "en": "There.",
          "reply": "Where?",
          "replyBn": "কোথায়?",
          "tip": "জায়গাটা ভালো করে বলুন।"
        },
        {
          "stars": 1,
          "en": "Anywhere.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "জায়গা ঠিক করে বলে দিন।"
        }
      ]
    },
    {
      "boss": "Can I leave this parcel here?",
      "bn": "আমি কি পার্সেলটা এখানে রাখতে পারি?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Who is it for? I will call him and write it in the log.",
          "reply": "For Mr. Khan.",
          "replyBn": "মিস্টার খানের জন্য।",
          "tip": "দারুণ! কার জন্য ও খাতা।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Thanks.",
          "replyBn": "ধন্যবাদ।",
          "tip": "কার জন্য জিজ্ঞেস করুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Why?",
          "replyBn": "কেন?",
          "tip": "ভদ্রভাবে নিয়ম বলুন।"
        }
      ]
    },
    {
      "boss": "My van is only here for five minutes.",
      "bn": "আমার ভ্যান শুধু পাঁচ মিনিট থাকবে।",
      "choices": [
        {
          "stars": 3,
          "en": "Okay, sir. Please park over there and tell me when you leave.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! শর্ত পরিষ্কার।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "কোথায় রাখবেন বলুন।"
        },
        {
          "stars": 1,
          "en": "No parking.",
          "reply": "But...",
          "replyBn": "কিন্তু...",
          "tip": "ভদ্রভাবে বিকল্প দেখান।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "অজানা পার্সেল নিজে ভেতরে নিয়ে যাওয়া উচিত।",
      "a": false,
      "why": "কার জন্য জানুন, সুপারভাইজারকে বলুন।"
    },
    {
      "q": "\"Park\" মানে গাড়ি রাখা।",
      "a": true,
      "why": "park = গাড়ি রাখা।"
    },
    {
      "q": "গাড়ির নম্বর খাতায় লেখা ভালো।",
      "a": true,
      "why": "পরে কাজে লাগে।"
    },
    {
      "q": "\"এক মিনিট\" বললে নিয়ম না মানলেও চলে।",
      "a": false,
      "why": "নিয়ম সবার জন্য।"
    },
    {
      "q": "\"Who is it for?\" মানে এটা কার জন্য?",
      "a": true,
      "why": "for = জন্য।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Please stop here.",
        "bn": "দয়া করে এখানে থামুন।"
      },
      {
        "en": "Who is it for?",
        "bn": "এটা কার জন্য?"
      },
      {
        "en": "Please park over there.",
        "bn": "দয়া করে ওখানে গাড়ি রাখুন।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কোম্পানি ও সাইটের নিয়ম এবং সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Patrol & Suspicious Things",
    "id": "sg-patrol"
  }
};
