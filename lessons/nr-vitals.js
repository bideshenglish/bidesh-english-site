window.LESSON = {
  "id": "nr-vitals",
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
  "title": "Vital Signs: Temperature, Pulse & Breathing",
  "titleBn": "ভাইটাল সাইন: তাপমাত্রা, নাড়ি ও শ্বাস",
  "scene": "O*NET: নার্সের কাজ রোগীর তথ্য ও ভাইটাল সাইন লিখে রাখা। স্বাভাবিক মান হাসপাতালে ভিন্ন, তাই সংখ্যা আন্দাজ নয়, মেপে লিখুন ও অস্বাভাবিক হলে জানান।",
  "hook": {
    "en": "I will check your temperature.",
    "bn": "আমি আপনার তাপমাত্রা মাপব।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "I will check your temperature.",
      "bn": "আমি আপনার তাপমাত্রা মাপব।",
      "pr": "আই উইল চেক ইওর টেম্পারেচার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will check your pulse.",
      "bn": "আমি আপনার নাড়ি দেখব।",
      "pr": "আই উইল চেক ইওর পালস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will check your blood pressure.",
      "bn": "আমি আপনার রক্তচাপ মাপব।",
      "pr": "আই উইল চেক ইওর ব্লাড প্রেশার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please breathe normally.",
      "bn": "স্বাভাবিকভাবে শ্বাস নিন।",
      "pr": "প্লিজ ব্রিদ নরমালি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please sit still for a moment.",
      "bn": "এক মুহূর্ত স্থির বসুন।",
      "pr": "প্লিজ সিট স্টিল ফর আ মোমেন্ট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Do you have any pain?",
      "bn": "আপনার কি ব্যথা আছে?",
      "pr": "ডু ইউ হ্যাভ এনি পেইন?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Write the numbers on the chart straight away.",
      "bn": "সংখ্যাগুলো সাথে সাথে চার্টে লিখুন।",
      "pr": "রাইট দ্য নাম্বারস অন দ্য চার্ট স্ট্রেইট অওয়ে।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "His breathing is faster than before.",
      "bn": "তার শ্বাস আগের চেয়ে দ্রুত।",
      "pr": "হিজ ব্রিদিং ইজ ফাস্টার দ্যান বিফোর।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "The reading looks wrong. Check again.",
      "bn": "মাপ ভুল মনে হচ্ছে। আবার মাপো।",
      "pr": "দ্য রিডিং লুকস রং। চেক অগেইন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell the nurse in charge if it is not normal.",
      "bn": "স্বাভাবিক না হলে দায়িত্বে নার্সকে বলো।",
      "pr": "টেল দ্য নার্স ইন চার্জ ইফ ইট ইজ নট নরমাল।"
    }
  ],
  "traps": [
    {
      "title": "Pulse, Pulses, Police",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Pulse",
          "note": "নাড়ি",
          "say": "Pulse"
        },
        {
          "en": "Pulses",
          "note": "ডাল",
          "say": "Pulses"
        },
        {
          "en": "Police",
          "note": "পুলিশ",
          "say": "Police"
        }
      ],
      "tip": "\"pulse\" মানে নাড়ি।"
    },
    {
      "title": "Breathe, Bread, Brother",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Breathe",
          "note": "শ্বাস নেওয়া",
          "say": "Breathe"
        },
        {
          "en": "Bread",
          "note": "রুটি",
          "say": "Bread"
        },
        {
          "en": "Brother",
          "note": "ভাই",
          "say": "Brother"
        }
      ],
      "tip": "\"breathe\" মানে শ্বাস নেওয়া।"
    },
    {
      "title": "Pressure, Pleasure, Present",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Pressure",
          "note": "চাপ",
          "say": "Pressure"
        },
        {
          "en": "Pleasure",
          "note": "আনন্দ",
          "say": "Pleasure"
        },
        {
          "en": "Present",
          "note": "উপস্থিত",
          "say": "Present"
        }
      ],
      "tip": "\"blood pressure\" মানে রক্তচাপ।"
    }
  ],
  "listening": [
    {
      "say": "I will check your temperature.",
      "options": [
        {
          "t": "আমি আপনার তাপমাত্রা মাপব",
          "ok": true
        },
        {
          "t": "আমি আপনার ওজন মাপব",
          "ok": false
        },
        {
          "t": "আমি আপনার উচ্চতা মাপব",
          "ok": false
        }
      ],
      "why": "temperature মানে তাপমাত্রা।"
    },
    {
      "say": "Please breathe normally.",
      "options": [
        {
          "t": "স্বাভাবিকভাবে শ্বাস নিন",
          "ok": true
        },
        {
          "t": "শ্বাস বন্ধ করুন",
          "ok": false
        },
        {
          "t": "দৌড়ে আসুন",
          "ok": false
        }
      ],
      "why": "breathe মানে শ্বাস নেওয়া।"
    },
    {
      "say": "Write the numbers on the chart straight away.",
      "options": [
        {
          "t": "সংখ্যাগুলো সাথে সাথে চার্টে লিখুন",
          "ok": true
        },
        {
          "t": "সংখ্যা ভুলে যান",
          "ok": false
        },
        {
          "t": "পরে লিখবেন",
          "ok": false
        }
      ],
      "why": "straight away মানে সাথে সাথে।"
    },
    {
      "say": "Tell the nurse in charge if it is not normal.",
      "options": [
        {
          "t": "স্বাভাবিক না হলে দায়িত্বে নার্সকে বলুন",
          "ok": true
        },
        {
          "t": "কাউকে বলবেন না",
          "ok": false
        },
        {
          "t": "পরের দিন বলুন",
          "ok": false
        }
      ],
      "why": "not normal মানে স্বাভাবিক নয়।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"নাড়ি\" (ইংরেজিতে লিখুন)",
      "answers": [
        "pulse"
      ],
      "show": "Pulse",
      "why": "Pulse = নাড়ি।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "I will check your temperature.",
      "answers": [
        "i will check your temperature"
      ],
      "show": "I will check your temperature.",
      "why": "temperature = তাপমাত্রা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Please ___ normally.",
      "answers": [
        "breathe"
      ],
      "show": "breathe",
      "why": "breathe = শ্বাস নেওয়া।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "ভাইটাল সাইন মাপার ধাপ কোন ক্রমে?",
      "steps": [
        {
          "en": "Wash your hands",
          "bn": "হাত ধুয়ে নিন"
        },
        {
          "en": "Tell the patient what you will do",
          "bn": "রোগীকে বলুন কী করবেন"
        },
        {
          "en": "Take the readings",
          "bn": "মাপ নিন"
        },
        {
          "en": "Write them on the chart",
          "bn": "চার্টে লিখুন"
        }
      ],
      "why": "O*NET: ভাইটাল সাইন লিখে রাখা নার্সের কাজ।"
    },
    {
      "ask": "মাপ অস্বাভাবিক মনে হচ্ছে। কী করবেন?",
      "steps": [
        {
          "en": "Check again",
          "bn": "আবার মাপুন"
        },
        {
          "en": "Do not ignore it",
          "bn": "উপেক্ষা করবেন না"
        },
        {
          "en": "Tell the nurse in charge",
          "bn": "দায়িত্বে নার্সকে জানান"
        },
        {
          "en": "Write the time",
          "bn": "সময় লিখুন"
        }
      ],
      "why": "পরিবর্তন রিপোর্ট করুন।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "মাপ নিয়েছেন কিন্তু পরে লিখব ভাবছেন।",
      "options": [
        {
          "t": "I write later. (পরে লিখি)",
          "ok": true
        },
        {
          "t": "I write now. (এখনই লিখি)",
          "ok": false
        },
        {
          "t": "I write it on the chart. (চার্টে লিখি)",
          "ok": false
        }
      ],
      "why": "ভুলে যেতে পারেন, ভুল তথ্য হতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "মাপ ভুল মনে হচ্ছে কিন্তু ভাবছেন কেউ দেখবে না।",
      "options": [
        {
          "t": "I write it. (লিখে দিই)",
          "ok": true
        },
        {
          "t": "I check again. (আবার মাপি)",
          "ok": false
        },
        {
          "t": "I tell someone. (কাউকে জানাই)",
          "ok": false
        }
      ],
      "why": "ভুল সংখ্যা রোগীর ক্ষতি করে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "রোগী নড়ছেন, আপনি মাপ নিচ্ছেন।",
      "options": [
        {
          "t": "I take it. (নিই)",
          "ok": true
        },
        {
          "t": "I ask them to sit still. (স্থির বসতে বলি)",
          "ok": false
        },
        {
          "t": "I wait. (অপেক্ষা করি)",
          "ok": false
        }
      ],
      "why": "নড়াচড়ায় মাপ ভুল হয়।"
    }
  ],
  "speak": [
    0,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "What are you doing?",
      "bn": "কী করছেন?",
      "choices": [
        {
          "stars": 3,
          "en": "I will check your temperature and pulse, madam. It is quick.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Checking.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Wait.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Is it normal?",
      "bn": "এটা কি স্বাভাবিক?",
      "choices": [
        {
          "stars": 3,
          "en": "I will write it on the chart and tell the nurse in charge, madam.",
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
          "en": "I don't know.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "I feel short of breath.",
      "bn": "আমার শ্বাসের কষ্ট হচ্ছে।",
      "choices": [
        {
          "stars": 3,
          "en": "Please sit up, sir. I will get help now.",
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
          "en": "Okay.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Check my pressure again.",
      "bn": "আবার আমার চাপ মাপো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will check again now.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Later.",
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
    }
  ],
  "quiz": [
    {
      "q": "মাপ না লিখে পরে লিখব ভাবা ঠিক।",
      "a": false,
      "why": "সাথে সাথে লিখুন।"
    },
    {
      "q": "\"Pulse\" মানে নাড়ি।",
      "a": true,
      "why": "pulse।"
    },
    {
      "q": "O*NET: ভাইটাল সাইন লিখে রাখা নার্সের কাজ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "মাপ ভুল মনে হলে আবার মাপুন।",
      "a": true,
      "why": "সঠিক তথ্য জরুরি।"
    },
    {
      "q": "স্বাভাবিক মান আন্দাজ করা ঠিক।",
      "a": false,
      "why": "হাসপাতালের নিয়ম দেখুন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "I will check your temperature.",
        "bn": "আমি আপনার তাপমাত্রা মাপব।"
      },
      {
        "en": "Please breathe normally.",
        "bn": "স্বাভাবিকভাবে শ্বাস নিন।"
      },
      {
        "en": "Do you have any pain?",
        "bn": "আপনার কি ব্যথা আছে?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার হাসপাতালের নিয়ম, প্রশিক্ষণ ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Reporting Changes to the Doctor & Handover",
    "id": "nr-report"
  }
};
