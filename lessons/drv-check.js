window.LESSON = {
  "id": "drv-check",
  "type": "A",
  "build": true,
  "game": true,
  "match": [
    2,
    3,
    4,
    6,
    9
  ],
  "ranks": [
    "নতুন ড্রাইভার",
    "দক্ষ ড্রাইভার",
    "ভরসার ড্রাইভার"
  ],
  "who": "ড্রাইভার",
  "title": "Vehicle Check & Start of Day",
  "titleBn": "গাড়ি চেক ও দিন শুরু",
  "scene": "গাড়ি নিয়ে বের হওয়ার আগে ২ মিনিটের চেক বড় বিপদ থেকে বাঁচায়। সমস্যা পেলে বসকে ইংরেজিতে জানাতে শিখুন।",
  "hook": {
    "en": "Tyres, lights, brakes. All good.",
    "bn": "টায়ার, লাইট, ব্রেক। সব ঠিক আছে।"
  },
  "phrases": [
    {
      "tag": "আপনি বলবেন",
      "en": "Good morning, sir. I am ready.",
      "bn": "সুপ্রভাত স্যার। আমি তৈরি।",
      "pr": "গুড মর্নিং, স্যার। আই অ্যাম রেডি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "I will check the car first.",
      "bn": "আমি আগে গাড়িটা চেক করব।",
      "pr": "আই উইল চেক দ্য কার ফার্স্ট।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The tyre pressure is low.",
      "bn": "টায়ারে হাওয়া কম।",
      "pr": "দ্য টায়ার প্রেশার ইজ লো।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The brake light is not working.",
      "bn": "ব্রেক লাইট জ্বলছে না।",
      "pr": "দ্য ব্রেক লাইট ইজ নট ওয়ার্কিং।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "The fuel tank is almost empty.",
      "bn": "তেলের ট্যাংক প্রায় খালি।",
      "pr": "দ্য ফুয়েল ট্যাংক ইজ অলমোস্ট এম্পটি।"
    },
    {
      "tag": "আপনি বলবেন",
      "en": "Please fix it before the trip.",
      "bn": "ট্রিপের আগে ঠিক করে দিন।",
      "pr": "প্লিজ ফিক্স ইট বিফোর দ্য ট্রিপ।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Check the oil and the water.",
      "bn": "তেল আর পানি দেখো।",
      "pr": "চেক দ্য অয়েল অ্যান্ড দ্য ওয়াটার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Take the car for service tomorrow.",
      "bn": "কাল গাড়ি সার্ভিসে নিয়ে যাও।",
      "pr": "টেক দ্য কার ফর সার্ভিস টুমরো।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Keep the car papers inside the car.",
      "bn": "গাড়ির কাগজ গাড়িতে রাখো।",
      "pr": "কিপ দ্য কার পেপারস ইনসাইড দ্য কার।"
    },
    {
      "tag": "বুঝে নিন",
      "en": "Do not drive if the brakes are weak.",
      "bn": "ব্রেক দুর্বল হলে চালাবে না।",
      "pr": "ডু নট ড্রাইভ ইফ দ্য ব্রেকস আর উইক।"
    }
  ],
  "traps": [
    {
      "title": "Brake, Break, Brick",
      "intro": "তিনটাই প্রায় এক শোনায়।",
      "items": [
        {
          "en": "Brake",
          "note": "গাড়ির ব্রেক",
          "say": "Brake"
        },
        {
          "en": "Break",
          "note": "ভাঙা, বা বিরতি",
          "say": "Break"
        },
        {
          "en": "Brick",
          "note": "ইট",
          "say": "Brick"
        }
      ],
      "tip": "\"The brake is weak\" মানে ব্রেক দুর্বল। \"Break\" লিখলে মানে বদলে যায়।"
    },
    {
      "title": "Light, Right, Late",
      "intro": "L আর R গুলিয়ে ফেলা সহজ।",
      "items": [
        {
          "en": "Light",
          "note": "আলো",
          "say": "Light"
        },
        {
          "en": "Right",
          "note": "ডান, বা ঠিক",
          "say": "Right"
        },
        {
          "en": "Late",
          "note": "দেরি",
          "say": "Late"
        }
      ],
      "tip": "\"The light is not working\" মানে আলো জ্বলছে না।"
    },
    {
      "title": "Full, Fuel, Fill",
      "intro": "শুনতে কাছাকাছি।",
      "items": [
        {
          "en": "Full",
          "note": "পূর্ণ",
          "say": "Full"
        },
        {
          "en": "Fuel",
          "note": "জ্বালানি, তেল",
          "say": "Fuel"
        },
        {
          "en": "Fill",
          "note": "ভরা",
          "say": "Fill"
        }
      ],
      "tip": "\"Fill the fuel tank\" মানে ট্যাংকে তেল ভরুন।"
    }
  ],
  "listening": [
    {
      "say": "Check the oil and the water.",
      "options": [
        {
          "t": "তেল আর পানি দেখো",
          "ok": true
        },
        {
          "t": "শুধু গাড়ি ধোও",
          "ok": false
        },
        {
          "t": "বাড়ি যাও",
          "ok": false
        }
      ],
      "why": "oil মানে তেল, water মানে পানি। check মানে দেখা।"
    },
    {
      "say": "Take the car for service tomorrow.",
      "options": [
        {
          "t": "কাল গাড়ি সার্ভিসে নিয়ে যাও",
          "ok": true
        },
        {
          "t": "আজ গাড়ি বিক্রি করো",
          "ok": false
        },
        {
          "t": "গাড়ি রেখে দাও",
          "ok": false
        }
      ],
      "why": "service মানে মেরামত বা রক্ষণাবেক্ষণ। tomorrow মানে কাল।"
    },
    {
      "say": "Keep the car papers inside the car.",
      "options": [
        {
          "t": "গাড়ির কাগজ গাড়িতে রাখো",
          "ok": true
        },
        {
          "t": "কাগজ ফেলে দাও",
          "ok": false
        },
        {
          "t": "কাগজ বাড়িতে রাখো",
          "ok": false
        }
      ],
      "why": "papers মানে কাগজপত্র। inside মানে ভেতরে।"
    },
    {
      "say": "Do not drive if the brakes are weak.",
      "options": [
        {
          "t": "ব্রেক দুর্বল হলে চালাবে না",
          "ok": true
        },
        {
          "t": "ব্রেক দুর্বল হলেও চালাও",
          "ok": false
        },
        {
          "t": "জোরে চালাও",
          "ok": false
        }
      ],
      "why": "do not মানে করবে না। weak মানে দুর্বল।"
    }
  ],
  "typing": [
    {
      "ask": "Write in English: \"টায়ার\" (ইংরেজিতে লিখুন)",
      "answers": [
        "tyre",
        "tire"
      ],
      "show": "Tyre",
      "why": "Tyre (বা Tire) = টায়ার। এটা গাড়ির চাকার রাবার।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "Listen, then write what you hear (শুনুন, তারপর যা শুনলেন লিখুন)",
      "say": "The brake light is not working.",
      "answers": [
        "the brake light is not working"
      ],
      "show": "The brake light is not working.",
      "why": "brake = ব্রেক। light = আলো। সমস্যা হলে এভাবে জানান।",
      "ph": "Type here · এখানে লিখুন"
    },
    {
      "ask": "ফাঁকা ঘরে কী বসবে? Fill in the blank",
      "en": "Check the oil and the ___.",
      "answers": [
        "water"
      ],
      "show": "water",
      "why": "water = পানি। Check the oil and the water.",
      "ph": "Type here · এখানে লিখুন"
    }
  ],
  "order": [
    {
      "ask": "সকালে গাড়ি নেওয়ার আগে কোন ক্রমে দেখবেন?",
      "steps": [
        {
          "en": "Walk around the car",
          "bn": "গাড়ির চারপাশ ঘুরে দেখুন"
        },
        {
          "en": "Check tyres and lights",
          "bn": "টায়ার আর লাইট দেখুন"
        },
        {
          "en": "Check oil, water and fuel",
          "bn": "তেল, পানি আর জ্বালানি দেখুন"
        },
        {
          "en": "Tell the boss about problems",
          "bn": "সমস্যা থাকলে বসকে জানান"
        }
      ],
      "why": "নিয়মিত চেকের তালিকায় টায়ার, লাইট, ব্রেক, তেল ও পানি থাকে। সমস্যা পেলে ট্রিপের আগে জানান।"
    },
    {
      "ask": "ব্রেক লাইট জ্বলছে না। কী করবেন?",
      "steps": [
        {
          "en": "Do not start the trip",
          "bn": "ট্রিপ শুরু করবেন না"
        },
        {
          "en": "Tell the boss: The brake light is not working",
          "bn": "বলুন: ব্রেক লাইট জ্বলছে না"
        },
        {
          "en": "Ask: Please fix it",
          "bn": "বলুন: ঠিক করে দিন"
        },
        {
          "en": "Start after it is fixed",
          "bn": "ঠিক হলে তারপর শুরু করুন"
        }
      ],
      "why": "ঠিক না করে বের হলে পেছনের গাড়ি আপনার ব্রেক বুঝবে না। আগে সারান।"
    }
  ],
  "spot": [
    {
      "q": "কোনটা ভুল?",
      "scene": "টায়ারে হাওয়া কম দেখছেন।",
      "options": [
        {
          "t": "I start the trip anyway. (তবুও ট্রিপ শুরু করি)",
          "ok": true
        },
        {
          "t": "I tell the boss. (বসকে বলি)",
          "ok": false
        },
        {
          "t": "I ask to fix it. (ঠিক করতে বলি)",
          "ok": false
        }
      ],
      "why": "কম হাওয়ার টায়ার রাস্তায় বিপদ ঘটাতে পারে। আগে ঠিক করুন।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "ব্রেক দুর্বল লাগছে।",
      "options": [
        {
          "t": "I drive slowly and say nothing. (চুপ করে ধীরে চালাই)",
          "ok": true
        },
        {
          "t": "I say: The brakes are weak. (ব্রেক দুর্বল বলি)",
          "ok": false
        },
        {
          "t": "I do not drive until it is fixed. (ঠিক না হওয়া পর্যন্ত চালাই না)",
          "ok": false
        }
      ],
      "why": "দুর্বল ব্রেক নিয়ে চালানো নিজের ও যাত্রীর ঝুঁকি। বসকে জানান।"
    },
    {
      "q": "কোনটা ভুল?",
      "scene": "গাড়ির কাগজ কোথায় রাখবেন?",
      "options": [
        {
          "t": "I leave the papers at home. (কাগজ বাড়িতে রাখি)",
          "ok": true
        },
        {
          "t": "I keep them inside the car. (গাড়িতে রাখি)",
          "ok": false
        },
        {
          "t": "I ask the boss where they are. (বসকে জিজ্ঞেস করি)",
          "ok": false
        }
      ],
      "why": "পুলিশ চাইলে কাগজ হাতের কাছে থাকা দরকার।"
    }
  ],
  "speak": [
    1,
    3,
    5
  ],
  "dialogue": [
    {
      "boss": "Is the car ready?",
      "bn": "গাড়ি কি তৈরি?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. I checked the tyres, lights and brakes.",
          "reply": "Good. Let's go.",
          "replyBn": "ভালো। চলো।",
          "tip": "দারুণ! কী কী দেখেছেন তা বললেন।"
        },
        {
          "stars": 2,
          "en": "I think so.",
          "reply": "Please check again.",
          "replyBn": "আবার দেখো।",
          "tip": "\"I think\" নয়। দেখে নিশ্চিত হয়ে বলুন।"
        },
        {
          "stars": 1,
          "en": "I did not look.",
          "reply": "Go and check now.",
          "replyBn": "এখনই গিয়ে দেখো।",
          "tip": "না দেখে বের হবেন না।"
        }
      ]
    },
    {
      "boss": "Any problem with the car?",
      "bn": "গাড়িতে কোনো সমস্যা?",
      "choices": [
        {
          "stars": 3,
          "en": "Yes, sir. The brake light is not working. Please fix it.",
          "reply": "Okay. I will call the garage.",
          "replyBn": "ঠিক আছে। আমি গ্যারেজে ফোন করছি।",
          "tip": "দারুণ! সমস্যা আর অনুরোধ, দুটোই বলেছেন।"
        },
        {
          "stars": 2,
          "en": "A small problem.",
          "reply": "What problem?",
          "replyBn": "কী সমস্যা?",
          "tip": "\"Small problem\" না বলে কোন সমস্যা সেটা বলুন।"
        },
        {
          "stars": 1,
          "en": "No problem.",
          "reply": "Are you sure?",
          "replyBn": "নিশ্চিত?",
          "tip": "সমস্যা চেপে গেলে পরে দায় আপনার ওপর আসে।"
        }
      ]
    },
    {
      "boss": "The fuel is low. What will you do?",
      "bn": "তেল কম। কী করবে?",
      "choices": [
        {
          "stars": 3,
          "en": "I will fill the tank at the next petrol station.",
          "reply": "Good. Take the card.",
          "replyBn": "ভালো। কার্ডটা নাও।",
          "tip": "দারুণ! সমাধান বললেন।"
        },
        {
          "stars": 2,
          "en": "Maybe we can go.",
          "reply": "No. Fill it first.",
          "replyBn": "না। আগে ভরো।",
          "tip": "\"Maybe\" নয়। তেল ভরে বের হওয়াই নিরাপদ।"
        },
        {
          "stars": 1,
          "en": "It is not my work.",
          "reply": "It is your work. Go.",
          "replyBn": "এটা তোমার কাজ। যাও।",
          "tip": "নিজের গাড়ির তেল দেখাও ড্রাইভারের দায়িত্ব।"
        }
      ]
    },
    {
      "boss": "When will you take the car for service?",
      "bn": "গাড়ি সার্ভিসে কবে নেবে?",
      "choices": [
        {
          "stars": 3,
          "en": "Tomorrow morning, sir. I will tell you the time.",
          "reply": "Okay. Thank you.",
          "replyBn": "ঠিক আছে। ধন্যবাদ।",
          "tip": "দারুণ! সময় ঠিক করে জানালেন।"
        },
        {
          "stars": 2,
          "en": "Maybe.",
          "reply": "Please give me a time.",
          "replyBn": "একটা সময় বলো।",
          "tip": "\"Maybe\" দিয়ে কাজ হয় না। সময় বলুন।"
        },
        {
          "stars": 1,
          "en": "I don't know.",
          "reply": "Ask the garage.",
          "replyBn": "গ্যারেজকে জিজ্ঞেস করো।",
          "tip": "না জানলে জেনে বলুন।"
        }
      ]
    }
  ],
  "quiz": [
    {
      "q": "গাড়ি নিয়ে বের হওয়ার আগে টায়ার, লাইট আর ব্রেক দেখা উচিত।",
      "a": true,
      "why": "নিয়মিত প্রি-ট্রিপ চেকলিস্টে ইঞ্জিন, ব্রেক, টায়ার, লাইট, তেল ও পানি থাকে।"
    },
    {
      "q": "ব্রেক দুর্বল হলেও আস্তে চালালে কোনো সমস্যা নেই।",
      "a": false,
      "why": "দুর্বল ব্রেক নিয়ে চালানো ঝুঁকির। আগে বসকে জানান।"
    },
    {
      "q": "\"Brake\" মানে গাড়ির ব্রেক।",
      "a": true,
      "why": "Brake = ব্রেক। Break = ভাঙা বা বিরতি।"
    },
    {
      "q": "সমস্যা পেলে চুপ থাকাই ভালো।",
      "a": false,
      "why": "সমস্যা পেলে ট্রিপের আগে বসকে জানান।"
    },
    {
      "q": "\"Fuel\" মানে জ্বালানি বা তেল।",
      "a": true,
      "why": "Fuel = জ্বালানি। Full = পূর্ণ।"
    }
  ],
  "mission": {
    "title": "আজ কাজে বলুন",
    "intro": "আজ কাজে অন্তত একবার এই তিনটি বাক্যের একটা ব্যবহার করুন।",
    "items": [
      {
        "en": "The brake light is not working.",
        "bn": "ব্রেক লাইট জ্বলছে না।"
      },
      {
        "en": "I will check the car first.",
        "bn": "আমি আগে গাড়িটা চেক করব।"
      },
      {
        "en": "Please fix it before the trip.",
        "bn": "ট্রিপের আগে ঠিক করে দিন।"
      }
    ],
    "tip": "সাধারণ সচেতনতার জন্য। আপনার কোম্পানি ও দেশের নিয়ম সবার আগে।"
  },
  "next": {
    "title": "Trip Orders & Addresses",
    "id": "drv-orders"
  }
};
