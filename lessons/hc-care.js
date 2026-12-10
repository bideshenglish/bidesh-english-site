window.LESSON = {
  "id": "hc-care",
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
    "নতুন সহায়ক",
    "দক্ষ সহায়ক",
    "ভরসার সহায়ক"
  ],
  "who": "হেলথকেয়ার সহায়ক",
  "title": "Washing, Dressing, Toilet & Dignity",
  "titleBn": "ধোয়া, পোশাক, টয়লেট ও মর্যাদা",
  "scene": "O*NET: অসহায় রোগীকে ধোয়ানো, পোশাক পরানো, বেডপ্যান দেওয়া সহায়কের কাজ। ৭৪% কাজে রোগীর খুব কাছে থাকতে হয়। অনুমতি চেয়ে, গোপনীয়তা রেখে করুন।",
  "hook": {
    "en": "I will close the curtain.",
    "bn": "আমি পর্দা টেনে দিচ্ছি।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "May I help you wash?",
      "bn": "আমি কি আপনাকে ধুতে সাহায্য করতে পারি?",
      "pr": "মে আই হেল্প ইউ ওয়াশ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will close the curtain.",
      "bn": "আমি পর্দা টেনে দিচ্ছি।",
      "pr": "আই উইল ক্লোজ দ্য কার্টেন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is the water okay?",
      "bn": "পানি ঠিক আছে?",
      "pr": "ইজ দ্য ওয়াটার ওকে?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Do you need the toilet?",
      "bn": "আপনার কি টয়লেট লাগবে?",
      "pr": "ডু ইউ নিড দ্য টয়লেট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will bring the bedpan.",
      "bn": "আমি বেডপ্যান আনছি।",
      "pr": "আই উইল ব্রিং দ্য বেডপ্যান।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Tell me if anything hurts.",
      "bn": "কিছুতে ব্যথা হলে আমাকে বলুন।",
      "pr": "টেল মি ইফ এনিথিং হার্টস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Let her do what she can herself.",
      "bn": "সে যা নিজে পারে করতে দিন।",
      "pr": "লেট হার ডু হোয়াট শি ক্যান হারসেলফ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Dry him well and dress him.",
      "bn": "তাকে ভালো করে মুছে পোশাক পরান।",
      "pr": "ড্রাই হিম ওয়েল অ্যান্ড ড্রেস হিম।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Always ask before you touch.",
      "bn": "ছোঁয়ার আগে সবসময় জিজ্ঞেস করুন।",
      "pr": "অলওয়েজ আস্ক বিফোর ইউ টাচ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Tell the nurse about red or sore skin.",
      "bn": "লাল বা ঘা চামড়া নার্সকে বলুন।",
      "pr": "টেল দ্য নার্স অ্যাবাউট রেড অর সোর স্কিন।"
    }
  ],
  "traps": [
    {
      "title": "Curtain, Certain, Carton",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Curtain",
          "note": "পর্দা",
          "say": "Curtain"
        },
        {
          "en": "Certain",
          "note": "নিশ্চিত",
          "say": "Certain"
        },
        {
          "en": "Carton",
          "note": "কার্টন",
          "say": "Carton"
        }
      ],
      "tip": "\"a curtain\" মানে পর্দা।"
    },
    {
      "title": "Dress, Press, Dessert",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Dress",
          "note": "পোশাক পরানো",
          "say": "Dress"
        },
        {
          "en": "Press",
          "note": "চাপ দেওয়া",
          "say": "Press"
        },
        {
          "en": "Dessert",
          "note": "মিষ্টি",
          "say": "Dessert"
        }
      ],
      "tip": "\"dress\" মানে পোশাক পরানো।"
    },
    {
      "title": "Skin, Skip, Sink",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Skin",
          "note": "চামড়া",
          "say": "Skin"
        },
        {
          "en": "Skip",
          "note": "বাদ দেওয়া",
          "say": "Skip"
        },
        {
          "en": "Sink",
          "note": "বেসিন",
          "say": "Sink"
        }
      ],
      "tip": "\"skin\" মানে চামড়া।"
    }
  ],
  "listening": [
    {
      "say": "May I help you wash?",
      "options": [
        {
          "t": "আমি কি আপনাকে ধুতে সাহায্য করতে পারি",
          "ok": true
        },
        {
          "t": "আমি কি চলে যাব",
          "ok": false
        },
        {
          "t": "আমি কি ঘুমাব",
          "ok": false
        }
      ],
      "why": "wash মানে ধোয়া।"
    },
    {
      "say": "Do you need the toilet?",
      "options": [
        {
          "t": "আপনার কি টয়লেট লাগবে",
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
      "why": "toilet মানে টয়লেট।"
    },
    {
      "say": "Always ask before you touch.",
      "options": [
        {
          "t": "ছোঁয়ার আগে সবসময় জিজ্ঞেস করুন",
          "ok": true
        },
        {
          "t": "না বলে ছুঁয়ে দিন",
          "ok": false
        },
        {
          "t": "ঘরে ঢুকে পড়ুন",
          "ok": false
        }
      ],
      "why": "ask মানে জিজ্ঞেস করা।"
    },
    {
      "say": "Tell the nurse about red or sore skin.",
      "options": [
        {
          "t": "লাল বা ঘা চামড়া নার্সকে বলুন",
          "ok": true
        },
        {
          "t": "চামড়া উপেক্ষা করুন",
          "ok": false
        },
        {
          "t": "কাউকে বলবেন না",
          "ok": false
        }
      ],
      "why": "skin মানে চামড়া।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"পর্দা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "curtain"
      ],
      "show": "Curtain",
      "why": "Curtain = পর্দা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "May I help you wash?",
      "answers": [
        "may i help you wash"
      ],
      "show": "May I help you wash?",
      "why": "wash = ধোয়া।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Always ask before you ___.",
      "answers": [
        "touch"
      ],
      "show": "touch",
      "why": "touch = ছোঁয়া।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "রোগীকে ধোয়ানোর ধাপ কোন ক্রমে?",
      "steps": [
        {
          "en": "Ask permission",
          "bn": "অনুমতি চান"
        },
        {
          "en": "Close the curtain",
          "bn": "পর্দা টানুন"
        },
        {
          "en": "Test the water",
          "bn": "পানি পরীক্ষা করুন"
        },
        {
          "en": "Help gently",
          "bn": "আলতো সাহায্য করুন"
        }
      ],
      "why": "মর্যাদা ও গোপনীয়তা আগে।"
    },
    {
      "ask": "চামড়ায় লাল দাগ বা ঘা দেখলেন। কী করবেন?",
      "steps": [
        {
          "en": "Do not ignore it",
          "bn": "উপেক্ষা করবেন না"
        },
        {
          "en": "Stay calm",
          "bn": "শান্ত থাকুন"
        },
        {
          "en": "Tell the nurse",
          "bn": "নার্সকে জানান"
        },
        {
          "en": "Write the time",
          "bn": "সময় লিখুন"
        }
      ],
      "why": "লক্ষণ জানানো কাজ।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "পর্দা না টেনেই ধোয়াতে শুরু করছেন।",
      "options": [
        {
          "t": "I start. (শুরু করি)",
          "ok": true
        },
        {
          "t": "I close the curtain. (পর্দা টানি)",
          "ok": false
        },
        {
          "t": "I ask first. (আগে জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "গোপনীয়তা মর্যাদার অংশ।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "রোগী নিজে জামা পরতে পারেন, আপনি সব করে দিচ্ছেন।",
      "options": [
        {
          "t": "I do all. (সব করি)",
          "ok": true
        },
        {
          "t": "I let them try. (চেষ্টা করতে দিই)",
          "ok": false
        },
        {
          "t": "I help only if needed. (দরকারে সাহায্য করি)",
          "ok": false
        }
      ],
      "why": "নিজে করা মর্যাদা বাড়ায়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "পিঠে লাল দাগ দেখেছেন, ভাবছেন ছোট ব্যাপার।",
      "options": [
        {
          "t": "I ignore. (উপেক্ষা করি)",
          "ok": true
        },
        {
          "t": "I tell the nurse. (নার্সকে বলি)",
          "ok": false
        },
        {
          "t": "I write it down. (লিখে রাখি)",
          "ok": false
        }
      ],
      "why": "ছোট দাগ বড় ঘা হতে পারে।"
    }
  ],
  "speak": [
    0,
    1,
    3
  ],
  "dialogue": [
    {
      "boss": "I need the toilet.",
      "bn": "আমার টয়লেট লাগবে।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, madam. I will help you now. Take your time.",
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
          "en": "Later.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "I feel shy.",
      "bn": "আমি লজ্জা পাচ্ছি।",
      "choices": [
        {
          "stars": 3,
          "en": "I understand, sir. I will close the curtain and cover you.",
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
          "en": "Don't.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "I can do it myself.",
      "bn": "আমি নিজে পারি।",
      "choices": [
        {
          "stars": 3,
          "en": "Okay, madam. I am here if you need me.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Fine.",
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
      "boss": "My back hurts.",
      "bn": "আমার পিঠে ব্যথা।",
      "choices": [
        {
          "stars": 3,
          "en": "I am sorry, sir. I will tell the nurse now.",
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
    }
  ],
  "quiz": [
    {
      "q": "অনুমতি না নিয়ে ছোঁয়া ঠিক।",
      "a": false,
      "why": "আগে জিজ্ঞেস করুন।"
    },
    {
      "q": "\"Skin\" মানে চামড়া।",
      "a": true,
      "why": "skin।"
    },
    {
      "q": "O*NET: ধোয়ানো ও পোশাক পরানো সহায়কের কাজ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "রোগী যা নিজে পারে করতে দিন।",
      "a": true,
      "why": "মর্যাদা।"
    },
    {
      "q": "লাল দাগ দেখলে নার্সকে জানান।",
      "a": true,
      "why": "লক্ষণ জানান।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "May I help you wash?",
        "bn": "আমি কি আপনাকে ধুতে সাহায্য করতে পারি?"
      },
      {
        "en": "I will close the curtain.",
        "bn": "আমি পর্দা টেনে দিচ্ছি।"
      },
      {
        "en": "Tell me if anything hurts.",
        "bn": "কিছুতে ব্যথা হলে আমাকে বলুন।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার হাসপাতালের নিয়ম, প্রশিক্ষণ ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Meals, Diet Limits & Records",
    "id": "hc-eat"
  }
};
