window.LESSON = {
  "id": "renting-room",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    0,
    1,
    2,
    3,
    7
  ],
  "who": "বাড়িওয়ালা / এজেন্ট",
  "title": "Renting a Room & Dealing with Landlords",
  "titleBn": "ঘর ভাড়া নেওয়া ও বাড়িওয়ালার সাথে কথা",
  "next": {
    "title": "Doctor, Pharmacy & Hospital Visits",
    "id": "doctor-pharmacy"
  },
  "scene": "ঘর ভাড়ার আগে টাকা আর শর্ত পরিষ্কার জেনে নিন। আজ প্রশ্ন করা আর রসিদ চাওয়া শিখুন।",
  "hook": {
    "en": "Is water and electricity included?",
    "bn": "পানি আর বিদ্যুৎ কি ভাড়ার মধ্যে ধরা?"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "How much is the rent per month?",
      "bn": "মাসে ভাড়া কত?",
      "pr": "হাউ মাচ ইজ দ্য রেন্ট পার মান্থ?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Is water and electricity included?",
      "bn": "পানি আর বিদ্যুৎ কি ভাড়ার মধ্যে ধরা?",
      "pr": "ইজ ওয়াটার অ্যান্ড ইলেকট্রিসিটি ইনক্লুডেড?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can I see the room first?",
      "bn": "আগে ঘরটা দেখতে পারি?",
      "pr": "ক্যান আই সি দ্য রুম ফার্স্ট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "How much is the deposit? Is it refundable?",
      "bn": "জামানত কত? ফেরত পাব?",
      "pr": "হাউ মাচ ইজ দ্য ডিপজিট? ইজ ইট রিফান্ডেবল?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can I have a written agreement and a receipt?",
      "bn": "লিখিত চুক্তি আর রসিদ পেতে পারি?",
      "pr": "ক্যান আই হ্যাভ আ রিটন অ্যাগ্রিমেন্ট অ্যান্ড আ রিসিট?"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The air conditioner is not working. Can you fix it?",
      "bn": "এসি কাজ করছে না। ঠিক করে দেবেন?",
      "pr": "দ্য এয়ার কন্ডিশনার ইজ নট ওয়ার্কিং। ক্যান ইউ ফিক্স ইট?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Rent is due on the first of every month.",
      "bn": "ভাড়া প্রতি মাসের এক তারিখে দিতে হবে।",
      "pr": "রেন্ট ইজ ডিউ অন দ্য ফার্স্ট অব এভরি মান্থ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "You must give one month's notice.",
      "bn": "ছাড়তে হলে এক মাস আগে জানাতে হবে।",
      "pr": "ইউ মাস্ট গিভ ওয়ান মান্থস নোটিস।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "The deposit will be returned when you leave.",
      "bn": "ছাড়ার সময় জামানত ফেরত দেওয়া হবে।",
      "pr": "দ্য ডিপজিট উইল বি রিটার্নড হোয়েন ইউ লিভ।"
    }
  ],
  "traps": [
    {
      "title": "deposit, advance আর commission",
      "intro": "ঘর নেওয়ার সময় তিন রকম টাকা চাওয়া হয়। কোনটা ফেরত পাবেন, জেনে নিন।",
      "items": [
        {
          "en": "deposit",
          "note": "জামানত, সাধারণত ফেরতযোগ্য",
          "say": "deposit"
        },
        {
          "en": "advance",
          "note": "আগাম ভাড়া",
          "say": "advance"
        },
        {
          "en": "commission",
          "note": "দালালের একবারের টাকা, ফেরত নেই",
          "say": "commission"
        }
      ],
      "tip": "প্রতিটা টাকার আলাদা নাম আর রসিদ নিন। জিজ্ঞেস করুন: \"Is the deposit refundable?\" দুবাইতে কিছু এজেন্ট \"key money\" চায়। এটা আইনে নিয়ন্ত্রিত নয় বলে Gulf News লিখেছে, দেওয়ার আগে ভালো করে ভাবুন।"
    },
    {
      "title": "included আর excluding",
      "intro": "\"৪০০ ডলার ভাড়া\" শুনে খুশি হবেন না। বিদ্যুৎ-পানি আলাদা হলে মাসের খরচ বেড়ে যায়।",
      "items": [
        {
          "en": "included",
          "note": "ভাড়ার মধ্যে ধরা",
          "say": "included"
        },
        {
          "en": "excluding bills",
          "note": "বিল আলাদা",
          "say": "excluding bills"
        },
        {
          "en": "Is anything extra?",
          "note": "আলাদা কিছু আছে কি?",
          "say": "Is anything extra?"
        }
      ],
      "tip": "ভাড়া শোনার পরেই জিজ্ঞেস করুন: \"Is anything extra?\" পানি, বিদ্যুৎ, ইন্টারনেট, সব আলাদা করে।"
    },
    {
      "title": "টাকা দেওয়ার আগে দেখুন, পরে লিখিত নিন",
      "intro": "\"আগে টাকা দিন, ঘর আটকে রাখব\" শুনে তাড়াহুড়ো করবেন না।",
      "items": [
        {
          "en": "Can I see the room first?",
          "note": "আগে ঘর দেখতে পারি?",
          "say": "Can I see the room first?"
        },
        {
          "en": "Can I pay by bank transfer?",
          "note": "ব্যাংক ট্রান্সফারে দিতে পারি?",
          "say": "Can I pay by bank transfer?"
        },
        {
          "en": "Please write a receipt.",
          "note": "দয়া করে রসিদ লিখে দিন",
          "say": "Please write a receipt."
        }
      ],
      "tip": "ঘর না দেখে আর বাড়িওয়ালাকে না চিনে টাকা দেবেন না। রসিদে নাম, তারিখ, টাকার অঙ্ক আর কীসের টাকা লেখান।"
    }
  ],
  "listening": [
    {
      "say": "Rent is due on the first of every month.",
      "options": [
        {
          "t": "ভাড়া প্রতি মাসের এক তারিখে দিতে হবে",
          "ok": true
        },
        {
          "t": "ভাড়া প্রতি বছর একবার দিতে হবে",
          "ok": false
        },
        {
          "t": "ভাড়া এ মাসে লাগবে না",
          "ok": false
        }
      ],
      "why": "due = দেওয়ার তারিখ। first = ১ তারিখ। every month = প্রতি মাসে।"
    },
    {
      "say": "The rent is four hundred dollars, bills extra.",
      "options": [
        {
          "t": "ভাড়া চারশো ডলার, বিল আলাদা",
          "ok": true
        },
        {
          "t": "ভাড়া চারশো ডলার, বিল ধরা",
          "ok": false
        },
        {
          "t": "ভাড়া চল্লিশ ডলার, বিল আলাদা",
          "ok": false
        }
      ],
      "why": "bills extra = বিল আলাদা। four hundred = ৪০০, forty = ৪০।"
    },
    {
      "say": "You must give one month's notice.",
      "options": [
        {
          "t": "ছাড়তে হলে এক মাস আগে জানাতে হবে",
          "ok": true
        },
        {
          "t": "এক মাস ভাড়া লাগবে না",
          "ok": false
        },
        {
          "t": "এক মাসের জামানত ফেরত",
          "ok": false
        }
      ],
      "why": "notice = আগাম জানানো। চুক্তিতে কত মাস লেখা, দেখে নিন।"
    },
    {
      "say": "The deposit will be returned when you leave.",
      "options": [
        {
          "t": "ছাড়ার সময় জামানত ফেরত দেওয়া হবে",
          "ok": true
        },
        {
          "t": "জামানত ফেরত নেই",
          "ok": false
        },
        {
          "t": "জামানত আজ দিতে হবে",
          "ok": false
        }
      ],
      "why": "returned = ফেরত দেওয়া। leave = ছাড়া। এই কথা চুক্তিতে লিখে নিন।"
    }
  ],
  "typing": [
    {
      "ask": "জামানত কত ডলার? সংখ্যা লিখুন",
      "say": "The deposit is three hundred dollars.",
      "num": true,
      "answers": [
        "300"
      ],
      "show": "300",
      "why": "three hundred = ৩০০",
      "ph": "সংখ্যা লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে?",
      "en": "Is water and ___ included?",
      "answers": [
        "electricity"
      ],
      "show": "electricity",
      "why": "electricity = বিদ্যুৎ",
      "ph": "ইংরেজি শব্দ"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে?",
      "en": "How much is the ___ per month?",
      "answers": [
        "rent"
      ],
      "show": "rent",
      "why": "rent = ভাড়া",
      "ph": "ইংরেজি শব্দ"
    }
  ],
  "speak": [
    1,
    3,
    4
  ],
  "dialogue": [
    {
      "boss": "Room is good. Four hundred dollars. Pay deposit now, I keep the room for you.",
      "bn": "ঘর ভালো। চারশো ডলার। এখনই জামানত দিন, আমি ঘর আপনার জন্য রাখছি। (এজেন্ট তাড়া দিচ্ছে)",
      "choices": [
        {
          "stars": 3,
          "en": "Can I see the room first? And is the deposit refundable? I need a receipt, please.",
          "reply": "Okay, come tomorrow. I will write the receipt.",
          "replyBn": "ঠিক আছে, কাল আসুন। আমি রসিদ লিখে দেব।",
          "tip": "ঘর দেখা, ফেরতযোগ্য কি না আর রসিদ, তিনটাই বলেছেন। তাড়ায় পড়েননি।"
        },
        {
          "stars": 2,
          "en": "How much is the deposit?",
          "reply": "Four hundred dollars.",
          "replyBn": "চারশো ডলার।",
          "tip": "ভালো প্রশ্ন। ঘর দেখার কথা আর রসিদের কথাও বলুন।"
        },
        {
          "stars": 1,
          "en": "Okay, here is the money.",
          "reply": "Good, good.",
          "replyBn": "ভালো, ভালো।",
          "tip": "না দেখে, রসিদ ছাড়া টাকা দিলে ঠকার ঝুঁকি আছে।"
        }
      ]
    },
    {
      "boss": "Rent is due on the first. No late. Bills extra.",
      "bn": "ভাড়া এক তারিখে। দেরি চলবে না। বিল আলাদা। (বাড়িওয়ালা দ্রুত বলছেন)",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, what is extra? Can you write the amount, please?",
          "reply": "Water and electricity, about fifty dollars.",
          "replyBn": "পানি আর বিদ্যুৎ, প্রায় পঞ্চাশ ডলার।",
          "tip": "\"extra\" মানে কী, জিজ্ঞেস করেছেন আর লিখে দিতে বলেছেন। মাসের মোট খরচ জানা গেল।"
        },
        {
          "stars": 2,
          "en": "Okay, I understand.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "\"bills extra\" মানে কত, না জেনে রাজি হলে মাস শেষে চমক পাবেন।"
        },
        {
          "stars": 1,
          "en": "Yes, yes.",
          "reply": "Okay.",
          "replyBn": "ঠিক আছে।",
          "tip": "না বুঝে \"yes\" বলবেন না। প্রতিটা খরচ জিজ্ঞেস করে নিন।"
        }
      ]
    },
    {
      "boss": "Hello? What's the problem?",
      "bn": "হ্যালো? কী সমস্যা? (আপনার ঘরের এসি তিন দিন ধরে কাজ করছে না, আপনি বাড়িওয়ালাকে ফোন করেছেন)",
      "choices": [
        {
          "stars": 3,
          "en": "Hello. The air conditioner in my room is not working for three days. Can you fix it this week, please?",
          "reply": "Okay, I will send a man tomorrow.",
          "replyBn": "ঠিক আছে, কাল একজনকে পাঠাব।",
          "tip": "সমস্যা, কতদিন আর কবের মধ্যে চান, সবই বলেছেন। কথা ফোনে নোট করুন।"
        },
        {
          "stars": 2,
          "en": "AC is broken.",
          "reply": "Okay, okay.",
          "replyBn": "আচ্ছা, আচ্ছা।",
          "tip": "ঠিক আছে। কবের মধ্যে ঠিক চান, সেটা বলুন: \"Can you fix it this week?\""
        },
        {
          "stars": 1,
          "en": "Your room is very bad! Fix it now!",
          "reply": "Then leave my room.",
          "replyBn": "তাহলে আমার ঘর ছেড়ে দাও।",
          "tip": "রাগ করলে বাড়িওয়ালা বিগড়ে যান। ভদ্রভাবে সমস্যা আর সময় বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "ঘর না দেখে আর রসিদ না নিয়ে আগাম টাকা দেওয়া কি নিরাপদ?",
      "a": false,
      "why": "না। আগে ঘর দেখুন, তারপর টাকা দিয়ে রসিদ নিন।"
    },
    {
      "q": "\"bills extra\" মানে কি বিল ভাড়ার মধ্যে ধরা?",
      "a": false,
      "why": "না। bills extra = বিল আলাদা, মাসের খরচ বাড়বে।"
    },
    {
      "q": "\"Is the deposit refundable?\" মানে কি \"জামানত ফেরত পাব?\"",
      "a": true,
      "why": "ঠিক। জামানত সাধারণত ফেরতযোগ্য। চুক্তিতে লিখিয়ে নিন।"
    },
    {
      "q": "ঘরের সমস্যায় রেগে চিৎকার করা কি কাজের?",
      "a": false,
      "why": "না। শান্তভাবে বলুন: \"Can you fix it this week?\""
    },
    {
      "q": "ঘর ছাড়ার আগে \"notice\" দেওয়ার সময় চুক্তিতে দেখে নেওয়া কি ঠিক?",
      "a": true,
      "why": "ঠিক। notice = আগাম জানানো। চুক্তিতে কত মাস লেখা, জেনে রাখুন।"
    }
  ],
  "mission": {
    "title": "আজ বলুন",
    "intro": "আজ বাস্তবে অন্তত একবার এই বাক্যগুলোর একটা বলে দেখুন।",
    "items": [
      {
        "en": "Is water and electricity included?",
        "bn": "পানি আর বিদ্যুৎ কি ভাড়ার মধ্যে ধরা?"
      },
      {
        "en": "How much is the deposit? Is it refundable?",
        "bn": "জামানত কত? ফেরত পাব?"
      },
      {
        "en": "Can I have a written agreement and a receipt?",
        "bn": "লিখিত চুক্তি আর রসিদ পেতে পারি?"
      }
    ],
    "tip": "শেখা বাক্য বাস্তবে একবার বললেই মনে থাকে। সাধারণ সচেতনতার জন্য।"
  },
  "spot": [
    {
      "q": "কোন উত্তরটা সবচেয়ে ভুল?",
      "scene": "Room is good. Four hundred dollars. Pay deposit now, I keep the room for you. — ঘর ভালো। চারশো ডলার। এখনই জামানত দিন, আমি ঘর আপনার জন্য রাখছি। (এজেন্ট তাড়া দিচ্ছে)",
      "options": [
        {
          "t": "Okay, here is the money.",
          "ok": true
        },
        {
          "t": "Can I see the room first? And is the deposit refundable? I need a receipt, please.",
          "ok": false
        },
        {
          "t": "How much is the deposit?",
          "ok": false
        }
      ],
      "why": "না দেখে, রসিদ ছাড়া টাকা দিলে ঠকার ঝুঁকি আছে।"
    },
    {
      "q": "কোন উত্তরটা সবচেয়ে ভুল?",
      "scene": "Hello? What's the problem? — হ্যালো? কী সমস্যা? (আপনার ঘরের এসি তিন দিন ধরে কাজ করছে না, আপনি বাড়িওয়ালাকে ফোন করেছেন)",
      "options": [
        {
          "t": "Your room is very bad! Fix it now!",
          "ok": true
        },
        {
          "t": "Hello. The air conditioner in my room is not working for three days. Can you fix it this week, please?",
          "ok": false
        },
        {
          "t": "AC is broken.",
          "ok": false
        }
      ],
      "why": "রাগ করলে বাড়িওয়ালা বিগড়ে যান। ভদ্রভাবে সমস্যা আর সময় বলুন।"
    }
  ],
  "order": [
    {
      "ask": "ঘর ভাড়া নেবেন। কোন ক্রমে?",
      "steps": [
        {
          "en": "Ask: How much is the rent per month?",
          "bn": "জিজ্ঞেস করুন: মাসে ভাড়া কত?"
        },
        {
          "en": "Ask: Is water and electricity included?",
          "bn": "জিজ্ঞেস করুন: পানি-বিদ্যুৎ ধরা আছে?"
        },
        {
          "en": "Ask: Can I see the room first?",
          "bn": "জিজ্ঞেস করুন: আগে ঘর দেখতে পারি?"
        },
        {
          "en": "Ask: How much is the deposit?",
          "bn": "জিজ্ঞেস করুন: জামানত কত?"
        }
      ],
      "why": "ঘর না দেখে টাকা দেবেন না।"
    },
    {
      "ask": "টাকা দেওয়ার সময়। কোন ক্রমে?",
      "steps": [
        {
          "en": "Ask for a written agreement",
          "bn": "লিখিত চুক্তি চান"
        },
        {
          "en": "Read it carefully",
          "bn": "মন দিয়ে পড়ুন"
        },
        {
          "en": "Pay the deposit",
          "bn": "জামানত দিন"
        },
        {
          "en": "Take a receipt",
          "bn": "রসিদ নিন"
        }
      ],
      "why": "লিখিত চুক্তি আর রসিদ ছাড়া জামানত দেবেন না।"
    }
  ]
};
