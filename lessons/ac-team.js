window.LESSON = {
  "id": "ac-team",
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
    "নতুন এসি ও রেফ্রিজারেটর টেকনিশিয়ান",
    "দক্ষ এসি ও রেফ্রিজারেটর টেকনিশিয়ান",
    "ভরসার এসি ও রেফ্রিজারেটর টেকনিশিয়ান"
  ],
  "who": "এসি ও রেফ্রিজারেটর টেকনিশিয়ান",
  "title": "AC Technician Team, Foreman & Pay",
  "titleBn": "এসি টেকনিশিয়ান দল, ফোরম্যান ও বেতন",
  "scene": "O*NET: দলে কাজ ৭৭% খুব জরুরি, সহকারীদের শেখানো, নিয়মিত সময়সূচি। ILO ও BHRRC: ভাষা জানলে ভালো কাজ ও বেতনের সুযোগ বাড়ে।",
  "hook": {
    "en": "Tell me what you finished today.",
    "bn": "আজ কী শেষ করেছ বলো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Which job do I do first?",
      "bn": "আমি কোন কাজ আগে করব?",
      "pr": "হুইচ জব ডু আই ডু ফার্স্ট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please say it again, slowly.",
      "bn": "আবার বলুন, ধীরে।",
      "pr": "প্লিজ সে ইট অ্যাগেইন, স্লোলি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I finished the installation.",
      "bn": "আমি ইনস্টলেশন শেষ করেছি।",
      "pr": "আই ফিনিশ্ড দ্য ইনস্টলেশন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need one more helper.",
      "bn": "আমার আরও একজন সাহায্যকারী লাগবে।",
      "pr": "আই নিড ওয়ান মোর হেল্পার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How many hours today?",
      "bn": "আজ কত ঘণ্টা?",
      "pr": "হাউ মেনি আওয়ার্স টুডে?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "When is payday?",
      "bn": "বেতন কবে?",
      "pr": "হোয়েন ইজ পেডে?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Finish this job before lunch.",
      "bn": "দুপুরের আগে এই কাজ শেষ করো।",
      "pr": "ফিনিশ দিস জব বিফোর লাঞ্চ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Work with Ali. Show him how.",
      "bn": "আলির সাথে কাজ করো। তাকে দেখাও।",
      "pr": "ওয়ার্ক উইথ আলি। শো হিম হাউ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell me when you are done.",
      "bn": "শেষ হলে আমাকে বলো।",
      "pr": "টেল মি হোয়েন ইউ আর ডান।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Overtime is extra pay.",
      "bn": "ওভারটাইমে বাড়তি বেতন।",
      "pr": "ওভারটাইম ইজ এক্সট্রা পে।"
    }
  ],
  "traps": [
    {
      "title": "Helper, Hill, Hello",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Helper",
          "note": "সাহায্যকারী",
          "say": "Helper"
        },
        {
          "en": "Hill",
          "note": "পাহাড়",
          "say": "Hill"
        },
        {
          "en": "Hello",
          "note": "হ্যালো",
          "say": "Hello"
        }
      ],
      "tip": "\"a helper\" মানে সাহায্যকারী।"
    },
    {
      "title": "Hours, Ours, Hairs",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Hours",
          "note": "ঘণ্টা",
          "say": "Hours"
        },
        {
          "en": "Ours",
          "note": "আমাদের",
          "say": "Ours"
        },
        {
          "en": "Hairs",
          "note": "চুল",
          "say": "Hairs"
        }
      ],
      "tip": "\"hours\" মানে ঘণ্টা।"
    },
    {
      "title": "Pay, Pie, Play",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Pay",
          "note": "বেতন",
          "say": "Pay"
        },
        {
          "en": "Pie",
          "note": "পিঠা",
          "say": "Pie"
        },
        {
          "en": "Play",
          "note": "খেলা",
          "say": "Play"
        }
      ],
      "tip": "\"pay\" মানে বেতন।"
    }
  ],
  "listening": [
    {
      "say": "Finish this job before lunch.",
      "options": [
        {
          "t": "দুপুরের আগে এই কাজ শেষ করো",
          "ok": true
        },
        {
          "t": "দুপুরের পরে শুরু করো",
          "ok": false
        },
        {
          "t": "এটা ফেলে দাও",
          "ok": false
        }
      ],
      "why": "before মানে আগে।"
    },
    {
      "say": "Work with Ali. Show him how.",
      "options": [
        {
          "t": "আলির সাথে কাজ করো। তাকে দেখাও",
          "ok": true
        },
        {
          "t": "একা কাজ করো",
          "ok": false
        },
        {
          "t": "বাড়ি যাও",
          "ok": false
        }
      ],
      "why": "show মানে দেখানো।"
    },
    {
      "say": "Tell me when you are done.",
      "options": [
        {
          "t": "শেষ হলে আমাকে বলো",
          "ok": true
        },
        {
          "t": "না বলে চলে যাও",
          "ok": false
        },
        {
          "t": "কাজ শুরু করো",
          "ok": false
        }
      ],
      "why": "done মানে শেষ।"
    },
    {
      "say": "Overtime is extra pay.",
      "options": [
        {
          "t": "ওভারটাইমে বাড়তি বেতন",
          "ok": true
        },
        {
          "t": "ওভারটাইম বিনা বেতনে",
          "ok": false
        },
        {
          "t": "ছুটি আছে",
          "ok": false
        }
      ],
      "why": "extra মানে বাড়তি।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"বেতন\" (ইংরেজিতে লিখুন)",
      "answers": [
        "pay"
      ],
      "show": "Pay",
      "why": "Pay = বেতন।",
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
      "en": "Tell me when you are ___.",
      "answers": [
        "done"
      ],
      "show": "done",
      "why": "done = শেষ।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "ফোরম্যানের নির্দেশ না বুঝলে কোন ক্রমে?",
      "steps": [
        {
          "en": "Stay calm",
          "bn": "শান্ত থাকুন"
        },
        {
          "en": "Say: Please say it again, slowly",
          "bn": "বলুন: আবার বলুন, ধীরে"
        },
        {
          "en": "Repeat what you understood",
          "bn": "যা বুঝেছেন আবার বলুন"
        },
        {
          "en": "Start the work",
          "bn": "কাজ শুরু করুন"
        }
      ],
      "why": "ILO: ভাষা দক্ষতা কর্মীর ক্ষমতা বাড়ায়।"
    },
    {
      "ask": "কাজ শেষ। কোন ক্রমে জানাবেন?",
      "steps": [
        {
          "en": "Test the system",
          "bn": "সিস্টেম পরীক্ষা করুন"
        },
        {
          "en": "Find the foreman",
          "bn": "ফোরম্যানকে খুঁজুন"
        },
        {
          "en": "Say: I finished the job",
          "bn": "বলুন: কাজ শেষ"
        },
        {
          "en": "Write it on the order",
          "bn": "অর্ডারে লিখুন"
        }
      ],
      "why": "শেষ করে জানানো ভালো অভ্যাস।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "নির্দেশ বোঝেননি, লজ্জায় চুপ।",
      "options": [
        {
          "t": "I stay quiet. (চুপ থাকি)",
          "ok": true
        },
        {
          "t": "I ask again. (আবার জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I ask slowly. (ধীরে বলতে বলি)",
          "ok": false
        }
      ],
      "why": "না বুঝে কাজ করলে ভুল।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "কাজ বাকি, তবু বলছেন শেষ।",
      "options": [
        {
          "t": "I say finished. (শেষ বলি)",
          "ok": true
        },
        {
          "t": "I tell the truth. (সত্য বলি)",
          "ok": false
        },
        {
          "t": "I say how long. (কত সময় লাগবে বলি)",
          "ok": false
        }
      ],
      "why": "মিথ্যায় বিশ্বাস নষ্ট।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "বেতনের হিসাব নিয়ে সন্দেহ।",
      "options": [
        {
          "t": "I stay quiet. (চুপ থাকি)",
          "ok": true
        },
        {
          "t": "I ask politely. (ভদ্রভাবে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I keep a note. (নোট রাখি)",
          "ok": false
        }
      ],
      "why": "নিজের ঘণ্টা লিখে রাখুন।"
    }
  ],
  "speak": [
    1,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "Do you understand the job?",
      "bn": "কাজটা বুঝেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Please say it again, sir. I want to do it right.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "No idea.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "What did you finish today?",
      "bn": "আজ কী শেষ করেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "I finished the installation. The test is not done yet.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Some work.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "All done.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Can you work overtime today?",
      "bn": "আজ ওভারটাইম করতে পারবে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Is it extra pay?",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Maybe.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "No pay no work.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Any problem?",
      "bn": "কোনো সমস্যা?",
      "choices": [
        {
          "stars": 3,
          "en": "The ladder is damaged, sir. Please check.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "No problem.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Everything bad.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "নির্দেশ না বুঝলে চুপ থাকা ভালো।",
      "a": false,
      "why": "আবার জিজ্ঞেস করুন।"
    },
    {
      "q": "\"Overtime\" মানে অতিরিক্ত সময়ের কাজ।",
      "a": true,
      "why": "overtime।"
    },
    {
      "q": "কাজ বাকি থাকলে সত্যি বলা উচিত।",
      "a": true,
      "why": "সত্য বলুন।"
    },
    {
      "q": "O*NET: এই পেশায় দলে কাজ খুব জরুরি।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "নিজের কাজের ঘণ্টা লিখে রাখা ভালো।",
      "a": true,
      "why": "বেতনের হিসাবে সাহায্য।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Which job do I do first?",
        "bn": "আমি কোন কাজ আগে করব?"
      },
      {
        "en": "I finished the installation.",
        "bn": "আমি ইনস্টলেশন শেষ করেছি।"
      },
      {
        "en": "When is payday?",
        "bn": "বেতন কবে?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  }
};
