window.LESSON = {
  "id": "drv-signs",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    6,
    7,
    9
  ],
  "ranks": [
    "নতুন ড্রাইভার",
    "দক্ষ ড্রাইভার",
    "ভরসার ড্রাইভার"
  ],
  "who": "ড্রাইভার",
  "title": "Traffic Signs & Rules",
  "titleBn": "ট্রাফিক সাইন ও নিয়ম",
  "scene": "সাইন না বুঝলে জরিমানা বা দুর্ঘটনা হতে পারে। সবচেয়ে দরকারি সাইনের ইংরেজি এখানে শিখুন।",
  "hook": {
    "en": "No entry. Wrong way!",
    "bn": "প্রবেশ নিষেধ। উল্টো পথ!"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Is parking allowed here?",
      "bn": "এখানে কি পার্কিং করা যায়?",
      "pr": "ইজ পার্কিং অ্যালাউড হিয়ার?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "What is the speed limit here?",
      "bn": "এখানে গতিসীমা কত?",
      "pr": "হোয়াট ইজ দ্য স্পিড লিমিট হিয়ার?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is this a one-way road?",
      "bn": "এটা কি একমুখী রাস্তা?",
      "pr": "ইজ দিস আ ওয়ান-ওয়ে রোড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I did not see the sign.",
      "bn": "আমি সাইনটা দেখিনি।",
      "pr": "আই ডিড নট সি দ্য সাইন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will slow down.",
      "bn": "আমি গতি কমাচ্ছি।",
      "pr": "আই উইল স্লো ডাউন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will wear my seat belt.",
      "bn": "আমি সিটবেল্ট পরছি।",
      "pr": "আই উইল ওয়ার মাই সিট বেল্ট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "No entry.",
      "bn": "প্রবেশ নিষেধ।",
      "pr": "নো এন্ট্রি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "No parking.",
      "bn": "পার্কিং নিষেধ।",
      "pr": "নো পার্কিং।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Give way.",
      "bn": "আগে অন্যকে যেতে দিন।",
      "pr": "গিভ ওয়ে।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Slow down. School zone.",
      "bn": "গতি কমান। স্কুল এলাকা।",
      "pr": "স্লো ডাউন। স্কুল জোন।"
    }
  ],
  "traps": [
    {
      "title": "No entry, No parking, No stopping",
      "intro": "তিনটাই নিষেধ, কিন্তু কাজ আলাদা।",
      "items": [
        {
          "en": "No entry",
          "note": "ঢোকা নিষেধ",
          "say": "No entry"
        },
        {
          "en": "No parking",
          "note": "গাড়ি রেখে যাওয়া নিষেধ",
          "say": "No parking"
        },
        {
          "en": "No stopping",
          "note": "থামাও নিষেধ",
          "say": "No stopping"
        }
      ],
      "tip": "\"No parking\" মানে রেখে যাওয়া নিষেধ। \"No stopping\" মানে এক মুহূর্তও থামা নিষেধ।"
    },
    {
      "title": "One way, Two way, Wrong way",
      "intro": "একটা শব্দ বদলালে বিপদ।",
      "items": [
        {
          "en": "One way",
          "note": "একমুখী রাস্তা",
          "say": "One way"
        },
        {
          "en": "Two way",
          "note": "দুমুখী রাস্তা",
          "say": "Two way"
        },
        {
          "en": "Wrong way",
          "note": "উল্টো পথ",
          "say": "Wrong way"
        }
      ],
      "tip": "\"Wrong way\" দেখলে থামুন, উল্টোদিকে ঢুকবেন না।"
    },
    {
      "title": "Sign, Seen, Sing",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Sign",
          "note": "সাইন, চিহ্ন",
          "say": "Sign"
        },
        {
          "en": "Seen",
          "note": "দেখা হয়েছে",
          "say": "Seen"
        },
        {
          "en": "Sing",
          "note": "গান গাওয়া",
          "say": "Sing"
        }
      ],
      "tip": "\"I have not seen the sign\" মানে আমি সাইনটা দেখিনি।"
    }
  ],
  "listening": [
    {
      "say": "No entry.",
      "options": [
        {
          "t": "প্রবেশ নিষেধ",
          "ok": true
        },
        {
          "t": "ঢুকুন",
          "ok": false
        },
        {
          "t": "থামুন",
          "ok": false
        }
      ],
      "why": "no entry মানে ঢোকা নিষেধ।"
    },
    {
      "say": "No parking.",
      "options": [
        {
          "t": "পার্কিং নিষেধ",
          "ok": true
        },
        {
          "t": "পার্কিং করুন",
          "ok": false
        },
        {
          "t": "জোরে চালান",
          "ok": false
        }
      ],
      "why": "no parking মানে গাড়ি রেখে যাওয়া নিষেধ।"
    },
    {
      "say": "Give way.",
      "options": [
        {
          "t": "আগে অন্যকে যেতে দিন",
          "ok": true
        },
        {
          "t": "জোরে যান",
          "ok": false
        },
        {
          "t": "পিছনে যান",
          "ok": false
        }
      ],
      "why": "give way মানে অন্য গাড়িকে আগে যেতে দেওয়া।"
    },
    {
      "say": "Slow down. School zone.",
      "options": [
        {
          "t": "গতি কমান। স্কুল এলাকা",
          "ok": true
        },
        {
          "t": "গতি বাড়ান। স্কুল বন্ধ",
          "ok": false
        },
        {
          "t": "থামুন। রাস্তা বন্ধ",
          "ok": false
        }
      ],
      "why": "slow down মানে গতি কমানো। school zone মানে স্কুল এলাকা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"গতিসীমা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "speed limit"
      ],
      "show": "Speed limit",
      "why": "Speed limit = গতিসীমা। সাইনের নম্বরের বেশি চালাবেন না।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Is parking allowed here?",
      "answers": [
        "is parking allowed here"
      ],
      "show": "Is parking allowed here?",
      "why": "allowed = অনুমতি আছে।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Slow ___. School zone.",
      "answers": [
        "down"
      ],
      "show": "down",
      "why": "slow down = গতি কমানো।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "লাল সিগন্যাল সামনে। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "See the red signal",
          "bn": "লাল সিগন্যাল দেখুন"
        },
        {
          "en": "Slow down",
          "bn": "গতি কমান"
        },
        {
          "en": "Stop behind the line",
          "bn": "লাইনের পেছনে থামুন"
        },
        {
          "en": "Wait for green",
          "bn": "সবুজের জন্য অপেক্ষা করুন"
        }
      ],
      "why": "UAE সরকারি পাতা অনুযায়ী লাল সিগন্যাল অমান্য করলে বড় জরিমানা, পয়েন্ট ও গাড়ি আটক হতে পারে। নিয়ম দেশভেদে আলাদা।"
    },
    {
      "ask": "নতুন জায়গায় পার্কিং করবেন। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Look for the parking sign",
          "bn": "পার্কিং সাইন দেখুন"
        },
        {
          "en": "Check: Is parking allowed here?",
          "bn": "দেখুন: এখানে পার্কিং করা যায় কি?"
        },
        {
          "en": "Park in the right place",
          "bn": "সঠিক জায়গায় রাখুন"
        },
        {
          "en": "Lock the car",
          "bn": "গাড়ি তালা দিন"
        }
      ],
      "why": "সাইন না দেখে পার্কিং করলে জরিমানা বা গাড়ি টেনে নেওয়া হতে পারে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "সামনে লাল সিগন্যাল, রাস্তা ফাঁকা।",
      "options": [
        {
          "t": "I drive through quickly. (দ্রুত পার হই)",
          "ok": true
        },
        {
          "t": "I stop and wait. (থেমে অপেক্ষা করি)",
          "ok": false
        },
        {
          "t": "I slow down early. (আগেই গতি কমাই)",
          "ok": false
        }
      ],
      "why": "লাল সিগন্যাল অমান্য করা গুরুতর অপরাধ। রাস্তা ফাঁকা হলেও থামুন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ফোন বাজছে, চালাচ্ছেন।",
      "options": [
        {
          "t": "I hold the phone and talk. (ফোন ধরে কথা বলি)",
          "ok": true
        },
        {
          "t": "I let it ring. (বাজতে দিই)",
          "ok": false
        },
        {
          "t": "I stop safely and call back. (নিরাপদে থেমে কল ব্যাক করি)",
          "ok": false
        }
      ],
      "why": "UAE সরকারি পাতায় ফোন ব্যবহারে জরিমানা ও পয়েন্টের কথা আছে। নিয়ম দেশভেদে আলাদা।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "\"No entry\" সাইন দেখলেন।",
      "options": [
        {
          "t": "I enter anyway. (তবুও ঢুকি)",
          "ok": true
        },
        {
          "t": "I find another road. (অন্য রাস্তা ধরি)",
          "ok": false
        },
        {
          "t": "I ask the passenger. (যাত্রীকে জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "\"No entry\" মানে ঢোকা নিষেধ।"
    }
  ],
  "speak": [
    0,
    1,
    4
  ],
  "dialogue": [
    {
      "boss": "Can you park here?",
      "bn": "তুমি কি এখানে পার্কিং করতে পারবে?",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. There is a no parking sign. I will stop at the next place.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! কারণ ও সমাধান।"
        },
        {
          "stars": 2,
          "en": "No.",
          "reply": "Why?",
          "replyBn": "কেন?",
          "tip": "কারণ বলুন: \"There is a no parking sign.\""
        },
        {
          "stars": 1,
          "en": "Yes, do not worry.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "সাইন না দেখে \"yes\" বলবেন না।"
        }
      ]
    },
    {
      "boss": "You are driving too fast.",
      "bn": "তুমি খুব জোরে চালাচ্ছ।",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. I will slow down.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ! ভদ্রভাবে মেনে নিলেন।"
        },
        {
          "stars": 2,
          "en": "The road is empty.",
          "reply": "Slow down anyway.",
          "replyBn": "তবুও গতি কমাও।",
          "tip": "গতিসীমা মানা সবসময় জরুরি।"
        },
        {
          "stars": 1,
          "en": "I am a good driver.",
          "reply": "Please slow down.",
          "replyBn": "গতি কমাও।",
          "tip": "তর্ক নয়, কাজটা করুন।"
        }
      ]
    },
    {
      "boss": "Why did you stop here?",
      "bn": "এখানে থামলে কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. This is a school zone. I must slow down.",
          "reply": "I see.",
          "replyBn": "বুঝলাম।",
          "tip": "দারুণ! কারণ সঠিকভাবে বললেন।"
        },
        {
          "stars": 2,
          "en": "Traffic.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "\"Traffic\" ছাড়াও কারণ আরও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Please explain.",
          "replyBn": "বুঝিয়ে বলো।",
          "tip": "না জানলে ভুল শিখবেন। সাইনের মানে মনে রাখুন।"
        }
      ]
    },
    {
      "boss": "Is this a one-way road?",
      "bn": "এটা কি একমুখী রাস্তা?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. We cannot go this way. Let me take the other road.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! সাইন বুঝে বললেন।"
        },
        {
          "stars": 2,
          "en": "I think so.",
          "reply": "Please check.",
          "replyBn": "দেখে নাও।",
          "tip": "\"I think\" নয়। সাইন দেখুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Are you sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "না দেখে \"no\" বলবেন না।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "\"No entry\" মানে ঢোকা নিষেধ।",
      "a": true,
      "why": "no entry = প্রবেশ নিষেধ।"
    },
    {
      "q": "\"No stopping\" মানে সামান্য থামাও নিষেধ।",
      "a": true,
      "why": "stopping মানে থামা। parking মানে রেখে যাওয়া।"
    },
    {
      "q": "রাস্তা ফাঁকা থাকলে লাল সিগন্যাল অমান্য করা যায়।",
      "a": false,
      "why": "লাল সিগন্যালে থামতেই হয়। UAE-তে এর শাস্তি গুরুতর।"
    },
    {
      "q": "চালাতে চালাতে ফোন ধরে কথা বলা নিরাপদ।",
      "a": false,
      "why": "UAE সরকারি পাতায় এতে জরিমানা ও পয়েন্ট। নিয়ম দেশভেদে আলাদা।"
    },
    {
      "q": "\"Give way\" মানে অন্য গাড়িকে আগে যেতে দেওয়া।",
      "a": true,
      "why": "give way = আগে যেতে দিন।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Is parking allowed here?",
        "bn": "এখানে কি পার্কিং করা যায়?"
      },
      {
        "en": "What is the speed limit here?",
        "bn": "এখানে গতিসীমা কত?"
      },
      {
        "en": "I will slow down.",
        "bn": "আমি গতি কমাচ্ছি।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। দেশভেদে নিয়ম আলাদা। আপনার দেশের ট্রাফিক নিয়ম ও কোম্পানির নির্দেশ সবার আগে। আইনি পরামর্শ নয়।"
  },
  "next": {
    "title": "Police Stops & Papers",
    "id": "drv-police"
  }
};
