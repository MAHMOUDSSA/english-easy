/* محتوى التطبيق: المستويات، اختبار تحديد المستوى، والدروس */
window.APP_DATA = {
  levels: [
    { id: "A1", ar: "مبتدئ", en: "Beginner", desc: "كلمات وجمل قصيرة تحتاجها كل يوم في الشغل." },
    { id: "A2", ar: "أساسي", en: "Elementary", desc: "تعليمات الشغل، الفحص، والاتصال بالراديو." },
    { id: "B1", ar: "متوسط", en: "Intermediate", desc: "تتكلم وتشرح مشكلة وتتفق مع الفريق." }
  ],

  placement: [
    { level: "A1", q: "إيه معنى: Good morning", options: ["صباح الخير", "تصبح على خير", "إلى اللقاء", "شكراً"], answer: 0 },
    { level: "A1", q: "كمّل: My name ___ Mahmoud.", options: ["is", "are", "am", "be"], answer: 0 },
    { level: "A1", q: "إزاي تقول: أنا بشتغل في المطار", options: ["I work at the airport.", "I working airport.", "I am work in airport.", "My work the airport."], answer: 0 },
    { level: "A1", q: "إيه معنى: The chocks are under the wheel", options: ["كتل تثبيت العجل تحت العجلة", "العجلة تحت القاطرة", "المعدة واقفة في الجراج", "العجلة عايزة كاوتش"], answer: 0 },
    { level: "A1", q: "كمّل: ___ me, can you help me?", options: ["Excuse", "Sorry", "Please", "Thanks"], answer: 0 },

    { level: "A2", q: "كمّل: I have ___ the equipment already.", options: ["inspected", "inspect", "inspecting", "inspection"], answer: 0 },
    { level: "A2", q: "إيه معنى: There is an oil leak under the tractor", options: ["في تسريب زيت تحت القاطرة", "القاطرة فيها زيت زيادة", "الزيت بيتبدل في القاطرة", "القاطرة واقفة في الزيت"], answer: 0 },
    { level: "A2", q: "إيه أنسب جملة في الراديو لما مش سامع؟", options: ["Say again, please.", "Thank you very much.", "Where is the gate?", "I am fine."], answer: 0 },
    { level: "A2", q: "كمّل: Switch ___ the engine before you connect the cable.", options: ["off", "on", "up", "in"], answer: 0 },
    { level: "A2", q: "إيه معنى: The belt loader is out of service", options: ["سير التحميل خارج الخدمة", "سير التحميل جاهز للشغل", "سير التحميل تحت الصيانة من امبارح", "سير التحميل بيشتغل بالكهربا"], answer: 0 },

    { level: "B1", q: "كمّل: We are ten minutes ___ schedule.", options: ["behind", "under", "after", "late"], answer: 0 },
    { level: "B1", q: "إيه معنى: The problem is intermittent", options: ["المشكلة بتحصل ساعات وبتروح", "المشكلة مستمرة كل يوم", "المشكلة خلصت خالص", "المشكلة في الكهربا بس"], answer: 0 },
    { level: "B1", q: "إزاي تعتذر بأدب عن غلط حصل؟", options: ["I am sorry for the mistake. It won't happen again.", "It is not my mistake.", "You made the mistake.", "No problem, forget it."], answer: 0 },
    { level: "B1", q: "كمّل: Let me check with the supervisor and ___ you back.", options: ["call", "calling", "called", "calls"], answer: 0 },
    { level: "B1", q: "إيه معنى: The engine starts but it cuts out after a few seconds", options: ["الموتور بيدور وبعد ثواني بيطفي", "الموتور مش بيدور خالص", "الموتور بيدور عالي أوي", "الموتور بيحتاج زيت"], answer: 0 }
  ],

  lessons: [
    {
      id: "a1-1", level: "A1", title: "التحية والتعريف بنفسك", sub: "Greetings",
      goal: "تسلّم على أي حد وتعرفه بنفسك في نص دقيقة.",
      vocab: [
        { en: "Hello", ar: "أهلاً", say: "هَلّو" },
        { en: "Good morning", ar: "صباح الخير", say: "جود مورننج" },
        { en: "My name is", ar: "اسمي", say: "ماي نيم إز" },
        { en: "Nice to meet you", ar: "تشرّفت بمعرفتك", say: "نايس تو ميت يو" },
        { en: "How are you?", ar: "إزيك؟", say: "هاو آر يو" },
        { en: "Thank you", ar: "شكراً", say: "ثانك يو" },
        { en: "You are welcome", ar: "العفو", say: "يو آر ويلكم" }
      ],
      sentences: [
        { en: "Hello, my name is Mahmoud.", ar: "أهلاً، اسمي محمود." },
        { en: "Good morning, how are you?", ar: "صباح الخير، إزيك؟" },
        { en: "I work at the airport.", ar: "أنا بشتغل في المطار." },
        { en: "Nice to meet you too.", ar: "تشرّفت بمعرفتك أنا كمان." },
        { en: "Thank you very much.", ar: "شكراً جزيلاً." }
      ],
      dialogue: {
        title: "أول ما تقابل زميل جديد",
        lines: [
          { who: "A", en: "Good morning. My name is Ahmed.", ar: "صباح الخير. اسمي أحمد." },
          { who: "B", en: "Good morning. I am Mahmoud. Nice to meet you.", ar: "صباح الخير. أنا محمود. تشرّفت." },
          { who: "A", en: "Nice to meet you too. How are you today?", ar: "تشرّفت أنا كمان. إزيك النهاردة؟" },
          { who: "B", en: "I am fine, thank you. And you?", ar: "أنا بخير، شكراً. وانت؟" }
        ]
      },
      quiz: [
        { type: "mean", q: "إيه معنى: Nice to meet you", options: ["تشرّفت بمعرفتك", "إلى اللقاء", "إزيك", "العفو"], answer: 0, explain: "بتقولها أول مرة تقابل حد." },
        { type: "fill", q: "كمّل: My name ___ Mahmoud.", options: ["is", "are", "am", "be"], answer: 0, explain: "مع name بنستخدم is." },
        { type: "listen", audio: "Good morning, how are you?", q: "اسمع واختار اللي سمعته", options: ["Good morning, how are you?", "Good night, where are you?", "Good morning, how old are you?", "Good evening, how are you?"], answer: 0, explain: "صباح الخير، إزيك؟" },
        { type: "mean", q: "إيه معنى: You are welcome", options: ["العفو", "أهلاً بيك", "شكراً", "مع السلامة"], answer: 0, explain: "بنرد بيها على Thank you." }
      ]
    },
    {
      id: "a1-2", level: "A1", title: "الأرقام والوقت", sub: "Numbers and time",
      goal: "تقول الساعة ومواعيد الشفت من غير ما تحتار.",
      vocab: [
        { en: "Shift", ar: "شفت / نوبة", say: "شِفت" },
        { en: "Hour", ar: "ساعة", say: "آور" },
        { en: "Minute", ar: "دقيقة", say: "مينِت" },
        { en: "Half past", ar: "والنص", say: "هاف باست" },
        { en: "Quarter", ar: "ربع", say: "كوارتر" },
        { en: "Early", ar: "بدري", say: "إيرلي" },
        { en: "Late", ar: "متأخر", say: "ليت" }
      ],
      sentences: [
        { en: "My shift starts at seven.", ar: "شفتي بيبدأ الساعة سبعة." },
        { en: "It is half past six now.", ar: "دلوقتي ستة والنص." },
        { en: "I finish at three in the afternoon.", ar: "أنا بخلص الساعة ثلاثة بعد الظهر." },
        { en: "The flight is late by twenty minutes.", ar: "الرحلة متأخرة عشرين دقيقة." },
        { en: "Please wait five minutes.", ar: "استنى خمس دقايق لو سمحت." }
      ],
      dialogue: {
        title: "موعد الشفت",
        lines: [
          { who: "A", en: "What time does your shift start?", ar: "شفتك بيبدأ الساعة كام؟" },
          { who: "B", en: "At seven in the morning.", ar: "الساعة سبعة الصبح." },
          { who: "A", en: "And what time do you finish?", ar: "وبتخلص الساعة كام؟" },
          { who: "B", en: "At three. Today I will finish late.", ar: "الساعة ثلاثة. النهاردة هخلص متأخر." }
        ]
      },
      quiz: [
        { type: "mean", q: "إيه معنى: It is half past six", options: ["دلوقتي ستة والنص", "دلوقتي ستة وربع", "دلوقتي ستة إلا ربع", "دلوقتي سبعة"], answer: 0, explain: "half past = والنص." },
        { type: "fill", q: "كمّل: My shift ___ at seven.", options: ["starts", "start", "starting", "started"], answer: 0, explain: "الشفت مفرد، فبنضيف s للفعل." },
        { type: "listen", audio: "The flight is late by twenty minutes.", q: "اسمع واختار اللي سمعته", options: ["The flight is late by twenty minutes.", "The flight is late by ten minutes.", "The flight is early by twenty minutes.", "The gate is late by twenty minutes."], answer: 0, explain: "الرحلة متأخرة عشرين دقيقة." },
        { type: "mean", q: "إيه معنى: I finish at three in the afternoon", options: ["بخلص الساعة ثلاثة بعد الظهر", "ببدأ الساعة ثلاثة بعد الظهر", "بخلص الساعة تلاتة الصبح", "بخلص بعد الضهر"], answer: 0, explain: "finish = يخلص، afternoon = بعد الظهر." }
      ]
    },
    {
      id: "a1-3", level: "A1", title: "كلمات المطار اللي تحتاجها كل يوم", sub: "At the airport",
      goal: "تعرف وتقول أسماء الأماكن والحاجات الأساسية في المطار.",
      vocab: [
        { en: "Airport", ar: "مطار", say: "إيربورت" },
        { en: "Flight", ar: "رحلة", say: "فلايت" },
        { en: "Gate", ar: "بوابة", say: "جيت" },
        { en: "Apron", ar: "ساحة الطائرات", say: "إيبرون" },
        { en: "Badge", ar: "كارنيه", say: "بادج" },
        { en: "Supervisor", ar: "مشرف", say: "سوبرفايزر" },
        { en: "Uniform", ar: "يونيفورم", say: "يونيفورم" }
      ],
      sentences: [
        { en: "I work on the apron.", ar: "أنا بشتغل في ساحة الطائرات." },
        { en: "Where is gate twelve?", ar: "فين بوابة اتناشر؟" },
        { en: "This is my ID badge.", ar: "ده الكارنيه بتاعي." },
        { en: "The flight is boarding now.", ar: "الرحلة بتركب دلوقتي." },
        { en: "My supervisor is over there.", ar: "المشرف بتاعي هناك." }
      ],
      dialogue: {
        title: "واحد جديد بيسأل عن مكانه",
        lines: [
          { who: "A", en: "Excuse me, where is stand twelve?", ar: "لو سمحت، فين الموقف اتناشر؟" },
          { who: "B", en: "It is next to gate four.", ar: "جمب البوابة أربعة." },
          { who: "A", en: "Is the flight boarding now?", ar: "الرحلة بتركب دلوقتي؟" },
          { who: "B", en: "Yes, but the aircraft is a little late.", ar: "أيوه، بس الطيارة متأخرة شوية." }
        ]
      },
      quiz: [
        { type: "mean", q: "إيه معنى: apron", options: ["ساحة الطائرات", "صالة السفر", "شنطة السفر", "تذكرة"], answer: 0, explain: "الـ apron هي الساحة اللي المعدات بتشتغل فيها." },
        { type: "fill", q: "كمّل: Where ___ gate twelve?", options: ["is", "are", "do", "does"], answer: 0, explain: "بنستخدم is للسؤال عن مكان مفرد." },
        { type: "listen", audio: "This is my ID badge.", q: "اسمع واختار اللي سمعته", options: ["This is my ID badge.", "This is my ID number.", "This is my new bag.", "This is my old badge."], answer: 0, explain: "ده الكارنيه بتاعي." },
        { type: "mean", q: "إيه معنى: My supervisor is over there", options: ["المشرف بتاعي هناك", "المشرف جاي دلوقتي", "زميلي هناك", "المدير في المكتب"], answer: 0, explain: "supervisor = المشرف المباشر." }
      ]
    },
    {
      id: "a1-4", level: "A1", title: "أسماء المعدات", sub: "Equipment names",
      goal: "تسمّي المعدات اللي بتشتغل عليها وتقول فينها.",
      vocab: [
        { en: "Tractor", ar: "قاطرة", say: "تراكتور" },
        { en: "Tow bar", ar: "ذراع القطر", say: "تو بار" },
        { en: "Chocks", ar: "كتل تثبيت العجل", say: "تشوكس" },
        { en: "Cone", ar: "قمع", say: "كون" },
        { en: "Belt loader", ar: "سير تحميل الحقائب", say: "بيلت لودر" },
        { en: "Ground power unit", ar: "وحدة الطاقة الأرضية", say: "جراوند باور يونِت" },
        { en: "Stairs", ar: "سلم", say: "ستيرز" }
      ],
      sentences: [
        { en: "This is a pushback tractor.", ar: "دي قاطرة دفع." },
        { en: "Put the chocks under the wheels.", ar: "حط كتل التثبيت تحت العجل." },
        { en: "The belt loader is next to the aircraft.", ar: "سير التحميل جمب الطيارة." },
        { en: "Connect the tow bar, please.", ar: "وصّل ذراع القطر لو سمحت." },
        { en: "Where is the ground power unit?", ar: "فين وحدة الطاقة الأرضية؟" }
      ],
      dialogue: {
        title: "قبل بداية الشغل",
        lines: [
          { who: "A", en: "Is the tractor ready?", ar: "القاطرة جاهزة؟" },
          { who: "B", en: "Yes, but the tow bar is not connected yet.", ar: "أيوه، بس ذراع القطر لسه مش موصول." },
          { who: "A", en: "Where are the chocks?", ar: "فين كتل التثبيت؟" },
          { who: "B", en: "Under the belt loader.", ar: "تحت سير التحميل." }
        ]
      },
      quiz: [
        { type: "mean", q: "إيه معنى: chocks", options: ["كتل تثبيت العجل", "أقماع", "سلم", "ذراع القطر"], answer: 0, explain: "بتحطها تحت العجل عشان المعدة متتحركش." },
        { type: "fill", q: "كمّل: ___ the chocks under the wheels.", options: ["Put", "Make", "Do", "Take"], answer: 0, explain: "Put = حط." },
        { type: "listen", audio: "Connect the tow bar, please.", q: "اسمع واختار اللي سمعته", options: ["Connect the tow bar, please.", "Disconnect the tow bar, please.", "Check the tow bar, please.", "Clean the tow bar, please."], answer: 0, explain: "وصّل ذراع القطر." },
        { type: "mean", q: "إيه معنى: The belt loader is next to the aircraft", options: ["سير التحميل جمب الطيارة", "سير التحميل تحت الطيارة", "سير التحميل بعيد عن الطيارة", "سير التحميل جوه الطيارة"], answer: 0, explain: "next to = جمب." }
      ]
    },
    {
      id: "a1-5", level: "A1", title: "الطلب والمساعدة بأدب", sub: "Asking for help",
      goal: "تطلب حاجة أو مساعدة من غير ما تتكسف أو تتلخبط.",
      vocab: [
        { en: "Excuse me", ar: "لو سمحت", say: "إكسكيوز مي" },
        { en: "Can you help me?", ar: "تقدر تساعدني؟", say: "كان يو هيلب مي" },
        { en: "I don't understand", ar: "أنا مش فاهم", say: "آي دونت أندرستاند" },
        { en: "Say it again", ar: "قولها تاني", say: "سي إت أجين" },
        { en: "Slowly", ar: "ببطء", say: "سلولي" },
        { en: "Sorry", ar: "آسف", say: "سوري" },
        { en: "I need", ar: "أنا محتاج", say: "آي نيد" }
      ],
      sentences: [
        { en: "Excuse me, can you help me?", ar: "لو سمحت، تقدر تساعدني؟" },
        { en: "Please say it again slowly.", ar: "قولها تاني ببطء لو سمحت." },
        { en: "I don't understand this word.", ar: "أنا مش فاهم الكلمة دي." },
        { en: "I need a spare tire.", ar: "أنا محتاج كاوتش احتياطي." },
        { en: "Sorry, I am late.", ar: "آسف، أنا اتأخرت." }
      ],
      dialogue: {
        title: "مش فاهم التعليمات",
        lines: [
          { who: "A", en: "Take the tractor to stand five.", ar: "خد القاطرة للموقف خمسة." },
          { who: "B", en: "Sorry, I don't understand. Say it again slowly, please.", ar: "آسف، أنا مش فاهم. قولها تاني ببطء لو سمحت." },
          { who: "A", en: "Take the tractor. To stand five.", ar: "خد القاطرة. للموقف خمسة." },
          { who: "B", en: "Okay, I understand now. Thank you.", ar: "تمام، فهمت دلوقتي. شكراً." }
        ]
      },
      quiz: [
        { type: "mean", q: "إيه معنى: Say it again slowly", options: ["قولها تاني ببطء", "قولها بصوت عالي", "اكتبها", "مش فاهم"], answer: 0, explain: "again = تاني، slowly = ببطء." },
        { type: "fill", q: "كمّل: I ___ understand this word.", options: ["don't", "doesn't", "not", "no"], answer: 0, explain: "مع I بنقول don't." },
        { type: "listen", audio: "Excuse me, can you help me?", q: "اسمع واختار اللي سمعته", options: ["Excuse me, can you help me?", "Excuse me, can you tell me?", "Excuse me, can you call me?", "Sorry, can you help me?"], answer: 0, explain: "لو سمحت، تقدر تساعدني؟" },
        { type: "mean", q: "إيه معنى: I need a spare tire", options: ["أنا محتاج كاوتش احتياطي", "أنا محتاج عجلة جديدة", "أنا غيّرت الكاوتش", "الكاوتش عايز هوا"], answer: 0, explain: "spare = احتياطي." }
      ]
    },
    {
      id: "a2-1", level: "A2", title: "الشفت وتسليم الشغل", sub: "Shift and handover",
      goal: "تفهم مهام الشفت وتسلم شغلك للفريق اللي بعدك.",
      vocab: [
        { en: "Shift handover", ar: "تسليم الشفت", say: "شِفت هاندوفر" },
        { en: "Checklist", ar: "قائمة فحص", say: "تشيك ليست" },
        { en: "Task", ar: "مهمة", say: "تاسك" },
        { en: "Break", ar: "وقت راحة", say: "بريك" },
        { en: "Overtime", ar: "وقت إضافي", say: "أوفر تايم" },
        { en: "Team leader", ar: "قائد الفريق", say: "تيم ليدر" },
        { en: "Sign", ar: "توقّع / يمضي", say: "ساين" }
      ],
      sentences: [
        { en: "I start my shift at six.", ar: "أنا ببدأ شفتي الساعة ستة." },
        { en: "I have to finish the checklist before the handover.", ar: "لازم أخلص قائمة الفحص قبل التسليم." },
        { en: "The next team takes over at two.", ar: "الفريق اللي بعده بيستلم الساعة اتنين." },
        { en: "Please sign the handover sheet.", ar: "وقّع على ورقة التسليم لو سمحت." },
        { en: "There is a problem I need to report.", ar: "في مشكلة محتاج أبلّغ عنها." }
      ],
      dialogue: {
        title: "تسليم الشفت",
        lines: [
          { who: "A", en: "How was the shift?", ar: "الشفت كان عامل إيه؟" },
          { who: "B", en: "Busy. Two flights were late.", ar: "كان مشغول. رحلتين كانوا متأخرين." },
          { who: "A", en: "Is everything finished?", ar: "كل حاجة خلصت؟" },
          { who: "B", en: "Yes, except the checklist for tractor four. I need to report a defect.", ar: "أيوه، ما عدا قائمة فحص القاطرة أربعة. محتاج أبلّغ عن عيب." }
        ]
      },
      quiz: [
        { type: "mean", q: "إيه معنى: shift handover", options: ["تسليم الشفت للفريق اللي بعدك", "بداية الشفت", "وقت الراحة", "وقت إضافي"], answer: 0, explain: "بتسلّم الشغل والملاحظات للفريق الجديد." },
        { type: "fill", q: "كمّل: I have ___ finish the checklist.", options: ["to", "for", "at", "of"], answer: 0, explain: "have to = لازم." },
        { type: "listen", audio: "Please sign the handover sheet.", q: "اسمع واختار اللي سمعته", options: ["Please sign the handover sheet.", "Please send the handover sheet.", "Please read the handover sheet.", "Please keep the handover sheet."], answer: 0, explain: "وقّع على ورقة التسليم." },
        { type: "mean", q: "إيه معنى: The next team takes over at two", options: ["الفريق اللي بعده بيستلم الساعة اتنين", "الفريق اللي بعده بيخلص اتنين", "الفريق اللي بعده بيوصل اتنين", "الفريق ده بيسلم الساعة اتنين"], answer: 0, explain: "take over = يستلم الشغل." }
      ]
    },
    {
      id: "a2-2", level: "A2", title: "فحص المعدة قبل الشفت", sub: "Pre-shift inspection",
      goal: "توصف العيب اللي لقيته في المعدة وتقول إنك هتبلّغ عنه.",
      vocab: [
        { en: "Inspect", ar: "يفحص", say: "إنسبكت" },
        { en: "Leak", ar: "تسريب", say: "ليك" },
        { en: "Tire", ar: "كاوتش / إطار", say: "تاير" },
        { en: "Crack", ar: "شرخ", say: "كراك" },
        { en: "Hydraulic", ar: "هيدروليك", say: "هايدروليك" },
        { en: "Gauge", ar: "عداد", say: "جيج" },
        { en: "Defect", ar: "عيب", say: "ديفكت" }
      ],
      sentences: [
        { en: "I inspect the equipment before every shift.", ar: "بفحص المعدة قبل كل شفت." },
        { en: "There is an oil leak under the tractor.", ar: "في تسريب زيت تحت القاطرة." },
        { en: "The front tire pressure is low.", ar: "ضغط الكاوتش اللي قدام واطي." },
        { en: "This hose has a crack.", ar: "الخرطوم ده فيه شرخ." },
        { en: "I will report this defect to the supervisor.", ar: "هبلّغ المشرف عن العيب ده." }
      ],
      dialogue: {
        title: "لقيت عيب في الفحص",
        lines: [
          { who: "A", en: "Did you inspect tractor seven?", ar: "فحصت القاطرة سبعة؟" },
          { who: "B", en: "Yes. There is a hydraulic leak.", ar: "أيوه. في تسريب هيدروليك." },
          { who: "A", en: "Is it serious?", ar: "خطير؟" },
          { who: "B", en: "I think so. I will report it now and keep the tractor out of service.", ar: "أعتقد أيوه. هبلّغ دلوقتي وهسيب القاطرة خارج الخدمة." }
        ]
      },
      quiz: [
        { type: "mean", q: "إيه معنى: There is an oil leak", options: ["في تسريب زيت", "في نقص زيت", "الزيت اتغير", "الزيت سخن"], answer: 0, explain: "leak = تسريب." },
        { type: "fill", q: "كمّل: The front tire pressure ___ low.", options: ["is", "are", "be", "have"], answer: 0, explain: "pressure مفرد → is." },
        { type: "listen", audio: "This hose has a crack.", q: "اسمع واختار اللي سمعته", options: ["This hose has a crack.", "This hose has a leak.", "This house has a crack.", "This hose is black."], answer: 0, explain: "الخرطوم فيه شرخ." },
        { type: "mean", q: "إيه معنى: I inspect the equipment before every shift", options: ["بفحص المعدة قبل كل شفت", "بصلّح المعدة بعد كل شفت", "بغسل المعدة كل شفت", "بفحص المعدة مرة في الأسبوع"], answer: 0, explain: "before = قبل، every = كل." }
      ]
    },
    {
      id: "a2-3", level: "A2", title: "التعليمات في الساحة", sub: "Instructions on the apron",
      goal: "تفهم الأوامر السريعة وتنفذها بأمان.",
      vocab: [
        { en: "Park", ar: "يوقف", say: "بارك" },
        { en: "Connect", ar: "يوصل", say: "كونكت" },
        { en: "Disconnect", ar: "يفصل", say: "ديسكونكت" },
        { en: "Switch off", ar: "يطفي", say: "سويتش أوف" },
        { en: "Wear", ar: "يلبس", say: "وير" },
        { en: "Keep clear", ar: "ابعد / سيب مسافة", say: "كيب كلير" },
        { en: "Safety vest", ar: "سترة سلامة", say: "سيفتي فيست" }
      ],
      sentences: [
        { en: "Park the tractor behind the aircraft.", ar: "وقّف القاطرة ورا الطيارة." },
        { en: "Switch off the engine before you connect the cable.", ar: "اطفي الموتور قبل ما توصل الكابل." },
        { en: "Wear your safety vest at all times.", ar: "لبس سترة السلامة طول الوقت." },
        { en: "Keep clear of the engine.", ar: "ابعد عن الموتور." },
        { en: "Do not move until I give you a sign.", ar: "متحركش لحد ما أديك إشارة." }
      ],
      dialogue: {
        title: "تعليمات قبل الحركة",
        lines: [
          { who: "A", en: "Park the tractor behind the aircraft and switch off the engine.", ar: "وقّف القاطرة ورا الطيارة واطفي الموتور." },
          { who: "B", en: "Okay. Should I connect the ground power now?", ar: "تمام. أوصل الطاقة الأرضية دلوقتي؟" },
          { who: "A", en: "No, wait. Keep clear until the marshaller gives you a sign.", ar: "لأ، استنى. ابعد لحد ما المسؤول يديك إشارة." },
          { who: "B", en: "Understood. I will wait.", ar: "فهمت. هستنى." }
        ]
      },
      quiz: [
        { type: "mean", q: "إيه معنى: Switch off the engine", options: ["اطفي الموتور", "شغّل الموتور", "افحص الموتور", "زوّد بنزين"], answer: 0, explain: "switch off = يطفي، switch on = يشغّل." },
        { type: "fill", q: "كمّل: ___ your safety vest at all times.", options: ["Wear", "Put", "Take", "Make"], answer: 0, explain: "Wear = يلبس (هدوم)." },
        { type: "listen", audio: "Keep clear of the engine.", q: "اسمع واختار اللي سمعته", options: ["Keep clear of the engine.", "Keep the key of the engine.", "Clean the engine.", "Check the engine."], answer: 0, explain: "ابعد عن الموتور." },
        { type: "mean", q: "إيه معنى: Do not move until I give you a sign", options: ["متحركش لحد ما أديك إشارة", "اتحرك بسرعة", "حرّك المعدة بعد شوية", "استنى الإشارة وبعدين اطفي"], answer: 0, explain: "until = لحد ما، sign = إشارة." }
      ]
    },
    {
      id: "a2-4", level: "A2", title: "الاتصال بالراديو", sub: "Radio talk",
      goal: "تتكلم في الراديو بجمل قصيرة وواضحة.",
      vocab: [
        { en: "Roger", ar: "تمام / وصلني", say: "روجَر" },
        { en: "Copy that", ar: "وصلني", say: "كوبي ذات" },
        { en: "Standby", ar: "استنى", say: "ستاندباي" },
        { en: "Say again", ar: "قول تاني", say: "سي أجين" },
        { en: "Negative", ar: "لأ", say: "نيجاتيف" },
        { en: "Affirmative", ar: "أيوه", say: "أفيرماتيف" },
        { en: "Over", ar: "انتهيت (خلصت كلامي)", say: "أوفر" }
      ],
      sentences: [
        { en: "Ground, this is tractor three.", ar: "الأرضي، أنا القاطرة ثلاثة." },
        { en: "Say again, please.", ar: "قول تاني لو سمحت." },
        { en: "Standby one minute.", ar: "استنى دقيقة." },
        { en: "Copy that. I am on my way.", ar: "وصلني. أنا في الطريق." },
        { en: "Negative, the stand is not clear.", ar: "لأ، الموقف مش فاضي." }
      ],
      dialogue: {
        title: "مكالمة راديو قصيرة",
        lines: [
          { who: "A", en: "Tractor three, tractor three. Take the bags to stand nine.", ar: "قاطرة ثلاثة، قاطرة ثلاثة. خد الشنط للموقف تسعة." },
          { who: "B", en: "Copy that. Stand nine.", ar: "وصلني. الموقف تسعة." },
          { who: "A", en: "Is the stand clear?", ar: "الموقف فاضي؟" },
          { who: "B", en: "Negative. Standby two minutes, over.", ar: "لأ. استنى دقيقتين، انتهيت." }
        ]
      },
      quiz: [
        { type: "mean", q: "إيه معنى: Roger", options: ["تمام، وصلني", "استنى", "لأ", "قول تاني"], answer: 0, explain: "كلمة تأكيد في الراديو." },
        { type: "mean", q: "إيه معنى: Negative", options: ["لأ", "أيوه", "ممكن", "استنى"], answer: 0, explain: "Negative = لأ، Affirmative = أيوه." },
        { type: "listen", audio: "Copy that. I am on my way.", q: "اسمع واختار اللي سمعته", options: ["Copy that. I am on my way.", "Copy that. I am on the way back.", "Copy that. I am in the way.", "Roger. I am on the stand."], answer: 0, explain: "وصلني، أنا في الطريق." },
        { type: "fill", q: "كمّل: Standby one ___.", options: ["minute", "minutes", "hour", "day"], answer: 0, explain: "one + مفرد: one minute." }
      ]
    },
    {
      id: "a2-5", level: "A2", title: "الإبلاغ عن مشكلة وتأخير", sub: "Reporting a problem",
      goal: "تبلّغ إن المعدة عطلانة وإن في تأخير، بوضوح وبسرعة.",
      vocab: [
        { en: "Delay", ar: "تأخير", say: "ديلاي" },
        { en: "Breakdown", ar: "عطل", say: "بريك داون" },
        { en: "Replace", ar: "يستبدل", say: "ريبليس" },
        { en: "Out of service", ar: "خارج الخدمة", say: "آوت أوف سيرفس" },
        { en: "Back in service", ar: "رجع للخدمة", say: "باك إن سيرفس" },
        { en: "Urgently", ar: "بشكل عاجل", say: "أرجنتلي" },
        { en: "Spare", ar: "احتياطي", say: "سبير" }
      ],
      sentences: [
        { en: "The belt loader is out of service.", ar: "سير التحميل خارج الخدمة." },
        { en: "We need a spare tractor urgently.", ar: "محتاجين قاطرة احتياطية بشكل عاجل." },
        { en: "The flight will be delayed ten minutes.", ar: "الرحلة هتتأخر عشر دقايق." },
        { en: "I called maintenance already.", ar: "أنا كلمت الصيانة خلاص." },
        { en: "The equipment is back in service now.", ar: "المعدة رجعت للخدمة دلوقتي." }
      ],
      dialogue: {
        title: "بلاغ عطل",
        lines: [
          { who: "A", en: "Why is the belt loader stopped?", ar: "سير التحميل واقف ليه؟" },
          { who: "B", en: "It has a breakdown. It is out of service.", ar: "فيه عطل. هو خارج الخدمة." },
          { who: "A", en: "Will the flight be delayed?", ar: "الرحلة هتتأخر؟" },
          { who: "B", en: "Maybe fifteen minutes. I called maintenance and asked for a spare.", ar: "يمكن ربع ساعة. كلمت الصيانة وطلبت بديل." }
        ]
      },
      quiz: [
        { type: "mean", q: "إيه معنى: out of service", options: ["خارج الخدمة", "جاهز للشغل", "تحت الصيانة في الجراج", "شغال بكفاءة"], answer: 0, explain: "عكسها back in service = رجع للخدمة." },
        { type: "fill", q: "كمّل: We need a spare tractor ___.", options: ["urgently", "urgent", "urgency", "urge"], answer: 0, explain: "بنوصف الفعل بظرف: urgently." },
        { type: "listen", audio: "The flight will be delayed ten minutes.", q: "اسمع واختار اللي سمعته", options: ["The flight will be delayed ten minutes.", "The flight will be delayed twenty minutes.", "The flight will be cancelled.", "The flight will leave ten minutes early."], answer: 0, explain: "الرحلة هتتأخر عشر دقايق." },
        { type: "mean", q: "إيه معنى: I called maintenance already", options: ["أنا كلمت الصيانة خلاص", "هكلم الصيانة بعدين", "الصيانة كلمتني", "الصيانة جاية دلوقتي"], answer: 0, explain: "already = خلاص/من قبل." }
      ]
    },
    {
      id: "b1-1", level: "B1", title: "تنسيق مع الفريق", sub: "Team coordination",
      goal: "تنسّق شغل اليوم مع الفريق وتقول الأولويات.",
      vocab: [
        { en: "Briefing", ar: "بريفينج / اجتماع قصير", say: "بريفينج" },
        { en: "Priority", ar: "أولوية", say: "برايوريتي" },
        { en: "Coordinate", ar: "ينسّق", say: "كوردينيت" },
        { en: "On time", ar: "في الميعاد", say: "أون تايم" },
        { en: "Behind schedule", ar: "متأخر عن الجدول", say: "بهايند سكيدجول" },
        { en: "Handle", ar: "يتعامل مع / يتولى", say: "هاندل" },
        { en: "Let me know", ar: "قولي / بلّغني", say: "ليت مي نو" }
      ],
      sentences: [
        { en: "Our first priority is the Cairo flight.", ar: "أولويتنا الأولى رحلة القاهرة." },
        { en: "We are ten minutes behind schedule.", ar: "إحنا متأخرين عشر دقايق عن الجدول." },
        { en: "I will coordinate with the baggage team.", ar: "هنسّق مع فريق الحقائب." },
        { en: "Can you handle stand twelve until I come back?", ar: "تقدر تتولى الموقف اتناشر لحد ما أرجع؟" },
        { en: "Let me know if anything changes.", ar: "بلّغني لو حاجة اتغيرت." }
      ],
      dialogue: {
        title: "بريفينج بداية الشفت",
        lines: [
          { who: "A", en: "Good morning. Our first priority is the Cairo flight at nine.", ar: "صباح الخير. أولويتنا الأولى رحلة القاهرة الساعة تسعة." },
          { who: "B", en: "The baggage team is short of one person today.", ar: "فريق الحقائب ناقص واحد النهاردة." },
          { who: "A", en: "Can you handle stand twelve until we find someone?", ar: "تقدر تتولى الموقف اتناشر لحد ما نلاقي حد؟" },
          { who: "B", en: "Yes, but let me know if anything changes.", ar: "أيوه، بس بلّغني لو حاجة اتغيرت." }
        ]
      },
      quiz: [
        { type: "mean", q: "إيه معنى: We are behind schedule", options: ["إحنا متأخرين عن الجدول", "إحنا قبل الميعاد", "إحنا في الجدول", "إحنا خلصنا الجدول"], answer: 0, explain: "behind schedule = متأخر عن الخطة." },
        { type: "fill", q: "كمّل: I will coordinate ___ the baggage team.", options: ["with", "to", "for", "at"], answer: 0, explain: "coordinate with = ينسّق مع." },
        { type: "listen", audio: "Let me know if anything changes.", q: "اسمع واختار اللي سمعته", options: ["Let me know if anything changes.", "Let me know if anyone changes.", "Let me go if anything changes.", "Tell me when anything changes."], answer: 0, explain: "بلّغني لو حاجة اتغيرت." },
        { type: "mean", q: "إيه معنى: Can you handle stand twelve", options: ["تقدر تتولى الموقف اتناشر", "تقدر تنضف الموقف اتناشر", "تقدر تروح الموقف اتناشر", "تقدر تسيب الموقف اتناشر"], answer: 0, explain: "handle = يتولى/يتعامل مع." }
      ]
    },
    {
      id: "b1-2", level: "B1", title: "مكالمة مع الصيانة", sub: "Calling maintenance",
      goal: "تشرح للصيانة العطل وتتابع معاهم.",
      vocab: [
        { en: "Fault code", ar: "كود العطل", say: "فولت كود" },
        { en: "Spare part", ar: "قطعة غيار", say: "سبير بارت" },
        { en: "Downtime", ar: "وقت توقف المعدة", say: "داون تايم" },
        { en: "Approve", ar: "يوافق على", say: "أبروف" },
        { en: "Follow up", ar: "يتابع", say: "فولو أب" },
        { en: "Check", ar: "يفحص / يتأكد", say: "تشيك" },
        { en: "As soon as possible", ar: "في أسرع وقت", say: "آز سون آز بوسيبل" }
      ],
      sentences: [
        { en: "The tractor shows a fault code on the dashboard.", ar: "القاطرة بتطلع كود عطل على التابلوه." },
        { en: "It will be out of service until tomorrow morning.", ar: "هتفضل خارج الخدمة لحد بكرة الصبح." },
        { en: "Can you send someone to check it?", ar: "تقدر تبعت حد يفحصها؟" },
        { en: "I will follow up with maintenance at noon.", ar: "هتابع مع الصيانة الضهر." },
        { en: "Please let me know when the spare part is approved.", ar: "بلّغني لما قطعة الغيار تتوافق." }
      ],
      dialogue: {
        title: "مكالمة مع الصيانة",
        lines: [
          { who: "A", en: "Maintenance, this is Mahmoud from the apron. Tractor seven is down.", ar: "الصيانة، أنا محمود من الساحة. القاطرة سبعة عطلانة." },
          { who: "B", en: "What is the fault code?", ar: "إيه كود العطل؟" },
          { who: "A", en: "It shows a hydraulic fault code. We need it back as soon as possible.", ar: "بيطلع كود عطل هيدروليك. محتاجينها ترجع في أسرع وقت." },
          { who: "B", en: "Understood. I will send a technician and follow up with you.", ar: "فهمت. هبعت فني وهتابع معاك." }
        ]
      },
      quiz: [
        { type: "mean", q: "إيه معنى: It will be out of service until tomorrow", options: ["هتفضل خارج الخدمة لحد بكرة", "هترجع للخدمة بكرة", "هتتصلح النهاردة", "هتشتغل بكرة الصبح بدري"], answer: 0, explain: "until = لحد، out of service = خارج الخدمة." },
        { type: "fill", q: "كمّل: Can you send someone ___ check it?", options: ["to", "for", "at", "so"], answer: 0, explain: "send someone to + فعل." },
        { type: "listen", audio: "I will follow up with maintenance at noon.", q: "اسمع واختار اللي سمعته", options: ["I will follow up with maintenance at noon.", "I will call maintenance at night.", "I will follow the maintenance team now.", "I will follow up with the supervisor at noon."], answer: 0, explain: "هتابع مع الصيانة الضهر." },
        { type: "mean", q: "إيه معنى: as soon as possible", options: ["في أسرع وقت ممكن", "بعد شوية", "في نفس الوقت", "لما يبقى فيه وقت"], answer: 0, explain: "اختصارها ASAB في الشغل." }
      ]
    },
    {
      id: "b1-3", level: "B1", title: "شرح مشكلة فنية بالتفصيل", sub: "Describing a fault",
      goal: "توصف العطل بدقة عشان الفني يفهم من أول مرة.",
      vocab: [
        { en: "It doesn't start", ar: "مش بيدور", say: "إت دازنت ستارت" },
        { en: "Overheating", ar: "بيسخن زيادة", say: "أوفرهيتنج" },
        { en: "Noise", ar: "صوت غريب", say: "نويز" },
        { en: "Brake", ar: "فرامل", say: "بريك" },
        { en: "Steering", ar: "الدركسيون", say: "ستيرنج" },
        { en: "Intermittent", ar: "بيحصل على فترات", say: "إنترميتنت" },
        { en: "Loose", ar: "سايب / مهوي", say: "لوز" }
      ],
      sentences: [
        { en: "The engine starts but it cuts out after a few seconds.", ar: "الموتور بيدور بس بيطفي بعد ثواني." },
        { en: "There is a strange noise from the rear axle.", ar: "في صوت غريب من الكوبلن اللي ورا." },
        { en: "The brake feels soft.", ar: "الفرامل حاسسها طرية." },
        { en: "The problem is intermittent. It happens twice a day.", ar: "المشكلة بتحصل على فترات. بتحصل مرتين في اليوم." },
        { en: "I think the connection is loose.", ar: "أعتقد الوصلة سايبة." }
      ],
      dialogue: {
        title: "شرح العطل للفني",
        lines: [
          { who: "A", en: "What exactly happens when you drive it?", ar: "بيحصل إيه بالظبط لما تسوقها؟" },
          { who: "B", en: "The engine starts fine, but after a few seconds it cuts out.", ar: "الموتور بيدور تمام، بس بعد ثواني بيطفي." },
          { who: "A", en: "Does it happen every time?", ar: "بتحصل كل مرة؟" },
          { who: "B", en: "No, it is intermittent. Maybe twice a day, when the engine is hot.", ar: "لأ، بتحصل على فترات. يمكن مرتين في اليوم، لما الموتور يسخن." }
        ]
      },
      quiz: [
        { type: "mean", q: "إيه معنى: The problem is intermittent", options: ["المشكلة بتحصل على فترات", "المشكلة مستمرة", "المشكلة خلصت", "المشكلة في الكهربا"], answer: 0, explain: "intermittent = بتيجي وتروح." },
        { type: "fill", q: "كمّل: There is a strange noise ___ the rear axle.", options: ["from", "of", "at", "to"], answer: 0, explain: "noise from = صوت جاي من." },
        { type: "listen", audio: "The engine starts but it cuts out after a few seconds.", q: "اسمع واختار اللي سمعته", options: ["The engine starts but it cuts out after a few seconds.", "The engine does not start at all.", "The engine starts and runs all day.", "The engine cuts out after a few hours."], answer: 0, explain: "بيدور وبعد ثواني بيطفي." },
        { type: "mean", q: "إيه معنى: The brake feels soft", options: ["الفرامل حاسسها طرية", "الفرامل قوية", "الفرامل فيها صوت", "الفرامل جديدة"], answer: 0, explain: "soft brake = الفرامل مش ماسكة كويس." }
      ]
    },
    {
      id: "b1-4", level: "B1", title: "كلام اجتماعي مع الزملاء", sub: "Small talk",
      goal: "تتكلم كلام عادي مع الزملاء وتكسر الحاجز.",
      vocab: [
        { en: "How is it going?", ar: "إيه الأخبار؟", say: "هاو إز إت جوينج" },
        { en: "Weekend", ar: "ويك إند / أجازة الأسبوع", say: "ويك إند" },
        { en: "Tired", ar: "تعبان", say: "تايرد" },
        { en: "Busy", ar: "مشغول", say: "بيزي" },
        { en: "Catch up", ar: "نتكلم/نتقابل بعدين", say: "كاتش أب" },
        { en: "By the way", ar: "بالمناسبة", say: "باي ذا وي" },
        { en: "Good luck", ar: "بالتوفيق", say: "جود لك" }
      ],
      sentences: [
        { en: "How is it going today?", ar: "إيه الأخبار النهاردة؟" },
        { en: "It was a long night. I am tired.", ar: "كانت ليلة طويلة. أنا تعبان." },
        { en: "Are you working the weekend?", ar: "بتشتغل الويك إند؟" },
        { en: "By the way, the supervisor is looking for you.", ar: "بالمناسبة، المشرف بيدور عليك." },
        { en: "Let's catch up after the shift.", ar: "نتكلم بعد الشفت." }
      ],
      dialogue: {
        title: "في البريك",
        lines: [
          { who: "A", en: "Hey, how is it going?", ar: "إيه الأخبار؟" },
          { who: "B", en: "Not bad. Long night. Are you working the weekend?", ar: "مش وحش. ليلة طويلة. بتشتغل الويك إند؟" },
          { who: "A", en: "Yes, Saturday night. By the way, the supervisor is looking for you.", ar: "أيوه، ليلة السبت. بالمناسبة المشرف بيدور عليك." },
          { who: "B", en: "Thanks. Let's catch up after the shift.", ar: "شكراً. نتكلم بعد الشفت." }
        ]
      },
      quiz: [
        { type: "mean", q: "إيه معنى: How is it going?", options: ["إيه الأخبار؟", "رايح فين؟", "بتعمل إيه في الشغل؟", "إمتى جيت؟"], answer: 0, explain: "تحية عادية جدا بين الزملاء." },
        { type: "fill", q: "كمّل: Let's catch ___ after the shift.", options: ["up", "on", "in", "off"], answer: 0, explain: "catch up = نتكلم/نتلاقى بعدين." },
        { type: "listen", audio: "By the way, the supervisor is looking for you.", q: "اسمع واختار اللي سمعته", options: ["By the way, the supervisor is looking for you.", "By the way, the supervisor is calling you.", "By the way, the supervisor is waiting for you.", "By the way, the supervisor is asking about the stand."], answer: 0, explain: "المشرف بيدور عليك." },
        { type: "mean", q: "إيه معنى: Are you working the weekend?", options: ["بتشتغل الويك إند؟", "خلصت الويك إند؟", "هتسافر الويك إند؟", "الويك إند ده إجازة؟"], answer: 0, explain: "الويك إند = السبت والأحد في الشغل." }
      ]
    },
    {
      id: "b1-5", level: "B1", title: "الاعتذار والتعامل مع الاعتراض", sub: "Apologies and pushback",
      goal: "تعتذر بأدب وتتفق على حل من غير مشاكل.",
      vocab: [
        { en: "I understand", ar: "أنا فاهمك", say: "آي أندرستاند" },
        { en: "Let me check", ar: "خليني أتأكد", say: "ليت مي تشيك" },
        { en: "Mistake", ar: "غلط", say: "ميستيك" },
        { en: "Apologize", ar: "يعتذر", say: "أبولوجايز" },
        { en: "Solution", ar: "حل", say: "سوليوشن" },
        { en: "Next time", ar: "المرة الجاية", say: "نيكست تايم" },
        { en: "It won't happen again", ar: "مش هتحصل تاني", say: "إت وونت هابن أجين" }
      ],
      sentences: [
        { en: "I understand your point, but the stand is not ready.", ar: "أنا فاهم وجهة نظرك، بس الموقف مش جاهز." },
        { en: "Let me check with the supervisor and call you back.", ar: "خليني أتأكد من المشرف وأكلمك تاني." },
        { en: "I am sorry for the mistake. It won't happen again.", ar: "آسف على الغلط. مش هتحصل تاني." },
        { en: "What do you suggest as a solution?", ar: "إيه الحل اللي تقترحه؟" },
        { en: "Next time I will tell you earlier.", ar: "المرة الجاية هقولك بدري." }
      ],
      dialogue: {
        title: "حد زعلان من تأخير",
        lines: [
          { who: "A", en: "This is the second time the bags arrived late.", ar: "دي تاني مرة الشنط توصل متأخر." },
          { who: "B", en: "I understand, and I am sorry. The belt loader had a breakdown.", ar: "أنا فاهم، وآسف. سير التحميل كان فيه عطل." },
          { who: "A", en: "We need a solution before the next flight.", ar: "محتاجين حل قبل الرحلة الجاية." },
          { who: "B", en: "Let me check with maintenance now and call you back in ten minutes.", ar: "خليني أتأكد من الصيانة دلوقتي وأكلمك تاني في عشر دقايق." }
        ]
      },
      quiz: [
        { type: "mean", q: "إيه معنى: I understand your point", options: ["أنا فاهم وجهة نظرك", "أنا مش موافق", "أنا مش فاهم", "أنا آسف"], answer: 0, explain: "بتقولها قبل ما تختلف بأدب." },
        { type: "fill", q: "كمّل: I am sorry ___ the mistake.", options: ["for", "of", "to", "at"], answer: 0, explain: "sorry for = آسف على." },
        { type: "listen", audio: "Let me check with the supervisor and call you back.", q: "اسمع واختار اللي سمعته", options: ["Let me check with the supervisor and call you back.", "Let me ask the supervisor and call you later.", "Let me check with the supervisor and come back.", "Let me talk to the supervisor about the call."], answer: 0, explain: "خليني أتأكد وأكلمك تاني." },
        { type: "mean", q: "إيه معنى: It won't happen again", options: ["مش هتحصل تاني", "هتحصل تاني", "حصلت خلاص", "مش مهم"], answer: 0, explain: "وعد إن الغلط مش هيتكرر." }
      ]
    }
  ]
};
