/* ==========================================================================
   SOFTWARE ENGINEERING — Arabic explanation of lecture 2

   Software Processes. Same section order and the same section count as the
   English lecture: fifteen sections, then the key terms, the oral answers,
   the checks and the revision points.

   The slide figures are not redrawn here. The Arabic side of the page takes
   every figure from the original lecture as it is, and this file only carries
   the explanation.
   ========================================================================== */
(function () {
  var S = (window.SUBJECTS || {})["software-engineering"];
  if (!S || !S.lectures || !S.lectures[1]) return;

  S.lectures[1].arabic = {
  "bigPicture": "المحاضرة دي عن إزاي تطوير السوفتوير بيتنظّم في process. بتعرّف الـ software process، وبتسمّي الـ process models، وبعدها بتاخدهم واحد واحد: الـ waterfall ومعه الـ V-model، والـ incremental development والـ incremental delivery، والـ prototyping، والـ reuse-oriented development. وبتقفل بالـ Rational Unified Process كـ process حديث بيجمع جوانب من الموديلات اللي قبله. وأهميتها إن اختيار الـ process هو اللي بيحدد إزاي التغيير والمخاطر والـ documentation وfeedback العميل بيتعاملوا في مشروع حقيقي.",
  "sections": [
    {
      "heading": "الموضوعات والـ software process",
      "define": "الـ **software process** هو مجموعة منظمة من الأنشطة المطلوبة لتطوير نظام سوفتوير.",
      "explain": "السلايد 4 بيسرد أربع أنشطة: **specification**، بتحدد النظام المفروض يعمل إيه؛ و**design and implementation**، بتحدد تنظيم النظام وبتنفذه؛ و**validation**، بتتحقق إنه بيعمل اللي العميل عايزه؛ و**evolution**، بتغيّر النظام مع تغيّر احتياجات العميل. والسلايد 3 بيسرد موضوعات المحاضرة: الـ waterfall، والـ incremental development، والـ prototyping، والـ reuse-oriented models، والـ Rational Unified Process كمثال على software process حديث.",
      "example": "في نظام مكتبة: الـ specification بتقول النظام بيتعامل مع أنهي إعارات وغرامات، والـ design and implementation بيبنوه، والـ validation بتقيسه على احتياجات أمين المكتبة، والـ evolution بتضيف قاعدة جديدة السنة الجاية.",
      "connect": "الأنشطة الأربعة دول هما نفس الأربعة بتاعة المحاضرة اللي فاتت. والمحاضرة دي بتوضّح طرق مختلفة لترتيبهم في الزمن.",
      "blocks": [
        {
          "type": "list",
          "ordered": false,
          "items": [
            "**Specification:** تحديد اللي النظام المفروض يعمله.",
            "**Design and implementation:** تحديد تنظيم النظام وتنفيذه.",
            "**Validation:** التحقق إن النظام بيعمل اللي العميل عايزه.",
            "**Evolution:** تغيير النظام استجابةً لاحتياجات العميل المتغيرة."
          ]
        },
        {
          "type": "table",
          "head": [
            "الموضوع (السلايد 3)",
            "عنوانه في المحاضرة"
          ],
          "rows": [
            [
              "Software process models",
              "الـ waterfall، والـ incremental development، والـ prototyping، والـ reuse-oriented models."
            ],
            [
              "Process activities",
              "الأنشطة الأربعة: specification، وdesign and implementation، وvalidation، وevolution."
            ],
            [
              "Coping with change",
              "الـ incremental development والـ prototyping كطرق للتعامل مع التغيير."
            ],
            [
              "The Rational Unified Process",
              "مثال على process حديث بيجمع الموديلات السابقة."
            ]
          ],
          "caption": "السلايد 3"
        }
      ]
    },
    {
      "heading": "موديلات الـ software process",
      "define": "الـ **software process model**، اللي بيتسمى كمان Software Development Life Cycle أو SDLC model، هو تمثيل مجرّد لـ process.",
      "explain": "السلايد 6 بيقول إن الموديل بيعرض وصف للـ process من زاوية معيّنة. والسلايد 7 بيرسم أشهر الموديلات في دايرة حوالين كلمة Process models: الـ classical phase model (waterfall)، والـ iterative phase model (life cycle)، والـ V model، والـ incremental model، والـ prototyping (evolutionary SE)، والـ spiral model.",
      "example": "موديل الـ waterfall بيوصف الـ process كسلسلة مراحل. والـ incremental model بيوصف نفس الشغل كسلسلة نسخ. الاتنين بيوصفوا نفس الأنشطة من زاويتين مختلفتين.",
      "connect": "دي خريطة المحاضرة. والأقسام الجاية بتاخد الموديلات بترتيب السلايدات.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "الموديل (السلايد 7)",
            "فكرته"
          ],
          "rows": [
            [
              "Classical phase model (waterfall)",
              "مراحل منفصلة ومتتابعة، كل مرحلة تخلص قبل اللي بعدها."
            ],
            [
              "Iterative phase model (life cycle)",
              "نفس المراحل لكن بتتكرر في دورات."
            ],
            [
              "V model",
              "الـ waterfall مع أنشطة تحقق واختبار مقابلة لكل مرحلة."
            ],
            [
              "Incremental model",
              "النظام بيتبني كسلسلة إصدارات، كل واحد بيضيف وظائف."
            ],
            [
              "Prototyping (evolutionary SE)",
              "نسخة أولية بتتطور لحد ما تبقى النظام النهائي."
            ],
            [
              "Spiral model",
              "دورات متكررة كل واحدة فيها تحليل مخاطر."
            ]
          ],
          "caption": "السلايد 7. الموديلات الستة اللي السلايد بيسمّيها."
        }
      ]
    },
    {
      "heading": "الـ waterfall model",
      "define": "الـ **waterfall model** بيفصل بين مراحل الـ specification والـ development، كل مرحلة لوحدها وواضحة.",
      "explain": "السلايد 10 بيسرد خمس مراحل: requirements analysis and definition، وsystem and software design، وimplementation and unit testing، وintegration and system testing، وoperation and maintenance. ومن حيث المبدأ، المرحلة لازم تخلص قبل الانتقال للي بعدها.",
      "example": "الفريق بيخلّص مستند المتطلبات كامل قبل ما أي design يبدأ، ويخلّص الـ design كامل قبل ما يتكتب أي كود.",
      "connect": "ده أول موديل، وهو الأساس للـ V-model وللمشاكل اللي في القسم الجاي.",
      "blocks": [
        {
          "type": "list",
          "ordered": true,
          "items": [
            "Requirements analysis and definition",
            "System and software design",
            "Implementation and unit testing",
            "Integration and system testing",
            "Operation and maintenance"
          ]
        },
        {
          "type": "note",
          "title": "ملاحظة على الرسمة",
          "text": "رسمة الـ waterfall على السلايد 9 بتنزّل من requirements definition لحد operation and maintenance، وفي خطوط طالعة من تحت الدايرة راجعة للمراحل اللي فوق. وده بيوضّح إن الرجوع ممكن، لكن في الموديل نفسه المرحلة بتخلص قبل اللي بعدها."
        }
      ]
    },
    {
      "heading": "مشاكل الـ waterfall ومواضع استخدامه",
      "define": "المشكلة الأساسية في الـ **waterfall** هي صعوبة استيعاب التغيير بعد ما الـ process يكون بدأ.",
      "explain": "السلايد 11 بيشرح إن التقسيم الجامد للمشروع لمراحل منفصلة بيخلّي الاستجابة لتغيّر متطلبات العميل صعبة. وعشان كده الموديل مناسب بس لما المتطلبات مفهومة كويس والتغييرات خلال الـ design محدودة. والسلايد 12 بيقول إنه بيتستخدم أكتر في الأنظمة الـ embedded اللي السوفتوير فيها لازم يتعامل مع هاردوير، والأنظمة الحرجة اللي محتاجة تحليل أمان وsecurity موسّع للـ specification والـ design، ومشاريع هندسة الأنظمة الكبيرة اللي بيتطور فيها النظام في أكتر من موقع.",
      "example": "لو العميل غيّر مطلب بعد ما التنفيذ بدأ، الـ waterfall process لازم يرجع لمرحلة قفلها خلاص.",
      "connect": "المشكلة دي هي السبب اللي خلّى الـ incremental model في قسم جاي موجود.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "مناسب لـ (السلايد 12)",
            "السبب المكتوب"
          ],
          "rows": [
            [
              "Embedded systems",
              "السوفتوير لازم يتعامل مع هاردوير."
            ],
            [
              "Critical systems",
              "فيه احتياج لتحليل أمان وsecurity موسّع للـ specification والـ design."
            ],
            [
              "Large systems engineering projects",
              "النظام بيتطور في أكتر من موقع."
            ]
          ],
          "caption": "السلايد 12."
        }
      ]
    },
    {
      "heading": "الـ V-model",
      "define": "الـ **V-model** بيوضّح أنشطة الـ software validation اللي بتقابل كل مرحلة من مراحل الـ waterfall.",
      "explain": "السلايد 14 بيقول إنه لما الـ waterfall process يتستخدم، زي في تطوير الأنظمة الحرجة، الـ testing بيبقى مدفوع بمجموعة من test plans. وفريق مستقل من الـ testers بيشتغل من الـ test plans دي، والـ plans نفسها بتتطور من الـ system specification والـ design.",
      "example": "خطة الـ acceptance test بتيجي من الـ requirements specification، وخطة الـ system integration test من الـ system specification، وخطة الـ sub-system integration test من الـ system design.",
      "connect": "ده بيمدّ الـ waterfall اللي في القسم اللي فات بالـ testing اللي بيقابل كل مرحلة فيه.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "المرحلة في الـ waterfall",
            "خطة الاختبار المقابلة"
          ],
          "rows": [
            [
              "Requirements specification",
              "Acceptance test plan"
            ],
            [
              "System specification",
              "System integration test plan"
            ],
            [
              "System design",
              "Sub-system integration test plan"
            ]
          ],
          "caption": "السلايد 14. الرسمة على شكل V: الضلع النازل مراحل التطوير، والضلع الطالع خطط الاختبار."
        }
      ]
    },
    {
      "heading": "الـ incremental development",
      "define": "الـ **incremental development** بيخلط الـ specification والـ development والـ validation مع بعض. والنظام بيتطور كسلسلة نسخ (increments)، وكل نسخة بتضيف وظائف للنسخة اللي قبلها.",
      "explain": "السلايدين 16 و17 بيقولوا كده. والرسمة على السلايد 16 بتبدأ من outline description، والأنشطة المتوازية specification وdevelopment وvalidation بتنتج initial version وintermediate versions وfinal version.",
      "example": "أول نسخة من متجر إلكتروني بتعرض المنتجات. اللي بعدها بتضيف السلة. اللي بعدها بتضيف الدفع. وكل واحدة بتتحدد وتتبني وتتتحقق لوحدها.",
      "connect": "ده بيجاوب على مشكلة الـ waterfall: التغيير مقبول لأن الشغل مقسّم increments.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "فوائد (السلايد 18)",
            "مشاكل (السلايد 19)"
          ],
          "rows": [
            [
              "تكلفة استيعاب تغيّر متطلبات العميل بتقل. كمية الـ analysis والـ documentation اللي لازم تتعمل من جديد أقل بكتير من الـ waterfall.",
              "الـ process مش ظاهر. المديرين محتاجين deliverables منتظمة عشان يقيسوا التقدم. ولو النظام بيتطور بسرعة، مش مجدي اقتصادياً إنك تنتج مستندات تعكس كل نسخة."
            ],
            [
              "أسهل إنك تجيب feedback من العميل على الشغل اللي اتعمل. العميل بيعلّق على عروض السوفتوير وبيشوف اتنفّذ قد إيه.",
              "تركيب النظام بيميل إنه يتدهور مع إضافة increments جديدة. ولو الوقت والفلوس ماتصرفوش على refactoring، التغيير المستمر بيخرّب التركيب، والتغييرات اللي بعده بتبقى أصعب وأغلى."
            ],
            [
              "تسليم ونشر أسرع لسوفتوير مفيد للعميل. العميل بيقدر يستخدم السوفتوير ويستفيد منه بدري عن الـ waterfall.",
              ""
            ]
          ],
          "caption": "السلايدين 18 و19. الصف التالت فيه فايدة ومفيش مشكلة مقابلة ليها: السلايدات بتسرد ثلاث فوائد ومشكلتين."
        }
      ]
    },
    {
      "heading": "الـ incremental delivery",
      "define": "الـ **incremental delivery** بيقسّم التطوير والتسليم لـ increments، بدل ما النظام يتسلّم مرة واحدة، وكل increment بيسلّم جزء من الوظائف المطلوبة.",
      "explain": "السلايد 20 بيضيف إن متطلبات المستخدم بتترتب بالأولوية، وأعلى متطلبات الأولوية بتدخل في الـ increments الأولى. والسلايد 21 بيفصل بين مصطلحين. الـ **incremental development** بيطور النظام increments وبيقيّم كل increment قبل ما ينتقل للي بعده، وهو الأسلوب العادي في الـ agile methods، والتقييم بيعمله مستخدم أو customer proxy. والـ **incremental delivery** بينشر الـ increment للاستخدام الفعلي من المستخدمين، وده بيدي تقييم واقعي أكتر عن الاستخدام العملي للسوفتوير. والسلايد 23 بيسرد تلات مزايا: الـ increments الأولى بتعمل زي prototype يساعد في استخراج متطلبات الـ increments اللي بعدها، ومخاطر فشل المشروع ككل أقل، وخدمات النظام الأعلى أولوية هي اللي بتاخد أكبر قدر من الاختبار.",
      "example": "نظام ضرائب بيسلّم الأول الجزء اللي بيتعامل مع الدخل لأنه أعلى أولوية. والمستخدمين بيشتغلوا عليه في الوقت اللي الـ increments اللي بعده بتتبني.",
      "connect": "ده مبني على القسم اللي فات: من التطوير بـ increments لإن كل increment يتعرض على مستخدمين حقيقيين.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "المصطلح",
            "معناه (السلايد 21)"
          ],
          "rows": [
            [
              "Incremental development",
              "النظام بيتطور increments، وكل increment بيتقيّم قبل الانتقال للي بعده. الأسلوب العادي في الـ agile methods، والتقييم بيعمله مستخدم أو customer proxy."
            ],
            [
              "Incremental delivery",
              "كل increment بينشر للاستخدام الفعلي من المستخدمين، وده بيدي تقييم واقعي أكتر عن الاستخدام العملي."
            ]
          ],
          "caption": "السلايد 21"
        }
      ]
    },
    {
      "heading": "الـ software prototyping",
      "define": "الـ **prototype** هو نسخة أولية من النظام بتتستخدم لعرض الأفكار وتجربة خيارات التصميم.",
      "explain": "السلايد 25 بيقول إن الـ prototype ممكن يتستخدم في الـ requirements engineering process للمساعدة في استخراج المتطلبات والتحقق منها، وفي عمليات الـ design لاستكشاف الخيارات وتطوير تصميم الـ UI. والسلايد 26 بيفصل بين نوعين: **evolutionary prototyping**، وفيه نسخة أولية بتتطور على مراحل لحد ما تبقى النظام النهائي؛ و**throw-away prototyping**، وهو prototype غالباً تنفيذ عملي للنظام بيتعمل عشان يكتشف مشاكل المتطلبات وبعدها بيترمى، والنظام بيتبني بعدها بـ process تاني.",
      "example": "شاشة تجريبية لنموذج حجز، العميل بيراجعها والفريق بيرميها بعدها، دي throw-away prototype.",
      "connect": "الـ prototyping بيدي شغل الـ requirements اللي في الأقسام اللي فاتت طريقة إنه يتأكد قبل ما النظام النهائي يتبني.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "النوع",
            "المعنى (السلايد 26)"
          ],
          "rows": [
            [
              "Evolutionary prototyping",
              "نسخة أولية بتتنتج وبتتطور على عدد من المراحل لحد ما تبقى النظام النهائي."
            ],
            [
              "Throw-away prototyping",
              "prototype بيتعمل عشان يكتشف مشاكل المتطلبات، وبعدها بيترمى، والنظام بيتبني بـ process تاني."
            ]
          ],
          "caption": "السلايد 26"
        }
      ]
    },
    {
      "heading": "أهداف الـ evolutionary والـ throw-away والـ process",
      "define": "هدف الـ **evolutionary prototyping** هو تسليم نظام شغال للمستخدمين، وبيبدأ بالمتطلبات اللي مفهومة أكتر. وهدف الـ **throw-away prototyping** هو التحقق من متطلبات النظام أو استخراجها، وبيبدأ بالمتطلبات اللي مفهومة أقل.",
      "explain": "السلايد 27 بيرسم الـ evolutionary process: تطوير abstract specification، وبناء prototype system، واستخدامه، وبعدها سؤال هل النظام كافي. لو لأ (N) العملية بترجع لبناء الـ prototype، ولو أيوه النظام بيتسلّم. والسلايد 29 بيدي أربع أسباب لرمي الـ throw-away prototypes، لأنها مش أساس كويس لنظام إنتاج: ممكن يكون مستحيل ضبط النظام عشان يحقق المتطلبات غير الوظيفية، والـ prototypes عادةً بتبقى من غير documentation، والتركيب غالباً بيتدهور بسبب التغيير السريع، والـ prototype غالباً مش هيحقق معايير الجودة التنظيمية العادية.",
      "example": "prototype اتعمل بسرعة لعرض تجريبي ممكن يبقى بطيء على بيانات حقيقية ومش ممكن يتضبط. إعادة كتابته أرخص من تصليحه.",
      "connect": "ده بيفسّر ليه النوعين بيختلفوا في المتطلبات اللي بيبدأوا بيها.",
      "blocks": [
        {
          "type": "p",
          "text": "فوائد الـ prototyping من السلايد 30:"
        },
        {
          "type": "list",
          "ordered": false,
          "items": [
            "تحسين قابلية استخدام النظام.",
            "مطابقة أقرب للاحتياجات الحقيقية للمستخدمين.",
            "تحسين جودة التصميم.",
            "تحسين الـ maintainability.",
            "تقليل مجهود التطوير."
          ]
        }
      ]
    },
    {
      "heading": "موديل الـ reuse-oriented",
      "define": "الـ **reuse-oriented model** مبني على إعادة استخدام السوفتوير، وفيه الأنظمة بتتكامل من مكونات موجودة أو أنظمة COTS (Commercial-off-the-shelf).",
      "explain": "السلايد 34 بيسرد المزايا: بيقلل كمية السوفتوير اللي لازم يتطور وبالتالي بيقلل التكلفة والمخاطر، وبيدي تسليم ونشر أسرع. وبيسرد العيوب: تنازلات المتطلبات بتبقى حتمية فالنظام ممكن ما يحققش الاحتياجات الحقيقية للمستخدمين، وفيه فقدان للسيطرة على تطور عناصر النظام المعاد استخدامها.",
      "example": "فريق بيبني متجر بتخصيص نظام تطبيقي موجود وإضافة كام مكوّن من عنده، بدل ما يكتب كل حاجة من الصفر.",
      "connect": "الموديل ده بيعيد استخدام اللي نتج من شغل الـ specification في الموديلات اللي فاتت، وعيوبه هي تمن التوفير ده.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "النوع",
            "السلايد 34"
          ],
          "rows": [
            [
              "مزايا",
              "كمية أقل من السوفتوير المطلوب تطويره، فتكلفة ومخاطر أقل؛ وتسليم ونشر أسرع."
            ],
            [
              "عيوب",
              "تنازلات في المتطلبات حتمية فالنظام ممكن ما يحققش الاحتياجات الحقيقية؛ وفقدان السيطرة على تطور العناصر المعاد استخدامها."
            ]
          ],
          "caption": "السلايد 34"
        }
      ]
    },
    {
      "heading": "الـ Rational Unified Process: نظرة عامة والزوايا",
      "define": "الـ **Rational Unified Process (RUP)** هو process عام حديث بيجمع جوانب من الموديلات التلاتة اللي اتكلمنا عنهم.",
      "explain": "السلايد 36 بيقول إنه عادةً بيتوصف من تلات زوايا: **dynamic perspective** بيعرض المراحل مع الزمن، و**static perspective** بيعرض أنشطة الـ process، و**practice perspective** بيقترح الممارسات الكويسة.",
      "example": "الـ dynamic perspective بيجاوب على سؤال الشغل بيحصل إمتى، والـ static على سؤال الشغل إيه، والـ practice على سؤال إزاي يتعمل كويس.",
      "connect": "الـ RUP ماخد من الـ waterfall والـ incremental والـ reuse اللي في الأقسام اللي فاتت.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "الزاوية",
            "بتعرض إيه"
          ],
          "rows": [
            [
              "Dynamic",
              "المراحل مع الزمن."
            ],
            [
              "Static",
              "أنشطة الـ process."
            ],
            [
              "Practice",
              "الممارسات الكويسة."
            ]
          ],
          "caption": "السلايد 36."
        }
      ]
    },
    {
      "heading": "مراحل الـ RUP والـ iteration",
      "define": "الـ RUP فيه أربع مراحل: **Inception**، و**Elaboration**، و**Construction**، و**Transition**. والـ iteration مدعومة بطريقتين: **in-phase iteration** و**cross-phase iteration**.",
      "explain": "السلايد 39 بيقول إن كل مرحلة ممكن تتنفذ بطريقة تكرارية والنتايج تتبني incrementally (in-phase iteration)، ومجموعة المراحل كلها ممكن كمان تتنفذ incrementally (cross-phase iteration). والسلايد 37 بيعرض موديل المراحل مع الـ core process workflows والـ core supporting workflows على المراحل الأربعة وتكراراتها.",
      "example": "الـ Construction ممكن تعدي عليها كام iteration قبل ما المشروع ينتقل للـ Transition، ودورة المراحل الأربعة كلها ممكن تتكرر incrementally.",
      "connect": "ده الـ dynamic perspective اللي في القسم اللي فات مرسومة بالكامل.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "المصطلح",
            "معناه (السلايد 39)"
          ],
          "rows": [
            [
              "In-phase iteration",
              "كل مرحلة بتتنفذ بطريقة تكرارية، والنتايج بتتطور incrementally جوّاها."
            ],
            [
              "Cross-phase iteration",
              "مجموعة المراحل كلها بتتنفذ incrementally."
            ]
          ],
          "caption": "السلايد 39"
        }
      ]
    },
    {
      "heading": "مراحل الـ RUP بالتفصيل",
      "define": "كل مرحلة في الـ RUP ليها هدف. الـ **Inception** بتثبت الـ business case للنظام. والـ **Elaboration** بتطوّر فهم مجال المشكلة وarchitecture النظام. والـ **Construction** هي تصميم النظام والبرمجة والاختبار. والـ **Transition** بتنقل النظام من مجتمع التطوير لمجتمع المستخدمين وتخلّيه يشتغل في بيئة حقيقية.",
      "explain": "السلايد 40، الـ Inception: تثبيت الـ business case، وتحديد كل الكيانات الخارجية (الناس والأنظمة) اللي هتتعامل مع النظام، وتقييم مساهمة النظام في البيزنس. ولو المساهمة صغيرة، المشروع ممكن يتلغي بعد المرحلة دي. والسلايد 41، الـ Elaboration: عند الإنهاء المفروض يكون عندك requirements model للنظام، ممكن يكون مجموعة UML use cases، وarchitectural description، وخطة تطوير للسوفتوير. والسلايد 42، الـ Construction: عند الإنهاء المفروض يكون عندك نظام سوفتوير شغال ومستنداته جاهزة للتسليم للمستخدمين. والـ Transition هي المرحلة الأخيرة في الـ RUP.",
      "example": "مشروع الـ business case بتاعه بيّن فايدة قليلة ممكن يخلص بعد الـ Inception، قبل ما فلوس حقيقية تتصرف على الـ Construction.",
      "connect": "ده المحتوى التفصيلي للمراحل الأربعة اللي اتعرّضوا في القسم اللي فات.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "المرحلة",
            "الهدف والنتيجة عند الإنهاء"
          ],
          "rows": [
            [
              "Inception",
              "تثبيت الـ business case؛ تحديد كل الكيانات الخارجية؛ تقييم المساهمة في البيزنس. لو صغيرة، المشروع ممكن يتلغي."
            ],
            [
              "Elaboration",
              "فهم مجال المشكلة والـ architecture. النتيجة: requirements model وarchitectural description وخطة تطوير."
            ],
            [
              "Construction",
              "تصميم النظام والبرمجة والاختبار. النتيجة: نظام سوفتوير شغال ومستندات جاهزة للتسليم."
            ],
            [
              "Transition",
              "نقل النظام من مجتمع التطوير لمجتمع المستخدمين وتشغيله في بيئة حقيقية."
            ]
          ],
          "caption": "السلايدات 40 لـ 42."
        }
      ]
    },
    {
      "heading": "الـ static perspective: الـ workflows",
      "define": "الـ **static perspective** في الـ RUP بتعرض أنشطة الـ process، والـ RUP بيسميها **workflows**.",
      "explain": "السلايدين 44 و45 بيسردوا تسعة. الـ business modelling بيستخدم business use cases. والـ requirements بيحدد الـ actors ويطوّر use cases. والـ analysis and design بيعمل ويوثّق design model. والـ implementation بينفّذ المكونات. والـ testing تكرارية وبتتعمل مع الـ implementation. والـ deployment بيعمل product release ويوزعه ويثبّته. والـ configuration and change management، والـ project management، والـ environment هي supporting workflows.",
      "example": "في iteration واحدة من الـ Construction الفريق ممكن يعمل analysis and design وimplementation وtesting مع بعض.",
      "connect": "الـ workflows دي هي الصفوف الأفقية في موديل المراحل اللي في القسم اللي فات.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "الـ workflow",
            "الوصف"
          ],
          "rows": [
            [
              "Business modelling",
              "عمليات البيزنس بتتمودل بـ business use cases."
            ],
            [
              "Requirements",
              "الـ actors اللي بيتعاملوا مع النظام بيتحددوا، والـ use cases بتتطور لتموديل متطلبات النظام."
            ],
            [
              "Analysis and design",
              "design model بيتعمل ويتوثّق."
            ],
            [
              "Implementation",
              "المكونات في النظام بتتنفذ."
            ],
            [
              "Testing",
              "عملية تكرارية بتتعمل مع الـ implementation."
            ],
            [
              "Deployment",
              "product release بيتعمل ويوزّع على المستخدمين ويتثبّت في مكان شغلهم."
            ],
            [
              "Configuration and change management",
              "supporting workflow بتدير التغييرات في النظام."
            ],
            [
              "Project management",
              "supporting workflow بتدير تطوير النظام."
            ],
            [
              "Environment",
              "supporting workflow بتهيّئ بيئة التطوير."
            ]
          ],
          "caption": "السلايدين 44 و45"
        }
      ]
    },
    {
      "heading": "الـ practice perspective: الممارسات الكويسة",
      "define": "الـ **practice perspective** في الـ RUP بتقترح الممارسات الكويسة.",
      "explain": "السلايد 47 بيسرد ستة: تطوير السوفتوير بشكل تكراري، وإدارة المتطلبات، واستخدام component-based architectures، ونمذجة السوفتوير بصرياً، والتحقق من جودة السوفتوير، والتحكم في التغييرات.",
      "example": "استخدام component-based architecture هي الممارسة اللي بتقابل الـ reuse-oriented model، والتحكم في التغييرات بيقابل الـ configuration and change management workflow.",
      "connect": "دي الزاوية التالتة من نظرة الـ RUP العامة، وبتقفل المحاضرة.",
      "blocks": [
        {
          "type": "list",
          "ordered": true,
          "items": [
            "Develop software iteratively",
            "Manage requirements",
            "Use component-based architectures",
            "Visually model software",
            "Verify software quality",
            "Control changes to software"
          ]
        }
      ]
    }
  ],
  "keyTerms": [
    {
      "term": "Software process",
      "definition": "مجموعة منظمة من الأنشطة المطلوبة لتطوير نظام سوفتوير."
    },
    {
      "term": "Software process model (SDLC)",
      "definition": "تمثيل مجرّد لـ process، معروض من زاوية معيّنة."
    },
    {
      "term": "Waterfall model",
      "definition": "process بمراحل منفصلة وواضحة للـ specification والـ development، والمرحلة لازم تخلص قبل اللي بعدها."
    },
    {
      "term": "V-model",
      "definition": "موديل بيوضّح أنشطة الـ validation اللي بتقابل كل مرحلة من مراحل الـ waterfall."
    },
    {
      "term": "Incremental development",
      "definition": "الـ specification والـ development والـ validation متداخلين، والنظام بيتطور كسلسلة نسخ."
    },
    {
      "term": "Incremental delivery",
      "definition": "نشر كل increment للاستخدام الفعلي، وأعلى متطلبات الأولوية في الـ increments الأولى."
    },
    {
      "term": "Prototype",
      "definition": "نسخة أولية من النظام بتتستخدم لعرض الأفكار وتجربة خيارات التصميم."
    },
    {
      "term": "Evolutionary prototyping",
      "definition": "prototype بيتنتج ويتطور على مراحل لحد ما يبقى النظام النهائي."
    },
    {
      "term": "Throw-away prototyping",
      "definition": "prototype بيتعمل عشان يكتشف مشاكل المتطلبات وبعدها بيترمى."
    },
    {
      "term": "COTS",
      "definition": "أنظمة Commercial-off-the-shelf بتتكامل في النظام في الـ reuse-oriented development."
    },
    {
      "term": "Rational Unified Process (RUP)",
      "definition": "process عام حديث بيجمع جوانب الموديلات التلاتة، وبيتوصف من تلات زوايا."
    },
    {
      "term": "Inception",
      "definition": "مرحلة الـ RUP اللي بتثبت الـ business case للنظام."
    },
    {
      "term": "Elaboration",
      "definition": "مرحلة الـ RUP اللي بتطوّر فهم مجال المشكلة والـ architecture."
    },
    {
      "term": "Construction",
      "definition": "مرحلة الـ RUP اللي فيها تصميم النظام والبرمجة والاختبار."
    },
    {
      "term": "Transition",
      "definition": "مرحلة الـ RUP اللي بتنقل النظام من مجتمع التطوير لمجتمع المستخدمين."
    },
    {
      "term": "In-phase and cross-phase iteration",
      "definition": "التكرار جوّه كل مرحلة، وتنفيذ مجموعة المراحل كلها incrementally."
    }
  ],
  "oral": [
    {
      "concept": "إيه هو الـ waterfall model وإيه مشكلته الأساسية؟",
      "answer": "الـ waterfall بيفصل بين مراحل الـ specification والـ development: requirements analysis and definition، وsystem and software design، وimplementation and unit testing، وintegration and system testing، وoperation and maintenance. ومن حيث المبدأ المرحلة لازم تخلص قبل اللي بعدها. ومشكلته إن استيعاب التغيير بعد ما الـ process بدأ صعب، فهو مناسب بس للمتطلبات المفهومة كويس والتغيير المحدود."
    },
    {
      "concept": "إيه هو الـ incremental development وإيه فوائده ومشاكله؟",
      "answer": "فيه الـ specification والـ development والـ validation متداخلين، والنظام بيتطور كسلسلة نسخ كل واحدة بتضيف وظائف. الفوايد: تكلفة تغيير المتطلبات أقل، وfeedback العميل أسهل، وتسليم أسرع لسوفتوير مفيد. والمشاكل: الـ process مش ظاهر، وتركيب النظام بيميل يتدهور مع إضافة increments."
    },
    {
      "concept": "إيه الفرق بين الـ evolutionary والـ throw-away prototyping؟",
      "answer": "الـ evolutionary بيطوّر نسخة أولية على مراحل لحد ما تبقى النظام النهائي، فبيبدأ بالمتطلبات المفهومة أكتر. والـ throw-away بيبني prototype للتحقق من المتطلبات أو استخراجها، فبيبدأ بالمتطلبات المفهومة أقل، وبعدها بيترمى لأنه مش أساس كويس لنظام إنتاج."
    },
    {
      "concept": "إيه هو الـ reuse-oriented model؟",
      "answer": "موديل بيكامل الأنظمة من مكونات موجودة أو أنظمة COTS. مزاياه: سوفتوير أقل مطلوب تطويره، وتكلفة ومخاطر أقل، وتسليم أسرع. وعيوبه: تنازلات المتطلبات حتمية فالنظام ممكن ما يحققش الاحتياجات الحقيقية، وفقدان السيطرة على تطور العناصر المعاد استخدامها."
    },
    {
      "concept": "إيه هي مراحل الـ RUP الأربعة؟",
      "answer": "الـ Inception بتثبت الـ business case، والـ Elaboration بتطوّر فهم مجال المشكلة والـ architecture، والـ Construction فيها تصميم النظام والبرمجة والاختبار، والـ Transition بتنقل النظام لمجتمع المستخدمين. والمراحل بتظهر مع الزمن في الـ dynamic perspective، وكل واحدة ممكن تتكرر، وده الـ in-phase iteration."
    },
    {
      "concept": "إيه هي زوايا الـ RUP التلاتة؟",
      "answer": "الـ dynamic perspective بتعرض المراحل مع الزمن. والـ static perspective بتعرض أنشطة الـ process، وهي الـ workflows زي requirements وanalysis and design وimplementation وtesting. والـ practice perspective بتقترح الممارسات الكويسة، زي تطوير السوفتوير بشكل تكراري والتحكم في التغييرات."
    }
  ],
  "needsChecking": [
    {
      "text": "الجدول على السلايدين 18 و19 بيقابل كل فايدة بمشكلة، لكن السلايدات فيها تلات فوائد ومشكلتين. فالجدول في المحاضرة سايب خلية المشكلة التالتة فاضية بدل ما يخترع ليها مقابل.",
      "where": "السلايدين 18 و19"
    },
    {
      "text": "رسمة السلايد 7 بتحط الـ prototyping تحت اسم evolutionary SE، والسلايد 26 بعدين بيفصل بين evolutionary وthrow-away. الاسمين مش متناقضين: الـ prototyping كـ model هو الـ evolutionary، والـ throw-away حالة منفصلة.",
      "where": "السلايدين 7 و26"
    },
    {
      "text": "السلايد 12 بيقول الـ waterfall بيتستخدم في الأنظمة الحرجة، والسلايد 14 بيقول الـ V-model بيظهر لما الـ waterfall يتستخدم في تطوير الأنظمة الحرجة. الاتنين نفس السياق.",
      "where": "السلايدين 12 و14"
    }
  ],
  "recap": [
    "الـ software process هو specification وdesign and implementation وvalidation وevolution.",
    "موديل الـ process تمثيل مجرّد للـ process من زاوية واحدة.",
    "الـ waterfall: مراحل منفصلة، كل واحدة تخلص قبل اللي بعدها. بيناسب المتطلبات المفهومة والأنظمة الحرجة أو الكبيرة، والـ V-model بيضيف خطط اختبار مقابلة.",
    "الـ incremental development بيخلط specification وdevelopment وvalidation. بيقلل تكلفة التغيير لكن بيخفي التقدم وبيضعّف التركيب.",
    "الـ incremental delivery بيحط كل increment في إيد المستخدمين، وأعلى أولوية الأول.",
    "الـ prototypes: الـ evolutionary بيبقى النظام، والـ throw-away بيترمى بعد ما يوضّح المتطلبات.",
    "الـ reuse-oriented development بيكامل مكونات موجودة أو COTS، بيوفّر لكن بيتنازل عن متطلبات وسيطرة.",
    "الـ RUP: أربع مراحل (Inception، Elaboration، Construction، Transition)، وتسعة workflows، وست ممارسات كويسة، مع in-phase وcross-phase iteration."
  ]
};
})();
