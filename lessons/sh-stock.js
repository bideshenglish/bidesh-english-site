window.LESSON = {
  "id": "sh-stock",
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
    "নতুন সেলসম্যান",
    "দক্ষ সেলসম্যান",
    "ভরসার সেলসম্যান"
  ],
  "who": "সেলসম্যান / ক্যাশিয়ার / শপ অ্যাসিস্ট্যান্ট",
  "title": "Stock, Shelves, Displays & Inventory",
  "titleBn": "স্টক, তাক, সাজানো ও ইনভেন্টরি",
  "scene": "O*NET: মজুত গোনা, নতুন স্টক চাওয়া, পণ্য সাজানো, দাম লাগানো, তাক-কাউন্টার পরিষ্কার, বিশেষ অর্ডার।",
  "hook": {
    "en": "We are out of stock. I will order more.",
    "bn": "স্টক শেষ। আমি আরও অর্ডার করব।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "This item is out of stock.",
      "bn": "এই পণ্য স্টকে নেই।",
      "pr": "দিস আইটেম ইজ আউট অব স্টক।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "We need more stock.",
      "bn": "আমাদের আরও স্টক লাগবে।",
      "pr": "উই নিড মোর স্টক।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will fill the shelf.",
      "bn": "আমি তাক ভরব।",
      "pr": "আই উইল ফিল দ্য শেলফ।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The price tag is missing.",
      "bn": "দামের ট্যাগ নেই।",
      "pr": "দ্য প্রাইস ট্যাগ ইজ মিসিং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "This one is expired.",
      "bn": "এটার মেয়াদ শেষ।",
      "pr": "দিস ওয়ান ইজ এক্সপায়ার্ড।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Can I place a special order?",
      "bn": "আমি কি বিশেষ অর্ডার দিতে পারি?",
      "pr": "ক্যান আই প্লেস আ স্পেশাল অর্ডার?"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Put the new stock at the back.",
      "bn": "নতুন স্টক পিছনে রাখো।",
      "pr": "পুট দ্য নিউ স্টক অ্যাট দ্য ব্যাক।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Count the boxes and write the number.",
      "bn": "বাক্স গুনে সংখ্যা লেখো।",
      "pr": "কাউন্ট দ্য বক্সেস অ্যান্ড রাইট দ্য নাম্বার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Check the date on every item.",
      "bn": "প্রতিটা পণ্যের তারিখ দেখো।",
      "pr": "চেক দ্য ডেট অন এভরি আইটেম।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Wipe the shelf and the counter.",
      "bn": "তাক ও কাউন্টার মোছো।",
      "pr": "ওয়াইপ দ্য শেলফ অ্যান্ড দ্য কাউন্টার।"
    }
  ],
  "traps": [
    {
      "title": "Stock, Stop, Stick",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Stock",
          "note": "মজুত মাল",
          "say": "Stock"
        },
        {
          "en": "Stop",
          "note": "থামা",
          "say": "Stop"
        },
        {
          "en": "Stick",
          "note": "লাঠি",
          "say": "Stick"
        }
      ],
      "tip": "\"stock\" মানে মজুত মাল।"
    },
    {
      "title": "Expired, Expert, Explain",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Expired",
          "note": "মেয়াদ শেষ",
          "say": "Expired"
        },
        {
          "en": "Expert",
          "note": "দক্ষ",
          "say": "Expert"
        },
        {
          "en": "Explain",
          "note": "বোঝানো",
          "say": "Explain"
        }
      ],
      "tip": "\"expired\" মানে মেয়াদ শেষ।"
    },
    {
      "title": "Display, Dismiss, Disgust",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Display",
          "note": "সাজিয়ে দেখানো",
          "say": "Display"
        },
        {
          "en": "Dismiss",
          "note": "বরখাস্ত",
          "say": "Dismiss"
        },
        {
          "en": "Disgust",
          "note": "ঘৃণা",
          "say": "Disgust"
        }
      ],
      "tip": "\"a display\" মানে সাজানো প্রদর্শনী।"
    }
  ],
  "listening": [
    {
      "say": "Put the new stock at the back.",
      "options": [
        {
          "t": "নতুন স্টক পিছনে রাখো",
          "ok": true
        },
        {
          "t": "নতুন স্টক সামনে ফেলো",
          "ok": false
        },
        {
          "t": "স্টক ফেলে দাও",
          "ok": false
        }
      ],
      "why": "back মানে পিছনে।"
    },
    {
      "say": "Count the boxes and write the number.",
      "options": [
        {
          "t": "বাক্স গুনে সংখ্যা লেখো",
          "ok": true
        },
        {
          "t": "বাক্স ফেলো",
          "ok": false
        },
        {
          "t": "সংখ্যা মুছো",
          "ok": false
        }
      ],
      "why": "count মানে গোনা।"
    },
    {
      "say": "Check the date on every item.",
      "options": [
        {
          "t": "প্রতিটা পণ্যের তারিখ দেখো",
          "ok": true
        },
        {
          "t": "তারিখ ছিঁড়ে ফেলো",
          "ok": false
        },
        {
          "t": "তারিখ বদলাও",
          "ok": false
        }
      ],
      "why": "date মানে তারিখ।"
    },
    {
      "say": "Wipe the shelf and the counter.",
      "options": [
        {
          "t": "তাক ও কাউন্টার মোছো",
          "ok": true
        },
        {
          "t": "তাক ভাঙো",
          "ok": false
        },
        {
          "t": "কাউন্টার ফেলো",
          "ok": false
        }
      ],
      "why": "wipe মানে মোছা।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"মজুত\" (ইংরেজিতে লিখুন)",
      "answers": [
        "stock"
      ],
      "show": "Stock",
      "why": "Stock = মজুত মাল।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "This item is out of stock.",
      "answers": [
        "this item is out of stock"
      ],
      "show": "This item is out of stock.",
      "why": "out of stock = স্টক শেষ।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Check the ___ on every item.",
      "answers": [
        "date"
      ],
      "show": "date",
      "why": "date = তারিখ।",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "নতুন মাল এলে কোন ক্রমে?",
      "steps": [
        {
          "en": "Count the boxes",
          "bn": "বাক্স গুনুন"
        },
        {
          "en": "Check the date",
          "bn": "তারিখ দেখুন"
        },
        {
          "en": "Put the new stock at the back",
          "bn": "নতুন মাল পিছনে রাখুন"
        },
        {
          "en": "Write the number",
          "bn": "সংখ্যা লিখুন"
        }
      ],
      "why": "O*NET: ইনভেন্টরি রাখা।"
    },
    {
      "ask": "মেয়াদ শেষ পণ্য পেলেন। কী করবেন?",
      "steps": [
        {
          "en": "Take it off the shelf",
          "bn": "তাক থেকে সরান"
        },
        {
          "en": "Tell the manager",
          "bn": "ম্যানেজারকে জানান"
        },
        {
          "en": "Do not sell it",
          "bn": "বিক্রি করবেন না"
        },
        {
          "en": "Write it down",
          "bn": "লিখে রাখুন"
        }
      ],
      "why": "মেয়াদোত্তীর্ণ বিক্রি ঠিক নয়।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "মেয়াদ শেষ পণ্য তাকে আছে।",
      "options": [
        {
          "t": "I sell it. (বিক্রি করি)",
          "ok": true
        },
        {
          "t": "I take it off. (সরাই)",
          "ok": false
        },
        {
          "t": "I tell the manager. (জানাই)",
          "ok": false
        }
      ],
      "why": "মেয়াদোত্তীর্ণ পণ্য ক্ষতি করে।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "নতুন মাল সামনে রাখলেন, পুরনো পিছনে।",
      "options": [
        {
          "t": "I leave it. (রেখে দিই)",
          "ok": true
        },
        {
          "t": "I put new at the back. (নতুন পিছনে রাখি)",
          "ok": false
        },
        {
          "t": "I ask. (জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "পুরনো আগে বিক্রি হওয়া উচিত।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "দামের ট্যাগ নেই।",
      "options": [
        {
          "t": "I guess. (আন্দাজ করি)",
          "ok": true
        },
        {
          "t": "I mark it. (দাম লাগাই)",
          "ok": false
        },
        {
          "t": "I ask the manager. (ম্যানেজারকে জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "O*NET: দাম লাগানো কাজের অংশ।"
    }
  ],
  "speak": [
    0,
    3,
    4
  ],
  "dialogue": [
    {
      "boss": "Do you have more of this?",
      "bn": "এটার আর আছে?",
      "choices": [
        {
          "stars": 3,
          "en": "Sorry, sir. It is out of stock. I can place a special order.",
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
      "boss": "Fill that shelf.",
      "bn": "ওই তাক ভরো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will check the dates first.",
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
      "boss": "Count the boxes.",
      "bn": "বাক্স গোনো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. There are twelve boxes.",
          "reply": "Good.",
          "replyBn": "ভালো।",
          "tip": "দারুণ!"
        },
        {
          "stars": 2,
          "en": "Many.",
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
      "boss": "Wipe the counter.",
      "bn": "কাউন্টার মোছো।",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I will do it now.",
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
    }
  ],
  "quiz": [
    {
      "q": "মেয়াদ শেষ পণ্য বিক্রি করা ঠিক।",
      "a": false,
      "why": "সরান।"
    },
    {
      "q": "\"Stock\" মানে মজুত মাল।",
      "a": true,
      "why": "stock।"
    },
    {
      "q": "O*NET: ইনভেন্টরি রাখা ও স্টক চাওয়া সেলসপার্সনের কাজ।",
      "a": true,
      "why": "সূত্র: O*NET।"
    },
    {
      "q": "প্রতিটা পণ্যের তারিখ দেখা ভালো।",
      "a": true,
      "why": "নিরাপদ বিক্রি।"
    },
    {
      "q": "দাম ছাড়া পণ্য তাকে রাখা ঠিক।",
      "a": false,
      "why": "দাম লাগান।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "This item is out of stock.",
        "bn": "এই পণ্য স্টকে নেই।"
      },
      {
        "en": "The price tag is missing.",
        "bn": "দামের ট্যাগ নেই।"
      },
      {
        "en": "This one is expired.",
        "bn": "এটার মেয়াদ শেষ।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার সাইটের নিয়ম, প্রশিক্ষণ ও ফোরম্যানের নির্দেশ সবার আগে।"
  },
  "next": {
    "title": "Security, Theft & Staying Safe",
    "id": "sh-theft"
  }
};
