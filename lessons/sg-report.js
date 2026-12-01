window.LESSON = {
  "id": "sg-report",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    3,
    4,
    5
  ],
  "ranks": [
    "নতুন গার্ড",
    "দক্ষ গার্ড",
    "ভরসার গার্ড"
  ],
  "who": "সেফটি গার্ড",
  "title": "Reports, Handover & Pay",
  "titleBn": "রিপোর্ট, শিফট হস্তান্তর ও বেতন",
  "scene": "কী ঘটেছে সংক্ষেপে ও সঠিকভাবে লেখা, পরের গার্ডকে বুঝিয়ে দেওয়া, আর বেতন ও ঘণ্টা জেনে নেওয়া।",
  "hook": {
    "en": "At two a.m., I found the back door open.",
    "bn": "রাত দুইটায় আমি পেছনের দরজা খোলা পেলাম।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "What time does my shift start and finish?",
      "bn": "আমার শিফট কটায় শুরু ও শেষ?",
      "pr": "হোয়াট টাইম ডাজ মাই শিফট স্টার্ট অ্যান্ড ফিনিশ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need to write a report.",
      "bn": "আমাকে একটা রিপোর্ট লিখতে হবে।",
      "pr": "আই নিড টু রাইট আ রিপোর্ট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "At ten p.m., I saw a man at the gate.",
      "bn": "রাত দশটায় আমি গেটে একজন লোক দেখলাম।",
      "pr": "অ্যাট টেন পি.এম., আই সো আ ম্যান অ্যাট দ্য গেট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Nothing special happened tonight.",
      "bn": "আজ রাতে বিশেষ কিছু ঘটেনি।",
      "pr": "নাথিং স্পেশাল হ্যাপেনড টুনাইট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is overtime paid?",
      "bn": "ওভারটাইমে কি আলাদা বেতন আছে?",
      "pr": "ইজ ওভারটাইম পেইড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "When is payday?",
      "bn": "বেতনের দিন কবে?",
      "pr": "হোয়েন ইজ পেডে?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Write the date, time and place.",
      "bn": "তারিখ, সময় ও জায়গা লেখো।",
      "pr": "রাইট দ্য ডেট, টাইম অ্যান্ড প্লেস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Write only the facts.",
      "bn": "শুধু সত্য ঘটনা লেখো।",
      "pr": "রাইট ওনলি দ্য ফ্যাক্টস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell the next guard what happened.",
      "bn": "পরের গার্ডকে কী ঘটেছে বলো।",
      "pr": "টেল দ্য নেক্সট গার্ড হোয়াট হ্যাপেনড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Your shift starts at eight.",
      "bn": "তোমার শিফট আটটায় শুরু।",
      "pr": "ইওর শিফট স্টার্টস অ্যাট এইট।"
    }
  ],
  "traps": [
    {
      "title": "Report, Support, Resort",
      "intro": "শেষ অংশ কাছাকাছি।",
      "items": [
        {
          "en": "Report",
          "note": "রিপোর্ট",
          "say": "Report"
        },
        {
          "en": "Support",
          "note": "সহায়তা",
          "say": "Support"
        },
        {
          "en": "Resort",
          "note": "রিসোর্ট",
          "say": "Resort"
        }
      ],
      "tip": "\"a report\" মানে প্রতিবেদন।"
    },
    {
      "title": "Shift, Sheet, Ship",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Shift",
          "note": "কাজের পালা",
          "say": "Shift"
        },
        {
          "en": "Sheet",
          "note": "কাগজের পাতা",
          "say": "Sheet"
        },
        {
          "en": "Ship",
          "note": "জাহাজ",
          "say": "Ship"
        }
      ],
      "tip": "\"my shift\" মানে কাজের পালা।"
    },
    {
      "title": "Fact, Fast, Fat",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Fact",
          "note": "সত্য ঘটনা",
          "say": "Fact"
        },
        {
          "en": "Fast",
          "note": "দ্রুত",
          "say": "Fast"
        },
        {
          "en": "Fat",
          "note": "চর্বি",
          "say": "Fat"
        }
      ],
      "tip": "\"the facts\" মানে সত্য ঘটনা।"
    }
  ],
  "listening": [
    {
      "say": "Write the date, time and place.",
      "options": [
        {
          "t": "তারিখ, সময় ও জায়গা লেখো",
          "ok": true
        },
        {
          "t": "শুধু নাম লেখো",
          "ok": false
        },
        {
          "t": "কিছু লিখো না",
          "ok": false
        }
      ],
      "why": "date মানে তারিখ।"
    },
    {
      "say": "Write only the facts.",
      "options": [
        {
          "t": "শুধু সত্য ঘটনা লেখো",
          "ok": true
        },
        {
          "t": "নিজের অনুমান লেখো",
          "ok": false
        },
        {
          "t": "গল্প বানাও",
          "ok": false
        }
      ],
      "why": "facts মানে সত্য ঘটনা।"
    },
    {
      "say": "Tell the next guard what happened.",
      "options": [
        {
          "t": "পরের গার্ডকে কী ঘটেছে বলো",
          "ok": true
        },
        {
          "t": "কাউকে বলো না",
          "ok": false
        },
        {
          "t": "বাড়ি যাও",
          "ok": false
        }
      ],
      "why": "next guard মানে পরের গার্ড।"
    },
    {
      "say": "Your shift starts at eight.",
      "options": [
        {
          "t": "তোমার শিফট আটটায় শুরু",
          "ok": true
        },
        {
          "t": "তোমার শিফট আটটায় শেষ",
          "ok": false
        },
        {
          "t": "আজ ছুটি",
          "ok": false
        }
      ],
      "why": "starts মানে শুরু।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"রিপোর্ট\" (ইংরেজিতে লিখুন)",
      "answers": [
        "report"
      ],
      "show": "Report",
      "why": "Report = রিপোর্ট।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "When is payday?",
      "answers": [
        "when is payday"
      ],
      "show": "When is payday?",
      "why": "payday = বেতনের দিন।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Write only the ___.",
      "answers": [
        "facts"
      ],
      "show": "facts",
      "why": "facts = সত্য ঘটনা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "রাতে কিছু ঘটল। রিপোর্ট কোন ক্রমে?",
      "steps": [
        {
          "en": "Note the time and place at once",
          "bn": "সময় ও জায়গা সাথে সাথে লিখুন"
        },
        {
          "en": "Write what you saw and did",
          "bn": "যা দেখেছেন ও করেছেন লিখুন"
        },
        {
          "en": "Write only the facts",
          "bn": "শুধু সত্য ঘটনা লিখুন"
        },
        {
          "en": "Give it to your supervisor",
          "bn": "সুপারভাইজারকে দিন"
        }
      ],
      "why": "Ontario সিলেবাস: স্পষ্ট ও নির্ভুল রিপোর্ট জরুরি।"
    },
    {
      "ask": "শিফট শেষ, পরের গার্ড এসেছে। কোন ক্রমে?",
      "steps": [
        {
          "en": "Greet him",
          "bn": "তাকে সালাম দিন"
        },
        {
          "en": "Tell him what happened",
          "bn": "কী ঘটেছে বলুন"
        },
        {
          "en": "Show him the log and keys",
          "bn": "খাতা ও চাবি দেখান"
        },
        {
          "en": "Ask: Any questions?",
          "bn": "জিজ্ঞেস করুন: কিছু জানার আছে?"
        }
      ],
      "why": "পরের জন ঠিক জানলে নিরাপত্তা বাড়ে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "রিপোর্টে নিজের অনুমান লিখতে ইচ্ছে করছে।",
      "options": [
        {
          "t": "I write my guess. (অনুমান লিখি)",
          "ok": true
        },
        {
          "t": "I write only what I saw. (শুধু যা দেখেছি)",
          "ok": false
        },
        {
          "t": "I write the time and place. (সময় ও জায়গা লিখি)",
          "ok": false
        }
      ],
      "why": "রিপোর্টে সত্য ঘটনা, অনুমান নয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ওভারটাইম বেতন আছে কি না জানেন না।",
      "options": [
        {
          "t": "I say yes and work. (হ্যাঁ বলে কাজ করি)",
          "ok": true
        },
        {
          "t": "I ask: Is overtime paid? (জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I check my contract. (চুক্তি দেখি)",
          "ok": false
        }
      ],
      "why": "আগে জেনে নিন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "শিফট শেষে পরের গার্ডকে কিছু বলেননি।",
      "options": [
        {
          "t": "I just leave. (চলে যাই)",
          "ok": true
        },
        {
          "t": "I tell him what happened. (কী ঘটেছে বলি)",
          "ok": false
        },
        {
          "t": "I show him the log. (খাতা দেখাই)",
          "ok": false
        }
      ],
      "why": "হস্তান্তর না করলে বিপদ।"
    }
  ],
  "speak": [
    1,
    3,
    5
  ],
  "dialogue": [
    {
      "boss": "What happened tonight?",
      "bn": "আজ রাতে কী ঘটেছে?",
      "choices": [
        {
          "stars": 3,
          "en": "At two a.m., I found the back door open. I locked it and wrote it in the log.",
          "reply": "Good. Write a report.",
          "replyBn": "ভালো। রিপোর্ট লেখো।",
          "tip": "দারুণ! সময়, ঘটনা ও কাজ।"
        },
        {
          "stars": 2,
          "en": "Something.",
          "reply": "What?",
          "replyBn": "কী?",
          "tip": "সময় ও ঘটনা বলুন।"
        },
        {
          "stars": 1,
          "en": "Nothing.",
          "reply": "Sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "সব জানান।"
        }
      ]
    },
    {
      "boss": "Do you understand your shift?",
      "bn": "তুমি কি তোমার শিফট বুঝেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. It starts at eight. How many hours? Is overtime paid?",
          "reply": "Twelve hours. Check your contract.",
          "replyBn": "বারো ঘণ্টা। চুক্তি দেখো।",
          "tip": "দারুণ! ঘণ্টা ও বেতনের প্রশ্ন।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "ঘণ্টা ও বেতন জিজ্ঞেস করুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Ask me.",
          "replyBn": "আমাকে জিজ্ঞেস করো।",
          "tip": "\"Can you explain?\" বলুন।"
        }
      ]
    },
    {
      "boss": "You are late. Why?",
      "bn": "তুমি দেরি করেছ। কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. The bus was late. I will leave earlier tomorrow.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! ক্ষমা, কারণ ও প্রতিশ্রুতি।"
        },
        {
          "stars": 2,
          "en": "Traffic.",
          "reply": "Call next time.",
          "replyBn": "পরের বার ফোন করো।",
          "tip": "আগে জানান।"
        },
        {
          "stars": 1,
          "en": "It is not my fault.",
          "reply": "It is your job.",
          "replyBn": "এটা তোমার দায়িত্ব।",
          "tip": "দোষ চাপাবেন না।"
        }
      ]
    },
    {
      "boss": "Do you have any problem?",
      "bn": "তোমার কি কোনো সমস্যা আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. My pay is late. When do I get it?",
          "reply": "I will check. Tomorrow.",
          "replyBn": "আমি দেখছি। কাল।",
          "tip": "দারুণ! ভদ্র ও স্পষ্ট।"
        },
        {
          "stars": 2,
          "en": "A little.",
          "reply": "What?",
          "replyBn": "কী?",
          "tip": "কী সমস্যা বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "সমস্যা থাকলে বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "রিপোর্টে নিজের অনুমান লেখা ভালো।",
      "a": false,
      "why": "শুধু সত্য ঘটনা।"
    },
    {
      "q": "শিফট শেষে পরের গার্ডকে ঘটনা জানানো উচিত।",
      "a": true,
      "why": "হস্তান্তর জরুরি।"
    },
    {
      "q": "BHRRC: গালফে ভাষা না জানলে বাংলাদেশি শ্রমিকদের ন্যায্য বেতন পাওয়া কঠিন হয়।",
      "a": true,
      "why": "সূত্র: BHRRC রিপোর্ট।"
    },
    {
      "q": "\"Shift\" মানে কাজের পালা।",
      "a": true,
      "why": "shift = পালা।"
    },
    {
      "q": "ওভারটাইমে বেতন আছে কি না আগে জিজ্ঞেস করা ভালো।",
      "a": true,
      "why": "আগে জেনে নিন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "I need to write a report.",
        "bn": "আমাকে একটা রিপোর্ট লিখতে হবে।"
      },
      {
        "en": "Nothing special happened tonight.",
        "bn": "আজ রাতে বিশেষ কিছু ঘটেনি।"
      },
      {
        "en": "Is overtime paid?",
        "bn": "ওভারটাইমে কি আলাদা বেতন আছে?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আইনি পরামর্শ নয়। নিয়ম দেশভেদে আলাদা ও বদলায়। চুক্তি ও সাইটের নিয়ম সবার আগে।"
  }
};
