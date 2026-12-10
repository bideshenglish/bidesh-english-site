window.LESSON = {
  "id": "hc-hello",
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
    "নতুন সহায়ক",
    "দক্ষ সহায়ক",
    "ভরসার সহায়ক"
  ],
  "who": "হেলথকেয়ার সহায়ক",
  "title": "Call Bells, Patients & Your Ward Team",
  "titleBn": "কল বেল, রোগী ও ওয়ার্ড টিম",
  "scene": "O*NET: সহায়কের কাজ রোগীর কল-সংকেতে সাড়া দেওয়া ও নার্সকে জানানো। ৮৩% সহায়ক বলেন টিমে কাজ অত্যন্ত গুরুত্বপূর্ণ। আগে টিম ও রোগীকে চিনুন।",
  "hook": {
    "en": "Good morning. I am the new assistant.",
    "bn": "সুপ্রভাত। আমি নতুন সহায়ক।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Good morning. I am the new healthcare assistant.",
      "bn": "সুপ্রভাত। আমি নতুন হেলথকেয়ার সহায়ক।",
      "pr": "গুড মর্নিং। আই অ্যাম দ্য নিউ হেলথকেয়ার অ্যাসিস্ট্যান্ট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Who is the nurse in charge?",
      "bn": "দায়িত্বে নার্স কে?",
      "pr": "হু ইজ দ্য নার্স ইন চার্জ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Which patients do I look after?",
      "bn": "আমি কোন রোগীদের দেখব?",
      "pr": "হুইচ পেশেন্টস ডু আই লুক আফটার?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Someone pressed the call bell.",
      "bn": "কেউ কল বেল চেপেছে।",
      "pr": "সামওয়ান প্রেসড দ্য কল বেল।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How can I help you?",
      "bn": "আমি কীভাবে সাহায্য করতে পারি?",
      "pr": "হাউ ক্যান আই হেল্প ইউ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will tell the nurse.",
      "bn": "আমি নার্সকে বলব।",
      "pr": "আই উইল টেল দ্য নার্স।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Answer the call bell quickly.",
      "bn": "কল বেলে তাড়াতাড়ি সাড়া দিন।",
      "pr": "আনসার দ্য কল বেল কুইকলি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Ask the nurse if you are not sure.",
      "bn": "নিশ্চিত না হলে নার্সকে জিজ্ঞেস করুন।",
      "pr": "আস্ক দ্য নার্স ইফ ইউ আর নট শিওর।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell the nurse what you see.",
      "bn": "যা দেখছেন নার্সকে বলুন।",
      "pr": "টেল দ্য নার্স হোয়াট ইউ সি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "We work as a team.",
      "bn": "আমরা টিম হিসেবে কাজ করি।",
      "pr": "উই ওয়ার্ক অ্যাজ আ টিম।"
    }
  ],
  "traps": [
    {
      "title": "Assistant, Assist, Assistance",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Assistant",
          "note": "সহায়ক",
          "say": "Assistant"
        },
        {
          "en": "Assist",
          "note": "সাহায্য করা",
          "say": "Assist"
        },
        {
          "en": "Assistance",
          "note": "সাহায্য",
          "say": "Assistance"
        }
      ],
      "tip": "\"an assistant\" মানে সহায়ক।"
    },
    {
      "title": "Bell, Bill, Ball",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Bell",
          "note": "ঘণ্টা",
          "say": "Bell"
        },
        {
          "en": "Bill",
          "note": "বিল",
          "say": "Bill"
        },
        {
          "en": "Ball",
          "note": "বল",
          "say": "Ball"
        }
      ],
      "tip": "\"a bell\" মানে ঘণ্টা।"
    },
    {
      "title": "Team, Time, Tame",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Team",
          "note": "দল",
          "say": "Team"
        },
        {
          "en": "Time",
          "note": "সময়",
          "say": "Time"
        },
        {
          "en": "Tame",
          "note": "পোষা",
          "say": "Tame"
        }
      ],
      "tip": "\"a team\" মানে দল।"
    }
  ],
  "listening": [
    {
      "say": "Someone pressed the call bell.",
      "options": [
        {
          "t": "কেউ কল বেল চেপেছে",
          "ok": true
        },
        {
          "t": "কেউ চলে গেছে",
          "ok": false
        },
        {
          "t": "কেউ ঘুমাচ্ছে",
          "ok": false
        }
      ],
      "why": "pressed মানে চাপ দিয়েছে।"
    },
    {
      "say": "How can I help you?",
      "options": [
        {
          "t": "আমি কীভাবে সাহায্য করতে পারি",
          "ok": true
        },
        {
          "t": "আপনি কোথায় যাবেন",
          "ok": false
        },
        {
          "t": "আপনি কী খাবেন",
          "ok": false
        }
      ],
      "why": "help মানে সাহায্য।"
    },
    {
      "say": "Answer the call bell quickly.",
      "options": [
        {
          "t": "কল বেলে তাড়াতাড়ি সাড়া দিন",
          "ok": true
        },
        {
          "t": "কল বেল উপেক্ষা করুন",
          "ok": false
        },
        {
          "t": "কল বেল বন্ধ করুন",
          "ok": false
        }
      ],
      "why": "quickly মানে তাড়াতাড়ি।"
    },
    {
      "say": "Tell the nurse what you see.",
      "options": [
        {
          "t": "যা দেখছেন নার্সকে বলুন",
          "ok": true
        },
        {
          "t": "কাউকে বলবেন না",
          "ok": false
        },
        {
          "t": "পরে ভুলে যান",
          "ok": false
        }
      ],
      "why": "see মানে দেখা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"সহায়ক\" (ইংরেজিতে লিখুন)",
      "answers": [
        "assistant"
      ],
      "show": "Assistant",
      "why": "Assistant = সহায়ক।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "How can I help you?",
      "answers": [
        "how can i help you"
      ],
      "show": "How can I help you?",
      "why": "help = সাহায্য।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Tell the ___ what you see.",
      "answers": [
        "nurse"
      ],
      "show": "nurse",
      "why": "nurse = নার্স।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "কল বেল বাজলে কোন ক্রমে?",
      "steps": [
        {
          "en": "Go to the room",
          "bn": "ঘরে যান"
        },
        {
          "en": "Ask how you can help",
          "bn": "কী সাহায্য লাগবে জিজ্ঞেস করুন"
        },
        {
          "en": "Help if you can",
          "bn": "পারলে সাহায্য করুন"
        },
        {
          "en": "Tell the nurse",
          "bn": "নার্সকে জানান"
        }
      ],
      "why": "O*NET: কল-সংকেতে সাড়া দেওয়া কাজ।"
    },
    {
      "ask": "রোগী কিছু চাইছেন যা আপনি জানেন না। কী করবেন?",
      "steps": [
        {
          "en": "Stay calm",
          "bn": "শান্ত থাকুন"
        },
        {
          "en": "Do not guess",
          "bn": "আন্দাজ করবেন না"
        },
        {
          "en": "Say: I will ask the nurse",
          "bn": "বলুন: আমি নার্সকে জিজ্ঞেস করব"
        },
        {
          "en": "Come back and tell them",
          "bn": "ফিরে এসে বলুন"
        }
      ],
      "why": "ভুলের পরিণতি গুরুতর হতে পারে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "কল বেল বাজছে, আপনি ভাবছেন অন্য কেউ যাবে।",
      "options": [
        {
          "t": "I wait. (অপেক্ষা করি)",
          "ok": true
        },
        {
          "t": "I go. (আমি যাই)",
          "ok": false
        },
        {
          "t": "I tell the team. (টিমকে বলি)",
          "ok": false
        }
      ],
      "why": "O*NET: সাড়া দেওয়া আপনার কাজ।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "রোগী ব্যথার কথা বলছেন, আপনি নিজে সমাধান ভাবছেন।",
      "options": [
        {
          "t": "I decide. (নিজে ঠিক করি)",
          "ok": true
        },
        {
          "t": "I tell the nurse. (নার্সকে বলি)",
          "ok": false
        },
        {
          "t": "I stay with them. (সাথে থাকি)",
          "ok": false
        }
      ],
      "why": "লক্ষণ নার্সকে জানানো কাজ।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "কাজ বুঝেননি, লজ্জায় চুপ।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I ask them to show me. (দেখাতে বলি)",
          "ok": false
        }
      ],
      "why": "না বুঝে কাজ ঝুঁকিপূর্ণ।"
    }
  ],
  "speak": [
    0,
    3,
    5
  ],
  "dialogue": [
    {
      "boss": "Who are you?",
      "bn": "আপনি কে?",
      "choices": [
        {
          "stars": 3,
          "en": "Good morning, madam. I am Rahim, the healthcare assistant.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Rahim.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Assistant.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "I pressed the bell.",
      "bn": "আমি বেল চেপেছি।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. How can I help you?",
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
          "en": "Wait.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "I need the nurse.",
      "bn": "আমার নার্স দরকার।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, madam. I will call the nurse now.",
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
          "en": "Wait.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Do you understand your job today?",
      "bn": "আজকের কাজ বুঝেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Please tell me once more. I want to do it right.",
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
          "en": "Maybe.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "কল বেল বাজলে অপেক্ষা করা ঠিক।",
      "a": false,
      "why": "সাড়া দিন।"
    },
    {
      "q": "\"Bell\" মানে ঘণ্টা।",
      "a": true,
      "why": "bell।"
    },
    {
      "q": "O*NET: কল-সংকেতে সাড়া দেওয়া সহায়কের কাজ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "না বুঝলে আন্দাজ করা ঠিক।",
      "a": false,
      "why": "জিজ্ঞেস করুন।"
    },
    {
      "q": "টিম হিসেবে কাজ জরুরি।",
      "a": true,
      "why": "O*NET: ৮৩%।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Good morning. I am the new healthcare assistant.",
        "bn": "সুপ্রভাত। আমি নতুন হেলথকেয়ার সহায়ক।"
      },
      {
        "en": "How can I help you?",
        "bn": "আমি কীভাবে সাহায্য করতে পারি?"
      },
      {
        "en": "I will tell the nurse.",
        "bn": "আমি নার্সকে বলব।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার হাসপাতালের নিয়ম, প্রশিক্ষণ ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Washing, Dressing, Toilet & Dignity",
    "id": "hc-care"
  }
};
