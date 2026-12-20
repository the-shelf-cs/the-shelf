/* ==========================================================================
   SOFTWARE ENGINEERING — Arabic explanation of lecture 1

   Introduction to Software Engineering. Same section order and the same
   section count as the English lecture: eighteen sections, then the key terms,
   the oral answers, the checks and the revision points.

   The slide figures are not redrawn here. The Arabic side of the page takes
   every figure from the original lecture as it is, and this file only carries
   the explanation.
   ========================================================================== */
(function () {
  var S = (window.SUBJECTS || {})["software-engineering"];
  if (!S || !S.lectures || !S.lectures[0]) return;

  S.lectures[0].arabic = {
  "bigPicture": "المحاضرة دي بتفتح الكورس. بتعرّف السوفتوير والـ software engineering، وبتعدّد إيه اللي بيخلي السوفتوير كويس، وبتوضّح كام نوع من الأنظمة موجود، وبتقدّم الجانب المهني والأخلاقي من الشغل. وبعد كده بتمشي على الأنشطة الأربعة اللي كل software process فيه، وبتقفل بتلات case studies — الـ insulin pump وMentcare ومحطة الطقس — والكورس بيرجع لهم بعدين. وأهميتها إن كل فصل جاي، سواء processes أو agile أو requirements أو modelling وarchitecture، مبني على التعريفات والأمثلة دي.",
  "sections": [
    {
      "heading": "خطة الكورس والموضوعات",
      "define": "الـ **course outline** على السلايد 2 بيسرد فصول الكورس بترتيب الدكتور: Chapter 1 Introduction، وChapter 2 Software Processes، وChapter 3 Agile Software Development، وChapter 4 Requirements Engineering، وChapter 6 Business Model، وChapter 5 System Modeling، وChapter 6 Architectural Design، وChapter 7 Design and Implementation.",
      "explain": "المحاضرة دي هي Chapter 1. والسلايد 4 بيسرد تلات موضوعات فيها: **professional software development** (يعني إيه software engineering)، و**software engineering ethics** (مقدمة قصيرة عن القضايا الأخلاقية اللي بتأثر على الـ software engineering)، و**case studies** (مقدمة عن تلات أمثلة بتستخدم في الفصول الجاية).",
      "example": "الخطة بتدي الكورس مسار ثابت: العمليات الأول، وبعدها الـ agile methods، وبعدها الـ requirements، وبعدها الـ modelling والـ architecture، وبعدها الـ design والـ implementation. والمحاضرة دي بس بتجهّز المفردات للمسار ده.",
      "connect": "دي نقطة الدخول للكورس كله، فمفيش حاجة قبلها. والتلات موضوعات اللي على السلايد 4 هما التلات أجزاء بتاعة المحاضرة اللي تحت.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Chapter",
            "العنوان في الخطة (السلايد 2)"
          ],
          "rows": [
            [
              "1",
              "Introduction"
            ],
            [
              "2",
              "Software Processes"
            ],
            [
              "3",
              "Agile Software Development"
            ],
            [
              "4",
              "Requirements Engineering"
            ],
            [
              "6",
              "Business Model"
            ],
            [
              "5",
              "System Modeling"
            ],
            [
              "6",
              "Architectural Design"
            ],
            [
              "7",
              "Design and Implementation"
            ]
          ],
          "caption": "الخطة زي ما السلايد 2 بيرقّمها بالظبط"
        },
        {
          "type": "note",
          "title": "رقمين لنفس الفصل",
          "text": "الخطة بتكرر Chapter 6 مرتين، مرة Business Model ومرة Architectural Design، وبتسرد Chapter 5 System Modeling بعد Chapter 6 Business Model. وده متنقل زي ما هو مطبوع من غير إعادة ترقيم."
        }
      ]
    },
    {
      "heading": "إيه هو الـ software engineering",
      "define": "الـ **software engineering** تخصص هندسي بيهتم بكل جوانب إنتاج السوفتوير، من المراحل الأولى لـ system specification لحد صيانة النظام بعد ما يدخل الخدمة.",
      "explain": "السلايد 6 بيقسّم التعريف لجزئين. الـ **engineering discipline** معناها استخدام نظريات وطرق مناسبة لحل المشاكل، مع مراعاة القيود التنظيمية والمالية. والـ **all aspects of software production** معناها مش العملية التقنية للتطوير بس، كمان إدارة المشروع وتطوير الأدوات والطرق اللي بتدعم إنتاج السوفتوير.",
      "example": "فريق بيكتب كود بس بيعمل programming. أما فريق بيخطط الميزانية ويختار طريقة شغل ويبني أدوات تدعم الشغل ويخلّي النظام شغال بعد الإطلاق، فده بيعمل software engineering بمعنى السلايد ده.",
      "connect": "ده التعريف الأساسي. والقسم اللي جاي بيعرّف الحاجة اللي بتتعملها الهندسة دي، وهي السوفتوير نفسه."
    },
    {
      "heading": "إيه هو السوفتوير، والـ generic مقابل الـ bespoke",
      "define": "الـ **software** هو برامج الكمبيوتر والمستندات المرتبطة بيها. ومنتجات السوفتوير ممكن تتطور لعميل معيّن أو لسوق عام. والمنتج الـ **generic** بيتطور عشان يتباع لمجموعة عملاء مختلفين. والمنتج الـ **bespoke (custom)** بيتطور لعميل واحد حسب الـ specification بتاعته.",
      "explain": "السلايد 7 بيعرض التعريف كصورة كمبيوتر مع رصة كتب: برامج زائد مستندات. والسلايد 8 بيدي نوعين المنتج. المنتجات الـ generic أنظمة مستقلة بتتسوّق وتتباع لأي عميل عايز يشتريها، زي برامج الكمبيوتر الشخصي مثل برامج الجرافيكس وأدوات إدارة المشاريع، وبرامج لأسواق معيّنة زي أنظمة مواعيد أطباء الأسنان. والمنتجات الـ customized بيطلبها عميل معيّن عشان تلبي احتياجاته، زي أنظمة التحكم المدمجة، وبرامج المراقبة الجوية، وأنظمة مراقبة المرور.",
      "example": "برنامج جرافيكس بيتباع في محل هو generic. أما سوفتوير مركز مراقبة جوية، مكتوب على متطلبات المركز ده، فهو customized.",
      "connect": "الفرق مهم أكتر حاجة في مين بيملك الـ specification، وده القسم اللي جاي.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "النوع",
            "المعنى",
            "أمثلة السلايد 8"
          ],
          "rows": [
            [
              "Generic products",
              "أنظمة مستقلة بتتسوّق وتتباع لأي عميل عايز يشتريها.",
              "برامج PC زي برامج الجرافيكس وأدوات إدارة المشاريع؛ وبرامج لأسواق معيّنة زي أنظمة مواعيد أطباء الأسنان."
            ],
            [
              "Customized products",
              "سوفتوير بيطلبه عميل معيّن عشان يلبي احتياجاته.",
              "أنظمة تحكم مدمجة، وبرامج مراقبة جوية، وأنظمة مراقبة مرور."
            ]
          ],
          "caption": "السلايدين 7 و8. السلايد 7 بيسمّي النوع التاني bespoke (custom)، والسلايد 8 بيسميه customized."
        }
      ]
    },
    {
      "heading": "مين بيملك الـ product specification",
      "define": "الـ **specification** هي بيان اللي المفروض السوفتوير يعمله. في المنتجات الـ **generic** بيملكها مطوّر السوفتوير، وقرارات تغيير السوفتوير بياخدها المطوّر. وفي المنتجات الـ **customized** بيملكها العميل، والعميل هو اللي بياخد قرارات التغييرات المطلوبة في السوفتوير.",
      "explain": "الملكية بتحدد مين بيتحكم في التغيير. مطوّر منتج generic بيقرر لوحده يضيف أو يعدّل إيه. أما في منتج customized فالمطوّر بيبني اللي الـ specification بتاعة العميل بتقوله، والعميل هو اللي بيوافق على التغييرات.",
      "example": "لو حزمة مواعيد أسنان محتاجة تقرير جديد، المطوّر اللي بيبيعها لعيادات كتير هو اللي يقرر يضيفه ولا لأ. ولو نظام مراقبة جوية عند عميل معيّن محتاج تقرير جديد، العميل هو اللي بيقرر.",
      "connect": "ده بيتبع نوعي المنتج اللي في القسم اللي فات، وبيفسّر ليه شغل الـ requirements بيتعامل بحرص كده في الفصول الجاية."
    },
    {
      "heading": "الخصائص الأساسية للسوفتوير الكويس",
      "define": "السلايدات بتسمّي أربع خصائص أساسية للسوفتوير الكويس: **maintainability**، و**dependability and security**، و**efficiency**، و**acceptability**.",
      "explain": "الـ **maintainability**: السوفتوير لازم يتكتب بحيث يقدر يتطور ويواكب احتياجات العملاء المتغيرة، ودي خاصية حرجة لأن تغيير السوفتوير نتيجة حتمية لبيئة عمل متغيرة. والـ **dependability and security**: الـ dependability بتشمل الـ reliability والـ security والـ safety، والمستخدمين الخبثاء المفروض ما يقدروش يوصلوا للنظام أو يضرّوه. والـ **efficiency**: السوفتوير ما يستخدمش موارد النظام بشكل مسرف زي الذاكرة ودورات المعالج، فالـ efficiency بتشمل سرعة الاستجابة ووقت المعالجة واستهلاك الذاكرة. والـ **acceptability**: السوفتوير لازم يكون مقبول لنوع المستخدمين اللي اتصمم ليهم، يعني مفهوم وقابل للاستخدام ومتوافق مع الأنظمة التانية اللي بيستخدموها.",
      "example": "نظام صح النهاردة بس مكتوب بحيث محدش يقدر يغيّره بيفشل في الخاصية الأولى. ونظام شغال بس مستخدم خبيث يقدر يضرّه بيفشل في التانية.",
      "connect": "السلايد 34 بعدين بيكرر نفس الفكرة في الـ FAQ: السوفتوير الكويس بيقدّم الوظائف والأداء المطلوبين، ويكون maintainable وdependable وusable.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "خاصية المنتج",
            "الوصف"
          ],
          "rows": [
            [
              "Maintainability",
              "السوفتوير لازم يتكتب بحيث يقدر يتطور ويواكب احتياجات العملاء المتغيرة. ودي خاصية حرجة لأن تغيير السوفتوير نتيجة حتمية لبيئة عمل متغيرة."
            ],
            [
              "Dependability and security",
              "الـ dependability بتشمل Reliability وSecurity وSafety. والمستخدمين الخبثاء المفروض ما يقدروش يوصلوا للنظام أو يضرّوه."
            ],
            [
              "Efficiency",
              "السوفتوير ما يستخدمش موارد النظام بشكل مسرف زي الذاكرة ودورات المعالج. فالـ efficiency بتشمل سرعة الاستجابة ووقت المعالجة واستهلاك الذاكرة."
            ],
            [
              "Acceptability",
              "السوفتوير لازم يكون مقبول لنوع المستخدمين اللي اتصمم ليهم: مفهوم، وقابل للاستخدام، ومتوافق مع الأنظمة اللي بيستخدموها."
            ]
          ],
          "caption": "السلايد 10"
        }
      ]
    },
    {
      "heading": "تنوع الـ software engineering وأنواع التطبيقات",
      "define": "الـ **software engineering diversity** هي إن فيه أنواع مختلفة كتير من أنظمة السوفتوير، ومفيش مجموعة تقنيات عالمية تنطبق على كلهم.",
      "explain": "الطرق والأدوات المستخدمة بتعتمد على نوع التطبيق اللي بيتطور، ومتطلبات العميل، وخلفية فريق التطوير. والسلايدين 13 و14 بيسردوا ست أنواع تطبيقات: stand-alone applications، وinteractive transaction-based applications، وembedded control systems، وentertainment systems، وdata collection systems، وsystems of systems.",
      "example": "موقع تجارة إلكترونية هو interactive transaction-based application. والسوفتوير اللي جوّه مضخة أنسولين هو embedded control system. ومحطة أرصاد بتبعت قراءات لنظام تاني هي data collection system.",
      "connect": "التنوع هو السبب إن القسم اللي جاي بيقدر يدي مبادئ تنطبق على كل نوع، مش طريقة واحدة للكل.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "نوع التطبيق",
            "وصف السلايد"
          ],
          "rows": [
            [
              "Stand-alone applications",
              "أنظمة تطبيقات بتشتغل على كمبيوتر محلي، زي PC. فيها كل الوظائف اللازمة ومش محتاجة اتصال بشبكة."
            ],
            [
              "Interactive transaction-based applications",
              "تطبيقات بتشتغل على كمبيوتر بعيد وبيوصلها المستخدمون من أجهزتهم أو تيرمينالاتهم. ودي بتشمل تطبيقات الويب زي تطبيقات التجارة الإلكترونية."
            ],
            [
              "Embedded control systems",
              "أنظمة تحكم بالسوفتوير بتحكم وتدير أجهزة هاردوير. وعدديّاً، غالباً عددها أكتر من أي نوع تاني."
            ],
            [
              "Entertainment systems",
              "أنظمة للاستخدام الشخصي أساساً وهدفها ترفيه المستخدم."
            ],
            [
              "Data collection systems",
              "أنظمة بتجمع بيانات من الـ environment وتبعتها لنظام تاني للمعالجة."
            ],
            [
              "Systems of systems",
              "أنظمة مكوّنة من عدد من أنظمة السوفتوير التانية، وبعضها ممكن يكون منتجات generic زي نظام ERP."
            ]
          ],
          "caption": "السلايدين 13 و14"
        }
      ]
    },
    {
      "heading": "أساسيات الـ software engineering",
      "define": "الـ **fundamentals** هي المبادئ اللي بتنطبق على كل أنواع أنظمة السوفتوير، مهما كانت تقنيات التطوير المستخدمة.",
      "explain": "السلايد 15 بيدي أربعة. الأنظمة لازم تتطور باستخدام عملية تطوير متدارة ومفهومة، وعمليات مختلفة بتستخدم لأنواع مختلفة من السوفتوير. والـ dependability والـ performance مهمين لكل أنواع الأنظمة. وفهم وإدارة الـ software specification والـ requirements، يعني السوفتوير المفروض يعمل إيه، مهمين. وإنك تعيد استخدام سوفتوير اتطور قبل كده بدل ما تكتب سوفتوير جديد، لما يكون ده مناسب.",
      "example": "لعبة وcontroller حرج من ناحية السلامة بيستخدموا عمليات مختلفة، لكن الاتنين محتاجين عملية متدارة، والاتنين محتاجين متطلباتهم مفهومة.",
      "connect": "ده بيجاوب على مشكلة التنوع اللي في القسم اللي فات: التقنيات بتختلف، لكن المبادئ الأربعة دي ما بتختلفش.",
      "blocks": [
        {
          "type": "list",
          "ordered": true,
          "items": [
            "طوّر بعملية تطوير متدارة ومفهومة.",
            "الـ dependability والـ performance مهمين لكل أنواع الأنظمة.",
            "افهم وأدر الـ software specification والـ requirements.",
            "أعد استخدام سوفتوير موجود بالفعل، لما يكون ده مناسب."
          ]
        }
      ]
    },
    {
      "heading": "أخلاقيات الـ software engineering والمسؤولية المهنية",
      "define": "الـ **software engineering ethics** هي إن الـ software engineering فيها مسؤوليات أوسع من مجرد تطبيق المهارات التقنية.",
      "explain": "السلايد 17 بيقول إن المهندسين لازم يتصرفوا بأمانة وبطريقة مسؤولة أخلاقياً عشان يتعاملوا كمتخصصين، وإن السلوك الأخلاقي أكتر من الالتزام بالقانون: هو اتباع مجموعة مبادئ صحيحة أخلاقياً. والسلايدين 18 و19 بيسردوا أربع **issues of professional responsibility**. الـ **confidentiality**: احترم سرية أصحاب العمل أو العملاء سواء اتوقّع اتفاق رسمي أو لأ. والـ **competence**: ما تزوّدش في وصف مستوى كفاءتك وما تقبلش شغل برّه كفاءتك وأنت عارف. والـ **intellectual property rights**: اعرف القوانين المحلية في البراءات والـ copyright وغيرها، واحمي الملكية الفكرية لأصحاب العمل والعملاء. والـ **computer misuse**: ما تستخدمش مهاراتك التقنية في إساءة استخدام أجهزة ناس تانية، وده بيمتد من حاجات بسيطة زي اللعب على جهاز صاحب العمل لحد حاجات خطيرة جداً زي نشر الفيروسات.",
      "example": "مهندس بينسخ بيانات عميل خاصة على لابتوب شخصي بيكسر السرية حتى لو مفيش عقد بيقول كده. ومهندس بيقبل مهمة في مجال مش عارفه بيكسر قاعدة الكفاءة.",
      "connect": "ده تاني موضوع من تلاتة في المحاضرة. وهو واقف لوحده بعيد عن الأقسام التقنية اللي بعديه، واللي بترجع لعملية السوفتوير.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "القضية",
            "المفروض المهندسين يعملوا إيه"
          ],
          "rows": [
            [
              "Confidentiality",
              "يحترموا سرية أصحاب العمل أو العملاء، سواء اتوقّع اتفاق سرية رسمي أو لأ."
            ],
            [
              "Competence",
              "ما يزوّدوش في وصف مستوى كفاءتهم، وما يقبلوش شغل برّه كفاءتهم وهم عارفين."
            ],
            [
              "Intellectual property rights",
              "يعرفوا القوانين المحلية في استخدام الملكية الفكرية زي البراءات والـ copyright، ويضمنوا حماية ملكية أصحاب العمل والعملاء."
            ],
            [
              "Computer misuse",
              "ما يستخدموش مهاراتهم التقنية في إساءة استخدام أجهزة ناس تانية. والإساءة بتمتد من حاجة بسيطة (اللعب على جهاز صاحب العمل) لحد خطيرة جداً (نشر الفيروسات)."
            ]
          ],
          "caption": "السلايد 18"
        }
      ]
    },
    {
      "heading": "الأنشطة الأربعة للـ software process",
      "define": "الـ **software process** هو مجموعة أنشطة هدفها تطوير السوفتوير أو تطويره على مر الزمن. والأنشطة العامة في كل عمليات السوفتوير هي **software specification**، و**software development**، و**software validation**، و**software evolution**.",
      "explain": "السلايد 20 بيعرّف كل واحد. الـ specification: العملاء والمهندسين بيحددوا السوفتوير اللي هيتعمل والقيود على تشغيله. والـ development: السوفتوير بيتصمم ويتبريمج. والـ validation: السوفتوير بيتفحص للتأكد إنه اللي العميل بيطلبه. والـ evolution: السوفتوير بيتعدّل عشان يعكس احتياجات العملاء والسوق المتغيرة. والسلايدات 21 و24 و29 و32 سلايدات فاصلة بتقدّم كل نشاط بدوره: specification، وdesign and implementation، وvalidation، وevolution.",
      "example": "في نظام عيادة: الـ specification هي الاتفاق على المفروض النظام يعمل إيه، والـ development بناء النظام، والـ validation التأكد منه على اللي العيادة عايزاه، والـ evolution تغييره لما قواعد العيادة تتغير.",
      "connect": "الأنشطة الأربعة دول هما إطار الأربع أقسام الجاية، وهم ماشيين بالترتيب.",
      "blocks": [
        {
          "type": "list",
          "ordered": true,
          "items": [
            "**Software specification:** العملاء والمهندسين بيحددوا السوفتوير والقيود على تشغيله.",
            "**Software development:** السوفتوير بيتصمم ويتبريمج.",
            "**Software validation:** السوفتوير بيتفحص للتأكد إنه اللي العميل بيطلبه.",
            "**Software evolution:** السوفتوير بيتعدّل عشان يعكس احتياجات العملاء والسوق المتغيرة."
          ]
        }
      ]
    },
    {
      "heading": "الـ software specification وعملية الـ requirements engineering",
      "define": "الـ **software specification** هي عملية تحديد الخدمات المطلوبة والقيود على تشغيل النظام وتطويره.",
      "explain": "السلايد 22 بيسرد الـ **requirements engineering process** بتلات أنشطة: **requirements elicitation and analysis**، اللي بتسأل أصحاب المصلحة بيطلبوا أو بيتوقعوا إيه من النظام؛ و**requirements specification**، اللي بتعرّف المتطلبات بالتفصيل؛ و**requirements validation**، اللي بتتحقق من صحة المتطلبات. والسلايد 23 بيرسم العملية كرسمة.",
      "example": "في الرسمة، الـ elicitation and analysis بتطلّع system descriptions وتغذي الـ specification. والـ specification بتطلّع user and system requirements وتغذي الـ validation، والـ validation بترجّع شغل للـ specification. والـ system descriptions والـ user and system requirements والـ validation كلهم بيوصلوا للـ requirements document.",
      "connect": "ده أول نشاط من الأربعة. والفصل الرابع في الكورس بياخده بالتفصيل الكامل."
    },
    {
      "heading": "الـ software design والـ implementation",
      "define": "الـ **software design and implementation** هي عملية تحويل الـ system specification لنظام قابل للتنفيذ. والـ **software design** بتصمم تركيب سوفتوير بيحقق الـ specification. والـ **implementation** بتترجم التركيب ده لبرنامج قابل للتنفيذ.",
      "explain": "السلايد 25 بيقول إن النشاطين مرتبطين جداً وممكن يتداخلوا. والسلايد 27 بيسرد أربع **design activities**: architectural design، وdatabase design، وinterface design، وcomponent selection and design. والسلايد 28 بيضيف إن السوفتوير بيتنفذ إما بتطوير برنامج أو برامج، أو بإعداد (configuring) نظام تطبيقات، وإن البرمجة نشاط فردي مفيش له عملية موحدة، وإن الـ **debugging** هو نشاط إيجاد أخطاء البرنامج وتصحيحها.",
      "example": "برنامج بنكي محتاج تركيب عام (architectural design)، وجداول للحسابات (database design)، والعقد المتفق عليه بين أجزائه (interface design)، واختيار بين إعادة استخدام مكتبة أو كتابة component (component selection and design).",
      "connect": "الـ design بياخد الـ specification من القسم اللي فات كمدخل. ومخرَجه هو اللي السلايد 26 بيوضحه: أربع specifications الـ implementation بيحوّلها لكود.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "نشاط التصميم",
            "بيعمل إيه (السلايد 27)"
          ],
          "rows": [
            [
              "Architectural design",
              "بيحدد التركيب العام للنظام، والمكونات الرئيسية (subsystems أو modules)، والعلاقات بينها، وإزاي موزّعة."
            ],
            [
              "Database design",
              "بيصمم تراكيب بيانات النظام وإزاي تتمثل في database."
            ],
            [
              "Interface design",
              "بيعرّف الـ interfaces بين مكونات النظام."
            ],
            [
              "Component selection and design",
              "بيدوّر على components قابلة لإعادة الاستخدام. ولو مش موجودة، بيصمم إزاي هتشتغل."
            ]
          ],
          "caption": "السلايد 27"
        }
      ]
    },
    {
      "heading": "الـ software validation ومراحل الـ testing",
      "define": "الـ **verification and validation (V & V)** هدفها توري إن النظام بيطابق الـ specification بتاعته وبيحقق متطلبات عميله.",
      "explain": "وده بيشمل عمليات الفحص والمراجعة والـ system testing. والـ **system testing** فيها تنفيذ النظام بحالات اختبار مستخرجة من الـ specification للبيانات الحقيقية اللي هتتعالج. والـ testing هو أكتر نشاط V & V استخداماً (السلايد 30). والسلايد 31 بيدي تلات **testing stages**: **component testing**، حيث المكونات الفردية بتتختبر لوحدها وممكن تكون functions أو objects؛ و**system testing**، اللي بيختبر النظام ككل؛ و**customer testing (acceptance testing)**، اللي بيختبر ببيانات العميل للتأكد إن النظام بيحقق احتياجاته.",
      "example": "function بتجمع سعرين بتتختبر لوحدها الأول (component testing)، وبعدها عربة الشراء كلها بتتختبر (system testing)، وبعدها العميل بيشغّلها بأوردرات حقيقية (acceptance testing).",
      "connect": "الـ validation بتفحص شغل قسم الـ design والـ implementation على الـ specification اللي في قسم الـ specification، وده بيقفل الحلقة بينهم.",
      "blocks": [
        {
          "type": "list",
          "ordered": true,
          "items": [
            "**Component testing:** المكونات الفردية بتتختبر لوحدها؛ والمكونات ممكن تكون functions أو objects.",
            "**System testing:** اختبار النظام ككل.",
            "**Customer testing (acceptance testing):** اختبار ببيانات العميل للتأكد إن النظام بيحقق احتياجاته."
          ]
        }
      ]
    },
    {
      "heading": "الـ software evolution",
      "define": "الـ **software evolution** هي تغيير النظام استجابة لاحتياجات العملاء المتغيرة.",
      "explain": "السلايد 33 بيقول إن تغيير السوفتوير حتمي، وبيدي خمس أسباب: متطلبات جديدة بتظهر لما السوفتوير يتستخدم، وبيئة العمل بتتغير، وأخطاء لازم تتصلح، وكمبيوترات ومعدات جديدة بتتضاف للنظام، وأداء النظام أو موثوقيته ممكن يحتاجوا تحسين.",
      "example": "محل بيضيف طريقة دفع جديدة. السوفتوير لازم يتغير، مع إنه كان كامل وقت التسليم.",
      "connect": "ده بيفسّر ليه الـ maintainability، أول خاصية أساسية، بتتسمى حرجة.",
      "blocks": [
        {
          "type": "list",
          "items": [
            "متطلبات جديدة بتظهر لما السوفتوير يتستخدم.",
            "بيئة العمل بتتغير.",
            "أخطاء لازم تتصلح.",
            "كمبيوترات ومعدات جديدة بتتضاف للنظام.",
            "أداء النظام أو موثوقيته ممكن يحتاجوا تحسين."
          ]
        }
      ]
    },
    {
      "heading": "أسئلة متكررة عن الـ software engineering",
      "define": "الـ **frequently asked questions** على السلايدين 34 و35 هي تلخيص الدكتور للمحاضرة في تسعة أزواج سؤال وجواب.",
      "explain": "الأجوبة بتكرر أقسام سابقة: السوفتوير، وخصائص السوفتوير الكويس، وتعريف الـ software engineering، والأنشطة الأربعة الأساسية. وبتضيف خمس نقط جديدة: الفرق عن علوم الكمبيوتر، والفرق عن هندسة النظم، والتحديات الرئيسية، والتكاليف، وأحسن التقنيات.",
      "example": "جواب التكاليف بيقول تقريباً 60% من تكاليف السوفتوير تكاليف تطوير و40% تكاليف اختبار، وإن تكاليف الـ evolution للسوفتوير المخصص بتتعدى تكاليف التطوير كتير.",
      "connect": "القسم ده بيلم المحاضرة كلها في جدول واحد قبل ما تبدأ الـ case studies.",
      "blocks": [
        {
          "type": "note",
          "title": "الـ 60 والـ 40 نسبة لإيه",
          "text": "السلايد مش بيقول الـ 60% تطوير والـ 40% اختبار نسبتهم من إيه. والأرقام متسجلة زي ما هي مطبوعة."
        }
      ]
    },
    {
      "heading": "التلات case studies",
      "define": "المحاضرة بتقدّم تلات **case studies** بتستخدم في الفصول الجاية: **a personal insulin pump**، و**a mental health care patient management system (Mentcare)**، و**a wilderness weather station**.",
      "explain": "السلايد 37 بيدي كل واحد في سطر. الـ insulin pump نظام مدمج بيستخدمه مرضى السكر للحفاظ على التحكم في سكر الدم. والـ Mentcare نظام بيستخدم للاحتفاظ بسجلات الناس اللي بيتلقوا رعاية لمشاكل الصحة النفسية. ومحطة الطقس نظام جمع بيانات بيجمع بيانات عن الأحوال الجوية في مناطق بعيدة.",
      "example": "دول تلات أنواع تطبيقات مختلفة من القايمة اللي فوق: embedded control system، ونظام معلومات طبي، وdata collection system.",
      "connect": "بينقلوا فكرة التنوع من الأول لحالات ملموسة. والتلات أقسام الجاية بياخدوا كل واحد بدوره.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Case study",
            "نوع النظام (السلايد 37)"
          ],
          "rows": [
            [
              "A personal insulin pump",
              "نظام مدمج في مضخة أنسولين بيستخدمها مرضى السكر للحفاظ على التحكم في سكر الدم."
            ],
            [
              "A mental health care patient management system",
              "Mentcare: نظام بيستخدم للاحتفاظ بسجلات الناس اللي بيتلقوا رعاية لمشاكل الصحة النفسية."
            ],
            [
              "A wilderness weather station",
              "نظام جمع بيانات بيجمع بيانات عن الأحوال الجوية في مناطق بعيدة."
            ]
          ],
          "caption": "السلايد 37"
        }
      ]
    },
    {
      "heading": "case study: نظام تحكم مضخة الأنسولين",
      "define": "نظام تحكم مضخة الأنسولين بيجمع بيانات من حساس سكر الدم وبيحسب كمية الأنسولين المطلوب حقنها.",
      "explain": "السلايد 38 بيدي قواعده. الحساب مبني على معدل تغير مستوى سكر الدم. والنظام بيبعت إشارات لمضخة دقيقة (micro-pump) عشان توصّل الجرعة الصح. وهو **safety-critical system**، لأن انخفاض سكر الدم ممكن يؤدي لخلل في المخ وغيبوبة وموت، وارتفاع سكر الدم له نتائج على المدى الطويل زي تلف العين والكلى. والسلايد 39 بيعرض الـ hardware architecture.",
      "example": "في الرسمة على السلايد 39 الـ needle assembly بتوصل للمضخة، والحساس والساعة بيغذّوا الـ controller. والـ controller بيبعت للمضخة والإنذار والشاشتين. والشريط الأعلى في الإطار هو خزان الأنسولين، والشريط الأسفل هو مصدر الطاقة.",
      "connect": "ده النظام اللي الـ dependability من قسم الخصائص بتهم فيه أكتر حاجة، لأن الجرعة الغلط بتضر إنسان."
    },
    {
      "heading": "case study: Mentcare",
      "define": "الـ **Mentcare** نظام معلومات مرضى لدعم رعاية الصحة النفسية. وهو نظام معلومات طبي بيحتفظ بمعلومات عن المرضى اللي بيعانوا من مشاكل الصحة النفسية والعلاجات اللي اتلقوها.",
      "explain": "السلايد 40 بيضيف حقيقتين. معظم مرضى الصحة النفسية مش محتاجين علاج مستشفى مخصص لكن محتاجين يحضروا عيادات متخصصة بانتظام، ويقابلوا دكتور عنده معرفة مفصلة بمشاكلهم. وعشان يسهّلوا على المرضى الحضور، العيادات دي مش بتتعمل في المستشفيات بس: ممكن تتعمل كمان في عيادات محلية أو مراكز مجتمعية.",
      "example": "مريض بيروح عيادة في مركز مجتمعي. فالنظام لازم يخلّي سجله متاح برّه المستشفى كمان.",
      "connect": "الـ Mentcare بيرجع في فصول الـ requirements كمثال على أصحاب المصلحة والـ use cases وبيانات المتطلبات."
    },
    {
      "heading": "case study: محطة الطقس في المناطق البعيدة",
      "define": "حالة **محطة الطقس في المناطق البعيدة** هي خطة حكومية لنشر مئات من محطات الطقس في مناطق بعيدة في بلد فيه مساحات برية كبيرة.",
      "explain": "السلايد 41 بيقول إن المحطات بتجمع بيانات من مجموعة أجهزة بتحسب الحرارة والضغط، وأشعة الشمس، والأمطار، وسرعة الرياح واتجاهها. وكل محطة فيها أجهزة بتحسب سرعة الرياح واتجاهها، وحرارة الأرض والهواء، والضغط الجوي، والأمطار على مدى 24 ساعة. وكل جهاز بيتحكم فيه نظام سوفتوير بياخد قراءات دورية ويدير البيانات المجمعة من الأجهزة.",
      "example": "جهاز واحد بيقرا حرارة الهواء على فترات منتظمة وبيخزّن القراءات عشان المحطة تبعتها.",
      "connect": "ده الـ data collection system من قايمة أنواع التطبيقات، وبيقفل مجموعة التلات حالات."
    }
  ],
  "keyTerms": [
    {
      "term": "Software engineering",
      "definition": "تخصص هندسي بيهتم بكل جوانب إنتاج السوفتوير، من الـ system specification لحد صيانة النظام بعد ما يدخل الخدمة."
    },
    {
      "term": "Software",
      "definition": "برامج الكمبيوتر والمستندات المرتبطة بيها."
    },
    {
      "term": "Generic product",
      "definition": "نظام مستقل بيتطور عشان يتباع لمجموعة عملاء مختلفين؛ والـ specification بتاعته ملك المطوّر."
    },
    {
      "term": "Bespoke (customized) product",
      "definition": "سوفتوير بيتطور لعميل واحد حسب الـ specification بتاعته؛ والعميل بيملك الـ specification."
    },
    {
      "term": "Maintainability",
      "definition": "الخاصية اللي بتخلي السوفتوير يقدر يتطور ويواكب احتياجات العملاء المتغيرة."
    },
    {
      "term": "Dependability",
      "definition": "مجموعة خصائص بتشمل الـ reliability والـ security والـ safety."
    },
    {
      "term": "Embedded control system",
      "definition": "نظام تحكم بالسوفتوير بيحكم ويدير أجهزة هاردوير."
    },
    {
      "term": "System of systems",
      "definition": "نظام مكوّن من عدد من أنظمة سوفتوير تانية، وبعضها ممكن يكون منتجات generic زي نظام ERP."
    },
    {
      "term": "Software process",
      "definition": "مجموعة أنشطة هدفها تطوير السوفتوير أو تطوره على مر الزمن."
    },
    {
      "term": "Software specification",
      "definition": "عملية تحديد الخدمات المطلوبة والقيود على تشغيل النظام وتطويره."
    },
    {
      "term": "Verification and validation (V & V)",
      "definition": "إثبات إن النظام بيطابق الـ specification بتاعته وبيحقق متطلبات عميله."
    },
    {
      "term": "Component testing",
      "definition": "اختبار المكونات الفردية لوحدها؛ والمكونات ممكن تكون functions أو objects."
    },
    {
      "term": "Acceptance testing",
      "definition": "اختبار ببيانات العميل للتأكد إن النظام بيحقق احتياجاته؛ وبيتسمى كمان customer testing."
    },
    {
      "term": "Debugging",
      "definition": "نشاط إيجاد أخطاء البرنامج وتصحيحها."
    },
    {
      "term": "Safety-critical system",
      "definition": "نظام فشله ممكن يسبب ضرر جاد؛ والـ insulin pump هو مثال المحاضرة."
    }
  ],
  "oral": [
    {
      "concept": "إيه هو الـ software engineering؟",
      "answer": "الـ software engineering تخصص هندسي بيهتم بكل جوانب إنتاج السوفتوير، من المراحل الأولى للـ system specification لحد صيانة النظام بعد ما يدخل الخدمة. وبيستخدم نظريات وطرق مناسبة لحل المشاكل مع مراعاة القيود التنظيمية والمالية. وهو مش العملية التقنية للتطوير بس، كمان إدارة المشروع وتطوير الأدوات والطرق اللي بتدعم الإنتاج."
    },
    {
      "concept": "إيه الفرق بين المنتجات الـ generic والـ customized؟",
      "answer": "المنتجات الـ generic أنظمة مستقلة بتتباع لأي عميل عايز يشتريها، والمطوّر هو اللي بيملك الـ specification وبيقرر التغييرات. والمنتجات الـ customized بيطلبها عميل معيّن عشان تلبي احتياجاته، والعميل هو اللي بيملك الـ specification وبيقرر التغييرات. وبرامج الجرافيكس للـ PC هي generic، وبرامج المراقبة الجوية customized."
    },
    {
      "concept": "إيه هي الخصائص الأساسية للسوفتوير الكويس؟",
      "answer": "أربعة: maintainability، وdependability and security، وefficiency، وacceptability. الـ maintainability معناها إن السوفتوير يقدر يتطور ويواكب الاحتياجات المتغيرة، ودي حرجة لأن التغيير حتمي. والـ dependability بتشمل reliability وsecurity وsafety، والـ efficiency معناها مفيش إسراف في الذاكرة ودورات المعالج، والـ acceptability معناها إنه مفهوم وقابل للاستخدام ومتوافق مع الأنظمة اللي المستخدمين بيستخدموها."
    },
    {
      "concept": "إيه هي الأنشطة الأربعة الأساسية في الـ software process؟",
      "answer": "هي software specification، وsoftware development، وsoftware validation، وsoftware evolution. الـ specification بتعرّف السوفتوير والقيود عليه، والـ development بتصممه وتبريمجه، والـ validation بتتحقق إنه اللي العميل بيطلبه، والـ evolution بتعدّله مع تغيّر احتياجات العملاء والسوق."
    },
    {
      "concept": "إيه هي قضايا المسؤولية المهنية في أخلاقيات الـ software engineering؟",
      "answer": "السلايدات بتدي أربعة: confidentiality، وcompetence، وintellectual property rights، وcomputer misuse. المهندسين لازم يحترموا السرية حتى من غير اتفاق موقّع، وما يقبلوش شغل برّه كفاءتهم، ويحموا الملكية الفكرية لأصحاب العمل والعملاء، وما يسيئوش استخدام أجهزة ناس تانية، من اللعب البسيط لحد نشر الفيروسات."
    },
    {
      "concept": "إيه هي مراحل الـ testing؟",
      "answer": "تلاتة. الـ component testing بتختبر المكونات الفردية لوحدها، والـ system testing بتختبر النظام ككل، والـ customer أو acceptance testing بتستخدم بيانات العميل للتأكد إن النظام بيحقق احتياجاته."
    }
  ],
  "needsChecking": [
    {
      "text": "الـ course outline على السلايد 2 بيرقّم Chapter 6 مرتين (Business Model وArchitectural Design)، وبيعرض Chapter 5 System Modeling بعد Chapter 6 Business Model. وده متنقل زي ما هو مطبوع، من غير إعادة ترقيم ومن غير تصحيح.",
      "where": "السلايد 2"
    },
    {
      "text": "جواب تكاليف السوفتوير على السلايد 34 بيقول 60% تطوير و40% اختبار، لكن السلايد مش بيقول النسب دي من إجمالي إيه. والأرقام متنقلة زي ما هي.",
      "where": "السلايد 34"
    },
    {
      "text": "السلايد 7 بيسمّي النوع التاني bespoke (custom)، والسلايد 8 بيسميه customized. والمحاضرة بتحافظ على الاسمين زي ما السلايدات بتعمل، لأنهم نفس الفكرة.",
      "where": "السلايدين 7 و8"
    }
  ],
  "recap": [
    "الـ software engineering بتغطي كل جوانب إنتاج السوفتوير، من الـ specification للصيانة بعد الاستخدام.",
    "السوفتوير هو برامج زائد مستندات. المنتجات الـ generic ملك المطوّر، والـ customized ملك العميل.",
    "الخصائص الأربعة الأساسية هي maintainability، وdependability and security، وefficiency، وacceptability.",
    "مفيش تقنية عالمية. فيه ست أنواع تطبيقات، لكن أربع مبادئ أساسية بتنطبق على الكل.",
    "أربع قضايا أخلاقية: confidentiality، وcompetence، وintellectual property rights، وcomputer misuse.",
    "الأنشطة الأربعة في العملية: specification، وdevelopment (design and implementation)، وvalidation، وevolution.",
    "مراحل الـ testing: component، وsystem، وcustomer (acceptance).",
    "الـ case studies هي الـ insulin pump (embedded وsafety-critical)، والـ Mentcare (نظام معلومات مرضى)، ومحطة الطقس (data collection)."
  ]
};
})();
