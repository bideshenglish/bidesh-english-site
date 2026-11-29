window.LESSON = {
  "id": "drv-passengers",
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
  "title": "Talking to Passengers",
  "titleBn": "যাত্রীর সাথে কথা",
  "scene": "ভদ্র কথা আর ছোট ছোট প্রশ্নে যাত্রী খুশি হয়। খুশি যাত্রী মানে ভালো রিপোর্ট আর বেশি ট্রিপ।",
  "hook": {
    "en": "Good evening, sir. Welcome. Where to?",
    "bn": "শুভ সন্ধ্যা স্যার। স্বাগতম। কোথায় যাবেন?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Welcome, sir. Where to?",
      "bn": "স্বাগতম স্যার। কোথায় যাবেন?",
      "pr": "ওয়েলকাম, স্যার। হোয়্যার টু?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please fasten your seat belt.",
      "bn": "দয়া করে সিটবেল্ট বাঁধুন।",
      "pr": "প্লিজ ফাসেন ইওর সিট বেল্ট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can I put your bag in the boot?",
      "bn": "আপনার ব্যাগ ডিকিতে রাখি?",
      "pr": "ক্যান আই পুট ইওর ব্যাগ ইন দ্য বুট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is the AC okay for you?",
      "bn": "এসি কি ঠিক আছে?",
      "pr": "ইজ দ্য এসি ওকে ফর ইউ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "We will arrive in ten minutes.",
      "bn": "আমরা দশ মিনিটে পৌঁছাব।",
      "pr": "উই উইল অ্যারাইভ ইন টেন মিনিটস।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Thank you. Have a nice day.",
      "bn": "ধন্যবাদ। আপনার দিনটা ভালো কাটুক।",
      "pr": "থ্যাংক ইউ। হ্যাভ আ নাইস ডে।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Please turn up the AC.",
      "bn": "দয়া করে এসি বাড়ান।",
      "pr": "প্লিজ টার্ন আপ দ্য এসি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Please drive slowly.",
      "bn": "দয়া করে ধীরে চালান।",
      "pr": "প্লিজ ড্রাইভ স্লোলি।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Please wait here. I will be back.",
      "bn": "এখানে অপেক্ষা করুন। আমি ফিরে আসব।",
      "pr": "প্লিজ ওয়েট হিয়ার। আই উইল বি ব্যাক।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Can you stop at the ATM?",
      "bn": "এটিএমে থামতে পারবেন?",
      "pr": "ক্যান ইউ স্টপ অ্যাট দ্য এটিএম?"
    }
  ],
  "traps": [
    {
      "title": "Bag, Back, Beg",
      "intro": "শুনতে প্রায় এক।",
      "items": [
        {
          "en": "Bag",
          "note": "ব্যাগ",
          "say": "Bag"
        },
        {
          "en": "Back",
          "note": "পিছনে, ফিরে",
          "say": "Back"
        },
        {
          "en": "Beg",
          "note": "ভিক্ষা চাওয়া",
          "say": "Beg"
        }
      ],
      "tip": "\"Back seat\" মানে পেছনের সিট। \"Bag\" মানে ব্যাগ।"
    },
    {
      "title": "Seat, Sit, Sheet",
      "intro": "স্বর ছোট না লম্বা, তাতেই মানে বদলায়।",
      "items": [
        {
          "en": "Seat",
          "note": "বসার জায়গা",
          "say": "Seat"
        },
        {
          "en": "Sit",
          "note": "বসুন",
          "say": "Sit"
        },
        {
          "en": "Sheet",
          "note": "চাদর, কাগজ",
          "say": "Sheet"
        }
      ],
      "tip": "\"Please sit\" মানে বসুন। \"Seat belt\" মানে সিটবেল্ট।"
    },
    {
      "title": "Cold, Cool, Called",
      "intro": "কাছাকাছি শব্দ।",
      "items": [
        {
          "en": "Cold",
          "note": "ঠান্ডা, বেশি ঠান্ডা",
          "say": "Cold"
        },
        {
          "en": "Cool",
          "note": "মনোরম ঠান্ডা",
          "say": "Cool"
        },
        {
          "en": "Called",
          "note": "ডেকেছে, ফোন করেছে",
          "say": "Called"
        }
      ],
      "tip": "\"It is cold\" মানে বেশি ঠান্ডা লাগছে। তখন এসি কমান।"
    }
  ],
  "listening": [
    {
      "say": "Please turn up the AC.",
      "options": [
        {
          "t": "দয়া করে এসি বাড়ান",
          "ok": true
        },
        {
          "t": "এসি বন্ধ করুন",
          "ok": false
        },
        {
          "t": "জানালা খুলুন",
          "ok": false
        }
      ],
      "why": "turn up মানে বাড়ানো। AC মানে এসি।"
    },
    {
      "say": "Please drive slowly.",
      "options": [
        {
          "t": "দয়া করে ধীরে চালান",
          "ok": true
        },
        {
          "t": "আরও জোরে চালান",
          "ok": false
        },
        {
          "t": "এখানে থামুন",
          "ok": false
        }
      ],
      "why": "slowly মানে ধীরে।"
    },
    {
      "say": "Please wait here. I will be back.",
      "options": [
        {
          "t": "এখানে অপেক্ষা করুন। আমি ফিরে আসব",
          "ok": true
        },
        {
          "t": "আমি চলে গেলাম",
          "ok": false
        },
        {
          "t": "আপনি নামুন",
          "ok": false
        }
      ],
      "why": "be back মানে ফিরে আসা।"
    },
    {
      "say": "Can you stop at the ATM?",
      "options": [
        {
          "t": "এটিএমে থামতে পারবেন?",
          "ok": true
        },
        {
          "t": "এটিএম বন্ধ",
          "ok": false
        },
        {
          "t": "এটিএম কার্ড দাও",
          "ok": false
        }
      ],
      "why": "stop মানে থামা। ATM মানে এটিএম।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"সিটবেল্ট\" (ইংরেজিতে লিখুন)",
      "answers": [
        "seat belt",
        "seatbelt"
      ],
      "show": "Seat belt",
      "why": "Seat belt = সিটবেল্ট। নিরাপত্তার জন্য সবাইকে বাঁধতে বলুন।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "Please fasten your seat belt.",
      "answers": [
        "please fasten your seat belt"
      ],
      "show": "Please fasten your seat belt.",
      "why": "fasten = শক্ত করে বাঁধা।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Please drive ___.",
      "answers": [
        "slowly"
      ],
      "show": "slowly",
      "why": "slowly = ধীরে। Please drive slowly.",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "যাত্রী গাড়িতে উঠছেন। কোন ক্রমে করবেন?",
      "steps": [
        {
          "en": "Greet: Welcome, sir",
          "bn": "সম্ভাষণ: স্বাগতম স্যার"
        },
        {
          "en": "Ask: Where to?",
          "bn": "জিজ্ঞেস করুন: কোথায় যাবেন?"
        },
        {
          "en": "Ask: Please fasten your seat belt",
          "bn": "বলুন: সিটবেল্ট বাঁধুন"
        },
        {
          "en": "Start driving",
          "bn": "গাড়ি চালু করুন"
        }
      ],
      "why": "UAE সরকারি পাতায় আছে, পেছনের সিটসহ সবাইকে সিটবেল্ট বাঁধতে হয়। নিয়ম দেশভেদে আলাদা।"
    },
    {
      "ask": "গন্তব্যে পৌঁছেছেন। কী করবেন?",
      "steps": [
        {
          "en": "Stop safely",
          "bn": "নিরাপদে থামুন"
        },
        {
          "en": "Say: We have arrived",
          "bn": "বলুন: আমরা পৌঁছে গেছি"
        },
        {
          "en": "Say: Please take your bag",
          "bn": "বলুন: ব্যাগ নিয়ে নিন"
        },
        {
          "en": "Say: Thank you. Have a nice day",
          "bn": "বলুন: ধন্যবাদ। ভালো থাকুন"
        }
      ],
      "why": "যাত্রী যেন কিছু ফেলে না যায়, সেজন্য ব্যাগের কথা মনে করান।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "যাত্রী উঠেছেন কিন্তু সিটবেল্ট বাঁধেননি।",
      "options": [
        {
          "t": "I say nothing and drive. (কিছু না বলে চালাই)",
          "ok": true
        },
        {
          "t": "I say: Please fasten your seat belt. (বলি: সিটবেল্ট বাঁধুন)",
          "ok": false
        },
        {
          "t": "I wait politely. (ভদ্রভাবে অপেক্ষা করি)",
          "ok": false
        }
      ],
      "why": "সিটবেল্ট নিরাপত্তার জন্য। ভদ্রভাবে মনে করান।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "যাত্রী বললেন \"The AC is too cold.\"",
      "options": [
        {
          "t": "I ignore it. (অগ্রাহ্য করি)",
          "ok": true
        },
        {
          "t": "I say: Sorry. I will turn it down. (এসি কমাই)",
          "ok": false
        },
        {
          "t": "I ask: Is this okay? (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "যাত্রীর আরাম ড্রাইভারের কাজের অংশ।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "যাত্রীর ব্যাগ ভারী।",
      "options": [
        {
          "t": "I let the passenger lift it alone. (যাত্রী একাই তুলুক)",
          "ok": true
        },
        {
          "t": "I ask: Can I put your bag in the boot? (জিজ্ঞেস করি)",
          "ok": false
        },
        {
          "t": "I help carefully. (সাবধানে সাহায্য করি)",
          "ok": false
        }
      ],
      "why": "ভদ্র সাহায্য যাত্রীকে খুশি রাখে।"
    }
  ],
  "speak": [
    0,
    1,
    3
  ],
  "dialogue": [
    {
      "boss": "Hello. Airport, please.",
      "bn": "হ্যালো। এয়ারপোর্ট, প্লিজ।",
      "choices": [
        {
          "stars": 3,
          "en": "Welcome, sir. Airport. Please fasten your seat belt.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ! গন্তব্য দোহরালেন আর সিটবেল্টের কথাও বললেন।"
        },
        {
          "stars": 2,
          "en": "Airport.",
          "reply": "Yes.",
          "replyBn": "হ্যাঁ।",
          "tip": "একটু ভদ্র শব্দ যোগ করুন: \"Welcome, sir.\""
        },
        {
          "stars": 1,
          "en": "Which airport?",
          "reply": "The main airport.",
          "replyBn": "মূল এয়ারপোর্ট।",
          "tip": "ভদ্রভাবে জিজ্ঞেস করুন: \"Which terminal, please?\""
        }
      ]
    },
    {
      "boss": "It is very cold in here.",
      "bn": "এখানে খুব ঠান্ডা।",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. I will turn down the AC.",
          "reply": "Thank you.",
          "replyBn": "ধন্যবাদ।",
          "tip": "দারুণ! ক্ষমা আর সমাধান।"
        },
        {
          "stars": 2,
          "en": "Okay.",
          "reply": "Please do it now.",
          "replyBn": "এখনই করো।",
          "tip": "বলার সাথে কাজটাও করুন।"
        },
        {
          "stars": 1,
          "en": "It is hot outside.",
          "reply": "I am cold.",
          "replyBn": "আমার ঠান্ডা লাগছে।",
          "tip": "বাইরের কথা বলে লাভ নেই। এসি কমান।"
        }
      ]
    },
    {
      "boss": "Can you drive faster? I am late.",
      "bn": "আরও জোরে চালাতে পারবে? আমি দেরি করছি।",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. I cannot drive fast. It is not safe. I will try my best.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! ভদ্রভাবে না বলেছেন, কারণও দিয়েছেন।"
        },
        {
          "stars": 2,
          "en": "Okay, sir.",
          "reply": "Faster!",
          "replyBn": "আরও জোরে!",
          "tip": "নিরাপত্তার ঝুঁকি নিয়ে \"okay\" বলবেন না।"
        },
        {
          "stars": 1,
          "en": "No.",
          "reply": "Why not?",
          "replyBn": "কেন না?",
          "tip": "শুধু \"No\" রূঢ় শোনায়। কারণ বলুন।"
        }
      ]
    },
    {
      "boss": "How long will it take?",
      "bn": "কতক্ষণ লাগবে?",
      "choices": [
        {
          "stars": 3,
          "en": "About twenty minutes, sir.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "দারুণ! আন্দাজ জানালেন।"
        },
        {
          "stars": 2,
          "en": "Soon.",
          "reply": "How soon?",
          "replyBn": "কত তাড়াতাড়ি?",
          "tip": "\"Soon\" নয়। মিনিট বলুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Please check the GPS.",
          "replyBn": "GPS দেখো।",
          "tip": "GPS দেখে আন্দাজ বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "যাত্রীকে সম্ভাষণ করা ড্রাইভারের কাজের অংশ।",
      "a": true,
      "why": "ভদ্র সম্ভাষণ যাত্রীকে খুশি রাখে।"
    },
    {
      "q": "পেছনের সিটের যাত্রীকে সিটবেল্ট বাঁধতে হয় না।",
      "a": false,
      "why": "UAE সরকারি পাতা অনুযায়ী পেছনের যাত্রীদেরও বাঁধতে হয়। নিয়ম দেশভেদে আলাদা।"
    },
    {
      "q": "\"Boot\" মানে গাড়ির ডিকি।",
      "a": true,
      "why": "boot = ডিকি (ব্রিটিশ ইংরেজি)। আমেরিকায় \"trunk\" বলে।"
    },
    {
      "q": "যাত্রী বললেই বিপজ্জনকভাবে জোরে চালানো উচিত।",
      "a": false,
      "why": "ভদ্রভাবে না বলুন: \"Sorry, it is not safe.\""
    },
    {
      "q": "\"Please drive slowly\" মানে দয়া করে ধীরে চালান।",
      "a": true,
      "why": "slowly = ধীরে।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "Welcome, sir. Where to?",
        "bn": "স্বাগতম স্যার। কোথায় যাবেন?"
      },
      {
        "en": "Please fasten your seat belt.",
        "bn": "সিটবেল্ট বাঁধুন।"
      },
      {
        "en": "Thank you. Have a nice day.",
        "bn": "ধন্যবাদ। ভালো থাকুন।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কোম্পানি ও দেশের নিয়ম সবার আগে।"
  },
  "next": {
    "title": "Fare, Change & Payment",
    "id": "drv-fare"
  }
};
