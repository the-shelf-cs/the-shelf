/* ==========================================================================
   SOFTWARE ENGINEERING — Arabic explanation of lecture 3

   Agile Software Development. Same section order and the same section count as
   the English lecture: twenty sections, then the key terms, the oral answers,
   the checks and the revision points.

   The slide figures are not redrawn here. The Arabic side of the page takes
   every figure from the original lecture as it is, and this file only carries
   the explanation.
   ========================================================================== */
(function () {
  var S = (window.SUBJECTS || {})["software-engineering"];
  if (!S || !S.lectures || !S.lectures[2]) return;

  S.lectures[2].arabic = {
  "bigPicture": "المحاضرة دي عن الـ agile software development، عيلة الطرق اللي ظهرت في آخر التسعينات عشان تقلل وقت تسليم سوفتوير شغال. هتفهم إزاي الـ agile مختلف عن الـ plan-driven development، والـ agile manifesto والـ principles بيقولوا إيه، وإزاي الـ Extreme Programming (XP) شغالة بالـ user stories وممارساتها، وإزاي الـ Scrum بيدير الـ iterative development. وأهميتها إن الـ agile methods مبنية على أفكار الـ incremental اللي في المحاضرة اللي فاتت، وبتغيّر طريقة عمل الـ requirements والـ testing والـ project management.",
  "sections": [
    {
      "heading": "الموضوعات والـ rapid software development",
      "define": "الـ **rapid software development** هو الطلب إن التطوير والتسليم السريع بقوا في حالات كتير أهم متطلب في أنظمة السوفتوير.",
      "explain": "السلايد 3 بيسرد تلات موضوعات: agile methods، وagile development techniques، وagile project management. والسلايد 4 بيقول إن طرق الـ agile development ظهرت في آخر التسعينات، وهدفها كان تقليل وقت تسليم سوفتوير شغال بشكل جذري.",
      "example": "شركة محتاجة نسخة شغالة من نظامها في أسابيع مش سنين، عندها متطلب rapid development.",
      "connect": "المحاضرة دي مكملة من الـ incremental development بتاعة المحاضرة اللي فاتت، وبتطبقه كـ method كاملة.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "الموضوع (السلايد 3)",
            "بيتغطى فين"
          ],
          "rows": [
            [
              "Agile methods",
              "التعريف، والـ manifesto، والـ principles، وأسماء الطرق."
            ],
            [
              "Agile development techniques",
              "الـ XP والـ user stories والـ refactoring والـ test-first والـ pair programming."
            ],
            [
              "Agile project management",
              "الـ Scrum."
            ]
          ],
          "caption": "السلايد 3"
        }
      ]
    },
    {
      "heading": "الـ agile development",
      "define": "الـ **agile development** بيخلط program specification والـ design والـ implementation. والنظام بيتطور كسلسلة نسخ أو increments، والـ stakeholders مشاركين في تحديد النسخة وتقييمها.",
      "explain": "السلايد 5 بيضيف هدفين: تسليم سوفتوير شغال بسرعة، وتقليل الـ documentation لأقل حد، مع التركيز على الكود الشغال.",
      "example": "فريق بينزل نسخة صغيرة شغالة، وبيوريها للـ stakeholders، وبيعمل النسخة اللي بعدها من feedback بتاعهم بدل ما يكتب مستند طويل الأول.",
      "connect": "ده التعريف الأول. والقسم الجاي بيقارنه بالطريقة اللي الـ agile كان رد فعل عليها."
    },
    {
      "heading": "الـ plan-driven مقابل الـ agile development",
      "define": "الـ **plan-driven development** طريقة مبنية على مراحل تطوير منفصلة، والمخرجات المطلوبة من كل مرحلة بتتخطط مقدمًا. وفيها الـ iteration بيحصل جوّه الأنشطة. أما في الـ **agile development** فالـ specification والـ design والـ implementation والـ testing متداخلين، والـ iteration بيحصل بين الأنشطة.",
      "explain": "السلايد 6 بيرسم الفرق. في الـ plan-driven، الـ requirements engineering بيوصل لـ requirements specification وبعدها لـ design and implementation، وطلبات تغيير المتطلبات بترجع للـ requirements engineering. وفي الـ agile، الـ requirements engineering والـ design and implementation مرسومين كنشاطين بينهم أسهم في الاتجاهين.",
      "example": "لو مطلب اتغيّر في مشروع plan-driven، change request بيرجع للـ requirements engineering. وفي مشروع agile التغيير بيتستوعب في الـ increment اللي بعدها.",
      "connect": "ده أهم تباين في المحاضرة، وهو الأساس اللي عليه الـ agile manifesto.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Plan-driven development",
            "Agile development"
          ],
          "rows": [
            [
              "مراحل منفصلة، ومخرجات كل مرحلة متخططة مقدمًا.",
              "الـ specification والـ design والـ implementation والـ testing متداخلين."
            ],
            [
              "الـ iteration بيحصل جوّه الأنشطة.",
              "الـ iteration بيحصل بين الأنشطة."
            ]
          ],
          "caption": "السلايد 7"
        }
      ]
    },
    {
      "heading": "الـ agile methods والـ agile manifesto",
      "define": "الـ **agile methods** بتركّز على الكود أكتر من الـ design، ومبنية على مدخل تكراري، وهدفها تسليم سوفتوير شغال بسرعة. وغرضها تقليل التكاليف الإضافية في الـ process، زي تحديد الـ documentation.",
      "explain": "السلايد 10 بيدي الـ **agile manifesto** كأربع جمل على شكل X بدل Y: individuals and interactions بدل processes and tools، وworking software بدل comprehensive documentation، وcustomer collaboration بدل contract negotiation، وresponding to change بدل following a plan.",
      "example": "فريق بيختار demo شغال قصير للعميل بدل مستند تصميم طويل، فهو بيختار working software بدل comprehensive documentation.",
      "connect": "الـ manifesto هو بيان القيم اللي ورا الخمس principles اللي في القسم الجاي.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "المفضَّل في الـ manifesto",
            "بدل"
          ],
          "rows": [
            [
              "Individuals and interactions",
              "processes and tools"
            ],
            [
              "Working software",
              "comprehensive documentation"
            ],
            [
              "Customer collaboration",
              "contract negotiation"
            ],
            [
              "Responding to change",
              "following a plan"
            ]
          ],
          "caption": "السلايد 10"
        }
      ]
    },
    {
      "heading": "مبادئ الـ agile methods وأين تنطبق",
      "define": "السلايدات بتدي خمس **principles**: **customer involvement**، و**incremental delivery**، و**people not process**، و**embrace change**، و**maintain simplicity**.",
      "explain": "السلايد 12 بيقول إن الـ agile methods مناسبة لمنتج صغير أو متوسط بيتعمل للبيع، ولتطوير نظام مخصص جوّه منظمة بشرط التزام واضح من العميل إنه يشارك في عملية التطوير.",
      "example": "شركة برمجيات بتبني تطبيق موبايل صغير للبيع ده استخدام مناسب. ونظام كبير بيتطور في أكتر من موقع مش مذكور كاستخدام مناسب.",
      "connect": "الـ principles بتيجي بعد الـ manifesto، وسلايد الاستخدام بيحدد فين تتطبق.",
      "blocks": [
        {
          "type": "list",
          "ordered": true,
          "items": [
            "Customer involvement",
            "Incremental delivery",
            "People not process",
            "Embrace change",
            "Maintain simplicity"
          ]
        }
      ]
    },
    {
      "heading": "موديلات الـ agile process",
      "define": "الـ **agile process models** هي الطرق الـ agile المسماة. والسلايد 13 بيسرد ستة: Scrum، وCrystal Methodologies، وDSDM (Dynamic Software Development Method)، وFeature driven development (FDD)، وLean software development، وExtreme Programming (XP).",
      "explain": "السلايد بيسردهم بالاسم بس. وباقي المحاضرة بياخد اتنين منهم بالتفصيل: الـ XP للـ development techniques، والـ Scrum للـ project management.",
      "example": "الـ Scrum والـ XP اختيارين من نفس القائمة، وكل واحد بيحل جزء مختلف من المشكلة.",
      "connect": "ده الجسر بين الأفكار العامة والطريقتين اللي المحاضرة بتشرحهم.",
      "blocks": [
        {
          "type": "list",
          "ordered": false,
          "items": [
            "Scrum",
            "Crystal Methodologies",
            "DSDM (Dynamic Software Development Method)",
            "Feature driven development (FDD)",
            "Lean software development",
            "Extreme Programming (XP)"
          ]
        }
      ]
    },
    {
      "heading": "الـ Extreme Programming (XP)",
      "define": "الـ **Extreme Programming (XP)** طريقة agile مؤثرة جداً، اتطورت في آخر التسعينات.",
      "explain": "السلايد 15 بيقول إن الـ increments بتتسلّم للعملاء كل أسبوعين، وإن كل الاختبارات لازم تتشغل مع كل build، والـ build مش بيتقبل إلا لو الاختبارات نجحت.",
      "example": "فريق بيسلّم increment جديد كل أسبوعين. ولو اختبار واحد فشل، الـ build مش بيتقبل.",
      "connect": "الـ XP أول طريقة من الاتنين. وشغلها في المتطلبات هو الـ user stories، وده القسم الجاي."
    },
    {
      "heading": "الـ user stories ودورة إصدار الـ XP",
      "define": "الـ **user story** هي الطريقة اللي بتتعبّر بيها متطلبات المستخدم في الـ XP. والعميل أو المستخدم جزء من فريق الـ XP ومسؤول إنه يجيب متطلبات النظام للفريق.",
      "explain": "السلايد 16 بيقول إن المتطلبات بتتعبّر كـ user stories أو scenarios مكتوبة على كروت، وفريق التطوير بيقسّمها لمهام تنفيذ، والعميل بيختار القصص اللي تدخل الإصدار الجاي على حسب أولوياته. والسلايد 17 بيرسم **دورة إصدار الـ XP**: اختيار القصص للإصدار، وتقسيمها لمهام، وتخطيط الإصدار، والتطوير، والتكامل والاختبار، وإصدار السوفتوير، وتقييم النظام، والرجوع لاختيار القصص.",
      "example": "العميل بيختار قصة تسجيل الدخول للإصدار الجاي. والفريق بيقسّمها لمهام زي الشاشة، والتحقق، ورسايل الخطأ.",
      "connect": "دي صيغة الـ XP لشغل الـ requirements، مربوطة بدورة الإصدار.",
      "blocks": [
        {
          "type": "list",
          "ordered": true,
          "items": [
            "Select user stories for this release",
            "Break down stories to tasks",
            "Plan release",
            "Develop, integrate and test software",
            "Release software",
            "Evaluate system"
          ]
        }
      ]
    },
    {
      "heading": "إيه هي الـ user story والـ acceptance criteria",
      "define": "الـ **user story** بيان متطلب قصير وبسيط من منظور المستخدم. والـ **acceptance criteria** شروط لازم منتج السوفتوير يحققها عشان يتقبل من مستخدم أو عميل أو stakeholder.",
      "explain": "السلايد 18 بيعرض القالب: As a <user role>, I want to <goal>, so that <desired benefit>. والسلايد 19 بيضيف إن الـ acceptance criteria مجموعة جمل، كل واحدة ليها نتيجة pass أو fail واضحة، وبتحدد متطلبات وظيفية (زي minimal marketable functionality) وغير وظيفية (زي minimal quality). والسلايد 20 بيعرض القالب مع مثال: as an Account Manager I want a sales report of my account to be sent to my inbox daily so that I can monitor the sales progress of my customer portfolio، ومعاه تلات acceptance criteria.",
      "example": "معايير المثال قابلة للاختبار: التقرير بيتبعت يومياً، وفيه تفاصيل المبيعات المذكورة، وبصيغة csv. وكل واحد يا ينجح يا يفشل.",
      "connect": "الـ acceptance criteria هي اللي بتخلّي القصة قابلة للاختبار، وده بيرجع لحرف الـ T في INVEST.",
      "blocks": [
        {
          "type": "note",
          "title": "الـ acceptance criteria على السلايد",
          "text": "السلايد بيعرّفها كشروط لازم منتج السوفتوير يحققها عشان يتقبل من مستخدم أو عميل أو stakeholder، ومجموعة جمل كل واحدة ليها نتيجة pass/fail واضحة، بتحدد متطلبات وظيفية (زي minimal marketable functionality) وغير وظيفية (زي minimal quality)."
        }
      ]
    },
    {
      "heading": "أمثلة على كارت الـ user story",
      "define": "المثالين على السلايدين 21 و22 بيوضّحوا **وش الكارت وضهره**.",
      "explain": "السلايد 21، الوش: story #0001 USER LOGIN بحجم Fibonacci 3، والجملة As a registered user, I want to log in, so I can access subscriber content، ورسمة لشاشة تسجيل دخول مع ملاحظات على سلوك كل جزء. والسلايد 22، الضهر، عنوانه Confirmation: 1. Success، مستخدم صحيح سجّل دخول واتحوّل للصفحة الرئيسية، مع Remember me متعلّم بيخزّن cookie أو بيعمل login تلقائي المرة الجاية، ومش متعلّم بيفرض login المرة الجاية. 2. Failure، برسالة تتعرض: الإيميل بصيغة غلط، أو اسم مستخدم غير معروف، أو كلمة سر غلط، أو الخدمة مش متاحة، أو الحساب منتهي.",
      "example": "ضهر الكارت هو الـ acceptance criteria بتاعة القصة اللي على الوش: سيناريو نجاح واحد وسيناريو فشل فيه خمس رسايل.",
      "connect": "ده القالب اللي في القسم اللي فات متعبّي ككارت حقيقي."
    },
    {
      "heading": "INVEST في الـ user story الكويسة",
      "define": "الـ **INVEST** قائمة تحقق بست صفات: **Independent**، و**Negotiable**، و**Valuable**، و**Estimable**، و**Small**، و**Testable**.",
      "explain": "السلايد 23 بيشرح كل واحدة. Independent: مستقلة قدر الإمكان. Negotiable: القصة مش عقد ومش specification مفصّل، لكن تذكير بالميزات عشان الفريق يناقشها قريب من وقت التطوير. Valuable: مفيدة للمستخدم أو المالك، بلغة المستخدم، ميزات مش مهام. Estimable: فيها تفاصيل كفاية للتقدير. Small: مش صغيرة أوي ومش كبيرة أوي. Testable: مكتوبة بشكل قابل للاختبار، وده بيدعمه الـ Confirmation.",
      "example": "جملة إن النظام يستخدم database دي مهمة مش قصة. أما إن المتسوق يلاقي عنصر بالاسم فدي ميزة.",
      "connect": "صفة الـ Testable بتربط بالـ acceptance criteria وكروت الـ Confirmation.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "الحرف",
            "الصفة",
            "معناها على السلايد"
          ],
          "rows": [
            [
              "I",
              "Independent",
              "مستقلة قدر الإمكان."
            ],
            [
              "N",
              "Negotiable",
              "مش عقد ومش specification مفصّل؛ تذكير بالميزات للنقاش."
            ],
            [
              "V",
              "Valuable",
              "مفيدة للمستخدم أو المالك، بلغة المستخدم، ميزات مش مهام."
            ],
            [
              "E",
              "Estimable",
              "فيها تفاصيل كفاية للفريق يفهمها ويقدّرها."
            ],
            [
              "S",
              "Small",
              "مش صغيرة أوي ومش كبيرة أوي."
            ],
            [
              "T",
              "Testable",
              "مكتوبة بشكل قابل للاختبار، ويدعمه الـ Confirmation."
            ]
          ],
          "caption": "السلايد 23"
        }
      ]
    },
    {
      "heading": "الـ story mapping",
      "define": "الـ **story map** بترتب الـ user stories على لوحة حسب الجزء اللي بتنتمي له في المنتج وحسب الإصدار اللي هتتسلّم فيه.",
      "explain": "السلايد 24 عنوانه STORY MAPPING وبيعرض صورة لـ story map بس، من غير نص شرح. وفي الصورة، كروت برتقالي فوق بتسمّي أجزاء من تطبيق إيميل: Organize Email، وManage Email، وManage Calendar، وManage Contacts. وتحتها صفوف كروت قصص، وخطوط أفقية بتفصلهم لـ Release 1 وRelease 2 وRelease 3. وشرح التخطيط ده تفسير للصورة مش نص من السلايد.",
      "example": "الصف الأول من القصص بيتسلّم في Release 1، والقصص اللي تحته في Release 2 وRelease 3.",
      "connect": "ده بيوسّع الـ user stories من كروت مفردة لخطة إصدارات، بما يتفق مع الـ incremental delivery.",
      "blocks": [
        {
          "type": "note",
          "title": "مصدر الصورة",
          "text": "السلايد بينسب الصورة كمثال story map عملها Steve Rogalsky، والسلايد نفسه مالوش نص شرح غير الصورة."
        }
      ]
    },
    {
      "heading": "ممارسات الـ XP الأساسية",
      "define": "الـ **XP key practices** ستة: user stories for specification، وrefactoring، وtest-first development، وpair programming، وcollective ownership، وon-site customer.",
      "explain": "السلايد 25 بيسرد الستة والـ refactoring متعلّم. والسلايدين 29 و31 بيكرروا القائمة مختصرة لأربعة، والـ test-first development والـ pair programming متعلّمين بالتناوب. والسلايدات بتشرح أربعة: الـ refactoring والـ test-first development والـ pair programming (والـ user stories اتشرحت قبل كده). والـ collective ownership والـ on-site customer مسرودين بس ومالهمش سلايد شرح.",
      "example": "السلايدات 26 لـ 28 بتشرح الـ refactoring، والسلايد 30 الـ test-first، والسلايد 32 الـ pair programming.",
      "connect": "الممارسات دي هي الطريقة اللي الـ XP بيحوّل بيها أفكار الـ incremental والـ test-driven لشغل يومي.",
      "blocks": [
        {
          "type": "list",
          "ordered": true,
          "items": [
            "User stories for specification",
            "Refactoring",
            "Test-first development",
            "Pair programming",
            "Collective ownership",
            "On-site customer"
          ]
        }
      ]
    },
    {
      "heading": "الـ refactoring",
      "define": "الـ **refactoring** تحسين الكود عشان التغييرات تبقى أسهل لما تيجي تتنفذ.",
      "explain": "السلايد 26 بيقول إن فريق البرمجة بيدوّر على تحسينات ممكنة وبيعملها، وده بيحسّن فهم السوفتوير وبيقلل الحاجة للـ documentation، والتغييرات بتبقى أسهل لأن الكود منظم وواضح. والسلايد 27 بيدي مثالين: إعادة تنظيم class hierarchy عشان نشيل الكود المكرر، وتنظيف وإعادة تسمية الـ attributes والـ methods. والسلايد 28 بيعرض refactoring اسمه **Pull Up Field**: اتنين subclasses عندهم نفس الـ field، فبيتنقل للـ superclass.",
      "example": "في رسمة السلايد، Salesman وEngineer عندهم الاتنين field اسمه name. بعد الـ refactoring الـ field بقى في Employee.",
      "connect": "الـ refactoring هو رد الـ XP على تدهور التركيب اللي المحاضرة اللي فاتت سمّته مشكلة في الـ incremental development.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "قبل (السلايد 28)",
            "بعد"
          ],
          "rows": [
            [
              "Employee فاضية، وSalesman وEngineer كل واحد عنده name.",
              "name بقت في Employee، والـ subclasses مابقاش عندهم name."
            ]
          ],
          "caption": "السلايد 28، Pull Up Field"
        }
      ]
    },
    {
      "heading": "الـ test-first development",
      "define": "الـ **test-first development** معناه إنك تكتب الاختبارات قبل الكود. والـ testing محوري في الـ XP، والبرنامج بيتختبر بعد كل تغيير.",
      "explain": "السلايد 30 بيسرد تلات خصائص للـ testing في الـ XP: الـ test-first development، وتطوير الاختبارات incrementally من الـ scenarios، ومشاركة المستخدم في تطوير الاختبارات والتحقق منها.",
      "example": "مطوّر بيكتب الاختبار اللي بيتأكد إن المستخدم يقدر يسجّل دخول بكلمة سر صحيحة، وبيشوفه فشل، وبعدها بيكتب الكود اللي بيخلّيه ينجح.",
      "connect": "بترتبط بقاعدة السلايد 15 إن الـ build مش بيتقبل إلا لو كل الاختبارات نجحت.",
      "blocks": [
        {
          "type": "list",
          "ordered": false,
          "items": [
            "Test-first development.",
            "Incremental test development from scenarios.",
            "User involvement in test development and validation."
          ]
        }
      ]
    },
    {
      "heading": "الـ pair programming",
      "define": "في الـ **pair programming** المبرمجين بيقعدوا مع بعض على نفس الكمبيوتر عشان يطوّروا السوفتوير.",
      "explain": "السلايد 32 بيضيف تلات نقاط. الأزواج بتتعمل ديناميكياً عشان كل أعضاء الفريق يشتغلوا مع بعض. ومشاركة المعرفة مهمة جداً لأنها بتقلل المخاطر لما أعضاء الفريق يسيبوا. وبتشجّع الـ refactoring، لأن الفريق كله بيستفيد من تحسين الكود.",
      "example": "لو مطوّر ساب، معرفة الكود مش بتضيع، لأن التانيين اشتغلوا معاه في أزواج.",
      "connect": "دي آخر ممارسة XP في المحاضرة، وبتدعم الـ refactoring."
    },
    {
      "heading": "الـ agile project management",
      "define": "المسؤولية الأساسية لمديري مشاريع السوفتوير هي إدارة المشروع عشان السوفتوير يتسلّم في الوقت وفي حدود الميزانية المخططة.",
      "explain": "السلايد 34 بيقول إن الأسلوب القياسي plan-driven: المديرين بيعملوا خطة بتبيّن اللي هيتسلّم، وإمتى، ومين هيشتغل عليه. والـ **agile project management** بيحتاج أسلوب مختلف متكيّف مع الـ incremental development.",
      "example": "مدير plan-driven عنده جدول مخرجات. ومدير agile بيدير الدورة اللي كل increment بتنتج فيها.",
      "connect": "ده بيفتح الجزء التاني من المحاضرة، اللي عن الـ Scrum."
    },
    {
      "heading": "الـ Scrum: المراحل والإطار",
      "define": "الـ **Scrum** طريقة agile بتركّز على إدارة الـ iterative development.",
      "explain": "السلايد 35 بيقول إن فيه تلات مراحل: **outline planning phase** وبيتحدد فيها الأهداف العامة؛ وسلسلة **sprint cycles** وكل دورة بتطوّر increment؛ و**project closure** اللي بتقفل المشروع وبتكمّل المستندات المطلوبة زي system help frames وأدلة المستخدم. والسلايد 36 بيعرض إطار الـ Scrum كصورة.",
      "example": "فريق بيخطط الأهداف، وبيشغّل سلسلة sprints، وبعدها بيكتب دليل المستخدم عند الـ closure.",
      "connect": "الصورة بتعرض الأدوار والمخرجات اللي بتتشرح في القسمين الجايين.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "مرحلة (السلايد 35)",
            "بتعمل إيه"
          ],
          "rows": [
            [
              "Outline planning",
              "تحديد الأهداف العامة للمشروع."
            ],
            [
              "Sprint cycles",
              "كل دورة بتطوّر increment من النظام."
            ],
            [
              "Project closure",
              "قفل المشروع وتكميل المستندات زي system help frames وأدلة المستخدم."
            ]
          ],
          "caption": "السلايد 35"
        }
      ]
    },
    {
      "heading": "أدوار الـ Scrum: الـ product owner والـ backlog والفريق والاجتماع اليومي",
      "define": "الـ **product owner** فرد أو مجموعة صغيرة، شغله يحدد متطلبات المنتج ويرتبها بالأولوية ويراجع الـ product backlog باستمرار عشان المشروع يفضل بيحقق احتياجات البيزنس. والـ **product backlog** قائمة عناصر to do لازم الفريق يطورها، ومعاها تعريفات متطلبات السوفتوير. والـ **team** مجموعة self-organizing من مطوري السوفتوير، مش أكتر من 7 أفراد.",
      "explain": "السلايد 37 بيضيف إن الـ product owner ممكن يكون عميل أو product manager. والسلايد 39 بيضيف **daily meeting** بتراجع التقدم وترتب أولويات شغل اليوم، والأفضل إنها قصيرة وجه لوجه وفيه الفريق كله.",
      "example": "الـ product owner بيحط تصدير تقرير في أول الـ backlog. والفريق اللي فيه خمسة بياخدها في الـ sprint الجاي وبيبلّغ يومياً.",
      "connect": "المالك بيملأ الـ backlog، والفريق بيبني منه، والقسم الجاي بيضيف اللي بيخلّي العملية ماشية.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "العنصر",
            "اللي بيقوله السلايد"
          ],
          "rows": [
            [
              "Product owner",
              "بيحدد المتطلبات ويرتبها بالأولوية ويراجع الـ backlog باستمرار. ممكن يكون عميل أو product manager."
            ],
            [
              "Product backlog",
              "قائمة عناصر to do لازم الفريق يطورها؛ تعريفات متطلبات السوفتوير."
            ],
            [
              "The team",
              "مجموعة self-organizing من مطوري السوفتوير، مش أكتر من 7 أفراد."
            ],
            [
              "Daily meeting",
              "بتراجع التقدم وترتب أولويات اليوم؛ والأفضل قصيرة وجه لوجه بالفريق كله."
            ]
          ],
          "caption": "السلايدات 37 لـ 39"
        }
      ]
    },
    {
      "heading": "الـ Scrum master",
      "define": "الـ **Scrum master** بيرتب الاجتماعات اليومية، ويتابع الـ backlog، ويسجّل القرارات، ويقيس التقدم مقابل الـ backlog، ويتواصل مع العملاء والإدارة برّه الفريق.",
      "explain": "السلايد 40 بيسرد المهام الخمسة دي. والـ Scrum master بيرعى العملية والاتصال برّه الفريق، أما الـ product owner فبيقرر إيه اللي بيتبني.",
      "example": "بعد الاجتماع اليومي، الـ Scrum master بيسجّل قرار نقل مهمة للـ sprint الجاي، وبيحدّث التقدم مقابل الـ backlog.",
      "connect": "بيكمّل مجموعة الأدوار: product owner، وteam، وScrum master.",
      "blocks": [
        {
          "type": "list",
          "ordered": false,
          "items": [
            "ترتيب الاجتماعات اليومية",
            "متابعة الـ backlog",
            "تسجيل القرارات",
            "قياس التقدم مقابل الـ backlog",
            "التواصل مع العملاء والإدارة برّه الفريق"
          ]
        }
      ]
    }
  ],
  "keyTerms": [
    {
      "term": "Agile development",
      "definition": "تطوير فيه الـ specification والـ design والـ implementation والـ testing متداخلين، والنظام بيتسلّم increments."
    },
    {
      "term": "Plan-driven development",
      "definition": "تطوير مبني على مراحل منفصلة مخرجاتها متخططة مقدمًا؛ والـ iteration جوّه الأنشطة."
    },
    {
      "term": "Agile manifesto",
      "definition": "أربع جمل قيمية: individuals and interactions، وworking software، وcustomer collaboration، وresponding to change."
    },
    {
      "term": "Extreme Programming (XP)",
      "definition": "طريقة agile مؤثرة من آخر التسعينات، بتسلّم increments كل أسبوعين وبتقبل الـ build بس لو كل الاختبارات نجحت."
    },
    {
      "term": "User story",
      "definition": "بيان متطلب قصير وبسيط من منظور المستخدم، مكتوب على كارت."
    },
    {
      "term": "Acceptance criteria",
      "definition": "شروط لازم المنتج يحققها عشان يتقبل؛ وكل واحدة ليها نتيجة pass أو fail."
    },
    {
      "term": "INVEST",
      "definition": "Independent، Negotiable، Valuable، Estimable، Small، Testable."
    },
    {
      "term": "Story map",
      "definition": "لوحة بترتب الـ user stories حسب الجزء وحسب الإصدار."
    },
    {
      "term": "Refactoring",
      "definition": "تحسين الكود عشان التغييرات تبقى أسهل."
    },
    {
      "term": "Pull Up Field",
      "definition": "refactoring بينقل field مشترك بين subclasses للـ superclass."
    },
    {
      "term": "Test-first development",
      "definition": "كتابة الاختبارات قبل الكود؛ والبرنامج بيتختبر بعد كل تغيير."
    },
    {
      "term": "Pair programming",
      "definition": "مبرمجين على نفس الكمبيوتر في أزواج بتتعمل ديناميكياً."
    },
    {
      "term": "Scrum",
      "definition": "طريقة agile بتركّز على إدارة الـ iterative development."
    },
    {
      "term": "Sprint",
      "definition": "دورة في الـ Scrum، كل دورة بتطوّر increment."
    },
    {
      "term": "Product owner",
      "definition": "اللي بيحدد متطلبات المنتج ويرتبها بالأولوية ويراجع الـ backlog."
    },
    {
      "term": "Product backlog",
      "definition": "قائمة عناصر to do لازم فريق الـ Scrum يطورها."
    },
    {
      "term": "Scrum master",
      "definition": "اللي بيرتب الاجتماعات اليومية، ويتابع الـ backlog، ويسجّل القرارات، ويقيس التقدم، ويتواصل برّه الفريق."
    }
  ],
  "oral": [
    {
      "concept": "إيه الفرق بين الـ plan-driven والـ agile development؟",
      "answer": "الـ plan-driven مبني على مراحل منفصلة مخرجاتها متخططة مقدمًا، والـ iteration بيحصل جوّه الأنشطة. وفي الـ agile الـ specification والـ design والـ implementation والـ testing متداخلين، والـ iteration بين الأنشطة. والـ agile methods بتركّز على الكود أكتر من الـ design وهدفها تسليم سوفتوير شغال بسرعة."
    },
    {
      "concept": "الـ agile manifesto بيقول إيه؟",
      "answer": "بيقدّر individuals and interactions بدل processes and tools، وworking software بدل comprehensive documentation، وcustomer collaboration بدل contract negotiation، وresponding to change بدل following a plan. والـ principles هي customer involvement، وincremental delivery، وpeople not process، وembrace change، وmaintain simplicity."
    },
    {
      "concept": "إيه هي الـ user story وإيه هي الـ acceptance criteria؟",
      "answer": "الـ user story بيان متطلب قصير وبسيط من منظور المستخدم، على شكل as a user role, I want to goal, so that benefit. والـ acceptance criteria شروط لازم المنتج يحققها عشان يتقبل، وكل واحدة ليها نتيجة pass أو fail، وبتغطي متطلبات وظيفية وغير وظيفية. وفي الـ XP القصص على كروت والعميل بيختار منها للإصدار الجاي."
    },
    {
      "concept": "INVEST بتقف على إيه؟",
      "answer": "على Independent، وNegotiable، وValuable، وEstimable، وSmall، وTestable. القصة الكويسة مستقلة، وتذكير للنقاش مش عقد، ومفيدة للمستخدم، وفيها تفاصيل كفاية للتقدير، ومش كبيرة أوي ولا صغيرة أوي، وقابلة للاختبار."
    },
    {
      "concept": "إيه هو الـ refactoring والـ test-first development والـ pair programming؟",
      "answer": "الـ refactoring تحسين الكود عشان التغييرات تبقى أسهل، زي نقل field مشترك للـ superclass. والـ test-first الاختبارات محورية والبرنامج بيتختبر بعد كل تغيير، بمشاركة المستخدم في تطوير الاختبارات. والـ pair programming مبرمجين على نفس الكمبيوتر في أزواج بتتغير ديناميكياً، ومشاركة المعرفة بتقلل المخاطر لما حد يسيب."
    },
    {
      "concept": "الـ Scrum بينظّم المشروع إزاي؟",
      "answer": "فيه تلات مراحل: outline planning، وسلسلة sprint cycles كل واحدة بتطوّر increment، وproject closure. والـ product owner بيحدد المتطلبات ويرتبها في الـ backlog، والفريق الـ self-organizing اللي مش أكتر من 7 أفراد بيطوّر، والـ Scrum master بيرتب الاجتماعات اليومية ويتابع الـ backlog ويسجّل القرارات ويتواصل برّه الفريق."
    }
  ],
  "needsChecking": [
    {
      "text": "السلايد 24 (STORY MAPPING) صورة من غير نص شرح. والتخطيط اللي في المحاضرة تفسير للصورة مش نص من السلايد، والسلايد بينسبها كمثال story map عملها Steve Rogalsky.",
      "where": "السلايد 24"
    },
    {
      "text": "السلايد 25 بيسرد ست ممارسات، والسلايدين 29 و31 بيسردوا أربعة بس منهم. والقائمة الكاملة هي الستة.",
      "where": "السلايدات 25 و29 و31"
    },
    {
      "text": "الـ collective ownership والـ on-site customer مذكورين في القائمة بس، ومالهمش سلايد شرح، فمفيش تفاصيل مضافة ليهم.",
      "where": "السلايد 25"
    }
  ],
  "recap": [
    "الـ agile methods ظهرت في آخر التسعينات لتقليل وقت التسليم، وبتخلط الـ specification والـ design والـ implementation والـ testing.",
    "الـ plan-driven بيحصل فيه iteration جوّه الأنشطة، والـ agile بين الأنشطة.",
    "الـ manifesto بيفضّل individuals and interactions، وworking software، وcustomer collaboration، وresponding to change.",
    "خمس principles: customer involvement، وincremental delivery، وpeople not process، وembrace change، وmaintain simplicity.",
    "الـ XP بتسلّم increments كل أسبوعين وبتقبل الـ build بس لو كل الاختبارات نجحت.",
    "الـ user story على شكل As a role, I want a goal, so that a benefit؛ والـ acceptance criteria ليها pass أو fail؛ والـ INVEST بتفحص القصة.",
    "الـ refactoring والـ test-first development والـ pair programming ممارسات XP، والـ Pull Up Field بينقل field مشترك للـ superclass.",
    "الـ Scrum فيه outline planning وsprint cycles وproject closure، ومعاه product owner وفريق لحد 7 أفراد وScrum master."
  ]
};
})();
