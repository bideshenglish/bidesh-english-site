window.LESSON = {
  "id": "sh-goods",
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
    "নতুন সেলসম্যান",
    "দক্ষ সেলসম্যান",
    "ভরসার সেলসম্যান"
  ],
  "who": "সেলসম্যান / ক্যাশিয়ার / শপ অ্যাসিস্ট্যান্ট",
  "title": "Products, Sizes, Colours & Showing Items",
  "titleBn": "পণ্য, সাইজ, রং ও দেখানো",
  "scene": "O*NET: পণ্য সুপারিশ, কীভাবে কাজ করে দেখানো, যত্নের নিয়ম বোঝানো, পরে দেখতে সাহায্য। সাইজ ও রং ভুল হলে ফেরত আসে।",
  "hook": {
    "en": "What size? Which colour?",
    "bn": "কোন সাইজ? কোন রং?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "What size do you need?",
      "bn": "আপনার কোন সাইজ লাগবে?",
      "pr": "হোয়াট সাইজ ডু ইউ নিড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "We have red and green.",
      "bn": "আমাদের লাল ও সবুজ আছে।",
      "pr": "উই হ্যাভ রেড অ্যান্ড গ্রিন।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Would you like to try it on?",
      "bn": "আপনি কি পরে দেখবেন?",
      "pr": "উড ইউ লাইক টু ট্রাই ইট অন?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The fitting room is over there.",
      "bn": "ট্রায়াল রুম ওখানে।",
      "pr": "দ্য ফিটিং রুম ইজ ওভার দেয়ার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "This one is better. It is stronger.",
      "bn": "এটা ভালো। এটা বেশি মজবুত।",
      "pr": "দিস ওয়ান ইজ বেটার। ইট ইজ স্ট্রংগার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Let me show you how it works.",
      "bn": "আমি দেখাই এটা কীভাবে কাজ করে।",
      "pr": "লেট মি শো ইউ হাউ ইট ওয়ার্কস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do you have a bigger size?",
      "bn": "আপনার কাছে বড় সাইজ আছে?",
      "pr": "ডু ইউ হ্যাভ আ বিগার সাইজ?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "It is too small. It is too tight.",
      "bn": "এটা খুব ছোট। খুব টাইট।",
      "pr": "ইট ইজ টু স্মল। ইট ইজ টু টাইট।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "How do I wash it?",
      "bn": "এটা কীভাবে ধোব?",
      "pr": "হাউ ডু আই ওয়াশ ইট?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Is this cotton?",
      "bn": "এটা কি সুতির?",
      "pr": "ইজ দিস কটন?"
    }
  ],
  "traps": [
    {
      "title": "Size, Seize, Sigh",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Size",
          "note": "মাপ",
          "say": "Size"
        },
        {
          "en": "Seize",
          "note": "জোর করে ধরা",
          "say": "Seize"
        },
        {
          "en": "Sigh",
          "note": "দীর্ঘশ্বাস",
          "say": "Sigh"
        }
      ],
      "tip": "\"size\" মানে মাপ।"
    },
    {
      "title": "Tight, Tide, Light",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Tight",
          "note": "আঁটসাঁট",
          "say": "Tight"
        },
        {
          "en": "Tide",
          "note": "জোয়ার",
          "say": "Tide"
        },
        {
          "en": "Light",
          "note": "হালকা",
          "say": "Light"
        }
      ],
      "tip": "\"tight\" মানে আঁটসাঁট।"
    },
    {
      "title": "Cotton, Button, Cottage",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Cotton",
          "note": "সুতি",
          "say": "Cotton"
        },
        {
          "en": "Button",
          "note": "বোতাম",
          "say": "Button"
        },
        {
          "en": "Cottage",
          "note": "কুঁড়েঘর",
          "say": "Cottage"
        }
      ],
      "tip": "\"cotton\" মানে সুতি।"
    }
  ],
  "listening": [
    {
      "say": "What size do you need?",
      "options": [
        {
          "t": "আপনার কোন সাইজ লাগবে",
          "ok": true
        },
        {
          "t": "আপনার কোন রং লাগবে",
          "ok": false
        },
        {
          "t": "আপনি কোথায় থাকেন",
          "ok": false
        }
      ],
      "why": "size মানে মাপ।"
    },
    {
      "say": "Would you like to try it on?",
      "options": [
        {
          "t": "আপনি কি পরে দেখবেন",
          "ok": true
        },
        {
          "t": "আপনি কি কিনবেন না",
          "ok": false
        },
        {
          "t": "আপনি কি ধুবেন",
          "ok": false
        }
      ],
      "why": "try on মানে পরে দেখা।"
    },
    {
      "say": "The fitting room is over there.",
      "options": [
        {
          "t": "ট্রায়াল রুম ওখানে",
          "ok": true
        },
        {
          "t": "ট্রায়াল রুম বন্ধ",
          "ok": false
        },
        {
          "t": "টয়লেট ওখানে",
          "ok": false
        }
      ],
      "why": "over there মানে ওখানে।"
    },
    {
      "say": "Let me show you how it works.",
      "options": [
        {
          "t": "আমি দেখাই এটা কীভাবে কাজ করে",
          "ok": true
        },
        {
          "t": "আমি জানি না",
          "ok": false
        },
        {
          "t": "আমি চলে যাচ্ছি",
          "ok": false
        }
      ],
      "why": "show মানে দেখানো।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"সাইজ\" (ইংরেজিতে লিখুন)",
      "answers": [
        "size"
      ],
      "show": "Size",
      "why": "Size = মাপ।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "What size do you need?",
      "answers": [
        "what size do you need"
      ],
      "show": "What size do you need?",
      "why": "need = লাগবে।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Would you like to ___ it on?",
      "answers": [
        "try"
      ],
      "show": "try",
      "why": "try on = পরে দেখা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "পোশাক বিক্রির ধাপ কোন ক্রমে?",
      "steps": [
        {
          "en": "Ask the size",
          "bn": "সাইজ জিজ্ঞেস করুন"
        },
        {
          "en": "Show the colours",
          "bn": "রং দেখান"
        },
        {
          "en": "Offer the fitting room",
          "bn": "ট্রায়াল রুম দেখান"
        },
        {
          "en": "Ask if it fits",
          "bn": "মাপে হয় কি না জিজ্ঞেস করুন"
        }
      ],
      "why": "O*NET: পরে দেখতে সাহায্য করা।"
    },
    {
      "ask": "গ্রাহক যত্ন জানতে চান। কী করবেন?",
      "steps": [
        {
          "en": "Read the label",
          "bn": "লেবেল পড়ুন"
        },
        {
          "en": "Explain how to wash it",
          "bn": "ধোওয়ার নিয়ম বলুন"
        },
        {
          "en": "Say if unsure ask the manager",
          "bn": "না জানলে ম্যানেজারকে জিজ্ঞেস করুন"
        },
        {
          "en": "Do not guess",
          "bn": "আন্দাজ করবেন না"
        }
      ],
      "why": "ভুল তথ্য ফেরত আনে।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "গ্রাহক সুতি জানতে চান, আপনি জানেন না।",
      "options": [
        {
          "t": "I say yes. (হ্যাঁ বলি)",
          "ok": true
        },
        {
          "t": "I read the label. (লেবেল পড়ি)",
          "ok": false
        },
        {
          "t": "I ask the manager. (ম্যানেজারকে জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "না জানলে আন্দাজ নয়।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "সাইজ ছোট, গ্রাহককে বলছেন চলে যাবে।",
      "options": [
        {
          "t": "I say it fits. (মাপে হবে বলি)",
          "ok": true
        },
        {
          "t": "I find a bigger size. (বড় সাইজ খুঁজি)",
          "ok": false
        },
        {
          "t": "I ask them to try. (পরতে বলি)",
          "ok": false
        }
      ],
      "why": "সত্য বললে গ্রাহক ফিরবে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "গ্রাহক ট্রায়াল রুম খুঁজছেন।",
      "options": [
        {
          "t": "I point. (আঙুল দেখাই)",
          "ok": true
        },
        {
          "t": "I show the way. (পথ দেখাই)",
          "ok": false
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "সাহায্য করুন।"
    }
  ],
  "speak": [
    0,
    2,
    5
  ],
  "dialogue": [
    {
      "boss": "Do you have a bigger size?",
      "bn": "বড় সাইজ আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Let me check, sir. Please wait a moment.",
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
          "en": "Don't know.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Is this cotton?",
      "bn": "এটা কি সুতির?",
      "choices": [
        {
          "stars": 3,
          "en": "Let me read the label, madam.",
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
          "en": "I think so.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "How do I wash this?",
      "bn": "এটা কীভাবে ধোব?",
      "choices": [
        {
          "stars": 3,
          "en": "The label says wash by hand, madam.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Normal.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Don't know.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Can I try this on?",
      "bn": "আমি কি এটা পরে দেখতে পারি?",
      "choices": [
        {
          "stars": 3,
          "en": "Of course, sir. The fitting room is over there.",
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
    }
  ],
  "quiz": [
    {
      "q": "না জেনে হ্যাঁ বলা ভালো।",
      "a": false,
      "why": "লেবেল পড়ুন।"
    },
    {
      "q": "\"Size\" মানে মাপ।",
      "a": true,
      "why": "size।"
    },
    {
      "q": "O*NET: পরে দেখতে সাহায্য করা কাজের অংশ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "সত্য সাইজ বললে ফেরত কমে।",
      "a": true,
      "why": "সত্য বলুন।"
    },
    {
      "q": "যত্নের নিয়ম বুঝিয়ে বলা গ্রাহকসেবার অংশ।",
      "a": true,
      "why": "O*NET: যত্ন বোঝানো।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "What size do you need?",
        "bn": "আপনার কোন সাইজ লাগবে?"
      },
      {
        "en": "Would you like to try it on?",
        "bn": "আপনি কি পরে দেখবেন?"
      },
      {
        "en": "Let me show you how it works.",
        "bn": "আমি দেখাই এটা কীভাবে কাজ করে।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Prices, Totals, Change & Receipts",
    "id": "sh-price"
  }
};
