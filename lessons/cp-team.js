window.LESSON = {
  "id": "cp-team",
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
    "নতুন কার্পেন্টার",
    "দক্ষ কার্পেন্টার",
    "ভরসার কার্পেন্টার"
  ],
  "who": "কার্পেন্টার",
  "title": "Carpenter Team, Foreman, Handover & Pay",
  "titleBn": "কার্পেন্টার দল, ফোরম্যান, হ্যান্ডওভার ও বেতন",
  "scene": "ফোরম্যানের নির্দেশ বোঝা, দলে কাজ, কাজ বুঝিয়ে দেওয়া, ওভারটাইম ও বেতন। ILO ও BHRRC: ভাষা জানলে ভালো কাজ ও বেতনের সুযোগ বাড়ে।",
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
      "en": "I finished the door frames.",
      "bn": "আমি দরজার ফ্রেমের কাজ শেষ করেছি।",
      "pr": "আই ফিনিশ্ড দ্য ডোর ফ্রেমস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The work is not finished yet.",
      "bn": "কাজ এখনও শেষ হয়নি।",
      "pr": "দ্য ওয়ার্ক ইজ নট ফিনিশ্ড ইয়েট।"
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
      "en": "Finish this before lunch.",
      "bn": "দুপুরের আগে এটা শেষ করো।",
      "pr": "ফিনিশ দিস বিফোর লাঞ্চ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Work with Ali on the roof frame.",
      "bn": "আলির সাথে ছাদের ফ্রেমে কাজ করো।",
      "pr": "ওয়ার্ক উইথ আলি অন দ্য রুফ ফ্রেম।"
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
      "title": "Foreman, Farmer, Fireman",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Foreman",
          "note": "দলের তদারকি করা প্রধান",
          "say": "Foreman"
        },
        {
          "en": "Farmer",
          "note": "কৃষক",
          "say": "Farmer"
        },
        {
          "en": "Fireman",
          "note": "দমকলকর্মী",
          "say": "Fireman"
        }
      ],
      "tip": "\"the foreman\" মানে সাইটের দল প্রধান।"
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
      "say": "Finish this before lunch.",
      "options": [
        {
          "t": "দুপুরের আগে এটা শেষ করো",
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
      "say": "Work with Ali on the roof frame.",
      "options": [
        {
          "t": "আলির সাথে ছাদের ফ্রেমে কাজ করো",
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
      "why": "with মানে সাথে।"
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
          "en": "Clean the area",
          "bn": "জায়গা পরিষ্কার করুন"
        },
        {
          "en": "Find the foreman",
          "bn": "ফোরম্যানকে খুঁজুন"
        },
        {
          "en": "Say: I finished",
          "bn": "বলুন: আমি শেষ করেছি"
        },
        {
          "en": "Wait for the next job",
          "bn": "পরের কাজের অপেক্ষা করুন"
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
      "why": "না বুঝে কাজ করলে ভুল হয়।"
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
      "why": "মিথ্যা বললে বিশ্বাস নষ্ট হয়।"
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
    0,
    1,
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
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "না বুঝলে বলুন।"
        },
        {
          "stars": 1,
          "en": "No idea.",
          "reply": "Listen.",
          "replyBn": "শোনো।",
          "tip": "ভদ্রভাবে বলুন।"
        }
      ]
    },
    {
      "boss": "What did you finish today?",
      "bn": "আজ কী শেষ করেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "I finished the door frames. The windows are not done yet.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Some work.",
          "reply": "What?",
          "replyBn": "কী?",
          "tip": "নির্দিষ্ট করে বলুন।"
        },
        {
          "stars": 1,
          "en": "All done.",
          "reply": "Really?",
          "replyBn": "সত্যি?",
          "tip": "সত্য বলুন।"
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
          "reply": "Yes.",
          "replyBn": "হ্যাঁ।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Maybe.",
          "reply": "Tell me.",
          "replyBn": "বলো।",
          "tip": "পরিষ্কার জানান।"
        },
        {
          "stars": 1,
          "en": "No pay no work.",
          "reply": "Hmm.",
          "replyBn": "হুম।",
          "tip": "ভদ্রভাবে বলুন।"
        }
      ]
    },
    {
      "boss": "Any problem with the work?",
      "bn": "কাজে কোনো সমস্যা?",
      "choices": [
        {
          "stars": 3,
          "en": "One ladder is not steady, sir. Please check it.",
          "reply": "Okay. Thanks.",
          "replyBn": "ঠিক আছে। ধন্যবাদ।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "No problem.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "সমস্যা থাকলে জানান।"
        },
        {
          "stars": 1,
          "en": "Everything bad.",
          "reply": "Why?",
          "replyBn": "কেন?",
          "tip": "নির্দিষ্ট করে বলুন।"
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
      "q": "ILO: ভাষা দক্ষতা অভিবাসী কর্মীর সুযোগ বাড়ায়।",
      "a": true,
      "why": "সূত্র: ILO।"
    },
    {
      "q": "নিজের কাজের ঘণ্টা লিখে রাখা ভালো।",
      "a": true,
      "why": "বেতনের হিসাবে সাহায্য করে।"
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
        "en": "I finished the door frames.",
        "bn": "আমি দরজার ফ্রেমের কাজ শেষ করেছি।"
      },
      {
        "en": "When is payday?",
        "bn": "বেতন কবে?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  }
};
