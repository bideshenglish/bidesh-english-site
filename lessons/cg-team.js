window.LESSON = {
  "id": "cg-team",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    2,
    3,
    5
  ],
  "ranks": [
    "নতুন কেয়ারগিভার",
    "দক্ষ কেয়ারগিভার",
    "ভরসার কেয়ারগিভার"
  ],
  "who": "কেয়ারগিভার (বয়স্ক ও শিশুর যত্ন)",
  "title": "Caregiver Hours, Family Rules & Pay",
  "titleBn": "কেয়ারগিভারের সময়, পরিবারের নিয়ম ও বেতন",
  "scene": "NIOSH: যত্নকর্মীরা একা কাজ করেন, মানসিক চাপ বাড়ে; কিছু ঠিক না লাগলে জানান। ILO ও BHRRC: ভাষা জানলে ভালো কাজ ও বেতনের সুযোগ বাড়ে।",
  "hook": {
    "en": "What are my hours? When is my day off?",
    "bn": "আমার সময় কখন? ছুটি কবে?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "What are my hours?",
      "bn": "আমার কাজের সময় কখন?",
      "pr": "হোয়াট আর মাই আওয়ার্স?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "When is my day off?",
      "bn": "আমার ছুটির দিন কবে?",
      "pr": "হোয়েন ইজ মাই ডে অফ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "May I have a rest break?",
      "bn": "আমি কি বিশ্রাম নিতে পারি?",
      "pr": "মে আই হ্যাভ আ রেস্ট ব্রেক?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "What are the house rules?",
      "bn": "বাড়ির নিয়ম কী?",
      "pr": "হোয়াট আর দ্য হাউস রুলস?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I do not feel safe. I need to talk.",
      "bn": "আমি নিরাপদ বোধ করছি না। আমার কথা বলা দরকার।",
      "pr": "আই ডু নট ফিল সেইফ। আই নিড টু টক।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "When is payday?",
      "bn": "বেতন কবে?",
      "pr": "হোয়েন ইজ পেডে?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "You start at eight and finish at four.",
      "bn": "তুমি আটটায় শুরু ও চারটায় শেষ করবে।",
      "pr": "ইউ স্টার্ট অ্যাট এইট অ্যান্ড ফিনিশ অ্যাট ফোর।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "You have one day off a week.",
      "bn": "তোমার সপ্তাহে একদিন ছুটি।",
      "pr": "ইউ হ্যাভ ওয়ান ডে অফ আ উইক।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Call the agency if you have a problem.",
      "bn": "সমস্যা হলে এজেন্সিকে জানাও।",
      "pr": "কল দ্য এজেন্সি ইফ ইউ হ্যাভ আ প্রবলেম।"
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
      "title": "Agency, Agent, Again",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Agency",
          "note": "এজেন্সি",
          "say": "Agency"
        },
        {
          "en": "Agent",
          "note": "প্রতিনিধি",
          "say": "Agent"
        },
        {
          "en": "Again",
          "note": "আবার",
          "say": "Again"
        }
      ],
      "tip": "\"an agency\" মানে সংস্থা।"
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
      "say": "You start at eight and finish at four.",
      "options": [
        {
          "t": "তুমি আটটায় শুরু ও চারটায় শেষ করবে",
          "ok": true
        },
        {
          "t": "চারটায় শুরু ও আটটায় শেষ",
          "ok": false
        },
        {
          "t": "সারা দিন কাজ",
          "ok": false
        }
      ],
      "why": "start মানে শুরু।"
    },
    {
      "say": "You have one day off a week.",
      "options": [
        {
          "t": "তোমার সপ্তাহে একদিন ছুটি",
          "ok": true
        },
        {
          "t": "সপ্তাহে ছুটি নেই",
          "ok": false
        },
        {
          "t": "মাসে একদিন ছুটি",
          "ok": false
        }
      ],
      "why": "day off মানে ছুটির দিন।"
    },
    {
      "say": "Call the agency if you have a problem.",
      "options": [
        {
          "t": "সমস্যা হলে এজেন্সিকে জানাও",
          "ok": true
        },
        {
          "t": "চুপ থাকো",
          "ok": false
        },
        {
          "t": "বাড়ি চলে যাও",
          "ok": false
        }
      ],
      "why": "problem মানে সমস্যা।"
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
      "ask": "Write in English: \"ছুটি\" (ইংরেজিতে লিখুন)",
      "answers": [
        "day off",
        "rest"
      ],
      "show": "Day off",
      "why": "Day off = ছুটির দিন।",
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
      "en": "Call the ___ if you have a problem.",
      "answers": [
        "agency"
      ],
      "show": "agency",
      "why": "agency = সংস্থা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "কাজ শুরুর আগে চুক্তির ব্যাপারে কোন ক্রমে?",
      "steps": [
        {
          "en": "Ask the hours",
          "bn": "সময় জিজ্ঞেস করুন"
        },
        {
          "en": "Ask the day off",
          "bn": "ছুটি জিজ্ঞেস করুন"
        },
        {
          "en": "Ask the pay and payday",
          "bn": "বেতন ও দিন জিজ্ঞেস করুন"
        },
        {
          "en": "Keep a note",
          "bn": "নোট রাখুন"
        }
      ],
      "why": "শুরুতেই স্পষ্ট করুন।"
    },
    {
      "ask": "কিছু ঠিক লাগছে না। কী করবেন?",
      "steps": [
        {
          "en": "Stay calm",
          "bn": "শান্ত থাকুন"
        },
        {
          "en": "Tell your agency or employer",
          "bn": "এজেন্সি বা নিয়োগকর্তাকে জানান"
        },
        {
          "en": "Tell a trusted person",
          "bn": "বিশ্বস্ত কাউকে জানান"
        },
        {
          "en": "Keep a note",
          "bn": "নোট রাখুন"
        }
      ],
      "why": "NIOSH: একা কাজের চাপে সাহায্য নিন।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "কাজের সময় নিয়ে সন্দেহ, ভয়ে জিজ্ঞেস করছেন না।",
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
      "why": "শুরুতেই জেনে নিন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "টানা কাজ, বিশ্রাম নেই।",
      "options": [
        {
          "t": "I continue. (চালাই)",
          "ok": true
        },
        {
          "t": "I ask for a rest break. (বিরতি চাই)",
          "ok": false
        },
        {
          "t": "I tell the agency. (এজেন্সিকে জানাই)",
          "ok": false
        }
      ],
      "why": "ক্লান্ত যত্নকর্মী ভুল করে।"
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
      "boss": "Can you work Saturday?",
      "bn": "তুমি কি শনিবার কাজ করতে পারবে?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, madam. Is it extra pay? And when is my day off?",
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
          "en": "No.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Do you understand the rules?",
      "bn": "নিয়ম বুঝেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Please say them again slowly, madam. I want to do it right.",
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
          "en": "No.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "You must work all night.",
      "bn": "তোমাকে সারা রাত কাজ করতে হবে।",
      "choices": [
        {
          "stars": 3,
          "en": "Madam, may we talk about the hours and the rest time?",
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
          "en": "Fine.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "When do you want your pay?",
      "bn": "বেতন কবে নেবে?",
      "choices": [
        {
          "stars": 3,
          "en": "On payday, madam. May I have a note of the hours?",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Anytime.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Now.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "কাজের সময় ও বেতন জিজ্ঞেস না করাই ভালো।",
      "a": false,
      "why": "শুরুতে জিজ্ঞেস করুন।"
    },
    {
      "q": "\"Overtime\" মানে অতিরিক্ত সময়ের কাজ।",
      "a": true,
      "why": "overtime।"
    },
    {
      "q": "কিছু ঠিক না লাগলে এজেন্সি বা নিয়োগকর্তাকে জানানো উচিত।",
      "a": true,
      "why": "চুপ থাকবেন না।"
    },
    {
      "q": "ILO: ভাষা দক্ষতা অভিবাসী কর্মীর সুযোগ বাড়ায়।",
      "a": true,
      "why": "সূত্র: ILO।"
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
        "en": "What are my hours?",
        "bn": "আমার কাজের সময় কখন?"
      },
      {
        "en": "When is my day off?",
        "bn": "আমার ছুটির দিন কবে?"
      },
      {
        "en": "When is payday?",
        "bn": "বেতন কবে?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  }
};
