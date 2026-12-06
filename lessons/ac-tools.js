window.LESSON = {
  "id": "ac-tools",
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
    "নতুন এসি ও রেফ্রিজারেটর টেকনিশিয়ান",
    "দক্ষ এসি ও রেফ্রিজারেটর টেকনিশিয়ান",
    "ভরসার এসি ও রেফ্রিজারেটর টেকনিশিয়ান"
  ],
  "who": "এসি ও রেফ্রিজারেটর টেকনিশিয়ান",
  "title": "AC & Fridge Parts and Hand Tools",
  "titleBn": "এসি-ফ্রিজের অংশ ও হাতের যন্ত্র",
  "scene": "O*NET: এসি-ফ্রিজ টেকনিশিয়ান কম্প্রেসার, কন্ডেনসার, ভালভ ও থার্মোস্ট্যাট নিয়ে কাজ করে; রেঞ্চ, পাইপ যন্ত্র ও বৈদ্যুতিক টেস্টার ব্যবহার করে।",
  "hook": {
    "en": "The compressor is not running.",
    "bn": "কম্প্রেসার চলছে না।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the compressor?",
      "bn": "কম্প্রেসার কোথায়?",
      "pr": "হোয়ার ইজ দ্য কম্প্রেসার?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The filter is dirty.",
      "bn": "ফিল্টার নোংরা।",
      "pr": "দ্য ফিল্টার ইজ ডার্টি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please give me the wrench.",
      "bn": "রেঞ্চটা দিন।",
      "pr": "প্লিজ গিভ মি দ্য রেঞ্চ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need the meter.",
      "bn": "আমার মিটার লাগবে।",
      "pr": "আই নিড দ্য মিটার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the thermostat?",
      "bn": "থার্মোস্ট্যাট কোথায়?",
      "pr": "হোয়ার ইজ দ্য থার্মোস্ট্যাট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "This pipe is bent.",
      "bn": "এই পাইপ বাঁকা।",
      "pr": "দিস পাইপ ইজ বেন্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Bring the wrench and the meter.",
      "bn": "রেঞ্চ আর মিটার আনো।",
      "pr": "ব্রিং দ্য রেঞ্চ অ্যান্ড দ্য মিটার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "The outdoor unit has the compressor.",
      "bn": "বাইরের ইউনিটে কম্প্রেসার আছে।",
      "pr": "দ্য আউটডোর ইউনিট হ্যাজ দ্য কম্প্রেসার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Check the filter first.",
      "bn": "আগে ফিল্টার দেখো।",
      "pr": "চেক দ্য ফিল্টার ফার্স্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the tools back in the bag.",
      "bn": "যন্ত্র ব্যাগে ফিরিয়ে রাখো।",
      "pr": "পুট দ্য টুলস ব্যাক ইন দ্য ব্যাগ।"
    }
  ],
  "traps": [
    {
      "title": "Filter, Fitter, Feather",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Filter",
          "note": "ফিল্টার",
          "say": "Filter"
        },
        {
          "en": "Fitter",
          "note": "ফিটার",
          "say": "Fitter"
        },
        {
          "en": "Feather",
          "note": "পালক",
          "say": "Feather"
        }
      ],
      "tip": "\"a filter\" মানে ফিল্টার।"
    },
    {
      "title": "Wrench, Rich, Rinse",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Wrench",
          "note": "রেঞ্চ",
          "say": "Wrench"
        },
        {
          "en": "Rich",
          "note": "ধনী",
          "say": "Rich"
        },
        {
          "en": "Rinse",
          "note": "ধোওয়া",
          "say": "Rinse"
        }
      ],
      "tip": "\"a wrench\" মানে রেঞ্চ।"
    },
    {
      "title": "Pipe, Pie, Pine",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Pipe",
          "note": "পাইপ",
          "say": "Pipe"
        },
        {
          "en": "Pie",
          "note": "পিঠা",
          "say": "Pie"
        },
        {
          "en": "Pine",
          "note": "পাইন গাছ",
          "say": "Pine"
        }
      ],
      "tip": "\"a pipe\" মানে পাইপ।"
    }
  ],
  "listening": [
    {
      "say": "Bring the wrench and the meter.",
      "options": [
        {
          "t": "রেঞ্চ আর মিটার আনো",
          "ok": true
        },
        {
          "t": "যন্ত্র ফেলে দাও",
          "ok": false
        },
        {
          "t": "বাড়ি যাও",
          "ok": false
        }
      ],
      "why": "bring মানে আনা।"
    },
    {
      "say": "The outdoor unit has the compressor.",
      "options": [
        {
          "t": "বাইরের ইউনিটে কম্প্রেসার আছে",
          "ok": true
        },
        {
          "t": "ঘরের ভেতরে কম্প্রেসার",
          "ok": false
        },
        {
          "t": "কম্প্রেসার নেই",
          "ok": false
        }
      ],
      "why": "outdoor মানে বাইরের।"
    },
    {
      "say": "Check the filter first.",
      "options": [
        {
          "t": "আগে ফিল্টার দেখো",
          "ok": true
        },
        {
          "t": "ফিল্টার ফেলে দাও",
          "ok": false
        },
        {
          "t": "পরে দেখো",
          "ok": false
        }
      ],
      "why": "first মানে আগে।"
    },
    {
      "say": "Put the tools back in the bag.",
      "options": [
        {
          "t": "যন্ত্র ব্যাগে ফিরিয়ে রাখো",
          "ok": true
        },
        {
          "t": "যন্ত্র ছড়াও",
          "ok": false
        },
        {
          "t": "ব্যাগ ফেলো",
          "ok": false
        }
      ],
      "why": "back মানে ফিরিয়ে।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ফিল্টার\" (ইংরেজিতে লিখুন)",
      "answers": [
        "filter"
      ],
      "show": "Filter",
      "why": "Filter = ফিল্টার।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "The filter is dirty.",
      "answers": [
        "the filter is dirty"
      ],
      "show": "The filter is dirty.",
      "why": "dirty = নোংরা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Check the ___ first.",
      "answers": [
        "filter"
      ],
      "show": "filter",
      "why": "filter = ফিল্টার।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "কাজের আগে যন্ত্র নেওয়ার ক্রম কোনটা?",
      "steps": [
        {
          "en": "Read the work order",
          "bn": "ওয়ার্ক অর্ডার পড়ুন"
        },
        {
          "en": "Choose the tools",
          "bn": "যন্ত্র বাছুন"
        },
        {
          "en": "Check the meter works",
          "bn": "মিটার চলে কি না দেখুন"
        },
        {
          "en": "Put them in the bag",
          "bn": "ব্যাগে রাখুন"
        }
      ],
      "why": "O*NET: বৈদ্যুতিক পরীক্ষার যন্ত্র কাজের অংশ।"
    },
    {
      "ask": "মিটার চলছে না। কী করবেন?",
      "steps": [
        {
          "en": "Do not use it",
          "bn": "ব্যবহার করবেন না"
        },
        {
          "en": "Tell the foreman",
          "bn": "ফোরম্যানকে জানান"
        },
        {
          "en": "Get another",
          "bn": "অন্যটা নিন"
        },
        {
          "en": "Test again",
          "bn": "আবার পরীক্ষা করুন"
        }
      ],
      "why": "ভুল মিটারে ভুল ফল।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "মিটারের তার ছেঁড়া।",
      "options": [
        {
          "t": "I use it. (ব্যবহার করি)",
          "ok": true
        },
        {
          "t": "I tell the foreman. (জানাই)",
          "ok": false
        },
        {
          "t": "I get another. (অন্যটা নিই)",
          "ok": false
        }
      ],
      "why": "ছেঁড়া তারে ভুল ফল ও ঝুঁকি।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ফিল্টার নোংরা, না দেখেই কম্প্রেসার খুলতে চান।",
      "options": [
        {
          "t": "I open it. (খুলি)",
          "ok": true
        },
        {
          "t": "I check the filter first. (আগে ফিল্টার দেখি)",
          "ok": false
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "সহজ কারণ আগে দেখুন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "রেঞ্চ নেই, অন্য যন্ত্র দিয়ে চালাতে চান।",
      "options": [
        {
          "t": "I force it. (জোর করি)",
          "ok": true
        },
        {
          "t": "I ask for the wrench. (রেঞ্চ চাই)",
          "ok": false
        },
        {
          "t": "I wait. (অপেক্ষা করি)",
          "ok": false
        }
      ],
      "why": "ভুল যন্ত্রে পাইপ নষ্ট হয়।"
    }
  ],
  "speak": [
    0,
    1,
    2
  ],
  "dialogue": [
    {
      "boss": "Where is the compressor?",
      "bn": "কম্প্রেসার কোথায়?",
      "choices": [
        {
          "stars": 3,
          "en": "It is in the outdoor unit, sir.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Not sure.",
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
      "boss": "Why is the AC not cold?",
      "bn": "এসি ঠান্ডা নয় কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "The filter is dirty, sir. I will check it first.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Don't know.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Broken.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Bring the meter.",
      "bn": "মিটার আনো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will test it first.",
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
          "en": "Later.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Where are your tools?",
      "bn": "তোমার যন্ত্র কোথায়?",
      "choices": [
        {
          "stars": 3,
          "en": "In the bag, sir. I will put them back after work.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Somewhere.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Lost.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "ছেঁড়া তারের মিটার ব্যবহার করা ঠিক।",
      "a": false,
      "why": "জানান।"
    },
    {
      "q": "\"Filter\" মানে ফিল্টার।",
      "a": true,
      "why": "filter।"
    },
    {
      "q": "O*NET: বৈদ্যুতিক পরীক্ষার যন্ত্র এসি টেকনিশিয়ানের কাজের অংশ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "সহজ কারণ (ফিল্টার) আগে দেখা ভালো।",
      "a": true,
      "why": "সময় বাঁচে।"
    },
    {
      "q": "যন্ত্র ছড়িয়ে রাখা ভালো।",
      "a": false,
      "why": "ব্যাগে রাখুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Where is the compressor?",
        "bn": "কম্প্রেসার কোথায়?"
      },
      {
        "en": "The filter is dirty.",
        "bn": "ফিল্টার নোংরা।"
      },
      {
        "en": "I need the meter.",
        "bn": "আমার মিটার লাগবে।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Work Orders, Faults & Customer Talk",
    "id": "ac-plans"
  }
};
