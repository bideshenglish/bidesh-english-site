window.LESSON = {
  "id": "nr-report",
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
  "title": "Reporting Changes to the Doctor & Handover",
  "titleBn": "ডাক্তারকে পরিবর্তন জানানো ও হ্যান্ডওভার",
  "scene": "O*NET: রোগীর অবস্থার পরিবর্তন নজরে রাখা ও রিপোর্ট করা নার্সের কাজ। WHO: হ্যান্ডওভারে যোগাযোগ রোগী-নিরাপত্তার একটা সমাধান। সংক্ষেপে, স্পষ্টভাবে, গুরুত্বপূর্ণ কথা আগে বলুন।",
  "hook": {
    "en": "Doctor, his breathing is worse.",
    "bn": "ডাক্তার, তার শ্বাসের কষ্ট বেড়েছে।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Doctor, I am worried about this patient.",
      "bn": "ডাক্তার, আমি এই রোগীকে নিয়ে চিন্তিত।",
      "pr": "ডক্টর, আই অ্যাম ওরিড অ্যাবাউট দিস পেশেন্ট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "His breathing is worse than before.",
      "bn": "তার শ্বাস আগের চেয়ে খারাপ।",
      "pr": "হিজ ব্রিদিং ইজ ওয়ার্স দ্যান বিফোর।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "She has a fever since this morning.",
      "bn": "সকাল থেকে তার জ্বর।",
      "pr": "শি হ্যাজ আ ফিভার সিন্স দিস মর্নিং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can you come and see him now?",
      "bn": "আপনি কি এখনই এসে দেখতে পারেন?",
      "pr": "ক্যান ইউ কাম অ্যান্ড সি হিম নাউ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please repeat that. I want to be sure.",
      "bn": "দয়া করে আবার বলুন। আমি নিশ্চিত হতে চাই।",
      "pr": "প্লিজ রিপিট দ্যাট। আই ওয়ান্ট টু বি শিওর।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will write it in the notes.",
      "bn": "আমি নোটে লিখে রাখব।",
      "pr": "আই উইল রাইট ইট ইন দ্য নোটস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "The doctor will see her soon.",
      "bn": "ডাক্তার শীঘ্রই তাকে দেখবেন।",
      "pr": "দ্য ডক্টর উইল সি হার সুন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Please give the handover to the night nurse.",
      "bn": "রাতের নার্সকে হ্যান্ডওভার দিন।",
      "pr": "প্লিজ গিভ দ্য হ্যান্ডওভার টু দ্য নাইট নার্স।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell the next nurse what has changed.",
      "bn": "পরের নার্সকে বলুন কী বদলেছে।",
      "pr": "টেল দ্য নেক্সট নার্স হোয়াট হ্যাজ চেঞ্জড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "He is stable now.",
      "bn": "সে এখন স্থিতিশীল।",
      "pr": "হি ইজ স্টেবল নাউ।"
    }
  ],
  "traps": [
    {
      "title": "Doctor, Daughter, Dentist",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Doctor",
          "note": "ডাক্তার",
          "say": "Doctor"
        },
        {
          "en": "Daughter",
          "note": "মেয়ে",
          "say": "Daughter"
        },
        {
          "en": "Dentist",
          "note": "দাঁতের ডাক্তার",
          "say": "Dentist"
        }
      ],
      "tip": "\"a doctor\" মানে ডাক্তার।"
    },
    {
      "title": "Worse, Worth, Worry",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Worse",
          "note": "আরও খারাপ",
          "say": "Worse"
        },
        {
          "en": "Worth",
          "note": "মূল্যবান",
          "say": "Worth"
        },
        {
          "en": "Worry",
          "note": "চিন্তা",
          "say": "Worry"
        }
      ],
      "tip": "\"worse\" মানে আরও খারাপ।"
    },
    {
      "title": "Stable, Table, Staple",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Stable",
          "note": "স্থিতিশীল",
          "say": "Stable"
        },
        {
          "en": "Table",
          "note": "টেবিল",
          "say": "Table"
        },
        {
          "en": "Staple",
          "note": "স্ট্যাপলার পিন",
          "say": "Staple"
        }
      ],
      "tip": "\"stable\" মানে স্থিতিশীল।"
    }
  ],
  "listening": [
    {
      "say": "His breathing is worse than before.",
      "options": [
        {
          "t": "তার শ্বাস আগের চেয়ে খারাপ",
          "ok": true
        },
        {
          "t": "তার শ্বাস ভালো",
          "ok": false
        },
        {
          "t": "সে ঘুমাচ্ছে",
          "ok": false
        }
      ],
      "why": "worse মানে আরও খারাপ।"
    },
    {
      "say": "Can you come and see him now?",
      "options": [
        {
          "t": "আপনি কি এখনই এসে দেখতে পারেন",
          "ok": true
        },
        {
          "t": "আপনি কি কাল আসবেন",
          "ok": false
        },
        {
          "t": "আপনি কি চলে যাচ্ছেন",
          "ok": false
        }
      ],
      "why": "now মানে এখন।"
    },
    {
      "say": "Tell the next nurse what has changed.",
      "options": [
        {
          "t": "পরের নার্সকে বলুন কী বদলেছে",
          "ok": true
        },
        {
          "t": "কিছু বলবেন না",
          "ok": false
        },
        {
          "t": "পরে ভুলে যান",
          "ok": false
        }
      ],
      "why": "changed মানে বদলেছে।"
    },
    {
      "say": "He is stable now.",
      "options": [
        {
          "t": "সে এখন স্থিতিশীল",
          "ok": true
        },
        {
          "t": "সে এখন খারাপ",
          "ok": false
        },
        {
          "t": "সে চলে গেছে",
          "ok": false
        }
      ],
      "why": "stable মানে স্থিতিশীল।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ডাক্তার\" (ইংরেজিতে লিখুন)",
      "answers": [
        "doctor"
      ],
      "show": "Doctor",
      "why": "Doctor = ডাক্তার।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Can you come and see him now?",
      "answers": [
        "can you come and see him now"
      ],
      "show": "Can you come and see him now?",
      "why": "now = এখন।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Tell the next nurse what has ___.",
      "answers": [
        "changed"
      ],
      "show": "changed",
      "why": "changed = বদলেছে।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "ডাক্তারকে জানানোর ক্রম কোনটা?",
      "steps": [
        {
          "en": "Say who the patient is",
          "bn": "রোগী কে বলুন"
        },
        {
          "en": "Say what has changed",
          "bn": "কী বদলেছে বলুন"
        },
        {
          "en": "Say what you have checked",
          "bn": "কী মেপেছেন বলুন"
        },
        {
          "en": "Ask what to do",
          "bn": "কী করতে হবে জিজ্ঞেস করুন"
        }
      ],
      "why": "সংক্ষেপে, স্পষ্টভাবে।"
    },
    {
      "ask": "শিফট শেষ। হ্যান্ডওভারে কী বলবেন?",
      "steps": [
        {
          "en": "Who the patient is",
          "bn": "রোগী কে"
        },
        {
          "en": "What changed today",
          "bn": "আজ কী বদলেছে"
        },
        {
          "en": "What is still to do",
          "bn": "কী বাকি"
        },
        {
          "en": "Ask: Any questions?",
          "bn": "জিজ্ঞেস করুন: কোনো প্রশ্ন?"
        }
      ],
      "why": "WHO: হ্যান্ডওভারে যোগাযোগ নিরাপত্তার সমাধান।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "রোগীর শ্বাস খারাপ হচ্ছে, ভাবছেন পরের শিফট দেখবে।",
      "options": [
        {
          "t": "I wait. (অপেক্ষা করি)",
          "ok": true
        },
        {
          "t": "I report now. (এখনই জানাই)",
          "ok": false
        },
        {
          "t": "I call the doctor. (ডাক্তারকে ডাকি)",
          "ok": false
        }
      ],
      "why": "O*NET: পরিবর্তন রিপোর্ট করা নার্সের কাজ।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ডাক্তার দ্রুত কিছু বললেন, বুঝেননি।",
      "options": [
        {
          "t": "I nod. (মাথা নাড়ি)",
          "ok": true
        },
        {
          "t": "I ask them to repeat. (আবার বলতে বলি)",
          "ok": false
        },
        {
          "t": "I repeat it back. (আবার বলে নিই)",
          "ok": false
        }
      ],
      "why": "ভুল বুঝলে রোগীর ক্ষতি।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "হ্যান্ডওভারে একটা গুরুত্বপূর্ণ কথা বাদ গেল।",
      "options": [
        {
          "t": "I forget it. (ভুলে যাই)",
          "ok": true
        },
        {
          "t": "I tell the next nurse. (পরের নার্সকে বলি)",
          "ok": false
        },
        {
          "t": "I write it down. (লিখে রাখি)",
          "ok": false
        }
      ],
      "why": "WHO: হ্যান্ডওভারে স্পষ্ট যোগাযোগ।"
    }
  ],
  "speak": [
    1,
    3,
    4
  ],
  "dialogue": [
    {
      "boss": "What is wrong?",
      "bn": "কী হয়েছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Doctor, Mr Khan's breathing is worse than before. Can you come now?",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Problem.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Bad.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Did you check his pulse?",
      "bn": "তুমি কি নাড়ি দেখেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, doctor. I wrote it on the chart. I will check again now.",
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
      "boss": "Any changes during the night?",
      "bn": "রাতে কোনো পরিবর্তন?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes. She had a fever at two. I wrote it in the notes.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "No.",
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
      "boss": "Please repeat what I said.",
      "bn": "আমি যা বললাম আবার বলো।",
      "choices": [
        {
          "stars": 3,
          "en": "You said to check him every hour. Is that right?",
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
          "en": "Okay.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "পরিবর্তন দেখলেও পরের শিফটের জন্য অপেক্ষা করা ঠিক।",
      "a": false,
      "why": "এখনই জানান।"
    },
    {
      "q": "\"Worse\" মানে আরও খারাপ।",
      "a": true,
      "why": "worse।"
    },
    {
      "q": "WHO: হ্যান্ডওভারে যোগাযোগ রোগী-নিরাপত্তার একটা সমাধান।",
      "a": true,
      "why": "সূত্র: WHO।"
    },
    {
      "q": "বুঝেননি হলে আবার বলতে বলুন।",
      "a": true,
      "why": "ভুল এড়াতে।"
    },
    {
      "q": "O*NET: অবস্থার পরিবর্তন রিপোর্ট করা নার্সের কাজ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Doctor, I am worried about this patient.",
        "bn": "ডাক্তার, আমি এই রোগীকে নিয়ে চিন্তিত।"
      },
      {
        "en": "His breathing is worse than before.",
        "bn": "তার শ্বাস আগের চেয়ে খারাপ।"
      },
      {
        "en": "Can you come and see him now?",
        "bn": "আপনি কি এখনই এসে দেখতে পারেন?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার হাসপাতালের নিয়ম, প্রশিক্ষণ ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Clean Hands, Gloves & Preventing Infection",
    "id": "nr-hands"
  }
};
