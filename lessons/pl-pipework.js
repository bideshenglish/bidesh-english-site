window.LESSON = {
  "id": "pl-pipework",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    2,
    3,
    4,
    5
  ],
  "ranks": [
    "নতুন প্লাম্বার",
    "দক্ষ প্লাম্বার",
    "ভরসার প্লাম্বার"
  ],
  "who": "প্লাম্বার",
  "title": "Plans, Measuring, Cutting & Joining",
  "titleBn": "নকশা, মাপা, কাটা ও জোড়া",
  "scene": "নকশা দেখে মাপা, কাটা, জোড়া। একবার ভুল কাটলে পাইপ নষ্ট, তাই আগে মাপুন ও জিজ্ঞেস করুন।",
  "hook": {
    "en": "Measure twice, cut once.",
    "bn": "দুবার মাপো, একবার কাটো।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Can you show me the plan?",
      "bn": "আমাকে নকশাটা দেখাবেন?",
      "pr": "ক্যান ইউ শো মি দ্য প্ল্যান?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where does the pipe go?",
      "bn": "পাইপ কোথায় যাবে?",
      "pr": "হোয়ার ডাজ দ্য পাইপ গো?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How long is this pipe?",
      "bn": "এই পাইপ কত লম্বা?",
      "pr": "হাউ লং ইজ দিস পাইপ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Let me measure it again.",
      "bn": "আমি আবার মাপি।",
      "pr": "লেট মি মেজার ইট অ্যাগেইন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will cut it here.",
      "bn": "আমি এখানে কাটব।",
      "pr": "আই উইল কাট ইট হিয়ার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is the joint tight?",
      "bn": "জোড়া কি শক্ত?",
      "pr": "ইজ দ্য জয়েন্ট টাইট?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Measure the pipe before you cut.",
      "bn": "কাটার আগে পাইপ মাপো।",
      "pr": "মেজার দ্য পাইপ বিফোর ইউ কাট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Mark the place with a pencil.",
      "bn": "পেনসিল দিয়ে জায়গা চিহ্নিত করো।",
      "pr": "মার্ক দ্য প্লেস উইথ আ পেনসিল।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Cut straight.",
      "bn": "সোজা কাটো।",
      "pr": "কাট স্ট্রেইট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Join the two pipes here.",
      "bn": "এখানে দুটো পাইপ জোড়ো।",
      "pr": "জয়েন দ্য টু পাইপস হিয়ার।"
    }
  ],
  "traps": [
    {
      "title": "Measure, Pleasure, Treasure",
      "intro": "শেষ অংশ কাছাকাছি।",
      "items": [
        {
          "en": "Measure",
          "note": "মাপা",
          "say": "Measure"
        },
        {
          "en": "Pleasure",
          "note": "আনন্দ",
          "say": "Pleasure"
        },
        {
          "en": "Treasure",
          "note": "ধন",
          "say": "Treasure"
        }
      ],
      "tip": "\"measure\" মানে মাপা।"
    },
    {
      "title": "Cut, Cat, Cup",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Cut",
          "note": "কাটা",
          "say": "Cut"
        },
        {
          "en": "Cat",
          "note": "বিড়াল",
          "say": "Cat"
        },
        {
          "en": "Cup",
          "note": "কাপ",
          "say": "Cup"
        }
      ],
      "tip": "\"Cut straight\" মানে সোজা কাটো।"
    },
    {
      "title": "Joint, Point, Joint up",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Joint",
          "note": "জোড়া",
          "say": "Joint"
        },
        {
          "en": "Point",
          "note": "বিন্দু",
          "say": "Point"
        },
        {
          "en": "Joint up",
          "note": "একত্র করা",
          "say": "Joint up"
        }
      ],
      "tip": "\"the joint\" মানে জোড়া।"
    }
  ],
  "listening": [
    {
      "say": "Measure the pipe before you cut.",
      "options": [
        {
          "t": "কাটার আগে পাইপ মাপো",
          "ok": true
        },
        {
          "t": "মাপা ছাড়া কাটো",
          "ok": false
        },
        {
          "t": "পাইপ ফেলে দাও",
          "ok": false
        }
      ],
      "why": "before মানে আগে।"
    },
    {
      "say": "Mark the place with a pencil.",
      "options": [
        {
          "t": "পেনসিল দিয়ে জায়গা চিহ্নিত করো",
          "ok": true
        },
        {
          "t": "পেনসিল ভেঙে ফেলো",
          "ok": false
        },
        {
          "t": "জায়গা মুছে ফেলো",
          "ok": false
        }
      ],
      "why": "mark মানে চিহ্ন।"
    },
    {
      "say": "Cut straight.",
      "options": [
        {
          "t": "সোজা কাটো",
          "ok": true
        },
        {
          "t": "বাঁকা কাটো",
          "ok": false
        },
        {
          "t": "কাটা বন্ধ করো",
          "ok": false
        }
      ],
      "why": "straight মানে সোজা।"
    },
    {
      "say": "Join the two pipes here.",
      "options": [
        {
          "t": "এখানে দুটো পাইপ জোড়ো",
          "ok": true
        },
        {
          "t": "এখানে পাইপ কাটো",
          "ok": false
        },
        {
          "t": "পাইপ খুলে ফেলো",
          "ok": false
        }
      ],
      "why": "join মানে জোড়া।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"মাপা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "measure"
      ],
      "show": "Measure",
      "why": "Measure = মাপা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Is the joint tight?",
      "answers": [
        "is the joint tight"
      ],
      "show": "Is the joint tight?",
      "why": "joint = জোড়া।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Cut ___.",
      "answers": [
        "straight"
      ],
      "show": "straight",
      "why": "straight = সোজা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "একটা পাইপ কাটতে হবে। কোন ক্রমে?",
      "steps": [
        {
          "en": "Look at the plan",
          "bn": "নকশা দেখুন"
        },
        {
          "en": "Measure the pipe",
          "bn": "পাইপ মাপুন"
        },
        {
          "en": "Mark with a pencil",
          "bn": "পেনসিলে চিহ্ন দিন"
        },
        {
          "en": "Cut straight and check",
          "bn": "সোজা কাটুন ও দেখুন"
        }
      ],
      "why": "দুবার মাপুন, একবার কাটুন।"
    },
    {
      "ask": "দুটো পাইপ জোড়া হয়েছে। এরপর কী?",
      "steps": [
        {
          "en": "Check the joint is tight",
          "bn": "জোড়া শক্ত কি না দেখুন"
        },
        {
          "en": "Look for a gap",
          "bn": "ফাঁক আছে কি না দেখুন"
        },
        {
          "en": "Tell your supervisor it is ready",
          "bn": "প্রস্তুত বলে জানান"
        },
        {
          "en": "Wait for the leak test",
          "bn": "লিক পরীক্ষার অপেক্ষা করুন"
        }
      ],
      "why": "জোড়ায় ফাঁক থাকলে লিক।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "মাপ নিয়ে সন্দেহ, কাটতে ইচ্ছে করছে।",
      "options": [
        {
          "t": "I cut. (কাটি)",
          "ok": true
        },
        {
          "t": "I measure again. (আবার মাপি)",
          "ok": false
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "ভুল কাটলে পাইপ নষ্ট।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "নকশা আর ঘর মিলছে না।",
      "options": [
        {
          "t": "I change it. (বদলাই)",
          "ok": true
        },
        {
          "t": "I tell my supervisor. (জানাই)",
          "ok": false
        },
        {
          "t": "I wait. (অপেক্ষা করি)",
          "ok": false
        }
      ],
      "why": "জিজ্ঞেস না করে বদলাবেন না।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "জোড়া ঢিলা মনে হচ্ছে।",
      "options": [
        {
          "t": "I leave it. (রেখে দিই)",
          "ok": true
        },
        {
          "t": "I tighten it. (শক্ত করি)",
          "ok": false
        },
        {
          "t": "I check again. (আবার দেখি)",
          "ok": false
        }
      ],
      "why": "ঢিলা জোড়া লিক করে।"
    }
  ],
  "speak": [
    0,
    3,
    5
  ],
  "dialogue": [
    {
      "boss": "How long is the pipe?",
      "bn": "পাইপ কত লম্বা?",
      "choices": [
        {
          "stars": 3,
          "en": "One meter, sir. I measured it twice.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "About one meter.",
          "reply": "Exactly?",
          "replyBn": "ঠিক ঠিক?",
          "tip": "ঠিক মাপ বলুন।"
        },
        {
          "stars": 1,
          "en": "No idea.",
          "reply": "Measure.",
          "replyBn": "মাপো।",
          "tip": "মেপে জানান।"
        }
      ]
    },
    {
      "boss": "Cut it here.",
      "bn": "এখানে কাটো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will mark it first.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ! আগে চিহ্ন।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Go.",
          "replyBn": "যাও।",
          "tip": "চিহ্ন দিয়ে নিন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Why?",
          "replyBn": "কেন?",
          "tip": "ভদ্রভাবে কারণ বলুন।"
        }
      ]
    },
    {
      "boss": "Is the joint tight?",
      "bn": "জোড়া কি শক্ত?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I checked. There is no gap.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I think so.",
          "reply": "Check.",
          "replyBn": "দেখো।",
          "tip": "আবার দেখে বলুন।"
        },
        {
          "stars": 1,
          "en": "Not sure.",
          "reply": "Check again.",
          "replyBn": "আবার দেখো।",
          "tip": "নিশ্চিত হোন।"
        }
      ]
    },
    {
      "boss": "The plan is different from the wall.",
      "bn": "নকশা দেয়ালের সাথে মিলছে না।",
      "choices": [
        {
          "stars": 3,
          "en": "I will wait, sir. Please tell me what to do.",
          "reply": "Okay. I will check.",
          "replyBn": "ঠিক আছে। আমি দেখছি।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "I will change it.",
          "reply": "No! Ask me.",
          "replyBn": "না! আমাকে জিজ্ঞেস করো।",
          "tip": "জিজ্ঞেস না করে নয়।"
        },
        {
          "stars": 1,
          "en": "Don't care.",
          "reply": "What?",
          "replyBn": "কী?",
          "tip": "দায়িত্বশীল হোন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "মাপ নিয়ে সন্দেহ থাকলে আবার মাপা ভালো।",
      "a": true,
      "why": "দুবার মাপুন।"
    },
    {
      "q": "নকশা মিলছে না, নিজে বদলে নেওয়া ঠিক।",
      "a": false,
      "why": "সুপারভাইজারকে জানান।"
    },
    {
      "q": "\"Joint\" মানে জোড়া।",
      "a": true,
      "why": "joint = জোড়া।"
    },
    {
      "q": "ঢিলা জোড়া রেখে দেওয়া যায়।",
      "a": false,
      "why": "শক্ত করুন।"
    },
    {
      "q": "Job Bank: প্লাম্বার মাপে, কাটে, বাঁকায় ও জোড়ে।",
      "a": true,
      "why": "সূত্র: Job Bank।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Can you show me the plan?",
        "bn": "আমাকে নকশাটা দেখাবেন?"
      },
      {
        "en": "Let me measure it again.",
        "bn": "আমি আবার মাপি।"
      },
      {
        "en": "Is the joint tight?",
        "bn": "জোড়া কি শক্ত?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Leaks, Taps, Drains & Customers",
    "id": "pl-leaks"
  }
};
