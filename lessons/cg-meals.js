window.LESSON = {
  "id": "cg-meals",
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
    "নতুন কেয়ারগিভার",
    "দক্ষ কেয়ারগিভার",
    "ভরসার কেয়ারগিভার"
  ],
  "who": "কেয়ারগিভার (বয়স্ক ও শিশুর যত্ন)",
  "title": "Meals, Cooking, Shopping & Housework",
  "titleBn": "খাবার, রান্না, বাজার ও ঘরের কাজ",
  "scene": "O*NET: পুষ্টিকর খাবার পরিকল্পনা ও রান্না, কাপড় ধোওয়া, থালা-বাসন, বাজার ও ফাইফরমাশ। কী খেতে পারেন না আগে জেনে নিন।",
  "hook": {
    "en": "Is there anything you cannot eat?",
    "bn": "এমন কিছু আছে যা আপনি খেতে পারেন না?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "What would you like to eat?",
      "bn": "আপনি কী খেতে চান?",
      "pr": "হোয়াট উড ইউ লাইক টু ইট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is there anything you cannot eat?",
      "bn": "এমন কিছু আছে যা আপনি খেতে পারেন না?",
      "pr": "ইজ দেয়ার এনিথিং ইউ ক্যান্ট ইট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is the food too hot?",
      "bn": "খাবার কি খুব গরম?",
      "pr": "ইজ দ্য ফুড টু হট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please drink some water.",
      "bn": "দয়া করে একটু পানি খান।",
      "pr": "প্লিজ ড্রিংক সাম ওয়াটার।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will go to the shop.",
      "bn": "আমি দোকানে যাব।",
      "pr": "আই উইল গো টু দ্য শপ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will wash the clothes.",
      "bn": "আমি কাপড় ধোব।",
      "pr": "আই উইল ওয়াশ দ্য ক্লোদস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "He cannot eat spicy food.",
      "bn": "সে ঝাল খাবার খেতে পারে না।",
      "pr": "হি ক্যান্ট ইট স্পাইসি ফুড।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "She eats three small meals a day.",
      "bn": "সে দিনে তিনবার অল্প খায়।",
      "pr": "শি ইটস থ্রি স্মল মিলস আ ডে।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Cook rice, vegetables and fish.",
      "bn": "ভাত, সবজি ও মাছ রান্না করো।",
      "pr": "কুক রাইস, ভেজিটেবলস অ্যান্ড ফিশ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wash the dishes and clean the kitchen.",
      "bn": "থালা ধোও ও রান্নাঘর পরিষ্কার করো।",
      "pr": "ওয়াশ দ্য ডিশেস অ্যান্ড ক্লিন দ্য কিচেন।"
    }
  ],
  "traps": [
    {
      "title": "Meal, Mail, Mill",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Meal",
          "note": "খাবার",
          "say": "Meal"
        },
        {
          "en": "Mail",
          "note": "চিঠি",
          "say": "Mail"
        },
        {
          "en": "Mill",
          "note": "কল",
          "say": "Mill"
        }
      ],
      "tip": "\"a meal\" মানে এক বেলার খাবার।"
    },
    {
      "title": "Cook, Cake, Look",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Cook",
          "note": "রান্না করা",
          "say": "Cook"
        },
        {
          "en": "Cake",
          "note": "কেক",
          "say": "Cake"
        },
        {
          "en": "Look",
          "note": "দেখা",
          "say": "Look"
        }
      ],
      "tip": "\"to cook\" মানে রান্না করা।"
    },
    {
      "title": "Dish, Fish, Wish",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Dish",
          "note": "থালা",
          "say": "Dish"
        },
        {
          "en": "Fish",
          "note": "মাছ",
          "say": "Fish"
        },
        {
          "en": "Wish",
          "note": "ইচ্ছা",
          "say": "Wish"
        }
      ],
      "tip": "\"a dish\" মানে থালা।"
    }
  ],
  "listening": [
    {
      "say": "Is there anything you cannot eat?",
      "options": [
        {
          "t": "এমন কিছু আছে যা আপনি খেতে পারেন না",
          "ok": true
        },
        {
          "t": "আপনি কী কিনবেন",
          "ok": false
        },
        {
          "t": "আপনি কোথায় যাবেন",
          "ok": false
        }
      ],
      "why": "cannot মানে পারে না।"
    },
    {
      "say": "She eats three small meals a day.",
      "options": [
        {
          "t": "সে দিনে তিনবার অল্প খায়",
          "ok": true
        },
        {
          "t": "সে দিনে একবার খায়",
          "ok": false
        },
        {
          "t": "সে কিছু খায় না",
          "ok": false
        }
      ],
      "why": "three মানে তিন।"
    },
    {
      "say": "Wash the dishes and clean the kitchen.",
      "options": [
        {
          "t": "থালা ধোও ও রান্নাঘর পরিষ্কার করো",
          "ok": true
        },
        {
          "t": "থালা ভাঙো",
          "ok": false
        },
        {
          "t": "রান্নাঘর নোংরা করো",
          "ok": false
        }
      ],
      "why": "dishes মানে থালা-বাসন।"
    },
    {
      "say": "Please drink some water.",
      "options": [
        {
          "t": "দয়া করে একটু পানি খান",
          "ok": true
        },
        {
          "t": "পানি ফেলে দিন",
          "ok": false
        },
        {
          "t": "খাবার বন্ধ করুন",
          "ok": false
        }
      ],
      "why": "drink মানে পান করা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"খাবার\" (ইংরেজিতে লিখুন)",
      "answers": [
        "food",
        "meal"
      ],
      "show": "Food",
      "why": "Food = খাবার।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Is the food too hot?",
      "answers": [
        "is the food too hot"
      ],
      "show": "Is the food too hot?",
      "why": "hot = গরম।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Please ___ some water.",
      "answers": [
        "drink"
      ],
      "show": "drink",
      "why": "drink = পান করা।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "খাবার তৈরির ক্রম কোনটা?",
      "steps": [
        {
          "en": "Ask what they like",
          "bn": "কী পছন্দ জিজ্ঞেস করুন"
        },
        {
          "en": "Ask what they cannot eat",
          "bn": "কী খেতে পারেন না জিজ্ঞেস করুন"
        },
        {
          "en": "Cook the food",
          "bn": "রান্না করুন"
        },
        {
          "en": "Check it is not too hot",
          "bn": "খুব গরম কি না দেখুন"
        }
      ],
      "why": "O*NET: খাবার পরিকল্পনা ও রান্না।"
    },
    {
      "ask": "বাজারে যাবেন। কী করবেন?",
      "steps": [
        {
          "en": "Ask for a list",
          "bn": "তালিকা চান"
        },
        {
          "en": "Ask for the money",
          "bn": "টাকা চান"
        },
        {
          "en": "Keep the receipt",
          "bn": "রসিদ রাখুন"
        },
        {
          "en": "Give the change back",
          "bn": "ভাংতি ফেরত দিন"
        }
      ],
      "why": "টাকার হিসাব স্বচ্ছ রাখুন।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "কী খেতে পারেন না জানেন না, রান্না করে ফেলেছেন।",
      "options": [
        {
          "t": "I serve it. (পরিবেশন করি)",
          "ok": true
        },
        {
          "t": "I ask first. (আগে জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I check with the family. (পরিবারকে জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "খাবারে অসুবিধা থাকতে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "খাবার খুব গরম, তিনি খেতে যাচ্ছেন।",
      "options": [
        {
          "t": "I let them. (দিই)",
          "ok": true
        },
        {
          "t": "I check the heat. (গরম দেখি)",
          "ok": false
        },
        {
          "t": "I wait. (অপেক্ষা করি)",
          "ok": false
        }
      ],
      "why": "মুখ পুড়তে পারে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "বাজারের টাকা বেঁচেছে, রসিদ নেই।",
      "options": [
        {
          "t": "I keep it. (রাখি)",
          "ok": true
        },
        {
          "t": "I tell them. (জানাই)",
          "ok": false
        },
        {
          "t": "I give it back. (ফেরত দিই)",
          "ok": false
        }
      ],
      "why": "স্বচ্ছতা বিশ্বাস আনে।"
    }
  ],
  "speak": [
    0,
    1,
    2
  ],
  "dialogue": [
    {
      "boss": "What can you cook?",
      "bn": "তুমি কী রান্না করতে পারো?",
      "choices": [
        {
          "stars": 3,
          "en": "I can cook rice, vegetables and fish, madam. What do you like?",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Anything.",
          "reply": "Be clear.",
          "replyBn": "স্পষ্ট বলুন।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        },
        {
          "stars": 1,
          "en": "Not much.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "I cannot eat spicy food.",
      "bn": "আমি ঝাল খেতে পারি না।",
      "choices": [
        {
          "stars": 3,
          "en": "Thank you for telling me, sir. I will cook it mild.",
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
          "en": "Fine.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Go to the shop.",
      "bn": "দোকানে যাও।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, madam. Please give me a list. I will bring the receipt.",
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
          "en": "Later.",
          "reply": "No.",
          "replyBn": "না।",
          "tip": "ভদ্রভাবে ও স্পষ্ট বলুন।"
        }
      ]
    },
    {
      "boss": "Is the food ready?",
      "bn": "খাবার কি তৈরি?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I checked that it is not too hot.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Maybe.",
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
      "q": "কী খেতে পারেন না জিজ্ঞেস না করলেও চলে।",
      "a": false,
      "why": "আগে জিজ্ঞেস করুন।"
    },
    {
      "q": "\"Meal\" মানে খাবার।",
      "a": true,
      "why": "meal।"
    },
    {
      "q": "O*NET: খাবার রান্না ও বাজার করা কাজের অংশ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "খাবার গরম কি না দেখা উচিত।",
      "a": true,
      "why": "মুখ পোড়া ঠেকায়।"
    },
    {
      "q": "বাজারের রসিদ রাখা ভালো।",
      "a": true,
      "why": "স্বচ্ছতা।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "What would you like to eat?",
        "bn": "আপনি কী খেতে চান?"
      },
      {
        "en": "Is there anything you cannot eat?",
        "bn": "এমন কিছু আছে যা আপনি খেতে পারেন না?"
      },
      {
        "en": "Is the food too hot?",
        "bn": "খাবার কি খুব গরম?"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Reporting Changes, Notes & Doctor Visits",
    "id": "cg-health"
  }
};
