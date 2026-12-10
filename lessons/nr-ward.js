window.LESSON = {
  "id": "nr-ward",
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
    "নতুন নার্স",
    "দক্ষ নার্স",
    "ভরসার নার্স"
  ],
  "who": "নার্স",
  "title": "The Ward, Your Team & Starting a Shift",
  "titleBn": "ওয়ার্ড, টিম ও শিফট শুরু",
  "scene": "O*NET: নার্স চিকিৎসক ও টিমের সাথে সমন্বয় করেন। ৫১% নার্স প্রতিদিন সুরক্ষা সরঞ্জাম পরেন। শিফটের শুরুতে টিম, রোগী ও সরঞ্জাম চিনে নিন।",
  "hook": {
    "en": "Good morning. I am the new nurse.",
    "bn": "সুপ্রভাত। আমি নতুন নার্স।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Good morning. I am the new nurse.",
      "bn": "সুপ্রভাত। আমি নতুন নার্স।",
      "pr": "গুড মর্নিং। আই অ্যাম দ্য নিউ নার্স।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Who is in charge today?",
      "bn": "আজ দায়িত্বে কে?",
      "pr": "হু ইজ ইন চার্জ টুডে?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Which patients are mine?",
      "bn": "কোন রোগীরা আমার?",
      "pr": "হুইচ পেশেন্টস আর মাইন?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Where is the supply room?",
      "bn": "সাপ্লাই রুম কোথায়?",
      "pr": "হোয়ার ইজ দ্য সাপ্লাই রুম?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please show me how this works.",
      "bn": "দয়া করে দেখান এটা কীভাবে চলে।",
      "pr": "প্লিজ শো মি হাউ দিস ওয়ার্কস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I am learning English. Please speak slowly.",
      "bn": "আমি ইংরেজি শিখছি। ধীরে বলুন।",
      "pr": "আই অ্যাম লার্নিং ইংলিশ। প্লিজ স্পিক স্লোলি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Please put on gloves and a mask.",
      "bn": "দস্তানা ও মাস্ক পরুন।",
      "pr": "প্লিজ পুট অন গ্লাভস অ্যান্ড আ মাস্ক।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "This is your ward.",
      "bn": "এটা আপনার ওয়ার্ড।",
      "pr": "দিস ইজ ইওর ওয়ার্ড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "The shift starts at seven.",
      "bn": "শিফট সাতটায় শুরু।",
      "pr": "দ্য শিফট স্টার্টস অ্যাট সেভেন।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Ask me if you are not sure.",
      "bn": "নিশ্চিত না হলে আমাকে জিজ্ঞেস করুন।",
      "pr": "আস্ক মি ইফ ইউ আর নট শিওর।"
    }
  ],
  "traps": [
    {
      "title": "Nurse, Nursery, Nerve",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Nurse",
          "note": "নার্স",
          "say": "Nurse"
        },
        {
          "en": "Nursery",
          "note": "শিশুদের ঘর",
          "say": "Nursery"
        },
        {
          "en": "Nerve",
          "note": "স্নায়ু",
          "say": "Nerve"
        }
      ],
      "tip": "\"a nurse\" মানে নার্স।"
    },
    {
      "title": "Ward, Word, Wall",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Ward",
          "note": "হাসপাতালের ওয়ার্ড",
          "say": "Ward"
        },
        {
          "en": "Word",
          "note": "শব্দ",
          "say": "Word"
        },
        {
          "en": "Wall",
          "note": "দেয়াল",
          "say": "Wall"
        }
      ],
      "tip": "\"a ward\" মানে ওয়ার্ড।"
    },
    {
      "title": "Shift, Shaft, Sheet",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Shift",
          "note": "কাজের পালা",
          "say": "Shift"
        },
        {
          "en": "Shaft",
          "note": "দণ্ড",
          "say": "Shaft"
        },
        {
          "en": "Sheet",
          "note": "চাদর",
          "say": "Sheet"
        }
      ],
      "tip": "\"a shift\" মানে কাজের পালা।"
    }
  ],
  "listening": [
    {
      "say": "Who is in charge today?",
      "options": [
        {
          "t": "আজ দায়িত্বে কে",
          "ok": true
        },
        {
          "t": "আজ কে ছুটিতে",
          "ok": false
        },
        {
          "t": "আজ কে আসেনি",
          "ok": false
        }
      ],
      "why": "in charge মানে দায়িত্বে।"
    },
    {
      "say": "Please put on gloves and a mask.",
      "options": [
        {
          "t": "দস্তানা ও মাস্ক পরুন",
          "ok": true
        },
        {
          "t": "দস্তানা খুলুন",
          "ok": false
        },
        {
          "t": "মাস্ক ফেলে দিন",
          "ok": false
        }
      ],
      "why": "put on মানে পরা।"
    },
    {
      "say": "The shift starts at seven.",
      "options": [
        {
          "t": "শিফট সাতটায় শুরু",
          "ok": true
        },
        {
          "t": "শিফট সাতটায় শেষ",
          "ok": false
        },
        {
          "t": "শিফট নেই",
          "ok": false
        }
      ],
      "why": "starts মানে শুরু।"
    },
    {
      "say": "Ask me if you are not sure.",
      "options": [
        {
          "t": "নিশ্চিত না হলে আমাকে জিজ্ঞেস করুন",
          "ok": true
        },
        {
          "t": "কাউকে জিজ্ঞেস করবেন না",
          "ok": false
        },
        {
          "t": "নিজে আন্দাজ করুন",
          "ok": false
        }
      ],
      "why": "not sure মানে নিশ্চিত না।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"নার্স\" (ইংরেজিতে লিখুন)",
      "answers": [
        "nurse"
      ],
      "show": "Nurse",
      "why": "Nurse = নার্স।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Who is in charge today?",
      "answers": [
        "who is in charge today"
      ],
      "show": "Who is in charge today?",
      "why": "in charge = দায়িত্বে।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Ask me if you are not ___.",
      "answers": [
        "sure"
      ],
      "show": "sure",
      "why": "sure = নিশ্চিত।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "শিফটের শুরুতে কোন ক্রমে?",
      "steps": [
        {
          "en": "Greet the team",
          "bn": "টিমকে সালাম দিন"
        },
        {
          "en": "Ask who is in charge",
          "bn": "দায়িত্বে কে জিজ্ঞেস করুন"
        },
        {
          "en": "Ask which patients are yours",
          "bn": "আপনার রোগী কারা জিজ্ঞেস করুন"
        },
        {
          "en": "Check your supplies",
          "bn": "সরঞ্জাম দেখে নিন"
        }
      ],
      "why": "আগে টিম, তারপর রোগী।"
    },
    {
      "ask": "যন্ত্র চালাতে জানেন না। কী করবেন?",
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
          "en": "Ask someone to show you",
          "bn": "কাউকে দেখাতে বলুন"
        },
        {
          "en": "Then try with them",
          "bn": "তাঁর সামনে করে দেখুন"
        }
      ],
      "why": "O*NET: ভুলের পরিণতি গুরুতর।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "যন্ত্র বুঝেননি, লজ্জায় চুপ।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I ask for help. (সাহায্য চাই)",
          "ok": false
        },
        {
          "t": "I ask them to show me. (দেখাতে বলি)",
          "ok": false
        }
      ],
      "why": "রোগীর ক্ষতি হতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "কোন রোগী আপনার জানেন না, তবু কাজ শুরু করছেন।",
      "options": [
        {
          "t": "I start. (শুরু করি)",
          "ok": true
        },
        {
          "t": "I ask first. (আগে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I check the list. (তালিকা দেখি)",
          "ok": false
        }
      ],
      "why": "ভুল রোগীর কাছে গেলে বিপদ।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "মাস্ক ও দস্তানা ছাড়াই রোগীর কাছে যাচ্ছেন।",
      "options": [
        {
          "t": "I go. (যাই)",
          "ok": true
        },
        {
          "t": "I put them on. (পরে নিই)",
          "ok": false
        },
        {
          "t": "I ask the rule. (নিয়ম জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "O*NET: ৫১% নার্স প্রতিদিন সুরক্ষা সরঞ্জাম পরেন।"
    }
  ],
  "speak": [
    0,
    1,
    5
  ],
  "dialogue": [
    {
      "boss": "Who are you?",
      "bn": "তুমি কে?",
      "choices": [
        {
          "stars": 3,
          "en": "Good morning. I am Rahim, the new nurse. Please tell me what to do.",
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
      "boss": "These are your patients.",
      "bn": "এরা তোমার রোগী।",
      "choices": [
        {
          "stars": 3,
          "en": "Thank you. Please tell me anything I must know.",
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
          "en": "Yes.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Do you understand the machine?",
      "bn": "যন্ত্রটা বুঝেছ?",
      "choices": [
        {
          "stars": 3,
          "en": "No. Please show me first. I want to be safe.",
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
    },
    {
      "boss": "The shift starts at seven.",
      "bn": "শিফট সাতটায় শুরু।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes. I will come early.",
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
      "q": "না বুঝলে আন্দাজে কাজ করা ঠিক।",
      "a": false,
      "why": "জিজ্ঞেস করুন।"
    },
    {
      "q": "\"Ward\" মানে ওয়ার্ড।",
      "a": true,
      "why": "ward।"
    },
    {
      "q": "O*NET: নার্স টিমের সাথে সমন্বয় করে কাজ করেন।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "শিফটের শুরুতে কে দায়িত্বে তা জানা ভালো।",
      "a": true,
      "why": "প্রশ্ন করুন।"
    },
    {
      "q": "O*NET: ভুলের পরিণতি গুরুতর হতে পারে।",
      "a": true,
      "why": "সূত্র: O*NET।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Good morning. I am the new nurse.",
        "bn": "সুপ্রভাত। আমি নতুন নার্স।"
      },
      {
        "en": "Who is in charge today?",
        "bn": "আজ দায়িত্বে কে?"
      },
      {
        "en": "Which patients are mine?",
        "bn": "কোন রোগীরা আমার?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার হাসপাতালের নিয়ম, প্রশিক্ষণ ও সুপারভাইজারের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Patient Name, Wristband & Admission",
    "id": "nr-id"
  }
};
