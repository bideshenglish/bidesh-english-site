window.LESSON = {
  "id": "nr-id",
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
    "নতুন নার্স",
    "দক্ষ নার্স",
    "ভরসার নার্স"
  ],
  "who": "নার্স",
  "title": "Patient Name, Wristband & Admission",
  "titleBn": "রোগীর নাম, হাতের ব্যান্ড ও ভর্তি",
  "scene": "WHO ৯টা রোগী-নিরাপত্তা সমাধানের একটা হলো রোগী শনাক্তকরণ। কিছু করার আগে নিশ্চিত হোন এটাই সেই রোগী। হাসপাতালের নিজস্ব নিয়ম আগে।",
  "hook": {
    "en": "What is your name, please?",
    "bn": "আপনার নাম কী, দয়া করে?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "What is your name, please?",
      "bn": "আপনার নাম কী, দয়া করে?",
      "pr": "হোয়াট ইজ ইওর নেম, প্লিজ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can I check your wristband?",
      "bn": "আমি কি আপনার হাতের ব্যান্ড দেখতে পারি?",
      "pr": "ক্যান আই চেক ইওর রিস্টব্যান্ড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please tell me your date of birth.",
      "bn": "আপনার জন্মতারিখ বলুন।",
      "pr": "প্লিজ টেল মি ইওর ডেট অব বার্থ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Do you have any allergies?",
      "bn": "আপনার কোনো অ্যালার্জি আছে?",
      "pr": "ডু ইউ হ্যাভ এনি অ্যালার্জিজ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will take you to your bed.",
      "bn": "আমি আপনাকে বিছানায় নিয়ে যাব।",
      "pr": "আই উইল টেক ইউ টু ইওর বেড।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is this the right patient?",
      "bn": "এটাই কি সঠিক রোগী?",
      "pr": "ইজ দিস দ্য রাইট পেশেন্ট?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "The patient was admitted this morning.",
      "bn": "রোগী আজ সকালে ভর্তি হয়েছে।",
      "pr": "দ্য পেশেন্ট ওয়জ অ্যাডমিটেড দিস মর্নিং।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Always check the name before you start.",
      "bn": "শুরুর আগে সবসময় নাম মিলিয়ে নিন।",
      "pr": "অলওয়েজ চেক দ্য নেম বিফোর ইউ স্টার্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Two patients have a similar name.",
      "bn": "দুজন রোগীর নাম কাছাকাছি।",
      "pr": "টু পেশেন্টস হ্যাভ আ সিমিলার নেম।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "The wristband is missing.",
      "bn": "হাতের ব্যান্ড নেই।",
      "pr": "দ্য রিস্টব্যান্ড ইজ মিসিং।"
    }
  ],
  "traps": [
    {
      "title": "Patient, Patience, Passion",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Patient",
          "note": "রোগী",
          "say": "Patient"
        },
        {
          "en": "Patience",
          "note": "ধৈর্য",
          "say": "Patience"
        },
        {
          "en": "Passion",
          "note": "আবেগ",
          "say": "Passion"
        }
      ],
      "tip": "\"a patient\" মানে রোগী।"
    },
    {
      "title": "Admit, Add, Admire",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Admit",
          "note": "ভর্তি করা",
          "say": "Admit"
        },
        {
          "en": "Add",
          "note": "যোগ করা",
          "say": "Add"
        },
        {
          "en": "Admire",
          "note": "প্রশংসা করা",
          "say": "Admire"
        }
      ],
      "tip": "\"admit\" মানে হাসপাতালে ভর্তি করা।"
    },
    {
      "title": "Allergy, Energy, Angry",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Allergy",
          "note": "অ্যালার্জি",
          "say": "Allergy"
        },
        {
          "en": "Energy",
          "note": "শক্তি",
          "say": "Energy"
        },
        {
          "en": "Angry",
          "note": "রাগী",
          "say": "Angry"
        }
      ],
      "tip": "\"allergy\" মানে অ্যালার্জি।"
    }
  ],
  "listening": [
    {
      "say": "What is your name, please?",
      "options": [
        {
          "t": "আপনার নাম কী",
          "ok": true
        },
        {
          "t": "আপনি কোথায় থাকেন",
          "ok": false
        },
        {
          "t": "আপনার বয়স কত",
          "ok": false
        }
      ],
      "why": "name মানে নাম।"
    },
    {
      "say": "Can I check your wristband?",
      "options": [
        {
          "t": "আমি কি আপনার হাতের ব্যান্ড দেখতে পারি",
          "ok": true
        },
        {
          "t": "আমি কি ব্যান্ড খুলব",
          "ok": false
        },
        {
          "t": "ব্যান্ড ছুড়ে ফেলব",
          "ok": false
        }
      ],
      "why": "check মানে দেখা।"
    },
    {
      "say": "Do you have any allergies?",
      "options": [
        {
          "t": "আপনার কোনো অ্যালার্জি আছে",
          "ok": true
        },
        {
          "t": "আপনি কি ক্ষুধার্ত",
          "ok": false
        },
        {
          "t": "আপনি কি ক্লান্ত",
          "ok": false
        }
      ],
      "why": "allergies মানে অ্যালার্জি।"
    },
    {
      "say": "Always check the name before you start.",
      "options": [
        {
          "t": "শুরুর আগে সবসময় নাম মিলিয়ে নিন",
          "ok": true
        },
        {
          "t": "নাম না দেখেই শুরু করুন",
          "ok": false
        },
        {
          "t": "নাম মুছে ফেলুন",
          "ok": false
        }
      ],
      "why": "before মানে আগে।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"রোগী\" (ইংরেজিতে লিখুন)",
      "answers": [
        "patient"
      ],
      "show": "Patient",
      "why": "Patient = রোগী।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "What is your name, please?",
      "answers": [
        "what is your name please"
      ],
      "show": "What is your name, please?",
      "why": "name = নাম।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Can I check your ___?",
      "answers": [
        "wristband"
      ],
      "show": "wristband",
      "why": "wristband = হাতের ব্যান্ড।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "রোগী চেনার ধাপ কোন ক্রমে?",
      "steps": [
        {
          "en": "Greet the patient",
          "bn": "রোগীকে সালাম দিন"
        },
        {
          "en": "Ask the name",
          "bn": "নাম জিজ্ঞেস করুন"
        },
        {
          "en": "Check the wristband",
          "bn": "হাতের ব্যান্ড দেখুন"
        },
        {
          "en": "Then start the care",
          "bn": "তারপর কাজ শুরু করুন"
        }
      ],
      "why": "WHO: রোগী শনাক্তকরণ আগে।"
    },
    {
      "ask": "দুজনের নাম কাছাকাছি। কী করবেন?",
      "steps": [
        {
          "en": "Stop and think",
          "bn": "থেমে ভাবুন"
        },
        {
          "en": "Ask the full name",
          "bn": "পুরো নাম জিজ্ঞেস করুন"
        },
        {
          "en": "Check the wristband",
          "bn": "ব্যান্ড দেখুন"
        },
        {
          "en": "Tell the nurse in charge",
          "bn": "দায়িত্বে নার্সকে জানান"
        }
      ],
      "why": "ভুল রোগী মানে বড় বিপদ।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "নাম না জিজ্ঞেস করেই কাজ শুরু করছেন।",
      "options": [
        {
          "t": "I start. (শুরু করি)",
          "ok": true
        },
        {
          "t": "I ask the name. (নাম জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I check the wristband. (ব্যান্ড দেখি)",
          "ok": false
        }
      ],
      "why": "WHO: রোগী শনাক্তকরণ নিরাপত্তার সমাধান।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "রোগী ঘুমাচ্ছেন, ব্যান্ড নেই।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I tell the nurse in charge. (দায়িত্বে নার্সকে জানাই)",
          "ok": false
        },
        {
          "t": "I wait for help. (সাহায্যের জন্য অপেক্ষা করি)",
          "ok": false
        }
      ],
      "why": "আন্দাজে কাজ নয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "রোগী বললেন: আমার অ্যালার্জি আছে। আপনি শুনলেন না।",
      "options": [
        {
          "t": "I ignore. (উপেক্ষা করি)",
          "ok": true
        },
        {
          "t": "I write it down and tell the team. (লিখে টিমকে জানাই)",
          "ok": false
        },
        {
          "t": "I tell the doctor. (ডাক্তারকে জানাই)",
          "ok": false
        }
      ],
      "why": "অ্যালার্জি জানানো রোগীর নিরাপত্তা।"
    }
  ],
  "speak": [
    0,
    1,
    3
  ],
  "dialogue": [
    {
      "boss": "Who are you?",
      "bn": "আপনি কে?",
      "choices": [
        {
          "stars": 3,
          "en": "I am Rahim, your nurse. May I ask your name, please?",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Nurse.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Rahim.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Why do you look at my wrist?",
      "bn": "আমার হাত দেখছেন কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "I am checking your wristband to make sure you are the right patient.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Wait.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Just checking.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "I have an allergy.",
      "bn": "আমার অ্যালার্জি আছে।",
      "choices": [
        {
          "stars": 3,
          "en": "Thank you. I will write it down and tell the doctor.",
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
      "boss": "My name is Ali Khan.",
      "bn": "আমার নাম আলী খান।",
      "choices": [
        {
          "stars": 3,
          "en": "Thank you, Mr Khan. Please tell me your date of birth.",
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
    }
  ],
  "quiz": [
    {
      "q": "নাম না মিলিয়ে কাজ শুরু করা ঠিক।",
      "a": false,
      "why": "আগে নাম ও ব্যান্ড মিলান।"
    },
    {
      "q": "\"Patient\" মানে রোগী।",
      "a": true,
      "why": "patient।"
    },
    {
      "q": "WHO: রোগী শনাক্তকরণ ৯টা সমাধানের একটা।",
      "a": true,
      "why": "সূত্র: WHO।"
    },
    {
      "q": "অ্যালার্জির কথা শুনলে লিখে টিমকে জানান।",
      "a": true,
      "why": "নিরাপত্তা।"
    },
    {
      "q": "ব্যান্ড না থাকলে দায়িত্বে নার্সকে জানান।",
      "a": true,
      "why": "আন্দাজ নয়।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "What is your name, please?",
        "bn": "আপনার নাম কী, দয়া করে?"
      },
      {
        "en": "Can I check your wristband?",
        "bn": "আমি কি আপনার হাতের ব্যান্ড দেখতে পারি?"
      },
      {
        "en": "Do you have any allergies?",
        "bn": "আপনার কোনো অ্যালার্জি আছে?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার হাসপাতালের নিয়ম, প্রশিক্ষণ ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Vital Signs: Temperature, Pulse & Breathing",
    "id": "nr-vitals"
  }
};
