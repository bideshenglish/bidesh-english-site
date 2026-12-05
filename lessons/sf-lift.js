window.LESSON = {
  "id": "sf-lift",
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
    "নতুন স্টিল ফিক্সার",
    "দক্ষ স্টিল ফিক্সার",
    "ভরসার স্টিল ফিক্সার"
  ],
  "who": "স্টিল ফিক্সার",
  "title": "Unloading, Carrying, Cranes & Signals",
  "titleBn": "মাল নামানো, বওয়া, ক্রেন ও সংকেত",
  "scene": "O*NET: ট্রাক থেকে রড নামানো, ক্রেন-ফর্কলিফটে সরানো। SafeWork SA: ভারী বান্ডিল ক্রেনে নামান, কাজের কাছে রাখুন, পথ খালি রাখুন।",
  "hook": {
    "en": "Do not lift it alone. Use the crane.",
    "bn": "একা তুলো না। ক্রেন ব্যবহার করো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "This bundle is too heavy.",
      "bn": "এই বান্ডিল খুব ভারী।",
      "pr": "দিস বান্ডল ইজ টু হেভি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I need help to lift this.",
      "bn": "এটা তুলতে আমার সাহায্য লাগবে।",
      "pr": "আই নিড হেল্প টু লিফট দিস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where do I stand?",
      "bn": "আমি কোথায় দাঁড়াব?",
      "pr": "হোয়ার ডু আই স্ট্যান্ড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is the walkway clear?",
      "bn": "পথ কি খালি?",
      "pr": "ইজ দ্য ওয়াকওয়ে ক্লিয়ার?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I can not see the signal.",
      "bn": "আমি সংকেত দেখতে পাচ্ছি না।",
      "pr": "আই ক্যান নট সি দ্য সিগন্যাল।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where do I put the bars?",
      "bn": "রডগুলো কোথায় রাখব?",
      "pr": "হোয়ার ডু আই পুট দ্য বারস?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Use the crane for the bundle.",
      "bn": "বান্ডিলের জন্য ক্রেন ব্যবহার করো।",
      "pr": "ইউজ দ্য ক্রেন ফর দ্য বান্ডল।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Follow the signal person.",
      "bn": "সংকেতদাতার কথা মানো।",
      "pr": "ফলো দ্য সিগন্যাল পার্সন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Store the bars near the work.",
      "bn": "রড কাজের কাছে রাখো।",
      "pr": "স্টোর দ্য বারস নিয়ার দ্য ওয়ার্ক।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Keep the walkway clear.",
      "bn": "হাঁটার পথ খালি রাখো।",
      "pr": "কিপ দ্য ওয়াকওয়ে ক্লিয়ার।"
    }
  ],
  "traps": [
    {
      "title": "Crane, Cream, Train",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Crane",
          "note": "ক্রেন",
          "say": "Crane"
        },
        {
          "en": "Cream",
          "note": "ক্রিম",
          "say": "Cream"
        },
        {
          "en": "Train",
          "note": "ট্রেন",
          "say": "Train"
        }
      ],
      "tip": "\"a crane\" মানে ভারী মাল তোলার ক্রেন।"
    },
    {
      "title": "Heavy, Hairy, Heaven",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Heavy",
          "note": "ভারী",
          "say": "Heavy"
        },
        {
          "en": "Hairy",
          "note": "লোমশ",
          "say": "Hairy"
        },
        {
          "en": "Heaven",
          "note": "স্বর্গ",
          "say": "Heaven"
        }
      ],
      "tip": "\"heavy\" মানে ভারী।"
    },
    {
      "title": "Signal, Single, Signature",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Signal",
          "note": "সংকেত",
          "say": "Signal"
        },
        {
          "en": "Single",
          "note": "একটা",
          "say": "Single"
        },
        {
          "en": "Signature",
          "note": "সই",
          "say": "Signature"
        }
      ],
      "tip": "\"a signal\" মানে সংকেত।"
    }
  ],
  "listening": [
    {
      "say": "Use the crane for the bundle.",
      "options": [
        {
          "t": "বান্ডিলের জন্য ক্রেন ব্যবহার করো",
          "ok": true
        },
        {
          "t": "একা বান্ডিল তোলো",
          "ok": false
        },
        {
          "t": "বান্ডিল ফেলো",
          "ok": false
        }
      ],
      "why": "use মানে ব্যবহার।"
    },
    {
      "say": "Follow the signal person.",
      "options": [
        {
          "t": "সংকেতদাতার কথা মানো",
          "ok": true
        },
        {
          "t": "সংকেত অমান্য করো",
          "ok": false
        },
        {
          "t": "পালিয়ে যাও",
          "ok": false
        }
      ],
      "why": "follow মানে অনুসরণ।"
    },
    {
      "say": "Store the bars near the work.",
      "options": [
        {
          "t": "রড কাজের কাছে রাখো",
          "ok": true
        },
        {
          "t": "রড দূরে রাখো",
          "ok": false
        },
        {
          "t": "রড ফেলে দাও",
          "ok": false
        }
      ],
      "why": "near মানে কাছে।"
    },
    {
      "say": "Keep the walkway clear.",
      "options": [
        {
          "t": "হাঁটার পথ খালি রাখো",
          "ok": true
        },
        {
          "t": "পথে রড ফেলো",
          "ok": false
        },
        {
          "t": "পথ আটকাও",
          "ok": false
        }
      ],
      "why": "clear মানে খালি।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ক্রেন\" (ইংরেজিতে লিখুন)",
      "answers": [
        "crane"
      ],
      "show": "Crane",
      "why": "Crane = ক্রেন।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "This bundle is too heavy.",
      "answers": [
        "this bundle is too heavy"
      ],
      "show": "This bundle is too heavy.",
      "why": "heavy = ভারী।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Follow the signal ___.",
      "answers": [
        "person"
      ],
      "show": "person",
      "why": "person = ব্যক্তি।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "ভারী বান্ডিল নামানোর ধাপ কোন ক্রমে?",
      "steps": [
        {
          "en": "Check the walkway is clear",
          "bn": "পথ খালি কি না দেখুন"
        },
        {
          "en": "Ask where to stand",
          "bn": "কোথায় দাঁড়াবেন জিজ্ঞেস করুন"
        },
        {
          "en": "Watch the signal person",
          "bn": "সংকেতদাতাকে দেখুন"
        },
        {
          "en": "Put the bundle on blocks",
          "bn": "বান্ডিল ব্লকের ওপর রাখুন"
        }
      ],
      "why": "SafeWork SA: ক্রেনে নামান, ব্লক বা বেয়ারারের ওপর রাখুন।"
    },
    {
      "ask": "বান্ডিল একা তোলা যাচ্ছে না। কী করবেন?",
      "steps": [
        {
          "en": "Do not lift alone",
          "bn": "একা তুলবেন না"
        },
        {
          "en": "Ask for help",
          "bn": "সাহায্য চান"
        },
        {
          "en": "Ask for the crane",
          "bn": "ক্রেন চান"
        },
        {
          "en": "Lift together",
          "bn": "একসাথে তুলুন"
        }
      ],
      "why": "একা তুললে কোমরে চাপ পড়ে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "বান্ডিল ভারী, সবাই ব্যস্ত।",
      "options": [
        {
          "t": "I lift alone. (একা তুলি)",
          "ok": true
        },
        {
          "t": "I ask for the crane. (ক্রেন চাই)",
          "ok": false
        },
        {
          "t": "I ask for help. (সাহায্য চাই)",
          "ok": false
        }
      ],
      "why": "SafeWork SA: ভারী বান্ডিল ক্রেনে সরান।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "পথে রড পড়ে আছে।",
      "options": [
        {
          "t": "I step over. (ডিঙাই)",
          "ok": true
        },
        {
          "t": "I clear it. (সরাই)",
          "ok": false
        },
        {
          "t": "I tell the team. (দলকে বলি)",
          "ok": false
        }
      ],
      "why": "পথের জিনিসে পড়ে যেতে পারেন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "সংকেতদাতাকে দেখা যাচ্ছে না।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I stop. (থামি)",
          "ok": false
        },
        {
          "t": "I tell the foreman. (জানাই)",
          "ok": false
        }
      ],
      "why": "সংকেত না দেখে এগোবেন না।"
    }
  ],
  "speak": [
    1,
    2,
    3
  ],
  "dialogue": [
    {
      "boss": "Can you lift this bundle?",
      "bn": "তুমি কি এই বান্ডিল তুলতে পারবে?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. It is too heavy. Please use the crane.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I will try.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Yes.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Why is the walkway blocked?",
      "bn": "পথ আটকে কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. I will clear it now.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Not mine.",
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
      "boss": "Where will you stand?",
      "bn": "তুমি কোথায় দাঁড়াবে?",
      "choices": [
        {
          "stars": 3,
          "en": "Please tell me where it is safe, sir.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Here.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Anywhere.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Can you see the signal person?",
      "bn": "সংকেতদাতাকে কি দেখতে পাচ্ছ?",
      "choices": [
        {
          "stars": 3,
          "en": "No, sir. I will stop until I can see.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I think so.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Yes.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "ভারী বান্ডিল একা তোলা ভালো।",
      "a": false,
      "why": "ক্রেন বা সাহায্য নিন।"
    },
    {
      "q": "\"Crane\" মানে ক্রেন।",
      "a": true,
      "why": "crane।"
    },
    {
      "q": "O*NET: ক্রেন ও ফর্কলিফটে রড সরানো হয়।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "SafeWork SA: রড কাজের কাছে ও ব্লকের ওপর রাখা ভালো।",
      "a": true,
      "why": "সূত্র: SafeWork SA।"
    },
    {
      "q": "সংকেত না দেখেও এগোনো যায়।",
      "a": false,
      "why": "থামুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "This bundle is too heavy.",
        "bn": "এই বান্ডিল খুব ভারী।"
      },
      {
        "en": "I need help to lift this.",
        "bn": "এটা তুলতে আমার সাহায্য লাগবে।"
      },
      {
        "en": "Is the walkway clear?",
        "bn": "পথ কি খালি?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Back, Hands, Knees & Weather",
    "id": "sf-body"
  }
};
