window.LESSON = {
  "id": "el-plans",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    2,
    4,
    5
  ],
  "ranks": [
    "নতুন ইলেকট্রিশিয়ান",
    "দক্ষ ইলেকট্রিশিয়ান",
    "ভরসার ইলেকট্রিশিয়ান"
  ],
  "who": "ইলেকট্রিশিয়ান",
  "title": "Reading Plans & Instructions",
  "titleBn": "নকশা ও নির্দেশ বোঝা",
  "scene": "সুপারভাইজার নকশা দেখিয়ে কাজ দেন। কোথায় কী বসবে, কত দূরে, কোন দিকে, বুঝে নিন।",
  "hook": {
    "en": "Install the socket here, one meter from the floor.",
    "bn": "সকেটটা এখানে বসাও, মেঝে থেকে এক মিটার ওপরে।"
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
      "en": "Where does this go?",
      "bn": "এটা কোথায় বসবে?",
      "pr": "হোয়ার ডাজ দিস গো?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How high from the floor?",
      "bn": "মেঝে থেকে কত উঁচুতে?",
      "pr": "হাউ হাই ফ্রম দ্য ফ্লোর?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How far is it from the wall?",
      "bn": "দেয়াল থেকে কত দূরে?",
      "pr": "হাউ ফার ইজ ইট ফ্রম দ্য ওয়াল?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Which side, left or right?",
      "bn": "কোন পাশে, বাম না ডান?",
      "pr": "হুইচ সাইড, লেফট অর রাইট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please show me once more.",
      "bn": "আরেকবার দেখিয়ে দিন, প্লিজ।",
      "pr": "প্লিজ শো মি ওয়ান্স মোর।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the switch on the left of the door.",
      "bn": "সুইচ দরজার বাম পাশে বসাও।",
      "pr": "পুট দ্য সুইচ অন দ্য লেফট অফ দ্য ডোর।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "The light goes in the middle of the room.",
      "bn": "বাতি ঘরের মাঝখানে বসবে।",
      "pr": "দ্য লাইট গোজ ইন দ্য মিডল অফ দ্য রুম।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Follow the plan exactly.",
      "bn": "নকশা ঠিক মতো মানো।",
      "pr": "ফলো দ্য প্ল্যান এগজ্যাক্টলি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not change the plan without asking.",
      "bn": "জিজ্ঞেস না করে নকশা বদলাবে না।",
      "pr": "ডু নট চেঞ্জ দ্য প্ল্যান উইদাউট আস্কিং।"
    }
  ],
  "traps": [
    {
      "title": "Plan, Plane, Plant",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Plan",
          "note": "নকশা, পরিকল্পনা",
          "say": "Plan"
        },
        {
          "en": "Plane",
          "note": "বিমান",
          "say": "Plane"
        },
        {
          "en": "Plant",
          "note": "গাছ, কারখানা",
          "say": "Plant"
        }
      ],
      "tip": "\"the plan\" মানে নকশা।"
    },
    {
      "title": "Left, Lift, Loft",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Left",
          "note": "বাম",
          "say": "Left"
        },
        {
          "en": "Lift",
          "note": "তোলা",
          "say": "Lift"
        },
        {
          "en": "Loft",
          "note": "চিলেকোঠা",
          "say": "Loft"
        }
      ],
      "tip": "\"left\" মানে বাম।"
    },
    {
      "title": "Middle, Meddle, Metal",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Middle",
          "note": "মাঝখান",
          "say": "Middle"
        },
        {
          "en": "Meddle",
          "note": "নাক গলানো",
          "say": "Meddle"
        },
        {
          "en": "Metal",
          "note": "ধাতু",
          "say": "Metal"
        }
      ],
      "tip": "\"the middle\" মানে মাঝখান।"
    }
  ],
  "listening": [
    {
      "say": "Put the switch on the left of the door.",
      "options": [
        {
          "t": "সুইচ দরজার বাম পাশে বসাও",
          "ok": true
        },
        {
          "t": "সুইচ দরজার ডান পাশে",
          "ok": false
        },
        {
          "t": "সুইচ খুলে নাও",
          "ok": false
        }
      ],
      "why": "left মানে বাম।"
    },
    {
      "say": "The light goes in the middle of the room.",
      "options": [
        {
          "t": "বাতি ঘরের মাঝখানে বসবে",
          "ok": true
        },
        {
          "t": "বাতি কোণায়",
          "ok": false
        },
        {
          "t": "বাতি নেই",
          "ok": false
        }
      ],
      "why": "middle মানে মাঝখান।"
    },
    {
      "say": "Follow the plan exactly.",
      "options": [
        {
          "t": "নকশা ঠিক মতো মানো",
          "ok": true
        },
        {
          "t": "নকশা ছিঁড়ে ফেলো",
          "ok": false
        },
        {
          "t": "নিজের মতো করো",
          "ok": false
        }
      ],
      "why": "exactly মানে ঠিক ঠিক।"
    },
    {
      "say": "Do not change the plan without asking.",
      "options": [
        {
          "t": "জিজ্ঞেস না করে নকশা বদলাবে না",
          "ok": true
        },
        {
          "t": "নিজে বদলে নাও",
          "ok": false
        },
        {
          "t": "নকশা দেখো না",
          "ok": false
        }
      ],
      "why": "without মানে ছাড়া।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"নকশা\" (ইংরেজিতে লিখুন)",
      "answers": [
        "plan",
        "drawing"
      ],
      "show": "Plan",
      "why": "Plan = নকশা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "How high from the floor?",
      "answers": [
        "how high from the floor"
      ],
      "show": "How high from the floor?",
      "why": "high = উঁচু।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Follow the ___ exactly.",
      "answers": [
        "plan"
      ],
      "show": "plan",
      "why": "plan = নকশা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "নকশা দেখে বসাতে হবে। কোন ক্রমে?",
      "steps": [
        {
          "en": "Look at the plan",
          "bn": "নকশা দেখুন"
        },
        {
          "en": "Ask what you do not understand",
          "bn": "যা বোঝেননি জিজ্ঞেস করুন"
        },
        {
          "en": "Mark the place on the wall",
          "bn": "দেয়ালে জায়গা চিহ্নিত করুন"
        },
        {
          "en": "Show your supervisor before you start",
          "bn": "শুরুর আগে সুপারভাইজারকে দেখান"
        }
      ],
      "why": "না বুঝে কাজ শুরু করলে ভুল ও ক্ষতি।"
    },
    {
      "ask": "নকশার সাথে ঘরের মাপ মিলছে না। কী করবেন?",
      "steps": [
        {
          "en": "Stop",
          "bn": "থামুন"
        },
        {
          "en": "Do not change it yourself",
          "bn": "নিজে বদলাবেন না"
        },
        {
          "en": "Tell your supervisor",
          "bn": "সুপারভাইজারকে জানান"
        },
        {
          "en": "Wait for the answer",
          "bn": "উত্তরের অপেক্ষা করুন"
        }
      ],
      "why": "জিজ্ঞেস না করে বদলালে আবার কাজ হতে পারে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "নকশা বোঝেননি, কাজ শুরু করতে চান।",
      "options": [
        {
          "t": "I start and see. (শুরু করে দেখি)",
          "ok": true
        },
        {
          "t": "I ask first. (আগে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I ask him to show me. (দেখাতে বলি)",
          "ok": false
        }
      ],
      "why": "না বুঝে শুরু ভুল।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "নকশা আর ঘর মিলছে না, নিজে ঠিক করে নিতে চান।",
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
      "scene": "বাম-ডান গুলিয়ে ফেলছেন।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I ask: Left or right? (জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I ask him to point. (আঙুল দিয়ে দেখাতে বলি)",
          "ok": false
        }
      ],
      "why": "ভুল পাশে বসালে খরচ বাড়ে।"
    }
  ],
  "speak": [
    0,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "Do you understand the plan?",
      "bn": "নকশাটা কি বুঝেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "Not fully, sir. Can you show me where the socket goes?",
          "reply": "Yes. Here.",
          "replyBn": "হ্যাঁ। এখানে।",
          "tip": "দারুণ! সৎ ও নির্দিষ্ট প্রশ্ন।"
        },
        {
          "stars": 2,
          "en": "Yes.",
          "reply": "Sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "না বুঝলে বলুন।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Ask me.",
          "replyBn": "আমাকে জিজ্ঞেস করো।",
          "tip": "\"Can you show me?\" বলুন।"
        }
      ]
    },
    {
      "boss": "The switch goes on the left.",
      "bn": "সুইচ বাম পাশে যাবে।",
      "choices": [
        {
          "stars": 3,
          "en": "Left of the door, sir? Yes, I understand.",
          "reply": "Yes.",
          "replyBn": "হ্যাঁ।",
          "tip": "দারুণ! আবার বলে নিশ্চিত।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Go.",
          "replyBn": "যাও।",
          "tip": "আবার বলে নিশ্চিত হন।"
        },
        {
          "stars": 1,
          "en": "Right.",
          "reply": "No! Left.",
          "replyBn": "না! বাম।",
          "tip": "বাম-ডান ভালো করে শুনুন।"
        }
      ]
    },
    {
      "boss": "How high is the socket?",
      "bn": "সকেট কত উঁচুতে?",
      "choices": [
        {
          "stars": 3,
          "en": "One meter from the floor, sir.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "About one meter.",
          "reply": "Exactly?",
          "replyBn": "ঠিক ঠিক?",
          "tip": "আন্দাজ নয়।"
        },
        {
          "stars": 1,
          "en": "No idea.",
          "reply": "Check the plan.",
          "replyBn": "নকশা দেখো।",
          "tip": "নকশা দেখুন।"
        }
      ]
    },
    {
      "boss": "The wall is not the same as the plan.",
      "bn": "দেয়াল নকশার মতো নয়।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will wait. Please tell me what to do.",
          "reply": "Okay. I will check.",
          "replyBn": "ঠিক আছে। আমি দেখছি।",
          "tip": "দারুণ! থেমে জিজ্ঞেস করেছেন।"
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
      "q": "নকশা না বুঝলে জিজ্ঞেস করা ভালো।",
      "a": true,
      "why": "ভুল এড়ান।"
    },
    {
      "q": "নকশা মিলছে না, নিজে বদলে নেওয়া ঠিক।",
      "a": false,
      "why": "সুপারভাইজারকে জানান।"
    },
    {
      "q": "\"Left\" মানে বাম।",
      "a": true,
      "why": "left = বাম।"
    },
    {
      "q": "বাম-ডান নিয়ে সন্দেহ থাকলে আন্দাজ করা ভালো।",
      "a": false,
      "why": "আবার জিজ্ঞেস করুন।"
    },
    {
      "q": "\"Plan\" মানে নকশা।",
      "a": true,
      "why": "plan = নকশা।"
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
        "en": "How high from the floor?",
        "bn": "মেঝে থেকে কত উঁচুতে?"
      },
      {
        "en": "Which side, left or right?",
        "bn": "কোন পাশে, বাম না ডান?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। যোগ্য ব্যক্তি ছাড়া বিদ্যুতের কাজ নয়। আপনার সাইটের নিয়ম ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Installing Sockets, Switches & Lights",
    "id": "el-install"
  }
};
