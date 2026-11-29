window.LESSON = {
  "id": "drv-complaints",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    3,
    6,
    7
  ],
  "ranks": [
    "নতুন ড্রাইভার",
    "দক্ষ ড্রাইভার",
    "ভরসার ড্রাইভার"
  ],
  "who": "ড্রাইভার",
  "title": "Late, Complaints & End of Day",
  "titleBn": "দেরি, অভিযোগ ও দিন শেষ",
  "scene": "দেরি বা অভিযোগ আসবেই। ভদ্রভাবে দুঃখ প্রকাশ করলে বেশিরভাগ সমস্যা মিটে যায়। দিন শেষের রিপোর্টও শিখুন।",
  "hook": {
    "en": "I am sorry for the delay, madam.",
    "bn": "দেরির জন্য দুঃখিত ম্যাডাম।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "I am sorry for the delay.",
      "bn": "দেরির জন্য আমি দুঃখিত।",
      "pr": "আই অ্যাম সরি ফর দ্য ডিলে।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Thank you for your patience.",
      "bn": "ধৈর্য ধরার জন্য ধন্যবাদ।",
      "pr": "থ্যাংক ইউ ফর ইওর পেশেন্স।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please do not eat in the car.",
      "bn": "দয়া করে গাড়িতে খাবেন না।",
      "pr": "প্লিজ ডু নট ঈট ইন দ্য কার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will report this to my company.",
      "bn": "আমি এটা কোম্পানিকে জানাব।",
      "pr": "আই উইল রিপোর্ট দিস টু মাই কোম্পানি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I have finished my work for today.",
      "bn": "আজকের কাজ শেষ করেছি।",
      "pr": "আই হ্যাভ ফিনিশড মাই ওয়ার্ক ফর টুডে।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Here is my trip report.",
      "bn": "এই নিন আমার ট্রিপের রিপোর্ট।",
      "pr": "হিয়ার ইজ মাই ট্রিপ রিপোর্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Why are you late?",
      "bn": "তুমি দেরি করলে কেন?",
      "pr": "হোয়াই আর ইউ লেট?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "I want to make a complaint.",
      "bn": "আমি অভিযোগ করতে চাই।",
      "pr": "আই ওয়ান্ট টু মেক আ কমপ্লেইন্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "You took the wrong road.",
      "bn": "তুমি ভুল রাস্তা ধরেছ।",
      "pr": "ইউ টুক দ্য রং রোড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Clean the car and park it.",
      "bn": "গাড়ি পরিষ্কার করে পার্ক করো।",
      "pr": "ক্লিন দ্য কার অ্যান্ড পার্ক ইট।"
    }
  ],
  "traps": [
    {
      "title": "Complain, Complete, Compare",
      "intro": "শুরুটা এক, শেষটা আলাদা।",
      "items": [
        {
          "en": "Complain",
          "note": "অভিযোগ করা",
          "say": "Complain"
        },
        {
          "en": "Complete",
          "note": "শেষ করা",
          "say": "Complete"
        },
        {
          "en": "Compare",
          "note": "তুলনা করা",
          "say": "Compare"
        }
      ],
      "tip": "\"I want to complain\" মানে আমি অভিযোগ করতে চাই।"
    },
    {
      "title": "Patience, Patient, Passion",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Patience",
          "note": "ধৈর্য",
          "say": "Patience"
        },
        {
          "en": "Patient",
          "note": "রোগী, বা ধৈর্যশীল",
          "say": "Patient"
        },
        {
          "en": "Passion",
          "note": "আবেগ",
          "say": "Passion"
        }
      ],
      "tip": "\"Thank you for your patience\" ভদ্র কথা।"
    },
    {
      "title": "Report, Repeat, Refund",
      "intro": "শুরুটা এক রকম।",
      "items": [
        {
          "en": "Report",
          "note": "রিপোর্ট, জানানো",
          "say": "Report"
        },
        {
          "en": "Repeat",
          "note": "আবার বলা",
          "say": "Repeat"
        },
        {
          "en": "Refund",
          "note": "টাকা ফেরত",
          "say": "Refund"
        }
      ],
      "tip": "\"Please repeat\" মানে আবার বলুন। \"Report\" মানে জানানো।"
    }
  ],
  "listening": [
    {
      "say": "Why are you late?",
      "options": [
        {
          "t": "তুমি দেরি করলে কেন?",
          "ok": true
        },
        {
          "t": "তুমি এত তাড়াতাড়ি কেন?",
          "ok": false
        },
        {
          "t": "তুমি কোথায় থাকো?",
          "ok": false
        }
      ],
      "why": "why মানে কেন। late মানে দেরি।"
    },
    {
      "say": "I want to make a complaint.",
      "options": [
        {
          "t": "আমি অভিযোগ করতে চাই",
          "ok": true
        },
        {
          "t": "আমি খুশি",
          "ok": false
        },
        {
          "t": "আমি টাকা দিতে চাই",
          "ok": false
        }
      ],
      "why": "complaint মানে অভিযোগ।"
    },
    {
      "say": "You took the wrong road.",
      "options": [
        {
          "t": "তুমি ভুল রাস্তা ধরেছ",
          "ok": true
        },
        {
          "t": "তুমি ঠিক রাস্তা ধরেছ",
          "ok": false
        },
        {
          "t": "তুমি রাস্তা বন্ধ করেছ",
          "ok": false
        }
      ],
      "why": "wrong মানে ভুল। took মানে ধরেছ।"
    },
    {
      "say": "Clean the car and park it.",
      "options": [
        {
          "t": "গাড়ি পরিষ্কার করে পার্ক করো",
          "ok": true
        },
        {
          "t": "গাড়ি বিক্রি করো",
          "ok": false
        },
        {
          "t": "গাড়ি নিয়ে বাড়ি যাও",
          "ok": false
        }
      ],
      "why": "clean মানে পরিষ্কার। park মানে গাড়ি রাখা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"অভিযোগ\" (ইংরেজিতে লিখুন)",
      "answers": [
        "complaint"
      ],
      "show": "Complaint",
      "why": "Complaint = অভিযোগ। \"I want to make a complaint.\"",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "I am sorry for the delay.",
      "answers": [
        "i am sorry for the delay"
      ],
      "show": "I am sorry for the delay.",
      "why": "delay = দেরি।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Thank you for your ___.",
      "answers": [
        "patience"
      ],
      "show": "patience",
      "why": "patience = ধৈর্য।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "আপনি দেরি করে ফেলেছেন। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Say: I am sorry for the delay",
          "bn": "বলুন: দেরির জন্য দুঃখিত"
        },
        {
          "en": "Say the reason shortly",
          "bn": "সংক্ষেপে কারণ বলুন"
        },
        {
          "en": "Say: Thank you for your patience",
          "bn": "বলুন: ধৈর্যের জন্য ধন্যবাদ"
        },
        {
          "en": "Drive carefully",
          "bn": "সাবধানে চালান"
        }
      ],
      "why": "দেরির সময় তাড়াহুড়ো করে বিপদে পড়বেন না। আগে ক্ষমা চান, তারপর নিরাপদে চালান।"
    },
    {
      "ask": "দিন শেষ। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Park the car safely",
          "bn": "নিরাপদে গাড়ি পার্ক করুন"
        },
        {
          "en": "Check the car for damage",
          "bn": "ক্ষতি আছে কি না দেখুন"
        },
        {
          "en": "Write the trip report",
          "bn": "ট্রিপের রিপোর্ট লিখুন"
        },
        {
          "en": "Tell the boss: I have finished",
          "bn": "বসকে বলুন: আমার কাজ শেষ"
        }
      ],
      "why": "সমস্যা থাকলে আজই জানান। কাল পর্যন্ত ফেলে রাখবেন না।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "যাত্রী অভিযোগ করছেন।",
      "options": [
        {
          "t": "I shout back. (পাল্টা চিৎকার করি)",
          "ok": true
        },
        {
          "t": "I say: I am sorry. (দুঃখিত বলি)",
          "ok": false
        },
        {
          "t": "I listen carefully. (মন দিয়ে শুনি)",
          "ok": false
        }
      ],
      "why": "শান্ত থাকলে সমস্যা ছোট থাকে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "আপনি দেরি করেছেন।",
      "options": [
        {
          "t": "I say nothing. (কিছু বলি না)",
          "ok": true
        },
        {
          "t": "I say: I am sorry for the delay. (দেরির জন্য দুঃখিত বলি)",
          "ok": false
        },
        {
          "t": "I call and tell. (ফোনে জানাই)",
          "ok": false
        }
      ],
      "why": "না জানালে যাত্রী রেগে যান।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "দিন শেষে গাড়িতে নতুন দাগ দেখলেন।",
      "options": [
        {
          "t": "I do not tell anyone. (কাউকে বলি না)",
          "ok": true
        },
        {
          "t": "I tell my boss today. (আজই বসকে বলি)",
          "ok": false
        },
        {
          "t": "I take a photo. (ছবি তুলি)",
          "ok": false
        }
      ],
      "why": "পরে ধরা পড়লে সন্দেহ বাড়ে। আজই জানান।"
    }
  ],
  "speak": [
    0,
    1,
    5
  ],
  "dialogue": [
    {
      "boss": "You are late! Why?",
      "bn": "তুমি দেরি করেছ! কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "I am sorry for the delay, madam. There was heavy traffic. Thank you for your patience.",
          "reply": "Okay. Let's go.",
          "replyBn": "ঠিক আছে। চলো।",
          "tip": "দারুণ! ক্ষমা, কারণ আর ধন্যবাদ।"
        },
        {
          "stars": 2,
          "en": "Traffic.",
          "reply": "Next time call me.",
          "replyBn": "পরের বার ফোন করো।",
          "tip": "\"Sorry\" বলতে ভুলবেন না।"
        },
        {
          "stars": 1,
          "en": "It is not my fault.",
          "reply": "I do not accept this.",
          "replyBn": "আমি এটা মানি না।",
          "tip": "দোষ চাপালে রাগ বাড়ে।"
        }
      ]
    },
    {
      "boss": "I want to make a complaint.",
      "bn": "আমি অভিযোগ করতে চাই।",
      "choices": [
        {
          "stars": 3,
          "en": "I am sorry, sir. What is the problem? I will try to help.",
          "reply": "The car is dirty.",
          "replyBn": "গাড়ি নোংরা।",
          "tip": "দারুণ! শান্ত ও সাহায্যের ইচ্ছা।"
        },
        {
          "stars": 2,
          "en": "Why?",
          "reply": "Because of the delay.",
          "replyBn": "দেরির জন্য।",
          "tip": "শান্তভাবে \"What is the problem?\" বলুন।"
        },
        {
          "stars": 1,
          "en": "Do what you want.",
          "reply": "I will report you.",
          "replyBn": "আমি তোমার নামে রিপোর্ট করব।",
          "tip": "এভাবে বললে অভিযোগ সত্যি হবে।"
        }
      ]
    },
    {
      "boss": "You took the wrong road.",
      "bn": "তুমি ভুল রাস্তা ধরেছ।",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. I will take the correct road now.",
          "reply": "Please hurry.",
          "replyBn": "তাড়াতাড়ি করো।",
          "tip": "দারুণ! স্বীকার করে সমাধান।"
        },
        {
          "stars": 2,
          "en": "The GPS said so.",
          "reply": "Check it.",
          "replyBn": "দেখে নাও।",
          "tip": "GPS-কে দোষ না দিয়ে ঠিক পথে যান।"
        },
        {
          "stars": 1,
          "en": "No, this is right.",
          "reply": "It is not.",
          "replyBn": "এটা না।",
          "tip": "না দেখে তর্ক করবেন না।"
        }
      ]
    },
    {
      "boss": "Is the car clean? Is the trip report ready?",
      "bn": "গাড়ি পরিষ্কার? ট্রিপের রিপোর্ট তৈরি?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. The car is clean. Here is my trip report.",
          "reply": "Good. Thank you.",
          "replyBn": "ভালো। ধন্যবাদ।",
          "tip": "দারুণ! দুটোই জানালেন।"
        },
        {
          "stars": 2,
          "en": "Almost.",
          "reply": "Finish it.",
          "replyBn": "শেষ করো।",
          "tip": "\"Almost\" বললে কতক্ষণ লাগবে তাও বলুন।"
        },
        {
          "stars": 1,
          "en": "I forgot.",
          "reply": "Do it now.",
          "replyBn": "এখনই করো।",
          "tip": "ভুলে গেলে সৎ উত্তর ঠিক, তবে এখনই করে ফেলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "দেরির জন্য ভদ্রভাবে \"I am sorry for the delay\" বলা ভালো।",
      "a": true,
      "why": "ক্ষমা চাইলে রাগ কমে।"
    },
    {
      "q": "অভিযোগ এলে পাল্টা চিৎকার করা উচিত।",
      "a": false,
      "why": "শান্ত থেকে বলুন: \"What is the problem?\""
    },
    {
      "q": "\"Complaint\" মানে অভিযোগ।",
      "a": true,
      "why": "complaint = অভিযোগ।"
    },
    {
      "q": "গাড়িতে দাগ পেলে আজই বসকে জানানো ভালো।",
      "a": true,
      "why": "পরে জানালে সন্দেহ বাড়ে।"
    },
    {
      "q": "\"Patience\" মানে ধৈর্য।",
      "a": true,
      "why": "patience = ধৈর্য।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "I am sorry for the delay.",
        "bn": "দেরির জন্য আমি দুঃখিত।"
      },
      {
        "en": "Thank you for your patience.",
        "bn": "ধৈর্যের জন্য ধন্যবাদ।"
      },
      {
        "en": "Here is my trip report.",
        "bn": "এই নিন আমার ট্রিপের রিপোর্ট।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কোম্পানি ও দেশের নিয়ম সবার আগে।"
  }
};
