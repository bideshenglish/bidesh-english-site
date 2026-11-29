window.LESSON = {
  "id": "drv-fare",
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
    "নতুন ড্রাইভার",
    "দক্ষ ড্রাইভার",
    "ভরসার ড্রাইভার"
  ],
  "who": "ড্রাইভার",
  "title": "Fare, Change & Payment",
  "titleBn": "ভাড়া, খুচরা ও পেমেন্ট",
  "scene": "টাকার হিসাবে ভুল হলে ঝগড়া হয়। ভাড়া, খুচরা আর রসিদ নিয়ে পরিষ্কার ইংরেজিতে কথা বলুন।",
  "hook": {
    "en": "The fare is twenty dollars.",
    "bn": "ভাড়া বিশ ডলার।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "The fare is twenty dollars.",
      "bn": "ভাড়া বিশ ডলার।",
      "pr": "দ্য ফেয়ার ইজ টোয়েন্টি ডলার্স।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Cash or card?",
      "bn": "নগদ না কার্ড?",
      "pr": "ক্যাশ অর কার্ড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I do not have change.",
      "bn": "আমার কাছে খুচরা নেই।",
      "pr": "আই ডু নট হ্যাভ চেঞ্জ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Here is your change.",
      "bn": "এই নিন আপনার খুচরা।",
      "pr": "হিয়ার ইজ ইওর চেঞ্জ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Do you want a receipt?",
      "bn": "রসিদ লাগবে?",
      "pr": "ডু ইউ ওয়ান্ট আ রিসিট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please check the meter.",
      "bn": "দয়া করে মিটার দেখুন।",
      "pr": "প্লিজ চেক দ্য মিটার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Keep the change.",
      "bn": "খুচরা রেখে দিন।",
      "pr": "কিপ দ্য চেঞ্জ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Can I pay by card?",
      "bn": "কার্ডে দিতে পারি?",
      "pr": "ক্যান আই পে বাই কার্ড?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Why is the fare so high?",
      "bn": "ভাড়া এত বেশি কেন?",
      "pr": "হোয়াই ইজ দ্য ফেয়ার সো হাই?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Please give me a receipt.",
      "bn": "আমাকে একটা রসিদ দিন।",
      "pr": "প্লিজ গিভ মি আ রিসিট।"
    }
  ],
  "traps": [
    {
      "title": "Fare, Fair, Fear",
      "intro": "উচ্চারণ প্রায় এক।",
      "items": [
        {
          "en": "Fare",
          "note": "ভাড়া",
          "say": "Fare"
        },
        {
          "en": "Fair",
          "note": "ন্যায্য",
          "say": "Fair"
        },
        {
          "en": "Fear",
          "note": "ভয়",
          "say": "Fear"
        }
      ],
      "tip": "\"The fare is fair\" মানে ভাড়া ন্যায্য। দুটো শব্দ একসাথে আসে।"
    },
    {
      "title": "Change, Charge, Chance",
      "intro": "তিনটাই CH দিয়ে শুরু।",
      "items": [
        {
          "en": "Change",
          "note": "খুচরা, পরিবর্তন",
          "say": "Change"
        },
        {
          "en": "Charge",
          "note": "দাম ধরা",
          "say": "Charge"
        },
        {
          "en": "Chance",
          "note": "সুযোগ",
          "say": "Chance"
        }
      ],
      "tip": "\"No change\" মানে খুচরা নেই। \"Charge\" মানে দাম ধরা।"
    },
    {
      "title": "Receipt, Receive, Recipe",
      "intro": "বানানে P নীরব।",
      "items": [
        {
          "en": "Receipt",
          "note": "রসিদ",
          "say": "Receipt"
        },
        {
          "en": "Receive",
          "note": "গ্রহণ করা",
          "say": "Receive"
        },
        {
          "en": "Recipe",
          "note": "রান্নার নিয়ম",
          "say": "Recipe"
        }
      ],
      "tip": "Receipt উচ্চারণ \"রিসিট\"। মাঝের P বলা হয় না।"
    }
  ],
  "listening": [
    {
      "say": "Keep the change.",
      "options": [
        {
          "t": "খুচরা রেখে দিন",
          "ok": true
        },
        {
          "t": "খুচরা ফেরত দাও",
          "ok": false
        },
        {
          "t": "আমার কাছে খুচরা নেই",
          "ok": false
        }
      ],
      "why": "keep মানে রাখা। change মানে খুচরা।"
    },
    {
      "say": "Can I pay by card?",
      "options": [
        {
          "t": "কার্ডে দিতে পারি?",
          "ok": true
        },
        {
          "t": "নগদে দিতে পারি?",
          "ok": false
        },
        {
          "t": "রসিদ দাও",
          "ok": false
        }
      ],
      "why": "pay মানে টাকা দেওয়া। by card মানে কার্ডে।"
    },
    {
      "say": "Why is the fare so high?",
      "options": [
        {
          "t": "ভাড়া এত বেশি কেন?",
          "ok": true
        },
        {
          "t": "ভাড়া এত কম কেন?",
          "ok": false
        },
        {
          "t": "গাড়ি কেন থামলে?",
          "ok": false
        }
      ],
      "why": "why মানে কেন। high মানে বেশি।"
    },
    {
      "say": "Please give me a receipt.",
      "options": [
        {
          "t": "আমাকে একটা রসিদ দিন",
          "ok": true
        },
        {
          "t": "আমাকে খুচরা দিন",
          "ok": false
        },
        {
          "t": "আমাকে ফোন দিন",
          "ok": false
        }
      ],
      "why": "receipt মানে রসিদ।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"ভাড়া\" (ইংরেজিতে লিখুন)",
      "answers": [
        "fare"
      ],
      "show": "Fare",
      "why": "Fare = ভাড়া। Fair লিখলে হবে ন্যায্য।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Do you want a receipt?",
      "answers": [
        "do you want a receipt"
      ],
      "show": "Do you want a receipt?",
      "why": "receipt = রসিদ। P উচ্চারণ হয় না।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Cash or ___?",
      "answers": [
        "card"
      ],
      "show": "card",
      "why": "card = কার্ড। Cash or card?",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "ট্রিপ শেষ। পেমেন্টে কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Say the fare",
          "bn": "ভাড়া বলুন"
        },
        {
          "en": "Ask: Cash or card?",
          "bn": "জিজ্ঞেস করুন: নগদ না কার্ড?"
        },
        {
          "en": "Give the change",
          "bn": "খুচরা ফেরত দিন"
        },
        {
          "en": "Offer a receipt",
          "bn": "রসিদ দিতে চান কি জিজ্ঞেস করুন"
        }
      ],
      "why": "ভাড়া আগে বললে পরে তর্ক কমে। খুচরা গুনে ফেরত দিন।"
    },
    {
      "ask": "যাত্রী বলছেন ভাড়া বেশি। কী করবেন?",
      "steps": [
        {
          "en": "Stay calm",
          "bn": "শান্ত থাকুন"
        },
        {
          "en": "Say: Please check the meter",
          "bn": "বলুন: মিটার দেখুন"
        },
        {
          "en": "Show the trip details",
          "bn": "ট্রিপের হিসাব দেখান"
        },
        {
          "en": "Call the company if needed",
          "bn": "দরকার হলে কোম্পানিকে জানান"
        }
      ],
      "why": "তর্ক না করে মিটার বা অ্যাপের হিসাব দেখান।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "যাত্রী বেশি টাকা দিয়েছেন, আপনার কাছে খুচরা নেই।",
      "options": [
        {
          "t": "I keep all the money quietly. (চুপ করে সব রাখি)",
          "ok": true
        },
        {
          "t": "I say: I do not have change. (খুচরা নেই বলি)",
          "ok": false
        },
        {
          "t": "I ask: Can you pay by card? (কার্ডে দিতে বলি)",
          "ok": false
        }
      ],
      "why": "বেশি টাকা চুপ করে রাখা অসৎ। খুলে বলুন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "যাত্রী রসিদ চাইলেন।",
      "options": [
        {
          "t": "I say: No receipt. (রসিদ নেই বলি)",
          "ok": true
        },
        {
          "t": "I give a receipt. (রসিদ দিই)",
          "ok": false
        },
        {
          "t": "I ask the company how. (কোম্পানির কাছ থেকে জেনে নিই)",
          "ok": false
        }
      ],
      "why": "রসিদ চাওয়া যাত্রীর ন্যায্য অধিকার।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ভাড়া নিয়ে তর্ক শুরু হয়েছে।",
      "options": [
        {
          "t": "I shout. (চিৎকার করি)",
          "ok": true
        },
        {
          "t": "I show the meter calmly. (শান্তভাবে মিটার দেখাই)",
          "ok": false
        },
        {
          "t": "I call my boss. (বসকে ফোন করি)",
          "ok": false
        }
      ],
      "why": "চিৎকারে সমস্যা বাড়ে। শান্ত থাকুন।"
    }
  ],
  "speak": [
    0,
    1,
    3
  ],
  "dialogue": [
    {
      "boss": "How much is the fare?",
      "bn": "ভাড়া কত?",
      "choices": [
        {
          "stars": 3,
          "en": "The fare is twenty dollars, sir. Please check the meter.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! পরিষ্কার দাম, মিটারও দেখালেন।"
        },
        {
          "stars": 2,
          "en": "Twenty.",
          "reply": "Twenty what?",
          "replyBn": "বিশ কী?",
          "tip": "\"dollars\" শব্দটাও বলুন।"
        },
        {
          "stars": 1,
          "en": "Pay.",
          "reply": "Excuse me?",
          "replyBn": "কী বললে?",
          "tip": "শুধু \"Pay\" রূঢ়। দামটা বলুন।"
        }
      ]
    },
    {
      "boss": "I only have a fifty-dollar note.",
      "bn": "আমার কাছে শুধু পঞ্চাশ ডলারের নোট।",
      "choices": [
        {
          "stars": 3,
          "en": "No problem, sir. I will give you change.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ! ভদ্র আর পরিষ্কার।"
        },
        {
          "stars": 2,
          "en": "I do not have change.",
          "reply": "Then take card.",
          "replyBn": "তাহলে কার্ড নাও।",
          "tip": "খুচরা না থাকলে বিকল্প বলুন, যেমন কার্ড।"
        },
        {
          "stars": 1,
          "en": "Go find change.",
          "reply": "What?",
          "replyBn": "কী?",
          "tip": "যাত্রীকে এভাবে বলবেন না।"
        }
      ]
    },
    {
      "boss": "Why is the fare so high?",
      "bn": "ভাড়া এত বেশি কেন?",
      "choices": [
        {
          "stars": 3,
          "en": "Sir, the road was long. Please check the meter.",
          "reply": "Okay. I see.",
          "replyBn": "ঠিক আছে। বুঝলাম।",
          "tip": "দারুণ! কারণ আর প্রমাণ।"
        },
        {
          "stars": 2,
          "en": "This is the price.",
          "reply": "I don't think so.",
          "replyBn": "আমার তা মনে হয় না।",
          "tip": "কারণ বলুন, শুধু \"এটাই দাম\" নয়।"
        },
        {
          "stars": 1,
          "en": "Pay or get out.",
          "reply": "That is rude!",
          "replyBn": "এটা অভদ্রতা!",
          "tip": "এভাবে বললে অভিযোগ হবে।"
        }
      ]
    },
    {
      "boss": "Can I have a receipt, please?",
      "bn": "একটা রসিদ পাব, প্লিজ?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. Here is your receipt.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ! সোজা উত্তর।"
        },
        {
          "stars": 2,
          "en": "Wait.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "\"Wait\" না বলে \"One moment, please\" বলুন।"
        },
        {
          "stars": 1,
          "en": "No receipt.",
          "reply": "Why not?",
          "replyBn": "কেন না?",
          "tip": "রসিদ দিতে না পারলে কারণ বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "ভাড়া আগে স্পষ্ট বললে তর্ক কমে।",
      "a": true,
      "why": "স্পষ্ট দাম বললে ভুল বোঝাবুঝি কমে।"
    },
    {
      "q": "যাত্রী বেশি টাকা দিলে চুপ করে রেখে দেওয়া যায়।",
      "a": false,
      "why": "খুচরা ফেরত দিন বা খুলে বলুন।"
    },
    {
      "q": "\"Receipt\" শব্দের P উচ্চারণ হয় না।",
      "a": true,
      "why": "Receipt = রিসিট।"
    },
    {
      "q": "\"Fare\" মানে ভাড়া।",
      "a": true,
      "why": "Fare = ভাড়া। Fair = ন্যায্য।"
    },
    {
      "q": "তর্ক হলে চিৎকার করলে সমাধান হয়।",
      "a": false,
      "why": "শান্ত থেকে মিটার বা অ্যাপের হিসাব দেখান।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "The fare is twenty dollars.",
        "bn": "ভাড়া বিশ ডলার।"
      },
      {
        "en": "Cash or card?",
        "bn": "নগদ না কার্ড?"
      },
      {
        "en": "Here is your change.",
        "bn": "এই নিন আপনার খুচরা।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কোম্পানি ও দেশের নিয়ম সবার আগে।"
  },
  "next": {
    "title": "Traffic Signs & Rules",
    "id": "drv-signs"
  }
};
